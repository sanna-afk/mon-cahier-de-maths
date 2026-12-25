# Lot 40

Date : 25 décembre 2026  
Commit de `main` audité : `d1e8ae510f5d2d01cdb8bb2ff3a2470d99abe20e`.

## Fichiers réellement ouverts

`audits/CONSIGNES.md` et `audits/SUIVI.md` relus sur audits-chatgpt avant ce lot, ainsi que `lecture/LISEZMOI.md`. Transcriptions des trois chapitres récupérées en complément. PDF originaux ouverts par la méthode 3 (connecteur GitHub au SHA de main ci-dessus, décodage base64, empreintes des blobs Git recalculées et concordantes). Rendu des 50 pages, inspection des figures et recoupement par extraction de texte. Les symboles mathématiques (racines, vecteurs, conjugaisons) ont été contrôlés dans les PDF plutôt que dans les transcriptions dégradées.

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| TleE/ch08 | 2 | 1 | 1 | 9 | 2 | 1 | 2 | 18 |
| TleE/ch09 | 2 | 1 | 1 | 9 | 2 | 1 | 1 | 17 |
| TleE/ch10 | 2 | 1 | 1 | 7 | 2 | 1 | 1 | 15 |
| Total | 6 | 3 | 3 | 25 | 6 | 3 | 4 | 50 |

Site publié https://sanna-afk.github.io/mon-cahier-de-maths/ : pages #TleE-08-essentiel, #TleE-08-point, #TleE-09-essentiel, #TleE-09-point, #TleE-10-essentiel, #TleE-10-point ouvertes en direct dans le navigateur. Sept exemples par fiche L'essentiel, sept réponses et sept rappels par rubrique Je fais le point ; tous les boutons « Voir la réponse » ouverts (21/21) ; aucun bouton d'indice distinct affiché. 

Aucun PDF ni figure PDF inaccessible. Les rubriques interactives ont été contrôlées dans leur état affiché, sans prétendre à un test exhaustif de compatibilité tous écrans/navigateurs. Les figures proviennent bien des PDF authentifiés au SHA du lot.

## TleE — chapitre 8 : Exponentielle complexe et trigonométrie

### Erreurs certaines

Aucun résultat faux relevé.

### Suggestions

- **TLEE08-01 — cours.pdf, p. 1, tableau de démonstration des formules d'addition.** « Leur angle est a − b et leurs normes valent 1. » Pour les vecteurs dans l'ordre u puis v, une mesure de l'angle orienté est b−a, tandis que a−b convient dans l'ordre inverse. Le produit scalaire reste correct car le cosinus est pair. Préciser « l'angle orienté (u ; v) vaut b−a modulo 2π et cos(b−a)=cos(a−b) ».
- **TLEE08-02 — cours.pdf, p. 1, encadré Conséquences : modules et arguments.** « arg(zz′) = arg(z) + arg(z′) [2π] » (et formules du quotient et des puissances). Ajouter explicitement z,z′ non nuls, comme dans la définition juste au-dessus. Aucun exercice du chapitre n'utilise l'argument de zéro.
- **TLEE08-03 — activite-corrige.pdf, p. 1, q. 3.** « À chaque multiplication par 1 + i, le module est multiplié par √2 et l'argument augmente de π/4. » La conjecture et les résultats sont exacts. Pour éviter l'interprétation d'un argument unique ou d'une croissance sans retour, préciser « un argument augmente de π/4 modulo 2π » (la question 4 utilise effectivement cette réduction).

### Contrôle des réponses

