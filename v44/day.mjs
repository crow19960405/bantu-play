import { cast,npcPose,drawNpc,portraitURL,timeLabel } from './npc.mjs';

import {prepareResident,poseImage} from '../v45/residents.mjs';
import {cleanSprite} from '../v45/edge.mjs';
const fps=60,warmed=new Map();
const $=q=>document.querySelector(q);
const person=$('#person'),play=$('#play'),slider=$('input'),buttons=Array.from(document.querySelectorAll('nav button'));
const query=new URLSearchParams(location.search);
const who=Object.hasOwn(cast,query.get('npc'))?query.get('npc'):'smith';
const starts=['work','eat','lock','bed','sleep','wake'];
const sheets={smith:'zhujiang',mishu:'misui',nanny:'yuyou',shopkeep:'zahuo',g1n:'field_hand',poach:'cage_vendor',g9n:'cave_warden'};
const voices={
  smith:'再敲幾下就好。這把鎚子，可跟著我走過好多個冬天了。',
  mishu:'把小徑旁那棵開花的樹也畫進手帖，旅人就不會迷路了。',
  nanny:'輕輕搖一搖。小傢伙們玩了一整天，該好好休息了。',
  shopkeep:'把最香的蘋果擺在前面，路過就聞得到了。',
  g1n:'把麥穗攤開，翻個面，讓它們曬曬太陽。',
  poach:'秤好這一批貨，還得再核對一次清單。',
  g9n:'看見這條金色的細紋了嗎？換個角度照，會更清楚。'
};
const lines={
  eat:'先歇一會兒。趁熱喝口湯，身子也暖和了。',
  idle:'手邊的事忙完了。到窗邊聽聽風吧。',
  lock:'今天就到這兒。閂好木門，別讓夜風溜進來。',
  bed:'床鋪暖好了，把燈調暗些……',
  sleep:'窗外只剩下蟲鳴，屋裡傳來輕輕的呼吸聲。',
  wake:'早安。去把門打開，今天也有旅人要來呢。'
};
for(const [id,a] of Object.entries(cast))person.add(new Option(a[0],id));
person.value=who;
const images=new Map();
function picture(src){
  if(!images.has(src)){
    const img=new Image();img.src=src;
    images.set(src,img);
  }
  const im=images.get(src);
  return im.complete&&im.naturalWidth?im:null;
}
function art(id){
  const im=picture('./npc-art/'+id+'.webp');
  if(!im||id==='room')return im;
  try{return cleanSprite(im)}catch{return im}
}
const walk=id=>picture('../assets/walk-cycles/'+sheets[id]+'.webp');
const clip=v=>Math.max(0,Math.min(1,v)),ease=x=>(1-Math.cos(Math.PI*clip(x)))/2;
const ctx=$('canvas').getContext('2d');
let minute=0,elapsed=0,segment=0,moving=!matchMedia('(prefers-reduced-motion: reduce)').matches,last=performance.now(),lastPanel='';
const mod=x=>(x+1440)%1440;
function cue(index){
  const [,open,close,lunch]=cast[person.value];
  minute=mod([open+60,lunch,close,close+5,close+10,open-6][index]);
  segment=0;elapsed=0;lastPanel='';
}
function choose(){
  const id=person.value;
  art('room');art('empty');art('door-sleep');
  if(!warmed.has(id)){
    warmed.set(id,'loading');
    prepareResident(cast[id][4]).then(ok=>{
      warmed.set(id,ok?'ready':'fallback');
      if(!ok){walk(id);art(id+'-sleep')}
    }).catch(()=>{warmed.set(id,'fallback');walk(id);art(id+'-sleep')});
  }
  picture(portraitURL(id,'smile'));picture(portraitURL(id,'serious'));
}
function setPlay(on){
  moving=on;play.textContent=on?'暫停':'播放';
  play.setAttribute('aria-label',on?'暫停動畫':'播放動畫');
}
choose();cue(Math.max(0,starts.indexOf(query.get('scene'))));setPlay(moving);
person.addEventListener('change',()=>{
  const link=new URL(location.href);link.searchParams.set('npc',person.value);
  history.replaceState(null,'',link);choose();cue(0);
});
buttons.forEach((btn,i)=>btn.addEventListener('click',()=>{cue(i);setPlay(true)}));
play.addEventListener('click',()=>setPlay(!moving));
slider.addEventListener('input',()=>{setPlay(false);minute=Number(slider.value);segment=0;elapsed=minute*1000});
function panels(id,p){
  const key=id+'/'+p.action;
  if(key!==lastPanel){
    lastPanel=key;
    const action=p.action;
    $('#face').src=portraitURL(id,['work','lock'].includes(action)?'serious':'smile');
    $('#who').textContent=cast[id][0];
    $('#action').textContent=p.label;
    $('#quote').textContent=action==='work'?voices[id]:lines[action];
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(starts[i]===action)));
  }
  const now=timeLabel(minute);
  if($('#hour').textContent!==now){$('#hour').textContent=now;slider.setAttribute('aria-valuetext',now)}
  if(!slider.matches(':active'))slider.value=minute;
}
function shade(x,y,w){
  ctx.save();ctx.fillStyle='#30170666';ctx.beginPath();ctx.ellipse(x,y,w,16,0,0,2*Math.PI);ctx.fill();ctx.restore();
}
function lamp(x,y,r,alpha){
  const g=ctx.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,'rgba(255,181,59,'+alpha+')');g.addColorStop(1,'#fcab4300');
  ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
}
// Each waypoint is an orthogonal edge on the room floor, measured in canvas pixels.
export function nightPath(u){
  if(u<.37)return [587-305*ease(u/.37),590,'left'];
  if(u<.62)return [282,590-169*ease((u-.37)/.25),'up'];
  if(u<1)return [282+58*ease((u-.62)/.23),421,u<.83?'up':'left'];
  if(u<1.24)return [340,421+176*ease((u-1)/.24),'down'];
  if(u<1.87)return [340+653*ease((u-1.24)/.63),597,'right'];
  return [993,597,'down'];
}
function body(im,x,feet,h){
  const w=h*im.width/im.height;
  ctx.drawImage(im,x-w*.5,feet-h,w,h)
}
function inhabitant(id,u,reverse,t,empty){
  const [x,y,facing]=nightPath(u),asset=cast[id][4];
  const dir=reverse?{left:'right',up:'down',right:'left',down:'up'}[facing]:facing;
  const walking=u<.61||u>1&&u<1.84;
  const tuck=empty?ease((u-1.78)/.19):0;
  const heading=tuck>.22?0:{down:0,left:1,up:2,right:3}[dir];
  const action=tuck>.67?'doze':walking?'walk':u>.79&&u<1?'focus':'idle';
  const im=poseImage(asset,heading,action,t);
  if(!im)return;
  // Only the body passes behind the quilt. The carved bed, pillow, room and
  // hinged door retain their original art and their own room coordinates.
  const height=248+({97:77,99:39,98:42,124:41,132:44,135:43,183:22}[asset]||37)*tuck;
  const breathing=tuck*Math.sin(t*Math.PI*.5)*1.55;
  const top=(y-248)*(1-tuck)+(365+breathing)*tuck;
  if(tuck<.92)shade(x,y,65*(1-tuck));
  ctx.save();
  if(tuck>0){
    const side=142-78*tuck,bottom=618-6*tuck;
    ctx.beginPath();ctx.rect(x-side,329,side*2,bottom-329);ctx.clip();
    ctx.translate(x,top+53);ctx.rotate(-.045*tuck);ctx.translate(-x,-top-53)
  }
  body(im,x,top+height,height);
  ctx.restore();
  if(tuck>0){
    const edge=607-149*tuck+breathing;
    ctx.save();ctx.beginPath();ctx.moveTo(912,edge+19);
    ctx.quadraticCurveTo(994,edge-15,1074,edge+19);
    ctx.lineTo(1074,620);ctx.lineTo(912,620);ctx.closePath();ctx.clip();
    ctx.drawImage(empty,912,332+breathing,162,286);ctx.restore()
  }
}
function door(u,night){
  const panel=art('door-sleep');
  if(!panel)return;
  const turn=ease((u-.62)/.22),width=27+116*turn;
  ctx.drawImage(panel,353-width,75,width,245);
  if(night&&u>.80){
    const bolt=ease((u-.80)/.17);
    ctx.save();ctx.translate(231,235);ctx.strokeStyle='#ecc273';ctx.fillStyle='#965522';ctx.lineWidth=5;
    ctx.beginPath();ctx.arc(0,-9-8*(1-bolt),9,Math.PI,Math.PI*2);ctx.stroke();
    ctx.fillRect(-14,-9,28,21);ctx.strokeRect(-14,-9,28,21);
    ctx.beginPath();ctx.arc(0,1,3,0,Math.PI*2);ctx.fillStyle='#301d12';ctx.fill();ctx.restore();
  }
}
function draw(id,p){
  const room=art('room');if(!room)return;
  const t=Math.floor(elapsed*fps/1000+1e-6)/fps;
  const night=p.closed;
  const reverse=p.action==='wake';
  const u=reverse?2-p.progress*2:p.action==='lock'?p.progress:p.action==='bed'?1+p.progress:night?2:0;
  ctx.drawImage(room,0,0,1200,750);
  door(u,night);
  const empty=art('empty'),fallback=warmed.get(id)==='fallback';
  const tucked=u>1.89;
  const bedArt=tucked&&fallback?art(id+'-sleep')||empty:empty;
  shade(992,616,94);
  if(bedArt)ctx.drawImage(bedArt,912,332,162,286);
  if(night){
    if(fallback&&!tucked){
      const [x,y,dir]=nightPath(u),sheet=walk(id);
      if(sheet)drawNpc(ctx,id,sheet,x-100,y-188,200,dir,t*1000,cast[id][1]+60,true);
    }else if(!fallback)inhabitant(id,u,reverse,t,empty);
  }else{
    const im=poseImage(cast[id][4],0,p.action,t);
    shade(587,590,85);
    if(im)body(im,587,590,p.action==='eat'?288:258);
    else if(fallback)drawNpc(ctx,id,walk(id),487,402,200,'down',t*1000,minute,false);
  }
  const dark=.08+.48*ease(u/2)+.06*Math.sin(minute/1440*2*Math.PI+2);
  ctx.fillStyle='rgba(16,26,64,'+dark+')';ctx.fillRect(0,0,1200,750);
  ctx.save();ctx.globalCompositeOperation='screen';
  lamp(1123,148,208+8*Math.sin(3*t),.44);lamp(80,279,134+6*Math.sin(5*t),.34);
  if(night)lamp(990,428,170,.19);
  ctx.restore();
  if(tucked){
    ctx.save();ctx.font='bold 24px serif';ctx.fillStyle='#f7e4ad';ctx.strokeStyle='#4d321b';ctx.lineWidth=4;
    for(let j=0;j<3;j++){
      const age=(t*.28+j/3)%1;ctx.globalAlpha=Math.sin(age*Math.PI);
      const x=1055+42*age,y=395-76*age;
      ctx.strokeText('z',x,y);ctx.fillText('z',x,y);
    }
    ctx.restore();
  }
}
let drawn=-1;
function loop(now){
  const dt=Math.min(80,now-last);last=now;
  const id=person.value;
  if(moving&&!document.hidden){
    const p=npcPose(id,minute);
    elapsed+=dt;segment+=dt;minute=mod(minute+dt/1000);
    if(segment>6200&&['work','idle','eat','sleep'].includes(p.action))cue(p.action==='sleep'?5:p.action==='eat'?2:1);
    else if(npcPose(id,minute).action!==p.action)segment=0;
  }
  const p=npcPose(id,minute);
  panels(id,p);
  // Poll while paused only to resolve newly selected image files.
  const frame=Math.floor(now*fps/1000);
  if(frame!==drawn){draw(id,p);drawn=frame}
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
