/* Exemples originaux, non dérivés des réponses de l'élève.
   Chaque exemple distingue le raisonnement erroné et la règle pertinente. */
import {curriculum,LEVELS} from './catalogue.mjs';
const bank={
 '6e':[
 ['rang','Chiffre ou valeur ?','Dans 23,3, la valeur du chiffre des dixièmes serait 3.','Le chiffre est 3 ; sa valeur est trois dixièmes, soit [[0,3]]. Le nombre de dixièmes entiers contenus dans 23,3 est 233.'],
 ['comparer','Comparer des décimaux','[[3,15 > 3,7]] parce que 15 est plus grand que 7.','Écris [[3,7 = 3,70]]. Les parties entières sont égales et [[15 < 70]] : donc [[3,15 < 3,7]].'],
 ['puissance-dix','Multiplier par 10','Pour multiplier 2,35 par 10, j’ajoute un zéro à droite : 2,350.','Chaque chiffre prend une valeur dix fois plus grande ; [[2,35 × 10 = 23,5]]. Ajouter un zéro après la virgule ne change pas la valeur.'],
 ['division-euclidienne','Le reste est trop grand','[[47 = 6 × 6 + 11]], donc le quotient est 6.','Dans la division euclidienne par 6, le reste doit être compris entre 0 et 5. [[47 = 6 × 7 + 5]]. Quotient 7, reste 5.'],
 ['perimetre','Confondre aire et périmètre','Un carré a un côté de 5 cm, donc son périmètre vaut 25 cm².','Le périmètre est une longueur : [[4 × 5 = 20]] cm. L’aire vaut [[5 × 5 = 25]] cm².'],
 ['somme-fractions','Additionner les dénominateurs','[[2/7 + 3/7 = 5/14]].','Les deux fractions utilisent la même unité, le septième. On additionne les numérateurs : [[2/7 + 3/7 = 5/7]].']
 ],
 '5e':[
 ['comparer-relatifs','Comparer deux nombres négatifs','[[−8 > −3]] parce que 8 est plus grand que 3.','Sur une droite graduée, −8 est à gauche de −3. Donc [[−8 < −3]].'],
 ['oppose-distance','Signe et distance à zéro','La distance à zéro de −4 est −4.','Une distance est non négative. La distance à zéro de −4 est 4 ; son opposé est 4.'],
 ['priorites','Priorités opératoires','[[3 + 2 × 5 = 25]].','La multiplication est prioritaire sur l’addition : [[2 × 5 = 10]], puis [[3 + 10 = 13]].'],
 ['somme-fractions','Additionner sans dénominateur commun','[[1/2 + 1/3 = 2/5]].','On met au même dénominateur : [[1/2 = 3/6]] et [[1/3 = 2/6]], puis [[3/6 + 2/6 = 5/6]].'],
 ['equation-add','Conserver l’égalité','Si [[x + 7 = 11]], alors [[x = 11 + 7]].','Pour isoler x, soustrais 7 aux deux membres : [[x = 11 − 7 = 4]]. Vérification : [[4 + 7 = 11]].'],
 ['carre-cube','Carré et double','[[6² = 6 × 2 = 12]].','Six au carré est le produit de 6 par lui-même : [[6² = 6 × 6 = 36]].']
 ],
 '4e':[
 ['produit-quotient-relatifs','Règle des signes','[[−4 × (−3) = −12]].','Le produit de deux nombres de même signe est positif. [[−4 × (−3) = 12]].'],
 ['quotient-fractions','Diviser deux fractions','[[2/3 ÷ 4/5 = 8/15]].','Diviser par une fraction non nulle revient à multiplier par son inverse : [[2/3 × 5/4 = 10/12 = 5/6]].'],
 ['developper','Distributivité','[[3(x + 4) = 3x + 4]].','Le facteur 3 multiplie chacun des termes : [[3(x + 4) = 3x + 12]].'],
 ['pythagore','Ne pas confondre longueur et carré','Un triangle rectangle a pour côtés de l’angle droit 3 cm et 4 cm. Son hypoténuse mesure 25 cm.','Par Pythagore, le carré de l’hypoténuse vaut [[3² + 4² = 25]]. Sa longueur est [[√25 = 5]] cm.'],
 ['puissances-base','Additionner ou multiplier les exposants','[[2³ × 2² = 2⁶]].','Pour un produit de puissances de même base, on additionne les exposants : [[2³ × 2² = 2⁵ = 32]].'],
 ['equation-deux-membres','Changer un seul membre','[[3x + 2 = x + 8]], donc [[2x + 2 = x + 8]].','Soustrais x aux deux membres : [[2x + 2 = 8]]. Puis [[2x = 6]] et [[x = 3]].']
 ],
 '3e':[
 ['triangles-egaux','Égalité ou similitude','Deux triangles ayant deux angles de mêmes mesures sont égaux.','Deux angles de mêmes mesures deux à deux établissent la similitude. Les longueurs des côtés homologues peuvent être différentes.'],
 ['thales','Côtés homologues','Dans un triangle ABC, M ∈ [AB], N ∈ [AC] et (MN) parallèle à (BC). Je pose [[AM/AC = AN/AB]].','Les côtés homologues donnent [[AM/AB = AN/AC = MN/BC]]. On conserve l’ordre des correspondances.'],
 ['produit-nul','Produit nul','[[x(x − 4) = 0]] donne seulement [[x = 4]].','Un produit est nul si et seulement si au moins un facteur est nul. [[x = 0]] ou [[x − 4 = 0]], donc [[x = 0]] ou [[x = 4]].'],
 ['notation-scientifique','Exposant négatif','[[0,0042 = 4,2 × 10³]].','Le nombre est inférieur à 1. [[0,0042 = 4,2 × 10⁻³]].'],
 ['image','Image et antécédent','Pour [[f(x) = 2x + 1]], l’image de 3 est 1.','On remplace x par 3 : [[f(3) = 2 × 3 + 1 = 7]]. L’image de 3 est 7, et 3 est un antécédent de 7.'],
 ['evolution','Deux variations successives','Une hausse de 20 % puis une baisse de 20 % ramènent au prix initial.','Les coefficients se multiplient : [[1,2 × 0,8 = 0,96]]. Le prix final vaut 96 % du prix initial : baisse globale de 4 %.']
 ],
 '2de':[
 ['5-taux-global','Additionner des taux','Une hausse de 10 % puis de 20 % donne 30 %.','Les coefficients multiplicateurs sont [[1,1]] et [[1,2]]. [[1,1 × 1,2 = 1,32]] : hausse globale de 32 %.'],
 ['4-racine','Racine d’un carré','[[√((-5)²) = −5]].','La racine carrée d’un nombre positif est non négative. [[√25 = 5]]. Plus généralement [[√(x²) = |x|]].'],
 ['11-inequation','Diviser une inégalité','[[−2x > 6]] donne [[x > −3]].','Diviser les deux membres par un nombre strictement négatif inverse le sens de l’inégalité : [[x < −3]].'],
 ['3-vect-somme','Relation de Chasles','[[vec{AB} + vec{CB} = vec{AC}]].','Pour enchaîner les déplacements de A vers B puis de B vers C, on utilise [[vec{AB} + vec{BC} = vec{AC}]].'],
 ['17-croise-conditionnelle','Choisir la population de référence','Sur 60 filles et 40 garçons, 15 filles pratiquent un sport. La proportion parmi les filles serait 15 %.','On conditionne par le groupe des filles : [[15/60 = 1/4 = 0,25]], soit 25 %.']
 ],
 '1re':[
 ['3-discriminant','Signe du discriminant','Si [[Δ < 0]], le trinôme a deux racines réelles distinctes.','Pour un trinôme du second degré, Δ négatif signifie aucune racine réelle ; Δ nul une racine double ; Δ positif deux racines distinctes.'],
 ['8-derivee-produit','Dériver un produit','[[f(x) = x(x + 2)]] donne [[f′(x) = 1 × 1 = 1]].','La règle du produit est [[(uv)′ = u′v + uv′]]. Ici [[f′(x) = (x + 2) + x = 2x + 2]].'],
 ['6-geometrique','Raison d’une suite géométrique','Une suite géométrique de raison 1,2 augmente à chaque rang de 1,2.','On multiplie un terme par 1,2 : [[u_(n+1) = 1,2u_n]]. Ajouter une constante correspond à une suite arithmétique.'],
 ['11-esperance','Moyenne pondérée','X vaut 0 avec probabilité 0,9 et 10 avec probabilité 0,1. Son espérance serait 5.','On pondère par les probabilités : [[E(X) = 0 × 0,9 + 10 × 0,1 = 1]].'],
 ['13-expo-regles','Exponentielle et somme','[[exp(a + b) = exp(a) + exp(b)]].','On transforme la somme dans l’exposant en produit : [[exp(a + b) = exp(a) × exp(b)]].']
 ],
 '1reES':[
 ['1-croise-conditionnelle','Fréquence conditionnelle','Dans un groupe de 30 personnes, 12 répondent oui ; l’enquête entière compte 100 personnes. La fréquence des oui dans le groupe serait 12 %.','La population de référence est le groupe de 30 : [[12/30 = 0,4]], soit 40 %.'],
 ['2-arithmetique','Variation absolue ou relative','Une quantité augmente de 5 unités tous les mois, donc elle est multipliée par 1,05.','L’augmentation fixe de 5 unités correspond à une suite arithmétique de raison 5. Une hausse de 5 % donnerait un coefficient de 1,05.'],
 ['4-produit-nul','Ne pas oublier une racine','[[ (x − 2)(x + 3) = 0 ]] donne seulement [[x = 2]].','Un des facteurs au moins est nul : [[x − 2 = 0]] ou [[x + 3 = 0]]. Solutions : 2 et −3.'],
 ['6-croissance-geo','Hausse en pourcentage','Une hausse de 8 % correspond à un coefficient 0,08.','Le coefficient multiplicateur est [[1 + 8/100 = 1,08]].'],
 ['7-au-moins-un','Événement contraire','Pour deux essais indépendants de probabilité de succès 0,2, la probabilité d’au moins un succès serait 0,04.','0,04 correspond à deux succès. Le contraire d’au moins un succès est aucun succès : [[1 − 0,8² = 0,36]].']
 ],
 'Tle':[
 ['4-limite-quotient','Une forme indéterminée','Quand x tend vers +∞, [[x²/x]] serait égal à 1 à la limite car ∞/∞ = 1.','∞/∞ n’est pas un calcul mais une forme indéterminée. Pour x non nul, [[x²/x = x]], donc la limite est +∞.'],
 ['6-derivee-composee','La dérivée intérieure','[[f(x) = (2x + 1)³]] donne [[f′(x) = 3(2x + 1)²]].','La dérivée de 2x + 1 est 2 : [[f′(x) = 6(2x + 1)²]].'],
 ['9-ln-regles','Le logarithme d’une somme','[[ln(2 + 3) = ln(2) + ln(3)]].','Pour a et b strictement positifs, [[ln(ab) = ln(a) + ln(b)]]. Il n’existe pas de règle analogue pour la somme.'],
 ['12-primitive-poly','Exposant d’une primitive','Une primitive de x² serait x³.','Une primitive est [[F(x) = x³/3]], car [[F′(x) = x²]]. Toutes les primitives s’en déduisent par addition d’une constante.'],
 ['8-au-moins-un','Au moins un succès','Pour trois épreuves indépendantes avec p = 0,2, la probabilité d’au moins un succès serait 0,008.','0,008 correspond à trois succès. Par l’événement contraire : [[1 − 0,8³ = 0,488]].']
 ],
 'TleC':[
 ['7-uniforme-discrete','Espérance d’une loi uniforme','La loi uniforme sur les entiers de 1 à 6 aurait pour espérance 3.','La moyenne des extrêmes est [[(1 + 6)/2 = 3,5]].'],
 ['5-bayes','Inverser deux probabilités conditionnelles','Si [[P(A|B) = 0,8]], alors [[P(B|A) = 0,8]].','En général elles diffèrent. Si P(A) > 0 et P(B) > 0, [[P(B|A) = P(A|B) × P(B)/P(A)]].'],
 ['6-convexite','Signe de la dérivée et convexité','Si f′ est positive, f est convexe.','Si f est dérivable et f′ est positive ou nulle sur un intervalle, f y est croissante. Si f est deux fois dérivable et f″ est positive ou nulle sur un intervalle, f y est convexe.'],
 ['9-loi-geo-moyenne','Rang du premier succès','Une loi géométrique de paramètre p = 0,25 aurait pour espérance 0,25.','Pour le rang du premier succès (entiers à partir de 1), l’espérance est [[1/p = 4]].'],
 ['10-valeur-moyenne','Moyenne et intégrale','Si l’intégrale de f de 2 à 5 vaut 12, la valeur moyenne vaut 12.','On divise par la longueur de l’intervalle : [[12/(5 − 2) = 4]].']
 ],
 'TleE':[
 ['1-congruence','Reste négatif','Le reste de la division euclidienne de −7 par 5 serait −2.','Le reste est non négatif et inférieur à 5. [[−7 = 5 × (−2) + 3]], donc le reste est 3.'],
 ['3-bezout','Condition de Bézout','Il existe des entiers u, v tels que [[6u + 9v = 1]].','Tout membre gauche est multiple de 3. Comme [[PGCD(6,9) = 3]], une combinaison égale à 1 est impossible.'],
 ['2-complexe-inverse','Inverse d’un nombre complexe','[[1/(1 + i) = 1 − i]].','On multiplie numérateur et dénominateur par le conjugué : [[1/(1 + i) = (1 − i)/2]].'],
 ['5-matrice-produit','Ordre d’un produit matriciel','Pour toutes matrices carrées A et B de même taille, [[AB = BA]].','Le produit matriciel n’est pas commutatif en général. Les deux produits doivent être calculés dans l’ordre indiqué.'],
 ['8-puissance-i','Puissances de i','[[i³ = 1]].','[[i² = −1]], donc [[i³ = i² × i = −i]] et [[i⁴ = 1]].']
 ]
};
export const ERRORS=Object.freeze(Object.fromEntries(LEVELS.map(level=>[level,Object.freeze(bank[level].map(([skillId,title,error,correction],i)=>{
 const skill=curriculum[level].skills.find(s=>s.id===skillId);if(!skill)throw Error('Erreur-type sans lien '+level+' '+skillId);
 return Object.freeze({id:level+'-'+(i+1),skillId,chapter:skill.chapter,title,error,correction});
}))])));
