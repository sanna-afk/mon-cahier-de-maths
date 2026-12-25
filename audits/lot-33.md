# Lot 33

Date : 25 décembre 2026  
Commit de `main` consulté : `f07b39e2582ab90cf8b8cc7515394a6eb2392d8e`  
Périmètre : terminale spécialité, chapitres 6 à 9. CONSIGNES.md et SUIVI.md rouverts.

## Fichiers réellement ouverts

Méthode 2 : téléchargement des fichiers au SHA exact de GitHub, ouverture de chaque PDF, extraction du texte page par page, rendu et inspection visuelle des pages.

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `Tle/ch06/` | 3 | 1 | 2 | 10 | 2 | 1 | 1 | 20 |
| `Tle/ch07/` | 3 | 1 | 2 | 9 | 2 | 1 | 1 | 19 |
| `Tle/ch08/` | 2 | 1 | 1 | 8 | 2 | 1 | 1 | 16 |
| `Tle/ch09/` | 3 | 1 | 1 | 10 | 2 | 1 | 1 | 19 |
| Total | 11 | 4 | 6 | 37 | 8 | 4 | 4 | **74** |

**28 PDF, 74 pages** ouvertes et rendues ; vérification des graphiques, tableaux de variations, arbres, diagrammes, signes, fractions et exposants.

Rubriques HTML effectivement ouvertes et lues, sur le site publié actualisé :

| Chapitre | L'essentiel : exemples lus | Je fais le point : réponses ouvertes |
|---|---|---|
| Tle 6 | [Tle-06-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-06-essentiel), 8 | [Tle-06-point](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-06-point), 8/8 |
| Tle 7 | [Tle-07-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-07-essentiel), 8 | [Tle-07-point](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-07-point), 8/8 |
| Tle 8 | [Tle-08-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-08-essentiel), 7 | [Tle-08-point](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-08-point), 7/7 |
| Tle 9 | [Tle-09-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-09-essentiel), 8 | [Tle-09-point](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-09-point), 8/8 |

31 exemples, 31 réponses et 31 petits rappels lus ; aucun bouton d'indice distinct observé. Aucun fichier obligatoire inaccessible. Les PDF sont ceux du SHA exact ; le SHA de la page HTML publiée n'est pas affiché. Contrôle du contenu HTML au navigateur, sans test exhaustif du rendu à toutes les tailles d'écran.

## Terminale spécialité — chapitre 6 : Dérivation et convexité

### Erreurs certaines

Aucune erreur certaine de calcul.

### Suggestions

**TLE06-01 — Localiser les tangentes et la portion de courbe sur l'intervalle de convexité.** `activite-corrige.pdf`, p. 1, « Avec une règle », Q2 : « La courbe est au-dessous de ses tangentes sur la partie gauche, jusqu'à l'abscisse 1. Elle est au-dessus de ses tangentes sur la partie droite. » Pour cette fonction cubique, l'inégalité n'est pas valable sur ℝ pour chacune des tangentes. Par exemple la tangente en 0 est y=2, mais f(4)=6. Expliciter : « Sur ]−∞ ; 1], la portion de la courbe est au-dessous de chacune de ses tangentes aux points de cet intervalle. Sur [1 ; +∞[, la portion de la courbe est au-dessus de chacune de ses tangentes aux points de cet intervalle. » Le cours distingue déjà les intervalles.

**TLE06-02 — Employer “point où un extremum est atteint” plutôt qu'“extremum” pour un point.** `cours.pdf`, p. 2, méthode §5 : « Je place les points importants : extrémités, extremums et points d'inflexion. » Un extremum est une valeur de la fonction ; il faut placer le point de la courbe où elle est atteinte. Écrire « Je place les points importants : points aux extrémités de l'intervalle, points où un extremum est atteint, points d'inflexion. » Puis « La tangente est horizontale aux points d'abscisse où la dérivée s'annule. » Dans `autoeval.pdf`, p. 2, Q8, et `#Tle-06-point`, Q8 : « La courbe a un sommet en A : 4 est le maximum de f. » Préférer « Le maximum de f vaut 4 ; il est atteint en x=1, au point A(1 ; 4) de la courbe. » Cela évite d'assimiler un extremum quelconque au sommet d'une parabole.

