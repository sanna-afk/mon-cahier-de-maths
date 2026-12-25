# Lecture en texte : sujets-bac/Tle-specialite

Fabriqué par Claude à partir de `main`, sans relecture ni avis. Limites : voir `lecture/LISEZMOI.md`.

## sujets-bac/Tle-specialite/sujet1-corrige.pdf

Identifiant Git du fichier : `fbe462bed80bf09585c4b1e7f1c44cb99ee21eb1`

### Page 1 sur 6

```text
                                Corrigé du sujet d'entraînement n° 1
                      Épreuve de spécialité mathématiques : terminale générale
                                         Durée : 4 heures. Calculatrice autorisée. Total : 20 points.
          Sujet original, écrit pour s'entraîner au format de l'épreuve. Ce n'est pas un sujet officiel du baccalauréat.

  Barème proposé pour s'entraîner. Les 2 points de maîtrise de la langue sont pris ici sur les exercices : les
  textes officiels ne précisent pas leur répartition.

Exercice 1 (5 points) : Contrôle de qualité
Partie A : un capteur choisi au hasard
  1.      L'énoncé donne P(A) = 0,4, P(B) = 0,6, PA(D) = 0,05 et PB(D) = 0,02.                                      0,75 point

          Les événements A et B forment une partition de l'univers. J'utilise la formule des probabilités
          totales.
              P(D) = P(A) × PA(D) + P(B) × PB(D)
              P(D) = 0,4 × 0,05 + 0,6 × 0,02
              P(D) = 0,02 + 0,012
              P(D) = 0,032

  2.                  P(A ∩ D)                                                                                       0,5 point
              PD(A) =
                        P(D)
                       0,02
              PD(A) =        = 0,625
                      0,032
          Un capteur défectueux vient de l'atelier A avec la probabilité 0,625.

Partie B : un lot de 50 capteurs
  1.      On répète 50 fois, de façon identique et indépendante, une épreuve de Bernoulli. Le     0,5 point
          succès est « le capteur est défectueux », de probabilité 0,032. X compte le nombre de succès.
          X suit la loi binomiale de paramètres n = 50 et p = 0,032.

  2.          P(X = 0) = 0,96850                                                                                    0,75 point

              P(X = 0) ≈ 0,197
          Avec la calculatrice, P(X ≤ 2) ≈ 0,785.
          La probabilité que le lot contienne au plus 2 capteurs défectueux est d'environ 0,785.

  3.      L'événement contraire est « aucun capteur n'est défectueux ». Sa probabilité est                          0,75 point
          0,968n.
              1 − 0,968n > 0,99
              0,968n < 0,01
              n × ln(0,968) < ln(0,01)
          Je divise par ln(0,968), qui est négatif : le sens de l'inégalité change.
                       ln(0,01)
              n>
                      ln(0,968)
          Le quotient est environ égal à 141,6.
          Il faut prélever au moins 142 capteurs.

Partie C : estimer la proportion de capteurs défectueux
  1.      Fn est la moyenne d'un échantillon de taille n de la loi de Bernoulli de paramètre                         0,5 point
          0,032. Cette loi a pour espérance 0,032 et pour variance 0,032 × 0,968 = 0,030976.
              E(Fn) = 0,032
                             0,030976
              V(Fn) =
                                 n

Terminale spécialité – corrigé 1 – Sanae GASMI                                                                        Page 1 sur 6
```

### Page 2 sur 6

```text
  2.      J'applique l'inégalité de concentration avec δ = 0,02.                                     0,75 point

                                       0,030976
              P(|Fn − 0,032| ≥ 0,02) ≤
                                       n × 0,02²
                                       77,44
              P(|Fn − 0,032| ≥ 0,02) ≤
                                         n
                                        77,44
          Il suffit donc que                  ≤ 0,05.
                                          n
                      77,44
              n≥
                      0,05
              n ≥ 1 548,8
          Un échantillon de 1 549 capteurs convient.

   Maîtrise de la langue et rédaction : 0,5 point. Vocabulaire précis, raisonnement ordonné.

Exercice 2 (5 points) : Un tétraèdre dans l'espace
  1.                  0−3                        −3                                                    0,5 point

              AB      1 − 0 donc AB              1
                      0−1                        −1
                      1−3                        −2
              AC      1 − 0 donc AC              1
                      1−1                        0
          La troisième coordonnée de AC est nulle et celle de AB ne l'est pas. Si AB et AC étaient
          colinéaires, il existerait un réel k tel que AC = kAB. On aurait k = 0, puis AC = 0, ce qui est faux.
          Les points A, B et C ne sont pas alignés : ils définissent un plan.

  2.          n · AB = 1 × (−3) + 2 × 1 + (−1) × (−1) = 0                                            0,75 point

              n · AC = 1 × (−2) + 2 × 1 + (−1) × 0 = 0
          n est orthogonal à deux vecteurs non colinéaires du plan (ABC). Le vecteur n est normal au
          plan (ABC).
          Le plan a donc une équation de la forme 𝑥 + 2y − z + d = 0. Le point B(0 ; 1 ; 0) appartient au
          plan :
              0+2×1−0+d=0
              d = −2
          Une équation du plan (ABC) est 𝑥 + 2y − z − 2 = 0.

  3.                                                               1                                   0,5 point
          Δ passe par D(4 ; 5 ; 0) et a pour vecteur directeur n   2 .
                                                                   −1
             𝑥=4+t
             y = 5 + 2t avec t réel
             z = −t

  4.      H est le point d'intersection de Δ et du plan (ABC). Je remplace 𝑥, y et z par leurs           1 point
          expressions dans l'équation du plan.
              (4 + t) + 2(5 + 2t) − (−t) − 2 = 0
              6t + 12 = 0
              t = −2
          Alors 𝑥H = 4 − 2 = 2, yH = 5 − 4 = 1 et zH = 2.
          Le point H a pour coordonnées (2 ; 1 ; 2).
              DH = (2 − 4)² + (1 − 5)² + (2 − 0)²
              DH = 24 = 2 6
          La distance du point D au plan (ABC) est 2 6.

Terminale spécialité – corrigé 1 – Sanae GASMI                                                         Page 2 sur 6
```

### Page 3 sur 6

```text
  5.a)           AB · AC = (−3) × (−2) + 1 × 1 + (−1) × 0 = 7                                    0,75 point

                 AB = 9 + 1 + 1 = 11
                 AC = 4 + 1 + 0 = 5
             Je note α la mesure de l'angle BAC.
                               7        7
                 cos(α) =            =
                             11 × 5     55
                                49    6
                 sin²(α) = 1 −     =
                                55   55
                                                                         6
             L'angle d'un triangle a un sinus positif, donc sin(α) =        .
                                                                         55
                                                 1
             L'aire du triangle ABC est            × AB × AC × sin(α).
                                                 2
                  1                     6    6
                    × 55 ×                 =
                  2                     55   2
                                                             6
             L'aire du triangle ABC est égale à                .
                                                             2

  5.b)       Je prends le triangle ABC comme base. La hauteur associée est DH = 2 6.              0,5 point

                    1    6
                 V=   ×    ×2 6
                    3    2
                    1
                 V=   ×6
                    3
             Le volume du tétraèdre ABCD est 2 unités de volume.

  6.          u · n = 1 × 1 + 0 × 2 + 1 × (−1) = 0                                                0,5 point

          Le vecteur u est orthogonal au vecteur normal n, donc d est parallèle au plan (ABC).
          De plus, DH = 2 6 n'est pas nul, donc D n'appartient pas au plan (ABC).
          La droite d est strictement parallèle au plan (ABC).

   Maîtrise de la langue et rédaction : 0,5 point. Vocabulaire précis, raisonnement ordonné.

Exercice 3 (6 points) : Étude d'une fonction avec un logarithme
  1.      Par croissances comparées, 𝑥 ln(𝑥) tend vers 0 quand 𝑥 tend vers 0. De plus, 2𝑥 tend   0,75 point
          vers 0.
               lim f(𝑥) = 0
              𝑥→0
          En +∞, je factorise : f(𝑥) = 𝑥(2 − ln(𝑥)).
          𝑥 tend vers +∞ et 2 − ln(𝑥) tend vers −∞. Par produit :
                lim f(𝑥) = −∞
              𝑥 → +∞

Terminale spécialité – corrigé 1 – Sanae GASMI                                                    Page 3 sur 6
```

