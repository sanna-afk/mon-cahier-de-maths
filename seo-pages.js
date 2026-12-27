/* Fichier généré par tools/generate-seo.mjs : mise en forme des calculs, reprise de index.html. */
(()=>{
/* Racine carrée : un vrai radical, dont la barre couvre le nombre (√45, √(36 + 64)). */
const radify=root=>{if(!root||!root.isConnected)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),L=[];while(w.nextNode())if(w.currentNode.nodeValue.includes("√"))L.push(w.currentNode);
  for(const t of L){const v=t.nodeValue,re=/√(\([^()]*\)|\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?!\d)|\d+(?:,\d+)?|[A-Za-z])/g,f=document.createDocumentFragment();let i=0,m;
    while((m=re.exec(v))){f.append(v.slice(i,m.index));const h=document.createElement("span");h.className="vh";h.textContent="racine carrée de ";const r=document.createElement("span");r.className="rad";r.textContent=m[1].startsWith("(")?m[1].slice(1,-1):m[1];f.append(h,r);i=re.lastIndex}
    if(i){f.append(v.slice(i));t.replaceWith(f)}}};
/* Un calcul ne se coupe jamais : les espaces d'un calcul, d'une égalité ou d'un nombre avec son unité deviennent insécables. */
const COP="=+*×÷−<>≈≤≥≠⟹⟺",CNUM=/^[(\[«]*[−-]?√?\d[\d,]*[²³)]*$/,CUN=/^(cm|m|km|mm|dm|dam|hm|h|min|s|kg|g|mg|t|L|cL|mL|dL|hL|€|%|°C?|ha|[cdkm]?m[²³]|km\/h|m\/s|L\/min)[.,;:)?!]*$/;
const colle=(p,a,b)=>COP.includes(a.slice(-1))||COP.includes(b[0])||"%:;?!»".includes(b[0])||a==="«"
  ||(CNUM.test(a)&&CUN.test(b))||(/^[(−-]*\d{1,3}$/.test(a)&&/^\d{3}(?!\d)/.test(b))||/^(cos|sin|tan)$/.test(a)
  ||(a==="h"&&/^\(?\d+$/.test(p)&&/^\d/.test(b))||(a===";"&&/^[^\s()]{0,2}[(\[][^)\]]*$/.test(p)&&/^[−\d,.a-z]+[)\[\]]/.test(b))
  ||(a===":"&&/^\d+$/.test(p)&&/^\d+\D{0,2}$/.test(b))||(a==="%"&&/^d[eu]$/.test(b))||(p==="%"&&a==="de");
const mesure=(()=>{let c;return t=>{c=c||document.createElement("canvas").getContext("2d");c.font=`100px ${getComputedStyle(document.body).fontFamily}`;return c.measureText(t).width/100}})();
const colleBloc=el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT),T=[];let s="",n;
  while(n=w.nextNode()){if(n.nodeType===1){if(n.tagName==="BR")s+="\n";continue}if(n.parentElement.closest("script,style,.vh,.eq"))continue;T.push([n,s.length]);s+=n.nodeValue}
  if(!/[=+×÷−<>≈≤≥≠\d%]/.test(s))return;
  const c=[...Array(s.length).keys()].map(i=>s[i]),re=/[ \n]+/g,mots=[];let m,deb=0,colles=0;
  const fin=i=>{if(colles)mots.push([deb,i]);colles=0};
  while(m=re.exec(s)){const i=m.index,g=s.slice(Math.max(0,i-60),i).split(/[\s\u00a0]+/),d=s.slice(re.lastIndex,re.lastIndex+40).split(/[\s\u00a0]+/)[0],a=g.pop(),p=g.pop()||"";
    if(m[0]===" "&&a&&d&&(colle(p,a,d)||/P\([^)]*$/.test(s.slice(Math.max(0,i-40),i)))){c[i]="\u00a0";colles++}else{fin(i);deb=re.lastIndex}}
  fin(s.length);
  if(!mots.length&&!/\)\(|[a-zé€]\/[a-zé]/.test(s))return;
  const r=c.join("");for(const[t,o]of T){const v=r.slice(o,o+t.nodeValue.length);if(v!==t.nodeValue)t.nodeValue=v}
  /* Long calcul, ou calcul avec une racine : dans une boîte qui rétrécit au besoin sur un petit écran. */
  for(const[x,y]of mots.reverse()){const at=(k,f)=>{for(const[t,o]of T)if(f?k>o&&k<=o+t.length:k>=o&&k<o+t.length)return[t,k-o]},A=at(x,0),B=at(y,1);if(!A||!B)continue;
    const L=mesure(r.slice(x,y)),R=document.createRange();R.setStart(...A);R.setEnd(...B);if(L<13&&!R.cloneContents().querySelector(".rad")&&!A[0].parentElement.closest(".rad"))continue;
    const h=A[0].parentElement.closest(".rad");if(h){const v=h.previousElementSibling;R.setStartBefore(v&&v.className==="vh"?v:h)}
    {const g=B[0].parentElement.closest(".rad");if(g)R.setEndAfter(g)}
    const e=document.createElement("span");e.className="eq";e.style.setProperty("--n",(L*1.06+1).toFixed(1));e.append(R.extractContents());R.insertNode(e)}
  const J=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);while(n=J.nextNode())if(/\)\(|[a-zé€]\/[a-zé]/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/\)\(/g,")\u2060(").replace(/([a-zé€])\/(?=[a-zé])/g,"$1/\u2060")};
const colleTout=root=>{if(!root||!root.isConnected||root.closest(".eq,.vh"))return;const q="p,li>b,.ans,.at,h1,h2,h3,li,small,strong,.lv span,button",b=root.closest(q),L=[...root.querySelectorAll(q)];if(b)L.unshift(b);
  for(const e of L)if(!e.querySelector("p,ul,ol,div,h2,h3,small,strong"))colleBloc(e)};
const page=document.getElementById("contenu");
/* On attend la police, car la largeur des calculs en dépend, mais jamais plus de 1,5 seconde. */
Promise.race([document.fonts?document.fonts.ready:0,new Promise(ok=>setTimeout(ok,1500))]).then(()=>{radify(page);colleTout(page)});
})();
