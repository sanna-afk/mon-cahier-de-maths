# Lot 15

Date : 24/12/2026. SHA de `main` lu : `47bbddf4ce43aaaa56a9fb22ad71f6bb6aaafa85`.

## Fichiers réellement ouverts

Méthode 3 : connecteur GitHub au SHA indiqué ; décodage base64 en PDF, contrôle des empreintes Git, extraction du texte, rendu et examen visuel des 52 pages. Les 28 PDF sont effectivement ouverts.

| Fichier (dans `4e/chNN/`) | ch11 | ch12 | ch13 | ch14 |
|---|---:|---:|---:|---:|
| `cours.pdf` | 3 | 3 | 2 | 2 |
| `fiche1.pdf` | 1 | 1 | 1 | 1 |
| `fiche2.pdf` | 1 | 1 | 1 | 1 |
| `corriges.pdf` | 5 | 5 | 4 | 4 |
| `autoeval.pdf` | 2 | 2 | 2 | 2 |
| `activite.pdf` | 1 | 1 | 1 | 1 |
| `activite-corrige.pdf` | 1 | 1 | 1 | 1 |
| Total | 14 | 14 | 12 | 12 |

Site publié : huit rubriques `#4e-11-essentiel`, `#4e-11-point`, `#4e-12-essentiel`, `#4e-12-point`, `#4e-13-essentiel`, `#4e-13-point`, `#4e-14-essentiel`, `#4e-14-point` ouvertes après rechargement. Les 29 réponses, leurs rappels et 54 indices (17,12,13,12) examinés, avec contrôle du contenu des figures SVG. Aucun fichier inaccessible. PDF figés au SHA ci-dessus, pages interactives telles que réellement servies. En fin de lot, `main` avait avancé à `e509e891a4eae54f419bb046f7b0a8c103f84485` ; comparaison Git : sept PDF modifiés hors lot, aucun des 28 PDF contrôlés et aucun fichier web modifié entre ces deux SHA. `CONSIGNES.md` et `SUIVI.md` relus.

## 4e ch. 11 — Statistiques

### Erreurs certaines

- **4E11-01 — La formule de la moyenne pondérée par coefficients ne doit pas confondre effectif et somme des coefficients.** `cours.pdf` p. 1 définition : « La moyenne pondérée d'une série dont les valeurs ont des effectifs (ou des coefficients) est : [somme des produits valeur × effectif / effectif total] ». P. 3 « Je retiens » : « Moyenne pondérée : somme des valeur × effectif, divisée par l'effectif total. » Avec trois notes de coefficients 1, 2 et 1, la somme des coefficients vaut 4 mais l'effectif des notes est 3 : le dénominateur ne peut être 3. Le calcul de Sami p. 1 est correct (51/4=12,75), le petit rappel Q1 en ligne également. Écrire séparément : « Si les valeurs sont affectées d'effectifs : somme des produits valeur × effectif, divisée par l'effectif total. Si elles sont affectées de coefficients : somme des produits valeur × coefficient, divisée par la somme des coefficients. » Même distinction dans le résumé.
- **4E11-02 — La médiane peut changer en présence d'une valeur extrême.** `activite-corrige.pdf` p. 1 « À retenir » : « Une valeur très grande ou très petite change beaucoup la moyenne, mais pas la médiane. » Ce n'est pas une propriété générale : dans 1,2,3,4,5, remplacer 2 par 100 change la médiane de 3 à 4. Dans l'exemple des salaires, on augmente le salaire déjà maximal, donc la médiane demeure inchangée. Écrire « Une valeur extrême peut modifier fortement la moyenne. La médiane est généralement moins sensible aux valeurs extrêmes ; elle peut toutefois changer. Ici, le salaire déjà le plus élevé augmente et la médiane reste égale à 2 000 €. » La réponse en ligne Q9 dit bien « en général » ; ne pas la modifier sur ce point.

### Suggestions

