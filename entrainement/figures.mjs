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
function angles(a,b,iso=false){
 // B, C sont à la base si isocèle en A ; A, B sinon.
 const c=canvas(iso?'Triangle ABC isocèle en A':'Triangle ABC',190),alpha=rad(a),beta=rad(b),t=Math.sin(beta)/Math.sin(alpha+beta),p=[t*Math.cos(alpha),-t*Math.sin(alpha)],minX=Math.min(0,1,p[0]),maxX=Math.max(0,1,p[0]),scale=Math.min(210/(maxX-minX),110/(-p[1])),x=160-(minX+maxX)*scale/2;
 const L=[x,148],R=[x+scale,148],T=[x+p[0]*scale,148+p[1]*scale];
 c.poly([L,R,T]);c.point(L,iso?'B':'A',[-7,16]);c.point(R,iso?'C':'B',[7,16]);c.point(T,iso?'A':'C',[0,-10]);if(a===90)c.right(L,R,T);else{c.arc(L,R,T);c.label([L[0]+11,L[1]-29],a+'°');}
 if(iso){c.tick(L,T);c.tick(R,T);}else{c.arc(R,L,T);c.label([R[0]-10,R[1]-29],b+'°');}
 return c;
}
function rectangle(a,b,d){const c=canvas('Rectangle',155),A=[55,25],B=[265,25],C=[265,115],D=[55,115];c.poly([A,B,C,D]);c.right(A,B,D);c.right(B,A,C);c.right(C,B,D);c.right(D,A,C);c.label([160,139],cm(a,d));c.label([46,75],cm(b,d),'end');return c;}
function solids(m,kind){const c=canvas(kind==='volume'?'Pavé droit':kind==='sphere'?'Boule':kind==='cone'?'Cône de révolution':kind==='cylindre'?'Cylindre de révolution':'Prisme droit ou pyramide',194);
 if(kind==='volume'){const A=[56,56],B=[204,56],C=[204,146],D=[56,146],v=[51,-27],f=p=>[p[0]+v[0],p[1]+v[1]];c.poly([A,B,C,D]);c.poly([A,f(A),f(B),B]);c.poly([B,f(B),f(C),C]);c.label([130,169],cm(m.a));c.label([240,158],cm(m.b));c.label([48,106],cm(m.c),'end');}
 else if(kind==='sphere'){c.circle([160,93],65);c.ellipse([160,93],65,18,'figure-hidden');c.line([160,93],[225,93],'figure-highlight');c.point([160,93],'O');c.label([196,82],cm(m.a));}
 else if(kind==='cone'||kind==='cylindre'){const P=[160,143];c.ellipse(P,65,17);c.line(P,[225,143],'figure-highlight');c.label([194,137],cm(m.a));if(kind==='cone'){c.line([95,143],[160,24]);c.line([225,143],[160,24]);c.line(P,[160,24],'figure-hidden');}else{c.ellipse([160,36],65,17);c.line([95,36],[95,143]);c.line([225,36],[225,143]);c.line(P,[160,36],'figure-hidden');}c.label([150,91],cm(m.h),'end');}
 else return null;return c;
}
// Droite graduée ou repère : lecture d'un point, sans donner sa position dans le texte.
function droite({k,u,t}){const c=canvas('Droite graduée avec le point A',104,true),dx=18,x=i=>160+i*dx;c.line([14,56],[306,56]);c.line([306,56],[299,52]);c.line([306,56],[299,60]);
 const pas=u/t,rep=pas===1?1:pas===2?2:pas===5?2:pas===0.5?2:5;for(let i=-7;i<=7;i++){const m=i%rep===0;c.line([x(i),m?50:52],[x(i),m?62:60]);if(m&&(rep>1||Math.abs(i)<8))c.label([x(i),80],fmt(i*u,t));}
 c.line([x(k)-5,51],[x(k)+5,61],'figure-highlight');c.line([x(k)-5,61],[x(k)+5,51],'figure-highlight');c.label([x(k),38],'A');return c;}
