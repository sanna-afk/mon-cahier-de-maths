/* Contrôle de structure et de cohérence des figures ; ne simule pas le CSS. */
import assert from 'node:assert/strict';
import {LEVELS,curriculum,generateFor} from './catalogue.mjs';
import {figureFor} from './figures.mjs';
let s=4;const r=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/2**32);
const cover=[];let total=0,figures=0;
for(const level of LEVELS){const ids=[];for(const skill of curriculum[level].skills){let count=0;
 for(let d=0;d<3;d++)for(let i=0;i<100;i++){
  const ex=generateFor(level,skill.id,d,r);total++;
  assert(!/A\/D|B\/E|C\/F/.test(ex.question));
  const f=figureFor(ex);if(!f)continue;figures++;count++;
  assert(f.height>0&&f.title&&f.shapes.length>2);
  assert(!/NaN|Infinity|undefined/.test(JSON.stringify(f.shapes)));
  const labels=f.shapes.filter(x=>x.tag==='text').map(x=>x.text);
  for(const shape of f.shapes){
   assert(['line','polygon','polyline','text','circle','ellipse','path'].includes(shape.tag));
   for(const [key,val] of Object.entries(shape.attrs)){
    if(typeof val==='number')assert(Number.isFinite(val));
    if(/^x[12]?$|^cx$/.test(key)&&typeof val==='number')assert(val>=0&&val<=320,level+' '+skill.id+' '+JSON.stringify(shape));
    if(/^y[12]?$|^cy$/.test(key)&&typeof val==='number')assert(val>=0&&val<=f.height,level+' '+skill.id+' '+JSON.stringify(shape));
   }
  }
  if(ex.meta?.family==='triangles-semblables'){
   const {a,b,de,k,equal}=ex.meta;assert(labels.includes(a+' cm')&&labels.includes(b+' cm'));assert(labels.includes('?'));assert(k<=4);assert(equal?k===1:labels.includes(de+' cm'));assert(ex.question.includes('sommets homologues'));
  }
  // Comparer avec answer effacé : la figure ne dépend pas de la correction.
  assert.deepEqual(figureFor({...ex,answer:null,steps:[],hint:''})?.shapes,f.shapes);
 }
 if(count)ids.push(skill.id);
 }cover.push([level,ids]);console.log(level+' : '+ids.length+' savoir-faire illustrés — '+ids.join(', '));}
const omitted=[['6e','triangle-existence'],['6e','mediatrice'],['5e','alternes-internes'],['4e','rectangle'],['4e','logique'],['3e','pythagore-reciproque'],['3e','thales-reciproque']];
for(const [level,id] of omitted)for(let i=0;i<30;i++)assert.equal(figureFor(generateFor(level,id,i%3,r)),null,'Ne pas révéler une propriété à démontrer : '+id);
console.log(total+' énoncés ; '+figures+' figures contrôlées ; '+cover.reduce((n,x)=>n+x[1].length,0)+' savoir-faire illustrés ; aucun échec.');
