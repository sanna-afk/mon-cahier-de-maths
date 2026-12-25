# Lot 21

Date : 25/12/2026 — commit de `main` lu : `c6b934a360f14a681cc9f06f2133ad3bb9f8c950`.

Seconde, chapitres 1 à 4 : multiples, diviseurs, parité ; nombres réels et intervalles ; vecteurs, translations et sommes ; puissances et racines carrées.

## Fichiers réellement ouverts

Les chemins ci-dessous sont relatifs à `main`, au SHA indiqué. Les nombres sont les nombres de pages effectivement lues.

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total pages |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 2de/ch01/ | 5 | 1 | 2 | 10 | 2 | 1 | 1 | 22 |
| 2de/ch02/ | 4 | 1 | 1 | 9 | 2 | 1 | 1 | 19 |
| 2de/ch03/ | 3 | 1 | 1 | 9 | 2 | 1 | 1 | 18 |
| 2de/ch04/ | 4 | 1 | 2 | 11 | 2 | 1 | 1 | 22 |
| **Total** | **16** | **4** | **6** | **39** | **8** | **4** | **4** | **81** |

**Méthode 3** : véritables PDF récupérés par le connecteur GitHub, décodés et ouverts localement ; concordance des 28 identifiants de blobs Git avec le SHA de main ci-dessus vérifiée avant l'audit. Texte page par page (extraction de mise en page) et rendu des pages comportant des figures, avec vérification visuelle des notations et des dessins. Recalcul indépendant des résultats, développements, suites de valeurs des programmes Python et constructions sur quadrillage. Les 28 PDF (81 pages) ont été accessibles.

**Méthode 1 pour les rubriques en ligne** : navigation sur le site effectivement publié le 25/12/2026 ; 4 pages « L'essentiel » (12 + 7 + 7 + 8 = 34 exemples) et 4 pages « Je fais le point » (12 + 7 + 7 + 8 = 34 questions). Les 34 boutons de réponse ont été ouverts, avec tous leurs petits rappels ; contrôle également des 34 renvois affichés en choisissant « À revoir », puis effacement uniquement des réponses de test (état initial de chaque chapitre : zéro réponse). Aucun indice distinct supplémentaire n'était proposé. Le SHA identifie les PDF ; le site en ligne a été lu directement, sans prétendre attester son SHA de déploiement.

