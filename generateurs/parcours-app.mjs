import {LEVELS,LYCEE_LEVELS,curriculum,levelLabel,hasGrade} from './catalogue.mjs';
import {emptyResponse,responseState} from './moteur-test.mjs';
import {renderFigure} from './figures.mjs';
import {element,option,rich,renderFormula,renderFields,readFields,renderSteps,renderExpected} from './rendu.mjs';
import {ERRORS} from './erreurs.mjs';
import {emptyProgress,localDay,readProgress,writeProgress,clearProgress,dailyResult,recordResult,recommendations,diagnostic,adaptive,daily,makePaper,paperMark,assessSession,EXAMS,examSession} from './parcours-moteur.mjs';

const $=id=>document.getElementById(id);
const tools=['revision','daily','paper','errors','exam'];
const params=new URLSearchParams(location.search);
let level=LEVELS.includes(params.get('niveau'))?params.get('niveau'):'6e';
let mode=tools.includes(params.get('outil'))?params.get('outil'):'revision';
let storage;try{storage=window.localStorage;}catch{storage=null;}
let {state,enabled}=readProgress(storage);
let paper=null,current=null,answers=[],questionIndex=0,origin=mode,clock=null,deadline=0;
const select=$('plus-level'),nav=[...$('tool-nav').querySelectorAll('button')];
function button(text,handler,cls='secondary'){const b=element('button',text,cls);b.type='button';b.addEventListener('click',handler);return b;}
function link(text,href,cls){const a=element('a',text,cls);a.href=href;return a;}
function route(skill,l=level,d=1){return 'index.html?niveau='+encodeURIComponent(l)+'&chapitre='+skill.chapter+'&notion='+encodeURIComponent(skill.id)+'&difficulte='+d;}
const course=(l,chapter)=>'../#'+l+'-'+String(chapter).padStart(2,'0');
function niceDay(day){const [y,m,d]=day.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});}
function status(text=''){$('global-feedback').textContent=text;}
function safe(fn){return (...args)=>{try{status();fn(...args);}catch(e){status(e?.message||'Impossible de terminer cette action.');}};}
function showMode(next,{focus=false}={}){
 if(!tools.includes(next))return;
 stopClock();current=null;answers=[];mode=next;
 for(const t of tools)$('panel-'+t).hidden=t!==mode;
 $('plus-session').hidden=true;$('plus-result').hidden=true;lockNav(false);
 for(const b of nav)b.setAttribute('aria-pressed',String(b.dataset.tool===mode));
 if(mode==='revision')renderProgress();
 if(mode==='daily'){renderDaily(true);}
 if(mode==='paper')renderPaperControls();
 if(mode==='errors')renderErrors();
 if(mode==='exam')renderExam();
 if(focus){const heading=$('panel-'+mode).querySelector('h2');heading?.setAttribute('tabindex','-1');heading?.focus({preventScroll:true});}
}
function lockNav(locked){select.disabled=locked;for(const b of nav)b.disabled=locked;$('save-progress').disabled=locked;$('clear-progress').disabled=locked;}
function save(){
 if(enabled&&!writeProgress(storage,state)){
  enabled=false;$('save-progress').checked=false;
  $('storage-status').textContent='Le navigateur ne permet pas de mémoriser le suivi. Il reste disponible pour cette page seulement.';
 }else if(enabled)$('storage-status').textContent='Suivi mémorisé sur cet appareil.';
}
$('save-progress').checked=enabled;
$('save-progress').addEventListener('change',()=>{
 if($('save-progress').checked){enabled=true;save();}
 else{
  // La désactivation efface la copie sur le disque mais conserve la mémoire
  // de la page pour ne pas effacer un résultat sans nécessité.
  if(!clearProgress(storage)){$('storage-status').textContent='La copie locale n’a pas pu être effacée. Réessaie depuis les réglages de ton navigateur.';$('save-progress').checked=enabled;return;}
  enabled=false;$('storage-status').textContent='Le suivi n’est plus mémorisé après fermeture.';
 }
});
$('clear-progress').addEventListener('click',()=>{
 if(!window.confirm('Effacer le suivi de toutes les classes sur cet appareil ? Cette action ne touche pas aux fiches du cahier.'))return;
 if(!clearProgress(storage)){$('storage-status').textContent='La copie locale n’a pas pu être effacée.';return;}
 state=emptyProgress();enabled=false;$('save-progress').checked=false;
 $('storage-status').textContent='Suivi effacé.';renderProgress();renderDaily(true);
});
select.replaceChildren(...LEVELS.map(l=>option(l,levelLabel(l))));select.value=level;
for(const b of nav)b.addEventListener('click',safe(()=>showMode(b.dataset.tool,{focus:true})));
function chaptersFor(node,first,chosen=0){node.replaceChildren(option(0,first),...curriculum[level].chapters.map((title,i)=>option(i+1,(i+1)+' · '+title)));node.value=String(chosen);}
function syncLevel(){
 select.value=level;$('plus-train').href='index.html?niveau='+encodeURIComponent(level);$('plus-test').href='test.html?niveau='+encodeURIComponent(level);
 chaptersFor($('daily-chapter'),'Toute la classe',dailyResult(state,level)?.chapter??0);
 chaptersFor($('revision-chapter'),'Toute la classe');
 chaptersFor($('paper-chapter'),'Tous les chapitres');
 chaptersFor($('error-chapter'),'Tous les chapitres');
 if(Object.hasOwn(EXAMS,level))$('exam-level').value=level;
 paper=null;$('paper-preview').hidden=true;$('print-sheet').replaceChildren();$('paper-skills').replaceChildren();renderPaperControls();
 renderProgress();renderDaily(true);renderErrors();renderExam();
}
select.addEventListener('change',safe(()=>{
 if(!LEVELS.includes(select.value))return;level=select.value;syncLevel();showMode(mode);
}));
function renderProgress(){
 const scope=Number($('revision-chapter').value)||0,all=recommendations(state,level).filter(x=>!scope||x.skill.chapter<=scope),observed=all.filter(x=>x.attempts).length,priority=all.filter(x=>x.priority<2).length;
 $('progress-summary').textContent=observed+' savoir-faire observés sur '+all.length+' · '+priority+' à consolider ou revoir en priorité.';
 let list=all;
 if($('progress-filter').value==='priority')list=all.filter(x=>x.priority<2);
 if($('progress-filter').value==='unseen')list=all.filter(x=>!x.attempts);
 const rows=list.map(x=>{
  const row=element('article',undefined,'progress-row'),left=element('div',undefined,'progress-title'),right=element('div');
  left.append(element('p','Chapitre '+x.skill.chapter+' · '+curriculum[level].chapters[x.skill.chapter-1],'sub'),element('strong',x.skill.label));
  const tag=element('div',x.status,'progress-state '+(x.priority===0?'needs-review':x.status==='Réussites régulières'?'good':''));
  right.append(tag,element('p',x.attempts?x.correct+' / '+x.attempts+' réponses valides récentes':'Pas encore de réponse valide','sub'));
  if(x.due)right.append(element('p','À revoir '+(x.priority<2?'dès maintenant':'le '+niceDay(x.due)),'sub'));
  const actions=element('div',undefined,'exam-row');actions.append(link('Revoir le cours',course(level,x.skill.chapter)),link('M’entraîner',route(x.skill,level,x.difficulty)));
  row.append(left,right,actions);return row;
 });
 $('progress-list').replaceChildren(...(rows.length?rows:[element('p','Aucun savoir-faire dans ce filtre pour le moment.','help')]));
}
$('progress-filter').addEventListener('change',renderProgress);
$('revision-chapter').addEventListener('change',renderProgress);
$('start-diagnostic').addEventListener('click',safe(()=>start(diagnostic(level,Number($('diagnostic-size').value),Math.random,Number($('revision-chapter').value)),'Diagnostic de '+levelLabel(level))));
$('start-adaptive').addEventListener('click',safe(()=>start(adaptive(state,level,localDay(),Math.random,Number($('revision-chapter').value)),'Révision ciblée')));
$('daily-revision').addEventListener('click',()=>showMode('revision',{focus:true}));
function renderDaily(restore=false){
 const day=localDay(),done=dailyResult(state,level,day);
 $('daily-date').textContent=niceDay(day);
 if(restore&&done)$('daily-chapter').value=String(done.chapter);
 $('daily-result').textContent=done?'Défi réalisé aujourd’hui : '+done.correct+' bonnes réponses sur 5'+(done.chapter?' (jusqu’au chapitre '+done.chapter+').':'.')+' Tu peux refaire une série sans cumuler de résultat.':'Le défi du jour n’a pas encore été réalisé.';
 $('start-daily').textContent=done?'M’entraîner à nouveau':'Commencer le défi';
}
$('start-daily').addEventListener('click',safe(()=>start(daily(level,localDay(),Number($('daily-chapter').value)),'Défi du '+niceDay(localDay()))));
// Sessions : enregistrer les réponses à la navigation ; aucune réponse
// n'est évaluée ni révélée avant la remise de la série.
function start(test,title,timed=false){
 if(current)throw Error('Une série est déjà en cours.');
 origin=mode;current=test;answers=test.exercises.map(emptyResponse);questionIndex=0;
 for(const t of tools)$('panel-'+t).hidden=true;
 $('plus-result').hidden=true;$('plus-session').hidden=false;lockNav(true);
 $('session-title').textContent=title;$('session-context').textContent=levelLabel(test.level)+' · '+test.exercises.length+' questions';
 $('plus-progress').max=test.exercises.length;deadline=timed?Date.now()+test.minutes*60000:0;
 $('session-timer').hidden=!timed;
 renderQuestion(true);
 if(timed){tick();if(current)clock=window.setInterval(tick,250);}
}
function stopClock(){if(clock!==null)window.clearInterval(clock);clock=null;deadline=0;}
function capture(){if(current)answers[questionIndex]=readFields($('plus-fields'),current.exercises[questionIndex].answer);}
function tick(){
 if(!current||!deadline)return;
 const left=Math.max(0,Math.ceil((deadline-Date.now())/1000)),m=Math.floor(left/60),s=left%60;
 $('session-timer').textContent='Temps restant : '+m+' min '+String(s).padStart(2,'0')+' s';
 if(left===0)finish(true);
}
function renderQuestion(focus=false){
 const ex=current.exercises[questionIndex],skill=curriculum[current.level].skills.find(s=>s.id===ex.id);
 $('plus-question-number').textContent='Question '+(questionIndex+1)+' sur '+current.exercises.length;
 $('plus-skill').textContent='Chapitre '+skill.chapter+' · '+skill.label;
 rich($('plus-question'),ex.question);renderFigure($('plus-figure'),ex);
 renderFormula($('plus-formula'),ex.formula,LYCEE_LEVELS.includes(current.level));
 renderFields($('plus-fields'),$('plus-help'),ex.answer,answers[questionIndex],'plus-response','plus-help');
 $('plus-prev').disabled=questionIndex===0;$('plus-next').textContent=questionIndex===answers.length-1?'Terminer la série':'Suivante';
 updateProgress();
 if(focus)$('plus-question').focus({preventScroll:true});
}
function updateProgress(){
 if(!current)return;
 const count=current.exercises.filter((ex,i)=>responseState(ex,answers[i])==='complete').length;
 $('plus-progress').value=count;$('plus-progress-label').textContent=count+' réponse'+(count!==1?'s':'')+' complète'+(count!==1?'s':'')+' sur '+answers.length;
}
$('plus-answer-form').addEventListener('input',()=>{capture();updateProgress();});
$('plus-answer-form').addEventListener('change',()=>{capture();updateProgress();});
$('plus-answer-form').addEventListener('submit',safe(e=>{
 e.preventDefault();if(!current)return;capture();if(questionIndex<answers.length-1){questionIndex++;renderQuestion(true);}else finish(false);
}));
$('plus-prev').addEventListener('click',safe(()=>{if(!current||questionIndex<=0)return;capture();questionIndex--;renderQuestion(true);}));
$('plus-finish').addEventListener('click',safe(()=>finish(false)));
$('leave-session').addEventListener('click',()=>{if(current&&window.confirm('Quitter la série ? Les réponses de cette série non remise seront perdues.'))showMode(origin,{focus:true});});
function finish(expired=false){
 if(!current)return;capture();
 const missing=current.exercises.filter((ex,i)=>responseState(ex,answers[i])!=='complete').length;
 if(!expired&&missing&&!window.confirm(missing+' réponse(s) incomplète(s) ou non valide(s). Terminer quand même ?'))return;
 const test=current,result=assessSession(test,answers);
 stopClock();current=null;answers=[];
 const repeat=test.kind==='daily'&&!!dailyResult(state,test.level,test.day);
 state=recordResult(state,test,result,test.day??localDay(),test.kind);save();
 $('plus-session').hidden=true;$('plus-result').hidden=false;
 $('plus-result-title').textContent='Bilan · '+levelLabel(test.level);
 $('plus-result-score').textContent=result.correct+' / '+result.total+' réponses justes';
 $('plus-result-detail').textContent=(hasGrade(test.level)&&['exam','diagnostic'].includes(test.kind)?'Score indicatif : '+(Math.round(result.score*10)/10).toLocaleString('fr-FR')+'/20. ':'')+result.wrong+' réponse(s) erronée(s) · '+result.unanswered+' sans réponse valide.';
 $('plus-result-message').textContent=(expired?'Temps écoulé. ':'')+(repeat?'Le défi avait déjà été réalisé aujourd’hui : ce nouvel essai ne modifie pas le suivi.':'Les réponses valides de cette série ont été prises en compte dans tes conseils de révision.');
 $('plus-competences').replaceChildren(...result.competences.competences.map(c=>{
  const row=element('article',undefined,'progress-row');row.append(element('strong',c.label),element('span',c.mastery.label,'progress-state'),element('span',c.correct+' / '+c.total+' questions · '+c.valid+' valide(s)','sub'));return row;
 }));
 $('plus-corrections').replaceChildren(...result.items.map((item,i)=>correctionCard(test.level,item,i)));
 $('plus-result-title').focus({preventScroll:true});
 lockNav(false);
 if(test.level!==level){level=test.level;syncLevel();} // les résultats correspondent au parcours de l'examen
}
function exerciseBody(node,ex,level){
 const q=element('p');rich(q,ex.question);node.append(q);
 const fig=element('figure',undefined,'math-figure');renderFigure(fig,ex);node.append(fig);
 const formula=element('div',undefined,'formula');renderFormula(formula,ex.formula,LYCEE_LEVELS.includes(level));node.append(formula);
}
function correctionCard(l,item,i){
 const ex=item.exercise,skill=curriculum[l].skills.find(s=>s.id===ex.id),box=element('details',undefined,'correction-card');
 const label=item.status==='correct'?'Juste':item.status==='wrong'?'À retravailler':'Sans réponse valide';
 box.append(element('summary',(i+1)+' · '+skill.label+' — '+label));exerciseBody(box,ex,l);
 const raw=element('p',undefined,'help');raw.append(document.createTextNode('Ta réponse : '));
 const fields=ex.answer.kind==='fields'?ex.answer.fields:[ex.answer];
 for(const [j,f] of fields.entries()){const value=element('span',(fields.length>1?f.label+' : ':'')+(item.raw[j]||'—'));raw.append(value,document.createTextNode(j===fields.length-1?'':' ; '));}
 box.append(raw);const steps=element('ol');renderSteps(steps,ex.steps);box.append(steps);
 const expected=element('div',undefined,'result');renderExpected(expected,ex.answer);box.append(expected);
 const actions=element('div',undefined,'exam-row');actions.append(link('Revoir le cours',course(l,ex.chapter)),link('Refaire un exercice',route(skill,l,ex.difficulty)));box.append(actions);return box;
}
$('result-revise').addEventListener('click',safe(()=>{mode='revision';start(adaptive(state,level,localDay(),Math.random,Number($('revision-chapter').value)),'Révision ciblée');}));
$('result-back').addEventListener('click',()=>showMode(origin,{focus:true}));

