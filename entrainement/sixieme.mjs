import {q,decimal as D,fraction as F,numeric as N,choice as C,fields as P,rng} from './moteur.mjs';
import {variantes,melange} from './variantes.mjs';
export const CHAPTERS=Object.freeze([
'Nombres entiers et décimaux','Distances, milieu, cercles','Additionner, soustraire, problèmes','Données','Fractions (1)','Multiplier des nombres décimaux','Angles','Longueurs et périmètres','Diviser','Résoudre des problèmes','Médiatrice et symétrie axiale','Durées et horaires','Fractions (2) et pourcentages','Aires','Proportionnalité','Triangles','Pensée informatique','Probabilités','Volumes'
]);
export const DIFFICULTIES=['Découverte','Standard','Approfondissement'];
const records=[];
const add=(id,chapter,label,make)=>records.push({id,chapter,label,make});
const ex=(question,hint,steps,answer,meta,formula='')=>({question,hint,steps,answer,meta,formula});
// Écritures mathématiques délimitées : jamais de coupure au milieu d'un calcul.
export const M=s=>'[['+s+']]';
export const fmt=(n,d=1)=>D(q(n,d));
export const simplify=(a,b)=>{const v=q(a,b),g=b/v.d;return g===1?[]:['On divise le numérateur et le dénominateur par '+g+' : '+M(a+'/'+b+' = '+F(v))+'.'];};
// Horaire : 9 h, 9 h 05. Durée : 45 min, 2 h, 1 h 05 min.
const h=m=>Math.floor(m/60)+' h'+(m%60?' '+String(m%60).padStart(2,'0'):'');
const dur=m=>m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+String(m%60).padStart(2,'0')+' min':'');
export const pl=(n,mot)=>n>1?mot+'s':mot;
// Écriture avec un nombre fixé de décimales (3,40) ; prix : 3,50 € ou 4 €.
const pad=(n,t)=>t===1?String(n):Math.floor(n/t)+','+String(n%t).padStart(String(t).length-1,'0');
export const euro=c=>c%100?pad(c,100):String(c/100);
const r0=(a,b,t)=>(fmt(a,t).split(',')[1]??'').length!==(fmt(b,t).split(',')[1]??'').length;
const RANGS=['dixième','centième','millième'];

add('comparer',1,'Comparer deux nombres décimaux',(r,d)=>{
 const t=10**(d+1),a=r.int(10,80)*t+r.int(1,t-1);let b=a+r.pick([-1,0,1])*r.int(1,Math.min(9,t-1));
 if(d&&b!==a&&r.pick([true,false]))b=Math.round(b/10)*10; // 12,47 et 12,5 : longueurs différentes
 const z=a<b?'<':a>b?'>':'=',ai=Math.floor(a/t),bi=Math.floor(b/t),ad=String(a%t).padStart(d+1,'0'),bd=String(b%t).padStart(d+1,'0'),i=[...ad].findIndex((x,j)=>x!==bd[j]);
 const sa=fmt(a,t),sb=a===b?fmt(b,t)+'0':fmt(b,t),n=x=>(x.split(',')[1]??'').length,long=n(sa)===n(sb)?[]:[1];
 return ex('Quel symbole faut-il placer entre ces deux nombres ?','Écris les deux nombres avec autant de chiffres après la virgule.',[
 ...(a===b?['Un zéro à la fin de la partie décimale ne change pas la valeur du nombre : '+M(sa+' = '+sb)+'.']:[...long.map(()=>'On écrit les deux nombres avec autant de chiffres après la virgule : '+M(pad(a,t))+' et '+M(pad(b,t))+'.'),
 'On compare d’abord les parties entières : '+(ai!==bi?M(ai+' '+z+' '+bi)+'.':'elles sont égales à '+ai+'.'),
 ...(ai!==bi?[]:['On compare ensuite les chiffres des dixièmes, puis ceux des rangs suivants. Au rang des '+RANGS[i]+'s, les chiffres sont différents : '+M(ad[i]+' '+z+' '+bd[i])+'.'])]),
 'Donc '+M(sa+' '+z+' '+sb)+'.'],C(z,['<','=','>']),{a,b,t},sa+' … '+sb);});
add('arrondir',1,'Arrondir un nombre décimal',(r,d)=>{
 const t=10**d,a=r.int(10,850);let v=100*a+r.int(1,99);
 if(d===2)v=100*Math.floor(v/100)+10*(Math.floor(v/10)%10||3); // 6,358 au centième
 if(d&&Math.floor((v+50)/100)%10===0)v+=100; // l’arrondi garde un dernier chiffre non nul
 const digit=Math.floor(v/10)%10,z=Math.floor((v+50)/100),garde=Math.floor(v/100)%10,names=['à l’unité','au dixième','au centième'],rang=['unités','dixièmes','centièmes'][d];
 return ex('Arrondis ce nombre '+names[d]+'.','Regarde le chiffre situé juste à droite du chiffre des '+rang+'.',[
 'Le chiffre des '+rang+' est '+garde+'. Le chiffre situé juste à sa droite est '+digit+'.',
 digit<5?'Ce chiffre est inférieur à 5 : on garde le chiffre des '+rang+' et on supprime les chiffres situés à sa droite.':garde===9?'Ce chiffre est supérieur ou égal à 5 : on ajoute 1 au chiffre des '+rang+'. Comme '+M('9 + 1 = 10')+', il y a une retenue.':'Ce chiffre est supérieur ou égal à 5 : on ajoute 1 au chiffre des '+rang+' et on supprime les chiffres situés à sa droite.',
 'L’arrondi '+names[d]+' de '+M(fmt(v,100*t))+' est '+M(fmt(z,t))+'.'],N(q(z,t)),{v,t},fmt(v,100*t));});
add('rang',1,'Utiliser la numération décimale',(r,d)=>{
 const t=10**(d+1),entier=10*r.int(1,8)+r.int(1,9),mode=r.pick(['chiffre','valeur','nombre']),rank=RANGS[d],position=['premier','deuxième','troisième'][d],den=t;
 if(mode==='chiffre'){ // le rang demandé n’est pas toujours le dernier
  const dec=Array.from({length:Math.max(2,d+1)},()=>r.int(1,9)),shown=entier+','+dec.join(''),k=r.int(0,dec.length-1),digit=dec[k];
  return ex('Dans le nombre '+M(shown)+', quel est le chiffre des '+RANGS[k]+'s ?','Le premier chiffre après la virgule est celui des dixièmes.',['Le chiffre des '+RANGS[k]+'s est le '+['premier','deuxième','troisième'][k]+' chiffre après la virgule.','Le chiffre des '+RANGS[k]+'s est '+M(String(digit))+'.'],N(digit,'Chiffre des '+RANGS[k]+'s'),{shown,k,mode});
 }
 const v=entier*t+r.int(1,t-1),digit=v%10||1,w=v-v%10+digit,shown=pad(w,t);
 if(mode==='valeur')return ex('Dans le nombre '+M(shown)+', que vaut le chiffre des '+rank+'s ? Donne sa valeur en unités.','Un '+rank+' vaut '+M('1/'+den)+' d’unité.',['Le chiffre des '+rank+'s est le '+position+' chiffre après la virgule : c’est '+digit+'.','Il représente '+digit+' '+pl(digit,rank)+', soit '+M(digit+'/'+den+' = '+fmt(digit,den))+'.'],N(q(digit,den),'Valeur en unités'),{w,t,digit,mode});
 return ex('Combien de '+rank+'s y a-t-il en tout dans le nombre '+M(shown)+' ?','Une unité contient '+den+' '+rank+'s. Compte tous les '+rank+'s, y compris ceux des unités.',[
 'Les '+entier+' unités représentent '+M(entier+' × '+den+' = '+entier*den)+' '+rank+'s.',
 'La partie décimale représente '+(w%t)+' '+pl(w%t,rank)+'.',
 M(entier*den+' + '+(w%t)+' = '+w)+'.',
 'Il y a '+w+' '+rank+'s en tout dans '+M(shown)+'.'],N(w,'Nombre de '+rank+'s'),{w,t,mode});
});
add('milieu',2,'Calculer une longueur connaissant un milieu',(r,d)=>{
 const a=r.int(3,18+d*5),t=d===2?10:1;
 return ex('M est le milieu du segment [AB]. '+M('AB = '+fmt(2*a,t)+' cm')+'. Calcule AM.','Le milieu appartient au segment et est à égale distance de ses extrémités.',[
 M('AM = MB')+' et '+M('AB = AM + MB')+'.',M('AM = AB ÷ 2')+'.',M('AM = '+fmt(2*a,t)+' ÷ 2 = '+fmt(a,t)+' cm')+'.'],N(q(a,t),'AM en cm'),{a,t});});
add('cercle',2,'Passer du rayon au diamètre, et inversement',(r,d)=>{
 const t=d===2?10:1,a=r.int(2,12+d*5),inverse=r.pick([true,false]),R=fmt(a,t),D2=fmt(2*a,t);
 return inverse?ex('Le diamètre d’un cercle mesure '+M(D2+' cm')+'. Combien mesure son rayon ?','Un diamètre passe par le centre du cercle : combien contient-il de rayons ?',['Le rayon est la moitié du diamètre.','Rayon : '+M(D2+' ÷ 2 = '+R)+'.','Le rayon mesure '+M(R+' cm')+'.'],N(q(a,t),'Rayon en cm'),{a,t,inverse})
 :ex('Le rayon d’un cercle mesure '+M(R+' cm')+'. Combien mesure son diamètre ?','Un diamètre passe par le centre du cercle : combien contient-il de rayons ?',['Le diamètre est le double du rayon.','Diamètre : '+M('2 × '+R+' = '+D2)+'.','Le diamètre mesure '+M(D2+' cm')+'.'],N(q(2*a,t),'Diamètre en cm'),{a,t,inverse});});
add('somme',3,'Additionner des nombres décimaux',(r,d)=>{
 const t=d?100:10,x=d===2?r.pick([r.int(12,150)*100,r.int(31,600)*10]):r.int(3,60)*t+r.int(1,t-1),y=r.int(2,40)*t+(d===2?10*r.int(0,9)+r.int(1,9):r.int(1,t-1));
 // Approfondissement : 105 + 6,07 ou 7,6 + 18,95, avec des nombres de chiffres différents.
 const [a,b]=d===2&&r.pick([true,false])?[y,x]:[x,y];
 return ex('Calcule la somme.','Aligne les virgules avant d’additionner les chiffres de même rang.',[
...(r0(a,b,t)?['On écrit les deux nombres avec autant de chiffres après la virgule : '+M(pad(a,t))+' et '+M(pad(b,t))+'.']:[]),'On pose l’addition en alignant les virgules, puis on calcule.',M(fmt(a,t)+' + '+fmt(b,t)+' = '+fmt(a+b,t))+'.'],N(q(a+b,t)),{a,b,t},fmt(a,t)+' + '+fmt(b,t));});
add('difference',3,'Soustraire des nombres décimaux',(r,d)=>{
 const t=d?100:10,b=r.int(4,50)*t+(d===2?10*r.int(0,9)+r.int(1,9):r.int(1,t-1)),a=d===2?(r.pick([true,false])?100*r.int(Math.floor(b/100)+1,Math.floor(b/100)+30):10*r.int(Math.floor(b/10)+1,Math.floor(b/10)+300)):b+r.int(1,30*t); // 15 − 6,43
 return ex('Calcule la différence.','Aligne les virgules et complète par des zéros si nécessaire.',[
...(r0(a,b,t)?['On écrit les deux nombres avec autant de chiffres après la virgule : '+M(pad(a,t))+' et '+M(pad(b,t))+'.']:[]),'On pose la soustraction en alignant les virgules, puis on calcule.',M(fmt(a,t)+' − '+fmt(b,t)+' = '+fmt(a-b,t))+'.'],N(q(a-b,t)),{a,b,t},fmt(a,t)+' − '+fmt(b,t));});
add('effectif',4,'Calculer un effectif',(r,d)=>{
 const a=r.int(4,9+d),b=r.int(3,8+d),c=r.int(5,9+d);
 return ex('Chaque élève de la classe a indiqué un seul moyen de transport principal. Combien d’élèves ont répondu ?','Additionne les trois effectifs : un élève ne figure que dans une catégorie.',[
 M(a+' + '+b+' = '+(a+b))+'.',M((a+b)+' + '+c+' = '+(a+b+c))+'.','L’effectif total est de '+(a+b+c)+' élèves.'],N(a+b+c,'Nombre d’élèves'),{a,b,c},'À pied : '+a+'\nEn bus : '+b+'\nÀ vélo : '+c);});
add('filtre',4,'Sélectionner les données qui répondent à un critère',(r,d)=>{
 const lo=d===0?8:5,hi=d===0?15:25,rows=Array.from({length:4},()=>r.int(lo,hi)),threshold=r.int(d===0?10:12,d===0?13:18);
 const criterion=d===0?'au moins':d===1?'strictement plus de':'au plus',keep=v=>d===0?v>=threshold:d===1?v>threshold:v<=threshold,n=rows.filter(keep).length;
 return ex('Voici les durées, en minutes, de quatre trajets vers le collège. Combien de trajets ont duré '+criterion+' '+threshold+' minutes ?','« '+criterion.charAt(0).toUpperCase()+criterion.slice(1)+' » : '+['supérieur ou égal','strictement supérieur','inférieur ou égal'][d]+'.',[
 'On conserve les durées '+['supérieures ou égales à','strictement supérieures à','inférieures ou égales à'][d]+' '+threshold+' minutes.',n?'Durées retenues : '+rows.filter(keep).map(x=>M(x+' min')).join(', ')+'.':'Aucune durée ne satisfait ce critère.',n===0?'Le nombre de trajets qui conviennent est 0.':n===1?'Un trajet convient.':'Il y a '+n+' trajets qui conviennent.'],N(n,'Nombre de trajets'),{rows,threshold,criterion},rows.map((x,i)=>'Trajet '+(i+1)+' : '+x+' min').join('\n'));});
add('partage',5,'Écrire la fraction correspondant à un partage',(r,d)=>{
 const b=r.int(3,8+d*4),a=r.int(1,b-1);
 return ex('Une tablette de chocolat est partagée en '+b+' parts égales. On mange '+a+' '+pl(a,'part')+'. Quelle fraction de la tablette a été mangée ?','Le dénominateur est le nombre total de parts égales ; le numérateur est le nombre de parts mangées.',[
 'Le dénominateur est '+b+'.','Le numérateur est '+a+'.','La fraction cherchée est '+M(a+'/'+b)+'.',...simplify(a,b)],N(q(a,b),'Fraction de la tablette','fraction'),{a,b});});
