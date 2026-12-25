# Lot 26

Date : 25 décembre 2026  
Commit de `main` consulté : `3447222ed9db0f07af2c498975015f5a004a31e0`  
Périmètre : première spécialité, chapitres 1, 2, 3 et 4. CONSIGNES.md et SUIVI.md rouverts et lus avant de commencer.

## Fichiers réellement ouverts

Méthode 2 : téléchargement des fichiers PDF par leur URL raw GitHub au commit exact ci-dessus (la méthode 1 a aussi permis d'ouvrir le cours du ch. 1 ; l'ensemble du lot est lu au commit fixé). Extraction du texte page par page, rendu et inspection visuelle de toutes les pages. Chaque cellule correspond à un document réellement ouvert et indique son nombre de pages.

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `1re/ch01/` | 3 | 1 | 1 | 10 | 2 | 1 | 1 | 19 |
| `1re/ch02/` | 3 | 1 | 2 | 10 | 2 | 1 | 1 | 20 |
| `1re/ch03/` | 2 | 1 | 1 | 13 | 2 | 1 | 1 | 21 |
| `1re/ch04/` | 3 | 1 | 1 | 11 | 2 | 1 | 1 | 20 |
| Total | 11 | 4 | 5 | 44 | 8 | 4 | 4 | **80** |

**28 PDF, 80 pages.** Toutes les figures PDF ont été vues. En particulier : courbes et sommets de paraboles, nuages de points, motifs de carreaux, tableaux de variations et de signes, sécantes et tangentes, indices et radicaux. 

Les rubriques HTML du site publié ont été ouvertes et relues après actualisation ; elles ne sont pas paginées. Les réponses et leurs petits rappels ont été ouverts individuellement :

| Chapitre | L'essentiel, exemples | Je fais le point, réponses ouvertes |
|---|---|---|
| 1 | [1re-01-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-01-essentiel), 7 | [1re-01-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-01-point), 7/7 |
| 2 | [1re-02-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-02-essentiel), 9 | [1re-02-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-02-point), 9/9 |
| 3 | [1re-03-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-03-essentiel), 7 | [1re-03-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-03-point), 7/7 |
| 4 | [1re-04-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-04-essentiel), 7 | [1re-04-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-04-point), 7/7 |

30 réponses, 30 rappels et 30 exemples. Aucun bouton d'indice distinct sur ces pages. Les huit rubriques demandées ont donc été lues. Le site publié ne présente pas son SHA dans la page : les PDF sont ceux du SHA exact et les rubriques celles effectivement affichées au moment de la vérification. Pas de test exhaustif de tous les formats d'écran. Aucun fichier demandé n'a manqué.

## 1re — chapitre 1 : Second degré : formes et variations

### Erreurs certaines

Aucun résultat numérique ou tracé faux relevé.

### Suggestions

**1RE01-01 — La démonstration de la forme canonique n'explicite pas l'unicité annoncée.** `1re/ch01/cours.pdf`, p. 1, §2 : « Toute fonction polynôme du second degré s'écrit de façon unique […] C'est sa forme canonique. » Le tableau de démonstration établit l'existence et donne α et β, mais pas explicitement l'unicité. Ajouter : « En développant une forme canonique quelconque, le coefficient de x est −2aα. Comme a ≠ 0, l'identification impose α = −b/(2a), puis β = f(α). Ces deux nombres sont donc uniques. »

**1RE01-02 — Racine double : privilégier un vocabulaire sans ambiguïté.** `cours.pdf`, p. 2, §4 : « f a deux racines x1 et x2 (éventuellement égales) si et seulement si f(x) = a(x − x1)(x − x2). » La première phrase de l'encadré définit une racine comme une solution de l'équation. Dans ce sens une racine double est une seule solution réelle, et non deux : la formule est correcte quand les racines sont comptées avec leur multiplicité. Écrire « Si f a deux racines réelles distinctes x1 et x2, alors f(x)=a(x−x1)(x−x2). Lorsque f admet une racine double r, f(x)=a(x−r)². Réciproquement ces factorisations donnent les racines. » Le corrigé fiche 2, ex. 1b, utilise déjà « une seule racine » puis « racine double », ce qui est excellent. Harmoniser aussi le rappel des sommes et produits (valable en comptant deux fois la racine double).

