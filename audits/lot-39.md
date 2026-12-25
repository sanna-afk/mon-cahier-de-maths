# Lot 39

Date : 25 décembre 2026  
Commit de `main` audité : `d1e8ae510f5d2d01cdb8bb2ff3a2470d99abe20e`.

## Fichiers réellement ouverts

Relecture de `audits/CONSIGNES.md`, `audits/SUIVI.md` et de `lecture/LISEZMOI.md` sur `audits-chatgpt`. Les transcriptions `lecture/TleE/ch04.md` à `ch07.md` ont également été consultées comme aide, mais l'audit repose sur les PDF originaux.

Les PDF ont été obtenus par la méthode 3 (connecteur GitHub, contenu base64 au commit exact de main, décodage, vérification de chaque empreinte du blob Git, ouverture et rendu des pages). Les 28 empreintes concordent. Les 72 pages ont été parcourues visuellement, avec extraction textuelle complémentaire. Les radicaux, barres de conjugaison et flèches de vecteurs omis dans l'extraction ont été vérifiés dans le rendu PDF.

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| TleE/ch04 | 2 | 1 | 1 | 10 | 2 | 1 | 1 | 18 |
| TleE/ch05 | 3 | 1 | 1 | 11 | 2 | 1 | 1 | 20 |
| TleE/ch06 | 3 | 1 | 1 | 9 | 2 | 1 | 1 | 18 |
| TleE/ch07 | 2 | 1 | 1 | 8 | 2 | 1 | 1 | 16 |
| Total | 10 | 4 | 4 | 38 | 8 | 4 | 4 | 72 |

Rubriques ouvertes sur le site publié par le navigateur (base https://sanna-afk.github.io/mon-cahier-de-maths/) :

| Chapitre | L'essentiel | Je fais le point |
|---|---|---|
| 4 | #TleE-04-essentiel (7 exemples) | #TleE-04-point (7 réponses/rappels ouverts) |
| 5 | #TleE-05-essentiel (7 exemples) | #TleE-05-point (7 réponses/rappels ouverts) |
| 6 | #TleE-06-essentiel (8 exemples) | #TleE-06-point (8 réponses/rappels ouverts) |
| 7 | #TleE-07-essentiel (7 exemples) | #TleE-07-point (7 réponses/rappels ouverts) |

Tous les boutons « Voir la réponse » ont été déroulés (29/29). Les rappels présents ont été lus ; aucun bouton d'indice distinct n'a été affiché. Les 29 exemples de L'essentiel et les renvois vers les exercices ont été contrôlés. Les rubriques ont été consultées en direct et non comme captures de la transcription. Aucun PDF ni figure du lot n'est resté inaccessible. Le rendu visuel des figures repose sur les PDF authentifiés au SHA ci-dessus, pas sur l'extraction texte. Les interfaces en ligne ont été parcourues par leur contenu affiché ; il ne s'agit pas d'une recette exhaustive de compatibilité des navigateurs, écrans ou technologies d'assistance.

## TleE — chapitre 4 : Module et argument

### Erreurs certaines

Aucun résultat numérique faux ni propriété substantiellement fausse relevé dans ce chapitre.

### Suggestions

- **TLEE04-01 — corriges.pdf, p. 4, fiche 1 ex. 8 a et c (Mandelbrot).** « La suite des modules n'est pas bornée : elle est strictement croissante et tend vers +∞. » puis « Les modules augmentent alors à chaque étape : c'est pourquoi le programme s'arrête dès que le module dépasse 2. » Les conclusions sont justes, mais la croissance stricte seule ne garantit pas la divergence. En a), pour c=1, à partir de z₂=2, zₙ₊₁=zₙ²+1≥2zₙ. En c), si r=|zₙ|>2 et r≥|c|, alors pour k≥0, |zₙ₊ₖ|≥r(r−1)^k par récurrence. Pour justifier le seuil dans le programme pour tout c, si |c|≤2 on a l'hypothèse dès le premier dépassement ; si |c|>2, z₁=c. Ajouter cette justification, sans changer les résultats.
- **TLEE04-02 — corriges.pdf, p. 7, fiche 2 ex. 6 a-b.** « C'est la demi-droite d'origine O, privée de O, qui passe par le point E d'affixe 1 + i. » puis « C'est la droite (OE) privée de O. » Le texte est correct. La figure unique trace une droite continue passant par O, sans matérialiser son exclusion et sans distinguer clairement la demi-droite du a) et la droite du b). Ajouter un petit cercle ouvert en O, distinguer les deux représentations par deux schémas ou une légende explicite. Le point E=(1;1) et la direction sont corrects.
- **TLEE04-03 — cours.pdf, p. 2, §4.** « z est dans 𝕌 si et seulement si 1/z = z̄. » L'équivalence correcte suppose que l'inverse est défini. Écrire « Pour z ≠ 0, z ∈ 𝕌 si et seulement si 1/z = z̄. » La définition et la preuve par zz̄=|z|² restent inchangées.
- **TLEE04-04 — Je fais le point, q. 4, petit rappel.** « Un argument est l'angle entre l'axe des réels et [OM), dans le sens direct. » La réponse −π/2 est bien correcte. Pour éviter de faire croire qu'un argument doit être positif, reprendre la définition du cours : « Une mesure en radians de l'angle orienté (u ; OM), définie modulo 2π, pour M≠O. »

