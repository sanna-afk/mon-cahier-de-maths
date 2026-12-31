/* Composer et noter un test du collège, sans DOM ni persistance. */
import {LEVELS,curriculum,generateFor} from './catalogue.mjs';
import {grade,parseNumber} from './moteur.mjs';
export const TEST_SIZES=Object.freeze([5,10,20,40]);
export const MIXED='mixte';
function shuffle(items,random){
 const result=[...items];
 for(let i=result.length-1;i>0;i--){const u=random();if(!(u>=0&&u<1))throw Error('Aléa invalide');const j=Math.floor(u*(i+1));[result[i],result[j]]=[result[j],result[i]];}
 return result;
}
function plan(pool,size,random){
 // Répartition : une notion par chapitre avant de revenir au même chapitre,
 // puis toutes les notions avant de commencer un nouveau tour.
 const result=[];
 while(result.length<size){
   const groups=new Map();
   for(const skill of pool){if(!groups.has(skill.chapter))groups.set(skill.chapter,[]);groups.get(skill.chapter).push(skill);}
   for(const [chapter,items] of groups)groups.set(chapter,shuffle(items,random));
   while(groups.size&&result.length<size){
     for(const chapter of shuffle([...groups.keys()],random)){
       const items=groups.get(chapter);result.push(items.pop());if(!items.length)groups.delete(chapter);if(result.length===size)break;
     }
   }
 }
 return result;
}
export function fingerprint(ex){return ex.question+'\0'+ex.formula+'\0'+JSON.stringify(ex.answer);}
export function createTest({level='6e',chapter=0,difficulty=MIXED,size=10}={},random=Math.random){
 if(!LEVELS.includes(level))throw Error('Niveau inconnu.');
 const {chapters,skills}=curriculum[level];
 if(!Number.isInteger(chapter)||chapter<0||chapter>chapters.length||!TEST_SIZES.includes(size)||(chapter!==0&&size===40)||!(difficulty===MIXED||[0,1,2].includes(difficulty)))throw Error('Choix de test invalide.');
 const pool=skills.filter(s=>chapter===0||s.chapter===chapter),targets=plan(pool,size,random),seen=new Set(),exercises=[];
 const levels=[];while(levels.length<size)levels.push(...(difficulty===MIXED?shuffle([0,1,2],random):[difficulty]));
 let substitutions=0;
 for(const [i,target] of targets.entries()){
   const d=levels[i];let chosen;
   // Si une petite banque (p. ex. les probabilités sur un seul dé) est
   // saturée, prendre une autre notion du même chapitre/sélection, sans
   // changer ni difficulté ni nombre de questions. Aucun doublon exact.
   const alternatives=[target,...shuffle(pool.filter(s=>s.id!==target.id),random)];
   for(const skill of alternatives){
     for(let attempt=0;attempt<48;attempt++){
       const ex=generateFor(level,skill.id,d,random);if(!seen.has(fingerprint(ex))){chosen=ex;break;}
     }
     if(chosen)break;
   }
   if(!chosen)throw Error('Impossible de tirer assez de questions différentes. Réessaie ou choisis un test plus court.');
   if(chosen.id!==target.id)substitutions++;
   seen.add(fingerprint(chosen));exercises.push(chosen);
 }
 return {level,chapter,difficulty,size,exercises,substitutions};
}
export function emptyResponse(ex){return Array(ex.answer.kind==='fields'?ex.answer.fields.length:1).fill('');}
/* État de saisie SEULEMENT, ne donne aucun indice sur la justesse. */
export function responseState(ex,raw){
 const data=Array.isArray(raw)?raw:[],a=ex.answer,fields=a.kind==='fields'?a.fields:[a];
 if(data.length!==fields.length)return 'invalid';
 const values=data.map(x=>String(x??'').trim());
 if(values.every(x=>!x))return 'empty';
 if(values.some(x=>!x))return 'partial';
 return fields.every((f,i)=>f.kind==='choice'?f.options.includes(values[i]):parseNumber(values[i])!==null)?'complete':'invalid';
}
export function evaluateTest(test,responses){
 if(!test?.exercises?.length||!Array.isArray(responses)||responses.length!==test.exercises.length)throw Error('Test ou réponses invalides.');
 const items=test.exercises.map((exercise,i)=>{
   const raw=[...(responses[i]??[])].map(x=>String(x??''));const state=responseState(exercise,raw);
   const status=state!=='complete'?state:grade(exercise,raw.map(x=>x.trim())).status==='correct'?'correct':'wrong';
   return {exercise,raw,status,point:status==='correct'?1:0};
 });
 const correct=items.filter(x=>x.status==='correct').length,wrong=items.filter(x=>x.status==='wrong').length,unanswered=items.length-correct-wrong;
 return {items,total:items.length,correct,wrong,unanswered,score:20*correct/items.length};
}

