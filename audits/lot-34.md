# Lot 34

Date : 25 décembre 2026  
Commit de `main` consulté : `f07b39e2582ab90cf8b8cc7515394a6eb2392d8e`  
Périmètre : terminale spécialité, chapitres 11 à 14. CONSIGNES.md et SUIVI.md rouverts.

## Fichiers réellement ouverts

Méthode 2 : téléchargement des fichiers au SHA exact de GitHub, ouverture de chaque PDF, extraction du texte page par page, rendu et inspection visuelle des pages.

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `Tle/ch11/` | 2 | 1 | 1 | 9 | 2 | 1 | 1 | 17 |
| `Tle/ch12/` | 2 | 1 | 1 | 8 | 2 | 1 | 1 | 16 |
| `Tle/ch13/` | 2 | 1 | 1 | 10 | 2 | 1 | 1 | 18 |
| `Tle/ch14/` | 2 | 1 | 1 | 10 | 2 | 1 | 1 | 18 |
| Total | 8 | 4 | 4 | 37 | 8 | 4 | 4 | **69** |

**28 PDF, 69 pages** ouvertes, rendues et inspectées. Agrandissement supplémentaire du graphique de l'activité du chapitre 12.

Rubriques HTML effectivement ouvertes et lues, sur le site publié actualisé :

| Chapitre | L'essentiel : exemples lus | Je fais le point : réponses ouvertes |
|---|---|---|
| Tle 11 | [Tle-11-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-11-essentiel), 7 | [Tle-11-point](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-11-point), 7/7 |
| Tle 12 | [Tle-12-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-12-essentiel), 7 | [Tle-12-point](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-12-point), 7/7 |
| Tle 13 | [Tle-13-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-13-essentiel), 7 | [Tle-13-point](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-13-point), 7/7 |
| Tle 14 | [Tle-14-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-14-essentiel), 7 | [Tle-14-point](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-14-point), 7/7 |

28 exemples, 28 réponses et 28 petits rappels lus ; aucun bouton d'indice distinct observé. Aucun fichier obligatoire inaccessible. Les PDF sont ceux du SHA exact ; le SHA de la page HTML publiée n'est pas affiché. Contrôle du contenu HTML au navigateur, sans test exhaustif du rendu à toutes les tailles d'écran.

## Terminale spécialité — chapitre 11 : Fonctions sinus et cosinus

### Erreurs certaines

Aucune erreur certaine relevée.

### Suggestions

**TLE11-01 — Préciser l'unité d'angle dans les formules de dérivation.** `cours.pdf`, p. 1, §2 : « Les fonctions sin et cos sont dérivables sur ℝ : sin′(x)=cos(x) et cos′(x)=−sin(x). » Au lycée, les fonctions trigonométriques d'une variable réelle sont définies à partir du cercle trigonométrique et du radian. Mentionner « Les arguments sont exprimés en radians » dans le cours : la formule ne serait pas la même pour une fonction d'un angle exprimé numériquement en degrés (facteur π/180). L'activité parle déjà de radians et toutes les formules du chapitre sont correctes.

**TLE11-02 — Identifier explicitement la fonction tangente et non sa dérivée.** `corriges.pdf`, p. 5, fiche 2 ex. 2c, immédiatement après h′(x)=1/cos²(x) : « Cette fonction s'appelle la fonction tangente. » Le démonstratif peut désigner la dernière expression écrite, alors que la tangente est h(x)=sin(x)/cos(x), et non h′. Écrire « La fonction h : x ↦ sin(x)/cos(x) s'appelle la fonction tangente, notée tan ; on vient de calculer sa dérivée. » Résultat correct.

### Contrôle des réponses

