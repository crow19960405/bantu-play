import {assetURL} from '../v44/assets.mjs';
import '../companions/advanced-profiles.js';
import '../companions/rig.js';
import {readOverrides,sizeFor} from '../companions/sizes-v40.mjs';
import {studio} from '../v45/config.mjs';
import {actions,prepare,render,plan,directions} from '../world-studio/creature-motion.mjs';

const el=id=>document.getElementById(id),modal=el('lb'),still=el('lbi'),canvas=el('motion-stage');
const ctx=canvas.getContext('2d'),action=el('motion-action'),direction=el('motion-dir');
const seek=el('motion-seek'),clock=el('motion-clock'),timeline=el('motion-timeline');
const rival=el('motion-rival'),button=el('motion-play'),note=el('motion-note');
const params=new URLSearchParams(location.search),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const profiles=new Map(globalThis.BantuAdvanced.map(p=>[p.id,p])),images=new Map();
const controls=el('motion-controls'),land=el('motion-land'),rate=el('motion-rate'),stage=canvas.parentElement;
const pin=el('motion-pin'),custom=el('motion-custom'),saddle=el('motion-saddle');
function getSizes(){try{return readOverrides(localStorage)}catch{return {}}}
function seat(id,d){
 try{
   const xy=JSON.parse(localStorage.getItem('bantu.saddle.v43.'+id+'.'+d));
   if(Array.isArray(xy)&&xy.length===2&&xy.every(n=>Number.isFinite(n)&&Math.abs(n)<=.2))return xy
 }catch{}
 return [0,0]
}
function backdrop(){
 const val=scene?land.value:'paper';stage.dataset.land=val;
 const battle=val==='battle'||val==='cave-battle';
 const path=studio?'/interface-studio/art/'+val+'.webp':'../v45/art/'+val+'.webp';
 stage.style.backgroundImage=battle?'url("'+path+'")':''
}
for(const [selector,key] of [[rate,'speed'],[land,'land']])if([...selector.options].some(o=>o.value===params.get(key)))selector.value=params.get(key);
let serial=0,frame=0,scene=null,playing=!reduced.matches,first=true;
for(const p of profiles.values())rival.add(new Option(p.id+' '+p.name,p.id));
rival.value=profiles.has(params.get('rival'))?params.get('rival'):'004';
direction.value=String(Math.max(0,directions.indexOf((params.get('dir')||'').toUpperCase())));

