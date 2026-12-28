# Contrôle indépendant des corrections Claude — ressources mathématiques 2027–2028

**28 décembre 2026 — contrôle du différentiel uniquement, avec limites d'affichage explicites.**

## 1. Périmètre et méthode

Dépôt `sanna-afk/mon-cahier-de-maths`.

- Référence `main` : `8cf94427a9ac72cde6b8d9d659bf857fa6a03ad7`.
- Version contrôlée `claude/project-thread-m2nxq9` : `6d25abf2c663c5668a16aee0e945a3e06d4b79ec` (un commit en avance, aucun en retard).
- **32 fichiers modifiés : 27 PDF et 5 HTML**, sans fichier ajouté/supprimé. Aucun générateur, aucune vidéo, ni CSS/JS externe n'ont été modifiés dans ce différentiel.
- Les 32 fichiers après correction ont été récupérés à la révision indiquée et leurs empreintes Git de blob comparées à celles du dépôt. Les versions avant proviennent de la copie de main à la révision ci-dessus. Comparaison textuelle et raster à 144 dpi des **66 pages** des 27 PDF : **34 pages modifiées** à la fois en texte et en pixels, 32 pages identiques. Même nombre de pages et mêmes dimensions dans chaque PDF. Inspection visuelle des 34 zones changées, avec examen des pages entières pour les risques identifiés (formule, graphe, schéma, code).
- Comparaison des données HTML/JavaScript (AE = auto-évaluation ; ESS = savoir-faire/exemples ; RAP = rappels ; HINT = indices ; GRP = groupes de ressources ; DATA = chapitres), des pages statiques et du modèle de génération SEO. Vérification syntaxique Node des scripts internes de la page principale. Recalcul des exemples touchés ; essai du programme Python du dé. Relecture des textes réglementaires et exemples Éduscol applicables à la rentrée 2027.
- Cette mission **n'est pas** une relecture intégrale des 1 108 PDF, de toutes les vidéos ou de tous les exercices du site ; elle porte sur le différentiel Claude, avec recherches de propagation des corrections.

**Verdict : travail sérieux, très majoritairement juste, mais pas de validation sans réserve.** Les résultats numériques des passages corrigés vérifiés sont justes ; quatre points encore à traiter sont documentés ci-dessous (dont une coupure de formule rédigée en toutes lettres). La correction de l'auto-évaluation papier n'est notamment pas propagée aux 156 pages de chapitre statiques. Les passages modifiés du chapitre de première sur l'échantillonnage améliorent l'évaluation, mais la règle générale des 95 % reste à nuancer.

## 2. Références officielles retenues

Textes consultés le 28/12/2026. Pour 2027–2028, attention aux calendriers d'application différents selon les classes, notamment en 3e. Les liens ci-dessous renvoient aux textes ministériels et aux ressources Éduscol, pas à un manuel commercial.

