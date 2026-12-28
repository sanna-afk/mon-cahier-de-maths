import {q,decimal as D,fraction as F,numeric as N,choice as C,fields as P,rng} from './moteur.mjs';
export const CHAPTERS=Object.freeze([
'Nombres entiers et décimaux','Distances, milieu, cercles','Additionner, soustraire, problèmes','Données','Fractions (1)','Multiplier des nombres décimaux','Angles','Longueurs et périmètres','Diviser','Résoudre des problèmes','Médiatrice et symétrie axiale','Durées et horaires','Fractions (2) et pourcentages','Aires','Proportionnalité','Triangles','Pensée informatique','Probabilités','Volumes'
]);
export const DIFFICULTIES=['Découverte','Standard','Approfondissement'];
const records=[];
const add=(id,chapter,label,make)=>records.push({id,chapter,label,make});
const ex=(question,hint,steps,answer,meta,formula='')=>({question,hint,steps,answer,meta,formula});
// Écritures mathématiques délimitées : jamais de coupure au milieu d'un calcul.
const M=s=>'[['+s+']]';
const fmt=(n,d=1)=>D(q(n,d));
const simplify=(a,b)=>{const v=q(a,b),g=b/v.d;return g===1?[]:['On divise le numérateur et le dénominateur par '+g+' : '+M(a+'/'+b+' = '+F(v))+'.'];};
const h=m=>Math.floor(m/60)+' h '+String(m%60).padStart(2,'0');

add('comparer',1,'Comparer deux nombres décimaux',(r,d)=>{
 const t=10**(d+1),a=r.int(10,80)*t+r.int(1,t-1),b=a+r.pick([-1,0,1])*r.int(1,Math.min(9,t-1)),z=a<b?'<':a>b?'>':'=';
 const ai=Math.floor(a/t),bi=Math.floor(b/t),ad=String(a%t).padStart(d+1,'0'),bd=String(b%t).padStart(d+1,'0'),i=[...ad].findIndex((x,j)=>x!==bd[j]);
 return ex('Quel symbole faut-il placer entre ces deux nombres ?','Écris les deux nombres avec autant de chiffres après la virgule.',[
 'On compare d’abord les parties entières : '+ai+' et '+bi+'.',
 ai!==bi?'On compare les parties entières : '+M(ai+' '+z+' '+bi)+'.':i<0?'Les parties entières et tous les chiffres décimaux sont identiques.':'Les parties entières sont égales. Au rang des '+['dixièmes','centièmes','millièmes'][i]+', premier rang où les chiffres diffèrent, '+M(ad[i]+' '+z+' '+bd[i])+'.',
 M(fmt(a,t)+' '+z+' '+fmt(b,t))+'.'],C(z,['<','=','>']),{a,b,t},fmt(a,t)+' … '+fmt(b,t)+(a===b?(fmt(b,t).includes(',')?'0':',0'):''));});
add('arrondir',1,'Arrondir un nombre décimal',(r,d)=>{
 const t=10**d,a=r.int(10,850),v=100*a+r.int(0,99),digit=Math.floor(v/10)%10,z=Math.floor((v+50)/100),names=['à l’unité','au dixième','au centième'];
 return ex('Arrondis le nombre '+names[d]+'.','Observe le chiffre immédiatement à droite du rang demandé.',[
 'Le chiffre immédiatement à droite du rang demandé est '+digit+'.',digit<5?'On conserve le chiffre du rang demandé et on supprime les chiffres situés à sa droite.':'On arrondit à la valeur supérieure du rang demandé (en tenant compte d’une éventuelle retenue).',
 'L’arrondi est '+M(fmt(z,t))+'.'],N(q(z,t)),{v,t},fmt(v,100*t));});