- **4E11-03 — L'étendue résume les extrêmes, pas toute la distribution.** `cours.pdf` p. 2 ex. 6 « Les notes de Lina sont plus régulières (étendue plus petite). » ; `corriges.pdf` p. 4 fiche 2 ex. 5 « les notes de la classe A sont plus proches les unes des autres. Celles de la classe B sont plus dispersées » ; Point Q3 petit rappel « Plus elle est petite, plus les valeurs sont proches les unes des autres. » L'étendue mesure exactement l'écart maximal entre deux valeurs, mais elle ne mesure ni les écarts entre valeurs voisines ni la concentration de toutes les valeurs. Proposition : « Les notes de A sont contenues dans un intervalle plus court ; selon l'étendue, leur dispersion est plus faible. » Pour Q3 : « Plus l'étendue est petite, plus l'intervalle contenant toutes les valeurs est court. » Le choix pédagogique de l'étendue comme indicateur de dispersion reste pertinent.

### Contrôle des réponses

- Cours : 51/4=12,75 ; effectifs 3+5+8+4=20, somme pondérée 230, moyenne 11,5 ; médiane 12 pour 7 valeurs, médiane possible 12,5 pour 8 valeurs entre 12 et 13 ; étendue 18−7=11 ; salaires 19 800/5=3 960 €, médiane 2 000 € ; tableur =SOMME(B2:E2), =B1*B2, =SOMME(B3:E3), =F3/F2 ; diagramme livres effectifs 2,5,6,4,3 (20), 41/20=2,05, étendue 4 ; diagramme âges 11,12,13,15, étendue 4. Les secteurs respectent les proportions indiquées. Applications : 62/6=31/3≈10,33 ; médiane 5 ; médiane possible 7 et étendue 11 ; =MAX(B2:B30).
- Fiche 1 : ex1 13,13,11 ; ex2 59/30≈1,97 ; ex3 note 14 ; ex4 effectifs 4,6,5,3,2, total 20, buts 33, moyenne 1,65, étendue 4. Fiche 2 : ex1 médianes 5 et 14, étendues 7 et 9 ; ex2 5 et 13,5 possibles ; ex3 25 valeurs, 13e pointure 38 ; ex4 moyenne 20 et médiane possible 11 ; ex5 11 dans les deux classes, médianes 12/10, étendues 8/15 ; ex6 formules correctes, moyenne 11,5 ; ex7 étendue 4 et pointure 38 (40 %, plus grand secteur) ; ex8 =MOYENNE(B2:B26), =MEDIANE(B2:B26), =MAX(B2:B26)-MIN(B2:B26), sensibilité à une faute de saisie de 152 au lieu de 1,52.
- Activité : moyenne 3 960 €, un seul salaire supérieur, médiane 2 000 €, puis 27 800/5=5 560 € et médiane inchangée. Auto-évaluation : 14,5,8, moyenne généralement plus sensible, =SOMME(B2:E2), moyenne 1,45 et étendue 3.
- L'essentiel : 10,9,11, moyenne 3 puis 10, =MOYENNE(C1:C12), moyenne 1,9 et étendue 4. Point Q1–9 : 14 ; 5 ; 8 ; =SOMME(B2:E2) ; 56/5=11,2 et 13 ; 0,0,14,18,18 (somme 50) ; interprétation correcte des deux indicateurs de salaire, cause possible et non certaine ; 29/20=1,45 et 3 ; moyenne en général. Diagrammes interactifs : hauteurs 37,5 ; 100 ; 75 ; 37,5 pour les effectifs 3,8,6,3 ; les cases médianes et les abscisses extrêmes sont cohérentes.

## 4e ch. 12 — Équations (1)

### Erreurs certaines

- **4E12-01 — Deux balances incompatibles avec une même masse x.** `activite.pdf` p. 1 « Les boîtes marquées x ont toutes la même masse, notée x (en g). Chaque balance est en équilibre. » Or la première balance donne x+4=9 soit x=5 ; la seconde donne 3x+2=11 soit x=3. Si toutes les boîtes des deux balances ont la même masse, aucun x ne satisfait les deux égalités. `activite-corrige.pdf` p. 1 Q1 et Q3 confirme respectivement 5 et 3. Corriger l'énoncé : « Les deux balances sont deux situations indépendantes. Sur chaque balance, les boîtes marquées x ont la même masse, notée x (en g). La masse peut être différente d'une balance à l'autre. » Ou utiliser une lettre différente sur chaque balance (et modifier Q4 du corrigé en conséquence). Ne pas modifier les masses déjà dessinées si l'on adopte la première solution.


### Suggestions

