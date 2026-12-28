/* Répartition du test complet sur les six parcours du lycée et notation. */
import assert from 'node:assert/strict';
import {createTest,MIXED,fingerprint,evaluateTest,emptyResponse} from './moteur-test.mjs';
import {LYCEE_LEVELS as LEVELS,curriculum} from './catalogue.mjs';
const rng=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const answers=ex=>{const a=ex.answer;return (a.kind==='fields'?a.fields:[a]).map(f=>f.kind==='choice'?f.expected:f.expected.n+'/'+f.expected.d);};
const wrong=ex=>{const a=ex.answer;return (a.kind==='fields'?a.fields:[a]).map(f=>f.kind==='choice'?f.options.find(x=>x!==f.expected):'999999999');};
let tests=0,questions=0;
for(const level of LEVELS){
 const {skills,chapters}=curriculum[level];let n=0,qn=0,substitutions=0;
 for(let run=0;run<25;run++){
  const random=rng(20271227+run);
  for(let chapter=0;chapter<=chapters.length;chapter++)for(const difficulty of [0,1,2,MIXED])for(const size of chapter?[5,10,20]:[5,10,20,40]){
   let t;try{t=createTest({level,chapter,difficulty,size},random);}catch(e){throw Error(`${level} ch${chapter} d${difficulty} n${size} graine${run}: ${e.message}`,{cause:e});}const xs=t.exercises;
   assert.equal(t.level,level);assert.equal(xs.length,size);assert.equal(new Set(xs.map(fingerprint)).size,size);assert(xs.every(e=>e.level===level&&(!chapter||e.chapter===chapter)));
   const ord=new Set(xs.map(x=>x.chapter)),notions=new Set(xs.map(x=>x.id));
   if(chapter===0){assert.equal(ord.size,Math.min(size,chapters.length));if(size===40)assert.equal(notions.size,skills.length);}else assert.equal(notions.size,skills.filter(s=>s.chapter===chapter).length);
   if(difficulty===MIXED){const counts=[0,1,2].map(d=>xs.filter(x=>x.difficulty===d).length);assert(Math.max(...counts)-Math.min(...counts)<=1);}else assert(xs.every(x=>x.difficulty===difficulty));
   assert.equal(evaluateTest(t,xs.map(answers)).score,20);assert.equal(evaluateTest(t,xs.map(emptyResponse)).score,0);
   const data=xs.map((e,i)=>i%3===0?answers(e):i%3===1?wrong(e):emptyResponse(e));const result=evaluateTest(t,data);
   const c=Math.ceil(size/3),w=Math.ceil((size-1)/3);assert.equal(result.correct,c);assert.equal(result.wrong,w);assert.equal(result.unanswered,size-c-w);assert.equal(result.score,20*c/size);
   n++;qn+=size;substitutions+=t.substitutions;
  }
 }
 tests+=n;questions+=qn;console.log(`${level} : ${n} tests, ${qn} questions ; ${substitutions} substitutions de notion dans le périmètre ; aucun doublon.`);
}
assert.throws(()=>createTest({level:'niveau-inconnu'}));assert.throws(()=>createTest({level:'TleE',chapter:11}));
console.log(`TOTAL : ${tests} tests complets ; ${questions} questions ; couverture, difficulté, barème : OK.`);

