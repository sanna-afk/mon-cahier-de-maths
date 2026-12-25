# Lot 27

Date : 25 décembre 2026  
Commit de `main` consulté : `3447222ed9db0f07af2c498975015f5a004a31e0`  
Périmètre : première spécialité, chapitres 5 à 8. CONSIGNES.md et SUIVI.md rouverts et lus avant de commencer.

## Fichiers réellement ouverts

Méthode 2 : téléchargement des PDF via les URL GitHub raw au SHA exact, ouverture des PDF, extraction du texte page par page, rendu et contrôle visuel des pages. Chaque cellule correspond à un document réellement ouvert.

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `1re/ch05/` | 3 | 1 | 2 | 9 | 2 | 1 | 1 | 19 |
| `1re/ch06/` | 3 | 1 | 1 | 9 | 2 | 1 | 1 | 18 |
| `1re/ch07/` | 3 | 1 | 2 | 10 | 2 | 1 | 1 | 20 |
| `1re/ch08/` | 3 | 1 | 1 | 9 | 2 | 1 | 1 | 18 |
| Total | 12 | 4 | 6 | 37 | 8 | 4 | 4 | **75** |

**28 PDF, 75 pages**. Les pages ont toutes été rendues et regardées ; les vecteurs, projections, codages, arbres, tableaux et tracés ont été comparés aux données. Les signes de racine, flèches sur les vecteurs et barres des événements contraires ont notamment été contrôlés dans les rendus plutôt que déduits de la seule extraction.

Rubriques HTML du site publié, lues après actualisation (non paginées) :

| Chapitre | L'essentiel : exemples lus | Je fais le point : réponses ouvertes |
|---|---|---|
| 5 | [1re-05-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-05-essentiel), 8 | [1re-05-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-05-point), 8/8 |
| 6 | [1re-06-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-06-essentiel), 7 | [1re-06-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-06-point), 7/7 |
| 7 | [1re-07-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-07-essentiel), 9 | [1re-07-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-07-point), 9/9 |
| 8 | [1re-08-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-08-essentiel), 7 | [1re-08-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-08-point), 7/7 |

31 exemples, 31 réponses et leurs 31 rappels lus ; aucun bouton d'indice distinct observé. Les huit rubriques ont été ouvertes. Le site publié n'affiche pas son SHA : les PDF sont ceux du commit exact, les pages HTML sont celles affichées au moment de la lecture. Aucun document demandé ne manque. Les rubriques ont été contrôlées dans le navigateur par leur contenu affiché ; pas de test exhaustif des tailles d'écran.

## 1re — chapitre 5 : Produit scalaire

### Erreurs certaines

**1RE05-01 — Il manque une hypothèse sur l'angle dans l'activité.** `1re/ch05/activite.pdf`, p. 1, Je calcule Q2 : « On garde la même longueur AC, mais l'angle BAC augmente. Que devient la longueur AH ? Et le produit AB × AH ? » Le corrigé ajoute, à juste titre, « Quand l'angle BAC augmente en restant aigu ». Sans cette condition, AH = AC × |cos(BAC)| diminue jusqu'à 90°, puis augmente pour 90° < BAC < 180°. La suite de l'activité distingue bien le cas obtus. Ajouter dans l'énoncé « en restant aigu » (et conserver AB constant). La réponse 2 actuelle sera alors exacte.

**1RE05-02 — La formule en coordonnées ne s'applique pas sans préciser la base.** `fiche1.pdf`, p. 1, ex. 6 : « x est un réel. Pour quelles valeurs de x les vecteurs u et v sont-ils orthogonaux ? » ; `fiche2.pdf`, p. 1, ex. 8 : « Recopie et complète la fonction : elle renvoie le produit scalaire » des vecteurs de coordonnées indiquées. Aucune base orthonormée n'est précisée dans ces énoncés, contrairement à fiche 1 ex. 3. Par exemple pour ex. 6a, u=(x;3), v=(4;−2), dans une base orthogonale de normes 2 et 1, u·v=16x−6, et l'orthogonalité donne x=3/8 et non 3/2. Pour l'ex. 8, le programme xx′+yy′ n'est lui aussi valable que dans une base orthonormée. Ajouter « Dans une base orthonormée » à chacun des deux énoncés, puis rappeler cette hypothèse dans le corrigé. Les résultats actuels en base orthonormée sont corrects.

