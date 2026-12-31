import {renderFigure} from './figures.mjs';
import {LEVELS,LYCEE_LEVELS,levelLabel,hasGrade,DIFFICULTIES,curriculum,generateFor} from './catalogue.mjs';
import {grade} from './moteur.mjs';
import {element,option,rich,renderFormula,renderFields,readFields,renderSteps,renderExpected} from './rendu.mjs';
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
const chapterSelect=$('chapter'),skillSelect=$('skill'),difficultyList=$('difficulty-list'),fields=$('answer-fields'),feedback=$('feedback');
const levelSelect=$('level-choice');
let level=LEVELS.includes(params.get('niveau'))?params.get('niveau'):'6e';
let {chapters:CHAPTERS,skills:SKILLS}=curriculum[level];
const initChapter=Number(params.get('chapitre'));
let chapter=Number.isInteger(initChapter)&&initChapter>=1&&initChapter<=CHAPTERS.length?initChapter:1;
let skill=SKILLS.find(x=>x.id===params.get('notion')&&x.chapter===chapter)||SKILLS.find(x=>x.chapter===chapter);
let diff=/^[012]$/.test(params.get('difficulte')??'')?Number(params.get('difficulte')):1;
let exercise,phase='open',count=0,correct=0,revealed=0;
levelSelect.append(...LEVELS.map(l=>option(l,levelLabel(l))));levelSelect.value=level;
if(LEVELS.length===1)for(const n of [levelSelect,levelSelect.labels[0]])n.hidden=true;
function fillChapters(){chapterSelect.replaceChildren(...CHAPTERS.map((name,i)=>option(i+1,(i+1)+' · '+name)));}
fillChapters();
DIFFICULTIES.forEach((name,i)=>{const b=element('button',name);b.type='button';b.dataset.diff=String(i);b.addEventListener('click',()=>{if(diff!==i){diff=i;renderControls();start();}});difficultyList.append(b);});
function renderControls(){
 chapterSelect.value=String(chapter);
 skillSelect.replaceChildren(...SKILLS.filter(x=>x.chapter===chapter).map(x=>option(x.id,x.label)));
 skillSelect.value=skill.id;
 for(const b of difficultyList.querySelectorAll('button'))b.setAttribute('aria-pressed',String(Number(b.dataset.diff)===diff));
 $('chapter-label').textContent=levelLabel(level)+' · Chapitre '+chapter+' · '+CHAPTERS[chapter-1];
 $('hero-title').textContent='Je m’entraîne en '+levelLabel(level);
 $('crumb-current').textContent='Je m’entraîne en '+levelLabel(level);
 $('cahier-link').textContent='Cahier de '+levelLabel(level);
 $('cahier-link').href='../#'+level;
 document.title='Je m’entraîne en '+levelLabel(level)+' – Mon cahier de maths';
 $('skill-title').textContent=skill.label;
 $('course-link').href='../#'+level+'-'+String(chapter).padStart(2,'0');
 $('test-link').href='test.html?niveau='+level+'&chapitre='+chapter;
 $('hero-test-link').href=$('test-link').href;
 $('hero-test-link').textContent=hasGrade(level)?'Faire un test et obtenir ma note sur 20':'Faire un test et découvrir mon bilan de compétences';
 // Le choix reste dans la page : aucune requête, aucun compte, aucun stockage.
}
levelSelect.addEventListener('change',()=>{if(!LEVELS.includes(levelSelect.value))return;level=levelSelect.value;({chapters:CHAPTERS,skills:SKILLS}=curriculum[level]);chapter=1;skill=SKILLS[0];count=0;correct=0;revealed=0;exercise=null;fillChapters();updateCounter();renderControls();start();});
chapterSelect.addEventListener('change',()=>{chapter=Number(chapterSelect.value);skill=SKILLS.find(x=>x.chapter===chapter);renderControls();start();});
skillSelect.addEventListener('change',()=>{skill=SKILLS.find(x=>x.id===skillSelect.value)||skill;renderControls();start();});
// Bilan de la séance : par savoir-faire, exercices réussis ou corrigés consultés.
const seance=new Map();let faits=0;
function noter(ok){const x=seance.get(skill.id)??{label:skill.label,ok:0,vus:0};ok?x.ok++:x.vus++;seance.set(skill.id,x);faits++;}
function pause(auto){
 $('pause-title').textContent=auto?'Tu as fait '+faits+' exercices : on fait une pause ?':'Mon bilan d’entraînement';
 $('pause-text').textContent=faits?'Exercices réussis : '+correct+' sur '+faits+'.':'Tu n’as pas encore terminé d’exercice.';
 $('pause-list').replaceChildren(...[...seance.values()].map(x=>element('li',x.label+' : '+x.ok+' sur '+(x.ok+x.vus)+(x.vus>x.ok?'. À revoir dans le cours.':'.'))));
 $('pause-test').href='test.html?niveau='+level+'&chapitre='+chapter;
 $('pause').hidden=false;$('exercise').hidden=true;$('stop').hidden=true;$('pause-title').focus();
}
function reprendre(){$('pause').hidden=true;$('exercise').hidden=false;$('stop').hidden=false;}
function updateCounter(){$('count-correct').textContent=correct;$('count-revealed').textContent=revealed;}
function showFeedback(g){feedback.textContent=g.message;feedback.dataset.status=g.status;}
function lock(){for(const input of fields.querySelectorAll('input'))input.disabled=true;$('verify').disabled=true;$('hint').disabled=true;}
function showSolution(){
 renderSteps($('solution-steps'),exercise.steps);
 renderExpected($('result'),exercise.answer);
 $('solution').hidden=false;$('reveal').textContent='Masquer le corrigé';$('reveal').setAttribute('aria-expanded','true');
}
function hideSolution(){$('solution').hidden=true;$('reveal').textContent='Voir le corrigé';$('reveal').setAttribute('aria-expanded','false');}
function fingerprint(x){return x.id+'|'+x.question+'|'+x.formula+'|'+JSON.stringify(x.answer);}
function start(focus=false){
 reprendre();
 let next=generateFor(level,skill.id,diff);
 for(let i=0;i<16&&exercise&&fingerprint(next)===fingerprint(exercise);i++)next=generateFor(level,skill.id,diff);
 exercise=next;phase='open';count++;
 $('exercise-count').textContent='Exercice '+count;rich($('question-title'),exercise.question);renderFigure($('exercise-figure'),exercise);renderFormula($('formula'),exercise.formula,LYCEE_LEVELS.includes(exercise.level));renderFields(fields,$('format-help'),exercise.answer);
 feedback.textContent='';feedback.removeAttribute('data-status');$('hint-box').hidden=true;$('hint').setAttribute('aria-expanded','false');$('hint').textContent='Un indice';rich($('hint-text'),exercise.hint);
 hideSolution();$('solution-steps').replaceChildren();$('result').replaceChildren();$('verify').disabled=false;$('hint').disabled=false;
 if(focus)$('question-title').focus({preventScroll:true});
}
$('answer-form').addEventListener('submit',e=>{e.preventDefault();if(phase!=='open')return;
 const g=grade(exercise,readFields(fields,exercise.answer));showFeedback(g);
 if(g.status==='correct'){phase='correct';correct++;noter(true);updateCounter();lock();showSolution();$('next').focus({preventScroll:true});}
 else if(g.status==='invalid')fields.querySelector('input:not(:disabled)')?.focus();
});
$('hint').addEventListener('click',()=>{if(phase!=='open')return;const open=$('hint-box').hidden;$('hint-box').hidden=!open;$('hint').textContent=open?'Masquer l’indice':'Un indice';$('hint').setAttribute('aria-expanded',String(open));});
$('reveal').addEventListener('click',()=>{if(!$('solution').hidden){hideSolution();return;}if(phase==='open'){phase='revealed';revealed++;noter(false);updateCounter();lock();showFeedback({status:'format',message:'Corrigé consulté. Essaie un nouvel exercice pour t’entraîner.'});}showSolution();});
let palier=0;
$('next').addEventListener('click',()=>{if(faits>=palier+10){palier=faits;start();pause(true);}else start(true);});
$('stop').addEventListener('click',()=>pause(false));
$('pause-continue').addEventListener('click',()=>{if(phase==='open'){reprendre();$('question-title').focus();}else start(true);});
renderControls();start();



