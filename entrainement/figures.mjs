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
 else if(kind==='cone'||kind==='cylindre'){const P=[160,143];c.ellipse(P,65,17);c.line(P,[225,143],'figure-highlight');c.label([194,137],cm(m.a));if(kind==='cone'){c.line([95,143],[160,24]);c.line([225,143],[160,24]);c.line(P,[160,24],'figure-hidden');}else{c.ellipse([160,36],65,17);c.line([95,36],[95,143]);c.line([225,36],[225,143]);c.line(P,[160,36],'figure-hidden');}c.label([154,kind==='cone'?117:91],cm(m.h),'end');}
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
function points(pts,nom){const c=canvas('Points '+pts.map(p=>p[0]).join(', ')+' dans un repère',268,true),g=19,f=(a,b)=>[160+a*g,134-b*g];
 for(let i=-8;i<=8;i++)c.line(f(i,-6),f(i,6),i?'figure-grid':'figure-axis');for(let i=-6;i<=6;i++)c.line(f(-8,i),f(8,i),i?'figure-grid':'figure-axis');
 for(const [a,b] of [[1,0],[0,1]])c.label(a?[f(1,0)[0],f(0,0)[1]+15]:[f(0,0)[0]-7,f(0,1)[1]+5],'1');if(!pts.some(p=>p[0]==='O'))c.label([f(0,0)[0]-8,f(0,0)[1]+15],'0');
 for(const [n,a,b] of pts)c.point(f(a,b),n,nom?.[n]??(n==='O'?[-10,16]:[10,-7]));return c;}
function paralleles(m){ // m.g en A (secteur m.s), « ? » ou m.b en B (secteur m.u) ; ① au secteur m.s de B
 const c=canvas('Droites (d₁) et (d₂) coupées par la sécante (t)',220),deg=m.s%2?180-m.g:m.g,t=rad(deg),dx=39/Math.tan(t),U=[155+dx,66],V=[155-dx,144],e=36/Math.tan(t);
 c.line([20,66],[290,66]);c.line([20,144],[290,144]);c.line([U[0]+e,30],[V[0]-e,180]);c.label([306,70],'(d₁)');c.label([306,148],'(d₂)');c.label([V[0]-e+(deg<90?-12:14),198],'(t)');
 const R=[0,t,Math.PI,Math.PI+t,2*Math.PI],mi=k=>(R[k]+R[k+1])/2,loin=(k,d,e)=>Math.max(d,e/Math.sin((R[k+1]-R[k])/2)),v=(P,a,l)=>[P[0]+l*Math.cos(a),P[1]-l*Math.sin(a)];
 const angle=(P,k,texte)=>{c.arc(P,v(P,R[k],30),v(P,R[k+1],30),18);const x=v(P,mi(k),loin(k,35,16));c.label([x[0],x[1]+5],texte);},nom=(P,k,n)=>{const x=v(P,mi(k),loin(k,17,12));c.label([x[0],x[1]+5],n);};
 angle(U,m.s,m.g+'°');angle(V,m.u,m.b?m.b+'°':m.un?'②':'?');if(m.un)angle(V,m.s,'①');nom(U,(m.s+2)%4,'A');nom(V,(m.u+2)%4,'B');return c;}
