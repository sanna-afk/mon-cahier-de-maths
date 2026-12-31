/* Indicateurs des six compétences mathématiques (collège et lycée).
   Le résultat d'un exercice fermé n'atteste pas à lui seul une démarche.
   Un seul indicateur principal par savoir-faire : pas de double comptage.
   Chercher = ici, sélectionner des données selon un critère ;
   Communiquer = non observable dans une saisie de résultat seul.
   Les correspondances sont explicites, par niveau et identifiant, et auditées. */
import {LEVELS,LYCEE_LEVELS,hasGrade,curriculum} from './catalogue.mjs';

export const COMPETENCES=Object.freeze([
 {id:'chercher',label:'Chercher',description:'Repérer et sélectionner les informations utiles.'},
 {id:'modeliser',label:'Modéliser',description:'Traduire une situation en une relation mathématique.'},
 {id:'representer',label:'Représenter',description:'Utiliser ou passer d’une représentation à une autre.'},
 {id:'raisonner',label:'Raisonner',description:'Appliquer une propriété, choisir une conclusion ou suivre une démarche logique.'},
 {id:'calculer',label:'Calculer',description:'Obtenir un résultat numérique ou algébrique.'},
 {id:'communiquer',label:'Communiquer',description:'Expliquer une démarche, justifier et rédiger.'},
 {id:'cours',label:'Je connais mon cours',description:'Définitions et propriétés du cours. Ce n’est pas une compétence : ce résultat est à part.'}
].map(Object.freeze));

