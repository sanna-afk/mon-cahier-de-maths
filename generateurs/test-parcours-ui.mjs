/* Simulation DOM : navigation, remise, suivi, impression, erreurs, minuteur.
   Ne mesure ni le CSS, ni les dimensions d'écran. */
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {LEVELS,curriculum} from './catalogue.mjs';
import {STORAGE_KEY} from './parcours-moteur.mjs';
import {ERRORS} from './erreurs.mjs';
import {paperProfile} from './papier.mjs';
class El{
 constructor(tag,text=''){this.tagName=tag;this.children=[];this.attrs={};this.events={};this.dataset={};this._value='';this._text=text;this.hidden=false;this.disabled=false;this.checked=false;this.open=false;this.className='';this.classList={toggle:(n,on)=>{let l=this.className.split(' ').filter(x=>x&&x!==n);if(on)l.push(n);this.className=l.join(' ');},add:n=>{if(!this.className.split(' ').includes(n))this.className+=' '+n;}};}
 set textContent(s){this._text=String(s);this.children=[];}get textContent(){return this._text+this.children.map(c=>c.textContent).join('');}
 set value(v){this._value=String(v);}get value(){return this._value;}
 append(...nodes){this.children.push(...nodes);}
 replaceChildren(...nodes){this._text='';this.children=nodes;if(this.tagName==='select'){this._value=nodes[0]?.value??'';}}
 setAttribute(k,v){this.attrs[k]=String(v);}removeAttribute(k){delete this.attrs[k];}
 addEventListener(name,fn){this.events[name]=fn;}
 focus(){this.focused=true;}
 event(name){assert(this.events[name],'Événement absent '+name+' '+this.tagName);this.events[name]({preventDefault(){}});}
 querySelectorAll(selector){
  const list=this.children.flatMap(x=>[x,...x.querySelectorAll('*')]);
  if(selector==='*')return list;
  return list.filter(x=>selector.split(',').some(s=>{
   if(s.startsWith('.'))return x.className.split(' ').includes(s.slice(1));
   const tag=s.split(':')[0];return x.tagName===tag&&(!s.includes(':checked')||x.checked)&&(!s.includes(':not(:disabled)')||!x.disabled);
  }));
 }
 querySelector(s){return this.querySelectorAll(s)[0]??null;}
}
const html=readFileSync(new URL('./parcours.html',import.meta.url),'utf8');
const ids=[...html.matchAll(/<([a-z]+)([^>]*?)\bid="([^"]+)"([^>]*)>/g)];
assert.equal(ids.length,new Set(ids.map(m=>m[3])).size);
const store=new Map(),storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
function dom(query){
 const map=new Map(ids.map(m=>{const el=new El(m[1]);el.hidden=/\bhidden\b/.test(m[2]+m[4]);return [m[3],el];}));
 const $=id=>{assert(map.has(id),'id absent '+id);return map.get(id);};
 for(const n of ['revision','daily','paper','errors','exam']){const b=new El('button');b.dataset.tool=n;$('tool-nav').append(b);$('panel-'+n).append(new El('h2'));}
 for(const [id,val] of Object.entries({'progress-filter':'all','diagnostic-size':'20','paper-size':'5','paper-difficulty':'mixte','paper-kind':'evaluation','paper-variants':'2','paper-space':'sheet','exam-level':'3e'}))$(id).value=val;
 $('exam-timed').checked=false;
 let printCount=0,confirmResult=true,timer=null;
 globalThis.document={getElementById:$,createElement:t=>new El(t),createElementNS:(_ns,t)=>new El(t),createTextNode:t=>new El('#text',t)};
 globalThis.location={search:query};
 globalThis.window={localStorage:storage,confirm:()=>confirmResult,print:()=>printCount++,setInterval:f=>{timer=f;return 1;},clearInterval:()=>{timer=null;}};
 return {$,selectTool:n=>$('tool-nav').children.find(b=>b.dataset.tool===n).event('click'),printCount:()=>printCount,confirm:v=>{confirmResult=v;},timer:()=>timer};
}
function fill($){
 const fields=$('plus-fields').querySelectorAll('input');
 if(fields[0]?.type==='radio'){fields[0].checked=true;}else for(const i of fields)i.value='1';
 $('plus-answer-form').event('input');
}
function submitAll($,n){
 for(let i=0;i<n;i++){fill($);$('plus-answer-form').event('submit');}
}
for(const level of LEVELS){
 store.clear();const ui=dom('?niveau='+encodeURIComponent(level)),{$,selectTool}=ui;
 await import('./parcours-app.mjs?ui='+level);
 assert.equal($('plus-level').value,level);
 assert.equal($('panel-revision').hidden,false);
 assert.equal($('progress-list').children.length,curriculum[level].skills.length);
 // suivi facultatif, un diagnostic rempli, navigation et correction après remise.
 assert.equal(store.has(STORAGE_KEY),false);
 $('save-progress').checked=true;$('save-progress').event('change');assert(store.has(STORAGE_KEY));
 $('start-diagnostic').event('click');
 assert(!$('plus-session').hidden);assert($('plus-result').hidden);assert($('plus-level').disabled);
 fill($);$('plus-answer-form').event('submit');$('plus-prev').event('click');assert($('plus-fields').querySelectorAll('input').some(x=>x.value==='1'||x.checked));
 ui.confirm(false);$('plus-finish').event('click');assert(!$('plus-session').hidden);ui.confirm(true);
 submitAll($,20);assert(!$('plus-result').hidden);assert.equal($('plus-corrections').children.length,20);
 assert.equal($('plus-competences').children.length,6);
 assert(JSON.parse(store.get(STORAGE_KEY)).levels[level]);$('result-back').event('click');
 $('start-adaptive').event('click');submitAll($,5);assert(!$('plus-result').hidden);$('result-back').event('click');
 // Défi du jour : premier résultat uniquement.
 selectTool('daily');$('daily-chapter').value='1';$('start-daily').event('click');assert(!$('plus-session').hidden);
 submitAll($,5);assert(!$('plus-result').hidden);const saved=store.get(STORAGE_KEY);$('result-back').event('click');
 assert.match($('daily-result').textContent,/Défi réalisé/);$('start-daily').event('click');submitAll($,5);
 assert.equal(store.get(STORAGE_KEY),saved);$('result-back').event('click');
 // Fiches : sélection vide refusée, plan A/B, sujet sans corrigé, corrigé séparé, impression.
 selectTool('paper');$('paper-select-none').event('click');$('paper-form').event('submit');assert.match($('paper-feedback').textContent,/au moins/);assert($('paper-preview').hidden);
 $('paper-select-all').event('click');$('paper-form').event('submit');assert(!$('paper-preview').hidden);
 assert.equal($('paper-view').children.length,6);assert.match($('print-sheet').children[0].textContent,/Sujet A/);
 assert.equal($('print-sheet').querySelectorAll('.result').length,0);assert.equal($('print-sheet').querySelectorAll('input').length,0);assert(!$('print-sheet').textContent.includes('□'));assert.equal($('print-sheet').querySelectorAll('.paper-writing').length,5);
 $('paper-view').value='B-subject';$('paper-view').event('change');assert.match($('print-sheet').children[0].textContent,/Sujet B/);
 $('paper-view').value='B-answer';$('paper-view').event('change');assert.match($('print-sheet').children[0].textContent,/Corrigé B/);assert.equal($('print-sheet').querySelectorAll('.result').length,5);
 $('paper-view').value='B-teacher';$('paper-view').event('change');assert.match($('print-sheet').textContent,/Guide d’appréciation/);assert.match($('print-sheet').textContent,/Traces possibles dans une solution/);assert.match($('print-sheet').textContent,/Maîtrise fragile/);
 $('print-paper').event('click');assert.equal(ui.printCount(),1);
 // Focus compétence (exactement le sous-ensemble choisi), rédaction sur copie.
 const c=$('paper-competences').querySelectorAll('input').find(x=>!x.disabled);assert(c);c.checked=true;$('paper-competences').event('change');
 $('paper-communication').checked=true;$('paper-space').value='copy';$('paper-form').event('submit');assert(!$('paper-preview').hidden);assert.equal($('print-sheet').querySelectorAll('.paper-writing').length,0);
 $('paper-view').value='A-teacher';$('paper-view').event('change');assert.match($('print-sheet').textContent,/Communiquer/);
 const targeted=$('print-sheet').querySelectorAll('.teacher-criterion');assert.equal(targeted.length,2);
 // Fiche et réponse papier sans choix fermés.
 $('paper-kind').value='fiche';$('paper-space').value='sheet';$('paper-form').event('submit');assert(!$('paper-preview').hidden);assert.equal($('paper-view').children.length,4);

 // Banque : tous les exemples ont un détail de correction et un lien de notion.
 selectTool('errors');assert.equal($('error-list').children.length,ERRORS[level].length);
 for(const card of $('error-list').children){assert(card.querySelector('details'));assert.match(card.querySelector('a').href,/notion=/);}
 // Examen : parcours de première (questions courtes) et retour.
 selectTool('exam');$('exam-level').value='1re';$('exam-level').event('change');assert.match($('exam-name').textContent,/première/);
 $('start-exam').event('click');assert(!$('plus-session').hidden);submitAll($,10);
 assert(!$('plus-result').hidden);assert.equal($('plus-corrections').children.length,10);
 assert.match($('plus-result-score').textContent,/10/);$('result-back').event('click');
 ui.confirm(true);$('clear-progress').event('click');assert(!store.has(STORAGE_KEY));assert.equal($('save-progress').checked,false);
 console.log(level+': 5 parcours UI, remise, bilan, variantes, suivi et navigation OK (DOM simulé).');
}
// Minute écoulée : une remise automatique, aucun cumul possible.
store.clear();{
 const ui=dom('?niveau=3e&outil=exam'),{$}=ui;
 const realNow=Date.now;let time=1000000;Date.now=()=>time;
 try{
  await import('./parcours-app.mjs?timer');
  $('exam-timed').checked=true;$('start-exam').event('click');
  assert.match($('session-timer').textContent,/20 min 00/);assert(ui.timer());
  time+=20*60000;ui.timer()();
  assert(!$('plus-result').hidden);assert.match($('plus-result-message').textContent,/Temps écoulé/);
  assert.match($('plus-result-score').textContent,/0 \/ 10/);assert.equal(ui.timer(),null);
 }finally{Date.now=realNow;}
}
// Liens locaux vers les huit sujets existants (facultatif : racine du cahier).
const root=process.argv[2];if(root){for(const [folder,n] of [['1re-specialite',3],['1re-sans-specialite',2],['Tle-specialite',3]])for(let i=1;i<=n;i++)for(const type of ['enonce','corrige'])assert(existsSync(resolve(root,'sujets-bac',folder,'sujet'+i+'-'+type+'.pdf')));}
console.log('10 niveaux × 5 outils : parcours simulés réussis. Aucun rendu CSS ou PDF réel revendiqué.');
