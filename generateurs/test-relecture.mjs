/* Réponses calculées depuis les seuls énoncés/formules au cours de la
   relecture du 27/12/2026, puis comparées au moteur.
   Graine de départ et ordre inchangés ; les items corrigés "comparer"
   ont été recalculés (les divisions ont conservé leur quotient).
   node generateurs/test-relecture.mjs */
import assert from 'node:assert/strict';
import {SKILLS,generate} from './sixieme.mjs';
import {grade,answerText} from './moteur.mjs';
const solutions = {
  'comparer': ['=', '<', '=', '<', '<'],
  'arrondir': ['569', '38,2', '7,39', '47,7', '0,88'],
  'rang': ['0,2', '0,1', '0,8', '0,5', '0,8'],
  'milieu': ['7', '21', '0,5', '6', '2,6'],
  'cercle': ['14', '14', '0,8', '8', '2,8'],
  'somme': ['66,5', '66,96', '52,537', '30,08', '11,005'],
  'difference': ['18,3', '26,67', '11,072', '24,39', '23,132'],
  'effectif': ['18', '23', '22', '25', '22'],
  'filtre': ['4', '3', '4', '3', '2'],
  'partage': ['7/8', '10/11', '5/6', '3/9', '1/4'],
  'quotient-fraction': ['1,5', '1,7', '1,4', '0,5', '1,75'],
  'produit': ['101,4', '3,84', '0,54', '16,9', '0,949'],
  'puissance-dix': ['600', '21', '613', '9,3', '66,8'],
  'type-angle': ['Droit', 'Plat', 'Plat', 'Aigu', 'Droit'],
  'bissectrice': ['22', '53', '21', '12', '44'],
  'perimetre': ['42', '76', '2,6', '74', '5,8'],
  'longueur-conversion': ['2000', '220', '15', '150', '2'],
  'division-euclidienne': ['5;0', '16;8', '28;2', '15;3', '4;10'],
  'division-decimale': ['6,7', '0,67', '0,02', '0,2', '0,046'],
  'somme-difference': ['18', '42', '36', '32', '39'],
  'motif': ['18', '17', '48', '7', '47'],
  'mediatrice': ['Non', 'Oui', 'Oui', 'Oui', 'Non'],
  'symetrie': ['25', '31', '1,3', '14', '2,1'],
  'duree': ['51', '88', '152', '38', '162'],
  'horaire': ['15;1', '16;30', '10;0', '16;36', '14;24'],
  'somme-fractions': ['6/5', '1', '16/11', '1', '7/15'],
  'fraction-nombre': ['10', '36', '16', '9', '20'],
  'pourcentage': ['30', '60', '72', '120', '72'],
  'aire': ['88', '255', '4,62', '135', '1,53'],
  'aire-conversion': ['400', '200', '27', '200', '44'],
  'proportionnalite': ['16,35', '38,48', '21,24', '41,4', '23,21'],
  'echelle': ['3', '30', '100', '5', '5'],
  'triangle-angles': ['62', '84', '49', '64', '45'],
  'triangle-existence': ['Non', 'Non', 'Oui', 'Oui', 'Non'],
  'boucle': ['10', '19', '18', '12', '18'],
  'probabilite': ['3/6', '3/6', '5/10', '6/8', '5/6'],
  'frequence': ['3/40', '38/50', '33/40', '25/40', '28/50'],
  'volume': ['120', '448', '715', '168', '36'],
  'contenance': ['7', '18', '11', '22', '4'],
};
let seed=20271227;
const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
let checked=0;
for(const skill of SKILLS){
  assert.equal(solutions[skill.id].length,5);
  for(const [i,d] of [0,1,2,1,2].entries()){
    const ex=generate(skill.id,d,random), own=solutions[skill.id][i];
    assert.equal(grade(ex,own.split(';')).status,'correct',skill.id+' #'+(i+1)+' : '+own+' / '+answerText(ex.answer));
    checked++;
  }
}
assert.equal(checked,195);
console.log(checked+' réponses indépendantes concordent après correction.');