### Suggestions

**1RE05-03 — Travail d'une force : projection signée et force constante.** `activite.pdf`, p. 1, introduction : « Seule compte la partie de la force dans la direction du déplacement. On multiplie la distance AB par cette partie. » Écrire plutôt « Pour une force constante, le travail est la distance AB multipliée par la composante algébrique de la force dans le sens du déplacement, positive ou négative selon son orientation. » Nommer AC comme le vecteur représentant la force dans le schéma (longueur proportionnelle à sa norme). Q4 et la fiche 1 ex. 7 font déjà apparaître ces notions.

**1RE05-04 — Unité du repère attaché à un carré.** `fiche2.pdf`, p. 1, ex. 6 : « ABCD est un carré. […] On se place dans le repère orthonormé (A ; AB, AD). » La base est de vecteurs orthogonaux et de même norme, mais celle-ci n'est pas nécessairement 1 dans l'unité fixée. Le choix implicite de l'unité est possible : écrire « On choisit le côté du carré comme unité de longueur. » ou « ABCD est un carré de côté 1 » comme à l'exercice 11. Le résultat de perpendicularité reste vrai pour tout carré.

**1RE05-05 — Formule avec le cosinus : vecteurs non nuls.** `cours.pdf`, p. 1, propriété : « AB · AC = AB × AC × cos(BAC) » (puis la formule vectorielle) ; `#1re-05-point`, Q2, petit rappel : « est le produit des deux normes par le cosinus de l'angle entre les vecteurs. » Ajouter explicitement « pour deux vecteurs non nuls » : l'angle d'un vecteur nul avec un autre vecteur n'est pas défini. Dans les deux exemples les vecteurs sont non nuls. La définition précédente règle déjà correctement le cas nul dans le cours.

**1RE05-06 — Formuler la position du projeté sans ambiguïté.** `corriges.pdf`, p. 1, fiche 1 ex. 1b : « à 3 carreaux de A, de l'autre côté de B. » Préciser « à 3 carreaux de A, sur la demi-droite d'origine A opposée à [AB) ». Le schéma et le résultat −15 sont justes.

### Contrôle des réponses

- Activité : 6×3=18 ; dans le cas aigu, AH=AC cos(BAC), diminue jusqu'à 0 à 90° ; travail négatif pour un angle obtus. Produit scalaire AB×AC×cos(BAC).
- Cours : exemples 1 et 2 : 10 et −10 ; ex. 3 : 3×2−6=0 ; ex. 4 : 4, normes 4 et √2, cos=1/√2, angle 45° ; ex. 5 : (16+36−25)/2=13,5 ; ex. 6 : √(9−10+16)=√15.
- Fiche 1 : ex. 1 : 15,−15,0,35 (projections signées 3,−3,0,7) ; ex. 2 : 15,6√2,0,−6 ; ex. 3 : 10,0,−4,2 ; seule b orthogonale ; ex. 4 : 16,0,−16,−8 ; ex. 5 : −8,5,5,9 ; ex. 6 : 1,5 et 1±√3 (base orthonormée) ; ex. 7 : 1500√3 J≈2598 J ; ex. 8 : (4;2) et (2;−4), produit nul et deux normes √20 ; ex. 9 : AC=AB+AD, DB=AB−AD (égalité de vecteurs), produit AB²−AD², équivalence demandée valide.
- Fiche 2 : ex. 1 : 35,23 ; ex. 2 : 5,5 et 22,5 ; ex. 3 : produit 6, longueurs √10, cos=0,6, angle ≈53° ; ex. 4 : cos=0,75, ≈41° ; ex. 5 : 12−12=0 ; ex. 6 : A(0;0),D(0;1),I(0,5;0),J(1;0,5), DI·AJ=0 dans l'unité choisie ; ex. 7 : AH·BC=−8+8=0, BH·AC=−8+8=0, CH·AB=0, orthocentre H ; ex. 8 : 4×3−6×2=0, True ; ex. 9 : 9 et AH=9/5=1,8 ; ex. 10 : 84 pour le carré de la seconde diagonale, 2√21 cm ; ex. 11 : M(0,3;0,8), AM=√0,73≈0,85 ; ex. 12 : 25√3 N≈43,3 N et 25 N.
- Applications : 9,7,0 (orthogonaux),25,21,5.
- Autoévaluation et Je fais le point : 49,20,0 (perpendiculaires),7,14,10,60°, coordonnées (−3;5).
- L'essentiel : 0 et 36 ; −9 ; 1 (non perpendiculaires) ; 1 ; 30 ; −8 ; 120° ; abscisse 4. Renvois cohérents.
- Visuel : projections, équerres, carré, triangle rectangle isocèle et orthocentre conformes. La lettre y et les radicaux du PDF sont correctement rendus, même si l'extraction peut les déformer.