### Contrôle des réponses

- Activité : A=(3;2), B=(3;−2), C=(−3;−2), OA=√13 et (3+2i)(3−2i)=13. Cercle de rayon 2 : 2, −2, 2i, −2i ; D=(2;2√3), module de 1+i=√2, argument π/4 ; pour −5, module 5 et argument π.
- Cours : exemple 1, vecteur 3−4i et AB=5 ; exemple 2, cercle de centre 2−i rayon 3 ; exemple 3, module 2 et argument 2π/3. Applications 1–6 : 3−4i et 5 ; 5√2 ; cercle centre i rayon 2 ; 2√2(cos π/4+i sin π/4) ; 3−3i√3 ; module 1 et inverse (−1−i√3)/2.
- Fiche 1 : ex. 1 : A=3+2i, B=−2+3i, C=−3−i, D=1−2i, AB=−5+i, milieu i/2, E=2−2i. Ex. 2 : 5,6,2,13,65,5/13,16. Ex. 3 : cercle O rayon 3, cercle 2 rayon 1, médiatrice y=x, disque fermé centre −2i rayon 2. Ex. 4 : AB²=AC²=20, BC²=40, triangle rectangle isocèle en A, D=5+3i (égalité vectorielle BD=AC dans le rendu). Ex. 5 : développement des produits par leurs conjugués, somme 2(|z|²+|z′|²). Ex. 6 : (x−4)²+y²=4[(x−1)²+y²] donne x²+y²=4. Ex. 7 : module du centre=5, bornes 3 et 7, atteintes en (9+12i)/5 et (21+28i)/5. Ex. 8 : c=1 : 0,1,2,5,26, rang 3 ; c=i : 0,i,−1+i,−i,−1+i puis cycle, rang 50 ; inégalité |zₙ₊₁|≥|zₙ|(|zₙ|−1)>|zₙ|.
- Fiche 2 : ex. 1 : 0,π,π/2,−π/2,π/4,3π/4. Ex. 2 : couples module/argument (2;π/6), (√2;−π/4), (6;−2π/3), (4;−π/2). Ex. 3 : 1+i√3, −1+i, −3i, −2√3+2i. Ex. 4 : (2;6π/5), (3;−π/7), (2;π/3). Ex. 5 : premier et troisième dans 𝕌, deuxième de module √2/2 ; fermeture par multiplication/inversion ; (z+1)²/z=2+2Re(z)∈[0;4]. Ex. 6 : demi-droite et droite d'angle π/4 hors O, deux points 1±i√3. Ex. 7 : 2,1+i√3,−1+i√3,−2,−1−i√3,1−i√3 ; côté 2, somme 0, aire 6√3. Ex. 8 : s=1+√2/2+i√2/2, arg=π/8, |s|²=2+√2, cos=√(2+√2)/2, sin=√(2−√2)/2.
- Autoévaluation et Je fais le point, q. 1–7 : 3+3i ; 10 ; cercle de centre 3i et rayon 1 ; −π/2 ; 2(cos π/3+i sin π/3) ; 2√3+2i ; oui, module 1. Concordance PDF/site.
- L'essentiel, ex. 1–7 : 1−3i ; √29 ; médiatrice de [AB] ; π ; 2√2(cos(−π/4)+i sin(−π/4)) ; −3+3√3i ; non, √5/3 ≠1. Renvois cohérents.
- Figures : activité et corrigé, positions de A,B,C, distance/angle du radar, axes unitaires et sens positif cohérents ; cours pp. 1–2, symétries de z et projections r cos θ, r sin θ ; fiche 1 et corrigés, positions des quatre affixes, cercle de centre (3;4), extrémités N et F alignées sur OA ; fiche 2 corrigée, positions axiales, hexagone régulier, deux intersections du cercle et de x=1, losange de diagonale bissectrice. Voir TLEE04-02 pour la représentation des ensembles d'arguments.

