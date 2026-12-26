'use strict';
const $=(s,context=document)=>context.querySelector(s);
const $$=(s,context=document)=>Array.from(context.querySelectorAll(s));
const root=document.documentElement;
const audio=$('#audio');
const t=(zh,en)=>root.lang==='en'?en:zh;
const read=k=>{try{return localStorage.getItem('hg.'+k)}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem('hg.'+k,v)}catch{}};
const sections=$$('[data-nav]').map(link=>link.dataset.nav);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clock=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'Asia/Shanghai',hour12:false});
let active, pending=false, noticeTimer;
function notice(message){
  const bar=$('#notice');bar.textContent=message;bar.classList.add('visible');
  clearTimeout(noticeTimer);
  noticeTimer=setTimeout(()=>{bar.classList.remove('visible');bar.textContent=''},2500);
}
function time(){
  const el=$('#clock');
  if(el && !document.hidden)el.textContent=clock.format(new Date());
}
function currentSection(){
  if(!$('#home'))return 'work';
  if(window.innerHeight+scrollY>=root.scrollHeight-4)return 'contact';
  return sections.reduce((id,s)=>$('#'+s).getBoundingClientRect().top<innerHeight*.33?s:id,'home');
}
function trackScroll(){
  pending=false;
  $('.mast').classList.toggle('scrolled',scrollY>28);
  const next=currentSection();
  if(active===next)return;
  active=next;
  $$('[data-nav]').forEach(el=>{
    if(el.dataset.nav===active)el.setAttribute('aria-current','location');
    else el.removeAttribute('aria-current');
  });
  const language=$('.language');
  if($('#home'))language.hash=active==='home'?'':active;
  else if($('#examples'))language.hash=exampleAnchor();
}
// The raster and ink always change together. A stale decode cannot undo a
// recent theme switch, route change or device rotation.
let currentLake, lakeObserver, resizeLake;
function renderLake(){
  const layer=$('.scenery');
  if(!layer||!window.lakeScene||layer.parentElement.classList.contains('resting'))return;
  const scene=window.lakeScene();
  if(layer.dataset.request===scene.plate)return;
  layer.dataset.request=scene.plate;
  const moment=root.dataset.theme;
  const picture=document.createElement('picture'),source=document.createElement('source');
  const plate=new Image(),ink=new Image();
  picture.className='panorama';
  source.type='image/avif';source.srcset=scene.plate;
  for(const image of [plate,ink]){
    image.alt='';image.decoding='async';image.fetchPriority='high';image.draggable=false;
  }
  ink.className='ink';
  picture.append(source,plate);
  // The second image is a sibling, outside picture, so it never selects srcset.
  const load=(img,url)=>new Promise((resolve,reject)=>{
    img.onload=resolve;img.onerror=reject;img.src=url;
  });
  const base=load(plate,scene.fallback).catch(()=>{
    source.remove();return load(plate,scene.fallback);
  });
  const pen=load(ink,scene.ink).then(()=>ink,()=>null);
  Promise.all([base,pen]).then(async([,drawing])=>{
    if(plate.decode)await plate.decode().catch(()=>{});
    if(!layer.isConnected||layer.dataset.request!==scene.plate)return;
    const frame=document.createElement('div');
    frame.className='painting';frame.dataset.moment=moment;
    frame.append(picture);
    if(drawing)frame.append(drawing);
    layer.replaceChildren(frame);
  }).catch(()=>{if(layer.dataset.request===scene.plate)delete layer.dataset.request});
}
function observeLake(){
  if(lakeObserver)lakeObserver.disconnect();
  currentLake=$('.view');
  if(!currentLake||!('IntersectionObserver' in window))return;
  if(/^#(about|education|work|life|contact)$/.test(location.hash))currentLake.classList.add('resting');
  lakeObserver=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.target!==currentLake)continue;
      currentLake.classList.toggle('resting',!entry.isIntersecting);
      if(entry.isIntersecting)renderLake();
    }
  },{rootMargin:'120px 0px'});
  lakeObserver.observe(currentLake);
}
window.addEventListener('resize',()=>{
  clearTimeout(resizeLake);
  resizeLake=setTimeout(renderLake,115);
});
function setTheme(night){
  root.dataset.theme=night?'night':'day';
  renderLake();
  const label=night?t('切换日景','Switch to day'):t('切换夜景','Switch to night');
  const btn=$('[data-action=theme]');
  btn.title=label;btn.setAttribute('aria-label',label);
  $('meta[name=theme-color]').content=night?'#06152d':'#c6e7ff';
}
function setCollection(layout){
  $('.collection')?.classList.toggle('list',layout==='list');
  $$('.switch button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.action===layout));
}
function setNote(key){
  const desk=$('.desk');
  if(!desk)return;
  desk.dataset.focus=key;
  $$('.notes article').forEach(el=>{
    const selected=el.id==='note-'+key;
    togglePanel(el,selected);
    el.classList.toggle('visible',selected);
  });
  $$('[data-object]').forEach(el=>el.setAttribute('aria-pressed',key===el.dataset.object));
}
function menu(show=false){
  $('.mast').classList.toggle('expanded',show);
  $('[data-action=menu]').setAttribute('aria-expanded',show);
}
function player(show=false){
  $('#player').hidden=!show;
  $('[data-action=player]').setAttribute('aria-expanded',show);
}
const initialVolume=.32;
let autoPending=read('music')!=='off';
let requestNumber=0;
function syncPlayer(){
  const playing=!audio.paused&&!audio.ended&&!audio.error;
  document.body.classList.toggle('playing',playing);
  const label=playing?t('暂停','Pause'):t('播放','Play');
  const btn=$('.now .control');
  btn.title=label;btn.setAttribute('aria-label',label);
  if($('.track'))$('.track span:last-child').textContent=label+t('《Theme》',' Theme');
  $('.volume input').value=Math.round(audio.volume*100);
  progress();
}
function timestamp(s){
  return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
}
function progress(){
  $('#elapsed').textContent=timestamp(Math.floor(audio.currentTime));
  if(Number.isFinite(audio.duration))$('#duration').textContent=timestamp(Math.round(audio.duration));
}
async function startMusic(manual=false){
  if(!audio.paused||(!manual&&(!autoPending||document.hidden||!audio.volume)))return;
  const attempt=++requestNumber;
  try{
    await audio.play();
    if(attempt!==requestNumber)return;
    autoPending=false;
    if(manual)save('music','on');
  }catch(error){
    if(attempt!==requestNumber||error.name==='AbortError')return;
    // A blocked first visit can resume on a real click, tap or key press.
    autoPending=!manual&&error.name==='NotAllowedError';
    if(manual)notice(t('暂时无法播放音乐，请重试','Music is unavailable right now. Try again.'));
  }finally{syncPlayer()}
}
function play(){
  autoPending=false;
  if(!audio.paused){
    ++requestNumber;
    save('music','off');
    audio.pause();
    syncPlayer();
    return;
  }
  if(!audio.volume){audio.volume=initialVolume;save('volume',audio.volume)}
  startMusic(true);
}
function onActivation(event){
  if(!autoPending||!event.isTrusted||!audio.paused||!audio.volume)return;
  if(event.target.closest?.('[data-action=play],.volume')||event.ctrlKey||event.metaKey||event.altKey)return;
  if(event.type==='keydown'&&(event.repeat||!['Enter',' ','ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(event.key)))return;
  startMusic();
}
document.addEventListener('click',onActivation,true);
document.addEventListener('keydown',onActivation,true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&autoPending)startMusic()});
async function copy(str,message){
  try{await navigator.clipboard.writeText(str);notice(message)}
  catch{
    const tmp=document.createElement('textarea');
    tmp.value=str;tmp.readOnly=true;tmp.style.cssText='position:fixed;top:0;left:0;opacity:0';
    document.body.append(tmp);tmp.select();
    let ok=false;try{ok=document.execCommand('copy')}catch{}
    tmp.remove();
    if(ok)notice(message);else window.prompt(t('可手动复制','Copy this text'),str);
  }
}
function init(){
  active=null;
  bindViewfinder();
  observeLake();
  setTheme(root.dataset.theme==='night');
  setCollection(read('layout')==='list'?'list':'grid');
  let latest;
  try{latest=sessionStorage.getItem('hg.note')}catch{}
  setNote(['book','music','film','cup'].includes(latest)?latest:'music');
  time();syncPlayer();trackScroll();
}
document.addEventListener('click',event=>{
  const el=event.target.closest('button,a');
  if(!event.target.closest('.tools'))player();
  if(!event.target.closest('[data-action=menu]'))menu();
  if(!el)return;
  const action=el.dataset.action;
  if(el.dataset.object){
    setNote(el.dataset.object);
    try{sessionStorage.setItem('hg.note',el.dataset.object)}catch{}
  }
  if(action==='menu'){
    const opening=!$('.mast').classList.contains('expanded');
    player();menu(opening);
    if(opening && event.detail===0)$('#nav a').focus();
  }
  if(action==='player')player($('#player').hidden);
  if(action==='theme'){
    player();setTheme(root.dataset.theme!=='night');save('theme',root.dataset.theme);
  }
  if(action==='list'||action==='grid'){
    const y=scrollY;
    setCollection(action);save('layout',action);
    window.scrollTo({top:y,behavior:'instant'});
  }
  if(action==='play')play();
  if(action==='email')copy($('.address a').textContent,t('已复制邮箱地址','Email address copied'));
  if(action==='link')copy(location.origin+location.pathname+exampleAnchor(),t('已复制项目链接','Project link copied'));
  if(el.matches('.language')&&$('#examples'))el.hash=exampleAnchor();
  if(action==='cite')copy($('#citation').textContent,t('引用信息已复制','Citation copied'));
  if(el.tagName!=='A' || el.origin!==location.origin || el.target || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button!==0)return;
  if(el.pathname===location.pathname){
    if(el.hash && el.hash===location.hash){
      const section=document.getElementById(el.hash.slice(1));
      if(section){event.preventDefault();section.scrollIntoView({block:'start'})}
    }
    return;
  }
  if(audio.paused || location.protocol==='file:')return;
  event.preventDefault();visit(new URL(el.href));
});
// Let normal links handle page navigation, preserving the audio element during playback.
let navigationToken=0;
async function visit(url,back=false){
  const token=++navigationToken;
  try{
    const response=await fetch(url.href);
    if(!response.ok)throw Error('Unavailable');
    const page=new DOMParser().parseFromString(await response.text(),'text/html');
    if(!page.querySelector('main#content')||!page.querySelector('.mast'))throw Error('Unsupported page');
    if(token!==navigationToken)return;
    if(!back)history.pushState(null,'',url);
    root.lang=page.documentElement.lang;
    document.title=page.title;
    for(const key of ['meta[name=description]','link[rel=canonical]','script[type="application/ld+json"]']){
      $(key).replaceWith($(key,page));
    }
    for(const key of ['meta[property^="og:"]','link[rel=alternate]']){
      $$(key).forEach(el=>el.remove());document.head.append(...$$(key,page));
    }
    const first=$('#first-paint',page);
    if(first&&!$('#first-paint'))document.head.append(first);
    document.body.className=page.body.className;
    for(const part of ['.skip','.mast','main','.footer','#notice'])$(part).replaceWith($(part,page));
    init();let target=document.getElementById(url.hash.slice(1))||$('#content');
    target.tabIndex=-1;target.focus({preventScroll:true});
    if(url.hash)target.scrollIntoView({behavior:'instant'});else window.scrollTo({top:0,behavior:'instant'});
    trackScroll();
  }catch{location.href=url.href}
}
window.addEventListener('popstate',()=>{
  if(new URL($('link[rel=canonical]').href).pathname!==location.pathname)visit(new URL(location.href),true);
});
document.addEventListener('input',e=>{
  if(e.target.matches('.volume input')){
    audio.volume=Number(e.target.value)/100;
    save('volume',audio.volume);
    if(autoPending&&audio.volume)startMusic();
  }
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(!$('#player').hidden){player();$('[data-action=player]').focus()}
  if($('.mast').classList.contains('expanded')){menu();$('[data-action=menu]').focus()}
});
document.addEventListener('focusin',e=>{
  if(!e.target.closest('.mast')){menu();player()}
  else if(!e.target.closest('.tools'))player();
});
window.addEventListener('resize',()=>{if(getComputedStyle($('[data-action=menu]')).display==='none')menu();trackScroll()});
window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(trackScroll)}},{passive:true});
window.addEventListener('pageshow',e=>{
  if(e.persisted&&autoPending)startMusic();
  setTheme(read('theme')==='night');
  setCollection(read('layout')==='list'?'list':'grid');
  syncPlayer();trackScroll();
});
window.addEventListener('pagehide',()=>{
  if(!audio.paused)autoPending=true;
  ++requestNumber;
  audio.pause();
});
audio.volume=Math.min(1,Math.max(0,Number(read('volume')??initialVolume)||0));
audio.addEventListener('timeupdate',progress);
audio.addEventListener('durationchange',progress);
['play','pause','ended','error'].forEach(event=>audio.addEventListener(event,syncPlayer));

