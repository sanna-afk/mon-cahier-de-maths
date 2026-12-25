# Lot 28

Date : 25 décembre 2026  
Commit de `main` consulté : `3447222ed9db0f07af2c498975015f5a004a31e0`  
Périmètre : première spécialité, chapitres 9 à 12. CONSIGNES.md et SUIVI.md rouverts et lus avant de commencer.

## Fichiers réellement ouverts

Méthode 1 : ouverture de `1re/ch09/cours.pdf` sur le site publié réussie ; pour assurer une version cohérente, méthode 2 pour les 28 PDF : téléchargement depuis GitHub raw au SHA exact, ouverture, extraction du texte page par page, rendu et contrôle visuel des pages.

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `1re/ch09/` | 3 | 1 | 1 | 11 | 2 | 1 | 1 | 20 |
| `1re/ch10/` | 3 | 1 | 2 | 12 | 2 | 1 | 1 | 22 |
| `1re/ch11/` | 3 | 1 | 1 | 8 | 2 | 1 | 1 | 17 |
| `1re/ch12/` | 2 | 1 | 1 | 9 | 2 | 1 | 1 | 17 |
| Total | 11 | 4 | 5 | 40 | 8 | 4 | 4 | **76** |

**28 PDF, 76 pages**, toutes rendues et regardées (notamment figures trigonométriques, courbes, tableaux de signes et de variations, arbres, triangles, radicaux et flèches vectorielles).

Rubriques HTML du site publié, lues après actualisation (non paginées) :

| Chapitre | L'essentiel : exemples lus | Je fais le point : réponses ouvertes |
|---|---|---|
| 9 | [1re-09-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-09-essentiel), 7 | [1re-09-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-09-point), 7/7 |
| 10 | [1re-10-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-10-essentiel), 11 | [1re-10-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-10-point), 11/11 |
| 11 | [1re-11-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-11-essentiel), 7 | [1re-11-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-11-point), 7/7 |
| 12 | [1re-12-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-12-essentiel), 7 | [1re-12-point](https://sanna-afk.github.io/mon-cahier-de-maths/#1re-12-point), 7/7 |

32 exemples, 32 réponses et leurs 32 rappels lus ; aucun bouton d'indice distinct observé. Aucun document demandé ne manque. Les PDF sont ceux du SHA exact ; le site publié n'affiche pas son SHA. Contrôle du contenu HTML dans le navigateur, sans test exhaustif du rendu à toutes les tailles d'écran.

## 1re — chapitre 9 : Trigonométrie

### Erreurs certaines

**1RE09-01 — Roulement : hypothèse et référentiel.** `fiche1.pdf`, p. 1, ex. 7 : « Une roue de vélo a un rayon de 35 cm. a) Quelle distance le vélo parcourt-il quand la roue fait 100 tours ? » et « b) De quel angle, en radians, la roue tourne-t-elle quand le vélo avance de 1,40 m ? » Il faut supposer que la roue roule sans glisser. Dans `corriges.pdf`, p. 3, ex. 7b : « Quand le vélo avance de 1,40 m, un point de la roue parcourt un arc de 1,40 m. » La trajectoire d'un point fixé sur la jante dans le référentiel du sol n'est pas un arc de cercle. Écrire « La roue roule sans glisser : la longueur d'arc correspondant à sa rotation autour de son axe est égale à la distance parcourue par le vélo. » Les résultats 70π m et 4 rad restent justes.

### Suggestions

**1RE09-02 — Longueur d'arc non signée.** `cours.pdf`, p. 1, propriété ; `corriges.pdf`, p. 1, fiche 1 ex. 2 et `#1re-09-point`, Q2, petit rappel : « Sur un cercle de rayon R, un angle de α radians découpe un arc de longueur R × α. » Préciser 0≤α≤2π pour un arc parcouru au plus une fois dans le sens direct ; pour un angle orienté négatif, la longueur parcourue est R|α|. Ne pas confondre longueur et mesure algébrique, puisque le chapitre étudie les réels négatifs. Les exemples sont à α positif.

**1RE09-03 — Énoncer le critère complet de deux points images.** `cours.pdf`, p. 1 : « Les réels x et x + 2π, x + 4π, x − 2π… ont le même point image. » Écrire explicitement « Les réels x et y ont le même point image si et seulement si x−y=2kπ avec k entier relatif. Tout réel a un unique représentant dans ]−π;π]. » Le corrigé fiche 1 ex. 5 donne déjà le bon critère ; le cours gagnerait à l'annoncer.

