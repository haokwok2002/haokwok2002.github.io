// A hard line begins with each sentence. The browser fits the phrases inside it.
// These are hints, never replacement copy. Unmatched edits stay intact.
import {readFileSync} from 'node:fs';
const phrases=readFileSync(new URL('./phrases.txt',import.meta.url),'utf8').trim().split(/\r?\n/);
const hints=new Map(phrases.map(line=>[line.replaceAll('|',''),line.split('|')]));
const english=new Intl.Segmenter('en',{granularity:'sentence'});
const chinese=new Intl.Segmenter('zh-Hans',{granularity:'sentence'});
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const terms=/(?:\b\d+(?: [×+−=] \d+){2,}|\b(?:[0-9]+[,.])*[0-9]+ × [\d,]+(?: pixel(?:s)?)?|\b\d[\d,.]* (?:°C|μm|nm|g|m³|PM|a\.m\.|p\.m\.)(?!\w)|\b(?:Zhejiang University|Northeastern University|Polytechnic Institute|Hao Guo|Keigo Higashino|Isaac Asimov|City Pop|city pop|Detective Conan|Optical Fiber Technology|DINOv3-Large|NVIDIA Nemotron|Fabry–Perot|SC-MLP|hot metal|blast furnace|pitch-pot)\b)[.,?!]*/gu;

function unit(text){
  // Leave boundary spaces outside the inline box so copied text stays unchanged.
  return text.replace(/^(\s*)([\s\S]*?\S)(\s*)$/,(_,left,value,right)=>
    left+'<span class="phrase">'+esc(value)+'</span>'+right);
}
function cn(text){
  const output=[];
  for(const clause of text.match(/[^，。！？；]+[，。！？；]*|[，。！？；]+/gu)||[]){
    const [,core,stop]=clause.match(/^([\s\S]*?)([，。！？；]*)$/u);
    const parts=hints.get(core)||[core];
    const phrase=parts.map((p,i)=>unit(p+(i===parts.length-1?stop:''))).join('');
    output.push(parts.length===1?phrase:'<span class="clause">'+phrase+'</span>');
  }
  return output.join('');
}
function en(text){
  let last=0,html='';
  for(const m of text.matchAll(terms)){
    html+=esc(text.slice(last,m.index))+unit(m[0]);
    last=m.index+m[0].length;
  }
  return html+esc(text.slice(last));
}
export function lines(text,isEnglish){
  // Keep the original paragraphs, plain-text spaces, and punctuation available to
  // search and assistive tools. Never inject markup into metadata or attributes.
  const split=isEnglish?english:chinese;
  const parts=Array.from(split.segment(text),s=>s.segment);
  // Short feedback such as “Correct.” belongs with the explanation that follows.
  if(parts.length>1 && /^(?:答对了。|Correct\.)\s*$/u.test(parts[0]))parts.splice(0,2,parts[0]+parts[1]);
  return parts.map(s=>'<span class="sentence">'+(isEnglish?en(s):cn(s))+'</span>').join('');
}
export function heroLines(markup,isEnglish){
  return lines(markup.replace(/<\/?span>/g,''),isEnglish);
}