**TLE06-03 — Distinguer une conjecture graphique d'une propriété établie.** `fiche2.pdf`, p. 1, ex. 1 : « Quel est le signe de f″(2) ? » ; `corriges.pdf`, p. 5, ex. 1 c : « 2 appartient à [0 ; 3], où f est convexe. f″(2) est positif. » En a), le corrigé dit justement « f semble concave [...] et convexe [...] ». Un dessin suggère la convexité mais ne la démontre pas ; la seule convexité (pour f deux fois dérivable) impose f″≥0, pas nécessairement f″>0. Ajouter « on suppose f deux fois dérivable » à l'énoncé et écrire « D'après la lecture graphique, on conjecture que f est convexe sur [0 ; 3] ; on en déduit, sous cette hypothèse, f″(2)≥0. » Le mot positif au sens large n'est pas en lui-même une erreur.

### Contrôle des réponses

- Activité : f′=¾x²−3x/2 ; f″=3(x−1)/2 ; concave puis convexe, I(1 ; 1,5), g′=18x+6.
- Cours : 24x(3x²+1)³, −2xe^(−x²), f″=6x−6, I(1 ; −2), eˣ≥1+x ; exemple 6 valeurs −1,3,−1,3 en −1,0,2,3, I(1 ; 1) avec pente −3. Démonstration par l'étude de g=f−tangente correcte.
- Fiche 1 : ex. 1 6(2x−5)²,2xe^(x²+1),x/√(x²+4),4(2x−1)(x²−x)³ ; ex. 2 5/(2√(5x+1)),10x(x²+3)⁴,−e^(1/x)/x² ; ex. 3 (1−2x²)e^(−x²),(2x²−1)e^(x²)/x²,−4x/(x²+1)³ ; ex. 4 f″=12x²−12x, g″=(x+2)eˣ, h″=4e^(−2x), k″=2/x³ ; ex. 5 minimum 2 en 1, limites +∞ ; ex. 6 max 1 en 0, limites 0, aucune solution pour f=2 ; ex. 7 AB=√(500t²−600t+900), minimum √720≈26,83 km à t=0,6 h (12 h 36) ; ex. 8 √(x²+1)f′(x)=f(x), puis (x²+1)f″+xf′=f.
- Fiche 2 : ex. 1 concave puis convexe, I(0 ; 1), f″(2)≥0 sous l'hypothèse ; ex. 2 f″=6x−12, I(2 ; 3) ; ex. 3 convexité change en 1, f croissante sur ℝ ; ex. 4 f″=(x+2)eˣ, I(−2 ; −2e⁻²), tangente y=−e⁻²x−4e⁻², dessous à gauche et dessus à droite ; ex. 5 f″=−1/(4x√x), tangente y=(x+1)/2, 1<√1,1≤1,05 ; ex. 6 eˣ≥ex, e^(−x)≥1−x ; ex. 7 C′=3x²−24x+60>0, C″=6x−24, augmentation accélérée à partir de 4 tonnes ; ex. 8 L(0,5)=0,35, L″=1,2, L≤x, égalité pour tous x en cas d'égalité des revenus ; ex. 9 e^(π/e)>π, e^π>π^e ; ex. 10 f′=3(x−1)(x+1), valeurs −2,2,−2,2 aux abscisses −2,−1,1,2 ; inflexion en O, pente −3 ; ex. 11 f′=4−2x, f(x)=−1+4x−x², valeurs −1,3,2 en 0,2,3.
- Applications : 15(5x−2)²,(2x−3)e^(x²−3x),x/√(x²+7),12x²−2,I(−1 ; 1), x²≥6x−9.
- Autoévaluation et Je fais le point : 6x(x²+5)²,(3x²−1)e^(x³−x),4x/√(4x²+1),12x−10, concave jusqu'à 3 puis convexe, pas d'inflexion pour f″=(x−4)², f≥2x+3, maximum 4 en 1.
- L'essentiel : −15(4−3x)⁴,4xe^(x²+1),3/√(6x+5),(x+2)eˣ, convexe jusqu'à 2 puis concave, I(−1 ; 1), eˣ≥x+1, B(0 ; 2) point d'inflexion de tangente y=x+2.
- Visuel : les courbes cubiques, tangentes, sécante, courbe de Lorenz, graphique de f′ et tableau des variations sont cohérents ; les deux bateaux et l'angle droit sont correctement représentés.

