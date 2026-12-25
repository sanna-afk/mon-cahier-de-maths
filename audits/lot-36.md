# Lot 36

Date : 25 décembre 2026  
Commit de `main` consulté : `f07b39e2582ab90cf8b8cc7515394a6eb2392d8e`  
Périmètre : mathématiques complémentaires ch. 3 à 6. CONSIGNES.md et SUIVI.md rouverts.

## Fichiers réellement ouverts

Méthode 2 : téléchargement des fichiers de GitHub au SHA exact, ouverture des PDF, extraction du texte page par page, rendu et inspection visuelle des pages.

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `TleC/ch03/` | 3 | 1 | 2 | 7 | 2 | 1 | 1 | 17 |
| `TleC/ch04/` | 2 | 1 | 1 | 10 | 2 | 1 | 1 | 18 |
| `TleC/ch05/` | 2 | 1 | 1 | 9 | 2 | 1 | 1 | 17 |
| `TleC/ch06/` | 2 | 1 | 1 | 9 | 2 | 1 | 1 | 17 |
| Total | 9 | 4 | 5 | 35 | 8 | 4 | 4 | **69** |

**28 PDF, 69 pages** ouvertes, rendues et inspectées. Aucun PDF obligatoire inaccessible.

Rubriques HTML effectivement ouvertes et lues sur le site publié actualisé :

| Chapitre | L'essentiel : exemples lus | Je fais le point : réponses ouvertes |
|---|---|---|
| TleC 3 | [TleC-03-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-03-essentiel), 8 | [TleC-03-point](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-03-point), 8/8 |
| TleC 4 | [TleC-04-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-04-essentiel), 7 | [TleC-04-point](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-04-point), 7/7 |
| TleC 5 | [TleC-05-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-05-essentiel), 7 | [TleC-05-point](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-05-point), 7/7 |
| TleC 6 | [TleC-06-essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-06-essentiel), 7 | [TleC-06-point](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-06-point), 7/7 |

29 exemples, 29 réponses et 29 petits rappels lus ; aucun bouton d'indice distinct observé. Les PDF correspondent au SHA exact ; le SHA de la page HTML publiée n'est pas affiché. Contrôle du contenu HTML au navigateur, sans test exhaustif du rendu à toutes les tailles d'écran.

## Mathématiques complémentaires — chapitre 3 : Statistique à deux variables

### Erreurs certaines

**TLEC03-01 — Coefficient de corrélation non défini si une variable est constante.** `cours.pdf`, p. 1, §2–3 : « a = cov(x ; y) / V(x) » ; « r = cov(x ; y) / (σₓ σᵧ). Ce nombre est toujours compris entre −1 et 1 et il a le signe de a. » Si tous les x sont égaux, V(x)=0 et la formule de a est indéfinie ; si tous les y sont égaux, r est indéfini même si V(x)>0. Exemple x=(1,2,3), y=(4,4,4) : a=0, b=4, mais r=0/0. Écrire dans le §2 « On suppose V(x)>0 » (déjà prévu dans la démonstration p. 2) et dans le §3 « Si les deux variables ont une variance strictement positive, r=... et −1≤r≤1. » À reporter dans la conséquence p. 2 (« c'est-à-dire V(y)(1−r²) » seulement si V(y)>0 ; la formule V(y)−C²/V(x) reste valide pour y constant) et dans « Je retiens ». Ne pas attribuer r=0 aux séries constantes.

### Suggestions

**TLEC03-02 — Préciser ce que mesure une faible corrélation.** `cours.pdf`, p. 1 §3 : « Si r est proche de 0, il n'y a pas de lien affine. Il peut exister un lien d'un autre type. » Remplacer par « Si r est proche de 0, la liaison linéaire est faible ou nulle ; cela n'exclut ni une liaison non linéaire ni une faible tendance linéaire. » Un coefficient faible mais non nul n'implique pas l'absence de liaison. Le rappel sur le nuage de points est déjà pertinent.

**TLEC03-03 — Distinguer une comparaison de modèles d'une sous-estimation réelle.** `corriges.pdf`, p. 4, fiche 2 ex. 3c : « Le premier modèle sous-estime la distance, ce qui serait dangereux. » La valeur réelle à 130 km/h n'est pas fournie. Le calcul 70 m contre 83,8 m est correct ; il démontre seulement que le premier modèle donne environ 14 m de moins que le modèle quadratique. Écrire « Le premier modèle prévoit une distance environ 14 m inférieure à celle du modèle quadratique. Si celui-ci est pertinent, le premier risque de sous-estimer la distance ; les deux valeurs sont des extrapolations. »

**TLEC03-04 — Préciser la grandeur de la loi de Kepler.** `activite.pdf`, p. 1 : « x est la distance moyenne au Soleil (la distance Terre-Soleil vaut 1) » ; `corriges.pdf`, p. 5, fiche 2 ex. 6b : « Le carré de la durée de révolution d'une planète est égal au cube de sa distance moyenne au Soleil, avec les unités choisies. » La « distance moyenne » est une appellation conventionnelle ambiguë, notamment pour l'orbite très excentrique de Halley. Dire « x est le demi-grand axe de l'orbite, exprimé en unités astronomiques (demi-grand axe de l'orbite terrestre ≈ 1 UA) » ; « Le carré de la période de révolution, en années terrestres, est approximativement égal au cube du demi-grand axe, en UA, pour ces corps en orbite autour du Soleil. » Ne pas assimiler a à la moyenne temporelle de la distance. Les calculs restent inchangés.

