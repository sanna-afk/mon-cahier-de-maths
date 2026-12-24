# Lot 03

Date : 24/12/2026 — commit de `main` lu : `3b18d3e94f73cd0fa3951370c4199e8e713c08fc`.

## Fichiers réellement ouverts

Les 28 PDF ci-dessous ont été relus à partir de ce commit (texte extrait et pages rendues visuellement). Les huit rubriques du site public ont également été rouvertes après rechargement, avec ouverture des réponses, des rappels et de tous les indices disponibles. Aucun fichier manquant. `audits/SUIVI.md` a été consulté avant l'audit.

Nombre de pages par fichier :

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 4e/ch05/ | 3 | 1 | 1 | 4 | 2 | 1 | 1 | 13 |
| 3e/ch11/ | 2 | 1 | 1 | 6 | 2 | 1 | 1 | 14 |
| 1re/ch16/ | 2 | 1 | 1 | 8 | 2 | 1 | 1 | 16 |
| Tle/ch10/ | 2 | 1 | 1 | 10 | 2 | 1 | 1 | 18 |
| **Total** | | | | | | | | **61** |

Rubriques ouvertes (base : https://sanna-afk.github.io/mon-cahier-de-maths/) :

- `#4e-05-essentiel` et `#4e-05-point` : 5 exemples, 6 réponses, 6 rappels, 11 indices.
- `#3e-11-essentiel` et `#3e-11-point` : 4 exemples, 4 réponses, 4 rappels ; aucun bouton d'indice affiché.
- `#1re-16-essentiel` et `#1re-16-point` : 7 exemples, 7 réponses, 7 rappels ; aucun bouton d'indice affiché.
- `#Tle-10-essentiel` et `#Tle-10-point` : 7 exemples, 7 réponses, 7 rappels ; aucun bouton d'indice affiché.

## 4e — chapitre 5 : Translations et parallélogrammes

### Erreurs certaines

**4E05-01 — Hypothèse omise dans le résumé et une application.**
- `cours.pdf`, p. 3, Je retiens n° 2 : « Image de M : ABM'M est un parallélogramme. »
- Même page, application 4 : « La translation qui transforme K en L transforme aussi P en Q. Quelle est la nature de KLQP ? »
- Problème : sans non-alignement, il n'y a pas nécessairement de parallélogramme. Exemple sur une droite graduée : K = 0, L = 1, P = 2, Q = 3. Cela contredit explicitement la p. 2 : « Si M est sur la droite (AB), il n'y a pas de parallélogramme ». La propriété p. 1 et les questions en ligne, en revanche, énoncent correctement l'hypothèse.
- Correction : résumé « Si M n'appartient pas à (AB), ABM'M est un parallélogramme. Sinon, M' s'obtient en reportant AB sur (AB) dans le sens de A vers B. » Application 4 : ajouter « K, L et P ne sont pas alignés. »

**4E05-02 — La construction du triangle translaté n'est pas valide pour toutes les positions autorisées de K.**
- `fiche1.pdf`, p. 1, ex. 5 : « Trace un triangle ABC (AB = 4 cm, BC = 5 cm, AC = 3 cm) et un point K tel que AK = 6 cm. »
- `corriges.pdf`, p. 2, ex. 5 : « Image de B : je construis au compas le point B' tel que AKB'B soit un parallélogramme. » et « Image de C : je construis de la même façon le point C' tel que AKC'C soit un parallélogramme. »
- Problème : l'élève peut choisir K sur (AB) ou (AC). L'une des constructions fondées sur un parallélogramme devient alors dégénérée. L'image existe néanmoins.
- Correction : dans la fiche, imposer K hors des droites (AB) et (AC), ou compléter le corrigé par le cas de l'alignement, expliqué dans le cours p. 2. La figure particulière du corrigé est correcte.

**4E05-03 — Contradiction dans l'activité d'introduction.**
- `activite.pdf`, p. 1, questions 4–5 : « Choisis deux sommets du L, nomme-les A et B, et leurs images A' et B'. » puis « Quelle est la nature du quadrilatère ABB'A' ? »
- `activite-corrige.pdf`, p. 1, À retenir : « Si cette translation transforme A en A' et B en B', alors ABB'A' est un parallélogramme. Il peut être aplati. »
- Problème : cette généralisation est contraire à la définition retenue dans le cours (p. 1–2). La configuration dessinée donne bien un parallélogramme ; l'activité introductive doit cependant formuler la même propriété que le cours.
- Correction : « Si A, B et A' ne sont pas alignés, alors ABB'A' est un parallélogramme. Sinon, les quatre points sont alignés. » Dans la consigne, choisir deux sommets dont la droite n'est pas parallèle à (RS), ou imposer les deux sommets du bas comme dans le corrigé. Ne pas modifier le résultat du dessin.

### Suggestions

**4E05-04 — Précision sur les segments et le sens.**
- En ligne, L'essentiel, 3e exemple : « [HG] a la même direction, le même sens (de H vers G) et la même longueur que [EF]. » Je fais le point, Q1, indice 1 : « [AB] et [MM'] ont même longueur, même direction et même sens. »
- `activite-corrige.pdf`, p. 1, Q5 : « [AA'] et [BB'] sont parallèles et de même longueur, et ils vont dans le même sens. »
- Un segment est non orienté. Au niveau 4e, garder le vocabulaire direction/sens/longueur sans anticiper les vecteurs : « Les déplacements de H vers G et de E vers F ont même direction, même sens et même longueur. » Même correction pour les deux autres phrases. Ce n'est pas une erreur de résultat.