## 1re — chapitre 6 : Suites arithmétiques et géométriques

### Erreurs certaines

**1RE06-01 — Vérification insuffisante du premier rang où le placement B devient meilleur.** `1re/ch06/corriges.pdf`, p. 8, fiche 2 ex. 8c : « Avant 12 ans, le placement A donne plus. Ensuite, le placement B gagne plus de 50 € par an : il reste donc devant. » Le tableau ne montre que n=10,11,12,13 et ne prouve pas l'absence de dépassement avant n=10. En outre, n=0 donne égalité (1000 €). Écrire « Pour n=1 à 11, un tableau des capitaux confirme a_n>b_n ; a_0=b_0. En n=12, b_12≈1601,03>1600. Pour n≥12, b_n≥b_12>1600, donc b_{n+1}−b_n=0,04b_n>64>50=a_{n+1}−a_n. L'écart reste positif. » Compléter le tableau de n=0 à 12 ou expliquer que les différences successives de b_n−a_n sont croissantes. La conclusion « à partir de 12 ans » est bien juste.

### Suggestions

**1RE06-02 — Traiter la raison nulle dans les mémos.** `cours.pdf`, p. 2, propriété : « Si q ≠ 0, pour tout entier naturel n, vn = v0 × qⁿ. » Cette condition est correcte, mais p. 3 « Géométrique : on multiplie par q. vn = v0 × qⁿ. » l'omet ; `activite-corrige.pdf`, p. 1, À retenir et `#1re-06-point`, Q4, idem. Éviter la notation 0⁰ non définie sans convention. Ajouter « si q≠0 » et préciser q=0 : v0 est donné, vn=0 pour tout n≥1. Le cas q=1 donne la somme n+1 dans le théorème des puissances, que l'on peut indiquer en complément. Ne pas changer les exemples.

**1RE06-03 — Limite, croissance stricte, portée de l'hypothèse.** `cours.pdf`, p. 2 : « Variations et limite, pour v0 > 0 et q > 0 » et « q > 1 : la suite est croissante et ses termes deviennent aussi grands que l'on veut. » Préciser « strictement croissante », « tend vers +∞ » ou « au-delà d'un certain rang, tous ses termes dépassent tout seuil fixé » ; 0<q<1 : strictement décroissante et tend vers 0. Si v0<0, les variations s'inversent, et q>1 donne une limite −∞ (et non +∞). Si v0=0 : suite constamment nulle. L'hypothèse de raison positive dans ce paragraphe est bienvenue. Ne pas généraliser à q négatif. Même terminologie dans la fiche 2 ex. 3. La question de limite d'une suite non majorée a déjà été abordée au ch. 2 : ici la monotonie assure la conclusion.

**1RE06-04 — Justifier la pérennité de l'écart de récompenses.** `activite-corrige.pdf`, p. 1, Q3 : « Ensuite, B double chaque jour alors que A augmente seulement de 2. » Très bonne intuition ; rendre explicite le calcul qui suffit à la preuve : B≥32 dès le jour 5, donc son gain quotidien B est supérieur à 2, et l'écart B−A augmente. Le jour 5 est correct.

**1RE06-05 — Modélisation : bien distinguer estimation et effectif exact.** `fiche2.pdf`, p. 1, ex. 7 : « On note pn la population en 2027 + n. » Comme la formule 20000×1,03ⁿ peut donner des nombres non entiers, introduire « estimation de la population fournie par le modèle, à arrondir à l'unité seulement lorsqu'on donne un effectif ». Le corrigé estime déjà correctement p5. Appliquer le même libellé à l'exemple village de L'essentiel et à l'application 6. Même principe que le ch. 2.

### Contrôle des réponses

