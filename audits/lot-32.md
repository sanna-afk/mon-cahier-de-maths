# Lot 32

Date : 25 décembre 2026  
Commit de `main` consulté : `f07b39e2582ab90cf8b8cc7515394a6eb2392d8e`  
Périmètre : terminale spécialité, chapitres 2, 3, 4 et 5. CONSIGNES.md et SUIVI.md rouverts.

## Fichiers réellement ouverts

Méthode 2 : téléchargement des fichiers au SHA exact de GitHub, ouverture de chaque PDF, extraction du texte page par page, rendu et inspection visuelle des pages.

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `Tle/ch02/` | 4 | 1 | 2 | 10 | 2 | 1 | 1 | 21 |
| `Tle/ch03/` | 4 | 1 | 2 | 8 | 2 | 1 | 1 | 19 |
| `Tle/ch04/` | 3 | 1 | 1 | 7 | 2 | 1 | 1 | 16 |
| `Tle/ch05/` | 3 | 1 | 1 | 10 | 2 | 1 | 1 | 19 |
| Total | 14 | 4 | 6 | 35 | 8 | 4 | 4 | **75** |

**28 PDF, 75 pages** du lot ouvertes et rendues, y compris les figures, tableaux de variations, fractions, racines et flèches des vecteurs. Deux PDF supplémentaires ouverts au même SHA en lecture de texte pour vérifier les renvois du chapitre 4 : `1re/ch13/fiche2.pdf` (1 page, ex. 4) et `1re/ch15/fiche1.pdf` (1 page, ex. 8). Ces renvois sont corrects ; ces deux fichiers ne sont pas inclus dans le total du lot et ne font pas l'objet d'un nouvel audit intégral.

Rubriques HTML effectivement ouvertes (non paginées), sur le site publié actualisé :

