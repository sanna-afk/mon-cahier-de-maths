# Lot 37

Date : 25 décembre 2026  
Commit de `main` consulté : `f07b39e2582ab90cf8b8cc7515394a6eb2392d8e`  
Périmètre : mathématiques complémentaires ch. 7 à 10. CONSIGNES.md et SUIVI.md rouverts.

## Fichiers réellement ouverts

Méthode 2 : téléchargement des fichiers de GitHub au SHA exact, ouverture des PDF, extraction du texte page par page, rendu et inspection visuelle des pages.

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `TleC/ch07/` | 2 | 1 | 1 | 8 | 2 | 1 | 1 | 16 |
| `TleC/ch08/` | 2 | 1 | 1 | 8 | 2 | 1 | 1 | 16 |
| `TleC/ch09/` | 2 | 1 | 1 | 8 | 2 | 1 | 1 | 16 |
| `TleC/ch10/` | 3 | 1 | 2 | 8 | 2 | 1 | 1 | 18 |
| Total | 9 | 4 | 5 | 32 | 8 | 4 | 4 | **66** |

**28 PDF, 66 pages** ouvertes, rendues et inspectées. Aucun PDF obligatoire inaccessible.

Rubriques HTML effectivement ouvertes et lues sur le site publié actualisé :

| Chapitre | L'essentiel : exemples lus | Je fais le point : réponses ouvertes |
|---|---|---|
| TleC 7 | [TleC-07-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-07-essentiel), 7 | [TleC-07-point](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-07-point), 7/7 |
| TleC 8 | [TleC-08-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-08-essentiel), 7 | [TleC-08-point](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-08-point), 7/7 |
| TleC 9 | [TleC-09-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-09-essentiel), 7 | [TleC-09-point](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-09-point), 7/7 |
| TleC 10 | [TleC-10-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-10-essentiel), 8 | [TleC-10-point](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-10-point), 8/8 |

29 exemples, 29 réponses et 29 petits rappels lus ; aucun bouton d'indice distinct observé. Les PDF correspondent au SHA exact ; le SHA de la page HTML publiée n'est pas affiché. Contrôle du contenu HTML au navigateur, sans test exhaustif du rendu à toutes les tailles d'écran.

## Mathématiques complémentaires — chapitre 7 : Lois discrètes et échantillonnage

### Erreurs certaines

**TLEC07-01 — Échantillonnage : distinguer loi binomiale exacte et approximation.** `cours.pdf`, p. 1, §3 : « On prélève au hasard un échantillon de n personnes. Si la population est très grande, le nombre X de personnes qui ont ce caractère suit la loi ℬ(n ; p). » Même dans une très grande population finie, des tirages uniformes sans remise ne sont pas indépendants. Par exemple, pour N=10000 dont 5000 personnes concernées, P(deux personnes concernées)=5000/10000×4999/9999, différent de 1/4. Avec remise et indépendance, la loi binomiale est exacte ; sans remise elle constitue une approximation si l'échantillon est petit par rapport à la population. Corriger « On modélise le prélèvement par n tirages aléatoires indépendants de même probabilité p : X suit alors la loi ℬ(n ; p). Pour un tirage sans remise dans une population très grande relativement à l'échantillon, cette loi est une approximation. » Répercuter dans `corriges.pdf`, p. 5, fiche 2 ex. 2a et 3a : « X suit la loi ℬ(1 000 ; 0,52) » et « X suit la loi ℬ(870 ; 0,791) » deviennent des hypothèses de modélisation, ou préciser dans les énoncés que le modèle utilisé est celui de tirages indépendants. Les calculs binomiaux demandés restent exacts dans ce modèle.

### Suggestions

**TLEC07-02 — Donner son sens précis au risque de première espèce.** `cours.pdf`, p. 1, §3 : « on rejette l'hypothèse sur p, avec un risque d'erreur d'au plus 5 % ». Idem `corriges.pdf`, p. 5 ex. 1b et 2b, p. 8 application 6 et [L'essentiel, exemple 6](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-07-essentiel). Il ne s'agit pas de la probabilité d'avoir tort sachant que l'on a rejeté, ni du risque total d'erreur : le seuil contrôle la fréquence des rejets à tort **si l'hypothèse est vraie**. Écrire « On rejette l'hypothèse. Si elle est vraie, la règle de décision la rejette à tort avec une probabilité d'au plus 5 %. » La règle des quantiles et le non-rejet sans preuve sont bien présentés.

