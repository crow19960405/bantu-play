import * as ink47 from '../v47/ink.mjs';
import {drawField} from '../world-studio/creature-stage.mjs';
import {cleanSprite} from '../v45/edge.mjs';
import * as C45 from '../v45/creatures.mjs';
import './assets.mjs';
// Render-only, in the original game's map projection. No player state or storage is written.
const PI=Math.PI, tau=2*PI, {sin,cos,abs,max,min}=Math;
const clamp=(x,a=0,b=1)=>max(a,min(b,x)), smooth=v=>(v=clamp(v),v*v*(3-2*v));
const range=(a,b,x)=>smooth((x-a)/(b-a));
const dirs={left:'W',right:'E',up:'N',down:'S'};
const reduce=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
export const HEIGHT=1.44, gaitSamples=96;
function oval(c,x,y,rx,ry,color,r=0){
 c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,r,0,tau);c.fill();
}
function line(c,x,y,a,b,width,color){
 c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()
}
// Painted joints use a 240-unit skeleton, with soles at y=240. The two
// sexes and four outfits keep their own cut lines for all four facings.
// A row is [neck x, chin, shoulder, belt, hem, left and right eye, eye y].
const tailoring={
 traveler:[
  [[128,130,133,178,184,107,147,94],[123,124,130,175,181],[133,124,130,175,181],[128,128,132,173,179]],
  [[128,105,111,150,194,109,143,81],[118,104,109,151,194],[138,96,108,148,189],[128,132,129,155,194]]
 ],
 strawhat:[
  [[128,135,137,176,185,108,148,103],[122,132,134,172,181],[134,132,134,172,181],[128,136,136,175,182]],
  [[128,135,136,161,205,104,143,103],[121,125,128,159,201],[135,121,126,157,201],[128,135,136,162,203]]
 ],
 cloak:[
  [[128,142,137,178,198,108,148,101],[126,138,138,174,195],[130,138,138,174,195],[128,130,136,176,196]],
  [[128,91,95,133,212,114,140,70],[113,90,91,132,208],[143,90,92,132,208],[128,109,103,136,206]]
 ],
 vest:[
  [[128,127,132,179,183,107,147,94],[122,121,128,172,177],[134,121,128,172,177],[128,129,133,176,182]],
  [[128,127,130,176,204,106,146,95],[126,116,121,168,200],[130,116,121,168,200],[128,124,126,172,201]]
 ]
};
const wool={
 cream:['#bf956f','#eacea9','#fff2da'],moss:['#64784b','#96a675','#dce0bb'],
 clay:['#965434','#c58157','#ffd2a3'],navy:['#384c66','#627d93','#cad7de'],
 rose:['#9f6460','#d8978c','#ffdfd5'],gold:['#a0773d','#d6aa61','#f4e0ad']
};
const trousers={
 traveler:['#76523b','#916947','#ac8562'],cloak:['#302f24','#4b4737','#716b50'],
 strawhat:['#29394a','#465f76','#74899e'],vest:['#37312b','#51483c','#736758']
};
const calf=['#bc8869','#ebbc93','#ffdbb1'],leather=['#3e2a21','#69432c','#996a45'];
const wrap=u=>u-Math.floor(u);

