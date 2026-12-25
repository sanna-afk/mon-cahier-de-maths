# Lot 18

Date : 25/12/2026 — 3e, chapitres 4 à 7.
Commit de `main` lu : `311bfa2ec2caefa7e601ea8e767156dd44e7cbd5` (inchangé lors du contrôle avant dépôt).
Consignes et suivi relus dans `audits-chatgpt` avant l'audit. Les corrections déjà recensées ne sont pas resignalées.

## Fichiers réellement ouverts

Méthode 3 : connecteur GitHub, au SHA indiqué ; décodage des contenus base64 en PDF, contrôle des SHA de blobs, extraction de texte et rendu visuel des **62 pages** (racines, exposants, tableaux, figures, légendes, codages et proportions). Toutes les pages ont été ouvertes ; aucune figure PDF n'est en attente.

| Dossier | cours.pdf | fiche1.pdf | fiche2.pdf | corriges.pdf | autoeval.pdf | activite.pdf | activite-corrige.pdf | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `3e/ch04/` | 4 | 1 | 1 | 6 | 2 | 1 | 1 | 16 |
| `3e/ch05/` | 2 | 1 | 1 | 5 | 2 | 1 | 1 | 13 |
| `3e/ch06/` | 4 | 1 | 2 | 6 | 2 | 1 | 1 | 17 |
| `3e/ch07/` | 3 | 1 | 1 | 7 | 2 | 1 | 1 | 16 |
| Total (28 PDF) | 13 | 4 | 5 | 24 | 8 | 4 | 4 | 62 |

Site publié consulté dans le navigateur, méthode 1 pour les rubriques interactives :

