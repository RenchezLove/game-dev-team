// Build the offline site without publishing. Run with Node.js from this directory.
const fs=require('node:fs'),path=require('node:path');
const out=process.env.RG_OUTPUT||'E:/Publisher/RinatGames';
const src=path.join(out,'sources');
const ag=process.env.RG_STORE||'E:/Publisher/AppGallery/2026-12-08';
const load=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'');
const data=f=>'data:'+({'.png':'image/png','.jpg':'image/jpeg','.ttf':'font/ttf'}[path.extname(f)])+';base64,'+fs.readFileSync(f).toString('base64');
const asset=f=>data(path.join(src,f));
const fonts=['manrope','oswald','russoone'];
const pkg=['contrarysurvivor','orbitalrun','dustlinerally'];
const sources=['marevo','orbital-run','dustline-rally'];
const marevoDir=path.join(src,'marevo-rustore');
const marevo=JSON.parse(load(path.join(marevoDir,'source.json')));
if(marevo.listing!=='https://www.rustore.ru/catalog/app/com.renchezlove.contrarysurvivor' ||
   marevo.records.length!==10 || new Set(marevo.records.map(s=>s.sha256)).size!==10)
 throw Error('Expected the ten published Marevo screenshots from RuStore');
const marevoSlides=marevo.records.map(({file,sha256},i)=>{
 if(file!==String(i+1).padStart(2,'0')+'.jpg')throw Error('Incorrect Marevo slide order');
 const f=path.join(marevoDir,file);
 if(require('node:crypto').createHash('sha256').update(fs.readFileSync(f)).digest('hex')!==sha256)
  throw Error('Incorrect Marevo slide '+file);
 return data(f);
});
const games=sources.map((dir,i)=>{
 const versions={};
 for(const locale of ['ru','en','zh-Hans']){
  const meta=JSON.parse(load(path.join(ag,dir,'listing-'+locale+'.json')));
  if(meta.packageName!=='com.renchezlove.'+pkg[i]) throw Error('Package mismatch');
  const shots=path.join(ag,dir,locale);
  versions[locale]={name:meta.name,description:meta.description.split('\n\n').slice(0,2)};
  if(dir==='marevo')continue;
  versions[locale].slides=fs.readdirSync(shots).filter(s=>/^\d\d\.jpg$/.test(s)).sort().map(f=>data(path.join(shots,f)));
  if(versions[locale].slides.length<3)throw Error('Missing game screens');
 }
 return {id:dir,versions,slides:dir==='marevo'?marevoSlides:undefined,store:i===2?null:'https://www.rustore.ru/catalog/app/com.renchezlove.'+pkg[i],
  telegram:['marevogame','OrbitalRunGame',null][i], policy:'https://renchezlove.github.io/marevo/'+['','orbital-run/','rally/'][i]};
});
const args={
 fonts:fonts.map((n,i)=>'@font-face{font-family:'+n+';font-display:swap;font-weight:'+['200 800','200 700','400'][i]+';src:url('+asset(n+'.ttf')+') format("truetype")}').join('\n'),
 licenses:fonts.map(n=>load(path.join(src,n+'.txt'))).join('\n\n').replace(/--/g,'—'),
 logo:asset('intro.png'),
 portrait:data(process.env.RG_PHOTO||'E:/Photos/Фото на документы/Мое фото. На документы и куда либо ещё.png'),
 games:JSON.stringify(games).replace(/</g,'\\u003c')
};
// Keep the full screenshots in the galleries. Frame only the artwork behind the card UI.
async function buildCovers(emit){
 const sharp=require('sharp');
 const source=[
  ['marevo',marevoSlides[4],'a3ad86d155ecb7b961e7c47b3c22b1644e7af551f809257223776ac9f93a913b',235,380,1020,501],
  ['orbital',games[1].versions.en.slides[1],'5b2dd6540b320d7e73da8aaa82ac744188eae972698c21242ba69ea891077f3a',0,377,846,565],
  ['rally',asset('rally-grid.jpg'),'03a48899fb8beec6506e734f61944dd296e580e2889fb94394646063b6759aec',312,171,1260,736]
 ];
 const result={};
 for(const [name,url,hash,left,top,width,height] of source){
  const raw=Buffer.from(url.split(',')[1],'base64');
  if(require('node:crypto').createHash('sha256').update(raw).digest('hex')!==hash)
   throw Error('Review screenshot framing for '+name);
  const cropped=await sharp(raw).extract({left,top,width,height}).webp({quality:91,effort:5,smartSubsample:true}).toBuffer();
  result[name]=emit('assets/cover-'+name+'.webp',cropped);
 }
 return result;
}
function render(values){
 return load(path.join(__dirname,'site.template.html'))
  .replace(/@@(\w+)@@/g,(_,k)=>{if(!values[k])throw Error(k);return values[k]});
}
if(require.main===module){
 const file=path.join(out,'Rinat-Gusev-Games.html');
 buildCovers((name,buffer)=>'data:image/webp;base64,'+buffer.toString('base64')).then(covers=>{
  fs.writeFileSync(file,render({...args,...covers}));
  console.log(file,fs.statSync(file).size,'bytes');
 }).catch(err=>{console.error(err);process.exitCode=1});
}
module.exports={render,args,out,src,fonts,games,buildCovers};
