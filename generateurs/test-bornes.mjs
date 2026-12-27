/*
   Audit complémentaire : oracle à partir du texte effectivement rendu.
   Ne consulte jamais ex.meta ; écritures rationnelles exactes par BigInt.
   Parcourt de façon déterministe les branches d'aléa à cinq points,
   puis ajoute les seuils de l'arrondi. Aucune dépendance, aucun eval.
   node generateurs/test-bornes.mjs
*/
import assert from 'node:assert/strict';
import {generate,SKILLS} from './sixieme.mjs';
import {grade} from './moteur.mjs';
const R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);return d<0n?[-n,-d]:[n,d]};
const plus=([a,b],[c,d])=>R(a*d+b*c,b*d);
const minus=(a,[c,d])=>plus(a,R(-c,d));
const times=([a,b],[c,d])=>R(a*c,b*d);
const div=([a,b],[c,d])=>R(a*d,b*c);
const rel=([a,b],[c,d])=>a*d===b*c?0:a*d<b*c?-1:1;
const int=([a,b])=>{assert.equal(a%b,0n);return a/b;};
const read=s=>{
  const parts=s.replace(/\s/g,'').split('/');
  if(parts.length===2)return div(read(parts[0]),read(parts[1]));
  assert.equal(parts.length,1);
  const [whole,tail='']=parts[0].replace('−','-').replace(',','.').split('.');
  return R(BigInt(whole+tail),10n**BigInt(tail.length));
};
const nums=s=>[...s.matchAll(/\d+(?:,\d+)?(?:\/\d+)?/g)].map(x=>read(x[0]));
const clean=s=>s.replaceAll('[[','').replaceAll(']]','');
const clock=(h,m)=>60n*int(h)+int(m);
const multiply=(...v)=>v.reduce(times,R(1));
const add=(...v)=>v.reduce(plus,R(0));
function oracle(ex){
  const q=clean(ex.question),f=ex.formula,a=nums(q),b=nums(f);
  switch(ex.id){
    case 'comparer':return ['<','=','>'][rel(b[0],b[1])+1];
    case 'arrondir':{
      const k=q.includes('centième')?100n:q.includes('dixième')?10n:1n,[n,d]=b[0];
      return R((2n*n*k+d)/(2n*d),k);
    }
    case 'rang':{
      const k=q.includes('millièmes')?1000n:q.includes('centièmes')?100n:10n;
      const [n,d]=a[0];return R((n*k/d)%10n,k);
    }
    case 'milieu':return div(a[0],R(2));
    case 'cercle':return times(a[0],R(2));
    case 'somme':return plus(b[0],b[1]);
    case 'difference':return minus(b[0],b[1]);
    case 'effectif':return add(...b);
    case 'filtre':{
      const threshold=int(a[0]),values=[...f.matchAll(/:\s*(\d+) min/g)].map(x=>BigInt(x[1]));
      assert.equal(values.length,4);
      return R(values.filter(v=>q.includes('au moins')?v>=threshold:q.includes('au plus')?v<=threshold:v>threshold).length);
    }
    case 'partage':return div(a[1],a[0]);
    case 'quotient-fraction':return b[0];
    case 'produit':case 'puissance-dix':return times(b[0],b[1]);
    case 'type-angle':{
      const n=int(a[0]);return n===0n?'Nul':n===360n?'Plein':n===180n?'Plat':n===90n?'Droit':n<90n?'Aigu':'Obtus';
    }
    case 'bissectrice':return div(a[0],R(2));
    case 'perimetre':return times(R(2),plus(a[0],a[1]));
    case 'longueur-conversion':return times(a[0],R(100));
    case 'division-euclidienne':{
      const n=int(a[0]),d=int(a[1]);assert(d>0n);return [R(n/d),R(n%d)];
    }
    case 'division-decimale':assert(int(b[1])>=2n&&int(b[1])<=9n);return div(b[0],b[1]);
    case 'somme-difference':return div(plus(a[0],a[1]),R(2));
    case 'motif':{
      // Le numéro 1 est aussi dans le texte ; les trois données sont aux indices 1,2,3.
      let count=int(a[1]);for(let i=1n;i<int(a[3]);i++)count+=int(a[2]);return R(count);
    }
    case 'mediatrice':return rel(a[0],a[1])===0?'Oui':'Non';
    case 'symetrie':return a[0];
    case 'duree':return R(clock(a[2],a[3])-clock(a[0],a[1]));
    case 'horaire':{
      const minutes=clock(a[0],a[1])+int(a[2]);return [R(minutes/60n),R(minutes%60n)];
    }
    case 'somme-fractions':return plus(b[0],b[1]);
    case 'fraction-nombre':return times(a[0],a[1]);
    case 'pourcentage':return div(times(a[0],a[1]),R(100));
    case 'aire':return times(a[0],a[1]);
    case 'aire-conversion':return times(a[0],R(100));
    case 'proportionnalite':return times(div(a[1],a[0]),a[2]);
    case 'echelle':return div(div(a[1],a[0]),R(100));
    case 'triangle-angles':return minus(R(180),plus(a[0],a[1]));
    case 'triangle-existence':{
      const [x,y,z]=a.map(int).sort((a,b)=>a<b?-1:a>b?1:0);return z<x+y?'Oui':'Non';
    }
    case 'boucle':{
      let n=int(b[0]);for(let i=0n;i<int(b[1]);i++)n+=int(b[2]);return R(n);
    }
    case 'probabilite':{
      const n=int(a[0]),k=int(a[3]);assert.equal(n,int(a[2]));
      let good=0n;for(let i=1n;i<=n;i++)if(i<k)good++;
      return R(good,n);
    }
    case 'frequence':return div(a[1],a[0]);
    case 'volume':return multiply(...a);
    case 'contenance':return div(a[0],R(1000));
    default:throw Error(ex.id);
  }
}
function checkAnswer(ex,own){
  const equal=(v,r)=>assert.equal(rel(R(v.n,v.d),r),0);
  const txt=r=>r[0]+'/'+r[1];
  if(typeof own==='string'){
    assert.equal(ex.answer.kind,'choice');assert.equal(ex.answer.expected,own);
    assert.equal(ex.answer.options.filter(x=>x===own).length,1);
    assert.equal(grade(ex,own).status,'correct');
  }else if(Array.isArray(own[0])){
    assert.equal(ex.answer.kind,'fields');assert.equal(ex.answer.fields.length,own.length);
    own.forEach((v,i)=>equal(ex.answer.fields[i].expected,v));
    assert.equal(grade(ex,own.map(txt)).status,'correct');
  }else{
    assert.equal(ex.answer.kind,'number');equal(ex.answer.expected,own);
    assert.equal(grade(ex,txt(own)).status,'correct');
  }
}
const stepsChecked={equalities:0,relations:0,skipped:0};
function arithmetic(s){
  // Supprimer les seules unités finales : les changements d'unité sont
  // exclus ci-dessous, pas assimilés à des égalités entre nombres nus.
  s=s.trim().replace(/(?:\s*(?:cm³|cm²|dm²|m²|cm|m|L|€|min|°|%))$/,'').replaceAll('°','').replaceAll(' ','');
  if(!/^[\d,()+−×÷/]+$/.test(s))return null;
  let p=0;const tok=s.match(/\d+(?:,\d+)?|[()+−×÷/]/g)||[];
  function atom(){const t=tok[p++];if(t==='('){const v=sum();assert.equal(tok[p++],')');return v;}assert.match(t??'',/^\d/);return read(t);}
  function product(){let x=atom();while(['×','÷','/'].includes(tok[p])){const op=tok[p++],y=atom();x=op==='×'?times(x,y):div(x,y);}return x;}
  function sum(){let x=product();while(['+','−'].includes(tok[p])){const op=tok[p++],y=product();x=op==='+'?plus(x,y):minus(x,y);}return x;}
  const v=sum();assert.equal(p,tok.length,s);return v;
}
function checkSteps(ex){
  for(const step of ex.steps)for(const m of step.matchAll(/\[\[([^\]]+)\]\]/g)){
    const x=m[1],units=[...x.matchAll(/(?<![A-Za-z])(?:cm³|cm²|dm³|dm²|m²|cm|m|L|min)(?![A-Za-z²³])|[€°%]/g)].map(x=>x[0]);
    // Les conversions d'unités et pourcentages nécessitent un oracle de
    // dimension distinct. Décompte explicite, jamais considérées validées.
    if(new Set(units).size>1||x.includes('%')||/\b\d+\s+dm\s*×/.test(x)){stepsChecked.skipped++;continue;}
    const bits=x.split(/\s*(=|≠|≤|≥|<|>)\s*/);
    if(bits.length<3)continue;
    for(let i=1;i<bits.length;i+=2){
      const a=arithmetic(bits[i-1]),b=arithmetic(bits[i+1]);
      if(!a||!b){stepsChecked.skipped++;continue;}
      const r=rel(a,b),op=bits[i],ok=op==='='?r===0:op==='≠'?r!==0:op==='≤'?r<=0:op==='≥'?r>=0:op==='<'?r<0:r>0;
      assert(ok,step);stepsChecked[op==='='?'equalities':'relations']++;
    }
  }
}
const values=[0,0.25,0.5,0.75,1-Number.EPSILON];
const NEED=Symbol('random');
const coverage=new Set();
let total=0;
function test(ex){
  try{
    checkAnswer(ex,oracle(ex));checkSteps(ex);
    const a=nums(clean(ex.question)),f=nums(ex.formula);
    if(ex.id==='comparer')coverage.add('comparer:'+oracle(ex));
    if(ex.id==='rang'&&oracle(ex)[0]===0n)coverage.add('rang:0');
    if(ex.id==='arrondir'){
      const k=ex.question.includes('centième')?100n:ex.question.includes('dixième')?10n:1n,[n,d]=f[0],remainder=n*k%d;
      if(remainder*2n===d)coverage.add('arrondir:demi');
      if(remainder*2n<d)coverage.add('arrondir:bas');
      if(remainder*2n>d)coverage.add('arrondir:haut');
    }
    if(ex.id==='division-euclidienne'){
      const d=int(a[1]),r=int(a[0])%d;
      if(r===0n)coverage.add('division:reste0');if(r===d-1n)coverage.add('division:resteMax');
    }
    if(ex.id==='triangle-existence'){
      const [x,y,z]=a.map(int);coverage.add('triangle:'+String(z<x+y?'possible':z===x+y?'aplati':'impossible'));
    }
    if(ex.id==='type-angle')coverage.add('angle:'+oracle(ex));
    if(ex.id==='filtre'){
      const n=int(oracle(ex));if(n===0n||n===4n)coverage.add('filtre:'+n);
    }
    if(ex.id==='probabilite'){
      const [n,d]=oracle(ex);if(n===0n||n===d)coverage.add('probabilite:'+String(n===0n?0:1));
    }
    if(ex.id==='horaire'&&int(oracle(ex)[1])===0n)coverage.add('horaire:minute0');
    total++;
  }catch(e){throw Error(ex.id+' d'+ex.difficulty+' | '+ex.question+' | '+ex.formula+'\n'+e.message,{cause:e});}
}
function explore(skill,d,prefix=[]){
  let i=0,ex;
  try{ex=generate(skill,d,()=>{if(i===prefix.length)throw NEED;return prefix[i++];});}
  catch(e){if(e!==NEED)throw e;assert(prefix.length<9,'trop de tirages');for(const v of values)explore(skill,d,[...prefix,v]);return;}
  test(ex);
}
for(const skill of SKILLS){
  const before=total;for(let d=0;d<3;d++)explore(skill.id,d);
  console.log(skill.id+' : '+(total-before)+' combinaisons');
}
// Arrondi à la limite du chiffre 5, avec différents rangs et retenues.
for(let d=0;d<3;d++)for(const first of [0,0.1,0.5,1-Number.EPSILON])for(const second of [0.49,0.5,0.51]){
  let i=0;test(generate('arrondir',d,()=>[first,second][i++]));
}
const expected=['comparer:<','comparer:=','comparer:>','rang:0','arrondir:demi','arrondir:bas','arrondir:haut','division:reste0','division:resteMax','triangle:possible','triangle:aplati','triangle:impossible','angle:Nul','angle:Plein','angle:Aigu','angle:Droit','angle:Obtus','angle:Plat','filtre:0','filtre:4','probabilite:0','probabilite:1','horaire:minute0'];
for(const c of expected)assert(coverage.has(c),'cas limite non couvert : '+c);
console.log('Cas limites couverts : '+expected.join(' ; '));
console.log('TOTAL : '+total+' énoncés vérifiés sans meta ; '+stepsChecked.equalities+' égalités et '+stepsChecked.relations+' comparaisons numériques contrôlées ; '+stepsChecked.skipped+' paires non analysées (variables, unités, %).');