### Page 4 sur 6

```text
  2.      Je dérive le produit 𝑥 ln(𝑥).                                                                    1 point

                                                 1
              f′(𝑥) = 2 − (1 × ln(𝑥) + 𝑥 ×         )
                                                 𝑥
              f′(𝑥) = 2 − ln(𝑥) − 1
              f′(𝑥) = 1 − ln(𝑥)
          f′(𝑥) > 0 équivaut à ln(𝑥) < 1, c'est-à-dire à 𝑥 < e.
              f(e) = 2e − e × ln(e) = e

                                                  x          0           e       +∞

                                                 f′(x)               +   0   −
                                                                         e
                                                 f(x)
                                                                 0               −∞

          f est strictement croissante sur ]0 ; e], puis strictement décroissante sur [e ; +∞[.
          Son maximum est e.

  3.      Sur ]0 ; e], f est continue et strictement croissante. Sa limite en 0 est 0 et f(e) = e. Le      1 point
          nombre 1 est compris entre 0 et e.
          D'après le corollaire du théorème des valeurs intermédiaires, l'équation f(𝑥) = 1 a une unique
          solution α dans ]0 ; e].
          Sur [e ; +∞[, f est continue et strictement décroissante. f(e) = e et sa limite en +∞ est −∞. Le
          nombre 1 est inférieur à e.
          D'après le même corollaire, l'équation f(𝑥) = 1 a une unique solution β dans [e ; +∞[.
          f(e) = e ≠ 1, donc α et β sont différents de e. L'équation f(𝑥) = 1 a exactement deux
          solutions, α et β, avec α < e < β.

  4.      Avec la calculatrice, f(6,30) ≈ 1,005 et f(6,31) ≈ 0,996. f est décroissante sur              0,25 point
          [e ; +∞[.
              6,30 < β < 6,31

  5.                          1                                                                          0,5 point
              f″(𝑥) = −
                              𝑥
          Pour tout 𝑥 > 0, f″(𝑥) < 0.
          La fonction f est concave sur ]0 ; +∞[.

  6.          f(1) = 2 − 1 × ln(1) = 2                                                                  0,75 point

              f′(1) = 1 − ln(1) = 1
          La tangente a pour équation y = 1 × (𝑥 − 1) + 2. Son équation réduite est y = 𝑥 + 1.
          f est concave, donc 𝒞 est en dessous de toutes ses tangentes. Pour tout 𝑥 > 0 :
              2𝑥 − 𝑥 ln(𝑥) ≤ 𝑥 + 1
              𝑥 ln(𝑥) ≥ 𝑥 − 1
          Je divise par 𝑥, qui est strictement positif.
                                                  1
          Pour tout 𝑥 > 0, ln(𝑥) ≥ 1 −                   .
                                                  𝑥

Terminale spécialité – corrigé 1 – Sanae GASMI                                                           Page 4 sur 6
```

### Page 5 sur 6

```text
  7.                                                                      1               𝑥²                          0,75 point
          Je pose u(𝑥) = ln(𝑥) et v′(𝑥) = 𝑥. Alors u′(𝑥) =                et v(𝑥) =        . Ces fonctions sont
                                                                          𝑥               2
          dérivables et leurs dérivées sont continues sur [1 ; e²].
                                                      e²
                                           𝑥² ln(𝑥)                  𝑥
               ∫ 𝑥 ln(𝑥)d𝑥 =
                   e²
                                                               ∫  2 d𝑥
                                                                e²
                                                           −
                 1                               2              1
                                                      1
                                                                     e²
                                e⁴                             𝑥²
               ∫
                   e²
                   𝑥 ln(𝑥)d𝑥 =    ×2−0−
                 1              2                               4
                                                                     1
                                       e⁴ − 1
               ∫
                   e²
                     𝑥 ln(𝑥)d𝑥 = e⁴ −
                 1                        4
                                    3e⁴ + 1
               ∫
                  e²
                      𝑥 ln(𝑥)d𝑥 =
                 1                     4

  8.      Pour 𝑥 dans [1 ; e²], ln(𝑥) ≤ 2, donc f(𝑥) = 𝑥(2 − ln(𝑥)) ≥ 0. L'aire est l'intégrale de f de                0,5 point
          1 à e².

               ∫ f(𝑥)d𝑥 = ∫ 2𝑥 d𝑥 − ∫ 𝑥 ln(𝑥)d𝑥
                   e²                 e²                  e²
                 1                    1               1
                                     3e⁴ + 1
               ∫ f(𝑥)d𝑥 = (e⁴ − 1) − 4
                   e²
                 1

                                    e⁴ − 5
               ∫ f(𝑥)d𝑥 =
                   e²
                 1                     4
                              e⁴ − 5
          L'aire est                 unités d'aire, soit environ 12,40 u.a.
                                 4

   Maîtrise de la langue et rédaction : 0,5 point. Vocabulaire précis, raisonnement ordonné.

Exercice 4 (4 points) : Vrai ou faux
  1.      L'ordre ne compte pas et on ne peut pas choisir deux fois la même personne : je                             0,75 point
          compte des combinaisons.
          Nombre total d'équipes :
                12   12 × 11 × 10
                   =              = 220
                3     3×2×1
          Nombre d'équipes sans joueuse :
                7   7×6×5
                  =       = 35
                3   3×2×1
              220 − 35 = 185
          L'affirmation 1 est vraie.

  2.      Les solutions de (E) sont les fonctions 𝑥 ↦ C e−2𝑥 + 3, où C est un réel.                                      1 point

          En effet, la solution constante vérifie 0 = −2y + 6, donc y = 3.
          La condition f(0) = 1 donne :
              C e0 + 3 = 1
              C = −2
          J'obtiens f(𝑥) = 3 − 2e−2𝑥. L'affirmation 2 est vraie.

Terminale spécialité – corrigé 1 – Sanae GASMI                                                                         Page 5 sur 6
```

### Page 6 sur 6

```text
  3.      Pour tout entier naturel n, −1 ≤ (−1)n ≤ 1 et n + 1 > 0, donc :                                     0,75 point

               3n − 1        3n + 1
                      ≤ un ≤
               n+1           n+1
          Pour n ≥ 1, je divise le numérateur et le dénominateur par n.
                                        1
                                 3−
               3n − 1                   n
                      =
               n+1                      1
                                 1+
                                        n
                                                                                      3n + 1
          Cette expression tend vers 3 quand n tend vers +∞. De même,                        tend vers 3.
                                                                                      n+1
          D'après le théorème des gendarmes, la suite (un) converge vers 3. L'affirmation 3 est fausse.

  4.                                                  1                      π    π                                 1 point
          Sur [−π ; π], l'équation cos(𝑥) =             a deux solutions : −   et   .
                                                      2                      3    3
                                                                                                            1
          La fonction cos est croissante sur [−π ; 0] et décroissante sur [0 ; π]. Donc cos(𝑥) ≤              quand 𝑥
                                                                                                            2
                                      π             π
          est dans [−π ; −              ] ou dans [   ; π].
                                      3             3
                                                                                                            1
          Par exemple, 0 est dans l'intervalle proposé, mais cos(0) = 1, qui est plus grand que               .
                                                                                                            2

                                                                       J    π/3

                                                                   O       1/2    I

                                                                           −π/3

                                                                                                     π
          L'affirmation 4 est fausse. L'ensemble des solutions est la réunion de [−π ; −               ] et de
                                                                                                     3
              π
          [     ; π].
              3

   Maîtrise de la langue et rédaction : 0,5 point. Vocabulaire précis, raisonnement ordonné.

Terminale spécialité – corrigé 1 – Sanae GASMI                                                                    Page 6 sur 6
```

