import '../companions/advanced-profiles.js';
import '../companions/rig.js';
import {actions,plan,prepare,render} from '../world-studio/creature-motion.mjs';
import {assetURL} from '../v44/assets.mjs';
import {hero} from '../v44/world.mjs';
import {media} from '../v45/data.mjs';
import {loadImage} from '../v45/creatures.mjs';
import {professions,npcActions,npcDuration,prepareResident,poseImage} from '../v45/residents.mjs';
import {routineActions,routineDuration} from '../v45/routines.mjs';
import * as ink from '../v47/ink.mjs';
const el=k=>document.getElementById(k),sub=el('subject'),act=el('act'),dir=el('dir'),seek=el('seek'),c=el('view').getContext('2d');
const heroes=['boy','girl'].flatMap((s,i)=>['traveler','cloak','strawhat','vest'].map((o,j)=>[s+'-'+o,['少年','少女'][i]+' · '+['旅裝','披風','草帽','背心'][j]]));
const poses=[['walk','行走',1],['run','奔跑',.7],['idle','待機',3.4],['greet','招呼',2],['happy','開心',1.85],['attack','出招',1.7],['hurt','受擊',1.6],['sleep','小睡',5.2]];
const pets=globalThis.BantuAdvanced;
const sets={hero:heroes,npc:professions.map(p=>[p.id,p.name]),pet:pets.map(p=>[p.id,p.id+' '+p.name]),
 scene:[['reef','海溝燈花'],['wind','山燕展翅'],['tide','海溝水母'],['flame','爐火原畫格'],['foam','水花原畫格'],['steam','炊煙原畫格'],['bubble','岩漿氣泡原畫格'],...ink.accents,[84,'鍛造爐'],[176,'噴泉'],[172,'雪地火塘'],[54,'溫泉'],[162,'小舟'],[90,'海底珊瑚'],[53,'岩漿礁石'],['lava','熔岩熱流'],['water','溪流波紋']]};
