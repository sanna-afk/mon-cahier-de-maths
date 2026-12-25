# Lot 35

Date : 25 décembre 2026  
Commit de `main` consulté : `f07b39e2582ab90cf8b8cc7515394a6eb2392d8e`  
Périmètre : terminale spécialité ch. 15–16 et mathématiques complémentaires ch. 1–2. CONSIGNES.md et SUIVI.md rouverts.

## Fichiers réellement ouverts

Méthode 2 : téléchargement des fichiers de GitHub au SHA exact, ouverture des PDF, extraction du texte page par page, rendu et inspection visuelle des pages.

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `Tle/ch15/` | 3 | 1 | 1 | 9 | 2 | 1 | 1 | 18 |
| `Tle/ch16/` | 2 | 1 | 1 | 9 | 2 | 1 | 1 | 17 |
| `TleC/ch01/` | 2 | 1 | 1 | 9 | 2 | 1 | 1 | 17 |
| `TleC/ch02/` | 2 | 1 | 1 | 9 | 2 | 1 | 1 | 17 |
| Total | 9 | 4 | 4 | 36 | 8 | 4 | 4 | **69** |

**28 PDF, 69 pages** ouvertes, rendues et inspectées. Aucun PDF obligatoire inaccessible.

Rubriques HTML effectivement ouvertes et lues sur le site publié actualisé :

| Chapitre | L'essentiel : exemples lus | Je fais le point : réponses ouvertes |
|---|---|---|
| Tle 15 | [Tle-15-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-15-essentiel), 8 | [Tle-15-point](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-15-point), 8/8 |
| Tle 16 | [Tle-16-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-16-essentiel), 7 | [Tle-16-point](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-16-point), 7/7 |
| TleC 1 | [TleC-01-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-01-essentiel), 7 | [TleC-01-point](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-01-point), 7/7 |
| TleC 2 | [TleC-02-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-02-essentiel), 7 | [TleC-02-point](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-02-point), 7/7 |

29 exemples, 29 réponses et 29 petits rappels lus ; aucun bouton d'indice distinct observé. Les PDF correspondent au SHA exact ; le SHA de la page HTML publiée n'est pas affiché. Contrôle du contenu HTML au navigateur, sans test exhaustif du rendu à toutes les tailles d'écran.

## Terminale spécialité — chapitre 15 : Sommes de variables aléatoires

### Erreurs certaines

**TLE15-01 — L'indépendance est une condition suffisante d'additivité des variances, non nécessaire.** `corriges.pdf`, p. 2, fiche 1, ex. 3c : « X et Y ne sont pas indépendantes, donc les variances ne s'ajoutent pas. » Le résultat calculé ici (2/3 contre 4/3) est juste, mais le « donc » présente une implication fausse. Contre-exemple fini : X uniforme sur {−1,0,1}, Y=X² ; les deux variables sont dépendantes, V(X)=2/3, V(Y)=2/9, V(X+Y)=8/9, donc les variances s'ajoutent malgré la dépendance. Remplacer par « Les deux variances ne s'ajoutent pas dans cet exemple, comme le calcul le montre. X et Y ne sont pas indépendantes : le théorème d'additivité ne peut pas être appliqué. » Même confusion de justification dans `autoeval.pdf`, p. 2 Q4 et Je fais le point Q4 : « Non, car X et Y ne sont pas indépendantes. » À la question « Peut-on affirmer que… ? », le non est correct : écrire « Non, le tirage sans remise ne garantit pas l'indépendance ; on ne peut donc pas appliquer le théorème, et on manque d'informations pour affirmer l'égalité. » Le cours p. 1 formule correctement la condition suffisante : la conserver.