## TleE — chapitre 5 : Matrices

### Erreurs certaines

Aucun résultat faux relevé.

### Suggestions

- **TLEE05-01 — cours.pdf, p. 1, encadré Attention.** « En général, AB ≠ BA. En revanche, on a toujours : A(BC) = (AB)C […] ». Les identités sont valables quand les tailles des matrices rendent les opérations définies. Ajouter « lorsque les produits et les sommes existent » ; par exemple AB peut exister sans BA. Le cours explique déjà correctement la condition de taille.
- **TLEE05-02 — cours.pdf, p. 2, Suites de matrices colonnes et Je retiens.** « on cherche une matrice colonne U telle que U = AU + C. Alors […] » La méthode est correcte si le point fixe existe. Préciser cette condition dans le résumé : si I−A est inversible, U=(I−A)⁻¹C existe et est unique ; sinon la recherche peut échouer ou donner plusieurs solutions. Exemple A=I, C≠0 : aucun U. Les exemples et exercices proposés ont bien un point fixe.
- **TLEE05-03 — Je fais le point, q. 3, petit rappel.** « On échange a et d, on change les signes de b et c, puis on divise par ad − bc. » Préciser avant la division « si ad−bc≠0 » ; le corrigé de la question vérifie déjà cette condition.

### Contrôle des réponses