**TLEC07-03 — Tirages sans remise : préciser la condition.** `corriges.pdf`, p. 1 fiche 1 ex. 2b : « la probabilité d'obtenir un cœur change à chaque tirage ». La probabilité marginale d'obtenir un cœur au k-ième tirage reste 8/32, mais la probabilité conditionnelle sachant les cartes déjà tirées varie selon ce qui a été tiré. Écrire « La probabilité d'obtenir un cœur au tirage suivant dépend des cartes déjà obtenues. » La conclusion (pas de loi binomiale) est bonne.

**TLEC07-04 — Indépendance des réponses et des directions sur la planche de Galton.** `activite.pdf`, p. 1 « Tom répond au hasard à toutes les questions » ; `fiche1.pdf`, p. 1 ex. 3 « Lina répond au hasard », ex. 7 « À chaque clou, elle va à gauche ou à droite avec la même probabilité. » Les corrigés multiplient les probabilités des chemins, ce qui suppose des choix indépendants. Préciser choix uniforme et indépendant pour chaque question ; pour Galton, « On modélise les choix successifs de direction par des épreuves indépendantes, de probabilité 1/2 chacune ». Sans cela, des choix toujours identiques mais équiprobables au départ donneraient seulement X=0 ou X=6 dans Galton. Même idée que la précision sur le modèle de QCM dans le lot 35, mais sur ces énoncés distincts.

**TLEC07-05 — Maintenir la portée du modèle des moteurs.** `corriges.pdf`, p. 4 fiche 1 ex. 8b : « L'avion à 4 moteurs est le plus sûr quand q < 1/3. C'est le cas en réalité, car les moteurs tombent très rarement en panne. » Le calcul q² contre 4q³−3q⁴ est correct sous les hypothèses, mais ne permet pas de trancher la sécurité réelle de deux architectures : pannes dépendantes, risque non exclusivement lié aux moteurs, autres caractéristiques. Écrire « Dans ce modèle simplifié, le risque calculé est inférieur pour quatre moteurs lorsque q<1/3. » Ne pas transformer cette conclusion mathématique en une affirmation générale de sécurité aérienne.

**TLEC07-06 — Nommer les ordonnées des diagrammes.** `cours.pdf`, p. 2 exemple 3 et `fiche1.pdf`, p. 1 ex. 7 « La planche de Galton » : les hauteurs sont correctes (notamment 20/64≈0,3125 au milieu de Galton). Ajouter « P(X=k) » à l'axe vertical, k à l'horizontale du cours, voire « zone [6;14] » sur le graphe du test. La lecture autonome des diagrammes s'en trouve renforcée.

### Contrôle des réponses

