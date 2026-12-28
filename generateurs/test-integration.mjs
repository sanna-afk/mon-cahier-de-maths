/* Contrôle des liens d'intégration, DOM simulé, sans écrire aucune page.
   Usage depuis le dépôt : node generateurs/test-integration.mjs
   Ou avec le cahier dans un autre dossier : node generateurs/test-integration.mjs /chemin/du/cahier */
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {LEVELS, curriculum, hasGrade} from './catalogue.mjs';
const root = process.argv[2] ? resolve(process.argv[2]) : fileURLToPath(new URL('../', import.meta.url));
const index = readFileSync(resolve(root, 'index.html'), 'utf8');
// Extraction du JSON embarqué, pas d'évaluation de code provenant de la page.
function data(name) {
  const token = `const ${name}=`;
  const pos = index.indexOf(token);
  assert.notEqual(pos, -1, `données absentes : ${name}`);
  const start = pos + token.length;
  let depth = 0, quote = false, slash = false;
  for (let i = start; i < index.length; i++) {
    const c = index[i];
    if (quote) { if (slash) slash = false; else if (c === '\\') slash = true; else if (c === '"') quote = false; continue; }
    if (c === '"') quote = true;
    else if (c === '{' || c === '[') depth++;
    else if (c === '}' || c === ']') { if (--depth === 0) return JSON.parse(index.slice(start, i + 1)); }
  }
  throw Error(`JSON illisible : ${name}`);
}
const catalogue = data('DATA');
assert.deepEqual(Object.keys(catalogue).sort(), [...LEVELS].sort());
// Même DOM réduit que les tests d'interface de la banque ; pas de rendu visuel.
class El {
  constructor(tag, text = '') { this.tagName = tag; this.children = []; this.attrs = {}; this.events = {}; this.dataset = {}; this.value = ''; this.hidden = false; this.disabled = false; this.checked = false; this.open = false; this._text = text; this.className = ''; this.classList = {toggle: (name, on) => {const parts = this.className.split(' ').filter(x => x && x !== name); if (on) parts.push(name); this.className = parts.join(' ');}}; }
  set textContent(s) { this._text = String(s); this.children = []; }
  get textContent() { return this._text + this.children.map(c => c.textContent).join(''); }
  append(...nodes) { this.children.push(...nodes); }
  replaceChildren(...nodes) { this._text = ''; this.children = nodes; }
  setAttribute(k,v) { this.attrs[k] = String(v); }
  removeAttribute(k) { delete this.attrs[k]; }
  addEventListener(name,fn) { this.events[name] = fn; }
  focus() { this.focused = true; }
  event(name) { assert(this.events[name], `événement ${name} absent`); this.events[name]({preventDefault(){}}); }
  querySelectorAll(s) { const wanted = s.startsWith('button') ? 'button' : 'input'; return this.children.flatMap(x => [x, ...x.querySelectorAll(s)]).filter(x => x.tagName === wanted && (!s.includes(':checked') || x.checked) && (!s.includes(':not(:disabled)') || !x.disabled)); }
  querySelector(s) { return this.querySelectorAll(s)[0] ?? null; }
}
function dom(file, search) {
  const html = readFileSync(new URL(file, import.meta.url), 'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size);
  const map = new Map(ids.map(id => [id, new El('div')]));
  const $ = id => { assert(map.has(id), id); return map.get(id); };
  globalThis.document = {getElementById: $, createElement: t => new El(t), createElementNS: (_ns,t) => new El(t), createTextNode: t => new El('#text',t)};
  globalThis.location = {search};
  return $;
}
const originalRandom = Math.random;
let seed = 202728;
Math.random = () => ((seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 2**32);
const pad = n => String(n).padStart(2, '0');
const base = new URL('https://example.invalid/cahier/'); // fictif : aucune connexion réseau
let chapterCount = 0, skillCount = 0, routes = 0;
try {
  for (const level of LEVELS) {
    const chapters = catalogue[level];
    const {chapters: titles, skills} = curriculum[level];
    assert.equal(chapters.length, titles.length, level);
    for (const [i, [n,title]] of chapters.entries()) {
      const id = `${level}-${pad(n)}`;
      assert.equal(n, i + 1, id);
      assert.equal(title, titles[i], id);
      const staticPage = `${level}/ch${pad(n)}/index.html`;
      assert(existsSync(resolve(root, staticPage)), `page manquante : ${staticPage}`);
      const scope = `niveau=${encodeURIComponent(level)}&chapitre=${n}`;
      const chapterSkills = skills.filter(s => s.chapter === n);
      assert(chapterSkills.length, id);
      // Les deux variantes relatives (accueil interactif et page statique profonde) doivent converger.
      for (const file of ['index.html', 'test.html']) {
        const rel = `generateurs/${file}?${scope}`;
        assert.equal(new URL(rel, base).href, new URL(`../../${rel}`, new URL(staticPage,base)).href, id);
      }
      let $ = dom('./index.html', `?${scope}`);
      await import(`./app.mjs?integration=chap-${id}`);
      assert.equal($('level-choice').value, level, id);
      assert.equal($('chapter').value, String(n), id);
      assert.equal($('skill').value, chapterSkills[0].id, id);
      assert.equal($('course-link').href, `../#${id}`, id);
      assert.equal($('test-link').href, `test.html?${scope}`, id);
      assert.equal($('hero-test-link').href, $('test-link').href, id);
      assert.equal($('hero-test-link').textContent.includes('note sur 20'), hasGrade(level), id);
      assert($('question-title').textContent, id);
      routes++;
      $ = dom('./test.html', `?${scope}`);
      await import(`./test-app.mjs?integration=${id}`);
      assert.equal($('test-grade').value, level, id);
      assert.equal($('test-chapter').value, String(n), id);
      assert.equal($('train-link').href, `index.html?${scope}`, id);
      assert.equal($('test-hero-description').textContent.includes('note sur 20'), hasGrade(level), id);
      $('test-config-form').event('submit');
      assert.equal($('active-test').hidden, false, `impossible de lancer ${id}`);
      assert($('test-context').textContent.includes(`Chapitre ${n} · ${title}`), id);
      assert($('test-question').textContent, id);
      routes++;
      chapterCount++;
      for (const skill of chapterSkills) {
        // Accès direct à chaque notion : le lien de correction est paramétré sur une notion précise.
        $ = dom('./index.html', `?${scope}&notion=${encodeURIComponent(skill.id)}&difficulte=2`);
        await import(`./app.mjs?integration=skill-${id}-${encodeURIComponent(skill.id)}`);
        assert.equal($('skill').value, skill.id, skill.id);
        assert.equal($('skill-title').textContent, skill.label, skill.id);
        assert.equal($('difficulty-list').children[2].attrs['aria-pressed'], 'true', skill.id);
        assert($('question-title').textContent, skill.id);
        skillCount++; routes++;
      }
    }
  }
} finally { Math.random = originalRandom; }
assert.equal(chapterCount, 156);
assert.equal(skillCount, 314);
assert.equal(routes, 626);
console.log(`${chapterCount} chapitres : correspondance exacte des numéros et titres, pages statiques présentes.`);
console.log(`${routes} ouvertures simulées : 156 entraînements de chapitre + 156 tests de chapitre démarrés + 314 liens directs de savoir-faire. Sélections, retours et mode de bilan : OK.`);
console.log('Aucun fichier du cahier écrit. Aucun navigateur réel utilisé.');
