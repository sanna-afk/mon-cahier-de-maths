# Révisions de vacances et transitions — 29 décembre 2026

## Périmètre et choix pédagogiques
- Page `vacances.html`, accessible depuis les espaces élève et parents, avec deux objectifs : réviser sa classe ou préparer la suivante.
- 10 parcours de vacances : 6e, 5e, 4e, 3e, 2de, 1re spécialité, 1re sans spécialité, terminale spécialité, complémentaires, expertes.
- 10 transitions : 6e→5e, 5e→4e, 4e→3e, 3e→2de, 2de→1re spécialité ou sans spécialité, 1re spécialité→terminale spécialité, complémentaires ou spécialité avec expertes, 1re sans spécialité→complémentaires. Ces choix supposent une orientation déjà décidée avec l'établissement ; ils ne sont pas un conseil individuel d'orientation. Pas de transition CM2→6e (pas de banque CM2), ni de parcours après la terminale.
- Choix explicite du dernier chapitre étudié dans l'ordre du cahier. En cas de progression différente, utiliser les entraînements ciblés.
- 1, 2 ou 4 semaines, trois séances de trois questions par semaine. Réactivation à difficulté découverte, puis standard lorsque les thèmes reviennent. Aucun chronomètre ; environ dix minutes est un repère. Six thèmes représentatifs par niveau, avec ordre différent pour les parcours de première et options de terminale. Le plan ne couvre pas toutes les notions du programme.
- Les exercices sont exclusivement tirés des générateurs de la classe étudiée ; aucune notion nouvelle de la classe suivante n'est introduite. Les figures, indices, réponses équivalentes et corrections détaillées utilisent les moteurs et le rendu préexistants.
- Après chaque réponse, la correction est affichée ; si l'élève ne sait pas, il peut consulter la correction sans donner de réponse. Un bilan de séance distingue réponses justes, erreurs et absences de réponse ; une séance terminée ne constitue pas une attestation d'acquisition, ni une note.

## Sources officielles
Consultées le 29 décembre 2026 :
- Cycle 3 : BO n°16 du 17 avril 2025, applicable à la 6e depuis 2025-2026 : https://www.education.gouv.fr/bo/2025/Hebdo16/MENE2504620A
- Cycle 4 : BO n°10 du 5 mars 2026. Entrée progressive en 5e (2026-2027), 4e (2027-2028), 3e (2028-2029). Les révisions reprennent des notions déjà enseignées, et ne prétendent pas imposer le nouveau programme de 3e par anticipation : https://www.education.gouv.fr/bo/2026/Hebdo10/MENE2602912A
- Programmes et ressources lycée : https://eduscol.education.gouv.fr/5817/programmes-et-ressources-en-mathematiques-voie-gt
- Articulation spécialité, mathématiques intégrées à l'enseignement scientifique et options : https://www.education.gouv.fr/bo/23/Hebdo2/MENE2300946N.htm

Les thèmes sont une sélection pédagogique dans le catalogue déjà relu, pas une liste de prérequis officiels ni une nouvelle validation exhaustive de la banque.

## Confidentialité
Un suivi distinct, facultatif, local au navigateur (`astuceMathsX.vacances.v1`). Sans mémorisation, les séances terminées restent disponibles uniquement sur la page tant qu'elle est ouverte. Avec mémorisation, une liste permet de reprendre les programmes comportant au moins une séance terminée. Aucun compte, aucun envoi, aucune réponse ni résultat de question enregistré ; pas de synchronisation ou compte parent. Désactivation possible ; effacement de tout le suivi de vacances sans toucher au suivi des diagnostics/défis. Une séance quittée prématurément ne compte pas comme terminée.

## Contrôles
- `node test-vacances.mjs /chemin/du/cahier` : 981 configurations exhaustives (toutes les classes, transitions autorisées, chapitres limites et durées), 27 468 séances tirées, 82 404 questions. Vérifications : identifiant et chapitre, difficulté, absence de doublon dans chaque séance, réponse attendue reconnue par le moteur, correction disponible, liens cours et entraînement valides, réouverture et contrôle du suivi local. Tests DOM simulés des dix classes et de la remise (réponse juste, erronée, absence de réponse), reprise du programme et effacement. Ce ne sont pas 82 404 résolutions indépendantes : le contrôle porte sur l'intégration et la cohérence avec les générateurs existants.
- `node test-espaces.mjs /chemin/du/cahier` : 166 chemins, navigation et choix des classes des deux espaces, suivi local existant, nouveaux liens masqués si la transition n'est pas disponible.
- `node test-integration.mjs /chemin/du/cahier` : 156 chapitres, 626 ouvertures et sélections simulées.
- Rendu mathématique partagé, formules et expressions insécables grâce aux styles existants ; le nouveau CSS est limité à la page de vacances. Pas de contrôle visuel sur vrai téléphone : infrastructure de prévisualisation indisponible.

Aucun changement des générateurs, moteurs de test, pages de test/entraînement classiques ou fonctionnalités enseignant. Seuls de nouveaux accès sont ajoutés aux espaces déjà validés. Travail sur `chatgpt-generateurs` exclusivement, sans fusion ni publication sur le site principal.
