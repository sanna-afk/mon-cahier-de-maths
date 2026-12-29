# Générateurs d’exercices et tests — collège et lycée

**Extension aux quatre niveaux, 27 décembre 2026. Non publiée.**

La même interface permet de s’entraîner et de faire un test en 6e, 5e, 4e ou 3e. Choisir le niveau, puis le chapitre ou l’ensemble de la classe. Total : **75 chapitres, 152 savoir-faire**, chacun avec trois difficultés. Le paramètre URL facultatif `?niveau=4e` fonctionne dans l’entraînement et le test ; sans paramètre, la 6e reste le niveau par défaut.

Depuis le 28 décembre 2026, le test présente un **bilan indicatif par compétences en 6e, 5e et 4e**, et en 3e une **note sur 20 accompagnée du même bilan**. Les niveaux de maîtrise ne sont attribués qu’avec au moins quatre réponses valides par compétence ; les autres restent à confirmer ou non évaluées. Voir [BILAN_COMPETENCES.md](BILAN_COMPETENCES.md).

Voir [EXTENSION_COLLEGE.md](EXTENSION_COLLEGE.md) pour le catalogue des nouvelles notions, le périmètre de programme, les résultats des contrôles et les limites (vérification mobile réelle à faire). Le contenu de la banque 6e n’a pas changé.

## Extension lycée — 28 décembre 2026 (non publiée)

Le même générateur offre désormais les dix parcours du cahier : les quatre niveaux du collège et les six parcours du lycée (2de, 1re spécialité, 1re sans spécialité, terminale spécialité, maths complémentaires et maths expertes). **156 chapitres, 314 savoir-faire**, dont 81 chapitres et 162 savoir-faire nouveaux au lycée, à trois difficultés. En 3e et au lycée, le test donne une note sur 20 et un bilan indicatif par compétences ; en 6e–4e, un bilan sans note. Pour les paramètres, les tests, les programmes applicables en 2027–2028 et les limites, voir [EXTENSION_LYCEE.md](EXTENSION_LYCEE.md).

## Cinq nouveaux outils de révision — 29 décembre 2026 (non publiés)

Depuis l’entraînement ou le test, le lien **Mes outils de révision** ouvre [parcours.html](parcours.html). Les dix parcours du cahier y sont disponibles.

1. Diagnostic et révisions personnalisées, avec périmètre correspondant aux chapitres étudiés.
2. Cinq automatismes par jour, renouvelés à la date locale ; possibilité de limiter la progression.
3. Fiches et évaluations imprimables, sujets A/B et corrigés séparés ; fonction d’impression/enregistrement PDF du navigateur.
4. Banque de 54 erreurs types rédigées, avec accès au savoir-faire associé.
5. Brevet et bac : mini-séries chronométrées facultativement, sujets et corrigés du cahier, liens ministériels, nouveau sujet blanc original de brevet.

Le suivi est conservé dans la session ; une mémorisation sur **cet appareil uniquement** peut être activée volontairement et effacée. Les réponses et le suivi ne sont pas transmis. Les tests existants restent sans compte ni stockage ; seuls les résultats des séries du nouvel espace alimentent le suivi. Aucune page du site principal n’a changé, aucune fusion ni mise en ligne.

Voir [OUTILS_REVISION.md](OUTILS_REVISION.md) pour les choix pédagogiques, les contrôles réalisés et les essais mobiles et PDF à terminer avant publication.

## Relecture pédagogique et figures — 28 décembre 2026

Voir [RELECTURE_PEDAGOGIQUE.md](RELECTURE_PEDAGOGIQUE.md) : notations, vocabulaire, figures dynamiques en entraînement et en test, vérifications et limites.

## Historique du lot 6e

Le texte qui suit décrit le lot initial, avant l’extension aux autres niveaux et avant le passage au bilan de compétences. Les anciennes mentions de notes sont historiques.

