import {starter} from '../v52/pet-performance.mjs';
import {drawCel51} from '../v51/cels.mjs';
import {jointInk} from './creature-ink.mjs';
import {anatomy} from './creature-anatomy.mjs';
// Field, studio, atlas and combat share the same four registered performances.
// Anchors are authored in the local plate, not estimated from the outline.
import {paintFlight,tidyCut} from './creature-flight.mjs';
const {PI,sin,cos,min,max,abs}=Math,TAU=2*PI;
const ease=n=>{n=min(1,max(0,n));return n*n*(3-2*n)};
const pulse=(u,a,b,c,d)=>ease((u-a)/(b-a))*(1-ease((u-c)/(d-c)));
const bank=new WeakMap();
const canvas=(w,h)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a};

const styles=['003','010','029','248'];
export const specialActor=a=>a&&!a.retained&&!a.v?.singleView&&styles.includes(a.p?.id);
const pair=(w,p)=>p.map((q,i)=>i%2?q:w-q);
function rig(img,id,key){
  if(bank.has(img))return bank.get(img);
  const w=id==='003'?400:320,f=img.width/w,body=canvas(img.width,img.height),b=body.getContext('2d'),parts=[];
  b.drawImage(img,0,0);b.scale(f,f);
  // Partition along the coat, shells and leaf seams. An overlapping socket
  // remains painted at each hinge so the background never cuts through it.
  function cut(name,px,py,points,overlap=13,back=false,link=null){
    const xs=points.filter((v,i)=>!(i%2)),ys=points.filter((v,i)=>i%2);
    const x=min(...xs),y=min(...ys),tile=canvas(Math.ceil((max(...xs)-x)*f),Math.ceil((max(...ys)-y)*f)),g=tile.getContext('2d');
    function mask(c){c.beginPath();c.moveTo(points[0],points[1]);for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);c.closePath()}
    g.save();g.scale(f,f);g.translate(-x,-y);mask(g);g.clip();g.drawImage(body,0,0,w,w);g.restore();
    if(id==='003'||name==='sprout'||name.startsWith('cape'))tidyCut(tile,55*f*f);
    b.save();b.globalCompositeOperation='destination-out';mask(b);
    const grad=b.createRadialGradient(px,py,0,px,py,overlap);grad.addColorStop(0,'#0000');grad.addColorStop(.63,'#0000');grad.addColorStop(1,'#000');
    b.fillStyle=grad;b.fill();b.restore();
    parts.push({name,px,py,tile,x,y,back,link});
  }
  const symmetric=(name,px,py,polygon,overlap,back)=>{cut(name+'L',px,py,polygon,overlap,back);cut(name+'R',w-px,py,pair(w,polygon),overlap,back)};
  const side=key==='W',north=key==='N',eyes=[];
  if(id==='003'){
    if(side){
      cut('bootL',137,292,[109,289,153,300,132,335,127,365,61,362,61,330,113,317],18,true);
      cut('bootR',171,305,[141,304,160,292,186,309,197,338,213,351,200,383,128,381,127,344],21,true);
      cut('tail',254,295,[221,331,288,296,329,323,337,354,327,372,301,381,220,339],30,true);
      cut('wingL',83,146,[91,108,79,159,84,222,54,238,43,145],29,true);
      cut('wingR',191,147,[159,152,168,129,190,115,241,119,361,191,372,352,304,291,235,250,206,230,173,192],46,true);
      cut('head',132,100,[37,19,214,18,190,102,163,99,138,112,115,123,94,109,35,108],34);
      eyes.push([114,62,7,5,'#715146','head']);
    }else{
      symmetric('wing',140,146,[44,96,130,103,148,117,154,152,151,191,123,248,86,303,54,312],38,true);
      if(north){
        symmetric('boot',176,339,[133,329,183,322,192,360,176,377,139,367],17,true);
        cut('tail',201,302,[169,320,200,216,231,320,221,354,201,375,184,358],35,true);
        cut('head',200,96,[150,111,143,21,253,18,246,105,202,95],42);
      }else{
        symmetric('boot',174,305,[157,309,172,297,187,305,196,378,126,380,131,344,166,326],24,true);
        cut('head',200,106,[145,97,143,18,259,21,250,95,227,105,198,116,170,105],36);
        for(let x of [180,220])eyes.push([x,72,7,5,'#6b4937','head']);
      }
    }
  }else if(id==='010'){
    const drop=side?66:north?230:84;
    cut('drop',drop,side?116:north?111:114,[drop-9,side?118:114,drop,side?111:108,drop+9,side?118:114,drop+11,145,drop-11,145],5,false,'cap');
    if(side)cut('cap',151,144,[48,6,254,5,248,99,194,117,154,91,164,142,146,151,135,99,122,85,72,119,44,113],20);
    else cut('cap',160,145,[61,1,257,4,255,116,215,113,173,91,168,140,160,152,151,142,149,89,87,117,66,114],21);
    if(side){
      cut('antennaL',93,151,[75,115,111,115,111,137,88,157,75,151],10);
      cut('antennaR',146,161,[144,150,171,122,238,111,246,172,174,174,158,156,144,168],16);
      cut('capeR',179,211,[156,225,177,191,232,176,261,212,252,257,210,267],27);
      eyes.push([79,176,8,13,'#f1c477'],[132,187,14,15,'#f4d590']);
    }else{
      symmetric('antenna',142,141,[90,111,119,102,143,124,151,155,136,144,95,165],17);
      symmetric('cape',131,214,[88,175,115,209,138,217,111,251,71,267,64,239],23);
      if(!north)for(let x of [133,187])eyes.push([x,184,13.5,14,'#f6d487']);
    }
    for(let [i,x] of (side?[91,114,178,224]:[112,133,187,208]).entries()){
      const dx=(i<2?-1:1),py=(i===0||i===3)?269:273;
      cut('foot'+i,x,py,[x-10,py-5,x+10,py-5,x+dx*13+12,318,x+dx*13-13,318],13,true);
    }
  }else if(id==='029'){
    cut('sprout',side?121:160,75,side?[89,7,169,4,165,51,149,58,127,58,125,79,115,78,112,53,96,49]:[119,5,199,4,196,51,171,60,165,60,164,77,155,77,153,59,125,53],11);
    if(side){
      cut('earL',72,66,[8,74,78,45,77,84,47,134,12,140],26,true);
      cut('earR',175,77,[146,76,154,44,173,36,274,72,266,122,210,126,183,104],39);
      cut('tail',280,159,[272,136,259,99,315,103,317,181,289,178,273,156],18,true);
      cut('foot0',91,271,[69,264,116,265,118,292,93,314,62,313],30,true);
      cut('foot1',166,275,[142,269,193,264,191,319,148,319],30,true);
      cut('foot2',263,274,[239,266,288,267,284,312,239,314],31,true);

      eyes.push([64,118,8,7,'#da9265'],[133,125,14,14,'#ffc79f']);
    }else{
      symmetric('ear',106,94,[28,83,106,44,130,45,108,91,89,127,58,145,22,119],46);
      symmetric('foot',119,272,[95,268,143,266,143,318,97,315],29,true);
      if(north){
        cut('tail',157,179,[126,160,158,147,187,162,192,209,152,243,132,234,142,207,123,192],27);
        // The curled tail is painted on the rump. Rebuild the occluded fleece.
        b.save();b.beginPath();b.ellipse(157,192,39,53,0,0,TAU);b.clip();b.drawImage(img,206*f,159*f,26*f,61*f,117,138,81,109);b.restore();
      }else for(let x of [123,197])eyes.push([x,129,13,14,'#f7c197']);
    }
  }else{
    if(!north){
      const sets=side?[
        [[99,220],[14,204,76,179,118,199,107,263,112,308,37,302,28,251,46,219], [81,254],[65,241,81,239,104,256,118,293,96,296,82,264]],
        [[206,220],[165,240,201,202,223,207,238,252,178,300,130,298,134,256],[159,251],[127,276,137,253,159,243,168,254,151,264,134,278]]
      ]:[
        [[97,222],[58,223,81,200,121,206,148,242,157,285,145,318,87,309,52,275],[118,258],[110,244,124,241,147,253,155,293,140,299,129,271,113,262]],
        [[223,222],[262,223,239,200,199,206,172,242,163,285,175,318,233,309,268,275],[202,258],pair(320,[110,244,124,241,147,253,155,293,140,299,129,271,113,262])]
      ];
      for(let [i,[pivot,outline,hinge,thumb]] of sets.entries()){
        cut('thumb'+i,...hinge,thumb,17,false,'claw'+i);
        cut('claw'+i,...pivot,outline,31);
      }
      for(let x of (side?[103,176]:[117,203]))eyes.push([x,side?169:179,13,15,'#44a9ac']);
    }
    const hips=side?[[33,198,12,258],[48,212,35,279],[252,215,236,303],[268,211,280,280],[294,201,308,258]]:north?[[31,214,21,269],[53,241,55,301],[82,249,96,314],[238,249,224,314],[267,241,265,301],[289,214,299,269]]:[[28,212,17,272],[43,224,52,301],[277,224,268,301],[292,212,303,272]];
    for(let [i,[x,y,ex,ey]] of hips.entries())cut('foot'+i,x,y,[x-13,y-10,x+13,y-9,ex+16,ey+8,ex-16,ey+8,x-19,y+27],20,true);
    if(side){
      cut('reefL',201,82,[108,0,261,3,247,61,206,93,175,57,104,94],24,true);
      cut('reefR',226,102,[221,47,301,39,317,114,227,117],23,true);
    }else{
      cut('reefL',128,98,[27,20,122,31,159,83,131,113,77,146,26,139],25,true);
      cut('reefR',198,98,[186,31,291,24,306,130,234,134,189,107,164,82],23,true);
      cut('crown',160,74,[100,4,228,3,210,54,164,84,104,62],27,true);
    }
  }
  tidyCut(body,80*f*f);
  const obj={w,f,parts,body,eyes,side,north};bank.set(img,obj);return obj
}

