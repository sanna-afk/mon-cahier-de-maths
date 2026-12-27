# Audit du référencement — Mon cahier de maths
**27 décembre 2026 — audit en consultation seule, état source main 8cf94427a9ac72cde6b8d9d659bf857fa6a03ad7.** Aucune modification du site ni de ses DNS, aucune soumission Google.

## Méthode et périmètre
1. Lecture intégrale du sitemap du dépôt et de l'ensemble des 169 fichiers HTML qu'il répertorie : 156 chapitres, 10 pages de niveau, l'accueil, le plan du site et les sujets de bac.
2. Contrôle du titre, de la description, de l'URL canonique, de la langue, du viewport, des attributs de robots et des données structurées déclarées ; comparaison des liens internes HTML (hors fragments) avec l'inventaire du sitemap. Liste fichier par fichier : `inventaire-html.json`.
3. Consultation réelle avec Chrome du site public : page d'accueil, liste 6e, chapitre interactif 6e-01, auto-évaluation 6e-01, page statique https://moncahierdemaths.fr/6e/ch01/. Le moteur de recherche intégré a pu être observé, pas testé exhaustivement.
4. Recherche web : aucun résultat du nouveau domaine exploitable dans cet outil au moment de l'audit. Cela **ne prouve pas** que Google n'a indexé aucune page. Les URL en direct n'étaient pas consultables par le moteur de recherche utilisé ; le site s'ouvrait bien dans Chrome.

## Résultats
| Contrôle | Constat |
|---|---|
| URLs dans le sitemap | 1 277 ; 169 HTML et 1 108 PDF, aucune autre extension ; 0 doublon |
| HTML ouverts via GitHub | 169/169 |
| Titres et métadescriptions présents et distincts | 169/169, 0 doublon exact |
| Canonical exact vers le domaine .fr | 169/169 |
| Langue fr et viewport | 169/169 |
| Pages avec une déclaration JSON-LD | 169/169 (présence, non validation par Google) |
| Déclaration meta noindex observée | 0/169 |
| Liens HTML href analysés | 3 915 (incluant fragments et externes) |
| Liens internes hors fragments incompatibles avec l'inventaire | 0 (ce n'est pas un test HTTP des 1 108 PDF) |
| HTML de la racine | 2 181 457 caractères de code et données ; 9 H1 en source pour les vues dynamiques, 1 seul visible sur l'accueil observé |
| robots.txt à la racine de main | absent (404 du chemin GitHub) ; réponse HTTP live non mesurée |
| Rendu public | accueil et page statique 6e-01 accessibles dans Chrome ; une seule H1 visible, canonical .fr exact, largeur desktop 1363 px, pas de débordement horizontal sur ces deux vues |
| Indexation réelle, impressions, clics, Core Web Vitals | inconnus : aucun accès à la Search Console ni extraction de RUM/CrUX |

L'architecture SEO actuelle est une base solide : pages statiques avec contenu pédagogique réel, navigation par niveau, données structurées et sitemap cohérent. Ne pas remplacer ces pages par des liens de fragments seuls ; les pages statiques sont les adresses de référence pour l'indexation.