- Activité : i(3+i)=−1+3i, distances √10, produit scalaire 0 et rotation directe π/2 ; (1+i)^k pour k=0..4 : 1,1+i,2i,−2+2i,−4 ; modules 1,√2,2,2√2,4, arguments 0,π/4,π/2,3π/4,π. (1+i)^10=32i ; z=1+i√3, z′=3√3/2+3i/2, produit 6i, module 6 et argument π/2.
- Cours : formules d'addition/duplication par produit scalaire et développement complexe, vérification des parties réelle et imaginaire ; cos(π/12)=(√2+√6)/4 ; (1+i)^10=32i ; cos²x=(1+cos2x)/2 ; Moivre donne cos2x=cos²x−sin²x et sin2x=2sin x cos x. Applications 1–6 : (√2−√6)/4 ; −24/25 ; √2 e^(3iπ/4) ; i ; 16 ; (1−cos2x)/2.
- Fiche 1 : ex. 1 : cos(5π/12)=(√6−√2)/4, sin(5π/12)=(√6+√2)/4, sin(π/12)=(√6−√2)/4. Ex. 2 : cos3x, sin2x, −sin x, 1+sin2x. Ex. 3 : sin a=4/5, cos b=−12/13, cos(a+b)=−56/65, sin(a+b)=−33/65, cos2a=−7/25. Ex. 4 : cos2x=cos x ⇔ cos x∈{−1/2,1}, solutions −2π/3,0,2π/3 dans ]−π;π] ; sin2x=sin x ⇔ sin x=0 ou cos x=1/2, solutions −π/3,0,π/3,π. Ex. 5 : f=2cos(x−π/3), extrema ±2, f=1 pour 0 et 2π/3 dans l'intervalle. Ex. 6 : quotient de différence = sin x(cos h−1)/h+cos x sin h/h, limite cos x. Ex. 7 : d=(400/9,8)sin2α, max 40,816… m pour 45°, demi-distance pour 15° et 75°, angles complémentaires donnent le même sinus du double. Ex. 8 : P sin(π/9)=sin(8π/9)/8=sin(π/9)/8, donc P=1/8.
- Fiche 2 : ex. 1 : √2e^(iπ/4), 3e^(iπ), 2e^(iπ/2), 2e^(−iπ/6). Ex. 2 : 1+i√3, −4i, −1+i, 0. Ex. 3 : 6e^(iπ/12), (2/3)e^(7iπ/12), −8, 2e^(−iπ/3). Ex. 4 : (1+i)^12=−64, (√3−i)^6=−64 ; (1+i√3)^n est réel ssi 3 divise n, positif ssi 6 divise n. Ex. 5 : développement (e^ix−e^(−ix))³=e^(3ix)−3e^ix+3e^(−ix)−e^(−3ix), sin³x=(3sin x−sin3x)/4, primitive −3cos x/4+cos3x/12, intégrale de 0 à π=4/3. Ex. 6 : (c+is)³=(c³−3cs²)+i(3c²s−s³), cos3x=4cos³x−3cos x, sin3x=3sin x−4sin³x. Ex. 7 : Z=(1+√3)/2+i(√3−1)/2=√2e^(iπ/12), cos et sin π/12 conformes. Ex. 8 : e^(iθ)−1=2i sin(θ/2)e^(iθ/2), somme S=(e^(i(n+1)x)−1)/(e^ix−1), C=sin((n+1)x/2)cos(nx/2)/sin(x/2) ; pour n=1, C=1+cos x.
- Autoévaluation et Je fais le point, 1–7 : sin5x ; −7/8 ; 5e^(iπ/2) ; 3√3+3i ; −16 ; 2cos x ; i. Concordance.
- L'essentiel, 1–7 : cos2x ; 24/25 ; 3√2e^(3iπ/4) ; 2−2√3i ; 27i ; sin3x ; −1. Renvois cohérents.
- Figures : activité p. 1, A₀=(1;0), A₁=(1;1), A₂=(0;2), A₃=(−2;2), A₄=(−4;0) ; activité corrigée p. 1, A=(3;1), B=(−1;3), vecteurs perpendiculaires et de même norme, rotation directe. Le tableau des affixes, modules et arguments correspond aux positions tracées. Pas d'autre figure géométrique dans les fiches et corrigés ; expressions et fractions visibles.

## TleE — chapitre 9 : Graphes et chaînes de Markov

### Erreurs certaines

Aucun résultat de matrice, probabilité ou dénombrement faux relevé.

### Suggestions