// Fiches et évaluations : sélection explicite, variantes et corrigés séparés.
function renderPaperControls(){
 const ch=Number($('paper-chapter').value)||0,skills=curriculum[level].skills.filter(s=>!ch||s.chapter===ch);
 const list=$('paper-skills'),old=[...list.querySelectorAll('input:checked')].map(x=>x.value);
 const existing=[...list.querySelectorAll('input')].map(x=>x.value);
 const changed=existing.join('|')!==skills.map(s=>s.id).join('|');
 if(!changed)return;
 list.replaceChildren(...skills.map(s=>{
  const l=element('label',undefined,'skill-check'),input=element('input');input.type='checkbox';input.value=s.id;input.checked=old.length===0||!existing.includes(s.id)||old.includes(s.id);
  l.append(input,element('span',s.chapter+' · '+s.label));return l;
 }));
}
$('paper-chapter').addEventListener('change',()=>{ $('paper-skills').replaceChildren();renderPaperControls();});
$('paper-select-all').addEventListener('click',()=>{for(const x of $('paper-skills').querySelectorAll('input'))x.checked=true;});
$('paper-select-none').addEventListener('click',()=>{for(const x of $('paper-skills').querySelectorAll('input'))x.checked=false;});
$('paper-form').addEventListener('submit',e=>{
 e.preventDefault();$('paper-feedback').textContent='';
 try{
  const diff=$('paper-difficulty').value;
  const ids=[...$('paper-skills').querySelectorAll('input:checked')].map(x=>x.value);
  if(!ids.length)throw Error('Sélectionne au moins un savoir-faire.');
  paper={...makePaper({level,skillIds:ids,size:Number($('paper-size').value),difficulty:diff==='mixte'?diff:Number(diff),variants:Number($('paper-variants').value)}),kind:$('paper-kind').value};
  const choices=paper.subjects.flatMap(s=>[option(s.name+'-subject','Sujet '+s.name),option(s.name+'-answer','Corrigé '+s.name)]);
  $('paper-view').replaceChildren(...choices);$('paper-view').value='A-subject';
  $('paper-preview').hidden=false;renderPaper();$('paper-preview-title').focus({preventScroll:true});
 }catch(err){
  paper=null;$('paper-preview').hidden=true;$('print-sheet').replaceChildren();
  $('paper-feedback').textContent=err.message;
 }
});
function paperAnswers(node,a,kind){
 if(a.kind==='choice'){
  const list=element('ul');for(const opt of a.options)list.append(element('li','□  '+opt));node.append(list);return;
 }
 for(const v of a.kind==='fields'?a.fields:[a]){
  const row=element('div',undefined,'paper-field');row.append(element('span',v.label+' :'),element('span',undefined,'paper-space'));node.append(row);
 }
 if(kind==='evaluation')node.append(element('div',undefined,'paper-space'),element('div',undefined,'paper-space'));
}
function renderPaper(){
 if(!paper)return;
 const [name,type]=$('paper-view').value.split('-'),subject=paper.subjects.find(x=>x.name===name),answer=type==='answer';
 if(!subject)throw Error('Document indisponible.');
 const head=element('header',undefined,'paper-head'),graded=hasGrade(paper.level)&&paper.kind==='evaluation';
 const title=(paper.kind==='evaluation'?'Évaluation':'Fiche d’exercices')+' — '+levelLabel(paper.level)+' — '+(answer?'Corrigé ':'Sujet ')+name;
 head.append(element('p','Mon cahier de maths'),element('h2',title),element('p',paper.size+' exercices · '+(paper.variants===2?'deux versions de même plan':'savoir-faire sélectionnés')));
 if(!answer)head.append(element('p','Nom : ................................................    Date : ........................'));
 if(graded)head.append(element('p','Barème proposé : 1 point par question, soit '+paper.size+' points à convertir sur 20. Tous les champs doivent être exacts.'));
 else if(paper.kind==='evaluation')head.append(element('p','Bilan par compétences : compétence principalement sollicitée indiquée pour chaque exercice. L’enseignant apprécie aussi les démarches et justifications.'));
 if(!answer)head.append(element('p','Cherche et rédige tes calculs sur la feuille ou sur ton cahier.','paper-instruction'));
 const blocks=subject.exercises.map((ex,i)=>{
  const skill=curriculum[paper.level].skills.find(s=>s.id===ex.id),block=element('article',undefined,'paper-question');
  block.append(element('h3',(i+1)+'. '+skill.label+(paper.kind==='evaluation'?' — '+paperMark(paper.level,ex):'')));
  exerciseBody(block,ex,paper.level);
  if(answer){const ol=element('ol');renderSteps(ol,ex.steps);block.append(ol);const res=element('div',undefined,'result');renderExpected(res,ex.answer);block.append(res);}
  else paperAnswers(block,ex.answer,paper.kind);
  // Les expressions longues restent d'un seul tenant ; une taille légèrement
  // réduite en impression est préférée à une coupure d'opération.
  for(const x of block.querySelectorAll('.math-inline,.math-line'))if(x.textContent.length>80)x.classList.add('compact-math');
  return block;
 });
 const extra=[];
 if(paper.kind==='evaluation'&&!hasGrade(paper.level)&&!answer){
  const grid=element('section',undefined,'paper-question');
  grid.append(element('h3','Bilan de l’enseignant par compétences'),element('p','Cocher le niveau observé en tenant compte aussi de la démarche et de la rédaction. Grille indicative, à adapter.'));
  for(const name of new Set(subject.exercises.map(ex=>paperMark(paper.level,ex)))){
   const row=element('div',undefined,'competence-print-row');row.append(element('strong',name));
   for(const label of ['Insuffisante','Fragile','Satisfaisante','Très bonne','Non évaluée'])row.append(element('span','□ '+label));
   grid.append(row);
  }
  grid.append(element('p','Observations : ..........................................................'));
  extra.push(grid);
 }
 $('print-sheet').replaceChildren(head,...blocks,...extra);
}
$('paper-view').addEventListener('change',safe(renderPaper));
$('print-paper').addEventListener('click',()=>{if(paper&&!$('paper-preview').hidden)window.print();});