function repere({x,y,t}){const c=canvas('Repère gradué avec le point A',286,true),g=t===2?27:27,m=t===2?4:4,f=(a,b)=>[160+a*g,143-b*g];
 for(let i=-m;i<=m;i++){c.line(f(i,-m),f(i,m),i?'figure-grid':'figure-axis');c.line(f(-m,i),f(m,i),i?'figure-grid':'figure-axis');}
 for(let i=-m;i<=m;i++)if(i&&i%t===0){const v=fmt(i,t);c.label([f(i,0)[0]+(t===2?0:0),f(0,0)[1]+16],v);c.label([f(0,0)[0]-6,f(0,i)[1]+5],v,'end');}
 c.label([f(0,0)[0]-7,f(0,0)[1]+16],'0');const p=f(x,y);c.line([p[0]-5,p[1]-5],[p[0]+5,p[1]+5],'figure-highlight');c.line([p[0]-5,p[1]+5],[p[0]+5,p[1]-5],'figure-highlight');c.label([p[0]+12,p[1]-8],'A');return c;}
function points(pts){const c=canvas('Points '+pts.map(p=>p[0]).join(', ')+' dans un repère',268,true),g=19,f=(a,b)=>[160+a*g,134-b*g];
 for(let i=-8;i<=8;i++)c.line(f(i,-6),f(i,6),i?'figure-grid':'figure-axis');for(let i=-6;i<=6;i++)c.line(f(-8,i),f(8,i),i?'figure-grid':'figure-axis');
 for(const [a,b] of [[1,0],[0,1]])c.label(a?[f(1,0)[0],f(0,0)[1]+15]:[f(0,0)[0]-7,f(0,1)[1]+5],'1');if(!pts.some(p=>p[0]==='O'))c.label([f(0,0)[0]-8,f(0,0)[1]+15],'0');
 for(const [n,a,b] of pts)c.point(f(a,b),n,n==='O'?[-10,16]:[10,-7]);return c;}
function paralleles(m){const c=canvas('Droites (d₁) et (d₂) coupées par la sécante (t)',200),t=rad(m.a),dx=36/Math.tan(t),U=[160+dx,62],V=[160-dx,134],e=34/Math.tan(t);
 c.line([20,62],[290,62]);c.line([20,134],[290,134]);c.line([U[0]+e,28],[V[0]-e,168]);c.label([306,66],'(d₁)');c.label([306,138],'(d₂)');c.label([V[0]-e+(m.a<90?-12:14),182],'(t)');
 const hb=[Math.cos(t)*30,-Math.sin(t)*30],lab=(P,ang,txt)=>c.label([P[0]+36*Math.cos(ang),P[1]-36*Math.sin(ang)+5],txt);
 if(m.alt){c.arc(U,[U[0]-30,62],[U[0]-hb[0],62-hb[1]],18);lab(U,Math.PI+t/2,m.a+'°');}else{c.arc(U,[U[0]+30,62],[U[0]+hb[0],62+hb[1]],18);lab(U,t/2,m.a+'°');}
 c.arc(V,[V[0]+30,134],[V[0]+hb[0],134+hb[1]],18);lab(V,t/2,'?');
 const nom=(P,ang,n)=>c.label([P[0]+17*Math.cos(ang),P[1]-17*Math.sin(ang)+5],n);nom(U,m.alt?t/2:Math.PI+t/2,'A');nom(V,Math.PI+t/2,'B');return c;}
function isocele(m){const c=canvas('Triangle ABC isocèle en A',198),h=Math.min(118,80*Math.tan(rad(m.b))),w=h/Math.tan(rad(m.b)),B=[160-w,150],Cc=[160+w,150],A=[160,150-h];c.poly([A,B,Cc]);c.tick(A,B);c.tick(A,Cc);c.point(A,'A');c.point(B,'B',[-9,14]);c.point(Cc,'C',[9,14]);
 if(m.iso==='base'){c.arc(B,Cc,A,15);c.label([160,188],'angle en B : '+m.b+'°');}else{c.arc(A,B,Cc,15);c.label([160,188],'angle en A : '+(180-2*m.b)+'°');}return c;}
