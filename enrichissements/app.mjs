/* Amélioration progressive : les contenus statiques et les liens sont utilisables
   sans JavaScript. Aucune API réseau, aucun stockage, aucune télémétrie. */
const $=id=>document.getElementById(id);
export function fold(s){return String(s??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/['’]/g,' ').replace(/\s+/g,' ').trim();}
export function matches(text,query){return fold(query).split(' ').filter(Boolean).every(w=>fold(text).includes(w));}
export function fitsLevel(levels,level){return !level||String(levels).split(' ').includes(level);}
export function countLabel(n,singular,plural=singular+'s'){return n+' '+(n===1?singular:plural);}
export function progressLabel(done,total){return done+' séance'+(done===1?'':'s')+' sur '+total+' terminée'+(done===1?'':'s');}
function setupGlossary(){
 const controls=$('glossary-controls');if(!controls)return;
 controls.hidden=false;$('g-status').hidden=false;
 const q=$('g-search'),level=$('g-level'),category=$('g-category'),cards=[...document.querySelectorAll('.definition')],sections=[...document.querySelectorAll('.letter-section')],alphabet=[...$('alphabet').querySelectorAll('a')];
 function update(){
  let count=0;
  for(const card of cards){const ok=matches(card.textContent,q.value)&&fitsLevel(card.dataset.levels,level.value)&&(!category.value||card.dataset.category===category.value);card.hidden=!ok;if(ok)count++;}
  for(const s of sections){s.hidden=![...s.querySelectorAll('.definition')].some(c=>!c.hidden);}
  for(const a of alphabet){const target=$(a.getAttribute('href').slice(1));a.hidden=Boolean(target?.hidden);}
  $('g-status').textContent=count?countLabel(count,'notion')+' affichée'+(count===1?'':'s')+' sur '+cards.length+'.':'Aucune notion ne correspond. Essaie un terme plus court ou enlève un filtre.';
 }
 q.addEventListener('input',update);level.addEventListener('change',update);category.addEventListener('change',update);update();
 // Une URL épinglant une notion reste visible même si un filtre avait été choisi
 // sur cette page avant un changement de fragment.
 window.addEventListener('hashchange',()=>{let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}const target=$(id);if(!target)return;if(target.hidden||target.closest('.letter-section')?.hidden){q.value='';level.value='';category.value='';update();target.scrollIntoView({block:'start'});}});
}
function setupTeacher(){
 const controls=$('teacher-controls');if(!controls)return;
 controls.hidden=false;$('selection').hidden=false;$('t-status').hidden=false;
 const cards=[...document.querySelectorAll('.resource')],sections=[...document.querySelectorAll('[data-level-section]')],q=$('t-search'),level=$('t-level'),list=$('selection-list'),selected=new Map();
 function filter(){
  let count=0;for(const card of cards){const ok=(!level.value||card.dataset.level===level.value)&&matches(card.textContent,q.value);card.hidden=!ok;if(ok)count++;}
  for(const s of sections)s.hidden=![...s.querySelectorAll('.resource')].some(c=>!c.hidden);
  $('t-status').textContent=count?countLabel(count,'chapitre')+' sur '+cards.length+'.':'Aucun chapitre ne correspond à la recherche.';
 }
 function entries(){return cards.filter(c=>selected.has(c.dataset.id));}
 function refresh(){
  list.replaceChildren();
  for(const card of entries()){
   const li=document.createElement('li'),a=document.createElement('a');a.textContent=card.dataset.title;a.href='../../'+card.dataset.path;li.append(a);
   const p=document.createElement('p');p.className='references';
   for(const link of card.querySelectorAll('.links a')){const copy=document.createElement('a');copy.href=link.getAttribute('href');copy.textContent=link.textContent;copy.setAttribute('aria-label',link.getAttribute('aria-label')||link.textContent);p.append(copy);}
   li.append(p);list.append(li);
  }
  $('selection-empty').hidden=selected.size!==0;
  $('selection-count').textContent=countLabel(selected.size,'chapitre sélectionné','chapitres sélectionnés')+'.';
  for(const name of ['print-selection','copy-selection','clear-selection'])$(name).disabled=!selected.size;
 }
 for(const card of cards){const input=card.querySelector('.choose');input.checked=false;input.closest('label').hidden=false;input.addEventListener('change',()=>{if(input.checked)selected.set(card.dataset.id,true);else selected.delete(card.dataset.id);$('copy-status').textContent='';refresh();});}
 q.addEventListener('input',filter);level.addEventListener('change',filter);
 $('clear-selection').addEventListener('click',()=>{selected.clear();cards.forEach(card=>{card.querySelector('.choose').checked=false;});$('copy-status').textContent='';refresh();});
 $('print-selection').addEventListener('click',()=>{if(!selected.size)return;document.body.classList.add('selection-mode');window.print();});
 window.addEventListener('afterprint',()=>document.body.classList.remove('selection-mode'));
 $('copy-selection').addEventListener('click',async()=>{
   if(!selected.size)return;
   const content=entries().map(card=>card.dataset.title+'\n'+[...card.querySelectorAll('.links a')].map(a=>a.textContent+' : '+new URL(a.getAttribute('href'),document.querySelector('link[rel=canonical]')?.href||location.href).href).join('\n')).join('\n\n');
   try{await navigator.clipboard.writeText(content);$('copy-status').textContent='Liens copiés. Tu peux les coller dans ton document.';}
   catch{$('copy-status').textContent='Copie indisponible : ouvre ou imprime la liste sélectionnée.';}
 });
 filter();refresh();
}
function setupRevisions(){
 const controls=$('revision-controls');if(!controls)return;
 controls.hidden=false;
 const select=$('r-track'),tracks=[...document.querySelectorAll('.track')],checkboxes=[...document.querySelectorAll('[data-session]')];
 function counts(){
  for(const t of tracks){const boxes=[...t.querySelectorAll('[data-session]')],p=t.querySelector('[data-progress]');p.hidden=false;p.textContent=progressLabel(boxes.filter(b=>b.checked).length,boxes.length);}
 }
 function filter(){
  for(const t of tracks)t.hidden=Boolean(select.value&&select.value!==t.dataset.track);
  for(const link of $('revision-nav').querySelectorAll('a'))link.hidden=Boolean(select.value&&link.getAttribute('href')!=='#'+select.value);
  counts();
 }
 function fromHash(){let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}if(tracks.some(t=>t.dataset.track===id)){select.value=id;filter();}}
 select.addEventListener('change',filter);
 checkboxes.forEach(b=>{b.checked=false;b.addEventListener('change',counts);});
 $('r-print').addEventListener('click',()=>window.print());
 $('r-reset').addEventListener('click',()=>{checkboxes.filter(b=>!select.value||b.dataset.session===select.value).forEach(b=>{b.checked=false;});counts();});
 window.addEventListener('hashchange',fromHash);fromHash();filter();
}
if(typeof document!=='undefined'){setupGlossary();setupTeacher();setupRevisions();}
