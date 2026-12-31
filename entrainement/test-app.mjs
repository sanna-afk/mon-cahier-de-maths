import {renderFigure} from './figures.mjs';
import {LEVELS,LYCEE_LEVELS,levelLabel,hasGrade,DIFFICULTIES,curriculum} from './catalogue.mjs';
import {createTest,emptyResponse,evaluateTest,responseState,TEST_SIZES,MIXED} from './moteur-test.mjs';
import {competenceReport,competenceFor,ajouter,bilanCumule,MEMOIRE,MIN_VALID_RESPONSES,MASTERY} from './competences.mjs';
import {element,option,math,rich,renderFormula,renderFields,readFields,renderSteps,renderExpected} from './rendu.mjs';
const $=id=>document.getElementById(id);
const gradeSelect=$('test-grade'),chapterSelect=$('test-chapter'),levelSelect=$('test-level'),sizeSelect=$('test-size'),fields=$('test-answer-fields');
const params=new URLSearchParams(location.search);
$('mastery-intro').textContent='Le site regarde les '+MEMOIRE+' dernières réponses de chaque savoir-faire, dans tous tes tests. Il faut au moins '+MIN_VALID_RESPONSES+' réponses dans une compétence pour voir un résultat. Les questions laissées sans réponse ne comptent pas. Ensuite, le résultat dépend de la part de réponses justes :';
$('mastery-thresholds').replaceChildren(...MASTERY.map((m,i)=>{
 const next=MASTERY[i+1],range=i===0?'Moins de '+next.min+' %':next?'De '+m.min+' % à moins de '+next.min+' %':'À partir de '+m.min+' %';
 return element('li',range+' : '+m.label.toLowerCase()+'.');
}));
let test=null,responses=[],position=0,phase='config',confirmIntent=null,detailNodes=[];
gradeSelect.append(...LEVELS.map(l=>option(l,levelLabel(l))));gradeSelect.value=LEVELS.includes(params.get('niveau'))?params.get('niveau'):'6e';
if(LEVELS.length===1)for(const n of [gradeSelect,gradeSelect.labels[0]])n.hidden=true;
function fillChapters(preferred=0){
 const level=gradeSelect.value,{chapters}=curriculum[level];
 chapterSelect.replaceChildren(option(0,'Tous les chapitres'),...chapters.map((name,i)=>option(i+1,(i+1)+' · '+name)));
 chapterSelect.value=String(Number.isInteger(preferred)&&preferred>=1&&preferred<=chapters.length?preferred:0);
 $('test-hero-title').textContent='Je me teste en '+levelLabel(level);$('test-crumb').textContent='Test de '+levelLabel(level);$('test-cahier-link').textContent='Cahier de '+levelLabel(level);$('test-cahier-link').href='../#'+level;
 document.title='Je me teste en '+levelLabel(level)+' – Mon cahier de maths';
 const graded=hasGrade(level);
 $('test-hero-description').textContent=graded?'Réponds aux questions à ton rythme, puis découvre ta note sur 20, les savoir-faire à revoir et les corrections détaillées.':'Réponds aux questions à ton rythme, puis découvre ton bilan et les corrections détaillées.';
 $('evaluation-rule').textContent=graded?'Chaque question vaut le même nombre de points. Lorsqu’il y a plusieurs champs, ils doivent tous être justes.':'Une question est réussie si la réponse est juste. Lorsqu’il y a plusieurs champs, ils doivent tous être justes.';
 $('evaluation-explanation').textContent=graded?'À la fin, tu vois aussi les savoir-faire à revoir.':'Tes résultats par compétence s’ajoutent d’un test à l’autre.';
}
levelSelect.append(option(MIXED,'Variée (les trois niveaux)'),...DIFFICULTIES.map((name,i)=>option(i,name)));
fillChapters(Number(params.get('chapitre')));
levelSelect.value=MIXED;
function fillSizes(preferred=10){
 const all=chapterSelect.value==='0',sizes=TEST_SIZES.filter(n=>all||n!==40);
 sizeSelect.replaceChildren(...sizes.map(n=>option(n,n+' questions')));
 sizeSelect.value=String(sizes.includes(Number(preferred))?preferred:20);
 scopeHint();
}
function scopeHint(){
 const n=Number(sizeSelect.value),all=chapterSelect.value==='0',level=gradeSelect.value,c=curriculum[level];
 const href='index.html?niveau='+level+(all?'':'&chapitre='+chapterSelect.value);$('train-link').href=href;$('result-train-link').href=href;
 $('scope-help').textContent=all?(n>=c.skills.length?'Le test couvre les '+c.skills.length+' savoir-faire disponibles en '+levelLabel(level)+'.':'Le test sélectionne des notions parmi les '+c.chapters.length+' chapitres. Pour les couvrir tous, choisis '+(c.chapters.length>20?40:20)+' questions ou plus.'):'Le test répartit les questions entre les savoir-faire de ce chapitre, selon les énoncés disponibles.';
}
function choices(){const raw=levelSelect.value;return {level:gradeSelect.value,chapter:Number(chapterSelect.value),difficulty:raw===MIXED?MIXED:Number(raw),size:Number(sizeSelect.value)};}
function context(){return test.chapter?levelLabel(test.level)+' · Chapitre '+test.chapter+' · '+curriculum[test.level].chapters[test.chapter-1]:levelLabel(test.level)+' · Tous les chapitres';}
function difficultyText(d){return d===MIXED?'Difficulté variée':DIFFICULTIES[d];}
function showPhase(name){phase=name;$('config').hidden=name!=='config';$('active-test').hidden=name!=='active';$('test-results').hidden=name!=='results';}
function clearResults(){$('competence-list').replaceChildren();$('skill-bilan-list').replaceChildren();$('test-score').textContent='';$('test-score').hidden=true;}
function configure(focus=true){test=null;responses=[];detailNodes=[];confirmIntent=null;clearResults();$('correction-list').replaceChildren();$('test-confirm').hidden=true;$('test-question-layout').hidden=false;$('config-feedback').textContent='';showPhase('config');if(focus)$('config-title').focus();}
function begin(settings){
 let next;
 try{next=createTest(settings);}catch(e){configure();$('config-feedback').textContent=e.message;return;}
 test=next;clearResults();responses=test.exercises.map(emptyResponse);position=0;confirmIntent=null;detailNodes=[];$('correction-list').replaceChildren();$('test-context').textContent=context();$('test-title').textContent=difficultyText(test.difficulty)+' · '+test.size+' questions';
 $('test-confirm').hidden=true;$('test-question-layout').hidden=false;showPhase('active');renderQuestion();
}
function save(){if(phase==='active'&&!confirmIntent)responses[position]=readFields(fields,test.exercises[position].answer);}
function states(){return test.exercises.map((ex,i)=>responseState(ex,responses[i]));}
function updateProgress(){
 const data=states(),done=data.filter(x=>x==='complete').length;
 $('test-progress-bar').max=test.size;$('test-progress-bar').value=done;
 $('progress-label').textContent=done+' / '+test.size+' réponses renseignées';
 const state=data[position];$('test-format-status').textContent=state==='invalid'?'Vérifie le format de ta réponse (par exemple 0,5 ou 1/2).':state==='partial'?'Il manque une partie de ta réponse.':'';
 for(const [i,b] of $('question-nav').querySelectorAll('button').entries()){
   b.dataset.state=data[i];b.textContent=String(i+1)+(data[i]==='complete'?' ✓':data[i]==='invalid'||data[i]==='partial'?' –':'');
   b.setAttribute('aria-label','Question '+(i+1)+' : '+({empty:'non renseignée',partial:'incomplète',invalid:'format invalide',complete:'renseignée'}[data[i]]));
   if(i===position)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
 }
}
function renderQuestion(){
 const ex=test.exercises[position];$('test-question-number').textContent='Question '+(position+1)+' sur '+test.size+' · '+DIFFICULTIES[ex.difficulty];
 $('test-skill').textContent=ex.label;rich($('test-question'),ex.question);renderFigure($('test-figure'),ex);renderFormula($('test-formula'),ex.formula,LYCEE_LEVELS.includes(ex.level));renderFields(fields,$('test-format-help'),ex.answer,responses[position],'test-response','test-format-help');
 $('prev-question').disabled=position===0;$('next-question').textContent=position===test.size-1?'Terminer le test':'Suivante →';
 $('question-nav').replaceChildren(...test.exercises.map((_,i)=>{const b=element('button',String(i+1));b.type='button';b.addEventListener('click',()=>go(i));return b;}));updateProgress();$('test-question').focus();
}
function go(i){if(phase!=='active'||confirmIntent||i<0||i>=test.size)return;save();position=i;renderQuestion();}
function ask(intent){
 if(phase!=='active')return;save();confirmIntent=intent;
 const incomplete=states().filter(s=>s!=='complete').length;
 $('confirm-title').textContent=intent==='quit'?'Quitter le test ?':'Terminer le test ?';
 const graded=hasGrade(test.level),resultName=graded?'ta note sur 20 et les corrigés':'ton bilan de compétences et les corrigés';
 $('confirm-text').textContent=intent==='quit'?'Tes réponses seront perdues et aucun résultat ne sera calculé.':incomplete?'Il reste '+incomplete+' question(s) sans réponse complète ou au format valide. '+(graded?'Elles compteront 0 point. ':'Elles ne seront pas comptées comme réussies. ')+'Après validation, tu ne pourras plus modifier tes réponses.':'Tu as renseigné toutes les réponses. Après validation, tu découvriras '+resultName+' ; tu ne pourras plus modifier tes réponses.';
 $('accept-confirm').textContent=intent==='quit'?'Quitter le test':graded?'Valider et voir ma note':'Valider et voir mon bilan';$('test-question-layout').hidden=true;$('test-confirm').hidden=false;$('confirm-title').focus();
}
function cancel(){if(!confirmIntent)return;confirmIntent=null;$('test-confirm').hidden=true;$('test-question-layout').hidden=false;renderQuestion();}
const statusLabel={correct:'Juste',wrong:'Fausse',empty:'Non répondue',partial:'Incomplète',invalid:'Format invalide'};
function pupilAnswer(node,answer,raw){
 node.append(element('strong','Ta réponse : '));const fs=answer.kind==='fields'?answer.fields:[answer];
 for(const [i,f] of fs.entries()){
   const p=element('p'),value=raw[i]?.trim()||'';
   if(answer.kind==='fields')p.append(document.createTextNode(f.label+' : '));
   if(!value)p.append(document.createTextNode('—'));
   else if(f.kind==='number'&&responseState({answer:f},[value])==='complete')math(p,value);
   else if(/[A-Z]{2}\/[A-Z]{2}(?![A-Z(])/.test(value))math(p,value);else p.append(document.createTextNode(value));
   node.append(p);
 }
}
function correction(item,index){
 const ex=item.exercise,details=element('details',undefined,'test-correction'),summary=element('summary');
 summary.append(document.createTextNode('Question '+(index+1)+' · '+ex.label));const status=element('span',statusLabel[item.status]+(hasGrade(test.level)?' · '+item.point+'/1':''),'test-status');status.dataset.status=item.status;
 // Le statut est indiqué en toutes lettres, pas uniquement par une couleur.
 summary.append(status);details.append(summary);
 const body=element('div',undefined,'correction-body'),question=element('p',undefined,'question'),formula=element('div',undefined,'formula');rich(question,ex.question);renderFormula(formula,ex.formula,LYCEE_LEVELS.includes(ex.level));const figure=element('figure',undefined,'math-figure');renderFigure(figure,ex);const comp=competenceFor(test.level,ex.id);if(comp)body.append(element('p',(comp.id==='cours'?'':'Compétence travaillée : ')+comp.label,'help'));body.append(question,figure,formula);
 const pupil=element('div',undefined,'pupil-response');pupilAnswer(pupil,ex.answer,item.raw);body.append(pupil);
 const sol=element('section',undefined,'solution'),ol=element('ol'),expected=element('div',undefined,'result');sol.append(element('h3','Correction détaillée'));renderSteps(ol,ex.steps);renderExpected(expected,ex.answer,'Réponse attendue : ');sol.append(ol,expected);body.append(sol);
 const course=element('a','Revoir cette notion','test-course-link');course.href='index.html?niveau='+ex.level+'&chapitre='+ex.chapter+'&notion='+encodeURIComponent(ex.id)+'&difficulte='+ex.difficulty;body.append(course);details.append(body);return details;
}
// Réponses des tests gardées sur cet appareil seulement (comme les coches du cahier).
const CLE='mg-tests';
function lire(){try{const x=JSON.parse(localStorage.getItem(CLE)||'{}');return x&&typeof x==='object'?x:{};}catch{return {};}}
function ecrire(x){try{localStorage.setItem(CLE,JSON.stringify(x));}catch{/* le bilan du test reste affiché */}}
let memoire=lire();
function renderCompetences(){
 const tout=bilanCumule(test.level,memoire[test.level]),vues=tout.filter(c=>c.total),noms=l=>l.map(c=>c.label).join(', ').replace(/, ([^,]*)$/,' et $1');
 const cards=vues.map(c=>{
  const card=element('article',undefined,'competence-card'),cours=c.id==='cours',manque=MIN_VALID_RESPONSES-c.total;
  card.dataset.mastery=cours||manque>0?'':c.mastery.id;
  card.append(element('h3',c.label),element('p',cours?'Hors compétences':manque>0?'Encore '+manque+' réponse'+(manque>1?'s':'')+' pour voir ton résultat':c.mastery.label,'mastery-label'),element('p','Réussies : '+c.correct+' sur '+c.total,'competence-count'));
  const jauge=element('div',undefined,'jauge'),plein=element('div',undefined,'jauge-plein');
  jauge.setAttribute('role','img');jauge.setAttribute('aria-label',c.label+' : '+c.correct+' questions réussies sur '+c.total);
  if(cours||manque>0)jauge.dataset.neutre='';
  plein.style.clipPath='inset(0 '+(100-100*c.correct/c.total)+'% 0 0)';jauge.append(plein);
  card.append(jauge,element('p',c.description,'help'));return card;
 });
 $('competence-list').replaceChildren(...cards);$('competence-vide').hidden=vues.length>0;
 const absentes=tout.filter(c=>!c.total&&['chercher','modeliser','representer','calculer'].includes(c.id));
 $('competence-reste').textContent=(absentes.length?'Pas encore travaillée'+(absentes.length>1?'s':'')+' : '+noms(absentes)+'. Fais des tests sur d’autres chapitres. ':'')+'Raisonner et Communiquer se travaillent sur le cahier : un test en ligne ne voit que ta réponse finale.';
}
function renderSkillBilan(report){
 const groups=[
  {id:'revoir',label:'À retravailler',skills:report.skills.filter(s=>s.wrong>0)},
  {id:'completer',label:'À compléter',skills:report.skills.filter(s=>s.wrong===0&&s.unanswered>0)},
  {id:'reussis',label:'Réussis dans ce test',skills:report.skills.filter(s=>s.correct===s.total)}
 ];
 const nodes=[];
 for(const group of groups){
  if(!group.skills.length)continue;
  const details=element('details',undefined,'skill-group');details.dataset.group=group.id;details.open=group.id!=='reussis';
  details.append(element('summary',group.label+' ('+group.skills.length+')'));
  const list=element('ul',undefined,'skill-list');
  for(const s of group.skills){
   const row=element('li'),link=element('a',s.label);
   link.href='index.html?niveau='+test.level+'&chapitre='+s.chapter+'&notion='+encodeURIComponent(s.id);
   const count='Réussies : '+s.correct+' sur '+s.total+(s.unanswered?' · '+s.unanswered+' sans réponse valide':'');
   row.append(link,element('p',count,'help'));list.append(row);
  }
  details.append(list);nodes.push(details);
 }
 if(groups[2].skills.length===report.skills.length)nodes.unshift(element('p','Tu as réussi tous les savoir-faire proposés dans ce test !','help'));
 $('skill-bilan-list').replaceChildren(...nodes);
}
function finish(){
 const result=evaluateTest(test,responses);confirmIntent=null;$('test-confirm').hidden=true;
 $('result-context').textContent=context()+' · '+difficultyText(test.difficulty);
 const graded=hasGrade(test.level);$('test-score').hidden=!graded;
 $('test-score').textContent=graded?result.score.toLocaleString('fr-FR',{maximumFractionDigits:2})+' / 20':'';
 $('results-title').textContent=graded?'Ta note':'Ton bilan';
 $('score-message').textContent='Questions réussies : '+result.correct+' sur '+result.total+'.'+(result.correct===result.total?' Bravo !':' Relis les corrigés pour progresser.');
 $('score-correct').textContent=result.correct;$('score-wrong').textContent=result.wrong;$('score-unanswered').textContent=result.unanswered;
 const report=competenceReport(test.level,result.items);$('competence-bilan').hidden=graded;
 if(!graded){memoire=lire();memoire[test.level]=ajouter(memoire[test.level],result.items);ecrire(memoire);renderCompetences();}renderSkillBilan(report);
 detailNodes=result.items.map(correction);$('correction-list').replaceChildren(...detailNodes);$('toggle-corrections').textContent='Tout afficher';showPhase('results');$('results-title').focus();
}
gradeSelect.addEventListener('change',()=>{if(phase==='config'){fillChapters();fillSizes(Number(sizeSelect.value));}});
chapterSelect.addEventListener('change',()=>fillSizes(Number(sizeSelect.value)));sizeSelect.addEventListener('change',scopeHint);
$('test-config-form').addEventListener('submit',e=>{e.preventDefault();if(phase==='config')begin(choices());});
for(const type of ['input','change'])fields.addEventListener(type,()=>{if(phase==='active'&&!confirmIntent){save();updateProgress();}});
$('test-answer-form').addEventListener('submit',e=>{e.preventDefault();if(phase==='active'&&!confirmIntent){if(position===test.size-1)ask('finish');else go(position+1);}});
$('prev-question').addEventListener('click',()=>go(position-1));$('finish-test').addEventListener('click',()=>ask('finish'));$('quit-test').addEventListener('click',()=>ask('quit'));
$('cancel-confirm').addEventListener('click',cancel);$('accept-confirm').addEventListener('click',()=>{if(confirmIntent==='quit')configure();else if(confirmIntent==='finish')finish();});
$('new-config').addEventListener('click',()=>configure());$('retry-test').addEventListener('click',()=>{if(phase==='results')begin({level:test.level,chapter:test.chapter,difficulty:test.difficulty,size:test.size});});
$('toggle-corrections').addEventListener('click',()=>{const open=detailNodes.some(node=>!node.open);for(const node of detailNodes)node.open=open;$('toggle-corrections').textContent=open?'Tout masquer':'Tout afficher';});
// Garder le libellé cohérent si l'élève ouvre ou ferme chaque corrigé.
$('correction-list').addEventListener('toggle',()=>{$('toggle-corrections').textContent=detailNodes.every(node=>node.open)?'Tout masquer':'Tout afficher';},true);
$('oublier').addEventListener('click',()=>{memoire=lire();memoire[test.level]={};ecrire(memoire);renderCompetences();$('competence-title').focus();});
fillSizes();configure(false);



