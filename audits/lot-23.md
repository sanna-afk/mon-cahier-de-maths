# Lot 23

Date : 25 décembre 2026  
Commit de `main` relu : `c6b934a360f14a681cc9f06f2133ad3bb9f8c950`.  
Périmètre : 2de, chapitres 9 à 12. Consignes et SUIVI relus avant le lot. Lors du contrôle avant dépôt, main avait avancé à `43e9489e96c8329acf68e7157bf44dff99d8c658` ; la comparaison des commits ne montre qu'une modification dans le corrigé du chapitre 6, hors périmètre. SUIVI actualisé relu ; aucune remarque du présent lot n'y est déjà traitée.

## Fichiers réellement ouverts

Méthode 3 : fichiers PDF obtenus par le connecteur GitHub au commit indiqué, décodés depuis le base64, identifiants Git des fichiers vérifiés, texte extrait page par page et PDF rendus pour la vérification visuelle. Les tableaux, symboles, figures, graphiques et corrigés ont été confrontés aux calculs, et pas seulement à la version texte de secours.

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total pages |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 2de/ch09 | 3 | 1 | 1 | 10 | 2 | 1 | 1 | 19 |
| 2de/ch10 | 3 | 1 | 1 | 11 | 2 | 1 | 1 | 20 |
| 2de/ch11 | 3 | 1 | 2 | 10 | 2 | 1 | 1 | 20 |
| 2de/ch12 | 3 | 1 | 1 | 10 | 2 | 1 | 1 | 19 |
| Total | 12 | 4 | 5 | 41 | 8 | 4 | 4 | 78 |

28 PDF ouverts, aucune page manquante. Contrôles visuels notamment des racines et fractions du ch. 9, des diagrammes en boîte, histogrammes, nuages de points et courbe des fréquences cumulées du ch. 10, des droites graduées et bornes ouvertes/fermées du ch. 11, des droites représentatives, tableaux de signes, intersections et graphiques de tarifs du ch. 12.

Rubriques du site publié réellement ouvertes : `#2de-09-essentiel`, `#2de-09-point`, `#2de-10-essentiel`, `#2de-10-point`, `#2de-11-essentiel`, `#2de-11-point`, `#2de-12-essentiel`, `#2de-12-point`. Les 29 exemples essentiels et les 29 questions de bilan ont été vérifiés, toutes les réponses et tous les rappels disponibles ouverts ; les renvois vers les fiches et exercices ont été contrôlés. Les réponses d'essai du bilan ont été réinitialisées (état initial sans réponse). Le SHA de déploiement du site en ligne n'est pas attesté indépendamment du SHA des PDF.

## Chapitre 9 — Équations

### Erreurs certaines

Aucune erreur certaine relevée.

### Suggestions

Aucune.

## Chapitre 10 — Statistiques

### Erreurs certaines

Aucune erreur certaine relevée.

### Suggestions

Aucune.

## Chapitre 11 — Inégalités et inéquations

### Erreurs certaines

**2DE11-01 — Opérations indépendantes dans le corrigé, successives dans l'énoncé.**

- Fichiers : `2de/ch11/activite.pdf`, p. 1, « Je calcule avec une inégalité », questions 1 à 3 ; `2de/ch11/activite-corrige.pdf`, p. 1, mêmes questions.
- Énoncé exact, Q2 : « Multiplie les deux membres par 3, puis divise-les par 2. L'ordre est-il conservé ? » Q3 : « Multiplie les deux membres par −2, puis divise-les par −1. Que remarques-tu ? »
- Corrigé exact, Q2 : « −4 ÷ 2 = −2 et 6 ÷ 2 = 3 ». Q3 : « −4 ÷ (−1) = 4 et 6 ÷ (−1) = −6 », puis « 8 > −12 et 4 > −6. L'ordre est inversé. »
- Problème : en suivant littéralement la succession demandée, à partir de −4 < 6, Q2 donne −12 < 18 puis −6 < 9 ; Q3 donne 8 > −12 puis −8 < 12. Dans cette dernière question, les deux opérations successives inversent chacune l'ordre, donc l'ordre final est celui de départ. Le corrigé effectue en fait des opérations indépendantes à partir de −4 < 6, et ses calculs sont justes dans cette interprétation. Même ambiguïté à Q1 (« Ajoute 5 aux deux membres. Soustrais 10 aux deux membres. ») : l'opération indépendante donne −14 < −4 tandis que les opérations successives donnent −9 < 1.
- Correction proposée : conserver les calculs du corrigé et ajouter avant Q1 la consigne « Pour chaque opération, repars de l'inégalité −4 < 6. » Remplacer les formulations Q2 et Q3 avec « puis » par deux opérations explicitement indépendantes : « Multiplie les deux membres de −4 < 6 par 3. Repars de −4 < 6 et divise ses deux membres par 2. » Idem pour ×(−2) et ÷(−1). Si les opérations successives étaient intentionnelles, modifier au contraire le corrigé et sa conclusion.

