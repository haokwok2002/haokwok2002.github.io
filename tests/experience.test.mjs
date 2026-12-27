import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {projects,bio,experience,objects} from '../src/content.mjs';
import {lines} from '../src/typography/typeset.mjs';
import {stopsFor,positionAt,destination,wheelTarget,glideFor,installPaging} from '../assets/sections.js';

const read=path=>readFileSync(path,'utf8');
const app=read('assets/app.js');
const site=read('index.html'), english=read('en/index.html');
const plain=s=>s.replace(/<[^>]*>/g,'').replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>');
test('Sentence and phrase layout preserves the words, spaces, punctuation and measurements',()=>{
  const pairs=[...bio,...experience.map(e=>e.note),...objects.map(o=>o.slice(-2))];
  for(const p of projects)pairs.push(p.short,p.intro,...p.sections.map(s=>s.slice(-2)));
  for(const [cn,en] of pairs)for(const [i,text] of [cn,en].entries()){
    const html=lines(text,!!i);
    assert.equal(plain(html),text);
    assert.ok(html.startsWith('<span class="sentence">'));
    const count=Array.from(new Intl.Segmenter(i?'en':'zh-Hans',{granularity:'sentence'}).segment(text)).length;
    assert.equal(html.split('class="sentence"').length-1,count);
  }
  for(const [phrase,isEn] of [['1,024 × 2,048 像素',false],['0.020 nm',false],['0.020 nm',true],['7 × 3 − 1 = 20',true],['Zhejiang University',true]]){
    assert.ok(lines(phrase,isEn).includes('<span class="phrase">'+phrase+'</span>'));
  }
  assert.match(lines('One. Two?',true),/One\. <\/span><span class="sentence">Two\?/);
  assert.doesNotMatch(lines('<script>test & "text"</script>',true),/<script>/);
});
test('The Alimama dates agree on the home timeline, card and article',()=>{
  for(const [prefix,date] of [['','2026.05 — 2026.09'],['en/','May – Sep 2026']]){
    const home=read(prefix+'index.html'),article=read(prefix+'projects/intent/index.html');
    assert.ok(home.includes('<div class="date">'+date+'</div>'));
    assert.ok(home.includes('<span class="period">'+date+'</span>'));
    assert.ok(article.includes('Alimama <span>·</span> '+date));
    assert.doesNotMatch(home+article,/2026\.09\.15|Sep 15, 2026/);
  }
});
test('Four desk objects have paired buttons, a single local halo each and a note',()=>{
  for(const html of [site,english]){
    for(const [key] of objects){
      assert.equal(html.split('data-object="'+key+'"').length-1,2);
      assert.equal(html.split('aria-controls="note-'+key+'"').length-1,2);
      assert.ok(html.includes('class="illumination light-'+key+'"'));
      assert.ok(html.includes('id="halo-'+key+'"'));
      assert.ok(read('assets/style.css').includes('[data-focus='+key+'] .light-'+key));
    }
    const svg=html.match(/<svg class="desk-light"[^]*?<\/svg>/)[0];
    assert.match(svg,/aria-hidden="true"/);
    assert.doesNotMatch(svg,/<(?:path|rect|ellipse|linearGradient|animate)\b|lamp-|falloff-/);
    const circles=[...svg.matchAll(/<circle class="illumination light-(\w+)" cx="(\d+)" cy="(\d+)" r="(\d+)" fill="url\(#halo-\1\)"/g)];
    assert.equal(circles.length,4);
    for(const [,key,x,y,r] of circles){
      const [,left,top]=objects.find(item=>item[0]===key);
      assert.ok(Math.hypot(x-left*15.36,y-top*10.24)<r*.28);
      assert.ok(Math.hypot(x-1276,y-322)>Number(r)+65,'Lamp must stay unchanged');
    }
  }
});
test('Explicit keyboard commands cover long panels and keep a bounded return',()=>{
  const rects=Array.from({length:6},(_,i)=>({top:i?i*736+64:0,bottom:(i+1)*736+64}));
  const snaps=stopsFor(rects,64,800,3680);
  assert.deepEqual(snaps,[0,736,1472,2208,2944,3680]);
  assert.equal(destination(snaps,735.75,1),1472);
  assert.equal(destination(snaps,736.4,-1),0);
  assert.equal(destination(snaps,3680,1),undefined);
  const padded=stopsFor([{top:0,bottom:800},{top:800,bottom:1549},{top:1549,bottom:2285}],64,800,1485);
  assert.deepEqual(padded,[0,736,1485]);
  const tall=stopsFor([{top:0,bottom:800},{top:800,bottom:3015},{top:3015,bottom:3751}],64,800,2951);
  assert.ok(tall.includes(2215)&&tall.includes(2951));
  for(let i=1;i<tall.length;i++)assert.ok(tall[i]-tall[i-1]<=736);
  for(const dir of [1,-1]){
    const path=Array.from({length:101},(_,i)=>positionAt(1472,1472+736*dir,3680,i/100));
    const oriented=path.map(y=>(y-1472)*dir);
    assert.equal(Math.max(...oriented),748);
    assert.equal(oriented.at(-1),736);
    assert.ok(oriented.slice(0,74).every((n,i)=>n<=oriented[i+1]));
    assert.ok(oriented.slice(74,-1).every((n,i)=>n>=oriented[i+75]));
  }
});
test('Only the last quarter of a real section boundary attracts a wheel gesture',()=>{
  const panels=Array.from({length:6},(_,i)=>({top:i?64+736*i:0,bottom:64+(i+1)*736}));
  const target=(y,d)=>wheelTarget({panels,header:64,height:800,limit:3680,y},d);
  for(let i=0;i<5;i++){
    const lower=i*736,upper=lower+736;
    for(const pixels of [1,14,100,368,500,551]){
      assert.equal(target(lower+pixels,1),undefined);
      assert.equal(target(upper-pixels,-1),undefined);
    }
    for(const pixels of [552,601,705,734]){
      assert.equal(target(lower+pixels,1),upper);
      assert.equal(target(upper-pixels,-1),lower);
    }
    assert.equal(target(lower+552,-1),undefined);
    assert.equal(target(upper-552,1),undefined);
    assert.equal(target(upper,1),undefined);
    assert.equal(target(lower,-1),undefined);
  }
  assert.equal(target(0,-1),undefined);
  assert.equal(target(3680,1),undefined);
});
test('Tall projects scroll freely inside the section, entering from either end',()=>{
  const panels=[{top:0,bottom:800},{top:800,bottom:2350},{top:2350,bottom:3086}];
  const target=(y,d)=>wheelTarget({panels,header:64,height:800,limit:2286,y},d);
  assert.equal(target(552,1),736);
  for(const y of [736,746,900,1125,1480,1550]){
    for(const d of [-1,1])assert.equal(target(y,d),undefined);
  }
  assert.equal(target(2101,1),undefined);
  assert.equal(target(2102,1),2286);
  assert.equal(target(1735,-1),undefined);
  assert.equal(target(1734,-1),1550);
  assert.equal(target(184,-1),0);
});

