/* Exercices de 5e : nombres et méthodes alignés sur les fiches et les corrigés du cahier. */
import {q,decimal as D,fraction as F,numeric as N,choice as C,fields as P,rng,gcd} from './moteur.mjs';
import {M,fmt,simplify,pl,euro} from './sixieme.mjs';
export const CHAPTERS=Object.freeze(['Enchaîner des opérations','Nombres relatifs (1)','Repérage dans le plan','Triangles (1)','Nombres relatifs (2)','Multiples et diviseurs','Symétrie centrale','Fractions','Proportionnalité','Statistiques','Carrés, cubes et puissances','Calcul littéral','Angles et parallélisme','Parallélogrammes','Équations et preuves','Triangles (2) – droites remarquables et aire','Grandeurs en fonction d’autres','Pensée informatique','Probabilités','Espace et volumes']);
const SOMME='La somme des mesures des trois angles d’un triangle est égale à 180°.';
const records=[];
const add=(id,chapter,label,make)=>records.push({id,chapter,label,make});
const ex=(question,hint,steps,answer,meta={},formula='')=>({question,hint,steps,answer,meta,formula});
const cl=n=>n<0?'−'+-n:String(n);
const rel=(n,t=1)=>'('+(n>0?'+':'')+fmt(n,t)+')';            // (+3), (−4), (0)
const suite=(n,t=1)=>(n<0?' − ':' + ')+fmt(Math.abs(n),t);   // « + 3 » ou « − 4 »
const pt=(x,y,t=1)=>'('+fmt(x,t)+' ; '+fmt(y,t)+')';
const nz=(r,m)=>r.pick([-1,1])*r.int(1,m);
const ppcm=(a,b)=>a*b/gcd(a,b);
const autre=(r,b,liste)=>r.pick(liste.filter(x=>x!==b));
const et=l=>l.length>1?l.slice(0,-1).join(l.some(x=>/\d,\d/.test(x))?' ; ':', ')+' et '+l.at(-1):String(l[0]);

// 1. Enchaîner des opérations
add('priorites',1,'Respecter les priorités opératoires',(r,d)=>{
 let a=r.int(2,9),b=r.int(2,9),c=r.int(2,9),e=r.int(2,9);
 const go=(lignes,hint,res,mots)=>ex('Calcule en écrivant une étape par ligne.',hint,[mots,...lignes.map((l,i)=>M((i?'= ':'')+l))],N(res),{},lignes[0]);
 const H='Sans parenthèses, quelles opérations effectue-t-on en premier ?',P1='La multiplication est prioritaire.',P2='La division est prioritaire.';
 if(d===0){const k=r.int(0,5),S=a*b+r.int(1,20);
  if(k===0)return go([`${e} + ${a} × ${b}`,`${e} + ${a*b}`,`${e+a*b}`],H,e+a*b,P1);
  if(k===1)return go([`${S} − ${a} × ${b}`,`${S} − ${a*b}`,`${S-a*b}`],H,S-a*b,P1);
  if(k===2)return go([`${a*b} ÷ ${a} + ${e}`,`${b} + ${e}`,`${b+e}`],H,b+e,P2);
  if(k===3)return go([`(${a} + ${b}) × ${c}`,`${a+b} × ${c}`,`${(a+b)*c}`],'Que calcule-t-on en premier quand il y a des parenthèses ?',(a+b)*c,'On effectue d’abord le calcul entre parenthèses.');
  if(k===4)return go([`${a*(b+c)} ÷ (${b} + ${c})`,`${a*(b+c)} ÷ ${b+c}`,`${a}`],'Que calcule-t-on en premier quand il y a des parenthèses ?',a,'On effectue d’abord le calcul entre parenthèses.');
  const T=a+b+r.int(1,15);return go([`${T} − ${a} − ${b}`,`${T-a} − ${b}`,`${T-a-b}`],'Il n’y a que des soustractions. Dans quel sens calcule-t-on ?',T-a-b,'Il n’y a que des soustractions : on calcule de gauche à droite.');
 }
 if(d===1){const k=r.int(0,3);
  if(k===0){const T=r.int(1,Math.min(20,a*b));return go([`${e} + ${a} × ${b} − ${T}`,`${e} + ${a*b} − ${T}`,`${e+a*b} − ${T}`,`${e+a*b-T}`],H,e+a*b-T,'La multiplication est prioritaire, puis on calcule de gauche à droite.');}
  if(k===1){const T=a*b+r.int(1,20);return go([`${T} − ${a} × ${b} + ${e}`,`${T} − ${a*b} + ${e}`,`${T-a*b} + ${e}`,`${T-a*b+e}`],H,T-a*b+e,'La multiplication est prioritaire, puis on calcule de gauche à droite.');}
  if(k===2){if(a*b<c*e)[a,b,c,e]=[c,e,a,b];if(a*b===c*e)a++;return go([`${a} × ${b} − ${c} × ${e}`,`${a*b} − ${c*e}`,`${a*b-c*e}`],H,a*b-c*e,'Les deux multiplications sont prioritaires.');}
  return go([`${a*b} ÷ ${a} + ${c} × ${e}`,`${b} + ${c*e}`,`${b+c*e}`],H,b+c*e,'La division et la multiplication sont prioritaires.');
 }
 const mots='On commence par les parenthèses les plus intérieures, puis on calcule entre les crochets.',ind='Commence par les parenthèses les plus intérieures.';
 if(r.pick([true,false])){const T=c+e+r.int(1,9);return go([`${a} × [${T} − (${c} + ${e})]`,`${a} × [${T} − ${c+e}]`,`${a} × ${T-c-e}`,`${a*(T-c-e)}`],ind,a*(T-c-e),mots);}
 const g=c+r.int(1,6),m=a*(g-c),T=r.pick([50,100]);
 return go([`${T} − [${a} × (${g} − ${c}) + ${e}]`,`${T} − [${a} × ${g-c} + ${e}]`,`${T} − [${m} + ${e}]`,`${T} − ${m+e}`,cl(T-m-e)],ind,T-m-e,mots);});
add('division-decimale',1,'Diviser par un nombre décimal',(r,d)=>{
 // 6,4 ÷ 0,8 ; 1,44 ÷ 0,12 ou 4 ÷ 0,5 ; 4,2 ÷ 0,5
 let b,p,a,res;
 if(d===0){b=r.int(2,9);p=10;res=q(r.int(2,12));a=b*res.n;}
 else if(d===1){if(r.pick([true,false])){b=r.pick([11,12,15,25,6,8]);p=100;res=q(r.int(3,12));a=b*res.n;}else{b=r.pick([2,4,5,8]);p=10;a=10*r.int(1,8)*(b===8?4:b===4?2:1);res=q(a,b);}}
 else{b=r.pick([2,4,5]);p=10;a=r.int(11,99);if(a%b===0)a++;res=q(a,b);}
 const t=fmt(a,p)+' ÷ '+fmt(b,p);
 return ex('Calcule ce quotient.','Multiplie les deux nombres par un même nombre pour que le diviseur devienne un nombre entier.',[
 'Un quotient ne change pas si on multiplie le dividende et le diviseur par le même nombre non nul. On les multiplie par '+p+'.',M(t+' = '+a+' ÷ '+b)+'.',M(t+' = '+D(res))+'.'],N(res),{},t);});

// 2. Nombres relatifs (1)
add('lire-abscisse',2,'Lire l’abscisse d’un point sur une droite graduée',(r,d)=>{
 const pas=d===0?1:d===1?r.pick([2,0.5]):r.pick([0.1,0.5,5]),k=nz(r,d===0?6:7),t=pas<1?10:1,u=Math.round(pas*t),n=Math.abs(k),cote=k<0?'gauche':'droite';
 return ex('Quelle est l’abscisse du point A sur cette droite graduée ?','Que représente une graduation ? A est-il à gauche ou à droite de 0 ?',[
 'Une graduation représente '+M(fmt(u,t))+' '+(pas>=2?'unités':'unité')+'.','A est à '+cote+' de 0, à '+n+' '+pl(n,'graduation')+' de 0.',...(u===t?[]:[M(n+' × '+fmt(u,t)+' = '+fmt(n*u,t))+'.']),
 'Son abscisse est '+M(fmt(k*u,t))+' : on écrit '+M('A('+fmt(k*u,t)+')')+'.'],N(q(k*u,t),'Abscisse de A'),{k,u,t});});
add('oppose-distance',2,'Trouver l’opposé et la distance à zéro',(r,d)=>{
 const t=d===0?1:10,n=d===2&&r.int(0,14)===0?0:d===0?nz(r,20):nz(r,d===1?99:200),m=d===2&&r.pick([true,false])&&n;
 if(m)return ex('Sur une droite graduée, A a pour abscisse '+M(fmt(n,t))+' et B a pour abscisse l’opposé de '+M(fmt(n,t))+'. Quelle est la distance AB, en unités ?','À quelle distance de 0 se trouve chacun des deux points ?',[
 'L’opposé de '+M(fmt(n,t))+' est '+M(fmt(-n,t))+'.','A et B sont tous les deux à '+M(fmt(Math.abs(n),t))+' '+pl(Math.abs(n)/t>=2?2:1,'unité')+' de 0, de part et d’autre de 0. On additionne les deux distances.',M('AB = '+fmt(Math.abs(n),t)+' + '+fmt(Math.abs(n),t)+' = '+fmt(2*Math.abs(n),t))+'.'],N(q(2*Math.abs(n),t),'Distance AB'));
 return ex('Donne l’opposé et la distance à zéro de '+M(fmt(n,t))+'.','Deux nombres opposés ont la même distance à zéro et des signes contraires.',[
 n?'On change le signe : l’opposé de '+M(fmt(n,t))+' est '+M(fmt(-n,t))+'.':'L’opposé de 0 est 0.',n?'La distance à zéro est le nombre écrit sans son signe : '+M(fmt(Math.abs(n),t))+'.':'La distance à zéro de 0 est 0.'],P(N(q(-n,t),'Opposé'),N(q(Math.abs(n),t),'Distance à zéro')));});
add('comparer-relatifs',2,'Comparer des nombres relatifs',(r,d)=>{
 const t=d===0?1:d===1?10:100,m=d===0?12:d===1?60:400;let a=nz(r,m),b=r.pick([-1,1,-1])*r.int(0,m);
 if(d===2&&r.pick([true,false])){const k=r.int(1,9);a=-10*k;b=-k;if(r.pick([true,false]))[a,b]=[b,a];} // −0,7 et −0,07
 if(a===b)b=-a;b=b||0;
 const z=a<b?'<':'>',A=fmt(a,t),B=fmt(b,t);
 return ex('Quel symbole faut-il placer entre ces deux nombres ?','Sur une droite graduée, le plus petit nombre est le plus à gauche.',[
 a<0&&b<0?'Les deux nombres sont négatifs : le plus petit est celui qui a la plus grande distance à zéro.':a>0&&b>0?'Les deux nombres sont positifs : le plus grand est celui qui a la plus grande distance à zéro.':b===0?'On compare avec 0 : un nombre négatif est à gauche de 0, un nombre positif est à droite de 0.':'Un nombre négatif est plus petit qu’un nombre positif.',
 ...(a<0&&b<0?['Leurs distances à zéro : '+M(fmt(-a,t)+(a<b?' > ':' < ')+fmt(-b,t))+'.']:[]),'Donc '+M(A+' '+z+' '+B)+'.'],C(z,['<','>']),{},A+' … '+B);});
add('encadrer-relatif',2,'Encadrer un nombre relatif par deux entiers qui se suivent',(r,d)=>{
 const t=d===2?100:10,s=d===0?r.pick([-1,1,-1]):-1,e=r.int(0,d===0?5:12),n=s*(e*t+r.int(1,t-1)),lo=Math.floor(n/t);
 return ex('Encadre '+M(fmt(n,t))+' par deux nombres entiers qui se suivent.','Place le nombre sur une droite graduée : entre quels entiers se trouve-t-il ?',[
 n<0?'Le nombre est négatif : il est à gauche de 0.':'Le nombre est positif : il est à droite de 0.','Sur la droite graduée, il est situé entre '+M(cl(lo))+' et '+M(cl(lo+1))+'.',M(cl(lo)+' < '+fmt(n,t)+' < '+cl(lo+1))+'.'],P(N(lo,'Entier le plus petit'),N(lo+1,'Entier le plus grand')));});

// 3. Repérage dans le plan
add('lire-coordonnees',3,'Lire les coordonnées d’un point',(r,d)=>{
 const t=d===2?2:1;let x=nz(r,4),y=nz(r,4);if(d===1&&r.int(0,2)===0){if(r.pick([true,false]))x=0;else y=0;}if(d===2&&x%2===0&&y%2===0)x=x>0?x-1:x+1;
 const X=fmt(x,t),Y=fmt(y,t),u=n=>M(fmt(Math.abs(n),t))+' '+pl(Math.abs(n)/t>=2?2:1,'unité');
 return ex('Lis les coordonnées du point A.','L’abscisse se lit sur l’axe horizontal, l’ordonnée sur l’axe vertical.',[
 ...(t===2?['Chaque unité est partagée en 2 : une graduation représente 0,5.']:[]),
 x?'A est à '+u(x)+' vers la '+(x>0?'droite':'gauche')+' : son abscisse est '+M(X)+'.':'A est sur l’axe des ordonnées : son abscisse est 0.',
 y?'A est à '+u(y)+' vers le '+(y>0?'haut':'bas')+' : son ordonnée est '+M(Y)+'.':'A est sur l’axe des abscisses : son ordonnée est 0.','On écrit '+M('A'+pt(x,y,t))+'.'],P(N(q(x,t),'Abscisse'),N(q(y,t),'Ordonnée')),{x,y,t});});