add('rang',1,'Utiliser la numération décimale',(r,d)=>{
 const t=10**(d+1),entier=10*r.int(1,8)+r.int(1,9),tirage=r.int(0,3*t-1),v=entier*t+tirage%t;
 const mode=['chiffre','valeur','nombre'][Math.floor(tirage/t)],digit=v%10,rank=['dixièmes','centièmes','millièmes'][d],den=t;
 const shown=String(entier)+','+String(v%t).padStart(d+1,'0'),position=['premier','deuxième','troisième'][d];
 const intro='Dans le nombre '+M(shown)+', ',meta={v,t,digit,den,mode};
 const positionStep='Le chiffre des '+rank+' est le '+position+' chiffre après la virgule.';
 if(mode==='chiffre')return ex(intro+'quel est le chiffre des '+rank+' ?','Repère le '+position+' chiffre après la virgule.',[positionStep,'Le chiffre des '+rank+' est '+M(String(digit))+'.'],N(digit,'Chiffre des '+rank),meta);
 if(mode==='valeur')return ex(intro+'quelle est la valeur du chiffre des '+rank+', exprimée en unités ?','Un '+rank.slice(0,-1)+' vaut '+M('1/'+den)+'.',[positionStep,'Ce chiffre est '+digit+'. Il représente '+digit+' '+rank+', soit '+M(digit+'/'+den+' = '+fmt(digit,den))+'.'],N(q(digit,den),'Valeur en unités'),meta);
 return ex('Combien de '+rank+' contient le nombre '+M(shown)+' ?','Une unité contient '+den+' '+rank+'. Compte tous les '+rank+', y compris ceux des unités.',[
 'Les '+entier+' unités représentent '+M(entier+' × '+den+' = '+entier*den)+' '+rank+'.',
 'La partie après la virgule représente '+(v%t)+' '+rank+'.',
 M(entier*den+' + '+(v%t)+' = '+v)+'.',
 'Le nombre '+M(shown)+' contient '+v+' '+rank+'.'],N(v,'Nombre de '+rank),meta);
});
add('milieu',2,'Calculer une longueur connaissant un milieu',(r,d)=>{
 const a=r.int(3,18+d*5),t=d===2?10:1;
 return ex('M est le milieu du segment [AB]. '+M('AB = '+fmt(2*a,t)+' cm')+'. Calcule AM.','Le milieu appartient au segment et est à égale distance de ses extrémités.',[
 M('AM = MB')+' et '+M('AB = AM + MB')+'.',M('AM = AB ÷ 2')+'.',M('AM = '+fmt(2*a,t)+' ÷ 2 = '+fmt(a,t)+' cm')+'.'],N(q(a,t),'AM en cm'),{a,t});});
add('cercle',2,'Passer du rayon au diamètre',(r,d)=>{
 const t=d===2?10:1,a=r.int(2,12+d*5);
 return ex('Le rayon d’un cercle mesure '+M(fmt(a,t)+' cm')+'. Quelle est la longueur de son diamètre ?','Un diamètre est un segment dont les extrémités appartiennent au cercle et qui passe par son centre.',[
 'La longueur d’un diamètre est le double de la longueur d’un rayon.',M('d = 2 × '+fmt(a,t)+' = '+fmt(2*a,t)+' cm')+'.'],N(q(2*a,t),'Diamètre en cm'),{a,t});});
add('somme',3,'Additionner des nombres décimaux',(r,d)=>{
 const t=10**(d+1),a=r.int(3,60)*t+r.int(1,t-1),b=r.int(2,40)*t+r.int(1,t-1);
 return ex('Calcule la somme.','Aligne les virgules avant d’additionner les chiffres de même rang.',[
 'On exprime les deux nombres en '+['dixièmes','centièmes','millièmes'][d]+'.',M(a+' + '+b+' = '+(a+b))+'.','Le résultat est exprimé en '+['dixièmes','centièmes','millièmes'][d]+' ; on le réécrit en unités.',M(fmt(a,t)+' + '+fmt(b,t)+' = '+fmt(a+b,t))+'.'],N(q(a+b,t)),{a,b,t},fmt(a,t)+' + '+fmt(b,t));});