- **TLEE09-01 — cours.pdf, p. 1, Définitions et Propriété.** « Le degré d'un sommet est le nombre d'arêtes qui ont ce sommet pour extrémité. » et « La somme des degrés de tous les sommets est égale au double du nombre d'arêtes. » Ces phrases sont correctes pour les graphes simples non orientés des exercices de cette partie. Le chapitre introduit ensuite des boucles dans les graphes de Markov : préciser que les sections 1–2 concernent initialement des graphes simples sans boucle ni arête multiple (pour un graphe non orienté avec boucles, une boucle compte deux fois dans le degré). La convention 0/1 de la matrice d'adjacence et la formule de trace de M³ sont alors rigoureuses.
- **TLEE09-02 — cours.pdf, p. 2, Définitions.** « C'est une chaîne de Markov si la probabilité de passer d'un état à un autre dépend seulement de l'état présent, et non du passé, et si elle est la même à chaque étape. » Cette définition vise précisément les chaînes homogènes. Ajouter « homogène (celles étudiées ici) » ; des chaînes de Markov non homogènes existent, tandis que tous les exercices utilisent bien une matrice constante.
- **TLEE09-03 — corriges.pdf, p. 7, fiche 2 ex. 5 c.** « À long terme, l'internaute passe 40 % du temps en A, 20 % en B et 40 % en C. La page B est la moins importante. » Le classement par distribution invariante est demandé et correct. La première phrase va plus loin : il faut une justification de la convergence/ergodicité, surtout puisque l'exercice suivant montre que stationnarité n'implique pas convergence. Réponse suffisante sans ce détour : « Dans la distribution invariante, B a le poids 0,2 contre 0,4 pour A et C ; elle est donc classée dernière. » Pour justifier la convergence, la chaîne est irréductible et les retours à A de longueurs 2 et 3 rendent sa période égale à 1.
- **TLEE09-04 — fiche2.pdf, p. 1, ex. 8 b et corriges.pdf, p. 8.** « Calcule la probabilité que le jeu soit fini après 4 lancers. » La solution 0,5 est la probabilité d'avoir atteint l'état absorbant au plus tard au quatrième lancer. Si « après 4 lancers » est compris comme un premier arrêt exactement au quatrième, le résultat est 0,5−0,375=0,125. Écrire « au plus tard au quatrième lancer » ; le modèle et la solution sont déjà corrects.
- **TLEE09-05 — autoeval.pdf, p. 1, q. 5 et Je fais le point q. 5.** « On passe de A à B avec la probabilité 0,1 et de B à A avec la probabilité 0,3. Écris P. » Les deux états sont implicites. Ajouter « La chaîne comporte exactement les deux états A et B, dans cet ordre », comme dans L'essentiel, pour que les deux autres probabilités soient déterminées sans ambiguïté. Le corrigé utilise bien cette hypothèse.

### Contrôle des réponses

