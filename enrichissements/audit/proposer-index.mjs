/* Proposition de modification de la racine, NON appliquée.
   node enrichissements/audit/proposer-index.mjs index.html > index-proposition.html
   Ajouter --with-links seulement une fois les espaces publics intégrés.
   Aucun écrasement par ce script : sortie standard uniquement.
   Attention : ne jamais rediriger la sortie vers le fichier source lui-même. */
import {readFileSync} from 'node:fs';
const path=process.argv[2];if(!path)throw Error('Indiquer le chemin d’index.html');
let src=readFileSync(path,'utf8');
const replace=(a,b)=>{
 const n=src.split(a).length-1;if(n!==1)throw Error('Modèle inattendu : '+n+' occurrences de '+a.slice(0,100)+' ; relecture manuelle nécessaire.');
 src=src.replace(a,b);
};
replace('class="open proj" data-p="${p}" data-t="${t}" title="Afficher en plein écran pour le vidéoprojecteur"','class="open proj" data-p="${p}" data-t="${t}" aria-label="Projeter : ${t}" title="Afficher en plein écran pour le vidéoprojecteur"');
replace('class="open gate" data-p="${p}" data-t="${t}" data-lab="${lab}"','class="open gate" data-p="${p}" data-t="${t}" data-lab="${lab}" aria-label="${lab} : ${t}"');
replace('data-t="${b.dataset.t}" data-id="${b.dataset.p}">Oui, ouvrir le corrigé</a> ${proj(b.dataset.p,b.dataset.t)}','data-t="${esc(b.dataset.t)}" data-id="${esc(b.dataset.p)}" aria-label="Oui, ouvrir le corrigé : ${esc(b.dataset.t)}">Oui, ouvrir le corrigé</a> ${proj(esc(b.dataset.p),esc(b.dataset.t))}');
replace('data-t="${esc(t)}" data-id="${id}">Ouvrir le PDF</a>','data-t="${esc(t)}" data-id="${id}" aria-label="Ouvrir le PDF : ${esc(t)} — ${esc(nm(k))}, chapitre ${n}">Ouvrir le PDF</a>');
replace('type="checkbox" data-st="${id}"${ET[id]?','type="checkbox" data-st="${id}" aria-label="C\'est fait : ${esc(t)} — ${esc(nm(k))}, chapitre ${n}"${ET[id]?');
replace('type="checkbox" data-st="${e}"${ET[e]?','type="checkbox" data-st="${e}" aria-label="C\'est fait : ${esc(ti)}"${ET[e]?');
if(process.argv.includes('--with-links')){
 const a='<p><a href="chapitres/">Tous les chapitres – plan du site</a></p>';
 replace(a,a+'\n<p><a href="enrichissements/glossaire/">Glossaire mathématique</a> · <a href="enrichissements/enseignants/">Espace enseignants</a> · <a href="enrichissements/revisions/">Parcours de révision</a></p>');
}
process.stdout.write(src);