- Activité : A=(10,12,14,16,18,20), B=(1,2,4,8,16,32) ; A20=50, B20=1048576 ; premier dépassement jour 5 ; S=55 et somme 1 à 100=5050.
- Cours : 67, raison 3, 486, 80×0,9ⁿ, 511. Les démonstrations de somme arithmétique et géométrique sont correctes pour les hypothèses indiquées.
- Fiche 1 : ex. 1 : oui r=−2, non, oui r=−0,5, non ; ex. 2 : 4+3n,64 ; 12−2n,−48 ; ex. 3 : D,C,C, raisons −3,0,25,1/2 ; ex. 4 : r=4,u0=−1, n=507 ; ex. 5 : 1830,2550,18270 ; ex. 6 : 735 (21 termes),1712 (32 termes) ; ex. 7 : 16+2n,66,1050 ; ex. 8 : somme=10,5050, `s=s+k**2` pour la variante ; ex. 9 : 7,15,n(3n+1)/2, 8 étages (100 cartes, contre 126 pour 9).
- Fiche 2 : ex. 1 : oui q=2, non, oui q=1/3, oui q=0,1 ; ex. 2 : 3×2ⁿ,3072 ; 100×0,5^(n−1),6,25 ; ex. 3 : C,+∞ ; D,0 ; D,−∞ ; ex. 4 : q=2,v0=3 ; ex. 5 : 2047,3280,1275 ; ex. 6 : 2⁶⁴−1, masse ≈9,22×10¹¹ tonnes ; ex. 7 : 20000×1,03ⁿ,23185 arrondi, p7≈24597 et p8≈25335, seuil 8 ans ; ex. 8 : 1000+50n,1000×1,04ⁿ ; à 10 ans 1500 contre 1480,24, à 20 ans 2000 contre 2191,12 ; 12 ans est bien le premier rang strict ; ex. 9 : v_{n+1}=0,5v_n,v0=4,v_n=4×0,5ⁿ,u_n=6+4×0,5ⁿ, limite 6.
- Applications : 12−3n,−18 ; r=4,u0=−7 ; 820 ; 5×2ⁿ,320 ; 364 ; 8000×1,05ⁿ.
- Autoévaluation et Je fais le point : −2+5n,58 ; −3 ; 465 ; 7×3ⁿ,189 ; D,0 ; 127 ; 18000×0,85ⁿ.
- L'essentiel : 100−4n,40 ; 5 ; 3240 ; 80×0,5ⁿ,5 ; C,+∞ ; 364 ; 2500×1,04ⁿ. Renvois cohérents.
- Visuel : les points du nuage arithmétique sont alignés sur le support affine, et les 15 cartes (6 paires inclinées et 3 horizontales) sont représentées conformément au problème.

## 1re — chapitre 7 : Probabilités conditionnelles et indépendance

### Erreurs certaines

**1RE07-01 — Définition des événements incompatibles.** `1re/ch07/cours.pdf`, p. 2, après §3 : « Ne confonds pas avec “incompatibles”, qui signifie que P(A ∩ B) = 0. » La définition est A∩B=∅. Elle entraîne P(A∩B)=0 ; la réciproque n'est pas garantie par les axiomes des probabilités, même dans un univers fini possédant une issue de probabilité nulle. Exemple Ω={a,b}, P({a})=0, P({b})=1, A=Ω, B={a} : P(A∩B)=0 mais A∩B={a} non vide. Remplacer par « A et B sont incompatibles lorsqu'ils ne peuvent pas se réaliser simultanément, c'est-à-dire A∩B=∅ ; alors P(A∩B)=0. » Dans un univers fini où toutes les issues ont une probabilité strictement positive, les deux critères sont équivalents. Le paragraphe sur les partitions p. 1 s'appuie sur la définition ensembliste : harmoniser.

### Suggestions

**1RE07-02 — Indépendance d'une succession entière et non seulement deux à deux.** `cours.pdf`, p. 2, §4 : « Des épreuves successives sont indépendantes si le résultat de l'une ne change pas les probabilités des autres. » Pour trois épreuves ou plus, préciser que, à chaque étape, les probabilités des résultats ne dépendent pas de l'ensemble des résultats précédents (lorsque l'événement conditionnant est de probabilité non nulle). L'indépendance deux à deux ne suffit pas pour le produit de trois probabilités ; deux lancers de pièce indépendants et l'indicateur « résultats identiques » fournissent un contre-exemple. L'exemple du cours et tous les produits numériques sont corrects dans le modèle indépendant.

