/* Simulation DOM des 4 niveaux, pas un rendu CSS. */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {COLLEGE_LEVELS as LEVELS,curriculum,generateFor} from './catalogue.mjs';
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
const html=readFileSync(new URL('./test.html',import.meta.url),'utf8');const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);const map=new Map(ids.map(id=>[id,new El('div')]));globalThis.document={getElementById:id=>{assert(map.has(id),id);return map.get(id);},createElement:t=>new El(t),createElementNS:(_ns,t)=>new El(t),createTextNode:t=>new El('#text',t)};const $=id=>map.get(id);
globalThis.location={search:'?niveau=5e&chapitre=3'};const seeded=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);Math.random=seeded(71);
await import('./test-app.mjs');assert.equal($('test-grade').value,'5e');assert.equal($('test-chapter').value,'3');
for(const [i,level] of LEVELS.entries()){
 $('test-grade').value=level;$('test-grade').event('change');assert.equal($('test-chapter').children.length,curriculum[level].chapters.length+1);assert.equal($('test-chapter').value,'0');$('test-size').value='40';$('test-size').event('change');assert.match($('scope-help').textContent,new RegExp(String(curriculum[level].skills.length)+' savoir-faire'));
 Math.random=seeded(2027+i);const expected=createTest({level,chapter:0,difficulty:MIXED,size:40},seeded(2027+i));$('test-config-form').event('submit');assert(!$('active-test').hidden);assert($('test-results').hidden);assert.equal($('correction-list').children.length,0);assert.match($('test-context').textContent,new RegExp(level));
 for(const [j,ex] of expected.exercises.entries()){
  assert.equal($('test-question-number').textContent,`Question ${j+1} sur 40`);const a=ex.answer,inputs=$('test-answer-fields').querySelectorAll('input');if(a.kind==='choice')inputs.forEach(x=>x.checked=x.value===a.expected);else (a.kind==='fields'?a.fields:[a]).forEach((v,k)=>inputs[k].value=v.expected.n+'/'+v.expected.d);$('test-answer-fields').event('input');$('test-answer-form').event('submit');
 }
 assert(!$('test-confirm').hidden);assert.match($('confirm-text').textContent,/toutes les réponses/);$('accept-confirm').event('click');assert(!$('test-results').hidden);assert.equal($('test-score').hidden,level!=='3e');assert.equal($('test-score').textContent,level==='3e'?'20 / 20':'');
 assert.equal($('competence-list').children.length,6);assert.equal($('competence-list').children[5].dataset.mastery,'non-evaluee');assert.match($('competence-list').children[5].textContent,/rédaction/);
 assert.equal($('score-correct').textContent,'40');assert.match($('skill-bilan-list').textContent,/tous les savoir-faire proposés/);assert($('competence-list').textContent.includes('Très bonne maîtrise'));
 const skillLinks=$('skill-bilan-list').children.find(x=>x.dataset.group==='reussis').children[1].children.map(x=>x.children[0].href);
 assert.deepEqual(new Set(skillLinks),new Set(expected.exercises.map(ex=>'index.html?niveau='+level+'&chapitre='+ex.chapter+'&notion='+encodeURIComponent(ex.id))));

 assert($('correction-list').children.every(x=>x.children[0].textContent.includes('/1')===(level==='3e')));assert.equal($('correction-list').children.length,40);assert($('correction-list').children.every(x=>x.textContent.includes('Réponse attendue')));$('new-config').event('click');assert(!$('config').hidden);
}
// 3e : score non maximal, réponses fausses et vides, puis test vide après un changement de niveau.
$('test-grade').value='3e';$('test-grade').event('change');$('test-level').value='1';$('test-size').value='5';Math.random=seeded(610);
const mixed=createTest({level:'3e',chapter:0,difficulty:1,size:5},seeded(610));
$('test-config-form').event('submit');assert.match($('test-hero-description').textContent,/note sur 20/);
for(let j=0;j<5;j++){
 const ex=mixed.exercises[j],a=ex.answer,fields=a.kind==='fields'?a.fields:[a],inputs=$('test-answer-fields').querySelectorAll('input');
 if(j<3){const good=j<2;if(a.kind==='choice')inputs.forEach(x=>{x.checked=good?x.value===a.expected:x.value===a.options.find(v=>v!==a.expected);});else fields.forEach((v,k)=>inputs[k].value=String(v.expected.n+(good?0:v.expected.d))+'/'+v.expected.d);$('test-answer-fields').event('input');}
 $('test-answer-form').event('submit');
}
assert.match($('confirm-text').textContent,/0 point/);assert.match($('accept-confirm').textContent,/ma note/);$('accept-confirm').event('click');
assert.equal($('test-score').textContent,'8 / 20');assert(!$('test-score').hidden);assert.equal($('score-correct').textContent,'2');assert.equal($('score-wrong').textContent,'1');assert.equal($('score-unanswered').textContent,'2');assert.match($('skill-bilan-list').textContent,/À retravailler/);assert.match($('skill-bilan-list').textContent,/À compléter/);
$('retry-test').event('click');assert($('test-results').hidden);assert($('test-score').hidden);assert.equal($('competence-list').children.length,0);assert.equal($('skill-bilan-list').children.length,0);
$('quit-test').event('click');$('accept-confirm').event('click');$('test-grade').value='4e';$('test-grade').event('change');
assert(!$('test-hero-description').textContent.includes('note'));assert(!$('evaluation-rule').textContent.includes('point'));$('test-config-form').event('submit');$('finish-test').event('click');assert(!$('confirm-text').textContent.includes('point'));assert.match($('accept-confirm').textContent,/mon bilan/);$('accept-confirm').event('click');assert($('test-score').hidden);assert.equal($('test-score').textContent,'');assert($('competence-list').children.every(x=>['non-evaluee','insuffisamment-observee'].includes(x.dataset.mastery)));assert(!$('skill-bilan-list').textContent.includes('À retravailler'));assert.match($('skill-bilan-list').textContent,/À compléter/);assert.equal($('score-unanswered').textContent,'5');
console.log('6 sessions simulées : 4 tests complets réussis, note 8/20 en 3e seulement, test vide sans maîtrise attribuée, 6 compétences, liens de savoir-faire, réinitialisation et 170 corrigés : OK.');