Notation : lignes séparées par un point-virgule dans les matrices ci-dessous.
- Activité : degrés A,B,C,D =2,2,3,1, total 8 et 4 arêtes ; trajets A-B-A, A-B-C, A-C-A, A-C-B, A-C-D ; M=[0 1 1 0;1 0 1 0;1 1 0 1;0 0 1 0], M²=[2 1 1 1;1 2 1 1;1 1 3 0;1 1 0 1]. Météo 0,8²+0,2·0,4=0,72 ; 2¹⁰=1024 chemins.
- Cours : graphe AB,AC,BC,BD : ordre 4, quatre arêtes, degrés 2,3,2,1 ; matrice M=[0 1 1 0;1 0 1 1;1 1 0 0;0 1 0 0], M²=[2 1 1 1;1 3 1 0;1 1 2 1;1 0 1 1], une chaîne A-B-D de longueur 2. P=[0,8 0,2;0,4 0,6], (1;0) en ligne donne (0,8;0,2) puis (0,72;0,28), stationnaire (2/3;1/3). Applications 1–6 : 4 arêtes ; 15 arêtes ; matrice diag 2, hors diag 1 ; P=[0,9 0,1;0,5 0,5] ; π₁=(0,9;0,1), π₂=(0,86;0,14) ; π=(5/6;1/6).
- Fiche 1 : ex. 1 : ordre 5, degrés 2,3,3,3,1, 6 arêtes, connexe non complet, A-B-C-D-E. Ex. 2 : EF,EG,FG,FH ; degrés 2,3,2,1 et symétrie. Ex. 3 : 11 impair, impossible ; 28 matchs ; n(n−1)/2 ; nombre de degrés impairs pair. Ex. 4 : M=[0 1 1 0 0;1 0 1 1 0;1 1 0 1 0;0 1 1 0 1;0 0 0 1 0] ; M³ recalculée [2 5 5 2 2;5 4 5 6 1;5 5 4 6 1;2 6 6 2 3;2 1 1 3 0], concordance ; deux chaînes A-B-D-E et A-C-D-E ; ligne 1 de M⁴=(10,9,9,12,2), deux chaînes A-B-C-D-E et A-C-B-D-E. Ex. 5 : M=[0 1 1;0 0 1;1 0 0] non symétrique, M²=[1 0 1;1 0 0;0 1 1], M³=[1 1 1;0 1 1;1 0 1], une chaîne A-B-C-A. Ex. 6 : diag M² = degrés, trace M³ six fois le nombre de triangles ; trace 12, 2 triangles ABC et BCD. Ex. 7 : explore(G,'A') donne ['A','B','C'], graphe non connexe car 3<5. Ex. 8 : degrés 0 et n−1 incompatibles, n−1 valeurs pour n personnes ; pour six personnes, parmi les cinq autres, au moins trois connues ou trois inconnues de A, puis dichotomie sur leurs liens, résultat correct.
- Fiche 2 : ex. 1 : P=[0,7 0,3;0,4 0,6], P(B→A)=0,4 ; matrice à compléter [0,2 0,5 0,3;0,9 0 0,1;0,3 0,4 0,3]. Ex. 2 : π₁=(0,55;0,45), π₂=(0,565;0,435), P²=[0,61 0,39;0,52 0,48] et prob. 0,39. Ex. 3 : π=(4/7;3/7). Ex. 4 : aₙ₊₁=0,3aₙ+0,4, aₙ=4/7+(a₀−4/7)0,3ⁿ, limite 4/7. Ex. 5 : P=[0 0,5 0,5;0 0 1;1 0 0], départ A : (0;0,5;0,5), (0,5;0;0,5), (0,5;0,25;0,25), π=(0,4;0,2;0,4), B dernière. Ex. 6 : P=[0 1 0;0,5 0 0,5;0 1 0], π=(0,25;0,5;0,25), distributions alternées (0;1;0) et (0,5;0;0,5), non-convergence. Ex. 7 : 0=soleil,1=pluie, transitions 0,2 et 0,4, fréquence simulée du soleil, résultats 0,667/0,665/0,682 cohérents avec 2/3. Ex. 8 : P=[0,5 0,5 0;0,5 0 0,5;0 0 1], π₁=(0,5;0,5;0), π₂=(0,5;0,25;0,25), π₃=(0,375;0,25;0,375), π₄=(0,3125;0,1875;0,5), probabilité 0,5 au plus tard au quatrième, e₀=1+e₀/2+e₁/2, e₁=1+e₀/2, e₀=6 et e₁=4.
- Autoévaluation et Je fais le point : degré 3, non complet ; 10 arêtes ; M=[0 1 0;1 0 1;0 1 0] ; 7 chaînes de longueur 4 du sommet 2 au sommet 3 ; P=[0,9 0,1;0,3 0,7] ; π₁=(0,3;0,7), π₂=(0,48;0,52) ; π=(0,75;0,25). Concordance.
- L'essentiel : degré 2, complet ; impossible (15 impair) ; M=[0 1 1;1 0 0;1 0 0] ; aucune chaîne de longueur 3 de 1 à 4 ; P=[0,6 0,4;0,2 0,8] ; π₁=(0,6;0,4), π₂=(0,44;0,56) ; π=(1/3;2/3). Renvois cohérents.
- Figures : activité, graphe AB,AC,BC,CD des quatre stations (différent du graphe du cours, mais chaque matrice correspond à son propre graphe) ; arbre météo, branches et poids 0,8/0,2 puis 0,8/0,2 et 0,4/0,6 ; cours p. 1, graphe AB,AC,BC,BD ; p. 2, graphe orienté pondéré S/T avec deux boucles 0,8 et 0,6, transitions S→T=0,2, T→S=0,4 ; fiche 1 ex. 1, six arêtes et deux triangles, ex. 5 quatre arcs A→B,A→C,B→C,C→A ; corrigé p. 1, graphe EF,EG,FG,FH ; fiche 2 ex. 1, boucles 0,7/0,6 et flèches 0,3/0,4 ; ex. 5, A→B,A→C,B→C,C→A ; corrigé p. 8, graphe du jeu à trois états avec boucle absorbante en 2 et poids conformes. Les matrices, nombres, sens des flèches et correspondances sont vérifiés.

