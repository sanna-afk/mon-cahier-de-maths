/* Navigateur réel (Playwright), à lancer avant publication.
   python3 -m http.server 8000, puis node generateurs/test-mobile-session.mjs.
   URL_TEST et CHROMIUM_EXECUTABLE peuvent être renseignés. */
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const url=process.env.URL_TEST||'http://127.0.0.1:8000/generateurs/test.html';
const browser=await chromium.launch(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{});
let sessions=0,questions=0,expressions=0;
async function verify(page,label){
 const state=await page.evaluate(()=>{
  const issues=[],math=[...document.querySelectorAll('.math-content')].filter(el=>el.getClientRects().length);
  for(const el of math){
   const box=el.parentElement;const range=document.createRange(),textY=[];
   if(getComputedStyle(el).whiteSpace!=='nowrap'||getComputedStyle(box).whiteSpace!=='nowrap')issues.push('expression sécable : '+el.textContent);
   if(el.scrollWidth>el.clientWidth+1)issues.push('contenu débordant : '+el.textContent);
   for(const node of el.childNodes)if(node.nodeType===Node.TEXT_NODE&&node.textContent.trim()){
    range.selectNodeContents(node);for(const r of range.getClientRects())if(r.width>0)textY.push(r.top);
   }
   if(textY.length>1&&Math.max(...textY)-Math.min(...textY)>2)issues.push('calcul sur plusieurs lignes : '+el.textContent);
   if(box.scrollWidth>box.clientWidth+1){box.scrollLeft=0;if(el.getBoundingClientRect().left<box.getBoundingClientRect().left-1)issues.push('début inaccessible');box.scrollLeft=box.scrollWidth;if(box.scrollLeft<1)issues.push('défilement impossible');box.scrollLeft=0;}
  }
  return {pageWidth:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth,issues,expressions:math.length};
 });
 assert(state.pageWidth<=state.viewport+1,label+' : débordement page '+JSON.stringify(state));assert.deepEqual(state.issues,[],label);expressions+=state.expressions;
}
try{
 for(const width of [320,375,414,768,1280])for(const colorScheme of ['light','dark']){
  const page=await browser.newPage({viewport:{width,height:844},isMobile:width<=414,hasTouch:width<=414,colorScheme});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  // Revue des 19 chapitres à chaque largeur mobile et des vues mixtes.
  const chapters=width<=414?Array.from({length:20},(_,i)=>i):[0,1,7,9,13,18,19];
  for(const chapter of chapters){
   await page.goto(url);await page.locator('#test-chapter').selectOption(String(chapter));await page.locator('#test-size').selectOption(chapter===0?'40':'5');await verify(page,'configuration '+width+' '+colorScheme);
   await page.locator('#test-config-form button[type=submit]').click();assert.equal(await page.locator('#test-results').isVisible(),false);
   const n=chapter===0?40:5;
   for(let i=0;i<n;i++){
    assert.equal(await page.locator('#test-question-number').textContent(),`Question ${i+1} sur ${n}`);
    await verify(page,`${width} ${colorScheme} chapitre ${chapter}, question ${i+1}`);
    // Une réponse volontairement quelconque pour exercer les champs et le retour.
    if(i===0){const input=page.locator('#test-answer-fields input').first();if(await input.getAttribute('type')==='radio')await input.check();else await input.fill('1/2');}
    await page.locator('#next-question').click();questions++;
   }
   await verify(page,'confirmation '+width);await page.locator('#cancel-confirm').click();assert.equal(await page.locator('#test-question-number').textContent(),`Question ${n} sur ${n}`);
   await page.locator('#finish-test').click();await page.locator('#accept-confirm').click();assert.equal(await page.locator('#test-results').isVisible(),true);
   await page.locator('#toggle-corrections').click();assert.equal(await page.locator('#correction-list details[open]').count(),n);await verify(page,`corrigés ${width} ${colorScheme} chapitre ${chapter}`);
   assert.equal(await page.locator('#correction-list details').count(),n);assert.deepEqual(errors,[]);sessions++;
  }
  await page.close();
 }
}finally{await browser.close();}
console.log(`${sessions} sessions, ${questions} questions, ${expressions} expressions insécables en navigateur réel.`);
