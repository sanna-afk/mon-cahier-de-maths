/* Navigation et repères familiaux : aucun changement aux exercices, aux
   tests, aux règles de notation ou à l'enregistrement existant. */
import {LEVELS,curriculum,levelLabel} from './catalogue.mjs';
import {recommendations,dailyResult,localDay} from './parcours-moteur.mjs';
export const OFFICIAL=Object.freeze({
 cycle3:'https://eduscol.education.gouv.fr/5712/ressources-d-accompagnement-du-programme-de-mathematiques-au-cycle-3',
 cycle4:'https://eduscol.education.gouv.fr/5736/ressources-d-accompagnement-du-programme-de-mathematiques-au-cycle-4',
 lycee:'https://eduscol.education.gouv.fr/5817/programmes-et-ressources-en-mathematiques-voie-gt',
 competences:'https://eduscol.education.gouv.fr/6858/accompagner-les-eleves-en-mathematiques-4e-3e-et-2de',
});
// Choix de repères représentatifs dans la progression du cahier, non une liste
// exhaustive des attendus officiels de fin d'année. Ne pas imposer cet ordre.
const raw={
 '6e':{chapters:[1,3,5,6,9,13,15,16],intro:'Consolider les nombres et le sens des opérations, raisonner à partir de figures et résoudre des problèmes.',tip:'Pour une fraction, demandez à votre enfant de dessiner ou de partager une bande en parts égales, puis de montrer la quantité représentée. Pour un problème, faites-lui expliquer le sens de chaque opération.'},
 '5e':{chapters:[1,2,5,8,9,12,15,16],intro:'Étendre le calcul aux nombres relatifs, passer progressivement des nombres aux lettres et justifier des résultats de géométrie.',tip:'Dans un calcul avec des nombres négatifs, demandez de représenter les déplacements sur une droite graduée avant de vérifier. En calcul littéral, faire lire chaque terme et expliquer le rôle de la lettre.'},
 '4e':{chapters:[1,2,3,6,7,9,14,16],intro:'Gagner en aisance avec les fractions, les puissances, les équations et les propriétés géométriques.',tip:'Pour une équation, votre enfant peut vérifier sa solution en la remplaçant dans l’égalité de départ. En géométrie, demandez quelles données permettent d’utiliser la propriété choisie.'},
 '3e':{chapters:[1,2,4,5,8,10,11,12],intro:'Réinvestir les bases du collège, relier calcul, fonctions et géométrie, et prendre l’habitude de rédiger les démarches.',tip:'Proposez de relire l’énoncé d’un problème et de repérer les données et le résultat demandé. Après la correction, faire refaire un exercice semblable sans regarder la solution.'},
 '2de':{chapters:[2,4,5,6,7,9,11,12,13],intro:'Renforcer le calcul algébrique, les fonctions et la lecture de représentations, en reliant les notions aux problèmes.',tip:'Demandez à votre enfant de dire ce que représente une variable et de relier une expression, un tableau et une courbe. Pour une équation, encouragez la vérification des solutions.'},
 '1re':{chapters:[1,2,3,4,6,7,8,10,13],intro:'Maîtriser les outils du second degré, des suites, des fonctions et des probabilités, avec des raisonnements structurés.',tip:'Même sans connaître la dérivation, vous pouvez demander à votre enfant de présenter les hypothèses, les étapes et la conclusion. Une lecture de courbe peut servir à vérifier si un résultat est cohérent.'},
 '1reES':{chapters:[1,2,3,4,5,6,7,8],intro:'Travailler les données, évolutions, probabilités et modèles numériques ou fonctionnels.',tip:'Dans un exercice de pourcentages, demandez de quel ensemble ou de quelle valeur de départ il s’agit. Faites expliquer le sens concret du résultat, et pas seulement le nombre obtenu.'},
 'Tle':{chapters:[1,2,4,6,7,8,9,12,14],intro:'Consolider l’analyse, les probabilités et les raisonnements de spécialité en vue des études supérieures.',tip:'Demandez à votre enfant de présenter sa méthode et de vérifier les hypothèses d’un théorème. Entraînez-vous à partir d’un sujet complet quand les chapitres ont été étudiés, sans négliger les exercices courts.'},
 'TleC':{chapters:[1,2,3,4,5,7,8,10],intro:'Approfondir les modèles, les fonctions et les probabilités dans le cadre de l’option mathématiques complémentaires.',tip:'Pour un problème contextualisé, faites expliquer ce que le modèle prévoit et quelles sont les limites du résultat. Privilégiez la compréhension des grandeurs et des unités.'},
 'TleE':{chapters:[1,2,3,4,5,6,7,9],intro:'Approfondir l’arithmétique, les nombres complexes et les objets de l’option mathématiques expertes.',tip:'Demandez de préciser la propriété utilisée et ce que les symboles désignent. Après une erreur, proposez de reprendre une étape précise plutôt que de recommencer tout le chapitre.'},
};
export const FAMILY_GUIDES=Object.freeze(Object.fromEntries(LEVELS.map(level=>{
 const guide=raw[level];if(!guide||new Set(guide.chapters).size!==guide.chapters.length||guide.chapters.some(n=>!Number.isInteger(n)||n<1||n>curriculum[level].chapters.length))throw Error('Repères hors du catalogue : '+level);
 return [level,Object.freeze({...guide,chapters:Object.freeze([...guide.chapters]),official:level==='6e'?OFFICIAL.cycle3:['5e','4e','3e'].includes(level)?OFFICIAL.cycle4:OFFICIAL.lycee})];
})));
export const FAMILY_COMPETENCES=Object.freeze([
 ['Chercher','Repérer les informations utiles, essayer une piste et organiser sa recherche.','« Qu’as-tu déjà essayé ? »'],
 ['Modéliser','Traduire une situation par un calcul, une relation, une figure ou un autre modèle mathématique adapté.','« Comment peux-tu traduire cette situation en maths ? »'],
 ['Représenter','Lire, produire ou utiliser un schéma, un tableau, un graphique ou une autre écriture.','« Peux-tu montrer la même idée autrement ? »'],
 ['Raisonner','Relier les informations, utiliser une propriété et justifier sa conclusion.','« Pourquoi as-tu le droit de faire cela ? »'],
 ['Calculer','Effectuer un calcul en utilisant une méthode adaptée et contrôler le résultat.','« Comment peux-tu vérifier ton résultat ? »'],
 ['Communiquer','Expliquer sa démarche à l’écrit ou à l’oral avec des mots et des notations adaptés.','« Peux-tu m’expliquer ce que tu as fait ? »'],
]);
export function validLevel(value){return LEVELS.includes(value)?value:'6e';}
export function validChapter(level,chapter){const n=Number(chapter);return Number.isInteger(n)&&n>=1&&n<=curriculum[validLevel(level)].chapters.length?n:0;}
export function routes(level,chapter=0){
 level=validLevel(level);chapter=validChapter(level,chapter);
 const q='?niveau='+encodeURIComponent(level),scope=q+(chapter?'&chapitre='+chapter:'');
 const course='../'+level+(chapter?'/ch'+String(chapter).padStart(2,'0'):'')+'/';
 const tool=t=>'parcours.html'+q+'&outil='+t;
 return {level,chapter,label:levelLabel(level),course,train:'index.html'+scope,test:'test.html'+scope,revision:tool('revision'),daily:tool('daily'),errors:tool('errors'),progress:tool('revision')+'#progress-title',exam:['3e','1re','1reES','Tle'].includes(level)?'examens.html'+q:null,student:'eleve.html'+scope,parents:'parents.html'+q};
}
// Présentation dérivée du suivi existant, seulement si l'élève a activé
// l'enregistrement local. Aucun score global, aucun diagnostic ni écriture.
export function snapshot(profile,level,day=localDay()){
 level=validLevel(level);const total=curriculum[level].skills.length;
 if(!profile?.enabled)return {enabled:false,total,observed:0,review:0,consolidate:0,priorities:[],daily:null};
 const rec=recommendations(profile.state,level,day),observed=rec.filter(x=>x.attempts>0),priority=observed.filter(x=>x.priority<2);
 return {enabled:true,total,observed:observed.length,review:priority.filter(x=>x.priority===1).length,consolidate:priority.filter(x=>x.priority===0).length,priorities:priority.slice(0,4).map(x=>({id:x.skill.id,label:x.skill.label,chapter:x.skill.chapter,status:x.status,difficulty:x.difficulty,attempts:x.attempts,correct:x.correct})),daily:dailyResult(profile.state,level,day)};
}
export function skillRoute(level,skill){const l=validLevel(level);if(!curriculum[l].skills.some(s=>s.id===skill.id&&s.chapter===skill.chapter))throw Error('Notion inconnue.');return 'index.html?niveau='+encodeURIComponent(l)+'&chapitre='+skill.chapter+'&notion='+encodeURIComponent(skill.id)+'&difficulte='+([0,1,2].includes(skill.difficulty)?skill.difficulty:1);}
