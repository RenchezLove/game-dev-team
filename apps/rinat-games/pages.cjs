// Produce only the deployable static site. Never copy source directories into pages.
const fs=require('node:fs'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const sharp=require('sharp');
const {render,args,out,src,fonts,games,buildCovers}=require('./build.cjs');
const root=path.join(out,'pages');
const base='https://renchezlove.github.io/games/';
const dir=path.join(root,'assets');
const python=process.env.RG_PYTHON||path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe');
fs.mkdirSync(path.join(dir,'shots'),{recursive:true});
function emit(file,b){fs.writeFileSync(path.join(root,file),b);return file}
async function encode(data,name,width,quality){
 const raw=Buffer.from(data.split(',')[1],'base64');
 const image=sharp(raw).rotate();
 if(width)image.resize({width,withoutEnlargement:true});
 return emit('assets/'+name+'.webp',await image.webp({quality,effort:5,smartSubsample:true}).toBuffer());
}
async function gallery(prefix,slides){
 const files=[];
 for(let n=0;n<slides.length;n++)
  files.push(await encode(slides[n],'shots/'+prefix+'-'+(n+1),0,89));
 return files;
}
(async()=>{
 const css=fonts.map((name,i)=>{
  const file='assets/'+name+'.woff2';
  execFileSync(python,['-c','import sys;from fontTools.ttLib import TTFont;f=TTFont(sys.argv[1],recalcTimestamp=False);f.flavor="woff2";f.save(sys.argv[2])',path.join(src,name+'.ttf'),path.join(root,file)],
   {env:{...process.env,PYTHONPATH:path.join(out,'font-tools')}});
  return '@font-face{font-family:'+name+';font-display:swap;font-weight:'+['200 800','200 700','400'][i]+';src:url("'+file+'") format("woff2")}';
 }).join('\n');
 emit('assets/fonts.txt',fonts.map(n=>fs.readFileSync(path.join(src,n+'.txt'),'utf8')).join('\n\n'));
 const logo=await encode(args.logo,'studio',0,94);
 const covers=await buildCovers(emit);
 const portrait=await encode(args.portrait,'rinat',480,87);
 for(const game of games){
  if(game.slides)game.slides=await gallery(game.id,game.slides);
  for(const [code,v] of Object.entries(game.versions)){
   if(v.slides)v.slides=await gallery(game.id+'-'+code,v.slides);
  }
 }
 const html=render({fonts:css,licenses:'Font licenses: assets/fonts.txt',logo,...covers,portrait,games:JSON.stringify(games).replace(/</g,'\\u003c')})
  .replace('</title>','</title>\n'+[
    '<link rel="canonical" href="'+base+'">',
    '<meta property="og:url" content="'+base+'">',
    '<meta property="og:type" content="website">',
    '<meta property="og:title" content="Ринат Гусев — Игры для Android">',
    '<meta property="og:description" content="Марево, Orbital Run и Ралли пустошей. Смотрите игровые кадры, скачивайте игры и пишите мне в Telegram.">',
    '<meta property="og:image" content="'+base+games[0].slides[0]+'">',
    '<link rel="preload" href="'+covers.marevo+'" as="image" fetchpriority="high">',
    '<link rel="preload" href="assets/manrope.woff2" as="font" type="font/woff2" crossorigin>'
  ].join('\n'))
  .replace('<img src="assets/rinat.webp"','<img loading="lazy" decoding="async" src="assets/rinat.webp"');
 if(/data:image\/(?:jpeg|png)|file:\/|[a-z]:[\\/]Users|@@\w+@@/i.test(html))throw Error('Local or embedded asset in page');
 emit('.nojekyll','');emit('index.html',html);
 console.log('HTML bytes:',Buffer.byteLength(html));
})().catch(err=>{console.error(err);process.exitCode=1});