// Each crop is 1/5 of the full width and 2/5 of the height. Store its
// position as a fraction of the available travel so resize and zoom agree.
const clampFrame=value=>Math.max(0,Math.min(100,value));
function moveCrop(demo,x,y){
  x=clampFrame(x);y=clampFrame(y);
  demo.style.setProperty('--crop-x',x+'%');
  demo.style.setProperty('--crop-y',y+'%');
  const field=$('.pasture',demo);
  field.dataset.x=x;field.dataset.y=y;
  const position=t('取景框，横向 '+Math.round(x)+'%，纵向 '+Math.round(y)+'%','Viewfinder, '+Math.round(x)+'% across, '+Math.round(y)+'% down');
  field.setAttribute('aria-label',position);
  let caption='free';
  for(const sample of $$('[data-crop]',demo)){
    const selected=Math.abs(x-Number(sample.dataset.x))<.1&&Math.abs(y-Number(sample.dataset.y))<.1;
    if(sample.getAttribute('aria-pressed')!==String(selected))sample.setAttribute('aria-pressed',String(selected));
    if(selected)caption=sample.dataset.crop;
  }
  const notes=$('.crop-note',demo);
  if(notes.dataset.current!==caption){
    notes.dataset.current=caption;
    for(const note of $$('[data-caption]',notes))togglePanel(note,note.dataset.caption===caption);
  }
}
function bindViewfinder(){
  const demo=$('.field-demo');
  if(!demo)return;
  const field=$('.pasture',demo);
  const frame=$('.finder',field);
  let drag=null;
  function place(event){
    const bounds=field.getBoundingClientRect();
    const region=frame.getBoundingClientRect();
    const x=(event.clientX-bounds.left-drag.dx*region.width)/Math.max(1,bounds.width-region.width);
    const y=(event.clientY-bounds.top-drag.dy*region.height)/Math.max(1,bounds.height-region.height);
    moveCrop(demo,x*100,y*100);
  }
  field.addEventListener('pointerdown',event=>{
    if(drag||!event.isPrimary||event.button!==0)return;
    const rect=frame.getBoundingClientRect();
    const inside=event.clientX>=rect.left&&event.clientX<=rect.right&&event.clientY>=rect.top&&event.clientY<=rect.bottom;
    drag={
      id:event.pointerId,
      dx:inside?(event.clientX-rect.left)/rect.width:.5,
      dy:inside?(event.clientY-rect.top)/rect.height:.5
    };
    field.setPointerCapture(event.pointerId);
    field.classList.add('dragging');
    if(!inside)place(event);
  });
  field.addEventListener('pointermove',event=>{if(drag?.id===event.pointerId)place(event)});
  const stop=event=>{
    if(drag?.id!==event.pointerId)return;
    if(event.type==='pointerup')place(event);
    drag=null;
    field.classList.remove('dragging');
  };
  for(const name of ['pointerup','pointercancel','lostpointercapture'])field.addEventListener(name,stop);
  field.addEventListener('keydown',event=>{
    const step=event.shiftKey?10:1;
    const x=Number(field.dataset.x),y=Number(field.dataset.y);
    const dest={ArrowLeft:[x-step,y],ArrowRight:[x+step,y],ArrowUp:[x,y-step],ArrowDown:[x,y+step],Home:[0,0],End:[100,100]}[event.key];
    if(!Array.isArray(dest)||event.altKey||event.metaKey||event.ctrlKey)return;
    event.preventDefault();moveCrop(demo,...dest);
  });
  field.addEventListener('click',event=>{if(event.detail===0)moveCrop(demo,50,50)});
  for(const sample of $$('[data-crop]',demo)){
    sample.addEventListener('click',()=>moveCrop(demo,Number(sample.dataset.x),Number(sample.dataset.y)));
  }
  moveCrop(demo,Number(field.dataset.x),Number(field.dataset.y));
}

