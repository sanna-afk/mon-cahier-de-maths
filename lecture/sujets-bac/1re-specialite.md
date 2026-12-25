# Lecture en texte : sujets-bac/1re-specialite

Fabriqué par Claude à partir de `main`, sans relecture ni avis. Limites : voir `lecture/LISEZMOI.md`.

## sujets-bac/1re-specialite/sujet1-corrige.pdf

Identifiant Git du fichier : `84ec8427e4aa8bd2ac72c6916226ec620faae690`

### Page 1 sur 4

```text
                                Corrigé du sujet d'entraînement n° 1
                            Épreuve anticipée de mathématiques : 1re, spécialité
                                           Durée : 2 heures. Calculatrice interdite. Total : 20 points.
          Sujet original, écrit pour s'entraîner au format de l'épreuve. Ce n'est pas un sujet officiel du baccalauréat.

  Barème proposé pour s'entraîner. Les 2 points de maîtrise de la langue sont pris ici sur les exercices : les
  textes officiels ne précisent pas leur répartition.

Première partie : automatismes (6 points, 0,5 par question)
  1.      Je mets les fractions au même dénominateur, 12.
               3   5   9    10     1
                 −   =    −    =−
               4   6   12   12    12

  2.      J'ajoute les exposants au numérateur, puis je soustrais celui du dénominateur : 5 − 3 − 4 = −2.
          La réponse est 2−2.

  3.      J'utilise l'identité (a − b)² = a² − 2ab + b².
              (2𝑥 − 5)² = 4𝑥² − 20𝑥 + 25

  4.      C'est une différence de deux carrés : (3𝑥)² − 4².
              9𝑥² − 16 = (3𝑥 − 4)(3𝑥 + 4)

  5.      La variation est −12 €. Je la divise par la valeur de départ.
               68 − 80    12
                       =−    = −0,15
                 80       80
          Le taux d'évolution est −15 %.

  6.                                                                    1
          Le coefficient multiplicateur réciproque est                      = 0,8.
                                                                       1,25
          Il faut une baisse de 20 %.

  7.      J'obtiens −3𝑥 ≤ 6. Je divise par −3, qui est négatif : le sens de l'inégalité change.
          L'ensemble des solutions est [−2 ; +∞[, c'est-à-dire 𝑥 ≥ −2.

  8.      90 km = 90 000 m et 1 h = 3 600 s.
               90 000
                      = 25
               3 600
          La vitesse est 25 m/s.

  9.      La droite coupe l'axe des ordonnées au point d'ordonnée 2. Quand 𝑥 augmente de 2, y diminue
                                               1
          de 1 : le coefficient directeur est − .
                                               2
                                                      1
          L'équation réduite est y = −                  𝑥 + 2.
                                                      2

  10.         f(−2) = −(−2)² + 3 × (−2) + 1
              f(−2) = −4 − 6 + 1
              f(−2) = −9

  11. La somme des valeurs est 50. Il y a 5 valeurs.
                                       50
          La moyenne est                  = 10.
                                       5

1re spécialité – corrigé 1 – Sanae GASMI                                                                              Page 1 sur 4
```

### Page 2 sur 4

```text
  12.                                                                                       1
          L'événement contraire est « obtenir deux fois face ». Sa probabilité est            .
                                                                                            4
                                                     1   3
          La probabilité cherchée est 1 −              =   .
                                                     4   4

Exercice 1 (7 points) : Les abonnés d'une médiathèque
  1.      Je remplace n par 0, puis par 1, dans la relation de récurrence.                                     1 point

              u1 = 0,8 × 2 000 + 600 = 2 200
              u2 = 0,8 × 2 200 + 600 = 2 360
          En 2028, la médiathèque aura 2 200 abonnés.

  2.      Je compare les différences de deux termes consécutifs.                                               1 point

              u1 − u0 = 2 200 − 2 000 = 200
              u2 − u1 = 2 360 − 2 200 = 160
          Ces différences ne sont pas égales : la suite (un) n'est pas arithmétique.
          Je compare maintenant les quotients.
               u1   2 200
                  =       = 1,1
               u0   2 000
              1,1 × u1 = 1,1 × 2 200 = 2 420
                                           u2
          Or u2 = 2 360, donc                 est différent de 1,1 : la suite (un) n'est pas géométrique.
                                           u1

  3.a)       Soit n un entier naturel. J'exprime vn + 1 en fonction de vn.                                     1 point

                 vn + 1 = un + 1 − 3 000
                 vn + 1 = 0,8un + 600 − 3 000
                 vn + 1 = 0,8un − 2 400
                 vn + 1 = 0,8(un − 3 000)
                 vn + 1 = 0,8vn
             De plus, v0 = 2 000 − 3 000 = −1 000.
             La suite (vn) est géométrique, de raison 0,8 et de premier terme v0 = −1 000.

  3.b)       (vn) est géométrique, donc, pour tout entier naturel n :                                       0,75 point

                 vn = v0 × 0,8n = −1 000 × 0,8n
             Or vn = un − 3 000, donc un = vn + 3 000.
             Pour tout entier naturel n, un = 3 000 − 1 000 × 0,8n.

  3.c)           un + 1 − un = (3 000 − 1 000 × 0,8n + 1) − (3 000 − 1 000 × 0,8n)                          0,75 point

                 un + 1 − un = 1 000 × 0,8n − 1 000 × 0,8n + 1
                 un + 1 − un = 1 000 × 0,8n × (1 − 0,8)
                 un + 1 − un = 200 × 0,8n
             Cette différence est strictement positive pour tout entier naturel n.
             La suite (un) est strictement croissante.

  4.      Quand n devient très grand, 0,8n se rapproche de 0, car 0 < 0,8 < 1. Alors                         0,5 point
          1 000 × 0,8n se rapproche aussi de 0.
          La suite (un) semble se rapprocher de 3 000. À long terme, le nombre d'abonnés se
          stabilise autour de 3 000.

  5.a)       La fonction renvoie le plus petit entier n tel que un ≥ 2 500.                                  0,5 point

                 u3 = 3 000 − 1 000 × 0,512 = 2 488
                 u4 = 3 000 − 1 000 × 0,4096 = 2 590,4
             La suite est croissante, u3 < 2 500 et u4 ≥ 2 500 : seuil(2500) renvoie 4.
             C'est en 2031 que le nombre d'abonnés dépassera 2 500 pour la première fois.

1re spécialité – corrigé 1 – Sanae GASMI                                                                     Page 2 sur 4
```

### Page 3 sur 4

