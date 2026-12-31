/* Contrôle : node entrainement/controle.mjs [tirages] [--lire]
   Recalcule toutes les égalités des corrigés, vérifie les réponses et la langue. */
import {LEVELS,curriculum,generateFor} from './catalogue.mjs';
import {grade,answerText,parseNumber} from './moteur.mjs';
import {competenceFor} from './competences.mjs';
import {createTest,evaluateTest} from './moteur-test.mjs';
import {figureFor} from './figures.mjs';
const N=Number(process.argv[2])||1000,niveaux=LEVELS.filter(l=>!process.argv.some(a=>LEVELS.includes(a))||process.argv.includes(l)),lire=process.argv.includes('--lire');let ko=0,egalites=0;
const err=(ex,m)=>{if(ko++<25)console.log('ERREUR',ex.id,ex.difficulty,m,'|',ex.question);};
const FACT={km:1e6,m:1e3,dm:100,cm:10,mm:1,'m²':1e6,'dm²':1e4,'cm²':100,'cm³':1,'dm³':1000,'m³':1e6,L:1000,g:1,'°C':1,min:1,'°':1,'€':1,'%':0.01,'km/h':1,'m/s':1,'L/min':1,'g/cm³':1,mL:1,h:1,s:1,kg:1000,'km²':1};
const EXPO='⁰¹²³⁴⁵⁶⁷⁸⁹';let V={};
let X;function val(t){ // valeur d'un membre, unités converties
 t=t.trim();let u=1;const hm=t.match(/^(?:(\d+) min \+ )?(?:(\d+) h)?(?: ?(\d+) min)?$/);
 if(hm&&/h|min/.test(t))return Number(hm[1]||0)+60*Number(hm[2]||0)+Number(hm[3]||0);
 const m=t.match(/(?<=[\dπ)]) ?(km\/h|m\/s|L\/min|g\/cm³|km²|km|m²|dm²|cm²|cm³|dm³|m³|°C|dm|cm|mm|mL|kg|m|L|g|min|€|%|h|s)$/);if(m&&!(m[1] in V)){u=FACT[m[1]];t=t.slice(0,m.index);}
 t=t.replace(/(\d) (?=\d{3})/g,'$1').replace(/,/g,'.').replace(/(cos|sin|tan) (\d+)°/g,(_,f,a)=>'('+Math[f](a*Math.PI/180)+')').replace(/°/g,'').replace(/(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?[⁰¹²³⁴⁵⁶⁷⁸⁹]*)/g,'($1/$2)').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/\[/g,'(').replace(/\]/g,')').replace(/⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,s=>'**('+[...s].map(c=>c==='⁻'?'-':EXPO.indexOf(c)).join('')+')').replace(/π/g,'('+Math.PI+')').replace(/√(\d[\d.]*)/g,'(($1)**0.5)');
 for(const k of Object.keys(V))t=t.replace(RegExp('(\\d|\\))(?='+k.replace(/[()]/g,'\\$&')+')','g'),'$1*').replaceAll(k,'('+V[k]+')');
 t=t.replace(/(\d|\))(?=\()/g,'$1*');
 if(X!==undefined)t=t.replace(/(\d|\))(?=[x(])/g,'$1*').replace(/x/g,'('+X+')');
 t=t.replace(/(^|[(*/+-])\s*-/g,'$1-1*');
 t=t.replace(/(\d|\))\s*(?=\()/g,'$1*');
 if(!/^[\d.\s*/+()-]+$/.test(t.replace(/Math\.PI/g,'')))return null;try{return Function('return '+t)()*u;}catch{console.log('ILLISIBLE',t);return null;}
}
let nb=0;for(const level of niveaux)for(const s of curriculum[level].skills)for(const d of [0,1,2]){if(!d)nb++;
 const vus=new Set();
 for(let i=0;i<N;i++){
  const ex=generateFor(level,s.id,d),a=ex.answer,fs=a.kind==='fields'?a.fields:[a];vus.add(ex.question+ex.formula+JSON.stringify([a,ex.meta]));
  const juste=fs.map(f=>f.kind==='choice'?f.expected:f.expected.d===1?String(f.expected.n):f.expected.n+'/'+f.expected.d);
  if(grade(ex,juste).status!=='correct')err(ex,'bonne réponse refusée');
  if(a.kind!=='fields'&&a.kind==='number'&&grade(ex,[answerText(a).replace(/ ?(cm²|dm²|m²|cm³|km\/h|m\/s|L\/min|g\/cm³|m³|km|dm|cm|mm|mL|m|L|min|°|°C|g|%|€)$/,'')]).status!=='correct')err(ex,'réponse affichée refusée '+answerText(a));
  const tout=[ex.question,ex.formula,ex.hint,...ex.steps].join(' \n ');
  if(/undefined|NaN|null|\(s\)|(?<![\d,])[01] (carrés|jetons|dixièmes|centièmes|millièmes|rangs|répétitions|issues|cartes|tours)/.test(tout))err(ex,'texte : '+tout);
  for(const h of tout.matchAll(/\[\[(.+?)\]\](?!\])/g)){
   X=ex.meta.x!==undefined&&(level==='4e'||level==='3e'||level==='5e'&&!/^x = \d/.test(h[1]))?ex.meta.x:undefined;V=ex.meta.v??{};const p=(ex.meta.v?h[1]:h[1].replace(/^(?!x )\w[\w′]* = (?=.*\d)/,'')).split(/ ([=<>≈≠]) /);
   for(let k=0;k+2<p.length;k+=2){const x=val(p[k]),y=val(p[k+2]);if(x===null||y===null)continue;egalites++;
    // « 14,2 × 100 = 1420 cm » : l'unité peut n'être écrite qu'une fois
    const uni=t=>t.replace(/(?<=[\dπ)]) ?(km|m²|dm²|cm²|cm³|dm³|m³|dm|cm|mm|m|L|min|€)$/,''),z=val(uni(p[k])),w=val(uni(p[k+2]));
    const deux=/\d ?(?:[cdkm]?m[²³]?|L)$/.test(p[k])&&/\d ?(?:[cdkm]?m[²³]?|L)$/.test(p[k+2]),A=deux?x:z??x,B=deux?y:w??y,e=Math.abs(A-B)<1e-9*Math.max(Math.abs(A),Math.abs(B))+1e-14;
    if(p[k+1]==='≈'?Math.abs(A-B)>.5*10**-((p[k+2].match(/,(\d+)/)?.[1]??'').length)+1e-9:p[k+1]==='≠'?e:p[k+1]==='='?!e:p[k+1]==='<'?!(A<B&&!e):!(A>B&&!e))err(ex,'égalité fausse : '+h[1]);}
  }
  X=undefined;V={};for(const l of ex.steps){const h=l.match(/^\[\[= (.+)\]\]$/);if(h){egalites++;if(Math.abs(val(h[1])-val(ex.formula))>1e-9)err(ex,'ligne fausse : '+h[1]);}}
  const som=ex.id==='moyenne'&&ex.steps[0].match(/\[\[(.+?)\]\]\. La somme est \[\[(.+?)\]\]/);if(som){egalites++;if(Math.abs(val(som[1])-val(som[2]))>1e-9)err(ex,'somme fausse');}
  if(a.kind==='number'){const der=ex.steps.join(' '),n=answerText({...a,label:''});if(!der.replace(/\/1(?!\d)/g,'').includes(n))err(ex,'réponse '+n+' absente du corrigé');}
  figureFor(ex);
  if(ex.meta.k&&/aire-disque|cylindre/.test(ex.id)){const v=fs[0].expected,g=Math.PI*ex.meta.k,p=ex.id==='aire-disque'?10:1;if(Math.round(g*p)/p!==v.n/v.d)err(ex,'arrondi');}
  if(lire&&i<1)console.log('\n#',s.chapter,s.id,d,'\n'+[ex.question,ex.formula,'? '+ex.hint,...ex.steps.map(x=>'- '+x),'= '+answerText(a)].filter(Boolean).join('\n').replace(/\[\[|\]\](?!\])/g,''));
 }
 if(vus.size<25)console.log('peu d’énoncés :',s.id,d,vus.size);
 competenceFor(level,s.id);
}
for(let i=0;i<300;i++)for(const [level,chapter] of niveaux.flatMap(l=>[[l,0],[l,1+i%curriculum[l].chapters.length]]))for(const size of [5,10,20]){const t=createTest({level,chapter,size});const r=evaluateTest(t,t.exercises.map(e=>(e.answer.kind==='fields'?e.answer.fields:[e.answer]).map(f=>f.kind==='choice'?f.expected:f.expected.n+'/'+f.expected.d)));if(r.correct!==size)ko++;}
console.log(nb+' savoir-faire, '+nb*3*N+' tirages, '+egalites+' égalités recalculées, '+ko+' erreur(s)');process.exitCode=ko?1:0;