- **4E12-02 — Domaine d'arrêt du programme : préciser que zéro est inclus.** `cours.pdf` p. 3 exemple 14, « Attention ! Si la solution n'est pas un nombre entier positif, ce programme ne s'arrête jamais. » Le programme commence à x=0 ; pour une équation de solution 0, le test « répéter jusqu'à ce que » est vrai immédiatement. Le terme « entier positif » peut être compris au sens large (zéro inclus en français), mais dans ce contexte il faut éviter l'ambiguïté : « Si la solution n'est pas un entier naturel (0,1,2,3,…), ce programme ne s'arrête jamais. » L'exemple 5x−3=22 est exact. Ce point est une suggestion de précision terminologique, pas une erreur dans l'exécution montrée. 
- **4E12-03 — Préciser a ≠ 0 pour les équations de type ax = c et ax+b = c.** `cours.pdf` p. 1 « Je divise les deux membres par le nombre devant x. » Idem petit rappel du Point Q4. Préciser dès les titres §2–3 : « ax=c et ax+b=c, avec a non nul » ; « Je divise les deux membres par le coefficient non nul de x. » Par exemple pour 0x+3=3, tous les nombres conviennent ; pour 0x+3=4, aucun. Pas besoin d'introduire ces cas en exercice à ce stade, mais la condition de division est indispensable et doit apparaître dans la méthode. La propriété générale juste, située plus haut, l'indique déjà.
- **4E12-04 — La première valeur qui dépasse 50 n'existe que parmi les essais entiers du programme.** `fiche2.pdf` p. 1 ex. 7a « Quelle est la première valeur de x pour laquelle 3x+5 dépasse 50 ? » ; `corriges.pdf` p. 5 « 53 > 50, donc la première valeur est 16. » Le programme teste bien 0,1,2,… ; parmi les nombres réels, la condition x>15 n'a pas de plus petit élément. Reformuler « Quelle est la première valeur entière testée par le programme pour laquelle 3x+5 dépasse 50 ? » ; corrigé « Le premier entier testé est 16. » La réponse 16 est correcte dans ce contexte.
- **4E12-05 — Justifier l'encadrement à l'aide de l'évolution de l'expression.** `cours.pdf` p. 3 ex. 13 « 20 est entre 17 et 24 : la solution est entre 3 et 4. » ; `corriges.pdf` p. 4 ex. 6c ; `autoeval.pdf` p. 2 Q6 ; Point Q6 et L'essentiel dernier exemple. Les valeurs sont bonnes ; expliquer pourquoi la lecture donne un encadrement : « Quand x augmente, 7x−4 augmente (on multiplie par 7, positif, puis on soustrait toujours 4). Donc la valeur qui donne 20 est entre 3 et 4. » Adapter le coefficient aux autres exemples. Cela ne nécessite pas le vocabulaire formel des fonctions croissantes.
- **4E12-06 — Modèles de vérification.** Le cours §3 et §4 demande une vérification (« Je vérifie en remplaçant x dans l'équation de départ »). `cours.pdf` p. 2 ex. 8–12 et `autoeval.pdf` p. 2 Q4–6 (également Point Q4–6) ne la montrent pas systématiquement. Les solutions sont exactes et une vérification n'est pas logiquement nécessaire après une chaîne de transformations valides ; il serait néanmoins cohérent de montrer la vérification dans les exemples modèles, surtout en problème (par exemple 3×8+2=26 € pour les places de concert).

### Contrôle des réponses

- Cours : balance 3x+2=11 ⇒ x=3 ; 3 solution, 4 non ; exemples 3–10 : 5 ; 5 ; 7 ; −4 ; 3 ; 4,5 ; 3 ; 1/3 ; cahier 3 €, largeur 5 cm ; tableur 7x−4=20 ⇒ 24/7≈3,43 ; programme dit 5. Applications : 5 oui, 4 non ; −5,−6 ; 5,−4 ; 8.
- Fiche 1 : tests oui, non, oui, oui ; balance 2x+3=15, x=6 ; ex3 5 ; −5 ; −2,5 ; −12 ; ex4 7 ; −5 ; 0,3 ; 2/3. Fiche 2 : ex1 6 ; 5 ; −5 ; −1,5 ; 7/9 ; 5 ; ex2 3 ; ex3 12 ; taxi 15 km ; rectangle 7 cm ; ex6 =4*B1-7, 5, 2,5 ; ex7 premier entier testé 16, programme dit 16, solution exacte de l'équation 15. Scratch : boucle et opérateur >50 conformes. Les figures des balances et du rectangle reproduisent les données propres à chaque situation.
- Activité : première balance 5 g, seconde 3 g ; retirer 2 g et diviser 9 g par 3 ; deux équations x+4=9 et 3x+2=11 sont correctes considérées séparément (voir 4E12-01). Auto-évaluation et Point : oui ; 5 ; −4 ; 5 ; 8 € ; entre 2 et 3, x=2,5. L'essentiel : non (7≠8), 5,−7,7,2,50 €,3,5. Les 12 indices et rappels en ligne conduisent aux bons résultats.

## 4e ch. 13 — La droite des milieux

### Erreurs certaines

- **4E13-01 — Une hypothèse du théorème 3 manque dans l'énoncé.** `fiche2.pdf` p. 1 ex. 1 « I est le milieu de [AB] et (d) // (BC) coupe [AC] en J. Démontre que J est le milieu de [AC]. » Le dessin montre (d) par I mais le texte ne dit pas que I appartient à (d) ; une parallèle à (BC) quelconque peut couper [AC] ailleurs qu'au milieu. Le corrigé p. 3 ajoute précisément cette donnée : « La droite (d) passe par I ». Énoncé proposé : « Dans le triangle ABC, I est le milieu de [AB]. La droite (d), parallèle à (BC) et passant par I, coupe [AC] en J. Démontre que J est le milieu de [AC]. » La version web Point Q4 possède déjà toute l'hypothèse ; la conserver.
- **4E13-02 — Pour caractériser un milieu, il manque l'appartenance au côté.** `autoeval.pdf` p. 2 Q3 et Point Q7 : « Le milieu d'un autre côté, et que la droite qui passe par ce milieu et par ce point est parallèle au troisième côté. » Il faut aussi que le point soit l'intersection de cette droite avec le côté dont on veut établir le milieu ; n'importe quel autre point de la parallèle satisfait la condition donnée mais n'est pas le milieu. Le théorème 3 est correctement formulé dans le cours et dans le rappel de Q7. Réponse : « Le milieu d'un premier côté ; la droite passant par ce milieu est parallèle à un deuxième côté, et le point étudié est l'intersection de cette droite avec le troisième côté. » Ou « le point appartient au troisième côté ». 

### Suggestions

- **4E13-03 — Décrire la construction dans le nouveau triangle.** `activite.pdf` p. 1 Q5 : « Dans un nouveau triangle, trace la parallèle à (BC) passant par I. Où coupe-t-elle [AC] ? » Comme c'est un nouveau triangle, suggérer de réintroduire I : « Trace un nouveau triangle ABC. Place I au milieu de [AB], puis trace la parallèle à (BC) passant par I. Où coupe-t-elle [AC] ? » La conclusion du corrigé est exacte.
- **4E13-04 — Distinguer une conjecture obtenue par mesure du résultat démontré.** `activite-corrige.pdf` p. 1 Q3 : « IJ est toujours égal à la moitié de BC. » (Après trois constructions et mesures.) La propriété est vraie, mais les mesures donnent une conjecture, non sa preuve. Reprendre le ton du cours : « Dans nos essais, IJ semble égal à la moitié de BC (aux erreurs de mesure près). Le théorème des milieux, vu dans le cours, établit que IJ = BC/2. » Q5 est une autre conjecture/illustration du théorème 3 ; même distinction si souhaité.
- **4E13-05 — Écrire les données dans les démonstrations modèles en ligne.** Point Q3 : « Dans un triangle, la droite qui passe par les milieux de deux côtés est parallèle au troisième côté : (IJ) // (BC). » Q4 : « Dans un triangle, la droite qui passe par le milieu d'un côté et qui est parallèle à un deuxième côté coupe le troisième en son milieu : J est le milieu de [AC]. » Le rappel Q3 indique pourtant « On commence par citer les données. » Reprendre les rédactions complètes des corrigés F1 ex1 et F2 ex1 : triangle nommé, milieu(x), parallèle et point d'intersection si nécessaire ; « Or, … Donc … ». Q5 : dans la phrase « Or le segment qui joint les milieux de deux côtés mesure la moitié du troisième », ajouter « Dans un triangle » et « du troisième côté » pour avoir une propriété autonome. Conclusions exactes, mais il s'agit d'exercices de rédaction.
- **4E13-06 — Figures de corrigés : montrer les objets dont on parle.** `corriges.pdf` p. 2 ex. 4 « Je calcule le périmètre du triangle IJK » : le dessin étiquette I, J et K mais ne trace pas le triangle IJK. P. 4 ex. 4 « Donc MNPQ est un parallélogramme » : le dessin représente ABCD et la diagonale [AC] ainsi que les quatre lettres, sans tracer MNPQ. Ajouter [IJ],[IK],[JK] à la première figure, puis [MN],[NP],[PQ],[QM] à la deuxième (conserver [AC] en pointillés). La fiche et le cours montrent déjà le parallélogramme intérieur ; les dessins actuels ne sont pas faux, mais rendent les raisonnements moins lisibles.

### Contrôle des réponses

- Les trois théorèmes du cours sont correctement énoncés ; deux milieux ⇒ parallélisme et IJ=BC/2 ; un milieu et parallèle ⇒ troisième milieu. Exemples : 9/2=4,5 cm ; 7/2=3,5 cm ; poutre 7,8/2=3,9 m ; MNPQ parallélogramme par deux côtés opposés parallèles et égaux. Applications : KL=6 cm et (KL)//(FG), RN=5 cm, théorème 3. Figures avec codages distinguant les deux paires de segments égaux ; dans la figure du théorème 3, le milieu J est à démontrer, non codé comme donné.
- Fiche 1 : (IJ)//(BC), (RS)//(MP), 4 cm,6,5 cm,5,4 cm ; triangle IJK côtés 4,5,3 donc périmètre 12 cm. Fiche 2 : J milieu sous hypothèse explicitée en 4E13-01 ; AJ=5,5 cm et IJ=4,5 cm ; théorèmes 2,3,1 ; MNPQ parallélogramme par MN=QP=AC/2 et parallélisme commun avec (AC). Les figures sont cohérentes, à compléter dans deux corrigés selon 4E13-06.
- Activité : conjectures parallélisme et moitié ; 3,9 m ; parallèle coupant le troisième côté en son milieu. Auto-évaluation : théorème 1,5 cm, hypothèses du théorème 3 à compléter (voir 4E13-02), théorème 2, données/propriété/conclusion.
- L'essentiel : parallèles,3,5 cm, J milieu, théorème 1,6 cm. Point Q1–8 : 5 cm, théorème 2, parallèle, J milieu,4,5 cm, théorème 1, hypothèses du théorème 3 (voir 4E13-02), structure de rédaction. Contrôle SVG : A(115;28), B(52;168), C(248;168), I(83,5;98), J(181,5;98), donc exacts milieux, BC 196 unités graphiques et IJ 98. Codages simples/doubles distincts ; pas de codage de J dans la figure où il reste à établir. 

## 4e ch. 14 — Puissances

### Erreurs certaines

- **4E14-01 — La condition a ≠ 0 disparaît du résumé.** `cours.pdf` p. 2 « Je retiens » n°1 : « aⁿ = a × a × … × a (n facteurs) ; a¹ = a ; a⁰ = 1. » P. 1 la définition donne correctement a⁰=1 avec a≠0. Ne pas induire que 0⁰=1 dans ce chapitre. Corriger le résumé : « Pour n entier ≥ 1, aⁿ est le produit de n facteurs égaux à a ; a¹=a ; si a≠0, alors a⁰=1. »


### Suggestions

- **4E14-02 — Formulation du signe : préciser le cas nul.** `cours.pdf` p. 2 « Je retiens » n°4 « Exposant pair : positif ; exposant impair : signe du nombre. » Pour une base nulle et un exposant pair strictement positif, 0²=0. « Positif » au sens large inclut zéro ; pour éviter toute ambiguïté au moment de donner un signe au résultat, préciser le cas nul. Le cours p. 1 formule correctement la règle pour un nombre négatif. Remplacer par « Pour une base strictement négative : exposant pair ⇒ résultat strictement positif ; exposant impair ⇒ résultat strictement négatif. Si a>0, la puissance est positive ; si a=0 et n≥1, elle est nulle. » On peut se limiter à la première phrase pour rester au niveau de la propriété étudiée.
- **4E14-03 — Préciser le domaine des formules de puissances.** `cours.pdf` p. 2 §3 et « Je retiens » : « aᵐ × aⁿ = aᵐ⁺ⁿ » ; « aⁿ × bⁿ = (a × b)ⁿ » ; `corriges.pdf` p. 1 ex. 1 « aⁿ est le produit de n facteurs égaux à a » et ex. 5 « Si n est positif, 10ⁿ s'écrit 1 suivi de n zéros. » Point Q1 rappel : « aⁿ est le produit de n facteurs égaux à a. » Q3 indice 1 : « 10ⁿ s'écrit avec un 1 suivi de n zéros. » La définition initiale indique correctement « entier n≥1 ». Pour les rappels autonomes, conserver « n entier positif (n≥1) » ; ajouter à la règle des produits « m,n entiers ≥1 » (avec extension à l'exposant 0 seulement lorsque les puissances sont définies). Pour les puissances de 10, « n entier naturel » convient aussi pour 10⁰=1. Aucun besoin d'aborder les exposants négatifs à ce stade.
- **4E14-04 — Nommer la base et la portée des parenthèses.** Point Q5 petit rappel « L'exposant porte seulement sur le nombre juste devant lui ». Dans (−2)³ il porte sur toute la base entre parenthèses, idem (5+3)². Reformuler « L'exposant porte sur la base de la puissance. S'il y a des parenthèses, c'est toute l'expression entre parenthèses. Dans 3×2², seul 2 est élevé au carré. » Le cours p. 1 explique convenablement la différence (−3)² et −3².
- **4E14-05 — Modélisation de la feuille pliée.** `activite-corrige.pdf` p. 1 Q5 « À chaque pliage, l'épaisseur double et la surface est divisée par 2. » La surface de la feuille elle-même ne diminue pas ; c'est l'aire apparente (l'aire d'une face plane du paquet dans le modèle idéal) qui est divisée par deux. Et l'empilement idéal ne tient pas compte des plis et de la compression. Écrire « Dans notre modèle, l'épaisseur du paquet double et l'aire d'une face du paquet est divisée par deux à chaque pliage. » Les estimations restent correctes dans le modèle.

### Contrôle des réponses

- Cours : 3,6,12 divisions en 1,2,4 h donc 8,64,4 096 bactéries ; arbre binaire 1,2,4,8,16 ; 4²=16 carrés, 3³=27 cubes (visuels conformes) ; exemples 125,32,−8,9 et −9 ; 10³,10⁶,10⁹ corrects ; 4 500,7 000 000,150 000 000 km ; produits 2⁷,10³,3⁷,10⁶,7⁴,10 000,100 000 ; 8+16=24 et 2⁷=128 ; 35 ; 2¹⁰=1 024. Applications : 81 et −1 ; 5⁸ ; 10 000 ; 26.
- Fiche 1 : 3⁴,(−2)³,7¹,x⁵ ; 16,125,1,1 ; 9,−9,−32,1 ; cube de 3×3×3=27, figure conforme ; 10 000,1 000 000,2 500,600 000 ; 10⁵,10⁹,4×10⁶. Fiche 2 : 2⁸,10⁷,7³,(−3)⁶ ; 10 000,1 000 000 ; faux (18≠81), vrai, vrai ; 17,64,46 ; message 3⁵=243 (en comptant le jour d'envoi initial comme jour 1 et de nouveaux destinataires à chaque transmission).
- Activité : 1,2,4,8,16,32 ; 1 024 épaisseurs après 10 ; 102,4 mm (10,24 cm), 104 857,6 mm (104,8576 m) après 20. Figures de feuillets conformes. Auto-évaluation : 32,−8,1 000 000,3⁶,14.
- L'essentiel : 81,81,10 000,5⁹,2. Point Q1–6 : 32,−8,1 000 000,3⁶,14 ; cycle des unités de 3ⁿ : 3,9,7,1 ; 2027=4×506+3, chiffre 7. Aucun résultat numérique erroné.

## Bilan

6 erreurs certaines (2 ch11, 1 ch12, 2 ch13, 1 ch14). Priorités : définition de la moyenne pondérée, sensibilité de la médiane, cohérence des balances, hypothèses du théorème 3, conditions des puissances. 14 suggestions (1 ch11, 5 ch12, 4 ch13, 4 ch14). Calculs numériques globalement corrects. Aucun défaut de lisibilité générale ; deux dessins de corrigés à compléter.

FIN DU RAPPORT