## sujets-bac/Tle-specialite/sujet1-enonce.pdf

Identifiant Git du fichier : `80000ce4e7da310e5eae55ef0e7f1ac8c7bc342d`

### Page 1 sur 3

```text
                                               Sujet d'entraînement n° 1
                      Épreuve de spécialité mathématiques : terminale générale
                                         Durée : 4 heures. Calculatrice autorisée. Total : 20 points.
          Sujet original, écrit pour s'entraîner au format de l'épreuve. Ce n'est pas un sujet officiel du baccalauréat.

  Le sujet comporte quatre exercices indépendants. La clarté des explications et la qualité de la rédaction
  comptent dans la note : 2 points sur 20 portent sur la maîtrise de la langue.

Exercice 1 (5 points) : Contrôle de qualité
Une usine fabrique des capteurs dans deux ateliers. L'atelier A produit 40 % des capteurs et l'atelier B
produit les autres. 5 % des capteurs de l'atelier A et 2 % des capteurs de l'atelier B sont défectueux.

Partie A : un capteur choisi au hasard
On choisit au hasard un capteur dans la production. On note A l'événement « le capteur vient de
l'atelier A », B l'événement « le capteur vient de l'atelier B » et D l'événement « le capteur est
défectueux ».
1.      Démontrer que P(D) = 0,032.

2.      Le capteur choisi est défectueux. Calculer la probabilité qu'il vienne de l'atelier A.

Partie B : un lot de 50 capteurs
On prélève au hasard un lot de 50 capteurs. La production est assez grande pour assimiler ce
prélèvement à un tirage avec remise. On note X la variable aléatoire qui donne le nombre de capteurs
défectueux du lot.
1.      Justifier que X suit une loi binomiale. Préciser ses paramètres.

2.      Calculer P(X = 0) et P(X ≤ 2). Arrondir à 0,001 près. Interpréter la seconde probabilité.

3.      On prélève maintenant n capteurs. À partir de quelle valeur de n la probabilité d'obtenir au moins
        un capteur défectueux dépasse-t-elle 0,99 ?

Partie C : estimer la proportion de capteurs défectueux
On prélève n capteurs, toujours avec les mêmes hypothèses. On note Fn la fréquence des capteurs
défectueux dans cet échantillon.
1.      Donner l'espérance et la variance de Fn.

2.      À l'aide de l'inégalité de concentration, déterminer une taille d'échantillon n pour laquelle
        P(|Fn − 0,032| ≥ 0,02) ≤ 0,05.

Exercice 2 (5 points) : Un tétraèdre dans l'espace
L'espace est muni d'un repère orthonormé. On considère les points A(3 ; 0 ; 1), B(0 ; 1 ; 0), C(1 ; 1 ; 1)
et D(4 ; 5 ; 0).
1.      Montrer que les points A, B et C définissent un plan.

2.                                              1
        Montrer que le vecteur n                2 est normal au plan (ABC). En déduire une équation cartésienne de
                                                −1
        ce plan.

3.      Donner une représentation paramétrique de la droite Δ passant par D et orthogonale au plan
        (ABC).

4.      Déterminer les coordonnées du point H, projeté orthogonal de D sur le plan (ABC). En déduire la
        distance du point D au plan (ABC).

Terminale spécialité – sujet 1 – Sanae GASMI                                                                          Page 1 sur 3
```

### Page 2 sur 3

```text
5.      On s'intéresse au tétraèdre ABCD.

     a)                                                                                           6
           Calculer AB · AC, AB et AC. En déduire que l'aire du triangle ABC est égale à            .
                                                                                                  2

     b) Calculer le volume du tétraèdre ABCD.

6.                                                                                   1
        On considère la droite d passant par D et de vecteur directeur u             0 . Montrer que d est
                                                                                     1
        strictement parallèle au plan (ABC).

Exercice 3 (6 points) : Étude d'une fonction avec un logarithme
On considère la fonction f définie sur ]0 ; +∞[ par f(𝑥) = 2𝑥 − 𝑥 ln(𝑥). On note 𝒞 sa courbe
représentative dans un repère orthonormé, tracée ci-dessous.

                                               4

                                               3
                                                               𝒞

                                               2

                                               1

                                               0   1   2   3       4        5   6   7     8

                                           −1

                                           −2

1.      Déterminer les limites de f en 0 et en +∞.

2.      Montrer que, pour tout 𝑥 > 0, f′(𝑥) = 1 − ln(𝑥). Dresser le tableau de variations de f.

3.      Démontrer que l'équation f(𝑥) = 1 admet exactement deux solutions α et β, avec α < e < β.

4.      Donner un encadrement de β d'amplitude 0,01.

5.      Étudier la convexité de f sur ]0 ; +∞[.

6.      Déterminer l'équation réduite de la tangente à 𝒞 au point d'abscisse 1. En déduire que, pour tout
                          1
        𝑥 > 0, ln(𝑥) ≥ 1 − .
                                       𝑥
7.
                                                                       ∫ 𝑥 ln(𝑥)d𝑥 = 3e⁴4+ 1 .
                                                                        e²
        À l'aide d'une intégration par parties, montrer que
                                                                        1

8.      En déduire l'aire exacte, en unités d'aire, du domaine situé entre 𝒞, l'axe des abscisses et les
        droites d'équations 𝑥 = 1 et 𝑥 = e².

Terminale spécialité – sujet 1 – Sanae GASMI                                                                 Page 2 sur 3
```

### Page 3 sur 3

```text
Exercice 4 (4 points) : Vrai ou faux
Pour chaque affirmation, dire si elle est vraie ou fausse. Justifier la réponse. Une réponse sans
justification ne rapporte aucun point.
1.      Un club compte 5 joueuses et 7 joueurs. On choisit une équipe de 3 personnes dans ce club.
        Affirmation 1 : « Il y a 185 équipes possibles qui comportent au moins une joueuse. »

2.      On considère l'équation différentielle (E) : y′= −2y + 6.
        Affirmation 2 : « La solution f de (E) telle que f(0) = 1 est définie sur ℝ par f(𝑥) = 3 − 2e−2𝑥. »

3.                                                  3n + (−1)n
        Pour tout entier naturel n, on pose un =               .
                                                      n+1
        Affirmation 3 : « La suite (un) n'a pas de limite. »

4.                                             1
        On considère l'inéquation cos(𝑥) ≤       sur l'intervalle [−π ; π].
                                               2
                                                               π   π
        Affirmation 4 : « L'ensemble des solutions est [−        ;   ]. »
                                                               3   3

                                                    Fin du sujet

Terminale spécialité – sujet 1 – Sanae GASMI                                                          Page 3 sur 3
```

## sujets-bac/Tle-specialite/sujet2-corrige.pdf

Identifiant Git du fichier : `967966916ad11b05cac1dc30c05715388caf3060`

### Page 1 sur 5

