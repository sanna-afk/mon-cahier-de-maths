/* Contrôles fonctionnels des événements, avec DOM simulé, sans navigateur réel.
   node enrichissements/test-interface.mjs */
import assert from 'node:assert/strict';
import {fold,matches,fitsLevel,countLabel,progressLabel} from './app.mjs';
assert.equal(fold(' Équation d’Une Suite '),'equation d une suite');
assert(matches('Dérivation : fonction exponentielle','derive')===false);
assert(matches('Dérivée : fonction exponentielle','derive fonction'));
assert(!matches('Dérivée : fonction exponentielle','triangle'));
assert(fitsLevel('6e 5e','6e'));assert(!fitsLevel('1reES','1re'));
assert.equal(countLabel(1,'notion'),'1 notion');
assert.equal(progressLabel(2,4),'2 séances sur 4 terminées');
let printed=0,copied='';
class El{
 constructor(tag='div',text='',props={}){this.tag=tag;this.text=text;this.children=[];this.parent=null;this.dataset={};this.attrs={};this.events={};this.value='';this.hidden=false;this.checked=false;this.disabled=false;this.classes=new Set();this.classList={add:n=>this.classes.add(n),remove:n=>this.classes.delete(n)};Object.assign(this,props);}
 get textContent(){return this.text+this.children.map(c=>c.textContent).join('');}
 set textContent(s){this.text=String(s);this.children=[];}
 append(...nodes){for(const node of nodes){node.parent=this;this.children.push(node);}}
 replaceChildren(...nodes){this.children=[];this.text='';this.append(...nodes);}
 addEventListener(name,fn){this.events[name]=fn;}
 async event(name){return this.events[name]?.({preventDefault(){}});}
 setAttribute(k,v){this.attrs[k]=String(v);}
 getAttribute(k){return this.attrs[k]??null;}
 set href(v){this.attrs.href=v;}
 get href(){return this.attrs.href;}
 all(){return this.children.flatMap(n=>[n,...n.all()]);}
 is(s){if(s.startsWith('.'))return this.classes.has(s.slice(1));if(s.startsWith('[data-')){const name=s.slice(6,-1).replace(/-([a-z])/g,(_,x)=>x.toUpperCase());return Object.hasOwn(this.dataset,name);}if(s==='link[rel=canonical]')return this.tag==='link'&&this.attrs.rel==='canonical';return this.tag===s;}
 querySelectorAll(s){if(s.includes(' ')){const [outer,inner]=s.split(' ');return this.all().filter(n=>n.is(inner)&&n.closest(outer));}return this.all().filter(n=>n.is(s));}
 querySelector(s){return this.querySelectorAll(s)[0]??null;}
 closest(s){for(let p=this;p;p=p.parent)if(p.is(s))return p;return null;}
 scrollIntoView(){}
}
function fixture(){
 const root=new El('body'),map=new Map(),event={};
 const el=(id,tag='div',props={})=>{const x=new El(tag,'',props);if(id)map.set(id,x);return x;};
 const add=(id,tag='div',props={})=>{const x=el(id,tag,props);root.append(x);return x;};
 const cls=(x,...classes)=>(classes.forEach(c=>x.classes.add(c)),x);
 const document={body:root,getElementById:id=>map.get(id)??null,createElement:t=>new El(t),querySelectorAll:s=>root.querySelectorAll(s),querySelector:s=>root.querySelector(s)};
 const window={addEventListener:(k,v)=>event[k]=v,print:()=>{printed++;}};
 return {root,map,event,el,add,cls,document,window,$:id=>map.get(id)};
}
function mount(f,path){globalThis.document=f.document;globalThis.window=f.window;globalThis.location={href:'https://moncahierdemaths.fr/enrichissements/'+path+'/',hash:''};Object.defineProperty(globalThis,'navigator',{configurable:true,value:{clipboard:{writeText:async text=>{copied=text;}}}});}
{
 const f=fixture(),{add,el,cls,$}=f;for(const id of ['glossary-controls','g-status','g-search','g-level','g-category','alphabet'])add(id);
 for(const [letter,name,level,category] of [['a','Addition de nombres','6e 5e','Calcul'],['d','Dérivée seconde','Tle','Analyse'],['m','Médiane','4e 3e','Données']]){
  const sec=cls(add('lettre-'+letter),'letter-section');const card=cls(el(null,'article',{dataset:{levels:level,category}}),'definition');card.textContent=name;sec.append(card);const a=el(null,'a');a.href='#lettre-'+letter;$('alphabet').append(a);
 }
 mount(f,'glossaire');await import('./app.mjs?glossary');
 assert.equal($('g-status').textContent,'3 notions affichées sur 3.');
 $('g-search').value='derivee';await $('g-search').event('input');assert(!$('lettre-d').hidden&&$('lettre-a').hidden&&$('lettre-m').hidden);
 $('g-level').value='6e';await $('g-level').event('change');assert.match($('g-status').textContent,/Aucune notion/);
 $('g-search').value='';await $('g-search').event('input');assert(!$('lettre-a').hidden&&$('lettre-d').hidden);
 $('g-category').value='Données';await $('g-category').event('change');assert.match($('g-status').textContent,/Aucune notion/);
}
{
 const f=fixture(),{add,el,cls,$}=f;
 for(const id of ['teacher-controls','selection','t-status','t-search','t-level','selection-empty','selection-list','selection-count','print-selection','copy-selection','clear-selection','copy-status'])add(id);
 const canonical=add(null,'link');canonical.attrs.rel='canonical';canonical.href='https://moncahierdemaths.fr/enrichissements/enseignants/';
 const cards=[];
 for(const [id,level,title,path] of [['6e-01','6e','Nombres entiers','6e/ch01/'],['3e-01','3e','Arithmétique','3e/ch01/']]){
  const sec=add(null,'section',{dataset:{levelSection:level}}),card=cls(el(null,'article',{dataset:{level,id,title,path}}),'resource');card.textContent=title;
  const links=cls(el(null,'div'),'links'),link=el(null,'a');link.textContent='Cours PDF';link.href='../../'+path+'cours.pdf';links.append(link);card.append(links);
  const label=el(null,'label',{hidden:true}),input=cls(el(null,'input'),'choose');label.append(input);card.append(label);sec.append(card);cards.push({card,input,sec});
 }
 mount(f,'enseignants');await import('./app.mjs?teacher');
 assert.equal($('t-status').textContent,'2 chapitres sur 2.');
 cards[0].input.checked=true;await cards[0].input.event('change');
 $('t-level').value='3e';await $('t-level').event('change');assert(cards[0].card.hidden&&!cards[1].card.hidden);
 cards[1].input.checked=true;await cards[1].input.event('change');assert.equal($('selection-list').children.length,2);
 await $('copy-selection').event('click');assert(copied.includes('https://moncahierdemaths.fr/6e/ch01/cours.pdf')&&copied.includes('https://moncahierdemaths.fr/3e/ch01/cours.pdf'));
 await $('print-selection').event('click');assert.equal(printed,1);assert(f.root.classes.has('selection-mode'));f.event.afterprint();assert(!f.root.classes.has('selection-mode'));
 await $('clear-selection').event('click');assert($('print-selection').disabled&&cards.every(x=>!x.input.checked));
}
{
 const f=fixture(),{add,el,cls,$}=f;
 for(const id of ['revision-controls','r-track','revision-nav','r-print','r-reset'])add(id);
 const tracks=[];
 for(const id of ['brevet','terminale-specialite']){
  const t=cls(add(id,'section',{dataset:{track:id}}),'track'),p=el(null,'p',{dataset:{progress:id}}),x=el(null,'input',{dataset:{session:id}}),y=el(null,'input',{dataset:{session:id}});t.append(p,x,y);tracks.push({t,p,x,y});
  const a=el(null,'a');a.href='#'+id;$('revision-nav').append(a);
 }
 mount(f,'revisions');await import('./app.mjs?revision');
 tracks[0].x.checked=true;await tracks[0].x.event('change');assert.equal(tracks[0].p.textContent,'1 séance sur 2 terminée');
 tracks[1].x.checked=true;await tracks[1].x.event('change');$('r-track').value='brevet';await $('r-track').event('change');assert(tracks[1].t.hidden&&!tracks[0].t.hidden);
 await $('r-reset').event('click');assert(!tracks[0].x.checked&&tracks[1].x.checked);
 await $('r-print').event('click');assert.equal(printed,2);
}
console.log('Fonctions et interface simulée : recherche accent-insensible, filtres combinés, filtre par niveau exact, sélection multi-chapitres, copie, impression, progression, remise à zéro : OK.');
