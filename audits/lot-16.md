# Lot 16

Date : 24/12/2026. SHA de `main` lu : `e509e891a4eae54f419bb046f7b0a8c103f84485`.

## Fichiers réellement ouverts

Méthode 3 : lectures fraîches via le connecteur GitHub au SHA indiqué ; contenu base64 décodé en PDF, empreintes Git vérifiées ; texte extrait et 45 pages rendues et examinées, y compris les figures, graphiques et blocs de programmes. Les 28 PDF suivants sont réellement ouverts.

| Fichier (dans `4e/chNN/`) | ch15 | ch16 | ch17 | ch18 |
|---|---:|---:|---:|---:|
| `cours.pdf` | 2 | 2 | 2 | 2 |
| `fiche1.pdf` | 1 | 1 | 1 | 1 |
| `fiche2.pdf` | 1 | 1 | 1 | 1 |
| `corriges.pdf` | 3 | 4 | 3 | 3 |
| `autoeval.pdf` | 2 | 2 | 2 | 2 |
| `activite.pdf` | 1 | 1 | 1 | 1 |
| `activite-corrige.pdf` | 1 | 1 | 1 | 1 |
| Total | 11 | 12 | 11 | 11 |

Site publié : huit rubriques `#4e-15-essentiel`, `#4e-15-point`, `#4e-16-essentiel`, `#4e-16-point`, `#4e-17-essentiel`, `#4e-17-point`, `#4e-18-essentiel`, `#4e-18-point` consultées après rechargement. Les 32 réponses, leurs rappels et 53 indices ont été ouverts (15,12,11,15), figures SVG comprises. Aucun fichier inaccessible. Les PDF sont figés au SHA et les pages interactives sont celles réellement servies. `main` inchangé entre le début et la fin de la lecture. `CONSIGNES.md` et `SUIVI.md` relus. Pas de test d'exécution dans Scratch proprement dit : les programmes affichés ont été exécutés à la main.

## 4e ch. 15 — Triangle rectangle et cercle circonscrit

### Erreurs certaines

- **4E15-01 — La conjecture de l'activité inclut à tort les extrémités du diamètre.** `activite.pdf` p. 1 : « Si je place n'importe quel point sur un cercle et que je le relie aux deux extrémités d'un diamètre, j'obtiens toujours un angle droit. » Q2 « Place trois points A₁, A₂, A₃ sur le cercle. » Le corrigé `activite-corrige.pdf` p. 1 Q5 : « Si un point du cercle est relié aux deux extrémités d'un diamètre, alors on obtient un angle droit en ce point. » Si A=B ou A=C, l'un des côtés du triangle est réduit à un point, l'angle n'est pas défini. L'exemple 2 du cours et Point Q4 contiennent déjà la condition correcte « M distinct de E et F ». Harmoniser : « Si je choisis sur le cercle un point distinct des deux extrémités du diamètre, ... » ; Q2 « Place trois points distincts de B et C sur le cercle » ; Q5 même précision. À reprendre aussi dans `cours.pdf` p. 2 application 2 (« place un point T sur le cercle » ⇒ T distinct de R et S) et `fiche2.pdf` p. 1 ex. 1 (« A est sur le cercle de diamètre [BC] » ⇒ A distinct de B et C). Le théorème énoncé avec un triangle inscrit est juste : il suppose déjà trois sommets distincts.

### Suggestions