add('quotient-fraction',5,'Passer d’une fraction à une écriture décimale',(r,d)=>{
 const b=r.pick(d===0?[2,5,10]:d===1?[2,4,5,10]:[4,8,20,25]),a=r.int(1,b*2);
 const base=[10,100,1000].find(x=>x%b===0),factor=base/b;
 return ex('Donne une écriture décimale de cette fraction.','Une fraction représente le quotient du numérateur par le dénominateur.',[
 'Le numérateur est '+a+' et le dénominateur est '+b+'.',M(a+'/'+b+' = '+a+' ÷ '+b)+'.',...(factor===1?[]:['On multiplie le numérateur et le dénominateur par '+factor+' : '+M(a+'/'+b+' = '+a*factor+'/'+base)+'.']),M(a*factor+'/'+base+' = '+fmt(a,b))+'.'],N(q(a,b)),{a,b},a+'/'+b);});
add('produit',6,'Multiplier des nombres décimaux',(r,d)=>{
 const p=d===2?2:1,s=d===0?0:1,a0=r.int(12,73),b0=r.int(2,d===0?9:29),a=a0%10?a0:a0+1,b=b0%10?b0:b0+1;
 return ex('Calcule le produit.','Calcule d’abord sans les virgules, puis place la virgule dans le résultat.',[
 M(a+' × '+b+' = '+a*b)+'.',s?'On a multiplié le premier facteur par '+10**p+' et le second par '+10**s+'. Le produit a donc été multiplié par '+10**(p+s)+'.':'On a multiplié '+M(fmt(a,10**p))+' par '+10**p+'. Le produit a donc été multiplié par '+10**p+'.',
 'On divise '+a*b+' par '+10**(p+s)+'.',M(fmt(a,10**p)+' × '+fmt(b,10**s)+' = '+fmt(a*b,10**(p+s)))+'.'],N(q(a*b,10**(p+s))),{a,b,p,s},fmt(a,10**p)+' × '+fmt(b,10**s));});
add('puissance-dix',6,'Multiplier par 10, 100, 1 000, 0,1, 0,01 ou 0,001',(r,d)=>{
 const k=r.pick(d===0?[1,2]:d===1?[1,2,-1]:[1,2,3,-1,-2,-3]),t=k===-3?1:k===-2?10:100,a=r.int(21,935),u=k>=0?10**k:1,w=k>=0?1:10**(-k);
 return ex('Calcule le produit.','Réfléchis à la valeur de chaque chiffre après la multiplication.',[
 k>0?'Chaque chiffre prend une valeur '+10**k+' fois plus grande : il se décale de '+k+' '+pl(k,'rang')+' vers la gauche.':'Multiplier par '+M(fmt(u,w))+' revient à diviser par '+10**(-k)+'. Chaque chiffre prend une valeur '+10**(-k)+' fois plus petite : il se décale de '+(-k)+' '+pl(-k,'rang')+' vers la droite.',
 M(fmt(a,t)+' × '+fmt(u,w)+' = '+fmt(a*u,t*w))+'.'],N(q(a*u,t*w)),{a,t,k},fmt(a,t)+' × '+fmt(u,w));});
add('type-angle',7,'Reconnaître le type d’un angle',(r,d)=>{
 const types=['Aigu','Droit','Obtus','Plat','Nul','Plein'],k=r.int(0,d===0?2:d===1?4:5),a=[r.int(1,89),90,r.int(91,179),180,0,360][k];
 return ex('Un angle a pour mesure '+M(a+'°')+'. Quel est son type ?','Compare sa mesure à 0°, 90°, 180° et 360°.',[
 ['Sa mesure est strictement comprise entre 0° et 90°.','Sa mesure est exactement 90°.','Sa mesure est strictement comprise entre 90° et 180°.','Sa mesure est exactement 180°.','Sa mesure est exactement 0°.','Sa mesure est exactement 360° : un tour complet.'][k],
 'C’est un angle '+types[k].toLowerCase()+'.'],C(types[k],types.slice(0,d===0?3:d===1?5:6)),{a});});
add('bissectrice',7,'Utiliser la bissectrice d’un angle',(r,d)=>{
 const a=r.int(12,40+d*15);
 return ex('L’angle '+M('∠AOB')+' mesure '+M(2*a+'°')+'. La demi-droite [OC) est sa bissectrice. Quelle est la mesure de l’angle '+M('∠AOC')+' ?','La bissectrice d’un angle est la demi-droite qui partage cet angle en deux angles de même mesure.',[
 'La demi-droite [OC) est la bissectrice de l’angle '+M('∠AOB')+' ; les angles '+M('∠AOC')+' et '+M('∠COB')+' ont donc la même mesure.','La somme de leurs mesures vaut '+M(2*a+'°')+'.',M(2*a+'° ÷ 2 = '+a+'°')+'.'],N(a,'Mesure en degrés'),{a});});
add('perimetre',8,'Calculer un périmètre',(r,d)=>{
 const t=d===2?10:1,a=r.int(5,18+d*5),b=r.int(2,a-1);
 return ex('Un rectangle a pour longueur '+M(fmt(a,t)+' cm')+' et pour largeur '+M(fmt(b,t)+' cm')+'. Calcule son périmètre.','Le périmètre est la longueur du contour.',[
 'Les côtés opposés d’un rectangle ont la même longueur.',M('P = 2 × (L + l)')+'.',M('P = 2 × ('+fmt(a,t)+' + '+fmt(b,t)+')')+'.',M('P = 2 × '+fmt(a+b,t)+' = '+fmt(2*(a+b),t)+' cm')+'.'],N(q(2*(a+b),t),'Périmètre en cm'),{a,b,t});});
const convertir=(r,d,table,question,rappel)=>{
 // d = 0 : vers une unité plus petite ; d = 1 : les deux sens ; d = 2 : les deux sens, avec des nombres décimaux.
 const [grand,petit,f]=r.pick(table),vers=d===0||r.pick([true,false]),t=vers?10**d:d===2?10:1;
 const a=vers?r.int(2,30+20*d):r.int(3,95)*(f===10?1:f/20),n=vers?a*f:a,den=vers?t:t*f,u=vers?grand:petit,w=vers?petit:grand;
 return ex(question+' : '+M(fmt(a,t)+' '+u+' = … '+w)+'.',rappel(grand,petit,f),[
 M('1 '+grand+' = '+f+' '+petit)+'.',vers?'On passe à une unité plus petite : on multiplie par '+f+'.':'On passe à une unité plus grande : on divise par '+f+'.',
 M(fmt(a,t)+(vers?' × ':' ÷ ')+f+' = '+fmt(n,den))+'.','Donc '+M(fmt(a,t)+' '+u+' = '+fmt(n,den)+' '+w)+'.'],N(q(n,den),'Réponse en '+w),{a,t,f,vers});};
add('longueur-conversion',8,'Convertir des longueurs',(r,d)=>convertir(r,d,[['m','cm',100],['km','m',1000],['cm','mm',10]],'Convertis cette longueur',(g,p,f)=>'Combien de '+p+' y a-t-il dans '+M('1 '+g)+' ?'));
add('division-euclidienne',9,'Effectuer une division euclidienne',(r,d)=>{
 const b=r.int(2,9+4*d),c=r.int(3,10+10*d),rem=r.int(0,b-1),a=b*c+rem;
 return ex('Effectue la division euclidienne de '+a+' par '+b+'. Donne le quotient et le reste.','Cherche le plus grand multiple du diviseur qui ne dépasse pas le dividende.',[
 M(b+' × '+c+' = '+b*c)+' et '+M(b+' × '+(c+1)+' = '+b*(c+1))+'.',M(a+' − '+b*c+' = '+rem)+'.',M(a+' = '+b+' × '+c+' + '+rem)+', avec '+M('0 ≤ '+rem+' < '+b)+'.'],P(N(c,'Quotient'),N(rem,'Reste')),{a,b});});
add('division-decimale',9,'Diviser un nombre décimal par un entier',(r,d)=>{
 // Découverte : 8,4 ÷ 2. Standard : 8,04 ÷ 6. Approfondissement : 15 ÷ 4 ou 3,3 ÷ 5 (on ajoute des zéros).
 let a,b,p; // dividende a/10^p
 if(d<2){p=d+1;b=r.int(2,9);a=b*(d?r.int(101,260):r.int(11,60));}
 else{p=r.pick([0,1]);b=r.pick(p?[2,4,5]:[4,5,8]);a=p?r.int(11,95):r.int(3,45);if(a%b===0)a++;}
 let k=p;while(a*10**(k-p)%b)k++;
 const A=a*10**(k-p),n=A/b,D1=fmt(a,10**p),rang=RANGS[k-1]+'s';
 return ex('Calcule ce quotient.',k>p?'Tu peux écrire des zéros après la virgule du dividende pour continuer la division.':'Combien de '+rang+' y a-t-il en tout dans '+M(D1)+' ? Partage-les.',[
 ...(k>p?['On ajoute des zéros pour continuer la division : '+M(D1+' = '+pad(A,10**k))+'.']:[]),
 M(D1)+', c’est '+A+' '+rang+'.',M(A+' ÷ '+b+' = '+n)+' : le quotient est '+n+' '+rang+'.',M(D1+' ÷ '+b+' = '+fmt(n,10**k))+'.'],N(q(n,10**k)),{a,b,p,k},D1+' ÷ '+b);});
add('somme-difference',10,'Résoudre un problème avec un schéma en barres',(r,d)=>{
 const a=r.int(6,25+d*20),b=r.int(2,12+d*6),sum=2*a+b;
 return ex('Lina et Sami ont ensemble '+sum+' cartes. Lina a '+b+' cartes de plus que Sami. Combien Lina a-t-elle de cartes ?','Retire les cartes de plus à Lina : les deux parts restantes sont égales.',[
 M(sum+' − '+b+' = '+2*a)+'.','Il reste alors autant de cartes à Lina qu’à Sami : le total restant est le double du nombre de cartes de Sami.',M(2*a+' ÷ 2 = '+a)+'.','Lina a '+M(a+' + '+b+' = '+(a+b))+' cartes.','Vérification : '+M(a+' + '+(a+b)+' = '+sum)+' cartes au total et '+M((a+b)+' − '+a+' = '+b)+' cartes d’écart.'],N(a+b,'Nombre de cartes de Lina'),{a,b,sum});});
add('motif',10,'Étudier un motif évolutif',(r,d)=>{
 const a=r.int(2,7),b=r.int(2,5+d),k=r.int(3,7+d*3);
 return ex('Le motif numéro 1 contient '+a+' carrés. À chaque étape, on ajoute '+b+' carrés pour obtenir le motif suivant. Combien de carrés contient le motif numéro '+k+' ?','Combien de fois ajoute-t-on '+b+' carrés pour passer du motif 1 au motif '+k+' ?',[
 'Du motif 1 au motif '+k+', il y a '+M(k+' − 1 = '+(k-1))+' étapes.','On ajoute '+M((k-1)+' × '+b+' = '+(k-1)*b)+' carrés.',M(a+' + '+(k-1)*b+' = '+(a+(k-1)*b))+'.','Le motif numéro '+k+' contient '+(a+(k-1)*b)+' carrés.'],N(a+(k-1)*b,'Nombre de carrés'),{a,b,k});});
add('mediatrice',11,'Utiliser la propriété de la médiatrice',(r,d)=>{
 const a=r.int(3,12+d*5),b=r.pick([true,false])?a:a+r.int(1,5+d);
 return ex('A et B sont deux points distincts. '+M('MA = '+a+' cm')+' et '+M('MB = '+b+' cm')+'. Le point M appartient-il à la médiatrice de [AB] ?','Un point est sur la médiatrice d’un segment s’il est à égale distance de ses deux extrémités. Sinon, il n’y est pas.',[
 a===b?M('MA = MB')+'.':M('MA ≠ MB')+'.',a===b?'M est à égale distance de A et de B, donc il appartient à la médiatrice de [AB].':'M n’est pas à égale distance de A et de B, donc il n’appartient pas à la médiatrice de [AB].'],C(a===b?'Oui':'Non',['Oui','Non']),{a,b});});
add('symetrie',11,'Utiliser la symétrie axiale',(r,d)=>{
 const t=d===0?1:10,a=r.int(4*t,8*t),b=r.int(4*t,8*t),c=r.int(Math.abs(a-b)+t,a+b-t),p=a+b+c,f=n=>fmt(n,t),DEB='Le triangle A′B′C′ est le symétrique du triangle ABC par rapport à une droite. ',K='La symétrie axiale conserve les longueurs.';
 if(d===2)return ex(DEB+'Le périmètre du triangle ABC est '+M(f(p)+' cm')+'. On sait que '+M('AB = '+f(a)+' cm')+' et '+M('BC = '+f(b)+' cm')+'. Calcule la longueur A′C′.','Calcule d’abord la longueur AC.',['On calcule AC : on enlève les deux longueurs connues au périmètre.',M(f(a)+' + '+f(b)+' = '+f(a+b))+'.',M('AC = '+f(p)+' − '+f(a+b)+' = '+f(c)+' cm')+'.',K+' '+M('A′C′ = AC')+'.',M('A′C′ = '+f(c)+' cm')+'.'],N(q(c,t),'A′C′ en cm'),{n:1});
 return ex(DEB+M('AB = '+f(a)+' cm')+', '+M('BC = '+f(b)+' cm')+' et '+M('AC = '+f(c)+' cm')+'. Calcule le périmètre du triangle A′B′C′.','Que devient une longueur quand on construit une figure symétrique ?',[K,M('A′B′ = '+f(a)+' cm')+', '+M('B′C′ = '+f(b)+' cm')+' et '+M('A′C′ = '+f(c)+' cm')+'.',M('P = '+f(a)+' + '+f(b)+' + '+f(c)+' = '+f(p)+' cm')+'.','Le périmètre du triangle A′B′C′ est '+M(f(p)+' cm')+'.'],N(q(p,t),'Périmètre en cm'),{n:1});});
