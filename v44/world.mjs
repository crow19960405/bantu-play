import * as C45 from '../v45/creatures.mjs';
import './assets.mjs';
// Render-only, in the original game's map projection. No player state or storage is written.
const PI=Math.PI, tau=2*PI, {sin,cos,abs,max,min}=Math;
const clamp=(x,a=0,b=1)=>max(a,min(b,x)), smooth=v=>(v=clamp(v),v*v*(3-2*v));
const range=(a,b,x)=>smooth((x-a)/(b-a));
const dirs={left:'W',right:'E',up:'N',down:'S'};
const reduce=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
export const HEIGHT=1.28, gaitSamples=64;
function oval(c,x,y,rx,ry,color,r=0){
 c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,r,0,tau);c.fill();
}
function line(c,x,y,a,b,width,color){
 c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()
}
function rod(c,x,y,a,b,w,tone,light,dark='#553a2b'){
 line(c,x,y,a,b,w+2.9,dark);line(c,x,y,a,b,w,tone);
 line(c,x-w*.18,y,a-w*.18,b,w*.25,light)
}
const ink='#563d2c';
const uniform={
 traveler:['#987455','#b49773','#efe3ce','#fff6e2',181,195],
 strawhat:['#405b70','#6a849b','#f8ead3','#fff9eb',183,201],
 cloak:['#4b493b','#73634b','#475134','#74814b',187,209],
 vest:['#575046','#726656','#ebddc9','#fff9e5',182,201]
};
// The painted face, hair, headwear and clothing retain their original tint. Limbs are
// articulated in local 256 px model coordinates. Each leg has a separate support
// and recovery phase. Solve the knee from the hip and ankle on every frame.

