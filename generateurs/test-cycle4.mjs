/* Oracle indépendant à partir de l'énoncé et de la formule affichés.
   La famille est utilisée comme routeur uniquement ; aucune valeur de meta
   ni de answer ne sert à calculer la réponse. Rationnels BigInt, sans eval. */
import assert from 'node:assert/strict';
import {curriculum,generateFor} from './catalogue.mjs';
import {grade,answerText} from './moteur.mjs';
const R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert.notEqual(d,0n);return d<0n?[-n,-d]:[n,d]};
const add=([a,b],[c,d])=>R(a*d+b*c,b*d),neg=([a,b])=>R(-a,b),sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>R(a*c,b*d),div=([a,b],[c,d])=>R(a*d,b*c),rel=([a,b],[c,d])=>a*d===b*c?0:a*d<b*c?-1:1;
const int=([a,b])=>{assert.equal(a%b,0n);return a/b;};
const abs=([a,b])=>R(a<0n?-a:a,b),sum=xs=>xs.reduce(add,R(0)),prod=xs=>xs.reduce(mul,R(1)),asNum=([a,b])=>Number(a)/Number(b);
const supers='⁰¹²³⁴⁵⁶⁷⁸⁹';
const plain=s=>s.replaceAll('−','-').replace(/([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g,(_m,v)=>'^'+[...v].map(c=>c==='⁻'?'-':supers.indexOf(c)).join(''));
function read(s){s=s.trim().replaceAll('−','-').replaceAll(' ','');if(s.includes('/')){const [a,b]=s.split('/');return div(read(a),read(b));}const m=s.match(/^([+-]?)(\d+)(?:[,.](\d+))?$/);assert(m,s);return R((m[1]==='-'?-1n:1n)*BigInt(m[2]+(m[3]??'')),10n**BigInt((m[3]??'').length));}
const nums=s=>[...s.matchAll(/[−-]?\d+(?:,\d+)?(?:\/[−-]?\d+(?:,\d+)?)?/g)].map(m=>read(m[0]));
const markers=s=>[...s.matchAll(/\[\[([^\]]+)\]\]/g)].map(x=>x[1]);
const C=(a,b)=>['<','=','>'][rel(a,b)+1],Y=x=>x?'Oui':'Non';
function power(a,k){if(k<0n)return div(R(1),power(a,-k));return R(a[0]**k,a[1]**k);}
// Tokenisation des fractions littérales avant les autres opérateurs (a/b est une fraction).
function arithmetic(source){
 const s=plain(source).replace(/\s/g,'');let pos=0;const tok=s.match(/\d+(?:,\d+)?(?:\/-?\d+(?:,\d+)?)?|[()+\-×÷\/^]/g)||[];
 assert.equal(tok.join(''),s,'Expression non analysable : '+source);
 const peek=()=>tok[pos];
 function atom(){const t=tok[pos++];if(t==='('){const v=addition();assert.equal(tok[pos++],')');return v;}assert.match(t??'',/^\d/);return read(t);}
 function exponent(){let x=atom();if(peek()==='^'){pos++;x=power(x,int(unary()));}return x;}
 function unary(){if(peek()==='-'){pos++;return neg(unary());}if(peek()==='+'){pos++;return unary();}return exponent();}
 function product(){let x=unary();while(['×','÷','/'].includes(peek())){const op=tok[pos++],y=unary();x=op==='×'?mul(x,y):div(x,y);}return x;}
 function addition(){let x=product();while(['+','-'].includes(peek())){const op=tok[pos++],y=product();x=op==='+'?add(x,y):sub(x,y);}return x;}
 const result=addition();assert.equal(pos,tok.length,s);return result;
}
function at(expression,x){const s=plain(expression).replace(/\s/g,'').replace(/(\d|\))(?=x|\()/g,'$1×').replace(/x/g,'('+x+')');return arithmetic(s);}
function linearCoeffs(expression){const b=at(expression,0),a=sub(at(expression,1),b);return [a,b];}
function solve(expression){const [l,r]=expression.split('=');const [a,b]=linearCoeffs(l),[c,d]=linearCoeffs(r);return div(sub(d,b),sub(a,c));}
function squareRoot(n){assert(n>=0n);let i=0n;while((i+1n)*(i+1n)<=n)i++;return i;}
function squareExact(r){const n=int(r),a=squareRoot(n);assert.equal(a*a,n);return R(a);}
const rounded=(x,p)=>{const t=10**p;return R(Math.floor(x*t+0.5),t);};
function oracle(ex){
 const question=ex.question,f=ex.formula,m=markers(question),a=nums(question),b=nums(f),family=ex.meta.family;
 const n=i=>int(a[i]);
 switch(family){
 case 'priorite':case 'division-decimale':case 'relatifs-somme':case 'fraction-somme':case 'carre-cube':case 'puissance-expression':case 'relatifs-produit':case 'relatifs-priorites':case 'fraction-produit':case 'puissance-negative':return arithmetic(f);
 case 'oppose':return [neg(a[0]),abs(a[0])];
 case 'compare-relatifs':case 'fraction-comparer':return C(b[0],b[1]);
 case 'deplacement':return [add(a[0],a[2]),add(a[1],a[3])];
 case 'axe':assert(n(0)===0n||n(1)===0n);return n(1)===0n?'Axe des abscisses':'Axe des ordonnées';
 case 'triangle-angle':return sub(R(180),question.includes('isocèle')?mul(R(2),a[0]):add(a[0],a[1]));
 case 'temperature':return question.includes('augmente')?add(a[0],a[1]):sub(a[0],a[1]);
 case 'divisibilite':assert(n(1)>0n);return Y(n(0)%n(1)===0n);
 case 'euclide':assert(n(1)>0n);return [R(n(0)/n(1)),R(n(0)%n(1))];
 case 'symetrie-centre':return [sub(mul(R(2),a[2]),a[0]),sub(mul(R(2),a[3]),a[1])];
 case 'symetrie-longueur':return [a[0],a[1]];
 case 'prix':return mul(div(a[1],a[0]),a[2]);
 case 'pourcentage':if(question.includes('prix'))return mul(a[0],add(R(1),div(question.includes('diminue')?neg(a[1]):a[1],R(100))));return div(mul(a[0],a[1]),R(100));
 case 'moyenne':{
   if(question.includes('effectifs')){const values=[];for(const line of f.split('\n')){const [v,k]=nums(line);for(let i=0n;i<int(k);i++)values.push(v);}return div(sum(values),R(values.length));}
   return div(sum(b),R(b.length));}
 case 'frequence':return mul(div(a[0],a[1]),R(100));
 case 'substitution':return at(m[0],asNum(nums(m[1])[0]));
 case 'reduction':return linearCoeffs(m[0]);
 case 'equation':return solve(m[0]);
 case 'angles-paralleles':return a.length===2?Y(rel(a[0],a[1])===0):a[0];
 case 'parallelogramme':return question.includes('aire')?mul(a[0],a[1]):mul(R(2),add(a[0],a[1]));
 case 'triangle-aire':return div(mul(a[0],a[1]),R(2));
 case 'mediane':return div(a[0],R(2));
 case 'grandeur':return question.includes('facture')?div(sub(a[2],a[0]),a[1]):add(a[0],mul(a[1],a[2]));
 case 'programme':{
   if(f.includes('Si x')){let x=b[0];return rel(x,b[1])>0?add(x,b[2]):sub(x,b[3]);}
   if(f.includes('Répéter')){let x=b[0];for(let i=0n;i<int(b[1]);i++)x=f.includes('multiplier')?mul(x,b[2]):add(x,b[2]);return x;}
   return add(mul(b[0],b[1]),b[2]);}
 case 'probabilite-urne':{let total=sum(a);return div(question.includes('ne pas obtenir')?sub(total,a[0]):a[0],total);}
 case 'probabilite-frequence':return div(a[1],a[0]);
 case 'prisme':return question.includes('pyramide')?div(mul(a[0],a[1]),R(3)):question.includes('triangulaire')?div(prod(a),R(2)):prod(a);
 case 'volume-pi':return question.includes('boule')?div(mul(R(4),power(a[0],3n)),R(3)):div(mul(power(a[0],2n),a[1]),R(question.includes('cône')?3:1));
 case 'racine':{const k=squareRoot(n(0));assert(k*k<n(0)&&(k+1n)**2n>n(0));return [R(k),R(k+1n)];}
 case 'pythagore':{const diff=question.includes('BC =');const square=diff?sub(power(a[1],2n),power(a[0],2n)):add(power(a[0],2n),power(a[1],2n));return question.includes('dixième')?rounded(Math.sqrt(asNum(square)),1):squareExact(square);}
 case 'pythagore-verifier':{assert(n(0)+n(1)>n(2)&&n(0)+n(2)>n(1)&&n(1)+n(2)>n(0));const ok=rel(add(power(a[0],2n),power(a[1],2n)),power(a[2],2n))===0;return question.includes('propriété')?(ok?'Réciproque : rectangle en A':'Contraposée : pas rectangle en A'):Y(ok);}
 case 'translation':return [add(a[4],sub(a[2],a[0])),add(a[5],sub(a[3],a[1]))];
 case 'parallelogramme-coord':return [add(a[0],sub(a[4],a[2])),add(a[1],sub(a[5],a[3]))];
 case 'ratio':return [div(mul(a[0],a[1]),add(a[1],a[2])),div(mul(a[0],a[2]),add(a[1],a[2]))];
 case 'developper':return linearCoeffs(m[0]);
 case 'factoriser':{const [A,B]=linearCoeffs(m[0]),k=nums(m[1])[0];return [div(A,k),div(B,k)];}
 case 'grandeur-quotient':return div(a[0],a[1]);
 case 'mediane-etendue':{const x=[...b].sort(rel),n=x.length,mid=n%2?x[(n-1)/2]:div(add(x[n/2-1],x[n/2]),R(2));return [mid,sub(x.at(-1),x[0])];}
 case 'equation-probleme':return div(sub(a[2],a[0]),a[1]);
 case 'milieux':return question.includes('MN =')?mul(R(2),a[0]):div(a[0],R(2));
 case 'puissance-produit':{const v=nums(plain(m[0]));return question.includes('base c')?mul(v[0],v[2]):add(v[1],v[3]);}
 case 'cercle-rectangle':return question.includes('rayon')?div(a[0],R(2)):sub(R(90),a[0]);
 case 'equation-deux-membres':return question.includes('tarifs')?div(sub(a[2],a[0]),sub(a[1],a[3])):solve(m[0]);
 case 'fonction':{
   const exp=m[0].split('=')[1];if(question.includes('antécédent')){const [c,d]=linearCoeffs(exp);return div(sub(nums(m[1])[0],d),c);}return at(exp,asNum(nums(m[1])[0]));}
 case 'probabilite-deux':{const total=n(0)+n(1);let ok=0n;for(let i=0n;i<total;i++)for(let j=0n;j<total;j++)if(i<n(0)&&j<n(0))ok++;return R(ok,total*total);}
 case 'arithmetique-pgcd':{let g=1n;for(let i=1n;i<=n(0)&&i<=n(1);i++)if(n(0)%i===0n&&n(1)%i===0n)g=i;return R(g);}
 case 'facteurs-premiers':{let x=n(0);const counts=[];for(const p of [2n,3n,5n]){let k=0n;while(x%p===0n){x/=p;k++;}counts.push(R(k));}assert.equal(x,1n);return counts;}
 case 'triangles-semblables':return question.includes('égaux')?[a[0],a[1]]:mul(div(a[1],a[0]),a[2]);
 case 'double-distributivite':{const f0=at(m[0],0),f1=at(m[0],1),fm=at(m[0],-1);return [sub(div(add(f1,fm),R(2)),f0),div(sub(f1,fm),R(2)),f0];}
 case 'notation-scientifique':{let v=nums(m[0])[0],e=0n;assert(rel(v,R(0))>0);while(rel(v,R(10))>=0){v=div(v,R(10));e++;}while(rel(v,R(1))<0){v=mul(v,R(10));e--;}return [v,R(e)];}
 case 'produit-nul':{const exp=plain(m[0]).replace(/\s/g,''),[l,r]=exp.replace(/^\(|\)=0$/g,'').split(')('),roots=[solve(l+'=0'),solve(r+'=0')].sort(rel);assert(rel(...roots)<0);return roots;}
 case 'equation-carre':{const x=squareExact(a[0]);return [neg(x),x];}
 case 'thales':return question.includes('parallèles ?')?Y(rel(div(a[0],a[1]),div(a[2],a[3]))===0):mul(div(a[0],a[1]),a[2]);
 case 'trigonometrie':{
   if(question.includes('au degré')){const x=asNum(a[0]),y=asNum(a[1]);return rounded(Math.asin(y/Math.hypot(x,y))*180/Math.PI,0);}
   const angle=asNum(a[0])*Math.PI/180,h=asNum(a[1]),sin=Math.sin(angle),cos=Math.sin(Math.PI/2-angle),isTan=question.includes('AB ='),isCos=question.includes('Calcule AB');return rounded(h*(isTan?sin/cos:isCos?cos:sin),question.includes('dixième')?1:2);}
 case 'fonction-affine':{const v=nums(m[1]),w=nums(m[2]),co=div(sub(w[1],v[1]),sub(w[0],v[0]));return [co,sub(v[1],mul(co,v[0]))];}
 case 'homothetie':return mul(abs(a[0]),a[1]);
 case 'rotation':{let [x,y]=a;for(let i=0n;i<n(2)/90n;i++)[x,y]=[neg(y),x];return [x,y];}
 case 'agrandissement':return mul(a[0],power(a[1],question.includes('aire')?2n:3n));
 case 'programme-inverse':return div(sub(a[2],a[1]),a[0]);
 case 'tableau-grandeur':return [add(a[0],mul(a[1],a[2])),add(a[0],mul(a[1],a[3]))];
 case 'boucle-mouvement':return add(a[0],mul(a[1],b[0]));
 default:throw Error(family);
 }
}
function simplify([a,b]){let x=a<0n?-a:a,y=b;while(y)[x,y]=[y,x%y];return [a/x,b/x];}
const txt=x=>{const [n,d]=simplify(x);return n+'/'+d;};
function check(ex,own){
 const answer=ex.answer;
 if(typeof own==='string'){
   assert.equal(answer.kind,'choice');assert.equal(answer.expected,own);assert.equal(new Set(answer.options).size,answer.options.length);assert.equal(answer.options.filter(x=>x===own).length,1);
   for(const option of answer.options)assert.equal(grade(ex,[option]).status,option===own?'correct':'wrong');
 }else{
   const expected=Array.isArray(own[0])?own:[own],fields=answer.kind==='fields'?answer.fields:[answer];
   assert.equal(fields.length,expected.length);const raw=expected.map(txt);assert.equal(grade(ex,raw).status,'correct');
   fields.forEach((f,i)=>{assert.equal(f.kind,'number');assert.equal(rel(R(f.expected.n,f.expected.d),expected[i]),0);
     const [n,d]=simplify(expected[i]);const variants=[`${2n*n}/${2n*d}`];let den=d;while(den%2n===0n)den/=2n;while(den%5n===0n)den/=5n;if(den===1n){let abs=n<0n?-n:n,rem=abs%d,tail='';while(rem){rem*=10n;tail+=String(rem/d);rem%=d;assert(tail.length<=9,'Plus de neuf décimales exactes : format actuel du moteur');}const s=(n<0n?'-':'')+String(abs/d)+(tail?'.'+tail:'');variants.push(s,s.replace('.',','));}
     for(const v of variants){const x=[...raw];x[i]=v;assert.equal(grade(ex,x).status,'correct');}
     const wrong=[...raw];wrong[i]=`${n+d}/${d}`;assert.equal(grade(ex,wrong).status,'wrong');wrong[i]='1/0';assert.equal(grade(ex,wrong).status,'invalid');
   });
 }
 assert.equal(grade(ex,[]).status,'invalid');
}
const relations={checked:0,skipped:0};
function checkRelations(ex){
 for(const line of ex.steps)for(const expression of markers(line)){
  const parts=expression.split(/\s*(=|≠|≤|≥|<|>)\s*/);if(parts.length<3)continue;
  for(let i=1;i<parts.length;i+=2){
   const strip=s=>s.trim().replace(/\s*(?:cm³|cm²|cm|g\/cm³|km\/h|L\/min|€|°)$/,'').replaceAll('°','').replace(/\s/g,'');
   const l=strip(parts[i-1]),r=strip(parts[i+1]);
   if(!/^[\d,.()+−\-×÷/⁻⁰¹²³⁴⁵⁶⁷⁸⁹^]+$/.test(l)||!/^[\d,.()+−\-×÷/⁻⁰¹²³⁴⁵⁶⁷⁸⁹^]+$/.test(r)){relations.skipped++;continue;}
   const z=rel(arithmetic(l),arithmetic(r)),op=parts[i];assert(op==='='?z===0:op==='≠'?z!==0:op==='≤'?z<=0:op==='≥'?z>=0:op==='<'?z<0:z>0,expression);relations.checked++;
  }
 }
}
const forbidden=/\b(?:rouge|rouges|bleu|bleue|bleues|bleus|vert|verte|verts|vertes|jaune|jaunes|noir|noire|noirs|noires|blanc|blanche|blancs|blanches|orange|violet|violette|rose)\b/i;
const rng=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const random=rng(0x5EED2027);let total=0;
const runs=Number(process.env.RUNS||1000);
for(const level of ['5e','4e','3e']){
 const {skills,chapters}=curriculum[level];let subtotal=0;
 assert.equal(new Set(skills.map(s=>s.id)).size,skills.length);assert.equal(new Set(skills.map(s=>s.chapter)).size,chapters.length);
 for(const skill of skills){const seen=new Set();for(let d=0;d<3;d++)for(let i=0;i<runs;i++){
   const e=generateFor(level,skill.id,d,random);try{
    assert(e.question&&e.hint&&e.steps.length>=2&&e.steps.every(x=>typeof x==='string'&&x.trim()));assert(!forbidden.test(e.question));assert(!/NaN|undefined|Infinity/.test([e.question,e.formula,e.hint,...e.steps,answerText(e.answer)].join(' ')));
    for(const text of [e.question,e.formula,e.hint,...e.steps]){assert.equal((text.match(/\[\[/g)||[]).length,(text.match(/\]\]/g)||[]).length);assert(!/\[\[[^\]]*\n/.test(text));}
    check(e,oracle(e));checkRelations(e);
   }catch(error){throw Error(`${level} ${skill.id} | ${e.question} | ${e.formula} | ${answerText(e.answer)}\n${error.message}`,{cause:error});}
   seen.add(e.question+'|'+e.formula);subtotal++;total++;
 }
 console.log(`${level} · ${skill.id} : ${runs*3} tirages, ${seen.size} énoncés distincts.`);}
 console.log(`${level} : ${skills.length} savoir-faire, ${subtotal} tirages, 0 échec.`);
}
console.log(`TOTAL cycle 4 : ${total} réponses recalculées depuis les seuls énoncés et formules (famille comme routeur), 0 échec.`);
console.log(`${relations.checked} égalités ou relations numériques des corrigés contrôlées ; ${relations.skipped} non analysées (variables, unités ou fonctions).`);
