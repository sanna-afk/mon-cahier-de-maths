/* Régression du test complet : génération, couverture, notation exacte. */
import assert from 'node:assert/strict';
import {createTest,emptyResponse,evaluateTest,responseState,fingerprint,MIXED} from './moteur-test.mjs';
import {SKILLS} from './sixieme.mjs';
function rng(seed){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);}
function correct(ex){const a=ex.answer;return (a.kind==='fields'?a.fields:[a]).map(f=>f.kind==='choice'?f.expected:f.expected.n+'/'+f.expected.d);}
function wrong(ex){const a=ex.answer;return (a.kind==='fields'?a.fields:[a]).map(f=>f.kind==='choice'?f.options.find(x=>x!==f.expected):'999999999');}
function invalid(ex){const a=ex.answer;return (a.kind==='fields'?a.fields:[a]).map(f=>f.kind==='choice'?'pas un choix':'1/0');}
let tests=0,questions=0,substitutions=0;
for(let run=0;run<25;run++){
 const random=rng(20271227+run);
 for(let chapter=0;chapter<=19;chapter++)for(const difficulty of [0,1,2,MIXED])for(const size of chapter?[5,10,20]:[5,10,20,40]){
  const t=createTest({chapter,difficulty,size},random),xs=t.exercises;
  assert.equal(xs.length,size);assert.equal(new Set(xs.map(fingerprint)).size,size,'doublon');
  assert(xs.every(x=>x.level==='6e'&&(chapter===0||x.chapter===chapter)));
  assert(xs.every(x=>x.steps.length>=2&&x.question&&x.answer));
  if(difficulty===MIXED){const counts=[0,1,2].map(d=>xs.filter(x=>x.difficulty===d).length);assert(Math.max(...counts)-Math.min(...counts)<=1);}else assert(xs.every(x=>x.difficulty===difficulty));
  const chap=new Set(xs.map(x=>x.chapter)),notions=new Set(xs.map(x=>x.id));
  if(chapter===0){assert.equal(chap.size,Math.min(size,19));if(size===40)assert.equal(notions.size,SKILLS.length);}
  else assert.equal(notions.size,SKILLS.filter(x=>x.chapter===chapter).length);
  const perfect=evaluateTest(t,xs.map(correct));assert.equal(perfect.score,20);assert.equal(perfect.correct,size);assert.equal(perfect.wrong,0);assert.equal(perfect.unanswered,0);
  const empty=evaluateTest(t,xs.map(emptyResponse));assert.equal(empty.score,0);assert.equal(empty.unanswered,size);
  let c=0,w=0,u=0;
  const raws=xs.map((ex,i)=>{const a=i%4;if(a===0){c++;return correct(ex)}if(a===1){w++;return wrong(ex)}if(a===2){u++;return emptyResponse(ex)}u++;return invalid(ex)});
  const result=evaluateTest(t,raws);assert.equal(result.correct,c);assert.equal(result.wrong,w);assert.equal(result.unanswered,u);assert.equal(result.score,20*c/size);
  assert.equal(result.items.reduce((n,x)=>n+x.point,0),c);
  assert.equal(result.items.length,size);assert.equal(result.items.filter(x=>x.status==='invalid').length,Math.floor(size/4));
  questions+=size;tests++;substitutions+=t.substitutions;
 }
}
assert.deepEqual(createTest({chapter:9,size:10},rng(42)),createTest({chapter:9,size:10},rng(42)));
for(const options of [{chapter:-1},{chapter:20},{size:7},{chapter:1,size:40},{difficulty:3},{difficulty:'1'}])assert.throws(()=>createTest(options,rng(1)));
const pair=createTest({chapter:9,difficulty:1,size:5},rng(3)).exercises.find(x=>x.answer.kind==='fields');assert(pair);assert.equal(responseState(pair,['2','']),'partial');assert.equal(responseState(pair,['2']),'invalid');assert.equal(responseState(pair,['2','3']),'complete');
const numeric={answer:{kind:'number',expected:{n:1,d:2}}};assert.equal(responseState(numeric,['0,5']),'complete');assert.equal(responseState(numeric,['0.5']),'complete');assert.equal(responseState(numeric,['1/2']),'complete');assert.equal(responseState(numeric,['1/0']),'invalid');
const mini={exercises:[numeric,numeric,numeric,numeric]};const equivalences=evaluateTest(mini,[['0,5'],['0.5'],['1/2'],['2/4']]);assert.equal(equivalences.score,20);
console.log(`${tests} tests complets, ${questions} questions, aucune répétition d'énoncé dans un test ; ${substitutions} substitutions de notion dans le périmètre choisi. Couverture, équilibre des difficultés, notes (tout juste, tout vide, mélange), équivalences : OK.`);
