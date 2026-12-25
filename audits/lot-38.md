# Lot 38

Date : 25/12/2026. Commit de `main` lu : `d1e8ae510f5d2d01cdb8bb2ff3a2470d99abe20e`.

## Fichiers réellement ouverts

Vérification mathématique et visuelle des PDF, au commit ci-dessus. Le cours de TleC ch. 11 a été ouvert sur le site publié (méthode 1) ; les 28 PDF ont ensuite été récupérés par le connecteur GitHub en base64 (méthode 3), décodés et ouverts dans un lecteur PDF. L'empreinte Git de chaque fichier décodé a été comparée à celle renvoyée par GitHub : les 28 correspondent. Toutes les pages ont été rendues en images et examinées, y compris les figures, tableaux, exposants, racines, fractions et barres de conjugaison.

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| TleC/ch11 | 2 | 1 | 1 | 8 | 2 | 1 | 1 | 16 |
| TleE/ch01 | 2 | 1 | 1 | 8 | 2 | 1 | 1 | 16 |
| TleE/ch02 | 2 | 1 | 1 | 9 | 2 | 1 | 1 | 17 |
| TleE/ch03 | 3 | 1 | 1 | 9 | 2 | 1 | 1 | 18 |
| Total | 9 | 4 | 4 | 34 | 8 | 4 | 4 | 67 |