```text
  5.b)       Pour tout entier naturel n, 1 000 × 0,8n > 0, donc un < 3 000.                                            0,5 point

             D'après ce modèle, la médiathèque n'atteindra jamais 3 000 abonnés. Il ne faut donc
             pas exécuter seuil(3000) : la condition u < 3000 serait toujours vraie.

   Maîtrise de la langue et rédaction : 1 point. Vocabulaire précis, raisonnement ordonné.

Exercice 2 (7 points) : Étude d'une fonction avec une exponentielle
Partie A : un polynôme du second degré
  1.      Je calcule le discriminant, avec a = 1, b = 2 et c = −3.                                                       1 point

              Δ = 2² − 4 × 1 × (−3) = 16
          Δ est strictement positif, donc l'équation a deux solutions réelles.
                   −2 − 16
              𝑥1 =         = −3
                      2
                   −2 + 16
              𝑥2 =         =1
                      2
          Les solutions de l'équation g(𝑥) = 0 sont −3 et 1.

  2.      Le coefficient de 𝑥² est positif : g(𝑥) est positif à l'extérieur des racines et négatif entre               0,5 point
          les racines.

                                                         x          −∞            −3        1               +∞

                                                        g(x)                 +     0    −   0       +

Partie B : étude de la fonction f
  1.      Pour tout réel 𝑥, e𝑥 > 0. Un produit est nul quand l'un de ses facteurs est nul, donc                        0,5 point
          f(𝑥) = 0 équivaut à 𝑥² − 3 = 0.
          Les solutions sont − 3 et 3.

  2.      f est un produit : f = u × v, avec u(𝑥) = 𝑥² − 3 et v(𝑥) = e𝑥.                                                 1 point

          J'ai u′(𝑥) = 2𝑥 et v′(𝑥) = e𝑥.
              f′(𝑥) = u′(𝑥)v(𝑥) + u(𝑥)v′(𝑥)
              f′(𝑥) = 2𝑥 × e𝑥 + (𝑥² − 3) × e𝑥
              f′(𝑥) = (𝑥² + 2𝑥 − 3)e𝑥
          Pour tout réel 𝑥, f′(𝑥) = g(𝑥)e𝑥.

  3.      Pour tout réel 𝑥, e𝑥 > 0, donc f′(𝑥) a le même signe que g(𝑥).                                               1 point
                                           −3            −3
              f(−3) = (9 − 3)e = 6e
              f(1) = (1 − 3)e1 = −2e

                                                 x             −∞                −3             1                +∞

                                                f′(x)                    +        0     −       0       +
                                                                                 6e⁻³
                                                f(x)
                                                                                            −2e

          f admet un maximum local 6e−3 en −3 et un minimum local −2e en 1.

  4.      La tangente a pour équation y = f′(0)(𝑥 − 0) + f(0).                                                     0,75 point
                                      0
              f(0) = (0 − 3)e = −3
              f′(0) = (0 + 0 − 3)e0 = −3
          L'équation réduite de la tangente est y = −3𝑥 − 3.

1re spécialité – corrigé 1 – Sanae GASMI                                                                               Page 3 sur 4
```

### Page 4 sur 4

```text
  5.      Je distingue deux cas.                                                                   0,5 point

          Si 𝑥 ≤ −3, alors 𝑥² ≥ 9, donc 𝑥² − 3 > 0 et f(𝑥) > 0. Comme −2e < 0, j'ai f(𝑥) > −2e.
          Si 𝑥 ≥ −3, le tableau de variations montre que le minimum de f sur [−3 ; +∞[ est −2e.
          Pour tout réel 𝑥, f(𝑥) ≥ −2e.

  6.      Je trace la droite d'équation y = −2. Elle coupe la courbe en deux points.              0,75 point

                                                                          4

                                                                          3

                                                                          2

                                                                          1

                                           −6   −5   −4   −3   −2   −1    0   1   2   3
                                                                         −1

                                                                         −2

                                                                         −3

                                                                         −4

                                                                         −5

                                                                         −6

          L'équation f(𝑥) = −2 semble avoir deux solutions : environ −0,4 et environ 1,6.

   Maîtrise de la langue et rédaction : 1 point. Vocabulaire précis, raisonnement ordonné.

1re spécialité – corrigé 1 – Sanae GASMI                                                           Page 4 sur 4
```

## sujets-bac/1re-specialite/sujet1-enonce.pdf

Identifiant Git du fichier : `8e3010a77a2bae74823e86672ca8ac0918f757fb`

### Page 1 sur 3

```text
                                              Sujet d'entraînement n° 1
                            Épreuve anticipée de mathématiques : 1re, spécialité
                                          Durée : 2 heures. Calculatrice interdite. Total : 20 points.
          Sujet original, écrit pour s'entraîner au format de l'épreuve. Ce n'est pas un sujet officiel du baccalauréat.

  La première partie vaut 6 points et la deuxième 14 points. Les exercices sont indépendants. La clarté des
  explications et la qualité de la rédaction comptent dans la note : 2 points sur 20 portent sur la maîtrise de la
  langue.

Première partie : automatismes (6 points)
Donner seulement la réponse. Aucune justification n'est demandée. Chaque réponse juste rapporte 0,5
point.

                       3    5
            Calculer     −    . Donner le résultat sous la forme d'une
   1                   4    6                                                                Réponse :
            fraction irréductible.

                       25 × 2−3
   2        Écrire                       sous la forme d'une puissance de 2.                 Réponse :
                             24

   3        Développer et réduire (2𝑥 − 5)².                                                 Réponse :

   4        Factoriser 9𝑥² − 16.                                                             Réponse :

            Un prix passe de 80 € à 68 €. Donner son taux d'évolution
   5                                                                                         Réponse :
            en pourcentage.

            Un prix augmente de 25 %. Quel taux d'évolution permet de
   6                                                                                         Réponse :
            revenir au prix de départ ?

   7        Résoudre l'inéquation 5 − 3𝑥 ≤ 11.                                               Réponse :

   8        Convertir 90 km/h en m/s.                                                        Réponse :

            Donner l'équation réduite de la droite tracée ci-dessous.

                                                                  4

                                                                  3

   9                                                              2                          Réponse :
                                                                  1

                                                          −2 −1 0      1   2   3   4   5
                                                                −1

            f est la fonction définie par f(𝑥) = −𝑥² + 3𝑥 + 1. Calculer
  10                                                                                         Réponse :
            f(−2).

  11        Calculer la moyenne de la série : 4 ; 7 ; 9 ; 12 ; 18.                           Réponse :

            On lance deux fois une pièce équilibrée. Quelle est la
  12                                                                                         Réponse :
            probabilité d'obtenir au moins une fois « pile » ?

1re spécialité – sujet 1 – Sanae GASMI                                                                                Page 1 sur 3
```

