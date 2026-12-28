/* Figures mathématiques, locales et sans dépendance. Chaque valeur affichée
   est reprise de l'énoncé ; les inconnues ne sont jamais évaluées à l'écran.
   Les dessins de géométrie synthétique sont des schémas non à l'échelle. */
import {q,decimal} from './moteur.mjs';
const fmt=(n,d=1)=>decimal(q(n,d));
const cm=(n,d=1)=>fmt(n,d)+' cm';
const rad=a=>a*Math.PI/180;
const W=320;
function canvas(title,height=172,scale=false){
 const shapes=[];
 const add=(tag,attrs,text)=>shapes.push({tag,attrs,text});
 const line=(a,b,cls='figure-line')=>add('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],class:cls});
 const poly=(ps,cls='figure-outline')=>add('polygon',{points:ps.map(p=>p.join(',')).join(' '),class:cls});
 const label=(p,text,anchor='middle')=>add('text',{x:p[0],y:p[1],'text-anchor':anchor,class:'figure-label'},text);
 const circle=(p,r,cls='figure-outline')=>add('circle',{cx:p[0],cy:p[1],r,class:cls});
 const ellipse=(p,rx,ry,cls='figure-outline')=>add('ellipse',{cx:p[0],cy:p[1],rx,ry,class:cls});
 const point=(p,name,off=[0,-9])=>{circle(p,2.7,'figure-point');label([p[0]+off[0],p[1]+off[1]],name);};
 const arc=(p,a,b,r=19)=>{ // angle entre deux rayons ; cercle SVG, sens le plus court
  const da=Math.atan2(a[1]-p[1],a[0]-p[0]),db=Math.atan2(b[1]-p[1],b[0]-p[0]);
  let delta=(db-da+Math.PI*2)%(Math.PI*2);if(delta>Math.PI)delta-=Math.PI*2;
  if(Math.abs(delta)<1e-8)return;
  const pa=[p[0]+r*Math.cos(da),p[1]+r*Math.sin(da)],pb=[p[0]+r*Math.cos(db),p[1]+r*Math.sin(db)];
  add('path',{d:'M '+pa.join(' ')+' A '+r+' '+r+' 0 0 '+(delta>0?1:0)+' '+pb.join(' '),class:'figure-angle'});
 };
 const tick=(a,b,n=1)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);if(!l)return;for(let i=0;i<n;i++){const t=(i-(n-1)/2)*5;const x=(a[0]+b[0])/2+t*dx/l,y=(a[1]+b[1])/2+t*dy/l;line([x-5*dy/l,y+5*dx/l],[x+5*dy/l,y-5*dx/l],'figure-code');}};
 const right=(p,a,b)=>{const u=(v)=>{const l=Math.hypot(v[0]-p[0],v[1]-p[1]);return [(v[0]-p[0])*10/l,(v[1]-p[1])*10/l];};const x=u(a),y=u(b);add('polyline',{points:[[p[0]+x[0],p[1]+x[1]],[p[0]+x[0]+y[0],p[1]+x[1]+y[1]],[p[0]+y[0],p[1]+y[1]]].map(z=>z.join(',')).join(' '),class:'figure-code'});};
 return {title,height,scale,shapes,line,poly,label,circle,ellipse,point,arc,tick,right};
}
const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
const mix=(a,b,t)=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];
function similar(m){
 const c=canvas(m.equal?'Deux triangles égaux ABC et DEF':'Deux triangles semblables ABC et DEF',184);
 // Conserver la forme et les correspondances malgré la taille du dessin.
 const draw=(x,y,k,names,ab,bc)=>{
  const B=[x,y],A=[x+22*k,y-65*k],C=[x+85*k,y];c.poly([A,B,C]);
  c.point(A,names[0]);c.point(B,names[1],[-9,15]);c.point(C,names[2],[8,15]);
  c.label([x+7*k,y-34*k],ab,'end');c.label([x+42*k,y+34],bc);
  c.arc(A,B,C,13);c.arc(B,A,C,12);c.arc(B,A,C,16);
 };
 draw(48,135,m.equal?1:0.87,['A','B','C'],cm(m.a),cm(m.b));
 draw(192,135,m.equal?1:1.28,['D','E','F'],m.equal?'?':cm(m.de),'?');
 return c;
}
function rightTriangle(ab,ac,labels,angle){
 const c=canvas('Triangle ABC rectangle en A',192),A=[77,146],h=Math.max(59,Math.min(107,107*ac/ab)),w=Math.max(66,Math.min(174,174*ab/ac)),B=[77+w,146],C=[77,146-h];
 c.poly([A,B,C]);c.right(A,B,C);c.point(A,'A',[-13,15]);c.point(B,'B',[12,15]);c.point(C,'C',[0,-10]);
 if(labels[0])c.label([mid(A,B)[0],170],labels[0]);if(labels[1])c.label([69,mid(A,C)[1]],labels[1],'end');if(labels[2])c.label([mid(B,C)[0]+10,mid(B,C)[1]-12],labels[2],'start');
 if(angle!==undefined){c.arc(B,A,C,24);c.label([B[0]-38,B[1]-12],angle+'°');}
 return c;
}
function angles(a,b,iso=false){
 // B, C sont à la base si isocèle en A ; A, B sinon.
 const c=canvas(iso?'Triangle ABC isocèle en A':'Triangle ABC',190),alpha=rad(a),beta=rad(b),t=Math.sin(beta)/Math.sin(alpha+beta),p=[t*Math.cos(alpha),-t*Math.sin(alpha)],minX=Math.min(0,1,p[0]),maxX=Math.max(0,1,p[0]),scale=Math.min(210/(maxX-minX),110/(-p[1])),x=160-(minX+maxX)*scale/2;
 const L=[x,148],R=[x+scale,148],T=[x+p[0]*scale,148+p[1]*scale];
 c.poly([L,R,T]);c.point(L,iso?'B':'A',[-7,16]);c.point(R,iso?'C':'B',[7,16]);c.point(T,iso?'A':'C',[0,-10]);c.arc(L,R,T);c.label([L[0]+11,L[1]-29],a+'°');
 if(iso){c.tick(L,T);c.tick(R,T);}else{c.arc(R,L,T);c.label([R[0]-10,R[1]-29],b+'°');}
 return c;
}
function intersect(m,middle=false){
 const c=canvas(middle?'Triangle ABC avec M et N milieux de côtés':'Configuration du théorème de Thalès',190),A=[109,27],B=[42,147],C=[268,147],t=middle?0.5:m.a/m.ab,M=mix(A,B,t),N=mix(A,C,t);
 c.poly([A,B,C]);c.line(M,N,'figure-highlight');c.point(A,'A');c.point(B,'B',[-9,15]);c.point(C,'C',[10,15]);c.point(M,'M',[-13,0]);c.point(N,'N',[14,0]);
 if(middle){c.tick(A,M);c.tick(M,B);if(m.inverse){c.tick(A,N,2);c.tick(N,C,2);}c.label(m.inverse?[mid(M,N)[0],mid(M,N)[1]-8]:[mid(B,C)[0],174],m.inverse?cm(m.n,2*m.p):cm(m.n,m.p));}
 // Les données des figures de Thalès restent dans le texte afin de ne pas
 // surcharger le petit triangle. Aucun rapport inconnu n'est affiché.
 return c;
}
function rectangle(a,b,d){const c=canvas('Rectangle',155),A=[55,25],B=[265,25],C=[265,115],D=[55,115];c.poly([A,B,C,D]);c.right(A,B,D);c.right(B,A,C);c.right(C,B,D);c.right(D,A,C);c.label([160,139],cm(a,d));c.label([46,75],cm(b,d),'end');return c;}
function coordinate(points,segments=[]){
 const c=canvas('Points dans un repère',226,true),xs=[0,...points.map(p=>p[1])],ys=[0,...points.map(p=>p[2])],xmin=Math.min(...xs)-1,xmax=Math.max(...xs)+1,ymin=Math.min(...ys)-1,ymax=Math.max(...ys)+1,k=Math.min(248/(xmax-xmin),166/(ymax-ymin)),f=(x,y)=>[160+(x-(xmin+xmax)/2)*k,113-(y-(ymin+ymax)/2)*k];
 c.line(f(xmin,0),f(xmax,0),'figure-axis');c.line(f(0,ymin),f(0,ymax),'figure-axis');c.label(f(xmax,0).map((v,i)=>v+(i?15:7)),'x');c.label(f(0,ymax).map((v,i)=>v+(i?-7:10)),'y');c.label(f(0,0).map((v,i)=>v+(i?14:-10)),points.some(p=>p[0]==='O')?'0':'O');
 // Graduer avec un pas entier adapté à la taille du dessin.
 const step=Math.max(1,Math.ceil(24/k));for(let x=Math.ceil(xmin/step)*step;x<=xmax;x+=step)if(x){const p=f(x,0);c.line([p[0],p[1]-3],[p[0],p[1]+3],'figure-axis');c.label([p[0],p[1]+15],String(x));}for(let y=Math.ceil(ymin/step)*step;y<=ymax;y+=step)if(y){const p=f(0,y);c.line([p[0]-3,p[1]],[p[0]+3,p[1]],'figure-axis');c.label([p[0]-8,p[1]+4],String(y),'end');}
 for(const [a,b] of segments){const p=points.find(p=>p[0]===a),z=points.find(p=>p[0]===b);if(p&&z)c.line(f(p[1],p[2]),f(z[1],z[2]),'figure-highlight');}
 // Fusion des labels si des points coïncident (aucune donnée n'est omise).
 const merged=new Map();for(const [name,x,y] of points){const key=x+';'+y,old=merged.get(key);merged.set(key,[old?old[0]+' = '+name:name,x,y]);}
 for(const [name,x,y] of merged.values())c.point(f(x,y),name,[10,-9]);return c;
}
function solids(m,kind){const c=canvas(kind==='volume'?'Pavé droit':kind==='sphere'?'Boule':kind==='cone'?'Cône de révolution':kind==='cylindre'?'Cylindre de révolution':'Prisme droit ou pyramide',194);
 if(kind==='volume'){const A=[56,56],B=[204,56],C=[204,146],D=[56,146],v=[51,-27],f=p=>[p[0]+v[0],p[1]+v[1]];c.poly([A,B,C,D]);c.poly([A,f(A),f(B),B]);c.poly([B,f(B),f(C),C]);c.label([130,169],cm(m.a));c.label([240,158],cm(m.b));c.label([48,106],cm(m.c),'end');}
 else if(kind==='sphere'){c.circle([160,93],65);c.ellipse([160,93],65,18,'figure-hidden');c.line([160,93],[225,93],'figure-highlight');c.point([160,93],'O');c.label([196,82],cm(m.a));}
 else if(kind==='cone'||kind==='cylindre'){const P=[160,143];c.ellipse(P,65,17);c.line(P,[225,143],'figure-highlight');c.label([194,137],cm(m.a));if(kind==='cone'){c.line([95,143],[160,24]);c.line([225,143],[160,24]);c.line(P,[160,24],'figure-hidden');}else{c.ellipse([160,36],65,17);c.line([95,36],[95,143]);c.line([225,36],[225,143]);c.line(P,[160,36],'figure-hidden');}c.label([150,91],cm(m.h),'end');}
 else return null;return c;
}
function parallelAngles(m){
 if(m.mode==='converse')return null; // Un dessin ne doit pas trancher le parallélisme à lui seul.
 const c=canvas('Deux droites parallèles coupées par une sécante',190),t=rad(Math.max(32,Math.min(148,m.a))),dx=36/Math.tan(t),U=[160+dx,58],V=[160-dx,130],a=[U[0]+35*Math.cos(t),U[1]-35*Math.sin(t)],b=[V[0]+35*Math.cos(t),V[1]-35*Math.sin(t)];
 c.line([24,58],[296,58]);c.line([24,130],[296,130]);c.line([U[0]+25/Math.tan(t),33],[V[0]-25/Math.tan(t),155]);c.arc(U,[U[0]+40,58],a,19);c.arc(V,[V[0]+40,130],b,19);c.label([U[0]+32*Math.cos(t/2),U[1]-32*Math.sin(t/2)-5],m.a+'°');c.label([V[0]+32*Math.cos(t/2),V[1]-32*Math.sin(t/2)-5],'?');return c;
}
function central(m){
 const c=canvas('Symétrie centrale de centre O',190),O=[160,95],B=[75,105],A=[32,105],t=rad(m.angle),C=[75-45*Math.cos(t),105-45*Math.sin(t)],reflect=p=>[2*O[0]-p[0],2*O[1]-p[1]],Ap=reflect(A),Bp=reflect(B),Cp=reflect(C);
 c.line(A,B);c.line(B,C);c.line(Ap,Bp);c.line(Bp,Cp);c.line(A,Ap,'figure-hidden');c.line(B,Bp,'figure-hidden');c.line(C,Cp,'figure-hidden');c.point(O,'O');c.point(A,'A',[-5,15]);c.point(B,'B',[5,15]);c.point(C,'C');c.point(Ap,'A′',[5,-9]);c.point(Bp,'B′',[-5,-9]);c.point(Cp,'C′',[0,15]);c.arc(B,A,C,16);c.arc(Bp,Ap,Cp,16);c.label([47,129],cm(m.a,m.p));c.label([86,83],m.angle+'°','start');return c;
}
function homothety(m){
 const k=m.num/m.den;if(k===1)return null; // identité : pas de deuxième figure distincte.
 const c=canvas('Homothétie de centre O',184),O=[160,92],scale=1/Math.max(1,Math.abs(k)),A=[160+64*scale,92-43*scale],B=[160+64*scale,92+36*scale],f=p=>[160+k*(p[0]-160),92+k*(p[1]-92)],Ap=f(A),Bp=f(B);
 c.line(A,B);c.line(Ap,Bp,'figure-highlight');c.line(O,A,'figure-hidden');c.line(O,B,'figure-hidden');c.line(O,Ap,'figure-hidden');c.line(O,Bp,'figure-hidden');c.point(O,'O',[-8,-9]);c.point(A,'A',[0,-8]);c.point(B,'B',[0,15]);c.point(Ap,'A′',[0,-8]);c.point(Bp,'B′',[0,15]);return c;
}
function prism(m){
 const c=canvas(m.mode==='pyramide'?'Pyramide et hauteur':'Prisme droit à base triangulaire',202);
 if(m.mode==='pyramide'){const A=[51,156],B=[209,156],C=[267,120],D=[109,120],S=[160,24],H=[160,138];c.poly([A,B,C,D]);for(const p of [A,B,C,D])c.line(S,p,p===D?'figure-hidden':'figure-line');c.line(S,H,'figure-highlight');c.label([149,89],cm(m.h),'end');c.label([160,182],fmt(m.a*m.b)+' cm² (base)');}
 else {const A=[50,150],B=[151,150],C=[93,70],offset=[105,-30],f=p=>[p[0]+offset[0],p[1]+offset[1]],H=[93,150];c.poly([A,B,C]);c.poly([f(A),f(B),f(C)]);for(const p of [A,B,C])c.line(p,f(p),p===A?'figure-hidden':'figure-line');c.line(C,H,'figure-highlight');c.right(H,B,C);c.label([102,174],cm(m.a));c.label([85,113],cm(m.b),'end');c.label([228,156],cm(m.h));}
 return c;
}
// À partir des données publiques : aucune lecture du champ answer.
export function figureFor(ex){const m=ex.meta??{},f=m.family??ex.id;
 if(ex.level==='6e')switch(f){
 case 'milieu':{const c=canvas('Segment [AB] et son milieu M',117),A=[39,51],B=[281,51],M=mid(A,B);c.line(A,B);c.point(A,'A');c.point(M,'M');c.point(B,'B');c.tick(A,M);c.tick(M,B);c.label([160,88],cm(2*m.a,m.t));return c;}
 case 'cercle':{const c=canvas('Cercle de centre O',178),O=[160,88];c.circle(O,62);c.line([98,88],[222,88]);c.point(O,'O');c.label([193,78],cm(m.a,m.t));return c;}
 case 'bissectrice':{const c=canvas('Angle AOB et sa bissectrice [OC)',180);const O=[72,146],len=105,t=rad(m.a),A=[O[0]+len,O[1]],B=[O[0]+len*Math.cos(2*t),O[1]-len*Math.sin(2*t)],C=[O[0]+len*Math.cos(t),O[1]-len*Math.sin(t)]; // an obtuse angle needs a wider left margin
 const shift=Math.max(0,30-B[0]);for(const p of [O,A,B,C])p[0]+=shift;c.line(O,A);c.line(O,B);c.line(O,C,'figure-highlight');c.point(O,'O',[-8,16]);c.point(A,'A',[9,14]);c.point(B,'B');c.point(C,'C');c.arc(O,A,C,24);c.arc(O,C,B,24);c.arc(O,A,B,39);return c;}
 case 'perimetre':case 'aire':return rectangle(m.a,m.b,m.t);
 case 'triangle-angles':return angles(m.a,m.b);
 case 'symetrie':{const c=canvas('Symétrie axiale de deux segments',165),A=[54,105],B=[105,42],Ap=[266,105],Bp=[215,42];c.line([160,16],[160,151],'figure-axis');c.line(A,B);c.line(Ap,Bp);c.line(A,Ap,'figure-hidden');c.line(B,Bp,'figure-hidden');c.point(A,'A',[-6,14]);c.point(B,'B');c.point(Ap,'A′',[7,14]);c.point(Bp,'B′');c.label([71,66],cm(m.n,m.t),'end');return c;}
 case 'volume':return solids(m,'volume');
 }
 if(['5e','4e','3e'].includes(ex.level))switch(f){
 case 'triangles-semblables':return similar(m);
 case 'pythagore':{const ac=m.leg?Math.sqrt(m.c*m.c-m.a*m.a):m.b;return rightTriangle(m.a,ac,[cm(m.a),m.leg?'?':cm(m.b),m.leg?cm(m.c):'?']);}
 case 'trigonometrie':{if(m.mode==='angle')return rightTriangle(m.a,m.b,[cm(m.a),cm(m.b),'']);const a=m.angle,h=m.h,ab=m.kind==='tan'?h:h*Math.cos(rad(a)),ac=m.kind==='tan'?h*Math.tan(rad(a)):h*Math.sin(rad(a));return rightTriangle(ab,ac,[m.kind==='tan'?cm(h):m.kind==='cos'?'?':'',m.kind==='cos'?'':'?',m.kind==='tan'?'':cm(h)],a);}
 case 'triangle-angle':return angles(m.a,m.b,m.mode==='iso');
 case 'angles-paralleles':return parallelAngles(m);
 case 'symetrie-longueur':return central(m);
 case 'homothetie':return homothety(m);
 case 'prisme':return prism(m);
 case 'thales':return m.mode==='reciproque'?null:intersect(m);
 case 'milieux':return intersect(m,true);
 case 'mediane':{const c=canvas('Médiane issue de A',180),A=[120,31],B=[40,140],C=[280,140],M=mid(B,C);c.poly([A,B,C]);c.line(A,M,'figure-highlight');c.tick(B,M);c.tick(M,C);c.point(A,'A');c.point(B,'B',[-9,14]);c.point(C,'C',[9,14]);c.point(M,'M',[0,15]);c.label([160,172],cm(m.a,m.p));return c;}
 case 'parallelogramme':case 'triangle-aire':{const tri=f==='triangle-aire',area=tri||m.mode==='aire',c=canvas(tri?'Triangle, base et hauteur':'Parallélogramme',168),A=[45,124],B=[225,124],C=[270,32],D=[90,32],H=[90,124];c.poly(tri?[A,B,D]:[A,B,C,D]);if(area){c.line(D,H,'figure-highlight');c.right(H,D,B);c.label([98,80],cm(m.b,m.p),'start');}else c.label([254,82],cm(m.b,m.p),'start');c.label([135,150],cm(m.a,m.p));return c;}
 case 'cercle-rectangle':{const c=canvas('Triangle inscrit dans un cercle de diamètre [BC]',184),O=[160,98],B=[91,98],C=[229,98],t=rad(m.radius?42:m.angle),A=[91+138*Math.cos(t)**2,98-138*Math.cos(t)*Math.sin(t)];c.circle(O,69);c.poly([A,B,C]);if(m.radius)c.right(A,B,C);c.point(A,'A');c.point(B,'B',[-10,15]);c.point(C,'C',[10,15]);if(m.radius)c.label([160,118],cm(2*m.a,m.p));else{c.arc(B,A,C,25);c.label([126,89],m.angle+'°');}return c;}
 case 'deplacement':case 'rotation':return coordinate([['A',m.x,m.y]]);
 case 'symetrie-centre':return coordinate([['A',m.x,m.y],['O',m.u,m.v]]);
 case 'translation':return coordinate([['A',m.a,m.b],['B',m.ax,m.by],['C',m.x,m.y]],[['A','B']]);
 case 'parallelogramme-coord':return coordinate([['A',m.x,m.y],['B',m.a,m.b],['C',m.c,m.e]],[['A','B'],['B','C']]);
 case 'volume-pi':return solids(m,m.mode);
 }
 // Au lycée, les données structurées sont des affectations séparées par ;.
 if(['2de','1re','1reES','Tle','TleC','TleE'].includes(ex.level)){
 const v=Object.fromEntries((ex.formula??'').split(' ; ').map(x=>x.split(' = ').map((y,i)=>i?Number(y.replace('−','-').replace(',','.')):y)));
 if(['vect-chasles','distance','milieu','complexe-distance'].includes(f)&&[v.a,v.b,v.c,v.d].every(Number.isFinite))return coordinate([['A',v.a,v.b],['B',v.c,v.d]],[['A','B']]);
 if(['complexe-module','complexe-argument'].includes(f)&&[v.a,v.b].every(Number.isFinite))return coordinate([['M',v.a,v.b]],[ ]);
 if(f==='alkashi'&&[v.a,v.b,v.t].every(Number.isFinite)){const c=canvas('Triangle ABC et angle BAC',185),A=[130,142],B=[259,142],C=[130+100*Math.cos(rad(v.t)),142-100*Math.sin(rad(v.t))];c.poly([A,B,C]);c.point(A,'A',[-10,15]);c.point(B,'B',[10,14]);c.point(C,'C');c.arc(A,B,C,22);c.label([A[0]+42*Math.cos(rad(v.t)/2),A[1]-42*Math.sin(rad(v.t)/2)],v.t+'°');c.label([194,164],cm(v.a));c.label([mid(A,C)[0]-10,mid(A,C)[1]-10],cm(v.b),'end');return c;}
 }
 return null;
}
export function renderFigure(node,ex){
 node.replaceChildren();const f=figureFor(ex);node.hidden=!f;if(!f)return;
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 '+W+' '+f.height);svg.setAttribute('role','img');svg.setAttribute('aria-label',f.title);svg.setAttribute('class','math-figure-svg');
 for(const s of f.shapes){const e=document.createElementNS(ns,s.tag);for(const [k,v] of Object.entries(s.attrs))e.setAttribute(k,String(v));if(s.text!==undefined)e.textContent=s.text;svg.append(e);}
 const caption=document.createElement('figcaption');caption.textContent=f.scale?'Repère gradué ; les données exactes sont dans l’énoncé.':'Schéma non réalisé à l’échelle.';node.append(svg,caption);
}
