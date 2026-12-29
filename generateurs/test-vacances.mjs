/* Contrôles de sélection, de tirage et d'interaction. Pas de rendu visuel CSS. */
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {LEVELS,curriculum} from './catalogue.mjs';
import {grade,answerText} from './moteur.mjs';
import {fingerprint,responseState} from './moteur-test.mjs';
import {seeded} from './parcours-moteur.mjs';
import {NEXT,DURATIONS,THEMES,buildPlan,drawSession,cleanPlans,completeSession,doneFor,readPlans,writePlans,clearPlans,savedPrograms,planKey,PLAN_STORAGE,planningRoute} from './vacances-donnees.mjs';
import {routes,skillRoute} from './espaces-donnees.mjs';
const root=process.argv[2]??'..';
let plans=0,draws=0,questions=0;
function expected(ex){return (ex.answer.kind==='fields'?ex.answer.fields:[ex.answer]).map(answerText);}
for(const l of LEVELS){
 assert.equal(THEMES[l].length,6);
 for(const target of [null,...NEXT[l]])for(let scope=1;scope<=curriculum[l].chapters.length;scope++)for(const weeks of DURATIONS){
  const p=buildPlan({level:l,target,scope,weeks});plans++;
  assert.equal(p.sessions.length,weeks*3);assert.equal(p.target,target);assert.equal(p.level,l);
  const completed=completeSession(cleanPlans(null),p,0);assert.deepEqual(doneFor(completed,p),[0]);assert.deepEqual(doneFor(completeSession(completed,p,0),p),[0]);assert.equal(planKey(savedPrograms(completed)[0]),planKey(p));
  for(const s of p.sessions){
   assert(s.skills.every(skill=>curriculum[l].skills.includes(skill)&&skill.chapter<=scope));assert.equal(s.week,Math.floor(s.index/3)+1);assert.equal(s.skills.length,3);
   for(let j=0;j<4;j++){
    const t=drawSession(p,s.index,seeded([l,target,scope,weeks,s.index,j].join('|')));draws++;
    assert.equal(t.exercises.length,3);assert.equal(new Set(t.exercises.map(fingerprint)).size,3);
    for(const [i,e] of t.exercises.entries()){
     assert.equal(e.level??l,l);assert.equal(e.id,s.skills[i].id);assert.equal(e.chapter,s.skills[i].chapter);assert.equal(e.difficulty,s.difficulty);assert(e.question&&e.steps.length);
     const answers=expected(e);assert.equal(responseState(e,answers),'complete');assert.equal(grade(e,answers).status,'correct');
     assert(existsSync(resolve(root,routes(l,e.chapter).course.slice(3),'index.html')));
     assert(skillRoute(l,{...s.skills[i],difficulty:e.difficulty}).includes('notion='+encodeURIComponent(e.id)));questions++;
    }
   }
  }
 }
 assert.equal(planningRoute(l,'transition').includes('objectif=transition'),NEXT[l].length>0);
 console.log(l+': programmes, tirages et liens OK');
}
assert.throws(()=>buildPlan({level:'6e',target:'2de',scope:19,weeks:2}));
assert.throws(()=>buildPlan({level:'6e',target:null,scope:0,weeks:2}));
assert.throws(()=>buildPlan({level:'Tle',target:'TleE',scope:16,weeks:2}));
assert.throws(()=>buildPlan({level:'6e',target:null,scope:19,weeks:3}));
assert.deepEqual(cleanPlans({version:1,plans:{'6e:vacances:19:2':[0,0,1,6,-1,'3'],'6e:2de:19:2':[0],'__proto__':[0]}}).plans,{'6e:vacances:19:2':[0,1]});
const p6=buildPlan({level:'6e',target:'5e',scope:19,weeks:2}),p5=buildPlan({level:'5e',target:'4e',scope:20,weeks:2}),data=new Map();
const storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
assert.equal(readPlans(storage).enabled,false);
let s=completeSession(cleanPlans(null),p6,2);s=completeSession(s,p5,0);
assert.deepEqual(doneFor(s,p6),[2]);assert.equal(writePlans(storage,s),true);assert.equal(readPlans(storage).enabled,true);assert.equal(savedPrograms(readPlans(storage).state).length,2);
assert.equal(clearPlans(storage),true);assert.equal(readPlans(storage).enabled,false);
console.log(plans+' plans · '+draws+' séances tirées · '+questions+' questions distinctes dans chaque séance, réponse attendue et périmètre contrôlés.');
// DOM simulé : seuls les événements, les réponses et la persistance sont vérifiés.
class El{
 constructor(tag,text=''){this.tagName=tag;this.children=[];this.attrs={};this.events={};this.dataset={};this._value='';this._text=text;this.hidden=false;this.disabled=false;this.checked=false;this.className='';this.classList={toggle:(n,on)=>{let l=this.className.split(' ').filter(x=>x&&x!==n);if(on)l.push(n);this.className=l.join(' ');},add:n=>{if(!this.className.split(' ').includes(n))this.className+=' '+n;}};}
 set textContent(v){this._text=String(v);this.children=[];}get textContent(){return this._text+this.children.map(c=>c.textContent).join('');}
 set value(v){this._value=String(v);}get value(){return this._value;}
 append(...nodes){this.children.push(...nodes);}replaceChildren(...nodes){this._text='';this.children=nodes;if(this.tagName==='select')this.value=nodes[0]?.value??'';}
 setAttribute(k,v){this.attrs[k]=String(v);}removeAttribute(k){delete this.attrs[k];}
 addEventListener(n,f){this.events[n]=f;}focus(){this.focused=true;}event(n){assert(this.events[n],n+' '+this.tagName);this.events[n]({preventDefault(){}});}
 querySelectorAll(selector){
  const all=this.children.flatMap(x=>[x,...x.querySelectorAll('*')]);if(selector==='*')return all;
  return all.filter(x=>selector.split(',').some(s=>s.startsWith('.')?x.className.split(' ').includes(s.slice(1)):x.tagName===s.split(':')[0]&&(!s.includes(':checked')||x.checked)));
 }
 querySelector(s){return this.querySelectorAll(s)[0]??null;}
}
const html=readFileSync(new URL('./vacances.html',import.meta.url),'utf8'),ids=[...html.matchAll(/<([a-z0-9]+)([^>]*?)\bid="([^"]+)"([^>]*)>/g)];
assert.equal(ids.length,new Set(ids.map(m=>m[3])).size);
let reads=0,writes=0,confirm=true;
function dom(search){
 const map=new Map(ids.map(m=>{const el=new El(m[1]);el.hidden=/\bhidden\b/.test(m[2]+m[4]);return [m[3],el];}));
 const $=id=>{assert(map.has(id),id);return map.get(id);};$('holiday-weeks').value='2';reads=writes=0;
 globalThis.document={getElementById:$,createElement:t=>new El(t),createElementNS:(_ns,t)=>new El(t),createTextNode:t=>new El('#text',t)};
 globalThis.location={search};globalThis.window={localStorage:{getItem:k=>{assert.equal(k,PLAN_STORAGE);reads++;return storage.getItem(k);},setItem:(k,v)=>{writes++;storage.setItem(k,v);},removeItem:k=>{writes++;storage.removeItem(k);}},confirm:()=>confirm};
 return $;
}
for(const level of LEVELS){
 const $=dom('?niveau='+level+'&objectif=transition');await import('./vacances.mjs?level='+level);
 assert.equal($('holiday-level').value,level);assert.equal($('holiday-target-wrap').hidden,NEXT[level].length===0);
 $('holiday-form').event('submit');assert($('holiday-alert').textContent.includes('Choisis'));assert($('holiday-plan').hidden);
 $('holiday-chapter').value=String(curriculum[level].chapters.length);$('holiday-form').event('submit');
 assert(!$('holiday-plan').hidden);assert.equal($('holiday-weeks-list').children.length,2);
 const start=$('holiday-weeks-list').querySelectorAll('button')[0];start.event('click');assert(!$('holiday-exercise').hidden);assert($('holiday-plan').hidden);
 $('holiday-answer').event('submit');assert($('holiday-feedback').textContent.includes('Complète'));assert($('holiday-correction').hidden);
 $('holiday-hint-button').event('click');
 for(let i=0;i<3;i++){$('holiday-skip').event('click');assert(!$('holiday-correction').hidden);assert($('holiday-steps').children.length);$('holiday-next').event('click');}
 assert(!$('holiday-result').hidden);assert($('holiday-result-text').textContent.includes('3 sans réponse'));
 assert.equal(writes,0,'no opt-in no persistence');
 $('holiday-back').event('click');assert($('holiday-plan-progress').textContent.startsWith('1 / 6'));
 $('holiday-weeks-list').querySelectorAll('button')[0].event('click');confirm=false;$('holiday-leave').event('click');assert(!$('holiday-exercise').hidden);confirm=true;$('holiday-leave').event('click');assert(!$('holiday-plan').hidden);
 assert($('holiday-plan-progress').textContent.startsWith('1 / 6'));
 $('holiday-save').checked=true;$('holiday-save').event('change');assert.equal(writes,1);
 const saved=readPlans(storage).state;assert.equal(savedPrograms(saved).length,1);assert.equal(Object.values(saved.plans)[0].length,1);
 $('holiday-clear').event('click');assert.equal(readPlans(storage).enabled,false);assert.equal($('holiday-saved').children.length,0);
 console.log(level+': interface et mémorisation facultative OK');
}
// Vérification de la reprise du programme sur une nouvelle page et du clic
// pour une réponse juste, une réponse fausse et une réponse non donnée.
const special=buildPlan({level:'6e',target:'5e',scope:19,weeks:2});
writePlans(storage,completeSession(cleanPlans(null),special,2));
const $=dom('?niveau=3e');await import('./vacances.mjs?resume=1');
assert.equal($('holiday-saved').children.length,1);$('holiday-saved').querySelector('button').event('click');
assert.equal($('holiday-level').value,'6e');assert.equal($('holiday-target').value,'5e');assert.equal($('holiday-chapter').value,'19');assert($('holiday-plan-progress').textContent.startsWith('1 / 6'));
const originalRandom=Math.random;Math.random=seeded('ui-correct');const drawn=drawSession(special,0,seeded('ui-correct'));
$('holiday-weeks-list').querySelectorAll('button')[0].event('click');Math.random=originalRandom;
function fill(ex,values){const nodes=$('holiday-fields').querySelectorAll('input');if(ex.answer.kind==='choice'){for(const input of nodes)input.checked=input.value===values[0];}else nodes.forEach((v,i)=>v.value=values[i]);}
fill(drawn.exercises[0],expected(drawn.exercises[0]));$('holiday-answer').event('submit');assert($('holiday-feedback').textContent.startsWith('Exact'));$('holiday-next').event('click');
const e=drawn.exercises[1],wrong=expected(e);
if(e.answer.kind==='choice')wrong[0]=e.answer.options.find(x=>x!==wrong[0]);else {const a=e.answer.kind==='fields'?e.answer.fields[0]:e.answer;wrong[0]=a.expected.n===0?'1':'0';}
fill(e,wrong);$('holiday-answer').event('submit');assert($('holiday-feedback').textContent.includes('pas encore juste'));$('holiday-next').event('click');
$('holiday-skip').event('click');$('holiday-next').event('click');assert($('holiday-result-text').textContent.includes('1 réponse juste sur 3'));assert.deepEqual(doneFor(readPlans(storage).state,special),[0,2]);
console.log('Reprise du programme, réponse juste, fausse, sans réponse, aucune note ni réponse conservée : OK.');
