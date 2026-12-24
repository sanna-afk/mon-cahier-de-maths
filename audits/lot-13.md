# Lot 13

Date : 24/12/2026. SHA de `main` lu : `082e9f3576e5e510cdf2cc35e340039067735509`.

## Fichiers réellement ouverts

Les 28 PDF ont été téléchargés par le connecteur GitHub (méthode 3, au SHA indiqué ; décodage base64, empreintes Git contrôlées) ; 57 pages lues et rendues, examinées visuellement, y compris les figures, tableaux et représentations.

| Fichier (dans `4e/chNN/`) | ch01 | ch02 | ch04 | ch06 |
|---|---:|---:|---:|---:|
| `cours.pdf` | 3 | 3 | 2 | 2 |
| `fiche1.pdf` | 1 | 1 | 1 | 1 |
| `fiche2.pdf` | 1 | 2 | 1 | 1 |
| `corriges.pdf` | 5 | 6 | 5 | 6 |
| `autoeval.pdf` | 2 | 2 | 2 | 2 |
| `activite.pdf` | 1 | 1 | 1 | 1 |
| `activite-corrige.pdf` | 1 | 1 | 1 | 1 |
| Total | 14 | 16 | 13 | 14 |

Site publié : les huit pages `#4e-01-essentiel`, `#4e-01-point`, `#4e-02-essentiel`, `#4e-02-point`, `#4e-04-essentiel`, `#4e-04-point`, `#4e-06-essentiel`, `#4e-06-point` ont été ouvertes dans le navigateur après rechargement. 29 réponses et rappels affichés (7, 7, 6, 9), 58 indices (deux par question). Figures interactives examinées, dont leurs géométries SVG. Les PDF sont figés au SHA ; la version réellement servie des pages interactives est celle de cette consultation. Aucun fichier inaccessible. En fin de lot, `main` avait avancé à `be1e5a7312982c39b9e6cabd05b016b5932c560e` : la comparaison Git indique six PDF de 6e et `index.html` modifiés, aucun PDF des quatre chapitres du lot. Les lectures restent rattachées au SHA initial et aux pages effectivement ouvertes. `CONSIGNES.md` et `SUIVI.md` relus.

## 4e ch. 1 — Nombres relatifs

### Erreurs certaines

