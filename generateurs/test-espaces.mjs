/* Contrôles de navigation, confidentialité et affichage logique. Pas un test de rendu CSS. */
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {LEVELS,curriculum} from './catalogue.mjs';
import {FAMILY_GUIDES,FAMILY_COMPETENCES,routes,validLevel,validChapter,snapshot,skillRoute} from './espaces-donnees.mjs';
import {NEXT,planningRoute} from './vacances-donnees.mjs';
import {STORAGE_KEY,emptyProgress,localDay,plusDays} from './parcours-moteur.mjs';
const root=process.argv[2]??'..';
assert.equal(validLevel('inconnue'),'6e');assert.equal(validChapter('6e',999),0);
assert.equal(FAMILY_COMPETENCES.length,6);
let courseCount=0;
for(const level of LEVELS){
 const c=curriculum[level],guide=FAMILY_GUIDES[level];
 assert(guide.chapters.length>0&&guide.official.startsWith('https://eduscol.education.gouv.fr/'));
 for(let ch=0;ch<=c.chapters.length;ch++){
  const r=routes(level,ch),get=u=>new URL(u,'https://example.test/generateurs/');
  assert.equal(get(r.train).searchParams.get('niveau'),level);assert.equal(get(r.test).searchParams.get('niveau'),level);
  assert.equal(get(r.train).searchParams.get('chapitre'),ch?String(ch):null);
  assert.equal(get(r.test).searchParams.get('chapitre'),ch?String(ch):null);
  assert.equal(get(r.revision).searchParams.get('outil'),'revision');assert.equal(get(r.daily).searchParams.get('outil'),'daily');
  assert(!Object.values(r).some(x=>typeof x==='string'&&x.includes('outil=paper')));
  assert(existsSync(resolve(root,r.course.slice(3),'index.html')),r.course);courseCount++;
 }
 const example=c.skills[0],day=localDay(),previous=plusDays(day,-2),other=c.skills[1];
 const state={version:1,levels:{[level]:{records:{[example.id]:[{day,status:'wrong',difficulty:1}],[other.id]:[{day:previous,status:'correct',difficulty:1}]},daily:{day,correct:1,valid:2,chapter:0}}}};
 const data=snapshot({enabled:true,state},level,day);
 assert.equal(data.total,c.skills.length);assert.equal(data.observed,2);assert.equal(data.consolidate,1);assert.equal(data.review,1);assert.equal(data.daily.correct,1);assert.equal(data.priorities[0].id,example.id);
 assert(skillRoute(level,data.priorities[0]).includes('notion='+encodeURIComponent(example.id)));
 assert.equal(snapshot({enabled:false,state},level,day).observed,0);assert.equal(snapshot({enabled:false,state},level,day).daily,null);
 assert.equal(snapshot({enabled:true,state:emptyProgress()},level,day).observed,0);
 for(const l of LEVELS.filter(l=>l!==level))assert.equal(snapshot({enabled:true,state},l,day).observed,0);
}
assert.throws(()=>skillRoute('6e',{id:'fake',chapter:1}));
class El{
 constructor(tag){this.tagName=tag;this.children=[];this.attrs={};this.events={};this._text='';this.value='';this.hidden=false;}
 set textContent(s){this._text=String(s);this.children=[];}get textContent(){return this._text+this.children.map(c=>c.textContent).join('');}
 append(...nodes){this.children.push(...nodes);}replaceChildren(...nodes){this._text='';this.children=nodes;}
 setAttribute(k,v){this.attrs[k]=String(v);}addEventListener(n,f){this.events[n]=f;}event(n){assert(this.events[n]);this.events[n]();}
}
let reads=0,writes=0;
const day=localDay(),id=curriculum['6e'].skills[0].id;
const saved=JSON.stringify({version:1,levels:{'6e':{records:{[id]:[{day,status:'wrong',difficulty:1}]},daily:{day,correct:0,valid:1,chapter:1}}}});
function dom(page,query,raw=saved){
 const html=readFileSync(new URL('./'+page+'.html',import.meta.url),'utf8'),ids=[...html.matchAll(/<([a-z]+)([^>]*?)\bid="([^"]+)"([^>]*)>/g)];
 assert.equal(ids.length,new Set(ids.map(m=>m[3])).size);
 const map=new Map(ids.map(m=>{const el=new El(m[1]);el.hidden=/\bhidden\b/.test(m[2]+m[4]);return [m[3],el];}));
 const $=id=>{assert(map.has(id),'id absent '+id);return map.get(id);};
 const events={};reads=writes=0;
 globalThis.document={body:{dataset:{espace:page}},getElementById:$,createElement:t=>new El(t)};
 globalThis.location={search:query};
 globalThis.window={addEventListener:(name,fn)=>events[name]=fn,localStorage:{getItem:k=>{assert.equal(k,STORAGE_KEY);reads++;return raw;},setItem(){writes++;},removeItem(){writes++;}}};
 return {$,events};
}
for(const level of LEVELS){
 let {$,events}=dom('eleve','?niveau='+level+'&chapitre=1');await import('./espaces.mjs?eleve='+level);
 assert.equal($('space-level').value,level);assert.equal($('space-chapter').value,'1');
 assert.equal($('study-test').href,routes(level,1).test);
 assert.equal($('study-course').href,routes(level,1).course);
 assert.equal($('study-revision').href,routes(level,1).revision);
 assert.equal($('student-exam').hidden,!routes(level).exam);assert.equal($('study-holidays').href,planningRoute(level,'vacances'));assert.equal($('study-transition-card').hidden,!NEXT[level].length);
 if(level==='6e'){assert($('student-summary').textContent.includes('1 savoir-faire observé'));assert.equal($('student-priorities').children.length,1);assert($('daily-message').textContent.includes('réalisé'));}
 else assert.equal($('student-priorities').children.length,0);
 $('space-chapter').value='2';$('space-chapter').event('change');assert.equal($('study-test').href,routes(level,2).test);
 $('space-level').value='5e';$('space-level').event('change');assert.equal($('space-chapter').value,'0');assert.equal($('study-test').href,routes('5e').test);
 events.pageshow();assert.equal(writes,0);
 ({$,events}=dom('parents','?niveau='+level));await import('./espaces.mjs?parents='+level);
 assert.equal(reads,0,'le parent ne lit rien avant une demande');assert.equal($('family-progress').hidden,true);
 assert.equal($('family-chapters').children.length,FAMILY_GUIDES[level].chapters.length);assert.equal($('family-competences').children.length,6);
 assert.equal($('family-exam').hidden,!routes(level).exam);assert.equal($('family-holidays').href,planningRoute(level,'vacances'));assert.equal($('family-transition-card').hidden,!NEXT[level].length);
 $('family-show').event('click');assert.equal(reads,1);assert.equal($('family-progress').hidden,false);
 if(level==='6e')assert.equal($('family-priorities').children.length,1);
 else assert.equal($('family-priorities').children.length,0);
 $('family-show').event('click');assert.equal($('family-summary').textContent,'');assert.equal($('family-progress').hidden,true);
 $('family-show').event('click');$('space-level').value='4e';$('space-level').event('change');assert.equal($('family-progress').hidden,true);assert.equal(reads,2);assert.equal($('family-priorities').children.length,0);
 $('family-show').event('click');events.pageshow();assert.equal($('family-progress').hidden,true);assert.equal(writes,0);
}
const {$}=dom('parents','?niveau=inexistant',null);await import('./espaces.mjs?absent=1');assert.equal(reads,0);$('family-show').event('click');assert($('family-summary').textContent.includes('Aucun suivi mémorisé'));assert.equal(writes,0);
console.log(courseCount+' chemins de cours, 10 espaces élèves et 10 espaces parents : navigation, suivi local, consentement et isolation par classe OK (DOM simulé).');