function triangleParallele(m){const c=canvas('Triangle ABC et parallèle à (AB) passant par C',196),[a,b,g]=m.tri,k=Math.min(110,210/(1/Math.tan(rad(a))+1/Math.tan(rad(b)))),l=k/Math.tan(rad(a)),n=k/Math.tan(rad(b)),x=160-(l+n)/2,A=[x,158],B=[x+l+n,158],Cc=[x+l,158-k];
 c.poly([A,B,Cc]);c.line([Math.min(24,Cc[0]-70),Cc[1]],[Math.max(296,Cc[0]+70),Cc[1]]);c.point(A,'A',[-8,15]);c.point(B,'B',[8,15]);c.point(Cc,'C',[0,-10]);c.point([Cc[0]-62,Cc[1]],'D',[0,-10]);c.point([Cc[0]+62,Cc[1]],'E',[0,-10]);
 const D=[Cc[0]-62,Cc[1]];c.arc(Cc,D,A,20);const w=(P,u,r)=>[P[0]+r*Math.cos(u),P[1]-r*Math.sin(u)+5];c.label(w(Cc,Math.PI+rad(a)/2,40),a+'°');
 const mc=Math.PI+rad(a)+rad(g)/2;c.arc(Cc,A,B,15);c.label(w(Cc,mc,Math.max(34,17/Math.sin(rad(g)/2))),m.ab?g+'°':'?');c.arc(B,A,Cc,20);c.label(w(B,Math.PI-rad(b)/2,38),m.ab?'?':b+'°');return c;}
function isocele(m){const c=canvas('Triangle ABC isocèle en A',198),h=Math.min(118,80*Math.tan(rad(m.b))),w=h/Math.tan(rad(m.b)),B=[160-w,150],Cc=[160+w,150],A=[160,150-h];c.poly([A,B,Cc]);c.tick(A,B);c.tick(A,Cc);c.point(A,'A');c.point(B,'B',[-9,14]);c.point(Cc,'C',[9,14]);
 if(m.iso==='base'){c.arc(B,Cc,A,15);c.label([160,188],'angle en B : '+m.b+'°');}else{c.arc(A,B,Cc,15);c.label([160,188],'angle en A : '+(180-2*m.b)+'°');}return c;}
function prisme(m){const c=canvas('Prisme droit à base triangulaire',204),A=[50,152],B=[150,152],S=[50,72],f=p=>[p[0]+120,p[1]-32];c.poly([A,B,S]);c.right(A,B,S);c.line(B,f(B));c.line(S,f(S));c.line(f(B),f(S));c.line(A,f(A),'figure-hidden');c.line(f(A),f(B),'figure-hidden');c.line(f(A),f(S),'figure-hidden');c.label([100,172],cm(m.a));c.label([43,116],cm(m.b),'end');c.label([218,156],cm(m.h),'start');return c;}
function aplat(m,tri){const c=canvas(tri?'Triangle, base et hauteur':'Parallélogramme',168),A=[45,124],B=[225,124],Cc=[270,32],Q=[90,32],H=[90,124],u=' '+(m.u||'cm');c.poly(tri?[A,B,Q]:[A,B,Cc,Q]);
 if(m.h){c.line(Q,H,'figure-highlight');c.right(H,Q,B);c.label([98,84],fmt(m.h,tri?1:m.t)+u,'start');c.label([135,150],fmt(m.a)+u);}else{for(const [p,n,o] of [[A,'A',[-8,14]],[B,'B',[8,14]],[Cc,'C',[8,-7]],[Q,'D',[-8,-7]]])c.point(p,n,o);c.label([258,84],cm(m.b,m.t),'start');c.label([135,146],cm(m.a,m.t));}return c;}
function centrale(){const c=canvas('Symétrie centrale de centre O',214),O=[160,104],T=[[34,112],[96,146],[104,64]],s=p=>[2*O[0]-p[0],2*O[1]-p[1]],Tp=T.map(s);
 T.forEach((p,i)=>c.line(p,Tp[i],'figure-hidden'));c.poly(T);c.poly(Tp);c.point(O,'O',[0,20]);T.forEach((p,i)=>c.point(p,'ABC'[i],[[-9,0],[0,18],[0,-9]][i]));Tp.forEach((p,i)=>c.point(p,'ABC'[i]+'′',[[11,4],[0,-9],[0,18]][i]));return c;}