| Chapitre | L'essentiel | Je fais le point | Réponses ouvertes | Indices distincts proposés |
|---|---|---|---:|---:|
| 4 | [Essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#3e-04-essentiel) | [Point](https://sanna-afk.github.io/mon-cahier-de-maths/#3e-04-point) | 7/7 | 0 |
| 5 | [Essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#3e-05-essentiel) | [Point](https://sanna-afk.github.io/mon-cahier-de-maths/#3e-05-point) | 4/4 | 0 |
| 6 | [Essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#3e-06-essentiel) | [Point](https://sanna-afk.github.io/mon-cahier-de-maths/#3e-06-point) | 9/9 | 0 |
| 7 | [Essentiel](https://sanna-afk.github.io/mon-cahier-de-maths/#3e-07-essentiel) | [Point](https://sanna-afk.github.io/mon-cahier-de-maths/#3e-07-point) | 6/6 | 0 |

Les 26 réponses et leurs petits rappels disponibles ont été affichés ; aucun bouton d'indice distinct n'était proposé dans ces quatre séries. Les figures en ligne ont été contrôlées à partir des libellés, positions et géométrie des SVG visibles (triangles, graduations, barres et histogrammes). Les rubriques web ont été lues dans leur version effectivement publiée, dont le SHA de déploiement n'est pas attesté par le navigateur ; elles sont cohérentes avec les PDF au SHA cité, sauf remarque ci-dessous. Pas de test des fonctions étrangères à l'audit mathématique (impression, mémorisation du bilan, compatibilité tous écrans).

## 3e — Chapitre 4 : Calcul littéral

### Erreurs certaines

**3E04-01 — Hypothèse entière manquante dans la preuve de divisibilité.**
- Sources : `3e/ch04/autoeval.pdf`, p. 1, question 5 (et p. 2, corrigé 5) ; [Je fais le point](https://sanna-afk.github.io/mon-cahier-de-maths/#3e-04-point), question 5.
- Énoncé exact : « Prouve que (n + 1)² − (n − 1)² est un multiple de 4. »
- Le corrigé PDF conclut : « La différence vaut 4n : c'est bien un multiple de 4. »
- Le calcul de la différence est juste, mais la conclusion demande que n soit entier. Ce n'est pas indiqué dans l'énoncé, contrairement à la question 6 suivante et à la fiche 2, ex. 6. Pour n = 1/2, la différence vaut (1,5)² − (−0,5)² = 2, qui n'est pas un multiple entier de 4. Il s'agit d'une hypothèse nécessaire à la propriété, pas du choix entre entiers naturels et relatifs.
- Correction proposée (PDF et web) : « n est un nombre entier. Prouve que (n + 1)² − (n − 1)² est un multiple de 4. » Dans le corrigé, conclure « Comme n est entier, 4n est un multiple de 4. »

### Suggestions

Aucune.

### Contrôle des réponses

- Activité p. 1 : 4(x+5)=4x+20 ; (x+2)(x+3)=x²+5x+6 ; à x=10, 12×13=156, et 100+50+6=156. Le découpage du corrigé correspond aux quatre surfaces x², 3x, 2x, 6.
- Cours p. 1–2 : exemples 1 à 8 : 11x ; 15x ; 8x² ; 2x²+7x ; 3x+12 ; −10x+6 ; 2x²+7x ; 10−3x (7×13=91). Ex. 9 à 17 : x²+8x+15 ; 2x²+7x−4 ; x²+6x+9 ; x²−25 ; 5(x+3) ; 2x(3x−2) ; (x+1)(3x−1) ; (x−3)(x+3) ; (2x−5)(2x+5).
- Cours p. 3 : somme des trois entiers = 3(n+1) ; programme = 4(x+1) ; simplification par k non nul, cas du produit nul et impossibilité d'un inverse de 0 cohérents. Applications p. 4 : 12x−18 et −5x−20 ; x²+5x−14 et 9x²+6x+1 ; 8(x+3) et (x−7)(x+7) ; n+2n=3n.
- Fiche 1, ex. 1 : 8x, 6a, 6x+2, 3x²+4x, 6x, x². Ex. 2 : −3y+6, 12x², −10a, 3x²+x−4. Ex. 3 : 3x+12, 10x−5, −2x−12, x²+3x, 8x²−20x, −3x+7. Ex. 4 : 5x+7, 6x−14, x²−x+12. Ex. 5 : x²+7x+10, x²−x−12, 2x²+7x+3, x²−7x+6. Ex. 6 : 6x²+11x−10, x²+8x+16, 4x²−12x+9, −x²+3x+10. Ex. 7 : 2x²+7x+3 ; à x=2, 25 de deux façons.
- Fiche 2, ex. 1 : 4(x+3), 7(x−3), x(3x+5), 5x(2x−3), 3(2a+3), 4x(2x+1). Ex. 2 : (x+2)(4x+3), 8(2x−1). Ex. 3 : (x−4)(x+4), (x−7)(x+7), (3x−2)(3x+2), (5−x)(5+x). Ex. 4–9 : 2n+1 impair ; programme 2x ; différence 2n+1 ; produit de deux entiers consécutifs pair ; deux angles obtus auraient une somme >180° ; a=bq et c=dq donnent ad=bdq=bc. Tous les résultats du corrigé concordent.
- L'essentiel : −3x²+5x ; −12x+8 ; x²−3x−10 ; 5x(2x−3) et (x−9)(x+9) ; somme de deux pairs = 2(n+p) ; n²+5n pair pour n entier ; N+1 contredit l'existence d'un plus grand entier.
- Autoévaluation PDF et web : 2x²−3x ; −6x+15 ; x²+x−12 ; 3x(2x+3) et (x−6)(x+6) ; 4n (voir 3E04-01) ; n(n+3) pair ; angle droit et angle obtus ont ensemble une somme >180°.

## 3e — Chapitre 5 : Théorème de Pythagore

### Erreurs certaines

Aucune.

### Suggestions

**3E05-01 — Expliciter la suffisance de la diagonale de 100 cm.**
- Source : `3e/ch05/corriges.pdf`, p. 5, fiche 2, ex. 6 « Le menuisier », partie « Longueur de la diagonale ».
- Phrase exacte : « La diagonale doit mesurer 100 cm. »
- Le calcul montre bien qu'un coin droit impose une diagonale de 100 cm. Le corrigé explicite déjà l'égalité des côtés opposés et la propriété du parallélogramme dans la partie avec 99 cm (correction déjà recensée dans SUIVI, non remise en cause). Pour que l'élève distingue nécessaire et suffisant, on peut aussi conclure le cas 100 cm en utilisant la réciproque.
- Proposition : ajouter « Réciproquement, si AC = 100 cm, alors AC² = AB² + BC² : le triangle ABC est rectangle en B. Le cadre étant un parallélogramme, ses quatre angles sont droits. » Le résultat actuel est correct.

### Contrôle des réponses

- Activité : avec a≤b≤c entiers positifs, a+b+c=12 et c<6 ; c≥4 ; c=4 conduit à (4,4,4) et c=5 à (2,5,5) ou (3,4,5). Longueurs en cm : (8,8,8), (4,10,10), (6,8,10). Carrés : 16≠32 ; 25≠29 ; 25=25. Un seul triangle rectangle, exact.
- Cours : égalité BC²=AB²+AC² dans ABC rectangle en A ; ex. 1 √169=13 cm ; ex. 2 √29≈5,4 cm ; ex. 3 √1600=40 cm ; ex. 4 √64=8 cm ; ex. 5 √23,04=4,8 m ; ex. 6 225=225 ; ex. 7 49≠52. Applications : 10 cm ; 12 cm ; oui (625=49+576) ; 25 m.
- Fiche 1 : ex. 1 [IK], [VW], [AB] ; ex. 2 BC²=AB²+AC², EF²=EG²+FG², RT²=RS²+ST², KM²=KL²+LM² ; ex. 3 : 10, 13, 15 cm ; ex. 4 : √65≈8,1, √18≈4,2, √42,25=6,5 cm ; ex. 5 : √(7744+4356)=110 cm, 110/2,54≈43,31 pouces, arrondi 43. Les racines, parfois omises par l'extraction texte, sont bien imprimées dans les PDF.
- Fiche 2 : ex. 1 : 8, 12, 24 cm ; ex. 2 : √65≈8,1 et √80≈8,9 cm ; ex. 3 : √(25−1,96)=4,8 m ; ex. 4 : 100=100, 81≠74, 289=289, 36≠41 ; ex. 5 : 6,25=2,25+4 ; ex. 6 : 60²+80²=10000, diagonale 100 cm ; 99²=9801 et non 10000. Accord des corrigés.
- L'essentiel : LN²=LM²+MN² ; √65≈8,1 ; DF=10 ; (12,35,37) : 144+1225=1369 ; (6,9,11) : 36+81=117≠121.
- Autoévaluation PDF et web : DF²=DE²+EF² ; 15 cm ; 6 cm ; (7,24,25) oui, (5,6,7) non (49≠61). Les figures PDF identifient les bons sommets, hypoténuses et côtés ; rapports des longueurs dessinées cohérents. La figure du menuisier illustre le cadre recherché droit, sans cote de 99 cm sur cette figure. Figures web : carrés 81,108,135 proportionnels aux côtés 9,12,15 ; triangles codés et proportions conformes aux données.

## 3e — Chapitre 6 : Statistiques

### Erreurs certaines

Aucune.

### Suggestions

Aucune.

### Contrôle des réponses

- Activité : 18 pointures, 39 apparaît 4 fois, somme 716 (36+2×37+3×38+4×39+2×40+2×41+42+43+44+45), moyenne 716/18≈39,8 ; rangs 9 et 10 =39 ; étendue 45−36=9. Les données de la classe réelle ne sont pas connues et le corrigé les traite comme variables.
- Cours p. 1–2 : sommes 60,48 et moyennes égales à 12 ; 38/3≈12,7 ; température moyenne 5/4=1,25 °C ; pointures : 951/25=38,04 ; notes pondérées 42/3=14 ; 8/25=32 %,18/24=75 % ; médianes 12,20 (choisie),38 (13e valeur entre les cumulés 8 et 16) ; interprétation du salaire médian conforme ; étendues 7 et 7 °C.
- Cours p. 3 : diagramme en barres (4,9,7,3,2) : total 25, étendue 4, cumul 4 puis 13, médiane 1 et moyenne 40/25=1,6. Histogramme : (6,9,7,3) : 25 ; 15 sous 20 min ; 60 % ; classe [10;20[ la plus nombreuse. Graphiques : graduations, barres et bornes conformes.
- Cours p. 4 : lecture des indicateurs de comparaison et formules MOYENNE, MEDIANE, MAX−MIN correctes. Applications : 55/5=11, médiane 10, étendue 9 ; médiane choisie 8 (entre 7 et 9) ; 20 % ; 53/4=13,25 ; 5/5=1 °C et étendue 9 °C ; 252/20=12,6 et médiane 12 ; 10 élèves sur 25, 40 %.
- Fiche 1 : ex. 1 : 50/4=12,5, 60/5=12, 20/4=5 ; ex. 2 : 41/25=1,64 ; ex. 3 : 48−34=14 ; ex. 4 : 610/50=12,2 ; ex. 5 : 7/25=28 %,5/25=20 % ; ex. 6 : 14/40=35 %,0,30×40=12.
- Fiche 2 : ex. 1 : médianes 7,11 ; ex. 2 : une médiane 9 et 5,5 ; ex. 3 : cumulés 3,8,14,18,20, médiane 12 ; ex. 4 : 9 et 12 ; ex. 5 : lecture des barres 3,5,8,3,1, total 20, étendue 4, médiane 2, moyenne 34/20=1,7 ; ex. 6 : classes d'effectifs 5,11,8,1, total 25, 16 sous 170 cm, 9/25=36 %, 160 dans [160;170[ ; ex. 7 : classes 2,9,6,3 (20 valeurs), hauteurs 1 ; 4,5 ; 3 ; 1,5 cm ; graphique corrigé correctement gradué ; ex. 8 : sommes 78 chacune, moyenne 13, médianes choisies 12,5 et 13, étendues 12 et 4 ; ex. 9 : 4+8+12+12+14=50, médiane 12, étendue 10 ; ex. 10 : =MOYENNE(C2:C31), =MEDIANE(C2:C31), =MAX(C2:C31)-MIN(C2:C31). Accord des corrigés et du tracé.
- L'essentiel : moyenne 50/5=10, fréquence 9/25=36 %, médiane 8, une médiane 8,5, étendue 23, total 20 et mode 1, 17 valeurs ≥5, moyennes 10 et 10 avec étendues 2 et 12, =MOYENNE(B1:B15).
- Autoévaluation PDF et web : 10 ; 25 % ; 7 ; une médiane 5 ; 14 ; 10 ; 13 ; étendue 3 selon l'indicateur utilisé ; =MEDIANE(A1:A20). Les figures web ont les bonnes valeurs centrales, graduations (4,9,12,18), hauteurs relatives 2:5:3 et 4:9:7, classes contiguës.

## 3e — Chapitre 7 : Puissances

### Erreurs certaines

Aucune.

### Suggestions

Aucune. Le domaine de a⁰ déjà traité dans SUIVI est correctement rappelé dans le cours p. 1 et p. 3 ; les exemples d'exposants négatifs portent sur des bases non nulles. La convention d'ordre de grandeur enseignée (premier facteur arrondi) a été respectée.

### Contrôle des réponses

- Activité : 2⁰=1, 2¹=2, 2²=4, 2³=8, 2⁴=16, 2⁵=32, 2¹⁰=1024 ; 102,4 mm=10,24 cm. 2⁴²=4 398 046 511 104 ; multiplié par 0,1 mm puis divisé par 10⁶ mm/km =439 804,6511104 km, soit environ 440 000 km >384 000 km. Le modèle théorique et la limite physique sont distingués.
- Cours : exemples 1 à 8 : 32 ; 9 et −8 ; 1/25=0,04 ; 1 et 1 ; 10⁶=1 000 000, 10⁻³=0,001 ; 10⁻³ ; 10⁻³ ; 10⁶. Ex. 9–16 : 4,5×10⁴ ; 7,2×10⁻⁴ ; 3,25×10⁷ ; 15×10⁻³=1,5×10⁻² ; 3×10⁹ octets ; 2,5×10⁻⁵ m ; 4×10⁸ m ; 7,79×10⁸ proche de 8×10⁸. Préfixes nano, micro, milli, kilo, méga, giga : −9,−6,−3,3,6,9. Applications : 81,−1,0,125 ; 10⁻²,10⁻⁸ ; 5,2×10⁵,8,9×10⁻³ ; 1,4×10⁹.
- Fiche 1 : ex. 1 : 16,27,125,1,0,25,16 ; ex. 2 : 9,−9,−1,−8,−16,1 ; ex. 3 : 1/2=0,5, 1/16=0,0625, 1/10=0,1, 1/5=0,2 ; ex. 4 : 3⁴,7²,(−2)³,6⁻³ ; ex. 5 : 10 000,0,01,1,0,00001,10 000 000 ; ex. 6 : 10⁸,10⁴,10⁵,10⁵,10¹²,10⁻⁷ ; ex. 7 : 10^(5−2−4)=10⁻¹.
- Fiche 2 : ex. 1 : 3,4×10³, 5,2×10⁷, 6×10⁻³, 8,1×10⁻⁴, 7,02×10², 7×10⁻² ; ex. 2 : 4,5×10⁴, 8×10⁴, 1,23×10⁻³, 2×10⁻⁵ ; ex. 3 : 8×10⁸, 3×10³, 3×10⁵ ; ex. 4 : 1,5×10⁸ km ; 500 s=8 min 20 s ; ex. 5 : 5×10³ m, 2×10⁶ octets, 7×10⁻³ g, 4×10⁻⁹ m ; ex. 6 : 6,4×10¹⁰ octets et 10⁻²/(2×10⁻⁶)=5000 ; ex. 7 : 2×10¹²/(4×10⁶)=500 000 ; ex. 8 : 6×10⁶ m, 10⁻⁴ m, 3×10⁸ m/s ; ex. 9 : approximation 2×10⁸, résultat 2,028×10⁸ (facteur 10 par rapport au résultat erroné donné) ; ex. 10 : (4/3)×10⁸ s, ordre 10⁸ s, environ 4,4 ans avec les données non arrondies intermédiaires, ou 4,3 ans en repartant de l'approximation 1,3×10⁸ s ; conclusion « un peu plus de 4 ans » correcte compte tenu des données approximatives.
- L'essentiel : (−3)²=9 et −3²=−9 ; 5⁻²=0,04 ; 10⁻⁴ ; 3,6×10⁻³ et 9,5×10⁴ ; 8×10⁶ octets ; 6×10⁻⁴.
- Autoévaluation PDF et web : 16 et −16 ; 0,125 ; 10⁻³ ; 4,8×10⁻⁴ et 7,2×10⁶ ; 3×10⁻⁶ m ; 5×10⁷. Exposants, parenthèses et fractions lisibles sur les rendus.

## Bilan

1 erreur certaine (hypothèse de divisibilité), 1 suggestion de rédaction, 4 chapitres contrôlés, 28 PDF et 62 pages rendues, 8 rubriques web et 26 réponses ouvertes. Aucune anomalie de figure certaine restante ; aucun fichier ou figure PDF inaccessible. Aucun fichier pédagogique modifié.

FIN DU RAPPORT