// Each clip has a separate support and recovery track. The period wraps
// continuously, including the last sample back to heel contact.
const steps45=[false,true].map(run=>Array.from({length:gaitSamples},(_,i)=>{
 const t=i/gaitSamples,support=run?.36:.525;
 const u=clamp(t/support),v=clamp((t-support)/(1-support));
 const contact=1-2*smooth(u)+2*smooth(v);
 const lift=sin(PI*v)**2;
 return {x:(run?35:26)*contact,lift:(run?21:12.5)*lift,
  toe:(run?.61:.36)*lift*cos(PI*v),swing:contact,weight:sin(PI*u)**2}
}));
export function gait(phase,side,run){
 const f=(((phase+(side<0?.5:0))%1)+1)%1;
 const table=steps45[run?1:0],frame=f*gaitSamples,i=Math.floor(frame),s=frame-i;
 const a=table[i],b=table[(i+1)%gaitSamples],mix=k=>a[k]+(b[k]-a[k])*s;
 return {x:mix('x'),lift:mix('lift'),toe:mix('toe'),swing:mix('swing'),
  weight:mix('weight'),plant:f<(run?.36:.525)}
}
const sleeves45={cream:['#e8cfae','#fff1d6'],moss:['#bfc19d','#f3ead4'],rose:['#e8c4b5','#ffebd7'],clay:['#e5baa0','#ffe7ce'],navy:['#b1bbc2','#f9ecdd'],gold:['#e6c898','#fff0cb']};
const leg45={traveler:['#956f52','#ac896a'],cloak:['#494439','#686049'],strawhat:['#3d5468','#688096'],vest:['#524b43','#6c6255']};
function leg(c,hip,h,foot,bottom,sign,side,k,mounted,palette,skirt,amp,outfit,far) {
 const skin=skirt||outfit==='vest',shin=skin?'#efc29b':leg45[outfit]?.[0]||palette[0],lit=skin?'#ffddb2':leg45[outfit]?.[1]||palette[1];
 const boot=skirt?18:15,dx=foot-hip,dy=bottom-boot-h,d=max(1,Math.hypot(dx,dy));
 const bend=Math.sqrt(max(0,27**2-d*d*.25))*(mounted?.92:.39+.29*amp);
 const kx=(hip+foot)*.5+(sign||side*.14)*bend*dy/d;
 const ky=(h+bottom-boot)*.5-(sign||side*.14)*bend*dx/d;
 const width=skirt?15:17;
 c.save();
 // Paint one contour for both segments so the knee never resembles a hinge.
 for(const [ink,z] of [['#593e30',2.7],[shin,0]]){
  line(c,hip,h,kx,ky,width+z,ink);line(c,kx,ky,foot,bottom-boot,width-1+z,ink);
 }
 line(c,kx-width*.18,ky+1,foot-width*.18,bottom-boot-1,3,lit);
 if(outfit==='vest'&&!skirt)rod(c,hip,h,kx,ky-1,18,'#51483d','#71645a');
 if(!skin)line(c,foot-6,bottom-boot-3,foot+6,bottom-boot-3,2.4,lit);
 c.translate(foot,bottom-boot);c.rotate(-sign*k.toe*amp);
 const toe=sign||side*.2;
 rod(c,0,0,toe*1.4,boot-6,15,'#62432f','#956944','#3b281f');
 line(c,-7,0,7,0,3,'#80593e');
 oval(c,toe*4,boot-5,10+abs(sign)*3,5.4,'#38261e');
 oval(c,toe*4,boot-6,9+abs(sign)*3,4.2,'#715038');
 line(c,toe*5-4,boot-8,toe*5+3,boot-8,1.6,'#ac7d58');
 if(far){c.fillStyle='#2f231e33';oval(c,toe*4,boot-6,9+abs(sign)*3,4.2,'#3221174d')}
 c.restore()
}
function arm(c,shoulder,y,s,sign,k,amp,run,palette,ride){
 const reach=ride?sign*20:sign*k.x*amp*.79;
 const ex=shoulder+(sign?-reach*.54:s*(6+amp*(2+2*k.swing))),ey=y+20-abs(reach)*.11;
 const hx=ride?shoulder+sign*23:ex+(sign?sign*(run?11:3)*amp-reach*.52:s*1.6);
 const hy=ride?y+29:ey+18-(sign&&run?9*amp:0)-abs(reach)*.15-(sign?0:(1+k.swing)*amp*(run?7.8:4.6));
 const tone=palette[2],light=palette[3];
 // The rear arm is shaded by the torso. Stagger the hand, cuff, and
 // highlight to give the wrist a small follow-through at direction changes.
 const rear=sign&&s<0;
 line(c,shoulder,y,ex,ey,18,'#735037');line(c,ex,ey,hx,hy,16,'#735037');
 line(c,shoulder,y,ex,ey,15.5,tone);line(c,ex,ey,hx,hy,13.5,tone);
 line(c,shoulder-1,y,ex-1,ey-1,11,light);line(c,ex-1,ey,hx-1,hy-1,9,light);
 line(c,ex-4,ey+2,ex+4,ey+.3,1.3,'#c59d7566');
 line(c,hx-6,hy-2,hx+6,hy-2,3,tone);
 oval(c,hx,hy+8,6.2,8.3,'#724c35');oval(c,hx-.2,hy+8,5.1,7,'#f4caa2');
 oval(c,hx-s*3.9,hy+7,2.1,4,'#ffdab1');
 if(rear)line(c,shoulder,y,ex,ey,14,'#62442e30')
}
// Restore the side of the vest behind the original stationary hand. This
// preserves the chosen clothing colours, belt, apron and skirt hem while the
// nearer arm swings freely. Each row uses the adjacent painted fold.
const sleeveZone45={traveler:[[126,146,137],[108,131,119],[109,135,122],[117,143,128]],
 strawhat:[[124,145,135],[107,131,119],[117,148,132],[101,127,115]],
 vest:[[121,144,132],[109,130,119],[118,142,131],[109,131,119]]};
