import {picture} from './art.mjs';
import {lines} from './typeset.mjs';
import {histories, practice} from './examples.mjs';
// The drawings are schematic. The table uses the reported closed-loop simulation results.
function trace(fn){
  return Array.from({length:109},(_,x)=>(x?'L':'M')+(x+10)+' '+(fn(x)).toFixed(2)).join('');
}
const wave=trace(x=>32+Math.cos(x*.29)*18+Math.cos(x*1.89)*2.1+Math.sin(x*.89)*2);
const peak=trace(x=>51-39*Math.exp(-((x-62)**2)/350));
const ridge=trace(x=>44-x*.18+Math.sin(x*.06)*4);
const axes='<path class="faint" d="M10 6V55H120M10 31H118"/>';
const point=(x,y,r=3)=>`<circle class="accent" cx="${x}" cy="${y}" r="${r}"/>`;
const graphics={
  spectrum:`${axes}<path d="${wave}"/><path class="hint" d="M31 9V55M53 9V55M75 9V55"/>`,
  phase:`${axes}<path d="${ridge}" class="band"/><path d="${ridge}"/>${[16,43,72,97].map(x=>point(x+10,44-x*.18+Math.sin(x*.06)*4,2.4)).join('')}`,
  similarity:`${axes}<path d="${peak}"/><path class="hint" d="M72 12V55"/>${point(72,12,3.8)}`,
  time:`<path class="faint" d="M8 17H120M8 46H120"/><path d="${Array.from({length:13},(_,i)=>'M'+(10+i*9)+' 13v8').join('')}"/><path class="hint" d="M28 17V46M91 17V46"/>${point(28,46,4)}${point(91,46,4)}`,
  forecast:`${axes}<path d="M11 45 21 41 30 43 41 27 48 30 57 20 65 24"/><path class="hint" d="M65 6V55M65 24 75 29 86 15 98 18 108 12 118 16"/>${point(65,24)}`,
  bounds:`<path class="area" d="M10 15H40V22H78V10H118V44H78V54H40V48H10Z"/><path class="limits" d="M10 15H40V22H78V10H118M10 48H40V54H78V44H118"/><path d="M10 36H28V28H48V44H70V33H89V23H118"/>${point(89,23)}`
};
function flow(en,title,steps,note,feedback=false){
  return `<figure class="example process${feedback?' cycle':''}">
    <figcaption>${title}</figcaption>
    <ol>${steps.map(([graphic,label,detail])=>`<li>
      <svg viewBox="0 0 128 64" aria-hidden="true" focusable="false">${graphics[graphic]}</svg>
      <div><strong>${label}</strong><span>${detail}</span></div>
    </li>`).join('')}</ol>
    <p>${lines(note,en)}</p>
  </figure>`;
}
function pot(arrows){
  const arrow=x=>`<path d="M${x} 12v36M${x-3} 8l3 5 3-5M${x-3} 13l3 5 3-5"/>`;
  return `<svg viewBox="0 0 60 80" aria-hidden="true" focusable="false">
    <g class="sticks">${arrows===2?arrow(26)+arrow(34):arrows===1?arrow(30):''}</g>
    <path d="M17 33H43Q41 37 39 38V45Q39 49 45 54Q50 63 42 71H18Q10 63 15 54Q21 49 21 45V38Q19 37 17 33Z"/>
    <path class="rim" d="M20 38H40M14 60H46M16 65H44"/>
  </svg>`;
}

