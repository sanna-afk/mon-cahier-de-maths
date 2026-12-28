/* Exercices originaux du lycée. Données explicites dans l'énoncé, réponses
   rationnelles exactes ou arrondis expressément demandés. Pas de CAS. */
import {q,numeric as N,choice as C,fields as P,decimal as D,fraction as F,gcd} from './moteur.mjs';
export const T=Object.create(null);
const M=s=>'[['+s+']]';
const fmt=x=>typeof x==='number'?D(q(x)):D(x);
const fr=(n,d=1)=>F(q(n,d));
const signed=(r,d)=>r.int(-6-4*d,6+4*d);
const positive=(r,d,min=1)=>r.int(min,8+5*d);
const nz=(r,d)=>r.pick([-1,1])*positive(r,d);
const par=n=>n<0?'('+fmt(n)+')':fmt(n);
const dat=(keys,values)=>keys.split('|').map((k,i)=>k+' = '+fmt(values[i])).join(' ; ');
const out=(question,keys,values,hint,steps,answer)=>({question,formula:dat(keys,values),hint,steps:steps.length===1?[hint,...steps]:steps,answer});
const def=(id,label,competence,draw)=>{T[id]=Object.freeze({id,label,competence,draw});};
const num=(v,label='Résultat',den=1)=>N(q(v,den),label,den===1?'decimal':'fraction');
const pair=(a,b,l1='a',l2='b')=>P(N(a,l1),N(b,l2));
const tuple=(vals,labels)=>P(...vals.map((v,i)=>N(v,labels[i])));
const yn=v=>C(v?'Oui':'Non',['Oui','Non']);
const eq=s=>M(s)+'.';
const approx=(x,p=2)=>q(Math.round(x*10**p),10**p);
const rnd10=(r,d)=>r.int(1,9);
const mod=(a,b)=>((a%b)+b)%b;
const powmod=(a,n,p)=>{let x=1;for(let i=0;i<n;i++)x=x*a%p;return mod(x,p);};
const bin=(n,k)=>{let c=1;for(let i=1;i<=k;i++)c=c*(n-i+1)/i;return Math.round(c);};
const xy=(a,b)=>'('+fmt(a)+' ; '+fmt(b)+')';
const xyz=(a,b,c)=>'('+fmt(a)+' ; '+fmt(b)+' ; '+fmt(c)+')';
const sgn=x=>x===0?'Nul':x>0?'Strictement positif':'Strictement négatif';
const signChoice=x=>C(sgn(x),['Strictement positif','Nul','Strictement négatif']);
const poly=(a,b,c)=>fmt(a)+'x² '+(b<0?'− '+(-b):'+ '+b)+'x '+(c<0?'− '+(-c):'+ '+c);
const polyVal=(a,b,c,x)=>a*x*x+b*x+c;
const intervals=(x,neg)=>C(neg?']−∞ ; '+fmt(x)+']':'['+fmt(x)+' ; +∞[',[']−∞ ; '+fmt(x)+']','['+fmt(x)+' ; +∞[',']−∞ ; '+fmt(x)+'[',']'+fmt(x)+' ; +∞[']);
const prob=(n,d)=>num(n,'Probabilité exacte',d);
const reductionSteps=(a,b)=>{const steps=[];for(let p=2;p<=Math.min(a,b);p++){while(a%p===0&&b%p===0){steps.push(eq(a+'/'+b+' = '+(a/p)+'/'+(b/p))+' On simplifie par '+p+'.');a/=p;b/=p;}}return [...steps,'Le numérateur et le dénominateur n’ont plus de diviseur commun autre que 1.'];};
const labels=['Ligne 1, colonne 1','Ligne 1, colonne 2','Ligne 2, colonne 1','Ligne 2, colonne 2'];