add('axes',3,'Reconnaître un point situé sur un axe',(r,d)=>{
 const t=d===2?10:1,a=nz(r,d===2?60:9),b=nz(r,d===2?60:9),k=r.int(0,d===0?1:2),[x,y]=k===0?[a,0]:k===1?[0,a]:[a,b],o=['Sur l’axe des abscisses','Sur l’axe des ordonnées','Sur aucun des deux axes'];
 return ex('Dans un repère, où se trouve le point '+M('A'+pt(x,y,t))+' ?','Regarde si l’une des deux coordonnées est égale à 0.',['L’abscisse de A est '+M(fmt(x,t))+' et son ordonnée est '+M(fmt(y,t))+'.',['L’ordonnée est égale à 0 : A est sur l’axe des abscisses.','L’abscisse est égale à 0 : A est sur l’axe des ordonnées.','Aucune des deux coordonnées n’est égale à 0 : A n’est sur aucun des deux axes.'][k]],C(o[k],o),{});});
add('sommet-rectangle',3,'Trouver le quatrième sommet d’un rectangle',(r,d)=>{
 const x=r.int(-5,1),y=r.int(-4,0),w=r.int(2,5),h=r.int(1,4),S={A:[x,y],B:[x+w,y],C:[x+w,y+h],D:[x,y+h]},m=d===0?'D':r.pick(['A','B','C','D']);
 const V={A:['D','B'],B:['C','A'],C:['B','D'],D:['A','C']}[m],vus=Object.keys(S).filter(n=>n!==m),[X,Y]=S[m];
 return ex('Dans un repère, '+et(vus.map(n=>M(n+pt(...S[n]))))+' sont trois sommets du rectangle ABCD, dont les côtés sont parallèles aux axes. Donne les coordonnées du point '+m+'.','Quel sommet a la même abscisse que '+m+' ? Quel sommet a la même ordonnée ?',[
 'Le côté ['+[m,V[0]].sort().join('')+'] est vertical : '+m+' a la même abscisse que '+V[0]+', soit '+M(cl(X))+'.','Le côté ['+[m,V[1]].sort().join('')+'] est horizontal : '+m+' a la même ordonnée que '+V[1]+', soit '+M(cl(Y))+'.','On écrit '+M(m+pt(X,Y))+'.'],P(N(X,'Abscisse de '+m),N(Y,'Ordonnée de '+m)),{pts:vus.map(n=>[n,...S[n]])});});

// 4. Triangles (1)
add('angles-triangle',4,'Calculer la mesure d’un angle d’un triangle',(r,d)=>{
 if(d===2){const k=r.pick([2,3]),c=r.int(k===2?20:15,k===2?50:38),a=180-(k+1)*c;
  return ex('Dans le triangle ABC, l’angle en A mesure '+M(a+'°')+'. L’angle en B est le '+(k===2?'double':'triple')+' de l’angle en C. Calcule les mesures des angles en B et en C.','Combien de fois l’angle en C faut-il pour faire les angles en B et en C réunis ?',[
  SOMME,'Les angles en B et en C mesurent ensemble '+M('180° − '+a+'° = '+(180-a)+'°')+'.','L’angle en B vaut '+k+' fois l’angle en C : ensemble, ils valent '+(k+1)+' fois l’angle en C.',M((180-a)+'° ÷ '+(k+1)+' = '+c+'°')+' : c’est la mesure de l’angle en C.',M(k+' × '+c+'° = '+k*c+'°')+' : c’est la mesure de l’angle en B.','Vérification : '+M(a+'° + '+k*c+'° + '+c+'° = 180°')+'.'],P(N(k*c,'Angle en B, en degrés'),N(c,'Angle en C, en degrés')));}
 const droit=d===1&&r.pick([true,false]),a=droit?90:r.int(20,d?120:80),b=r.int(15,Math.min(90,155-a)),c=180-a-b;
 return ex(droit?'Le triangle ABC est rectangle en A. L’angle en B mesure '+M(b+'°')+'. Calcule la mesure de l’angle en C.':'Dans le triangle ABC, l’angle en A mesure '+M(a+'°')+' et l’angle en B mesure '+M(b+'°')+'. Calcule la mesure de l’angle en C.',SOMME,[
 ...(droit?['Le triangle est rectangle en A : l’angle en A mesure 90°.']:[]),SOMME,M(a+'° + '+b+'° = '+(a+b)+'°')+'.',M('180° − '+(a+b)+'° = '+c+'°')+'.','L’angle en C mesure '+M(c+'°')+'.'],N(c,'Angle en C, en degrés'),{a,b});});
add('isocele',4,'Calculer la mesure d’un angle d’un triangle isocèle',(r,d)=>{
 const b=r.int(20,80),a=180-2*b,base=d===0||(d===2&&r.pick([true,false])),toit=d===2&&base,I='Dans un triangle isocèle, les deux angles à la base ont la même mesure.';
 return base?ex(toit?'La charpente d’un toit forme un triangle ABC isocèle en A. Les angles à la base mesurent '+M(b+'°')+'. Calcule la mesure de l’angle au sommet A.':'Le triangle ABC est isocèle en A. L’angle en B mesure '+M(b+'°')+'. Calcule la mesure de l’angle en A.','Que sait-on des deux angles à la base d’un triangle isocèle ?',[
 I+' Les angles en B et en C mesurent chacun '+M(b+'°')+'.',SOMME,M('2 × '+b+'° = '+2*b+'°')+'.',M('180° − '+2*b+'° = '+a+'°')+'.','L’angle en A mesure '+M(a+'°')+'.'],N(a,'Angle en A, en degrés'),{b,iso:'base'})
 :ex('Le triangle ABC est isocèle en A. L’angle en A mesure '+M(a+'°')+'. Calcule la mesure de l’angle en B.','Que sait-on des deux angles à la base d’un triangle isocèle ?',[
 SOMME,'Les angles en B et en C mesurent ensemble '+M('180° − '+a+'° = '+2*b+'°')+'.',I,M(2*b+'° ÷ 2 = '+b+'°')+'.','L’angle en B mesure '+M(b+'°')+'.'],N(b,'Angle en B, en degrés'),{b,iso:'sommet'});});

// 5. Nombres relatifs (2)
const sommeRel=(a,b,t)=>{const A=Math.abs(a),B=Math.abs(b),s=a+b,f=n=>fmt(n,t),l=rel(a,t)+' + '+rel(b,t);
 if(s===0)return ['Les deux nombres sont opposés : leur somme est égale à 0.',M(l+' = 0')+'.'];
 return a*b>0?['Les deux nombres sont de même signe : on additionne leurs distances à zéro et on garde leur signe.',M(f(A)+' + '+f(B)+' = '+f(A+B))+'.',M(l+' = '+f(s))+'.']
 :['Les deux nombres sont de signes contraires : on soustrait les distances à zéro et on prend le signe de celui qui a la plus grande distance à zéro.',M(f(Math.max(A,B))+' − '+f(Math.min(A,B))+' = '+f(Math.abs(s)))+' et '+M(rel(A>B?a:b,t))+' a la plus grande distance à zéro.',M(l+' = '+f(s))+'.'];};
add('somme-relatifs',5,'Additionner deux nombres relatifs',(r,d)=>{
 const t=d===2?10:1,m=d===0?10:d===1?20:75,a=nz(r,m),b=d===0||r.int(0,2)?nz(r,m):-a;
 return ex('Calcule cette somme.','Les deux nombres sont-ils de même signe ou de signes contraires ?',sommeRel(a,b,t),N(q(a+b,t)),{},rel(a,t)+' + '+rel(b,t));});
add('difference-relatifs',5,'Soustraire un nombre relatif',(r,d)=>{
 const t=d===2?10:1,m=d===0?10:d===1?20:75,a=nz(r,m),b=nz(r,m),l=rel(a,t)+' − '+rel(b,t);
 return ex('Transforme en addition, puis calcule.','Soustraire un nombre, c’est ajouter son opposé.',['L’opposé de '+M(rel(b,t))+' est '+M(rel(-b,t))+'. Soustraire un nombre, c’est ajouter son opposé.',M(l+' = '+rel(a,t)+' + '+rel(-b,t))+'.',...sommeRel(a,-b,t)],N(q(a-b,t)),{},l);});
add('suite-relatifs',5,'Calculer une suite d’additions et de soustractions',(r,d)=>{
 const n=3+d,t=d===2&&r.pick([true,false])?2:1;let v;do v=Array.from({length:n},()=>nz(r,t===2?9:10));while(v.filter(x=>x>0).length<1||v.filter(x=>x<0).length<1);
 const pos=v.filter(x=>x>0),neg=v.filter(x=>x<0).map(x=>-x),s=l=>l.reduce((x,y)=>x+y,0),f=x=>fmt(x,t),A=s(pos),B=s(neg),expr=f(v[0])+v.slice(1).map(x=>suite(x,t)).join(''),groupe=l=>l.length>1?'('+l.map(f).join(' + ')+')':f(l[0]);
 return ex('Calcule en regroupant les termes positifs et les termes négatifs.','Additionne d’abord tous les termes positifs, puis tous les termes négatifs.',[
 (pos.length>1?'Les termes positifs sont ':'Le terme positif est ')+et(pos.map(x=>M(f(x))))+'. '+(neg.length>1?'Les termes négatifs sont ':'Le terme négatif est ')+et(neg.map(x=>M(f(-x))))+'.',
 'On regroupe : '+M(groupe(pos)+' − '+groupe(neg))+'.',...(pos.length>1?[M(pos.map(f).join(' + ')+' = '+f(A))+'.']:[]),...(neg.length>1?[M(neg.map(f).join(' + ')+' = '+f(B))+'.']:[]),M(f(A)+' − '+f(B)+' = '+f(A-B))+'.'],N(q(A-B,t)),{},expr);});
add('temperature',5,'Résoudre un problème avec des nombres relatifs',(r,d)=>{
 if(d===0){const a=nz(r,10),b=r.int(2,12),up=r.pick([true,false]),z=up?a+b:a-b;
  return ex('Il fait '+M(cl(a)+' °C')+'. La température '+(up?'augmente':'baisse')+' de '+M(b+' °C')+'. Quelle est la nouvelle température ?','Sur un thermomètre, monte-t-on ou descend-on ?',[up?'La température augmente : on ajoute '+b+'.':'La température baisse : on soustrait '+b+'.',M(cl(a)+(up?' + ':' − ')+b+' = '+cl(z))+'.','Il fait '+M(cl(z)+' °C')+'.'],N(z,'Température en °C'));}
 if(d===1){const a=-r.int(1,15),b=r.pick([true,false])?r.int(1,20):-r.int(0,14);let [lo,hi]=a<b?[a,b]:[b,a];if(lo===hi)lo--;
  return ex('Le matin, il fait '+M(cl(lo)+' °C')+'. L’après-midi, il fait '+M(cl(hi)+' °C')+'. Quel est l’écart entre ces deux températures ?','Pour calculer un écart, on soustrait la plus petite température de la plus grande.',['La plus grande température est '+M(cl(hi)+' °C')+'. On soustrait la plus petite.',M(cl(hi)+' − ('+cl(lo)+') = '+cl(hi)+' + '+-lo)+'.',M(cl(hi)+' + '+-lo+' = '+(hi-lo))+'.','L’écart est de '+M((hi-lo)+' °C')+'.'],N(hi-lo,'Écart en °C'));}
 const a=-r.int(12,40),b=r.int(3,12),c=r.int(2,b-a-1),z=a-b+c;
 return ex('Un plongeur est à l’altitude '+M(cl(a)+' m')+'. Il descend de '+M(b+' m')+', puis il remonte de '+M(c+' m')+'. À quelle altitude est-il maintenant ?','Descendre, c’est soustraire ; remonter, c’est ajouter.',['Il descend de '+b+' m : '+M(cl(a)+' − '+b+' = '+cl(a-b))+'.','Il remonte de '+c+' m : '+M(cl(a-b)+' + '+c+' = '+cl(z))+'.','Il est à l’altitude '+M(cl(z)+' m')+'.'],N(z,'Altitude en m'));});