- Activité : hauteurs signées 0,1/2,1,1/2,0,−1,0 (unité 10 m), périodicité 2π, parité impaire, pente maximale 1 pour x multiple de 2π, tangentes horizontales en π/2+kπ (les quatre listées sur [0;4π] sont correctes).
- Cours : valeurs exactes de sin et cos aux six angles de référence vérifiées ; cos décroissante sur [0;π], sin croissante puis décroissante (maximum en π/2) ; dérivées, −3sin(3x+1), lim sin(x)/x=1 en 0, familles x=±a+2kπ pour le cosinus et x=a+2kπ ou π−a+2kπ pour le sinus, solutions ±π/3 et [−π/3;π/3].
- Fiche 1 : ex. 1 −1/2,−1/2,√2/2,0 ; ex. 2 ±π/3, π/4 ou 3π/4, π, −5π/6 ou −π/6 ; ex. 3 [−π/6;π/6], ]−π;0[, [−π;−3π/4[ ∪ ]3π/4;π], [π/3;2π/3] ; ex. 4 paire, impaire, impaire de période π, ni paire ni impaire ; ex. 5 quatre solutions α≈0,304693, π−α,2π+α,3π−α ; ex. 6 X=−1/2 ou 1, solutions −2π/3,0,2π/3 ; ex. 7 5/3/1 m, entrée aux instants t∈[0;2]∪[10;12] h ; ex. 8 −3π/4,π/4, puis ]−3π/4;π/4[.
- Fiche 2 : ex. 1 −3sin(x)−2cos(x), sin(x)+xcos(x),−2sin(2x+1),2cos(x)sin(x) ; ex. 2 eˣ(cos(x)−sin(x)),2xcos(x²),1/cos²(x) ; ex. 3 limites 0,3,0,+∞ ; ex. 4 f′=1−2sin(x), variations +/−/+ et valeurs 2,π/6+√3≈2,26,5π/6−√3≈0,89,π−2≈1,14 ; ex. 5 A=100sin(x)(1+cos(x)), A′=100(2cos(x)−1)(cos(x)+1), max 75√3≈129,90 cm² à π/3 ; ex. 6 x′=−6sin(2t),x″=−12cos(2t)=−4x(t), premier passage à t=π/4, vitesse en valeur absolue max 6 cm/s ; ex. 7 sin(x)≤x, cos(x)≥1−x²/2 ; ex. 8 x−x³/6≤sin(x)≤x, 0,0998<sin(0,1)≤0,1, limite 0.
- Applications : √3/2 et 1/2, impaire,2cos(x)+5sin(x),4cos(4x), π/3 ou 2π/3, [−π;−π/2[∪]π/2;π].
- Autoévaluation et Je fais le point : −√3/2 et −1 ; ±π/4 ; [π/6;5π/6] ; 4cos(x)−sin(x) ; −5sin(5x−2) ; 0 ; croissante (même strictement croissante, puisque f′ ne s'annule qu'en des points isolés).
- L'essentiel : √3/2 et 1/2 ; −2π/3,−π/3 ; [−π/3;π/3] ; −3sin(x)−2cos(x)+1 ; 2cos(2x+1) ; +∞ ; strictement décroissante (f′≤−1).
- Visuel : cercle trigonométrique, repérage des arcs et signes, tracés sin/cos, intersections avec y=0,3, trapèze de la gouttière et tableaux de variations cohérents.

## Terminale spécialité — chapitre 12 : Primitives et équations différentielles

### Erreurs certaines

**TLE12-01 — Graphique gradué incompatible avec les primitives demandées.** `activite.pdf`, p. 1, « De la vitesse à la position », figure à droite de « Sa vitesse, en m/s, t secondes après le départ est v(t)=3t. » et des questions 1–3. Les trois courbes, qui illustrent des primitives relatives à cette activité, ont des ordonnées à l'origine 0, environ 1,5 et 3. Pourtant à t=2, la courbe issue de (0;0) est vers 1,4, alors qu'une primitive de 3t s'annulant en 0 est d(t)=1,5t² et doit passer par (2;6). À t=4 elle devrait atteindre 24, et non environ 5,6. La figure est graduée et ne peut pas être présentée comme une simple déformation visuelle non quantitative. Corriger le tracé en utilisant d(t)=1,5t²+C (par exemple C=0,1,10 ou C=0,1,5), avec une graduation verticale adaptée, les axes t (s) et d (m), et un moyen d'identifier les constantes ; ou remplacer le graphique par un schéma d'allure explicitement non gradué. Le corrigé textuel 1,5t²+C et 1,5t²+10 est juste. Contrôle réalisé sur un agrandissement du PDF.

### Suggestions

**TLE12-02 — Donner les conditions des primitives usuelles.** `cours.pdf`, p. 1, tableaux : « xⁿ (n≠−1) », « u′uⁿ (n≠−1) », « 1/√x », et sous le tableau « Si n est négatif, on se place sur un intervalle où x (ou u) ne s'annule pas. » Le tableau ne précise pas que n est un entier relatif comme dans le chapitre 6 ; si n est un réel non entier, x négatif ne convient généralement pas. Noter « n entier relatif, n≠−1 » et compléter la colonne 1/√x par « x>0 ». Pour la composée « Une primitive de u′×(v′∘u) est v∘u », signaler que u et v sont dérivables sur les intervalles adéquats, avec u(I) inclus dans le domaine de v (théorème de la dérivation d'une composée du ch. 6). Aucun calcul d'exercice n'est affecté.