| Niveau | Référentiel applicable et repère utile |
|---|---|
| 6e | [BO du 17 avril 2025, MENE2504620A](https://www.education.gouv.fr/bo/2025/Hebdo16/MENE2504620A) et [annexe mathématiques C3](https://www.education.gouv.fr/sites/default/files/programme-de-math-matiques-pour-le-cycle-3-439827.pdf), [exemples Éduscol 6e](https://eduscol.education.gouv.fr/sites/default/files/document/exemplesmiseenoeuvre6e-mathpdf-111549.pdf) : nombres décimaux et calcul, division euclidienne, périmètre **du disque**, angles et bissectrice d'un angle saillant, symétrie axiale, probabilités. Le BO tolère l'abus de langage « périmètre d'un cercle » chez l'élève. Programme applicable en 6e depuis 2025–2026. |
| 5e et 4e | [BO du 5 mars 2026, MENE2602912A](https://www.education.gouv.fr/bo/2026/Hebdo10/MENE2602912A), [annexe mathématiques C4](https://www.education.gouv.fr/sites/default/files/document/Annexe%202%20%E2%80%93%20Programme%20de%20math%C3%A9matiques%20pour%20le%20cycle%204-480716.pdf), [exemples Éduscol](https://eduscol.education.gouv.fr/sites/default/files/document/exemple-mise-en-oeuvre-c4-mathematiques0pdf-126080.pdf). 5e : 2026–2027 ; 4e : 2027–2028. 5e, nombres relatifs, notation des puissances au cas du carré et du cube ; 4e, exposants positifs généraux, triangle rectangle et cercle circonscrit. |
| 3e | [BO du 30 juillet 2020, MENE2018714A](https://www.education.gouv.fr/bo/20/Hebdo31/MENE2018714A.htm), [programme C4 2020](https://eduscol.education.gouv.fr/media/67722/download), [attendus Éduscol 3e](https://eduscol.education.gouv.fr/sites/default/files/document/18-maths-3e-attendus-eduscol1114748pdf-74688.pdf) : triangles égaux et semblables. Le nouveau C4 2026 n'entre en vigueur en 3e qu'en 2028–2029. |
| 2de GT | [Annexe du BO du 2 avril 2026](https://www.education.gouv.fr/sites/default/files/document/Annexe%20%E2%80%93%20Programme%20d%26%23039%3Benseignement%20de%20math%C3%A9matiques%20de%20la%20classe%20de%20seconde%20g%C3%A9n%C3%A9rale%20et%20technologique-515402.pdf) : multiples, diviseurs. Applicable dès 2026–2027. |
| 1re spécialité | [Annexe du BO du 2 avril 2026](https://www.education.gouv.fr/sites/default/files/document/Annexe%20%E2%80%93%20Programme%20d%26%23039%3Benseignement%20de%20sp%C3%A9cialit%C3%A9%20de%20math%C3%A9matiques%20de%20la%20classe%20de%20premi%C3%A8re%20de%20la%20voie%20g%C3%A9n%C3%A9rale-515408.pdf) : expérimentations, simulation Python, moyenne d'un échantillon, calcul de la proportion observée vérifiant l'inégalité à deux écarts types de la moyenne d'échantillon. Applicable dès 2026–2027. |
| 1re sans spécialité (1reES) | [Annexe du BO du 2 avril 2026](https://www.education.gouv.fr/sites/default/files/document/Annexe%20%E2%80%93%20Programme%20de%20math%C3%A9matiques%20int%C3%A9gr%C3%A9%20%C3%A0%20l%26%23039%3Benseignement%20scientifique%20en%20classe%20de%20premi%C3%A8re%20de%20la%20voie%20g%C3%A9n%C3%A9rale-515405.pdf) : suites géométriques à termes strictement positifs. Applicable dès 2026–2027. |

[Page Éduscol des programmes du lycée](https://eduscol.education.gouv.fr/5817/programmes-et-ressources-en-mathematiques-voie-gt). Aucun chapitre de terminale modifié dans ce commit. Sous réserve de nouveaux textes publiés après la date du contrôle.

## 3. Erreurs certaines et corrections inachevées

### C1 — E14 : correction du libellé incomplètement propagée (site, priorité haute)

- Dans `index.html`, GRP « Faire le point », « La même, en PDF, pour la faire sur papier. » est remplacé par « Une version imprimable, pour faire le point sur papier. » : **validé**.
- Or les **156 pages statiques de chapitre sur 156** conservent le libellé ancien (vérification de toutes les pages en prenant la version Claude lorsqu'elle est modifiée, main sinon). Exemple concret : `6e/ch01/index.html`, 7 questions dans le PDF et 8 en ligne, dont celle concernant Tom, 3,15 et 3,7. Le précédent relevé avait documenté 50 chapitres avec des nombres d'items différents (106 questions supplémentaires en ligne). Il n'est donc pas possible de présenter systématiquement les deux versions comme identiques.
- Cause confirmée : `tools/generate-seo.mjs`, ligne 108 à la révision contrôlée, contient toujours la formulation ancienne. Même les trois pages statiques ch08, ch09, 1re ch16 modifiées dans le commit la conservent.
- **À faire** dans les sources : corriger aussi ce modèle, régénérer les 156 pages, rechercher l'ancien texte, contrôler que le retour sur la page interactive reste fonctionnel. Pas de modification réalisée ici.

### C2 — E13 : les « environ 95 % » restent présentés comme une règle générale (1re spécialité)

`1re/ch16/cours.pdf`, p. 1 encadré « Constat » (inchangé), p. 2 « Je retiens » n° 3 (modifié) ; site `index.html`, RAP `1re-16` n° 7. Le rappel affirme désormais que pour environ 95 % des échantillons, |m − μ| ≤ 2σ/√n **quand n est assez grand**. C'est mieux, mais l'énoncé sans autre hypothèse n'est pas universel : si X est constante, σ = 0 et m = μ toujours, donc **100 %** des échantillons satisfont l'inégalité, quelle que soit n. Même pour une loi non constante, les proportions observées fluctuent.

Le BO 2026 de première spécialité demande de simuler N échantillons et de **calculer la proportion des cas** satisfaisant l'inégalité ; il ne demande pas d'apprendre 95 % comme loi universelle. À ce niveau, inutile de formaliser le théorème central limite. Proposition de rédaction : « Dans les simulations étudiées, on observe souvent une proportion voisine de 95 % lorsque la taille des échantillons est assez grande. Cette proportion varie selon la simulation et la loi étudiée. » Ou préciser les conditions d'une approximation asymptotique si elle est présentée comme propriété.

Points **validés** dans la même correction :
- AE papier p. 1–2 et AE web n° 7 : 1 908 ÷ 2 000 = 0,954, soit 95,4 %. On fait effectivement calculer la proportion observée et comparer au constat.
- Exemple ESS web n° 7 et page statique : 382 ÷ 400 = 0,955, soit 95,5 %. Bonne question de calcul.
- Fiche 2, ex. 4c et corrigé p. 5 : pour une pièce équilibrée, l'intervalle de 40 à 60 piles inclus sur 100 lancers a une probabilité exacte d'environ 96,48 % (recalcul binomial indépendant, non exigible en première). L'estimation « environ 950 sur 1 000 », avec le constat du cours, est acceptable comme estimation grossière de cet ordre ; elle n'est pas le résultat d'une simulation réellement réalisée par l'élève ni un nombre garanti. Ne pas exiger exactement 950 si l'élève simule. Les effectifs 1 908 et 382 sont des données de l'énoncé : leur provenance expérimentale n'a pas été vérifiée.

### C3 — E04 : domaine de la division euclidienne encore incomplet (6e)

`6e/ch09/cours.pdf`, p. 1 : « Effectuer la division euclidienne de a par b (b ≠ 0), c'est trouver deux nombres entiers q et r tels que : a = b × q + r avec 0 ≤ r < b ». La double inégalité est corrigée et juste, ainsi que l'avertissement quand le reste est supérieur ou égal au diviseur. La définition devrait toutefois préciser **a et b entiers naturels, b strictement positif**, q et r entiers naturels. Avec la seule hypothèse écrite « b ≠ 0 », un b négatif ne peut satisfaire 0 ≤ r < b ; avec un a décimal quelconque, l'égalité en entiers peut être impossible. Le contexte de la 6e est celui des entiers naturels, donc il s'agit d'une hypothèse omise, non d'une erreur dans les exemples.

Rédaction adaptée à la 6e : « Pour diviser un entier naturel a par un entier naturel b non nul, on cherche le quotient entier q et le reste entier r tels que a = b × q + r et 0 ≤ r < b. » Ne pas imposer le formalisme du théorème d'existence et d'unicité. Aligner le rappel p. 2 et RAP `6e-09` si nécessaire ; le libellé AE papier et web, et l'exemple statique, comportent désormais la bonne condition. Les exemples (47 = 6 × 7 + 5), (75 = 8 × 9 + 3) sont justes.

### C4 — Régression légère de mise en page : formule rédigée coupée sur deux lignes

`6e/ch08/activite-corrige.pdf`, p. 1, question 5. Après la modification « cercle » → « disque », la phrase se termine par « ... périmètre du » sur une ligne, puis « disque = 2 × π × rayon. » sur la suivante. L'égalité complète rédigée ne tient donc plus sur une ligne, même si sa partie numérique/symbolique 2 × π × rayon reste intacte. Rendu visuel vérifié, pas de rognage.

Proposition : une phrase introductive (« Le diamètre est le double du rayon, donc : »), puis une ligne autonome et non coupée :

**Périmètre du disque = 2 × π × rayon.**

Même vigilance que pour la première formule, qui reste correctement sur une seule ligne. Aucun autre calcul numérique coupé involontairement n'a été repéré dans les 34 zones effectivement modifiées des PDF. Les sauts voulus entre étapes et les fractions empilées ne sont pas des coupures de calcul.

## 4. Points validés et doutes de rédaction (relecture par anomalie du rapport précédent)

| Réf. | Point contrôlé | Avis |
|---|---|---|
| E01 | 6e ch06 — multiplication/division par 10, 100, 1 000 ; cours, corrigés, RAP | **Validé** dans le domaine des décimaux non négatifs étudiés en 6e : zéro reste zéro, un nombre strictement positif grandit lors de la multiplication et diminue lors de la division. Le RAP a aussi ajouté l'exception pour la multiplication par 0,1 ; 0,01 ; 0,001. Les changements de rang sont adaptés. |
| E02 | 6e ch07 — angles, bissectrice ; cours p. 1–3 et RAP | **Validé** pour les bornes : 0° < mesure < 90° et 90° < mesure < 180° ; angle droit 90°, plat 180°. La bissectrice est bien limitée à l'angle saillant, issue du sommet et partageant en deux angles égaux. **Doute de convention** : les exemples Éduscol 6e adoptent la « droite » (axe de symétrie), alors que le cours parle de « demi-droite » et désigne d sur la figure. Les deux usages existent ; pour une cohérence stricte avec Éduscol, définir la droite et éventuellement sa demi-droite dans le secteur angulaire. Le rappel « Je vérifie toujours : aigu ou obtus ? » gagnerait à mentionner droit/plat, et nul/plein si voulus dans le cours ; la méthode p. 1 est un raccourci, pas un contre-exemple aux nouvelles bornes. |
| E03 | 6e ch08 — périmètre du disque ; six PDF, page de niveau, page de chapitre, DATA, AE, ESS, RAP, HINT | **Validé** pour le vocabulaire : périmètre du disque, longueur du cercle, coefficient π. Le BO tolère l'ancien abus uniquement pour l'élève ; la vidéo qui l'emploie n'a pas été modifiée. P = πd = 2πr. Avec π ≈ 3,14, les réponses modifiées sont bonnes (20 cm de diamètre → environ 62,8 cm ; rayon 4 m → environ 25,12 m ; diamètre 5 cm → environ 15,7 cm ; rayon 10 cm → environ 62,8 cm ; fiche 2 : 62,8 cm de périmètre → rayon environ 10 cm, via le diamètre environ 20 cm). C4 pour la mise en page de l'activité corrigée. |
| E04 | 6e ch09 — division euclidienne | **Partiellement validé** : reste non négatif et strictement inférieur à b, y compris si reste = 0 ; cas où le reste est égal au diviseur traité. Hypothèses encore à préciser (C3). Aucune nécessité d'un théorème formel pour la 6e. |
| E05 | 6e ch18 — fréquence/probabilité ; cours p. 2 | **Amélioré, avec réserve**. Le nouvel « en général » aux deux endroits écarte la garantie sur un nombre fixé de lancers. L'encadré Propriété inchangé est une formulation scolaire habituelle ; pour être irréprochable, préciser que l'expérience est répétée dans les mêmes conditions, indépendamment, et que la fréquence peut fluctuer autour de la probabilité. Le graphique visualisé comporte bien une fluctuation (non monotone) et une mention « graduation non régulière » ; plus rigoureux graphiquement : abscisses à l'échelle, ou les nommer « étapes de la simulation ». Il n'y a pas de nouvelle erreur de résultat. |
| E06 | 5e ch02 — signes et zéro ; activité corrigée, corrigés, cours, RAP, HINT | **Validé** : les règles strictes excluent la contradiction 0 < 0 ; 0 est entre les strictement négatifs et strictement positifs. Les comparaisons entre deux positifs ou deux négatifs par distances à zéro restent justes y compris lorsqu'un des deux est nul. L'exemple −7 < 2 est cohérent. |
| E07 | 5e ch11 — puissances ; cours, fiche 2, corrigés | **Validé** et conforme au nouveau C4 : carré/cube, pas d'exigence générale pour n > 3. 6 × 6 × 6 = 6³ = 216, 12 × 12 = 12² = 144, 1 000 = 10³. Les AE, ESS, RAP et HINT de 5e-11, non modifiés car déjà limités aux carrés et cubes dans les exercices, ont également été vérifiés. |
| E08 | 4e ch15 — médiane ; cours p. 1 et RAP | **Validé** : la note identifie le segment [OA] plutôt que la droite (OA) ; le RAP explicite ce segment. OA = OB = OC = BC/2 pour un triangle ABC rectangle en A et O milieu de [BC], propriété et réciproque conformes au chapitre et au programme. La formulation « la médiane mesure » devient acceptable avec la convention donnée. Préférence de rédaction : « le segment joignant le sommet au milieu du côté opposé a pour longueur… » ; p. 2, préférer « issue du sommet de l'angle droit » plutôt que « issue de l'angle droit ». Pas une erreur de calcul. |
| E09 | 3e ch03 — triangles égaux et semblables ; cours p. 4 | **Validé sur le fond** : trois côtés homologues de mêmes longueurs, ou deux côtés et angle compris, ou deux angles et côté compris. Deux angles de mêmes mesures deux à deux suffisent pour la similitude (pas nécessairement pour l'égalité). Pour éviter toute ambiguïté, ajouter « deux à deux » aux longueurs/mesures des deuxième et troisième cas ; employer « de même longueur », « de même mesure » plutôt que « égaux » si l'on veut souligner la grandeur comparée. Le cours complet p. 1 était déjà correct. « Homologues » est conventionnel pour les triangles semblables ; ne pas le bannir. |
| E10 | 2de ch01 — zéro multiple ; cours p. 1 | **Validé** : 0 = 0 × b pour tout b entier non nul. Cela respecte la convention choisie dans le cours ; la phrase n'impose pas de conclure à propos de b = 0 dans une autre convention de définition des multiples. |
| E11 | 1reES ch06 — suite géométrique constante ; cours p. 1 | **Validé** dans le cadre annoncé (u₀ > 0, q > 0) : q = 1 donne une suite constante dont les points sont alignés horizontalement ; pour q ≠ 1 les points ne sont pas alignés. Les graphes q = 1,5 et q = 0,6 restent cohérents. Ajouter le cas constant au résumé p. 2 serait utile, non indispensable. |
| E12 | 1re ch16 — Python dé ; cours p. 1 | **Validé sous réserve d'exécuter la ligne nouvellement ajoutée** : l'exemple demande de redéfinir X via `def X(): return randint(1, 6)`. La syntaxe Python est correcte, l'import du premier exemple existe, moyenne(n) appelle la nouvelle fonction globale X. Reconstitution et exécution en Python des blocs successifs avec cette ligne et graine 20271228 : 0,960 pour 1 000 échantillons de taille 100 (résultat variable, pas attendu exactement 0,951) ; μ = 3,5, σ = √(35/12) ≈ 1,7078, 2σ/√100 ≈ 0,3416. Insérer cette redéfinition dans le véritable bloc de code (et non seulement le texte de l'exemple) rendrait le copier-coller fiable pour l'élève. |
| E13 | 1re ch16 — proportion expérimentale ; cours, fiche, corrigés, évaluations papier/web | **Partiellement validé** : exercices plus conformes et calculs corrects ; le constat généralisé reste à corriger (C2). |
| E14 | Promesse de la même auto-évaluation papier et en ligne | **Partiellement validé** : page principale correcte, propagation statique incomplète (C1). |
| Complément | 6e ch11, cours p. 2 — axes de symétrie | **Validé** : « ce parallélogramme : 0 axe » se rapporte au parallélogramme oblique non losange dessiné, contrôlé visuellement. Rectangle non carré dessiné : 2 axes ; triangle isocèle non équilatéral dessiné : 1 axe ; carré : 4 axes. « Rectangle dessiné » serait encore plus homogène, puisqu'un carré est aussi un rectangle. |

## 5. Traçabilité : toutes les pages PDF modifiées

La table recense les 27 fichiers et les 34 pages dont les pixels et le texte diffèrent de main. (Pages physiques des PDF, pas numéro de chapitre.) Les 32 autres pages des mêmes fichiers ont un rendu et texte identiques. Les changements secondaires de métadonnées des PDF ne sont pas des changements d'exercice.

| Fichier | Pages contrôlées et modifiées | Sujet |
|---|---|---|
| `1re/ch16/autoeval.pdf` | 1, 2 | E13 question 7 et corrigé |
| `1re/ch16/corriges.pdf` | 5 | E13 fiche 2 ex. 4c |
| `1re/ch16/cours.pdf` | 1, 2 | E12 code du dé, E13 rappel |
| `1re/ch16/fiche2.pdf` | 1 | E13 ex. 4c |
| `1reES/ch06/cours.pdf` | 1 | E11 cas q = 1 |
| `2de/ch01/cours.pdf` | 1 | E10 multiple |
| `3e/ch03/cours.pdf` | 4 | E09 rappel |
| `4e/ch15/cours.pdf` | 1 | E08 note de convention |
| `5e/ch02/activite-corrige.pdf` | 1 | E06 à retenir |
| `5e/ch02/corriges.pdf` | 4 | E06 comparaison |
| `5e/ch02/cours.pdf` | 1, 2 | E06 règle, exemple, résumé |
| `5e/ch11/corriges.pdf` | 2 | E07 puissances, ex. 1 |
| `5e/ch11/cours.pdf` | 1 | E07 notation |
| `5e/ch11/fiche2.pdf` | 1 | E07 ex. 1 |
| `6e/ch06/corriges.pdf` | 1 | E01 multiplication |
| `6e/ch06/cours.pdf` | 1 | E01 zéro |
| `6e/ch07/cours.pdf` | 1, 2, 3 | E02 angles, bissectrice, résumé |
| `6e/ch08/activite-corrige.pdf` | 1 | E03 définition/formule, C4 |
| `6e/ch08/activite.pdf` | 1 | E03 question 5 |
| `6e/ch08/autoeval.pdf` | 1 | E03 questions 3–4 |
| `6e/ch08/corriges.pdf` | 3 | E03 ex. 1–3 |
| `6e/ch08/cours.pdf` | 1, 2 | E03 titres, propriétés, résumé, applications 3–4 |
| `6e/ch08/fiche2.pdf` | 1 | E03 titre et ex. 3 |
| `6e/ch09/autoeval.pdf` | 1 | E04 deuxième savoir-faire |
| `6e/ch09/cours.pdf` | 1, 2 | E04 définition, avertissement, résumé |
| `6e/ch11/cours.pdf` | 2 | Axes de symétrie, exemple 4 |
| `6e/ch18/cours.pdf` | 2 | E05 graphique, exemple 4, résumé |

## 6. Traçabilité : toutes les modifications du site et affichage

| Fichier | Passages relus |
|---|---|
| `index.html` | DATA 6e chapitre 8 ; AE 6e-08 n° 3 (savoir-faire et question), 4 (question), 6e-09 n° 2 (savoir-faire), 1re-16 n° 7 (savoir-faire, question, correction) ; ESS 6e-08 n° 3 et 4 (questions), 1re-16 n° 7 (question et correction) ; RAP 6e-06 n° 1–2, 6e-07 n° 2 et 5, 6e-08 n° 3, 6e-09 n° 2, 5e-02 n° 6, 4e-15 n° 2, 1re-16 n° 7 ; HINT 5e-02 n° 1 indice 1, 6e-08 n° 3 indice 1 et n° 5 indices 1 et 2 ; GRP libellé imprimable. |
| `6e/ch08/index.html` | Description, OpenGraph et données structurées du chapitre, sous-titre, ESS n° 3 et 4 ; libellé papier ancien subsistant. |
| `6e/ch09/index.html` | ESS n° 2, condition du reste ; libellé papier ancien subsistant. |
| `6e/index.html` | Sous-titre chapitre 8. |
| `1re/ch16/index.html` | ESS n° 7, calcul de proportion ; libellé papier ancien subsistant. |

**Contrôle PDF :** rendu à l'image, pas de rognage détecté dans les zones révisées ; une coupure de formule rédigée signalée C4. Dans la correction de 1re ch16 AE p. 2, l'extraction de texte mélange la fin de 0,954 avec le numéro 4 de la colonne voisine ; le rendu confirme 0,954 correctement affiché, donc ce n'est pas une faute. Les fractions restent empilées ; en 6e ch09 l'égalité et la condition sont sur deux lignes distinctes voulues.

**Contrôle du site :** vérification du code et des protections typographiques, non un test réel sur téléphone. La CSS principale et la CSS SEO comportent déjà la classe `.eq` avec `white-space:nowrap`, adaptation de taille via `cqi`, et la logique `colleTout` / `colleBloc` pour protéger les expressions. Les modifications de première conservent les espaces insécables autour des opérateurs et des milliers, la fraction en bloc et l'enveloppe insécable dans les nouveaux énoncés ; les conditions de 6e ch09 restent dans le champ couvert par le traitement des formules. Les scripts internes de la page principale passent `node --check`. Pas d'erreur évidente introduite dans ces balises. Cela **ne prouve pas** l'absence de débordement ou de retour à la ligne sur Safari/iOS ou Chrome/Android.

L'essai de rendu local par Chromium n'a pas abouti (navigateur local utilisable absent) ; la copie HTTP locale n'était pas joignable depuis le navigateur distant (connexion refusée). Aucun essai visuel du HTML sur écran de 320/375/390 px ni sur téléphone réel n'est donc revendiqué. À faire sur une prévisualisation privée de la branche, avant intégration : déclencher les exemples, indices, rappels et corrections nouvelles sur mobile, tester le zoom texte et les écrans étroits ; vérifier qu'une égalité ne se coupe pas et ne déborde pas ; regarder notamment les fractions de première, la division euclidienne et les calculs avec π. Ne pas publier la branche juste pour réaliser le test.

## 7. Suite recommandée

1. C1 : synchroniser le libellé des 156 pages statiques, en corrigeant d'abord le modèle SEO.
2. C2 : reformuler le constat 95 % dans les deux pages du cours et le rappel web.
3. C3 : expliciter le domaine de division euclidienne sans alourdir la définition au-delà de la 6e.
4. C4 : dégager une ligne autonome pour la formule du disque.
5. Harmoniser, si l'auteure le souhaite, bissectrice droite/demi-droite, vocabulaire des triangles et présentation du code Python, sans réécrire gratuitement les exercices validés.
6. Revoir séparément les vidéos déjà signalées (3e ch03, 5e ch02, 6e ch08) et effectuer le véritable essai mobile ; elles ne sont pas incluses dans ce différentiel. Ne pas confondre ce contrôle avec une validation intégrale des autres ressources ni des générateurs.

**Aucune correction n'a été appliquée par cet audit.** Seul le présent rapport est destiné à la branche `chatgpt-generateurs`. Ni `main`, ni `claude/project-thread-m2nxq9`, ni leurs PDF, ni leurs HTML n'ont été modifiés, et aucune fusion/publication n'a été entreprise.
