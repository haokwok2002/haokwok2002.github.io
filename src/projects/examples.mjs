import {lines} from '../typography/typeset.mjs';
// All examples here are fictional. They contain no browsing logs or contest questions.
const label=(en,zh,eng)=>en?eng:zh;
const state=i=>i?' aria-hidden="true" inert':'';
const switches=(id,items,title)=>`<div class="sample-switch" role="group" aria-label="${title}">
  ${items.map(({name},i)=>`<button type="button" aria-controls="${id}-${i}" data-example="${i}" aria-pressed="${i===0}">${name}</button>`).join('')}
 </div>`;

export function histories(en){
 const t=(a,b)=>label(en,a,b);
 const days=[t('前天','Two days ago'),t('昨天','Yesterday'),t('今天','Today')];
 const cases=[
  {
   name:t('跑鞋','Shoes'),
   events:[
    t('浏览了几款跑鞋。','Browsed several pairs of running shoes.'),
    t('几次点开同一款跑鞋的尺码表。','Returned to the size chart for one pair.'),
    t('划过一条跑鞋广告，没有点击。','Scrolled past a shoe ad without clicking.')
   ],
   brief:t('单看今天的记录，只知道顾客跳过了这条广告，还看不出是否打算买鞋。','Today’s visit shows a skipped ad. It says little about whether the shopper still plans to buy shoes.'),
   full:t('从比较几款鞋到反复查一款的尺码，选择范围在缩小。可以保留这款鞋的推荐，但还不能断定顾客已经下单。','Repeated size checks suggest the shopper narrowed the search to one pair. Keep that pair in consideration. The history gives no clear sign of a purchase.')
  },
  {
   name:t('耳机','Earbuds'),
   events:[
    t('比较了几款无线耳机。','Compared several pairs of wireless earbuds.'),
    t('下单买了一副耳机。','Ordered a pair of earbuds.'),
    t('看了耳机保护套，跳过一条耳机广告。','Viewed a protective case and skipped an ad for earbuds.')
   ],
   brief:t('顾客看了配件。至于是否还需要耳机，今天的记录里没有足够的线索。','A case caught the shopper’s attention. Today’s visit alone gives little clue about whether they still need earbuds.'),
   full:t('昨天已经买了耳机，今天又在看保护套。接下来推荐配件，可能比再推荐同款耳机更合适。','The shopper bought earbuds yesterday and is now browsing cases. A case may be more useful than another ad for the same earbuds.')
  },
  {
   name:t('行李箱','Luggage'),
   events:[
    t('浏览了一款台灯。','Looked at a desk lamp.'),
    t('读了几篇小说书评。','Read several reviews of a novel.'),
    t('点开一款行李箱，随后跳过一条行李箱广告。','Opened a suitcase listing and skipped a luggage ad.')
   ],
   brief:t('点过一次，又跳过一次，可能是在挑选，也可能只是随手看看。先保留原来的排序。','A click followed by a skipped ad could mean curiosity or a genuine purchase plan. Keep the existing order for now.'),
   full:t('台灯和书评都没有提供更多关于行李箱的线索。即使把三天的记录放在一起，也很难判断顾客是否准备买行李箱。','The lamp and book reviews offer no further clues about luggage. Even three days of history give little reason to change the ranking.')
  }
 ];
 return `<aside class="example intent-demo" id="examples" aria-labelledby="case-title">
  <h3 id="case-title">${t('跳过广告之前，顾客看过什么？','What happened before the skipped ad?')}</h3>
  <small>${lines(t('选一件商品，切换时间范围，看看哪些线索会改变排序建议。三段记录和对应的判断均为虚构示例。','Choose a product and change the time window to see what might affect the ranking. The histories and recommendations are illustrative.'),en)}</small>
  <div class="case-tools">
   ${switches('history',cases,t('选择商品','Product'))}
   <div role="group" class="days" aria-label="${t('查看范围','Time window')}">
    <button type="button" data-days="1" aria-pressed="false">${t('只看今天','Today only')}</button>
    <button type="button" data-days="3" aria-pressed="true">${t('最近三天','Three days')}</button>
   </div>
  </div>
  <div class="demo-stack" aria-live="polite">
   ${cases.map(({events,brief,full},i)=>`<div id="history-${i}" data-sample="${i}"${state(i)}>
    <div class="demo-stack">
     <ol data-duration="3">${days.map((day,j)=>`<li><b>${day}</b><span>${lines(events[j],en)}</span></li>`).join('')}</ol>
     <ol data-duration="1"${state(true)}><li class="masked">${t('前两天的记录已隐藏','The previous two days are hidden')}</li><li><b>${days[2]}</b><span>${lines(events[2],en)}</span></li></ol>
    </div>
    <div class="demo-stack"><p data-duration="1"${state(true)}>${lines(brief,en)}</p><p data-duration="3">${lines(full,en)}</p></div>
   </div>`).join('')}
  </div>
 </aside>`;
}