**1RE09-04 — Nommer le repère et le cas de zéro.** `cours.pdf`, p. 1, définition : « à partir du point I de coordonnées (1 ; 0), dans le sens direct si x > 0, dans l'autre sens si x < 0. » Indiquer « dans le repère orthonormé direct (O;I,J) » et « à x=0 on associe I ». Le repère est représenté et le cas 0 est évident sur la figure, mais le vocabulaire du cours doit les fixer.

**1RE09-05 — Cas a=b dans la démonstration de la formule d'addition.** `fiche2.pdf`, p. 1, ex. 9 autorise « a ≥ b » ; `corriges.pdf`, p. 9, ex. 9 : « l'angle de sommet O du triangle MON mesure a − b. » Pour a=b, M=N et MON n'est pas un triangle. Remplacer par « l'angle non orienté entre les vecteurs non nuls OM et ON mesure a−b » (flèches à conserver), ou traiter d'abord a=b avec cos(0)=1=cos²(a)+sin²(a). Le résultat est exact dans tous les cas.

### Contrôle des réponses

- Activité : longueur 2π ; arcs π, π/2, π/3, soit 180°, 90°, 60° ; point J associé à π/2 (modulo 2π), M(1/2;√3/2).
- Cours : 150°=5π/6, 3π/4 rad=135° ; arc 10π/3≈10,5 ; valeurs π/4 : √2/2 et √2/2, π/3 : 1/2 et √3/2 ; cos(5π/6)=−√3/2 ; sin(9π/4)=√2/2 ; demi-périmètres des polygones à 12,96,384 côtés : 3,1058 ; 3,1410 ; 3,1416.
- Fiche 1 : ex. 1 : 3π/4,7π/6,72°,210° ; ex. 2 : 9π/2 et 2,5 ; ex. 3 : π/2,π,π/3,−π/4,5π/6,7π/2 (même image que −π/2) ; ex. 4 : B π/4, C π/2, D 3π/4, F 5π/4 ; ex. 5 : écarts 2π,2π,2π/3, oui/oui/non ; ex. 6 : π/6,−π/4,2π/3,π/2 ; ex. 7 : 70π m≈220 m, 4 rad ; ex. 8 : OH=√(1−s²/4), MP²=2−2OH, MP=√(2−√3)≈0,5176, demi-périmètre≈3,106.
- Fiche 2 : ex. 1 : 1/2,√2/2,√3/2,1,−1,0 ; ex. 2 : −/+, +/−, −/−, +/+ ; ex. 3 : 1/2,−√2/2,−√3/2,√3/2,−√2/2,−1/2 ; ex. 4 : 0,8 et −2√2/3 ; ex. 5 : 1/2,−√2/2,−1 ; ex. 6 : cos(x),sin(x) ; ex. 7 : ±π/3 ; π/4 et 3π/4 ; π ; ex. 8 : h=45+40sin(θ), hauteurs 65,85,5 ; −π/6 et −5π/6 ; ex. 9 : cos(a−b)=cos(a)cos(b)+sin(a)sin(b), cos(π/12)=(√2+√6)/4.
- Applications : 2π/3 rad,36° ; 3π/2 ; √2/2,1/2 ; −√2/2,−√3/2 ; 0,6 ; −π/4.
- Autoévaluation et Je fais le point : π/4,150° ; 2π cm≈6,3 cm ; −π/6 ; √3/2,√2/2,√3/2 ; −1/2 ; −0,8 ; π/6 et 5π/6.
- L'essentiel : 2π/3,135° ; 6π cm≈18,8 ; π/4 ; 1/2,1/2,√2/2 ; −√3/2 ; −0,6 ; ±π/4. Renvois cohérents.
- Visuel : orientation, quadrants, points images, polygones inscrits et grande roue cohérents ; les racines et fractions sont correctement imprimées.

## 1re — chapitre 10 : Dérivée, variations et extremums

### Erreurs certaines