add('duree',12,'Calculer ou convertir une durée',(r,d)=>{
 const a=r.int(7*60,16*60);let delta=d===0?r.int(20,59):r.int(61,60+60*d);if(delta%60===0)delta++;
 const b=a+delta,ronde=Math.ceil(a/60)*60,x=ronde-a,y=b-ronde,steps=[];
 if(x===0)steps.push('De '+M(h(a))+' à '+M(h(b))+' : '+M(dur(delta))+'.');
 else if(y<=0)steps.push('Les deux horaires sont dans la même heure : on soustrait les minutes.',M((b%60||60)+' − '+a%60+' = '+delta)+'.');
 else{
  steps.push('On avance par étapes, en passant par l’heure ronde.','De '+M(h(a))+' à '+M(h(ronde))+' : '+M(x+' min')+'.','De '+M(h(ronde))+' à '+M(h(b))+' : '+M(dur(y))+'.');
  const m=x+y%60,H=Math.floor(y/60);
  if(y%60)steps.push('On ajoute les minutes : '+M(x+' + '+y%60+' = '+m)+'.');
  if(m>=60)steps.push(M(m+' min = '+dur(m))+'.');
  if(H)steps.push('On ajoute '+(H>1?'les ':'l’heure : ')+(H>1?H+' heures : ':'')+M(H+' h + '+dur(m)+' = '+dur(delta))+'.');
 }
 steps.push('Le trajet dure '+M(dur(delta))+'.');
 return ex('Un trajet commence à '+M(h(a))+' et se termine à '+M(h(b))+', le même jour. Combien de temps dure-t-il ?','Avance par étapes, en passant par l’heure ronde.',steps,d===0?N(delta,'Durée en minutes'):P(N(Math.floor(delta/60),'Heures'),N(delta%60,'Minutes')),{a,b});});
add('horaire',12,'Calculer un horaire',(r,d)=>{
 const a=r.int(7*60,16*60),duration=r.int(20,60+60*d),b=a+duration,ronde=Math.ceil(a/60)*60,x=ronde-a,y=duration-x,steps=[];
 if(duration>=60)steps.push(M(duration+' min = '+dur(duration))+'.');
 if(x===0)steps.push(M(h(a))+' plus '+M(dur(duration))+', cela donne '+M(h(b))+'.');
 else if(y<0)steps.push('On reste dans la même heure : '+M(a%60+' + '+duration+' = '+b%60)+'.');
 else{
  steps.push('De '+M(h(a))+' à '+M(h(ronde))+' : '+M(x+' min')+'.');
  if(y>0)steps.push('Il reste '+M(duration+' − '+x+' = '+y+' min')+(y>=60?', soit '+M(dur(y)):'')+'.',M(h(ronde))+' plus '+M(dur(y))+', cela donne '+M(h(b))+'.');
 }
 steps.push('Le train arrive à '+M(h(b))+'.');
 return ex('Un train part à '+M(h(a))+'. Le voyage dure '+M(duration+' min')+'. À quelle heure arrive-t-il, le même jour ?','Avance d’abord jusqu’à l’heure ronde, puis ajoute le temps qui reste.',steps,P(N(Math.floor(b/60),'Heures'),N(b%60,'Minutes')),{a,duration});});
add('somme-fractions',13,'Additionner et soustraire des fractions',(r,d)=>{
 const b=r.int(3,9+4*d),a=r.int(1,b-1),c=r.int(1,b-1);
 return ex('Calcule la somme.','Les fractions ont le même dénominateur : additionne seulement les numérateurs.',[
 'Les parts ont toutes la même taille.','On additionne les numérateurs : '+M(a+' + '+c+' = '+(a+c))+'.','On garde le dénominateur '+b+' : '+M(a+'/'+b+' + '+c+'/'+b+' = '+(a+c)+'/'+b)+'.',...simplify(a+c,b)],N(q(a+c,b),'Ta réponse','fraction'),{a,b,c},a+'/'+b+' + '+c+'/'+b);});
add('fraction-nombre',13,'Calculer une fraction d’un nombre',(r,d)=>{
 const b=r.int(2,6+3*d),a=r.int(1,b-1),k=r.int(2,10+5*d),n=b*k;
 return ex('Calcule '+M(a+'/'+b)+' de '+n+'.','Divise le nombre par le dénominateur, puis multiplie par le numérateur.',[
 'On partage '+n+' en '+b+' parts égales. Une part vaut '+M(n+' ÷ '+b+' = '+k)+'.',M(a+' × '+k+' = '+a*k)+'.'],N(a*k),{a,b,n});});
add('pourcentage',13,'Calculer un pourcentage d’une quantité',(r,d)=>{
 const p=r.pick(d===0?[10,25,50,75]:d===1?[5,15,20,30,40,60]:[12,18,35,45,65,85]),n=100*r.int(1,4+d);
 return ex('Calcule '+M(p+' %')+' de '+n+'.','Un pourcentage est une fraction de dénominateur 100.',[
 M(p+' % = '+p+'/100')+'.',M(n+' ÷ 100 = '+n/100)+'.',M(n/100+' × '+p+' = '+n*p/100)+'.'],N(n*p/100),{p,n});});
add('aire',14,'Calculer l’aire d’un rectangle ou d’un carré',(r,d)=>{
 const a=r.int(4,15+d*5),b=r.int(2,a-1),t=d===2?10:1;
 return ex('Un rectangle mesure '+M(fmt(a,t)+' cm')+' de longueur et '+M(fmt(b,t)+' cm')+' de largeur. Calcule son aire.','L’aire est une mesure de la surface. Multiplie la longueur par la largeur.',[
 M('A = L × l')+'.',M('A = '+fmt(a,t)+' × '+fmt(b,t)) +'.',M('A = '+fmt(a*b,t*t)+' cm²')+'.'],N(q(a*b,t*t),'Aire en cm²'),{a,b,t});});
add('aire-conversion',14,'Convertir des aires',(r,d)=>convertir(r,d,[['m²','dm²',100],['dm²','cm²',100]],'Convertis cette aire',(g,p)=>'Un carré de côté '+M('1 '+g.replace('²',''))+' a aussi un côté de '+M('10 '+p.replace('²',''))+'. Combien de '+p+' contient-il ?'));
add('proportionnalite',15,'Résoudre un problème de proportionnalité',(r,d)=>{
 const a=r.int(2,5+d),u=r.int(d?25:13,90)*(d===2?5:d?5:10),b=a+r.int(1,6+d);
 return ex(a+' cahiers identiques coûtent '+M(euro(a*u)+' €')+'. Chaque cahier est toujours vendu au même prix. Combien coûtent '+b+' cahiers ?','Calcule d’abord le prix d’un cahier.',[
 M(euro(a*u)+' ÷ '+a+' = '+euro(u)+' €')+' pour un cahier.',M(b+' × '+euro(u)+' = '+euro(b*u)+' €')+' pour '+b+' cahiers.'],N(q(b*u,100),'Prix en euros','euro'),{a,u,b});});
add('echelle',15,'Utiliser une échelle donnée',(r,d)=>{
 const t=d===2?10:1,a=r.int(d===2?15:2,d===2?95:8+d),k=r.pick(d===0?[50,100,200]:d===1?[50,100,200,500]:[200,500,1000,2500]);
 return ex('Sur un plan à l’échelle '+M('1/'+k)+', un segment mesure '+M(fmt(a,t)+' cm')+'. Quelle longueur réelle représente-t-il, en mètres ?','À l’échelle '+M('1/'+k)+', '+M('1 cm')+' sur le plan représente '+M(k+' cm')+' dans la réalité.',[
 M(fmt(a,t)+' × '+k+' = '+fmt(a*k,t)+' cm')+'.',M(fmt(a*k,t)+' ÷ 100 = '+fmt(a*k,100*t)+' m')+'.'],N(q(a*k,100*t),'Longueur réelle en m'),{a,k,t});});
add('triangle-angles',16,'Calculer la mesure du troisième angle d’un triangle',(r,d)=>{
 const a=r.int(25,75+d*10),b=r.int(20,Math.min(95,160-a)),c=180-a-b;
 return ex('Dans le triangle ABC, l’angle en A mesure '+M(a+'°')+' et l’angle en B mesure '+M(b+'°')+'. Calcule la mesure de l’angle en C.','La somme des mesures des trois angles d’un triangle est égale à 180°.',[
 M(a+'° + '+b+'° = '+(a+b)+'°')+'.',M('180° − '+(a+b)+'° = '+c+'°')+'.','L’angle en C mesure '+M(c+'°')+'.'],N(c,'Mesure en degrés'),{a,b});});
add('triangle-existence',16,'Savoir si un triangle existe',(r,d)=>{
 const a=r.int(2,8+d),b=r.int(a,13+d),c=b+r.int(0,a+3);
 return ex('Peut-on construire un triangle (non aplati) dont les côtés mesurent '+M(a+' cm')+', '+M(b+' cm')+' et '+M(c+' cm')+' ?','Compare la plus grande longueur à la somme des deux autres.',[
 'La plus grande longueur est '+M(c+' cm')+'. On la compare à la somme des deux autres.',M(a+' + '+b+' = '+(a+b))+'.',M(c+(c<a+b?' < ':c===a+b?' = ':' > ')+(a+b))+'.',
 c<a+b?'La plus grande longueur est inférieure à la somme des deux autres : on peut construire ce triangle.':c===a+b?'La plus grande longueur est égale à la somme des deux autres : les trois points seraient alignés, le triangle serait aplati.':'La plus grande longueur est supérieure à la somme des deux autres : on ne peut pas construire ce triangle.'],C(c<a+b?'Oui':'Non',['Oui','Non']),{a,b,c});});
add('boucle',17,'Exécuter un programme',(r,d)=>{
 if(d&&r.pick([true,false])){
  const a=r.int(1,6),f=r.pick(d===1?[2]:[2,3]),n=r.int(2,f===2?4:3),steps=[];let v=a;
  for(let i=1;i<=n;i++){steps.push('Après '+i+' '+pl(i,'répétition')+' : '+M(v+' × '+f+' = '+v*f)+'.');v*=f;}
  steps.push('À la fin, on obtient '+v+'.');
  return ex('Quel nombre obtient-on à la fin de ce programme ?','Note le résultat après chaque répétition.',steps,N(v),{a,f,n},'Nombre de départ : '+a+'\nRépéter '+n+' fois : multiplier par '+f);
 }
 const a=r.int(0,10),b=r.int(1,6+d*3),n=r.int(2,5+d*3);
 return ex('Quel nombre obtient-on à la fin de ce programme ?','Combien ajoute-t-on en tout ?',[
 'On ajoute '+n+' fois le nombre '+b+' : '+M(n+' × '+b+' = '+n*b)+'.',M(a+' + '+n*b+' = '+(a+n*b))+'.','À la fin, on obtient '+(a+n*b)+'.'],N(a+n*b),{a,b,n},'Nombre de départ : '+a+'\nRépéter '+n+' fois : ajouter '+b);});
add('probabilite',18,'Calculer une probabilité en situation d’équiprobabilité',(r,d)=>{
 const situation=r.pick(['de','cartes','jetons']);
 if(situation==='jetons'){
  const a=r.int(1,5+2*d),b=r.int(1,5+2*d),c=d===2?r.int(1,6):0,n=a+b+c,cible=r.pick(c?['A','B','C']:['A','B']),m={A:a,B:b,C:c}[cible],j=(k,l)=>k+' '+pl(k,'jeton')+' '+pl(k,'marqué')+' '+l;
  return ex('Un sac contient '+(c?j(a,'A')+', '+j(b,'B')+' et '+j(c,'C'):j(a,'A')+' et '+j(b,'B'))+'. Ces jetons sont indiscernables au toucher. On tire un jeton au hasard. Quelle est la probabilité de tirer un jeton marqué '+cible+' ?','Compte tous les jetons du sac : chacun a la même chance d’être tiré.',[
  'Il y a '+M(a+' + '+b+(c?' + '+c:'')+' = '+n)+' jetons, donc '+n+' issues équiprobables.','Issues favorables : '+m+' '+pl(m,'jeton')+' '+pl(m,'marqué')+' '+cible+'.','La probabilité est '+M(m+'/'+n)+'.',...simplify(m,n)],N(q(m,n),'Probabilité','fraction'),{n,m});
 }
 const de=situation==='de',n=de?r.pick(d===0?[6]:[6,8,10]):r.pick(d===0?[8,10]:d===1?[10,12]:[15,20]),k=r.int(2,n-1);
 const [texte,test]=r.pick([['un nombre pair',x=>x%2===0],['un nombre impair',x=>x%2===1],['le nombre '+k,x=>x===k],['un nombre strictement inférieur à '+k,x=>x<k],
  ...(d?[['un multiple de 3',x=>x%3===0],['un nombre supérieur ou égal à '+k,x=>x>=k]]:[]),...(d===2?[['un nombre strictement supérieur à '+n,()=>false],['un nombre inférieur ou égal à '+n,()=>true]]:[])]);
 const F0=Array.from({length:n},(_,i)=>i+1).filter(test),m=F0.length;
 return ex((de?'On lance un dé équilibré à '+n+' faces, numérotées de 1 à '+n+'.':'On tire au hasard une carte parmi '+n+' cartes identiques au toucher, numérotées de 1 à '+n+'.')+' Quelle est la probabilité d’obtenir '+texte+' ?','Compte les issues possibles, puis les issues favorables.',[
 'Il y a '+n+' issues possibles, équiprobables.',m===0?'Aucune issue n’est favorable : l’événement est impossible.':m===n?'Toutes les issues sont favorables : l’événement est certain.':m===1?'Il y a une seule issue favorable : '+F0[0]+'.':m>10?'Issues favorables : les nombres de '+F0[0]+' à '+F0[m-1]+'. Il y en a '+m+'.':'Issues favorables : '+F0.join(' ; ')+'. Il y en a '+m+'.',
 'La probabilité est '+M(m+'/'+n)+'.',...simplify(m,n)],N(q(m,n),'Probabilité','fraction'),{n,m});});
add('frequence',18,'Calculer une fréquence observée',(r,d)=>{
 const n=r.pick(d===0?[10,20]:d===1?[20,40,50]:[40,50,100]),spread=d===0?0.4:d===1?0.3:0.2,a=r.int(Math.ceil(n*(0.5-spread)),Math.floor(n*(0.5+spread)));
 return ex('On lance une pièce équilibrée '+n+' fois. Elle tombe '+a+' fois sur pile. Quelle est la fréquence d’apparition de pile, écrite sous la forme d’un nombre entre 0 et 1 ?','Une fréquence est le quotient de l’effectif observé par le nombre total d’essais.',[
 'Le nombre de lancers donnant pile est '+a+'.','Le nombre total de lancers est '+n+'.',M('f = '+a+'/'+n+' = '+fmt(a,n))+'.','La probabilité d’obtenir pile est '+M('1/2 = 0,5')+'. La fréquence observée peut être différente, surtout quand on fait peu de lancers.'],N(q(a,n),'Fréquence'),{a,n});});
