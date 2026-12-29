import {LEVELS,LYCEE_LEVELS,curriculum,levelLabel} from './catalogue.mjs';
import {element,option,rich,renderFormula,renderFields,readFields,renderSteps,renderExpected} from './rendu.mjs';
import {renderFigure} from './figures.mjs';
import {grade} from './moteur.mjs';
import {responseState} from './moteur-test.mjs';
import {NEXT,targetLabel,buildPlan,drawSession,readPlans,writePlans,clearPlans,cleanPlans,doneFor,completeSession,savedPrograms,sources} from './vacances-donnees.mjs';
import {routes,skillRoute,validLevel} from './espaces-donnees.mjs';
const $=id=>document.getElementById(id);
const query=new URLSearchParams(location.search);
let level=validLevel(query.get('niveau')),mode=query.get('objectif')==='transition'&&NEXT[level].length?'transition':'vacances';
let storage;try{storage=window.localStorage;}catch{storage=null;}
let {enabled,state}=readPlans(storage);
let plan=null,active=null,index=0,results=[],corrected=false;
const configIds=['holiday-mode','holiday-level','holiday-target','holiday-chapter','holiday-weeks'];
const focus=id=>$(id).focus();
function setLink(id,href){$(id).href=href;}
function alert(text=''){$('holiday-alert').textContent=text;$('holiday-alert').dataset.status='invalid';}
function lock(on){for(const id of configIds)$(id).disabled=on;}
function initChapter(){
 const chapters=curriculum[level].chapters;
 $('holiday-chapter').replaceChildren(option('','Choisir le dernier chapitre étudié'),...chapters.map((name,i)=>option(i+1,i===chapters.length-1?'Tout le programme étudié ('+(i+1)+' · '+name+')':(i+1)+' · '+name)));
 $('holiday-chapter').value='';
}
function initTarget(){
 $('holiday-target').replaceChildren(...NEXT[level].map(t=>option(t,targetLabel(t))));
 $('holiday-target').value=NEXT[level][0]??'';
}
function syncConfig(){
 const can=NEXT[level].length>0;
 if(!can&&mode==='transition')mode='vacances';
 $('holiday-mode').replaceChildren(option('vacances','Réviser pendant les vacances'),...(can?[option('transition','Préparer ma prochaine classe')]:[]));$('holiday-mode').value=mode;
 const transition=mode==='transition';
 $('holiday-target-wrap').hidden=!transition;$('holiday-target').required=transition;
 $('holiday-title').textContent=transition?'Je prépare ma prochaine classe':'Mes révisions de vacances';
 $('holiday-intro').textContent=transition?'Reprends les acquis de ta classe avant la rentrée, sans commencer le programme suivant.':'Quelques minutes de maths, trois fois par semaine, pour entretenir ce que tu as appris.';
 $('holiday-scope-help').textContent=(!can?'Pas de classe suivante dans le catalogue. Tu peux conserver tes acquis pendant les vacances. ':'')+'Choisis le dernier chapitre déjà étudié ; aucun exercice des chapitres suivants ne sera proposé.';
 setLink('holiday-student',routes(level).student);setLink('holiday-parents',routes(level).parents);
 setLink('holiday-official',level==='6e'?sources.cycle3:['5e','4e','3e'].includes(level)?sources.cycle4:sources.lycee);
}
function invalidate(){
 plan=null;$('holiday-plan').hidden=true;$('holiday-result').hidden=true;alert();
}
$('holiday-level').append(...LEVELS.map(l=>option(l,levelLabel(l))));$('holiday-level').value=level;
initChapter();initTarget();syncConfig();
$('holiday-level').addEventListener('change',()=>{level=validLevel($('holiday-level').value);initChapter();initTarget();syncConfig();invalidate();});
$('holiday-mode').addEventListener('change',()=>{mode=$('holiday-mode').value==='transition'&&NEXT[level].length?'transition':'vacances';syncConfig();invalidate();});
for(const id of ['holiday-target','holiday-chapter','holiday-weeks'])$(id).addEventListener('change',invalidate);
function renderPlan(){
 if(!plan)return;
 $('holiday-plan').hidden=false;
 const done=doneFor(state,plan);
 $('holiday-plan-title').textContent=plan.target?levelLabel(plan.level)+' → '+targetLabel(plan.target):'Mon programme · '+levelLabel(plan.level);
 $('holiday-plan-detail').textContent=plan.weeks+' semaine'+(plan.weeks===1?'':'s')+' · '+plan.sessions.length+' séances de 3 exercices · '+(plan.scope===curriculum[plan.level].chapters.length?'Programme étudié dans son ensemble':'Jusqu’au chapitre '+plan.scope+' : '+curriculum[plan.level].chapters[plan.scope-1]);
 $('holiday-plan-progress').textContent=done.length+' / '+plan.sessions.length+' séances terminées';
 const weeks=Array.from({length:plan.weeks},(_,w)=>{
  const sec=element('section',undefined,'holiday-week'),list=element('div',undefined,'holiday-sessions');
  sec.append(element('h3','Semaine '+(w+1)),list);
  for(const s of plan.sessions.filter(x=>x.week===w+1)){
   const completed=done.includes(s.index),card=element('article',undefined,'holiday-session'+(completed?' is-done':''));
   card.append(element('p','Séance '+(s.index%3+1)+' · '+(s.difficulty===0?'Reprise des bases':'Réactivation'),'level-kicker'),element('h4',s.title));
   const ul=element('ul');for(const skill of [...new Set(s.skills)])ul.append(element('li',skill.label));card.append(ul);
   if(completed)card.append(element('p','Séance terminée','holiday-done'));
   const b=element('button',completed?'Refaire la séance':'Commencer','space-action');b.type='button';b.setAttribute('aria-label',(completed?'Refaire':'Commencer')+' semaine '+s.week+', séance '+(s.index%3+1)+' : '+s.title);b.addEventListener('click',()=>start(s.index));card.append(b);list.append(card);
  }
  return sec;
 });
 $('holiday-weeks-list').replaceChildren(...weeks);
}
$('holiday-form').addEventListener('submit',e=>{
 e.preventDefault();if(active)return;
 try{
  if(!$('holiday-chapter').value)throw Error('Choisis d’abord le dernier chapitre déjà étudié.');
  plan=buildPlan({level,target:mode==='transition'?$('holiday-target').value:null,scope:Number($('holiday-chapter').value),weeks:Number($('holiday-weeks').value)});
  alert();renderPlan();focus('holiday-plan-title');
 }catch(e){invalidate();alert(e.message);}
});
function start(n){
 if(!plan||active)return;
 try{
  active=drawSession(plan,n);results=[];index=0;corrected=false;alert();
  $('holiday-saved').hidden=true;$('holiday-config').hidden=true;$('holiday-plan').hidden=true;$('holiday-result').hidden=true;$('holiday-exercise').hidden=false;lock(true);
  $('holiday-session-title').textContent='Séance '+(n%3+1)+' · '+active.session.title;
  showQuestion();focus('holiday-session-title');
 }catch(e){active=null;lock(false);$('holiday-saved').hidden=false;$('holiday-exercise').hidden=true;$('holiday-config').hidden=false;renderPlan();alert(e.message);}
}
function showQuestion(){
 const ex=active.exercises[index],skill=curriculum[level].skills.find(s=>s.id===ex.id);
 corrected=false;$('holiday-question-number').textContent='Question '+(index+1)+' sur '+active.exercises.length;
 $('holiday-skill').textContent=skill.label;
 rich($('holiday-question'),ex.question);renderFigure($('holiday-figure'),ex);renderFormula($('holiday-formula'),ex.formula,LYCEE_LEVELS.includes(level));
 renderFields($('holiday-fields'),$('holiday-answer-help'),ex.answer,[],'holiday-response','holiday-answer-help');
 $('holiday-feedback').textContent='';$('holiday-hint').hidden=true;$('holiday-hint-button').hidden=!ex.hint;$('holiday-hint-button').textContent='Un indice';
 $('holiday-correction').hidden=true;$('holiday-next').hidden=true;$('holiday-check').disabled=false;$('holiday-skip').disabled=false;$('holiday-hint-button').disabled=false;
 setLink('holiday-course',routes(level,skill.chapter).course);setLink('holiday-repeat',skillRoute(level,{...skill,difficulty:ex.difficulty}));
}
function reveal(skip=false){
 if(!active||corrected)return;
 const ex=active.exercises[index],raw=readFields($('holiday-fields'),ex.answer);
 if(!skip&&responseState(ex,raw)!=='complete'){
  $('holiday-feedback').dataset.status='invalid';$('holiday-feedback').textContent='Complète la réponse avec une écriture valide, ou utilise la correction si tu ne sais pas.';return;
 }
 const status=skip?'skipped':grade(ex,raw.map(x=>x.trim())).status;
 if(status==='invalid')return;
 corrected=true;results.push({id:ex.id,chapter:ex.chapter,status,difficulty:ex.difficulty});
 $('holiday-feedback').dataset.status=status==='correct'?'correct':status==='wrong'?'wrong':'format';
 $('holiday-feedback').textContent=status==='correct'?'Exact ! Compare ta démarche avec la correction.':status==='wrong'?'Ce n’est pas encore juste. Lis la correction et repère l’étape à retravailler.':'Observe la méthode proposée, puis essaie de refaire le calcul sur ton cahier.';
 for(const i of $('holiday-fields').querySelectorAll('input'))i.disabled=true;
 $('holiday-check').disabled=true;$('holiday-skip').disabled=true;$('holiday-hint-button').disabled=true;
 renderSteps($('holiday-steps'),ex.steps);renderExpected($('holiday-expected'),ex.answer);
 $('holiday-correction').hidden=false;$('holiday-next').hidden=false;$('holiday-next').textContent=index===active.exercises.length-1?'Terminer la séance':'Question suivante';focus('holiday-correction-title');
}
$('holiday-answer').addEventListener('submit',e=>{e.preventDefault();reveal();});
$('holiday-skip').addEventListener('click',()=>reveal(true));
$('holiday-hint-button').addEventListener('click',()=>{if(!active||corrected)return;const box=$('holiday-hint');box.hidden=!box.hidden;$('holiday-hint-button').textContent=box.hidden?'Un indice':'Masquer l’indice';rich($('holiday-hint-text'),active.exercises[index].hint);});
$('holiday-next').addEventListener('click',()=>{
 if(!active||!corrected)return;
 if(index+1<active.exercises.length){index++;showQuestion();focus('holiday-question');return;}
 finish();
});
function persist(){
 if(enabled&&!writePlans(storage,state)){enabled=false;$('holiday-save').checked=false;$('holiday-storage').textContent='Le navigateur ne permet pas de mémoriser le suivi. Il reste disponible sur cette page.';}
 else if(enabled)$('holiday-storage').textContent='Séances terminées mémorisées sur cet appareil.';
}
function finish(){
 const total=results.length,correct=results.filter(r=>r.status==='correct').length,wrong=results.filter(r=>r.status==='wrong').length,skipped=total-correct-wrong;
 state=completeSession(state,plan,active.session.index);persist();renderSaved();
 $('holiday-result-text').textContent=correct+' réponse'+(correct===1?'':'s')+' juste'+(correct===1?'':'s')+' sur '+total+' · '+wrong+' à retravailler · '+skipped+' sans réponse.';
 $('holiday-result-advice').textContent=wrong||skipped?'Choisis un des savoir-faire à retravailler, puis fais une pause. Tu peux refaire cette séance un autre jour.':'Bravo, tu as terminé cette séance. Pense à réactiver ces notions un autre jour.';
 const review=[...new Map(results.filter(r=>r.status!=='correct').map(r=>[r.id,r])).values()];
 $('holiday-review').replaceChildren(...review.map(r=>{
  const skill=curriculum[level].skills.find(s=>s.id===r.id),row=element('div',undefined,'space-priority'),a=element('a','Refaire un exercice');
  a.href=skillRoute(level,{...skill,difficulty:r.difficulty});row.append(element('strong',skill.label),a);return row;
 }));
 active=null;lock(false);$('holiday-exercise').hidden=true;$('holiday-result').hidden=false;focus('holiday-result-title');
}
function back(){
 active=null;results=[];lock(false);$('holiday-saved').hidden=false;
 $('holiday-exercise').hidden=true;$('holiday-result').hidden=true;$('holiday-config').hidden=false;renderPlan();focus('holiday-plan-title');
}
$('holiday-leave').addEventListener('click',()=>{if(active&&window.confirm('Quitter la séance ? Elle ne sera pas marquée comme terminée.'))back();});
$('holiday-back').addEventListener('click',back);
$('holiday-save').checked=enabled;
$('holiday-save').addEventListener('change',()=>{
 if($('holiday-save').checked){enabled=true;persist();}
 else if(clearPlans(storage)){enabled=false;$('holiday-storage').textContent='Mémorisation désactivée. Le suivi reste disponible jusqu’à la fermeture de cette page.';}
 else{$('holiday-save').checked=true;$('holiday-storage').textContent='La copie locale n’a pas pu être effacée. Réessaie depuis les réglages du navigateur.';}
});
$('holiday-clear').addEventListener('click',()=>{
 if(!window.confirm('Effacer les séances terminées de tous tes programmes de vacances ?'))return;
 if(!clearPlans(storage)){$('holiday-storage').textContent='Impossible d’effacer les données locales. Réessaie dans les réglages du navigateur.';return;}
 state=cleanPlans(null);renderSaved();enabled=false;$('holiday-save').checked=false;$('holiday-storage').textContent='Suivi de vacances effacé.';if(plan&&!active&&!$('holiday-plan').hidden)renderPlan();
});

function renderSaved(){
 $('holiday-saved').replaceChildren(...savedPrograms(state).map(p=>{
  const row=element('div',undefined,'space-priority'),info=element('div'),b=element('button','Reprendre','space-action');
  info.append(element('strong',p.target?levelLabel(p.level)+' → '+targetLabel(p.target):'Vacances · '+levelLabel(p.level)),element('p',p.weeks+' semaine'+(p.weeks===1?'':'s')+' · '+doneFor(state,p).length+'/'+p.sessions.length+' séances terminées · chapitre '+p.scope));
  b.type='button';b.addEventListener('click',()=>{
   if(active)return;level=p.level;mode=p.target?'transition':'vacances';$('holiday-level').value=level;
   initChapter();initTarget();syncConfig();$('holiday-chapter').value=String(p.scope);$('holiday-weeks').value=String(p.weeks);if(p.target)$('holiday-target').value=p.target;
   plan=p;alert();back();
  });row.append(info,b);return row;
 }));
}
renderSaved();