- Branche : `chatgpt-generateurs` ; dossier autonome `generateurs/`.
- Référence de la progression : `index.html` de la branche main, relu au commit `8cf94427a9ac72cde6b8d9d659bf857fa6a03ad7`, programme 2027–2028 tel qu'organisé par Mon cahier de maths. Les 19 titres et numéros correspondent à cette version. Pas de modification dans les pages du site.
- Périmètre : 39 générateurs, 19 chapitres, 3 difficultés. Les exercices sont complémentaires aux cours et fiches, pas un remplacement de toutes les compétences (notamment les constructions instrumentées et les représentations graphiques).
- Pour chaque tirage : consigne, réponse mathématique exacte, indice, correction rédigée en plusieurs étapes, paramètres de test. Entrée numérique par virgule, point ou fraction, y compris écritures équivalentes. Les unités sont indiquées, sans exiger que l’élève les ressaisisse.
- Aucun énoncé ne fait appel à une couleur. Les expressions mathématiques marquées `[[...]]` sont rendues en blocs insécables ; en cas de largeur insuffisante elles défilent horizontalement, sans couper les calculs. Les listes de données et les instructions de programmation peuvent se répartir sur plusieurs lignes.
- L’interface reprend les couleurs, la mise en page façon cahier, le logo du site et le mode sombre. Elle utilise Lexend si la police est installée localement, sinon une police système : aucun appel à Google Fonts.
- Les modules n’utilisent ni API, ni IA, ni compte, ni stockage navigateur, ni publicité, ni appel réseau (CSP `connect-src 'none'`). Les fichiers statiques sont naturellement chargés depuis l'hébergeur ; les réponses, choix et compteurs ne sont pas transmis. Les compteurs disparaissent au rechargement.

## Prévisualisation locale

Depuis le dossier parent qui contient `generateurs/` :

```sh
python3 -m http.server 8000
```

Ouvrir http://localhost:8000/generateurs/ dans le navigateur. Le mode [test complet de 6e](test.html) est accessible depuis « Me tester » ou directement à http://localhost:8000/generateurs/test.html : choix du chapitre, 5 à 40 questions, bilan de compétences (note sur 20 en 3e et au lycée), corrections après validation. Voir [TESTS_COMPLETS.md](TESTS_COMPLETS.md) et [RESULTATS_TESTS.txt](RESULTATS_TESTS.txt). Les liens de retour au cahier nécessitent la racine du dépôt. Un chapitre peut être présélectionné avec `?chapitre=5` ; la notion peut être ajoutée avec `&notion=partage`, la difficulté avec `&difficulte=0` (0, 1, 2).

## Tests reproductibles

```sh
node generateurs/test-generateurs.mjs
node generateurs/test-interface.mjs
node generateurs/test-relecture.mjs
node generateurs/test-bornes.mjs
node generateurs/test-composition.mjs
node generateurs/test-session.mjs
node generateurs/test-competences.mjs
node generateurs/test-session-college.mjs
```

Le premier script exécute **1 000 tirages POUR CHAQUE DIFFICULTÉ de chaque générateur**, avec une graine reproductible. Il vérifie la réponse en recalculant à partir des paramètres (oracles par notion avec comparaisons rationnelles exactes), les contraintes de domaine et plusieurs contrôles de plausibilité, l’unicité des choix, l’acceptation des fractions équivalentes et des décimaux finis avec virgule ou point, le rejet des valeurs erronées, des entrées invalides et de la division par zéro. Il vérifie également la présence de corrections en plusieurs étapes, l'absence de couleurs dans les énoncés et des marqueurs de calcul équilibrés. Pour les réponses libres, une unique valeur rationnelle est acceptée sous plusieurs écritures ; pour les paires, il faut que les deux valeurs soient correctes. Voir `RESULTATS.txt` pour les comptes par générateur.

Le second script utilise un DOM simulé, sans dépendance, et parcourt les 39 × 3 combinaisons. Il contrôle la sélection, la validation, les indices, les corrections, le renouvellement et les compteurs. Il ne rend pas les pages ni la CSS.

Le troisième compare les réponses établies indépendamment sur cinq énoncés distincts par notion. Le quatrième recalcule les résultats à partir du texte affiché, sans paramètres internes, et explore 19 221 combinaisons déterministes avec contrôle des cas limites et des étapes numériques. Voir [RESULTATS_BORNES.txt](RESULTATS_BORNES.txt).

## Relecture avant mise en ligne (Claude)

Voir [RELECTURE.md](RELECTURE.md) pour le bilan indépendant initial du 27 décembre 2026 et le détail des tirages, puis [AUDIT_COMPLEMENTAIRE.md](AUDIT_COMPLEMENTAIRE.md) pour les améliorations, la confrontation aux 19 PDF de cours, les 62 exercices des fiches refaits et les contrôles supplémentaires. [test-mobile.mjs](test-mobile.mjs) fournit le contrôle en navigateur réel à lancer avant publication.

