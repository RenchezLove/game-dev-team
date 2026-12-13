const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
const out=process.env.RG_OUTPUT||'E:/Publisher/RinatGames';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.RG_CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 try {
  const page=await browser.newPage({locale:'ru-RU',viewport:{width:390,height:844},offline:true});
  const errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
  await page.goto(pathToFileURL(process.argv[2]||path.join(out,'Rinat-Gusev-Games.html')).href);
  await page.evaluate(()=>document.fonts.ready);
  for(const s of ['.symbol','.lettering','.scenery']){
   assert((await page.locator(s).evaluateAll(els=>Promise.all(els.map(async el=>{
    const url=getComputedStyle(el).backgroundImage;
    if(!url.startsWith('url("data:image/'))return false;
    const im=new Image();im.src=url.slice(5,-2);await im.decode();return im.naturalWidth>0;
   })))).every(Boolean),s);
  }
  const capture=name=>page.screenshot({path:path.join(out,name+'.png'),fullPage:true,animations:'disabled'});
  const expected=JSON.parse(require('node:fs').readFileSync(path.join(out,'sources/marevo-rustore/source.json'),'utf8')).records;
  assert.equal(expected.length,10);
  await capture('phone');
  assert.equal(await page.locator('#author img').evaluate(i=>i.naturalWidth>0),true);
  assert.equal(await page.locator('.card').count(),3);
  assert.equal(await page.locator('.games .download').count(),2);
  assert.equal(await page.locator('.contact').getAttribute('href'),'https://t.me/Rinat_Gamedev');
  assert.equal(await page.locator('.identity h2').textContent(),'Ринат Гусев');
  for(const w of [1200,741,320,390]){
   await page.setViewportSize({width:w,height:900});
   if(w===1200)await capture('desktop');
   for(const lang of ['ru','zh-Hans','en']){
    await page.locator('[data-lang="'+lang+'"]').click();
    await page.evaluate(()=>document.fonts.ready);
    assert(await page.evaluate(()=>document.body.scrollWidth<=innerWidth&&Array.from(document.querySelectorAll('.card')).every(c=>c.querySelector('.title').getBoundingClientRect().top>=c.getBoundingClientRect().top)),w+' '+lang);
   }
  }
  for(const lang of ['ru','zh-Hans','en']){
   await page.locator('[data-lang="'+lang+'"]').click();
   for(let i=0;i<3;i++){
    await page.locator('.play').nth(i).click();
    await page.locator('#shot').evaluate(im=>im.decode());
    if(i===0){
     assert.equal(await page.locator('.track button').count(),10);
     if(lang==='ru')await capture('marevo-gallery');
     for(const [index,record] of expected.entries()){
      await page.locator('.track button').nth(index).click();
      const digest=await page.locator('#shot').evaluate(async im=>{
       await im.decode();
       const bytes=Uint8Array.from(atob(im.src.split(',')[1]),c=>c.charCodeAt(0));
       return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
      });
      assert.equal(digest,record.sha256,lang+' slide '+record.file);
     }
     await page.locator('.track button').first().click();
    }
    if(i===1&&lang==='ru')await capture('gallery');
    await page.locator('#next').click();
    assert.equal(await page.locator('.track button').nth(1).getAttribute('aria-current'),'true');
    await page.keyboard.press('ArrowLeft');
    assert.equal(await page.locator('.track button').first().getAttribute('aria-current'),'true');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('dialog').isVisible(),false);
   }
  }
  console.log(await page.evaluate(async()=>{for(const g of games)for(const v of Object.values(g.versions))for(const src of g.slides||v.slides){const i=new Image();i.src=src;await i.decode()}return games.map(g=>Object.values(g.versions).map(v=>[v.name,(g.slides||v.slides).length]))}));
  assert.deepEqual(errors,[]);
  console.log('PASS offline, screenshots, portrait, widths, language controls, gallery navigation, links');
 } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
