# Lot 20

Date : 25/12/2026.
Commit de `main` relu : `311bfa2ec2caefa7e601ea8e767156dd44e7cbd5`.

## Fichiers réellement ouverts

Méthode 3 : récupération des 28 PDF via le connecteur GitHub au SHA de référence, décodage du contenu base64 en PDF et vérification de leur identifiant Git contre l'inventaire au même SHA. Lecture du texte extrait page par page, rendu et inspection visuelle des pages (figures, quadrillages, codages, tableaux, arbres, blocs Scratch). Voici les nombres de pages des PDF réels :

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 3e/ch13 | 2 | 1 | 1 | 4 | 2 | 1 | 1 | 12 |
| 3e/ch14 | 2 | 1 | 1 | 5 | 2 | 1 | 1 | 13 |
| 3e/ch15 | 2 | 1 | 1 | 5 | 2 | 1 | 1 | 13 |
| 3e/ch16 | 3 | 1 | 2 | 6 | 2 | 1 | 1 | 16 |
| **Total** | **9** | **4** | **5** | **20** | **8** | **4** | **4** | **54** |

Les huit rubriques du site publié ont également été ouvertes : [3e-13-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#3e-13-essentiel), [3e-13-point](https://sanna-afk.github.io/mon-cahier-de-maths/#3e-13-point), [3e-14-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#3e-14-essentiel), [3e-14-point](https://sanna-afk.github.io/mon-cahier-de-maths/#3e-14-point), [3e-15-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#3e-15-essentiel), [3e-15-point](https://sanna-afk.github.io/mon-cahier-de-maths/#3e-15-point), [3e-16-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#3e-16-essentiel), [3e-16-point](https://sanna-afk.github.io/mon-cahier-de-maths/#3e-16-point). Les 22 exemples corrigés de L'essentiel et les 22 réponses interactives (5 + 5 + 5 + 7) ont été lus avec tous leurs petits rappels et schémas, sans indice distinct à ouvrir. Figures en ligne contrôlées, y compris les éléments des SVG. Aucun PDF ni rubrique inaccessible. Le site a été consulté en direct ; son SHA de déploiement n'est pas attesté indépendamment, contrairement à celui des PDF. Les scripts Scratch ont été suivis à la main, conformément aux consignes, et non exécutés dans Scratch.

`audits/CONSIGNES.md` et `audits/SUIVI.md` relus avant le lot. Les dés équilibrés et tirages au hasard déjà corrigés dans ce chapitre n'ont pas été signalés à nouveau.

## 3e — chapitre 13 — Transformations

### Erreurs certaines

Aucune.

### Suggestions

- **3E13-01** — `3e/ch13/corriges.pdf`, p. 4, fiche 2 exercice 4, et « Je fais le point », question 5, petit rappel. Citations respectives : « Le rapport est le quotient de la longueur de l'image par la longueur de départ. » et « Pour trouver le rapport, on divise la longueur de l'image par la longueur de départ. » Ces phrases sont correctes dans le contexte des questions, qui précisent que le rapport est positif. Cependant, le cours vient d'introduire les rapports négatifs : le quotient de longueurs donne alors seulement la distance à zéro de k, et non le signe de k. Par exemple, un segment de 5 cm peut avoir pour image un segment de 20 cm avec k = 4 ou k = −4. Pour éviter une généralisation involontaire, écrire dans les deux rappels : « Si le rapport est positif, on divise la longueur de l'image par la longueur de départ. Sinon, ce quotient donne la distance à zéro du rapport. »

### Contrôle des réponses

- Activité d'introduction : distances OA', OB', OC' = 6, 8, 7 cm ; côtés ×2, angles conservés, aire ×4. Le dessin présente bien les six sommets alignés deux à deux avec O, avec le rapport 2 et les côtés correspondants parallèles.
- Cours p. 1 : les quatre transformations figurées sont conformes (pliage selon l'axe, demi-tour, translation de 5 carreaux à droite et 1 vers le haut, quart de tour dans le sens inverse des aiguilles d'une montre autour de C). Exemples des rapports 2 et −1 cohérents sur le quadrillage. Photo : dimensions 4 × 2 cm, aire 8 cm², soit ×4.
- Cours p. 2 : triangle 3-4-5 donne 6-8-10 ; aire 6 × 4 = 24 cm² ; segment 2 × |−3| = 6 cm ; carré 36 × 0,25 = 9 cm² ; maquette 1,5/300 = 0,005, facteur d'aire 0,000025. Applications : 15 × 9 cm, 135 cm² ; 200 cm² ; k = 1/3 ou −1/3 ; symétrie centrale.
- Fiche 1 : ex. 1 symétrie axiale, translation, symétrie centrale, rotation de 90° ; ex. 2 vrai, faux, vrai ; ex. 3 6 cm, 16,5 cm, rayon 3,6 cm ; ex. 4 agrandissement, réduction, agrandissement, réduction, ni l'un ni l'autre (symétrie centrale). Ex. 5 A'B' = 6 cm, B'C' = 8 cm, A'C' = 10 cm ; figure bien homothétique de rapport 2. Ex. 6 longueur 9 cm, A' sur (OA), de l'autre côté d'O, à deux fois la distance ; schéma conforme.
- Fiche 2 : ex. 1 20, 45, 1,25, 20 cm² ; ex. 2 9 × 6 cm, 54 cm², 24 × 2,25 = 54 ; ex. 3 aire divisée par 4 ; ex. 4 k positif 2,5 (agrandissement), 0,4 puis 0,25 (réductions) ; ex. 5 18/450 = 0,04, aire 1,5 × 0,04² = 0,0024 m² = 24 cm² ; ex. 6 20 × 30 cm et 15 × 22,5 cm.
- Autoévaluation PDF et « Je fais le point » : symétrie centrale ; 6 cm ; 28 cm² ; réduction ; k = 4. Schémas en ligne : demi-tour autour d'O, segment de 2 cm transformé en segment de 6 cm de l'autre côté d'O sur les bonnes droites, aire ×4, longueur ×4. Renvois cohérents.
- « L'essentiel » : translation ; 4 cm ; 45 cm² ; agrandissement ; k = 0,75. Cinq résultats concordants.

## 3e — chapitre 14 — Probabilités

### Erreurs certaines

- **3E14-01** — `3e/ch14/fiche1.pdf`, p. 1, exercice 6 (Combien de jetons ?) et `corriges.pdf`, p. 2. Citation : « Un sac contient des jetons A et des jetons B. La probabilité de tirer un jeton A est 3/5. Il y a 12 jetons B. Combien y a-t-il de jetons A ? » Le corrigé déduit : « Cela signifie que, sur 5 parts égales de jetons, 2 parts sont des jetons B et 3 parts sont des jetons A. » Or la probabilité d'un type de jeton est le quotient de leurs effectifs seulement si chaque jeton a la même probabilité d'être tiré. Sans cette hypothèse, un tirage favorisant les A peut donner P(A) = 3/5 avec un effectif différent de 18. Le calcul du corrigé est juste sous l'hypothèse attendue. Correction proposée : « Un sac contient des jetons A et des jetons B, indiscernables au toucher. On tire un jeton au hasard. La probabilité de tirer un jeton A est 3/5… » et préciser au corrigé que les jetons sont équiprobables. Le même oubli subsiste dans `cours.pdf`, p. 2, application 1 : « Un sac contient 4 billes A, 6 billes B et 2 billes C. Calcule P(B). » Ajouter « On tire une bille au hasard. » Ces formulations ne correspondent pas aux tirages déjà précisés dans SUIVI ; elles sont encore présentes au SHA relu.

### Suggestions

Aucune.

### Contrôle des réponses

- Activité : l'exemple d'effectifs (1, 1, 3, 3, 4, 6, 4, 4, 2, 1, 1) totalise bien 30. Tableau des sommes : 36 couples de résultats, effectifs théoriques par somme de 2 à 12 : 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1. P(7) = 6/36 = 1/6 ; P(2) = P(12) = 1/36 ; 7 six fois plus probable que 2. Le regroupement des résultats est présenté comme un constat empirique usuel.
- Cours : dé, P(6) = 1/6 et P(pair) = 3/6 = 1/2 ; urne 3/8 et 5/8 ; P(7) = 0, P(nombre inférieur à 7) = 1 ; P(non 6) = 5/6. Arbre à quatre issues équilibrées : P(deux piles) = 1/4, P(au moins un pile) = 3/4, P(résultats différents) = 1/2. Tableau des dés : P(7) = 1/6, P(12) = 1/36, P(somme ≥ 10) = (3 + 2 + 1)/36 = 1/6. Fréquence 171/1000 = 0,171, proche de 1/6 ≈ 0,167. Applications : 1/2 (tirage uniforme), 1/3, 1/4, 5/36.
- Fiche 1 : ex. 1 issues 1 à 8, multiples de 3 : 3 et 6 ; ex. 2 1/6, 1/2, 1/3, 0 ; ex. 3 1/3, 1/2, 1/6, 1/2 ; ex. 4 1/8, 1/4, 1/32, 3/4 ; ex. 5 1/4 et 3/4 ; ex. 6, avec équiprobabilité, 12/(2/5) = 30 jetons dont 18 A.
- Fiche 2 : ex. 1 12 issues, 1/12, 3/12 = 1/4 ; ex. 2 5/36, 1/6, 1/6 ; ex. 3 1/6, 1/3, 1/2, somme 1. Arbres à 12 et 6 chemins, tableau à 36 résultats et les labels B1, B2 concordent. Ex. 4 fréquence 0,524 = 52,4 % contre 0,5 ; ex. 5 0,62, estimation 31 000 ; ex. 6 l'absence de 6 sur douze lancers n'établit pas que le dé est truqué (elle est même de probabilité (5/6)^12 ≈ 0,112 pour un dé équilibré).
- Autoévaluation PDF et « Je fais le point » : 3 et 6 ; 3/5 ; 0,65 ; 1/4 ; environ 167 sur 1000. Les figures en ligne mettent bien en évidence les deux multiples de 3, les trois boules N et le chemin FF. Renvois corrects.
- « L'essentiel » : nombres premiers 2, 3, 5, 7 ; 4/12 = 1/3 ; 0,92 ; 4 doubles sur 16 = 1/4 ; environ 2500 piles. Cinq résultats concordants.

## 3e — chapitre 15 — Géométrie dans l'espace

### Erreurs certaines

Aucune.

### Suggestions

Aucune.

### Contrôle des réponses

- Activité : cylindre 160π ≈ 503 cm³, cône 160π/3 ≈ 168 cm³, boule 256π/3 ≈ 268 cm³. Ordre : cône < boule < cylindre. Le diamètre de la boule est 8 cm, hauteur des deux autres solides 10 cm. Formules conformes.
- Cours p. 1 : exemples du tableau 24 cm³, 40π ≈ 125,7 cm³, 120 cm³, 500π/3 ≈ 523,6 cm³ ; aire de la sphère 100π ≈ 314,2 cm². Ex. 1 à 4 : 24π ≈ 75,4 cm³ ; 36π ≈ 113,1 cm³ ; 40 cm³ ; 28 274 cm³ = 28,274 L ≈ 28,3 L. Sections (coupes non tangentes) : carré/rectangle de même taille ; disque de même rayon ; rectangle ; figure réduite de la base ; cercle pour la sphère. La distinction disque pour une boule, cercle pour la sphère est respectée.
- Cours p. 2 : 960 cm³ ; rapport 1/3, 240/27 ≈ 8,9 cm³ ; B(5 ; 0 ; 0), C(5 ; 3 ; 0), G(5 ; 3 ; 4), H(0 ; 3 ; 4) ; latitude puis longitude, équateur 0°. Applications : 48π ≈ 150,8 cm³, 288π ≈ 904,8 cm³, 1 cm³ et disque de même rayon.
- Fiche 1 : ex. 1 60, 216, 120, 45π ≈ 141,4 cm³ ; ex. 2 324, 48π ≈ 150,8, 288π ≈ 904,8 cm³ ; ex. 3 2 500 cm³, 3 000 L, 0,75 L, 4 L ; ex. 4 72 L puis 54 L ; ex. 5 6 verres pleins (6 × 48π < 1000 < 7 × 48π). Ex. 6 carré, disque, rectangle, disque, disque réduit ; ex. 7 HM = √(25 − 9) = 4 cm, figure et angle droit en H corrects.
- Fiche 2 : ex. 1 720, 2430, 11,25 cm³ ; ex. 2 6 cm, 36 cm², 216 cm³ ; ex. 3 k = 1/3, 300/27 ≈ 11,1 cm³ ; ex. 4 2400 × 50³ = 300 000 000 cm³ = 300 m³ ; ex. 5 B(6 ; 0 ; 0), D(0 ; 4 ; 0), C(6 ; 4 ; 0), E(0 ; 0 ; 2), G(6 ; 4 ; 2), les sommets et arêtes cotées du pavé correspondent ; ex. 6 nord, est, 90° N.
- Autoévaluation PDF et « Je fais le point » : 20π ≈ 62,8 cm³ ; 60 cm³ ; disque de même rayon ; 1350 cm³ ; G(3 ; 2 ; 5). Figures en ligne du cylindre, du cône, du disque de section et du pavé vérifiées (rayon, hauteur et arêtes étiquetés sur les bons segments). Renvois cohérents.
- « L'essentiel » : 36π ≈ 113,1 cm³ ; 120 cm³ ; carré réduit ; 50 cm³ ; F(6 ; 0 ; 3). Cinq résultats concordants.

## 3e — chapitre 16 — Programmation avec Scratch

### Erreurs certaines

Aucune.

### Suggestions

- **3E16-01** — `3e/ch16/autoeval.pdf`, p. 1 Q3 et Q5, et les deux rubriques en ligne, mêmes compétences. Exemples de citations Q3 : « Quelle figure trace « répéter 8 fois [avancer de 30 pas ; tourner de 45 degrés] » ? » et Q5 : « Quelle longueur trace « carré 25 » ? » ; dans L'essentiel : « Quelle figure trace « répéter 10 fois [avancer de 25 pas ; tourner de 36 degrés] » ? » et « Quelle longueur trace « triangle 50 » ? ». Les réponses correspondent aux déplacements du lutin, à condition que le stylo soit en position d'écriture. La fiche 1 ex. 4 précise déjà « Le stylo est en position d'écriture. » ; le cours descend explicitement le stylo avant de dessiner. Harmoniser les questions autonomes en ajoutant « Le stylo est en position d'écriture. » ou « avec le stylo baissé ». Il s'agit d'une précision sur l'état initial, implicite dans le verbe « trace » ; les résultats géométriques donnés sont bons.

### Contrôle des réponses

- Activité : 50 pas = 5 carreaux ; carré en 4 répétitions à 90°, à 3 répétitions manque le côté gauche, rotation totale 360°. Triangle équilatéral : 3 × 120°, hexagone : 6 × 60°. Frise : 4 boucles du carré, stylo relevé entre motifs, décalage 60 pas = 50 + 10, donc écart 10 ; position et orientation de départ inchangées après chaque boucle de carré (à translation près après le décalage).
- Cours : ex. 1, programme calcule x² − 9 puis dit 16, 0, « négatif » pour 5, −3, 2. Ex. 2 : 3, 4, 6 répétitions et angles de rotation 120°, 90°, 60° ; tracés triangle, carré et hexagone conformes. Ex. 3 : capital 100, 105, 110,25, 115,7625, 121,550625, arrêt après 4. Ex. 4 : quatre carrés de côté 30, décalage 40 donc écart 10 et stylo relevé entre les carrés. Ex. 5 arrivée (30 ; 20). Ex. 6 : fréquence 0,171, probabilité 1/6. Applications : 7 et « négatif » ; 8 répétitions, tourner de 45° ; 2 années car 210 ne dépasse pas 210 et 220,50 oui ; compteur de succès incrémenté pour 1 ou 2 (par exemple condition dé < 3), probabilité 1/3.
- Fiche 1 : ex. 1 a = 8, b = 10 ; n = 16. Ex. 2 résultats 21 et 0, expression x² + 4x, zéros −4 et 0. Ex. 3 prix 2 €, 3 €, 4,50 € ; 6 € implique 120 min = 2 h. Ex. 4 pentagone régulier côté 40 et rectangle 60 × 30. Ex. 5 hexagone 6 itérations de 50 pas et 60°, décagone 10 itérations de 30 pas et 36°. Ex. 6 escalier : répéter 5 fois avancer de 20, tourner à gauche de 90°, avancer de 10, tourner à droite de 90°, arrivée relative (100 ; 50). Les blocs et le dessin de cinq marches correspondent.
- Fiche 2 : ex. 1 n = 1, 3, 9, 27, 81 et k = 0, 1, 2, 3, 4, le programme dit 4. Ex. 2 coefficient 0,9 ; valeurs 20 000, 18 000, 16 200, 14 580, 13 122 ; le programme dit 4. Ex. 3 quatre triangles équilatéraux de côté 30 pas, décalage de 30, bases jointives ; pour six triangles de côté 50, répéter 6 fois, appeler triangle 50, avancer 50, bloc inchangé. Le dessin des quatre triangles est conforme. Ex. 4 : (40 ; 30), ajouter −10 à x avec flèche gauche. Ex. 5 : compte les piles, fréquence voisine de 0,5 ; pour au moins 5, tirage de 1 à 6, condition p > 4, succès / 500, probabilité 1/3. Ex. 6 : compteur de somme 7 sur 1000, deux tirages de 1 à 6, condition a + b = 7, probabilité 6/36 = 1/6 ; programme de correction cohérent.
- Autoévaluation PDF et « Je fais le point » : a = 14, b = 7 ; 20 ; octogone régulier de côté 30 ; n = 32 ; longueur 100 pas ; (−10 ; −10) ; 0,163 proche de 0,167. Figure de l'octogone à huit côtés égaux. Renvois corrects.
- « L'essentiel » : a = 10, b = 4 ; 24 ; décagone régulier de côté 25 ; n = 81 ; 150 pas ; (−15 ; −20) ; 0,524 proche de 0,5. Sept résultats concordants.

## Bilan

28 PDF (54 pages), 8 rubriques Web et 22 questions interactives contrôlés, figures comprises. Une erreur certaine d'hypothèse (3E14-01) et deux suggestions de formulation (3E13-01 et 3E16-01). Les quatre chapitres terminent les lots de 3e.

FIN DU RAPPORT