```text
                                Corrigé du sujet d'entraînement n° 2
                      Épreuve de spécialité mathématiques : terminale générale
                                         Durée : 4 heures. Calculatrice autorisée. Total : 20 points.
          Sujet original, écrit pour s'entraîner au format de l'épreuve. Ce n'est pas un sujet officiel du baccalauréat.

  Barème proposé pour s'entraîner. Les 2 points de maîtrise de la langue sont pris ici sur les exercices : les
  textes officiels ne précisent pas leur répartition.

Exercice 1 (5 points) : Une suite définie par récurrence
  1.          u1 = 3 × 0 + 4 = 2                                                                                    0,25 point

              u2 = 3 × 2 + 4 = 10

  2.      Soit P(n) la propriété : « 0 ≤ un ≤ un + 1 ≤ 4 ».                                                         1,25 point

          Initialisation. u0 = 0 et u1 = 2. J'ai bien 0 ≤ 0 ≤ 2 ≤ 4, donc P(0) est vraie.
          Hérédité. Soit k un entier naturel tel que P(k) est vraie : 0 ≤ uk ≤ uk + 1 ≤ 4. Je montre que
          P(k + 1) est vraie.
              0 ≤ 3uk ≤ 3uk + 1 ≤ 12
              4 ≤ 3uk + 4 ≤ 3uk + 1 + 4 ≤ 16
          La fonction racine carrée est croissante sur [0 ; +∞[, donc elle conserve l'ordre.
              2 ≤ 3uk + 4 ≤ 3uk + 1 + 4 ≤ 4
          J'obtiens 2 ≤ uk + 1 ≤ uk + 2 ≤ 4, donc 0 ≤ uk + 1 ≤ uk + 2 ≤ 4 : P(k + 1) est vraie.
          Conclusion : pour tout entier naturel n, 0 ≤ un ≤ un + 1 ≤ 4.

  3.      D'après la question 2, la suite (un) est croissante et majorée par 4.                                      0,5 point

          D'après le théorème de convergence monotone, la suite (un) converge.

  4.      Je note L la limite de (un). Comme 0 ≤ un ≤ 4 pour tout n, j'ai 0 ≤ L ≤ 4.                                0,75 point

          La fonction 𝑥 ↦ 3𝑥 + 4 est continue sur [0 ; 4]. La limite L vérifie donc L = 3L + 4.
              L² = 3L + 4
              L² − 3L − 4 = 0
              Δ = (−3)² − 4 × 1 × (−4) = 25
                                                              3−5         3+5
          Les solutions de cette équation sont                    = −1 et     = 4. Or L ≥ 0.
                                                               2           2
          La suite (un) converge vers 4.

  5.a)       Je multiplie le numérateur et le dénominateur par la quantité conjuguée                                0,75 point
             4 + 3un + 4, qui est strictement positive.
                              (4 − 3un + 4)(4 + 3un + 4)
                 4 − un + 1 =
                                      4 + 3un + 4
                              16 − (3un + 4)
                 4 − un + 1 =
                               4 + 3un + 4
                                12 − 3un
                 4 − un + 1 =
                              4 + 3un + 4
                                 3(4 − un)
                 4 − un + 1 =
                               4 + 3un + 4
             Comme un ≥ 0, j'ai 3un + 4 ≥ 2, donc le dénominateur est supérieur ou égal à 6. De plus,
             3(4 − un) ≥ 0.
                              3(4 − un)
                 4 − un + 1 ≤
                                  6
                               1
                 4 − un + 1 ≤    (4 − un)
                               2

Terminale spécialité – corrigé 2 – Sanae GASMI                                                                        Page 1 sur 5
```

### Page 2 sur 5

```text
  5.b)       0 < 0,5 < 1, donc (0,5)n tend vers 0 quand n tend vers +∞. Alors 4 × (0,5)n tend       0,5 point
             aussi vers 0.
             D'après le théorème des gendarmes, 4 − un tend vers 0.
             La suite (un) converge vers 4.

  5.c)       Il suffit que 4 × (0,5)n ≤ 10−3, c'est-à-dire que 2n ≥ 4 000.                          0,5 point
                     11                     12
                 2        = 2 048 et 2           = 4 096
             À partir de n = 12, un est une valeur approchée de 4 à 10−3 près. Cette condition est
             suffisante : la précision peut être atteinte plus tôt.

   Maîtrise de la langue et rédaction : 0,5 point. Vocabulaire précis, raisonnement ordonné.

Exercice 2 (5 points) : Le refroidissement d'un thé
  1.                                                                                1              0,75 point
          Je cherche la solution constante : 0 = −0,05y + 1 donne y =                   = 20.
                                                                                   0,05
          Les solutions de y′= −0,05y sont les fonctions t ↦ C e−0,05t, où C est un réel.
          Les solutions de (E) sont les fonctions t ↦ C e−0,05t + 20, où C est un réel.

  2.      f est de la forme f(t) = C e−0,05t + 20, et f(0) = 85.                                    0,5 point

              C e0 + 20 = 85
              C = 65
          Pour tout t ≥ 0, f(t) = 65e−0,05t + 20.

  3.          f′(t) = 65 × (−0,05)e−0,05t = −3,25e−0,05t                                         0,75 point

          Pour tout t ≥ 0, f′(t) < 0. La fonction f est strictement décroissante sur [0 ; +∞[.
          −0,05t tend vers −∞ quand t tend vers +∞, donc e−0,05t tend vers 0.
                lim f(t) = 20
              t → +∞
          À long terme, la température du thé se rapproche de celle de la pièce, 20 °C.

  4.                                                                                               0,75 point
              65e−0,05t + 20 ≤ 40
                                20
              e−0,05t ≤
                                65
                                     4
              −0,05t ≤ ln(              )
                                     13
          Je divise par −0,05, qui est négatif : le sens de l'inégalité change.
                           4
              t ≥ −20 ln(     )
                          13
                         13
              t ≥ 20 ln(    )
                         4
                                                   13
          Il faut attendre 20 ln(                     ) minutes, soit environ 24 minutes.
                                                    4

  5.      La température moyenne est la valeur moyenne de f sur [0 ; 20]. Une primitive de f est      1 point
          la fonction F définie par F(t) = −1 300e−0,05t + 20t.
                                                                            20
               1                            1
                      ∫ f(t)dt = 20 −1 300e
                          20                               −0,05t
                                                                    + 20t
               20         0                                                 0
               1                         1
                      ∫
                          20
                               f(t)dt =    (−1 300e−1 + 400 + 1 300)
               20         0              20
               1
                      ∫ f(t)dt = 85 − 65e
                          20                         −1
               20         0

          La température moyenne est 85 − 65e−1 degrés Celsius, soit environ 61 °C.

Terminale spécialité – corrigé 2 – Sanae GASMI                                                      Page 2 sur 5
```

### Page 3 sur 5

