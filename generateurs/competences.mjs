/* Indicateurs des six compétences mathématiques (collège et lycée).
   Le résultat d'un exercice fermé n'atteste pas à lui seul une démarche.
   Un seul indicateur principal par savoir-faire : pas de double comptage.
   Chercher = ici, sélectionner des données selon un critère ;
   Communiquer = non observable dans une saisie de résultat seul.
   Les correspondances sont explicites, par niveau et identifiant, et auditées. */
import {LEVELS,LYCEE_LEVELS,curriculum} from './catalogue.mjs';

export const COMPETENCES=Object.freeze([
 {id:'chercher',label:'Chercher',description:'Repérer et sélectionner les informations utiles.'},
 {id:'modeliser',label:'Modéliser',description:'Traduire une situation en une relation mathématique.'},
 {id:'representer',label:'Représenter',description:'Utiliser ou passer d’une représentation à une autre.'},
 {id:'raisonner',label:'Raisonner',description:'Appliquer une propriété, choisir une conclusion ou suivre une démarche logique.'},
 {id:'calculer',label:'Calculer',description:'Obtenir un résultat numérique ou algébrique.'},
 {id:'communiquer',label:'Communiquer',description:'Expliquer une démarche, justifier et rédiger.'}
].map(Object.freeze));

const groupes={
 '6e':{
  chercher:'filtre',
  modeliser:'somme-difference motif proportionnalite echelle probabilite',
  representer:'rang partage quotient-fraction',
  raisonner:'milieu type-angle bissectrice mediatrice symetrie triangle-angles triangle-existence boucle',
  calculer:'comparer arrondir cercle somme difference effectif produit puissance-dix perimetre longueur-conversion division-euclidienne division-decimale duree horaire somme-fractions fraction-nombre pourcentage aire aire-conversion frequence volume contenance',
  communiquer:''
 },
 '5e':{
  chercher:'',
  modeliser:'temperature prix-unitaire grandeur-formule urne',
  representer:'coordonnees axes coordonnees-symetrique tableau-valeurs',
  raisonner:'angles-triangle isocele divisibilite conservation-symetrie angles-correspondants alternes-internes mediane boucle',
  calculer:'priorites division-decimale oppose-distance comparer-relatifs calcul-relatifs division-euclidienne comparer-fractions somme-fractions pourcentage moyenne frequence carre-cube expression-puissance substitution reduire perimetre-parallelogramme aire-parallelogramme equation-add equation-mul aire-triangle programme-calcul frequence-experience volume-prisme volume-cylindre',
  communiquer:''
 },
 '4e':{
  chercher:'',
  modeliser:'quatrieme-proportionnelle ratio vitesse masse-volumique probleme-equation comparaison-tarifs contraire deux-epreuves',
  representer:'translation quatrieme-sommet',
  raisonner:'pythagore rectangle logique droite-milieux longueur-milieux rayon-circonscrit angle-cercle programme-inverse condition boucle-variable',
  calculer:'produit-quotient-relatifs priorites-relatifs comparer-fractions somme-fractions encadrer-racine substitution reduction developper factoriser produit-fractions quotient-fractions moyenne-ponderee mediane-etendue equation puissances-base puissances-exposant equation-deux-membres formule volume-pyramide volume-cone',
  communiquer:''
 },
 '3e':{
  chercher:'',
  modeliser:'partage-pgcd evolution ratio contre-evenement deux-tirages',
  representer:'notation-scientifique rotation',
  raisonner:'triangles-egaux triangles-semblables pythagore-cote pythagore-reciproque thales thales-reciproque trigo-longueur trigo-angle homothetie agrandissement condition boucle',
  calculer:'facteurs-premiers double-distributivite factorisation moyenne-ponderee mediane-etendue puissance-negative equation produit-nul equation-carre image antecedent lineaire affine boule',
  communiquer:''
 }
};
const mappings=Object.fromEntries(LEVELS.map(level=>{
 const catalogue=curriculum[level].skills,known=new Set(catalogue.map(s=>s.id)),mapping=new Map();
 if(LYCEE_LEVELS.includes(level)){
  for(const s of catalogue){
   if(!COMPETENCES.some(c=>c.id===s.competence)||mapping.has(s.id))throw Error('Correspondance invalide '+level+' '+s.id);
   mapping.set(s.id,s.competence);
  }
 }else for(const c of COMPETENCES){
  const ids=groupes[level][c.id].split(/\s+/).filter(Boolean);
  for(const id of ids){
   if(!known.has(id)||mapping.has(id))throw Error('Correspondance invalide '+level+' '+id);
   mapping.set(id,c.id);
  }
 }
 if(mapping.size!==known.size)throw Error('Savoir-faire sans correspondance : '+level+' '+catalogue.filter(s=>!mapping.has(s.id)).map(s=>s.id).join(', '));
 return [level,Object.freeze(Object.fromEntries(mapping))];
}));
export const competenceFor=(level,skillId)=>{
 const id=LEVELS.includes(level)&&Object.hasOwn(mappings[level],skillId)?mappings[level][skillId]:null;
 if(!id)throw Error('Savoir-faire inconnu : '+level+' '+skillId);
 return COMPETENCES.find(c=>c.id===id);
};

