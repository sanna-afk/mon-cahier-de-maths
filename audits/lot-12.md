# Lot 12

Date : 24/12/2026. Commit de `main` lu : `082e9f3576e5e510cdf2cc35e340039067735509`.

## Fichiers réellement ouverts

PDF obtenus par la méthode 3 (connecteur GitHub, au SHA indiqué ; décodage base64 et vérification de leur empreinte Git). Tous lus, puis les 45 pages rendues et examinées visuellement, dont les figures, blocs, tableaux et graphiques.

| Fichier (dans `5e/chNN/`) | ch17 | ch18 | ch19 | ch20 |
|---|---:|---:|---:|---:|
| `cours.pdf` | 2 | 2 | 2 | 2 |
| `fiche1.pdf` | 1 | 1 | 1 | 1 |
| `fiche2.pdf` | 1 | 1 | 1 | 1 |
| `corriges.pdf` | 3 | 3 | 3 | 4 |
| `autoeval.pdf` | 2 | 2 | 2 | 2 |
| `activite.pdf` | 1 | 1 | 1 | 1 |
| `activite-corrige.pdf` | 1 | 1 | 1 | 1 |
| Total | 11 | 11 | 11 | 12 |

Site publié : les huit pages `#5e-17-essentiel`, `#5e-17-point`, `#5e-18-essentiel`, `#5e-18-point`, `#5e-19-essentiel`, `#5e-19-point`, `#5e-20-essentiel`, `#5e-20-point` (ouvertes dans le navigateur). Pour les points : 7, 5, 7, 12 questions respectivement ; 31 réponses et rappels, 52 indices affichés (12, 9, 12, 19). Figures interactives examinées avec leur géométrie SVG. Les PDF sont figés au SHA ; les rubriques interactives sont celles effectivement servies par le site lors de la lecture (pas un instantané Git de ces pages). Aucun PDF manquant. `CONSIGNES.md` et `SUIVI.md` relus.

## 5e ch. 17 — Grandeurs en fonction d'autres

### Erreurs certaines
Aucune erreur de calcul ni figure fausse relevée.

### Suggestions

- **5E17-01 — Lecture inverse, éviter d'induire une réponse unique.** `autoeval.pdf`, p. 1 Q4 et p. 2 corrigé : « Sur un graphique, tu connais l'ordonnée d'un point de la courbe. Que lis-tu, et sur quel axe ? » / « Je lis son abscisse, sur l'axe horizontal. » En ligne, « Je fais le point » Q3, l'indice dit : « On va horizontalement jusqu'à la courbe, puis on descend lire sur l'axe horizontal. » La réponse de vocabulaire est correcte, mais la lecture inverse peut fournir plusieurs abscisses, comme le cours lui-même avec 7 °C à 8 h et à 20 h. Mieux distinguer le point donné et la recherche de tous les points : « Je cherche la ou les abscisses correspondantes sur l'axe horizontal. » Indice : « Je repère toutes les intersections avec la courbe, puis je lis les abscisses. »
- **5E17-02 — Précision sur les relevés.** `activite.pdf`, p. 1, Q2 : « À quelle heure faisait-il le plus chaud ? le plus froid ? » et Q3 : « À quelles heures faisait-il 7 °C ? » La station relève la température toutes les deux heures. Le graphique relie les relevés mais ne mesure pas effectivement entre eux. Préférer « D'après le graphique, … » ou « Parmi les températures relevées, … » (également au corrigé et au cours p. 1 §4). L'interprétation scolaire du graphique est cohérente.

### Contrôle des réponses