Notation ci-dessous : [a,b;c,d] désigne la matrice carrée à deux lignes, (x;y) une colonne.
- Activité : produit [3,5,2;4,1,6] × [2,3;1,1;4,2] = [19,18;33,25]. B est moins cher pour les deux classes ; produit 2×2, incompatible si deuxième tableau à 2 lignes.
- Cours : AB=[4,6;−2,11], BA=[12,−4;5,3]. Inverse du système [2,3;1,2] : [2,−3;−1,2], solution (2;1). Relation affine : A=[0,5  0,2;0,1  0,4], C=(40;20), U=(100;50). Applications 1–6 : [−6,−9;12,15] ; [3,−2;−7,5] ; (−1;3) ; diag(81,1) ; A=[2,3;1,−1], C=(1;4) ; (6;10).
- Fiche 1 : ex. 1 : 2×3, a₁₂=−1, a₂₃=5, AB de taille 2×2, BA 3×3, AC impossible, CA 2×3. Ex. 2 : A+B=[2,5;4,1], 2A−3B=[4,−10;−17,12], AB=[5,6;15,−10], BA=[−4,12;12,−1]. Ex. 3 : (4;21), [2], [9,−1;−4,3;3,7]. Ex. 4 : det A=1, inverse [2,−5;−1,3], det B=0 ; det C=2, C⁻¹=[3,−1;−4,2]/2. Ex. 5 : (7;−4), (3;−2), puis (x;3−2x). Ex. 6 : A²=[7,6;9,10], A²−3A=4I, A⁻¹=(A−3I)/4. Ex. 7 : MA=AM=6I, y=x²−2x+3 vérifie les trois points. Ex. 8 : M(i)²=−I, multiplication compatible, det M(z)=a²+b², inversible ssi z≠0 et M(z)⁻¹=M(1/z).
- Fiche 2 : ex. 1 : A²=[1,2;0,1], A³=[1,3;0,1], Aⁿ=[1,n;0,1] ; D⁵=diag(32,−1), N²=0. Ex. 2 : Aⁿ=[2ⁿ,n2ⁿ⁻¹;0,2ⁿ] (produit au rang n+1). Ex. 3 : P⁻¹=[1,−1;−1,2], PDP⁻¹=[4,−2;1,1] ; Aⁿ=[2·3ⁿ−2ⁿ,−2·3ⁿ+2·2ⁿ;3ⁿ−2ⁿ,−3ⁿ+2·2ⁿ]. Ex. 4 : A=[3,−1;1,1], U₁=(3;1), U₂=(8;4), A²=[8,−4;4,0]. Ex. 5 : A=[0,7 0,2;0,1 0,6], C=(40;20), U₁=(120;60), point fixe (200;100), V₀=(−100;−50), AV₀=0,8V₀, Uₙ=(200−100·0,8ⁿ;100−50·0,8ⁿ), limite (200;100). Ex. 6 : Aⁿ=[Fₙ₊₁,Fₙ;Fₙ,Fₙ₋₁], programme 55, F₂₀=55(89+34)=6765. Ex. 7 : (0;1), (−1;0), (−1;3) ; rotation π/2 ; R²=−I, R⁴=I, R²⁰²⁷=−R ; S symétrie par rapport à l'axe horizontal, RS=[0,1;1,0] et SR=[0,−1;−1,0]. Ex. 8 : MATH→KMOH, FPPA→NOEL ; AA et NA donnent tous deux AA avec la nouvelle matrice car (13;0) est envoyé sur (26;52)≡(0;0).
- Autoévaluation et Je fais le point, q. 1–7 : produit 2×4 ; [7,7;15,−3] ; [4,−3;−5,4] ; (4;−5) ; diag(−8,1) ; (9;9) ; (2;8). Concordance.
- L'essentiel : AB impossible, somme 3×2 ; [0,−9;12,3] ; [1,−0,5;−2,1,5] ; (1;3) ; diag(625,1) ; U₁=(6;2), U₂=(12;8) ; U=(10;−4). Renvois cohérents.
- Figures/tableaux : tableaux de quantités, prix et produits alignés ; matrices et colonnes lisibles dans les PDF ; figure du corrigé fiche 2 ex. 7 p. 8 : M=(3;1), M′=(−1;3), orientation directe et angle droit cohérents. Aucun défaut de figure constaté.

## TleE — chapitre 6 : Nombres premiers

### Erreurs certaines

Aucun résultat de divisibilité, de factorisation ou de congruence faux relevé.

### Suggestions

