# Lot 25

Date : 25 décembre 2026  
Commit de `main` lu : `3447222ed9db0f07af2c498975015f5a004a31e0`  
Périmètre : seconde, chapitres 17 à 20. Consignes et SUIVI relus avant l'audit.

## Fichiers réellement ouverts

Tous les chemins ci-dessous sont relatifs à la racine du dépôt. Méthode 3 : téléchargement du PDF en base64 par le connecteur GitHub au SHA indiqué (après échec des méthodes de téléchargement direct), décodage, contrôle des SHA des blobs, comptage des pages, lecture du texte et rendu de toutes les pages. Les figures, tableaux, signes et arbres ont été examinés dans les rendus PDF, et pas uniquement par extraction du texte.

| Chapitre | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `2de/ch17/` | 3 | 1 | 1 | 10 | 2 | 1 | 1 | 19 |
| `2de/ch18/` | 3 | 1 | 1 | 11 | 2 | 1 | 2 | 21 |
| `2de/ch19/` | 2 | 1 | 1 | 12 | 2 | 1 | 1 | 20 |
| `2de/ch20/` | 3 | 1 | 2 | 11 | 2 | 1 | 1 | 21 |
| **Total** | **11** | **4** | **5** | **44** | **8** | **4** | **5** | **81** |

Chaque cellule est un PDF réellement ouvert et son nombre de pages (28 PDF). Les huit pages HTML suivantes ont également été ouvertes sur le site publié, avec une actualisation, navigation directe et lecture du contenu affiché ; ce ne sont pas des documents paginés :