// Banque d'erreurs : exemples et explications, pas de diagnostic automatique.
function renderErrors(){
 const ch=Number($('error-chapter').value)||0;
 const cards=ERRORS[level].filter(e=>!ch||e.chapter===ch).map(e=>{
  const card=element('article',undefined,'error-card'),skill=curriculum[level].skills.find(s=>s.id===e.skillId);
  card.append(element('p','Chapitre '+e.chapter,'level-kicker'),element('h3',e.title));
  const wrong=element('p',undefined,'wrong-block');wrong.append(element('strong','Erreur à repérer : '));const text=element('span');rich(text,e.error);wrong.append(text);card.append(wrong);
  const detail=element('details'),fix=element('p',undefined,'fix-block');rich(fix,e.correction);detail.append(element('summary','Comprendre et corriger'),fix);card.append(detail);
  card.append(link('M’entraîner sur ce savoir-faire',route(skill,level,0)));return card;
 });
 $('error-list').replaceChildren(...(cards.length?cards:[element('p','Aucune erreur type rédigée pour ce chapitre pour le moment. Tu peux choisir un autre chapitre ou accéder aux exercices du cahier.','help')]));
}
$('error-chapter').addEventListener('change',renderErrors);

// Examens : sélectionner l'épreuve indépendamment du niveau précédent.
function renderExam(){
 const l=$('exam-level').value||'3e',data=EXAMS[l];if(!data)return;
 $('exam-name').textContent=data.title;$('exam-note').textContent=data.note;
 $('exam-time-help').textContent=data.duration+' minutes sont proposées pour ces 10 questions. Ce chronomètre n’est pas le barème ni la durée d’un sujet complet.';
 $('exam-theme').href='test.html?niveau='+encodeURIComponent(l);$('exam-source').href=data.source;
 const links=element('div',undefined,'exam-links');
 if(l==='3e'){
  links.append(link('Sujet blanc original du cahier et corrigé','brevet-blanc.html'),link('Sujet officiel de brevet — session 2026 (PDF)','https://www.education.gouv.fr/sites/default/files/document/diplome-national-du-brevet-2026-mathematiques-serie-generale-518132.pdf'),link('Liste indicative officielle des automatismes','https://eduscol.education.gouv.fr/sites/default/files/document/liste-indicative-dautomatismes-pour-le-dnbpdf-116340.pdf'));
 }else{
  for(let i=1;i<=data.count;i++){
   const row=element('div',undefined,'exam-row'),base='../sujets-bac/'+data.folder+'/sujet'+i;
   row.append(element('strong','Sujet '+i),link('Énoncé PDF',base+'-enonce.pdf'),link('Corrigé PDF',base+'-corrige.pdf'));links.append(row);
  }
  links.append(link('Tous les sujets du cahier','../sujets-bac/'));
 }
 $('exam-papers').replaceChildren(links);
}
$('exam-level').addEventListener('change',renderExam);
$('start-exam').addEventListener('click',safe(()=>{const l=$('exam-level').value;start(examSession(l),EXAMS[l].title,$('exam-timed').checked);}));

syncLevel();showMode(mode);
