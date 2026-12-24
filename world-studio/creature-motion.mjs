import {starter} from '../v52/pet-performance.mjs';
import {drawCel51} from '../v51/cels.mjs';
import {anatomy} from './creature-anatomy.mjs';
import {drawStage,specialActor} from './creature-stage.mjs';
import {flightPose} from './creature-flight.mjs';
import {loadImage} from '../v45/creatures.mjs';
export {specialActor,renderCombat} from './creature-stage.mjs';
import {keepOriginal,originalRig,singleSprite,hasDesign,designedRig} from '../v45/creatures.mjs';
import {refineView} from './creature-joints.mjs';
import {sizeFor} from '../companions/sizes-v40.mjs';
import {cast,timing,clamp,progress,ramp,glow} from './creature-effects.mjs';
const {sin,cos,PI,abs,max,min}=Math, TAU=2*PI;
export const directions=['S','W','N','E'], vectors=[[0,1],[-1,0],[0,-1],[1,0]];
const versions={'001':38,'002':39,'003':48,'004':39,'005':40,'006':40,'007':41};
export const original=(id,action)=>versions[id] && (id==='003'?action==='fly':id==='006'?action==='mount':['walk','follow'].includes(action))?versions[id]:null;
export const rideable=(p,size)=>p.id!=='003'&&p.ride==='乘背'&&Array.isArray(p.seat)&&size.length>=1.45&&size.height>=.8&&size.width>=.5;
export function actions(p,s=sizeFor(p.id)){
  const a=[['idle','待機與呼吸'],['walk','行走'],['run','奔跑'],['follow','跟隨旅人'],['attack','普通攻擊・'+p.attack],['skill','專屬技能・'+p.skill.name],['duel','雙方互鬥'],['hurt','受擊'],['happy','開心'],['sleep','睡眠']];
  if(p.anatomy.wings||p.gait==='飛行')a.push(['fly','飛行']);
  if(p.anatomy.fins||p.gait==='洄游')a.push(['swim','游泳']);
  if(rideable(p,s))a.push(['mount','騎乘']);
  return a
}
export const frameCount=seconds=>Math.min(200,Math.max(96,Math.ceil(seconds*60)));
export function plan(p,act,rival){
  if(p.id==='003'&&act==='fly')return {duration:3.2,frames:64,events:Array.from({length:8},(_,i)=>({time:(40*i+12)/100,cue:'fly',id:p.id}))};
  const pace=p.pace/1000, duration=({idle:3.5,walk:pace,run:pace/1.55,follow:pace*2,fly:pace,swim:pace*1.6,mount:pace,skill:p.skill.duration,attack:1.07+p.weight*.14,hurt:.8,happy:1.85,sleep:3.6,duel:p.skill.duration+(rival?.skill.duration||0)})[act];
  const events=[];
  const add=(time,cue,id=p.id)=>events.push({time:+time.toFixed(4),cue,id});
  function volley(a,base){const t=timing(a);add(base+t.release*t.duration,'skill',a.id);if(a.skill.type!=='ward')add(base+t.hit*t.duration,'hit',a.id)}
  if(act==='skill'||act==='duel'){volley(p,0);if(act==='duel')volley(rival,p.skill.duration)}
  else if(act==='attack')add(duration*.49,'hit');
  else if(act==='hurt')add(.03,'hit');
  else if(['walk','run','mount','follow','fly','swim'].includes(act)){
    const n=act==='follow'?4:2;for(let i=0;i<n;i++)add((i+.15)*duration/n,act==='fly'||p.gait==='飛行'?'fly':act==='swim'||p.gait==='洄游'?'water':act==='mount'?'mount':'walk')
  }
  return {duration:+duration.toFixed(4),frames:frameCount(duration),events}
}
// The same traveller as the field. Keep one source image and four cropped
// views so switching species never rebuilds a duplicate hero sprite sheet.
const leaders=new Map();
let traveller;
function followLeader(d){
 if(!leaders.has(d))leaders.set(d,Promise.all([
  import('../v44/world.mjs'),
  traveller??=loadImage(new URL('../assets/scenes/hero_m_traveler.webp',import.meta.url).href)
 ]).then(([{hero},im])=>{
  const tile=document.createElement('canvas');tile.width=tile.height=256;
  tile.getContext('2d').drawImage(im,0,[0,1,3,2][d]*256,256,256,0,0,256,256);
  return (c,x,y,u,ms)=>hero(c,tile,{gender:'boy',outfit:'traveler'},x,y,108,['down','left','up','right'][d],true,u*4%1,Math.floor(u*4)%2,false,ms,{action:'walk',progress:u})
 }).catch(e=>{leaders.delete(d);traveller=null;throw e}));
 return leaders.get(d)
}
export async function prepare(p,act,d,load,size=sizeFor(p.id),custom=false){
  const dir=directions[d],held=keepOriginal(p.id),v=refineView(p,globalThis.BantuRig.choose(p,dir)),version=held||starter(p.id)||custom&&act==='mount'?null:original(p.id,act);
  const read=async path=>singleSprite(await load(path));
  const art={p,act,d,dir,size,version,v};
  if(version&&p.id==='003'&&act==='fly'){
    art.flight=await flightPose(d,loadImage);
    art.v={...art.v,mirror:false,flip:false,requested:dir,key:dir};art.version=version
  }else if(version){
    art.frames=await Promise.all([0,1,2].map(f=>read('/companions/poses-v'+version+'/'+p.id+'-'+d+'-'+f+'.webp')));
  }else{
    if(held){
      const original=await originalRig(p,dir);
      art.v=original.v;art.rig=original.R;art.retained=true
    }else if(hasDesign(p.id)){
      const revised=await designedRig(p,dir);
      art.v=revised.v;art.rig=revised.R;art.redesigned=true
    }else art.rig=globalThis.BantuRig.layer(await read('/companions/'+v.file),v);
    if(act==='mount'){
      art.rider=await read(d%2?'/companions/rider.webp':'/companions/angles/rider-'+dir+'.webp');
      const R=art.rig;
      // Estimate the top of the back locally. A median across the saddle width
      // ignores thin hairs, horns and isolated light speckles in the alpha channel.
      let [sx,sy]=art.v.seat;
      if(d===0&&art.v.eyes.length===2)sx=.38*sx+.62*(art.v.eyes[0][0]+art.v.eyes[1][0])/2;
      const data=R.original.getContext('2d').getImageData(0,0,R.W,R.H).data;
      const tops=[];
      for(let i=-5;i<=5;i++){let x=Math.round((sx+i*.012)*R.W);for(let y=0;y<R.H;y++)if(data[(y*R.W+x)*4+3]>165){tops.push(y/R.H);break}}
      tops.sort((a,b)=>a-b);let b=tops[Math.floor(tops.length/2)]??sy;
      sy=d===0?Math.min(sy,b+.115):d===2?Math.min(sy,b+.17):clamp(b+.024,art.v.bounds[1]+.035,sy+.04);
      art.anchor=[sx,sy]
    }
  }
  if(act==='follow')art.leader=await followLeader(d);
  return art
}
function oval(c,x,y,w,h,color,a){
  c.save();c.globalAlpha*=clamp(a);c.fillStyle=color;c.beginPath();c.ellipse(x,y,max(.01,w),max(.01,h),0,0,TAU);c.fill();c.restore()
}
function seat(art,offset){
  let [x,y]=art.anchor||art.v.seat;
  if(art.d===3)x=1-x;
  return [clamp(x+offset[0],.12,.88),clamp(y+offset[1],.15,.72)]
}
export function seatPoint(art,offset=[0,0]){return seat(art,offset).map(n=>+n.toFixed(4))}
function renderRider(c,a,pose,offset,pin,front){
  const {rider:im,v,size,d,rig:R}=a;if(!im)return;
  const [sx,sy]=seat(a,offset),x=(v.flip?1-sx:sx)*R.W, y=sy*R.H;
  const riderH=clamp((v.bounds[3]-v.bounds[1])*1.14/size.height,.11,.86)*R.H, h=riderH/(d%2?1:.87),w=im.width*h/im.height;
  c.save();c.translate(x,y);if(v.flip)c.scale(-1,1);if(d===3)c.scale(-1,1);
  c.rotate(-pose.lean*.55+sin(pose.theta)*.011);
  if(front){
    // Facing south keeps the torso behind the neck and brings the rider's stirrups in front.
    if(d===0){c.beginPath();c.rect(-w*.48,0,w*.34,h*.34);c.rect(w*.14,0,w*.34,h*.34);c.clip()}
    c.drawImage(im,-w/2,-h*.682,w,h)
  }else if(d===0)c.drawImage(im,-w/2,-h*.682,w,h);
  if(front&&pin){c.restore();c.save();c.translate(x,y);c.strokeStyle='#ffe493';c.lineWidth=3;c.beginPath();c.arc(0,0,9,0,TAU);c.stroke();c.beginPath();c.moveTo(-15,0);c.lineTo(15,0);c.moveTo(0,-15);c.lineTo(0,15);c.stroke()}
  c.restore()
}
function body(c,a,mode,u,x,y,scale,opts={}){
  if(drawCel51(c,'pet',a.p.id,mode,a.d,u,x,y,scale))return;
  if(specialActor(a)&&drawStage(c,a,mode,u,x,y,scale,opts))return;
  const theta=u*TAU,lean=.014*sin(theta-.2);
  const rider=a.rider?(front,dx,dy)=>{
    c.save();c.translate(dx,dy);renderRider(c,a,{theta,lean},opts.offset||[0,0],front&&opts.pin,front);c.restore()
  }:null;
  anatomy(c,a,mode,u,x,y,scale,{...opts,rider});
  if(opts.fx===false)return;
  if(mode==='hurt')glow(c,x,y-.34*scale,scale*.27,'#ff916d',progress(u,0,.13,.18,.76)*.57);
  if(mode==='swim')for(let i=0;i<5;i++){
    let q=(u+i/5)%1,ox=x+cos(i*3)*scale*.26-vectors[a.d][0]*q*scale*.22;
    oval(c,ox,y-scale*(.06+q*.26),2+q*2,2+q*2,'#d4f7fc',sin(PI*q)*.85)
  }
}
function fight(c,a,rival,u,opts){
  const {p,d,act}=a,[dx,dy]=vectors[d],pair=act==='duel',normal=act==='attack';
  const split=pair?p.skill.duration/(p.skill.duration+rival.p.skill.duration):1;
  const reply=pair&&u>=split,att=reply?rival:a,def=reply?a:rival,t=reply?(u-split)/(1-split):u/split;
  const timingCue=timing(att.p),hit=normal?.49:timingCue.hit,ward=!normal&&att.p.skill.type==='ward',st=normal||att.p.skill.type==='strike';
  const direction=reply?-1:1,ux=dx*direction,uy=dy*direction;
  const style=normal?att.p.attack:att.p.skill.type,release=normal?.29:timingCue.release;
  const charge=progress(t,.03,release*.65,release*.79,release+.02),burst=progress(t,release-.01,release+.043,hit-.018,.85);
  const advance=progress(t,release*.78,hit-.01,hit+.035,.90);
  let surge=st?advance*98:burst*12,lift=st?advance*13:0;
  switch(style){
    case '俯衝':lift=17*charge+11*advance;surge=106*advance;break;
    case '飛撲':lift=22*progress(t,.24,.42,.49,.78);surge=112*advance;break;
    case '連擊':surge=advance*(92+10*cos(36*(t-hit)));break;
    case '突刺':surge=112*advance;break;
    case '震地':surge=advance*38;lift=19*progress(t,.13,.29,.34,hit);break;
    case '浪擊':surge=advance*58;lift=8*sin(advance*PI);break;
    case '遠射':case 'beam':surge=-11*burst;break;
    case 'ward':surge=0;lift=7*burst;break;
    case 'vortex':lift=11*burst;surge=sin(burst*PI)*10;break;
    case 'field':lift=12*charge;surge=6*burst;break;
    case 'volley':surge=burst*8*cos(t*att.p.skill.charges*TAU);break;
  }
  surge-=10*charge;
  const impact=ward?0:progress(t,hit-.01,hit+.055,hit+.095,.94);
  const spreadX=pair?122:98,spreadY=pair?80:72;
  const sx=256-ux*spreadX,sy=280-uy*spreadY,tx=256+ux*spreadX,ty=280+uy*spreadY;
  const ax=sx+ux*surge,ay=sy+uy*surge*.704-lift;
  const size=pair?clamp(143*Math.pow(att.size.height/def.size.height,.11),93,155):160,defSize=pair?clamp(143*Math.pow(def.size.height/att.size.height,.11),93,155):0;
  const drawAtt=()=>body(c,att,normal?'attack':'skill',t,ax,ay,size,opts);
  const drawDef=()=>{if(pair)body(c,def,impact>0?'hurt':'idle',impact>0?clamp((t-hit)/(.98-hit)):t,tx+ux*impact*12,ty+uy*impact*10,defSize,opts)};
  if(uy>0){drawAtt();drawDef()}else{drawDef();drawAtt()}
  if(opts.fx!==false)cast(c,att.p,t,[ax,ay-size*.40],[tx,ty-(pair?defSize*.39:58)],normal)
}
export function render(c,art,u,opts={}){
  const {act,p,d}=art,[dx,dy]=vectors[d];u=clamp(u,0,1-1e-7);
  c.save();c.scale(c.canvas.width/512,c.canvas.height/448);
  if(act==='duel'&&drawCel51(c,'pet',p.id,act,d,u,256,363,333)){c.restore();return}
  if(['duel','attack','skill'].includes(act))fight(c,art,opts.rival,u,opts);
  else if(act==='follow'){
    const back=dy<0;
    const size=clamp(art.size.height/1.70*155,53,166),distance=clamp(86+art.size.followDistance*5,92,126);
    const human=()=>{
     const x=256+dx*distance+dy*sin(u*TAU*2)*1.5,y=281+dy*84;
     if(!opts.transparent)oval(c,x,y,24,6,'#263929',.26);
     art.leader(c,x,y,u,u*2*p.pace)
    };
    // Pace varies gently over the full pursuit cycle: the companion trails
    // during the first stride, then catches up during the return stride.
    const lag=4.6*sin(u*TAU-.48),drift=1.85*cos(u*TAU+.32);
    const friend=()=>body(c,art,act,u,256-dx*(distance+lag)+dy*drift,281-dy*(84+lag)-dx*drift,size,opts);
    if(back){human();friend()}else{friend();human()}
  }else{
    let scale=act==='mount'?(art.frames?337:208):act==='fly'||p.gait==='飛行'?301:333;
    body(c,art,act,u,256,363,scale,opts)
  }
  c.restore()
}