**TLE15-02 — La probabilité d'une perte ne croît pas nécessairement à chaque nouvelle partie.** `corriges.pdf`, p. 6, fiche 2 ex. 6b : « Plus on joue, plus une perte est probable. » C'est vrai asymptotiquement au sens où la probabilité d'une perte tend vers 1, mais pas comme affirmation monotone. Pour une partie P(perte)=19/37≈0,514 ; pour deux parties indépendantes, une perte stricte exige deux pertes et a pour probabilité (19/37)²≈0,264 (le cas d'une victoire et d'une défaite est un bilan nul). Proposer « Quand le nombre de parties tend vers l'infini, la probabilité d'une perte totale tend vers 1 ; elle n'augmente pas forcément à chaque partie. » Justification à anticiper au ch. 16 : la moyenne des gains converge en probabilité vers −1/37 ; pour un gain total au moins nul, l'écart de la moyenne à −1/37 est au moins 1/37. Les valeurs d'espérance et d'écart type sont correctes.

### Suggestions

**TLE15-03 — Préciser le modèle aléatoire du QCM.** `fiche2.pdf`, p. 1, ex. 3 : « Un élève répond au hasard à toutes les questions. » `corriges.pdf`, p. 5 : « L'élève répète 40 fois, de façon indépendante, une épreuve qui a deux issues. » Spécifier dans l'énoncé « Pour chaque question, l'élève choisit uniformément l'une des quatre réponses, indépendamment de ses autres choix. » L'équiprobabilité seule n'impose pas l'indépendance (par exemple, choisir la même lettre de réponse à toutes les questions selon une unique sélection initiale). Contrairement à la convention de lancers usuels de dés, il s'agit ici d'une stratégie de réponse à un QCM. Les calculs sont bons sous ce modèle.

**TLE15-04 — Identifier les ordonnées du diagramme du cours.** `cours.pdf`, p. 1, exemple 2 « les deux jeux », figure graduée de 2 à 12 horizontalement et de 0 à 6 verticalement. Les barres ont les hauteurs 1,2,3,4,5,6,5,4,3,2,1. Elles représentent des nombres de couples de dés donnant la somme, pas des probabilités. Ajouter « Somme des dés » et « Nombre de couples (sur 36) » ou afficher les probabilités en divisant les ordonnées par 36. L'activité indique bien qu'il s'agit de cas favorables ; le cours doit rendre son graphique compréhensible seul.

**TLE15-05 — expliciter les pas indépendants dans la description de la marche.** `cours.pdf`, p. 2, §5 : « À chaque étape, il avance de 1 ou il recule de 1, avec la même probabilité. » Ajouter « Les déplacements successifs sont indépendants. » Le programme et les exercices 8 et 9 modélisent une marche à pas indépendants, et les deux rubriques en ligne le précisent déjà. Cela rend la description exactement cohérente avec le programme.

### Contrôle des réponses

- Activité : gains A 2,4,6,8,10,12 ; B 2 à 12 ; gain 12 : 1/6 et 1/36, gain 6 : 1/6 et 5/36 ; E(X)=3,5, E(gain A)=E(gain B)=7, produit des sommes 252, variances 35/3≈11,7 et 35/6≈5,8.
- Cours : linéarité valable sans indépendance ; variance de aX, écart type |a|σ(X), additivité si indépendance, Bernoulli p(1−p) et binomiale np(1−p), tableau de l'échantillon (nμ,nV,√nσ ; μ,V/n,σ/√n) corrects. Programme de la marche cohérent.
- Fiche 1 : ex. 1 E(X)=1,1,E(Y)=4 ; 5,1,−4,7,5,1 ; ex. 2 10,5 et 8 ; ex. 3 E(X)=E(Y)=2, V(X)=V(Y)=2/3, S uniforme sur {3,4,5}, E(S)=4,V(S)=2/3 différent de 4/3 ; ex. 4 25,5,36,12,25 ; ex. 5 deux gains E=4, σ=30 et √450≈21,2 ; ex. 6 29,√14≈3,7 ; ex. 7 somme de deux dés, moyenne proche de 7 en général ; ex. 8 E(Xi)=1/n,E(S)=1 ; pour n=2 P(X1=X2=1)=1/2≠1/4.
- Fiche 2 : ex. 1 (50,25,5),(30,25,5),(12,9,3) ; ex. 2 n=20,p=0,6 ; ex. 3 (10,7,5), N=4X/3−40/3, E(N)=0,σ(N)≈3,7 ; ex. 4 E(S)=18 000 g,σ(S)=36 g,E(M)=500 g,σ(M)=1 g ; ex. 5 n≥400, multiplier n par 4 ; ex. 6 E(X)=−1/37,V(X)=1368/1369, E(S100)≈−2,70,σ≈10 ; E(S10000)≈−270,27,σ≈100 ; ex. 7 p(1−p)≤1/4, E(F)=p,σ(F)≤1/(2√n), pour n=1000 environ 0,0158 ; ex. 8 E(Sn)=0,V(Sn)=E(Sn²)=n, Sn=2X−n, σ=10 et 100 ; ex. 9 C(10,5)/2^10=252/1024≈0,246, simulation correcte.
- Applications : 2 et 7 ; 36 et 6 ; 7 et 7 ; 10 et 8 ; 1200,2500,50 ; 12 et 0,5.
- Autoévaluation et Je fais le point : 10 et 6 ; 12 ; 5 ; non en général ; 2 et 1,8 ; 125 et 10 ; 5 et 0,4 ; 0,375.
- L'essentiel : −9 et 4 ; 45 ; 3 ; oui sous indépendance ; 20 et 15 ; 150 et 4 ; 12 et 0,5 ; 5/32≈0,156.
- Visuel : diagrammes de cas favorables, tables de lois et de probabilités, formule et tableau d'échantillon cohérents ; suggestion d'intitulés des axes ci-dessus.