### Contrôle des réponses

- Activité : x³ arrondis 0,1 ; 0,4 ; 1 ; 3,5 ; 140,9 ; 867,4. y² : 0,1 ; 0,4 ; 1 ; 3,5 ; 140,7 ; 867,3. Uranus : 19,19³≈7066,83, durée ≈84,06 années.
- Cours : G(3;7), C=4,2, V(x)=2, V(y)=9,2, a=2,1,b=0,7,r≈0,979 ; Boyle-Mariotte : ajustement p≈24039,873/V−0,794, modèle 24040/V, à V=50 p≈480,8 hPa. Identité de la moyenne des carrés des écarts vérifiée.
- Fiche 1 : ex. 1 G(5;10), C=8,5,V(x)=5,V(y)=14,5, droite 1,7x+1,5,r≈0,998 ; ex. 2 0,172x+78,94,r≈0,977,83,24 et 99,58 ; ex. 3 A 0,6, B −0,97, C 0,99, D 0,02 (association qualitative cohérente) ; ex. 4 quartet d'Anscombe, quatre nuages qualitativement différents malgré les mêmes paramètres ; ex. 5 0,00971593x−3,06251,r≈0,961, estimation ≈1,31 ; ex. 6 r≈0,956,covariance nulle dans chacun des deux groupes d'âge ; ex. 7 S(a)=2a²−6a+6, min en 1,5, C=1,V(x)=2/3.
- Fiche 2 : ex. 1 ajustement en x² (1,9869z+0,2041), modèle arrondi 2x²+0,2,98,2 ; ex. 2 420/x+1,2,4 € ; ex. 3 affine r≈0,9854, quadratique r≈0,999793, valeurs 70 et 83,8 m ; ex. 4 z≈4,04365x−0,00509, y≈2√x,2,25 m ; ex. 5 60e^(−0,1x)+20, limite 20 ; ex. 6 coefficients ≈0,999859 et −0,02989,r≈1, 76²=5776, cube racine ≈17,94 UA ; ex. 7 0,96x+2,34 et 3,14√x−0,04, prévisions 4,74/4,92 et 26,34/15,66 ; ex. 8 G(2;4), C=5/3,V(x)=2/3, y=2,5x−1, moyenne des écarts au carré 1/2, V(y)=14/3,r²=25/28.
- Applications : G(2;4) ; −4/3,2/3 ; y=−2x+8 ; r=0,75 ; 53 ; corrélation ne prouve pas une causalité.
- Autoévaluation et Je fais le point : G(3;7) ; 1,5x+2 ; r=−0,98 ; pas de déduction causale ; 0,25 et 0,1 ; y=12/x+1,3 ; x² après examen du nuage ; moyenne des carrés des écarts verticaux.
- L'essentiel : G(4;8) ; −2x+13 ; faible corrélation r=0,12 ; pas de déduction causale ; 0,3 ; e^(0,5x+2),e⁴≈54,6 ; 1/x après examen du nuage ; a=1,5,Mmin=1.
- Visuel : nuage de Kepler, point moyen et droite de régression du cours, nuages A–D et quartet d'Anscombe, trois points et ajustement en fiche 2 ex. 8, en accord avec les énoncés ; graphiques de comparaison utiles.

