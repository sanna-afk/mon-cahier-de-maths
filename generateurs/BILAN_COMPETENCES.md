# Évaluation par compétences — collège

28 décembre 2026. Lot non publié, branche `chatgpt-generateurs`, dossier `generateurs/` uniquement. Aucun changement de programme, d'énoncé, de correction mathématique ni de barème interne du moteur de correction des réponses.

## Choix d'affichage

| Niveau | Résultat présenté à l'élève |
| --- | --- |
| 6e | Bilan de compétences + savoir-faire + corrigés, sans note sur 20 ni points par question |
| 5e | Idem |
| 4e | Idem |
| 3e | Note sur 20 + même bilan de compétences et savoir-faire + corrigés |

L'outil reste un test d'autoévaluation sans compte ni stockage ; aucun bilan n'est transmis. Réponses, navigation, confirmation, corrections et liens d'entraînement sont préservés. Les intitulés, l'aide et la confirmation de remise s'adaptent au niveau. Le calcul historique du score reste dans le moteur (utile aux tests de régression et à la 3e), mais la note et les points par question ne sont pas affichés en 6e, 5e, 4e.

## Six compétences, et non six chapitres

Le ministère indique pour les cycles 3 et 4 les six composantes de l'activité mathématique : Chercher, Modéliser, Représenter, Raisonner, Calculer, Communiquer ([Les programmes du collège](https://www.education.gouv.fr/les-programmes-du-college-470408)). Ne pas confondre ces compétences transversales avec les 152 savoir-faire du catalogue.

Les associations de `competences.mjs` ont été établies à partir des questions effectivement proposées, pas simplement de leur chapitre. Une question contribue à **un seul indicateur principal** pour éviter un double comptage. Le choix reste une proposition pédagogique à valider par la professeure. Un résultat juste constitue un indice, pas une preuve d'une démarche complète.

- Chercher : repérage et sélection des informations utiles, ici l'exercice de sélection de données selon un critère en 6e.
- Modéliser : réponse dépendant d'un choix de relation mathématique dans un problème contextualisé. L'équation ou le modèle choisi sur le brouillon n'est pas contrôlé.
- Représenter : passage entre écritures, lecture ou production de coordonnées numériques, tableau de valeurs. Aucun tracé ou graphique libre n'est vérifié.
- Raisonner : application de propriétés, conclusion, suivi d'instructions conditionnelles ou d'une démarche logique. Une conclusion exacte ne permet pas de vérifier une preuve rédigée.
- Calculer : résultat numérique ou algébrique, y compris les conversions, formules et procédures.
- Communiquer : **non évaluée** par les questions fermées de cette banque ; la justification écrite, la qualité de la rédaction, les notations et l'oral nécessitent un autre mode d'évaluation. La mention apparaît même dans un test de 40 questions entièrement réussi. Aucune maîtrise artificielle n'est attribuée.

| Niveau | Chercher | Modéliser | Représenter | Raisonner | Calculer | Communiquer | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 6e | 1 | 5 | 3 | 8 | 22 | 0 | 39 |
| 5e | 0 | 4 | 4 | 8 | 24 | 0 | 40 |
| 4e | 0 | 8 | 2 | 10 | 20 | 0 | 40 |
| 3e | 0 | 5 | 2 | 12 | 14 | 0 | 33 |
| Total | 1 | 22 | 11 | 38 | 80 | 0 | 152 |

Chercher n'est donc pas isolément mesurée en 5e, 4e et 3e par les exercices actuels ; même un test global de 6e peut donner trop peu de réponses pour estimer sa maîtrise. Introduire des tâches spécifiquement axées sur l'extraction d'informations (énoncés documentaires, données pertinentes et parasites, démarche de recherche) ainsi que des tâches de communication à correction humaine serait un lot pédagogique distinct. Ne pas transformer une compétence non évaluée en maîtrise insuffisante.

## Niveaux indicatifs de maîtrise

Choix modifiable dans `competences.mjs` (non réglementaire, aucun barème national imposé par cette méthode) :

