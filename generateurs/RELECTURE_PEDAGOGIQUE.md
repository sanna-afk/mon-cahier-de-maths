# Relecture pédagogique collège–lycée — 28 décembre 2026

Branche `chatgpt-generateurs`, dossier `generateurs/` uniquement. Base : `0bf050372bfb6a8d79af872c3b36cd31206b168d`. Aucun changement à `main`, aucune fusion ni publication du site principal. Les évaluations par compétences (6e–4e) et la note en 3e et au lycée ne sont pas modifiées.

## Périmètre et corrections

- Passage sur les 314 savoir-faire des dix parcours, à partir d'un énoncé standard par savoir-faire (énoncé, données, indice) et des modèles concernés ; complété par les oracles et batteries existants aux trois difficultés. Il s'agit d'une relecture de rédaction et de présentation, pas d'une nouvelle validation officielle des programmes ni d'une résolution humaine de chacun des 942 000 tirages.
- Triangles égaux et semblables : suppression de « A/D, B/E, C/F », notation non conventionnelle pour les sommets homologues. Les couples sont écrits en toutes lettres. Même vocabulaire dans l'énoncé, l'indice et la correction ; explicitation de la proportionnalité, du rapport DE/AB = EF/BC et de la conclusion. « Calculer une longueur à l'aide de triangles semblables ». Coefficients d'agrandissement 2 à 4 selon la difficulté et longueurs entières modérées ; le cas de triangles égaux conserve le rapport 1. Les rapports simples sont rendus sous forme de fractions verticales.
- Pythagore et Thalès : hypothèses rappelées avant le calcul ; dans Thalès, alignements et parallélisme explicités, rapports écrits avant substitution. Conservation des distinctions réciproque/contraposée et des angles correspondants/alternes-internes (ne pas les renommer « homologues » pour cette configuration). Correction des indices sur la correspondance d'angles et les axes d'un repère. Les mesures d'angles sont accompagnées du symbole degré dans les calculs concernés ; notation chapeau sur les angles dans les formules ciblées.
- 6e : bissectrice explicitée dans la correction. Cycle 4 : formulations complètes (« le triangle ABC… »), centre et images respectives, vocabulaire d'équiprobabilité, clarification de la hauteur relative d'un triangle dans les prismes, pluriel des unités, précision sur l'opposé de zéro.
- Lycée : distinction entre vecteur AB et longueur AB (flèche au-dessus de AB), symboles vectoriels dans les familles ciblées, notation de l'angle BAC dans Al-Kashi, « coefficient directeur » privilégié par rapport à « pente ». Les fractions numériques et littérales simples sont insécables et affichées verticalement.

## Figures

`figures.mjs` construit des schémas SVG mathématiques d'après les données de l'exercice ; il ne consulte ni `answer`, ni le corrigé. Les figures apparaissent dans l'entraînement, le test et son corrigé ; elles se redimensionnent avec le cadre, héritent du thème et comportent un intitulé accessible. Le texte de l'énoncé reste la référence et contient toutes les valeurs nécessaires. Les schémas de géométrie synthétique sont explicitement annoncés non à l'échelle ; les repères utilisent la même échelle sur les deux axes.

45 savoir-faire illustrés à ce stade : 8 en 6e, 12 en 5e, 9 en 4e, 9 en 3e, 3 en 2de, 1 en 1re spécialité, 3 en Terminale expertes. Par exemple : segment/milieu, cercle, bissectrice, rectangle, triangle, pavé droit, symétries, parallélogramme, médiane, prismes, pyramides, cônes, cylindres, angles correspondants, triangle inscrit, Pythagore, Thalès direct, triangles semblables, trigonométrie, homothétie, rotation, points dans un repère, Al-Kashi, points et affixes dans le plan complexe. Pour certaines configurations, les longueurs restent dans le texte afin d'éviter l'encombrement de la figure. Les cas de décision (triangle constructible, médiatrice, parallélisme à vérifier, Pythagore/Thalès réciproques) n'ont pas de figure dans la question afin de ne pas suggérer la réponse ; le dessin ne détermine pas une propriété à démontrer. Homothétie de rapport 1 : pas de deuxième figure superflue.

## Contrôles

- `node test-generateurs.mjs` : 39 × 3 × 1 000 = 117 000 tirages.
- `node test-cycle4.mjs` : 113 × 3 × 1 000 = 339 000 tirages ; oracle à partir du texte public et contrôle des relations numériques reconnues.
- `node test-lycee.mjs` : 162 × 3 × 1 000 = 486 000 tirages ; oracle indépendant à partir des données affichées.
- `node test-relecture.mjs` : 195 résolutions 6e et 4 tirages de remplacement ; `node test-relecture-lycee.mjs` : 810 énoncés distincts recalculés par oracle ; `node test-relecture-ciblee-lycee.mjs` : 12 résolutions ciblées conservées.
- `node test-figures.mjs` : 94 200 énoncés, 13 457 figures vérifiées (géométrie de construction, coordonnées finies, bornes du canevas pour les attributs numériques, labels de triangles homologues, absence de dépendance à la réponse, cas de décision sans dessin). Ce test ne mesure pas les collisions de typographie SVG ni le rendu CSS.
- `node test-interface-college.mjs` et `node test-interface-lycee.mjs` : 942 parcours d'entraînement simulés ; `node test-session-college.mjs` et `node test-session-lycee.mjs` : 14 sessions simulées, 420 corrigés, parcours d'interface maintenus.