add('volume',19,'Calculer le volume d’un pavé droit',(r,d)=>{
 const a=r.int(3,8+d*3),b=r.int(2,Math.min(a,7+d*2)),c=r.int(2,6+d*2);
 return ex('Un pavé droit mesure '+M(a+' cm')+' de longueur, '+M(b+' cm')+' de largeur et '+M(c+' cm')+' de hauteur. Calcule son volume.','Multiplie l’aire de la base par la hauteur.',[
 'Imaginons des cubes de 1 cm d’arête, chacun de volume '+M('1 cm³')+'.','Une couche contient '+M(a+' × '+b+' = '+a*b)+' cubes.','Il y a '+c+' couches : '+M(a*b+' × '+c+' = '+a*b*c)+' cubes.','Le volume est '+M(a*b*c+' cm³')+'.'],N(a*b*c,'Volume en cm³'),{a,b,c});});
add('contenance',19,'Passer d’un volume à une contenance',(r,d)=>{
 const n=r.int(d===0?1:2,d===0?18:d===1?150:9500)*(d===0?1000:d===1?100:1);
 return ex('Un récipient contient '+M(n+' cm³')+' d’eau. Sachant que '+M('1 000 cm³ = 1 L')+', combien de litres d’eau contient-il ?','Divise le nombre de centimètres cubes par 1 000.',[
 M('1 000 cm³ = 1 L')+'.','On divise le nombre de centimètres cubes par 1 000.',M(n+' ÷ 1 000 = '+fmt(n,1000))+'.',M(n+' cm³ = '+fmt(n,1000)+' L')+'.'],N(q(n,1000),'Volume en litres'),{n});});

// ---------- Variantes : plusieurs types de questions à une même difficulté ----------
const {autre,mots}=variantes(records);
const oui=b=>C(b?'Oui':'Non',['Oui','Non']);
const nombres=(r,d)=>{const t=10**(d+1),e=r.int(3,40),S=new Set();while(S.size<4)S.add(d===0?r.int(e*10-9,e*10+9):e*t+(r.int(0,2)?r.int(1,t-1):r.int(1,9)*t/10));return {t,L:[...S]};};
const ranger=(L,t)=>'Du plus petit au plus grand : '+[...L].sort((a,b)=>a-b).map(x=>M(fmt(x,t))).join(' ; ')+'.';
const memeEcriture=(L,t)=>'On écrit les nombres avec autant de chiffres après la virgule : '+L.map(x=>M(pad(x,t))).join(' ; ')+'.';
autre('comparer',[0,1,2],(r,d)=>{const {t,L}=nombres(r,d),g=r.pick([true,false]),z=g?Math.max(...L):Math.min(...L),o=L.map(x=>fmt(x,t));
 return ex('Quel est le plus '+(g?'grand':'petit')+' de ces nombres ?',d?'Écris les nombres avec autant de chiffres après la virgule.':'Compare d’abord les parties entières, puis les dixièmes.',[d?memeEcriture(L,t):'On compare d’abord les parties entières, puis les dixièmes.',ranger(L,t),'Le plus '+(g?'grand':'petit')+' est '+M(fmt(z,t))+'.'],C(fmt(z,t),o),{},o.join(' ; '));});
autre('comparer',[0,1],(r,d)=>{const t=d?100:10,S=new Set();while(S.size<4)S.add(d?(r.int(0,1)?r.int(860,990):10*r.int(86,99)):r.int(81,119));const L=[...S],n=melange(r,['Sara','Yanis','Léo','Maya']),z=L.indexOf(Math.min(...L));
 return ex('Voici les temps de quatre élèves au 60 m. Le plus petit temps gagne. Qui a gagné ?','Compare d’abord les parties entières, puis les dixièmes.',[d?memeEcriture(L,t):'On compare d’abord les parties entières, puis les dixièmes.',ranger(L,t),'Le plus petit temps est '+M(fmt(L[z],t)+' s')+' : c’est '+n[z]+' qui a gagné.'],C(n[z],n),{},n.map((x,i)=>x+' : '+fmt(L[i],t)+' s').join('\n'));});
autre('comparer',[1,2],(r,d)=>{const t=10**(d+1),a=10*r.int(1,d===1?12:60)+r.int(2,8),k=r.int(1,9),e=Math.floor(a/10),z=10*a+k,o=[z,d===1?100*e+k:10*(a-2)+k,10*(a+1)+k,10*(a-1)+k];
 return ex('Quel nombre est compris entre '+M(fmt(a,t/10))+' et '+M(fmt(a+1,t/10))+' ?','Écris un zéro à la fin de chaque nombre pour avoir un chiffre de plus après la virgule.',[M(fmt(a,t/10)+' = '+pad(10*a,t))+' et '+M(fmt(a+1,t/10)+' = '+pad(10*a+10,t))+'.','Entre ces deux nombres, il y a par exemple '+M(fmt(z,t))+'.',M(pad(10*a,t)+' < '+fmt(z,t))+' et '+M(fmt(z,t)+' < '+pad(10*a+10,t))+'.'],C(fmt(z,t),melange(r,o).map(x=>fmt(x,t))));});
const ARR=[['à l’unité',1],['au dixième',10],['au centième',100]];
const arrondi=(v,p,i)=>{const [n,t]=ARR[i],f=p/t,c=Math.floor(v*10/f)%10,z=Math.floor((v+f/2)/f);return {z:q(z,t),e:n.replace(/^(à l’|au )/,i?'Au ':'À l’')+' : le chiffre suivant est '+c+', '+(c>=5?'on arrondit au nombre supérieur':'on garde le nombre inférieur')+'. Arrondi : '+M(fmt(z,t))+'.'};};
autre('arrondir',[0,1],(r,d)=>{const i=r.pick(d?[0,2]:[1]),v=r.int(1050,99990);if(v%10===0||Math.floor((v+500/ARR[i][1])/(1000/ARR[i][1]))%10===0)return null;const {z,e}=arrondi(v,1000,i);
 return ex('Arrondis ce nombre '+ARR[i][0]+'.','Regarde le chiffre du rang juste après.',['Si le chiffre du rang suivant est 0, 1, 2, 3 ou 4, on garde le nombre inférieur. Sinon, on arrondit au nombre supérieur.',e],N(z),{},fmt(v,1000));});
autre('arrondir',[1,2],(r,d)=>{const v=r.int(1050,49990),R=[0,1,2].map(i=>arrondi(v,1000,i));if(v%10===0||v%100<10||[1,2].some(i=>Math.floor((v+500/ARR[i][1])/(1000/ARR[i][1]))%10===0))return null;const K=d===1?[0,1]:[0,1,2];
 return ex('Donne l’arrondi de ce nombre '+(d===1?'à l’unité, puis au dixième.':'à l’unité, au dixième, puis au centième.'),'Pour chaque arrondi, repars du nombre de départ et regarde le chiffre du rang suivant.',K.map(i=>R[i].e),P(...K.map(i=>N(R[i].z,'Arrondi '+ARR[i][0]))),{},fmt(v,1000));});
autre('arrondir',[0,1,2],(r,d)=>{const [i,p]=[[0,100],[1,1000],[2,1000]][d],v=d===0?r.int(1050,8990):d===1?r.int(1050,9990):r.int(1050,9990);if(v%10===0||Math.floor((v+p/ARR[i][1]/2)/(p/ARR[i][1]))%10===0)return null;const {z,e}=arrondi(v,p,i),u=d===0?'m':'km';
 return ex('Une '+(d===0?'corde':'promenade')+' mesure '+M(fmt(v,p)+' '+u)+'. Quelle est cette longueur, arrondie '+ARR[i][0]+' ?','Regarde le chiffre du rang juste après.',[e,'La longueur est environ '+M(D(z)+' '+u)+'.'],N(z,'Longueur en '+u));});

autre('milieu',[0,1,2],(r,d)=>{const t=d?10:1,a=r.int(d?12:3,d?75:18),[I,A,B]=r.pick([['I','M','N'],['K','R','S'],['J','E','F']]);
 return ex(I+' est le milieu du segment ['+A+B+']. '+M(A+I+' = '+fmt(a,t)+' cm')+'. Calcule '+A+B+'.','Le milieu partage le segment en deux segments de même longueur.',[M(A+I+' = '+I+B)+' et '+M(A+B+' = 2 × '+A+I)+'.',M(A+B+' = 2 × '+fmt(a,t)+' = '+fmt(2*a,t)+' cm')+'.'],N(q(2*a,t),A+B+' en cm'));});
autre('milieu',[1,2],(r,d)=>{const t=d===2?2:1,a=r.int(2,9*t),b=r.int(2,9*t);if(a===b)return null;const f=x=>fmt(x,t);
 return ex('A, B et C sont alignés dans cet ordre. I est le milieu de [AB] et J est le milieu de [BC]. '+M('AB = '+f(2*a)+' cm')+' et '+M('BC = '+f(2*b)+' cm')+'. Calcule IJ.','Fais un schéma, puis calcule IB et BJ.',['I est le milieu de [AB] : '+M('IB = '+f(2*a)+' ÷ 2 = '+f(a)+' cm')+'.','J est le milieu de [BC] : '+M('BJ = '+f(2*b)+' ÷ 2 = '+f(b)+' cm')+'.','B est entre I et J : '+M('IJ = '+f(a)+' + '+f(b)+' = '+f(a+b)+' cm')+'.'],N(q(a+b,t),'IJ en cm'));});
autre('cercle',[0,1,2],(r,d)=>{const t=d===2?10:1,a=r.int(d===2?12:3,d===2?95:15+5*d),b=r.pick([a,a+r.int(1,3),a-r.int(1,2)]),o=['À l’intérieur du cercle','Sur le cercle','À l’extérieur du cercle'],k=b<a?0:b===a?1:2,u=d===2&&b%10===0?null:1;if(!u)return null;
 return ex('Un cercle de centre O a un rayon de '+M(fmt(a,t)+' cm')+'. Un point M est tel que '+M('OM = '+fmt(b,t)+' cm')+'. Où se trouve le point M ?','Compare la distance OM au rayon.',[M(fmt(b,t)+(k===0?' < ':k===1?' = ':' > ')+fmt(a,t))+'.',['La distance OM est plus petite que le rayon : M est à l’intérieur du cercle.','La distance OM est égale au rayon : M est sur le cercle.','La distance OM est plus grande que le rayon : M est à l’extérieur du cercle.'][k]],C(o[k],o));});
autre('cercle',[0,1,2],(r,d)=>{const t=d===2?10:1,a=r.int(d===2?12:2,d===2?48:12+5*d),f=x=>fmt(x,t);
 return ex('Une table ronde a un diamètre de '+M(f(2*a)+' dm')+'. Quelle est la distance entre son centre et son bord ?','Comment s’appelle cette distance ?',['Cette distance est le rayon de la table. C’est la moitié du diamètre.',M(f(2*a)+' ÷ 2 = '+f(a)+' dm')+'.'],N(q(a,t),'Distance en dm'));});

autre('somme',[0,1,2],(r,d,av)=>{const e=av(r,d),{a,b,t}=e.meta,[A,B]=[fmt(a,t),fmt(b,t)];return {...e,...r.pick([
 {question:'Une randonnée a deux étapes : la première mesure '+M(A+' km')+' et la seconde '+M(B+' km')+'. Quelle est la longueur totale ?'},
 {question:'Une caisse pèse '+M(A+' kg')+' et une autre caisse pèse '+M(B+' kg')+'. Quelle est leur masse totale ?'}].map((x,i)=>({...x,answer:N(q(a+b,t),i?'Masse en kg':'Longueur en km')}))),formula:''};});
autre('somme',[1,2],(r,d)=>{const t=d===1?10:100,c=r.int(3,20)*t,a=r.int(t+1,c-t-1),b=c-a,m=r.int(t+1,12*t-1),f=x=>fmt(x,t);if(a%10===0||m%10===0||a===m||b===m)return null;const T=[f(a),f(m),f(b)].join(' + ');
 return ex('Calcule astucieusement, en regroupant deux termes.','Quels sont les deux termes dont la somme est un nombre entier ?',['On regroupe les termes dont la somme est un nombre entier.',M(f(a)+' + '+f(b)+' = '+f(c))+'.',M(f(c)+' + '+f(m)+' = '+f(c+m))+'.'],N(q(c+m,t)),{},T);});
autre('difference',[0,1,2],(r,d,av)=>{const e=av(r,d),{a,b,t}=e.meta,A=fmt(a,t),B=fmt(b,t);return {...e,...r.pick([
 {question:'Une corde mesure '+M(A+' m')+'. On coupe un morceau de '+M(B+' m')+'. Quelle longueur reste-t-il ?',answer:N(q(a-b,t),'Longueur en m')},
 {question:'Un trajet mesure '+M(A+' km')+'. On a déjà parcouru '+M(B+' km')+'. Quelle distance reste-t-il ?',answer:N(q(a-b,t),'Distance en km')}]),formula:''};});
autre('difference',[0,1,2],(r,d)=>{const t=d===0?10:100,c=d===0?r.pick([1,10,20]):r.pick([1,10,50,100]),b=r.int(1,c*t-1),f=x=>fmt(x,t);if(b%10===0||c>=50&&b<20*t)return null;
 return ex('Quel nombre faut-il ajouter à '+M(f(b))+' pour obtenir '+c+' ?','Le nombre cherché est une différence.',['On calcule la différence entre '+c+' et '+M(f(b))+'.',M(c+' − '+f(b)+' = '+f(c*t-b))+'.','Vérification : '+M(f(b)+' + '+f(c*t-b)+' = '+c)+'.'],N(q(c*t-b,t)));});

const EN=[['Football','Danse','Natation'],['Chat','Chien','Lapin'],['Roman','Bande dessinée','Documentaire']],QUOI=['leur sport préféré','leur animal préféré','leur type de livre préféré'];
autre('effectif',[0,1,2],(r,d)=>{const k=r.int(0,2),L=EN[k],a=r.int(4,9+d),b=r.int(3,8+d),c=r.int(4,10+d),n=a+b+c;
 return ex('Les '+n+' élèves d’une classe ont tous indiqué '+QUOI[k]+' : un seul choix par élève. Quel est l’effectif qui manque ?','Que peut-on dire de la somme des trois effectifs ?',['La somme des trois effectifs est égale à '+n+'.',M(a+' + '+b+' = '+(a+b))+'.',M(n+' − '+(a+b)+' = '+c)+'.','L’effectif qui manque est '+c+'.'],N(c,'Effectif qui manque'),{},L[0]+' : '+a+'\n'+L[1]+' : '+b+'\n'+L[2]+' : ?');});
autre('effectif',[0,1,2],(r,d)=>{const J=['Lundi','Mardi','Mercredi','Jeudi','Vendredi'].slice(0,4+(d>0)),v=J.map(()=>r.int(5+5*d,20+10*d)),s=v.reduce((a,b)=>a+b);
 return ex('Voici le nombre de livres empruntés chaque jour à la bibliothèque. Combien de livres a-t-on empruntés en tout ?','Additionne tous les effectifs.',['On additionne les effectifs de tous les jours.',M(v.slice(0,-1).join(' + ')+' = '+(s-v.at(-1)))+'.',M((s-v.at(-1))+' + '+v.at(-1)+' = '+s)+'.','On a emprunté '+s+' livres en tout.'],N(s,'Nombre de livres'),{},J.map((j,i)=>j+' : '+v[i]).join('\n'));});