## TleE — chapitre 10 : Nombres complexes et géométrie

### Erreurs certaines

- **TLEE10-01 — cours.pdf, p. 2, Je retiens, point 1.** « Les racines n-ièmes de l'unité sont les nombres e^(2ikπ/n). Leurs images forment un polygone régulier et leur somme est nulle. » Le chapitre autorise n≥2 (p. 1), mais pour n=2 les images sont seulement les deux points d'affixes 1 et −1 ; elles ne forment pas un polygone régulier au sens usuel. Le théorème de la p. 1 et le corrigé d'activité donnent déjà correctement n≥3 pour le polygone. Corriger le seul résumé : « Pour n≥2, les racines sont e^(2ikπ/n), k=0,…,n−1, et leur somme est nulle. Pour n≥3, leurs images sont les sommets d'un polygone régulier. »

### Suggestions

- **TLEE10-02 — Je fais le point q. 2, petit rappel.** « On écrit a = bⁿ, puis on utilise les racines n-ièmes de l'unité. » Préciser b≠0 lorsque l'on divise z par b, et traiter a=0 à part (unique solution z=0 pour n≥1). Tous les exemples du chapitre ont a non nul.
- **TLEE10-03 — corriges.pdf, p. 6, fiche 2 ex. 7 b.** « Il suffit de partir du milieu de [AB], perpendiculairement à (AB), et d'avancer d'une distance égale à la moitié de AB. » Il y a deux directions possibles sur la perpendiculaire. L'affixe 2i et le dessin fixent le bon côté ; pour donner une procédure de terrain univoque, ajouter « du côté obtenu en tournant de +π/2 le vecteur AB » (ce côté correspond aux rotations fixées dans l'énoncé).
- **TLEE10-04 — fiche2.pdf, p. 1, ex. 8 a.** « Démontre que ABC est équilatéral direct si, et seulement si, a + bj + cj² = 0. » Le contexte dit déjà triangle et le quotient présuppose A≠B ; rappeler que les trois points ne sont pas tous confondus lorsqu'on utilise ensuite le critère pour P,Q,R. Si a=b=c, l'égalité est vraie mais il n'y a pas de triangle. Dans la construction de Napoléon extérieure à un triangle direct non aplati, P,Q,R sont distincts : on peut le préciser au moment d'appliquer le critère.

### Contrôle des réponses