// 6. Multiples et diviseurs
add('divisibilite',6,'Utiliser un critère de divisibilité',(r,d)=>{
 const b=r.pick(d===0?[2,5,10]:d===1?[3,9]:[3,4,9]),oui=r.pick([true,false]),max=d===2?9999:d===1?999:1500;let n=r.int(d===2?1000:100,max);n-=n%b;if(n<100)n+=b*100;if(!oui)n+=r.int(1,b-1);
 const S=String(n),u=n%10,som=[...S].reduce((x,y)=>x+Number(y),0),fin='Donc '+n+(oui?' est divisible par ':' n’est pas divisible par ')+b+'.';
 const steps=b===2?['Un nombre entier est divisible par 2 si son chiffre des unités est 0, 2, 4, 6 ou 8. Sinon, il ne l’est pas.','Le chiffre des unités de '+n+' est '+u+'.']:b===5?['Un nombre entier est divisible par 5 si son chiffre des unités est 0 ou 5. Sinon, il ne l’est pas.','Le chiffre des unités de '+n+' est '+u+'.']:b===10?['Un nombre entier est divisible par 10 si son chiffre des unités est 0. Sinon, il ne l’est pas.','Le chiffre des unités de '+n+' est '+u+'.']
 :b===4?['Un nombre entier est divisible par 4 si le nombre formé par ses deux derniers chiffres est divisible par 4. Sinon, il ne l’est pas.','Les deux derniers chiffres forment le nombre '+n%100+' : '+M(n%100+' = 4 × '+Math.floor(n%100/4)+(oui?'':' + '+n%4))+'.']
 :['Un nombre entier est divisible par '+b+' si la somme de ses chiffres est divisible par '+b+'. Sinon, il ne l’est pas.','Somme des chiffres : '+M([...S].join(' + ')+' = '+som)+'.',som+(oui?' est divisible par ':' n’est pas divisible par ')+b+'.'];
 return ex('Le nombre '+n+' est-il divisible par '+b+' ?',b===3||b===9?'Calcule la somme des chiffres.':b===4?'Regarde le nombre formé par les deux derniers chiffres.':'Regarde le chiffre des unités.',[...steps,fin],C(oui?'Oui':'Non',['Oui','Non']));});
add('diviseur',6,'Savoir si un nombre est un diviseur d’un autre',(r,d)=>{
 const b=d===0?r.int(3,9):d===1?r.int(6,15):r.int(11,25),c=r.int(d===0?4:6,d===0?12:15+5*d),rem=r.pick([0,r.int(1,b-1)]),a=b*c+rem;
 return ex('Le nombre '+b+' est-il un diviseur de '+a+' ?','Effectue la division euclidienne de '+a+' par '+b+'.',['On effectue la division euclidienne de '+a+' par '+b+'.',M(a+' = '+b+' × '+c+(rem?' + '+rem:''))+'.',rem?'Le reste est '+rem+' : il n’est pas nul. Donc '+b+' n’est pas un diviseur de '+a+'.':'Le reste est nul. Donc '+b+' est un diviseur de '+a+'.'],C(rem?'Non':'Oui',['Oui','Non']));});
add('multiple-commun',6,'Résoudre un problème avec des multiples communs',(r,d)=>{
 const L=d===0?[[2,3],[4,6],[6,8],[5,10],[3,4],[4,5],[6,9],[5,6],[3,5],[8,12]]:d===1?[[6,15],[10,15],[12,18],[8,12],[9,12],[10,12],[8,10],[15,20],[12,20],[9,15]]:[[12,15],[15,18],[16,24],[14,21],[18,24],[20,25],[18,30],[15,25],[20,30],[24,36]];
 const [a,b]=r.pick(L),k=ppcm(a,b),bus=r.pick([['Deux bus','un bus de la ligne 1 part','un bus de la ligne 2'],['Deux navettes','une navette A part','une navette B']]),mul=(x)=>Array.from({length:k/x},(_,i)=>x*(i+1));
 return ex(bus[0]+' partent ensemble à '+M(r.int(6,17)+' h')+'. Ensuite, '+bus[1]+' toutes les '+a+' minutes et '+bus[2]+' toutes les '+b+' minutes. Dans combien de minutes aura lieu le prochain départ commun ?','Écris les premiers multiples de '+a+' et de '+b+'. Quel est le premier multiple commun ?',[
 'Les départs ont lieu après un nombre de minutes multiple de '+a+' pour l’un, et multiple de '+b+' pour l’autre.','Premiers multiples non nuls de '+a+' : '+mul(a).join(' ; ')+'.','Premiers multiples non nuls de '+b+' : '+mul(b).join(' ; ')+'.','Le premier multiple commun est '+k+'. Le prochain départ commun a lieu dans '+M(k+' min')+'.'],N(k,'Durée en minutes'));});

// 7. Symétrie centrale
add('symetrique-longueur',7,'Utiliser le milieu du segment [MM′]',(r,d)=>{
 const t=d===0?1:10,n=d===0?r.int(2,20):r.int(11,95),inv=d===2,a=fmt(n,t),b=fmt(2*n,t);
 return inv?ex('M′ est le symétrique de M par rapport à O. '+M('MM′ = '+b+' cm')+'. Calcule OM.','Où se trouve le point O sur le segment [MM′] ?',['M′ est le symétrique de M par rapport à O, donc O est le milieu de [MM′].',M('OM = MM′ ÷ 2')+'.',M('OM = '+b+' ÷ 2 = '+a+' cm')+'.'],N(q(n,t),'OM en cm'))
 :ex('M′ est le symétrique de M par rapport à O. '+M('OM = '+a+' cm')+'. Calcule OM′ et MM′.','Où se trouve le point O sur le segment [MM′] ?',['M′ est le symétrique de M par rapport à O, donc O est le milieu de [MM′].','O est à la même distance de M et de M′ : '+M('OM′ = '+a+' cm')+'.','MM′ est le double de OM : '+M('MM′ = 2 × '+a+' = '+b+' cm')+'.'],P(N(q(n,t),'OM′ en cm'),N(q(2*n,t),'MM′ en cm')));});
add('conservation-symetrie',7,'Utiliser les propriétés de la symétrie centrale',(r,d)=>{
 const K='Une symétrie centrale conserve les longueurs et les angles.',DEB='Le triangle A′B′C′ est le symétrique du triangle ABC par rapport à O. ';
 const angles=d===2||(d===0&&r.pick([true,false]));
 if(angles){const a=r.int(30,85),b=r.int(30,140-a),c=180-a-b;
  return ex(DEB+'L’angle en A mesure '+M(a+'°')+' et l’angle en B mesure '+M(b+'°')+'. Calcule la mesure de l’angle en C′.','Que deviennent les angles par une symétrie centrale ? Que sait-on des angles d’un triangle ?',[K+' L’angle en A′ mesure donc '+M(a+'°')+' et l’angle en B′ mesure '+M(b+'°')+'.',SOMME,M(a+'° + '+b+'° = '+(a+b)+'°')+'.',M('180° − '+(a+b)+'° = '+c+'°')+'.','L’angle en C′ mesure '+M(c+'°')+'.'],N(c,'Angle en C′, en degrés'),{sym:true});}
 const t=d===1?10:1,a=r.int(5*t,9*t),b=r.int(4*t,8*t),c=r.int(Math.abs(a-b)+t,a+b-t),f=n=>fmt(n,t);
 return ex(DEB+M('AB = '+f(a)+' cm')+', '+M('BC = '+f(b)+' cm')+' et '+M('AC = '+f(c)+' cm')+'. Calcule le périmètre du triangle A′B′C′.','Que deviennent les longueurs par une symétrie centrale ?',[K,M('A′B′ = '+f(a)+' cm')+', '+M('B′C′ = '+f(b)+' cm')+' et '+M('A′C′ = '+f(c)+' cm')+'.',M('P = '+f(a)+' + '+f(b)+' + '+f(c)+' = '+f(a+b+c)+' cm')+'.','Le périmètre du triangle A′B′C′ est '+M(f(a+b+c)+' cm')+'.'],N(q(a+b+c,t),'Périmètre en cm'),{sym:true});});
add('coordonnees-symetrique',7,'Trouver les coordonnées d’un symétrique',(r,d)=>{
 if(d<2){let x=nz(r,d?6:5),y=nz(r,d?6:5);if(d&&r.int(0,3)===0){if(r.pick([true,false]))x=0;else y=0;}
  const f=n=>cl(n);return ex('Dans un repère d’origine O, on donne '+M('A'+pt(x,y))+'. A′ est le symétrique de A par rapport à O. Donne les coordonnées de A′.','Pour aller de A à O, compte les carreaux. Refais le même chemin à partir de O.',['O est l’origine du repère et le milieu de [AA′] : A′ est à la même distance de O que A, de l’autre côté.','Les coordonnées de A′ sont les opposés des coordonnées de A : '+(x?'l’opposé de '+M(f(x))+' est '+M(f(-x)):'l’opposé de 0 est 0')+' et '+(y?'l’opposé de '+M(f(y))+' est '+M(f(-y)):'l’opposé de 0 est 0')+'.','On écrit '+M('A′'+pt(-x,-y))+'.'],P(N(-x,'Abscisse de A′'),N(-y,'Ordonnée de A′')),{pts:[['A',x,y],['O',0,0]]});}
 const x=r.int(-4,4),y=r.int(-3,3),u=nz(r,3),v=nz(r,3),a=x+u,b=y+v,pas=(n,p,m)=>M(String(Math.abs(n)))+' '+pl(Math.abs(n),'carreau').replace('carreaus','carreaux')+' vers '+(n>0?p:m);
 return ex('Dans un repère, on donne '+M('A'+pt(x,y))+' et '+M('I'+pt(a,b))+'. A′ est le symétrique de A par rapport à I. Donne les coordonnées de A′.','Pour aller de A à I, compte les carreaux. Refais le même chemin à partir de I.',['Pour aller de A à I, on se déplace de '+pas(u,'la droite','la gauche')+' et de '+pas(v,'le haut','le bas')+'.','On refait le même déplacement à partir de I.','Abscisse de A′ : '+M(cl(a)+suite(u)+' = '+cl(a+u))+'.','Ordonnée de A′ : '+M(cl(b)+suite(v)+' = '+cl(b+v))+'.','On écrit '+M('A′'+pt(a+u,b+v))+'.'],P(N(a+u,'Abscisse de A′'),N(b+v,'Ordonnée de A′')),{pts:[['A',x,y],['I',a,b]]});});

// 8. Fractions
const DEN=[2,3,4,5,6,8,10,12];
const couple=(r,d)=>{if(d===0){const b=r.pick([2,3,4,5,6]),k=r.int(2,b>4?3:5);return r.pick([true,false])?[b,b*k]:[b*k,b];}
 let b,e;do{b=r.pick(d===1?[2,3,4,5,6,8]:DEN);e=autre(r,b,d===1?[2,3,4,5,6,8]:DEN);}while(b%e===0||e%b===0||ppcm(b,e)>60);return [b,e];};
const memeDen=(a,b,m)=>b===m?[]:[M(a+'/'+b+' = '+a*(m/b)+'/'+m)+'.'];
const commun=(b,e)=>{const m=ppcm(b,e);return m===b||m===e?m+' est un multiple de '+Math.min(b,e)+'. On écrit les fractions avec le dénominateur '+m+'.':m+' est un multiple de '+b+' et de '+e+'. On écrit les fractions avec le dénominateur '+m+'.';};
add('egalite-fractions',8,'Écrire une fraction égale',(r,d)=>{
 const b=r.int(3,d?12:9);let a=r.int(1,b-1);while(gcd(a,b)>1)a=r.int(1,b-1);const k=r.int(2,d===2?12:9),simple=d===0?r.pick([true,false]):true,A=a*k,B=b*k;
 return simple?ex('Écris la fraction '+M(A+'/'+B)+' avec le dénominateur '+b+'. Quel est son numérateur ?','Par quel nombre a-t-on divisé '+B+' pour obtenir '+b+' ?',['On cherche par quel nombre on a divisé le dénominateur : '+M(B+' ÷ '+b+' = '+k)+'.','On divise aussi le numérateur par '+k+' : '+M(A+' ÷ '+k+' = '+a)+'.',M(A+'/'+B+' = '+a+'/'+b)+'.'],N(a,'Numérateur'))
 :ex('Écris la fraction '+M(a+'/'+b)+' avec le dénominateur '+B+'. Quel est son numérateur ?','Par quel nombre a-t-on multiplié '+b+' pour obtenir '+B+' ?',['On cherche par quel nombre on a multiplié le dénominateur : '+M(b+' × '+k+' = '+B)+'.','On multiplie aussi le numérateur par '+k+' : '+M(a+' × '+k+' = '+A)+'.',M(a+'/'+b+' = '+A+'/'+B)+'.'],N(A,'Numérateur'));});
add('comparer-fractions',8,'Comparer deux fractions',(r,d)=>{
 const [b,e]=couple(r,d),m=ppcm(b,e),a=r.pick([r.int(1,b-1),r.int(1,b-1),b+1]),pres=Math.round(a*e/b),c=Math.max(1,pres+r.pick([-1,0,0,1])),x=a*m/b,y=c*m/e,z=x<y?'<':x>y?'>':'=';
 return ex('Quel symbole faut-il placer entre ces deux fractions ?','Écris les deux fractions avec le même dénominateur, puis compare les numérateurs.',[commun(b,e),...memeDen(a,b,m),...memeDen(c,e,m),'On compare les numérateurs : '+M(x+' '+z+' '+y)+'.','Donc '+M(a+'/'+b+' '+z+' '+c+'/'+e)+'.'],C(z,['<','=','>']),{},a+'/'+b+' … '+c+'/'+e);});