### Page 2 sur 3

```text
Deuxième partie : exercices (14 points)

Exercice 1 (7 points) : Les abonnés d'une médiathèque
En 2027, une médiathèque compte 2 000 abonnés. Chaque année, 80 % des abonnés renouvellent
leur abonnement et 600 nouvelles personnes s'abonnent.
Pour tout entier naturel n, on note un le nombre d'abonnés l'année 2027 + n. Ainsi, u0 = 2 000 et, pour
tout entier naturel n, un + 1 = 0,8un + 600.
1.      Calculer u1 et u2. Interpréter u1 dans le contexte de l'exercice.

2.      La suite (un) est-elle arithmétique ? Est-elle géométrique ? Justifier.

3.      Pour tout entier naturel n, on pose vn = un − 3 000.

     a) Démontrer que la suite (vn) est géométrique. Préciser sa raison et son premier terme.

     b) En déduire que, pour tout entier naturel n, un = 3 000 − 1 000 × 0,8n.

     c) Montrer que, pour tout entier naturel n, un + 1 − un = 200 × 0,8n. En déduire le sens de variation
        de la suite (un).

4.      Vers quelle valeur la suite (un) semble-t-elle se rapprocher quand n devient très grand ? Expliquer.

5.      On considère la fonction Python suivante. On donne 0,8³ = 0,512 et 0,8⁴ = 0,4096.
           def seuil(S):
               u = 2000
               n = 0
               while u < S:
                   u = 0.8 * u + 600
                   n = n + 1
               return n

     a) Déterminer la valeur renvoyée par seuil(2500). Interpréter ce résultat.

     b) La directrice espère dépasser un jour 3 000 abonnés. Que peut-on lui répondre avec ce
        modèle ?

1re spécialité – sujet 1 – Sanae GASMI                                                              Page 2 sur 3
```

### Page 3 sur 3

```text
Exercice 2 (7 points) : Étude d'une fonction avec une exponentielle
Partie A : un polynôme du second degré
On considère le polynôme g défini pour tout réel 𝑥 par g(𝑥) = 𝑥² + 2𝑥 − 3.
1.      Résoudre l'équation g(𝑥) = 0.

2.      Dresser le tableau de signes de g(𝑥).

Partie B : étude de la fonction f
On considère la fonction f définie pour tout réel 𝑥 par f(𝑥) = (𝑥² − 3)e𝑥. On note 𝒞 sa courbe
représentative dans un repère.
1.      Résoudre l'équation f(𝑥) = 0.

2.      On admet que f est dérivable sur ℝ. Montrer que, pour tout réel 𝑥, f′(𝑥) = g(𝑥)e𝑥.

3.      Dresser le tableau de variations de f. Préciser les valeurs exactes des extremums.

4.      Déterminer l'équation réduite de la tangente à 𝒞 au point d'abscisse 0.

5.      Démontrer que, pour tout réel 𝑥, f(𝑥) ≥ −2e.

6.      La courbe 𝒞 est tracée ci-dessous. Avec la précision permise par le graphique, donner le nombre
        de solutions de l'équation f(𝑥) = −2, puis une valeur approchée de chaque solution.

                                                                         4

                                                                         3

                                                                         2

                                                                         1

                                         −6   −5   −4   −3   −2    −1    0   1   2   3
                                                                        −1

                                                                        −2

                                                                        −3

                                                                        −4

                                                                        −5

                                                                        −6

                                                        Fin du sujet

1re spécialité – sujet 1 – Sanae GASMI                                                           Page 3 sur 3
```

## sujets-bac/1re-specialite/sujet2-corrige.pdf

Identifiant Git du fichier : `228f28067e8d8c309ab706b985c0ccf61c3c6b89`

### Page 1 sur 5

```text
                                 Corrigé du sujet d'entraînement n° 2
                            Épreuve anticipée de mathématiques : 1re, spécialité
                                           Durée : 2 heures. Calculatrice interdite. Total : 20 points.
          Sujet original, écrit pour s'entraîner au format de l'épreuve. Ce n'est pas un sujet officiel du baccalauréat.

  Barème proposé pour s'entraîner. Les 2 points de maîtrise de la langue sont pris ici sur les exercices : les
  textes officiels ne précisent pas leur répartition.

Première partie : automatismes (6 points, 0,5 par question)
  1.      Diviser par une fraction, c'est multiplier par son inverse.
               2   4   2   9   18   3
                 ÷   =   ×   =    =
               3   9   3   4   12   2

  2.        50 = 25 × 2 = 5 2 et 18 = 9 × 2 = 3 2.
                50 + 18 = 8 2

  3.      Je place la virgule après le premier chiffre non nul : 4,5. Je l'ai déplacée de 4 rangs vers la droite.
              0,00045 = 4,5 × 10−4

  4.      Je reconnais a² − 2ab + b², avec a = 𝑥 et b = 5.
              𝑥² − 10𝑥 + 25 = (𝑥 − 5)²
  5.      10 % de 250, c'est 25. Je multiplie par 3.
          30 % de 250, c'est 75.

  6.      Je multiplie les coefficients multiplicateurs : 1,1 × 1,2 = 1,32.
          Le taux d'évolution global est +32 %.

  7.      Un produit est nul quand l'un de ses facteurs est nul : 𝑥 − 4 = 0 ou 2𝑥 + 3 = 0.
                                                  3
          Les solutions sont 4 et −                 .
                                                  2

  8.      Je divise les deux membres par πr², qui n'est pas nul.
                       V
              h=
                      πr²

  9.      Je repère les points de la courbe d'ordonnée 3, puis je lis leurs abscisses.
          Les antécédents de 3 par f sont −1 et 3.

  10. La série est rangée dans l'ordre croissant et contient 6 valeurs. Toute valeur comprise entre 6 et
      8 peut être choisie comme médiane. On prend souvent le milieu.
               6+8
                   =7
                2
          Une médiane de cette série est 7.

  11.          yB − yA            −7 − 2   −9
                             =           =    = −3
               𝑥B − 𝑥A            4−1      3
          Le coefficient directeur est −3.

  12. Le choix se fait parmi les 18 élèves qui étudient l'espagnol, et non parmi les 30 élèves.
                                           6    1
          La probabilité est                  =   .
                                           18   3

1re spécialité – corrigé 2 – Sanae GASMI                                                                              Page 1 sur 5
```