```text
  6.a)       La variable T vaut 85 au départ. La boucle est exécutée 2 fois, avec h = 1.                    0,5 point

             Premier passage :
                   85 + 1 × (−0,05 × 85 + 1) = 85 − 3,25 = 81,75
             Second passage :
                   81,75 + 1 × (−0,05 × 81,75 + 1) = 81,75 − 3,0875 = 78,6625
             euler(1, 2) renvoie 78,6625.

  6.b)             f(2) = 65e−0,1 + 20                                                                     0,25 point

                   f(2) ≈ 78,81
             L'écart est d'environ 0,15 °C. Pour améliorer la précision, on prend un pas h plus petit
             et davantage d'étapes : par exemple euler(0.1, 20).

   Maîtrise de la langue et rédaction : 0,5 point. Vocabulaire précis, raisonnement ordonné.

Exercice 3 (5 points) : Section d'un cube
  1.      G a pour coordonnées (1 ; 1 ; 1).                                                                 0,5 point

          I est le milieu de [EF], avec E(0 ; 0 ; 1) et F(1 ; 0 ; 1). J est le milieu de [BC], avec B(1 ; 0 ; 0) et
          C(1 ; 1 ; 0). K est le milieu de [DH], avec D(0 ; 1 ; 0) et H(0 ; 1 ; 1).
          I(0,5 ; 0 ; 1), J(1 ; 0,5 ; 0) et K(0 ; 1 ; 0,5).

  2.                                                                                                       0,75 point
                    0,5
              IJ    0,5 donc IJ = 0,25 + 0,25 + 1 = 1,5
                    −1
                     −0,5
              IK      1   donc IK = 0,25 + 1 + 0,25 = 1,5
                     −0,5
                     −1
              JK     0,5 donc JK = 1 + 0,25 + 0,25 = 1,5
                     0,5
          IJ = IK = JK. Le triangle IJK est équilatéral.

  3.                                 1                                                                         1 point
          Le vecteur AG              1 dirige la droite (AG).
                                     1
              AG · IJ = 0,5 + 0,5 − 1 = 0
              AG · IK = −0,5 + 1 − 0,5 = 0
          Les vecteurs IJ et IK dirigent le plan (IJK) et ne sont pas colinéaires, car IJK est un triangle
          équilatéral. La droite (AG) est orthogonale au plan (IJK).
          AG est normal au plan, qui a donc une équation de la forme 𝑥 + y + z + d = 0. Le point J
          appartient au plan :
              1 + 0,5 + 0 + d = 0
              d = −1,5
          Une équation du plan (IJK) est 𝑥 + y + z − 1,5 = 0.

Terminale spécialité – corrigé 2 – Sanae GASMI                                                               Page 3 sur 5
```

### Page 4 sur 5

```text
  4.                                                                              1                        1 point
          La droite (AG) passe par A(0 ; 0 ; 0) et a pour vecteur directeur AG    1 .
                                                                                  1
             𝑥=t
             y = t avec t réel
             z=t
          Je remplace dans l'équation du plan.
              t + t + t − 1,5 = 0
              t = 0,5
          Le point Ω a pour coordonnées (0,5 ; 0,5 ; 0,5). C'est le centre du cube.

  5.                                                     3         3 3                                  0,75 point
          Je prends IJK comme base. Son aire est           × 1,5 =     .
                                                         4          8
          La droite (AΩ) est orthogonale au plan (IJK) et Ω est dans ce plan, donc la hauteur est AΩ.
                                                    3   3
              AΩ = 0,25 + 0,25 + 0,25 =               =
                                                    4   2
                 1     3 3   3
              V=    ×      ×
                 3      8    2
                 9       3
              V=     =
                 48     16
                                                       3
          Le volume du tétraèdre AIJK est                .
                                                      16

  6.      Un point de l'arête [BF] a pour coordonnées (1 ; 0 ; z), avec z dans [0 ; 1]. Il appartient    0,5 point
          au plan (IJK) quand :
              1 + 0 + z − 1,5 = 0
              z = 0,5
          Le point d'intersection a pour coordonnées (1 ; 0 ; 0,5).
          Le plan (IJK) coupe l'arête [BF] en son milieu.

   Maîtrise de la langue et rédaction : 0,5 point. Vocabulaire précis, raisonnement ordonné.

Exercice 4 (5 points) : Un jeu de jetons
Partie A : trois jetons tirés en même temps
  1.      Un tirage est une combinaison de 3 jetons parmi 10.                                           0,25 point

                10   10 × 9 × 8
                   =            = 120
                3    3×2×1
          Il y a 120 tirages possibles.

  2.      Il faut un jeton de chaque sorte. D'après le principe multiplicatif, il y a 5 × 3 × 2 = 30     0,5 point
          tirages favorables.
               30    1
                   =
               120   4
                                             1
          La probabilité est                   .
                                             4

  3.      L'événement contraire est « aucun jeton ne porte le nombre 4 ». Les 3 jetons sont              0,5 point
          alors choisis parmi les 8 autres.
                8   8×7×6
                  =       = 56
                3   3×2×1
                      56    64    8
              1−          =     =
                      120   120   15
                                              8
          La probabilité est                    .
                                             15

Terminale spécialité – corrigé 2 – Sanae GASMI                                                           Page 4 sur 5
```

### Page 5 sur 5

```text
Partie B : des tirages répétés
  1.                                                                                             1 point
                                                 k          −2    1     4
                                                 P(X = k)   0,5   0,3   0,2

              E(X) = −2 × 0,5 + 1 × 0,3 + 4 × 0,2
              E(X) = −1 + 0,3 + 0,8
              E(X) = 0,1

  2.          E(X²) = 4 × 0,5 + 1 × 0,3 + 16 × 0,2 = 5,5                                       0,5 point

              V(X) = E(X²) − (E(X))²
              V(X) = 5,5 − 0,01
              V(X) = 5,49

  3.      S est la somme de 100 variables aléatoires indépendantes, de même loi que X.        0,75 point

              E(S) = 100 × E(X) = 100 × 0,1 = 10
          Les variables sont indépendantes, donc les variances s'ajoutent.
              V(S) = 100 × V(X) = 100 × 5,49 = 549

  4.      « S est strictement compris entre −40 et 60 » signifie |S − 10| < 50. L'événement   0,75 point
          contraire est |S − 10| ≥ 50.
                                 V(S)
              P(|S − 10| ≥ 50) ≤
                                 50²
                                  549
              P(|S − 10| ≥ 50) ≤
                                 2 500
              P(|S − 10| ≥ 50) ≤ 0,2196
              P(|S − 10| < 50) ≥ 1 − 0,2196
              P(|S − 10| < 50) ≥ 0,7804
          La probabilité que S soit strictement compris entre −40 et 60 est supérieure à 0,78.

  5.      D'après la loi des grands nombres, le gain moyen par tirage se rapproche de         0,25 point
          E(X) = 0,1 quand le nombre de tirages devient très grand.
          Oui, le jeu est favorable au joueur : il gagne en moyenne 10 centimes par tirage.

   Maîtrise de la langue et rédaction : 0,5 point. Vocabulaire précis, raisonnement ordonné.

Terminale spécialité – corrigé 2 – Sanae GASMI                                                 Page 5 sur 5
```

## sujets-bac/Tle-specialite/sujet2-enonce.pdf

Identifiant Git du fichier : `d82b2b1a2dfef374275436a01b6e81df64134ce3`

### Page 1 sur 3

```text
                                               Sujet d'entraînement n° 2
                      Épreuve de spécialité mathématiques : terminale générale
                                         Durée : 4 heures. Calculatrice autorisée. Total : 20 points.
          Sujet original, écrit pour s'entraîner au format de l'épreuve. Ce n'est pas un sujet officiel du baccalauréat.

  Le sujet comporte quatre exercices indépendants. La clarté des explications et la qualité de la rédaction
  comptent dans la note : 2 points sur 20 portent sur la maîtrise de la langue.

Exercice 1 (5 points) : Une suite définie par récurrence
On considère la suite (un) définie par u0 = 0 et, pour tout entier naturel n, un + 1 = 3un + 4.
1.      Calculer u1 et la valeur exacte de u2.

2.      Démontrer par récurrence que, pour tout entier naturel n, 0 ≤ un ≤ un + 1 ≤ 4.

3.      En déduire que la suite (un) converge.

4.      Déterminer la limite de la suite (un).

5.      On étudie maintenant la vitesse de convergence.

     a)                                                                           3(4 − un)
           Montrer que, pour tout entier naturel n, 4 − un + 1 =                            . En déduire que
                                                                                4 + 3un + 4
                                1
           4 − un + 1 ≤           (4 − un).
                                2

     b) On admet que, pour tout entier naturel n, 0 ≤ 4 − un ≤ 4 × (0,5)n. Retrouver ainsi la limite de la
        suite (un).

     c) Déterminer un entier n à partir duquel un est une valeur approchée de 4 à 10−3 près.

Exercice 2 (5 points) : Le refroidissement d'un thé
On verse un thé à 85 °C dans une pièce à 20 °C. On note f(t) la température du thé, en degrés Celsius,
t minutes après l'avoir versé. On admet que f est la solution sur [0 ; +∞[ de l'équation différentielle
(E) : y′= −0,05y + 1, avec f(0) = 85.
1.      Résoudre l'équation différentielle (E).

2.      En déduire que, pour tout t ≥ 0, f(t) = 65e−0,05t + 20.

3.      Étudier le sens de variation de f sur [0 ; +∞[ et déterminer sa limite en +∞. Interpréter cette
        limite.

4.      On peut boire le thé quand sa température est inférieure ou égale à 40 °C. Combien de temps
        faut-il attendre ? Donner la valeur exacte, puis l'arrondi à la minute près.

5.      Calculer la température moyenne du thé pendant les 20 premières minutes. Donner la valeur
        exacte, puis l'arrondi au degré près.

6.      On applique la méthode d'Euler avec la fonction Python suivante.
           def euler(h, n):
               T = 85
               for k in range(n):
                   T = T + h * (-0.05 * T + 1)
               return T

     a) Calculer à la main la valeur renvoyée par euler(1, 2).

     b) Comparer ce résultat à f(2). Comment améliorer la précision de cette méthode ?

Terminale spécialité – sujet 2 – Sanae GASMI                                                                          Page 1 sur 3
```