**1RE01-03 — Domaine du problème d'optimisation.** `corriges.pdf`, p. 4, fiche 1 ex. 8 : « La longueur, en mètres, est donc 60 − 2x. » puis « A est une fonction polynôme du second degré […] ». Préciser 0 < x < 30 pour un vrai terrain rectangulaire (ou [0;30] pour le modèle étendu comprenant les cas d'aire nulle), puis 15 appartient à l'intervalle. Cela renforce le passage du modèle à la réponse concrète. Dans `activite-corrige.pdf`, p. 1, on introduit déjà correctement l'intervalle fermé du modèle ; conserver ce choix et indiquer seulement que les dimensions nulles sont les cas limites du modèle.

**1RE01-04 — Vocabulaire de raisonnement sur les racines.** `corriges.pdf`, p. 5, fiche 2 ex. 1 : « Je résous l'équation “fonction = 0”. » Il s'agit de l'équation f(x)=0, pas d'une égalité entre une fonction et un nombre. Préférer « Je résous l'équation f(x)=0 (ou g(x)=0, h(x)=0 selon le cas). » La propriété du produit nul est bien utilisée.

### Contrôle des réponses

- Activité : A(x)=x(20−2x)=−2x²+20x=−2(x−5)²+50. Pour x=0 à 10 : 0,18,32,42,48,50,48,42,32,18,0. A(4)=A(6), A(3)=A(7). Maximum 50 m² pour 5 m et 10 m. Le schéma du mur et des trois côtés est correct.
- Cours : f(x)=2(x−2)²−2=2(x−1)(x−3), sommet (2;−2), minimum −2. Exemple 2 : (x+3)²−8 ; exemple 5 : −2(x+1)(x−4). Les sens de variation et la démonstration sur [α;+∞[ sont corrects.
- Fiche 1 : ex. 1 : coefficients (3,−5,1), (1,2,−8), affine 2x+1, (−2,0,5) ; ex. 2 : (x+3)²−11, (x−2)²+3, 2(x+2)²−11 ; ex. 3 : 2(x−3)²−13 et −(x−5/2)²+21/4 ; ex. 4 : S(2;1) min et S(−1;5) max ; ex. 5 : −2(x−2)²+5, maximum 5 en 2, f(3)>f(4) ; ex. 6 : sommets (1;−2), (3;3), (−2;3), C1, C3, C2 conformes au tracé ; ex. 7 : 1,5 m, sommet 6,5 m à 1 s ; ex. 8 : 15 m × 30 m, 450 m² ; ex. 9 : 2(x−2)²−3=2x²−8x+5.
- Fiche 2 : ex. 1 : 3 et −1 ; −4 double ; 0 et 5 ; ex. 2 : x(x−7), (2x−5)(2x+5), (x−5)², −2(x−3)(x+3) ; ex. 3 : −2 et 5, 2(x+2)(x−5) ; ex. 4 : (x−1)(x−4), (x−1)(3x+5), (x+1)(x+2) ; ex. 5 : 4 et 5 ; rectangle 5 × 8 cm ; ex. 6 : 2(x+1)(x−3)=2x²−4x−6 ; ex. 7 : racines 1 et 5, f(0)=−5, −(x−1)(x−5), sommet (3;4) ; ex. 8 : x²−8x+7=(x−1)(x−7), f(0)=7, min −9, ensembles {1;7}, {0;8}, {4} ; ex. 9 : 6,4,28,3/2.
- Applications : 2x²+5x−3 ; (x−4)²−13 ; sommet (1;5) maximum ; racines 2 et −6, α=−2 ; (x−1)(x+5) ; 2(x−2)(x−4).
- Autoévaluation et Je fais le point : (−1,−2,3) ; 3(x−1)²−2 ; croissante puis décroissante autour de −3, maximum 7 ; 40 objets, 900 € ; (x−1)(x+7) ; 3x(x−5) ; 3 et 8.
- L'essentiel : (2,−12,13) ; −(x−4)²+6 ; minimum 1 en 5, décroissante puis croissante ; 2 s, 21 m ; 2(x+1)(x−4) ; −2(x+2)(x−3) ; −7 et 4. Renvois corrects.
- Visuel : les sommets, racines, courbures et flèches de variations correspondent aux données. Aucun axe, nombre ou signe mal placé constaté.

## 1re — chapitre 2 : Suites numériques

### Erreurs certaines

**1RE02-01 — Limite +∞ : ne pas confondre absence de majorant et divergence vers +∞.** `1re/ch02/cours.pdf`, p. 2, §5 : « D'autres suites dépassent n'importe quel nombre, comme n². On dit que leur limite est +∞. » Une suite non majorée ne tend pas nécessairement vers +∞. Contre-exemple : u_n=n si n est pair, u_n=0 sinon ; elle dépasse tout seuil mais revient indéfiniment à 0. Le critère demande qu'à partir d'un certain rang, tous les termes dépassent le seuil choisi. Correction : « Pour toute valeur choisie, certains termes peuvent la dépasser ; si, quel que soit ce seuil, tous les termes le dépassent à partir d'un certain rang, on dit que la limite de la suite est +∞. Par exemple n². » Le chapitre demande surtout de conjecturer, mais cette distinction est accessible avec un dessin ou les termes alternés.

**1RE02-02 — Syntaxe Python dans L'essentiel.** `#1re-02-essentiel`, quatrième exemple « Je lis un programme » : « On exécute : u = 10, puis “for i in range(4): u = u − 3”. » Le caractère − (U+2212), correct en mathématiques, ne peut pas servir d'opérateur de soustraction dans le code Python : le programme tel qu'écrit ne s'exécute pas. Utiliser le caractère ASCII `-` et idéalement une présentation en code :

```python
u = 10
for i in range(4):
    u = u - 3
```

La réponse −2 est correcte pour ce code.

### Suggestions

**1RE02-03 — Définition d'une suite et rang initial.** `cours.pdf`, p. 1, §1 : « Une suite numérique u est une fonction qui associe un réel à chaque entier naturel n. » La ligne suivante indique qu'une suite peut commencer au rang 1, et l'application 6 en est un exemple. Le corrigé d'activité dit correctement « à partir d'un certain rang ». Harmoniser : « Une suite numérique est une fonction qui associe un réel à chaque entier naturel n à partir d'un rang initial n₀. » Dans le §4, « pour tout entier naturel n » signifie alors tout rang où les deux termes sont définis. Méthode de la fonction : l'intervalle [0;+∞[ peut être remplacé par [n₀;+∞[ si la suite commence après 0.

**1RE02-04 — Récurrence à un ou plusieurs termes précédents.** `cours.pdf`, p. 1, §2 : « On donne le premier terme et une relation qui permet de calculer un terme à partir du précédent. » ; `#1re-02-point`, Q2 : « Avec une relation de récurrence, on calcule chaque terme à partir du précédent. » Ce sont de bonnes descriptions d'une récurrence d'ordre 1, mais la fiche 1 ex. 6 donne Fibonacci avec deux valeurs initiales et deux termes précédents. Ajouter simplement « le ou les premiers termes » et « du ou des termes précédents » dans la formulation générale.

**1RE02-05 — Modélisation de populations par des réels.** `activite.pdf`, p. 1, « On note tn le nombre de truites après n années. » et `fiche1.pdf`, p. 1, ex. 5, même phrase. La récurrence donne t4=1295,2, alors qu'un nombre réel de truites est entier. Même problème de modélisation dans `fiche2.pdf`, p. 1, ex. 7 : « On note pn la population après n années. » Le corrigé d'activité et celui du seuil arrondissent implicitement les valeurs affichées à l'unité, ce qui est bien. Ajouter que tn ou pn est une estimation donnée par un modèle (on n'arrondit qu'à l'affichage, pas à chaque étape). Les réponses actuelles restent valides.

**1RE02-06 — Éviter de présenter la méthode itérative comme la seule possible.** `activite-corrige.pdf`, p. 1, « Elle ne permet pas de calculer directement t50 : il faut d'abord calculer tous les termes précédents, avec une calculatrice ou un programme. » La relation de récurrence, prise telle quelle, conduit à un calcul itératif ; une formule explicite existe pourtant (ici 1500−500×0,8ⁿ, que l'on peut établir plus tard). Écrire « Pour calculer t50 à l'aide de cette relation seule, on calcule les termes de proche en proche (ou avec un programme). On cherchera plus tard, lorsque c'est possible, une formule explicite. »

