/* Contrôles de l'espace papier, indépendants du moteur et bilan en ligne. */
import assert from 'node:assert/strict';
import {LEVELS,curriculum,generateFor,hasGrade} from './catalogue.mjs';
import {seeded} from './parcours-moteur.mjs';
import {fingerprint} from './moteur-test.mjs';
import {grade} from './moteur.mjs';
import {PAPER_COMPETENCES,paperProfile,paperPool,composePaper,paperQuestion,paperSteps,paperTopics,paperScale} from './papier.mjs';
const expected=a=>a.kind==='number'?(a.expected.d===1?String(a.expected.n):a.expected.n+'/'+a.expected.d):a.expected;
const correct=e=>(e.answer.kind==='fields'?e.answer.fields:[e.answer]).map(expected);
let samples=0,choice=0,plans=0,saturation=0,questions=0;
for(const level of LEVELS){
 const ids=curriculum[level].skills.map(s=>s.id),available=PAPER_COMPETENCES.filter(c=>ids.some(id=>paperProfile(level,id).id===c.id)).map(c=>c.id);
 for(const id of ids){const profile=paperProfile(level,id);assert(profile.prompt&&profile.evidence&&profile.lines>=3);assert(available.includes(profile.id));
  for(let d=0;d<3;d++)for(let i=0;i<5;i++){
   const e=generateFor(level,id,d,seeded(level+id+d+i)),original=JSON.stringify(e),q=paperQuestion(level,e),steps=paperSteps(level,e);
   assert(q&&steps.length>=e.steps.length);assert.equal(JSON.stringify(e),original);assert.equal(grade(e,correct(e)).status,'correct');
   if(e.answer.kind==='choice'){choice++;assert(!/parmi ceux proposés|Choisis la propriété|Choisis l’ensemble des solutions/.test(q));assert(!q.includes('□'));}
   if(level==='6e'&&id==='triangle-angles')assert.match(steps[0],/somme.*180°/);
   samples++;
  }
 }
 for(const size of [5,10,15,20])for(const diff of ['mixte',0,1,2])for(let mask=0;mask<2**available.length;mask++){
  const competences=available.filter((_,i)=>mask&(1<<i));
  try{
   const base={level,skillIds:ids,competences,communication:mask%2===0,size,difficulty:diff,variants:2,kind:'evaluation',space:mask%2===0?'sheet':'copy'};
   const p=composePaper(base,seeded(level+size+diff+mask));assert.equal(p.subjects.length,2);
   const pool=new Set(paperPool(level,ids,competences).map(s=>s.id));
   for(const subject of p.subjects){assert.equal(subject.exercises.length,size);for(const ex of subject.exercises){assert(pool.has(ex.id));assert.equal(grade(ex,correct(ex)).status,'correct');}
    for(const c of competences)assert(subject.exercises.some(e=>paperProfile(level,e.id).id===c));
    const topics=paperTopics(p,subject);assert.equal(topics.filter(t=>t.id==='communiquer').length,base.communication?1:0);
    assert.equal(topics.filter(t=>t.id!=='communiquer').flatMap(t=>t.items).length,size);
    const scale=paperScale(p);assert.equal(scale.graded,hasGrade(level));if(scale.graded){assert.equal(scale.unit*size,scale.total);assert(scale.total===20||scale.on20);}
   }
   assert.equal(new Set(p.subjects.flatMap(s=>s.exercises.map(fingerprint))).size,size*2);
   assert.deepEqual(p.subjects[0].exercises.map(e=>[e.id,e.difficulty]),p.subjects[1].exercises.map(e=>[e.id,e.difficulty]));
   plans++;questions+=size*2;
  }catch(e){if(!String(e.message).startsWith('Impossible de tirer suffisamment'))throw e;saturation++;}
 }
 const missing=PAPER_COMPETENCES.find(c=>!available.includes(c.id));if(missing)assert.throws(()=>composePaper({level,skillIds:ids,competences:[missing.id]}),/Aucun savoir-faire/);
 console.log(level+': '+ids.length+' savoir-faire, profils proposés '+available.join(', ')+'.');
}
assert.throws(()=>composePaper({level:'6e',skillIds:['triangle-angles'],competences:['calculer']}),/Aucun savoir-faire/);
assert.throws(()=>composePaper({level:'6e',skillIds:[],competences:[]}),/au moins/);
console.log({samples,choice,plans,saturation,questions});