- **4E15-02 — Deux diamètres distincts et ordre des sommets.** `cours.pdf` p. 2 méthode : « Je trace deux diamètres [AC] et [BD]. » et Je retiens n°4 « Deux diamètres d'un cercle forment les diagonales d'un rectangle. » ; `corriges.pdf` p. 3 ex. 4, même formule ; L'essentiel exemple 4 et petit rappel Point Q5. Si les deux diamètres sont identiques, pas de quadrilatère. La réponse de l'autoévaluation Q4 et les réponses en ligne Q5/6/9 sont déjà parfaitement claires (« deux diamètres différents » et « les relie en faisant le tour du cercle »). Reprendre cette formulation dans le cours, le corrigé et les rappels. Les dessins montrent deux diamètres distincts et la bonne disposition des sommets.
- **4E15-03 — Sens de la propriété employée dans la justification.** Point Q6 indice 2 « Pour le “pourquoi”, cite les propriétés des diagonales d'un rectangle. » Pour établir que le quadrilatère construit est un rectangle, il faut la propriété réciproque, pas seulement la propriété directe. Le rappel et le corrigé la donnent correctement. Préciser l'indice : « Quelle propriété permet de reconnaître un rectangle à partir du milieu et de la longueur de ses diagonales ? » La réponse actuelle est exacte.

### Contrôle des réponses

- Cours : centre = milieu de l'hypoténuse, OA=OB=OC=BC/2 et médiane de longueur BC/2 ; 13/2=6,5 cm ; réciproque et critère de la médiane corrects ; construction du rectangle par deux diamètres distincts ; EF=10, EM=6, MF=√64=8 cm. Applications : 4,5 cm ; RST rectangle en T (T distinct de R et S) ; rectangle ; ST=√(169−25)=12 cm.
- Fiche 1 : rayons 5 cm,3,5 cm,5 ; médiane 6 cm ; √(81+144)=15, rayon 7,5 cm. Fiche 2 : ABC rectangle en A ; médiane 5=10/2 d'où angle droit en S ; 625−49=576 donc MF=24 cm, aire 84 cm² ; rectangle de diagonales 10 cm, rayon 5 cm ; angle droit au point M différent de A et B. Tous les radicaux sont correctement imprimés.
- Activité : diamètre 10 cm ; angles droits (90°) après exclusion des extrémités ; le corrigé distingue correctement observations et démonstration ; centre de cercle circonscrit au milieu de l'hypoténuse. Auto-évaluation : milieu,4 cm, diamètre pour côté, deux diamètres différents et tour du cercle, 8.
- L'essentiel : milieu de [LM],6,5 cm, rectangle en P, diagonales de même milieu et longueur, PS=12 cm. Point Q1–9 : 4 cm ; 8 ; milieu de [BC] et rayon 6 cm ; rectangle en M ; construction par deux diamètres différents ; justification réciproque ; milieu de l'hypoténuse ; diamètre pour côté ; construction. Figures PDF et SVG : centres sur les diamètres, sommets sur le cercle, angles droits et étiquettes cohérents. Les schémas de rectangle montrent des diagonales sécantes au centre.

## 4e ch. 16 — Équations (2) et démonstrations

### Erreurs certaines

- **4E16-01 — La méthode générale de résolution doit exclure une division par zéro.** `cours.pdf` p. 1 §1 « Pour résoudre une équation : […] 3. je divise les deux membres par le nombre devant x ». Le titre donne la forme ax+b=cx+d sans condition ; après regroupement on obtient (a−c)x=d−b. Si a=c on ne peut pas diviser, par exemple 2x+3=2x+5 donne 0x=2 (aucune solution) tandis que 2x+3=2x+3 donne 0x=0 (tout nombre convient). Les exercices proposés évitent ce cas mais la méthode générale doit rester vraie. Écrire « Lorsque le coefficient obtenu devant x est non nul, je divise les deux membres par ce coefficient. » Pour le niveau, on peut simplement annoncer « Dans cette partie, on étudie les équations qui, après développement et regroupement, ont un coefficient de x non nul. » Rien n'oblige à ajouter des exercices sur les cas dégénérés.

### Suggestions