export function example(id,en,index){
 const t=(a,b)=>en?b:a;
 if(id==='fiber'&&index===1){
  return flow(en,t('从干涉光谱到腔长','From spectrum to cavity length'),[
   ['spectrum',t('记录干涉光谱','Record the spectrum'),t('测量不同波长下的光强','Measure intensity across wavelengths')],
   ['phase',t('提取相位','Extract phase'),t('沿时频脊线估计腔长','Follow the ridge to estimate the gap')],
   ['similarity',t('匹配光谱','Match spectra'),t('选取相似度最高的候选值','Select the length with the closest match')]
  ],t('相位估计先缩小搜索范围，光谱匹配再确定腔长。图中的曲线仅作示意。','The phase estimate narrows the search. Matching spectra gives the final length. The curves are schematic.'));
 }
 if(id==='furnace'&&index===2){
  return flow(en,t('一次控制循环','One control cycle'),[
    ['time',t('对齐取样时间','Align observations'),t('匹配化验值与此前的传感器读数','Match lab results to earlier sensor readings')],
    ['forecast',t('预测铁水质量','Predict hot metal quality'),t('估计温度和硅含量','Estimate temperature and silicon content')],
    ['bounds',t('计算调整量','Plan an adjustment'),t('根据当前炉况设定上下限','Use limits for the current furnace state')]
  ],t('执行第一步调整后，新的传感器读数进入下一轮预测。化验报告送达时，再用实测值校正模型。','After the first adjustment, new sensor readings feed into the next prediction. Each lab result also updates the model.'),true);
 }
 if(id==='furnace'&&index===3){
  return `<figure class="example comparison">
    <figcaption>${t('引入动态约束前后的跟踪误差','Tracking error with dynamic bounds')}</figcaption>
    <small>${lines(t('表中列出闭环仿真的均方根误差（RMSE）。数值越小，越接近控制目标。','Root mean square error (RMSE) in closed-loop simulation. Lower values mean closer tracking.'),en)}</small>
    <table>
     <thead><tr><th scope="col">${t('指标','Variable')}</th><th scope="col">${t('引入前','Before')}</th><th scope="col">${t('引入后','After')}</th><th scope="col">${t('降幅','Drop')}</th></tr></thead>
     <tbody>
      <tr><th scope="row">${t('铁水温度','Temperature')} (°C)</th><td>1.6435</td><td>1.0038</td><td>38.92%</td></tr>
      <tr><th scope="row">${t('硅含量','Silicon')} (%)</th><td>0.0097</td><td>0.0075</td><td>22.68%</td></tr>
     </tbody>
    </table>
  </figure>`;
 }
 if(id==='robocon'&&index===1){
  return `<figure class="example scoring">
   <figcaption>${t('同样两支箭，落在哪个壶里？','Two arrows, two different scores')}</figcaption>
   <div>${[false,true].map(pair=>`<div>
    <div class="pots">${pair?pot(2)+pot(0):pot(1)+pot(1)}</div>
    <span>${pair?t('同一个壶里有两支','Two in one pot'):t('两个壶里各有一支','One in each pot')}</span>
    <strong>${pair?t('4 分','4 points'):t('2 分','2 points')}</strong>
   </div>`).join('')}</div>
   <small>${lines(t('图中比较的是两支箭落定后的分数。投掷机器人命中后，下一箭仍须换壶。','The scores reflect where the arrows landed. The throwing robot still has to switch targets after a hit.'),en)}</small>
  </figure>`;
 }
 if(id==='biomass'&&index===1){
  const samples=[
    [18,96,t('草叶','Grass'),t('白框里的叶子挤得很密。只看这一小块，容易高估整片草地的密度。','The leaves crowd together here. Judging the whole field by this patch would make it look too dense.')],
    [75,58,t('羊群','Sheep'),t('两只羊挡住了身后的草地。看一眼全景，就知道它们在画面里占多大地方。','Two sheep hide some of the grass. The wider view shows how little of the field they cover.')],
    [89,91,t('栅栏','Fence'),t('木纹和边缘都很清晰。回到全景看，这是栅栏的一部分，不能算进牧草的重量里。','The wood grain stands out. The full view shows that it belongs to a fence, which adds nothing to the weight of the grass.')]
  ];
  const free=t('试着对比树下的阴影、近处的草叶和远处的山坡。','Compare the shade under the trees, the leaves nearby and the distant hillside.');
  return `<figure class="field-demo example" id="examples">
    <figcaption>${t('在牧场里选一块地方','Explore a patch of pasture')}</figcaption>
    <small id="crop-help">${lines(t('拖动白框，或点按图片上的任意位置。','Drag the white frame in any direction or tap the picture.'),en)} <span class="key-help">${lines(t('用方向键微调，按回车键居中。','Use the arrow keys to fine-tune the position and Enter to center it.'),en)}</span></small>
    <div class="field-pair">
      <button type="button" class="pasture" data-x="${samples[0][0]}" data-y="${samples[0][1]}" aria-label="${t('移动取景框','Move the frame')}" aria-describedby="crop-help" aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Enter">
        ${picture('biomass','lead',t('远处有两只羊，近处是草叶和木栅栏','Two sheep beyond a wooden fence, with grass in the foreground'),' draggable="false"')}
        <span class="finder" aria-hidden="true"></span>
      </button>
      <div class="zoom" role="img" aria-label="${t('白框内的局部放大图','Enlarged view of the selected patch')}">${picture('biomass','lead','',' draggable="false"')}</div>
    </div>
    <div class="scale-labels" aria-hidden="true"><span>${t('牧场全景','Full view')}</span><span>${t('局部放大','Detail')}</span></div>
    <div class="sample-switch" role="group" aria-label="${t('取景示例','Example views')}">
      ${samples.map(([x,y,name],i)=>`<button type="button" data-crop="${i}" data-x="${x}" data-y="${y}" aria-pressed="${i===0}" aria-controls="crop-note">${name}</button>`).join('')}
    </div>
    <div class="demo-stack crop-note" id="crop-note" aria-live="polite">
      ${[...samples.map(sample=>sample[3]),free].map((note,i)=>`<p data-caption="${i<samples.length?i:'free'}"${i?' aria-hidden="true" inert':''}>${lines(note,en)}</p>`).join('')}
    </div>
    <small>${lines(t('取景用插画演示，训练用实拍照片。','The demo uses an illustration. The training images were photographs.'),en)}</small>
   </figure>`;
 }
 if(id==='intent'&&index===0)return histories(en);
 if(id==='nemotron'&&index===0)return practice(en);
 return '';
}

export function titleParts(p,en){
 if(en)return p.title[1];
 const zh=p.title[0];
 return [zh.slice(0,p.split),zh.slice(p.split)].map(part=>'<span>'+part+'</span>').join('<wbr>');
}