const params=new URLSearchParams(location.search);
const fill=(s,list,key)=>{s.replaceChildren(...list.map(([v,l])=>new Option(l,v)));if(list.some(([v])=>String(v)===key))s.value=key};
const get=k=>assetURL(k).then(loadImage);
let kind,gen=0,duration=1,frames=96,time=0,index=0,last=0,draw,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function select(k,first=false){
 kind=k;for(const b of document.querySelectorAll('[data-kind]'))b.setAttribute('aria-pressed',b.dataset.kind===k);
 el('actrow').hidden=el('dirrow').hidden=k==='scene';
 fill(sub,sets[k],first&&params.get('id')||({pet:'003',npc:'97'})[k]);
 dir.selectedIndex=first&&['0','1','2','3'].includes(params.get('d'))?+params.get('d'):0;
 el('bg').selectedIndex=k==='scene'?1:0;background();
 options(first&&params.get('act'))
}
function options(key){
 const list=kind==='pet'?actions(pets.find(p=>p.id===sub.value)):kind==='hero'?poses:kind==='npc'?[...npcActions,...routineActions]:[['loop','循環']];
 fill(act,list,key||({pet:sub.value==='003'?'fly':'walk',npc:'work'})[kind]);load()
}
function background(){el('stage').className=el('strip').className=['','dark','paper'][el('bg').selectedIndex]}
async function load(){
 const n=++gen,d=dir.selectedIndex,id=sub.value,a=act.value;
 draw=null;el('strip').hidden=true;el('state').textContent='準備圖稿…';seek.disabled=true;
 el('caption').textContent=sub.selectedOptions[0].text+(kind==='scene'?'':' · '+act.selectedOptions[0].text.split('・')[0]);
 const url=new URL(location.href);url.search=new URLSearchParams({kind,id,act:a,d});history.replaceState(null,'',url);
 c.clearRect(0,0,512,448);
 let fn,seconds=3.2,count=96,desc;
 try{
  if(kind==='pet'){
   const p=pets.find(x=>x.id===id),q=a==='duel'?pets.find(x=>x.id===(id==='004'?'003':'004')):null;
   const [art,rival]=await Promise.all([prepare(p,a,d,get),q?prepare(q,a,(d+2)%4,get):null]);
   const spec=plan(p,a,q);seconds=spec.duration;count=spec.frames;
   desc=art.flight?.sheet?'每向 64 張獨立生成圖格，共 256 張。東、西向分別繪製。':art.flight?'四向共 16 張展翼原畫，以翼拍節奏銜接各姿勢。':'依照體型和動作調整原畫的關節與輪廓。'+(art.v?.mirror?'此方向使用鏡像圖。':'');
   fn=u=>render(c,art,u,{rival});
  }else if(kind==='hero'){
   const [gender,outfit]=id.split('-'),im=await get('assets/scenes/hero_'+(gender==='girl'?'f':'m')+'_'+outfit+'.webp');
   const sheet=document.createElement('canvas');sheet.width=sheet.height=256;
   sheet.getContext('2d').drawImage(im,0,[0,1,3,2][d]*256,256,256,0,0,256,256);
   seconds=poses.find(x=>x[0]===a)[2];desc='以服裝原畫為底，隨步伐調整足尖、手指、髮束與衣褶。';
   fn=u=>hero(c,sheet,{gender,outfit},256,370,176,['down','left','up','right'][d],a==='walk'||a==='run',u*2%1,Math.floor(u*2),a==='run',u*seconds*1000,{action:a,progress:u});
  }else if(kind==='npc'){
   await prepareResident(+id);seconds=routineDuration(a)??npcDuration(a);count=Math.max(96,Math.min(200,Math.ceil(seconds*60)));
   desc='以村民原畫和分層動作呈現日常作息。可切換關門、上床、睡眠與起床，查看每段動作。';
   fn=u=>{const im=poseImage(+id,d,a,u*seconds);if(!im)throw Error('npc');const s=Math.min(440/im.width,350/im.height);c.drawImage(im,256-im.width*s/2,400-im.height*s,im.width*s,im.height*s)};
  }else if(id==='wind'||id==='tide'||id==='reef'){
   const sheet=await loadImage(new URL('./'+id+'.webp',import.meta.url).href);count=64;seconds=64/(id==='wind'?59:18);
   desc='64 張獨立生成圖格。可暫停並逐幀查看輪廓，尚未通過手繪驗收。';
   fn=u=>{const j=Math.floor(u*64);c.drawImage(sheet,j%8*128,(j>>3)*128,128,128,78,46,356,356)}
  }else if(['flame','foam','steam','bubble'].includes(id)){
   const cel=id==='bubble'?'lava':id,path=id==='flame'||id==='foam'?'../v47/':'../v48/';
   ink.usePlate(cel,await loadImage(new URL(path+cel+'.webp',import.meta.url).href));count=64;
   desc='這組圖集有 64 張獨立圖格。此處只播放圖格，可切換至實際物件查看光影和水滴。';
   fn=u=>ink.drawCel(c,cel,u*64,256,379,336,336);
  }else if(id==='water'||id==='lava'){
   desc='每格水流和熱氣依所在位置計算，這裡截取 3.2 秒的變化。';
   fn=u=>{c.save();c.scale(84,84);c.fillStyle=id==='water'?'#288b92':'#b13c10';c.fillRect(0,0,7,6);
    for(let i=0;i<42;i++){const x=i%7,y=Math.floor(i/7),s=(i*.71)%1;
     if(id==='water')ink.eddy(c,x,y,s,u*3.2,true);else ink.magma(c,x,y,s,u*3.2,1,0)}
    if(id==='lava')ink.plume(c,3,4,u*3.2,.612,true);c.restore()};
  }else{
   const im=await loadImage(await media('terrain/world'+id+'.webp')),s=Math.min(410/im.width,320/im.height),w=im.width*s,h=im.height*s;
   desc='疊合遊戲裡的物件原畫和局部動畫。切換背景可檢查物件輪廓。';
   fn=u=>{c.drawImage(im,256-w/2,376-h,w,h);ink.place(c,+id,256,376,w,h,u*3.2,.31)}
  }
  if(gen!==n)return;
  duration=seconds;frames=count;draw=fn;
  el('method').textContent=(count===64&&desc.includes('獨立')?'生成圖格':'分層動畫取樣')+' · '+count+' 幀';
  el('method').dataset.type=count===64?'cel':'layer';el('desc').textContent=desc;seek.max=count-1;
  seek.disabled=false;el('state').textContent='';time=0;last=0;show(0)
 }catch(e){if(gen===n){draw=null;el('strip').hidden=true;el('state').textContent='無法載入這組圖稿，請重選。';console.error(e)}}
}
function show(i){
 if(!draw)return;
 index=(i+frames)%frames;seek.value=index;c.clearRect(0,0,512,448);c.save();draw(index/frames);c.restore();
 el('counter').value=(index+1)+' / '+frames+' 幀';
 if(!playing)neighbours()
}
// Capture neighbours from the same renderer, only while stopped. Restore
// the live pose before the next browser presentation.
const strip=el('strip'),previews=[];
for(let offset=-3;offset<=3;offset++){
 const b=document.createElement('button'),cv=document.createElement('canvas'),label=document.createElement('span');
 cv.width=128;cv.height=112;b.append(cv,label);
 b.onclick=()=>step(index+offset);strip.append(b);
 previews.push({b,cv,label,offset})
}
function neighbours(){
 if(!draw)return;
 strip.hidden=false;
 for(const {b,cv,label,offset} of previews){
  const n=(index+offset+frames)%frames;
  c.clearRect(0,0,512,448);c.save();draw(n/frames);c.restore();
  const thumb=cv.getContext('2d');thumb.clearRect(0,0,128,112);thumb.drawImage(c.canvas,0,0,128,112);
  b.setAttribute('aria-label','查看第 '+(n+1)+' 幀');label.textContent=n+1;
  b.setAttribute('aria-current',String(offset===0));
 }
 c.clearRect(0,0,512,448);c.save();draw(index/frames);c.restore()
}
function play(on){playing=on;strip.hidden=true;if(!on&&draw)neighbours();el('play').textContent=on?'暫停':'播放';last=0}
function step(i){if(!draw)return;if(playing)play(false);show(i);time=index*duration/frames}
function tick(t){
 if(playing&&draw&&!document.hidden){
  time=(time+(last?Math.min(100,t-last)*.001*+el('speed').value:0))%duration;
  const f=Math.floor(time*frames/duration);if(index!==f)show(f);last=t
 }
 requestAnimationFrame(tick)
}
for(const b of document.querySelectorAll('[data-kind]'))b.onclick=()=>select(b.dataset.kind);
sub.onchange=()=>options(act.value);dir.onchange=act.onchange=load;el('bg').onchange=background;
el('prev').onclick=()=>step(index-1);el('next').onclick=()=>step(index+1);seek.oninput=()=>step(+seek.value);el('play').onclick=()=>play(!playing);
document.addEventListener('keydown',e=>{if(['SELECT','INPUT'].includes(e.target.tagName))return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(index+(e.key==='ArrowLeft'?-1:1))}});
select(Object.hasOwn(sets,params.get('kind'))?params.get('kind'):'pet',true);play(playing);requestAnimationFrame(tick)
