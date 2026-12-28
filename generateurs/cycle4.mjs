/* Deux à trois savoir-faire par chapitre du cycle 4, selon la progression du site.
   5e/4e : programme du BO 5 mars 2026 ; 3e 2027–2028 : attendus 2020. */
import {CHAPTERS_C4} from './chapitres-cycle4.mjs';
import {T} from './cycle4-templates.mjs';
import {rng} from './moteur.mjs';
// [id, libellé, famille, variante]. Les numéros suivent exactement le site.
const rows={
 '5e':[
  [['priorites','Respecter les priorités opératoires','priorite'],['division-decimale','Diviser par un nombre décimal','division-decimale']],
  [['oppose-distance','Trouver l’opposé et la distance à zéro','oppose'],['comparer-relatifs','Comparer des nombres relatifs','compare-relatifs']],
  [['coordonnees','Déterminer les coordonnées après un déplacement','deplacement'],['axes','Reconnaître un point situé sur un axe','axe']],
  [['angles-triangle','Calculer la mesure d’un angle d’un triangle','triangle-angle'],['isocele','Calculer la mesure d’un angle d’un triangle isocèle','triangle-angle','iso']],
  [['calcul-relatifs','Additionner et soustraire des relatifs','relatifs-somme'],['temperature','Résoudre un problème de température','temperature']],
  [['divisibilite','Reconnaître un multiple','divisibilite'],['division-euclidienne','Déterminer le quotient et le reste d’une division euclidienne','euclide']],
  [['coordonnees-symetrique','Trouver les coordonnées d’un symétrique','symetrie-centre'],['conservation-symetrie','Utiliser les propriétés de la symétrie centrale','symetrie-longueur']],
  [['comparer-fractions','Comparer deux fractions','fraction-comparer'],['somme-fractions','Additionner et soustraire des fractions','fraction-somme','mix']],
  [['prix-unitaire','Passer par l’unité en proportionnalité','prix'],['pourcentage','Calculer un pourcentage','pourcentage']],
  [['moyenne','Calculer une moyenne simple','moyenne'],['frequence','Exprimer une fréquence en pourcentage','frequence']],
  [['carre-cube','Calculer un carré ou un cube','carre-cube'],['expression-puissance','Calculer une expression avec un carré ou un cube','puissance-expression']],
  [['substitution','Calculer la valeur d’une expression littérale','substitution'],['reduire','Réduire une expression littérale','reduction']],
  [['angles-correspondants','Utiliser les angles correspondants','angles-paralleles'],['alternes-internes','Déduire le parallélisme d’angles alternes-internes','angles-paralleles','converse']],
  [['perimetre-parallelogramme','Calculer le périmètre d’un parallélogramme','parallelogramme'],['aire-parallelogramme','Calculer l’aire d’un parallélogramme','parallelogramme','aire']],
  [['equation-add','Résoudre x + b = c','equation','add'],['equation-mul','Résoudre ax = c','equation','mul']],
  [['aire-triangle','Calculer l’aire d’un triangle','triangle-aire'],['mediane','Utiliser une médiane','mediane']],
  [['grandeur-formule','Calculer une grandeur à partir d’une formule','grandeur'],['tableau-valeurs','Compléter un tableau de valeurs','tableau-grandeur']],
  [['programme-calcul','Exécuter un programme de calcul','programme','formula-positive'],['boucle','Exécuter une boucle de déplacement','boucle-mouvement']],
  [['urne','Calculer une probabilité simple','probabilite-urne'],['frequence-experience','Calculer une fréquence expérimentale','probabilite-frequence']],
  [['volume-prisme','Calculer le volume d’un prisme droit','prisme','triangle'],['volume-cylindre','Calculer le volume exact d’un cylindre','volume-pi','cylindre']]
 ],
 '4e':[
  [['produit-quotient-relatifs','Multiplier ou diviser des nombres relatifs','relatifs-produit','mix'],['priorites-relatifs','Calculer avec des relatifs et des priorités','relatifs-priorites']],
  [['comparer-fractions','Comparer deux fractions','fraction-comparer'],['somme-fractions','Additionner et soustraire des fractions','fraction-somme','mix-signe']],
  [['encadrer-racine','Encadrer une racine carrée','racine'],['pythagore','Calculer une hypoténuse avec Pythagore','pythagore']],
  [['substitution','Substituer un nombre relatif dans une expression','substitution','signe'],['reduction','Réduire une expression avec des relatifs','reduction','signe']],
  [['translation','Déterminer l’image d’un point par une translation','translation'],['quatrieme-sommet','Déterminer le quatrième sommet d’un parallélogramme','parallelogramme-coord']],
  [['quatrieme-proportionnelle','Calculer une quatrième proportionnelle','prix'],['ratio','Partager selon un ratio','ratio']],
  [['developper','Développer par distributivité simple','developper','signe'],['factoriser','Factoriser par un facteur commun donné','factoriser']],
  [['rectangle','Vérifier si un triangle est rectangle en un sommet donné','pythagore-verifier'],['logique','Utiliser la réciproque ou la contraposée','pythagore-verifier','logique']],
  [['produit-fractions','Multiplier des nombres rationnels','fraction-produit'],['quotient-fractions','Diviser des nombres rationnels','fraction-produit','division']],
  [['vitesse','Calculer une vitesse moyenne','grandeur-quotient','vitesse'],['masse-volumique','Calculer une masse volumique','grandeur-quotient','masse']],
  [['moyenne-ponderee','Calculer une moyenne pondérée','moyenne','ponderee'],['mediane-etendue','Calculer médiane et étendue','mediane-etendue']],
  [['equation','Résoudre ax + b = c','equation','affine'],['probleme-equation','Résoudre un problème à l’aide d’une équation','equation-probleme']],
  [['droite-milieux','Utiliser la parallèle passant par un milieu','milieux'],['longueur-milieux','Calculer le troisième côté grâce aux milieux','milieux','inverse']],
  [['puissances-base','Multiplier des puissances de même base','puissance-produit'],['puissances-exposant','Multiplier des puissances de même exposant','puissance-produit','meme-exposant']],
  [['rayon-circonscrit','Calculer le rayon du cercle circonscrit','cercle-rectangle','rayon'],['angle-cercle','Utiliser le triangle inscrit dans un demi-cercle','cercle-rectangle']],
  [['equation-deux-membres','Résoudre ax + b = cx + d','equation-deux-membres'],['comparaison-tarifs','Résoudre un problème de comparaison de deux tarifs','equation-deux-membres','probleme']],
  [['formule','Calculer le résultat d’un programme de calcul','programme','formula'],['programme-inverse','Retrouver le nombre de départ','programme-inverse']],
  [['condition','Exécuter une instruction conditionnelle','programme','condition'],['boucle-variable','Suivre une variable dans une boucle','programme','loop-mul']],
  [['contraire','Calculer la probabilité d’un événement contraire','probabilite-urne','contraire'],['deux-epreuves','Calculer une probabilité à deux tirages avec remise','probabilite-deux']],
  [['volume-pyramide','Calculer le volume d’une pyramide','prisme','pyramide'],['volume-cone','Calculer le volume exact d’un cône','volume-pi','cone']]
 ],
 '3e':[
  [['partage-pgcd','Résoudre un partage à l’aide du plus grand diviseur commun','arithmetique-pgcd'],['facteurs-premiers','Décomposer en facteurs premiers','facteurs-premiers']],
  [['evolution','Appliquer une augmentation ou une réduction en pourcentage','pourcentage','evolution'],['ratio','Partager suivant un ratio','ratio']],
  [['triangles-egaux','Utiliser des triangles égaux','triangles-semblables','egaux'],['triangles-semblables','Calculer une longueur à l’aide de triangles semblables','triangles-semblables']],
  [['double-distributivite','Développer par double distributivité','double-distributivite'],['factorisation','Factoriser par un facteur commun donné','factoriser']],
  [['pythagore-cote','Calculer un côté de l’angle droit','pythagore','cote'],['pythagore-reciproque','Vérifier si un triangle est rectangle en un sommet donné','pythagore-verifier']],
  [['moyenne-ponderee','Calculer une moyenne pondérée','moyenne','ponderee'],['mediane-etendue','Calculer médiane et étendue','mediane-etendue']],
  [['puissance-negative','Calculer une puissance d’exposant négatif','puissance-negative'],['notation-scientifique','Écrire un nombre en notation scientifique','notation-scientifique']],
  [['equation','Résoudre une équation du premier degré','equation-deux-membres'],['produit-nul','Résoudre une équation produit nul','produit-nul'],['equation-carre','Résoudre x² = a','equation-carre']],
  [['image','Calculer une image','fonction'],['antecedent','Calculer un antécédent','fonction','antecedent']],
  [['thales','Calculer une longueur avec Thalès','thales'],['thales-reciproque','Utiliser la réciproque et la contraposée de Thalès','thales','reciproque']],
  [['trigo-longueur','Calculer une longueur par trigonométrie','trigonometrie'],['trigo-angle','Calculer la mesure d’un angle par trigonométrie','trigonometrie','angle']],
  [['lineaire','Calculer une image par une fonction linéaire','fonction','lineaire'],['affine','Déterminer les coefficients d’une fonction affine','fonction-affine']],
  [['homothetie','Calculer une longueur après une homothétie','homothetie'],['rotation','Déterminer les coordonnées après une rotation','rotation']],
  [['contre-evenement','Calculer la probabilité du contraire','probabilite-urne','contraire'],['deux-tirages','Calculer une probabilité à deux épreuves','probabilite-deux']],
  [['boule','Calculer le volume exact d’une boule','volume-pi','sphere'],['agrandissement','Agrandir une aire ou un volume','agrandissement']],
  [['condition','Prévoir la sortie d’un algorithme avec condition','programme','condition'],['boucle','Prévoir le résultat d’une boucle','programme','loop-mul']]
 ]
};
// Ids propres à chaque niveau, sans conséquence sur les anciens liens de 6e.
const records=Object.fromEntries(Object.entries(rows).map(([level,chapters])=>[level,chapters.flatMap((skills,index)=>skills.map(([id,label,family,mode])=>({id,chapter:index+1,label,family,mode,level})))]));
export const SKILLS_C4=Object.freeze(Object.fromEntries(Object.entries(records).map(([level,list])=>[level,Object.freeze(list.map(({id,chapter,label,level})=>Object.freeze({id,chapter,label,level}))) ])));
export function generateC4(level,id,difficulty=1,random=Math.random){
 const info=records[level]?.find(x=>x.id===id);
 if(!info||!Number.isInteger(difficulty)||difficulty<0||difficulty>2)throw Error('Savoir-faire ou difficulté invalide');
 const make=T[info.family];if(!make)throw Error('Modèle absent : '+info.family);
 return {...make(rng(random),difficulty,info.mode),id:info.id,chapter:info.chapter,label:info.label,level,difficulty};
}
export {CHAPTERS_C4};