### Contrôle des réponses

- Cours : déplacement de 9 carreaux à droite et 3 vers le haut (quadrillage vérifié) ; exemple 5 : 70° et 110° ; application 2 : 3 cm ; application 3 : E et G = 55°, H = 125° ; application 4 : parallélogramme sous hypothèse.
- Fiche 1 : direction (RS), sens R vers S, longueur RS ; quadrillage 9/3 ; ABM'M ; CDFE ; image KB'C' avec KB' = 4, KC' = 3, B'C' = 5 cm. La construction au compas est correcte hors alignement.
- Fiche 2 : ex. 1 V/F/V/F ; ex. 2 R'S' = 7 cm et angle de 48° ; ex. 3 24 cm² ; ex. 4 ABC = 105°, BCD = 75°, CDA = 105° ; ex. 5 IO = 5 cm, OL = 3,5 cm ; ex. 6 de 2 à 3 une translation, de 1 à 4 trois fois ce déplacement.
- Activité : flèche et L translaté contrôlés ; A et B du bas donnent bien le parallélogramme représenté.
- Autoévaluation PDF et en ligne : direction/sens/longueur ; ABM'M et ABB'A' (hypothèses présentes) ; 5 cm ; 100°. En ligne, 6 questions, y compris les deux formulations de la direction/sens/longueur. Indices et rappels concordants.
- L'essentiel : direction/sens/longueur ; RSK'K ; G ; 35° ; 115° et 65°. Renvois cohérents.

## 3e — chapitre 11 : Trigonométrie

### Erreurs certaines

**3E11-01 — Quotients annoncés comme calculés à partir de mesures arrondies.**
- `activite-corrige.pdf`, p. 1, Je calcule Q1–2 : « Je divise les longueurs. Avec des mesures à la règle, tes quotients peuvent être un peu différents. » Puis « Dans chaque ligne, les trois quotients sont égaux. »
- Le tableau des longueurs donne AC = 2,9 cm pour BC = 5 cm, et AC = 4,6 cm pour BC = 8 cm. Le tableau des quotients donne 0,57 dans les deux colonnes. Pourtant 2,9/5 = 0,58 et 4,6/8 = 0,575, soit 0,58 au centième. De même 6,6/8 = 0,825, soit 0,83 au centième. C'est l'écart entre longueurs mesurées/arrondies et valeurs théoriques, non une erreur des fonctions trigonométriques.
- Correction : soit indiquer « Je calcule les quotients théoriques avant d'arrondir les longueurs : cos 35° ≈ 0,82, sin 35° ≈ 0,57, tan 35° ≈ 0,70 », soit donner les quotients des valeurs affichées (AB/BC : 0,82 ; 0,83 ; 0,82. AC/BC : 0,58 ; 0,58 ; 0,57. AC/AB : 0,71 ; 0,70 ; 0,70) et dire qu'ils sont *proches* à cause des mesures. Les quotients exacts sont égaux car les triangles sont semblables.

### Suggestions

**3E11-02 — Expliciter le modèle de l'immeuble.**
- `fiche1.pdf`, p. 1, ex. 6 : « Depuis un point du sol situé à 30 m du pied d'un immeuble, on voit le haut de l'immeuble sous un angle de 42° avec l'horizontale. »
- Le corrigé p. 3 écrit « Le sol est horizontal, donc le triangle OPH est rectangle en P. » Cette hypothèse est implicite dans la situation, mais déterminante pour la réponse. Ajouter « Le sol est horizontal, l'immeuble est vertical et l'observation se fait au niveau du sol. » Le résultat 27 m est correct avec ce modèle.