## Mathématiques complémentaires — chapitre 4 : Logarithme népérien

### Erreurs certaines

Aucune erreur certaine relevée.

### Suggestions

**TLEC04-01 — Domaine d'application de l'algorithme de Briggs.** `fiche2.pdf`, p. 1, ex. 6 : « On note r le nombre obtenu en prenant n fois de suite la racine carrée de x. » Le corrigé utilise ln(x), et la fonction prend x,n comme arguments libres. Ajouter « Soit x un réel strictement positif et n un entier naturel. » Le programme et les exemples x=2, n=20 et 60 illustrent correctement la perte de précision liée aux flottants, non un défaut mathématique de l'algorithme.

**TLEC04-02 — Conditionner l'alignement des observations au choix du modèle.** `corriges.pdf`, p. 9, fiche 2 ex. 8c : « Avec ce changement de variable, les points mesurés sont presque alignés : on peut utiliser la droite des moindres carrés pour trouver les coefficients du modèle. » Les points ne sont presque alignés que si les mesures suivent suffisamment bien un modèle logistique. La transformation logit exige en outre 0<p<1 pour les valeurs mesurées. Proposer « Pour les observations telles que 0<p<1, si le modèle logistique est pertinent, les points transformés (t ; ln(p/(1−p))) seront approximativement alignés. On peut alors ajuster une droite pour estimer les coefficients. » Le calcul logit=0,5t−ln(9) est correct.

### Contrôle des réponses

- Activité : ln(2)≈0,6931, ln(3)≈1,0986, ln(6)≈1,7918, ln(4)≈1,3863, ln(12)≈2,4849. Les valeurs 1,38/2,48 proviennent d'une addition de valeurs déjà arrondies ; la vérification plus précise est donnée.
- Cours : réciprocité exp/ln, règles algébriques, dérivée, signe et limites corrects ; 0,9^n≤0,3 donne n≥12 ; dérivée de ln(x²+3) : 2x/(x²+3).
- Fiche 1 : ex. 1 7 ; 9 ; 2,5 ; 3 ; 0 ; 25 ; ex. 2 ln2+ln5,2ln2+ln5,ln2−ln5,2ln5−3ln2 ; ex. 3 ln12,1/e,ln2,e² ; ex. 4 x=2, x=2, {e;e²} ; ex. 5 x≥5ln10,x≥−1,n≥14 ; ex. 6 0 dB/30 dB,+3,0103 dB,q=10¹⁰ ; ex. 7 u_n=200−150(0,85)^n,n≥17, u_n<200 ; ex. 8 T=ln2/ln(1+t/100),35,0 et 14,2 ans, tangente y=x−1, approximation 69,3/t.
- Fiche 2 : ex. 1 5/x−2,3/(3x+1),2xln(x)+x,−e^(−x)/(1+e^(−x)) ; ex. 2 identités exactes ; ex. 3 limites +∞, f′=2(x²−4)/x, min 4−8ln2≈−1,545, deux zéros ; ex. 4 maximum à 400 objets, bénéfice ≈8094,38 € (8090 à la dizaine près), solution sur [9;9,1] ; ex. 5 ln valeurs 7,74,10,28,14,00,17,55,20,88, a≈0,3352,b≈7,8546,r≈0,99985, modèle 2566e^(0,335x),doublement ≈2,07 ans ; ex. 6 Briggs(2,20)≈0,69314741, Briggs(2,60)=0 en précision machine ; ex. 7 minimum −1/e en 1/e, ln(x)≥−1/(ex) ; ex. 8 p(0)=0,1, limite 1, t=2ln9≈4,394, logit=0,5t−ln9.
- Applications : 5,3 ; ln2+2ln5 ; ln5 ; n=13 ; 5/(5x+2) ; 4.
- Autoévaluation et Je fais le point : −3,6 ; 3ln2+ln3 ; ln7 ; n=5 ; 2x/(x²+7) ; minimum atteint en 3 ; y=e^(0,2x+1).
- L'essentiel : 1/4,1/2 ; 2ln3−ln2 ; e^(−2) ; n=7 ; 4/(4x−3) ; maximum atteint en 5 ; 50e^(−0,3x).
- Visuel : courbe de croissance exponentielle, courbes exp et ln symétriques par rapport à y=x, tableaux de variations du cours et du corrigé cohérents ; pas de défaut de lisibilité majeur.