### Contrôle des réponses

- Activité : les motifs contiennent 1,3,6,10,15 carreaux ; u_{n+1}=u_n+n+1. Truites : 1100,1180,1244 ; t_{n+1}=0,8t_n+300, termes arrondis t5=1336, t10=1446, t20=1494, t30=1499, conjecture 1500 et 1500 point fixe.
- Cours : explicite 0,−2,70 ; récurrence 5,7,11,19 ; liste (5,7,11,19) ; différence 2n+6>0 ; quotient 2/3<1, nuage correct ; factorielle 4!=24,5!=120, programmes et liste en compréhension corrects.
- Fiche 1 : ex. 1 : (−2,3,8,48), (1,2,5,101), (1,2,4,1024) ; ex. 2 : 4n+7, n²+n, 1/(n+3) ; ex. 3 : u0=5, u2=u5=0, négatif aux rangs représentés 3 et 4 (confirmation avec formule) ; ex. 4 : 3,7,15,31 ; 80,40,20,10 ; 1,1,3,7 ; ex. 5 : 1100,1180, 0,8t_n+300, point fixe 1500 ; ex. 6 : 1,1,2,3,5,8,13,21,34, puis 55,89,144 au rang 11 ; ex. 7 : [2,5,14,41], indice 2 =14 ; ex. 8 : 6,3,10,5,16,8,4,2,1, cycle 4,2,1 ; ex. 9 : n(n+1)/2, preuve de proche en proche, T100=5050.
- Fiche 2 : ex. 1 : différences 3,−2,2n+4 ; croissante, décroissante, croissante ; ex. 2 : −5, n² ; décroissante, croissante (pas strictement dès le rang 0) ; ex. 3 : croissante, décroissante, puis décroissante jusqu'à 3 et croissante à partir de 3 ; ex. 4 : quotients 2,1/4,2n/(n+1)≥1, C/D/C ; ex. 5 : (5;0,5;0,05;0,005), (3;2,1;2,01;2,001), (−9;0;9000;990000), limites conjecturées 0,2,+∞ ; ex. 6 : 0 ; 3 ; 4,5 ; 5,25 ; 5,625, croissante et limite conjecturée 6, constante si u0=6 ; ex. 7 : 1,03p_n, `while p <= S`, seuil 4 (p3≈21855, p4≈22510) ; ex. 8 : faux, faux, vrai ; ex. 9 : 2n−8, croissante dès 4, minimum −8 aux rangs 4 et 5 ; ex. 10 : 720,56,(n+1)(n+2) ; ex. 11 : [1,4,7,10,13], [4,10], [4,7,10,13] ; ex. 12 : 9!=362880 <10⁶, 10!=3628800>10⁶, seuil 10 ; ex. 13 : 5,14,41, liste correcte.
- Applications : −1,11,74 ; 7,16,43 ; 2n+9 ; différence 2n+2, croissante ; −4, décroissante ; 3 ; 2,1 ; 2,01, conjecture 2.
- Autoévaluation et Je fais le point : 10 et −6 ; 5,3,−1 ; 6n+5 ; 39 ; différence −4 décroissante ; quotient 3 croissante ; 3,9 et 3,99, conjecture 4 ; 90 ; [0,2,4,6,9].
- L'essentiel : 0 et 35 ; 2,11,38 ; n²−n−2 ; −2 (après correction de syntaxe) ; 2n+4 croissante ; 0,8 décroissante ; 2,1 et 2,001, conjecture 2 ; 21 ; 8,4,[11,14]. Renvois cohérents.
- Visuel : les motifs et les points sont correctement placés ; l'exposant de 2^n et l'indice n+1 de la fiche 2 ex. 13 sont bien rendus (vérification agrandie : n+1 entier en indice). Ne pas confondre avec l'extraction de texte qui peut faire perdre les indices.