### Page 2 sur 3

```text
Exercice 3 (5 points) : Section d'un cube
On considère un cube ABCDEFGH d'arête 1. On note I le milieu de [EF], J le milieu de [BC] et K le milieu
de [DH]. L'espace est muni du repère orthonormé (A ; AB, AD, AE).

                                                   H                  G

                                                       I
                                               E
                                                   K        F

                                                   D
                                                                      C

                                                                 J
                                               A            B

1.      Donner les coordonnées des points G, I, J et K.

2.      Démontrer que le triangle IJK est équilatéral.

3.      Montrer que la droite (AG) est orthogonale au plan (IJK). En déduire une équation cartésienne du
        plan (IJK).

4.      Déterminer une représentation paramétrique de la droite (AG), puis les coordonnées du point
        d'intersection Ω de la droite (AG) et du plan (IJK).

5.      Calculer le volume du tétraèdre AIJK. On rappelle que l'aire d'un triangle équilatéral de côté c est
                  3
        égale à      c².
                  4

6.      Montrer que le plan (IJK) coupe l'arête [BF] en son milieu.

Terminale spécialité – sujet 2 – Sanae GASMI                                                         Page 2 sur 3
```

### Page 3 sur 3

```text
Exercice 4 (5 points) : Un jeu de jetons
Un sac contient 10 jetons indiscernables au toucher : 5 jetons portent le nombre −2, 3 jetons portent
le nombre 1 et 2 jetons portent le nombre 4.

Partie A : trois jetons tirés en même temps
On tire simultanément et au hasard trois jetons du sac.
1.      Combien y a-t-il de tirages possibles ?

2.      Calculer la probabilité que les trois jetons portent trois nombres différents.

3.      Calculer la probabilité d'obtenir au moins un jeton portant le nombre 4.

Partie B : des tirages répétés
Un joueur tire un jeton au hasard, note le nombre inscrit, puis remet le jeton dans le sac. Ce nombre
est son gain en euros : un nombre négatif est une perte. On note X la variable aléatoire égale à ce
gain.
1.      Donner la loi de probabilité de X. Calculer son espérance.

2.      Montrer que la variance de X est égale à 5,49.

3.      Le joueur répète 100 fois ce tirage, de façon indépendante. On note S son gain total. Calculer
        l'espérance et la variance de S.

4.      À l'aide de l'inégalité de Bienaymé-Tchebychev, montrer que la probabilité que S soit strictement
        compris entre −40 et 60 est supérieure à 0,78.

5.      Ce jeu est-il favorable au joueur à long terme ? Justifier.

                                                   Fin du sujet

Terminale spécialité – sujet 2 – Sanae GASMI                                                       Page 3 sur 3
```

## sujets-bac/Tle-specialite/sujet3-corrige.pdf

Identifiant Git du fichier : `624a8506ad00f0cd40f81cca48dce6acd2cb2fc7`

### Page 1 sur 5

```text
                                Corrigé du sujet d'entraînement n° 3
                       Épreuve de spécialité mathématiques : terminale générale
                                            Durée : 4 heures. Calculatrice interdite. Total : 20 points.
          Sujet original, écrit pour s'entraîner au format de l'épreuve. Ce n'est pas un sujet officiel du baccalauréat.

  Barème proposé pour s'entraîner. Les 2 points de maîtrise de la langue sont pris ici sur les exercices : les
  textes officiels ne précisent pas leur répartition.

Exercice 1 (6 points) : Étude d'une fonction avec une exponentielle
  1.      Pour tout réel 𝑥, −𝑥 est aussi un réel et :                                                                0,5 point
                                    −(−𝑥)²/2           −𝑥²/2
              f(−𝑥) = −𝑥 e                       = −𝑥 e        = −f(𝑥)
          La fonction f est impaire. La courbe 𝒞 est symétrique par rapport à l'origine du
          repère.

  2.           2        𝑥²                   2𝑥² −𝑥²/2                                                              0,75 point
                   ×          e−𝑥²/2 =           e     = 𝑥 e−𝑥²/2
               𝑥         2                   2𝑥
          C'est bien f(𝑥).
                               𝑥²
          Je pose X =                . Quand 𝑥 tend vers +∞, X tend vers +∞. Par croissances comparées, X e−X tend
                                2
                                      2
          vers 0. De plus,                  tend vers 0. Par produit :
                                      𝑥
                lim f(𝑥) = 0
              𝑥 → +∞

  3.      La dérivée de 𝑥 ↦ e−𝑥²/2 est 𝑥 ↦ −𝑥 e−𝑥²/2. Je dérive le produit.                                             1 point
                                    −𝑥²/2                 −𝑥²/2
              f′(𝑥) = 1 × e    + 𝑥 × (−𝑥 e                      )
              f′(𝑥) = (1 − 𝑥²)e−𝑥²/2
          L'exponentielle est strictement positive, donc f′(𝑥) a le signe de 1 − 𝑥². Sur [0 ; +∞[, il est positif
          avant 1 et négatif après 1.
                                       1
              f(1) = e−1/2 =
                                        e

                                                           x          0          1            +∞

                                                          f′(x)           +      0      −
                                                                                1/√e
                                                          f(x)
                                                                      0                        0

          f est strictement croissante sur [0 ; 1], puis strictement décroissante sur [1 ; +∞[.

  4.                                                 1                                1    1                            1 point
          Je compare d'abord f(1) à                    . J'ai e < 4, donc e < 2, puis    >   .
                                                     2                                 e   2
                                                                                     1
          Sur [0 ; 1], f est continue et strictement croissante, avec f(0) = 0 et f(1) >
                                                                                       . D'après le
                                                                                     2
          corollaire du théorème des valeurs intermédiaires, l'équation a une unique solution dans [0 ; 1].
                                                                              1
          Sur [1 ; +∞[, f est continue et strictement décroissante, avec f(1) > et une limite égale à 0
                                                                              2
          en +∞. D'après le même corollaire, l'équation a une unique solution dans [1 ; +∞[.
          1 n'est pas une solution, donc ces deux solutions sont différentes.
                                             1
          L'équation f(𝑥) =                    admet exactement deux solutions dans [0 ; +∞[.
                                             2

Terminale spécialité – corrigé 3 – Sanae GASMI                                                                        Page 1 sur 5
```

### Page 2 sur 5

