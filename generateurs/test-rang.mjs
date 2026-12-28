/* Oracle indépendant : ne lit ni meta, ni la correction pour calculer la
   réponse. Détermine le rang et la question à partir de l'énoncé affiché. */
import assert from 'node:assert/strict';
import {generate} from './sixieme.mjs';
import {grade} from './moteur.mjs';
let s=20261228;const random=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/2**32);
const types=['dixièmes','centièmes','millièmes'];
let total=0;
for(let d=0;d<3;d++){
 const counts={chiffre:0,valeur:0,nombre:0};let zeros=0;
 for(let j=0;j<1000;j++){
  const ex=generate('rang',d,random),q=ex.question;
  const number=q.match(/\[\[(\d+),(\d+)\]\]/);assert(number,q);
  const [,whole,decimal]=number;const rank=types.findIndex(x=>q.includes(x))+1;
  assert.equal(rank,d+1);assert.equal(decimal.length,rank);
  const all=Number(whole+decimal),digit=Number(decimal[rank-1]);
  const mode=q.includes('quel est le chiffre')?'chiffre':q.includes('valeur du chiffre')?'valeur':q.startsWith('Combien de ')?'nombre':null;
  assert(mode,q);counts[mode]++;if(!digit)zeros++;
  const options={chiffre:String(digit),valeur:'0,'+'0'.repeat(rank-1)+digit,nombre:String(all)};
  assert.equal(grade(ex,options[mode]).status,'correct',q);
  if(mode==='valeur'){assert.equal(grade(ex,digit+'/'+10**rank).status,'correct');assert.equal(grade(ex,options.valeur.replace(',','.')).status,'correct');}
  for(const [wrong,val] of Object.entries(options))if(wrong!==mode&&Number(val.replace(',','.'))!==Number(options[mode].replace(',','.')))assert.equal(grade(ex,val).status,'wrong',q+' : '+val);
  assert(ex.steps.length>=2&&ex.hint);total++;
 }
 assert(Object.values(counts).every(x=>x>200));assert(zeros>0);
 console.log(types[d]+' : '+JSON.stringify(counts)+' ; '+zeros+' chiffres nuls ; 1 000 questions résolues depuis les énoncés.');
}
console.log(total+' questions contrôlées ; 0 échec.');
