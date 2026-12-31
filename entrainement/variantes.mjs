/* À une même difficulté, plusieurs types de questions et pas seulement d’autres nombres.
   autre : ajoute un type de question à un savoir-faire (fn reçoit aussi le générateur de départ ; null = nouveau tirage).
   mots : change le contexte d’une question sans changer le calcul. */
export const melange=(r,l)=>{const a=[...l];for(let i=a.length-1;i>0;i--){const j=r.int(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
export function variantes(records){
 const trouve=id=>{const x=records.find(z=>z.id===id);if(!x)throw Error('Savoir-faire inconnu : '+id);return x;};
 return {
  autre(id,ds,fn,poids=1){const x=trouve(id),av=x.make,parts=x.parts??=[1,1,1];for(const d of ds)parts[d]+=poids;const base=x.base??=av,tot=[...parts];
   x.make=(r,d)=>{if(!ds.includes(d)||r.int(1,tot[d])>poids)return av(r,d);for(let i=0;i<400;i++){const e=fn(r,d,base);if(e)return {...e,meta:{...e.meta,family:'sans'}};}throw Error('Tirage impossible : '+id);};},
  mots(id,ds,listes){const x=trouve(id),av=x.make;
   x.make=(r,d)=>{const e=av(r,d);if(!ds.includes(d))return e;const l=r.pick([[],...listes]),f=t=>l.reduce((t,[a,b])=>t.split(a).join(b),t),g=z=>z.label?{...z,label:f(z.label)}:z;
    return {...e,question:f(e.question),hint:f(e.hint),steps:e.steps.map(f),formula:f(e.formula),answer:e.answer.fields?{...e.answer,fields:e.answer.fields.map(g)}:g(e.answer)};};}
 };
}