**1RE10-01 — Méthode de Newton : condition de non-nullité.** `cours.pdf`, p. 2, §5 : « Cette tangente coupe l'axe des abscisses en : xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ) » ; même formule sans condition dans le petit rappel Q7 de `#1re-10-point`. Si f′(xₙ)=0, la tangente horizontale ne coupe pas l'axe ou est confondue avec lui ; la division est impossible. Écrire « Si f est dérivable en xₙ et f′(xₙ)≠0, la tangente coupe l'axe des abscisses en un point d'abscisse ... ». Pour poursuivre, le nouveau terme doit appartenir au domaine et permettre l'itération. Dans `corriges.pdf`, p. 9, fiche 2 ex. 9a, justifier xₙ≠0 avant la division : x₀=2>0 ; la formule de récurrence conserve la stricte positivité, donc par récurrence la division est possible à tout rang. Les calculs numériques sont corrects.

**1RE10-02 — Dérivabilité et signe strict : ne pas déduire plus que la courbe ne donne.** `fiche2.pdf`, p. 1, ex. 1 : « Voici la courbe d'une fonction f définie sur [−3 ; 4]. » puis « b) Dresse le tableau de signes de f′(x). » `corriges.pdf`, p. 6 : « f′(x) est positif quand f est croissante et négatif quand f est décroissante. f′ s'annule aux extremums locaux. » Or la dérivabilité n'est pas donnée ; une fonction strictement croissante dérivable peut de plus avoir une dérivée nulle à un point (ex. x³), et un extremum en borne n'implique pas f′=0. L'exercice doit préciser que f est dérivable et, pour le tableau strict voulu, que les seules tangentes horizontales sont aux deux extrema intérieurs, ou demander de « conjecturer le tableau de signes à l'aide de la courbe ». Pour le corrigé, employer f′≥0 ou f′≤0 et énoncer le théorème de la dérivée nulle pour un extremum intérieur d'une fonction dérivable. Le cours p. 1 donne correctement le critère non strict.

### Suggestions

**1RE10-03 — Domaine et parité dans les rubriques autonomes.** `#1re-10-point`, Q1, petit rappel : « f est paire si f(−x) = f(x), impaire si f(−x) = −f(x). » Ajouter : le domaine doit être symétrique par rapport à 0, et les égalités valent pour tout x du domaine. Le cours p. 1 donne déjà cette hypothèse. Dans l'exemple de L'essentiel x²−1/x², indiquer en une phrase que ℝ privé de 0 est symétrique.