// « cours » n'est pas une compétence : comme dans « Je fais le point », les
// questions de connaissance sont comptées à part (« Je connais mon cours »).
// Raisonner et Communiquer ne sont jamais évaluées ici : une réponse finale
// ne montre ni le raisonnement, ni la rédaction.
const groupes={
 '6e':{
  chercher:'filtre',
  modeliser:'somme-difference motif proportionnalite echelle boucle',
  representer:'rang partage quotient-fraction',
  raisonner:'',
  calculer:'comparer arrondir milieu somme difference effectif produit puissance-dix bissectrice perimetre longueur-conversion division-euclidienne division-decimale duree horaire somme-fractions fraction-nombre pourcentage aire aire-conversion triangle-angles probabilite frequence volume contenance',
  communiquer:'',
  cours:'cercle type-angle mediatrice symetrie triangle-existence'
 },
 '5e':{
  chercher:'frequence',
  modeliser:'temperature multiple-commun prix-unitaire distance-vitesse valeur-manquante probleme-equation grandeur-formule programme-calcul boucle prevoir',
  representer:'lire-abscisse lire-coordonnees sommet-rectangle coordonnees-symetrique tableau-valeurs egalite-fractions',
  raisonner:'',
  calculer:'priorites division-decimale comparer-relatifs encadrer-relatif angles-triangle isocele somme-relatifs difference-relatifs suite-relatifs divisibilite diviseur comparer-fractions somme-fractions pourcentage moyenne carre-cube retrouver-carre expression-puissance substitution tester-egalite developper reduire angles-supplementaires perimetre-parallelogramme angles-parallelogramme aire-parallelogramme equation-une-etape equation-deux-etapes aire-triangle polygone-regulier probabilite frequence-experience volume-prisme volume-contenance aire-disque volume-cylindre',
  communiquer:'',
  cours:'oppose-distance axes symetrique-longueur conservation-symetrie angles-paralleles droites-paralleles mediane cercle-circonscrit'
 },
 '4e':{
  chercher:'contre-exemple',
  modeliser:'phrase-calcul traduire-programme formule-motif quatrieme-proportionnelle ratio-part-connue probleme-fractions formule-tableur probleme-equation mettre-en-equation formule-prix variables condition boucle-variable',
  representer:'abscisse-fraction translation-image graphique-vitesse diagramme-barres lire-graphique reconnaitre-solide',
  raisonner:'',
  calculer:'somme-relatifs produit-relatifs signe-produit carre-cube-relatif quotient-relatifs priorites-relatifs simplifier comparer-fractions somme-fractions fraction-nombre racine-carree encadrer-racine hypotenuse cote-angle-droit substitution tester-egalite reduire reduire-produit angles-parallelogramme coefficient evolution pourcentage-mental ratio-partage ratios-egaux developper factoriser developper-reduire calcul-astucieux rectangle-ou-non produit-fractions quotient-fractions priorites-fractions vitesse distance-duree conversion-vitesse debit grandeur-quotient moyenne-ponderee mediane-etendue solution-equation equation-simple equation-deux-etapes puissance-calcul puissance-dix produit-puissances priorites-puissances equation-deux-membres programme-appliquer programme-remonter probabilite evenements deux-epreuves frequence volume-pyramide volume-cone',
  communiquer:'',
  cours:'translation-conserve diagonales-parallelogramme reciproque-contraposee oppose-inverse milieux-longueur milieu-parallele milieux-droites rayon-circonscrit mediane-rectangle point-cercle compter-pyramide'
 }
};
const mappings=Object.fromEntries(LEVELS.filter(l=>!hasGrade(l)).map(level=>{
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
 if(hasGrade(level))return null; // en 3e, le test est noté sur 20, sans bilan par compétences
 const id=LEVELS.includes(level)&&Object.hasOwn(mappings[level],skillId)?mappings[level][skillId]:null;
 if(!id)throw Error('Savoir-faire inconnu : '+level+' '+skillId);
 return COMPETENCES.find(c=>c.id===id);
};

// Choix pédagogique local, modifiable : aucune équivalence réglementaire entre
// pourcentage de réussite et maîtrise du socle. Au moins 5 réponses valides,
// même si elles sont fausses ; sinon, un niveau serait trop fragile.
export const MIN_VALID_RESPONSES=5;
// Mêmes seuils et mêmes mots que « Mon auto-évaluation par compétences ».
export const MASTERY=Object.freeze([
 {id:'insuffisante',label:'À retravailler',min:0},
 {id:'fragile',label:'À renforcer',min:40},
 {id:'satisfaisante',label:'Plutôt à l’aise',min:70},
 {id:'tres-bonne',label:'Très à l’aise',min:90}
].map(Object.freeze));
export function mastery(correct,total,valid){
 if(![correct,total,valid].every(Number.isInteger)||correct<0||correct>valid||valid>total||total<0)throw Error('Effectifs de compétence incohérents.');
 if(total===0)return Object.freeze({id:'non-evaluee',label:'Non évaluée'});
 if(valid<MIN_VALID_RESPONSES)return Object.freeze({id:'insuffisamment-observee',label:'Pas encore assez de réponses'});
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
  if(c)byCompetence.get(c.id).push(item);
  if(!bySkill.has(ex.id))bySkill.set(ex.id,[]);
  bySkill.get(ex.id).push(item);
 }
 const competences=hasGrade(level)?[]:COMPETENCES.map(c=>{
  const counts=tally(byCompetence.get(c.id));
  return {...c,...counts,mastery:mastery(counts.correct,counts.total,counts.valid)};
 });
 const skills=curriculum[level].skills.filter(s=>bySkill.has(s.id)).map(s=>{
  const rows=bySkill.get(s.id);
  return {...s,competence:competenceFor(level,s.id)?.id,...tally(rows)};
 });
 return {competences,skills};
}

// Bilan cumulé : les 10 dernières réponses de chaque savoir-faire, tous tests
// confondus. Une réponse juste vaut 1, une fausse 0 ; sans réponse : ignorée.
export const MEMOIRE=10;
export function ajouter(hist,items){
 const h={...hist};
 for(const i of items)if(i.status==='correct'||i.status==='wrong')h[i.exercise.id]=((h[i.exercise.id]??'')+(i.status==='correct'?'1':'0')).slice(-MEMOIRE);
 return h;
}
export function bilanCumule(level,hist){
 const par=new Map(COMPETENCES.map(c=>[c.id,'']));
 for(const s of curriculum[level].skills){const v=hist?.[s.id];if(typeof v==='string'&&/^[01]{1,10}$/.test(v)){const c=competenceFor(level,s.id).id;par.set(c,par.get(c)+v);}}
 return COMPETENCES.map(c=>{const v=par.get(c.id),total=v.length,correct=v.split('1').length-1;return {...c,total,correct,mastery:mastery(correct,total,total)};});
}
