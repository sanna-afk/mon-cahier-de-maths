/* Test fonctionnel sans moteur de rendu : node generateurs/test-interface.mjs.
   Vérifie les événements, les choix et les compteurs ; pas le rendu CSS. */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {SKILLS,generate} from './sixieme.mjs';
import {answerText} from './moteur.mjs';
class El{
 constructor(tag,text=''){this.tagName=tag;this.children=[];this.attrs={};this.events={};this.dataset={};this.value='';this.hidden=false;this.disabled=false;this.checked=false;this._text=text;this.className='';this.classList={toggle:(name,on)=>{let parts=this.className.split(' ').filter(x=>x&&x!==name);if(on)parts.push(name);this.className=parts.join(' ');}};}
 set textContent(s){this._text=String(s);this.children=[];}
 get textContent(){return this._text+this.children.map(c=>c.textContent).join('');}
 append(...nodes){this.children.push(...nodes);}
 replaceChildren(...nodes){this._text='';this.children=nodes;}
 setAttribute(k,v){this.attrs[k]=String(v);}
 removeAttribute(k){delete this.attrs[k];}
 addEventListener(name,fn){this.events[name]=fn;}
 focus(){this.focused=true;}
 event(name){this.events[name]?.({preventDefault(){}});}
 querySelectorAll(s){
  const wanted=s.startsWith('button')?'button':'input';
  const all=this.children.flatMap(x=>[x,...x.querySelectorAll(s)]);
  return all.filter(x=>x.tagName===wanted&&(!s.includes(':checked')||x.checked)&&(!s.includes(':not(:disabled)')||!x.disabled));
 }
 querySelector(s){return this.querySelectorAll(s)[0]??null;}
}
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);
const map=new Map(ids.map(id=>[id,new El('div')]));
globalThis.document={getElementById:id=>{assert(map.has(id),id);return map.get(id);},createElement:t=>new El(t),createElementNS:(_ns,t)=>new El(t),createTextNode:t=>new El('#text',t)};
globalThis.location={search:'?chapitre=5&notion=partage&difficulte=1'};
const $=id=>map.get(id);
const x=0.31415926;Math.random=()=>x;
await import('./app.mjs');
assert.equal($('chapter').children.length,19);
assert.match($('question-title').textContent,/tablette/);
function fill(skill,d=1){
 const ex=generate(skill,d,()=>x),a=ex.answer,inputs=$('answer-fields').querySelectorAll('input');
 if(a.kind==='choice'){inputs.forEach(i=>i.checked=i.value===a.expected);}
 else if(a.kind==='fields'){a.fields.forEach((v,i)=>inputs[i].value=String(v.expected.n)+'/'+v.expected.d);}
 else inputs[0].value=String(a.expected.n)+'/'+a.expected.d;
 return ex;
}
$('hint').event('click');assert(!$('hint-box').hidden);
$('hint').event('click');assert($('hint-box').hidden);
$('answer-form').event('submit');assert.equal($('feedback').dataset.status,'invalid');
fill('partage');$('answer-form').event('submit');
assert.equal($('feedback').dataset.status,'correct');assert(!$('solution').hidden);assert.equal($('count-correct').textContent,'1');assert($('verify').disabled);
$('answer-form').event('submit');assert.equal($('count-correct').textContent,'1');
$('next').event('click');assert(!$('verify').disabled);assert($('solution').hidden);
$('reveal').event('click');assert(!$('solution').hidden);assert.equal($('count-revealed').textContent,'1');assert($('verify').disabled);
$('reveal').event('click');assert($('solution').hidden);$('reveal').event('click');assert.equal($('count-revealed').textContent,'1');
let checked=0;
for(const s of SKILLS){
 $('chapter').value=String(s.chapter);$('chapter').event('change');
 $('skill').value=s.id;$('skill').event('change');
 for(let d=0;d<3;d++){
   const choice=$('difficulty-list').children[d];choice.event('click');
   $('next').event('click');
   const ex=fill(s.id,d);$('answer-form').event('submit');
   assert.equal($('feedback').dataset.status,'correct',s.id+' '+d);
   assert.equal($('solution-steps').children.length,ex.steps.length);
   assert($('result').textContent.includes('Réponse'));
   assert(!$('question-title').textContent.includes('[['));
   assert(!$('solution-steps').textContent.includes('[['));
   checked++;
 }
}
assert.equal(checked,SKILLS.length*3);
console.log('Interface simulée : '+checked+' parcours générateur × difficulté ; sélection, indice, validation, corrigé, nouvel exercice et compteurs : OK.');