**1RE10-04 — Signe non strict, croissance stricte et extrema.** `autoeval.pdf`, p. 1 Q2 et `#1re-10-point`, Q2 : « f′(x) est négatif sur ]−∞ ; 4] et positif sur [4 ; +∞[. » Écrire f′≤0 puis f′≥0, en signalant f′(4)=0 ; idem dans L'essentiel, exemple 2, avec 1. Le terme négatif est ici employé au sens large (0 compris), donc pas de contradiction mathématique. En `corriges.pdf`, p. 6 ex. 3 : « f′ s'annule en 2, mais sans changer de signe : f est croissante sur ℝ. f n'a pas d'extremum en 2. » Écrire « strictement croissante puisque f′>0 sauf en 2 » ; la seule croissance au sens large ne suffirait pas à exclure un extremum. Pour les règles d'extremum, expliciter que le signe change de part et d'autre d'un point intérieur, et préciser le sens (− vers + : min ; + vers − : max).

**1RE10-05 — Précision de l'approximation de Newton.** `corriges.pdf`, p. 9, fiche 2 ex. 9b : « En trois étapes, on obtient cinq décimales exactes. » x₃=577/408≈1,414215686 alors que √2≈1,414213562. Les cinq premières décimales avant arrondi coïncident ; les arrondis à cinq décimales (1,41422 et 1,41421) diffèrent. Écrire « L'écart absolu vaut environ 2,12×10⁻⁶ » et, si souhaité, la précision des premières décimales sans arrondi.

**1RE10-06 — Support graphique de l'activité.** `activite.pdf`, p. 1, Q3, demande de pente aux points d'abscisses −1 et 1 ; le graphique comporte des tangentes aux abscisses −2, −1 et 0 seulement. La courbe donne bien un minimum en 1, mais ajouter la tangente horizontale au point d'abscisse 1 rendrait symétrique la lecture des deux extrema. Les tracés existants sont conformes.

### Contrôle des réponses

- Activité : f′(x)=0,9(x−1)(x+1), signe +/−/+ ; croissance/décroissance/croissance ; pentes positives en −2, négatives en 0, nulle en ±1 ; extrema locaux f(−1)=1,1 et f(1)=−0,1.
- Cours : f′=3(x+1)(x−3), extrema 10 et −22 ; rectangle A max=25 pour x=5 ; d min=0 pour x=1 ; Newton 2,1,5,17/12,577/408 ; règles de logique et exemples vérifiés.
- Fiche 1 : ex. 1 : paire, impaire, ni l'une ni l'autre, paire ; ex. 2 : +/−/+, extrema 5 et −1 aux abscisses −2 et 1 ; ex. 3 : a) D/C, min −8 à 3 ; b) C/D, max 7 à 2 ; c) C/D/C, valeurs 18 et −14 aux abscisses −2,2 ; ex. 4 : 10,21,−6,46 en −3,−2,1,3 ; min −6 max 46 ; ex. 5 : f′=(x−3)(x+1)/(x−1)², D/C, min 6 à 3 ; ex. 6 : 3x²+2>0, −4/x²−1<0 ; ex. 7 : 2ax+b et sommet −b/(2a) ; ex. 8 : V,F,F ; ex. 9 : extrema 2 et −2 en −1,1, une solution si m extérieur à [−2;2], deux aux bornes, trois à l'intérieur.
- Fiche 2 : ex. 1 : max local 3 en −1, min local −1 en 2, max global 4 en 4 ; signe conjecturé +/−/+ ; ex. 2 : min 0 à −1 et 2, max 4 à 0 et 3 ; ex. 3 : f′=3(x−2)², C strictement, pas d'extremum en 2 ; ex. 4 : V=x(12−2x)², volume max 128 à 2 ; ex. 5 : 10 m,20 m,200 m² ; ex. 6 : x=4,h=2,S=48 ; ex. 7 : min 0 en 1 ; ex. 8 : différence (x−1)²(x+2), dessous si x<−2, dessus si x>−2 sauf x=1, égalités en −2 et 1 ; ex. 9 : 1,5,17/12,577/408 ; ex. 10 : implication et contraposée vraies, réciproque fausse (n²) ; ex. 11 : suffisante non nécessaire, nécessaire et suffisante, nécessaire non suffisante ; ex. 12 : ∃x f(x)>5 ; ∀n uₙ≤100 ; ∃x x>2 et f(x)≤0 ; ex. 13 : différence 0 ou 4, croissance au sens large ; ex. 14 : contradiction de rationalité.
- Applications : paire ; D/C min −13 en 4 ; 3x²+6>0 ; max local 20 en −2 et min local −12 en 2 ; min 4 en 1 max 13 en 4 ; d min 0 en 3.
- Autoévaluation et Je fais le point : impaire ; D/C et minimum atteint en 4 ; ±3, C/D/C ; min 3 à 2 max 12 à 5 ; x=15 ; min 0 en 3 ; 2,25 ; suffisante non nécessaire ; ∃x f(x)<2 ; unique 0,5 ; 5√3 irrationnel.
- L'essentiel : paire ; C/D max en 1 ; D/C/D aux abscisses −2,2 ; min −2, max 2 ; x=10 ; min 0 en 1 ; 19/6≈3,167 ; nécessaire non suffisante ; contraposée vraie ; |x|≥x ; 2ⁿ non arithmétique. Renvois cohérents.
- Visuel : tableaux de signes et variations, doubles barres aux valeurs interdites, courbes de parité, cube et boîte conformes. Pas de résultat numérique incorrect relevé.

## 1re — chapitre 11 : Variables aléatoires

### Erreurs certaines

**1RE11-01 — Indépendance des répétitions et espérance.** `cours.pdf`, p. 1, §2 : « Si on répète l'expérience un très grand nombre de fois, la moyenne des valeurs obtenues est proche de E(X). » La loi des grands nombres requiert notamment des répétitions indépendantes dans les mêmes conditions ; sinon, répéter toujours le résultat du premier lancer ne force pas la moyenne à se rapprocher de l'espérance. Même avec indépendance, une moyenne observée n'est pas garantie exactement proche dans toute réalisation. Écrire « Lors de répétitions indépendantes dans les mêmes conditions, la probabilité que la moyenne observée soit proche de E(X) tend vers 1 quand le nombre de répétitions augmente. » Ou une formulation intuitive équivalente, adaptée à la première. Il s'agit ici d'une hypothèse de modélisation et non d'une reformulation purement stylistique du chapitre de 6e.

