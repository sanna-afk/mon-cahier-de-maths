# Lot 31

Date : 25 décembre 2026  
Commit de `main` consulté : `f07b39e2582ab90cf8b8cc7515394a6eb2392d8e`  
Périmètre : première sans spécialité, chapitres 6 à 8 ; terminale spécialité, chapitre 1. CONSIGNES.md et SUIVI.md relus.

## Fichiers réellement ouverts

Méthode 2 : téléchargement au SHA exact, ouverture et extraction du texte de chaque page des PDF, puis rendu et inspection des pages et figures. Les 28 PDF ont été téléchargés à nouveau au SHA ci-dessus et comparés par SHA-256 aux fichiers déjà ouverts : les 28 sont strictement identiques.

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `1reES/ch06/` | 2 | 1 | 2 | 7 | 2 | 1 | 1 | 16 |
| `1reES/ch07/` | 2 | 1 | 1 | 8 | 2 | 1 | 1 | 16 |
| `1reES/ch08/` | 2 | 1 | 1 | 7 | 2 | 1 | 1 | 15 |
| `Tle/ch01/` | 2 | 1 | 1 | 9 | 2 | 1 | 1 | 17 |
| Total | 8 | 4 | 5 | 31 | 8 | 4 | 4 | **64** |

**28 PDF, 64 pages.** Graphiques, arbres, tableaux, sommes, indices, exposants, radicaux et schéma de Hanoï inspectés dans les rendus.

Rubriques HTML réellement ouvertes sur le site publié (non paginées) :

| Chapitre | L'essentiel : exemples lus | Je fais le point : réponses ouvertes |
|---|---|---|
| 1reES 6 | [1reES-06-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1reES-06-essentiel), 8 | [1reES-06-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1reES-06-point), 8/8 |
| 1reES 7 | [1reES-07-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1reES-07-essentiel), 7 | [1reES-07-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1reES-07-point), 7/7 |
| 1reES 8 | [1reES-08-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1reES-08-essentiel), 7 | [1reES-08-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1reES-08-point), 7/7 |
| Tle 1 | [Tle-01-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-01-essentiel), 7 | [Tle-01-point](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-01-point), 7/7 |

29 exemples, 29 réponses et leurs 29 petits rappels lus, aucun bouton d'indice distinct observé. Aucun fichier obligatoire inaccessible. Le site publié n'affiche pas son SHA ; contrôle HTML du contenu au navigateur, pas de test exhaustif du rendu à toutes les tailles d'écran.

## 1re sans spécialité — chapitre 6 : Suites géométriques

### Erreurs certaines

Aucun résultat numérique faux relevé.

### Suggestions

**1REES06-01 — Distinguer effectif observé et effectif moyen d'une génération.** `fiche2.pdf`, p. 1, ex. 8 : « Au début d'une épidémie, chaque malade contamine en moyenne 3 personnes à chaque étape. À l'étape 0, il y a 10 malades. » ; `corriges.pdf`, p. 6 : « À l'étape 8, il y a 65 610 nouveaux malades. » Ce nombre résulte d'un modèle de générations successives : chaque nouvel infecté contribue à la génération suivante ; ce n'est ni le total cumulé ni un effectif constaté. De plus le texte dit « en moyenne ». Préciser dans l'énoncé « On modélise le nombre moyen de nouveaux malades à chaque génération, chaque personne nouvellement infectée contaminant en moyenne trois nouvelles personnes à la génération suivante. » Conclure « le modèle prévoit en moyenne 65 610 nouveaux malades à la génération 8 » ; le seuil de c est à interpréter dans ce modèle. Les calculs sont corrects. Il ne s'agit pas de contester les effectifs non entiers d'un modèle (point déjà traité dans SUIVI.md).