## Terminale spécialité — chapitre 16 : Concentration et loi des grands nombres

### Erreurs certaines

**TLE16-01 — Convergence en probabilité, pas monotonie des probabilités.** `cours.pdf`, p. 2, « Je retiens » : « Loi des grands nombres : plus l'échantillon est grand, plus la moyenne a de chances d'être proche de l'espérance. » La formulation comparative induit une propriété monotone qui n'est pas garantie par le théorème. Exemple pour des lancers indépendants d'une pièce équilibrée : P(|F3−0,5|<0,2)=6/8=0,75 ; P(|F4−0,5|<0,2)=6/16=0,375. Remplacer par « Pour tout écart fixé δ>0, la probabilité que la moyenne s'écarte de l'espérance de moins de δ tend vers 1 quand n tend vers +∞. Pour n suffisamment grand, cette probabilité est aussi proche de 1 que l'on veut. » Le texte « Quand la taille de l'échantillon est grande, la moyenne observée est très probablement proche de l'espérance » et le théorème encadré sont corrects. Dans `activite-corrige.pdf`, p. 1, « Plus le nombre de lancers est grand, plus la conclusion est fiable » : préférer « On peut rendre le risque d'erreur arbitrairement faible avec un nombre de lancers suffisamment grand, pour un défaut fixé et une règle de décision adaptée. »

### Suggestions

**TLE16-02 — Le tirage des points pour estimer π doit être uniforme et indépendant.** `fiche2.pdf`, p. 1 ex. 7 : « On choisit au hasard n points dans un carré de côté 1. » `corriges.pdf`, p. 7 a) : « La probabilité est le quotient de l'aire du quart de disque par l'aire du carré, qui est 1. » La méthode suppose un modèle uniforme pour obtenir π/4, et l'indépendance pour la concentration. Écrire « On tire n points indépendamment, uniformément dans le carré de côté 1. » Un tirage dépendant (réutilisation d'un même point) ou concentré dans une région du carré ne convient pas. Le calcul du majorant 400/n est correct sous ces hypothèses.

**TLE16-03 — Rendre autonome le graphe des deux fréquences.** `activite.pdf`, p. 1, « Voici deux simulations de 500 lancers » et `cours.pdf`, p. 2, graphique accompagnant le théorème. Ajouter noms des axes « nombre de lancers n », « fréquence cumulée de pile » et identifier la ligne horizontale p=0,5. Pour le cours, préciser que le graphe représente des simulations d'une pièce équilibrée, non une garantie de convergence monotone. Ne pas représenter une fréquence en n=0 où elle n'est pas définie. Les deux courbes illustrent correctement des fluctuations autour de 0,5.

