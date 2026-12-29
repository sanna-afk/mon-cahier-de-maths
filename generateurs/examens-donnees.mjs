/* Préparation progressive. Les exercices courts réemploient la banque et
   son vérificateur de réponses ; aucun changement aux tests existants. */
import {curriculum,generateFor,levelLabel} from './catalogue.mjs';
import {fingerprint} from './moteur-test.mjs';
import {EXAMS} from './parcours-moteur.mjs';
export const EXAM_LEVELS=Object.freeze(['3e','1re','1reES','Tle']);
const boFirst='https://www.education.gouv.fr/bo/2026/Special4/MENE2622640N';
const firstFormat=['Durée : 2 heures. Coefficient 2.','Automatismes : réponses courtes (6 points). Deux ou trois exercices indépendants (14 points).','Calculatrice interdite pendant toute l’épreuve. La maîtrise de la langue compte pour 2 points sur 20.'];
export const EXAM_INFO=Object.freeze({
 '3e':{label:'Brevet — série générale',shortTitle:'Préparer le brevet',format:['Durée : 2 heures.','Automatismes : 20 minutes, 6 points, sans calculatrice.','Raisonnement et problèmes : 1 h 40, 14 points, avec calculatrice. Deux points évaluent la qualité de la rédaction.'],url:'https://www.education.gouv.fr/bo/2025/Hebdo33/MENE2515977N',more:'https://eduscol.education.gouv.fr/sites/default/files/document/liste-indicative-dautomatismes-pour-le-dnbpdf-116340.pdf',moreLabel:'Liste indicative des automatismes du DNB',challengeSize:12,minutes:20},
 '1re':{label:'Bac — première spécialité',shortTitle:'Préparer l’épreuve anticipée',format:firstFormat,url:boFirst,more:'https://www.education.gouv.fr/bo/2026/Hebdo14/MENE2602917A',moreLabel:'Programme de spécialité de première',challengeSize:12,minutes:15},
 '1reES':{label:'Bac — première sans spécialité',shortTitle:'Préparer l’épreuve anticipée',format:firstFormat,url:boFirst,more:'https://www.education.gouv.fr/bo/2026/Hebdo14/MENE2602916A',moreLabel:'Programme de mathématiques intégré à l’enseignement scientifique',challengeSize:12,minutes:15},
 'Tle':{label:'Bac — terminale spécialité',shortTitle:'Préparer le bac de spécialité',format:['Durée : 4 heures. Quatre exercices indépendants.','La consigne de chaque sujet précise si la calculatrice est autorisée.','La maîtrise de la langue compte pour 2 points sur 20. Les connaissances de première peuvent être mobilisées.'],url:'https://www.education.gouv.fr/bo/2026/Hebdo4/MENE2622642N',more:'https://www.education.gouv.fr/bo/2026/Hebdo14/MENE2602919A',moreLabel:'Programme de spécialité de terminale (rentrée 2027)',challengeSize:10,minutes:20},
});
const common=[
 ['Calcul numérique',{'5e':'priorites calcul-relatifs','4e':'produit-quotient-relatifs somme-fractions produit-fractions quotient-fractions'}],
 ['Calcul littéral et équations',{'4e':'substitution','3e':'equation','2de':'9-equation-lineaire 12-affine-zero'}],
 ['Proportions et évolutions',{'6e':'fraction-nombre pourcentage','5e':'prix-unitaire','3e':'evolution','2de':'5-taux-global'}],
 ['Fonctions',{'3e':'image antecedent lineaire','2de':'7-image-poly'}],
 ['Statistiques et probabilités',{'5e':'moyenne','3e':'contre-evenement','2de':'17-croise-marginale 17-croise-conditionnelle 20-union'}],
 ['Puissances et racines',{'3e':'puissance-negative','2de':'4-puissances 4-racine'}],
];
const raw={
 '3e':[...common.map(([title,groups])=>[title,Object.fromEntries(Object.entries(groups).filter(([level])=>level!=='2de'))]),['Géométrie et mesures',{'6e':'longueur-conversion aire perimetre','5e':'angles-triangle aire-triangle','4e':'pythagore vitesse'}]],
 '1re':[...common,['Suites et calculs de spécialité',{'1re':'6-arithmetique 13-expo-regles'}],['Probabilités de spécialité',{'1re':'7-totale 11-esperance'}]],
 '1reES':[...common,['Suites et modèles',{'1reES':'2-arithmetique 5-ajustement'}],['Probabilités et fréquences',{'1reES':'1-croise-marginale 1-croise-conditionnelle 3-conditionnelle 7-deux-essais'}]],
 'Tle':[
 ['Calcul algébrique et analyse',{'2de':'4-puissances 9-equation-lineaire','1re':'13-expo-regles','Tle':'4-limite-quotient 6-derivee-composee 9-ln-regles'}],
 ['Suites',{'1re':'6-arithmetique 6-geometrique','Tle':'1-somme-lineaire 2-limite-suite'}],
 ['Probabilités',{'1re':'7-totale 11-esperance','Tle':'3-combinaison 8-au-moins-un 15-esperance-somme'}],
 ['Géométrie',{'1re':'5-scalaire 9-degres-radians','Tle':'10-scalaire-espace'}],
 ['Fonctions et intégration',{'1re':'4-taux-accroissement 8-derivee-poly','Tle':'11-periode-trigo 12-primitive-poly 14-integrale'}]
 ]};