- Activité : P(une bonne sur deux)=4/9, quatre chemins pour un succès sur quatre (8/81 chacun), P(X=1)=32/81≈0,395, six chemins pour deux, P(X=2)=8/27≈0,296, E=4/3.
- Cours : uniforme E=(n+1)/2 ; Bernoulli σ=√(p(1−p)), binomiale σ=√(np(1−p)), P(X=2)=80/243≈0,329 pour n=5,p=1/3. Pièce n=20 : P(X≤5)=0,020695 ; P(X≤6)=0,057659 ; P(X≤13)=0,942341 ; P(X≤14)=0,979305 ; intervalle [6;14], rejet pour 16.
- Fiche 1 : ex. 1 loi uniforme, 0,05,0,3,E=10,5 ; ex. 2 B(10,1/6), non, B(50,0,02), non ; ex. 3 B(5,1/4), 0,263671875,0,7626953125,1,25 ; ex. 4 P(X=20)=0,121577,P(X≥18)=0,676927,E=18,σ≈1,342 ; ex. 5 n=48,p=0,25 ; ex. 6 1−0,92^n,n≥28, prochaine victoire probabilité 0,08 ; ex. 7 probabilités (1,6,15,20,15,6,1)/64 et effectifs attendus 10,60,150,200,150,60,10 ; ex. 8 q²,4q³−3q⁴, quatre moteurs moins risqués selon le modèle exactement si 0<q<1/3.
- Fiche 2 : ex. 1 CDF aux rangs 39,40,59,60 : 0,017600,0,028444,0,971556,0,982400 ; [40;60], rejeter à 62 mais pas à 57 ; ex. 2 CDF 0,023127,0,026814,0,973328,0,977011, [489;551], rejet à 487 ; ex. 3 E=688,17,σ≈11,9928, écart ≈29,11σ dans le modèle ; ex. 4 fréquence, proportion d'échantillons avec |F−0,3|≤0,05, intervalle [0,25;0,35] (probabilité binomiale exacte ≈0,974846), résultats simulés plausibles ; ex. 5 σ(F)=1/(2√n), multiplier n par 4, minimum 10000 ; ex. 6 k<5,3, mode unique 6=E(X) ; ex. 7 E=(n+1)/2,V=(n²−1)/12, σ dé≈1,708.
- Applications : 0,02 et 25,5 ; 0,1536 ; 0,5904 ; 90 et 3 ; lignes de Pascal 1,5,10,10,5,1 et 1,6,15,20,15,6,1 ; rejet à 45 (couverture de [21;39]≈0,96255).
- Autoévaluation et Je fais le point : 1/3 et 5 ; B(8,0,5) ; 0,432 ; 0,51 ; E=10,σ=√8 ; non-rejet ; division de σ par 3.
- L'essentiel : 1/4 et 10,5 ; B(12,0,7) ; 0,375 ; 0,488 ; 10 et 3 ; rejet à 67 ; multiplier n par 25.
- Visuel : arbre de l'activité avec 1/3 et 2/3, tableau de Pascal, histogrammes binomiaux de la pièce et de Galton (y compris les barres aux extrémités) cohérents.

## Mathématiques complémentaires — chapitre 8 : Primitives et équations différentielles

### Erreurs certaines

Aucune erreur certaine relevée dans les calculs, équations, ou valeurs annoncées pour les exemples numériques.

### Suggestions

**TLEC08-01 — Encadrer la fonction Euler en Python.** `fiche2.pdf`, p. 1 ex. 6 : `def euler(T, h): ... while t < T: ... t = t + h`. Les trois appels proposés sont exacts (20 est un multiple des pas 1, 0,5, 0,125 représentables exactement). Mais, en général, la boucle renvoie une approximation à un instant différent de T : par exemple euler(1,0.3) effectue quatre pas, arrive à 1,2 ; la condition sur t peut également faire un pas supplémentaire à cause des arrondis flottants. Préciser « On utilise ici T=nh pour un entier n, et on effectue exactement n pas » et programmer une boucle `for i in range(n)`, avec n entier et h=T/n ; si l'on souhaite conserver h comme argument général, adapter le dernier pas à T−t et contrôler h>0. Les résultats actuels ne nécessitent aucune correction.

**TLEC08-02 — Préciser le domaine biologique du modèle de Verhulst.** `cours.pdf`, p. 2 §3 : « Verhulst : y′ = ay(1 − y/M), avec a > 0. La croissance ralentit quand l'effectif se rapproche de la capacité maximale M. » Ajouter M>0 et, pour la population qui croît jusqu'à M comme sur la figure, 0<y(0)<M. Si y(0)=0 la solution est nulle ; si y(0)>M, la population décroît, et si y(0)=M elle reste constante. De plus, la vitesse augmente jusqu'à M/2 puis diminue. Le graphe représente justement le cas croissant et l'ex. 6 a les bonnes données.

**TLEC08-03 — Distinguer une hypothèse de modèle d'une validation empirique.** `corriges.pdf`, p. 4 fiche 2 ex. 1c : « Un modèle comme celui de Verhulst, où la croissance ralentit, est mieux adapté. » L'échec du modèle malthusien en 1950 établit qu'il faut revoir la modélisation à long terme ; il ne valide pas en soi le modèle de Verhulst (aucun paramètre n'est ajusté ni comparé aux données). Écrire « Un modèle à croissance ralentie, comme celui de Verhulst, pourrait être plus pertinent ; il faudrait l'ajuster et le confronter aux observations. »

### Contrôle des réponses