**TLE16-04 — Distinguer une borne mathématique d'une approximation de sondage.** `corriges.pdf`, p. 7, fiche 2 ex. 6b : « Dans la pratique, un sondage auprès d'environ 1 100 personnes a déjà cette précision ». Cette phrase peut être interprétée comme une garantie fournie par l'inégalité de concentration, ce qui n'est pas le cas. Remplacer par « Dans le modèle de réponses indépendantes, une approximation usuelle fondée sur la loi normale conduit à un ordre de grandeur voisin de 1 100 réponses ; cette approximation ne découle pas de l'inégalité de concentration. » On peut retirer cette phrase si la méthode n'a pas encore été étudiée. La condition suffisante n≥5556 est correcte.

### Contrôle des réponses

- Activité : 3/5=0,6,4/10=0,4,11/20=0,55 ; fréquences agrégées par les effectifs. Pour 500 lancers, P(225≤X≤275)≈0,977534 (strictement entre 0,45 et 0,55 : ≈0,971674) ; le « environ 0,98 » correspond aux bornes incluses. Pas de certitude.
- Cours : majorant 4/25=0,16, minorant 0,84 ; E(Mn)=μ,V(Mn)=V/n ; n≥2000 ; loi faible et preuve par encadrement correctes dans le cadre des lois finies du chapitre précédent.
- Fiche 1 : ex. 1 1/3 et 0,12 ; ex. 2 8/9 et 0,75 ; ex. 3 1/k² puis 1/4,1/9,1 ; ex. 4 B(180,1/6), E=30,V=25, minorant 0,75, somme binomiale exacte numériquement ≈0,9434486 ; ex. 5 E=50,V=47,5, minorant 0,88125 ; ex. 6 δ≥75, 275 baguettes ; ex. 7 E=0,V=1, probabilité et borne 1/4 ; ex. 8 démonstration de Markov puis Bienaymé-Tchebychev par Y=(X−μ)² correcte.
- Fiche 2 : ex. 1 majorant 0,08, minorant 0,5 ; ex. 2 n≥320 ; ex. 3 12500/(9n), n≥27778 ; ex. 4 faux,vrai,faux (σ du nombre=0,5√n) ; ex. 5 code cohérent, majorant 0,25 et fréquence observée 0,051 plausible ; ex. 6 majorant 1/(4nδ²), n≥5556 ; ex. 7 p=π/4, majorant 400/n,n≥8000 ; ex. 8 majorants 100/n et 96/n, n≥2000.
- Applications : 0,25 ; 0,84 ; 0,0625 ; 0,08 ; n≥80 ; limite 0.
- Autoévaluation et Je fais le point : 0,125 ; 0,92 ; oui ; 0,05 ; n≥400 ; 3,5 ; 0,04.
- L'essentiel : 0,09 ; 0,96 ; borne 1,3 inutile ; 0,16 ; n≥12000 ; 0,5 ; 0,03.
- Visuel : courbes de fréquences et quart de disque de rayon 1 inscrit dans le carré unité cohérents dans leur allure ; suggestions de légendage ci-dessus.

## Mathématiques complémentaires — chapitre 1 : Suites et modèles discrets

### Erreurs certaines

**TLEC01-01 — Seuil de maintien des poissons trop général pour le modèle donné.** `corriges.pdf`, p. 8, fiche 2 ex. 8c : « Avec cette quantité pêchée, la population se maintient si elle dépasse 200 poissons au départ. En dessous, elle disparaît. » L'énoncé donne f(x)=1,5x−0,5x²−0,08 sans imposer de borne supérieure à u0. Pour u0=3 (3000 poissons), f(3)=−0,08 : la conclusion est fausse sans restriction. Les tests de la question b) ne prouvent pas non plus une conclusion générale. Proposer d'ajouter dans l'énoncé « On limite le modèle aux populations initiales comprises entre 0 et 1000 poissons (0≤u0≤1) et on arrête la récurrence dès que le modèle prévoit une population négative, ce qui représente l'épuisement du stock. » Dans cet intervalle, f croît, f(0,2)=0,2 et f(0,8)=0,8 ; f(x)−x=−0,5(x−0,2)(x−0,8). Pour 0,2<u0<0,8 la suite croît, bornée par 0,8 ; pour 0,8<u0≤1 elle décroît, minorée par 0,8 ; dans les deux cas elle converge vers 0,8. Pour u0=0,2 elle est constante. Pour 0≤u0<0,2 elle décroît et finit par sortir du domaine physique (sinon elle convergerait vers un point fixe dans [0;u0], impossible). Même si l'on n'attend qu'une conjecture à ce niveau, préciser le périmètre et le statut ; la table numérique et les deux racines sont exactes.