- **4E16-02 — Domaine de la lettre dans une démonstration générale.** `cours.pdf` p. 2 §3 « Pour démontrer, j'utilise une lettre qui représente n'importe quel nombre. » et Point Q3 petit rappel « Pour démontrer qu'une propriété est toujours vraie, on utilise une lettre qui représente n'importe quel nombre. » Pour une propriété des entiers consécutifs, la lettre représente un entier quelconque, non un réel quelconque ; la preuve n'exige pas nécessairement une lettre dans d'autres domaines. Écrire « Pour démontrer une propriété de calcul littéral valable pour tous les nombres d'un ensemble, j'utilise une lettre qui représente un nombre quelconque de cet ensemble (par exemple un entier quelconque). » Le cours ex. 6 précise déjà n entier, et la preuve 3(n+1) est correcte.
- **4E16-03 — Vérification dans les modèles.** `cours.pdf` p. 1 méthode « je vérifie en remplaçant x par la solution » et p. 2 « Je vérifie toujours la solution. » Or ex. 3 et 5 ne montrent pas cette vérification ; Point Q4 demande « Écris l'équation, puis résous-la » et rappelle « on choisit l'inconnue […] puis on vérifie la solution avec l'énoncé », mais réponse ne donne que l'équation et x=7. Ajouter dans les exemples modèles concernés une vérification par substitution et en Q4 « Soit x le nombre cherché ; 2×7+3=17 ; le nombre cherché est 7 ». Ce n'est pas une invalidation des résolutions, qui sont justes.
- **4E16-04 — Formulation du contre-exemple réservée aux affirmations universelles.** `cours.pdf` p. 2 « un seul contre-exemple suffit pour démontrer qu'une propriété est fausse. » ; `autoeval.pdf` p. 1 Q5 et Point Q7 « Combien de contre-exemples faut-il pour prouver qu'une affirmation est fausse ? » Ajouter « présentée comme vraie dans tous les cas », ou « une affirmation universelle », comme le bon rappel Point Q5 (« Pour tout nombre »). Tous les exemples actuels sont bien universels ; pas une erreur dans les réponses.

### Contrôle des réponses

- Cours : balance 5x+2=2x+11 ⇒ x=3 et 17 g de chaque côté ; exemples 2–3 −5 (−27 des deux côtés) et 7 ; forfaits x=20 h, 25 € ; rectangle x=10 (2×13+2×5=36) ; somme 3n+3=3(n+1), multiple de 3 ; programme 3x ; contre-exemple −3 et −6<−3. Applications : 4,7,6,2n+1 impair.
- Fiche 1 : 4x+3=x+12 ⇒ 3 ; ex2 3,4,3 ; ex3 6,2,−3 ; ex4 5,3,2. Fiche 2 : 6 ; dans 16 ans (28 et 56 ans) ; égalité à 8 places (72 €), B moins cher pour au moins 9 ; n+(n+1)=2n+1 ; 2(x+3)−6=2x ; 12 divisible par 2 et 4, non par 8.
- Activité : 5 boîtes+2 g contre 2 boîtes+11 g, retrait de 2 boîtes puis 2 g ; x=3, 17=17 ; deuxième équation 4x+1=x+13 ⇒ 4, 17=17. Dessins de balances corrects et indépendants du ch12. Auto-évaluation : 3,3, choix de l'inconnue, somme impaire, un contre-exemple.
- L'essentiel : 5,7, x+(x+4)=30 (x=13 si l'on résout, ce n'est pas demandé), 8n=2×4n pair ; 6 multiple de 3 et pair. Point Q1–7 : 3,3,2n+1,7, 0,5²=0,25<0,5, choix de l'inconnue, un seul contre-exemple. Tous les calculs concordent. Schéma du cours 3n+3 illustrant des longueurs positives, identité démontrée algébriquement pour n entier.

## 4e ch. 17 — Fonctions – dépendance entre grandeurs

### Erreurs certaines