// Model browser-owned wheel movement separately from JavaScript scrollTo calls.
// Run the clock deterministically, without a scroll-end signal or idle timer.
function scrollFixture({reduced=false,article=false,frameMs=16}={}){
  const events={},options={},moves=[],jobs=new Map();
  let clock=0,seq=0;
  function schedule(fn,delay){jobs.set(++seq,{fn,at:clock+delay});return seq}
  function advance(ms){
    const end=clock+ms;
    while(jobs.size){
      const [id,job]=[...jobs].sort((a,b)=>a[1].at-b[1].at)[0];
      if(job.at>end)break;
      clock=job.at;jobs.delete(id);job.fn(clock);
    }
    clock=end;
  }
  const win={scrollY:0,innerHeight:800,performance:{now:()=>clock},matchMedia:()=>({matches:reduced}),
    addEventListener:(name,fn,opts)=>{events[name]=fn;options[name]=opts},
    scrollTo:({top})=>{moves.push(top);win.scrollY=top;events.scroll()},
    requestAnimationFrame:fn=>schedule(fn,frameMs),cancelAnimationFrame:id=>jobs.delete(id)};
  const doc={getElementById:()=>!article,documentElement:{scrollHeight:4480},
    querySelector:s=>s==='.mast'?{getBoundingClientRect:()=>({height:64})}:null,
    querySelectorAll:()=>Array.from({length:6},(_,i)=>({getBoundingClientRect:()=>({top:(i?64+736*i:0)-win.scrollY,bottom:64+736*(i+1)-win.scrollY})}))};
  installPaging(win,doc);
  function wheel(deltaY,extras={}){
    let consumed=false;
    events.wheel({deltaY,deltaX:0,deltaMode:0,target:{},cancelable:true,...extras,
      preventDefault(){assert.equal(this.cancelable,true);consumed=true}});
    return consumed;
  }
  function native(y){win.scrollY=y;events.scroll()}
  return {win,options,events,moves,advance,wheel,native};
}
test('A notch, the middle of the page and even 74.9% stay exactly where the reader stops',()=>{
  const {moves,win,wheel,native,advance}=scrollFixture();
  assert.equal(wheel(100),false);native(100);advance(800);
  assert.equal(win.scrollY,100);
  for(const delta of [4,5,7,18,37,21,11,6,3,-1,1]){
    assert.equal(wheel(delta),false);native(win.scrollY+delta);advance(12);
  }
  native(368);advance(1800);
  assert.deepEqual(moves,[]);
  assert.equal(win.scrollY,368);
  assert.equal(wheel(183),false);native(551);advance(1100);
  assert.deepEqual(moves,[]);
  assert.equal(win.scrollY,551);
  assert.equal(wheel(1,{deltaMode:1}),false);
  native(572);advance(16);
  assert.ok(win.scrollY>572&&win.scrollY<736,'continue on the first frame');
  advance(850);
  assert.equal(win.scrollY,736);
  assert.ok(moves.every(n=>n<=736),'do not bounce back');
});
test('The continuation starts at the incoming speed, slows monotonically and ends at rest',()=>{
  for(const distance of [2,12,57,184,230,480]){
    for(const speed of [.015,.35,.5,1,2.5,5,45]){
      const {duration,progress}=glideFor(distance,speed);
      assert.ok(duration>=85&&duration<=750);
      assert.equal(progress(0),0);
      assert.equal(progress(1),1);
      assert.equal(progress(1.5),1);
      let last=Infinity;
      for(let i=1;i<=200;i++){
        const v=distance*(progress(i/200)-progress((i-1)/200))/(duration/200);
        assert.ok(v>=-1e-9&&v<=last+1e-9);
        last=v;
      }
      assert.ok(last<.05);
    }
  }
  for(const speed of [.4,.8,1.5,2.8]){
    const {duration,progress}=glideFor(184,speed);
    assert.ok(Math.abs(progress(.0001)*184/(duration*.0001)-speed)<.002);
  }
});
test('Crossing 75% glides immediately, even while wheel events keep arriving',()=>{
  function run(dir,frameMs,speed){
    const {native,wheel,advance,moves,win}=scrollFixture({frameMs});
    const target=dir>0?1472:736;
    const threshold=target-184*dir;
    const step=dir*speed*frameMs;
    let y=threshold-step*10;
    native(y);
    for(let i=0;i<10;i++){
      assert.equal(wheel(step),false);
      advance(frameMs);y+=step;native(y);
    }
    assert.equal(moves.length,0);
    // There is deliberately no release, timeout or scrollend between ticks.
    for(let i=0;i<6;i++){
      assert.equal(wheel(step),true);
      advance(frameMs);
      assert.equal(moves.length,i+1);
    }
    const v=(moves[0]-threshold)*dir/frameMs;
    assert.ok(v>speed*.86&&v<=speed+.01,'no second acceleration from rest');
    advance(850);
    assert.equal(win.scrollY,target);
    assert.ok(moves.every((n,i)=>dir*(target-n)>=0&&(!i||dir*(n-moves[i-1])>=0)));
    return moves.length*frameMs;
  }
  for(const dir of [-1,1]){
    const slower=run(dir,16,.5),faster=run(dir,16,2);
    assert.ok(slower>faster*2);
    assert.ok(Math.abs(run(dir,8,2)-faster)<=16);
  }
});
test('A decaying trackpad tail cannot restart motion, a new notch always works',()=>{
  const {native,wheel,advance,win,moves}=scrollFixture();
  wheel(600);native(600);
  for(let i=0;i<19;i++){
    assert.equal(wheel(24-i),true);
    advance(16);
  }
  assert.equal(win.scrollY,736);
  const n=moves.length;
  assert.equal(wheel(4),true);
  assert.equal(wheel(100),false);
  native(836);advance(900);
  assert.equal(win.scrollY,836);assert.equal(moves.length,n);
});
test('Spaced, fading samples settle at the boundary without blocking a renewed gesture',()=>{
  const {wheel,native,advance,win}=scrollFixture();
  native(510);
  for(const step of [20,15,10]){
    assert.equal(wheel(step),false);
    advance(120);native(win.scrollY+step);
  }
  for(const step of [9,8,8,7,6,5,4,3,2,1]){
    advance(120);
    assert.equal(wheel(step),true,'fading step '+step);
  }
  assert.equal(win.scrollY,736);
  advance(120);assert.equal(wheel(10),false);
  native(746);advance(450);assert.equal(win.scrollY,746);
});
test('Changes to focus, layout, navigation and the scroll direction can interrupt mid-glide',()=>{
  for(const name of ['pointerdown','touchstart','hashchange','resize','focusin','pagehide','popstate','click']){
    const {events,moves,wheel,native,advance,win}=scrollFixture();
    wheel(580);native(580);advance(40);
    const y=win.scrollY,count=moves.length;
    assert.ok(y>580&&y<736);
    events[name]();advance(900);
    assert.equal(win.scrollY,y);assert.equal(moves.length,count);
  }
  const {moves,wheel,native,advance,win}=scrollFixture();
  wheel(600);native(600);advance(80);
  assert.ok(win.scrollY>600&&win.scrollY<736);
  const count=moves.length;
  assert.equal(wheel(-100),false);native(516);advance(900);
  assert.equal(moves.length,count);
  assert.equal(win.scrollY,516);
  wheel(-360);native(156);advance(1000);
  assert.equal(win.scrollY,0);
  assert.ok(moves.every(n=>n>=0));
});
test('Native scroll advancing ahead of a non-cancelable frame is never pulled backwards',()=>{
  const {moves,wheel,native,advance,win}=scrollFixture();
  wheel(556);native(556);advance(16);
  assert.equal(wheel(80,{cancelable:false}),false);
  native(680);advance(16);assert.ok(win.scrollY>680,'do not wait for the curve to catch up');
  native(748);advance(600);
  assert.equal(win.scrollY,748);
  assert.ok(moves.every(n=>n<=736));
});
test('Articles, modifiers and unassisted scrolling never arm a wheel finish',()=>{
  for(const extras of [{ctrlKey:true},{altKey:true},{metaKey:true},{shiftKey:true},{deltaX:800},{defaultPrevented:true},{target:{closest:()=>true}}]){
    const {wheel,native,moves,advance}=scrollFixture();
    wheel(600,extras);native(600);advance(900);assert.deepEqual(moves,[]);
  }
  for(const article of [true,false]){
    const {wheel,native,moves,advance}=scrollFixture({article});
    if(article)wheel(600);
    native(600);advance(900);assert.deepEqual(moves,[]);
  }
});
test('Reduced motion skips the spring and explicit page keys keep their stops',()=>{
  const {wheel,native,moves,events,advance}=scrollFixture({reduced:true});
  wheel(40);native(368);advance(1000);assert.deepEqual(moves,[]);
  wheel(190);native(558);advance(1000);assert.deepEqual(moves,[736]);
  const key=key=>events.keydown({target:{},key,preventDefault(){}});
  key('PageDown');key('PageUp');
  assert.deepEqual(moves,[736,1472,736]);
});
test('Music respects saved pauses and plays on the first allowed action after autoplay is blocked',async()=>{
  for(const home of [site,english]){
    assert.match(home,/<audio id="audio" loop preload="none" src="\/assets\/audio\/Theme\.mp3"/);
  }
  assert.doesNotMatch(site+english+app,/lakeside\.mp3|湖畔，下午四点|Lakeside, 4 PM/);
  assert.ok(readFileSync('assets/audio/Theme.mp3').length>2000000);
  assert.match(app,/init\(\);\s*startMusic\(\);/);
  const saved={},events={};let attempts=0;
  const fake={volume:.32,paused:true,currentTime:0,duration:93.96,
    play:async()=>{if(++attempts===1)throw Object.assign(new Error(),{name:'NotAllowedError'});fake.paused=false},
    pause:()=>{fake.paused=true}};
  const document={body:{classList:{toggle(){}}},addEventListener:(name,fn)=>events[name]=fn};
  const context={audio:fake,read:k=>saved[k],save:(k,v)=>saved[k]=v,document,notice:()=>assert.fail('Unexpected notice'),
    $:()=>({setAttribute(){}}),t:a=>a};
  const logic=app.slice(app.indexOf('const initialVolume='),app.indexOf('async function copy'));
  const run=()=>runInNewContext(logic+';({startMusic,play,timestamp})',{...context});
  const player=run();
  await player.startMusic();
  assert.equal(attempts,1);
  assert.equal(fake.paused,true);
  events.click({isTrusted:true,target:{closest:()=>true}});
  assert.equal(attempts,1);
  events.click({isTrusted:true,target:{}});
  assert.equal(fake.paused,false);
  assert.equal(attempts,2);
  player.play();
  assert.equal(saved.music,'off');
  assert.equal(fake.paused,true);
  const again=run();
  await again.startMusic();
  events.click({isTrusted:true,target:{}});
  assert.equal(attempts,2);
  assert.equal(again.timestamp(94),'1:34');
});
