import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { projects } from '../src/content.mjs';

const read=file=>readFileSync(file,'utf8');
for (const [lang,prefix] of [[0,''],[1,'en/']]) {
  test('Each project opens its own example in '+(prefix||'zh/'),()=>{
    const home=read(prefix+'index.html');
    const intro=home.match(/<p class="summary">(.+?)<\/p>/)[1];
    assert.doesNotMatch(intro,/工业过程控制|industrial process control/i);
    for(const p of projects) {
      const article=read(prefix+'projects/'+p.id+'/index.html');
      assert.equal(article.split('id="examples"').length,2);
      assert.ok(article.includes('href="#examples">'+p.jump[lang]));
      assert.ok(home.replace(/<[^>]*>/g,'').includes(p.short[lang]));
    }
  });

  test('All twelve legal three-hit routes and replay in '+(prefix||'zh/'),()=>{
    const app=read('assets/app.js');
    const snippet=app.slice(app.indexOf('function scoreThrow('),app.indexOf('function selectButton('));
    const demo={dataset:{}},status={};
    const choice=pot=>({dataset:{pot},closest:()=>demo,setAttribute(key,val){this[key]=val}});
    const pots=['A','B','C'].map(choice);
    const score=runInNewContext(snippet+';scoreThrow',{$:()=>status,$$:()=>pots,t:(...words)=>words[lang]});
    let routes=0;
    for(const a of pots) for(const b of pots) for(const c of pots) {
      if(a===b||b===c)continue;
      score(a);
      assert.equal(a['aria-disabled'],'true');
      score(a);
      assert.equal(demo.dataset.route.length,1);
      score(b);score(c);
      const result=status.textContent;
      assert.ok(result.includes(' · '+(a===c?5:3)+(lang?' points':' 分')));
      assert.ok(pots.every(x=>x['aria-disabled']==='true'));
      score(b);
      assert.equal(status.textContent,result);
      score(choice());
      assert.equal(demo.dataset.route,'');
      assert.ok(pots.every(x=>x['aria-disabled']==='false'));
      routes++;
    }
    assert.equal(routes,12);
  });
}
