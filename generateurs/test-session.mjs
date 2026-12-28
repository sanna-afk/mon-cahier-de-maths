/* Simulation du DOM : parcours du test, sans moteur CSS. */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createTest} from './moteur-test.mjs';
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
const html=readFileSync(new URL('./test.html',import.meta.url),'utf8');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);
const map=new Map(ids.map(id=>[id,new El('div')]));
globalThis.document={getElementById:id=>{assert(map.has(id),id);return map.get(id);},createElement:t=>new El(t),createElementNS:(_ns,t)=>new El(t),createTextNode:t=>new El('#text',t)};
globalThis.location={search:'?chapitre=9'};
const $=id=>map.get(id);
const seeded=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const originalRandom=Math.random;Math.random=seeded(1287);
await import('./test-app.mjs');
assert.equal($('test-chapter').children.length,20);assert.equal($('test-chapter').value,'9');assert($('active-test').hidden);assert($('test-results').hidden);
$('test-level').value='1';$('test-size').value='5';
const expected=createTest({chapter:9,difficulty:1,size:5},seeded(1287));
$('test-config-form').event('submit');assert($('config').hidden);assert(!$('active-test').hidden);assert($('test-results').hidden);assert.equal($('correction-list').children.length,0);
assert.equal($('test-question-number').textContent,'Question 1 sur 5');assert($('prev-question').disabled);assert.equal($('question-nav').children.length,5);
function inputs(){return $('test-answer-fields').querySelectorAll('input');}
function correct(ex){const a=ex.answer;return (a.kind==='fields'?a.fields:[a]).map(f=>f.kind==='choice'?f.expected:f.expected.n+'/'+f.expected.d);}
function fill(ex,values){const a=ex.answer;if(a.kind==='choice')inputs().forEach(x=>x.checked=x.value===values[0]);else inputs().forEach((x,i)=>x.value=values[i]??'');$('test-answer-fields').event('input');}
const first=correct(expected.exercises[0]);fill(expected.exercises[0],first);assert.equal($('progress-label').textContent,'1 / 5 réponses renseignées');assert($('test-results').hidden);assert.equal($('correction-list').children.length,0);
$('test-answer-form').event('submit');assert.equal($('test-question-number').textContent,'Question 2 sur 5');
const a=expected.exercises[1].answer;fill(expected.exercises[1],(a.kind==='fields'?a.fields:[a]).map(()=> '99999999'));
assert.equal($('progress-label').textContent,'2 / 5 réponses renseignées');$('prev-question').event('click');assert.equal($('test-question-number').textContent,'Question 1 sur 5');assert.deepEqual(inputs().map(x=>x.value),first);
$('question-nav').children[3].event('click');assert.equal($('test-question-number').textContent,'Question 4 sur 5');fill(expected.exercises[3],['1/0','1/0']);assert.match($('test-format-status').textContent,/format/);
$('question-nav').children[4].event('click');fill(expected.exercises[4],correct(expected.exercises[4]));assert.equal($('progress-label').textContent,'3 / 5 réponses renseignées');
$('test-answer-form').event('submit');assert(!$('test-confirm').hidden);assert($('test-question-layout').hidden);assert.match($('confirm-text').textContent,/2 question/);assert($('test-results').hidden);
$('cancel-confirm').event('click');assert($('test-confirm').hidden);assert(!$('test-question-layout').hidden);assert.equal($('test-question-number').textContent,'Question 5 sur 5');
$('quit-test').event('click');assert.match($('confirm-title').textContent,/Quitter/);$('cancel-confirm').event('click');assert.equal($('progress-label').textContent,'3 / 5 réponses renseignées');
$('finish-test').event('click');$('accept-confirm').event('click');assert($('active-test').hidden);assert(!$('test-results').hidden);assert($('test-score').hidden);assert.equal($('test-score').textContent,'');assert.equal($('competence-list').children.length,6);assert.match($('competence-list').textContent,/À confirmer/);assert.match($('skill-bilan-list').textContent,/À retravailler/);assert.match($('correction-list').textContent,/Compétence travaillée/);assert($('correction-list').children.every(x=>!x.children[0].textContent.includes('/1')));assert.equal($('score-correct').textContent,'2');assert.equal($('score-wrong').textContent,'1');assert.equal($('score-unanswered').textContent,'2');assert.equal($('correction-list').children.length,5);
assert($('correction-list').children.every(x=>!x.open));assert($('correction-list').children.every(x=>x.textContent.includes('Réponse attendue')));assert(!$('correction-list').textContent.includes('[['));
$('toggle-corrections').event('click');assert($('correction-list').children.every(x=>x.open));$('toggle-corrections').event('click');assert($('correction-list').children.every(x=>!x.open));
$('retry-test').event('click');assert(!$('active-test').hidden);assert($('test-results').hidden);assert.equal($('progress-label').textContent,'0 / 5 réponses renseignées');assert.equal($('correction-list').children.length,0);
$('quit-test').event('click');$('accept-confirm').event('click');assert(!$('config').hidden);assert($('active-test').hidden);assert($('test-results').hidden);
$('test-chapter').value='0';$('test-chapter').event('change');assert.equal($('test-size').children.length,4);$('test-size').value='40';$('test-size').event('change');assert.match($('scope-help').textContent,/39 savoir-faire/);
$('test-chapter').value='12';$('test-chapter').event('change');assert.equal($('test-size').children.length,3);assert.equal($('test-size').value,'20');
// Vérifier aussi les radios et leur mémorisation, puis un test intégral juste.
Math.random=seeded(901);$('test-chapter').value='7';$('test-chapter').event('change');$('test-level').value='2';$('test-size').value='5';
const angleTest=createTest({chapter:7,difficulty:2,size:5},seeded(901));$('test-config-form').event('submit');
const choiceIndex=angleTest.exercises.findIndex(x=>x.answer.kind==='choice');assert(choiceIndex>=0);
$('question-nav').children[choiceIndex].event('click');fill(angleTest.exercises[choiceIndex],correct(angleTest.exercises[choiceIndex]));
$('question-nav').children[(choiceIndex+1)%5].event('click');$('question-nav').children[choiceIndex].event('click');assert.equal(inputs().find(x=>x.checked).value,angleTest.exercises[choiceIndex].answer.expected);
angleTest.exercises.forEach((ex,i)=>{$('question-nav').children[i].event('click');fill(ex,correct(ex));});$('finish-test').event('click');assert.match($('confirm-text').textContent,/toutes les réponses/);$('accept-confirm').event('click');assert($('test-score').hidden);assert.equal($('test-score').textContent,'');assert.match($('competence-list').textContent,/Très bonne maîtrise|À confirmer/);
Math.random=originalRandom;
console.log('Session simulée : paramètres, saisie, navigation, réponses conservées, formats, confirmation/annulation, bilans de compétences sans note, choix radio, corrigés, nouveau test et abandon : OK.');