// 4e : les noms et les valeurs viennent de l'énoncé ; « ? » marque la longueur cherchée.
const dehors=(c,a,b,g,t)=>{const m=mid(a,b),d=Math.hypot(m[0]-g[0],m[1]-g[1])||1,l=13+Math.abs(m[0]-g[0])/d*t.length*3;c.label([m[0]+(m[0]-g[0])*l/d,m[1]+(m[1]-g[1])*l/d+5],t);};
function rectangle3(m){const [xy,xz]=[...m.n].slice(1).map(z=>Object.entries(m.prop??m.v).find(([k])=>k===m.n[0]+z||k===z+m.n[0])[1]);let k=Math.min(3,Math.max(1/2.4,xy/xz)),h=Math.min(130,190/k),w=h*k;if(w<62){w=62;}
 const c=canvas(m.mur?'Échelle posée contre un mur':'Triangle '+m.n+' rectangle en '+m.n[0],h+62),x=160-w/2,A=[x,h+28],B=[x+w,h+28],Cc=[x,28],g=[x+w/3,28+2*h/3];if(m.mur){c.line([x,14],[x,h+28]);c.line([x-14,h+28],[x+w+40,h+28]);}
 c.poly([A,B,Cc]);c.right(A,B,Cc);c.point(A,m.n[0],[-10,14]);c.point(B,m.n[1],[10,14]);c.point(Cc,m.n[2],[-10,-4]);c.label([x+w/2,h+46],m.xy);c.label([x-8,h/2+32],m.xz,'end');c.label([x+w/2+8,h/2+20],m.yz,'start');if(m.angle){const a=Math.atan(h/w);c.arc(B,A,Cc,17);const l=Math.max(36,11/Math.sin(a/2));c.label([B[0]-l*Math.cos(a/2),B[1]-l*Math.sin(a/2)+5],m.angle);}return c;}
function parallelo(m){const c=canvas('Parallélogramme '+m.n,176),o=m.para==='angle'&&m.a>90,s=m.para==='angle'?Math.min(90,95/Math.abs(Math.tan(rad(m.a))))*(o?-1:1):45,L=150,x=160-(L+s)/2,A=[x,140],B=[x+L,140],Cc=[x+L+s,36],Q=[x+s,36],n=m.n;c.poly([A,B,Cc,Q]);[[A,-10,14],[B,10,14],[Cc,10,-6],[Q,-10,-6]].forEach(([p,u,v],i)=>c.point(p,n[i],[u,v]));
 if(m.para==='diag'){c.line(A,Cc,'figure-highlight');c.line(B,Q,'figure-highlight');c.point(mid(A,Cc),'O',[0,-11]);}else if(m.a){c.arc(A,B,Q,18);const t=rad(m.a)/2;c.label([A[0]+38*Math.cos(t),A[1]-38*Math.sin(t)+5],m.a+'°');}return c;}
function droiteFraction({k,n}){const c=canvas('Droite graduée avec le point A',104,true),un=88,x=i=>116+i*un/n;c.line([14,56],[306,56]);c.line([306,56],[299,52]);c.line([306,56],[299,60]);for(let i=-n;i<=2*n;i++){const g=i%n===0;c.line([x(i),g?48:52],[x(i),g?64:60]);if(g)c.label([x(i),82],fmt(i/n));}
 c.line([x(k)-5,51],[x(k)+5,61],'figure-highlight');c.line([x(k)-5,61],[x(k)+5,51],'figure-highlight');c.label([x(k),38],'A');return c;}
function tableau(T){const c=canvas('Tableau de proportionnalité',104,true);c.poly([[70,14],[250,14],[250,90],[70,90]]);c.line([70,52],[250,52]);c.line([160,14],[160,90]);T.forEach((l,i)=>l.forEach((t,j)=>c.label([115+90*j,38+38*i],t)));return c;}
function graphique(g){const nx=Math.max(8,g.pts.at(-1)[0]),ny=Math.max(5,...g.pts.map(p=>p[1]))+1,X=250/nx,Y=Math.min(26,190/ny),H=ny*Y,c=canvas('Graphique : '+g.yl+' en fonction de '+g.xl,H+72,true),f=(a,b)=>[46+a*X,26+H-b*Y];
 for(let i=0;i<=nx;i++){c.line(f(i,0),f(i,ny),i?'figure-grid':'figure-axis');if(i%g.ux===0&&i)c.label([f(i,0)[0],H+43],fmt(i*g.sx,g.ux));}for(let j=0;j<=ny;j++){c.line(f(0,j),f(nx,j),j?'figure-grid':'figure-axis');if(j)c.label([40,f(0,j)[1]+5],fmt(j*g.sy),'end');}
 c.label([38,H+40],'0');c.label([300,H+62],g.xl,'end');c.label([10,14],g.yl,'start');for(let i=1;i<g.pts.length;i++)c.line(f(...g.pts[i-1]),f(...g.pts[i]),'figure-highlight');if(!g.droite)g.pts.forEach(p=>c.circle(f(...p),2.7,'figure-point'));return c;}
