/* Point d’entrée commun, sans modification du contenu 6e. */
import {CHAPTERS,SKILLS,DIFFICULTIES,generate} from './sixieme.mjs';
import {CHAPTERS_C4,SKILLS_C4,generateC4} from './cycle4.mjs';
export const LEVELS=Object.freeze(['6e','5e','4e','3e']);
export {DIFFICULTIES};
export const curriculum=Object.freeze({
 '6e':Object.freeze({chapters:CHAPTERS,skills:SKILLS}),
 ...Object.fromEntries(Object.keys(CHAPTERS_C4).map(level=>[level,Object.freeze({chapters:Object.freeze(CHAPTERS_C4[level]),skills:SKILLS_C4[level]})]))
});
export function generateFor(level,id,difficulty=1,random=Math.random){
 if(!LEVELS.includes(level))throw Error('Niveau inconnu');
 return level==='6e'?generate(id,difficulty,random):generateC4(level,id,difficulty,random);
}
