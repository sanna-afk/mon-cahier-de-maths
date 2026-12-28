/* Navigateur réel : python3 -m http.server 8000 depuis la racine ;
   npm install --no-save playwright ; npx playwright install chromium.
   URL_GENERATEURS et CHROMIUM_EXECUTABLE peuvent être renseignés. */
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {LEVELS,curriculum,generateFor} from './catalogue.mjs';
import {figureFor} from './figures.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const url=process.env.URL_GENERATEURS||'http://127.0.0.1:8000/generateurs/';
const browser=await chromium.launch(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{});
let count=0;
try{for(const width of [320,375,414])for(const colorScheme of ['light','dark']){
 const page=await browser.newPage({viewport:{width,height:844},isMobile:true,hasTouch:true,colorScheme});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{Math.random=()=>0.31415926;});
 for(const level of LEVELS)for(const skill of curriculum[level].skills)for(let d=0;d<3;d++){
  const ex=generateFor(level,skill.id,d,()=>0.31415926);if(!figureFor(ex))continue;
  const u=new URL('index.html',url);u.searchParams.set('niveau',level);u.searchParams.set('chapitre',skill.chapter);u.searchParams.set('notion',skill.id);u.searchParams.set('difficulte',d);await page.goto(u.href);
  const f=page.locator('#exercise-figure svg');assert(await f.isVisible());
  const state=await f.evaluate(svg=>{const box=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal,b=svg.getBBox();return {width:box.width,client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,bounds:b.x>=-1&&b.y>=-1&&b.x+b.width<=vb.width+1&&b.y+b.height<=vb.height+1};});
  assert(state.width>0&&state.scroll<=state.client+1&&state.bounds,JSON.stringify({level,skill:skill.id,d,width,colorScheme,state}));assert.deepEqual(errors,[]);count++;
 }
 await page.close();
}}finally{await browser.close();}
console.log(count+' schémas vérifiés en navigateur, sur trois largeurs mobiles, en clair et sombre.');