### Suggestions

Aucune.

## Chapitre 12 — Fonctions affines

### Erreurs certaines

Aucune erreur certaine relevée dans les calculs, figures et exercices.

### Suggestions

**2DE12-01 — Préciser le cas d'une fonction constante dans la méthode de recherche du signe.**

- `2de/ch12/cours.pdf`, p. 2, « Je retiens », item 4 : « Pour le signe de mx + p, je cherche la valeur qui l'annule, puis je regarde le signe de m. »
- Même raccourci dans le rappel de la question 6 de « Je fais le point » : « On cherche la valeur qui annule mx + p, puis on utilise le signe de m. »
- Le cours inclut les fonctions constantes dans les fonctions affines. Lorsque m = 0 et p ≠ 0, aucune valeur n'annule mx + p ; lorsque m = p = 0, toutes les valeurs l'annulent. Les exercices sur les tableaux de signes portent bien ici sur des fonctions de coefficient directeur non nul.
- Proposition : « Si m ≠ 0, je cherche la valeur qui annule mx + p, puis je regarde le signe de m. Si m = 0, le signe de la fonction constante est celui de p sur ℝ. » Précision de portée plutôt qu'erreur sur les exercices.

**2DE12-02 — Rappeler la condition des abscisses distinctes dans l'exercice de programmation.**

- `2de/ch12/fiche2.pdf`, p. 1, ex. 8 : « Cette fonction reçoit a, f(a), b et f(b). Elle renvoie m et p. »
- `2de/ch12/corriges.pdf`, p. 7, ex. 8 : `m = (fb - fa) / (b - a)`.
- L'exemple et son résultat sont corrects. Le cours exige a ≠ b pour déterminer une fonction affine à partir de deux images. Dans un exercice de programmation autonome, le rappeler évite une division par zéro si les abscisses sont égales et explicite la condition d'unicité.
- Proposition : insérer « a et b sont deux réels différents » dans l'énoncé ; il n'est pas nécessaire de demander un traitement d'exception à ce niveau.

## Contrôle des réponses — calculs refaits

Les listes ci-dessous sont dans l'ordre des exercices ou questions. Les résultats intermédiaires sont indiqués lorsqu'ils permettent de vérifier le raisonnement. Les approximations sont cohérentes avec celles des corrigés.

### 2de ch. 9

- **Activité :** x = 7 donne 17 dans chacun des deux membres ; pour (x+5)(x−2), les essais −5, 0, 2 et 5 donnent 0, −10, 0 et 30, donc les zéros sont −5 et 2. Le côté positif d'un carré d'aire 25 est 5 ; x² = 25 donne ±5, x² = −25 n'a pas de solution dans ℝ. 12/x = 5 donne x = 2,4 ; aucun x non nul ne rend ce quotient nul.
- **Cours, exemples 1 à 10 :** 4 ; 2 ; {−1,5 ; 5} ; {0 ; 7} ; ±2√3 ; {−4 ; 2} ; 1,5 ; 6,5 (3 exclu) ; L = (P−2ℓ)/2 ; r = √(A/π). Applications : 3,5 ; {−6 ; 1,5} ; {0 ; 9} ; ±√11 et ±5 ; 6, et non la valeur exclue 1 ; h = 2A/b.
- **Fiche 1 et corrigés :** ex. 1 : 5, −2, −5. Ex. 2 : 7,5 ; 10 ; 11. Ex. 3 : ℝ puis ∅. Ex. 4 : 8 séances, 72 €. Ex. 5 : {−7 ; 4}, {−2 ; 5}, {0 ; 4,5}. Ex. 6 : {0 ; 6}, {−3 ; 0}, {0 ; 8}. Ex. 7 : {−2 ; −1}, {2,5 ; 9}. Ex. 8 : 0 et 2. Ex. 9 : produits 4 et 28 ; développement x²+x−6, solutions −3 et 2.
- **Fiche 2 et corrigés :** ex. 1 : ±7, ±√7, ∅, {0}. Ex. 2 : ±2√5, ±4, ∅. Ex. 3 : {−1 ; 7}, {−1−√5 ; −1+√5}, ∅. Ex. 4 : 4 s et √6 ≈ 2,4 s. Ex. 5 : 4, −2,5, 10,5, ∅. Ex. 6 : 3, 7, ∅ (2 interdit). Ex. 7 : {3} (−3 interdit). Ex. 8 : t = d/v ; h = V/(πr²) ; b = (S−2a)/3. Ex. 9 : v = √(2E/m) = 20 m/s = 72 km/h. Ex. 10 : (12+x)/(40+x), x = 10 (22/50).
- **Autoévaluation et Je fais le point (7 questions) :** −3 ; 5 places ; {−0,5 ; 8} ; {0 ; 12} ; ±√13, ∅, {−3 ; 7} ; 9 ; (M−b)/3.
- **L'essentiel (7 exemples) :** −3 ; 4 h ; {−9 ; 2,5} ; {−2 ; 0} ; ±√7, ∅, {−7 ; 5} ; −8/3 ; t = d/V.
- Renvois cohérents : fiche 1 ex. 1–3, 4 et 8, 5, 6/7/9 ; fiche 2 ex. 1–4, 5–7 et 10, 8 et 9.

