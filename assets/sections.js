// Explicit Page Up / Page Down commands may stop within an oversized section.
// The wheel never uses these extra stops.
export function stopsFor(rects,header,height,maxY){
  const steps=[0], available=Math.max(1,height-header);
  const clamp=n=>Math.max(0,Math.min(maxY,Math.round(n)));
  const add=n=>{if(n>steps.at(-1)+2)steps.push(n)};
  for(const {top,bottom} of rects){
    const start=clamp(top-header), last=clamp(bottom-height);
    add(start);
    const overflow=last-start;
    // A little trailing padding should never cost a whole keypress.
    if(overflow<=Math.min(14,available*.025))continue;
    const count=Math.ceil(overflow/(available*.86));
    for(let i=1;i<=count;i++)add(clamp(start+overflow*i/count));
  }
  add(maxY);
  return steps;
}
export function destination(steps,y,direction){
  return direction>0?steps.find(n=>n>y+2):steps.findLast(n=>n<y-2);
}

// The area behind the fixed navigation isn't visible. Going down, align the
// next section's top below the bar. Going up, reveal the end of the preceding
// section first, so a long project grid can be read in either direction.
export const revealThreshold=.75;
export function wheelTarget({panels,header,height,limit,y},direction){
  const viewport=height-header;
  if(!direction||viewport<=0)return;
  let nearest;
  for(let i=1;i<panels.length;i++){
    const incoming=panels[direction>0?i:i-1];
    const edge=direction>0?incoming.top-header:incoming.bottom-height;
    const span=Math.min(viewport,incoming.bottom-incoming.top);
    const remaining=(edge-y)*direction;
    // Never pull the reader back toward the section they just left.
    if(remaining<=.5||remaining>span*(1-revealThreshold)+.5)continue;
    const target=Math.max(0,Math.min(limit,Math.round(edge)));
    if((target-y)*direction<=.5)continue;
    if(nearest===undefined||Math.abs(target-y)<Math.abs(nearest-y))nearest=target;
  }
  return nearest;
}

// Only explicit keyboard page commands start at rest and have a small return.
// At the document edges, lose the overshoot without pausing before the end.
export function positionAt(from,to,limit,t){
  if(t<=0)return from;
  if(t>=1)return to;
  const diff=to-from;
  const crest=Math.max(0,Math.min(limit,to+Math.sign(diff)*Math.min(12,Math.abs(diff)*.021)));
  const split=crest===to?1:.74;
  if(t<=split){
    const u=t/split;
    return from+(crest-from)*u*u*(6-8*u+3*u*u);
  }
  const u=(t-split)/(1-split);
  return crest+(to-crest)*u*u*(3-2*u);
}

// Match the measured entry speed, finish with zero velocity and stay on
// the near side of the destination. A normalized cubic with starting slope
// in [1.5, 3] has non-positive acceleration throughout the remaining trip.
export function glideFor(distance,speed){
  const shortest=Math.min(185,85+distance*.52);
  const longest=Math.min(750,245+distance*2.5);
  const duration=Math.max(shortest,Math.min(longest,2.15*distance/Math.max(.01,speed)));
  const slope=Math.max(1.5,Math.min(3,speed*duration/Math.max(1,distance)));
  return {
    duration,
    progress(t){
      if(t<=0)return 0;
      if(t>=1)return 1;
      return t*(slope+t*(3-2*slope+t*(slope-2)));
    }
  };
}

