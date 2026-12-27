# Audit accessibilité et navigation — Mon cahier de maths
**27 décembre 2026 — consultation seule, base main 8cf94427a9ac72cde6b8d9d659bf857fa6a03ad7.** Ce bilan n'est pas une déclaration de conformité RGAA/WCAG.

## Vérifié
- 169 pages HTML source lues : langue française, viewport, aucune image HTML existante dans les balises analysées sans attribut alt. Cela ne couvre ni les SVG intégrés ni les PDF ni les descriptions alternatives réellement pertinentes.
- Accueil ouvert en Chrome (1363 × 936 CSS px) : h1 visible, liens Collège/Lycée, recherche avec nom accessible ; images décoratives chargées avec alt vide ; largeur de contenu 1348 px, sans défilement horizontal global dans cette vue.
- Chemin réellement suivi : accueil → 6e → chapitre 1 → Je fais le point ; navigation et contenus visibles. L'auto-évaluation propose huit questions avec indices, réponse et choix de maîtrise. Elle est déclarative : ne pas considérer son bilan comme une note objective.
- Page statique /6e/ch01/ ouverte : titre et H1 explicites, navigation et liens PDF contextualisés (« Ouvrir le PDF : Cours complet »), largeur 1348 px, aucun débordement global desktop.
- Code source : lien d'évitement, style :focus-visible, préférence de réduction des animations, mode sombre, liens et boutons natifs, aria-live dans les indices, champs de recherche nommés. La présence de ces techniques n'est pas une preuve de conformité.

## Problèmes certains ou risques identifiés
| Priorité | Localisation | Constat et correction proposée |
|---|---|---|
| Haute | Vue interactive chapitre 6e-01, et template partagé `chap(k,n)` | Liens « Ouvrir le PDF » identiques pour cours, activité, fiches et auto-évaluation dans l'arbre d'accessibilité. Les cases « C'est fait » et boutons « Projeter » ont des libellés également répétés. Ajouter un nom accessible contenant l'intitulé de la ressource et le chapitre ; conserver le texte visible. Les pages statiques ont déjà des liens contextualisés : reprendre leur approche. |
| Haute | Template `vidBox` (balise video dans index.html) | Le lecteur publié est construit avec video controls, sans élément track de sous-titres. L'essentiel écrit est utile mais n'est pas nécessairement une transcription complète ni synchronisée. Préparer des WebVTT synchronisés en français, à partir des textes des vidéos et vérifiés à l'écoute. Indiquer clairement une transcription équivalente, et décrire les informations visuelles indispensables non dites à voix haute. |
| Haute, à tester | Tous fichiers PDF | La plateforme repose largement sur les PDF. Le balisage, ordre de lecture, alternatives aux figures, formule accessible et possibilité de sélectionner du texte n'ont pas été vérifiés. Auditer des échantillons de chaque niveau avec PAC/lecteur PDF et lecteur d'écran ; produire des alternatives HTML utiles (déjà L'essentiel). Ne pas déclarer les 1 108 PDF accessibles sans preuve. |
| Moyenne | Auto-évaluation, chapitre 6e-01 | « Je sais faire » et « À revoir » sont dans un groupe nommé par numéro ; ils apparaissent comme choix dans l'arbre. Vérifier clavier et annonce de la sélection, du bilan et des changements de question. Envisager des radio natives si deux états mutuellement exclusifs. |
| Moyenne | Navigation dynamique | Les changements de vue par ancre remplacent les titres et contenus ; la barre haute est collante et se masque. Vérifier que le focus se déplace vers un titre approprié ou que le changement est annoncé, que le retour arrière restaure le contexte et que le focus n'est jamais masqué. |
| Moyenne | Attributs alt et formules | Les illustrations décoratives de l'accueil ont alt vide, ce qui convient si elles n'ajoutent pas d'information nécessaire. Échantillonner les nombreuses figures des exercices avec descriptions, et vérifier que les symboles/racines/fractions sont correctement lus. Une illustration mathématique informative doit avoir une équivalence textuelle. |
| Moyenne | Petits écrans / zoom / DYS | CSS adaptative présente, mais pas de test réel à 320/375 px ni à 200 %/400 % ; vérifier que le texte s'enroule, les expressions restent entières, les tableaux et calculs réellement longs défilent localement et pas la page. Contrôler contraste, taille des cibles, espace et interligne. |
| Faible | Police et préférences | Lexend chargé via fournisseur externe et PDF.js chargé à la demande par cdnjs pour la projection ; proposer hébergement local des fichiers et police système de secours. Ce ne sont pas des transmissions des réponses des élèves, mais des chargements de ressources externes. Éviter l'étiquette « adapté à tous les DYS » sans tests utilisateurs. Préférer un confort de lecture personnalisable, en conservant la charte graphique. |

## Correctifs concrets à préparer dans le template (Claude après validation)
Exemple de structure : si le texte visible du lien est « Ouvrir le PDF », son nom accessible peut être « Ouvrir le PDF : Cours complet — 6e, chapitre 1 ». Réutiliser la variable du titre et l'échapper comme pour les attributs existants. Pour les cases, faire de même avec « C'est fait : Fiche d'exercices 1 ». Les noms doivent commencer par le libellé visible, pour être compatibles avec la commande vocale.

Vidéo : après création et contrôle des pistes, ajouter à la balise video un track de type captions, srclang fr, label Français, src correspondant au VTT. Aucune piste vide ou non synchronisée ne doit être publiée. Reprendre le même identifiant vidéo ; vérifier l'activation dans Safari, Firefox et Chrome et la transcription complète sur la page.

## Protocole avant publication, à reproduire sur desktop et vrais téléphones
- [ ] 320, 375, 768, 1280 CSS px ; portrait et paysage ; zoom 200 % et reflow équivalent à 320 px.
- [ ] Navigation uniquement clavier : Tab, Shift+Tab, Entrée/Espace, Échap pour les dialogues, focus identifiable et non masqué.
- [ ] Vérifier chaque commande : menu, recherche, ouverture d'un PDF, projection, favoris, auto-évaluation, correction, progression, retour.
- [ ] Lecture avec NVDA/Firefox et VoiceOver/Safari : libellés contextualisés, titres, groupes, résultats, formules et figures, ordre de lecture.
- [ ] Contraste WCAG AA : 4,5:1 pour texte courant et 3:1 pour grand texte, contrôle des états et du mode sombre. Taille des cibles WCAG 2.5.8 : 24 × 24 CSS px ou exception prévue ; viser plus grand pour élèves.
- [ ] Vérifier les textes des vidéos (sous-titres/transcriptions exacts) et leurs contrôles clavier.
- [ ] Tester que les réponses et compteurs restent en local, et que les liens externes et ressources réseau correspondent à ce qui est annoncé.
- [ ] Nouveau lot : glossaire, espace enseignants et parcours, contrôle réel de rendu et test de navigation sur écran étroit avant intégration.

Références : W3C WAI WCAG 2.2, [contraste](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html), [taille des cibles](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum), [sous-titres préenregistrés](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html). Les trois premiers critères ont été consultés pour cet audit ; la quatrième référence sert à la revue vidéo.

## Non vérifié
Aucun audit complet RGAA, lecteur d'écran réel, test de zoom mobile, contrôle de contraste automatisé exhaustif, test d'accessibilité PDF, examen de toutes les vidéos ou de tous les liens HTTP. Le navigateur cloud permettait de voir le site réel à une largeur desktop ; il ne proposait pas de réglage mobile dans cette session. Ne pas présenter ces limites comme des résultats positifs.
