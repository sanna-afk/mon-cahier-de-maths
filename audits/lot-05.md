# Lot 05

Date : 24 décembre 2026  
Commit de `main` relu : `7a0725552bdfeede53fa857d16c690dea11e6de8`  
Périmètre : 6e, chapitres 6 (Multiplier des nombres décimaux), 8 (Longueurs et périmètres), 9 (Diviser), 10 (Résoudre des problèmes).

## Fichiers réellement ouverts

Tous les PDF ci-dessous ont été rouverts depuis le commit indiqué, avec lecture du texte et rendu des pages. Nombre de pages par fichier :

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `6e/ch06/` | 2 | 1 | 1 | 3 | 2 | 1 | 1 | 11 |
| `6e/ch08/` | 2 | 1 | 1 | 4 | 2 | 1 | 1 | 12 |
| `6e/ch09/` | 2 | 1 | 1 | 4 | 2 | 1 | 1 | 12 |
| `6e/ch10/` | 2 | 1 | 1 | 2 | 2 | 1 | 1 | 10 |
| Total | 8 | 4 | 4 | 13 | 8 | 4 | 4 | 45 |

Soit 28 fichiers PDF, 45 pages. Le site en ligne a également été rechargé pour lire :

- [6e ch. 6 — L'essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#6e-06-essentiel) et [Je fais le point](https://sanna-afk.github.io/mon-cahier-de-maths/#6e-06-point) (6 questions).
- [6e ch. 8 — L'essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#6e-08-essentiel) et [Je fais le point](https://sanna-afk.github.io/mon-cahier-de-maths/#6e-08-point) (6 questions).
- [6e ch. 9 — L'essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#6e-09-essentiel) et [Je fais le point](https://sanna-afk.github.io/mon-cahier-de-maths/#6e-09-point) (6 questions).
- [6e ch. 10 — L'essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#6e-10-essentiel) et [Je fais le point](https://sanna-afk.github.io/mon-cahier-de-maths/#6e-10-point) (8 questions, dont 2 dans « Je connais mon cours »).

Les 26 réponses, leurs petits rappels et tous leurs indices (50) effectivement ouverts et lus. Les figures PDF ont été inspectées et les longueurs/codages des figures en ligne des ch. 8 et 10 vérifiés dans les SVG affichés. Pas de fichier demandé inaccessible. Le site en ligne a été lu le même jour ; le SHA ci-dessus identifie les PDF du dépôt, pas une preuve d'identité octet à octet avec la version déployée. Le suivi a été consulté avant l'audit.

## 6e ch. 6 — Multiplier des nombres décimaux

### Erreurs certaines

- **6E06-01 — Propriété fausse pour zéro.** `cours.pdf`, p. 1, §1, Règles : « Multiplier par 10, 100 ou 1 000, c'est décaler chaque chiffre de 1, 2 ou 3 rangs vers la gauche : le nombre devient plus grand. » Même formulation dans le petit rappel Q1 de « Je fais le point » et `corriges.pdf`, p. 1, fiche 1 ex. 1 (« Le nombre devient plus grand. »). Le petit rappel Q2 en ligne conclut « le nombre devient plus petit. » `activite-corrige.pdf`, p. 1, Q5 : « Multiplier par un nombre plus grand que 1 donne un résultat plus grand » et « Mais multiplier par un nombre plus petit que 1 donne un résultat plus petit » ; encadré À retenir : « Quand on multiplie un nombre positif par un nombre plus grand que 1, on obtient un résultat plus grand que lui. Quand on le multiplie par un nombre plus petit que 1, on obtient un résultat plus petit que lui. » Or zéro est positif au sens large et 0 × 100 = 0 × 0,1 = 0. **Correction :** préciser « si le nombre de départ est strictement positif » ; lorsque 0 ≤ k < 1 et a > 0, a × k < a ; lorsque k > 1 et a > 0, a × k > a ; pour a = 0 le produit reste nul. En 6e, rester sur les multiplicateurs décimaux positifs ou nuls. Harmoniser aussi l'indice 1 Q1 (« Multiplier par 100, c'est rendre le nombre 100 fois plus grand. ») par « multiplier le nombre par 100 » ou « chaque chiffre prend une valeur 100 fois celle qu'il avait ».
- **6E06-02 — Mauvais renvoi pour les problèmes de prix.** `autoeval.pdf`, p. 1, Q5, colonne Je dois revoir : « Fiche 2, ex. 5 et 6 ». « L'essentiel », dernier item : « Pour s'entraîner : Fiche 2, ex. 5 et 6 ». L'ex. 6 est un calcul d'aire de pièce ; l'ex. 7 traite précisément d'une somme payée et de monnaie. **Correction :** « Fiche 2, ex. 5 et 7 » aux deux endroits, et dans les éventuels renvois générés à partir de la même donnée.

### Suggestions

- **6E06-03 — Indiquer la convention d'arrondi des prix.** `fiche2.pdf`, p. 1, ex. 7 : « Un litre d'essence coûte 1,85 €. Lina met 32,5 L. Elle paie avec 70 €. Combien lui rend-on ? » `activite.pdf`, p. 1, Q4 : « Calcule le prix total. Lina a 20 €. Est-ce suffisant ? » La dépense brute vaut respectivement 60,125 € et 18,775 €. Les corrigés arrondissent correctement à 60,13 € et 18,78 € ; sans règle explicite, l'élève peut s'interroger sur les demi-centimes. **Suggestion :** préciser dans les énoncés « Arrondis chaque prix au centime le plus proche (si exactement à mi-chemin, au centime supérieur). » Fiche 2 ex. 7 : effectuer la soustraction après avoir déterminé le prix effectivement payé.
- **6E06-04 — Hypothèse géométrique.** `fiche2.pdf`, p. 1, ex. 6 : « Une pièce mesure 4,2 m sur 3,5 m. Calcule son aire. » Le corrigé suppose un rectangle (schéma et formule) ; l'activité de cours précise bien cette forme. La formulation usuelle est compréhensible mais il vaut mieux écrire « Une pièce rectangulaire mesure 4,2 m sur 3,5 m. » pour rendre explicite l'hypothèse.

## 6e ch. 8 — Longueurs et périmètres

### Erreurs certaines

Aucun résultat numérique faux ni figure mathématiquement incohérente constatés.

### Suggestions

- **6E08-01 — Distinguer une conjecture expérimentale d'une propriété.** `activite-corrige.pdf`, p. 1, Q3 : « Oui. On passe toujours du diamètre au périmètre en multipliant par le même nombre, environ 3,14. Le périmètre est donc proportionnel au diamètre. » Quatre mesures arrondies ne suffisent pas à établir une proportionnalité exacte pour tous les cercles. La propriété annoncée est vraie et le cours donne correctement le coefficient π. **Suggestion :** « Nos mesures donnent un quotient voisin de 3,14. Elles suggèrent une proportionnalité. On admet la propriété suivante : pour tout cercle, le périmètre est égal à π fois le diamètre. »
- **6E08-02 — Longueur des arcs, et non identité de figures.** `cours.pdf`, p. 2, exemple 9 : « Deux demi-cercles = un cercle de diamètre 20 m » ; `corriges.pdf`, p. 3, fiche 2 ex. 4 : « Ensemble, ils forment un cercle de diamètre 20 m. » Dans cette piste, les deux arcs sont disjoints et ne constituent pas le même cercle. « Je fais le point », Q5 indice 1 : « L'arc d'un demi-cercle est la moitié du périmètre du cercle. » Un arc est un objet géométrique ; il faut comparer sa longueur au périmètre du cercle. **Suggestion :** « La somme des longueurs des deux demi-cercles est égale au périmètre d'un cercle de diamètre 20 m » et « La longueur de l'arc du demi-cercle est la moitié du périmètre du cercle. » Dans « L'essentiel », dernier item, « Demi-cercle : 3,14 × 4 ÷ 2 = 6,28 » peut devenir « Longueur de l'arc du demi-cercle : ... ». Les calculs et les approximations sont corrects.

## 6e ch. 9 — Diviser

### Erreurs certaines

- **6E09-01 — Règle de vérification trop générale et fausse en division euclidienne avec reste.** `corriges.pdf`, p. 3, fiche 2 ex. 3 : « Pour vérifier une division, je multiplie le quotient par le diviseur. Je dois retrouver le dividende. » « Je fais le point », Q3 petit rappel : « On vérifie une division avec une multiplication : le quotient multiplié par le diviseur redonne le dividende. » `cours.pdf`, p. 2, Je retiens n°4 : « Je vérifie avec une multiplication. » Cette règle est vraie pour un quotient exact, pas pour un quotient euclidien lorsque r ≠ 0 (47 : 6 donne q = 7 ; 6 × 7 = 42 et non 47), ni pour un quotient approché. **Correction :** « Pour vérifier une division dont le quotient est exact, je multiplie ce quotient par le diviseur : je retrouve le dividende. Pour une division euclidienne, je vérifie a = b × q + r ainsi que 0 ≤ r < b. » Ne pas changer les calculs des exemples qui sont exacts.
- **6E09-02 — Contradiction sur le placement de la virgule.** « Je fais le point », Q4 petit rappel : « On peut écrire des zéros après la virgule du dividende sans changer le nombre. On place la virgule au quotient quand on abaisse le premier zéro. » Dans le cas de 5 ÷ 4, le premier chiffre après la virgule est bien un zéro ajouté. Mais pour 3,3 ÷ 5 (fiche 2 ex. 2c), la virgule du quotient se place quand on abaisse le 3 des dixièmes, avant d'abaisser le zéro ajouté. La méthode du `cours.pdf`, p. 1, §2, donne la règle correcte. **Correction :** « On peut ajouter des zéros à droite de la partie décimale du dividende sans changer sa valeur. On place la virgule au quotient quand on abaisse le premier chiffre après la virgule du dividende. Si le dividende est entier, ce chiffre est un zéro ajouté. »

### Suggestions

- **6E09-03 — Définition explicite du domaine et de la borne inférieure du reste.** `cours.pdf`, p. 1, Définition : « Effectuer la division euclidienne de a par b (b ≠ 0), c'est trouver deux nombres entiers q et r tels que : a = b × q + r avec r < b ». Rappel synthétique p. 2, « L'essentiel » 2e item et « Je fais le point » Q2 : « a = b × q + r avec r < b ». En 6e, les entiers considérés sont naturels ; le raccourci est donc interprétable dans ce cadre. Mais dès que les élèves rencontrent les entiers relatifs, la seule condition r < b serait insuffisante : 47 = 6 × 8 − 1 satisfait r < b sans être la division euclidienne attendue. **Suggestion :** « Soient a et b deux entiers naturels, avec b > 0. Effectuer la division euclidienne de a par b, c'est trouver les entiers naturels q et r tels que a = b × q + r et 0 ≤ r < b. » Répéter ces bornes dans les rappels. L'encadré Attention du cours (« Si le reste est plus grand, le quotient est trop petit. ») gagnerait à préciser « supérieur ou égal au diviseur ».
- **6E09-04 — Les divisions ne s'arrêtent pas toutes.** `cours.pdf`, p. 1, §2 : « Je peux ajouter des zéros après la virgule du dividende pour continuer. » Les exemples et exercices proposés ont tous un quotient décimal exact ; éviter de laisser croire qu'ajouter suffisamment de zéros donnera toujours un reste nul. **Suggestion :** ajouter une phrase de liaison avec le ch. 1, « Certaines divisions ne s'arrêtent pas, par exemple 1 ÷ 3. On peut alors déterminer une valeur approchée du quotient à la précision demandée. » La règle actuelle n'est pas fausse.

## 6e ch. 10 — Résoudre des problèmes

### Erreurs certaines

Aucun résultat numérique faux ni figure mathématiquement incohérente constatés.

### Suggestions

- **6E10-01 — Expression multiplicative plus univoque.** `cours.pdf`, p. 1, exemple 1 : « Ali a 3 fois plus d'argent que Ben. » `fiche1.pdf`, p. 1, ex. 3 : « Un livre coûte 3 fois plus qu'un cahier. » Ex. 4 : « Ana a 2 fois plus que Bilal ». `autoeval.pdf` p. 1 Q3 et « Je fais le point » Q2 : « Ali a 3 fois plus de cartes que Ben. » Q4 : « Léo a 3 fois plus de billes que Zoé ». « L'essentiel », 3e item : « Le grand morceau est 5 fois plus long que le petit. » Le cours explique correctement qu'il faut tripler/quintupler la quantité ; l'expression usuelle « fois plus » peut néanmoins être comprise comme une augmentation de trois fois la quantité de départ. **Suggestion :** préférer « Ali a trois fois autant d'argent que Ben », « le prix du livre est le triple de celui du cahier », « Ana a le double de la somme de Bilal », « Léo a trois fois autant de billes que Zoé », « la longueur du grand morceau vaut cinq fois celle du petit ». Même vigilance pour l'application 2 du cours p. 2. Conserver les schémas et calculs.
- **6E10-02 — La vérification doit porter sur toutes les conditions.** `cours.pdf`, p. 1, activité : « Léa a 18 billes et Tom 30 billes. Vérification : 18 + 30 = 48 ✓. » La somme seule ne garantit pas la différence de 12 (24 et 24 donneraient aussi 48). `autoeval.pdf`, p. 2, Q5 et « Je fais le point », Q8 : « Je refais le calcul avec les données de l'énoncé. » Le rappel de Q8 et le dernier exemple de « L'essentiel » disent très justement de vérifier toutes les données. **Suggestion :** aligner l'exemple du cours et ces deux réponses : « Je vérifie que les valeurs trouvées respectent toutes les conditions de l'énoncé : 18 + 30 = 48 et 30 − 18 = 12. » Pour Q4, petit rappel (« On vérifie que la somme des deux quantités redonne le total. »), ajouter le rapport demandé. Il ne suffit pas de refaire le même calcul.
- **6E10-03 — Motifs : préciser la règle ou montrer le motif.** « L'essentiel », 4e item : « Un motif utilise 5 carreaux à l'étape 1, 9 à l'étape 2 et 13 à l'étape 3. Combien en faut-il à l'étape 5 si le motif continue de la même façon ? » L'ajout de 4 est la règle attendue, mais trois nombres sans figure ne la déterminent pas de façon unique. Même situation dans `autoeval.pdf` p. 1 Q4 et « Je fais le point » Q3 : « Un motif utilise 4 allumettes à l'étape 1, 7 à l'étape 2 et 10 à l'étape 3. » **Suggestion :** dans ces derniers, reprendre le schéma des carrés accolés du cours/fiche 2 ; pour le motif de carreaux, montrer sa construction, ou préciser « il s'en ajoute toujours le même nombre à chaque étape ». Les réponses 21 et 13 sont valables avec la règle voulue.

## Contrôle des réponses

Valeurs recalculées indépendamment. Les valeurs de périmètres circulaires données ci-dessous utilisent π ≈ 3,14 là où demandé. Les activités ouvertes sans unique solution sont contrôlées par rapport aux exemples corrigés. Les renvois « F1 » et « F2 » désignent les fiches du chapitre.

### 6e ch. 6

- Cours : 3,52 × 100 = 352 ; 4,7 × 1 000 = 4 700 ; 58 × 0,1 = 5,8 ; 6,3 × 0,01 = 0,063 ; carrelage 7,5 m² ; 2,35 × 1,4 = 3,29 ; 0,3 × 0,2 = 0,06 ; 4,8 × 2,1 = 10,08 (ordre 10) ; 3,9 × 6,2 = 24,18 (ordre 24) ; marché 6,12 € ; carburant 74 €. Applications : 730 ; 0,45 ; 16 ; 8,88 et 8,88 ; 17 €.
- F1 ex. 1 : 45 ; 73 ; 2 600 ; 8 ; 15 000 ; 30,47. Ex. 2 : 6,4 ; 0,072 ; 0,35 ; 0,9. Ex. 3 : 100 ; 0,1 ; 1 000 ; 0,001.
- F2 ex. 1 : 25,8 ; 4,5 ; 0,28 ; 44,1. Ex. 2 : 16 ; 16 ; 1,6 ; 160. Ex. 3 : 4,8. Ex. 4 : 19,89 ; 10,08. Ex. 5 : 3,60 + 6,30 + 5,55 = 15,45 €. Ex. 6 : 14,7 m². Ex. 7 : 60,125 €, soit 60,13 € au centime ; rendu 9,87 €.
- Activité : pommes 4,80 €, tomates 4,725 € (≈ 4,73 €), fromage 9,25 €, total 18,775 € (≈ 18,78 €), reste 1,22 €. Multiplier n'agrandit pas toujours.
- Autoévaluation PDF Q1–Q5 : 76 ; 0,45 ; 0,36 ; ordre 40 ; 10 €.
- L'essentiel : 3 800 ; 7,2 ; 0,168 ; ordre 100 ; 6,50 €.
- En ligne Q1–Q6 : mêmes réponses Q1 à Q5 ; Q6 0,4 < 1 et 2,5 > 0 donc 2,5 × 0,4 < 2,5, sans avoir besoin du résultat exact (1).

### 6e ch. 8

- Cours : 3 250 m ; 4,7 cm ; 180 cm ; 2,5 km ; 16,7 cm ; 16,4 m ; 180 cm = 1,8 m ; cercle 18,84 cm et 31,4 m ; piste 2 × 30 + 3,14 × 20 = 122,8 m ; fenêtre 2 × 120 + 80 + 3,14 × 80 ÷ 2 = 445,6 cm. Applications : 600 m ; 3,52 m ; 0,7 cm ; 660 cm ; ≈ 31,4 cm ; ≈ 18,84 m.
- F1 ex. 1 a–f : 5 000 m ; 370 cm ; 4,5 m ; 8,2 cm ; 400 m ; 0,6 m. Ex. 2 : 95 cm < 1 050 mm < 1,2 m < 0,013 km. Ex. 3 : 16,7 cm. Ex. 4 : 23 cm ; 9,2 m ; 420 cm = 4,2 m. Ex. 5 : 6 cm.
- F2 ex. 1 : ≈ 15,7 cm ; 31,4 m ; 7,85 cm. Ex. 2 : ≈ 18,84 cm ; 125,6 m ; 3,14 m. Ex. 3 : rayon ≈ 10 cm. Ex. 4 : ≈ 122,8 m. Ex. 5 : ≈ 445,6 cm. Ex. 6 : 3,14 × 60 × 100 = 18 840 cm, soit ≈ 188,4 m.
- Activité : quotients 22/7 ≈ 3,14 ; 75,4/24 ≈ 3,14 ; 220/70 ≈ 3,14 ; 94,2/30 = 3,14 ; cerceau ≈ 251,2 cm (environ 251 cm ou 2,5 m). P = πd.
- Autoévaluation PDF Q1–Q5 : 2 300 m et 5,6 cm ; 17 cm ; ≈ 62,8 cm ; ≈ 25,12 m ; ≈ 15,7 cm (longueur de l'arc uniquement).
- L'essentiel : 470 cm et 0,85 km ; 16,5 cm ; ≈ 15,7 cm ; ≈ 62,8 cm ; 3 × 4 + 3,14 × 4/2 = 18,28 cm.
- En ligne Q1–Q5 : mêmes résultats que PDF ; Q6 longueur + largeur = 10 ; couples positifs non ordonnés (9,1), (8,2), (7,3), (6,4), (5,5) en cm. Les figures interactives sont cohérentes : rectangle (rapport 180/75 = 6/2,5), diamètre passant par le centre, rayon du centre au cercle, demi-cercle et diamètre distincts.

### 6e ch. 9

- Cours : 178 = 24 × 7 + 10 ; 2 457 = 7 × 351 ; 45,6 ÷ 8 = 5,7 ; 13 ÷ 4 = 3,25 ; 3,25 €/ami ; 130 = 48 × 2 + 34, donc 3 cars ; 1,55 €/cahier. Applications : 365 = 7 × 52 + 1 ; 31,5 ÷ 7 = 4,5 ; 100 = 12 × 8 + 4 ; 75 = 8 × 9 + 3 (3 élèves).
- F1 ex. 1 (quotient, reste) : (7,3), (7,1), (7,7), (11,1). Ex. 2 : vrai ; faux (reste 11 ≥ 8). Ex. 3 : (65,3), (83,4), (52,5). Ex. 4 : (7,10). Ex. 5 : 9 équipes et 3 élèves. Ex. 6 : 3 cars.
- F2 ex. 1 : 6,3 ; 4,5 ; 1,34. Ex. 2 : 3,25 ; 0,875 ; 0,66. Ex. 3 : 5,7 × 8 = 45,6. Ex. 4 : 3,25 €. Ex. 5 : 1,55 €. Ex. 6 : 3,2 km = 3 200 m. Les divisions posées sont cohérentes avec les résultats.
- Activité : 5 boîtes = 120 œufs ; 10 = 240 ; 178 permet 7 boîtes et 10 œufs restants ; 178 = 24 × 7 + 10.
- Autoévaluation PDF : q = 7, r = 5 ; 47 = 6 × 7 + 5 ; 4,2 ; 1,25 ; 13 voitures.
- L'essentiel : q = 9, r = 3 ; 75 = 8 × 9 + 3 ; 2,3 ; 0,875 ; 80 = 6 × 13 + 2, donc 13 boîtes complètes.
- En ligne Q1–Q5 : mêmes résultats que PDF ; Q6 candidats 23, 27, 31, 35, 39 ; unique 31 = 4 × 7 + 3 = 5 × 6 + 1. Illustration Q5 : 12 groupes de 4 et un groupe de 2, total 50.

### 6e ch. 10

- Cours : 18 et 30 (somme 48, écart 12) ; 15 € et 45 € (rapport 3) ; 15 élèves ; motif 4, 7, 10, puis étape 10 : 31 ; 4 lapins et 6 poules, 28 pattes. Applications : 20 et 30 ans ; gomme 1,50 € et stylo 6 € ; 61 allumettes ; 4 motos et 8 voitures (40 roues).
- F1 ex. 1 : 18 ; ex. 2 : fils 10 ans, père 40 ans ; ex. 3 : cahier 2,50 €, livre 7,50 € ; ex. 4 : Bilal 10 €, Ana 20 €, Chloé 15 €.
- F2 ex. 1 : étape 5 = 16, étape 8 = 25. Ex. 2 : étape 50 = 151. Ex. 3 : 7 pièces de 2 € et 5 pièces de 1 € : 12 pièces et 19 €. Ex. 4 : 20, 21, 22 (somme 63). Les parts égales et les motifs de carrés accolés sont cohérents avec les solutions.
- Activité : 24 et 24 ne vérifient pas l'écart ; essais 20/32 (52), 15/27 (42), 18/30 (48) ; seule solution 18 et 30. Exemple inventé : livre 12 €, cahier 3 €, somme 15 €, écart 9 €.
- Autoévaluation PDF : Q1 quantités égales ; Q2 Léa 13, Tom 17 ; Q3 Ben 10, Ali 30 ; Q4 13 allumettes (règle +3) ; Q5 vérification (voir suggestion 6E10-02).
- L'essentiel : une part 7 € ; Nino 19, Zoé 31 ; petit morceau 8 m, grand 40 m ; 21 carreaux (règle +4) ; proposition Eva 14/Sam 6 fausse (écart 8, pas 6 ; solution Eva 13/Sam 7).
- En ligne : Q1 Léa 13, Tom 17 ; Q2 Ben 10, Ali 30 ; Q3 13 allumettes ; Q4 Zoé 6, Léo 18 ; Q5 non, tee-shirt 23 € ; Q6 4 lapins, 6 poules ; Q7 quantités égales ; Q8 vérifier toutes les conditions. Vérification des SVG : parts égales Q2 et Q4 ; proportions 13:4 en Q1, 23:12 en Q5, 3 parts de 5 en Q7.

Bilan : 4 erreurs certaines (dont les occurrences groupées par cause), 9 suggestions. Aucun résultat chiffré des solutions contrôlées n'est à remplacer ; les corrections certaines concernent l'exactitude des règles générales et le renvoi d'entraînement.

FIN DU RAPPORT