## Terminale spécialité — chapitre 7 : Continuité

### Erreurs certaines

**TLE07-01 — L'extension du théorème des valeurs intermédiaires aux bornes exclues doit exclure les valeurs limites non atteintes.** `cours.pdf`, p. 1, après le TVI : « Ces théorèmes s'étendent à un intervalle ouvert ou à un intervalle dont une borne est infinie : on remplace f(a) ou f(b) par une limite. » L'encadré juste avant autorise k compris entre les valeurs aux bornes, égalité incluse. Si on remplace simplement ces valeurs par les limites, on obtient une assertion fausse : f(x)=x sur ]0 ; 1[ est continue et strictement croissante, ses limites sont 0 et 1, mais f(x)=0 n'a aucune solution. Idem f(x)=eˣ sur ℝ : sa limite en −∞ vaut 0, valeur jamais atteinte. Remplacer par « Sur un intervalle dont une borne est exclue (finie ou infinie), on utilise la limite en cette borne lorsqu'elle existe ; le TVI garantit une solution pour toute valeur strictement comprise entre les deux valeurs/limites aux bornes. L'égalité avec une valeur à une borne incluse est possible. L'égalité avec une limite en une borne exclue ne garantit pas de solution. Si f est de plus strictement monotone, cette solution est unique. » Les exemples et exercices traités avec des valeurs strictement intermédiaires sont corrects.

### Suggestions

**TLE07-02 — Préciser le domaine d'utilisation de l'algorithme de dichotomie.** `cours.pdf`, p. 1, sous l'exemple 1 : « On coupe l'intervalle en deux, et on garde la moitié où f change de signe. » et `#Tle-07-point`, Q6, même rappel. La fonction Python dichotomie(f,a,b,p) suppose f continue sur [a;b], a<b, f(a)f(b)≤0, et p>0. Sans cela, l'intervalle rendu peut ne contenir aucun zéro, ou la boucle ne pas terminer. Ajouter ces préconditions dans le cours et préciser que l'on garde une moitié dont les valeurs aux bornes sont de signes opposés ou dont l'une est nulle. Si f(m)=0, le zéro est déjà trouvé (le code actuel conserve aussi une borne nulle, ce qui fonctionne). Ne pas prétendre donner l'unicité sans stricte monotonie.

**TLE07-03 — Ajouter la condition de non-horizontalité de la sécante.** `fiche2.pdf`, p. 1, ex. 4 : « A et B sont les points de la courbe de f d'abscisses a et b. c est l'abscisse du point où la droite (AB) coupe l'axe des abscisses. » La formule demandée divise par f(b)−f(a). Écrire « On suppose a≠b et f(a)≠f(b). » Le cas concret a=1,b=2 convient. Dans `corriges.pdf`, p. 5, c, préciser que, dans ce programme, b=2 reste fixe et que seule a est mise à jour : c'est une variante à extrémité fixe de la méthode de la sécante (ou méthode des fausses positions sur cet exemple). Les calculs sont bons.

**TLE07-04 — Justifier correctement l'arrondi au dixième.** `corriges.pdf`, p. 3, fiche 1 ex. 7c : « Donc 7,1 < β < 7,2. Le médicament cesse d'être efficace environ 7,2 h après la prise. » Le résultat est bon, mais l'encadrement seul ne suffit pas pour l'arrondi au dixième le plus proche. C(7,15)≈1,001551>1, d'où 7,15<β<7,2 sur l'intervalle de décroissance. Ajouter ce calcul, puis « β≈7,2 h à 0,1 h près (arrondi au dixième). »

**TLE07-05 — Détailler les deux limites pour démontrer la continuité d'un raccord.** `corriges.pdf`, p. 9, application 1 : « La limite de f en 3 est égale à f(3). f est continue en 3. » ; `#Tle-07-essentiel`, ex. 1 : « Les deux valeurs sont égales. f est continue en 1. » Les réponses sont correctes parce que les expressions à gauche sont polynomiales et donc continues. Rendre explicite dans le premier corrigé lim(x→3⁻)(2x+1)=7, et pour le deuxième lim(x→1⁻)(x²+1)=2. Même amélioration possible dans `corriges.pdf`, p. 1, fiche 1 ex. 3b, avec lim(x→2⁻)(x²+1)=5. Cela apprend à distinguer continuité unilatérale et bilatérale. Pour conclure à une discontinuité, le seul désaccord à droite suffit en revanche (autoévaluation Q1 correcte).