### Suggestions

**TLEC01-02 — Conserver la condition a≠1 dans l'encadré sur la méthode.** `activite-corrige.pdf`, p. 1, « À retenir » : « On cherche le nombre ℓ tel que ℓ = aℓ + b. La suite un − ℓ est alors géométrique de raison a. » `cours.pdf`, p. 2, « Je retiens », point 3 : « un+1 = aun + b : on cherche c tel que c = ac + b, puis on pose vn = un − c. » La méthode est bien conditionnée à a≠1 dans §3 ; le rappeler dans l'encadré isolé de l'activité (si a=1,b≠0, aucun point fixe : suite arithmétique). Dans le rappel web Q5 du point, « On résout l'équation c=ac+b » : ajouter si a≠1. Ne pas modifier le résultat des exemples.

**TLEC01-03 — Vérifier l'hypothèse avant de conclure sur le seuil du médicament.** `activite-corrige.pdf`, p. 1, Expliquer Q3 : « Si v est géométrique, alors vn = −30 × 0,75n. » Au Q2, seuls deux quotients ont été vérifiés ; la réponse au Q3 nécessite de démontrer que v est effectivement géométrique. Ajouter « vn+1=0,75un+10−40=0,75(un−40)=0,75vn, donc v est géométrique. » Le reste du calcul est juste. L'activité limite déjà sa conclusion au modèle ; dans `fiche2.pdf` ex. 7c (« Quelle dose maximale peut-on prescrire ? »), préférer « Quelle valeur maximale de d satisfait la contrainte dans ce modèle ? » pour éviter de présenter le calcul scolaire comme une prescription médicale.

**TLEC01-04 — Distinguer méthode habituelle et règle universelle des limites.** `cours.pdf`, p. 1, « On ne peut pas conclure directement pour les formes “∞−∞”, “0×∞”, “∞/∞” et “0/0” : on factorise le terme le plus grand. » Factoriser un terme dominant est souvent utile pour les expressions étudiées ; ce n'est pas une procédure universelle pour toutes les formes 0/0 ou 0×∞. Écrire « On cherche à lever l'indétermination ; pour les expressions polynomiales et les quotients étudiés ici, on factorise souvent le terme dominant. » Les exemples et exercices emploient correctement cette technique.

### Contrôle des réponses

- Activité : u1=17,5,u2=23,125,u3≈27,34 ; u10≈38,31,u20≈39,90,u30≈39,99 ; point fixe 40, v0=−30,v1=−22,5,v2=−16,875, u_n=40−30(0,75)^n<40.
- Cours : limites simples, gendarmes, somme géométrique déduite avec n+1 termes, formule u_n=40−30(0,75)^n, construction graphique par la diagonale correctes.
- Fiche 1 : ex. 1 +∞,5,−∞,0 ; ex. 2 0,+∞,4,−∞ ; ex. 3 3,+∞,0 ; ex. 4 encadrements 4±1/n,1±1/n et limites 4,1 ; ex. 5 2047,364/243≈1,498,79,69 ; ex. 6 500(1,03^n−1)/0,03, dix versements 5731,94 € dont 731,94 € d'intérêts ; ex. 7 d_n=9−8(0,8)^n, limite 9 m ; ex. 8 0,27,0,2727,0,272727, limite 3/11, 0,999…=1.
- Fiche 2 : ex. 1 4 ; 5 ; 5,5 puis u_n=6−4(0,5)^n, limite 6 ; ex. 2 u_n=2000−500(0,8)^n, limite 2000, seuil n=8 ; ex. 3 u_n=40000−30000(1,005)^n, u57≈135,46, u58≈−63,86, remboursement en 58 mois avec dernier versement réduit ; ex. 4 u1=2,u2=√10≈3,2, limite conjecturée 4, f(4)=4 ; ex. 5 t_n=20+60(0,9)^n, code affiche 11 ; ex. 6 u1=0,145,u2≈0,207, franchissement à n=5 (u4≈0,392,u5≈0,511), limite conjecturée 1 ; ex. 7 formule 4d−3d(0,75)^n, limite 4d, contrainte du modèle d≤7,5 ; ex. 8 points fixes 0,2 et 0,8, tables recalculées (u5≈0,698 et −0,023).
- Applications : +∞,3,3 ; 4,+∞ ; 9841 ; c=8,u_n=8−6(0,5)^n ; 8 ; 0,3 et 0,252.
- Autoévaluation et Je fais le point : 7 ; 10 ; 5 ; 127 ; 30 ; u(n+1)=0,98u(n)+150 ; 3,3, suite constante.
- L'essentiel : −4 ; +∞ ; 3/2 ; 1,9375 ; c=20 et v géométrique de raison 0,5 ; u(n+1)=0,8u(n)+45 ; 2,2.
- Visuel : points discrets de l'activité et horizontale à 40, méthode graphique sur la diagonale, tracé de racine en fiche 2 ex. 4 avec f(0)=2, f(2)=√10, intersection en (4;4), cohérents.

