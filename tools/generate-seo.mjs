// Regénère les pages statiques à partir du fichier index.html, sans dépendance externe.
// Depuis la racine du dépôt : node tools/generate-seo.mjs
import fs from 'node:fs';
import path from 'node:path';
function buildSEO(index, paths) {
  const base="https://moncahierdemaths.fr/";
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
  const DATA=extract("DATA"),AE=extract("AE"),ESS=extract("ESS"),ORDRE=extract("ORDRE"),DZ=extract("DZ"),BAC=extract("BAC");
  const duree=id=>index.match(new RegExp(`"${id}":\\{f:"[^"]+",d:"([^"]+)"`))?.[1]||"";
  const PLAY=index.match(/const PLAY='([^']+)'/)?.[1];
  if(!PLAY)throw Error("Icône de lecture introuvable");
  // Pour chaque niveau : libellé court, titre de la page, fin des titres Google, couleur du cahier.
  const levels={
    "6e":["6e","Maths en sixième","Maths 6e","--c6"],"5e":["5e","Maths en cinquième","Maths 5e","--c5"],"4e":["4e","Maths en quatrième","Maths 4e","--c4"],"3e":["3e","Maths en troisième","Maths 3e","--c3"],
    "2de":["2de","Maths en seconde","Maths 2de","--2de"],"1re":["1re spécialité","Première, spécialité maths","Maths 1re spécialité","--1re"],"1reES":["1re sans spécialité","Première, sans la spécialité maths","Maths 1re sans spécialité","--1reES"],
    "Tle":["Terminale spécialité","Terminale, spécialité maths","Maths terminale spécialité","--Tle"],"TleC":["Maths complémentaires","Maths complémentaires en terminale","Maths complémentaires, terminale","--TleC"],"TleE":["Maths expertes","Maths expertes en terminale","Maths expertes, terminale","--TleE"]
  };
  const pad=n=>String(n).padStart(2,"0");
  const strip=x=>String(x).replace(/<[^>]*>/g,"").replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");
  // Le x des titres est en italique, comme dans le cahier interactif.
  const mx=s=>esc(s).replace(/(^|[^A-Za-zÀ-ÖØ-öø-ÿ])x(?![A-Za-zÀ-ÖØ-öø-ÿ])/g,'$1<i class="mx">x</i>');
  const ancestry=[["Accueil",""],["Tous les chapitres","chapitres/"]];
  function frame({path,title,description,heading,lead,crumbs,body,color,resource}){
    const canonical=base+path, pre="../".repeat(path.split("/").filter(Boolean).length);
    const url=p=>pre+p;
    const structured=[{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":crumbs.map(([name,p],i)=>({"@type":"ListItem",position:i+1,name,item:base+p}))}];
    if(resource)structured.push({"@context":"https://schema.org","@type":"LearningResource","name":heading,"description":description,"url":canonical,"inLanguage":"fr","isAccessibleForFree":true,"educationalLevel":resource,"learningResourceType":["Cours","Exercices","Auto-évaluation"],"author":{"@type":"Person","name":"Sanae GASMI"},"isPartOf":{"@type":"WebSite","name":"Mon cahier de maths","url":base}});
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
<link rel="icon" href="${url("img/favicon.svg")}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${url("img/apple-touch-icon.png")}">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#141826" media="(prefers-color-scheme: dark)">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${url("seo-pages.css")}">
<script src="${url("seo-pages.js")}" defer></script>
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
<body style="--k:var(${color||"--ink"})">
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="top"><div class="wrap">
  <a class="logo" href="${url("")}"><img src="${url("img/logo-cahier.svg")}" width="40" height="40" alt=""><span>Mon cahier de <span class="lm">maths</span></span></a>
  <nav class="nav" aria-label="Menu principal"><a href="${url("chapitres/")}"${path==="chapitres/"?' aria-current="page"':""}>Chapitres</a><a href="${url("sujets-bac/")}"${path==="sujets-bac/"?' aria-current="page"':""}>Sujets de bac</a></nav>
</div></header>
<main id="contenu">
<div class="lvhead band"><div class="wrap"><nav class="crumb" aria-label="Fil d’Ariane"><ol>${crumbs.map(([name,p],i)=>i===crumbs.length-1?`<li aria-current="page">${mx(name)}</li>`:`<li><a href="${url(p)}">${esc(name)}</a></li>`).join("")}</ol></nav><h1>${mx(heading)}</h1><p>${mx(lead)}</p></div></div>
<div class="band"><div class="wrap">${body}</div></div>
</main>
<footer class="band"><div class="wrap"><p>Documents écrits par Sanae GASMI, professeure certifiée de mathématiques.</p><p class="cop">© Sanae GASMI, AstuceMathsX. Utilisation libre en classe et pour réviser. Toute autre reproduction ou diffusion est interdite sans mon accord, sauf exceptions prévues par la loi.</p><p><a href="${url("#a-propos")}">À propos de l’autrice et contact</a> · <a href="${url("")}">Accueil du cahier</a></p></div></footer>
</body>
</html>
`;
    pages[path+"index.html"]=wrap;
    toc.push(base+path);
  }
  const link=(href,label,cl="")=>`<a${cl?` class="${cl}"`:""} href="${esc(href)}">${esc(label)}</a>`;
  const dz=id=>DZ[id]?`<svg class="dz" viewBox="0 0 84 84" aria-hidden="true" focusable="false">${DZ[id]}</svg>`:"";
  const chapterList=(k,list,prefix)=>`<ul class="chs">${list.map(([n,t,u])=>`<li><a href="${prefix}ch${pad(n)}/">${dz(k+"-"+pad(n))}<span class="no">Chapitre ${n}</span><strong>${mx(t)}</strong><small>${mx(u)}</small></a></li>`).join("")}</ul>`;
  const docs=["activite","activite-corrige","cours","fiche1","fiche2","corriges","autoeval"];
  const doc=(f,titre,desc)=>`<li><div class="tx"><b>${titre}</b><span>${desc}</span></div><a class="open" href="${f}.pdf" aria-label="Ouvrir le PDF : ${titre}">Ouvrir le PDF</a></li>`;
  const corr=(f,titre)=>`<li><details class="cor"><summary>${titre}</summary><p>À ouvrir après avoir cherché. <a href="${f}.pdf">Ouvrir le corrigé en PDF</a></p></details></li>`;
  const grp=(n,titre,contenu)=>`<section class="grp"><h2><span class="gn">${n}</span>${titre}</h2>${contenu}</section>`;
  for(const [k,list] of Object.entries(DATA)){
    const [label,levelHeading,suffix,color]=levels[k]||[];
    if(!label)throw Error("Niveau non prévu : "+k);
    const levelBody=`<div class="actions">${link("../#"+k,"Ouvrir l’espace interactif","open plein")}</div><h2>Les ${list.length} chapitres</h2>${chapterList(k,list,"")}`;
    frame({path:k+"/",title:`${suffix} : cours et exercices corrigés | Mon cahier de maths`,description:`${levelHeading} : les ${list.length} chapitres, avec cours PDF, fiches d’exercices corrigées, vidéos et auto-évaluations gratuits.`,heading:levelHeading,lead:`${list.length} chapitres : choisis une notion pour retrouver la leçon, les exercices, les corrigés et les révisions.`,crumbs:[...ancestry,[label,k+"/"]],body:levelBody,color});
    for(let j=0;j<list.length;j++){
      const [n,t,u]=list[j], id=k+"-"+pad(n), dir=k+"/ch"+pad(n)+"/";
      const items=AE[id];if(!items||!ESS[id])throw Error("Objectifs ou exemples manquants : "+id);
      const order=ORDRE[id]||items.map((_,i)=>i);
      const rows=order.map(i=>({r:items[i],e:ESS[id][i]||[items[i][1],items[i][2]]})).filter(({r})=>!r[5]);
      for(const f of docs)if(!existing.has(dir+f+".pdf"))throw Error("PDF manquant : "+dir+f);
      const objectives=rows.map(({r,e})=>`<li><b>${r[0]}</b><p class="ex"><span>Exemple :</span> ${e[0]}</p><details class="answer"><summary>Voir la correction de cet exemple</summary><p class="exr">${e[1]}</p></details><p class="where">Pour s’entraîner : ${esc(r[3])}</p></li>`).join("");
      const video=existing.has(dir+"essentiel.mp4")&&existing.has(dir+"essentiel.jpg")?`<a class="vidl" href="../../#${id}-essentiel"><span class="vth"><img src="essentiel.jpg" alt="" width="1280" height="720" loading="lazy"><span class="vpl">${PLAY}</span>${duree(id)?`<span class="vdu">${duree(id)}</span>`:""}</span><span class="vtx"><b>L’essentiel en vidéo</b><span>Les idées importantes du chapitre, expliquées pas à pas à voix haute.</span><em>Regarder la vidéo</em></span></a>`:"";
      const prev=list[j-1],next=list[j+1];
      const body=`<div class="actions">${link("../../#"+id,"Ouvrir le chapitre interactif","open plein")}<span>Pour cocher ton travail et garder ton avancement.</span></div>
<div class="docs">${grp(1,"Découvrir",`<ul>${doc("activite","Activité d’introduction","À chercher avant la leçon.")}${corr("activite-corrige","Corrigé de l’activité")}</ul>`)}
${grp(2,"Apprendre",`<ul>${doc("cours","Cours complet","La leçon entière, avec les exemples résolus.")}</ul>${video}`)}
${grp(3,"S’entraîner",`<ul>${doc("fiche1","Fiche d’exercices 1","À faire sur le cahier.")}${doc("fiche2","Fiche d’exercices 2","Une deuxième série d’exercices.")}${corr("corriges","Corrigés des fiches 1 et 2")}${["6e","5e","4e","3e"].includes(k)?`<li><div class="tx"><b>Je m’entraîne en ligne</b><span>Des exercices toujours différents, avec un indice et le corrigé détaillé.</span></div>${link("../../entrainement/index.html?niveau="+k+"&chapitre="+n,"M’entraîner","open")}</li><li><div class="tx"><b>Je me teste en ligne</b><span>Un petit test sans aide, puis mon bilan et tous les corrigés.</span></div>${link("../../entrainement/test.html?niveau="+k+"&chapitre="+n,"Me tester","open")}</li>`:""}</ul>`)}
${grp(4,"Faire le point",`<ul><li><div class="tx"><b>Je fais le point en ligne</b><span>Des petites questions pour savoir ce que tu sais déjà faire.</span></div>${link("../../#"+id+"-point","Commencer","open")}</li>${doc("autoeval","Auto-évaluation à imprimer","Une version imprimable, pour faire le point sur papier.")}</ul>`)}</div>
<section class="ess" aria-labelledby="ess"><h2 id="ess">L’essentiel du chapitre</h2><p class="intro">Ce que je dois savoir faire, avec un exemple corrigé pour chaque point.</p><ol class="sk2">${objectives}</ol></section>
<nav class="pn" aria-label="Chapitres voisins">${prev?`<a href="../ch${pad(prev[0])}/">← ${mx(prev[1])}</a>`:""}<a href="../">Tous les chapitres : ${esc(label)}</a>${next?`<a href="../ch${pad(next[0])}/">${mx(next[1])} →</a>`:""}</nav>`;
      frame({path:dir,title:`${t} – ${suffix} | Mon cahier de maths`,description:`${t} (${suffix}) : ${strip(u)}. Cours PDF, exercices corrigés, vidéo et auto-évaluation gratuits.`,heading:`${t} –\u00a0${label}`,lead:`Chapitre ${n} · ${strip(u)}`,crumbs:[...ancestry,[label,k+"/"],[t,dir]],body,color,resource:label});
    }
  }
  const groups=[["Collège",["6e","5e","4e","3e"]],["Lycée",["2de","1re","1reES","Tle","TleC","TleE"]]];
  frame({path:"chapitres/",title:"Tous les chapitres de maths, de la 6e à la terminale | Mon cahier de maths",description:"Retrouve tous les chapitres de maths du collège et du lycée : cours, exercices corrigés, vidéos et auto-évaluations gratuites, classés par niveau.",heading:"Tous les chapitres de maths",lead:"Choisis ton niveau pour accéder aux cours, aux exercices corrigés et aux révisions.",crumbs:ancestry,body:groups.map(([group,keys])=>`<section><h2>${group}</h2>${keys.map(k=>`<section class="plan" style="--k:var(${levels[k][3]})"><h3><a href="../${k}/">${esc(levels[k][1])}</a></h3><ol>${DATA[k].map(([n,t])=>`<li value="${n}"><a href="../${k}/ch${pad(n)}/">${mx(t)}</a></li>`).join("")}</ol></section>`).join("")}</section>`).join("")+`<p>${link("../sujets-bac/","Sujets d’entraînement au bac","open")}</p>`});
  const bacGroups=[["1re-specialite","Première spécialité maths"],["1re-sans-specialite","Première sans spécialité maths"],["Tle-specialite","Terminale spécialité maths"]];
  // Calculatrice et thèmes des exercices : les mêmes textes que dans le cahier interactif.
  const themes=(sub,n)=>{const x=BAC.find(g=>g[0]===sub)?.[4].find(e=>e[0]===n);if(!x)throw Error("Sujet absent du cahier : "+sub+" "+n);return `${x[1]}. ${x[2].join(" · ")}`};
  const bacBody=bacGroups.map(([sub,label])=>{
    const papers=paths.filter(p=>p.startsWith("sujets-bac/"+sub+"/")&&/sujet\d+-enonce\.pdf$/.test(p)).sort();
    return `<section class="grp"><h2>${esc(label)}</h2><ul>${papers.map(p=>{const local=p.slice("sujets-bac/".length),num=p.match(/sujet(\d+)/)[1],corr=local.replace("-enonce.pdf","-corrige.pdf");if(!existing.has("sujets-bac/"+corr))throw Error("Corrigé manquant "+corr);return `<li><div class="tx"><b>Sujet ${num}</b><span>${mx(themes(sub,+num))}</span></div><a class="open" href="${local}" aria-label="Énoncé du sujet ${num}, ${esc(label)}">Énoncé</a><a class="open" href="${corr}" aria-label="Corrigé du sujet ${num}, ${esc(label)}">Corrigé</a></li>`}).join("")}</ul></section>`;
  }).join("");
  frame({path:"sujets-bac/",title:"Sujets d’entraînement au bac de maths avec corrigés | Mon cahier de maths",description:"Sujets originaux pour s’entraîner au format du bac de maths en première et terminale : énoncés et corrigés PDF gratuits.",heading:"Sujets d’entraînement au bac",lead:"Des sujets originaux écrits pour s’entraîner au format des épreuves de mathématiques. Ce ne sont pas des annales officielles.",crumbs:[["Accueil",""],["Sujets de bac","sujets-bac/"]],body:`<div class="actions">${link("../#sujets-bac","Ouvrir l’espace interactif","open plein")}</div><div class="docs">${bacBody}</div>`});
  // La mise en page est reprise des styles du cahier : une seule source, donc la même apparence.
  const css=index.split("\n").filter(l=>/^(:root\{color-scheme|:root\[|\*\{box|body\{|h1,h2,h3\{|a\{color|\.(band|wrap|top|logo|nav|skip|vh|eq|qq|lvhead|crumb|chs|dz|docs|grp|gn|open|ess|vidl|vth|vpl|vdu|vtx|fig|mx)\b|span\.rad|:focus-visible|footer|@media[^{]*\{(span\.rad|\.(nav|lvhead|crumb|chs|grp|gn|vidl|vpl|top)\b))/.test(l));
  for(const need of [":root{","span.rad{","span.rad::before{",".vh{",".eq{",".qq,",".lvhead{",".crumb{",".chs{",".dz{",".grp h2{",".open{",".vidl{",".ess .exr{",".fig{","footer{"])if(!css.some(l=>l.startsWith(need)))throw Error("Style source non trouvé : "+need);
  const sansBoutons=css.filter(l=>!l.startsWith("footer{padding-bottom"));
  pages["seo-pages.css"]=`/* Fichier généré par tools/generate-seo.mjs : styles repris de index.html, puis ajouts des pages statiques. */
${sansBoutons.join("\n")}
html{-webkit-text-size-adjust:100%;scroll-padding-top:72px}h2{font-size:clamp(23px,3vw,29px);margin:0 0 16px}section+section>h2{margin-top:44px}
.actions{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;margin-bottom:26px;color:var(--soft);font-size:15px}
.open.plein,.grp .tx+.open{background:var(--k);color:var(--on)}.open.plein:hover,.grp .tx+.open:hover{text-decoration:underline;text-underline-offset:3px}
.docs{gap:18px}.docs .grp{margin:0;padding:16px 20px 6px;border:1.5px solid var(--line);border-radius:14px;background:var(--paper)}.docs .grp h2{display:flex;align-items:center;gap:12px;margin:0 0 10px}.docs .grp li:last-child{border-bottom:0}.docs .grp .vidl{margin:0 0 14px}
summary{color:var(--k);font-weight:500;cursor:pointer;padding:10px 0;min-height:44px}
.cor{flex:1 1 100%}.cor p{margin:0 0 6px;color:var(--soft)}.answer summary{font-size:15px}
.docs+.ess{margin-top:44px}
.pn{display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 24px;border-top:1px solid var(--line);padding-top:14px;margin-top:36px;font-weight:500}.pn a{padding:10px 0}
.plan{padding:16px 20px;margin:0 0 14px;border:1.5px solid var(--line);border-left:6px solid var(--k);border-radius:14px;background:var(--paper)}.plan h3{font-size:20px;color:var(--k);margin:0 0 8px}.plan ol{margin:0;padding-left:2em;columns:2;column-gap:40px}.plan li{break-inside:avoid;padding:5px 0}.plan li::marker{color:var(--k);font-weight:700}.plan h3 a{display:inline-block;padding:6px 0}
@media(max-width:760px){.lvhead h1{font-size:28px}.lvhead p{font-size:16px}.lvhead.band{padding-block:18px 20px}.docs .grp{padding-inline:16px}.ess ol.sk2>li{padding:14px 12px}.ess .exr{padding-inline:8px}.plan ol{columns:1}.plan li{padding:8px 0}}
@media print{.top,.actions,.pn,.crumb,footer p:not(.cop){display:none!important}.lvhead{background:none!important;color:#000!important}.ess ol.sk2>li{break-inside:avoid}}
`;
  // Racines carrées et calculs jamais coupés : le même code que le cahier interactif.
  const from=index.indexOf("/* Racine carrée : un vrai radical"),to=index.indexOf("const MO=",from);
  if(from<0||to<0)throw Error("Mise en forme des calculs introuvable");
  pages["seo-pages.js"]=`/* Fichier généré par tools/generate-seo.mjs : mise en forme des calculs, reprise de index.html. */
(()=>{
${index.slice(from,to)}const page=document.getElementById("contenu");
/* On attend la police, car la largeur des calculs en dépend, mais jamais plus de 1,5 seconde. */
Promise.race([document.fonts?document.fonts.ready:0,new Promise(ok=>setTimeout(ok,1500))]).then(()=>{radify(page);colleTout(page)});
})();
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
