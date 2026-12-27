/* Simulation DOM des 4 niveaux, pas un rendu CSS. */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {LEVELS,curriculum,generateFor} from './catalogue.mjs';
class El{
 constructor(tag,text=''){this.tagName=tag;this.children=[];this.attrs={};this.events={};this.dataset={};this.value='';this.hidden=false;this.disabled=false;this.checked=false;this.open=false;this._text=text;this.className='';this.classList={toggle:(name,on)=>{let parts=this.className.split(' ').filter(x=>x&&x!==name);if(on)parts.push(name);this.className=parts.join(' ');}};}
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
import {createTest,MIXED} from './moteur-test.mjs';
const html=readFileSync(new URL('./test.html',import.meta.url),'utf8');const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);const map=new Map(ids.map(id=>[id,new El('div')]));globalThis.document={getElementById:id=>{assert(map.has(id),id);return map.get(id);},createElement:t=>new El(t),createTextNode:t=>new El('#text',t)};const $=id=>map.get(id);
globalThis.location={search:'?niveau=5e&chapitre=3'};const seeded=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);Math.random=seeded(71);
await import('./test-app.mjs');assert.equal($('test-grade').value,'5e');assert.equal($('test-chapter').value,'3');
for(const [i,level] of LEVELS.entries()){
 $('test-grade').value=level;$('test-grade').event('change');assert.equal($('test-chapter').children.length,curriculum[level].chapters.length+1);assert.equal($('test-chapter').value,'0');$('test-size').value='40';$('test-size').event('change');assert.match($('scope-help').textContent,new RegExp(String(curriculum[level].skills.length)+' savoir-faire'));
 Math.random=seeded(2027+i);const expected=createTest({level,chapter:0,difficulty:MIXED,size:40},seeded(2027+i));$('test-config-form').event('submit');assert(!$('active-test').hidden);assert($('test-results').hidden);assert.equal($('correction-list').children.length,0);assert.match($('test-context').textContent,new RegExp(level));
 for(const [j,ex] of expected.exercises.entries()){
  assert.equal($('test-question-number').textContent,`Question ${j+1} sur 40`);const a=ex.answer,inputs=$('test-answer-fields').querySelectorAll('input');if(a.kind==='choice')inputs.forEach(x=>x.checked=x.value===a.expected);else (a.kind==='fields'?a.fields:[a]).forEach((v,k)=>inputs[k].value=v.expected.n+'/'+v.expected.d);$('test-answer-fields').event('input');$('test-answer-form').event('submit');
 }
 assert(!$('test-confirm').hidden);assert.match($('confirm-text').textContent,/toutes les réponses/);$('accept-confirm').event('click');assert(!$('test-results').hidden);assert.equal($('test-score').textContent,'20 / 20');assert.equal($('correction-list').children.length,40);assert($('correction-list').children.every(x=>x.textContent.includes('Réponse attendue')));$('new-config').event('click');assert(!$('config').hidden);
}
console.log('4 sessions complètes de 40 questions, niveau et note 20/20 vérifiés, 160 corrigés affichables : OK.');
