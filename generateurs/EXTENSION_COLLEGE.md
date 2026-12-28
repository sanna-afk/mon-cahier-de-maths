# Extension des exercices et des tests à tout le collège

27 décembre 2026 — branche `chatgpt-generateurs`, uniquement dans `generateurs/`. Lot pour relecture par Claude, **non publié**. Aucune fusion vers `main`.

## Périmètre et utilisation

| Classe | Chapitres du cahier | Savoir-faire générés |
| --- | ---: | ---: |
| 6e | 19 | 39 (existants) |
| 5e | 20 | 40 (nouveaux) |
| 4e | 20 | 40 (nouveaux) |
| 3e | 16 | 33 (nouveaux) |
| Total | 75 | 152 |

Chaque savoir-faire propose des tirages renouvelables, trois difficultés, un indice et un corrigé rédigé. Il reste deux ou trois savoir-faire représentatifs par chapitre : ce n'est **pas** une couverture exhaustive de toutes les compétences du programme, des fiches ou des autoévaluations.

Depuis la racine du dépôt, lancer `python3 -m http.server 8000`, puis ouvrir :

- entraînement : http://localhost:8000/generateurs/index.html ;
- test : http://localhost:8000/generateurs/test.html ;
- présélection : `test.html?niveau=5e&chapitre=8` ou `index.html?niveau=4e&chapitre=3`.

Le test choisit un niveau, un chapitre ou l'ensemble des chapitres, une difficulté fixe ou variée. 5, 10 ou 20 questions pour un chapitre ; 5, 10, 20 ou 40 pour toute la classe. Un test global de 20 questions passe par tous les chapitres du niveau ; celui de 40 couvre tous les savoir-faire de la banque. Les tests de 5 ou 10 questions sont des échantillons. Le moteur évite les doublons exacts dans une session ; il peut remplacer une notion saturée par une autre du périmètre choisi. Les réponses se corrigent après la remise. Depuis le 28 décembre 2026, le résultat est un bilan de compétences en 6e, 5e et 4e, et une note sur 20 accompagnée du bilan en 3e (voir [BILAN_COMPETENCES.md](BILAN_COMPETENCES.md)). Tous les champs doivent être justes pour qu’une question soit réussie. Aucun compte ni collecte, aucune persistance après rechargement. Ce n'est pas un examen sécurisé.

## Programme de 2027–2028 et cohérence pédagogique

Les 56 titres et numéros de chapitre du cycle 4 ont été repris de l'index du site (`main` au commit `8cf94427a9ac72cde6b8d9d659bf857fa6a03ad7`). Les libellés choisis ont été confrontés aux compétences des autoévaluations présentes dans cet index ; les PDF des 56 cours et fiches n'ont pas tous été relus intégralement.

Le calendrier officiel du nouveau programme du cycle 4 est progressif : 5e en 2026–2027, 4e en 2027–2028, 3e en 2028–2029. Par conséquent, pour l'année 2027–2028, les nouvelles banques 5e/4e se réfèrent au programme 2026 et la banque 3e aux attendus encore applicables du programme antérieur. En particulier, le chapitre 17 de 4e (« Fonctions – dépendance entre grandeurs » dans le cahier) traite ici de programmes de calcul, sans vocabulaire formel d'image et d'antécédent. La 3e traite ces notions, les fonctions linéaires et affines.