const PRE=['Adam','Inès','Lou','Sami','Nora','Yanis'];
autre('filtre',[0,1,2],(r,d)=>{const T=['à pied','en bus','à vélo'],R=PRE.slice(0,d?6:5).map(n=>[n,r.int(11,13),r.pick(T)]),t=r.pick(T),a=r.int(11,12),deux=d>0,K=R.filter(x=>x[2]===t&&(!deux||x[1]===a));if(d<2&&!K.length)return null;
 return ex('Combien d’élèves '+(deux?'ont '+a+' ans et ':'')+'viennent '+t+' au collège ?',deux?'Il y a deux critères : ils doivent être vrais tous les deux.':'Lis le moyen de transport de chaque élève.',[deux?'On garde les élèves qui ont '+a+' ans et qui viennent '+t+'.':'On garde les élèves qui viennent '+t+'.',K.length?'On garde : '+K.map(x=>x[0]).join(', ')+'.':'Aucun élève ne convient.','Nombre d’élèves : '+K.length+'.'],N(K.length,'Nombre d’élèves'),{},R.map(x=>x[0]+' : '+x[1]+' ans, '+x[2]).join('\n'));});
autre('filtre',[0,1,2],(r,d)=>{const v=PRE.slice(0,d?6:5).map(()=>r.int(138,162)),s=r.pick(v),k=d===0?0:r.int(0,3),[mot,test]=[['plus de',x=>x>s],['au moins',x=>x>=s],['moins de',x=>x<s],['au plus',x=>x<=s]][k],K=PRE.filter((_,i)=>v[i]!==undefined&&test(v[i])),S=pad(s,100);
 return ex('Combien d’élèves mesurent '+mot+' '+M(S+' m')+' ?','Un élève qui mesure exactement '+M(S+' m')+' est-il compté ?',['« '+mot[0].toUpperCase()+mot.slice(1)+' » veut dire '+['strictement supérieur','supérieur ou égal','strictement inférieur','inférieur ou égal'][k]+'.',K.length?'On garde : '+K.map(n=>n+' ('+M(pad(v[PRE.indexOf(n)],100)+' m')+')').join(', ')+'.':'Aucun élève ne convient.','Nombre d’élèves : '+K.length+'.'],N(K.length,'Nombre d’élèves'),{},v.map((x,i)=>PRE[i]+' : '+pad(x,100)+' m').join('\n'));});

mots('partage',[0,1,2],[[['Une tablette de chocolat','Une pizza'],['la tablette','la pizza']],[['Une tablette de chocolat','Une tarte'],['la tablette','la tarte']]]);
autre('partage',[0,1,2],(r,d)=>{const b=r.int(4,8+d*4),a=r.int(1,b-2),c=b-a;
 return ex('Une bande de papier est partagée en '+b+' parts égales. On colorie '+a+' '+pl(a,'part')+'. Quelle fraction de la bande n’est pas coloriée ?','Combien de parts ne sont pas coloriées ?',['Nombre de parts non coloriées : '+M(b+' − '+a+' = '+c)+'.','La bande est partagée en '+b+' parts égales : le dénominateur est '+b+'.','La fraction cherchée est '+M(c+'/'+b)+'.',...simplify(c,b)],N(q(c,b),'Fraction de la bande','fraction'));});
autre('partage',[0,1,2],(r,d)=>{const b=r.int(3,6+2*d),a=r.int(1,b+3*d);if(a===b||a%b===0)return null;const [x,un]=r.pick([['pizza','d’une pizza'],['galette','d’une galette']]);
 return ex(a+' '+pl(a,x)+' '+(a>1?'identiques sont partagées':'est partagée')+' équitablement entre '+b+' personnes. Quelle fraction '+un+' reçoit chaque personne ?','Chaque personne reçoit le quotient de '+a+' par '+b+'.',['On divise '+a+' par '+b+' : '+M(a+' ÷ '+b+' = '+a+'/'+b)+'.','Chaque personne reçoit '+M(a+'/'+b)+' '+un+'.',...simplify(a,b)],N(q(a,b),'Fraction','fraction'));});
const DEN=[[2,5,10],[2,4,5,10],[4,8,20,25]];
autre('quotient-fraction',[0,1,2],(r,d)=>{const b=r.pick(DEN[d]),a=r.int(1,b*2);if(a%b===0)return null;
 return ex('Écris '+M(fmt(a,b))+' sous la forme d’une fraction de dénominateur '+b+'. Quel est son numérateur ?','Quand on multiplie la fraction par son dénominateur, on obtient son numérateur.',['Le numérateur est le produit du nombre par '+b+'.',M(fmt(a,b)+' × '+b+' = '+a)+'.','Donc '+M(fmt(a,b)+' = '+a+'/'+b)+'.'],N(a,'Numérateur'));});
autre('quotient-fraction',[0,1,2],(r,d)=>{const b=r.pick(DEN[d]),a=r.int(1,b*2);if(a%b===0)return null;const u=r.pick([['litres de jus','bouteilles','Combien de litres y a-t-il dans chaque bouteille ?','L','Volume en litres'],['mètres de ruban','élèves','Quelle longueur reçoit chaque élève ?','m','Longueur en m']]);
 return ex('On partage équitablement '+a+' '+(a>1?u[0]:u[0].replace('litres','litre').replace('mètres','mètre'))+' entre '+b+' '+u[1]+'. '+u[2]+' Donne un nombre décimal.','Le partage est un quotient : '+M(a+' ÷ '+b)+'.',['On calcule le quotient de '+a+' par '+b+'.',M(a+' ÷ '+b+' = '+a+'/'+b)+' et '+M(a+'/'+b+' = '+fmt(a,b))+'.','La réponse est '+M(fmt(a,b)+' '+u[3])+'.'],N(q(a,b),u[4]));});

autre('produit',[0],(r,d,av)=>{const e=av(r,d),{a,b}=e.meta;return {...e,question:'Un paquet pèse '+M(fmt(a,10)+' kg')+'. Combien pèsent '+b+' paquets identiques ?',formula:'',answer:N(q(a*b,10),'Masse en kg')};});
autre('produit',[1],(r,d,av)=>{const e=av(r,d),{a,b}=e.meta;return {...e,question:'Un ruban coûte '+M(euro(10*a)+' €')+' le mètre. On en achète '+M(fmt(b,10)+' m')+'. Combien paie-t-on ?',steps:[...e.steps,'On paie '+M(euro(a*b)+' €')+'.'],formula:'',answer:N(q(a*b,100),'Prix en euros','euro')};});
autre('produit',[1,2],(r,d)=>{const a=r.int(12,98),b=r.int(12,65);if(a%10===0||b%10===0)return null;const [p,s]=r.pick(d===1?[[1,1],[1,0],[0,1]]:[[1,1],[2,0],[0,3],[2,1],[1,2]]),f=(n,k)=>fmt(n,10**k),T=10**(p+s);
 return ex('On sait que '+M(a+' × '+b+' = '+a*b)+'. Calcule sans poser l’opération.','De combien a-t-on divisé chaque facteur ?',[...(p?['On a divisé '+a+' par '+10**p+'.']:[]),...(s?['On a divisé '+b+' par '+10**s+'.']:[]),'Le produit est donc divisé par '+T+'.',M(a*b+' ÷ '+T+' = '+fmt(a*b,T))+'.'],N(q(a*b,T)),{},f(a,p)+' × '+f(b,s));});
autre('produit',[1,2],(r,d)=>{const a=10*r.int(2,9)+r.pick([-2,-1,1,2]),b=10*r.int(2,9)+r.pick([-2,-1,1,2]),A=Math.round(a/10),B=Math.round(b/10),p=a*b;if(p%10===0)return null;const z=fmt(p,100),o=[fmt(p,1000),z,fmt(p,10)];
 return ex('Sans poser l’opération, choisis le bon résultat.','Remplace chaque facteur par un nombre entier proche.',[M(fmt(a,10))+' est proche de '+A+' et '+M(fmt(b,10))+' est proche de '+B+'.','Ordre de grandeur : '+M(A+' × '+B+' = '+A*B)+'.','Le résultat proche de '+A*B+' est '+M(z)+'.'],C(z,o),{},fmt(a,10)+' × '+fmt(b,10));});
autre('puissance-dix',[0,1,2],(r,d)=>{const L=d===0?[1,2,3]:[1,2,3,-1,-2,-3],k=r.pick(d===1?L.slice(0,4):L),t=r.pick([1,10,100]),a=r.int(2,95),o=L.map(x=>fmt(x>0?10**x:1,x>0?1:10**-x));if(a%10===0)return null;const m=fmt(k>0?10**k:1,k>0?1:10**-k),A=fmt(a,t),Z=fmt(k>0?a*10**k:a,k>0?t:t*10**-k);
 return ex('Par quel nombre faut-il multiplier '+M(A)+' pour obtenir '+M(Z)+' ?','De combien de rangs les chiffres se sont-ils décalés ? Vers la gauche ou vers la droite ?',['Les chiffres se sont décalés de '+Math.abs(k)+' '+pl(Math.abs(k),'rang')+' vers la '+(k>0?'gauche':'droite')+' : on a multiplié par '+M(m)+'.',M(A+' × '+m+' = '+Z)+'.'],C(m,o));});

const NAT=[['aigu',1,89],['droit',90,90],['obtus',91,179],['plat',180,180]];
autre('type-angle',[0,1,2],(r,d)=>{const k=r.pick(d===0?[0,2]:[0,1,2,3]),v=NAT.map(([,a,b])=>a===b?a:d===2?r.pick([a+r.int(d,9),b-r.int(0,9),r.int(a,b)]):r.int(a+4,b-4)),W=melange(r,v.map(x=>x+'°')),z=v[k]+'°';
 return ex('Laquelle de ces mesures est celle d’un angle '+NAT[k][0]+' ?','Compare chaque mesure à 90° et à 180°.',[['Un angle aigu mesure entre 0° et 90°.','Un angle droit mesure exactement 90°.','Un angle obtus mesure entre 90° et 180°.','Un angle plat mesure exactement 180°.'][k],'La bonne mesure est '+M(z)+'.'],C(z,W));});
autre('type-angle',[1,2],r=>{const a=r.int(8,172),b=180-a;if(a===90)return null;const o=['Aigu','Droit','Obtus'],k=b<90?0:2;
 return ex('Un angle mesure '+M(a+'°')+'. Quelle est la mesure de son angle supplémentaire ? Cet angle supplémentaire est-il aigu, droit ou obtus ?','La somme des mesures de deux angles supplémentaires est 180°.',['La somme des mesures de deux angles supplémentaires est 180°.',M('180° − '+a+'° = '+b+'°')+'.',M(b+(k?' > ':' < ')+90)+' : l’angle supplémentaire est '+o[k].toLowerCase()+'.'],P(N(b,'Mesure en degrés'),{...C(o[k],o),label:'Type de cet angle'}));});
autre('bissectrice',[0,1,2],(r,d)=>{const a=r.int(d?22:12,d?85:44);if(a===45)return null;const o=['Aigu','Obtus'],k=2*a>90?1:0,E=['La bissectrice partage l’angle en deux angles de même mesure : '+M(a+'°')+' chacun.',M('2 × '+a+'° = '+2*a+'°')+'.'];
 return d<2?ex('La bissectrice d’un angle fait '+M(a+'°')+' avec chacun de ses côtés. Quelle est la mesure de cet angle ?','La bissectrice partage l’angle en deux angles de même mesure.',E,N(2*a,'Mesure en degrés')):ex('La bissectrice d’un angle fait '+M(a+'°')+' avec chacun de ses côtés. Quelle est la mesure de cet angle ? Est-il aigu ou obtus ?','La bissectrice partage l’angle en deux angles de même mesure.',[...E,M(2*a+(k?' > ':' < ')+90)+' : cet angle est '+o[k].toLowerCase()+'.'],P(N(2*a,'Mesure en degrés'),{...C(o[k],o),label:'Type de l’angle'}));});

autre('perimetre',[0,1,2],(r,d)=>{const t=d?10:1,c=r.int(d?12:3,d?95:20),u=r.pick(['cm','m']);return ex('Un carré a des côtés de '+M(fmt(c,t)+' '+u)+'. Calcule son périmètre.','Un carré a quatre côtés de même longueur.',['Les quatre côtés d’un carré ont la même longueur.',M('P = 4 × '+fmt(c,t)+' = '+fmt(4*c,t)+' '+u)+'.'],N(q(4*c,t),'Périmètre en '+u));});
autre('perimetre',[1,2],(r,d)=>{const t=d===2?2:1,a=r.int(4*t,15*t),b=r.int(2*t,a-1),f=x=>fmt(x,t);return ex('Un rectangle a un périmètre de '+M(f(2*a+2*b)+' cm')+' et une longueur de '+M(f(a)+' cm')+'. Quelle est sa largeur ?','La longueur et la largeur, ensemble, font la moitié du périmètre.',['Longueur et largeur ensemble : '+M(f(2*a+2*b)+' ÷ 2 = '+f(a+b)+' cm')+'.','Largeur : '+M(f(a+b)+' − '+f(a)+' = '+f(b)+' cm')+'.','Vérification : '+M('2 × ('+f(a)+' + '+f(b)+') = '+f(2*a+2*b))+'.'],N(q(b,t),'Largeur en cm'));});
autre('perimetre',[0,1],(r,d)=>{const t=d?10:1,L=Array.from({length:3+r.int(0,1)},()=>r.int(d?31:4,d?79:12)),s=L.reduce((a,b)=>a+b),n=L.length;if(2*Math.max(...L)>=s)return null;const T=L.map(x=>fmt(x,t));
 return ex('Un '+(n===3?'triangle':'quadrilatère')+' a pour côtés '+T.slice(0,-1).map(x=>M(x+' cm')).join(' ; ')+' et '+M(T.at(-1)+' cm')+'. Calcule son périmètre.','Le périmètre est la longueur du contour.',['On additionne les longueurs de tous les côtés.',M('P = '+T.join(' + '))+'.',M('P = '+fmt(s,t)+' cm')+'.'],N(q(s,t),'Périmètre en cm'));});
