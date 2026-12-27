import {writeFileSync, mkdirSync, readFileSync} from 'node:fs';
import {person, nav, projects, objects, bio, experience, citation} from './content.mjs';
import {ico, mark, flourish, spark} from './art/icons.mjs';
import {deskLight} from './art/desk-light.mjs';
import {headArt,picture,shareImage} from './art/images.mjs';
import {example, titleParts} from './projects/figures.mjs';
import {lines,heroLines} from './typography/typeset.mjs';
const origin='https://haokwok2002.github.io';
const ext='target="_blank" rel="noopener noreferrer"';
const socials=`<div class="social"><a href="${person.github}" ${ext}>${ico('github')}GitHub</a><a href="${person.kaggle}" ${ext}>${ico('kaggle')}Kaggle</a></div>`;
const path=(en,p)=>(en?'/en/':'/')+(p?'projects/'+p.id+'/':'');
const root=new URL('../',import.meta.url);
function write(file,content){
 const target=new URL(file.slice(1),root);
 mkdirSync(new URL('./',target),{recursive:true});
 writeFileSync(target,content.replace(/^[ \t]+$/gm,''));
}
const output=[];
const firstPaint=`<style id="first-paint">${readFileSync(new URL('./art/placeholder.css',import.meta.url),'utf8')}</style>`;
for(const en of [false,true]){
 const t=(zh,english)=>en?english:zh, tr=pair=>pair[+en];
 const copy=value=>lines(value,en);
 const period=p=>Array.isArray(p.date)?tr(p.date):p.date;
 const home=path(en), href=p=>path(en,p), link=id=>home+'#'+id;
 const heading=(zh,english,script)=>`<div class="section-title"><h2>${t(zh,english)}</h2><span class="hand" lang="${t('en','zh-CN')}">${t(script||english,zh)}</span></div>`;
 const button=(action,label,html,extra='')=>`<button type="button" class="control" data-action="${action}" aria-label="${label}" title="${label}" ${extra}>${html}</button>`;
 const siteTitle=t('郭浩 · Hao Guo | 浙江大学 · 个人主页','Hao Guo · 郭浩 | Zhejiang University');
 const intro=t('郭浩的个人主页。收录在浙江大学做的高炉控制研究、本科时的光纤传感和机器人项目、在阿里妈妈的实习经历，以及几次 Kaggle 比赛的记录。','Hao Guo’s personal site covers blast furnace control at Zhejiang University, undergraduate research in fiber optics and robotics, an internship at Alimama and projects from Kaggle competitions.');
 const wave=`<span class="wave" aria-hidden="true">${'<i></i>'.repeat(5)}</span>`;
 const header=p=>`
 <a class="skip" href="#content">${t('跳到正文','Skip to content')}</a>
 <header class="mast">
  <div class="bar wrap">
   <a href="${link('home')}" class="brand" aria-label="${t('郭浩 · 首页','Hao Guo · Home')}">${mark}</a>
   <nav id="nav" aria-label="${t('主导航','Main menu')}">
     ${nav.map(([id,zh,english])=>`<a href="${link(id)}" data-nav="${id}" ${id===(p?'work':'home')?'aria-current="location"':''}>${t(zh,english)}</a>`).join('')}
   </nav>
   <div class="tools">
    <div class="toolset">
     ${button('player',t('背景音乐','Music player'),wave,'aria-expanded="false" aria-controls="player"')}
     ${button('theme',t('切换夜景','Switch to night'),ico('moon')+ico('sun'))}
     <span class="divider"></span>
     <a href="${path(!en,p)}" class="language" title="${t('Switch to English','切换至中文')}" aria-label="${t('Switch to English','切换至中文')}" lang="${t('en','zh-CN')}">${t('EN','中')}</a>
     ${button('menu',t('导航菜单','Menu'),ico('menu')+ico('close'),'aria-controls="nav" aria-expanded="false"')}
    </div>
    <div id="player" class="player" hidden>
     <div class="now">${button('play',t('播放','Play'),ico('play')+ico('pause'))}<div><strong>Theme</strong><span><time id="elapsed" aria-live="off">0:00</time> / <time id="duration">1:34</time></span></div></div>
     <label class="volume">${ico('volume')}<input type="range" min="0" max="100" value="32" aria-label="${t('音量','Volume')}"></label>
    </div>
   </div>
  </div>
 </header>`;
 const hero=`<section class="hero" id="home" aria-labelledby="name">
   <div class="view" aria-hidden="true"><div class="scenery"></div></div>
   <div class="intro wrap">
    <p class="greeting">${t('你好，欢迎来访','Welcome')}${spark}</p>
    <h1 id="name"><span class="cn" lang="zh-CN">郭浩</span> <span class="latin" lang="en">Hao Guo${flourish}</span></h1>
    <p class="summary">${heroLines(t('<span>在浙江大学读研，闲时爱打球、读推理小说。</span><span>天气好的傍晚，喜欢出门走走。</span>','<span>Hao is a graduate student at Zhejiang University. He enjoys a good mystery, time on the court and a walk at sunset.</span>'),en)}</p>
    <div class="actions">
     <a class="btn primary" href="#work">${ico('folder')}${t('查看项目','View projects')}</a>
     <a class="btn secondary" href="#contact">${ico('mail')}${t('联系方式','Contact')}</a>
    </div>
   </div>
   <div class="hero-foot wrap">
    <div class="where">${ico('pin')}${t('中国 · 杭州','Hangzhou, China')}<time id="clock" aria-label="${t('杭州时间','Hangzhou time')}"></time></div>
    <a class="scroll" href="#about" aria-label="${t('阅读个人介绍','Read the profile')}">${ico('mouse')}<span>${t('往下看','Scroll')}</span></a>
    ${socials}
   </div>
  </section>`;
 const cards=projects.map((p,i)=>`<article class="work-item" id="item-${p.id}">
   <a class="story" href="${href(p)}" aria-labelledby="label-${p.id}">
    <div class="cover">${picture(p.id,'card')}</div>
    <div class="description">
     <div class="topic">${tr(p.topic)}<span></span>${p.context}</div>
     <h3 id="label-${p.id}">${tr(p.title)}</h3>
     <p>${copy(tr(p.short))}</p>
     <div class="outcome">${i===0?ico('medal'):''}${tr(p.result)}</div>
    </div><span class="period">${period(p)}</span>
   </a></article>`).join('');
 const work=`<section id="work" class="wrap block">
   <div class="section-top">${heading('项目','Projects')}
    <div class="switch" role="group" aria-label="${t('项目排版','Project layout')}">
     ${button('grid',t('图文视图','Grid view'),ico('grid'),'aria-pressed="true"')}
     ${button('list',t('列表视图','List view'),ico('list'),'aria-pressed="false"')}
    </div>
   </div>
   <div class="collection">${cards}</div>
 </section>`;
 const about=`<section id="about" class="about"><div class="wrap block">
   <div class="profile">
    <figure class="photo">${picture('hao','photo',t('夕阳下的郭浩','Hao Guo at sunset'))}<figcaption>${mark}</figcaption></figure>
    <div>${heading('个人简介','Profile')}${bio.map(pair=>`<p>${copy(tr(pair))}</p>`).join('')}</div>
   </div>
 </div></section>`;
 const education=`<section id="education" class="education"><div class="history wrap block">
   ${heading('经历','Experience')}
   <div class="positions">${experience.map(e=>`<article><div class="date">${tr(e.date)}</div><div><h3>${tr(e.name)}</h3><strong>${copy(tr(e.role))}</strong><p>${copy(tr(e.note))}</p><a class="textlink" href="${href(projects.find(p=>p.id===e.link))}">${tr(e.label)}</a></div></article>`).join('')}</div>
 </div></section>`;
 const life=`<section class="life-band" id="life"><div class="wrap block life">
   <div class="desk" data-focus="music">
    ${picture('desk','desk',t('傍晚的湖畔书桌，放着耳机、书、电影票和一杯冰咖啡','Headphones, books, movie tickets and iced coffee on a lakeside desk at dusk'))}
    ${deskLight}
    ${objects.map(([key,x,y,zh,english],i)=>`<button type="button" class="spot" data-object="${key}" style="left:${x}%;top:${y}%" aria-label="${t(zh,english)}" aria-pressed="${i===0}" aria-controls="note-${key}"><i aria-hidden="true"></i></button>`).join('')}
   </div>
   <div class="life-text">${heading('日常','After hours')}
    <div class="objects" role="group" aria-label="${t('桌上的物件','On the desk')}">
     ${objects.map(([key,,,zh,english],i)=>`<button data-object="${key}" aria-pressed="${i===0}" aria-controls="note-${key}">${ico(key)}${t(zh,english)}</button>`).join('')}
    </div>
    <div class="notes" aria-live="polite">
     ${objects.map(([key,,,,,a,b,c,d])=>`<article id="note-${key}"><h3>${t(a,b)}</h3><p>${copy(t(c,d))}</p>${key==='music'?`<button class="track" data-action="play">${wave}<span>${t('播放《Theme》','Play Theme')}</span></button>`:''}</article>`).join('')}
    </div>
   </div>
  </div></section>`;
 const foot=p=>`<footer class="footer" id="contact">${picture('shore',p?'strip':'shore')}<div class="wrap">
   <div class="inbox"><div>
    <h2>${t('联系','Get in touch')}${spark}</h2>
    <p>${copy(t('想聊聊项目里的细节，或者分享一道有趣的赛题，欢迎来信。','Questions about a project or a competition problem worth sharing? Feel free to get in touch by email.'))}</p>
    <div class="address"><a href="mailto:${person.email}">${person.email}</a>${button('email',t('复制邮箱','Copy email address'),ico('copy'))}</div>
   </div>${socials}</div>
   <div class="closing"><span>© 2026 Hao Guo</span><a href="${link('home')}">${t('返回首页','Back to home')}</a></div>
  </div></footer>`;
 const detail=p=>{
  const idx=projects.indexOf(p),next=projects[(idx+1)%projects.length];
  return `<article class="reading" id="story">
   <div class="read-bar">
    <a href="${link('item-'+p.id)}">${ico('grid')}${t('返回项目列表','Back to projects')}</a>
    <button class="copylink" data-action="link">${ico('link')}${t('复制链接','Copy link')}</button>
   </div>
   <div class="context">${p.context} <span>·</span> ${period(p)}</div>
   <h1>${titleParts(p,en)}</h1>
   <p class="standfirst">${copy(tr(p.intro))}</p>
   <a class="textlink example-jump" href="#examples">${tr(p.jump)}<span aria-hidden="true">↓</span></a>
   ${picture(p.id,'lead')}
   <div class="facts"><span>${tr(p.result)}</span><small>${p.tags.join('   ·   ')}</small></div>
   <div class="prose">
   ${p.sections.map(([a,b,c,d],i)=>`<h2>${t(a,b)}</h2><p>${copy(t(c,d))}</p>${example(p.id,en,i)}`).join('')}
   ${p.id==='fiber'?`<aside class="cite"><h3>${t('引用信息','Citation')}</h3><p id="citation" lang="en">${citation}</p>${button('cite',t('复制引用','Copy citation'),ico('copy')+t('复制引用','Copy citation'))}</aside>`:''}
   ${p.url?`<a class="textlink" href="${p.url}" ${ext}>${tr(p.label)}</a>`:''}
   </div>
   <a class="next" href="${href(next)}">${picture(next.id,'next')}<div><span>${t('下一个项目','Next project')}</span><h2>${tr(next.title)}</h2></div></a>
  </article>`;
 };
 for(const p of [null,...projects]){
  const route=href(p),url=origin+route;
  const title=p?tr(p.title)+t(' | 郭浩',' | Hao Guo'):siteTitle,description=p?tr(p.short):intro;
  const photo=origin+shareImage(p?.id);
  const profile={'@type':'Person',name:'Hao Guo',alternateName:'郭浩',url:origin+home,affiliation:{'@type':'CollegeOrUniversity',name:'Zhejiang University'},alumniOf:{'@type':'CollegeOrUniversity',name:'Northeastern University, China'},sameAs:[person.github,person.kaggle]};
  const data={'@context':'https://schema.org','@type':p?'Article':'ProfilePage',...(p?{headline:title,image:photo,author:profile}:{mainEntity:profile}),description,url,inLanguage:t('zh-CN','en')};
  const html=`<!doctype html>
<html lang="${t('zh-CN','en')}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#baddf5">
<link rel="icon" href="/assets/images/site/favicon.svg" type="image/svg+xml">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="zh-CN" href="${origin+path(false,p)}">
<link rel="alternate" hreflang="en" href="${origin+path(true,p)}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="${p?'article':'profile'}">
<meta property="og:image" content="${photo}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(data)}</script>
<script>document.documentElement.classList.add('js');try{if(localStorage.getItem('hg.theme')==='night')document.documentElement.dataset.theme='night'}catch{}</script>
${p?'':firstPaint}${headArt(!p)}
<link rel="preload" as="font" type="font/woff2" href="/assets/fonts/LakeSerif.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="/assets/fonts/fraunces.woff2" crossorigin>
<link rel="preload" href="/assets/fonts/dm.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/style.css">
<script defer src="/assets/app.js"></script>
<script type="module" src="/assets/sections.js"></script>
</head>
<body class="${p?'article-page':'home-page'}">
${header(p)}
<main id="content">${p?detail(p):hero+about+education+work+life}</main>
${foot(p)}
<audio id="audio" loop preload="none" src="/assets/audio/Theme.mp3"></audio>
<div id="notice" role="status"></div>
</body></html>`;
  write(route+'index.html',html);output.push(url)
 }
}
write('/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+output.map(u=>'<url><loc>'+u+'</loc></url>').join('')+'</urlset>');
write('/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
console.log(output.length+' pages built.');