```text
  5.      Pour 𝑥 ≥ 0, f″(𝑥) a le signe de 𝑥(𝑥² − 3). Il s'annule en 0 et en 3.                                                    1 point

                                                                x          0           √3              +∞

                                                               f″(x)               −   0       +

          f est concave sur [0 ; 3] et convexe sur [ 3 ; +∞[.
          f″s'annule en changeant de signe en 3. La courbe 𝒞 a un point d'inflexion d'abscisse 3.

                                                          1

                                                                       𝒞
                                                         0,5

                                                          0            1           2       3       4        5

  6.a)       La dérivée de 𝑥 ↦ e−𝑥²/2 est 𝑥 ↦ −𝑥 e−𝑥²/2. Donc la fonction 𝑥 ↦ −e−𝑥²/2 est une                                    0,75 point
             primitive de f.
                 I(a) = −e−a²/2 − (−e0)
                 I(a) = 1 − e−a²/2

  6.b)           a²                                                                                                               0,5 point
             −      tend vers −∞, donc e−a²/2 tend vers 0.
                 2
                   lim I(a) = 1
                 a → +∞
             f est positive sur [0 ; +∞[. L'aire du domaine situé entre la courbe 𝒞 et l'axe des
             abscisses, de 0 à a, se rapproche de 1 unité d'aire quand a devient très grand.

   Maîtrise de la langue et rédaction : 0,5 point. Vocabulaire précis, raisonnement ordonné.

Exercice 2 (5 points) : Une suite d'intégrales
  1.                     e                                                                                                       0,25 point
              I0 =    ∫ 1 d𝑥 = e − 1
                        1

  2.                                                                                               1                             1,25 point
          Je pose u(𝑥) = (ln(𝑥))n + 1 et v′(𝑥) = 1. Alors u′(𝑥) = (n + 1) ×                        × (ln(𝑥))n et v(𝑥) = 𝑥.
                                                                                                   𝑥
          Ces fonctions sont dérivables et leurs dérivées sont continues sur [1 ; e].
                                                 e
                                                         ∫ (n + 1)(ln(𝑥)) d𝑥
                                                           e
              In + 1 = 𝑥(ln(𝑥))n + 1                 −                         n
                                                 1        1
              In + 1 = e × 1 − 1 × 0 − (n + 1)In
              In + 1 = e − (n + 1)In

  3.          I1 = e − 1 × I0 = e − (e − 1) = 1                                                                                   0,5 point

              I2 = e − 2 × I 1 = e − 2

  4.      Pour 𝑥 dans [1 ; e], 0 ≤ ln(𝑥) ≤ 1, donc (ln(𝑥))n ≥ 0. L'intégrale d'une fonction positive,                               1 point
          avec des bornes dans l'ordre croissant, est positive : In ≥ 0.
          Je multiplie l'inégalité ln(𝑥) ≤ 1 par (ln(𝑥))n, qui est positif : (ln(𝑥))n + 1 ≤ (ln(𝑥))n. J'intègre cette
          inégalité de 1 à e.
              In + 1 ≤ In
          La suite (In) est décroissante et minorée par 0. D'après le théorème de convergence
          monotone, elle converge.

Terminale spécialité – corrigé 3 – Sanae GASMI                                                                                    Page 2 sur 5
```

### Page 3 sur 5

```text
  5.      D'après la question 2, (n + 1)In = e − In + 1. Or In + 1 ≥ 0, donc (n + 1)In ≤ e.              0,75 point

                                                                                    e
          n + 1 est strictement positif. Pour tout entier naturel n, In ≤              .
                                                                                   n+1
                                          e        e
          J'ai donc 0 ≤ In ≤                 , et     tend vers 0. D'après le théorème des gendarmes :
                                         n+1      n+1
                lim I = 0
              n → +∞ n

  6.      D'après la question 2 :                                                                        0,75 point

              (n + 1)In = e − In + 1
              nIn = e − In + 1 − In
          In et In + 1 tendent vers 0 quand n tend vers +∞.
          La suite de terme général nIn converge vers e.

   Maîtrise de la langue et rédaction : 0,5 point. Vocabulaire précis, raisonnement ordonné.

Exercice 3 (5 points) : Les trajets en bus
  1.                                                                 4                                   0,75 point
          Le premier matin, le bus est à l'heure, donc p2 =            .
                                                                     5
          Les événements A2 et A2 forment une partition de l'univers. J'utilise la formule des probabilités
          totales.
                   4     4    1   2
              p3 =    ×     +   ×
                   5     5    5   5
                   16      2
              p3 =     +
                   25      25
                   18
              p3 =
                   25

  2.                                                                                                     0,75 point

                                                                           4         À l'heure
                                                                           5
                                                  À l'heure                1
                                    pₙ                                     5          Retard

                                                                           2         À l'heure
                                  1−pₙ                                     5
                                                   Retard                  3
                                                                           5          Retard

          J'utilise la formule des probabilités totales entre le n-ième matin et le suivant.
                            4              2
              pn + 1 = pn ×   + (1 − pn) ×
                            5              5
                       4      2    2
              pn + 1 =   p +     −   p
                       5 n    5    5 n
                       2       2
              pn + 1 =    p +
                       5 n     5

Terminale spécialité – corrigé 3 – Sanae GASMI                                                            Page 3 sur 5
```

### Page 4 sur 5

```text
  3.                          2                                                                        1 point
              vn + 1 = p n + 1 −
                              3
                       2      2    2
              vn + 1 =   p +     −
                       5 n    5    3
                       2      4
              vn + 1 =   p −
                       5 n    15
                       2       2     2
              vn + 1 =   (p −    )=    v
                       5 n     3     5 n
                                                                2                              2   1
          La suite (vn) est géométrique, de raison                et de premier terme v1 = 1 −   =   .
                                                                5                              3   3
                                                 1    2                        2
          Pour tout entier n ≥ 1, vn =             × ( )n − 1. Comme pn = vn +   :
                                                 3    5                        3
                                                    2   1    2
          Pour tout entier n ≥ 1, pn =                +   × ( )n − 1 .
                                                    3   3    5

  4.              2            2                                                                     0,5 point
          0<        < 1, donc ( )n − 1 tend vers 0 quand n tend vers +∞.
                  5            5
                lim p = 2
              n → +∞  n  3
          À long terme, la probabilité que le bus soit à l'heure un matin donné est proche de
          2
             .
          3

  5.a)       On répète 4 fois, de façon identique et indépendante, une épreuve de Bernoulli dont     0,5 point
                                          2
             le succès a pour probabilité   . X compte les succès.
                                          3
                                                                    2
             X suit la loi binomiale de paramètres 4 et               .
                                                                    3
                                      2   8
                 E(X) = 4 ×             =
                                      3   3

  5.b)                       4      2     1                                                            1 point
                 P(X = 3) =      × ( )³ ×
                             3      3     3
                                  8    1
                 P(X = 3) = 4 ×     ×
                                 27    3
                              32
                 P(X = 3) =
                              81
             « Le bus est en retard au moins un soir » est l'événement contraire de « le bus est à l'heure
             les 4 soirs », c'est-à-dire de X = 4.
                                  2
                 P(X < 4) = 1 − (   )⁴
                                  3
                                 16
                 P(X < 4) = 1 −
                                 81
                              65
                 P(X < 4) =
                              81

   Maîtrise de la langue et rédaction : 0,5 point. Vocabulaire précis, raisonnement ordonné.

Exercice 4 (4 points) : Une fonction avec un cosinus
  1.      La dérivée de cos est −sin.                                                                0,5 point

              f′(𝑥) = 1 − 2sin(𝑥)

Terminale spécialité – corrigé 3 – Sanae GASMI                                                       Page 4 sur 5
```

### Page 5 sur 5