function prisme(m){const c=canvas('Prisme droit à base triangulaire',204),A=[50,152],B=[150,152],S=[50,72],f=p=>[p[0]+120,p[1]-32];c.poly([A,B,S]);c.right(A,B,S);c.line(B,f(B));c.line(S,f(S));c.line(f(B),f(S));c.line(A,f(A),'figure-hidden');c.line(f(A),f(B),'figure-hidden');c.line(f(A),f(S),'figure-hidden');c.label([100,172],cm(m.a));c.label([43,116],cm(m.b),'end');c.label([218,156],cm(m.h),'start');return c;}
function aplat(m,tri){const c=canvas(tri?'Triangle, base et hauteur':'Parallélogramme',168),A=[45,124],B=[225,124],Cc=[270,32],Q=[90,32],H=[90,124],u=' '+(m.u||'cm');c.poly(tri?[A,B,Q]:[A,B,Cc,Q]);
 if(m.h){c.line(Q,H,'figure-highlight');c.right(H,Q,B);c.label([98,84],fmt(m.h,tri?1:m.t)+u,'start');c.label([135,150],fmt(m.a)+u);}else{for(const [p,n,o] of [[A,'A',[-8,14]],[B,'B',[8,14]],[Cc,'C',[8,-7]],[Q,'D',[-8,-7]]])c.point(p,n,o);c.label([258,84],cm(m.b,m.t),'start');c.label([135,146],cm(m.a,m.t));}return c;}
function centrale(m){const c=canvas('Symétrie centrale de centre O',204),O=[160,100],B=[88,112],A=[36,112],t=rad(m.angle),Cc=[88-48*Math.cos(t),112-48*Math.sin(t)],s=p=>[2*O[0]-p[0],2*O[1]-p[1]],[Ap,Bp,Cp]=[A,B,Cc].map(s);
 for(const p of [A,B,Cc])c.line(p,s(p),'figure-hidden');c.line(A,B);c.line(B,Cc);c.line(Ap,Bp);c.line(Bp,Cp);c.point(O,'O',[0,18]);c.point(A,'A',[-6,15]);c.point(B,'B',[6,15]);c.point(Cc,'C');c.point(Ap,'A′',[6,-9]);c.point(Bp,'B′',[-4,-9]);c.point(Cp,'C′',[0,17]);c.arc(B,A,Cc,14);c.arc(Bp,Ap,Cp,14);return c;}