## Mathématiques complémentaires — chapitre 5 : Inférence bayésienne

### Erreurs certaines

**TLEC05-01 — Problème du témoin : exactitude globale insuffisante.** `fiche1.pdf`, p. 1, ex. 7 : « Dans une ville, 85 % des taxis sont de la compagnie Étoile et 15 % de la compagnie Soleil. Un taxi provoque un accident. Un témoin affirme que c'est un taxi Soleil. On sait que ce témoin reconnaît la bonne compagnie dans 80 % des cas. » `corriges.pdf`, p. 4 : « Le témoin se trompe dans 20 % des cas. P(S ∩ T)=0,15 × 0,8=0,12 ; P(E ∩ T)=0,85 × 0,2=0,17 ». La proportion de taxis Soleil parmi ceux qui provoquent des accidents n'est pas nécessairement la proportion dans le parc ; surtout, un taux global de reconnaissance de 80 % ne fournit pas deux vraisemblances conditionnelles. Même avec P(S)=0,15, si P(T|S)=1 et P(T|E)=4/17, l'exactitude globale est 0,15+0,85×13/17=0,8, mais P(S|T)=3/7, différent de 12/29. Corriger l'énoncé : « On modélise le taxi impliqué comme choisi uniformément parmi les taxis de la ville. Pour chacune des deux compagnies, le témoin reconnaît la bonne compagnie avec une probabilité de 0,8. » Le calcul 12/29≈0,414 devient alors justifié.

**TLEC05-02 — Répéter Bayes exige les vraisemblances conditionnelles appropriées.** `autoeval.pdf`, p. 1 Q7 et [Je fais le point, Q7](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-05-point) : « Après un premier test positif, la probabilité d'être malade est 0,5. La sensibilité est 0,9 et la spécificité 0,9. Que devient-elle après un deuxième test positif ? » Réponse PDF p. 2 et web : 0,9. Si les deux résultats sont identiques (T₂=T₁), le deuxième positif ne donne aucune information nouvelle ; la probabilité reste 0,5. Il faut ajouter « Les deux résultats sont indépendants conditionnellement au fait d'être malade, et aussi conditionnellement au fait de ne pas être malade ; les deux tests ont les mêmes caractéristiques. » `L'essentiel`, exemple 7, dit « un deuxième test positif, indépendant du premier » : préciser la même indépendance conditionnelle, qui n'est pas une indépendance marginale. `cours.pdf`, p. 1 §3 et rappel web Q7 : « la probabilité a posteriori devient la nouvelle probabilité a priori ». Ajouter que la nouvelle vraisemblance est calculée sachant les observations précédentes ; elle peut être réutilisée telle quelle seulement sous les hypothèses adéquates. La fiche 2 ex. 3 donne déjà correctement cette indépendance conditionnelle : s'en inspirer. Ne pas confondre P(T₂|M,T₁) avec P(T₂|M).

**TLEC05-03 — Division par zéro possible dans la simulation.** `fiche2.pdf`, p. 1 ex. 6, dernière ligne de la fonction : `return malades / positifs`. Pour n=1, la probabilité qu'aucun résultat ne soit positif vaut 0,8915 ; pour n quelconque fini positif, elle est (0,8915)^n>0. La fonction peut lever ZeroDivisionError, et une valeur prédictive empirique n'est pas définie si aucun test positif n'a été simulé. Remplacer par `return malades / positifs if positifs else None` et expliquer ce cas dans le corrigé p. 7 ; option : effectuer un nouveau lot de simulations. Ne pas retourner artificiellement 0.