- Cours : P = 4c ; c = 0 à 6 donne 0, 4, 8, 12, 16, 20, 24. Forfait 20 + 5n : 20, 30, 40, 50, 70 ; non proportionnel. Graphiques : à 12 h 14 °C, 7 °C à 8 h et 20 h, maximum figuré 15 °C à 14 h ; axes gradués et points concordants. Applications : A = c² ; 1, 4, 9, 16 ; non alignés avec l'origine ; 2 °C à 4 h.
- Fiche 1 : ex. 1 P = 4c, P = 1,1n, A = 5ℓ ; ex. 2 3, 5, 7, 13, 23 ; ex. 3 1, 4, 9, 16, 25. Fiche 2 : ex. 1 P = 3 + 2n donne 3, 5, 7, 9, 11, 13, droite ne passant pas par l'origine ; ex. 2 seul le premier graphique est proportionnel ; ex. 3 3 °C et 7 °C ; ex. 4 environ 11 h 20 et 16 h (11→14 °C pendant 10–12 h, seconde intersection sur le point 16 h) ; ex. 5 10 h (4 à 14 h). Les graphiques des corrigés matérialisent les bonnes lectures.
- Activité : 7 et 13 °C ; max 15 °C à 14 h, min 2 °C à 4 h ; 7 °C à 8 et 20 h ; heure en abscisse, température en ordonnée ; pas de proportionnalité (7 × 2 ≠ 13). Auto-évaluation : 4c ; 12 ; grandeur de départ ; abscisse ; alignement avec l'origine.
- En ligne, L'essentiel : 8ℓ, 40, ℓ et A, 4 kg→10 €, forfait 3h + 2 non proportionnel. Je fais le point Q1–7 : 4c ; 12 ; abscisse ; points (1 ; 4), (2 ; 8), (3 ; 12) ; oui, coefficient 3 ; grandeur de départ ; points alignés avec l'origine. Vérification des graphiques et des côtés figurés : conforme.

## 5e ch. 18 — Pensée informatique

### Erreurs certaines
Aucune erreur numérique ou d'angle relevée.

### Suggestions

- **5E18-01 — Distinguer une formule écrite et un véritable bloc Scratch.** `cours.pdf` p. 1 §1–2 (également la figure de `activite.pdf` et `fiche1.pdf` ex. 1) : blocs violets « dire L * l » et « dire (réponse + 3) * 2 ». Dans Scratch, saisir ces caractères dans le champ texte de « dire » n'évalue pas la formule ; il faut imbriquer les blocs Opérateurs et les reporters Variables/Capteurs. Les figures schématiques sont lisibles mais présentées comme du Scratch. Ajouter un exemple avec les blocs réellement imbriqués (au moins une multiplication et l'expression avec parenthèses), ou signaler explicitement qu'il s'agit d'une représentation simplifiée à transposer en blocs. Les résultats mathématiques restent justes.
- **5E18-02 — Taille du carré.** L'essentiel, dernière question : « Que changes-tu pour tracer un carré deux fois plus grand ? » Réponse attendue : doubler la longueur des déplacements (100 pas dans l'exemple). « Deux fois plus grand » ne précise pas s'il s'agit du côté ou de l'aire ; avec un côté double, l'aire quadruple. Écrire « un carré dont le côté est deux fois plus long » pour que la grandeur demandée soit explicite.

### Contrôle des réponses

- Cours : 7 × 4 = 28, (5 + 3) × 2 = 16 et 5 + 3 × 2 = 11 ; carré 4 déplacements de 100 et 4 rotations de 90°, triangle équilatéral 3 déplacements de 100 et rotations de 120°. Périmètre 2(L + l). Applications : (6 − 2) × 5 = 20 ; demander le côté puis multiplier par 4 ; hexagone régulier, côté 50, 6 rotations de 60° ; carré, déplacer de 50 au lieu de 100.
- Fiche 1 : 8 × 5 = 40 ; 8, 20, 11 ; 2 × réponse + 5, réponse / 2, réponse × réponse ; 22 car (22 + 3) × 2 = 50. Fiche 2 : carré de côté 100 ; angles de rotation 120°, 90°, 60°, 72° ; rectangle 120 × 60 (répéter deux fois avec deux quarts de tour) ; cinq marches de 20 (avancer, gauche 90°, avancer, droite 90° ; en supposant le lutin orienté vers la droite au départ, comme dans la figure mentale). Ne pas rouvrir le point de l'orientation initiale déjà refusé dans le suivi ; les rotations relatives sont exactes.
- Activité : 5 × 3 = 15, aire du rectangle ; entrées longueur et largeur, sortie aire ; 2(5 + 3) = 16, puis côté × côté pour le carré. Auto-évaluation : entrée, 15, réponse × 3, 4 et 90°, 120° et non 60°.
- En ligne, L'essentiel : sortie, 13, réponse / 2 + 10, 6 et 60°, déplacement de 100. Je fais le point Q1–5 : 15 ; 3 × réponse ; 4 et 90° ; 120° ; entrée. Figures : rotations extérieure de 120° et angle intérieur de 60° correctement distingués, carré correct.