const paths={'3e':['6e','5e','4e','3e'],'1re':['6e','5e','4e','3e','2de','1re'],'1reES':['6e','5e','4e','3e','2de','1reES'],'Tle':['2de','1re','Tle']};
export const DRILL_THEMES=Object.freeze(Object.fromEntries(EXAM_LEVELS.map(l=>[l,Object.freeze(raw[l].map(([title,groups],i)=>{
 const entries=Object.entries(groups).flatMap(([source,ids])=>ids.split(' ').map(id=>{
  const skill=curriculum[source]?.skills.find(s=>s.id===id);
  if(!skill||!paths[l].includes(source))throw Error('Notion hors parcours : '+l+' '+source+' '+id);
  return Object.freeze({source,skill});
 }));
 return Object.freeze({id:String(i),title,entries:Object.freeze(entries)});
}))])));
export function validExam(level){return EXAM_LEVELS.includes(level)?level:'3e';}
export function examRoute(level){return EXAM_LEVELS.includes(level)?'examens.html?niveau='+encodeURIComponent(level):null;}
export function allowedThemes(level,scope){
 if(!EXAM_LEVELS.includes(level)||!Number.isInteger(scope)||scope<0||scope>curriculum[level].chapters.length)throw Error('Périmètre invalide.');
 return DRILL_THEMES[level].map(t=>({...t,entries:t.entries.filter(e=>e.source!==level||e.skill.chapter<=scope)})).filter(t=>t.entries.length);
}
function shuffle(items,random){
 const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;
}
// En première on ne propose ici que des réponses numériques courtes,
// pas de choix multiples ni de champs assemblés. Il ne s'agit pas de
// l'intégralité des formes possibles le jour de l'épreuve.
function acceptable(level,e){
 if(['1re','1reES'].includes(level)&&e.answer.kind!=='number')return false;
 // Les familles exigeant un arrondi complexe (taux réciproque, puissance
 // non entière, etc.) sont exclues a priori du catalogue ci-dessus.
 return !!e.steps?.length;
}
export function drill({level,scope,theme='all',mode='practice'},random=Math.random){
 if(!['practice','challenge'].includes(mode)||mode==='challenge'&&theme!=='all')throw Error('Mode inconnu.');
 const info=EXAM_INFO[level],themes=allowedThemes(level,scope).filter(t=>theme==='all'||t.id===theme);
 if(!themes.length)throw Error('Aucun thème disponible.');
 const count=mode==='challenge'?info.challengeSize:5,seen=new Set(),exercises=[],groups=[];
 // Une question par thème avant un nouveau tour ; alterner les savoir-faire
 // existants et ne jamais remplacer silencieusement par une notion externe.
 const pools=themes.map(t=>({...t,active:shuffle(t.entries,random),used:[]}));
 for(let i=0;i<count;i++){
  const t=pools[i%pools.length];
  if(!t.active.length){t.active=shuffle(t.used,random);t.used=[];}
  const options=[...t.active,...t.used],found=options.find(entry=>{
   for(let j=0;j<90;j++){
    const ex=generateFor(entry.source,entry.skill.id,0,random);
    const fp=fingerprint(ex);
    if(acceptable(level,ex)&&!seen.has(fp)){
     seen.add(fp);exercises.push({...ex,sourceLevel:entry.source});groups.push(t.title);return true;
    }
   }
   return false;
  });
  if(!found)throw Error('Impossible de tirer assez de questions différentes dans ce thème. Choisis tous les thèmes ou réessaie.');
  t.active=t.active.filter(e=>e!==found);if(!t.used.includes(found))t.used.push(found);
 }
 return {level,scope,mode,exercises,groups,minutes:info.minutes};
}
export function paperLinks(level){
 if(level==='3e')return [{title:'Sujet blanc original du cahier',subject:'brevet-blanc.html',correction:'brevet-blanc.html',note:'Énoncé et corrigé sur la même page.'}];
 if(!EXAM_LEVELS.includes(level))throw Error('Épreuve inconnue.');
 const x=EXAMS[level];
 return Array.from({length:x.count},(_,i)=>({title:'Sujet d’entraînement '+(i+1),subject:'../sujets-bac/'+x.folder+'/sujet'+(i+1)+'-enonce.pdf',correction:'../sujets-bac/'+x.folder+'/sujet'+(i+1)+'-corrige.pdf',note:level==='Tle'?'Temps complet indicatif : 4 h.':'Temps complet indicatif : 2 h.'}));
}
export const OFFICIAL_BREVET='https://www.education.gouv.fr/sites/default/files/document/diplome-national-du-brevet-2026-mathematiques-serie-generale-518132.pdf';
export function labelForSource(level){return 'Notion de '+levelLabel(level);}