add('somme-fractions',8,'Additionner et soustraire des fractions',(r,d)=>{
 if(d===2&&r.int(0,2)===0){const n=r.int(1,3),b=r.int(3,9),a=r.int(1,b-1),plus=r.pick([true,false]),s=plus?n*b+a:n*b-a,l=n+(plus?' + ':' − ')+a+'/'+b;
  return ex('Calcule.','Écris le nombre entier sous la forme d’une fraction de dénominateur '+b+'.',['On écrit '+n+' avec le dénominateur '+b+' : '+M(n+' = '+n*b+'/'+b)+'.',M(l+' = '+n*b+'/'+b+(plus?' + ':' − ')+a+'/'+b)+'.',M(l+' = '+s+'/'+b)+'.',...simplify(s,b)],N(q(s,b),'Résultat','fraction'),{},l);}
 const [b,e]=couple(r,d),m=ppcm(b,e);let a=r.pick([r.int(1,b-1),b+1]),c=r.int(1,e-1),B=b,E=e;const moins=r.pick([true,false]);if(moins&&a*e<c*b){[a,c]=[c,a];[B,E]=[e,b];}if(moins&&a*E===c*B)a+=a+1===B?2:1;
 const x=a*m/B,y=c*m/E,s=moins?x-y:x+y,o=moins?' − ':' + ',l=a+'/'+B+o+c+'/'+E;
 return ex('Calcule.','Écris les deux fractions avec le même dénominateur.',[commun(B,E),...memeDen(a,B,m),...memeDen(c,E,m),(moins?'On soustrait':'On additionne')+' les numérateurs et on garde le dénominateur : '+M(x+'/'+m+o+y+'/'+m+' = '+s+'/'+m)+'.',...simplify(s,m)],N(q(s,m),'Résultat','fraction'),{},l);});

// 9. Proportionnalité
add('prix-unitaire',9,'Calculer une quatrième proportionnelle',(r,d)=>{
 const a=r.int(3,d?8:6);let b=r.int(2,12);if(b===a)b++;
 if(d===2){const u=r.pick([25,50,75,60,80,120]),inv=r.pick([true,false]);return inv?ex('Pour '+a+' personnes, une recette demande '+M(a*u+' g')+' de pâtes. Pour combien de personnes a-t-on besoin de '+M(b*u+' g')+' de pâtes ?','Calcule d’abord la masse de pâtes pour une personne.',['La masse de pâtes est proportionnelle au nombre de personnes.','Pour 1 personne : '+M(a*u+' ÷ '+a+' = '+u+' g')+'.','On cherche combien de fois '+u+' g il y a dans '+b*u+' g : '+M(b*u+' ÷ '+u+' = '+b)+'.','C’est pour '+b+' personnes.'],N(b,'Nombre de personnes'))
  :ex('Une recette pour '+a+' personnes demande '+M(a*u+' g')+' de pâtes. Quelle masse de pâtes faut-il pour '+b+' personnes ?','Calcule d’abord la masse de pâtes pour une personne.',['La masse de pâtes est proportionnelle au nombre de personnes.','Pour 1 personne : '+M(a*u+' ÷ '+a+' = '+u+' g')+'.','Pour '+b+' personnes : '+M(u+' × '+b+' = '+b*u+' g')+'.'],N(b*u,'Masse en g'));}
 const u=d?r.int(5,30)*50+r.pick([0,20,40]):r.int(3,15)*100;
 return ex(a+' places de cinéma au même tarif coûtent '+M(euro(a*u)+' €')+'. Combien coûtent '+b+' places ?','Calcule d’abord le prix d’une place.',['Le prix est proportionnel au nombre de places. On calcule d’abord le prix d’une place.',M(euro(a*u)+' ÷ '+a+' = '+euro(u))+' : une place coûte '+M(euro(u)+' €')+'.',M(euro(u)+' × '+b+' = '+euro(b*u))+' : '+b+' places coûtent '+M(euro(b*u)+' €')+'.'],N(q(b*u,100),'Prix en euros','euro'));});
add('pourcentage',9,'Calculer un pourcentage d’un nombre',(r,d)=>{
 const p=r.pick(d===0?[10,20,50,25]:d===1?[15,30,40,60,5,20]:[8,12,35,45,3,11]),n=d===0?20*r.int(2,20):d===1?20*r.int(2,25):r.pick([25,50,75,100,200,300,500]);
 return ex('Calcule '+M(p+' %')+' de '+n+'.','Prendre '+M(p+' %')+' d’un nombre, c’est multiplier ce nombre par '+M(p+'/100')+'.',['Prendre '+M(p+' %')+' d’un nombre, c’est multiplier ce nombre par '+M(p+'/100')+'.',M(p+'/100 × '+n+' = '+fmt(p,100)+' × '+n)+'.',M(fmt(p,100)+' × '+n+' = '+fmt(p*n,100))+'.'],N(q(p*n,100)));});
add('distance-vitesse',9,'Calculer une distance à vitesse constante',(r,d)=>{
 const v=20*r.int(1,6),h=r.int(d===0?2:1,d===0?6:4),m=d===0?0:d===1?30:r.pick([15,45,30]),part=v*m/60,q4={15:'le quart d’une heure',30:'la moitié d’une heure',45:'les trois quarts d’une heure'}[m],dt=h+' h'+(m?' '+m+' min':''),mot=v<=20?'Un cycliste roule':v<=40?'Un scooter roule':'Une voiture roule';
 return ex(mot+' à la vitesse constante de '+M(v+' km/h')+'. Quelle distance parcourt-on en '+M(dt)+' ?','Quelle distance parcourt-on en 1 heure ?',['À '+M(v+' km/h')+', on parcourt '+M(v+' km')+' en 1 heure. La distance est proportionnelle à la durée.','En '+h+' h : '+M(v+' × '+h+' = '+v*h+' km')+'.',...(m?[M(m+' min')+(m===45?', ce sont ':', c’est ')+q4+' : '+M((m===45?'3 × '+v+' ÷ 4':v+' ÷ '+60/m)+' = '+part+' km')+'.','En '+M(dt)+' : '+M(v*h+' + '+part+' = '+(v*h+part)+' km')+'.']:[])],N(v*h+part,'Distance en km'));});

// 10. Statistiques
add('moyenne',10,'Calculer une moyenne',(r,d)=>{
 const n=3+d,t=d===2?2:1;let v;do v=Array.from({length:n},()=>r.int(d===2?8:4,d===2?40:19));while(d===0&&v.reduce((a,b)=>a+b)%n);
 const s=v.reduce((a,b)=>a+b);
 return ex('Calcule la moyenne de cette série de notes.','Additionne toutes les notes, puis divise par le nombre de notes.',['On additionne les notes : '+(n>4?M(v.map(x=>fmt(x,t)).join(' + '))+'. La somme est '+M(fmt(s,t)):M(v.map(x=>fmt(x,t)).join(' + ')+' = '+fmt(s,t)))+'.','Il y a '+n+' notes. On divise la somme par '+n+' : '+M(fmt(s,t)+' ÷ '+n+' = '+fmt(s,n*t))+'.','La moyenne est '+M(fmt(s,n*t))+'.'],N(q(s,n*t),'Moyenne'),{},v.map(x=>fmt(x,t)).join(' ; '));});
add('valeur-manquante',10,'Trouver la note qui donne une moyenne',(r,d)=>{
 let n,m,o,z;do{n=r.int(2+d,3+d);m=r.int(9,15);o=m+r.pick(d===0?[1,2]:[-1,1,2]);z=o*(n+1)-m*n;}while(z<0||z>20);
 return ex('Après '+n+' contrôles notés sur 20, Sami a '+m+' de moyenne. Quelle note doit-il avoir au contrôle suivant pour avoir '+o+' de moyenne ?','Quelle est la somme des notes quand la moyenne est '+m+' ? Quelle somme faut-il pour avoir '+o+' de moyenne ?',['Somme des '+n+' premières notes : '+M(n+' × '+m+' = '+n*m)+'.','Pour avoir '+o+' de moyenne avec '+(n+1)+' notes, la somme doit être '+M((n+1)+' × '+o+' = '+(n+1)*o)+'.',M((n+1)*o+' − '+n*m+' = '+z)+'.','Il doit avoir '+M(String(z))+' au contrôle suivant.'],N(z,'Note'));});
add('frequence',10,'Calculer une fréquence à partir d’un tableau',(r,d)=>{
 const n=r.pick(d===0?[20,25,50]:d===1?[20,25,50]:[40,80,20,50]),noms=r.pick([['Chat','Chien','Aucun animal'],['Bus','Vélo','À pied'],['Football','Danse','Judo'],['Anglais','Espagnol','Allemand']]);let a=r.int(2,Math.floor(n/2)),b=r.int(2,Math.floor(n/3)),c;
 if(n===40||n===80){a-=a%(n/20);a=a||n/20;if(d===2&&n===40&&r.pick([true,false]))a++;}c=n-a-b;
 const e=[a,b,c],k=d===2&&n<=50&&n!==40?r.int(0,2):0,x=e[k],f=q(100*x,n),fois=100%n===0?100/n:0,tab=noms.map((m,i)=>m+' : '+e[i]).join('\n')+(d===0?'\nTotal : '+n:'');
 return ex('Voici les réponses d’un groupe d’élèves. Quelle est la fréquence de la réponse « '+noms[k]+' », en pourcentage ?',d===0?'Divise l’effectif de cette réponse par l’effectif total.':'Commence par calculer l’effectif total.',[...(d===0?['L’effectif total est '+n+'.']:['On calcule l’effectif total : '+M(e.join(' + ')+' = '+n)+'.']),'La fréquence est le quotient de l’effectif de la réponse par l’effectif total : '+M(x+'/'+n)+'.',
 fois?'On l’écrit avec le dénominateur 100, en multipliant par '+fois+' : '+M(x+'/'+n+' = '+x*fois+'/100')+'.':M(x+'/'+n+' = '+x+' ÷ '+n+' = '+fmt(x,n))+'.','La fréquence est de '+M(D(f)+' %')+'.'],N(f,'Fréquence en %'),{},tab);});

// 11. Carrés, cubes et puissances
const E=p=>p===2?'²':'³';
add('carre-cube',11,'Calculer un carré ou un cube',(r,d)=>{
 const p=d===0?r.pick([2,2,3]):r.pick([2,3]),t=d===2&&p===2?10:1,a=d===0?(p===2?r.int(1,12):r.int(1,5)):d===1?(p===2?r.pick([11,12,13,15,20,30,40]):r.pick([1,2,3,4,5,6,10,20])):p===2?r.pick([1,2,3,4,5,6,7,8,9,11,12]):r.pick([2,3,4,5,6,7,8,9,10,20,30]);
 const A=fmt(a,t),z=a**p,l=A+E(p);
 return ex('Calcule.','Le '+(p===2?'carré':'cube')+' d’un nombre est le produit de '+(p===2?'deux':'trois')+' facteurs égaux à ce nombre.',[M(l+' = '+Array(p).fill(A).join(' × '))+'.',...(p===3&&a>1?[M(A+' × '+A+' = '+a*a)+' et '+M(a*a+' × '+a+' = '+z)+'.']:[]),M(l+' = '+fmt(z,t**p))+'.'],N(q(z,t**p)),{},l);});
add('retrouver-carre',11,'Retrouver un nombre à partir de son carré',(r,d)=>{
 const n=d===0?r.int(2,12):r.int(3,12),c=n*n,I='Quel nombre positif, multiplié par lui-même, donne '+c+' ?';
 if(d===0)return r.pick([true,false])?ex('Quel nombre entier positif a pour carré '+c+' ?',I,['On cherche un nombre positif qui, multiplié par lui-même, donne '+c+'.',M(n+' × '+n+' = '+c)+'.','Ce nombre est '+n+'.'],N(n)):ex('Un carré a une aire de '+M(c+' cm²')+'. Combien mesure son côté ?',I,['L’aire d’un carré est le carré de la longueur de son côté.',M(n+' × '+n+' = '+c)+'.','Le côté mesure '+M(n+' cm')+'.'],N(n,'Côté en cm'));
 const u=r.pick(d===1?['cm','m','dm']:['cm','m']);
 if(d===1)return ex('Un carré a une aire de '+M(c+' '+u+'²')+'. Quel est son périmètre, en '+u+' ?','Calcule d’abord la longueur de son côté.',[M(n+' × '+n+' = '+c)+' : le côté mesure '+M(n+' '+u)+'.','Les 4 côtés d’un carré ont la même longueur.',M('P = 4 × '+n+' = '+4*n+' '+u)+'.'],N(4*n,'Périmètre en '+u));
 return ex('Un carré a un périmètre de '+M(4*n+' '+u)+'. Quelle est son aire, en '+u+'² ?','Calcule d’abord la longueur de son côté.',['Les 4 côtés d’un carré ont la même longueur : '+M(4*n+' ÷ 4 = '+n)+'. Le côté mesure '+M(n+' '+u)+'.','L’aire d’un carré est le carré de la longueur de son côté.',M('A = '+n+'² = '+c+' '+u+'²')+'.'],N(c,'Aire en '+u+'²'));});
