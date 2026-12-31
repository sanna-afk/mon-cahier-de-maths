/* Calcul exact, sans dépendance, sans eval et sans accès réseau. */
export function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
export function q(n,d=1){
  if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d===0)throw new Error('Rationnel invalide');
  if(d<0){n=-n;d=-d;}const g=gcd(n,d);return {n:n/g,d:d/g};
}
export function fraction(v){return (v.n<0?'−':'')+Math.abs(v.n)+(v.d===1?'':'/'+v.d);}
/* Rend une écriture décimale finie, sinon la fraction exacte. */
export function decimal(v){
  let n=Math.abs(v.n),d=v.d,res=String(Math.floor(n/d)),r=n%d,tail='';
  for(let i=0;r&&i<12;i++){r*=10;tail+=Math.floor(r/d);r%=d;}
  if(r)return fraction(v);
  return (v.n<0?'−':'')+res+(tail?','+tail:'');
}
function token(s){
  if(!/^[+-]?(?:\d+|\d{1,3}(?: \d{3})+)(?:[.,]\d+)?$/.test(s)||s.length>30)return null;
  const [whole,tail='']=s.replace(/ /g,'').replace(',','.').split('.');
  const digits=whole.replace(/^[+-]/,'')+tail;
  if(digits.length>12||tail.length>9)return null;
  return {n:Number(digits)*(whole.startsWith('-')?-1:1),d:10**tail.length,integer:!tail};
}
export function parseNumber(raw){
  const s=String(raw??'').trim().replace(/[−–]/g,'-').replace(/[\u00a0\u202f]/g,' ');
  if(!s||s.length>80)return null;
  const parts=s.split('/');
  if(parts.length===1){const a=token(s);return a?q(a.n,a.d):null;}
  if(parts.length!==2)return null;
  const a=token(parts[0].trim()),b=token(parts[1].trim());
  return a&&b&&a.integer&&b.integer&&b.n!==0?q(a.n,b.n):null;
}
export function numeric(v,label='Ta réponse',prefer='decimal'){return {kind:'number',expected:typeof v==='number'?q(v):v,label,prefer};}
export function choice(expected,options){return {kind:'choice',expected,options,label:'Choisis ta réponse'};}
export function fields(...items){return {kind:'fields',fields:items};}
const correct={status:'correct',message:'Exact ! Lis la correction pour vérifier ta méthode.'};
const wrong={status:'wrong',message:'Pas encore. Vérifie ton raisonnement ou utilise l’indice.'};
const invalid={status:'invalid',message:'Saisis une réponse valide. Par exemple : 12,5, 12.5 ou 25/2.'};
function check(a,input){
  if(a.kind==='number'){const v=parseNumber(input);if(!v)return invalid;return v.n===a.expected.n&&v.d===a.expected.d?correct:wrong;}
  if(a.kind==='choice'){if(!a.options.includes(input))return {status:'invalid',message:'Choisis une réponse.'};return input===a.expected?correct:wrong;}
  throw new Error('Type de champ inconnu');
}
export function grade(ex,raw){
  const data=Array.isArray(raw)?raw:[raw],a=ex.answer;
  if(a.kind==='fields'){
    if(data.length!==a.fields.length)return invalid;
    const results=a.fields.map((field,i)=>check(field,data[i]));
    return results.find(x=>x.status==='invalid')||results.find(x=>x.status==='wrong')||correct;
  }
  return check(a,data[0]);
}
const UNITES={cm:'cm',m:'m',mm:'mm',km:'km','cm²':'cm²','dm²':'dm²','m²':'m²','cm³':'cm³',dm:'dm',g:'g','°C':'°C','%':'%',litres:'L',minutes:'min','degrés':'°',euros:'€','km/h':'km/h','m/s':'m/s','L/min':'L/min','g/cm³':'g/cm³',mL:'mL'};
// L’unité est écrite après la valeur : on ne la répète pas dans le libellé.
export const libelle=x=>UNITES[x.label.match(/ en (\S+)$/)?.[1]]?x.label.replace(/,? en \S+$/,''):x.label;
export function answerText(a){
  if(a.kind==='number'){
    const u=UNITES[a.label.match(/ en (\S+)$/)?.[1]];
    const v=a.prefer==='fraction'?fraction(a.expected):decimal(a.expected);
    return (a.prefer==='euro'&&v.includes(',')?v.padEnd(v.indexOf(',')+3,'0'):v)+(u?(u==='°'?u:' '+u):'');
  }
  if(a.kind==='choice')return a.expected;
  if(a.kind==='fields')return a.fields.map(x=>libelle(x)+' : '+answerText(x)).join(' ; ');
  throw new Error('Réponse inconnue');
}
export function rng(fn){
  return {int(a,b){if(!Number.isInteger(a)||!Number.isInteger(b)||a>b)throw Error('Bornes invalides');const u=fn();if(!(u>=0&&u<1))throw Error('Aléa invalide');return a+Math.floor(u*(b-a+1));},pick(a){return a[this.int(0,a.length-1)];}};
}
