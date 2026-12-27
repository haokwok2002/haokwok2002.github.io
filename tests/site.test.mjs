import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync, statSync} from 'node:fs';
import {join,sep,resolve} from 'node:path';
import {projects, person, nav, citation} from '../src/content.mjs';
const plain=html=>html.replace(/<[^>]+>/g,'').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&');
const root=resolve('.');
const paths=['/index.html','/robots.txt','/sitemap.xml'];
for(const dir of ['assets','en','projects']){
 for(const file of readdirSync(dir,{recursive:true})){
  if(statSync(join(dir,file)).isFile())paths.push('/'+dir+'/'+file.split(sep).join('/'));
 }
}
const read=p=>readFileSync(join(root,p),'utf8');
const files=paths.filter(p=>p.endsWith('.html'));
const docs=new Map(files.map(f=>[f.replace(/index\.html$/,''),read(f)]));
const ids=html=>[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
test('14 self-contained bilingual pages and valid accessibility references',()=>{
 assert.equal(docs.size,2*(projects.length+1));
 for(const [url,text] of docs){
  const htmlIds=ids(text);
  assert.match(text,/^<!doctype html>/);
  assert.equal(new Set(htmlIds).size,htmlIds.length,url);
  assert.equal((text.match(/<h1[ >]/g)||[]).length,1,url);
  for(const [,id] of text.matchAll(/aria-(?:controls|labelledby|describedby)="([^"]+)"/g))assert.ok(htmlIds.includes(id),url+' '+id);
  assert.doesNotMatch(text,/\bundefined\b|\bNaN\b|lorem ipsum|127\.0\.0\.1|C:[\\/]/i);
  const head=JSON.parse(text.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
  assert.equal(head.inLanguage,url.startsWith('/en/')?'en':'zh-CN');
  assert.equal(new URL(head.url).origin,'https://haokwok2002.github.io');
  assert.doesNotMatch(text,/chatgpt\.site/);
  assert.equal(new URL(head.url).pathname,url);
  assert.ok(read('sitemap.xml').includes('<loc>'+head.url+'</loc>'));
  assert.ok(text.includes('rel="canonical" href="'+head.url+'"'));
  assert.ok(text.includes('rel="icon" href="/assets/images/site/favicon.svg"'));
  for(const [,attr,dest] of text.matchAll(/\s(href|src)="([^"]+)"/g)){
   const u=new URL(dest,head.url);
   if(u.protocol==='mailto:'){assert.equal(u.pathname,person.email);continue}
   if(u.origin!==new URL(head.url).origin){
    assert.equal(attr,'href');assert.equal(u.protocol,'https:');continue;
   }
   assert.ok(docs.has(u.pathname)||paths.includes(u.pathname),url+' missing '+dest);
   if(u.hash)assert.ok(ids(docs.get(u.pathname)).includes(u.hash.slice(1)),url+' missing '+u.hash);
  }
  for(const img of text.matchAll(/<img [^>]+>/g))assert.match(img[0],/alt="/);
  assert.doesNotMatch(text,/<audio[^>]*autoplay/);
 }
});
test('Social preview images resolve locally for every page',()=>{
 for(const [url,html] of docs){
  const image=new URL(html.match(/<meta property="og:image" content="([^"]+)"/)[1]);
  assert.equal(image.origin,'https://haokwok2002.github.io');
  assert.ok(paths.includes(image.pathname),url+' missing '+image.pathname);
  const id=url.match(/\/projects\/([^/]+)\//)?.[1];
  if(id){
   assert.ok(image.pathname.endsWith('/'+id+'.webp'));
   const article=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
   assert.equal(article.image,image.href);
  }else assert.equal(image.pathname,'/assets/images/site/west-lake.jpg');
 }
});
test('CSS URLs and fonts resolve locally',()=>{
 const css=read('assets/style.css');
 for(const [,resource] of css.matchAll(/url\(([^)]+?)\)/g))assert.ok(paths.includes(resource),resource);
 assert.match(css,/prefers-reduced-motion/);
 assert.match(css,/portrait-night.webp/);
 assert.ok(paths.filter(f=>f.endsWith('.woff2')).length>=4);
});
test('No private source material, documents or credentials in the public payload',()=>{
 for(const f of paths){
  assert.ok(/\.(?:html|avif|webp|jpg|css|js|svg|mp3|woff2|xml|txt)$/.test(f),f);
  assert.doesNotMatch(f,/resume|\.git|PROJECT_MEMORY|\.env|\.dat|\.pdf|\.pem/i);
  assert.ok(statSync(join(root,f)).size>0);
  if(/\.(?:js|html|svg|xml|txt|css)$/.test(f))assert.doesNotMatch(read(f),/resume\/|\.pdf\b|\.git\/|PROJECT_MEMORY|BEGIN PRIVATE KEY|Bearer\s+[A-Za-z0-9_-]{8,}/i);
 }
});
for(const en of [false,true]){
 const base=en?'/en/':'/';
 test('Complete project index and outcomes '+base,()=>{
  const home=docs.get(base);
  nav.forEach(([id])=>assert.ok(ids(home).includes(id)));
  for(const p of projects){
   const url=base+'projects/'+p.id+'/';
   assert.ok(home.includes('href="'+url+'"'));
   const html=docs.get(url);
   assert.ok(html.includes(p.title[Number(en)]));
   assert.ok(html.includes(p.result[Number(en)]));
   const paragraphs=[...html.matchAll(/<p(?: [^>]*)?>([\s\S]*?)<\/p>/g)].map(x=>plain(x[1]));
   for(const value of [p.intro[Number(en)],...p.sections.map(s=>s[2+Number(en)])]){
     assert.ok(paragraphs.includes(value),url+' edited text or spacing: '+value);
   }
   if(p.url)assert.ok(html.includes(p.url));
  }
  assert.ok(docs.get(base+'projects/fiber/').includes(citation));
  const furnace=docs.get(base+'projects/furnace/');
  const rows=[...furnace.matchAll(/<td>([\d.]+)<\/td><td>([\d.]+)<\/td><td>([\d.]+)%<\/td>/g)];
  assert.deepEqual(rows.map(m=>m.slice(1)),[['1.6435','1.0038','38.92'],['0.0097','0.0075','22.68']]);
  for(const [,before,after,drop] of rows) assert.equal(((1-after/before)*100).toFixed(2),drop);
  assert.match(docs.get(base+'projects/nemotron/'),/48\.58%.*82%/);
 });
}

test('Bilingual copy, metadata and interaction prompts use a neutral narrative voice',()=>{
 const firstPerson=/我|本人|\b(?:I|[Mm]e|[Mm]y|[Mm]ine|[Mm]yself|[Ww]e|[Uu]s|[Oo]ur|[Oo]urs|[Oo]urselves)\b/u;
 for(const [url,html] of docs){
  const surface=html.replace(/<(style|script)\b[^>]*>[\s\S]*?<\/\1>/gu,' ');
  const strings=[surface.replace(/<[^>]*>/gu,' '),...[...surface.matchAll(/\b(?:alt|title|content|aria-label|data-explanation)="([^"]*)"/gu)].map(m=>m[1])];
  for(const s of strings)assert.equal(firstPerson.exec(s)?.[0],undefined,url+' '+s.slice(0,55));
 }
 assert.doesNotMatch(read('assets/app.js'),/我|本人|\b(?:I|me|my|we|us|our)\b/);
});
for(const base of ['/','/en/']){
 test('Diagrams, exercises and case controls '+base,()=>{
  const article=(id)=>docs.get(base+'projects/'+id+'/');
  const field=article('biomass');
  const views=[...field.matchAll(/data-crop="(\d+)" data-x="([\d.]+)" data-y="([\d.]+)"/g)];
  assert.equal(views.length,3);
  assert.equal(new Set(views.map(m=>m[3])).size,3);
  assert.match(field,/aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Enter"/);
  for(const [,id,x,y] of views){
   assert.ok(Number(x)>=0&&Number(x)<=100&&Number(y)>=0&&Number(y)<=100);
   assert.ok(field.includes('data-caption="'+id+'"'));
  }
  assert.match(field,/data-caption="free"/);
  for(const id of ['biomass','intent','nemotron'])assert.ok(ids(article(id)).includes('examples'));
  for(const id of ['intent','nemotron']){
   const html=article(id);
   assert.equal((html.match(/data-example="/g)||[]).length,3);
   assert.equal((html.match(/data-sample="/g)||[]).length,3);
   for(const [,panel,n] of html.matchAll(/aria-controls="([^"]+)" data-example="(\d+)"/g))assert.ok(html.includes('id="'+panel+'" data-sample="'+n+'"'));
  }
  const history=article('intent');
  assert.equal((history.match(/<ol data-duration="3">/g)||[]).length,3);
  assert.equal((history.match(/<ol data-duration="1"/g)||[]).length,3);
  const items=article('nemotron').split('data-sample=').slice(1);
  const answers=[];
  for(const item of items){
   const options=[...item.matchAll(/data-answer="([^"]+)" data-correct="(true|false)" data-explanation="([^"]+)"/g)];
   assert.equal(options.length,3);
   assert.equal(new Set(options.map(x=>x[3])).size,3);
   for(const [, , ,ref] of options)assert.ok(item.includes('<template id="'+ref+'"><span class="sentence">'));
   const correct=options.filter(x=>x[2]==='true');
   assert.equal(correct.length,1);answers.push(correct[0][1]);
  }
  assert.deepEqual(answers,['BRG',String(7*3-1),[...'▲●◆'].reverse().join('')]);
  for(const id of ['fiber','furnace'])assert.match(article(id),/class="example process/);
  assert.match(article('robocon'),/class="example scoring"/);
 });
}
test('Viewfinder setup runs after page helpers are initialized',()=>{
 const js=read('assets/app.js');
 assert.ok(js.indexOf('const clampFrame=')!==-1);
 assert.ok(js.indexOf('const clampFrame=')<js.indexOf('setInterval(time,1000);'));
 assert.match(js,/field\.setPointerCapture\(event\.pointerId\)/);
 for(const name of ['pointermove','pointercancel','lostpointercapture','ArrowUp','ArrowDown'])assert.ok(js.includes(name));
});
