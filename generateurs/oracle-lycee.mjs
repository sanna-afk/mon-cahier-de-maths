/* Oracle indépendant des modèles de génération. Seules les données visibles
   (formula et question) sont lues ; la famille ne sert qu'au routage.
   Les calculs flottants indépendants sont comparés aux rationnels attendus
   avec une tolérance numérique stricte ; les arrondis sont explicites. */
const val=s=>{const t=s.replaceAll('−','-').replaceAll(',','.');const [a,b]=t.split('/').map(Number);return b===undefined?a:a/b;};
const total=a=>a.reduce((x,y)=>x+y,0);
const avg=a=>total(a)/a.length;
const round=(x,p=2)=>Number(x.toFixed(p));
const rem=(a,b)=>a-b*Math.floor(a/b);
const yes=x=>x?'Oui':'Non';
const sign=x=>x===0?'Nul':x>0?'Strictement positif':'Strictement négatif';
const signs=x=>String(x).replace('-','−');
function divisor(a,b){for(let k=Math.min(Math.abs(a),Math.abs(b));k>=1;k--)if(a%k===0&&b%k===0)return k;throw Error('PGCD absent');}
function factorial(n){return Array.from({length:n},(_,i)=>i+1).reduce((a,b)=>a*b,1);}
function binPMF(n,p){let v=[1];for(let j=0;j<n;j++){let w=Array(j+2).fill(0);for(let i=0;i<v.length;i++){w[i]+=v[i]*(1-p);w[i+1]+=v[i]*p;}v=w;}return v;}
function arg(a,b){return Math.atan2(b,a)/Math.PI;}
export function oracle(family,question,formula){
 const t=formula.split(' ; ').map(x=>x.slice(x.lastIndexOf(' = ')+3));
 const v=t.map(val),[a,b,c,d,e,f,g,h,i,j,k]=v;
 if(v.some(x=>!Number.isFinite(x)))throw Error('Données illisibles : '+formula);
 const poly=x=>a*x*x+b*x+c,variance=x=>{const m=avg(x);return avg(x.map(y=>(y-m)**2));};
 switch(family){
 case 'multiple-dessous':return b-(b%a);
 case 'pgcd':return divisor(a,b);
 case 'fraction-reduite':{let div=divisor(a,b);return[a/div,b/div];}
 case 'ensemble':return Number.isInteger(a)?a>=0?'ℕ':'ℤ':t[0].includes('/')?'ℚ':'𝔻';
 case 'intersection':return[Math.max(a,c),Math.min(b,d)];
 case 'puissances':return b-c;
 case 'racine':return Math.sqrt(a/b);
 case 'taux-global':return a+b+a*b/100;
 case 'taux-reciproque':return round(-100*a/(100+a),1);
 case 'identite':return[a*a,2*a*b,b*b];
 case 'difference-carres':return[Math.sqrt(a),Math.sqrt(b)];
 case 'image-poly':return poly(d);
 case 'domaine':return -b/a;
 case 'equation-lineaire':return(c-b)/a;
 case 'produit-nul':return[b,c].sort((a,b)=>a-b);
 case 'quartiles':{const s=[...v].sort((a,b)=>a-b);return[s[Math.ceil(s.length/4)-1],s[Math.ceil(s.length*.75)-1]];}
 case 'ecart-type':return round(Math.sqrt(variance(v)));
 case 'inequation':{const x=signs((c-b)/a);return a<0?']−∞ ; '+x+']':'['+x+' ; +∞[';}
 case 'encadrement':return[a*c+b,a*d+b].sort((x,y)=>x-y);
 case 'affine':case 'mayer':{const m=(d-b)/(c-a);return[m,d-m*c];}
 case 'affine-zero':return -b/a;
 case 'extremum':return[b,e];
 case 'monotonie':return question.includes('strictement croissante')?'<':'>';
 case 'valeur-distance':return Math.abs(b-a);
 case 'valeur-solutions':return[a-b,a+b];
 case 'reference':return question.includes('x²')?a*a:question.includes('x³')?a*a*a:1/a;
 case 'reference-racine':return[Math.floor(Math.sqrt(a)),Math.ceil(Math.sqrt(a))];
 case 'signe-produit':return sign((c-a)*(c-b));
 case 'signe-quotient':return c===b?'Non défini':sign((c-a)/(c-b));
 case 'vect-somme':return[a+c,b+d];
 case 'vect-chasles':return[c-a,d-b];
 case 'distance':return round(Math.hypot(a-c,b-d),1);
 case 'milieu':return[(a+c)/2,(b+d)/2];
 case 'determinant':return a*d-b*c;
 case 'colineaire':return b*c/a;
 case 'directeur':return -a*d/b;
 case 'droites-intersection':{const x=(d-b)/(a-c);return[x,c*x+d];}
 case 'scalaire':return a*c+b*d;
 case 'orthogonal':return -a*c/b;
 case 'alkashi':return round(Math.sqrt(a*a+b*b-2*a*b*Math.cos(c*Math.PI/180)),1);
 case 'angle-scalaire':return round(Math.atan2(Math.sqrt(a*a*b*b-c*c),c)*180/Math.PI,0);
 case 'normale':return -a*c-b*d;
 case 'cercle':return[-a/2,-b/2,Math.sqrt((a*a+b*b)/4-c)];
 case 'croise-marginale':return(a+c)/total(v);
 case 'croise-conditionnelle':return a/(a+b);
 case 'union':return(b+c-d)/a;
 case 'deux-essais':return a*a;
 case 'conditionnelle':return c/b;
 case 'totale':return a*b+c-a*c;
 case 'independance':return yes(Math.abs(a*b-c)<1e-12);
 case 'bayes':return a*b/(a*b+(1-a)*c);
 case 'esperance':return b+c*(a-b);
 case 'variance':return c*(1-c)*(b-a)**2;
 case 'echantillon':return avg(v);
 case 'simulation':return v.slice(1).filter(x=>x>=a).length/(v.length-1);
 case 'ajustement':return a*c+b;
 case 'binomiale':return binPMF(a,b)[c];
 case 'au-moins-un':return total(binPMF(a,b).slice(1));
 case 'uniforme-discrete':return avg(Array.from({length:a},(_,i)=>i+1));
 case 'loi-geo':return a*(1-a)**(b-1);
 case 'loi-geo-moyenne':return 1/a;
 case 'uniforme-continue':return(c-a)/(b-a);
 case 'loi-expo':return round(Math.exp(-a*b),3);
 case 'quadratique-canonique':{const x=-b/(2*a);return[x,poly(x)];}
 case 'quadratique-sommet':{const x=(b+c)/2;return[x,a*(x-b)*(x-c)];}
 case 'discriminant':return b*b-4*a*c;
 case 'racines-second-degre':{let x=Math.sqrt(b*b-4*a*c);return[(-b-x)/(2*a),(-b+x)/(2*a)].sort((a,b)=>a-b);}
 case 'suite-explicite':return poly(d);
 case 'suite-recurrence':{let x=a;for(let n=0;n<d;n++)x=b*x+c;return x;}
 case 'arithmetique':return a+b*c;
 case 'geometrique':{let x=a;for(let n=0;n<c;n++)x*=b;return x;}
 case 'seuil-lineaire':{let n=0,s=a;while(s<c){s+=b;n++;}return n;}
 case 'croissance-geo':{let n=BigInt(a),z=BigInt(100+b),den=100n**BigInt(c);for(let l=0;l<c;l++)n*=z;const cents=n*100n;return Number(cents/den+(2n*(cents%den)>=den?1n:0n))/100;}
 case 'taux-moyen':return round(100*Math.expm1(Math.log1p(a/100)/b),1);
 case 'demi-vie':return a/2**(c/b);
 case 'taux-accroissement':return a*(d+e)+b;
 case 'tangente':return[2*a*d+b,c-a*d*d];
 case 'derivee-poly':return[3*a,2*b];
 case 'derivee-produit':return 2*a*c*e+a*d+b*c;
 case 'degres-radians':return a/180;
 case 'trigo-exacte':{const x=(question.includes('sin(')?Math.sin:Math.cos)(a*Math.PI/6);const labels=['−1','−√3/2','−1/2','0','1/2','√3/2','1'],values=[-1,-Math.sqrt(3)/2,-.5,0,.5,Math.sqrt(3)/2,1];return labels[values.findIndex(v=>Math.abs(v-x)<1e-9)];}
 case 'derivee-signe':return sign(2*a*c+b);
 case 'optimisation':return[c,a];
 case 'expo-regles':return a+b-c;
 case 'expo-equation':return(c-b)/a;
 case 'expo-derivee':return a*(1+c)+b;
 case 'expo-modele':return round(a/Math.exp(b*c));
 case 'somme-lineaire':return total(Array.from({length:c},(_,i)=>a*(i+1)+b));
 case 'suite-fixe':{let l=b/(1-a);return[l,c-l];}
 case 'limite-suite':return a;
 case 'limite-quotient':case 'limite-suite-quotient':return a/c;
 case 'asymptote':return (question.includes('supérieures')?a:-a)>0?'+∞':'−∞';
 case 'combinaison':return factorial(a)/(factorial(b)*factorial(a-b));
 case 'arrangement':return factorial(a)/factorial(a-b);
 case 'vecteur-espace':return[d-a,e-b,f-c];
 case 'coplanaire':return yes(e===a*c+b*d);
 case 'derivee-composee':return a*c*(a*d+b)**(c-1);
 case 'convexite':return sign(6*a*c+2*b);
 case 'inflexion':return -b/(3*a);
 case 'tvi':return +(e>=c&&e<=d);
 case 'dichotomie':{const m=(a+b)/2;return m>Math.sqrt(c)?[a,m]:[m,b];}
 case 'ln-equation':return(c-b)/a;
 case 'ln-regles':return b+c;
 case 'ln-derivee':return a/(a*c+b);
 case 'scalaire-espace':return a*d+b*e+c*f;
 case 'distance-plan':return Math.abs(a*e+b*f+c*g+d)/Math.hypot(a,b,c);
 case 'periode-trigo':return 2/Math.abs(a);
 case 'derivee-trigo':return a*b*(question.includes('f(x)=a cos')?-1:1);
 case 'primitive-poly':return[a/3,b/2,c];
 case 'equation-differentielle':return[c+b/a,-b/a];
 case 'euler':return c+d*(a*c+b);
 case 'parametrique':return[a+d*g,b+e*g,c+f*g];
 case 'intersection-plan':return(g-a)/d;
 case 'integrale':return a*(d**3-c**3)/3+b*(d-c);
 case 'valeur-moyenne':return((a*c+b)+(a*d+b))/2;
 case 'esperance-somme':return a*c+b;
 case 'variance-somme':return c*c*a+b;
 case 'concentration':return a/b**2;
 case 'taille-echantillon':return Math.ceil(a/(b*b*c)-1e-9);
 case 'somme-geo':return total(Array.from({length:c+1},(_,i)=>a*b**i));
 case 'congruence':return rem(a,b);
 case 'congruence-solution':return Array.from({length:c},(_,i)=>i).find(x=>(a*x-b)%c===0);
 case 'complexe-produit':return[a*c-b*d,a*d+b*c];
 case 'complexe-inverse':{const m=Math.hypot(a,b)**2;return[a/m,-b/m];}
 case 'bezout':{const u=Array.from({length:b},(_,i)=>i).find(x=>(a*x-1)%b===0);return[u,(1-a*u)/b];}
 case 'complexe-module':return Math.hypot(a,b);
 case 'complexe-argument':return arg(a,b);
 case 'matrice-produit':{const x=[[a,b],[c,d]],y=[[e,f],[g,h]];return x.flatMap(row=>[0,1].map(j=>total(row.map((v,i)=>v*y[i][j]))));}
 case 'matrice-inverse':{const z=a*d-b*c;return[d/z,-b/z,-c/z,a/z];}
 case 'facteurs-premiers':{let n=a;return[2,3,5].map(p=>{let k=0;while(n%p===0){k++;n/=p;}return k;});}
 case 'fermat':{const result=BigInt(a)**BigInt(b)%BigInt(c);return Number(result);}
 case 'racines-complexes':return[-a/2,Math.sqrt(4*b-a*a)/2];
 case 'racines-cubique':{const b2=a+d,c2=b+d*b2;let delta=Math.sqrt(b2*b2-4*c2);return[(-b2-delta)/2,(-b2+delta)/2];}
 case 'puissance-i':{let x=a,y=0;for(let k=0;k<b;k++)[x,y]=[-y,x];return[x,y];}
 case 'moivre':{const t=a*b*Math.PI/6,ang=arg(Math.cos(t),Math.sin(t));return Math.abs(ang+1)<1e-9?1:ang;}
 case 'graphe':{const m=[[a,b,c],[d,e,f],[g,h,i]];let sum=0;for(let z=0;z<3;z++)if(m[j-1][z]&&m[z][k-1])sum++;return sum;}
 case 'markov':return b/(a+b);
 case 'complexe-distance':return Math.hypot(c-a,d-b);
 case 'racine-unite':return 2*b/a;
 case 'seuil-geometrique':{let n=0,v=a;while(v<c){v*=b;n++;}return n;}
 case 'regression':{const x=[a,c,e],y=[b,d,f],xm=avg(x),ym=avg(y),m=total(x.map((v,i)=>(v-xm)*(y[i]-ym)))/total(x.map(v=>(v-xm)**2));return[m,ym-m*xm];}
 default:throw Error('Oracle absent : '+family);
 }
}