### Page 2 sur 5

```text
Exercice 1 (5 points) : L'atelier de réparation de vélos
  1.      L'énoncé donne P(E) = 0,3, PE(N) = 0,2 et PE(N) = 0,1. Je complète avec les       0,5 point

          événements contraires : la somme des probabilités des branches issues d'un même nœud est
          égale à 1.

                                                                             0,2    N
                                                                  E
                                                       0,3                   0,8    N

                                                       0,7                   0,1    N
                                                                  E
                                                                             0,9    N

  2.      Les événements E et Eforment une partition de l'univers. J'utilise la formule des        0,75 point
          probabilités totales.
              P(N) = P(E) × PE(N) + P(E) × PE(N)

              P(N) = 0,3 × 0,2 + 0,7 × 0,1
              P(N) = 0,06 + 0,07
              P(N) = 0,13

  3.      PE(N) = 0,2 et P(N) = 0,13, donc PE(N) ≠ P(N).                                              0,5 point

          Les événements E et N ne sont pas indépendants.

  4.      Je cherche PN(E).                                                                          0,75 point

                      P(E ∩ N)
              PN(E) =
                        P(N)
                      0,06
              PN(E) =
                      0,13
          La probabilité que le vélo soit électrique, sachant qu'il a besoin d'une pièce neuve,
               6
          est    .
              13

  5.a)       X prend les valeurs 30, 50, 60 et 90. Je multiplie les probabilités le long de chaque   0,75 point
             chemin de l'arbre.
                 P(X = 30) = 0,7 × 0,9 = 0,63
                 P(X = 50) = 0,3 × 0,8 = 0,24
                 P(X = 60) = 0,7 × 0,1 = 0,07
                 P(X = 90) = 0,3 × 0,2 = 0,06

                                            k                30       50      60    90
                                            P(X = k)     0,63         0,24   0,07   0,06

             Je vérifie : 0,63 + 0,24 + 0,07 + 0,06 = 1.

  5.b)           E(X) = 30 × 0,63 + 50 × 0,24 + 60 × 0,07 + 90 × 0,06                                0,75 point

                 E(X) = 18,9 + 12 + 4,2 + 5,4
                 E(X) = 40,5
             En moyenne, sur un grand nombre de vélos, une réparation rapporte 40,50 €.
                 200 × 40,5 = 8 100
             Pour 200 vélos, l'atelier peut prévoir une recette d'environ 8 100 €.

   Maîtrise de la langue et rédaction : 1 point. Vocabulaire précis, raisonnement ordonné.

1re spécialité – corrigé 2 – Sanae GASMI                                                              Page 2 sur 5
```

### Page 3 sur 5

```text
Exercice 2 (5 points) : Un triangle, un cercle et une droite
  1.      Je calcule les coordonnées des vecteurs AB et AC.                                             1 point

                      −2 − 0                −2
              AB             donc AB
                      −2 − 4                −6
                      6−0                  6
              AC          donc AC
                      2−4                  −2
              AB · AC = −2 × 6 + (−6) × (−2) = −12 + 12 = 0
          Le produit scalaire est nul : les droites (AB) et (AC) sont perpendiculaires.
              AB = (−2)² + (−6)² = 40
              AC = 6² + (−2)² = 40
          J'ai AB = AC. Le triangle ABC est rectangle et isocèle en A.

  2.      Le triangle ABC est rectangle en A. Son cercle circonscrit a pour diamètre l'hypoténuse       1 point
          [BC]. Son centre est le milieu Ω de [BC].
                   −2 + 6
              𝑥Ω =        =2
                     2
                   −2 + 2
              yΩ =        =0
                     2
          Le centre est donc Ω(2 ; 0). Le rayon est ΩA.
              ΩA² = (0 − 2)² + (4 − 0)² = 4 + 16 = 20
          Une équation du cercle 𝒞 est (𝑥 − 2)² + y² = 20.

  3.      Je remplace 𝑥 et y par les coordonnées de B, puis par celles de C.                         0,75 point

              −2 − 2 × (−2) − 2 = −2 + 4 − 2 = 0
              6−2×2−2=6−4−2=0
          Les coordonnées de B et de C vérifient l'équation 𝑥 − 2y − 2 = 0, qui est bien celle d'une droite.
          La droite (BC) a pour équation 𝑥 − 2y − 2 = 0.

  4.                                                1                                                   1 point
          D'après l'équation de (BC), le vecteur n      est normal à (BC). La droite (DH) est
                                                   −2
          perpendiculaire à (BC), donc le vecteur DH est colinéaire à n : il existe un réel t tel que DH = tn.
              𝑥H = 1 + t
              yH = 7 − 2t
          H appartient à (BC), donc ses coordonnées vérifient l'équation de (BC).
              (1 + t) − 2(7 − 2t) − 2 = 0
              5t − 15 = 0
              t=3
          Alors 𝑥H = 1 + 3 = 4 et yH = 7 − 6 = 1.
          Le point H a pour coordonnées (4 ; 1).

1re spécialité – corrigé 2 – Sanae GASMI                                                              Page 3 sur 5
```

### Page 4 sur 5

```text
  5.      La tangente au cercle en A est perpendiculaire au rayon [ΩA].                                           0,75 point

          Le triangle ABC est isocèle en A et Ω est le milieu de [BC] : la médiane (AΩ) est aussi une
          hauteur. Donc (ΩA) est perpendiculaire à (BC).
          La tangente en A et la droite (BC) sont perpendiculaires à la même droite (ΩA).
          La tangente au cercle 𝒞 en A est parallèle à la droite (BC).

                                                          8
                                                                      D
                                                          7

                                                          6

                                                          5
                                                              A
                                                          4

                                                          3
                                                                                                      C
                                                          2
                                                                                          H
                                                          1
                                                                              Ω
                                           −4 −3 −2 −1 0          1       2       3   4       5   6       7   8
                                                     −1
                                                     B
                                                         −2

                                                         −3

                                                         −4

                                                         −5

   Maîtrise de la langue et rédaction : 0,5 point. Vocabulaire précis, raisonnement ordonné.

Exercice 3 (4 points) : Une boîte sans couvercle
  1.      𝑥 est une longueur, donc 𝑥 ≥ 0. On enlève deux carrés sur la largeur de 10 cm, donc                      0,5 point
          2𝑥 ≤ 10, c'est-à-dire 𝑥 ≤ 5.
          𝑥 appartient à l'intervalle [0 ; 5].
  2.      Le fond de la boîte est un rectangle de dimensions 16 − 2𝑥 et 10 − 2𝑥. Sa hauteur                       0,75 point
          est 𝑥.
              V(𝑥) = 𝑥(16 − 2𝑥)(10 − 2𝑥)
              V(𝑥) = 𝑥(160 − 32𝑥 − 20𝑥 + 4𝑥²)
              V(𝑥) = 𝑥(4𝑥² − 52𝑥 + 160)
              V(𝑥) = 4𝑥³ − 52𝑥² + 160𝑥

  3.          V′(𝑥) = 4 × 3𝑥² − 52 × 2𝑥 + 160                                                                        1 point

              V′(𝑥) = 12𝑥² − 104𝑥 + 160
              V′(𝑥) = 4(3𝑥² − 26𝑥 + 40)
          Je cherche les racines de 3𝑥² − 26𝑥 + 40.
              Δ = (−26)² − 4 × 3 × 40 = 676 − 480 = 196
                   26 − 14
              𝑥1 =         =2
                      6
                   26 + 14   20
              𝑥2 =         =
                      6       3
                                                20
          Le coefficient de 𝑥² est positif et      > 5. V′(𝑥) est positif sur [0 ; 2] et négatif sur [2 ; 5].
                                                3

1re spécialité – corrigé 2 – Sanae GASMI                                                                           Page 4 sur 5
```