- Poursuivre la validation pédagogique, notamment les constructions et les représentations graphiques. Les 19 cours ont été confrontés aux générateurs et les fiches échantillonnées ; les PDF d'exercices n'ont pas tous été refaits intégralement. Les tests ne constituent pas une preuve exhaustive de la justesse de tous les textes ou de chaque étape de correction.
- Vérifier l’apparence réelle à 320, 375, 768 et 1280 px, avec mode sombre et agrandissement du texte. Le navigateur Chromium n’était pas exécutable dans l’environnement de développement : aucun test visuel réel ni test de lecteur d’écran n’a été réalisé. Les contrôles CSS, HTML et DOM sont statiques/simulés. Vérifier surtout les expressions longues, leur défilement et l’affichage des fractions, ainsi que l’accessibilité des boutons.
- Vérifier l’ouverture sur téléphone iOS et Android, ainsi que sur Safari/Firefox/Chrome. Aucun accès réseau applicatif prévu ; vérifier également l’onglet Réseau du navigateur.
- Les tirages sont renouvelables, non exhaustifs et peuvent se répéter. Certaines notions ont un espace de variation réduit et les trois niveaux ne correspondent pas tous à des activités entièrement différentes.
- Claude décide seul de relier ensuite la page aux menus et chapitres existants, puis de publier. Le lot initial ne modifiait que la 6e ; l’extension aux autres classes reste elle aussi confinée à `generateurs/` sur la branche dédiée, sans changement de `main`.

## Catalogue

**Chapitre 1 — Nombres entiers et décimaux**
- Comparer deux nombres décimaux (`comparer`)
- Arrondir un nombre décimal (`arrondir`)
- Connaître la valeur d’un chiffre (`rang`)

**Chapitre 2 — Distances, milieu, cercles**
- Calculer une longueur connaissant un milieu (`milieu`)
- Passer du rayon au diamètre (`cercle`)

**Chapitre 3 — Additionner, soustraire, problèmes**
- Additionner des nombres décimaux (`somme`)
- Soustraire des nombres décimaux (`difference`)

**Chapitre 4 — Données**
- Calculer un effectif total (`effectif`)
- Sélectionner les données qui répondent à un critère (`filtre`)

**Chapitre 5 — Fractions (1)**
- Écrire la fraction correspondant à un partage (`partage`)
- Passer d’une fraction à une écriture décimale (`quotient-fraction`)

**Chapitre 6 — Multiplier des nombres décimaux**
- Multiplier des nombres décimaux (`produit`)
- Multiplier par 10, 100, 1 000, 0,1, 0,01 ou 0,001 (`puissance-dix`)

**Chapitre 7 — Angles**
- Reconnaître le type d’un angle (`type-angle`)
- Utiliser la bissectrice d’un angle (`bissectrice`)

**Chapitre 8 — Longueurs et périmètres**
- Calculer le périmètre d’un rectangle (`perimetre`)
- Convertir des mètres en centimètres (`longueur-conversion`)

**Chapitre 9 — Diviser**
- Effectuer une division euclidienne (`division-euclidienne`)
- Diviser un nombre décimal par un entier (`division-decimale`)

**Chapitre 10 — Résoudre des problèmes**
- Résoudre un problème somme et différence (`somme-difference`)
- Trouver le nombre d’éléments d’un motif évolutif (`motif`)

**Chapitre 11 — Médiatrice et symétrie axiale**
- Utiliser la propriété de la médiatrice (`mediatrice`)
- Utiliser la conservation des longueurs par symétrie axiale (`symetrie`)

**Chapitre 12 — Durées et horaires**
- Calculer une durée entre deux horaires (`duree`)
- Calculer un horaire d’arrivée (`horaire`)

**Chapitre 13 — Fractions (2) et pourcentages**
- Additionner des fractions de même dénominateur (`somme-fractions`)
- Calculer une fraction d’un nombre (`fraction-nombre`)
- Calculer un pourcentage d’une quantité (`pourcentage`)

**Chapitre 14 — Aires**
- Calculer l’aire d’un rectangle (`aire`)
- Convertir des mètres carrés en décimètres carrés (`aire-conversion`)

**Chapitre 15 — Proportionnalité**
- Résoudre un problème par retour à l’unité (`proportionnalite`)
- Utiliser une échelle donnée (`echelle`)

**Chapitre 16 — Triangles**
- Calculer le troisième angle d’un triangle (`triangle-angles`)
- Vérifier si un triangle non aplati est constructible (`triangle-existence`)

**Chapitre 17 — Pensée informatique**
- Exécuter des instructions répétées (`boucle`)

**Chapitre 18 — Probabilités**
- Calculer une probabilité en situation d’équiprobabilité (`probabilite`)
- Calculer une fréquence observée (`frequence`)

**Chapitre 19 — Volumes**
- Calculer le volume d’un pavé droit (`volume`)
- Convertir un volume en contenance (`contenance`)





Mise à jour de la relecture du lycée : [RELECTURE_LYCEE.md](RELECTURE_LYCEE.md) (810 tirages et 12 résolutions ciblées, adaptations au programme et présentation des données sur mobile).