**TLEC05-04 — Rapport de vraisemblance et cote : cas où le dénominateur s'annule.** `fiche2.pdf`, p. 1 ex. 8 : « La cote d'un événement H est c(H)=P(H)/P(H̄), avec P(H̄)≠0. On observe un fait F. » puis « k=P_H(F)/P_H̄(F) ». `corriges.pdf`, p. 8 : division des deux formules de Bayes. La condition donnée ne suffit pas : P(H)=0 rend P_H(F) indéfinie, ou P_H̄(F)=0 rend le ratio et la cote a posteriori indéfinis (exemple H=F, P(H)=1/2). Ajouter « On suppose 0<P(H)<1 et P(F|H̄)>0. » Cela garantit aussi P(F)>0 et P(H̄|F)>0. En dehors de ces hypothèses, traiter à part une observation sans faux positif donnant P(H|F)=1 si P(F)>0.

### Suggestions

**TLEC05-05 — Effectif attendu et nombre de suspects réel.** `corriges.pdf`, p. 4 fiche 1 ex. 8 b–c : « Environ 10 innocents ont un ADN qui correspond. Avec le coupable, cela fait environ 11 personnes. » et « Il ne reste que 11 suspects environ ». Le calcul est celui d'un effectif attendu et ne détermine pas le nombre effectif de correspondances ; le résultat bayésien est plus directement établi avec P(I)=999999/1000000, P(C|I)=1/100000, P(C|Ī)=1 dans le modèle choisi. On obtient P(I|C)=999999/1099999≈0,9091. Remplacer « ont » par « on s'attend à ce que ... », « il ne reste que » par « le nombre attendu de correspondances est d'environ 11 ». Conserver l'objectif de l'exercice : ne pas confondre les probabilités conditionnelles inversées.

**TLEC05-06 — Aligner exemple et compétence dans L'essentiel.** [L'essentiel, exemple 4](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-05-essentiel) : titre « Je calcule une valeur prédictive positive. » mais exemple « Sur 2 000 personnes, 19 malades et 1 881 personnes non malades ont un test négatif. Calcule la valeur prédictive négative. » Le résultat 0,99 est exact, mais la tâche présentée n'entraîne pas la compétence annoncée. Sans changer le nom de celle-ci, donner un exemple de VPP (par exemple 81 malades et 19 non malades ont un test positif : 81/100=0,81) ; ou conserver l'exemple de VPN comme deuxième exemple complémentaire.