- Activité : x², x²+1, x²−4 ; F=x³+5 ; f=Ce^(0,1t), C=50, f(60)=50e⁶≈20171,4 ; interprétation prudente de la projection.
- Cours : primitives usuelles, u′u, u′e^u, u′/u pour u>0 ; F=2ln(x²+1)+3 ; équations y′=ay+b, a≠0, solution 7e^(−2x)+3 ; récurrence d'Euler correcte.
- Fiche 1 : ex. 1 dérivée xe^x ; ex. 2 x³−2x²+5x ; 2ln(x)+e^x ; 6√x ; x+5/x ; ex. 3 (x²+1)²/2 ; e^(x²)/2 ; ln(x²+3) ; (ln x)²/2 ; ex. 4 2x³−x²+x+3 ; ex. 5 −2e^(3x),4e^(−0,5x),3e^(2−2x) ; ex. 6 2e^(2x)+3,4−4e^(−x),10−7e^(−0,2x) ; ex. 7 4 s,40 m,8 s,160 m sous décélération constante ; ex. 8 g=−x−1, toutes les solutions Ce^x−x−1, solution particulière 2e^x−x−1.
- Fiche 2 : ex. 1 a=ln(5,31/3,93)/10≈0,03009524, modèle arrondi 0,0301 : 32,3185 et 485,238 millions (avec a exact, 32,3077 et 484,869) ; ex. 2 y=160e^(−kt)+20,k=ln2/10,30 min ; ex. 3 y=8−8e^(−0,25t), limite 8, seuil t=4ln4≈5,545 h soit 5h33 dans le modèle ; ex. 4 v=8−8e^(−1,25t),d=8t+6,4e^(−1,25t)−6,4,d(4)≈25,643 ; ex. 5 1,25,1,5625,1,953125,2,441406, erreur ≈0,27688 ; pour 100 pas 1,01^100≈2,70481, erreur ≈0,01347 ; ex. 6 programme reproduit : 712,79262 ; 727,90994 ; 738,46779 ; solution exacte à t=20 ≈741,84134 ; ex. 7 z′=−0,2z+0,0002,z=0,019e^(−0,2t)+0,001, f=1000/(1+19e^(−0,2t)), limite 1000, seuil 5ln19≈14,72.
- Applications : 2x³+2x²−x+C ; e^(3x+1) ; x²+3 ; 2e^(5x) ; 3−2e^(−x) ; 1,2 et 1,44.
- Autoévaluation et Je fais le point : x⁴−3x²+2x ; e^(x²+1) ; 3x²−2 ; 6e^(−4x) ; 4−3e^(−2x) ; 18 °C ; Euler 12 et 18. Le +1 de la Q2 est bien dans l'exposant dans le PDF et l'écriture donnée, pas un terme ajouté à l'extérieur.
- L'essentiel : 2x³+ln x ; ln(x²+3) ; 2x²+x−3 ; 15e^(0,2x) ; 7e^(3x)−2 ; limite 900 ; Euler 80 et 64.
- Visuel : comparaison Malthus/Verhulst, asymptote horizontale M, code du calcul et formules exponentielles lisibles ; pas d'illisibilité majeure détectée.

## Mathématiques complémentaires — chapitre 9 : Loi géométrique et temps d'attente

### Erreurs certaines

**TLEC09-01 — Compter les succès ne suffit pas à reconnaître une loi binomiale.** `autoeval.pdf`, p. 1 Q7 et [Je fais le point Q7](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-09-point) : « On joue 20 parties et on compte les victoires. Quelle loi utilises-tu ? » Corrigé p. 2 et web : « Le nombre d'épreuves est fixé. J'utilise la loi binomiale. » Petit rappel web : « On compte les succès : loi binomiale. On attend le premier succès : loi géométrique. » Cette distinction omet le critère central : épreuves identiques et indépendantes (ou probabilités conditionnelles adéquates). Contre-exemple : un seul tirage à pile ou face décide si les 20 parties sont toutes gagnées ou toutes perdues. Chaque partie a une probabilité 1/2 de victoire, mais le nombre de succès ne prend que les valeurs 0 et 20. Ajouter « Les 20 parties sont indépendantes et la probabilité p de victoire est la même pour chacune. » Réponse B(20,p). Inscrire en en-tête du tableau du cours p. 2 §3 « Pour des épreuves de Bernoulli identiques et indépendantes », et ajouter ce cadre au petit rappel. L'application 6 du corrigé p. 8 et l'essentiel ex. 7 donnent déjà la bonne condition.

