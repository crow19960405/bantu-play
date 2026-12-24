import {drawCel51} from '../v51/cels.mjs';
import {isF3} from '../v52/f3-choice.mjs';
import {warmF3,warmRideF3} from '../v52/f3-render.mjs';
import {is006,warm006,createFollow006,drawMount006,MOUNT_SIZE006} from '../v52/follow006.mjs';
import {FOOT,stature} from '../v49/measure.mjs';
import {loadAvatar} from '../v50/outfit.mjs';
import {prepareWildlife,wildlife,layerName,levelAt,climb,atmosphere,skiff} from '../v49/relief.mjs';
import {createWild} from '../v52/wild.mjs';
import {station,meet} from '../v52/trainers.mjs';
import {loadVisitor52} from './residents.mjs';
import {mapFor,singlePlay} from '../v47/solo.mjs';
import * as ink from '../v47/ink.mjs';
import {checkpoint} from '../v46/checkpoint.mjs';
// Editor world, with a separate, disposable location. Story progress is never
// mutated here. Only an explicit return to a service re-enters the story UI.
import {getIndex,getMap,media,portrait} from './data.mjs';
import {faceSource} from './creatures.mjs';
import {compileMap,footprint} from './runtime.mjs';
import {hero,buddy} from '../v44/world.mjs';
import {residents,businessHours} from './residents.mjs';
export {effects as effects524,depthPass as depth524};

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