### Contrôle des réponses

- Cours : 8 cos 40° ≈ 6,1 cm ; 10 sin 35° ≈ 5,7 cm ; 6 tan 50° ≈ 7,2 cm ; 5/cos 60° = 10 cm ; 6 sin 70° ≈ 5,6 m ; arccos(4/7) ≈ 55° ; arctan(3/4) ≈ 37° ; angle complémentaire ≈ 53°. Applications : 10,9 cm ; 5,9 cm ; 53° ; 5°.
- Fiche 1 : ex. 1 [BC] hypoténuse, [AB]/[AC] adjacents à B/C, [AC]/[AB] opposés ; ex. 2 cos/sin/tan : AB/BC, AC/BC, AC/AB et EF/EG, FG/EG, FG/EF ; ex. 3 : 7,4 ; 5,6 ; 9,4 cm ; ex. 4 : 6,2 et 8,3 cm ; ex. 5 : 7,7 m ; ex. 6 : 27 m sous hypothèse du sol horizontal.
- Fiche 2 : ex. 1 51°, 37°, 60° ; ex. 2 39° ; ex. 3 5° ; ex. 4 cos, tan, sin puis Arcsin pour l’angle, et sin ; ex. 5 28,9 et 57,7 m ; ex. 6 4°.
- Activité : quotients théoriques pour 35° : 0,82, 0,57, 0,70 ; pour 60° : 0,5, 0,87, 1,73. Voir 3E11-01 pour la cohérence avec les longueurs affichées.
- Autoévaluation PDF et en ligne : tan B = AC/AB ; AC = 5 cm ; B = 60° ; tangente puis Arctan. Rappels corrects.
- L'essentiel : EF/FG ; EF = 7 cm ; arctan(5/8) ≈ 32° ; sinus. Renvois cohérents ; figures de triangles et codages contrôlés.

## 1re spécialité — chapitre 16 : Simulation et échantillons

### Erreurs certaines

**1RE16-01 — Confusion entre la probabilité de dépasser le seuil et celle d'un écart aussi grand que l'écart observé.**
- `corriges.pdf`, p. 6, fiche 2, ex. 5 c) : « Avec un dé équilibré, un tel écart est rare : il arrive pour environ 5 % des échantillons. »
- Résultat vérifié : m = 88/400 = 0,22, μ = 1/6, σ = √5/6 ≈ 0,373. Écart observé ≈ 0,05333 ; seuil 2σ/√400 ≈ 0,03727. Les 5 % approximatifs correspondent au dépassement du *seuil*, pas au dépassement de l'écart observé. Sous indépendance des lancers et dé équilibré, le calcul binomial exact de P(X ≤ 45 ou X ≥ 88), X nombre de 6, donne ≈ 0,00491, soit 0,49 %. Cette vérification n'est pas à imposer à l'élève.
- Correction au niveau 1re : « Si le dé est équilibré, l'écart dépasse 2σ/√n pour environ 5 % des échantillons de grande taille. Ici il dépasse ce seuil : le dé est suspect, mais cela ne prouve pas qu'il est truqué. On peut recommencer avec d'autres lancers. » Les calculs de a) et b) sont justes.

### Suggestions

**1RE16-02 — Maintenir les conditions du constat de 95 %.**
- `cours.pdf`, p. 2, Je retiens n° 3 : « Pour environ 95 % des échantillons, |m − μ| ≤ 2σ/√n. » En ligne, Je fais le point, Q7, rappel : « L'écart entre la moyenne et l'espérance est inférieur ou égal à 2σ/√n pour environ 95 % des échantillons. »
- Le cours p. 1 et la question Q7 précisent déjà une taille assez grande. Conserver cette condition dans le résumé et le rappel autonome, en ajoutant « lorsque n est assez grand et σ > 0, pour des répétitions indépendantes ». Si σ = 0, la proportion est 100 %. Ne pas présenter 95 % comme une garantie exacte.

**1RE16-03 — Préciser le sens d'un tirage au hasard en Monte-Carlo.**
- `cours.pdf`, p. 2, méthode de Monte-Carlo : « On choisit au hasard des points dans le carré de côté 1. » En ligne, Je fais le point, Q4, rappel : « La fréquence des points situés dans la figure est proche de l'aire de la figure, si l'aire du carré est 1. »
- Pour identifier probabilité et aire, les points doivent être uniformément répartis (tirages indépendants). Le code fourni avec deux appels à random() correspond au modèle attendu. Ajouter « uniformément et indépendamment » dans les énoncés et « pour un grand nombre de points » dans le rappel. Cela consolide la justification, sans changer les résultats.

