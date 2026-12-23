import {assetURL} from '../v44/assets.mjs';
import '../companions/advanced-profiles.js';
import '../companions/rig.js';
import {actions,prepare,render,plan,directions} from '../world-studio/creature-motion.mjs';

const el=id=>document.getElementById(id),modal=el('lb'),still=el('lbi'),canvas=el('motion-stage');
const ctx=canvas.getContext('2d'),action=el('motion-action'),direction=el('motion-dir');
const rival=el('motion-rival'),button=el('motion-play'),note=el('motion-note');
const params=new URLSearchParams(location.search),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const profiles=new Map(globalThis.BantuAdvanced.map(p=>[p.id,p])),images=new Map();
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
 still.hidden=false;canvas.hidden=true
}
function animate(){
 cancelAnimationFrame(frame);button.textContent=playing&&scene?'暫停':'播放';
 if(!scene||document.hidden||!modal.classList.contains('open'))return;
 let last=0;
 function tick(now){
   if(!scene||document.hidden||!modal.classList.contains('open'))return;
   const {art,rival,duration}=scene;
   if(!last||now-last>=30){
     if(last)scene.time=(scene.time+Math.min(125,now-last)/1000)%duration;
     last=now;ctx.clearRect(0,0,canvas.width,canvas.height);render(ctx,art,scene.time/duration,{rival})
   }
   if(playing)frame=requestAnimationFrame(tick)
 }
 tick(performance.now())
}
async function select(){
 stop();const turn=serial,p=profiles.get(modal.dataset.creature),act=action.value,d=+direction.value;
 const opponent=act==='duel'?profiles.get(rival.value):null;
 direction.disabled=act==='still';el('motion-peer').hidden=!opponent;button.textContent='播放';
 if(act==='still'){note.textContent='選取動作可檢視前、後、左、右四個方向。';return}
 note.textContent='準備動作圖稿…';
 try{
   const [art,other]=await Promise.all([prepare(p,act,d,load),opponent?prepare(opponent,'duel',(d+2)%4,load):null]);
   if(turn!==serial||!modal.classList.contains('open'))return;
   scene={art,rival:other,time:0,duration:plan(p,act,opponent).duration};
   canvas.setAttribute('aria-label',p.name+'，朝'+direction.selectedOptions[0].label+'，'+action.selectedOptions[0].label+(opponent?'，對手'+opponent.name:''));
   note.textContent=opponent?p.name+'使用「'+p.skill.name+'」，'+opponent.name+'以「'+opponent.skill.name+'」回應。':
     art.frames?'獨立動作圖稿，循環播放。':'圖鑑動作預覽・分層演出'+(art.v.mirror?'，東向沿用西向鏡像。':'。');
   canvas.hidden=false;still.hidden=true;button.disabled=false;animate()
 }catch{
   if(turn!==serial)return;
   stop();note.textContent='無法載入動作，已顯示原畫。可切換方向或動作重試。'
 }
}
function show(){
 const p=profiles.get(modal.dataset.creature);if(!p)return stop();
 const preferred=first?params.get('act'):action.value;first=false;
 const choices=[['still','圖鑑原畫'],...actions(p)];
 action.replaceChildren(...choices.map(([k,name])=>new Option(name,k)));
 action.value=choices.some(([k])=>k===preferred)?preferred:preferred?'idle':'still';
 if(rival.value===p.id)rival.value=p.id==='004'?'001':'004';
 for(const item of rival.options)item.disabled=item.value===p.id;
 el('motion-panel').hidden=false;select()
}
for(const input of [action,direction,rival])input.addEventListener('change',select);
button.addEventListener('click',()=>{playing=!playing;animate()});
modal.addEventListener('dex-change',show);modal.addEventListener('dex-close',stop);
document.addEventListener('visibilitychange',animate);
reduced.addEventListener?.('change',()=>{playing=!reduced.matches;animate()});
if(modal.classList.contains('open'))show()