// À partir des données publiques : aucune lecture du champ answer.
export function figureFor(ex){const m=ex.meta??{},f=m.family??ex.id;
 if(ex.level==='6e')switch(f){
 case 'milieu':{const c=canvas('Segment [AB] et son milieu M',117),A=[39,51],B=[281,51],M=mid(A,B);c.line(A,B);c.point(A,'A');c.point(M,'M');c.point(B,'B');c.tick(A,M);c.tick(M,B);c.label([160,88],cm(2*m.a,m.t));return c;}
 case 'cercle':{const c=canvas('Cercle de centre O',178),O=[160,88];c.circle(O,62);c.line(m.inverse?[98,88]:O,[222,88]);c.point(O,'O');c.label(m.inverse?[160,110]:[193,78],cm(m.inverse?2*m.a:m.a,m.t));return c;}
 case 'bissectrice':{const c=canvas('Angle AOB et sa bissectrice [OC)',180);const O=[72,146],len=105,t=rad(Math.max(25,m.a)),A=[O[0]+len,O[1]],B=[O[0]+len*Math.cos(2*t),O[1]-len*Math.sin(2*t)],C=[O[0]+len*Math.cos(t),O[1]-len*Math.sin(t)]; // an obtuse angle needs a wider left margin
 const shift=Math.max(0,30-B[0]);for(const p of [O,A,B,C])p[0]+=shift;c.line(O,A);c.line(O,B);c.line(O,C,'figure-highlight');c.point(O,'O',[-8,16]);c.point(A,'A',[9,14]);c.point(B,'B');c.point(C,'C');c.arc(O,A,C,24);c.arc(O,C,B,24);for(const u of [t/2,3*t/2])c.line([O[0]+20*Math.cos(u),O[1]-20*Math.sin(u)],[O[0]+28*Math.cos(u),O[1]-28*Math.sin(u)],'figure-code');return c;}
 case 'perimetre':case 'aire':return rectangle(m.a,m.b,m.t);
 case 'triangle-angles':return angles(m.a,m.b);
 case 'symetrie':{const c=canvas('Symétrie axiale de deux segments',165),A=[54,105],B=[105,42],Ap=[266,105],Bp=[215,42];c.line([160,16],[160,151],'figure-axis');c.line(A,B);c.line(Ap,Bp);c.line(A,Ap,'figure-hidden');c.line(B,Bp,'figure-hidden');c.point(A,'A',[-6,14]);c.point(B,'B');c.point(Ap,'A′',[7,14]);c.point(Bp,'B′');c.label([71,66],cm(m.n,m.t),'end');return c;}
 case 'volume':return solids(m,'volume');
 }
 if(ex.level==='5e')switch(f){
 case 'lire-abscisse':return droite(m);
 case 'lire-coordonnees':return repere(m);
 case 'sommet-rectangle':case 'coordonnees-symetrique':return points(m.pts);
 case 'angles-triangle':return m.a?angles(m.a,m.b):null;
 case 'isocele':return isocele(m);
 case 'conservation-symetrie':return centrale(m);
 case 'angles-paralleles':return m.a?paralleles(m):null;
 case 'angles-supplementaires':{if(!m.sup)return null;const c=canvas('Angles EOG et GOF',140),O=[160,108],t=rad(m.sup),G=[160+80*Math.cos(t),108-80*Math.sin(t)];c.line([40,108],[280,108]);c.line(O,G);c.point([50,108],'E',[0,18]);c.point([270,108],'F',[0,18]);c.point(O,'O',[0,18]);c.point(G,'G',[m.sup<90?12:-12,4]);c.arc(O,[270,108],G,20);c.label([160+42*Math.cos(t/2),113-42*Math.sin(t/2)],m.sup+'°');return c;}
 case 'perimetre-parallelogramme':case 'aire-parallelogramme':return m.a?aplat(m,false):null;
 case 'aire-triangle':return m.a?aplat(m,true):null;
 case 'mediane':{if(!m.a)return null;const c=canvas('Médiane issue de A',180),A=[120,31],B=[40,140],Cc=[280,140],Mi=mid(B,Cc);c.poly([A,B,Cc]);c.line(A,Mi,'figure-highlight');c.tick(B,Mi);c.tick(Mi,Cc);c.point(A,'A');c.point(B,'B',[-9,14]);c.point(Cc,'C',[9,14]);c.point(Mi,'M',[0,17]);c.label([160,176],'BC = '+cm(m.a,m.t));return c;}
 case 'cercle-circonscrit':{if(!m.cc)return null;const c=canvas('Triangle rectangle et son cercle circonscrit',186),O=[160,94],A=[160-68*Math.cos(1.1),94-68*Math.sin(1.1)],B=[92,94],Cc=[228,94];c.circle(O,68);c.poly([A,B,Cc]);c.right(A,B,Cc);c.point(A,'A');c.point(B,'B',[-11,5]);c.point(Cc,'C',[11,5]);c.point(O,'O',[0,17]);return c;}
 case 'volume-prisme':return m.a?prisme(m):null;
 case 'aire-disque':{const c=canvas('Disque',176),O=[160,88],v=cm(m.diam?2*m.n:m.n,m.t);c.circle(O,64);c.line(m.diam?[96,88]:O,[224,88],'figure-highlight');c.point(O,'O',[-8,-8]);c.label(m.diam?[160,110]:[194,80],v);return c;}
 case 'volume-cylindre':return m.diam===false?solids({a:m.r,h:m.h},'cylindre'):null;
 }
 return null;
}
export function renderFigure(node,ex){
 node.replaceChildren();const f=figureFor(ex);node.hidden=!f;if(!f)return;
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 '+W+' '+f.height);svg.setAttribute('role','img');svg.setAttribute('aria-label',f.title);svg.setAttribute('class','math-figure-svg');
 for(const s of f.shapes){const e=document.createElementNS(ns,s.tag);for(const [k,v] of Object.entries(s.attrs))e.setAttribute(k,String(v));if(s.text!==undefined)e.textContent=s.text;svg.append(e);}
 const caption=document.createElement('figcaption');caption.textContent=f.scale?'':'Schéma non réalisé à l’échelle.';node.append(svg);if(caption.textContent)node.append(caption);
}
