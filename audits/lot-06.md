# Lot 06

Date : 24 décembre 2026  
Commit de `main` relu : `7a0725552bdfeede53fa857d16c690dea11e6de8`  
Périmètre : 6e, ch. 11 (Médiatrice et symétrie axiale), 12 (Durées et horaires), 13 (Fractions (2) et pourcentages), 14 (Aires).

## Fichiers réellement ouverts

PDF rouverts depuis le commit indiqué, texte lu et pages rendues pour contrôler les figures.

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `6e/ch11/` | 2 | 1 | 1 | 4 | 2 | 1 | 1 | 12 |
| `6e/ch12/` | 2 | 1 | 1 | 4 | 2 | 1 | 1 | 12 |
| `6e/ch13/` | 3 | 1 | 2 | 5 | 2 | 1 | 1 | 15 |
| `6e/ch14/` | 2 | 1 | 1 | 4 | 2 | 1 | 1 | 12 |
| Total | 9 | 4 | 5 | 17 | 8 | 4 | 4 | 51 |

28 PDF, 51 pages. En outre, les huit rubriques rechargées du site :

- [Ch. 11 L'essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#6e-11-essentiel), [Je fais le point](https://sanna-afk.github.io/mon-cahier-de-maths/#6e-11-point), 8 questions.
- [Ch. 12 L'essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#6e-12-essentiel), [Je fais le point](https://sanna-afk.github.io/mon-cahier-de-maths/#6e-12-point), 9 questions.
- [Ch. 13 L'essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#6e-13-essentiel), [Je fais le point](https://sanna-afk.github.io/mon-cahier-de-maths/#6e-13-point), 8 questions.
- [Ch. 14 L'essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#6e-14-essentiel), [Je fais le point](https://sanna-afk.github.io/mon-cahier-de-maths/#6e-14-point), 7 questions.

Les 32 réponses, tous leurs rappels et 58 indices ont été ouverts et lus ; les figures affichées ont été contrôlées (y compris les coordonnées et proportions des SVG). Aucun fichier demandé inaccessible. `SUIVI.md` a été consulté avant le lot. Le SHA désigne les PDF relus sur le dépôt ; le site déployé a été rechargé le même jour, sans vérification de correspondance octet par octet du site avec le SHA.

## 6e ch. 11 — Médiatrice et symétrie axiale

### Erreurs certaines

- **6E11-01 — Cas du point de l'axe non exclu dans une définition et une question.** `cours.pdf`, p. 2, Je retiens n°4 : « A' symétrique de A par rapport à (d) : (d) est la médiatrice de [AA']. » `autoeval.pdf`, p. 1, Q4 : « A' est le symétrique de A par rapport à la droite (d). Que représente (d) pour le segment [AA'] ? » ; p. 2 réponse : « Sa médiatrice. » Même question/réponse dans « Je fais le point », Q8, avec rappel « Le symétrique de A par rapport à la droite (d) est le point A' tel que (d) est la médiatrice de [AA']. » Si A appartient à (d), A' = A, et [AA'] est réduit à un point, sans médiatrice unique. Le cours p. 2, encadré Définition, mentionne bien l'exception, mais elle disparaît des rappels et de la question. **Correction :** poser « A est un point n'appartenant pas à (d) ; A' est son symétrique ... » dans la question PDF/en ligne, et écrire « Si A n'est pas sur (d), (d) est la médiatrice de [AA']. Si A est sur (d), A'=A. » dans les résumés et rappels.
- **6E11-02 — Rayon indispensable pour construire la médiatrice.** `autoeval.pdf`, p. 2, Q3 : « Deux de centre A, deux de centre B, même rayon. » Même réponse en ligne Q7 ; `cours.pdf`, p. 2, Je retiens n°3 : « Construction au compas : deux paires d'arcs de même rayon. » Ces réponses ne précisent ni le rayon strictement supérieur à AB/2, ni la nécessité de deux intersections distinctes. Si AB = 8 cm et le rayon vaut 3 cm, les arcs ne peuvent pas se couper ; à 4 cm, ils ne donnent qu'un seul point. Le cours p. 1 et « L'essentiel » expliquent déjà correctement cette condition ; le rappel en ligne Q4 aussi. **Correction :** « Deux arcs de centre A et deux de centre B, avec un même rayon strictement supérieur à la moitié de AB ; je trace la droite passant par les deux intersections. » Harmoniser le résumé et les réponses.
- **6E11-03 — Lettres sans modèle géométrique défini.** `fiche2.pdf`, p. 1, ex. 6 : « Parmi les lettres A, B, H, N, O, X, Z, lesquelles ont au moins un axe de symétrie ? » `corriges.pdf`, p. 4 : « Les lettres qui ont au moins un axe de symétrie sont A, B, H, O et X. » Le corrigé attribue notamment un axe horizontal à B, pourtant les deux boucles d'un B typographique peuvent être de tailles différentes ; la réponse dépend des tracés (notamment B, H, X et O), pas du nom de la lettre. **Correction :** dessiner dans l'énoncé les sept lettres sous forme géométrique normalisée, par exemple un B avec deux lobes identiques, et tracer chacun des axes dans le corrigé. Adapter alors exactement les réponses aux tracés choisis ; pas de simple suite de lettres typographiques.

### Suggestions

- **6E11-04 — Familles de quadrilatères, cas particuliers.** `corriges.pdf`, p. 4, fiche 2 ex. 5 : « Le rectangle a 2 axes de symétrie : les médiatrices de ses côtés. Ses diagonales ne sont pas des axes. » ; « Le triangle isocèle a 1 axe de symétrie : la médiatrice de sa base. » ; « Le parallélogramme n'a aucun axe de symétrie. » `cours.pdf`, p. 2, exemple 4 : « ① rectangle : 2 axes ; ② triangle isocèle (dessiné) : 1 axe ; ③ parallélogramme : aucun axe ; ④ carré : 4 axes. » Les nombres sont exacts pour les figures dessinées ; ils ne sont pas des propriétés de toute la famille (carré rectangle, triangle équilatéral isocèle, rectangle/losange parallélogrammes). **Suggestion :** écrire « Ce rectangle non carré... », « ce triangle isocèle non équilatéral... », « ce parallélogramme qui n'est ni un rectangle ni un losange... ». « L'essentiel », dernier item, précise déjà « un rectangle qui n'est pas un carré ».
- **6E11-05 — Correspondance des lettres et des constructions.** `fiche1.pdf`, p. 1, ex. 6 : « Trace un segment [GH] de 7 cm et construis sa médiatrice au compas. » Le schéma attenant porte A et B, tandis que le corrigé utilise G et H. C'est apparemment le schéma générique de la méthode. **Suggestion :** remplacer A et B par G et H, ou le légender comme « exemple de construction sur [AB] ». 

## 6e ch. 12 — Durées et horaires

### Erreurs certaines

- **6E12-01 — Durée et écriture décimale confondues.** `cours.pdf`, p. 1, Unités : « Attention : les durées ne sont pas décimales : 1 h 30 min = 1,5 h, mais 1,30 h ≠ 1 h 30 min. » « Je fais le point », Q1 petit rappel : « Les durées ne sont pas décimales : 1 h = 60 min, et non 100 min. » Une durée peut parfaitement s'exprimer en heures décimales, comme le montre d'ailleurs 1,5 h. **Correction :** « Les heures et minutes ne se convertissent pas par un facteur 10 ou 100 : 1 h = 60 min. Une durée peut s'écrire 1 h 30 min ou 1,5 h ; 1,30 h = 1 h 18 min, ce n'est pas 1 h 30 min. » Ne pas opposer la grandeur durée aux nombres décimaux.
- **6E12-02 — Formules générales incomplètes au passage de minuit.** `cours.pdf`, p. 1, méthodes §2 et §3 : « Horaire de départ + durée = horaire d'arrivée. » et « Durée = horaire d'arrivée − horaire de départ. » p. 2, Je retiens n°3 et 4 ; mêmes rappels dans « Je fais le point » Q2, Q3 (et Q6 pour remonter). Si les horaires désignent seulement des heures sur une horloge, 23 h 30 + 45 min ne s'affiche pas 24 h 15 mais 0 h 15 le lendemain ; de 22 h 30 à 6 h 15 le lendemain, soustraire directement donne une valeur négative, pas 7 h 45. La fiche 2 ex. 1c et 3c traite précisément ces situations avec des corrigés corrects. **Correction :** préciser que départ et arrivée sont le même jour pour la formule directe ; si l'on passe minuit, compter jusqu'à minuit, puis à partir de 0 h (et autant de jours entiers que nécessaire). Préciser « le lendemain » dans l'ex. 3c ; conserver les calculs des corrigés.
- **6E12-03 — Départ du domicile non donné.** `activite.pdf`, p. 1, situation : « Inès va au cinéma. Le bus part à 13 h 45 et le trajet dure 25 min. » Q5 : « Combien de temps Inès est-elle partie de chez elle, si elle rentre à 17 h 30 ? » `activite-corrige.pdf`, p. 1, Q5 : « Inès part à 13 h 45 et rentre à 17 h 30. » L'heure de départ du bus ne donne pas celle de départ du domicile, qui peut précéder le bus. Le résultat 3 h 45 n'est justifié qu'en assimilant les deux. **Correction :** « Combien de temps s'écoule entre le départ du bus à l'aller et son retour chez elle à 17 h 30 ? » (3 h 45) ou préciser dans les données qu'elle part de chez elle à 13 h 45. 

### Suggestions

- **6E12-04 — Lignes du temps schématiques.** `cours.pdf`, p. 1, ex. 2 : « + 15 min », « + 2 h », « + 20 min » : les trois arcs sont de même largeur ; même situation ex. 4, fiche 2 ex. 4, corrigés, activité corrigée et « Je fais le point » Q2 à Q5. Par exemple, le SVG Q5 met 9 h 47, 10 h et 12 h 15 aux abscisses 34, 150 et 266, donc deux longueurs égales malgré des durées de 13 et 135 min. Ces schémas sont valables comme aides au calcul mais ne représentent pas une graduation proportionnelle ; c'est particulièrement trompeur pour des élèves qui viennent de travailler les droites graduées. **Suggestion :** légender une fois « Schéma des étapes, non à l'échelle » dans les supports ou rendre les écarts proportionnels si les étiquettes restent lisibles. Les horaires et les durées indiqués sont exacts.
- **6E12-05 — Renvoi de remédiation.** `autoeval.pdf`, p. 1, Q1 et « L'essentiel » premier item : « Fiche 1, ex. 1 ». Cet exercice entraîne à lire les aiguilles, non à distinguer un horaire d'une durée. **Suggestion :** renvoyer en priorité à « Cours, §1 (Vocabulaire) », ou ajouter à l'exercice 1 une petite question de distinction.

## 6e ch. 13 — Fractions (2) et pourcentages

### Erreurs certaines

- **6E13-01 — Condition non nulle disparue dans le résumé.** `cours.pdf`, p. 3, Je retiens n°1 : « Je multiplie ou je divise numérateur et dénominateur par le même nombre : la fraction ne change pas. » Le cours p. 1 et le petit rappel Q1 en ligne donnent la règle exacte (« non nul »). Multiplier le numérateur et le dénominateur par 0 produit 0/0, qui n'est pas défini ; diviser par zéro est impossible. **Correction :** « ... par le même nombre non nul : la fraction ne change pas de valeur. » Préciser « entier commun non nul » pour les divisions de simplification quand l'objectif est de conserver numérateur et dénominateur entiers.
- **6E13-02 — Pourcentage égalé à un montant.** `cours.pdf`, p. 2, ex. 9 : « 10 % de 80 = 8, donc 30 % = 3 × 8 = 24 € ». 30 % = 0,30 ; ce n'est pas 24 €. La quantité correspondant à 30 % de 80 € vaut 24 €. **Correction :** « 10 % de 80 € = 8 €, donc 30 % de 80 € = 3 × 8 € = 24 €. » La réponse de « L'essentiel » et le rappel en ligne distinguent correctement ces deux objets.
- **6E13-03 — Somme strictement supérieure : zéro fait exception.** « Je fais le point », Q6, petit rappel : « Une somme de deux nombres positifs est toujours plus grande que chacun d'eux. » En vocabulaire mathématique français, 0 est positif (au sens large). Par exemple 2 + 0 = 2, et non strictement plus grand que 2. Le raisonnement concret 1/2 + 1/3 > 1/2 > 2/5 est bien exact. **Correction :** « La somme de deux nombres strictement positifs est strictement supérieure à chacun des deux termes. » Ou « La somme de deux nombres positifs ou nuls est supérieure ou égale à chacun des deux termes. »

### Suggestions

- **6E13-04 — Comparaison à l'unité, compléter la troisième situation.** `cours.pdf`, p. 1, Comparer à 1 : « Si le numérateur est plus petit que le dénominateur, la fraction est inférieure à 1. S'il est plus grand, elle est supérieure à 1. » La fiche 1 ex. 3c demande justement 6/6 et son corrigé dit que la fraction vaut 1. **Suggestion :** rétablir explicitement « Si le numérateur est égal au dénominateur (non nul), la fraction vaut 1. » 
- **6E13-05 — Clarifier le pourcentage d'une remise.** `cours.pdf`, p. 2, exemple 10 : « Un jean à 40 € est soldé à 25 %. » `fiche2.pdf`, p. 1, ex. 7 : « Un manteau à 90 € est soldé à 30 %. » Usuellement ces expressions désignent une remise, mais « à 30 % » peut être compris comme un prix équivalant à 30 % de l'ancien. **Suggestion :** « bénéficie d'une réduction de 25 %/30 % sur son prix initial », sans changer les résultats.

## 6e ch. 14 — Aires

### Erreurs certaines

- **6E14-01 — Condition de non-superposition après découpage.** « Je fais le point », Q7, petit rappel : « L'aire d'une figure ne change pas quand on la découpe et que l'on déplace les morceaux. » Si l'on superpose les morceaux, l'aire de la figure résultante diminue. Par exemple, deux carrés contigus de 1 cm² occupent une aire totale de 2 cm² ; une fois exactement superposés, leur réunion a une aire de 1 cm². **Correction :** « L'aire d'une figure ne change pas lorsqu'on la découpe puis qu'on réassemble tous ses morceaux sans les superposer ni en perdre. » La somme des aires des rectangles dans les exercices reste correcte.

### Suggestions

- **6E14-02 — Distinguer aire et surface ; préciser les unités.** `activite.pdf`, p. 1, Q3 : « Les parcelles ① et ② ont-elles la même forme ? la même surface ? » `activite-corrige.pdf`, p. 1, Q3 : « Elles ont la même surface : 12 carreaux chacune. » Deux surfaces distinctes peuvent avoir une aire égale ; la surface est la figure, l'aire sa mesure. Le cours p. 1 le définit bien. **Suggestion :** « Ont-elles la même forme ? la même aire ? » et « Elles ont la même aire : 12 m² chacune (12 carreaux d'un mètre carré). » `corriges.pdf`, p. 1, ex. 1 : « L'aire de chaque figure est le nombre de carreaux qui la forment. » préciser « lorsque l'on prend l'aire d'un carreau comme unité », comme prévu par l'énoncé.
- **6E14-03 — Sens des conversions dans le résumé.** `cours.pdf`, p. 2, Je retiens n°2 : « 1 m² = 100 dm² = 10 000 cm² ; on multiplie par 100 d'une unité à la suivante. » Le §2 et le rappel Q2 en ligne distinguent le bon sens du changement d'unité. **Suggestion :** « À chaque passage vers l'unité immédiatement plus petite, on multiplie par 100 ; vers l'unité immédiatement plus grande, on divise par 100. » 
- **6E14-04 — Hypothèses géométriques visibles.** `fiche2.pdf`, p. 1, ex. 5 : « Calcule l'aire de cette figure (les figures ne sont pas à l'échelle). » Figure en L, quatre cotes 5, 6, 4 et 8 cm, trait de partage en pointillés mais pas de codages d'angles droits. Le corrigé p. 4 part de deux rectangles ; l'intention est claire. **Suggestion :** « La figure est formée de deux rectangles accolés » ou coder les angles droits pour justifier les calculs 5 × 6 et (8 − 5) × 4 sans s'appuyer sur l'apparence du dessin. Ex. 6 : préciser « un mur rectangulaire [...] une fenêtre rectangulaire », bien que la situation usuelle soit comprise. Même amélioration possible sur l'exemple 6 du cours.

## Contrôle des réponses

### 6e ch. 11

- Cours : médiatrice = perpendiculaire passant par le milieu ; M équidistant donc MB = 3,5 cm ; NA = NB implique N sur la médiatrice ; rayon strictement > AB/2 ; symétrie axiale : distances à l'axe égales sur la perpendiculaire, point de l'axe invariant. Figures : exemple 3, même nombre de carreaux de part et d'autre ; exemple 4, axes des figures précises = 2, 1, 0, 4. Applications : milieu EF à 3,5 cm ; PF = 5 cm ; K' à 3 cm de l'axe sur la même perpendiculaire de l'autre côté ; triangle équilatéral 3 axes.
- F1 ex. 1 : oui, I milieu et angle droit ; ex. 2 : 4 cm, 7,2 cm ; ex. 3 : K sur la médiatrice de [AB] ; ex. 4 : AB = AC implique A sur la médiatrice de [BC] ; ex. 5 : milieu à 4,5 cm ; ex. 6 : rayon > 3,5 cm, 2 intersections. F2 ex. 1 : constructions par perpendiculaires et report des longueurs ; ex. 2 : point lui-même ; ex. 3 : symétrie du tracé en L correcte (sommet le plus proche à 3 carreaux) ; ex. 4 : 6 cm, 40° ; ex. 5 : 2, 1, 0, 4 ; ex. 6 : A, B, H, O, X sous l'hypothèse des lettres normalisées du corrigé (voir 6E11-03).
- Activité : A et B distants de 8 cm ; positions C, D, E aux distances 5, 6 et 7 cm de chaque extrémité (distances au milieu respectives 3, √20 et √33 cm ; vérification géométrique hors niveau, non à enseigner ici) ; positions sur la médiatrice ; milieu 4 cm de A et B, possible.
- Autoévaluation Q1 : droite perpendiculaire au segment en son milieu ; Q2 3 cm ; Q3 arcs de même rayon > AB/2 ; Q4 médiatrice si A hors de l'axe ; Q5 4.
- L'essentiel : médiatrice de [CD] ; P sur la médiatrice de [AB] ; rayon 3 cm insuffisant pour EF = 8 cm, rayon > 4 cm ; B invariant ; rectangle non carré 2 axes.
- En ligne Q1 3 cm ; Q2 4 axes ; Q3 les deux conditions ; Q4 rayon > 3 cm, deux intersections ; Q5 report perpendiculaire de la distance ; Q6 définition ; Q7 rayon > AB/2 ; Q8 médiatrice sous hypothèse A hors de (d). SVG : axes et diagonales du carré exacts, médiatrice au centre, arcs égaux et intersections sur l'axe, segment [AA'] perpendiculaire à l'axe en son milieu.

### 6e ch. 12

- Cours : horloge 8 h 45 ; 2 h 15 min = 135 min ; 200 min = 3 h 20 min ; 0,5 h = 30 min, 0,25 h = 15 min, 0,75 h = 45 min ; film fin 11 h 20 ; ex. 3 = 16 h 15 ; train 3 h 35 min ; ex. 5 = 2 h 25 min ; Sami 7 h 10. Applications : 220 min, 2 h 30 min ; 17 h 35 ; 55 min ; 8 h 45.
- F1 ex. 1 : 8 h 45 et 3 h 10, les aiguilles courtes sont aux bons emplacements ; ex. 2 : 120, 95, 185, 30 min ; ex. 3 : 1 h 30 min, 2 h 55 min, 1 h 45 min.
- F2 ex. 1 : 10 h 15, 16 h 15, 0 h 15 lendemain ; ex. 2 : 9 h 25, 6 h 35 ; ex. 3 : 1 h 35, 2 h 25, 7 h 45 (lendemain) ; ex. 4 : 20 min + 3 h + 15 min = 3 h 35 min ; ex. 5 : 12 h 53 ; ex. 6 : 4 × 55 + 15 = 235 min, fin à 12 h ; ex. 7 : 300 ans, 2 000 ans, 7 siècles, 40 siècles ; ex. 8 : 18 siècles entiers, 150 ans.
- Activité : 14 h 10, 20 min, 16 h 20, les deux bus sont postérieurs à la fin, le premier à 16 h 35 (attente 15 min), 3 h 45 entre le départ du bus et le retour. Énoncé Q5 à préciser.
- Autoévaluation : durée ; 130 min ; 11 h 15 ; 1 h 30 min ; calcul par étapes ; 600 ans, 50 siècles.
- L'essentiel : horaire ; 3 h 20 min ; 16 h 25 ; 3 h 40 min ; 1 h 30 min ; 9 siècles.
- En ligne Q1–Q9 : 130 min ; 11 h 15 ; 1 h 30 ; horaire 20 h 45, durée 1 h 30, fin 22 h 15 ; 2 h 28 min ; 20 h 05 (fin 21 h 55, séance suivante 20 h 30 fin 22 h 20) ; 600 ans et 50 siècles ; durée ; calcul par étapes. Les délais des schémas correspondent exactement aux horaires, mais les abscisses sont schématiques (6E12-04).

### 6e ch. 13

- Cours : 2/3 = 4/6 = 8/12 ; 3/5 = 12/20 ; 18/24 = 3/4 ; 2/3 < 5/6 ; 2 < 11/4 < 3 ; ex. 5 : 5/7, 1/2 ; ex. 6 : 3/4 ; ex. 7 : 6/5 ; ex. 8 : 45 € ; ex. 9 : 24 € (noter 30 % de 80 €, non 30 % seul) ; ex. 10 : réduction 10 €, prix 30 €. Applications : 12/21 ; 3/8 < 5/8 < 7/8 < 1 ; 7/9 et 2/3 ; 30 €.
- F1 ex. 1 : 4, 6, 175, 3 ; ex. 2 : 3/4, 5/7, 2/3, 2/5 ; ex. 3 : <, >, =, < par rapport à 1 ; ex. 4 : 3/4 < 7/8 ; 5/6 > 2/3 ; 3/5 < 7/10 ; ex. 5 : 3 < 7/2 < 4 ; 3 < 13/4 < 4 ; 4 < 22/5 < 5 ; ex. 6 : 1/2 < 7/12 < 2/3 < 5/6.
- F2 ex. 1 : 5/7, 1/3, 2 ; ex. 2 : 3/4, 1/2, 7/10 ; ex. 3 : 6/7, 15/4, 5/2 ; ex. 4 : 16, 75, 35 ; ex. 5 : 35, 20, 45, 30 ; ex. 6 : les 35 carreaux sur 100 représentent 35 % ; ex. 7 : 63 € (réduction 27 €) ; ex. 8 : 5/8 mangés, 3/8 restants ; ex. 9 : 24 L puis 36 L ; ex. 10 : exemples de problèmes corrects (15 élèves, 3/5 du livre).
- Activité : quantités identiques ; multiplication par 2 puis 4 ; 6/9, 10/15, 20/30 ; 3/4 > 2/3 car 9/12 > 8/12, pas parce que 3 > 2 et 4 > 3 ; contre-exemple 3/5 < 2/3. Les tablettes ont des dimensions identiques et parts 2/3, 4/6, 8/12 effectivement représentées.
- Autoévaluation : 3/5 ; 2/3 < 5/6 ; 3/4 ; 15 ; 12 ; 1/2 ; exemple correct 12 crayons.
- L'essentiel : 3/4 ; 3/4 > 5/8 ; 1/2 ; 18 ; 27 ; 3/8 du gâteau ; exemple jus 3/4 L.
- En ligne Q1–Q5 identiques au PDF ; Q6 5/6 et non 2/5 ; Q7 1/2 ; Q8 12, exemple des crayons correctement formulé. SVG : 15/25 et 3/5 exacts, 4 et 5 sixièmes, 3/4, 3 parts sur 4 de 5, 2 parts sur 10 de 6, 1/2 et 2/5 corrects ; quadrillages des PDF 25 % et 35 % corrects ; graduation 11/4 = 2,75 correctement placée.

### 6e ch. 14

- Cours : aires 12, 12, 13 carreaux ; unités 3,5 m² = 350 dm² = 35 000 cm² ; 4 cm² = 400 mm² ; 2 500 cm² = 25 dm² ; 1 ha = 10 000 m² ; aires 24 cm², 25 cm², 10 000 cm² = 1 m² ; figure composée 30 + 12 = 42 cm² ou 48 − 6 = 42 cm², périmètre 5 + 2 + 3 + 4 + 8 + 6 = 28 cm. Applications : 700 dm² et 4,5 dm² ; 31,5 cm² ; 7 cm ; non, exemple carré 4 × 4 (P = 16 cm) et rectangle 8 × 2 (P = 20 cm), aire commune 16 cm².
- F1 ex. 1 : 12, 12, 13 carreaux ; ex. 2 : 1 × 10 et 2 × 5, même aire 10, périmètres 22 et 14 côtés de carreau ; ex. 3 : 300 dm², 700 cm², 5 cm², 20 000 cm² ; ex. 4 : 450 dm², 30 cm², 12,5 dm², 30 000 m² ; ex. 5 : 14 000 cm² < 1,5 m² < 1 600 dm² (140 < 150 < 1 600 dm²).
- F2 ex. 1 : 40 cm², 49 m², 9 cm² ; ex. 2 : 15 000 cm² = 1,5 m² ; ex. 3 : 4 cm ; ex. 4 : 25 cm² ; ex. 5 : 42 cm² ; ex. 6 : 8,8 m².
- Activité : 12, 12, 13 m² ; ③ plus grande ; ① et ② formes différentes, même aire ; périmètres 14 et 16 m ; 4 × 3 = 12. Vérification du quadrillage : parcelle ③ contient 5 + 5 + 2 + 1 carreaux.
- Autoévaluation : non, exemple 16 cm² exact ; 300 dm² ; 28 cm² ; 36 m² ; découpage en rectangles sans recouvrement, ou soustraction d'une partie manquante.
- L'essentiel : 9 cm² chacune, formes différentes ; 2,5 dm² ; 51 cm² ; 81 cm² ; 56 cm².
- En ligne Q1 16 cm² chacune ; Q2 300 dm² ; Q3 28 cm² ; Q4 36 m² ; Q5 20 cm² ; Q6 trois rectangles en carreaux entiers, 1 × 12 (26 cm), 2 × 6 (16 cm), 3 × 4 (14 cm, minimum), à rotation près ; Q7 méthode correcte avec la condition de non-recouvrement. Figures en ligne contrôlées : carré 4×4 et rectangle 8×2 même aire dessinée, carré de référence 10×10, grille 7×4 et 6×6, retrait de quatre carreaux, trois rectangles de 12 unités à la même échelle.

Bilan : 10 erreurs certaines, 9 suggestions facultatives. Les calculs numériques contrôlés sont exacts ; signalements certains : conditions manquantes, propriété mal formulée, données insuffisantes, une égalité entre un pourcentage et un montant. Les figures inspectées sont cohérentes avec les résultats sous les hypothèses mentionnées.

FIN DU RAPPORT