export function installPaging(win,doc){
  const reduced=win.matchMedia('(prefers-reduced-motion: reduce)');
  const clock=()=>win.performance.now();
  let frame=0,sample,glide;
  function cancel(){
    if(frame)win.cancelAnimationFrame(frame);
    frame=0;
    sample=glide=undefined;
  }
  function animate(target,limit,motion){
    cancel();
    const from=win.scrollY,length=Math.abs(target-from);
    const write=top=>win.scrollTo({top,behavior:'instant'});
    const start=clock();
    if(reduced.matches||length<2){write(target);return}
    glide=motion;
    const curve=motion&&glideFor(length,motion.speed);
    const duration=curve?.duration??Math.min(690,365+length*.42);
    let projected=from,previous=0;
    function move(now){
      if(!doc.getElementById('home')){cancel();return}
      const t=(now-start)/duration;
      // A browser can still deliver a non-cancelable native frame. Never
      // scroll back against it or start the easing curve over.
      if(motion&&(win.scrollY-target)*motion.dir>1){cancel();return}
      if(t>=1){
        frame=0;
        if(motion)motion.landed=now;
        write(target);
        return;
      }
      if(curve){
        const p=curve.progress(t),y=win.scrollY;
        // Apply the remaining fraction to any advance the browser already
        // made. Waiting for an absolute trajectory to catch up causes a pause.
        if((y-projected)*motion.dir>1)projected=y;
        projected+=(target-projected)*(p-previous)/Math.max(1e-9,1-previous);
        previous=p;
        if((projected-y)*motion.dir>0)write(projected);
      }else write(positionAt(from,target,limit,t));
      frame=win.requestAnimationFrame(move);
    }
    frame=win.requestAnimationFrame(move);
  }
  function blocked(event){
    if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.altKey)return true;
    if(!doc.getElementById('home')||doc.querySelector('.mast.expanded'))return true;
    return !!event.target.closest?.('input,textarea,select,[contenteditable],dialog,[role="dialog"],.player');
  }
  function layout(){
    const y=win.scrollY,height=win.innerHeight;
    const limit=Math.max(0,doc.documentElement.scrollHeight-height);
    const header=doc.querySelector('.mast').getBoundingClientRect().height;
    const panels=Array.from(doc.querySelectorAll('main>section,body>footer'),el=>{
      const r=el.getBoundingClientRect();
      return {top:r.top+y,bottom:r.bottom+y};
    });
    return {panels,header,height,limit,y};
  }

  // Until the visible threshold, leave movement (including line and page
  // deltas) to the browser. A same-direction tail must not restart a glide.
  win.addEventListener('wheel',event=>{
    const d=event.deltaY,dir=Math.sign(d);
    if(!dir||event.shiftKey||Math.abs(event.deltaX)>=Math.abs(d)||blocked(event)){
      cancel();return;
    }
    const now=clock(),amount=Math.abs(d);
    if(glide?.dir===dir){
      // Let a fresh notch or a renewed swipe through after landing, but
      // discard the small, fading trackpad samples from the same swipe.
      const gap=now-glide.lastWheel;
      const tail=glide.landed!==undefined&&now-glide.landed<650&&event.deltaMode===0&&
        ((gap<75&&amount<=Math.min(32,glide.amount+1))||
         (gap<155&&amount<=16&&amount<glide.amount));
      if(frame||tail){
        if(event.cancelable)event.preventDefault();
        glide.lastWheel=now;
        glide.amount=amount;
        return;
      }
    }
    if(!sample||dir!==sample.dir||now-sample.lastWheel>180){
      cancel();
      sample={dir,y:win.scrollY,at:now,speed:0};
    }
    sample.lastWheel=now;
    sample.amount=amount;
  },{passive:false});

  win.addEventListener('scroll',()=>{
    if(!sample)return;
    const now=clock(),s=sample,elapsed=now-s.at;
    if((elapsed>120&&now-s.lastWheel>180)||!doc.getElementById('home')){
      cancel();return;
    }
    const y=win.scrollY,step=(y-s.y)*s.dir;
    if(step<=0)return;
    // Measure real CSS pixels per millisecond. Smooth the last few frames
    // by elapsed time, not frame count, so 60 Hz and 120 Hz feel alike.
    const dt=Math.max(5,elapsed);
    const measured=step/dt;
    const weight=1-Math.exp(-dt/38);
    s.speed=s.speed?s.speed+(measured-s.speed)*weight:step/Math.max(dt,16,Math.min(72,step*.6));
    s.at=now;s.y=y;
    // Reuse section coordinates within the gesture unless the page grew.
    // Resize, navigation and layout controls already cancel the gesture.
    if(!s.layout||s.layout.limit!==Math.max(0,doc.documentElement.scrollHeight-win.innerHeight)){
      s.layout=layout();
    }
    s.layout.y=y;
    const target=wheelTarget(s.layout,s.dir);
    if(target!==undefined)animate(target,s.layout.limit,s);
  },{passive:true});

  win.addEventListener('keydown',event=>{
    if(event.key==='Escape'){cancel();return}
    if(blocked(event))return;
    if(event.key==='Home'||event.key==='End'||event.key.startsWith('Arrow')){cancel();return}
    if(!['PageUp','PageDown',' '].includes(event.key)||event.target.closest?.('button,a,[role="button"]'))return;
    event.preventDefault();
    if(event.repeat||frame)return;
    cancel();
    const dir=event.key==='PageUp'||event.shiftKey&&event.key===' '?-1:1;
    const {panels,header,height,limit,y}=layout();
    const dest=destination(stopsFor(panels,header,height,limit),y,dir);
    if(dest!==undefined)animate(dest,limit);
  });
  // Touch, scrollbar drags, anchor links and history navigation remain native.
  for(const name of ['pointerdown','touchstart','resize','hashchange','popstate','pagehide','click','focusin'])
    win.addEventListener(name,cancel,{passive:true,capture:true});
  reduced.addEventListener?.('change',cancel);
}
if(typeof window!=='undefined')installPaging(window,document);
