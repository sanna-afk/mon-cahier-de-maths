# Intégration du générateur — préparation seulement, non appliquée

28 décembre 2026. Destinée à la maintenance de Mon cahier de maths sur `chatgpt-generateurs`. Le cahier de référence est `8cf94427a9ac72cde6b8d9d659bf857fa6a03ad7` (main). La banque de générateurs est celle de cette branche au commit `d5614a54e5f9a546a724daec8977a273f12b755e`. Aucun changement dans les pages existantes ni dans main ; aucune fusion, publication ou mise en ligne.

## État vérifié

Les 10 parcours, 156 chapitres et leurs titres correspondent exactement aux données `DATA` du cahier. Les 314 savoir-faire ont tous un chapitre valide. Les deux modes peuvent être liés avec les paramètres pris en charge par les modules actuels :

- Depuis la page principale : `generateurs/index.html?niveau=5e&chapitre=3` et `generateurs/test.html?niveau=5e&chapitre=3`.
- Depuis une page statique profonde de type `5e/ch03/index.html` : les mêmes chemins précédés de `../../`.
- Depuis la correction du test vers une notion précise : `generateurs/index.html?niveau=5e&chapitre=3&notion=IDENTIFIANT&difficulte=1` (identifiant issu de `catalogue.mjs`, encoder avec `encodeURIComponent`). Ne pas déduire un identifiant à partir du libellé du cahier ; plusieurs compétences papier ne sont pas directement évaluables par réponse courte.

Un test autonome et non destructif a été ajouté :

```sh
node generateurs/test-integration.mjs
```

Il vérifie les URLs relatives, les titres et numéros, la présence des pages statiques, les retours, la présélection à l'ouverture, les bilans avec/sans note. Il instancie réellement les modules `app.mjs` et `test-app.mjs` dans un DOM simulé, plutôt que de seulement comparer des chaînes de caractères. Les tests de chapitre sont effectivement démarrés.

Résultat :

```text
156 chapitres : correspondance exacte des numéros et titres, pages statiques présentes.
626 ouvertures simulées : 156 entraînements de chapitre + 156 tests de chapitre démarrés + 314 liens directs de savoir-faire. Sélections, retours et mode de bilan : OK.
Aucun fichier du cahier écrit. Aucun navigateur réel utilisé.
```

## Patch proposé (à appliquer uniquement après décision explicite de l'auteure)

[liaisons-cahier.patch](liaisons-cahier.patch) est un patch textuel, **non appliqué**. Il ne contient pas les pages générées. Il ajoute deux liens « M’entraîner en ligne » et « Me tester en ligne » dans le chapitre interactif (fonction `chap(k,n)` de `index.html`), et dans le modèle des pages de chapitre de `tools/generate-seo.mjs`. Il ne change ni l'organisation des fiches, ni les exercices existants, ni le suivi local, ni les contrôles d'accès aux corrigés. Le choix de faire apparaître les boutons en tête de chapitre, dans le même onglet et sans liens individuels vers les savoir-faire papier, est une proposition ergonomique ; à valider par l'auteure. Il utilise une classe propre pour les nouveaux liens dans la page principale, afin de ne pas activer l'écouteur de `a.open` qui marque un PDF comme consulté. Le libellé des deux liens est volontairement distinct de l'autoévaluation existante.

Une copie isolée a servi à la validation : `git apply --check` sur la référence sans appliquer le patch ; vérification syntaxique JS des fichiers candidats ; régénération avec `node tools/generate-seo.mjs` dans une arborescence temporaire contenant les noms des PDF et vidéos (fichiers factices, non publiés). La régénération a réussi et produit les 168 pages HTML attendues, avec 1 108 PDF référencés dans le sitemap. Les **312 liens** ajoutés dans les 156 pages de chapitre pointent exactement vers les bons niveaux et chapitres. Seuls `index.html` et les 156 pages de chapitre diffèrent des HTML d'origine dans cette copie ; CSS et JS statiques et sitemap identiques. Le test des 626 ouvertures simulées réussit également contre l'arborescence candidate. Cela prouve la cohérence des chemins et des paramètres, non le bon rendu visuel en navigateur.

## Marche à suivre le jour de l'intégration

1. Partir d'une branche de travail autorisée, vérifier le diff depuis la référence et résoudre toute évolution concurrente. Ne pas appliquer sur `main` sans accord.
2. Corriger indépendamment les erreurs certaines des deux rapports de relecture, dans les sources des ressources.
3. Après validation de l'emplacement des liens : `git apply --check audit-ressources/liaisons-cahier.patch` puis, **seulement dans la branche autorisée**, `git apply audit-ressources/liaisons-cahier.patch` ; si le test échoue, adapter les deux ancrages explicitement, ne pas forcer.
4. Régénérer les pages statiques via `node tools/generate-seo.mjs`. Examiner les différences pour s'assurer qu'aucune donnée pédagogique ni référence aux PDF n'a été involontairement modifiée. Si l'étape 2 a aussi modifié les sources, les différences ne seront naturellement pas limitées aux liens.
5. Lancer `node generateurs/test-integration.mjs` et les tests existants `test-interface-college.mjs`, `test-interface-lycee.mjs`, `test-session-college.mjs`, `test-session-lycee.mjs`.
6. Servir la copie avec `python3 -m http.server 8000`. Ouvrir un chapitre interactif et une page statique profonde de chaque niveau ; cliquer sur les deux liens, vérifier le retour, le numéro du chapitre et le bilan (6e, 5e, 4e sans note ; 3e et lycée note sur 20 et bilan indicatif). Tester le parcours qui avait présenté des boutons inactifs dans l'aperçu.
7. **Obligatoire avant publication :** tester sur Safari/iOS, navigateur Android et sur ordinateur, à 320, 375, 768 et 1280 px, avec agrandissement du texte et mode sombre. Vérifier les figures, calculs insécables, débordements horizontaux confinés à la formule, boutons actifs, corrections visibles, absence d'erreur console ou de requête applicative externe. Les scripts mobiles `test-mobile-*.mjs` existants nécessitent un navigateur réellement exécutable. Chromium n'était pas utilisable dans cet environnement, donc cette étape reste ouverte. Ne pas confondre simulation du DOM et contrôle sur téléphone.
8. Revoir la rédaction et les corrections des exercices et ressources restant non audités ; aucune publication automatique. La décision de publier, de fusionner et de modifier les pages revient à l'auteure.
