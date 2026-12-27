/* Run with: node entrainement/test-generators.mjs */
import assert from 'node:assert/strict';
import {SKILLS,generate,grade,parseNumber,parsePoly,answerText,formatPoly} from './generators.mjs';
let seed=123456789;function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;}
function eq(a,n,d=1){assert(Number.isSafeInteger(a.n)&&Number.isSafeInteger(a.d)&&a.d>0);assert.equal(BigInt(a.n)*BigInt(d),BigInt(n)*BigInt(a.d));}
function value(ex,n,d=1){assert.equal(ex.answer.kind,'number');eq(ex.answer.expected,n,d);}
function pol(ex,fn){assert.equal(ex.answer.kind,'polynomial');for(const x of [-7,-2,0,1,6]){let v=ex.answer.expected.reduce((a,c,i)=>a+c*x**i,0);assert.equal(v||0,fn(x)||0);}}
function ch(ex,w){assert.equal(ex.answer.kind,'choice');assert.equal(ex.answer.expected,w);assert.equal(new Set(ex.answer.options).size,ex.answer.options.length);assert(ex.answer.options.includes(w));}
function solutions(ex,fn,known){assert.equal(ex.answer.kind,'set');const vals=ex.answer.expected.map(x=>x.n/x.d).sort((a,b)=>a-b);assert.deepEqual(vals,known.sort((a,b)=>a-b));for(const x of vals)assert.equal(fn(x)||0,0);}
function verify(ex){const m=ex.meta;switch(ex.id){
case '6e-decimaux-comparer':ch(ex,m.n<m.m?'<':m.n>m.m?'>':'=');break;
case '6e-arrondir':{const k=10**m.k;const integer=Math.floor(m.n/100),rem=m.n%100;value(ex,integer+(2*rem>=100?1:0),k);break;}
case '6e-addition':value(ex,m.a+m.b,m.den);break;
case '6e-soustraction':value(ex,m.a-m.b,m.den);break;
case '6e-multiplication':value(ex,m.a*m.b,10**(m.p+m.s));break;
case '6e-division-euclidienne':{const [a,b]=ex.answer.fields;eq(a.expected,Math.floor(m.a/m.b));eq(b.expected,m.a%m.b);assert(b.expected.n>=0&&b.expected.n<m.b);break;}
case '6e-fractions-somme':value(ex,m.a+m.b,m.den);break;
case '6e-fraction-nombre':value(ex,m.num*m.n,m.den);break;
case '6e-pourcentage':value(ex,m.p*m.n,100);break;
case '6e-proportionnalite':value(ex,m.u*m.b);break;
case '5e-priorites':value(ex,m.choose===0?m.a+m.b*m.c:m.choose===1?(m.a+m.b)*m.c:m.a+m.b*(m.c+m.t));break;
case '5e-relatifs-comparer':ch(ex,m.a===m.b?'=':m.a<m.b?'<':'>');break;
case '5e-relatifs-addition':value(ex,m.a+m.b);break;
case '5e-relatifs-soustraction':value(ex,m.a-m.b);break;
case '5e-divisibilite':ch(ex,m.n%m.b===0?'Oui':'Non');break;
case '5e-fractions-somme':value(ex,m.a*m.den+m.c*m.b,m.b*m.den);break;
case '5e-pourcentages':value(ex,m.price*(100-m.p),100);break;
case '5e-carres-cubes':value(ex,m.a**m.e);break;
case '5e-substitution':value(ex,m.a*m.x+m.b);break;
case '5e-reduction':pol(ex,x=>m.a*x+(m.sub?-1:1)*m.b*x+m.c);break;
case '5e-equation':value(ex,m.b-m.a);break;
case '4e-relatifs-produit':value(ex,m.a*m.b);break;
case '4e-fraction-addition':value(ex,m.a*m.e+m.c*m.b,m.b*m.e);break;
case '4e-racine':value(ex,Math.sqrt(m.a*m.a));break;
case '4e-reduction':pol(ex,x=>m.a*x+m.c+m.b*x+m.e);break;
case '4e-ratios':value(ex,m.n*m.a,m.a+m.b);break;
case '4e-distributivite':pol(ex,x=>m.a*(m.b*x+m.c));break;
case '4e-fractions-produit':value(ex,m.a*m.c,m.b*m.e);break;
case '4e-fractions-quotient':value(ex,m.a*m.e,m.b*m.c);break;
case '4e-equation':value(ex,m.c-m.b,m.a);break;
case '4e-puissances10':value(ex,m.a+m.b);break;
case '4e-equations-deux-membres':assert(m.a!==m.c&&m.a&&m.c);value(ex,m.e-m.b,m.a-m.c);break;
case '3e-premiers':{const divisors=Array.from({length:m.n},(_,i)=>i+1).filter(x=>m.n%x===0);ch(ex,divisors.length===2?'Oui':'Non');break;}
case '3e-evolution':value(ex,m.n*(100+(m.up?m.p:-m.p)),100);break;
case '3e-double-distributivite':pol(ex,x=>(m.a*x+m.b)*(m.c*x+m.e));break;
case '3e-pythagore':value(ex,Math.sqrt(m.a**2+m.b**2));assert.equal(m.c**2,m.a**2+m.b**2);break;
case '3e-moyenne':value(ex,m.values.reduce((n,x)=>n+x,0),m.values.length);break;
case '3e-notation-scientifique':{const [a,b]=ex.answer.fields;eq(a.expected,m.a,10);eq(b.expected,m.e);assert(a.expected.n/a.expected.d>=1&&a.expected.n/a.expected.d<10);break;}
case '3e-produit-nul':solutions(ex,x=>(m.a*x-m.a*m.x)*(m.b*x-m.b*m.y),[m.x,m.y]);break;
case '3e-equation-carre':solutions(ex,x=>x*x-m.a*m.a,[-m.a,m.a]);break;
case '3e-image':value(ex,m.a*m.x+m.b);break;
case '3e-coefficient-affine':value(ex,m.y2-m.y1,m.x2-m.x1);break;
case '3e-probabilite':value(ex,m.red,m.red+m.blue+m.green);assert(m.red<m.total);break;
default:throw Error(`Test manquant : ${ex.id}`);}}
function rawNumber(a){if(a.mode==='integer')return String(a.expected.n);if(a.mode==='decimal'){return String(a.expected.n/a.expected.d).replace('.',',');}return a.expected.d===1?String(a.expected.n):`${a.expected.n}/${a.expected.d}`;}
function rawAnswer(a){switch(a.kind){case 'number':return [rawNumber(a)];case 'fields':return a.fields.map(rawNumber);case 'choice':return [a.expected];case 'polynomial':return [formatPoly(a.expected)];case 'set':return [a.expected.map(x=>x.n/x.d).reverse().join(';')];}}
function wrong(a){switch(a.kind){case 'number':return [String(a.expected.n/a.expected.d+1)];case 'fields':return a.fields.map((x,i)=>i===0?String(x.expected.n/x.expected.d+1):rawNumber(x));case 'choice':return [a.options.find(x=>x!==a.expected)];case 'polynomial':{const c=[...a.expected];c[0]+=1;return [formatPoly(c)];}case 'set':return ['999 ; 1000'];}}
assert.equal(new Set(SKILLS.map(x=>x.id)).size,SKILLS.length);
let count=0;for(const skill of SKILLS)for(let d=0;d<3;d++)for(let i=0;i<250;i++){const ex=generate(skill.id,d,random);assert(ex.question&&ex.hint&&ex.steps.length>0&&ex.steps.every(x=>typeof x==='string'&&x.length>0));assert(!/NaN|undefined|Infinity/.test([ex.question,ex.formula,ex.hint,...ex.steps,answerText(ex.answer)].join(' ')));verify(ex);assert.equal(grade(ex,rawAnswer(ex.answer)).status,'correct',`${skill.id} ${JSON.stringify(ex)} ${JSON.stringify(rawAnswer(ex.answer))}`);assert.notEqual(grade(ex,wrong(ex.answer)).status,'correct',`${skill.id} réponse fausse acceptée`);assert.equal(grade(ex,[]).status,'invalid');count++;}
// Grammar & exact arithmetic: reject malformed, unsafe and incorrectly simplified inputs.
for(const s of ['','1/0','1//2','1e2','1 2','2+2','NaN','Infinity','1,2.3','<script>','2/3/4','1/2,0'])assert.equal(parseNumber(s),null,s);
assert.deepEqual(parseNumber(' − 2 '),null);assert.deepEqual(parseNumber('−2 / 3').value,{n:-2,d:3});assert.deepEqual(parseNumber('1 234,50').value,{n:2469,d:2});assert.deepEqual(parseNumber('2.50').value,{n:5,d:2});assert.deepEqual(parseNumber('0,1').value,{n:1,d:10});assert.deepEqual(parseNumber('2/-4').value,{n:-1,d:2});assert.equal(parseNumber('2/-4').reduced,false);
assert.equal(grade({answer:{kind:'number',expected:{n:1,d:2},mode:'reduced'}},['2/4']).status,'format');assert.equal(grade({answer:{kind:'number',expected:{n:1,d:2},mode:'reduced'}},['0,5']).status,'format');assert.equal(grade({answer:{kind:'number',expected:{n:-1,d:2},mode:'reduced'}},['1/-2']).status,'format');assert.equal(grade({answer:{kind:'number',expected:{n:1,d:2},mode:'fraction-or-integer'}},['0,5']).status,'format');
for(const s of ['2(x+1)','x*x+1','x^3','x/2','1 2x','x++1','alert(1)','x2','x^2x','1.5x'])assert.equal(parsePoly(s),null,s);
assert.deepEqual(parsePoly('−x² + 3*x − 5'),{coeff:[-5,3,-1],reduced:true});assert.deepEqual(parsePoly('5 + x^2 − x'),{coeff:[5,-1,1],reduced:true});assert.equal(parsePoly('2x+x+1').reduced,false);assert.equal(parsePoly('0x+1').reduced,false);assert.equal(grade({answer:{kind:'polynomial',expected:[1,3]}},['2x + x + 1']).status,'format');assert.equal(grade({answer:{kind:'set',expected:[{n:-2,d:1},{n:2,d:1}]}},['2;2']).status,'wrong');
assert.throws(()=>generate('bad'));assert.throws(()=>generate(SKILLS[0].id,3));
console.log(`${SKILLS.length} générateurs : ${count.toLocaleString('fr-FR')} exercices générés et contrôlés, ${count.toLocaleString('fr-FR')} réponses correctes et autant de réponses incorrectes testées.`);
