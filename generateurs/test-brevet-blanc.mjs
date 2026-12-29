/* Recalcul indépendant des questions du sujet blanc fixe et comparaison
   aux résultats écrits dans le corrigé. Ne prétend pas mesurer la mise en page. */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('./brevet-blanc.html',import.meta.url),'utf8');
const correction=html.split('id="brevet-corrige"')[1];
assert(correction);
function check(actual,expected,fragment){assert.equal(actual,expected);assert(correction.includes(fragment),'Corrigé sans résultat : '+fragment);}
check(80*.15,12,'80 × 15/100 = 12');
check(3/4+1/8,7/8,'3/4 + 1/8 = 6/8 + 1/8 = 7/8');
check((-7)*(-6),42,'(−7) × (−6) = 42');
check(4.8*1000,4800,'4,8 × 1 000 = 4 800');
for(let x=-3;x<=3;x++)assert.equal(5*x+15,5*(x+3));
assert(correction.includes('5x + 15 = 5(x + 3)'));
check(-3+8,5,'x = −3 + 8 = 5');
check([2,4,7,9,10][2],7,'La troisième, 7, est la médiane');
check(3/5,.6,'P(bleue) = 3/5');
check(-2*4+6,-2,'f(4) = −2 × 4 + 6 = −2');
check(4*7,28,'4 × 7 = 28');
check(2.5*1000,2500,'2,5 × 1 000 = 2 500');
check(24/36,2/3,'24/36 = (24 ÷ 12)/(36 ÷ 12) = 2/3');
check(9**2+12**2,15**2,'AB² + AC² = BC²');
check(6/9,8/12,'AE/AC = 8/12 = 2/3');
check(15*6/9,10,'DE = 15 × 2/3 = 10');
check(9*12/2-6*8/2,30,'54 − 24 = 30');
const A=x=>8*x+12,B=x=>5*x+30;
check(A(4),44,'A(4) = 8 × 4 + 12 = 44');check(B(4),50,'B(4) = 5 × 4 + 30 = 50');
check(A(6),B(6),'x = 6');
assert.deepEqual(Array.from({length:50},(_,x)=>x).filter(x=>A(x)<B(x)),[0,1,2,3,4,5]);
assert(correction.includes('0 à 5 séances'));
check(Math.floor((70-30)/5),8,'40 ÷ 5 = 8');
check(12/30,2/5,'P(vélo) = 12/30 = 2/5');
check((12+9)/30,.7,'21/30 = 0,7');
check(12*9/900,3/25,'108/900 = 3/25');
check((900-18*18)/900,16/25,'P(au moins un) = 1 − 9/25 = 16/25');
check(40*30*25,30000,'40 × 30 × 25 = 30 000');
check(30*3/5,18,'30 × 3/5 = 18');
check(18000/1200,15,'18 000 ÷ 1 200 = 15');
check(60*(30-18)/2.5,288,'4 min 48 s');
let volume=18,minutes=0;while(volume+2.5<=30){volume+=2.5;minutes++;}
check(volume,28,'l’algorithme affiche 28'.replace('l’','L’'));
assert.equal(minutes,4);
const allMarks=Array.from(html.split('id="brevet-corrige"')[0].matchAll(/\((\d+(?:,\d+)?) point(?:s)?\)/g),m=>Number(m[1].replace(',','.')));
assert.equal(allMarks.filter(x=>x===3.5).length,4);
const marks=allMarks.filter(x=>x!==3.5);
assert.deepEqual(marks,[1,1,.75,.75,.75,1,1,.75,.75,.75,1,1,1,.75,.75,1]);
assert.equal(12*.5+marks.reduce((a,b)=>a+b,0),20);
console.log('Sujet blanc : 12 automatismes + 16 sous-questions, résultats recalculés, quatre exercices à 3,5 points et barème total 20 points : OK.');
