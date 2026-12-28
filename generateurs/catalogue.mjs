/* Point d’entrée commun, sans modification du contenu 6e. */
import {CHAPTERS,SKILLS,DIFFICULTIES,generate} from './sixieme.mjs';
import {CHAPTERS_C4,SKILLS_C4,generateC4} from './cycle4.mjs';
import {CHAPTERS_L,SKILLS_L,LYCEE_LEVELS,generateL} from './lycee.mjs';
export const COLLEGE_LEVELS=Object.freeze(['6e','5e','4e','3e']);
export {LYCEE_LEVELS};
export const LEVELS=Object.freeze([...COLLEGE_LEVELS,...LYCEE_LEVELS]);
export const hasGrade=level=>level==='3e'||LYCEE_LEVELS.includes(level);
const names={'2de':'2de','1re':'1re spécialité','1reES':'1re sans spécialité','Tle':'Terminale spécialité','TleC':'Terminale maths complémentaires','TleE':'Terminale maths expertes'};
export const levelLabel=level=>names[level]??level;
export {DIFFICULTIES};
export const curriculum=Object.freeze({
 '6e':Object.freeze({chapters:CHAPTERS,skills:SKILLS}),
 ...Object.fromEntries(Object.keys(CHAPTERS_C4).map(level=>[level,Object.freeze({chapters:Object.freeze(CHAPTERS_C4[level]),skills:SKILLS_C4[level]})])),
 ...Object.fromEntries(LYCEE_LEVELS.map(level=>[level,Object.freeze({chapters:Object.freeze(CHAPTERS_L[level]),skills:SKILLS_L[level]})]))
});
export function generateFor(level,id,difficulty=1,random=Math.random){
 if(!LEVELS.includes(level))throw Error('Niveau inconnu');
 return level==='6e'?generate(id,difficulty,random):LYCEE_LEVELS.includes(level)?generateL(level,id,difficulty,random):generateC4(level,id,difficulty,random);
}