**1RE11-02 — Gain attendu ≠ gain observé.** `activite.pdf`, p. 1, À long terme Q2 : « Calcule le gain total pour ces 400 parties, puis le gain moyen par partie. » ; `activite-corrige.pdf`, p. 1 : « Le gain total est −100 € et le gain moyen est −0,25 € par partie. » Les 100,200,100 obtenus Q1 sont des effectifs moyens attendus (ou une estimation de fréquences), non les résultats observés de 400 parties. Écrire « Quel est le gain total attendu sur 400 parties et le gain moyen attendu par partie ? » Réponse : « L'espérance de gain total est −100 € ; l'espérance de gain par partie est −0,25 €. Le gain effectivement observé peut être différent. » Conserver la distinction dans l'encadré À retenir.

**1RE11-03 — Tests groupés : hypothèses du modèle.** `fiche1.pdf`, p. 1, ex. 9 : « On mélange les échantillons de 4 personnes et on teste le mélange. S'il est négatif, on s'arrête. S'il est positif, on teste ensuite chacune des 4 personnes. » Le corrigé p. 4 affirme « Le mélange est négatif si aucune des 4 personnes n'est porteuse du virus. » et assimile exactement les événements. Il manque la condition d'un test parfait du mélange : positif si et seulement si au moins une des quatre personnes est porteuse. Préciser « Dans ce modèle mathématique idéal, le test groupé détecte exactement la présence d'au moins un porteur. » L'espérance 2,3756 tests reste correcte. Dans la conclusion « Cette méthode est plus économique », préciser « en nombre moyen de tests » (coût moindre seulement à coût par test identique, hors autres coûts). Aucune interprétation pratique des performances d'un test réel.

**1RE11-04 — Cas a=0 dans la preuve.** `cours.pdf`, p. 2, démonstration de l'espérance : « aX + b prend les valeurs axᵢ + b avec les probabilités pᵢ. » Cela décrit la loi de aX+b si a≠0 ; si a=0, toutes ces valeurs fusionnent en b avec probabilité 1. La formule développée reste juste. Ajouter « si a≠0 » puis traiter a=0 : E(b)=b. Autre possibilité : écrire la somme sur les événements {X=xᵢ} plutôt que prétendre que les pᵢ sont les probabilités des valeurs distinctes de aX+b.

### Suggestions

**1RE11-05 — Écart type et risque.** `fiche2.pdf`, p. 1, ex. 3b : « Quel placement est le moins risqué ? » ; `autoeval.pdf`, p. 1 Q6 et `#1re-11-point`, Q6 : « Quel jeu est le plus risqué ? » Préciser « au sens de la dispersion des gains mesurée par l'écart type ». La dispersion ne détermine pas tous les aspects du risque, comme la probabilité de perdre. Les conclusions comparatives de dispersion et les calculs des écarts types sont corrects.

**1RE11-06 — Équiprobabilité des billets.** `fiche1.pdf`, p. 1, ex. 5 : « On achète un billet. » Ajouter « choisi au hasard, tous les billets ayant la même probabilité d'être choisis ». Le corrigé compte les billets sur 200 comme issues équiprobables. Même attention au modèle que dans les chapitres de probabilités précédents.

### Contrôle des réponses