## 1re — chapitre 3 : Équations et inéquations du second degré

### Erreurs certaines

**1RE03-01 — Le mémo sur le signe doit traiter explicitement les zéros.** `1re/ch03/cours.pdf`, p. 2, Je retiens n°3 : « L'expression est du signe de a, sauf entre les racines quand elles existent. » Le signe de a est non nul. Pour Δ=0, la seule racine n'est « entre » aucune paire de racines ; le mémo affirme donc à tort le signe de a en cette racine, où l'expression vaut 0 (ex. (x−1)² en 1). Pour Δ>0 les racines sont également nulles et doivent être distinguées des intervalles ouverts. Le théorème détaillé et les tableaux sont corrects. Remplacer le mémo par « L'expression s'annule aux racines réelles. Elle est du signe de a partout ailleurs, sauf strictement entre les deux racines distinctes si Δ>0. » Dans `#1re-03-point`, Q5, le petit rappel « L'expression est du signe de a à l'extérieur des racines et du signe contraire entre les racines. » gagnera à mentionner « les deux racines distinctes » et « vaut zéro aux racines ». Le calcul Q5 reste correct.

### Suggestions

**1RE03-02 — Précondition d'un algorithme du second degré.** `fiche1.pdf`, p. 1, ex. 8 : « elle renvoie la liste des solutions réelles de l'équation ax² + bx + c = 0. » `corriges.pdf`, p. 5, code `racines(a,b,c)` divisant par `2*a`. Le chapitre et le cours précisent a≠0, mais l'énoncé de cette fonction en lui-même ne le dit pas. Un appel racines(0,1,1) produit une division par zéro. Ajouter « avec a ≠ 0 » dans l'énoncé et éventuellement une docstring ; nul besoin de programmer le cas affine. Les deux appels demandés et le programme sur son domaine sont corrects.