**1REES06-02 — Seuil théorique de diffusion.** `fiche2.pdf`, p. 1, ex. 4 : « À quelle heure tout le monde serait-il au courant ? » ; `corriges.pdf`, p. 5 : « Tout le monde serait au courant à 14 h. » Le modèle donne 486 à 13 h et 1 458 à 14 h pour un lycée de 1 000 élèves. Il franchit le seuil mais ne décrit pas à quel instant tous les élèves distincts ont effectivement entendu la rumeur. Préférer « À quelle heure le modèle théorique atteint-il ou dépasse-t-il l'effectif du lycée ? » et « À 14 h, le seuil théorique de 1 000 est dépassé ; le modèle ne détermine pas l'heure réelle à laquelle tout le monde est au courant. » Le corrigé c explique déjà les limites du modèle ; assurer la cohérence avec b.

**1REES06-03 — Justifier au-delà du premier dépassement.** `corriges.pdf`, p. 2, fiche 1 ex. 6 : « Le placement B est le meilleur à partir de 12 ans. » Le contrat B dépasse A à n=12 (1 601,03 contre 1 600). Pour établir qu'il reste plus avantageux ensuite, et pas seulement aux rangs calculés, ajouter : « Pour n≥12, b(n+1)−b(n)=0,04b(n)≥0,04b(12)>50. Or a(n+1)−a(n)=50 ; l'avance de B augmente donc ensuite. » La réponse de seuil est juste.

### Contrôle des réponses

- Activité : 1,3,9,27 puis 729 à l'étape 6 ; aires 64,48,36,27 puis 20,25 ; 15,1875 ; 11,390625 ; 8,54297, premier seuil au rang 7.
- Cours : 5×2¹⁰=5 120 ; raison 1,5 ; placement 2 954,91 € au rang 8, 3 102,66 € au rang 9 ; 100×2²⁰=104 857 600.
- Fiche 1 : ex. 1 (10,20,40), (40,20,10), (1100,1210,1331) ; ex. 2 oui 2, non, oui 1/3, oui 1,2 ; ex. 3 4×3ⁿ →972, 6×2^(n−1)→768, 16×1,5ⁿ→81 ; ex. 4 1040,1081,60, 1000×1,04ⁿ et 1480,24 ; ex. 5 20000×0,85ⁿ→12282,50, seuil 5 ; ex. 6 A=1000+50n, B=1000×1,04ⁿ, 1250 et 1216,65 à n=5, B devant dès n=12 ; ex. 7 50000×1,02ⁿ, n=10 (59755 puis 60950), boucle tant que ≤60000 ; ex. 8 2^(n−1), 2⁶³≈9,22×10¹⁸, masse ≈3,689×10¹¹ tonnes, ≈461 ans.
- Fiche 2 : ex. 1 A12/G1,02/A−20/G0,5 ; ex. 2 3ⁿ, 64×0,75ⁿ, 6561, ≈6,4, C/D ; ex. 3 quotients ~1,2, 6191,736 ; ex. 4 2×3ⁿ, 486 puis 1458, seuil 14 h ; ex. 5 400×0,7ⁿ, 96,04, n=9 (23,06 puis 16,14) ; ex. 6 10×1,3ⁿ et 12+3n, premier n=3 ; ex. 7 2×0,75ⁿ, ≈0,475 m, n=11 ; ex. 8 10×3⁸=65610, 10×0,9⁸≈4,3, p>2/3 ; ex. 9 dix divisions par 2, 0,4883 mg ; ex. 10 3¹⁹=3486784401, 3²⁰=10460353203.
- Applications : 12,48,3072 ; oui q=0,8 ; 1,025 ; 500×0,9ⁿ décroissante ; 806,35 ; seuil n=5.
- Autoévaluation et Je fais le point : 18/54 ; 4 ; 384 ; 0,92 ; décroissante ; G de raison 1,04 ; n=4 ; 2³⁰≈10⁹.
- L'essentiel : 100/50 ; non ; 405 ; 1,025 ; croissante ; A de raison 30 ; n=5 ; ≈3 g. Renvois cohérents.
- Visuel : tableaux, figures de croissance/décroissance corrects, sans anomalie relevée.