- Activité : gains 3,−1,−2 avec probabilités 1/4,1/2,1/4 ; effectifs attendus 100,200,100 sur 400 parties ; gain total attendu −100 €, espérance −0,25 €.
- Cours : loi −4,1,10 avec probabilités 3/6,2/6,1/6 ; P(X>0)=1/2, E=0, E(X²)=25,V=25,σ=5 ; Y=2X+3 : E=3,V=100,σ=10.
- Fiche 1 : ex. 1 : 0,3 ; 0,55 ; 0,45 ; ex. 2 : 0,3 ; E=2,6 ; ex. 3 : −1,2,5 avec 4/6,1/6,1/6, P(X>0)=1/3 ; ex. 4 : sommes 2 à 8, poids 1,2,3,4,3,2,1 sur 16, P(S≥6)=3/8, E=5 ; ex. 5 : gains −2,3,18,98, poids 185,10,4,1 sur 200, E=−0,85 ; ex. 6 : loi 0,1,2 de probabilités 0,1 ; 0,6 ; 0,3, E=1,2 ; ex. 7 : m=12 ; ex. 8 : fonction Python correcte, renvoie 1.0 ; ex. 9 : P(X=1)=0,6561, P(X=5)=0,3439, E=2,3756.
- Fiche 2 : ex. 1 : E=20,V=50,σ≈7,07 ; ex. 2 : E=1,6,E(X²)=6,2,V=3,64,σ≈1,91 ; ex. 3 : E=40 pour chacun, σ=60 et 20 ; ex. 4 : E=11,V=36,σ=6 ; ex. 5 : E=59,σ=7,2 ; ex. 6 : E=0,σ=1 ; ex. 7 : E=p,V=p(1−p) maximale et égale à 0,25 pour p=0,5 ; ex. 8 : code de variance et racine corrects ; ex. 9 : f(x)=x²−2E(X)x+E(X²), min en E(X), de valeur V(X).
- Applications : 0,7 ; E=0,5 ; V=27,25 ; σ≈5,22 ; E(Y)=2,V(Y)=109 ; E=0,2, jeu favorable au joueur.
- Autoévaluation et Je fais le point : 0,2 ; 0,7 ; loi 0,1,2 avec 1/4,1/2,1/4 ; E=0,4 ; E=0 jeu équitable ; V=4,σ=2 ; jeu B plus dispersé ; E(Y)=7,V(Y)=36,σ(Y)=6.
- L'essentiel : 0,4 ; 0,85 ; loi 4 et −1, probabilités 1/6 et 5/6 ; E=1,1 ; E=−0,8 ; V=25,σ=5 ; machine A plus régulière ; E(Y)=−25,V(Y)=36,σ(Y)=6. Renvois cohérents.
- Visuel : arbres de l'activité et des deux tirages sans remise, tableau des 16 sommes, lois et code lisibles/cohérents.

## 1re — chapitre 12 : Applications du produit scalaire

### Erreurs certaines

**1RE12-01 — Largeur de rivière : modèle géométrique incomplet.** `fiche1.pdf`, p. 1, ex. 7 : « A et B sont deux points d'une rive, à 100 m l'un de l'autre. C est un arbre sur l'autre rive. On mesure les angles indiqués. » puis « c) Calcule la largeur de la rivière, arrondie au mètre. » Le corrigé p. 3 : « La largeur de la rivière est CH. » Les données permettent de calculer la distance de C à la droite (AB), mais pas nécessairement la largeur d'une rivière quelconque (rives courbes par exemple). Énoncer « On modélise les deux rives par deux droites parallèles ; A et B sont sur l'une, C sur l'autre. » La largeur est alors bien la distance entre les deux droites, 73 m environ.

### Suggestions

**1RE12-02 — Démonstration de la loi des sinus.** `cours.pdf`, p. 1, titre « Démonstration quand l'angle de sommet A est aigu », puis « Je calcule 2S avec les trois côtés comme bases. » La démonstration de 2S=bc sin(A) lorsque A est aigu ne suffit pas à justifier immédiatement les formules avec les deux autres angles : B ou C peut être obtus. Ajouter le cas droit (hauteur = côté, sin 90°=1), et obtus : CH=b sin(180°−A)=b sin(A), puis appliquer aux trois sommets. La propriété annoncée est vraie et l'exemple est correct.

**1RE12-03 — Déplacement rectiligne.** `fiche1.pdf`, p. 1, ex. 4 : « Deux bateaux quittent le port P en même temps, dans deux directions qui forment un angle de 70°. Au bout d'une heure, le premier a parcouru 12 km et le second 9 km. » Préciser que chacun conserve sa direction et se déplace en ligne droite, comme le schéma le suggère, de sorte que les distances parcourues sont bien PA et PB. Ajouter si souhaité l'étiquette 9 km sur le second trajet ; elle est dans l'énoncé et l'angle de 70° est bien inscrit sur le schéma.

**1RE12-04 — Longueur et côté.** `#1re-12-point`, Q3, rappel : « L'aire est la moitié du produit de deux côtés par le sinus de l'angle qu'ils forment. » et Q4 : « Dans un triangle, chaque côté divisé par le sinus de l'angle opposé donne le même nombre. » Écrire « produit des longueurs de deux côtés » et « le quotient de la longueur d'un côté par le sinus de l'angle opposé ». Q1 : rappeler a=BC, b=AC, c=AB dans Al-Kashi. Les formules et solutions sont correctes.