add('expression-puissance',11,'Calculer une expression avec un carré ou un cube',(r,d)=>{
 const p=r.pick([2,3]),a=p===2?r.int(2,9):r.int(2,5),b=r.int(2,9),z=a**p,l=a+E(p),PR='Les puissances sont prioritaires.',H='Calcule d’abord la puissance.';
 const go=(L,mots,res,hint=H)=>ex('Calcule.',hint,[mots,...L.map((x,i)=>M((i?'= ':'')+x))],N(res),{},L[0]);
 if(d===0)return r.pick([true,false])?go([`${b} + ${l}`,`${b} + ${z}`,`${b+z}`],PR,b+z):go([`${b} × ${l}`,`${b} × ${z}`,`${b*z}`],PR,b*z);
 if(d===1){if(r.pick([true,false])){const x=r.int(1,5),y=r.int(1,5);return go([`(${x} + ${y})²`,`${x+y}²`,`${(x+y)**2}`],'On calcule d’abord entre les parenthèses, puis le carré.',(x+y)**2,'Que calcule-t-on en premier quand il y a des parenthèses ?');}
  const c=r.int(2,5),e=r.pick([2,3]),Z=c**e;return go([`${l} + ${c}${E(e)}`,`${z} + ${Z}`,`${z+Z}`],PR,z+Z);}
 const c=r.int(2,5),s=r.int(1,20);if(r.pick([true,false]))return go([`${c} × ${l} + ${s}`,`${c} × ${z} + ${s}`,`${c*z} + ${s}`,`${c*z+s}`],PR+' Ensuite, la multiplication est prioritaire sur l’addition.',c*z+s);
 const T=100+r.int(0,10)*10,m=r.int(2,9),k=r.int(1,Math.min(3,Math.floor(T/(m*m))));return go([`${T} − ${k} × ${m}²`,`${T} − ${k} × ${m*m}`,`${T} − ${k*m*m}`,`${T-k*m*m}`],PR+' Ensuite, la multiplication est prioritaire sur la soustraction.',T-k*m*m);});

// 12. Calcul littéral
const co=n=>n===1?'':String(n); // 1x s’écrit x
add('substitution',12,'Calculer la valeur d’une expression littérale',(r,d)=>{
 const x=r.int(2,d?9:8),a=r.int(2,9),b=r.int(1,12);let l,c,s;
 const k=d===0?0:d===1?r.int(1,2):r.int(3,4);
 if(k===0){l=`${a}x + ${b}`;c=[`${a} × ${x} + ${b}`,`${a*x} + ${b}`];s=a*x+b;}
 if(k===1){const T=a*x+r.int(0,15);l=`${T} − ${a}x`;c=[`${T} − ${a} × ${x}`,`${T} − ${a*x}`];s=T-a*x;}
 if(k===2){l=`${a}(x + ${b})`;c=[`${a} × (${x} + ${b})`,`${a} × ${x+b}`];s=a*(x+b);}
 if(k===3){l=`${a}x² + ${b}`;c=[`${a} × ${x}² + ${b}`,`${a} × ${x*x} + ${b}`,`${a*x*x} + ${b}`];s=a*x*x+b;}
 if(k===4){l=`${a}x² + x`;c=[`${a} × ${x}² + ${x}`,`${a} × ${x*x} + ${x}`,`${a*x*x} + ${x}`];s=a*x*x+x;}
 return ex('Calcule '+M(l)+' pour '+M('x = '+x)+'.','Remplace x par '+x+' et remets le signe × là où il est sous-entendu.',['On remplace x par '+x+' et on remet le signe × : '+M(c[0])+'.',...c.slice(1).map((y,i)=>M(c[i]+' = '+y)+'.'),M(c.at(-1)+' = '+s)+'.'],N(s));});
add('tester-egalite',12,'Tester une égalité',(r,d)=>{
 const x=r.int(1,8),c=d===0?0:r.int(1,5),a=c+r.int(1,5),b=r.int(1,12),e=a*x+b-c*x,vrai=r.pick([true,false]),v=vrai?x:x===1?2:x+r.pick([-1,1]),G=a*v+b,Dr=c*v+e,l=`${a===1?'':a}x + ${b}`,s=c?`${co(c)}x + ${e}`:`${e}`;
 return ex('L’égalité '+M(l+' = '+s)+' est-elle vraie pour '+M('x = '+v)+' ?','Calcule séparément chaque membre de l’égalité.',['D’une part : '+M(`${a>1?a+' × '+v+' + '+b+' = ':''}${a*v} + ${b} = ${G}`)+'.',c?'D’autre part : '+M(`${c>1?c+' × '+v+' + '+e+' = ':''}${c*v} + ${e} = ${Dr}`)+'.':'D’autre part, le membre de droite est égal à '+e+'.',vrai?'Les deux membres sont égaux : l’égalité est vraie pour '+M('x = '+v)+'.':'Les deux membres ne sont pas égaux : l’égalité est fausse pour '+M('x = '+v)+'.'],C(vrai?'Vraie':'Fausse',['Vraie','Fausse']));});
add('developper',12,'Développer une expression',(r,d)=>{
 const k=r.int(2,9),a=d===2?r.int(2,6):1,b=r.int(1,9),moins=d>0&&r.pick([true,false]),o=moins?' − ':' + ',l=`${k}(${co(a)}x${o}${b})`;
 return ex('Développe '+M(l)+' sous la forme '+M('… x'+o+'…')+'. Écris les deux nombres qui manquent.','Multiplie chaque terme de la parenthèse par '+k+'.',['On multiplie chaque terme de la parenthèse par '+k+'.',M(`${l} = ${k} × ${co(a)}x${o}${k} × ${b}`)+'.',M(`${l} = ${k*a}x${o}${k*b}`)+'.'],P(N(k*a,'Nombre devant x'),N(k*b,'Deuxième nombre')),{x:7});});
add('reduire',12,'Réduire une expression littérale',(r,d)=>{
 if(d===0){const a=r.int(2,9),b=r.int(1,9),moins=r.pick([true,false])&&a>b+1,z=moins?a-b:a+b,o=moins?' − ':' + ',l=`${a}x${o}${co(b)}x`;
  return ex('Réduis '+M(l)+' sous la forme '+M('… x')+'. Quel est le nombre qui manque ?','Mets x en facteur : combien de fois x y a-t-il en tout ?',['On met x en facteur'+(b===1?', avec '+M('x = 1x'):'')+' : '+M(`${l} = (${a}${o}${b})x`)+'.',M(`${l} = ${z}x`)+'.'],N(z,'Nombre devant x'),{x:7});}
 const a=r.int(2,9),b=r.int(1,12);let c=r.int(1,8),e=r.int(1,9);
 if(d===1){const m1=r.pick([true,false])&&a>c+1,m2=r.pick([true,false])&&b>e,A=m1?a-c:a+c,B=m2?b-e:b+e,o1=m1?' − ':' + ',o2=m2?' − ':' + ',l=`${a}x + ${b}${o1}${co(c)}x${o2}${e}`;
  return ex('Réduis '+M(l)+' sous la forme '+M('… x + …')+'. Écris les deux nombres qui manquent.','Regroupe les termes en x d’un côté, les nombres de l’autre.',['On regroupe les termes en x : '+M(`${a}x${o1}${co(c)}x = ${A}x`)+'.','On regroupe les nombres : '+M(`${b}${o2}${e} = ${B}`)+'.',M(`${l} = ${A}x + ${B}`)+'.'],P(N(A,'Nombre devant x'),N(B,'Deuxième nombre')),{x:7});}
 const l=`${a}(x + ${e}) + ${co(c)}x`;return ex('Développe, puis réduis '+M(l)+' sous la forme '+M('… x + …')+'. Écris les deux nombres qui manquent.','Commence par développer '+M(`${a}(x + ${e})`)+'.',['On développe : '+M(`${a}(x + ${e}) = ${a}x + ${a*e}`)+'.','On regroupe les termes en x : '+M(`${a}x + ${co(c)}x = ${a+c}x`)+'.',M(`${l} = ${a+c}x + ${a*e}`)+'.'],P(N(a+c,'Nombre devant x'),N(a*e,'Deuxième nombre')),{x:7});});

// 13. Angles et parallélisme
// Secteurs autour d'un sommet : 0 en haut à droite, 1 en haut à gauche, 2 en bas à gauche, 3 en bas à droite.
const PAR='Les droites (d₁) et (d₂) sont parallèles. Or, si deux droites parallèles sont coupées par une sécante, alors les angles ',MEME=' ont la même mesure.';
const mesure=r=>{const g=r.int(35,145);return g===90?91:g;};
add('angles-paralleles',13,'Calculer un angle avec des droites parallèles',(r,d)=>{
 const g=mesure(r),s=r.int(0,3),DEB='Les droites (d₁) et (d₂) sont parallèles. Elles sont coupées par la sécante (t). Sur la figure, l’angle marqué en A mesure '+M(g+'°')+'. ';
 if(d===2){ // la parallèle à (AB) passant par C
  const a=r.int(35,75),c=r.int(35,140-a),b=180-a-c,ab=r.pick([true,false]),don=ab?c:b,res=ab?b:c,nd=ab?'∠ACB':'∠ABC',nr=ab?'∠ABC':'∠ACB';
  return ex('ABC est un triangle. La droite (DE) passe par C et elle est parallèle à (AB). On sait que '+M('∠DCA')+' mesure '+M(a+'°')+' et que '+M(nd)+' mesure '+M(don+'°')+'. Calcule la mesure de '+M(nr)+'.','Trouve d’abord la mesure de '+M('∠CAB')+' avec les droites parallèles.',['Les droites (DE) et (AB) sont parallèles et coupées par la sécante (CA). '+M('∠DCA')+' et '+M('∠CAB')+' sont alternes-internes, donc ils ont la même mesure : '+M('∠CAB')+' mesure '+M(a+'°')+'.',SOMME,M(a+'° + '+don+'° = '+(a+don)+'°')+'.',M('180° − '+(a+don)+'° = '+res+'°')+'.',M(nr)+' mesure '+M(res+'°')+'.'],N(res,'Mesure en degrés'),{tri:[a,b,c],ab});}
 const u=(s+r.pick([1,3]))%4,un=d===0,c=M((180-g)+'°');
 if(un)return ex(DEB+'Trouve les mesures des angles ① et ②.','Compare d’abord l’angle ① et l’angle marqué en A : sont-ils correspondants ?',['L’angle ① et l’angle marqué en A sont correspondants.',PAR+'correspondants'+MEME+' Donc l’angle ① mesure '+M(g+'°')+'.','Les angles ① et ② forment un angle plat : ils sont supplémentaires.',M('180° − '+g+'° = '+(180-g)+'°')+'.','L’angle ② mesure '+c+'.'],P(N(g,'Angle ①, en degrés'),N(180-g,'Angle ②, en degrés')),{g,s,u,un});
 return ex(DEB+'Calcule la mesure de l’angle marqué en B.','Quel angle de sommet B est à la même place que l’angle marqué en A ?',['Appelons ① l’angle de sommet B situé à la même place que l’angle marqué en A. Ces deux angles sont correspondants.',PAR+'correspondants'+MEME+' Donc l’angle ① mesure '+M(g+'°')+'.','L’angle ① et l’angle cherché forment un angle plat : ils sont supplémentaires.',M('180° − '+g+'° = '+(180-g)+'°')+'.','L’angle cherché mesure '+c+'.'],N(180-g,'Angle en B, en degrés'),{g,s,u});});
add('droites-paralleles',13,'Savoir si deux droites sont parallèles',(r,d)=>{
 const g=mesure(r),oui=r.pick([true,false]),e=oui?0:r.pick([-1,1])*r.int(d===2?1:2,d===2?3:10),SI='Or, si deux droites coupées par une sécante forment des angles ',alt=r.pick([true,false]),n=alt?'alternes-internes':'correspondants';
 const fin=n=>[oui?SI+n+' de même mesure, alors ces droites sont parallèles.':'Or, si les droites étaient parallèles, ces deux angles auraient la même mesure.',oui?'Donc les deux droites sont parallèles.':'Donc les deux droites ne sont pas parallèles.'];
 if(d===0){const b=g+e;return ex('Deux droites sont coupées par une sécante. Deux angles '+n+' mesurent '+M(g+'°')+' et '+M(b+'°')+'. Les deux droites sont-elles parallèles ?','Compare les mesures des deux angles '+n+'.',['Les deux angles '+n+(oui?' ont la même mesure : '+M(g+'° = '+b+'°'):' n’ont pas la même mesure : '+M(g+'° ≠ '+b+'°'))+'.',...fin(n)],C(oui?'Oui':'Non',['Oui','Non']));}
 const s=r.int(0,3),u=(s+r.pick([1,3]))%4,b=180-g+e,v=180-b;
 return ex('La sécante (t) coupe les droites (d₁) et (d₂). Sur la figure, l’angle marqué en A mesure '+M(g+'°')+' et l’angle marqué en B mesure '+M(b+'°')+'. Les droites (d₁) et (d₂) sont-elles parallèles ?','Calcule la mesure de l’angle de sommet B situé à la même place que l’angle marqué en A.',['Appelons ① l’angle de sommet B situé à la même place que l’angle marqué en A : ces deux angles sont correspondants.','L’angle ① et l’angle marqué en B forment un angle plat : '+M('180° − '+b+'° = '+v+'°')+'. L’angle ① mesure '+M(v+'°')+'.',oui?'L’angle ① et l’angle marqué en A ont la même mesure.':'On compare avec l’angle marqué en A : '+M(v+'° ≠ '+g+'°')+'.',...fin('correspondants')],C(oui?'Oui':'Non',['Oui','Non']),{g,s,u,b});});