| Réussites sur les questions posées pour cette compétence | Affichage |
| --- | --- |
| Moins de 50 % | Maîtrise insuffisante |
| 50 % à moins de 75 % | Maîtrise fragile |
| 75 % à moins de 90 % | Maîtrise satisfaisante |
| 90 % ou plus | Très bonne maîtrise |

**Condition préalable :** au moins quatre réponses complètes au format valide pour la compétence concernée, qu'elles soient justes ou fausses. Sinon « À confirmer ». Si aucune question du test n'est associée à la compétence : « Non évaluée ». Une absence de réponse ou un format invalide est distingué d'une réponse fausse ; compte dans les questions posées, mais pas dans les réponses valides ni les réussites. Exemples : 4/4 → très bonne maîtrise ; 3/4 → satisfaisante ; 2/4 → fragile ; 1/4 → insuffisante, si les quatre réponses sont valides. Une seule question réussie sur une ne suffit pas à estimer un niveau. 0 réponse valide sur 10 → à confirmer, et non maîtrise insuffisante. 4 réussites sur 10 avec 6 réponses absentes et 4 valides → insuffisante **pour le test**, les 6 non-réponses restent affichées.

Chaque niveau est accompagné du nombre de questions réellement réussies, fausses ou sans réponse valide. Les items à plusieurs champs sont réussis si tous les champs sont corrects. Les résultats d'un test de 5 questions seront souvent à confirmer ; les tests ne sont pas cumulés. Aucun niveau n'est prétendu valable pour tout le socle ni indépendamment de la difficulté choisie. L'aide de l'interface affiche les seuils calculés à partir des mêmes constantes que le moteur d'agrégation.

Le bilan par savoir-faire affiche les notions réellement rencontrées : « À retravailler » s'il y a une erreur, « À compléter » s'il n'y a pas d'erreur mais qu'il manque une réponse valide, « Réussis dans ce test » si toutes les réponses correspondantes sont justes. Pas de niveau de maîtrise par savoir-faire à partir d'une seule question. Un lien ramène au générateur précis. Le corrigé indique la compétence travaillée.

## Contrôles

- `node generateurs/test-competences.mjs` : 152 correspondances contrôlées, 12 341 combinaisons de seuils et d'effectifs (cas limites inclus), 3 856 bilans de tests sur les quatre classes, 46 800 résultats de questions, sans échec. Contrôle du décompte à l'échelle des compétences et savoir-faire ; réponses justes, fausses, vides, partielles et invalides.
- `node generateurs/test-session-college.mjs` : six sessions DOM simulées : 4 tests globaux de 40 questions réussis, note de 8/20 en troisième uniquement, test vide sans maîtrise attribuée, 170 corrigés, changement de classe et réinitialisation.
- Tests historiques de 6e adaptés au bilan sans note affichée ; tests du moteur de composition inchangés.
- `test-mobile-college.mjs` vérifie maintenant le nombre de cartes, l'absence de note en 6e–4e, les niveaux estimés, les textes d'aide et le débordement des pages aux dimensions téléphone, avec tests globaux réussis. Son exécution réelle reste bloquée dans cet environnement (binaire Chromium absent). Les règles CSS de rendu des calculs n'ont pas changé. Les libellés des niveaux sont explicites, la couleur est un renfort seulement. Aucune certification visuelle en navigateur réel à ce stade.

Résultats : [RESULTATS_COMPETENCES.txt](RESULTATS_COMPETENCES.txt).

## Correspondances détaillées par niveau

### 6e

