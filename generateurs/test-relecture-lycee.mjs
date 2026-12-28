/* Nouvel échantillon de relecture : 5 énoncés distincts par savoir-faire.
   Phase 1 : extraction des seules données publiques ; phase 2 : résolution
   par l'oracle, sans accès à la réponse ; phase 3 : comparaison et contraintes.
   Ce contrôle automatisé ne remplace pas un second correcteur humain. */
import assert from 'node:assert/strict';
import {generateFor,LYCEE_LEVELS,curriculum} from './catalogue.mjs';
import {oracle} from './oracle-lycee.mjs';
import {grade,answerText} from './moteur.mjs';
const seed=0x5EED280C;
let state=seed;
const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/2**32);
const samples=[],publicQuestions=[],solutions=[];
for(const level of LYCEE_LEVELS){
 for(const skill of curriculum[level].skills){
  const seen=new Set();
  for(let n=0;n<5;n++){
   const difficulty=n%3;
   let ex;
   for(let tries=0;tries<200;tries++){
    ex=generateFor(level,skill.id,difficulty,random);
    const key=ex.question+'\0'+ex.formula;
    if(!seen.has(key)){seen.add(key);break;}
    ex=null;
   }
   assert(ex,level+' '+skill.id+' : cinq énoncés différents non obtenus');
   samples.push(ex);
   publicQuestions.push(Object.freeze({level,id:skill.id,family:skill.family,question:ex.question,formula:ex.formula,difficulty}));
  }
 }
}
for(const p of publicQuestions)solutions.push(oracle(p.family,p.question,p.formula));
let total=0;
const simplify=s=>s.replaceAll('[[','').replaceAll(']]','');
for(const [i,p] of publicQuestions.entries()){
 const ex=samples[i],a=ex.answer,fs=a.kind==='fields'?a.fields:[a],vals=Array.isArray(solutions[i])?solutions[i]:[solutions[i]];
 assert.equal(fs.length,vals.length);
 for(let j=0;j<fs.length;j++){
  const f=fs[j],v=vals[j];
  if(f.kind==='choice')assert.equal(v,f.expected);
  else assert(Math.abs(v-f.expected.n/f.expected.d)<=1e-12*Math.max(1,Math.abs(v)));
 }
 // Vérification spécifique des ajustements 2027–2028.
 if(p.level==='2de'&&p.id.startsWith('18-directeur'))assert(!/normal|orthogonal/.test(ex.hint));
 if(p.level==='2de'&&p.id.startsWith('14-valeur-solutions'))assert(p.question.includes('≤')&&p.question.includes('intervalle fermé'));
 if(p.level==='1reES'&&p.family==='au-moins-un')assert(Number(p.formula.match(/^n = (\d+)/)[1])<=4);
 if(p.family==='uniforme-discrete')assert(p.question.includes('de 1 à n'));
 if(p.level==='1reES'&&p.family==='deux-essais')assert(p.question.includes('même épreuve'));
 assert(ex.steps.length>=2);
 for(const line of [p.question,ex.hint,...ex.steps])assert.equal((line.match(/\[\[/g)||[]).length,(line.match(/\]\]/g)||[]).length);
 const raw=fs.map(f=>f.kind==='choice'?f.expected:f.expected.n+'/'+f.expected.d);assert.equal(grade(ex,raw).status,'correct');
 console.log(p.level+' | '+p.id+' | d'+p.difficulty+' | '+simplify(p.question)+' | '+p.formula+' | Oracle : '+vals.join(' ; ')+' | Attendu : '+fs.map(answerText).join(' ; ')+' | OK');
 total++;
}
assert.equal(total,810);
console.log('TOTAL : '+total+' énoncés distincts par savoir-faire (5 par notion), calculés à l’aveugle par oracle puis comparés ; aucun échec.');
