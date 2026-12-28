/* 1000 tirages par savoir-faire et difficulté, oracles depuis le texte.
   Le routage utilise uniquement meta.family ; aucune donnée interne. */
import assert from 'node:assert/strict';
import {generateL,LYCEE_LEVELS,SKILLS_L} from './lycee.mjs';
import {answerText,grade,parseNumber,fraction,q} from './moteur.mjs';
import {oracle} from './oracle-lycee.mjs';
const seed=20271228;let s=seed;
const random=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/2**32);
const RUNS=Number(process.env.RUNS||1000);let total=0;
for(const level of LYCEE_LEVELS){let n=0;
 for(const skill of SKILLS_L[level]){
  const seen=new Set();
  for(let d=0;d<3;d++)for(let j=0;j<RUNS;j++){
   const ex=generateL(level,skill.id,d,random);const answer=ex.answer,fields=answer.kind==='fields'?answer.fields:[answer];
   const expected=oracle(ex.meta.family,ex.question,ex.formula),values=Array.isArray(expected)?expected:[expected];
   try{
    assert.equal(fields.length,values.length);
    for(const [i,f] of fields.entries()){
     if(f.kind==='choice'){assert.equal(f.expected,values[i]);assert.equal(f.options.length,new Set(f.options).size);assert(f.options.includes(f.expected));}
     else{assert.equal(typeof values[i],'number');assert(Number.isFinite(values[i]));const v=f.expected.n/f.expected.d;assert(Math.abs(v-values[i])<=1e-12*Math.max(1,Math.abs(v),Math.abs(values[i])),JSON.stringify({actual:v,independent:values[i]}));}
    }
    const raw=fields.map(f=>f.kind==='choice'?f.expected:fraction(f.expected));
    assert.equal(grade(ex,raw).status,'correct');
    assert.equal(grade(ex,fields.map(answerText)).status,'correct');
    const invalid=raw.slice();invalid[0]=fields[0].kind==='choice'?'??':'1/0';assert.equal(grade(ex,invalid).status,'invalid');
    const bad=raw.slice();bad[0]=fields[0].kind==='choice'?fields[0].options.find(x=>x!==fields[0].expected):fraction(q(fields[0].expected.n+fields[0].expected.d,fields[0].expected.d));assert.equal(grade(ex,bad).status,'wrong');
    if(fields[0].kind==='number'){const f=fields[0].expected,eq=raw.slice();eq[0]=(2*f.n)+'/'+(2*f.d);assert.equal(grade(ex,eq).status,'correct');}
    assert(ex.question.length&&ex.hint.length&&ex.steps.length>=1);
    for(const text of [ex.question,...ex.steps])assert.equal((text.match(/\[\[/g)||[]).length,(text.match(/\]\]/g)||[]).length);
   }catch(e){console.error(level,skill.id,d,j,ex.question,ex.formula,JSON.stringify(answer),expected,ex.steps);throw e;}
   seen.add(ex.question+'\0'+ex.formula);n++;total++;
  }
  console.log(level,skill.id,3*RUNS+' tirages ; '+seen.size+' énoncés distincts');
 }
 console.log(level+' : '+SKILLS_L[level].length+' savoir-faire, '+n+' tirages, zéro échec.');
}
console.log('TOTAL : '+total+' réponses indépendamment recalculées depuis les données affichées, zéro échec.');
