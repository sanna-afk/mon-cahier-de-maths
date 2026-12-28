/* Catalogue des six parcours du lycée présents dans le cahier. Deux
   savoir-faire représentatifs par chapitre, pas une couverture exhaustive. */
import {CHAPTERS_L} from './chapitres-lycee.mjs';
import {T} from './lycee-templates.mjs';
import {rng} from './moteur.mjs';
export const LYCEE_LEVELS=Object.freeze(['2de','1re','1reES','Tle','TleC','TleE']);
const rows={
 '2de':[
  ['multiple-dessous','fraction-reduite'],['ensemble','intersection'],['vect-somme','vect-chasles'],['puissances','racine'],
  ['taux-global','taux-reciproque'],['identite','difference-carres'],['image-poly','domaine'],['distance','milieu'],
  ['equation-lineaire','produit-nul'],['quartiles','ecart-type'],['inequation','encadrement'],['affine','affine-zero'],
  ['extremum','monotonie'],['valeur-distance','valeur-solutions'],['determinant','colineaire'],['reference','reference-racine'],
  ['croise-marginale','croise-conditionnelle'],['directeur','droites-intersection'],['signe-produit','signe-quotient'],['union','conditionnelle']
 ],
 '1re':[
  ['quadratique-canonique','quadratique-sommet'],['suite-explicite','suite-recurrence'],['discriminant','racines-second-degre'],
  ['taux-accroissement','tangente'],['scalaire','orthogonal'],['arithmetique','geometrique'],['totale','independance'],
  ['derivee-poly','derivee-produit'],['degres-radians','trigo-exacte'],['derivee-signe','optimisation'],['esperance','variance'],
  ['alkashi','angle-scalaire'],['expo-regles','expo-equation'],['normale','cercle'],['expo-derivee','expo-modele'],['echantillon','simulation']
 ],
 '1reES':[
  ['croise-marginale','croise-conditionnelle'],['arithmetique','seuil-lineaire'],['conditionnelle','independance'],
  ['produit-nul','signe-produit'],['mayer','ajustement'],['croissance-geo','seuil-geometrique'],['deux-essais','au-moins-un'],
  ['taux-moyen','demi-vie']
 ],
 'Tle':[
  ['somme-lineaire','suite-fixe'],['limite-suite','limite-suite-quotient'],['combinaison','arrangement'],
  ['limite-quotient','asymptote'],['vecteur-espace','coplanaire'],['derivee-composee','inflexion'],['tvi','dichotomie'],
  ['binomiale','au-moins-un'],['ln-regles','ln-equation'],['scalaire-espace','distance-plan'],['periode-trigo','derivee-trigo'],
  ['primitive-poly','equation-differentielle'],['parametrique','intersection-plan'],['integrale','valeur-moyenne'],
  ['esperance-somme','variance-somme'],['concentration','taille-echantillon']
 ],
 'TleC':[
  ['somme-geo','suite-fixe'],['limite-quotient','derivee-composee'],['regression','ajustement'],['ln-equation','ln-derivee'],
  ['totale','bayes'],['convexite','inflexion'],['binomiale','uniforme-discrete'],['primitive-poly','euler'],
  ['loi-geo','loi-geo-moyenne'],['integrale','valeur-moyenne'],['uniforme-continue','loi-expo']
 ],
 'TleE':[
  ['congruence','congruence-solution'],['complexe-produit','complexe-inverse'],['pgcd','bezout'],['complexe-module','complexe-argument'],
  ['matrice-produit','matrice-inverse'],['facteurs-premiers','fermat'],['racines-complexes','racines-cubique'],['puissance-i','moivre'],
  ['graphe','markov'],['complexe-distance','racine-unite']
 ]
};
const records=Object.fromEntries(LYCEE_LEVELS.map(level=>{
 if(rows[level].length!==CHAPTERS_L[level].length)throw Error('Chapitres incohérents : '+level);
 return [level,Object.freeze(rows[level].flatMap((ids,i)=>ids.map(id=>{
  if(!T[id])throw Error('Modèle absent '+id);
  return Object.freeze({id:(i+1)+'-'+id,chapter:i+1,label:T[id].label,level,competence:T[id].competence,family:id});
 })))];
}));
export const SKILLS_L=Object.freeze(records);
export function generateL(level,id,difficulty=1,random=Math.random){
 const skill=records[level]?.find(s=>s.id===id);
 if(!skill||!Number.isInteger(difficulty)||difficulty<0||difficulty>2)throw Error('Savoir-faire ou difficulté invalide.');
 return {...T[skill.family].draw(rng(random),difficulty,level),id:skill.id,chapter:skill.chapter,label:skill.label,level,difficulty,meta:{family:skill.family}};
}
export {CHAPTERS_L};
