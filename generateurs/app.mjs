import {CHAPTERS,DIFFICULTIES,SKILLS,generate} from './sixieme.mjs';
import {grade} from './moteur.mjs';
import {element,option,rich,renderFormula,renderFields,readFields,renderSteps,renderExpected} from './rendu.mjs';
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
const chapterSelect=$('chapter'),skillSelect=$('skill'),difficultyList=$('difficulty-list'),fields=$('answer-fields'),feedback=$('feedback');
const initChapter=Number(params.get('chapitre'));
let chapter=Number.isInteger(initChapter)&&initChapter>=1&&initChapter<=19?initChapter:1;
let skill=SKILLS.find(x=>x.id===params.get('notion')&&x.chapter===chapter)||SKILLS.find(x=>x.chapter===chapter);
let diff=/^[012]$/.test(params.get('difficulte')??'')?Number(params.get('difficulte')):1;
let exercise,phase='open',count=0,correct=0,revealed=0;
chapterSelect.append(...CHAPTERS.map((name,i)=>option(i+1,(i+1)+' · '+name)));
DIFFICULTIES.forEach((name,i)=>{const b=element('button',name);b.type='button';b.dataset.diff=String(i);b.addEventListener('click',()=>{if(diff!==i){diff=i;renderControls();start();}});difficultyList.append(b);});
function renderControls(){
 chapterSelect.value=String(chapter);
 skillSelect.replaceChildren(...SKILLS.filter(x=>x.chapter===chapter).map(x=>option(x.id,x.label)));
 skillSelect.value=skill.id;
 for(const b of difficultyList.querySelectorAll('button'))b.setAttribute('aria-pressed',String(Number(b.dataset.diff)===diff));
 $('chapter-label').textContent='6e · Chapitre '+chapter;
 $('skill-title').textContent=skill.label;
 $('course-link').href='../#6e-'+String(chapter).padStart(2,'0');
 $('test-link').href='test.html?chapitre='+chapter;
 // Le choix reste dans la page : aucune requête, aucun compte, aucun stockage.
}
chapterSelect.addEventListener('change',()=>{chapter=Number(chapterSelect.value);skill=SKILLS.find(x=>x.chapter===chapter);renderControls();start();});
skillSelect.addEventListener('change',()=>{skill=SKILLS.find(x=>x.id===skillSelect.value)||skill;renderControls();start();});
function updateCounter(){$('count-correct').textContent=correct;$('count-revealed').textContent=revealed;}
function showFeedback(g){feedback.textContent=g.message;feedback.dataset.status=g.status;}
function lock(){for(const input of fields.querySelectorAll('input'))input.disabled=true;$('verify').disabled=true;$('hint').disabled=true;}
function showSolution(){
 renderSteps($('solution-steps'),exercise.steps);
 renderExpected($('result'),exercise.answer);
 $('solution').hidden=false;$('reveal').textContent='Masquer le corrigé';$('reveal').setAttribute('aria-expanded','true');
}
function hideSolution(){$('solution').hidden=true;$('reveal').textContent='Voir le corrigé';$('reveal').setAttribute('aria-expanded','false');}
function fingerprint(x){return x.id+'|'+x.question+'|'+x.formula;}
function start(focus=false){
 let next=generate(skill.id,diff);
 for(let i=0;i<16&&exercise&&fingerprint(next)===fingerprint(exercise);i++)next=generate(skill.id,diff);
 exercise=next;phase='open';count++;
 $('exercise-count').textContent='Exercice '+count;rich($('question-title'),exercise.question);renderFormula($('formula'),exercise.formula);renderFields(fields,$('format-help'),exercise.answer);
 feedback.textContent='';feedback.removeAttribute('data-status');$('hint-box').hidden=true;$('hint').setAttribute('aria-expanded','false');$('hint').textContent='Un indice';rich($('hint-text'),exercise.hint);
 hideSolution();$('solution-steps').replaceChildren();$('result').replaceChildren();$('verify').disabled=false;$('hint').disabled=false;
 if(focus)$('question-title').focus({preventScroll:true});
}
$('answer-form').addEventListener('submit',e=>{e.preventDefault();if(phase!=='open')return;
 const g=grade(exercise,readFields(fields,exercise.answer));showFeedback(g);
 if(g.status==='correct'){phase='correct';correct++;updateCounter();lock();showSolution();$('next').focus({preventScroll:true});}
 else if(g.status==='invalid')fields.querySelector('input:not(:disabled)')?.focus();
});
$('hint').addEventListener('click',()=>{if(phase!=='open')return;const open=$('hint-box').hidden;$('hint-box').hidden=!open;$('hint').textContent=open?'Masquer l’indice':'Un indice';$('hint').setAttribute('aria-expanded',String(open));});
$('reveal').addEventListener('click',()=>{if(!$('solution').hidden){hideSolution();return;}if(phase==='open'){phase='revealed';revealed++;updateCounter();lock();showFeedback({status:'format',message:'Corrigé consulté. Essaie un nouvel exercice pour t’entraîner.'});}showSolution();});
$('next').addEventListener('click',()=>start(true));
renderControls();start();
