import {registerEyes,expression} from '../world-studio/creature-ink.mjs';
// Joint coordinates are registered on the three existing 320-unit angle
// paintings. Plates stay immutable. Each separated joint is cached once.
const {sin,cos,PI,min,max}=Math, tau=2*PI;
const clamp=u=>min(1,max(0,u));
const ease=u=>clamp(u)**2*(3-2*clamp(u));
const mix=(a,b,t)=>a+(b-a)*t;
const pulse=(u,a,b,c,d)=>ease((u-a)/(b-a))*(1-ease((u-c)/(d-c)));
const cache=new WeakMap();
export const starter=id=>['001','004','007'].includes(id);
function plates(im,id,key){
 if(cache.has(im))return cache.get(im);
 const side=key==='W',back=key==='N',dog=id==='004',bird=id==='001',cat=id==='007';
 const unit=im.width/320;
 function plate(w,h){
  const c=document.createElement('canvas');c.width=Math.ceil(w*unit);c.height=Math.ceil(h*unit);
  const g=c.getContext('2d');g.scale(unit,unit);return g
 }
 const body=plate(320,320),limbs=[],extras=[];
 body.drawImage(im,0,0,320,320);
 if(cat){
  // Separate the painted water from the actual toes. The ripples remain
  // in world space when the cat jumps. Preserve the blue tip of the tail.
  const begin=Math.floor(215*unit),w=im.width,h=im.height-begin;
  const pixels=body.getImageData(0,begin,w,h),a=pixels.data;
  for(let i=0;i<a.length;i+=4)if(a[i+2]-a[i]>10&&a[i+1]>a[i]+4)a[i+3]=0;
  body.save();body.resetTransform();body.putImageData(pixels,0,begin);body.restore()
 }
 function cut(type,x,y,base,poly,overlap,layer=0){
  const xs=poly.filter((_,i)=>!(i%2)),ys=poly.filter((_,i)=>i%2);
  const l=min(...xs),t=min(...ys),w=max(...xs)-l,h=max(...ys)-t,g=plate(w,h);
  function path(c){c.beginPath();c.moveTo(poly[0],poly[1]);for(let i=2;i<poly.length;i+=2)c.lineTo(poly[i],poly[i+1]);c.closePath()}
  g.save();g.translate(-l,-t);path(g);g.clip();g.drawImage(body.canvas,0,0,320,320);g.restore();
  body.save();body.globalCompositeOperation='destination-out';path(body);
  const fade=body.createRadialGradient(x,y,0,x,y,overlap);
  fade.addColorStop(0,'#0000');fade.addColorStop(.65,'#0000');fade.addColorStop(1,'#000');
  body.fillStyle=fade;body.fill();body.restore();
  const part={type,x,y,base,layer,l,t,w:g.canvas.width/unit,h:g.canvas.height/unit,art:g.canvas};
  (type==='leg'?limbs:extras).push(part);
  return part
 }
 function pair(type,x,y,poly,overlap,layer=0,axis=160){
  cut(type,x,y,0,poly,overlap,layer);
  cut(type,2*axis-x,y,0,poly.map((n,i)=>i%2?n:2*axis-n),overlap,layer)
 }
 if(dog){
  if(side){
   cut('tail',198,213,0,[194,196,211,153,278,151,280,254,204,252,201,230],22);
   cut('arm',144,173,0,[120,164,143,152,171,173,163,219,149,236,130,238,120,230,121,207,128,191],37,1);
   cut('leg',117,241,286,[95,232,131,239,143,246,134,293,79,293,78,267,99,259],25);
   cut('leg',173,245,295,[150,236,197,230,204,304,139,304,145,278,156,263],28);
   cut('ear',126,53,0,[99,57,115,16,145,21,151,54,131,51],18);
   cut('ear',151,70,0,[123,57,149,24,166,23,177,83,155,91,146,71],28,1)
  }else{
   const offset=back?1:0;
   for(const s of [-1,1]){
    const x=(back?166:159)+s*(32+offset);
    cut('leg',x,249,296,[x-23,239,x+23,239,x+31,305,x-31,305],25)
   }
   if(!back){
    pair('arm',109,181,[89,193,104,165,119,177,116,207,107,227,114,244,101,248,92,238],29,1,159)
   }else{
    // The tail obscures the rump. Reuse a small patch of intact flank
    // underneath the moving curl so the joint cannot expose the background.
    cut('curl',164,218,0,[123,209,135,189,161,177,190,184,205,206,201,246,185,264,161,267,134,258],33,1)
   }
   pair('ear',121,62,[91,83,88,17,114,14,146,50,119,61,100,90].map((n,i)=>i%2?n:n+(back?7:0)),33,0,back?166:159)
  }
 }else if(bird){
  if(side){
   cut('leg',122,248,283,[115,243,141,249,142,284,64,288,70,264,108,259],17);
   cut('leg',168,252,295,[155,249,191,250,184,307,119,306,127,277,151,267],18);
   cut('wing',173,165,0,[134,160,153,136,186,129,213,126,299,234,297,291,246,277,180,228,149,206],54,1)
  }else{
   const y=back?261:253;
   for(const x of [129,191])cut('leg',x,y,294,[x-15,y-3,x+15,y-3,x+30,303,x-31,303],16);
   pair('wing',back?93:96,160,back?[53,182,83,134,110,137,103,187,84,239,61,244]:[49,176,80,136,103,135,108,168,94,200,76,248,53,239],37,1)
  }
 }else{
  if(side){
   cut('tail',209,171,0,[201,151,201,81,297,68,295,194,229,189,218,180],28);
   // Far foreleg is hidden by the near paw on the profile painting.
   // A second shaded copy lives behind the chest, with its own contact.
   const fore=cut('leg',111,211,283,[87,200,139,204,117,253,114,286,64,287,67,258,90,252],30);
   limbs.push({...fore,far:true,offset:8,base:279});
   cut('leg',179,222,267,[154,212,184,218,197,234,187,270,134,270,144,240],27);
   cut('leg',212,217,282,[171,203,238,197,251,289,194,289,195,256,171,235],35);
   cut('ear',93,64,0,[69,65,82,20,114,57],15);
   cut('ear',130,91,0,[100,74,147,42,157,94,137,108],27,1)
  }else{
   if(!back)cut('tail',201,164,0,[188,151,212,128,206,73,291,74,297,195,222,192,206,180],28);
   else cut('tail',161,171,0,[40,84,111,70,126,138,143,153,177,160,175,178,129,184,68,174],33,1);
   if(back){
    for(const x of [153,208])cut('leg',x,221,281,[x-26,214,x+24,214,x+21,286,x-25,286],29)
   }else{
    cut('leg',115,212,277,[85,201,133,203,133,281,81,281],26);
    cut('leg',159,217,287,[136,202,185,206,171,289,132,289],30);
    cut('leg',191,223,267,[186,204,216,205,214,273,176,273],23)
   }
   pair('ear',back?133:91,74,[54,76,59,14,86,20,123,61,88,79,72,99].map((n,i)=>i%2?n:n+(back?42:0)),45,1,back?179:136)
  }
 }
 // Complete the fur hidden by the forelimbs at rest. The patch stays
 // underneath the original coat and moves with the ribcage.
 function fillFur(x,y,rx,ry,colors){
  body.save();body.globalCompositeOperation='destination-over';
  body.translate(x,y);body.scale(rx,ry);
  const g=body.createLinearGradient(-1,0,1,0);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
  body.fillStyle=g;body.beginPath();body.ellipse(0,0,1,1,0,0,tau);body.fill();body.restore()
 }
 if(dog){
  const fur=['#bf6618','#f09a2c','#ffc56c','#df8121','#b2621a'];
  if(side){fillFur(145,207,37,34,['#f9e5cb','#ffe6cd','#eda040','#b75e19']);fillFur(163,206,27,35,fur)}
  else if(back)fillFur(164,218,48,50,fur);
  else for(const x of [108,210])fillFur(x,211,18,37,fur)
 }
 if(bird&&!side)for(const x of [96,224])fillFur(x,189,25,45,['#4f3932','#543e3a','#3a2f34']);
 const info={W:im.width,H:im.height,side,rear:back,eyes:[]};
 registerEyes(info,{id},body.getImageData(0,0,im.width,im.height).data,false,false);
 const eyes=info.eyes.map(e=>({...e,x:e.x/unit,y:e.y/unit,size:e.size/unit,ry:e.ry/unit}));
 const data={body:body.canvas,eyes,limbs,extras,dog,bird,cat,side,back,floor:cat?back?281:side?283:287:295};
 cache.set(im,data);return data
}
// Time in cycles. The planted foot moves backward at a fixed velocity;
// the cubic return has matching speed at toe-off and the next contact.
export function footfall(t,pace){
 const a=t-Math.floor(t),hold=.63-.235*pace;
 const u=clamp((a-hold)/(1-hold)),f=sin(PI*u);
 return {
  reach:a<hold?1-2*a/hold:-1+2*ease(u)-2*(1-hold)/hold*u*(1-u)*(1-2*u),
  lift:f*f,roll:sin(tau*u)*f,weight:a<hold?sin(PI*a/hold)**2:0
 }
}
export function rejoice(u){
 const jump=(a,b)=>{const t=clamp((u-a)/(b-a));return 4*t*(1-t)};
 const main=jump(.218,.513),second=jump(.642,.839);
 const load=pulse(u,.03,.152,.166,.218)+.92*pulse(u,.479,.551,.567,.642)+.53*pulse(u,.814,.866,.876,.99);
 return {height:main+.48*second,load,arms:pulse(u,.13,.31,.438,.62)+.67*pulse(u,.584,.70,.757,.928)}
}
export function perform(c,a,mode,u,x,y,scale,opt={}){
 if(!starter(a.p.id)||!a.rig?.original||a.retained||a.v.singleView||!['walk','run','follow','happy','idle'].includes(mode)||opt.sleep>.01||opt.rider)return null;
 const {body,eyes,limbs,extras,dog,bird,cat,side,back,floor}=plates(a.rig.original,a.p.id,a.v.key);
 const flip=opt.flip??a.v.flip,calm=opt.reduced?.18:1;
 const joy=mode==='happy',walk=mode==='walk'||mode==='run'||mode==='follow';
 const gain=walk?(opt.gain??1)*calm:0,pace=clamp(opt.pace??(mode==='run'?1:0));
 const t=mode==='follow'?2*u+.043*sin(tau*u):u,cycle=tau*t,life=tau*(opt.time??u);
 const {height,load,arms}=rejoice(joy?u:0);
 const push=load*calm,air=height*calm,wave=arms*calm;
 const flight=air*(bird?41:cat?53:49);
 const step=sin(cycle-.33)**2;
 const bob=gain*(step*(6+pace*6)-2)+1.65*calm*sin(life)-push*(cat?12:16)+air*3;
 const sway=(side?1:4.2)*gain*sin(cycle-.63)+calm*.75*sin(life)+wave*(side?-1:3);
 const lean=(side?-1:1)*(gain*(side?.028+.042*pace+.019*sin(cycle*2-.64):.023*sin(cycle-.43))+.035*push-.038*air);
 const flex=1-.062*push+.02*air+gain*.009*sin(2*cycle-.53);
 const pivot=cat?198:225;
 const dx=(px,py)=>sway+(px-160)*(1+.041*push)*cos(lean)-(py-pivot)*flex*sin(lean)+160-px;
 const dy=(px,py)=>-bob+(px-160)*(1+.041*push)*sin(lean)+(py-pivot)*flex*cos(lean)+pivot-py;
 if(!opt.transparent){
  c.save();c.fillStyle='rgba(43,42,25,.22)';c.beginPath();c.ellipse(x,y,scale*(side?.212:.18)*(1-.36*air),scale*.026,0,0,tau);c.fill();c.restore()
 }
 c.save();c.translate(x,y);c.scale((flip?-1:1)*scale/320,scale/320);c.translate(-160,-floor);
 if(cat){
  c.save();c.strokeStyle='rgba(78,168,222,.52)';c.lineWidth=2.4;
  for(const [px,z] of (side?[[96,0],[208,1]]:[[back?150:108,0],[back?200:165,1]])){
   const rip=(2*(walk?t:life/tau)+z*.5)%1;c.globalAlpha=clamp((.45+.42*gain)*(1-air)*sin(PI*rip));
   c.beginPath();c.ellipse(px,floor-1,28+22*rip,6+6*rip,0,0,tau);c.stroke()
  }c.restore()
 }
 c.translate(0,-flight);
 // Rotate the trunk about the pelvis. Every thigh root is evaluated with
 // this transform, while the toe endpoint stays in ground coordinates.
 const feet=limbs.map((part,i)=>({part,i})).sort((a,b)=>a.part.base-b.part.base);
 for(const {part:z,i} of feet){
  const sign=i%2?1:-1;
  let offset=i*.5;
  if(cat&&side)offset=mix([0,.5,.74,.24][i],[0,.5,.5,0][i],ease(2*pace))+
   [0,-.32,.06,-.29][i]*ease((pace-.63)/.37);
  if(cat&&!side&&i===2)offset=.74;
  const {reach,lift,roll,weight}=footfall(t+offset,pace);
  const length=z.base-z.y,spread=bird?13:cat?20:17,rx=z.offset||0;
  const hx=dx(z.x,z.y)+rx,hy=dy(z.x,z.y);
  const tx=rx*(1-gain*.7)+sway*(1-gain*.91)+gain*reach*(side?-spread*(1+.26*pace):sign*2.7)+air*sign*(cat?9:6);
  const ty=-gain*(lift*(bird?12:16)*(1+.35*pace)+(side?0:reach*(back?4:-4)))-air*(cat?13:10);
  const joint=z.y+length*.43,ankle=z.y+length*.79;
  const hinge=(cat&&i>=2?1:-1)*(side?1:sign*.54);
  const bend=hinge*(gain*(lift*8+weight*2.6)+push*7+air*6);
  const jx=mix(hx,tx,.43)+bend,jy=mix(hy,ty,.43)-lift*gain*2;
  const ax=mix(hx,tx,.86)-bend*.24+gain*roll*2.6,ay=mix(hy,ty,.86);
  function bone(y0,y1,x0,yoff,x1,end){
   const y2=min(y1,z.t+z.h),yStart=max(y0,z.t);if(y2<=yStart)return;
   const length=y1-y0,kx=(x1-x0)/length,ky=1+(end-yoff)/length;
   c.save();c.transform(1,0,kx,ky,x0-kx*y0,yoff-(ky-1)*y0);
   const bleed=min(.95,z.h+z.t-y2),h=y2-yStart+bleed,f=z.art.height/z.h;
   c.drawImage(z.art,0,(yStart-z.t)*f,z.art.width,h*f,z.l,yStart,z.w,h);c.restore()
  }
  bone(z.t,z.y,hx,hy,hx,hy);
  bone(z.y,joint,hx,hy,jx,jy);
  bone(joint,ankle,jx,jy,ax,ay);
  bone(ankle,z.base,ax,ay,tx,ty);
  bone(z.base,z.t+z.h,tx,ty,tx,ty)
 }
 c.translate(160+sway,pivot-bob);c.rotate(lean);c.scale(1+.041*push,flex);c.translate(-160,-pivot);
 function extra(z){
  const s=z.x<160?-1:1;
  let turn=0;
  if(z.type==='tail'||z.type==='curl'){
   const factor=z.type==='curl'?.54:cat?.62:1;
   turn=factor*(calm*.072*sin(life-.69)+gain*(.19+.08*pace)*sin(cycle-1.03)+wave*.32*sin(5*tau*u-.65)+.16*push-.18*air)
  }else if(z.type==='ear'){
   turn=s*(calm*.031*sin(life+s*.28)+gain*.082*sin(cycle*2-.92)+.16*push-.13*air+.056*wave*cos(5*tau*u))+
    (side?.065*gain*sin(cycle-.76):0)
  }else if(z.type==='arm'){
   turn=(side?-.54: s*.105)*gain*cos(cycle-.23)+(side?1:-s)*1.95*wave-(side?.16:s*.12)*push
  }else if(z.type==='wing'){
   turn=(side?-1:-s)*(.035*calm*sin(life-.2)+.096*gain*sin(cycle-.39)+wave*(.69+.16*sin(5*tau*u)))
  }
  c.save();c.translate(z.x,z.y);c.rotate(turn);
  if(z.type==='arm'&&!side&&wave>.01)c.scale(1+.25*wave,1+.12*wave);
  c.drawImage(z.art,z.l-z.x,z.t-z.y,z.w,z.h);
  if(z.type==='arm'&&!side&&wave>.01){
   c.save();c.globalAlpha*=wave;
   c.translate(4*s,58);c.fillStyle='#fff0cb';c.strokeStyle='#b96627';c.lineWidth=1.8;
   c.beginPath();c.ellipse(0,0,12,12,0,0,tau);c.fill();c.stroke();
   c.fillStyle='#ee9b79';for(const [dx,dy,r] of [[0,-2,5],[-6,4,2.4],[0,7,2.4],[6,4,2.4]]){
    c.beginPath();c.arc(dx,dy,r,0,tau);c.fill()
   }c.restore()
  }
  c.restore()
 }
 for(const z of extras)if(!z.layer)extra(z);
 c.drawImage(body,0,0,320,320);
 const blink=joy?pulse(u,.122,.207,.773,.904):pulse((opt.time??u)%1,.626,.666,.683,.721);
 if(blink>.025)for(const eye of eyes)expression(c,eye,eye.x,eye.y,blink,joy,life);
 for(const z of extras)if(z.layer)extra(z);
 c.restore();
 const anchor=opt.anchor??[.5,.5],ax=anchor[0]*320,ay=anchor[1]*320;
 return [x+(flip?-1:1)*(ax+dx(ax,ay)-160)*scale/320,y+(ay+dy(ax,ay)-flight-floor)*scale/320]
}
