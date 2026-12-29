# Espace élève et espace parents — 29 décembre 2026

## Périmètre
Deux entrées dans le dossier `generateurs/`, pour les dix parcours de la 6e à la terminale :
- `eleve.html` : cours, entraînement, tests, défi, diagnostic/révision ciblée, erreurs fréquentes, suivi, examens selon le niveau.
- `parents.html` : repères non exhaustifs du cahier par classe, liens cours/exercices, conseils d'accompagnement, six compétences expliquées, routine et consultation explicite du suivi de l'enfant.
- Navigation depuis les outils de révision, en conservant la classe choisie. Le choix du chapitre de l'espace élève concerne les cours, entraînements et tests ; les diagnostics et défis possèdent leur propre choix du dernier chapitre étudié.
- Générateur papier mis de côté : masqué dans la navigation de parcours, code et route historique `?outil=paper` conservés, sans nouvelle fonctionnalité enseignant.

## Exactitude pédagogique et données
Les exemples de chapitres sont sélectionnés dans le catalogue existant, vérifiés par numéro et titre. Ce ne sont ni une progression obligatoire, ni une liste exhaustive du programme. Conseils aux parents : faire reformuler, chercher, justifier, vérifier et retravailler plutôt que fournir la réponse.
Références Éduscol consultées le 29 décembre 2026 :
- Cycle 3 : https://eduscol.education.gouv.fr/5712/ressources-d-accompagnement-du-programme-de-mathematiques-au-cycle-3
- Cycle 4 : https://eduscol.education.gouv.fr/5736/ressources-d-accompagnement-du-programme-de-mathematiques-au-cycle-4
- Lycée général et technologique : https://eduscol.education.gouv.fr/5817/programmes-et-ressources-en-mathematiques-voie-gt
- Accompagnement et compétences : https://eduscol.education.gouv.fr/6858/accompagner-les-eleves-en-mathematiques-4e-3e-et-2de

Les règles et exercices existants ne sont pas modifiés. Le suivi est une lecture de la mémoire locale existante (si l'élève a choisi de l'utiliser), sans compte, sans envoi et sans nouvelle écriture. Côté parent : aucune lecture du suivi avant le clic explicite ; repli et effacement de l'affichage à chaque changement de classe ou retour sur la page. Les savoir-faire observés ne sont pas des savoir-faire maîtrisés. Les réponses aux entraînements et tests classiques ne contribuent pas à ce suivi. Pas de note, de jugement global, de comparaison entre élèves ou de suivi à distance.

## Contrôles
- `node test-espaces.mjs /chemin/du/cahier` : 166 chemins (156 chapitres et dix niveaux), tests simulés des deux pages pour les dix niveaux, détection des réponses observées, échéances, isolement des classes, activation explicite de la consultation, aucun écrit local. OK.
- `node test-integration.mjs /chemin/du/cahier` : 156 chapitres, 626 ouvertures et sélections simulées. OK.
- `node test-parcours-ui.mjs` : dix niveaux × cinq outils, y compris accès historique au papier. OK.
- `node test-parcours.mjs` : 300 diagnostics, 100 révisions adaptatives et 312 séries limitées, 5 532 défis, 1 594 compositions papier, 480 mini-séries d'examen, stockage et doublons. OK.
- Les nouveaux écrans n'affichent pas de calculs ; ils ouvrent les pages existantes dont les styles mathématiques ne sont pas modifiés. CSS responsive, sans vérification visuelle sur un vrai téléphone à ce stade. Les tests DOM simulés ne prouvent pas le rendu.

## Suite
Attendre le retour sur ces deux espaces avant de développer les transitions de classe et retravailler les parcours de vacances et d'examens. Aucun travail enseignant supplémentaire. Aucun changement de main ou de la branche Claude, aucune fusion.