| Chapitre | L'essentiel (exemples corrigés) | Je fais le point (réponses toutes ouvertes, rappels compris) |
|---|---|---|
| 17 | [2de-17-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#2de-17-essentiel), 7 | [2de-17-point](https://sanna-afk.github.io/mon-cahier-de-maths/#2de-17-point), 7/7 |
| 18 | [2de-18-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#2de-18-essentiel), 7 | [2de-18-point](https://sanna-afk.github.io/mon-cahier-de-maths/#2de-18-point), 7/7 |
| 19 | [2de-19-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#2de-19-essentiel), 7 | [2de-19-point](https://sanna-afk.github.io/mon-cahier-de-maths/#2de-19-point), 7/7 |
| 20 | [2de-20-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#2de-20-essentiel), 9 | [2de-20-point](https://sanna-afk.github.io/mon-cahier-de-maths/#2de-20-point), 9/9 |

Les 30 rappels sont intégrés dans les réponses et ont été lus. Aucun bouton d'indice distinct sur ces quatre rubriques. Tous les PDF demandés ont été vus ; aucune figure PDF non ouverte. Les exercices et les applications ont été résolus à nouveau. Les pages HTML sont celles effectivement servies par le site ; leur correspondance avec le SHA de main n'est pas attestée par un identifiant affiché. L'audit visuel concerne les pages rendues et les objets mathématiques, pas une batterie de tests sur toutes les tailles d'écran.

## 2de — chapitre 17 : Tableaux croisés et fréquences conditionnelles

### Erreurs certaines

**2DE17-01 — Une fréquence conditionnelle inversée n'est pas nécessairement différente.**
- `2de/ch17/cours.pdf`, p. 2, « Je retiens », ligne 3 : « La fréquence de B parmi A n'est pas la fréquence de A parmi B. »
- `#2de-17-point`, question 4, petit rappel : « L'effectif du groupe étudié est le dénominateur. La fréquence de B parmi A n'est pas la fréquence de A parmi B. »
- Problème : c'est une affirmation générale de non-égalité, alors que si les groupes A et B ont le même effectif non nul, les deux quotients ont le même numérateur et le même dénominateur. Par exemple 10 personnes dans A, 10 dans B, 4 dans les deux : 40 % dans chaque sens. Les divisions ne portent pas nécessairement sur les mêmes groupes, mais les valeurs peuvent coïncider. Le cours p. 1 et le corrigé de l'activité p. 1 indiquent déjà correctement « en général différentes ».
- Correction : remplacer dans les deux emplacements fautifs par « La fréquence de B parmi A et celle de A parmi B sont en général différentes : il faut identifier le groupe de référence. Elles peuvent cependant être égales. »

### Suggestions

**2DE17-02 — Garder la même unité statistique.** `fiche1.pdf`, p. 1, ex. 8 : « Une boutique a servi 500 clients. » puis « Parmi les achats retournés, quelle est la part des achats en ligne ? » ; `corriges.pdf`, p. 4 : « Le groupe étudié est formé des 80 achats retournés. » Les effectifs de départ comptent des clients, pas explicitement des achats ; un client pourrait faire plusieurs achats. Préciser « Chaque client a effectué un seul achat » ou compter systématiquement les clients, y compris dans les titres du tableau et la question b (« Parmi les clients ayant retourné leur achat, quelle part avait acheté en ligne ? »). Le calcul 66/80 = 82,5 % reste correct avec cette précision.

**2DE17-03 — Paradoxe de Simpson : distinguer taux observé et qualité intrinsèque.** `fiche2.pdf`, p. 1, ex. 8 : « Quel hôpital choisir ? » ; `corriges.pdf`, p. 8 : « L'hôpital A est meilleur pour chaque type de cas, mais il paraît moins bon quand on réunit tous les cas. » Les données comparent les fréquences observées dans deux groupes, pas une qualité causale du soin. Préférer « Le taux de guérison observé est plus élevé à l'hôpital A pour chacun des deux types de cas, mais la fréquence globale est plus élevée à l'hôpital B. » Très bon exemple du paradoxe, à conserver.

### Contrôle des réponses

- Activité : tableau (cantine/pas cantine ; bus/autre) : (54,36 ; 6,24), totaux 90/30 et 60/60, total 120 ; 60 %, 90 %, 20 %. La conclusion « lié » ne prétend pas démontrer une causalité.
- Cours : 75 % cantine et 50 % bus ; 54/90 = 60 %, 54/60 = 90 %, 6/30 = 20 %. Commandes : (27,33 ; 14,126), totaux 60/140 et 41/159, total 200. OU : 90 + 60 − 54 = 96.
- Fiche 1 : ex. 1 : 45, 110, 120 adultes, 50 adultes en natation ; ex. 2 : (72,38 ; 78,62) ; ex. 3 : (96,144 ; 72,88), total 400 ; ex. 4 : 60 %, 26,7 % ; ex. 5 : 65,5 %, 48 % ; ex. 6 : 25 %, 56,25 %, 15 % ; ex. 7 : 156/240 = 65 %, 126/180 = 70 % ; ex. 8 : (66,154 ; 14,266), total 500, 66/80 = 82,5 % sous l'hypothèse explicitée ci-dessus ; ex. 9 : 15, (15,10 ; 21,14), 36/60 = 60 %.
- Fiche 2 : ex. 1 : (18 %,42 % ; 12 %,28 %), 30 % dans chaque groupe ; ex. 2 : 203/325 ≈ 62,5 %, 118/285 ≈ 41,4 %, 178/706 ≈ 25,2 %, 203/499 ≈ 40,7 % (données de l'exercice, non vérifiées comme données historiques) ; ex. 3 : vrai, faux, vrai (55 %, 68,75 %, 25 %) ; ex. 4 : Cem/Finn ; tous sauf Eva ; Béa/Dina/Eva/Gina ; Dina/Gina ; ex. 5 : (2,1 ; 2,3) ; ex. 6 : 2, conditions Python correctes, 7 si OU ; ex. 7 : (30,50 ; 35,35), 115, 37,5 % ; ex. 8 : 76,25 % et 82,5 %, puis 95 % contre 90 %, 70 % contre 60 %.
- Applications : (18,27 ; 14,21), 40 %, 40 %, 56,25 %, 40 % pour les deux groupes, 59.
- Autoévaluation et Je fais le point : 24 ; 44,4 % ; 48 % et 40 % ; 25 % et 40 % ; 18 ; 40 % ; 53 et 7. Calculs justes, rappel Q4 à corriger (2DE17-01).
- L'essentiel : 42 ; 41,7 % ; 40 % et 44 % ; 40 % et 62,5 % ; 12 ; 45 % ; 65 et 15. Renvois cohérents.
- Visuel : tableaux lisibles, intitulés et marges alignés, aucun total ou chiffre mal placé constaté.

## 2de — chapitre 18 : Droites du plan

### Erreurs certaines

Aucune erreur de calcul ou de figure certaine relevée.

### Suggestions

**2DE18-01 — Méthode d'intersection : le cas des droites verticales.** `cours.pdf`, p. 2, dernière phrase du §4 : « Si les droites sont données par des équations cartésiennes, je peux d'abord isoler y dans chaque équation. » Impossible d'isoler y lorsque le coefficient de y est nul. Le cours a déjà correctement introduit les droites verticales. Écrire « Lorsque les coefficients de y sont non nuls, je peux d'abord isoler y dans chaque équation. Si l'une est de la forme x = k, je remplace x par k dans l'équation de l'autre droite. » Pour deux droites verticales, comparer leurs constantes.

**2DE18-02 — Hypothèse des coefficients non simultanément nuls.** `activite-corrige.pdf`, p. 2, À retenir : « Une équation cartésienne d'une droite s'écrit ax + by + c = 0. » Le cours p. 1 formule exactement la restriction « a et b ne sont pas tous les deux nuls ». La rappeler dans ce résumé et dans le petit rappel de `#2de-18-point`, Q1 (« ax + by + c = 0 : (−b ; a) est un vecteur directeur. »), pour que le vecteur directeur soit bien non nul.

**2DE18-03 — Précondition dans la fonction Python.** `fiche2.pdf`, p. 1, ex. 7 : « Recopie et complète cette fonction, qui renvoie la pente et l'ordonnée à l'origine de la droite (AB). » ; `corriges.pdf`, p. 8, test `if xA == xB:` puis `return "pas de pente"`. La fonction est correcte pour deux points distincts (hypothèse du cours). Si A = B, il n'existe pas de droite unique (AB), et le message serait trompeur. Ajouter à l'énoncé « A et B sont deux points distincts » ou traiter le cas séparément. Ne pas compliquer le programme si la précondition est ajoutée.

### Contrôle des réponses

- Activité : AB = (3 ; 2), AC = (6 ; 4), AE = (−3 ; −2), AF = (2 ; 1) ; déterminants 0, 0, −1 ; d : 2x − 3y + 4 = 0 ; G oui, H non (résidu 2) ; y = 2x/3 + 4/3.
- Cours : exemples 2x − 3y + 4 = 0 ; y = 2x − 1 ; y = −1,5x + 4 ; intersection (3 ; 3). Les tracés des exemples 1, 2 et 4 correspondent aux coordonnées et pentes.
- Fiche 1 : ex. 1 : (1 ; 2), (2 ; −1), (0 ; 1) lus sur le graphique ; ex. 2 : (2 ; 3), (−4 ; 1), (1 ; −3), (0 ; 1) ; ex. 3 : oui, non, oui, y = 6 ; ex. 4 : 5x − 2y + 1 = 0, x + 3y − 1 = 0, x = 4 ; ex. 5 : 2x − y = 0, x + 2y − 5 = 0 ; ex. 6 : y = 2x + 3, y = −x/3 + 3, x = −2 ; ex. 7 : y = 3x − 1, y = −x/2 + 4, x = 3 ; ex. 8 : y = x/2 + 1 et y = −2x + 4 (lecture correcte des tracés) ; ex. 9 : I(2 ; 0), J(3 ; 3), (AI) : 5x + 2y − 10 = 0, (BJ) : 4x − 5y + 3 = 0, G(4/3 ; 5/3), centre de gravité.
- Fiche 2 : ex. 1 : parallèles distinctes, sécantes, sécantes, confondues (donc parallèles selon la convention du cours) ; ex. 2 : déterminants 0 et −1 ; ex. 3 : y = 3x − 7, 2x + 5y − 22 = 0 ; ex. 4 : (2 ; 3), (2 ; 2) ; ex. 5 : (3 ; 2) ; ex. 6 : A(4 ; 0), B(0 ; 3), aire 6, AB = 5 ; ex. 7 : (3.0, −1.0), « pas de pente » pour une verticale ; ex. 8 : yA = 1,6x + 2,5, yB = 1,3x + 4, (5 ; 10,5), A avant 5 km, B après ; ex. 9 : y = x − 1 et y = −2x + 5, K(2 ; 1), toutes les droites de la famille passent par K, x = 2 est la verticale exclue.
- Applications : (3 ; 5), 4x − y − 7 = 0, y = −3x + 4, y = 2x + 6, parallèles (pente 4), (3 ; 7).
- Autoévaluation et Je fais le point : (−3 ; 4), (1 ; −5) ; A oui B non ; 7x − 2y − 19 = 0 ; y = −3x + 10 ; parallèles (pente 3) ; y = −2x + 11 ; (3 ; 7).
- L'essentiel : (5 ; 2), (1 ; 3) ; A oui B non ; −2x − 3y + 10 = 0 ; y = 2x + 5 ; sécantes (−2 et 2) ; y = 4x + 11 ; (−3 ; 1). Renvois concordants.
- Visuel : repères, droites verticales, vecteurs et déterminants relus ; les tracés et coordonnées pertinentes des figures sont compatibles. Le triangle du corrigé ex. 6 figure correctement A sur l'axe horizontal et B sur l'axe vertical.

## 2de — chapitre 19 : Signe d'un produit et d'un quotient

### Erreurs certaines

Aucune erreur de résultat, d'intervalle ni de tableau de signes constatée.

### Suggestions

**2DE19-01 — Cas constant dans le rappel sur les expressions affines.** `cours.pdf`, p. 1, §1 : « m est un nombre non nul. L'expression mx + p s'annule pour une seule valeur de x. » Le rappel est juste avec l'hypothèse écrite ; il ne couvre pas les facteurs constants (par exemple le numérateur 4 de la fiche 2, ex. 3c). Le rappel de `#2de-19-point`, Q1, n'évoque aussi que m > 0 et m < 0. Ajouter éventuellement « Si m = 0, l'expression est constante et a le signe de p (elle est nulle partout si p = 0). » Aucun résultat n'est faux actuellement.

### Contrôle des réponses

- Activité : A = (x − 2)(5 − x) a les signes −, −, 0, +, +, 0, − aux valeurs −1, 0, 2, 3, 4, 5, 8. Positif strictement sur ]2 ; 5[, négatif strictement à l'extérieur ; le quotient B a le même signe sur son domaine, 5 interdit.
- Cours : produit (x − 2)(−2x + 8) signes − + −, zéros 2 et 4 ; S = [2 ; 4] ; x² > 3x : ]−∞ ; 0[ ∪ ]3 ; +∞[ ; (x+1)/(x−3) ≤ 0 : [−1 ; 3[ ; dernière inéquation : ]−2 ; 1[.
- Fiche 1 : ex. 1 : zéros 2,4,−2, signes −+, +−, −+ ; ex. 2 : f(0) négatif, f(2) positif, zéros −3,1,4, f>0 : ]−∞ ; −3[ ∪ ]1 ; 4[, f≤0 : [−3 ; 1] ∪ [4 ; +∞[ ; ex. 3 : zéros 1 et 5, −3 et 3, −4 et 0, signes +−+, −+−, −+− ; ex. 4 : ]−2 ; 7[, [−1 ; 4], ]−∞ ; 1/3[ ∪ ]2 ; +∞[ ; ex. 5 : ℝ, ℝ privé de 5, ]−∞ ; −1[ ∪ ]−1 ; 2[ ; ex. 6 : ]−∞ ; 0[ ∪ ]4 ; +∞[, [−3 ; 3], ]−5 ; 3[ ; ex. 7 : à x=−3, 4 > −3 ; S=]−∞ ; −2[ ∪ ]4 ; +∞[ ; ex. 8 : A=x(10−x), A−21=(x−3)(7−x), [3 ; 7] ; ex. 9 : x(x−1)(x+1), signes −+−+, ]−1 ; 0[ ∪ ]1 ; +∞[.
- Fiche 2 : ex. 1 : interdit 4 et zéro −1, interdit −3 sans zéro, aucun interdit et zéro 3 ; ex. 2 : zéro 2/interdit −3 (signes +−+) et zéro 5/interdit 2 (−+−) ; ex. 3 : [−1 ; 6[, ]−2 ; 3[, ]−∞ ; 1[ ; ex. 4 : ]1 ; 7], ]−∞ ; 0[ ∪ ]1/3 ; +∞[ ; ex. 5 : −1 n'est pas solution, ]0 ; 3[ ; ex. 6 : coût moyen (150+2x)/x, x≥50 ; ex. 7 : ]−2 ; 0] ∪ [3 ; +∞[ ; ex. 8 : interdit, −, 0, + ; ex. 9 : x−1/x=(x−1)(x+1)/x pour x≠0, signes −+−+ ; intersections (−1 ; −1) et (1 ; 1), positions relatives correctes.
- Applications : zéro 3, signes +− ; zéros −1 et 4, signes −+− ; [−2 ; 3] ; ]0 ; 6[ ; zéro 5/interdit −2, signes +−+ ; ]2 ; 5].
- Autoévaluation et Je fais le point : x<4 ; ]−5 ; 1[ ; ]−∞ ; 0] ∪ [7 ; +∞[ ; interdit −5 et zéro 8 ; ]−1 ; 4] ; ]0 ; 3[ ; ]−∞ ; 0[ ∪ ]5 ; +∞[.
- L'essentiel : x<−4 ; [−2 ; 3] ; ]−4 ; 4[ ; interdit 5 et zéro −2 ; ]−∞ ; −6[ ∪ ]2 ; +∞[ ; [−1 ; 1[ ; ]0 ; 3[. Renvois appropriés.
- Visuel : distinction entre le zéro et la double barre aux valeurs interdites correctement rendue dans les tableaux de quotients ; la droite et l'hyperbole sont tracées conformément à leur sens de variation et leurs intersections. Aucun défaut de lisibilité constaté.

## 2de — chapitre 20 : Probabilités et probabilités conditionnelles

### Erreurs certaines

**2DE20-01 — Des probabilités conditionnelles inversées peuvent être égales.** `cours.pdf`, p. 3, « Je retiens », ligne 3 : « P_A(B) n'est pas P_B(A) : je cherche toujours l'événement qui est déjà réalisé. » (indices retranscrits en texte). Si A et B ont la même probabilité non nulle, les deux probabilités conditionnelles sont égales, puisque leur numérateur P(A ∩ B) est identique. Exemple : P(A) = P(B) = 0,5 et P(A ∩ B) = 0,25, alors P_A(B) = P_B(A) = 0,5. Le cours p. 2 et le corrigé de l'activité utilisent correctement « en général différentes ». Corriger la ligne 3 : « P_A(B) et P_B(A) sont en général différentes, mais peuvent être égales. Je repère toujours l'événement dont on sait qu'il est réalisé. » Même correction conceptuelle que 2DE17-01.

**2DE20-02 — L'équiprobabilité de couples de dés nécessite une hypothèse.** `corriges.pdf`, p. 1, fiche 1 ex. 3 b : « Les dés sont équilibrés, donc toutes les cases ont la même probabilité. » ; p. 4, fiche 1 ex. 9 a : « Les dés sont équilibrés, donc elles ont la même probabilité. » ; p. 9, fiche 2 ex. 12 a : « Il y a 36 issues, toutes équiprobables. » Les énoncés (fiche 1 p. 1 ex. 3 et 9 ; fiche 2 p. 2 ex. 12) précisent des dés « équilibrés », mais pas le modèle conjoint. Chaque dé équilibré séparément ne suffit pas à déduire que les couples ont la même probabilité : on pourrait avoir deux résultats toujours identiques, chacun uniforme. À distinguer des cas dépendants (tirages sans remise) enseignés ici. Sans introduire de théorie hors du programme, ajouter dans les trois énoncés « On suppose que tous les couples de résultats sont équiprobables », ou « les deux lancers n'influencent pas l'un l'autre ». Dans les corrigés, remplacer « donc » par le rappel de cette hypothèse. Les calculs numériques sont corrects dans le modèle usuel. La remarque 4E19-02 refusée pour le niveau 4e n'est pas reprise pour ce niveau : ici c'est spécifiquement l'implication sur la loi conjointe, dans un chapitre de seconde portant sur les probabilités conditionnelles et les couples.

**2DE20-03 — Le jeu des trois portes : préciser le choix initial au hasard.** `fiche2.pdf`, p. 1, ex. 9 : « Une voiture est cachée derrière une porte, une chèvre derrière chacune des deux autres. Le joueur choisit une porte. » Le corrigé `corriges.pdf`, p. 9, ex. 9 a, ajoute « Le joueur choisit au hasard. » C'est une hypothèse déterminante, absente de l'énoncé. Sans choix uniforme indépendant de la position de la voiture (ou position de la voiture uniformément tirée et inconnue du joueur), la probabilité initiale n'est pas déterminée par les trois portes seules. Modifier l'énoncé : « Le joueur choisit au hasard, avec la même probabilité chacune des trois portes, sans savoir où est la voiture. » L'animateur ouvre déjà dans l'énoncé une autre porte avec une chèvre et laisse le choix de changer. Ainsi le passage de 1/3 à 2/3 est justifié, sans changer l'exercice.

### Suggestions

**2DE20-04 — Loi des grands nombres, ne pas transformer une estimation en garantie.** `cours.pdf`, p. 1, §3 : « Quand on répète une expérience un très grand nombre de fois, la fréquence d'un événement est, sauf exception, proche de sa probabilité. » Bonne intuition et réserve déjà présente. Pour plus de précision : « Lorsqu'on répète une même expérience dans les mêmes conditions, sans que les essais s'influencent, la fréquence d'un événement tend à se rapprocher de sa probabilité lorsque le nombre d'essais augmente. » Dans `corriges.pdf`, p. 3, fiche 1 ex. 7 b : « La série de 10 000 lancers est la plus fiable. » ; `autoeval.pdf`, p. 2, Q3 et les deux rubriques en ligne Q/exemple 3 : « Le nombre de lancers est très grand : la fréquence est proche de la probabilité. » ; petit rappel de Je fais le point Q3 : « Quand on répète une expérience un très grand nombre de fois, la fréquence d'un événement est proche de sa probabilité. » Rappeler la nature d'estimation (« une longue série donne en général une estimation plus précise ; on estime ici p à 0,25 / 0,60 »), pas une certitude pour une série donnée. Même remarque pour le résultat de la simulation `deux_faces(100000)` de la fiche 1 ex. 8 : « renvoie un nombre proche de 0,25 » → « renvoie généralement un nombre proche de 0,25 ». Les valeurs attendues restent inchangées.

**2DE20-05 — Simulation : une fréquence peut se répéter.** `cours.pdf`, p. 1, exemple 2 : « Elle change à chaque essai. » Une fréquence issue d'une simulation aléatoire peut très bien être identique lors de deux exécutions. Remplacer par « Elle peut varier d'un essai à l'autre. »

**2DE20-06 — Arbre pondéré : additionner les probabilités, pas les branches.** `#2de-20-point`, Q6, petit rappel : « La somme des branches issues d'un même point est 1. » Une branche est un segment de l'arbre ; c'est la somme de leurs probabilités (poids) qui vaut 1. Reprendre le vocabulaire du cours p. 2 : « La somme des probabilités des branches issues d'un même nœud est 1. » Le calcul demandé donne bien 0,28.

**2DE20-07 — Interprétation d'un test : rester dans le cadre du modèle.** `corriges.pdf`, p. 8, fiche 2 ex. 7 b et c : « Il faut faire un second examen. » et « Un test négatif est très rassurant. » Les chiffres fictifs permettent seulement de calculer les probabilités conditionnelles du modèle ; ils ne permettent pas de prescrire une conduite médicale. Préférer « Dans cette population fictive, parmi les personnes testées positives, la plupart ne sont pas malades » et « Dans ce modèle, la probabilité de ne pas être malade sachant que le test est négatif est proche de 0,999, sans être égale à 1. » Conserver tous les calculs.

### Contrôle des réponses

- Activité : tableau (malades/non malades ; positif/négatif) (90,10 ; 495,9 405), totaux 100/9 900 et 585/9 415 ; P_M(T)=0,9 ; P_T(M)=90/585=2/13≈0,154.
- Cours : exemple 1 P(A)=1/2, P(B)=1/3, intersection 1/6, réunion 2/3 ; exemple 2 fréquence attendue ≈1/6 ; exemple 3 0,6 et 0,9 ; ex. 4 0,24 et 0,07 ; ex. 5 0,154 ; ex. 6 cardinaux 3 et 7.
- Fiche 1 : ex. 1 : 1/4, 3/8, 1/2 ; ex. 2 : 0,3 ; 0,6 ; 0,45 ; ex. 3 : table des sommes 2 à 8, 4/16 et 3/16 dans le modèle équiprobable ; ex. 4 : 0,65 ; 5/8 ; 7/8 ; ex. 5 : 1/4, 1/8, 1/32, 11/32 ; ex. 6 : 0,2 et 0,3 ; ex. 7 : 0,7 ; 0,62 ; 0,604 ; 0,5987 ; estimation ≈0,6 ; ex. 8 : quatre couples, un favorable, 1/4, code correct ; ex. 9 : 36 couples, 25/36, 11/36 (modèle usuel), correction du double comptage exacte.
- Fiche 2 : ex. 1 : 0,4 ; 0,3 ; 0,75 ; 4/7 ; ex. 2 : 0,25 ; 0,5 ; ex. 3 : 0,3 ; 0,6 ; 0,45 ; 0,18 ; 0,4 ; ex. 4 : branches 0,4/0,6, 0,7/0,3, 0,1/0,9, produits 0,28 et 0,54 ; ex. 5 : 5/8–3/8, 4/7–3/7, 5/7–2/7 ; P(deux gagnants)=5/14 ; P(au moins un)=25/28 ; ex. 6 : 0,4/0,6, 0,95/0,05, 0,02/0,98 ; P(non spam bloqué)=0,012 ; ex. 7 : (190,10 ; 980,8 820), colonnes 1 170 et 8 830 ; 190/1 170≈0,162 et 8 820/8 830≈0,999 ; ex. 8 : (2 850,150 ; 700,6 300), 3 550 et 6 450, 2 850/3 550≈0,803 ; ex. 9 : 1/3 et 2/3 (avec choix uniforme) ; ex. 10 : B={2,4,6,8,10}, A∩B={6}, A∪B={2,3,4,6,8,9,10}, complémentaire de B={1,3,5,7,9}, 3+5−1=7 ; ex. 11 : six couples plat/dessert ; ex. 12 : 36 couples, six sommes 7, 1/6 et 5/6 (équiprobabilité).
- Applications : 0,15 ; 0,3 et 0,9 ; 0,7 ; arbre (0,2/0,8 ; 0,6/0,4 ; 0,3/0,7), 0,12 ; sensibilité 0,9 et spécificité 0,97 ; 45/140≈0,321.
- Autoévaluation et Je fais le point : 3/20 ; 0,75 et 0,75 ; 0,2508≈0,25 ; P_A(B)=0,25 ; P_A(C)=0,7 ; P(A contraire ∩ B)=0,28 ; 18/67≈0,27 ; cardinaux 3 et 9 ; 12 couples, exemples valides.
- L'essentiel : 1/3 ; 0,55 et 0,75 ; 0,602≈0,6 ; 0,3 ; P_I(S)=0,45 ; 0,09 ; 46/150≈0,31 ; Card(A∪B)=10 ; 16 couples. Les renvois vers les exercices sont cohérents.
- Visuel : arbres pondérés du cours, de la fiche 2 et du corrigé (branches, valeurs, compléments) corrects ; tableaux d'effectifs équilibrés, barres de complément, fractions et indices présents. Pas de figure fausse ni de notation illisible relevée.

## Synthèse pour la correction

4 erreurs certaines (dont une hypothèse à expliciter pour les couples de dés, et une pour le jeu des portes), 10 suggestions. Les deux affirmations de non-égalité des fréquences/probabilités conditionnelles sont prioritaires, et celle sur les fréquences apparaît aussi dans le rappel en ligne. Les résultats numériques sont corrects sous les hypothèses usuelles signalées ; pas d'erreur de figure constatée. Ne pas retoucher les choix de l'autrice sur la disposition ou les espaces blancs. Corriger les sources et les déclinaisons en ligne correspondantes ; aucun changement direct au site n'a été effectué par cet audit.

FIN DU RAPPORT