**TLEC09-02 — Temps d'attente : une probabilité marginale constante ne détermine pas une loi géométrique.** `fiche2.pdf`, p. 1 ex. 1 : « À une machine à sous, la probabilité de gagner à chaque partie est 0,05. » Le corrigé p. 5 suppose une loi géométrique, puis applique la propriété d'absence de mémoire. En l'absence d'indépendance, par exemple si un unique tirage initial détermine le résultat de toutes les parties, chaque partie peut avoir probabilité 0,05 de succès, mais P(dix échecs)=0,95 et, après 40 échecs, P(dix nouveaux échecs)=1 ; le corrigé 0,95^10≈0,599 n'est pas déductible. Ajouter « Les parties sont indépendantes. » Même correction pour fiche 2 ex. 3 « La probabilité de réussir un essai est 1/12 », autoeval p. 1 et web Q5 « La probabilité de gagner est 0,02 à chaque partie » et L'essentiel exemple 5 « Un appel aboutit avec la probabilité 0,25 » : préciser répétitions indépendantes de même probabilité. En fiche 1 ex. 4, fixer explicitement le modèle « chaque paquet contient indépendamment un dragon avec probabilité 1/4 », au lieu du seul « répartis au hasard » ; en fiche 2 ex. 5, supposer les images indépendantes et uniformes dans chaque paquet. Il ne s'agit pas d'exiger ces mots dans les lancers conventionnels d'un dé équilibré, mais d'éviter une hypothèse faussement déduite dans les modèles de dépendance possibles.

### Suggestions

**TLEC09-03 — Décrire la probabilité annuelle de désintégration conditionnellement à la survie.** `fiche2.pdf`, p. 1 ex. 2 : « Un atome se désintègre au cours d'une année donnée avec une probabilité 0,02, quel que soit son âge. » La probabilité qu'il se désintègre exactement la k-ième année est 0,98^(k−1)×0,02, pas 0,02 pour toute année. Écrire « Sachant qu'il ne s'est pas encore désintégré au début d'une année, un atome a une probabilité 0,02 de se désintégrer au cours de cette année, indépendamment de son âge. » La vraisemblance conditionnelle constante suffit à établir la formule et justifie les calculs.

**TLEC09-04 — Préciser le sens d'une durée moyenne et d'une convergence simulée.** `corriges.pdf`, p. 7 fiche 2 ex. 6c : « Avec 10 000 simulations, elles en sont plus proches qu'avec 100 simulations. » C'est vrai des trois résultats fournis, mais pas une garantie en général. Écrire « Dans les simulations données, les moyennes des séries de 10 000 sont plus proches de 6 ; en général, une taille plus grande réduit la dispersion de la moyenne, sans garantir que chaque nouvelle simulation est plus proche. » Dans `cours.pdf`, p. 1, « On admet que les lois géométriques sont les seules lois sur les entiers strictement positifs qui ont cette propriété », la propriété ayant été énoncée pour tous m,n≥0, préciser si nécessaire « parmi les lois telles que P(X>m)>0 pour tout entier m≥0 », pour conserver le cadre 0<p<1 et la définition des probabilités conditionnelles.

### Contrôle des réponses

- Activité : total 58, moyenne 5,8, mode de l'exemple 1 ; P(X=1)=1/6,P(X=2)=5/36,P(X=3)=25/216, P(X=k)=(5/6)^(k−1)/6 ; dix échecs ne changent pas la probabilité du prochain 6.
- Cours : formules de la loi géométrique et preuve de l'absence de mémoire exactes ; P(X=4)=125/1296≈0,09645 ; P(X≤3)=0,784 pour p=0,4 ; p=0,1, n≥22 pour probabilité ≥0,9.
- Fiche 1 : ex. 1 G(0,5),B(15,0,5),uniforme sur 1…5,G(1/5) ; ex. 2 0,1024 ; 0,488 ; 0,32768 ; 0,512 ; E=5 ; ex. 3 p=0,125,0,3,0,5 ; ex. 4 0,140625,0,421875,E=4 ; ex. 5 n≥11,0,578125 ; ex. 6 E=100,0,99^100≈0,36603,1−0,99^30≈0,2603, pas de répit garanti ; ex. 7 somme géométrique=1−(1−p)^n,limite 1 ; ex. 8 rang impair, 2/3(1−(1/4)^n),limites 2/3 et 1/3.
- Fiche 2 : ex. 1 0,95^10≈0,598737, même valeur après 40 échecs sous modèle indépendant ; ex. 2 n≥35 ; ex. 3 G=10−X,E(G)=−2 €, prix équitable exact 5/6 € ; ex. 4 loi 0,6,0,24,0,16,E=1,56 contre 5/3 ; ex. 5 2/3 puis 1/3, attentes 1,5 et 3 ; total 5,5 et 14,7 ; ex. 6 simulation du rang et moyenne, valeurs plausibles ; ex. 7 (1−q)T_n=(1−q^n)/(1−q)−nq^n, limite de pT_n=1/p.
- Applications : 0,128 ; 0,64 ; 20 ; p=0,25,P(X=1)=0,25 ; 0,25 ; non (binomiale si épreuves identiques indépendantes).
- Autoévaluation et Je fais le point : G(1/3) ; 0,21 ; 0,81 et 0,19 ; 4 ; 50 ; 0,4 ; binomiale si modèle complété.
- L'essentiel : G(1/8) ; 0,147 ; 0,0625 et 0,9375 ; n≥6 ; 4 ; 0,33 ; géométrique dans le modèle explicitement indiqué.
- Visuel : diagramme de la loi géométrique p=0,3 décroissant aux hauteurs cohérentes avec 0,3×0,7^(k−1), tables et scripts lisibles.

