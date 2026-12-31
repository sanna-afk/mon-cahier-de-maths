import {q,decimal as D,fraction as F,numeric as N,choice as C,fields as P,rng} from './moteur.mjs';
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
add('effectif',4,'Calculer un effectif total',(r,d)=>{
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
add('perimetre',8,'Calculer le périmètre d’un rectangle',(r,d)=>{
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
add('somme-difference',10,'Résoudre un problème somme et différence',(r,d)=>{
 const a=r.int(6,25+d*20),b=r.int(2,12+d*6),sum=2*a+b;
 return ex('Lina et Sami ont ensemble '+sum+' cartes. Lina a '+b+' cartes de plus que Sami. Combien Lina a-t-elle de cartes ?','Retire les cartes de plus à Lina : les deux parts restantes sont égales.',[
 M(sum+' − '+b+' = '+2*a)+'.','Il reste alors autant de cartes à Lina qu’à Sami : le total restant est le double du nombre de cartes de Sami.',M(2*a+' ÷ 2 = '+a)+'.','Lina a '+M(a+' + '+b+' = '+(a+b))+' cartes.','Vérification : '+M(a+' + '+(a+b)+' = '+sum)+' cartes au total et '+M((a+b)+' − '+a+' = '+b)+' cartes d’écart.'],N(a+b,'Nombre de cartes de Lina'),{a,b,sum});});
add('motif',10,'Trouver le nombre d’éléments d’un motif évolutif',(r,d)=>{
 const a=r.int(2,7),b=r.int(2,5+d),k=r.int(3,7+d*3);
 return ex('Le motif numéro 1 contient '+a+' carrés. À chaque étape, on ajoute '+b+' carrés pour obtenir le motif suivant. Combien de carrés contient le motif numéro '+k+' ?','Combien de fois ajoute-t-on '+b+' carrés pour passer du motif 1 au motif '+k+' ?',[
 'Du motif 1 au motif '+k+', il y a '+M(k+' − 1 = '+(k-1))+' étapes.','On ajoute '+M((k-1)+' × '+b+' = '+(k-1)*b)+' carrés.',M(a+' + '+(k-1)*b+' = '+(a+(k-1)*b))+'.','Le motif numéro '+k+' contient '+(a+(k-1)*b)+' carrés.'],N(a+(k-1)*b,'Nombre de carrés'),{a,b,k});});
add('mediatrice',11,'Utiliser la propriété de la médiatrice',(r,d)=>{
 const a=r.int(3,12+d*5),b=r.pick([true,false])?a:a+r.int(1,5+d);
 return ex('A et B sont deux points distincts. '+M('MA = '+a+' cm')+' et '+M('MB = '+b+' cm')+'. Le point M appartient-il à la médiatrice de [AB] ?','Un point est sur la médiatrice d’un segment s’il est à égale distance de ses deux extrémités. Sinon, il n’y est pas.',[
 a===b?M('MA = MB')+'.':M('MA ≠ MB')+'.',a===b?'M est à égale distance de A et de B, donc il appartient à la médiatrice de [AB].':'M n’est pas à égale distance de A et de B, donc il n’appartient pas à la médiatrice de [AB].'],C(a===b?'Oui':'Non',['Oui','Non']),{a,b});});
add('symetrie',11,'Utiliser la conservation des longueurs par symétrie axiale',(r,d)=>{
 const t=d===0?1:10,a=r.int(4*t,8*t),b=r.int(4*t,8*t),c=r.int(Math.abs(a-b)+t,a+b-t),p=a+b+c,f=n=>fmt(n,t),DEB='Le triangle A′B′C′ est le symétrique du triangle ABC par rapport à une droite. ',K='La symétrie axiale conserve les longueurs.';
 if(d===2)return ex(DEB+'Le périmètre du triangle ABC est '+M(f(p)+' cm')+'. On sait que '+M('AB = '+f(a)+' cm')+' et '+M('BC = '+f(b)+' cm')+'. Calcule la longueur A′C′.','Calcule d’abord la longueur AC.',['On calcule AC : on enlève les deux longueurs connues au périmètre.',M(f(a)+' + '+f(b)+' = '+f(a+b))+'.',M('AC = '+f(p)+' − '+f(a+b)+' = '+f(c)+' cm')+'.',K+' '+M('A′C′ = AC')+'.',M('A′C′ = '+f(c)+' cm')+'.'],N(q(c,t),'A′C′ en cm'),{n:1});
 return ex(DEB+M('AB = '+f(a)+' cm')+', '+M('BC = '+f(b)+' cm')+' et '+M('AC = '+f(c)+' cm')+'. Calcule le périmètre du triangle A′B′C′.','Que devient une longueur quand on construit une figure symétrique ?',[K,M('A′B′ = '+f(a)+' cm')+', '+M('B′C′ = '+f(b)+' cm')+' et '+M('A′C′ = '+f(c)+' cm')+'.',M('P = '+f(a)+' + '+f(b)+' + '+f(c)+' = '+f(p)+' cm')+'.','Le périmètre du triangle A′B′C′ est '+M(f(p)+' cm')+'.'],N(q(p,t),'Périmètre en cm'),{n:1});});
add('duree',12,'Calculer une durée entre deux horaires',(r,d)=>{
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
add('horaire',12,'Calculer un horaire d’arrivée',(r,d)=>{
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
add('somme-fractions',13,'Additionner des fractions de même dénominateur',(r,d)=>{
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
add('aire',14,'Calculer l’aire d’un rectangle',(r,d)=>{
 const a=r.int(4,15+d*5),b=r.int(2,a-1),t=d===2?10:1;
 return ex('Un rectangle mesure '+M(fmt(a,t)+' cm')+' de longueur et '+M(fmt(b,t)+' cm')+' de largeur. Calcule son aire.','L’aire est une mesure de la surface. Multiplie la longueur par la largeur.',[
 M('A = L × l')+'.',M('A = '+fmt(a,t)+' × '+fmt(b,t)) +'.',M('A = '+fmt(a*b,t*t)+' cm²')+'.'],N(q(a*b,t*t),'Aire en cm²'),{a,b,t});});
add('aire-conversion',14,'Convertir des aires',(r,d)=>convertir(r,d,[['m²','dm²',100],['dm²','cm²',100]],'Convertis cette aire',(g,p)=>'Un carré de côté '+M('1 '+g.replace('²',''))+' a aussi un côté de '+M('10 '+p.replace('²',''))+'. Combien de '+p+' contient-il ?'));
add('proportionnalite',15,'Résoudre un problème par retour à l’unité',(r,d)=>{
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
add('boucle',17,'Exécuter des instructions répétées',(r,d)=>{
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
add('contenance',19,'Convertir un volume en contenance',(r,d)=>{
 const n=r.int(d===0?1:2,d===0?18:d===1?150:9500)*(d===0?1000:d===1?100:1);
 return ex('Un récipient contient '+M(n+' cm³')+' d’eau. Sachant que '+M('1 000 cm³ = 1 L')+', combien de litres d’eau contient-il ?','Divise le nombre de centimètres cubes par 1 000.',[
 M('1 000 cm³ = 1 L')+'.','On divise le nombre de centimètres cubes par 1 000.',M(n+' ÷ 1 000 = '+fmt(n,1000))+'.',M(n+' cm³ = '+fmt(n,1000)+' L')+'.'],N(q(n,1000),'Volume en litres'),{n});});
export const SKILLS=Object.freeze(records.map(({make,...info})=>Object.freeze(info)));
const lookup=new Map(records.map(x=>[x.id,x]));
export function generate(id,difficulty=1,random=Math.random){
 const skill=lookup.get(id);
 if(!skill||!Number.isInteger(difficulty)||difficulty<0||difficulty>2)throw Error('Savoir-faire ou difficulté invalide');
 return {...skill.make(rng(random),difficulty),id,level:'6e',chapter:skill.chapter,label:skill.label,difficulty};
}