export function practice(en){
 const t=(a,b)=>label(en,a,b);
 const questions=[
  {
   name:t('字母','Letters'),
   pairs:[['ABC','CAB'],['JKL','LJK']], input:'RGB',
   tip:t('前两行的字母换了位置。按相同的规则，RGB 应该怎么排？','Follow the letters in the first two rows. What happens to RGB?'),
   options:[
    ['GBR',false,t('第一行的 C 从末尾移到了开头。RGB 的末尾是哪个字母？','In the first row, C moves from last to first. Which letter comes last in RGB?')],
    ['BRG',true,t('答对了。把 B 移到开头，R 和 G 的先后顺序不变，结果就是 BRG。','Correct. Move B to the front and keep R before G. That gives BRG.')],
    ['BGR',false,t('B 在开头，这一步对了。看看 ABC 变成 CAB 后，A 和 B 的先后顺序有没有改变，再试试 R 和 G。','B goes first. When ABC becomes CAB, do A and B switch places? Try the same reasoning with R and G.')]
   ]
  },
  {
   name:t('数字','Numbers'),
   pairs:[['2','5'],['5','14']], input:'7',
   tip:t('前两行都先乘一个数，再减一个数。输入 7 会得到什么结果？','Both rows use the same multiplication and subtraction. What happens to 7?'),
   options:[
    ['17',false,t('输入从 2 变到 5，多了 3，输出就多了 9。如果输入再增加 2，输出会增加多少？','When the input goes from 2 to 5, an increase of 3, the output rises by 9. What if the input increases by 2 more?')],
    ['21',false,t('乘以 3 之后还差一步。拿第一行试试，2 乘以 3 得 6，怎样才能得到 5？','Multiplying by 3 is the first step. In the first row, 2 times 3 gives 6. What brings it down to 5?')],
    ['20',true,t('答对了。先乘以 3，再减去 1。代入最后一行，7 × 3 − 1 = 20。','Correct. Multiply by 3, then subtract 1. In the last row, 7 × 3 − 1 = 20.')]
   ]
  },
  {
   name:t('图形','Shapes'),
   pairs:[['●▲■','■▲●'],['◆■▲','▲■◆']], input:'▲●◆',
   tip:t('比较前两行，哪些图形换了位置，哪个留在原处？','Which shapes trade places in the first two rows? Which one stays put?'),
   options:[
    ['◆●▲',true,t('答对了。两端的图形互换，圆点留在中间，结果是 ◆●▲。','Correct. The outer shapes trade places and the circle stays in the middle, giving ◆●▲.')],
    ['◆▲●',false,t('菱形的位置对了。前两行中间的图形都没动，再看看圆点该放在哪儿。','The diamond goes first. In both examples, the center stays the same. Check the circle’s position.')],
    ['●▲◆',false,t('第二行的三角形从最右边移到了最左边。第三行里，哪个图形会这样移动？','In the second row, the triangle moves from last to first. Which shape comes last in the third row?')]
   ]
  }
 ];
 return `<aside class="example rule-demo" id="examples" aria-labelledby="rule-title">
   <h3 id="rule-title">${t('试着补全第三行','What goes in the last row?')}</h3>
   <small>${lines(t('这里有三道自拟练习。先从前两行找规律，再选择答案查看解释。','Try three original practice problems. Infer a rule from the first two rows, then pick an answer to see the explanation.'),en)}</small>
   ${switches('problem',questions,t('选择题型','Problem type'))}
   <div class="demo-stack">
    ${questions.map(({name,pairs,input,options,tip},i)=>`<div id="problem-${i}" data-sample="${i}"${state(i)}>
      <table class="transform" aria-label="${name}">
       <thead><tr><th scope="col">${t('输入','Input')}</th><th scope="col">${t('输出','Output')}</th></tr></thead>
       <tbody>${pairs.map(([x,y])=>`<tr><td>${x}</td><td>${y}</td></tr>`).join('')}
        <tr><td>${input}</td><td class="answer">?</td></tr>
       </tbody>
      </table>
      <div class="choice" role="group" aria-label="${t('选择输出','Choose the output')}">
       ${options.map(([value,correct,explanation],j)=>`<button type="button" data-answer="${value}" data-correct="${correct}" data-explanation="why-${i}-${j}" aria-pressed="false">${value}</button><template id="why-${i}-${j}">${lines(explanation,en)}</template>`).join('')}
      </div>
      <p class="response" role="status">${lines(tip,en)}</p>
     </div>`).join('')}
   </div>
   <details class="demo-note">
    <summary>${t('结果算对了，程序就能读到吗？','Can the evaluator read a correct answer?')}</summary>
    <p>${lines(t('假设程序只读方括号里的整数。试着提交同一个数的两种写法。这条规则仅用于演示。','Suppose a parser reads only integers in square brackets. Try both versions of the same number. This rule is for the demo only.'),en)}</p>
    <div class="choice" role="group" aria-label="${t('提交示例','Sample submission')}">
     ${['12','[12]'].map(value=>`<button type="button" data-format="${value}" aria-pressed="false">${value}</button>`).join('')}
    </div>
    <p class="response" role="status"></p>
   </details>
  </aside>`;
}
