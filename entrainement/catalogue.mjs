/* Niveaux disponibles en ligne. Pour l'instant : la 6e seulement. */
import {CHAPTERS,SKILLS,DIFFICULTIES,generate} from './sixieme.mjs';
export const LYCEE_LEVELS=Object.freeze([]);
export const LEVELS=Object.freeze(['6e']);
export const hasGrade=()=>false; // 6e, 5e, 4e : compétences, pas de note
export const levelLabel=level=>level;
export {DIFFICULTIES};
export const curriculum=Object.freeze({'6e':Object.freeze({chapters:CHAPTERS,skills:SKILLS})});
export function generateFor(level,id,difficulty=1,random=Math.random){
 if(!LEVELS.includes(level))throw Error('Niveau inconnu');
 return generate(id,difficulty,random);
}
