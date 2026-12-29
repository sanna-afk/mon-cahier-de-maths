/* Contrôles d'intégration et de logique, pas un rendu CSS. */
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {curriculum} from './catalogue.mjs';
import {grade,answerText} from './moteur.mjs';
import {responseState,fingerprint} from './moteur-test.mjs';
import {seeded} from './parcours-moteur.mjs';
import {EXAM_LEVELS,EXAM_INFO,allowedThemes,drill,paperLinks,examRoute} from './examens-donnees.mjs';
import {WRITTEN} from './examens-redaction.mjs';
import {routes,skillRoute} from './espaces-donnees.mjs';
const root=process.argv[2]??'..';
let series=0,count=0,written=0,questions=0;
function expected(ex){return (ex.answer.kind==='fields'?ex.answer.fields:[ex.answer]).map(answerText);}
for(const l of EXAM_LEVELS){
 assert.equal(routes(l).exam,examRoute(l));
 for(let scope=0;scope<=curriculum[l].chapters.length;scope++){
  for(const [mode,theme] of [['challenge','all'],['practice','all'],...allowedThemes(l,scope).map(t=>['practice',t.id])]){
   for(let j=0;j<20;j++){
    const t=drill({level:l,scope,theme,mode},seeded([l,scope,theme,mode,j].join('|')));series++;
    assert.equal(t.exercises.length,mode==='practice'?5:EXAM_INFO[l].challengeSize);assert.equal(new Set(t.exercises.map(fingerprint)).size,t.exercises.length);
    const allowed=allowedThemes(l,scope).filter(t=>theme==='all'||t.id===theme).flatMap(t=>t.entries);
    for(const e of t.exercises){
     const x=allowed.find(a=>a.source===e.sourceLevel&&a.skill.id===e.id);assert(x,l+' '+e.id);assert.equal(e.chapter,x.skill.chapter);
     assert(e.sourceLevel!==l||e.chapter<=scope);assert.equal(e.difficulty,0);assert(e.question&&e.steps.length);
     if(l==='1re'||l==='1reES')assert.equal(e.answer.kind,'number');
     const values=expected(e);assert.equal(responseState(e,values),'complete');assert.equal(grade(e,values).status,'correct');
     assert(existsSync(resolve(root,routes(e.sourceLevel,e.chapter).course.slice(3),'index.html')));
     assert(skillRoute(e.sourceLevel,{...x.skill,difficulty:e.difficulty}).includes('notion='+encodeURIComponent(e.id)));count++;
    }
   }
  }
 }
 for(const p of paperLinks(l)){
  for(const path of [p.subject,p.correction])assert(existsSync(path.startsWith('../')?resolve(root,path.slice(3)):new URL('./'+path,import.meta.url)));
 }
 for(const e of WRITTEN[l]){
  written++;assert(e.chapter>0&&e.chapter<=curriculum[l].chapters.length);assert.equal(e.questions.length,3);assert(e.statement.length&&e.criteria.length===3&&e.minutes>=10);
  for(const q of e.questions){questions++;assert(q.q&&q.a.length);for(const txt of [q.q,...q.a])assert.equal([...txt.matchAll(/\[\[/g)].length,[...txt.matchAll(/\]\]/g)].length,txt);}
 }
 console.log(l+': exercices et liens OK');
}
assert.throws(()=>drill({level:'3e',scope:-1}));
assert.throws(()=>drill({level:'3e',scope:0,theme:'999'}));
assert.throws(()=>drill({level:'1re',scope:0,mode:'challenge',theme:'0'}));
console.log(series+' séries · '+count+' questions · '+written+' exercices rédigés ('+questions+' questions), intégration et périmètre OK.');
// Simulation DOM des vrais écrans.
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
const html=readFileSync(new URL('./examens.html',import.meta.url),'utf8'),ids=[...html.matchAll(/<([a-z0-9]+)([^>]*?)\bid="([^"]+)"([^>]*)>/g)];assert.equal(ids.length,new Set(ids.map(m=>m[3])).size);
let confirm=true,timer=null;
function dom(search){
 const map=new Map(ids.map(m=>{const el=new El(m[1]);el.hidden=/\bhidden\b/.test(m[2]+m[4]);return [m[3],el];}));
 const $=id=>{assert(map.has(id),id);return map.get(id);};
 globalThis.document={getElementById:$,createElement:t=>new El(t),createElementNS:(_ns,t)=>new El(t),createTextNode:t=>new El('#text',t)};
 globalThis.location={search};globalThis.window={confirm:()=>confirm,setInterval:f=>{timer=f;return 1;},clearInterval:()=>{timer=null;}};
 return $;
}
function fill($,ex,values){
 const nodes=$('exam-fields').querySelectorAll('input');
 if(ex.answer.kind==='choice'){for(const input of nodes)input.checked=input.value===values[0];}else nodes.forEach((v,i)=>v.value=values[i]);
}
for(const level of EXAM_LEVELS){
 const $=dom('?niveau='+level);await import('./examens.mjs?level='+level);
 assert.equal($('exam-level').value,level);assert.equal($('exam-scope').value,'0');assert.equal($('exam-writing-list').children.length,0);
 const scope=curriculum[level].chapters.length;$('exam-scope').value=String(scope);$('exam-scope').event('change');assert.equal($('exam-writing-list').children.length,WRITTEN[level].length);
 for(const button of $('exam-writing-list').querySelectorAll('button')){
  button.event('click');assert(!$('exam-written').hidden);assert($('exam-written-solution').hidden);assert.equal($('exam-written-answers').children.length,0);assert.equal($('exam-written-questions').children.length,3);
  $('exam-written-show').event('click');assert(!$('exam-written-solution').hidden);assert.equal($('exam-written-answers').children.length,3);assert.equal($('exam-written-criteria').children.length,3);$('exam-written-show').event('click');assert($('exam-written-solution').hidden);$('exam-written-back').event('click');assert(!$('exam-home').hidden);
 }
 let random=Math.random;Math.random=seeded('practice'+level);const p=drill({level,scope,mode:'practice',theme:'all'},seeded('practice'+level));$('exam-practice').event('click');Math.random=random;
 assert(!$('exam-quiz').hidden);assert($('exam-timer').hidden);
 $('exam-answer').event('submit');assert($('exam-feedback').textContent.includes('Complète'));assert($('exam-correction').hidden);
 fill($,p.exercises[0],expected(p.exercises[0]));$('exam-answer').event('submit');assert($('exam-feedback').textContent.startsWith('Exact'));$('exam-next').event('click');
 for(let i=1;i<5;i++){$('exam-skip').event('click');assert(!$('exam-correction').hidden);$('exam-next').event('click');}
 assert(!$('exam-result').hidden);assert.equal($('exam-result-score').textContent,'1 / 5 réponses justes');assert.equal($('exam-result-list').children.length,5);$('exam-result-back').event('click');
 // In challenge mode: no correction before submission; position navigation,
 // preservation of answers and expiration.
 $('exam-timed').checked=true;random=Math.random;Math.random=seeded('challenge'+level);const t=drill({level,scope,mode:'challenge'},seeded('challenge'+level));$('exam-challenge').event('click');Math.random=random;
 assert(!$('exam-timer').hidden);assert(timer);assert($('exam-practice-actions').hidden);
 fill($,t.exercises[0],expected(t.exercises[0]));$('exam-answer').event('input');$('exam-answer').event('submit');assert($('exam-correction').hidden);$('exam-prev').event('click');
 assert.equal(readValue($,t.exercises[0]),expected(t.exercises[0])[0]);
 confirm=false;$('exam-finish').event('click');assert(!$('exam-quiz').hidden);confirm=true;
 const originalNow=Date.now;Date.now=()=>originalNow()+EXAM_INFO[level].minutes*60000+1000;timer();Date.now=originalNow;
 assert($('exam-result-detail').textContent.startsWith('Temps écoulé'));assert.equal($('exam-result-score').textContent,'1 / '+EXAM_INFO[level].challengeSize+' réponses justes');assert.equal(timer,null);
 $('exam-result-back').event('click');assert(!$('exam-home').hidden);
 console.log(level+': quiz, correction, rédaction, minuteur et remise OK');
}
function readValue($,e){const fields=$('exam-fields');return e.answer.kind==='choice'?fields.querySelector('input:checked')?.value:fields.querySelectorAll('input')[0]?.value;}
