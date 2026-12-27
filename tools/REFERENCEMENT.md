# Pages HTML et référencement naturel

Ces pages statiques complètent le cahier interactif existant. Elles ne remplacent ni les routes `#niveau-chapitre`, ni les PDF, ni la progression locale de l'élève. Elles sont consultables sans JavaScript et sans compte.

## Régénération

Depuis la racine du dépôt, après toute modification des chapitres, des savoir-faire, des exemples, des vidéos ou des documents :

```sh
node tools/generate-seo.mjs
```

Le générateur lit les données DATA, AE, ESS, ORDRE, DZ, BAC, VID et les styles dans index.html. Il construit les pages de niveau, de chapitre, l'index des chapitres, la page des sujets d'entraînement au bac et le sitemap. Il ajoute le lien au plan du site dans le pied de page de la page d'accueil s'il manque. Il ne modifie aucun PDF, aucune vidéo et aucune réponse interactive. En cas de suppression ou renumérotation, vérifier séparément que les anciennes pages ne subsistent pas ; ne pas effacer de ressources automatiquement.

L'apparence vient aussi de index.html : le générateur en recopie les styles (seo-pages.css) et le code qui dessine les racines carrées et empêche de couper un calcul en fin de ligne (seo-pages.js). Ne jamais modifier à la main les fichiers générés.

Les pages statiques reproduisent les savoir-faire et les exemples déjà présents ; la source de vérité reste le cahier interactif. Les modifications pédagogiques se font donc d'abord dans la source et non dans les fichiers générés.

## Après fusion et publication

1. Vérifier les nouvelles URL directement sur le site, notamment /chapitres/, /4e/ch03/ et /TleE/ch10/, sur ordinateur et téléphone.
2. Vérifier le sitemap.xml : il contient la page d'accueil, les pages HTML et les PDF effectivement présents.
3. Dans Google Search Console (propriété préfixe d'URL du site), soumettre ou resoumettre https://moncahierdemaths.fr/sitemap.xml ; le fichier de vérification existant est conservé.
4. Inspecter quelques URL, demander leur indexation si nécessaire, suivre les rapports Pages et Performances. La découverte, l'indexation et le classement restent du ressort de Google.

Cette modification n'introduit aucun service payant, publicité, compte élève, collecte analytique ni nouvelle dépendance externe. L’adresse du site est https://moncahierdemaths.fr/ (fichier CNAME à la racine, à ne pas supprimer).
