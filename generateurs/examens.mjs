import {curriculum,levelLabel,LYCEE_LEVELS} from './catalogue.mjs';
import {grade} from './moteur.mjs';
import {evaluateTest,emptyResponse,responseState} from './moteur-test.mjs';
import {element,option,rich,renderFormula,renderFields,readFields,renderSteps,renderExpected} from './rendu.mjs';
import {renderFigure} from './figures.mjs';
import {routes,skillRoute} from './espaces-donnees.mjs';
import {EXAM_LEVELS,EXAM_INFO,validExam,allowedThemes,drill,paperLinks,OFFICIAL_BREVET,labelForSource} from './examens-donnees.mjs';
import {WRITTEN} from './examens-redaction.mjs';
const $=id=>document.getElementById(id);
let level=validExam(new URLSearchParams(location.search).get('niveau')),scope=0,theme='all';
let active=null,answers=[],index=0,checked=false,timer=null,deadline=0,last=null,written=null;
const focus=id=>$(id).focus();
const link=(text,href,cls)=>{const a=element('a',text,cls);a.href=href;return a;};
const setLink=(id,href)=>{$(id).href=href;};
const paragraph=(s,tag='p')=>{const p=element(tag);rich(p,s);return p;};
function display(view){
 for(const [id,show] of Object.entries({'exam-settings':view==='home','exam-home':view==='home','exam-quiz':view==='quiz','exam-result':view==='result','exam-written':view==='written','exam-family-note':view==='home'}))$(id).hidden=!show;
}
function globalError(message=''){$('exam-global').textContent=message;$('exam-global').dataset.status='invalid';}
function fillScope(){
 $('exam-scope').replaceChildren(option(0,'Acquis des années précédentes'),...curriculum[level].chapters.map((s,i)=>option(i+1,i===curriculum[level].chapters.length-1?'Tout le programme étudié ('+(i+1)+' · '+s+')':(i+1)+' · '+s)));
 $('exam-scope').value=String(scope);
}
function fillTheme(){
 const options=allowedThemes(level,scope);
 if(theme!=='all'&&!options.some(x=>x.id===theme))theme='all';
 $('exam-theme').replaceChildren(option('all','Tous les thèmes'),...options.map(t=>option(t.id,t.title)));$('exam-theme').value=theme;
}
function updateHome(){
 const info=EXAM_INFO[level],terminal=level==='Tle';
 $('exam-title').textContent=info.shortTitle;$('practice-name').textContent=terminal?'Réactiver mes acquis':'Consolider les automatismes';
 $('challenge-description').textContent=info.challengeSize+' questions variées, corrigées à la fin. '+(terminal?'Il ne s’agit pas d’une partie officielle distincte du bac.':level==='3e'?'Entraînement sans calculatrice (échantillon, non sujet officiel).':'Réponses numériques courtes, sans calculatrice.')+' Durée proposée : '+info.minutes+' min.';
 $('exam-format').replaceChildren(...info.format.map(x=>element('li',x)));
 setLink('exam-official',info.url);setLink('exam-more',info.more);$('exam-more').textContent=info.moreLabel;
 setLink('exam-student',routes(level).student);setLink('exam-parents',routes(level).parents);
 fillTheme();const exercises=WRITTEN[level].filter(e=>e.chapter<=scope);
 $('exam-writing-help').textContent=exercises.length?'Choisis un exercice correspondant aux chapitres étudiés. Le temps est indicatif, sans chronomètre.':'Choisis un dernier chapitre étudié plus avancé pour accéder aux exercices rédigés de cette classe.';
 $('exam-writing-list').replaceChildren(...exercises.map(e=>{
  const card=element('article',undefined,'space-card'),b=element('button','Résoudre sur mon cahier','space-action');b.type='button';b.addEventListener('click',()=>openWritten(e));
  card.append(element('h3',e.title),element('p',e.minutes+' min environ · jusqu’au chapitre '+e.chapter),b);return card;
 }));
 $('exam-paper-list').replaceChildren(...paperLinks(level).map(p=>{
  const row=element('article',undefined,'space-priority'),info=element('div'),links=element('div',undefined,'exam-links');
  info.append(element('strong',p.title),element('p',p.note));
  if(p.subject===p.correction)links.append(link('Ouvrir le sujet et le corrigé',p.subject));
  else links.append(link('Énoncé PDF',p.subject),link('Corrigé PDF',p.correction));
  row.append(info,links);return row;
 }));
 $('exam-annale').hidden=level!=='3e';$('exam-annale').href=OFFICIAL_BREVET;
 $('exam-paper-note').textContent=level==='3e'?'Le sujet blanc du cahier est inspiré du format 2026. Son barème de travail ne distingue pas les deux points de rédaction prévus par le texte officiel ; ne l’utilise pas comme barème officiel.':'Vérifie les consignes et le barème du sujet. Le corrigé est réservé à la relecture après avoir composé.';
}
$('exam-level').append(...EXAM_LEVELS.map(l=>option(l,EXAM_INFO[l].label)));$('exam-level').value=level;
$('exam-level').addEventListener('change',()=>{level=validExam($('exam-level').value);scope=0;theme='all';fillScope();updateHome();globalError();});
$('exam-scope').addEventListener('change',()=>{scope=Number($('exam-scope').value);updateHome();globalError();});
$('exam-theme').addEventListener('change',()=>{theme=$('exam-theme').value;globalError();});
fillScope();updateHome();
function stopClock(){if(timer!==null)window.clearInterval(timer);timer=null;deadline=0;}
function tick(){
 if(!active||!deadline)return;
 const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));
 $('exam-timer').textContent='Temps restant : '+Math.floor(left/60)+' min '+String(left%60).padStart(2,'0')+' s';
 if(left===0)finish(true);
}
function start(mode,selected=theme,timed=$('exam-timed').checked){
 if(active)return;
 try{
  active=drill({level,scope,theme:mode==='challenge'?'all':selected,mode});
  last={mode,theme:selected,timed};answers=active.exercises.map(emptyResponse);index=0;checked=false;globalError();
  const challenge=mode==='challenge';$('exam-quiz-title').textContent=challenge?'Série de préparation':level==='Tle'?'Réactivation des acquis':'Automatismes — entraînement';
  $('exam-practice-actions').hidden=challenge;$('exam-challenge-actions').hidden=!challenge;$('exam-finish').hidden=!challenge;
  $('exam-timer').hidden=!(challenge&&timed);$('exam-quiz-progress').max=active.exercises.length;
  display('quiz');renderQuestion();focus('exam-quiz-title');
  if(challenge&&timed){deadline=Date.now()+active.minutes*60000;tick();if(active)timer=window.setInterval(tick,250);}
 }catch(e){active=null;stopClock();display('home');globalError(e.message);}
}
function renderQuestion(){
 const ex=active.exercises[index],skill=curriculum[ex.sourceLevel].skills.find(s=>s.id===ex.id),challenge=active.mode==='challenge';
 checked=false;$('exam-question-number').textContent='Question '+(index+1)+' sur '+active.exercises.length;
 $('exam-skill').textContent=labelForSource(ex.sourceLevel)+' · '+skill.label;
 rich($('exam-question'),ex.question);renderFigure($('exam-figure'),ex);renderFormula($('exam-formula'),ex.formula,LYCEE_LEVELS.includes(ex.sourceLevel));
 renderFields($('exam-fields'),$('exam-answer-help'),ex.answer,answers[index],'exam-response','exam-answer-help');
 $('exam-feedback').textContent='';$('exam-hint').hidden=true;$('exam-correction').hidden=true;$('exam-next').hidden=true;
 $('exam-check').disabled=false;$('exam-skip').disabled=false;$('exam-hint-button').disabled=false;$('exam-hint-button').hidden=challenge||!ex.hint;$('exam-hint-button').textContent='Un indice';
 $('exam-prev').disabled=index===0;$('exam-advance').textContent=index===active.exercises.length-1?'Terminer la série':'Suivante';
 updateProgress();
}
function updateProgress(){
 if(!active)return;
 $('exam-quiz-progress').value=active.mode==='practice'?index+Number(checked):active.exercises.filter((e,i)=>responseState(e,answers[i])==='complete').length;
}
function capture(){if(active&&(!checked||active.mode==='challenge'))answers[index]=readFields($('exam-fields'),active.exercises[index].answer);}
function showCorrection(skip=false){
 if(!active||active.mode!=='practice'||checked)return;
 capture();const ex=active.exercises[index];
 if(!skip&&responseState(ex,answers[index])!=='complete'){
  $('exam-feedback').dataset.status='invalid';$('exam-feedback').textContent='Complète la réponse avec une écriture valide, ou consulte la correction si tu ne sais pas.';return;
 }
 if(skip)answers[index]=emptyResponse(ex);
 const status=skip?'skipped':grade(ex,answers[index].map(x=>x.trim())).status;
 if(status==='invalid')return;
 checked=true;$('exam-feedback').dataset.status=status==='skipped'?'format':status;
 $('exam-feedback').textContent=status==='correct'?'Exact ! Compare avec la correction.':status==='wrong'?'Ce n’est pas encore juste. Repère l’étape à retravailler.':'Observe la correction, puis refais le calcul sur ton cahier.';
 for(const i of $('exam-fields').querySelectorAll('input'))i.disabled=true;
 $('exam-check').disabled=true;$('exam-skip').disabled=true;$('exam-hint-button').disabled=true;
 renderSteps($('exam-steps'),ex.steps);renderExpected($('exam-expected'),ex.answer);
 $('exam-correction').hidden=false;$('exam-next').hidden=false;$('exam-next').textContent=index===active.exercises.length-1?'Voir mon bilan':'Question suivante';updateProgress();focus('exam-correction-title');
}
$('exam-practice').addEventListener('click',()=>start('practice'));
$('exam-challenge').addEventListener('click',()=>start('challenge','all'));
$('exam-answer').addEventListener('input',()=>{if(active?.mode==='challenge'){capture();updateProgress();}});
$('exam-answer').addEventListener('change',()=>{if(active?.mode==='challenge'){capture();updateProgress();}});
$('exam-answer').addEventListener('submit',e=>{
 e.preventDefault();if(!active)return;
 if(active.mode==='practice')showCorrection(false);
 else{capture();if(index+1<active.exercises.length){index++;renderQuestion();focus('exam-question');}else finish(false);}
});
$('exam-prev').addEventListener('click',()=>{if(active?.mode==='challenge'&&index>0){capture();index--;renderQuestion();focus('exam-question');}});
$('exam-skip').addEventListener('click',()=>showCorrection(true));
$('exam-hint-button').addEventListener('click',()=>{if(!active||checked||active.mode!=='practice')return;const box=$('exam-hint');box.hidden=!box.hidden;$('exam-hint-button').textContent=box.hidden?'Un indice':'Masquer l’indice';rich($('exam-hint-text'),active.exercises[index].hint);});
$('exam-next').addEventListener('click',()=>{if(!active||!checked)return;if(index+1<active.exercises.length){index++;renderQuestion();focus('exam-question');}else finish(false);});
$('exam-finish').addEventListener('click',()=>{if(active?.mode==='challenge')finish(false);});
function resultCard(item,n){
 const ex=item.exercise,s=curriculum[ex.sourceLevel].skills.find(s=>s.id===ex.id),detail=element('details',undefined,'exam-result-card');
 const name=item.status==='correct'?'Juste':item.status==='wrong'?'À retravailler':'Sans réponse valide';
 detail.append(element('summary',(n+1)+' · '+s.label+' — '+name));
 detail.append(paragraph(ex.question));const fig=element('figure',undefined,'math-figure');renderFigure(fig,ex);detail.append(fig);
 const formula=element('div',undefined,'formula');renderFormula(formula,ex.formula,LYCEE_LEVELS.includes(ex.sourceLevel));detail.append(formula);
 const raw=element('p','Ta réponse : '+(item.raw.some(x=>x)?item.raw.map(x=>x||'—').join(' ; '):'—'),'help');detail.append(raw);
 const steps=element('ol',undefined,'exam-questions');renderSteps(steps,ex.steps);detail.append(steps);
 const expected=element('div',undefined,'result');renderExpected(expected,ex.answer);detail.append(expected);
 const actions=element('div',undefined,'exam-links');actions.append(link('Revoir le cours',routes(ex.sourceLevel,s.chapter).course),link('Refaire un exercice',skillRoute(ex.sourceLevel,{...s,difficulty:ex.difficulty})));detail.append(actions);return detail;
}
function finish(expired){
 if(!active)return;
 capture();const test=active;
 const missing=test.exercises.filter((e,i)=>responseState(e,answers[i])!=='complete').length;
 if(!expired&&test.mode==='challenge'&&missing&&!window.confirm(missing+' réponse(s) incomplète(s) ou non donnée(s). Remettre quand même ?'))return;
 const result=evaluateTest(test,answers);stopClock();active=null;answers=[];
 $('exam-result-score').textContent=result.correct+' / '+result.total+' réponses justes';
 $('exam-result-detail').textContent=(expired?'Temps écoulé. ':'')+result.wrong+' à retravailler · '+result.unanswered+' sans réponse valide.';
 $('exam-result-list').replaceChildren(...result.items.map(resultCard));display('result');focus('exam-result-title');
}
function home(){stopClock();active=null;answers=[];written=null;display('home');globalError();focus('exam-level');}
$('exam-leave').addEventListener('click',()=>{if(active&&window.confirm('Quitter la série ? Les réponses ne seront pas conservées.'))home();});
$('exam-result-back').addEventListener('click',home);
$('exam-retry').addEventListener('click',()=>{if(last)start(last.mode,last.theme,last.timed);});
function geometryFigure(){
 const figure=element('figure',undefined,'math-figure exam-figure');
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 280 205');svg.setAttribute('class','math-figure-svg');svg.setAttribute('role','img');svg.setAttribute('aria-label','Triangle ABC, D sur le segment AB et E sur AC ; DE parallèle à BC. Schéma non à l’échelle.');
 function add(tag,attrs,value){const node=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);if(value)node.textContent=value;svg.append(node);}
 add('polygon',{points:'40,170 244,170 40,30',class:'figure-outline'});add('line',{x1:193,y1:170,x2:40,y2:65,class:'figure-highlight'});
 for(const [x,y,t,dx,dy] of [[40,170,'A',-15,17],[244,170,'B',8,17],[40,30,'C',-17,-5],[193,170,'D',-4,17],[40,65,'E',-16,2]]){
  add('circle',{cx:x,cy:y,r:3,class:'figure-point'});add('text',{x:x+dx,y:y+dy,class:'figure-label'},t);
 }
 figure.append(svg,element('figcaption','Schéma non réalisé à l’échelle.'));return figure;
}
function openWritten(e){
 if(e.chapter>scope||!WRITTEN[level].includes(e))return;written=e;
 $('exam-written-title').textContent=e.title;$('exam-written-instructions').textContent='Temps indicatif : '+e.minutes+' min. '+(['1re','1reES'].includes(level)?'Sans calculatrice.':level==='3e'?'Rédige comme dans la partie raisonnement du brevet.':'Rédige et justifie chaque étape comme au bac.');
 $('exam-written-statement').replaceChildren(...e.statement.map(x=>paragraph(x)));
 $('exam-written-figure').replaceChildren(...(e.figure==='thales'?[geometryFigure()]:[]));
 $('exam-written-questions').replaceChildren(...e.questions.map(q=>paragraph(q.q,'li')));
 $('exam-written-answers').replaceChildren();$('exam-written-criteria').replaceChildren();$('exam-written-solution').hidden=true;$('exam-written-show').textContent='Afficher le corrigé';$('exam-written-show').setAttribute('aria-expanded','false');
 display('written');focus('exam-written-title');
}
$('exam-written-show').addEventListener('click',()=>{
 if(!written)return;
 const show=$('exam-written-solution').hidden;$('exam-written-solution').hidden=!show;$('exam-written-show').textContent=show?'Masquer le corrigé':'Afficher le corrigé';$('exam-written-show').setAttribute('aria-expanded',String(show));
 if(show){$('exam-written-answers').replaceChildren(...written.questions.map((q,i)=>{
  const box=element('article',undefined,'exam-answer-block');box.append(element('h4','Question '+(i+1)),...q.a.map(x=>paragraph(x)));return box;
 }));$('exam-written-criteria').replaceChildren(...written.criteria.map(x=>paragraph(x,'li')));focus('exam-written-solution-title');}
});
$('exam-written-back').addEventListener('click',home);
