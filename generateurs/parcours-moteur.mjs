/* Nouveaux parcours : calcul local, aucun accès DOM / réseau.
   Les générateurs, l'oracle des réponses et le barème restent ceux du cahier. */
import {LEVELS,curriculum,generateFor,hasGrade} from './catalogue.mjs';
import {createTest,evaluateTest,fingerprint} from './moteur-test.mjs';
import {competenceFor,competenceReport} from './competences.mjs';

export const STORAGE_KEY='astuceMathsX.parcours.v1';
export const VERSION=1;
const DAY=86400000;
export function localDay(date=new Date()){
 return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
}
function dayNumber(day){
 if(typeof day!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(day))return NaN;
 const n=Date.parse(day+'T00:00:00Z');return Number.isFinite(n)&&new Date(n).toISOString().slice(0,10)===day?n/DAY:NaN;
}
export function plusDays(day,n){if(!Number.isFinite(dayNumber(day))||!Number.isInteger(n))throw Error('Date incorrecte.');return new Date((dayNumber(day)+n)*DAY).toISOString().slice(0,10);}
const validDay=d=>Number.isFinite(dayNumber(d));
function requireLevel(level){if(!LEVELS.includes(level))throw Error('Niveau inconnu.');return curriculum[level];}
export const emptyProgress=()=>({version:VERSION,levels:{}});
export function cleanProgress(raw){
 const state=emptyProgress();
 if(!raw||raw.version!==VERSION||typeof raw.levels!=='object'||!raw.levels)return state;
 for(const level of LEVELS){
  const source=raw.levels[level];if(!source||typeof source!=='object')continue;
  const records={};
  for(const s of curriculum[level].skills){
   const list=source.records?.[s.id];
   if(!Array.isArray(list))continue;
   const good=list.filter(r=>r&&validDay(r.day)&&['correct','wrong'].includes(r.status)&&[0,1,2].includes(r.difficulty)).slice(-5).map(r=>({day:r.day,status:r.status,difficulty:r.difficulty}));
   if(good.length)records[s.id]=good;
  }
  const daily=source.daily;
  const d=daily&&validDay(daily.day)&&Number.isInteger(daily.correct)&&daily.correct>=0&&daily.correct<=5&&Number.isInteger(daily.valid)&&daily.correct<=daily.valid&&daily.valid<=5?{day:daily.day,correct:daily.correct,valid:daily.valid,chapter:Number.isInteger(daily.chapter)&&daily.chapter>=0&&daily.chapter<=curriculum[level].chapters.length?daily.chapter:0}:null;
  if(Object.keys(records).length||d)state.levels[level]={records,daily:d};
 }
 return state;
}
export function readProgress(storage){
 try{const raw=storage?.getItem(STORAGE_KEY);return {enabled:raw!==null&&raw!==undefined,state:raw?cleanProgress(JSON.parse(raw)):emptyProgress()};}
 catch{return {enabled:false,state:emptyProgress()};}
}
export function writeProgress(storage,state){try{if(!storage)return false;storage.setItem(STORAGE_KEY,JSON.stringify(cleanProgress(state)));return true;}catch{return false;}}
export function clearProgress(storage){try{storage?.removeItem(STORAGE_KEY);return true;}catch{return false;}}
export function dailyResult(state,level,day=localDay()){requireLevel(level);const d=state.levels[level]?.daily;return d?.day===day?d:null;}
export function recordResult(state,test,result,day=localDay(),kind='revision'){
 requireLevel(test.level);if(!validDay(day))throw Error('Date invalide.');
 if(!Array.isArray(result?.items)||result.items.length!==test.exercises.length||
    result.items.some((x,i)=>x.exercise!==test.exercises[i]))throw Error('Résultat incohérent.');
 const next=cleanProgress(state);
 if(kind==='daily'&&dailyResult(next,test.level,day))return next; // ne pas compter deux fois le défi
 const profile=next.levels[test.level]??={records:{},daily:null};
 for(const item of result.items){
  if(!['correct','wrong'].includes(item.status))continue; // une absence ne prouve pas une difficulté
  const e=item.exercise;const id=e.id;
  if(!curriculum[test.level].skills.some(s=>s.id===id)||![0,1,2].includes(e.difficulty))throw Error('Savoir-faire ou difficulté inconnus.');
  profile.records[id]=[...(profile.records[id]??[]),{day,status:item.status,difficulty:e.difficulty}].slice(-5);
 }
 if(kind==='daily'){
  if(test.exercises.length!==5)throw Error('Un défi quotidien contient cinq exercices.');
  profile.daily={day,correct:result.correct,valid:result.correct+result.wrong,chapter:test.scope??0};
 }
 return next;
}
export function skillProgress(state,level,skill,day=localDay()){
 requireLevel(level);if(!validDay(day))throw Error('Date invalide.');
 const list=state.levels[level]?.records?.[skill.id]??[],last=list.at(-1);
 if(!last)return {skill,attempts:0,correct:0,status:'À découvrir',due:null,priority:2,difficulty:1};
 let streak=0;for(let i=list.length-1;i>=0&&list[i].status==='correct';i--)streak++;
 const delay=streak===0?0:streak===1?1:streak===2?3:streak===3?7:14;
 const due=plusDays(last.day,delay),overdue=dayNumber(day)>=dayNumber(due);
 const status=streak===0?'À consolider':overdue?'À revoir':streak>=3?'Réussites régulières':'En progression';
 // Priorités : difficulté observée, réactivation arrivée à échéance, notion non observée, autres.
 const priority=streak===0?0:overdue?1:3;
 // Une réussite répétée à la même difficulté permet une seule étape de plus.
 const previous=list.at(-2);
 const difficulty=last.status==='wrong'?Math.max(0,last.difficulty-1):previous?.status==='correct'&&previous.difficulty===last.difficulty?Math.min(2,last.difficulty+1):last.difficulty;
 return {skill,attempts:list.length,correct:list.filter(x=>x.status==='correct').length,status,due,priority,difficulty};
}
export function recommendations(state,level,day=localDay()){
 return requireLevel(level).skills.map(s=>skillProgress(state,level,s,day)).sort((a,b)=>a.priority-b.priority||(a.due??'').localeCompare(b.due??'')||a.skill.chapter-b.skill.chapter);
}
export function seeded(seed){
 let x=2166136261;for(const c of String(seed))x=Math.imul(x^c.charCodeAt(0),16777619)>>>0;
 return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};
}
function shuffle(list,random){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function makeExercise(level,skill,difficulty,random,seen,acceptable=()=>true){
 for(let attempt=0;attempt<120;attempt++){
  const e=generateFor(level,skill.id,difficulty,random);
  if(!seen.has(fingerprint(e))&&acceptable(e)){seen.add(fingerprint(e));return e;}
 }
 throw Error('Impossible de tirer suffisamment de questions différentes pour ce choix. Réduis le nombre de questions, élargis les notions ou choisis une seule version.');
}
const session=(level,exercises,kind,day=null)=>({level,chapter:0,difficulty:'mixte',size:exercises.length,exercises,kind,day,substitutions:0});
function scopeSkills(level,chapter){
 const {chapters,skills}=requireLevel(level);
 if(!Number.isInteger(chapter)||chapter<0||chapter>chapters.length)throw Error('Progression invalide.');
 return skills.filter(s=>!chapter||s.chapter<=chapter);
}
export function diagnostic(level,size=20,random=Math.random,chapter=0){
 const pool=scopeSkills(level,chapter);
 if(![10,20,40].includes(size))throw Error('Taille de diagnostic invalide.');
 if(!chapter)return {...createTest({level,size,chapter:0,difficulty:1},random),kind:'diagnostic'};
 // Une notion par chapitre avant de repasser sur un même chapitre.
 const plan=[];
 while(plan.length<size){
  const groups=new Map();
  for(const s of shuffle(pool,random)){if(!groups.has(s.chapter))groups.set(s.chapter,[]);groups.get(s.chapter).push(s);}
  while(groups.size&&plan.length<size)for(const ch of shuffle([...groups.keys()],random)){
   const group=groups.get(ch);plan.push(group.pop());if(!group.length)groups.delete(ch);if(plan.length===size)break;
  }
 }
 const seen=new Set(),exercises=[];
 for(const target of plan){
  let ex=null;
  for(const s of [target,...shuffle(pool.filter(x=>x.id!==target.id),random)]){
   try{ex=makeExercise(level,s,1,random,seen);break;}catch(e){if(!String(e.message).startsWith('Impossible de tirer suffisamment'))throw e;}
  }
  if(!ex)throw Error('Le périmètre est trop étroit pour un diagnostic de cette taille. Choisis 10 questions ou élargis les chapitres.');
  exercises.push(ex);
 }
 return {...session(level,exercises,'diagnostic'),scope:chapter};
}
export function adaptive(state,level,day=localDay(),random=Math.random,chapter=0){
 const allowed=new Set(scopeSkills(level,chapter).map(s=>s.id));
 const all=recommendations(state,level,day).filter(x=>allowed.has(x.skill.id)),selected=[],seenCh=new Set();
 // Donner la priorité aux erreurs, puis diversifier à priorité égale.
 for(const priority of [0,1,2,3]){
  const group=shuffle(all.filter(x=>x.priority===priority),random);
  for(const x of group){if(selected.length===5)break;if(!seenCh.has(x.skill.chapter)){selected.push(x);seenCh.add(x.skill.chapter);}}
  for(const x of group){if(selected.length===5)break;if(!selected.includes(x))selected.push(x);}
  if(selected.length===5)break;
 }
 // Si peu de notions sont étudiées, plusieurs questions distinctes de la
 // même notion sont permises, toujours à l'intérieur du périmètre.
 while(selected.length<5)for(const x of shuffle(all,random)){if(selected.length===5)break;selected.push(x);}
 const seen=new Set();return {...session(level,selected.map(x=>makeExercise(level,x.skill,x.difficulty,random,seen)),'revision',day),scope:chapter};
}
// Sélection explicite de courtes applications représentatives (non exhaustive,
// ni liste réglementaire d'automatismes). Chaque id provient du catalogue.
const dailyIds={
 '6e':'comparer arrondir rang somme difference partage quotient-fraction produit puissance-dix longueur-conversion division-euclidienne duree somme-fractions fraction-nombre pourcentage aire proportionnalite triangle-angles probabilite',
 '5e':'priorites oppose-distance comparer-relatifs calcul-relatifs divisibilite division-euclidienne comparer-fractions somme-fractions prix-unitaire pourcentage moyenne frequence carre-cube expression-puissance substitution reduire equation-add equation-mul aire-triangle',
 '4e':'produit-quotient-relatifs priorites-relatifs comparer-fractions somme-fractions encadrer-racine substitution reduction quatrieme-proportionnelle ratio developper factoriser produit-fractions quotient-fractions vitesse moyenne-ponderee mediane-etendue equation puissances-base puissances-exposant',
 '3e':'facteurs-premiers evolution ratio double-distributivite factorisation moyenne-ponderee mediane-etendue puissance-negative notation-scientifique equation produit-nul equation-carre image antecedent lineaire affine contre-evenement boule',
 '2de':'1-multiple-dessous 1-fraction-reduite 2-ensemble 4-puissances 4-racine 5-taux-global 5-taux-reciproque 6-identite 7-image-poly 8-milieu 9-equation-lineaire 9-produit-nul 11-inequation 12-affine-zero 15-determinant 17-croise-marginale 20-conditionnelle',
 '1re':'1-quadratique-sommet 2-suite-explicite 2-suite-recurrence 3-discriminant 4-taux-accroissement 5-scalaire 6-arithmetique 6-geometrique 7-totale 8-derivee-poly 9-degres-radians 11-esperance 13-expo-regles 15-expo-derivee',
 '1reES':'1-croise-marginale 1-croise-conditionnelle 2-arithmetique 2-seuil-lineaire 3-conditionnelle 4-produit-nul 5-ajustement 6-croissance-geo 7-deux-essais 7-au-moins-un 8-taux-moyen',
 'Tle':'1-somme-lineaire 2-limite-suite 3-combinaison 4-limite-quotient 6-derivee-composee 8-au-moins-un 9-ln-regles 10-scalaire-espace 11-periode-trigo 12-primitive-poly 14-integrale 15-esperance-somme',
 'TleC':'1-somme-geo 2-limite-quotient 2-derivee-composee 3-ajustement 4-ln-derivee 5-totale 6-convexite 7-uniforme-discrete 8-primitive-poly 9-loi-geo-moyenne 10-integrale',
 'TleE':'1-congruence 2-complexe-produit 3-pgcd 4-complexe-module 5-matrice-produit 6-facteurs-premiers 8-puissance-i 9-graphe 10-complexe-distance 10-racine-unite'
};
export const dailySkills=Object.freeze(Object.fromEntries(LEVELS.map(level=>[level,Object.freeze(dailyIds[level].split(' ').map(id=>{
 const s=curriculum[level].skills.find(s=>s.id===id);if(!s)throw Error('Automatisme inconnu : '+level+' '+id);return s;
}))])));
export function daily(level,day=localDay(),chapter=0){
 const {chapters,skills}=requireLevel(level);if(!validDay(day)||!Number.isInteger(chapter)||chapter<0||chapter>chapters.length)throw Error('Date ou progression invalide.');
 // Périmètre facultatif : ne jamais proposer un chapitre pas encore étudié.
 // Deux questions sur des chapitres récents si disponibles, trois plus anciennes.
 const random=seeded('quotidien|'+level+'|'+day+'|'+chapter),seen=new Set();
 const all=dailySkills[level].filter(s=>!chapter||s.chapter<=chapter);
 const pool=all.length?all:skills.filter(s=>s.chapter<=chapter);
 const recent=chapter?pool.filter(s=>s.chapter>=Math.max(1,chapter-1)):[];
 const older=chapter?pool.filter(s=>s.chapter<Math.max(1,chapter-1)):[];
 const selected=[...shuffle(recent,random).slice(0,2),...shuffle(older,random).slice(0,3)];
 for(const s of shuffle(pool,random))if(selected.length<5&&!selected.includes(s))selected.push(s);
 while(selected.length<5)for(const s of shuffle(pool,random)){if(selected.length===5)break;selected.push(s);}
 const test=session(level,selected.map((s,i)=>makeExercise(level,s,i<3?0:1,random,seen)),'daily',day);
 return {...test,scope:chapter};
}

// 3. Fiche imprimable : même plan pour A et B, pas de remplacement silencieux.
export function makePaper({level,skillIds,size=10,difficulty='mixte',variants=1}={},random=Math.random){
 const {skills}=requireLevel(level);
 if(!Array.isArray(skillIds)||!skillIds.length||new Set(skillIds).size!==skillIds.length||
  ![5,10,15,20].includes(size)||!['mixte',0,1,2].includes(difficulty)||![1,2].includes(variants))throw Error('Choix de fiche invalide.');
 const pool=skillIds.map(id=>skills.find(s=>s.id===id));if(pool.some(s=>!s))throw Error('Savoir-faire inconnu.');
 const plan=[];
 while(plan.length<size)for(const s of shuffle(pool,random)){if(plan.length===size)break;plan.push({skill:s,difficulty:difficulty==='mixte'?plan.length%3:difficulty});}
 const seen=new Set(),subjects=[];
 for(let i=0;i<variants;i++)subjects.push({name:i===0?'A':'B',exercises:plan.map(p=>makeExercise(level,p.skill,p.difficulty,random,seen))});
 return {level,size,variants,plan,subjects};
}
export function paperMark(level,ex){return hasGrade(level)?'1 point':competenceFor(level,ex.id).label;}
export function assessSession(test,responses){
 const result=evaluateTest(test,responses);
 return {...result,competences:competenceReport(test.level,result.items)};
}

// 5. Préparation aux examens : mini-séries d'entraînement et non sujets officiels.
export const EXAMS=Object.freeze({
 '3e':{title:'Brevet — automatismes',duration:20,source:'https://www.education.gouv.fr/diplome-national-du-brevet-2026-le-point-sur-les-nouveautes-470615',note:'Entraînement sans calculatrice aux automatismes ; la série n’est pas un sujet complet du DNB.'},
 '1re':{title:'Épreuve anticipée — première spécialité',duration:15,source:'https://www.education.gouv.fr/bo/2026/Special4/MENE2622640N',folder:'1re-specialite',count:3,note:'Questions courtes sans calculatrice. Préparation partielle : les exercices rédigés sont également nécessaires.'},
 '1reES':{title:'Épreuve anticipée — première sans spécialité',duration:15,source:'https://www.education.gouv.fr/bo/2026/Special4/MENE2622640N',folder:'1re-sans-specialite',count:2,note:'Questions courtes sans calculatrice. Préparation partielle : les exercices rédigés sont également nécessaires.'},
 'Tle':{title:'Bac — terminale spécialité',duration:25,source:'https://www.education.gouv.fr/bo/2026/Hebdo4/MENE2622642N',folder:'Tle-specialite',count:3,note:'Révisions ciblées des notions du programme ; ne remplace pas un sujet complet de quatre exercices.'},
});
export function examSession(level,random=Math.random){
 if(!Object.hasOwn(EXAMS,level))throw Error('Parcours d’examen indisponible.');
 const seen=new Set(),pool=dailySkills[level].filter(s=>level!=='1reES'||!['8-taux-moyen','6-croissance-geo'].includes(s.id)),selected=[];
 // Deux premières : réponses courtes numériques, sans QCM. Tester la forme
 // à difficulté 0 ; écarter les familles qui ne produisent pas ce format.
 const short=level==='1re'||level==='1reES',acceptable=e=>!short||e.answer.kind==='number';
 const eligible=pool.filter(s=>{for(let i=0;i<8;i++)if(acceptable(generateFor(level,s.id,0,random)))return true;return false;});
 if(eligible.length<5)throw Error('Pas assez d’automatismes pour ce parcours.');
 while(selected.length<10)for(const s of shuffle(eligible,random)){if(selected.length===10)break;selected.push(s);}
 const exercises=selected.map(s=>makeExercise(level,s,level==='Tle'?1:0,random,seen,acceptable));
 return {...session(level,exercises,'exam'),minutes:EXAMS[level].duration};
}
