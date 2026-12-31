/* Rendu partagé : texte sûr, expressions insécables, réponses accessibles. */
import {answerText,libelle} from './moteur.mjs';
// 2500 s'affiche 2 500, avec une espace insécable.
const grouper=t=>String(t).replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u00a0').replace(/(?<![\d,])\d{4,}/g,n=>n.replace(/\B(?=(\d{3})+$)/g,'\u00a0'));
// « appartient-il » reste sur une ligne.
const texte=t=>document.createTextNode(grouper(t).replace(/-(?=(il|elle|on|t-on|t-il|t-elle)\b)/g,'-\u2060'));
export function element(tag,text,className){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(className)el.className=className;return el;}
export function option(value,text){const o=element('option',text);o.value=String(value);return o;}
export function math(parent,source,className='math-inline'){
 const box=element('span',undefined,className),content=element('span',undefined,'math-content');
 let pos=0;
 // Les quotients simples (numériques ou littéraux) sont des fractions
 // verticales ; une barre oblique ne sert jamais à relier des sommets.
 const pattern=/√(\d+(?:,\d+)?)|vec\{([A-Za-z]+)\}|∠([A-Z]{3})|(?<![\p{L}\d.,])(?!(?:km\/h|m\/s|L\/min|g\/cm)(?!\p{L}))([−-]?(?:\d+(?:,\d+)?|[A-Za-z]{1,3}))\/([1-9]\d*(?:,\d+)?[⁰¹²³⁴⁵⁶⁷⁸⁹]*|[A-Za-z]{1,3})(?![\p{L}\d.,])/gu;
 for(const hit of String(source).matchAll(pattern)){
   content.append(texte(source.slice(pos,hit.index)));
   if(hit[1]){const v=element('span',grouper(hit[1]),'math-rad');v.setAttribute('role','math');v.setAttribute('aria-label','racine carrée de '+hit[1]);content.append(v);}
   else if(hit[2]||hit[3]){const v=element('span',hit[2]??hit[3],hit[2]?'math-vector':'math-angle');v.setAttribute('role','math');v.setAttribute('aria-label',(hit[2]?'vecteur ':'angle ')+(hit[2]??hit[3]));content.append(v);}
   else{
     const f=element('span',undefined,'math-frac');
     f.setAttribute('role','math');f.setAttribute('aria-label',hit[4]+' sur '+hit[5]);
     const top=element('span',hit[4]),bottom=element('span',grouper(hit[5]));
     top.setAttribute('aria-hidden','true');bottom.setAttribute('aria-hidden','true');f.append(top,bottom);content.append(f);
   }
   pos=hit.index+hit[0].length;
 }
 content.append(texte(source.slice(pos)));
 box.append(content);parent.append(box);
}
export function rich(node,text){
 node.replaceChildren();let pos=0;
 for(const hit of text.matchAll(/\[\[([\s\S]+?)\]\](?!\])/g)){node.append(texte(text.slice(pos,hit.index)));pos=hit.index+hit[0].length;
   // La ponctuation ne passe jamais seule à la ligne après un calcul.
   const p=text.slice(pos).match(/^(?:[.,)]+| [;:?!])/)?.[0]??'';
   if(p){const lie=element('span',undefined,'math-lie');math(lie,hit[1]);lie.append(document.createTextNode(p.replace(' ','\u00a0')));node.append(lie);pos+=p.length;}else math(node,hit[1]);}
 node.append(texte(text.slice(pos)));
}
export function renderFormula(node,text,structured=false){
 node.replaceChildren();node.hidden=!text;
 if(text&&text.split(' ; ').length>6)structured=true; // longue série : une valeur par case
 node.classList.toggle('is-data',!!text&&structured);
 node.classList.toggle('is-list',!!text&&!structured&&text.includes('\n'));
 if(!text)return;
 // Les données du lycée sont des affectations séparées par « ; » :
 // autoriser le retour à la ligne entre elles, jamais dans une affectation.
 if(structured){for(const datum of text.split(' ; '))math(node,datum,'math-inline math-datum');return;}
 const lines=text.split('\n'),list=lines.length>1;
 for(const line of lines){if(list)node.append(element('div',grouper(line).replace(/^ +/,s=>'\u00a0'.repeat(s.length)),'math-line'));else math(node,line,'math-line');}
}
// Rapports de longueurs et angles : dessinés comme dans le cours.
function choix(node,t){if(/[A-Z]{2}\/[A-Z]{2}(?![A-Z(])/.test(t))math(node,t);else node.textContent=t;return node;}
export function renderFields(fields,help,a,values=[],prefix='response',helpId='format-help'){
 fields.replaceChildren();
 if(a.kind==='choice'){
   const fs=element('fieldset',undefined,'choice-list');fs.append(element('legend',a.label));
   for(const [i,opt] of a.options.entries()){
     const l=element('label'),input=element('input');input.type='radio';input.name=prefix;input.value=opt;input.id=prefix+'-option-'+i;input.checked=values[0]===opt;l.append(input,choix(element('span'),opt));fs.append(l);
   }
   fields.append(fs);help.textContent='';
 }else{
   const wrap=element('div',undefined,'fields');
   (a.kind==='fields'?a.fields:[a]).forEach((v,i)=>{
     const div=element('div',undefined,'field'),l=element('label',v.label),input=element('input');
     input.type='text';input.id=prefix+'-'+i;input.name=input.id;input.autocomplete='off';input.spellcheck=false;input.maxLength=80;
     input.setAttribute('autocapitalize','off');input.setAttribute('aria-describedby',helpId);input.value=values[i]??'';
     l.htmlFor=input.id;div.append(l,input);wrap.append(div);
   });
   fields.append(wrap);help.textContent=(a.kind==='fields'?'Complète tous les champs. ':'')+'Écris un nombre, par exemple 0,5 ou 1/2. Les écritures équivalentes sont acceptées.';
 }
}
export function readFields(fields,a){return a.kind==='choice'?[fields.querySelector('input:checked')?.value??'']:[...fields.querySelectorAll('input')].map(x=>x.value);}
export function renderSteps(ol,steps){ol.replaceChildren();for(const step of steps){const li=element('li');rich(li,step);ol.append(li);}}
export function renderExpected(node,a,label='Réponse : '){
 node.replaceChildren(element('strong',label));
 if(a.kind==='fields')for(const v of a.fields){const row=element('div',undefined,'result-line');row.append(document.createTextNode(libelle(v)+' : '));math(row,answerText(v));node.append(row);}
 else if(a.kind==='number')math(node,answerText(a));
 else node.append(choix(element('span'),answerText(a)));
}