autre('perimetre',[2],r=>{const a=r.int(11,35),b=10*r.int(4,9),A=10*a,p=2*(A+b);if(a%10===0||b>=A)return null;return ex('Un rectangle mesure '+M(fmt(a,10)+' m')+' sur '+M(b+' cm')+'. Calcule son périmètre, en cm.','Écris d’abord les deux dimensions dans la même unité.',['On convertit en centimètres : '+M(fmt(a,10)+' m = '+A+' cm')+'.',M('P = 2 × ('+A+' + '+b+')')+'.',M('P = 2 × '+(A+b)+' = '+p+' cm')+'.'],N(p,'Périmètre en cm'));});
const plusGrand=(r,d,U,quoi,hint)=>{const [g,p,f]=r.pick(U),a=r.int(2,9+20*(d>0))*(d?1:10),t=10,n=a*f/t,g2=r.pick([true,false]),v=n+r.pick([-1,1])*r.int(1,Math.max(1,Math.floor(n/3)));if(!Number.isInteger(n)||!Number.isInteger(v)||v===n||v<=0)return null;const A=fmt(a,t)+' '+g,B=v+' '+p,z=(n>v)===g2?A:B;
 return ex('Quelle est '+(g2?'la plus grande':'la plus petite')+' de ces deux '+quoi+' : '+M(A)+' ou '+M(B)+' ?',hint,[M('1 '+g+' = '+f+' '+p)+'.',M(A+' = '+n+' '+p)+'.',M(n+(n>v?' > ':' < ')+v)+' : la plus '+(g2?'grande':'petite')+' est '+M(z)+'.'],C(z,melange(r,[A,B])));};
autre('longueur-conversion',[0,1,2],(r,d)=>plusGrand(r,d,[['m','cm',100],['km','m',1000],['cm','mm',10]],'longueurs','Écris les deux longueurs dans la même unité.'));
autre('longueur-conversion',[0,1,2],(r,d)=>{const t=d?100:10,a=r.int(1,9)*t,b=r.int(5,95),[g,p,f]=r.pick([['m','cm',100],['km','m',1000]]),A=r.int(1,d?9:4),B=f===100?b:10*b,z=A*f+B;
 return d===0?ex('Convertis en '+(p==='cm'?'centimètres':'mètres')+' : '+M(A+' '+g+' '+B+' '+p)+'.','Convertis d’abord '+M(A+' '+g)+'.',[M(A+' '+g+' = '+A*f+' '+p)+'.',M(A*f+' + '+B+' = '+z)+'.','La longueur est '+M(z+' '+p)+'.'],N(z,'Longueur en '+p)):ex('Convertis en '+(g==='m'?'mètres':'kilomètres')+' : '+M(A+' '+g+' '+B+' '+p)+'. Écris un nombre décimal.','Convertis d’abord '+M(B+' '+p)+'.',[M(B+' ÷ '+f+' = '+fmt(B,f))+', donc '+M(B+' '+p+' = '+fmt(B,f)+' '+g)+'.',M(A+' + '+fmt(B,f)+' = '+fmt(z,f))+'.','La longueur est '+M(fmt(z,f)+' '+g)+'.'],N(q(z,f),'Longueur en '+g));});

autre('division-euclidienne',[0,1,2],(r,d)=>{const b=r.int(4,9+4*d),c=r.int(3,10+8*d),s=r.int(1,b-1),a=b*c+s,[qui,groupe]=r.pick([['élèves forment des équipes de','Équipes complètes'],['œufs sont rangés dans des boîtes de','Boîtes pleines'],['photos sont collées sur des pages de','Pages pleines']]),fin={'Équipes complètes':'équipes complètes','Boîtes pleines':'boîtes pleines','Pages pleines':'pages pleines'}[groupe];
 return ex(a+' '+qui+' '+b+'. Combien y a-t-il '+(fin[0]==='é'?'d’':'de ')+fin+' ? Combien reste-t-il '+(qui[0]==='é'?'d’élèves':qui[0]==='œ'?'d’œufs':'de photos')+' ?','Effectue la division euclidienne de '+a+' par '+b+'.',['On effectue la division euclidienne de '+a+' par '+b+'.',M(a+' = '+b+' × '+c+' + '+s)+', avec '+M(s+' < '+b)+'.','Il y a '+c+' '+fin+' et il reste '+s+' '+pl(s,qui.split(' ')[0].replace(/s$/,''))+'.'],P(N(c,groupe),N(s,'Reste')));});
autre('division-euclidienne',[1,2],(r,d)=>{const b=r.pick(d===1?[8,12,15,20]:[24,45,48,52,55]),c=r.int(2,d===1?9:7),s=r.int(1,b-1),a=b*c+s,car=b>20;
 return ex(a+' élèves partent en sortie. '+(car?'Un car a '+b+' places. Combien de cars':'Un minibus a '+b+' places. Combien de minibus')+' faut-il au minimum ?','Que fait-on des élèves qui restent ?',[M(a+' = '+b+' × '+c+' + '+s)+'.','Avec '+c+' '+(car?'cars':'minibus')+', il reste '+s+' '+pl(s,'élève')+' sans place : il faut un véhicule de plus.',M(c+' + 1 = '+(c+1))+'. Il faut au minimum '+(c+1)+' '+(car?'cars':'minibus')+'.'],N(c+1,car?'Nombre de cars':'Nombre de minibus'));});
autre('division-euclidienne',[0,1,2],(r,d)=>{const b=r.int(4,9+3*d),c=r.int(4,10+5*d),s=r.int(0,b-1),a=b*c+s,ok=r.pick([true,false]),C1=ok?c:c-1,S1=ok?s:s+b;
 return ex('L’égalité '+M(a+' = '+b+' × '+C1+' + '+S1)+' est vraie. Est-ce l’égalité de la division euclidienne de '+a+' par '+b+' ?','Compare le reste au diviseur.',['Dans une division euclidienne, le reste est strictement inférieur au diviseur.',M(S1+(ok?' < ':S1===b?' = ':' > ')+b)+'.',ok?'C’est bien l’égalité de la division euclidienne.':'Le reste est trop grand : ce n’est pas l’égalité de la division euclidienne. La bonne égalité est '+M(a+' = '+b+' × '+c+' + '+s)+'.'],oui(ok));});
autre('division-decimale',[0,1,2],(r,d,av)=>{const e=av(r,d),{a,b,p}=e.meta,A=fmt(a,10**p),[Q,l]=r.pick([['On coupe une planche de '+M(A+' m')+' en '+b+' morceaux de même longueur. Quelle est la longueur d’un morceau ?','Longueur en m'],['Une randonnée de '+M(A+' km')+' est faite en '+b+' étapes de même longueur. Quelle est la longueur d’une étape ?','Longueur en km']]);return {...e,question:Q,formula:'',answer:{...e.answer,label:l}};});
autre('division-decimale',[0,1,2],(r,d,av)=>{const e=av(r,d),{a,b,p}=e.meta,A=fmt(a,10**p),z=D(e.answer.expected);return {...e,question:'Par quel nombre faut-il multiplier '+b+' pour obtenir '+M(A)+' ?',hint:'Le nombre cherché est le quotient de '+M(A)+' par '+b+'.',steps:['Le nombre cherché est le quotient de '+M(A)+' par '+b+'.',...e.steps,'Vérification : '+M(b+' × '+z+' = '+A)+'.'],formula:''};});

autre('somme-difference',[0,1,2],(r,d)=>{const k=r.int(2,3+d),c=r.int(2,6+4*d),T=(k+1)*c,g=r.pick([true,false]);return ex('Un livre coûte '+k+' fois plus cher qu’un cahier. Ensemble, ils coûtent '+T+' €. Combien coûte le '+(g?'livre':'cahier')+' ?','Fais un schéma en barres : 1 part pour le cahier, '+k+' parts pour le livre.',['Le cahier représente 1 part et le livre '+k+' parts : cela fait '+M('1 + '+k+' = '+(k+1))+' parts égales.','Une part : '+M(T+' ÷ '+(k+1)+' = '+c)+'. Le cahier coûte '+c+' €.',...(g?[M(k+' × '+c+' = '+k*c)+'. Le livre coûte '+k*c+' €.']:[]),'Vérification : '+M(k*c+' + '+c+' = '+T)+'.'],N(g?k*c:c,'Prix en euros'));});
autre('somme-difference',[0,1,2],(r,d)=>{const f=r.int(5,14+d),b=r.int(22,32+d),S=2*f+b;return ex('Un père et son enfant ont '+S+' ans à eux deux. Le père a '+b+' ans de plus que son enfant. Quel âge a l’enfant ?','Enlève les '+b+' ans de plus : les deux parts qui restent sont égales.',[M(S+' − '+b+' = '+2*f)+'.','Il reste deux parts égales : '+M(2*f+' ÷ 2 = '+f)+'.','L’enfant a '+f+' ans.','Vérification : '+M(f+' + '+(f+b)+' = '+S)+'.'],N(f,'Âge de l’enfant'));});
autre('somme-difference',[1,2],(r,d)=>{const n=r.int(4,20+20*d),S=3*n+3;return ex('La somme de trois nombres entiers qui se suivent est '+S+'. Quel est le plus petit de ces trois nombres ?','Que peut-on dire du nombre du milieu ?',['Le plus petit a 1 de moins que le nombre du milieu, le plus grand a 1 de plus. La somme est donc le triple du nombre du milieu.','Nombre du milieu : '+M(S+' ÷ 3 = '+(n+1))+'.','Le plus petit est '+M((n+1)+' − 1 = '+n)+'.','Vérification : '+M(n+' + '+(n+1)+' + '+(n+2)+' = '+S)+'.'],N(n,'Le plus petit nombre'));});
autre('motif',[0,1,2],(r,d)=>{const a=r.int(3,8),b=r.int(2,5+d),k=r.int(5,8+4*d),z=a+(k-1)*b;return ex('On construit une suite de figures avec des allumettes. On ajoute toujours le même nombre d’allumettes. Combien en faut-il à l’étape '+k+' ?','Combien d’allumettes ajoute-t-on à chaque étape ?',['On ajoute '+M(a+b+' − '+a+' = '+b)+' allumettes à chaque étape.','De l’étape 1 à l’étape '+k+', il y a '+M(k+' − 1 = '+(k-1))+' étapes : on ajoute '+M((k-1)+' × '+b+' = '+(k-1)*b)+' allumettes.',M(a+' + '+(k-1)*b+' = '+z)+'. Il faut '+z+' allumettes.'],N(z,'Nombre d’allumettes'),{},[1,2,3].map(i=>'Étape '+i+' : '+(a+(i-1)*b)+' allumettes').join('\n'));});
autre('motif',[1,2],(r,d)=>{const a=r.int(3,8),b=r.int(2,6),k=r.int(5,8+5*d),z=a+(k-1)*b;return ex('Le motif numéro 1 contient '+a+' carrés. À chaque étape, on ajoute '+b+' carrés. Quel est le numéro du motif qui contient '+z+' carrés ?','Combien de carrés a-t-on ajoutés en tout depuis le motif 1 ?',['On a ajouté '+M(z+' − '+a+' = '+(z-a))+' carrés.','On en ajoute '+b+' à chaque étape : '+M((z-a)+' ÷ '+b+' = '+(k-1))+' étapes.','On part du motif 1 : '+M('1 + '+(k-1)+' = '+k)+'. C’est le motif numéro '+k+'.'],N(k,'Numéro du motif'));});

autre('mediatrice',[0,1,2],(r,d)=>{const t=d===2?10:1,a=r.int(d===2?31:4,d===2?89:12+3*d),b=r.int(d===2?21:3,2*a-1),f=x=>fmt(x,t);if(a===b||b>15*t)return null;
 return ex('Le point M est sur la médiatrice du segment [AB]. '+M('MA = '+f(a)+' cm')+' et '+M('AB = '+f(b)+' cm')+'. Calcule le périmètre du triangle MAB.','Que sait-on des longueurs MA et MB ?',['M est sur la médiatrice de [AB], donc il est à égale distance de A et de B : '+M('MB = '+f(a)+' cm')+'.',M('P = '+f(a)+' + '+f(a)+' + '+f(b)+' = '+f(2*a+b)+' cm')+'.'],N(q(2*a+b,t),'Périmètre en cm'));});
autre('mediatrice',[0,1,2],(r,d)=>{const t=d===0?1:10,n=r.int(d===0?2:21,d===0?12:89),f=x=>fmt(x,t);return ex('La médiatrice du segment [AB] coupe [AB] au point I. '+M('AB = '+f(2*n)+' cm')+'. Calcule AI.','Par quel point du segment passe sa médiatrice ?',['La médiatrice de [AB] coupe [AB] en son milieu : I est le milieu de [AB].',M('AI = '+f(2*n)+' ÷ 2 = '+f(n)+' cm')+'.'],N(q(n,t),'AI en cm'));});
autre('mediatrice',[1,2],r=>{const [a,b,c]=r.pick([['A','B','C'],['E','F','G'],['R','S','T'],['M','N','P']]),n=a+b+c,s=r.int(0,2),S=n[s],[u,v]=[...n].filter(x=>x!==S),o=['['+a+b+']','['+b+c+']','['+a+c+']'];return ex('Le triangle '+n+' est isocèle en '+S+', mais il n’est pas équilatéral. De quel côté le point '+S+' est-il sur la médiatrice ?','Quels sont les deux points à égale distance de '+S+' ?',['Le triangle est isocèle en '+S+' : '+M(S+u+' = '+S+v)+'.',S+' est à égale distance de '+u+' et de '+v+', donc il est sur la médiatrice de ['+u+v+'].'],C('['+u+v+']',o));});
autre('symetrie',[0,1,2],(r,d)=>{const t=d===0?1:10,a=r.int(d===0?2:21,d===0?12:89),f=x=>fmt(x,t),inv=d===2;return inv?ex('A′ est le symétrique de A par rapport à la droite (d). '+M('AA′ = '+f(2*a)+' cm')+'. Quelle est la distance du point A à la droite (d) ?','La droite (d) est la médiatrice de [AA′].',['La droite (d) est la médiatrice de [AA′] : elle passe par le milieu de [AA′].',M(f(2*a)+' ÷ 2 = '+f(a)+' cm')+'.'],N(q(a,t),'Distance en cm')):ex('Le point A est à '+M(f(a)+' cm')+' de la droite (d). A′ est le symétrique de A par rapport à (d). Quelle est la longueur AA′ ?','La droite (d) est la médiatrice de [AA′].',['La droite (d) est la médiatrice de [AA′] : A et A′ sont à la même distance de (d), de chaque côté.',M('AA′ = 2 × '+f(a)+' = '+f(2*a)+' cm')+'.'],N(q(2*a,t),'AA′ en cm'));});
const AXES=[['un carré',4,'ses deux diagonales et les médiatrices de ses côtés'],['un rectangle qui n’est pas un carré',2,'les médiatrices de ses côtés'],['un triangle équilatéral',3,'les médiatrices de ses trois côtés'],['un triangle isocèle qui n’est pas équilatéral',1,'la médiatrice de sa base'],['un losange qui n’est pas un carré',2,'ses deux diagonales']];
autre('symetrie',[0,1,2],(r,d)=>{const [a,b]=melange(r,AXES),s=a[1]+b[1],T=x=>x[0][0].toUpperCase()+x[0].slice(1)+' a '+x[1]+' '+pl(x[1],'axe')+' de symétrie : '+x[2]+'.';return d===0?ex('Combien d’axes de symétrie a '+a[0]+' ?','Imagine que tu plies la figure : les deux parties doivent se superposer.',[T(a)],N(a[1],'Nombre d’axes')):ex('Combien d’axes de symétrie a '+a[0]+' ? Et '+b[0]+' ?','Imagine que tu plies chaque figure : les deux parties doivent se superposer.',[T(a),T(b)],P(N(a[1],'Première figure'),N(b[1],'Seconde figure')),{s});});

