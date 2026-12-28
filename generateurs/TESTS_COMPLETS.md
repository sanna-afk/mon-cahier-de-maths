# Tests de 6e — bilan de réalisation

**Mise à jour :** le mode test s’étend désormais à la 5e, à la 4e et à la 3e. Voir [EXTENSION_COLLEGE.md](EXTENSION_COLLEGE.md) pour le bilan actualisé. Le 28 décembre 2026, le bilan par compétences a remplacé la note en 6e, 5e et 4e ; la 3e conserve la note avec le bilan. Voir [BILAN_COMPETENCES.md](BILAN_COMPETENCES.md). Le reste du document conserve le bilan historique de la 6e, avec l’ancien affichage de note.

27 décembre 2026. Lot non publié, branche `chatgpt-generateurs`, dossier autonome `generateurs/`. Développement à partir des 39 générateurs de 6e déjà relus. Aucun changement de `main`, aucune mise en ligne. L'entraînement est conservé.

## Utilisation

Depuis la racine du dépôt :

```sh
python3 -m http.server 8000
```

Ouvrir http://localhost:8000/generateurs/test.html (ou « Me tester » depuis `generateurs/index.html`). Paramètre facultatif `?chapitre=5` pour la présélection du chapitre.

- Un chapitre de la 6e, ou une sélection parmi tous les chapitres ; difficultés découverte, standard, approfondissement ou variée (répartition équilibrée des trois difficultés).
- 5, 10 ou 20 questions pour un chapitre ; 5, 10, 20 ou 40 pour tous les chapitres. Le test de 20 questions parmi toute la 6e couvre les 19 chapitres ; celui de 40 questions couvre les 39 générateurs (une notion supplémentaire, énoncé différent). Un test de 5 ou 10 questions sur l'ensemble est un échantillon, pas une couverture complète.
- Aucun indice ni corrigé pendant le test. Réponses modifiables, navigation par les numéros, indicateur de saisie (ne donne pas d'information sur la justesse). Plusieurs formats équivalents acceptés. Confirmation avant remise, avec avertissement sur les questions sans réponse complète/valide. Abandon confirmé séparément.
- Résultat sur 20. Barème : 1 point par question, puis conversion sur 20 ; pour les questions à plusieurs champs, tous doivent être justes (pas de crédit partiel). Question sans réponse valide : 0 point. Les élèves connaissent cette règle avant de commencer. Corrections détaillées accessibles question par question ou toutes à la fois, valeur attendue et réponse de l'élève, lien vers l'entraînement correspondant.
- Pas de limite de temps, compte, stockage ni collecte de réponses. Un rechargement efface la session. C'est un outil d'auto-évaluation, **pas** un système d'examen sécurisé ou de transmission de notes : le code de correction est chargé dans le navigateur.

## Composition et choix pédagogiques

Réutilisation des 39 générateurs vérifiés, pas de nouveau contenu mathématique. Répartition préférentielle entre les notions du chapitre choisi et, pour l'ensemble de la 6e, un passage par chaque chapitre avant de revenir au même. En cas de saturation d'une banque réduite, une autre notion du périmètre est tirée sans changer le nombre de questions ni la difficulté. Aucun doublon identique (notion + question + formule). Les tirages sont aléatoires : deux tests successifs peuvent contenir quelques questions identiques. Les exercices sur les constructions, les figures, les schémas et les raisonnements ouverts restent à évaluer avec les fiches du cahier ; le score automatique porte sur les notions générées et pas sur toutes les compétences du programme.

## Tests passés

```sh
node generateurs/test-composition.mjs
node generateurs/test-session.mjs
node generateurs/test-interface.mjs
node generateurs/test-relecture.mjs
node generateurs/test-generateurs.mjs
node generateurs/test-bornes.mjs
```

- `test-composition.mjs` : 6 100 tests complets et 74 000 questions générées, zéro doublon par test ; 207 substitutions de notion dans le périmètre choisi. Contrôle du nombre de questions, de la couverture, de la répartition des difficultés, des notes (tout juste, tout vide, mélange des réponses valides/invalides), des écritures équivalentes et du déterminisme des graines.
- `test-session.mjs` : simulation DOM du parcours complet, saisie, navigation, préservation des réponses, formats invalides, confirmation/annulation, notes connues de 8/20 et 20/20, mémorisation des choix radio, affichage des corrections, nouveau test et abandon. Aucun corrigé ni résultat n'est affiché avant validation.
- Non-régression de l'entraînement après mutualisation de son rendu : 117 parcours ; 195 + 4 réponses indépendantes ; 117 000 tirages de génération ; 19 221 combinaisons supplémentaires aux bornes, sans échec. Cf. `RESULTATS_TESTS.txt`, `RESULTATS.txt`, `RESULTATS_BORNES.txt`.

**Affichage mobile : non certifié.** Le test réutilise le rendu insécable déjà en place dans le mode entraînement. Le script `test-mobile-session.mjs` mesure le débordement de page, la non-coupure des expressions et le défilement dans les questions et corrections à 320, 375, 414, 768 et 1280 px avec les deux thèmes. Syntaxe vérifiée ; exécution en navigateur bloquée : Chromium absent (`/usr/lib/chromium/chromium: not found`). À lancer sur une machine équipée avant publication :

```sh
npm install --no-save playwright
npx playwright install chromium
python3 -m http.server 8000
# autre terminal
node generateurs/test-mobile-session.mjs
```

Aucune mesure visuelle ni validation sur téléphone, lecteur d'écran, Safari ou Firefox n'est revendiquée. Le test de navigateur est une dépendance de développement, non du site.