## 5e ch. 19 — Probabilités

### Erreurs certaines

- **5E19-01 — Équiprobabilité des positions, pas des lettres.** `corriges.pdf` p. 1, fiche 1 ex. 2 : « Chaque lettre a la même chance d'être tirée. La probabilité est égale au quotient du nombre de cas favorables par le nombre de cas possibles. Il y a 8 lettres. » L'ex. 1 indique au contraire à juste titre « La lettre B apparaît 2 fois dans le mot, mais elle ne compte que pour une seule issue. » Les sept lettres différentes de PROBABLE ne sont pas équiprobables : B vaut 2/8, P vaut 1/8. Corriger la justification : « On choisit au hasard une des huit positions du mot (chacune a la même probabilité). Les positions sont équiprobables, mais les lettres obtenues ne le sont pas. » Conserver les résultats. Même distinction à expliciter au `cours.pdf` p. 1 §2, exemple 1 : les trois résultats 1, 2 et 3 sont les issues numériques ; ce sont les six secteurs égaux que l'on compte dans le quotient, non trois issues numériques équiprobables. Cela consolide la définition donnée en §1 au lieu de la contredire en pratique.
- **5E19-02 — Protocole expérimental ne répondant pas à la question sur le dé de Sami.** `activite.pdf` p. 1 : « Sami pense que son dé “sort plus souvent le 6”. Pour vérifier, la classe va lancer des dés. » Q1 « Lance un dé 30 fois » ; Q3 « Regroupe les résultats de toute la classe et calcule les nouvelles fréquences. » `activite-corrige.pdf` p. 1 Q3 : « Avec plusieurs centaines de lancers, les six fréquences sont en général plus proches les unes des autres. » Q5 : « Il faut lancer ce dé un très grand nombre de fois. » Mélanger les lancers de dés différents ne permet pas de tester le dé particulier de Sami. Même avec un grand effectif, si un dé est déséquilibré, les fréquences ne sont pas nécessairement proches les unes des autres. Par exemple si tous les dés ont P(6)=1/3, la fréquence de 6 se stabilise près de 1/3, pas de 1/6. Correction de l'activité : « La classe lance le même dé, celui de Sami, à tour de rôle » ; au corrigé Q3 « Si ce dé est équilibré, les fréquences devraient être proches de 1/6 ; l'augmentation du nombre de lancers permet d'obtenir une estimation plus stable de la probabilité de chaque face. » Q5 : le taux de 6 peut faire suspecter un déséquilibre, mais l'absence de signal sur cette seule face ne prouve pas l'équilibre (voir 5E19-04).
- **5E19-03 — Hypothèse nécessaire dans un exemple du cours.** `cours.pdf` p. 1 §3 : « 50 lancers d'un dé » puis « La probabilité de chaque face est 1/6 ≈ 0,17. » Un dé n'est pas nécessairement équilibré, précisément le sujet de l'activité de ce chapitre. Intituler « 50 lancers d'un dé équilibré » ; garder le reste et les fréquences. Le cours ne doit pas faire passer l'équilibre pour un fait acquis indépendamment de l'hypothèse.

### Suggestions

