/* Document papier exclusivement. Aucune correspondance, réponse, notation ou
   mesure de maîtrise des tests en ligne n'est modifiée. Les profils décrivent
   des traces observables dans une production, pas une maîtrise attestée. */
import {LEVELS,curriculum,generateFor,hasGrade} from './catalogue.mjs';
import {fingerprint} from './moteur-test.mjs';

export const PAPER_COMPETENCES=Object.freeze([
 {id:'chercher',label:'Chercher',description:'Prélever, sélectionner ou organiser les informations utiles ; amorcer une démarche de recherche.'},
 {id:'modeliser',label:'Modéliser',description:'Traduire la situation par des relations mathématiques adaptées, puis interpréter le résultat.'},
 {id:'representer',label:'Représenter',description:'Utiliser ou transformer une représentation, passer d’un registre à un autre.'},
 {id:'raisonner',label:'Raisonner',description:'Mobiliser les hypothèses, une définition ou une propriété et en tirer une conclusion justifiée.'},
 {id:'calculer',label:'Calculer',description:'Mettre en œuvre une technique ou une suite de calculs correcte.'},
].map(Object.freeze));
export const COMMUNICATION=Object.freeze({id:'communiquer',label:'Communiquer',description:'Rendre le raisonnement lisible : vocabulaire et notations adaptés, étapes reliées, conclusion en accord avec la question.'});
// Classement volontairement conservateur : une application directe d'une
// formule déjà fournie est normalement Calculer. Pas de Chercher attribué
// artificiellement à tout exercice ; Communiquer est une observation écrite
// transversale distincte du résultat. Les familles non citées ci-dessous
// proposent des calculs ou applications procédurales, classés Calculer.
const GROUPS={
 '6e':{chercher:'filtre',modeliser:'somme-difference motif proportionnalite echelle probabilite',representer:'rang partage quotient-fraction',raisonner:'milieu type-angle bissectrice mediatrice symetrie triangle-angles triangle-existence boucle'},
 '5e':{chercher:'',modeliser:'temperature prix-unitaire grandeur-formule urne',representer:'coordonnees axes coordonnees-symetrique tableau-valeurs',raisonner:'angles-triangle isocele divisibilite conservation-symetrie angles-correspondants alternes-internes mediane boucle'},
 '4e':{chercher:'mediane-etendue',modeliser:'quatrieme-proportionnelle ratio vitesse probleme-equation comparaison-tarifs contraire deux-epreuves',representer:'translation quatrieme-sommet',raisonner:'pythagore rectangle logique droite-milieux longueur-milieux rayon-circonscrit angle-cercle programme-inverse condition boucle-variable'},
 '3e':{chercher:'mediane-etendue',modeliser:'partage-pgcd evolution ratio contre-evenement deux-tirages',representer:'notation-scientifique rotation',raisonner:'triangles-egaux triangles-semblables pythagore-cote pythagore-reciproque thales thales-reciproque trigo-longueur trigo-angle homothetie agrandissement condition boucle'},
 '2de':{chercher:'10-quartiles 17-croise-marginale 17-croise-conditionnelle',modeliser:'5-taux-global 5-taux-reciproque 20-union 20-conditionnelle',representer:'2-ensemble 2-intersection 3-vect-chasles 12-affine 18-directeur',raisonner:'7-domaine 9-produit-nul 11-inequation 11-encadrement 13-extremum 13-monotonie 14-valeur-solutions 15-colineaire 18-droites-intersection 19-signe-produit 19-signe-quotient'},
 '1re':{chercher:'16-simulation',modeliser:'',representer:'1-quadratique-canonique 1-quadratique-sommet 9-degres-radians 14-normale 14-cercle',raisonner:'5-orthogonal 7-independance 10-optimisation 12-alkashi 13-expo-equation'},
 '1reES':{chercher:'1-croise-marginale 1-croise-conditionnelle',modeliser:'2-seuil-lineaire 6-croissance-geo 6-seuil-geometrique 7-deux-essais 7-au-moins-un 8-taux-moyen 8-demi-vie',representer:'5-mayer',raisonner:'3-independance 4-produit-nul 4-signe-produit'},
 'Tle':{chercher:'7-dichotomie',modeliser:'8-au-moins-un',representer:'5-vecteur-espace',raisonner:'1-suite-fixe 2-limite-suite 2-limite-suite-quotient 4-limite-quotient 4-asymptote 5-coplanaire 6-inflexion 7-tvi 9-ln-equation 12-equation-differentielle 13-intersection-plan 16-concentration 16-taille-echantillon'},
 'TleC':{chercher:'',modeliser:'',representer:'3-regression',raisonner:'1-suite-fixe 2-limite-quotient 4-ln-equation 6-inflexion'},
 'TleE':{chercher:'',modeliser:'',representer:'4-complexe-argument 10-racine-unite',raisonner:'1-congruence-solution 3-bezout 6-fermat 7-racines-cubique 8-moivre'},
};
const mappings={};
for(const l of LEVELS){const ids=new Set(curriculum[l].skills.map(s=>s.id)),m=new Map();for(const [c,values] of Object.entries(GROUPS[l]))for(const id of values.split(/\s+/).filter(Boolean)){if(!ids.has(id)||m.has(id))throw Error('Profil papier invalide '+l+' '+id);m.set(id,c);}for(const id of ids)if(!m.has(id))m.set(id,'calculer');mappings[l]=m;}
const PROFILES={
 chercher:{prompt:'Indique les informations utiles et montre comment tu les sélectionnes ou les organises avant de répondre.',evidence:'Informations sélectionnées ou organisées conformément à la question ; démarche visible.',lines:4},
 modeliser:{prompt:'Écris la relation, le calcul ou le schéma qui traduit la situation. Explique ce que signifie ton résultat dans cette situation.',evidence:'Lien explicite entre les données, le modèle utilisé et la réponse dans le contexte.',lines:4},
 representer:{prompt:'Fais apparaître comment tu obtiens la représentation ou la réponse demandée.',evidence:'Lien entre les représentations ou les données et le résultat ; conventions et notations respectées.',lines:3},
 raisonner:{prompt:'Justifie ta réponse par les étapes du raisonnement, en utilisant une définition, une propriété ou une relation adaptée.',evidence:'Hypothèses utiles identifiées, définition/propriété/relation pertinente, enchaînement logique et conclusion.',lines:5},
 calculer:{prompt:'Fais apparaître le calcul ou les étapes utiles pour obtenir le résultat.',evidence:'Technique pertinente, étapes exactes, résultat sous la forme et avec l’unité demandées.',lines:3},
};
const SPECIFIC={
 '6e:filtre':{prompt:'Recopie les durées qui satisfont le critère, puis donne le nombre de trajets (ou indique qu’aucune ne convient).',evidence:'Sélection exhaustive des durées selon le critère donné, en traitant correctement les valeurs égales au seuil.'},
 '6e:rang':{prompt:'Explique ta réponse en utilisant le rang des chiffres dans le nombre.',evidence:'Repérage du rang demandé et distinction entre le chiffre et la valeur qu’il représente.'},
 '6e:triangle-angles':{evidence:'Propriété de la somme des mesures des angles d’un triangle, calcul du troisième angle, conclusion en degrés.'},
 '6e:triangle-existence':{evidence:'Comparaison des longueurs ou argument de construction ; cas d’égalité exclu pour un triangle non aplati.'},
 '6e:mediatrice':{evidence:'Comparaison de MA et MB, lien avec la propriété caractéristique de la médiatrice, conclusion.'},
 '5e:tableau-valeurs':{prompt:'Présente clairement les deux couples durée-prix et le calcul qui permet de compléter le tableau.',evidence:'Correspondance entre chaque durée et son prix ; tableau ou couples correctement identifiés.'},
 '4e:mediane-etendue':{prompt:'Écris la série ordonnée, identifie la ou les valeurs centrales et les deux extrêmes, puis calcule.',evidence:'Tri qui conserve tous les effectifs, repérage des valeurs centrales et extrêmes.'},
 '3e:mediane-etendue':{prompt:'Écris la série ordonnée, identifie la ou les valeurs centrales et les deux extrêmes, puis calcule.',evidence:'Tri qui conserve tous les effectifs, repérage des valeurs centrales et extrêmes.'},
 '4e:pythagore':{evidence:'Triangle rectangle et hypoténuse identifiés, égalité de Pythagore, calcul et conclusion.'},
 '4e:rectangle':{evidence:'Comparaison de BC² avec AB² + AC², réciproque ou contraposée adaptée, conclusion sur l’angle en A.'},
 '4e:logique':{evidence:'Comparaison de BC² avec AB² + AC², réciproque ou contraposée adaptée, conclusion sur l’angle en A.'},
 '3e:pythagore-reciproque':{evidence:'Comparaison de BC² avec AB² + AC², réciproque ou contraposée adaptée, conclusion sur l’angle en A.'},
 '3e:thales':{evidence:'Alignements, parallélisme, rapports de longueurs homologues et conclusion.'},
 '3e:thales-reciproque':{evidence:'Alignements dans le même ordre, comparaison des rapports, réciproque ou contraposée pertinente.'},
 '2de:10-quartiles':{prompt:'Organise les données, puis indique les rangs utilisés et les deux quartiles.',evidence:'Série ordonnée sans omission, choix des rangs corrects et lecture des valeurs.'},
 'Tle:7-dichotomie':{prompt:'Montre le calcul du milieu et de son image, puis justifie le choix des bornes du nouvel intervalle.',evidence:'Milieu testé, signe de son image, choix d’un intervalle encadrant la racine.'},
 'Tle:7-tvi':{evidence:'Continuité, appartenance ou non de k à l’intervalle image et stricte croissance pour l’unicité.'},
 'Tle:5-coplanaire':{evidence:'Combinaison linéaire recherchée et test de la troisième coordonnée, conclusion.'},
};
const algorithms=new Set(['boucle','condition','boucle-variable','programme-inverse']);
const dataIds=new Set(['17-croise-marginale','17-croise-conditionnelle','1-croise-marginale','1-croise-conditionnelle','16-simulation']);
export function paperProfile(level,id){
 const c=mappings[level]?.get(id);if(!c)throw Error('Savoir-faire inconnu pour le papier : '+level+' '+id);
 let p={...PAPER_COMPETENCES.find(x=>x.id===c),...PROFILES[c]};
 if(c==='raisonner'&&algorithms.has(id))p={...p,prompt:'Explique l’enchaînement des opérations ou les valeurs intermédiaires qui conduisent au résultat.',evidence:'Opérations dans le bon ordre, répétitions ou condition comprises, résultat obtenu par la démarche.'};
 if(c==='chercher'&&dataIds.has(id))p={...p,prompt:'Identifie le groupe ou les observations à retenir, l’effectif de référence et le nombre de cas concernés, puis calcule.',evidence:'Données utiles et population de référence correctement sélectionnées ; traitement cohérent.'};
 return {...p,...SPECIFIC[level+':'+id]};
}
export function paperPool(level,ids,competences=[]){
 if(!LEVELS.includes(level)||!Array.isArray(ids)||new Set(ids).size!==ids.length||!Array.isArray(competences)||new Set(competences).size!==competences.length||competences.some(c=>!PAPER_COMPETENCES.some(x=>x.id===c)))throw Error('Sélection de compétences invalide.');
 const skills=ids.map(id=>curriculum[level].skills.find(s=>s.id===id));if(skills.some(s=>!s))throw Error('Savoir-faire inconnu.');
 return skills.filter(s=>!competences.length||competences.includes(paperProfile(level,s.id).id));
}
const shuffle=(list,random)=>{const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
export function composePaper({level,skillIds,competences=[],communication=false,size=10,difficulty='mixte',variants=1,kind='fiche',space='sheet'}={},random=Math.random){
 if(![5,10,15,20].includes(size)||!['mixte',0,1,2].includes(difficulty)||![1,2].includes(variants)||!['fiche','evaluation'].includes(kind)||!['sheet','copy'].includes(space)||typeof communication!=='boolean')throw Error('Choix de document invalide.');
 const pool=paperPool(level,skillIds,competences);if(!skillIds.length)throw Error('Sélectionne au moins un savoir-faire.');
 if(competences.length>size)throw Error('Il faut au moins un exercice par compétence ciblée. Augmente le nombre d’exercices.');
 for(const c of competences)if(!pool.some(s=>paperProfile(level,s.id).id===c))throw Error('Aucun savoir-faire sélectionné ne permet de cibler « '+PAPER_COMPETENCES.find(x=>x.id===c).label+' ». Modifie les choix.');
 if(!pool.length)throw Error('Aucun savoir-faire ne correspond à ces choix.');
 const plan=[],used=new Set();
 const add=s=>{plan.push({skill:s,difficulty:difficulty==='mixte'?plan.length%3:difficulty});used.add(s.id);};
 // Une première tâche par compétence explicitement ciblée, puis diversité des
 // savoir-faire : aucune promesse d'équilibre si les choix ne le permettent pas.
 for(const c of shuffle(competences,random))add(shuffle(pool.filter(s=>paperProfile(level,s.id).id===c),random)[0]);
 for(const s of shuffle(pool.filter(s=>!used.has(s.id)),random)){if(plan.length===size)break;add(s);}
 while(plan.length<size)for(const s of shuffle(pool,random)){if(plan.length===size)break;add(s);}
 const seen=new Set(),subjects=[];
 for(let i=0;i<variants;i++)subjects.push({name:i===0?'A':'B',exercises:plan.map(p=>{for(let k=0;k<120;k++){const e=generateFor(level,p.skill.id,p.difficulty,random),key=fingerprint(e);if(!seen.has(key)){seen.add(key);return e;}}throw Error('Impossible de tirer suffisamment de questions différentes. Réduis le nombre d’exercices, élargis les savoir-faire ou choisis une seule version.');})});
 return {level,kind,size,variants,plan,subjects,competences:[...competences],communication,space};
}
export function paperQuestion(level,ex){
 let q=ex.question;
 if(level==='4e'&&ex.id==='logique')q=q.replace('Choisis la propriété et la conclusion adaptées.','Indique si le triangle est rectangle en A et nomme la propriété qui permet de conclure.');
 if(level==='2de'&&ex.id==='2-ensemble')q=q.replace('parmi ceux proposés','parmi ℕ, ℤ, 𝔻 et ℚ');
 if(level==='2de'&&ex.id==='11-inequation')q=q.replace('Choisis l’ensemble des solutions.','Donne l’ensemble des solutions sous forme d’intervalle.');
 return q;
}
// Compléments paper-only : expliciter des propriétés qui, dans les exercices
// courts du moteur, restent parfois implicites. Les réponses et valeurs ne
// sont ni recalculées ni altérées ici.
const RULES={
 '6e:milieu':'Le milieu d’un segment le partage en deux segments de même longueur.',
 '6e:mediatrice':'Un point appartient à la médiatrice d’un segment si et seulement s’il est à égale distance de ses extrémités.',
 '6e:symetrie':'La symétrie axiale conserve les longueurs.',
 '6e:triangle-angles':'Dans un triangle, la somme des mesures des trois angles est égale à 180°.',
 '5e:isocele':'Dans un triangle isocèle, les angles à la base ont la même mesure. La somme des mesures des angles d’un triangle vaut 180°.',
 '5e:divisibilite':'Un entier est divisible par un entier naturel non nul lorsque le reste de sa division euclidienne par cet entier est nul.',
 '5e:conservation-symetrie':'La symétrie centrale conserve les longueurs et les mesures des angles.',
 '5e:mediane':'La médiane issue d’un sommet d’un triangle passe par le milieu du côté opposé.',
 '4e:angle-cercle':'La somme des mesures des angles d’un triangle est égale à 180°.',
 '3e:triangles-egaux':'Les côtés homologues de triangles égaux ont des longueurs égales.',
 '3e:homothetie':'Une homothétie de rapport k multiplie les longueurs par la valeur absolue de k.',
 '3e:agrandissement':'Un agrandissement de rapport k multiplie les aires par k².',
 '2de:7-domaine':'Un quotient n’est défini que lorsque son dénominateur est non nul.',
 '2de:9-produit-nul':'Un produit de facteurs réels est nul si et seulement si au moins l’un de ses facteurs est nul.',
 '1reES:4-produit-nul':'Un produit de facteurs réels est nul si et seulement si au moins l’un de ses facteurs est nul.',
 '2de:15-colineaire':'Dans le plan, deux vecteurs sont colinéaires si et seulement si leur déterminant est nul.',
 '2de:18-droites-intersection':'Un point d’intersection vérifie les équations des deux droites.',
 '1re:5-orthogonal':'Deux vecteurs sont orthogonaux si et seulement si leur produit scalaire est nul.',
 '1re:7-independance':'Les événements A et B sont indépendants si et seulement si [[P(A ∩ B) = P(A) × P(B)]].',
 '1reES:3-independance':'Les événements A et B sont indépendants si et seulement si [[P(A ∩ B) = P(A) × P(B)]].',
 '1re:12-alkashi':'On applique la formule d’Al-Kashi dans le triangle ABC.',
 '1re:13-expo-equation':'La fonction exponentielle est strictement croissante sur ℝ, donc injective.',
 'Tle:9-ln-equation':'La fonction logarithme népérien est strictement croissante sur ]0 ; +∞[, donc injective.',
 'TleC:4-ln-equation':'La fonction logarithme népérien est strictement croissante sur ]0 ; +∞[, donc injective.',
 'Tle:16-concentration':'On applique l’inégalité de Bienaymé-Tchebychev.',
 'Tle:16-taille-echantillon':'On utilise le majorant donné par l’inégalité de Bienaymé-Tchebychev pour la moyenne d’échantillon.',
};
const angleRules={Aigu:'Un angle aigu a une mesure strictement comprise entre 0° et 90°.',Droit:'Un angle droit mesure 90°.',Obtus:'Un angle obtus a une mesure strictement comprise entre 90° et 180°.',Plat:'Un angle plat mesure 180°.',Nul:'Un angle nul mesure 0°.',Plein:'Un angle plein mesure 360°.'};
export function paperSteps(level,ex){const rule=level==='6e'&&ex.id==='type-angle'?angleRules[ex.answer.expected]:RULES[level+':'+ex.id];return rule?[rule,...ex.steps]:[...ex.steps];}
export function paperTopics(paper,subject){const groups=PAPER_COMPETENCES.map(c=>({...c,items:subject.exercises.flatMap((ex,i)=>paperProfile(paper.level,ex.id).id===c.id?[{number:i+1,ex,profile:paperProfile(paper.level,ex.id)}]:[])})).filter(c=>c.items.length);return paper.communication?[...groups,{...COMMUNICATION,items:subject.exercises.map((ex,i)=>({number:i+1,ex,profile:{evidence:COMMUNICATION.description}}))}]:groups;}
// Barème /20 : répartition uniforme, conversion exacte si 15 questions.
export function paperScale(paper){const graded=paper.kind==='evaluation'&&hasGrade(paper.level);const unit=graded&&20%paper.size===0?20/paper.size:1;return {graded,unit,total:unit*paper.size,on20:graded&&unit*paper.size!==20};}
export const MASTERY_GUIDE=Object.freeze([
 ['MI','Maîtrise insuffisante','Les éléments attendus ne sont pas mobilisés ou ne permettent pas d’engager une démarche pertinente.'],
 ['MF','Maîtrise fragile','Des éléments pertinents apparaissent, mais la démarche reste incomplète ou comporte des erreurs importantes.'],
 ['MS','Maîtrise satisfaisante','Les éléments essentiels sont mobilisés et la démarche est globalement correcte.'],
 ['TBM','Très bonne maîtrise','Les éléments attendus sont mobilisés avec rigueur et cohérence ; la démarche et la conclusion sont adaptées à la tâche proposée.'],
 ['NE','Non évaluée','Pas de preuve suffisante (absence de trace, tâche non réalisée ou observation trop limitée).'],
]);