add('difference',3,'Soustraire des nombres décimaux',(r,d)=>{
 const t=10**(d+1),b=r.int(4,50)*t+r.int(1,t-1),a=b+r.int(1,30*t);
 return ex('Calcule la différence.','Aligne les virgules et complète par des zéros si nécessaire.',[
 'On exprime les deux nombres en '+['dixièmes','centièmes','millièmes'][d]+'.',M(a+' − '+b+' = '+(a-b))+'.','Le résultat est exprimé en '+['dixièmes','centièmes','millièmes'][d]+' ; on le réécrit en unités.',M(fmt(a,t)+' − '+fmt(b,t)+' = '+fmt(a-b,t))+'.'],N(q(a-b,t)),{a,b,t},fmt(a,t)+' − '+fmt(b,t));});
add('effectif',4,'Calculer un effectif total',(r,d)=>{
 const a=r.int(4,9+d),b=r.int(3,8+d),c=r.int(5,9+d);
 return ex('Chaque élève de la classe a indiqué un seul moyen de transport principal. Combien d’élèves ont répondu ?','Additionne les trois effectifs : un élève ne figure que dans une catégorie.',[
 M(a+' + '+b+' = '+(a+b))+'.',M((a+b)+' + '+c+' = '+(a+b+c))+'.','L’effectif total est de '+(a+b+c)+' élèves.'],N(a+b+c,'Nombre d’élèves'),{a,b,c},'À pied : '+a+'\nEn bus : '+b+'\nÀ vélo : '+c);});
add('filtre',4,'Sélectionner les données qui répondent à un critère',(r,d)=>{
 const lo=d===0?8:5,hi=d===0?15:25,rows=Array.from({length:4},()=>r.int(lo,hi)),threshold=r.int(d===0?10:12,d===0?13:18);
 const criterion=d===0?'au moins':d===1?'strictement plus de':'au plus',keep=v=>d===0?v>=threshold:d===1?v>threshold:v<=threshold,n=rows.filter(keep).length;
 return ex('Voici les durées, en minutes, de quatre trajets vers le collège. Combien de trajets ont duré '+criterion+' '+threshold+' minutes ?','« '+criterion.charAt(0).toUpperCase()+criterion.slice(1)+' » : '+['supérieur ou égal','strictement supérieur','inférieur ou égal'][d]+'.',[
 'On conserve les durées '+['supérieures ou égales à','strictement supérieures à','inférieures ou égales à'][d]+' '+threshold+' minutes.',n?'Durées retenues : '+rows.filter(keep).map(x=>M(x+' min')).join(', ')+'.':'Aucune durée ne satisfait ce critère.',n===0?'Aucun trajet ne convient.':n===1?'Un trajet convient.':'Il y a '+n+' trajets qui conviennent.'],N(n,'Nombre de trajets'),{rows,threshold,criterion},rows.map((x,i)=>'Trajet '+(i+1)+' : '+x+' min').join('\n'));});
add('partage',5,'Écrire la fraction correspondant à un partage',(r,d)=>{
 const b=r.int(3,8+d*4),a=r.int(1,b-1);
 return ex('Une tablette de chocolat est partagée en '+b+' parts égales. On en mange '+a+'. Quelle fraction de la tablette a été mangée ?','Le dénominateur est le nombre total de parts égales ; le numérateur est le nombre de parts mangées.',[
 'Le dénominateur est '+b+'.','Le numérateur est '+a+'.','La fraction cherchée est '+M(a+'/'+b)+'.',...simplify(a,b)],N(q(a,b),'Fraction de la tablette','fraction'),{a,b});});
