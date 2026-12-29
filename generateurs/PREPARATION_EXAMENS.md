# Préparation progressive du brevet et du baccalauréat — 29 décembre 2026

## Périmètre
Nouvelle page `examens.html` accessible depuis les espaces élève et parents ainsi que le panneau « Brevet et bac » historique. Quatre parcours : DNB série générale, première générale spécialité, première générale sans spécialité, terminale générale spécialité. Les options de terminale et la voie technologique n'ont pas de parcours d'épreuve dédié ici. Aucun changement de barème, de test, de générateur, de sujet PDF ni des fonctionnalités validées.

1. Réactivation par thème : cinq questions courtes, vérification après chaque réponse, indice possible, correction complète ou consultation sans réponse. Réemploi de la banque préexistante, notamment des notions des classes antérieures ; en première les questions de cette série ont une seule réponse numérique, et non un QCM.
2. Série variée : 12 questions pour brevet et première, 10 pour terminale. Chronomètre facultatif (20 min pour le DNB, 15 min **indicatives** en première, 20 min **indicatives** en terminale). Réponses modifiables avant remise, corrections uniquement après remise ou expiration. La série de terminale est une réactivation et non une partie officielle distincte de l'épreuve. Aucun résultat n'est une note ou un pronostic. Les séries ne prétendent pas reproduire exhaustivement les automatismes officiels ni toutes les formes de réponses.
3. Rédaction sur cahier : 17 nouveaux exercices guidés (51 questions), dont 4 en 3e, 4 en première spécialité, 4 en première sans spécialité, 5 en terminale spécialité. Énoncé, correction et repères de relecture spécifiques. Les réponses et justifications ne sont pas autovalidées ; aucune grille à cocher assimilable à une évaluation automatique. Schéma de Thalès non à l'échelle. Les autres exercices n'exigent pas de figure pour comprendre les données.
4. Sujets complets du cahier : liens contrôlés vers le sujet blanc original de brevet et les huit sujets originaux de bac, plus l'annale officielle DNB 2026. Ce sont des entraînements distincts des annales officielles. **Le sujet blanc historique de brevet ne distingue pas les deux points de rédaction dans son barème** ; avertissement visible, document inchangé. Les PDF existants ne sont pas modifiés ni revendiqués comme nouvel audit intégral.

Sélection du dernier chapitre étudié, avec les acquis antérieurs disponibles. Aucun sujet rédigé du niveau actuel n'est proposé avant son chapitre limite ; en cas de progression différente de celle du cahier, utiliser les entraînements ciblés. Aucune nouvelle persistance ni collecte de réponses. Les exercices courts utilisent `rendu.mjs`, `figures.mjs` et le moteur de correction partagé ; les expressions sont rendues en blocs insécables et défilent localement si nécessaire. Les textes mathématiques des exercices rédigés réutilisent ce rendu.

## Sources officielles
Consultées le 29 décembre 2026 :
- DNB, note de service BO du 28 août 2025 : https://www.education.gouv.fr/bo/2025/Hebdo33/MENE2515977N — 2 h, automatismes 20 min/6 points sans calculatrice, raisonnements et problèmes 1 h 40/14 points, calculatrice autorisée, qualité de rédaction 2 points ; programme de 3e pour l'épreuve à partir de la session 2027.
- DNB, liste indicative des automatismes : https://eduscol.education.gouv.fr/sites/default/files/document/liste-indicative-dautomatismes-pour-le-dnbpdf-116340.pdf
- Épreuve anticipée, BO spécial du 17 septembre 2026, applicable depuis 2026-2027 au titre de la session 2028 : https://www.education.gouv.fr/bo/2026/Special4/MENE2622640N — 2 h, coef. 2, questions à réponses courtes 6 points, deux ou trois exercices indépendants 14 points, calculatrice interdite, 2 points sur 20 pour la maîtrise de la langue.
- Bac spécialité, BO spécial du 17 septembre 2026 : https://www.education.gouv.fr/bo/2026/Hebdo4/MENE2622642N — 4 h, 4 exercices indépendants, 2 points sur 20 pour la maîtrise de la langue, autorisation de la calculatrice déterminée par le sujet.
- Première spécialité : https://www.education.gouv.fr/bo/2026/Hebdo14/MENE2602917A
- Première mathématiques intégrées à l'enseignement scientifique : https://www.education.gouv.fr/bo/2026/Hebdo14/MENE2602916A — point moyen et ajustement affine ; la méthode de Mayer n'est pas exigée en théorie, le problème donne donc explicitement la construction par deux groupes.
- Terminale spécialité, nouveau programme applicable à la rentrée 2027-2028 : https://www.education.gouv.fr/bo/2026/Hebdo14/MENE2602919A

## Vérifications et limites
- `node test-examens.mjs /chemin/du/cahier` : 10 000 séries, 57 720 questions tirées ; périmètre, source, absence de doublon dans chaque série, réponse attendue reconnue, correction, chemins des cours et des sujets contrôlés. Les 4 interfaces sont simulées, avec les 17 exercices rédigés, la séparation énoncé/corrigé, une réponse correcte, des questions non répondues, maintien des réponses au retour, remise, annulation et expiration du chronomètre. Ce contrôle n'est pas une résolution indépendante de chacun des 57 720 tirages.
- `python test-examens-redaction.py` (SymPy) : calculs numériques et identités symboliques des 17 exercices vérifiés ; relecture séparée des raisonnements.
- Tests existants `test-espaces.mjs`, `test-parcours-ui.mjs`, `test-integration.mjs`, `test-vacances.mjs` : réussis ; 626 ouvertures et sélections simulées, les outils de vacances et le suivi ne changent pas.
- Contrôle visuel sur vrai téléphone non réalisé. Styles responsive et rendu mathématique partagé, mais les tests simulés ne prouvent pas le rendu. Le contrôle final de l'aperçu par la propriétaire reste indispensable.

Ne modifier que `chatgpt-generateurs` dans le dossier `generateurs/`. Pas de fusion ni publication sur le site principal.
