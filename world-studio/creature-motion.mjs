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
const versions={'001':38,'002':39,'003':46,'004':39,'005':40,'006':40,'007':41};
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
  const pace=p.pace/1000, duration=({idle:3.5,walk:pace,run:pace/1.55,follow:pace*2,fly:pace,swim:pace*1.6,mount:pace,skill:p.skill.duration,attack:1.07+p.weight*.14,hurt:.8,happy:1.7,sleep:3.6,duel:p.skill.duration+(rival?.skill.duration||0)})[act];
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
export async function prepare(p,act,d,load,size=sizeFor(p.id),custom=false){
  const dir=directions[d],held=keepOriginal(p.id),v=refineView(p,globalThis.BantuRig.choose(p,dir)),version=held||custom&&act==='mount'?null:original(p.id,act);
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
  if(act==='follow')art.leader=await Promise.all([1,4,2,5].map(i=>read('/character-studio/frames/player-'+d+'-'+i+'.webp')));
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
function eyelids(c,R,blink,happy){
  if(blink<.1)return;
  if(!R.eyes){const source=R.original.getContext('2d');R.eyes=(R.v.eyes||[]).map(([u,v])=>{
    let x=u*R.W,y=v*R.H,r=R.W*.014,rgba=source.getImageData(Math.round(x),Math.round(y-r*2.3),1,1).data;
    return {x,y,r,color:'rgb('+[...rgba].slice(0,3).join(',')+')',visible:rgba[3]>160}
  })}
  for(let {x,y,r,color,visible} of R.eyes){if(!visible)continue;c.save();c.globalAlpha*=blink;oval(c,x,y,r*1.32,r,color,1);c.strokeStyle='#473931';c.lineWidth=R.W*.0037;c.beginPath();c.moveTo(x-r,y);c.quadraticCurveTo(x,y+(happy?-.82:.63)*r,x+r,y);c.stroke();c.restore()}
}
function body(c,a,mode,u,x,y,scale,opts={}){
  if(specialActor(a)&&drawStage(c,a,mode,u,x,y,scale,opts))return;
  const {p,d,v,rig:R,frames}=a,[dx,dy]=vectors[d],fast=mode==='run',move=['walk','run','follow','mount','fly','swim'].includes(mode);
  const flight=mode==='fly'||p.gait==='飛行'&&mode!=='sleep',water=mode==='swim'||p.gait==='洄游',float=p.gait==='浮游';
  const jumping=p.gait==='跳躍'&&move, heavy=p.gait==='重踏', stride=mode==='follow'?2:1,theta=u*TAU*stride;
  const start=mode==='skill'?p.skill.release:.29,thrust=['attack','skill'].includes(mode)?progress(u,.14,start,start+.09,.8):0;
  const wind=mode==='hurt'?progress(u,0,.13,.18,.76):0,hover=flight||float||water;
  // A quick downstroke lifts the torso just after the wings reverse.
  const soaring=mode==='fly',beat=theta+.32*sin(theta+.3),bank=soaring?sin(beat-.58):0;
  const coiling=['attack','skill'].includes(mode)?progress(u,0,start*.69,start*.83,start+.01):0;
  const release=mode==='skill'?progress(u,start-.024,start+.035,start+.054,start+.17):0;
  // Smooth support and recovery phases. The body peaks after foot contact,
  // while ears and tail follow a little later, especially for heavier builds.
  const foot=sin(theta-.23),rise=foot*foot;
  const lift=soaring?.101+.044*bank:flight?.054+.017*sin(beat-.35):float?.052+.022*sin(theta):water?.012+.012*sin(theta):jumping?.11*(1-cos(theta))*.5:mode==='happy'?.055*rise:move?(fast?.034:heavy?.008:.014)*rise:0;
  const lean=(move?(water?.044:fast?.025:.011)*sin(theta):0)+dx*(thrust*.073-wind*.12-coiling*.065+bank*.059)+soaring*.015*cos(beat)+(mode==='happy'?.033*sin(theta*2):0);
  // Weight transfer continues through recovery, quiet holds and sleep.
  // The ribs expand as the shoulders settle slightly toward the resting foot.
  const rest=mode==='sleep',calm=rest||mode==='idle';
  const breathe=sin(theta-.3), settle=cos(theta-.25)+.24*sin(theta*2);
  const sway=(calm?rest?.005:.009:move?.0027:.006)*settle;
  const px=x+sway*scale+(water||float?cos(theta)*scale*.018:move&&!flight?sin(theta-.35)*scale*(d%2?.003:.011):0)+dx*(.026*bank-wind*.08)*scale,py=y-(lift+.035*thrust+.03*wind)*scale-dy*wind*scale*.05;
  if(soaring&&opts.fx!==false){
    for(let i=0;i<6;i++){
      const side=i%2?1:-1,t=(u+i*.173)%1,lateral=side*(.19+.028*i),trail=(t-.46)*scale;
      const wx=px+dy*lateral*scale-dx*trail,wy=py-.37*scale+dx*lateral*scale*.75-dy*trail*.51;
      c.save();c.globalAlpha*=sin(PI*t)**2*.57;c.strokeStyle='#edfffa';c.lineWidth=1.3+i*.19;c.lineCap='round';
      c.beginPath();c.moveTo(wx,wy);c.quadraticCurveTo(wx-dx*18+dy*side*4,wy-dy*14+dx*side*4,wx-dx*36,wy-dy*28);c.stroke();c.restore()
    }
  }
  if(!opts.transparent)oval(c,x,y,scale*(.20-lift*.28),scale*.037,'#283722',.28-lift*.8);
  c.save();c.translate(px,py);c.rotate(lean+sway*.75);
  c.scale(1+.036*coiling-.016*release-(rest?.011:.004)*breathe,1-.075*coiling+.029*release+.004*breathe);
  if(frames){
    const step=(u*stride+.125)%1*4,index=[0,1,2,1][Math.floor(step)];
    const ankle=sin(theta*2-.33),roll=cos(theta-.3);
    c.translate(scale*(d%2?.005:.011)*roll,scale*.009*ankle);
    c.rotate(.015*sin(theta-.62));c.scale(1-.008*ankle,1+.014*ankle);
    c.drawImage(frames[index],-scale/2,-scale*.891,scale,scale);c.restore();return
  }
  const breath=1+(mode==='sleep'?.024:move?.004:.01)*sin(theta);
  c.scale(scale/R.W*(v.flip?-1:1),scale/R.H*breath);c.translate(-R.W/2,-R.H*v.bounds[3]);
  const limb=(part,index)=>{
    let {kind,px,py,l,t,img,phase}=part,side=px<R.W*.5?-1:1,angle=0,translate=0;
    const a=theta+phase+(p.anatomy.arthropod?index*.37:0);
    if(kind==='leg'&&move&&!hover){
      const bend=max(0,cos(a)),swing=bend*bend*(3-2*bend);
      const reach=fast?.34:heavy?.16:.21,off=jumping?.45*sin(theta):sin(a+.11*sin(a*2));
      angle=off*reach*(d%2?1:.43)*(v.flip?-1:1);
      translate=-swing*(fast?.043:.028)*R.H;
      // Keep a load-bearing foot close to the floor instead of lifting both.
      if(!jumping)translate+=(1-swing)*lift*R.H*.58;
    }else if(kind==='leg'&&soaring){
      angle=(d%2?.27:side*.14)+.07*bank;translate=-R.H*(.031+.013*bank)
    }else if(kind==='wing'){
      angle=side*(soaring?.31*sin(beat-.15)+.049*sin(beat*2):flight?.078*sin(beat-.13):(.043+.04*thrust)*sin(theta));
      angle+=side*(release*.13-coiling*.06);
    }else if(kind==='fin')angle=side*sin(theta-.54)*(water?.24:.1);
    else if(kind==='ear')angle=(mode==='sleep'?.11:.037*sin(theta*2+side*.24-.55)+.026*sin(theta-.4)+.08*thrust)*side;
    else if(kind==='tail')angle=sin(theta-.78)*(mode==='happy'?.31:water?.24:fast?.19:.13);
    c.save();c.translate(px,py+translate*(part.lift??1));c.rotate(angle*(part.gain??1));c.drawImage(img,l-px,t-py);c.restore()
  };
  if(a.rider)renderRider(c,a,{theta,lean},opts.offset||[0,0],false,false);
  R.parts.forEach((part,i)=>{if(['tail','wing','fin'].includes(part.kind))limb(part,i)});
  c.drawImage(R.body,0,0);
  R.parts.forEach((part,i)=>{if(['leg','ear'].includes(part.kind))limb(part,i)});
  eyelids(c,R,mode==='sleep'?1:mode==='happy'?.84:mode==='idle'?progress(u,.68,.699,.71,.75):0,mode==='happy');
  if(a.rider)renderRider(c,a,{theta,lean},opts.offset||[0,0],opts.pin,true);
  c.restore();
  if(mode==='hurt')glow(c,px,py-.34*scale,scale*.27,'#ff916d',wind*.59);
  if(water&&move)for(let i=0;i<5;i++){let q=(u+i/5)%1;let ox=px+cos(i*3)*scale*.26-dx*q*scale*.22;oval(c,ox,py-scale*(.06+q*.26),2+q*2,2+q*2,'#d4f7fc',sin(PI*q)*.85)}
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
  const drawDef=()=>{if(pair)body(c,def,impact>0?'hurt':'idle',clamp((t-hit)/(.98-hit)),tx+ux*impact*12,ty+uy*impact*10,defSize,opts)};
  if(uy>0){drawAtt();drawDef()}else{drawDef();drawAtt()}
  if(opts.fx!==false)cast(c,att.p,t,[ax,ay-size*.40],[tx,ty-(pair?defSize*.39:58)],normal)
}
export function render(c,art,u,opts={}){
  const {act,p,d}=art,[dx,dy]=vectors[d];u=clamp(u,0,1-1e-7);
  c.save();c.scale(c.canvas.width/512,c.canvas.height/448);
  if(['duel','attack','skill'].includes(act))fight(c,art,opts.rival,u,opts);
  else if(act==='follow'){
    const back=dy<0, leader=art.leader[Math.floor(u*8)%4];
    const size=clamp(art.size.height/1.70*155,53,166),distance=clamp(86+art.size.followDistance*5,92,126);
    const human=()=>{const x=256+dx*distance+dy*sin(u*TAU*2)*1.5,y=281+dy*84-3.2*sin(u*TAU*2-.16)**2,h=158,w=h*leader.width/leader.height;if(!opts.transparent)oval(c,x,y,24,6,'#263929',.26);c.drawImage(leader,x-w*.5,y-h,w,h)};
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
