/* Test navigateur réel, hors production. Depuis la racine :
   npm install --no-save playwright && npx playwright install chromium
   python3 -m http.server 8000
   node generateurs/test-mobile.mjs
   URL_GENERATEURS et CHROMIUM_EXECUTABLE peuvent être renseignés. */
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {SKILLS} from './sixieme.mjs';
const url=process.env.URL_GENERATEURS||'http://127.0.0.1:8000/generateurs/';
const browser=await chromium.launch(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{});
let checked=0,expressions=0,scrolls=0;
try {
  for(const width of [320,375,414])for(const colorScheme of ['light','dark']){
    const page=await browser.newPage({viewport:{width,height:844},isMobile:true,hasTouch:true,colorScheme});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    for(const s of SKILLS)for(let d=0;d<3;d++){
      const target=new URL(url);
      target.searchParams.set('chapitre',s.chapter);target.searchParams.set('notion',s.id);target.searchParams.set('difficulte',d);
      await page.goto(target.href);
      await page.locator('#hint').click();
      await page.locator('#reveal').click();
      const state=await page.evaluate(()=>{
        const math=[...document.querySelectorAll('.math-content')].filter(el=>el.getClientRects().length);
        const problems=[];let scrolls=0;
        for(const el of math){
          const box=el.parentElement;const own=getComputedStyle(el),outer=getComputedStyle(box);
          if(own.whiteSpace!=='nowrap'||outer.whiteSpace!=='nowrap')problems.push('expression sécable : '+el.textContent);
          if(el.scrollWidth>el.clientWidth+1)problems.push('contenu mathématique débordant : '+el.textContent);
          const range=document.createRange(),textY=[];
          for(const node of el.childNodes)if(node.nodeType===Node.TEXT_NODE&&node.textContent.trim()){
            range.selectNodeContents(node);
            for(const r of range.getClientRects())if(r.width>0)textY.push(r.top);
          }
          // Les fractions empilées sont volontairement exclues de ce test de ligne.
          if(textY.length>1&&Math.max(...textY)-Math.min(...textY)>2)problems.push('calcul sur plusieurs lignes : '+el.textContent);
          if(box.scrollWidth>box.clientWidth+1){
            scrolls++;
            box.scrollLeft=0;
            if(el.getBoundingClientRect().left<box.getBoundingClientRect().left-1)problems.push('début du calcul inaccessible : '+el.textContent);
            box.scrollLeft=box.scrollWidth;
            if(box.scrollLeft<1)problems.push('défilement impossible : '+el.textContent);
            box.scrollLeft=0;
          }
        }
        return {pageWidth:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth,problems,expressions:math.length,scrolls};
      });
      const name=s.id+' / '+d+' / '+width+'px / '+colorScheme;
      assert(state.pageWidth<=state.viewport+1,name+' : débordement page '+JSON.stringify(state));
      assert.deepEqual(state.problems,[],name);
      assert.deepEqual(errors,[],name+' : erreurs JavaScript');
      assert(state.expressions>0,name+' : aucune expression rendue');
      checked++;expressions+=state.expressions;scrolls+=state.scrolls;
    }
    await page.close();
  }
} finally {await browser.close();}
console.log(`${checked} parcours mobiles ; ${expressions} expressions insécables ; ${scrolls} défilements locaux contrôlés.`);