function coverSleeve45(c,img,zone,sign,hem){
 if(!zone)return;
 const [l,r]=zone,dx=sign>0?r:l-5;
 c.drawImage(img,dx,137,5,hem-137,l,137,r-l,hem-137)
}
const blinkX={
 traveler:[[108,148,94],[107,149,82]],
 strawhat:[[107,149,103],[108,148,105]],
 cloak:[[108,148,100],[110,146,76]],
 vest:[[108,148,94],[108,148,89]]
};
export function hero(c,img,look,x,y,tile,dir,move,phase,parity,run,ms,opt={}){
 const size=tile*HEIGHT/232, sign=dir==='right'?1:dir==='left'?-1:0;
 const reduced=reduce?.matches, mounted=!!opt.mounted;
 const fallen=clamp(opt.fallen||0),a=look.outfit||'traveler',girl=look.gender==='girl';

 const material=uniform[a]||uniform.traveler,cloak=a==='cloak',skirt=girl;
 const sleeve=sleeves45[look.shirtColor]||sleeves45.cream;
 const palette=[material[0],material[1],sleeve[0],sleeve[1]],hem=material[skirt?5:4];
 const zone=sign&&!cloak?sleeveZone45[a]?.[(girl?2:0)+(sign>0?1:0)]:null;
 if(!img)return y-HEIGHT*tile;
 let u=(phase+parity%2)*.5;
 const amp=move&&!mounted?(reduced?.52:1)*(opt.gain??1):0, breathing=move||reduced?0:sin(ms*.0023)*1.9;

 const rise=amp*(run?8:4.8)*sin((phase-(run?.05:0))*PI)**2+breathing;
 const sway=amp*(sign?0:sin(tau*(u+.09))*3.2);
 const legs=[gait(u,-1,run),gait(u,1,run)];
 const lean=sign*(run?.076:.023)*amp+(!sign?amp*.016*sin(tau*u):0);
 const bob=(opt.hop||0)-(opt.blocked||0)*1.8+(opt.settle||0);
 c.save();c.lineCap='round';c.lineJoin='round';c.imageSmoothingEnabled=true;
 c.translate(x,y-bob);c.scale(size,size);c.rotate(fallen*1.08);c.translate(-128,-244);
 const pelvis=182-rise,center=128+sway;
 const drawLeg=i=>{
  const s=i?1:-1,k=legs[i],lx=center+(sign?s*3:s*10);
  const end=mounted?center+(sign?sign*15:s*23):128+(sign?sign*k.x*amp:s*(11+amp*k.swing*2));
  const depth=dir==='up'?-1:1;
  const sole=mounted?230:244-amp*(sign?k.lift:k.lift*.62+(1-k.swing*depth)*2.7);
  leg(c,lx,pelvis,end,sole,sign,s,k,mounted,palette,skirt,amp,a,i===0)
 };
 if(!sign&&legs[0].swing*(dir==='up'?-1:1)>legs[1].swing*(dir==='up'?-1:1)){drawLeg(1);drawLeg(0)}
 else{drawLeg(0);drawLeg(1)}
 c.save();c.translate(center,pelvis);c.rotate(lean);c.translate(-128,-182);
 const shoulder=sign?6:22;
 if(sign&&!cloak)arm(c,128+sign*shoulder,141,-1,sign,legs[0],amp,run,palette,mounted);
 c.save();c.beginPath();
 // Keep the original silhouette of long capes and skirts. Clear the hand zones
 // for uncovered arms so they can swing independently without a second hand.
 c.moveTo(0,0);c.lineTo(256,0);c.lineTo(256,134);
 if(!sign&&!cloak){
  c.lineTo(151,134);c.lineTo(150,174);c.lineTo(girl?165:151,hem);c.lineTo(girl?91:105,hem);
  c.lineTo(106,174);c.lineTo(105,134);
 }else{c.lineTo(256,hem);c.lineTo(0,hem)}
 c.lineTo(0,134);c.closePath();c.clip();c.drawImage(img,0,0,256,256);if(zone)coverSleeve45(c,img,zone,sign,hem);c.restore();
 if(!cloak){
  if(!sign)arm(c,105,girl?136:141,-1,sign,legs[0],amp,run,palette,mounted);
  arm(c,zone?.[2]??(sign?128-sign*7:151),girl?136:141,1,sign,legs[1],amp,run,palette,mounted);
 }
 if(!reduced&&dir==='down'){
  const q=(ms+1900)%4700,blink=q<142?sin(PI*q/142):0;
  if(blink>.1){
   const [l,r,b]=blinkX[a]?.[+girl]||blinkX.traveler[0];
   for(const ex of [l,r]){
    c.globalAlpha=blink;oval(c,ex,b,10,9,'#f1c497');line(c,ex-7,b+1,ex+7,b+1,2.7,'#603c27')
   }
  }
 }
 c.restore();c.restore();
 return y-bob-(232+rise)*size
}

