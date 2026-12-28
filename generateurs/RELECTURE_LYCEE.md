# Relecture complémentaire — lycée, 28 décembre 2026

Périmètre : 162 savoir-faire, six parcours du lycée dans le cahier. Base de travail : commit `abe1b30b16145561c1e22699024d1f3abed15cac` sur `chatgpt-generateurs`. Ni publication ni modification de `main`.

## Démarche

- Deuxième passe sur les modèles : lecture des données et des consignes, cheminement des corrections, contraintes des six parcours et cas limites. C'est une auto-relecture à distance de la première génération, non une validation par un second enseignant.
- Cinq tirages différents **par savoir-faire**, avec graine nouvelle (162 × 5 = 810). [test-relecture-lycee.mjs](test-relecture-lycee.mjs) extrait d'abord exclusivement les données visibles des énoncés, calcule les réponses par l'oracle, puis les compare à la correction. [RESULTATS_RELECTURE_LYCEE.txt](RESULTATS_RELECTURE_LYCEE.txt) rend chaque comparaison vérifiable. Aucun échec sur les 810 questions après corrections. Les cinq tirages sont différents au sein de chaque savoir-faire, pas nécessairement entre deux savoir-faire de parcours différents.
- Douze résolutions ciblées sur des énoncés dont les réponses n'avaient pas été affichées, sans utiliser l'oracle, notamment vecteur directeur, probabilités conditionnelles, racines, distance à un plan, Bézout et matrice inverse. [test-relecture-ciblee-lycee.mjs](test-relecture-ciblee-lycee.mjs) et [RESULTATS_RELECTURE_CIBLEE_LYCEE.txt](RESULTATS_RELECTURE_CIBLEE_LYCEE.txt) documentent les calculs, tous validés.
- Vérification officielle en prenant pour référence les annexes du BO du 2 avril 2026 (application seconde/1re dès 2026–2027 et terminale spéciale/complémentaires dès 2027–2028) et le BO spécial du 25 juillet 2019 pour maths expertes : [page ministérielle de référence](https://eduscol.education.gouv.fr/5817/programmes-et-ressources-en-mathematiques-voie-gt). La première passe avait sous-estimé le contenu du nouveau programme de seconde ; cette erreur est corrigée dans le catalogue et le bilan.
- Les deux savoir-faire par chapitre ne prétendent pas couvrir tout le programme. Pas de nouvelle série technologique, de nouveau chapitre ou de modification du cours.

## Erreurs et écarts corrigés

| Parcours / notion | Constat | Correction |
| --- | --- | --- |
| 2de, multiples | PGCD n'est pas un attendu nommé de la partie arithmétique, contrairement aux multiples et fractions irréductibles. | Plus grand multiple inférieur ou égal à un entier, attendu explicite du programme. PGCD est conservé en maths expertes et peut servir de méthode pour réduire une fraction. |
| 2de, valeur absolue | Équation à deux solutions, alors que le nouveau programme centre la notion sur distance et intervalles fermés. | Inéquation de type valeur absolue inférieure ou égale à une distance ; correction avec les deux bornes et l'intervalle. |
| 2de, vecteur directeur | L'indice faisait intervenir vecteur normal et orthogonalité, notions enseignées en première spécialité. | Colinéarité avec le vecteur directeur de coordonnées (b ; −a), calcul par déterminant. |
| 2de, probabilités | Le bilan initial disait à tort que le calcul conditionnel formel n'était pas attendu. | Ajout dans le chapitre 20 du calcul d'une probabilité conditionnelle sur une sous-population, avec définition explicite des deux événements. Conservation de la réunion déjà au cycle 4. |
| 1re sans spécialité, Bernoulli | Les deux expériences avaient des probabilités différentes et certains tests allaient jusqu'à six répétitions. | Deux épreuves identiques pour les deux succès, répétitions identiques et indépendantes au plus quatre pour au moins un succès, conformément au BO. |
| Tle complémentaire, loi uniforme | Le support se décalait arbitrairement sur des entiers relatifs ; le BO définit la loi discrète sur les entiers de 1 à n. | Support de 1 à n et correction de l'espérance par la moyenne des extrêmes. |
| Tle complémentaire, convexité | L'intitulé extrapolait la convexité au voisinage d'un point alors que l'exercice demande seulement le signe de la dérivée seconde. | Intitulé rigoureux aligné sur la consigne. |
| Tous | Plusieurs corrections donnaient une valeur sans substitution numérique ou explicitation suffisante. | Étapes étoffées pour probabilité conditionnelle, Bayes, variance, discriminant, intégrale/valeur moyenne, somme géométrique, majoration, Bézout, inverse de matrice, racines cubiques ; calcul de distance à un plan à partir du projeté orthogonal. |
| Tous | Les affectations des paramètres du lycée étaient présentes dans une seule ligne potentiellement très longue. | Chaque affectation est maintenant dans un cadre insécable ; les retours à la ligne se font entre les données, et non à l'intérieur du calcul. Les expressions mathématiques explicites supplémentaires des consignes et indices sont marquées pour le rendu. Le texte des exercices du collège n'a pas changé. |

## Validation après correction

- 486 000 recalculs automatisés par oracle (1 000 pour chacun des trois niveaux de difficulté de 162 savoir-faire).
- 26 700 tests composés, 328 500 questions, sans doublons exacts, vérification de la couverture, difficulté et barème.
- 4 272 bilans de compétences, 52 560 résultats de questions, 162 associations.
- 486 parcours de l'entraînement en DOM simulé ; 8 sessions de test (250 corrigés). Les nouvelles affectations sont vérifiées dans le DOM de l'entraînement et du test. Régressions du collège : voir [RESULTATS_INTERFACE_LYCEE.txt](RESULTATS_INTERFACE_LYCEE.txt).
- Le script mobile [test-mobile-lycee.mjs](test-mobile-lycee.mjs) reste à exécuter. Cette fois encore, le binaire Chromium local est absent et le navigateur distant n'accède pas au serveur de prévisualisation privé (connexion refusée). Aucun accès public ni déploiement n'a été tenté. Les tests de DOM et les règles CSS ne prouvent pas le rendu sur téléphone.

## Doutes et limites avant publication

1. **Rendu réel sur téléphone** : toujours à effectuer aux largeurs 320, 375 et 414 px, en clair et sombre, puis sur Safari iOS et Chrome Android si possible. Examiner particulièrement les fractions, les expressions avec parenthèses et les matrices, le défilement local et les choix de réponse. Les affectations multiples bénéficient d'une présentation plus souple, mais elle n'a pas pu être vérifiée par capture d'écran.
2. **Relecture par un autre enseignant** : la seconde passe a corrigé des écarts certains et vérifié le périmètre des sujets ; l'oracle valide les réponses numériques, pas la totalité des qualités pédagogiques ou la validité de chaque justification. Les 12 calculs ciblés sont manuels ; les 810 autres sont automatisés, et non 810 calculs humains. Vérifier également l'alignement fin avec les cours et fiches du cahier, qui n'ont pas tous été relus intégralement.
3. **Programme** : en maths expertes, le petit théorème de Fermat est un approfondissement possible mentionné par le texte de 2019 et pas un attendu obligatoire à lui seul. Les entraînements constituent des automatismes et exercices courts ; une démonstration, une construction ou un programme informatique rédigé doit être travaillé à part.
4. **Évaluation** : les notes et bilans de compétences conservent le fonctionnement validé (sans note 6e–4e, note sur 20 en 3e et lycée). Ils restent indicatifs et ne permettent pas d'évaluer toutes les dimensions de Chercher, Raisonner ou Communiquer.
5. Les libellés, identifiants des deux notions remplacées de seconde (`1-pgcd` et `20-deux-essais`) et catalogue sont mis à jour sur la branche de travail. Aucune page de production n'est modifiée.