// Both the management center and a Pages project keep artwork beside the
// catalog directory. Never resolve a leading slash at the domain root.
function load(path){
 if(!images.has(path)){
   if(images.size>=24)images.delete(images.keys().next().value);
   const ready=new Promise((resolve,reject)=>{
     const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(Error(path));
     assetURL(path).then(url=>{img.src=url},reject)
   });
   images.set(path,ready.catch(e=>{images.delete(path);throw e}))
 }
 return images.get(path)
}
function stop(){
 ++serial;scene=null;cancelAnimationFrame(frame);button.disabled=true;
 still.hidden=false;canvas.hidden=true;timeline.hidden=controls.hidden=saddle.hidden=true;backdrop()
}
function animate(){
 cancelAnimationFrame(frame);button.textContent=playing&&scene?'暫停':'播放';
 if(!scene||document.hidden||!modal.classList.contains('open'))return;
 let last=0;
 function tick(now){
   if(!scene||document.hidden||!modal.classList.contains('open'))return;
   const {art,rival,duration,frames}=scene;
   if(!last||now-last>=1000/60-.6){
     if(last)scene.time=(scene.time+Math.min(100,now-last)*Number(rate.value)/1000)%duration;
     last=now;
     const sample=Math.min(frames-1,Math.floor(scene.time*frames/duration+1e-6));
     if(sample!==scene.sample){
       ctx.clearRect(0,0,canvas.width,canvas.height);render(ctx,art,sample/frames,{rival,offset:scene.offset,pin:pin.checked});
       seek.value=sample;clock.value=(sample+1)+' / '+frames+' 幀 · '+scene.time.toFixed(2)+' 秒';scene.sample=sample}
   }
   if(playing)frame=requestAnimationFrame(tick)
 }
 tick(performance.now())
}
async function select(){
 stop();const turn=serial,p=profiles.get(modal.dataset.creature),act=action.value,d=+direction.value;
 const opponent=act==='duel'?profiles.get(rival.value):null;
 const url=new URL(location.href);
 url.searchParams.set('id',p.id);url.searchParams.set('act',act);url.searchParams.set('dir',directions[d]);
 if(opponent)url.searchParams.set('rival',opponent.id);else url.searchParams.delete('rival');
 if(!params.has('frame'))url.searchParams.delete('frame');
 history.replaceState(null,'',url);
 if(studio){
   const link=el('motion-workshop');link.hidden=false;
   link.href='/world-studio/motion.html?id='+p.id+'&act='+(act==='still'?'idle':act)+'&dir='+directions[d]+(opponent?'&rival='+opponent.id:'')
 }
 direction.disabled=act==='still';el('motion-peer').hidden=!opponent;button.textContent='播放';
 if(act==='still'){note.textContent='選取動作可檢視前、後、左、右四個方向。';return}
 note.textContent='準備動作圖稿…';
 try{
   const sizes=getSizes();
   const [art,other]=await Promise.all([prepare(p,act,d,load,sizeFor(p.id,sizes),custom.checked),
     opponent?prepare(opponent,'duel',(d+2)%4,load,sizeFor(opponent.id,sizes)):null]);
   if(turn!==serial||!modal.classList.contains('open'))return;
   const {duration,frames}=plan(p,act,opponent);
   scene={art,rival:other,time:0,duration,frames,sample:-1,offset:seat(p.id,d)};
   if(params.has('frame')){
     const index=Math.max(0,Math.min(frames-1,Math.floor(+params.get('frame')||0)));
     scene.time=index*duration/frames;playing=false;params.delete('frame')
   }
   controls.hidden=false;saddle.hidden=act!=='mount';custom.parentElement.hidden=p.id!=='006';
   pin.parentElement.hidden=!!(art.frames||art.flight);backdrop();
   seek.max=frames-1;timeline.hidden=false;
   canvas.setAttribute('aria-label',p.name+'，朝'+direction.selectedOptions[0].label+'，'+action.selectedOptions[0].label+(opponent?'，對手'+opponent.name:''));
   note.textContent=opponent?p.name+'使用「'+p.skill.name+'」，'+opponent.name+'以「'+opponent.skill.name+'」回應。':
     art.flight?.sheet?'每方向 64 張獨立生成圖格，共 256 張。':art.flight?'四向共 16 張展翅原畫，依翼拍節奏補間。':art.frames?'三張原畫搭配連續動作。':'分層動作'+(!art.retained&&art.v.mirror?'，東向沿用西向鏡像。':'。');
   if(art.retained||other?.retained)note.textContent+=' 保留原畫僅有單一視角，左右使用鏡像，南北沿用同一張原畫。';
   canvas.hidden=false;still.hidden=true;button.disabled=false;animate()
 }catch{
   if(turn!==serial)return;
   stop();note.textContent='無法載入動作，已顯示原畫。可切換方向或動作重試。'
 }
}
function show(){
 const p=profiles.get(modal.dataset.creature);if(!p)return stop();
 const preferred=first?params.get('act'):action.value;first=false;
 const choices=[['still','圖鑑原畫'],...actions(p,sizeFor(p.id,getSizes()))];
 action.replaceChildren(...choices.map(([k,name])=>new Option(name,k)));
 action.value=choices.some(([k])=>k===preferred)?preferred:'idle';
 if(rival.value===p.id)rival.value=p.id==='004'?'001':'004';
 for(const item of rival.options)item.disabled=item.value===p.id;
 el('motion-panel').hidden=false;select()
}
for(const input of [action,direction,rival,custom])input.addEventListener('change',select);
land.addEventListener('change',backdrop);
pin.addEventListener('change',()=>{if(scene)scene.sample=-1;animate()});
function step(by){
 if(!scene)return;
 playing=false;
 const sample=(scene.sample+by+scene.frames)%scene.frames;
 scene.time=sample*scene.duration/scene.frames;animate()
}
el('motion-next').addEventListener('click',()=>step(1));
el('motion-back').addEventListener('click',()=>step(-1));
window.addEventListener('storage',ev=>{
 if(modal.classList.contains('open')&&ev.key?.startsWith('bantu.'))show()
});
seek.addEventListener('input',()=>{
 if(!scene)return;
 playing=false;scene.time=+seek.value*scene.duration/scene.frames;animate()
});
button.addEventListener('click',()=>{playing=!playing;animate()});
modal.addEventListener('dex-change',show);modal.addEventListener('dex-close',()=>{
 stop();
 const url=new URL(location.href);
 for(const k of ['id','dir','act','rival','frame','speed','land'])url.searchParams.delete(k);
 history.replaceState(null,'',url)
});
document.addEventListener('visibilitychange',animate);
reduced.addEventListener?.('change',()=>{playing=!reduced.matches;animate()});
if(modal.classList.contains('open'))show()