## Mathématiques complémentaires — chapitre 10 : Intégration

### Erreurs certaines

**TLEC10-01 — La valeur moyenne peut être négative : ne pas l'identifier toujours à une hauteur géométrique.** `cours.pdf`, p. 1, encadré « Valeur moyenne » : « C'est la hauteur du rectangle de base b−a qui a la même aire. » La formule est donnée pour une fonction quelconque. Pour f=−2 sur [0;1], l'intégrale et la moyenne valent −2, l'aire géométrique vaut 2 et une hauteur de rectangle ne peut pas être négative. Corriger « C'est le niveau de la droite horizontale y=m tel que l'intégrale de la fonction constante m sur [a;b] soit égale à celle de f. Si f est positive, m est la hauteur du rectangle de base b−a ayant la même aire sous la courbe. » La formule et tous les exemples numériques sont corrects.

### Suggestions

**TLEC10-02 — Sommes de rectangles/trapèzes : distinguer aire et valeur algébrique.** `cours.pdf`, p. 2 §2 : « on ajoute les aires des rectangles de largeur h et de hauteur f(xk) » ; « on ajoute les aires des trapèzes, égales à h(f(xk)+f(xk+1))/2 ». Ces interprétations géométriques supposent f≥0 ; pour f négative ou changeant de signe, les formules algébriques restent des approximations de l'intégrale, mais ne sont pas des sommes d'aires géométriques. Écrire « Si f≥0, on additionne les aires. En général, on additionne les valeurs algébriques h f(xk), ou h(f(xk)+f(xk+1))/2. » Les dessins du cours concernent bien une fonction positive.

**TLEC10-03 — Préciser les limites d'une estimation par Monte-Carlo.** `cours.pdf`, p. 2 §2 : « on place des points au hasard dans un rectangle d'aire A qui contient le domaine ». `autoeval.pdf` p. 1 Q6 et web Q6 : « On place 1 000 points au hasard dans un carré d'aire 4. 300 points sont dans un domaine. Estime l'aire du domaine. » Ajouter « uniformément et indépendamment », et « le domaine est entièrement inclus dans le carré ». Même précision dans l'essentiel exemple 6. Le code de la fiche 2 réalise bien ces tirages ; dans `corriges.pdf`, p. 5 ex. 4b, « ils sont plus précis avec 100 000 points qu'avec 1 000 points » est constaté sur les exemples, mais ne garantit pas une précision supérieure à chaque réalisation. Les estimations numériques restent bonnes.

**TLEC10-04 — L'indice 1 est un cas limite dans le cadre continu.** `cours.pdf`, p. 2 §3 : « G est compris entre 0 (égalité parfaite) et 1 (inégalité maximale). » L'encadrement est correct sous les hypothèses usuelles d'une fonction de Lorenz. Préciser « 1 est la valeur limite d'une concentration extrême ; pour une courbe de Lorenz continue de [0;1] dans [0;1] avec L(1)=1, G<1. » En effet l'intégrale de L est alors strictement positive. L'ex. 5 montre correctement une limite vers 1 quand n tend vers l'infini.

