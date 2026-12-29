import {LEVELS,curriculum,levelLabel} from './catalogue.mjs';
import {NEXT,planningRoute} from './vacances-donnees.mjs';
import {readProgress} from './parcours-moteur.mjs';
import {element,option} from './rendu.mjs';
import {FAMILY_GUIDES,FAMILY_COMPETENCES,validLevel,validChapter,routes,snapshot,skillRoute} from './espaces-donnees.mjs';
const $=id=>document.getElementById(id);
const student=document.body.dataset.espace==='eleve';
const params=new URLSearchParams(location.search);
let level=validLevel(params.get('niveau')),chapter=validChapter(level,params.get('chapitre'));
const href=(id,url)=>{$(id).href=url;};
function currentSnapshot(){
 let storage;try{storage=window.localStorage;}catch{storage=null;}
 return snapshot(readProgress(storage),level);
}
function priorityList(id,data,forParent=false){
 const rows=data.priorities.map(p=>{
  const row=element('article',undefined,'space-priority'),details=element('div');
  details.append(element('strong',p.label),element('p',p.status+' · Chapitre '+p.chapter));
  const link=element('a',forParent?'Exercice à proposer':'Retravailler');link.href=skillRoute(level,p);
  row.append(details,link);return row;
 });
 $(id).replaceChildren(...rows);
}
function summaryText(data,forParent=false){
 if(!data.enabled)return forParent?'Aucun suivi mémorisé accessible dans ce navigateur. Si votre enfant le souhaite, il peut activer cette option dans ses outils de révision.':'Ton suivi n’est pas mémorisé sur cet appareil. Si tu le souhaites, tu peux activer cette option dans tes outils de révision.';
 if(!data.observed)return forParent?'Pas encore de réponse valide enregistrée pour cette classe. Commencez par un diagnostic ou un défi portant sur les chapitres étudiés.':'Tu n’as pas encore de réponse valide enregistrée pour cette classe. Commence par un diagnostic ou un défi portant sur les chapitres étudiés.';
 const count=n=>n===1?'1 savoir-faire':n+' savoir-faire';
 return count(data.observed)+' observé'+(data.observed===1?'':'s')+' sur '+data.total+' proposés pour la classe. '+data.consolidate+' à consolider et '+data.review+' à revoir en priorité.';
}
function refreshStudent(){
 const r=routes(level,chapter);
 href('study-course',r.course);href('study-train',r.train);href('study-test',r.test);
 href('study-daily',r.daily);href('study-revision',r.revision);href('study-errors',r.errors);href('study-progress',r.progress);href('student-family',r.parents);
 $('study-course').textContent=chapter?'Voir le cours':'Choisir un cours';
 $('study-train').textContent=chapter?'M’entraîner sur ce chapitre':'Choisir un exercice';
 $('study-test').textContent=chapter?'Tester ce chapitre':'Préparer mon test';
 $('student-exam').hidden=!r.exam;if(r.exam)href('study-exam',r.exam);
 href('study-holidays',planningRoute(level,'vacances'));$('study-transition-card').hidden=!NEXT[level].length;href('study-transition',planningRoute(level,'transition'));
 const data=currentSnapshot();$('student-summary').textContent=summaryText(data);
 priorityList('student-priorities',data);
 $('daily-message').textContent=data.daily?'Défi réalisé aujourd’hui.':'';
 $('study-daily').textContent=data.daily?'Revoir le défi du jour':'Défi du jour';
}
function hideFamily(){
 $('family-progress').hidden=true;$('family-show').textContent='Consulter le suivi avec mon enfant';$('family-show').setAttribute('aria-expanded','false');
 $('family-summary').textContent='';$('family-priorities').replaceChildren();
}
function refreshFamily(){
 hideFamily();const r=routes(level),guide=FAMILY_GUIDES[level];
 $('family-class').textContent='Les repères de l’année · '+levelLabel(level);
 $('family-intro').textContent=guide.intro;$('family-tip').textContent=guide.tip;
 href('family-official',guide.official);href('family-all-courses',r.course);href('family-revision',r.revision);href('family-daily',r.daily);href('family-full-progress',r.progress);href('family-train',r.train);href('family-student',r.student);
 href('family-holidays',planningRoute(level,'vacances'));$('family-transition-card').hidden=!NEXT[level].length;href('family-transition',planningRoute(level,'transition'));
 $('family-exam').hidden=!r.exam;if(r.exam)href('family-exam',r.exam);
 $('family-chapters').replaceChildren(...guide.chapters.map(n=>{
  const card=element('article',undefined,'space-chapter'),links=element('div',undefined,'space-chapter-links'),cr=routes(level,n);
  const a=element('a','Cours');a.href=cr.course;a.setAttribute('aria-label','Cours : '+curriculum[level].chapters[n-1]);
  const b=element('a','Exercices');b.href=cr.train;b.setAttribute('aria-label','Exercices : '+curriculum[level].chapters[n-1]);
  links.append(a,b);card.append(element('h3',curriculum[level].chapters[n-1]),links);return card;
 }));
}
function fillChapters(){
 $('space-chapter').replaceChildren(option(0,'Chapitre à choisir'),...curriculum[level].chapters.map((title,i)=>option(i+1,(i+1)+' · '+title)));
 $('space-chapter').value=String(chapter);
}
function refresh(){
 const r=routes(level,chapter);href('space-student',r.student);href('space-parents',r.parents);
 if(student)refreshStudent();else refreshFamily();
}
$('space-level').append(...LEVELS.map(l=>option(l,levelLabel(l))));$('space-level').value=level;
$('space-level').addEventListener('change',()=>{level=validLevel($('space-level').value);chapter=0;if(student)fillChapters();refresh();});
if(student){
 fillChapters();$('space-chapter').addEventListener('change',()=>{chapter=validChapter(level,$('space-chapter').value);refresh();});
}else{
 $('family-competences').replaceChildren(...FAMILY_COMPETENCES.map(([name,description,question])=>{
  const card=element('article',undefined,'space-card');card.append(element('h3',name),element('p',description),element('p',question,'space-question'));return card;
 }));
 $('family-show').addEventListener('click',()=>{
  if(!$('family-progress').hidden){hideFamily();return;}
  const data=currentSnapshot();$('family-summary').textContent=summaryText(data,true);priorityList('family-priorities',data,true);
  $('family-progress').hidden=false;$('family-show').textContent='Masquer le suivi';$('family-show').setAttribute('aria-expanded','true');
 });
}
refresh();
window.addEventListener('pageshow',()=>{if(student)refreshStudent();else hideFamily();});
