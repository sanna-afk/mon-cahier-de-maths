# Générateurs de lycée — extension du 28 décembre 2026

Branche `chatgpt-generateurs`, dossier autonome `generateurs/`. Pas de fusion, pas de changement dans les cours, menus ou pages de `main`.

## Périmètre et choix pédagogiques

Deux savoir-faire représentatifs par chapitre, déclinés en trois difficultés, issus de 143 modèles d'exercices originaux. Les titres et numéros sont ceux des six index du lycée dans le cahier au commit `8cf94427a9ac72cde6b8d9d659bf857fa6a03ad7`. Les liens de retour suivent le routeur de la page d'accueil (`#niveau-NN`). Aucun parcours technologique distinct n'est présent dans ces six index.

| Parcours | Chapitres | Savoir-faire |
| --- | ---: | ---: |
| Seconde GT | 20 | 40 |
| Première spécialité | 16 | 32 |
| Première sans spécialité | 8 | 16 |
| Terminale spécialité | 16 | 32 |
| Terminale maths complémentaires | 11 | 22 |
| Terminale maths expertes | 10 | 20 |
| **Lycée** | **81** | **162** |
| **Collège et lycée** | **156** | **314** |

Référence officielle : [Éduscol, programmes et ressources de mathématiques en voie générale et technologique](https://eduscol.education.gouv.fr/5817/programmes-et-ressources-en-mathematiques-voie-gt). Pour 2027–2028, nouveaux programmes publiés au BO du 2 avril 2026 : seconde GT et premières dès 2026–2027 ; terminale spécialité et complémentaires dès 2027–2028. [Arrêté concernant les terminales](https://www.education.gouv.fr/bo/2026/Hebdo14/MENE2602919A). Maths expertes : programme de 2019, maintenu. Vérification des programmes par thèmes, sans prétendre avoir relu tous les PDF de cours ou couvert tous les attendus.

- Seconde : le nouveau programme introduit bien explicitement les probabilités conditionnelles via les effectifs et les arbres. Le chapitre 20 comporte désormais une réunion d'événements et une probabilité conditionnelle en situation d'équiprobabilité. Le chapitre 1 travaille les multiples et fractions irréductibles ; le chapitre 14 les distances et l'inéquation en valeur absolue. La méthode du vecteur directeur n'utilise pas le produit scalaire ni le vecteur normal, introduits en première.
- Première sans spécialité : second degré en forme factorisée, racines et signe ; pas de discriminant. Croissance linéaire et géométrique, modèles affines, probabilités et données. Les répétitions identiques et indépendantes de Bernoulli sont limitées à quatre en première sans spécialité.
- Terminale : suites, limites, dénombrement, géométrie de l'espace, dérivation, continuité, probabilités, logarithme, intégration et concentration ; complémentaires : modèles, inférence bayésienne, loi géométrique et lois à densité ; expertes : arithmétique, complexes, matrices et graphes.
- Les réponses sont exactes quand possible (nombre, fraction ou coefficient d'une forme précisée), sinon arrondi explicitement demandé, ou choix unique. Les champs multiples sont validés ensemble. Les trois difficultés modifient surtout les données ou le nombre d'étapes ; elles ne sont pas trois tâches entièrement distinctes pour chaque savoir-faire.
- Note sur 20 au lycée, comme en 3e ; en 6e–4e, maintien du bilan sans note. Six compétences affichées : chercher, modéliser, représenter, raisonner, calculer, communiquer. Une compétence principale par savoir-faire ; la maîtrise est indicative et exige quatre réponses valides. Communiquer reste non évaluée (pas de rédaction libre). Chercher ne suppose pas de recherche ouverte : seulement sélection de données dans certains exercices. La note n'est pas une évaluation certificative ni un sujet de bac blanc.
- Même interface sans compte, ni stockage, ni transmission des réponses. Les exercices courts ne peuvent pas évaluer tout le raisonnement par récurrence, les démonstrations, les constructions graphiques, les algorithmes écrits ou l'usage des outils numériques. À compléter avec les cours et fiches.
- Tests de 5, 10, 20 questions par chapitre ; 5, 10, 20, 40 sur l'année. Éviter les doublons exacts dans un test ; 40 questions permettent de rencontrer chacun des savoir-faire d'un parcours, sur les graines vérifiées.

## Contrôles effectués

- [RESULTATS_LYCEE.txt](RESULTATS_LYCEE.txt) : 486 000 tirages, 1 000 pour chacun des 162 savoir-faire et chacune des 3 difficultés. Oracle séparé recalculant la réponse à partir des données affichées, sans les paramètres internes ni la réponse attendue. Comparaisons des valeurs, choix uniques, entrées équivalentes, rejets, présence de correction et marqueurs équilibrés. Pour les résultats numériques approchés, comparaison après arrondi demandé. Ce test n'établit pas à lui seul la qualité rédactionnelle de chaque correction.
- [RESULTATS_COMPOSITION_LYCEE.txt](RESULTATS_COMPOSITION_LYCEE.txt) : 26 700 tests complets et 328 500 questions, sur 25 graines par configuration ; périmètre, couverture, absence de doublons exacts, niveau de difficulté, note (tout juste, tout vide, mélange). 103 substitutions de notion dans le périmètre (banques finies), aucune perte de couverture sur ces cas.
- [RESULTATS_COMPETENCES_LYCEE.txt](RESULTATS_COMPETENCES_LYCEE.txt) : 162 correspondances, 12 341 combinaisons de seuils et d'effectifs, 4 272 bilans, 52 560 résultats de questions.
- [RESULTATS_INTERFACE_LYCEE.txt](RESULTATS_INTERFACE_LYCEE.txt) : 486 parcours de l'entraînement dans un DOM simulé ; 8 sessions simulées, 250 corrigés, note 20/20 ou 8/20 et test vide à 0/20 sans compétence maîtrisée, réinitialisation, liens.
- Non-régression : 456 parcours du collège, 6 sessions de test collège, 152 correspondances, 3 856 bilans de compétences, 24 100 tests complets collège (292 500 questions), ainsi que les tests historiques 6e de composition et d'interface. Les banques du collège ne sont pas modifiées.
- Erreurs détectées et corrigées durant le développement : nombre k parfois supérieur à n en dénombrement ; arrondi de croissance géométrique sur les demi-centimes ; étiquette fréquence (et non probabilité) ; trame de résolution du second degré, seuil géométrique ; le rendu partagé n'acceptait pas certains crochets d'intervalle dans les calculateurs (délimiteurs de formule). Les contrôles d'interface ont été rejoués après la correction.

## Téléphone et limites de validation

Les calculs marqués comme expressions sont insécables ; le conteneur défile horizontalement si nécessaire. Les nombreuses données du lycée (matrices, graphes, échantillons) sont maintenant réparties entre plusieurs affectations insécables ; les expressions trop longues gardent un défilement horizontal local. Le CSS a été complété pour cette présentation sans modifier les exercices du collège. Le script [test-mobile-lycee.mjs](test-mobile-lycee.mjs) prévoit le contrôle sur trois largeurs (320, 375, 414 px), en clair et sombre, pour les six parcours : entraînement, questions, bilans et corrigés. **Non exécuté jusqu'au rendu** : le lanceur Chromium est présent mais son binaire est absent (`/usr/lib/chromium/chromium: not found`). Le nouvel essai du navigateur distant a également échoué (connexion refusée au serveur de prévisualisation privé). Il reste à faire le contrôle réel sur navigateur et téléphone avant publication. Une deuxième passe de relecture des modèles, 810 tirages distincts par notion et 12 calculs ciblés sans oracle sont documentés dans [RELECTURE_LYCEE.md](RELECTURE_LYCEE.md) ; une validation par un autre enseignant reste souhaitable.

## Reproduire les tests

```sh
node generateurs/test-lycee.mjs
node generateurs/test-composition-lycee.mjs
node generateurs/test-competences-lycee.mjs
node generateurs/test-interface-lycee.mjs
node generateurs/test-session-lycee.mjs
# Avec serveur HTTP local et Playwright/Chromium fonctionnels :
node generateurs/test-mobile-lycee.mjs
```

## Relecture complémentaire

Voir [RELECTURE_LYCEE.md](RELECTURE_LYCEE.md), en particulier les ajustements aux annexes officielles et le nouveau contrôle de présentation. Les statistiques ci-dessus ont été rejouées après les ajustements.

## Catalogue des nouveaux savoir-faire

### 2de

| Chapitre | Savoir-faire 1 | Savoir-faire 2 |
| --- | --- | --- |
| 1 — Multiples, diviseurs, parité | Déterminer le plus grand multiple inférieur ou égal à un entier | Rendre une fraction irréductible |
| 2 — Nombres réels et intervalles | Identifier le plus petit ensemble de nombres | Déterminer les bornes d’une intersection |
| 3 — Vecteurs : translations et sommes | Additionner deux vecteurs | Calculer les coordonnées d’un vecteur entre deux points |
| 4 — Puissances et racines carrées | Simplifier un quotient de puissances | Simplifier une racine carrée |
| 5 — Proportions et évolutions | Calculer un taux d’évolution global | Calculer un taux d’évolution réciproque |
| 6 — Calcul littéral et identités remarquables | Développer le carré d’une somme | Factoriser une différence de carrés |
| 7 — Fonctions : images, antécédents, courbes | Calculer une image par un polynôme | Trouver une valeur interdite |
| 8 — Vecteurs : coordonnées et distances | Calculer une distance dans un repère orthonormé | Déterminer les coordonnées d’un milieu |
| 9 — Équations | Résoudre une équation du premier degré | Résoudre une équation produit nul |
| 10 — Statistiques | Calculer les quartiles d’une série | Calculer l’écart type d’une série |
| 11 — Inégalités et inéquations | Résoudre une inéquation affine | Transformer un encadrement |
| 12 — Fonctions affines | Déterminer une fonction affine | Trouver le zéro d’une fonction affine |
| 13 — Variations et extremums | Lire un extremum à partir des variations | Comparer des images par monotonie |
| 14 — Valeur absolue et distance | Calculer une distance sur la droite réelle | Déterminer un intervalle à l’aide de la valeur absolue |
| 15 — Vecteurs colinéaires | Calculer le déterminant de deux vecteurs | Déterminer une coordonnée pour obtenir la colinéarité |
| 16 — Fonctions de référence | Calculer une image par une fonction de référence | Calculer ou encadrer une racine |
| 17 — Tableaux croisés et fréquences conditionnelles | Calculer une fréquence marginale | Calculer une fréquence conditionnelle |
| 18 — Droites du plan | Déterminer un vecteur directeur d’une droite | Calculer le point d’intersection de deux droites |
| 19 — Signe d'un produit et d'un quotient | Déterminer le signe d’un produit | Déterminer le signe d’un quotient |
| 20 — Probabilités et probabilités conditionnelles | Calculer la probabilité d’une réunion | Calculer une probabilité conditionnelle |

### 1re spécialité

| Chapitre | Savoir-faire 1 | Savoir-faire 2 |
| --- | --- | --- |
| 1 — Second degré : formes et variations | Déterminer la forme canonique | Déterminer le sommet d’une parabole factorisée |
| 2 — Suites numériques | Calculer un terme d’une suite explicite | Calculer un terme à partir d’une récurrence |
| 3 — Équations et inéquations du second degré | Calculer un discriminant | Résoudre une équation du second degré |
| 4 — Dérivation : nombre dérivé et tangente | Calculer un taux de variation | Déterminer l’équation d’une tangente |
| 5 — Produit scalaire | Calculer un produit scalaire | Déterminer une coordonnée pour obtenir l’orthogonalité |
| 6 — Suites arithmétiques et géométriques | Calculer un terme d’une suite arithmétique | Calculer un terme d’une suite géométrique |
| 7 — Probabilités conditionnelles et indépendance | Utiliser la formule des probabilités totales | Vérifier l’indépendance de deux événements |
| 8 — Fonctions dérivées | Dériver un polynôme | Calculer une dérivée d’un produit en un point |
| 9 — Trigonométrie | Convertir une mesure en radians | Calculer une valeur trigonométrique exacte |
| 10 — Dérivée, variations et extremums | Déterminer le signe de la dérivée | Déterminer le maximum d’un modèle quadratique |
| 11 — Variables aléatoires | Calculer une espérance | Calculer la variance d’une variable aléatoire |
| 12 — Applications du produit scalaire | Calculer une longueur par la formule d’Al-Kashi | Calculer un angle à partir d’un produit scalaire |
| 13 — Fonction exponentielle | Utiliser les propriétés de l’exponentielle | Résoudre une équation exponentielle |
| 14 — Géométrie repérée | Déterminer une équation de droite à partir d’un vecteur normal | Déterminer le centre et le rayon d’un cercle |
| 15 — Exponentielle : étude et modèles | Dériver un produit avec l’exponentielle | Évaluer un modèle exponentiel |
| 16 — Simulation et échantillons | Calculer une moyenne d’échantillon | Extraire une fréquence dans un échantillon simulé |

### 1re sans spécialité

| Chapitre | Savoir-faire 1 | Savoir-faire 2 |
| --- | --- | --- |
| 1 — Croiser deux caractères | Calculer une fréquence marginale | Calculer une fréquence conditionnelle |
| 2 — Suites arithmétiques et fonctions affines | Calculer un terme d’une suite arithmétique | Résoudre un problème de seuil linéaire |
| 3 — Probabilités conditionnelles et indépendance | Calculer une probabilité conditionnelle | Vérifier l’indépendance de deux événements |
| 4 — Fonctions du second degré | Résoudre une équation produit nul | Déterminer le signe d’un produit |
| 5 — Nuages de points et ajustement affine | Déterminer une droite passant par deux points moyens | Faire une prévision à l’aide d’un ajustement affine |
| 6 — Suites géométriques | Calculer une évolution à taux constant | Déterminer un seuil par croissance géométrique |
| 7 — Répéter une épreuve de Bernoulli | Calculer la probabilité de deux succès indépendants | Calculer la probabilité d’au moins un succès |
| 8 — Fonctions exponentielles | Calculer un taux d’évolution annuel moyen | Calculer une quantité après plusieurs demi-vies |

### Terminale spécialité

| Chapitre | Savoir-faire 1 | Savoir-faire 2 |
| --- | --- | --- |
| 1 — Raisonnement par récurrence et suites | Calculer une somme de termes consécutifs | Transformer une suite arithmético-géométrique |
| 2 — Limites de suites | Calculer une limite de suite géométrique translatée | Calculer la limite d’une suite quotient |
| 3 — Combinatoire et dénombrement | Calculer un nombre de combinaisons | Dénombrer des arrangements sans répétition |
| 4 — Limites de fonctions | Calculer la limite d’un quotient de polynômes | Déterminer une limite infinie latérale |
| 5 — Vecteurs, droites et plans de l'espace | Calculer les coordonnées d’un vecteur de l’espace | Vérifier la coplanarité de trois vecteurs |
| 6 — Dérivation et convexité | Calculer la dérivée d’une composée | Déterminer l’abscisse d’un point d’inflexion |
| 7 — Continuité | Utiliser le théorème des valeurs intermédiaires | Calculer une étape de dichotomie |
| 8 — Loi binomiale | Calculer une probabilité binomiale | Calculer la probabilité d’au moins un succès |
| 9 — Logarithme népérien | Utiliser les propriétés du logarithme | Résoudre une équation logarithmique |
| 10 — Orthogonalité et distances dans l'espace | Calculer un produit scalaire dans l’espace | Calculer la distance d’un point à un plan |
| 11 — Fonctions sinus et cosinus | Calculer la période fondamentale d’un sinus | Calculer le coefficient d’une dérivée trigonométrique |
| 12 — Primitives et équations différentielles | Déterminer les coefficients d’une primitive | Déterminer une solution d’équation différentielle |
| 13 — Représentations paramétriques et équations de plans | Calculer un point d’une droite paramétrée | Calculer l’intersection d’une droite et d’un plan |
| 14 — Calcul intégral | Calculer une intégrale de polynôme | Calculer la valeur moyenne d’une fonction |
| 15 — Sommes de variables aléatoires | Calculer l’espérance d’une somme de variables | Calculer la variance d’une somme de variables indépendantes |
| 16 — Concentration et loi des grands nombres | Utiliser une majoration de Bienaymé-Tchebychev | Déterminer une taille d’échantillon par concentration |

### Terminale maths complémentaires

| Chapitre | Savoir-faire 1 | Savoir-faire 2 |
| --- | --- | --- |
| 1 — Suites et modèles discrets | Calculer une somme géométrique | Transformer une suite arithmético-géométrique |
| 2 — Fonctions : limites, continuité, dérivation | Calculer la limite d’un quotient de polynômes | Calculer la dérivée d’une composée |
| 3 — Statistique à deux variables | Déterminer les coefficients d’un ajustement par moindres carrés | Faire une prévision à l’aide d’un ajustement affine |
| 4 — Logarithme népérien | Résoudre une équation logarithmique | Calculer une dérivée logarithmique |
| 5 — Inférence bayésienne | Utiliser la formule des probabilités totales | Calculer une probabilité par la formule de Bayes |
| 6 — Convexité | Déterminer le signe de la dérivée seconde | Déterminer l’abscisse d’un point d’inflexion |
| 7 — Lois discrètes et échantillonnage | Calculer une probabilité binomiale | Calculer l’espérance d’une loi uniforme discrète |
| 8 — Primitives et équations différentielles | Déterminer les coefficients d’une primitive | Effectuer une étape de la méthode d’Euler |
| 9 — Loi géométrique et temps d'attente | Calculer une probabilité de premier succès | Calculer l’espérance d’un temps d’attente géométrique |
| 10 — Intégration | Calculer une intégrale de polynôme | Calculer la valeur moyenne d’une fonction |
| 11 — Lois à densité | Calculer une probabilité pour une loi uniforme continue | Calculer une probabilité pour une loi exponentielle |

### Terminale maths expertes

| Chapitre | Savoir-faire 1 | Savoir-faire 2 |
| --- | --- | --- |
| 1 — Divisibilité et congruences | Calculer un reste modulo un entier | Résoudre une congruence linéaire |
| 2 — Calcul avec les nombres complexes | Multiplier deux nombres complexes | Calculer l’inverse d’un complexe non nul |
| 3 — PGCD, Bézout et Gauss | Calculer un PGCD | Trouver des coefficients de Bézout |
| 4 — Module et argument | Calculer le module d’un nombre complexe | Déterminer un argument principal |
| 5 — Matrices | Calculer le produit de deux matrices 2×2 | Calculer les coefficients d’une matrice inverse |
| 6 — Nombres premiers | Décomposer un entier en facteurs premiers | Réduire une puissance modulo un nombre premier |
| 7 — Équations polynomiales | Résoudre une équation du second degré dans ℂ | Trouver les deux autres racines d’un polynôme |
| 8 — Exponentielle complexe et trigonométrie | Calculer une puissance de i | Réduire l’argument d’une puissance complexe |
| 9 — Graphes et chaînes de Markov | Compter des marches de longueur deux dans un graphe | Calculer une probabilité invariante dans une chaîne de Markov |
| 10 — Nombres complexes et géométrie | Calculer la distance entre deux points par leurs affixes | Calculer l’argument d’une racine de l’unité |