add('quotient-fraction',5,'Passer d’une fraction à une écriture décimale',(r,d)=>{
 const b=r.pick(d===0?[2,5,10]:d===1?[2,4,5,10]:[4,8,20,25]),a=r.int(1,b*2);
 const base=[10,100,1000].find(x=>x%b===0),factor=base/b;
 return ex('Donne une écriture décimale de cette fraction.','Une fraction représente le quotient du numérateur par le dénominateur.',[
 'Le numérateur est '+a+' et le dénominateur est '+b+'.',M(a+'/'+b+' = '+a+' ÷ '+b)+'.',...(factor===1?[]:['On multiplie le numérateur et le dénominateur par '+factor+' : '+M(a+'/'+b+' = '+a*factor+'/'+base)+'.']),M(a*factor+'/'+base+' = '+fmt(a,b))+'.'],N(q(a,b)),{a,b},a+'/'+b);});
add('produit',6,'Multiplier des nombres décimaux',(r,d)=>{
 const p=d===2?2:1,s=d===0?0:1,a=r.int(12,73),b=r.int(2,29);
 return ex('Calcule le produit.','Multiplie les nombres entiers associés, puis tiens compte des rangs décimaux.',[
 M(a+' × '+b+' = '+a*b)+'.','Les deux facteurs ont été multipliés respectivement par '+10**p+' et '+10**s+'.',
 'On divise donc le produit entier par '+10**(p+s)+'.',M(fmt(a,10**p)+' × '+fmt(b,10**s)+' = '+fmt(a*b,10**(p+s)))+'.'],N(q(a*b,10**(p+s))),{a,b,p,s},fmt(a,10**p)+' × '+fmt(b,10**s));});
add('puissance-dix',6,'Multiplier par 10, 100, 1 000, 0,1, 0,01 ou 0,001',(r,d)=>{
 const t=100,a=r.int(21,935),k=r.pick(d===0?[1,2]:d===1?[1,2,-1]:[1,2,3,-1,-2,-3]),u=k>=0?10**k:1,w=k>=0?1:10**(-k);
 return ex('Calcule le produit.','Réfléchis à la valeur de chaque chiffre après la multiplication.',[
 k>0?'Chaque chiffre prend une valeur '+10**k+' fois plus grande : il change de '+k+' rang(s) vers la gauche.':'Multiplier par '+M(fmt(u,w))+' revient à diviser par '+10**(-k)+'. Chaque chiffre prend une valeur '+10**(-k)+' fois plus petite.',
 M(fmt(a,t)+' × '+fmt(u,w)+' = '+fmt(a*u,t*w))+'.'],N(q(a*u,t*w)),{a,t,k},fmt(a,t)+' × '+fmt(u,w));});
add('type-angle',7,'Reconnaître le type d’un angle',(r,d)=>{
 const types=['Aigu','Droit','Obtus','Plat','Nul','Plein'],k=r.int(0,d===0?2:d===1?4:5),a=[r.int(1,89),90,r.int(91,179),180,0,360][k];
 return ex('Un angle a pour mesure '+M(a+'°')+'. Quel est son type ?','Compare sa mesure à 0°, 90°, 180° et 360°.',[
 ['Sa mesure est strictement comprise entre 0° et 90°.','Sa mesure est exactement 90°.','Sa mesure est strictement comprise entre 90° et 180°.','Sa mesure est exactement 180°.','Sa mesure est exactement 0°.','Sa mesure est exactement 360° : un tour complet.'][k],
 'C’est un angle '+types[k].toLowerCase()+'.'],C(types[k],types.slice(0,d===0?3:d===1?5:6)),{a});});
add('bissectrice',7,'Utiliser la bissectrice d’un angle',(r,d)=>{
 const a=r.int(12,40+d*15);
 return ex('L’angle AOB mesure '+M(2*a+'°')+'. La demi-droite [OC) est sa bissectrice. Quelle est la mesure de l’angle AOC ?','La bissectrice d’un angle saillant est une demi-droite qui partage cet angle en deux angles de même mesure.',[
 'La demi-droite [OC) est la bissectrice de l’angle AOB ; les angles AOC et COB ont donc la même mesure.','La somme de leurs mesures vaut '+M(2*a+'°')+'.',M(2*a+'° ÷ 2 = '+a+'°')+'.'],N(a,'Mesure en degrés'),{a});});
