# Relecture indépendante — générateurs de 6e

**27 décembre 2026 — lot non publié.** Dépôt `sanna-afk/mon-cahier-de-maths`, branche `chatgpt-generateurs`, état initial `3ff28a50779bad419a2e351366c0bc2c5f569596`. Périmètre : 39 savoir-faire, 19 chapitres, uniquement 6e.

**Mise à jour :** ce document conserve la trace historique de la première relecture. Le [bilan complémentaire](AUDIT_COMPLEMENTAIRE.md) décrit les neuf générateurs améliorés ensuite, leur alignement avec les cours PDF, les nouveaux tests et les points encore ouverts. Pour l'état actuel, lire les deux bilans ; le test mobile réel demeure à faire.

## Résumé

- **195/195** réponses recalculées depuis les seuls énoncés et formules du lot initial, avant consultation des réponses stockées (5 tirages par savoir-faire ; difficultés 0, 1, 2, 1, 2). Aucun écart numérique ni de choix. Les réponses équivalentes sont acceptées.
- 8 tirages supplémentaires refaits pour écarter les doublons aléatoires : **8/8** concordants. Ainsi les cinq énoncés retenus par savoir-faire sont distincts.
- Après corrections : **195/195** réponses indépendantes (les énoncés modifiés ont été recalculés) ; **117 000/117 000** tirages du test existant et **117/117** parcours DOM simulés réussis.
- Aucune division par zéro, aucun choix à plusieurs valeurs correctes ; aucune invocation réseau ajoutée. Pas d'énoncé faisant référence à une couleur.
- **Un écart certain au cadre de calcul officiel**, plusieurs lacunes avérées de formulation/correction et d'affichage statique, détaillés ci-dessous.
- **Rendu réel sur téléphone non validé** : le binaire Chromium est absent et le navigateur distant ne peut atteindre le serveur local. Aucun résultat de rendu ni capture réelle ne peut être revendiqué. Un test de navigateur a été préparé, mais il reste à exécuter. Ne pas publier avant cette vérification.

## Référence du programme