mots('duree',[0,1,2],[[['Un trajet commence','Un film commence'],['Le trajet dure','Le film dure']],[['Un trajet commence','Un match commence'],['Le trajet dure','Le match dure']]]);
autre('duree',[0,1,2],(r,d)=>{const H=r.int(1,2+d),m=r.int(5,55),T=60*H+m,vers=d===0||r.pick([true,false]);return vers?ex('Convertis en minutes : '+M(dur(T))+'.','Combien de minutes y a-t-il dans 1 h ?',[M(H+' × 60 = '+60*H)+' : '+M(H+' h = '+60*H+' min')+'.',M(60*H+' + '+m+' = '+T)+'.','La durée est '+M(T+' min')+'.'],N(T,'Durée en minutes')):ex('Convertis en heures et minutes : '+M(T+' min')+'.','Combien de fois 60 dans '+T+' ?',[M(T+' = 60 × '+H+' + '+m)+'.','La durée est '+M(dur(T))+'.'],P(N(H,'Heures'),N(m,'Minutes')));});
mots('horaire',[0,1,2],[[['Un train part','Un coureur part'],['Le voyage dure','La course dure'],['Le train arrive','Le coureur arrive']],[['Un train part','Un bateau part'],['Le train arrive','Le bateau arrive']]]);
autre('horaire',[0,1,2],(r,d)=>{const a=r.int(7*60,14*60),L=d===0?r.int(20,55):r.int(65,60+55*d),b=a+L,H=Math.floor(L/60),m=L%60,c=b-60*H;if(a%60===0||m===0)return null;const s=c%60,E=[];
 if(H)E.push('On enlève d’abord les heures : '+M(h(b))+' moins '+M(H+' h')+', cela donne '+M(h(c))+'.');
 if(s>=m)E.push('On enlève les minutes : '+M(s+' − '+m+' = '+(s-m))+'.');else E.push(...(s?['On enlève '+M(s+' min')+' pour revenir à '+M(h(c-s))+'.','Il reste '+M(m+' − '+s+' = '+(m-s)+' min')+' à enlever.']:['Il faut enlever '+M(m+' min')+' à '+M(h(c))+'.']));
 E.push('Le train est parti à '+M(h(a))+'.');return ex('Un train arrive à '+M(h(b))+'. Le voyage a duré '+M(dur(L))+'. À quelle heure est-il parti, le même jour ?','On remonte le temps : enlève les heures, puis les minutes.',E,P(N(Math.floor(a/60),'Heures'),N(a%60,'Minutes')));});

autre('somme-fractions',[0,1,2],(r,d)=>{const b=r.int(4,9+4*d),a=r.int(2,b-1+d*2),c=r.int(1,a-1);return ex('Calcule la différence.','Les fractions ont le même dénominateur : soustrais seulement les numérateurs.',['Les parts ont toutes la même taille. On soustrait les numérateurs : '+M(a+' − '+c+' = '+(a-c))+'.','On garde le dénominateur '+b+' : '+M(a+'/'+b+' − '+c+'/'+b+' = '+(a-c)+'/'+b)+'.',...simplify(a-c,b)],N(q(a-c,b),'Ta réponse','fraction'),{},a+'/'+b+' − '+c+'/'+b);});
autre('somme-fractions',[0,1],r=>{const b=r.int(5,12),a=r.int(1,b-3),c=r.int(1,b-a-1),s=a+c;return ex('Sami mange '+M(a+'/'+b)+' d’une pizza et Lila mange '+M(c+'/'+b)+' de la même pizza. Quelle fraction de la pizza reste-t-il ?','Calcule d’abord la fraction mangée. La pizza entière, c’est '+M(b+'/'+b)+'.',['Fraction mangée : '+M(a+'/'+b+' + '+c+'/'+b+' = '+s+'/'+b)+'.','La pizza entière représente '+M(b+'/'+b)+'.','Il reste '+M(b+'/'+b+' − '+s+'/'+b+' = '+(b-s)+'/'+b)+'.',...simplify(b-s,b)],N(q(b-s,b),'Fraction de la pizza','fraction'));});
autre('somme-fractions',[1,2],(r,d)=>{const b=r.int(2,5),k=r.int(2,3+d),n=b*k,a=r.int(1,b-1+d),c=r.int(1,n-1),m=r.pick([true,false])&&a*k>c,s=m?a*k-c:a*k+c,o=m?' − ':' + ';if(q(c,n).d!==n||q(a,b).d!==b)return null;return ex('Calcule.','Écris les deux fractions avec le même dénominateur.',[n+' est un multiple de '+b+' : on écrit '+M(a+'/'+b)+' avec le dénominateur '+n+'.',M(a+'/'+b+' = '+a*k+'/'+n)+'.',M(a*k+'/'+n+o+c+'/'+n+' = '+s+'/'+n)+'.',...simplify(s,n)],N(q(s,n),'Ta réponse','fraction'),{},a+'/'+b+o+c+'/'+n);});
autre('fraction-nombre',[0,1,2],(r,d)=>{const b=r.int(2,6+2*d),a=r.int(1,b-1),k=r.int(2,10+3*d),n=b*k,z=a*k,Q=r.pick([['Un livre a '+n+' pages. On a lu '+M(a+'/'+b)+' du livre. Combien de pages a-t-on lues ?','Nombre de pages'],['Dans un groupe de '+n+' personnes, '+M(a+'/'+b)+' portent des lunettes. Combien de personnes portent des lunettes ?','Nombre de personnes']]);return ex(Q[0],'Divise le nombre par le dénominateur, puis multiplie par le numérateur.',['On calcule '+M(a+'/'+b)+' de '+n+'.','Une part vaut '+M(n+' ÷ '+b+' = '+k)+'.',M(a+' × '+k+' = '+z)+'.'],N(z,Q[1]));});
autre('fraction-nombre',[0,1,2],(r,d)=>{const b=r.int(3,6+2*d),a=r.int(1,b-1),k=r.int(3,10+3*d),n=b*k,z=a*k;if(z===n-z)return null;return ex('Un récupérateur contient '+M(n+' L')+' d’eau de pluie. On utilise '+M(a+'/'+b)+' de cette eau. Combien de litres reste-t-il ?','Calcule d’abord la quantité d’eau utilisée.',['Une part vaut '+M(n+' ÷ '+b+' = '+k+' L')+'.','On utilise '+M(a+' × '+k+' = '+z+' L')+'.','Il reste '+M(n+' − '+z+' = '+(n-z)+' L')+'.'],N(n-z,'Volume en litres'));});
const pour=(p,n)=>[M(p+' % = '+p+'/100')+'.',M(n+' ÷ 100 = '+fmt(n,100))+'.',M(fmt(n,100)+' × '+p+' = '+fmt(n*p,100))+'.'];
autre('pourcentage',[0,1,2],(r,d)=>{const p=r.pick(d===0?[10,20,25,50,75]:d===1?[5,15,20,30,40,60]:[12,18,35,45,65,85]),n=(d===0?100:50)*r.int(d===0?1:2,8+2*d);if(n*p%100)return null;const z=n*p/100,Q=r.pick([['Un collège a '+n+' élèves. '+M(p+' %')+' viennent à vélo. Combien d’élèves viennent à vélo ?','Nombre d’élèves'],['Un cinéma a '+n+' places. '+M(p+' %')+' des places sont occupées. Combien de places sont occupées ?','Nombre de places']]);return ex(Q[0],'Calcule '+M(p+' %')+' de '+n+'.',[...pour(p,n),'La réponse est '+z+'.'],N(z,Q[1]));});
autre('pourcentage',[1,2],(r,d)=>{const p=r.pick([10,20,25,30,40,50]),n=10*r.int(3,12+10*d);if(n*p%100)return null;const z=n*p/100;return ex('Un article coûtait '+M(n+' €')+'. Il est soldé avec '+M(p+' %')+' de réduction. Quel est son nouveau prix ?','Calcule d’abord le montant de la réduction.',['Réduction : '+M(p+' %')+' de '+n+'.',...pour(p,n).slice(1),'La réduction est de '+M(z+' €')+'.','Nouveau prix : '+M(n+' − '+z+' = '+(n-z)+' €')+'.'],N(n-z,'Prix en euros'));});

autre('aire',[0,1,2],(r,d)=>{const t=d===2?10:1,c=r.int(d===2?11:3,d===2?35:10+3*d),u=r.pick(['cm','m']);if(d===2&&c%10===0)return null;return ex('Un carré a des côtés de '+M(fmt(c,t)+' '+u)+'. Calcule son aire.','L’aire d’un carré est le produit : côté × côté.',[M('A = c × c')+'.',M('A = '+fmt(c,t)+' × '+fmt(c,t)+' = '+fmt(c*c,t*t)+' '+u+'²')+'.'],N(q(c*c,t*t),'Aire en '+u+'²'));});
autre('aire',[0,1,2],(r,d)=>{const t=d===2?2:1,b=r.int(2,9*t),a=r.int(5,12+3*d),f=x=>fmt(x,t);if(b>=a*t)return null;return ex('Un rectangle a une aire de '+M(f(a*b)+' cm²')+' et une longueur de '+M(a+' cm')+'. Quelle est sa largeur ?','Par quel nombre faut-il multiplier '+a+' pour obtenir '+f(a*b)+' ?',['L’aire est le produit de la longueur par la largeur. On cherche donc un quotient.',M(f(a*b)+' ÷ '+a+' = '+f(b)+' cm')+'.','Vérification : '+M(a+' × '+f(b)+' = '+f(a*b))+'.'],N(q(b,t),'Largeur en cm'));});
autre('aire',[1,2],r=>{const c=r.int(3,15);return ex('Un carré a un périmètre de '+M(4*c+' cm')+'. Quelle est son aire ?','Calcule d’abord la longueur d’un côté.',['Les quatre côtés ont la même longueur : '+M(4*c+' ÷ 4 = '+c+' cm')+'.',M('A = '+c+' × '+c+' = '+c*c+' cm²')+'.'],N(c*c,'Aire en cm²'));});
autre('aire',[2],r=>{const L=r.int(3,7),H=r.pick([25,30]),a=r.int(6,15),b=r.int(6,12);if(a===10&&b===10)return null;const A=L*H*10,B=a*b;return ex('Un mur mesure '+M(L+' m')+' sur '+M(fmt(H,10)+' m')+'. Il a une fenêtre de '+M(fmt(a,10)+' m')+' sur '+M(fmt(b,10)+' m')+'. On peint le mur, sans la fenêtre. Quelle aire faut-il peindre ?','Calcule l’aire du mur, puis celle de la fenêtre.',['Aire du mur : '+M(L+' × '+fmt(H,10)+' = '+fmt(A,100)+' m²')+'.','Aire de la fenêtre : '+M(fmt(a,10)+' × '+fmt(b,10)+' = '+fmt(B,100)+' m²')+'.','Aire à peindre : '+M(fmt(A,100)+' − '+fmt(B,100)+' = '+fmt(A-B,100)+' m²')+'.'],N(q(A-B,100),'Aire en m²'));});
autre('aire-conversion',[0,1,2],(r,d)=>plusGrand(r,d,[['m²','dm²',100],['dm²','cm²',100]],'aires','Écris les deux aires dans la même unité.'));
autre('aire-conversion',[1,2],(r,d)=>{const a=r.int(5,d===1?30:95),b=r.int(2,9),z=a*b;if(a%10===0)return null;return ex('Un rectangle mesure '+M(fmt(a,10)+' m')+' sur '+M(b+' dm')+'. Calcule son aire, en dm².','Convertis d’abord les mètres en décimètres.',['On convertit : '+M(fmt(a,10)+' m = '+a+' dm')+'.',M('A = '+a+' × '+b+' = '+z+' dm²')+'.'],N(z,'Aire en dm²'));});