### Page 5 sur 5

```text
  4.      V est croissante sur [0 ; 2] et décroissante sur [2 ; 5]. Elle atteint donc son maximum   0,75 point
          en 2.

                                            x      0           2           5

                                           V′(x)        +      0     −
                                                              144
                                           V(x)
                                                   0                       0

              V(2) = 2 × (16 − 4) × (10 − 4) = 2 × 12 × 6 = 144
          Le volume est maximal pour 𝑥 = 2. Il est alors de 144 cm³.

  5.      Pour tout 𝑥 de [0 ; 5], V(𝑥) ≤ 144, et 144 < 150.                                          0,5 point

          Non, on ne peut pas fabriquer ainsi une boîte de 150 cm³.

   Maîtrise de la langue et rédaction : 0,5 point. Vocabulaire précis, raisonnement ordonné.

1re spécialité – corrigé 2 – Sanae GASMI                                                             Page 5 sur 5
```

## sujets-bac/1re-specialite/sujet2-enonce.pdf

Identifiant Git du fichier : `daaf7c975ec2644352f5db1d1cfca32b37cab3fb`

### Page 1 sur 3

```text
                                             Sujet d'entraînement n° 2
                            Épreuve anticipée de mathématiques : 1re, spécialité
                                         Durée : 2 heures. Calculatrice interdite. Total : 20 points.
          Sujet original, écrit pour s'entraîner au format de l'épreuve. Ce n'est pas un sujet officiel du baccalauréat.

  La première partie vaut 6 points et la deuxième 14 points. Les exercices sont indépendants. La clarté des
  explications et la qualité de la rédaction comptent dans la note : 2 points sur 20 portent sur la maîtrise de la
  langue.

Première partie : automatismes (6 points)
Donner seulement la réponse. Aucune justification n'est demandée. Chaque réponse juste rapporte 0,5
point.

                       2    4
            Calculer     ÷    . Donner le résultat sous la forme d'une
   1                   3    9                                                               Réponse :
            fraction irréductible.

   2        Écrire 50 + 18 sous la forme a 2, où a est un entier.                           Réponse :

   3        Donner l'écriture scientifique de 0,00045.                                      Réponse :

   4        Factoriser 𝑥² − 10𝑥 + 25.                                                       Réponse :

   5        Calculer 30 % de 250.                                                           Réponse :

            Un prix augmente de 10 %, puis de 20 %. Donner le taux
   6                                                                                        Réponse :
            d'évolution global.

   7        Résoudre l'équation (𝑥 − 4)(2𝑥 + 3) = 0.                                       Réponse :

            Le volume d'un cylindre est V = πr²h. Exprimer h en fonction
   8                                                                                        Réponse :
            de V et de r.

            La courbe d'une fonction f est tracée ci-dessous. Lire les
            antécédents de 3 par f.

                                                                     5

                                                                     4

                                                                     3
   9                                                                 2
                                                                                            Réponse :
                                                                     1

                                                             −2 −1 0      1   2   3   4
                                                                  −1

                                                                   −2

  10        Donner une médiane de la série : 3 ; 5 ; 6 ; 8 ; 11 ; 15.                       Réponse :

            Calculer le coefficient directeur de la droite passant par
  11                                                                                        Réponse :
            A(1 ; 2) et B(4 ; −7).

            Dans une classe de 30 élèves, 18 étudient l'espagnol. Parmi
            ces 18 élèves, 6 chantent à la chorale. On choisit au hasard
  12                                                                                        Réponse :
            un élève qui étudie l'espagnol. Quelle est la probabilité qu'il
            chante à la chorale ?

1re spécialité – sujet 2 – Sanae GASMI                                                                                Page 1 sur 3
```

### Page 2 sur 3

```text
Deuxième partie : exercices (14 points)

Exercice 1 (5 points) : L'atelier de réparation de vélos
Un atelier répare des vélos. 30 % des vélos reçus sont électriques. Parmi les vélos électriques, 20 %
ont besoin d'une pièce neuve. Parmi les autres vélos, 10 % ont besoin d'une pièce neuve.
On choisit au hasard un vélo reçu par l'atelier. On note E l'événement « le vélo est électrique » et N
l'événement « le vélo a besoin d'une pièce neuve ».
1.      Représenter la situation par un arbre pondéré.

2.      Démontrer que P(N) = 0,13.

3.      Les événements E et N sont-ils indépendants ? Justifier.

4.      Le vélo choisi a besoin d'une pièce neuve. Calculer la probabilité qu'il soit électrique. Donner le
        résultat sous la forme d'une fraction irréductible.

5.      L'atelier applique les tarifs suivants.

                                         Vélo             avec pièce neuve   sans pièce neuve
                                         Électrique            90 €               50 €
                                         Non électrique        60 €               30 €

        On note X la variable aléatoire qui donne le prix payé, en euros, pour le vélo choisi.

     a) Donner la loi de probabilité de X.

     b) Calculer l'espérance de X. En déduire une estimation de la recette pour 200 vélos réparés.

Exercice 2 (5 points) : Un triangle, un cercle et une droite
Dans un repère orthonormé, on considère les points A(0 ; 4), B(−2 ; −2), C(6 ; 2) et D(1 ; 7).
1.      Démontrer que le triangle ABC est rectangle et isocèle en A.

2.      Déterminer une équation du cercle 𝒞 circonscrit au triangle ABC.

3.      Montrer que la droite (BC) a pour équation 𝑥 − 2y − 2 = 0.

4.      Déterminer les coordonnées du point H, projeté orthogonal de D sur la droite (BC).

5.      Démontrer que la tangente au cercle 𝒞 au point A est parallèle à la droite (BC).

1re spécialité – sujet 2 – Sanae GASMI                                                                Page 2 sur 3
```

