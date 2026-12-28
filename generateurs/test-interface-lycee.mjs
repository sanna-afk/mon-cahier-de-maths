/* Simulation DOM, pas un rendu CSS. */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {LYCEE_LEVELS as LEVELS,curriculum,generateFor} from './catalogue.mjs';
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
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);const map=new Map(ids.map(id=>[id,new El('div')]));globalThis.document={getElementById:id=>{assert(map.has(id),id);return map.get(id);},createElement:t=>new El(t),createElementNS:(_ns,t)=>new El(t),createTextNode:t=>new El('#text',t)};const $=id=>map.get(id);
globalThis.location={search:'?niveau=TleE&chapitre=5&notion=5-matrice-produit'};const x=0.31415926;Math.random=()=>x;await import('./app.mjs');assert.equal($('level-choice').value,'TleE');assert.equal($('chapter').children.length,10);assert.equal($('skill').value,'5-matrice-produit');
let total=0;
for(const level of LEVELS){$('level-choice').value=level;$('level-choice').event('change');assert.equal($('chapter').children.length,curriculum[level].chapters.length);assert.equal($('count-correct').textContent,'0');assert.equal($('hero-test-link').textContent.includes('note sur 20'),true);
 for(const skill of curriculum[level].skills){$('chapter').value=String(skill.chapter);$('chapter').event('change');$('skill').value=skill.id;$('skill').event('change');
  for(let d=0;d<3;d++){$('difficulty-list').children[d].event('click');$('next').event('click');const ex=generateFor(level,skill.id,d,()=>x),a=ex.answer;assert.equal($('formula').children.length,ex.formula.split(' ; ').length);assert($('formula').className.includes('is-data'));assert($('formula').children.every(x=>x.className.includes('math-datum')&&x.children[0].className==='math-content'));const inputs=$('answer-fields').querySelectorAll('input');
  if(a.kind==='choice')inputs.forEach(i=>i.checked=i.value===a.expected);else (a.kind==='fields'?a.fields:[a]).forEach((v,i)=>inputs[i].value=v.expected.n+'/'+v.expected.d);
  $('answer-form').event('submit');assert.equal($('feedback').dataset.status,'correct',level+' '+skill.id);assert.equal($('solution-steps').children.length,ex.steps.length);assert($('course-link').href.includes('#'+level+'-'));assert($('test-link').href.includes('niveau='+level));assert(!$('solution-steps').textContent.includes('[['),level+' '+skill.id+' '+$('solution-steps').textContent);total++;
  }
 }
}
assert.equal(total,162*3);console.log(`${total} parcours d’entraînement (6 parcours, 3 difficultés) : sélection du niveau, liens, réponse et corrigé OK.`);