mots('proportionnalite',[0,1,2],[[['cahiers','stylos'],['Chaque cahier','Chaque stylo'],['un cahier','un stylo']],[['cahiers','cadres'],['Chaque cahier','Chaque cadre'],['un cahier','un cadre']]]);
const FR=[['pommes',[150,350]],['cerises',[450,900]],['tomates',[180,420]],['raisin',[250,500]]];
autre('proportionnalite',[0,1,2],(r,d)=>{const [n,[lo,hi]]=r.pick(FR),u=10*r.int(lo/10,hi/10),a=r.int(2,4),b=a+r.int(1,3),k=r.int(2,5),plus=d>0;if(plus)return ex('Le prix est proportionnel à la masse. '+a+' kg de '+n+' coûtent '+M(euro(a*u)+' €')+' et '+b+' kg coûtent '+M(euro(b*u)+' €')+'. Combien coûtent '+(a+b)+' kg ?','Comment obtient-on '+(a+b)+' à partir de '+a+' et de '+b+' ?',[M(a+' + '+b+' = '+(a+b))+' : on additionne les deux prix.',M(euro(a*u)+' + '+euro(b*u)+' = '+euro((a+b)*u)+' €')+'.'],N(q((a+b)*u,100),'Prix en euros','euro'));return ex('Le prix est proportionnel à la masse. '+a+' kg de '+n+' coûtent '+M(euro(a*u)+' €')+'. Combien coûtent '+a*k+' kg ?','Par combien multiplie-t-on '+a+' pour obtenir '+a*k+' ?',[M(a+' × '+k+' = '+a*k)+' : la masse est multipliée par '+k+', donc le prix aussi.',M(euro(a*u)+' × '+k+' = '+euro(a*k*u)+' €')+'.'],N(q(a*k*u,100),'Prix en euros','euro'));});
autre('proportionnalite',[1,2],(r,d)=>{const u=5*r.int(12,60),a=r.int(3,5+d),b=a+r.int(1,7);return ex(a+' carnets identiques coûtent '+M(euro(a*u)+' €')+'. Combien de carnets, au même prix, peut-on acheter avec '+M(euro(b*u)+' €')+' ?','Calcule d’abord le prix d’un carnet.',['Prix d’un carnet : '+M(euro(a*u)+' ÷ '+a+' = '+euro(u)+' €')+'.',M(euro(b*u)+' ÷ '+euro(u)+' = '+b)+'.','On peut acheter '+b+' carnets.'],N(b,'Nombre de carnets'));});
autre('proportionnalite',[2],r=>{const a=r.int(3,5),b=a+r.int(1,4),u=5*r.int(20,50),v=u+5*r.pick([-4,-3,-2,-1,1,2,3,4]),z=u<v?'Paquet A':'Paquet B';return ex('Les piles sont toutes identiques. Quel paquet est le plus avantageux ?','Calcule le prix d’une pile dans chaque paquet.',['Paquet A : '+M(euro(a*u)+' ÷ '+a+' = '+euro(u)+' €')+' la pile.','Paquet B : '+M(euro(b*v)+' ÷ '+b+' = '+euro(v)+' €')+' la pile.','La pile est moins chère dans le '+z.toLowerCase().replace(/ ([ab])$/,(_,x)=>' '+x.toUpperCase())+'.'],C(z,['Paquet A','Paquet B']),{},'Paquet A : '+a+' piles pour '+euro(a*u)+' €\nPaquet B : '+b+' piles pour '+euro(b*v)+' €');});
autre('echelle',[0,1,2],(r,d)=>{const k=r.pick(d===0?[50,100,200]:d===1?[50,100,200,500]:[200,500,1000]),a=r.int(d===2?15:2,d===2?95:12),t=d===2?10:1,R=a*k;return ex('Un plan est à l’échelle '+M('1/'+k)+'. Un mur mesure '+M(fmt(R,100*t)+' m')+' dans la réalité. Quelle est sa longueur sur le plan, en cm ?','Convertis d’abord la longueur réelle en centimètres.',['On convertit : '+M(fmt(R,100*t)+' m = '+fmt(R,t)+' cm')+'.',M('1 cm')+' sur le plan représente '+M(k+' cm')+' dans la réalité : on divise par '+k+'.',M(fmt(R,t)+' ÷ '+k+' = '+fmt(a,t)+' cm')+'.'],N(q(a,t),'Longueur sur le plan en cm'));});
autre('echelle',[1,2],(r,d)=>{const k=r.pick([10000,20000,25000,50000,100000]),a=r.int(2,12)*(d===2?1:2),t=2,R=a*k/t;if(d===1&&k===25000)return null;return ex('Une carte est à l’échelle '+M('1/'+(k/1000)+' 000')+'. Deux villages sont à '+M(fmt(a,t)+' cm')+' sur la carte. Quelle est la distance réelle, en km ?',M('1 km = 100 000 cm')+'.',[M(fmt(a,t)+' × '+k+' = '+R+' cm')+'.',M('1 km = 100 000 cm')+' : on divise par 100 000.',M(R+' ÷ 100 000 = '+fmt(R,100000)+' km')+'.'],N(q(R,100000),'Distance réelle en km'));});

const S180='La somme des mesures des trois angles d’un triangle est égale à 180°.';
autre('triangle-angles',[0,1],r=>{const b=r.int(18,72);if(b===45)return null;return ex('Le triangle ABC est rectangle en A. L’angle en B mesure '+M(b+'°')+'. Calcule la mesure de l’angle en C.','Combien mesure l’angle en A ?',['Le triangle est rectangle en A : l’angle en A mesure '+M('90°')+'.',S180,M('90° + '+b+'° = '+(90+b)+'°')+'.',M('180° − '+(90+b)+'° = '+(90-b)+'°')+'.'],N(90-b,'Mesure en degrés'));});
autre('triangle-angles',[1,2],r=>{const b=r.int(20,80),a=180-2*b;if(b===60)return null;const som=r.pick([true,false]);return som?ex('Le triangle ABC est isocèle en A. L’angle en A mesure '+M(a+'°')+'. Calcule la mesure de l’angle en B.','Les angles en B et en C ont la même mesure.',[S180,'Les angles en B et en C mesurent ensemble '+M('180° − '+a+'° = '+2*b+'°')+'.','Le triangle est isocèle en A : ces deux angles ont la même mesure.',M(2*b+'° ÷ 2 = '+b+'°')+'.'],N(b,'Mesure en degrés')):ex('Le triangle ABC est isocèle en A. L’angle en B mesure '+M(b+'°')+'. Calcule la mesure de l’angle en A.','Combien mesure l’angle en C ?',['Le triangle est isocèle en A : l’angle en C mesure aussi '+M(b+'°')+'.',S180,M(b+'° + '+b+'° = '+2*b+'°')+'.',M('180° − '+2*b+'° = '+a+'°')+'.'],N(a,'Mesure en degrés'));});
autre('triangle-existence',[0,1,2],(r,d)=>{const a=r.int(3,8+d),b=r.int(a+1,13+d),s=a+b,m=b-a,z=r.int(m+1,s-1),F=melange(r,[s+r.int(0,3),s+r.int(4,8),...(m>1?[r.int(1,m-1)]:[]),...(m>0?[m]:[])].filter((x,i,l)=>l.indexOf(x)===i)).slice(0,3),o=[...F,z].sort((x,y)=>x-y).map(x=>x+' cm');if(F.length<3)return null;
 return ex('Un triangle (non aplati) a un côté de '+M(a+' cm')+' et un côté de '+M(b+' cm')+'. Quelle est la seule longueur possible pour le troisième côté ?','La plus grande longueur doit être inférieure à la somme des deux autres.',[...F.map(x=>x>b?'Avec '+M(x+' cm')+' : '+M(a+' + '+b+' = '+s)+' et '+M(x+(x===s?' = ':' > ')+s)+'. C’est impossible.':'Avec '+M(x+' cm')+' : '+M(a+' + '+x+' = '+(a+x))+' et '+M(b+(b===a+x?' = ':' > ')+(a+x))+'. C’est impossible.'),z>b?'Avec '+M(z+' cm')+' : '+M(z+' < '+s)+'. C’est possible.':'Avec '+M(z+' cm')+' : '+M(a+' + '+z+' = '+(a+z))+' et '+M(b+' < '+(a+z))+'. C’est possible.'],C(z+' cm',o));});
const DIR=['Vers le haut','Vers la droite','Vers le bas','Vers la gauche'];
autre('boucle',[0,1,2],(r,d)=>{const k0=r.int(0,3),n=2+d;let k=k0;const I=[],E=['Au départ, le robot regarde '+DIR[k0].toLowerCase()+'.'];for(let i=0;i<n;i++){const g=r.pick([true,false]);k=(k+(g?3:1))%4;I.push('tourner à '+(g?'gauche':'droite'),...(i<n-1||r.int(0,1)?['avancer de '+r.int(1,5)]:[]));E.push('Il tourne à '+(g?'gauche':'droite')+' : il regarde '+DIR[k].toLowerCase()+'.');}
 return ex('Un robot regarde '+DIR[k0].toLowerCase()+'. Il exécute ce programme. Vers où regarde-t-il à la fin ?','Avancer ne change pas la direction du regard. Suis seulement les « tourner ».',E,C(DIR[k],DIR),{},I.join('\n'));});
autre('boucle',[0,1,2],(r,d)=>{const [n,f]=r.pick([[4,'carré'],...(d?[[3,'triangle équilatéral']]:[])]),l=r.int(2,9+4*d);return ex('Un robot trace un '+f+' avec ce programme. Quelle est la longueur totale du tracé, en cases ?'.replace(', en cases',n===4?', en cases':', en pas'),'Combien de fois avance-t-il ?',['Le robot avance '+n+' fois de '+l+'.',M(n+' × '+l+' = '+n*l)+'.','La longueur totale est de '+n*l+(n===4?' cases.':' pas.')],N(n*l,n===4?'Nombre de cases':'Nombre de pas'),{},'Répéter '+n+' fois :\navancer de '+l+'\ntourner'+(n===4?' à droite':' vers le côté suivant'));});
autre('boucle',[1,2],(r,d)=>{const a=r.int(0,10),b=r.int(2,6+2*d),n=r.int(3,6+3*d),z=a+n*b;return ex('À la fin de ce programme, on obtient '+z+'. Combien de fois faut-il répéter ?','Combien a-t-on ajouté en tout ?',['On a ajouté en tout '+M(z+' − '+a+' = '+n*b)+'.','On ajoute '+b+' à chaque fois : '+M(n*b+' ÷ '+b+' = '+n)+'.','Il faut répéter '+n+' fois.'],N(n,'Nombre de répétitions'),{},'Nombre de départ : '+a+'\nRépéter … fois : ajouter '+b);});
const FQ=[['Au basket, une joueuse tente',' lancers francs. Elle en réussit ','. Quelle est la fréquence de réussite, écrite sous la forme d’un nombre entre 0 et 1 ?'],['On fait tourner',' fois une roue. Elle s’arrête ',' fois sur le secteur A. Quelle est la fréquence du secteur A, écrite sous la forme d’un nombre entre 0 et 1 ?']];
autre('frequence',[0,1,2],(r,d)=>{const n=r.pick(d===0?[10,20]:d===1?[20,25,40,50]:[40,50,80,200]),a=r.int(Math.ceil(n*.2),Math.floor(n*.9)),x=r.pick(FQ);return ex(x[0]+' '+n+x[1]+a+x[2],'Une fréquence est le quotient de l’effectif observé par le nombre total d’essais.',['L’effectif observé est '+a+'. Le nombre total d’essais est '+n+'.',M('f = '+a+'/'+n+' = '+fmt(a,n))+'.'],N(q(a,n),'Fréquence'));});
autre('frequence',[0,1,2],(r,d)=>{const n=r.pick(d===0?[10,20]:d===1?[20,40,50]:[50,80,200]),a=r.int(Math.ceil(n*.3),Math.floor(n*.7));if(2*a===n)return null;return ex('On lance une pièce '+n+' fois. Elle tombe '+a+' fois sur pile. Quelle est la fréquence de face, écrite sous la forme d’un nombre entre 0 et 1 ?','Combien de fois la pièce est-elle tombée sur face ?',['Nombre de fois où l’on obtient face : '+M(n+' − '+a+' = '+(n-a))+'.',M('f = '+(n-a)+'/'+n+' = '+fmt(n-a,n))+'.'],N(q(n-a,n),'Fréquence'));});
autre('volume',[0,1,2],(r,d)=>{const c=r.int(2,6+2*d);return ex('Calcule le volume d’un cube de '+M(c+' cm')+' d’arête.','Un cube est un pavé droit dont toutes les arêtes ont la même longueur.',['Une couche contient '+M(c+' × '+c+' = '+c*c)+' cubes de 1 cm d’arête.','Il y a '+c+' couches : '+M(c*c+' × '+c+' = '+c*c*c)+'.','Le volume est '+M(c*c*c+' cm³')+'.'],N(c*c*c,'Volume en cm³'));});
autre('volume',[0,1,2],(r,d)=>{const a=r.int(3,7+2*d),b=r.int(2,a),c=r.int(2,8+2*d),B=a*b;return ex('Un pavé droit a un volume de '+M(B*c+' cm³')+'. Sa base mesure '+M(a+' cm')+' sur '+M(b+' cm')+'. Quelle est sa hauteur ?','Calcule d’abord l’aire de la base.',['Aire de la base : '+M(a+' × '+b+' = '+B+' cm²')+'.','Hauteur : '+M(B*c+' ÷ '+B+' = '+c+' cm')+'.','Vérification : '+M(B+' × '+c+' = '+B*c)+'.'],N(c,'Hauteur en cm'));});
autre('volume',[2],r=>{const e=r.pick([2,3,5]),a=r.int(2,5),b=r.int(2,4),c=r.int(2,5);return ex('Combien de cubes de '+M(e+' cm')+' d’arête faut-il pour remplir une boîte de '+M(a*e+' cm')+' sur '+M(b*e+' cm')+' et de '+M(c*e+' cm')+' de hauteur ?','Combien de cubes peut-on mettre le long de chaque arête de la boîte ?',['Le long de chaque arête : '+M(a*e+' ÷ '+e+' = '+a)+', '+M(b*e+' ÷ '+e+' = '+b)+' et '+M(c*e+' ÷ '+e+' = '+c)+' cubes.',M(a+' × '+b+' × '+c+' = '+a*b*c)+'.','Il faut '+a*b*c+' cubes.'],N(a*b*c,'Nombre de cubes'));});
autre('contenance',[0,1,2],(r,d)=>{const n=r.int(d===0?2:11,d===0?25:95),t=d===0?1:10;return ex((n/t>2?'Un bidon':'Une bouteille')+' contient '+M(fmt(n,t)+' L')+' d’eau. Quel est ce volume, en cm³ ?',M('1 L = 1 000 cm³')+'.',[M('1 L = 1 000 cm³')+'. On multiplie le nombre de litres par 1 000.',M(fmt(n,t)+' × 1 000 = '+n*1000/t)+'.','Le volume est '+M(n*1000/t+' cm³')+'.'],N(n*1000/t,'Volume en cm³'));});
autre('contenance',[1,2],(r,d)=>{const a=10*r.int(2,6),b=10*r.int(2,4),c=r.int(2,8)*(d===2?5:10),V=a*b*c;return ex('Un aquarium a la forme d’un pavé droit de '+M(a+' cm')+' sur '+M(b+' cm')+' et de '+M(c+' cm')+' de hauteur. Combien de litres d’eau peut-il contenir ?','Calcule le volume en cm³, puis convertis.',['Volume : '+M(a+' × '+b+' × '+c+' = '+V+' cm³')+'.',M('1 000 cm³ = 1 L')+' : on divise par 1 000.',M(V+' ÷ 1 000 = '+fmt(V,1000))+'. Il peut contenir '+M(fmt(V,1000)+' L')+'.'],N(q(V,1000),'Volume en litres'));});

export const SKILLS=Object.freeze(records.map(({make,parts,base,...info})=>Object.freeze(info)));
const lookup=new Map(records.map(x=>[x.id,x]));
export function generate(id,difficulty=1,random=Math.random){
 const skill=lookup.get(id);
 if(!skill||!Number.isInteger(difficulty)||difficulty<0||difficulty>2)throw Error('Savoir-faire ou difficulté invalide');
 return {...skill.make(rng(random),difficulty),id,level:'6e',chapter:skill.chapter,label:skill.label,difficulty};
}