- **5E19-04 — La fréquence d'une seule face est compatible avec l'équilibre, mais ne permet pas de conclure sur les autres.** En ligne, Je fais le point Q4 : « Sur 1 000 lancers d'un dé, le 6 sort 167 fois. Le dé semble-t-il équilibré ? » La réponse affirme qu'il semble équilibré, à partir de 0,167 ≈ 1/6. La fréquence observée du 6 est bien compatible avec un dé équilibré. Elle serait également compatible avec un dé non équilibré de probabilités P(1)=1/2, P(2)=P(3)=P(4)=P(5)=1/12, P(6)=1/6. Reformuler la demande : « La fréquence du 6 est-elle compatible avec un dé équilibré ? » Réponse : « Oui, pour cette face. Pour juger de l'équilibre du dé, il faudrait examiner les fréquences de toutes les faces. » Adapter le rappel/indices en conséquence.
- **5E19-05 — Vocabulaire.** `corriges.pdf` p. 3 fiche 2 ex. 3, « Le dé est probablement truqué. » L'excès de 6 (410 au lieu d'environ 200 pour 1 200 lancers d'un dé équilibré) est très probant quant au déséquilibre, mais ne prouve pas une manipulation intentionnelle. Proposer « Ce résultat fait fortement suspecter que le dé n'est pas équilibré. »

### Contrôle des réponses

- Cours : roue 6 secteurs, 1 sur 3 secteurs, 2 sur 2, 3 sur 1 : P(1)=1/2, P(3)=1/6, P(impair)=2/3. Échelle des probabilités : 3 à 1/6 et 1 à 1/2, correct. Jeu de 32 cartes : 4/32=1/8, 8/32=1/4. Effectifs 7+9+10+6+8+10=50 ; fréquences 0,14 ; 0,18 ; 0,20 ; 0,12 ; 0,16 ; 0,20 (somme 1). Applications : 1/5 ; 2/6=1/3 ; environ 100 ; 12/60=0,2. Pas de nouvelle remarque sur l'espacement des abscisses ni l'énoncé de convergence, déjà refusés dans SUIVI.
- Fiche 1 : sept issues P,R,O,B,A,L,E ; B=2/8=1/4, voyelle=3/8, Z=0 ; 1/6, 4/6=2/3, 4/6=2/3 ; roue 1/2, 1/3, 1/6, somme 1 ; construction 3 secteurs A, 4 B, 1 C. Les roues du cours, de la fiche et du corrigé ont les bons nombres de secteurs et les bonnes étiquettes. Fiche 2 : 28/50=0,56 ; environ 100 fois le 1 ; 410/1200≈0,342 contre 1/6≈0,167, environ deux fois la valeur attendue.
- Activité : exemple 4,6,5,3,7,5 (30 en tout) ; fréquences arrondies 0,13 ; 0,20 ; 0,17 ; 0,10 ; 0,23 ; 0,17. Auto-évaluation : pile/face ; 3/6=1/2 ; secteurs 180°, 120°, 60° donnant 1/2, 1/3, 1/6 ; 12/40=0,3 ; fréquence proche de la probabilité.
- En ligne L'essentiel : M,A,T,H,S ; 2/10 ; 1/2 ; 54 % ; 2 000 essais de préférence. Je fais le point Q1–7 : 1/2 ; 1/2, 1/3, 1/6 ; 0,3 ; 0,167 (interprétation à corriger selon 5E19-04) ; 1/5 ; pile/face ; valeurs proches. Les roues interactives de 180°/120°/60° et à 5 secteurs de 72° ainsi que les six faces du dé sont cohérentes.

## 5e ch. 20 — Espace et volumes

### Erreurs certaines