- **4E17-01 — Le graphique de l'aire du carré représente une ligne brisée, et non la relation A=c² entre des longueurs continues.** `cours.pdf` p. 2 exemple 6 « A = c × c = c². » Figure « aire (cm²) » ; même figure `fiche2.pdf` p. 1 ex. 5. Inspection du dessin PDF : six segments droits successifs relient (0;0),(1;1),(2;4),(3;9),(4;16),(5;25),(6;36). Les points entiers sont justes, et permettent bien de montrer l'absence de proportionnalité, mais les segments droits intermédiaires représentent de fausses valeurs : par exemple en c=2,5, ils donnent A=6,5 au lieu de 6,25 ; en 0,5, A=0,5 au lieu de 0,25. Pour une représentation de toute la dépendance, tracer une courbe d'équation A=c² pour 0≤c≤6, avec les sept points repères. Si l'on veut seulement faire observer le tableau de valeurs, ne pas relier les points, les désigner comme points-observations et non comme toute la courbe. Conserver la conclusion « Les points ne sont pas alignés. »

### Suggestions

- **4E17-02 — Renvoi vers l'exercice de construction graphique.** `autoeval.pdf` p. 1 Q5 « Je lis et je construis un graphique » renvoie à « Fiche 2, ex. 4 et 5 ». L'essentiel dernier exemple, même renvoi. Les exercices 4 et 5 ne demandent que lecture et interprétation ; c'est l'exercice 6 qui demande de construire un graphique avec des échelles puis de le lire. Remplacer par « Fiche 2, ex. 4 à 6 ». Cette compétence est effectivement travaillée dans Point Q5.
- **4E17-03 — Définition d'une fonction à partir du domaine pertinent.** `activite-corrige.pdf` p. 1 « Une fonction associe à chaque nombre un seul nombre. Ici, à chaque distance, elle associe un prix. » Dans cet exemple, une distance est non négative ; ailleurs le nombre de SMS est un entier non négatif. Proposer « Une fonction associe à chaque nombre de départ autorisé un unique nombre résultat. Ici, à chaque distance (positive ou nulle), elle associe un prix. » Pas besoin du vocabulaire formel ensemble de définition en 4e, mais cette précision prépare correctement les différentes situations.
- **4E17-04 — Préférer une lecture approchée ou expliciter les traits de lecture.** `cours.pdf` p. 2 ex. 5 « Au bout de 3 min, la hauteur est 15 cm. » Le point (3;15) est correct ; les graduations verticales sont 0,4,8,12,16,20,24 cm. Ajouter un trait de lecture ou l'ordonnée 15 à ce point, ou dire « environ 15 cm » si l'on ne dispose que de la lecture. Même idée pour application 4 (lecture de 6 cm entre 4 et 8). Noter que pour la piscine, le corrigé a déjà des traits de lecture pour 2,5 h→20 m³ et 26 m³→4 h : bon exemple à suivre.
- **4E17-05 — Liaison des points en situation de débit constant.** `corriges.pdf` p. 3 ex. 6c « Le volume augmente régulièrement, donc je relie les points. » Une augmentation à intervalles réguliers de données ne suffit pas à justifier une interpolation linéaire entre deux mesures. Reformuler « Dans le modèle où le débit est constant (4 m³ par heure), la formule V=10+4t est valable à tout instant : je relie les points par un segment de droite. » Préciser « à débit constant » dans `fiche2.pdf` ex. 6, si besoin. Dans la situation raisonnablement comprise ainsi, la droite et tous les calculs sont exacts.
- **4E17-06 — Montrer le travail de construction dans la réponse interactive.** Point Q5 « Trace le graphique pour h de 0 à 6, puis lis le prix pour 3 heures et la durée pour 15 €. » La réponse contient bien un graphique et les calculs, mais pas les valeurs de construction demandées par l'indice 1 (« Calcule quelques valeurs de P (pour h=0,2,4,6) avant de tracer. »). Ajouter le tableau h=0,2,4,6 ; P=5,9,13,17 ; éventuellement graduations 0 et 6 sur l'axe horizontal en plus des graduations de lecture 3 et 5. Le SVG est correct, ces ajouts faciliteraient l'autoévaluation.