add('angles-supplementaires',13,'Calculer avec des angles supplémentaires',(r,d)=>{
 const S='Deux angles supplémentaires ont des mesures dont la somme est égale à 180°.';
 if(d===0){const a=r.int(25,155);return ex(M('∠EOG')+' et '+M('∠GOF')+' sont deux angles adjacents et supplémentaires. '+M('∠GOF')+' mesure '+M(a+'°')+'. Calcule la mesure de '+M('∠EOG')+'.','Combien mesurent ensemble deux angles supplémentaires ?',[S,M('180° − '+a+'° = '+(180-a)+'°')+'.','L’angle '+M('∠EOG')+' mesure '+M((180-a)+'°')+'.'],N(180-a,'Mesure en degrés'),{sup:a});}
 if(d===1){const a=r.int(25,80),b=r.int(25,150-a);return ex('Les points A, O et B sont alignés dans cet ordre. Trois angles adjacents de sommet O partagent l’angle plat '+M('∠AOB')+'. Deux d’entre eux mesurent '+M(a+'°')+' et '+M(b+'°')+'. Calcule la mesure du troisième.','Un angle plat mesure 180°.',['L’angle plat '+M('∠AOB')+' mesure 180°.',M(a+'° + '+b+'° = '+(a+b)+'°')+'.',M('180° − '+(a+b)+'° = '+(180-a-b)+'°')+'.','Le troisième angle mesure '+M((180-a-b)+'°')+'.'],N(180-a-b,'Mesure en degrés'));}
 if(r.pick([true,false,false])){const k=r.pick([2,3,4,5,8,9]),a=180/(k+1);return ex('Deux angles sont supplémentaires. L’un mesure '+k+' fois l’autre. Quelle est la mesure du plus petit ?','Combien de fois le plus petit angle y a-t-il dans 180° ?',[S,'Ensemble, ils valent '+(k+1)+' fois le plus petit angle.',M('180° ÷ '+(k+1)+' = '+a+'°')+'.','Le plus petit angle mesure '+M(a+'°')+', et l’autre '+M(k+' × '+a+'° = '+k*a+'°')+'.'],N(a,'Mesure en degrés'));}
 const e=2*r.int(5,50),a=(180-e)/2;return ex('Deux angles sont supplémentaires. L’un mesure '+M(e+'°')+' de plus que l’autre. Quelle est la mesure du plus petit ?','Si on enlève les '+M(e+'°')+' de plus, les deux angles ont la même mesure.',[S,'On enlève les '+e+'° de plus : '+M('180° − '+e+'° = '+(180-e)+'°')+'.','Il reste le double du plus petit angle : '+M((180-e)+'° ÷ 2 = '+a+'°')+'.','Vérification : '+M(a+'° + '+(a+e)+'° = 180°')+'.'],N(a,'Mesure en degrés'));});

// 14. Parallélogrammes
add('perimetre-parallelogramme',14,'Calculer le périmètre d’un parallélogramme',(r,d)=>{
 const t=d===2?10:1,a=d===2?r.int(41,95):r.int(5,12+3*d),b=d===2?r.int(20,60):r.int(3,10),A=fmt(a,t),B=fmt(b,t),p=fmt(2*(a+b),t);
 if(d===1&&r.pick([true,false]))return ex('Un parallélogramme ABCD a un périmètre de '+M(p+' cm')+'. '+M('AB = '+A+' cm')+'. Calcule BC.','Les côtés opposés ont la même longueur : que vaut '+M('AB + BC')+' ?',['Les côtés opposés d’un parallélogramme ont la même longueur, donc '+M('AB + BC')+' est la moitié du périmètre.',M(p+' ÷ 2 = '+(a+b))+'.',M('BC = '+(a+b)+' − '+a+' = '+b+' cm')+'.'],N(b,'BC en cm'));
 return ex('ABCD est un parallélogramme. '+M('AB = '+A+' cm')+' et '+M('BC = '+B+' cm')+'. Calcule son périmètre.','Que sait-on des côtés opposés d’un parallélogramme ?',['Les côtés opposés d’un parallélogramme ont la même longueur : '+M('CD = '+A+' cm')+' et '+M('AD = '+B+' cm')+'.',M('P = 2 × ('+A+' + '+B+')')+'.',M('P = 2 × '+fmt(a+b,t)+' = '+p+' cm')+'.'],N(q(2*(a+b),t),'Périmètre en cm'),{a,b,t});});
add('angles-parallelogramme',14,'Calculer les angles d’un parallélogramme',(r,d)=>{
 const a=r.int(30,150),k=d===0,S='Dans un parallélogramme, deux angles qui se suivent sont supplémentaires.',O='Dans un parallélogramme, les angles opposés ont la même mesure.';
 if(d===2){const e=2*r.int(5,50),p=(180-e)/2;return ex('ABCD est un parallélogramme. L’angle en A mesure '+M(e+'°')+' de plus que l’angle en B. Calcule les mesures des angles en A et en B.','Combien mesurent ensemble les angles en A et en B ?',[S+' Les angles en A et en B mesurent ensemble 180°.','On enlève les '+e+'° de plus : '+M('180° − '+e+'° = '+(180-e)+'°')+'.','Il reste le double de l’angle en B : '+M((180-e)+'° ÷ 2 = '+p+'°')+'.','L’angle en A mesure '+M(p+'° + '+e+'° = '+(p+e)+'°')+'.'],P(N(p+e,'Angle en A, en degrés'),N(p,'Angle en B, en degrés')));}
 const n=r.pick(['ABCD','EFGH','RSTU']);
 return k?ex(n+' est un parallélogramme. L’angle en '+n[0]+' mesure '+M(a+'°')+'. Calcule la mesure de l’angle en '+n[1]+'.','Les angles en '+n[0]+' et en '+n[1]+' se suivent.',[S,M('180° − '+a+'° = '+(180-a)+'°')+'.','L’angle en '+n[1]+' mesure '+M((180-a)+'°')+'.'],N(180-a,'Mesure en degrés')):ex(n+' est un parallélogramme. L’angle en '+n[0]+' mesure '+M(a+'°')+'. Calcule les mesures des angles en '+n[1]+' et en '+n[2]+'.','Les angles en '+n[0]+' et en '+n[1]+' se suivent ; les angles en '+n[0]+' et en '+n[2]+' sont opposés.',[S,M('180° − '+a+'° = '+(180-a)+'°')+' : c’est la mesure de l’angle en '+n[1]+'.',O+' L’angle en '+n[2]+' mesure '+M(a+'°')+'.'],P(N(180-a,'Angle en '+n[1]+', en degrés'),N(a,'Angle en '+n[2]+', en degrés')));});
add('aire-parallelogramme',14,'Calculer l’aire d’un parallélogramme',(r,d)=>{
 const b=r.int(4,15),h=d===1?r.int(3,17):r.int(2,12),t=d===1?2:1,H=fmt(h,t),u=r.pick(['cm','m']);
 if(d===2)return ex('Un parallélogramme a une aire de '+M(b*h+' cm²')+' et une base de '+M(b+' cm')+'. Quelle est la hauteur associée à cette base ?','L’aire est égale à la base multipliée par la hauteur.',['L’aire est égale à la base multipliée par la hauteur : '+M(b+' × h = '+b*h)+'.','On divise l’aire par la base.',M('h = '+b*h+' ÷ '+b+' = '+h+' cm')+'.','Vérification : '+M(b+' × '+h+' = '+b*h)+'.'],N(h,'Hauteur en cm'));
 return ex('Un parallélogramme a une base de '+M(b+' '+u)+'. La hauteur associée à cette base mesure '+M(H+' '+u)+'. Calcule son aire.','Multiplie la base par la hauteur associée.',['L’aire d’un parallélogramme est égale à la base multipliée par la hauteur associée.',M('A = '+b+' × '+H)+'.',M('A = '+fmt(b*h,t)+' '+u+'²')+'.'],N(q(b*h,t),'Aire en '+u+'²'),{a:b,h,t,u,aire:true});});

// 15. Équations et preuves
const verif=(g,c)=>'On vérifie : '+M(g+' = '+c)+'.';
add('equation-une-etape',15,'Résoudre une équation en une étape',(r,d)=>{
 const k=r.int(0,2),t=d===2?10:1;let x=d===2?r.int(12,95):r.int(2,d?30:12),b=d===2?r.int(5,60):r.int(2,20),f=n=>fmt(n,t);const H='Quelle est l’opération inverse ?';
 if(k===2){const a=r.int(2,9),T=d===0?1:d===1?r.pick([1,2]):10;x=d===0?r.int(2,12):r.int(1,d===1?25:40);const c=fmt(a*x,T),X=fmt(x,T);return ex('Résous l’équation '+M(a+'x = '+c)+'.',H,['On divise par '+a+'.',M('x = '+c+' ÷ '+a)+'.',M('x = '+X)+'.',verif(a+' × '+X,c),'La solution est '+M(X)+'.'],N(q(x,T),'x'),{x:x/T});}
 if(k===1)return ex('Résous l’équation '+M('x − '+f(b)+' = '+f(x))+'.',H,['On ajoute '+M(f(b))+'.',M('x = '+f(x)+' + '+f(b))+'.',M('x = '+f(x+b))+'.',verif(f(x+b)+' − '+f(b),f(x)),'La solution est '+M(f(x+b))+'.'],N(q(x+b,t),'x'),{x:(x+b)/t});
 if(d===1&&r.pick([true,false]))x=-r.int(1,b);const X=f(x),g=x<0?'('+X+')':X;
 return ex('Résous l’équation '+M('x + '+f(b)+' = '+f(x+b))+'.',H,['On soustrait '+M(f(b))+'.',M('x = '+f(x+b)+' − '+f(b))+'.',M('x = '+X)+'.',verif(g+' + '+f(b),f(x+b)),'La solution est '+M(X)+'.'],N(q(x,t),'x'),{x:x/t});});
add('equation-deux-etapes',15,'Résoudre une équation en deux étapes',(r,d)=>{
 const a=r.int(2,d?9:6),moins=d>0&&r.pick([true,false]),t=d===2?2:1,x=r.int(t===2?3:2,d?15:9),b=t===2?r.int(1,19):r.int(1,Math.min(20,a*x)),X=fmt(x,t),B=fmt(b,t),bb=moins&&b>=a*x?a*x-1:b,Bf=fmt(bb,t),c=moins?a*x-bb:a*x+bb,Cf=fmt(c,t),o=moins?' − ':' + ',i=moins?' + ':' − ';
 return ex('Résous l’équation '+M(a+'x'+o+Bf+' = '+Cf)+'.','Remonte le calcul avec les opérations inverses.',[(moins?'On ajoute ':'On soustrait ')+M(Bf)+', puis on divise par '+a+'.',M(a+'x = '+Cf+i+Bf+' = '+fmt(a*x,t))+'.',M('x = '+fmt(a*x,t)+' ÷ '+a+' = '+X)+'.',verif(a+' × '+X+o+Bf,Cf),'La solution est '+M(X)+'.'],N(q(x,t),'x'),{x:x/t});});