## 1re sans spécialité — chapitre 7 : Répéter une épreuve de Bernoulli

### Erreurs certaines

**1REES07-01 — Ne multiplier par le nombre de chemins que lorsque leurs probabilités sont égales.** `cours.pdf`, p. 2, « Je retiens » : « Répétition indépendante : on multiplie le long d'un chemin, puis par le nombre de chemins. » ; `#1reES-07-point`, Q4, petit rappel : « On multiplie le nombre de chemins par la probabilité d'un chemin. » Cette règle est fausse sans l'égalité des probabilités des chemins retenus. Le cours p. 1 fournit lui-même un contre-exemple : p=0,7, trois répétitions, au moins deux succès. Les trois chemins à deux succès ont chacun une probabilité 0,147, celui à trois succès vaut 0,343 ; on additionne 3×0,147+0,343=0,784, et non quatre fois la probabilité d'un chemin. Correction : « On multiplie les probabilités le long de chaque chemin, puis on additionne les probabilités des chemins correspondant à l'événement. Pour exactement k succès lors de répétitions indépendantes d'une même épreuve, tous les chemins concernés ont la même probabilité ; on peut donc multiplier la probabilité de l'un d'eux par leur nombre. » La réponse Q4 en ligne est juste, mais le rappel doit être rectifié.

### Suggestions