function drawStage(c,a,mode,u,x,y,scale,opts={}){
  if(mode==='fly'&&a.flight){paintFlight(c,a.flight,u,x,y,scale,opts);return true}
  if(!a.rig?.original)return false;
  const id=a.p.id,dir=a.d,flip=dir===3;
  const {w,f,parts,body,eyes,side,north}=rig(a.rig.original,id,a.v.key);
  const crow=id==='003',bug=id==='010',pig=id==='029',crab=id==='248';
  const combat=mode==='attack'||mode==='skill',skill=mode==='skill',start=skill?a.p.skill.release:.29;
  const wind=combat?pulse(u,.015,start*.74,start*.83,start+.03):0;
  const lash=combat?pulse(u,start-.04,start+.045,start+.116,.79):0;
  const jab=combat?pulse(u,start,start+.05,start+.23,.77):0;
  const hit=mode==='hurt'?pulse(u,0,.095,.19,.86):0;
  const sleep=mode==='sleep',happy=mode==='happy',run=mode==='run',swim=mode==='swim';
  const gain=opts.gain??1,motion=['run','follow','walk','swim'].includes(mode)?gain:0;
  const rush=opts.pace??(run?1:0),settle=sleep?1:opts.sleep||0;
  const crouch=crow?opts.crouch||0:0,unfurl=crow?opts.unfurl||0:0;
  const slow=TAU*(opts.time??u),t=TAU*(mode==='follow'?2*u+.037*sin(TAU*u-.18):u),pace=t+.047*sin(2*t);
  const attentive=mode==='idle'?(opts.rest??1)*(1-settle):0;
  const peek=attentive*pulse((opts.time??u)%1,.18,.29,.46,.63);
  const listen=attentive*pulse((opts.time??u)%1,.47,.55,.61,.69);
  const breath=sin(slow-.28),sway=sin(slow+.97)+.25*sin(2*slow-.24);
  const rise=sin(pace-.32)**2,hop=happy?sin(t-.07)**2:0;
  const stretch=(1+.26*rush)*motion;
  const sinking=settle*(crab?.12:pig?.17:.14)+.069*crouch+.032*peek;
  const bob=motion*(crab?.008:bug?.015:pig?.029:.019)*(1+.36*rush)*rise;
  const shift=(side?.004:.015)*stretch*sin(pace-.26)+(sleep?.004:.007)*sway;
  const lean=side?-.024*stretch+.042*wind-.071*lash+.115*hit-.018*peek:shift*.80+.056*hit+.009*listen;
  const lift=bob+.063*hop+.026*hit+(swim?.07+.025*sin(t-.45):0)+(pig?.031:.015)*lash;
  const base=a.v.bounds[3]*w;
  if(!opts.transparent){
    c.save();c.fillStyle='rgba(43,45,31,.25)';c.beginPath();
    c.ellipse(x,y+1,scale*(crab?.30:bug?.158:.205)*(1-lift*2),scale*.034,0,0,TAU);c.fill();c.restore();
  }
  c.save();c.translate(x+scale*shift,y-scale*lift);c.scale((flip?-1:1)*scale/w,scale/w);c.rotate(lean);
  c.scale(1+.039*wind+.064*hit+.082*Number(sleep)-.009*breath,1-.08*wind-.073*hit-sinking+.026*lash+(sleep?.025:.012)*breath);
  c.translate(-w*.5,-base);
  const phases=Object.create(null);
  for(const part of parts){
    const name=part.name,j=+name.slice(-1)||0,sgn=part.px<w/2?-1:1;
    let r=0,dx=0,dy=0,sx=1,sy=1;
    if(name.startsWith('boot')||name.startsWith('foot')){
      const pair=crow?Number(sgn>0):pig?side?[1,0,1,0][j]:Number(sgn>0):[0,1,1,0][j];
      const beat=pace+(crab?j*2.46:pair*PI)+(bug?j*.21:0);
      const step=(beat/TAU+1.034)%1,support=(crab?.705:bug?.65:.611)-.182*rush;
      const swing=max(0,(step-support)/(1-support));
      const stride=step<support?1-2*step/support:2*ease(swing)-1-1.39*swing*(1-swing)*(1-2*swing);
      const flex=sin(PI*swing)**2;
      const push=stretch*(side?1:.46);
      r=(crow?.38:crab?.17:pig?.24:.29)*push*stride+(crab?.026:.009)*sin(slow+j*1.37)+sgn*(.14*hop+.06*wind-.15*lash+.17*hit);
      dx=-(side?1:.31)*motion*stride*(crow?3:crab?2.2:4)+sgn*(sleep?2:0);
      dy=-motion*flex*(crow?16:pig?10:7)*(1+.22*rush)+bob*w*(1-flex)-(hop*3+hit*3)-6*settle;
      // Keep the planted toe at floor height while the hips rise and tilt.
      // Outer crab legs touch first. The talons tuck during takeoff.
      dy-=motion*(1-flex)*(part.px-w*.5)*lean;
      if(crow){dy-=unfurl*7;r+=sgn*(.053*crouch-.087*unfurl)}
      sy=1-stretch*flex*.11+(side?0:.074*motion*stride);
      if(crab&&swim){r+=.29*sin(beat);dy+=6*sin(beat+.28)}
      if(pig&&combat)r+=sgn*jab*.24*sin(u*TAU*5+pair*PI);
    }else if(name.startsWith('wing')){
      const sweep=sin(pace+sgn*.27-.52);
      r=-sgn*(.025+.036*(1+sin(slow-.62))+.089*stretch*(1+sweep)+.15*wind+(.57+.1*sin(t*4))*lash+.27*hit+.32*hop);
      if(side)r=-.025-.092*stretch*sweep-.06*sin(slow+.28)-.21*wind-.48*lash+.08*hit;
      r-=sgn*(.46*unfurl+.077*crouch+.045*listen);
      dy=3*breath+3*wind-7*lash-2*hop-6*unfurl;
    }else if(name==='head'){
      r=(side?.038:.029)*sin(slow-.32)+(side?-.044:.025)*motion*sin(2*pace-.43)+(side?-.15:.143)*Number(sleep)-.1*wind+.13*lash+.085*hit;
      dy=2*breath-motion*3*sin(2*pace-.54)+4*Number(sleep)+4*wind-3*lash;
      r+=(side?-.12:.068)*peek+.093*listen-.077*crouch;
      dy+=5*crouch+4*peek;
      dx=side?-motion*4*sin(2*pace-.72)-3*lash-3*peek:3*sway+4*listen;
    }else if(name==='cap'){
      r=.064*sin(slow-.39)+.102*stretch*sin(pace-.76)+.08*hop+.12*wind-.16*lash+.04*jab*sin(t*5);
      sy=1+.023*breath+.037*stretch*sin(2*pace-.88)-.10*wind+.048*lash-.04*peek;r+=.086*listen;
    }else if(name==='drop'){
      r=.19*sin(slow-.9)+.29*stretch*sin(pace-1.03)+.23*lash;sy=1+.11*sin(t*2-.17);
    }else if(name.startsWith('antenna')){
      r=sgn*(.073*sin(slow*2+sgn*.35)+.18*stretch*sin(pace-.85)+.3*hop+.24*hit-.28*lash);
    }else if(name.startsWith('cape')){
      r=sgn*(-.066*sin(slow+.15)-.143*motion*rise-.22*hop-.33*jab-.21*hit);
    }else if(name.startsWith('ear')){
      const flap=sin(2*pace-.78+sgn*.23);
      r=-sgn*(.077*sin(slow-.14)+.09*pulse(u,.27,.31,.33,.44)+.155*stretch*flap+.20*hop+.20*hit+.15*wind-.24*lash-.15*Number(sleep));
      dy=motion*2*flap+2*settle;r-=sgn*(.11*peek+.17*listen);
    }else if(name==='sprout'){
      r=.11*sin(slow-.7)+.18*stretch*sin(pace-.9)+.27*hit+.22*hop+.26*lash;
      sy=1+.056*motion*sin(2*pace-.65)-.14*wind;
    }else if(name==='tail'){
      r=(pig?.145:.059)*sin(slow-.6)+(pig?.24:.17)*stretch*sin(pace-.9)+.16*hop+.11*lash;
      if(crow&&north)r*=.27;
      if(pig&&!side){r*=.29;dx=1.7*sin(slow)}
    }else if(name.startsWith('claw')){
      const scull=sin(pace+j*PI-.18);
      r=-sgn*(.055+.072*sin(slow+.54*j)+.115*motion*scull+.26*hop+.14*wind+.37*jab+.17*hit+(swim?.204*scull:0));
      dy=-2*breath+3*motion*scull-5*hop-7*lash-4*peek;dx=sgn*3*jab;r+=.088*listen*sgn;
    }else if(name.startsWith('thumb')){
      r=-sgn*(.12+.14*sin(2*slow+.41*j)+.04*motion+.23*hop+.31*wind+.17*hit+.15*jab*(1+cos(t*6)));
    }else if(name.startsWith('reef')||name==='crown'){
      r=.033*sin(slow+sgn*.35)+.041*stretch*sin(pace-.59)+sgn*(.074*jab+.07*hit+.052*hop);
      sy=1+.016*breath+.044*lash;
    }
    phases[name]=[part.px,part.py,r,dx,dy,sx,sy];
  }
  function joint(name){
    const [px,py,r,dx,dy,sx,sy]=phases[name];
    c.translate(px+dx,py+dy);c.rotate(r);c.scale(sx,sy);c.translate(-px,-py);
  }
  function part(z){
    c.save();if(z.link)joint(z.link);joint(z.name);
    c.drawImage(z.tile,z.x,z.y,z.tile.width/f,z.tile.height/f);
    jointInk(c,id,z,side,north,slow,pace,stretch,jab+hit);c.restore();
  }
  parts.filter(p=>p.back).forEach(part);
  c.drawImage(body,0,0,w,w);
  parts.filter(p=>!p.back&&!p.link).forEach(part);
  parts.filter(p=>p.link).forEach(part);
  const blink=sleep?1:happy?.98:max(settle,hit*.96,pulse((slow/TAU)%1,.665,.699,.71,.752));
  if(blink>.015)for(const [ex,ey,rx,ry,col,link] of eyes){
    c.save();if(link)joint(link);
    c.translate(ex,ey);c.scale(rx,ry);c.beginPath();c.ellipse(0,0,1.04,1.05,0,0,TAU);c.clip();
    let g=c.createLinearGradient(0,-1,0,1);g.addColorStop(0,crow?'#352630':crab?'#246880':pig?'#ca805e':'#b28448');g.addColorStop(.36,col);g.addColorStop(.89,col);g.addColorStop(1,crow?'#4b3539':crab?'#12626e':pig?'#ffcfaa':'#fff1c2');
    c.fillStyle=g;c.fillRect(-1.1,-1.1,2.2,blink*1.28);c.fillRect(-1.1,1.1-blink*.99,2.2,1);
    c.beginPath();c.moveTo(-1,-.99+blink);c.quadraticCurveTo(0,-1+blink*(happy?.16:1.59),1,-.99+blink);
    c.strokeStyle='#3f231b';c.lineWidth=.23;c.stroke();c.restore();
  }
  c.restore();return true;
}
export {drawStage};
export function drawField(c,r,x,y,side,clock,amp,phase,run,up,flip,fade,cheer,motion={}){
  if(!r.R?.original)return null;
  const reduced=!motion.preview&&globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const moving=amp>.012,d=r.v.key==='W'?flip?3:1:r.v.key==='N'?2:0;
  const joy=motion.joy>0&&motion.joy<=1?motion.joy:0;
  const act=joy?'happy':moving?(run?'run':'walk'):cheer>.01?'happy':'idle';
  const cycle=joy|| (moving?phase:clock/(cheer>.01?1.85:3.5));
  const params={...motion,transparent:true,gain:amp,time:reduced?.075:clock/3.5};
  // Swimming and hovering continue with the same wave when movement
  // stops. Their clock is independent of the number of steps travelled.
  const floating=['洄游','浮游','飛行'].includes(r.p.gait);
  const cycleTime=floating&&!joy?clock/Math.max(.7,(r.p.pace||950)/1000*1.41):cycle;
  c.save();c.globalAlpha*=fade;
  if(!specialActor(r)){
    const seat=anatomy(c,{p:r.p,rig:r.R,v:r.v,d},act,(reduced?.075:cycleTime)%1,x,starter(r.p.id)?y:y-side*cheer,side,{...params,flip,reduced,anchor:r.anchor});
    c.restore();return seat;
  }
  drawStage(c,{p:r.p,rig:r.R,v:r.v,d},act,reduced?.075:cycle%1,x,y-side*cheer,side,params);
  c.restore();return [x,y-side*.5];
}
export function renderCombat(c,art,u,{skill=false}={}){
  c.save();c.scale(c.canvas.width/512,c.canvas.height/448);
  const perform=specialActor(art)?drawStage:anatomy;
  if(!drawCel51(c,'pet',art.p.id,skill?'skill':'attack',art.d,u,256,363,art.p.gait==='飛行'?301:333))perform(c,art,skill?'skill':'attack',u,256,363,art.p.gait==='飛行'?301:333,{transparent:true});
  c.restore();
}
