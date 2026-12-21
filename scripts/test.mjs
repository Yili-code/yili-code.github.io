import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';
import { projects } from '../src/data.ts';
const require = createRequire(import.meta.url);
const axe = require.resolve('axe-core/axe.min.js');
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3000';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] });
const context = await browser.newContext({ viewport: { width: 1440, height: 960 }, colorScheme: 'light', permissions: ['clipboard-read','clipboard-write'] });
const page = await context.newPage();
const errors=[];
page.on('pageerror',error=>errors.push(error.message));
page.on('response',response=>{
  if(response.status()>=400 && response.url().startsWith(base)) errors.push(response.status()+' '+response.url());
});
async function visit(path) {
  const response = await page.goto(new URL(path,base).href);
  assert.equal(response?.status(), 200, path);
}
const paths = new Set(['/favicon.svg','/images/share.png','/sitemap.xml','/sitemap-index.xml','/robots.txt','/resume.pdf']);
try {
  await visit('/');
  await page.waitForURL('**/en/');
  assert.equal(await page.locator('h1').textContent(),'Yili');
  const heroCanvas = page.locator('.hero-orbit');
  assert.equal(await page.locator('.hero-motion').count(),0);
  assert.equal(await page.locator('footer a[href="mailto:yili.code@gmail.com"]').count(),1);
  await page.waitForFunction(()=>document.querySelector('.hero-orbit')?.width > 300);
  const openingFrame = await heroCanvas.evaluate(canvas=>canvas.toDataURL());
  await page.waitForFunction(frame=>document.querySelector('.hero-orbit')?.toDataURL() !== frame,openingFrame);
  await page.waitForTimeout(4700);
  const settledFrame = await heroCanvas.evaluate(canvas=>canvas.toDataURL());
  await page.waitForTimeout(160);
  assert.equal(await heroCanvas.evaluate(canvas=>canvas.toDataURL()),settledFrame);
  await page.evaluate(()=>window.scrollTo(0,600));
  await page.waitForFunction(()=>Number.parseFloat(document.querySelector('.site-background').style.getPropertyValue('--background-scroll'))>0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await page.locator('.site-background').evaluate(node=>window.getComputedStyle(node).transform),'none');
  await page.waitForTimeout(150);
  const reducedFrame = await heroCanvas.evaluate(canvas=>canvas.toDataURL());
  await page.waitForTimeout(160);
  assert.equal(await heroCanvas.evaluate(canvas=>canvas.toDataURL()),reducedFrame);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await visit('/en/');
  await page.locator('#achievements .achievement-item.scroll-waiting').first().waitFor({state:'attached'});
  const firstAchievement = page.locator('#achievements .achievement-item').first();
  await firstAchievement.scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>!document.querySelector('#achievements .achievement-item').classList.contains('scroll-waiting'));
  await page.waitForFunction(()=>Number(document.querySelector('.home-world').style.getPropertyValue('--world-entry'))>0);
  await page.evaluate(()=>window.scrollTo(0,0));
  await visit('/en/projects/welfarebridge/');
  await page.evaluate(()=>window.scrollTo(0,600));
  await page.waitForFunction(()=>Number.parseFloat(document.querySelector('.site-background').style.getPropertyValue('--background-scroll'))>0);

  const routes=['','projects/','about/','resume/','connect/',...projects.map(project=>'projects/'+project.slug+'/')];
  for(const lang of ['en','zh-tw']) {
    for(const route of routes) {
      const path='/'+lang+'/'+route;
      await visit(path);
      assert.equal(await page.locator('h1').count(),1,path);
      assert.equal(await page.locator('.site-background').count(),1,path);
      assert.equal(await page.locator('html').getAttribute('lang'),lang==='en'?'en':'zh-TW',path);
      assert.equal(new URL(await page.locator('link[rel=canonical]').getAttribute('href')).pathname,path);
      assert.equal(await page.locator('link[rel=alternate][hreflang]').count(),3);
      if(route==='projects/') {
        assert.equal(await page.locator('.project-card:visible').count(),projects.length);
        assert.equal(await page.locator('main input[type="search"], main select').count(),0);
      }
      const links=await page.locator('a[href^="/"],img[src^="/"]').evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href')||node.getAttribute('src')));
      links.forEach(link=>paths.add(link));
      if(['','projects/','about/','resume/','connect/','projects/welfarebridge/'].includes(route)) {
        // Scan settled colors, independently of the scroll transition tested above.
        await page.emulateMedia({reducedMotion:'reduce'});
        for(const mode of ['light','dark']) {
          await page.evaluate(theme=>document.documentElement.dataset.theme=theme,mode);
          await page.addScriptTag({path:axe});
          const violations=await page.evaluate(async()=> (await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(({id,nodes})=>[id,nodes.map(node=>node.target)]));
          assert.deepEqual(violations,[],path+' '+mode+' accessibility');
        }
        await page.emulateMedia({reducedMotion:'no-preference'});
      }
    }
  }
  for(const path of paths) {
    const response=await context.request.get(new URL(path,base).href);
    assert.equal(response.status(),200,path);
    if(path.endsWith('.pdf')) assert.equal((await response.body()).subarray(0,5).toString(),'%PDF-');
  }
  for(const lang of ['en','zh-tw']) {
    await visit('/'+lang+'/achievements/');
    await page.waitForURL('**/'+lang+'/#achievements');
    assert.equal(await page.locator('#achievements .achievement-item').count(),7);
    assert.equal(await page.locator('#achievement-status').count(),0);
    assert.match(await page.locator('#achievements').innerText(),/CiteCheck/);
    assert.match(await page.locator('#achievements').innerText(),/HandoffLock/);
  }
  await visit('/');
  await page.waitForURL('**/zh-tw/');
  await page.locator('#theme').click();
  assert.equal(await page.locator('#theme').getAttribute('aria-pressed'),'true');
  await visit('/en/connect/');
  assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
  await page.locator('#copy-link').click();
  await page.waitForFunction(()=>document.querySelector('#copy-status')?.textContent==='Link copied.');
  assert.ok((await page.evaluate(()=>navigator.clipboard.readText())).endsWith('/en/connect/'));
  await page.locator('#theme').click();
  for(const width of [320,360,390,768,1024,1280,1440,1920]) {
    await page.setViewportSize({width,height:900});
    for(const route of ['/en/','/zh-tw/','/en/projects/','/zh-tw/projects/handofflock/','/zh-tw/connect/']) {
      await visit(route);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth), route+' overflow at '+width);
    }
  }
  await page.setViewportSize({width:390,height:844});
  await visit('/en/');
  await page.locator('#menu-toggle').click();
  assert.equal(await page.locator('#menu-toggle').getAttribute('aria-expanded'),'true');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#menu-toggle').getAttribute('aria-expanded'),'false');
  if(process.env.SCREENSHOTS) {
    await mkdir('qa',{recursive:true});
    for(const [name,route,width,height] of [
      ['home','/en/',1440,960],['mobile','/en/',390,844],
      ['projects','/en/projects/',1440,960],['case','/en/projects/welfarebridge/',1440,960],
      ['achievements','/zh-tw/#achievements',1440,960],['connect','/zh-tw/connect/',390,844],
    ]) {
      await page.setViewportSize({width,height});
      await visit(route);
      await page.screenshot({path:'qa/'+name+'.png',fullPage:true});
    }
    await page.locator('#theme').click();
    await page.screenshot({path:'qa/connect-dark.png',fullPage:true});
  }
  assert.deepEqual(errors,[]);
  const missing=await context.request.get(new URL('/path-that-does-not-exist/',base).href);
  assert.equal(missing.status(),404);
  const custom404=await context.request.get(new URL('/404.html',base).href);
  assert.match(await custom404.text(),/Page not found/);
  console.log('Passed '+(routes.length*2)+' localized routes, '+paths.size+' unique links/assets, both themes, WCAG scans, clipboard, downloads and 8 viewport widths.');
} finally {
  await browser.close();
}