### Page 3 sur 3

```text
Exercice 3 (4 points) : Une boîte sans couvercle
Dans une feuille de carton rectangulaire de 16 cm sur 10 cm, on découpe un carré de côté 𝑥 cm à
chaque coin. On plie ensuite les bords pour obtenir une boîte sans couvercle, de hauteur 𝑥.

                                                       16 cm

                                         𝑥                          𝑥

                                                                        10 cm

                                         𝑥                          𝑥

1.      Justifier que 𝑥 appartient à l'intervalle [0 ; 5].

2.      Montrer que le volume de la boîte, en cm³, est V(𝑥) = 4𝑥³ − 52𝑥² + 160𝑥.

3.      Calculer V′(𝑥), puis étudier son signe sur [0 ; 5].

4.      Pour quelle valeur de 𝑥 le volume est-il maximal ? Calculer ce volume maximal.

5.      Peut-on fabriquer ainsi une boîte de 150 cm³ ? Justifier.

                                                     Fin du sujet

1re spécialité – sujet 2 – Sanae GASMI                                                      Page 3 sur 3
```

## sujets-bac/1re-specialite/sujet3-corrige.pdf

Identifiant Git du fichier : `ddfcd65b67a632363a2144fb391c1581bdbdeb16`

### Page 1 sur 5

```text
                                Corrigé du sujet d'entraînement n° 3
                            Épreuve anticipée de mathématiques : 1re, spécialité
                                           Durée : 2 heures. Calculatrice interdite. Total : 20 points.
          Sujet original, écrit pour s'entraîner au format de l'épreuve. Ce n'est pas un sujet officiel du baccalauréat.

  Barème proposé pour s'entraîner. Les 2 points de maîtrise de la langue sont pris ici sur les exercices : les
  textes officiels ne précisent pas leur répartition.

Première partie : automatismes (6 points, 0,5 par question)
  1.           7   140
                 =
               5   100
           7
             s'écrit 140 %.
           5

  2.      (3²)³ = 36. Je soustrais les exposants : 6 − 4 = 2.
               (3²)³
                     = 3² = 9
                3⁴

  3.          (𝑥 + 3)(2𝑥 − 1) = 2𝑥² − 𝑥 + 6𝑥 − 3
              (𝑥 + 3)(2𝑥 − 1) = 2𝑥² + 5𝑥 − 3

  4.      J'obtiens 2𝑥 = −12.
          La solution est −6.

  5.                                                                                               45
          Baisser de 10 %, c'est multiplier par 0,9. Le prix de départ est donc                        .
                                                                                                   0,9
          Le prix avant la baisse était 50 €.

  6.      3 × 2 = 6. Je place deux chiffres après la virgule.
              0,3 × 0,2 = 0,06

  7.                               3    2
          Je cherche les             de   .
                                   5    3
               3   2   6    2
                 ×   =    =
               5   3   15   5
                                                  2
          La fraction cherchée est                  .
                                                  5

  8.      0,4 h = 0,4 × 60 min = 24 min.
          1,4 h, c'est 1 h 24 min.

  9.      J'obtiens −2𝑥 > −6. Je divise par −2, qui est négatif : le sens de l'inégalité change.
          L'ensemble des solutions est ]−∞ ; 3[, c'est-à-dire 𝑥 < 3.

  10. Je lis Q1 = 9 et Q3 = 14.
          L'écart interquartile est 14 − 9 = 5.

  11.                                                                                  5 − (−1)
          L'ordonnée à l'origine est −1. Le coefficient directeur est                           = 2.
                                                                                         3−0
              f(𝑥) = 2𝑥 − 1

  12. Les deux lancers sont indépendants. Je multiplie les probabilités.
               1   1    1
                 ×   =
               6   6   36

                                                   É
1re spécialité – corrigé 3 – Sanae GASMI                                                                              Page 1 sur 5
```

### Page 2 sur 5

```text
Exercice 1 (5 points) : Étude d'une fonction quotient
  1.                                       u                                                           0,75 point
          f est un quotient : f =            , avec u(𝑥) = 𝑥² + 5 et v(𝑥) = 𝑥 + 2.
                                           v
          J'ai u′(𝑥) = 2𝑥 et v′(𝑥) = 1.
                        u′(𝑥)v(𝑥) − u(𝑥)v′(𝑥)
              f′(𝑥) =
                                  (v(𝑥))²
                        2𝑥(𝑥 + 2) − (𝑥² + 5) × 1
              f′(𝑥) =
                                   (𝑥 + 2)²
                        2𝑥 ² + 4𝑥 − 𝑥 ² − 5
              f′(𝑥) =
                                (𝑥 + 2)²
                        𝑥 ² + 4𝑥 − 5
              f′(𝑥) =
                             (𝑥 + 2)²

  2.      (𝑥 + 2)² est strictement positif, donc f′(𝑥) a le même signe que 𝑥² + 4𝑥 − 5.              0,75 point

              Δ = 4² − 4 × 1 × (−5) = 36
                   −4 − 6
              𝑥1 =   2
                          = −5
                   −4 + 6
              𝑥2 =        =1
                     2
          Le coefficient de 𝑥² est positif. Sur [0 ; 6], le trinôme est donc négatif avant 1 et positif après 1.
                          5           6               41
              f(0) =        et f(1) =   = 2 et f(6) =
                          2           3               8

                                                    x       0             1          6

                                                   f′(x)          −       0    +
                                                            5                        41
                                                            2                        8
                                                   f(x)
                                                                          2

          Le minimum de f sur [0 ; 6] est 2. Il est atteint en 1.

  3.      La tangente a pour équation y = f′(0)(𝑥 − 0) + f(0).                                      0,75 point

                           −5    5
              f′(0) =       =−
                           2²    4
                                                                      5   5
          L'équation réduite de la tangente est y = −                   𝑥+ .
                                                                      4   2

  4.a)       Je mets l'expression de droite au même dénominateur.                                        0,5 point

                            (𝑥 − 2)(𝑥 + 2) + 9
                                   9
                 𝑥−2+ 𝑥+2 =        𝑥+2
                       9    𝑥² − 4 + 9
                 𝑥−2+     =
                      𝑥+2      𝑥+2
                       9    𝑥² + 5
                 𝑥−2+     =
                      𝑥+2    𝑥+2
                                                                 9
             Pour tout 𝑥 de [0 ; 6], f(𝑥) = 𝑥 − 2 +                   .
                                                                𝑥+2

1re spécialité – corrigé 3 – Sanae GASMI                                                                 Page 2 sur 5
```