add('perimetre',8,'Calculer le périmètre d’un rectangle',(r,d)=>{
 const t=d===2?10:1,a=r.int(5,18+d*5),b=r.int(2,a-1);
 return ex('Un rectangle a pour longueur '+M(fmt(a,t)+' cm')+' et pour largeur '+M(fmt(b,t)+' cm')+'. Calcule son périmètre.','Le périmètre est la longueur du contour.',[
 'Les côtés opposés d’un rectangle ont la même longueur.',M('P = 2 × (L + l)')+'.',M('P = 2 × ('+fmt(a,t)+' + '+fmt(b,t)+')')+'.',M('P = 2 × '+fmt(a+b,t)+' = '+fmt(2*(a+b),t)+' cm')+'.'],N(q(2*(a+b),t),'Périmètre en cm'),{a,b,t});});
add('longueur-conversion',8,'Convertir des mètres en centimètres',(r,d)=>{
 const t=10**d,a=r.int(2,30+20*d);
 return ex('Convertis '+M(fmt(a,t)+' m')+' en centimètres.','Un mètre vaut cent centimètres.',[
 M('1 m = 100 cm')+'.','On multiplie le nombre de mètres par 100.',M(fmt(a,t)+' × 100 = '+fmt(a*100,t))+'.',M(fmt(a,t)+' m = '+fmt(a*100,t)+' cm')+'.'],N(q(a*100,t),'Longueur en cm'),{a,t});});
add('division-euclidienne',9,'Effectuer une division euclidienne',(r,d)=>{
 const b=r.int(2,9+4*d),c=r.int(3,10+10*d),rem=r.int(0,b-1),a=b*c+rem;
 return ex('Effectue la division euclidienne de '+a+' par '+b+'. Donne le quotient entier et le reste.','Cherche le plus grand multiple du diviseur qui ne dépasse pas le dividende.',[
 M(b+' × '+c+' = '+b*c)+' et '+M(b+' × '+(c+1)+' = '+b*(c+1))+'.',M(a+' − '+b*c+' = '+rem)+'.',M(a+' = '+b+' × '+c+' + '+rem)+', avec '+M('0 ≤ '+rem+' < '+b)+'.'],P(N(c,'Quotient'),N(rem,'Reste')),{a,b});});
add('division-decimale',9,'Diviser un nombre décimal par un entier',(r,d)=>{
 const t=10**(d+1),b=r.int(2,9),n=r.int(11,70+d*12),a=b*n;
 return ex('Calcule ce quotient.','On peut exprimer le dividende en dixièmes, centièmes ou millièmes.',[
 'Le dividende représente '+a+' '+['dixièmes','centièmes','millièmes'][d]+'.',M(a+' ÷ '+b+' = '+n)+'.',M(fmt(a,t)+' ÷ '+b+' = '+fmt(n,t))+'.'],N(q(n,t)),{a,b,t},fmt(a,t)+' ÷ '+b);});
add('somme-difference',10,'Résoudre un problème somme et différence',(r,d)=>{
 const a=r.int(6,25+d*20),b=r.int(2,12+d*6),sum=2*a+b;
 return ex('Lina et Sami ont ensemble '+sum+' cartes. Lina a '+b+' cartes de plus que Sami. Combien Lina a-t-elle de cartes ?','Retire les cartes de plus à Lina : les deux parts restantes sont égales.',[
 M(sum+' − '+b+' = '+2*a)+'.','Il reste alors autant de cartes à Lina qu’à Sami : le total restant est le double du nombre de cartes de Sami.',M(2*a+' ÷ 2 = '+a)+'.','Lina a '+M(a+' + '+b+' = '+(a+b))+' cartes.','Vérification : '+M(a+' + '+(a+b)+' = '+sum)+' cartes au total et '+M((a+b)+' − '+a+' = '+b)+' cartes d’écart.'],N(a+b,'Nombre de cartes de Lina'),{a,b,sum});});