**TLE12-03 — Clarifier position et distance au feu.** `activite.pdf`, p. 1, Q3 : « Au départ, la voiture est à 10 m d'un feu, donc d(0)=10. » Une distance est toujours non négative ; d est appelée position et sa dérivée est ici une vitesse algébrique positive. Préciser que le feu est l'origine d'un axe orienté dans le sens du mouvement, et que la voiture démarre au point d'abscisse 10 m (elle s'éloigne du feu), ou remplacer le feu par une origine et employer « abscisse ». La condition initiale choisie est correcte pour ce modèle.

**TLE12-04 — Distinguer les tangentes exactes des pas d'Euler.** `fiche2.pdf`, p. 1, ex. 6 : « Euler remplace la courbe par des petits segments de tangentes : f(x+h)≈f(x)+hf′(x). » ; `corriges.pdf`, p. 6 : « f(1)≈1,5+0,5×1,5=2,25 ». Le premier segment utilise la vraie tangente en (0;1), mais ensuite (0,5;1,5) n'est plus un point exact de la courbe (e^0,5≈1,64872). Préférer « On construit des segments à partir de valeurs approchées yₖ ; pour y′=y, le pas d'Euler est yₖ₊₁=yₖ+h yₖ. » Pour h=0,5, y₀=1, y₁=1,5, y₂=2,25 (approximations de f(0,5), f(1)). Le code et les résultats sont exacts pour la méthode.

**TLE12-05 — Justifier la structure de l'ensemble des solutions de l'équation affine.** `cours.pdf`, p. 2, §3 : « Plus généralement, si f₀ est une solution de y′=ay+g, où g est une fonction, alors les solutions sont les fonctions x↦f₀(x)+Ceᵃˣ. » Le théorème est correct ; ajouter la preuve courte adaptée à ce niveau : si f et f₀ sont solutions, (f−f₀)′=a(f−f₀), donc f−f₀=Ceᵃˣ ; réciproquement, toute somme f₀+Ceᵃˣ vérifie l'équation. Cela justifie la méthode de la solution particulière en fiche 2 ex. 7. Dans le résumé p. 2 et `#Tle-12-point`, Q6, préciser « a≠0 » pour Ceᵃˣ−b/a, le cas a=0 donnant y′=b, donc y=bx+C. Le théorème du cours a déjà cette hypothèse.

### Contrôle des réponses

- Activité : d(t)=1,5t²+C, condition d(0)=10 donnant C=10 ; e^(0,5t) et 200e^(0,5t) conviennent, e^(0,5t)+200 non, solution 1000e^(0,5t). Tracé non conforme signalé ci-dessus.
- Cours : théorème d'unicité à constante près, tableau de primitives, preuve par dérivée nulle, 2x³−2x²+x+4, ½e^(x²), solution générale Ceᵃˣ et preuve via e^(−ax)f, −b/a et 2e^(−2x)+3 : corrects.
- Fiche 1 : ex. 1 F′=ln(x), G′=xe^(−x) ; ex. 2 x⁴/4−3x²+2x+C,−1/x+C,3ln(x)+C,2sin(x)+cos(x)+C ; ex. 3 2x²−3x−1,eˣ+x²−2 ; ex. 4 (x³+1)⁵/5,ln(x²+5),e^(4x)/4,−cos(3x)/3,√(x²+1),(ln x)²/2 ; ex. 5 a=2,b=3, primitive 2x+3ln(x−1) ; ex. 6 h′=−10t+12,h=−5t²+12t+1,5, max 8,7 m à t=1,2 s ; ex. 7 F croît [0;1] et [3;4], décroît [1;3], concave [0;2], convexe [2;4] ; ex. 8 a=2,b=−3,c=2, F=(2x²−3x+2)eˣ.
- Fiche 2 : ex. 1 oui et oui ; ex. 2 Ce^(−4x),Ce^(0,5x),Ce^(5x)−2,Ce^(−3x)+2 ; ex. 3 8e^(0,5x),2−e^(−2x),2e^(3x−3) ; ex. 4 60e^(−0,1t)+20, limite 20 °C, t=10ln3≈10,99 min ; ex. 5 10000e^(−0,05t), ln2/0,05≈13,86 jours ; ex. 6 1,5 puis 2,25, (1+1/1000)^1000≈2,716924 (e≈2,718282) ; ex. 7 f₀=−2x−1, solutions Ce^(2x)−2x−1, C=2 ; ex. 8 g′=−g+1, g=1+4e^(−t), f=1/(1+4e^(−t)), limite 1 millier.
- Applications : F′=(x+1)eˣ ; x³+2x²−5x+C ; (x²+1)⁴/4 ; eˣ+2 ; Ce^(3x),C=7 ; Ce^(−x)+4.
- Autoévaluation et Je fais le point : oui ; 3x²+eˣ+C ; c=1 ; e^(5x)/5 ; Ce^(−3x) ; Ce^(2x)+4 ; C=−3.
- L'essentiel : oui ; x³/3−4ln(x)+C ; c=5 ; (x²+1)⁴/8 ; Ce^(2,5x) ; Ce^(−4x)+3 ; C=8, f=8e^(2x)−1.
- Visuel : graphique de l'activité erroné, voir TLE12-01 ; courbe f=x²−4x+3 de la fiche 1 correcte (zéros 1 et 3, minimum −1 en 2), illustration de familles de solutions convergeant vers 3 cohérente en allure, formules et radicandes lisibles.

## Terminale spécialité — chapitre 13 : Représentations paramétriques et équations de plans

### Erreurs certaines

**TLE13-01 — La démonstration de la formule de distance au plan invoque une droite qui n'existe pas si M appartient au plan.** `fiche2.pdf`, p. 1, ex. 8 : « H est le projeté orthogonal de M(xM ; yM ; zM) sur P. » Aucune condition M∉P. `corriges.pdf`, p. 9, ex. 8a : « La droite (HM) est orthogonale à P. » Si M∈P, H=M, et la droite (HM) n'est pas définie. La formule demandée reste vraie : le numérateur est alors nul, la distance vaut 0. Traiter explicitement ce cas, puis supposer M∉P pour la démonstration actuelle, ou commencer directement par « Le vecteur HM est colinéaire au vecteur normal n (y compris lorsque HM est le vecteur nul), donc HM=kn. » Adapter le rappel général de `#Tle-13-point`, Q6, « La droite (MH) passe par M et a pour vecteur directeur un vecteur normal au plan », en « Le projeté H est l'intersection du plan avec la droite passant par M et dirigée par un vecteur normal au plan. » Même si M∈P, cette droite est définie et H=M. Les exemples numériques et la formule finale sont corrects.

### Suggestions

**TLE13-02 — Donner au cours les trois cas d'intersection d'une droite et d'un plan.** `cours.pdf`, p. 2, « Je retiens », et `#Tle-13-point`, Q5 : « Pour une intersection, on remplace x, y et z dans l'équation du plan, et on cherche t. » Le seul exemple du cours aboutit à un point ; or la fiche 2 ex. 2 et L'essentiel traitent aussi d'une droite incluse ou strictement parallèle. Ajouter « Après substitution, on obtient αt+β=0. Si α≠0, l'intersection est un point ; si α=0 et β=0, la droite est incluse dans le plan ; si α=0 et β≠0, l'intersection est vide, la droite est strictement parallèle au plan. » Renvoi à l'exercice 2 pour les trois cas. Les positions relatives sont correctes.

**TLE13-03 — Le paramètre d'une droite d'intersection doit être une coordonnée libre.** `#Tle-13-point`, Q7, petit rappel : « On choisit une coordonnée comme paramètre, puis on exprime les deux autres. » Ce n'est pas une coordonnée quelconque : pour x=0 et y=0, la droite d'intersection est l'axe des z ; choisir x=t pour t∈ℝ ne fonctionne pas. Écrire « On vérifie que les plans sont sécants. On choisit une coordonnée libre comme paramètre, puis on exprime les deux autres en fonction d'elle. » Dans cet exemple précis, z est bien libre, et la réponse est correcte.

### Contrôle des réponses

- Activité : (3;1;4),(5;0;5),(21;−8;13), (1+2t;2−t;3+t), B atteint à t=4, C non ; milieux (2;2;0),(2;0;1), relation x+y+2z=4.
- Cours : (1+2t;−2+t;3−t), B atteint à t=2 ; démonstration du plan via produit scalaire dans un repère orthonormé ; plan 2x−y+3z+3=0 ; intersection (5;0;1) ; projeté H(2;−1;2) pour t=−1.
- Fiche 1 : ex. 1 (1+2t;−3t;4+t) et (2+2t;1;−1+4t) ; ex. 2 vecteur (−2;1;3), point (4;1;0), E oui/F non ; ex. 3 sécantes (2;1;5) pour t=s=1, strictement parallèles, non coplanaires ; ex. 4 x+3y−2z+3=0,2x−y+5z=0,x+2y−z−5=0 ; ex. 5 produit scalaire nul avec AB et AC non colinéaires, plan 6x+3y+2z−6=0, D oui ; ex. 6 P,Q strictement parallèles ; P,R perpendiculaires (produit 3−2−1=0) ; ex. 7 (6;3;10), t=3 et s=5 (pas de collision) ; ex. 8 b=2a,c=3a, n=(1;2;3), x+2y+3z−7=0, D oui.
- Fiche 2 : ex. 1 (3;0;6),t=2 ; ex. 2 équations résiduelles 2=0,0=0,t+3=0, parallèle stricte/incluse/sécante en (−6;1;−3) ; ex. 3 (3−t;−1+2t;t) ; ex. 4 H(3;0;1), MH=6 ; ex. 5 H(3;4;1), MH=√3 ; ex. 6 x+y+z−1=0, CF strictement parallèle (résidu 1), J(0,5;1;1), intersection (0,2;0,4;0,4) ; ex. 7 sphère (x−1)²+(y−2)²+z²=25, H(3;4;1), IH=3, cercle de rayon 4 ; ex. 8 formule |axM+byM+czM+d|/√(a²+b²+c²), exemple 1/5.
- Applications : (2+t;3t;−1−2t) ; point (3;0;1) et vecteur (−1;2;4) ; normal (3;−1;2), A oui ; 4x−y+z−1=0 ; (2;3;0) ; produit nul donc plans perpendiculaires.
- Autoévaluation et Je fais le point : (1+3t;2−t;2t) ; B oui,t=2 ; 2x+y−z−1=0 ; oui, produit 2−4+2=0 ; (2;1;4) ; H(2;2;2) ; (2−t;−1+t;t).
- L'essentiel : (4t;−2+3t;5−2t) ; B non ; 3x−y+4z−2=0 ; strictement parallèles (normaux proportionnels, constantes non) ; d incluse dans P ; H(1;0;1) ; (t;1+t;2−2t).
- Visuel : toile de tente cohérente avec l'implantation des trois points ; plan, vecteur normal et angle droit ; cube ABCDEFGH, triangle BDE, milieu J de [GH], traits cachés et position des sommets cohérents. Les repères orthonormés déjà précisés dans les fiches et les questions concernées sont conservés.

## Terminale spécialité — chapitre 14 : Calcul intégral

### Erreurs certaines

**TLE14-01 — La fonction Python “rectangles” calcule une somme algébrique, pas toujours une somme d'aires.** `fiche2.pdf`, p. 1, ex. 4c : « Complète la fonction, qui calcule la somme des aires des rectangles de gauche pour une fonction f sur [a ; b]. » `corriges.pdf`, p. 7, c : « Le rectangle numéro k a pour hauteur f(a+kh) et pour largeur h. », puis s=s+h*f(a+k*h). L'énoncé est général : pour f(x)=−1, a=0, b=1 et n=4, ce programme renvoie −1 ; une somme d'aires géométriques vaut 1. Deux corrections possibles : (1) conserver le vocabulaire d'aire et préciser « f continue et positive sur [a;b], a<b, n entier strictement positif » ; (2) préférer, pour une fonction continue quelconque, « calcule une somme de rectangles signée, approximation de l'intégrale » et préciser a<b, n≥1, les contributions étant négatives si f est négative. Ne pas mettre abs(f) dans le code si l'on souhaite approcher l'intégrale. L'application à f(x)=1/x sur [1;2] est correcte.

### Suggestions

**TLE14-02 — Compléter la démonstration du théorème fondamental dans le cas h<0.** `cours.pdf`, p. 1, tableau de preuve : « Pour h<0, on obtient l'encadrement dans l'autre sens. » Pour f croissante, il est instructif d'écrire l'encadrement exact lorsque h<0 : f(x+h) ≤ (F(x+h)−F(x))/h ≤ f(x). Les deux bornes tendent vers f(x) par continuité, donc la limite du taux d'accroissement vaut f(x) à gauche aussi. Même raisonnement unilatéral aux extrémités. Le cas h>0 dans le tableau et le résultat sont corrects.

**TLE14-03 — Préciser l'absence de primitive exprimable avec les fonctions usuelles.** `fiche1.pdf`, p. 1, ex. 6 : « On ne connaît pas de formule pour les primitives de x↦e⁻ˣ². » Ce n'est pas une absence de primitive, puisque le cours affirme qu'une fonction continue admet des primitives. Préférer « Une primitive de x↦e^(−x²) ne s'exprime pas à l'aide des fonctions usuelles étudiées au lycée. On cherche un encadrement de son intégrale. » Exemple possible : F(x)=∫₀ˣe^(−t²)dt est une primitive. L'encadrement est exact.

**TLE14-04 — Rendre l'encadrement numérique traçable aux valeurs exactes.** `corriges.pdf`, p. 7, fiche 2 ex. 4a-b : « ≈0,76 », « ≈0,63 » puis « 0,63<ln(2)<0,76 ». Le résultat est exact dans ce cas, mais un arrondi quelconque des deux sommes ne garantit pas un encadrement. Les sommes exactes sont 319/420≈0,759524 (gauche) et 533/840≈0,634524 (droite). Écrire 0,63<533/840<ln(2)<319/420<0,76, ou expliquer l'arrondi par défaut pour la borne inférieure et par excès pour la borne supérieure. Cela enseigne la bonne méthode de conservation des inégalités.

**TLE14-05 — Mieux identifier les unités sur les graphiques vitesse–temps.** `activite.pdf`, p. 1, « Voici une autre courbe de vitesse. Compte les carreaux pour encadrer la distance parcourue en 4 s. » Le graphique est gradué mais les axes n'indiquent pas les grandeurs ni leurs unités, alors que le corrigé dit « Un carreau représente une distance de 1 m. » Ajouter aux deux graphiques concernés (`activite.pdf` Q3 et `activite-corrige.pdf` Q1) « t (s) » sur l'axe horizontal et « v (m/s) » sur l'axe vertical. Justifier que 1 s × 1 m/s=1 m pour un carreau. Le comptage et les valeurs sont corrects.

### Contrôle des réponses

- Activité : 5×6=30 m, 3×6/2=9 m, comptage des carreaux (0,1,3,4) et (2,4,5,5) donnant [8;16] m ; A(1)=2,A(2)=6,A(3)=12,A(x)=x²+x,A′=2x+1. Graphique de vitesse cohérent avec le comptage.
- Cours : définition par aire pour f≥0 et a≤b ; formule F(b)−F(a), linéarité, Chasles, inversion des bornes, conservation de l'ordre, aire entre deux courbes, moyenne, IPP. Exemples 10,e−1,1. Démonstrations correctes (précision pour h<0 ci-dessus).
- Fiche 1 : ex. 1 8,2π ; ex. 2 14/3,1,2,1 ; ex. 3 15/4,½ln5,(1−e⁻³)/3 ; ex. 4 2,7,3,1/3 ; ex. 5 intersections 0 et 3, aire 4,5 unités d'aire=18 cm² ; ex. 6 1−e⁻¹≤I≤1 ; ex. 7 15+10/π≈18,18 °C ; ex. 8 I₀=ln2, Iₙ+Iₙ₊₁=1/(n+1), I₁=1−ln2, I₂=ln2−1/2, limite 0 par encadrement.
- Fiche 2 : ex. 1 e ; ex. 2 π/2−1,(e²+1)/4,1 ; ex. 3 e−2 ; ex. 4 sommes gauche 0,7595238095/droite 0,6345238095, 0,63<ln2<0,76 ; code s+h*f(a+kh) correct pour la somme signée ; ex. 5 trapèzes 3, milieux 2,5, exact 8/3, erreurs 1/3 et 1/6 ; ex. 6 carré [0;1]², points y≤x², probabilité/limite de fréquence 1/3 ; ex. 7 60(1−e⁻²)≈51,88 m, d(x)=60(1−e^(−0,5x)), limite 60 m dans ce modèle ; ex. 8 décomposition en différences 1/(2k−1)−1/(2k), somme géométrique de raison −x, Sₙ=ln2−I₂ₙ→ln2.
- Applications : 10,1,(e²−1)/2,3,1/6,π.
- Autoévaluation et Je fais le point : 9,2,5,4/3 unité d'aire,4,2,0,25 unité d'aire.
- L'essentiel : 12,22,9,4,5 unités d'aire,3,1, rectangles à gauche 1 (valeur exacte 8/3 ; sous-estimation).
- Visuel : zones d'aire, demi-disque décrit sans figure, courbes f=4x−x² et g=x, rectangles de gauche de f=1/x, région de Monte-Carlo et graduations conformes. Les rectangles au chapitre 14 sont tous dessinés pour une fonction positive ; le problème concerne la généralisation du programme, pas la figure.

## Bilan pour Claude

3 erreurs certaines : TLE12-01 (graphique gradué des primitives), TLE13-01 (cas du projeté égal au point dans la preuve de distance), TLE14-01 (aires versus somme algébrique des rectangles). 12 suggestions : 2 en ch. 11, 4 en ch. 12, 2 en ch. 13, 4 en ch. 14. Priorité à la figure incompatible avec la formule et aux deux formulations générales. Les résultats des exercices recalculés sont corrects. Aucun document obligatoire inaccessible ; aucune modification du site ni de ses sources.

FIN DU RAPPORT