// The ankle rolls onto the toe at push-off and clears the ground on the
// return swing. An offset of half a cycle drives the opposite limb.
const strides=[false,true].map(run=>Array.from({length:gaitSamples},(_,i)=>{
 const t=i/gaitSamples,duty=run?.368:.531;
 const p=clamp(t/duty),r=clamp((t-duty)/(1-duty));
 const contact=1-2*(smooth(p)*.38+p*.62)+2*smooth(r);
 const lift=sin(PI*r)**2;
 return {x:(run?41:31)*contact,lift:(run?29:17)*lift*(1+.23*cos(PI*r)),
  toe:(run?.60:.43)*lift*cos(PI*r)*1.36,swing:contact,weight:sin(PI*p)**2}
}));
export function gait(phase,side,run){
 const u=wrap(phase+(side<0?.5:0)),frame=u*gaitSamples,i=Math.floor(frame),s=frame-i;
 const table=strides[run?1:0],a=table[i],b=table[(i+1)%gaitSamples],mix=k=>a[k]+(b[k]-a[k])*s;
 return {x:mix('x'),lift:mix('lift'),toe:mix('toe'),swing:mix('swing'),weight:mix('weight'),plant:u<(run?.368:.531)}
}
function gradient(c,x0,y0,x1,y1,p){
 const g=c.createLinearGradient(x0,y0,x1,y1);
 g.addColorStop(0,p[0]);g.addColorStop(.15,p[1]);g.addColorStop(.34,p[2]);g.addColorStop(.76,p[1]);g.addColorStop(1,p[0]);return g
}
// Taper continuous, shaded contours through the knee and elbow, avoiding
// stacking two closed strokes across the joint.
function limb(c,x,y,j,k,u,v,r,base,cuff=r*.78){
 const draw=(x0,y0,x1,y1,a,b,fill)=>{
  const dx=x1-x0,dy=y1-y0,n=max(1,Math.hypot(dx,dy)),nx=dy/n,ny=-dx/n;
  c.fillStyle=fill;c.beginPath();
  c.moveTo(x0-a*nx,y0-a*ny);c.lineTo(x0+a*nx,y0+a*ny);
  c.lineTo(x1+b*nx,y1+b*ny);c.lineTo(x1-b*nx,y1-b*ny);c.fill()
 };
 const knee=(r+cuff)*.49;
 for(const z of [1.35,0]){
  const upper=z?'#563822':gradient(c,x-r,y,x+r,y-(j-x)*.47,base);
  const lower=z?'#563822':gradient(c,j-knee,k,j+knee,k-(u-j)*.48,base);
  draw(x,y,j,k,r+z,knee+z,upper);draw(j,k,u,v,knee+z,cuff+z,lower);
  oval(c,x,y,r+z,r+z,upper);oval(c,j,k,knee+z,knee+z,lower);oval(c,u,v,cuff+z,cuff+z,lower)
 }
 line(c,j-knee*.7,k+1,j+knee*.45,k-.5,1.3,'#482a2033');
 line(c,j-knee*.65,k-1,j+knee*.27,k-2.2,1.6,'#ffebbd42');
 line(c,j+knee*.61,k+3,j+knee*.19,k+2.2,1.4,'#4b230e42')
}
// Draw the joins with folds and a broad highlight on the weight-bearing
// side. These seams follow the bent arm, rather than the screen axes.
function joint47(c,x,y,dx,dy,r,cloth,flex){
 c.save();c.translate(x,y);c.rotate(-Math.atan2(dx,dy));
 const width=r*.82,d=clamp(abs(flex),0,1);
 if(cloth){
  curve(c,'#49281262',1.36,-width*.94,-3.5-d*2,-width*.42,-1-d*.5,width*.67,-1.45+d);
  curve(c,'#fff0c44a',1.2,-width*.65,-4-d,-width*.23,-2.25,width*.56,-2.45+d);
  curve(c,'#542d1a54',1.2,width,1.65,width*.4,1.2+d*2,-width*.16,1.7);
  curve(c,'#361f171f',1.35,-width,-11,-width*.87,-5,-width,7);
  curve(c,'#f5dca432',1.4,-width*.6,5,-width*.68,10,-width*.5,15)
 }else{
  curve(c,'#92462e4d',1.15,-width*.48,1,-width*.31,1.88,width*.24,.85);
  oval(c,-width*.13,-1.8,width*.39,1.27,'#ffeed060')
 }
 c.restore()
}
function glove47(c,j,s){
 const {pose,act,side,back}=j,blend=pose?.emotion||0;
 const wave=act==='greet'&&s===1?blend:0;
 const open=wave||((act==='happy'||(act==='hurt'&&s<0))?blend*.72:0);
 const fist=(act==='attack'||act==='sleep'||(act==='hurt'&&s===1))?blend:0;
 const palm=side?side:s;
 c.save();c.scale(palm,1);c.rotate((wave?.2:0)*Math.sin(j.local*18));
 const color=gradient(c,-7,7,8,7,calf);
 const palmWidth=6+fist*.95;
 oval(c,0,6.1,palmWidth+.81,6.72,'#673f2b');
 if(open>.12){
  // The pinky stays curled when the palm opens to wave.
  for(let i=0;i<4;i++){
   const x=(i-1.5)*2.93;
   const y=11.8+open*[6.1,7.8,6,3.9][i];
   const tip=x*(1+open*.55);
   line(c,x,7,tip,y,4.32,'#713e27');line(c,x,7,tip,y,2.95,back?'#ca9373':'#ebbb90')
  }
 }
 oval(c,-.4,6.1,palmWidth,6.3,color);
 if(open<=.12){
  const h=12.5-fist*1.8;
  curve(c,'#6d3925',2,-5.3,9,0,h+6.1,5.3,9);
  oval(c,0,9,palmWidth-.61,h-8.7,color);
  if(fist>.35)for(let i=-1;i<=1;i++)line(c,i*2.8,9.3,i*2.8+.28,11.1,1.09,'#9e6042a1')
 }
 const tx=-5.1-open*3.6+fist*5,ty=7+open*2;
 line(c,-5.5,4,tx,ty,5.25,'#8b5137');line(c,-5.5,4,tx,ty,3.55,'#f7c89c');
 curve(c,'#85432960',.94,-3,8,-1,7.4,2,7.8);
 c.restore()
}
function cloth47(c,j,shoulder,ex,ey,tone){
 c.save();c.translate(shoulder,5);c.rotate(-Math.atan2(ex-shoulder,ey-5));
 const l=Math.hypot(ex-shoulder,ey-5),r=j.girl?8.8:9.5;
 const w=r*(j.girl?1.22:1.12);
 c.strokeStyle='#603d2a';c.lineWidth=1.22;
 const sleeve=j.name==='cloak'?(j.girl?['#6b2921','#8d3c2e','#b55543']:['#33331f','#535838','#777951']):tone;
 c.fillStyle=gradient(c,-w,0,w,0,sleeve);
 c.beginPath();c.moveTo(-r*.83,-2);
 c.bezierCurveTo(-r*.14,-12,r*.94,-8,w*.97,2.8);
 c.quadraticCurveTo(w*1.09,l*.37,r,l*.8);
 c.quadraticCurveTo(1,l*.91,-r,l*.74);c.quadraticCurveTo(-w*1.4,l*.21,-r*.83,-2);c.fill();c.stroke();
 curve(c,'#4f352443',1.4,-r*.35,-2,-r*.74,2,-r*.46,l*.6);
 curve(c,'#fff4c657',1.16,-r*.24,-2,-r*.58,3,-r*.27,l*.36);
 curve(c,'#683e2447',1.33,r,l*.42,r*.64,l*.67,-r*.66,l*.61);
 curve(c,'#f4d99780',1.16,r,l*.8,.3,l*.89,-r,l*.74);
 c.restore()
}
function boot(c,x,y,sign,k,s,amp,near){
 c.save();c.translate(x,y);c.scale(sign||s,1);c.rotate(k.toe*amp*(sign?1:.16));
 const reach=sign?22:13;
 c.fillStyle=gradient(c,-9,-13,13,-13,leather);c.strokeStyle='#38251d';c.lineWidth=1.65;
 c.beginPath();c.moveTo(-9,-24);c.quadraticCurveTo(0,-26,9,-24);
 c.lineTo(7,-15);c.bezierCurveTo(8,-12,reach-6,-13,reach-3,-10);
 c.quadraticCurveTo(reach+2,-6,reach,-2);
 c.quadraticCurveTo(5,1,-9,-2);c.lineTo(-9,-24);c.fill();c.stroke();
 line(c,-8,-21,8,-21,3.4,'#4e3525');line(c,-7,-22,6,-22,1.3,'#bd8a5e');
 for(let i=0;i<3;i++)line(c,0,-17+i*3,6,-18+i*3,1.4,'#c08f66');
 line(c,-8,-2,reach-1,-2,3.3,'#3b291c');line(c,4,-7,reach-4,-7,1.7,'#b58768');
 if(!near)oval(c,4,-6,9,3,'#311f1836');
 c.restore()
}
// Gesture curves share the ordinary idle pose at both ends. Positions are
// in the rig's 240 units. A planted foot never follows a moving pelvis.
function gesture(action,progress,side,back){
 if(!action||!Number.isFinite(progress)||progress<=0||progress>=1)return null;
 const u=progress,w=tau*u,f=side||(back?-1:1);
 const beat=(a,b,c,d)=>range(a,b,u)*(1-range(c,d,u));
 const g={x:0,drop:0,hop:0,tilt:0,nod:0,eyes:0,hem:0,spread:0,lift:0,foot:0,
  left:[0,0,0],right:[0,0,0]};
 const envelope=beat(0,.23,.72,1);
 g.emotion=beat(0,.2,.69,1);g.timing=u;
 g.recoil=0;g.sit=0;g.fist=0;g.swivel=0;
 g.drag=sin(w-.97)*envelope;
 if(action==='happy'){
  const bend=beat(0,.11,.12,.23)+beat(.39,.47,.47,.56)+.55*beat(.74,.81,.82,1);
  const hop=(a,b)=>4*clamp((u-a)/(b-a))*(1-clamp((u-a)/(b-a)));
  g.hop=27*hop(.19,.45)+19*hop(.54,.78);g.drop=bend*13;
  g.swivel=sin(2*w)*envelope;
  g.drag=sin(2*w-1.22)*envelope;
  g.recoil=beat(.09,.22,.34,.49)-beat(.42,.62,.73,.93);
  g.x=3.3*sin(w*2)*envelope;g.tilt=.063*sin(2*w-.2)*envelope;
  g.nod=-g.tilt*.8-.04*f*bend;g.hem=.16*sin(2*w-1.6)*envelope;
  g.eyes=max(beat(.19,.23,.31,.38),beat(.57,.62,.67,.72));
  const throwUp=beat(.09,.25,.34,.48)+beat(.48,.62,.68,.93);
  const lift=.75*throwUp+.25*envelope;
  g.right=[lift,2.02+.16*sin(w*2),2.65];g.left=[lift,2.1-.13*sin(w*2),2.58];
  g.spread=g.hop*.26;g.foot=g.hop*(side?side*.41:.13);g.lift=g.hop*(.27+.13*g.swivel)
 }else if(action==='sleep'){
  const sink=beat(0,.28,.79,1),drowse=beat(.08,.34,.79,.98);
  const air=sin(2*w-.64)*drowse;
  g.sit=sink;g.drop=52*sink+2.26*air;g.x=-f*(side?11:3)*sink;
  g.swivel=.36*air;g.drag=.55*air;
  g.recoil=.28*sin(2*w+.33)*drowse;
  g.spread=side?5*sink:7*sink;g.foot=side?side*16*sink:0;
  g.tilt=f*((side?.31:.096)*drowse+.025*air);
  g.nod=f*((side?.19:.18)*drowse-.048*air);g.hem=-f*.13*sink;
  g.eyes=beat(.11,.20,.81,.91);
  g.right=[drowse,side?.65:-.14,side?2.43+.16*air:-1.66+.13*air];
  g.left=[drowse,side?.54:-.07,side?1.96: -1.78-.04*air]
 }else if(action==='hurt'){
  const hit=beat(.02,.15,.2,.69),brace=beat(.14,.38,.49,1);
  const shake=sin(w*4)*hit*(1-u);
  g.x=f*(-13*hit+2.3*shake);g.drop=17*brace+3*hit;
  g.recoil=hit;g.drag=-hit+.6*brace;g.swivel=shake;
  g.spread=8*brace;g.lift=10*beat(.07,.16,.18,.38);
  g.foot=(side?-side:1)*8*beat(.06,.21,.53,.91);
  g.tilt=f*(-.23*hit+.106*brace+.055*shake);g.nod=f*(-.12*hit+.18*brace);
  g.hem=f*(.12*hit-.08*brace);g.eyes=beat(.085,.16,.48,.71);
  g.right=[brace,side?.24:-.28,side?2.19:-2.33];
  g.left=[beat(0,.14,.27,.86),side?-.73:.77,side?-1.1:1.05]
 }else if(action==='greet'){
  const wave=beat(.02,.24,.71,.96),swing=sin(w*2.55-.73);
  g.x=f*3.7*envelope;g.drop=4.8*beat(0,.14,.18,.31)+2.45*beat(.7,.81,.83,1);
  g.tilt=-f*(.048+.016*swing)*envelope;g.nod=f*(.136+.034*cos(w*2.55))*wave;
  g.eyes=.95*beat(.32,.36,.38,.44);g.hem=-g.tilt;
  g.swivel=wave*swing;g.drag=.46*wave*cos(w*2.55-.73);
  g.recoil=.72*wave;g.lift=4*beat(.03,.16,.22,.41);
  g.right=[wave,1.29+.12*swing,(side?2.32:2.66)+.42*swing];g.left=[envelope,side?-.25:.43,side?-.31:-.62]
 }else if(action==='attack'){
  const wind=beat(0,.24,.27,.43),strike=beat(.27,.43,.5,.88),recover=beat(.45,.61,.68,1);
  g.drop=13*wind+6*strike+5*recover;g.x=f*(-10*wind+13*strike);
  g.fist=strike;g.recoil=strike-wind;g.swivel=.86*strike-.65*wind;
  g.emotion=beat(.02,.18,.61,.94);g.drag=beat(.08,.29,.33,.53)-beat(.38,.59,.62,.95);
  g.spread=side?side*(3*wind+5*strike+3*recover):5*wind+5*strike+2*recover;g.foot=(side?side*19:4)*strike;g.lift=10*beat(.18,.29,.32,.47);
  g.tilt=f*(-.158*wind+.19*strike-.03*recover);g.nod=-.57*g.tilt;
  g.hem=f*(.17*beat(.12,.34,.36,.54)-.16*beat(.4,.56,.58,.92));
  g.eyes=beat(.41,.455,.47,.56);
  g.right=[beat(0,.18,.58,.95),side?-.96*wind+1.82*strike:.96*wind-.23*strike,
   side?1.88+.48*wind-.16*strike:-1.92-.44*wind-.95*strike];
  g.left=[envelope,side?.42*wind-.87*strike:.44+.4*strike,side?2.24*wind-.6*strike:-1.95+.87*strike]
 }else return null;
 return g
}
function lowerBody(c,j,s,k){
 const {side,hipY,hipX,amp,girl,name,mounted,back}=j,near=s>0;
 const hx=hipX+(side?s*3:s*13),hy=hipY;
 let toe=mounted?hipX+(side?side*16:s*27):side?side*k.x*amp+s*4:s*(14+amp*k.swing*2.2);
 let sole=mounted?229:240-amp*(side?k.lift:.68*k.lift+4.4*(1-k.swing*(back?-1:1)));
 if(j.pose){
  const p=j.pose;
  toe+=s*p.spread+(s>0?p.foot:0);
  sole-=p.hop+(s>0?p.lift:0)
 }
 const ax=toe,ay=sole-19,dx=ax-hx,dy=ay-hy,length=max(1,Math.hypot(dx,dy));
 const support=amp*k.weight,sit=j.pose?.sit||0;
 const bend=Math.sqrt(max(0,43**2-length*length*.25))*(mounted?.92:.32+.47*amp+.51*sit);
 const flex=side||s*(.11+(j.pose?.drop||0)*.005+.16*support);
 const kneeX=(hx+ax)*.5+flex*bend*dy/length,kneeY=(hy+ay)*.5-flex*bend*dx/length;
 const skin=girl||name==='vest',palette=skin?calf:trousers[name];
 limb(c,hx,hy,kneeX,kneeY,ax,ay,girl?10.4:11.3,palette,girl?7.3:8.6);
 joint47(c,kneeX,kneeY,ax-kneeX,ay-kneeY,9,!skin,bend/26);
 if(!skin){
  const off=side?-side*6:s*6.1;
  curve(c,'#39201449',1.4,hx+off,hy+2,kneeX+off*1.08,kneeY,ax+off*.92,ay);
  curve(c,'#ffd99f2f',1,hx+off-1,hy+2,kneeX+off*1.05-1,kneeY,ax+off*.93-1,ay-2)
 }
 if(!mounted&&k.plant&&amp>.1)oval(c,ax,sole-1,9+support*2,1.5+support,'#2d24133b');
 if(name==='vest'&&!girl){
  const a=hx+.4*(kneeX-hx),b=hy+.4*(kneeY-hy);
  limb(c,hx,hy,a,b,kneeX,kneeY-5,13.3,trousers.vest,12);
  line(c,kneeX-10,kneeY-4,kneeX+9,kneeY-4,3,'#3b3428')
 }
 if(!skin)line(c,ax-8,ay-7,ax+7,ay-8,2,palette[2]);
 boot(c,ax,sole,side,k,s,amp,near)
}
function sleeve(c,j,s,k){
 const {side,girl,amp,mounted,run,sleeveTone,breath}=j;
 const shoulder=(side?(s>0?-side*6:side*10):s*(girl?20.4:22.8))+
  (s>0?1:-1)*(j.pose?.swivel||0)*(side?side*4:1.5);
 const reach=side*k.x*amp;
 let ex=shoulder+(side?-.63*reach:s*(6+amp*(3+k.swing*3))),ey=31-abs(reach)*.22;
 let hx=mounted?shoulder+side*24:ex+(side?side*(run?17:6)*amp-reach*.43:s*(3.7+breath));
 let hy=mounted?40:ey+26-(side&&run?13*amp:0)-abs(reach)*.14-(side?0:(1+k.swing)*amp*(run?10:6));
 if(side&&amp){
  const t=clamp(amp),a=(run?-.97:-.66)*k.swing,b=a+(run?.97:.34);
  ex+=(shoulder+side*sin(a)*27-ex)*t;ey+=(5+cos(a)*27-ey)*t;
  hx+=(ex+side*sin(b)*25-hx)*t;hy+=(ey+cos(b)*25-hy)*t
 }
 if(j.pose){
  const [mix,a,b]=s>0?j.pose.right:j.pose.left;
  const sign=side||s,arm=Math.atan2(sign*(ex-shoulder),ey-5),fore=Math.atan2(sign*(hx-ex),hy-ey);
  const upper=arm+(a-arm)*mix,lower=fore+(b-fore)*mix;
  const l1=Math.hypot(ex-shoulder,ey-5),l2=Math.hypot(hx-ex,hy-ey);
  ex=shoulder+sign*l1*sin(upper);ey=5+l1*cos(upper);
  hx=ex+sign*l2*sin(lower);hy=ey+l2*cos(lower)
 }
 const tone=j.name==='cloak'&&!girl?['#303323','#55583c','#777e54']:sleeveTone;
 const strike=s>0?(j.pose?.fist||0):0;
 const lift=s>0?(j.pose?.recoil||0)*3.7:0;
 ey-=lift;hy-=lift;
 if(!side&&strike){hx-=s*5*strike;hy+=strike*3}
 limb(c,shoulder,5,ex,ey,hx,hy,girl?8.1:8.7,tone,6.8);
 cloth47(c,j,shoulder,ex,ey,tone);
 joint47(c,ex,ey,hx-ex,hy-ey,8,true,abs(ex-hx)*.06);
 c.save();c.translate(hx,hy);c.rotate(-Math.atan2(hx-ex,hy-ey));
 line(c,-7,-7,7,-6,6.4,tone[0]);line(c,-7,-7.2,7,-6.2,4.5,tone[2]);
 line(c,-5,-9,5,-10,1.1,'#a4705288');
 line(c,-6,-1,6,-1,4,tone[0]);line(c,-6,-2,6,-2,2.5,tone[2]);
 if(!side&&strike)c.scale(1+.32*strike,1+.32*strike);
 glove47(c,j,s);
 c.restore()
}
// The existing tinted hero sheet is the colour authority for the head,
// wardrobe and accessories. Only the fixed sleeve area of side views is
// replaced with adjacent garment pixels before articulating the near arm.
const heroTextures=new WeakMap();
function texture(img){
 if(heroTextures.has(img))return heroTextures.get(img);
 let clean=img;
 try{clean=cleanSprite(img)}catch{/* use the in-memory sprite if readback is unavailable */}
 heroTextures.set(img,clean);return clean
}
function satchel(c,j){
 const {side,back,flutter}=j;
 const x=side?-side*19:back?-22:22;
 c.save();c.translate(x+j.tail*.38,57+abs(j.lattice)*.42);c.rotate((side||1)*(.12+flutter*.76)+j.tail*.012);
 c.fillStyle=gradient(c,-13,0,14,2,leather);c.strokeStyle='#513420';c.lineWidth=2;
 c.beginPath();c.moveTo(-13,-7);c.quadraticCurveTo(0,-12,13,-7);c.lineTo(13,11);
 c.quadraticCurveTo(2,17,-13,11);c.closePath();c.fill();c.stroke();
 line(c,-11,0,11,0,2.5,'#482a20');line(c,-11,-2,8,-2,1.1,'#ce965e');
 oval(c,1,2,2.4,2.6,'#e4b754');c.restore()
}
// A second, delayed fold lets the free hem drag behind the torso. The
// panel stays anchored at both hips and clears raised knees when seated.
function pleats47(c,j,w,h,hood=false){
 const swing=j.tail,step=j.lattice;
 const squash=j.pose?.sit||0;
 c.save();
 for(const i of [-1,1]){
  const a=i*w*.18,b=i*w*.29+swing*.62;
  const h1=h*(.84-squash*.23)+i*step*.5;
  curve(c,hood?'#351d1859':'#53301e4a',1.3,a,4,a+swing*.64,h*.53,b,h1);
  curve(c,'#ffdf963f',1,a+1.64,4,a+swing*.64+1.8,h*.53,b+2,h1);
 }
 if(!j.side&&!hood)curve(c,'#f6d69486',1.5,-w*.44,h-7,swing*.25,h+1.6,w*.44,h-7);
 c.restore()
}
function hood47(c,j,h){
 const side=j.side;
 c.save();
 c.scale(side||1,1);
 const swing=(side||1)*j.tail,walk=j.lattice*(side||1);
 if(j.girl){
  for(const sign of [-1,1]){
   if(side&&sign>0)continue;
   c.save();c.scale(sign,1);
   const drift=swing*sign,corner=45+clamp(drift+walk*sign,-5,14);
   const bottom=h-12-(j.pose?.sit||0)*20+walk*sign*.7;
   const tone=gradient(c,9,43,corner+4,45,['#73291e','#963f31','#b0523c']);
   c.beginPath();c.moveTo(7,8);
   c.bezierCurveTo(22,7,24,23,25,32);
   c.quadraticCurveTo(34+drift*.45,h*.57,corner,bottom-6);
   c.quadraticCurveTo(corner-4,bottom+3,19+drift,bottom+3);
   c.bezierCurveTo(15+drift*.77,h*.66,10,28,7,8);
   c.strokeStyle='#622819';c.lineWidth=1.45;c.fillStyle=tone;c.fill();c.stroke();
   curve(c,'#e9a55683',1.3,9,15,16+drift*.4,h*.52,21+drift,bottom);
   curve(c,'#59201187',1.6,18,24,24+drift*.5,h*.65,corner-6,bottom-5);
   curve(c,'#f6bb7364',1.2,17,29,23+drift*.5,h*.65,corner-7,bottom-7);
   c.restore()
  }
 }else if(!j.back){
  const extent=side?23:31;
  c.beginPath();c.moveTo(-extent*.65,5);c.quadraticCurveTo(0,20,extent*.65,5);
  c.lineTo(extent,24);c.quadraticCurveTo(0,37,-extent,24);c.closePath();
  c.fillStyle=gradient(c,-extent,0,extent,2,['#383b29','#595d40','#767951']);c.fill();
  curve(c,'#372c20',1.4,-extent,24,0,37,extent,24)
 }
 if(!j.back&&!side){
  const clasp=j.girl?9:15;
  oval(c,0,clasp,4.85,4.33,'#603213');oval(c,0,clasp,3.74,3.26,'#ca9152');
  oval(c,-.47,clasp-.4,1.68,1.74,'#ffe5a0')
 }
 c.restore()
}
function clothing(c,j){
 const {img,cut,side,back,girl,name,flutter}=j;
 const [nx,,shoulder,belt,hem]=cut;
 const dx=side?nx+(girl?1.6:0)*side:128;
 const half=side?18:21.5,tw=side?42:48;
 const skirt=girl&&name!=='cloak';
 const cape=name==='cloak';
 const from=name==='cloak'?(girl?shoulder-3:cut[1]+5):max(shoulder-2,cut[1]);
 // Cloak and long dress silhouettes are separate panels with their own pivot.
 if(cape){
  const h=(girl?120:91)-(j.pose?.sit||0)*(girl?19:8),sw=girl?65:43;
  c.save();c.translate(0,-5);c.rotate(-flutter*.52);
  const reveal=1;
  if(!girl){
   const a=side?14:22,b=side?29:38-16*reveal;
   c.beginPath();c.moveTo(-a,0);c.lineTo(a,0);c.lineTo(b,27);c.lineTo(b,h);c.lineTo(-b,h);c.lineTo(-b,27);c.closePath();c.clip()
  }
  c.drawImage(img,128-sw,from,2*sw,hem-from,-sw*(girl?.85:.99),0,sw*(girl?1.7:1.98),h);
  // The master cloak painting includes stationary cuffs. Replace those
  // areas with the neighbouring fabric only when the arms leave the coat.
  if(reveal&&(side||girl&&!back)){
   c.save();c.globalAlpha*=reveal;
   if(!girl){
    c.drawImage(img,side<0?111:139,171,5,15,side<0?-6:-16,43,23,47)
   }else if(side){
    c.drawImage(img,side<0?139:109,139,7,40,-9,44,21,42)
   }else for(const sign of [-1,1]){
    c.save();c.scale(sign,1);
    c.beginPath();c.moveTo(16,31);c.lineTo(43,54);c.lineTo(48,94);c.lineTo(22,94);c.closePath();c.clip();
    c.drawImage(img,149,166,8,26,16,31,32,64);c.restore()
   }
   c.restore()
  }
  hood47(c,j,h);c.restore();return
 }
 const to=skirt?belt:hem,topH=skirt?56:72;
 c.drawImage(img,dx-half,from,half*2,to-from,-tw/2,-5,tw,topH);
 if(side){
  // Follow the actual facing so the coloured front placket stays visible.
  const sx=dx+(side>0?6:-13);
  c.drawImage(img,sx,from+4,7,to-from-4,side>0?-tw/2+2:-10,2,tw/2+8,topH-7)
 }
 if(skirt){
  const sh=hem-belt,sw=side?63:name==='vest'?81:74;
  const skirtH=(name==='vest'?44:55)-(j.pose?.sit||0)*9;
  const mid=side?dx-side*2:128;
  c.save();c.translate(0,48);c.rotate(flutter*.72);
  c.beginPath();c.moveTo(-22,0);c.lineTo(22,0);
  c.lineTo(sw*.49,skirtH-6);c.quadraticCurveTo(0,skirtH+5,-sw*.49,skirtH-6);c.closePath();c.clip();
  c.drawImage(img,mid-sw/2,belt,sw,sh,-sw/2,0,sw,skirtH);
  if(side){
   const sx=mid+(side>0?12:-19);
   c.drawImage(img,sx,belt,7,sh*.8,-14,0,27,skirtH*.8)
  }
  pleats47(c,j,sw,skirtH);c.restore()
 }
 if(name==='strawhat'&&(!back||side))satchel(c,j)
}
// Registration marks use each painted face's own pixel grid. The first
// value is the mouth line, followed by eye and lip anchors in profile.
const faces={
 traveler:[[117,100,91,91,113],[95,99,76,94,93]],
 strawhat:[[123,97,98,88,120],[121,104,90,97,108]],
 cloak:[[128,97,105,88,129],[81,96,62,93,79]],
 vest:[[113,97,87,88,108],[112,99,82,89,100]]
};
function curve(c,color,width,x,y,cx,cy,a,b){
 c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(cx,cy,a,b);c.strokeStyle=color;c.lineWidth=width;c.stroke()
}
const colorsOf=new WeakMap();
// Match accessory locks to the actual dyed hair. Sample only once, never
// read back from the map or story framebuffer.
function hairInk(img,x,y){
 if(colorsOf.has(img))return colorsOf.get(img);
 let v=[72,48,34];
 try{
  const ctx=img.getContext?.('2d',{willReadFrequently:true});
  if(ctx){
   const b=ctx.getImageData(x-2,y-2,5,5).data;
   let rgb=[0,0,0],n=0;
   for(let i=0;i<b.length;i+=4)if(b[i+3]>165&&b[i]+b[i+1]+b[i+2]<495){n++;for(let j=0;j<3;j++)rgb[j]+=b[i+j]}
   if(n>2)v=rgb.map(a=>Math.round(a/n))
  }
 }catch{}
 const paint=(gain,warm)=>'rgb('+v.map((a,i)=>clamp(Math.round(a*gain+warm*[1,.72,.51][i]),0,255)).join(',')+')';
 const inks=[paint(.67,0),paint(1,1),paint(1.16,23)];
 colorsOf.set(img,inks);return inks
}
function hair47(c,j){
 const {side,back,girl,name,cut,locks}=j,hood=name==='cloak'&&girl,hat=name==='strawhat';
 const fringe=girl&&(!hood||!back),[nx,chin]=cut;
 if(hood&&back)return;
 const inks=hairInk(j.img,side?(side<0?145:111):112,hat?74:hood?69:52);
 const lock=(x,y,dx,dy,bend,r)=>{
  c.save();c.translate(x,y);
  c.beginPath();c.moveTo(-r,0);
  c.bezierCurveTo(-r+bend,dy*.33,dx-bend-r*.58,dy*.76,dx,dy);
  c.bezierCurveTo(dx-bend+r*.84,dy*.86,r+bend,dy*.34,r,0);
  c.fillStyle=inks[1];c.fill();
  curve(c,inks[0],.86,dx,dy,dx-bend-r*.5,dy*.86,bend*.37-r*.8,dy*.48);
  curve(c,inks[2],1.1,1,1,bend*.83+r*.41,dy*.24,dx*.45-bend*.07,dy*.54);
  c.restore()
 };
 if(!hat&&!hood){
  // Crown cowlick and the shorter secondary lock catch up at different rates.
  const x=side?-side*13:-15;
  lock(nx+x,31,-23+locks*.9,-11+locks*.5,3,4.2);
  lock(nx+x+11,28,-16+locks*.42,-14+locks*.33,2,3.3)
 }
 if(hood&&side)return;
 for(const s of [-1,1]){
  if(side&&s===side)continue;
  const trail=fringe?(hat?13:name==='vest'?15:26):8;
  const offset=side?(girl?45:32):hood?28:girl?(hat?43:44):hat?32:39;
  const base=chin-(fringe?20:hat?49:42),at=nx+s*offset;
  const gust=locks*(fringe?1:.59);
  lock(at,base,s*2+gust,trail,s*7+gust*.32,fringe?5.8:3.8);
  if(fringe)lock(at+s*3,base+5,s*10+gust*.73,trail*.71,s*3.4,3.6)
 }
}
function face47(c,j){
 const {girl,name,back,cut,side,blink,pose}=j;
 if(back)return;
 const [mouth,profileEye,profileY,lipX,lipY]=faces[name][+girl],hood=girl&&name==='cloak';
 const dir=x=>side>0?256-x:x;
 const size=hood?.72:1;
 const eyes=side?[dir(profileEye)]:[cut[5],cut[6]],ey=side?profileY:cut[7];
 const q=pose?.emotion||0,joy=j.act==='happy'?q:j.act==='greet'?.54*q:0;
 const pain=j.act==='hurt'?q:0,attack=j.act==='attack'?q:0,nap=j.act==='sleep'?q:0;
 const shutting=clamp(blink+.1*attack+.21*pain);
 for(const x of eyes){
  const outward=side?-side:x<128?-1:1,w=(side?8.1:10.7)*size;
  if(shutting>.005){
   // The lid covers the original pupil from the top down. The nose and
   // lower lashes remain visible while closing or opening the eye.
   c.save();c.translate(x,ey);c.scale(outward,1);
   const lid=-w+shutting*w*1.96;
   c.beginPath();c.rect(-1.08*w,-w*1.25,2.22*w,lid+1.45*w);c.clip();
   oval(c,0,0,w*1.03,w*(side?1.34:1.08),'#f7d2ad');c.restore();
   c.save();c.globalAlpha*=range(.18,.85,shutting);
   const y=ey+(1-shutting)*w*.7;
   curve(c,'#523628',2*size,x-w*.75,y,x,y+size*(4-11*joy-6*pain),x+w*.75,y);
   c.restore()
  }
  if(pain+attack+joy>.01){
   const raised=(1.8*joy+pain*2-attack*3)*size,angle=(attack*4-pain*3)*size;
   c.save();c.globalAlpha*=q;
   curve(c,'#52321f',2.25*size,x-outward*w*.69,ey-w-1-raised+angle,
    x,ey-w-4-raised,x+outward*w*.85,ey-w-1-raised-angle*.38);
   c.restore()
  }
  if(joy>.015){
   c.save();c.globalAlpha*=joy*.45;
   oval(c,x+outward*w*.51,ey+w*1.27,w*.72,w*.32,'#df7c66');c.restore()
  }
 }
 if(!pose||q<.01)return;
 const x=side?dir(lipX):128,y=side?lipY:mouth;
 const w=(side?3.2:7.9)*size,open=(joy*5.4+attack*2.8+pain*3.3+nap*1.95)*size;
 c.save();c.translate(x,y);c.globalAlpha*=range(0,.81,q);
 if(!side)oval(c,0,0,w*1.22,4.1*size,'#f9d7b4');
 const arc=(joy*3.7-pain*3.2+nap)*size;
 c.beginPath();c.moveTo(-w,0);c.quadraticCurveTo(0,arc,w,0);
 c.quadraticCurveTo(0,arc+open*1.8,-w,0);c.fillStyle='#823f36';c.fill();
 curve(c,'#743e30',1.45*size,-w,0,0,arc,w,0);
 if(!side&&joy>.34)curve(c,'#ffb7a6',1.8*size,-w*.41,open*.86,0,open*.93,w*.41,open*.86);
 c.restore()
}
function portrait47(c,j){
 const {img,cut,side,back,girl,name,nod,blink}=j;
 const [nx,chin,,,,ex1,ex2,eyeY]=cut;
 const crop=11;
 // Keep the profile leaning slightly toward the travel direction. The hat
 // adds to the height without changing where the neck meets the collar.
 const h=name==='strawhat'?76:girl&&name==='cloak'&&!back?64:girl?69:72;
 const sx=girl?(name==='cloak'?.72:name==='strawhat'?.568:.65):(name==='cloak'?.57:.625);
 const sy=h/(chin-crop);
 const loose=girl&&(name==='traveler'||name==='cloak'||name==='vest');
 c.save();c.translate(side*1.5,-6);c.rotate(nod);c.scale(sx,sy);
 c.translate(-nx,-chin);
 if(loose&&!back){
  const width=name==='cloak'?27:32,extra=name==='vest'?7:21;
  c.beginPath();c.moveTo(0,0);c.lineTo(256,0);c.lineTo(256,chin+extra);
  c.lineTo(nx+width,chin+extra);c.lineTo(nx+width*.73,chin-1);
  c.lineTo(nx-width*.73,chin-1);c.lineTo(nx-width,chin+extra);
  c.lineTo(0,chin+extra);c.closePath();c.clip();
  c.drawImage(img,0,0,256,chin+extra,0,0,256,chin+extra)
 }else {
  const end=back&&girl?chin+4:chin+1;
  c.drawImage(img,0,0,256,end,0,0,256,end)
 }
 hair47(c,j);face47(c,j);
 c.restore()
}
export function hero(c,img,look,x,y,tile,dir,move,phase,parity,run,ms,opt={}){
 if(!img)return y-HEIGHT*tile;
 const side=dir==='right'?1:dir==='left'?-1:0,back=dir==='up';
 const girl=look.gender==='girl',name=Object.hasOwn(tailoring,look.outfit)?look.outfit:'traveler';
 const cut=tailoring[name][+girl][side<0?1:side>0?2:back?3:0];
 const mounted=!!opt.mounted,reduced=reduce?.matches;
 const amp=move&&!mounted?clamp(opt.gain??1)*(reduced?.56:1):0;
 const pulse=(ms||0)*tau/3400;
 const breath=reduced?0:sin(pulse)*(1-amp);
 const u=wrap((phase+parity%2)*.5),clock=tau*u;
 const stride=sin(clock-(run?.18:.06));
 const lift=amp*(run?9:4.6)*stride**2;
 const pose=mounted||move||reduced?null:gesture(opt.action,opt.progress,side,back);
 const hipX=(side?0:amp*3.55*sin(clock+.23)+breath*.77)+(pose?.x||0);
 const rest=reduced?0:cos(pulse-.45)*(1-amp);
 const step=amp*(run?1:.71);
 const trail=step*sin(clock-.8),cloth=step*sin(clock-1.15);
 const secondary=pose?.drag||0,turn=pose?.swivel||0;
 const hipY=(mounted?179:149)-lift+(pose?pose.drop-pose.hop:0);
 const shoulderY=hipY-69-2.13*breath+.42*rest+(pose?.sit||0)*5;
 const lean=side*amp*(run?.118:.043)+(side?0:amp*.022*sin(clock-.32))+.006*breath+(pose?.tilt||0);
 const lag=amp*sin(clock-.64)*(run?.115:.067)+(reduced?0:.015*cos(pulse+.4)*(1-amp));
 const nod=-lean*.47+(side?.012:.021)*amp*sin(clock-.62)+.013*breath+
  (reduced?0:.022*(1-amp)*cos(pulse-.16));
 const q=((ms||0)+1550)%3400,blink=!reduced&&q<150?sin(PI*q/150):0;
 const t={side,back,amp,girl,name,cut,img:texture(img),mounted,run,hipX,hipY,breath,pose,flutter:lag+(pose?.hem||0),nod:nod+(pose?.nod||0),blink:max(blink,pose?.eyes||0),
  act:pose?opt.action:'',local:pose?.timing||0,tail:cloth*5.2+rest*1.4+secondary*5.4,
  lattice:trail*4.1+turn*3.7+breath*1.13,
  locks:2.36*rest+1.9*breath+7.7*trail-4.4*side*step+secondary*7.6+2.8*turn,
  sleeveTone:wool[look.shirtColor]||wool.cream};
 const left=gait(u,-1,run),right=gait(u,1,run);
 const bob=(opt.hop||0)-(opt.blocked||0)*1.8+(opt.settle||0);
 const size=tile*HEIGHT/240;
 c.save();c.lineCap='round';c.lineJoin='round';c.imageSmoothingEnabled=true;
 c.translate(x,y-bob);c.scale(size,size);c.rotate(clamp(opt.fallen||0)*1.08);c.translate(0,-240);
 if(!side&&(back?-1:1)*(left.swing-right.swing)>0){
  lowerBody(c,t,1,right);lowerBody(c,t,-1,left)
 }else{lowerBody(c,t,-1,left);lowerBody(c,t,1,right)}
 c.translate(hipX,hipY);c.rotate(lean);c.translate(0,shoulderY-hipY);
 if(side||back)sleeve(c,t,-1,left);
 if(back)sleeve(c,t,1,right);
 const skin=gradient(c,-8,-5,9,-7,calf);
 oval(c,0,-6,9.5,12,'#66422c');oval(c,0,-6,8.1,11,skin);
 clothing(c,t);
 oval(c,0,-.65,14,4.5,'#44261429');
 if(!side&&!back)sleeve(c,t,-1,left);
 // Reaching towards the camera or waving across the cheek takes the hand
 // in front of the hair. The departing arm vanishes behind the shoulders.
 const overFace=!back&&pose&&(opt.action==='greet'||opt.action==='attack')&&pose.right[0]>.55;
 if(!back&&!overFace)sleeve(c,t,1,right);
 portrait47(c,t);
 if(overFace)sleeve(c,t,1,right);
 c.restore();
 return y-bob-(240+lift+1.65*breath+(pose?pose.hop-pose.drop:0))*size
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
 const pose46=drawField(...arguments);
 if(pose46)return pose46;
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
 blades(.058);blades(0);ink47.mill(c,0,0,1.27,t,.89);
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
 ink47.fire(c,5.265,13.29,.405,t,.12);
 if(t)for(let k=0;k<5;k++){
  const u=(t*.81+k*.4)%1;
  oval(c,5.26+.14*sin(u*3+k*2),13.11-u*.33,.013,.024*(1-u),'rgba(255,229,113,'+sin(u*PI)+')')
 }
 c.restore()
}
function hot(c,x,y,t,salt){
 c.fillStyle='#a74324';c.fillRect(x,y,1.004,1.004);
 ink47.magma(c,x,y,salt,t,0,1);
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
   if(moving&&salt<.31)ink47.eddy(c,x,y,salt,clock,shoreL||shoreR);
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
