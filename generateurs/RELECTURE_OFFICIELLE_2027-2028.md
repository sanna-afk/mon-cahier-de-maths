# Audit des générateurs — programmes officiels 2027–2028 et qualité rédactionnelle

28 décembre 2026. Dépôt `sanna-afk/mon-cahier-de-maths`, branche `chatgpt-generateurs`, base vérifiée `3772bd8fc98eb32f846fb0a222d3cd66911b5a0d`. Périmètre : 314 savoir-faire, 156 chapitres, 10 parcours, dans `generateurs/` exclusivement. Le site principal et `main` ne sont pas modifiés, aucune fusion. Cette passe relit les générateurs (catalogues, modèles, énoncés, indices, corrigés, conventions, principes d'évaluation et figures existantes), **pas tous les PDF de cours, fiches et évaluations de l'ensemble du dépôt**. Elle ne constitue pas une attestation officielle ni une couverture exhaustive des programmes.

## Référentiel documentaire

Textes consultés le 28/12/2026, retenus selon leur calendrier d'application, et non selon la seule date de publication.

| Code | Niveau | Source réglementaire et document de travail |
|---|---|---|
| C3 | 6e | [BO n° 16 du 17 avril 2025, MENE2504620A](https://www.education.gouv.fr/bo/2025/Hebdo16/MENE2504620A), [annexe mathématiques](https://www.education.gouv.fr/sites/default/files/programme-de-math-matiques-pour-le-cycle-3-439827.pdf), [exemples de mise en œuvre en 6e, Éduscol](https://eduscol.education.gouv.fr/sites/default/files/document/exemplesmiseenoeuvre6e-mathpdf-111549.pdf) et [ressources d'accompagnement](https://eduscol.education.gouv.fr/5712/ressources-d-accompagnement-du-programme-de-mathematiques-au-cycle-3). Applicable à la 6e dès 2025–2026. |
| C4 | 5e, 4e | [BO n° 10 du 5 mars 2026, MENE2602912A](https://www.education.gouv.fr/bo/2026/Hebdo10/MENE2602912A), [annexe 2](https://www.education.gouv.fr/sites/default/files/document/Annexe%202%20%E2%80%93%20Programme%20de%20math%C3%A9matiques%20pour%20le%20cycle%204-480716.pdf), [exemples de mise en œuvre du cycle 4, Éduscol](https://eduscol.education.gouv.fr/sites/default/files/document/exemple-mise-en-oeuvre-c4-mathematiques0pdf-126080.pdf). 5e dès 2026–2027, 4e dès 2027–2028. |
| C4A | 3e | [BO n°31 du 30 juillet 2020, MENE2018714A](https://www.education.gouv.fr/bo/20/Hebdo31/MENE2018714A.htm), [programme du cycle 4, version 2020](https://eduscol.education.gouv.fr/media/67722/download), [attendus de fin de 3e, Éduscol](https://eduscol.education.gouv.fr/sites/default/files/document/18-maths-3e-attendus-eduscol1114748pdf-74688.pdf). Ne pas anticiper le programme 2026 en 3e : entrée en vigueur seulement en 2028–2029. |
| S | 2de GT | [BO du 2 avril 2026, annexe seconde GT](https://www.education.gouv.fr/sites/default/files/document/Annexe%20%E2%80%93%20Programme%20d%26%23039%3Benseignement%20de%20math%C3%A9matiques%20de%20la%20classe%20de%20seconde%20g%C3%A9n%C3%A9rale%20et%20technologique-515402.pdf). Applicable dès 2026–2027. |
| P | 1re spécialité | [BO du 2 avril 2026, annexe spécialité première](https://www.education.gouv.fr/sites/default/files/document/Annexe%20%E2%80%93%20Programme%20d%26%23039%3Benseignement%20de%20sp%C3%A9cialit%C3%A9%20de%20math%C3%A9matiques%20de%20la%20classe%20de%20premi%C3%A8re%20de%20la%20voie%20g%C3%A9n%C3%A9rale-515408.pdf). Applicable dès 2026–2027. |
| PS | 1re sans spécialité | [BO du 2 avril 2026, annexe maths intégrées à l'enseignement scientifique](https://www.education.gouv.fr/sites/default/files/document/Annexe%20%E2%80%93%20Programme%20de%20math%C3%A9matiques%20int%C3%A9gr%C3%A9%20%C3%A0%20l%26%23039%3Benseignement%20scientifique%20en%20classe%20de%20premi%C3%A8re%20g%C3%A9n%C3%A9rale-515405.pdf). Applicable dès 2026–2027. |
| T | Terminale spécialité | [BO n°14 du 2 avril 2026, MENE2602919A](https://www.education.gouv.fr/bo/2026/Hebdo14/MENE2602919A), [annexe](https://www.education.gouv.fr/sites/default/files/document/Annexe%20%E2%80%93%20Programme%20de%20l%26%23039%3Benseignement%20de%20sp%C3%A9cialit%C3%A9%20de%20math%C3%A9matiques%20de%20la%20classe%20terminale%20de%20la%20voie%20g%C3%A9n%C3%A9rale-515414.pdf). Applicable dès 2027–2028. |
| TC | Terminale complémentaires | [BO du 2 avril 2026, annexe complémentaires](https://www.education.gouv.fr/sites/default/files/document/Annexe%20%E2%80%93%20Programme%20de%20l%26%23039%3Benseignement%20optionnel%20de%20math%C3%A9matiques%20compl%C3%A9mentaires%20de%20la%20classe%20terminale%20de%20la%20voie%20g%C3%A9n%C3%A9rale-515417.pdf). Applicable dès 2027–2028. |
| TE | Terminale expertes | [BO spécial n°8 du 25 juillet 2019, programme maths expertes](https://eduscol.education.gouv.fr/sites/default/files/document/spe264annexe1158825pdf-84165.pdf). Pas de nouveau texte portant sur cette option dans les programmes 2026 consultés. |

[Page Éduscol des programmes du lycée](https://eduscol.education.gouv.fr/5817/programmes-et-ressources-en-mathematiques-voie-gt) pour retrouver toutes les annexes. [Ressources Éduscol 4e–3e–2de d'après les évaluations nationales/internationales](https://eduscol.education.gouv.fr/6858/accompagner-les-eleves-en-mathematiques-4e-3e-et-2de) : repères complémentaires pour les formes d'exercices, sans reproduire leurs items.

## Constats et corrections apportées

- **6e** — Chiffre, valeur et nombre de dixièmes/centièmes/millièmes restent distincts (audit ciblé précédent). Rédaction des comparaisons et arrondis, conversion des unités de numération dans les additions/soustractions, définition du diamètre et de la bissectrice d'un angle saillant, périmètre et aire, part d'une quantité, problèmes somme/différence. Les probabilités restent introduites par des résultats de même probabilité et une comparaison entre fréquence observée et probabilité théorique, sans exiger une maîtrise autonome du vocabulaire formel. Le BO demande bien les angles plein/nul, somme des mesures des angles, construction des triangles et initiation aux échelles. L'arrondi à l'entier est acquis du primaire ; dixième/centième sont des réinvestissements de numération (l'exemple Éduscol sur π utilise notamment l'arrondi au centième).
- **5e** — Définition du multiple/divisibilité non nulle ; formulation des déplacements dans un repère orthogonal ; symétrie centrale avec le cas particulier A = O, sans présupposer une formule du milieu du lycée. Angles égaux en mesure ; médiane définie comme une droite. Comparaison de fractions conclue dans le registre initial. Une fréquence et son écriture en pourcentage désignent le même nombre : suppression de la juxtaposition trompeuse d'une multiplication par 100 et du symbole %. Résolution d'équation : même opération appliquée aux deux membres, conclusion, vérification. La nouvelle 5e autorise division par un décimal, additions/soustractions de fractions de dénominateurs quelconques, carré/cube, calcul littéral et deux types élémentaires d'équations. Aucune multiplication de nombres relatifs n'est introduite dans les exercices 5e.
- **4e** — Le BO 2026 réintroduit explicitement les théorèmes des milieux et la caractérisation du triangle rectangle par son cercle circonscrit : ces générateurs sont à conserver. Hypothèses réécrites avant conclusion, majuscules et noms des propriétés rectifiés. En puissances de même exposant pair, deux bases opposées sont possibles si l'on demande simplement une puissance égale : la consigne indique que la base attendue est le produit des bases selon la propriété étudiée. Pour une médiane à effectif pair, préciser la convention de la moyenne des deux valeurs centrales afin de ne pas présenter une médiane comme mathématiquement unique sans convention. Grandeur quotient : l'exemple de masse volumique fournit la relation. Les deux tirages sont traités par dénombrement d'issues équiprobables (sans supposer la notion formelle d'indépendance) avec remise et équiprobabilité explicites. Les problèmes d'équations donnent le sens de x, les opérations et la conclusion. Les savoir-faire de fonctions restent des programmes de calcul, nécessaires à la 4e 2027–2028.
- **3e** — Le programme antérieur (attendus 2020) autorise équations du premier degré, produits nuls et cas simples x² = a, triangles semblables et égaux, Thalès, trigonométrie, rotations et homothéties. Vocabulaire de partage identique, écriture scientifique (bornes strictes/incluses), valeur d'un angle, calcul à la calculatrice en degrés, condition d'alignement dans Thalès. Les deux tirages sont corrigés par dénombrement comme dans l'exemple Éduscol de 3e. Ne pas imposer la notation de la fonction arctangente, la touche inverse suffit. Pluriels et conclusions révisés.
- **Seconde** — Fraction irréductible : la simplification successive par facteurs premiers communs est suffisante et ne suppose plus l'enseignement d'un algorithme de PGCD. Quartiles en réactivation et écart type dans le programme nouveau. Une fonction n'est pas une courbe : c'est sa courbe représentative qui passe par les points. Pour déterminer une unique abscisse du minimum, les variations sont strictes. Un quotient à dénominateur nul est non défini et ne possède pas de signe ; la consigne le prévoit. Ensemble de référence en probabilités et équiprobabilité explicites. La probabilité conditionnelle figure bien en 2de dans l'annexe 2026. 
- **1re spécialité** — La formule d'Al-Kashi et les cercles en repère orthonormé figurent dans l'annexe. Le repère orthonormé est désormais rappelé pour le vecteur normal. Les angles trigonométriques se réduisent par des tours complets, sans employer la congruence arithmétique qui relève de maths expertes. Suites, racines du second degré, événements contraires, variables aléatoires et propriétés de l'exponentielle : rédaction révisée.
- **1re enseignement scientifique sans spécialité maths** — Ajustement dit de Mayer : la méthode est fournie et seuls les coefficients d'une droite passant par les deux points moyens sont demandés ; aucune connaissance théorique de la méthode n'est exigée par l'annexe. Taux moyen et puissance d'exposant 1/k sont explicitement prévus ; répétitions identiques et indépendantes de Bernoulli limitées à quatre. Produit nul en forme factorisée, pas de discriminant. 
- **Terminale spécialité** — Vocabulaire de k-listes d'éléments distincts plutôt que « arrangements » ; repère et notations vectorielles en espace, preuve de coplanarité via combinaison linéaire et conclusion, continuité/stricte croissance pour la dichotomie, division par n pour n > 0, période fondamentale du sinus, primitive avec condition initiale, équations différentielles et inégalité de Bienaymé-Tchebychev. Distinction d'un majorant obtenu par inégalité et d'une probabilité exacte.
- **Terminale complémentaires** — Le programme 2026 contient les lois à densité et les lois géométrique/exponentielle, Euler, intégrales, ajustements par moindres carrés. Pour la loi uniforme discrète, exemple élémentaire d'équiprobabilité et d'espérance. Le calcul demande une droite de régression de y en x, la formule est donnée. Une dérivée seconde évaluée en un seul point ne permet pas de conclure à la convexité sur tout un intervalle. 
- **Terminale expertes** — Terminologie des chemins dans un graphe (répétitions autorisées), distribution invariante avec probabilités de transition, produit de matrices sans assimiler ligne/colonne à deux vecteurs sous la même convention, inverse d'un complexe, racines conjuguées (les deux sont exhibées avant d'identifier celle demandée), reste de division euclidienne, périodicité de la suite des puissances de i. Équations de Bézout : une contrainte sur u rend le couple unique. Argument de complexe dans un intervalle spécifié.

## Règles à respecter pour les futurs générateurs

1. Consigne à l'impératif, une question bien délimitée, toutes les données nécessaires (repère, orientation, signe, unités, domaine, hypothèses d'un théorème). Un nombre de réponses attendu annoncé, ou une convention explicitée lorsqu'elle est nécessaire.
2. Vocabulaire de niveau : mesure d'un angle, longueur d'un segment, aire d'une surface, fréquence observée distincte de probabilité, image/antécédent seulement au niveau approprié. En géométrie, distinguer segment [AB], droite (AB), longueur AB et vecteur AB fléché ; sommets et côtés homologues pour triangles semblables, angles correspondants pour deux droites et une sécante.
3. Corrigé : propriété et hypothèses, substitution, calcul, conclusion ; opérations sur les deux membres des équations, signes et parenthèses, égalité exacte ou approximation avec précision. Ne pas confondre chiffre et valeur, fréquence décimale et pourcentage, graphique d'une fonction et fonction. Justifications rédigées, même pour les réponses fermées.
4. Si plusieurs réponses sont correctes, les accepter ou poser une question qui détermine une réponse unique (convention de médiane, ordre de solutions, choix de signe, forme imposée). Un indice doit guider, pas donner directement la valeur. Les expressions sont marquées pour le rendu insécable ; ne pas supposer que le test DOM valide le rendu réel.
5. Les six compétences du programme sont affichées, mais une saisie de résultat ne prouve pas une démarche ni une maîtrise du socle. Le bilan reste indicatif et ne remplace jamais l'évaluation de la rédaction. Maintien de l'évaluation par compétences 6e–4e, note sur 20 en 3e/lycée, pas de barème officiel inventé.

## Doutes, limites et décisions

- Les générateurs sont des exercices courts d'application et de réactivation, généralement deux savoir-faire par chapitre. Absence d'un objectif ne signifie pas absence dans le cahier : les constructions instrumentées, preuves, tâches ouvertes, programmation à écrire, lecture et production de graphiques, autres attendus du BO ne sont pas intégralement évalués ici. Ne pas présenter ces banques comme un programme exhaustif ni comme des sujets d'examen.
- L'arrondi 6e au dixième/centième, les calculs de moyenne/écart type en 2de, le PGCD en contexte de partage 3e, la rotation en repère 3e, les deux puissances et les énoncés très simples d'optimisation sont des automatismes/réinvestissements ou applications, plutôt que des objectifs nouveaux pris mot pour mot dans chaque BO. L'algorithme d'Euclide ou la connaissance de la notation PGCD ne sont pas requis en 2de pour rendre une fraction irréductible.
- 4e : la résolution d'équations avec x dans les deux membres est abordée en lien avec la mise en équation de problèmes, conformément au BO ; l'exercice symbolique autonome est un entraînement préparatoire. La masse volumique est un contexte de grandeur quotient, non une notion mathématique propre exigée par son nom.
- En 1re sans spécialité, la droite de Mayer n'est pas une connaissance théorique exigible ; le nom est conservé comme contextualisation avec la règle donnée. En Terminale complémentaires, la loi uniforme continue et la loi exponentielle sont explicites, la loi uniforme discrète est un réinvestissement d'équiprobabilité. Le calcul direct de la régression est autorisé, mais ne doit pas exiger de réciter une formule non fournie.
- L'option expertes reste sur le texte de 2019 ; une nouvelle publication ultérieure devra être surveillée. Pour tous les niveaux, année cible 2027–2028 sous réserve d'un arrêté postérieur au 28/12/2026. Les classes technologiques et professionnelles distinctes ne sont pas incluses dans les parcours du cahier.
- Les 45 savoir-faire illustrés sont conservés et les schémas testés structurellement. **Le contrôle CSS / Safari iOS / Chromium en conditions réelles reste à réaliser** : le binaire requis n'est pas installé dans cet environnement. Vérifier également l'absence de recouvrement par les barres de navigateur, que les expressions ne se coupent pas, et le défilement horizontal local. Ne pas confondre tests de DOM, structure SVG et rendu à l'écran.

## Tests après révision

- 39 × 3 × 1 000 = 117 000 tirages de 6e ; 113 × 3 × 1 000 = 339 000 de cycle 4 ; 162 × 3 × 1 000 = 486 000 de lycée : total **942 000**, zéro échec. Les oracles du cycle 4 et du lycée calculent les réponses à partir de l'énoncé et des données affichées, pas de la réponse proposée. 654 478 relations numériques des corrections du cycle 4 contrôlées ; 268 859 non analysées (variables, unités, fonctions). Ces tests ne certifient pas toute la rédaction.
- 195 résolutions 6e conservées et 4 tirages de remplacement ; 3 000 cas de numération décimale ; 810 tirages distincts de lycée recalculés à l'aveugle par oracle et 12 calculs ciblés préexistants.
- 6 000 tirages supplémentaires ciblant des formulations / cas sensibles dans `test-audit-redaction.mjs`, dont 242 puissances de même exposant pair, 2 symétries de centre confondu avec le point et 290 angles de paramètre négatif.
- 94 200 énoncés et 13 457 figures vérifiés structurellement, 942 parcours d'entraînement et 14 sessions de test simulées, 420 corrections affichées. Aucun échec.
- Comparaison des réponses avant/après sur 20 graines × 3 difficultés × 314 = 18 840 tirages : aucune réponse ni aucun champ attendu modifié ; 128 savoir-faire avec modification de rédaction/label (les changements des autres variantes d'un modèle peuvent être communs). Les identifiants, chapitres et barèmes sont conservés. 

## Tableau de rapprochement pour les 314 savoir-faire

Chaque ligne regroupe le ou les savoir-faire du chapitre et l'ancrage dans le texte applicable (thème ou sous-thème reformulé, pas une citation). Les mentions « réactivation », « application » ou « aide fournie » signalent les cas où le générateur n'est pas la reprise littérale d'un attendu autonome. Le code de la source est celui du tableau documentaire. Le tableau n'est pas une cartographie de tous les objectifs du programme.

### 6e — 39 savoir-faire

| Chapitre | Savoir-faire (✱ : texte modifié) | Ancrage documentaire |
|---|---|---|
| 1. Nombres entiers et décimaux | Comparer deux nombres décimaux ✱ ; Arrondir un nombre décimal ✱ ; Utiliser la numération décimale | C3 — Nombres entiers et décimaux : comparaison, numération ; arrondi en réactivation/application |
| 2. Distances, milieu, cercles | Calculer une longueur connaissant un milieu ; Passer du rayon au diamètre ✱ | C3 — Géométrie : distances, milieu, cercle |
| 3. Additionner, soustraire, problèmes | Additionner des nombres décimaux ✱ ; Soustraire des nombres décimaux ✱ | C3 — Calcul sur les décimaux |
| 4. Données | Calculer un effectif total ; Sélectionner les données qui répondent à un critère ✱ | C3 — Données : effectifs et lecture de données |
| 5. Fractions (1) | Écrire la fraction correspondant à un partage ; Passer d’une fraction à une écriture décimale | C3 — Fractions, sens et écritures |
| 6. Multiplier des nombres décimaux | Multiplier des nombres décimaux ; Multiplier par 10, 100, 1 000, 0,1, 0,01 ou 0,001 | C3 — Calcul sur les décimaux, multiplication |
| 7. Angles | Reconnaître le type d’un angle ✱ ; Utiliser la bissectrice d’un angle ✱ | C3 — Angles, bissectrice |
| 8. Longueurs et périmètres | Calculer le périmètre d’un rectangle ✱ ; Convertir des mètres en centimètres | C3 — Longueurs, périmètres, conversions |
| 9. Diviser | Effectuer une division euclidienne ; Diviser un nombre décimal par un entier | C3 — Division euclidienne et quotient décimal |
| 10. Résoudre des problèmes | Résoudre un problème somme et différence ✱ ; Trouver le nombre d’éléments d’un motif évolutif | C3 — Résolution de problèmes et algèbre, motifs |
| 11. Médiatrice et symétrie axiale | Utiliser la propriété de la médiatrice ; Utiliser la conservation des longueurs par symétrie axiale | C3 — Médiatrice et symétrie axiale |
| 12. Durées et horaires | Calculer une durée entre deux horaires ; Calculer un horaire d’arrivée | C3 — Durées et horaires |
| 13. Fractions (2) et pourcentages | Additionner des fractions de même dénominateur ; Calculer une fraction d’un nombre ✱ ; Calculer un pourcentage d’une quantité | C3 — Fractions et pourcentages |
| 14. Aires | Calculer l’aire d’un rectangle ✱ ; Convertir des mètres carrés en décimètres carrés ✱ | C3 — Aires, unités |
| 15. Proportionnalité | Résoudre un problème par retour à l’unité ; Utiliser une échelle donnée | C3 — Proportionnalité, initiation aux échelles |
| 16. Triangles | Calculer la mesure du troisième angle d’un triangle ✱ ; Vérifier si un triangle non aplati est constructible | C3 — Triangles, angles et constructibilité |
| 17. Pensée informatique | Exécuter des instructions répétées | C3 — Pensée informatique, boucle |
| 18. Probabilités | Calculer une probabilité en situation d’équiprobabilité ✱ ; Calculer une fréquence observée ✱ | C3 — Probabilité et comparaison fréquentiste |
| 19. Volumes | Calculer le volume d’un pavé droit ; Convertir un volume en contenance | C3 — Volumes, contenances |

### 5e — 40 savoir-faire

| Chapitre | Savoir-faire (✱ : texte modifié) | Ancrage documentaire |
|---|---|---|
| 1. Enchaîner des opérations | Respecter les priorités opératoires ; Diviser par un nombre décimal | C4 — Nombres et calculs, enchaînement, division par décimal |
| 2. Nombres relatifs (1) | Trouver l’opposé et la distance à zéro ; Comparer des nombres relatifs | C4 — Nombres relatifs, opposé et valeur absolue |
| 3. Repérage dans le plan | Déterminer les coordonnées après un déplacement ✱ ; Reconnaître un point situé sur un axe | C4 — Repérage dans le plan |
| 4. Triangles (1) | Calculer la mesure d’un angle d’un triangle ✱ ; Calculer la mesure d’un angle d’un triangle isocèle ✱ | C4 — Géométrie, triangles ; réactivation |
| 5. Nombres relatifs (2) | Additionner et soustraire des relatifs ; Résoudre un problème de température ✱ | C4 — Addition et soustraction de relatifs |
| 6. Multiples et diviseurs | Reconnaître un multiple ✱ ; Déterminer le quotient et le reste d’une division euclidienne ✱ | C4 — Multiples et diviseurs |
| 7. Symétrie centrale | Trouver les coordonnées d’un symétrique ✱ ; Utiliser les propriétés de la symétrie centrale ✱ | C4 — Symétrie centrale, repérage |
| 8. Fractions | Comparer deux fractions ✱ ; Additionner et soustraire des fractions | C4 — Fractions, comparaison et addition/soustraction |
| 9. Proportionnalité | Passer par l’unité en proportionnalité ; Calculer un pourcentage | C4 — Proportionnalité, pourcentages |
| 10. Statistiques | Calculer une moyenne simple ✱ ; Exprimer une fréquence en pourcentage ✱ | C4 — Statistiques, moyenne et fréquence |
| 11. Carrés, cubes et puissances | Calculer un carré ou un cube ✱ ; Calculer une expression avec un carré ou un cube | C4 — Puissances, carré et cube |
| 12. Calcul littéral | Calculer la valeur d’une expression littérale ; Réduire une expression littérale | C4 — Algèbre, expression et réduction |
| 13. Angles et parallélisme | Utiliser les angles correspondants ; Déduire le parallélisme d’angles alternes-internes ✱ | C4 — Caractérisation du parallélisme par les angles |
| 14. Parallélogrammes | Calculer le périmètre d’un parallélogramme ; Calculer l’aire d’un parallélogramme | C4 — Parallélogrammes, périmètre et aire |
| 15. Équations et preuves | Résoudre x + b = c ✱ ; Résoudre ax = c ✱ | C4 — Algèbre, équations élémentaires |
| 16. Triangles (2) – droites remarquables et aire | Calculer l’aire d’un triangle ✱ ; Utiliser une médiane ✱ | C4 — Triangles, hauteurs et médianes |
| 17. Grandeurs en fonction d'autres | Calculer une grandeur à partir d’une formule ; Compléter un tableau de valeurs | C4 — Fonctions, dépendance de grandeurs et tableaux |
| 18. Pensée informatique | Exécuter un programme de calcul ; Exécuter une boucle de déplacement | C4 — Pensée informatique, instructions répétées |
| 19. Probabilités | Calculer une probabilité simple ✱ ; Calculer une fréquence expérimentale | C4 — Probabilités, équiprobabilité et expérience répétée |
| 20. Espace et volumes | Calculer le volume d’un prisme droit ; Calculer le volume exact d’un cylindre | C4 — Espace et volumes, prisme et cylindre |

### 4e — 40 savoir-faire

| Chapitre | Savoir-faire (✱ : texte modifié) | Ancrage documentaire |
|---|---|---|
| 1. Nombres relatifs | Multiplier ou diviser des nombres relatifs ✱ ; Calculer avec des relatifs et des priorités | C4 — Produit et quotient de relatifs, priorités |
| 2. Fractions (1) | Comparer deux fractions ✱ ; Additionner et soustraire des fractions | C4 — Nombres rationnels ; réactivation |
| 3. Racine carrée et théorème de Pythagore | Encadrer une racine carrée ; Calculer une hypoténuse avec Pythagore | C4 — Racine carrée et Pythagore |
| 4. Calcul littéral (1) | Substituer un nombre relatif dans une expression ; Réduire une expression avec des relatifs | C4 — Algèbre |
| 5. Translations et parallélogrammes | Déterminer l’image d’un point par une translation ✱ ; Déterminer le quatrième sommet d’un parallélogramme ✱ | C4 — Parallélogrammes et translations |
| 6. Proportionnalité et ratios | Calculer une quatrième proportionnelle ; Partager selon un ratio | C4 — Proportionnalité, rapport, ratio, quatrième proportionnelle |
| 7. Distributivité simple | Développer par distributivité simple ; Factoriser par un facteur commun donné ✱ | C4 — Distributivité simple |
| 8. Théorème de Pythagore (2) | Vérifier si un triangle est rectangle en un sommet donné ✱ ; Utiliser la réciproque ou la contraposée ✱ | C4 — Pythagore, réciproque et contraposée |
| 9. Fractions (2) – nombres rationnels | Multiplier des nombres rationnels ; Diviser des nombres rationnels | C4 — Nombres rationnels, produit et division |
| 10. Grandeurs quotients | Calculer une vitesse moyenne ; Calculer une masse volumique ✱ | C4 — Grandeurs quotients ; masse volumique en application |
| 11. Statistiques | Calculer une moyenne pondérée ✱ ; Calculer médiane et étendue ✱ | C4 — Statistiques, moyenne pondérée, médiane, étendue |
| 12. Équations (1) | Résoudre ax + b = c ✱ ; Résoudre un problème à l’aide d’une équation ✱ | C4 — Algèbre, équation du premier degré |
| 13. La droite des milieux | Utiliser la parallèle passant par un milieu ✱ ; Calculer le troisième côté grâce aux milieux | C4 — Théorèmes des milieux |
| 14. Puissances | Multiplier des puissances de même base ; Multiplier des puissances de même exposant ✱ | C4 — Puissances, même base ou même exposant |
| 15. Triangle rectangle et cercle circonscrit | Calculer le rayon du cercle circonscrit ✱ ; Utiliser le triangle inscrit dans un demi-cercle ✱ | C4 — Cercle circonscrit et triangle rectangle |
| 16. Équations (2) et démonstrations | Résoudre ax + b = cx + d ✱ ; Résoudre un problème de comparaison de deux tarifs ✱ | C4 — Équations en x dans les deux membres ; entraînement et problème |
| 17. Fonctions – dépendance entre grandeurs | Calculer le résultat d’un programme de calcul ; Retrouver le nombre de départ | C4 — Fonctions, programmes de calcul directs/inverses |
| 18. Pensée informatique – variables et conditions | Exécuter une instruction conditionnelle ; Suivre une variable dans une boucle | C4 — Pensée informatique, variable et condition |
| 19. Probabilités | Calculer la probabilité d’un événement contraire ✱ ; Calculer une probabilité à deux tirages avec remise ✱ | C4 — Probabilités, contraire et deux épreuves simples |
| 20. Pyramides et cônes | Calculer le volume d’une pyramide ; Calculer le volume exact d’un cône | C4 — Volumes, pyramide et cône |

### 3e — 33 savoir-faire

| Chapitre | Savoir-faire (✱ : texte modifié) | Ancrage documentaire |
|---|---|---|
| 1. Arithmétique | Résoudre un partage à l’aide du plus grand diviseur commun ✱ ; Décomposer en facteurs premiers ✱ | C4A — Divisibilité, facteurs premiers ; partage en application |
| 2. Proportionnalité et grandeurs | Appliquer une augmentation ou une réduction en pourcentage ; Partager suivant un ratio | C4A — Proportionnalité et évolution, ratio |
| 3. Triangles égaux et triangles semblables | Utiliser des triangles égaux ; Calculer une longueur à l’aide de triangles semblables | C4A — Géométrie et proportionnalité, triangles égaux/semblables |
| 4. Calcul littéral | Développer par double distributivité ; Factoriser par un facteur commun donné ✱ | C4A — Calcul littéral |
| 5. Théorème de Pythagore | Calculer un côté de l’angle droit ; Vérifier si un triangle est rectangle en un sommet donné ✱ | C4A — Pythagore, réactivation |
| 6. Statistiques | Calculer une moyenne pondérée ✱ ; Calculer médiane et étendue ✱ | C4A — Statistiques, indicateurs, réactivation |
| 7. Puissances | Calculer une puissance d’exposant négatif ; Écrire un nombre en notation scientifique ✱ | C4A — Puissances et notation scientifique |
| 8. Équations | Résoudre une équation du premier degré ✱ ; Résoudre une équation produit nul ; Résoudre x² = a | C4A — Équations du premier degré, produit nul, carré |
| 9. Notion de fonction | Calculer une image ; Calculer un antécédent ✱ | C4A — Fonctions, image et antécédent |
| 10. Théorème de Thalès | Calculer une longueur avec Thalès ; Utiliser la réciproque et la contraposée de Thalès ✱ | C4A — Thalès, réciproque et contraposée |
| 11. Trigonométrie | Calculer une longueur par trigonométrie ; Calculer la mesure d’un angle par trigonométrie ✱ | C4A — Trigonométrie du triangle rectangle |
| 12. Fonctions linéaires et affines | Calculer une image par une fonction linéaire ; Déterminer les coefficients d’une fonction affine | C4A — Fonctions linéaires et affines |
| 13. Transformations | Calculer une longueur après une homothétie ; Déterminer les coordonnées après une rotation ✱ | C4A — Homothéties, rotations, repérage en application |
| 14. Probabilités | Calculer la probabilité du contraire ✱ ; Calculer une probabilité à deux épreuves ✱ | C4A — Probabilités à une ou deux épreuves |
| 15. Géométrie dans l'espace | Calculer le volume exact d’une boule ; Agrandir une aire ou un volume | C4A — Grandeurs/mesures, volume et agrandissement |
| 16. Programmation avec Scratch | Prévoir la sortie d’un algorithme avec condition ; Prévoir le résultat d’une boucle | C4A — Algorithmique et programmation |

### 2de — 40 savoir-faire

| Chapitre | Savoir-faire (✱ : texte modifié) | Ancrage documentaire |
|---|---|---|
| 1. Multiples, diviseurs, parité | Déterminer le plus grand multiple inférieur ou égal à un entier ; Rendre une fraction irréductible ✱ | S — Arithmétique, multiples et fraction irréductible |
| 2. Nombres réels et intervalles | Identifier le plus petit ensemble de nombres ; Déterminer les bornes d’une intersection | S — Nombres réels et intervalles |
| 3. Vecteurs : translations et sommes | Additionner deux vecteurs ✱ ; Calculer les coordonnées d’un vecteur entre deux points ✱ | S — Géométrie, vecteurs |
| 4. Puissances et racines carrées | Simplifier un quotient de puissances ; Simplifier une racine carrée | S — Automatismes, puissances et racines |
| 5. Proportions et évolutions | Calculer un taux d’évolution global ; Calculer un taux d’évolution réciproque ✱ | S — Information chiffrée, évolutions |
| 6. Calcul littéral et identités remarquables | Développer le carré d’une somme ; Factoriser une différence de carrés | S — Algèbre, identités remarquables |
| 7. Fonctions : images, antécédents, courbes | Calculer une image par un polynôme ; Trouver une valeur interdite | S — Fonctions, expression et ensemble de définition |
| 8. Vecteurs : coordonnées et distances | Calculer une distance dans un repère orthonormé ; Déterminer les coordonnées d’un milieu ✱ | S — Géométrie repérée, distance, milieu |
| 9. Équations | Résoudre une équation du premier degré ; Résoudre une équation produit nul ✱ | S — Algèbre, équations |
| 10. Statistiques | Calculer les quartiles d’une série ; Calculer l’écart type d’une série ✱ | S — Statistique descriptive, quartiles en réactivation et écart type |
| 11. Inégalités et inéquations | Résoudre une inéquation affine ; Transformer un encadrement | S — Inégalités, inéquations |
| 12. Fonctions affines | Déterminer une fonction affine ✱ ; Trouver le zéro d’une fonction affine | S — Fonctions affines |
| 13. Variations et extremums | Lire un extremum à partir des variations ✱ ; Comparer des images par monotonie ✱ | S — Variations et extrémums |
| 14. Valeur absolue et distance | Calculer une distance sur la droite réelle ; Déterminer un intervalle à l’aide de la valeur absolue | S — Nombres réels, valeur absolue |
| 15. Vecteurs colinéaires | Calculer le déterminant de deux vecteurs ; Déterminer une coordonnée pour obtenir la colinéarité | S — Vecteurs et colinéarité |
| 16. Fonctions de référence | Calculer une image par une fonction de référence ; Calculer ou encadrer une racine | S — Fonctions de référence |
| 17. Tableaux croisés et fréquences conditionnelles | Calculer une fréquence marginale ; Calculer une fréquence conditionnelle | S — Croisement de deux variables qualitatives |
| 18. Droites du plan | Déterminer un vecteur directeur d’une droite ; Calculer le point d’intersection de deux droites | S — Droites du plan |
| 19. Signe d'un produit et d'un quotient | Déterminer le signe d’un produit ; Déterminer le signe d’un quotient ✱ | S — Signe produit/quotient |
| 20. Probabilités et probabilités conditionnelles | Calculer la probabilité d’une réunion ✱ ; Calculer une probabilité conditionnelle ✱ | S — Probabilités, réunion, conditionnement |

### 1re spécialité — 32 savoir-faire

| Chapitre | Savoir-faire (✱ : texte modifié) | Ancrage documentaire |
|---|---|---|
| 1. Second degré : formes et variations | Déterminer la forme canonique ; Déterminer le sommet d’une parabole factorisée ✱ | P — Second degré, forme canonique et sommet |
| 2. Suites numériques | Calculer un terme d’une suite explicite ; Calculer un terme à partir d’une récurrence ✱ | P — Suites explicites et récurrentes |
| 3. Équations et inéquations du second degré | Calculer un discriminant ; Résoudre une équation du second degré ✱ | P — Second degré, discriminant et solutions |
| 4. Dérivation : nombre dérivé et tangente | Calculer un taux de variation ; Déterminer l’équation d’une tangente | P — Dérivation, taux de variation et tangente |
| 5. Produit scalaire | Calculer un produit scalaire ; Déterminer une coordonnée pour obtenir l’orthogonalité | P — Produit scalaire et orthogonalité |
| 6. Suites arithmétiques et géométriques | Calculer un terme d’une suite arithmétique ; Calculer un terme d’une suite géométrique ✱ | P — Suites arithmétiques/géométriques |
| 7. Probabilités conditionnelles et indépendance | Utiliser la formule des probabilités totales ✱ ; Vérifier l’indépendance de deux événements | P — Probabilités totales, indépendance |
| 8. Fonctions dérivées | Dériver un polynôme ; Calculer une dérivée d’un produit en un point | P — Dérivation, polynôme et produit |
| 9. Trigonométrie | Convertir une mesure en radians ; Calculer une valeur trigonométrique exacte ✱ | P — Trigonométrie, radians et cercle |
| 10. Dérivée, variations et extremums | Déterminer le signe de la dérivée ; Déterminer le maximum d’un modèle quadratique | P — Dérivation, signe et optimisation (application) |
| 11. Variables aléatoires | Calculer une espérance ; Calculer la variance d’une variable aléatoire ✱ | P — Variables aléatoires, espérance et variance |
| 12. Applications du produit scalaire | Calculer une longueur par la formule d’Al-Kashi ; Calculer un angle à partir d’un produit scalaire | P — Produit scalaire, Al-Kashi |
| 13. Fonction exponentielle | Utiliser les propriétés de l’exponentielle ✱ ; Résoudre une équation exponentielle | P — Exponentielle, propriétés et équations |
| 14. Géométrie repérée | Déterminer une équation de droite à partir d’un vecteur normal ✱ ; Déterminer le centre et le rayon d’un cercle | P — Géométrie repérée orthonormée, droite et cercle |
| 15. Exponentielle : étude et modèles | Dériver un produit avec l’exponentielle ; Évaluer un modèle exponentiel ✱ | P — Exponentielle, dérivation et modèle |
| 16. Simulation et échantillons | Calculer une moyenne d’échantillon ; Extraire une fréquence dans un échantillon simulé ✱ | P — Simulation et estimation par moyenne/fréquence |

### 1re sans spécialité — 16 savoir-faire

| Chapitre | Savoir-faire (✱ : texte modifié) | Ancrage documentaire |
|---|---|---|
| 1. Croiser deux caractères | Calculer une fréquence marginale ; Calculer une fréquence conditionnelle | PS — Analyse chiffrée, fréquences conditionnelles |
| 2. Suites arithmétiques et fonctions affines | Calculer un terme d’une suite arithmétique ; Résoudre un problème de seuil linéaire | PS — Variation linéaire, suites et seuil |
| 3. Probabilités conditionnelles et indépendance | Calculer une probabilité conditionnelle ✱ ; Vérifier l’indépendance de deux événements | PS — Probabilités conditionnelles, indépendance |
| 4. Fonctions du second degré | Résoudre une équation produit nul ✱ ; Déterminer le signe d’un produit | PS — Modèle quadratique, forme factorisée et signe |
| 5. Nuages de points et ajustement affine | Déterminer une droite passant par deux points moyens ; Faire une prévision à l’aide d’un ajustement affine | PS — Ajustement affine ; règle de Mayer fournie |
| 6. Suites géométriques | Calculer une évolution à taux constant ; Déterminer un seuil par croissance géométrique ✱ | PS — Variation géométrique, seuil |
| 7. Répéter une épreuve de Bernoulli | Calculer la probabilité de deux succès indépendants ; Calculer la probabilité d’au moins un succès ✱ | PS — Répétitions de Bernoulli au plus quatre |
| 8. Fonctions exponentielles | Calculer un taux d’évolution annuel moyen ✱ ; Calculer une quantité après plusieurs demi-vies | PS — Variations exponentielles, taux moyen, demi-vies |

### Terminale spécialité — 32 savoir-faire

| Chapitre | Savoir-faire (✱ : texte modifié) | Ancrage documentaire |
|---|---|---|
| 1. Raisonnement par récurrence et suites | Calculer une somme de termes consécutifs ; Transformer une suite arithmético-géométrique | T — Suites, sommes et suites arithmético-géométriques |
| 2. Limites de suites | Calculer une limite de suite géométrique translatée ; Calculer la limite d’une suite quotient ✱ | T — Limites de suites |
| 3. Combinatoire et dénombrement | Calculer un nombre de combinaisons ; Dénombrer des listes ordonnées sans répétition ✱ | T — Combinatoire, combinaisons et k-listes distinctes |
| 4. Limites de fonctions | Calculer la limite d’un quotient de polynômes ; Déterminer une limite infinie latérale | T — Limites de fonctions et asymptotes |
| 5. Vecteurs, droites et plans de l'espace | Calculer les coordonnées d’un vecteur de l’espace ✱ ; Vérifier la coplanarité de trois vecteurs ✱ | T — Géométrie de l’espace, vecteurs et coplanarité |
| 6. Dérivation et convexité | Calculer la dérivée d’une composée ; Déterminer l’abscisse d’un point d’inflexion | T — Dérivation composée, convexité |
| 7. Continuité | Utiliser le théorème des valeurs intermédiaires ✱ ; Calculer une étape de dichotomie ✱ | T — Continuité, valeurs intermédiaires, dichotomie |
| 8. Loi binomiale | Calculer une probabilité binomiale ; Calculer la probabilité d’au moins un succès ✱ | T — Schéma de Bernoulli et binomiale |
| 9. Logarithme népérien | Utiliser les propriétés du logarithme ; Résoudre une équation logarithmique | T — Logarithme népérien |
| 10. Orthogonalité et distances dans l'espace | Calculer un produit scalaire dans l’espace ; Calculer la distance d’un point à un plan ✱ | T — Produit scalaire dans l’espace, distance par projection |
| 11. Fonctions sinus et cosinus | Calculer la période fondamentale d’un sinus ✱ ; Calculer le coefficient d’une dérivée trigonométrique | T — Sinus et cosinus, périodicité et dérivation |
| 12. Primitives et équations différentielles | Déterminer les coefficients d’une primitive ✱ ; Déterminer une solution d’équation différentielle ✱ | T — Primitives et équations différentielles |
| 13. Représentations paramétriques et équations de plans | Calculer un point d’une droite paramétrée ✱ ; Calculer l’intersection d’une droite et d’un plan ✱ | T — Représentations paramétriques et plans |
| 14. Calcul intégral | Calculer une intégrale de polynôme ; Calculer la valeur moyenne d’une fonction | T — Calcul intégral, valeur moyenne |
| 15. Sommes de variables aléatoires | Calculer l’espérance d’une somme de variables ; Calculer la variance d’une somme de variables indépendantes | T — Sommes de variables et variance |
| 16. Concentration et loi des grands nombres | Utiliser une majoration de Bienaymé-Tchebychev ✱ ; Déterminer une taille d’échantillon par concentration ✱ | T — Concentration, inégalité et taille d’échantillon |

### Terminale maths complémentaires — 22 savoir-faire

| Chapitre | Savoir-faire (✱ : texte modifié) | Ancrage documentaire |
|---|---|---|
| 1. Suites et modèles discrets | Calculer une somme géométrique ; Transformer une suite arithmético-géométrique | TC — Suites, somme et modèle arithmético-géométrique |
| 2. Fonctions : limites, continuité, dérivation | Calculer la limite d’un quotient de polynômes ; Calculer la dérivée d’une composée | TC — Limites, dérivation |
| 3. Statistique à deux variables | Déterminer les coefficients d’un ajustement par moindres carrés ✱ ; Faire une prévision à l’aide d’un ajustement affine | TC — Corrélation/causalité et régression, prévision |
| 4. Logarithme népérien | Résoudre une équation logarithmique ; Calculer une dérivée logarithmique | TC — Logarithme népérien |
| 5. Inférence bayésienne | Utiliser la formule des probabilités totales ✱ ; Calculer une probabilité par la formule de Bayes | TC — Inférence bayésienne, probabilités totales |
| 6. Convexité | Déterminer le signe de la dérivée seconde ✱ ; Déterminer l’abscisse d’un point d’inflexion | TC — Convexité et inflexion |
| 7. Lois discrètes et échantillonnage | Calculer une probabilité binomiale ; Calculer l’espérance d’une loi uniforme discrète | TC — Loi binomiale ; loi uniforme discrète en réactivation |
| 8. Primitives et équations différentielles | Déterminer les coefficients d’une primitive ✱ ; Effectuer une étape de la méthode d’Euler | TC — Primitives et méthode d’Euler |
| 9. Loi géométrique et temps d'attente | Calculer une probabilité de premier succès ✱ ; Calculer l’espérance d’un temps d’attente géométrique ✱ | TC — Loi géométrique et espérance |
| 10. Intégration | Calculer une intégrale de polynôme ; Calculer la valeur moyenne d’une fonction | TC — Intégrale et valeur moyenne |
| 11. Lois à densité | Calculer une probabilité pour une loi uniforme continue ; Calculer une probabilité pour une loi exponentielle ✱ | TC — Lois à densité uniforme/exponentielle |

### Terminale maths expertes — 20 savoir-faire

| Chapitre | Savoir-faire (✱ : texte modifié) | Ancrage documentaire |
|---|---|---|
| 1. Divisibilité et congruences | Calculer un reste modulo un entier ✱ ; Résoudre une congruence linéaire | TE — Arithmétique, congruences |
| 2. Calcul avec les nombres complexes | Multiplier deux nombres complexes ; Calculer l’inverse d’un complexe non nul ✱ | TE — Nombres complexes, calcul algébrique |
| 3. PGCD, Bézout et Gauss | Calculer un PGCD ; Trouver des coefficients de Bézout | TE — PGCD, Bézout |
| 4. Module et argument | Calculer le module d’un nombre complexe ; Déterminer un argument principal | TE — Complexes, module et argument |
| 5. Matrices | Calculer le produit de deux matrices 2×2 ✱ ; Calculer les coefficients d’une matrice inverse ✱ | TE — Matrices, produit et inverse |
| 6. Nombres premiers | Décomposer un entier en facteurs premiers ; Réduire une puissance modulo un nombre premier | TE — Facteurs premiers et petit théorème de Fermat |
| 7. Équations polynomiales | Résoudre une équation du second degré dans ℂ ✱ ; Trouver les deux autres racines d’un polynôme | TE — Équations polynomiales dans ℂ |
| 8. Exponentielle complexe et trigonométrie | Calculer une puissance de i ✱ ; Réduire l’argument d’une puissance complexe | TE — Puissances de i, Moivre |
| 9. Graphes et chaînes de Markov | Compter des chemins de longueur deux dans un graphe ✱ ; Calculer une probabilité invariante dans une chaîne de Markov ✱ | TE — Graphes, matrices et chaînes de Markov |
| 10. Nombres complexes et géométrie | Calculer la distance entre deux points par leurs affixes ; Calculer l’argument d’une racine de l’unité ✱ | TE — Complexes et géométrie, racines de l’unité |

**Total : 314 savoir-faire rapprochés, 128 avec retouche de texte sur les tirages comparés.**
