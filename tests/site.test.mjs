import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { projects, sections, education, internship } from '../src/content.js';
import { renderSite, detailHTML } from '../src/view.js';

const root = new URL('../', import.meta.url);
const index = readFileSync(new URL('index.html', root),'utf8');

test('stylesheet images resolve relative to the stylesheet', () => {
  const sheet = new URL(index.match(/rel="stylesheet" href="([^"]+)"/)[1],root);
  const css = readFileSync(sheet,'utf8');
  for (const [,url] of css.matchAll(/url\(\s*["']?([^"')\s]+)["']?\s*\)/g)) {
    if (!url.includes(':')) assert.ok(existsSync(new URL(url,sheet)),url);
  }
});

for (const en of [false,true]) {
  const language = en ? 'EN' : 'ZH';
  const page = renderSite(en);
  test(`${language} navigation and files`, () => {
    const ids = Array.from(page.matchAll(/ id="([^"]+)"/g), m=>m[1]);
    assert.equal(new Set(ids).size, ids.length);
    const menu = page.match(/<nav\b[^>]*>(.*?)<\/nav>/s)[1];
    for (const [id,zh,eng] of sections) {
      assert.ok(ids.includes(id));
      assert.ok(menu.includes(`href="#${id}">${en ? eng : zh}</a>`), id);
    }
    for (const [,url] of (index+page).matchAll(/(?:src|href)="([^"]+)"/g)) {
      if (url.includes(':')) continue;
      if (url.startsWith('#')) assert.ok(ids.includes(url.slice(1)),url);
      else assert.ok(existsSync(new URL(url,root)),url);
    }
    assert.doesNotMatch(index+page,/resume\/|\.pdf|查看简历|View CV|undefined|\[object Object\]/i);
    assert.ok(page.includes('aria-controls="sakura"'));
  });
  test(`${language} experience timeline and project titles`, () => {
    assert.doesNotMatch(page, /(?:href="#|id=")(?:research|honors)"|BibTeX/);
    const experience = page.match(/<section id="education"[^>]*>(.*?)<\/section>/s)[1];
    const rows = [...experience.matchAll(/<article[^>]*>(.*?)<\/article>/gs)].map(m=>m[1]);
    assert.equal(rows.length,3);
    const lang = Number(en);
    const title = en ? 'Experience' : '经历';
    assert.ok(page.includes(`href="#education">${title}</a>`));
    assert.ok(experience.includes(`<h2>${title}</h2>`));
    assert.ok(page.includes(`<h2>${en ? 'Projects' : '项目'}</h2>`));
    assert.match(experience,/class="timeline"/);
    assert.deepEqual(rows.map(row=>row.match(/<time>([\d.]+)/)[1]), ['2026.05','2024.09','2020.09']);
    [internship,...education].forEach((item,i)=>{
      assert.ok(rows[i].includes(item.date));
      for (const value of Object.values(item)) {
        if (Array.isArray(value)) assert.ok(rows[i].includes(value[lang]),value[lang]);
      }
    });
    assert.ok(rows[0].includes('2026.09.15'));
  });
  test(`${language} project details`, () => {
    assert.equal([...page.matchAll(/data-project=/g)].length,projects.length);
    projects.forEach((project,i)=>{
      const detail = detailHTML(i,en);
      assert.ok(detail.includes(project.title[Number(en)]));
      assert.ok(detail.includes(project.result[Number(en)]));
      assert.doesNotMatch(detail,/undefined|\[object Object\]/);
    });
    assert.ok(projects.some((p,i)=>detailHTML(i,en).includes('https://doi.org/10.1016/j.yofte.2023.103237')));
  });
}