```text
  2.                                                         1                    π    5π                          0,75 point
          Sur [−π ; π], l'équation sin(𝑥) =                    a deux solutions :   et    .
                                                             2                    6    6
                                                                                                   1
          D'après le cercle trigonométrique, sin(𝑥) est strictement supérieur à                      seulement entre ces
                                                                                                   2
          deux valeurs.
                                                                                       π           5π
          L'ensemble des solutions est la réunion de [−π ;                               ] et de [    ; π].
                                                                                       6            6

  3.                                                    1                                                              1 point
          f′(𝑥) ≥ 0 équivaut à sin(𝑥) ≤                 . J'utilise la question 2.
                                                        2
              f(−π) = −π + 2 × (−1) = −π − 2
                 π     π        3     π
              f(   )=     +2×      =    + 3
                 6     6        2     6
                 5π     5π           3    5π
              f(    )=     + 2 × (−    )=    − 3
                 6       6          2     6
              f(π) = π + 2 × (−1) = π − 2

                                         x        −π                   π/6                5π/6                π

                                       f′(x)                   +        0        −         0       +
                                                                      π/6+√3                              π−2
                                       f(x)                                             5π/6−√3
                                                 −π−2

                                                        π                       π   5π
          f est croissante sur [−π ;                      ], décroissante sur [   ;    ], puis croissante sur
                                                        6                       6    6
              5π
          [      ; π].
               6

  4.          f(0) = 0 + 2cos(0) = 2                                                                                0,5 point

              f′(0) = 1 − 2sin(0) = 1
          L'équation réduite de la tangente est y = 𝑥 + 2.

  5.                                               𝑥²                                                              0,75 point
          Une primitive de f est 𝑥 ↦                     + 2sin(𝑥).
                                                   2
                                                         π/2
                                       𝑥²
               ∫
                   π/2
                         f(𝑥)d𝑥 =           + 2sin(𝑥)
                   0                   2
                                                         0
                                   π²
               ∫
                   π/2
                       f(𝑥)d𝑥 =       +2−0
                   0               8
                                    π²
               ∫
                    π/2
                         f(𝑥)d𝑥 =      +2
                   0                 8

   Maîtrise de la langue et rédaction : 0,5 point. Vocabulaire précis, raisonnement ordonné.

Terminale spécialité – corrigé 3 – Sanae GASMI                                                                       Page 5 sur 5
```

## sujets-bac/Tle-specialite/sujet3-enonce.pdf

Identifiant Git du fichier : `abc8b67ecd555958db096ffedf85bd8b9048a13f`

### Page 1 sur 2

```text
                                               Sujet d'entraînement n° 3
                      Épreuve de spécialité mathématiques : terminale générale
                                          Durée : 4 heures. Calculatrice interdite. Total : 20 points.
          Sujet original, écrit pour s'entraîner au format de l'épreuve. Ce n'est pas un sujet officiel du baccalauréat.

  Le sujet comporte quatre exercices indépendants. La clarté des explications et la qualité de la rédaction
  comptent dans la note : 2 points sur 20 portent sur la maîtrise de la langue.

Exercice 1 (6 points) : Étude d'une fonction avec une exponentielle
On considère la fonction f définie sur ℝ par f(𝑥) = 𝑥 e−𝑥²/2. On note 𝒞 sa courbe représentative dans un
repère orthogonal.
1.      Montrer que la fonction f est impaire. Que peut-on en déduire pour la courbe 𝒞 ?

2.                                                            2           𝑥²
        Vérifier que, pour tout 𝑥 > 0, f(𝑥) =                         ×        e−𝑥²/2. En déduire la limite de f en +∞.
                                                              𝑥           2

3.      Montrer que, pour tout réel 𝑥, f′(𝑥) = (1 − 𝑥²)e−𝑥²/2. En déduire les variations de f sur [0 ; +∞[.

4.                                                          1
        Démontrer que l'équation f(𝑥) =                       admet exactement deux solutions dans [0 ; +∞[.
                                                            2

5.      On admet que, pour tout réel 𝑥, f″(𝑥) = 𝑥(𝑥² − 3)e−𝑥²/2. Étudier la convexité de f sur [0 ; +∞[.
        Donner l'abscisse du point d'inflexion de 𝒞 situé dans ]0 ; +∞[.
                                                                  a
6.      Pour tout réel a ≥ 0, on note I(a) =                  ∫ f(𝑥)d𝑥.
                                                                  0

                                                −a²/2
     a) Montrer que I(a) = 1 − e                        .

     b) Déterminer la limite de I(a) quand a tend vers +∞. Interpréter graphiquement ce résultat.

Exercice 2 (5 points) : Une suite d'intégrales

                                                             ∫ (ln(𝑥)) d𝑥. On rappelle que (ln(𝑥)) = 1.
                                                              e            n                              0
Pour tout entier naturel n, on note In =
                                                              1

1.      Calculer I0.

2.      À l'aide d'une intégration par parties, montrer que, pour tout entier naturel n,
        In + 1 = e − (n + 1)In.

3.      En déduire les valeurs exactes de I1 et de I2.

4.      Montrer que la suite (In) est décroissante et que tous ses termes sont positifs. Que peut-on en
        déduire ?

5.                                                                              e
        Montrer que, pour tout entier naturel n, In ≤                              . En déduire la limite de la suite (In).
                                                                               n+1

6.      Déterminer la limite de la suite de terme général nIn.

Terminale spécialité – sujet 3 – Sanae GASMI                                                                                  Page 1 sur 2
```

### Page 2 sur 2

```text
Exercice 3 (5 points) : Les trajets en bus
Chaque matin, Inès prend le bus. Si le bus est à l'heure un matin, il est à l'heure le lendemain avec la
            4                                                                                  2
probabilité   . S'il est en retard un matin, il est à l'heure le lendemain avec la probabilité   .
            5                                                                                  5
Pour tout entier n ≥ 1, on note An l'événement « le bus est à l'heure le n-ième matin » et pn sa
probabilité. Le premier matin, le bus est à l'heure : p1 = 1.
1.                                                                   18
        Donner la valeur de p2, puis montrer que p3 =                   .
                                                                     25

2.                                                               2     2
        Montrer que, pour tout entier n ≥ 1, pn + 1 =              p +   . On pourra s'aider d'un arbre pondéré.
                                                                 5 n   5

3.                                      2
        On pose vn = pn −                 . Démontrer que la suite (vn) est géométrique. En déduire l'expression de pn
                                        3
        en fonction de n.

4.      Déterminer la limite de la suite (pn). Interpréter ce résultat.

5.                                                                                   2
                                                                                        ,
        Le soir, Inès prend un autre bus. Chaque soir, il est à l'heure avec la probabilité
                                                                                     3
        indépendamment des autres soirs. On note X le nombre de soirs où ce bus est à l'heure, sur une
        période de 4 soirs.

     a) Quelle est la loi de X ? Donner son espérance.

     b) Calculer P(X = 3), puis la probabilité que le bus soit en retard au moins un soir. Donner des
        fractions irréductibles.

Exercice 4 (4 points) : Une fonction avec un cosinus
On considère la fonction f définie sur [−π ; π] par f(𝑥) = 𝑥 + 2cos(𝑥). On note 𝒞 sa courbe
représentative.
1.      Calculer f′(𝑥) pour tout 𝑥 de [−π ; π].

2.                                                 1
        Résoudre l'inéquation sin(𝑥) ≤               sur [−π ; π].
                                                   2

3.      En déduire le tableau de variations de f.

4.      Déterminer l'équation réduite de la tangente à 𝒞 au point d'abscisse 0.

                       ∫
                           π/2
5.      Calculer                 f(𝑥)d𝑥.
                         0

                                                             Fin du sujet

Terminale spécialité – sujet 3 – Sanae GASMI                                                                   Page 2 sur 2
```