**1RE07-03 — Hypothèses des formules conditionnelles dans les rappels.** `#1re-07-point`, Q1, « Petit rappel : P_A(B) = P(A ∩ B)/P(A) » ; Q2, formule avec A et son contraire ; Q3, formule analogue P_B(A). Ajouter respectivement P(A)>0, 0<P(A)<1 et P(B)>0. Le cours a déjà ces hypothèses dans les paragraphes correspondants et les données de tous ces exercices les vérifient ; les répéter dans les rappels est utile.

**1RE07-04 — Les lancers équiprobables séparément ne sont pas automatiquement indépendants.** `cours.pdf`, p. 1, exemple : « On lance une pièce équilibrée, puis un dé équilibré à 6 faces. » ; `fiche2.pdf`, p. 1, ex. 9 : « On lance n fois un dé équilibré » et « On lance 24 fois deux dés équilibrés ». Les lancers indépendants sont la convention naturelle de ces problèmes, mais sont l'hypothèse qui justifie les produits. Ajouter « de façon indépendante » dans les énoncés (pour deux dés, entre les deux dés et entre les répétitions), ainsi que dans les exemples et rappels analogues de `#1re-07-essentiel` et `#1re-07-point` Q7 et Q9. Il ne s'agit pas de redemander les précisions « au hasard » déjà traitées selon SUIVI.md. La propriété de cardinalité du produit cartésien ne suffit pas à elle seule à l'équiprobabilité des couples.

**1RE07-05 — Protocole de réponse aléatoire : expliciter le modèle.** `fiche1.pdf`, p. 1, ex. 9 : « Pour savoir quelle proportion p d'élèves a déjà triché, on demande à chacun de lancer une pièce équilibrée sans montrer le résultat. » Le calcul supposant indépendance entre le statut « a déjà triché » et le lancer, ainsi que le respect sincère du protocole « face », préciser ces hypothèses. `corriges.pdf`, p. 5 : « Cette méthode protège chaque élève » : préférer « une réponse oui ne révèle pas à elle seule si l'élève a triché ». La réponse non révèle, dans le modèle, qu'il n'a pas triché. Le calcul 0,5+0,5p et l'estimation 24 % sont exacts.

**1RE07-06 — Éviter la causalité dans l'interprétation d'une probabilité conditionnelle.** `activite.pdf`, p. 1, Q3 : « Pour quel film le fait d'être jeune change-t-il la probabilité d'aimer le film ? », et `activite-corrige.pdf`, p. 1 : « le fait d'être jeune change la probabilité d'aimer le film ». Un tableau d'enquête établit une association, pas un effet causal. Écrire « Pour quel film connaître la tranche d'âge modifie-t-il la probabilité que l'on attribue à l'événement “a aimé le film” ? » Le corrigé utilise déjà « savoir que la personne est jeune » pour le film 1, ce qui est approprié.

### Contrôle des réponses

- Activité : film 1 P(F)=P_J(F)=P_{J contraire}(F)=0,75, P(J∩F)=0,45=0,6×0,75 ; film 2 0,7 ; 0,8 ; 0,55 ; intersection 0,48≠0,42.
- Cours : premier arbre 0,18,0,12,0,07,0,63, P(B)=0,25, P_B(A)=0,72 ; exemples 3 et 4 : 0,2=0,2 (indépendants) et 0,18≠0,075 (non) ; deux succès 0,81, un succès exactement 0,18, au moins un 0,99.
- Fiche 1 : ex. 1 : 0,65 ; 0,45 ; 0,75 ; 9/13≈0,69 ; ex. 2 : branches 0,6,0,3,0,8 ; intersections 0,28 et 0,12, total 0,4 ; ex. 3 : 0,25 et 0,24 ; ex. 4 : 0,032 et 0,375 ; ex. 5 : 0,08 et 0,375 ; ex. 6 : p=0,4 ; ex. 7 : 0,0491 et 0,0095/0,0491≈0,19 ; ex. 8 : 3/28,15/28,3/8 ; ex. 9 : 0,5+0,5p ; estimation 0,24.
- Fiche 2 : ex. 1 : oui (0,15), non (0,24≠0,2) ; ex. 2 : oui 1/32=1/32, non 1/3≠1/4 ; ex. 3 : 0,14 ; 0,06 ; 0,76 ; ex. 4 : 0,72 et 0,98 ; ex. 5 : 1/64,27/64,37/64 ; ex. 6 : 0,1296 et 0,3456 ; ex. 7 : 16,24,144,216, totaux 40/360/160/240, indépendance car 0,04=0,1×0,4 ; ex. 8 : 10000 répétitions, au moins un 6, 11/36≈0,306 (fréquence aléatoire) ; ex. 9 : 1−(5/6)ⁿ, seuil 4 (0,518) ; 1−(35/36)²⁴≈0,4914 donc choisir le contraire ; ex. 10 : 0,7 et 0,3 ; ex. 11 : 9 couples, trois couples diagonaux dans le contraire, P(A)=2/3.
- Applications : 0,4 ; 0,38 ; 10/19≈0,53 ; non ; 0,28 et 0,12 ; 7/8.
- Autoévaluation et Je fais le point : 0,25 ; 0,5 ; 0,36 ; oui ; 0,27 et 0,03 ; 0,32 ; 11/36 ; A∩contraire de B ; 16 issues et 1/16.
- L'essentiel : 0,3 ; 0,25 ; 0,28 ; non ; 0,16 et 0,04 ; 0,81 ; 7/8 ; 0,2 ; 1/4. Renvois cohérents.
- Visuel : branches et complémentaires correctement étiquetés, probabilités de chaque embranchement de somme 1, arbres à deux et trois niveaux de choix cohérents, effectifs des tableaux corrects.

