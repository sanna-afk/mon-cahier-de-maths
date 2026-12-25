# Lot 29

Date : 25 décembre 2026  
Commit de `main` consulté : `eb0be505cc58d4c7052a68a648c9529df9f550c6`  
Périmètre : première spécialité, chapitres 13, 14 et 15 ; première sans spécialité, chapitre 1. CONSIGNES.md et SUIVI.md rouverts et lus avant de commencer.

## Fichiers réellement ouverts

Méthode 2 : téléchargement des fichiers PDF par GitHub raw au SHA exact, ouverture des PDF, extraction du texte page par page, rendu et contrôle visuel des pages. Chaque cellule correspond à un document réellement ouvert.

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `1re/ch13/` | 2 | 1 | 1 | 8 | 2 | 1 | 1 | 16 |
| `1re/ch14/` | 2 | 1 | 1 | 8 | 2 | 1 | 1 | 16 |
| `1re/ch15/` | 2 | 1 | 1 | 9 | 2 | 1 | 1 | 17 |
| `1reES/ch01/` | 2 | 1 | 1 | 8 | 2 | 1 | 1 | 16 |
| Total | 8 | 4 | 4 | 33 | 8 | 4 | 4 | **65** |

**28 PDF, 65 pages**, toutes rendues et regardées. Les radicaux, vecteurs, angles et graphes ont été contrôlés dans les rendus, notamment quand le texte extrait omettait des signes mathématiques.

Rubriques HTML du site publié, lues après actualisation (non paginées) :

| Chapitre | L'essentiel : exemples lus | Je fais le point : réponses ouvertes |
|---|---|---|
| 1re 13 | [1re-13-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-13-essentiel), 7 | [1re-13-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-13-point), 7/7 |
| 1re 14 | [1re-14-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-14-essentiel), 7 | [1re-14-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-14-point), 7/7 |
| 1re 15 | [1re-15-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-15-essentiel), 7 | [1re-15-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-15-point), 7/7 |
| 1reES 1 | [1reES-01-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1reES-01-essentiel), 7 | [1reES-01-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1reES-01-point), 7/7 |

28 exemples, 28 réponses et leurs 28 rappels lus ; aucun bouton d'indice distinct observé. Aucun document obligatoire manquant. Les PDF sont ceux du SHA exact ; le site publié n'affiche pas son SHA. Contrôle du contenu HTML dans le navigateur, pas de test exhaustif du rendu à toutes les tailles d'écran.

## 1re — chapitre 13 : Fonction exponentielle

### Erreurs certaines

Aucune erreur certaine de calcul ou de propriété constatée dans les fichiers et pages ouverts.

### Suggestions

**1RE13-01 — Dérivée de la fonction composée : expliciter le résultat utilisé.** `cours.pdf`, p. 1, démonstration de exp(x)exp(−x)=1 : « La dérivée de exp(−x) est −exp(−x). » Cette formule est exacte, mais la règle de dérivation de exp(ax+b) est introduite formellement au chapitre 15. Pour rendre le raisonnement autonome, on peut la démontrer ici à partir du taux de variation : avec k=−h, [exp(−x−h)−exp(−x)]/h=−[exp(−x+k)−exp(−x)]/k, d'où la limite −exp(−x). Ou indiquer que la règle de dérivation par composition avec x↦−x est admise ici. La démonstration actuelle est juste si la règle est connue.

**1RE13-02 — La méthode d'Euler fournit une approximation et non la pente exacte aux points construits.** `activite-corrige.pdf`, p. 1, Q3 : « À chaque étape, la pente est égale à l'ordonnée du point de départ. » ; `#1re-13-point`, Q7, rappel : « Ici, la pente est égale à l'ordonnée du point. » Préciser qu'il s'agit de la pente choisie pour le segment approché d'Euler, égale à l'ordonnée approchée yₙ. Après le premier pas, le point de départ n'est généralement pas sur la courbe exacte de exp, donc cette pente n'est pas nécessairement celle de la tangente à la courbe au même x. Le cours p. 2 distingue bien la valeur approchée ; les récurrences sont correctes.