### Contrôle des réponses

- Cours : programme 3x−4 donne 11 et −10 ; nombre de départ 7 pour résultat 17 ; deux programmes égaux pour 4 (17). Taxi : P=4+1,5d ; d=0,2,4,6,8,10 donne 4,7,10,13,16,19, droite ne passant pas par l'origine ; bassin (0;0), (1;6), (2;11), (3;15), (4;18), (5;20), (6;21) : hauteurs et tendance conformes. Carré : valeurs 0,1,4,9,16,25,36, points corrects mais liaison à corriger selon 4E17-01. Applications : 2(x+5), 10, P=10+2h, environ 6 cm.
- Fiche 1 : 15,1,8 ; 3(x−1)+3=3x ; 9 ; 5 (résultat commun 19). Fiche 2 : P=12+0,1s ; 12,17,22,32 € ; égalité à 80 SMS puis forfait 20 € préférable à partir de 81 ; taxi 10 € et 8 km ; pas de proportionnalité de l'aire ; piscine V=10+4t, 10,14,18,22,26,30 ; 20 m³ après 2 h 30, 4 h pour 26 m³, non proportionnel. Le graphique corrigé de la piscine passe par les six valeurs et les traits pointillés aboutissent aux bonnes coordonnées.
- Activité : 7,13,19 € ; P=4+1,5d ; tableau vérifié ; avec 25 €, 14 km. Auto-évaluation : 7,2x+1,5,P=5+2h, grandeur de départ en abscisse.
- L'essentiel : 14,3x−4,9,P=3+1,5d, distance en abscisse/prix en ordonnée. Point Q1–6 : 7,2x+1,5,P=5+2h,11 € et 5 h, grandeur de départ. SVG : les points signalés (3;11) et (5;15) (coordonnées graphiques 153;90,3 et 232,3;49) sont cohérents avec les graduations ; schémas des programmes calculés et remontés exacts.

## 4e ch. 18 — Pensée informatique – variables et conditions

### Erreurs certaines

- **4E18-01 — Une variable est demandée sans être affectée.** `fiche1.pdf` p. 1 ex. 1 « Que valent a et b à la fin ? » Cas b) « mettre a à 2 ; mettre a à a * 5 ; ajouter 1 à a ». Aucune valeur de b n'est fournie et aucune instruction ne l'affecte. Le corrigé `corriges.pdf` p. 1 donne à juste titre a=11 seul ; si b existe déjà, elle garde sa valeur initiale, inconnue. Remplacer la consigne générale par « Donne les valeurs des variables utilisées à la fin de chaque programme. » Ou préciser « Pour b), donne seulement la valeur finale de a. »
- **4E18-02 — « Ajouter à » ne signifie pas toujours augmenter.** `cours.pdf` p. 2 Je retiens n°2 : « “mettre à” remplace ; “ajouter à” augmente. » ; Point Q1 petit rappel : « “Mettre à” remplace la valeur, “ajouter à” l'augmente. » Dans Scratch, « ajouter −3 à x » diminue une valeur numérique de 3 ; « ajouter 0 à x » la laisse inchangée. Écrire « “mettre x à v” remplace la valeur de x par v ; “ajouter v à x” remplace la valeur de x par son ancienne valeur + v. » La formulation spécifique de la définition p. 1, « ajouter 1 à n augmente n de 1 », est correcte.

### Suggestions