## 1re — chapitre 8 : Fonctions dérivées

### Erreurs certaines

Aucun résultat de dérivation ni aucune tangente erronés constatés. Les hypothèses des règles sont correctes dans le tableau du cours ; améliorer leur reprise dans les mémos.

### Suggestions

**1RE08-01 — Ne pas perdre les domaines dans les formules autonomes.** `1re/ch08/cours.pdf`, p. 2, Je retiens : « La dérivée de xⁿ est nxⁿ⁻¹, celle de 1/x est −1/x², celle de √x est 1/(2√x). » puis formule du quotient. Ajouter n entier ≥1, x≠0 pour l'inverse, x>0 pour la racine, et « u et v dérivables sur I, v ne s'annulant pas sur I » pour inverse/quotient. Même dans `#1re-08-point` Q1, Q6, Q7 aux petits rappels. Le tableau du cours p. 1 et p. 2 donne ces hypothèses correctement et les exercices les respectent.

**1RE08-02 — Démonstration du produit : justifier la continuité utilisée.** `cours.pdf`, p. 2, démonstration : « Quand h tend vers 0, A tend vers u′(x), B tend vers v′(x) et v(x + h) tend vers v(x). » Cette dernière assertion résulte de la dérivabilité de v en x. Un ajout élémentaire suffit : v(x+h)−v(x)=h×B tend vers 0 (B tend vers un nombre réel). Ajouter aussi x et x+h dans I. Cela rend la preuve indépendante d'un théorème de continuité éventuellement pas encore abordé.

**1RE08-03 — Vitesse verticale algébrique.** `fiche1.pdf`, p. 1, ex. 7 : « Sa vitesse à l'instant t est h′(t). » La dérivée de la hauteur est la composante verticale algébrique de la vitesse, négative lors de la descente ; la valeur absolue |h′| est la norme de la vitesse dans ce modèle vertical. Écrire « Sa vitesse verticale algébrique (en m/s) est h′(t), positive vers le haut. » Ajouter que le modèle vaut à partir du lancer jusqu'au retour au sol. Le corrigé est juste pour t=0 et t=2.

**1RE08-04 — Passage à un modèle continu en économie.** `fiche2.pdf`, p. 1, ex. 7 : « Le coût de fabrication de x objets, avec x > 0 » ; `corriges.pdf`, p. 7 : « le coût moyen et le coût marginal sont égaux ». La quantité d'objets est entière, mais la dérivation suppose une fonction sur les réels : écrire « On prolonge le modèle de coût aux réels x>0 pour l'étudier. Dans ce modèle continu, C′(x) représente le coût marginal. » Distinguer si nécessaire le coût exact de l'objet supplémentaire C(x+1)−C(x). L'égalité M(20)=C′(20)=50 reste parfaitement correcte.

