/* Garde-fous ciblés de la relecture documentaire 2027–2028.
   Ils contrôlent des formulations et des cas sensibles, non la qualité
   de chaque phrase de manière automatique. */
import assert from 'node:assert/strict';
import {generateFor,LEVELS,curriculum} from './catalogue.mjs';
import {grade} from './moteur.mjs';
let seed=202728;
const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
let n=0,even=0,zero=0,negative=0;
for(let d=0;d<3;d++)for(let i=0;i<200;i++){
  const gen=(level,id)=>{n++;return generateFor(level,id,d,random);};
  const power=gen('4e','puissances-exposant');
  assert.match(power.question,/c est le produit des bases/);
  const a=power.meta.a,b=power.meta.b;
  assert.equal(grade(power,[String(a*b)]).status,'correct');
  if(power.meta.m%2===0){even++;assert.equal(grade(power,[String(-a*b)]).status,'wrong');}
  const median=gen('4e','mediane-etendue');
  assert.match(median.question,/moyenne des deux valeurs centrales si l’effectif est pair/);
  const urn=gen('4e','deux-epreuves');
  assert.match(urn.question,/tous les jetons ont la même probabilité/);
  assert.match(urn.steps.join(' '),/couples équiprobables/);
  const numbers=urn.question.match(/contient (\d+) jetons marqués A et (\d+) jetons/).slice(1).map(Number);
  const [u,v]=numbers;assert.equal(grade(urn,[u*u+'/'+(u+v)**2]).status,'correct');
  const sym=gen('5e','coordonnees-symetrique');
  assert.match(sym.hint,/Si A = O, alors A′ = O/);
  const {x,y,u:sx,v:sy}=sym.meta;if(x===sx&&y===sy){zero++;assert.equal(grade(sym,[String(x),String(y)]).status,'correct');}
  const prob=gen('5e','frequence');
  assert.match(prob.steps.join(' '),/= [\d,]+ %/);
  assert(!prob.steps.join(' ').includes('× 100 ='));
  const fraction=gen('2de','1-fraction-reduite');
  assert(!/PGCD/.test(fraction.hint+fraction.steps.join(' ')));
  assert.match(fraction.steps.at(-2),/diviseur commun autre que 1/);
  const normal=gen('1re','14-normale');
  assert.match(normal.question,/repère orthonormé/);
  const trigo=gen('1re','9-trigo-exacte');
  assert(!/modulo|\(mod |≡/.test(trigo.hint+trigo.steps.join(' ')));
  const k=Number(trigo.formula.split(' = ')[1].replace('−','-'));
  if(k<0)negative++;
  const approx=trigo.question.includes('sin(')?Math.sin(k*Math.PI/6):Math.cos(k*Math.PI/6);
  const opts={'−1':-1,'−√3/2':-Math.sqrt(3)/2,'−1/2':-.5,'0':0,'1/2':.5,'√3/2':Math.sqrt(3)/2,'1':1};
  const own=Object.keys(opts).find(k=>Math.abs(opts[k]-approx)<1e-8);
  assert.equal(grade(trigo,[own]).status,'correct');
  const ext=gen('2de','13-extremum');assert.match(ext.question,/strictement décroissante/);assert.match(ext.question,/strictement croissante/);
  const graph=gen('TleE','9-graphe');assert.match(graph.question,/chemins orientés/);assert.match(graph.question,/sommets peuvent être répétés/);
}
assert(even>0&&zero>0&&negative>0);
assert.equal(LEVELS.reduce((n,l)=>n+curriculum[l].skills.length,0),314);
console.log(n+' tirages ciblés : '+even+' puissances à exposant pair ; '+zero+' centres confondus ; '+negative+' angles de paramètre négatif ; réponses et formulations contrôlées.');