- ch. 1 : [L'essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#2de-01-essentiel) · [Je fais le point](https://sanna-afk.github.io/mon-cahier-de-maths/#2de-01-point)
- ch. 2 : [L'essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#2de-02-essentiel) · [Je fais le point](https://sanna-afk.github.io/mon-cahier-de-maths/#2de-02-point)
- ch. 3 : [L'essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#2de-03-essentiel) · [Je fais le point](https://sanna-afk.github.io/mon-cahier-de-maths/#2de-03-point)
- ch. 4 : [L'essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#2de-04-essentiel) · [Je fais le point](https://sanna-afk.github.io/mon-cahier-de-maths/#2de-04-point)

CONSIGNES.md et SUIVI.md relus avant le lot. Aucun document du site modifié.

## 2de ch. 1 — Multiples, diviseurs, parité

### Erreurs certaines

Aucune erreur certaine relevée.

### Suggestions

Aucune.

### Contrôle des réponses

- Activité p. 1 et corrigé p. 1 : 7 et 9 sont bien représentés par 7 et 9 points, respectivement 3 et 4 paires plus un point. Leur somme vaut 16, soit 8 paires. Pour deux impairs, (2k+1)+(2m+1)=2(k+m+1) ; contre-exemple à la somme toujours multiple de 6 : 3+6=9.
- Cours, p. 1–5 : 91=7×13, 96<100<104, −45=−5×9, 0=0×17 ; 7035=7000+35 ; 38=2×19, 57=2×28+1 ; (2k+1)²=2(2k²+2k)+1 ; un multiple de 12 est un multiple de 4. PGCD(84,126)=42, donc 84/126=2/3 ; PGCD(90,126)=18, donnant 5 et 7 par lot. Contrapositions, négations, traitement des cas et exemples Python cohérents (division 6/2 donnant 3.0, concaténation "7"+"7" donnant "77"). Applications 1–6 : ∉, ∈, ∈ ; 221=17×13, 210<221<225 ; 10(k+p) ; 2/3 ; 3+5=8 ; 0,9,18,27,36,45.
- Fiche 1, ex. 1–9 : ∉,∈,∈,∉,∈,∉ ; 84=12×7, 195=15×13, −72=9×(−8), zéro multiple de 11 ; oui/non/oui/non pour 156,230,1001,500 (156=13×12, 225<230<234, 1001=91×11, 495<500<510) ; 289,1008,210/245/280/315 ; diviseurs positifs de 72 : 1,2,3,4,6,8,9,12,18,24,36,72 ; décompositions 6×12 et 8×9 (et inverses) ; 26×101,15×102,7×99 ; 5(k+p),5(k−p) ; vrai/faux/faux, contre-exemples 8 et 12 ; n+(n+1)+(n+2)=3(n+1), quatre consécutifs donnent par exemple 1+2+3+4=10.
- Fiche 2, ex. 1–8 : k=23,37,−6,−5 ; pair/impair/impair/pair ; 2(k+p+1), 2(k+p)+1 ; 4k² ; n(n+1) pair, n²+n+1 impair ; 3/4,4/7,11/7,−2/3 ; 2/3,2/9,10/9 ; 8 lots impossibles, 12 lots de 12 pommes et 9 poires possibles, maximum 36 lots de 4 pommes et 3 poires.
- Fiche 2, ex. 9–16 : 8,14 et sortie paire ; boucle des multiples de 12 jusqu'à 60 (0,12,24,36,48,60) ; réciproques fausse/fausse/vraie et contrapositives vraies ; négations x≥3, x<1 ou x>5, au moins une valeur n'est pas 15, tout réel x vérifie x²≠−1 ; restes 0,1,1 pour le carré modulo 3 ; (x−1)(y−1), contraposée par x=1 ou y=1 ; résultats Python 9 (int),2.0 (float),True (bool),"45" (str),3 (int),9 (int) ; conversion int(annee), résultat 15.
- Autoévaluation (12 réponses, identiques aux questions du point en ligne) : −7∉ℕ, −7∈ℤ,20/5=4∈ℕ ; 187=17×11 mais 180<187<192 ; 9(k+p) ; contre-exemple 6 ; n+3=2(k+2) ; 70/105=2/3 ; m=24 (32>30) ; réciproque fausse avec 12, contraposée vraie ; x≤7 et il existe un multiple de 3 pair ; n(n+7) pair dans les deux cas ; si x≤12 et y≤8 alors x+y≤20 ; int,float,str,bool (False).
- L'essentiel, 12 exemples : 9∈ℕ, −12∉ℕ, −18/6=−3∈ℤ ; 247=19×13 et 240<247<255 ; 6k+3p=3(2k+p) ; 15 contre-exemple ; n+7=2(k+3)+1 ; 84/126=2/3 ; m=45 car 54>50 ; réciproque fausse avec 3, contraposée x≤2⇒x≤5 vraie ; x<2 ou x≥9 ; n(5n+3) pair car si n=2k+1, 5n+3=2(5k+4) ; 3n+1=2(3k+2) pour n impair ; "36" et 9. Renvois vers les exercices 1–9 de la fiche 1 et 1–16 de la fiche 2 pertinents. Petits rappels du point vérifiés.

## 2de ch. 2 — Nombres réels et intervalles

### Erreurs certaines

Aucune erreur certaine relevée.

### Suggestions

Aucune.

### Contrôle des réponses

- Activité : le carré incliné dans le carré 2×2 a bien quatre demi-carrés pour aire totale 2 ; 1,4²=1,96 et 1,5²=2,25 ; 1,41²=1,9881, 1,42²=2,0164. Le dernier chiffre du carré de 1,414213562 est 4 ; carrés des derniers chiffres 1 à 9 : 1,4,9,6,5,6,9,4,1. L'argument de l'écriture décimale finie de √2 est correct après suppression des éventuels zéros terminaux.
- Cours : emboîtement ℕ⊂ℤ⊂𝔻⊂ℚ⊂ℝ (diagramme p. 1 bien étiqueté) ; −3,7=−37/10,3/8=0,375 ; contradiction 10ⁿ=3a pour 1/3 ; parité de p et q dans la preuve de l'irrationalité de √2. Droite p. 2 : A=−2,5, B=−0,5, C=√2 (~1,414), D=2,25 correctement placés. |−5|=5, |3,2|=3,2, |0|=0 ; ±4. Tableau de huit intervalles p. 3 : crochets inclus/exclus et demi-droites corrects ; I∩J=]2;4], I∪J=[−1;6] ; dessins concordants. 1,41<√2<1,42 ; 3,141<π<3,142 ; 2/7≈0,29 au centième ; 4,3×2,7=11,61≈12 m² (2 chiffres significatifs). balayage(2)=(1.41,1.42).
- Applications 1–6 : ℤ,ℚ,𝔻 ; 2×10ⁿ ne peut être multiple de 3 ; ]−1;6], [3;+∞[ ; [3;5[, [0;8] (dessin vérifié) ; 1,7²=2,89,1,8²=3,24 donc 1,7<√3<1,8 ; ±7.
- Fiche 1, ex. 1–9 : ℤ,𝔻,ℕ,ℝ,ℕ,ℚ,𝔻,ℝ ; V/F/V ; 7/10,−1245/100,75/100,875/1000,175/100,−44/100 ; 10ⁿ=9a impossible ; 4/3−1=1/3 ; si 1+√2 ou √2/2 rationnel, √2 rationnel par soustraction de 1 ou multiplication par 2 ; A=−1,5, B=−0,25, C=0,75, D=2,5, F=−1,75, G=1,25 (énoncé et corrigé bien gradués) ; 6 ; 4,5 ; 0 ; 1,5 ; 5 ; √2 ; ±5, entiers de −3 à 3, aucune valeur absolue négative.
- Fiche 2, ex. 1–5 : [2;7],]−1;4],[3;+∞[, ]−∞;−2[, ]0;1[, ]−∞;5,5] ; −3≤x<2, x>4, x≤1, −2<x<5 (crochets et sens vérifiés p. 5 du corrigé) ; ∈,∉,∈,∉,∉,∉ ; −2 à 3, −2 à 1, aucun ; [1;3] et [−2;6] ; ]0;4] et ℝ ; ∅ et [−5;−1[∪[2;4] (dessins p. 6).
- Fiche 2, ex. 6–10 : 2,23<√5<2,24, arrondi 2,24 ; 3,14<22/7<3,15, arrondi 3,14 ; 9,86<π²<9,87, arrondi 9,87 ; 2<√7<3, 6,76<7<7,29, 6,9696<7<7,0225 donc 2,64<√7<2,65 ; 6,4×3,7=23,68≈24 m² ; test x>=−2 and x<5, puis x<=3 ; balayage(0) teste 1,2,3,4 et renvoie (3.0,4.0), balayage(1)=(3.1,3.2) car 9,61<10<10,24.
- Autoévaluation et point en ligne (7 questions) : ℤ,𝔻,ℚ,ℝ ; si 1/6 décimal, son double 1/3 décimal, contradiction ; 8 et 7 ; [−4;1[, ]6;+∞[ ; ]0;2], [−3;5] ; 5,76<6<6,25 donc 2,4<√6<2,5 ; k=5 et 4<√20<5.
- L'essentiel (7 exemples) : ℕ,𝔻,ℚ,ℝ pour 3,−0,7,5/6,√3 ; irrationalité de √2+1 par soustraction ; 5,4 et 8 ; ]2;7], ]−∞;−3] ; [−2;1[, [−5;4] ; 10,89<11<11,56 donc 3,3<√11<3,4 ; k=8 et 7<√60<8. Renvois et rappels appropriés.

## 2de ch. 3 — Vecteurs : translations et sommes

### Erreurs certaines

Aucune erreur certaine relevée ; calculs vectoriels et figures corrects.

### Suggestions

**2DE03-01 — `2de/ch03/activite-corrige.pdf`, p. 1, encadré « À retenir ».**
- Citation exacte : « Un vecteur est défini par une direction, un sens et une longueur. »
- Pourquoi : la phrase vise à juste titre les déplacements non nuls de l'activité, mais le cours (p. 3) traite ensuite le vecteur nul, qui n'a pas de direction ni de sens déterminés. Le cours p. 1 et le petit rappel en ligne de la Q2 précisent déjà « non nul ».
- Proposition : « Un vecteur non nul est défini par une direction, un sens et une longueur. » On peut également préciser, lors de la définition de la translation p. 1 du cours, que si A=B, la translation de vecteur nul ne déplace aucun point. Il s'agit d'une harmonisation, pas d'une erreur dans les constructions de l'activité.

### Contrôle des réponses

Dans cette section, les paires de lettres désignent des vecteurs, sauf quand il est explicitement question de longueurs.

- Activité et corrigé : sur le quadrillage AB=(4,1), CD=(4,1), DC=(−4,−1), BE=(2,3), AE=(6,4). Points et flèches correctement disposés ; ABDC parallélogramme.
- Cours, p. 1–3 : triangle AEF translaté vers BGH, effectivement AE/ BG et AF/BH de mêmes déplacements ; dans l'ex. 2, AB=CD ; trois représentants AB=CD=EF (3 carreaux à droite, 1 vers le haut) ; DC=AB=CE dans l'ex. 3 donc C milieu de [DE]. Chasles AB+BC=AC ; exemple 4 : somme des déplacements (4,1) et (2,3) = (6,4) ; ex. 5 : parallélogramme et diagonale AD cohérents. AB+AC=AD si ABDC est un parallélogramme ; opposés et commutativité corrects. Applications : DC, BC ; MNTS ; AE, KM ; PR ; IF, vecteur nul ; MN=QP donc MNPQ parallélogramme éventuellement aplati.
- Fiche 1, ex. 1–4 : H,K,F,J ; translation du triangle ABC par (5,1) correctement construite dans le corrigé, ABFE parallélogramme ; BF,CG,EI (entre autres), AF=FK, BG et GB opposés ; lecture des flèches u=(2,1), a=(2,1), b=(−2,−1), c=(1,2), d=(4,2) : direction a,b,d ; direction et sens a,d ; norme a,b,c (√5) ; égalité a.
- Fiche 1, ex. 5–8 : F/V/V/V (AB≠CD, AD=BC, BA=CD, normes égales) ; DC=AB=FE ; DC=AB=CE ; EC=AB=CD, C milieu de [DE]. Dessins de parallélogrammes et symétries vérifiés : ordre des sommets et segments cohérents.
- Fiche 2, ex. 1–4 : (4,1)+(1,−3)=(5,−2), ordre indifférent, flèches correctes ; les trois sommes du deuxième dessin sont respectivement (4,3),(5,1),(2,4) sur la grille et les diagonales du corrigé correspondent ; AG, AF, AG, EB pour le pavage ; forces (3,0)+(1,3)=(4,3), norme 5 carreaux donc 50 N ; triangle OHS du corrigé correctement construit.
- Fiche 2, ex. 5–10 : AD, NP, EK, RU ; vecteur nul, AD, PN, AB ; AD, vecteur nul, DB ; AC+BD=AD+(BD+DC)=AD+BC ; OA+OC=OB+OD=0 ; BM=AC et NB=AC donc B milieu de [MN], figure de M,N correcte.
- Autoévaluation et point en ligne, 7 questions : D ; même direction et norme, sens contraires ; HG et FG ; AB=DC ; AC ; RT ; MP. Rappels et renvois aux bonnes fiches cohérents.
- L'essentiel, 7 exemples : G ; AM de norme moitié de celle de AB, même direction et sens ; MQ et NM ; DC=FE ; SU ; AD ; GF.

## 2de ch. 4 — Puissances et racines carrées

### Erreurs certaines

Aucune erreur certaine relevée.

### Suggestions

**2DE04-01 — `2de/ch04/cours.pdf`, p. 2, démonstration de la racine carrée d'un produit.**
- Citation exacte (colonne « J'explique », deuxième ligne) : « J'utilise la règle du même exposant. »
- Pourquoi : le résultat √(ab)=√a×√b est correct pour a,b≥0, mais la règle du même exposant telle qu'énoncée p. 1 porte sur deux réels non nuls. Si a=0 ou b=0 la propriété reste vraie ; la preuve peut le montrer directement. Ce n'est pas une erreur de résultat.
- Proposition : remplacer la justification de cette ligne par « Je développe le carré du produit : (√a×√b)²=(√a×√b)×(√a×√b)=(√a)²×(√b)², y compris si l'un des facteurs est nul. » Autre possibilité : traiter le cas a=0 ou b=0 au début, puis appliquer la preuve existante aux réels strictement positifs.

### Contrôle des réponses

- Activité et corrigé : 0,2 ; 0,4 ; 0,8 mm ; 0,1×2¹⁰=102,4 mm ; 0,1×2¹³=819,2 mm<1 m et 0,1×2¹⁴=1638,4 mm>1 m, seuil 14 ; 8 ; 4 ; 2 ; 1 ; 0,5 ; 0,25 ; √9+√16=7 contre √(9+16)=5 ; √4×√25=√100=10.
- Cours : 2⁻³=1/8,10⁻²=0,01,5⁻¹=0,2 ; (−3)²=9,−3²=−9 ; 3⁵×3⁻²=3³=27 ; 7²/7⁶=7⁻⁴ ; (2³)⁴=2¹² ; 2⁴×5⁴=10⁴ ; (a³b)²/(a⁴b⁵)=a²b⁻³ ; √(−7)²=7, (√5)²=5, (3√2)²=18 ; √72=6√2,√12+√27=5√3 ; √50/√2=5,1/√2=√2/2. seuil(2,1000)=10 ; ordre de grandeur 2³⁰×0,1 mm≈100 km (valeur exacte du modèle ~107,374 km). Applications : 1/16,25,−25 ; 3³,2⁻¹⁰ ; a³ ; 3√7,10√2 ; 7√3 ; 5⁵=3125.
- Fiche 1, ex. 1–6 : 32,1/25,81,−81,1,0,001,1/4,−8 ; 3⁹,7⁻⁴,5⁵,2⁻⁴,10⁸,6⁻³,6⁵,20⁻² ; F/F/V/V ; 2³×3³,2⁴×3⁴,2⁶×3⁻²,2×3³ ; a⁻²,a⁶b³,a³b⁻³,a ; 2^(n+3)−2^n=7×2^n.
- Fiche 1, ex. 7–9 : 1,5×10¹¹/(3×10⁸)=500 s, soit 8 min 20 s ; while 3**n<=100, n=5 (243), et jusqu'à un million n=13 (3¹²=531441,3¹³=1594323) ; h=0,8^n m, while 0.8**n>=0.1, seuil 11 (0,8¹⁰≈0,1074,0,8¹¹≈0,0859).
- Fiche 2, ex. 1–7 : 9 ; 7 ; 5 ; 4 ; 0,3 ; 45 ; 4,6,3,3/5 ; 2√5,3√5,7√2,10√3 ; F/V/F/V ; 6√3,5√2,−√3,√5 ; 2+3√2,−3+√5,1 ; √5/5,2√3,5√2.
- Fiche 2, ex. 8–12 : rectangle de côtés √27=3√3 et √12=2√3, périmètre 10√3 cm, aire 18 cm² ; carré dessiné avec diagonale AC correcte, c√2 et 10 cm pour c=5√2 ; (√a+√b)²=a+b+2√(ab)>a+b donc √a+√b>√(a+b) pour a,b>0 ; 398×0,0021/19,7≈0,04 donc choix 0,042 (valeur ~0,04243) ; 70×60×24×365×80=2 943 360 000, ordre de grandeur 3 milliards.
- Autoévaluation et point en ligne, 8 questions : 1/9,16,−16 ; 5⁻⁴,7¹⁰,8⁶ ; a⁴ ; n=3 (64>50) ; 10,9 ; 5√7 ; 4√3−3,2√3/3 ; environ 1000 (valeur exacte 1015,74). Portée de la barre radicale sur (−9)² vérifiée graphiquement dans le PDF et dans le rendu HTML. Petits rappels corrects dans les exercices ; renvois pertinents.
- L'essentiel, 8 exemples : 1/8,25,−25 ; 3⁷,10⁻¹²,10⁴ ; b² ; n=5 (243>200) ; 9,6 ; 3√3 ; 5+2√5,3√5/5 ; 6000/0,3=20 000, ordre de grandeur pertinent pour 6120/0,31.

## Bilan du lot

- 4 chapitres, 28 PDF, 81 pages, 8 rubriques du site et 34 réponses en ligne ouvertes, avec rappels et renvois.
- **0 erreur certaine ; 2 suggestions** (ch. 3 et 4).
- Figures observées : paquets de points, carré incliné, ensembles emboîtés, droites graduées et intervalles, figures de translation, pavages et constructions vectorielles, rectangle et diagonale du carré. Aucun problème de figure signalé.
- Aucun fichier indisponible.

FIN DU RAPPORT
