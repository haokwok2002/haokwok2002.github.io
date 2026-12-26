import { renderSite, detailHTML, email } from './view.js';
import { icon } from './icons.js';

const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const root = document.documentElement;
const audio = $('#audio');
const sakura = $('#sakura');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
const save = (key,value) => { try { localStorage.setItem(key,value); } catch {} };
let en = read('lang') === 'en';
let petalsEnabled = read('sakura') !== 'off';
let slide = 0;
let sections, nav, hero, progress, header, topLink;
let noticeTimer, observer;
const t = (zh,eng) => en ? eng : zh;
const label = (el,value) => {
  el.title = value;
  el.setAttribute('aria-label',value);
};

function notice(text) {
  const node = $('#notice');
  node.textContent = text;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(()=>node.textContent='',3000);
}

async function copy(text,button) {
  try {
    await navigator.clipboard.writeText(text);
    const old = button.innerHTML;
    button.textContent = t('已复制','Copied');
    setTimeout(()=>button.innerHTML=old,1500);
  } catch {
    const range = document.createRange();
    range.selectNodeContents($('.address a'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    button.textContent = t('已选中，请手动复制','Selected. Copy manually.');
  }
}

function updateTheme() {
  const night = root.dataset.theme === 'night';
  $('#theme').innerHTML = icon(night ? 'sun':'moon');
  label($('#theme'),night ? t('切换至日间','Light theme') : t('切换至夜间','Dark theme'));
  $('meta[name="theme-color"]').content = night ? '#111926':'#fff9f0';
}

// Keep the petal layer outside the translated content so it doesn't restart.
function updatePetals() {
  const button = $('#flowers');
  label(button, petalsEnabled ? t('关闭樱花','Hide cherry blossoms') : t('开启樱花','Show cherry blossoms'));
  button.setAttribute('aria-pressed', String(petalsEnabled));
  sakura.hidden = !petalsEnabled;
  if (!petalsEnabled || sakura.childElementCount) return;
  for (let i=0; i<26; i++) {
    const petal = document.createElement('i');
    const rand = (min,max) => min + Math.random() * (max-min);
    // Distribute both the starting positions and the phases across the viewport.
    petal.style.left = ((i * 61.8 + 4) % 100) + '%';
    petal.style.width = rand(10,20) + 'px';
    petal.style.setProperty('--fall',rand(13,23) + 's');
    petal.style.setProperty('--turn',rand(4,8) + 's');
    petal.style.setProperty('--phase',-((i * .217 + rand(.04,.12)) % 1));
    petal.style.setProperty('--drift',rand(-6,6) + 'vw');
    petal.style.setProperty('--alpha',rand(.4,.66));
    sakura.append(petal);
  }
}

// Retry a blocked start only until playback begins or the visitor takes control.
const startup = new AbortController();
function startMusic(event) {
  if (event?.target?.closest?.('#listen') || !audio.paused || !audio.volume) return;
  audio.play().catch(error => {
    if (error.name !== 'NotAllowedError') startup.abort();
  });
}

let playing = false;
function updateAudio() {
  const control = $('#listen');
  const active = !audio.paused && !audio.ended && !audio.error;
  control.setAttribute('aria-pressed', String(active));
  control.classList.toggle('playing', active && playing);
  label(control,active ? t('暂停背景音乐','Pause music') : t('播放背景音乐','Play music'));
}
audio.volume = Math.max(0,Math.min(1,Number(read('volume') ?? 0.32) || 0));
// Keep the pause control available while audio loads, but animate only during playback.
for (const name of ['play','playing','waiting','pause','ended','emptied','error']) {
  audio.addEventListener(name, () => {
    playing = name === 'playing';
    if (playing) startup.abort();
    updateAudio();
  });
}

function showSlide() {
  const alternate = $('.scene img:last-child');
  if (slide && !alternate.hasAttribute('src')) alternate.src = alternate.dataset.src;
  hero.classList.toggle('alternate',Boolean(slide));
  all('[data-slide]').forEach((dot,i)=>dot.setAttribute('aria-pressed',String(i === slide)));
}

function menu(open) {
  $('#menu').setAttribute('aria-expanded',String(open));
  $('#menu').innerHTML = icon(open ? 'close':'menu');
  $('#nav').classList.toggle('open',open);
}

function volume(open) {
  $('#volumeButton').setAttribute('aria-expanded',String(open));
  $('#volumePanel').hidden = !open;
}

function showDetail(key) {
  const dialog = $('dialog');
  $('#detail').innerHTML = detailHTML(key,en);
  dialog.showModal();
  dialog.scrollTop = 0;
}

function mount() {
  root.lang = en ? 'en' : 'zh-CN';
  document.title=t('郭浩 · Hao Guo | 广告推荐、大模型推理与计算机视觉','Hao Guo | Ad ranking, LLM reasoning & computer vision');
  $('#site').innerHTML = renderSite(en);
  sections=all('main section');
  nav=all('nav a');
  hero=$('#hero');
  progress=$('#progress');
  header=$('header');
  topLink=$('#top');
  showSlide();
  updateTheme();
  updatePetals();
  $('#flowers').onclick = () => {
    petalsEnabled = !petalsEnabled;
    save('sakura',petalsEnabled ? 'on' : 'off');
    updatePetals();
  };
  updateAudio();
  $('#theme').onclick = () => {
    root.dataset.theme = root.dataset.theme==='night' ? 'day':'night';
    save('theme',root.dataset.theme);
    updateTheme();
  };
  $('#lang').onclick = () => {
    const expanded = $('#nav').classList.contains('open');
    const anchor = sections.findLast(s=>s.getBoundingClientRect().top <= header.offsetHeight+1) || hero;
    const offset = anchor.getBoundingClientRect().top;
    en = !en;
    save('lang',en?'en':'zh');
    mount();
    if (expanded) menu(true);
    window.scrollBy({top: $('#'+anchor.id).getBoundingClientRect().top-offset, behavior:'instant'});
    $('#lang').focus({preventScroll:true});
  };
  $('#listen').onclick = async () => {
    startup.abort();
    if (!audio.paused) { audio.pause(); return; }
    if (!audio.volume) {
      audio.volume = 0.32;
      $('#volume').value = 32;
      save('volume',audio.volume);
    }
    try { await audio.play(); } catch (error) {
      if (error.name !== 'AbortError') notice(t('音乐未能播放，请重试','Could not play music. Please try again.'));
    }
  };
  $('#volume').value = Math.round(audio.volume*100);
  $('#volume').oninput = e => {
    audio.volume = Number(e.target.value)/100;
    save('volume',audio.volume);
  };
  $('#volumeButton').onclick = () => volume($('#volumePanel').hidden);
  $('#menu').onclick = () => menu(!$('#nav').classList.contains('open'));
  all('[data-slide]').forEach((dot,i)=>dot.onclick = () => { slide=i; showSlide(); });
  all('[data-project]').forEach(btn=>btn.onclick=()=>showDetail(btn.dataset.project));
  $('#copyEmail').onclick=e=>copy(email,e.currentTarget);
  $('#close').onclick=()=>$('dialog').close();
  $('dialog').onclick=e=> {
    const rect=e.currentTarget.getBoundingClientRect();
    if (e.clientX<rect.left || e.clientX>rect.right || e.clientY<rect.top || e.clientY>rect.bottom) e.currentTarget.close();
  };
  observer?.disconnect();
  observer = new IntersectionObserver(entries=>{
    for (const {target,isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (reduced.matches) continue;
      target.animate([{opacity:0,transform:'translateY(15px)'},{opacity:1,transform:'none'}],{duration:520,easing:'ease-out'});
    }
  },{threshold:0.05});
  all('.bio,.project,.interests article,.experience article,.heading').forEach(el=>observer.observe(el));
  syncScroll();
}

function syncScroll() {
  const limit = root.scrollHeight-innerHeight;
  const viewport = innerHeight;
  const y = window.scrollY;
  const current = limit-y < 3 ? sections.length-1 : Math.max(0,sections.findLastIndex(s=>s.getBoundingClientRect().top<=viewport*0.34));
  const h = hero.offsetHeight;
  nav.forEach((link,i)=>{
    if(i===current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
  header.classList.toggle('solid',y>18);
  progress.style.transform = `scaleX(${limit>0 ? y/limit : 0})`;
  topLink.classList.toggle('visible',y>h*0.8);
  if(y<h) hero.style.setProperty('--shift',reduced.matches ? '0px': Math.max(0,y*0.035)+'px');
}
mount();
for (const event of ['click','touchend','keydown']) {
  document.addEventListener(event,startMusic,{capture:true,passive:true,signal:startup.signal});
}
window.addEventListener('scroll',startMusic,{once:true,passive:true,signal:startup.signal});
startMusic();
document.addEventListener('click',event=>{
  if (!event.target.closest('#lang') && !event.composedPath().includes($('#menu')) && $('#nav').classList.contains('open')) menu(false);
  if (!event.target.closest('.player')) volume(false);
});
document.addEventListener('keydown',event=>{
  if (event.key==='Escape') {
    if (!$('#volumePanel').hidden) {volume(false);$('#volumeButton').focus();}
    if ($('#nav').classList.contains('open')) {menu(false);$('#menu').focus();}
  }
});
let pending=false;
function schedule(){
  if (pending) return;
  pending=true;
  requestAnimationFrame(()=>{syncScroll();pending=false;});
}
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('resize',schedule);
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
