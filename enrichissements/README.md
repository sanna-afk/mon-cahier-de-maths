# Enrichissements Mon cahier de maths — lot de validation Claude

**27 décembre 2026. Non publié, sans fusion, branche chatgpt-enrichissement.**
Base : `main` au commit `8cf94427a9ac72cde6b8d9d659bf857fa6a03ad7`. Tous les fichiers de ce lot sont dans `enrichissements/`. Aucune page existante, configuration DNS, branche main, sitemap ou fichier racine n'est modifié. La branche de générateurs reste indépendante.

## Bilan
- **Relecture de 6e** : rapport déjà présent sur [chatgpt-generateurs/generateurs/RELECTURE.md](https://github.com/sanna-afk/mon-cahier-de-maths/blob/chatgpt-generateurs/generateurs/RELECTURE.md), commit `0eda12fd95f2767b4d1e615f363f9baabd1e45c2`. Relance à partir des fichiers GitHub corrigés : 117 000 tirages, 117 parcours fonctionnels simulés et 195 réponses indépendantes concordantes. Aucun changement de cette branche dans ce lot. Le rendu mobile réel des générateurs reste à contrôler ; le rapport décrit les adaptations effectuées.
- **Référencement** : 169 HTML et 1 277 URL de sitemap analysées. Audit, inventaire fichier par fichier et proposition robots.txt dans `audit/`. Site public ouvert réellement : accueil, niveau 6e, chapitre 1, auto-évaluation et page statique. Aucun accès Search Console, aucune action SEO effectuée dans un compte.
- **Accessibilité** : constats réels et contrôles statiques, priorité des corrections, proposition de libellés accessibles dans `audit/proposer-index.mjs`, testée sur une copie de la racine. Aucun test mobile réel de ce lot, ni certification WCAG/RGAA. Les vidéos doivent encore être accompagnées de sous-titres synchronisés et vérifiés, et l'accessibilité des PDF doit être évaluée.
- **Glossaire** : 202 notions de la 6e à la terminale, chaque notion définie avec exemple, vigilance et références des chapitres. 10 niveaux et 156/156 chapitres reliés. Recherche accent-insensible, filtres par niveau/domaine, alphabet, contenu présent en HTML statique.
- **Espace enseignants** : catalogue de 156 chapitres, ressources existantes, filtres, sélection multiple conservée même si l'on change le filtre, liste imprimable et copie des liens publics. Conseils courts de préparation de séance. Aucun contrôle ou interrogation privée ajouté.
- **Révisions** : quatre parcours sur quatre semaines indicatives — brevet (16 séances), bac anticipé avec spécialité (16), sans spécialité (8), terminale spécialité (16). Les 56 séances correspondent aux chapitres existants ; bilans hebdomadaires, liens vers les 8 sujets d'entraînement du site lorsque pertinents. Pas de prédiction des sujets ni de calendrier officiel. Les publications ministérielles de 2026 confirment l’existence de l’épreuve anticipée et ses différentes voies ; vérifier les modalités de la session pertinente avant d’ajouter des détails de durée ou calculatrice.
- **Tests** : 2 162 liens de navigation interne ou vers le catalogue contrôlés par rapport aux chemins de référence ; aucun doublon d'ID ni lien hors inventaire ; filtres, copie, sélection, impression et progression testés via DOM simulé. Voir `RESULTATS.txt`. Ce test vérifie l’existence d’une URL dans le catalogue historique, pas le statut HTTP de chaque PDF. Les 202 définitions ont été rédigées et relues pour ce lot, mais doivent faire l'objet d'une relecture pédagogique indépendante avant publication.

## Aperçu local (sans publier)
Se placer à la racine d'une copie du dépôt contenant ce dossier, puis :
```sh
python3 -m http.server 8000
```
Ouvrir http://localhost:8000/enrichissements/ ; les liens des cours nécessitent les fichiers du dépôt complet. Ne pas exposer ce serveur à Internet. Les quatre pages sont autonomes, leur contenu est lisible sans JS ; les filtres et la sélection utilisent du JavaScript local. Le logo est repris du site. La police Lexend est utilisée si installée, sinon police système ; aucune police chargée auprès d'un tiers. Les nouvelles pages ne transmettent pas les réponses, choix ou progressions : pas de stockage, publicité, compte, IA, API, `fetch`, ni script tiers ; CSP `connect-src 'none'`. Les liens vers le cahier déclenchent une navigation normale quand l'utilisateur les ouvre.

## Régénération et tests
```sh
node enrichissements/build.mjs
python3 enrichissements/test-statique.py
node enrichissements/test-interface.mjs
```
Sources : `catalogue.json` est une extraction des chapitres, des sujets de bac et des URL du sitemap à la base indiquée ; `glossaire/notions.txt` est la source éditoriale ; `revisions/parcours.json` est le planning. Les HTML sont versionnés pour une utilisation sans chaîne de build. À chaque changement du catalogue du site, synchroniser ces données et relancer tous les tests. Les niveaux et les noms de chapitres suivent le site (pas une nouvelle progression officielle imposée).

## Ce que Claude doit encore faire avant de publier
1. Examiner les audits, les 202 définitions et leurs exemples. Relire les doutes de la 6e, sans recommencer les tests qui passent, sauf après modification. Valider les chapitres liés et les parcours au regard des programmes et de la session visés.
2. Prévisualiser les quatre pages et le générateur 6e sur navigateur réel en mode 320/375/768/1280 px, zoom 200 %, mode sombre, clavier et lecteur d’écran ; vérifier les fractions et expressions non coupées. Aucun faux test visuel n’est revendiqué. Essayer aussi l'impression locale et la copie des liens. Le Chrome distant a permis la vérification du **site déjà public**, mais il ne permettait pas de prévisualiser ce lot non publié ; Chromium local est absent.
3. Ne livrer que les fichiers destinés au public (liste dans `audit/INTEGRATION.md`), pas les audits, scripts de test et fichiers de préparation éditoriale si l'hébergement est à la racine.
4. Si les nouvelles pages sont validées, ajouter leurs liens au site, et mettre à jour le script de génération du sitemap, pas seulement le XML. La proposition de libellés accessibles est un **fichier de travail**, non une modification imposée ; si Claude a modifié la racine depuis, adapter les remplacements pour éviter tout conflit.
5. Pour le référencement, le propriétaire utilise Search Console et vérifie le robots réel avant d'ajouter la proposition. Ne jamais modifier les DNS sans connaître les enregistrements déjà en place, et ne jamais envoyer des données d'élèves à un service externe.

Liens institutionnels de référence pour les examens : [Éduscol — épreuve anticipée de mathématiques](https://eduscol.education.gouv.fr/5688/epreuve-anticipee-de-mathematiques-aux-baccalaureats-general-et-technologique), [Ministère — épreuve anticipée](https://www.education.gouv.fr/reussir-au-lycee/epreuve-anticipee-de-mathematiques-en-classe-de-premiere-450607), [exemple de brevet 2026](https://www.education.gouv.fr/sites/default/files/document/diplome-national-du-brevet-2026-mathematiques-serie-generale-518132.pdf). Les parcours ne reproduisent pas ces sujets.
