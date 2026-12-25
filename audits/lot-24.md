# Lot 24

Date : 25 décembre 2026. Commit de `main` relu : `3447222ed9db0f07af2c498975015f5a004a31e0`.

## Fichiers réellement ouverts

Les 28 PDF ci-dessous ont été relus dans leur intégralité, au commit indiqué, par la méthode 3 (connecteur GitHub, récupération binaire base64, décodage, vérification du SHA du blob). Extraction du texte et rendu visuel des 70 pages, notamment des courbes, axes, tableaux, vecteurs, figures géométriques, racines et bornes. Les pages HTML du site publié ont également été ouvertes aujourd'hui, et toutes les réponses et leurs rappels dépliés. Aucun bouton d'indice distinct n'était proposé sur ces quatre chapitres. Les réponses et rappels correspondaient aux autoévaluations PDF ; les exemples de L'essentiel sont distincts et ont été recalculés séparément. Pas de fichier manquant. SUIVI.md relu jusqu'au lot 23, motifs de refus pris en compte.

| Chapitre (dossier dans main) | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | L'essentiel | Je fais le point |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|
| 2de/ch13 — Variations et extremums | 2 | 1 | 1 | 8 | 2 | 1 | 1 | 7 exemples | 7 réponses et rappels |
| 2de/ch14 — Valeur absolue et distance | 2 | 1 | 1 | 8 | 2 | 1 | 1 | 7 exemples | 7 réponses et rappels |
| 2de/ch15 — Vecteurs colinéaires | 3 | 1 | 2 | 12 | 2 | 1 | 1 | 8 exemples | 8 réponses et rappels |
| 2de/ch16 — Fonctions de référence | 2 | 1 | 1 | 8 | 2 | 1 | 1 | 7 exemples | 7 réponses et rappels |

Les pages web sont les ancres `#2de-13-essentiel`, `#2de-13-point`, etc. Les pages HTML n'ont pas de pagination fixe. Aucun problème de lisibilité manifeste sur les PDF rendus. Les erreurs mathématiques ci-après sont distinguées des précisions facultatives.

## 2de ch. 13 — Variations et extremums

### Erreurs certaines

- **2DE13-01 — Cours, p. 2, application 6 ; corriges.pdf, p. 8, application 6.** Énoncé : « Images obtenues avec un pas de 0,5 : f(0) = 1 ; f(0,5) = 2,2 ; f(1) = 2,9 ; f(1,5) = 2,7 ; f(2) = 2. Estime le maximum de f sur [0 ; 2]. » Corrigé : « Le maximum de f sur [0 ; 2] est environ 2,9. Il est atteint pour une valeur de x proche de 1. Avec un pas plus petit, l'estimation serait plus précise. » Les cinq images ne permettent ni de garantir l'existence d'un maximum, ni d'estimer sa valeur avec une précision quelconque. Même une courbe continue peut passer par tous les points indiqués et atteindre 100 entre 0 et 0,5. Même en supposant la croissance puis la décroissance, la hauteur du sommet entre deux points échantillonnés n'est pas contrôlée. **Correction :** demander la plus grande image *calculée*, 2,9 obtenue pour x = 1, et indiquer que 2,9 est une borne inférieure du maximum s'il existe, non une estimation garantie. Si on suppose la croissance puis la décroissance et l'existence du maximum, encadrer une abscisse où il est atteint entre 0,5 et 1,5. Une conjecture explicite est acceptable, mais pas une conclusion certifiée.
- **2DE13-02 — Fiche 2, p. 1, ex. 7 ; corriges.pdf, p. 6-7.** Énoncé : « Si g(m) < g(m + 0,001), on garde la moitié droite. Sinon, on garde la moitié gauche. » Corrigé : « Sinon, les images diminuent : le maximum est déjà passé. Il se trouve à gauche de m, ou tout près de m. À chaque étape, l'intervalle qui contient le maximum est deux fois plus petit. » Le test compare deux points distincts, pas le sens de variation exactement en m. Le maximum peut être compris entre m et m+0,001, même lorsque g(m) > g(m+0,001) : il n'est alors pas dans la moitié gauche. Pour la fonction même de l'exercice g(x)=5x−x³, son maximum est atteint en sqrt(5/3) ≈ 1,29099445 (contrôle mathématique externe à l'exercice) ; m=1,2908 donne g(m) ≈ 4,30331468 et g(m+0,001) ≈ 4,30331232, donc le test élimine le vrai maximum. Les neuf étapes effectivement effectuées à partir de [0;3] donnent [1,2890625 ; 1,294921875], contenant effectivement le maximum ; 9 est donc le bon nombre d'étapes *pour diviser une amplitude de 3 par deux*, mais la preuve générale d'invariance est fausse. **Correction :** proposer une recherche par trisection : comparer g(a+(b−a)/3) et g(a+2(b−a)/3), écarter seulement le tiers correctement exclu (préciser la stricte croissance puis décroissance), et adapter la question c : 3(2/3)^n < 0,01, soit 15 étapes. Ou, pour garder la dichotomie et les neuf étapes, chercher le changement de signe de 5−3m² en justifiant par une factorisation de la différence de deux images de g, sans introduire la dérivée hors objectif. Ne pas annoncer une garantie d'encadrement avec le test actuel.

