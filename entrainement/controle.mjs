/* Contrôle : node entrainement/controle.mjs [tirages] [--lire]
   Recalcule toutes les égalités des corrigés, vérifie les réponses et la langue. */
import {SKILLS,generate} from './sixieme.mjs';
import {grade,answerText,parseNumber} from './moteur.mjs';
import {competenceFor} from './competences.mjs';
import {createTest,evaluateTest} from './moteur-test.mjs';
import {figureFor} from './figures.mjs';
const N=Number(process.argv[2])||1000,lire=process.argv.includes('--lire');let ko=0,egalites=0;
const err=(ex,m)=>{if(ko++<15)console.log('ERREUR',ex.id,ex.difficulty,m,'|',ex.question);};
const FACT={km:1e6,m:1e3,dm:100,cm:10,mm:1,'m²':1e6,'dm²':1e4,'cm²':100,'cm³':1,L:1000,min:1,'°':1,'€':1,'%':0.01};
function val(t){ // valeur d'un membre, unités converties
 t=t.trim();let u=1;const hm=t.match(/^(?:(\d+) min \+ )?(?:(\d+) h)?(?: ?(\d+) min)?$/);
 if(hm&&/h|min/.test(t))return Number(hm[1]||0)+60*Number(hm[2]||0)+Number(hm[3]||0);
 const m=t.match(/ ?(km|m²|dm²|cm²|cm³|dm|cm|mm|m|L|min|€|%)$/);if(m){u=FACT[m[1]];t=t.slice(0,m.index);}
 t=t.replace(/°/g,'').replace(/(\d) (?=\d{3})/g,'$1').replace(/,/g,'.').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');
 if(!/^[\d.\s*/+()-]+$/.test(t))return null;return Function('return '+t)()*u;
}
for(const s of SKILLS)for(const d of [0,1,2]){
 const vus=new Set();
 for(let i=0;i<N;i++){
  const ex=generate(s.id,d),a=ex.answer,fs=a.kind==='fields'?a.fields:[a];vus.add(ex.question+ex.formula);
  const juste=fs.map(f=>f.kind==='choice'?f.expected:f.expected.d===1?String(f.expected.n):f.expected.n+'/'+f.expected.d);
  if(grade(ex,juste).status!=='correct')err(ex,'bonne réponse refusée');
  if(a.kind!=='fields'&&a.kind==='number'&&grade(ex,[answerText(a).replace(/ ?(cm²|dm²|m²|cm³|km|cm|mm|m|L|min|°|€)$/,'')]).status!=='correct')err(ex,'réponse affichée refusée '+answerText(a));
  const tout=[ex.question,ex.formula,ex.hint,...ex.steps].join(' \n ');
  if(/undefined|NaN|null|\(s\)|(?<![\d,])[01] (carrés|jetons|dixièmes|centièmes|millièmes|rangs|répétitions|issues|cartes|tours)/.test(tout))err(ex,'texte : '+tout);
  for(const h of tout.matchAll(/\[\[(.+?)\]\]/g)){
   const p=h[1].replace(/^\w+ = (?=.*\d)/,'').split(/ ([=<>]) /);let g=null;
   for(let k=0;k+2<p.length;k+=2){const x=val(p[k]),y=val(p[k+2]);if(x===null||y===null)continue;egalites++;
    // « 14,2 × 100 = 1420 cm » : l'unité peut n'être écrite qu'une fois
    const uni=t=>t.replace(/ ?(km|m²|dm²|cm²|cm³|dm|cm|mm|m|L|min|€)$/,''),z=val(uni(p[k])),w=val(uni(p[k+2]));
    const deux=/(km|m|dm|cm|mm|²|³|L)$/.test(p[k])&&/(km|m|dm|cm|mm|²|³|L)$/.test(p[k+2]),A=deux?x:z??x,B=deux?y:w??y,e=Math.abs(A-B)<1e-9*Math.max(1,Math.abs(A));
    if(p[k+1]==='='?!e:p[k+1]==='<'?!(A<B&&!e):!(A>B&&!e))err(ex,'égalité fausse : '+h[1]);}
  }
  if(a.kind==='number'){const der=ex.steps.join(' '),n=answerText({...a,label:''});if(!der.replace(/\/1(?!\d)/g,'').includes(n))err(ex,'réponse '+n+' absente du corrigé');}
  figureFor(ex);
  if(lire&&i<2)console.log('\n#',s.chapter,s.id,d,'\n',ex.question,'\n',ex.formula,'\n ?',ex.hint,'\n -',ex.steps.join('\n - '),'\n =',answerText(a));
 }
 if(vus.size<25)console.log('peu d’énoncés :',s.id,d,vus.size);
 competenceFor('6e',s.id);
}
for(let i=0;i<300;i++)for(const chapter of [0,1+i%19])for(const size of [5,10,20]){const t=createTest({level:'6e',chapter,size});const r=evaluateTest(t,t.exercises.map(e=>(e.answer.kind==='fields'?e.answer.fields:[e.answer]).map(f=>f.kind==='choice'?f.expected:f.expected.n+'/'+f.expected.d)));if(r.correct!==size)ko++;}
console.log(SKILLS.length+' savoir-faire, '+SKILLS.length*3*N+' tirages, '+egalites+' égalités recalculées, '+ko+' erreur(s)');process.exitCode=ko?1:0;
