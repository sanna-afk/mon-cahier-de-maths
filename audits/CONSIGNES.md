# Consignes pour la relecture mathématique

Ce document s'adresse à ChatGPT, qui relit le site « Mon cahier de maths » par lots.
Le site : https://sanna-afk.github.io/mon-cahier-de-maths/
Les fichiers du site sont dans la branche `main` de ce dépôt.

## 1. Où écrire, et où ne jamais écrire

- **Tout ce qui arrive dans `main` part directement en ligne, devant les élèves. N'écris jamais dans `main`.**
- Écris seulement dans la branche **`audits-chatgpt`** (celle de ce document), dans le dossier `audits/`.
- Un lot = un seul fichier nouveau : `audits/lot-NN.md` (exemple : `audits/lot-03.md`). Deux autres fichiers sont permis, seulement dans les cas prévus partie 3 bis : `audits/lot-NN-figures.md` et `audits/blocage-lot-NN.md`.
- Ne modifie, ne renomme et ne supprime aucun autre fichier, y compris `CONSIGNES.md` et `SUIVI.md`.
- N'ouvre aucune demande de fusion (pull request) et ne fusionne rien.
- Ce dépôt est public : n'écris aucune information personnelle (nom d'élève, de collège, adresse, etc.).
- Avant de valider l'écriture, vérifie que la branche choisie est bien `audits-chatgpt`. Si tu n'es pas sûr, ou si tu n'as pas le droit d'écrire, ne dépose rien et dis-le.

## 2. Quel lot faire

Prends le premier lot du tableau (partie 6) dont le fichier `audits/lot-NN.md` n'existe pas encore. (Un fichier `blocage-lot-NN.md` ne compte pas : ce lot est à retenter.) Fais un seul lot à la fois, jusqu'au bout, et dépose son rapport. Enchaîne ensuite directement avec le lot suivant, sans attendre de réponse.

## 3. Ce qu'il faut lire

Rouvre les fichiers à chaque lot : le site change souvent. N'utilise pas tes anciennes lectures.

Pour chaque chapitre, dans `main`, dossier `<niveau>/chNN/` (exemple : `4e/ch05/`) :
- `cours.pdf`, `fiche1.pdf`, `fiche2.pdf`, `corriges.pdf`, `autoeval.pdf`, `activite.pdf`, `activite-corrige.pdf` ;
- « L'essentiel » : https://sanna-afk.github.io/mon-cahier-de-maths/#4e-05-essentiel (même forme pour les autres) ;
- « Je fais le point » : https://sanna-afk.github.io/mon-cahier-de-maths/#4e-05-point, avec toutes les réponses, tous les rappels et tous les indices ouverts.

Refais les calculs toi-même. Regarde aussi les figures : lettres, mesures, codages, proportions.
Lis `audits/SUIVI.md` avant de commencer, pour ne pas signaler à nouveau un point déjà traité.

## 3 bis. Comment ouvrir les PDF, surtout pendant une exécution automatique

Le dépôt et le site sont publics : aucun compte n'est nécessaire pour lire. Mais selon la séance, ChatGPT n'a pas toujours les mêmes outils : une exécution automatique peut refuser toute adresse web (par exemple avec `DisabledError`) alors que le connecteur GitHub marche encore. **Un refus sur une méthode n'arrête donc pas le lot : passe à la suivante, dans cet ordre.**

D'abord, note le commit de `main` (son `SHA`) : par le connecteur GitHub, ou à l'adresse https://api.github.com/repos/sanna-afk/mon-cahier-de-maths/commits/main . Garde le même pour tout le lot.

