// Editor world, with a separate, disposable location. Story progress is never
// mutated here. Only an explicit return to a service re-enters the story UI.
import {getIndex,getMap,media,portrait} from './data.mjs';
import {faceSource} from './creatures.mjs';
import {compileMap,footprint} from './runtime.mjs';
import {hero,buddy} from '../v44/world.mjs';
import {residents} from './residents.mjs';

const dir={up:[0,-1],left:[-1,0],down:[0,1],right:[1,0]};
const cardinal=['down','left','up','right'];
const keyDir={ArrowUp:'up',KeyW:'up',ArrowLeft:'left',KeyA:'left',ArrowDown:'down',KeyS:'down',ArrowRight:'right',KeyD:'right'};
const dist=(p,q)=>Math.abs(p.x-q.x)+Math.abs(p.y-q.y);
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const esc=str=>String(str??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'})[c]);
const clean=s=>String(s??'').replace(/候選|精修|範本/g,'');
const two=s=>String(Math.floor(s)).padStart(2,'0');
const image=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
const memory=new WeakMap();
const icon=(name,size=20)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+({
 map:'<path d="M2.5 6l6-3 7 3 6-3v15l-6 3-7-3-6 3zM8.5 3v15M15.5 6v15"/>',
 compass:'<circle cx="12" cy="12" r="9.6"/><path d="M16 7l-2 7-6 3 2-7zM10 10l4 4"/>',
 route:'<circle cx="5" cy="18" r="2.4"/><circle cx="19" cy="5" r="2.4"/><path d="M8 18h9a3 3 0 0 0 0-6H7a3.5 3.5 0 0 1 0-7h9"/>',
 back:'<path d="M10 4l-8 8 8 8M2 12h14a5 5 0 0 1 5 5v2"/>',
 close:'<path d="M5 5l14 14M19 5L5 19"/>', go:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 up:'<path stroke-width="3" d="M6 15l6-6 6 6"/>'
})[name]+'</svg>';

// The game's original map compiler is shared with the editor. Directional BFS
// respects elevation changes, fence and furniture footprints, and current gates.
export function routeTo(compiled,start,goal,radius=0,occupied=()=>false){
 const w=compiled.m.w,count=w*compiled.m.h,a=start.y*w+start.x;
 if(!compiled.canWalk(start.x,start.y))return null;
 const seen=new Int32Array(count),todo=new Int32Array(count);seen.fill(-1);todo[0]=a;seen[a]=a;
 for(let k=0,end=1;k<end;k++){
  const at=todo[k],x=at%w,y=Math.floor(at/w);
  if(Math.abs(x-goal.x)+Math.abs(y-goal.y)<=radius){
   const out=[];
   for(let t=at;t!==a;t=seen[t])out.push({x:t%w,y:Math.floor(t/w)});
   return out.reverse()
  }
  for(const d of cardinal){
   const u=x+dir[d][0],v=y+dir[d][1],i=v*w+u;
   if(seen[i]===-1&&compiled.canStep(x,y,u,v)&&!occupied(u,v)){todo[end++]=i;seen[i]=at}
  }
 }
 return null
}
function shadow(c,x,y,r){
 c.fillStyle='#1e2b2280';c.beginPath();c.ellipse(x,y,r,r*.32,0,0,Math.PI*2);c.fill()
}
function phase(minute){return minute<330?'night':minute<430?'dawn':minute<1030?'day':minute<1140?'dusk':'night'}
const lightWash={night:'#172d6463',dawn:'#ffe7b72b',dusk:'#ca632330'};
// Only copy the small facades that actually overlap a moving actor. Sampling
// the finished map through the building alpha keeps the exact painted colours,
// roof trim and transparent windows, including where two buildings overlap.
function roofLayer(S,V,roof){
 if(roof.layer&&roof.phase===V.phase)return roof.layer;
 const unit=S.hd.width/S.map.w,ox=Math.floor(roof.x*unit),oy=Math.floor(roof.y*unit);
 const image=roof.layer?.image||document.createElement('canvas');
 image.width=Math.ceil((roof.x+roof.w)*unit)-ox;
 image.height=Math.ceil((roof.y+roof.h)*unit)-oy;
 const c=image.getContext('2d'),w=image.width,h=image.height;
 c.drawImage(roof.im,roof.x*unit-ox,roof.y*unit-oy,roof.w*unit,roof.h*unit);
 c.globalCompositeOperation='source-in';
 c.drawImage(S.hd,ox,oy,w,h,0,0,w,h);
 c.globalCompositeOperation='source-atop';
 if(S.meta.movement==='dive'){c.fillStyle='#209aab22';c.fillRect(0,0,w,h)}
 if(lightWash[V.phase]){c.fillStyle=lightWash[V.phase];c.fillRect(0,0,w,h)}
 c.globalCompositeOperation='source-over';
 roof.phase=V.phase;
 return roof.layer={image,x:ox/unit,y:oy/unit,w:w/unit,h:h/unit}
}
function depthPass(S,V){
 const roofs=S.hd?.roofs;
 if(!roofs?.length)return;
 const {x:X,y:Y,size:r,w,h}=V;
 const visible=roofs.filter(q=>X+q.x*r<w&&X+(q.x+q.w)*r>0&&Y+q.y*r<h&&Y+q.ground*r>0);
 if(!visible.length)return;
 V.occlude=(c,rx,ry,kind,focused=false)=>{
  const pet=kind==='pet',hero=kind==='hero',cx=rx+.5,foot=ry+.95;
  const left=cx-(pet?1.1:.69),right=2*cx-left,top=foot-(pet?2.1:1.72);
  for(const q of visible){
   if(foot>=q.ground||q.y>foot+.15||q.x>=right||q.x+q.w<=left)continue;
   const a=roofLayer(S,V,q);
   c.save();c.beginPath();c.rect(X+left*r,Y+top*r,(right-left)*r,(foot+.15-top)*r);c.clip();
   // Keep the player and their current conversation partner legible behind
   // a roof. Unfocused residents disappear naturally behind opaque parts.
   c.globalAlpha=(hero?.44:pet?.66:focused?.62:1)*clamp((q.ground-foot)*3,0,1);
   c.drawImage(a.image,X+a.x*r,Y+a.y*r,a.w*r,a.h*r);c.restore()
  }
 }
}
function glimmer(c,x,y,r,col){
 const light=c.createRadialGradient(x,y,0,x,y,r);light.addColorStop(0,col);light.addColorStop(1,'transparent');
 c.fillStyle=light;c.fillRect(x-r,y-r,r*2,r*2)
}
function ray(c,x,y,w,col,h=.036){
 c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill()
}
function effects(c,S,V,open){
 const {size:r,x:X,y:Y,w,h,ms}=V,{m}=S.compiled,t=ms*.001;
 c.save();c.translate(X,Y);c.scale(r,r);c.beginPath();c.rect(0,0,m.w,m.h);c.clip();
 const x0=Math.max(0,Math.floor(-X/r)),x1=Math.min(m.w,Math.ceil((w-X)/r)),y0=Math.max(0,Math.floor(-Y/r)),y1=Math.min(m.h,Math.ceil((h-Y)/r));
 const dive=m.world?.movement==='dive';
 for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
  const i=y*m.w+x,v=m.tiles[i],k=(i*.75487766)%1;
  if((v===3||v===8||v===9)&&m.flow[i]&&k<.44){
   let a=(t*.45+i*.617)%1;
   c.globalAlpha=.42*Math.sin(Math.PI*a);
   ray(c,x+.32+a*.3,y+.18+k+.2*a,.12+k*.24,'#e0fffd',.023);
   ray(c,x+.23+a*.3,y+.28+k+.2*a,.05+k*.16,'#e0fffd',.017);c.globalAlpha=1
  }
  if(v===18){
   const f=(k+t*.33)%1;
   c.fillStyle='rgba(252,102,20,'+(.21+.13*Math.sin(i+t*3))+')';c.fillRect(x,y,1,1);
   ray(c,x+.3+.4*f,y+.5+.19*Math.sin(i+2*t),.27,'#ffbf55ad',.04);
   if(k<.22){c.globalAlpha=.4*(1-f);ray(c,x+.5+.2*Math.sin(t+i),y+.5-f*1.6,.1+f*.2,'#ffeddb',.1+f*.16);c.globalAlpha=1}
  }
  if(dive&&k<.047){
   c.strokeStyle='#d7fffb88';c.lineWidth=.023;c.beginPath();c.arc(x+.5+.18*Math.cos(t+i),y+1-(t*.48+i*.382)%2,.044+k*1.15,0,2*Math.PI);c.stroke()
  }
 }
 for(const wheel of S.hd?.wheels||[]){
  const {x,y,w,img}=wheel;
  if(!img||x<x0-w||x>x1+w||y<y0-w||y>y1+w)continue;
  c.save();c.translate(x,y);c.rotate(t*.45);c.drawImage(img,-w/2,-w/2,w,w);c.restore();
  for(let i=0;i<7;i++){let a=(t*1.4+i*.7)%1;ray(c,x+(.5-a)*w*.58,y+w*.48-.22*Math.sin(a*Math.PI),.045,'#d6f8ffa6')}
 }
 if(S.gate&&!open){
  const g=S.gate;const wide=2*[0,1,1][g.s]+1;
  const x=g.x+.5-wide/2;for(let j=0;j<wide*3;j++){c.fillStyle=j%2?'#6e4228':'#84502e';c.fillRect(x+j/3,g.y-1.05,.34,2)}
  c.fillStyle='#3a2820';c.fillRect(x,g.y-.68,wide,.13);c.fillRect(x,g.y+.46,wide,.13);
  for(let j=0;j<2;j++)ray(c,g.x+.5+(j?1:-1)*.26,g.y+.03,.085,'#edbc65',.107)
 }
 for(const o of S.sparks){
  if(o.x<x0-5||o.x>x1+4||o.y<y0-5||o.y>y1+9)continue;
  const x=o.x+.5,y=o.y+.85,a=t*.39+o.x*4.7;
  if(o.id===1||o.id===84||o.id===152||o.id===54){
   const heat=o.id!==54;
   if(heat)glimmer(c,x-1.1,y-.6,.98+.12*Math.sin(t*8),'#ff914eb4');
   for(let j=0;j<5;j++){
    const u=(a+j/5)%1;c.globalAlpha=.48*Math.sin(u*Math.PI);
    ray(c,x+(o.id===1?1.2:0)+.25*u*Math.sin(a+j+u),y-(o.id===1?4.2:.32)-u*1.9,.08+u*.26,'#ffffee',.1+u*.31)
   }c.globalAlpha=1
  }else{
   const lamp=o.id===12||o.id===25||o.id===94;
   glimmer(c,x,y-(lamp?1.25:.56),1.44+.22*Math.sin(a*4),lamp?'#ffd06b88':o.id===27?'#ad9aff77':'#8ffcf599')
  }
 }
 if(dive){c.fillStyle='#209aab22';c.fillRect(x0,y0,x1-x0,y1-y0)}
 if(lightWash[V.phase]){c.fillStyle=lightWash[V.phase];c.fillRect(x0,y0,x1-x0,y1-y0)}
 c.restore()
}
function marker(c,V,p,kind){
 const x=V.x+V.size*(p.x+.5),y=V.y+V.size*(p.y+.5);
 if(x<-24||y<-24||x>V.w+24||y>V.h+24)return;
 c.save();c.translate(x,y);c.beginPath();c.rotate(Math.PI/4);if(c.roundRect)c.roundRect(-6,-6,12,12,2.5);else c.rect(-6,-6,12,12);
 c.fillStyle=kind==='exit'?'#326c71':'#704227';c.fill();c.strokeStyle='#fff2ba';c.lineWidth=1.5;c.stroke();
 c.fillStyle='#fff4c8';c.fillRect(-2,-2,4,4);c.restore()
}
function trace(c,V,path,goal){
 if(!path.length)return;
 c.save();c.fillStyle='#fff5a2';c.strokeStyle='#865e27';c.lineWidth=1;
 for(const p of path){const x=V.x+(p.x+.5)*V.size,y=V.y+(p.y+.55)*V.size;c.beginPath();c.arc(x,y,Math.max(2,V.size*.089),0,2*Math.PI);c.fill();c.stroke()}
 c.restore();if(goal)marker(c,V,goal,'exit')
}
function newPlayer(pos,compiled,people){
 let pet=pos;
 for(const d of ['left','right','down','up']){
  const x=pos.x+dir[d][0],y=pos.y+dir[d][1];
  if(compiled.canStep(pos.x,pos.y,x,y)&&!people.occupied(x,y)){pet={x,y};break}
 }
 return {x:pos.x,y:pos.y,from:pos,dir:'down',step:0,cycle:0,motion:0,pet,petFrom:pet,petDir:'down'}
}
function npcPoint(n){
 return {kind:'npc',npc:n,id:n.id,get x(){return n.x},get y(){return n.y},
  label:n.id==='mishu'?'請教米穗':'交談 · '+clean(n.role)}
}
function pointList(m,people){
 const all=[];
 for(const p of m.world?.exits||[])all.push({...p,kind:'exit',label:'前往'+p.name});
 if(m.interior)all.push({...m.interior.exit,kind:'back',label:'走出房門'});
 const visitors=people.list||(people.guide?[people.guide]:[]);
 if(people.guide)all.push(npcPoint(people.guide));
 for(const p of m.portals)all.push({...p,kind:'door',label:'進入'+clean(p.name)});
 for(const p of m.world?.secrets||[])all.push({...p,kind:'secret',label:clean(p.name)});
 for(const n of visitors)if(n!==people.guide)all.push(npcPoint(n));
 return all
}
function nearPoint(S){
 const p=S.p,byTile=S.points.filter(q=>q.kind!=='npc'&&dist(q,p)<=1).sort((a,b)=>dist(a,p)-dist(b,p));
 const gate=S.gate&&Math.abs(S.gate.x-p.x)<=2&&Math.abs(S.gate.y-p.y)<=3;
 const n=S.people.near(p.x,p.y);
 const npc=n?npcPoint(n):null;
 return [byTile[0],npc,gate?{kind:'gate',label:S.open?'關閉城門':'開啟城門'}:null].filter(Boolean)
}
function heroFrames(look,frameForDir){
 const out={};
 for(const d of cardinal)out[d]=frameForDir?.(d);
 if(cardinal.every(d=>out[d]))return Promise.resolve(out);
 const outfit=['traveler','vest','cloak','strawhat'].includes(look.outfit)?look.outfit:'traveler';
 const uri=new URL('../assets/scenes/hero_'+(look.gender==='girl'?'f':'m')+'_'+outfit+'.webp',import.meta.url);
 return image(uri.href).then(img=>{
  for(const [i,d] of ['down','left','right','up'].entries()){
   if(out[d])continue;
   const cv=document.createElement('canvas');cv.width=cv.height=256;
   cv.getContext('2d').drawImage(img,0,256*i,256,256,0,0,256,256);out[d]=cv
  }return out
 })
}
function renderParty(c,S,V,frames,look,id,fallback,run){
 const p=S.p,moving=p.step>0,a=moving?1-p.step/p.duration:1;
 const [x,y]=[V.x+(p.from.x+(p.x-p.from.x)*a+.5)*V.size,V.y+(p.from.y+(p.y-p.from.y)*a+.93)*V.size];
 const bx=V.x+(p.petFrom.x+(p.pet.x-p.petFrom.x)*a)*V.size,by=V.y+(p.petFrom.y+(p.pet.y-p.petFrom.y)*a)*V.size;
 const follower=()=>{
  if(id==null)return;
  const ok=buddy(c,{followerId:id,followDir:p.petDir,timeMs:V.ms,v44PetAmp:p.motion,v44PetPhase:p.cycle,running:run},bx,by,V.size,shadow);
  if(!ok&&fallback)c.drawImage(fallback,bx,by,V.size,V.size)
  if(ok||fallback)V.occlude?.(c,(bx-V.x)/V.size,(by-V.y)/V.size,'pet')
 };
 if(by+V.size*.92<=y)follower();
 shadow(c,x,y,V.size*.31);
 if(S.meta.movement==='water'){
  ray(c,x,y,V.size*.67,'#594223',V.size*.32);ray(c,x,y-.09*V.size,V.size*.62,'#bc8b47',V.size*.27);
  ray(c,x,y-.1*V.size,V.size*.52,'#674626',V.size*.19)
 }
 hero(c,frames[p.dir],look,x,y,V.size,p.dir,p.motion>.01,(p.cycle*2)%1,Math.floor(p.cycle*2)%2,run,V.ms,{gain:p.motion});
 V.occlude?.(c,(x-V.x)/V.size-.5,(y-V.y)/V.size-.93,'hero');
 if(by+V.size*.92>y)follower()
}
function chrome(){
 const btn=(act,label,ic,cl='')=>'<button class="'+cl+'" data-f="'+act+'">'+(ic?icon(ic):'')+label+'</button>';
 return '<canvas class="explore45" aria-label="世界探索，點地面行走，點人物交談"></canvas>'+
 '<aside class="fh45"><header><div class="floc45">'+icon('compass',33)+'<span><b></b><small></small></span></div><div class="ftime45"></div></header>'+
 '<nav>'+btn('atlas','世界地圖','map')+btn('quit','回旅程','back')+'</nav>'+
 '<div class="steps45">'+['up','left','down','right'].map((d,i)=>'<button class="'+d+'" data-dir="'+d+'" aria-label="'+['向上','向左','向下','向右'][i]+'">'+icon('up',22)+'</button>').join('')+'</div>'+
 '<div class="pad45">'+btn('action','互動','','primary45')+btn('route','導覽','route')+btn('run','跑步','')+'</div>'+
 '<div class="ftell45" role="status"></div><div class="fcoord45"></div></aside>'+
 '<section class="fpanel45" hidden><div class="fbook45" role="dialog" aria-modal="true" aria-label="世界地圖"><header><div class="tabs45">'+btn('route','路線','route')+btn('atlas','地區','map')+btn('habitat','棲地','')+'</div><button data-f="dismiss" aria-label="關閉">'+icon('close')+'</button></header><div class="fpbody45"></div></div></section>'+
 '<div class="fload45" role="status"></div>'
}
const fmtTime=n=>two(n/60)+':'+two(n%60);
const pressed=(v)=>v?'true':'false';
function getGate(m){return m.objects.find(o=>o.id===168)}
function gateArea(g,p){return Math.abs(g.x-p.x)<=1&&p.y<=g.y&&p.y>=g.y-footprint(g)[1]+1}
function gaze(dx,dy){return dx===0?dy<0?'up':'down':dx<0?'left':'right'}