**1RE03-03 — Préciser le domaine de factorisation.** `cours.pdf`, p. 1, §2 : « Si Δ < 0 : on ne peut pas factoriser en un produit de deux facteurs du premier degré. » et `corriges.pdf`, p. 4, fiche 1 ex. 6c : « On ne peut pas factoriser 3x² − x + 1 en un produit de facteurs du premier degré. » Le cours est évidemment dans ℝ et au niveau première cette phrase est comprise ainsi. Pour anticiper les complexes sans introduire leur théorie, ajouter « à coefficients réels ». La conclusion n'est pas fausse sur ℝ.

**1RE03-04 — Modélisation puis résolution : définir l'inconnue.** `autoeval.pdf`, p. 2, Q7, et `#1re-03-point` Q7 : le corrigé commence directement par « x(x + 3) = 70 ». Ajouter « Je note x la largeur du rectangle en cm, donc x>0 et la longueur vaut x+3. » Dans `#1re-03-essentiel`, exemple 7, même amélioration : « n(n + 1) = 132 » est correct, ajouter « n est le plus petit des deux entiers naturels consécutifs ». C'est particulièrement utile dans un corrigé destiné à apprendre la mise en équation.

**1RE03-05 — Quantités de production et bénéfice positif.** `fiche2.pdf`, p. 1, ex. 8 : « Une entreprise fabrique et vend x objets, avec 0 ≤ x ≤ 80. » et « Pour quelles quantités le bénéfice est-il positif ? » Le corrigé p. 10 dit « Le bénéfice est positif ou nul quand on fabrique et vend entre 10 et 70 objets. » Ce résultat est correct (positif au sens large selon la convention des réels), mais spécifier « x entier » et « positif ou nul » dans la question évite toute ambiguïté pratique : de 10 à 70 objets inclus. Si l'intention était un profit strictement positif, préciser strictement, auquel cas 11 à 69. Aucun changement de résultat si la question actuelle est explicitée.

