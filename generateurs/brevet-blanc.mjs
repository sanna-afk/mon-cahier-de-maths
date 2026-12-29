import {math} from './rendu.mjs';
const $=id=>document.getElementById(id);
function choose(answer){
 $('brevet-sujet').hidden=answer;
 $('brevet-corrige').hidden=!answer;
 $('brevet-subject').setAttribute('aria-pressed',String(!answer));
 $('brevet-correction').setAttribute('aria-pressed',String(answer));
}
$('brevet-subject').addEventListener('click',()=>choose(false));
$('brevet-correction').addEventListener('click',()=>choose(true));
$('brevet-print').addEventListener('click',()=>window.print());
choose(false);
// Réutiliser la typographie du cahier (fractions empilées et blocs insécables).
for(const node of document.querySelectorAll('.math-inline')){
 const parent=document.createElement('span');math(parent,node.textContent);
 node.replaceWith(parent.firstChild);
}