add('probleme-equation',15,'Mettre un problème en équation',(r,d)=>{
 const k=d===0?0:d===1?r.int(0,1):r.int(1,2),x=r.int(3,25),a=r.int(3,8),b=r.int(2,15);
 const fin=(A,B,c,mots)=>['L’équation est '+M(A+'x + '+B+' = '+c)+'.',M(A+'x = '+c+' − '+B+' = '+A*x)+'.',M('x = '+A*x+' ÷ '+A+' = '+x)+'.','On vérifie : '+M(A+' × '+x+' + '+B+' = '+c)+'.',mots];
 if(k===0){const c=a*x+b;return ex(a+' places de concert au même prix et '+M(b+' €')+' de frais coûtent '+M(c+' €')+' en tout. Quel est le prix d’une place ?','Appelle x le prix d’une place et écris une équation.',['Soit x le prix d’une place, en euros.',...fin(a,b,c,'Une place coûte '+M(x+' €')+'.')],N(x,'Prix en euros'),{x});}
 if(k===1){const B=r.int(2,2*x-1),c=2*x+B;return ex('Un triangle isocèle a une base de '+M(B+' cm')+' et un périmètre de '+M(c+' cm')+'. Combien mesure chacun des deux côtés égaux ?','Appelle x la longueur d’un des deux côtés égaux et écris une équation.',['Soit x la longueur d’un des deux côtés égaux, en cm.','Le périmètre est la somme des trois côtés : '+M('x + x + '+B+' = '+c)+'.',...fin(2,B,c,'Les côtés égaux mesurent chacun '+M(x+' cm')+'.')],N(x,'Longueur en cm'),{x});}
 const c=3*x+b;return ex('Léa, Tom et Inès ont '+c+' billes en tout. Léa et Tom ont le même nombre de billes. Inès en a '+b+' de plus que Léa. Combien Léa a-t-elle de billes ?','Appelle x le nombre de billes de Léa. Combien Tom et Inès en ont-ils ?',['Soit x le nombre de billes de Léa. Tom a x billes et Inès a '+M('x + '+b)+' billes.',M('x + x + x + '+b+' = '+c)+'.',...fin(3,b,c,'Léa a '+x+' billes.')],N(x,'Nombre de billes de Léa'),{x});});

// 16. Triangles (2)
add('aire-triangle',16,'Calculer l’aire d’un triangle',(r,d)=>{
 let b=r.int(3,15),h=r.int(2,12);if(d===0&&b*h%2)h++;const rect=d===1&&r.pick([true,false]),A=fmt(b*h,2),F1='L’aire d’un triangle est égale au produit de la base par la hauteur, divisé par 2.';
 if(d===2)return ex('Un triangle a une aire de '+M(A+' cm²')+' et une base de '+M(b+' cm')+'. Quelle est la hauteur associée à cette base ?','Que vaut le produit de la base par la hauteur ?',[F1,'Le produit de la base par la hauteur est donc le double de l’aire : '+M('2 × '+A+' = '+b*h)+'.','On divise ce produit par la base : '+M('h = '+b*h+' ÷ '+b+' = '+h+' cm')+'.','Vérification : '+M(b+' × '+h+' ÷ 2 = '+A)+'.'],N(h,'Hauteur en cm'));
 return ex(rect?'Un triangle est rectangle. Les côtés de l’angle droit mesurent '+M(b+' cm')+' et '+M(h+' cm')+'. Calcule son aire.':'Un triangle a une base de '+M(b+' cm')+'. La hauteur associée à cette base mesure '+M(h+' cm')+'. Calcule son aire.','Multiplie la base par la hauteur associée. Que reste-t-il à faire ?',[F1,...(rect?['Les côtés de l’angle droit sont une base et la hauteur associée.']:[]),M(b+' × '+h+' = '+b*h)+'.',M('A = '+b*h+' ÷ 2 = '+A+' cm²')+'.'],N(q(b*h,2),'Aire en cm²'),rect?{}:{a:b,h,t:1,u:'cm'});});
add('mediane',16,'Utiliser une médiane d’un triangle',(r,d)=>{
 const t=d===0?1:10,n=d===0?2*r.int(2,15):r.int(31,180),aire=d>0&&r.pick([true,false]),V=fmt(n,t),R=fmt(n,2*t);
 if(aire){const a=d===1?2*r.int(5,60):r.int(11,119),z=fmt(a,2);return ex('Le triangle ABC a une aire de '+M(a+' cm²')+'. On trace la médiane issue de A : elle coupe [BC] en M. Quelle est l’aire du triangle ABM ?','Une médiane partage un triangle en deux triangles : que sait-on de leurs aires ?',['Une médiane partage un triangle en deux triangles de même aire. On divise donc l’aire par 2.',M(a+' ÷ 2 = '+z)+'.','L’aire du triangle ABM est '+M(z+' cm²')+'.'],N(q(a,2),'Aire en cm²'));}
 if(d===2)return ex('Dans le triangle ABC, la médiane issue de A coupe [BC] en M. '+M('BM = '+R+' cm')+'. Calcule BC.','Une médiane passe par un sommet et par le milieu du côté opposé.',['Une médiane passe par un sommet et par le milieu du côté opposé. Donc M est le milieu de [BC].',M('BC = 2 × BM')+'.',M('BC = 2 × '+R+' = '+V+' cm')+'.'],N(q(n,t),'BC en cm'));
 return ex('Dans le triangle ABC, la médiane issue de A coupe [BC] en M. '+M('BC = '+V+' cm')+'. Calcule BM.','Une médiane passe par un sommet et par le milieu du côté opposé.',['Une médiane passe par un sommet et par le milieu du côté opposé. Donc M est le milieu de [BC].',M('BM = BC ÷ 2')+'.',M('BM = '+V+' ÷ 2 = '+R+' cm')+'.'],N(q(n,2*t),'BM en cm'),{a:n,t});});
add('cercle-circonscrit',16,'Calculer le rayon du cercle circonscrit à un triangle rectangle',(r,d)=>{
 const n=d===0?2*r.int(2,15):d===1?r.int(3,31):r.int(25,120),t=d===2?10:1,inv=d===2&&r.pick([true,false]),V=fmt(n,t),R=fmt(n,2*t),S=['ABC est rectangle en A : son hypoténuse est [BC].','Dans un triangle rectangle, le centre du cercle circonscrit est le milieu de l’hypoténuse. L’hypoténuse est donc un diamètre de ce cercle.'];
 return inv?ex('Le triangle ABC est rectangle en A. Son cercle circonscrit a un rayon de '+M(R+' cm')+'. Calcule BC.','Où se trouve le centre du cercle circonscrit à un triangle rectangle ?',[...S,M('BC = 2 × '+R+' = '+V+' cm')+'.'],N(q(n,t),'BC en cm')):ex('Le triangle ABC est rectangle en A. '+M('BC = '+V+' cm')+'. Quel est le rayon de son cercle circonscrit ?','Où se trouve le centre du cercle circonscrit à un triangle rectangle ?',[...S,'Le rayon est la moitié de l’hypoténuse : '+M(V+' ÷ 2 = '+R)+'.','Le rayon mesure '+M(R+' cm')+'.'],N(q(n,2*t),'Rayon en cm'),{n,t,cc:true});});

// 17. Grandeurs en fonction d’autres
const LOC=[['Un club de sport','d’inscription','par séance','séances'],['Un parc d’attractions','d’entrée','par manège','manèges']];
add('grandeur-formule',17,'Calculer une grandeur à partir d’une formule',(r,d)=>{
 const a=r.int(2,9),b=r.int(2,15),n=r.int(2,12),[qui,fixe,par,mot]=r.pick(LOC),p=a*n+b;
 if(d===2)return ex(qui+' demande '+M(b+' €')+' '+fixe+', puis '+M(a+' €')+' '+par+'. Le prix P, en euros, pour n '+mot+' est donné par '+M('P = '+b+' + '+a+'n')+'. On a payé '+M(p+' €')+'. Combien y a-t-il eu de '+mot+' ?','Retire d’abord la partie fixe du prix.',['On retire la partie fixe : '+M(p+' − '+b+' = '+a*n)+'.','On divise par le prix '+par+' : '+M(a*n+' ÷ '+a+' = '+n)+'.','On vérifie : '+M(b+' + '+a+' × '+n+' = '+p)+'.','Il y a eu '+n+' '+mot+'.'],N(n,'Nombre de '+mot));
 return ex(qui+' demande '+M(b+' €')+' '+fixe+', puis '+M(a+' €')+' '+par+'. Le prix P, en euros, pour n '+mot+' est donné par '+M('P = '+b+' + '+a+'n')+'. Combien paie-t-on pour '+n+' '+mot+' ?','Remplace n par '+n+' dans la formule.',['On remplace n par '+n+' dans la formule : '+M('P = '+b+' + '+a+' × '+n)+'.',M('P = '+b+' + '+a*n+' = '+p)+'.','On paie '+M(p+' €')+'.'],N(p,'Prix en euros'));});
add('tableau-valeurs',17,'Compléter un tableau de valeurs',(r,d)=>{
 const a=r.int(2,8),b=r.int(1,12),t=d===2?2:1,u=r.int(2,6),v=u+r.int(1,5);let f,calc;
 if(d===0){f='A = '+a+'c';calc=c=>[`${a} × ${c}`,a*c];}
 else if(d===1||r.pick([true,false])){const B=fmt(b,t);f='P = '+B+' + '+a+'n';calc=c=>[`${B} + ${a} × ${c}`,q(b+t*a*c,t)];}
 else{f='A = c × c';calc=c=>[`${c} × ${c}`,c*c];}
 const L=f.includes('n')?'n':'c',G=f[0],[eu,ru]=calc(u),[ev,rv]=calc(v),T=x=>typeof x==='number'?String(x):D(x);
 return ex('On donne la formule '+M(f)+'. Calcule '+G+' pour '+M(L+' = '+u)+', puis pour '+M(L+' = '+v)+'.','Remplace '+L+' par chaque valeur dans la formule.',['Pour '+M(L+' = '+u)+' : '+M(G+' = '+eu+' = '+T(ru))+'.','Pour '+M(L+' = '+v)+' : '+M(G+' = '+ev+' = '+T(rv))+'.'],P(N(ru,G+' pour '+L+' = '+u),N(rv,G+' pour '+L+' = '+v)));});

// 18. Pensée informatique
add('programme-calcul',18,'Prévoir le résultat d’un programme de calcul',(r,d)=>{
 const a=r.int(2,9),b=r.int(2,5),t=d===1?2:1;let x=d===1?2*r.int(1,8)+1:r.int(1,12);const X=fmt(x,t),y=x+a*t;
 if(d===2)return ex('Un programme demande un nombre, puis exécute le bloc ci-dessous. Quel nombre faut-il répondre pour que le programme affiche '+b*y+' ?','Remonte le programme avec les opérations inverses.',['Le programme ajoute '+a+', puis multiplie par '+b+'. On remonte avec les opérations inverses, en partant de '+b*y+'.','On divise d’abord par '+b+' : '+M(b*y+' ÷ '+b+' = '+y)+'.','On soustrait ensuite '+a+' : '+M(y+' − '+a+' = '+x)+'.','On vérifie : '+M('('+x+' + '+a+') × '+b+' = '+b*y)+'.'],N(x,'Nombre à répondre'),{},'dire (réponse + '+a+') * '+b);
 const paren=r.pick([true,false]);
 return paren?ex('Un programme demande un nombre, puis exécute le bloc ci-dessous. On répond '+M(X)+'. Que dit le programme ?','Remplace « réponse » par '+M(X)+'. Dans Scratch, le signe * veut dire ×.',['On remplace « réponse » par '+M(X)+' : '+M(`(${X} + ${a}) × ${b}`)+'.','On calcule d’abord entre les parenthèses : '+M(`${X} + ${a} = ${fmt(y,t)}`)+'.',M(`${fmt(y,t)} × ${b} = ${fmt(b*y,t)}`)+'.','Le programme dit '+M(fmt(b*y,t))+'.'],N(q(b*y,t)),{},'dire (réponse + '+a+') * '+b)
 :ex('Un programme demande un nombre, puis exécute le bloc ci-dessous. On répond '+M(X)+'. Que dit le programme ?','Remplace « réponse » par '+M(X)+'. Dans Scratch, le signe * veut dire ×.',['On remplace « réponse » par '+M(X)+' : '+M(`${X} × ${b} + ${a}`)+'.','La multiplication est prioritaire : '+M(`${X} × ${b} = ${fmt(b*x,t)}`)+'.',M(`${fmt(b*x,t)} + ${a} = ${fmt(b*x+a*t,t)}`)+'.','Le programme dit '+M(fmt(b*x+a*t,t))+'.'],N(q(b*x+a*t,t)),{},'dire réponse * '+b+' + '+a);});
add('boucle',18,'Exécuter une boucle',(r,d)=>{
 const x=r.int(d?-9:0,9),a=r.int(2,8),n=r.int(3,5+2*d),moins=d===2&&r.pick([true,false]),k=n*a,z=moins?x-k:x+k;
 return ex('Un lutin se trouve à l’abscisse '+M(cl(x))+' sur une droite graduée. Il exécute la boucle ci-dessous. Quelle est son abscisse à la fin ?','De combien se déplace-t-il en tout ?',['Il répète '+n+' fois un déplacement de '+a+' unités : '+M(n+' × '+a+' = '+k)+'.','Il se déplace vers la '+(moins?'gauche : on soustrait ':'droite : on ajoute ')+k+'.',M(cl(x)+(moins?' − ':' + ')+k+' = '+cl(z))+'.','Son abscisse est '+M(cl(z))+'.'],N(z,'Abscisse à la fin'),{},'Répéter '+n+' fois :\navancer de '+a+' vers la '+(moins?'gauche':'droite'));});