// 3e
function tableau3(T){const n=T[0].length-1,G=Math.max(70,...T.map(l=>l[0].length*7.6+8)),L=Math.min(52,(306-G)/n),x0=160-(G+n*L)/2,c=canvas('Tableau de valeurs',104,true),R=x0+G+n*L;c.poly([[x0,14],[R,14],[R,90],[x0,90]]);c.line([x0,52],[R,52]);for(let j=0;j<n;j++)c.line([x0+G+j*L,14],[x0+G+j*L,90]);T.forEach((l,i)=>l.forEach((t,j)=>c.label([j?x0+G+(j-.5)*L:x0+G/2,38+38*i],t)));return c;}
function histo({e,b0,p,xl,yl}){const Mx=Math.max(...e),Y=19,H=(Mx+1)*Y,B=56,c=canvas('Histogramme',H+74,true),x=i=>60+i*B;for(let j=1;j<=Mx;j++){c.line([50,28+H-j*Y],[300,28+H-j*Y],'figure-grid');c.label([43,33+H-j*Y],String(j),'end');}e.forEach((v,i)=>c.poly([[x(i),28+H],[x(i+1),28+H],[x(i+1),28+H-v*Y],[x(i),28+H-v*Y]]));for(let i=0;i<=e.length;i++)c.label([x(i),46+H],String(b0+i*p));c.line([50,28],[50,28+H],'figure-axis');c.line([50,28+H],[300,28+H],'figure-axis');c.label([300,H+66],xl,'end');c.label([10,14],yl,'start');return c;}
function plan(titre){const g=22,m=6,n=5.5,f=(a,b)=>[160+a*g,136-b*g],c=canvas(titre,272,true);for(let i=-m;i<=m;i++)c.line(f(i,-n),f(i,n),i?'figure-grid':'figure-axis');for(let i=-5;i<=5;i++)c.line(f(-m,i),f(m,i),i?'figure-grid':'figure-axis');for(let i=-5;i<=5;i++)if(i){c.label([f(i,0)[0],f(0,0)[1]+15],fmt(i));c.label([f(0,0)[0]-5,f(0,i)[1]+5],fmt(i),'end');}c.label([f(0,0)[0]+8,f(0,0)[1]+15],'0');return {c,f,n};}
function courbe({s,p,q:k}){const {c,f,n}=plan('Courbe d’une fonction'),h=x=>s*(x-p)**2+k,b=Math.min(6-Math.abs(p),Math.sqrt((n-s*k)));for(let i=0;i<60;i++){const u=p-b+2*b*i/60,v=u+2*b/60;c.line(f(u,h(u)),f(v,h(v)),'figure-highlight');}return c;}
function droite3({a,b}){const {c,f,n}=plan('Droite représentant une fonction affine'),t=[-6,6,(n-b)/a,(-n-b)/a].filter(x=>Math.abs(x)<=6&&Math.abs(a*x+b)<=n+1e-9).sort((x,y)=>x-y);c.line(f(t[0],a*t[0]+b),f(t.at(-1),a*t.at(-1)+b),'figure-highlight');return c;}
function thales({t,pap,l}){const c=canvas('Configuration de Thalès',pap?218:206),[A,B,Cc,Mm,Nn]=t;if(pap){const O=[150,82],m=[104,30],n=[214,30],w=[150+46*1.9,82+52*1.9],z=[150-64*1.9,82+52*1.9];c.line(m,w);c.line(n,z);c.line(m,n);c.line(z,w);c.point(O,A,[-14,5]);c.point(m,Mm,[-9,-4]);c.point(n,Nn,[9,-4]);c.point(w,B,[10,14]);c.point(z,Cc,[-10,14]);const P=(a,b,k,d,h)=>{if(l[k]){const x=mid(a,b);c.label([x[0]+d,x[1]+5],l[k],h);}};if(l.MN)c.label([159,22],l.MN);if(l.BC)c.label([mid(z,w)[0],200],l.BC);P(O,m,'AM',-9,'end');P(O,n,'AN',11,'start');P(O,w,'AB',12,'start');P(O,z,'AC',-12,'end');return c;}
 const a=[138,28],b=[62,164],d=[262,164],m=mix(a,b,.55),n=mix(a,d,.55);c.poly([a,b,d]);c.line(m,n);c.point(a,A);c.point(b,B,[-9,14]);c.point(d,Cc,[9,14]);c.point(m,Mm,[-12,2]);c.point(n,Nn,[12,0]);const P=(x,k,o,h)=>{if(l[k])c.label([x[0]+o,x[1]+3],l[k],h);};P(mid(a,m),'AM',-9,'end');P(mid(a,n),'AN',9,'start');P(mid(m,b),'MB',-12,'end');if(l.MN)c.label([mid(m,n)[0],m[1]-6],l.MN);if(l.BC)c.label([162,182],l.BC);
 const note=['AB','AC'].filter(k=>l[k]&&l[k]!=='?').map(k=>({AB:A+B,AC:A+Cc})[k]+' = '+l[k]);if(note.length)c.label([162,202],note.join(' ; '));return c;}