**1REES07-02 — Équilibre de la pièce.** `activite.pdf`, p. 1, « Deux joueurs, Antoine et Blanche, jouent à pile ou face. » ; `fiche1.pdf`, p. 1, ex. 8 (d'Alembert) : « Au XVIIIe siècle, on lance une pièce au plus deux fois et on gagne si on obtient “croix” (face). » Les corrigés calculent avec P(pile)=P(face)=1/2. Préciser « pièce équilibrée » dans les énoncés ; il ne s'agit pas de redemander les hypothèses usuelles d'indépendance des lancers déjà arbitrées dans SUIVI.md, mais d'expliciter la valeur p=1/2 propre à la modélisation.

**1REES07-03 — Pari : probabilité de gain et avantage financier.** `fiche2.pdf`, p. 1, ex. 1 : « Le pari est-il avantageux pour lui ? » Le résultat P(gain)=1−(5/6)⁴≈0,518 montre qu'il a plus de chances de gagner que de perdre. Sans montant de mise/gain, il ne démontre pas une espérance de gain positive. Écrire « A-t-il plus de chances de gagner que de perdre ? » ou préciser des mises égales.

**1REES07-04 — Simulation avec arrêt anticipé.** `corriges.pdf`, p. 6, fiche 2 ex. 5a : « On lance le dé quatre fois. Dès qu'on obtient un 6, la fonction renvoie 1. » Le return arrête la boucle immédiatement ; formuler « On lance le dé au plus quatre fois, et la fonction renvoie 1 dès le premier 6 ; si aucun 6 n'est obtenu, elle renvoie 0. » Le programme et la simulation sont corrects.

### Contrôle des réponses

- Activité : deux parties supplémentaires au maximum, AA/AB/BA donnent la victoire à Antoine, BB à Blanche ; 3/4 et 1/4, partage 48/16.
- Cours : p=0,7, P(SSS)=0,343, P(exactement 2)=0,441, P(au moins 2)=0,784, P(au moins 1)=0,973 ; simulation et arbre corrects.
- Fiche 1 : ex. 1 oui 1/3, non, oui 0,4 ; ex. 2 0,64/0,32 ; ex. 3 0,09/1/15 ; ex. 4 huit chemins, 3/8 et 7/8 ; ex. 5 0,216/0,432/0,648 ; ex. 6 0,00390625/0,31640625/0,421875 ; ex. 7 1/3,1/27,4/9 ; ex. 8 1/2+1/4=3/4, perte 1/4.
- Fiche 2 : ex. 1 1−(5/6)⁴≈0,517747 ; ex. 2 0,001 et 0,999 ; ex. 3 0,4/0,64/0,784/0,8704, seuil 4 ; ex. 4 p=0,25 et 4 répétitions ; ex. 5 range(4), randint(1,6)==6, g/10000 ; ex. 6 fréquences 0,061/0,291/0,419/0,229 contre 0,064/0,288/0,432/0,216 ; ex. 7 1/8, huit favorables sur 64 ; ex. 8 somme 9 : 6+6+3+3+6+1=25 ; somme 10 : 6+3+6+6+3+3=27, donc 25/216 et 27/216=1/8.
- Applications : 1/8 ; 0,36 ; 0,48 ; trois chemins, 3/8 ; 15/16 ; range(4) et random()<0.8.
- Autoévaluation et Je fais le point : 1/3 ; 0,81 ; 3 ; 0,375 ; 0,36 ; 0,3 ; 0,37.
- L'essentiel : 1/8 ; 0,21 ; 4 chemins ; 0,384 ; 0,84 ; random()<0.65 ; 0,406. Renvois cohérents.
- Visuel : arbres pondérés, branches, étiquettes, tableaux et représentations des fréquences conformes.

## 1re sans spécialité — chapitre 8 : Fonctions exponentielles

### Erreurs certaines

**1REES08-01 — Ne pas remplacer un coefficient exact par un arrondi sous le signe égal.** `corriges.pdf`, p. 6, fiche 2 ex. 7b : après « 0,98⁵ ≈ 0,904 », le corrigé écrit « 0,904 × d⁵ = 0,6 » puis « d = 0,664^(1/5), donc d ≈ 0,921. » Ce sont des égalités numériquement fausses, même si le taux final est correct à l'arrondi demandé. Écrire 0,98⁵d⁵=0,6, d=(0,6/0,98⁵)^(1/5)≈0,9213066, donc une baisse d'environ 7,9 %. Ne faire intervenir l'arrondi qu'après l'expression exacte.

### Suggestions

**1REES08-02 — Hypothèse du prolongement exponentiel à des durées fractionnaires.** `activite.pdf`, p. 1, question 4 de la seconde partie : « Lis sur la courbe le nombre de bactéries au bout de 2 h 15 min. Vérifie avec la calculatrice. » Le modèle initial multiplie la population par 4 chaque heure, puis la question 1 de cette partie suppose un même facteur q chaque demi-heure. Ces seules données discrètes ne déterminent pas les valeurs intermédiaires. Ajouter « On suppose que, pour toutes durées égales (y compris les quarts d'heure), la population est multipliée par un même facteur. » Cette règle justifie le facteur 2 au quart d'heure ; la courbe illustre ensuite ce modèle. Ce n'est pas une objection à la modélisation continue d'un effectif.

**1REES08-03 — Préciser la deuxième intersection.** `corriges.pdf`, p. 5, fiche 2 ex. 6 : « Les courbes se coupent entre 10 et 11 ans. » Elles se coupent déjà au point initial (0;1000), puis de nouveau vers 10,36 ans. Écrire « Les courbes se recoupent entre 10 et 11 ans » et conserver le tableau à 10,3/10,4, qui justifie la réponse approchée à 0,1 an. Les nombres du corrigé concordent avec les modèles.

### Contrôle des réponses

- Activité : 4,16,64 milliers ; u(n)=4ⁿ ; facteur 2 au quart d'heure, 2 et 8 milliers, 4^2,25≈22,627 milliers.
- Cours : calculs 16,9,1,5^0,25≈1,10668 ; café 46,1 et 6,579 aux durées indiquées. Courbes conformes.
- Fiche 1 : ex. 1 32,9,25,1,2^3,5 ; ex. 2 100,130,114,0,192,7, croissante ; ex. 3 C1=2ˣ, C2=1,3ˣ, C3=0,8ˣ, C4=0,5ˣ ; ex. 4 2,1,2,≈1,189,≈1,034 ; ex. 5 20 %,5,4 %,−10 % ; ex. 6 +13,4 %, +4,3 %, −11,8 % ; ex. 7 5383,48, taux mensuel ≈0,247 % ; ex. 8 règle de 70 : 35,14,7 ans, coefficients 1,99989/1,97993/1,94872, taux décennal exact ≈7,18 %.
- Fiche 2 : ex. 1 500,40 %,1372,828 ; ex. 2 80 %,≈33 %,≈6,2 mm, lectures 80/64/32,768 ; ex. 3 50×2ˣ,200×0,6ˣ ; ex. 4 60,30,120×0,5^(x/5),≈39,6 ; ex. 5 88,6 %, âge ≈16253 ans (≈16300) ; ex. 6 1400/1338,2 puis 2200/2396,56, 1824/1822,43 à 10,3 et 1832/1833,08 à 10,4 ; ex. 7 0,6^(1/10)≈0,9502, ≈5 %/an, puis ≈7,9 %/an ; ex. 8 2^(1/12)≈1,0595, 523,25 Hz, rapport 2^(7/12)≈1,498307 très proche de 1,5.
- Applications : 25/49 ; décroissante/croissante ; 2/1,260 ; 10 % ; 2000×1,03ˣ ; ≈2285.
- Autoévaluation et Je fais le point : 36 ; décroissante ; 30 % ; −1 % ; 20 ; 80×0,95ˣ ; 5 mg.
- L'essentiel : 8 ; croissante ; 10 % ; −20 % ; 135 ; 1200×1,03ˣ ; 150 mg. Renvois cohérents.
- Visuel : courbes et positions relatives des quatre fonctions exponentielles, courbes de luminosité, températures et intersections correctes ; aucune anomalie de figure relevée.

## Terminale spécialité — chapitre 1 : Raisonnement par récurrence et suites

### Erreurs certaines

Aucun résultat final faux relevé.

### Suggestions

**TLE01-01 — Conclure explicitement la démonstration de Bernoulli.** `cours.pdf`, p. 2, tableau « Démonstration par récurrence », dernière case : « na² est positif ou nul. L'inégalité est vraie pour n + 1. » La preuve établit l'initialisation et l'hérédité, mais il manque la conclusion générale précisément enseignée dans ce chapitre (« Je retiens » : trois étapes). Ajouter en dehors ou en dernière ligne du tableau : « Par récurrence, pour tout n∈ℕ, (1+a)ⁿ≥1+na. » Rien à changer aux calculs.

**TLE01-02 — Tours de Hanoï : démontrer la minimalité, pas uniquement construire une stratégie.** `corriges.pdf`, p. 6, fiche 2 ex. 8b : « Je déplace le plus grand disque sur la tige d'arrivée : il faut 1 déplacement. » La stratégie décrite réalise 2hₙ+1 mouvements, mais l'énoncé définit hₙ comme le *minimum* ; la preuve doit également couvrir une stratégie qui déplace le plus grand disque plusieurs fois. Avant le premier déplacement du plus grand disque, les n autres doivent avoir été empilés sur la troisième tige ; après son dernier déplacement vers la tige d'arrivée, les n autres sont empilés sur la tige restante et doivent être transportés sur lui. Ces deux phases exigent chacune au moins hₙ mouvements ; au moins un mouvement du plus grand est nécessaire. D'où hₙ₊₁≥2hₙ+1. La stratégie donnée réalise exactement ce nombre, donc hₙ₊₁=2hₙ+1. On peut rendre le raisonnement concis tout en distinguant majoration et minoration. Le dessin de la fiche 2 p. 1 montre bien trois tiges.

### Contrôle des réponses

- Activité : u₁ à u₅=3,7,15,31,63 ; uₙ=2^(n+1)−1 ; initialisation/hérédité/conclusion exactes.
- Cours : somme des carrés de 1 à 4=30 ; sommes n(n+1)/2 et (1−q^(n+1))/(1−q) ; Bernoulli par multiplication par 1+a>0 et ajout de na²≥0 ; encadrement pour u₀=0, uₙ₊₁=√(uₙ+2), résultat 0≤uₙ≤uₙ₊₁≤2.
- Fiche 1 : ex. 1 P(0), P(1), P(2) vraies (0,3,15), P(n+1) correct ; ex. 2 uₙ=3ⁿ+1 ; ex. 3 16/40/Σ(k=1 à 10)3k/Σ(k=1 à n)1/k ; ex. 4 somme des carrés, factorisation (n+1)(n+2)(2n+3)/6 au rang n+1 ; ex. 5 4^(n+1)−1=3(4k+1) sous hypothèse ; ex. 6 2^(n+1)≥2n+2≥n+2 ; ex. 7 propriété héréditaire mais initialisation fausse, somme des chiffres 2 ; ex. 8 (Σk)², factorisation (n+1)²(n+2)²/4 au rang n+1 ; ex. 9 fₙ(x)=(x+n)eˣ pour n≥1.
- Fiche 2 : ex. 1 0≤uₙ≤1, v minorée par −1 non majorée, w majorée par 3 non minorée ; ex. 2 différence 2n−3 positive dès rang 2, (1−n)/2^(n+1)≤0 dès rang 1 ; ex. 3 0≤uₙ≤uₙ₊₁≤6, croissance et bornage ; ex. 4 vₙ=−6×0,5ⁿ, uₙ=6−6×0,5ⁿ ; ex. 5 1≤uₙ≤uₙ₊₁≤3 ; ex. 6 seuil 10 (5,98828125 puis 5,994140625), code exact ; ex. 7 1/2,1/3,1/4, uₙ=1/(n+1) ; ex. 8 1,3 puis hₙ=2ⁿ−1 ; ex. 9 uₙ₊₁−√2=(uₙ−√2)²/(2uₙ)≥0, uₙ₊₁−uₙ=(2−uₙ²)/(2uₙ)≤0, décroissance.
- Applications : P(0),P(1),P(n+1) ; 2^(n+2)−3 ; somme 31 ; somme des n premiers impairs n² ; 2n/(n+1)−2=−2/(n+1)<0 ; 2≤uₙ₊₁≤uₙ par récurrence.
- Autoévaluation et Je fais le point : 7^(n+1)−1 multiple de 6 et vérifier P(0) ; 2^(n+1)+2 ; 17 ; 3^(n+1)≥6n+3≥2n+3 ; uₙ−5=−1/(n+1)<0 ; différence 2n+4>0 ; uₙ₊₁≤uₙ₊₂≤3.
- L'essentiel : 5^(n+1)−1 multiple de 4, P(0) ; 2×3^(n+1)−1 ; somme 15 ; 2^(n+1)≥n+2 ; uₙ−3=2/(n+1)>0 ; différence −1/((n+3)(n+2))<0 ; 2≤uₙ₊₂≤uₙ₊₁≤3,5≤5. Renvois corrects.
- Visuel : fractions, indices, radicaux, symboles Σ et schéma à trois tiges avec quatre disques correctement représentés ; pas d'élément illisible relevé.

## Bilan du lot

2 erreurs certaines : règle générale des chemins de probabilités possiblement différentes, et égalités utilisant des arrondis intermédiaires. 10 suggestions de rigueur, modélisation et pédagogie. Aucun résultat numérique final faux identifié. Toutes les figures PDF et réponses interactives ont été contrôlées dans le périmètre indiqué ; la visualisation multi-écrans n'a pas fait l'objet d'un test exhaustif.

FIN DU RAPPORT