| Compétence | Savoir-faire associés |
| --- | --- |
| Chercher | 4. Sélectionner les données qui répondent à un critère |
| Modéliser | 10. Résoudre un problème somme et différence ; 10. Trouver le nombre d’éléments d’un motif évolutif ; 15. Résoudre un problème par retour à l’unité ; 15. Utiliser une échelle donnée ; 18. Calculer une probabilité en situation d’équiprobabilité |
| Représenter | 1. Connaître la valeur d’un chiffre ; 5. Écrire la fraction correspondant à un partage ; 5. Passer d’une fraction à une écriture décimale |
| Raisonner | 2. Calculer une longueur connaissant un milieu ; 7. Reconnaître le type d’un angle ; 7. Utiliser la bissectrice d’un angle ; 11. Utiliser la propriété de la médiatrice ; 11. Utiliser la conservation des longueurs par symétrie axiale ; 16. Calculer le troisième angle d’un triangle ; 16. Vérifier si un triangle non aplati est constructible ; 17. Exécuter des instructions répétées |
| Calculer | 1. Comparer deux nombres décimaux ; 1. Arrondir un nombre décimal ; 2. Passer du rayon au diamètre ; 3. Additionner des nombres décimaux ; 3. Soustraire des nombres décimaux ; 4. Calculer un effectif total ; 6. Multiplier des nombres décimaux ; 6. Multiplier par 10, 100, 1 000, 0,1, 0,01 ou 0,001 ; 8. Calculer le périmètre d’un rectangle ; 8. Convertir des mètres en centimètres ; 9. Effectuer une division euclidienne ; 9. Diviser un nombre décimal par un entier ; 12. Calculer une durée entre deux horaires ; 12. Calculer un horaire d’arrivée ; 13. Additionner des fractions de même dénominateur ; 13. Calculer une fraction d’un nombre ; 13. Calculer un pourcentage d’une quantité ; 14. Calculer l’aire d’un rectangle ; 14. Convertir des mètres carrés en décimètres carrés ; 18. Calculer une fréquence observée ; 19. Calculer le volume d’un pavé droit ; 19. Convertir un volume en contenance |
| Communiquer | Aucun |

### 5e

| Compétence | Savoir-faire associés |
| --- | --- |
| Chercher | Aucun |
| Modéliser | 5. Résoudre un problème de température ; 9. Passer par l’unité en proportionnalité ; 17. Calculer une grandeur à partir d’une formule ; 19. Calculer une probabilité simple |
| Représenter | 3. Déterminer les coordonnées après un déplacement ; 3. Reconnaître un point situé sur un axe ; 7. Trouver les coordonnées d’un symétrique ; 17. Compléter un tableau de valeurs |
| Raisonner | 4. Calculer un angle de triangle ; 4. Calculer un angle dans un triangle isocèle ; 6. Reconnaître un multiple ; 7. Utiliser les propriétés de la symétrie centrale ; 13. Utiliser les angles correspondants ; 13. Déduire le parallélisme d’angles alternes-internes ; 16. Utiliser une médiane ; 18. Exécuter une boucle de déplacement |
| Calculer | 1. Respecter les priorités opératoires ; 1. Diviser par un nombre décimal ; 2. Trouver l’opposé et la distance à zéro ; 2. Comparer des nombres relatifs ; 5. Additionner et soustraire des relatifs ; 6. Calculer quotient et reste ; 8. Comparer deux fractions ; 8. Additionner et soustraire des fractions ; 9. Calculer un pourcentage ; 10. Calculer une moyenne simple ; 10. Exprimer une fréquence en pourcentage ; 11. Calculer un carré ou un cube ; 11. Calculer une expression avec un carré ou un cube ; 12. Calculer la valeur d’une expression littérale ; 12. Réduire une expression littérale ; 14. Calculer le périmètre d’un parallélogramme ; 14. Calculer l’aire d’un parallélogramme ; 15. Résoudre x + b = c ; 15. Résoudre ax = c ; 16. Calculer l’aire d’un triangle ; 18. Exécuter un programme de calcul ; 19. Calculer une fréquence expérimentale ; 20. Calculer le volume d’un prisme droit ; 20. Calculer le volume exact d’un cylindre |
| Communiquer | Aucun |

### 4e