| Chapitre | L'essentiel : exemples lus | Je fais le point : réponses ouvertes |
|---|---|---|
| Tle 2 | [Tle-02-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-02-essentiel), 10 | [Tle-02-point](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-02-point), 10/10 |
| Tle 3 | [Tle-03-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-03-essentiel), 9 | [Tle-03-point](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-03-point), 9/9 |
| Tle 4 | [Tle-04-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-04-essentiel), 7 | [Tle-04-point](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-04-point), 7/7 |
| Tle 5 | [Tle-05-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-05-essentiel), 7 | [Tle-05-point](https://sanna-afk.github.io/mon-cahier-de-maths/#Tle-05-point), 7/7 |

33 exemples, 33 réponses et 33 petits rappels lus ; aucun bouton d'indice distinct observé. Aucun fichier obligatoire inaccessible. Les PDF sont ceux du SHA exact ; le SHA de la page HTML publiée n'est pas affiché. Contrôle du contenu HTML au navigateur, sans test exhaustif du rendu à toutes les tailles d'écran.

## Terminale spécialité — chapitre 2 : Limites de suites

### Erreurs certaines

**TLE02-01 — La règle du produit avec une limite infinie est incomplète et contredit l'encadré suivant.** `cours.pdf`, p. 1, sous le tableau des sommes : « Pour un produit avec une limite infinie, on applique la règle des signes. » Or si l'autre facteur tend vers 0, c'est une forme indéterminée ; les règles de signes ne permettent pas de conclure à une limite. Exemple : n×(1/n)=1, n×(1/n²)→0, n×(1/√n)→+∞, les trois cas avec les mêmes limites individuelles (+∞ et 0). Le paragraphe « Méthode » donne correctement 0×∞ parmi les formes indéterminées. Remplacer la phrase par « Si l'un des facteurs tend vers l'infini et l'autre vers une limite non nulle (finie ou infinie), le produit tend vers l'infini avec le signe donné par la règle des signes. Si l'autre tend vers 0, la forme est indéterminée. Si les deux limites sont finies, la limite du produit est leur produit. » Le cours ne possède pas de tableau de produits, d'où l'importance de cette formulation.

### Suggestions

**TLE02-02 — Donner le théorème de comparaison vers −∞ utilisé en ligne.** `cours.pdf`, p. 1, théorèmes : seule la version « Si, à partir d'un certain rang, uₙ≥vₙ et si lim vₙ=+∞, alors lim uₙ=+∞ » est formulée. Dans `#Tle-02-essentiel`, quatrième exemple : « 10−n a pour limite −∞. D'après le théorème de comparaison, la limite est −∞. » L'exemple est juste, mais sa version symétrique mérite d'être énoncée dans le cours : si uₙ≤vₙ à partir d'un certain rang et vₙ→−∞, alors uₙ→−∞ (en appliquant la version +∞ à −uₙ et −vₙ). Éventuellement renvoyer à cet exemple.

**TLE02-03 — Employer le vocabulaire d'une forme indéterminée.** `corriges.pdf`, p. 1, fiche 1 ex. 2 : « Chaque limite est une forme indéterminée. » Ce n'est pas la limite qui est une forme indéterminée : la forme obtenue lors de la tentative d'appliquer les règles d'opérations est indéterminée ; les quatre limites existent et valent +∞, 2, 0, −∞. Préférer « Dans chacun des quatre cas, l'application directe des règles d'opérations conduit à une forme indéterminée. » Les calculs sont corrects.

### Contrôle des réponses

- Activité : u=1,100,10000,1000000 ; v=4,3,1,3,01,3,001 ; premiers rangs 101/1001 et 101/10001 ; v>3. Puissances de 1,1 : 2,59374 ; 117,39085 ; 189905276,46. Puissances de 0,9 : 0,348678 ; 0,00515378 ; 7,05508×10⁻¹⁰ ; suite (−1)ⁿ divergente sans limite.
- Cours : quotient (3n²−n)/(n²+5)→3, encadrement 2±1/n→2 ; preuve de comparaison avec max(p,q), Bernoulli pour q>1, non-majoration et croissance ; condition nécessaire de bornage, négation quantifiée, contraposée ((−1)ⁿ) et raisonnement par l'absurde corrects.
- Fiche 1 : ex. 1 +∞,5,−∞,0 ; ex. 2 +∞,2,0,−∞ ; ex. 3 √(n+1)−√n=1/(√(n+1)+√n)→0 ; ex. 4 0,+∞,0,3 ; ex. 5 +∞ et 0 ; ex. 6 1,2³⁷≈850,562 et 1,2³⁸≈1020,675, affiche 38 ; ex. 7 faux/faux/vrai ; ex. 8 premier entier >√A, n≥10001 ; ex. 9 Σ9×0,1ᵏ, 1−0,1ⁿ→1, 0,999…=1.
- Fiche 2 : ex. 1 +∞,+∞ ; ex. 2 0,3 ; ex. 3 2 (encadrement) ; ex. 4 converge, limite 6 ; ex. 5 vₙ=500×0,8ⁿ, uₙ=1500+500×0,8ⁿ→1500 ; ex. 6 ℓ≥√2, ℓ²=2 donc ℓ=√2 ; ex. 7 3,4 puis 3×(4/3)ⁿ→+∞ ; ex. 8 H₂ₙ−Hₙ≥1/2, contradiction avec convergence, limite +∞ ; ex. 9 uₙ≤2−1/n par récurrence, convergence, limite exacte π²/6 ; ex. 10 négations correctes (prendre x=−1 en a et m=0 en b) ; ex. 11 suff. non néc., néc. non suff. (x³) ; ex. 12 réciproque fausse avec √n ; ex. 13 n=3k,3k+1,3k+2, n²+5=3(3k²+2k+2) ou 3(3k²+4k+3) aux deux derniers cas.
- Applications : +∞,2,−2,+∞,1, converge vers ℓ≤8.
- Autoévaluation et Je fais le point : 4,2,7,+∞,3, converge vers ℓ≥0, 800, ∃x∈ℝ ∀n∈ℕ n≤x, condition suffisante non nécessaire (q=1), produit de trois entiers consécutifs divisible par 3.
- L'essentiel : +∞,2,−∞,−∞,2, ℓ≤12,40 g, ∀m∈ℝ ∃n∈ℕ uₙ<m, non suffisante (1−1/(n+1)→1), n(n+1)(2n+1) divisible par 3 (facteur n, 2n+1 ou n+1 selon le reste).
- Visuel : tableaux, signes et symboles de racines présents et conformes aux calculs ; renvois cohérents.

## Terminale spécialité — chapitre 3 : Combinatoire et dénombrement

### Erreurs certaines

**TLE03-01 — Algorithmes : une liste avec répétition n'est pas un ensemble de même cardinal.** `cours.pdf`, p. 3, algorithme 1 : « Toutes les parties à 2 éléments d'une liste. Le second élément est toujours choisi après le premier : chaque partie apparaît une seule fois. » ; algorithme 2 : « Toutes les permutations d'une liste. » Avec E=[1,1,2], paires(E) renvoie [[1,1],[1,2],[1,2]] : [1,1] n'est pas une partie à deux éléments distincts, et [1,2] apparaît deux fois. permutations(E) renvoie six listes, mais seulement trois valeurs distinctes. Les algorithmes sont corrects pour une liste d'éléments distincts, comme le précise d'ailleurs le dernier rappel du cours. Ajouter cette précondition au début des algorithmes 1 et 2, et dans `fiche2.pdf`, p. 1, ex. 10 et p. 2, ex. 11 : « E est une liste d'éléments deux à deux distincts. » Les calculs des exercices sont corrects sous cette hypothèse. Si l'on veut accepter des doublons, il faut préciser qu'on dénombre des choix de positions et non des parties de valeurs distinctes.

### Suggestions

**TLE03-02 — Principe additif : les cas doivent être disjoints.** `cours.pdf`, p. 1, sous les propriétés : « En pratique, on ajoute quand on distingue des cas (“ou”), et on multiplie quand on fait des choix successifs (“puis”). » L'encadré précédent précise justement que les ensembles n'ont aucun élément commun. Mais le raccourci peut faire retenir un automatisme faux si les cas se recouvrent (un entier pair ou multiple de 3, par exemple). Reprendre la bonne formulation de `#Tle-03-point`, Q1 : « “Ou”, avec des cas séparés : on ajoute. » Préciser également que le nombre de possibilités à chaque étape doit être constant pour appliquer directement un produit de nombres de choix ; sinon décomposer les cas. `#Tle-03-essentiel`, ex. 1 : « On choisit un roman ou une bande dessinée, pas les deux : on additionne. » Préférer « les deux catégories de livres sont disjointes » (la réponse 19 correspond à cette hypothèse).

**TLE03-03 — Triangle de Pascal : préciser le traitement des bords.** `cours.pdf`, p. 2 : « Dans le triangle, chaque nombre est la somme des deux nombres situés au-dessus de lui : celui de la même colonne et celui de la colonne précédente. » Le domaine 1≤k≤n−1 figure dans l'encadré, mais les cases aux bords n'ont pas deux cases au-dessus dans le tableau. Reprendre la rédaction du corrigé fiche 2 ex. 1 : « Les extrémités de chaque ligne valent 1 ; chaque autre nombre est la somme des deux nombres voisins de la ligne précédente. » Le triangle lui-même est correct.

**TLE03-04 — Activité : rendre explicite l'impossibilité du cumul des rôles.** `activite.pdf`, p. 1, « L'équipe », Q1 : « On choisit une présidente ou un président, puis une ou un secrétaire, puis une trésorière ou un trésorier. » ; `activite-corrige.pdf`, p. 1 : « Une même personne ne peut pas avoir deux rôles. » Ajouter ce dernier critère dans l'énoncé : sans lui, 4³ et 4×3×2 correspondent à des interprétations différentes. L'objectif de l'activité est justement de comparer arrangements et choix sans ordre.

**TLE03-05 — Renvoi : k-uplets et parties.** `autoeval.pdf`, p. 1, Q2, et `#Tle-03-essentiel`, exemple 2 : « Fiche 1, ex. 2 et 8 ». L'exercice 8 demande le nombre de parties d'un ensemble d'ingrédients et le corrigé utilise directement les combinaisons (pas des k-uplets ordonnés avec répétition). Garder « Fiche 1, ex. 2 » pour les k-uplets ; ajouter l'ex. 8 au renvoi de la compétence « nombre de parties ». Le lien conceptuel via les n-uplets binaires est juste mais non explicité dans l'exercice 8.

### Contrôle des réponses

- Activité : 4³=64,4×3×2=24 ; 24 répartitions distinctes, 4 équipes, 6 permutations par équipe, 24/6=4 ; 16 groupes=1+4+6+4+1.
- Cours : arrangements n!/(n−k)!, permutations n!, combinaisons n!/[k!(n−k)!], 336,120,120 ; triangle lignes 0 à 5 correct, relation de Pascal et preuve factorielle exactes, somme de chaque ligne 2ⁿ. Les algorithmes paires, permutations par insertion et mélange de Fisher-Yates sont corrects sous les préconditions précisées.
- Fiche 1 : ex. 1 24/20 ; ex. 2 10000/5040/1000 ; ex. 3 120/56/n+1/21 ; ex. 4 336/56/40320 ; ex. 5 120/20 ; ex. 6 201376, 6×3276=19656, 201376−98280=103096 ; ex. 7 35 ; ex. 8 64/15/22 ; ex. 9 n(n−1)/2, Δ=529, n=12.
- Fiche 2 : ex. 1 1,6,15,20,15,6,1 ; ex. 2 1,12,36,190 ; ex. 3 126,252,462 ; ex. 4 Δ=361, n=10 ; ex. 5 deux dénombrements identiques, identité k C(n,k)=n C(n−1,k−1) ; ex. 6 L[k−1]+L[k], [1,4,6,4,1] ; ex. 7 6, 1+4x+6x²+4x³+x⁴, somme 16 ; ex. 8 appariement par ajout/retrait, 2^(n−1) ; ex. 9 C(2n,n)=ΣC(n,k)², 20=20 pour n=3 ; ex. 10 six paires, 45,120 ; ex. 11 trois boucles d'indices i<j<k, 20 triplets pour six éléments.
- Applications : 676000 ; 256 ; 120 ; 720 ; 120 ; 70.
- Autoévaluation et Je fais le point : 24 ; 243 ; 720 ; 105 ; 30 ; 84 ; 128 ; C(n,n−k)=C(n,k) ; 6 dont [1,2,3] et [1,3,2].
- L'essentiel : 19 ; 10000 ; 336 ; 120 ; 1225 ; 126 ; 32 ; C(n,1)=n ; dix paires dont [1,5],[2,5],[3,5],[4,5].
- Visuel : indices des coefficients binomiaux et alignements du triangle de Pascal corrects ; le quadrillage fiche 1 ex. 7 comporte bien 4 pas horizontaux et 3 verticaux de A à B.

## Terminale spécialité — chapitre 4 : Limites de fonctions

### Erreurs certaines

**TLE04-01 — Confondre limites unilatérales et limite bilatérale.** `corriges.pdf`, p. 1, fiche 1 ex. 1b : « La limite de f en −1 est infinie. » Juste au-dessus, les résultats corrects sont lim(x→−1⁻)f(x)=+∞ et lim(x→−1⁺)f(x)=−∞. La limite bilatérale en −1 n'existe donc pas. Écrire « Les limites à gauche et à droite en −1 sont infinies et de signes opposés. La limite bilatérale en −1 n'existe pas. Au moins une des limites unilatérales étant infinie, la droite d'équation x=−1 est asymptote verticale à la courbe. » Aligner aussi la définition p. 1 du cours, « Si la limite en a est +∞ ou −∞, la droite d'équation x=a est asymptote verticale à la courbe », le résumé p. 2, le rappel de `#Tle-04-point`, Q1, et l'encadré de l'activité corrigée, avec l'exemple 1 de `#Tle-04-essentiel` qui donne déjà la formulation exacte : « Au moins une des limites de f(x), quand x tend vers 2 par la gauche ou par la droite, est infinie (+∞ ou −∞). » La figure et les limites unilatérales sont correctes.

### Suggestions

**TLE04-02 — Définir la limite finie en un réel, pas seulement la limite infinie.** `cours.pdf`, p. 1, section 2 « Limites en un réel » : « a est un réel. lim(x→a) f(x)=+∞ : pour tout réel A, f(x) dépasse A dès que x est assez proche de a. » La section suivante et la fiche 1 ex. 6 font intervenir des limites finies en des points où f n'est pas définie. Ajouter une phrase, par analogie avec la définition à l'infini : « Pour ℓ réel, f(x) tend vers ℓ lorsque x tend vers a si tout intervalle ouvert contenant ℓ contient toutes les valeurs f(x) lorsque x est suffisamment proche de a (dans le domaine de définition). » Insister sur le fait qu'il n'est pas nécessaire que f(a) soit définie. Ceci prépare l'exercice 6.

**TLE04-03 — Préciser le sens des croissances comparées.** `cours.pdf`, p. 2 : « À l'infini, l'exponentielle l'emporte sur les puissances de x. » ; `#Tle-04-point`, Q6 : « À l'infini, eˣ l'emporte sur toutes les puissances de x. » Les deux formules du cours sont correctes, mais le mot « l'emporte » est ambigu en −∞ (eˣ tend vers zéro). Préférer « En +∞, eˣ croît plus vite que toute puissance xⁿ ; en −∞, eˣ tend vers 0 assez vite pour que xⁿeˣ tende vers 0. » Dans le rappel Q6, seule la première partie est nécessaire.

**TLE04-04 — Interpréter une limite nulle sans l'assimiler à une annulation.** `corriges.pdf`, p. 6, fiche 2 ex. 7 : « À long terme, le médicament disparaît du sang. » ; `#Tle-04-essentiel`, exemple 7 : « Le médicament disparaît peu à peu de l'organisme. » Dans ces modèles, C(t) est strictement positive pour tout t>0 et tend vers 0 ; la limite ne donne pas une date où C(t)=0, ni une description biomédicale de l'organisme. Préférer « Dans ce modèle, la concentration dans le sang se rapproche de 0 mg/L à long terme. » Le résultat de limite est correct.

### Contrôle des réponses

- Activité : 1,1/1,01/1,001 ; 0,9 et 0,99 en valeurs négatives de x ; 11,101,1001 à droite et −9,−99,−999 à gauche de 2 ; y=1 et x=2 asymptotes. Graphique conforme.
- Cours : limites de référence exactes, √x non défini en −∞ ; quotient→2, e^(−x²)→0 ; comparaison eˣ≥1+x, eˣ≥x²/2 pour x≥0 ; renvois aux exercices de première vérifiés ; eˣ/x→+∞, eˣ−x→+∞.
- Fiche 1 : ex. 1 limites 2/2/+∞/−∞, y=2, x=−1 ; ex. 2 −∞,3,5,0 ; ex. 3 −∞,3,−∞,0 ; ex. 4 +∞,−∞,−∞ ; ex. 5 limites 2/2/+∞/−∞ et asymptotes, f′=3/(x+1)²>0 sur chacun des deux intervalles, tableau juste ; ex. 6 4 et 1 ; ex. 7 1/(√(x²+1)+x)→0 ; ex. 8 +∞, différence 3/(x+1)→0, asymptote y=x+2, courbe au-dessus.
- Fiche 2 : ex. 1 0,1,+∞,1 ; ex. 2 0,+∞ ; ex. 3 +∞,0,+∞,0 ; ex. 4 −∞ et 0, f′=−xe^(−x), maximum 1 à 0 ; ex. 5 0,1, asymptotes y=0 et y=1 ; ex. 6 limite 50 m/s=180 km/h, v(23)=49,497408…, v(24)=49,588513…, premier entier 24 ; ex. 7 C(t)=10X/e^X (X=0,5t)→0 ; ex. 8 +∞, e¹⁰≈22026<10¹⁰, e³⁵/35¹⁰≈0,574945 et e³⁶/36¹⁰≈1,179170, programme affiche 36 ; ex. 9 eˣ/xⁿ=(1/nⁿ)(e^(x/n)/(x/n))ⁿ→+∞.
- Applications : 5, y=5 ; +∞/−∞ et x=4 ; −∞ ; 0 ; 0 ; +∞.
- Autoévaluation et Je fais le point : y=−3 en +∞ ; 2 ; −∞ ; 0 ; 1 ; 0 ; 200 °C.
- L'essentiel : l'une au moins des limites unilatérales infinie ; 1/2 ; −∞ ; 3 ; +∞ ; +∞ ; 0 mg/L. Renvois cohérents.
- Visuel : courbes et asymptotes horizontales/verticales correctement positionnées, deux branches avec signes de divergence opposés, tableaux de signes et de variations conformes aux calculs.

## Terminale spécialité — chapitre 5 : Vecteurs, droites et plans de l'espace

### Erreurs certaines

Aucune erreur certaine de résultat ou de figure constatée.

### Suggestions

**TLE05-01 — Coplanarité : écrire la conclusion avec les deux conditions.** `#Tle-05-essentiel`, exemple 6 : après la contradiction 10≠7, le corrigé indique « u et v ne sont pas colinéaires, donc les vecteurs ne sont pas coplanaires. » La non-colinéarité de u et v seule ne permet pas de tirer cette conclusion : deux vecteurs non colinéaires définissent précisément un plan. Le calcul précédent montre en plus qu'il est impossible d'exprimer w comme combinaison linéaire de u et v. Préférer « u et v ne sont pas colinéaires et il n'existe aucun couple (a;b) tel que w=au+bv ; les trois vecteurs ne sont donc pas coplanaires. » La réponse finale est correcte ; la formulation du cours p. 1 est exacte.

**TLE05-02 — Préciser le cadre de la question de parallélisme.** `autoeval.pdf`, p. 1, Q3 et `#Tle-05-point`, Q3 : « IJ = 2AB − AC. Que peut-on dire de la droite (IJ) et du plan (ABC) ? » (flèches de vecteurs présentes). Q2 précise explicitement qu'il s'agit du cube de la question 1 ; cette question n'indique pas si ce cadre continue. Écrire « Dans le cube de la question 1, les points I et J vérifient… », ce qui assure que AB et AC ne sont pas colinéaires et que IJ est non nul. Sinon, énoncer A,B,C non alignés. La conclusion est juste et « parallèle » englobe bien le cas de la droite incluse, conformément au choix déjà arbitré sur le parallélisme dans SUIVI.md.

**TLE05-03 — Justifier la nécessité des trois produits en croix.** `corriges.pdf`, p. 8, fiche 2 ex. 8b : « Les vecteurs ont trois coordonnées. Il y a trois façons de choisir deux coordonnées parmi trois, et chaque paire donne un produit en croix à tester. » Pour comprendre pourquoi il ne suffit pas d'effectuer deux tests, ajouter un exemple avec les zéros : u=(0;1;0) et v=(0;0;1) vérifient les deux égalités impliquant la première coordonnée, mais pas celle entre les deux autres coordonnées. L'algorithme actuel traite correctement ce cas. Cela évite de faire naître une méthode de quotients qui échoue sur les coordonnées nulles.

### Contrôle des réponses

- Activité : G quel que soit l'ordre des trois déplacements ; AC=AB+AD, AF=AB+AE, AH=AD+AE, BH=−AB+AD+AE (vecteurs) ; A,B,C,D accessibles dans (ABC) ; (AB)//(DC), (AB) et (BC) sécantes ; (AB),(CG) non coplanaires.
- Cours : AG=AB+AD+AE ; EG=AB+AD, donc coplanaires ; AB,AD,AE non coplanaires ; exemple 4 w=2u−3v (2,−4,−3). Les définitions et propriétés de coplanarité et coordonnées sont correctes.
- Fiche 1 : ex. 1 DC=EF=HG=AB, sommes AF,AC,AH,AG ; ex. 2 parallèles/non coplanaires/sécantes au centre de EFGH/parallèles/plans sécants selon (BF) ; ex. 3 AI=AB+AD/2, AJ=AE+AD/2, IJ=AE−AB=BE ; ex. 4 oui/non/oui ; ex. 5 IJ=BC/2 donc parallèle au plan (BCD) ; ex. 6 BD=FH, BE=CH, plans parallèles ; ex. 7 BM=−2AB/3+AD/3+AE/3=(BD+BE)/3, M∈(BDE) ; ex. 8 AK=(AB+AC+AD)/3, AG=(AB+AC+AD)/4=3AK/4, G aux trois quarts de [AK].
- Fiche 2 : ex. 1 A(0;0;0), B(1;0;0), C(1;1;0), G(1;1;1), H(0;1;1), I(1;1/2;1), BH=(−1;1;1) ; ex. 2 AB=(2;−2;5), milieu (2;1;1,5), D(−3;7;−3) ; ex. 3 v=−2u, w non colinéaire ; ex. 4 AC=3AB, AD=(−1;−3;2) non colinéaire ; ex. 5 w=2u−v, t hors du plan vectoriel (a=b=1 force seconde coordonnée 3≠0), base ; ex. 6 AD=2AB+AC ; ex. 7 positions (2;4;3)/(3;5;4) puis (3;5;4)/(2;7;5), intersection M(3;5;4) atteinte aux temps 3 et 2, pas de collision ; ex. 8 trois produits en croix corrects ; ex. 9 M(t;t;1−t), système a=b=1−t, t=a+b, t=2/3 et M(2/3;2/3;1/3).
- Applications : DF=AB−AD+AE ; parallèles/non coplanaires ; BG=AD+AE ; AB=(2;6;−4), milieu (3;2;1) ; v=−2u ; w=(3;2;7) non coplanaire (a=3,b=2 force 8≠7).
- Autoévaluation et Je fais le point : BH=−AB+AD+AE ; non coplanaires ; (IJ) parallèle (ABC) ; AB=(3;−2;4) ; non (12≠10) ; w=4u−v ; AM=3u.
- L'essentiel : EC=AB+AD−AE ; strictement parallèle ; (IJ)//(KL) ; I(2;1;2) ; v=−1,5u ; non coplanaires (10≠7) ; M hors de la droite (−1≠−2). Renvois cohérents.
- Visuel : cubes régulièrement étiquetés, tétraèdre et milieux I,J du corrigé correctement positionnés ; triangle (BDG) et point M situé sur (EC) en proportion 2/3 depuis E. Les flèches de vecteurs sont présentes dans les PDF, même quand elles sont omises dans l'extraction de texte.

## Bilan du lot

3 erreurs certaines de fond (règle du produit de limites, précondition des algorithmes de dénombrement, confusion limite bilatérale/unilatérales), 12 suggestions de rigueur et pédagogie. Aucun résultat numérique final faux relevé. Les 75 pages du lot, les figures et toutes les réponses interactives ont été contrôlées ; pas de test exhaustif du rendu HTML à tous les formats d'écran. Deux renvois vers des PDF de première vérifiés en plus.

FIN DU RAPPORT