function exampleAnchor(){
  return location.hash==='#examples'&&$('#examples')?'#examples':'';
}
window.addEventListener('hashchange',()=>{
  if($('#examples'))$('.language').hash=exampleAnchor();
});

// Compare routes of three successful throws, never repeating the last target.
function scoreThrow(button){
  const demo=button.closest('.throw-demo');
  let route=demo.dataset.route||'';
  const target=button.dataset.pot;
  if(target){
    if(route.length>=3||route.endsWith(target))return;
    route+=target;
  }else route='';
  demo.dataset.route=route;
  for(const pot of $$('[data-pot]',demo)){
    pot.setAttribute('aria-disabled',String(route.length===3||route.endsWith(pot.dataset.pot)));
  }
  const pair=route.length===3&&route[0]===route[2];
  const score=pair?5:route.length;
  const hint=[
    t('请选择第一箭的目标。','Choose the first target.'),
    t('下一箭须换壶。','Switch pots for the next throw.'),
    t('最后一箭可以回到第一个壶，也可以选空壶。','Return to the first pot or aim for the empty one.'),
    pair?t('一对得 4 分，另一支得 1 分。','A pair earns 4 points and a single earns 1.'):t('三壶各一支，每支得 1 分。','One arrow in each pot earns 1 point apiece.')
  ][route.length];
  $('[role=status]',demo).textContent=(route?[...route].join(' → ')+' · ':'')+score+t(' 分',score===1?' point':' points')+' · '+hint;
}