// Delayed follow animation only. The save and collision grid always use native coordinates.
const followers=new WeakMap();
export function sample(t,canvas){
 let now=t.timeMs||0, q=followers.get(canvas);
 const tx=t.followX??t.x,ty=t.followY??t.y,key=t.region.id+'/'+t.followerId;
 if(!q||key!==q.key||q.ride!==t.riding||now<q.now||now-q.now>200||Math.hypot(q.x-tx,q.y-ty)>1.72){
  q={key,now,x:tx,y:ty,phase:0,lastX:t.x,lastY:t.y,amp:0,hero:0,move:0,ride:t.riding,peers:new Map()};followers.set(canvas,q)
 }
 const dt=max(0,now-q.now),a=1-Math.exp(-dt/(t.running?33:47)),dx=tx-q.x,dy=ty-q.y;
 const distance=Math.hypot(dx,dy);
 let moving=!!t.followWalking||distance>.045;
 // Interpolate each axis independently, favor the previous leg of a corner.
 if(distance<.004){q.x=tx;q.y=ty}
 else if(abs(dx)>.003&&abs(dy)>.003){
  if(abs(dx)>abs(dy)){q.y+=dy*min(1,a*3);q.x+=dx*a}
  else{q.x+=dx*min(1,a*3);q.y+=dy*a}
 }else{q.x+=dx*a;q.y+=dy*a}
 q.phase+=min(distance*a,.65)*.74;
 q.amp+=((moving?1:0)-q.amp)*(1-Math.exp(-dt/67));
 // Upper cadence bound keeps a full stride readable at 60 Hz. Distance
 // continues to drive the stride through acceleration, stalls, and pauses.
 const travel=Math.hypot(t.x-q.lastX,t.y-q.lastY);
 if(travel<1.35)q.hero+=min(travel*.5,dt/(t.running?525:590));
 q.move+=(Number(!!t.walking)-q.move)*(1-Math.exp(-dt/(t.walking?29:43)));
 const peers=new Map();
 const others=t.others?.map(p=>{
  const old=q.peers.get(p.name)??p,dist=Math.hypot(p.x-old.x,p.y-old.y);
  const step=(old.step||0)+(dist<1?dist:0);
  peers.set(p.name,{...p,step});
  return {...p,walking:dist>.001&&dist<1,phase:step%1,parity:Math.floor(step)%2,running:dist/max(1,dt)>.005}
 });
 q.peers=peers;
 q.lastX=t.x;q.lastY=t.y;q.now=now;
 return {...t,others,v44Move:q.move,followX:q.x,followY:q.y,followWalking:moving,v44PetPhase:q.phase,v44PetAmp:q.amp,v44HeroPhase:q.hero}
}
export function camera(cur,target,dt,tile){
 if(!Number.isFinite(cur)||!Number.isFinite(dt)||abs(target-cur)>tile*1.7||reduce?.matches)return target;
 const next=cur+(target-cur)*(1-Math.exp(-dt/44));
 return abs(target-next)<.018?target:next
}

