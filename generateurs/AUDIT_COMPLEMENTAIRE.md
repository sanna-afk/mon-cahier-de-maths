# Audit complémentaire — générateurs de 6e

27 décembre 2026. Suite de [RELECTURE.md](RELECTURE.md), après le commit `0eda12fd95f2767b4d1e615f363f9baabd1e45c2`. Branche `chatgpt-generateurs` seulement. Aucun changement de programme, de page existante, de PDF ni de niveau 5e ; aucune fusion ni publication.

## Résultat

- 39 savoir-faire maintenus, 19 chapitres. Les 19 PDF de cours réels ont été comparés aux notions des générateurs ; 38 fiches et 19 corrigés ont été récupérés en lecture seule. La référence est le site du dépôt au commit `8cf94427a9ac72cde6b8d9d659bf857fa6a03ad7` et le programme officiel identifié dans la première relecture. Le programme reste susceptible d'évoluer d'ici 2027–2028.
- 9 générateurs améliorés (progression et cas limites pour 8, vérification supplémentaire dans le corrigé d'un neuvième). Aucune nouvelle réponse mathématique erronée détectée dans le lot précédent. L'écart entre les unités du cours de volumes et l'ancien générateur est corrigé ; l'ancienne équivalence était vraie mais moins alignée sur le chapitre.
- 29 énoncés modifiés dans l'échantillon initial de 195 ont été résolus à nouveau à partir du texte avant comparaison ; 4 tirages de remplacement ont aussi été refaits pour conserver cinq énoncés distincts par savoir-faire. 195 + 4 réponses concordantes sur le nouvel état.
- 117 000 tirages de régression (1 000 par difficulté et par notion), 19 221 combinaisons supplémentaires aux bornes, 117 parcours d'interface simulée : aucun échec. Les volumes de tests ne signifient pas autant d'énoncés uniques.
- Audit des fiches du site : les 46 exercices des six fiches des chapitres 1–3 ont été refaits (lecture des énoncés, des figures nécessaires, calcul ou construction raisonnée ; comparaison aux corrigés). Un exercice ciblé par chapitre supplémentaire, soit 16, a également été refait. Aucun résultat erroné identifié sur cet échantillon de 62 exercices. Les autres exercices des PDF n'ont pas tous été résolus ; ce n'est pas un audit exhaustif du site.
- **Mobile : toujours non validé en navigateur réel.** La tentative supplémentaire d'installation de Chromium via Playwright échoue (téléchargement refusé, HTTP 403) ; le contrôle CSS/DOM reste seul disponible.

## Corrections des générateurs

| Chapitre | Générateur | Avant | Après |
|---|---|---|---|
| 1 | `rang` | Seul le chiffre des dixièmes, jamais nul | Dixièmes, centièmes, millièmes selon le niveau ; zéro possible ; écriture complétée par les zéros nécessaires pour que le rang demandé soit visible. |
| 4 | `filtre` | Un même critère « au moins » aux trois niveaux | « Au moins », « strictement plus de », « au plus », avec correction du seuil et les cas 0 et 4 trajets. |
| 5 | `quotient-fraction` | Même liste de dénominateurs aux niveaux standard et approfondissement | Découverte : 2, 5, 10 ; standard : 2, 4, 5, 10 ; approfondissement : 4, 8, 20, 25. Toujours une écriture décimale finie. |
| 7 | `type-angle` | 4 types proposés, mêmes tirages aux niveaux 1 et 2 | Les six types du cours, dont nul (0°) et plein (360°) ; options adaptées au niveau et intervalles stricts. |
| 10 | `somme-difference` | Méthode juste, sans vérification finale | Ajout des deux contrôles : somme des parts et différence des parts. |
| 15 | `echelle` | Valeurs entières et mêmes échelles aux trois niveaux | 1/100 en découverte, plusieurs échelles en standard, longueurs décimales en approfondissement. Conversion exacte. |
| 18 | `probabilite` | Ni événement impossible ni événement certain | Introduction des probabilités 0 et 1, avec justification spécifique dans la correction. |
| 18 | `frequence` | N'importe quel effectif sauf 0 et n ; difficulté sans effet | Pièce explicitement équilibrée, effectifs réalistes à titre d'exercices construits, nombre de lancers variable selon la difficulté et comparaison avec 1/2. Les données ne sont pas une véritable simulation binomiale ; des séries plus extrêmes restent théoriquement possibles. |
| 19 | `contenance` | Conversion dm³ → L, identité numérique | Conversion cm³ → L conforme au cours (§4), relation 1 000 cm³ = 1 L fournie, résultat entier puis au dixième puis jusqu'au millième. |

**Décompte : 9 générateurs modifiés**, dont 8 modifications de progression/consigne/cas limites et 1 ajout de vérification. Pas de nouveau savoir-faire. Les choix de progression sont pédagogiques, et non des exigences supplémentaires du BO.

## Correspondance des 39 notions avec les cours de la 6e

Les sections indiquées renvoient à `6e/chXX/cours.pdf` (numéro de section dans le PDF), les fiches à `fiche1.pdf` ou `fiche2.pdf`. Cette table confronte les notions aux cours effectivement lus, pas seulement au titre des chapitres. Certaines activités du cours demandent un dessin ou l'usage d'instruments ; les générateurs textuels n'ont pas vocation à les remplacer.

| Ch. | Notions (identifiants) | Sections du cours | Exemples de rapprochement avec les fiches |
|---|---|---|---|
| 1 | `comparer`, `arrondir`, `rang` | §4, §5, §2 | F2 ex.1 et 5 ; F1 ex.4 et 6 |
| 2 | `milieu`, `cercle` | §3, §4 | F1 ex.7–8 ; F2 ex.2 |
| 3 | `somme`, `difference` | §2, §3 | F1 ex.4, 6 |
| 4 | `effectif`, `filtre` | §3 et 5, §4 | F2 ex.5 (total), ex.3 (comparaisons) |
| 5 | `partage`, `quotient-fraction` | §1, §2–3 | F1 ex.1 et 5 ; F2 ex.1 |
| 6 | `produit`, `puissance-dix` | §2, §1 | F2 ex.1 ; F1 ex.1–2 |
| 7 | `type-angle`, `bissectrice` | §2, §5 | F1 ex.3 ; F2 ex.3–4 |
| 8 | `perimetre`, `longueur-conversion` | §2, §1 | F1 ex.4 et 1 |
| 9 | `division-euclidienne`, `division-decimale` | §1, §2 | F1 ex.1, 3 ; F2 ex.1 |
| 10 | `somme-difference`, `motif` | §1, §2 | F1 ex.2 ; F2 ex.1–2 |
| 11 | `mediatrice`, `symetrie` | §2, §4 | F1 ex.2 ; F2 ex.4 |
| 12 | `duree`, `horaire` | §3, §2 | F2 ex.3 et 1 |
| 13 | `somme-fractions`, `fraction-nombre`, `pourcentage` | §3, §4, §5 | F2 ex.1, 4, 5 |
| 14 | `aire`, `aire-conversion` | §3, §2 | F2 ex.1 ; F1 ex.3 |
| 15 | `proportionnalite`, `echelle` | §3, §5 | F1 ex.5 ; F2 ex.3 |
| 16 | `triangle-angles`, `triangle-existence` | §3, §5 | F2 ex.1 et 6 |
| 17 | `boucle` | §2–3 | F2 ex.2 (boucle d'instructions, pas seulement calcul) |
| 18 | `probabilite`, `frequence` | §2–3, §4 | F2 ex.1, 5–6 (interprétation d'expérience) |
| 19 | `volume`, `contenance` | §3, §4 | F2 ex.1 et 3 |

La fréquence reste une application guidée de l'approche fréquentiste, et la contenance une application du cours avec équivalence fournie : ne pas les présenter comme des définitions/connaissances exigibles autonomes si le BO ne les formule pas comme telles. Les constructions, diagrammes, lectures de figures, mesures et problèmes plus ouverts restent à travailler avec les fiches.

## Recalculs indépendants — nouvelles formulations

Sur le tirage reproductible de la première relecture (graine 20271227 ; difficultés 0,1,2,1,2), pour les notions où les questions ou formules changent :

| Notion | Mes cinq réponses, dans l'ordre (y compris les questions non changées) |
|---|---|
| `rang` | 0,1 ; 0,01 ; 0,005 ; 0,06 ; 0,003 |
| `filtre` | 4 ; 1 ; 0 ; 2 ; 2 |
| `quotient-fraction` | 1,5 ; 1,8 ; 1,4 ; 0,4 ; 1,75 |
| `type-angle` | Droit ; Nul ; Nul ; Aigu ; Obtus |
| `echelle` | 3 ; 15 ; 232,5 ; 2,5 ; 8,8 (m) |
| `probabilite` | 3/6 ; 3/6 ; 5/10 ; 6/8 ; 1 |
| `frequence` | 1/10 ; 27/40 ; 32/50 ; 23/40 ; 26/50 |
| `contenance` | 7 ; 10,4 ; 2,973 ; 12,4 ; 0,966 (L) |

Tous les résultats sont équivalents à la réponse attendue. Doublons éliminés par la seconde graine : rayon 1 cm → 2 cm ; angle 360° → plein ; 0,39 m² → 39 dm² ; dé à 6 faces, strictement inférieur à 3 → 1/3. Ces quatre réponses ont été établies à partir du seul énoncé et sont intégrées à `test-relecture.mjs`.

## Audit des PDF du site (lecture seule)

### Fiches des trois premiers chapitres

| Ch. | Exercices refaits | Quelques contrôles significatifs |
|---|---:|---|
| 1 | 17 (F1 : 9, F2 : 8) | F1 ex.3 : 8, 58, 6 et 583 046 ; ex.7 : 0,2 / 0,5 / 0,9 ; ex.8 : 3,21 / 3,25 / 3,28 (figures lues). F2 ex.4 : 7,36 ; ex.5 : retenue de 12,962 à 13,0 au dixième ; ex.8 : 3,3 puis 3,33, pas d'écriture décimale finie. |
| 2 | 15 (F1 : 8, F2 : 7) | F1 ex.4 : 4 cm, 6,5 cm, 3,2 cm, vérifiés sur la figure à trait étalon ; ex.5 : AB plus long (env. 4,6 vs 4,4 cm) ; ex.6 : oui, non, non ; ex.8 : IJ = 5 cm. F2 ex.4 : deux intersections des cercles ; ex.6 : seuls V1 et V3 (lecture de carte et échelle) ; ex.7 : perpendiculaire, parallèle, perpendiculaire, ni l'un ni l'autre. |
| 3 | 14 (F1 : 7, F2 : 7) | F1 ex.5 : 2,45 + 1,78 = 4,23 ; ex.7 : mauvaise règle de soustraction chiffre à chiffre, résultat correct 15,55. F2 ex.5 : 39,95 km ; ex.6 : 21,15 € et monnaie 8,85 € ; ex.7 : Ina 9,80 €, Sam 5,20 €. |

Les réponses et méthodes de ces 46 exercices concordent avec les corrigés PDF. Les exercices de construction sont contrôlés par leur démarche et la lecture de la figure, pas par réalisation au compas physique ; les mesures sont vérifiées à partir des proportions du PDF. Aucun changement aux PDF.

### Un exercice ciblé par chapitre restant

| Ch. | Fiche/exercice | Réponses indépendantes concordantes avec le corrigé |
|---|---|---|
| 4 | F2 ex.3 | Inès, Sami, Yanis ; Adam, Lou, Tom. Respect de l'inclusion du seuil. |
| 5 | F2 ex.1 | 3 entier ; 3,5 décimal non entier ; 2/3 non décimal ; 0,7 décimal non entier. |
| 6 | F2 ex.1 | 25,8 ; 4,5 ; 0,28 ; 44,1. |
| 7 | F1 ex.3 | Aigu, droit, obtus, plat, aigu, obtus. |
| 8 | F1 ex.4 | 23 cm ; 9,2 m ; 4,2 m. |
| 9 | F2 ex.1 | 6,3 ; 4,9 ; 1,34. |
| 10 | F1 ex.2 | 10 ans (fils), 40 ans (père). |
| 11 | F1 ex.2 | MB = 4 cm ; NA = 7,2 cm. |
| 12 | F2 ex.1 | 10 h 15 ; 18 h 15 ; 0 h 15 le lendemain. |
| 13 | F2 ex.1 | 4/5 ; 1/3 ; 2. |
| 14 | F1 ex.3 | 300 dm² ; 700 cm² ; 5 cm² ; 20 000 cm². |
| 15 | F2 ex.3 | 3 m ; 7,5 m ; 12 m. |
| 16 | F2 ex.6 | Constructions : possible, impossible, alignement (triangle non aplati impossible). |
| 17 | F2 ex.2 | Répéter 3 fois [avancer de 4, tourner à droite]. |
| 18 | F2 ex.1 | 1/6 ; 2/3 ; 1/3. |
| 19 | F2 ex.3 | 3 000 cm³ ; 0,5 L ; 250 cm³. |

### Points à transmettre pour les cours ou fiches (sans les modifier)

- **Ch. 6, cours §1, p. 1 :** la multiplication par 10, 100, 1 000 rend le nombre plus grand si celui-ci est strictement positif. Ajouter l'exception 0 : 0 × 10 = 0. Le raccourci général est inexact pour zéro.
- **Ch. 7, cours « Je retiens », p. 3 :** l'indication « Aigu : moins de 90° » englobe à tort 0° pris littéralement, alors que le même cours distingue l'angle nul. Préciser 0° < mesure < 90° et 90° < mesure < 180° pour l'obtus. Le générateur utilise ces intervalles stricts.
- **Ch. 9, cours §1 :** préciser les entiers naturels, b > 0 et 0 ≤ r < b pour la division euclidienne. Le générateur pose déjà la condition complète. C'est une précision de définition, pas un résultat de fiche erroné.
- **Ch. 2, cours §6 :** selon la convention adoptée pour des droites confondues, « elles ne se coupent jamais » peut être à préciser en « deux droites distinctes sans point commun ». À valider pédagogiquement ; non classé erreur certaine.
- **Ch. 18, cours §4 :** éviter de laisser croire que la fréquence se rapproche monotonement de la probabilité à chaque lancer ; elle a tendance à s'en rapprocher pour un grand nombre d'essais indépendants. Distinguer une fluctuation normale d'une certitude sur le caractère équilibré d'un dé ou d'une pièce. À préciser, non classé erreur de calcul.

## Tests et limites techniques

```
node generateurs/test-generateurs.mjs
node generateurs/test-relecture.mjs
node generateurs/test-interface.mjs
node generateurs/test-bornes.mjs
```

Voir [RESULTATS.txt](RESULTATS.txt) et [RESULTATS_BORNES.txt](RESULTATS_BORNES.txt). Le quatrième script recalcule chaque réponse à partir de la chaîne de l'énoncé et de la formule (sans `meta`, sans lire la réponse attendue pour produire son oracle). Calcul rationnel exact indépendant par `BigInt`. À chaque appel aléatoire : 0, 0,25, 0,5, 0,75, 1 − epsilon, puis 36 tirages sur les seuils de l'arrondi. Il teste 23 cas limites explicites, notamment zéro, 0/1 en probabilité, égalités de décimaux, demi-arrondis, reste nul/maximal, triangles impossibles et aplatis. Il contrôle 15 119 égalités et 4 100 relations numériques des étapes de correction ; 1 155 paires d'expressions n'ont pas été analysées par le parseur (variables, unités et pourcentages). Ne pas assimiler ces tests à une preuve exhaustive de la justesse de toutes les corrections rédigées.

Le balisage des expressions et les classes CSS `math-inline`, `math-line` et `math-content` sont toujours insécables (`white-space: nowrap`, défilement horizontal si nécessaire). Ce contrôle statique ne certifie pas l'affichage en particulier sur Safari/iOS, en zoom ou au lecteur d'écran. Le test Chromium prévu (702 parcours à 320/375/414 px, 2 thèmes) reste à exécuter sur un poste équipé, puis à confirmer sur téléphone physique. L'installation supplémentaire du navigateur a rencontré un refus HTTP 403. Aucune affirmation de succès visuel réel.

La limite de certaines petites banques d'énoncés (p. ex., probabilités, pourcentages, types d'angles) est structurelle : les répétitions sont possibles. Les niveaux de difficulté ne couvrent pas toutes les méthodes décrites dans le cours ; pas d'extension de catalogue sans choix pédagogique.