- **4E01-01 — La règle de signe d'un produit de plusieurs facteurs omet une hypothèse indispensable.** `cours.pdf` p. 1 §3 : « Je compte les facteurs négatifs : • nombre pair de facteurs négatifs → produit positif ; • nombre impair de facteurs négatifs → produit négatif. » Même formulation p. 3 « Je retiens » et `corriges.pdf` p. 2 fiche 1 ex. 4. Contre-exemple : (−2) × 0 × (−3) = 0, malgré deux facteurs négatifs ; (−2) × 0 × 3 = 0, malgré un seul. Ce n'est pas le cas de 0 dans une comparaison de signes déjà refusé en 5e : ici un comptage explicitement prescrit pour **plusieurs facteurs** échoue. Le point en ligne Q3 et Q6 donne déjà la bonne hypothèse (« Dans un produit où aucun facteur n'est nul » ; « Si un facteur est nul, le produit est nul. »), mais le cours principal ne la donne pas dans cette règle. Aligner le cours, son résumé, et le corrigé sur le rappel Q6 : « Si un facteur est nul, le produit est nul. Sinon, je compte les facteurs négatifs : nombre pair → positif ; impair → négatif. » Le cas de deux facteurs nuls ou d'un numérateur nul est déjà traité dans les exemples/exercices : ne pas démultiplier cette remarque.

### Suggestions

- **4E01-02 — Ordre des calculs de même priorité.** `cours.pdf` p. 2 §5 (« 3. Les multiplications et les divisions. 4. Les additions et les soustractions. ») et rappel du Je fais le point Q5. La hiérarchie est correcte mais ne précise pas le traitement, notamment, d'une division suivie d'une multiplication, utilisé en fiche 2 ex. 6. Écrire « Lorsque plusieurs opérations de même priorité se succèdent dans une expression sans parenthèses, on les effectue de gauche à droite » pour les multiplications/divisions et additions/soustractions. Exemple (−24) ÷ (−6) × (−2) = 4 × (−2) = −8, non 2.
- **4E01-03 — Vocabulaire des parenthèses.** L'essentiel, dernier exemple : « La multiplication est prioritaire : il ne faut pas de parenthèses autour du produit. » Le produit peut parfaitement être entouré de parenthèses sans modifier cette expression. Préférer « les parenthèses autour du produit ne sont pas nécessaires » (la question demande précisément si elles sont nécessaires).

### Contrôle des réponses

- Cours : −4, −11, 13, −11 ; suites 6,3,0,−3,−6 et −6,−3,0,3,6. Démonstration du produit de deux négatifs par distributivité correcte : −6 + (−2)(−3)=0 d'où 6. Ex. 3–6 : 20,20,−42,−4,3,6,−10,0,−13. Ex. 7–10 : 30, −6, 700, 9 et −9 ; divisions 4,−4,−4,5,−8,−4,5,5/8 ; priorités −17,24,1 ; variation −15 °C. Ex. 17–19 (somme, −3, produit donnant 20). Applications : −48,63,−6 ; négatif −24 ; −7,4 ; D=22, E=−8.
- Fiche 1 : ex1 −4,−11,13,−11 ; ex2 −30,32,−63,100,0,−15,−4,6 ; ex3 −7,−7,8,−9 ; ex4 30,−1,−40,16 ; ex5 36,−36,−8,1 ; ex6 700,−130 ; ex7 x=−4 (2×(−4)×(−3)=24). Fiche 2 : ex1 −8,6,−9,1,0,−0,8,−30,−0,25 ; ex2 5,−3,−4,5,0,125 ; ex3 −14,20,−10,8 ; ex4 7,−10 ; ex5 −45−60+120=15 € ; ex6 ÷ puis ×, seule combinaison parmi les quatre (−288 pour × puis × ; −72 pour × puis ÷ ; −8 pour ÷ puis × ; −2 pour ÷ puis ÷). Ex7 différence, produit, quotient, somme ; ex8 15,−7,−3 ; ex9 17, somme ; multiplier par 4 puis soustraire 10, −34.
- Activité : −3,−6,−12 ; scores antérieurs 6 et 12 ; (−2)×(−3)=6 ; tableau −12,−6,−3,0,3,6,12 ; raisonnement justificatif −6+6=0. Auto-évaluation −5 et 9 ; 42 et −36 ; −30 ; −7 et 6 ; 18 ; 20, produit et parenthèses nécessaires autour de la somme.
- En ligne, L'essentiel : −5,13 ; 40,−21 ; 120 ; −9,5 ; −17 ; −16. Point Q1–7 : −5 et 9 ; 42 et −36 ; −30 ; −7 et 6 ; 18 ; trois paires de facteurs négatifs et un facteur négatif restant ; 20. Aucun résultat erroné ni codage trompeur.

## 4e ch. 2 — Fractions (1)

### Erreurs certaines

Aucune erreur de calcul ou de figure relevée.

### Suggestions

- **4E02-01 — Définition d'une fraction irréductible.** `cours.pdf` p. 1 ex. 3 « Une fraction qu'on ne peut plus simplifier est irréductible. » `corriges.pdf` p. 1 fiche 1 ex. 2 « Je divise le numérateur et le dénominateur par un même nombre, jusqu'à ne plus pouvoir simplifier. » La propriété générale de conservation autorise un même nombre non nul, mais pour définir une fraction irréductible il faut des termes entiers et un diviseur entier commun strictement supérieur à 1. Par exemple 2/3 est irréductible, même si on peut diviser les deux termes par 2 et obtenir 1/1,5, qui ne constitue pas une simplification en fraction à termes entiers. Ajouter « Quand le numérateur et le dénominateur sont entiers, une fraction est irréductible s'ils n'ont aucun diviseur commun supérieur à 1 » ; rappeler cette idée dans le corrigé/rappel Q1. Aucun résultat modifié.

### Contrôle des réponses

- Cours : 2/3=4/6=8/12 ; 18/24=42/56=3/4 ; −6/8=−3/4, 10/(−15)=−2/3, (−9)/(−12)=3/4 ; droite : B−1/2, A3/4, C5/4 ; 3/7<5/7, 2/3<3/4, −2/3>−3/4, 7/5>1>4/5. Chocolat 3/4 ; additions/soustractions 5/7,7/12,−1/6,13/5,−1/6 ; 3/5 de 40=24 €, 2/3 de 45=30 min, 3/8 de 800=300 g ; héritage 5/12 soit 1 500 €, cantine 16 hors demi-pension. Applications : 7/9, 3/5<2/3, 1/8, −1/6, 45.
- Fiche 1 : ex1 15,24,6,10 ; ex2 2/3,5/7,5/8,7/3 ; ex3 −2/5,−3/2,2/5,−3/4 ; ex4 6/8=3/4,4/6=2/3 ; ex5 −3/4,1/2,3/2 ; ex6 <,<,> ; ex7 >,<,> ; ex8 −1/6<5/12<1/2<2/3<3/4. Fiche 2 : ex1 5/7,5/11,−3/5 ; ex2 1/2,5/8,7/10,1/12 ; ex3 −1/6,−7/12,5/4 ; ex4 23/6 m≈3,83 m ; ex5 12,75,35,175 ; ex6 12 ; ex7 300 g ; ex8 45 L initialement, 15 L utilisés, 30 L restant ; ex9 1/3,1/4,5/12 → 1 200,900,1 500 €. Barres correctement partagées (4/12,3/12,5/12 notamment) ; axes à graduations régulières ; secteurs des pizzas/disques conformes.
- Activité : Inès 3/8=9/24, Yanis 2/6=8/24, Lou 1/2=12/24 ; Lou le plus, Yanis le moins ; total 29/24=1+5/24. Auto-évaluation : 2/3 ; 2/3 et −2/3 ; 3/5<2/3 ; 11/12 ; −5/12 ; 28 ; 1/6 (absence de recoupement explicitement précisée).
- En ligne, L'essentiel : 2/3 ; 2/3 et −3/5 ; 5/6>7/9 ; 17/30 ; −11/24 ; 21 ; 7/20. Point Q1–7 : mêmes résultats que l'auto-évaluation. Schémas : 9 et 10 cases sur 15 ; 2+9 cases sur 12 ; 4 cases de 7 sur 5 ; proportions 3/6,2/6,1/6. Les commentaires, indices et renvois correspondent.

## 4e ch. 4 — Calcul littéral (1)

### Erreurs certaines

- **4E04-01 — Ne pas confondre observation de trois valeurs et démonstration de la loi de construction.** `autoeval.pdf` p. 1 Q6 et Je fais le point Q6 : « Un motif compte 5 allumettes à l'étape 1, 8 à l'étape 2 et 11 à l'étape 3. Pour l'étape n, Léa propose n + 4 et Sami propose 3n + 2. Quelle formule peux-tu éliminer ? L'autre est-elle prouvée par tes tests ? » Le corrigé PDF p. 2 puis la réponse en ligne concluent : « Sami trouve 5, 8 et 11 : sa formule est possible, mais trois tests ne la prouvent pas. On la justifie en remarquant qu'on ajoute 3 allumettes à chaque étape. » Or aucune figure ni règle de poursuite ne permet de constater que ce sera +3 à chaque étape future. On vient justement d'expliquer que trois tests ne suffisent pas. L'essentiel, dernier exemple, présente exactement le même problème pour 4,6,8 carreaux, et conclut « On la justifie en remarquant qu'on part de 4 carreaux et qu'on en ajoute 2 à chaque étape. » Contrairement au motif dessiné de carrés partageant un côté de l'activité (où le raisonnement est valide), ces deux énoncés ne fournissent que trois valeurs. Mettre la dernière phrase au conditionnel : « Si l'on sait que trois allumettes sont ajoutées à chaque nouvelle étape, alors la formule se justifie : 5 + 3(n−1)=3n+2 ; les trois premières valeurs seules ne permettent pas de l'affirmer. » Pour l'autre exemple : 4+2(n−1)=2n+2 sous la même hypothèse. Ou supprimer les deux dernières phrases justificatives ; le test élimine bien une formule, et l'autre est simplement compatible. Il ne s'agit pas de contester une simple consigne de continuation de motif déjà refusée dans le suivi, mais de corriger une prétendue preuve précisément dans une question portant sur ce qu'est une preuve.

### Suggestions

- **4E04-02 — Formules de longueurs : unité et domaine géométrique.** `fiche1.pdf` p. 1 ex. 2 « Écris le périmètre de chaque figure en fonction de x, puis réduis-le. » et ex. 3 « Écris l'aire de cette figure en fonction de x. » Le cours et les figures donnent les nombres 5, 4, 2, 6 et x mais pas d'unité. Facultatif : « Les longueurs sont exprimées dans une même unité ; x est strictement positif. » Permet, notamment, de distinguer unité de longueur et unité d'aire. Pas une erreur de calcul, les exercices sont actuellement exploitables en unités abstraites.

### Contrôle des réponses

- Cours : 4c ; aire 5(x+3), périmètre 2(x+3)+10=2x+16 ; aire composée 4x+12 ; A=7 puis −11, B=3 ; allumettes 4,7,10 puis 3n+1, 31 et 301 ; programme 16 ou 2(x+3) ; égalité vraie pour 3 (9=9), fausse pour 1 (5≠−1) ; réductions 5x,6x,x²,3x+8,5x−10,12x,10x². 2n et 2n+1, tableau 0,2,4,6,20 et 1,3,5,7,21. Triangle rectangle : formule A=2x justifiée, exemple x=4 : 8 contre 16. Applications 7x²,4(x−1) ; −17 ; 4x−7 ; vraie pour 3, fausse pour 2 ; 8x+5.
- Fiche 1 : ex1 5x,x²,2(x+1),x,4x,3x² ; ex2 2x+16,4x ; ex3 4x+12 ; ex4 10,4,1,−11 ; ex5 3,8,−0,75 ; ex6 Inès, (−3)²=9 ; ex7 2(x+3) ; ex8 3n+1,151. Fiche 2 : ex1 vraie (10=10), fausse (4≠8), fausse (−2≠6) ; ex2 vraie pour 0,5,−4, valeurs 6,16,−2 des deux côtés, le corrigé ne prétend pas les trois tests suffisants ; ex3 11x,8x,5x+5,3x+10,−4x,3x ; ex4 8x,15x²,−12x ; ex5 9x intrus (x=2 : 18 contre 15) ; ex6 pair, dépend de n, impair, pair, impair ; ex7 aire 5 pour x=3, Tom x²−4 exact, Inès (x−2)²=1 faux ; ex8 2n+3, étape 4=11, 100 impossible car entier impair, dans la poursuite régulière indiquée par « et ainsi de suite ». Les figures d'aires, côtés, encoche de 2 et motifs à allumettes correspondent aux calculs ; pas de texte illisible.
- Activité : 4,7,10,13 ; étape 10=31 ; 4n réfuté par n=2 ; 3n+1 justifié par l'allumette de départ et 3 par carré ; 100 allumettes donnent étape 33. Auto-évaluation : 4x²,2(x−1),−13,5x+1, vraie (7=7),2x+6, n+4 faux, 3n+2 compatible avec les valeurs (voir 4E04-01).
- En ligne, L'essentiel : 7x²,3(x+5) ; −5 ; 3(x+4) ; non (3≠5) ; 9x+5 ; 4n faux, 2n+2 compatible (voir remarque). Point : mêmes résultats que l'auto-évaluation ; l'organigramme x→5x→5x+1 est correct.

## 4e ch. 6 — Proportionnalité et ratios

### Erreurs certaines

- **4E06-01 — « Total » et « nombre de parts » ne sont pas synonymes.** Je fais le point Q8, petit rappel : « Pour comparer deux ratios, on compare la part de chaque quantité dans le total. Le total est la somme des nombres du ratio. » Pour des filles et garçons dans le ratio 3:4, le total des membres peut être 7, 14, 21, etc. La somme 3+4=7 donne le total des **parts**, non nécessairement le total des membres. Les résultats 3/7 et 5/11 sont exacts. Remplacer la dernière phrase par « Le nombre total de parts est la somme des nombres du ratio ; la proportion d'une quantité s'obtient en divisant son nombre de parts par ce total de parts. » Le reste du chapitre fait déjà correctement cette distinction.

### Suggestions

- **4E06-02 — Indiquer la disposition des quatre nombres.** `cours.pdf` p. 1 §1 « Dans un tableau de proportionnalité, si a/b = c/d, alors a × d = b × c. Pour trouver une valeur manquante x : x = (b×c)/a. » La formule est correcte quand x remplace d et a≠0, mais la position de x n'est pas indiquée, alors que la fiche 1 ex. 1b pose justement x en haut à droite. L'élève ne doit pas apprendre une formule indépendante de la disposition. Ajouter un tableau `a | c` au-dessus de `b | x` et « lorsque d=x et a≠0 », ou ne retenir que l'égalité des produits en croix ; dans le résumé p. 2, également contextualiser la formule. Dans §4 « On obtient un ratio égal en multipliant (ou en divisant) ses deux nombres par un même nombre » préciser « positif non nul » : 0:0 ne représente pas un ratio valable. Ces précisions concernent la validité des formules, pas les calculs des exemples.
- **4E06-03 — Justifier l'exhaustivité avec des effectifs entiers.** Je fais le point Q6 : « Trouve toutes les possibilités et explique pourquoi tu n'en as oublié aucune. » Réponse : « 2 + 3 + 5 = 10 parts, et chaque part contient un nombre entier de billes : le total est un multiple de 10. » La réponse est exacte pour ce ratio, mais le fait que chaque part soit entière mérite justification (pour un ratio non réduit, p. ex. 2:4, une répartition 1 et 2 donnerait des parts de 0,5). Ici si une part vaut k, les effectifs entiers 2k et 3k ont pour différence k, donc k est entier. Ajouter cette phrase en langage de 4e : « Le deuxième type a exactement une part de plus que le premier : la différence de leurs deux nombres entiers de billes est le nombre de billes d'une part, donc un entier. » Les cinq solutions données restent justes.
- **4E06-04 — Hypothèse de proportionnalité dans les énoncés de modélisation.** `fiche1.pdf` p. 1 ex. 2 « Une voiture consomme 6,5 L pour 100 km. Combien consomme-t-elle pour 340 km ? » Le corrigé p. 1 affirme « La consommation est proportionnelle à la distance. » Le modèle est approprié pour cet exercice, mais ne découle pas de la mesure seule. Préciser « à consommation constante de 6,5 L pour 100 km » (ou « On suppose la consommation proportionnelle à la distance »), comme le fait déjà la Q1 en ligne pour la peinture. `activite.pdf` p. 1 Q4 « Avec un autre billet, ils gagnent 125 €. Combien reçoit chacun ? » Ajouter « acheté selon la même répartition 2:3 » pour garantir ce ratio pour le nouveau billet. Il s'agit de lever une hypothèse implicite, pas de changer l'exercice.

### Contrôle des réponses

- Cours : 8,40×7/3=19,60 € ; 600×1,03=618 € ; 45×0,8=36 € ; 92/80=1,15, +15 % ; deux hausses de 10 % donnent 1,21 soit +21 %. Partage 40 € en 5 parts de 8 € : 16/24 ; cocktail en 6 parts 0,2/0,4/0,6 L ; 12 filles, 9 garçons, 21 ; ratios 2:3=6:9, 12:8=3:2 ; 2/5=0,4>3/8=0,375. Applications et leurs corrigés : 22,20 €, 75,60 €, 18 et 42 bonbons, baisse de 16 %. Le rendu de la p. 2 est lisible : l'extraction de texte donne une duplication d'anciens éléments mais le visuel ne comporte pas de chevauchement apparent ; ne pas signaler de défaut graphique inexistant.
- Fiche 1 : ex1 19,2 et 8 ; ex2 22,1 L ; ex3 1,07,0,75,2,0,97 ; ex4 88,20 €,132 €,2 436 € ; ex5 hausse de 12,5 % ; ex6 42,15,37,4,5,37,24 ; ex7 27,150,4,33,300. Fiche 2 : ex1 15/30 €,45/75,20/30/40 ; ex2 300 g farine/600 g lait ; ex3 40 chiens ; ex4 21 filles + 12 garçons =33 ; ex5 oui, 3:2 et 3:5, 21 ; ex6 1/5=0,2 contre 2/9≈0,22, deuxième ; ex7 non, 60 kg nécessaires, 10 kg à ajouter. Tous les schémas de parts ont les effectifs/proportions attendus.
- Activité : partage proportionnel plutôt que 20/20 ; 8 € pour 1 € payé ; 16/24 ; 50/75 sous l'hypothèse maintenue ; 15/30/45. Auto-évaluation : 75 m² ; 37,80 € ; −15 % ; 10/30 € ; 25 membres ; 3/7≈0,429<5/11≈0,455 ; 24 puis 12.
- En ligne L'essentiel : 22,40 €,36 €, +12 %,28/35 €,350 g, deuxième boisson (1/8<2/13),24 et 37. Point Q1–9 : 75 m² ; 37,80 € ; baisse de 15 % ; 10/30 € ; 25 membres ; 30,40,50,60,70 billes avec répartition 6/9/15,8/12/20,10/15/25,12/18/30,14/21/35 ; 1,1×0,9=0,99 soit −1 % ; club 2 ; 24 et 12. SVG : 238/280 de la barre=85 %, restant 15 % ; schémas de ratios 1:3 et 2:3 (parts de même largeur, barres de longueurs relatives 1 à 3 et 2 à 3), valeurs 10 € et 5 membres par part. Toutes les réponses numériques recalculées sont conformes.

## Bilan

3 erreurs certaines (règle du signe d'un produit, justification de formule sur trois valeurs, vocabulaire du nombre de parts) et 7 suggestions (ch1 : 2, ch2 : 1, ch4 : 1, ch6 : 3). Les quatre chapitres ne présentent pas d'erreur numérique ou de figure erronée avérée ; les principales priorités sont les hypothèses, le niveau de preuve et le vocabulaire mathématique. Tous les fichiers du lot ont réellement été ouverts et rendus.

FIN DU RAPPORT