| Compétence | Savoir-faire associés |
| --- | --- |
| Chercher | Aucun |
| Modéliser | 6. Calculer une quatrième proportionnelle ; 6. Partager selon un ratio ; 10. Calculer une vitesse moyenne ; 10. Calculer une masse volumique ; 12. Mettre en équation un problème ; 16. Mettre en équation deux tarifs ; 19. Calculer la probabilité d’un événement contraire ; 19. Calculer une probabilité à deux tirages avec remise |
| Représenter | 5. Déterminer l’image d’un point par une translation ; 5. Déterminer le quatrième sommet d’un parallélogramme |
| Raisonner | 3. Calculer une hypoténuse avec Pythagore ; 8. Vérifier si un triangle est rectangle ; 8. Utiliser la réciproque ou la contraposée ; 13. Utiliser la parallèle passant par un milieu ; 13. Calculer le troisième côté grâce aux milieux ; 15. Calculer le rayon du cercle circonscrit ; 15. Utiliser le triangle inscrit dans un demi-cercle ; 17. Retrouver le nombre de départ ; 18. Exécuter une instruction conditionnelle ; 18. Suivre une variable dans une boucle |
| Calculer | 1. Multiplier ou diviser des nombres relatifs ; 1. Calculer avec des relatifs et des priorités ; 2. Comparer deux fractions ; 2. Additionner et soustraire des fractions ; 3. Encadrer une racine carrée ; 4. Substituer un nombre relatif dans une expression ; 4. Réduire une expression avec des relatifs ; 7. Développer par distributivité simple ; 7. Factoriser par un facteur commun donné ; 9. Multiplier des nombres rationnels ; 9. Diviser des nombres rationnels ; 11. Calculer une moyenne pondérée ; 11. Calculer médiane et étendue ; 12. Résoudre ax + b = c ; 14. Multiplier des puissances de même base ; 14. Multiplier des puissances de même exposant ; 16. Résoudre ax + b = cx + d ; 17. Calculer le résultat d’un programme de calcul ; 20. Calculer le volume d’une pyramide ; 20. Calculer le volume exact d’un cône |
| Communiquer | Aucun |

### 3e

| Compétence | Savoir-faire associés |
| --- | --- |
| Chercher | Aucun |
| Modéliser | 1. Résoudre un partage à l’aide du plus grand diviseur commun ; 2. Appliquer une augmentation ou une réduction en pourcentage ; 2. Partager suivant un ratio ; 14. Calculer la probabilité du contraire ; 14. Calculer une probabilité à deux épreuves |
| Représenter | 7. Écrire un nombre en notation scientifique ; 13. Déterminer les coordonnées après une rotation |
| Raisonner | 3. Utiliser des triangles égaux ; 3. Calculer une longueur de triangles semblables ; 5. Calculer un côté de l’angle droit ; 5. Vérifier si un triangle est rectangle ; 10. Calculer une longueur avec Thalès ; 10. Utiliser la réciproque et la contraposée de Thalès ; 11. Calculer une longueur par trigonométrie ; 11. Calculer un angle par trigonométrie ; 13. Calculer une longueur après une homothétie ; 15. Agrandir une aire ou un volume ; 16. Prévoir la sortie d’un algorithme avec condition ; 16. Prévoir le résultat d’une boucle |
| Calculer | 1. Décomposer en facteurs premiers ; 4. Développer par double distributivité ; 4. Factoriser par un facteur commun donné ; 6. Calculer une moyenne pondérée ; 6. Calculer médiane et étendue ; 7. Calculer une puissance d’exposant négatif ; 8. Résoudre une équation du premier degré ; 8. Résoudre une équation produit nul ; 8. Résoudre x² = a ; 9. Calculer une image ; 9. Calculer un antécédent ; 12. Calculer une image par une fonction linéaire ; 12. Déterminer les coefficients d’une fonction affine ; 15. Calculer le volume exact d’une boule |
| Communiquer | Aucun |



**Complément du 28 décembre 2026 :** les six parcours de lycée sont maintenant disponibles dans le même générateur, avec note sur 20 et bilan de compétences. Les résultats et les limites spécifiques sont dans [EXTENSION_LYCEE.md](EXTENSION_LYCEE.md). Le texte ci-dessus demeure le bilan historique du collège.