function ombre(l){const c=canvas('Poteau et hauteur cherchée',182),O=[34,140],S=[268,140],T=[268,34],P=mix(O,S,.42),H=mix(O,T,.42);c.poly([O,S,T]);c.line(P,H,'figure-highlight');c.right(P,S,H);c.right(S,O,T);c.point(O,'O',[-9,14]);c.point(S,'S',[10,14]);c.point(T,'T',[10,-4]);c.point(P,'P',[0,17]);c.point(H,'H',[-4,-9]);if(l.OP)c.label([mid(O,P)[0],157],l.OP);if(l.PS)c.label([mid(P,S)[0],157],l.PS);if(l.PH)c.label([P[0]+7,mid(P,H)[1]+8],l.PH,'start');if(l.ST)c.label([276,92],l.ST,'start');if(l.OS)c.label([151,176],'OS = '+l.OS);return c;}
function coupe(l){const c=canvas('Section d’une boule par un plan',200),O=[150,92],R=74,h=36,w=Math.sqrt(R*R-h*h),H=[150,92+h],m=[150+w,92+h];c.circle(O,R);c.ellipse(H,w,11);c.line(O,H,'figure-highlight');c.line(H,m,'figure-highlight');c.line(O,m,'figure-highlight');c.right(H,O,m);c.point(O,'O',[0,-9]);c.point(H,'H',[-10,5]);c.point(m,'M',[13,8]);c.label([142,115],l.OH,'end');c.label([183,157],l.HM);c.label([190,104],l.OM,'start');return c;}
function pav3(m){const c=canvas('Pavé droit ABCDEFGH',208),A=[70,168],B=[214,168],v=[54,-34],f=p=>[p[0]+v[0],p[1]+v[1]],u=p=>[p[0],p[1]-94],E=u(A),F=u(B),D=f(A),Cc=f(B),H=u(D),G=u(Cc);c.poly([A,B,F,E]);c.poly([B,Cc,G,F]);c.poly([E,F,G,H]);c.line(A,D,'figure-hidden');c.line(D,Cc,'figure-hidden');c.line(D,H,'figure-hidden');for(const [p,n,o] of [[A,'A',[-10,8]],[B,'B',[4,16]],[Cc,'C',[11,6]],[D,'D',[9,-6]],[E,'E',[-11,2]],[F,'F',[-9,-6]],[G,'G',[11,-3]],[H,'H',[-4,-8]]])c.point(p,n,o);return c;}
function figure3(m){if(m.tab3)return tableau3(m.tab3);if(m.histo)return histo(m.histo);if(m.courbe)return courbe(m.courbe);if(m.droite3)return droite3(m.droite3);if(m.thales)return thales(m.thales);if(m.ombre)return ombre(m.ombre);if(m.coupe)return coupe(m.coupe);if(m.pav3)return pav3(m.pav3);if(m.pave)return solids(m.pave,'volume');if(m.cyl)return solids(m.cyl,'cylindre');if(m.boule)return solids(m.boule,'sphere');return figure4('',m);}
function barres({e,o}){const M=Math.max(...e),Y=20,H=(M+1)*Y,c=canvas('Diagramme en barres',H+72,true),X=240/e.length;for(let j=1;j<=M;j++){c.line([50,26+H-j*Y],[300,26+H-j*Y],'figure-grid');c.label([43,31+H-j*Y],String(j),'end');}
 e.forEach((v,i)=>{const x=56+X*(i+.5),y=26+H;c.poly([[x-13,y],[x+13,y],[x+13,y-v*Y],[x-13,y-v*Y]]);c.label([x,y+18],String(i+o));});c.line([50,26],[50,26+H],'figure-axis');c.line([50,26+H],[300,26+H],'figure-axis');c.label([300,H+62],'nombre de buts','end');c.label([10,14],'nombre de matchs','start');return c;}
