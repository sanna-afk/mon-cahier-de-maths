# Lot 30

Date : 25 décembre 2026  
Commit de `main` consulté : `eb0be505cc58d4c7052a68a648c9529df9f550c6`  
Périmètre : première sans spécialité, chapitres 2, 3, 4 et 5. CONSIGNES.md et SUIVI.md rouverts et lus avant de commencer.

## Fichiers réellement ouverts

Méthode 2 : téléchargement des fichiers PDF au SHA exact de GitHub, ouverture de chaque PDF, extraction du texte page par page, rendu et inspection visuelle des pages. Nombre de pages par fichier :

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `1reES/ch02/` | 2 | 1 | 1 | 7 | 2 | 1 | 1 | 15 |
| `1reES/ch03/` | 2 | 1 | 1 | 9 | 2 | 1 | 1 | 17 |
| `1reES/ch04/` | 2 | 1 | 1 | 9 | 2 | 1 | 1 | 17 |
| `1reES/ch05/` | 2 | 1 | 1 | 10 | 2 | 1 | 1 | 18 |
| Total | 8 | 4 | 4 | 35 | 8 | 4 | 4 | **67** |

**28 PDF, 67 pages** réellement ouverts et rendus. Les graphes, tableaux, arbres pondérés, signes, barres de complément, radicaux et unités ont été contrôlés dans les rendus (les radicaux et certains signes de complément sont omis à l'extraction du texte, mais visibles dans les PDF).

Rubriques HTML effectivement ouvertes sur le site publié après actualisation (non paginées) :

| Chapitre | L'essentiel : exemples lus | Je fais le point : réponses ouvertes |
|---|---|---|
| 1reES 2 | [1reES-02-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1reES-02-essentiel), 7 | [1reES-02-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1reES-02-point), 7/7 |
| 1reES 3 | [1reES-03-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1reES-03-essentiel), 7 | [1reES-03-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1reES-03-point), 7/7 |
| 1reES 4 | [1reES-04-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1reES-04-essentiel), 7 | [1reES-04-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1reES-04-point), 7/7 |
| 1reES 5 | [1reES-05-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1reES-05-essentiel), 7 | [1reES-05-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1reES-05-point), 7/7 |

28 exemples, 28 réponses et leurs 28 petits rappels lus ; aucun bouton d'indice distinct observé. Aucun fichier obligatoire manquant. Les PDF sont ceux du SHA exact ; le site publié n'affiche pas son SHA. Contrôle du contenu HTML au navigateur, pas de test exhaustif du rendu à toutes les tailles d'écran. Les données réelles indiquées dans les énoncés ont été utilisées telles que fournies, sans audit des sources statistiques externes.

## 1re sans spécialité — chapitre 2 : Suites arithmétiques et fonctions affines

### Erreurs certaines

Aucune erreur certaine de résultat constatée.

### Suggestions

**1REES02-01 — Préciser le premier rang des salaires.** `fiche1.pdf`, p. 1, ex. 8 : « Contrat A : 1 800 € par mois la première année, puis 40 € de plus par mois chaque année. Contrat B : 1 650 € par mois la première année, puis 65 € de plus par mois chaque année. a(n) et b(n) sont les salaires mensuels après n années. » `corriges.pdf`, p. 3, ex. 8 : « Le contrat B donne un meilleur salaire mensuel au bout de 7 années. » Le calcul est correct interprété avec n=0 durant la première année : les salaires égalent 2 040 € après six années révolues (durant la septième année) et B est strictement supérieur après sept années révolues (dès la huitième année). Écrire explicitement « après n années complètes depuis l'embauche (n=0 pendant la première année) » et conclure « dès le début de la huitième année, soit après sept années complètes ». Il ne s'agit pas de changer la convention générale de rang du cours, mais de supprimer l'ambiguïté propre à ce contrat concret.

**1REES02-02 — Seuil : distinguer le premier entier de l'ensemble des solutions.** `corriges.pdf`, p. 2, fiche 1 ex. 6c : « n est un entier, donc n = 17. » On a n>97/6, donc tous les entiers n≥17 conviennent. La question et la date 2042 sont correctes ; écrire néanmoins « Le plus petit entier satisfaisant l'inéquation est 17. » C'est cohérent avec le petit rappel Q4 en ligne.

**1REES02-03 — Employer le vocabulaire d'évolution et préciser la portée d'un modèle.** `cours.pdf`, p. 2, méthode : « S'ils sont égaux ou presque, un modèle à croissance linéaire convient. » ; `corriges.pdf`, p. 2, fiche 1 ex. 6a : « Les accroissements sont presque égaux. Un modèle à croissance linéaire convient. » Les variations de la nappe sont négatives et observées sur un nombre limité d'années. Préférer « Les accroissements sont presque constants : un modèle d'évolution affine est envisageable pour ces données » / « un modèle de décroissance à accroissements constants ». Cela ne garantit pas la validité pour des années futures, prudence que le corrigé ex. 6c rappelle déjà. Le terme croissance linéaire est usuel dans ce programme ; il ne s'agit pas d'une erreur de calcul.

**1REES02-04 — Budget : faire apparaître l'inéquation.** `corriges.pdf`, p. 6, fiche 2 ex. 7c : « Pour la formule B : je résous une équation. 4x + 60 = 150 ». Puis « Avec 150 €, on peut faire 16 séances dans la formule A et 22 séances dans la formule B. » Les deux réponses sont exactes. Pour expliciter pourquoi le résultat n'est pas arrondi à l'entier le plus proche, résoudre 9x≤150 et 4x+60≤150, avec x entier naturel, d'où les maximums 16 et 22. L'équation seule cherche un prix exactement égal au budget.

### Contrôle des réponses

- Activité : 75, 90, 105 €, 240 € à 12 mois, 16 mois pour 300 € ; tortue 60+2x, lièvre 8x, rencontre à 10 min et 80 m ; accroissements constants. Graphiques conformes.
- Cours : 60+15n, 240 € ; f(x)=2x+3 ; n≥140/15, premier entier 10 ; programme Python affiche 10. Les pentes et les variations des suites sont exactes.
- Fiche 1 : ex. 1 : (11,15,19,47), (44,38,32,−10), (2 ; 2,5 ; 3 ; 6,5) ; ex. 2 : oui r=5, non, oui r=−3, non ; ex. 3 : 12+5n→512, 32−2n→−168, 4+6n→604 ; ex. 4 : 24 €, 800+24n, 1 088 € ; ex. 5 : 16+2n, 46, rang 22 ; ex. 6 : −0,6 ; −0,5 ; −0,6 ; −0,6, 15,7 m en 2035, premier seuil 2042 ; ex. 7 : boucle tant que v≥100, n=12, v(11)=115 et v(12)=80 ; ex. 8 : 1800+40n et 1650+65n, égalité 2040 à n=6, B supérieur pour n≥7.
- Fiche 2 : ex. 1 : couples (m,p) (3,−5), (−2,8), (1/4,0), (0,6), variations respectives croissante, décroissante, croissante, constante ; ex. 2 : f=x+1 et g=7−2x, intersection (2;3) ; ex. 3 : 5x+6 et −2x+17 ; ex. 4 : 1,8x+32, 77 °F, −15 °C ; ex. 5 : 100 et 220 tonnes à 3 €, équilibre 5 € et 180 tonnes ; ex. 6 : tortue 20 min, lièvre 21,5 min depuis le départ de la tortue ; ex. 7 : 9x et 4x+60, B dès 13 séances, 16/22 ; ex. 8 : impôts 1 000, 2 000, 5 000 €, 0 puis 0,1x−1000 puis 0,3x−7000, revenu après impôt strictement croissant (hausse de 100 € ⇒ gain net d'au moins 70 €).
- Applications : 8, 11, 65 ; 100−4n décroissante ; oui r=7 ; 3x+1 ; à partir de n=19 ; 2x+4.
- Autoévaluation et Je fais le point : 11 et 39 ; oui r=−6 ; 25+4n ; n≥9 ; m=−3, p=6, décroissante ; 3x+2 ; 4 h.
- L'essentiel : 47 et 14 ; non ; 80−6n ; n≥9 ; m=0,5 et p=−7, croissante ; −2x+15 ; 90 min. Renvois cohérents.
- Visuel : les droites du lièvre et de la tortue, les deux fonctions de la fiche 2 ex. 2 et les trois tranches d'impôt de l'ex. 8 concordent avec les graduations et les corrigés ; aucune anomalie de figure relevée.

## 1re sans spécialité — chapitre 3 : Probabilités conditionnelles et indépendance

### Erreurs certaines

Aucune erreur certaine de résultat constatée. Les arbres, effectifs et calculs de probabilités sont cohérents.

### Suggestions

**1REES03-01 — Exprimer une probabilité conditionnelle avec la notation du cours.** `autoeval.pdf`, p. 2, Q2, et `#1reES-03-point`, Q2 : « La probabilité de B sachant A est 0,4. » `#1reES-03-essentiel`, deuxième exemple : « La probabilité de B sachant A est 0,25. » La consigne « Traduis » vise à maîtriser l'écriture mathématique et la fiche 1 ex. 2 demande explicitement une égalité. Ajouter respectivement P_A(B)=0,4 et P_A(B)=0,25, sans supprimer l'explication en français. Idéalement donner aussi la notation aux Q3 (P_A(B)=0,25 et 0,6 dans L'essentiel), en cohérence avec le cours p. 1. Les réponses verbales ne sont pas fausses.

**1REES03-02 — Justifier l'indépendance des événements contraires.** `corriges.pdf`, p. 6, fiche 2 ex. 4b : « Ces événements sont aussi indépendants. » Cette propriété est vraie, mais elle n'est pas énoncée dans le cours p. 1-2 ; c'est une étape essentielle de ce calcul. On peut ajouter dans le cours « Si A et B sont indépendants, leurs événements contraires le sont aussi » ou justifier dans le corrigé par P(non A∩non B)=1−P(A)−P(B)+P(A∩B)=1−0,9−0,8+0,72=0,02. Cette valeur est également 0,1×0,2. Il ne faut pas que l'élève multiplie deux probabilités sans pouvoir établir l'indépendance.

**1REES03-03 — Distinguer une répétition simulée d'une preuve.** `corriges.pdf`, p. 7, fiche 2 ex. 7c : « Cela confirme le résultat de l'exercice 8 de la fiche 1. » Le résultat exact 2/3 est déjà prouvé ; une fréquence observée de 0,6683 illustre ce résultat, elle ne saurait le démontrer ni être garantie à chaque exécution. Préférer « Cette fréquence observée est compatible avec la probabilité théorique de 2/3 calculée dans l'exercice 8. » Le programme et le résultat théorique sont corrects.

### Contrôle des réponses

- Activité : 40 malades dont 36 positifs et 4 négatifs ; 1960 non-malades dont 98 positifs et 1862 négatifs ; 134 positifs, 1866 négatifs ; 36/134≈0,27. Les quatre effectifs et les marges du tableau sont corrects.
- Cours : 45/50=0,9, 45/140≈0,32 ; arbre 0,045, 0,005, 0,095, 0,855 ; P(T)=0,14 ; indépendance dans ex. 3 et non-indépendance de M et T dans ex. 4, exemples justes.
- Fiche 1 : ex. 1 : 0,6, 0,25, 0,15, P_S(I)=0,25, P_I(S)=0,6 ; ex. 2 : P(E)=0,3, P_E(V)=0,2, P(E∩V)=0,06, P_V(E)=0,25 ; ex. 3 : 0,25 ; 0,15 ; 0,2 ; ex. 4 : 0,7, 0,2, 0,6 sur les branches manquantes, 0,24, 0,28, 0,52 ; ex. 5 : 0,032 et 0,625 ; ex. 6 : 0,198 et 0,008/0,198≈0,04 ; ex. 7 : cas 1 % : 99/594≈0,17, cas 20 % : 1980/2380≈0,83, effectifs et marges exacts ; ex. 8 : dans le jeu des portes, probabilité de gagner 1/3 en gardant et 2/3 en changeant.
- Fiche 2 : ex. 1 : oui, non, oui ; ex. 2 : oui (0,15=0,6×0,25) ; ex. 3 : A∩B={6}, indépendance ; A∩C={4;6}, non-indépendance ; ex. 4 : 0,72, 0,02, 0,98 ; ex. 5 : oui (1/32), puis non (0≠21/961), événements incompatibles après retrait ; ex. 6 : 0,0425, non, 0,04/0,0425≈0,94 ; ex. 7 : g=g+1 si choix différent de voiture, afficher g/10000, fréquence typiquement proche de 2/3 ; ex. 8 : 1/2 et 1/3 selon l'information connue.
- Applications : 0,4 ; 855/860≈0,994 ; branches 0,4,0,6 puis 0,5,0,5 et 0,1,0,9 ; P(B)=0,26 ; P_B(A)≈0,77 ; non (0,1≠0,12).
- Autoévaluation et Je fais le point : 0,25 ; 0,4 ; 0,25 ; 0,27 ; 0,34 ; oui ; 0,07.
- L'essentiel : 0,35 ; 0,25 ; 0,6 ; 0,12 ; 0,4 ; non ; 0,2. Renvois cohérents.
- Visuel : barres d'événements contraires présentes et lisibles, branches et étiquettes des arbres cohérentes et tableaux correctement totalisés.

## 1re sans spécialité — chapitre 4 : Fonctions du second degré

### Erreurs certaines

**1REES04-01 — La méthode d'optimisation confond abscisse et valeur de l'extremum.** `cours.pdf`, p. 2, encadré « Méthode : résoudre un problème d'optimisation », étape 3 : « On cherche les racines, puis le milieu des racines : on obtient le maximum ou le minimum. » Le milieu des racines est l'abscisse du sommet, pas le maximum/minimum. Par exemple dans ce même cours p. 1, f(x)=2(x−1)(x−5) : milieu 3, mais minimum −8. De plus, cette méthode ne s'applique directement que lorsqu'une factorisation réelle est disponible et que le sommet est dans le domaine admissible ; la fiche 2 ex. 8 montre un cas sans racines réelles, avec symétrie par égalité d'images. Remplacer par « Si la fonction possède des racines réelles x₁ et x₂, calculer l'abscisse α=(x₁+x₂)/2 du sommet, puis son ordonnée f(α). Si le sommet appartient au domaine admissible, f(α) est un minimum pour a>0, un maximum pour a<0. Sur un intervalle fermé, les extrémités doivent également être envisagées selon l'extremum recherché. Si la fonction n'a pas de racine réelle, on peut exploiter la symétrie de deux points de même ordonnée (comme fiche 2 ex. 8). » Adapter la longueur au niveau, mais ne pas confondre les deux nombres.

**1REES04-02 — Un sommet est un point, un extremum est une valeur.** `fiche1.pdf`, p. 1, ex. 1b : « Donne le sommet de chaque courbe. Dis s'il s'agit d'un maximum ou d'un minimum. » ; `corriges.pdf`, p. 1 : « Le sommet de la courbe de f a pour coordonnées (0 ; −3). Le coefficient 2 est positif : c'est un minimum. » et « Le sommet de la courbe de g a pour coordonnées (0 ; 5). Le coefficient −1 est négatif : c'est un maximum. » ; `cours.pdf`, p. 2, application 1 : « Est-ce un maximum ou un minimum ? » ; `corriges.pdf`, p. 9 : « C'est un minimum. » En mathématiques, le minimum est le nombre −3 (respectivement −5 dans l'application 1), atteint pour x=0 ; le maximum est 5, atteint pour x=0. Le sommet est le point de coordonnées (0;−3), etc. Les coordonnées données sont toutes correctes. Demander « Donne les coordonnées du sommet. La fonction admet-elle un maximum ou un minimum ? Quelle est sa valeur et pour quelle abscisse est-il atteint ? » et formuler les réponses avec ces distinctions.

**1REES04-03 — Le rappel de signe oublie explicitement les zéros.** `#1reES-04-point`, Q5, petit rappel : « Le signe est celui de a, sauf entre les racines. » Pour x égal à l'une des racines, f(x)=0 : le signe n'est alors ni strictement celui de a, ni strictement le contraire. Le cours p. 2, « Je retiens », inclut explicitement ce cas. Reprendre cette formulation exacte : « f(x) est du signe de a à l'extérieur des racines, du signe contraire strictement entre elles, et est nul aux racines. » La réponse de Q5 est correcte. Cette anomalie est une contradiction avec le résumé du cours portant précisément sur les zéros du tableau de signes.

### Suggestions

**1REES04-04 — Rappel du maximum : préciser quel type de parabole.** `#1reES-04-point`, Q7, petit rappel : « Le maximum est atteint au milieu des racines. » Pour la fonction de l'exercice c'est bien le cas, puisque a=−1. Pour a>0, c'est le minimum. Écrire « Ici, le coefficient de x² est négatif : le maximum est atteint pour l'abscisse située au milieu des racines. » Cela suffit sans développer des cas hors du niveau.

**1REES04-05 — Domaine de la recette et racine algébrique non réalisable.** `fiche2.pdf`, p. 1, ex. 5 : « x est l'augmentation du prix, en euros. » ; `corriges.pdf`, p. 6, ex. 5b : « Les racines sont −20 et 30. » Préciser que −20 est une racine du polynôme prolongé sur les réels, mais pas une augmentation de prix admissible. Le domaine de modélisation est 0≤x≤30 (et unités entières si augmentations par euros entiers) ; sur ce domaine, la seule racine est 30. La valeur de x=5 et la recette maximale 6 250 € sont correctes. Même précaution dans `#1reES-04-essentiel`, exemples 6-7 : les racines 20 et −10 sont algébriques, seule 20 sur le domaine des baisses non négatives ; le maximum x=5 est admissible. Ne pas supprimer la démarche du milieu des racines.

### Contrôle des réponses

- Activité : 36,75,96 m² pour les dimensions données ; aire x(20−x)=20x−x² ; maximale 100 m² à x=10 ; f(8)=f(12)=96, f(4)=f(16)=64 ; zéros 0 et 20, axe x=10 ; courbe correspondante.
- Cours : x²−1 min −1 à 0, −x²+4 max 4 à 0 ; 2(x−1)(x−5) : racines 1,5, axe x=3, minimum −8 ; signe +,0,−,0,+ ; f≤0 sur [1;5].
- Fiche 1 : ex. 1 : −1,5,1,−4 ; sommets (0;−3) et (0;5) ; ex. 2 : racines −1,3, sommet (1;−2), axe x=1, a>0, D/C ; ex. 3 : ±7, ±5, aucune solution réelle, {−2;7} ; ex. 4 : racines 2,6 sommet (4;−4), racines −1,3 sommet (1;8), racines 0,4 sommet (2;−12) ; ex. 5 : factorisation correcte, racines −3,5, axe x=1 et min −32 ; ex. 6 : a=−0,5 et sommet (1;4,5) ; ex. 7 : largeur 20 m, hauteur maximale 10 m, h(6)=h(14)=8,4 m donc 0,4 m de marge ; ex. 8 : x=15 et 60−2x=30, aire 450 m².
- Fiche 2 : ex. 1 : +,0,−,0,+ autour de 1 et 4 ; −,0,+,0,− autour de −2 et 5 ; ex. 2 : racines ±2, f≥0 sur [−2;2], f<0 à l'extérieur strict, −x²+4 ; ex. 3 : ]−∞;−1[∪]3;+∞[, [0;6], ]−∞;−3]∪[3;+∞[ ; ex. 4 : 4 s, hauteur 20 m à 2 s ; ex. 5 : (20+x)(300−10x), zéros algébriques −20,30, x=5 et prix 25 €, recette 6 250 € ; ex. 6 : 12,5 et 50 m, ×4, 80 km/h, 64 m ; ex. 7 : B(0)=−1000, objets 11 à 49, 800 € à 30 objets ; ex. 8 : 68 cm² dans les deux cas, x²/8−5x+100, min 50 en 20 et max 100 aux bornes explicitement admises, 0 et 40.
- Applications : (0;−5), min −5 ; racines 2,−6, axe x=−2 ; min −16 ; développement −x²+5x−4 ; signe −,0,+,0,− en 1 et 4 ; ±3.
- Autoévaluation et Je fais le point : maximum 7 à 0 ; ±6 ; 3 et −5 ; (4;−9) ; ]1;7[ ; x(12−x) ; x=6 (aire max 36 cm²).
- L'essentiel : minimum −4 à 0 ; ±5 ; −1,8 ; (1;−18) ; ]−6;3[ ; (20−x)(100+10x) ; x=5 (recette 2250 €). Renvois cohérents.
- Visuel : toutes les courbes des exemples, de l'activité et des exercices concordent avec les zéros, les sommets et les graduations ; tableaux de signes et de variations exacts. Pas d'anomalie de figure relevée.

## 1re sans spécialité — chapitre 5 : Nuages de points et ajustement affine

### Erreurs certaines

Aucune erreur certaine de résultat constatée. Les coefficients des régressions ont été recalculés indépendamment.

### Suggestions

**1REES05-01 — Interpolation : la fiabilité est conditionnelle à la qualité de l'ajustement.** `cours.pdf`, p. 1, vocabulaire : « Interpoler : estimer une valeur à l'intérieur du domaine des mesures. C'est en général fiable. » ; p. 2, « Je retiens » : « Une interpolation est plus fiable qu'une extrapolation. » Imiter la bonne formulation déjà présente dans `#1reES-05-essentiel`, ex. 6 : « l'estimation est plutôt fiable si l'ajustement est adapté. » Un mauvais modèle peut donner de mauvaises interpolations. À qualité de modèle comparable, l'interpolation est en général moins risquée que l'extrapolation, mais ce n'est pas un théorème de fiabilité.

**1REES05-02 — Extrapolation calculable, mais valeur sans sens dans le contexte.** `corriges.pdf`, p. 5, fiche 2 ex. 2c : « L'extrapolation est ici impossible. » On a justement calculé l'extrapolation −16 avec le modèle y=6x−46 à x=5 ; elle est mathématiquement possible, mais la prédiction est impossible à interpréter comme un nombre de glaces. Remplacer par « L'extrapolation par ce modèle n'est pas pertinente ici : la valeur obtenue ne peut pas représenter un nombre de glaces vendues. » La réponse numérique est correcte.

**1REES05-03 — Causalité : proposer une explication plausible, non une nouvelle causalité non démontrée.** `corriges.pdf`, p. 7, fiche 2 ex. 7a : « Les deux grandeurs augmentent ensemble parce qu'elles dépendent d'une même cause : la chaleur. » ; p. 10, application 6 : « C'est l'âge qui explique les deux. Il y a une corrélation, mais pas de causalité. » ; `autoeval.pdf`, p. 2, Q7 et `#1reES-05-point`, Q7 : « Une même cause, la pluie, explique les deux. » ; `#1reES-05-essentiel`, ex. 7 : « Les deux augmentent avec une même cause : l'âge des élèves. » Les exemples de facteurs de confusion sont pédagogiquement pertinents, mais la corrélation observée et l'énoncé seuls ne prouvent ni ces causes ni une absence de tout lien causal. Préférer « La chaleur pourrait expliquer les deux : … », « L'âge est une explication plausible des deux phénomènes. La corrélation ne prouve pas que la taille des pieds améliore la lecture. », « La pluie peut expliquer les deux. » Ce serait plus fidèle au principe du cours. Pour l'expérience du ressort (fiche 2 ex. 7c), l'explication physique et le test contrôlé sont bien explicités.

**1REES05-04 — Comparaison au modèle et jugement de valeur.** `corriges.pdf`, p. 6, fiche 2 ex. 3c : « Ce logement est cher pour sa surface. Son état ou son quartier peut l'expliquer. » La différence au modèle est 154 €, mais un seul résidu positif ne suffit pas pour conclure à un prix objectivement élevé, indépendamment de la dispersion ou des autres caractéristiques. Préférer « Le loyer est supérieur de 154 € à celui estimé par ce modèle fondé uniquement sur la surface. D'autres caractéristiques, comme son état ou son quartier, pourraient expliquer cet écart. » Ce n'est pas une erreur numérique.

### Contrôle des réponses

- Activité : accroissements par décennie 15,16,20,24 ; non-alignement exact mais ajustement possible ; droite du corrigé donnant environ 383 ppm pour 2005 et 429 ppm pour 2030, lecture cohérente ; interpolation contre extrapolation.
- Cours : G(3,5;12), G₁(2;9), G₂(5;15), Mayer y=2x+5 ; moindres carrés m=33/17,5=1,885714… et p=5,4 ; 14 cm et 109 cm respectivement pour 4,5 et 52 semaines. La droite tracée sur le graphique correspond au modèle de Mayer.
- Fiche 1 : ex. 1 : G(6;114), points du graphique conformes ; ex. 2 : G(4;15), G(20;5) ; ex. 3 : A et D adaptés, B courbe en U, C dispersé ; ex. 4 : 4,5 puis 8, y=0,5x+2, 17 à x=30 ; ex. 5 : y=2x+5, G appartient à la droite, 77 ; ex. 6 : 20 puis G(3;23) ; ex. 7 : 85 millions/an selon modèle, 7,375 milliards en 2015 et 10,35 en 2050 ; ex. 8 : accroissements 8,12,16,20, x²/y=200 à chaque mesure, y=x²/200 et 32 m à 80 km/h.
- Fiche 2 : ex. 1 : G₁(100;14), G₂(250;20), y=0,04x+10, 14,8 cm, 175 g ; ex. 2 : (18;62), (26;110), y=6x−46, 86 puis −16 ; ex. 3 : (25;480), (50;750), y=10,8x+210, 588 €, 696 €, écart 154 € ; ex. 4 : (3;11), m=13/10, p=7,1, 10,35 puis 22,7 (hors domaine des notes) ; ex. 5 : écarts (0,−1,1) et (0,5;−1;0,5), sommes 2 et 1,5, la droite des moindres carrés est bien y=2,5x−1 (G(2;4)) ; ex. 6 : moindres carrés m=1860/1000=1,86 et p=336,2, 382,7 ppm pour 2005, 466,4 pour 2050, hausses 15,16,20,24 ; ex. 7 : facteurs de confusion possibles, expérience du ressort ; ex. 8 : 9,71 s pour rang 40, rang 1982 pour y=0 donc année théorique 3970, extrapolation absurde. Droite arrondie conforme au nuage ; la proximité relative des points et la stagnation des derniers résultats sont visibles.
- Applications : G(5;10) ; y=3x+10 ; 85 et x=20 ; G₁(3;7) et G₂(7;13) puis y=1,5x+2,5 ; interpolation pour 32, extrapolation pour 80 ; corrélation/causalité.
- Autoévaluation et Je fais le point : G(3;7), U non adapté, y=4x+7, 31, y=2x+6, extrapolation, prudence causale.
- L'essentiel : G(5;7), ajustement décroissant adapté, y=−2x+90, x=15, y=−3x+29, interpolation, prudence causale. Renvois cohérents.
- Visuel : les points moyens, les nuages A-D, les axes tronqués explicitement gradués, la droite de l'activité CO₂, les glaces et la droite du 100 m correspondent aux données et aux calculs ; aucune erreur de figure constatée.

## Bilan du lot

3 erreurs certaines (toutes au chapitre 4, de méthode, vocabulaire et règle de signe), 13 suggestions de rigueur et de pédagogie. Aucun résultat numérique final faux relevé dans ce lot. Les figures PDF et toutes les réponses interactives ont été contrôlées. Les points déjà refusés dans SUIVI.md (conventions générales du rang initial, cas de racines éventuellement égales, hypothèses usuelles dans les rappels, conclusions du test médical et modélisation continue d'effectifs) ne sont pas réintroduits.

FIN DU RAPPORT