### Page 3 sur 5

```text
  4.b)                                     9                                                        0,5 point
                 f(𝑥) − (𝑥 − 2) =
                                 𝑥+2
             Pour tout 𝑥 de [0 ; 6], 𝑥 + 2 > 0, donc cette différence est strictement positive.
             La courbe 𝒞 est au-dessus de la droite d sur [0 ; 6].

                                                6
                                                                            𝒞
                                                5

                                                4

                                                3
                                                                            d
                                                2

                                                1

                                                0     1   2    3   4    5       6
                                               −1

                                               −2

  5.      𝑥 + 2 est strictement positif : je multiplie les deux membres par 𝑥 + 2 sans changer     0,75 point
          le sens de l'inégalité.
              𝑥² + 5 ≤ 3(𝑥 + 2)
              𝑥 ² − 3𝑥 − 1 ≤ 0
              Δ = (−3)² − 4 × 1 × (−1) = 13
                           3 − 13       3 + 13
          Les racines sont           et        . La première est négative, car 13 > 3. La seconde est
                              2            2
          comprise entre 3 et 4, car 3 < 13 < 4.
          Le trinôme est négatif entre ses racines. Je garde seulement les solutions de [0 ; 6].
                                                                                    3 + 13
          L'ensemble des solutions est l'intervalle [0 ; b], avec b =                      .
                                                                                       2

   Maîtrise de la langue et rédaction : 1 point. Vocabulaire précis, raisonnement ordonné.

Exercice 2 (5 points) : Creuser un puits
  1.      Pour passer d'un terme au suivant, j'ajoute 200. La suite (un) est arithmétique,         0,75 point
          de raison 200 et de premier terme u1 = 1 000.
              un = u1 + (n − 1) × 200
              un = 1 000 + 200n − 200
              un = 800 + 200n

  2.      Sn est la somme des n premiers termes de la suite arithmétique (un).                     0,75 point

                       u1 + un
              Sn = n ×
                          2
                       1 000 + 800 + 200n
              Sn = n ×
                                2
              Sn = n × (900 + 100n)
              Sn = 100n² + 900n

1re spécialité – corrigé 3 – Sanae GASMI                                                            Page 3 sur 5
```

### Page 4 sur 5

```text
  3.      Pour passer d'un terme au suivant, je multiplie par 2. La suite (vn) est géométrique,           1 point
          de raison 2 et de premier terme v1 = 20.
          Tn est la somme de ses n premiers termes.
              Tn = 20 × (1 + 2 + 2² + … + 2n − 1)
                                 1 − 2n
              Tn = 20 ×
                                 1−2
              Tn = 20(2n − 1)

  4.      Pour 9 mètres :                                                                              0,75 point

              S9 = 100 × 81 + 900 × 9 = 8 100 + 8 100 = 16 200
              T9 = 20 × (512 − 1) = 20 × 511 = 10 220
          Pour 9 mètres, l'entreprise B est la moins chère.
          Pour 10 mètres, 210 = 2 × 512 = 1 024 :
              S10 = 100 × 100 + 900 × 10 = 19 000
              T10 = 20 × (1 024 − 1) = 20 × 1 023 = 20 460
          Pour 10 mètres, l'entreprise A est la moins chère.

  5.      Je cherche le plus grand entier n tel que Sn ≤ 36 000.                                       0,75 point

              100n² + 900n ≤ 36 000
              n² + 9n − 360 ≤ 0
              Δ = 9² − 4 × 1 × (−360) = 81 + 1 440 = 1 521
                   −9 − 39
              n1 =         = −24
                      2
                   −9 + 39
              n2 =         = 15
                      2
          Le trinôme est négatif ou nul entre ses racines.
          La commune peut atteindre 15 mètres de profondeur. Elle dépense alors exactement
          36 000 €.

  6.      k prend les valeurs 1, 2, 3 et 4. La liste contient 20, 40, 80 et 160, qui sont v1, v2, v3 et 0,5 point
          v 4.
              20 + 40 + 80 + 160 = 300
          La valeur affichée est 300. C'est le prix, en euros, d'un puits de 4 mètres avec
          l'entreprise B.

   Maîtrise de la langue et rédaction : 0,5 point. Vocabulaire précis, raisonnement ordonné.

Exercice 3 (4 points) : Un parc triangulaire
  1.                                                                                                   0,75 point
              AB · AC = AB × AC × cos(60°)
                                           1
              AB · AC = 5 × 8 ×
                                           2
              AB · AC = 20

  2.      J'applique la formule d'Al-Kashi dans le triangle ABC.                                       0,75 point

              BC² = AB² + AC² − 2 × AB × AC × cos(60°)
                                               1
              BC² = 25 + 64 − 2 × 5 × 8 ×
                                               2
              BC² = 49
          BC est une longueur, donc elle est positive. BC = 7 hm.

1re spécialité – corrigé 3 – Sanae GASMI                                                                Page 4 sur 5
```

### Page 5 sur 5

```text
  3.      J'applique la formule d'Al-Kashi en partant du côté [AC], opposé à l'angle ABC. Je note   0,75 point
          β la mesure de cet angle.
              AC² = BA² + BC² − 2 × BA × BC × cos(β)
              64 = 25 + 49 − 70cos(β)
              70cos(β) = 10
                                                        1
          Le cosinus de l'angle ABC est égal à            .
                                                        7

  4.      L'angle BAC est aigu, donc AB · AC = AH × AC.                                             0,75 point

              20 = AH × 8
                         20
              AH =          = 2,5
                         8
          Le triangle ABH est rectangle en H. J'applique le théorème de Pythagore.
              BH² = AB² − AH²
                               25    75
              BH² = 25 −           =
                                4    4
                           75    5 3
              BH =            =
                           2      2
                                              5 3
          AH = 2,5 hm et BH =                     hm.
                                               2

  5.                                                                   π                             0,5 point
          180° correspondent à π radians, donc 60° correspondent à       radians.
                                                                       3
          La longueur de l'arc est le produit du rayon par l'angle en radians.
                      π   4π
              4×        =
                      3   3
                                     4π
          L'arc mesure                  hm.
                                      3

   Maîtrise de la langue et rédaction : 0,5 point. Vocabulaire précis, raisonnement ordonné.

1re spécialité – corrigé 3 – Sanae GASMI                                                             Page 5 sur 5
```

