/* Niveaux disponibles en ligne. */
import * as N6 from './sixieme.mjs';
import * as N5 from './cinquieme.mjs';
import * as N4 from './quatrieme.mjs';
import * as N3 from './troisieme.mjs';
const niveaux={'6e':N6,'5e':N5,'4e':N4,'3e':N3},DIFFICULTIES=N6.DIFFICULTIES;
export const LYCEE_LEVELS=Object.freeze([]);
export const LEVELS=Object.freeze(Object.keys(niveaux));
export const hasGrade=level=>level==='3e'; // 6e, 5e, 4e : compétences, pas de note ; 3e : note sur 20, sans compétences
export const levelLabel=level=>level;
export {DIFFICULTIES};
export const curriculum=Object.freeze(Object.fromEntries(LEVELS.map(l=>[l,Object.freeze({chapters:niveaux[l].CHAPTERS,skills:niveaux[l].SKILLS})])));
export function generateFor(level,id,difficulty=1,random=Math.random){
 if(!LEVELS.includes(level))throw Error('Niveau inconnu');
 return niveaux[level].generate(id,difficulty,random);
}
