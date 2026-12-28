/* node generateurs/test-generateurs.mjs ; aucune dépendance. */
import assert from 'node:assert/strict';
import {CHAPTERS,SKILLS,generate} from './sixieme.mjs';
import {grade,parseNumber,answerText} from './moteur.mjs';
let seed=0x5EED2027;
const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};
const integer=(n,min,max)=>assert(Number.isSafeInteger(n)&&n>=min&&n<=max,`valeur hors domaine : ${n}`);
function eq(v,n,d=1){
 assert(Number.isSafeInteger(n)&&Number.isSafeInteger(d)&&d>0);
 assert(Number.isSafeInteger(v.n)&&Number.isSafeInteger(v.d)&&v.d>0);
 assert.equal(BigInt(v.n)*BigInt(d),BigInt(n)*BigInt(v.d));
}
function val(ex,n,d=1){assert.equal(ex.answer.kind,'number');eq(ex.answer.expected,n,d);}
function opt(ex,w){assert.equal(ex.answer.kind,'choice');assert.equal(ex.answer.expected,w);assert.equal(new Set(ex.answer.options).size,ex.answer.options.length);assert.equal(ex.answer.options.filter(x=>x===w).length,1);}
function pair(ex,a,b){assert.equal(ex.answer.kind,'fields');assert.equal(ex.answer.fields.length,2);eq(ex.answer.fields[0].expected,a);eq(ex.answer.fields[1].expected,b);}
// Oracles spécifiques : les réponses sont recalculées depuis les paramètres,
// sans réutiliser les fonctions de calcul du générateur ou du moteur.
function verify(ex){
 const m=ex.meta;
 switch(ex.id){
 case 'comparer':integer(m.t,10,1000);assert(m.a>0&&m.b>0);opt(ex,m.a<m.b?'<':m.a===m.b?'=':'>');break;
 case 'arrondir':integer(m.v,1,100000);integer(m.t,1,100);val(ex,Math.round(m.v/100),m.t);break;
 case 'rang':integer(m.t,10,1000);integer(m.v,1,1000000);assert(['chiffre','valeur','nombre'].includes(m.mode));if(m.mode==='chiffre')val(ex,m.v%10);else if(m.mode==='valeur')val(ex,m.v%10,m.den);else val(ex,m.v);break;
 case 'milieu':assert(m.a>0&&m.t>0);val(ex,m.a,m.t);break;
 case 'cercle':assert(m.a>0&&m.t>0);val(ex,m.a+m.a,m.t);break;
 case 'somme':assert(m.a>0&&m.b>0&&m.t>0);val(ex,m.b+m.a,m.t);break;
 case 'difference':assert(m.a>=m.b&&m.b>0&&m.t>0);val(ex,m.a-m.b,m.t);break;
 case 'effectif':{const total=m.a+m.b+m.c;integer(total,1,35);assert(m.a>0&&m.b>0&&m.c>0);val(ex,total);break;}
 case 'filtre':assert.equal(m.rows.length,4);m.rows.forEach(v=>integer(v,5,25));integer(m.threshold,10,18);val(ex,m.rows.reduce((s,v)=>s+Number(m.criterion==='au moins'?v>=m.threshold:m.criterion==='strictement plus de'?v>m.threshold:v<=m.threshold),0));break;
 case 'partage':assert(m.a>0&&m.a<m.b);val(ex,m.a,m.b);break;
 case 'quotient-fraction':assert(m.a>0&&m.b>0);val(ex,m.a,m.b);break;
 case 'produit':assert(m.a>0&&m.b>0);val(ex,m.a*m.b,10**m.p*10**m.s);break;
 case 'puissance-dix':assert(m.a>0&&m.t>0);val(ex,m.k>=0?m.a*10**m.k:m.a,m.t*(m.k<0?10**(-m.k):1));break;
 case 'type-angle':integer(m.a,0,360);opt(ex,m.a===0?'Nul':m.a===360?'Plein':m.a===180?'Plat':m.a===90?'Droit':m.a<90?'Aigu':'Obtus');break;
 case 'bissectrice':integer(m.a,1,89);val(ex,2*m.a,2);break;
 case 'perimetre':assert(m.a>m.b&&m.b>0&&m.t>0);val(ex,m.a+m.b+m.a+m.b,m.t);break;
 case 'longueur-conversion':assert(m.a>0&&m.t>0);val(ex,m.a*100,m.t);break;
 case 'division-euclidienne':assert(m.a>0&&m.b>1);pair(ex,Math.floor(m.a/m.b),m.a%m.b);assert(m.a%m.b>=0&&m.a%m.b<m.b);break;
 case 'division-decimale':integer(m.b,2,9);assert(m.a>0&&m.t>0);val(ex,m.a,m.b*m.t);break;
 case 'somme-difference':assert(m.sum>m.b&&m.b>0);val(ex,m.sum+m.b,2);break;
 case 'motif':assert(m.a>0&&m.b>0&&m.k>=2);{let v=m.a;for(let i=1;i<m.k;i++)v+=m.b;val(ex,v);}break;
 case 'mediatrice':assert(m.a>0&&m.b>0);opt(ex,m.a===m.b?'Oui':'Non');break;
 case 'symetrie':assert(m.n>0&&m.t>0);val(ex,m.n,m.t);break;
 case 'duree':integer(m.a,0,1439);integer(m.b,m.a+1,1439);val(ex,m.b-m.a);break;
 case 'horaire':integer(m.a,0,1439);integer(m.a+m.duration,0,1439);pair(ex,Math.floor((m.a+m.duration)/60),(m.a+m.duration)%60);break;
 case 'somme-fractions':assert(m.b>0&&m.a>0&&m.a<m.b&&m.c>0&&m.c<m.b);val(ex,m.a+m.c,m.b);break;
 case 'fraction-nombre':assert(m.a>0&&m.a<m.b&&m.b>0&&m.n>0);val(ex,m.a*m.n,m.b);break;
 case 'pourcentage':integer(m.p,0,100);assert(m.n>0);val(ex,m.n*m.p,100);break;
 case 'aire':assert(m.a>m.b&&m.b>0&&m.t>0);val(ex,m.a*m.b,m.t*m.t);break;
 case 'aire-conversion':assert(m.a>0&&m.t>0);val(ex,10*10*m.a,m.t);break;
 case 'proportionnalite':assert(m.a>0&&m.b>m.a);integer(m.u,100,500);val(ex,m.b*m.u,100);break;
 case 'echelle':assert(m.a>0&&m.k>0);val(ex,m.a*m.k,100*m.t);break;
 case 'triangle-angles':assert(m.a>0&&m.b>0&&m.a+m.b<180);val(ex,180-(m.a+m.b));break;
 case 'triangle-existence':assert(m.a>0&&m.b>=m.a&&m.c>=m.b);opt(ex,m.a+m.b>m.c&&m.a+m.c>m.b&&m.b+m.c>m.a?'Oui':'Non');break;
 case 'boucle':assert(m.a>=0&&m.b>0&&m.n>0);{let x=m.a;for(let i=0;i<m.n;i++)x+=m.b;val(ex,x);}break;
 case 'probabilite':integer(m.n,6,10);integer(m.k,1,m.n+1);{const outcomes=Array.from({length:m.n},(_,i)=>i+1);val(ex,outcomes.filter(v=>v<m.k).length,outcomes.length);}break;
 case 'frequence':assert(m.a>0&&m.a<m.n);val(ex,m.a,m.n);break;
 case 'volume':assert(m.a>0&&m.b>0&&m.c>0);val(ex,m.a*m.b*m.c);break;
 case 'contenance':assert(m.n>0);val(ex,m.n,1000);break;
 default:throw Error('Oracle absent : '+ex.id);
 }
}
function rationalInputs(v){
 const a=[String(v.n)+'/'+v.d,String(v.n*2)+'/'+(v.d*2)];
 // Produit une écriture décimale exacte uniquement pour les rationnels finis.
 let d=v.d;while(d%2===0)d/=2;while(d%5===0)d/=5;
 if(d===1){
   const s=(v.n/v.d).toFixed(9).replace(/\.?0+$/,''); 
   if(v.n===0){a.push('0','0,0','0.0');}
   else{a.push(s,s.replace('.',','));if(!s.includes('.'))a.push(s+'.0',s+',0');}
 }
 return [...new Set(a)];
}
function raw(a){return a.kind==='choice'?a.expected:rationalInputs(a.expected)[0];}
function checkInputs(ex){
 const a=ex.answer;
 if(a.kind==='fields'){
   const baseline=a.fields.map(raw);assert.equal(grade(ex,baseline).status,'correct');
   a.fields.forEach((v,i)=>{for(const entry of rationalInputs(v.expected)){const copy=[...baseline];copy[i]=entry;assert.equal(grade(ex,copy).status,'correct');}const w=[...baseline];w[i]=String(v.expected.n+v.expected.d)+'/'+v.expected.d;assert.equal(grade(ex,w).status,'wrong');});
 } else if(a.kind==='choice'){
   for(const option of a.options)assert.equal(grade(ex,option).status,option===a.expected?'correct':'wrong');
 } else {
   for(const entry of rationalInputs(a.expected))assert.equal(grade(ex,entry).status,'correct',ex.id+' '+entry);
   for(const num of [a.expected.n+a.expected.d,a.expected.n-a.expected.d])assert.equal(grade(ex,num+'/'+a.expected.d).status,'wrong');
   assert.equal(grade(ex,'1/0').status,'invalid');
 }
 assert.equal(grade(ex,[]).status,'invalid');
}
assert.equal(CHAPTERS.length,19);
assert.deepEqual([...new Set(SKILLS.map(s=>s.chapter))].sort((a,b)=>a-b),Array.from({length:19},(_,i)=>i+1));
assert.equal(new Set(SKILLS.map(s=>s.id)).size,SKILLS.length);
for(const s of ['','1/0','1//2','1e2','1 2','2+2','NaN','Infinity','1,2.3','<script>','2/3/4','1/2,0'])assert.equal(parseNumber(s),null,s);
for(const s of ['0,5','0.5','1/2','2/4',' 5/10 '])eq(parseNumber(s),1,2);
assert.equal(parseNumber('0').n,0);
const banned=/\b(?:rouge|rouges|bleu|bleue|bleues|bleus|vert|verte|verts|vertes|jaune|jaunes|noir|noire|noirs|noires|blanc|blanche|blancs|blanches|orange|violet|violette|rose)\b/i;
let total=0;
console.log('Générateur | Découverte | Standard | Approfondissement | Total | Énoncés distincts');
for(const s of SKILLS){
 const fingerprints=new Set(),comparisonOptions=new Set();
 for(let d=0;d<3;d++)for(let i=0;i<1000;i++){
   const ex=generate(s.id,d,random);
   assert(ex.question&&ex.hint&&ex.steps.length>=2&&ex.steps.every(x=>typeof x==='string'&&x.trim()));
   assert(!banned.test(ex.question));
   const parts=[ex.question,ex.formula,ex.hint,...ex.steps,answerText(ex.answer)];
   assert(!/NaN|undefined|Infinity/.test(parts.join(' ')));
   for(const p of parts){assert.equal((p.match(/\[\[/g)||[]).length,(p.match(/\]\]/g)||[]).length,'maths délimitées');assert(!/\[\[[^\]]*\n/.test(p));}
   verify(ex);
   if(s.id==='comparer')comparisonOptions.add(ex.answer.expected);
   checkInputs(ex);
   fingerprints.add(ex.question+'|'+ex.formula);
   total++;
 }
 if(s.id==='comparer')assert.equal(comparisonOptions.size,3,'les trois symboles doivent pouvoir être corrects');
 console.log(s.id+' | 1000 | 1000 | 1000 | 3000 | '+fingerprints.size);
}
assert.throws(()=>generate('inconnu'));assert.throws(()=>generate(SKILLS[0].id,3));
console.log('TOTAL : '+SKILLS.length+' générateurs ; '+total+' tirages vérifiés ; 0 échec.');
