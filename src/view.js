import { sections, education, internship, projects, interests } from './content.js';
import { icon } from './icons.js';

export const email = 'haokwok2002@163.com';
const profiles = [
  ['github','GitHub','https://github.com/haokwok2002'],
  ['kaggle','Kaggle','https://www.kaggle.com/haokwok2002'],
  ['mail','Email','mailto:' + email]
];
const external = 'target="_blank" rel="noopener noreferrer"';
const socials = profiles.map(([key,name,url])=>`<a href="${url}" title="${name}" aria-label="${name}" ${key==='mail'?'':external}>${icon(key)}</a>`).join('');

export function renderSite(en) {
  const t = (zh,eng) => en ? eng : zh;
  const tr = pair => pair[Number(en)];
  const heading = (name,eng) => `<div class="heading"><div class="eyebrow">${eng}</div><h2>${name}</h2></div>`;
  const navigation = sections.map(([id,zh,eng]) => `<a href="#${id}">${t(zh,eng)}</a>`).join('');
  return `
    <header>
      <div class="bar">
        <a class="brand" href="#hero" aria-label="Hao Guo">Hao Guo</a>
        <nav id="nav" aria-label="${t('主导航','Main')}">${navigation}</nav>
        <div class="tools">
          <button id="lang" title="${t('Switch to English','切换至中文')}">${t('EN','中')}</button>
          <button id="flowers" aria-controls="sakura">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
              ${[0,72,144,216,288].map(angle=>`<path transform="rotate(${angle} 12 12)" d="M12 12C8 10 7 4 10 1.3L12 3.4 14 1.3C17 4 16 10 12 12Z"/>`).join('')}
              <circle cx="12" cy="12" r="2.5" fill="var(--cream)"/>
            </svg>
          </button>
          <button id="theme"></button>
          <div class="player">
            <button id="listen"><span class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></button>
            <button id="volumeButton" aria-expanded="false" aria-controls="volumePanel" aria-label="${t('音量','Volume')}">${icon('right')}</button>
            <div id="volumePanel" hidden>
              <label>${t('音量','Volume')}<input id="volume" type="range" min="0" max="100"></label>
            </div>
          </div>
          <button id="menu" aria-label="${t('导航菜单','Navigation')}" aria-expanded="false" aria-controls="nav">${icon('menu')}</button>
        </div>
      </div>
      <div id="progress"></div>
    </header>
    <main>
      <section id="hero">
        <div class="scene" aria-hidden="true">
          <img src="bg/hero.webp" alt="" fetchpriority="high">
          <img data-src="bg/about.webp" alt="">
        </div>
        <div class="wrap intro">
          <div class="greeting" lang="en"><span aria-hidden="true">👋</span> Hello, I’m</div>
          <h1>Hao <em>Guo</em><span lang="zh-CN">郭浩</span></h1>
          <p class="identity">${t('浙江大学电子信息专业硕士在读','M.Eng. candidate at Zhejiang University')}</p>
          <p class="focus">${t('广告推荐 · 大模型推理 · 计算机视觉','Ad ranking · LLM reasoning · Computer vision')}</p>
          <div class="actions">
            <a class="button primary" href="#projects">${t('浏览项目','View projects')} ${icon('arrow')}</a>
            <a class="button" href="#contact">${t('联系我','Contact me')}</a>
          </div>
        </div>
        <div class="slides">
          <button data-slide="0" aria-label="${t('第一张插画','First illustration')}"></button>
          <button data-slide="1" aria-label="${t('第二张插画','Second illustration')}"></button>
        </div>
      </section>
      <section id="about" class="wrap section">
        <div class="bio">
          <figure><img loading="lazy" src="bg/portrait.webp" alt="${t('郭浩','Hao Guo')}"></figure>
          <div>
            ${heading(t('关于我','About me'),t('About me','Profile'))}
            <p>${t('本科毕业于东北大学自动化专业，现为浙江大学电子信息专业硕士在读。','I’m Hao Guo, an M.Eng. student at Zhejiang University with a background in automation from Northeastern University, China. From robot aiming to furnace control, I keep coming back to one question. How do we make models reliable in the real world?')}</p>
            <p>${t('做过机器人、光纤传感与高炉控制，也喜欢在 Kaggle 上研究视觉和推理问题。在阿里妈妈展示广告团队实习期间，我尝试用大模型理解用户尚未通过点击表达的需求。','During my internship with Alimama’s display ads team, I took that question into recommendation systems, exploring how language models might recognize needs users haven’t expressed through clicks.')}</p>
            <p>${t('工作之外，我是个新兰迷，喜欢他们故事里的等待、信念和守护。','Away from work, I’m a fan of Shinichi and Ran, and the patience and faith at the heart of their story.')}</p>
          </div>
        </div>
      </section>
      <section id="education" class="tint">
        <div class="wrap section experience">
          ${heading(t('经历','Experience'),t('Experience','Journey'))}
          <div class="timeline">
            ${[internship,...education].map(item=>`<article>
              <div class="period">
                <time>${item.date}</time>
                ${item.city ? `<span>${tr(item.city)}</span>` : ''}
              </div>
              <div class="position">
                <h3>${tr(item.name)}</h3>
                <p>${tr(item.role ?? item.degree)}${item.school ? ' · ' + tr(item.school) : ''}</p>
              </div>
              <p class="focus-area">${tr(item.text ?? item.focus)}</p>
              ${item.awards ? `<p class="award">${icon('cup')}<span>${tr(item.awards)}</span></p>` : ''}
            </article>`).join('')}
          </div>
        </div>
      </section>
      <section id="projects" class="wrap section">
        ${heading(t('项目','Projects'),t('Projects','Applied work'))}
        <div class="project-list">
          ${projects.map((p,i)=>`<button class="project" data-project="${i}">
            <time>${p.date}</time>
            <span class="project-body">
              <strong>${tr(p.title)}</strong>
              ${p.metric ? `<span class="summary">${tr(p.summary)}</span><span class="metric">${tr(p.metric)}</span>` : ''}
            </span>
            ${icon('right')}
          </button>`).join('')}
        </div>
      </section>
      <section id="hobbies">
        <div class="diptych">
          ${[['shinichi','随便你跑去哪里都没关系，就算是天涯海角，我都会把你找到的。','Wherever you go, even to the ends of the earth, I’ll find you.','工藤新一','Shinichi Kudo'],['ran','不管你在哪里，我一定会去找你的。','No matter where you are, I’ll come looking for you.','毛利兰','Ran Mouri']].map(([img,zh,eng,name,roman])=>`<figure><img loading="lazy" alt="" src="bg/${img}.webp"><blockquote>${t(zh,eng)}<cite>— ${t(name,roman)}</cite></blockquote></figure>`).join('')}
        </div>
        <div class="wrap section">
          ${heading(t('工作之外','Beyond work'),t('Beyond work','Life & interests'))}
          <div class="interests">${interests.map(([key,a,b])=>`<article>${icon(key)}<h3>${tr(a)}</h3><p>${tr(b)}</p></article>`).join('')}</div>
        </div>
      </section>
      <section id="contact" class="tint">
        <img loading="lazy" src="bg/embrace.webp" alt="">
        <div class="wrap section">
          ${heading(t('与我联系','Get in touch'),t('Get in touch','Contact'))}
          <p>${t('欢迎交流算法、科研与 Kaggle，也欢迎聊聊柯南。','Let’s talk about algorithms, research, Kaggle, or Detective Conan.')}</p>
          <div class="address"><a href="mailto:${email}">${email}</a><button id="copyEmail" aria-label="${t('复制邮箱','Copy email')}">${icon('copy')}</button></div>
          <div class="socials">${socials}</div>
          <p class="closing">${t('所有的等待与思念，终将在重逢的那一刻化作最深的拥抱。','All the waiting and longing will melt into an embrace when we meet again.')}</p>
        </div>
      </section>
    </main>
    <footer class="wrap"><span>© 2026 Hao Guo</span><span>${t('资料截至 2026 年 9 月','As of September 2026')}</span></footer>
    <a id="top" href="#hero" aria-label="${t('返回顶部','Back to top')}">${icon('up')}</a>
    <dialog aria-labelledby="detailTitle"><div class="dialogBar"><button id="close" aria-label="${t('关闭','Close')}">${icon('close')}</button></div><div id="detail"></div></dialog>
    <div id="notice" role="status"></div>`;
}

export function detailHTML(index,en) {
  const t = (a,b) => en ? b : a;
  const tr = pair => pair[Number(en)];
  const p=projects[index];
  return `<div class="kicker">${p.category} · ${p.date}</div>
    <h2 id="detailTitle">${tr(p.title)}</h2>
    ${p.tags ? `<div class="tags">${p.tags.join(' · ')}</div>` : ''}
    <p>${tr(p.summary)}</p>
    ${p.steps ? `<ol class="steps">${tr(p.steps).map(step=>`<li>${step}</li>`).join('')}</ol>` : ''}
    <h3>${t('我的工作','My contribution')}</h3><p>${tr(p.method)}</p>
    <h3>${t('结果','Results')}</h3><p>${tr(p.result)}</p>
    ${p.url ? `<a class="button primary" href="${p.url}" ${external}>${tr(p.link)} ${icon('out')}</a>` : ''}`;
}