## Mathématiques complémentaires — chapitre 2 : Fonctions : limites, continuité, dérivation

### Erreurs certaines

Aucune erreur certaine relevée.

### Suggestions

**TLEC02-01 — Donner à la définition de continuité son statut.** `cours.pdf`, p. 1, encadré « Continuité » : « f est continue sur un intervalle si sa courbe se trace sans lever le crayon. » C'est une visualisation intuitive, pas une définition mathématique ; certaines fonctions continues ont un tracé trop compliqué pour être dessiné effectivement, et des graphiques échantillonnés peuvent masquer une discontinuité. Écrire « Intuitivement, une fonction continue n'a pas de rupture sur son intervalle. Mathématiquement, f est continue en a si f(x) tend vers f(a) lorsque x tend vers a (en restant dans son domaine) ; elle est continue sur I si elle l'est en tout point de I. » Le TVI formulé ensuite est correct.

**TLEC02-02 — Préciser les limites des algorithmes, en particulier Newton.** `cours.pdf`, p. 2, « Newton : on remplace la courbe par sa tangente. xn+1 = xn − f(xn)/f′(xn). » Puis « Balayage, dichotomie et méthode de Newton donnent des valeurs approchées. » Ajouter « à condition que l'algorithme soit applicable ; pour Newton, f′(xn) doit être non nul et la convergence n'est pas garantie pour n'importe quel point de départ. Le balayage et la dichotomie utilisés ici exploitent un changement de signe d'une fonction continue. » Par exemple pour f(x)=x³−2x+2, Newton partant de 0 donne 0,1,0,1,… sans convergence. Cela empêche de confondre une méthode rapide sur les exemples réussis avec une garantie générale. L'exercice de Newton sur √2 est correct.

**TLEC02-03 — Paramétrer la distance du randonneur le long du chemin.** `fiche2.pdf`, p. 1 ex. 8 : « f(t) et g(t) sont ses distances au point de départ de la montée, le premier et le second jour. » `corriges.pdf`, p. 8 : « J'appelle L la longueur du chemin. » Deux points distincts d'un sentier sinueux peuvent être à la même distance à vol d'oiseau du départ : le raisonnement par égalité des distances nécessite une abscisse curviligne. Écrire « f(t) et g(t) sont les distances mesurées le long du chemin depuis le point de départ de la montée (c'est-à-dire la position sur le chemin, repéré de 0 à L). » Ainsi f(t0)=g(t0) garantit bien la même position. Le raisonnement du TVI est valide avec cette interprétation.

**TLEC02-04 — Préciser la limite utilisée dans la règle des asymptotes.** `cours.pdf`, p. 1 : « Si f a une limite infinie en a, la droite d'équation x=a est asymptote verticale. » Ajouter « au moins d'un côté, lorsque x tend vers a par valeurs inférieures ou supérieures, si f(x) tend vers +∞ ou −∞ ». La règle d'asymptote horizontale peut aussi être formulée en −∞ (déjà utilisée correctement en fiche 1 ex. 3). L'exemple du quotient distingue bien les deux côtés.

