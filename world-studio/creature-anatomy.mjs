import {perform} from '../v52/pet-performance.mjs';
import {flyingChest,ravenFlight,registerInk,plant,tuft,edgeInk,fringeInk,registerEyes,expression,dolphinFin} from './creature-ink.mjs';
// V49. Keep the original painted texture at its native resolution. Moving
// parts meet at shared cross-sections: hip/knee/hock/toe, shoulder/wrist/tip,
// or a swimming spine. Markers are refined against the opaque silhouette.
const {sin,cos,min,max,PI,abs,round}=Math,T=2*PI;
const clamp=(x,l=0,h=1)=>min(h,max(l,x));
const mix=(a,b,k)=>a+(b-a)*k;
const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const bell=(u,a,b,c,d)=>ease((u-a)/(b-a))*(1-ease((u-c)/(d-c)));
const cache=new WeakMap();
function measure(im,v,p,mirrored=false,posed=false){
  let known=cache.get(im);
  if(known)return known;
  let cv=im;
  if(!im.getContext){cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;cv.getContext('2d').drawImage(im,0,0)}
  const W=im.width,H=im.height,a=cv.getContext('2d').getImageData(0,0,W,H).data;
  const at=(x,y)=>a[(y*W+x)*4+3]>124;
  const floor=new Int16Array(W),top=new Int16Array(W).fill(H);
  let L=W,R=0,U=H,B=0;
  for(let x=0;x<W;x++){
    for(let y=H-1;y>=0;y--)if(at(x,y)){floor[x]=y+1;break}
    if(!floor[x])continue;
    for(let y=0;y<H;y++)if(at(x,y)){top[x]=y;break}
    U=min(U,top[x]);B=max(B,floor[x]);L=min(L,x);R=max(R,x+1)
  }
  if(R<=L||B<=U){L=0;U=0;B=H;R=W}
  const span=R-L,depth=B-U,cx=(R+L)/2,side=v.key==='W'||v.key==='E';
  const parts=v.parts||[],type=k=>parts.filter(z=>z.kind===k),raw=type('leg');
  const fish=p.gait==='洄游',cloud=p.gait==='浮游',mass=clamp((p.weight-1)*.24,0,.92);
  const wing=type('wing').length>0,fly=p.gait==='飛行',rear=v.key==='N';
  const ear=type('ear').length>0,tail=type('tail').length>0;
  const flip=x=>mirrored?1-x:x;
  // Find the low-alpha gap nearest a proposed division between two paws.
  // If two paws are occluded, keep them on one support instead of tearing
  // through the fur. The visible silhouette takes priority over the boxes.
  // Spread membranes can extend below the ankle. Use the entire connected
  // vane on those species instead of slicing off a bottom strip at the foot.
  const fullWing=!raw.length&&wing&&([88,89,110,111,112,153,193,228].includes(+p.id)||(+p.id===152&&side));
  const root=fullWing?B:round(['101','102','103','167','168','219'].includes(p.id)?U+.634*depth:raw.length?clamp(Math.min(...raw.map(z=>z.rect[1]))*H,U+.61*depth,U+.845*depth):B-.2*depth);
  const paws=raw.map(z=>flip(z.pivot[0])*W).sort((l,r)=>l-r);
  const cuts=[0],hints=[];
  for(let i=1;i<paws.length;i++){
    const m=(paws[i-1]+paws[i])/2;
    let best=m,score=Infinity;
    for(let x=round(mix(paws[i-1],m,.33));x<round(mix(m,paws[i],.67));x++){
      const penalty=max(floor[x],floor[x-1],floor[x+1])-root+abs(x-m)*.23;
      if(penalty<score){score=penalty;best=x}
    }
    if(best>cuts.at(-1)+W*.027&&score<(B-root)*.83){
      cuts.push(round(best));hints.push(clamp(1-score/(B-root),.1,1))
    }
  }
  cuts.push(W);
  const legs=[];
  if(raw.length)for(let j=1;j<cuts.length;j++){
    let sole=root;
    for(let x=cuts[j-1];x<cuts[j];x++)sole=max(sole,floor[x]);
    legs.push({left:cuts[j-1],right:cuts[j],sole:max(root+2,sole),freedom:min(hints[j-2]??1,hints[j-1]??1)})
  }
  let eyes=[];
  for(const [ex,ey] of v.eyes||[]){
    const px=round(W*flip(ex)),py=round(H*ey),radius=round(.052*depth);
    // Locate the dark pupil nearest the registration, ignoring alpha edges.
    let best=Infinity,x=px,y=py;
    for(let j=max(2,py-radius);j<=min(H-3,py+radius);j+=2)for(let i=max(2,px-radius);i<=min(W-3,px+radius);i+=2){
      if(!at(i,j)||!at(i+2,j)||!at(i-2,j))continue;
      const m=4*(j*W+i),cost=a[m]*.31+a[m+1]*.5+a[m+2]*.19+(.12*(i-px)**2+.14*(j-py)**2);
      if(cost<best){best=cost;x=i;y=j}
    }
    if(best>161)continue;
    let size=max(3,round(depth*.027)),bg=0,color=[];
    for(const ox of [-1,0,1])for(const oy of [-1,1]){
      const tx=round(x+size*ox),ty=round(y+size*oy*1.57);
      if(!at(tx,ty))continue;
      const b=(ty*W+tx)*4,l=a[b]+a[b+1]+a[b+2];
      if(l>bg){color=[a[b],a[b+1],a[b+2]];bg=l}
    }
    if(color.length)eyes.push({x,y,size,col:'rgb('+color.join(',')+')'})
  }
  const gaze={W,H,depth,rear,side,eyes};
  registerEyes(gaze,p,a,mirrored,posed);eyes=gaze.eyes;
  const eyeY=eyes.length?eyes[0].y:U+.39*depth;
  const earBase=round(clamp(eyeY-depth*.058,U+.1*depth,U+.32*depth));
  const middle=side?(eyes[0]?.x||L+.3*span):cx;
  let split=middle,score=Infinity;
  for(let x=round(middle-span*.15);x<middle+.15*span;x++){
    const h=max(0,earBase-top[x])+abs(middle-x)*.12;
    if(h<score){score=h;split=x}
  }
  // A hanging wing, heavy shell or curled tail may touch the feet. Keep
  // the root of any continuous material fixed at that join.
  let edgeL=cx,edgeR=cx;
  for(let x=L;x<R;x++)if(at(x,root)&&at(x,root+1)){edgeL=min(x,edgeL);edgeR=max(x,edgeR)}
  const r={W,H,edgeL,edgeR,depth,span,cx,L,R,U,B,side,wing,fish,cloud,fly,rear,ear,tail,legs,root,eyes,mass,earBase,split:clamp(round(split),1,W-1),flick:clamp(1-score/max(1,earBase-U),.23,1)};
  r.ink=registerInk(r,p,a,floor,top);
  cache.set(im,r);return r
}
// An affine sweep along a bone, sharing endpoints with the next bone. A
// fractional texel of overlap prevents hairlines under subpixel scaling.
function band(c,im,l,r,t,b,x0,y0,x1,y1){
  if(r<=l||b<=t)return;
  const dy=(y1-y0)/(b-t),dx=(x1-x0)/(b-t),q=min(.85,im.height-b);
  c.save();c.transform(1,0,dx,dy,x0,y0-dy*t);c.translate(-dx*t,0);
  c.drawImage(im,l,t,r-l,b-t+q,l,t,r-l,b-t+q);c.restore()
}
function arc(c,im,l,r,t,b,x0,y0,x1,y1){
  if(r<=l||b<=t)return;
  const dx=(x1-x0)/(r-l),dy=(y1-y0)/(r-l),q=min(.8,im.width-r);
  c.save();c.transform(dx,dy,0,1,x0-dx*l,y0-dy*l);
  c.drawImage(im,l,t,r-l+q,b-t,l,t,r-l+q,b-t);c.restore()
}
export function anatomy(c,a,mode,u,x,y,scale,opt={}){
  const result=perform(c,a,mode,u,x,y,scale,opt);
  if(result)return result;
  const {p,d,v,rig,frames}=a;
  const raven=mode==='fly'&&(p.id==='001'||p.id==='002')&&!a.retained&&!v.singleView;
  const steps=mode==='follow'?2:1,source=frames?.[[0,1,2,1][Math.floor(((u*steps+.125)%1)*4)]]||rig?.original;
  if(!source)return null;
  let material=raven?flyingChest(source,v,p.id):source;
  const reverse=frames?false:opt.flip??v.flip;
  const M=measure(material,v,p,!!frames&&d===3,!!frames||!!v.singleView||!!a.retained);
  const {W,H,depth:D,span,cx,L,R,U,B,side,wing,fish,cloud,fly,ear,tail,legs,root,eyes,mass,earBase,split,flick}=M;
  const run=mode==='run',sleep=mode==='sleep',happy=mode==='happy',swim=mode==='swim',soar=mode==='fly',mounted=mode==='mount';
  const walk=['walk','run','follow','mount'].includes(mode),air=(soar||fly)&&!sleep,wet=(swim||fish)&&!sleep;
  const move=walk?(opt.gain??1):0,hop=p.gait==='跳躍'&&move,bug=p.anatomy.arthropod;
  const cast=mode==='skill',fight=cast||mode==='attack',release=cast?p.skill.release:.29;
  const coil=fight?bell(u,.02,.66*release,.81*release,release+.025):0;
  const launch=fight?bell(u,release-.054,release+.045,release+.11,.78):0;
  const strike=fight?bell(u,release,release+.093,release+.24,.9):0;
  const hit=mode==='hurt'?bell(u,0,.117,.206,.89):0;
  const phase=T*u*steps,life=T*(opt.time??u),toe=phase-.24;
  const rush=clamp(opt.pace??(run?1:0)),rest=sleep?1:clamp(opt.sleep||0);
  const curious=(mode==='idle'?(opt.rest??1):0)*(1-rest);
  const glance=curious*(sin(life+.37)+.27*sin(2*life-.67));
  const sniff=curious*bell((opt.time??u)%1,.14,.27,.42,.57);
  const crouch=hop?move*(.5+.5*cos(phase+.48))**4:0;
  const quadruped=legs.length>=3&&!bug;
  // The approach slows briefly as the leader stops and recovers during
  // the second step. Smooth at both ends of the exported follow loop.
  const gait=u*steps+(mode==='follow'?.037*sin(T*u-.18):0);
  const active=air||wet?0:move;
  const flightPhase=opt.time!=null&&air?life*(5.2-mass):phase;
  const wingBeat=flightPhase+.39*sin(flightPhase-.3);
  const breath=sin(life-.39)+.156*sin(2*life-.35),settle=cos(life-.62);
  const dab=sin(life+.17*(+p.id%9)),swing=sin(toe),hopY=.5-.5*cos(phase);
  const support=bug?.676:clamp(.629+.057*mass-.253*rush,.375,.716);
  const transfer=.5-.5*cos(2*T*(gait-.043));
  const pressure=active*(.022+.016*rush)*(1-mass*.37)*transfer;
  const load=active*(.007+.006*mass+.004*rush)*(.5+.5*cos(2*T*(gait-.079)))**3;
  const gain=opt.reduced?.22:1;
  const hover=air?.074+.033*sin(wingBeat-.64):wet?.025+.019*cos(phase):cloud&&!sleep?.054+.026*sin(life):0;
  const spring=hop?sin(PI*clamp((u*steps%1-.11)/.76))**2:0;
  const bounding=hop?move*(.084+.04*rush)*spring:happy?.073*sin(phase)**2:0;
  const airborne=(hover+bounding+.02*hit+.019*launch)*D*gain;
  const sy=y-(airborne+(!legs.length&&!hop?pressure*D:0))*scale/H;
  const drift=(settle*(sleep?.004:.008)+active*(side?.005:.014)*swing+.009*glance)*D*gain;
  const facing=side?(d===3&&!reverse?1:-1):0;
  const shoulder=(.007*dab+active*.013*sin(phase-.46)+.012*glance+facing*(launch*.04-coil*.03-hit*.043))*D*gain;
  const rise=D*gain*((legs.length&&!hop?pressure:0)+.009*breath-.027*coil-.018*hit+.009*strike-.05*rest-.026*crouch-load-.014*sniff);
  const belly=root-rise,neck=round(U+(root-U)*.55),chest=neck-rise-(sleep?.017:.009)*D*breath*gain;
  const skull=U-rise-D*gain*((sleep?.023:.012)*breath+.016*launch+.008*active*cos(2*toe-.51)-.071*rest-.033*sniff-.013*crouch);
  const nod=shoulder+D*gain*(.008*settle+.017*active*cos(toe-.32)+.011*glance+facing*(.024*launch-.019*coil));
  const bank=(side?facing*(.055*launch-.048*hit-.028*coil):.008*dab)+(air?.024*sin(wingBeat-.7):wet?.028*cos(phase):0);
  // Compose on the source plate. Every painted eyelid and ear tuft now
  // passes through the same bands and wing arcs as the pixels it belongs
  // to, including at moving seams. The cached original remains untouched.
  const blink=sleep?1:happy?.98:max(rest,hit*.95,bell((opt.time??u)%1,.63,.667,.692,.742));
  const lids=blink>.04&&eyes.length,tufts=ear&&M.ink.ears.length;
  if(lids||tufts){
    if(!M.facePlate){
      const plate=document.createElement('canvas');plate.width=W;plate.height=H;M.facePlate=plate
    }
    const ink=M.facePlate.getContext('2d');
    ink.clearRect(0,0,W,H);ink.drawImage(material,0,0);
    if(tufts)for(const e of M.ink.ears){
      const q=life+e.sign*.31;
      const f=gain*(.096*sin(q-.29)+.122*move*sin(phase*2-.52)+.12*launch+.084*hit+.033*breath);
      tuft(ink,e,e.x,e.y,f,q,M.ink.tufts)
    }
    if(lids){
      ink.save();ink.globalCompositeOperation='source-atop';
      for(const z of eyes)expression(ink,z,z.x,z.y,blink,happy,life);
      ink.restore()
    }
    material=M.facePlate
  }
  if(!opt.transparent){
    c.save();c.fillStyle='rgba(33,43,27,.23)';c.beginPath();
    c.ellipse(x,y,scale*clamp(span/W*.35,.12,.32)*(1-.52*hover),scale*.034,0,0,T);c.fill();c.restore()
  }
  c.save();c.translate(x,sy);c.scale((reverse?-1:1)*scale/W,scale/H);c.rotate(bank*gain);c.translate(-W/2,-B);
  if(raven)ravenFlight(c,M,p.id,wingBeat,false);
  opt.rider?.(false,drift+shoulder,-rise);
  // Lower limbs have a long planted phase, followed by knee flexion and toe
  // clearance. Diagonal pairs trot, arthropods travel in metachronal waves.
  if(legs.length){
    const n=legs.length;
    // A rear paw can swing across its nearer partner. Order by depth, not
    // the side of the screen, regardless of the requested mirror direction.
    const order=legs.map((leg,i)=>i).sort((a,b)=>legs[a].sole-legs[b].sole);
    for(const j of order){
      const {left:l,right:r,sole,freedom}=legs[j],len=sole-root;
      // Four-beat lateral walk, diagonal trot at medium pace, then fore
      // and hind pairs separate at the gallop. Interpolate the unwrapped
      // cycle phase so changing pace never flips a planted leg.
      let oppose=j*.5;
      if(bug||n>4)oppose=j*(side?.387:.414);
      else if(n===4){
        const leg=side?j:[2,0,1,3][j];
        const trot=[0,.5,.5,1][leg],walkOffset=[0,.5,.724,1.224][leg];
        const gallop=[0,.214,.54,.819][leg];
        oppose=mix(mix(walkOffset,trot,ease(rush*1.9)),gallop,ease((rush-.55)*2.22)*(1-mass*.71))
      }else if(n===3)oppose=[0,.5,.726-rush*.19][j];
      if(hop)oppose=side&&j>=n/2?.065:0;
      const step=(gait+oppose+.04)%1,stance=step<support;
      const f=clamp((step-support)/(1-support));
      const flexPhase=clamp(f+.039*sin(PI*f));
      const bend=hop?spring:sin(PI*flexPhase)**2;
      // Hermite return curve with the same toe velocity as the planted
      // segment. The paw lifts before the forward reach and rolls on landing.
      const swingReturn=-1+2*ease(f)-min(2.28,2*(1-support)/support)*f*(1-f)*(1-2*f);
      const extension=hop?sin(phase-.43):stance?1-2*step/support:swingReturn;
      const amp=gain*(.29+.71*freedom)*(1+.128*rush)*(1-mass*.23);
      const activity=active;
      const reach=amp*min(len,D*.32)*(side?.285+.077*rush:.091)*activity*extension;
      const toes=drift*(1-activity*.87)+reach*(side?facing:(j%2?1:-1))+len*amp*((j%2?1:-1)*(.107*launch-.08*coil+.05*hit)+.018*dab);
      const height=amp*len*(activity*(bend*(.271+.077*rush)+(side?0:.046*extension))+(air?.264+.075*sin(phase+j):0)+.045*strike+.035*hit);
      const soleY=sole-height+D*rest*.004;
      const recoil=stance?sin(PI*step/support)**2:0;
      const kneeLoad=activity*(.036+.034*mass)*recoil;
      const flex=amp*len*((side?facing:1)*(j<n/2?1:-1))*((quadruped?.204:.17)*activity*bend+kneeLoad+.061*crouch+.078*coil+.097*launch+.041*hit+.024*breath+rest*.19);
      const K=round(root+.41*len),A=round(root+.79*len),ky=mix(belly,soleY,.41)-.043*len*bend*activity;
      const ay=soleY-(sole-A)*(1-.23*bend*activity+.118*activity*sin(PI*f*2));
      const kx=mix(drift,toes,.43)+flex,ax=mix(drift,toes,.885)-.387*flex;
      const heelRoll=activity*(stance?.069*sin(PI*step/support):-.084*sin(PI*f));
      band(c,material,l,r,root,K,drift,belly,kx,ky);
      band(c,material,l,r,K,A,kx,ky,ax,ay);
      const tx=toes+(toes-ax)*min(1,(H-sole)/max(1,sole-A));
      band(c,material,l,r,A,H,ax,ay,tx,soleY+H-sole);
      const tip=mix(ax,tx,(sole-A)/max(1,H-A)),heel=air?.72:clamp((1-bend*activity)*(.73+.12*breath)+.22*coil);
      plant(c,legs[j].pad,tip,soleY,side?facing:(j<n/2?-1:1),side,activity*bend,
        activity*extension,clamp(heel+heelRoll),air?.91:.77*rest+.48*hit,life+j*1.19)
    }
  }else if(root<B){
    const sway=D*gain*(wet?.092*sin(phase-1.2):cloud?.041*sin(life-1.21):.014*settle);
    const mid=round(.53*root+.47*B);
    if(M.ink.tentacle){
      // The bell pulses first. A travelling wave bends the feelers at a lag
      // relative to the bell and curls their tips on recovery.
      let dy=belly,dx=drift,last=root;
      const wave=life+sin(life-.12)*.17,k=sleep?.23:.94;
      for(let j=1;j<=7;j++){
        const f=j/7,b=round(mix(root,B,f)),r=sin(wave-f*2.93);
        const x1=drift+sway*f*.43+D*k*.062*r*f;
        const y1=mix(belly,B,f)+f*f*k*D*.035*cos(2*wave-f*1.5);
        band(c,material,0,W,last,b,dx,dy,x1,y1);
        last=b;dx=x1;dy=y1
      }
      band(c,material,0,W,B,H,dx,dy,dx,dy+H-B)
    }else{
      band(c,material,0,W,root,mid,drift,belly,drift+.28*sway,mid-.53*rise);
      band(c,material,0,W,mid,H,drift+.28*sway,mid-.53*rise,drift+sway,H)
    }
    fringeInk(c,M,drift,sway,life,gain*(sleep?.18:wet||air?.95:move?.67:.39))
  }
  const waves=M.ink.tentacle||(+p.id>=113&&+p.id<=115);
  const wings=!raven&&!waves&&(wing||wet||tail||cloud||soar);
  if(wings){
    // Shoulder, elbow, wrist and tips trail the downstroke in sequence.
    // Side views keep the beak/face still and articulate the far wing or tail.
    const margin=span*(side?.14:.196);
    const reach=wing?.24:wet?.13:.05;
    const coreL=round(min(cx-margin,max(L+span*reach,M.edgeL))),coreR=round(max(cx+margin,min(R-span*reach,M.edgeR)));
    const faceX=eyes[0]?.x??(facing>0?R:L);
    const st=(belly-skull)/max(1,root-U);
    c.save();c.translate(drift,skull-U*st);c.scale(1,st);

    for(let sign of [-1,1]){
      const socket=sign<0?coreL:coreR,edge=sign<0?0:W;
      const len=abs((sign<0?L:R)-socket);
      const head=side&&(faceX<cx?sign<0:sign>0);
      const feather=wing&&!head;
      const contact=clamp((sign<0?socket-M.edgeL:M.edgeR-socket)/max(len,1));
      const freedom=max(feather&&air?.47:0,1-.93*contact);
      const beat=wingBeat-.16*sign;
      let size=feather?(soar?(root===B?.79:1.07):air?.68:move?.198:.103):head?.023:wet?.36:tail?.247:.107;
      if(sleep)size*=.28;
      // Avoid dragging a wing through the baseline when its root lies low.
      const stroke=root===B?gain*min(size*len*freedom,D*.245):size*gain*len*freedom;
      const reach=freedom*(feather?.22*launch+.10*hit-.08*coil:head?0:.065*launch);
      const q=feather?beat:(wet?phase:life)+sign*.6+(tail?.39*active*sin(phase-.31):0);
      const motion=(lag)=>stroke*sin(q-lag)-len*reach;
      const fold=freedom*(feather?(.11-.24*cos(beat-.16))*(air?1:.25):.027*sin(q));
      const wrist=round(mix(socket,edge,.39)),end=round(mix(socket,edge,.73));
      const tip=M.ink.edges[sign===1?1:0];
      let endX=socket,endY=0,last=socket,pen=null;
      for(const [f,x1,delay] of [[.39,wrist,.18],[.73,end,.43],[1,edge,.79]]){
        const x2=mix(socket,x1,1-fold*f);
        const y2=f*motion(delay)*abs(edge-socket)/max(1,len)+.17*nod*f*freedom;
        if(sign<0)arc(c,material,x1,f===.39?socket:f===.73?wrist:end,0,root,x2,y2,endX,endY);
        else arc(c,material,f===.39?socket:f===.73?wrist:end,x1,0,root,endX,endY,x2,y2);
        if(!head&&tip&&sign*(tip.x-last)>=0&&sign*(x1-tip.x)>=0){
          const k=(tip.x-last)/(x1-last);
          pen=[mix(endX,x2,k),tip.y+mix(endY,y2,k)]
        }
        last=x1;endX=x2;endY=y2;
      }
      if(pen&&!(p.id==='056'&&side))edgeInk(c,M,sign,...pen,q,fold,feather,wet,tail,gain*(sleep?.18:wet||air?.98:move?.57:.31))
    }
    arc(c,material,coreL,coreR,0,root,coreL,0,coreR,0);
    if(p.id==="056"&&side&&!v.singleView&&!a.retained)dolphinFin(c,W,life,gain*(sleep?.17:swim?.95:.53));
    c.restore();
  }else{
    // Compression and breathing run down the neck into the chest. Ears
    // pivot at the base, delayed by the weight of the outer tips.
    const baseY=mix(skull,chest,(earBase-U)/(neck-U));
    const bottom=ear?earBase:0,by=ear?baseY:skull-U;
    if(ear)for(let s of [-1,1]){
      const l=s<0?0:split,r=s>0?W:split;
      const flutter=(.056*sin(life+s*.23)+.047*glance*s+.072*sniff+.074*move*sin(2*phase-.73)+.122*bell(u,.16,.21,.24,.35)+.14*hit+.084*launch+.075*Number(sleep))*gain;
      const tip=nod+s*flutter*(earBase-U)*flick,mid=round(earBase*.64);
      band(c,material,l,r,0,mid,tip,skull-U,nod+(tip-nod)*.26,mix(skull-U,baseY,.64));
      band(c,material,l,r,mid,earBase,nod+(tip-nod)*.26,mix(skull-U,baseY,.64),nod,baseY)
    }
    band(c,material,0,W,bottom,neck,nod,by,drift+shoulder,chest);
    band(c,material,0,W,neck,root,drift+shoulder,chest,drift,belly)
  }
  if(raven)ravenFlight(c,M,p.id,wingBeat,true);
  opt.rider?.(true,drift+shoulder,-rise);
  c.restore();
  return [x+(reverse?-1:1)*scale*((opt.anchor?.[0]??.5)-.5+(drift+shoulder)/W),sy+scale*((opt.anchor?.[1]??.5)-(B+rise)/H)]
}
