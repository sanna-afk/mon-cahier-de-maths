/* Plans courts de réactivation, à partir de la banque existante seulement.
   Ils ne constituent pas une liste officielle d'attendus ni un test de niveau. */
import {LEVELS,curriculum,levelLabel,generateFor} from './catalogue.mjs';
import {fingerprint} from './moteur-test.mjs';
const definitions={
 '6e':[
 ['Nombres et précision','comparer arrondir rang'],
 ['Les quatre opérations','somme produit division-euclidienne difference'],
 ['Fractions','quotient-fraction somme-fractions fraction-nombre partage'],
 ['Proportionnalité et pourcentages','proportionnalite pourcentage echelle'],
 ['Grandeurs et mesures','perimetre longueur-conversion aire duree volume'],
 ['Géométrie et données','triangle-angles effectif probabilite milieu type-angle']],
 '5e':[
 ['Calcul et nombres relatifs','priorites comparer-relatifs calcul-relatifs'],
 ['Fractions et divisibilité','divisibilite comparer-fractions somme-fractions'],
 ['Proportionnalité et données','prix-unitaire pourcentage moyenne'],
 ['Calcul littéral et équations','substitution reduire equation-add equation-mul'],
 ['Angles et figures','angles-triangle isocele angles-correspondants'],
 ['Aires et repérage','coordonnees aire-parallelogramme aire-triangle']],
 '4e':[
 ['Calcul avec les relatifs et les fractions','produit-quotient-relatifs somme-fractions produit-fractions quotient-fractions'],
 ['Calcul littéral et équations','substitution developper factoriser equation'],
 ['Proportionnalité et grandeurs','quatrieme-proportionnelle ratio vitesse'],
 ['Pythagore et géométrie','pythagore rectangle translation'],
 ['Puissances et racines carrées','encadrer-racine puissances-base puissances-exposant'],
 ['Données et probabilités','moyenne-ponderee mediane-etendue contraire']],
 '3e':[
 ['Calcul numérique','facteurs-premiers puissance-negative notation-scientifique'],
 ['Calcul littéral et équations','double-distributivite factorisation equation produit-nul'],
 ['Fonctions','image antecedent lineaire affine'],
 ['Proportionnalité et évolutions','evolution ratio lineaire'],
 ['Géométrie','pythagore-cote thales trigo-longueur'],
 ['Statistiques et probabilités','moyenne-ponderee mediane-etendue contre-evenement']],
 '2de':[
 ['Calcul et puissances','1-fraction-reduite 4-puissances 4-racine'],
 ['Calcul littéral et équations','6-identite 6-difference-carres 9-equation-lineaire 9-produit-nul'],
 ['Fonctions et variations','7-image-poly 12-affine 13-extremum 13-monotonie'],
 ['Proportions et évolutions','5-taux-global 5-taux-reciproque'],
 ['Statistiques et probabilités','10-quartiles 17-croise-marginale 17-croise-conditionnelle 20-union'],
 ['Vecteurs et géométrie','3-vect-somme 8-distance 8-milieu 15-determinant']],
 '1re':[
 ['Second degré','1-quadratique-canonique 3-discriminant 3-racines-second-degre'],
 ['Dérivation et variations','4-taux-accroissement 8-derivee-poly 8-derivee-produit 10-derivee-signe'],
 ['Suites','2-suite-recurrence 6-arithmetique 6-geometrique'],
 ['Probabilités','7-totale 7-independance 11-esperance'],
 ['Exponentielle','13-expo-regles 13-expo-equation 15-expo-derivee'],
 ['Géométrie et trigonométrie','5-scalaire 5-orthogonal 9-degres-radians 9-trigo-exacte']],
 '1reES':[
 ['Fréquences et probabilités','1-croise-marginale 1-croise-conditionnelle 3-conditionnelle'],
 ['Évolutions linéaires','2-arithmetique 2-seuil-lineaire'],
 ['Calcul algébrique','4-produit-nul 4-signe-produit'],
 ['Suites géométriques','6-croissance-geo 6-seuil-geometrique'],
 ['Données et ajustement','5-mayer 5-ajustement'],
 ['Probabilités et évolutions','7-deux-essais 7-au-moins-un 8-taux-moyen']],
 'Tle':[
 ['Suites et limites','1-somme-lineaire 2-limite-suite 2-limite-suite-quotient'],
 ['Limites et dérivation','4-limite-quotient 6-derivee-composee 6-inflexion'],
 ['Probabilités','3-combinaison 8-binomiale 15-esperance-somme'],
 ['Logarithme népérien et trigonométrie','9-ln-regles 9-ln-equation 11-derivee-trigo'],
 ['Géométrie dans l’espace','5-vecteur-espace 10-scalaire-espace 13-parametrique'],
 ['Primitives et intégrales','12-primitive-poly 14-integrale 14-valeur-moyenne']],
 'TleC':[
 ['Suites et modèles discrets','1-somme-geo 1-suite-fixe'],
 ['Analyse','2-limite-quotient 2-derivee-composee 6-convexite'],
 ['Données et ajustement','3-regression 3-ajustement'],
 ['Logarithme népérien','4-ln-equation 4-ln-derivee'],
 ['Probabilités','5-totale 5-bayes 7-binomiale'],
 ['Primitives et intégrales','8-primitive-poly 10-integrale 10-valeur-moyenne']],
 'TleE':[
 ['Arithmétique','1-congruence 3-pgcd 6-facteurs-premiers'],
 ['Calcul dans les complexes','2-complexe-produit 2-complexe-inverse 4-complexe-module'],
 ['Trigonométrie et nombres complexes','4-complexe-argument 8-puissance-i 8-moivre'],
 ['Matrices','5-matrice-produit 5-matrice-inverse'],
 ['Équations','1-congruence-solution 7-racines-complexes 7-racines-cubique'],
 ['Graphes et géométrie','9-graphe 9-markov 10-complexe-distance']]
};
export const THEMES=Object.freeze(Object.fromEntries(LEVELS.map(level=>[level,Object.freeze(definitions[level].map(([title,ids])=>{
 const skills=ids.split(' ').map(id=>curriculum[level].skills.find(s=>s.id===id));
 if(skills.some(s=>!s))throw Error('Savoir-faire inconnu : '+level+' '+title);
 return Object.freeze({title,skills:Object.freeze(skills)});
}))])));
const links={
 '6e':['5e'],'5e':['4e'],'4e':['3e'],'3e':['2de'],'2de':['1re','1reES'],'1re':['Tle','TleC','TleE'],'1reES':['TleC'],'Tle':[],'TleC':[],'TleE':[]
};
export const NEXT=Object.freeze(Object.fromEntries(LEVELS.map(l=>[l,Object.freeze(links[l])])));
export function targetLabel(level){return level==='TleE'?'Terminale spécialité + option maths expertes':levelLabel(level);}
export const DURATIONS=Object.freeze([1,2,4]);
export const sources=Object.freeze({
 cycle3:'https://www.education.gouv.fr/bo/2025/Hebdo16/MENE2504620A',
 cycle4:'https://www.education.gouv.fr/bo/2026/Hebdo10/MENE2602912A',
 lycee:'https://eduscol.education.gouv.fr/5817/programmes-et-ressources-en-mathematiques-voie-gt',
 options:'https://www.education.gouv.fr/bo/23/Hebdo2/MENE2300946N.htm'
});
// Priorités distinctes pour les deux parcours de première et les options.
// Toutes les questions restent issues du niveau déjà étudié.
const order={
 '2de:1reES':[3,4,2,1,0,5],
 '1re:TleC':[2,3,4,1,0,5],
 '1re:TleE':[0,5,2,1,4,3],
 '1reES:TleC':[0,3,1,2,4,5]
};
export const PLAN_STORAGE='astuceMathsX.vacances.v1';
export function planKey(plan){return [plan.level,plan.target||'vacances',plan.scope,plan.weeks].join(':');}
export function buildPlan({level,target=null,scope,weeks}){
 if(!LEVELS.includes(level)||!DURATIONS.includes(weeks)||!Number.isInteger(scope)||scope<1||scope>curriculum[level].chapters.length||target!==null&&!NEXT[level].includes(target))throw Error('Choix du programme invalide.');
 const all=THEMES[level],sequence=order[level+':'+target]??[0,1,2,3,4,5];
 let pool=sequence.map(i=>({title:all[i].title,skills:all[i].skills.filter(s=>s.chapter<=scope)})).filter(t=>t.skills.length);
 // Si les chapitres étudiés ne recouvrent aucun repère (catalogue futur),
 // utiliser uniquement les savoir-faire réellement disponibles à ce stade.
 if(!pool.length)pool=[{title:'Notions étudiées',skills:curriculum[level].skills.filter(s=>s.chapter<=scope)}];
 if(!pool[0].skills.length)throw Error('Aucune notion disponible pour ce choix.');
 const sessions=Array.from({length:weeks*3},(_,i)=>{
  const t=pool[i%pool.length],cycle=Math.floor(i/pool.length);
  const a=t.skills,offset=cycle*3%a.length;
  const skills=Array.from({length:3},(_,j)=>a[(offset+j)%a.length]);
  return {index:i,week:Math.floor(i/3)+1,title:t.title,skills,difficulty:cycle===0?0:1};
 });
 return {level,target,scope,weeks,sessions};
}
export function drawSession(plan,index,random=Math.random){
 const session=plan.sessions[index];
 if(!session)throw Error('Séance inconnue.');
 const used=new Set();
 const exercises=session.skills.map(skill=>{
  for(let tries=0;tries<120;tries++){
   const ex=generateFor(plan.level,skill.id,session.difficulty,random),fp=fingerprint(ex);
   if(!used.has(fp)){used.add(fp);return ex;}
  }
  throw Error('Impossible de créer trois questions différentes. Réessaie.');
 });
 return {level:plan.level,exercises,session};
}
// Seuls les numéros de séances terminées sont mémorisés, sans réponses ni score.
export function cleanPlans(raw){
 const plans={};
 if(!raw||raw.version!==1||!raw.plans||typeof raw.plans!=='object')return {version:1,plans};
 for(const [key,value] of Object.entries(raw.plans).slice(-100)){
  const [level,t,sc,w,...extra]=key.split(':');if(extra.length)continue;
  try{
   const p=buildPlan({level,target:t==='vacances'?null:t,scope:Number(sc),weeks:Number(w)});
   if(planKey(p)!==key||!Array.isArray(value))continue;
   const done=[...new Set(value.filter(n=>Number.isInteger(n)&&n>=0&&n<p.sessions.length))].sort((a,b)=>a-b);
   if(done.length)plans[key]=done;
  }catch{}
 }
 return {version:1,plans};
}
export function readPlans(storage){
 try{const raw=storage?.getItem(PLAN_STORAGE);return {enabled:raw!=null,state:raw==null?cleanPlans(null):cleanPlans(JSON.parse(raw))};}
 catch{return {enabled:false,state:cleanPlans(null)};}
}
export function writePlans(storage,state){try{if(!storage)return false;storage.setItem(PLAN_STORAGE,JSON.stringify(cleanPlans(state)));return true;}catch{return false;}}
export function clearPlans(storage){try{storage?.removeItem(PLAN_STORAGE);return true;}catch{return false;}}
export function doneFor(state,plan){return state.plans[planKey(plan)]??[];}
export function completeSession(state,plan,index){
 if(!Number.isInteger(index)||index<0||index>=plan.sessions.length)throw Error('Séance inconnue.');
 const key=planKey(plan),saved=cleanPlans(state),done=doneFor(saved,plan);
 delete saved.plans[key];saved.plans[key]=[...new Set([...done,index])].sort((a,b)=>a-b);
 return cleanPlans(saved);
}
export function savedPrograms(state){
 return Object.keys(cleanPlans(state).plans).reverse().map(key=>{const [level,t,sc,w]=key.split(':');return buildPlan({level,target:t==='vacances'?null:t,scope:Number(sc),weeks:Number(w)});});
}
export function planningRoute(level,mode){
 if(!LEVELS.includes(level))throw Error('Niveau inconnu.');
 return 'vacances.html?niveau='+encodeURIComponent(level)+'&objectif='+(mode==='transition'&&NEXT[level].length?'transition':'vacances');
}