**1RE12-05 — Deux points distincts dans le théorème du cercle.** `cours.pdf`, p. 2, théorème et Je retiens : « L'ensemble des points M tels que MA · MB = 0 est le cercle de diamètre [AB]. » Ajouter « A et B étant deux points distincts » avant l'énoncé. En cas A=B, la formule du milieu reste vraie, mais l'ensemble est le singleton {A}, non un cercle de rayon strictement positif. Les exercices utilisent des points distincts et traitent séparément le singleton.

### Contrôle des réponses

- Activité : AH=2,5, CH²=18,75, BH=5,5, BC²=49, BC=7 ; produit AB·AC=20, même résultat.
- Cours : Al-Kashi et identité du milieu correctes ; exemples BC=7, cos=0,2 donc ≈78°, AC=6sin60°/sin45°≈7,3 ; cercle de centre I de rayon 5.
- Fiche 1 : ex. 1 : 7 et √(52−48cos50°)≈4,6 ; ex. 2 : cos=−1/2, angle 120°, cos=17/108, ≈81° ; ex. 3 : cos=1/8, angle aigu ; ex. 4 : √(225−216cos70°)≈12,3 km ; ex. 5 : 15 et 10√3 ; ex. 6 : 10sin75°/sin40°≈15,0 cm ; ex. 7 : 67°, AC≈80,7 m, CH≈73,2 m donc 73 m ; ex. 8 : x²−8x+15=0, 3 et 5 conviennent ; ex. 9 : cos=5/13, sin=12/13, aire 84.
- Fiche 2 : ex. 1 : 16,0,−8 ; ex. 2 : produits scalaires 0,−7, M oui N non ; ex. 3 : cercle rayon 4, cercle rayon 5, singleton I et ensemble vide ; ex. 4 : 15 et droite perpendiculaire à (AB) en H par Chasles ; ex. 5 : identités de la médiane correctes, AJ=√21≈4,6 ; ex. 6 : HA·HB=KA·KB=0, deux pieds sur cercle ; ex. 7 : 2MI²+18=50, cercle rayon 4 ; ex. 8 : somme des trois produits nulle par symétrie, orthocentre ; ex. 9 : somme=3MG²+GA²+GB²+GC², minimum unique en G.
- Applications : √21 ; 7/8,≈29° ; 10 ; 10√2 ; 24 ; cercle de centre (3;3), rayon √5.
- Autoévaluation et Je fais le point : 7 ; 120° ; 9 ; 12 ; 21 ; cercle de centre I rayon 6 ; M est sur cercle (produit 0).
- L'essentiel : 13 ; 60° ; 15√3≈26 ; 5√2 ; −5 ; cercle de centre I rayon 4 ; produit 6, M hors cercle. Renvois cohérents.
- Visuel : triangles, hauteur de l'activité avec angle droit, cercle de diamètre et angle droit, schéma de la droite et de la rivière conformes aux données du modèle. Les radicaux et vecteurs sont lisibles sur les rendus (l'extraction seule omet parfois les signes de racine ou flèches).

## Bilan du lot

8 erreurs certaines ou hypothèses/raisonnements à compléter, 14 suggestions. Priorités : modélisation du roulement et des répétitions aléatoires, conditions de Newton, distinction gain attendu/observé, hypothèse des tests groupés, domaine et signes de la dérivée, hypothèse de rives parallèles. Les résultats numériques recalculés sont corrects dans les modèles et hypothèses attendus. Aucun défaut de figure mathématique bloquant relevé dans les PDF ; améliorations graphiques ciblées indiquées. Pas de test responsive exhaustif. Aucune modification du site ni de ses documents. Le dépôt a été actualisé pendant l’audit par un autre intervenant (nouveau SHA main : eb0be505cc58d4c7052a68a648c9529df9f550c6) ; la comparaison des commits confirme qu’aucun des PDF de ce lot n’a changé, et les quatre entrées de chacun des chapitres 9 à 12 dans index.html sont identiques. SUIVI.md relu à nouveau avant dépôt ; les remarques analogues explicitement refusées (indépendance conventionnelle des deux lancers, boîte dégénérée aux bornes) ne sont pas resignalées.

FIN DU RAPPORT
