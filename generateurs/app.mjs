import {CHAPTERS,DIFFICULTIES,SKILLS,generate} from './sixieme.mjs';
import {grade,answerText} from './moteur.mjs';
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
const chapterSelect=$('chapter'),skillSelect=$('skill'),difficultyList=$('difficulty-list'),fields=$('answer-fields'),feedback=$('feedback');
const initChapter=Number(params.get('chapitre'));
let chapter=Number.isInteger(initChapter)&&initChapter>=1&&initChapter<=19?initChapter:1;
let skill=SKILLS.find(x=>x.id===params.get('notion')&&x.chapter===chapter)||SKILLS.find(x=>x.chapter===chapter);
let diff=/^[012]$/.test(params.get('difficulte')??'')?Number(params.get('difficulte')):1;
let exercise,phase='open',count=0,correct=0,revealed=0;
function element(tag,text,className){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(className)el.className=className;return el;}
function option(value,text){const o=element('option',text);o.value=String(value);return o;}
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
 // Le choix reste dans la page : aucune requête, aucun compte, aucun stockage.
}
chapterSelect.addEventListener('change',()=>{chapter=Number(chapterSelect.value);skill=SKILLS.find(x=>x.chapter===chapter);renderControls();start();});
skillSelect.addEventListener('change',()=>{skill=SKILLS.find(x=>x.id===skillSelect.value)||skill;renderControls();start();});
// Aucune insertion HTML de texte issu des réponses ou des générateurs.
// Les expressions délimitées sont des unités visuelles insécables. Texte lisible
// par lecteur d'écran, et défilement horizontal seulement si nécessaire.
function math(parent,source,className='math-inline'){
 const box=element('span',undefined,className);
 const content=element('span',undefined,'math-content');
 // N'afficher sous forme de fraction empilée que les fractions littérales
 // autonomes. Le texte de remplacement donne numérateur et dénominateur.
 let pos=0;
 for(const hit of source.matchAll(/(?<![\d.,])([−-]?\d+)\/([1-9]\d*)(?![\d.,])/g)){
   content.append(document.createTextNode(source.slice(pos,hit.index)));
   const f=element('span',undefined,'math-frac');
   f.setAttribute('role','math');f.setAttribute('aria-label',hit[1]+' sur '+hit[2]);
   const top=element('span',hit[1]),bottom=element('span',hit[2]);
   top.setAttribute('aria-hidden','true');bottom.setAttribute('aria-hidden','true');f.append(top,bottom);content.append(f);pos=hit.index+hit[0].length;
 }
 content.append(document.createTextNode(source.slice(pos)));
 box.append(content);parent.append(box);
}
function rich(node,text){
 node.replaceChildren();let pos=0;
 for(const hit of text.matchAll(/\[\[([^\]]+)\]\]/g)){node.append(document.createTextNode(text.slice(pos,hit.index)));math(node,hit[1]);pos=hit.index+hit[0].length;}
 node.append(document.createTextNode(text.slice(pos)));
}
function formula(text){
 const node=$('formula');node.replaceChildren();node.hidden=!text;
 if(!text)return;
 const lines=text.split('\n'),list=lines.length>1;
 node.classList.toggle('is-list',list);
 for(const line of lines){if(list)node.append(element('div',line,'math-line'));else math(node,line,'math-line');}
}
function field(a,i){
 const div=element('div',undefined,'field'),l=element('label',a.label),input=element('input');
 input.type='text';input.id='response-'+i;input.name=input.id;input.autocomplete='off';input.spellcheck=false;input.maxLength=80;
 input.setAttribute('autocapitalize','off');input.setAttribute('aria-describedby','format-help');
 l.htmlFor=input.id;div.append(l,input);return div;
}
function renderFields(a){
 fields.replaceChildren();
 if(a.kind==='choice'){
   const fs=element('fieldset',undefined,'choice-list');fs.append(element('legend',a.label));
   for(const [i,opt] of a.options.entries()){
     const l=element('label'),input=element('input');input.type='radio';input.name='response';input.value=opt;input.id='option-'+i;l.append(input,element('span',opt));fs.append(l);
   }
   fields.append(fs);$('format-help').textContent='';
 } else {
   const wrap=element('div',undefined,'fields');
   (a.kind==='fields'?a.fields:[a]).forEach((x,i)=>wrap.append(field(x,i)));
   fields.append(wrap);$('format-help').textContent=(a.kind==='fields'?'Complète tous les champs. ':'')+'Écris un nombre, par exemple 0,5, 0.5 ou 1/2. Les écritures équivalentes sont acceptées.';
 }
}
function read(){return exercise.answer.kind==='choice'?[fields.querySelector('input:checked')?.value??'']:[...fields.querySelectorAll('input')].map(x=>x.value);}
function updateCounter(){$('count-correct').textContent=correct;$('count-revealed').textContent=revealed;}
function showFeedback(g){feedback.textContent=g.message;feedback.dataset.status=g.status;}
function lock(){for(const input of fields.querySelectorAll('input'))input.disabled=true;$('verify').disabled=true;$('hint').disabled=true;}
function showSolution(){
 const ol=$('solution-steps');ol.replaceChildren();
 for(const step of exercise.steps){const li=element('li');rich(li,step);ol.append(li);}
 const node=$('result');node.replaceChildren(element('strong','Réponse : '));
 const a=exercise.answer;
 if(a.kind==='fields')for(const v of a.fields){const row=element('div',undefined,'result-line');row.append(document.createTextNode(v.label+' : '));math(row,answerText(v));node.append(row);}
 else if(a.kind==='number')math(node,answerText(a));
 else node.append(document.createTextNode(answerText(a)));
 $('solution').hidden=false;$('reveal').textContent='Masquer le corrigé';$('reveal').setAttribute('aria-expanded','true');
}
function hideSolution(){$('solution').hidden=true;$('reveal').textContent='Voir le corrigé';$('reveal').setAttribute('aria-expanded','false');}
function fingerprint(x){return x.id+'|'+x.question+'|'+x.formula;}
function start(focus=false){
 let next=generate(skill.id,diff);
 for(let i=0;i<16&&exercise&&fingerprint(next)===fingerprint(exercise);i++)next=generate(skill.id,diff);
 exercise=next;phase='open';count++;
 $('exercise-count').textContent='Exercice '+count;rich($('question-title'),exercise.question);formula(exercise.formula);renderFields(exercise.answer);
 feedback.textContent='';feedback.removeAttribute('data-status');$('hint-box').hidden=true;$('hint').setAttribute('aria-expanded','false');$('hint').textContent='Un indice';rich($('hint-text'),exercise.hint);
 hideSolution();$('solution-steps').replaceChildren();$('result').replaceChildren();$('verify').disabled=false;$('hint').disabled=false;
 if(focus)$('question-title').focus({preventScroll:true});
}
$('answer-form').addEventListener('submit',e=>{e.preventDefault();if(phase!=='open')return;
 const g=grade(exercise,read());showFeedback(g);
 if(g.status==='correct'){phase='correct';correct++;updateCounter();lock();showSolution();$('next').focus({preventScroll:true});}
 else if(g.status==='invalid')fields.querySelector('input:not(:disabled)')?.focus();
});
$('hint').addEventListener('click',()=>{if(phase!=='open')return;const open=$('hint-box').hidden;$('hint-box').hidden=!open;$('hint').textContent=open?'Masquer l’indice':'Un indice';$('hint').setAttribute('aria-expanded',String(open));});
$('reveal').addEventListener('click',()=>{if(!$('solution').hidden){hideSolution();return;}if(phase==='open'){phase='revealed';revealed++;updateCounter();lock();showFeedback({status:'format',message:'Corrigé consulté. Essaie un nouvel exercice pour t’entraîner.'});}showSolution();});
$('next').addEventListener('click',()=>start(true));
renderControls();start();
