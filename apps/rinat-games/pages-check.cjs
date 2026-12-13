const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const http=require('node:http');
const out=process.env.RG_OUTPUT||'E:/Publisher/RinatGames';
const live=process.argv.includes('--live');
const root=path.join(out,'pages');
const server=http.createServer((req,res)=>{
 const file=req.url==='/games/'?'index.html':req.url.slice(7);
 if(!req.url.startsWith('/games/')||!(/^(index\.html|assets\/(shots\/)?[a-z0-9-]+\.(webp|woff2))$/i.test(file))||!fs.existsSync(path.join(root,file))){
  res.writeHead(404);res.end();return;
 }
 res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.webp':'image/webp','.woff2':'font/woff2'})[path.extname(file)]);
 res.end(fs.readFileSync(path.join(root,file)));
});
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.RG_CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 try {
  if(!live)await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
  const url=live?'https://renchezlove.github.io/games/':'http://127.0.0.1:'+server.address().port+'/games/';
  for(const mobile of [true,false]){
   const page=await browser.newPage({locale:'ru-RU',viewport:mobile?{width:390,height:844}:{width:1200,height:940},isMobile:mobile,hasTouch:mobile});
   const errors=[],requested=new Set();
   page.on('pageerror',e=>errors.push(String(e)));
   page.on('requestfailed',r=>errors.push(r.url()+' '+r.failure()?.errorText));
   page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
   page.on('request',r=>requested.add(r.url()));
   await page.goto(url,{waitUntil:'networkidle',timeout:45000});
   await page.evaluate(()=>document.fonts.ready);
   assert.equal(await page.locator('.card').count(),3);
   assert(![...requested].some(s=>s.includes('/shots/')));
   assert.equal(await page.locator('.games .download').count(),2);
   assert.equal(await page.locator('.contact').getAttribute('href'),'https://t.me/Rinat_Gamedev');
   await page.locator('#author img').evaluate(i=>i.decode());
   assert(await page.evaluate(()=>document.fonts.check('700 16px oswald')&&document.fonts.check('400 16px russoone')&&document.fonts.check('600 16px manrope')));
   for(const selector of ['.symbol','.scenery'])await page.locator(selector).evaluateAll(els=>Promise.all(els.map(async el=>{
    const i=new Image();i.src=getComputedStyle(el).backgroundImage.slice(5,-2);await i.decode()
   })));
   for(const name of ['marevo','orbital','rally'])assert(requested.has(url+'assets/cover-'+name+'.webp'),name);
   assert(!requested.has(url+'assets/covers.webp'));
   const capture=name=>page.screenshot({path:path.join(out,(live?'live-':'local-')+name+'.png'),fullPage:true,animations:'disabled'});
   await capture(mobile?'phone':'desktop');
   console.log(url,mobile?'phone':'desktop',await page.evaluate(()=>performance.getEntriesByType('resource').map(e=>[e.name.split('/').pop(),e.transferSize])));
   for(const lang of ['ru','en','zh-Hans']){
    await page.locator('[data-lang="'+lang+'"]').click();
    assert(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
    for(let i=0;i<3;i++){
     await page.locator('.card .play').nth(i).click();
     await page.locator('#pause').click();
     const img=page.locator('#shot');
     await img.evaluate(im=>im.decode());
     const first=await img.getAttribute('src');
     if(i===0)assert.equal(await page.locator('.track button').count(),10);
     await page.locator('#next').click();
     await img.evaluate(im=>im.decode());
     assert.notEqual(await img.getAttribute('src'),first);
     await page.locator('#close').click();
    }
   }
   if(mobile)console.log('decoded gallery files',await page.evaluate(async()=>{
    const urls=games.flatMap(g=>g.slides||Object.values(g.versions).flatMap(v=>v.slides));
    await Promise.all(urls.map(async s=>{const im=new Image();im.src=s;await im.decode()}));return urls.length;
   }));
   assert.deepEqual(errors,[]);
   await page.close();
  }
  console.log('PASS');
 }finally{if(server.listening)server.close();await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