### 2de ch. 10

- **Activité :** moyennes 10 ; sommes des écarts à la moyenne nulles ; variances 32 et 0,4 ; la seconde série est plus régulière. Avec la nouvelle valeur 40, moyenne 15 et médiane 10.
- **Cours :** moyenne 230/20 = 11,5 ; conversion 59 °F ; moyenne 8, variance 8 et écart type √8 ≈ 2,8, autre écart type √0,4 ≈ 0,6 ; min 3, Q1 = 5, médiane 10, Q3 = 14, max 20, écart interquartile 9. Classes de largeur 10, effectifs 8, 14, 12, 6, fréquences cumulées 20 %, 55 %, 85 %, 100 % ; moyenne estimée aux centres 19, médiane par interpolation 10+10×30/35 ≈ 18,6. Applications : 5,3 ; 40 ; moyenne 4, écart type √5 ≈ 2,2 ; médiane 7, Q1 = 3, Q3 = 9 ; environ 2,8, classe médiane [2 ; 4[ ; bus B plus rapide (7), bus A plus régulier (écart type 1).
- **Fiche 1 et corrigés :** ex. 1 : 45/25 = 1,8. Ex. 2 : 11,9 ; 42 ; 68. Ex. 3 : 216/9 = 24, médiane 23 ; après ajout, moyenne 26, médiane choisie 24, hausses respectives 2 et 1. Ex. 4 : 18. Ex. 5 : moyenne 6, variance 6,8, écart type ≈ 2,6. Ex. 6 : 4 ; 2,4 ; ≈ 1,5. Ex. 7 : moyennes 14, variances 1,2 et 46, écarts types ≈ 1,1 et 6,8. Ex. 8 : 16, √6,8 ; 12, √27,2 ≈ 5,2. Ex. 9 : moyenne (a+b+c)/3, racine de la somme des trois carrés d'écarts divisée par 3 ; test 7 et √6 ≈ 2,45. Ex. 10 : 12,2 et 13,4.
- **Fiche 2 et corrigés :** ex. 1 : médiane 12, Q1 8, Q3 16, écart 8. Ex. 2 : 38, 37, 39. Ex. 3 : A : 5/9/12/14/18, B : 7/10/11/13/15 ; écarts interquartiles 5 et 3, étendues 13 et 8, affirmation sur les valeurs ≥ 11 vérifiée. Ex. 4 : hauteurs des rectangles 5, 12, 18, 10, 5 ; moyenne estimée 2,46. Ex. 5 : fréquences cumulées 10, 34, 70, 90, 100 % ; classe [2 ; 3[, médiane ≈ 2+16/36 ≈ 2,4. Ex. 6 : effectifs 6, 15, 24, 12, 3, total 60, 25 %, moyenne 8820/60 = 147 g. Ex. 7 : A plus dispersée. Ex. 8 : neuf points, (5 ; 14), contre-exemple à une croissance systématique entre 6 h et 7 h. Ex. 9 : 8, 9, 10, 15, 18 et 8, 8, 10, 16, 18 : somme 60, médiane 10, étendue 10 dans les deux cas.
- **Autoévaluation et Je fais le point (7 questions) :** 11,7 ; 106 ; moyenne 5 et √2 ≈ 1,4 ; A ; médiane 7, Q1 = 4, Q3 = 10 ; 16 ; classe [10 ; 15[.
- **L'essentiel (7 exemples) :** 18,5 ; 36 ; moyenne 8 et √10 ≈ 3,2 ; la série au plus petit écart type ; médiane 9, Q1 = 6, Q3 = 12 ; 5,6 ; [20 ; 40[.
- Renvois cohérents : fiche 1 ex. 1/4/10, 2, 5/6/8, 7 avec fiche 2 ex. 7 ; fiche 2 ex. 1–3, 4 et 6, 5.
- Figures : ordre des cinq quantiles, longueurs des boîtes, hauteurs des rectangles et positions des points vérifiés ; la courbe cumulative passe bien par les fréquences attendues.

### 2de ch. 11

- **Activité :** résultats des opérations indépendantes : 1 < 11, −14 < −4 ; −12 < 18, −2 < 3 ; 8 > −12, 4 > −6. Voir 2DE11-01 pour la lecture successive. Tarifs : pour 5, 35 contre 50 ; pour 15, 105 contre 90 ; seuil x > 10, soit au moins 11, égalité 70 à x = 10. Pour les deux expressions x²+1 et 2x, les essais donnent 10/6, 1/0, 5/−4 ; la différence est (x−1)² ≥ 0 (égalité en 1).
- **Cours :** 5/6 > 7/9 (différence 1/18) ; x²+1 ≥ 2x ; [1 ; 17] ; [−9 ; −1] ; x < 3 ; x ≥ −3 ; ]−2 ; 4] ; ℝ et ∅ ; x > 25/3, soit au moins 9 ; 3^12/(8×3^10) = 9/8 > 1. Applications : 7/9 < 4/5 ; −5a+2 < −5b+2 ; −7 ≤ 2x−5 ≤ 1 ; x ≥ 3 ; x < −2 ; 10,5 km au maximum.
- **Fiche 1 et corrigés :** ex. 1 : 5/7 < 3/4, −7/3 < −2,3, 11/6 > 1,8. Ex. 2 : <, <, <, >, <, >. Ex. 3 : différence 2x−6, x > 3. Ex. 4 : x+3 ≤ 7, 5x ≤ 20, −x ≥ −4, −2x+1 ≥ −7. Ex. 5 : [−4 ; −1], [7 ; 16], [−10 ; −4], [−1 ; 2]. Ex. 6 : 11 < P < 11,4, donc 11,5 impossible. Ex. 7 : contre-exemple 0 ; x > −4. Ex. 8 : (a−b)² ≥ 0 (égalité a=b). Ex. 9 : 2,5, 2, 2,5 ; (x−1)²/x ≥ 0 sur x>0.
- **Fiche 2 et corrigés :** ex. 1 : x ≤ −3, x > 3, x ≤ −5, x < −6. Ex. 2 : x < 5, x ≥ −4, x ≥ −3. Ex. 3 : x < −5, x ≥ 6, x < 6,5. Ex. 4 : ℝ, ∅. Ex. 5 : [−2 ; 3[, [−1 ; 3[. Ex. 6 : x > 2 et x ≤ 6 ⇒ ]2 ; 6]. Ex. 7 : 9 entrées. Ex. 8 : ]0 ; 8]. Ex. 9 : moyenne (25+2x)/4, 13,5 ≤ x ≤ 20 ; maximum 16,25 (21,5 nécessaire mais impossible pour l'objectif supérieur). Ex. 10 : quotient 8/5 > 1 puis 49/50 < 1. Ex. 11 : hausses en valeur 1200 et 2250, en proportion 10 % et 5 %. Ex. 12 : n(n+2)/(n+1)² = 1−1/(n+1)² < 1. Ex. 13 : (8/9)^10 < 1.
- **Autoévaluation et Je fais le point (8 questions) :** 3/8 < 2/5 ; −4a+1 > −4b+1 ; −1 ≤ 5−2x ≤ 9 ; différence (x−3)² ; x > −4 ; [−2 ; 3[ ; 51 photos ; 25/24 > 1.
- **L'essentiel (8 exemples) :** 5/6 > 7/9 ; −2a+5 < −2b+5 ; −5 ≤ 7−3x ≤ 4 ; (x−5)² ≥ 0 ; x ≤ −2 ; ]2 ; 6] ; 13 séances ; +15 % contre +10 %.
- Renvois cohérents : fiche 1 ex. 1 et 3, 2/4/7, 5 et 6, 8 et 9 ; fiche 2 ex. 1–4, 5 et 6, 7–9, 10–13. Droites graduées vérifiées : sens des demi-droites, appartenance des bornes et intersection.

### 2de ch. 12

- **Activité :** tableaux f : 40, 55, 70, 100 ; g : 100, 95, 90, 80 ; f(x)=40+15x, g(x)=100−5x ; variations +15/+30 et −5/−10 sur les écarts considérés. Intersection (3 ; 85) par 20x=60 ; graphique cohérent.
- **Cours :** ex. 1 : m=−2, p=5 ; g non affine. Ex. 2 : 2x−1, −0,5x+2. Ex. 3 : 3x−5. Ex. 4 : zéro 3, signes −, 0, +. Ex. 5 : zéro 2, signes +, 0, −. Ex. 6 : égalité x=2 et dépassement pour x>2. Applications : (−2 ; 7), valeurs 5 et −3 ; m=2,5 ; −2x+2 ; fonction décroissante donc f(1,2)>f(1,3) ; zéro −3, signes −, 0, + ; 30x+40, 4 h.
- **Fiche 1 et corrigés :** ex. 1 : fonctions affines a (3 ; −5), c (−1 ; 4), d (2/3 ; 1/3), f (0 ; −7) ; b et e non affines. Ex. 2 : 6, −2, 8, antécédent −2. Ex. 3 : taux 3 et 3, puis 2 et 3 ; la première fonction peut être 3x+1, la seconde n'est pas affine. Ex. 4 : coordonnées (2 ; 1) cohérentes. Ex. 5 : 2x+1, −x+3, −2. Ex. 6 : 3x+2, −0,5x+6. Ex. 7 : 2x+1, f(10)=21 ≠20. Ex. 8 : T(h)=−6,5h+15 ; T(4)=−11 ; zéro 15/6,5 ≈ 2,3. Ex. 9 : 1,8x+32, égalité des températures à −40.
- **Fiche 2 et corrigés :** ex. 1 : croissante, décroissante, constante, décroissante. Ex. 2 : f(−3)>f(5), g(1,41)<g(√2) car 1,41²=1,9881<2. Ex. 3 : coefficients directeurs différents ; m=3, p=−6. Ex. 4 : zéros 4, 2, −2, 8 ; signes respectifs −0+, +0−, −0+, +0−. Ex. 5 : zéro 3 et +0−, exemple −2x+6. Ex. 6 : (2 ; 2), x≤2. Ex. 7 : h(t)=20−2t, 10 h, [0 ; 10], décroissante. Ex. 8 : m=(fb−fa)/(b−a), p=fa−m×a, résultat (3,0 ; −5,0) ; cf. 2DE12-02. Ex. 9 : tarifs A=1,5x, B=0,5x+12, C=30 ; A seul le moins cher pour x<12, B seul pour 12<x<36, C seul pour x>36 ; égalités en x=12 (18 €) et x=36 (30 €). A et C se coupent à 20, mais B y coûte 22 €, donc cette intersection ne change pas le minimum. Graphique en accord.
- **Autoévaluation et Je fais le point (7 questions) :** f affine (−1 ; 3), g non affine, h affine (0,25 ; 0) ; m=−3 ; −3x+4 ; 4x+1 ; décroissance donc f(−1)>f(4) ; zéro 3 et +0− ; x>4.
- **L'essentiel (7 exemples) :** f non affine, g (5 ; −4), h (0 ; −7) ; m=2 ; 3x−1 ; −2x+6 ; croissance donc f(−6)<f(−2) ; zéro −4 et −0+ ; x≤−3.
- Renvois cohérents : fiche 1 ex. 1 et 2, 3, 4 et 5, 6–9 ; fiche 2 ex. 1–3, 4 et 5, 6 et 9. Contrôle graphique des axes, ordonnées à l'origine, coefficients directeurs, zéros, sens des variations et intersections.

## Bilan

Une erreur certaine de cohérence entre énoncé et corrigé (2DE11-01), deux suggestions de précision (2DE12-01 et 2DE12-02). Aucun résultat erroné constaté dans les questionnaires en ligne, aucun mauvais renvoi relevé. Aucune modification du site ni de ses PDF proposée directement dans le dépôt : ce rapport seul est destiné à la branche audits-chatgpt.

FIN DU RAPPORT