**Méthode 1. Le site publié** (envoyé comme un vrai PDF : c'est la plus simple)
`https://sanna-afk.github.io/mon-cahier-de-maths/6e/ch15/cours.pdf`

**Méthode 2. GitHub, au commit exact**
- La liste d'un dossier, avec le lien (`download_url`), la taille et l'identifiant (`sha`) de chaque PDF :
  `https://api.github.com/repos/sanna-afk/mon-cahier-de-maths/contents/6e/ch15?ref=SHA`
- Un fichier : `https://raw.githubusercontent.com/sanna-afk/mon-cahier-de-maths/SHA/6e/ch15/cours.pdf`
  Il est envoyé en `application/octet-stream` : s'il ne s'affiche pas, télécharge-le puis ouvre-le comme un PDF.
- Tout le site au même commit (66 Mo) : `https://codeload.github.com/sanna-afk/mon-cahier-de-maths/zip/SHA`

Si ton outil refuse de télécharger une adresse « jamais vue dans la conversation », ouvre-la d'abord avec l'outil web, puis relance le téléchargement.

**Méthode 3. Le connecteur GitHub**
Lis le fichier dans `main` par son chemin (`6e/ch15/cours.pdf`). S'il te donne le contenu en base64, décode-le pour retrouver le PDF.

**Méthode 4. La version texte, dans cette branche**
Si aucun PDF ne s'ouvre, lis `lecture/6e/ch15.md` par le connecteur GitHub (branche `audits-chatgpt`). Tu y trouves le texte de tous les PDF du chapitre, page par page, puis « L'essentiel » et « Je fais le point » avec les réponses, les indices et les rappels. Pour les sujets de bac : `lecture/sujets-bac/`. Lis d'abord `lecture/LISEZMOI.md`, qui en donne les limites : **pas de figures**, et certaines écritures (racines, vecteurs) sont abîmées par la conversion.

Dans ce cas, fais tout l'audit mathématique et dépose `audits/lot-NN.md` avec :
- la mention **« Lecture en texte seulement »** au début, et le commit écrit dans `lecture/LISEZMOI.md` ;
- une partie **« Figures à revoir »** : la liste des fichiers et des pages dont tu n'as pas vu les figures. N'écris jamais que tu as contrôlé une figure que tu n'as pas vue ;
- la dernière ligne `FIN DU RAPPORT`, comme d'habitude.

À la prochaine séance où les PDF s'ouvrent, commence par ces figures et dépose `audits/lot-NN-figures.md`, dans la même forme et avec la même dernière ligne.

**Si même la méthode 4 échoue**, dépose `audits/blocage-lot-NN.md` : l'heure, chaque adresse essayée et le message d'erreur exact. Passe ensuite au lot suivant, et retente ce lot à la séance d'après. Si l'écriture elle-même est refusée ou attend une autorisation, dis-le dans ta réponse avec le message exact.

## 4. Ce qui compte

Par ordre d'importance :
1. un résultat faux, une propriété fausse, une figure fausse ;
2. une donnée ou une hypothèse sans laquelle on ne peut pas répondre ;
3. une contradiction entre le cours, les fiches, les corrigés et les rubriques en ligne ;
4. un raisonnement incomplet dans un corrigé ;
5. un mauvais renvoi vers une fiche ou un exercice.

Tiens compte du niveau des élèves. Une phrase simple et vraie pour un élève de 6e n'est pas une erreur, même si une formulation plus savante existe.

**Choix de l'autrice, à ne pas signaler :**
- l'année 2027-2028 et les programmes en vigueur cette année-là ;
- la médiane d'un nombre pair de valeurs : toute valeur entre les deux valeurs centrales convient, on prend souvent le milieu ;
- la trigonométrie écrite avec des quotients (barre de fraction) ;
- le bilan par compétences, ses noms et son minimum de 5 réponses ;
- l'encadré « Je connais mon cours », hors du bilan ;
- aucune couleur citée dans un énoncé ;
- l'ordre et le numéro des chapitres ;
- la mise en page des PDF et les espaces blancs, sauf si un texte ou une figure est illisible.

## 5. Forme du rapport

1. Titre : `# Lot NN`, puis la date et l'identifiant (sha) du dernier commit de `main` que tu as lu.
2. **Fichiers réellement ouverts**, avec le nombre de pages et la méthode utilisée (partie 3 bis). Dis clairement ce que tu n'as pas pu ouvrir ou voir.
3. Pour chaque chapitre, deux listes séparées :
   - **Erreurs certaines** ;
   - **Suggestions** (facultatives, 5 au maximum par chapitre).
4. Pour chaque point : un numéro (exemple : `4E05-01`), le fichier, la page et l'exercice, **la phrase exacte citée**, pourquoi c'est un problème, la correction proposée.
5. **Contrôle des réponses** : les résultats recalculés, chapitre par chapitre.
6. Si un chapitre n'a pas d'erreur, écris-le simplement. N'en cherche pas à tout prix.
7. Dernière ligne du fichier, seulement quand le rapport est complet : `FIN DU RAPPORT`

Les remarques sont ensuite vérifiées une par une. Une remarque acceptée, refusée ou modifiée est notée dans `audits/SUIVI.md`.

## 6. Les lots

Déjà relus : lot 01 (4e : « Je fais le point » de tous les chapitres, et tout le ch. 3) et lot 02 (3e ch. 3, 6e ch. 4, 7 et 19).

| Lot | Chapitres | Fichier à créer |
|---|---|---|
| 03 | 4e (dossier `4e/`) : ch. 5 ; 3e (dossier `3e/`) : ch. 11 ; 1re spécialité (dossier `1re/`) : ch. 16 ; terminale spécialité (dossier `Tle/`) : ch. 10 | `audits/lot-03.md` |
| 04 | 6e (dossier `6e/`) : ch. 1, ch. 2, ch. 3, ch. 5 | `audits/lot-04.md` |
| 05 | 6e (dossier `6e/`) : ch. 6, ch. 8, ch. 9, ch. 10 | `audits/lot-05.md` |
| 06 | 6e (dossier `6e/`) : ch. 11, ch. 12, ch. 13, ch. 14 | `audits/lot-06.md` |
| 07 | 6e (dossier `6e/`) : ch. 15, ch. 16, ch. 17, ch. 18 | `audits/lot-07.md` |
| 08 | 5e (dossier `5e/`) : ch. 1, ch. 2, ch. 3, ch. 4 | `audits/lot-08.md` |
| 09 | 5e (dossier `5e/`) : ch. 5, ch. 6, ch. 7, ch. 8 | `audits/lot-09.md` |
| 10 | 5e (dossier `5e/`) : ch. 9, ch. 10, ch. 11, ch. 12 | `audits/lot-10.md` |
| 11 | 5e (dossier `5e/`) : ch. 13, ch. 14, ch. 15, ch. 16 | `audits/lot-11.md` |
| 12 | 5e (dossier `5e/`) : ch. 17, ch. 18, ch. 19, ch. 20 | `audits/lot-12.md` |
| 13 | 4e (dossier `4e/`) : ch. 1, ch. 2, ch. 4, ch. 6 | `audits/lot-13.md` |
| 14 | 4e (dossier `4e/`) : ch. 7, ch. 8, ch. 9, ch. 10 | `audits/lot-14.md` |
| 15 | 4e (dossier `4e/`) : ch. 11, ch. 12, ch. 13, ch. 14 | `audits/lot-15.md` |
| 16 | 4e (dossier `4e/`) : ch. 15, ch. 16, ch. 17, ch. 18 | `audits/lot-16.md` |
| 17 | 4e (dossier `4e/`) : ch. 19, ch. 20 ; 3e (dossier `3e/`) : ch. 1, ch. 2 | `audits/lot-17.md` |
| 18 | 3e (dossier `3e/`) : ch. 4, ch. 5, ch. 6, ch. 7 | `audits/lot-18.md` |
| 19 | 3e (dossier `3e/`) : ch. 8, ch. 9, ch. 10, ch. 12 | `audits/lot-19.md` |
| 20 | 3e (dossier `3e/`) : ch. 13, ch. 14, ch. 15, ch. 16 | `audits/lot-20.md` |
| 21 | 2de (dossier `2de/`) : ch. 1, ch. 2, ch. 3, ch. 4 | `audits/lot-21.md` |
| 22 | 2de (dossier `2de/`) : ch. 5, ch. 6, ch. 7, ch. 8 | `audits/lot-22.md` |
| 23 | 2de (dossier `2de/`) : ch. 9, ch. 10, ch. 11, ch. 12 | `audits/lot-23.md` |
| 24 | 2de (dossier `2de/`) : ch. 13, ch. 14, ch. 15, ch. 16 | `audits/lot-24.md` |
| 25 | 2de (dossier `2de/`) : ch. 17, ch. 18, ch. 19, ch. 20 | `audits/lot-25.md` |
| 26 | 1re spécialité (dossier `1re/`) : ch. 1, ch. 2, ch. 3, ch. 4 | `audits/lot-26.md` |
| 27 | 1re spécialité (dossier `1re/`) : ch. 5, ch. 6, ch. 7, ch. 8 | `audits/lot-27.md` |
| 28 | 1re spécialité (dossier `1re/`) : ch. 9, ch. 10, ch. 11, ch. 12 | `audits/lot-28.md` |
| 29 | 1re spécialité (dossier `1re/`) : ch. 13, ch. 14, ch. 15 ; 1re sans spécialité (dossier `1reES/`) : ch. 1 | `audits/lot-29.md` |
| 30 | 1re sans spécialité (dossier `1reES/`) : ch. 2, ch. 3, ch. 4, ch. 5 | `audits/lot-30.md` |
| 31 | 1re sans spécialité (dossier `1reES/`) : ch. 6, ch. 7, ch. 8 ; terminale spécialité (dossier `Tle/`) : ch. 1 | `audits/lot-31.md` |
| 32 | terminale spécialité (dossier `Tle/`) : ch. 2, ch. 3, ch. 4, ch. 5 | `audits/lot-32.md` |
| 33 | terminale spécialité (dossier `Tle/`) : ch. 6, ch. 7, ch. 8, ch. 9 | `audits/lot-33.md` |
| 34 | terminale spécialité (dossier `Tle/`) : ch. 11, ch. 12, ch. 13, ch. 14 | `audits/lot-34.md` |
| 35 | terminale spécialité (dossier `Tle/`) : ch. 15, ch. 16 ; maths complémentaires (dossier `TleC/`) : ch. 1, ch. 2 | `audits/lot-35.md` |
| 36 | maths complémentaires (dossier `TleC/`) : ch. 3, ch. 4, ch. 5, ch. 6 | `audits/lot-36.md` |
| 37 | maths complémentaires (dossier `TleC/`) : ch. 7, ch. 8, ch. 9, ch. 10 | `audits/lot-37.md` |
| 38 | maths complémentaires (dossier `TleC/`) : ch. 11 ; maths expertes (dossier `TleE/`) : ch. 1, ch. 2, ch. 3 | `audits/lot-38.md` |
| 39 | maths expertes (dossier `TleE/`) : ch. 4, ch. 5, ch. 6, ch. 7 | `audits/lot-39.md` |
| 40 | maths expertes (dossier `TleE/`) : ch. 8, ch. 9, ch. 10 | `audits/lot-40.md` |
| 41 | Les sujets d'entraînement au bac (dossier `sujets-bac/`) | `audits/lot-41.md` |