- Activité : b−a=3+i, c−a=−1+3i=i(3+i), quotient i, module 1 et arg π/2, triangle rectangle isocèle en A. Racines quatrièmes 1,i,−1,−i (carré) ; racines cubiques 1,e^(2iπ/3),e^(4iπ/3) (triangle équilatéral).
- Cours : racines e^(2ikπ/n), n distinctes, somme 0 pour n≥2 par somme géométrique ; j=−1/2+i√3/2, j²=j̄. Quotient (c−a)/(b−a) : rapport AC/AB et différence d'arguments ; i pour exemple 2, 3 pour exemple 3 (AC vectoriel=3AB) ; exemple 4 cercle centre −2+i rayon 3. Applications 1–6 : 1,i,−1,−i ; 3,−3/2±3i√3/2 ; AB=2√2, π/4 ; quotient 3 ; quotient i, triangle rectangle isocèle ; cercle centre 1−2i rayon 4.
- Fiche 1 : ex. 1 : e^(ikπ/3), k=0..5, valeurs 1,(1+i√3)/2,(−1+i√3)/2,−1,(−1−i√3)/2,(1−i√3)/2 ; cinquièmes e^(2ikπ/5), k=0..4, pentagone. Ex. 2 : j³=1, j²⁰²⁷=j²=−1/2−i√3/2, 1+j+j²=0, (1+j)^6=1. Ex. 3 : 2,−1±i√3 ; ±2,±2i ; 1+i, −1/2+i(1±√3/2). Ex. 4 : z₀=2e^(iπ/6), z₀³=8i ; z/z₀ racine cubique de l'unité ; √3+i,−√3+i,−2i, triangle équilatéral. Ex. 5 : côté 2sin(π/n), demi-périmètre pₙ=n sin(π/n), p₆=3, p₁₂≈3,1058, p₉₆≈3,1410, limite π par sin u/u→1. Ex. 6 : U(6) a six éléments, U(6)[1]=1/2+i√3/2 à l'arrondi ; somme U(5)=0 exactement, erreur d'arrondi ; P(n) produit des distances depuis 1, conjecture n (3,4,8 aux flottants près). Ex. 7 : z⁴=1⇒z¹²=1 ; racines communes de z⁴=1 et z⁶=1 : ±1 ; zⁿ=zᵐ=1 ⇔ z^PGCD(n,m)=1 par divisibilité et Bézout (z non nul). Ex. 8 : pour n=6 : 1·√3·2·√3·1=6 ; factorisation de la somme géométrique par z−ω^k pour k=1..n−1 ; en z=1, produit des modules=n.
- Fiche 2 : ex. 1 : vecteurs 3+3i,−3i, distances 3√2,3 ; arg π/4,−π/2,−3π/4. Ex. 2 : quotient AC/AB en affixes =3, alignement ; (d−a)/(b−a)=i, ABD rectangle isocèle en A. Ex. 3 : (2+2i√3)/4=e^(iπ/3), triangle équilatéral. Ex. 4 : cercle centre 2 rayon 3, médiatrice des affixes 2−i et −4, cercle centre i rayon 2 car iz+1=i(z−i), demi-droite d'origine 1 hors origine et direction 1+i. Ex. 5 : d−a=i(3+i), d=1+4i, c=4+5i, centre 3+3i, (d−b)/(c−a)=i, diagonales égales et perpendiculaires. Ex. 6 : z z̄=1 ; (z−1)/(z+1)=(z−z̄)/|z+1|² imaginaire pur non nul, donc AM⊥BM. Ex. 7 : p=ig+2i−2, q=−ig+2i+2, t=2i indépendant du puits. Ex. 8 : e^(iπ/3)=−j² ; c−a=−j²(b−a) ⇔ a+bj+cj²=0 grâce à 1+j+j²=0. r=[(1−j²)a+(1−j)b]/3, p=[(1−j²)b+(1−j)c]/3, q=[(1−j²)c+(1−j)a]/3. Dans 3(p+qj+rj²), les coefficients de a,b,c sont nuls par j³=1 et 1+j+j²=0 ; triangle de Napoléon équilatéral.
- Autoévaluation et Je fais le point : 1,e^(2iπ/3),e^(4iπ/3) ; ±3,±3i ; 5 ; π/2 ; oui (quotient 3) ; rectangle isocèle en A ; cercle centre i, rayon 5. Concordance.
- L'essentiel : 1,i,−1,−i ; −2,−2e^(2iπ/3),−2e^(4iπ/3) ; 10 ; π/4 ; quotient (5−i)/2 non réel, non alignés ; équilatéral ; cercle centre −3 rayon 2. Renvois cohérents.
- Figures : activité A=(1;1), B=(4;2), C=(0;4), côtés perpendiculaires et de même longueur à A ; corrigé activité, carré des racines quatrièmes et triangle des racines cubiques, cercle de rayon unité. Cours et corrigé fiche 1 ex. 1, hexagone régulier, ω,ω²,ω³,ω⁴,ω⁵,1 dans le bon ordre et sur le cercle ; fiche 1 ex. 8, cinq segments issus de A vers chacun des cinq autres sommets de l'hexagone, distances symétriques et diamètre. Fiche 2 ex. 7, A et B sur axe réel de part et d'autre de O, G en dessous, rotations opposées et P,Q, T milieu sur axe imaginaire positif ; ex. 8, triangles équilatéraux construits à l'extérieur des trois côtés, centres P,Q,R et triangle équilatéral intérieur clairement représentés, lettres affectées aux bons côtés. Aucune anomalie visuelle relevée.

## Bilan

3 chapitres, 21 PDF, 50 pages réellement rendues, 21 exemples de L'essentiel et 21 réponses/rappels de Je fais le point contrôlés. Une erreur certaine de condition dans le résumé sur les racines de l'unité, 11 suggestions. Aucune figure PDF non vue. Aucun changement de main ou d'un fichier du site.

FIN DU RAPPORT
