/* Contrôle en navigateur réel, à exécuter avant publication.
   Depuis la racine : python3 -m http.server 8000
   npm install --no-save playwright && npx playwright install chromium
   node generateurs/test-mobile-college.mjs
   URL_GENERATEURS et CHROMIUM_EXECUTABLE peuvent être renseignés. */
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {COLLEGE_LEVELS as LEVELS,curriculum} from './catalogue.mjs';
import {createTest,MIXED} from './moteur-test.mjs';
import {competenceReport} from './competences.mjs';
const seed=20271228;
const seeded=x=>()=>((x=(Math.imul(x,1664525)+1013904223)>>>0)/2**32);
const {chromium}=createRequire(import.meta.url)('playwright');
const url=process.env.URL_GENERATEURS||'http://127.0.0.1:8000/generateurs/';
const browser=await chromium.launch(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{});
let training=0,sessions=0,questions=0,expressions=0;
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
 for(const width of [320,375,414])for(const colorScheme of ['light','dark']){
  const page=await browser.newPage({viewport:{width,height:844},isMobile:true,hasTouch:true,colorScheme});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(s=>{Math.random=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/2**32);},seed);
  for(const level of LEVELS){
   for(const skill of curriculum[level].skills)for(let d=0;d<3;d++){
    const target=new URL('index.html',url);
    target.searchParams.set('niveau',level);target.searchParams.set('chapitre',skill.chapter);
    target.searchParams.set('notion',skill.id);target.searchParams.set('difficulte',d);
    await page.goto(target.href);
    assert.equal(await page.locator('#level-choice').inputValue(),level);
    assert.equal(await page.locator('#skill').inputValue(),skill.id);
    await page.locator('#hint').click();await page.locator('#reveal').click();
    await verify(page,`${width} ${colorScheme} ${level} ${skill.id} ${d}`);
    assert.deepEqual(errors,[]);training++;
   }
   for(const chapter of [0,...curriculum[level].chapters.map((_,i)=>i+1)]){
    const target=new URL('test.html',url);target.searchParams.set('niveau',level);
    await page.goto(target.href);
    assert.equal(await page.locator('#test-grade').inputValue(),level);
    await page.locator('#test-chapter').selectOption(String(chapter));
    const n=chapter===0?40:5;await page.locator('#test-size').selectOption(String(n));
    const expected=chapter===0?createTest({level,chapter,difficulty:MIXED,size:n},seeded(seed)):null;
    await verify(page,'configuration '+level+' '+width);
    await page.locator('#test-config-form button[type=submit]').click();
    for(let i=0;i<n;i++){
     assert.equal(await page.locator('#test-question-number').textContent(),`Question ${i+1} sur ${n}`);
     await verify(page,`${width} ${colorScheme} ${level} chapitre ${chapter} question ${i+1}`);
     if(expected){
      const a=expected.exercises[i].answer,inputs=page.locator('#test-answer-fields input');
      if(a.kind==='choice'){for(let j=0;j<await inputs.count();j++)if(await inputs.nth(j).inputValue()===a.expected)await inputs.nth(j).check();}
      else for(const [j,f] of (a.kind==='fields'?a.fields:[a]).entries())await inputs.nth(j).fill(f.expected.n+'/'+f.expected.d);
     }else if(i===0){const input=page.locator('#test-answer-fields input').first();if(await input.getAttribute('type')==='radio')await input.check();else await input.fill('1/2');}
     await page.locator('#next-question').click();questions++;
    }
    await verify(page,'confirmation '+level);await page.locator('#accept-confirm').click();
    assert.equal(await page.locator('#test-results').isVisible(),true);
    assert.equal(await page.locator('#test-score').isVisible(),level==='3e');
    assert.equal(await page.locator('#competence-list .competence-card').count(),6);
    if(expected){
     const result=competenceReport(level,expected.exercises.map(exercise=>({exercise,status:'correct'})));
     const states=await page.locator('.competence-card').evaluateAll(cards=>cards.map(c=>c.dataset.mastery));
     assert.deepEqual(states,result.competences.map(c=>c.mastery.id));
     assert.equal(await page.locator('#score-correct').textContent(),'40');
     if(level==='3e')assert.equal(await page.locator('#test-score').textContent(),'20 / 20');
    }
    await page.locator('.mastery-help summary').click();
    await verify(page,`bilan ${width} ${colorScheme} ${level} chapitre ${chapter}`);
    await page.locator('#toggle-corrections').click();
    assert.equal(await page.locator('#correction-list details[open]').count(),n);
    await verify(page,`corrigés ${width} ${colorScheme} ${level} chapitre ${chapter}`);
    assert.deepEqual(errors,[]);sessions++;
   }
  }
  await page.close();
 }
}finally{await browser.close();}
console.log(`${training} entraînements, ${sessions} tests, ${questions} questions, ${expressions} expressions insécables en navigateur réel.`);