**TLEC10-05 — Compléter la figure d'Archimède.** `fiche1.pdf`, p. 1 ex. 7 : « A et B sont les points d'abscisses 0 et b de la courbe de la fonction carré, avec b>0. » Le repère présente correctement les croix aux points B,C,M et à l'origine pour A ; cependant seule l'origine A n'est pas nommée (l'indication 0 correspond à la graduation). Ajouter une étiquette A près de la croix d'origine, distincte du 0, éventuellement à gauche et au-dessus, pour que le triangle ABC soit repérable sans hésitation. Les coordonnées B(2;4),C(1;1),M(1;2) pour l'exemple illustré sont exactes.

### Contrôle des réponses

- Activité : comptage colonne par colonne des carreaux entiers 3,3,1,0 et entiers ou coupés 4,4,3,2 ; bornes 7 et 13 ; f(0…4)=4,3,75,3,1,75,0 ; trapèzes 3,875+3,375+2,375+0,875=10,5 ; intégrale exacte 32/3≈10,6667, aire ≈1066,67 m².
- Cours : intégrale de 3x²+1 de 1 à 2 égale 8 ; Chasles, linéarité, aire entre deux courbes et formule de moyenne valides ; Gini de x²=1/3 ; démonstration de F′=f pour f continue positive croissante par encadrement du taux de variation pour h>0 et h<0 correcte.
- Fiche 1 : ex. 1 9,15,8 ; ex. 2 22,(e²−1)/2,4,ln(5)/2 ; ex. 3 moyenne 13,6 °C ; ex. 4 intégrale 4/3, zéros 1 et 3, somme des aires 4 ; ex. 5 intersections x=0,3, f≥g, aire 4,5 ; ex. 6 V(10)=500(1−e^(−1))≈316,06 L, V(T)=500(1−e^(−0,1T)), limite 500 L ; ex. 7 aire entre corde et courbe b³/6, CM=b²/4, triangle b³/8, rapport 4/3.
- Fiche 2 : ex. 1 0,24≤1/3≤0,44, trapèzes 0,34 ; ex. 2 aire 19 m²,débit 15,2 m³/s ; ex. 3 le code renvoie effectivement 0,7462108 et 0,7468180 pour n=10 et 100, intégrale ≈0,746824 et arrondi 0,747 ; ex. 4 aire 2/3 ; ex. 5 G=0,5 puis 0, formule (n−1)/(n+1),limite 1 ; ex. 6 trapèzes 0,2×(0,5+0,08+0,20+0,37+0,60)=0,35, G≈0,3 minorant de l'indice ; ex. 7 tangente en 1,5 : y=2/3−4/9(x−1,5) positive sur [1;2], 2/3≤ln2≤3/4 ; ex. 8 F′=√(1+x²),G′=1/x,G=ln x ; ex. 9 F(0)=0,F′=e^(x²)>0,F″=2xe^(x²)≥0,1≤F(1)≤e.
- Applications : 14 ; ln5 ; 3 ; 4 ; 5,5 ; 0,2.
- Autoévaluation et Je fais le point : 15 ; 12 et −12 ; 3 ; 1/6 ; 6,5 ; 1,2 ; 0,4 ; x²+1.
- L'essentiel : 12 ; −7 ; 7,5 ; 16/3 ; 17 ; 4,5 ; 0,16 ; G′=ln x, G strictement croissante sur [1;+∞[.
- Visuel : aire du terrain, quadrillage, aire sous courbe et entre courbes, rectangles et trapèzes, indice de Gini et encadrement de F′, figures de changement de signe et parabole d'Archimède mathématiquement cohérentes ; suggestion d'étiquette A ci-dessus.

## Bilan du lot

- **4 erreurs certaines** : TLEC07-01, TLEC09-01, TLEC09-02 et TLEC10-01.
- **14 suggestions** : cinq TleC 7, trois TleC 8, deux TleC 9, quatre TleC 10.
- Les programmes testés (Euler et trapèzes) reproduisent les résultats annoncés. Les probabilités, quantiles et valeurs des intégrales sont corrects dans les modèles explicités. L'axe de travail principal est la rigueur du vocabulaire et des hypothèses probabilistes.
- Aucun fichier du site à modifier dans le cadre de l'audit ; les changements seront réalisés par Claude après lecture du rapport.

FIN DU RAPPORT