**TLEC05-07 — Deux conditionnelles inversées peuvent avoir la même valeur.** [Je fais le point Q5](https://sanna-afk.github.io/mon-cahier-de-maths/#TleC-05-point), petit rappel : « P sachant A et P sachant B sont deux nombres différents. » Puis réponse « La probabilité de “gratuit” sachant indésirable n'est pas celle d'indésirable sachant “gratuit”. » Reformuler « P(B|A) et P(A|B) désignent des probabilités conditionnelles différentes ; elles ne sont pas forcément égales et l'une ne permet pas de déduire l'autre sans information supplémentaire. » Exemple de valeurs égales : deux événements indépendants de même probabilité non nulle. Même nuance dans L'essentiel ex. 5 et cours p. 2 : ne pas confondre les deux expressions, même lorsqu'elles ont la même valeur numérique. La réponse « Non » à la possibilité d'en déduire l'une de l'autre reste exacte.

**TLEC05-08 — Conserver la condition dans la notation de l'actualisation.** `corriges.pdf`, p. 6, fiche 2 ex. 3 : « La probabilité a posteriori après le premier test devient la nouvelle probabilité a priori : P(M)=19/217. » puis « Je recommence avec P(M)=0,477. » Employer P(M|T₁)=19/217, puis P(M|T₁∩T₂)≈0,477, ou annoncer explicitement que l'on travaille sous une nouvelle loi conditionnelle. Sous les hypothèses données, les calculs sont bien 18,05/37,85≈0,4769 puis 857,375/956,375≈0,8965 ; le réemploi de valeurs approchées explique 0,897 au corrigé. Privilégier la valeur non arrondie dans le calcul intermédiaire.

### Contrôle des réponses

- Activité : tableau 95/990/1085 et 5/8910/8915, totaux 100/9900/10000 ; P(M|T)=95/1085=19/217≈0,08756 ; avec 50 % de malades, 4750/5250≈0,90476.
- Cours : probabilités totales 0,38 ; fournisseurs P(D)=0,04, P(A|D)=0,3 ; test P(T)=0,235, P(M|T)=0,045/0,235≈0,19149.
- Fiche 1 : ex. 1 arbre 0,2,0,7,0,9 ; P(A∩B)=0,24,P(B)=0,31,P(A|B)≈0,77419, non-indépendance ; ex. 2 2/3 ; ex. 3 0,021 et 5/21,6/21,10/21 ; ex. 4 VPP 19/217≈0,08756, VPN 8910/8915≈0,99944 ; ex. 5 0,9091,0,32258, environ 9,1 % des messages supprimés sont normaux et 70 % du spam reste ; ex. 6 f(x)=0,9x/(0,85x+0,05), f′=0,045/(0,85x+0,05)², seuil x≥1/3 ; ex. 7 12/29 si hypothèses complétées ; ex. 8 999999/1099999≈0,90909.
- Fiche 2 : ex. 1 1/2 puis 2/3 ; ex. 2 4/9,3/9,2/9 puis 0,9/13,4/13 ; ex. 3 après deux positifs ≈0,47688, après trois ≈0,8965 ; ex. 4 2^n/(2^n+1),limite 1,n≥7 ; ex. 5 0,024/0,0246=40/41≈0,97561 ; ex. 6 simulation estime 19/217, sous réserve d'au moins un positif ; ex. 7 a posteriori 3/20,8/20,9/20, prédictive 0,575 ; ex. 8 k=9,5,c=1/99,n=3.
- Applications : 0,3 ; 1/3 ; 0,3 ; 0,17 ; 0,08/0,17≈0,47 ; H plus probable.
- Autoévaluation et Je fais le point : 0,38 ; 0,6 ; P(T|M)=0,9 ; 0,4 ; non ; 3/5 ; 0,9 seulement avec indépendance conditionnelle.
- L'essentiel : 0,5 ; 0,45 ; P(test négatif|non-malade)=0,97 ; 0,99 (VPN) ; non ; 3/4 ; 2/3 sous indépendance conditionnelle.
- Visuel : arbres de probabilités équilibrés et correctement étiquetés, compléments des branches, tableau du dépistage et code Python lisibles ; les problèmes de conditions sont de fond, non de dessin.

## Mathématiques complémentaires — chapitre 6 : Convexité

### Erreurs certaines

Aucune erreur certaine relevée.

### Suggestions

**TLEC06-01 — Signe de la dérivée seconde à la lecture d'un graphe.** `corriges.pdf`, p. 1 fiche 1 ex. 1c : « 0 appartient à l'intervalle où f est concave : f″(0) est négatif. 2 appartient à l'intervalle où f est convexe : f″(2) est positif. » Il s'agit d'une lecture graphique sans expression de f. Indiquer explicitement f″(0)≤0 et f″(2)≥0, sous l'hypothèse que f est deux fois dérivable et possède la convexité observée ; la stricte inégalité ne se déduit pas de la seule convexité (x⁴ en 0). Ce n'est pas une objection au sens large de « positif » : ce sont précisément les symboles non stricts qui évitent l'ambiguïté. Préférer « Le tracé suggère un point d'inflexion en (1 ; 0,5) » à une affirmation exacte purement graphique, sauf si le point est marqué et déclaré exact.

**TLEC06-02 — Hypothèses et ordre de comparaison des courbes de Lorenz.** `cours.pdf`, p. 2 §4 : « On range les personnes d'un pays de la moins riche à la plus riche » ; « L est croissante et convexe sur [0 ; 1] » ; « Plus la courbe est éloignée de la droite d'équation y=x, plus la répartition est inégale. » Ajouter « On suppose que les richesses individuelles (ou les revenus) sont positives ou nulles et que leur total est strictement positif. » Si l'on autorise des richesses négatives, L peut décroître en début de parcours. Pour la comparaison, écrire « Si une courbe est partout au-dessous d'une autre, la répartition correspondante est plus inégale au sens de Lorenz. Quand elles se croisent, cet ordre ne permet pas à lui seul de conclure. » L'ex. 6 utilise correctement B(x)≤A(x) sur [0;1].

**TLEC06-03 — Domaine du modèle de Pareto.** `fiche2.pdf`, p. 1 ex. 8 : « On modélise cette répartition par L(x)=1−(1−x)^a, avec 0≤x<1. » `corriges.pdf`, p. 8 : « L est convexe sur [0 ; 1[. » Pour une courbe de Lorenz, la valeur à 1 est requise par la définition. Ajouter « On prolonge par continuité en x=1 en posant L(1)=1. » Avec 0<a<1, la formule elle-même a une valeur usuelle en 1 et est continue sur [0;1], mais on ne dérive que pour x<1 ; la convexité s'étend à la borne par continuité. Les dérivées et valeurs de a sont correctes.

### Contrôle des réponses

- Activité : A(−1;1),B(2;4), corde y=x+2 ; tangente y=2x−1 ; x²−(2x−1)=(x−1)² ; pour −x², tangente y=−2x+1, différence −(x−1)² ; dérivées secondes 2 et −2.
- Cours : critères cordes/tangentes et f″≥0/≤0, exemple f″=6x−6,I(1;0), tangente y=−3x+3 ; e^x≥x+1 ; L(x)=x²,L(0,5)=0,25.
- Fiche 1 : ex. 1 concave puis convexe, (1;0,5) ; ex. 2 12x²+2>0,−4e^(2x)<0,6x+12 change de signe en −2,−1/x²<0 ; ex. 3 8≤f(3)≤11 ; ex. 4 6x−12,I(2;3), tangente y=−3x+9 ; ex. 5 f′=(1−x)e^(−x), f″=(x−2)e^(−x),I(2;2e^(−2)) ; ex. 6 12x² sans changement de signe, g″=12(x²−1) change de signe en ±1 ; ex. 7 C′=3x²−12x+15>0,C″=6x−12, minimum du coût marginal à 2 t, 3000 €/t ; ex. 8 p′=0,5p(1−p),p″=0,5p′(1−2p), maximum de p′ à 2ln9≈4,4 jours.
- Fiche 2 : ex. 1 ln(x)≤x−1,√x≤(x+1)/2,x³≥3x−2 sur les domaines indiqués ; ex. 2 min 3−3ln3 atteint en ln3 ; ex. 3 inégalité de convexité du milieu d'une corde, puis √(xy)≤(x+y)/2 ; ex. 4 cumuls 0,08,0,20,0,37,0,60, les 20 % les plus riches ont 40 % des revenus ; ex. 5 oui, non, oui ; ex. 6 B≤A, 36 % et 48,8 % pour les 20 % les plus riches ; ex. 7 h′=0,3t(10−t),h″=−0,6t+3, t=5, vitesse maximale 7,5 cm/semaine, hauteur 30 cm ; ex. 8 a=ln(0,8)/ln(0,2)≈0,13865, part des 1 % les plus riches 0,01^a≈0,528, L′=a(1−x)^(a−1),L″=a(1−a)(1−x)^(a−2)>0.
- Applications : f″=6 ; I(−3;54) ; f(3)≤14 ; inflexion en x=5 seulement ; 12,5 % ; 9e^(−3x)>0.
- Autoévaluation et Je fais le point : 12x−2 ; [2;+∞[ ; I(1;−2) ; f(5)≥11 ; e^x≥ex (e multiplié par x) ; 30 % ; maximum de la dérivée au point d'inflexion.
- L'essentiel : 9e^(3x)+10 ; concave sur [3;+∞[ ; I(−2;17) ; f(4)≤10 ; ln(x)≤x−1 ; 18 %/82 % ; vitesse d'augmentation décroissante.
- Visuel : parabole de l'activité avec corde et tangente correctes, courbes convexe/concave du cours, point d'inflexion du polynôme, courbe de Lorenz, aide graphique ex. 1 et milieu d'une corde, courbe polygonale du revenu passant par les cumuls attendus, cohérents. Pas d'illisibilité majeure détectée.

## Bilan du lot

- **5 erreurs certaines** : TLEC03-01 et TLEC05-01 à 04. Les probabilités conditionnelles exigent une attention prioritaire, notamment l'indépendance conditionnelle de deux tests et la différence entre un taux global de reconnaissance et des taux par catégorie.
- **12 suggestions** : trois TleC 3, deux TleC 4, quatre TleC 5, trois TleC 6.
- Les calculs numériques sont dans l'ensemble fiables ; les erreurs les plus importantes portent sur des hypothèses mathématiques manquantes, une division par zéro dans un programme et les conditions d'existence de paramètres. Rectifier également l'exemple de VPN sous le titre VPP.
- Les corrections du site sont à réaliser après examen du rapport par Claude ; cet audit ne modifie aucun fichier du site.

FIN DU RAPPORT
