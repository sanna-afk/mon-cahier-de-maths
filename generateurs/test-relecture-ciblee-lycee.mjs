/* Douze énoncés tirés avec graine 853. Les résultats ci-dessous ont été
   recalculés à partir des questions et données affichées, avant consultation
   des valeurs attendues (pas d'import de l'oracle). */
import assert from 'node:assert/strict';
import {generateFor} from './catalogue.mjs';
import {grade} from './moteur.mjs';
let k=853; const rng=()=>((k=(Math.imul(k,1664525)+1013904223)>>>0)/2**32);
const cases=[
 ['2de','1-multiple-dessous','a = 11 ; b = 152',['143'],'11×13=143 ; 11×14=154'],
 ['2de','14-valeur-solutions','a = −7 ; b = 16',['-23','9'],'−16≤x+7≤16'],
 ['2de','18-directeur','a = −1 ; b = −8 ; c = 2 ; t = 16',['-2'],'−16−8y=0'],
 ['2de','20-conditionnelle','n = 47 ; a = 31 ; c = 16',['16/31'],'16 musiciens parmi les 31 sportifs'],
 ['1reES','7-deux-essais','p = 0,35',['49/400'],'(35/100)²=49/400'],
 ['1reES','7-au-moins-un','n = 2 ; p = 0,1',['19/100'],'1−(9/10)²=19/100'],
 ['1re','3-racines-second-degre','a = −1 ; b = 10 ; c = −24',['4','6'],'−(x−4)(x−6)=0'],
 ['Tle','10-distance-plan','a = 27 ; b = 36 ; c = 0 ; d = −10 ; x₀ = −11 ; y₀ = −8 ; z₀ = 12',['119/9'],'|−297−288−10|/45=595/45=119/9'],
 ['TleC','7-uniforme-discrete','n = 18',['19/2'],'(1+18)/2=19/2'],
 ['TleE','3-bezout','a = 44 ; b = 17',['12','-31'],'44×12−17×31=528−527=1'],
 ['TleE','5-matrice-inverse','a = −12 ; b = 13 ; c = 7 ; d = −7',['1','13/7','1','12/7'],'det=84−91=−7 ; adjugée divisée par −7'],
 ['TleE','7-racines-cubique','p = −9 ; q = −46 ; s = 120 ; r = −5',['2','12'],'(x+5)(x²−14x+24)=(x+5)(x−2)(x−12)'],
];
for(const [level,id,data,answers,calculation] of cases){
 const e=generateFor(level,id,2,rng);assert.equal(e.formula,data);assert.equal(grade(e,answers).status,'correct',level+' '+id);
 console.log(level+' | '+id+' | '+data+' | '+calculation+' | '+answers.join(' ; ')+' | OK');
}
console.log('TOTAL : 12 résolutions ciblées sans oracle, réponses validées.');