add('polygone-regulier',18,'Trouver l’angle pour dessiner un polygone régulier',(r,d)=>{
 const L=[3,4,5,6,8,9,10,12,15,18,20,24,30,36],n=r.pick(d===0?L.slice(0,9):L),a=360/n,p=5*r.int(2,20),inv=d===2||(d===1&&r.pick([true,false]));
 return inv?ex('Un lutin répète plusieurs fois : avancer de '+p+', puis tourner de '+M(a+'°')+'. Il s’arrête dès qu’il a fait un tour complet. Combien de côtés a le polygone régulier dessiné ?','Un tour complet, c’est 360°.',['Le lutin fait un tour complet, soit 360°.',M('360 ÷ '+a+' = '+n)+'.','Le polygone régulier a '+n+' côtés.'],N(n,'Nombre de côtés')):ex('Un lutin dessine un polygone régulier à '+n+' côtés, avec des côtés de '+p+' pas. De quel angle doit-il tourner à chaque sommet ?','Quand le polygone est fermé, le lutin a fait un tour complet.',['Pour dessiner un polygone régulier, le lutin fait un tour complet, soit 360°.','On divise 360° par le nombre de côtés : '+M('360° ÷ '+n+' = '+a+'°')+'.','Il doit tourner de '+M(a+'°')+'.'],N(a,'Angle en degrés'));});

// 19. Probabilités
const MOTS=['PROBABLE','MATHEMATIQUES','COLLEGE','NOMBRE','CAHIER','TRIANGLE','FRACTION','SYMETRIE','PARALLELE','ANGLE','CERCLE','DIVISEUR','MULTIPLE','EXERCICE','HASARD'];
add('probabilite',19,'Calculer une probabilité',(r,d)=>{
 const k=r.int(0,2);
 const fin=(m,n)=>[m===0?'Aucune issue ne convient : l’événement est impossible, sa probabilité est 0.':m===n?'Toutes les issues conviennent : l’événement est certain, sa probabilité est 1.':'La probabilité est '+M(m+'/'+n)+'.',...(m&&m<n?simplify(m,n):[])];
 if(k===0){const w=r.pick(MOTS),n=w.length,voy=[...w].filter(c=>'AEIOUY'.includes(c)).length,c=d===0?r.pick([...w]):r.pick([...w,'Z']),v=r.pick([true,false]),m=v?voy:[...w].filter(x=>x===c).length;
  return ex('On tire au hasard une lettre du mot '+w+'. Quelle est la probabilité de tirer '+(v?'une voyelle':'la lettre '+c)+' ?','Compte toutes les lettres du mot, puis celles qui conviennent.',['Le mot a '+n+' lettres. Chaque lettre a la même probabilité d’être tirée.',v?'Les voyelles : '+[...w].filter(x=>'AEIOUY'.includes(x)).join(', ')+'. Il y en a '+m+'.':m?'La lettre '+c+' apparaît '+m+' fois.':'La lettre '+c+' n’est pas dans le mot.',...fin(m,n)],N(q(m,n),'Probabilité','fraction'));}
 if(k===1){const n=r.pick(d===0?[6]:d===1?[6,8]:[8,10,12,20]),s=r.int(2,n-1),div=r.pick([n,...(n>6?[6]:[])]),ev=r.pick([['un nombre pair',x=>x%2===0],['au moins '+s,x=>x>=s],['au plus '+s,x=>x<=s],['un diviseur de '+div,x=>div%x===0],['un multiple de 3',x=>x%3===0]]),I=Array.from({length:n},(_,i)=>i+1).filter(ev[1]),m=I.length;
  return ex('On lance un dé équilibré à '+n+' faces, numérotées de 1 à '+n+'. Quelle est la probabilité d’obtenir '+ev[0]+' ?','Écris la liste des issues qui conviennent.',['Le dé a '+n+' faces, et chaque face a la même probabilité.',m===1?'Une seule issue convient : '+I[0]+'.':'Les issues qui conviennent sont '+et(I)+' : il y en a '+m+'.',...fin(m,n)],N(q(m,n),'Probabilité','fraction'));}
 const a=r.int(1,5+2*d),b=r.int(1,5+2*d),c=d?r.int(1,6):0,n=a+b+c,neg=d===2,cible=r.pick(c?['1','2','3']:['1','2']),m0={1:a,2:b,3:c}[cible],m=neg?n-m0:m0,j=(x,l)=>x+' '+pl(x,'secteur')+' '+pl(x,'marqué')+' '+l;
 return ex('Une roue est partagée en '+n+' secteurs égaux : '+(c?j(a,1)+', '+j(b,2)+' et '+j(c,3):j(a,1)+' et '+j(b,2))+'. On la fait tourner. Quelle est la probabilité '+(neg?'de ne pas obtenir ':'d’obtenir ')+cible+' ?','Compte les secteurs qui conviennent.',['La roue a '+n+' secteurs égaux : chaque secteur a la même probabilité.',neg?'On compte les secteurs qui ne sont pas marqués '+cible+' : '+M(n+' − '+m0+' = '+m)+'.':'Le '+cible+' est écrit sur '+m+' '+pl(m,'secteur')+'.',...fin(m,n)],N(q(m,n),'Probabilité','fraction'));});
add('frequence-experience',19,'Calculer une fréquence dans une expérience',(r,d)=>{
 const n=r.pick(d===0?[10,20,50,100]:d===1?[20,40,50,80]:[80,200,400,500]);let a=r.int(Math.ceil(n*0.35),Math.floor(n*0.65));
 return ex('On lance '+n+' fois une pièce et on obtient '+a+' fois « pile ». Quelle est la fréquence de « pile » ? Donne un nombre entre 0 et 1.','Divise le nombre de « pile » par le nombre total de lancers.',['La fréquence est égale au quotient de l’effectif de « pile » par le nombre total de lancers.',M(a+'/'+n+' = '+a+' ÷ '+n)+'.',M(a+' ÷ '+n+' = '+fmt(a,n))+'.','La fréquence de « pile » est '+M(fmt(a,n))+'.'],N(q(a,n),'Fréquence'));});
add('prevoir',19,'Prévoir un nombre d’apparitions',(r,d)=>{
 const n=r.pick(d===2?[8,10,12,20]:[6,4,10]),L=n*r.int(5,d===0?20:60)*(d===0?1:5),cas=d===0?1:r.int(2,n/2),ev=d===0?'le nombre '+r.int(1,n):'un nombre inférieur ou égal à '+cas,u=L/n;
 return ex('On lance '+L+' fois un dé équilibré à '+n+' faces, numérotées de 1 à '+n+'. Environ combien de fois peut-on s’attendre à obtenir '+ev+' ?','Quelle est la probabilité de cette issue ? Prends cette fraction du nombre de lancers.',['La probabilité d’obtenir '+ev+' est '+M(cas+'/'+n)+'.','Quand on fait beaucoup de lancers, la fréquence est proche de la probabilité. On calcule '+M(cas+'/'+n)+' de '+L+'.',M(L+' ÷ '+n+' = '+u)+'.',...(cas>1?[M(cas+' × '+u+' = '+cas*u)+'.']:[]),'On peut s’attendre à environ '+cas*u+' fois, mais pas exactement : c’est le hasard.'],N(cas*u,'Nombre de fois, environ'));});

// 20. Espace et volumes
add('volume-prisme',20,'Calculer le volume d’un prisme droit',(r,d)=>{
 const H=r.int(3,15),V='Le volume d’un prisme droit est égal au produit de l’aire de sa base par sa hauteur.';
 if(d===0){const B=r.int(4,40);return ex('Un prisme droit a une base d’aire '+M(B+' cm²')+' et une hauteur de '+M(H+' cm')+'. Calcule son volume.','Multiplie l’aire de la base par la hauteur.',[V,M('V = '+B+' × '+H+' = '+B*H+' cm³')+'.'],N(B*H,'Volume en cm³'));}
 let a=r.int(3,10),b=r.int(2,9);if(d===1&&a*b%2)b++;const B=fmt(a*b,2),v=fmt(a*b*H,2);
 return ex('Un prisme droit a une hauteur de '+M(H+' cm')+'. Sa base est un triangle rectangle. Les côtés de l’angle droit mesurent '+M(a+' cm')+' et '+M(b+' cm')+'. Calcule son volume.','Calcule d’abord l’aire de la base.',['Aire de la base : '+M(a+' × '+b+' ÷ 2 = '+B+' cm²')+'.',V,M('V = '+B+' × '+H+' = '+v+' cm³')+'.'],N(q(a*b*H,2),'Volume en cm³'),{a,b,h:H});});
add('volume-contenance',20,'Convertir un volume en litres',(r,d)=>{
 const k=r.int(0,2),K=[['dm³',1,1],['cm³',1,1000],['m³',1000,1]][k];let n,t;
 if(k===0){n=r.int(2,d?95:30);t=d?10:1;}else if(k===1){n=d===0?1000*r.int(1,12):d===1?50*r.int(3,99):r.int(15,995)*5;t=1;}else{n=r.int(d===0?1:2,d===0?9:95);t=d===0?1:d===1?10:100;}
 const V=fmt(n,t),z=q(n*K[1],t*K[2]),R=D(z);
 return ex('Convertis en litres : '+M(V+' '+K[0]+' = … L')+'.','Pars de l’égalité '+M('1 dm³ = 1 L')+'.',[k===0?M('1 dm³ = 1 L')+'.':k===1?M('1 dm³ = 1 L')+' et '+M('1 dm³ = 1 000 cm³')+' : on divise par 1 000.':M('1 dm³ = 1 L')+' et '+M('1 m³ = 1 000 dm³')+' : on multiplie par 1 000.',...(k===0?[]:[M(V+(k===1?' ÷ ':' × ')+'1 000 = '+R)+'.']),'Donc '+M(V+' '+K[0]+' = '+R+' L')+'.'],N(z,'Volume en litres'));});
add('aire-disque',20,'Calculer l’aire d’un disque',(r,d)=>{
 let n,t,x;do{t=d===2?2:1;n=r.int(d===2?3:2,d===0?12:20);x=Math.round(Math.PI*n*n/(t*t)*10);}while(x%10===0||(t===2&&n%2===0));
 const diam=d>0&&r.pick([true,false]),R=fmt(n,t),R2=fmt(n*n,t*t),A=fmt(x,10);
 return ex('Un disque a un '+(diam?'diamètre':'rayon')+' de '+M(fmt(diam?2*n:n,t)+' cm')+'. Calcule son aire, arrondie au dixième de cm², avec la touche π de la calculatrice.',diam?'Calcule d’abord le rayon du disque.':'L’aire d’un disque de rayon r est égale à '+M('π × r²')+'.',[...(diam?['Le rayon est la moitié du diamètre : '+M(fmt(2*n,t)+' ÷ 2 = '+R)+'. Le rayon mesure '+M(R+' cm')+'.']:[]),'L’aire d’un disque de rayon r est égale à '+M('π × r²')+'.',M('A = π × '+R+'² = π × '+R2)+'.',M('A ≈ '+A+' cm²')+'.'],N(q(x,10),'Aire en cm²'),{n,t,k:n*n/(t*t),diam});});
add('volume-cylindre',20,'Calculer le volume d’un cylindre',(r,d)=>{
 const R=r.int(2,d===0?6:10),h=r.int(3,15),diam=d>0&&r.pick([true,false]),k=R*R*h,v=Math.round(Math.PI*k),L=d===2;
 const base=['Le volume d’un cylindre est égal au produit de l’aire de sa base par sa hauteur : '+M('V = π × r² × h')+'.',...(diam?['Le rayon est la moitié du diamètre : '+M(2*R+' ÷ 2 = '+R)+'.']:[]),M('V = π × '+R+'² × '+h+' = π × '+k)+'.',M('V ≈ '+v+' cm³')+'.'],txt='Un cylindre a un '+(diam?'diamètre':'rayon')+' de base de '+M((diam?2*R:R)+' cm')+' et une hauteur de '+M(h+' cm')+'. Calcule son volume, arrondi au cm³, avec la touche π de la calculatrice';
 return L?ex(txt+', puis convertis ce résultat en litres.','L’aire de la base est '+M('π × r²')+'. Pour les litres : '+M('1 L = 1 000 cm³')+'.',[...base,M('1 L = 1 000 cm³')+' : on divise par 1 000.',M(v+' ÷ 1 000 = '+fmt(v,1000))+' : le volume est d’environ '+M(fmt(v,1000)+' L')+'.'],P(N(v,'Volume en cm³'),N(q(v,1000),'Volume en litres')),{r:R,h,k})
 :ex(txt+'.','L’aire de la base est '+M('π × r²')+'. Multiplie-la par la hauteur.',base,N(v,'Volume en cm³'),{r:R,h,k,diam});});

export const SKILLS=Object.freeze(records.map(({make,...info})=>Object.freeze(info)));
const lookup=new Map(records.map(x=>[x.id,x]));
export function generate(id,difficulty=1,random=Math.random){
 const skill=lookup.get(id);
 if(!skill||!Number.isInteger(difficulty)||difficulty<0||difficulty>2)throw Error('Savoir-faire ou difficulté invalide');
 return {...skill.make(rng(random),difficulty),id,level:'5e',chapter:skill.chapter,label:skill.label,difficulty};
}