add('motif',10,'Trouver le nombre d’éléments d’un motif évolutif',(r,d)=>{
 const a=r.int(2,7),b=r.int(1,4+d),k=r.int(3,7+d*3);
 return ex('Le motif numéro 1 contient '+a+' carrés. Pour passer au motif suivant, on ajoute toujours '+b+' carrés. Combien de carrés contient le motif numéro '+k+' ?','Compte combien de passages sont nécessaires pour aller du motif 1 au motif demandé.',[
 M(k+' − 1 = '+(k-1))+' passages.',M((k-1)+' × '+b+' = '+(k-1)*b)+' carrés ajoutés.',M(a+' + '+(k-1)*b+' = '+(a+(k-1)*b))+' carrés.'],N(a+(k-1)*b,'Nombre de carrés'),{a,b,k});});
add('mediatrice',11,'Utiliser la propriété de la médiatrice',(r,d)=>{
 const a=r.int(3,12+d*5),b=r.pick([true,false])?a:a+r.int(1,5+d);
 return ex('A et B sont deux points distincts. '+M('MA = '+a+' cm')+' et '+M('MB = '+b+' cm')+'. Le point M appartient-il à la médiatrice de [AB] ?','La médiatrice est l’ensemble des points équidistants des extrémités du segment.',[
 a===b?M('MA = MB = '+a+' cm')+'.':M('MA ≠ MB')+'.',a===b?'M est équidistant de A et B, donc il appartient à la médiatrice de [AB].':'M n’est pas équidistant de A et B, donc il n’appartient pas à la médiatrice de [AB].'],C(a===b?'Oui':'Non',['Oui','Non']),{a,b});});
add('symetrie',11,'Utiliser la conservation des longueurs par symétrie axiale',(r,d)=>{
 const t=d===2?10:1,n=r.int(3,30+d*5);
 return ex('Les points A′ et B′ sont les symétriques respectifs de A et B par rapport à une même droite. '+M('AB = '+fmt(n,t)+' cm')+'. Quelle est la longueur A′B′ ?','La symétrie axiale conserve les longueurs.',[
 'Le segment [A′B′] est l’image du segment [AB] par la symétrie axiale.',M('A′B′ = AB')+'.',M('A′B′ = '+fmt(n,t)+' cm')+'.'],N(q(n,t),'A′B′ en cm'),{n,t});});
add('duree',12,'Calculer une durée entre deux horaires',(r,d)=>{
 const a=r.int(7*60,16*60),delta=r.int(20,60+60*d),b=a+delta;
 return ex('Un trajet débute à '+M(h(a))+' et se termine à '+M(h(b))+', le même jour. Quelle est sa durée en minutes ?','Convertis chaque horaire en minutes depuis minuit, puis calcule leur différence.',[
 'Départ : '+M(Math.floor(a/60)+' × 60 + '+a%60+' = '+a)+' min après minuit.',
 'Arrivée : '+M(Math.floor(b/60)+' × 60 + '+b%60+' = '+b)+' min après minuit.',
 'Durée : '+M(b+' − '+a+' = '+delta+' min')+'.'],N(delta,'Durée en minutes'),{a,b});});