- **2DE13-03 — Je fais le point, rappel Q4.** « On étudie chaque intervalle où la fonction est monotone, et on regarde si le nombre cherché est entre les images des bornes. » C'est insuffisant comme règle générale : une fonction strictement monotone avec un saut peut ne pas atteindre les valeurs entre ses images extrêmes ; une fonction constante peut avoir plusieurs/infiniment de solutions. L'énoncé de Q4, ainsi que F1 ex. 6 et L'essentiel n°4, contient déjà les deux hypothèses nécessaires et le résultat 2 est exact. **Correction :** « Si la courbe se trace sans lever le crayon sur l'intervalle et que la fonction y est strictement monotone, toute valeur comprise entre les images des bornes est atteinte exactement une fois. » En additionnant sur deux intervalles adjacents, ne pas compter deux fois une solution située à leur borne commune. Dans le corrigé F1 ex. 6 p. 2, rappeler brièvement ces deux hypothèses avant de conclure.

### Suggestions

- **2DE13-04 — Activite-corrige.pdf p. 1, Je raisonne Q2.** « Si une fonction est croissante, quand x augmente, f(x) augmente. » Le cours distingue correctement croissance large et stricte. Dire « f(x) ne diminue pas (peut rester constante) », et réserver « augmente strictement » à la croissance stricte.
- **2DE13-05 — Fiche 2 p. 1 ex. 4a ; corriges.pdf p. 5.** « x peut prendre toutes les valeurs de l'intervalle [0 ; 6]. » Pour une véritable boîte, x=0 ne donne pas de hauteur et x=6 ne donne pas de fond. Distinguer les dimensions possibles d'une boîte non aplatie (0 < x < 6) et le prolongement de la formule au segment [0;6], où V vaut 0 aux extrémités. Même précision facultative pour les rectangles/potagers dégénérés de l'exemple 6 et F2 ex. 2 ; aucune incidence sur les optimums.
- **2DE13-06 — Je fais le point Q7, rappel ; corriges.pdf p. 5, F2 ex. 5.** « Plus le pas est petit, plus l'encadrement est précis. » À condition de disposer de la croissance puis décroissance (ou de l'inverse), d'un optimum atteint, et de comparer des images permettant de retirer les portions extérieures. Dans le cas présent les valeurs le permettent. Préférer « lorsque l'on sait que la fonction augmente puis diminue, un balayage plus fin autour du meilleur point testé peut resserrer l'encadrement de l'abscisse ». Distinguer précision de l'abscisse et précision de la valeur optimale.
- **2DE13-07 — Fiche 2 p. 1 ex. 8 ; corriges.pdf p. 7.** « On veut estimer la longueur de la courbe d'équation y = x² entre les points O(0 ; 0) et A(1 ; 1). » Le corrigé utilise la distance en repère orthonormé. Préciser le repère orthonormé dans l'énoncé ; les calculs sont justes sous cette convention.