Sources officielles :
- [BO du 5 mars 2026 : arrêté du 18 février 2026, calendrier d'application](https://www.education.gouv.fr/bo/2026/Hebdo10/MENE2602912A).
- [Annexe 2, programme de mathématiques du cycle 4](https://www.education.gouv.fr/sites/default/files/document/Annexe%202%20%E2%80%93%20Programme%20de%20math%C3%A9matiques%20pour%20le%20cycle%204-480716.pdf).
- [Éduscol, ressources et repères du collège](https://eduscol.education.gouv.fr/7131/banque-de-ressources-pour-travailler-les-fondamentaux-au-college).
- [Éduscol, attendus de fin de troisième de l'ancien programme](https://eduscol.education.gouv.fr/sites/default/files/document/18-maths-3e-attendus-eduscol1114748pdf-74688.pdf).

Le contenu mathématique 6e (`sixieme.mjs`) et le moteur de réponse (`moteur.mjs`) demeurent inchangés. Pour la géométrie, les constructions à la règle/au compas, les figures, lectures graphiques, démonstrations ouvertes, rédaction des preuves et programmes à produire restent à travailler avec les fiches du cahier. En calcul littéral, les coefficients demandés permettent une correction exacte, sans prétendre reconnaître toutes les écritures algébriques équivalentes. Les volumes avec π demandent le coefficient exact, pas une approximation de π.

## Relecture et corrections au cours du développement

- En 5e, programmes de calcul avec multiplication de nombres non négatifs ; calculs relatifs limités aux additions/soustractions. Opposé de zéro explicitement traité. Priorités plus complexes aux difficultés supérieures (parenthèses).
- En 4e, possibilité de différence négative de fractions et puissances de base négative ; division de fractions par un inverse. Hypoténuse non entière parfois demandée avec arrondi explicite au dixième (3e également pour le côté de l'angle droit).
- Inversion de fractions, choix des propriétés de Pythagore et Thalès, progression des corrections d'équations, formules et unités relues ; textes sans dépendance de couleur.
- Un cas de décimal exact trop long pour le moteur numérique a été détecté dans les probabilités à deux tirages ; limitation du total de jetons à 30, puis nouveaux contrôles des formats équivalents.
- La banque de la droite des milieux initialement trop petite pour 20 questions de découverte a été élargie ; la composition privilégie les énoncés distincts. L'empreinte d'un exercice compare maintenant l'énoncé et sa formule, indépendamment du savoir-faire.
- Les tests de calcul ne constituent pas une preuve d'exhaustivité pédagogique. Les formulations, les étapes non numériques et l'adéquation exacte des niveaux de difficulté restent à relire par l'équipe enseignante. 

## Contrôles effectués

| Contrôle | Résultat |
| --- | --- |
| Cycle 4, 1 000 tirages × 113 savoir-faire × trois difficultés | 339 000 réponses recalculées depuis les seuls énoncés/formules, zéro échec |
| Relations numériques dans les corrigés cycle 4 | 639 380 contrôlées ; 259 876 non analysées (variables, unités, fonctions…) |
| Composition, quatre niveaux, chapitres, tailles et difficultés | 24 100 tests, 292 500 questions, aucun doublon exact, couverture et barème vérifiés |
| Entraînement, DOM simulé | 456 parcours, sélecteur de classe, liens, réponse et correction |
| Test, DOM simulé | quatre sessions de 40 questions, 20/20 avec réponses justes, 160 corrigés |
| Régression 6e | 117 000 tirages ; 195 énoncés + quatre de remplacement ; 19 221 cas limites ; 6 100 tests (inclus dans le total collège) ; 117 parcours, sessions simulées |

L'oracle du cycle 4 utilise une arithmétique rationnelle indépendante BigInt et analyse le texte affiché ; la famille de l'exercice sert uniquement à choisir la méthode de résolution. Il n'utilise pas les paramètres de génération ni la réponse attendue pour produire son résultat. Les corrections sont ensuite comparées pour les relations numériques analysables. Ce contrôle n'équivaut pas à une résolution manuelle de chaque tirage. Les 195 résolutions indépendantes de la 6e et leur relecture sont conservées dans [RELECTURE.md](RELECTURE.md).

Résultats détaillés : [cycle 4](RESULTATS_CYCLE4.txt), [composition](RESULTATS_COMPOSITION_COLLEGE.txt), [interface et régression](RESULTATS_INTERFACE_COLLEGE.txt).

```sh
node generateurs/test-cycle4.mjs
node generateurs/test-composition-college.mjs
node generateurs/test-interface-college.mjs
node generateurs/test-session-college.mjs
node generateurs/test-generateurs.mjs
node generateurs/test-relecture.mjs
node generateurs/test-bornes.mjs
```

## Téléphone : contrôle réel restant

Les composants communs conservent le rendu des calculs en blocs insécables (`white-space: nowrap`, défilement horizontal local). Les contrôles automatisés vérifient les marqueurs mathématiques et le DOM simulé, mais **ne vérifient pas le rendu CSS effectif**. Le script [test-mobile-college.mjs](test-mobile-college.mjs) couvre les 152 notions et trois difficultés ainsi que les tests par chapitre et classe, en 320/375/414 px, clair/sombre, expressions, corrections et défilement. Il a été contrôlé syntaxiquement ; le lancement réel échoue car le binaire Chromium est absent (`/usr/lib/chromium/chromium: not found`). Aucun résultat de rendu en navigateur réel n'est donc revendiqué. À exécuter avec Playwright/Chromium fonctionnel avant publication, puis vérifier aussi Safari/iOS, Android et accessibilité.

## Catalogue du cycle 4 (nouveaux générateurs)

### 5e

| Chapitre | Savoir-faire |
| --- | --- |
| 1. Enchaîner des opérations | Respecter les priorités opératoires ; Diviser par un nombre décimal |
| 2. Nombres relatifs (1) | Trouver l’opposé et la distance à zéro ; Comparer des nombres relatifs |
| 3. Repérage dans le plan | Déterminer les coordonnées après un déplacement ; Reconnaître un point situé sur un axe |
| 4. Triangles (1) | Calculer un angle de triangle ; Calculer un angle dans un triangle isocèle |
| 5. Nombres relatifs (2) | Additionner et soustraire des relatifs ; Résoudre un problème de température |
| 6. Multiples et diviseurs | Reconnaître un multiple ; Calculer quotient et reste |
| 7. Symétrie centrale | Trouver les coordonnées d’un symétrique ; Utiliser les propriétés de la symétrie centrale |
| 8. Fractions | Comparer deux fractions ; Additionner et soustraire des fractions |
| 9. Proportionnalité | Passer par l’unité en proportionnalité ; Calculer un pourcentage |
| 10. Statistiques | Calculer une moyenne simple ; Exprimer une fréquence en pourcentage |
| 11. Carrés, cubes et puissances | Calculer un carré ou un cube ; Calculer une expression avec un carré ou un cube |
| 12. Calcul littéral | Calculer la valeur d’une expression littérale ; Réduire une expression littérale |
| 13. Angles et parallélisme | Utiliser les angles correspondants ; Déduire le parallélisme d’angles alternes-internes |
| 14. Parallélogrammes | Calculer le périmètre d’un parallélogramme ; Calculer l’aire d’un parallélogramme |
| 15. Équations et preuves | Résoudre x + b = c ; Résoudre ax = c |
| 16. Triangles (2) – droites remarquables et aire | Calculer l’aire d’un triangle ; Utiliser une médiane |
| 17. Grandeurs en fonction d'autres | Calculer une grandeur à partir d’une formule ; Compléter un tableau de valeurs |
| 18. Pensée informatique | Exécuter un programme de calcul ; Exécuter une boucle de déplacement |
| 19. Probabilités | Calculer une probabilité simple ; Calculer une fréquence expérimentale |
| 20. Espace et volumes | Calculer le volume d’un prisme droit ; Calculer le volume exact d’un cylindre |

### 4e

| Chapitre | Savoir-faire |
| --- | --- |
| 1. Nombres relatifs | Multiplier ou diviser des nombres relatifs ; Calculer avec des relatifs et des priorités |
| 2. Fractions (1) | Comparer deux fractions ; Additionner et soustraire des fractions |
| 3. Racine carrée et théorème de Pythagore | Encadrer une racine carrée ; Calculer une hypoténuse avec Pythagore |
| 4. Calcul littéral (1) | Substituer un nombre relatif dans une expression ; Réduire une expression avec des relatifs |
| 5. Translations et parallélogrammes | Déterminer l’image d’un point par une translation ; Déterminer le quatrième sommet d’un parallélogramme |
| 6. Proportionnalité et ratios | Calculer une quatrième proportionnelle ; Partager selon un ratio |
| 7. Distributivité simple | Développer par distributivité simple ; Factoriser par un facteur commun donné |
| 8. Théorème de Pythagore (2) | Vérifier si un triangle est rectangle ; Utiliser la réciproque ou la contraposée |
| 9. Fractions (2) – nombres rationnels | Multiplier des nombres rationnels ; Diviser des nombres rationnels |
| 10. Grandeurs quotients | Calculer une vitesse moyenne ; Calculer une masse volumique |
| 11. Statistiques | Calculer une moyenne pondérée ; Calculer médiane et étendue |
| 12. Équations (1) | Résoudre ax + b = c ; Mettre en équation un problème |
| 13. La droite des milieux | Utiliser la parallèle passant par un milieu ; Calculer le troisième côté grâce aux milieux |
| 14. Puissances | Multiplier des puissances de même base ; Multiplier des puissances de même exposant |
| 15. Triangle rectangle et cercle circonscrit | Calculer le rayon du cercle circonscrit ; Utiliser le triangle inscrit dans un demi-cercle |
| 16. Équations (2) et démonstrations | Résoudre ax + b = cx + d ; Mettre en équation deux tarifs |
| 17. Fonctions – dépendance entre grandeurs | Calculer le résultat d’un programme de calcul ; Retrouver le nombre de départ |
| 18. Pensée informatique – variables et conditions | Exécuter une instruction conditionnelle ; Suivre une variable dans une boucle |
| 19. Probabilités | Calculer la probabilité d’un événement contraire ; Calculer une probabilité à deux tirages avec remise |
| 20. Pyramides et cônes | Calculer le volume d’une pyramide ; Calculer le volume exact d’un cône |

### 3e

| Chapitre | Savoir-faire |
| --- | --- |
| 1. Arithmétique | Résoudre un partage à l’aide du plus grand diviseur commun ; Décomposer en facteurs premiers |
| 2. Proportionnalité et grandeurs | Appliquer une augmentation ou une réduction en pourcentage ; Partager suivant un ratio |
| 3. Triangles égaux et triangles semblables | Utiliser des triangles égaux ; Calculer une longueur de triangles semblables |
| 4. Calcul littéral | Développer par double distributivité ; Factoriser par un facteur commun donné |
| 5. Théorème de Pythagore | Calculer un côté de l’angle droit ; Vérifier si un triangle est rectangle |
| 6. Statistiques | Calculer une moyenne pondérée ; Calculer médiane et étendue |
| 7. Puissances | Calculer une puissance d’exposant négatif ; Écrire un nombre en notation scientifique |
| 8. Équations | Résoudre une équation du premier degré ; Résoudre une équation produit nul ; Résoudre x² = a |
| 9. Notion de fonction | Calculer une image ; Calculer un antécédent |
| 10. Théorème de Thalès | Calculer une longueur avec Thalès ; Utiliser la réciproque et la contraposée de Thalès |
| 11. Trigonométrie | Calculer une longueur par trigonométrie ; Calculer un angle par trigonométrie |
| 12. Fonctions linéaires et affines | Calculer une image par une fonction linéaire ; Déterminer les coefficients d’une fonction affine |
| 13. Transformations | Calculer une longueur après une homothétie ; Déterminer les coordonnées après une rotation |
| 14. Probabilités | Calculer la probabilité du contraire ; Calculer une probabilité à deux épreuves |
| 15. Géométrie dans l'espace | Calculer le volume exact d’une boule ; Agrandir une aire ou un volume |
| 16. Programmation avec Scratch | Prévoir la sortie d’un algorithme avec condition ; Prévoir le résultat d’une boucle |




**Complément du 28 décembre 2026 :** les six parcours de lycée sont maintenant disponibles dans le même générateur, avec note sur 20 et bilan de compétences. Les résultats et les limites spécifiques sont dans [EXTENSION_LYCEE.md](EXTENSION_LYCEE.md). Le texte ci-dessus demeure le bilan historique du collège.
