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
 c.poly([L,R,T]);c.point(L,iso?'B':'A',[-7,16]);c.point(R,iso?'C':'B',[7,16]);c.point(T,iso?'A':'C',[0,-10]);c.arc(L,R,T);c.label([L[0]+11,L[1]-29],a+'°');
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
 return null;
}
export function renderFigure(node,ex){
 node.replaceChildren();const f=figureFor(ex);node.hidden=!f;if(!f)return;
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 '+W+' '+f.height);svg.setAttribute('role','img');svg.setAttribute('aria-label',f.title);svg.setAttribute('class','math-figure-svg');
 for(const s of f.shapes){const e=document.createElementNS(ns,s.tag);for(const [k,v] of Object.entries(s.attrs))e.setAttribute(k,String(v));if(s.text!==undefined)e.textContent=s.text;svg.append(e);}
 const caption=document.createElement('figcaption');caption.textContent=f.scale?'Repère gradué ; les données exactes sont dans l’énoncé.':'Schéma non réalisé à l’échelle.';node.append(svg,caption);
}
