import {LEVELS,DIFFICULTIES,curriculum} from './catalogue.mjs';
import {createTest,emptyResponse,evaluateTest,responseState,TEST_SIZES,MIXED} from './moteur-test.mjs';
import {element,option,math,rich,renderFormula,renderFields,readFields,renderSteps,renderExpected} from './rendu.mjs';
const $=id=>document.getElementById(id);
const gradeSelect=$('test-grade'),chapterSelect=$('test-chapter'),levelSelect=$('test-level'),sizeSelect=$('test-size'),fields=$('test-answer-fields');
const params=new URLSearchParams(location.search);
let test=null,responses=[],position=0,phase='config',confirmIntent=null,detailNodes=[];
gradeSelect.append(...LEVELS.map(l=>option(l,l)));gradeSelect.value=LEVELS.includes(params.get('niveau'))?params.get('niveau'):'6e';
function fillChapters(preferred=0){
 const level=gradeSelect.value,{chapters}=curriculum[level];
 chapterSelect.replaceChildren(option(0,'Tous les chapitres'),...chapters.map((name,i)=>option(i+1,(i+1)+' · '+name)));
 chapterSelect.value=String(Number.isInteger(preferred)&&preferred>=1&&preferred<=chapters.length?preferred:0);
 $('test-hero-title').textContent='Je me teste en '+level;$('test-crumb').textContent='Test de '+level;$('test-cahier-link').textContent='Cahier de '+level;$('test-cahier-link').href='../#'+level;
 document.title='Je me teste en '+level+' – Mon cahier de maths';
}
levelSelect.append(option(MIXED,'Variée (les trois niveaux)'),...DIFFICULTIES.map((name,i)=>option(i,name)));
fillChapters(Number(params.get('chapitre')));
levelSelect.value=MIXED;
function fillSizes(preferred=10){
 const all=chapterSelect.value==='0',sizes=TEST_SIZES.filter(n=>all||n!==40);
 sizeSelect.replaceChildren(...sizes.map(n=>option(n,n===40?'40 questions ('+curriculum[gradeSelect.value].skills.length+' savoir-faire couverts)':n+' questions')));
 sizeSelect.value=String(sizes.includes(Number(preferred))?preferred:20);
 scopeHint();
}
function scopeHint(){
 const n=Number(sizeSelect.value),all=chapterSelect.value==='0',level=gradeSelect.value,c=curriculum[level];
 const href='index.html?niveau='+level+(all?'':'&chapitre='+chapterSelect.value);$('train-link').href=href;$('result-train-link').href=href;
 $('scope-help').textContent=all?(n===40?'Le test couvre les '+c.skills.length+' savoir-faire disponibles en '+level+'.':'Le test sélectionne des notions parmi les '+c.chapters.length+' chapitres. Pour les couvrir tous, choisis 20 ou 40 questions.'):'Le test répartit les questions entre les savoir-faire de ce chapitre, selon les énoncés disponibles.';
}
function choices(){const raw=levelSelect.value;return {level:gradeSelect.value,chapter:Number(chapterSelect.value),difficulty:raw===MIXED?MIXED:Number(raw),size:Number(sizeSelect.value)};}
function context(){return test.chapter?test.level+' · Chapitre '+test.chapter+' · '+curriculum[test.level].chapters[test.chapter-1]:test.level+' · Tous les chapitres';}
function difficultyText(d){return d===MIXED?'Difficulté variée':DIFFICULTIES[d];}
function showPhase(name){phase=name;$('config').hidden=name!=='config';$('active-test').hidden=name!=='active';$('test-results').hidden=name!=='results';}
function configure(focus=true){test=null;responses=[];detailNodes=[];confirmIntent=null;$('correction-list').replaceChildren();$('test-confirm').hidden=true;$('test-question-layout').hidden=false;$('config-feedback').textContent='';showPhase('config');if(focus)$('config-title').focus();}
function begin(settings){
 let next;
 try{next=createTest(settings);}catch(e){configure();$('config-feedback').textContent=e.message;return;}
 test=next;responses=test.exercises.map(emptyResponse);position=0;confirmIntent=null;detailNodes=[];$('correction-list').replaceChildren();$('test-context').textContent=context();$('test-title').textContent=difficultyText(test.difficulty)+' · '+test.size+' questions';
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
 const ex=test.exercises[position];$('test-question-number').textContent='Question '+(position+1)+' sur '+test.size;
 $('test-skill').textContent=ex.label;rich($('test-question'),ex.question);renderFormula($('test-formula'),ex.formula);renderFields(fields,$('test-format-help'),ex.answer,responses[position],'test-response','test-format-help');
 $('prev-question').disabled=position===0;$('next-question').textContent=position===test.size-1?'Terminer le test':'Suivante →';
 $('question-nav').replaceChildren(...test.exercises.map((_,i)=>{const b=element('button',String(i+1));b.type='button';b.addEventListener('click',()=>go(i));return b;}));updateProgress();$('test-question').focus();
}
function go(i){if(phase!=='active'||confirmIntent||i<0||i>=test.size)return;save();position=i;renderQuestion();}
function ask(intent){
 if(phase!=='active')return;save();confirmIntent=intent;
 const incomplete=states().filter(s=>s!=='complete').length;
 $('confirm-title').textContent=intent==='quit'?'Quitter le test ?':'Terminer le test ?';
 $('confirm-text').textContent=intent==='quit'?'Tes réponses seront perdues et aucun résultat ne sera calculé.':incomplete?'Il reste '+incomplete+' question(s) sans réponse complète ou au format valide. Elles compteront 0 point. Après validation, tu ne pourras plus modifier tes réponses.':'Tu as renseigné toutes les réponses. Après validation, tu découvriras ta note et les corrigés ; tu ne pourras plus modifier tes réponses.';
 $('accept-confirm').textContent=intent==='quit'?'Quitter le test':'Valider et voir ma note';$('test-question-layout').hidden=true;$('test-confirm').hidden=false;$('confirm-title').focus();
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
   else p.append(document.createTextNode(value));
   node.append(p);
 }
}
function correction(item,index){
 const ex=item.exercise,details=element('details',undefined,'test-correction'),summary=element('summary');
 summary.append(document.createTextNode('Question '+(index+1)+' · '+ex.label));const status=element('span',statusLabel[item.status]+' · '+item.point+'/1','test-status');status.dataset.status=item.status;
 // Le statut est indiqué en toutes lettres, pas uniquement par une couleur.
 summary.append(status);details.append(summary);
 const body=element('div',undefined,'correction-body'),question=element('p',undefined,'question'),formula=element('div',undefined,'formula');rich(question,ex.question);renderFormula(formula,ex.formula);body.append(question,formula);
 const pupil=element('div',undefined,'pupil-response');pupilAnswer(pupil,ex.answer,item.raw);body.append(pupil);
 const sol=element('section',undefined,'solution'),ol=element('ol'),expected=element('div',undefined,'result');sol.append(element('h3','Correction détaillée'));renderSteps(ol,ex.steps);renderExpected(expected,ex.answer,'Réponse attendue : ');sol.append(ol,expected);body.append(sol);
 const course=element('a','Revoir cette notion','test-course-link');course.href='index.html?niveau='+ex.level+'&chapitre='+ex.chapter+'&notion='+encodeURIComponent(ex.id)+'&difficulte='+ex.difficulty;body.append(course);details.append(body);return details;
}
function finish(){
 const result=evaluateTest(test,responses);confirmIntent=null;$('test-confirm').hidden=true;
 $('result-context').textContent=context()+' · '+difficultyText(test.difficulty);
 $('test-score').textContent=result.score.toLocaleString('fr-FR',{maximumFractionDigits:2})+' / 20';
 $('score-message').textContent=result.correct+' sur '+result.total+' questions réussies.'+(result.correct===result.total?' Bravo !':' Relis les corrigés pour progresser.');
 $('score-correct').textContent=result.correct;$('score-wrong').textContent=result.wrong;$('score-unanswered').textContent=result.unanswered;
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
fillSizes();configure(false);