const packs=new Map();let lib;
C45.onArtChange(ids=>{for(const key of packs.keys())if(ids.has(key.slice(0,3)))packs.delete(key)});
function bundle(){
 return lib??=Promise.all([import('../companions/advanced-profiles.js'),import('../companions/rig.js'),import('../world-studio/creature-joints.mjs'),import('../companions/sizes-v40.mjs')]).then(([, ,j,z])=>({
   profiles:new Map(globalThis.BantuAdvanced.map(v=>[v.id,v])),rig:globalThis.BantuRig,refine:j.refineView,size:z.sizeFor
 }))
}
async function image(path){
 const url=globalThis.bantuAssetURL?await globalThis.bantuAssetURL(path):new URL('../'+path,import.meta.url).href;
 return new Promise((ok,no)=>{const img=new Image();img.onload=()=>ok(img);img.onerror=()=>no(Error(path));img.src=url})
}
function obtain(species,dir){
 if(!species)return null;
 const id=String(species).padStart(3,'0'),key=id+(dir==='E'?'W':dir);
 if(packs.has(key))return packs.get(key);
 if(packs.size>=12)packs.delete(packs.keys().next().value);
 const rec={};packs.set(key,rec);
 bundle().then(async({profiles,rig,refine,size})=>{
  const p=profiles.get(id);if(!p)return;
  let v,R;
  if(C45.keepOriginal(id))({v,R}=await C45.originalRig(p,dir==='E'?'W':dir,rig));
  else if(C45.hasDesign(id))({v,R}=await C45.designedRig(p,dir==='E'?'W':dir,rig));
  else{v=refine(p,rig.choose(p,dir==='E'?'W':dir));
    const img=await image('companions/'+v.file);R=rig.layer(C45.singleSprite(img),v)}
  const {W,H}=R;
  const eyes=(v.eyes||[]).map(([x,y])=>{
   let [r,g,b,a]=R.original.getContext('2d').getImageData(Math.floor(x*W),max(0,Math.floor(y*H-H*.034)),1,1).data;
   return {x:x*W,y:y*H,color:a>96?'rgb('+[r,g,b].join(',')+')':null}
  });
  const point=v.seat||[.5,.45];
  const mask=R.original.getContext('2d').getImageData(0,0,W,H).data;
  const hits=[];
  for(let px=Math.floor((point[0]-.07)*W);px<Math.floor((point[0]+.07)*W);px++){
   for(let py=Math.floor(max(.12,point[1]-.24)*H);py<point[1]*H;py++)if(mask[(py*W+px)*4+3]>128){hits.push(py/H);break}
  }
  hits.sort((a,b)=>a-b);
  const surface=hits[Math.floor(hits.length*.5)]??point[1];
  Object.assign(rec,{R,p,v,eyes,size:size(id),anchor:[point[0],clamp(surface+.06,.27,.65)]})
 }).catch(()=>{rec.error=true});
 return rec
}
function petPose(c,r,x,y,side,clock,amp,phase,run,up,flip,fade,cheer){
 const {R,p,v,eyes}=r, {W,H}=R;
 const wave=clock*2.04,beat=wave*3.7,fly=p.gait==='飛行',float=fly||p.gait==='浮游'||p.gait==='洄游';
 const stride=phase*tau, slow=reduce?.matches?.28:1;
 const step=amp*slow;
 const lift=(float?.06+.029*sin(wave):step*(p.gait==='跳躍'?.11:.014)*sin(stride)**2)+cheer;
 const breath=slow*(1-amp)*.008*sin(wave);
 const cx=x+side*(amp*.007*sin(stride)),cy=y-side*lift;
 c.save();c.imageSmoothingEnabled=true;c.globalAlpha*=fade;
 c.translate(cx,cy);c.scale((flip?-1:1)*side/W,side/H);c.translate(-W/2,-H*(v.bounds[3]+breath));
 function joint(z,i){
  const left=z.px<W*.5?-1:1;
  const a=stride+z.phase+(p.anatomy?.arthropod?i*.31:0);
  let rot=0,dy=0;
  if(z.kind==='leg'&&!float){
   rot=step*sin(a)*(run?.31:.22)*(up?.48:1);
   dy=-max(0,cos(a))*H*(run?.05:.033)*step
  }else if(z.kind==='wing')rot=left*slow*((fly?.22:.045)*sin(beat)+step*.064*sin(stride-.12));
  else if(z.kind==='ear')rot=left*slow*(.046*sin(wave*1.7+left*.22)+step*.055*sin(stride-.3)+cheer*.7);
  else if(z.kind==='tail')rot=slow*(.075*sin(wave-.2)+step*.14*sin(stride-.79)+cheer*.5*sin(beat));
  else if(z.kind==='fin')rot=slow*(.1+.11*step)*sin(wave*2.26+z.phase);
  c.save();c.translate(z.px,z.py+dy*(z.lift??1));c.rotate(rot*(z.gain??1));c.drawImage(z.img,z.l-z.px,z.t-z.py);c.restore()
 }
 for(const [j,z] of R.parts.entries())if(z.kind==='tail'||z.kind==='wing'||z.kind==='fin')joint(z,j);
 c.drawImage(R.body,0,0);
 for(const [j,z] of R.parts.entries())if(z.kind==='leg'||z.kind==='ear')joint(z,j);
 const t=(clock+Number(p.id)*.31)%4.2;
 if((t<.15||cheer>.03)&&!reduce?.matches){
  c.globalAlpha*=cheer>.03?.84:sin(t/.15*PI);c.lineCap='round';
  for(const eye of eyes)if(eye.color){
   oval(c,eye.x,eye.y,W*.021,H*.018,eye.color);
   line(c,eye.x-W*.015,eye.y,eye.x+W*.015,eye.y,H*.009,'#432a20')
  }
 }
 c.restore();
 return [cx+(r.anchor[0]-.5)*side*(flip?-1:1),cy+(r.anchor[1]-v.bounds[3]-breath)*side]
}
// A temporary unloaded frame falls back to the original GitHub animation.
export function buddy(c,t,x,y,tile,ground,mount=false){
 const dir=dirs[mount?t.dir:t.followDir]||dirs[t.dir]||'S',rec=obtain(t.followerId,dir);
 if(!rec?.R)return null;
 const {p,v,size}=rec,flip=dir==='E'?!v.flip:v.flip;
 const span=max(.32,v.bounds[3]-v.bounds[1]),w=max(.28,v.bounds[2]-v.bounds[0]);
 const height=mount?clamp(1.13+.23*size.height,1.22,1.78):clamp(.355+.45*Math.sqrt(size.height)+.05*size.length,.49,1.61);
 const side=tile*min(height/span,(mount?2.22:1.54)/w);
 const amp=mount?Number(t.walking):t.v44PetAmp,phase=mount?t.v44HeroPhase:t.v44PetPhase;
 const happy=!mount&&!t.tiredFollow&&t.followerHappy?sin(PI*clamp(t.followerHappy))*.135:0;
 const cx=x+tile*.5,cy=y+tile*.94;
 ground(c,cx,cy,tile*clamp(w*side/tile*.48,.21,mount?.83:.58));
 const [sx,sy]=petPose(c,rec,cx,cy,side,(t.timeMs||0)/1000,amp,phase,t.running,dir==='N'||dir==='S',flip,t.tiredFollow?.64:1,happy);
 return {sx,sy}
}
export function tracks(c,x,y,tile,life,dir,side){
 c.save();c.translate(x,y);c.rotate(dir);c.translate(0,(side==='right'?1:-1)*tile*.09);c.scale(tile,tile);
 c.globalAlpha*=.26*range(0,.6,life);c.fillStyle='#563822';
 c.beginPath();c.moveTo(-.015,-.054);c.bezierCurveTo(.162,-.094,.19,.098,.013,.056);
 c.lineTo(-.02,.045);c.closePath();c.fill();
 oval(c,-.072,0,.039,.051,'#4a321f');
 c.restore()
}

