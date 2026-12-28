/* Contrôles indépendants des correspondances et de l'agrégation.
   À lancer depuis la racine : node generateurs/test-competences.mjs */
import assert from 'node:assert/strict';
import {COLLEGE_LEVELS as LEVELS,curriculum} from './catalogue.mjs';
import {createTest,evaluateTest,MIXED} from './moteur-test.mjs';
import {COMPETENCES,competenceFor,competenceReport,mastery,MIN_VALID_RESPONSES} from './competences.mjs';
assert.deepEqual(COMPETENCES.map(x=>x.id),['chercher','modeliser','representer','raisonner','calculer','communiquer']);
assert.equal(MIN_VALID_RESPONSES,4);
let mappings=0;
for(const level of LEVELS){
 const counts=Object.fromEntries(COMPETENCES.map(c=>[c.id,0]));
 for(const skill of curriculum[level].skills){const c=competenceFor(level,skill.id);assert(c&&COMPETENCES.includes(c));counts[c.id]++;mappings++;}
 assert.equal(counts.communiquer,0);assert.equal(counts.chercher,level==='6e'?1:0);
 console.log(level+' : '+Object.values(counts).reduce((a,b)=>a+b,0)+' correspondances, '+JSON.stringify(counts));
}
assert.equal(mappings,152);
assert.throws(()=>competenceFor('6e','no-such-id'));
assert.throws(()=>competenceReport('niveau-inconnu',[]));
assert.throws(()=>mastery(5,4,4));assert.throws(()=>mastery(0,5,6));assert.throws(()=>mastery(-1,4,4));assert.throws(()=>mastery(0,0.5,0));
const expectedMastery=(correct,total,valid)=>{
 if(!total)return 'non-evaluee';if(valid<4)return 'insuffisamment-observee';
 if(10*correct>=9*total)return 'tres-bonne';if(4*correct>=3*total)return 'satisfaisante';if(2*correct>=total)return 'fragile';return 'insuffisante';
};
let thresholds=0;
for(let n=0;n<=40;n++)for(let v=0;v<=n;v++)for(let k=0;k<=v;k++){
 assert.equal(mastery(k,n,v).id,expectedMastery(k,n,v),[k,n,v].join('/'));thresholds++;
}
assert.equal(mastery(0,40,0).id,'insuffisamment-observee');
assert.equal(mastery(4,4,4).id,'tres-bonne');
assert.equal(mastery(3,4,4).id,'satisfaisante');
assert.equal(mastery(2,4,4).id,'fragile');
assert.equal(mastery(1,4,4).id,'insuffisante');
assert.equal(mastery(4,10,4).id,'insuffisante');
assert.equal(mastery(9,10,10).id,'tres-bonne');
const baseline=competenceReport('6e',[]);
assert.equal(baseline.skills.length,0);assert(baseline.competences.every(c=>c.mastery.id==='non-evaluee'));
const statusNames=['correct','wrong','empty','partial','invalid'];
const random=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
function answer(ex,kind){
 const a=ex.answer,fs=a.kind==='fields'?a.fields:[a];
 if(kind==='empty')return fs.map(()=>'');
 if(kind==='invalid')return a.kind==='choice'?['pas une option']:fs.map(()=>'1/0');
 if(kind==='partial'&&a.kind==='fields')return fs.map((f,i)=>i===0?f.expected.n+'/'+f.expected.d:'');
 return fs.map(f=>f.kind==='choice'?(kind==='correct'||kind==='partial'?f.expected:f.options.find(x=>x!==f.expected)):(f.expected.n+(kind==='correct'||kind==='partial'?0:f.expected.d))+'/'+f.expected.d);
}
function verify(level,result){
 const report=competenceReport(level,result.items);
 const all=(arr,key)=>arr.reduce((s,c)=>s+c[key],0);
 for(const [key,value] of Object.entries({total:result.total,correct:result.correct,wrong:result.wrong,unanswered:result.unanswered,valid:result.correct+result.wrong})){
  assert.equal(all(report.competences,key),value);assert.equal(all(report.skills,key),value);
 }
 assert.equal(report.competences.length,6);
 assert.equal(report.skills.length,new Set(result.items.map(x=>x.exercise.id)).size);
 for(const c of report.competences){
  const subset=result.items.filter(x=>competenceFor(level,x.exercise.id).id===c.id);
  const hits=subset.filter(x=>x.status==='correct').length,wrong=subset.filter(x=>x.status==='wrong').length;
  assert.equal(c.total,subset.length);assert.equal(c.correct,hits);assert.equal(c.wrong,wrong);assert.equal(c.unanswered,subset.length-hits-wrong);
  assert.equal(c.mastery.id,expectedMastery(hits,subset.length,hits+wrong));
 }
 for(const s of report.skills){
  const subset=result.items.filter(x=>x.exercise.id===s.id);assert.equal(s.total,subset.length);
  assert.equal(s.competence,competenceFor(level,s.id).id);
  for(const name of ['correct','wrong'])assert.equal(s[name],subset.filter(x=>x.status===name).length);
  assert.equal(s.unanswered,s.total-s.correct-s.wrong);
 }
 assert.equal(report.competences[5].mastery.id,'non-evaluee');
}
let sessions=0,questions=0;
for(const level of LEVELS)for(let chapter=0;chapter<=curriculum[level].chapters.length;chapter++)for(const size of chapter===0?[5,10,20,40]:[5,10,20])for(const difficulty of [0,1,2,MIXED]){
 const G=createTest({level,chapter,size,difficulty},random(12345+sessions));
 const patterns=[()=> 'correct',()=> 'wrong',()=> 'empty',i=>statusNames[i%statusNames.length]];
 for(const pattern of patterns){
  const responses=G.exercises.map((ex,i)=>answer(ex,pattern(i)));
  const result=evaluateTest(G,responses);
  for(const [i,item] of result.items.entries()){
   const kind=pattern(i);const expected=kind==='partial'&&item.exercise.answer.kind!=='fields'?'correct':kind;
   assert.equal(item.status,expected,level+' '+item.exercise.id+' '+kind);
  }
  verify(level,result);sessions++;questions+=size;
 }
}
console.log(mappings+' correspondances vérifiées ; '+thresholds+' combinaisons de seuils et d’effectifs ; '+sessions+' bilans de tests ; '+questions+' résultats de questions, aucun échec.');