### Contrôle des réponses

- Activité : V(x)=x(20−2x)², V(1)=324,V(3)=588,V(5)=500 ; V′=4(3x²−40x+100), racines 10/3 et 10, Vmax=16000/27≈592,59 ; V(1,90)=498,636 et V(1,91)=500,023484, deux solutions 5 et environ 1,91. Tableau et graphique cohérents.
- Cours : limites usuelles et règles de dérivation correctes ; TVI et unicité avec stricte monotonie ; f(0)=-1,f(1)=1, α≈0,682328, encadrement [0,68;0,69] ; réciproque de x² sur [0;+∞[ = √x.
- Fiche 1 : ex. 1 +∞,2,3,+∞ ; ex. 2 3,+∞,−∞ ; ex. 3 y=2, x=1, limites +∞ à droite et −∞ à gauche de 1 ; ex. 4 5e^(5x−2),4x(x²+1),−6xe^(−3x²),1/√(2x+3) pour x>−3/2 ; ex. 5 f′=(1−0,5x)e^(−0,5x), max 2/e≈0,74 à 2 h ; ex. 6 1−400/x², minimum 50 € en x=20 ; ex. 7 f(0)=5, f′=9e^(−0,2t), limite 50 milliers ; ex. 8 h=500/(πr²), S=2πr²+1000/r, r=(250/π)^(1/3)≈4,30 cm, h=2r≈8,60 cm.
- Fiche 2 : ex. 1 3 solutions,0 solution,2 solutions (−1 et 2) ; ex. 2 f′=3x²+3, f(1)=-3,f(2)=7, f(1,40)=−0,056,f(1,41)≈0,033, encadrement exact ; ex. 3 dichotomie, 7 étapes, [0,6796875;0,6875] ; ex. 4 réciproques (y−6)/2, √(y−1), 5/y, domaines cohérents ; ex. 5 e^x=3, 1,09<x<1,10, réciproque(1)=0 et réciproque(e²)=2 ; ex. 6 Newton 1,5,17/12,577/408≈1,414216, même cinq premières décimales que √2 ; ex. 7 f′=0,3e^(0,3x)+30/(x+1)²>0, f(5,23)≈−0,013565,f(5,24)≈0,008579, prix entre 5,23 et 5,24 € ; ex. 8 TVI sur la différence continue, signes −L,L, égalité à une heure sous l'interprétation de la position le long du sentier.
- Applications : 5,2 ; 3e^(3x−2),8(4x+1) ; −2xe^(−x²) ; unique solution sur [1;2] ; entre 1,3 et 1,4 ; (y+6)/3.
- Autoévaluation et Je fais le point : 4 ; −2e^(−2x+1) ; 6(3x−5) ; strictement croissante ; une solution ; ]2,3;2,4[ ; (y+10)/5.
- L'essentiel : 6 ; 2e^(0,5x−3) ; 4x(x²+1) ; strictement décroissante ; une solution ; ]0,7;0,8[ ; (6−y)/2.
- Visuel : courbe du volume, tableau de variations, tracé du TVI, courbes symétriques x² et √x, hyperbole avec asymptotes x=1 et y=2 et tableau de variations de l'exercice 1, cohérents. Pas d'illisibilité majeure détectée dans les PDF rendus.

## Bilan du lot

- **4 erreurs certaines** (TLE15-01, TLE15-02, TLE16-01, TLEC01-01). Priorité aux implications erronées, aux deux affirmations de monotonie probabiliste et au domaine du modèle de pêche.
- **13 suggestions** : trois Tle 15, trois Tle 16, trois TleC 1, quatre TleC 2.
- Les résultats numériques des fiches, applications, activités et rubriques interactives sont globalement corrects. Le principal enjeu est la rigueur de formulation des conclusions et des hypothèses des modèles, pas le calcul.
- Aucun autre fichier à modifier dans le cadre de l'audit ; les changements au site sont à réaliser par Claude après validation.

FIN DU RAPPORT