- **5E20-01 — Dessin de départ absent.** `fiche1.pdf` p. 1, ex. 1 : « Recopie et complète la perspective d'un cube de 3 cm (les arêtes cachées en pointillés). » Le rendu visuel ne contient aucun dessin du cube à recopier et compléter : le cadre ne contient que le texte (contrairement à l'exercice 2, illustré). Le corrigé p. 1 explique et représente bien le cube complet. Ajouter une perspective partielle correspondant à ce corrigé (face avant et quelques arêtes fuyantes, avec indication d'arête 3 cm), ou reformuler « Dessine en perspective cavalière un cube d'arête 3 cm. Représente les arêtes cachées en pointillés. » Le mot « complète » impose normalement un support à compléter.

### Suggestions

- **5E20-02 — Fournir la vue demandée dans l'auto-évaluation imprimable.** `autoeval.pdf` p. 1 Q6 « Combien y a-t-il de cubes ? Dessine la vue de face. » p. 2 : « 4 cubes à gauche et 2 cubes à droite. » Le texte est correct, mais la vue demandée n'est pas dessinée dans le corrigé PDF. Ajouter le même dessin que l'équivalent en ligne : deux colonnes de quatre et deux carrés respectivement, alignées en bas. Cela permet à l'élève de comparer réellement sa représentation.

### Contrôle des réponses

- Cours : pavé L × ℓ × h, cube a³, prisme droit aire de base × hauteur ; triangle rectangle 3 et 4, aire 6 cm², puis 60 cm³ ; 2,5 m³=2 500 L, 750 cm³=0,75 L ; disque rayon 5 cm, 25π≈78,5 cm² ; cylindre 3 et 10 : 90π≈282,7 cm³. Sur l'empilement : 3+2+1 derrière, 1+1 devant, total 8 ; vues de face (3,2,1), du dessus (3 cases derrière, 2 devant), de droite (2,3) : concordent. Applications : cube d'arête 3 en perspective ; 8 × 5 × 2,5=100 cm³ ; 4 500 cm³=4,5 L ; 28π≈88,0 cm³.
- Fiche 1 : cube 12 arêtes, 9 visibles, 3 cachées dans la perspective proposée ; patron 2 rectangles 4×2,5, 2 rectangles 4×2, 2 rectangles 2×2,5, tracé du corrigé sur grille cohérent (8,5,4 carreaux) ; les deux patrons en croix et en T ferment bien le cube. Fiche 2 : 72 cm³, 125 cm³, 1,5 m³ ; prisme 5×6/2×12=180 cm³ ; 2 L, 1,25 L, 800 L ; aires 9π≈28,3 cm², 100π≈314,2 cm², 16π≈50,3 cm² ; cylindre 360π≈1 131 cm³≈1,13 L ; comparaison 1 000 cm³ vs 325π≈1 021 cm³, différence ≈21 cm³. Empilement ex. 7 : derrière 2,2,1, devant 1, total 6 ; vues de face (2,2,1), dessus 3/1 cases, droite (1,2). Ex. 8 : rangée arrière 2,1, avant 1,3 ; total 7, face 2,3, droite 3,2. Dessins des corrigés concordants avec ces hauteurs.
- Activité : 6 faces rectangulaires, opposées superposables et parallèles ; patron cohérent, face centrale entourée de quatre faces, dernière opposée ; patron 4 × 3 × 2, volume 24 cm³ ; cylindre aire du disque de base × hauteur. Auto-évaluation : pointillés ; six rectangles ; aire de base × hauteur ; 1 L ; πr²h ; empilement 4+1+1+2=8, face 4/2.
- En ligne L'essentiel : faces avant/arrière, six rectangles, 84, 2 500 L, 144π, empilement 7 et vue de face 2/3. Je fais le point Q1–12 : perspective ; patron ; 60 cm³ ; 250 cL ; ≈283 cm³ ; 6 pavés possibles de volume 24 avec dimensions entières (1,1,24 ; 1,2,12 ; 1,3,8 ; 1,4,6 ; 2,2,6 ; 2,3,4) rotations non comptées ; 8 cubes, vue de face 4/2 ; pointillés ; six rectangles ; aire de base × hauteur ; 1 L ; πr²h. Les figures en ligne de perspective, patron et empilement sont cohérentes.

## Bilan

4 erreurs certaines (3 probabilités, 1 dessin de départ en espace), 7 suggestions (2 en ch17, 2 en ch18, 2 en ch19, 1 en ch20). Aucun résultat numérique erroné trouvé ; les priorités sont le raisonnement probabiliste, les hypothèses, et la complétude du support de géométrie. Les autres dessins, codages, tableaux et calculs contrôlés ne montrent pas d'incohérence avérée. Aucun changement de présentation générale demandé.

FIN DU RAPPORT