## sujets-bac/1re-specialite/sujet3-enonce.pdf

Identifiant Git du fichier : `d9f3d4a4a8c6027f5dd6637fd14aa7753a7404b7`

### Page 1 sur 3

```text
                                             Sujet d'entraînement n° 3
                            Épreuve anticipée de mathématiques : 1re, spécialité
                                         Durée : 2 heures. Calculatrice interdite. Total : 20 points.
          Sujet original, écrit pour s'entraîner au format de l'épreuve. Ce n'est pas un sujet officiel du baccalauréat.

  La première partie vaut 6 points et la deuxième 14 points. Les exercices sont indépendants. La clarté des
  explications et la qualité de la rédaction comptent dans la note : 2 points sur 20 portent sur la maîtrise de la
  langue.

Première partie : automatismes (6 points)
Donner seulement la réponse. Aucune justification n'est demandée. Chaque réponse juste rapporte 0,5
point.

                       7
   1        Écrire       sous la forme d'un pourcentage.                                        Réponse :
                       5

                           (3²)³
   2        Calculer             .                                                              Réponse :
                            3⁴

   3        Développer et réduire (𝑥 + 3)(2𝑥 − 1).                                             Réponse :

   4        Résoudre l'équation 3𝑥 + 7 = 𝑥 − 5.                                                 Réponse :

            Après une baisse de 10 %, un article coûte 45 €. Quel était
   5                                                                                            Réponse :
            son prix avant la baisse ?

   6        Calculer 0,3 × 0,2.                                                                 Réponse :

            Les deux tiers des élèves d'un lycée viennent en bus. Parmi
   7        eux, trois sur cinq ont un abonnement. Quelle fraction des                          Réponse :
            élèves du lycée vient en bus avec un abonnement ?

   8        Convertir 1,4 h en heures et minutes.                                               Réponse :

   9        Résoudre l'inéquation −2𝑥 + 6 > 0.                                                  Réponse :

            Voici le diagramme en boîte d'une série. Donner son écart
            interquartile.

  10                                                                                            Réponse :

                                             0   2   4    6   8   10   12   14   16   18   20

            f est une fonction affine telle que f(0) = −1 et f(3) = 5.
  11                                                                                            Réponse :
            Donner l'expression de f(𝑥).

            On lance deux fois un dé équilibré à 6 faces. Quelle est la
  12                                                                                            Réponse :
            probabilité d'obtenir deux fois le 6 ?

1re spécialité – sujet 3 – Sanae GASMI                                                                                Page 1 sur 3
```

### Page 2 sur 3

```text
Deuxième partie : exercices (14 points)

Exercice 1 (5 points) : Étude d'une fonction quotient
                                                              𝑥² + 5
On considère la fonction f définie sur [0 ; 6] par f(𝑥) =            . On note 𝒞 sa courbe représentative
                                                              𝑥+2
dans un repère.
1.                                                                                                 𝑥 ² + 4𝑥 − 5
        On admet que f est dérivable sur [0 ; 6]. Montrer que, pour tout 𝑥 de [0 ; 6], f′(𝑥) =                .
                                                                                                      (𝑥 + 2)²

2.      Dresser le tableau de variations de f sur [0 ; 6]. Préciser la valeur du minimum.

3.      Déterminer l'équation réduite de la tangente à 𝒞 au point d'abscisse 0.

4.      On considère la droite d d'équation y = 𝑥 − 2.

     a)                                                            9
           Vérifier que, pour tout 𝑥 de [0 ; 6], f(𝑥) = 𝑥 − 2 +         .
                                                                  𝑥+2
     b) En déduire la position de la courbe 𝒞 par rapport à la droite d.

5.      Résoudre sur [0 ; 6] l'inéquation f(𝑥) ≤ 3.

Exercice 2 (5 points) : Creuser un puits
Une commune veut faire creuser un puits. Deux entreprises proposent leurs tarifs.
Entreprise A : le premier mètre coûte 1 000 €, puis chaque mètre coûte 200 € de plus que le mètre
précédent.
Entreprise B : le premier mètre coûte 20 €, puis chaque mètre coûte deux fois plus cher que le mètre
précédent.
Pour tout entier n ≥ 1, on note un le prix du n-ième mètre avec l'entreprise A et vn son prix avec
l'entreprise B, en euros.
1.      Quelle est la nature de la suite (un) ? Exprimer un en fonction de n.

2.      On note Sn le prix total d'un puits de n mètres avec l'entreprise A. Montrer que
        Sn = 100n² + 900n.

3.      On note Tn le prix total d'un puits de n mètres avec l'entreprise B. Quelle est la nature de la suite
        (vn) ? Montrer que Tn = 20(2n − 1).

4.      On donne 29 = 512. Quelle entreprise choisir pour un puits de 9 mètres ? Et pour un puits de 10
        mètres ?

5.      La commune dispose de 36 000 € et choisit l'entreprise A. Quelle profondeur maximale peut-elle
        atteindre ? On donne 39² = 1 521.

6.      On exécute l'instruction Python ci-dessous. Quelle valeur est affichée ? Que représente-t-elle ?
           print(sum([10 * 2**k for k in range(1, 5)]))

1re spécialité – sujet 3 – Sanae GASMI                                                                    Page 2 sur 3
```

### Page 3 sur 3

```text
Exercice 3 (4 points) : Un parc triangulaire
Un parc a la forme d'un triangle ABC. On sait que AB = 5 hm, AC = 8 hm et que l'angle BAC mesure
60°. On rappelle que 1 hm = 100 m.

                                                      B

                                          5 hm

                                                60°
                                         A                           C
                                                          8 hm

1.      Calculer le produit scalaire AB · AC.

2.      Démontrer que BC = 7 hm.

3.      Calculer la valeur exacte du cosinus de l'angle ABC.

4.      On note H le projeté orthogonal de B sur la droite (AC). Calculer AH, puis BH. Donner les valeurs
        exactes.

5.      Un arroseur placé en A arrose jusqu'à 4 hm. Dans le parc, la limite de la zone arrosée est un arc
        de cercle de centre A. Convertir 60° en radians, puis calculer la longueur exacte de cet arc.

                                                      Fin du sujet

1re spécialité – sujet 3 – Sanae GASMI                                                             Page 3 sur 3
```