- **4E18-03 — Introduire la différence entre affectation et égalité.** Point Q2 « n = 1 ; répéter 3 fois : n = n × 2 » et `cours.pdf` p. 2 ex. 3 « si âge < 12 alors prix = 5 ». Le signe = est ici une convention de pseudo-code d'affectation, alors que n=n×2 comme égalité mathématique est fausse pour n≠0. Puisqu'en 4e on vient d'étudier les équations, préférer les instructions Scratch « mettre n à 1 », « mettre n à n*2 », « mettre prix à 5 » ou la flèche n←2n explicitement définie. Employer une comparaison (« si n=25 ») seulement pour un test. Le programme et les valeurs attendues sont exacts.
- **4E18-04 — Afficher le tableau demandé.** Point Q2 « Présente un tableau des valeurs », réponse « n : 1 → 2 → 4 → 8. » Les quatre valeurs sont bonnes, mais le modèle ne donne pas réellement un tableau. Ajouter une ligne « Tour / 0 (départ) / 1 / 2 / 3 » et une ligne « n / 1 / 2 / 4 / 8 ». Reprendre le tableau du cours p. 2 comme modèle pour une boucle.
- **4E18-05 — Vérifier par des tests n'est pas démontrer une correction générale.** `autoeval.pdf` p. 1 Q5 et Point Q10 « Comment vérifies-tu qu'il est correct ? » ; réponses « Je le teste avec plusieurs valeurs. » L'essentiel montre très bien qu'un seul test réussi ne suffit pas. Même plusieurs tests réussis ne garantissent pas la correction pour tout nombre possible. Proposition : « Je teste différents cas, notamment les valeurs limites, et compare avec les résultats attendus. Pour prouver que le programme est correct pour toutes les entrées, je dois aussi justifier son fonctionnement. » Le niveau visé est le test, pas une preuve formelle de programme ; préserver l'accent existant sur les valeurs limites et les branches du test.

### Contrôle des réponses

- Cours : lire 5, multiplier par 3 puis soustraire 4 ⇒ 11 ; expression 3x−4 en notant x le nombre initial. Prix pour 9,14,12 ans : 5,8,8 ; somme 1+2+3+4+5=15, n final 6 ; tarifs 5 si âge<12, 6,50 si 12≤âge<18, 8 si ≥18. Applications : a=14,b=7 ; 5 et 8 ; somme jusqu'à 10 =55 avec répéter 10 fois ; condition note≥10 (par exemple si non(note<10), dire « admis »).
- Fiche 1 : a=3,b=7 ; a=11 et b non affectée (voir 4E18-01) ; a=9,b=4 ; x=10 ⇒ 26, expression initiale 3x−4 ; échange via c : (5,8)→(8,5). Fiche 2 : 5,8,8 ; test note<15 et branches continue/bravo corrects y compris 15 ; n avant 1..5, somme 1,3,6,10,15, n après 2..6 ; produit initial 1, produits 1,2,6,24,120.
- Activité : 7,12,35 ans ⇒ 5,8,8 ; variables âge/prix ; remplacer < par > donne 8,8,5 ; tarif intermédiaire correctement imbriqué dans sinon ; tests 11→5,12→6,50,17→6,50,18→8. Auto-évaluation : affectation, tableau, branche sinon, incrément de 1, tests. Blocs Scratch reproduits avec les bonnes imbrications et ordre des instructions.
- L'essentiel : 8,21,« grand »,12, programme erroné pour 5 car 2×5=10≠7. Point Q1–10 : 8 ; 8 (1,2,4,8) ; « petit » ; (3,8),(8,3),(5,5) couvrent les trois cas ; 4→7→13→25, unique entrée (expression après trois tours 8n−7, donc n=4) ; affectation à 5 ; tableau des valeurs ; branche sinon ; incrément de 1 ; tests avec plusieurs valeurs. Aucun résultat de programme erroné.

## Bilan

5 erreurs certaines (1 ch15, 1 ch16, 1 ch17, 2 ch18), 13 suggestions (2 ch15, 3 ch16, 5 ch17, 3 ch18). Priorité au domaine des théorèmes, aux conditions de division, au véritable tracé de la courbe du carré et à la précision des instructions informatiques. Aucun résultat numérique erroné constaté. Le seul défaut de figure mathématique substantiel est la ligne brisée de l'aire du carré. Les programmes Scratch ont été vérifiés à la main, non exécutés dans Scratch.

FIN DU RAPPORT