### Contrôle des réponses

- Activité : lecture directe de la courbe : 4,9,2,5 aux instants 0,3,6,8 ; monte [0;3] et [6;8], descend [3;6] ; max 900 m et min 200 m ; f(1)<f(2), f(4)>f(5).
- Cours : exemple 1-3 points (-4,-1),(-2,3),(1,-2),(4,2) et bonnes flèches ; exemple 4 min 2 en 3 ; exemple 5 g(1)≤g(2), comparaison croisée indéterminable ; exemple 6 A=20x−2x²=50−2(x−5)², largeur 5 m, aire 50 m², affichage 5.0 50.0. Applications : décroît [-3;1], croît [1;4] ; max 5 en −3, min −2 en 1 ; f(2)≤f(3) ; min 1 en 4 ; max 8 en −2 ; échantillon 2,9 en 1, voir 01.
- F1 ex. 1 : points (-3,2),(-1,-1),(2,3),(5,0), variations décroît/croît/décroît, extrema 3 et −1 ; ex. 2 (0,3),(6,8),(12,2),(18,7),(24,3), max 8 m à 6 h, min 2 m à 12 h ; ex. 3 V/F/V/F (d : ≥) ; ex. 4 <, >, <, indéterminable ; ex. 5 courbe possible passe par (-2,3),(0,-1),(4,2) ; ex. 6 [3;6] puis [1;6], deux solutions pour 4, une pour 2 ; ex. 7 min −5 en −1, max 7 en 2 ; ex. 8 (b−a)(a+b+2)>0 sur l'intervalle imposé.
- F2 ex. 1 P=x(10−x)=25−(x−5)², 25 pour 5 et 5 ; ex. 2 A=30x−2x²=112,5−2(x−7,5)², 7,5×15 m, aire 112,5 ; ex. 3 B=400−(x−30)², 400 € pour 30, B(0)=−500 et B(10)=B(50)=0 ; ex. 4 V=x(12−2x)², valeurs 100/121,5/128/122,5/108, conjecture 128 (vrai, 128−V=4(8−x)(x−2)² sur [0;6]) ; ex. 5 images −4/−4,17/−4,27/−4,30/−4,26/−4,13 (arrondis corrects), abscisse du minimum [1,2;1,4] ; ex.6 xmin échantillon 1,29, [1,28;1,30] ; ex.7 g(1,5)=4,125, g(1,501)≈4,123, g(0,75)≈3,328, g(0,751)≈3,331, neuf divisions donnent amplitude 3/512≈0,00586, voir 02 ; ex.8 M(0,5;0,25), OM=√0,3125, MA=√0,8125, somme ≈1,4604, 1,46.
- Autoévaluation et point web : croît [-2;1], décroît [1;5] ; max 4 en 1, min −3 en −2 ; g(3)>g(7) ; 2 solutions ; max 6 en 1 ; max 16 en 4 ; abscisse [2;2,2]. L'essentiel : décroît [-4;1], croît [1;6] ; max 5 en −4, min −2 en 1 ; g(−4)<g(−2) ; 1 solution pour 4 ; min −3 en −2 ; aire max 36 en 6 ; abscisse du min dans [0,5;0,7]. Renvois aux fiches cohérents.
- Figures : extrema dessinés, flèches, valeurs et coordonnées concordent avec les corrigés ; tableau SVG du point web contrôlé (−2,1,5 ; −3,4,0).

## 2de ch. 14 — Valeur absolue et distance

### Erreurs certaines

Aucune erreur certaine de résultat ou de figure relevée.