**TLE07-06 — Ne pas confondre rencontre et traversée.** `corriges.pdf`, p. 7, fiche 2 ex. 8 : « La courbe de f coupe donc au moins une fois la droite d'équation y=x. » Le TVI assure au moins un point commun, éventuellement un point de tangence, un point à une extrémité ou même une courbe confondue avec la droite. Écrire « La courbe de f a au moins un point commun avec la droite d'équation y=x. » La preuve du point fixe est juste.

### Contrôle des réponses

- Activité : continuité impose les valeurs 0 et 5 °C au moins une fois ; les deux graphes ont respectivement 1 et 3 intersections avec y=5 ; parking, saut de 2 à 5 € ; valeurs −1,1,−0,375,0,171875 et encadrement [0,5 ; 0,75].
- Cours : x³+x−3, f(1)=−1, f(2)=7, racine ≈1,213412 ; f(1,5)=1,875, f(1,25)=0,203125 ; suite √(2u+3), point fixe 3, autre racine −1 exclue ; bijectivité de exp et du carré sur [0 ; +∞[ et bijection par complément valides.
- Fiche 1 : ex. 1 f(1)=2, limite à droite 3, continue sur [−2 ; 1], pas de 2,2 sur [−2 ; 1,5] ; ex. 2 3/1/2 solutions ; ex. 3 a=3 et discontinuité pour a=1 ; ex. 4 extrema 3 et −1 aux abscisses −1 et 1, trois racines, f(1,53)≈−0,0084, f(1,54)≈0,0323 ; ex. 5 racine de eˣ+x≈−0,567143, entre −0,57 et −0,56 ; ex. 6 signes opposés pour cos(x)−x et e^(−x)−x² ; ex. 7 maximum 10/e≈3,68 en t=2, lim 0, C(7,1)≈1,019725, C(7,2)≈0,983654, arrêt selon le modèle vers 7,2 h ; ex. 8 h(8)=−d,h(18)=d, égalité par TVI.
- Fiche 2 : ex. 1 [1 ; 1,5], [1 ; 1,25], [1,125 ; 1,25] ; ex. 2 longueur 2⁻ⁿ, n=10 ; ex. 3 Newton x₁=1,25, x₂≈1,2143, x₃≈1,2134 ; ex. 4 c₁=1,125, dix itérations donnent ≈1,213392 ; ex. 5 convergence vers 3 (monotone bornée) ; ex. 6 convergence vers 1 (décroissante minorée, autre point fixe 3 hors des bornes) ; ex. 7 faux/faux/faux, contre-exemples adéquats ; ex. 8 g(0)≥0,g(1)≤0, point fixe ; ex. 9 oui/non/oui ; ex. 10 x=(y+1)/(y−2)>1, f(x)−2=3/(x−1)>0.
- Applications : oui, f(3)=7 et limites 7 ; au moins une solution ; unique racine sur [1 ; 2], f(1)=−2,f(2)=7 ; [1,3 ; 1,4], f(1,3)=−0,203,f(1,4)=0,544 ; limite √4+1=3 ; limite 10.
- Autoévaluation et Je fais le point : 5≠6, non ; oui ; au moins une solution ; une seule sur [0 ; 3] ; [1,4 ; 1,5] ; [0,5 ; 1] ; ℓ=6 ; bijection, x=(y−5)/3.
- L'essentiel : oui (limites 2), non (taux ±1), au moins une solution, une seule sur [1 ; 5], f(0,68)≈−0,006 et f(0,69)≈0,019, [2 ; 3], ℓ=3, bijection [0 ; 3]→[0 ; 9].
- Visuel : les sauts, points ouverts/fermés, intersections, courbes et tableaux sont cohérents ; code Python lisible.

## Terminale spécialité — chapitre 8 : Loi binomiale

### Erreurs certaines

**TLE08-01 — Choisir au hasard n'implique pas l'indépendance.** `corriges.pdf`, p. 1, fiche 1 ex. 1c : « Les réponses sont choisies au hasard, donc elles sont indépendantes. » C'est une implication fausse : une personne peut choisir au hasard un numéro de réponse de 1 à 4, puis choisir ce même numéro à toutes les questions. Chaque choix pris séparément est alors uniforme, mais les choix ne sont pas indépendants. À ce niveau, c'est précisément le chapitre qui demande de reconnaître les conditions d'une loi binomiale. Dans `fiche1.pdf`, p. 1, ex. 1c (et par renvoi ex. 5) : « On répond au hasard à 8 questions. » Ajouter « indépendamment d'une question à l'autre », et dans le corrigé « Par hypothèse, les réponses sont choisies indépendamment les unes des autres. » Même explicitation dans `activite.pdf`, p. 1 : « il choisit toutes ses réponses au hasard », car le corrigé suppose leur indépendance. Les résultats numériques restent inchangés. Il ne s'agit pas de remettre en cause la convention usuelle des lancers de dés équilibrés, mais d'éviter l'implication logique erronée.

### Suggestions

**TLE08-02 — Indiquer le nombre d'épreuves dans une loi binomiale et présenter la comparaison comme un modèle.** `corriges.pdf`, p. 7, fiche 2 ex. 8 : « Le nombre X de moteurs en panne suit une loi binomiale de paramètre q. » Une loi binomiale a deux paramètres. Écrire « Pour l'avion à n moteurs, le nombre Xₙ de moteurs en panne suit la loi B(n ; q), avec n=2 ou n=4. » Puis employer X₂ et X₄ dans les deux calculs. Préciser en conclusion « Dans ce modèle simplifié, ... » puisque la condition de vol en fonction du nombre de moteurs est l'hypothèse de l'exercice et non une description générale de la sûreté aérienne.

**TLE08-03 — Rendre explicite le caractère entier de la variable pour la différence de probabilités cumulées.** `autoeval.pdf`, p. 1, Q4, et `#Tle-08-point`, Q4 : « P(X≤5)=0,64 et P(X≤2)=0,14. Calcule P(3≤X≤5). » Le calcul 0,5 utilise que X est à valeurs entières ; sinon la différence donne P(2<X≤5), qui peut inclure des valeurs dans ]2;3[. Dans ce chapitre c'est implicite ; ajouter « X est à valeurs entières » au début de la question et à l'application 5 de `cours.pdf`, p. 2. Même modification pour l'exemple 4 de `#Tle-08-essentiel` (« P(X≤7)=0,82. Calcule P(X≥8). »), où le corrigé mentionne déjà que X est entier. Les seuils de la loi binomiale sont corrects.

**TLE08-04 — Quantifier le modèle de la planche de Galton et limiter l'arrondi intermédiaire.** `fiche2.pdf`, p. 1, ex. 4 : « À chaque clou, elle va à droite avec la probabilité 0,5, sinon à gauche. » Le corrigé suppose explicitement les choix indépendants ; ajouter dans l'énoncé « On modélise les choix successifs par des épreuves indépendantes. » `corriges.pdf`, p. 6, c : « Environ 2 730 billes auront 4 passages à droite. » L'espérance exacte vaut 10000×70/256=2734,375. Préférer « On attend environ 2 734 billes en moyenne. Le nombre observé lors d'une réalisation peut varier. » Le résultat actuel 2 730 reste une approximation acceptable.

**TLE08-05 — Préciser que l'amélioration du contrôle suppose aussi le choix d'un seuil de refus.** `corriges.pdf`, p. 7, fiche 2 ex. 7b : « Dix pièces ne suffisent pas : il faut en contrôler davantage. » Contrôler plus de pièces tout en conservant le seuil fixe de 2 défauts fait également augmenter la probabilité de refuser un lot à 5 % de défauts (qui tend vers 1 lorsque le nombre de pièces contrôlées augmente). Préférer « Le contrôle présente ici une probabilité élevée d'accepter un lot à 20 % de défauts. Pour l'améliorer, on peut augmenter la taille du prélèvement et adapter le seuil de refus, en tenant compte des deux risques d'erreur. » Calculs 0,086 et 0,376 justes.

### Contrôle des réponses

- Activité : succès 1/4, échec 3/4, 16 listes, P(SEES)=P(ESSE)=9/256, 6 listes, 27/128≈0,211 ; 27/64≈0,422 ; C(10,3)×0,25³×0,75⁷≈0,250282.
- Cours : formule et démonstration exactes ; P(X=2)=0,2109375 pour B(4;0,25), E=np, V=np(1−p) ; pour B(50;0,4), P(X≤12)≈0,0132505, ≤13≈0,0279884, ≤20≈0,561035, ≤26≈0,968594, ≤27≈0,983965, intervalle [13;27] de probabilité 0,970715≈0,971. Les identités de cumul sont justes pour les seuils entiers.
- Fiche 1 : ex. 1 B(10;1/6), non pour le tirage sans remise, B(8;0,25) sous indépendance ; ex. 2 3×0,4²×0,6=0,288 ; ex. 3 0,328/0,205/0,672/1 ; ex. 4 0,150/0,617/0,467/0,850 ; ex. 5 0,25⁸≈0,00001526, P(X≥4)≈0,113815, E=2 ; ex. 6 P(X>200)≈0,179431 pour 208, puis 0,007776/0,022357/0,052248/0,103561 pour 204/205/206/207, maximum 205 ; ex. 7 1−0,7ⁿ, n=13 ; ex. 8 quotient (n−k)p/[(k+1)(1−p)], critère k≤(n+1)p−1, mode 3.
- Fiche 2 : ex. 1 F(3),F(2),1−F(2),1−F(3),F(8)−F(2),1−F(0) ; ex. 2 E=20,V=16,σ=4, P(12≤X≤28)=0,9799798−0,0125749≈0,967405 ; ex. 3 B(20;0,1), F(3)≈0,867047,F(4)≈0,956826, seuil 4 ; ex. 4 B(8;0,5), 70/256≈0,2734375, code range(n) puis random()<p ; ex. 5 S=P(X≤k), seuil 4 ; ex. 6 [40;60], probabilité ≈0,964 avec valeurs du tableau arrondies (calcul direct ≈0,964800, soit ≈0,965 au millième), 63 hors intervalle sans conclure à la certitude d'une pièce truquée ; ex. 7 1−0,95¹⁰−10×0,05×0,95⁹≈0,086, 0,8¹⁰+10×0,2×0,8⁹≈0,376 ; ex. 8 1−q² et 1−4q³+3q⁴, différence q²(3q−1)(q−1), 4 moteurs si 0<q<1/3, égalité en 1/3, 2 moteurs si 1/3<q<1.
- Applications : B(6;1/6),0,3087,0,984375,20 et 15,0,18 et 0,51, seuil 10 (F(9)≈0,938913,F(10)≈0,974384).
- Autoévaluation et Je fais le point : B(25;0,12),0,4116,0,784,0,5, E=18 et σ=3, seuil 12, 0,3.
- L'essentiel : B(5;0,3),0,2048,0,3439,0,18,E=60 et σ=6, seuil 4, B(10;0,6).
- Visuel : les arbres de Bernoulli ont les 8 feuilles et les poids adéquats ; le diagramme en bâtons de B(4;0,25) a son maximum en 1, le diagramme B(10;0,3) en 3 ; barres, signes, tableaux, exposants corrects.

## Terminale spécialité — chapitre 9 : Logarithme népérien

### Erreurs certaines

Aucune erreur certaine relevée.

### Suggestions

**TLE09-01 — L'addition de logarithmes lus dans une table arrondie donne une approximation du produit.** `activite-corrige.pdf`, p. 1, « Une table pour multiplier », Q3 : « On cherchait ensuite dans la table le nombre qui a pour logarithme cette somme. C'était le produit. » Le corrigé vient de montrer que 1,10+1,39=2,49 alors que la table pour le produit 12 indique 2,48. Écrire « On cherchait ensuite le nombre dont le logarithme était le plus proche de cette somme (éventuellement par interpolation). On obtenait une approximation du produit, dont la précision dépendait de la table. » Théorème exact et approximation numérique distingués.

**TLE09-02 — Annoncer la puissance réelle utilisée dans la comparaison eˣ et xᵉ.** `fiche2.pdf`, p. 1, ex. 6c : « en admettant que ln(xᵉ)=e×ln(x). » Cette propriété est vraie, mais le théorème du cours p. 1 ne porte que sur n entier relatif. Une courte précision facultative dans l'exercice serait utile : « Pour x>0 et a réel, on définit xᵃ=e^(a ln(x)) ; en particulier ln(xᵉ)=e ln(x). » C'est cohérent avec le chapitre 6 fiche 2 ex. 9. Le corrigé est exact tel quel.

### Contrôle des réponses

- Activité : e⁰=1, e≈2,718, e²≈7,389, e^1,6≈4,953, e^1,7≈5,474, ln(5)≈1,609438 ; table exacte aux arrondis près, différence 0,01 expliquée.
- Cours : définition et symétrie, propriétés algébriques et démonstration, ln(18)=ln(2)+2ln(3), seuil 10, dérivée 1/x, dérivée seconde −1/x², limites −∞ et +∞, solution 2+e, croissances comparées ; substitution X=−ln(x) correcte.
- Fiche 1 : ex. 1 3,5,−1,9,1/2,1/4 ; ex. 2 2ln2+ln3,2ln3−3ln2,(ln2+ln3)/2,3ln2 ; ex. 3 ln7,e²,(1+ln3)/2,2 ; ex. 4 4,3 (−1 exclu), ln2 ou ln3 ; ex. 5 ]−∞ ; ln5/3], ]2 ; 2+e/2[, [1/e ; +∞[ ; ex. 6 ln2/ln1,03≈23,4498 donc 24 ans, ln0,5/ln0,9≈6,5788 donc 7 rebonds ; ex. 7 5728,49 ans et 8676,22 ans dans le modèle ; ex. 8 log(10ⁿ)=n, k−1≤log(N)<k, log(2¹⁰⁰⁰)≈301,030, donc 302 chiffres.
- Fiche 2 : ex. 1 3/x+2x,lnx+1,2x/(x²+1),(1−lnx)/x² ; ex. 2 ]2;+∞[ et 1/(x−2), ℝ et eˣ/(eˣ+1), ]−2;2[ et −2x/(4−x²) ; ex. 3 −∞,0,+∞,0 ; ex. 4 limites +∞, minimum 1 en 1, ln(x)≤x−1 ; ex. 5 max 1/e en e, limites −∞ et 0, exactement deux solutions de f=1/4 ; ex. 6 tangente y=x/e, ln(x)≤x/e, xᵉ≤eˣ ; ex. 7 invariant c ln(x), briggs(2)≈0,693147410 vs ln2≈0,693147181 ; ex. 8 ln(k+1)−ln(k)≤1/k, Hₙ≥ln(n+1)→+∞ ; ex. 9 si ln2/ln3=p/q avec p,q≥1, 2^q=3^p impossible par parité.
- Applications : 4 et 7, ln3+2ln5, ln6−1, 15, 2x/(x²+4), +∞.
- Autoévaluation et Je fais le point : 5/2/0, 2ln2+ln5, e³−1,6,5/(5x+2),0, négatif/positif, contradiction 2^q=5^p.
- L'essentiel : −4/7/1,3ln2−ln3,ln3,14 (rapport ≈13,4251), (2x+3)/(x²+3x),4, ]0;1[, contradiction 10^q=3^p.
- Visuel : symétrie des graphes de exp et ln autour de y=x dans le repère orthonormé ; les asymptotes, positions des courbes et tableaux de variations sont conformes. Exposants et radicandes présents (notamment 2¹⁰⁰⁰, √e et √6).

## Bilan pour Claude

2 erreurs certaines : TLE07-01 (TVI aux bornes exclues), TLE08-01 (indépendance des réponses). 14 suggestions : 3 en ch. 6, 5 en ch. 7, 4 en ch. 8, 2 en ch. 9. Aucun résultat numérique erroné décelé ; priorité aux deux formulations de fond, puis au vocabulaire et aux hypothèses. Les figures PDF inspectées ne présentent pas d'anomalie manifeste. Aucune modification du site ni de ses sources.

FIN DU RAPPORT