// Keep a single active example, retaining each answer when changing problems.
// The inactive panels occupy the same grid cell, so no content below them jumps.
function selectButton(button){
  for(const item of $$('button',button.closest('[role=group]'))){
    item.setAttribute('aria-pressed',String(item===button));
  }
}
function togglePanel(panel,active){
  panel.toggleAttribute('inert',!active);
  if(active)panel.removeAttribute('aria-hidden');
  else panel.setAttribute('aria-hidden','true');
}
document.addEventListener('click',event=>{
  const shot=event.target.closest('button[data-pot],button[data-replay]');
  if(shot)return scoreThrow(shot);
  const button=event.target.closest('button[data-example],button[data-days],button[data-answer],button[data-format]');
  if(!button)return;
  const box=button.closest('.example');
  selectButton(button);
  if(button.hasAttribute('data-example')){
    for(const panel of $$('[data-sample]',box)){
      togglePanel(panel,panel.dataset.sample===button.dataset.example);
    }
    return;
  }
  if(button.hasAttribute('data-days')){
    for(const panel of $$('[data-duration]',box)){
      togglePanel(panel,panel.dataset.duration===button.dataset.days);
    }
    return;
  }
  if(button.hasAttribute('data-format')){
    const value=/^\[(\d+)\]$/.exec(button.dataset.format);
    $('.response',button.closest('details')).textContent=value
      ?t('程序读到了整数 ','The parser read the integer ')+value[1]+t('。','.')
      :t('数字正确，但缺少方括号，程序没有提取到答案。','The number is correct, but the missing brackets leave the parser without an answer.');
    return;
  }
  const problem=button.closest('[data-sample]');
  const output=$('.answer',problem);
  const correct=button.dataset.correct==='true';
  output.textContent=correct?button.dataset.answer:'?';
  output.dataset.correct=button.dataset.correct;
  const explanation=document.getElementById(button.dataset.explanation);
  $('.response',problem).replaceChildren(correct?'':t('再试一次。','Try again. '),explanation.content.cloneNode(true));
});

setInterval(time,1000);
init();
startMusic();
