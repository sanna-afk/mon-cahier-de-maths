/* Contrôles de logique, sans navigateur. Lancer : node generateurs/test-parcours.mjs */
import assert from 'node:assert/strict';
import {LEVELS,curriculum,hasGrade,generateFor} from './catalogue.mjs';
import {fingerprint,emptyResponse} from './moteur-test.mjs';
import {grade} from './moteur.mjs';
import {ERRORS} from './erreurs.mjs';
import {STORAGE_KEY,emptyProgress,localDay,plusDays,readProgress,writeProgress,clearProgress,cleanProgress,dailyResult,recordResult,skillProgress,recommendations,seeded,diagnostic,adaptive,daily,dailySkills,makePaper,paperMark,assessSession,EXAMS,examSession} from './parcours-moteur.mjs';
const expected=a=>a.kind==='number'?(a.expected.d===1?String(a.expected.n):a.expected.n+'/'+a.expected.d):a.expected;
const correct=e=>(e.answer.kind==='fields'?e.answer.fields:[e.answer]).map(expected);
const wrong=e=>{const fields=e.answer.kind==='fields'?e.answer.fields:[e.answer];return fields.map(f=>f.kind==='choice'?f.options.find(x=>x!==f.expected):String(f.expected.n+f.expected.d*137)+'/'+f.expected.d);};
function assertTest(test){
 assert.equal(test.exercises.length,test.size);
 assert.equal(new Set(test.exercises.map(fingerprint)).size,test.size);
 for(const e of test.exercises){
  assert(e.question&&e.steps.length>0&&e.level===test.level);
  assert(curriculum[test.level].skills.some(s=>s.id===e.id));
  assert.equal(grade(e,correct(e)).status,'correct');
  assert.equal(grade(e,wrong(e)).status,'wrong');
 }
 const result=assessSession(test,test.exercises.map(correct));
 assert.equal(result.correct,test.size);assert.equal(result.score,20);
 const missing=assessSession(test,test.exercises.map(emptyResponse));
 assert.equal(missing.unanswered,test.size);
 assert.equal(missing.correct,0);
 return result;
}
const day='2027-09-01';
assert.equal(localDay(new Date(2027,8,1,23,59)),day);
assert.equal(plusDays('2028-02-28',2),'2028-03-01');
assert.equal(plusDays('2027-12-31',1),'2028-01-01');
assert.throws(()=>plusDays('2027-02-30',1));
const storage=new Map();const mock={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
assert.deepEqual(readProgress(mock),{enabled:false,state:emptyProgress()});
assert(writeProgress(mock,emptyProgress()));assert.equal(readProgress(mock).enabled,true);
assert(clearProgress(mock));assert.equal(storage.has(STORAGE_KEY),false);
assert.equal(writeProgress({setItem(){throw Error('interdit');}},emptyProgress()),false);
assert.equal(readProgress({getItem(){throw Error('interdit');}}).enabled,false);
assert.equal(readProgress({getItem(){return '??';}}).enabled,false);
assert.deepEqual(cleanProgress({version:0,levels:{}}),emptyProgress());
// Planning des réactivations : 1, 3, 7, 14 jours, puis difficulté réduite
// après une erreur ; une absence de réponse ne change pas l'historique.
{
 const level='6e',skill=curriculum[level].skills[0],exercise=generateFor(level,skill.id,1,seeded('planning'));
 const t={level,size:1,exercises:[exercise]};let p=emptyProgress();
 for(const [i,delay] of [1,3,7,14].entries()){
  const when=plusDays(day,i),res=assessSession(t,[correct(exercise)]);
  p=recordResult(p,t,res,when,'revision');
  assert.equal(skillProgress(p,level,skill,when).due,plusDays(when,delay));
 }
 assert.equal(skillProgress(p,level,skill,plusDays(day,3)).difficulty,2);
 assert.deepEqual(recordResult(p,t,assessSession(t,[emptyResponse(exercise)]),day,'revision'),p);
 p=recordResult(p,t,assessSession(t,[wrong(exercise)]),plusDays(day,4),'revision');
 assert.equal(skillProgress(p,level,skill,plusDays(day,4)).difficulty,0);
 assert.equal(skillProgress(p,level,skill,plusDays(day,4)).status,'À consolider');
}
let dcount=0,dq=0,diagcount=0,scopedCount=0,pcount=0,pq=0,errSaturation=0,examcount=0,adaptiveCount=0;
for(const level of LEVELS){
 const cat=curriculum[level],id=cat.skills[0].id;
 for(let i=0;i<30;i++){
  const t=diagnostic(level,20,seeded(level+'diag'+i));assertTest(t);
  assert.equal(new Set(t.exercises.map(e=>e.chapter)).size,cat.chapters.length);
  diagcount++;
 }
 let state=emptyProgress(),t=diagnostic(level,20,seeded(level+'test'));
 const r=assessSession(t,t.exercises.map((e,i)=>i===0?wrong(e):i===1?emptyResponse(e):correct(e)));
 state=recordResult(state,t,r,day,'diagnostic');
 const failed=t.exercises[0];
 assert.equal(skillProgress(state,level,cat.skills.find(s=>s.id===failed.id),day).status,'À consolider');
 assert.equal(recommendations(state,level,day)[0].skill.id,failed.id);
 for(let i=0;i<10;i++){
  const a=adaptive(state,level,day,seeded(level+'adaptive'+i));assert.equal(a.size,5);assert(a.exercises.some(e=>e.id===failed.id));assertTest(a);adaptiveCount++;
 }
 const daily1=daily(level,day);
 const daily2=daily(level,day);assert.deepEqual(daily1,daily2);
 const res=assertTest(daily1),newState=recordResult(state,daily1,res,day,'daily');
 assert.equal(dailyResult(newState,level,day).correct,5);
 assert.equal(dailyResult(newState,level,plusDays(day,1)),null);
 assert.deepEqual(recordResult(newState,daily1,res,day,'daily'),newState);
 assert(writeProgress(mock,newState));assert.deepEqual(readProgress(mock).state,newState);clearProgress(mock);
 // Année complète, puis chaque périmètre de progression à douze dates.
 for(let i=0;i<366;i++){
  const t=daily(level,plusDays(day,i));assertTest(t);dcount++;dq+=5;
 }
 for(let ch=1;ch<=cat.chapters.length;ch++)for(let i=0;i<12;i++){
  const t=daily(level,plusDays(day,i*30),ch);assertTest(t);
  if(i===0){const diagnosticScope=diagnostic(level,10,seeded(level+'scope'+ch),ch);assertTest(diagnosticScope);assert(diagnosticScope.exercises.every(e=>e.chapter<=ch));const revisionScope=adaptive(state,level,day,seeded(level+'rev'+ch),ch);assertTest(revisionScope);assert(revisionScope.exercises.every(e=>e.chapter<=ch));scopedCount+=2;}
  assert(t.exercises.every(e=>e.chapter<=ch));dcount++;dq+=5;
 }
 const skills=cat.skills.map(s=>s.id);
 // Selections multi-chapitres, chaque nombre et difficulté, deux versions.
 for(const n of [5,10,15,20])for(const difficulty of [0,1,2,'mixte'])for(let i=0;i<8;i++){
  const p=makePaper({level,skillIds:skills,size:n,difficulty,variants:2},seeded(level+n+difficulty+i));
  assert.equal(p.subjects.length,2);
  assert.equal(new Set(p.subjects.flatMap(s=>s.exercises.map(fingerprint))).size,n*2);
  for(const [j,ex] of p.subjects[0].exercises.entries()){
   assert.equal(ex.id,p.subjects[1].exercises[j].id);assert.equal(ex.difficulty,p.subjects[1].exercises[j].difficulty);
   assert.equal(ex.id,p.plan[j].skill.id);assert.equal(ex.difficulty,p.plan[j].difficulty);
   assert(paperMark(level,ex));assert.equal(paperMark(level,ex)==='1 point',hasGrade(level));
  }
  for(const s of p.subjects)assertTest({level,size:n,exercises:s.exercises});
  pcount++;pq+=n*2;
 }
 // Une sélection très étroite peut être saturée : jamais de substitution.
 for(const skill of cat.skills){
  try{
   const p=makePaper({level,skillIds:[skill.id],size:5,difficulty:'mixte',variants:2},seeded(level+skill.id));
   for(const s of p.subjects){assert(s.exercises.every(e=>e.id===skill.id));assertTest({level,size:5,exercises:s.exercises});}
   assert.equal(new Set(p.subjects.flatMap(s=>s.exercises.map(fingerprint))).size,10);pcount++;pq+=10;
  }catch(e){if(!String(e.message).startsWith('Impossible de tirer suffisamment'))throw e;errSaturation++;}
 }
 assert(ERRORS[level].length>=5);
 for(const e of ERRORS[level]){
  assert(cat.skills.some(x=>x.id===e.skillId&&x.chapter===e.chapter));assert(e.error&&e.correction);
  assert.equal((e.error.match(/\[\[/g)||[]).length,(e.error.match(/\]\]/g)||[]).length);
  assert.equal((e.correction.match(/\[\[/g)||[]).length,(e.correction.match(/\]\]/g)||[]).length);
 }
 if(Object.hasOwn(EXAMS,level))for(let i=0;i<120;i++){
  const t=examSession(level,seeded(level+'exam'+i));assertTest(t);assert.equal(t.size,10);
  if(level==='1re'||level==='1reES')assert(t.exercises.every(e=>e.answer.kind==='number'));
  assert.equal(t.minutes,EXAMS[level].duration);examcount++;
 }
 console.log(level+': diagnostic, révision, quotidien, fiches, erreurs et liens de compétences OK.');
}
assert.throws(()=>makePaper({level:'6e',skillIds:[],size:10}));
assert.throws(()=>makePaper({level:'6e',skillIds:['rang','rang'],size:5}));
assert.throws(()=>daily('6e',day,100));
assert.throws(()=>examSession('5e'));
console.log('Diagnostics : '+diagcount+' séries ; révisions adaptatives : '+adaptiveCount+' séries ; '+scopedCount+' séries supplémentaires limitées au chapitre.');
console.log('Défis quotidiens : '+dcount+' séries / '+dq+' questions ; limite au chapitre vérifiée.');
console.log('Fiches : '+pcount+' compositions / '+pq+' questions A/B ; '+errSaturation+' sélections trop étroites rejetées explicitement.');
console.log('Examens : '+examcount+' mini-séries ; réponses courtes numériques en première.');
console.log('Banque : '+Object.values(ERRORS).flat().length+' erreurs types liées à un savoir-faire ; stockage, dates et doublons contrôlés.');