// Choix pédagogique local, modifiable : aucune équivalence réglementaire entre
// pourcentage de réussite et maîtrise du socle. Au moins 4 réponses valides,
// même si elles sont fausses ; sinon, un niveau serait trop fragile.
export const MIN_VALID_RESPONSES=4;
export const MASTERY=Object.freeze([
 {id:'insuffisante',label:'Maîtrise insuffisante',min:0},
 {id:'fragile',label:'Maîtrise fragile',min:50},
 {id:'satisfaisante',label:'Maîtrise satisfaisante',min:75},
 {id:'tres-bonne',label:'Très bonne maîtrise',min:90}
].map(Object.freeze));
export function mastery(correct,total,valid){
 if(![correct,total,valid].every(Number.isInteger)||correct<0||correct>valid||valid>total||total<0)throw Error('Effectifs de compétence incohérents.');
 if(total===0)return Object.freeze({id:'non-evaluee',label:'Non évaluée'});
 if(valid<MIN_VALID_RESPONSES)return Object.freeze({id:'insuffisamment-observee',label:'À confirmer'});
 // Les questions sans réponse valide restent dans le dénominateur, sans
 // être assimilées à une réponse fausse ; elles sont dénombrées à part.
 return [...MASTERY].reverse().find(m=>correct*100>=m.min*total);
}
function tally(items){
 const correct=items.filter(i=>i.status==='correct').length,wrong=items.filter(i=>i.status==='wrong').length,total=items.length;
 return {correct,wrong,unanswered:total-correct-wrong,total,valid:correct+wrong};
}
/** Bilan indicatif du test remis seulement. Les indices sont calculés sur les
 *  exercices réellement posés, y compris d'éventuelles substitutions. */
export function competenceReport(level,items){
 if(!LEVELS.includes(level)||!Array.isArray(items))throw Error('Bilan invalide.');
 const byCompetence=new Map(COMPETENCES.map(c=>[c.id,[]])),bySkill=new Map();
 for(const item of items){
  const ex=item.exercise;
  if(ex.level!==undefined&&ex.level!==level)throw Error('Niveau incohérent dans le bilan.');
  if(!['correct','wrong','empty','partial','invalid'].includes(item.status))throw Error('Statut de réponse invalide.');
  const c=competenceFor(level,ex.id);
  byCompetence.get(c.id).push(item);
  if(!bySkill.has(ex.id))bySkill.set(ex.id,[]);
  bySkill.get(ex.id).push(item);
 }
 const competences=COMPETENCES.map(c=>{
  const counts=tally(byCompetence.get(c.id));
  return {...c,...counts,mastery:mastery(counts.correct,counts.total,counts.valid)};
 });
 const skills=curriculum[level].skills.filter(s=>bySkill.has(s.id)).map(s=>{
  const rows=bySkill.get(s.id);
  return {...s,competence:competenceFor(level,s.id).id,...tally(rows)};
 });
 return {competences,skills};
}

