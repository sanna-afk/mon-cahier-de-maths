/* Test réel à lancer sur une machine munie de Chromium/Playwright.
   Aucun déploiement. Serveur local temporaire, sorties PDF en mémoire.
   npm install --no-save playwright && npx playwright install chromium
   node generateurs/test-parcours-mobile.mjs
   CHROMIUM_PATH=/chemin/chromium pour un exécutable système. */
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,dirname,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {LEVELS} from './catalogue.mjs';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const dir=dirname(fileURLToPath(import.meta.url));
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{
 try{
  const path=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
  if(!path.startsWith('/generateurs/')){res.writeHead(404).end();return;}
  const file=resolve(dir,path.slice('/generateurs/'.length));
  if(!file.startsWith(dir+sep)||!Object.hasOwn(types,extname(file))){res.writeHead(404).end();return;}
  const bytes=await readFile(file);res.writeHead(200,{'Content-Type':types[extname(file)]});res.end(bytes);
 }catch{res.writeHead(404).end();}
});
let browser;
try{
 browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
 await new Promise((ok,fail)=>{server.once('error',fail);server.listen(0,'127.0.0.1',ok);});
 const base='http://127.0.0.1:'+server.address().port+'/generateurs/';
 let views=0;
 for(const width of [320,375,414,768,1280])for(const colorScheme of ['light','dark']){
  const page=await browser.newPage({viewport:{width,height:900},colorScheme});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  page.on('dialog',d=>d.accept());
  async function checkLayout(context,printing=false){
   const r=await page.evaluate(({printing})=>{
    const visible=x=>x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden';
    const formulas=[...document.querySelectorAll('.math-content')].filter(visible);
    const bad=formulas.filter(x=>getComputedStyle(x).whiteSpace!=='nowrap').map(x=>x.textContent);
    const sheet=document.querySelector('.print-sheet:not([hidden])');
    const over=printing&&sheet?[...sheet.querySelectorAll('.math-content')].filter(visible).filter(x=>x.getBoundingClientRect().right>sheet.getBoundingClientRect().right+2).map(x=>x.textContent):[];
    return {viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,bad,over};
   },{printing});
   assert(r.scroll<=r.viewport+2,JSON.stringify({context,width,colorScheme,...r}));
   assert.deepEqual(r.bad,[],context+' : formules coupées');assert.deepEqual(r.over,[],context+' : débordement impression');
   assert.deepEqual(errors,[],context+' : erreur JavaScript');views++;
  }
  for(const level of LEVELS){
   await page.goto(base+'parcours.html?niveau='+encodeURIComponent(level),{waitUntil:'networkidle'});
   await page.locator('#plus-level').waitFor();
   assert.equal(await page.locator('#plus-level').inputValue(),level);
   await checkLayout(level+' révision');
   await page.locator('#start-adaptive').click();await page.locator('#plus-question').waitFor();await checkLayout(level+' exercice ciblé');
   await page.locator('#leave-session').click();
   await page.locator('[data-tool=daily]').click();await page.locator('#start-daily').click();
   await checkLayout(level+' défi');await page.locator('#plus-finish').click();await page.locator('#plus-result').waitFor();
   await page.locator('#plus-corrections details').first().locator('summary').click();await checkLayout(level+' correction');
   await page.locator('#result-back').click();
   await page.locator('[data-tool=paper]').click();await page.locator('#paper-kind').selectOption('evaluation');await page.locator('#paper-size').selectOption('5');await page.locator('#paper-variants').selectOption('2');
   await page.locator('#paper-form button[type=submit]').click();await page.locator('#print-sheet .paper-question').first().waitFor();
   assert.equal(await page.locator('#print-sheet .result').count(),0);assert.equal(await page.locator('#print-sheet input').count(),0);assert.equal(await page.locator('#print-sheet .paper-writing').count(),5);
   await checkLayout(level+' fiche A');
   await page.locator('#paper-view').selectOption('B-answer');
   assert.equal(await page.locator('#print-sheet .result').count(),5);
   await checkLayout(level+' corrigé B');await page.locator('#paper-view').selectOption('B-teacher');await checkLayout(level+' grille enseignant B');await page.locator('#paper-view').selectOption('B-answer');
   // Contrôle PDF sur les 10 parcours, à largeur de contenu A4.
   if(width===768&&colorScheme==='light'){
    await page.setViewportSize({width:695,height:1000});await page.emulateMedia({media:'print'});
    await checkLayout(level+' PDF corrigé',true);
    let bytes=await page.pdf({format:'A4',preferCSSPageSize:true});assert(bytes.subarray(0,4).toString()==='%PDF');
    await page.emulateMedia({media:'screen'});await page.locator('#paper-view').selectOption('A-subject');await page.emulateMedia({media:'print'});
    await checkLayout(level+' PDF sujet',true);bytes=await page.pdf({format:'A4',preferCSSPageSize:true});assert(bytes.subarray(0,4).toString()==='%PDF');
    await page.emulateMedia({media:'screen'});await page.setViewportSize({width,height:900});
   }
   await page.locator('[data-tool=errors]').click();await page.locator('#error-list details').first().locator('summary').click();await checkLayout(level+' erreur');
   await page.locator('[data-tool=exam]').click();await checkLayout(level+' examens');
  }
  await page.goto(base+'brevet-blanc.html',{waitUntil:'networkidle'});await checkLayout('brevet sujet');await page.locator('#brevet-correction').click();await checkLayout('brevet corrigé');
  if(width===768&&colorScheme==='light'){await page.setViewportSize({width:695,height:1000});await page.emulateMedia({media:'print'});await checkLayout('brevet corrigé à imprimer',true);const bytes=await page.pdf({format:'A4',preferCSSPageSize:true});assert(bytes.subarray(0,4).toString()==='%PDF');}
  await page.close();
 }
 console.log(views+' vues (10 niveaux, cinq largeurs, deux thèmes), PDF A4 sujet/corrigé : contrôles passés.');
}catch(e){console.error('Contrôle navigateur non terminé : '+e.message);process.exitCode=1;}
finally{if(browser)await browser.close();if(server.listening)await new Promise(ok=>server.close(ok));}
