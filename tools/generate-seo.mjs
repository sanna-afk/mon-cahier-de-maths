// Regénère les pages statiques à partir du fichier index.html, sans dépendance externe.
// Depuis la racine du dépôt : node tools/generate-seo.mjs
import fs from 'node:fs';
import path from 'node:path';
function buildSEO(index, paths) {
  const base="https://sanna-afk.github.io/mon-cahier-de-maths/";
  const pages={}, toc=[], existing=new Set(paths);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const js=(o)=>JSON.stringify(o).replace(/</g,"\\u003c");
  const extract=name=>{
    const token="const "+name+"=", pos=index.indexOf(token);
    if(pos<0)throw Error("Données introuvables : "+name);
    const start=pos+token.length;let depth=0,quote=false,slash=false;
    for(let i=start;i<index.length;i++){const c=index[i];if(quote){if(slash)slash=false;else if(c==="\\")slash=true;else if(c==='"')quote=false;continue}if(c==='"')quote=true;else if(c==="{"||c==="[")depth++;else if(c==="}"||c==="]"){depth--;if(depth===0)return JSON.parse(index.slice(start,i+1));}}
    throw Error("Données illisibles : "+name);
  };
  const DATA=extract("DATA"),AE=extract("AE"),ESS=extract("ESS"),ORDRE=extract("ORDRE");
  const levels={
    "6e":["6e","sixième","#2a56c6","#7d9cff"],"5e":["5e","cinquième","#c2372c","#ff8a7f"],"4e":["4e","quatrième","#137267","#5fd3c3"],"3e":["3e","troisième","#6a3fa0","#c3a2ff"],"2de":["2de","seconde","#a01f68","#ff9ad0"],"1re":["1re spécialité","première spécialité","#a8470b","#ffb27a"],"1reES":["1re sans spécialité","première sans spécialité","#7d5a00","#e6c35c"],"Tle":["Terminale spécialité","terminale spécialité","#0b6485","#74cdf0"],"TleC":["Maths complémentaires","terminale maths complémentaires","#4a6a10","#b4d66b"],"TleE":["Maths expertes","terminale maths expertes","#51489e","#b9b0ff"]
  };
  const pad=n=>String(n).padStart(2,"0");
  const strip=x=>String(x).replace(/<[^>]*>/g,"").replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");
  const ancestry=[["Accueil",""],["Tous les chapitres","chapitres/"]];
  function frame({path,title,description,heading,lead,crumbs,body,color,resource}){
    const canonical=base+path, pre="../".repeat(path.split("/").filter(Boolean).length);
    const url=p=>pre+p;
    const structured=[{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":crumbs.map(([name,p],i)=>({"@type":"ListItem",position:i+1,name,item:base+p}))}];
    if(resource)structured.push({"@context":"https://schema.org","@type":"LearningResource","name":heading,"description":description,"url":canonical,"inLanguage":"fr","isAccessibleForFree":true,"educationalLevel":resource,"learningResourceType":["Cours","Exercices","Auto-évaluation"],"author":{"@type":"Person","name":"Sanae GASMI"},"isPartOf":{"@type":"WebSite","name":"Mon cahier de maths","url":base}});
    const [light,dark]=color||["#254b91","#9ab3ff"];
    const wrap=`<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="Sanae GASMI">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${canonical}">
<link rel="icon" href="${url("favicon.ico")}" sizes="48x48">
<link rel="stylesheet" href="${url("seo-pages.css")}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Mon cahier de maths">
<meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${base}apercu.png">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${js(structured)}</script>
</head>
<body style="--k-light:${light};--k-dark:${dark}">
<a class="skip" href="#contenu">Aller au contenu</a>
<header><nav class="top wrap" aria-label="Navigation principale"><a class="brand" href="${url("")}"><img src="${url("img/logo-cahier.svg")}" width="40" height="40" alt="">Mon cahier de maths</a><a href="${url("chapitres/")}">Tous les chapitres</a><a href="${url("sujets-bac/")}">Sujets de bac</a></nav></header>
<main id="contenu">
<div class="hero"><div class="wrap"><nav aria-label="Fil d’Ariane"><ol class="crumb">${crumbs.map(([name,p],i)=>i===crumbs.length-1?`<li aria-current="page">${esc(name)}</li>`:`<li><a href="${url(p)}">${esc(name)}</a></li>`).join("")}</ol></nav><h1>${esc(heading)}</h1><p>${esc(lead)}</p></div></div>
<div class="wrap content">${body}</div>
</main>
<footer><div class="wrap"><p>Documents écrits par Sanae GASMI, professeure certifiée de mathématiques.</p><p>© Sanae GASMI, AstuceMathsX. Utilisation libre en classe et pour réviser. Toute autre reproduction ou diffusion est interdite sans mon accord, sauf exceptions prévues par la loi.</p><p><a href="${url("#a-propos")}">À propos de l’autrice et contact</a> · <a href="${url("")}">Accueil du cahier</a></p></div></footer>
</body>
</html>
`;
    pages[path+"index.html"]=wrap;
    toc.push(base+path);
  }
  const link=(href,label,cl="")=>`<a${cl?` class="${cl}"`:""} href="${esc(href)}">${esc(label)}</a>`;
  const chapterList=(k,list,prefix)=>`<ul class="chapters">${list.map(([n,t,u])=>`<li><a href="${prefix}ch${pad(n)}/"><small>Chapitre ${n}</small><strong>${esc(t)}</strong><span>${esc(u)}</span></a></li>`).join("")}</ul>`;
  const docs=[["activite","Activité d’introduction","À chercher avant la leçon."],["cours","Cours complet","Définitions, propriétés et exemples résolus."],["fiche1","Fiche d’exercices 1","Première série d’exercices."],["fiche2","Fiche d’exercices 2","Deuxième série d’exercices."],["autoeval","Auto-évaluation à imprimer","Pour faire le point sur papier."]];
  for(const [k,list] of Object.entries(DATA)){
    const [label,full,l,d]=levels[k]||[];
    if(!label)throw Error("Niveau non prévu : "+k);
    const levelHeading=`Maths en ${full}`;
    const levelBody=`<div class="actions">${link("../#"+k,"Ouvrir l’espace interactif","primary")}</div><h2>Les ${list.length} chapitres</h2>${chapterList(k,list,"")}`;
    frame({path:k+"/",title:`Cours et exercices de maths – ${label} | Mon cahier de maths`,description:`Les ${list.length} chapitres de mathématiques en ${full} : cours PDF, fiches d’exercices corrigées, vidéos et auto-évaluations gratuites.`,heading:levelHeading,lead:`${list.length} chapitres : choisis une notion pour retrouver la leçon, les exercices, les corrigés et les révisions.`,crumbs:[...ancestry,[label,k+"/"]],body:levelBody,color:[l,d]});
    for(let j=0;j<list.length;j++){
      const [n,t,u]=list[j], id=k+"-"+pad(n), dir=k+"/ch"+pad(n)+"/";
      const items=AE[id];if(!items||!ESS[id])throw Error("Objectifs ou exemples manquants : "+id);
      const order=ORDRE[id]||items.map((_,i)=>i);
      const rows=order.map(i=>({r:items[i],e:ESS[id][i]||[items[i][1],items[i][2]]})).filter(({r})=>!r[5]);
      for(const f of [...docs.map(x=>x[0]),"activite-corrige","corriges"])if(!existing.has(dir+f+".pdf"))throw Error("PDF manquant : "+dir+f);
      const objectives=rows.map(({r,e})=>`<li><b>${r[0]}</b><p class="ex"><span>Exemple :</span> ${e[0]}</p><details class="answer"><summary>Voir la correction de cet exemple</summary><div class="exr">${e[1]}</div></details><p class="where">Pour s’entraîner : ${esc(r[3])}</p></li>`).join("");
      const video=existing.has(dir+"essentiel.mp4")?`<a class="video" href="../../#${id}-essentiel">${existing.has(dir+"essentiel.jpg")?`<img src="essentiel.jpg" alt="" width="320" height="180" loading="lazy">`:""}<span><strong>La vidéo « L’essentiel »</strong><span>Revoir les points clés du chapitre en vidéo.</span></span></a>`:"";
      const prev=list[j-1],next=list[j+1];
      const body=`<div class="actions">${link("../../#"+id,"Ouvrir le chapitre interactif","primary")}${link("../../#"+id+"-point","Je fais le point","secondary")}</div>
<section aria-labelledby="docs"><h2 id="docs">Cours et exercices à télécharger</h2><ul class="resources">${docs.map(([f,txt,desc])=>`<li><div><strong>${esc(txt)}</strong><span>${esc(desc)}</span></div>${link(f+".pdf","Ouvrir le PDF","pdf")}</li>`).join("")}</ul><details class="corrections"><summary>Corrigés des activités et exercices</summary><p>À consulter après avoir cherché.</p><ul><li>${link("activite-corrige.pdf","Corrigé de l’activité")}</li><li>${link("corriges.pdf","Corrigés des fiches 1 et 2")}</li></ul></details></section>
<section class="ess" aria-labelledby="ess"><h2 id="ess">L’essentiel : savoir-faire et exemples corrigés</h2>${video}<ol class="sk2">${objectives}</ol><p>${link("../../#"+id+"-essentiel","Voir L’essentiel dans le cahier interactif")}</p></section>
<nav class="pn" aria-label="Chapitres voisins">${prev?link("../ch"+pad(prev[0])+"/","← "+prev[1]):""}${link("../","Tous les chapitres de "+label)}${next?link("../ch"+pad(next[0])+"/",next[1]+" →"):""}</nav>`;
      frame({path:dir,title:`${t} – Maths ${label} | Mon cahier de maths`,description:`${t}, maths ${label} : ${strip(u)}. Cours PDF, exercices corrigés, vidéo et auto-évaluation gratuits.`,heading:`${t} – ${label}`,lead:`Chapitre ${n} · ${strip(u)}`,crumbs:[...ancestry,[label,k+"/"],[t,dir]],body,color:[l,d],resource:label});
    }
  }
  const groups=[["Collège",["6e","5e","4e","3e"]],["Lycée",["2de","1re","1reES","Tle","TleC","TleE"]]];
  frame({path:"chapitres/",title:"Tous les chapitres de maths, de la 6e à la terminale | Mon cahier de maths",description:"Retrouve tous les chapitres de maths du collège et du lycée : cours, exercices corrigés, vidéos et auto-évaluations gratuites, classés par niveau.",heading:"Tous les chapitres de maths",lead:"Choisis ton niveau pour accéder aux cours, aux exercices corrigés et aux révisions.",crumbs:ancestry,body:groups.map(([group,keys])=>`<section><h2>${group}</h2><ul class="levels">${keys.map(k=>`<li><a href="../${k}/"><strong>${esc(levels[k][0])}</strong><span>${DATA[k].length} chapitres</span></a></li>`).join("")}</ul></section>`).join("")+`<p>${link("../sujets-bac/","Sujets d’entraînement au bac","secondary")}</p>`});
  const bacGroups=[["1re-specialite","Première spécialité maths"],["1re-sans-specialite","Première sans spécialité maths"],["Tle-specialite","Terminale spécialité maths"]];
  const bacBody=bacGroups.map(([sub,label])=>{
    const papers=paths.filter(p=>p.startsWith("sujets-bac/"+sub+"/")&&/sujet\d+-enonce\.pdf$/.test(p)).sort();
    return `<section><h2>${esc(label)}</h2><ul class="resources">${papers.map(p=>{const local=p.slice("sujets-bac/".length),num=p.match(/sujet(\d+)/)[1],corr=local.replace("-enonce.pdf","-corrige.pdf");if(!existing.has("sujets-bac/"+corr))throw Error("Corrigé manquant "+corr);return `<li><div><strong>Sujet ${num}</strong><span>Sujet original d’entraînement.</span></div>${link(local,"Énoncé","pdf")}${link(corr,"Corrigé","pdf")}</li>`}).join("")}</ul></section>`;
  }).join("");
  frame({path:"sujets-bac/",title:"Sujets d’entraînement au bac de maths avec corrigés | Mon cahier de maths",description:"Sujets originaux pour s’entraîner au format du bac de maths en première et terminale : énoncés et corrigés PDF gratuits.",heading:"Sujets d’entraînement au bac",lead:"Des sujets originaux écrits pour s’entraîner au format des épreuves de mathématiques. Ce ne sont pas des annales officielles.",crumbs:[["Accueil",""],["Sujets de bac","sujets-bac/"]],body:`<p>${link("../#sujets-bac","Ouvrir l’espace interactif","primary")}</p>${bacBody}`});
  const styleBase=index.match(/:root\{color-scheme:light dark;[^\n]+/)?.[0]||"";
  const radical=index.match(/span\.rad\{[^\n]+\nspan\.rad::before\{[^\n]+/)?.[0]||"";
  if(!styleBase||!radical)throw Error("Styles sources non trouvés");
  pages["seo-pages.css"]=`/* Pages statiques : palette et notation du cahier interactif. */
${styleBase}
${radical}
*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 Lexend,"Segoe UI",system-ui,sans-serif;--k:light-dark(var(--k-light),var(--k-dark));overflow-wrap:break-word}h1,h2,h3{line-height:1.2;text-wrap:balance}h1{font-size:clamp(2rem,4vw,3rem);margin:.55em 0 .25em}h2{font-size:clamp(1.35rem,3vw,1.8rem);margin:1.5em 0 .6em}p{margin:.65em 0}a{color:inherit;text-underline-offset:.2em}a:focus-visible,summary:focus-visible{outline:3px solid var(--marge);outline-offset:3px;border-radius:4px}a:hover{text-decoration-thickness:2px}.wrap{max-width:1000px;margin:auto;padding-inline:clamp(16px,5vw,48px)}.top{display:flex;align-items:center;gap:12px 24px;flex-wrap:wrap;padding-block:12px}.top a{font-weight:600;min-height:44px;display:inline-flex;align-items:center}.brand{text-decoration:none;margin-right:auto;gap:9px}header{border-bottom:1px solid var(--line)}.skip{position:absolute;top:-100px;left:8px;z-index:5;background:var(--ink);color:var(--bg);padding:10px}.skip:focus{top:8px}.hero{background-color:var(--paper);background-image:linear-gradient(90deg,transparent 11px,var(--marge) 11px,var(--marge) 13px,transparent 13px),linear-gradient(var(--line2) 1px,transparent 1px);background-size:100% 100%,100% 32px;padding:24px 0 30px;border-bottom:1px solid var(--line)}.hero h1{color:var(--k)}.hero p{color:var(--soft)}.crumb{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:8px;font-size:.86em;margin:0;color:var(--soft)}.crumb li+li:before{content:"›";margin-right:8px}.content{padding-block:26px 48px}.actions{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:24px}.primary,.secondary,.pdf{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:8px 14px;border:1.5px solid var(--k);border-radius:10px;font-weight:600;text-decoration:none}.primary{color:var(--on);background:var(--k)}.secondary,.pdf{color:var(--k);background:var(--bg)}.resources,.chapters,.levels,.sk2{list-style:none;padding:0;margin:0;display:grid;gap:12px}.resources li{border:1.5px solid var(--line);border-radius:12px;padding:14px;display:flex;align-items:center;flex-wrap:wrap;gap:8px 16px}.resources li div{flex:1 1 220px}.resources li span,.video span span,.chapters span,.levels span{display:block;color:var(--soft);font-size:.92em}.corrections{margin-top:12px;padding:12px 16px;border:1.5px solid var(--line);border-radius:10px}.corrections li{margin:8px 0}summary{font-weight:600;color:var(--k);cursor:pointer;min-height:44px;padding:8px 0}.chapters a,.levels a{display:block;padding:14px 18px;border:1.5px solid var(--line);border-left:6px solid var(--k);border-radius:12px;text-decoration:none;background:var(--paper)}.chapters a:hover,.levels a:hover{border-color:var(--k)}.chapters small{display:block;color:var(--k);font-weight:600}.chapters strong,.levels strong{display:block}.levels{grid-template-columns:repeat(auto-fit,minmax(210px,1fr))}.video{display:flex;align-items:center;gap:16px;flex-wrap:wrap;padding:16px;border:1.5px solid var(--k);border-radius:12px;text-decoration:none;margin-bottom:16px}.video img{width:min(100%,240px);height:auto;object-fit:contain;border-radius:8px}.video>span{flex:1 1 200px}.sk2{counter-reset:skill}.sk2>li{counter-increment:skill;padding:16px 20px;border:1.5px solid var(--line);border-left:6px solid var(--k);border-radius:12px;background:var(--paper);overflow-x:auto}.sk2>li>b{display:block;font-size:1.07em}.sk2>li>b:before{content:counter(skill) ". ";color:var(--k)}.ex>span:first-child,.where{color:var(--soft);font-size:.9em}.exr{border-left:4px solid var(--k);padding:8px 12px;background:var(--bg);overflow-x:auto}.answer summary{font-size:.92em}.mx{font-family:"Times New Roman",Georgia,serif;font-style:italic;font-size:1.12em;line-height:1}.fig{--f1:light-dark(#1f5fd0,#8ab6ff);--f2:light-dark(#b8480a,#ffab66);--f3:light-dark(#12705f,#5fd3c3);display:block;width:100%;height:auto;margin:10px 0 2px;font-family:inherit}svg{max-width:100%;vertical-align:middle}img{max-width:100%}.pn{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;border-top:1px solid var(--line);padding-top:18px;margin-top:30px;font-weight:600}.pn a{padding:10px 0}.pn a:only-child{margin:auto}footer{background:var(--paper);border-top:1px solid var(--line);font-size:.86em;color:var(--soft);padding:20px 0}@media(max-width:540px){.top{gap:4px 14px}.brand{flex-basis:100%}.actions a{flex:1 1 100%}.resources li .pdf{flex:1}.sk2>li{padding:12px}.hero{padding-block:18px 24px}}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}@media print{header,footer,.actions,.pn,.video,.crumb{display:none}.hero{background:none}.content{padding:0}.sk2>li{break-inside:avoid}}
`;
  // Use the canonical directory URLs, and only existing PDF file paths.
  const xmlUrls=[base,...toc,...paths.filter(p=>p.endsWith(".pdf")).sort().map(p=>base+p)];
  pages["sitemap.xml"]=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${xmlUrls.map(x=>`  <url><loc>${esc(x)}</loc></url>`).join("\n")}\n</urlset>\n`;
  const needle='<p><a href="#a-propos">À propos de l’autrice et contact</a></p>';
  const needleStraight='<p><a href="#a-propos">À propos de l\'autrice et contact</a></p>';
  const marker='<p><a href="chapitres/">Tous les chapitres – plan du site</a></p>';
  let root=index;
  if(!root.includes(marker)){
    const old=root.includes(needle)?needle:needleStraight;
    if(!root.includes(old))throw Error("Pied de page du cahier introuvable");
    root=root.replace(old,marker+"\n  "+old);
  }
  pages["index.html"]=root;
  return {pages,toc,pdfCount:xmlUrls.length-1-toc.length};
}
const walk=(dir='')=>fs.readdirSync(dir||'.',{withFileTypes:true}).flatMap(e=>{if(e.name.startsWith('.')||e.name==='node_modules')return [];const p=dir?dir+'/'+e.name:e.name;return e.isDirectory()?walk(p):e.isFile()?[p]:[]});
const result=buildSEO(fs.readFileSync('index.html','utf8'),walk());
for(const [file,content] of Object.entries(result.pages)){fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,content)}
console.log(result.toc.length+' pages HTML et '+result.pdfCount+' PDF dans le sitemap.');