Rubriques en ligne réellement ouvertes dans le navigateur, avec les liens sensibles à la casse :
- [TleC-11 L'essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-11-essentiel), [Je fais le point](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-11-point) : 7 exemples et 7 réponses dépliées avec rappels.
- [TleE-01 L'essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#TleE-01-essentiel), [Je fais le point](https://sanna-afk.github.io/mon-cahier-de-maths/#TleE-01-point) : 7 exemples et 7 réponses dépliées avec rappels.
- [TleE-02 L'essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#TleE-02-essentiel), [Je fais le point](https://sanna-afk.github.io/mon-cahier-de-maths/#TleE-02-point) : 7 exemples et 7 réponses dépliées avec rappels.
- [TleE-03 L'essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#TleE-03-essentiel), [Je fais le point](https://sanna-afk.github.io/mon-cahier-de-maths/#TleE-03-point) : 8 exemples et 8 réponses dépliées avec rappels.
- Les quatre fichiers `lecture/` correspondants, `lecture/LISEZMOI.md`, `audits/CONSIGNES.md` et `audits/SUIVI.md` ont été rouverts. Les versions texte sont rattachées au même commit ; les PDF originaux font foi pour les écritures. Les 29 exemples et les 29 réponses en ligne sont cohérents avec ces versions. Aucun indice distinct supplémentaire n'était proposé dans les réponses ouvertes. Les renvois ont été comparés aux exercices.

Limite : les rubriques web ont été contrôlées dans le navigateur et dans leur texte, non pixel par pixel à toutes les largeurs d'écran. Aucun PDF ni figure imprimée du lot n'est resté non consulté.

## Tle complémentaires — chapitre 11 : Lois à densité

### Erreurs certaines

**TLEC11-01 — activite.pdf p. 1 et activite-corrige.pdf p. 1, titre et question 3.**
- Texte : « une heure exacte est impossible ». Le corrigé dit ensuite : « La probabilité que X soit exactement égal à 10 est donc 0. Cet événement n'est pourtant pas impossible. »
- Contradiction : pour une variable continue, un événement élémentaire peut être de probabilité zéro sans être logiquement impossible. Le titre affirme précisément l'inverse de la distinction que la question enseigne.
- Correction : remplacer le titre des deux documents par « Une heure exacte, de probabilité nulle » ou « Une probabilité nulle n'est pas forcément un événement impossible ». Conserver l'explication correcte de la question 3.

**TLEC11-02 — fiche1.pdf p. 1, ex. 6 a ; corriges.pdf p. 3, ex. 6 a.**
- Énoncé : « Vérifie que f est une densité et trouve la fonction de répartition F. »
- Corrigé : « Pour x dans [0 ; 5], F(x) = P(X ≤ x) est l'intégrale de f de 0 à x. F(x) = 0,04x² ».
- La formule est correcte sur [0 ; 5], mais la fonction de répartition demandée est définie sur ℝ, comme dans le cours. Il manque ses deux branches extérieures.
- Correction : F(x) = 0 pour x < 0 ; F(x) = 0,04x² pour 0 ≤ x ≤ 5 ; F(x) = 1 pour x > 5. La réponse b et le calcul de c ne changent pas.

### Suggestions

**TLEC11-03 — cours.pdf p. 1, § 3, définition et propriétés ; Je fais le point Q5, rappel.**
- Texte du cours : « P(a ≤ X ≤ b) = e^(−λa) − e^(−λb). »
- Préciser 0 ≤ a ≤ b pour cette formule ; le « Pour tout x ≥ 0 » précédent fixe le domaine des fonctions en x mais ne fixe pas explicitement celui de a et b. Pour a < 0, appliquer simplement cette formule donnerait une probabilité erronée (par exemple λ = 1, a = −1, b = 1).
- Ajouter « pour 0 ≤ a ≤ b » ; dans le rappel Q5 préciser x ≥ 0. Les applications actuelles respectent ces domaines.

**TLEC11-04 — cours.pdf p. 1, § 2, loi uniforme.**
- Texte : « X suit la loi uniforme sur [a ; b] si sa densité est constante, égale à 1/(b − a). »
- Indiquer a < b au début du paragraphe ; le quotient n'existe pas si a = b. Tous les exemples sont déjà non dégénérés.

### Contrôle des réponses

- Activité : 30/60 = 1/2, 10/60 = 1/6, 1/60 et 1/3600 ; P(X = 10) = 0 ; hauteur du rectangle 1/60 ≈ 0,0167 ; aire (20 − 10)/60 = 1/6. Une densité triangulaire croissante de base 60 et hauteur 1/30 a bien une aire 1.
- Cours : ∫₀¹2x dx = 1, P(X ≤ 0,5) = 1/4, E(X) = 2/3. Bus uniforme : P(X ≤ 5) = 1/3, E(X) = 7,5. Densité exponentielle intégrée de 0 à x : 1 − e^(−λx), quotient des survivances e^(−λ(t+h))/e^(−λt) = e^(−λh).
- Fiche 1 ex. 1 : oui, non (f(0) = −1), oui (ln e − ln 1 = 1). Ex. 2 : triangle d'aire 4 × 0,5/2 = 1 ; P(X ≤ 2) = 0,5 ; P(1 ≤ X ≤ 2) = 0,5 − 0,125 = 0,375 ; P(X = 2) = 0 et P(X > 2) = 0,5 ; E(X) = 2 par symétrie. Ex. 3 : ∫₀³ x(3 − x) dx = 9/2 donc k = 2/9 ; P(X ≤ 1) = 7/27 ; E(X) = 3/2. Ex. 4 : 3/8, 3/8, 1/4, E = 4 ; P(X > 6 | X > 5) = 2/3. Ex. 5 : E = (a + b)/2 par intégration ; pour [0 ; 1], E(X²) = 1/3 et V = 1/3 − 1/4 = 1/12. Ex. 6 : normalisation vraie, F sur [0 ; 5] correcte (voir TLEC11-02), E = 10/3 milliers de litres ; résolution F(c) = 0,9 : c = √22,5 ≈ 4,743 milliers de litres. Ex. 7 : X ≤ 1/3 ou X ≥ 2/3 donne 2/3 ; E[X(1−X)] = 1/2 − 1/3 = 1/6.
- Fiche 2 ex. 1 : 1 − e^(−0,6) ≈ 0,451 ; e^(−0,8) ≈ 0,449 ; e^(−0,2) − e^(−1) ≈ 0,451 ; E = 5 ; P(X > 5) = e^(−1) ≈ 0,368. Ex. 2 : λ = ln 2/10, E ≈ 14,4 ; λ = −ln(0,7)/2, E ≈ 5,61 ; λ = 1/4, E = 4. Ex. 3 : λ = 1/8 ; e^(−5/8) ≈ 0,535 ; 1 − e^(−10/8) ≈ 0,713 ; absence de mémoire donne encore 0,535. Ex. 4 : T = ln 2/λ ; λ = ln 2/5730 ≈ 0,000121 ; E ≈ 8267 ans > T. Ex. 5 : 1 − e^(−0,1) ≈ 0,095 ; t ≤ −10 ln(0,85) ans ≈ 19,5 mois, soit 19 mois entiers ; e^(−1,5) ≈ 0,223. Ex. 6 : dérivée de −(x + 1/λ)e^(−λx) = λxe^(−λx), intégrale = 1/λ − (A + 1/λ)e^(−λA), limite 1/λ. Ex. 7 : P(N = n) = (e^(−λ))^(n−1)(1 − e^(−λ)), géométrique de paramètre 1 − e^(−λ) ; P(−ln U/λ ≤ x) = 1 − e^(−λx) pour x ≥ 0. Le code évite ln(0) et simule le modèle (à la précision du générateur).
- Applications 1–6 : densité oui, 1/8, (1/2 ; 6), e^(−0,5) ≈ 0,607, λ = 0,05, 0,7.
- Autoévaluation PDF et Je fais le point Q1–7 : oui ; 0,09 ; (0,2 ; 10) ; 0,75 ; (e^(−2) ≈ 0,135 ; 2) ; ln(2)/3 ; 0,8.
- L'essentiel ex. 1–7 : oui (aire triangulaire 1), 0,25 ; (0,25 ; 20) ; 8/3 ; (1 − e^(−0,5) ≈ 0,393 ; 10) ; −ln(0,8)/10 ≈ 0,022 ; 0,3. Renvois cohérents.

**Contrôle visuel :** activité p. 1 et corrigé p. 1 : abscisses 0 à 60, rectangle de hauteur voisine de 0,0167, zone [10 ; 20] bien située ; cours p. 1 : zones a–b sous la densité et sous la décroissante exponentielle, zone c–d du rectangle uniforme, repères et λ à l'ordonnée à l'origine cohérents. Fiche 1 p. 1 ex. 2 : sommet (2 ; 0,5), base de 0 à 4, symétrie et graduation 0,25 cohérentes. Toutes les pages restantes ont été vues ; aucun codage ou dessin erroné constaté.

## Tle expertes — chapitre 1 : Divisibilité et congruences

### Erreurs certaines

Aucune erreur certaine trouvée.

### Suggestions

**TLEE01-01 — corriges.pdf p. 3, fiche 1 ex. 7 c.**
- Texte : « Il suffit de tester les entiers de 1 à √n et d'ajouter chaque fois les deux diviseurs d et n ÷ d. »
- Quand n est un carré et d = √n, les deux diviseurs coïncident (précisément le cas de n = 10 000). Une implémentation par liste peut produire un doublon.
- Correction proposée : « ajouter d et n ÷ d, mais ne les ajouter qu'une fois s'ils sont égaux ». Le nombre de tests, 100, est juste.

**TLEE01-02 — corriges.pdf p. 6, fiche 2 ex. 6 c.**
- Texte : « Un entier est divisible par 11 si la somme alternée de ses chiffres, en partant des unités, est divisible par 11. »
- Le calcul b) avec quatre chiffres est correct, mais la règle est ensuite utilisée avec six chiffres. Une phrase généralisant l'argument consoliderait la preuve.
- Ajouter : « Pour tout exposant entier k ≥ 0, 10^k ≡ (−1)^k [11], donc un entier est congru à la somme alternée de ses chiffres quel que soit leur nombre. »

### Contrôle des réponses

- Activité : lundi après 7 jours, mercredi après 30 et 100 jours, samedi 30 jours avant ; décalage 1 ou 2 selon le nombre de jours ; exemples 93, 107, 2 ; si a ≡ 3 et b ≡ 5 [7], somme et produit ont pour reste 1 ; 2^10 ≡ 2 [7], mercredi.
- Cours : n + 1 ∣ 5 donne n = −6, −2, 0, 4 ; −23 = 5(−5) + 2 ; 5^100 ≡ 1 [6] ; carrés modulo 4 : 0, 1, 0, 1. La mise en garde sur la simplification est correcte : 2 × 5 ≡ 2 × 2 [6] sans 5 ≡ 2 [6].
- Fiche 1 ex. 1 : diviseurs ±1, ±2, ±4, ±7, ±14, ±28 ; multiples −28, −21, −14, −7, 0, 7 ; faux, vrai. Ex. 2 : (q;r) = (12;5), (−13;6), (84;11), (−8;6). Ex. 3 : 3(n + 1) ; 4n + 6 ≡ 2 [4] ; 4n(n + 1) divisible par 8. Ex. 4 : a,b) −9, −3, −1, 5 ; c) −12, 0, 2, 14. Ex. 5 : restes 3, 1, 1. Ex. 6 : 1×15 et 3×5 (à l'ordre près) ; (8;7) et (4;1) ; 14 impossible car les deux facteurs x−y et x+y ont la même parité. Ex. 7 : diviseurs(20) = [1,2,4,5,10,20] ; d² ≤ dq = n ; 100 tests pour 10000 (voir suggestion). Ex. 8 : a^n−1 = (a−1)(1+a+…+a^(n−1)) ; n=pq donne la divisibilité voulue ; si 2^n−1 est premier, n est premier ; réciproque fausse avec 2^11−1 = 2047 = 23×89.
- Fiche 2 ex. 1 : vrai, vrai, vrai, faux. Ex. 2 : 2027 ≡ 4 et 100 ≡ 2 [7], résultats 6,1,2,4. Ex. 3 : reste de 2^2027 modulo 7 = 4 ; cycle 7,9,3,1 modulo 10, donc unité de 7^2027 = 3. Ex. 4 : carrés modulo 5 : 0,1,4,4,1 ; x²−5y²=3 impossible ; x²+1 multiple de 5 ssi x ≡ 2 ou 3 [5]. Ex. 5 : 9≡2 [7] ; 3^(2n+1)+2^(n+2) ≡ 3·2^n+4·2^n = 0 [7]. Ex. 6 : 10≡−1 [11], d−c+b−a ; 918082 donne −22, divisible. Ex. 7 : somme impaire hors clé 23, paire 21, total 86, clé 4 ; toute substitution d'un seul chiffre différent produit une variation d ou 3d non nulle modulo 10 ; échange voisin indétectable si différence ±5 (ou égaux, pas de changement). Ex. 8 : décalages du 13 janvier au 13 de chaque mois 0,3,3,6,1,4,6,2,5,0,3,5 ; tous les restes, maximum 3 vendredis 13.
- Applications : ±1, ±3, ±5, ±15 ; (−5;4) ; ±1,±3 ; restes 2 et 1 ; 1 ; carrés modulo 3 : 0 et 1.
- Autoévaluation et Je fais le point : ±1,±2,±5,±10 ; (−4;3) ; produit de consécutifs pair ; ±1,±5 ; 1 ; 1 ; 0 et 1.
- L'essentiel : ±1,±3,±7,±21 ; (−6;4) ; n(n+3) pair ; −4,−2,0,2 ; 6 ; 9 ; 0,1,4. Les renvois vers les fiches sont adaptés.

**Contrôle visuel :** tableaux de restes du cours p. 2, corrigés p. 2, 5, 7, 8 et colonnes des exercices, code de la fiche 1 et tableau d'autoévaluation examinés ; valeurs alignées et cohérentes. Les puissances 2^10, 2^2027, 7^2027 et les exposants des nombres de Mersenne sont correctement rendus. Pas de figure géométrique à signaler.

## Tle expertes — chapitre 2 : Calcul avec les nombres complexes

### Erreurs certaines

Aucune erreur certaine trouvée.

### Suggestions

**TLEE02-01 — cours.pdf p. 1, Attention, ordre.**
- Texte : « Dans ℂ, il n'y a pas d'ordre : on n'écrit jamais z ≤ z′. »
- La convention de ne pas comparer des complexes non réels est correcte au lycée ; « il n'y a pas d'ordre » peut cependant se lire comme l'impossibilité de définir tout ordre sur ℂ, alors que le point important est l'absence d'ordre de corps compatible avec les opérations.
- Correction proposée : « On ne dispose pas dans ℂ d'un ordre compatible avec les opérations comme dans ℝ ; on ne compare pas deux complexes quelconques avec ≤. » Sur les réels inclus dans ℂ, l'ordre usuel reste valable.

**TLEE02-02 — corriges.pdf p. 7, fiche 2 ex. 6 a.**
- Texte : « Chaque coefficient est la somme des deux coefficients placés au-dessus, sur la ligne précédente. »
- Le triangle est correct, mais les coefficients extrêmes n'ont pas deux cases non vides au-dessus dans le tableau présenté.
- Ajouter : « Les deux coefficients extrêmes valent 1 » (ou « les cases extérieures valent 0 »).

### Contrôle des réponses

- Activité : x = −3 dans ℤ ; 1/3 dans ℚ ; ±√2 dans ℝ ; x²=−1 sans solution réelle ; 3+2i, 2i, 5 ; (±3i)² = −9 ; 2+i annule x²−4x+5, Δ = −4.
- Cours : −2+6i ; 11−10i ; (2+3i)/(1−2i) = −4/5+7i/5 ; z+2z̄=9−4i donne 3+4i ; (1+i)^4 = −4. Le produit des conjugués, les formules de l'inverse, de z+z̄ et de z−z̄ et la preuve combinatoire du binôme sont exacts.
- Fiche 1 ex. 1 : composantes (3;−2), (0;5), (−4;0), (1/2;√3/2), classifications ni réel ni imaginaire pur, imaginaire pur, réel, ni l'un ni l'autre. Ex. 2 : 6−2i, −2+5i, 23+2i, 5−12i, −1+4i, 29. Ex. 3 : (2;3), (3;2), x=2. Ex. 4 : −i,1,i ; période 4 ; i^2027=−i ; somme 2028 termes = 0. Ex. 5 : P(2±3i)=0 ; P(z)=(z−2)²−(3i)² ; racines 2±3i, aucune réelle. Ex. 6 : z²=(x²−y²)+2xyi, réel ssi x=0 ou y=0 ; z²+2iz=(x²−y²−2y)+2x(y+1)i, réel ssi x=0 ou y=−1. Ex. 7 : produit(1,2,3,−1)=(5,5) ; formule (ac−bd,ad+bc) ; (1+i)^8=16, affiche 16 0. Ex. 8 : 4³=15×4+4 ; (2±i)³=2±11i ; somme 4 ; x³−15x−4=(x−4)(x²+4x+1), racines 4, −2−√3, −2+√3.
- Fiche 2 ex. 1 : 3/25−4i/25, −i, 1/2+3i/2, 7/13−17i/13. Ex. 2 : 1−2i, −1−i, (1+i)/2 (≠−i). Ex. 3 : 2+i, −2−2i, aucune solution car x+y devrait valoir 1 et 0. Ex. 4 : récurrence par conjugaison d'un produit ; z=z̄ ssi réel ; somme conjuguée invariante réelle, exemple n=2 : −6. Ex. 5 : Z(i)=−i ; Z+Z̄=2(|z|²−1)/|z−1|² ; imaginaire pur ssi |z|²=1 et z≠1, exemples i,−i,3/5+4i/5. Ex. 6 : lignes Pascal 1 ; 1,1 ; 1,2,1 ; 1,3,3,1 ; 1,4,6,4,1 ; 1,5,10,10,5,1. Développements −11+2i, −7+24i, −4−4i. Ex. 7 : (1+i)^8=16 ; parties alternées 1−28+70−28+1=16 et 8−56+56−8=0. Ex. 8 : produit des normes au carré, identité (a²+b²)(c²+d²)=(ac−bd)²+(ad+bc)² ; 65=4²+7²=8²+1².
- Applications : (7;−1), 11+10i, 2/5−i/5, 3+i, 2+2i, 2−11i.
- Autoévaluation et Je fais le point : (−3;5), 8−i, −1, 1−2i, 3−2i, 2−i, −2+2i.
- L'essentiel : (7;−2), 10+5i, −i, 1/5+2i/5, 8/5+14i/5, 3+3i, 2−11i. Renvois cohérents.

**Contrôle visuel :** tableau de démonstration du cours p. 1, tableau périodique de i (corrigés p. 2), triangle de Pascal p. 7, écritures avec conjugaison et fractions des fiches et des corrigés, racines de la fiche 1 et corrigés p. 1 et 3, code de la fiche 1 examinés. Les barres de conjugaison et de racines sont bien visibles dans les PDF ; tableau de Pascal correct. Aucune figure ou écriture illisible constatée.

## Tle expertes — chapitre 3 : PGCD, Bézout et Gauss

### Erreurs certaines

**TLEE03-01 — cours.pdf p. 2, § 4, programme Python bezout ; Je fais le point Q8, rappel.**
- Texte du cours : « À la fin, r est le PGCD. » Le programme se termine par `return r, u, v`. Le rappel en ligne affirme : « Le programme renvoie r, u et v tels que au + bv = r, où r est le PGCD de a et b. »
- Le cours p. 1 définit le PGCD pour deux entiers relatifs non tous les deux nuls et ne restreint pas les arguments du programme. Or la division entière Python avec un diviseur négatif peut produire des restes négatifs. Test du code transcrit tel qu'imprimé : bezout(17, −5) renvoie (−1, 2, 7), alors que PGCD(17 ; −5)=1. De même bezout(−12, 0) renvoie (−12, 1, 0) alors que le PGCD vaut 12. L'invariant au+bv=r reste vrai, c'est le signe du PGCD qui est faux.
- Correction proposée, immédiatement avant le retour, sans modifier la boucle :
  ```python
  if r < 0:
      r, u, v = -r, -u, -v
  return r, u, v
  ```
  Indiquer que a et b sont des entiers non tous deux nuls. Autre possibilité : annoncer explicitement une restriction suffisante, par exemple a et b naturels non tous deux nuls ; dans ce cas harmoniser le rappel en ligne. Les exemples positifs du chapitre sont tous justes, et le programme inverse(a,n) reste valable pour n ≥ 2.

### Suggestions

**TLEE03-02 — cours.pdf p. 1, encadré « Conséquences ».**
- Texte : « Si k > 0, PGCD(ka ; kb) = k × PGCD(a ; b). »
- Comme il s'agit d'une propriété de PGCD d'entiers, préciser que k est un entier strictement positif. Avec k=1/2 et a=3, ka n'est pas entier.
- Proposition : « Pour tout entier k ≥ 1, PGCD(ka ; kb) = k × PGCD(a ; b). »

**TLEE03-03 — cours.pdf p. 1, propriété d'Euclide ; p. 2, Je retiens n° 1 ; Je fais le point Q1, rappel.**
- Texte : « Le PGCD est le dernier reste non nul. »
- Pour appliquer l'algorithme à tous les entiers relatifs de la définition et à b=0, il faut expliciter le passage à des naturels et le cas initial sans division.
- Proposition : « On applique l'algorithme à |a| et |b|. Si |b|=0, le PGCD est |a| ; sinon on répète les divisions et on prend le dernier reste non nul. » Les exemples positifs avec b≠0 restent corrects.

**TLEE03-04 — fiche1.pdf p. 1, ex. 7 ; corriges.pdf p. 3, ex. 7 a et c.**
- Énoncé : « On peut aussi vider un seau dans la citerne. Les seaux n'ont pas de graduation, et on verse l'eau dans un bassin. » Le corrigé : « On verse 2 seaux de 8 L dans le bassin, puis on en retire 3 fois 5 L, que l'on remet dans la citerne. » Puis : « On peut obtenir exactement les multiples de PGCD(a ; b), si le bassin est assez grand. »
- Préciser dans le protocole qu'on peut remplir un seau depuis le bassin, pas seulement la citerne. Les volumes physiques sont non négatifs et les capacités des seaux sont des entiers strictement positifs. Pour l'existence, effectuer d'abord les versements correspondant aux coefficients positifs puis les retraits correspondant aux coefficients négatifs, avec une capacité de bassin suffisante.
- Correction proposée : « On peut également puiser l'eau dans le bassin avec un seau et la remettre dans la citerne. Avec des capacités a et b entières strictement positives, on peut obtenir exactement les multiples non négatifs de PGCD(a ; b), si le bassin est assez grand. »

**TLEE03-05 — corriges.pdf p. 6, fiche 2 ex. 6 c, Sun Zi.**
- Texte : « Les solutions sont les entiers x = 105m + 23. » Auparavant m est dit entier ; la question porte sur un nombre d'objets.
- Les solutions de la congruence dans ℤ sont justes, mais le nombre d'objets est naturel. Distinguer « solutions entières de la congruence » de « nombres d'objets possibles » en précisant m ≥ 0 dans ce contexte. La réponse 233 entre 200 et 300 est exacte.

### Contrôle des réponses

- Activité : carrés de côtés 15,6,6,3,3 ; divisions 21=15+6, 15=2×6+3, 6=2×3 ; 35 carrés de côté 3, aucun plus grand carré entier commun. Pour 34 et 21, derniers restes 13,8,5,3,2,1,0, donc côté 1. 2×8−3×5=1 ; impossible avec 6 et 9 car différence multiple de 3.
- Cours : PGCD(252;198)=18 ; 17×5+12×(−7)=1 ; 5x−3y=1 donne (2+3k;3+5k), k∈ℤ ; 5x≡3 [12] donne x≡3 [12] ; tableau bezout(84,30) : (6,−1,3), 84×(−1)+30×3=6. Invariant du programme vérifié, attention au signe (TLEE03-01).
- Fiche 1 ex. 1 : PGCD 36,7,1 (la suite des restes pour 2027 et 365 est 202,163,39,7,4,3,1,0). Ex. 2 : diviseurs positifs communs 1,2,3,4,6,9,12,18,36 ; fractions 5/7 et 51/143. Ex. 3 : vrai (différence 1), vrai (différence 2, entiers impairs), faux (8 et 9). Ex. 4 : 23×7+16×(−10)=1 ; 47×3+35×(−4)=1 ; coefficients (15;−20) pour 5. Ex. 5 : −3(5n+3)+5(3n+2)=1 ; (2n+1)²−4n(n+1)=1 ; PGCD(n+7;n+2)=5 si n≡3 [5], 1 sinon. Ex. 6 : pgcd(84,30) = 6 ; décroissance des restes naturels, terminaison ; pgcd(34,21) : 7 tours, quotients 1,1,1,1,1,1,2. Ex. 7 : 8×2−5×3=1, 4 impossible avec 6 et 9, multiples non négatifs du PGCD (voir suggestion). Ex. 8 : identité par développement ; si A=2^a−1, B=2^b−1, C=2^(a−b)−1, A=2^bC+B et PGCD(2^b;B)=1, d'où PGCD(A;B)=PGCD(C;B) ; PGCD(4095;255)=15 ; généralisation 2^PGCD(a;b)−1.
- Fiche 2 ex. 1 : Gauss donne 7∣n ; 5x=8y donne (8k;5k) ; divisibilité par 36, contre-exemple 12 pour 24. Ex. 2 : inverse 7 et x≡8 [10] ; inverse 3 et x≡6 [7]. Ex. 3 : (7+16k;10+23k), (21+16k;30+23k), impossible pour 6x+9y=5. Ex. 4 : inverse de 35 modulo 47 égal à −4, donc x≡15 [47] pour 35x≡8 ; 6x≡4 [9] impossible ; 6x≡3 [9] donne x≡2 [3]. Ex. 5 : 1,5,7,11, chacun son propre inverse ; équivalence entre existence d'inverse modulo n et PGCD(a;n)=1 grâce à Bézout. Ex. 6 : x≡2 [21], k≡1 [5], x=105m+23, m≥0 dans le problème ; 233. Ex. 7 : au+bv=1 implique a²u²+b(2auv+bv²)=1 ; si nb²=a², b divise a² et PGCD(a²;b)=1, b=1 ; √n rationnel ssi n est un carré parfait. Ex. 8 : MATHS→LFICB ; inverse de 7 modulo 26 =15, x≡15y+3 [26] ; YHUZ→ZERO ; 13 non inversible (A et C ont le même code), 12 multiplicateurs inversibles entre 1 et 25. Ex. 9 : bezout(23,16)=(1,7,−10), 161−160=1. Ex. 10 : bezout(35,47)=(1,−4,3), inverse 43, solution x≡39 [47] à 35x≡2, et inverse(a,n) retourne u modulo n si r=1, None sinon pour n≥2 ; tests directs des résultats du programme conformes.
- Applications 1–6 : PGCD 12 ; (−3;5), 1×(2n+1)−2n=1 ; (4k;7k) ; inverse 3 de 4 modulo 11 ; x≡4 [11].
- Autoévaluation et Je fais le point Q1–8 : PGCD 6 ; (4;−5), 1×(3n+1)−3n=1 ; 5∣n ; (10k;3k) ; inverse 5 ; x≡8 [9] ; bezout(17,5)=(1,−2,7), inverse de 5 modulo 17 égal à 7.
- L'essentiel : PGCD 12 ; (3;−4), identité 2n+1−2n=1 ; 9∣n ; (8k;5k) ; inverse 4 ; x≡9 [11] ; bezout(26,7)=(1,3,−11), inverse 15. Renvois cohérents.

**Contrôle visuel :** activité p. 1 : rectangle 21×15 avec un carré 15×15, deux carrés 6×6 et deux carrés 3×3 dans le rectangle résiduel, dimensions et proportions visuellement justes. Cours p. 2 et corrigés p. 3, 5, 7, 8 : tableaux d'Euclide, de restes, de Bézout et de chiffrement, code avec indentation, colonnes et valeurs contrôlés ; pas de décalage de lignes ou de codage géométrique erroné relevé. Toutes les autres pages inspectées.

## Bilan

3 erreurs certaines (TLEC11-01, TLEC11-02, TLEE03-01), 10 suggestions facultatives (2 par chapitre pour TleC11, TleE01 et TleE02 ; 4 pour TleE03). Aucun autre résultat faux ni figure erronée constatés parmi les documents ouverts. Les deux chapitres TleE01 et TleE02 n'ont pas d'erreur certaine. Aucun fichier de `main` n'a été modifié.

FIN DU RAPPORT
