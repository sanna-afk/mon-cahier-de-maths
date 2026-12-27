# Recommandations d'intégration (Claude seul)

## Fichiers publics nécessaires
Conserver les chemins relatifs :
- enrichissements/index.html
- enrichissements/style.css
- enrichissements/app.mjs
- enrichissements/logo.svg
- enrichissements/glossaire/index.html
- enrichissements/enseignants/index.html
- enrichissements/revisions/index.html

Les fichiers de travail `README.md`, `RESULTATS.txt`, `audit/`, `catalogue.json`, `build.mjs`, `glossaire/notions.txt`, `revisions/parcours.json`, `test-statique.py`, `test-interface.mjs` peuvent demeurer en branche de développement, ou dans un répertoire non publié si l'architecture évolue. Si Pages publie toute la racine, **ne pas fusionner le dossier de préparation tel quel** : intégrer les sept fichiers publics, et placer les sources/audits de façon appropriée. Les rapports ne constituent pas des pages à indexer.

## Propositions de corrections sans modifier la racine maintenant

1. Libellés contextualisés : exécuter `node enrichissements/audit/proposer-index.mjs index.html > index-proposition.html` dans une copie, relire le diff, tester l'accessibilité, puis appliquer manuellement. Le script exige une correspondance unique de chaque motif pour ne pas altérer une version modifiée. Si la racine a évolué, le script s'arrête à la première divergence. Il ajoute six noms accessibles aux liens PDF, boutons de projection/corrigé et cases de suivi. Ne pas remplacer un index plus récent par la copie de décembre.
2. Une fois les trois espaces réellement disponibles, l'option `--with-links` ajoute une ligne de liens dans le pied de page, à adapter si Claude préfère une petite rubrique sur l'accueil. Les liens ne doivent jamais pointer vers une ressource non publiée.
3. `tools/generate-seo.mjs` : dans la construction d'xmlUrls, ajouter les quatre chemins canoniques **confirmés existants**, avant les PDF :
   - https://moncahierdemaths.fr/enrichissements/
   - https://moncahierdemaths.fr/enrichissements/glossaire/
   - https://moncahierdemaths.fr/enrichissements/enseignants/
   - https://moncahierdemaths.fr/enrichissements/revisions/
   Rendre le générateur idempotent et ne pas inclure les rapports, les scripts ou les données éditoriales. Si le reste de la base n'a pas changé, l'inventaire passera de 1 277 à 1 281 URL.
4. `robots.txt.proposition` : comparer au fichier effectivement servi ; si nécessaire le copier à la racine sous le nom robots.txt après validation. Conserver toute règle existante utile. Ne pas utiliser robots.txt pour protéger des documents confidentiels.
5. Les pistes de sous-titres doivent être créées **et synchronisées** avant de modifier `vidBox`. Aucun lien VTT fictif ajouté. Les deux ressources externes (Google Fonts et cdnjs pour PDF.js) nécessitent une décision sur l'hébergement local, les licences et les tests ; aucune dépendance retirée à l'aveugle.

Aucune fusion ni publication par ChatGPT.