### Contrôle des réponses

- Cours : loi de X (−2, 0, 5) conforme au découpage de [0 ; 1[ ; E(X) = 0 ; dé équilibré μ = 3,5, σ ≈ 1,71, seuil ≈ 0,342 ; algorithmes de moyenne et de Monte-Carlo corrects pour n positif. Applications : 1 à 10, chacun 0,1 ; fonction Bernoulli 0,35 ; m = 6, écart 0,5 ; seuil 0,5 ; 0,6 > 0,5 ; π ≈ 3,12.
- Fiche 1 : ex. 1 valeurs 1…6, 0/1, 2/4/6, 2…12 (dernières non équiprobables) ; ex. 2 Bernoulli 0,3 ; ex. 3 gains −1, 2, 5 de probabilités 4/6, 1/6, 1/6, E = 0,5 ; ex. 4 m = 0,8 et écart 0,3 ; ex. 5 moyenne par somme et division par n ; ex. 6 P(S = 7) = 6/36 = 1/6 ; ex. 7 fréquence 0,785, π ≈ 3,14 ; ex. 8 aire ≈ 0,3356 (valeur exacte 1/3).
- Fiche 2 : ex. 1 0,8 ; 0,4 ; 0,2 (division par 2) ; ex. 2 oui/non/oui ; ex. 3 seuil ≈ 0,34, 19/20 = 95 % ; ex. 4 μ = σ = 0,5, seuil 0,1, environ 950 échantillons ; ex. 5 voir 1RE16-01 ; ex. 6 n ≥ 1600 ; ex. 7 code de comptage correct ; ex. 8 8/33 ≈ 24 % ; ex. 9 M prend 0, 0,5 et 1 avec probabilités 1/4, 1/2, 1/4, E(M) = 0,5, V(M) = 0,125, σ(M) = 0,5/√2. Les radicaux sont bien présents dans le PDF rendu, y compris fiche 2 ex. 9 et corrigé.
- Activité : exemple 39/10 = 3,9 ; espérance du dé 3,5 ; fluctuation puis stabilisation tendancielle cohérentes.
- Autoévaluation PDF et en ligne : 0/3/6 ; 0,8 ; 2 ; 0,24 ; 0,4 ; oui (1,2 ≤ 1,5) ; environ 1900. L'essentiel : 11/12/13/14 ; 0,65 ; 5 ; 2,7 ; 0,15 ; non (0,5 > 0,3) ; environ 20. Renvois corrects.

## Terminale spécialité — chapitre 10 : Orthogonalité et distances dans l'espace

### Erreurs certaines

**TLE10-01 — Repère orthonormé non spécifié dans des exercices indépendants.**
- `autoeval.pdf`, p. 1, Q2, et Je fais le point en ligne, Q2 : « A(1 ; 1 ; 0) et B(5 ; 3 ; 4). Calcule AB. » Réponse : AB = 6.
- Même supports, Q4 : « Un plan est dirigé par » les deux vecteurs u(1 ; 1 ; 0) et v(0 ; 1 ; 2), puis « n […] est-il normal à ce plan ? » Le corrigé calcule les produits scalaires coordonnée par coordonnée.
- En ligne, L'essentiel, 4e exemple (« Un plan est dirigé par »), même omission pour le produit scalaire. `cours.pdf`, p. 2, applications 1, 4 et 6 omettent également cette hypothèse, alors que l'application 2 et Q1 de l'autoévaluation la donnent explicitement.
- Problème : les formules AB² = Δx² + Δy² + Δz² et u·v = xx' + yy' + zz' ne valent que dans un repère orthonormé. Exemple dans un repère orthogonal dont la première unité mesure 2 : pour Q2, AB = √(64 + 4 + 16) = √84 ≠ 6. Les calculs sont exacts dans le repère attendu mais l'hypothèse est nécessaire. Le rappel de Q2 l'omet aussi.
- Correction : ajouter à chaque bloc de questions indépendantes « Dans tous les exercices avec coordonnées, on se place dans un repère orthonormé de l'espace. » Ou préciser cette hypothèse dans chaque exercice concerné et « Dans un repère orthonormé » au début du rappel Q2. Les fiches 1 et 2 possèdent déjà cette mention.

### Suggestions

**TLE10-02 — Définition du projeté orthogonal valable également si M appartient au plan.**
- `cours.pdf`, p. 2, définition : « Le projeté orthogonal d'un point M sur un plan P est le point H de P tel que la droite (MH) est orthogonale à P. On définit de même le projeté orthogonal d'un point sur une droite. »
- Lorsque M appartient au plan, H = M et la droite (MH) n'est pas définie. La démonstration immédiatement suivante traite correctement le cas (« Si M est dans P, alors H = M et MH = 0. »). Intégrer directement à la définition « Si M ∈ P, H = M ; sinon H est le point d'intersection de P et de la droite passant par M et orthogonale à P. » Idem pour une droite.

**TLE10-03 — Distinguer plans parallèles distincts et confondus.**
- `corriges.pdf`, p. 3, fiche 1 ex. 7 : « Les vecteurs normaux sont colinéaires. Les plans P et R sont parallèles. » Même conclusion dans l'autoévaluation PDF p. 2 et en ligne Q5 : « Les plans sont parallèles. »
- Le terme est valide si le parallélisme inclut les plans confondus. Comme on ne donne que les vecteurs normaux (ni point ni équation), on ne peut pas savoir si les deux plans sont distincts. Ajouter « éventuellement confondus ; on ne peut pas trancher avec ces seules données ». Pas d'erreur de calcul.

**TLE10-04 — Repère de l'activité.**
- `activite.pdf`, p. 1, Des longueurs Q3 : « dans un repère formé par trois arêtes de longueur 1 ». Le cube de la situation a des arêtes de 3 m.
- Remplacer par « dans un repère orthonormé d'origine A et dont les trois axes sont dirigés suivant les arêtes [AB], [AD] et [AE], avec une unité égale à 1 m ». L'expression de la norme dans le corrigé reste correcte.

### Contrôle des réponses

- Cours : produit scalaire d'exemple = 0 ; polarisation correcte ; formules de la norme et du projeté contrôlées visuellement ; applications : −11 (non orthogonaux) ; AB = 7 ; produits 25 et 0 ; n normal (deux produits nuls) ; MN = 13 ; MA² = MB² = 51.
- Fiche 1 : ex. 1 0, 9, 9, −9 ; ex. 2 produit 8, normes √14 et √5, angle ≈ 17° ; ex. 3 produit 5,5 et norme √14 ; ex. 4 rectangle et isocèle en A, aire 4,5 ; ex. 5 (BH) et (AC) orthogonales non perpendiculaires, (BH) orthogonale à (ACF) ; ex. 6 vecteurs AB et AC non colinéaires et produits nuls avec n ; ex. 7 P/Q perpendiculaires, P/R parallèles ; ex. 8 somme des trois produits scalaires nulle après développement et orthogonalité de (AD) et (BC).
- Fiche 2 : ex. 1 H projeté et HM = 6 ; ex. 2 t = 4, H(5 ; 4 ; 2), HM = √3 ; ex. 3 AK = √3/3 ; ex. 4 x − y − z + 1 = 0, C appartient au plan ; ex. 5 SA = 6 et volume 9 ; ex. 6 √52 ≈ 7,2 m, 7 m, angle ≈ 56° ; ex. 7 A sur la sphère, B extérieur (√13 > 3), plan tangent en A ; ex. 8 s = t = 1/3, MN = √3/3.
- Activité : AC = 3√2, AG = 3√3, norme √(x²+y²+z²) ; (AE) perpendiculaire aux droites du sol passant par A, orthogonale non perpendiculaire à (BC) ; A est le point du sol le plus proche de E. Dessins de cubes et racines carrées vérifiés.
- Autoévaluation PDF et en ligne : 0, vecteurs orthogonaux ; 6 (repère orthonormé) ; orthogonales non perpendiculaires ; n normal ; plans parallèles ; HN = 4 ; M dans le plan médiateur de [AB]. Rappels corrects sous les précisions précédentes.
- L'essentiel : produit −1 (non orthogonaux) ; AB = 3 ; droites perpendiculaires ; n non normal (produit 4) ; plans sécants ; MN = 13 ; I appartient au plan médiateur et AB est un vecteur normal. Renvois cohérents.

## Bilan à transmettre à Claude

Priorités : compléter les hypothèses du chapitre de 4e et harmoniser activité/cours ; corriger le tableau de l'activité de trigonométrie de 3e ; corriger l'interprétation de la probabilité en 1re ; expliciter les repères orthonormés en terminale. Les autres résultats numériques contrôlés concordent. Les suggestions ne sont pas à confondre avec des erreurs certaines. Aucun changement de programme, de charte visuelle ni de structure des évaluations demandé.

FIN DU RAPPORT