// Use the same delta for camera, feet, NPCs and follower. Keep real time
// at steady display rates. Spread a short stall across subsequent frames
// instead of spending up to a third of a running tile in one drawing.
export function fieldClock(){
 let last=null,normal=1000/60,debt=0;
 return function sample(now){
  if(now==null){last=null;normal=1000/60;debt=0;return 0}
  const gap=last==null?0:Math.max(0,now-last);last=now;
  if(!gap)return 0;
  if(gap>=500){debt=0;return normal}
  const spend=Math.min(gap+Math.min(debt,normal*.18),normal*1.2,100);
  // Adapt to sustained or alternating slow frames, even on a 30 Hz
  // display. One outlier must not set the pace of the next frame.
  normal=clamp(normal*.78+Math.min(gap,2*normal)*.22,1000/240,100);
  debt=clamp(debt+gap-spend,0,85);
  return spend
 }
}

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
  if(Math.abs(x-goal.x)+Math.abs(y-goal.y)<=radius&&
    (goal.kind!=='npc'||canConverse(compiled,{x,y},goal))){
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
// Residents can be spoken to with one clear tile between you. A cliff
// or a closed gate must not create a conversation shortcut.
export function canConverse(compiled,p,q){
 const m=compiled.m;
 if(levelAt(m,p)!==levelAt(m,q)||dist(p,q)>2)return false;
 if(dist(p,q)<=1)return true;
 return Object.values(dir).some(([dx,dy])=>{
  const x=p.x+dx,y=p.y+dy;
  return dist({x,y},q)===1&&compiled.canStep(p.x,p.y,x,y)&&levelAt(m,{x,y})===levelAt(m,q)
 })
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
  const left=cx-(pet?1.1:hero?1.06:.88),right=2*cx-left,top=foot-(pet?2.1:hero?2.62:2.02);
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
const tau46=2*Math.PI;
function stream(c,x,y,k,t,vertical){
 ink.eddy(c,x,y,k,t,vertical);
 const u=(t*.48+k*5.1)%1,v=k*.56+.22;
 const px=x+(vertical?v:.23+.58*u),py=y+(vertical?.16+.68*u:v);
 c.globalAlpha=(.26+.37*k)*Math.sin(Math.PI*u);
 c.lineWidth=.027;c.strokeStyle='#d8fffe';
 c.beginPath();c.moveTo(px-.182,py);c.quadraticCurveTo(px-.02,py+.052*Math.sin(t*4.2+k*16),px+.19,py-.018);c.stroke();
 ray(c,px-.1,py+.107,.095,'#bcfbff',.013);
 c.globalAlpha=1
}
function lava46(c,flow,i,x,y,k,t){
 const dx=flow?.dx[i]||0,dy=flow?.dy[i]??1;
 ink.magma(c,x,y,k,t,dx,dy);
 const u=(k+t*.47)%1,a=Math.sin(u*Math.PI);
 const px=x+.5+dx*(u-.5)*1.25,py=y+.5+dy*(u-.5)*1.25;
 const j=(k-.5)*.28+.076*Math.cos(t*3+i);
 c.globalAlpha=.36*a;
 ray(c,px-dy*j,py+dx*j,.34,'#fe5b16',.2);
 c.globalAlpha=.75*a;c.lineWidth=.058;c.strokeStyle='#ffb948';c.beginPath();
 c.moveTo(px-.26*dx,py-.26*dy);
 c.quadraticCurveTo(px-dy*j,py+dx*j,px+.19*dx-dy*j,py+.19*dy+dx*j);c.stroke();
 c.globalAlpha=1;
 if(k<.095){
  const f=(k*12+t*.39)%1;
  glimmer(c,x+.5,y+.5,.61+.15*Math.cos(t*3+i),'#ff812582');
  c.globalAlpha=.32*Math.sin(f*Math.PI);
  ink.plume(c,x+.5,y+.16,t,k*18,true);
  c.globalAlpha=1
 }
}
function breeze(c,S,V,x0,x1,y0,y1,t){
 const plants=S.hd?.growth;if(!plants)return;
 const p=V.player,walk=p?.motion??0,px=V.worldX??p?.x,py=V.worldY??p?.y;
 for(let y=Math.max(0,y0-1);y<Math.min(plants.length,y1+3);y++){
  const wind=Math.sin(t*1.67+y*.36);
  for(const a of plants[y]){
   if(a.x<x0-a.w||a.x>x1+a.w)continue;
   const contact=walk?Math.max(0,1-Math.hypot(px+.5-a.x,py+.94-a.y)*.84):0;
   const swing=a.sway*(.52*Math.sin(t*2.21-a.x*.66+a.seed*3)+.34*wind+.21*Math.sin(t*4.08+a.seed*9))+
    (contact?contact*walk*clamp((a.x-px-.5)*1.32,-.33,.33):0);
   c.save();c.translate(a.x,a.y);c.rotate(swing);c.scale(a.flip,1-contact*walk*.1);
   c.drawImage(a.img,-a.w*.5,-a.h,a.w,a.h);c.restore()
   if([8,19,20,21,36,57,89,136,138,139,140,146].includes(a.kind))ink.foliage(c,a.x,a.y,a.w,a.h,swing,a.seed,a.kind,t)
  }
 }
}
// Two solid oak leaves rotate around fixed hinges. The collision layer
// retains its original open/closed rules. Do not cross a half-open gate.
function gate46(c,g,amount){
 const span=(2*[0,1,1][g.s??1]+1)*.5,cx=g.x+.5,base=g.y+.955;
 const angle=amount*Math.PI*.5,reach=span*Math.cos(angle),recede=Math.sin(angle)*.64;
 if(reach<.008)return;
 c.save();
 c.beginPath();c.moveTo(cx-span,base);c.lineTo(cx-span,base-1.57);
 c.bezierCurveTo(cx-span,base-2.46,cx+span,base-2.46,cx+span,base-1.57);
 c.lineTo(cx+span,base);c.closePath();c.clip();
 for(const s of [-1,1]){
  c.save();c.translate(cx+s*span,base);c.transform(-s*reach,-recede,0,1,0,0);
  const wood=c.createLinearGradient(0,0,1,0);
  wood.addColorStop(0,'#543321');wood.addColorStop(.42,'#905b37');wood.addColorStop(1,'#573521');
  c.fillStyle=wood;c.fillRect(0,-2.54,1,2.54);
  for(let j=0;j<6;j++){
   c.fillStyle='#dea36880';c.fillRect(j/6,-2.5,.014,2.5);
   c.fillStyle='#38231b';c.fillRect(j/6+.153,-2.5,.013,2.5)
  }
  for(const row of [-1.52,-.39]){
   c.fillStyle='#392921';c.fillRect(0,row,1,.105);
   for(const x of [.16,.51,.84])ray(c,x,row+.047,.022,'#d4a557',.028)
  }
  ray(c,.84,-.92,.072,'#42281a',.116);ray(c,.84,-.95,.046,'#e2b363',.066);
  c.restore()
 }
 c.restore()
}
function smoke46(c,x,y,t,seed,warm){
 ink.plume(c,x,y,t,seed,warm);
 const drift=t*.21+seed;
 for(let j=0;j<6;j++){
  const f=(drift+j/6)%1;
  const px=x+f*(.34+Math.sin(drift*7+f*3.5)*.26),py=y-.08-f*2.36;
  c.globalAlpha=.35*Math.sin(Math.PI*f)**.67;
  glimmer(c,px,py,.18+f*.61,warm?'#f0e2cfbd':'#effbffcc')
 }
 c.globalAlpha=1
}
function effects(c,S,V,open){
 const {size:r,x:X,y:Y,w,h,ms}=V,{m}=S.compiled,t=ms*.001;
 c.save();c.translate(X,Y);c.scale(r,r);c.beginPath();c.rect(0,0,m.w,m.h);c.clip();
 const x0=Math.max(0,Math.floor(-X/r)),x1=Math.min(m.w,Math.ceil((w-X)/r)),y0=Math.max(0,Math.floor(-Y/r)),y1=Math.min(m.h,Math.ceil((h-Y)/r));
 const dive=m.world?.movement==='dive';
 for(const prop of S.hd?.handProps||[]){
  if(prop.x+prop.w<x0||prop.x>x1||prop.y+prop.h<y0||prop.y>y1)continue;
  const paint=()=>{
   if(!drawCel51(c,'object',prop.id,'loop',0,(prop.seed+t/3)%1,prop.x+prop.w/2,prop.y+prop.h,prop.h,prop.w))
    c.drawImage(prop.im,prop.x,prop.y,prop.w,prop.h)
  };
  if(V.actors&&prop.id!==116){
   const draw=()=>{c.save();c.translate(X,Y);c.scale(r,r);paint();c.restore()};
   V.actors.push({foot:Y+prop.ground*r,draw})
  }else paint()
 }
 for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
  const i=y*m.w+x,v=m.tiles[i],k=(i*.75487766)%1;
  if((v===3||v===8||v===9)&&m.flow[i]&&k<.4){
   const vertical=m.tiles[i+m.w]===v&&m.tiles[i-m.w]===v&&(m.tiles[i+1]!==v||m.tiles[i-1]!==v||k<.08);
   stream(c,x,y,k,t,vertical)
  }
  if(v===18)lava46(c,S.hd?.lavaFlow,i,x,y,k,t);
  if(dive&&k<.047){
   ink.underwater(c,x,y,k,t);
   c.strokeStyle='#d7fffb88';c.lineWidth=.023;c.beginPath();c.arc(x+.5+.18*Math.cos(t+i),y+1-(t*.48+i*.382)%2,.044+k*1.15,0,2*Math.PI);c.stroke()
  }
 }
 for(const wheel of S.hd?.wheels||[]){
  const {x,y,w,img}=wheel;
  if(!img||x<x0-w||x>x1+w||y<y0-w||y>y1+w)continue;
  if(drawCel51(c,'object',81,'loop',0,t*.45/tau46%1,x,y+w*.5,w,w))continue;
  c.save();c.translate(x,y);c.rotate(t*.45);c.drawImage(img,-w/2,-w/2,w,w);c.restore();
  ink.mill(c,x,y,w,t,.45)
 }
 if(S.gate)gate46(c,S.gate,S.gateAmount??Number(open));
 breeze(c,S,V,x0,x1,y0,y1,t);
 for(const o of S.hd?.paintedProps||[]){
  if(o.x+o.w<x0||o.x>x1||o.y+o.h<y0||o.y>y1+2)continue;
  ink.place(c,o.id,o.x+o.w*.5,o.y+o.h,o.w,o.h,t,o.seed)
 }
 for(const o of S.sparks){
  if(o.fx===false)continue;
  if(o.x<x0-5||o.x>x1+4||o.y<y0-5||o.y>y1+9)continue;
  const x=o.x+.5,y=o.y+.85,a=t*.39+o.x*4.7;
  if([1,84,152,54,172,114].includes(o.id)){
   const heat=o.id!==54;
   if(heat)glimmer(c,x+(o.id===1?-1.1:0),y-.6,.96+.13*Math.sin(t*8)+.17*Math.sin(a*5),'#ff914eb4');
   const bounds=S.hd?.bounds?.get(o),size=bounds&&o.id===1?bounds.w/5:[.68,1,1.42][o.s??1];
   smoke46(c,x+(o.id===1?1.2*size:0),y-(o.id===1?4.2*size:o.id===152?2.7*size:.54),t,o.x,heat)
  }else if(o.id===53){
   const heatX=x-.12,heatY=y-.32;
   glimmer(c,heatX,heatY,.9+.19*Math.sin(t*3.7+o.x),'#ff8e4380');
   ink.plume(c,heatX,heatY,t,o.y+.53,true);
  }else if(o.id===176){
   if(S.hd?.paintedProps?.length)continue;
   for(let j=0;j<18;j++){
    const q=(t*.9+j*.375)%1;
    const dx=(j%2?1:-1)*(.6+(j%5)*.085);
    ray(c,x+dx*q,y-1.08+.82*q-Math.sin(q*Math.PI)*.43,.047,'#ddffffb0',.068)
   }
  }else if(o.id===162){
   if(S.hd?.paintedProps?.length)continue;
   for(let j=0;j<4;j++){
    const q=(t*.36+j/4)%1;c.globalAlpha=.54*Math.sin(Math.PI*q);
    ray(c,x+.16*Math.cos(t+j),y+.07+q*.55,.76+q*.22,'#e7fff5',.034)
   }
   c.globalAlpha=1
  }else{
   const lamp=o.id===12||o.id===25||o.id===94;
   glimmer(c,x,y-(lamp?1.25:.56),1.34+.27*Math.sin(a*4)+.14*Math.cos(t*3.6+o.y),lamp?'#ffd06b88':o.id===27?'#ad9aff77':'#8ffcf599')
  }
 }
 atmosphere(c,m,V);
 if(!drawCel51(c,'map',m.world?.id??m.interior?.id,'loop',0,t/4%1,m.w/2,m.h,m.h,m.w))
  wildlife(c,m,V,t,x0,x1,y0,y1);
 if(m.interior&&businessHours(m.interior.id,V.minute).closed){
  c.fillStyle='#1a274342';c.fillRect(x0,y0,x1-x0,y1-y0);
  glimmer(c,m.interior.exit.x+.5,m.interior.exit.y,2.9,'#ffca7877')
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
 return {x:pos.x,y:pos.y,from:pos,dir:'down',step:0,cycle:0,strides:0,motion:0,pet,petFrom:pet,petDir:'down'}
}
function npcPoint(n){
 return {kind:'npc',npc:n,id:n.id,get x(){return n.x},get y(){return n.y},
  label:n.trainer52?n.role:n.id==='mishu'?'請教米穗':'交談 · '+clean(n.role)}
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
 const p=S.p,byTile=S.points.filter(q=>q.kind!=='npc'&&dist(q,p)<=1&&levelAt(S.map,p)===levelAt(S.map,q)).sort((a,b)=>dist(a,p)-dist(b,p));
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
const gestures={greet:['招呼',2000],happy:['開心',1850],sleep:['小睡',5200],attack:['出招',1700],hurt:['受擊',1600]};
function renderParty(c,S,V,frames,look,id,fallback,run,f3Local=false,riding=false){
 const p=S.p,moving=p.step>0,a=moving?1-p.step/p.duration:1;
 // Both the displayed gait and the movement clock follow the locked tile.
 if(p.running!=null&&(moving||p.motion>.005))run=p.running;
 const boating=S.meta.movement==='water',diving=S.meta.movement==='dive';
 const useF3=f3Local&&isF3(look);
 const ride=(useF3||is006(id))&&riding&&id!=null&&!boating&&!diving;
 const crossing=S.map&&levelAt(S.map,p.from)!==levelAt(S.map,p)&&!boating;
 const sec=V.ms*.001;
 const drift=diving?.26+.074*Math.sin(sec*2):boating?.028*Math.sin(sec*2.36):0;
 const lift=drift+(crossing?Math.sin(a*Math.PI)*(diving?.18:.092):0);
 const [x,y]=[V.x+(p.from.x+(p.x-p.from.x)*a+.5)*V.size,V.y+(p.from.y+(p.y-p.from.y)*a+FOOT-lift)*V.size];
 const trail=!ride&&!boating&&!diving&&is006(id)?S.follow006:null;
 const pose=trail?.pose;
 const petLift=pose?.lift??(drift*.72+(S.map&&levelAt(S.map,p.petFrom)!==levelAt(S.map,p.pet)&&!boating?.088*Math.sin(a*Math.PI):0));
 const bx=V.x+(pose?.x??(p.petFrom.x+(p.pet.x-p.petFrom.x)*a))*V.size;
 const by=V.y+((pose?.y??(p.petFrom.y+(p.pet.y-p.petFrom.y)*a))-petLift)*V.size;
 const action=p.emote||'',progress=action?clamp(p.progressMs/gestures[action][1],0,1):0;
 const follower=()=>{
  if(id==null)return;
  // Use the original gesture rig for reactions. Missing 006 sheets also
  // fall back at the current foot position, without a second sprite.
  const drawn=trail&&action!=='happy'&&action!=='sleep'&&trail.draw(c,bx,by,V.size);
  const ok=drawn||buddy(c,{followerId:id,followWalking:pose?pose.action!=='idle':moving,followerHappy:action==='happy'?progress:0,tiredFollow:action==='sleep'&&progress>.2&&progress<.8,followDir:pose?.dir??p.petDir,timeMs:V.ms,v44PetAmp:p.motion,v44PetPhase:p.cycle,running:run},bx,by,V.size,shadow);
  if(!ok&&fallback)c.drawImage(fallback,bx,by,V.size,V.size)
  if(ok||fallback)V.occlude?.(c,(bx-V.x)/V.size,(by-V.y)/V.size,'pet')
 };
 const player=()=>{
  if(ride&&is006(id)){
   const gait=moving?(run?'run':'walk'):'idle';
   const painted=drawMount006(c,x,y,V.size,p.dir,gait,p.ridePhase006||0,V.ms,(ctx,cx,cy,tile)=>{
    hero(ctx,frames[p.dir],look,cx,cy,tile,p.dir,moving,(p.cycle*2)%1,Math.floor(p.cycle*2)%2,run,V.ms,
      {f3Local,strides:p.strides,mounted:true,gain:p.motion,action:'',stopping:!moving,travel:a})
   },!!V.reduce,useF3);
   if(painted){
    V.occlude?.(c,(x-V.x)/V.size-.5,(y-V.y)/V.size-FOOT,'hero');
    return
   }
  }
  // Reuse the live companion's saddle anchor. Until the mount is ready,
  // keep the travelling pair on foot instead of seating a rider in midair.
  const seat=ride&&buddy(c,{followerId:id,dir:p.dir,walking:moving,running:run,
   timeMs:V.ms,v44Move:p.motion,v44HeroPhase:p.cycle},
   x-V.size*.5,y-V.size*.94,V.size,shadow,true);
  if(ride&&!seat)follower();
  if(!boating&&!seat){
   const size=useF3?1:stature(look?.studio?.height||170)/stature(170);
   shadow(c,x,y+lift*V.size,V.size*(diving?.216:.295)*Math.sqrt(size));
  }else if(boating)skiff(c,x,y,V.size,p.dir,sec,p.motion,false);
  hero(c,frames[p.dir],look,seat?seat.sx:x,seat?seat.sy+.32*V.size:y,V.size,p.dir,(useF3&&moving)||p.motion>.01,(p.cycle*2)%1,Math.floor(p.cycle*2)%2,run,V.ms,{f3Local,strides:p.strides,mounted:!!seat,gain:p.motion,action,progress,stopping:!moving,boating,diving,
   travel:a,firstStep:!!p.firstStep,lastStep:!!p.lastStep,previousRun:p.previousRun??run});
  if(boating)skiff(c,x,y,V.size,p.dir,sec,p.motion,true);
  if(diving){
   c.save();c.lineWidth=.022*V.size;c.strokeStyle='#b9fff3af';
   for(let j=0;j<3;j++){
    const u=(j/3+sec*.61)%1;c.globalAlpha=1-u;
    c.beginPath();c.arc(x+(.21*Math.cos(sec*2+j)+.1)*V.size,y-(1.31+u*1.42)*V.size,(.028+u*.041)*V.size,0,Math.PI*2);c.stroke()
   }
   c.restore()
  }
  V.occlude?.(c,(x-V.x)/V.size-.5,(y-V.y)/V.size-FOOT,'hero');
 };
 const petFoot=by+V.size*(FOOT+petLift)-.001,foot=y+lift*V.size;
 if(V.actors){
  V.actors.push({foot,draw:player});
  if(id!=null&&!ride)V.actors.push({foot:petFoot,draw:follower})
 }else{
  if(!ride&&petFoot<=foot)follower();player();if(!ride&&petFoot>foot)follower()
 }
}
function chrome(){
 const btn=(act,label,ic,cl='')=>'<button class="'+cl+'" data-f="'+act+'">'+(ic?icon(ic):'')+label+'</button>';
 return '<canvas class="explore45" aria-label="世界探索，點地面行走，點人物交談"></canvas>'+
 '<aside class="fh45"><header><div class="floc45">'+icon('compass',33)+'<span><b></b><small></small></span></div><div class="ftime45"></div></header>'+
 '<nav>'+btn('settings46','設定','','setting46')+btn('atlas','世界地圖','map')+btn('quit','回旅程','back')+'</nav>'+
 '<div class="steps45">'+['up','left','down','right'].map((d,i)=>'<button class="'+d+'" data-dir="'+d+'" aria-label="'+['向上','向左','向下','向右'][i]+'">'+icon('up',22)+'</button>').join('')+'</div>'+
 '<div class="emotes46"><button type="button" data-f="mount006" hidden title="木靈柴老大 · T 鍵上下坐騎">騎乘</button>'+btn('gestures','動作','')+'<div hidden role="group" aria-label="旅人動作">'+Object.entries(gestures).map(([k,[name]])=>btn('emote:'+k,name,'')).join('')+btn('emote:stop','收起','')+'</div></div>'+
 '<div class="pad45">'+btn('action','互動','','primary45')+btn('route','導覽','route')+btn('run','跑步','')+'</div>'+
 '<div class="ftell45" role="status"></div><div class="fcoord45"></div></aside>'+
 '<dialog class="travel46" aria-labelledby="travel46-heading"><header><small></small><h2 id="travel46-heading">設定</h2></header><strong></strong><p></p>'+
 '<label>畫面大小<select aria-label="畫面大小"><option value="0">80%</option><option value="1">100%</option><option value="2">126%</option></select></label>'+
 '<label>預設跑步<input aria-label="預設跑步" type="checkbox"></label><div role="alert"></div>'+
 btn('save46','存檔並回到主選單','','primary45')+btn('cancel46','繼續遊戲','')+'</dialog>'+
 '<section class="fpanel45" hidden><div class="fbook45" role="dialog" aria-modal="true" aria-label="世界地圖"><header><div class="tabs45">'+btn('route','路線','route')+btn('atlas','地區','map')+btn('habitat','棲地','')+'</div><button data-f="dismiss" aria-label="關閉">'+icon('close')+'</button></header><div class="fpbody45"></div></div></section>'+
 '<div class="fload45" role="status"></div>'
}
const fmtTime=n=>two(n/60)+':'+two(n%60);
const pressed=(v)=>v?'true':'false';
function getGate(m){return m.objects.find(o=>o.id===168)}
function gateArea(g,p){return Math.abs(g.x-p.x)<=1&&p.y<=g.y&&p.y>=g.y-footprint(g)[1]+1}
function gaze(dx,dy){return dx===0?dy<0?'up':'down':dx<0?'left':'right'}

export async function openField({game,close,initialMap,frameForDir,onTownNpc,peer=null,previewMinute=null,slot=game?.slot??1,solo=false,beforeTitle,welcome47=false,story47}){
 if(document.getElementById('bt-field45'))return;
 const app=document.createElement('div');app.id='bt-field45';app.tabIndex=-1;app.innerHTML=chrome();document.body.append(app);app.focus({preventScroll:true});
 const el=s=>app.querySelector(s),button=a=>el('[data-f="'+a+'"]'),hud=el('.fh45'),panel=el('.fpanel45'),body=el('.fpbody45'),load=el('.fload45'),msg=el('.ftell45');
 const cv=el('canvas'),c=cv.getContext('2d'),ac=new AbortController();
 const listen=(o,name,fn,opt)=>o.addEventListener(name,fn,{...opt,signal:ac.signal});
 const mode=peer?(peer.host?'host':'guest'):solo?'solo':'world';
 const trial=game?.trial006===true;
 const record=trial?{value:null,write:()=>({ok:false})}:checkpoint(slot,mode);
 if(trial){
   button('quit').textContent='結束試騎';
   button('settings46').hidden=true;
   button('gestures').hidden=true;
   app.classList.add('trial006');
 }
 const session=!peer&&game&&memory.get(game)?.[mode];
 const previous=(!initialMap||peer)?session||record.value:null;
 const save=game?.save||{};let look=save.playerAppearance?.studio?save.playerAppearance:peer?peer.look:(save.playerAppearance||{});
 if(peer)peer.setStudio?.(look.studio||null);
 if(peer)peer.attach(app,ac.signal);
 const pref=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const companion=save.party?.[save.follower||0]??save.party?.[0];
 let follower=peer?peer.pet:companion?.isEgg?null:companion?.speciesId;
 let visitorFrames=null;
 if(peer)heroFrames(peer.remoteLook).then(f=>visitorFrames=f).catch(()=>{});
 const start=Number.isInteger(previewMinute)&&previewMinute>=0&&previewMinute<1440?previewMinute:(previous?.minute??((Number(save.playMs)||0)/1000+540+(Number(save.npcShift?.localMinute)||0)));
 const clock=fieldClock(),keys=new Set(),zoom=[.8,1,1.26];
 let S,index,frames,illustration,frameId,request=0,loaded=false,ended=false,inTalk=false,tab='',zoomIndex=1;
 let run=false,sprint=false,elapsed=0,stepWait=0,hideTimer,held='',path=[],guide=null,manual=null,autoTalk=false,viewport=null,oldButton='',oldMinute='';
 let activeRegion,lastFocus,seq=0,pointer=null,turn='',onLanding=null;
 const noInput=()=>!turn&&!held&&!keys.size&&!path.length;
 function mounted(){
  const mount=solo&&!peer&&game.save?.riding&&game.followMon?.();
  return !!(mount&&!mount.isEgg&&mount.hp>0&&mount.speciesId===follower&&
    game.db?.speciesById?.get(is006(follower)?6:follower)?.ride)
 }
 function land006(){
  return !!(solo&&!peer&&S&&!['water','dive'].includes(S.meta.movement))
 }
 function speedLabel(){
  const b=button('run'),riding=!!S?.p.rideSpeed006;
  b.textContent=riding?(run?'慢行':'衝刺'):(run?'步行':'跑步');
  b.setAttribute('aria-pressed',pressed(run))
 }
 function syncFollow006(){
  if(!solo||peer||!S)return;
  const dog=is006(follower),land=land006();
  const valid=dog&&land&&game.ride006Available?.();
  // The story save and the field use different coordinates. Water, diving
  // and dropping a fainted rider must not leave wild encounters disabled.
  if((dog||S.p.rideSpeed006)&&game.save?.riding&&!valid)game.save.riding=false;
  const on=!!(valid&&mounted()),p=S.p;
  if(!on||!p.rideSpeed006)p.ridePhase006=0;
  p.rideSpeed006=on?game.db.speciesById.get(6).ride.speed:0;
  if(!dog||!land||on)S.follow006=null;
  else S.follow006??=createFollow006(S,pref);
  const b=button('mount006');
  b.hidden=!valid;
  b.textContent=on?'下坐騎':'騎乘';
  b.setAttribute('aria-pressed',pressed(on));
  speedLabel();
  if(valid&&isF3(look))warmRideF3(look,p.dir).catch(()=>{})
 }
 function toggle006(){
  if(!loaded||ended||!land006()||!game.ride006Available?.()||inTalk||tab)return false;
  if(!game.overlay47&&(!active()||!is006(follower)))return false;
  // Changing posture never teleports the actor, changes the party or
  // resets a partly traversed tile. New speed starts at the next step.
  S.p.emote='';gestureMenu(false);
  game.save.riding=!game.save.riding;
  if(!game.overlay47)syncFollow006();
  tell(game.save.riding?(run?'騎乘中　·　點「慢行」減速':'已騎乘　·　點「衝刺」加速'):'已下坐騎，006 繼續跟隨。',1800);
  return true
 }
 function steer(d){
  guide=null;path=[];autoTalk=false;stepWait=0;onLanding=null;
  // One turn per landing, including a tap released inside the current tile.
  turn=S.p.step&&S.p.dir!==d?d:'';
  if(!S.p.step)walk(d)
 }
 const emotes=el('.emotes46 div');
 function gestureMenu(open){emotes.hidden=!open;button('gestures').setAttribute('aria-expanded',String(open))}
 gestureMenu(false);
 function doGesture(name){
  gestureMenu(false);stop();
  const p=S.p;
  p.emote=Object.hasOwn(gestures,name)?name:'';
  if(p.emote&&isF3(look))tell('F3 尚無「'+gestures[name][0]+'」動畫，切回自訂旅人即可使用。',3000);
  p.seq=++seq;p.progressMs=0;
  app.focus({preventScroll:true})
 }
 const gates=new Map(previous?.gates||[]);
 run=previous?.run??false;zoomIndex=previous?.zoom??1;
 button('run').textContent=run?'步行':'跑步';button('run').setAttribute('aria-pressed',pressed(run));
 const settings=el('.travel46');
 const scope=({solo:'單人遊玩',world:'世界探索',host:'雙人同行 · 房主',guest:'雙人同行 · 夥伴'})[mode];
 const err=settings.querySelector('[role=alert]');
 const story=solo&&beforeTitle&&story47?singlePlay({
  game,app,canvas:cv,terrain:()=>S?.map.world,land006,toggle006,
  practice:()=>{approached.add('practice52');duel('practice52')},
  goEast:()=>enter('W33',{from:'W01',hint:'往右走，離開入口和人群後就有機會遇到野生萌伴。'}),
  location:()=>S?.meta.id,place:()=>S?.meta.name,ready:()=>!!(loaded&&S&&!ended&&!app.hidden),
  atlas:()=>book('atlas'),remember:()=>record.write(here()).ok,exit:()=>quit(null,true),story:story47,signal:ac.signal,
  rejoin(){
   const chosen=game.save?.party?.[game.save.follower||0]||game.save?.party?.[0];
   follower=chosen?.isEgg?null:chosen?.speciesId;illustration=null;refreshFaces();
   look=game.save.playerAppearance||look;
   syncFollow006();
   warmF3(look,S?.p.dir);
   if(look.studio)loadAvatar().catch(()=>{});
   heroFrames(look,frameForDir).then(next=>{if(!ended)frames=next}).catch(()=>{});
   stop();clock()
  }
 }):null;
 const wild=story?createWild(game):null;
 const approached=new Set();
 if(story)button('quit').textContent='旅人手帖';
 function duel(id){
  stop();story.launch(()=>meet(game,id))
 }
 function stepStory(){
  const roll=wild.step(S);
  if(game.lines?.length||game.save.pendingOverflow){
   stop();story.launch(()=>{if(!game.lines?.length)game.openCourier();else game.render()});return true;
  }
  const visitor=S.people.list.find(n=>n.trainer52&&!approached.has(n.trainer52)&&!game.save.beaten.includes(n.trainer52)&&canConverse(S.compiled,S.p,n));
  if(visitor&&!guide){approached.add(visitor.trainer52);duel(visitor.trainer52);return true}
  if(!roll)return false;
  stop();story.launch(()=>{game.trainerId='';game.challengeAsk='';game.mode='world';game.startWild(roll.speciesId,roll.level)});return true
 }
 function here(){
  return {id:S.meta.id,position:{x:S.p.x,y:S.p.y},back:S.back,dir:S.p.dir,
   minute:((start+elapsed*.001)%1440+1440)%1440,run,zoom:zoomIndex,gates:Array.from(gates)}
 }
 function showSettings(){
  if(!active())return;
  stop();tab='settings46';settings.querySelector('small').textContent=scope+' · V52.0.9 網頁版';
  settings.querySelector('strong').textContent=S.meta.name+'　'+S.p.x+'，'+S.p.y;
  settings.querySelector('p').textContent=peer?'將你的位置和設定存到此瀏覽器，再離開房間。下次以相同身分加入即可接續，仍需重新連線。':'將位置、當地時間、城門與設定存到此瀏覽器。下次從相同入口即可接續。';
  settings.querySelector('select').value=String(zoomIndex);settings.querySelector('input').checked=run;
  err.textContent='';settings.showModal()
 }
 function dismissSettings(){
  tab='';settings.close();clock();button('settings46').focus({preventScroll:true})
 }
 function saveAndExit(){
  if(!settings.open||ended||!loaded||!S)return;
  const result=record.write(here());
  if(!result.ok){err.textContent=result.message;return}
  try{
   if(beforeTitle&&beforeTitle()!==true)throw Error('story')
  }catch{err.textContent='已記住探索位置，但無法確認單人旅程的儲存狀態。請檢查其他分頁與儲存空間再試。';return}
  settings.close();quit(null,true)
 }
 listen(settings,'cancel',e=>{e.preventDefault();dismissSettings()});
 listen(settings.querySelector('select'),'change',e=>{zoomIndex=Number(e.target.value);draw(elapsed)});
 listen(settings.querySelector('input'),'change',e=>{if(run!==e.target.checked)setRun()});
 let auxTap=null,handledTap=null;
 function forget(){auxTap=null;keys.clear();held=turn='';pointer=onLanding=null;sprint=false;stepWait=0}
 function stop(){forget();path=[];guide=null;autoTalk=false}
 function tell(s,ms=2450){
  clearTimeout(hideTimer);msg.textContent=s;msg.hidden=!s;
  hideTimer=setTimeout(()=>{msg.hidden=true},ms)
 }
 function quit(service,toTitle=false){
  if(ended)return;
  if(!peer&&game&&S)memory.set(game,{...memory.get(game),[mode]:here()});
  ended=true;request++;stop();cancelAnimationFrame(frameId);clearTimeout(hideTimer);ac.abort();S?.people.dispose?.();app.remove();close?.(toTitle);
  if(service)onTownNpc?.(service)
 }
 function hideBook(){
  tab='';panel.hidden=true;hud.inert=false;body.innerHTML='';
  if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});else app.focus({preventScroll:true})
 }
 function setBusy(flag,txt='',step=0,title='世界探索'){
  clock();loaded=!flag;load.hidden=!flag;hud.inert=flag;
  if(!flag||!txt)return;
  if(!load.dataset.active){
   load.innerHTML='<section class="floading45"><h2></h2><p></p><progress aria-label="地圖載入進度" max="4"></progress><button data-f="quit">回旅程</button></section>';
   load.dataset.active='1'
  }
  load.querySelector('h2').textContent=title;
  load.querySelector('p').textContent=txt;
  load.querySelector('progress').value=step
 }
 function active(){return !ended&&loaded&&S&&!tab&&!inTalk&&!app.inert&&!app.hidden&&!story?.dialog.open}
 function configureGate(map){
  // Resident art is an anchor, not a permanent obstacle. Dynamic occupancy
  // is owned by the patrol simulation, including after the shift ends.
  const positions=new Set((map.npcs||[]).map(n=>[n.assetId,n.x,n.y].join('/')));
  map={...map,objects:map.objects.filter(o=>!positions.has([o.id,o.x,o.y].join('/')))};
  const g=getGate(map);if(!g)return compileMap(map);
  return compileMap({...map,objects:map.objects.map(o=>o===g?{...o,gateOpen:gates.get(map.world.id)??true}:o)})
 }
 async function enter(id,config={},warm=null){
  const meta=index.maps.find(v=>v.id===id);if(!meta||ended)return;
  const version=++request,title='前往'+meta.name;
  stop();hideBook();setBusy(true,'讀取地區資料',1,title);msg.hidden=true;
  let incoming;
  try{
   const map=await getMap(id);
   prepareWildlife(map,image);
   if(version!==request)return;
   setBusy(true,'確認道路、出入口與居民位置',2,title);
   const compiled=configureGate(map);
   const people=incoming=await residents({map,blocked:compiled.blocked,location:config.back,minute:peer?peer.minute():(start+elapsed*.001)%1440,returnToTown:story?id=>{inTalk=false;hud.hidden=false;story.service(id).catch(()=>story.open())}:onTownNpc?id=>quit(id):undefined});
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
   if(warm)await warm;
   if(version!==request){people.dispose?.();return}
   const near=(map.world?.exits||[]).find(q=>q.to===config.from);
   const at=config.position||near||(map.world??map.interior).spawn;
   let spawn=compiled.canWalk(at.x,at.y)&&!people.occupied(at.x,at.y)?at:(map.world??map.interior).spawn;
   if(peer&&!peer.host&&!S&&!config.position){
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
     const x=spawn.x,y=spawn.y,valid=n=>compiled.canStep(x+dx*(n-1),y+dy*(n-1),x+dx*n,y+dy*n)&&!people.occupied(x+dx*n,y+dy*n);
     if(valid(1)&&valid(2)&&valid(3)){spawn={x:x+dx*3,y:y+dy*3};break}
    }
   }
   S?.people.dispose?.();
   S={meta,map,bg,hd,p:newPlayer(spawn,compiled,people),compiled,people,back:config.back||null,points:pointList(map,people),
    gate:getGate(map),open:gates.get(id)??true,sparks:map.objects.filter(o=>[1,12,25,27,28,53,54,84,90,94,114,152,162,172,176].includes(o.id))};
   if(story){
    for(const n of station(S,game,spawn))loadVisitor52(n.assetId);
    S.points=pointList(map,people);
   }
   incoming=null;
   if(!hd)ready.then(canvas=>{
    if(version!==request||!canvas)return;
    S.hd=canvas;S.bg=null;
    if(tab==='route')drawGuide()
   });
   if(config.dir&&cardinal.includes(config.dir))S.p.dir=config.dir;
   if(near)S.p.dir=({S:'up',W:'right',N:'down',E:'left'})[near.side]||'down';
   syncFollow006();
   oldButton='';oldMinute='';activeRegion=meta.region;
   el('.floc45 b').textContent=meta.name;
   el('.floc45 small').textContent=map.world?[meta.country,meta.region].join(' · '):(S.back?.name||'室內')+' · '+id;
   viewport=null;draw(elapsed);setBusy(false);app.focus({preventScroll:true});
   const rest=map.interior&&businessHours(id,viewport?.minute);
   tell(config.hint||(rest?.closed?'居民正在休息，早上 '+two(rest.opens)+' 點恢復作息。可從原門離開。':map.interior?'走到門口可回到原處':meta.movement==='water'?'水道探索 · 乘舟前行':meta.movement==='dive'?'海底探索 · 避開斷崖':'點地面行走，點居民交談。按導覽可尋路。'),3600);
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
  if(S.open&&([S.p,S.p.pet].some(p=>gateArea(g,p))||S.follow006?.reserved(p=>gateArea(g,p)))){tell('先讓旅人和萌伴離開門洞再關門。');return}
  const from=S.gateAmount??Number(S.open);
  S.open=!S.open;gates.set(S.meta.id,S.open);S.compiled=configureGate(S.map);
  const to=Number(S.open);
  S.gateAmount=pref?to:from;
  S.hinge=pref||to===from?null:{from,to,begin:elapsed,duration:1770*Math.abs(from-to)};
  stop();tell(S.hinge?(S.open?'城門開啟中':'城門關閉中'):(S.open?'城門已開啟':'城門已關閉'))
 }
 function doAction(p){
  if(!active()||!p)return;
  if(S.p.step){stop();onLanding=()=>doAction(p);return}
  if(p.npc?.hidden)return tell('居民已經回家休息。');
  if(p.kind==='level')return tell('抵達'+p.label);
  stop();const where={id:S.meta.id,name:S.meta.name};
  if(p.kind==='exit')return enter(p.to,{from:where.id});
  if(p.kind==='door')return enter(p.target,{back:{...where,position:{x:p.x,y:p.y},doorName:p.name,assetId:S.map.objects.find(o=>o.x===p.ax&&o.y===p.ay)?.id}});
  if(p.kind==='back')return enter(S.back?.id||'W01',{position:S.back?.position});
  if(p.kind==='gate')return gateChange();
  if(p.kind==='secret')return book('habitat');
  if(p.kind==='npc'){
   if(!canConverse(S.compiled,S.p,p))return navigate(p);
   if(story&&p.npc?.trainer52){approached.add(p.npc.trainer52);return duel(p.npc.trainer52)}
   if(story&&p.npc?.id==='mishu'){return story.launch(()=>game.talk({id:'mishu',name:'新手嚮導・米穗',lines:['下午好，旅人。']}))}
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
  if(p.npc?.hidden)return tell('居民已經回家休息。');
  const radius=p.kind==='npc'?1:p.kind==='gate'?2:0;
  if(p.kind==='npc'){
   if(canConverse(S.compiled,S.p,p))return doAction(p);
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
   if(canConverse(S.compiled,S.p,p))return doAction(p);
   if(p.retry<3)return navigate(p,true,p.retry+1);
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
  const p=S.p,n={x:p.x+dir[d][0],y:p.y+dir[d][1]};p.dir=d;p.emote='';if(!emotes.hidden)gestureMenu(false);
  if(S.hinge&&S.gateAmount<.93&&gateArea(S.gate,n))return false;
  if(!S.compiled.canStep(p.x,p.y,n.x,n.y)||S.people.occupied(n.x,n.y)){
   if(!path.length&&S.compiled.canWalk(n.x,n.y)&&levelAt(S.map,p)!==levelAt(S.map,n)&&!held&&!stepWait)tell(S.meta.movement==='dive'?'沿著亮色水流穿過斷層':'從階梯上下，或按導覽尋路。',1550);
   return false
  }
  p.from={x:p.x,y:p.y};p.petFrom=p.pet;p.pet=p.from;p.petDir=gaze(p.from.x-p.petFrom.x,p.from.y-p.petFrom.y);
  const fast=!!(run||sprint);
  p.firstStep=p.motion<.18;
  p.previousRun=p.firstStep?fast:(p.running??fast);
  p.running=fast;
  p.lastStep=noInput();
  p.strideStart=p.strides;
  p.x=n.x;p.y=n.y;p.step=p.duration=(fast?260:720)/(p.rideSpeed006||1);
  S.follow006?.append();
  return true
 }
 function advance(dt){
  const p=S.p;
  if(p.emote&&!p.step){p.progressMs+=dt;if(p.progressMs>=gestures[p.emote][1])p.emote=''}
  // Finish a landing exactly once. A new encounter, interaction or map load
  // owns the clock from that point on. Otherwise carry remaining milliseconds
  // into the next tile so that the speed is independent of the display rate.
  let budget=dt;
  stepWait=Math.max(0,stepWait-dt);
  for(;;){
   const move=Math.min(p.step,budget);
   if(move>0){
    p.lastStep=noInput();
    p.motion+=(1-p.motion)*(1-Math.exp(-move/50));
    S.follow006?.advance(move,true);
    if(p.rideSpeed006){
     // Each sheet contains three complete strides, in a 400-unit cell.
     // Accumulate distance before resolving landings, independent of FPS.
     const cycle=3*MOUNT_SIZE006*(p.running?354:144)/400;
     p.ridePhase006=((p.ridePhase006||0)+move/p.duration/cycle)%1
    }
    p.step-=move;budget-=move;
    if(p.step<1e-7)p.step=0;
    p.strides=p.strideStart+(1-p.step/p.duration)*(p.running?1:2);
    p.cycle=(p.strides%2)*.5;
    if(p.step)return;
    if(wild&&stepStory())return;
    if(onLanding){const fn=onLanding;onLanding=null;fn();return}
   }
   if(stepWait){p.motion*=Math.exp(-budget/85);S.follow006?.advance(budget);return}
   const d=turn||held||Array.from(keys).at(-1);turn='';
   if(d){
    if(!walk(d)){p.motion*=Math.exp(-budget/85);stepWait=100;S.follow006?.advance(budget);return}
   }else if(path.length){
    const hop=path.shift();
    if(!walk(gaze(hop.x-p.x,hop.y-p.y))){
     S.follow006?.advance(budget);
     if(guide)navigate(guide,autoTalk);stepWait=140;return
    }
   }else{
    p.motion*=Math.exp(-budget/85);
    S.follow006?.advance(budget);
    if(guide)arrive();
    return
   }
   if(budget<=1e-7)return
  }
 }
 function setRun(){run=!run;speedLabel()}
 function drawHud(V){
  const q=nearPoint(S),text=q.length>1?'選擇互動':q.length?q[0].label:'附近地點';
  if(text!==oldButton){button('action').textContent=oldButton=text}
  const time=fmtTime(V.minute);
  if(oldMinute!==time){
   el('.ftime45').textContent=({dawn:'晨',day:'晝',dusk:'暮',night:'夜'})[V.phase]+' · '+time;oldMinute=time
  }
  const level=layerName(S.map,Math.round(climb(S.map,S.p)));
  const status=path.length?(guide?.label||'前往目標')+' · '+path.length+' 步':(trial?'試騎 · ':solo&&V.w>800?'V52.0.9 · ':'')+S.meta.id+'　'+two(S.p.x)+', '+two(S.p.y);
  const subtitle=el('.floc45 small'),region=S.map.world?[S.meta.country,S.meta.region].join(' · '):(S.back?.name||'室內');
  const area=trial?'006　木靈柴老大':wild?level+'　'+wild.status(S):(V.w<620?level:level+'　'+region);
  if(subtitle.textContent!==area)subtitle.textContent=area;
  if(el('.fcoord45').textContent!==status)el('.fcoord45').textContent=status
 }
 function draw(ms){
  const p=S.p,rct=cv.getBoundingClientRect(),w=rct.width,h=rct.height;if(!w||!h)return;
  // Do not turn a high-DPI laptop into an 8 MP terrain redraw per frame.
  const dpr=clamp(Math.min(devicePixelRatio||1,Math.sqrt(3200000/(w*h))),1,2);
  const dw=Math.round(w*dpr),dh=Math.round(h*dpr);
  if(cv.width!==dw||cv.height!==dh){cv.width=dw;cv.height=dh}
  const r=(trial?clamp(Math.min(w/9,h/8),28,50):clamp(Math.min(w/15,h/10,Math.max(w,h)/29),24,42))*zoom[zoomIndex],a=p.step?1-p.step/p.duration:1;
  const px=p.from.x+(p.x-p.from.x)*a,py=p.from.y+(p.y-p.from.y)*a;
  const {map}=S,W=map.w*r,H=map.h*r,settle=(n,size,max,pad)=>size+2*pad<max?(max-size)/2:clamp(n,max-size-pad,pad);
  const lift=pref||map.world?.movement==='water'?0:(climb(map,p)-1)*r*(map.world?.movement==='dive'?.47:.285);
  const X=settle(w/2-r*(px+.5),W,w,52),Y=settle(h*.46-r*(py+.5)+lift,H,h,Math.min(117,h*.3));
  const minute=peer?peer.minute():(start+elapsed*.001)%1440;
  const V=viewport={actors:[],labels:[],x:X,y:Y,size:r,w,h,worldX:px,worldY:py,minute,ms:pref?0:elapsed,reduce:pref,player:p,phase:phase(minute),background:S.hd||S.bg};
  c.setTransform(dw/w,0,0,dh/h,0,0);
  c.clearRect(0,0,w,h);
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='low';
  // Crop to the camera before sampling the HD terrain. Rendering a blurred
  // copy of the entire world per frame can starve input on small devices.
  const sx=Math.max(0,-X),sy=Math.max(0,-Y),sw=Math.min(W-sx,w-X-sx),sh=Math.min(H-sy,h-Y-sy);
  const rx=V.background.width/W,ry=V.background.height/H;
  c.drawImage(V.background,sx*rx,sy*ry,sw*rx,sh*ry,X+sx,Y+sy,sw,sh);
  if(!S.hd)S.people.clearBaked?.(c,V);
  if(S.hinge){
   const {from,to,begin,duration}=S.hinge,u=clamp((elapsed-begin)/duration,0,1);
   S.gateAmount=from+(to-from)*(.5-.5*Math.cos(Math.PI*u));
   if(u>=1){S.hinge=null;tell(S.open?'城門已開啟':'城門已關閉',1150)}
  }
  effects(c,S,V,S.open);
  c.imageSmoothingQuality='high';
  for(const q of S.points)if(q.kind==='exit'||q.kind==='back'||(q.kind==='door'&&dist(q,p)<9))marker(c,V,q,q.kind);
  trace(c,V,path,guide);
  depthPass(S,V);
  // Reserve the companion's occupied tile for the patrol simulation.
  // Keep the original grid breadcrumbs intact for all other renderers.
  if(S.follow006)V.player={...p,pet:S.follow006.tile()};
  S.people.draw(c,V);
  V.player=p;
  if(peer){
   const friend=peer.update(S,V,p.step?p.running:(run||sprint));
   if(friend&&visitorFrames){
    renderParty(c,{p:friend,meta:S.meta,map:S.map},V,visitorFrames,peer.remoteLook,peer.remotePet,null,friend.run);
    V.labels.push(()=>peer.label(c,V,friend));
   }
  }
  // A remote party uses the default (unflagged) renderer above, even when
  // this machine has opted into F3. No model preference is sent to peers.
  const riding=mounted();
  renderParty(c,S,V,frames,look,follower,illustration,run||sprint,true,riding);
  V.actors.sort((a,b)=>a.foot-b.foot);
  for(const item of V.actors)item.draw();
  c.save();c.translate(X,Y);c.scale(r,r);atmosphere(c,map,V,true);c.restore();
  for(const paint of V.labels)paint();
  V.actors.length=V.labels.length=0;
  drawHud(V)
 }
 function tick(ms){
  if(ended)return;
  if(document.hidden||!(inTalk&&S||active()))clock();
  else{
   const dt=clock(ms);
   elapsed+=dt;
   if(inTalk){S.p.motion=0;S.follow006?.advance(dt);draw(ms)}
   else{advance(dt);if(active())draw(ms)}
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
  // Mark only the traversable side of a cliff. Use high-contrast strokes
  // whose colour matches the legend in the route panel.
  if(S.meta.movement!=='water'){
   ctx.save();ctx.fillStyle='#ffeaa3';ctx.strokeStyle='#344736';ctx.lineWidth=1;
   for(let k=0;k<S.map.stairs.length;k++)if(S.map.stairs[k]){
    const px=(k%S.map.w+.5)*w/S.map.w,py=(Math.floor(k/S.map.w)+.5)*h/S.map.h;
    const radius=Math.max(1.8,size*.42);
    ctx.beginPath();ctx.arc(px,py,radius,0,Math.PI*2);ctx.fill();ctx.stroke()
   }
   ctx.restore()
  }
  frame.querySelector(':scope > canvas')?.remove();frame.append(chart)
 }
 function refreshFaces(refreshFollower=true){
  if(follower&&refreshFollower){
   if(solo&&!peer&&is006(follower)){warm006();if(isF3(look))warmRideF3(look,S?.p.dir).catch(()=>{})}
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
   body.innerHTML='<h2>選擇目的地</h2><p>晨露鎮東側是田埂路。選擇目的地後，在野外步行可遇到萌伴。</p>'+
    '<div class="fregion45">'+regions.map((r,i)=>'<button data-f="region:'+i+'" aria-pressed="'+pressed(r===activeRegion)+'">'+esc(r)+'</button>').join('')+'</div>'+
    '<div class="frows45">'+index.maps.filter(m=>m.region===activeRegion).map(m=>row('map:'+m.id,m.name,m.id+' · '+clean(m.type),m===S.meta?'<i>所在位置</i>':'')).join('')+'</div>';
  }else if(kind==='route'){
   const labels={door:'建築',exit:'跨區通道',back:'返回',secret:'棲地',npc:'居民'};
   body.innerHTML='<h2>'+esc(S.meta.name)+' · 散步導覽</h2><p>'+esc(layerName(S.map,levelAt(S.map,S.p)))+'　'+(S.meta.movement==='dive'?'金點標示穿過斷層的洋流。':S.meta.movement==='water'?'沿水道行船，避開礁岩。':'金點標示可通行的階梯。')+'點選地圖或地點可自動前往。</p>'+
    '<div class="ftour45"><div><div class="fmap45"><i style="left:'+((S.p.x+.5)/S.map.w*100)+'%;top:'+((S.p.y+.5)/S.map.h*100)+'%"></i></div>'+
    '<div class="fzoom45"><button data-f="scale:-1" aria-label="縮小視野" '+(zoomIndex===0?'disabled':'')+'>−</button><span>畫面 '+Math.round(zoom[zoomIndex]*100)+'%</span><button data-f="scale:1" aria-label="放大視野" '+(zoomIndex===2?'disabled':'')+'>＋</button></div></div>'+
    '<div class="fstops45">'+(S.map.views49||[]).map(p=>row('level:'+p.l,layerName(S.map,p.l),levelAt(S.map,S.p)===p.l?'目前所在層':S.meta.movement==='dive'?'循洋流前往':S.meta.movement==='water'?'航行至此':'沿階梯前往')).join('')+S.points.map((p,i)=>p.npc?.hidden?'':row('walk:'+i,p.label,(p.npc?.trainer52?'可交談的對手':labels[p.kind])+'　'+two(p.x)+' , '+two(p.y))).join('')+'</div></div>';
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
  if(app.hidden||app.inert)return;
  if(settings.open||story?.dialog.open){e.stopPropagation();return}
  const d=keyDir[e.code],shift=e.code==='ShiftLeft'||e.code==='ShiftRight';
  if(e.type==='keyup'){if(d)keys.delete(d);if(shift)sprint=false;e.stopPropagation();return}
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  e.stopPropagation();
  if(e.code==='Escape'&&!emotes.hidden){e.preventDefault();gestureMenu(false);app.focus();return}
  if(e.code==='Escape'){e.preventDefault();if(!e.repeat)tab?hideBook():path.length?stop():story&&loaded?story.open():quit(null,!!story);return}
  if(tab||!active())return;
  if(e.target instanceof HTMLButtonElement&&e.code==='Enter')return;
  if(d||shift||['Space','Enter','KeyE','KeyM','KeyG','KeyR'].includes(e.code))e.preventDefault();
  if(e.repeat)return;
  if(story){
   const pages={Digit1:'party',Digit2:'bag',Digit3:'dex',Digit4:'settings',Digit6:'phone'};
   if(e.code==='Digit5'||e.code==='KeyJ'||Object.hasOwn(pages,e.code)){
    e.preventDefault();stop();gestureMenu(false);
    return pages[e.code]?story.open(pages[e.code]):story.open()
   }
  }
  if(shift){sprint=true;return}
  if(d){
   keys.add(d);steer(d);return
  }
  if(e.code==='KeyM')book('atlas');
  if(e.code==='KeyG')book('route');
  if(e.code==='KeyR')setRun();
  if(e.code==='KeyT'&&(story||trial)){
   e.preventDefault();
   if(!toggle006())tell(!land006()?'請先回到陸地。':'請在隊伍將有體力的木靈柴老大設為首發。');
   return
  }
  if(['Space','Enter','KeyE'].includes(e.code))action()
 }
 function clicked(e){
  if(inTalk||ended)return;
  const cmd=e.target.closest('[data-f]')?.dataset.f;
  if(!cmd)return;
  const [key,arg]=cmd.split(':');
  if(trial&&['settings46','save46'].includes(key))return;
  if(key==='settings46'){gestureMenu(false);return showSettings()}
  if(key==='save46')return saveAndExit();
  if(key==='cancel46')return dismissSettings();
  if(settings.open)return;
  if(key==='quit'){if(story&&loaded){stop();return story.open()}return quit(null,!!story)}
  if(key==='retry')return startField(load.dataset.retry);
  if(!S||!loaded)return;
  if(key==='gestures')return gestureMenu(emotes.hidden);
  if(key==='mount006')return toggle006();
  if(key==='emote')return doGesture(arg);
  if(!emotes.hidden)gestureMenu(false);
  if(key==='dismiss')return hideBook();
  if(['route','atlas','habitat'].includes(key))return book(key);
  if(key==='region'){
   activeRegion=Array.from(new Set(index.maps.map(m=>m.region)))[Number(arg)];
   return book('atlas')
  }
  if(key==='scale'){zoomIndex=clamp(zoomIndex+Number(arg),0,zoom.length-1);return book('route')}
  if(key==='level'){
   const point=S.map.views49?.find(q=>q.l===Number(arg));
   if(!point)return;
   hideBook();return navigate({...point,kind:'level',label:layerName(S.map,point.l)})
  }
  if(key==='walk'){hideBook();return navigate(S.points[Number(arg)])}
  if(key==='choose'){hideBook();return doAction(manual[Number(arg)])}
  if(key==='map'){hideBook();if(arg!==S.meta.id)return enter(arg);return}
  if(key==='action')action();
  if(key==='run')setRun()
 }
 // Secondary touch pointers don't always produce a compatibility click.
 // Pair each tap with its own pointer and suppress only its following click.
 listen(app,'click',e=>{
  if(handledTap&&e.detail!==0&&e.target.closest('[data-f]')===handledTap.btn&&
    performance.now()-handledTap.time<650&&(e.pointerId===handledTap.id||!(e.pointerId>0))){
   handledTap=null;e.preventDefault();return
  }
  if(e.target===panel)return hideBook();
  if(tab==='route'&&e.target.closest('.fmap45')){
   const r=el('.fmap45').getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*S.map.w),y=Math.floor((e.clientY-r.top)/r.height*S.map.h);
   hideBook();return mousePoint(x,y)
  }
  clicked(e)
 });
 listen(app,'pointerdown',e=>{
  const action=e.target.closest('[data-f]');
  if(action)handledTap=null;
  if(pointer!=null&&e.pointerType==='touch'&&e.isPrimary===false&&active()&&
    (action===button('run')||action===button('mount006'))&&!action.hidden){
   auxTap={btn:action,id:e.pointerId};e.preventDefault();return
  }
  const btn=e.target.closest('[data-dir]');if(!btn||!active())return;
  e.preventDefault();stop();held=btn.dataset.dir;pointer=e.pointerId;
  btn.setPointerCapture?.(pointer);steer(held)
 });
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])listen(app,ev,e=>{
  if(auxTap?.id===e.pointerId&&auxTap){
   const tap=auxTap;auxTap=null;
   if(ev==='pointerup'&&active()&&!tap.btn.hidden&&
     (document.elementFromPoint?.(e.clientX,e.clientY)??e.target)?.closest('[data-f]')===tap.btn){
    e.preventDefault();handledTap={...tap,time:performance.now()};
    if(tap.btn===button('run'))setRun();else toggle006()
   }
   return
  }
  if(e.pointerId!==pointer)return;
  pointer=null;held='';if(ev!=='pointerup')turn=''
 });
 listen(app,'click',e=>{const d=e.target.closest('[data-dir]')?.dataset.dir;if(e.detail===0&&d&&active()&&!S.p.step){stop();walk(d)}});
 listen(cv,'click',e=>{
  if(!emotes.hidden){gestureMenu(false);return}
  if(!active()||!viewport)return;
  const box=cv.getBoundingClientRect(),x=Math.floor((e.clientX-box.left-viewport.x)/viewport.size),y=Math.floor((e.clientY-box.top-viewport.y)/viewport.size);
  mousePoint(x,y)
 });
 listen(window,'keydown',key,{capture:true});listen(window,'keyup',key,{capture:true});
 const pause=()=>{stop();clock()};
 listen(window,'blur',pause);listen(window,'pagehide',pause);listen(window,'orientationchange',pause);listen(document,'visibilitychange',pause);
 listen(window,'bantu:art-changed',refreshFaces);
 async function startField(id){
  setBusy(true,'展開旅人地圖…');
  try{
   const warm=warmF3(look,previous?.dir);
   if(trial){warm006();warmRideF3(look,'left').catch(()=>{})}
   [index,frames]=await Promise.all([getIndex(),heroFrames(look,peer?undefined:frameForDir),
    look.studio||peer?loadAvatar():null]);
   if(ended)return;
   refreshFaces();
   const chosen=index.maps.some(m=>m.id===id)?id:'W01';
   const resume=chosen===previous?.id;
   const target=resume?{...previous,hint:'已接續'+scope+'的探索位置。'}:
     trial&&chosen==='W33'?{position:{x:25,y:31},dir:'left',hint:'試騎不存檔　·　點「騎乘」出發'}:{};
   if(target.back&&!index.maps.some(m=>m.id===target.back.id))target.back=null;
   await enter(chosen,target,warm);
   if(loaded&&story&&game.editOnArrival51&&!ended){
    game.editOnArrival51=false;welcome47=false;story.open('hero')
   }else if(loaded&&story&&welcome47&&!ended){welcome47=false;story.intro()}
   if(!ended&&!frameId)frameId=requestAnimationFrame(tick)
  }catch(e){console.warn('Field startup',e);if(!ended)failure(id)}
 }
 const nativeId=mapFor(save.map);
 await startField(previous?.id||initialMap||nativeId)
}