**1RE13-03 — Nommer la base commune dans les règles sur les exposants.** `#1re-13-point`, Q1, petit rappel : « Pour multiplier, on ajoute les exposants. Pour diviser, on les soustrait. » Préciser « pour multiplier deux exponentielles de base e » et « pour diviser l'une par l'autre ». La règle ne se généralise pas à des puissances de bases différentes, ni à une somme. Le cours indique les formules symboliques exactes.

### Contrôle des réponses

- Activité : pente 1 à 0, ordonnées approchées 1 ; 1,5 ; 2,25 ; 3,375 ; 5,0625 ; raison 1,5 pour h=0,5, raison 1,1 pour h=0,1, (1,1)¹⁰≈2,594 contre 2,25.
- Cours : exp(x)exp(−x)=1, règles algébriques et stricte positivité exactes ; e⁻¹=1/e ; e²ˣ+2+e⁻²ˣ ; x=4 ; x≥0 ; f′=xeˣ et min −1 à 0 ; raison eᵃ ; programme d'Euler (1,1)¹⁰.
- Fiche 1 : ex. 1 : e⁷,e³,e⁷,e⁻³ ; ex. 2 : e^(x+1),e^(2x+1),e^(−3x) ; ex. 3 : e²ˣ+2eˣ+1 ; e²ˣ−4 ; (x−3)eˣ ; (eˣ−1)(eˣ+1) ; ex. 4 : {5},{−4},{0},{2} ; ex. 5 : x≤5, x>−2, x>0 ; ex. 6 : {1;2} et ]−∞;−1]∪[1;+∞[ ; ex. 7 : multiplication du numérateur et dénominateur par eˣ donne bien (e²ˣ−1)/(e²ˣ+1) ; ex. 8 : X²−(1+e)X+e=0, racines 1,e, donc x=0,1 ; ex. 9 : c paire, s impaire, c²−s²=1 et s(2x)=2s(x)c(x).
- Fiche 2 : ex. 1 : 3eˣ−1,2x+eˣ,(x+1)eˣ,(1−x)/eˣ ; ex. 2 : eˣ−1, min 1 en 0 ; (x−1)eˣ, min −e en 1 ; ex. 3 : (x−1)eˣ/x², min e en 1 et eˣ≥ex pour x>0 (à droite, produit e×x) ; ex. 4 : eˣ≥x+1, égalité en 0, la courbe est au-dessus de la tangente ; ex. 5 : raisons e² et e^(−0,5), strictement C et D ; ex. 6 : (e¹¹−1)/(e−1)≈34844,7738 donc 34845 ; ex. 7 : 1,1 ; 1,21 ; 1,331 ; yₙ=1,1ⁿ, y₁₀≈2,594 ; ex. 8 : (1+1/n)ⁿ, résultats 2,705 et 2,717 ; ex. 9 : q′=0,q=1,g=exp, démonstration d'unicité correcte.
- Applications : e⁶,e^(3x+3),{2},]−∞;5[, (x+3)eˣ min −e⁻³ en −3, raison e³ et stricte croissance.
- Autoévaluation et Je fais le point : e³ ; e²ˣ−6eˣ+9 ; {3} ; ]−∞;4[ ; (x−4)eˣ puis D/C en 4 ; raison e⁴ ; 1,2 et 1,44.
- L'essentiel : e² ; −1−eˣ+2e⁻ˣ ; ±4 ; x≤2 ; (2x+8)eˣ puis D/C en −4 ; raison e⁻² ; 1,5 et 2,25. Renvois cohérents.
- Visuel : segment d'Euler de (0;1) à (0,5;1,5), courbes de exp et tangentes y=x+1, tableaux de variations et valeur interdite x=0 pour le quotient sont corrects.

## 1re — chapitre 14 : Géométrie repérée

### Erreurs certaines

Aucune erreur certaine de résultat constatée. Les vérifications du repère orthonormé dans les rubriques et dans l'autoévaluation correspondent aux corrections déjà recensées dans SUIVI.md ; ne pas les resignaler.

### Suggestions

**1RE14-01 — Démonstration de la distance d'un point à une droite, cas A sur d.** `corriges.pdf`, p. 4, fiche 1 ex. 8b : « (HA) est perpendiculaire à d, donc HA et n sont colinéaires. » Il s'agit d'une preuve pour A quelconque, et si A appartient à d, alors H=A, donc (HA) n'est pas une droite. Cette situation ne pose aucun problème pour la formule finale (les deux membres valent 0). Écrire « Si A∈d, AH=0 et ax_A+by_A+c=0, donc la formule est vraie. Sinon, (HA) est perpendiculaire à d, donc les vecteurs HA et n sont colinéaires. » Ou employer directement le vecteur HA, colinéaire à n même s'il est nul. Le résultat est exact dans tous les cas.

**1RE14-02 — Compléter la preuve de la seconde propriété du vecteur normal.** `cours.pdf`, p. 1, propriété : « Si n [de coordonnées (a;b)] est normal à une droite, alors cette droite a une équation de la forme ax + by + c = 0. » La première implication est démontrée, pas la réciproque. Si l'on souhaite une preuve aussi pour celle-ci, prendre un point A de d et écrire M∈d si et seulement si AM·n=0, puis développer et poser c=−ax_A−by_A. L'activité donne déjà cet argument sur un exemple, donc pas de résultat à corriger.

### Contrôle des réponses

- Activité : produits 0,0,5 ; les points (4;0) et (0;2) conviennent ; droite x+2y−4=0 ; vecteur normal (3;−5).
- Cours : droite 3x+4y−2=0 ; normales (2;1),(1;−2), produit nul ; H(2;1), AH=2√5 ; cercle de centre (3;−2) rayon 5 ; points d'intersection (−4;−3),(3;4).
- Fiche 1 : ex. 1 : (3;−2),(1;4),(2;−1) ; ex. 2 : 3x−y−1=0 et 2x+7y−31=0 ; ex. 3 : produits 0,2, réponse oui/non ; ex. 4 : 2x−y−4=0 ; ex. 5 : 2x−y−3=0, H(2;1), AH=3√5 ; ex. 6 : 3x+y−16=0, x−y=0, E(4;4), BE·AC=0 ; ex. 7 : (AB) x−3y+2=0, K(4,6;2,2), AB=√40, CK=√25,6, aire=16 ; ex. 8 : HA·n=ax_A+by_A+c, formule |ax_A+by_A+c|/√(a²+b²) et 3√5.
- Fiche 2 : ex. 1 : (x−2)²+(y+1)²=9 ; x²+y²=5 (le rayon est bien √5 dans le PDF et non 5, malgré l'extraction) ; (x+3)²+(y−4)²=25 ; ex. 2 : centre (1;−4),r=7, centre (0;3),r=√2 ; ex. 3 : cercle (1;−3),r=4, singleton (−2;4), ensemble vide ; ex. 4 : (x−2)²+(y−3)²=10, centre (2;3),r=√10 ; ex. 5 : (−1;0),(5;0),(0;1−√6),(0;1+√6) ; ex. 6 : (−3;−4),(4;3) ; ex. 7 : AB=5, tangente 3x+4y−36=0 ; ex. 8 : MF²=x²+(y−1)², MH²=(y+1)², lieu y=x²/4 ; ex. 9 : cercle (x−4)²+y²=4, centre (4;0), rayon 2.
- Applications : (5;−2) ; 4x−y−5=0 ; oui ; H(1;0) ; (x+1)²+(y−2)²=16 ; centre (2;−1),r=3.
- Autoévaluation et Je fais le point : (7;2) ; 2x+5y−11=0 ; oui ; H(3;3) ; (x−4)²+(y+3)²=36 ; centre (−1;5),r=5 ; (−2;−4) et (2;4).
- L'essentiel : (3;−1) ; 3x−y+10=0 ; produit 1, non ; H(0;2) ; (x+1)²+(y−2)²=25 ; centre (3;−2),r=4 ; (−4;3),(4;3). Renvois cohérents.
- Visuel : les flèches vectorielles et radicaux sont effectivement présents ; figures de vecteur normal, projection, cercle et intersections, triangle et parabole conformes aux coordonnées et graduations. Ne pas prendre l'extraction des expressions radicales pour leur rendu.

## 1re — chapitre 15 : Exponentielle : étude et modèles

### Erreurs certaines

Aucune erreur certaine de calcul ni de propriété constatée dans les documents ouverts. Les estimations arrondies ont été recalculées.

### Suggestions

**1RE15-01 — Café : distinguer la courbe de la température de celle de l'écart.** `activite.pdf`, p. 1, introduction : « On admet que d(t) = 60e^(−0,1t). » ; `activite-corrige.pdf`, p. 1, J'explique Q2 : « Les valeurs diminuent et la courbe descend. d semble décroissante. » Le graphique de l'activité représente T(t)=20+d(t), non d(t) : il commence à 80 °C et tend vers 20 °C. Préciser « La courbe représente la température T(t)=20+d(t) ; comme on lui retranche 20 pour obtenir d(t), les deux fonctions ont les mêmes variations ». Nommer T sur le graphique. La courbe et les calculs sont corrects.

**1RE15-02 — Demi-vie et arrondi.** `corriges.pdf`, p. 6, fiche 2 ex. 4b : « p(5 730) est environ égal à 0,5. Tous les 5 730 ans, la quantité de carbone 14 est divisée par 2. On dit que 5 730 ans est la demi-vie du carbone 14. » Avec le coefficient arrondi 0,000121, p(5730)≈0,4999086, pas exactement 1/2. Écrire « est divisée approximativement par 2 » et « la demi-vie du modèle est d'environ 5 730 ans ». L'âge estimé à deux demi-vies, 11460 ans, est cohérent avec l'arrondi demandé ; la valeur théorique du modèle est d'environ 11457 ans. Aucun logarithme nécessaire dans le corrigé de première.

**1RE15-03 — Clarifier la restriction des courbes aux modèles non constants.** `cours.pdf`, p. 1, §3 : « C et k sont deux réels non nuls. Une grandeur suit une évolution exponentielle si elle s'écrit f(t) = Ce^(kt). » Pour ne pas laisser penser que les formules excluent systématiquement les cas constants, préciser « On étudie ici les évolutions exponentielles non constantes et non nulles (C≠0, k≠0). Les formules restent vraies si C=0 ou k=0, auquel cas f est constante. » La fiche 1 ex. 9 traite bien k et C quelconques.

**1RE15-04 — Minimum ou maximum local : vocabulaire.** `fiche1.pdf`, p. 1, ex. 5, titre « Deux extremums » ; `corriges.pdf`, p. 2, tableau avec « M = 4e⁻² ». Le maximum atteint en 2 n'est que local sur ℝ, car f(−1)=e>4e⁻² ; le minimum 0 en 0 est global. Le tableau est correct ; ajouter cette distinction immédiatement après le tableau pour éviter de lire M comme un maximum global.

### Contrôle des réponses

- Activité : d(0)=60, d(5)≈36,4, d(10)≈22,1, d(15)≈13,4 ; T(10)≈42,1 °C ; quotients exactement égaux à e^(−0,5)≈0,607 ; d(t+5)=e^(−0,5)d(t) ; décroissance et refroidissement plus rapide au début.
- Cours : f′=(1−x)e⁻ˣ, max 1/e en 1 ; formule f′=kf et multiplicateur e^(kT) ; N(5)≈7389, hausse≈49 %, m(10)≈48,5, baisse≈4,9 % ; N(7)≈16445, N(8)≈24533, seuil strict 8 heures.
- Fiche 1 : ex. 1 : 3e³ˣ,−e^(−x+2),2e^(0,5x),1+2e⁻²ˣ ; ex. 2 : C1=f,C2=g,C3=h,C4=k, tracés confirmés ; ex. 3 : y=−2x+1 et y=3x−2 ; ex. 4 : (1−2x)e⁻ˣ, max 2e^(−0,5) à 0,5 ; 2(e²ˣ−1), min 1 à 0 ; ex. 5 : f′=x(2−x)e⁻ˣ, D/C/D, min 0 à 0, max local 4e⁻² à 2 ; ex. 6 : ]−∞;−2]∪[2;+∞[ ; ex. 7 : 0<f<1, dérivée e⁻ˣ/(1+e⁻ˣ)²>0 ; ex. 8 : d′=eˣ−1−x≥0, d≥0, donc eˣ/x>x/2 pour x>0 ; ex. 9 : q′=0,q=C,g=Ce^(kx).
- Fiche 2 : ex. 1 : 500 et 1359, N′=0,2N et C ; ex. 2 : 180 et ≈79 °C, T′=−16e^(−0,1t)<0,T>20 ; ex. 3 : raison e^(0,2) et +22,1 % ; ex. 4 : proportions 0,886 et 0,500 arrondies, facteur p(5730), âge≈11460 ans ; ex. 5 : condition while 500*exp(0.2*t)<5000, incrément +1, seuil 12, N(11)≈4513,N(12)≈5512 ; ex. 6 : C′=2,5(2−t)e^(−0,5t), t=2, maximum 10/e≈3,7 mg/L ; ex. 7 : p(4806)≈569 hPa, −11 % par 1000 m ; ex. 8 : 10,≈600, f′>0,f<1000 ; ex. 9 : (1+1/n)ⁿ≤e≤(1+1/n)^(n+1), n=100 : 2,7048138 et 2,731862, donc encadrement 2,70≤e≤2,74.
- Applications : 5e^(5x−1) ; f′=(1+2x)e²ˣ, D/C en −0,5 ; D strictement ; 200 et 73,6 ; f′=−0,1f ; diminution de 9,5 %.
- Autoévaluation et Je fais le point : 4e^(4x+3)−2 ; D et (0;1) ; −xe⁻ˣ, C/D en 0 ; x>2 ; 8000,2943 ; +10,5 % ; 5.
- L'essentiel : −15e⁻³ˣ+2x ; C et (0;4) ; (1+2x)e²ˣ D/C en −0,5 ; [−2;2] ; 20 et 148 milliers ; −4,9 % ; seuil t=6 (112 et 83 environ). Renvois cohérents.
- Visuel : courbes e^(kx), quatre courbes comparatives, concentration maximale en t=2, graphiques et tableaux de variation corrects. Le seul besoin de clarification concerne le nom de la courbe de température de l'activité.

## 1re sans spécialité — chapitre 1 : Croiser deux caractères

### Erreurs certaines

**1REES01-01 — Caractères et modalités : définition.** `cours.pdf`, p. 1, définition : « Chaque case donne le nombre d'individus qui ont les deux caractères. » Les deux caractères sont les deux variables étudiées sur chaque individu (par exemple classe et moyen de transport) ; une case correspond à deux modalités précises (par exemple « 2de » et « vélo »), et non aux deux caractères en général. Écrire « Chaque case donne l'effectif des individus qui présentent simultanément la modalité de ligne et la modalité de colonne. » Les totaux marginaux correspondent à une modalité d'un seul caractère, toutes modalités de l'autre confondues.

**1REES01-02 — Paradoxe de Simpson : conclusion statistique trop forte.** `corriges.pdf`, p. 3, fiche 1 ex. 8c : « Il faut comparer à taille de calculs égale : le traitement A est le meilleur. » Le tableau permet d'affirmer que dans cette étude, la fréquence observée de guérison est supérieure pour A dans chacun des deux groupes de taille. Il ne prouve pas une supériorité causale générale ni pour tous les patients : d'autres facteurs peuvent différer. Remplacer par « Dans les données de l'étude, A présente un taux observé de guérison plus élevé dans chacune des deux catégories de taille. Le taux global s'inverse parce que les répartitions par taille diffèrent : c'est le paradoxe de Simpson. » Cette correction porte sur la validité de l'inférence statistique, non sur un conseil médical. Toutes les fréquences sont justes.

**1REES01-03 — Modalités non exhaustives dans l'enquête.** `corriges.pdf`, p. 7, fiche 2 ex. 8, question « Éteins-tu ton téléphone avant 22 h ? » ; tableau et légende du graphique « Avant 22 h » / « Après 22 h ». Une réponse « non » peut correspondre à exactement 22 h, ou à un téléphone qui n'est pas éteint ; ces cas sont exclus par les deux modalités. Remplacer la ligne et la légende « Après 22 h » par « Non (pas avant 22 h) » ou utiliser comme modalités Oui/Non. Pour l'enquête, préciser si les élèves sans téléphone sont exclus du groupe de référence. Les effectifs fictifs et fréquences restent identiques.

### Suggestions

**1REES01-04 — Définir explicitement les trois types de fréquences.** `cours.pdf`, p. 1 : « Une fréquence marginale compare un effectif marginal à l'effectif total. » et « Une fréquence conditionnelle compare une case à l'effectif d'un groupe ». Employer « est le quotient de ... par ... » plutôt que « compare », et introduire aussi la fréquence conjointe (effectif d'une case / effectif total, exemple fiche 1 ex. 5b). Écrire que la fréquence conditionnelle n'est définie que pour un groupe non vide. C'est utile à l'étape suivante des probabilités conditionnelles.

**1REES01-05 — Pourcentage et approximation : un survivant sur quatre.** `activite.pdf`, p. 1, Comparer Q3 : « Un survivant sur quatre voyageait en troisième classe. » ; `activite-corrige.pdf`, p. 1 : « C'est vrai : environ 25 % des survivants voyageaient en 3e classe. » La proportion 178/711 vaut 0,2503516…, légèrement différente de 1/4. Écrire « Environ un survivant sur quatre… » dans l'énoncé, ou « c'est presque vrai (à l'arrondi près) » dans le corrigé. Les autres pourcentages sont bien arrondis.

**1REES01-06 — Catégories du tableau historique.** `activite.pdf`, p. 1, tableau ; `fiche1.pdf`, p. 1, ex. 7 : ligne « Victimes ». Préférer « Décédés » ou « Non-survivants » : une personne survivante peut aussi être une victime du naufrage. Le total de cette ligne est bien le complément des survivants. Ne pas changer les données. Le titre de l'activité peut nommer « les personnes à bord » plutôt que seulement les passagers, l'équipage figurant dans le tableau.

**1REES01-07 — Graphique temporel : préciser qu'il s'agit d'un axe numérique.** `#1reES-01-essentiel`, exemple 7 : « Sur un graphique, les années placées sur l'axe horizontal sont 2010, 2011, 2012, puis 2020, à intervalles égaux. Quel est le problème ? » La conclusion sur une pente trompeuse suppose un graphique d'évolution en fonction du temps, avec axe numérique et segments. Un diagramme par catégories peut légitimement présenter des années distinctes à intervalles égaux, mais pas suggérer une pente temporelle. Préciser « Sur une courbe d'évolution en fonction du temps… ». Le constat sur l'échelle irrégulière est alors clair.

**1REES01-08 — Comparer des fréquences avec des groupes de référence explicites.** `corriges.pdf`, p. 5, fiche 2 ex. 5b : « Les deux groupes ont répondu de la même façon : la réponse ne dépend pas du groupe. » Préciser « Dans ce tableau, les fréquences des réponses Oui et Non sont identiques dans les deux groupes. » Cela décrit l'indépendance statistique empirique, non une certitude sur l'absence de tout lien dans une population plus large. Les quatre fréquences 0,6/0,4 sont correctes.

### Contrôle des réponses

- Activité : toutes les marges du tableau historique concordent ; 178 désigne la case survivants/3e classe et 706 le total de la 3e classe ; les proportions par groupe sont 62,4615 %,41,4035 %,25,2125 %,23,9548 %, donc 62,5 %,41,4 %,25,2 %,24,0 % au dixième ; proportion inverse 178/711≈25,035 %.
- Cours : totaux 80,120,102,42,56 et 200 ; fréquence marginale 21 % pour le vélo ; conditionnelle 15 % parmi les 2de et ≈29 % de 2de parmi ceux à vélo ; barres 60/45 %, 15/25 %,25/30 % ; secteurs 51 %,21 %,28 % (angles 183,6°,75,6°,100,8°).
- Fiche 1 : ex. 1 : lignes 35,85,120 et 70,110,180 ; colonnes 105,195,300 ; 70 adultes ; ex. 2 : 40,50,90 et 25,35,60 ; total 65,85,150 ; ex. 3 : 54,126,180 et 55,165,220 ; 109/400=27,25 % ; ex. 4 : 65,2 %,60 %,70 % ; ex. 5 : 44 %,29 % arrondis ; ex. 6 : indéterminé, vrai (210 contre 125), indéterminé (335/600≈55,8 %, égalité à 55 % si 300 dans chacun des groupes) ; ex. 7 : 62 %,41 %,25 %,24 %, puis 25 % dans l'autre sens ; ex. 8 : A/B petits 93,10/86,67 %, gros 73,00/68,75 %, tous 78/82,57 %, inversion bien expliquée par les compositions différentes.
- Fiche 2 : ex. 1 : toujours 40 % des jeunes/55 % des adultes ; 15 % des jeunes jamais donc 12 ; ex. 2 : 0,5,0,375,0,125 ; angles 180°,135°,45° ; ex. 3 : 60 %,70 %,40 %,30 % ; ex. 4 : =B2+C2, =B2+B3, 155 ; ex. 5 : =B2/$D2, valeurs 0,6/0,4 pour les deux groupes ; ex. 6 : facteur visuel 4 mais taux réel 30/1010=2,9703 %≈3,0 %, origine tronquée volontaire ; ex. 7 : 900 trajets et 8 accidents, 100 trajets et 2 accidents, fréquences≈0,889 % et 2 %, comparaison correcte ; ex. 8 : marges 12,18,15,15,30 et fréquences 75 %,33,33 %,25 %,66,67 % ; pas d'inférence causale, avec correction des modalités.
- Applications : 48 et 56 ; 40 % ; 45 % ; 47 % ; 54° ; =B2/$E2.
- Autoévaluation et Je fais le point : 48 ; 62,5 % ; 40 % ; 62,5 % ; 90° ; =B2+C2 ; hauteurs non proportionnelles si l'origine des barres est à 500.
- L'essentiel : 90 ; 40 % ; 40 % ; 60 % ; 54° ; =B2/B10 ; échelle temporelle irrégulière dans une courbe d'évolution. Renvois cohérents.
- Visuel : hauteurs des diagrammes groupés, légendes, secteurs de diagrammes circulaires, tableaux croisés et graphique volontairement trompeur conformes aux données. Le diagramme de l'enquête doit reprendre les modalités corrigées (1REES01-03).

## Bilan du lot

3 erreurs certaines, toutes en première sans spécialité (vocabulaire des tableaux croisés, portée de l'interprétation statistique, modalités non exhaustives) ; 14 suggestions. Les calculs, équations, inéquations et valeurs approchées sont justes dans les quatre chapitres. Les éventuels radicaux absents de l'extraction sont bien présents sur les PDF. Le contrôle visuel n'a pas révélé de figure mathématiquement fausse ; deux remarques sur le libellé de légendes sont indiquées. Pas de test responsive exhaustif. Aucune modification du site ni de ses documents.

FIN DU RAPPORT