### Contrôle des réponses

- Activité : {−2;8}, {−1−√5;−1+√5}, ∅ ; (x+2)²−4, solutions {−6;2} ; {−2−√3;−2+√3}, ∅ ; c<4 deux, c=4 une (−2), c>4 aucune.
- Cours : Δ=49, solutions −1/2 et 3 ; Δ=−3, ∅ ; Δ=0, 3/2 ; (2x+1)(x−3) ; inéquation −x²+2x+8≥0 : [−2;4].
- Fiche 1 : ex. 1 : Δ=12,−56,0, respectivement 2,0,1 solution ; ex. 2 : {2;3}, {−2;1/2}, {2}, ∅ ; ex. 3 : 1±√3, −2±√3 ; ex. 4 : {0;7}, {−1;7}, ∅, {1/3} ; ex. 5 : {−5;2}, {−1;2}, {−3;2} avec 0 exclu ; ex. 6 : (x+4)(2x−1), (x+5)(x−4), irréductible sur ℝ (Δ=−11) ; ex. 7 : Δ=529, racines −15 et 8, largeur 8 m, longueur 15 m ; ex. 8 : [], [−4.0,3.0], exact pour les paramètres demandés ; ex. 9 : Δ=m²−36, deux solutions pour |m|>6, une pour |m|=6, aucune pour |m|<6.
- Fiche 2 : ex. 1 : zéros −2 et 3, signes +−+ ; zéros 1 et 3, signes −+− ; positif strictement partout ; ex. 2 : {−1;3}, ]−1;3[, ]−∞;−1] ∪ [3;+∞[ (graphe correct) ; ex. 3 : ]2;5[, ]−∞;−1] ∪ [1/3;+∞[, {3}, ℝ ; ex. 4 : ]−∞;1[ ∪ ]2;+∞[, [−2;2,5] ; ex. 5 : (1;−1),(3;1), parabole strictement au-dessous sur ]1;3[ ; ex. 6 : racines 1 et 3, interdit 2, signes −+−+, [1;2[ ∪ [3;+∞[ ; ex. 7 : modèle d'arrêt, racines −140 et 80, v∈[0;80] km/h dans le modèle uniquement ; ex. 8 : −0,5x²+40x−350, racines 10 et 70, maximum 450 € en 40 ; ex. 9 : (x−1)(x+2)(x−3), racines −2,1,3, S=[−2;1] ∪ [3;+∞[.
- Applications : Δ=−11, ∅ ; {−4;1} ; {−1/2} ; (3x−1)(x−3) ; racines −2 et 3, signes −+− ; [−3;5].
- Autoévaluation et Je fais le point : Δ=−31, aucune ; {−1/3;2} ; {−5;1} ; (x+2)(x−5) ; 1<x<4 ; ]−∞;−3] ∪ [4;+∞[ ; 7 cm × 10 cm.
- L'essentiel : Δ=0, une ; {−2,5;1} ; {0;4} ; 2(x+3)(x−1/2) ; −4<x<2 ; ]−∞;1/2[ ∪ ]1;+∞[ ; 11 et 12.
- Visuel : les quatre schémas de signe sont corrects ; les racines et les points d'intersection des paraboles sont correctement tracés ; double barre à 2 dans le quotient. Les radicaux et barres de fraction dans les PDF sont bien présents (l'extraction texte omet parfois les symboles √). Vérification à l'écran du rappel en ligne Q2 : les deux numérateurs −b ± √Δ sont correctement au-dessus de 2a.

## 1re — chapitre 4 : Dérivation : nombre dérivé et tangente

### Erreurs certaines

**1RE04-01 — Une sécante ne tend pas toujours vers une droite limite.** `1re/ch04/cours.pdf`, p. 2, §3, première phrase : « Quand B se rapproche de A, la sécante (AB) se rapproche d'une droite limite. » Faux sans hypothèse : l'exemple 3 p. 1 de ce même cours (f(x)=|x| en 0) fournit deux directions limites différentes de part et d'autre. Restreindre la phrase : « Lorsque f est dérivable en a, quand B se rapproche de A, la sécante (AB) se rapproche de la tangente en A. » La définition immédiatement après est correcte. Ne pas affirmer l'inverse en général (le cadre de ce chapitre est celui de tangentes de pente finie).

**1RE04-02 — Distance et durée ne sont pas négatives.** `activite-corrige.pdf`, p. 1, « Vers la vitesse à l'instant 1 s », Q1 : « Entre les instants 1 et 1 + h, la distance parcourue est d(1 + h) − d(1). La durée est (1 + h) − 1 = h. » puis « Si h est négatif, l'instant 1 + h est avant l'instant 1, et le quotient donne encore la vitesse moyenne entre les deux instants. » Le quotient est correct pour h négatif dans le domaine physique, mais la durée et la distance parcourue ne sont pas alors h et d(1+h)−d(1) : ce sont leurs opposés. De plus l'énoncé `activite.pdf`, p. 1, Q1, « h est un nombre non nul », doit garantir 1+h≥0 puisque t est un temps écoulé depuis le lâcher. Pour ne pas compliquer la démonstration, écrire « h≠0 et 1+h≥0 » puis « Si h>0, la durée vaut h et la distance parcourue d(1+h)−d(1). Si −1≤h<0, la durée vaut −h et la distance parcourue d(1)−d(1+h). Dans les deux cas le quotient est (d(1+h)−d(1))/h. » Il tend bien vers 10 m/s. 

### Suggestions

**1RE04-03 — L'approximation affine est une approximation locale, sans précision garantie à h fixé.** `cours.pdf`, p. 2, §4 : « Près du point A, la courbe est très proche de sa tangente. Quand h est proche de 0 : f(a + h) ≈ f(a) + f′(a) × h. » La formule est correcte sous l'hypothèse de dérivabilité rappelée auparavant ; la proximité dépend de la fonction. Dans `autoeval.pdf`, p. 1, Q7, et `#1re-04-point`, Q7 : « f(10) = 25 et f′(10) = 3. Donne une valeur approchée de f(10,2). » Idem `#1re-04-essentiel`, exemple 7, et cours application 5. Préférer « Donne l'approximation affine de f(10,2) au voisinage de 10. » Dans les corrigés indiquer « approximation affine : 25,6 ; on ne dispose pas ici d'une borne de l'erreur ». Ainsi on n'insinue pas que la seule connaissance de f et f' en un point fixe une précision au dixième. Conserver les calculs.

**1RE04-04 — Employer “coefficient directeur” pour la droite représentative.** `corriges.pdf`, p. 1, fiche 1 ex. 1d : « C'est la pente de la fonction affine f. » Préférer « C'est le coefficient directeur de la droite représentative de f » ou « le coefficient directeur de f ». Une pente est attachée à la droite et le terme coefficient directeur est celui du cours de seconde. La valeur −2 est exacte.

**1RE04-05 — Domaine continu dans le problème discret du coût marginal.** `fiche2.pdf`, p. 1, ex. 7 : « Le coût de fabrication de x objets, en euros, est C(x) = 0,1x² + 5x + 200. » puis « Démontre que C′(50) = 15. » Le nombre d'objets est entier mais la dérivation est celle du modèle polynomial étendu à des réels. Préciser « On prolonge ce modèle aux réels x≥0 pour étudier le coût marginal. » Distinguer ainsi l'écart de coût exact (15,10 €) de son approximation par la dérivée (15). Très bon exercice à conserver.

### Contrôle des réponses

- Activité : d(1)=5, d(2)=20 ; vitesses moyennes 15,12,5,10,5 m/s ; taux 10+5h ; limite 10 m/s. Le modèle d(t)=5t² et ses résultats sont corrects sur le temps écoulé t≥0.
- Cours : f(x)=x²/2, taux entre 1 et 3 =2 ; f=x² en 3, taux 6+h, dérivée 6 ; |x| en 0 donne 1 à droite et −1 à gauche ; racine carrée en 0 : 1/√h sans limite réelle ; tangente à x² en 3 : y=6x−9 ; 3,01²≈9,06, exact 9,0601 ; exemple 6 f(1)=2 et f′(1)=2 ; simulation taux 6,1 ; 6,01 ; 6,001 ; 6,0001 à l'arrondi près.
- Fiche 1 : ex. 1 : 7,−4,1/5,−2 ; ex. 2 : f(1)=1, f(3)=3, f(5)=1, sécantes pente 1,−1,0 ; ex. 3 : 10+h, 6+h ; ex. 4 : 7,−2,4,3 ; ex. 5 : 6,−1 ; ex. 6 : −h/[2(2+h)], f′(2)=−1/4 ; ex. 7 : 15 m/s, 12 m/s=43,2 km/h dans le modèle ; ex. 8 : 7,3,31,3,0301,3,003001, taux 3+3h+h² et dérivée 3 ; ex. 9 : 1/(√(a+h)+√a), f′(a)=1/(2√a), f′(9)=1/6.
- Fiche 2 : ex. 1 : f(0)=1,f(2)=3,f(4)=1, dérivées 2,0,−2 (contrôlées sur le graphique) ; ex. 2 : y=3x+1, y=−x+3, y=x/2−6, y=7 ; ex. 3 : tangentes en (−2;0), (0;2), (3;−1) de pentes 2,0,−1, tracé possible cohérent ; ex. 4 : f(1)=2, f′(1)=−1, y=−x+3 ; ex. 5 : différence (x−2)²≥0, égalité seulement en 2 ; ex. 6 : 2,025 et 1,99 ; calculatrice 2,0248 et 1,9900 (arrondis à 0,0001) ; ex. 7 : 700 et 715,1, écart 15,10 €, dérivée 15, écart 0,10 € ; ex. 8 : f′(a)=2a, a=−2,5 et f(a)=6,25 ; ex. 9 : y=2ax−a², a=−1 ou 3, y=−2x−1 ou y=6x−9, vérification en A(1;−3).
- Applications : 5 ; taux 6+3h et dérivée 6 ; y=−3x+11 ; g(4)=1,g′(4)=3 ; approximation affine 2,05 ; taux 6+h, vitesse 6 m/s.
- Autoévaluation et Je fais le point : 6 ; taux 8+h, f′(4)=8 ; 6 m/s ; f(1)=5,f′(1)=−2 ; y=2x+6 ; (x−1)²≥0, courbe au-dessus de la tangente ; approximation affine 25,6.
- L'essentiel : −2 ; 5 ; 13 m/s ; f(−2)=3,f′(−2)=0,5 ; y=−4x+11 ; courbe sous la tangente (différence −(x−2)²) ; approximation affine 11,8. Renvois pertinents.
- Visuel : axes, points et tracés cohérents (pentes 2 pour la sécante de l'ex. 1 du cours, 1 pour la tangente au point A du dessin d'introduction p. 2, 2 dans l'ex. 6 ; en fiche 2, tangentes de pentes 2,0,−2). Les racines, indices, primes et barres de fraction sont lisibles sur les PDF. Aucun défaut de figure certain.

## Synthèse pour Claude

**5 erreurs certaines et 15 suggestions.** Priorités :
- corriger la caractérisation de la limite infinie (1RE02-01) ;
- rétablir un caractère de soustraction valide en Python dans l'exemple en ligne (1RE02-02) ;
- inclure les zéros dans le mémo de signe (1RE03-01) ;
- ne présenter la convergence des sécantes vers la tangente que sous la condition de dérivabilité (1RE04-01) ;
- corriger la distance et la durée pour h négatif dans l'activité et son corrigé (1RE04-02).

Les calculs attendus et les figures examinées sont justes ; les remarques portent principalement sur la portée des propriétés, les conditions, la syntaxe et la précision du vocabulaire. Appliquer les corrections correspondantes aux supports PDF et, lorsqu'elles s'y retrouvent, aux rubriques interactives ; ne pas retoucher les choix de mise en page de l'autrice au titre des espaces blancs. Ce rapport n'apporte aucune modification au site.

FIN DU RAPPORT
