import {drawCel51} from '../v51/cels.mjs';
import {paintF3Player} from '../v52/f3-render.mjs';
import {flightPose,paintFlight} from '../world-studio/creature-flight.mjs';
import * as paint48 from '../v48/hero-paint.mjs';
import {studioFrame,studioBody,studioHead,studioBack} from '../v50/avatar.mjs';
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
// Feet are registered at the actor anchor (field cell + 0.93). The head
// crown is 170 cm above that point. A hat is drawn above the crown.
export const HEIGHT=1.44, HERO_CM=170, gaitSamples=96;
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
const wrap=u=>u-Math.floor(u);

// A field cell is one walking cycle or one running footfall. Hold each
// planted sole in world space. The swing is a Hermite return with the
// same incoming/outgoing ground velocity, not an eased sliding contact.
const strides=[false,true].map(run=>Array.from({length:gaitSamples},(_,i)=>{
 const t=i/gaitSamples,duty=run?.302:.536;
 const p=clamp(t/duty),r=clamp((t-duty)/(1-duty));
 const span=(run?2:1)*240/HEIGHT;
 const contact=(.5-p)*duty+smooth(r)-(1-duty)*r;
 // Opposite hand follows the forward leg a little later than the shoulder.
 const mid=(t-duty*.5)*tau;
 const swing=-sin(mid+.08);
 const arc=sin(PI*r)**2;
 const lift=(run?42:17)*arc*(1+(run?.92:.67)*cos(PI*r));
 const toe=run?
  -.11+.11*range(0,.067,t)+1.01*range(.12,.43,t)-1.22*range(.43,.92,t)+.10*range(.92,1,t):
  -.202+.202*range(0,.105,t)+.68*range(.34,.63,t)-.94*range(.63,.916,t)+.058*range(.916,1,t);
 return {x:span*contact,lift, toe,swing,weight:range(0,.14,p)*(1-range(.71,1,p)),
  drive:sin(mid-(run?.255:.175)),recover:cos(mid-.19)}
}));
export function gait(phase,side,run){
 const u=wrap(phase+(side<0?.5:0)),frame=u*gaitSamples,i=Math.floor(frame),s=frame-i;
 const table=strides[run?1:0],a=table[i],b=table[(i+1)%gaitSamples],mix=k=>a[k]+(b[k]-a[k])*s;
 return {x:mix('x'),lift:mix('lift'),toe:mix('toe'),swing:mix('swing'),weight:mix('weight'),
  drive:mix('drive'),recover:mix('recover'),plant:u<(run?.302:.536)}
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
  g.spread=g.hop*.35;g.foot=g.hop*(side?side*.46:.2);g.lift=g.hop*(.32+.16*g.swivel)
 }else if(action==='sleep'){
  const sink=beat(0,.28,.79,1),drowse=beat(.08,.34,.79,.98);
  const air=sin(2*w-.64)*drowse;
  g.sit=sink;g.drop=78*sink+1.65*air;g.x=-f*(side?11:3)*sink;
  g.swivel=.36*air;g.drag=.55*air;
  g.recoil=.28*sin(2*w+.33)*drowse;
  g.spread=side?5*sink:7*sink;g.foot=side?side*16*sink:0;
  g.tilt=f*((side?.28:.12)*drowse+.026*air);
  g.nod=f*((side?.24:.24)*drowse-.061*air);g.hem=-f*.13*sink;
  g.eyes=beat(.11,.20,.81,.91);
  g.right=[drowse,side?.65:-.14,side?2.43+.16*air:-1.66+.13*air];
  g.left=[drowse,side?.54:-.07,side?1.96: -1.78-.04*air]
 }else if(action==='hurt'){
  const hit=beat(.02,.15,.2,.69),brace=beat(.14,.38,.49,1);
  const shake=sin(w*2+.34)*hit*(1-u);
  g.x=f*(-13*hit+2.3*shake);g.drop=17*brace+3*hit;
  g.recoil=hit;g.drag=-hit+.6*brace;g.swivel=shake;
  g.spread=3*brace;g.lift=9*beat(.07,.16,.18,.38);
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
  // The rear heel stays planted. The lead foot finds the ground before
  // the shoulder turns, the fist arrives last and the cloth follows it.
  const set=beat(0,.19,.68,.98),coil=beat(.02,.235,.268,.393);
  const step=beat(.158,.349,.676,.88);
  const send=beat(.255,.39,.432,.703),reach=beat(.328,.43,.474,.655);
  const drive=beat(.287,.407,.46,.682),catching=beat(.43,.532,.58,.791);
  const settle=beat(.665,.81,.824,1),guard=beat(.017,.158,.718,.984);
  g.anchor=true;g.plant=step;g.fist=reach;g.recoil=drive-.53*coil-.45*catching;
  g.swivel=-.97*coil+1.24*drive-.25*settle;
  g.emotion=beat(.05,.23,.69,.97);
  g.drop=4.4*set+9.62*coil-3.82*send+5.36*catching+3.15*settle;
  g.x=side?side*(-9.2*coil+12.7*send+3.5*step-2.2*settle):
    -5.4*coil+5.93*send+1.6*step-2.02*settle;
  g.spread=0;g.foot=(side?side*22:9)*step;
  g.lift=10.6*beat(.115,.232,.242,.356)+6.9*beat(.66,.747,.76,.905);
  g.tilt=f*(-.134*coil+.193*drive-.049*settle+(side?.034:.011)*set);
  g.nod=-.49*g.tilt+f*(.055*coil-.035*reach+.04*catching);
  g.drag=beat(.09,.293,.319,.51)-1.19*beat(.365,.53,.57,.791)+.32*settle;
  g.hem=f*(.143*g.drag-.05*catching);g.eyes=.65*beat(.521,.551,.563,.59);
  g.right=side?[guard,-.18-.627*coil+1.67*reach+.31*catching,2.32+.16*coil-.793*reach+.26*catching]:
   [guard,.5+.38*coil+(back?.32:-.59)*reach,-2.08-.34*coil+(back?1.77:1.09)*reach-.15*catching];
  g.left=[guard,side?.33+.244*coil-.99*drive:.43+.39*drive,
   side?2.42-.34*coil-1.62*drive:-1.81-.13*coil+.73*drive];
 }else return null;
 return g
}
// Keep the original painted hair, hat and face profile. New garments use
// the active shirt dye independently of the direction or activity.
const heroTextures=new WeakMap();
function texture(img){
 if(heroTextures.has(img))return heroTextures.get(img);
 let clean=img;
 try{clean=cleanSprite(img)}catch{/* use the in-memory sprite if readback is unavailable */}
 heroTextures.set(img,clean);return clean
}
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
function portrait48(c,j){
 const {img,cut,side,back,girl,name,nod}=j;
 const [nx,chin]=cut;
 // Keep the profile leaning slightly toward the travel direction. The hat
 // adds to the height without changing where the neck meets the collar.
 // Top painted row varies by cut. Align the actual crown, preserving
 // proportions of smaller faces by giving the neck a longer inset.
 const crown=name==='strawhat'?13:girl?13:14;
 const h=name==='strawhat'?82:girl?71:75;
 const sx=girl?(name==='cloak'?.72:name==='strawhat'?.568:.65):(name==='cloak'?.57:.625);
 const sy=h/(chin-crown);
 const loose=girl&&(name==='traveler'||name==='cloak'||name==='vest');
 c.save();c.translate(side*1.5+j.headX,-(girl&&name!=='strawhat'?9:5)+j.headY);c.rotate(nod);c.scale(sx,sy);
 c.translate(-nx,-chin);
 if(loose&&!back){
  const width=name==='cloak'?27:32,extra=name==='vest'?7:21;
  // Taper the painted curls to points against the upper garment, leaving
  // a narrow recess for the collar even in a deep bow.
  c.beginPath();c.moveTo(0,0);c.lineTo(256,0);c.lineTo(256,chin-2);
  c.lineTo(nx+width+26,chin-1);
  for(const sign of [1,-1]){
   const from=sign>0?53:24,to=sign>0?24:53;
   for(let i=0;i<3;i++){
    const dx=from+(to-from)*i/3;
    c.quadraticCurveTo(nx+(dx-4)*sign,chin+extra*.76,nx+sign*(dx-6*sign),chin+extra*(i===1?1:.74));
    c.lineTo(nx+sign*(dx-9*sign),chin+extra*.32)
   }
   if(sign===1){c.lineTo(nx+width*.65,chin-1);c.lineTo(nx-width*.65,chin-1)}
  }
  c.lineTo(0,chin-2);c.closePath();c.clip();
  c.drawImage(img,0,0,256,chin+extra,0,0,256,chin+extra)
 }else {
  const end=back&&girl?chin+4:chin+1;
  c.drawImage(img,0,0,256,end,0,0,256,end)
 }
 hair47(c,j);paint48.expression(c,j);
 c.restore()
}
// Water movement follows the boat or swimmer, never the walking contacts.
// Keep the torso near the centreline as the arms reach and pull in sequence.
function afloatPose(ms,dive,move,side){
 const phase=ms*tau/(dive?(move?1510:2860):3380),sway=sin(phase);
 const forward=side||1,drive=move?1:.54;
 const pull=s=>{
  const u=phase+(s<0?PI:0),reach=.5+.5*cos(u),press=sin(u);
  return dive?[drive,side?.15+1.4*reach: .38+.8*reach,
    side?.21+1.25*reach+.51*press:-.33+.92*reach-.44*press]:
    [.76,side?.18+.19*s+.12*sway:.36+.11*sway*s,
     side?.71+.21*s+.17*sway:-.20-.22*sway*s];
 };
 return {x:forward*sway*1.4,drop:dive?5+2.1*sway:2.1+1.4*sway,hop:0,
  tilt:forward*(dive?(side?.23:.08)+sway*.05:sway*.048),nod:-forward*(dive?.12+.02*sway:.028*sway),
  eyes:0,hem:.032*sway,spread:dive?3+1.6*sway:3,
  lift:0,foot:0,left:pull(-1),right:pull(1),emotion:0,timing:wrap(phase/tau),recoil:0,sit:0,
  fist:0,swivel:.3*sway,drag:cos(phase)*.57,fin:dive?drive*sin(2*phase):0,depth:dive?1:0};
}
export function hero(c,img,look,x,y,tile,dir,move,phase,parity,run,ms,opt={}){
 // Player-only override, before custom avatar preparation and ink layers.
 // The legacy hero stays available if the F3 sheet cannot be decoded.
 const bob=(opt.hop||0)-(opt.blocked||0)*1.8+(opt.settle||0);
 if(paintF3Player(c,look,x,y-bob,tile*HEIGHT,dir,move,phase,parity,run,ms,opt,reduce?.matches))
  return y-bob-tile*HEIGHT;
 const studio=look?.studio?studioFrame(look.studio,dir):null;
 if(!img&&!studio)return y-HEIGHT*tile;
 const side=dir==='right'?1:dir==='left'?-1:0,back=dir==='up';
 const girl=studio?studio.female:look.gender==='girl';
 const name=studio?(['vest','linen'].includes(studio.s.top)?'vest':'traveler'):
  Object.hasOwn(tailoring,look.outfit)?look.outfit:'traveler';
 const cut=tailoring[name][+girl][side<0?1:side>0?2:back?3:0];
 const mounted=!!opt.mounted,reduced=!opt.preview&&reduce?.matches;
 const water=!mounted&&!!(opt.boating||opt.diving);
 const travel=clamp(Number.isFinite(opt.travel)?opt.travel:0);
 const moving=move&&!mounted&&!water;
 const start=moving&&opt.firstStep&&!opt.stopping?1-range(0,run?.41:.234,travel):0;
 const ending=moving&&opt.lastStep?range(run?.70:.831,1,travel):0;
 const arrival=opt.stopping&&move&&!mounted?1:0;
 const gaitGain=moving?clamp(opt.gain??1):0;
 // A lighter upper-body motion must not shorten the ground contact.
 // Keep some momentum at the final cell centre for the settling frames.
 const amp=gaitGain*(reduced?.46:1)*(1-start*.63)*(1-.32*ending);
 const pulse=(ms||0)*tau/3400;
 const breath=reduced?0:sin(pulse)*(1-amp);
 const centred=opt.stopping!==undefined;
 const u=wrap((phase+parity%2)*.5+(centred?(run?.151:.268):0));
 const previous=opt.previousRun;
 const blend=centred&&!opt.firstStep&&!arrival&&typeof previous==='boolean'&&previous!==run?
  1-range(0,run?.25:.16,travel):0;
 const pace=Number(run)+(Number(!!previous)-Number(run))*blend;
 const mid=wrap(u-(run?.151:.268));
 const clock=tau*(mid+.268);
 const stop=arrival?4*gaitGain*(1-gaitGain)*(reduced?.25:1):0;
 // Heel strike, knee compression, then a rise over the supporting foot.
 const bounce=2*clock-(.585+2.09*pace);
 const lift=amp*(.67+1.68*pace-(3.86+3.44*pace)*cos(bounce))-stop*4.4;
 const pose=water?afloatPose(reduced?0:ms||0,!!opt.diving,move&&!reduced,side):
  mounted||move||reduced?null:gesture(opt.action,opt.progress,side,back);
 const load=amp*(.91*sin(clock-.13)+.09*sin(3*clock-2.93));
 const hipX=(side?side*(amp*(1.12+3.27*pace+.88*sin(bounce-.33))+stop*3.7):4.54*load+breath*.77)+(pose?.x||0);
 const rest=reduced?0:cos(pulse-.45)*(1-amp);
 const step=amp*(.71+.29*pace);
 const trail=step*sin(clock-.8),cloth=step*sin(clock-1.15);
 const secondary=pose?.drag||0,turn=pose?.swivel||0;
 const hipY=(mounted?179:149)-lift+(pose?pose.drop-pose.hop:0);
 const shoulderY=hipY-69-1.65*breath+.42*rest+(pose?.sit||0)*5+amp*sin(bounce-.28)*(.89+.67*pace);
 const lean=(side?side*(amp*(.043+.089*pace+(.017+.011*pace)*cos(bounce-.87))+.045*stop):
  amp*(.022+.019*pace)*sin(clock-1.64))+.006*breath+(pose?.tilt||0);
 const lag=amp*(side?side*sin(bounce-1.15):sin(clock-.81))*(.052+.033*pace)+(reduced?0:.015*cos(pulse+.4)*(1-amp));
 const nod=-lean*.55+(side?side*.036*sin(bounce-1.16):.026*sin(clock-.62))*amp+.013*breath+
  (reduced?0:.022*(1-amp)*cos(pulse-.16));
 const q=((ms||0)+1550)%3400,blink=!reduced&&q<150?sin(PI*q/150):0;
 const torsion=turn*.86-amp*(.67+.17*pace)*cos(clock-.26)+rest*.19;
 const headX=side?side*amp*(1.2+.86*cos(bounce-1.4)):amp*1.31*sin(clock-.97);
 const headY=amp*(1.18+.82*pace)*sin(bounce-.81)+stop*1.22;
 const packLift=amp*(1.25+1.18*pace)*cos(bounce-1.14)+stop*1.85+(pose?.recoil||0)*1.82;
 const t={side,back,amp,pace,packLift,girl,name,cut,studio,img:studio?studio.head:texture(img),mounted,run,hipX,hipY,breath,pose,rest,torsion,headX,headY,stop,lean,shoulderY,kneeX:0,flutter:lag+(pose?.hem||0),nod:nod+(pose?.nod||0),blink:max(blink,pose?.eyes||0),
  act:pose?opt.action:'',local:pose?.timing||0,tail:cloth*5.2+rest*1.4+secondary*5.4,
  lattice:trail*4.1+turn*3.7+breath*1.13,
  locks:2.36*rest+1.9*breath+7.7*trail-4.4*side*step+secondary*7.6+2.8*turn,
  sleeveTone:studio?.sleeves||wool[look.shirtColor]||wool.cream};
 const left=gait(u,-1,run),right=gait(u,1,run);
 // Both modes cross the cell boundary in single support. Advance the
 // outgoing gait by the same *distance* while blending to the new swing.
 if(blend){
  const prior=wrap(mid+(previous?.151:.268)+travel*((previous?.5:1)-(run?.5:1)));
  for(const [k,leg] of [[left,-1],[right,1]]){
   const old=gait(prior,leg,previous);
   for(const name of ['x','lift','toe','swing','weight','drive','recover'])k[name]+=(old[name]-k[name])*blend
  }
 }
 // Root displacement follows the planted shoe even as the free leg
 // gathers on departure or arrival. Only the lifted foot is shortened.
 const contact=moving&&!arrival?1:gaitGain;
 const atStart=cos(tau*(mid-travel*(run?.5:1)))>0?right:left;
 const atEnd=run?(atStart===left?right:left):atStart;
 for(const k of [left,right]){
  const carry=gaitGain*(1-start*.87)*(1-.62*ending);
  k.strength=k.plant?contact:carry;
  k.clearance=k.strength*(reduced?.53:1);
  // Match the staggered resting stance without dragging the loaded boot.
  // The first supporting foot releases its offset after toe-off. The last
  // one reaches its resting offset before the final heel strike.
  const lead=moving&&opt.firstStep&&k===atStart?1-range(run?.306:.27,run?.73:.48,travel):0;
  const finish=moving&&opt.lastStep&&k===atEnd?range(run?.38:.57,run?.695:.73,travel):0;
  k.stand=max(1-k.strength,lead,finish)
 }
 const scale=studio?studio.height/HERO_CM:1,width=studio?.width||1;
 const size=tile*HEIGHT/240*scale;
 // Custom outfits always keep their own wardrobe layers.
 if(!look?.studio){
  const action=opt.fallen?'fallen':mounted?'mount':water?(opt.diving?'dive':'boat'):
   pose?opt.action:amp?(run?'run':'walk'):'idle';
  const frame=opt.fallen?clamp(opt.fallen):reduced?0:water?pose.timing:pose?clamp(opt.progress):amp?u:wrap((ms||0)/3400);
  const facing=side===1?3:side===-1?1:back?2:0;
  if(drawCel51(c,'hero',(girl?'girl-':'boy-')+name,action,facing,frame,x,y-bob,240*size))
   return y-bob-240*size;
 }
 // A short or slim avatar covers the same cell distance per stride.
 if(studio&&side){left.x/=scale*width;right.x/=scale*width}
 const legs=studio?{...t,girl:false,name:studio.s.bottom==='cropped'?'vest':'traveler'}:t;
 c.save();c.lineCap='round';c.lineJoin='round';c.imageSmoothingEnabled=true;
 c.translate(x,y-bob);c.scale(size*width,size);c.rotate(clamp(opt.fallen||0)*1.08);c.translate(0,-240);
 if(!side&&(back?-1:1)*(left.swing-right.swing)*amp>0){
  paint48.leg(c,legs,1,right);paint48.leg(c,legs,-1,left)
 }else{paint48.leg(c,legs,-1,left);paint48.leg(c,legs,1,right)}
 c.translate(hipX,hipY);c.rotate(lean);c.translate(0,shoulderY-hipY);
 // Hands sweep *behind* the torso on the return stroke. Swap depth at
 // the outside of the silhouette, never through the coat or the face.
 const rear=(s,k)=>side?s<0:amp>.16?(back?k.drive>0:k.drive<0):back;
 const leftBehind=rear(-1,left),rightBehind=rear(1,right);
 if(leftBehind)paint48.arm(c,t,-1,left);
 if(rightBehind)paint48.arm(c,t,1,right);
 if(studio)studioBack(c,t);else paint48.drape(c,t);
 oval(c,0,-3,9.2,11,'#754329');oval(c,0,-3.5,8.51,10,studio?.skin[1]||'#e3b183');
 if(studio)studioBody(c,t);else paint48.torso(c,t);
 if(!leftBehind)paint48.arm(c,t,-1,left);
 const above=!back&&pose&&(opt.action==='greet'||opt.action==='attack')&&pose.right[0]>.51;
 if(!rightBehind&&!above)paint48.arm(c,t,1,right);
 if(studio)studioHead(c,t);
 else {paint48.collar(c,t);portrait48(c,t)}
 if(above)paint48.arm(c,t,1,right);
 c.restore();
 return y-bob-(240+(studio?studio.hatRise:name==='strawhat'?7:0)+lift+1.65*breath+(pose?pose.hop-pose.drop:0))*size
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
 // Match the field stride to displacement, including during acceleration.
 // Direction changes carry the supporting foot through the corner.
 const travel=Math.hypot(t.x-q.lastX,t.y-q.lastY);
 if(travel<1.35)q.hero+=min(travel*(t.running?.5:1),dt/236);
 q.move+=(Number(!!t.walking)-q.move)*(1-Math.exp(-dt/(t.walking?29:72)));
 const peers=new Map();
 const others=t.others?.map(p=>{
  const old=q.peers.get(p.name)??p,dist=Math.hypot(p.x-old.x,p.y-old.y);
  const running=dist/max(1,dt)>.005;
  const step=(old.step||0)+(dist<1?dist*(running?1:2):0);
  peers.set(p.name,{...p,step});
  return {...p,walking:dist>.001&&dist<1,phase:step%1,parity:Math.floor(step)%2,running}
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
const airborne=new Map();
export function buddy(c,t,x,y,tile,ground,mount=false){
 const dir=dirs[mount?t.dir:t.followDir]||dirs[t.dir]||'S',rec=obtain(t.followerId,dir);
 if(!rec?.R)return null;
 const {p,v,size}=rec,flip=dir==='E'?!v.flip:v.flip;
 const span=max(.32,v.bounds[3]-v.bounds[1]),w=max(.28,v.bounds[2]-v.bounds[0]);
 const height=mount?clamp(1.13+.23*size.height,1.22,1.78):clamp(.355+.45*Math.sqrt(size.height)+.05*size.length,.49,1.61);
 const side=tile*min(height/span,(mount?2.22:1.54)/w);
 const now=t.timeMs||0,raw=mount?t.v44HeroPhase||0:t.v44PetPhase||0;
 const amount=clamp(mount?(t.v44Move??Number(!!t.walking)):t.v44PetAmp||0);
 const happy=!mount&&!t.tiredFollow&&t.followerHappy?sin(PI*clamp(t.followerHappy))*.135:0;
 const cx=x+tile*.5,cy=y+tile*.94;
 // These values live only in the rendering canvas. Reset on a teleport,
 // loading a new scene, changing companion or switching to a mount.
 const carrier=followers.get(c.canvas);
 const states=buddy.motion??=new WeakMap(),key=(t.region?.id||'')+'/'+p.id+'/'+mount;
 let m=states.get(c.canvas);
 if(!m||m.key!==key||carrier&&carrier!==m.carrier||now<m.at||now-m.at>240){
  m={at:now,key,carrier,raw,phase:raw%1,amp:amount,rate:0,pace:0,wait:0,wing:0,beat:5.1,up:false,coast:0};
  states.set(c.canvas,m)
 }
 const dt=clamp((now-m.at)*.001,0,.09),travel=clamp(raw-m.raw+(raw<m.raw-.5?1:0),0,.7);
 m.at=now;m.raw=raw;
 const speed=dt>0?travel/dt:0,moving=mount?t.walking:t.followWalking;
 // Shoes plant at the end of a stride; a short final swing settles the rear
 // paw instead of freezing it above the ground when the leader stops.
 const pace=clamp((t.running?.63:0)+.37*range(1.27,3.1,speed));
 m.pace+=(pace-m.pace)*(1-Math.exp(-dt*10));
 const limit=clamp(1000/max(390,p.pace||520),1.33,2.44)*(1+.27*m.pace);
 const rate=clamp(speed*(mount?1:clamp(1.05-.063*p.weight,.76,1.06)),0,limit);
 m.rate+=(rate-m.rate)*(1-Math.exp(-dt*(rate>m.rate?24:15)));
 if(!moving&&speed<.18){
  m.wait+=dt;
  if(m.wait<.27&&m.amp>.03){
   const contact=(Math.ceil((m.phase-.014)*2)/2+.014)-m.phase;
   m.phase+=max(0,min(contact,dt*max(.59,m.rate)))
  }
 }else{
  m.wait=0;m.phase+=min(limit*dt,max(0,m.rate)*dt)
 }
 m.amp+=(amount-m.amp)*(1-Math.exp(-dt*(amount>m.amp?23:13)));
 const phase=m.phase,amp=m.amp,run=m.pace>.55;
 const resting=!mount&&!moving&&!happy?range(1.6,3,m.wait):0;
 const motion={joy:happy?clamp(t.followerHappy):0,pace:m.pace,rest:resting,sleep:t.tiredFollow?range(2.4,3.2,m.wait):0,crouch:0,unfurl:0};
 const canFly=!mount&&p.id==='003'&&!reduce?.matches&&!C45.keepOriginal(p.id);
 const d='SWNE'.indexOf(dir);
 if(canFly&&amount>.17&&!airborne.has(d)){
  airborne.set(d,null);
  flightPose(d,C45.loadImage).then(v=>airborne.set(d,v)).catch(()=>airborne.delete(d))
 }
 const sheet=canFly&&airborne.get(d);
 const launch=sheet&&!t.tiredFollow&&(t.running||m.rate>1.32)&&amount>.58&&moving;
 m.coast=launch?min(.26,m.coast+dt):max(0,m.coast-1.5*dt);
 if(!sheet||t.tiredFollow||m.coast<=.01)m.up=false;
 else if(m.coast>.115)m.up=true;
 const previous=m.wing;
 m.wing=sheet?clamp(m.wing+dt*(m.up?2.85:-2.35)):0;
 const lift=smooth((m.wing-.17)/.83);
 const radius=tile*clamp(w*side/tile*.48,.21,mount?.83:.58);
 ground(c,cx,cy,radius*(1-.26*lift));
 const act51=mount?'mount':t.tiredFollow&&motion.sleep>.5?'sleep':happy?'happy':m.wing>.36?'fly':moving?(run?'run':'follow'):'idle';
 const time51=happy?motion.joy:moving&&m.wing<=.36?phase%1:now%2600/2600;
 if(drawCel51(c,'pet',p.id,act51,d,time51,cx,cy-tile*.245*lift,height*tile))
  return {sx:cx,sy:cy-height*tile*.75};
 if(sheet&&m.wing>.36){
  // Start and finish on an inward stroke. Land with feet down, then let the
  // knees absorb the remaining descent. Clock and anchor survive turns.
  if(previous<=.36)m.beat=5.1;
  else if(m.up)m.beat=(m.beat+dt*20)%64;
  else{
   const target=Math.ceil((m.beat-5.1)/8)*8+5.1;
   m.beat+=min(target-m.beat,dt*min(36,(target-m.beat)*2.35/max(.01,m.wing-.36)))
  }
  const rise=tile*(.245*lift+happy),size=side*(1.035+.042*lift);
  c.save();if(t.tiredFollow)c.globalAlpha*=.64;
  paintFlight(c,sheet,(m.beat%64)/64,cx,cy-rise+size*.082,size,{transparent:true});
  c.restore();
  return {sx:cx,sy:cy-rise-side*.5}
 }
 motion.crouch=sin(PI*clamp(m.wing/.36))*(m.up?.94:.74);
 motion.unfurl=range(.1,.36,m.wing);
 const [sx,sy]=petPose(c,rec,cx,cy-tile*.245*lift,side,now/1000,amp,phase,run,dir==='N'||dir==='S',flip,t.tiredFollow?.64:1,happy,motion);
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