function milieux(m){const K=m.d,c=canvas(K?'Triangle KLM':'Triangle ABC et milieux',190),A=[130,28],B=[48,154],Cc=[272,154],I=mid(A,B),J=mid(A,Cc);c.poly([A,B,Cc]);if(K)c.line([I[0]-42,I[1]],[J[0]+52,J[1]],'figure-highlight');else c.line(I,J,'figure-highlight');c.tick(A,I);c.tick(I,B);if(!K){c.tick(A,J,2);c.tick(J,Cc,2);}
 if(m.trois){const S=mid(B,Cc);c.line(I,S,'figure-highlight');c.line(J,S,'figure-highlight');c.tick(B,S,3);c.tick(S,Cc,3);}
 c.point(A,K?'K':'A');c.point(B,K?'L':'B',[-9,14]);c.point(Cc,K?'M':'C',[9,14]);if(!m.trois){c.point(I,K?'P':'I',[-9,-8]);c.point(J,K?'R':'J',[10,-8]);}if(K)c.label([J[0]+66,J[1]+5],'(d)');return c;}
function inscrit(m){const c=canvas('Triangle '+m.cc+' et cercle',190),O=[160,96],R=70,t=1.05,A=[160-R*Math.cos(t),96-R*Math.sin(t)],B=[90,96],Cc=[230,96],n=m.cc;if(!m.med)c.circle(O,R);c.poly([A,B,Cc]);if(n!=='MEF')c.right(A,B,Cc);c.point(A,n[0]);c.point(B,n[1],[-11,5]);c.point(Cc,n[2],[11,5]);if(m.med){c.line(A,O,'figure-highlight');c.tick(B,O);c.tick(O,Cc);c.point(O,'I',[0,18]);}return c;}
function pyramide(m){const c=canvas('Pyramide',206),A=[62,150],B=[186,150],Cc=[250,112],Q=[126,112],S=[156,26],O=mid(A,Cc);c.line(A,B);c.line(B,Cc);c.line(A,Q,'figure-hidden');c.line(Q,Cc,'figure-hidden');for(const p of [A,B,Cc])c.line(S,p);c.line(S,Q,'figure-hidden');if(m.h){c.line(S,O,'figure-highlight');c.label([124,170],cm(m.a));c.label([226,144],cm(m.b),'start');c.label([182,103],cm(m.h),'start');}return c;}
function figure4(id,m){
 if(m.pts&&id==='translation-image'){const f=p=>[160+p[1]*19,134-p[2]*19],R=f(m.pts[0]),S=f(m.pts[1]),l=Math.hypot(S[0]-R[0],S[1]-R[1]),u=[(S[0]-R[0])/l,(S[1]-R[1])/l],P=[S[0]-3*u[0],S[1]-3*u[1]],c=points(m.pts,{R:[-13*u[0],5-13*u[1]],S:[13*u[0],5+13*u[1]]});c.line(R,P,'figure-highlight');for(const s of [1,-1])c.line(P,[P[0]-9*u[0]-5*s*u[1],P[1]-9*u[1]+5*s*u[0]],'figure-highlight');return c;}
 if(m.xy||m.prop)return rectangle3(m);if(m.para)return parallelo(m);if(m.n&&m.k!==undefined)return droiteFraction(m);if(m.tab)return tableau(m.tab);if(m.g)return graphique(m.g);if(m.bar)return barres(m.bar);if(m.mil)return milieux(m.mil);if(m.cc)return inscrit(m);if(m.pyr)return pyramide(m.pyr);if(m.cone)return solids(m.cone,'cone');return null;}