add('horaire',12,'Calculer un horaire d’arrivée',(r,d)=>{
 const a=r.int(7*60,16*60),duration=r.int(20,60+60*d),b=a+duration;
 return ex('Un train part à '+M(h(a))+'. Le voyage dure '+M(duration+' min')+'. À quelle heure arrive-t-il, le même jour ?','Ajoute la durée à l’horaire de départ, puis convertis le résultat en heures et minutes.',[
 'Départ : '+M(Math.floor(a/60)+' × 60 + '+a%60+' = '+a)+' min après minuit.',M(a+' + '+duration+' = '+b+' min')+'.',
 'On divise '+b+' par 60 : quotient '+Math.floor(b/60)+', reste '+b%60+'.', 'L’arrivée est à '+M(h(b))+'.'],P(N(Math.floor(b/60),'Heures (0 à 23)'),N(b%60,'Minutes (0 à 59)')),{a,duration});});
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
add('aire-conversion',14,'Convertir des mètres carrés en décimètres carrés',(r,d)=>{
 const t=10**d,a=r.int(2,25+10*d);
 return ex('Convertis '+M(fmt(a,t)+' m²')+' en décimètres carrés.','Un carré dont le côté mesure 1 m a aussi un côté de 10 dm.',[
 M('1 m² = 10 dm × 10 dm = 100 dm²')+'.','On multiplie par 100.',M(fmt(a,t)+' × 100 = '+fmt(a*100,t))+'.',M(fmt(a,t)+' m² = '+fmt(a*100,t)+' dm²')+'.'],N(q(a*100,t),'Aire en dm²'),{a,t});});
add('proportionnalite',15,'Résoudre un problème par retour à l’unité',(r,d)=>{
 const a=r.int(2,5+d),u=r.int(125,450),b=a+r.int(1,6+d);
 return ex(a+' cahiers identiques coûtent '+M(fmt(a*u,100)+' €')+'. Quel est le prix de '+b+' cahiers au même prix unitaire ?','Calcule d’abord le prix d’un cahier.',[
 M(fmt(a*u,100)+' ÷ '+a+' = '+fmt(u,100)+' €')+' pour un cahier.',M(b+' × '+fmt(u,100)+' = '+fmt(b*u,100)+' €')+' pour '+b+' cahiers.'],N(q(b*u,100),'Prix en euros'),{a,u,b});});
add('echelle',15,'Utiliser une échelle donnée',(r,d)=>{
 const t=d===2?10:1,a=r.int(d===2?15:2,d===2?95:8+d),k=r.pick(d===0?[100]:d===1?[50,100,200,500]:[200,500,1000,2500]);
 return ex('Sur un plan à l’échelle '+M('1/'+k)+', un segment mesure '+M(fmt(a,t)+' cm')+'. Quelle longueur réelle représente-t-il, en mètres ?','À l’échelle '+M('1/'+k)+', '+M('1 cm')+' sur le plan représente '+M(k+' cm')+' dans la réalité.',[
 M(fmt(a,t)+' × '+k+' = '+fmt(a*k,t)+' cm')+'.',M(fmt(a*k,t)+' ÷ 100 = '+fmt(a*k,100*t)+' m')+'.'],N(q(a*k,100*t),'Longueur réelle en m'),{a,k,t});});
add('triangle-angles',16,'Calculer la mesure du troisième angle d’un triangle',(r,d)=>{
 const a=r.int(25,75+d*10),b=r.int(20,Math.min(95,160-a)),c=180-a-b;
 return ex('Dans le triangle ABC, l’angle en A mesure '+M(a+'°')+' et l’angle en B mesure '+M(b+'°')+'. Calcule la mesure de l’angle en C.','La somme des mesures des trois angles d’un triangle est égale à 180°.',[
 M(a+'° + '+b+'° = '+(a+b)+'°')+'.',M('180° − '+(a+b)+'° = '+c+'°')+'.','L’angle en C mesure '+M(c+'°')+'.'],N(c,'Mesure en degrés'),{a,b});});