## Doutes et contrôles à poursuivre

- Contrôle visuel réel indispensable sur Safari iOS et Chromium à 320, 375 et 414 px, en clair et sombre, notamment sur les repères très denses, les angles et les labels longs. L'exécutable Chromium du poste de test était absent/inopérant ; les simulations DOM et tests numériques ne remplacent pas cette vérification. Exécuter les scripts `test-mobile-college.mjs`, `test-mobile-lycee.mjs`, `test-mobile-figures.mjs` avant publication.
- Les schémas n'épuisent pas la banque de figures possibles : géométrie dans l'espace, graphes orientés, arbres de probabilités, graphes de fonctions et tracés instrumentés restent des enrichissements à discuter. Ne pas ajouter de graphique qui dévoile l'inconnue ; vérifier toutes les données et le codage. Les 3D peuvent demander une représentation plutôt qu'une figure arbitraire.
- La note de maîtrise est indicative ; saisir une valeur n'évalue pas la rédaction d'une démonstration. La couverture des programmes est celle des lots précédents, non exhaustive ; les références officielles et progression doivent être revalidées si le programme ou le site change.

## Complément numération décimale — 28 décembre 2026

### Sources officielles vérifiées

- [BO n° 16 du 17 avril 2025, arrêté du 10 avril 2025, MENE2504620A](https://www.education.gouv.fr/bo/2025/Hebdo16/MENE2504620A), applicable en 6e depuis la rentrée 2025-2026.
- [Éduscol, Exemples pour la mise en œuvre du programme de mathématiques en 6e (2025)](https://eduscol.education.gouv.fr/sites/default/files/document/exemplesmiseenoeuvre6e-mathpdf-111549.pdf), page 1 de la numérotation imprimée (2e page PDF), rubrique nombres entiers et décimaux : valeur des chiffres selon leur rang, liens entre unités de numération ; l'exemple portant sur les centièmes distingue explicitement le chiffre du nombre de centièmes contenus dans le nombre.
- [Éduscol, Fraction et nombres décimaux au cycle 3, tableau de difficultés](https://eduscol.education.gouv.fr/sites/default/files/document/ra16c3mathfracdecdocmaitretableaux676248pdf-92952.pdf), ressource pédagogique 2016, p. 1 : distinction régulière entre chiffre et nombre d'unités de numération. Cette ressource complète, sans se substituer au programme en vigueur.

### Modification

Le savoir-faire `rang` reste au chapitre 1 de 6e (pas de changement des 314 savoir-faire ni du bilan de compétences). Nouveau titre : « Utiliser la numération décimale ». Chaque difficulté tire séparément trois types de questions : identifier le chiffre, donner sa valeur exprimée en unités, ou déterminer le nombre de dixièmes, centièmes ou millièmes contenus dans le nombre. Le dernier cas utilise des nombres exactement exprimables dans l'unité de numération demandée ; on évite ainsi l'ambiguïté d'un nombre non entier de dixièmes. Exemple original : pour 23,3, les réponses respectives sont 3, 0,3 et 233. Les énoncés, indices, champs de saisie et corrections sont adaptés à chaque type. Les chiffres nuls sont possibles et font partie du contrôle.

### Vérifications

- `test-rang.mjs` : 3 000 questions résolues par lecture indépendante des énoncés, les neuf combinaisons rang × type de question sont représentées, chiffres nuls inclus, distinction des réponses et écritures équivalentes vérifiées. Zéro échec.
- `test-generateurs.mjs` : 117 000 tirages de 6e, zéro échec. `test-relecture.mjs` : les cinq nouveaux énoncés ont été résolus à nouveau avant comparaison ; l'ensemble des 195 résolutions et quatre tirages de remplacement reste valide. Interfaces et sessions simulées OK.
- Règle pour les relectures ultérieures : consulter en priorité le BO applicable au niveau, puis les exemples de réussite et ressources d'accompagnement Éduscol, puis les évaluations nationales publiées et le cahier de cours. Adapter et rédiger de nouveaux exercices, sans reproduire une banque d'items. Consigner les sources et les écarts, sans modifier `main`. Ce complément concerne précisément la numération de 6e ; il ne certifie pas une nouvelle relecture documentaire exhaustive des autres 313 savoir-faire.

## Nouvelle passe documentaire — 28 décembre 2026

Le [rapport de concordance aux programmes 2027–2028](RELECTURE_OFFICIELLE_2027-2028.md) consigne les sources, les corrections rédactionnelles, la correspondance par chapitre et les limites de validation des 314 savoir-faire.