// Light and motion in world units. Each time is supplied by the game loop so
// pausing, resuming and low-motion mode work without an extra animation timer.
function glow(c,x,y,r,rgb,alpha){
 const g=c.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,'rgba('+rgb+','+alpha+')');g.addColorStop(1,'rgba('+rgb+',0)');
 c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
}
function post(c,x,y,h){
 line(c,x,y,x,y-h,.108,'#4b331c');line(c,x-.006,y-.01,x-.006,y-h,.08,'#936039');
 line(c,x-.029,y-.02,x-.029,y-h,.016,'#c68f51');
 oval(c,x,y-h,.056,.029,'#cda35e');oval(c,x,y-h,.034,.016,'#9b6637')
}
function wheel(c,t){
 c.save();c.lineCap='round';c.lineJoin='round';c.translate(27.17,6.62);
 oval(c,0,.63,.63,.12,'rgba(20,42,44,.3)');
 for(const k of [-.25,.25])line(c,-.98,k,-.02,0,.12,'#54351e');
 line(c,-1.01,.03,.03,.03,.19,'#432919');
 line(c,-1.01,-.017,.03,-.017,.12,'#9e6836');line(c,-1.01,-.05,.03,-.05,.023,'#dab271');
 post(c,-.96,.38,.81);
 function rim(z,width,color){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.arc(0,0,z,0,tau);c.stroke()}
 function blades(depth){
  c.save();c.translate(0,depth);c.rotate(t*.89);
  for(let i=0;i<12;i++){
   c.rotate(PI/6);
   if(i%2===0||!depth){
    line(c,.09,0,.57,0,.064,depth?'#53351f':'#724524');
    if(!depth)line(c,.12,-.01,.53,-.01,.022,'#c78f53')
   }
   c.fillStyle=depth?'#5f351e':'#9d6436';c.fillRect(.546,-.084,.087,.168);
   if(!depth)line(c,.621,-.074,.621,.072,.016,'#e5bd78')
  }
  rim(.538,.083,depth?'#472c1f':'#774526');
  if(!depth){
   rim(.529,.051,'#af7138');rim(.502,.013,'#dbab62');
   for(let i=0;i<12;i++)oval(c,.535*cos(i*PI/6),.535*sin(i*PI/6),.019,.019,'#433a2c')
  }
  c.restore()
 }
 blades(.058);blades(0);
 oval(c,0,0,.14,.14,'#413329');oval(c,0,-.016,.113,.107,'#9e6334');
 oval(c,0,-.024,.071,.07,'#4c4841');oval(c,-.013,-.04,.049,.045,'#978368');oval(c,-.021,-.05,.024,.023,'#dcc88e');
 for(let i=0;i<12;i++){
  const u=(t*1.47+i*.231)%1; c.globalAlpha=.6*sin(u*PI);
  oval(c,-.086+.39*sin(i*5)-u*.12,.55+u*.24-.124*sin(PI*u),.036*(1-u)+.008,.018,'#effddd')
 }
 c.restore()
}
function smoke(c,x,y,t,salt){
 for(let i=0;i<10;i++){
  const u=(t*.32+salt+i*.1)%1;
  const px=x+.43*u+.114*sin(u*7+t+salt)*u;
  glow(c,px,y-1.05*u,.085+u*.20,'255,246,218',.47*(1-u)*sin(PI*min(1,u*4)/2))
 }
}
export function furnace(c,X,Y,tile,ms,fx){
 c.save();c.translate(-X,-Y);c.scale(tile,tile);
 const t=fx&&!reduce?.matches?ms/1000:0;
 if(t){smoke(c,7.95,11.03,t,0);smoke(c,23.76,.89,t,.57)}
 glow(c,5.265,13.15,.63,'255,155,35',.31+.09*sin(t*7)+.06*sin(t*13));
 glow(c,5.265,13.14,.24,'255,213,66',.54+.12*sin(t*6));
 if(t)for(let k=0;k<5;k++){
  const u=(t*.81+k*.4)%1;
  oval(c,5.26+.14*sin(u*3+k*2),13.11-u*.33,.013,.024*(1-u),'rgba(255,229,113,'+sin(u*PI)+')')
 }
 c.restore()
}
function hot(c,x,y,t,salt){
 c.fillStyle='#a74324';c.fillRect(x,y,1.004,1.004);
 for(let j=0;j<4;j++){
  const shift=((j+t*.41)%4)/4;
  const xx=x+.2+.16*j+.09*sin(y+t*1.37+j);
  c.strokeStyle=j%2?'#ef7d31':'#ffc555';c.lineWidth=j%2?.078:.038;
  c.beginPath();c.moveTo(xx-.14,y+shift);c.quadraticCurveTo(xx,y+shift+.05,xx+.15,y+shift);c.stroke()
 }
 const u=(t*.55+salt)%1;
 glow(c,x+.49,y+.45,.9,'255,141,45',.29+.06*sin(t+salt));
 glow(c,x+.5+.21*sin(t*2+salt),y+.56-u,.12+u*.24,'255,229,187',.31*sin(u*PI))
}
export function nature(c,t,X,Y,r,time,fx){
 const moving=fx&&!reduce?.matches, clock=moving?time:0;
 const rows=t.rows,cols=rows[0].length, active=clamp(r*.025,.8,1.25);
 const left=max(0,Math.floor(X/r)-2),top=max(0,Math.floor(Y/r)-2);
 const right=min(cols,Math.ceil((X+c.canvas.width)/r)+2),bottom=min(rows.length,Math.ceil((Y+c.canvas.height)/r)+2);
 c.save();c.translate(-X,-Y);c.scale(r,r);c.lineCap='round';
 const water=(x,y)=>rows[y]?.[x]==='~';
 for(let y=top;y<bottom;y++)for(let x=left;x<right;x++){
  const code=rows[y][x],salt=((x*47+y*31)%97)/97;
  if(code==='~'){
   const shoreL=!water(x-1,y),shoreR=!water(x+1,y);
   if(rows[y-1]?.[x]==='='||rows[y+1]?.[x]==='='){
    const at=rows[y-1]?.[x]==='='?y:y+1;
    const g=c.createLinearGradient(0,at,0,at===y?at+.43:at-.4);
    g.addColorStop(0,'rgba(13,45,54,.42)');g.addColorStop(1,'rgba(13,45,54,0)');
    c.fillStyle=g;c.fillRect(x,y,1.002,1)
   }
   for(let j=0;j<(moving?3:1);j++){
    const u=(clock*.48+salt+j*.37)%1,xx=x+.50+.23*sin(5*j+salt*23+u*.73),yy=y+u;
    const len=.07+.084*(.5+.5*cos(x*5+y+j+u*3));
    c.globalAlpha=sin(u*PI)*(.22+.18*sin(clock*1.4+salt*14+j));
    c.strokeStyle=j===1?'#99ded7':'#e2fbf2';c.lineWidth=.028/active;
    c.beginPath();c.moveTo(xx-len,yy);c.quadraticCurveTo(xx,yy+.049*sin(clock+salt*24),xx+len,yy);c.stroke();
    if(j===0)c.fillRect(xx+.04,yy+.061,.061,.021);
   }
   for(const s of [-1,1]){
    if(s<0?!shoreL:!shoreR)continue;
    const xx=x+.5+s*.427;
    const y0=y+.34+.21*sin(clock*1.24+salt*11);
    c.globalAlpha=.22+.095*sin(clock*2.1+salt*6);
    line(c,xx,y0,xx-s*.018,y0+.19,.028,'#d5f5e2')
   }
   c.globalAlpha=1
  }else if(code==='b'&&t.kind==='cave'){
   const a=clamp(sin(clock*1.56+salt*52))**5;
   glow(c,x+.5,y+.45,.79,'147,190,255',.14+.27*a);
   if(a>.08){
    const xx=x+.3+.41*salt,yy=y+.37+.22*sin(salt*51);
    c.globalAlpha=a;line(c,xx-.075,yy,xx+.075,yy,.027,'#efffff');line(c,xx,yy-.116,xx,yy+.116,.022,'#f5fcff');c.globalAlpha=1
   }
  }else if(code==='r'&&t.id==='field-route'){
   // Wheat glints bend at the base while the painted map remains fixed.
   let k=x+.44+salt*.29,b=y+.67+salt*.19;
   const swing=.088*sin(clock*2.1+x*.44+y*.32)+.043*sin(clock*3.67+y);
   c.globalAlpha=.36;
   for(let i=-1;i<=1;i++){
    const a=k+i*.064,dx=swing+i*.049;
    c.strokeStyle='#c3ce6f';c.lineWidth=.021;
    c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a,b-.18,a+dx,b-.31);c.stroke();
    oval(c,a+dx,b-.34,.021,.053,'#ebd277',dx*3)
   }
   c.globalAlpha=1
  }else if(t.lavaTile&&code===t.lavaTile)hot(c,x,y,clock,salt)
 }
 if(t.id==='bay-town')wheel(c,clock);
 c.restore()
}
export function signage(c,X,Y,r,field=false){
 c.save();c.translate(-X,-Y);c.scale(r,r);c.textAlign='center';c.textBaseline='middle';c.lineCap='round';
 for(const [x,y,name]of field?[[18.42,7.32,'礦洞 →'],[30.82,10.56,'籌備中']]:[[5.18,14.49,'鑄匠'],[22.43,14.49,'雜貨'],[13.94,9.69,'委託']]){
  post(c,x,y+.56,.61);
  c.fillStyle='#472f1e';c.fillRect(x-.595,y-.197,1.19,.48);
  c.fillStyle='#ab7739';c.fillRect(x-.57,y-.17,1.14,.417);
  c.fillStyle='#644023';c.fillRect(x-.54,y-.14,1.08,.36);
  for(const d of [-1,1])oval(c,x+d*.466,y+.037,.028,.028,'#e2b56b');
  c.save();c.translate(x,y+.018);c.scale(1/r,1/r);c.font='700 '+max(11,r*.33)+'px Cubic11, sans-serif';
  c.fillStyle='#fff1c9';c.fillText(name,0,0,.84*r);c.restore()
 }
 c.restore()
}
export function sky(c,t,X,Y,r){
 if(['cave','underwater'].includes(t.region.kind))return;
 const minute=t.npcMinute??540;
 const night=1-range(285,425,minute)+range(1040,1185,minute);
 const amber=range(286,362,minute)-range(362,450,minute)+range(948,1065,minute)-range(1065,1155,minute);
 if(night+amber<.005)return;
 c.save();
 c.fillStyle='rgba(234,138,52,'+(.16*amber)+')';c.fillRect(0,0,c.canvas.width,c.canvas.height);
 c.fillStyle='rgba(16,31,75,'+(.44*night)+')';c.fillRect(0,0,c.canvas.width,c.canvas.height);
 if(t.region.id==='bay-town'){
  c.translate(-X,-Y);c.scale(r,r);
  for(const [x,y]of [[5.39,3.15],[6.05,3.15],[21.74,4.38],[23.55,4.38],[6.04,13.11],[7.54,13.11],[22.98,13.21],[23.98,13.21]]){
   const shine=night*.52;
   glow(c,x,y,.73,'255,177,58',shine);glow(c,x,y,.244,'255,230,132',shine)
  }
  glow(c,5.3,13.14,1.62,'255,139,28',night*.6)
 }
 c.restore()
}
