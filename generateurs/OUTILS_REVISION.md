# Cinq outils pour compléter Mon cahier de maths — 29 décembre 2026

**Branche : `chatgpt-generateurs` exclusivement. Base de travail : `6c4723b2030a5d8fea4482fdeb8161d4fb101d5d`.** Nouvelle entrée `generateurs/parcours.html`, accessible depuis `generateurs/index.html` (entraînement) et `generateurs/test.html` (test), en conservant la classe choisie. Aucun PDF ni page du cahier principal modifié, ni fusion, ni publication. Les dix parcours, 156 chapitres et 314 savoir-faire existants sont réutilisés ; pas de prétention à une couverture exhaustive de tous les programmes.

## 1. Révisions personnalisées

- Diagnostic de 10 ou 20 questions au niveau standard, un chapitre avant de repasser sur un même chapitre, avec un choix facultatif du dernier chapitre étudié. Avec 10 questions, la couverture de 20 chapitres n'est évidemment pas complète.
- Révision ciblée de cinq questions : d'abord les erreurs avec réponse valide, puis les révisions échues, puis les savoir-faire encore non observés et enfin les autres. Diversification des chapitres à priorité égale, tirages distincts. Limitation au périmètre étudié si demandé.
- Progression indicative par savoir-faire (jusqu'à cinq dernières réponses valides), conseils, accès direct au cours et à l'entraînement. Une absence de réponse ou un format non valide n'est **pas** assimilé à une difficulté mathématique observée. La difficulté baisse d'un cran après une erreur ; elle peut monter d'un cran après deux réussites consécutives à une même difficulté. Délais de réactivation choisis à titre pédagogique : aujourd'hui après une erreur, puis 1, 3, 7 et 14 jours en cas de réussites consécutives.
- Reprise des six compétences et de la règle existante : au moins quatre réponses valides pour estimer un niveau indicatif ; la rédaction et les démarches ouvertes ne sont pas évaluées automatiquement. En 6e, 5e et 4e, pas de note sur 20 ; en 3e et au lycée le diagnostic peut afficher le score sur 20. Défi et révision ciblée indiquent surtout le nombre de réponses justes.
- Par défaut, le suivi reste en mémoire de la page. L'élève peut activer explicitement une mémorisation locale (`localStorage`, clé `astuceMathsX.parcours.v1`). Aucun nom, identifiant élève, texte de réponse, adresse ni résultat transmis. Données limitées aux niveaux, savoir-faire, date, difficulté et statut des cinq dernières réponses valides, dernier bilan quotidien. Aucune synchronisation multi-appareils, pas de compte enseignant, pas de collecte ni publicité. Le retrait de l'option supprime la copie persistante mais conserve la mémoire de la page ; « Effacer mon suivi » supprime les deux, après confirmation. Gestion d'un stockage indisponible ou invalide. Éviter la mémorisation sur un appareil partagé. Il n'y a pas d'agrégation des réponses saisies dans les anciennes pages d'entraînement et de test : la nouvelle fonctionnalité ne modifie pas leur promesse d'absence de persistance.
- Les algorithmes de recommandation et seuils sont des choix pédagogiques locaux, pas des critères réglementaires.

## 2. Dix minutes de maths par jour

- Cinq exercices à chaque date locale, même tirage pour une classe et un périmètre donnés ce jour-là. Trois en découverte, deux en standard ; pas de pression temporelle. La sélection privilégie une banque de courtes applications, non une liste officielle exhaustive d'automatismes.
- Si l'élève indique son dernier chapitre étudié, le moteur ne dépasse jamais ce chapitre. Si possible, deux questions sur les deux chapitres récents et trois sur des notions plus anciennes ; les petits périmètres utilisent des exercices différents du même savoir-faire.
- Un seul bilan quotidien par classe et par date contribue au suivi ; on peut refaire le défi ou modifier le périmètre sans cumuler artificiellement des réussites. Sans mémorisation, le bilan n'est conservé que pendant la page ouverte.
- Les cinq questions peuvent être révisées dans le même espace, avec correction après la remise de la série. Ce mode entretient les acquis ; il ne remplace ni les cours ni des exercices rédigés plus longs.

## 3. Fiches et évaluations imprimables

- Choix de la classe, du chapitre (ou de toute la classe), des savoir-faire (cases à cocher), du nombre de questions (5, 10, 15, 20), de la difficulté et du type de document.
- Une version ou variantes A et B. Le plan de savoir-faire et de difficultés est strictement le même pour A et B, les énoncés/formules sont distincts y compris entre variantes. La difficulté réelle ne peut être garantie identique par ce seul contrôle ; validation pédagogique de l'enseignant requise. Si le choix est trop étroit pour générer les questions distinctes, erreur explicite plutôt qu'une substitution de contenu.
- Aperçu du sujet et du corrigé pour chaque version, séparés. En évaluation, 6e–4e : compétence principale par question et grille indicative à compléter manuellement ; 3e et lycée : 1 point par question, total à convertir sur 20. Le barème peut être adapté par l'enseignant. Les fiches ne comportent pas de note.
- Le bouton « Imprimer / enregistrer en PDF » ouvre la fonction d'impression native. Dans les navigateurs qui la proposent, choisir l'enregistrement au format PDF. Ce n'est pas un moteur PDF indépendant ni un téléchargement serveur, ce qui conserve la typographie, les figures dynamiques et l'absence de réseau. Style A4, sujets/corrigés séparés, blocs de calcul non sécables et questions à conserver ensemble si possible. **Rendu réel PDF et téléphone non vérifié dans cet environnement** (voir section 6).

## 4. Erreurs fréquentes

54 exemples rédigés et relus, répartis entre les dix parcours ; chaque exemple contient un raisonnement erroné explicite, sa correction et un lien vers un savoir-faire réellement présent. Filtre par classe et chapitre. Exemples : chiffre vs valeur ; signe, dénominateur, égalité, hypothèses de théorème ; changement de sens d'une inégalité en 2de ; probabilités conditionnelles ; dérivée d'un produit ; loi géométrique et matrices.

Ils illustrent des pièges usuels, sans prétendre à une étude statistique de leur fréquence ni diagnostiquer automatiquement pourquoi un élève s'est trompé. Tous les chapitres ne disposent pas encore d'une erreur type ; le filtre l'indique au lieu d'inventer une explication.

## 5. Brevet et bac

- Quatre parcours : brevet (série générale), première spécialité, première sans spécialité, terminale spécialité. Mini-séries originales de 10 questions, sans correction avant remise, avec chronomètre facultatif (20, 15, 15 et 25 minutes respectivement, durées d'entraînement choisies ici). Le chronomètre s'arrête à la remise et déclenche la remise lorsque le temps expire. Aucun score n'est un pronostic de note à l'examen.
- Les séries de première proposent uniquement des réponses numériques courtes, pas des QCM ; les modèles 1reES de taux annuel moyen et croissance nécessitant un arrondi de calcul sont exclus de ce mode sans calculatrice. Les thèmes restent une sélection de la banque, pas la totalité des automatismes de l'épreuve ni des sujets type bac. Les séries de 3e et première sont à travailler sans calculatrice. Les exercices rédigés doivent être travaillés séparément.
- Huit sujets déjà présents dans `sujets-bac/` (3 première spé, 2 première sans spé, 3 terminale spé), avec les 16 liens vers énoncés et corrigés vérifiés en local. Ils sont présentés comme sujets du cahier, non comme annales officielles 2028 ; leur format doit être revalidé avant usage (les textes d'examen évoluent). Le contenu de ces PDF n'a pas été modifié.
- Un **nouveau sujet blanc de brevet original**, `brevet-blanc.html`, 12 automatismes (6 points), 4 problèmes à plusieurs étapes (14 points), schéma et tableau, corrigé rédigé et barème indicatif. Énoncé et corrigé imprimables séparément. Temps indicatif 2 h, organisation inspirée du DNB 2026, clairement non officiel. La réciproque du théorème de Pythagore et celle de Thalès, la comparaison de tarifs avec des fonctions affines, les probabilités à deux tirages et un algorithme de remplissage sont travaillés. Les 28 sous-questions et le total de 20 points ont été recalculés indépendamment. Les versions complémentaires et expertes ne sont pas présentées comme des épreuves terminales séparées : elles restent disponibles dans les quatre premiers outils.
- Sources officielles consultées le 29/12/2026 :
  - [Ministère : évolution du DNB en 2026](https://www.education.gouv.fr/diplome-national-du-brevet-2026-le-point-sur-les-nouveautes-470615), [sujet officiel session 2026](https://www.education.gouv.fr/sites/default/files/document/diplome-national-du-brevet-2026-mathematiques-serie-generale-518132.pdf), [liste Éduscol des automatismes](https://eduscol.education.gouv.fr/sites/default/files/document/liste-indicative-dautomatismes-pour-le-dnbpdf-116340.pdf).
  - [BO du 17 septembre 2026, note MENE2622640N](https://www.education.gouv.fr/bo/2026/Special4/MENE2622640N) : épreuve anticipée de mathématiques en première, à partir de l'année 2026–2027 pour la session 2028, questions courtes puis exercices, sans calculatrice.
  - [BO du 17 septembre 2026, note MENE2622642N](https://www.education.gouv.fr/bo/2026/Hebdo4/MENE2622642N) : épreuve terminale de spécialité. La préparation proposée ne se substitue ni aux quatre exercices rédigés ni à l'évaluation de la maîtrise de la langue.
  - Programmes de classe 2027–2028 : référentiel déjà documenté dans [RELECTURE_OFFICIELLE_2027-2028.md](RELECTURE_OFFICIELLE_2027-2028.md). Pour la 3e, le programme 2020 reste applicable en 2027–2028. Revoir les futurs textes jusqu'aux sessions visées.

## 6. Tests effectués et limites

Tous les tests ont été exécutés sur une copie de travail des vingt et un fichiers d'exécution ou ressources de la base, dont les empreintes des blobs ont été comparées à la branche (et les versions exactes récupérées pour les fichiers différant localement). Le contenu des générateurs mathématiques existants n'a pas été modifié. Les tests du nouvel espace vérifient les compositions et la notation par l'oracle des réponses existant, non une résolution manuelle indépendante de chaque tirage. Les 942 000 contrôles précédents restent documentés à part.

| Contrôle | Résultat |
|---|---|
| `test-parcours.mjs` diagnostic | 300 séries de 20, couverture des chapitres ; 100 révisions ciblées ; 312 séries supplémentaires limitées au chapitre (156 diagnostics et 156 révisions ciblées) |
| Défis quotidiens | 5 532 séries / 27 660 questions, génération reproductible et avance de chapitre respectée sur les dix parcours |
| Composition de fiches A/B | 1 594 compositions / 35 140 questions, égalité du plan, absence de doublons exacts entre versions, réponse et format valides |
| Mini-séries d'examen | 480 séries / 4 800 questions, réponse courte numérique vérifiée en première |
| Mémorisation et dates | Bilan quotidien sans cumul, dates invalides et fin de mois, défaillance du stockage, réinitialisation et équivalence de formats |
| Erreurs types | 54 exemples, références niveau/savoir-faire et balises de calcul contrôlées |
| `test-parcours-ui.mjs` | 10 niveaux × 5 outils : parcours DOM simulés, navigation avant/après, validation, corrections, sujets A/B et grille, bouton impression, effacement, chronomètre et remise à expiration |
| `test-brevet-blanc.mjs` | 12 automatismes + 16 sous-questions recalculés, 4 × 3,5 + 6 = 20 ; comparaison aux réponses rédigées |
| Régression interfaces existantes | 626 ouvertures et liens directs (156 chapitres, 314 savoir-faire), 942 parcours d'entraînement, 14 sessions existantes et 420 corrigés simulés : OK |
| `test-parcours-mobile.mjs` | Script préparé, syntaxe vérifiée. Exécution bloquée avant la première page : `/usr/lib/chromium/chromium: not found` ; Playwright n'a pas de navigateur exécutable. Aucune mesure CSS réelle, capture mobile, aperçu PDF rendu ou vérification Safari/iPhone revendiquée. |

Rejouer les tests depuis la racine du dépôt :

```sh
node generateurs/test-parcours.mjs
node generateurs/test-parcours-ui.mjs .
node generateurs/test-brevet-blanc.mjs
# sur une machine avec Chromium et Playwright :
npm install --no-save playwright
npx playwright install chromium
node generateurs/test-parcours-mobile.mjs
```

Le dernier script ouvre un serveur local temporaire, contrôle cinq largeurs (320, 375, 414, 768, 1280 px), thème clair et sombre, expressions non coupées et débordements, et tente le rendu PDF en mémoire. Il ne nécessite pas de publier la branche. Il reste à effectuer sur une machine équipée, puis sur Safari/iOS, Chrome/Android et avec agrandissement du texte. Vérifier tout particulièrement l'impression A4 des formules les plus longues, le passage de page, les figures, la lisibilité et la séparation sujet/corrigé ; en cas de problème, ajuster la CSS avant publication.

## 7. Suite et intégration

Claude peut ouvrir `generateurs/parcours.html?niveau=5e&outil=revision` ou choisir `outil=daily`, `paper`, `errors`, `exam`. Le nouveau sujet blanc est `generateurs/brevet-blanc.html`. Les fichiers d'entrée de l'entraînement et du test ont été modifiés seulement pour ajouter le lien vers les nouveaux outils avec la classe active. La page d'accueil principale, les PDF, les vidéos, les pages SEO et la branche Claude de correction de ressources n'ont pas changé.

**Avant publication :** essai réel du nouveau parcours sur appareils, PDF A4, relecture indépendante par l'enseignante/Claude du nouveau sujet et des 54 erreurs types, choix des liens dans les menus du cahier, validation de la mémorisation locale facultative. Pas de mise en ligne automatique.