## Priorités et actions proposées à Claude
### P0 — Confirmer l'indexation et le domaine
- Dans Google Search Console : ajouter ou confirmer la propriété **Domaine** moncahierdemaths.fr (si déjà existante, la réutiliser). Vérifier que le TXT de validation DNS est présent si demandé. Ne supprimer aucun enregistrement OVH existant.
- Soumettre `https://moncahierdemaths.fr/sitemap.xml` si ce n'est pas déjà fait. Inspecter l'accueil, le plan du site, 6e/ch01/, 3e/ch10/, Tle/ch09/ et sujets-bac/ : URL canonique déclarée/choisie, exploration autorisée, indexation, éventuel doublon. Demander l'indexation de quelques pages prioritaires seulement, pas 1 277 requêtes individuelles.
- Contrôler en HTTP les quatre versions http/https, www/apex (y compris les redirections de l'ancien domaine GitHub Pages et le maintien des chemins). L'accès HTTPS apex a été observé ; le reste n'est pas certifié. Éviter les chaînes de redirections et conserver tous les chemins.
- Ajouter le fichier `robots.txt` proposé dans ce dossier **uniquement après contrôle du robots réel** en production. Il permet l'exploration et indique le sitemap ; son absence n'empêche pas, en soi, l'indexation. Ne pas bloquer les fichiers de cours, images ou scripts nécessaires aux pages.
- Examiner en Search Console les catégories « explorée actuellement non indexée », « doublon », « page avec redirection ». Ne pas traiter chaque exclusion comme une erreur, notamment pour les anciennes URL.

### P1 — Rendre le maillage encore plus explicite
- Depuis l'accueil interactif, conserver le lien HTML explicite vers `chapitres/`, et ajouter une petite section « Ressources complémentaires » avec des liens vers le glossaire, les parcours et l'espace enseignants **après validation du lot**. Les nouvelles pages statiques sont fournies dans `enrichissements/`.
- Sur les pages statiques, l'essentiel et les liens PDF sont déjà disponibles. Ajouter en pied de chapitre les termes pertinents du glossaire (2 à 5 liens utiles, pas une liste artificielle).
- Le script `tools/generate-seo.mjs` produit le sitemap depuis ses pages et tous les PDF trouvés. Si les nouvelles pages sont intégrées, prévoir explicitement leurs URL canoniques dans ce script et dans le sitemap ; ne pas créer d'entrée avant publication et ne pas énumérer les rapports d'audit ou fichiers de développement.
- Vérifier que cette collecte globale des PDF ne référence jamais un document destiné à rester privé si un nouveau dossier est introduit. Un sitemap et robots.txt ne sont pas un contrôle d'accès : ne jamais mettre les sujets de contrôle privés sur la branche publiée.

### P1 — Performance et confidentialité
- Le fichier racine unique contient 2,18 millions de caractères (données, corrigés, JS, CSS). Le coût réel réseau compressé et LCP/INP/CLS n'ont pas été mesurés. Tester sur connexion mobile et PageSpeed Insights, puis envisager de répartir les grandes données par niveau seulement si les résultats le justifient. Ne pas sacrifier l'accessibilité ou casser le mode de navigation.
- Le HTML demande Lexend via Google Fonts ; cela implique une connexion au fournisseur de police, même si les réponses des élèves sont locales. La projection de PDF charge aussi PDF.js et son worker via cdnjs (Cloudflare), à la demande : la source contient explicitement cette dépendance réseau. Envisager de servir les deux fichiers PDF.js depuis le domaine avec leur licence et une version entretenue, après tests de projection. Aucun envoi de réponses n’a été observé ni n’est déduit de ces liens externes ; ce sont des requêtes de ressources tierces. Pour éviter cet appel externe, choisir une police locale de secours ou héberger les fichiers Lexend officiels sous leur licence, avec `font-display: swap` et seulement les graisses nécessaires.
- Les longueurs des titres sont parfois élevées : ex. Tle ch13 (102 caractères source), TleC ch02 (100). Les métadescriptions les plus longues dépassent 200 caractères. Ce ne sont pas des erreurs de référencement ni des limites obligatoires ; Google peut réécrire/abréger les extraits. Vérifier les résultats réels, raccourcir naturellement sans supprimer le sujet ni le niveau. Pas de bourrage de mots-clés.
- Vérifier les aperçus de partage (titre, image, URL) sur 3 niveaux et les URL images Open Graph ; les attributs sont présents à la racine, pas d'essai de partage réalisé.

### P2 — Mesurer et améliorer chaque mois, sans collecter de données d'élèves
- Relevé Search Console : pages indexées, impressions, clics, termes de recherche, pages les plus utiles ; comparaison sur 28 jours et tendance sur 3 mois.
- Faire connaître les ressources via collègues, académies, associations d'enseignants, CDI, ENT et recommandations authentiques. Pas d'achat de liens ni de promesse de classement.
- Vérifier régulièrement les liens, le sitemap et le nombre de chapitres après les mises à jour. Ajouter de vraies réponses pédagogiques (glossaire, parcours), pas des pages répétitives « cours gratuits ».
- Aucune mise en production ni validation DNS faite dans le cadre de cet audit.

## Références officielles consultées
- Google Search Central, [Introduction to robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro).
- Google Search Central, [Technical SEO techniques and strategies](https://developers.google.com/search/docs/fundamentals/get-started).
- Google Search Central, [Sitemaps overview](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview) (documentation à consulter lors de l'intégration).
- [Google Search Console](https://search.google.com/search-console/) : à utiliser par le propriétaire du site.