// À partir des données publiques : aucune lecture du champ answer.
export function figureFor(ex){const m=ex.meta??{},f=m.family??ex.id;
 if(ex.level==='6e')switch(f){
 case 'milieu':{const c=canvas('Segment [AB] et son milieu M',117),A=[39,51],B=[281,51],M=mid(A,B);c.line(A,B);c.point(A,'A');c.point(M,'M');c.point(B,'B');c.tick(A,M);c.tick(M,B);c.label([160,88],cm(2*m.a,m.t));return c;}
 case 'cercle':{const c=canvas('Cercle de centre O',178),O=[160,88];c.circle(O,62);c.line(m.inverse?[98,88]:O,[222,88]);c.point(O,'O');c.label(m.inverse?[160,110]:[193,78],cm(m.inverse?2*m.a:m.a,m.t));return c;}
 case 'bissectrice':{const c=canvas('Angle AOB et sa bissectrice [OC)',180);const O=[72,146],len=105,t=rad(Math.max(25,m.a)),A=[O[0]+len,O[1]],B=[O[0]+len*Math.cos(2*t),O[1]-len*Math.sin(2*t)],C=[O[0]+len*Math.cos(t),O[1]-len*Math.sin(t)]; // an obtuse angle needs a wider left margin
 const shift=Math.max(0,30-B[0]);for(const p of [O,A,B,C])p[0]+=shift;c.line(O,A);c.line(O,B);c.line(O,C,'figure-highlight');c.point(O,'O',[-8,16]);c.point(A,'A',[9,14]);c.point(B,'B');c.point(C,'C');c.arc(O,A,C,24);c.arc(O,C,B,24);for(const u of [t/2,3*t/2])c.line([O[0]+20*Math.cos(u),O[1]-20*Math.sin(u)],[O[0]+28*Math.cos(u),O[1]-28*Math.sin(u)],'figure-code');return c;}
 case 'perimetre':case 'aire':return rectangle(m.a,m.b,m.t);
 case 'triangle-angles':return angles(m.a,m.b);
 case 'symetrie':{const c=canvas('Symétrie axiale d’un triangle',176),T=[[36,112],[98,150],[122,52]],Tp=T.map(p=>[320-p[0],p[1]]);c.line([160,14],[160,168],'figure-axis');T.forEach((p,i)=>c.line(p,Tp[i],'figure-hidden'));c.poly(T);c.poly(Tp);T.forEach((p,i)=>c.point(p,'ABC'[i],[[-9,0],[0,18],[0,-9]][i]));Tp.forEach((p,i)=>c.point(p,'ABC'[i]+'′',[[11,4],[0,18],[0,-9]][i]));return c;}
 case 'volume':return solids(m,'volume');
 }
 if(ex.level==='5e')switch(f){
 case 'lire-abscisse':return droite(m);
 case 'lire-coordonnees':return repere(m);
 case 'sommet-rectangle':case 'coordonnees-symetrique':return points(m.pts);
 case 'angles-triangle':return m.a?angles(m.a,m.b):null;
 case 'isocele':return isocele(m);
 case 'conservation-symetrie':return centrale(m);
 case 'angles-paralleles':return m.tri?triangleParallele(m):paralleles(m);
 case 'droites-paralleles':return m.g?paralleles(m):null;
 case 'angles-supplementaires':{if(!m.sup)return null;const c=canvas('Angles EOG et GOF',140),O=[160,108],t=rad(m.sup),G=[160+80*Math.cos(t),108-80*Math.sin(t)];c.line([40,108],[280,108]);c.line(O,G);c.point([50,108],'E',[0,18]);c.point([270,108],'F',[0,18]);c.point(O,'O',[0,18]);c.point(G,'G',[m.sup<90?12:-12,4]);c.arc(O,[270,108],G,20);c.label([160+42*Math.cos(t/2),113-42*Math.sin(t/2)],m.sup+'°');return c;}
 case 'perimetre-parallelogramme':case 'aire-parallelogramme':return m.a?aplat(m,false):null;
 case 'aire-triangle':return m.a?aplat(m,true):null;
 case 'mediane':{if(!m.a)return null;const c=canvas('Médiane issue de A',180),A=[120,31],B=[40,140],Cc=[280,140],Mi=mid(B,Cc);c.poly([A,B,Cc]);c.line(A,Mi,'figure-highlight');c.tick(B,Mi);c.tick(Mi,Cc);c.point(A,'A');c.point(B,'B',[-9,14]);c.point(Cc,'C',[9,14]);c.point(Mi,'M',[0,17]);c.label([160,176],'BC = '+cm(m.a,m.t));return c;}
 case 'cercle-circonscrit':{if(!m.cc)return null;const c=canvas('Triangle rectangle et son cercle circonscrit',186),O=[160,94],A=[160-68*Math.cos(1.1),94-68*Math.sin(1.1)],B=[92,94],Cc=[228,94];c.circle(O,68);c.poly([A,B,Cc]);c.right(A,B,Cc);c.point(A,'A');c.point(B,'B',[-11,5]);c.point(Cc,'C',[11,5]);c.point(O,'O',[0,17]);return c;}
 case 'volume-prisme':return m.a?prisme(m):null;
 case 'aire-disque':{const c=canvas('Disque',176),O=[160,88],v=cm(m.diam?2*m.n:m.n,m.t);c.circle(O,64);c.line(m.diam?[96,88]:O,[224,88],'figure-highlight');c.point(O,'O',[-8,-8]);c.label(m.diam?[160,110]:[194,80],v);return c;}
 case 'volume-cylindre':return m.diam===false?solids({a:m.r,h:m.h},'cylindre'):null;
 }
 if(ex.level==='4e')return figure4(ex.id,m);
 if(ex.level==='3e')return figure3(m);
 return null;
}
export function renderFigure(node,ex){
 node.replaceChildren();const f=figureFor(ex);node.hidden=!f;if(!f)return;
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 '+W+' '+f.height);svg.setAttribute('role','img');svg.setAttribute('aria-label',f.title);svg.setAttribute('class','math-figure-svg');
 for(const s of f.shapes){const e=document.createElementNS(ns,s.tag);for(const [k,v] of Object.entries(s.attrs))e.setAttribute(k,String(v));if(s.text!==undefined)e.textContent=s.text;svg.append(e);}
 const caption=document.createElement('figcaption');caption.textContent=f.scale?'':'Schéma non réalisé à l’échelle.';node.append(svg);if(caption.textContent)node.append(caption);
}
