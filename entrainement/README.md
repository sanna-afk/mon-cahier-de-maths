# Je m’entraîne — premier lot

Générateur gratuit et sans dépendance, associé aux chapitres du collège de Mon cahier de maths. Ce premier lot couvre 43 savoir-faire : 10 en 6e, 11 en 5e, 11 en 4e et 11 en 3e. Chaque savoir-faire possède trois degrés de difficulté. Il s’agit d’un premier ensemble d’exercices numériques et algébriques, pas d’une couverture exhaustive de tous les chapitres.

## Intégration par Claude

La page se trouve à `entrainement/index.html` ; elle utilisera `https://sanna-afk.github.io/mon-cahier-de-maths/entrainement/` une fois la branche fusionnée et publiée. Elle ne modifie aucun fichier d’origine, notamment `index.html`, afin de ne pas entrer en conflit avec le travail sur le référencement. Les liens « Revoir le chapitre » pointent vers les routes interactives existantes. Vérifier les numéros de chapitre si le programme ou l’ordre change.

- Ajouter un lien visible « Je m’entraîne » dans l’accueil et la navigation, en complément des cours et des fiches ; pour les chapitres couverts, ajouter un lien contextuel vers la notion. Ne pas annoncer une couverture intégrale du collège.
- Exemples de liens : `entrainement/?niveau=6e&notion=6e-fraction-nombre` ou `entrainement/?niveau=3e&notion=3e-double-distributivite&difficulte=2`. Les identifiants sont dans `SKILLS` du moteur. Paramètre difficulté : 0, 1, 2.
- Ajouter l’URL canonique `https://sanna-afk.github.io/mon-cahier-de-maths/entrainement/` au sitemap, et adapter le générateur SEO pour la conserver lors des régénérations. Il n’est pas utile d’indexer les variantes de paramètres.
- Utiliser éventuellement la police du site après contrôle visuel ; le prototype reprend la palette bleu nuit, les couleurs des niveaux et le thème Seyès, avec une police système de secours et sans appel externe.

## Fonctionnement

- `generators.mjs` : registre et moteur déterministe si on lui fournit un générateur de nombres pseudo-aléatoires. Calculs exacts avec entiers et fractions normalisées. Aucun `eval`, aucune IA ni API. La correction distingue réponse incorrecte et forme incorrecte (fraction irréductible, expression réduite, nombre entier, etc.). Les polynômes acceptés sont de degré au plus 2, sous forme développée et à coefficients entiers, conformément au lot.
- `app.mjs` : navigation, nouveaux énoncés, indices, vérification, corrigé détaillé. Un nouveau tirage tente d’éviter le doublon immédiat. Les réussites avant affichage du corrigé et les corrigés consultés sont comptés séparément. Le compteur est un bilan de session, pas une note, ni un suivi inter-appareils. Aucun compte ou stockage de données d’élève.
- `style.css` et `index.html` : interface autonome, responsive, thème clair/sombre et navigation clavier. Rendu des fractions dans les formules à l’aide de DOM et CSS, sans dépendance de rendu mathématique.

## Tests et contrôles

Depuis la racine du dépôt :

```sh
node entrainement/test-generators.mjs
```

Le test crée 250 variations pour chacune des 3 difficultés de chacun des 43 générateurs : 32 250 exercices. Pour chaque génération, il vérifie la réponse par calcul de référence, une réponse correcte, une réponse incorrecte, une saisie vide et certaines règles de format. Il teste aussi les parseurs, les fractions irréductibles et les formes algébriques réduites. La structure HTML a été contrôlée (identifiants uniques, références JS présentes, H1 unique) et les modules syntaxiquement vérifiés.

**À faire avant publication :** le navigateur Chromium du poste de création n’a pas pu démarrer (binaire absent). Vérifier sur navigateur réel en clair et sombre, sur 360 px, 768 px, ordinateur, ainsi que l’accessibilité clavier et lecteur d’écran. Tester manuellement les fractions, les entrées à deux champs, les solutions séparées par un point-virgule, les messages d’erreur et de format, le lien du chapitre, l’indice, l’affichage du corrigé et les compteurs. Faire une relecture pédagogique visuelle des énoncés/corrigés, même si les tests numériques passent. Ne pas prétendre avoir testé les parcours dans un navigateur avant ce contrôle.

## Extension du registre

Ajouter un `add(id, niveau, chapitre, libellé, fonction)` par savoir-faire. Générer les paramètres dans des domaines définis, construire la réponse attendue à partir de valeurs exactes, éviter toute division par zéro ou équation dégénérée, spécifier la forme de réponse demandée, écrire des étapes de correction cohérentes et ajouter un calcul de référence indépendant au `switch` du test. Tester chaque difficulté. Les exercices qui nécessitent un véritable dessin, une justification libre ou une construction géométrique devront faire l’objet de types de réponse adaptés, pas d’une validation numérique artificielle.
