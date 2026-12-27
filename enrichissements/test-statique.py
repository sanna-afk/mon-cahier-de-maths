"""Contrôle reproductible sans dépendance : python3 enrichissements/test-statique.py."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin,urlsplit
from collections import Counter
import json,re
BASE=Path(__file__).resolve().parent
CAT=json.loads((BASE/'catalogue.json').read_text())
KNOWN=set(CAT['paths'])
CHAPTERS={f'{level}-{n:02d}' for level,chs in CAT['data'].items() for n,*_ in chs}
PAGES=['index.html','glossaire/index.html','enseignants/index.html','revisions/index.html']
class Parser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.tags=[];self.ids=[];self.links=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs);self.tags.append((tag,a))
        if a.get('id'): self.ids.append(a['id'])
        if tag=='a' and 'href' in a:self.links.append(a['href'])
    handle_startendtag=handle_starttag
    def select(self,tag=None,**attrs):
        return [a for t,a in self.tags if (tag is None or t==tag) and all(a.get(k)==v for k,v in attrs.items())]
def cls(a,c):return c in a.get('class','').split()
counts=Counter()
for file in PAGES:
    src=(BASE/file).read_text();p=Parser();p.feed(src)
    assert len(p.ids)==len(set(p.ids)),file
    assert len(p.select('h1'))==1
    assert p.select('html',lang='fr')
    assert p.select('meta',name='viewport')
    url='https://moncahierdemaths.fr/enrichissements/'+file.replace('index.html','')
    assert p.select('link',rel='canonical',href=url)
    assert any("connect-src 'none'" in a.get('content','') for a in p.select('meta',**{'http-equiv':'Content-Security-Policy'}))
    assert not any('style' in a or any(k.lower().startswith('on') for k in a) for _,a in p.tags)
    assert not re.search(r'\[\[|\]\]',src),file
    for t,a in p.tags:
        if t in ('img','script') or (t=='link' and a.get('rel')=='stylesheet'):
            path=a.get('src') or a.get('href')
            assert path and '://' not in path and (BASE/file).parent.joinpath(path).exists(),(file,path)
    for link in p.links:
        if link.startswith('#'):
            assert link[1:] in p.ids,(file,link)
            continue
        u=urlsplit(urljoin(url,link));assert u.netloc=='moncahierdemaths.fr',(file,link)
        path=u.path.lstrip('/')
        if path.startswith('enrichissements/'):
            rel=path[len('enrichissements/'):]
            assert (rel+'index.html' if rel.endswith('/') or not rel else rel) in PAGES,(file,link)
        else:
            assert path in KNOWN,(file,link,path)
            if u.fragment and u.fragment!='a-propos':
                assert re.sub(r'-(point|essentiel)$','',u.fragment) in CHAPTERS,(file,link)
        counts['liens']+=1
    counts['notions']+=sum(cls(a,'definition') for a in p.select('article'))
    counts['ressources']+=sum(cls(a,'resource') for a in p.select('article'))
    counts['parcours']+=sum(cls(a,'track') for a in p.select('section'))
    counts['seances']+=len([a for a in p.select('input') if 'data-session' in a])
    counts['fiches_definition']+=len(p.select('dt'))//2 if file.startswith('glossaire') else 0
notions=[];coverage=set()
for line in (BASE/'glossaire/notions.txt').read_text().splitlines():
    name,category,refs,definition,example,warning=line.split('¦')
    assert all(v.strip() for v in [name,category,refs,definition,example,warning])
    assert name.casefold() not in notions;notions.append(name.casefold())
    for key in refs.split(','):assert key in CHAPTERS;coverage.add(key)
    for text in (definition,example,warning):assert text.count('[[')==text.count(']]')
assert coverage==CHAPTERS
assert counts['notions']==counts['fiches_definition']==len(notions)
assert counts['ressources']==len(CHAPTERS)==156
plans=json.loads((BASE/'revisions/parcours.json').read_text());seen=set()
for p in plans:
    nums=[n for week in p['weeks'] for n in week['chs']]
    assert len(p['weeks'])==4
    assert sorted(nums)==[n for n,*_ in CAT['data'][p['level']]]
    assert p['id'] not in seen;seen.add(p['id'])
assert counts['parcours']==len(plans)==4
assert counts['seances']==sum(len(w['chs']) for p in plans for w in p['weeks'])==56
inventory=json.loads((BASE/'audit/inventaire-html.json').read_text())
assert len(inventory)==169
assert len({r['title'] for r in inventory})==169
assert len({r['description'] for r in inventory})==169
assert all(r['canonical']=='https://moncahierdemaths.fr/'+r['path'].replace('index.html','') and r['lang']=='fr' and r['viewport'] and not r['noindex'] for r in inventory)
assert len(KNOWN)==1277
assert sum(r['links'] for r in inventory)==3915
print('Audit : 169 HTML ; 1 277 URL uniques ; 3 915 href relevés dans les pages du site.')
print('Nouvelles pages :',dict(counts))
print('156/156 chapitres reliés au glossaire. Liens, ID, métadonnées, CSP, ressources : OK.')
