// Add the station to the approved painted map without repainting surrounding terrain.
// Inputs: UE export of the station actors/components, existing map PNG, game config.
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('./sharp-runtime');

async function main() {
  const [surveyFile, existing, configFile, output] = process.argv.slice(2);
  const survey = JSON.parse(await fs.readFile(surveyFile, 'utf8'));
  const config = await fs.readFile(configFile, 'utf8');
  const {width, height} = await sharp(existing).metadata();
  const corner = key => config.match(new RegExp('^' + key + '=\\(X=([-\\d.]+),Y=([-\\d.]+)\\)', 'm')).slice(1).map(Number);
  const tl = corner('MapWorldTopLeft'), br = corner('MapWorldBottomRight');
  const scale = [width/(br[0]-tl[0]), height/(br[1]-tl[1])];
  const project = pos => [(pos[0]-tl[0])*scale[0], (pos[1]-tl[1])*scale[1]];
  const all = survey.actors.flatMap(a => a.meshes);
  const exactlyOne = mesh => {
    const hits = all.filter(s => s.mesh === mesh);
    if (hits.length !== 1) throw Error('Expected one station mesh: ' + mesh);
    return hits[0];
  };
  const hut = exactlyOne('SM_ScientistShed'), pump = exactlyOne('SM_PumpingUnit'),
    canopy = exactlyOne('SM_Awning'), van = exactlyOne('SM_UAZ452_Body'), panel = exactlyOne('SM_GeneratorPanel');
  const fences = all.filter(m => m.mesh === 'SM_Fence_Section');
  if (fences.length < 3) throw Error('Station fence missing');
  const bounds = m => {
    const [x,y] = project(m.center);
    const rx = Math.abs(m.extent[0]*scale[0]), ry = Math.abs(m.extent[1]*scale[1]);
    return [x-rx, y-ry, x+rx, y+ry];
  };
  const areas = [...fences, hut, pump, canopy, van].map(bounds);
  const x0 = Math.min(...areas.map(b => b[0])), x1 = Math.max(...areas.map(b => b[2]));
  const y0 = Math.min(...areas.map(b => b[1])), y1 = Math.max(...areas.map(b => b[3]));
  const shape = [], push = s => shape.push(s);
  const line = (x,y,xx,yy,color,w,opacity=1) => push(`<path d="M${x},${y} L${xx},${yy}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" opacity="${opacity}"/>`);
  const at = (mesh, items) => {const [x,y]=project(mesh.center); push(`<g transform="translate(${x} ${y})">${items}</g>`);};
  let seed=91027;
  const rnd = () => ((seed = (Math.imul(seed,1664525)+1013904223)>>>0) / 4294967296);
  const yard = `M${x0-1},${y0-1} q${(x1-x0)*.46},-2 ${x1-x0+2},1 l1,${(y1-y0)*.54} q-3,6 -18,9 l-14,6 -9,9 -9,-1 -2,-8 3,-7 -10,-3Z`;
  push(`<defs><filter id="soft" x="-35%" y="-35%" width="170%" height="170%"><feGaussianBlur stdDeviation="3"/></filter><clipPath id="yard"><path d="${yard}"/></clipPath><linearGradient id="earth" x2=".8" y2="1"><stop stop-color="#6b542f"/><stop offset=".48" stop-color="#806039"/><stop offset="1" stop-color="#8e7047"/></linearGradient><linearGradient id="tank" x2="0" y2="1"><stop stop-color="#404b45"/><stop offset=".27" stop-color="#9ca296"/><stop offset=".53" stop-color="#656f64"/><stop offset="1" stop-color="#383e38"/></linearGradient></defs>`);
  push(`<path d="${yard}" fill="url(#earth)" filter="url(#soft)" opacity=".91"/><g clip-path="url(#yard)">`);
  for(let i=0;i<1300;i++){
    const x=x0-2+rnd()*(x1-x0+4),y=y0-3+rnd()*(y1-y0+6);
    line(x,y,x+.2+rnd()*1.5,y-.1-rnd()*.6,i%4===0?'#d4ab78':i%4===1?'#4c3b25':'#948161',rnd()*.64+.22,.2+rnd()*.32);
  }
  push('</g>');
  for(const fence of fences){
    const [l,t,r,b]=bounds(fence), horizontal=(r-l)>(b-t);
    const x=horizontal?l:(l+r)/2, xx=horizontal?r:x, y=horizontal?(b+t)/2:t, yy=horizontal?y:b;
    line(x+1.2,y+2,xx+1.2,yy+2,'#352e24',2,.65);
    line(x,y,xx,yy,'#3b3429',1.45);line(x,y-.4,xx,yy-.4,'#aaa28a',.6);
    for(let i=0;i<=2;i++){const f=i/2, px=x+(xx-x)*f,py=y+(yy-y)*f;line(px,py+.5,px-.35,py-1.6,'#645746',1);line(px-.3,py-1.5,px+.2,py-1.6,'#d0b38b',.65);}
  }
  at(canopy,'<path d="M-5,-3l8,-1 4,9 -9,2Z" fill="#382e22" opacity=".8"/><path d="M-4,-6l8,.5 1,10 -9,1Z" fill="#575845" stroke="#413b2b" stroke-width=".8"/><path d="M-4,-6l4,2 4,-1.5 M0,-4v8" fill="none" stroke="#a49b78" stroke-width=".7"/>');
  at(pump,'<path d="M-7,-3l12,-1 3,6 -14,2Z" fill="#4a3e32"/><path d="M-7,-4l12,-1 3,5 -14,2Z" fill="#928a75" stroke="#504c41" stroke-width=".6"/><path d="M0,-.8h4.5q2.2,0 2.2,2.1v2.4h3.3" stroke="#452e20" fill="none" stroke-width="2.1"/><path d="M0,-1.3h4.5q2.2,0 2.2,2.1v2.4h3.3" stroke="#b37c55" fill="none" stroke-width="1"/><rect x="-5.5" y="-2.8" width="6" height="4.3" rx="1.2" fill="url(#tank)" stroke="#343c36" stroke-width=".7"/><path d="M-4.3,-2v2.7m1.3,-2.8v2.8m1.2,-2.8v2.8" stroke="#bec2a6" stroke-width=".55"/><circle cx="1.3" cy="-.7" r="2.2" fill="url(#tank)" stroke="#3b4338" stroke-width=".65"/>');
  at(panel,'<path d="M-1.8,-1.5h3.8v3.8h-3.8Z" fill="#524b3e" stroke="#2f2c23" stroke-width=".6"/><path d="M-2,-1.8l3.7,-.3 .5,.8 -4,.3Z" fill="#b9ac8b"/>');
  at(van,'<g transform="rotate(-20)"><path d="M-2,-5Q-4,-5 -4,0v5q.4,2 5,2l2,-1V-4Z" fill="#332e24" opacity=".65" transform="translate(1.3 1.8)"/><rect x="-3.2" y="-6" width="6.3" height="12" rx="1.4" fill="#4d5545" stroke="#363a2e" stroke-width=".9"/><rect x="-2.4" y="-4.8" width="4.7" height="2.6" rx=".7" fill="#313d3b"/><path d="M-2,-1.6l3.9,-.3 .3,5.3 -4.4,.4Z" fill="#74775c"/><path d="M-2,-5.5l4,.2m-4.3,6.8v2.9" stroke="#bbb491" stroke-width=".55"/><path d="M-.7,.5l1,-.4m-1,2.7l1.2,-.6" stroke="#946c4a" stroke-width=".65"/></g>');
  for(const crate of all.filter(m=>m.mesh==='SM_BanditCrate')){
    at(crate,'<rect x="-1.1" y="-1.1" width="2.5" height="2.1" fill="#736042" stroke="#433926" stroke-width=".5"/><path d="M-1,-1l2.2,-.1m-2,1.8l1.8,-1.4" stroke="#b79a6f" stroke-width=".45"/>');
  }
  const atlas=path.resolve(__dirname,'../../assets/pda_map_pipeline/landmark-atlas.png');
  let roof=await sharp(atlas).extract({left:865,top:460,width:340,height:303}).png().toBuffer();
  roof=await sharp(roof).trim({background:'#00000000',threshold:45,lineArt:true}).png().toBuffer();
  const [hx,hy]=project(hut.center), hWidth=Math.round(2*hut.extent[0]*-scale[0]*1.3), hHeight=Math.round(2*hut.extent[1]*-scale[1]*1.35);
  roof=await sharp(roof).resize(hWidth,hHeight,{fit:'fill'}).modulate({brightness:1.13,saturation:.88}).png().toBuffer();
  const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${shape.join('')}</svg>`);
  await fs.mkdir(path.dirname(output),{recursive:true});
  await sharp(existing).composite([{input:overlay},{input:roof,left:Math.round(hx-hWidth/2),top:Math.round(hy-hHeight/2)}]).png().toFile(output);
  console.log(JSON.stringify({output,size:[width,height],station:project(survey.midpoint),extent:[x0,y0,x1,y1]}));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