### Suggestions

- **2DE14-01 — Cours p. 1, propriétés §3 et p. 2 Je retiens.** « |x − a| ≤ r équivaut à : a − r ≤ x ≤ a + r » (hypothèse r strictement positif dans le cours). Les exercices F2 ex. 1c/d, 2c et 3a/b évaluent également <, >, ≥. Ajouter dans le même encadré les cas strict et extérieur : pour r>0, |x−a|<r équivaut à a−r<x<a+r ; |x−a|>r équivaut à x<a−r ou x>a+r ; |x−a|≥r équivaut à x≤a−r ou x≥a+r. L'essentiel illustre déjà le cas strict. Reporter l'hypothèse r>0 dans « Je retiens ».
- **2DE14-02 — Cours p. 2 §4, corriges.pdf p. 6 ex. 5 et application 6 p. 8, rappels de JF point Q6.** « Elle est décroissante sur ]−∞ ; 0] et croissante sur [0 ; +∞[. » Pour rester cohérent avec le chapitre 13 qui distingue les deux sens, préciser « strictement » dans ces deux intervalles, notamment quand on conclut à |−3,2|>|−3,1|. Les expressions affines de p. 2 justifient déjà ce caractère strict.

### Contrôle des réponses

- Activité : A(−5), B(−2), C(3), distances à O 5,2,3 ; BC=5, AB=3, AC=8 ; positions −1,7 ; intervalle [1;5] ; formule |x−a|.
- Cours : √(x²)=|x| (radicaux présents et lisibles, malgré l'extraction texte), |1−√2|=√2−1 ; distances et intervalles {1;7}, [1;7], [2;10] ↔ |x−6|≤4. Applications : 9 et 7 ; 8,5 ; {4;10} ; [−7;3] ; |x−7|≤4 ; |−3,2|>|−3,1|.
- F1 : ex.1 7,2 ; 4 ; −5 ; 4. Ex.2 √2−1, √3−1, π−3, 3−√5. Ex.3 6, √7−2, x−1 ; ex.4 distances 8,5,5 et 2,5 respectivement (AB=8 ; AC=5,5 ; BC=2,5) ; ex.5 4, −2, |x+5|, |x−1|=6 ; ex.6 {−5;5}, {1;5}, {−10;2}, ∅ ; ex.7 {1;5} ; ex.8 {5} ; ex.9 produit exact par racine carrée d'un produit de positifs, somme fausse (2≠8).
- F2 : ex.1 [3;7], [−4;2], ]−4;4[, ]1,5;2,5[ ; ex.2 |x−4|≤3, |x+1|≤4, |x−2,5|<0,5 ; ex.3 ]−∞;1[∪]5;+∞[, ]−∞;−7]∪[3;+∞[ ; ex.4 3,2,1,0,1,2,3 ; {−2;2}, [−2;2] ; ex.5 >, [1;3], [0;5] ; ex.6 g=x−2 à droite, −x+2 à gauche, sommet (2;0), valeurs aux bornes 3 ; ex.7 [24,8;25,2], 24,85 acceptée et 25,25 refusée ; ex.8 a−b ou b−a, renvoie 7 ; ex.9 5,3,3,7, minimum 3 sur [1;4].
- Autoévaluation/point : 12 ; 7 ; √5−2 ; distance 11,5 ; {−5;3} ; [2;10] ; |x−3|≤5 ; 0≤|x|≤4 ; x−7 ou −x+7. Essentiel : 4,5 ; 4 ; 3−√7 ; distance 6,5 ; {−5;11} ; ]−7;3[ ; |x−7|≤3 ; 0≤|x|≤6 ; x+3 ou −x−3. Renvois pertinents.
- Figures : graduations A/B/C, segment et crochets ouverts/fermés, graphes de |x| et |x−2|, tableaux de variations cohérents.

## 2de ch. 15 — Vecteurs colinéaires

### Erreurs certaines

- **2DE15-01 — Cours p. 3, Je retiens n°1.** « ku a la même direction que u et pour norme |k| × ‖u‖. » La norme est correcte mais l'affirmation sur la direction est dépourvue de sens pour k=0 ou u=0 (vecteur nul, pas de direction déterminée). Contradiction avec la définition correcte p. 1 qui exclut les deux cas et les traite séparément. **Correction :** « Si k ≠ 0 et u ≠ 0, ku a la même direction que u. Dans tous les cas, sa norme vaut |k| × ‖u‖ ; si k=0 ou u=0, ku=0. » Conserver la flèche vectorielle sur les symboles dans la version imprimée.

### Suggestions

- **2DE15-02 — Cours p. 2 §3 ; Je retiens p. 3 et JF point rappel Q5.** « (AB) et (CD) sont parallèles quand AB et CD sont colinéaires, et seulement dans ce cas. » Préciser A≠B et C≠D pour que les droites soient définies ; il ne s'agit pas de demander qu'elles soient distinctes, un parallélisme peut inclure des droites confondues. Tous les exercices proposés satisfont déjà cette condition.
- **2DE15-03 — Fiche 2 p. 1 ex. 7 et corriges.pdf p. 8.** « cette fonction, qui renvoie True si A, B et C sont alignés, et False sinon. » Le test Python exact est sûr pour des coordonnées entières mais pas en général avec des décimaux stockés en flottants. Préciser que la fonction travaille sur des coordonnées entières (conforme à l'exemple), ou donner cette limite en remarque ; ne pas présenter une tolérance numérique comme une preuve exacte.
- **2DE15-04 — Corriges.pdf p. 9, F2 ex. 8c.** « Je retrouve que les médianes d'un triangle se coupent en un point G, situé aux deux tiers de chaque médiane en partant du sommet. » Propriété vraie déjà connue ; ici on a calculé seulement l'alignement sur deux médianes et le rapport sur AA′. Si l'objectif est de le vérifier dans cet exemple, ajouter BG=(5;2)=(2/3)(7,5;3)=(2/3)BB′ et, pour le milieu C′ de [AB], C′(−1,5;3), CG=(−7;2)=(2/3)(−10,5;3)=(2/3)CC′. Sinon écrire « cela illustre la propriété connue des médianes », plutôt que laisser croire à une preuve générale via un exemple.
 
### Contrôle des réponses

- Activité : 3u=(6;3), −2u=(−4;−2), P atteint pour 5u, R impossible, T pour 0,5u ; déterminants 0,−1,0 ; droite y=x/2 si tout réel autorisé.
- Cours : exemple 1 (6;3), (−4;−2), figure de sens/normes vérifiée ; exemple 2 k=−0,5 ; exemples 3-4 déterminants 0 et 26 ; exemple 5 det=0 ; exemple 6 det=−2 ; exemple 7 w=2u+v sur la grille ; exemple 8 a=3,b=2 (9;4). Applications : (−8;20), det=0, alignés (0), non parallèles (2), x=−2, vecteur AC.
- F1 : ex.1 coefficients 2,−1,−3,1/2 lus sur la grille ; ex.2 AC=6 AD=2 BE=1, positions D/A/E/B/C correctes ; ex.3 (12;−18), (−2;3), (7;−7), (8;−26) ; ex.4 7u,2u+3v,2AC,4AB ; ex.5 det=0,0,3,0 (oui/oui/non/oui) ; ex.6 k=−1,5, sens opposés, norme multipliée par 1,5 ; ex.7 x=4 puis ±6 ; ex.8 M(7;−1) ; ex.9 IA=BA/2, AJ=AC/2, IJ=BC/2 (vecteurs).
- F2 : ex.1 det=0 ; ex.2 det=0 puis 1 ; ex.3 AB(6;2), DC(3;1) colinéaires, trapèze non parallélogramme ; ex.4 y=7 ; ex.5 x=−0,5 ; ex.6 M=N=(3;2) ; ex.7 det=0 True ; ex.8 A′(3;0), B′(4,5;3), G(2;2), det(BG;BB′)=0 ; ex.9 I(3;0), E(2;2), DE(2;−4), DI(3;−6), det=0 ; ex.10 u=(2;0), v=(1;2), s=(5;2), t=(0;4), donc 2u+v et −u+2v ; ex.11 det=3, a=2 b=3 ; ex.12 AM=AB/3+2AC/3.
- Autoévaluation/point : (−6;14), (3;−7) ; 3u,3AC ; det=0 ; x=6 ; det=0 (parallèles) ; det=1 (non alignés) ; y=5 ; a=3,b=2. Essentiel : (−12;3),(2;−0,5), −5u,4EG, det=−3, y=−15, det=3 (non parallèles), det=0 (alignés), x=6, AI=(AB+AC)/2 (vecteurs). Renvois cohérents.
- Figures : flèches et rapports sur quadrillages, points sur axe, carré (E au tiers de AC), trapèze, triangle des milieux, G intersection des deux médianes et décompositions contrôlés. Les deux vecteurs de la base graphique sont bien non colinéaires.

## 2de ch. 16 — Fonctions de référence

### Erreurs certaines

- **2DE16-01 — Activite-corrige.pdf p. 1, Je compare Q2.** « Karim n'a pas raison. Son affirmation est vraie seulement pour les nombres positifs. » Cette restriction lue comme une condition nécessaire sur deux nombres est fausse : de −1 à 2, le nombre augmente et son carré passe de 1 à 4. Ce que l'on peut affirmer pour *tous* les couples de l'intervalle positif est la croissance de la fonction carré. **Correction :** « Le carré n'augmente pas toujours quand le nombre augmente. La fonction carré est strictement croissante sur [0 ; +∞[ et strictement décroissante sur ]−∞ ; 0]. Pour deux nombres de signes contraires, comparer leurs valeurs absolues. » Cela évite de contredire l'exercice 2c F1 qui traite le cas de signes contraires.

### Suggestions

- **2DE16-02 — Cours p. 1-2, propriétés et Je retiens ; L'essentiel n°1, 5, 6 ; Je fais le point Q1, 5, 6 ; corrigés associés.** Ex. « La fonction cube est définie sur ℝ par f(x) = x³. Elle est croissante sur ℝ. » Dans le chapitre précédent les définitions de « croissante » et « décroissante » sont larges (≤ et ≥) ; une variation large à elle seule ne justifie pas les comparaisons strictes ni les ensembles solutions à bornes strictes. Préciser « strictement croissante/décroissante » sur chacun des intervalles donnés pour les quatre fonctions de référence. Les démonstrations du carré et de l'inverse sont déjà strictes ; ne pas changer les résultats corrects.
- **2DE16-03 — Activite-corrige.pdf p. 1, Je compare Q1.** « Le carré d'un nombre compris entre 0 et 1 est plus petit que ce nombre. » Préciser « strictement compris entre 0 et 1 » ; il y a égalité pour 0 et 1. Le cours p. 2 donne correctement les inégalités strictes. Cohérence terminologique dans l'activité et les rappels.
- **2DE16-04 — Fiche 1 p. 1 ex. 9b (et corriges.pdf p. 4).** « À quelle condition sur a et b cette phrase est-elle vraie ? » Le corrigé fournit une condition suffisante (a, b positifs ou nuls), pas nécessaire ; pour a<b, a²<b² équivaut précisément à a+b>0 puisque b−a>0. Par exemple a=−1 et b=2 vérifient l'inégalité. Si seule la croissance sur [0;+∞[ est attendue, demander « Donne une condition suffisante sur a et b pour que cette phrase soit vraie. » Pour le défi complet, proposer la factorisation et la condition exacte. 

### Contrôle des réponses

- Activité : carrés 16,1,0,0,0625,1,16 ; inverses −0,25,−1,interdit,4,1,0,25 ; racines interdites, interdites,0,0,5,1,2 ; carré et racine croissent sur [0;4], inverse décroît sur ]0;4] ; deux affirmations générales fausses ; antécédents ±3,5,9.
- Cours : factorisations b²−a²=(b−a)(a+b), 1/b−1/a=(a−b)/(ab) ; x²<5 ↔ ]−√5;√5[, x²>5 ↔ extérieurs ; 2≤x≤5 ⇒ 1/5≤1/x≤1/2 ; √x<4 ↔ [0;16[ ; x³<−8 ↔ ]−∞;−2[ ; x²−x=x(x−1), x³−x²=x²(x−1). Applications : >, ]−4;4[, [1/8;1/2], [0;16], {−5}, 0,7³<0,7²<0,7.
- F1 : ex.1 9,5,4/9, antécédents ±4,0,aucun ; ex.2 <,>,> ; ex.3 ]−3;3[, ]−∞;−√5]∪[√5;+∞[, ∅, ℝ ; ex.4 [1;16],[4;25],[0;9] ; ex.5 1/4,−5,5/3, antécédents 1/5,−3,aucun ; ex.6 >, <, < dans l'ordre demandé ; ex.7 [1/5;1/2], [−1;−1/4] ; ex.8 ]−∞;0[∪]0,5;+∞[ puis ]0;2] ; ex.9 contre-exemple −5 et 1 ; condition suffisante a,b≥0, condition exacte si a<b : a+b>0 ; c démonstration par produit correcte.
- F2 : ex.1 7,0,5,0 ; antécédent 36, aucun pour −2 ; ex.2 <,<,< ; ex.3 {25}, [0;9[, [4;+∞[ ; ex.4 7,14 km ; 35,7 km ; (50/3,57)²≈196,1569 m (196 m) ; ex.5 8,−27,0,001 ; antécédents 2,−3,0 ; ex.6 <,< ; ex.7 {4}, ]−∞;−2[, {2} ; ex.8 x³=20, 2<x<3, 2,7<x<2,8 car cubes 19,683 et 21,952 ; ex.9 0,83³<0,83²<0,83 et 1,02<1,02²<1,02³ ; ex.10 x−√x=√x(√x−1), x<√x si 0<x<1, égalité si x=1, x>√x si x>1 ; 0,6²<0,6<√0,6.
- Autoévaluation/point : >,> ; [−7;7], ]−∞;−√3[∪]√3;+∞[ ; [4;36], [−1/2;−1/6] ; 2,81,−4 ; 4<√17 et [0;36[ ; (−3,1)³<(−3)³, {10} ; 0,4³<0,4²<0,4 et 2,5<2,5²<2,5³. Essentiel : <, 1/(−2,5)>1/(−2,4) ; ]−5;5[, ]−∞;−√6]∪[√6;+∞[ ; [16;100], [1/10;1/4] ; −0,25,49,3 ; √23<5, [9;+∞[ ; 1,9³<2,1³, {−2} ; 0,9³<0,9²<0,9 et 1,3<1,3²<1,3³. Renvois cohérents.
- Figures : paraboles symétriques (intersections y=9 et y=5 contrôlées), hyperboles deux branches sans 0 et droites y=2, y=0,5, racine non négative, cube, comparaison des trois graphes autour de 1, tableaux et radicaux visibles. Aucun défaut de résultat des figures constaté.

## Bilan

5 erreurs certaines (3 au ch. 13, 1 au ch. 15, 1 au ch. 16), 12 suggestions (4 + 2 + 3 + 3). La priorité absolue est l'estimation non justifiée d'un extremum et l'algorithme de « dichotomie » au ch. 13 ; les calculs et les figures de l'ensemble du lot sont globalement fiables. Aucune modification du site ni de SUIVI.md.

FIN DU RAPPORT
