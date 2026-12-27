// One decision for preloading, theme changes, rotation and history navigation.
// The covered width can be larger than the viewport on tall displays.
export function lakeScene(width=innerWidth,height=innerHeight,density=devicePixelRatio||1,
 night=document.documentElement.dataset.theme==='night',save=navigator.connection?.saveData) {
 const portrait=width/height<=.8||(width<=760&&width/height<=1.1);
 const key=portrait?(night?'portrait-night':'portrait-day'):(night?'night':'lake');
 const panel=Math.max(height,695,410+width*.57);
 const tall=width<535?Math.min(panel*1.24,Math.max(panel,width*2.55)):panel;
 const cover=portrait?Math.max(width,tall*910/1727):
   Math.max(width,Math.max(height,width<=760?500:590)*16/9);
 const need=cover*Math.min(density,portrait?2.5:2);
 const size=portrait?(save||need<=720?720:need<=1190?1080:1440):
   (save||need<=2000?1920:need<=2750?2560:3840);
 const base='/assets/images/hero/'+(portrait?'portrait/':'landscape/')+key;
 return {key,size,plate:base+'-'+size+'.avif',fallback:base+'.webp',ink:base+'-ink.svg'};
}
export const headArt=home=>`<script>
window.lakeScene=${lakeScene.toString()};
${home?`(function(){
 if(/^#(about|education|work|life|contact)$/.test(location.hash))return;
 const scene=lakeScene();
 for(const [href,type] of [[scene.plate,'image/avif'],[scene.ink,'image/svg+xml']]){
  const link=document.createElement('link');
  link.rel='preload';link.as='image';link.type=type;link.fetchPriority='high';link.href=href;
  document.head.append(link);
 }
})();`:''}
</script>`;

const folders={hao:'profile',desk:'life',shore:'footer',inlet:'footer',arena:'projects/robocon'};
function imageBase(name){
 const folder=folders[name]??'projects/'+name;
 return '/assets/images/'+folder+'/'+name;
}
export function shareImage(id){
 return id?imageBase(id)+'.webp':'/assets/images/site/west-lake.jpg';
}
function candidates(name,widths){
 const base=imageBase(name);
 return widths.map(w=>base+'-'+w+'.avif '+w+'w').join(', ');
}

// Separate candidate lists for thumbnails and articles. The three pasture views
// share the same image resource and crop geometry.
const choices={
 card:[[400,720],'(max-width:669px) 88vw, (max-width:760px) and (max-height:829px) 88vw, (max-width:900px) 42vw, (max-width:1150px) 29vw, 324px'],
 lead:[[720,1040,1440,1784],'(max-width:840px) 88vw, 740px'],
 next:[[400],'185px'],
 photo:[[480,880,1240],'(max-width:760px) min(72vw, 310px), (max-width:1050px) 38vw, 392px'],
 desk:[[720,1200,1920,2562],'(max-width:900px) 88vw, (max-width:1150px) 45vw, 541px'],
 shore:[[1440,2160,3240,4320],'max(100vw, 278svh)'],
 strip:[[1440,2160,3240],'max(100vw, 1240px)']
};
export function picture(name,kind,alt='',extra=''){
 const [widths,slot]=choices[kind],w=widths.at(-1);
 const ratio=kind==='photo'?1653/2264:kind==='desk'?2/3:kind==='shore'||kind==='strip'?1/3:351/716;
 const h=Math.round(w*ratio);
 const set=candidates(name,widths);
 const fallback=imageBase(name)+(kind==='card'||kind==='next'?'-card':'');
 const mobile=name==='shore'?`<source media="(max-width:760px)" type="image/avif" srcset="${candidates('inlet',[760,1280,1710])}" sizes="(max-width:432px) 462px, (max-width:612px) 107vw, (max-width:655px) 655px, 100vw">`:'';
 const arena=name==='robocon'&&kind==='card'?`<source media="(min-width:901px) and (max-height:843px), (min-width:670px) and (max-width:900px) and (min-height:830px) and (max-height:940px)" type="image/avif" srcset="${candidates('arena',[400,720])}" sizes="(max-width:900px) 43vw, 324px">`:'';
 const loading=kind==='lead'&&!extra?'fetchpriority="high"':'loading="lazy" fetchpriority="low"';
 return `<picture class="art art-${kind}">${mobile}${arena}<source type="image/avif" srcset="${set}" sizes="${slot}"><img ${loading} decoding="async" width="${w}" height="${h}" src="${fallback}.webp" alt="${alt}"${extra}></picture>`;
}