Arrêté du 10 avril 2025, BO n°16 du 17 avril 2025, applicable en 6e depuis 2025–2026 : [arrêté](https://www.education.gouv.fr/bo/2025/Hebdo16/MENE2504620A), [annexe mathématiques du cycle 3](https://www.education.gouv.fr/sites/default/files/programme-de-math-matiques-pour-le-cycle-3-439827.pdf). [Éduscol](https://eduscol.education.gouv.fr/5712/ressources-d-accompagnement-du-programme-de-mathematiques-au-cycle-3) confirme la mise en œuvre du programme de cycle 3. C'est le texte officiel en vigueur identifié à la date de relecture pour 2027–2028, sous réserve d'une modification ultérieure. Les pages de l'annexe ci-dessous sont comptées à partir de la première page du PDF (p. 1).

Référence locale supplémentaire : `index.html` à l'état `8cf94427a9ac72cde6b8d9d659bf857fa6a03ad7`, exercices des chapitres 16, 18 et 19, lus en consultation seule. Les 39 exercices ne prétendent pas couvrir chaque capacité de chaque chapitre.

## Erreurs certaines et corrections apportées

| Savoir-faire / fichier | Avant | Correction |
|---|---|---|
| Division décimale | `b=r.int(2,9+d)` ; les tirages 6,7 ÷ 10 et 0,46 ÷ 10 sont possibles, ainsi que des diviseurs 11. | Diviseur limité à 2–9, conformément à l'objectif du BO p. 14 (diviser par un entier non nul inférieur à 10). Le test impose cette borne. La division par 10 reste travaillée dans le chapitre des changements de rang. |
| Comparaison | Le symbole = était toujours proposé, mais impossible à obtenir : l'écart était nécessairement non nul. Explication générique sans chiffres comparés. | Trois relations possibles et égalité avec zéro final ; réponse argumentée à partir des parties entières ou du premier chiffre différent. Test de couverture des trois choix. |
| Rang d'un chiffre | « quelle est la valeur du chiffre des dixièmes ? » peut être compris comme donner le chiffre et non sa valeur. | Consigne explicite distinguant chiffre et valeur représentée. |
| Fraction → décimal | « Quel nombre est représenté par cette fraction ? » n'identifiait pas l'écriture recherchée ; la correction la donnait directement après une division, parfois par 20/25. | Demander l'écriture décimale ; détailler le passage à un dénominateur 10, 100 ou 1 000. Les réponses rationnellement équivalentes restent acceptées conformément au cahier des charges (la consigne n'est donc pas un test de forme strict). |
| Multiplication par 10… | Le titre ne mentionnait pas les facteurs 1 000 et 0,001 générés ; « Multiplier par 100 revient à multiplier par 100 » était tautologique. | Titre exact et explication par changement de rang/valeur des chiffres. |
| Partage, somme de fractions, probabilité | Le corrigé pouvait s'arrêter à une fraction non réduite alors que la réponse affichée était simplifiée (ex. 3/9 puis 1/3 sans justification). | Étape de simplification explicite si nécessaire ; pour la somme, calcul du numérateur et conservation du dénominateur séparés. Pas d'obligation de donner une fraction irréductible. |
| Horaire d'arrivée | L'horaire de départ était converti en minutes sans calcul apparent. | Calcul explicite heures × 60 + minutes, avant addition. |
| Échelle | Indice contenait une expression abstraite non substituée (1/k, k cm) et non délimitée. | Échelle et correspondance numériques du tirage dans l'indice ; expressions insécables. |
| Constructibilité du triangle | Comparaison numérique seule ; le BO p. 23 attend une activité de construction au compas plutôt que l'apprentissage formel d'une inégalité. | Énoncé conservé car conforme à un exercice du site ; correction ancrée dans deux cercles au compas (intersection, tangence, absence d'intersection). |
| Volume du pavé | Calcul par aire de base × hauteur, sans le lien avec les cubes unités qui constitue le cœur du nouveau programme. | Correction par le dénombrement des cubes de 1 cm³ et des couches. |
| Volume et contenance | La correspondance 1 dm³ = 1 L était implicitement supposée connue. | Relation fournie dès l'énoncé, ce qui en fait une application de données fournies ; voir doute ci-dessous. |
| Affichage | L'expression longue en bloc était centrée, avec risque de début inaccessible lorsqu'elle dépasse la largeur ; les expressions fractionnaires nécessitaient un cadre insécable explicite. | Un conteneur interne de largeur naturelle, sans retour à la ligne, centré lorsqu'il tient et défilable à partir de son début sinon. Vérification statique uniquement. |

Les autres corrections ont été jugées suffisantes pour la tâche proposée. Les calculs ont été vérifiés à partir des énoncés, et les étapes génériques relues dans le code ; le test massif existant vérifie la réponse et les domaines mais **ne démontre pas à lui seul** la validité de chaque phrase de correction.

## Doutes et limites à soumettre à Claude

1. **Contenance** : le chapitre de 6e du site contient déjà un exemple de conversion cm³ → litres. L'annexe 2025 (p. 20) met toutefois explicitement l'accent sur le cm³ et la détermination/comparaison de volumes, pas sur la correspondance dm³/L en tant que connaissance exigible. Celle-ci est conservée comme application guidée, relation donnée. La conversion directe dm³ → L est très simple : Claude peut décider de la remplacer par un dénombrement de cubes ou une conversion guidée cm³ → L si une conformité strictement limitée aux objectifs explicites est souhaitée.
2. **Triangle** : l'étude de la possibilité d'une construction est bien dans le BO p. 23 et dans le chapitre 16 du site. L'énoncé ne requiert pas le nom ou l'énoncé formel d'un théorème ; la correction a été rapprochée du compas. Une figure réelle serait un complément utile mais n'a pas été ajoutée.
3. **Fréquence** : approche fréquentiste explicitement présente p. 26, mais le mot « fréquence » n'est pas posé comme définition autonome. Le calcul du rapport et la distinction avec la probabilité sont utiles, avec une comparaison à la probabilité théorique à travailler dans le cours. Des résultats très déséquilibrés sont possibles dans les simulations du tirage ; ils sont rares avec une pièce équilibrée, ce que l'énoncé ne suppose pas.
4. **Diversité et difficulté** : difficulté parfois réduite à des variations de valeurs, en particulier types d'angles et contenance. Les répétitions entre exercices sont possibles (8 doublons dans les 195 premiers tirages, complétés par 8 tirages distincts). Ne pas confondre générateurs complémentaires et couverture exhaustive du programme.
5. Les contenus ne constituent pas une relecture des PDF entiers du site. Aucun test au lecteur d'écran, sur Safari/Firefox, iOS/Android ou téléphone physique effectué. Le navigateur local ne démarre pas (`/usr/lib/chromium/chromium: not found`), la prévisualisation distante renvoie `ERR_CONNECTION_REFUSED`. **Le point mobile reste ouvert.**

## Reproductibilité

Depuis la racine :

```sh
node generateurs/test-relecture.mjs
node generateurs/test-generateurs.mjs
node generateurs/test-interface.mjs
```

Le test `test-relecture.mjs` enregistre les réponses calculées indépendamment puis les compare à l'état corrigé. Les tirages originaux sont reproductibles sur le commit initial avec la graine 20271227 et le LCG `seed = (Math.imul(seed,1664525)+1013904223) >>> 0; return seed/2**32`, parcours dans l'ordre `SKILLS`, difficultés 0,1,2,1,2. Pour les doublons : graine 20271228, tirages difficulté 2 jusqu'à obtention d'un énoncé distinct de ceux déjà retenus. Les 195 premières réponses ont été saisies avant la comparaison. Les corrections de code ont conservé l'ordre et le nombre d'appels aléatoires pour ces tirages.

Test mobile à lancer avant publication sur un poste avec Chromium et Playwright (dépendance de développement, pas du site). Après installation de Playwright et de son navigateur :

```sh
python3 -m http.server 8000
# Dans un autre terminal :
node generateurs/test-mobile.mjs
```

Le script prévoit les 39 × 3 × 3 largeurs (320/375/414 px) × 2 thèmes, soit 702 parcours, indice et corrigé ouverts, et mesure les débordements de page, la non-coupure des expressions et le défilement local. Il a été vérifié syntaxiquement, mais pas exécuté jusqu'à l'affichage faute de navigateur. Tester également sur un vrai téléphone.

## Bilan des 39 savoir-faire

Les réponses ci-dessous sont celles des cinq tirages initiaux, dans l'ordre. « 5/5 » signifie concordance avec les réponses générées, non pas preuve exhaustive de toutes les variantes. Les pages indiquées renvoient à l'annexe officielle mentionnée ci-dessus.

| # | Savoir-faire | BO p. | Mes 5 réponses initiales | Concordance | Énoncé / correction |
|---:|---|---|---|---|---|
| 1 | Comparer deux nombres décimaux | 14 | < ; < ; > ; < ; < | 5/5 | Corrigé : cas égalité et justification. |
| 2 | Arrondir un nombre décimal | 14 | 569 ; 38,2 ; 7,39 ; 47,7 ; 0,88 | 5/5 | Clairs et cohérents. |
| 3 | Connaître la valeur d’un chiffre | 14 | 0,2 ; 0,1 ; 0,8 ; 0,5 ; 0,8 | 5/5 | Corrigé : clarification. |
| 4 | Calculer une longueur connaissant un milieu | 23 | 7 ; 21 ; 0,5 ; 6 ; 2,6 | 5/5 | Clairs et cohérents. |
| 5 | Passer du rayon au diamètre | 23 | 14 ; 14 ; 0,8 ; 8 ; 2,8 | 5/5 | Clairs et cohérents. |
| 6 | Additionner des nombres décimaux | 14 | 66,5 ; 66,96 ; 52,537 ; 30,08 ; 11,005 | 5/5 | Clairs et cohérents. |
| 7 | Soustraire des nombres décimaux | 14 | 18,3 ; 26,67 ; 11,072 ; 24,39 ; 23,132 | 5/5 | Clairs et cohérents. |
| 8 | Calculer un effectif total | 25–26 | 18 ; 23 ; 22 ; 25 ; 22 | 5/5 | Clairs et cohérents. |
| 9 | Sélectionner les données qui répondent à un critère | 26 | 4 ; 3 ; 4 ; 3 ; 2 | 5/5 | Clairs et cohérents. |
| 10 | Écrire la fraction correspondant à un partage | 14–15 (rappel) | 7/8 ; 10/11 ; 5/6 ; 3/9 ; 1/4 | 5/5 | Corrigé : simplification. |
| 11 | Passer d’une fraction à une écriture décimale | 15 | 1,5 ; 1,7 ; 1,4 ; 0,5 ; 1,75 | 5/5 | Corrigé : consigne et méthode. |
| 12 | Multiplier des nombres décimaux | 14 | 101,4 ; 3,84 ; 0,54 ; 16,9 ; 0,949 | 5/5 | Clairs et cohérents. |
| 13 | Multiplier par 10, 100, 1 000, 0,1, 0,01 ou 0,001 | 13–14 | 600 ; 21 ; 613 ; 9,3 ; 66,8 | 5/5 | Corrigé : titre et méthode. |
| 14 | Reconnaître le type d’un angle | 23 | Droit ; Plat ; Plat ; Aigu ; Droit | 5/5 | Clairs et cohérents. |
| 15 | Utiliser la bissectrice d’un angle | 23 | 22 ; 53 ; 21 ; 12 ; 44 | 5/5 | Clairs et cohérents. |
| 16 | Calculer le périmètre d’un rectangle | 19 | 42 ; 76 ; 2,6 ; 74 ; 5,8 | 5/5 | Clairs et cohérents. |
| 17 | Convertir des mètres en centimètres | 19 | 2000 ; 220 ; 15 ; 150 ; 2 | 5/5 | Clairs et cohérents. |
| 18 | Effectuer une division euclidienne | 14 | 5;0 ; 16;8 ; 28;2 ; 15;3 ; 4;10 | 5/5 | Clairs et cohérents. |
| 19 | Diviser un nombre décimal par un entier | 14 | 6,7 ; 0,67 ; 0,02 ; 0,2 ; 0,046 | 5/5 | Corrigé : borne du diviseur. |
| 20 | Résoudre un problème somme et différence | 16 | 18 ; 42 ; 36 ; 32 ; 39 | 5/5 | Clairs et cohérents. |
| 21 | Trouver le nombre d’éléments d’un motif évolutif | 16 | 18 ; 17 ; 48 ; 7 ; 47 | 5/5 | Clairs et cohérents. |
| 22 | Utiliser la propriété de la médiatrice | 23 | Non ; Oui ; Oui ; Oui ; Non | 5/5 | Clairs et cohérents. |
| 23 | Utiliser la conservation des longueurs par symétrie axiale | 23 | 25 ; 31 ; 1,3 ; 14 ; 2,1 | 5/5 | Clairs et cohérents. |
| 24 | Calculer une durée entre deux horaires | 20 | 51 ; 88 ; 152 ; 38 ; 162 | 5/5 | Clairs et cohérents. |
| 25 | Calculer un horaire d’arrivée | 20 | 15;1 ; 16;30 ; 10;0 ; 16;36 ; 14;24 | 5/5 | Corrigé : conversion détaillée. |
| 26 | Additionner des fractions de même dénominateur | 16 | 6/5 ; 1 ; 16/11 ; 1 ; 7/15 | 5/5 | Corrigé : calcul et simplification. |
| 27 | Calculer une fraction d’un nombre | 15–16 | 10 ; 36 ; 16 ; 9 ; 20 | 5/5 | Clairs et cohérents. |
| 28 | Calculer un pourcentage d’une quantité | 16 | 30 ; 60 ; 72 ; 120 ; 72 | 5/5 | Clairs et cohérents. |
| 29 | Calculer l’aire d’un rectangle | 19–20 | 88 ; 255 ; 4,62 ; 135 ; 1,53 | 5/5 | Clairs et cohérents. |
| 30 | Convertir des mètres carrés en décimètres carrés | 19 | 400 ; 200 ; 27 ; 200 ; 44 | 5/5 | Clairs et cohérents. |
| 31 | Résoudre un problème par retour à l’unité | 27 | 16,35 ; 38,48 ; 21,24 ; 41,4 ; 23,21 | 5/5 | Clairs et cohérents. |
| 32 | Utiliser une échelle donnée | 27 | 3 ; 30 ; 100 ; 5 ; 5 | 5/5 | Corrigé : indice numérique. |
| 33 | Calculer le troisième angle d’un triangle | 23 | 62 ; 84 ; 49 ; 64 ; 45 | 5/5 | Clairs et cohérents. |
| 34 | Vérifier si un triangle non aplati est constructible | 23 (construction) | Non ; Non ; Oui ; Oui ; Non | 5/5 | Corrigé : raisonnement au compas. |
| 35 | Exécuter des instructions répétées | 28 | 10 ; 19 ; 18 ; 12 ; 18 | 5/5 | Clairs et cohérents. |
| 36 | Calculer une probabilité en situation d’équiprobabilité | 26 | 3/6 ; 3/6 ; 5/10 ; 6/8 ; 5/6 | 5/5 | Corrigé : simplification. |
| 37 | Calculer une fréquence observée | 26 (fréquentiste) | 3/40 ; 38/50 ; 33/40 ; 25/40 ; 28/50 | 5/5 | Conforme (approche fréquentiste), réserve sur le vocabulaire. |
| 38 | Calculer le volume d’un pavé droit | 19–20 | 120 ; 448 ; 715 ; 168 ; 36 | 5/5 | Corrigé : cubes unités. |
| 39 | Convertir un volume en contenance | 20 (prolongement guidé) | 7 ; 18 ; 11 ; 22 ; 4 | 5/5 | Prolongement guidé, voir réserve. |

## Trace des énoncés et des comparaisons

État initial, avant correction, excepté les huit tirages complémentaires (effectués après les corrections mais sur les mêmes savoir-faire). La syntaxe fractionnaire avec « / » représente la barre de fraction ; les « ; » d’une formule séparent les lignes de données. Le tableau donne ma réponse puis la réponse attendue telle qu’elle était affichée par le moteur.

### 1 · Comparer deux nombres décimaux (`comparer`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Quel symbole faut-il placer entre ces deux nombres ? — 38,9 … 39,7 | < | < |
| 2 | Quel symbole faut-il placer entre ces deux nombres ? — 23,34 … 23,37 | < | < |
| 3 | Quel symbole faut-il placer entre ces deux nombres ? — 42,036 … 42,029 | > | > |
| 4 | Quel symbole faut-il placer entre ces deux nombres ? — 46,97 … 47,03 | < | < |
| 5 | Quel symbole faut-il placer entre ces deux nombres ? — 46,278 … 46,279 | < | < |

### 1 · Arrondir un nombre décimal (`arrondir`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Arrondis le nombre à l’unité. — 568,66 | 569 | 569 |
| 2 | Arrondis le nombre au dixième. — 38,211 | 38,2 | 38,2 |
| 3 | Arrondis le nombre au centième. — 7,3909 | 7,39 | 7,39 |
| 4 | Arrondis le nombre au dixième. — 47,666 | 47,7 | 47,7 |
| 5 | Arrondis le nombre au centième. — 0,8784 | 0,88 | 0,88 |

### 1 · Connaître la valeur d’un chiffre (`rang`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Dans le nombre 66,2, quelle est la valeur du chiffre des dixièmes ? | 0,2 | 0,2 |
| 2 | Dans le nombre 42,1, quelle est la valeur du chiffre des dixièmes ? | 0,1 | 0,1 |
| 3 | Dans le nombre 44,86, quelle est la valeur du chiffre des dixièmes ? | 0,8 | 0,8 |
| 4 | Dans le nombre 34,51, quelle est la valeur du chiffre des dixièmes ? | 0,5 | 0,5 |
| 5 | Dans le nombre 14,823, quelle est la valeur du chiffre des dixièmes ? | 0,8 | 0,8 |

### 2 · Calculer une longueur connaissant un milieu (`milieu`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | M est le milieu du segment [AB]. AB = 14 cm. Calcule AM. | 7 | 7 |
| 2 | M est le milieu du segment [AB]. AB = 42 cm. Calcule AM. | 21 | 21 |
| 3 | M est le milieu du segment [AB]. AB = 1 cm. Calcule AM. | 0,5 | 0,5 |
| 4 | M est le milieu du segment [AB]. AB = 12 cm. Calcule AM. | 6 | 6 |
| 5 | M est le milieu du segment [AB]. AB = 5,2 cm. Calcule AM. | 2,6 | 2,6 |

### 2 · Passer du rayon au diamètre (`cercle`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Un cercle a un rayon de 7 cm. Quelle est la longueur de son diamètre ? | 14 | 14 |
| 2 | Un cercle a un rayon de 7 cm. Quelle est la longueur de son diamètre ? | 14 | 14 |
| 3 | Un cercle a un rayon de 0,4 cm. Quelle est la longueur de son diamètre ? | 0,8 | 0,8 |
| 4 | Un cercle a un rayon de 4 cm. Quelle est la longueur de son diamètre ? | 8 | 8 |
| 5 | Un cercle a un rayon de 1,4 cm. Quelle est la longueur de son diamètre ? | 2,8 | 2,8 |
| Remplace le doublon n°2 | Un cercle a un rayon de 1 cm. Quelle est la longueur de son diamètre ? | 2 | 2 |

### 3 · Additionner des nombres décimaux (`somme`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Calcule la somme. — 26,6 + 39,9 | 66,5 | 66,5 |
| 2 | Calcule la somme. — 57,97 + 8,99 | 66,96 | 66,96 |
| 3 | Calcule la somme. — 23,558 + 28,979 | 52,537 | 52,537 |
| 4 | Calcule la somme. — 17,46 + 12,62 | 30,08 | 30,08 |
| 5 | Calcule la somme. — 4,587 + 6,418 | 11,005 | 11,005 |

### 3 · Soustraire des nombres décimaux (`difference`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Calcule la différence. — 49,1 − 30,8 | 18,3 | 18,3 |
| 2 | Calcule la différence. — 32,3 − 5,63 | 26,67 | 26,67 |
| 3 | Calcule la différence. — 50,194 − 39,122 | 11,072 | 11,072 |
| 4 | Calcule la différence. — 70,26 − 45,87 | 24,39 | 24,39 |
| 5 | Calcule la différence. — 69,661 − 46,529 | 23,132 | 23,132 |

### 4 · Calculer un effectif total (`effectif`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Chaque élève de la classe a indiqué un seul moyen de transport principal. Combien d’élèves ont répondu ? — À pied : 7 ; En bus : 5 ; À vélo : 6 | 18 | 18 |
| 2 | Chaque élève de la classe a indiqué un seul moyen de transport principal. Combien d’élèves ont répondu ? — À pied : 7 ; En bus : 9 ; À vélo : 7 | 23 | 23 |
| 3 | Chaque élève de la classe a indiqué un seul moyen de transport principal. Combien d’élèves ont répondu ? — À pied : 6 ; En bus : 8 ; À vélo : 8 | 22 | 22 |
| 4 | Chaque élève de la classe a indiqué un seul moyen de transport principal. Combien d’élèves ont répondu ? — À pied : 10 ; En bus : 6 ; À vélo : 9 | 25 | 25 |
| 5 | Chaque élève de la classe a indiqué un seul moyen de transport principal. Combien d’élèves ont répondu ? — À pied : 4 ; En bus : 10 ; À vélo : 8 | 22 | 22 |

### 4 · Sélectionner les données qui répondent à un critère (`filtre`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Voici les durées, en minutes, de quatre trajets vers le collège. Combien de trajets ont duré au moins 11 minutes ? — Trajet 1 : 12 min ; Trajet 2 : 12 min ; Trajet 3 : 13 min ; Trajet 4 : 14 min | 4 | 4 |
| 2 | Voici les durées, en minutes, de quatre trajets vers le collège. Combien de trajets ont duré au moins 10 minutes ? — Trajet 1 : 15 min ; Trajet 2 : 10 min ; Trajet 3 : 10 min ; Trajet 4 : 9 min | 3 | 3 |
| 3 | Voici les durées, en minutes, de quatre trajets vers le collège. Combien de trajets ont duré au moins 11 minutes ? — Trajet 1 : 12 min ; Trajet 2 : 15 min ; Trajet 3 : 15 min ; Trajet 4 : 14 min | 4 | 4 |
| 4 | Voici les durées, en minutes, de quatre trajets vers le collège. Combien de trajets ont duré au moins 11 minutes ? — Trajet 1 : 11 min ; Trajet 2 : 14 min ; Trajet 3 : 8 min ; Trajet 4 : 13 min | 3 | 3 |
| 5 | Voici les durées, en minutes, de quatre trajets vers le collège. Combien de trajets ont duré au moins 12 minutes ? — Trajet 1 : 9 min ; Trajet 2 : 14 min ; Trajet 3 : 11 min ; Trajet 4 : 13 min | 2 | 2 |

### 5 · Écrire la fraction correspondant à un partage (`partage`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Une tablette de chocolat est partagée en 8 parts égales. On en mange 7. Quelle fraction de la tablette a été mangée ? | 7/8 | 7/8 |
| 2 | Une tablette de chocolat est partagée en 11 parts égales. On en mange 10. Quelle fraction de la tablette a été mangée ? | 10/11 | 10/11 |
| 3 | Une tablette de chocolat est partagée en 6 parts égales. On en mange 5. Quelle fraction de la tablette a été mangée ? | 5/6 | 5/6 |
| 4 | Une tablette de chocolat est partagée en 9 parts égales. On en mange 3. Quelle fraction de la tablette a été mangée ? | 3/9 | 1/3 |
| 5 | Une tablette de chocolat est partagée en 4 parts égales. On en mange 1. Quelle fraction de la tablette a été mangée ? | 1/4 | 1/4 |

### 5 · Passer d’une fraction à une écriture décimale (`quotient-fraction`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Quel nombre est représenté par cette fraction ? — 15/10 | 1,5 | 1,5 |
| 2 | Quel nombre est représenté par cette fraction ? — 17/10 | 1,7 | 1,7 |
| 3 | Quel nombre est représenté par cette fraction ? — 35/25 | 1,4 | 1,4 |
| 4 | Quel nombre est représenté par cette fraction ? — 4/8 | 0,5 | 0,5 |
| 5 | Quel nombre est représenté par cette fraction ? — 7/4 | 1,75 | 1,75 |

### 6 · Multiplier des nombres décimaux (`produit`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Calcule le produit. — 3,9 × 26 | 101,4 | 101,4 |
| 2 | Calcule le produit. — 1,6 × 2,4 | 3,84 | 3,84 |
| 3 | Calcule le produit. — 0,2 × 2,7 | 0,54 | 0,54 |
| 4 | Calcule le produit. — 6,5 × 2,6 | 16,9 | 16,9 |
| 5 | Calcule le produit. — 0,73 × 1,3 | 0,949 | 0,949 |

### 6 · Multiplier par 10, 100, 1 000, 0,1, 0,01 ou 0,001 (`puissance-dix`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Calcule le produit. — 6 × 100 | 600 | 600 |
| 2 | Calcule le produit. — 2,1 × 10 | 21 | 21 |
| 3 | Calcule le produit. — 6,13 × 100 | 613 | 613 |
| 4 | Calcule le produit. — 0,93 × 10 | 9,3 | 9,3 |
| 5 | Calcule le produit. — 6,68 × 10 | 66,8 | 66,8 |

### 7 · Reconnaître le type d’un angle (`type-angle`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Un angle mesure 90°. Quel est son type ? | Droit | Droit |
| 2 | Un angle mesure 180°. Quel est son type ? | Plat | Plat |
| 3 | Un angle mesure 180°. Quel est son type ? | Plat | Plat |
| 4 | Un angle mesure 53°. Quel est son type ? | Aigu | Aigu |
| 5 | Un angle mesure 90°. Quel est son type ? | Droit | Droit |
| Remplace le doublon n°3 | Un angle mesure 86°. Quel est son type ? | Aigu | Aigu |
| Remplace le doublon n°5 | Un angle mesure 94°. Quel est son type ? | Obtus | Obtus |

### 7 · Utiliser la bissectrice d’un angle (`bissectrice`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Un angle AOB mesure 44°. La demi-droite [OC) est sa bissectrice. Quelle est la mesure de l’angle AOC ? | 22 | 22 |
| 2 | Un angle AOB mesure 106°. La demi-droite [OC) est sa bissectrice. Quelle est la mesure de l’angle AOC ? | 53 | 53 |
| 3 | Un angle AOB mesure 42°. La demi-droite [OC) est sa bissectrice. Quelle est la mesure de l’angle AOC ? | 21 | 21 |
| 4 | Un angle AOB mesure 24°. La demi-droite [OC) est sa bissectrice. Quelle est la mesure de l’angle AOC ? | 12 | 12 |
| 5 | Un angle AOB mesure 88°. La demi-droite [OC) est sa bissectrice. Quelle est la mesure de l’angle AOC ? | 44 | 44 |

### 8 · Calculer le périmètre d’un rectangle (`perimetre`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Un rectangle a pour longueur 17 cm et pour largeur 4 cm. Calcule son périmètre. | 42 | 42 |
| 2 | Un rectangle a pour longueur 21 cm et pour largeur 17 cm. Calcule son périmètre. | 76 | 76 |
| 3 | Un rectangle a pour longueur 0,8 cm et pour largeur 0,5 cm. Calcule son périmètre. | 2,6 | 2,6 |
| 4 | Un rectangle a pour longueur 22 cm et pour largeur 15 cm. Calcule son périmètre. | 74 | 74 |
| 5 | Un rectangle a pour longueur 2,3 cm et pour largeur 0,6 cm. Calcule son périmètre. | 5,8 | 5,8 |

### 8 · Convertir des mètres en centimètres (`longueur-conversion`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Convertis 20 m en centimètres. | 2000 | 2000 |
| 2 | Convertis 2,2 m en centimètres. | 220 | 220 |
| 3 | Convertis 0,15 m en centimètres. | 15 | 15 |
| 4 | Convertis 1,5 m en centimètres. | 150 | 150 |
| 5 | Convertis 0,02 m en centimètres. | 2 | 2 |

### 9 · Effectuer une division euclidienne (`division-euclidienne`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Effectue la division euclidienne de 10 par 2. Donne le quotient entier et le reste. | 5;0 | Quotient : 5 ; Reste : 0 |
| 2 | Effectue la division euclidienne de 152 par 9. Donne le quotient entier et le reste. | 16;8 | Quotient : 16 ; Reste : 8 |
| 3 | Effectue la division euclidienne de 170 par 6. Donne le quotient entier et le reste. | 28;2 | Quotient : 28 ; Reste : 2 |
| 4 | Effectue la division euclidienne de 153 par 10. Donne le quotient entier et le reste. | 15;3 | Quotient : 15 ; Reste : 3 |
| 5 | Effectue la division euclidienne de 54 par 11. Donne le quotient entier et le reste. | 4;10 | Quotient : 4 ; Reste : 10 |

### 9 · Diviser un nombre décimal par un entier (`division-decimale`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Calcule ce quotient. — 33,5 ÷ 5 | 6,7 | 6,7 |
| 2 | Calcule ce quotient. — 6,7 ÷ 10 | 0,67 | 0,67 |
| 3 | Calcule ce quotient. — 0,2 ÷ 10 | 0,02 | 0,02 |
| 4 | Calcule ce quotient. — 1 ÷ 5 | 0,2 | 0,2 |
| 5 | Calcule ce quotient. — 0,46 ÷ 10 | 0,046 | 0,046 |

### 10 · Résoudre un problème somme et différence (`somme-difference`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Lina et Sami ont ensemble 34 cartes. Lina a 2 cartes de plus que Sami. Combien Lina a-t-elle de cartes ? | 18 | 18 |
| 2 | Lina et Sami ont ensemble 71 cartes. Lina a 13 cartes de plus que Sami. Combien Lina a-t-elle de cartes ? | 42 | 42 |
| 3 | Lina et Sami ont ensemble 63 cartes. Lina a 9 cartes de plus que Sami. Combien Lina a-t-elle de cartes ? | 36 | 36 |
| 4 | Lina et Sami ont ensemble 48 cartes. Lina a 16 cartes de plus que Sami. Combien Lina a-t-elle de cartes ? | 32 | 32 |
| 5 | Lina et Sami ont ensemble 72 cartes. Lina a 6 cartes de plus que Sami. Combien Lina a-t-elle de cartes ? | 39 | 39 |

### 10 · Trouver le nombre d’éléments d’un motif évolutif (`motif`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Le motif numéro 1 contient 2 carrés. Pour passer au motif suivant, on ajoute toujours 4 carrés. Combien de carrés contient le motif numéro 5 ? | 18 | 18 |
| 2 | Le motif numéro 1 contient 2 carrés. Pour passer au motif suivant, on ajoute toujours 5 carrés. Combien de carrés contient le motif numéro 4 ? | 17 | 17 |
| 3 | Le motif numéro 1 contient 3 carrés. Pour passer au motif suivant, on ajoute toujours 5 carrés. Combien de carrés contient le motif numéro 10 ? | 48 | 48 |
| 4 | Le motif numéro 1 contient 3 carrés. Pour passer au motif suivant, on ajoute toujours 2 carrés. Combien de carrés contient le motif numéro 3 ? | 7 | 7 |
| 5 | Le motif numéro 1 contient 3 carrés. Pour passer au motif suivant, on ajoute toujours 4 carrés. Combien de carrés contient le motif numéro 12 ? | 47 | 47 |

### 11 · Utiliser la propriété de la médiatrice (`mediatrice`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | A et B sont deux points distincts. MA = 12 cm et MB = 15 cm. Le point M appartient-il à la médiatrice de [AB] ? | Non | Non |
| 2 | A et B sont deux points distincts. MA = 10 cm et MB = 10 cm. Le point M appartient-il à la médiatrice de [AB] ? | Oui | Oui |
| 3 | A et B sont deux points distincts. MA = 8 cm et MB = 8 cm. Le point M appartient-il à la médiatrice de [AB] ? | Oui | Oui |
| 4 | A et B sont deux points distincts. MA = 11 cm et MB = 11 cm. Le point M appartient-il à la médiatrice de [AB] ? | Oui | Oui |
| 5 | A et B sont deux points distincts. MA = 20 cm et MB = 26 cm. Le point M appartient-il à la médiatrice de [AB] ? | Non | Non |

### 11 · Utiliser la conservation des longueurs par symétrie axiale (`symetrie`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Les points A′ et B′ sont les symétriques respectifs de A et B par rapport à une même droite. AB = 25 cm. Quelle est la longueur A′B′ ? | 25 | 25 |
| 2 | Les points A′ et B′ sont les symétriques respectifs de A et B par rapport à une même droite. AB = 31 cm. Quelle est la longueur A′B′ ? | 31 | 31 |
| 3 | Les points A′ et B′ sont les symétriques respectifs de A et B par rapport à une même droite. AB = 1,3 cm. Quelle est la longueur A′B′ ? | 1,3 | 1,3 |
| 4 | Les points A′ et B′ sont les symétriques respectifs de A et B par rapport à une même droite. AB = 14 cm. Quelle est la longueur A′B′ ? | 14 | 14 |
| 5 | Les points A′ et B′ sont les symétriques respectifs de A et B par rapport à une même droite. AB = 2,1 cm. Quelle est la longueur A′B′ ? | 2,1 | 2,1 |

### 12 · Calculer une durée entre deux horaires (`duree`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Un trajet débute à 8 h 07 et se termine à 8 h 58, le même jour. Quelle est sa durée en minutes ? | 51 | 51 |
| 2 | Un trajet débute à 11 h 24 et se termine à 12 h 52, le même jour. Quelle est sa durée en minutes ? | 88 | 88 |
| 3 | Un trajet débute à 11 h 01 et se termine à 13 h 33, le même jour. Quelle est sa durée en minutes ? | 152 | 152 |
| 4 | Un trajet débute à 9 h 46 et se termine à 10 h 24, le même jour. Quelle est sa durée en minutes ? | 38 | 38 |
| 5 | Un trajet débute à 10 h 24 et se termine à 13 h 06, le même jour. Quelle est sa durée en minutes ? | 162 | 162 |

### 12 · Calculer un horaire d’arrivée (`horaire`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Un train part à 14 h 17. Le voyage dure 44 min. À quelle heure arrive-t-il, le même jour ? | 15;1 | Heures (0 à 23) : 15 ; Minutes (0 à 59) : 1 |
| 2 | Un train part à 15 h 48. Le voyage dure 42 min. À quelle heure arrive-t-il, le même jour ? | 16;30 | Heures (0 à 23) : 16 ; Minutes (0 à 59) : 30 |
| 3 | Un train part à 7 h 11. Le voyage dure 169 min. À quelle heure arrive-t-il, le même jour ? | 10;0 | Heures (0 à 23) : 10 ; Minutes (0 à 59) : 0 |
| 4 | Un train part à 14 h 38. Le voyage dure 118 min. À quelle heure arrive-t-il, le même jour ? | 16;36 | Heures (0 à 23) : 16 ; Minutes (0 à 59) : 36 |
| 5 | Un train part à 13 h 00. Le voyage dure 84 min. À quelle heure arrive-t-il, le même jour ? | 14;24 | Heures (0 à 23) : 14 ; Minutes (0 à 59) : 24 |

### 13 · Additionner des fractions de même dénominateur (`somme-fractions`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Calcule la somme. — 4/5 + 2/5 | 6/5 | 6/5 |
| 2 | Calcule la somme. — 1/3 + 2/3 | 1 | 1 |
| 3 | Calcule la somme. — 7/11 + 9/11 | 16/11 | 16/11 |
| 4 | Calcule la somme. — 2/3 + 1/3 | 1 | 1 |
| 5 | Calcule la somme. — 5/15 + 2/15 | 7/15 | 7/15 |

### 13 · Calculer une fraction d’un nombre (`fraction-nombre`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Calcule 1/3 de 30. | 10 | 10 |
| 2 | Calcule 6/8 de 48. | 36 | 36 |
| 3 | Calcule 1/6 de 96. | 16 | 16 |
| 4 | Calcule 1/6 de 54. | 9 | 9 |
| 5 | Calcule 2/6 de 60. | 20 | 20 |

### 13 · Calculer un pourcentage d’une quantité (`pourcentage`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Calcule 10 % de 300. | 30 | 30 |
| 2 | Calcule 60 % de 100. | 60 | 60 |
| 3 | Calcule 18 % de 400. | 72 | 72 |
| 4 | Calcule 60 % de 200. | 120 | 120 |
| 5 | Calcule 12 % de 600. | 72 | 72 |

### 14 · Calculer l’aire d’un rectangle (`aire`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Un rectangle mesure 11 cm de longueur et 8 cm de largeur. Calcule son aire. | 88 | 88 |
| 2 | Un rectangle mesure 17 cm de longueur et 15 cm de largeur. Calcule son aire. | 255 | 255 |
| 3 | Un rectangle mesure 2,2 cm de longueur et 2,1 cm de largeur. Calcule son aire. | 4,62 | 4,62 |
| 4 | Un rectangle mesure 15 cm de longueur et 9 cm de largeur. Calcule son aire. | 135 | 135 |
| 5 | Un rectangle mesure 1,7 cm de longueur et 0,9 cm de largeur. Calcule son aire. | 1,53 | 1,53 |

### 14 · Convertir des mètres carrés en décimètres carrés (`aire-conversion`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Convertis 4 m² en décimètres carrés. | 400 | 400 |
| 2 | Convertis 2 m² en décimètres carrés. | 200 | 200 |
| 3 | Convertis 0,27 m² en décimètres carrés. | 27 | 27 |
| 4 | Convertis 2 m² en décimètres carrés. | 200 | 200 |
| 5 | Convertis 0,44 m² en décimètres carrés. | 44 | 44 |
| Remplace le doublon n°4 | Convertis 0,44 m² en décimètres carrés. | 44 | 44 |
| Remplace le doublon n°5 | Convertis 0,17 m² en décimètres carrés. | 17 | 17 |

### 15 · Résoudre un problème par retour à l’unité (`proportionnalite`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | 2 cahiers identiques coûtent 6,54 €. Quel est le prix de 5 cahiers au même prix unitaire ? | 16,35 | 16,35 |
| 2 | 6 cahiers identiques coûtent 17,76 €. Quel est le prix de 13 cahiers au même prix unitaire ? | 38,48 | 38,48 |
| 3 | 2 cahiers identiques coûtent 7,08 €. Quel est le prix de 6 cahiers au même prix unitaire ? | 21,24 | 21,24 |
| 4 | 6 cahiers identiques coûtent 20,7 €. Quel est le prix de 12 cahiers au même prix unitaire ? | 41,4 | 41,4 |
| 5 | 3 cahiers identiques coûtent 6,33 €. Quel est le prix de 11 cahiers au même prix unitaire ? | 23,21 | 23,21 |

### 15 · Utiliser une échelle donnée (`echelle`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Sur un plan à l’échelle 1/100, un segment mesure 3 cm. Quelle longueur réelle représente-t-il, en mètres ? | 3 | 3 |
| 2 | Sur un plan à l’échelle 1/1000, un segment mesure 3 cm. Quelle longueur réelle représente-t-il, en mètres ? | 30 | 30 |
| 3 | Sur un plan à l’échelle 1/1000, un segment mesure 10 cm. Quelle longueur réelle représente-t-il, en mètres ? | 100 | 100 |
| 4 | Sur un plan à l’échelle 1/100, un segment mesure 5 cm. Quelle longueur réelle représente-t-il, en mètres ? | 5 | 5 |
| 5 | Sur un plan à l’échelle 1/100, un segment mesure 5 cm. Quelle longueur réelle représente-t-il, en mètres ? | 5 | 5 |
| Remplace le doublon n°5 | Sur un plan à l’échelle 1/100, un segment mesure 4 cm. Quelle longueur réelle représente-t-il, en mètres ? | 4 | 4 |

### 16 · Calculer le troisième angle d’un triangle (`triangle-angles`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Dans le triangle ABC, l’angle en A mesure 53° et l’angle en B mesure 65°. Calcule la mesure de l’angle en C. | 62 | 62 |
| 2 | Dans le triangle ABC, l’angle en A mesure 50° et l’angle en B mesure 46°. Calcule la mesure de l’angle en C. | 84 | 84 |
| 3 | Dans le triangle ABC, l’angle en A mesure 59° et l’angle en B mesure 72°. Calcule la mesure de l’angle en C. | 49 | 49 |
| 4 | Dans le triangle ABC, l’angle en A mesure 59° et l’angle en B mesure 57°. Calcule la mesure de l’angle en C. | 64 | 64 |
| 5 | Dans le triangle ABC, l’angle en A mesure 88° et l’angle en B mesure 47°. Calcule la mesure de l’angle en C. | 45 | 45 |

### 16 · Vérifier si un triangle non aplati est constructible (`triangle-existence`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Peut-on construire un triangle non aplati dont les côtés mesurent 2 cm, 3 cm et 8 cm ? | Non | Non |
| 2 | Peut-on construire un triangle non aplati dont les côtés mesurent 4 cm, 7 cm et 13 cm ? | Non | Non |
| 3 | Peut-on construire un triangle non aplati dont les côtés mesurent 10 cm, 14 cm et 22 cm ? | Oui | Oui |
| 4 | Peut-on construire un triangle non aplati dont les côtés mesurent 8 cm, 10 cm et 10 cm ? | Oui | Oui |
| 5 | Peut-on construire un triangle non aplati dont les côtés mesurent 9 cm, 10 cm et 20 cm ? | Non | Non |

### 17 · Exécuter des instructions répétées (`boucle`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Quel nombre obtient-on à la fin de ce programme ? — Nombre de départ : 7 ; Répéter 3 fois : ajouter 1. | 10 | 10 |
| 2 | Quel nombre obtient-on à la fin de ce programme ? — Nombre de départ : 5 ; Répéter 2 fois : ajouter 7. | 19 | 19 |
| 3 | Quel nombre obtient-on à la fin de ce programme ? — Nombre de départ : 6 ; Répéter 2 fois : ajouter 6. | 18 | 18 |
| 4 | Quel nombre obtient-on à la fin de ce programme ? — Nombre de départ : 2 ; Répéter 5 fois : ajouter 2. | 12 | 12 |
| 5 | Quel nombre obtient-on à la fin de ce programme ? — Nombre de départ : 8 ; Répéter 2 fois : ajouter 5. | 18 | 18 |

### 18 · Calculer une probabilité en situation d’équiprobabilité (`probabilite`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | On lance un dé équilibré à 6 faces, numérotées de 1 à 6. Quelle est la probabilité d’obtenir un nombre strictement inférieur à 4 ? | 3/6 | 1/2 |
| 2 | On lance un dé équilibré à 6 faces, numérotées de 1 à 6. Quelle est la probabilité d’obtenir un nombre strictement inférieur à 4 ? | 3/6 | 1/2 |
| 3 | On lance un dé équilibré à 10 faces, numérotées de 1 à 10. Quelle est la probabilité d’obtenir un nombre strictement inférieur à 6 ? | 5/10 | 1/2 |
| 4 | On lance un dé équilibré à 8 faces, numérotées de 1 à 8. Quelle est la probabilité d’obtenir un nombre strictement inférieur à 7 ? | 6/8 | 3/4 |
| 5 | On lance un dé équilibré à 6 faces, numérotées de 1 à 6. Quelle est la probabilité d’obtenir un nombre strictement inférieur à 6 ? | 5/6 | 5/6 |
| Remplace le doublon n°2 | On lance un dé équilibré à 6 faces, numérotées de 1 à 6. Quelle est la probabilité d’obtenir un nombre strictement inférieur à 6 ? | 5/6 | 5/6 |
| Remplace le doublon n°5 | On lance un dé équilibré à 8 faces, numérotées de 1 à 8. Quelle est la probabilité d’obtenir un nombre strictement inférieur à 3 ? | 2/8 | 1/4 |

### 18 · Calculer une fréquence observée (`frequence`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | On lance une pièce 40 fois. Elle tombe 3 fois sur pile. Quelle est la fréquence d’apparition de pile, exprimée par un nombre entre 0 et 1 ? | 3/40 | 0,075 |
| 2 | On lance une pièce 50 fois. Elle tombe 38 fois sur pile. Quelle est la fréquence d’apparition de pile, exprimée par un nombre entre 0 et 1 ? | 38/50 | 0,76 |
| 3 | On lance une pièce 40 fois. Elle tombe 33 fois sur pile. Quelle est la fréquence d’apparition de pile, exprimée par un nombre entre 0 et 1 ? | 33/40 | 0,825 |
| 4 | On lance une pièce 40 fois. Elle tombe 25 fois sur pile. Quelle est la fréquence d’apparition de pile, exprimée par un nombre entre 0 et 1 ? | 25/40 | 0,625 |
| 5 | On lance une pièce 50 fois. Elle tombe 28 fois sur pile. Quelle est la fréquence d’apparition de pile, exprimée par un nombre entre 0 et 1 ? | 28/50 | 0,56 |

### 19 · Calculer le volume d’un pavé droit (`volume`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Un pavé droit mesure 8 cm de longueur, 3 cm de largeur et 5 cm de hauteur. Calcule son volume. | 120 | 120 |
| 2 | Un pavé droit mesure 8 cm de longueur, 8 cm de largeur et 7 cm de hauteur. Calcule son volume. | 448 | 448 |
| 3 | Un pavé droit mesure 13 cm de longueur, 11 cm de largeur et 5 cm de hauteur. Calcule son volume. | 715 | 715 |
| 4 | Un pavé droit mesure 7 cm de longueur, 3 cm de largeur et 8 cm de hauteur. Calcule son volume. | 168 | 168 |
| 5 | Un pavé droit mesure 4 cm de longueur, 3 cm de largeur et 3 cm de hauteur. Calcule son volume. | 36 | 36 |

### 19 · Convertir un volume en contenance (`contenance`)

| Tirage | Énoncé et données | Ma réponse | Réponse du moteur |
|---|---|---|---|
| 1 | Un récipient contient 7 dm³ d’eau. Quel volume d’eau contient-il en litres ? | 7 | 7 |
| 2 | Un récipient contient 18 dm³ d’eau. Quel volume d’eau contient-il en litres ? | 18 | 18 |
| 3 | Un récipient contient 11 dm³ d’eau. Quel volume d’eau contient-il en litres ? | 11 | 11 |
| 4 | Un récipient contient 22 dm³ d’eau. Quel volume d’eau contient-il en litres ? | 22 | 22 |
| 5 | Un récipient contient 4 dm³ d’eau. Quel volume d’eau contient-il en litres ? | 4 | 4 |

### Tirages numériquement modifiés après correction

- Comparer : n°1, 38,9 et 38,90 → = ; n°3, 42,036 et 42,0360 → =.
- Division décimale : n°2, 6,03 ÷ 9 → 0,67 ; n°3, 0,16 ÷ 8 → 0,02 ; n°5, 0,368 ÷ 8 → 0,046.
- Les autres changements de consigne/contenu de correction n’altèrent pas la valeur de la réponse.

## Relecture des programmes de 2027–2028 (collège et lycée)

Voir le [bilan documentaire et rédactionnel des 314 savoir-faire](RELECTURE_OFFICIELLE_2027-2028.md), qui complète ce bilan historique sans le remplacer.