**1RE08-05 — Quotient nul et variable physique.** `corriges.pdf`, p. 8, fiche 2 ex. 8c : « Un quotient est nul si et seulement si son numérateur est nul. » Ajouter « à condition que son dénominateur soit non nul ; ici (t²+4)²>0 pour tout réel t. » Préciser t≥0 dans l'énoncé et remplacer « t est positif » par « t≥0, donc parmi −2 et 2 on retient 2 ». La dérivée mesure le taux instantané de variation de concentration en mg·L⁻¹·h⁻¹ ; 1,5 et −0,18 sont justes.

### Contrôle des réponses

- Activité : pentes −2 et 2 aux abscisses −1 et 1 ; tableau −6,−2,0,2,4,10 ; dérivée 2x ; quotient de g : 2a+h+3 et g′(a)=2a+3, le produit des dérivées de x par x donnerait 1 et non 2x.
- Cours : tableau des dérivées exact, taux de variation du carré 2x+h, inverse −1/[x(x+h)] ; exemples : 12x²−10x+7, 9x²−4x+3, −2x/(x²+1)², −7/(x−2)².
- Fiche 1 : ex. 1 : 5x⁴,−1/x²,1/(2√x),0,−3/x⁴ ; ex. 2 : 6x−5,3x²+8x−1,−8x³+x,5/(2√x)+3/x² ; ex. 3 : 6x²−2x,8,20 ; ex. 4 : f(2)=3,f′(2)=9, y=9x−15 ; ex. 5 : (1;6) et (3;2) ; ex. 6 : c=3,b=−2,a=3,f=3x²−2x+3 ; ex. 7 : −10t+20,20 m/s,2 s et 21 m ; ex. 8 : x³+3x²h+3xh²+h³, quotient 3x²+3xh+h², limite 3x² ; ex. 9 : y=−x/a²+2/a, A(2a;0),B(0;2/a), milieu M(a;1/a), aire 2 unités d'aire en repère orthonormé.
- Fiche 2 : ex. 1 : 4x−5,15x²+8x,3√x/2 ; ex. 2 : −2/(2x+5)²,−2x/(x²+3)²,−3/(x−4)² ; ex. 3 : 11/(x+2)²,(x²+2x)/(x+1)²,(−x²+2x+3)/(x²+3)² ; ex. 4 : (x²−1)/x²=1−1/x² ; ex. 5 : 50x−20 ; ex. 6 : 5x√x/2 (la fausse méthode de Samir donne bien √x, pas x ; le radical est visible dans le PDF) ; ex. 7 : M′=1−400/x², x=20, M(20)=C′(20)=50 ; ex. 8 : (24−6t²)/(t²+4)², 1,5 et −0,18, t=2 ; ex. 9 : 4x³ puis (n+1)xⁿ, 5x⁴ et 6x⁵.
- Applications : 6x⁵,−2/x³ ; 12x²−7 ; y=x−1 ; 4x+7 ; −3/(3x+2)² ; 11/(x+5)².
- Autoévaluation et Je fais le point : 7x⁶,−1/x²,1/(2√x) ; 6x²−8x+9 ; y=3x−1 ; (3;−8) ; 6x+5 ; −2x/(x²+5)² ; 1/(x+1)².
- L'essentiel : 4x³,5,−3/x² ; −4x³+15x²−7 ; y=5x−16 ; (−2;−11) ; 6x²−10x+2 ; −3/(3x+4)² ; 5/(2x+1)². Renvois cohérents.
- Visuel : sur l'activité, tangentes à x² en −1 et 1 de coefficients −2 et 2, passant par (0;−1) ; sur fiche 1 ex. 6, courbe de sommet (1/3;8/3), A(0;3), B(1;4), tangente en A de coefficient −2 ; sur corrigé ex. 9, pour a=2, M(2;0,5), A(4;0), B(0;1), tracé conforme. Racines et barres de fraction visibles.

## Bilan du lot

4 points à corriger avec certitude (dont hypothèses manquantes et raisonnement incomplet), 18 suggestions. Les résultats numériques des questions affichées en ligne et des corrigés sont justes dans les modèles et hypothèses attendus. Priorités : définition d'événements incompatibles, base orthonormée, domaine de variation de l'angle, preuve du premier dépassement. Vérification visuelle des PDF sans erreur de figure constatée ; contrôle HTML du contenu et des réponses, pas de test responsive exhaustif. Aucune modification du site ni de ses documents.

FIN DU RAPPORT