add('triangle-existence',16,'Vérifier si un triangle non aplati est constructible',(r,d)=>{
 const a=r.int(2,8+d),b=r.int(a,13+d),c=b+r.int(0,a+3);
 return ex('Peut-on construire un triangle non aplati dont les côtés mesurent '+M(a+' cm')+', '+M(b+' cm')+' et '+M(c+' cm')+' ?','Imagine la plus grande longueur comme le segment de départ. Les deux autres longueurs sont les rayons de deux cercles tracés depuis ses extrémités.',[
 'On trace un segment de '+M(c+' cm')+'. Depuis ses extrémités, on trace deux cercles de rayons '+M(a+' cm')+' et '+M(b+' cm')+'.',M(a+' + '+b+' = '+(a+b))+'.',
 M(c+(c<a+b?' < ':c===a+b?' = ':' > ')+(a+b))+'.',
 c<a+b?'Les cercles se coupent en dehors du segment : le triangle non aplati est constructible.':c===a+b?'Les cercles se touchent sur le segment : les trois points seraient alignés.':'Les cercles ne se rencontrent pas : la construction est impossible.'],C(c<a+b?'Oui':'Non',['Oui','Non']),{a,b,c});});
add('boucle',17,'Exécuter des instructions répétées',(r,d)=>{
 const a=r.int(0,10),b=r.int(1,6+d*3),n=r.int(2,5+d*3);
 return ex('Quel nombre obtient-on à la fin de ce programme ?','À chaque répétition, le nombre augmente de la même valeur.',[
 'On ajoute '+b+' à chaque répétition.',M(n+' × '+b+' = '+n*b)+'.',M(a+' + '+n*b+' = '+(a+n*b))+'.'],N(a+n*b),{a,b,n},'Nombre de départ : '+a+'\nRépéter '+n+' fois : ajouter '+b+'.');});
add('probabilite',18,'Calculer une probabilité en situation d’équiprobabilité',(r,d)=>{
 const n=r.pick(d===0?[6]:d===1?[6,8]:[6,8,10]),k=r.int(d===0?2:1,d===2?n+1:n);
 return ex('On lance un dé équilibré à '+n+' faces, numérotées de 1 à '+n+'. Quelle est la probabilité d’obtenir un nombre strictement inférieur à '+k+' ?','Toutes les faces ont la même probabilité d’être obtenues.',[
 k===1?'Aucun nombre de 1 à '+n+' n’est strictement inférieur à 1 : l’événement est impossible.':k===n+1?'Toutes les faces conviennent : l’événement est certain.':'Les résultats favorables sont les nombres de 1 à '+(k-1)+'. Il y en a '+(k-1)+'.','Il y a '+n+' résultats possibles, tous de même probabilité.',M('P = '+(k-1)+'/'+n)+'.',...simplify(k-1,n)],N(q(k-1,n),'Probabilité','fraction'),{n,k});});
add('frequence',18,'Calculer une fréquence observée',(r,d)=>{
 const n=r.pick(d===0?[10,20]:d===1?[20,40,50]:[40,50,100]),spread=d===0?0.4:d===1?0.3:0.2,a=r.int(Math.ceil(n*(0.5-spread)),Math.floor(n*(0.5+spread)));
 return ex('On lance une pièce équilibrée '+n+' fois. Elle tombe '+a+' fois sur pile. Quelle est la fréquence d’apparition de pile, exprimée par un nombre entre 0 et 1 ?','Une fréquence est le quotient de l’effectif observé par le nombre total d’essais.',[
 'Le nombre de lancers donnant pile est '+a+'.','Le nombre total de lancers est '+n+'.',M('f = '+a+'/'+n+' = '+fmt(a,n))+'.','La probabilité théorique d’obtenir pile est '+M('1/2 = 0,5')+'. La fréquence observée peut être différente, notamment lorsque le nombre de lancers est petit.'],N(q(a,n),'Fréquence'),{a,n});});
add('volume',19,'Calculer le volume d’un pavé droit',(r,d)=>{
 const a=r.int(3,8+d*3),b=r.int(2,7+d*2),c=r.int(2,6+d*2);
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
