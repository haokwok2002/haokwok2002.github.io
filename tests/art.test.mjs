import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,statSync} from 'node:fs';
import {sep} from 'node:path';
import {runInNewContext} from 'node:vm';
import {lakeScene,headArt,picture} from '../src/art/images.mjs';
import {projects} from '../src/content.mjs';
const data=url=>readFileSync('.'+url);
const size=url=>statSync('.'+url).size;
const siteImages=readdirSync('assets/images',{recursive:true})
 .filter(name=>!name.startsWith('bg'+sep)&&statSync('assets/images/'+name).isFile())
 .map(name=>'/assets/images/'+name.split(sep).join('/'));
test('The legacy background collection keeps all original images',()=>{
 const names=['about','embrace','hero','portrait','ran','shinichi'];
 const files=[...names.flatMap(name=>[name+'.jpg',name+'.webp']),'helix.svg','petal.svg'];
 for(const file of files)assert.ok(size('/assets/images/bg/'+file)>0,file);
});
const samples=[[320,568,1,720],[390,844,2,1080],[430,932,3,1440],[768,1024,2,1440],
 [820,1180,1,1080],[844,390,1,1920],[1440,900,1,1920],[1920,1080,1.25,2560],
 [2560,1440,1,2560],[1440,900,2,3840],[3840,2160,2,3840]];
test('Only the chosen daylight or night painting and matching ink are preloaded',()=>{
 for(const [w,h,d,expected] of samples)for(const night of [true,false])for(const save of [false,true]){
  const links=[];
  const scene=lakeScene(w,h,d,night,save);
  const mobile=expected<=1440;
  assert.equal(scene.size,save?(mobile?720:1920):expected);
  assert.equal(scene.key,mobile?(night?'portrait-night':'portrait-day'):(night?'night':'lake'));
  const context={innerWidth:w,innerHeight:h,devicePixelRatio:d,location:{hash:''},navigator:{connection:{saveData:save}},
   document:{createElement:()=>({}),documentElement:{dataset:{theme:night?'night':'day'}},head:{append:link=>links.push(link)}}};
  context.window=context;
  const run=home=>runInNewContext(headArt(home).slice(8,-9),context);
  run(true);
  assert.deepEqual(links.map(l=>l.href),[scene.plate,scene.ink]);
  assert.ok(links.every(l=>l.fetchPriority==='high'&&l.as==='image'));
  assert.ok(size(scene.fallback)>0&&size(scene.plate)>0&&size(scene.ink)>0);
  links.length=0;run(false);assert.equal(links.length,0);
  context.location.hash='#life';run(true);assert.equal(links.length,0);
 }
});
test('All picture candidates resolve, meet their width descriptors and use local fallbacks',()=>{
 const available=new Set(siteImages.filter(url=>url.endsWith('.avif')));
 const html=['/index.html',...projects.map(p=>'/projects/'+p.id+'/index.html')].map(u=>data(u).toString()).join('');
 for(const [,list] of html.matchAll(/srcset="([^"]+)"/g)){
  let prev=0;
  for(const entry of list.split(', ')){
   const [,url,w]=entry.match(/^(\/assets\/images\/(?:[a-z0-9-]+\/)+[a-z0-9-]+\.avif) (\d+)w$/);
   assert.ok(+w>prev);prev=+w;
   const file=data(url);
   assert.equal(file.toString('ascii',4,12),'ftypavif');
   const i=file.indexOf('ispe');
   assert.ok(i>0&&file.readUInt32BE(i+8)===+w,url);
   available.delete(url);
  }
 }
 for(const [w,h,d] of samples)for(const n of [false,true])available.delete(lakeScene(w,h,d,n,false).plate);
 assert.deepEqual([...available],[]);
 for(const [,markup] of html.matchAll(/<picture (.*?)<\/picture>/g)){
  assert.match(markup,/<img [^>]*width="\d+" height="\d+" src="\/assets\/images\/(?:[a-z0-9-]+\/)+[a-z-]+\.webp" alt="/);
 }
});
test('Every site image is referenced by a page, a CSS fallback or the responsive cover',()=>{
 const pages=['/index.html',...projects.map(p=>'/projects/'+p.id+'/index.html')];
 const markup=[...pages,...pages.map(p=>'/en'+p),'/assets/style.css'].map(p=>data(p).toString()).join('\n');
 const used=new Set(markup.match(/\/assets\/images\/[a-z0-9/-]+\.(?:avif|webp|jpg|svg)/g));
 for(const [w,h,d] of samples)for(const night of [false,true]){
  const {plate,ink,fallback}=lakeScene(w,h,d,night,false);
  used.add(plate);used.add(ink);used.add(fallback);
 }
 assert.deepEqual([...used].sort(),[...siteImages].sort());
});
test('Thumbs stay small, article images remain detailed and pasture crops share one file',()=>{
 let bytes=0;
 for(const {id} of projects){
  const card=picture(id,'card');
  assert.match(card,/loading="lazy"/);assert.doesNotMatch(card,/-1\d{3}\.avif/);
  assert.match(picture(id,'lead'),/1784w/);
  assert.doesNotMatch(picture(id,'lead'),/loading="lazy"/);
  assert.match(picture(id,'next'),/-400\.avif/);
  assert.doesNotMatch(picture(id,'next'),/-720\.avif/);
  bytes+=size('/assets/images/projects/'+id+'/'+id+'-400.avif');
 }
 assert.ok(bytes<100000);
 const field=data('/projects/biomass/index.html').toString();
 const views=[...field.matchAll(/<source [^>]*srcset="(\/assets\/images\/projects\/biomass\/biomass-[^"]+)" sizes="([^"]+)"/g)];
 assert.equal(views.length,3);
 assert.equal(new Set(views.map(v=>v[1]+v[2])).size,1);
 assert.match(picture('desk','desk'),/loading="lazy"/);
 assert.match(picture('shore','shore'),/inlet-760/);
});
test('The four ink layers are local, passive, reduced-motion aware, and share painting coordinates',()=>{
 for(const id of ['lake','night','portrait-day','portrait-night']){
  const orientation=id.startsWith('portrait')?'portrait':'landscape';
  const svg=data('/assets/images/hero/'+orientation+'/'+id+'-ink.svg').toString();
  assert.ok(svg.includes(id.startsWith('portrait')?'viewBox="0 0 910 1727"':'viewBox="0 0 1672 941"'));
  assert.match(svg,/prefers-reduced-motion:no-preference/);
  assert.match(svg,/class="boat"/);assert.match(svg,/id="swifts"/);
  assert.equal((svg.match(/href="#level"/g)||[]).length,4);
  assert.doesNotMatch(svg,/<script|<image|<foreignObject|href="(?!#)/i);
  const ids=new Set([...svg.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]));
  for(const [,ref] of svg.matchAll(/(?:url\(#|href="#)([\w-]+)/g))assert.ok(ids.has(ref),ref);
 }
 assert.doesNotMatch(data('/assets/app.js').toString(),/\.glints/);
});