// Seconde : nombres, calculs et algèbre.
def('multiple-dessous','Déterminer le plus grand multiple inférieur ou égal à un entier','calculer',(r,d)=>{
 const a=positive(r,d,2),k=positive(r,d,2),b=a*k+r.int(0,a-1);
 return out('Quel est le plus grand multiple de a inférieur ou égal à b ?','a|b',[a,b],'Effectue la division euclidienne de b par a.',[eq(b+' = '+a+' × '+k+' + '+b%a),eq(a+' × '+k+' = '+a*k),eq(a*k+' ≤ '+b+' < '+a*(k+1))],N(a*k,'Plus grand multiple'));
});
def('pgcd','Calculer un PGCD','calculer',(r,d)=>{
 const a=positive(r,d,2),b=positive(r,d,2),k=positive(r,d,2),x=a*k,y=b*k,g=gcd(x,y);
 const steps=[];let u=Math.max(x,y),v=Math.min(x,y);while(v){steps.push(eq(u+' = '+Math.floor(u/v)+' × '+v+' + '+u%v));[u,v]=[v,u%v];}
 return out('Calcule le plus grand commun diviseur de a et b.','a|b',[x,y],'Utilise les divisions euclidiennes successives.',[...steps,'Le dernier reste non nul est '+M(String(g))+'.'],N(g));
});
def('fraction-reduite','Rendre une fraction irréductible','calculer',(r,d)=>{
 const a=positive(r,d),b=positive(r,d,2),k=positive(r,d,2),g=gcd(a*k,b*k),n=a*k/g,m=b*k/g;
 return out('Écris la fraction '+M('a/b')+' sous forme irréductible. Donne son numérateur et son dénominateur (tous deux des entiers strictement positifs).','a|b',[a*k,b*k],'Simplifie par les facteurs premiers communs au numérateur et au dénominateur, jusqu’à obtenir deux entiers premiers entre eux.',[...reductionSteps(a*k,b*k),'La fraction irréductible est '+M(fr(n,m))+'.'],pair(n,m,'Numérateur','Dénominateur'));
});
def('ensemble','Identifier le plus petit ensemble de nombres','representer',(r,d)=>{
 const k=positive(r,d),m=r.pick([0,1,2,3]),x=[q(k),q(-k),q(10*k+1,10),q(3*k+1,3)][m],opts=['ℕ','ℤ','𝔻','ℚ'];
 return out('À quel plus petit ensemble parmi ceux proposés appartient x ?','x',[x],'Les entiers naturels sont dans ℕ ; 𝔻 désigne les décimaux à écriture finie.',[m===0?'x est un entier naturel.':m===1?'x est un entier strictement négatif.':m===2?'x est décimal et non entier.':'La fraction irréductible a pour dénominateur 3 : son écriture décimale n’est pas finie.','Le plus petit ensemble proposé est '+opts[m]+'.'],C(opts[m],opts));
});
def('intersection','Déterminer les bornes d’une intersection','representer',(r,d)=>{
 const a=signed(r,d),b=a+positive(r,d,2),c=a+1,e=b+positive(r,d);return out('On considère les intervalles fermés '+M('I = [a ; b]')+' et '+M('J = [c ; d]')+'. Donne les bornes de '+M('I ∩ J')+'.','a|b|c|d',[a,b,c,e],'Prends la plus grande borne inférieure et la plus petite borne supérieure.',[eq('max('+a+' ; '+c+') = '+c),eq('min('+b+' ; '+e+') = '+b),'L’intersection est '+M('['+c+' ; '+b+']')+'.'],pair(c,b,'Borne inférieure','Borne supérieure'));
});
def('puissances','Simplifier un quotient de puissances','calculer',(r,d)=>{
 const a=r.int(2,7),m=signed(r,d),n=signed(r,d);return out('Écris '+M('aᵐ/aⁿ')+' sous la forme '+M('aᵏ')+'. Donne k.','a|m|n',[a,m,n],'Pour une base non nulle, soustrais les exposants.',[eq('k = m − n'),eq('k = '+fmt(m)+' − '+par(n)+' = '+fmt(m-n))],N(m-n,'Exposant k'));
});
def('racine','Simplifier une racine carrée','calculer',(r,d)=>{
 const a=positive(r,d,2),b=r.pick([2,3,5,7]);return out('Écris '+M('√n')+' sous la forme '+M('k√b')+', k entier naturel. Donne k.','n|b',[a*a*b,b],'Décompose n en un carré parfait multiplié par b.',[eq(a*a*b+' = '+a*a+' × '+b),eq('√('+a*a+' × '+b+') = '+a+'√'+b)],N(a,'Coefficient k'));
});
def('taux-global','Calculer un taux d’évolution global','modeliser',(r,d)=>{
 const a=r.pick([-1,1])*r.int(2,20+5*d),b=r.pick([-1,1])*r.int(2,20+5*d),z=(100+a)*(100+b)-10000;
 return out('Une quantité subit successivement les taux t et s, en %. Calcule le taux global en % (avec son signe).','t|s',[a,b],'Multiplie les deux coefficients multiplicateurs, puis retire 1.',[eq('CM = '+fmt(q(100+a,100))+' × '+fmt(q(100+b,100))+' = '+fmt(q(z+10000,10000))),eq('T = '+fr(z+10000,10000)+' − 1 = '+fr(z,10000)),'En pourcentage : '+M(fmt(q(z,100))+' %')+'.'],num(z,'Taux en %',100));
});
def('taux-reciproque','Calculer un taux d’évolution réciproque','modeliser',(r,d)=>{
 const a=nz(r,d)*2,ratio=(100/(100+a)-1)*100,v=approx(ratio,1);
 return out('Une quantité évolue de t %. Quel taux en % permet de revenir à sa valeur initiale ? Donne le taux en pourcentage, arrondi au dixième.','t',[a],'Le coefficient réciproque est l’inverse du coefficient initial.',[eq('CM = '+fr(100+a,100)),eq('CM réciproque = '+fr(100,100+a)),M('100 × ('+fr(100,100+a)+' − 1) ≈ '+fmt(v))+' %.' ],N(v,'Taux réciproque en %'));
});
def('identite','Développer le carré d’une somme','calculer',(r,d)=>{
 const a=positive(r,d,2),b=nz(r,d);return out('Développe '+M('(ax + b)²')+' sous la forme '+M('Ax² + Bx + C')+'. Donne A, B et C.','a|b',[a,b],'Utilise '+M('(u+v)² = u² + 2uv + v²')+'.',[eq('A = '+a+'² = '+a*a),eq('B = 2 × '+a+' × '+par(b)+' = '+fmt(2*a*b)),eq('C = '+par(b)+'² = '+b*b),eq(poly(a*a,2*a*b,b*b))],tuple([a*a,2*a*b,b*b],['A','B','C']));
});
def('difference-carres','Factoriser une différence de carrés','calculer',(r,d)=>{
 const a=positive(r,d,2),b=positive(r,d,2);return out('Factorise '+M('Ax² − B')+' sous la forme '+M('(ax − b)(ax + b)')+' avec a et b positifs. Donne a et b.','A|B',[a*a,b*b],'Utilise '+M('u² − v² = (u−v)(u+v)')+'.',[eq('√'+a*a+' = '+a),eq('√'+b*b+' = '+b),eq('('+a+'x − '+b+')('+a+'x + '+b+')')],pair(a,b));
});
def('image-poly','Calculer une image par un polynôme','calculer',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),c=signed(r,d),x=signed(r,d),z=polyVal(a,b,c,x);
 return out('Soit '+M('f(x) = ax² + bx + c')+'. Calcule '+M('f(t)')+'.','a|b|c|t',[a,b,c,x],'Remplace x par t et respecte les priorités.',[eq('f(t) = '+par(a)+' × '+par(x)+'² + '+par(b)+' × '+par(x)+' + '+par(c)),eq('f(t) = '+fmt(a*x*x)+' + '+par(b*x)+' + '+par(c)+' = '+fmt(z))],N(z));
});
def('domaine','Trouver une valeur interdite','raisonner',(r,d)=>{
 const a=nz(r,d),x=signed(r,d),b=-a*x,c=positive(r,d);
 return out('Soit '+M('f(x) = c/(ax + b)')+'. Quelle valeur réelle est exclue de son ensemble de définition ?','a|b|c',[a,b,c],'Le dénominateur ne peut pas être nul.',[eq(a+'x + ('+fmt(b)+') = 0'),eq('x = '+fr(-b,a)+' = '+fmt(x)),'Le domaine est ℝ privé de cette valeur.'],N(x,'Valeur interdite'));
});
def('equation-lineaire','Résoudre une équation du premier degré','calculer',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),c=signed(r,d),v=q(c-b,a);
 return out('Résous '+M('ax + b = c')+' dans ℝ.','a|b|c',[a,b,c],'Soustrais b aux deux membres, puis divise par a.',[eq(a+'x = '+fmt(c)+' − '+par(b)+' = '+fmt(c-b)),eq('x = '+fr(c-b,a))],N(v,'Solution x','fraction'));
});
def('produit-nul','Résoudre une équation produit nul','raisonner',(r,d)=>{
 const a=signed(r,d),b=a+positive(r,d,2),k=nz(r,d);
 return out('Résous '+M('k(x − a)(x − b) = 0')+' et donne les deux solutions dans l’ordre croissant.','k|a|b',[k,a,b],'Un produit est nul si et seulement si l’un au moins de ses facteurs est nul ; k est non nul.',[eq('x − ('+fmt(a)+') = 0 ⇔ x = '+fmt(a)),eq('x − ('+fmt(b)+') = 0 ⇔ x = '+fmt(b))],pair(a,b,'Petite solution','Grande solution'));
});
def('quartiles','Calculer les quartiles d’une série','calculer',(r,d)=>{
 const n=7+2*d,v=Array.from({length:n},()=>positive(r,d)),sorted=[...v].sort((a,b)=>a-b),i=Math.ceil(n/4),j=Math.ceil(3*n/4);
 return out('Détermine le premier et le troisième quartile de la série.',Array.from({length:n},(_,i)=>'valeur '+(i+1)).join('|'),v,'Ordonne la série ; Q₁ et Q₃ sont les valeurs aux rangs arrondis par excès de N/4 et 3N/4.',[eq('Série ordonnée : '+sorted.join(' ; ')),eq('Rangs : '+i+' et '+j),eq('Q₁ = '+sorted[i-1]+' ; Q₃ = '+sorted[j-1])],pair(sorted[i-1],sorted[j-1],'Q₁','Q₃'));
});
def('ecart-type','Calculer l’écart type d’une série','calculer',(r,d)=>{
 const v=Array.from({length:3+d},()=>positive(r,d)),n=v.length,total=v.reduce((s,x)=>s+x,0),sq=v.reduce((s,x)=>s+x*x,0),variance=q(sq*n-total*total,n*n),z=approx(Math.sqrt(variance.n/variance.d));
 return out('Calcule l’écart type de cette série statistique, arrondi au centième.',Array.from({length:n},(_,i)=>'valeur '+(i+1)).join('|'),v,'Calcule la différence entre la moyenne des carrés et le carré de la moyenne, puis '+M('σ = √V')+'.',[eq('Moyenne = '+fr(total,n)),eq('Moyenne des carrés = '+fr(sq,n)),eq('V = '+F(variance)),M('σ ≈ '+fmt(z))+'.'],N(z,'Écart type'));
});
def('inequation','Résoudre une inéquation affine','raisonner',(r,d)=>{
 const a=nz(r,d),x=signed(r,d),b=signed(r,d),c=a*x+b;
 return out('Résous '+M('ax + b ≥ c')+' dans ℝ. Choisis l’ensemble des solutions.','a|b|c',[a,b,c],'En divisant par un nombre négatif, inverse le sens de l’inégalité.',[eq('ax ≥ '+fmt(c-b)),a<0?'a est négatif : le sens de l’inégalité change.':'a est positif : le sens de l’inégalité est conservé.',eq('x '+(a<0?'≤':'≥')+' '+fmt(x))],intervals(x,a<0));
});
def('encadrement','Transformer un encadrement','raisonner',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),l=signed(r,d),u=l+positive(r,d),x=a*l+b,y=a*u+b;
 return out('Sachant que '+M('l ≤ x ≤ u')+', donne les bornes de l’encadrement de '+M('ax + b')+'.','a|b|l|u',[a,b,l,u],'Attention au signe de a : les bornes s’inversent si a est négatif.',[eq('al + b = '+fmt(x)),eq('au + b = '+fmt(y)),eq(Math.min(x,y)+' ≤ ax + b ≤ '+Math.max(x,y))],pair(Math.min(x,y),Math.max(x,y),'Borne inférieure','Borne supérieure'));
});
def('affine','Déterminer une fonction affine','representer',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),x=signed(r,d),y=x+positive(r,d),u=a*x+b,v=a*y+b;
 return out('La courbe représentative de la fonction affine '+M('f(x) = ax + b')+' passe par les points '+M('(x₁ ; y₁)')+' et '+M('(x₂ ; y₂)')+'. Détermine a et b.','x₁|y₁|x₂|y₂',[x,u,y,v],'Calcule le coefficient directeur (variation des ordonnées divisée par celle des abscisses).',[eq('a = '+fr(v-u,y-x)+' = '+fmt(a)),eq('b = '+fmt(u)+' − '+par(a)+' × '+par(x)+' = '+fmt(b))],pair(a,b));
});
def('affine-zero','Trouver le zéro d’une fonction affine','calculer',(r,d)=>{
 const a=nz(r,d),b=nz(r,d);
 return out('Pour '+M('f(x) = ax + b')+', trouve le réel x pour lequel f(x)=0.','a|b',[a,b],'Résous '+M('ax = −b')+'.',[eq('ax = '+fmt(-b)),eq('x = '+fr(-b,a))],N(q(-b,a),'Abscisse du zéro','fraction'));
});
def('extremum','Lire un extremum à partir des variations','representer',(r,d)=>{
 const a=signed(r,d),b=a+positive(r,d,2),c=b+positive(r,d,2),v=signed(r,d),l=v+positive(r,d),u=v+positive(r,d);
 return out('Sur '+M('[a ; c]')+', f est strictement décroissante sur '+M('[a ; b]')+' puis strictement croissante sur '+M('[b ; c]')+'. On connaît f(a), f(b) et f(c). Donne l’abscisse et la valeur du minimum.','a|b|c|f(a)|f(b)|f(c)',[a,b,c,l,v,u],'La décroissance puis la croissance situent le minimum au changement de variation.',[eq('f(a) = '+fmt(l)+' ; f(b) = '+fmt(v)+' ; f(c) = '+fmt(u)),'Sur chacun des deux intervalles, la valeur en b est la plus petite.',eq('Minimum : '+fmt(v)+' atteint en '+fmt(b))],pair(b,v,'Abscisse','Minimum'));
});
def('monotonie','Comparer des images par monotonie','raisonner',(r,d)=>{
 const a=signed(r,d),b=a+positive(r,d),s=r.pick([-1,1]);
 return out('f est strictement '+(s>0?'croissante':'décroissante')+' sur ℝ. Compare '+M('f(a)')+' et '+M('f(b)')+'.','a|b',[a,b],'Une fonction strictement décroissante renverse les inégalités strictes ; une fonction strictement croissante les conserve.',[eq(fmt(a)+' < '+fmt(b)),eq('f(a) '+(s>0?'<':'>')+' f(b)')],C(s>0?'<':'>',['<','=','>']));
});
def('valeur-distance','Calculer une distance sur la droite réelle','calculer',(r,d)=>{
 const a=signed(r,d),b=signed(r,d);return out('Calcule la distance entre les réels a et b.','a|b',[a,b],'La distance est la valeur absolue de leur différence.',[eq('a − b = '+fmt(a-b)),eq('|'+fmt(a-b)+'| = '+Math.abs(a-b))],N(Math.abs(a-b)));
});
def('valeur-solutions','Déterminer un intervalle à l’aide de la valeur absolue','raisonner',(r,d)=>{
 const a=signed(r,d),b=positive(r,d);return out('Résous '+M('|x − a| ≤ b')+' dans ℝ. Donne les bornes de l’intervalle fermé des solutions.','a|b',[a,b],'Le réel x est à une distance de a inférieure ou égale à b.',[eq('a − b = '+fmt(a)+' − '+b+' = '+fmt(a-b)),eq('a + b = '+fmt(a)+' + '+b+' = '+fmt(a+b)),eq('Ensemble des solutions : ['+fmt(a-b)+' ; '+fmt(a+b)+']')],pair(a-b,a+b,'Borne inférieure','Borne supérieure'));
});
def('reference','Calculer une image par une fonction de référence','calculer',(r,d)=>{
 const x=nz(r,d),k=r.pick([0,1,2]),v=k===0?q(x*x):k===1?q(1,x):q(x*x*x);
 return out('Calcule '+M(k===0?'x²':k===1?'1/x':'x³')+'.','x',[x],'Utilise la définition de la fonction de référence.',[eq((k===0?par(x)+'²':k===1?'1/('+fmt(x)+')':par(x)+'³')+' = '+F(v))],N(v,'Valeur exacte','fraction'));
});
def('reference-racine','Calculer ou encadrer une racine','calculer',(r,d)=>{
 const a=positive(r,d,2),n=a*a+r.int(1,2*a);return out('Encadre '+M('√n')+' par deux entiers consécutifs.','n',[n],'Cherche les deux carrés parfaits consécutifs qui entourent n.',[eq(a*a+' < '+n+' < '+(a+1)**2),eq(a+' < √'+n+' < '+(a+1))],pair(a,a+1,'Petit entier','Grand entier'));
});
def('signe-produit','Déterminer le signe d’un produit','raisonner',(r,d)=>{
 const a=signed(r,d),b=a+positive(r,d),x=r.pick([a,b,signed(r,d)]),v=(x-a)*(x-b);
 return out('Détermine le signe de '+M('(x − a)(x − b)')+' pour '+M('x = t')+'.','a|b|t',[a,b,x],'Détermine le signe de chaque facteur, puis applique la règle des signes.',[eq('t − a = '+fmt(x-a)),eq('t − b = '+fmt(x-b)),eq('Produit = '+fmt(v))],signChoice(v));
});
def('signe-quotient','Déterminer le signe d’un quotient','raisonner',(r,d)=>{
 const a=signed(r,d),b=a+positive(r,d),x=r.pick([a,b,signed(r,d)]),v=(x-a)*(x-b),s=x===b?'Non défini':sgn(v);
 return out('Pour '+M('x = t')+', le quotient '+M('(x − a)/(x − b)')+' est-il défini ? Si oui, quel est son signe ?','a|b|t',[a,b,x],'Vérifie d’abord que le dénominateur est non nul.',[eq('t − a = '+fmt(x-a)),eq('t − b = '+fmt(x-b)),x===b?'Le dénominateur est nul : le quotient n’est pas défini.':'Numérateur et dénominateur donnent un quotient '+s.toLowerCase()+'.'],C(s,['Strictement positif','Nul','Strictement négatif','Non défini']));
});
// Géométrie plane : coordonnées, normes, droites et produit scalaire.
def('vect-somme','Additionner deux vecteurs','representer',(r,d)=>{
 const a=signed(r,d),b=signed(r,d),c=signed(r,d),e=signed(r,d);
 return out('Les vecteurs u⃗ et v⃗ ont pour coordonnées '+M('(a ; b)')+' et '+M('(c ; d)')+'. Donne les coordonnées de u⃗ + v⃗.','a|b|c|d',[a,b,c,e],'Additionne les premières coordonnées entre elles, puis les secondes.',[eq(fmt(a)+' + '+par(c)+' = '+fmt(a+c)),eq(fmt(b)+' + '+par(e)+' = '+fmt(b+e))],pair(a+c,b+e,'Abscisse','Ordonnée'));
});
def('vect-chasles','Calculer les coordonnées d’un vecteur entre deux points','representer',(r,d)=>{
 const a=signed(r,d),b=signed(r,d),c=signed(r,d),e=signed(r,d);
 return out('Dans un repère du plan, soient les points '+M('A(a ; b)')+' et '+M('B(c ; d)')+'. Donne les coordonnées du vecteur '+M('vec{AB}')+'.','a|b|c|d',[a,b,c,e],'Soustrais les coordonnées de A à celles de B.',[eq('c − a = '+fmt(c-a)),eq('d − b = '+fmt(e-b))],pair(c-a,e-b,'Abscisse','Ordonnée'));
});
def('distance','Calculer une distance dans un repère orthonormé','calculer',(r,d)=>{
 const a=signed(r,d),b=signed(r,d),c=signed(r,d),e=signed(r,d),v=(c-a)**2+(e-b)**2,z=approx(Math.sqrt(v),1);
 return out('Dans un repère orthonormé, calcule la distance entre '+M('A(a ; b)')+' et '+M('B(c ; d)')+', arrondie au dixième.','a|b|c|d',[a,b,c,e],'La distance AB est la racine carrée de la somme des carrés des différences de coordonnées.',[eq('AB² = ('+fmt(c-a)+')² + ('+fmt(e-b)+')² = '+v),M('AB = √'+v+' ≈ '+fmt(z))+'.'],N(z));
});
def('milieu','Déterminer les coordonnées d’un milieu','representer',(r,d)=>{
 const a=signed(r,d),b=signed(r,d),c=signed(r,d),e=signed(r,d);
 return out('Dans un repère du plan, donne les coordonnées du milieu de [AB], avec '+M('A(a ; b)')+' et '+M('B(c ; d)')+'.','a|b|c|d',[a,b,c,e],'Calcule la moyenne des abscisses et la moyenne des ordonnées.',[eq('xM = '+fr(a+c,2)),eq('yM = '+fr(b+e,2))],pair(q(a+c,2),q(b+e,2),'Abscisse','Ordonnée'));
});
def('determinant','Calculer le déterminant de deux vecteurs','calculer',(r,d)=>{
 const a=signed(r,d),b=signed(r,d),c=signed(r,d),e=signed(r,d);
 return out('Calcule le déterminant de '+M('u⃗(a ; b)')+' et '+M('v⃗(c ; d)')+'.','a|b|c|d',[a,b,c,e],'Le déterminant est '+M('ad − bc')+'.',[eq('det(u⃗ ; v⃗) = '+par(a)+' × '+par(e)+' − '+par(b)+' × '+par(c)),eq('det(u⃗ ; v⃗) = '+fmt(a*e-b*c))],N(a*e-b*c));
});
def('colineaire','Déterminer une coordonnée pour obtenir la colinéarité','raisonner',(r,d)=>{
 const a=nz(r,d),b=nz(r,d),c=nz(r,d);return out('Pour quelle valeur de d les vecteurs '+M('u⃗(a ; b)')+' et '+M('v⃗(c ; d)')+' sont-ils colinéaires ?','a|b|c',[a,b,c],'Le déterminant doit être nul.',[eq('ad − bc = 0'),eq(a+'d = '+fmt(b*c)),eq('d = '+fr(b*c,a))],N(q(b*c,a),'d','fraction'));
});
def('directeur','Déterminer un vecteur directeur d’une droite','representer',(r,d)=>{
 const a=nz(r,d),b=nz(r,d),c=signed(r,d),x=nz(r,d);return out('La droite a pour équation '+M('ax + by + c = 0')+'. Un vecteur directeur u⃗ a pour abscisse t. Calcule son ordonnée.','a|b|c|t',[a,b,c,x],'Un vecteur directeur de la droite est '+M('(b ; −a)')+'. Les vecteurs directeurs sont colinéaires.',[eq('det((b ; −a),(t ; y)) = by + at = 0'),eq('y = '+fr(-a*x,b))],N(q(-a*x,b),'Ordonnée','fraction'));
});
def('droites-intersection','Calculer le point d’intersection de deux droites','raisonner',(r,d)=>{
 const a=nz(r,d),c=a+positive(r,d),x=signed(r,d),y=signed(r,d),b=y-a*x,e=y-c*x;
 return out('Détermine les coordonnées de l’intersection des droites '+M('y = ax + b')+' et '+M('y = cx + d')+'.','a|b|c|d',[a,b,c,e],'Égalise les deux expressions de y puis calcule y.',[eq('(a − c)x = d − b'),eq('x = '+fr(e-b,a-c)+' = '+fmt(x)),eq('y = '+fmt(a*x+b))],pair(x,y,'Abscisse','Ordonnée'));
});
def('scalaire','Calculer un produit scalaire','calculer',(r,d)=>{
 const a=signed(r,d),b=signed(r,d),c=signed(r,d),e=signed(r,d);
 return out('Dans un repère orthonormé, calcule '+M('u⃗ · v⃗')+' avec '+M('u⃗(a ; b)')+' et '+M('v⃗(c ; d)')+'.','a|b|c|d',[a,b,c,e],'Multiplie les coordonnées correspondantes puis additionne les produits.',[eq('u⃗ · v⃗ = '+par(a)+' × '+par(c)+' + '+par(b)+' × '+par(e)),eq('u⃗ · v⃗ = '+fmt(a*c+b*e))],N(a*c+b*e));
});
def('orthogonal','Déterminer une coordonnée pour obtenir l’orthogonalité','raisonner',(r,d)=>{
 const a=nz(r,d),b=nz(r,d),c=nz(r,d);return out('Dans un repère orthonormé, pour quelle valeur de d les vecteurs '+M('u⃗(a ; b)')+' et '+M('v⃗(c ; d)')+' sont-ils orthogonaux ?','a|b|c',[a,b,c],'Le produit scalaire doit être nul.',[eq('ac + bd = 0'),eq(b+'d = '+fmt(-a*c)),eq('d = '+fr(-a*c,b))],N(q(-a*c,b),'d','fraction'));
});
def('alkashi','Calculer une longueur par la formule d’Al-Kashi','raisonner',(r,d)=>{
 const a=positive(r,d,2),b=positive(r,d,2),t=r.pick([60,90,120]),v=a*a+b*b-2*a*b*(t===60?.5:t===120?-.5:0),z=approx(Math.sqrt(v),1);
 return out('Dans un triangle ABC, AB = a et AC = b (en cm), l’angle BAC mesure t degrés. Calcule BC au dixième de cm près.','a|b|t',[a,b,t],'Al-Kashi : '+M('BC² = AB² + AC² − 2AB × AC × cos(∠BAC)')+'.',[eq('BC² = '+a+'² + '+b+'² − 2 × '+a+' × '+b+' × cos('+t+'°)'),eq('BC² = '+v),M('BC ≈ '+fmt(z)+' cm')+'.'],N(z,'Longueur en cm'));
});
def('angle-scalaire','Calculer un angle à partir d’un produit scalaire','calculer',(r,d)=>{
 const a=positive(r,d,2),b=positive(r,d,2),p=r.int(-a*b+1,a*b-1),z=approx(Math.acos(p/(a*b))*180/Math.PI,0);
 return out('Deux vecteurs non nuls ont pour normes a et b, et pour produit scalaire p. Calcule leur angle non orienté au degré près.','a|b|p',[a,b,p],'Utilise '+M('cos(θ) = p/(ab)')+', avec θ compris entre 0° et 180°.',[eq('cos(θ) = '+fr(p,a*b)),M('θ ≈ '+fmt(z)+'°')+'.'],N(z,'Angle en degrés'));
});
def('normale','Déterminer une équation de droite à partir d’un vecteur normal','representer',(r,d)=>{
 const a=nz(r,d),b=nz(r,d),u=signed(r,d),v=signed(r,d),c=-a*u-b*v;return out('Dans un repère orthonormé du plan, une droite a pour vecteur normal '+M('n⃗(a ; b)')+' et passe par le point '+M('A(u ; v)')+'. Détermine le coefficient c de son équation '+M('ax+by+c=0')+'.','a|b|u|v',[a,b,u,v],'Le point A doit vérifier l’équation de la droite.',[eq('au+bv+c=0'),eq('c = −au−bv = '+fmt(c))],N(c,'Coefficient c'));
});
def('cercle','Déterminer le centre et le rayon d’un cercle','representer',(r,d)=>{
 const a=signed(r,d),b=signed(r,d),radius=positive(r,d,2),c=-2*a,e=-2*b,f=a*a+b*b-radius*radius;
 return out('Dans un repère orthonormé, le cercle a pour équation '+M('x² + y² + Ax + By + C = 0')+'. Donne les coordonnées du centre et le rayon.','A|B|C',[c,e,f],'Complète les carrés : centre '+M('(−A/2 ; −B/2)')+' et '+M('rayon² = (A/2)² + (B/2)² − C')+'.',[eq('Centre = '+xy(a,b)),eq('R² = '+a*a+' + '+b*b+' − '+par(f)+' = '+radius*radius),eq('R = '+radius)],tuple([a,b,radius],['Abscisse du centre','Ordonnée du centre','Rayon']));
});
// Probabilités et statistiques : fréquences, lois, échantillons, ajustements.
const counts=(r,d)=>[positive(r,d),positive(r,d),positive(r,d),positive(r,d)];
for(const [id,title,conditional] of [['croise-marginale','Calculer une fréquence marginale',false],['croise-conditionnelle','Calculer une fréquence conditionnelle',true]])def(id,title,'chercher',(r,d)=>{
 const [a,b,c,e]=counts(r,d),n=conditional?a+b:a+b+c+e,k=conditional?a:a+c;
 return out('Une enquête comporte deux groupes A et B. Dans A, p personnes répondent oui et q non. Dans B, r personnes répondent oui et s non. Calcule la fréquence des oui '+(conditional?'parmi le groupe A.':'parmi toutes les personnes.'),'p|q|r|s',[a,b,c,e],'Identifie la population de référence et le nombre de réponses oui.',[eq('Effectif de référence = '+n),eq('Nombre de oui = '+k),eq('Fréquence = '+fr(k,n))],num(k,'Fréquence exacte',n));
});
def('union','Calculer la probabilité d’une réunion','calculer',(r,d)=>{
 const [a,b,c,e]=counts(r,d),n=a+b+c+e;
 return out('Dans une population de n personnes, a appartiennent à un groupe A, b à un groupe B et c aux deux groupes. On choisit une personne au hasard, toutes étant équiprobables. On note aussi A et B les événements correspondant à l’appartenance à ces groupes. Calcule '+M('P(A ∪ B)')+'.','n|a|b|c',[n,a+c,b+c,c],'Compte les personnes de A ou de B, sans compter deux fois leur intersection.',[eq('Card(A ∪ B) = '+(a+c)+' + '+(b+c)+' − '+c+' = '+(a+b+c)),eq('P(A ∪ B) = '+fr(a+b+c,n))],prob(a+b+c,n));
});
def('deux-essais','Calculer la probabilité de deux succès indépendants','modeliser',(r,d)=>{
 const den=[20,50,100][d],a=r.int(1,den-1);return out('On répète deux fois, de façon indépendante, la même épreuve de Bernoulli de probabilité de succès p. Calcule la probabilité de deux succès.','p',[q(a,den)],'Dans l’arbre pondéré, multiplie les probabilités des deux branches de succès.',[eq('P = '+fr(a,den)+' × '+fr(a,den)),eq('P = '+fr(a*a,den*den))],prob(a*a,den*den));
});
def('conditionnelle','Calculer une probabilité conditionnelle','calculer',(r,d)=>{
 const [a,b,c,e]=counts(r,d),n=a+b+c+e;
 return out('Dans un groupe de n élèves, a pratiquent un sport (événement A) et c pratiquent à la fois un sport et un instrument. On note B l’événement « jouer d’un instrument ». On choisit un élève au hasard parmi ceux qui pratiquent un sport, tous ces élèves ayant la même probabilité d’être choisis. Quelle est la probabilité qu’il joue aussi d’un instrument ?','n|a|c',[n,a+b,a],'On restreint la population de référence aux élèves qui pratiquent un sport.',[eq('P(A) = '+fr(a+b,n)),eq('P(A ∩ B) = '+fr(a,n)),eq('P_A(B) = P(A ∩ B)/P(A) = '+fr(a,a+b))],prob(a,a+b));
});
def('totale','Utiliser la formule des probabilités totales','modeliser',(r,d)=>{
 const a=rnd10(r,d),b=rnd10(r,d),c=rnd10(r,d),n=a*b+(10-a)*c;
 return out('On connaît P(A)=p, P(B sachant A)=q et P(B sachant non A)=r. Calcule P(B).','p|q|r',[q(a,10),q(b,10),q(c,10)],'Les événements A et son contraire sont incompatibles et couvrent toutes les issues.',[eq('P(B) = p × q + (1 − p) × r'),eq('P(B) = '+fr(a*b,100)+' + '+fr((10-a)*c,100)+' = '+fr(n,100))],prob(n,100));
});
def('independance','Vérifier l’indépendance de deux événements','raisonner',(r,d)=>{
 const a=rnd10(r,d),b=rnd10(r,d),mn=Math.max(0,10*(a+b-10)),mx=10*Math.min(a,b),c=r.pick([a*b,a*b,r.int(mn,mx)]);
 return out('Les événements A et B ont '+M('P(A)=p ; P(B)=q ; P(A ∩ B)=r')+'. Sont-ils indépendants ?','p|q|r',[q(a,10),q(b,10),q(c,100)],'Compare P(A ∩ B) avec P(A) × P(B).',[eq('p × q = '+fr(a*b,100)),eq('r = '+fr(c,100)),a*b===c?'Les probabilités sont égales : indépendance.':'Elles diffèrent : les événements ne sont pas indépendants.'],yn(a*b===c));
});
def('bayes','Calculer une probabilité par la formule de Bayes','modeliser',(r,d)=>{
 const a=rnd10(r,d),b=rnd10(r,d),c=rnd10(r,d),n=a*b+(10-a)*c;
 return out('On connaît P(A)=p, P(B sachant A)=q, P(B sachant non A)=r. Calcule P(A sachant B).','p|q|r',[q(a,10),q(b,10),q(c,10)],'Calcule P(B) par la formule des probabilités totales puis P(A∩B)/P(B).',[eq('P(A ∩ B) = '+fr(a*b,100)),eq('P(B) = '+fr(n,100)),eq('P_B(A) = P(A ∩ B)/P(B) = '+fr(a*b,n))],prob(a*b,n));
});
def('esperance','Calculer une espérance','calculer',(r,d)=>{
 const a=signed(r,d),b=a+positive(r,d),p=rnd10(r,d),v=a*p+b*(10-p);
 return out('Une variable aléatoire X prend la valeur a avec probabilité p et b avec probabilité 1−p. Calcule E(X).','a|b|p',[a,b,q(p,10)],'Multiplie chaque valeur par sa probabilité puis additionne.',[eq('E(X) = a × p + b × (1 − p)'),eq('E(X) = '+fr(v,10))],num(v,'Espérance',10));
});
def('variance','Calculer la variance d’une variable aléatoire','calculer',(r,d)=>{
 const a=signed(r,d),b=a+positive(r,d),p=rnd10(r,d),e=a*p+b*(10-p),s=a*a*p+b*b*(10-p),v=10*s-e*e;
 return out('La variable aléatoire X prend la valeur a avec la probabilité p et la valeur b avec la probabilité 1−p. Calcule sa variance exacte.','a|b|p',[a,b,q(p,10)],'Utilise '+M('V(X) = E(X²) − E(X)²')+'.',[eq('E(X) = '+fr(e,10)),eq('E(X²) = '+fr(s,10)),eq('V(X) = '+fr(s,10)+' − ('+fr(e,10)+')² = '+fr(v,100))],num(v,'Variance',100));
});
def('echantillon','Calculer une moyenne d’échantillon','calculer',(r,d)=>{
 const v=Array.from({length:4+d},()=>signed(r,d)),s=v.reduce((a,b)=>a+b,0),n=v.length;
 return out('Voici les observations d’un échantillon. Calcule la moyenne exacte.',Array.from({length:n},(_,i)=>'observation '+(i+1)).join('|'),v,'Additionne les observations puis divise par l’effectif.',[eq('Somme = '+fmt(s)),eq('Effectif = '+n),eq('Moyenne = '+fr(s,n))],num(s,'Moyenne exacte',n));
});
def('simulation','Extraire une fréquence dans un échantillon simulé','chercher',(r,d)=>{
 const n=6+2*d,v=Array.from({length:n},()=>r.int(1,6)),t=r.int(2,5),k=v.filter(x=>x>=t).length;
 return out('Un programme simule des lancers de dé. Le seuil t et les résultats des lancers sont donnés ci-dessous. Calcule la fréquence des lancers dont la valeur est supérieure ou égale à t.',['t',...Array.from({length:n},(_,i)=>'tirage '+(i+1))].join('|'),[t,...v],'Compte uniquement les valeurs qui satisfont le critère, puis divise par le nombre de lancers.',[eq('Nombre de lancers retenus = '+k),eq('Nombre de lancers = '+n),eq('Fréquence = '+fr(k,n))],num(k,'Fréquence exacte',n));
});
def('mayer','Déterminer une droite passant par deux points moyens','representer',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),x=signed(r,d),y=x+positive(r,d,2),u=a*x+b,v=a*y+b;
 return out('Les deux points moyens d’un nuage sont '+M('G₁(x₁ ; y₁)')+' et '+M('G₂(x₂ ; y₂)')+'. Détermine les coefficients m et p de la droite de Mayer '+M('y = mx + p')+'.','x₁|y₁|x₂|y₂',[x,u,y,v],'La droite de Mayer passe par les deux points moyens.',[eq('m = '+fr(v-u,y-x)+' = '+fmt(a)),eq('p = '+fmt(u)+' − '+par(a)+' × '+par(x)+' = '+fmt(b))],pair(a,b,'m','p'));
});
def('ajustement','Faire une prévision à l’aide d’un ajustement affine','modeliser',(r,d)=>{
 const a=positive(r,d),b=positive(r,d),x=positive(r,d,2);return out('Un ajustement affine de ventes est '+M('y = ax + b')+' pour un rang annuel x. Quel nombre le modèle prévoit-il au rang t ?','a|b|t',[a,b,x],'Une prévision est la valeur du modèle à l’abscisse donnée.',[eq('y = '+a+' × '+x+' + '+b+' = '+(a*x+b)),'Il s’agit d’une estimation du modèle, pas d’une observation.'],N(a*x+b));
});
def('binomiale','Calculer une probabilité binomiale','calculer',(r,d)=>{
 const n=r.int(3,5+d),k=r.int(0,n),p=rnd10(r,d),c=bin(n,k),z=q(c*p**k*(10-p)**(n-k),10**n);
 return out('X suit une loi binomiale de paramètres n et p. Calcule '+M('P(X = k)')+' exactement.','n|p|k',[n,q(p,10),k],'Utilise le nombre de choix de k succès parmi n, puis multiplie les probabilités.',[eq('C(n,k) = '+c),eq('P(X=k) = '+c+' × ('+fr(p,10)+')^'+k+' × ('+fr(10-p,10)+')^'+(n-k)),eq('P(X=k) = '+F(z))],N(z,'Probabilité exacte','fraction'));
});
def('au-moins-un','Calculer la probabilité d’au moins un succès','modeliser',(r,d,level)=>{
 const n=r.int(2,level==='1reES'?Math.min(4,3+d):4+d),p=rnd10(r,d),den=10**n,z=den-(10-p)**n;
 return out('On répète n fois, de façon indépendante, une épreuve de Bernoulli de probabilité de succès p. Calcule la probabilité d’au moins un succès.','n|p',[n,q(p,10)],'L’événement contraire de « obtenir au moins un succès » est « n’obtenir aucun succès ».',[eq('P(aucun) = ('+fr(10-p,10)+')^'+n+' = '+fr((10-p)**n,den)),eq('P(au moins un) = 1 − '+fr((10-p)**n,den)+' = '+fr(z,den))],prob(z,den));
});
def('uniforme-discrete','Calculer l’espérance d’une loi uniforme discrète','calculer',(r,d)=>{
 const b=r.int(2,25+20*d);return out('X suit la loi uniforme sur les entiers de 1 à n inclus. Calcule E(X).','n',[b],'Les extrêmes se compensent deux à deux ; l’espérance est leur moyenne.',[eq('Nombre de valeurs = '+b),eq('E(X) = (1 + '+b+')/2 = '+fr(1+b,2))],num(1+b,'Espérance',2));
});
def('loi-geo','Calculer une probabilité de premier succès','calculer',(r,d)=>{
 const k=r.int(1,5+d),p=rnd10(r,d);return out('On répète des épreuves de Bernoulli identiques et indépendantes, de probabilité de succès p. X est le rang du premier succès (à partir de 1). Calcule '+M('P(X = k)')+'.','p|k',[q(p,10),k],'Il faut k−1 échecs suivis d’un succès.',[eq('P(X=k) = (1−p)^(k−1) × p'),eq('P(X=k) = '+fr((10-p)**(k-1)*p,10**k))],prob((10-p)**(k-1)*p,10**k));
});
def('loi-geo-moyenne','Calculer l’espérance d’un temps d’attente géométrique','calculer',(r,d)=>{
 const p=r.int(1,9+10*d),den=10*(d+1);return out('X est le rang du premier succès dans une suite d’épreuves de Bernoulli identiques et indépendantes, de probabilité de succès p. Calcule E(X).','p',[q(p,den)],'L’espérance de la loi géométrique sur ℕ* est 1/p.',[eq('E(X) = 1/('+fr(p,den)+') = '+fr(den,p))],num(den,'Espérance',p));
});
def('uniforme-continue','Calculer une probabilité pour une loi uniforme continue','calculer',(r,d)=>{
 const a=positive(r,d),b=a+positive(r,d,3),t=r.int(a+1,b-1);
 return out('X suit la loi uniforme sur '+M('[a ; b]')+'. Calcule '+M('P(X ≤ t)')+'.','a|b|t',[a,b,t],'Rapporte la longueur favorable à la longueur totale.',[eq('t − a = '+(t-a)),eq('b − a = '+(b-a)),eq('P(X≤t) = '+fr(t-a,b-a))],prob(t-a,b-a));
});
def('loi-expo','Calculer une probabilité pour une loi exponentielle','calculer',(r,d)=>{
 const a=r.int(1,5+d),t=r.int(1,5+d),lambda=q(a,10),z=approx(Math.exp(-a*t/10),3);
 return out('X suit la loi exponentielle de paramètre λ (strictement positif). Calcule '+M('P(X > t)')+' au millième près.','λ|t',[lambda,t],'Pour une variable de loi exponentielle de paramètre λ, et pour t ≥ 0, on a P(X > t) = exp(−λt).',[eq('−λt = '+fmt(q(-a*t,10))),M('P(X>t) = exp('+fmt(q(-a*t,10))+') ≈ '+fmt(z))+'.'],N(z,'Probabilité arrondie'));
});
// Suites, second degré, dérivation et fonctions transcendantes.
def('quadratique-canonique','Déterminer la forme canonique','calculer',(r,d)=>{
 const a=nz(r,d),h=signed(r,d),k=signed(r,d),b=-2*a*h,c=a*h*h+k;
 return out('Écris '+M('f(x)=ax²+bx+c')+' sous la forme '+M('a(x − α)² + β')+'. Donne α et β.','a|b|c',[a,b,c],'Calcule '+M('α = −b/(2a)')+', puis '+M('β = f(α)')+'.',[eq('α = −b/(2a) = '+fr(-b,2*a)+' = '+fmt(h)),eq('β = '+fmt(a*h*h)+' + '+par(b*h)+' + '+par(c)+' = '+fmt(k))],pair(h,k,'α','β'));
});
def('quadratique-sommet','Déterminer le sommet d’une parabole factorisée','raisonner',(r,d)=>{
 const a=nz(r,d),x=signed(r,d),y=x+positive(r,d),h=q(x+y,2),k=q(-a*(y-x)**2,4);
 return out('La parabole représente '+M('f(x)=a(x − r)(x − s)')+'. Détermine les coordonnées de son sommet.','a|r|s',[a,x,y],'L’abscisse du sommet est la moyenne des deux racines ; calcule ensuite son image par f.',[eq('α = ('+fmt(x)+' + '+par(y)+')/2 = '+F(h)),eq('β = '+par(a)+' × ('+F(h)+' − '+par(x)+') × ('+F(h)+' − '+par(y)+') = '+F(k))],pair(h,k,'Abscisse du sommet','Ordonnée du sommet'));
});
def('discriminant','Calculer un discriminant','calculer',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),c=signed(r,d),z=b*b-4*a*c;return out('Calcule le discriminant du trinôme '+M('ax² + bx + c')+'.','a|b|c',[a,b,c],'Utilise '+M('Δ = b² − 4ac')+'.',[eq('b² = '+b*b),eq('4ac = '+fmt(4*a*c)),eq('Δ = '+fmt(b*b)+' − '+par(4*a*c)+' = '+fmt(z))],N(z,'Discriminant'));
});
def('racines-second-degre','Résoudre une équation du second degré','calculer',(r,d)=>{
 const a=nz(r,d),x=signed(r,d),y=x+positive(r,d),b=-a*(x+y),c=a*x*y,delta=b*b-4*a*c;
 return out('Résous '+M('ax² + bx + c = 0')+' ; donne les deux racines dans l’ordre croissant.','a|b|c',[a,b,c],'Calcule Δ puis '+M('(−b ± √Δ)/(2a)')+'.',[eq('Δ = '+par(b)+'² − 4 × '+par(a)+' × '+par(c)+' = '+delta+' > 0'),eq('√Δ = '+Math.sqrt(delta)),eq('x₁ = ('+fmt(-b)+' − '+Math.sqrt(delta)+')/('+fmt(2*a)+') = '+fr(-b-Math.sqrt(delta),2*a)),eq('x₂ = ('+fmt(-b)+' + '+Math.sqrt(delta)+')/('+fmt(2*a)+') = '+fr(-b+Math.sqrt(delta),2*a)),eq('L’ensemble des solutions, écrit dans l’ordre croissant : '+fmt(x)+' ; '+fmt(y))],pair(x,y,'Petite racine','Grande racine'));
});
def('suite-explicite','Calculer un terme d’une suite explicite','calculer',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),c=signed(r,d),n=positive(r,d);return out('La suite est définie par '+M('uₙ = an² + bn + c')+'. Calcule le terme de rang k.','a|b|c|k',[a,b,c,n],'Remplace n par k dans la formule explicite.',[eq('uₖ = '+par(a)+' × '+n+'² + '+par(b)+' × '+n+' + '+par(c)),eq('uₖ = '+fmt(polyVal(a,b,c,n)))],N(polyVal(a,b,c,n)));
});
def('suite-recurrence','Calculer un terme à partir d’une récurrence','calculer',(r,d)=>{
 const u=signed(r,d),a=r.pick([-2,-1,1,2,3]),b=signed(r,d),n=r.int(2,4+d);let x=u;const steps=[];for(let i=0;i<n;i++){steps.push(eq('u'+String(i+1).replace(/\d/g,c=>'₀₁₂₃₄₅₆₇₈₉'[Number(c)])+' = '+par(a)+' × '+par(x)+' + '+par(b)+' = '+fmt(a*x+b)));x=a*x+b;}
 return out('On définit une suite par '+M('u₀ = v ; uₙ₊₁ = auₙ + b')+'. Calcule uₖ.','v|a|b|k',[u,a,b,n],'À chaque rang, utilise uniquement le terme précédent.',steps,N(x));
});
def('arithmetique','Calculer un terme d’une suite arithmétique','calculer',(r,d)=>{
 const v=signed(r,d),a=nz(r,d),k=positive(r,d);return out('Une suite arithmétique a pour premier terme u₀=v et pour raison r. Calcule uₖ.','v|r|k',[v,a,k],'Utilise '+M('uₖ = u₀ + kr')+'.',[eq('uₖ = '+fmt(v)+' + '+k+' × '+par(a)),eq('uₖ = '+fmt(v+k*a))],N(v+k*a));
});
def('geometrique','Calculer un terme d’une suite géométrique','calculer',(r,d)=>{
 const v=positive(r,d),a=r.pick([2,3,-2]),k=r.int(2,4+d);return out('Une suite géométrique a pour premier terme u₀=v et pour raison q. Calcule uₖ.','v|q|k',[v,a,k],'Utilise '+M('uₖ = v × qᵏ')+'.',[eq('uₖ = '+v+' × '+par(a)+'^'+k),eq('uₖ = '+fmt(v*a**k))],N(v*a**k));
});
def('seuil-lineaire','Résoudre un problème de seuil linéaire','modeliser',(r,d)=>{
 const v=positive(r,d),a=positive(r,d,2),k=positive(r,d,2),t=v+a*k-r.int(0,a-1),n=Math.ceil((t-v)/a);
 return out('Un compteur vaut v au départ, puis augmente de r à chaque jour. Au bout de combien de jours atteint-il ou dépasse-t-il le seuil s pour la première fois ?','v|r|s',[v,a,t],'Résous '+M('v + nr ≥ s')+' pour un entier naturel n.',[eq('n ≥ '+fr(t-v,a)),eq('n minimal = '+n),eq(v+a*(n-1)+' < '+t+' ≤ '+(v+a*n))],N(n,'Nombre de jours'));
});
def('croissance-geo','Calculer une évolution à taux constant','modeliser',(r,d)=>{
 const v=positive(r,d)*100,p=r.int(1,9+3*d),k=r.int(2,4+d),z=q(Number((BigInt(v)*BigInt(100+p)**BigInt(k)*100n*2n+100n**BigInt(k))/(2n*100n**BigInt(k))),100);
 return out('Un montant initial v euros augmente de p % chaque année. Calcule le montant après k années, arrondi au centime.','v|p|k',[v,p,k],'Applique k fois le coefficient multiplicateur 1+p/100.',[eq('Coefficient = '+fmt(q(100+p,100))),M('Montant = '+v+' × ('+fmt(q(100+p,100))+')^'+k+' ≈ '+fmt(z)+' €')+'.'],N(z,'Montant en euros'));
});
def('taux-moyen','Calculer un taux d’évolution annuel moyen','modeliser',(r,d)=>{
 const k=r.int(2,4+d),p=r.int(5,20+d*5),z=approx(100*((1+p/100)**(1/k)-1),1);
 return out('Une quantité a augmenté de t % en k années. Calcule son taux annuel constant équivalent, en %, arrondi au dixième.','t|k',[p,k],'Le coefficient multiplicateur annuel est le coefficient global élevé à la puissance 1/k.',[eq('Coefficient global = '+fmt(q(100+p,100))),M('t annuel = 100 × (('+fmt(q(100+p,100))+')^(1/'+k+') − 1) ≈ '+fmt(z)+' %')+'.'],N(z,'Taux annuel en %'));
});
def('demi-vie','Calculer une quantité après plusieurs demi-vies','modeliser',(r,d)=>{
 const k=r.int(1,5+d),v=positive(r,d)*2**k,t=positive(r,d);return out('Une substance a une quantité initiale v mg et une demi-vie de h heures. Calcule la quantité restante après t heures.','v|h|t',[v,t,t*k],'Le nombre de demi-vies est t/h ; chaque demi-vie divise la quantité par 2.',[eq('t/h = '+k),eq('Quantité = '+v+' × (1/2)^'+k+' = '+(v/2**k)+' mg')],N(v/2**k,'Quantité en mg'));
});
def('taux-accroissement','Calculer un taux de variation','calculer',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),c=signed(r,d),x=signed(r,d),y=x+positive(r,d),u=polyVal(a,b,c,x),v=polyVal(a,b,c,y);
 return out('Soit '+M('f(x)=ax²+bx+c')+'. Calcule son taux de variation entre t et s.','a|b|c|t|s',[a,b,c,x,y],'Utilise '+M('(f(s)−f(t))/(s−t)')+'.',[eq('f(t) = '+fmt(u)+' ; f(s) = '+fmt(v)),eq('Taux = '+fr(v-u,y-x))],N(q(v-u,y-x),'Taux exact','fraction'));
});
def('tangente','Déterminer l’équation d’une tangente','calculer',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),c=signed(r,d),t=signed(r,d),m=2*a*t+b,p=polyVal(a,b,c,t)-m*t;
 return out('Soit '+M('f(x)=ax²+bx+c')+'. Détermine m et p de la tangente '+M('y=mx+p')+' en x=t.','a|b|c|t',[a,b,c,t],'La tangente a pour coefficient directeur f′(t) et passe par (t ; f(t)).',[eq('f′(x) = 2ax + b'),eq('m = '+fmt(m)),eq('f(t) = '+fmt(polyVal(a,b,c,t))),eq('p = f(t) − mt = '+fmt(p))],pair(m,p,'m','p'));
});
def('derivee-poly','Dériver un polynôme','calculer',(r,d)=>{
 const a=nz(r,d),b=nz(r,d),c=signed(r,d);return out('Pour '+M('f(x)=ax³+bx²+c')+', écris '+M('f′(x)=Ax²+Bx')+' et donne A et B.','a|b|c',[a,b,c],'Dérive terme à terme ; la dérivée d’une constante est nulle.',[eq('(ax³)′ = '+fmt(3*a)+'x²'),eq('(bx²)′ = '+fmt(2*b)+'x'),eq('f′(x) = '+fmt(3*a)+'x² + ('+fmt(2*b)+')x')],pair(3*a,2*b,'A','B'));
});
def('derivee-produit','Calculer une dérivée d’un produit en un point','calculer',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),c=nz(r,d),e=signed(r,d),t=signed(r,d),u=a*t+b,v=c*t+e,z=a*v+c*u;
 return out('Soit '+M('f(x)=(ax+b)(cx+d)')+'. Calcule f′(t).','a|b|c|d|t',[a,b,c,e,t],'Utilise '+M('(uv)′=u′v+uv′')+'.',[eq('u(t) = '+fmt(u)+' ; v(t) = '+fmt(v)),eq('f′(t) = '+par(a)+' × '+par(v)+' + '+par(c)+' × '+par(u)+' = '+fmt(z))],N(z));
});
def('degres-radians','Convertir une mesure en radians','representer',(r,d)=>{
 const a=r.int(-12-12*d,12+12*d)*15;return out('Convertis la mesure t degrés en radians, sous la forme '+M('kπ')+'. Donne la valeur exacte de k.','t',[a],'180° correspondent à π radians.',[eq('k = '+fr(a,180)),eq('Angle = ('+fr(a,180)+')π rad')],N(q(a,180),'Coefficient k','fraction'));
});
def('trigo-exacte','Calculer une valeur trigonométrique exacte','calculer',(r,d)=>{
 const k=r.int(-24-8*d,24+8*d),type=r.pick(['cos','sin']),j=mod(k+(type==='sin'?-3:0),12),opts=['−1','−√3/2','−1/2','0','1/2','√3/2','1'],cos=['1','√3/2','1/2','0','−1/2','−√3/2','−1','−√3/2','−1/2','0','1/2','√3/2'];
 // sin θ = cos(θ−π/2)
 return out('Donne la valeur exacte de '+M(type+'(kπ/6)')+'.','k',[k],'Retranche ou ajoute des tours complets (2π radians) et utilise le cercle trigonométrique.',[eq(k+' = 12 × '+par(Math.floor(k/12))+' + '+mod(k,12)),eq('kπ/6 = '+(Math.floor(k/12))+' × 2π + '+mod(k,12)+'π/6'),type==='sin'?'Sur le cercle trigonométrique, le sinus est l’ordonnée du point correspondant à l’angle.':'Sur le cercle trigonométrique, le cosinus est l’abscisse du point correspondant à l’angle.',eq(type+'(kπ/6) = '+cos[j])],C(cos[j],opts));
});
def('derivee-signe','Déterminer le signe de la dérivée','raisonner',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),t=signed(r,d),z=2*a*t+b;
 return out('Soit '+M('f(x)=ax²+bx')+'. Détermine le signe de f′(t).','a|b|t',[a,b,t],'Calcule f′(x)=2ax+b puis évalue en t.',[eq('f′(t) = 2 × '+par(a)+' × '+par(t)+' + '+par(b)),eq('f′(t) = '+fmt(z))],signChoice(z));
});
def('optimisation','Déterminer le maximum d’un modèle quadratique','modeliser',(r,d)=>{
 const a=positive(r,d),h=positive(r,d),k=positive(r,d)*10;return out('Une recette est modélisée par '+M('R(x)=M−a(x−h)²')+' avec a positif. Pour quelle valeur de x est-elle maximale et quelle est sa valeur maximale ?','M|a|h',[k,a,h],'Le carré est positif ou nul ; il est nul exactement quand x=h.',[eq('a(x−h)² ≥ 0'),eq('R(h) = '+k),eq('Maximum : '+k+' pour x = '+h)],pair(h,k,'Valeur de x','Maximum'));
});
def('expo-regles','Utiliser les propriétés de l’exponentielle','calculer',(r,d)=>{
 const a=signed(r,d),b=signed(r,d),c=signed(r,d);return out('Écris '+M('exp(a) × exp(b) / exp(c)')+' sous la forme '+M('exp(k)')+'. Donne k.','a|b|c',[a,b,c],'Le produit de deux exponentielles est l’exponentielle de la somme des exposants ; leur quotient est l’exponentielle de leur différence.',[eq('k = a+b−c'),eq('k = '+fmt(a)+' + '+par(b)+' − '+par(c)+' = '+fmt(a+b-c))],N(a+b-c,'Exposant k'));
});
def('expo-equation','Résoudre une équation exponentielle','raisonner',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),c=signed(r,d);return out('Résous '+M('exp(ax+b)=exp(c)')+' dans ℝ.','a|b|c',[a,b,c],'L’exponentielle est strictement croissante donc injective.',[eq('ax+b = c'),eq('ax = '+fmt(c-b)),eq('x = '+fr(c-b,a))],N(q(c-b,a),'Solution exacte','fraction'));
});
def('expo-derivee','Dériver un produit avec l’exponentielle','calculer',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),t=signed(r,d),z=a+a*t+b;
 return out('Soit '+M('f(x)=(ax+b)exp(x)')+'. Écris '+M('f′(t)=k exp(t)')+' et donne k.','a|b|t',[a,b,t],'Utilise la règle du produit et exp′ = exp.',[eq('f′(x)=(a+ax+b)exp(x)'),eq('k = '+fmt(a)+' + '+par(a)+' × '+par(t)+' + '+par(b)+' = '+fmt(z))],N(z,'Coefficient k'));
});
def('expo-modele','Évaluer un modèle exponentiel','modeliser',(r,d)=>{
 const a=positive(r,d),p=r.int(1,5+d),t=r.int(1,4+d),z=approx(a*Math.exp(-p*t/10),2);
 return out('Une quantité suit le modèle '+M('Q(t)=a exp(−λt)')+'. Calcule Q(s) et arrondis le résultat au centième.','a|λ|s',[a,q(p,10),t],'Substitue s dans le modèle.',[eq('−λs = '+fmt(q(-p*t,10))),M('Q(s) = '+a+' exp('+fmt(q(-p*t,10))+') ≈ '+fmt(z))+'.'],N(z));
});
// Terminale : analyse, espace, dénombrement, concentration.
def('somme-lineaire','Calculer une somme de termes consécutifs','calculer',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),n=positive(r,d,2),z=a*n*(n+1)/2+b*n;
 return out('Calcule la somme '+M('Σ (ak+b)')+' pour k allant de 1 à n.','a|b|n',[a,b,n],'Sépare la somme en a Σk et nb.',[eq('Σk = '+n+' × '+(n+1)+'/2 = '+n*(n+1)/2),eq('Somme = '+par(a)+' × '+n*(n+1)/2+' + '+par(b)+' × '+n+' = '+fmt(z))],N(z));
});
def('suite-fixe','Transformer une suite arithmético-géométrique','raisonner',(r,d)=>{
 const a=r.pick([2,3,-2]),l=signed(r,d),b=(1-a)*l,u=signed(r,d);
 return out('La suite vérifie '+M('u₀=v ; uₙ₊₁=auₙ+b')+'. Trouve L tel que '+M('wₙ=uₙ−L')+' soit une suite géométrique de raison a, puis donne w₀.','a|b|v',[a,b,u],'Pour éliminer le terme constant, résous L=aL+b.',[eq('L = '+fr(b,1-a)),eq('wₙ₊₁ = a(uₙ − L) = awₙ'),eq('w₀ = '+fmt(u-l))],pair(l,u-l,'L','w₀'));
});
def('limite-suite','Calculer une limite de suite géométrique translatée','raisonner',(r,d)=>{
 const a=signed(r,d),b=nz(r,d),p=r.pick([-4,-3,-2,2,3,4]);return out('La suite est définie par '+M('uₙ = a + bqⁿ')+'. Calcule sa limite lorsque n tend vers +∞.','a|b|q',[a,b,q(p,10)],'Si '+M('|q| < 1')+', qⁿ tend vers zéro.',[eq('|q| = '+fmt(q(Math.abs(p),10))+' < 1'),'qⁿ tend vers 0.',eq('lim uₙ = '+fmt(a))],N(a,'Limite'));
});
def('limite-quotient','Calculer la limite d’un quotient de polynômes','raisonner',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),c=nz(r,d),e=signed(r,d);return out('Calcule la limite quand x tend vers +∞ de '+M('(ax²+b)/(cx²+d)')+'.','a|b|c|d',[a,b,c,e],'Divise numérateur et dénominateur par x².',[eq('(a+b/x²)/(c+d/x²)'),eq('b/x² → 0 ; d/x² → 0'),eq('Limite = '+fr(a,c))],N(q(a,c),'Limite exacte','fraction'));
});
def('limite-suite-quotient','Calculer la limite d’une suite quotient','raisonner',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),c=positive(r,d),e=positive(r,d);return out('Calcule la limite de la suite '+M('uₙ=(an+b)/(cn+d)')+' quand n tend vers +∞.','a|b|c|d',[a,b,c,e],'Pour n strictement positif, divise le numérateur et le dénominateur par n.',[eq('uₙ=(a+b/n)/(c+d/n)'),eq('b/n → 0 ; d/n → 0'),eq('Limite = '+fr(a,c))],N(q(a,c),'Limite exacte','fraction'));
});
def('asymptote','Déterminer une limite infinie latérale','raisonner',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),side=r.pick([-1,1]),z=a*side>0?'+∞':'−∞';return out('Calcule la limite de '+M('a/(x−b)')+' quand x tend vers b '+(side>0?'par valeurs supérieures.':'par valeurs inférieures.'),'a|b',[a,b],'Le dénominateur tend vers 0 en gardant son signe.',[side>0?'x−b est positif et tend vers 0.':'x−b est négatif et tend vers 0.','Le numérateur est '+(a>0?'positif.':'négatif.'),eq('Limite = '+z)],C(z,['+∞','−∞','0']));
});
def('combinaison','Calculer un nombre de combinaisons','calculer',(r,d)=>{
 const n=r.int(5,9+3*d),k=r.int(2,n-2),v=bin(n,k);
 return out('Combien de sous-ensembles de k éléments peut-on choisir dans un ensemble de n éléments distincts ?','n|k',[n,k],'L’ordre ne compte pas : utilise le coefficient binomial.',[eq('C(n,k) = n!/(k!(n−k)!)'),eq('C('+n+','+k+') = '+v)],N(v));
});
def('arrangement','Dénombrer des listes ordonnées sans répétition','calculer',(r,d)=>{
 const n=r.int(5,10+d),k=r.int(2,Math.min(n,4+d)),f=Array.from({length:k},(_,i)=>n-i),v=f.reduce((a,b)=>a*b,1);
 return out('Combien de listes ordonnées de k éléments distincts peut-on former à partir de n éléments ?','n|k',[n,k],'Il y a n choix pour le premier élément, puis n−1, etc.',[eq('Nombre = '+f.join(' × ')+' = '+v),'L’ordre compte et aucun élément ne peut être repris.'],N(v));
});
def('vecteur-espace','Calculer les coordonnées d’un vecteur de l’espace','representer',(r,d)=>{
 const v=Array.from({length:6},()=>signed(r,d));const [a,b,c,e,f,g]=v;
 return out('Dans un repère de l’espace, soient les points '+M('A(a ; b ; c)')+' et '+M('B(d ; e ; f)')+'. Donne les coordonnées du vecteur '+M('vec{AB}')+'.','a|b|c|d|e|f',v,'Soustrais les coordonnées de A à celles de B.',[eq('vec{AB} = '+xyz(e-a,f-b,g-c)),eq('d−a = '+fmt(e-a)+' ; e−b = '+fmt(f-b)+' ; f−c = '+fmt(g-c))],tuple([e-a,f-b,g-c],['x','y','z']));
});
def('coplanaire','Vérifier la coplanarité de trois vecteurs','raisonner',(r,d)=>{
 const a=nz(r,d),b=nz(r,d),c=nz(r,d),e=nz(r,d),k=signed(r,d),l=signed(r,d),w=k*a+l*b+r.pick([0,0,1,-1]);
 return out('Dans un repère de l’espace, soient les vecteurs '+M('u⃗ = (1 ; 0 ; a)')+', '+M('v⃗ = (0 ; 1 ; b)')+' et '+M('w⃗ = (p ; q ; r)')+'. Ces trois vecteurs sont-ils coplanaires ?','a|b|p|q|r',[a,b,k,l,w],'Les vecteurs u⃗ et v⃗ ne sont pas colinéaires. Compare w⃗ à pu⃗ + qv⃗. Les deux premières coordonnées de w⃗ imposent ces coefficients.',[eq('pu⃗ + qv⃗ = '+xyz(k,l,k*a+l*b)),eq('r = '+fmt(w)),w===k*a+l*b?'w⃗ est une combinaison linéaire de u⃗ et v⃗ : les trois vecteurs sont coplanaires.':'w⃗ n’est pas une combinaison linéaire de u⃗ et v⃗ : les deux premières coordonnées imposent p et q. Les trois vecteurs ne sont pas coplanaires.'],yn(w===k*a+l*b));
});
def('derivee-composee','Calculer la dérivée d’une composée','calculer',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),t=signed(r,d),p=r.int(2,3+d),u=a*t+b,z=p*a*u**(p-1);
 return out('Soit '+M('f(x)=(ax+b)ᵖ')+'. Calcule f′(t).','a|b|p|t',[a,b,p,t],'Utilise '+M('(uᵖ)′=p u′ u^(p−1)')+'.',[eq('u(t) = '+fmt(u)),eq('f′(t) = '+p+' × '+par(a)+' × '+par(u)+'^'+(p-1)+' = '+fmt(z))],N(z));
});
def('convexite','Déterminer le signe de la dérivée seconde','raisonner',(r,d)=>{
 const a=nz(r,d),b=nz(r,d),t=signed(r,d),z=6*a*t+2*b;return out('Soit '+M('f(x)=ax³+bx²')+'. Quel est le signe de f″(t) ?','a|b|t',[a,b,t],'Dérive deux fois. Pour étudier la convexité sur un intervalle, il faudrait étudier le signe de f″ sur tout cet intervalle. Ici, on demande seulement son signe en t.',[eq('f′(x)=3ax²+2bx'),eq('f″(x)=6ax+2b'),eq('f″(t) = '+fmt(z))],signChoice(z));
});
def('inflexion','Déterminer l’abscisse d’un point d’inflexion','raisonner',(r,d)=>{
 const a=nz(r,d),b=nz(r,d),c=signed(r,d);return out('Soit '+M('f(x)=ax³+bx²+cx')+'. Détermine l’abscisse du point d’inflexion.','a|b|c',[a,b,c],'L’expression f″(x)=6ax+2b change de signe à son unique zéro.',[eq('f″(x)=6ax+2b'),eq('x = '+fr(-b,3*a)),'Comme a est non nul, f″ change de signe en ce point.'],N(q(-b,3*a),'Abscisse exacte','fraction'));
});
def('tvi','Utiliser le théorème des valeurs intermédiaires','raisonner',(r,d)=>{
 const a=signed(r,d),b=a+positive(r,d),u=signed(r,d),v=u+positive(r,d),k=r.pick([u-1,u,v,v+1,r.int(u,v)]);
 return out('f est continue et strictement croissante sur l’intervalle [a ; b], avec f(a)=u et f(b)=v. Combien de solutions de f(x)=k y a-t-il dans [a ; b] ?','a|b|u|v|k',[a,b,u,v,k],'L’image de l’intervalle fermé est [u ; v], et la croissance stricte garantit l’unicité.',[eq('f([a;b]) = ['+fmt(u)+' ; '+fmt(v)+']'),k>=u&&k<=v?'k appartient à cet intervalle : existence par continuité, unicité par stricte croissance.':'k n’appartient pas à cet intervalle : aucune solution.'],N(k>=u&&k<=v?1:0,'Nombre de solutions'));
});
def('dichotomie','Calculer une étape de dichotomie','raisonner',(r,d)=>{
 const a=positive(r,d),b=a+2*positive(r,d),m=(a+b)/2,k=r.pick([m*m-1,m*m+1]);
 return out('On cherche la racine positive de '+M('f(x)=x²−k')+' dans [a ; b], où '+M('f(a)<0<f(b)')+'. Effectue une étape de dichotomie : donne les deux bornes du nouvel intervalle.','a|b|k',[a,b,k],'Calcule le milieu m puis le signe de f(m).',[eq('m = '+m),eq('f(m) = '+fmt(m*m-k)),m*m-k>0?'f(a) < 0 < f(m). Comme f est continue et strictement croissante sur [a ; b], son unique zéro appartient à [a ; m].':'f(m) < 0 < f(b). Comme f est continue et strictement croissante sur [a ; b], son unique zéro appartient à [m ; b].'],pair(m*m>k?a:m,m*m>k?m:b,'Borne inférieure','Borne supérieure'));
});
def('ln-equation','Résoudre une équation logarithmique','raisonner',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),c=positive(r,d),z=q(c-b,a);
 return out('Résous '+M('ln(ax+b)=ln(c)')+' sur son domaine de définition.','a|b|c',[a,b,c],'ln est strictement croissante sur ]0;+∞[.',[eq('ax+b = c'),eq('x = '+F(z)),'La solution vérifie ax+b=c>0 : elle est admissible.'],N(z,'Solution exacte','fraction'));
});
def('ln-regles','Utiliser les propriétés du logarithme','calculer',(r,d)=>{
 const a=r.int(2,8),p=signed(r,d),q1=signed(r,d);return out('Écris '+M('ln(aᵖ)+ln(aᑫ)')+' sous la forme '+M('k ln(a)')+'. Donne k.','a|p|q',[a,p,q1],'Pour a>0, ln(aᵖ)=p ln(a).',[eq('k = p+q'),eq('k = '+fmt(p)+' + '+par(q1)+' = '+fmt(p+q1))],N(p+q1,'Coefficient k'));
});
def('ln-derivee','Calculer une dérivée logarithmique','calculer',(r,d)=>{
 const a=nz(r,d),t=signed(r,d),c=positive(r,d),b=c-a*t;return out('Soit '+M('f(x)=ln(ax+b)')+' sur l’ensemble où ax+b>0. Calcule f′(t).','a|b|t',[a,b,t],'La dérivée de ln(u) est u′/u pour u positif.',[eq('at+b = '+c+' > 0'),eq('f′(t) = '+fr(a,c))],N(q(a,c),'Dérivée exacte','fraction'));
});
def('scalaire-espace','Calculer un produit scalaire dans l’espace','calculer',(r,d)=>{
 const v=Array.from({length:6},()=>signed(r,d));const [a,b,c,e,f,g]=v,z=a*e+b*f+c*g;return out('Calcule le produit scalaire de '+M('u⃗(a ; b ; c)')+' et '+M('v⃗(d ; e ; f)')+' dans un repère orthonormé.','a|b|c|d|e|f',v,'Additionne les trois produits des coordonnées correspondantes.',[eq('ad+be+cf = '+fmt(a*e)+' + '+par(b*f)+' + '+par(c*g)),eq('Produit scalaire = '+fmt(z))],N(z));
});
def('distance-plan','Calculer la distance d’un point à un plan','calculer',(r,d)=>{
 const k=positive(r,d,2),a=3*k,b=4*k,c=0,e=signed(r,d),x=signed(r,d),y=signed(r,d),z=q(Math.abs(a*x+b*y+e),5*k);return out('Dans un repère orthonormé de l’espace, calcule la distance de M(x₀;y₀;z₀) au plan '+M('ax+by+cz+d=0')+'.','a|b|c|d|x₀|y₀|z₀',[a,b,c,e,x,y,signed(r,d)],'Le projeté orthogonal H appartient à la droite issue de M de vecteur directeur '+M('n=(a ; b ; c)')+'. Écris '+M('vec{MH} = t n⃗')+' puis impose que les coordonnées de H vérifient l’équation du plan.',[eq('a²+b²+c² = '+25*k*k),eq('ax₀+by₀+cz₀+d = '+fmt(a*x+b*y+e)),eq('t = −(ax₀+by₀+cz₀+d)/(a²+b²+c²) = '+fr(-(a*x+b*y+e),25*k*k)),eq('MH = |t| × ||n|| = '+fr(Math.abs(a*x+b*y+e),25*k*k)+' × '+5*k+' = '+F(z))],N(z,'Distance exacte','fraction'));
});
def('periode-trigo','Calculer la période fondamentale d’un sinus','calculer',(r,d)=>{
 const a=positive(r,d,2);return out('Détermine la période fondamentale positive de '+M('f(x)=sin(ax)')+' sous la forme '+M('kπ')+'. Donne k.','a',[a],'La plus petite période strictement positive de la fonction sinus est 2π. Une période T de sin(ax) vérifie que aT est une période de sinus.',[eq('aT = 2π'),eq('T = ('+fr(2,a)+')π')],N(q(2,a),'Coefficient k','fraction'));
});
def('derivee-trigo','Calculer le coefficient d’une dérivée trigonométrique','calculer',(r,d)=>{
 const a=nz(r,d),b=nz(r,d),s=r.pick([0,1]),z=(s?-1:1)*a*b;return out('Soit '+M(s?'f(x)=a cos(bx)':'f(x)=a sin(bx)')+'. Écris '+M(s?'f′(x)=k sin(bx)':'f′(x)=k cos(bx)')+' et donne k.','a|b',[a,b],'Dérive la fonction trigonométrique et multiplie par la dérivée de l’argument.',[eq(s?'(cos(bx))′ = −b sin(bx)':'(sin(bx))′ = b cos(bx)'),eq('k = '+fmt(z))],N(z,'Coefficient k'));
});
def('primitive-poly','Déterminer les coefficients d’une primitive','calculer',(r,d)=>{
 const a=nz(r,d),b=nz(r,d),c=signed(r,d);return out('La primitive de '+M('f(x)=ax²+bx+c')+' s’écrit '+M('F(x)=Ax³+Bx²+Cx')+' avec F(0)=0. Donne A, B et C.','a|b|c',[a,b,c],'La dérivée de F doit être f.',[eq('3A = '+fmt(a)),eq('2B = '+fmt(b)),eq('C = '+fmt(c)),eq('A = '+fr(a,3)+' ; B = '+fr(b,2)+' ; C = '+fmt(c))],tuple([q(a,3),q(b,2),c],['A','B','C']));
});
def('equation-differentielle','Déterminer une solution d’équation différentielle','raisonner',(r,d)=>{
 const a=nz(r,d),k=signed(r,d),b=-a*k,y=signed(r,d),c=y-k;
 return out('Soit '+M('y′=ay+b')+' avec y(0)=v. La solution vérifiant la condition initiale s’écrit '+M('y(t)=C exp(at)+D')+'. Donne C et D.','a|b|v',[a,b,y],'Une solution constante vaut −b/a ; utilise ensuite la condition initiale.',[eq('D = −b/a = '+fmt(k)),eq('C+D = '+fmt(y)),eq('C = '+fmt(c))],pair(c,k,'C','D'));
});
def('euler','Effectuer une étape de la méthode d’Euler','calculer',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),y=signed(r,d),h=r.int(1,5+d),z=q(10*y+h*(a*y+b),10);
 return out('On utilise la méthode d’Euler pour '+M('y′=ay+b')+' au point de valeur y₀=v, avec un pas h. Calcule la nouvelle valeur approchée y₁.','a|b|v|h',[a,b,y,q(h,10)],'Utilise '+M('y₁=y₀+h × (ay₀+b)')+'.',[eq('av+b = '+fmt(a*y+b)),eq('y₁ = '+fmt(y)+' + '+fmt(q(h,10))+' × '+par(a*y+b)+' = '+F(z))],N(z,'Valeur y₁','fraction'));
});
def('parametrique','Calculer un point d’une droite paramétrée','representer',(r,d)=>{
 const v=Array.from({length:7},()=>signed(r,d)),[a,b,c,e,f,g,t]=v;if(e===0&&f===0&&g===0)v[3]=1;const d0=v[3];
 return out('Dans un repère de l’espace, une droite admet la représentation paramétrique '+M('x=a+pt ; y=b+qt ; z=c+rt')+'. Donne les coordonnées du point de paramètre t=k.','a|b|c|p|q|r|k',v,'Substitue k dans les trois équations.',[eq('x = '+fmt(a+d0*t)),eq('y = '+fmt(b+f*t)),eq('z = '+fmt(c+g*t))],tuple([a+d0*t,b+f*t,c+g*t],['x','y','z']));
});
def('intersection-plan','Calculer l’intersection d’une droite et d’un plan','raisonner',(r,d)=>{
 const a=signed(r,d),b=signed(r,d),c=signed(r,d),p=nz(r,d),e=signed(r,d),f=signed(r,d),t=signed(r,d),l=a+p*t;
 return out('Dans un repère de l’espace, une droite admet la représentation paramétrique '+M('x=a+pt ; y=b+qt ; z=c+rt')+'. Détermine le paramètre t du point d’intersection avec le plan '+M('x=L')+'.','a|b|c|p|q|r|L',[a,b,c,p,e,f,l],'Substitue la représentation paramétrique dans l’équation du plan.',[eq('a+pt = L'),eq('t = '+fr(l-a,p)+' = '+fmt(t))],N(t,'Paramètre t'));
});
def('integrale','Calculer une intégrale de polynôme','calculer',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),l=signed(r,d),u=l+positive(r,d),n=a*(u**3-l**3)*2+b*(u-l)*6;
 return out('Calcule l’intégrale de '+M('f(x)=ax²+b')+' entre les bornes l et u. Donne une valeur exacte.','a|b|l|u',[a,b,l,u],'Une primitive est '+M('F(x)=ax³/3+bx')+' ; calcule '+M('F(u)−F(l)')+'.',[eq('F(u) − F(l) = '+fr(a*(u**3-l**3),3)+' + '+par(b*(u-l))),eq('Intégrale = '+fr(n,6))],num(n,'Intégrale exacte',6));
});
def('valeur-moyenne','Calculer la valeur moyenne d’une fonction','calculer',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),l=signed(r,d),u=l+positive(r,d),z=q(a*(u+l)+2*b,2);
 return out('Calcule la valeur moyenne de '+M('f(x)=ax+b')+' sur [l ; u].','a|b|l|u',[a,b,l,u],'La valeur moyenne est l’intégrale divisée par u−l.',[eq('Intégrale = '+fr(a*(u*u-l*l)+2*b*(u-l),2)),eq('Valeur moyenne = ('+fr(a*(u*u-l*l)+2*b*(u-l),2)+')/'+(u-l)+' = '+F(z))],N(z,'Valeur moyenne exacte','fraction'));
});
def('esperance-somme','Calculer l’espérance d’une somme de variables','calculer',(r,d)=>{
 const a=signed(r,d),b=signed(r,d),n=positive(r,d,2);return out('X et Y ont pour espérances m et p. Calcule '+M('E(nX+Y)')+'.','m|p|n',[a,b,n],'L’espérance est linéaire même sans indépendance.',[eq('E(nX+Y)=nE(X)+E(Y)'),eq('n × m + p = '+fmt(n*a+b))],N(n*a+b));
});
def('variance-somme','Calculer la variance d’une somme de variables indépendantes','calculer',(r,d)=>{
 const a=positive(r,d),b=positive(r,d),n=positive(r,d,2);return out('X et Y sont indépendantes, de variances v et w. Calcule '+M('V(nX+Y)')+'.','v|w|n',[a,b,n],'L’indépendance permet d’additionner les variances ; V(nX)=n²V(X).',[eq('V(nX+Y)=n²v+w'),eq('Résultat = '+(n*n*a+b))],N(n*n*a+b));
});
def('concentration','Utiliser une majoration de Bienaymé-Tchebychev','raisonner',(r,d)=>{
 const a=positive(r,d),k=r.int(Math.ceil(Math.sqrt(a))+1,Math.ceil(Math.sqrt(a))+5+d);return out('X est une variable d’espérance μ et de variance v. Donne le majorant obtenu par l’inégalité de Bienaymé-Tchebychev pour '+M('P(|X−μ|≥a)')+'.','v|a',[a,k],'La probabilité est au plus V(X)/a².',[eq('P(|X−μ| ≥ '+k+') ≤ '+a+'/'+k*k+' = '+fr(a,k*k))],N(q(a,k*k),'Majoration exacte','fraction'));
});
def('taille-echantillon','Déterminer une taille d’échantillon par concentration','raisonner',(r,d)=>{
 const v=positive(r,d),e=r.int(1,5+d),p=r.int(1,4+d),n=Math.ceil(1000*v/(e*e*p));return out('On considère des variables aléatoires indépendantes et de même loi, d’espérance μ et de variance v. Quelle taille entière minimale n garantit, par Bienaymé-Tchebychev, '+M('P(|Mₙ−μ|≥ε) ≤ α')+' pour la moyenne d’échantillon Mₙ ?','v|ε|α',[v,q(e,10),q(p,10)],'La variance de Mₙ vaut '+M('v/n')+' ; impose '+M('v/(nε²) ≤ α')+'.',[eq('n ≥ v/(αε²) = '+fr(1000*v,e*e*p)),eq('n minimal = '+n)],N(n,'Taille minimale'));
});
def('somme-geo','Calculer une somme géométrique','calculer',(r,d)=>{
 const a=positive(r,d),q1=r.int(2,3+d),n=r.int(2,5+d),z=a*(q1**(n+1)-1)/(q1-1);
 return out('Calcule la somme '+M('a + aq + … + aqⁿ')+'.','a|q|n',[a,q1,n],'Utilise la formule de la somme des n+1 premiers termes géométriques.',[eq('Somme = a × (q^(n+1)−1)/(q−1)'),eq('Somme = '+a+' × ('+q1+'^'+(n+1)+' − 1)/('+q1+' − 1) = '+z)],N(z));
});
// Mathématiques expertes : arithmétique, complexes, matrices et graphes.
def('congruence','Calculer un reste modulo un entier','calculer',(r,d)=>{
 const a=signed(r,d)*positive(r,d),m=positive(r,d,2),z=mod(a,m);
 return out('Donne le reste r de la division euclidienne de a par m tel que '+M('0 ≤ r < m')+'.','a|m',[a,m],'Utilise la division euclidienne, y compris si a est négatif.',[eq(fmt(a)+' = '+Math.floor(a/m)+' × '+m+' + '+z),eq('0 ≤ '+z+' < '+m)],N(z,'Reste r'));
});
def('congruence-solution','Résoudre une congruence linéaire','raisonner',(r,d)=>{
 const m=r.pick([5,7,11,13,17,19]),a=r.int(1,m-1),b=r.int(0,m-1);let inv=1;while(mod(a*inv,m)!==1)inv++;const x=mod(inv*b,m);
 return out('Résous '+M('ax ≡ b (mod m)')+' et donne l’unique solution x dans '+M('[0 ; m−1] ∩ ℤ')+'.','a|b|m',[a,b,m],'Comme m est premier et 0<a<m, a admet un inverse modulo m.',[eq(a+' × '+inv+' ≡ 1 (mod '+m+')'),eq('x ≡ '+inv+' × '+b+' ≡ '+x+' (mod '+m+')'),'a et m sont premiers entre eux : cette classe est la seule solution.',eq('x = '+x)],N(x));
});
def('complexe-produit','Multiplier deux nombres complexes','calculer',(r,d)=>{
 const a=signed(r,d),b=nz(r,d),c=signed(r,d),e=nz(r,d),x=a*c-b*e,y=a*e+b*c;return out('Calcule '+M('(a+bi)(c+di)')+' sous la forme '+M('X+iY')+'. Donne X et Y.','a|b|c|d',[a,b,c,e],'Développe puis utilise i² = −1.',[eq('X = ac−bd = '+fmt(x)),eq('Y = ad+bc = '+fmt(y))],pair(x,y,'Partie réelle','Partie imaginaire'));
});
def('complexe-inverse','Calculer l’inverse d’un complexe non nul','calculer',(r,d)=>{
 const a=nz(r,d),b=nz(r,d),n=a*a+b*b;return out('Donne les parties réelle et imaginaire de '+M('1/(a+bi)')+'.','a|b',[a,b],'Multiplie numérateur et dénominateur par le conjugué a−bi.',[eq('z = a + bi'),eq('|z|² = a² + b² = '+n),eq('1/z = (a − bi)/'+n),eq('Re(1/z) = '+fr(a,n)),eq('Im(1/z) = '+fr(-b,n))],pair(q(a,n),q(-b,n),'Partie réelle','Partie imaginaire'));
});
def('bezout','Trouver des coefficients de Bézout','raisonner',(r,d)=>{
 const b=r.pick([5,7,11,13,17,19]),a=r.int(1,b-1)+b*r.int(1,2+d);let u=0;while(mod(a*u,b)!==1)u++;const v=(1-a*u)/b;
 return out('a et b sont premiers entre eux. Détermine les entiers u, v tels que '+M('au+bv=1')+' et '+M('0 ≤ u < b')+'.','a|b',[a,b],'Cherche u entre 0 et b−1 tel que le reste de au modulo b soit 1 ; puis calcule v.',[eq(a+' × '+u+' ≡ 1 (mod '+b+')'),eq('v = (1 − '+a+' × '+u+')/'+b+' = '+fmt(v)),eq(a+' × '+u+' + '+b+' × '+par(v)+' = 1')],pair(u,v,'u','v'));
});
def('complexe-module','Calculer le module d’un nombre complexe','calculer',(r,d)=>{
 const k=positive(r,d),a=r.pick([-1,1])*3*k,b=r.pick([-1,1])*4*k;return out('Calcule le module de '+M('z=a+bi')+'.','a|b',[a,b],'|z| = √(a²+b²).',[eq('a²+b² = '+(a*a+b*b)),eq('|z| = '+5*k)],N(5*k,'Module'));
});
def('complexe-argument','Déterminer un argument principal','representer',(r,d)=>{
 const k=positive(r,d),[p,t]=r.pick([[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]]),a=k*p,b=k*t,v=p===1?(t===0?0:t/4):p===0?t/2:t===0?1:t>0?.75:-.75;
 return out('Donne l’argument de '+M('z=a+bi')+' dans '+M(']−π ; π]')+', sous la forme kπ. Donne k exactement.','a|b',[a,b],'Repère le quadrant et l’angle de référence ; les coordonnées non nulles ont ici même valeur absolue.',[eq('z = '+fmt(a)+' + ('+fmt(b)+')i'),eq('arg(z) = ('+fr(Math.round(4*v),4)+')π')],N(q(Math.round(4*v),4),'Coefficient k','fraction'));
});
def('matrice-produit','Calculer le produit de deux matrices 2×2','calculer',(r,d)=>{
 const v=Array.from({length:8},()=>signed(r,d));const [a,b,c,e,p,t,u,w]=v,z=[a*p+b*u,a*t+b*w,c*p+e*u,c*t+e*w];
 return out('Les lignes de M sont '+M('(a ; b)')+', '+M('(c ; d)')+'. Les lignes de N sont '+M('(e ; f)')+', '+M('(g ; h)')+'. Calcule les quatre coefficients de MN, ligne par ligne.','a|b|c|d|e|f|g|h',v,'Le coefficient de rang (i,j) de MN est la somme des produits des coefficients de la ligne i de M par ceux de la colonne j de N, pris dans le même ordre.',[eq('ae+bg = '+fmt(z[0])),eq('af+bh = '+fmt(z[1])),eq('ce+dg = '+fmt(z[2])),eq('cf+dh = '+fmt(z[3]))],tuple(z,labels));
});
def('matrice-inverse','Calculer les coefficients d’une matrice inverse','calculer',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),c=signed(r,d);let e=signed(r,d);if(a*e===b*c)e++;const g=a*e-b*c,z=[q(e,g),q(-b,g),q(-c,g),q(a,g)];
 return out('Les lignes d’une matrice M sont '+M('(a ; b)')+', '+M('(c ; d)')+'. Donne les quatre coefficients de son inverse, ligne par ligne.','a|b|c|d',[a,b,c,e],'Vérifie que le déterminant de M est non nul, puis applique la formule de l’inverse d’une matrice carrée d’ordre 2.',[eq('ad−bc = '+fmt(g)+' ≠ 0'),eq('M⁻¹ = ('+fr(1,g)+') × matrice de lignes ('+fmt(e)+' ; '+fmt(-b)+'), ('+fmt(-c)+' ; '+fmt(a)+')'),eq('Coefficients : '+z.map(F).join(' ; '))],tuple(z,labels));
});
def('facteurs-premiers','Décomposer un entier en facteurs premiers','calculer',(r,d)=>{
 const a=r.int(1,3+d),b=r.int(0,3+d),c=r.int(0,2+d),n=2**a*3**b*5**c;return out('Décompose n sous la forme '+M('2ᵃ × 3ᵇ × 5ᶜ')+'. Donne les exposants a, b et c (0 si le facteur est absent).','n',[n],'Divise successivement par les nombres premiers 2, 3 et 5.',[eq(n+' ÷ '+2**a+' = '+(n/2**a)),eq(n/2**a+' ÷ '+3**b+' = '+5**c),eq(5**c+' = 5^'+c),eq(n+' = 2^'+a+' × 3^'+b+' × 5^'+c)],tuple([a,b,c],['a','b','c']));
});
def('fermat','Réduire une puissance modulo un nombre premier','raisonner',(r,d)=>{
 const p=r.pick([5,7,11,13,17,19]),a=r.int(1,p-1),k=positive(r,d),t=r.int(0,p-2),n=k*(p-1)+t,z=powmod(a,t,p);
 return out('Calcule le reste de aⁿ dans la division euclidienne par le nombre premier p.','a|n|p',[a,n,p],'Le petit théorème de Fermat donne a^(p−1) ≡ 1 (mod p) puisque p ne divise pas a.',[eq(n+' = '+k+' × '+(p-1)+' + '+t),eq('aⁿ ≡ a^'+t+' (mod '+p+')'),eq('Reste = '+z)],N(z,'Reste'));
});
def('racines-complexes','Résoudre une équation du second degré dans ℂ','calculer',(r,d)=>{
 const a=signed(r,d),b=positive(r,d),p=-2*a,c=a*a+b*b;
 return out('Résous '+M('z²+pz+q=0')+' dans ℂ. Donne les parties réelle et imaginaire de la racine dont la partie imaginaire est strictement positive.','p|q',[p,c],'Pour Δ négatif, les racines (−p ± i√(−Δ))/2 sont conjuguées.',[eq('Δ = '+fmt(p*p-4*c)),eq('√(−Δ) = '+2*b),eq('z₁ = '+fmt(a)+' + '+b+'i'),eq('z₂ = '+fmt(a)+' − '+b+'i'),'La racine demandée est z₁, car sa partie imaginaire est strictement positive.'],pair(a,b,'Partie réelle','Partie imaginaire'));
});
def('racines-cubique','Trouver les deux autres racines d’un polynôme','raisonner',(r,d)=>{
 const a=signed(r,d),b=a+positive(r,d),c=b+positive(r,d),p=-(a+b+c),q1=a*b+a*c+b*c,s=-a*b*c;
 return out('Le polynôme '+M('P(x)=x³+px²+qx+s')+' admet r pour racine. Donne ses deux autres racines réelles dans l’ordre croissant.','p|q|s|r',[p,q1,s,a],'Factorise par (x−r), puis résous le trinôme quotient.',[eq('P(x)=(x−r)(x² + ('+fmt(-(b+c))+')x + ('+fmt(b*c)+'))'),eq('Δ = '+par(-(b+c))+'² − 4 × '+par(b*c)+' = '+(b-c)**2),eq('x₁ = ('+fmt(b+c)+' − '+(c-b)+')/2 = '+fmt(b)),eq('x₂ = ('+fmt(b+c)+' + '+(c-b)+')/2 = '+fmt(c))],pair(b,c,'Petite racine','Grande racine'));
});
def('puissance-i','Calculer une puissance de i','calculer',(r,d)=>{
 const k=r.int(1,40+40*d),a=nz(r,d),t=mod(k,4),p=[a,0,-a,0][t],e=[0,a,0,-a][t];return out('Écris '+M('a iᵏ')+' sous la forme '+M('X+iY')+'. Donne X et Y.','a|k',[a,k],'La suite des puissances entières de i est périodique de période 4, car i⁴ = 1.',[eq('k ≡ '+t+' (mod 4)'),eq('iᵏ = '+['1','i','−1','−i'][t]),eq('X = '+fmt(p)+' ; Y = '+fmt(e))],pair(p,e,'Partie réelle','Partie imaginaire'));
});
def('moivre','Réduire l’argument d’une puissance complexe','raisonner',(r,d)=>{
 const a=r.int(-11,11),n=r.int(2,5+d),k=mod(a*n,12),z=k>6?k-12:k;
 return out('Soit '+M('z=cos(aπ/6)+i sin(aπ/6)')+'. Donne un argument de '+M('zⁿ')+' dans '+M(']−π ; π]')+' sous la forme kπ.','a|n',[a,n],'Par la formule de Moivre, multiplie l’argument par n puis réduis modulo 2π.',[eq('Argument avant réduction = ('+fr(a*n,6)+')π'),eq('Argument principal = ('+fr(z,6)+')π')],N(q(z,6),'Coefficient k','fraction'));
});
def('graphe','Compter des chemins de longueur deux dans un graphe','calculer',(r,d)=>{
 const a=r.int(0,1),b=r.int(0,1),c=r.int(0,1),e=r.int(0,1),f=r.int(0,1),g=r.int(0,1),h=r.int(0,1),i=r.int(0,1),j=r.int(0,1),m=[[a,b,c],[e,f,g],[h,i,j]],x=r.int(0,2),y=r.int(0,2),z=m[x].reduce((s,v,k)=>s+v*m[k][y],0);
 return out('Un graphe orienté de sommets 1, 2, 3 a une matrice d’adjacence dont les lignes sont '+M('(a;b;c)')+', '+M('(d;e;f)')+', '+M('(g;h;i)')+'. Compte les chemins orientés de longueur 2 du sommet u au sommet v. Les sommets peuvent être répétés, et les boucles sont autorisées.','a|b|c|d|e|f|g|h|i|u|v',[a,b,c,e,f,g,h,i,j,x+1,y+1],'Le coefficient de ligne u et de colonne v du carré de la matrice d’adjacence compte ces chemins.',[eq('Coefficient = '+m[x].map((v,k)=>v+' × '+m[k][y]).join(' + ')),eq('Nombre = '+z)],N(z));
});
def('markov','Calculer une probabilité invariante dans une chaîne de Markov','modeliser',(r,d)=>{
 const a=rnd10(r,d),b=rnd10(r,d);
 return out('Une chaîne de Markov à deux états A et B a pour probabilités de transition p de A vers B et q de B vers A. Détermine la probabilité de A dans la distribution invariante.','p|q',[q(a,10),q(b,10)],'Dans la distribution invariante, si x est la probabilité de A, la probabilité de B est 1−x. Le flux de A vers B est égal au flux inverse.',[eq('xp = (1−x)q'),eq('x(p+q)=q'),eq('x = '+fr(b,a+b))],prob(b,a+b));
});
def('complexe-distance','Calculer la distance entre deux points par leurs affixes','calculer',(r,d)=>{
 const a=signed(r,d),b=signed(r,d),k=positive(r,d),c=a+3*k,e=b-4*k;
 return out('Les affixes de A et B sont '+M('a+bi')+' et '+M('c+di')+'. Calcule AB.','a|b|c|d',[a,b,c,e],'La distance est le module de la différence des affixes.',[eq('zB−zA = '+fmt(c-a)+' + ('+fmt(e-b)+')i'),eq('AB² = '+(c-a)**2+' + '+(e-b)**2+' = '+25*k*k),eq('AB = '+5*k)],N(5*k));
});
def('racine-unite','Calculer l’argument d’une racine de l’unité','representer',(r,d)=>{
 const n=r.int(3,10+3*d),k=r.int(0,n-1);return out('On considère la racine n-ième de l’unité '+M('exp(2ikπ/n)')+'. Donne son argument dans '+M('[0 ; 2π[')+' sous la forme aπ.','n|k',[n,k],'Les arguments des racines n-ièmes de l’unité sont régulièrement espacés de 2π/n.',[eq('a = 2k/n = '+fr(2*k,n)),eq('Argument = ('+fr(2*k,n)+')π')],N(q(2*k,n),'Coefficient a','fraction'));
});
def('seuil-geometrique','Déterminer un seuil par croissance géométrique','modeliser',(r,d)=>{
 const a=positive(r,d),q1=r.int(2,3+d),k=r.int(2,5+d),previous=a*q1**(k-1),value=a*q1**k,t=r.int(previous+1,value);
 return out('Une population modélisée vaut a à l’année 0 et est multipliée par q chaque année. Quel est le premier rang entier n pour lequel elle atteint ou dépasse le seuil s ?','a|q|s',[a,q1,t],'Calcule les termes successifs ou teste les puissances de q jusqu’à atteindre ou dépasser le seuil pour la première fois.',[eq('u('+String(k-1)+') = '+a+' × '+q1+'^'+String(k-1)+' = '+previous+' < '+t),eq('u('+k+') = '+a+' × '+q1+'^'+k+' = '+value+' ≥ '+t),'La croissance est stricte car q>1.',eq('Premier rang : '+k)],N(k,'Premier rang'));
});
def('regression','Déterminer les coefficients d’un ajustement par moindres carrés','representer',(r,d)=>{
 const a=nz(r,d),b=signed(r,d),x=signed(r,d),h=positive(r,d),noise=nz(r,d),v=[x-h,a*(x-h)+b+noise,x,a*x+b-2*noise,x+h,a*(x+h)+b+noise];
 return out('Les trois points d’un nuage sont '+M('(x₁;y₁)')+', '+M('(x₂;y₂)')+', '+M('(x₃;y₃)')+'. Détermine les coefficients m et p de la droite de régression de y en x par la méthode des moindres carrés, d’équation y=mx+p.','x₁|y₁|x₂|y₂|x₃|y₃',v,'Calcule '+M('m = Σ(xᵢ−x̄)(yᵢ−ȳ)/Σ(xᵢ−x̄)²')+' puis '+M('p=ȳ−mx̄')+'.',[eq('x̄ = '+fmt(x)+' ; ȳ = '+fmt(a*x+b)),eq('Σ(xᵢ−x̄)² = '+2*h*h),eq('Σ(xᵢ−x̄)(yᵢ−ȳ) = '+fmt(2*a*h*h)),eq('m = '+fmt(a)+' ; p = '+fmt(b))],pair(a,b,'m','p'));
});