export async function openField({game,close,initialMap,frameForDir,onTownNpc}){
 if(document.getElementById('bt-field45'))return;
 const app=document.createElement('div');app.id='bt-field45';app.tabIndex=-1;app.innerHTML=chrome();document.body.append(app);app.focus({preventScroll:true});
 const el=s=>app.querySelector(s),button=a=>el('[data-f="'+a+'"]'),hud=el('.fh45'),panel=el('.fpanel45'),body=el('.fpbody45'),load=el('.fload45'),msg=el('.ftell45');
 const cv=el('canvas'),c=cv.getContext('2d'),ac=new AbortController();
 const listen=(o,name,fn,opt)=>o.addEventListener(name,fn,{...opt,signal:ac.signal});
 const previous=game&&memory.get(game),save=game?.save||{},look=save.playerAppearance||{};
 const pref=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const companion=save.party?.[save.follower||0]??save.party?.[0];
 const follower=companion?.isEgg?null:companion?.speciesId;
 const start=(Number(save.playMs)||0)/1000+540+(Number(save.npcShift?.localMinute)||0);
 const keys=new Set(),zoom=[.8,1,1.26];
 let S,index,frames,illustration,lastTick=0,frameId,request=0,loaded=false,ended=false,inTalk=false,tab='',zoomIndex=1;
 let run=false,sprint=false,elapsed=0,stepWait=0,hideTimer,held='',path=[],guide=null,manual=null,autoTalk=false,viewport=null,oldButton='',oldMinute='';
 let activeRegion,lastFocus;
 const gates=new Map();
 function forget(){keys.clear();held='';sprint=false;stepWait=0}
 function stop(){forget();path=[];guide=null;autoTalk=false}
 function tell(s,ms=2450){
  clearTimeout(hideTimer);msg.textContent=s;msg.hidden=!s;
  hideTimer=setTimeout(()=>{msg.hidden=true},ms)
 }
 function quit(service){
  if(ended)return;
  if(game&&S)memory.set(game,{id:S.meta.id,position:{x:S.p.x,y:S.p.y},back:S.back});
  ended=true;request++;stop();cancelAnimationFrame(frameId);clearTimeout(hideTimer);ac.abort();S?.people.dispose?.();app.remove();close?.();
  if(service)onTownNpc?.(service)
 }
 function hideBook(){
  tab='';panel.hidden=true;hud.inert=false;body.innerHTML='';
  if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});else app.focus({preventScroll:true})
 }
 function setBusy(flag,txt='',step=0,title='世界探索'){
  loaded=!flag;load.hidden=!flag;hud.inert=flag;
  if(!flag||!txt)return;
  if(!load.dataset.active){
   load.innerHTML='<section class="floading45"><h2></h2><p></p><progress aria-label="地圖載入進度" max="4"></progress><button data-f="quit">回旅程</button></section>';
   load.dataset.active='1'
  }
  load.querySelector('h2').textContent=title;
  load.querySelector('p').textContent=txt;
  load.querySelector('progress').value=step
 }
 function active(){return !ended&&loaded&&S&&!tab&&!inTalk}
 function configureGate(map){
  const g=getGate(map);if(!g)return compileMap(map);
  return compileMap({...map,objects:map.objects.map(o=>o===g?{...o,gateOpen:gates.get(map.world.id)??true}:o)})
 }
 async function enter(id,config={}){
  const meta=index.maps.find(v=>v.id===id);if(!meta||ended)return;
  const version=++request,title='前往'+meta.name;
  stop();hideBook();setBusy(true,'讀取地區資料',1,title);msg.hidden=true;
  let incoming;
  try{
   const map=await getMap(id);
   if(version!==request)return;
   setBusy(true,'確認道路、出入口與居民位置',2,title);
   const compiled=configureGate(map);
   const people=incoming=await residents({map,blocked:compiled.blocked,returnToTown:onTownNpc?id=>quit(id):undefined});
   if(version!==request){people.dispose?.();return}
   setBusy(true,map.interior?'繪製室內場景與陳設':'繪製地形、建築與植被',3,title);
   // The live editor terrain is the main view. The smaller, baked image is
   // needed only if this device cannot finish the higher resolution rendering.
   const ready=import('./terrain.mjs').then(mod=>mod.prepareTerrain(map,id)).then(canvas=>
    canvas?.width&&canvas?.height?canvas:null
   ).catch(()=>null);
   let timeout,hd,bg;
   try{
    hd=await Promise.race([ready,new Promise(resolve=>{timeout=setTimeout(()=>resolve(null),18000)})])
   }finally{clearTimeout(timeout)}
   if(version!==request){people.dispose?.();return}
   if(!hd){
    setBusy(true,'載入輕量地圖',3,title);
    bg=await media('maps/'+id+'.webp').then(image);
    if(version!==request){people.dispose?.();return}
   }
   setBusy(true,'準備出發',4,title);
   const near=(map.world?.exits||[]).find(q=>q.to===config.from);
   const at=config.position||near||(map.world??map.interior).spawn;
   const spawn=compiled.canWalk(at.x,at.y)&&!people.occupied(at.x,at.y)?at:(map.world??map.interior).spawn;
   S?.people.dispose?.();
   S={meta,map,bg,hd,p:newPlayer(spawn,compiled,people),compiled,people,back:config.back||null,points:pointList(map,people),
    gate:getGate(map),open:gates.get(id)??true,sparks:map.objects.filter(o=>[1,12,25,27,28,54,84,90,94,152].includes(o.id))};
   incoming=null;
   if(!hd)ready.then(canvas=>{
    if(version!==request||!canvas)return;
    S.hd=canvas;S.bg=null;
    if(tab==='route')drawGuide()
   });
   if(near)S.p.dir=({S:'up',W:'right',N:'down',E:'left'})[near.side]||'down';
   oldButton='';oldMinute='';activeRegion=meta.region;
   el('.floc45 b').textContent=meta.name;
   el('.floc45 small').textContent=map.world?[meta.country,meta.region].join(' · '):(S.back?.name||'室內')+' · '+id;
   viewport=null;draw(elapsed);setBusy(false);app.focus({preventScroll:true});
   tell(config.hint||(map.interior?'走到門口可回到原處':meta.movement==='water'?'水道探索 · 乘舟前行':meta.movement==='dive'?'海底探索 · 避開斷崖':'點地面行走，點居民交談。按導覽可尋路。'),3600);
  }catch(err){
   incoming?.dispose?.();
   if(version!==request)return;
   console.warn('Map unavailable',id,err);
   if(S){setBusy(false);tell('暫時無法載入'+meta.name+'，請稍後再試。')}
   else failure(id)
  }
 }
 function failure(id){
  setBusy(true,'');delete load.dataset.active;
  load.innerHTML='<section class="floading45"><h2>地圖暫時無法開啟</h2><div><button data-f="retry">重新載入</button> <button data-f="quit">回旅程</button></div></section>';load.dataset.retry=id
 }
 function gateChange(){
  const g=S.gate;
  if(S.open&&[S.p,S.p.pet].some(p=>gateArea(g,p))){tell('先讓旅人和萌伴離開門洞再關門。');return}
  S.open=!S.open;gates.set(S.meta.id,S.open);S.compiled=configureGate(S.map);
  stop();tell(S.open?'城門已開啟':'城門已關閉')
 }
 function doAction(p){
  if(!active()||!p)return;
  stop();const where={id:S.meta.id,name:S.meta.name};
  if(p.kind==='exit')return enter(p.to,{from:where.id});
  if(p.kind==='door')return enter(p.target,{back:{...where,position:{x:p.x,y:p.y}}});
  if(p.kind==='back')return enter(S.back?.id||'W01',{position:S.back?.position});
  if(p.kind==='gate')return gateChange();
  if(p.kind==='secret')return book('habitat');
  if(p.kind==='npc'){
   inTalk=true;hud.hidden=true;
   const restored=()=>{inTalk=false;hud.hidden=false;app.focus({preventScroll:true})};
   S.people.talk(p.npc??S.people.at(p.x,p.y)??S.people.near(S.p.x,S.p.y),restored)
  }
 }
 function action(){
  const list=nearPoint(S);
  if(!list.length)return book('route');
  if(list.length===1)return doAction(list[0]);
  manual=list;book('choices')
 }
 function navigate(p,auto=true,retry=0){
  stop();
  const radius=p.kind==='npc'?1:p.kind==='gate'?2:0;
  if(p.kind==='npc'){
   if(dist(p,S.p)<=1||S.people.near(S.p.x,S.p.y)===p.npc)return doAction(p);
   // The selected villager may have moved while we were approaching.
   p.retry=retry
  }
  let route=routeTo(S.compiled,S.p,p,radius,S.people.occupied);
  if(!route&&p.kind==='npc')route=routeTo(S.compiled,S.p,p,2,S.people.occupied);
  if(!route){
   if(p.kind==='tile'){
    const alt=routeTo(S.compiled,S.p,p,1,S.people.occupied);
    if(alt){path=alt;guide=alt.at(-1);return}
   }
   tell('這條路暫時走不通，請換個位置。');return
  }
  path=route;guide=p;autoTalk=auto;
  if(!path.length)arrive()
 }
 function arrive(){
  const p=guide,interact=autoTalk;guide=null;autoTalk=false;
  if(!interact||!p||p.kind==='tile')return;
  if(p.kind==='npc'){
   if(dist(p,S.p)<=1||S.people.near(S.p.x,S.p.y)===p.npc)return doAction(p);
   if(dist(p,S.p)>2&&p.retry<3)return navigate(p,true,p.retry+1);
   tell('已抵達，請靠近居民交談。');return
  }
  doAction(p)
 }
 function mousePoint(x,y){
  if(x<0||y<0||x>=S.map.w||y>=S.map.h)return;
  const npc=S.people.at(x,y)||S.people.at(x,y+1);
  if(npc)return navigate(npcPoint(npc));
  const gate=S.gate;
  if(gate&&Math.abs(gate.x-x)<=1&&y<=gate.y&&y>=gate.y-4)return navigate({...gate,kind:'gate'});
  const selected=S.points.find(p=>(p.x===x&&p.y===y)||(p.ax===x&&p.ay===y));
  navigate(selected||{x,y,kind:'tile'},!!selected)
 }
 function walk(d){
  const p=S.p,n={x:p.x+dir[d][0],y:p.y+dir[d][1]};p.dir=d;
  if(!S.compiled.canStep(p.x,p.y,n.x,n.y)||S.people.occupied(n.x,n.y))return false;
  p.from={x:p.x,y:p.y};p.petFrom=p.pet;p.pet=p.from;p.petDir=gaze(p.from.x-p.petFrom.x,p.from.y-p.petFrom.y);
  p.x=n.x;p.y=n.y;p.step=p.duration=(run||sprint)?115:195;
  return true
 }
 function advance(dt){
  const p=S.p;
  // Interpolate the same walking/running cycle as the story character.
  // Animation affects only the pose, never the target cell or step timer.
  const movingMs=Math.min(p.step,dt);
  if(movingMs>0)p.cycle=(p.cycle+Math.min(.5*movingMs/p.duration,movingMs/(p.duration===115?525:590)))%1;
  p.motion+=(Number(p.step>0)-p.motion)*(1-Math.exp(-dt/(p.step?29:43)));
  p.step=Math.max(0,p.step-dt);stepWait=Math.max(0,stepWait-dt);
  if(p.step||stepWait)return;
  const d=held||Array.from(keys).at(-1);
  if(d){if(!walk(d))stepWait=100;return}
  if(!path.length){if(guide)arrive();return}
  const hop=path.shift();
  if(!walk(gaze(hop.x-p.x,hop.y-p.y))){stepWait=140;if(guide)navigate(guide,autoTalk)}
 }
 function setRun(){run=!run;button('run').textContent=run?'步行':'跑步';button('run').setAttribute('aria-pressed',pressed(run))}
 function drawHud(V){
  const q=nearPoint(S),text=q.length>1?'選擇互動':q.length?q[0].label:'附近地點';
  if(text!==oldButton){button('action').textContent=oldButton=text}
  const time=fmtTime(V.minute);
  if(oldMinute!==time){
   el('.ftime45').textContent=({dawn:'晨',day:'晝',dusk:'暮',night:'夜'})[V.phase]+' · '+time;oldMinute=time
  }
  const status=path.length?(guide?.label||'前往目標')+' · '+path.length+' 步':S.meta.id+'　'+two(S.p.x)+', '+two(S.p.y);
  if(el('.fcoord45').textContent!==status)el('.fcoord45').textContent=status
 }
 function draw(ms){
  const p=S.p,rct=cv.getBoundingClientRect(),w=rct.width,h=rct.height;if(!w||!h)return;
  const dpr=clamp(devicePixelRatio||1,1,2);
  const dw=Math.round(w*dpr),dh=Math.round(h*dpr);
  if(cv.width!==dw||cv.height!==dh){cv.width=dw;cv.height=dh}
  const r=clamp(Math.min(w/18,h/12,Math.max(w,h)/35),20,42)*zoom[zoomIndex],a=p.step?1-p.step/p.duration:1;
  const px=p.from.x+(p.x-p.from.x)*a,py=p.from.y+(p.y-p.from.y)*a;
  const {map}=S,W=map.w*r,H=map.h*r,settle=(n,size,max,pad)=>size+2*pad<max?(max-size)/2:clamp(n,max-size-pad,pad);
  const X=settle(w/2-r*(px+.5),W,w,52),Y=settle(h*.46-r*(py+.5),H,h,Math.min(117,h*.3));
  const minute=(start+elapsed*.001)%1440;
  const V=viewport={x:X,y:Y,size:r,w,h,minute,ms:pref?0:elapsed,player:p,phase:phase(minute),background:S.hd||S.bg};
  c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  // Crop to the camera before sampling the HD terrain. Rendering a blurred
  // copy of the entire world per frame can starve input on small devices.
  const sx=Math.max(0,-X),sy=Math.max(0,-Y),sw=Math.min(W-sx,w-X-sx),sh=Math.min(H-sy,h-Y-sy);
  const rx=V.background.width/W,ry=V.background.height/H;
  c.drawImage(V.background,sx*rx,sy*ry,sw*rx,sh*ry,X+sx,Y+sy,sw,sh);
  if(!S.hd)S.people.clearBaked?.(c,V);
  effects(c,S,V,S.open);
  for(const q of S.points)if(q.kind==='exit'||q.kind==='back'||(q.kind==='door'&&dist(q,p)<9))marker(c,V,q,q.kind);
  trace(c,V,path,guide);
  depthPass(S,V);
  S.people.draw(c,V);
  renderParty(c,S,V,frames,look,follower,illustration,run||sprint);
  drawHud(V)
 }
 function tick(ms){
  if(ended)return;
  const dt=Math.min(85,Math.max(0,ms-lastTick));lastTick=ms;
  if(inTalk&&S&&!document.hidden){elapsed+=dt;S.p.step=0;S.p.motion=0;draw(ms)}
  else if(active()&&!document.hidden){
   elapsed+=dt;advance(dt);if(active())draw(ms)
  }
  frameId=requestAnimationFrame(tick)
 }
 function row(code,title,subtitle,tail=''){
  return '<button data-f="'+esc(code)+'" class="frow45"><span><b>'+esc(title)+'</b>'+(subtitle?'<small>'+esc(subtitle)+'</small>':'')+'</span>'+tail+icon('go',17)+'</button>'
 }
 function drawGuide(){
  const frame=el('.fmap45');if(!frame)return;
  const background=S.hd||S.bg,chart=document.createElement('canvas');
  const size=Math.min(960/S.map.w,760/S.map.h,background.width/S.map.w);
  chart.width=Math.round(size*S.map.w);chart.height=Math.round(size*S.map.h);
  if(chart.style)chart.style.cssText='display:block;width:100%;height:auto;cursor:crosshair;position:static';
  chart.setAttribute?.('role','img');chart.setAttribute?.('aria-label',S.meta.name+'導覽地圖');
  const ctx=chart.getContext('2d'),w=chart.width,h=chart.height;
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  ctx.drawImage(background,0,0,w,h);
  if(!S.hd)S.people.clearBaked?.(ctx,{x:0,y:0,w,h,size,background});
  // Mills, gates and glow sit above the static tile layer in the game.
  // Freeze them at the current instant rather than hiding them on the guide.
  effects(ctx,S,{x:0,y:0,w,h,size,ms:pref?0:elapsed,phase:'day'},S.open);
  frame.querySelector(':scope > canvas')?.remove();frame.append(chart)
 }
 function refreshFaces(refreshFollower=true){
  if(follower&&refreshFollower){
   const id=String(follower).padStart(3,'0');
   faceSource(id).then(image).catch(()=>portrait(id).then(image)).then(img=>{if(!ended)illustration=img}).catch(()=>{})
  }
  if(tab==='habitat')for(const img of body.querySelectorAll('img[data-species]')){
   faceSource(img.dataset.species).then(src=>{if(img.isConnected){img.hidden=false;img.src=src}}).catch(()=>img.hidden=true)
  }
 }
 function book(kind){
  stop();
  if(!tab)lastFocus=document.activeElement;
  tab=kind;panel.hidden=false;hud.inert=true;
  for(const k of ['route','atlas','habitat'])button(k).setAttribute('aria-pressed',pressed(kind===k));
  if(kind==='atlas'){
   const regions=Array.from(new Set(index.maps.map(m=>m.region)));
   body.innerHTML='<h2>選擇目的地</h2><p>自由探訪各地，不會變更主線旅程的位置與進度。</p>'+
    '<div class="fregion45">'+regions.map((r,i)=>'<button data-f="region:'+i+'" aria-pressed="'+pressed(r===activeRegion)+'">'+esc(r)+'</button>').join('')+'</div>'+
    '<div class="frows45">'+index.maps.filter(m=>m.region===activeRegion).map(m=>row('map:'+m.id,m.name,m.id+' · '+clean(m.type),m===S.meta?'<i>所在位置</i>':'')).join('')+'</div>';
  }else if(kind==='route'){
   const labels={door:'建築',exit:'跨區通道',back:'返回',secret:'棲地',npc:'居民'};
   body.innerHTML='<h2>'+esc(S.meta.name)+' · 散步導覽</h2><p>點選地點自動步行，途中按方向鍵可接手。也能直接點擊下方地圖。</p>'+
    '<div class="ftour45"><div><div class="fmap45"><i style="left:'+((S.p.x+.5)/S.map.w*100)+'%;top:'+((S.p.y+.5)/S.map.h*100)+'%"></i></div>'+
    '<div class="fzoom45"><button data-f="scale:-1" aria-label="縮小視野" '+(zoomIndex===0?'disabled':'')+'>−</button><span>畫面 '+Math.round(zoom[zoomIndex]*100)+'%</span><button data-f="scale:1" aria-label="放大視野" '+(zoomIndex===2?'disabled':'')+'>＋</button></div></div>'+
    '<div class="fstops45">'+S.points.map((p,i)=>row('walk:'+i,p.label,labels[p.kind]+'　'+two(p.x)+' , '+two(p.y))).join('')+'</div></div>';
   drawGuide();
  }else if(kind==='choices'){
   body.innerHTML='<h2>選擇互動</h2>'+manual.map((p,i)=>row('choose:'+i,p.label)).join('');
  }else if(kind==='habitat'){
   const list=S.map.world?.habitats||[];
   body.innerHTML='<h2>'+esc(S.meta.name)+' · 萌伴棲地</h2><p>'+(list.length?'點選萌伴開啟動態圖鑑。棲地記錄包含初始與進化型，不代表全部皆可野外收服。':'這間房內沒有野生萌伴。可從地區頁前往野外探索。')+'</p><div class="fhab45">'+
    list.map(m=>'<a href="./pokedex250/?id='+encodeURIComponent(m.id)+'" target="_blank" rel="noopener noreferrer"><img alt="" data-species="'+esc(m.id)+'"><small>'+esc(m.id)+' · '+esc(m.attrs.join(' / '))+'</small><b>'+esc(m.name)+'</b></a>').join('')+'</div>';
   refreshFaces(false)
  }
  body.scrollTop=0;
  (kind==='choices'?body.querySelector('button'):button('dismiss'))?.focus({preventScroll:true})
 }
 function key(e){
  if(ended||inTalk)return;
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const d=keyDir[e.code],shift=e.code==='ShiftLeft'||e.code==='ShiftRight';
  e.stopPropagation();
  if(e.type==='keyup'){if(d)keys.delete(d);if(shift)sprint=false;return}
  if(e.code==='Escape'){e.preventDefault();if(!e.repeat)tab?hideBook():path.length?stop():quit();return}
  if(tab||!active())return;
  if(e.target instanceof HTMLButtonElement&&e.code==='Enter')return;
  if(d||shift||['Space','Enter','KeyE','KeyM','KeyG','KeyR'].includes(e.code))e.preventDefault();
  if(e.repeat)return;
  if(shift){sprint=true;return}
  if(d){
   keys.add(d);guide=null;path=[];autoTalk=false;
   if(!S.p.step)walk(d);return
  }
  if(e.code==='KeyM')book('atlas');
  if(e.code==='KeyG')book('route');
  if(e.code==='KeyR')setRun();
  if(['Space','Enter','KeyE'].includes(e.code))action()
 }
 function clicked(e){
  if(inTalk||ended)return;
  const cmd=e.target.closest('[data-f]')?.dataset.f;
  if(!cmd)return;
  const [key,arg]=cmd.split(':');
  if(key==='quit')return quit();
  if(key==='retry')return startField(load.dataset.retry);
  if(!S||!loaded)return;
  if(key==='dismiss')return hideBook();
  if(['route','atlas','habitat'].includes(key))return book(key);
  if(key==='region'){
   activeRegion=Array.from(new Set(index.maps.map(m=>m.region)))[Number(arg)];
   return book('atlas')
  }
  if(key==='scale'){zoomIndex=clamp(zoomIndex+Number(arg),0,zoom.length-1);return book('route')}
  if(key==='walk'){hideBook();return navigate(S.points[Number(arg)])}
  if(key==='choose'){hideBook();return doAction(manual[Number(arg)])}
  if(key==='map'){hideBook();if(arg!==S.meta.id)return enter(arg);return}
  if(key==='action')action();
  if(key==='run')setRun()
 }
 listen(app,'click',e=>{
  if(e.target===panel)return hideBook();
  if(tab==='route'&&e.target.closest('.fmap45')){
   const r=el('.fmap45').getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*S.map.w),y=Math.floor((e.clientY-r.top)/r.height*S.map.h);
   hideBook();return mousePoint(x,y)
  }
  clicked(e)
 });
 listen(app,'pointerdown',e=>{
  const btn=e.target.closest('[data-dir]');if(!btn||!active())return;
  e.preventDefault();stop();held=btn.dataset.dir;btn.setPointerCapture?.(e.pointerId);if(!S.p.step)walk(held)
 });
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])listen(app,ev,()=>{held=''});
 listen(app,'click',e=>{const d=e.target.closest('[data-dir]')?.dataset.dir;if(e.detail===0&&d&&active()&&!S.p.step){stop();walk(d)}});
 listen(cv,'click',e=>{
  if(!active()||!viewport)return;
  const box=cv.getBoundingClientRect(),x=Math.floor((e.clientX-box.left-viewport.x)/viewport.size),y=Math.floor((e.clientY-box.top-viewport.y)/viewport.size);
  mousePoint(x,y)
 });
 listen(window,'keydown',key,{capture:true});listen(window,'keyup',key,{capture:true});
 listen(window,'blur',stop);listen(document,'visibilitychange',stop);
 listen(window,'bantu:art-changed',refreshFaces);
 async function startField(id){
  setBusy(true,'展開旅人地圖…');
  try{
   [index,frames]=await Promise.all([getIndex(),heroFrames(look,frameForDir)]);
   if(ended)return;
   refreshFaces();
   const chosen=index.maps.some(m=>m.id===id)?id:'W01';
   await enter(chosen,!initialMap&&chosen===previous?.id?previous:{});
   if(!ended&&!frameId)frameId=requestAnimationFrame(tick)
  }catch(e){console.warn('Field startup',e);if(!ended)failure(id)}
 }
 const nativeId=({'bay-town':'W01','field-route':'W33','cave-ore':'W34'})[save.map]||'W01';
 await startField(initialMap||previous?.id||nativeId)
}