- **TLEE06-01 — cours.pdf, p. 2, démonstration du petit théorème de Fermat.** « Démonstration (a entier naturel) » après le théorème « p est un nombre premier et a est un entier. » La preuve par récurrence couvre les naturels, pas directement les entiers négatifs. Pour achever la démonstration du théorème formulé, choisir le reste r∈{0,…,p−1} de a modulo p : aᵖ≡rᵖ≡r≡a ; le second énoncé suit par Gauss quand p ne divise pas a.
- **TLEE06-02 — cours.pdf, p. 2, crible d'Ératosthène ; corriges.pdf, p. 8, fiche 2 ex. 10 b.** Les programmes commencent tous deux par « premier = [True] * (N + 1) », puis « premier[0] = False » et « premier[1] = False ». Pour N=0, le dernier accès déclenche IndexError. Spécifier le domaine naturel N≥2, cohérent avec l'activité, ou ajouter `if N < 2: return []`. Les sorties demandées (30 et 50) sont correctes.
- **TLEE06-03 — corriges.pdf, p. 8, fiche 2 ex. 10 a.** « Un multiple de p plus petit que p² s'écrit kp, avec k < p. Si k ≥ 2, alors k a un diviseur premier plus petit que p. » Compléter explicitement : le cas k=1 est p lui-même, que l'on ne raye pas ; seuls les multiples stricts inférieurs à p² ont déjà été rayés. Le code commence bien en p².
- **TLEE06-04 — corriges.pdf, p. 7, fiche 2 ex. 8 e.** « Avec des nombres premiers de plusieurs centaines de chiffres, personne ne sait retrouver les deux facteurs en un temps raisonnable : le message reste secret, même si le produit est public. » La difficulté de factorisation dépend de la taille et de la génération des facteurs, et la confidentialité ne découle pas seule de cette difficulté (le RSA brut de l'exercice est pédagogique). Proposer « Pour des paramètres RSA modernes correctement choisis, la factorisation du produit est considérée comme très difficile avec les moyens classiques connus ; en pratique, le chiffrement utilise aussi des protections appropriées. » Ne pas changer les calculs.
- **TLEE06-05 — Je fais le point, q. 6, petit rappel.** « On divise l'exposant par p − 1. » Ajouter « si p est premier et ne divise pas la base », conditions indispensables pour remplacer un facteur a^(p−1) par 1 modulo p. L'exemple 3^50 modulo 5 les respecte.

### Contrôle des réponses

- Activité : 60=2²·3·5, 84=2²·3·7, PGCD=12 ; produits des premiers +1 : 7,31,211 (premiers), restes 1 aux divisions par 2,3,5,7 de 211 ; 30031=59·509 est composé et possède des diviseurs premiers hors liste.
- Cours : √137≈11,7, restes modulo 2,3,5,7,11 : 1,2,2,4,5 ; 360=2³·3²·5, 756=2²·3³·7, PGCD=36 ; 24 diviseurs de 360 ; 3¹⁰⁰≡3⁴≡4 [7] ; crible 30 : 2,3,5,7,11,13,17,19,23,29. Applications 1–6 : 143=11·13 ; 126=2·3²·7 ; PGCD(126;360)=18 ; 12 diviseurs ; 4¹⁶ mod 17=1 ; 2⁵⁰ mod 7=4.
- Fiche 1 : ex. 1 : 91=7·13, 97 premier, 221=13·17, 2027 premier (restes jusqu'à 43 : 1,2,2,4,3,12,4,13,3,26,12,29,18,6 dans l'ordre des premiers). Ex. 2 : 84=2²·3·7, 450=2·3²·5², 1001=7·11·13, 2048=2¹¹. Ex. 3 : PGCD(84;450)=6, 504=2³·3²·7, 540=2²·3³·5, PGCD 36, 504/540=14/15. Ex. 4 : 18, 12 ; liste de 84 : 1,2,3,4,6,7,12,14,21,28,42,84 ; minimal 12=2²·3 (6 diviseurs). Ex. 5 : exposants pairs pour carré ; k=21 (84·21=42²) ; k=60 (450·60=30³). Ex. 6 : facteurs(60)=[2,2,3,5], premier n teste n−1 valeurs de d ; arrêt possible à d²>n. Ex. 7 : p±1 pairs consécutifs (en multiples de 2), 8 divise leur produit, et 3 le divise car p≠3, donc 24 divise p²−1 ; pour p=7, 48. Ex. 8 : k divise n!+k pour 2≤k≤n ; 11!+2 à 11!+11, aussi 114–123 tous composés ; produits de facteurs ≡1 [4] restent ≡1 ; 4P−1≡3 [4] implique un facteur premier ≡3 [4] ne divisant pas P.
- Fiche 2 : ex. 1 : restes 1,1,0,0. Ex. 2 : 2¹⁰⁰ mod 13=3 ; 3²⁰²⁷ mod 11=9 ; 10⁵⁰ mod 7=2. Ex. 3 : n⁵−n=n(n−1)(n+1)(n²+1), divisibilité 5 par Fermat et 6 par trois entiers consécutifs, donc 30, même unité. Ex. 4 : inverse a^(p−2) ; 5²,5⁴,5⁸,5¹⁵ mod 17 donnent 8,13,16,7 ; 5x≡3 [17] donne x≡4. Ex. 5 : 341=11·31, 2¹⁰≡1 [11], 2⁵≡1 [31], donc 2³⁴⁰≡1 [341] sans primalité. Ex. 6 : 641=5·2⁷+1=5⁴+2⁴ ; 5⁴2²⁸≡1, 5⁴≡−2⁴, donc 2³²≡−1 [641] ; 2³²+1=641·6700417. Ex. 7 : test(5)=True, test(15)=False, un diviseur d de n avec 1<d<n viole d^(n−1)≡1 [n], d'où équivalence pour le test de toutes les bases. Ex. 8 : codage 2→8,7→13 ; 3·27=81=1+2·40 ; M⁸¹≡M modulo 5 et 11 y compris quand M est divisible par l'un ou l'autre ; C²⁷≡M [55], 13²⁷ mod 55=7. Ex. 9 : rayer les multiples stricts de 2,3,5,7 ; 15 premiers ≤50 (2,3,5,7,11,13,17,19,23,29,31,37,41,43,47). Ex. 10 : crible optimisé p²≤N et départ p² correct dans le domaine prévu.
- Autoévaluation et Je fais le point : 119=7·17 ; 180=2²·3²·5 ; PGCD(48;180)=12 ; 18 diviseurs ; 3¹⁸ mod 19=1 ; 3⁵⁰ mod 5=4 ; 10⁴ mod 5=0 (non) ; 2,3,5,7 pour crible jusqu'à 120. Concordance.
- L'essentiel : 157 premier (√157≈12,53) ; 252=2²·3²·7 ; PGCD(252;120)=12 ; 12 diviseurs de 200 ; 6¹² mod 13=1 ; 2⁶³ mod 11=8 ; 2⁸ mod 9=4 ; pour 200, rayer les multiples stricts de 2,3,5,7,11,13. Renvois cohérents.
- Contrôle visuel : aucun dessin géométrique à interpréter ; tableaux des restes de 2027 et des étapes de facteurs(60), formules du binôme et blocs de code Python visibles. Les restes ont été recalculés séparément ; aucune colonne décalée.

## TleE — chapitre 7 : Équations polynomiales

### Erreurs certaines

Aucun résultat faux relevé.

### Suggestions

- **TLEE07-01 — cours.pdf, p. 1, Théorèmes (différence de puissances).** « Pour tout entier n ≥ 1, zⁿ − aⁿ = (z − a)(zⁿ⁻¹ + azⁿ⁻² + … + aⁿ⁻²z + aⁿ⁻¹). » Formule correcte lue avec la convention usuelle de somme de n termes ; pour n=1, l'écriture développée avec les termes extrêmes peut tromper (exposants négatifs apparents). Préciser « le facteur de droite contient n termes et vaut 1 si n=1 » ou le noter Σ(k=0 à n−1) a^k z^(n−1−k).
- **TLEE07-02 — fiche1.pdf p. 1, ex. 7, programme solutions(a,b,c).** Le code se termine par « return ((-b - s)/(2*a), (-b + s)/(2*a)) ». Ajouter explicitement au contrat de la fonction « a,b,c réels et a≠0 » comme dans le cours : a=0 donnerait une division par zéro, et d complexe serait incompatible avec le test d≥0. Le programme et son exemple sont corrects pour le second degré réel.
- **TLEE07-03 — corriges.pdf p. 3, fiche 1 ex. 7 c.** « On peut ajouter, juste après le calcul de d, les deux lignes suivantes. » puis `if d == 0: return -b/(2*a)`. Le correctif renvoie bien une seule solution ; il change toutefois le type de retour (nombre au lieu du couple habituel). Pour un code qui doit fournir une collection de solutions, proposer `return (-b/(2*a),)` ou une liste de taille 1 et une liste de taille 2 dans l'autre cas. Il s'agit d'une suggestion de programmation, non d'une erreur de mathématiques.

### Contrôle des réponses

- Activité : Δ=−16, (z−1)²+4=(z−1−2i)(z−1+2i), solutions 1±2i. (z−2)(z²+2z+4)=z³−8 ; racine réelle 2, racines non réelles −1±i√3. z³−27=(z−3)(z²+3z+9) ; au plus 3 racines distinctes.
- Cours : formule de discriminant et factorisation recalculées ; exemple 1 : 3±2i ; exemple 2 : 2,1±i. Applications 1–6 : −1±2i ; (z−3+i)(z−3−i) ; 2±i ; (z−3)(z²+3z+9) ; P(1)=0, racines 1,±i ; non, degré 3 implique au plus 3 racines distinctes.
- Fiche 1 : ex. 1 : ±3i ; 2±3i ; (−1±i√3)/2 ; 3/2±i/2. Ex. 2 : (z−5i)(z+5i) ; (z−1+3i)(z−1−3i) ; 4(z+1/2+i)(z+1/2−i). Ex. 3 : Δ=4(1−m) ; deux réelles distinctes si m<1, −1 double si m=1, −1±i√(m−1) si m>1. Ex. 4 : somme −b/a, produit c/a, équation z²−6z+13=0, nombres 1±i√3. Ex. 5 : ±1,±2i ; (1±i√3)/2 (z≠0) ; ±2,±2i. Ex. 6 : √3±i, OA=OB=AB=2, triangle équilatéral ; pour z²−2z+c, c>1 nécessaire et AB²=4(c−1), OA²+OB²=2c, d'où c=2. Ex. 7 : s²=d ; solutions(1,−4,13)=(2−3j,2+3j) ; cas d=0 donne −b/(2a). Ex. 8 : Δ=−2i=(1−i)², solutions 1+i,2 ; formule via δ²=Δ ; les racines carrées de 3+4i sont ±(2+i), dernière équation solutions (−3−i)/2,(1+i)/2.
- Fiche 2 : ex. 1 : z³−8=(z−2)(z²+2z+4) racines 2,−1±i√3 ; z³+1=(z+1)(z²−z+1) ; z⁴−81=(z−3)(z³+3z²+9z+27). Ex. 2 : P(1)=0, P=(z−1)(z²−2z+2), racines 1,1±i. Ex. 3 : P(−2)=0, P=(z+2)(z²−4z+13)=(z+2)(z−2+3i)(z−2−3i). Ex. 4 : propriété des racines conjuguées pour coefficients réels, P(2i)=0, P=(z²+4)(z²−2z+5), racines ±2i,1±2i. Ex. 5 : polynôme nul, unicité par différence, interpolation P=z²+z+1. Ex. 6 : P(z)−P(a)=(z−a)(2z²+2az+2a²−1), Q(a)=6a²−1=P′(a) pour a réel. Ex. 7 : Horner [1,−3,4,−2] en 1 donne 1,−2,2,0 ; [1,−2,5,26] en −2 donne 1,−4,13,0, coefficients des quotients. Ex. 8 : 1+ω+ω²+ω³+ω⁴=0, X=ω+1/ω, X²+X−1=0 ; signe positif de cos(2π/5), cos(2π/5)=(√5−1)/4≈0,309.
- Autoévaluation et Je fais le point, q. 1–7 : 1±4i ; (z−7i)(z+7i) ; z²−2z+5=0 ; ±1,±i ; (z−5)(z²+5z+25) ; P(1)=0, (z−1)(z²+z+2) ; P nul. Concordance.
- L'essentiel : −3±2i ; (2z−5i)(2z+5i) ; z²−6z+10=0 ; ±1,±2i ; (z−2)(z+2)(z²+4) ; (z−1)(z²+1) ; non, trois racines distinctes impossibles au degré 2. Tous renvois appropriés.
- Figure : corrigés p. 3, fiche 1 ex. 6, OAB symétrique par rapport à l'axe des réels ; A=(√3;1), B=(√3;−1), OA=OB=AB=2 sur repère à unités égales. Les autres pages comportent surtout formules, tableaux de Horner et code ; pas de figure géométrique manquante.

## Bilan

4 chapitres, 28 PDF, 72 pages rendues, 29 exemples de L'essentiel, 29 réponses/rappels de Je fais le point. Aucun résultat faux certain relevé ; 15 suggestions de précision, de justification ou de présentation, numérotées par chapitre. Les réponses et renvois concordent entre les PDF et les rubriques du site. Les figures PDF ont été vues. Aucun fichier du cours ni de suivi modifié.

FIN DU RAPPORT
