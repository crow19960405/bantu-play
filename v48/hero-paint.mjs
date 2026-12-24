// Bantu • character paint pass. All anchors live in the traveler's 240-unit
// coordinate system. No canvas readback, random noise or previous-frame state.
const {PI,sin,cos,abs,max,min,sqrt,hypot,atan2}=Math;
const clamp=(v,a=0,b=1)=>max(a,min(b,v));
const ease=v=>(v=clamp(v),v*v*(3-2*v));
const mix=(a,b,x)=>a+(b-a)*x;
const notch=(u,a,b)=>ease((u-a)/(b-a));
const ink='#4a3026',rim='#ffe3ab85',shade='#41241155';
const skin=['#bc8560','#ebba8f','#ffdaae'];
const chestnut=['#492d22','#795137','#a0714d'];
const leather=['#3f261d','#70422a','#976041'];
const bark=['#533624','#865838','#ac7750'];
const pine=['#34341f','#525336','#7b7951'];
const wine=['#5a211d','#933b2b','#b85539'];
const rose=['#4b1a19','#77261f','#9e3931'];
const denim=['#263648','#415d77','#698498'];
const umber=['#423126','#68432d','#8a5f43'];
const moss=['#414931','#73784c','#a0a271'];
const charcoal=['#342c25','#4c4033','#6e604c'];
const ivory=['#c7a079','#eaceaa','#fff1d5'];
const oat=['#bd936d','#d7b38e','#f7dcb2'];
function inkLine(c,color,w,x,y,u,v,X,Y){
 c.beginPath();c.moveTo(x,y);
 if(X===undefined)c.lineTo(u,v);else c.quadraticCurveTo(u,v,X,Y);
 c.lineWidth=w;c.strokeStyle=color;c.stroke()
}
function bead(c,x,y,w,h,color,angle=0){
 c.beginPath();c.ellipse(x,y,w,h,angle,0,PI*2);c.fillStyle=color;c.fill()
}
function wash(c,p,x,y,X,Y,far=false){
 const g=c.createLinearGradient(x,y,X,Y);
 g.addColorStop(0,p[1]);g.addColorStop(.21,far?p[1]:p[2]);
 g.addColorStop(.57,p[1]);g.addColorStop(.94,p[0]);g.addColorStop(1,p[0]);return g
}
function finish(c,fill,outline=ink,width=1.45){
 c.closePath();c.fillStyle=fill;c.fill();
 if(outline){c.lineWidth=width;c.strokeStyle=outline;c.stroke()}
}
// A brush stroke with a pressure peak close to the origin.
function dart(c,x,y,X,Y,bend,width,paint=shade){
 const mx=(x+X)*.5,my=(y+Y)*.5,dx=X-x,dy=Y-y,n=max(.01,hypot(dx,dy));
 const nx=dy/n,ny=-dx/n;
 c.beginPath();c.moveTo(x,y);
 c.quadraticCurveTo(mx+nx*(bend+width),my+ny*(bend+width),X,Y);
 c.quadraticCurveTo(mx+nx*(bend-width),my+ny*(bend-width),x,y);finish(c,paint,null)
}
function metal(c,x,y,r){
 bead(c,x,y,r,r,'#563822');bead(c,x,y-.15,r*.78,r*.76,'#bc8848');
 bead(c,x-r*.15,y-r*.27,r*.44,r*.31,'#ffe4a0')
}
function orient(c,x,y,X,Y){
 c.translate(x,y);c.rotate(-atan2(X-x,Y-y));return max(.1,hypot(X-x,Y-y))
}
function foot(c,j,s,a,b,roll,far,ax,ay,qx,qy){
 const {side,back}=j,sign=side||s;
 // A tall boot has a soft, bending ankle. The shaft follows the shin,
 // while the sole rocks on the heel and ball of the foot independently.
 const gear=j.studio,shoe=gear?.s.shoes;
 const toe=side?20:back?10:13,top=gear?({low:-3,cloth:-1,riding:-20,boots:-10})[shoe]:j.girl?-15:-9;
 // Lace-up shoes, ankle boots and riding boots use separate painted plates.
 // Split high boots across the ankle to leave the heel free to roll.
 if(gear?.shoeArt){
  const im=gear.shoeArt,riding=shoe==='riding';
  const sw=im.width*(side?1:.5),sx=side||s<0?0:sw;
  const split=riding?.56:.04,sh=im.height*split;
  if(riding){
   c.save();const length=orient(c,ax,ay,qx,qy);
   c.rotate(Math.PI);
   const shaft=min(length*.83,28);
   c.drawImage(im,sx,0,sw,sh+1,-10,-shaft,20,shaft+1);
   c.restore()
  }
  c.save();c.translate(a,b);c.rotate(roll*sign);
  const h=riding?21:shoe==='cloth'?21:23,w=side?32:23;
  c.drawImage(im,sx,sh,sw,im.height-sh,-w*.5+side*4,-h,w,h);
  c.restore();return;
 }
 const hide=gear?.boots||leather;
 c.save();c.translate(ax,ay);c.scale(sign,1);
 c.rotate(atan2((qx-ax)*sign,ay-qy));
 const boot=wash(c,hide,-9,top,11,2,far);
 c.beginPath();c.moveTo(-9,top);c.quadraticCurveTo(-2,top+2,9,top-1);
 c.lineTo(8.4,3);c.quadraticCurveTo(0,11,-8.2,3);c.lineTo(-9,top);
 finish(c,boot,'#39251a',1.54);
 inkLine(c,'#3f2418',4.6,-8.9,top+1,1,top+4,8.7,top);
 inkLine(c,'#bb8a56',1.47,-8.8,top,1,top+3,8.9,top-1);
 if(j.girl||shoe==='riding')metal(c,sign*2.8,top+5,1.8);
 if(back)inkLine(c,'#451f12ad',1.5,0,top+3,0,1);
 c.restore();
 c.save();c.translate(a,b);c.scale(sign,1);c.rotate(roll);
 c.beginPath();c.moveTo(-8.7,-16);c.quadraticCurveTo(-2,-20,8.1,-16);
 c.quadraticCurveTo(8.7,-13.1,10,-13);
 c.quadraticCurveTo(toe+1,-10,toe,-4);
 c.bezierCurveTo(toe-3,-1,6,-1,-8,-2);
 c.quadraticCurveTo(-10,-6,-8,-12);c.lineTo(-8.7,-16);
 finish(c,wash(c,hide,-9,-19,14,-6,far),'#39251a',1.3);
 c.beginPath();c.moveTo(-9,-5);c.quadraticCurveTo(4,-3,toe,-5);c.lineTo(toe,-2);
 c.quadraticCurveTo(7,1,1,-1);c.lineTo(-2,-2);c.lineTo(-3,0);c.lineTo(-9,0);
 finish(c,'#43291e','#352018',.85);
 inkLine(c,'#cf975f',1.25,-8,-4,2,-2.2,toe-.5,-4);
 if(back){
  dart(c,-2,-11,8,-8,-3,1.4,rim);
 }else{
  const cx=side?5:1;
  inkLine(c,shade,2.15,cx-1,-16,cx+1,-11);
  if(shoe!=='cloth')for(let i=0;i<2;i++)inkLine(c,'#dbaf76bf',1.15,cx-4,-15+i*2.8,cx+2,-14+i*2.8,cx+3,-16+i*2.8);
  dart(c,1,-9,toe-2,-8,-3.4,1.65,'#ffd9a56c')
 }
 c.restore()
}
// Draw the calf and upper leg as anatomical volumes. Each silhouette narrows
// towards the knee and ankle. Compression makes the outside of the knee round.
function legPiece(c,x,y,X,Y,wide,end,tones,far,skinOnly,upper,s,j){
 c.save();const len=orient(c,x,y,X,Y),bow=upper?1.1:2.16,fold=clamp((42-len)/18);
 c.beginPath();c.moveTo(-wide,-1);
 c.bezierCurveTo(-wide*.92,len*.32,-end-bow,len*.46,-end,len-1);
 c.quadraticCurveTo(-end*.72,len+end*.77,0,len+end*.85);
 c.quadraticCurveTo(end*1.1,len+end*.68,end,len-1);
 c.bezierCurveTo(end+bow,len*.67,wide+bow*.6,len*.25,wide,-1);
 c.quadraticCurveTo(0,-7,-wide,-1);
 finish(c,wash(c,tones,-wide,4,wide,len*.28,far),'#4c3224ed',1.3);
 // Segment the trouser drawing along the upper leg and the shin.
 if(!skinOnly&&j?.studio?.pantsArt){
  const im=j.studio.pantsArt,style=j.studio.s.bottom,side=j.side;
  const sw=im.width*(side?1:.5),sx=side||s<0?0:sw;
  const start=style==='overalls'?.31:.06,seam=style==='cropped'?1:style==='overalls'?.68:.56;
  const sy=im.height*(upper?start:seam),sh=im.height*(upper?seam-start:1-seam);
  c.save();c.clip();c.globalAlpha*=far?.65:.95;
  c.drawImage(im,sx,sy,sw,sh,-wide-1,-3,wide*2+2,len+7);
  c.restore();
 }
 if(skinOnly){
  dart(c,-wide*.57,3,-end*.42,len*.77,-2,1.84,'#ffe2b080');
  if(upper)bead(c,-1,len*.88,end*.55,2.6,'#bd6a4536')
 }else{
  const sign=s>0?1:-1,edge=sign*wide*.73;
  inkLine(c,'#46291569',1.12,edge,1,sign*(wide+1)*.83,len*.51,sign*end*.77,len);
  dart(c,-wide*.37,3,-end*.46,len-5,-3,2.28,'#ffedc344');
  dart(c,-wide*.91,len-5-4*fold,end*.37,len-7,4,1.9+fold);
  dart(c,-wide*.8,len-4-3*fold,end*.31,len-6.3,4.7,1.09,rim);
  dart(c,end*.85,len-2,-end*.37,len-4+fold,2.15,1.9);
 }
 c.restore()
}
// Rig units at 170 cm. On the two foreshortened views a full 1:1
// screen-space stride would extend the near leg through the ground.
// Preserve ground speed through the load-bearing middle of stance and
// compress only the two ends, with a continuous tangent at the join.
export function stanceDepth(x,scale=1,run=false){
 const z=x/scale,t=Math.abs(z),core=8;
 const span=(z<0?23.5:18.4)+(run?2.1:0)-core;
 return t<=core?z:Math.sign(z)*(core+span*Math.tanh((t-core)/span))
}
export function leg(c,j,s,k){
 const {side,hipY,hipX,amp,girl,name,mounted,back,pose:p}=j,far=side&&s<0;
 const sit=p?.sit||0,dir=side||s;
 const strength=k.strength??amp,clearance=k.clearance??amp;
 const restWidth=j.studio&&!mounted?(k.stand??(1-strength))*(p?.depth?0:p?.anchor?1:1-(p?.emotion||0)):0;
 const x=hipX+(side?s*2:s*11.4),y=hipY-2;
 const skinOnly=girl||name==='vest';
 const trouser=j.studio?.pants||(name==='traveler'?bark:name==='strawhat'?denim:name==='vest'?charcoal:pine);
 const activeFoot=p?.anchor?s===(side||1):s>0;
 const settle=k.plant?0:j.stop*.32;
 const toeRoll=side?k.toe*clearance+settle*.29:0;
 // Push off the ball of the foot. Its contact point stays at the ground
 // until the knee starts the swing. Preserve the mount's saddle registration.
 const depth=(back?-1:1)*clamp(k.x/44,-1.15,1.15);
 const ahead=(back?-1:1)*k.x;
 const projected=side?0:stanceDepth(ahead,(j.studio?.height||170)/170,j.run);
 const ground=240+strength*projected;
 // A retreating heel folds toward the seat while the shin foreshortens.
 const rise=side?k.lift:k.lift*(.5+.12*clamp(projected/16,-1,1));
 let sole=mounted?228:ground-clearance*rise-settle*10;
 const reach=abs(k.x),cap=j.run?55:49;
 const stride=reach<cap?k.x:Math.sign(k.x)*(cap+10*Math.tanh((reach-cap)/10));
 let heel=mounted?hipX+(side?side*16:s*27):side?side*stride*strength+s*3:s*(13+amp*(depth*.73-1.28*k.weight));
 if(p){
  heel+=s*p.spread+(activeFoot?p.foot:0);
  sole-=p.hop+(activeFoot?p.lift:0);
  if(side)heel+=side*7*sit;
  if(!side&&activeFoot&&p.anchor)sole+=(back?-1:1)*6.1*p.plant;
  if(p.depth){heel+=side?side*(-17+s*p.fin*8):s*p.fin*4;sole-=8+s*p.fin*5}
 }
 // Stagger the idle feet and let the free knee soften. Preserve both
 // ground contacts during the transition into the first step.
 if(restWidth){
  heel+=restWidth*(side?s*8.4:s*2.4+1.05);
  sole+=side?0:s*2*restWidth;
 }
 const roll=toeRoll-(p?.hop||0)*.004;
 const pivot=roll>0?20:-9;
 heel+=dir*pivot*(1-cos(roll));
 sole-=max(0,pivot*sin(roll)-(roll>0?2*cos(roll):0));
 const ax=heel+dir*15*sin(roll),ay=sole-15*cos(roll);
 const dx=ax-x,dy=ay-y,len=max(.1,hypot(dx,dy));
 const constrained=side&&girl&&name==='cloak'?.19:0;
 const bend=sqrt(max(0,44*44-len*len*.25))*(mounted?.95:.18+(.71-constrained)*amp+.75*sit);
 const flex=side||s*(.14+sit*.35+.13*amp*k.weight);
 // At rest the folded thigh comes to the chest. Keep the projected
 // knee above the foot, even when the shin is foreshortened.
 const qx=mix(x+dx*.52+flex*bend*dy/len,side?side*(s>0?29:21):x+s*6.5,sit);
 const raised=side?0:clearance*k.lift*(back?.065:.204);
 const qy=mix(y+dy*.52-flex*bend*dx/len-raised,side?195+s*3:202+s*2,sit);
 if(side&&girl&&amp){
  // Carry the projecting knee into the jacket's local space. The pleats
  // must cover the thigh even on the high, bent pose of a running stride.
  const dx=qx-hipX,dy=qy-hipY;
  const kx=side*(dx*cos(j.lean)+dy*sin(j.lean));
  const ky=hipY-j.shoulderY+dy*cos(j.lean)-dx*sin(j.lean);
  j.kneeX=max(j.kneeX,kx-.34*max(0,ky-67))
 }
 const low=skinOnly?(j.studio?.skin||skin):trouser;
 if(!mounted&&!p?.depth){
  const weight=clamp(1-(k.lift*amp+settle*10+(p?.hop||0)+(activeFoot?p?.lift||0:0))/13)*(.46+.54*(1-amp+amp*k.weight));
  if(weight>.03){
   c.save();c.globalAlpha*=weight;
   bead(c,heel+side*(4+14*sin(roll)),ground-.8+(restWidth&&!side?s*2*restWidth:0),side?16-9*abs(sin(roll)):11,2.36,'#311c1578');c.restore()
  }
 }
 const thigh=()=>{
  const short=name==='vest'&&!girl;
  legPiece(c,x,y,qx,qy,short?13.7:girl?10.2:12.6,short?10.8:9.1,
   short||!girl?trouser:skin,far,girl,true,s,j);
  if(short){
   c.save();const l=orient(c,x,y,qx,qy);
   inkLine(c,'#32241b',4,-11,l-1,0,l+2,11,l-1);
   inkLine(c,'#966d4f',1.3,-10,l-3,0,l,11,l-3);c.restore()
  }
 };
 const calf=()=>legPiece(c,qx,qy,ax,ay,9.5,7.52,low,far,skinOnly,false,s,j);
 // Hide the seam inside the bent knee, including when it crosses the chest.
 if(!back||name==='vest'&&!girl){calf();thigh()}else{thigh();calf()}
 if(name!=='vest'||girl){
  const r=skinOnly?7.92:8.42;
  const joint=wash(c,low,qx-r,qy-1,qx+r,qy+2,far);
  bead(c,qx,qy+2,r,7.3,joint);
  if(skinOnly)dart(c,qx-4,qy+2,qx+4,qy+2,-1.43,1.12,'#a6603e54')
 }
 if(!skinOnly){
  dart(c,qx-8,qy,qx+6,qy+2.6,4,1.58,'#57311858');
  dart(c,qx-6,qy+1,qx+5,qy+3.25,3.8,1.21,'#ffcb9245')
 }
 if(j.studio?.s.bottom==='long'&&!back){
  const y=qy+1;
  bead(c,qx,y,7.9,8.4,wash(c,j.studio.pants,qx-7,y,qx+8,y,far));
  inkLine(c,'#edcb8666',1.06,qx-5,y+4,qx,y+8,qx+5,y+4)
 }
 foot(c,j,s,heel,sole,roll,far,ax,ay,qx,qy)
}

function lapel(c,j,x,y,w,open,tones){
 const flare=(j.side?.62:1)*w,twist=j.torsion*1.5;
 c.save();c.translate(x,y);c.scale(j.side||1,1);
 c.beginPath();c.moveTo(-9,-3);c.quadraticCurveTo(-1,2,9,-3);
 c.lineTo(twist+4,13);c.lineTo(twist-2,13);finish(c,skin,'#875238',1.1);
 for(const s of [-1,1]){
  if(j.side&&s<0)continue;
  c.save();c.scale(s,1);
  c.beginPath();c.moveTo(9,-5);c.lineTo(flare+1,1);c.lineTo(9,open+2);
  c.lineTo(.2+twist*s,open*.74);c.quadraticCurveTo(8,2,9,-5);
  finish(c,wash(c,tones,4,0,14,9),'#7a5139',1.1);
  inkLine(c,'#fff1d5ac',1.25,1.5,open*.72,8.5,open+1);c.restore()
 }
 c.restore()
}
function satchel(c,j,front){
 const s=j.side?-j.side:j.back?-1:1,body=j.girl?oat:leather;
 const x=s*(j.side?18:22)+j.tail*.31,y=(j.girl?58:61)+abs(j.lattice)*.71;
 if(!front){
  const a=j.side?j.side*6:-s*15;
  inkLine(c,ink,5.9,a,0,j.torsion*3,31,x,y-2);
  inkLine(c,'#805132',4.55,a,0,j.torsion*3,31,x,y-2);
  inkLine(c,'#f7cf856d',1.11,a-1.4,1,j.torsion*3-2,31,x-1,y-2);
  return
 }
 c.save();c.translate(x,y);c.rotate(s*(.16+j.flutter*.76)+j.tail*.012);
 c.beginPath();c.moveTo(-13,-8);c.quadraticCurveTo(-2,-12,13,-8);
 c.lineTo(12.8,9);c.quadraticCurveTo(11,15,-10,12);c.quadraticCurveTo(-14,7,-13,-8);
 finish(c,wash(c,body,-13,0,14,10),ink,1.9);
 if(j.girl)for(let row=1;row<4;row++){
  const y=row*3.1-.6;
  inkLine(c,'#734821b3',1.3,-11,y,1,y+2,11,y-.42);
  for(let i=-2;i<=2;i++)inkLine(c,'#ffe2aa9c',1.4,i*4+row%2,y+.16,i*4+row%2+1,y+2.7)
 }
 c.beginPath();c.moveTo(-13,-8);c.quadraticCurveTo(5,-13,14,-7);c.lineTo(13,-1);
 c.quadraticCurveTo(2,5,-13,0);finish(c,wash(c,body,-9,-8,4,2));
 inkLine(c,rim,1.19,-10,-2,0,2,11,-2);metal(c,0,2.1,2.8);c.restore()
}
function flare(c,j,cy,w,len,dye,drape=false){
 const seated=j.pose?.sit||0,side=j.side,turn=j.torsion;
 const start=drape?19:21,end=w+seated*3+abs(j.lattice)*.71;
 const endY=mix(len,drape?(j.girl?55:48):j.side?18:21,seated);
 const stride=j.amp*abs(turn)*(j.run?16:8);
 const catchKnee=side?j.amp*(j.run?12:6)*(1-.5*abs(turn)):0;
 const bottom=j.tail*(drape?1.7:.76)-side*(seated*1.8+j.amp*(j.run?5:2)-catchKnee*.6);
 const spread=seated*(side?4:6)+(side?stride*.68:stride*.12),bend=side?side*j.lattice*.42:j.lattice*.27;
 const reach=side&&j.girl&&!drape?j.amp*max(0,j.kneeX-16):0;
 const edge=i=>bottom+i*(end+spread)+side*reach*.47*max(0,i*side);
 const depth=i=>endY+(1-i*i)*5+i*bend+sin(i*8.4+j.flutter)*1.4-
  catchKnee*max(0,side*i+.22)-(!side&&!drape?max(0,i*turn)*(j.back?4:9):0);
 c.save();c.translate(0,cy);
 c.beginPath();c.moveTo(-start,0);c.lineTo(start,0);
 const forward=side>0?reach:0,reverse=side<0?reach:0;
 c.bezierCurveTo(start+5+forward*1.69,13,edge(1)-5+forward*.32,endY*.66,edge(1),depth(1));
 for(let n=1;n<=5;n++){const i=1-.4*n;c.quadraticCurveTo(edge(i+.22),depth(i+.22)+.7,edge(i),depth(i))}
 c.bezierCurveTo(edge(-1)+5-reverse*.32,endY*.66,-start-5-reverse*1.69,13,-start,0);
 finish(c,wash(c,dye,-end,-5,end,endY*.4),'#523224',1.68);
 c.clip();
 for(let i=-3;i<=3;i++){
  const p=i/4,drift=.018*turn*(1-p*p),a=p*start,b=edge(p+drift),y=depth(p);
  const k=bottom*(1-abs(p))*.88-p*abs(j.tail)*.11+side*reach*1.19*max(0,p*side+.17);
  c.beginPath();c.moveTo(a-2,1);
  c.bezierCurveTo(a-1+k*.75,12,b-2+k*.55,y*.51,b-3.76,y+1);
  c.lineTo(b+.52,y+1);c.quadraticCurveTo(a+1.45*k,y*.3,a,1);
  finish(c,'#4e2c1c43',null);
  dart(c,a+.55,5,b+2,y-.75,k*.26,1.57,'#ffe4b948');
  inkLine(c,'#39231730',.96,a,7,(a+b)*.5+k*.43,y*.48,b,y)
 }
 for(const [dy,color] of [[-3,'#4325185c'],[-4.2,'#ffedbc69']]){
  c.beginPath();c.moveTo(edge(-1),depth(-1)+dy);
  for(let i=-.8;i<1.09;i+=.2)c.lineTo(edge(i),depth(i)+dy);
  c.strokeStyle=color;c.lineWidth=1.12;c.stroke()
 }
 c.restore()
}
function cloak(c,j,kind){
 const {girl,back,side}=j;
 const dye=girl?wine:pine,dark=girl?rose:charcoal;
 const w=girl?46:32,seated=j.pose?.sit||0;
 const end=girl?111-seated*50:64-seated*14;
 const sway=j.tail*1.68-side*j.amp*(j.run?12:4);
 if(kind==='under'){
  if(!side&&back)return;
  // Lining is visible at the windward edge and under the moving hems.
  c.beginPath();c.moveTo(-15,2);c.lineTo(15,2);
  c.quadraticCurveTo(32+sway*.41,end*.61,w+sway,end-5);
  c.quadraticCurveTo(sway,end+5,-w+sway,end-6);
  c.quadraticCurveTo(-32+sway*.41,end*.49,-15,2);
  finish(c,wash(c,dark,-w,0,w,end));return
 }
 if(back||side){
  if(back)flare(c,j,4,w,end-4,dye,true);
  else{
   c.save();c.scale(side,1);
   const far=-w+side*sway,near=side*sway*.43-(girl?5:0),h=end;
   c.beginPath();c.moveTo(8,-1);
   c.bezierCurveTo(12,16,near+7,h*.65,near,h-3);
   c.quadraticCurveTo(far*.62+near*.4,h+5,far,h-4);
   c.bezierCurveTo(-29+side*sway*.49,h*.52,-27,9,-13,3);c.lineTo(-1,-3);
   finish(c,wash(c,dye,far,10,near,h*.42));
   dart(c,-11,9,far+9,h-9,6,4.4);
   dart(c,-6,4,near-6,h-3,4.72,3.6,'#451e1559');
   dart(c,-5,4,near-8,h-7,6,2.42,'#ffdf9351');
   inkLine(c,rim,1.3,near-2,h-4,(near+far)*.5,h+1,far+2,h-6);c.restore()
  }
 }else if(girl){
  for(const s of [-1,1]){
   c.save();c.scale(s,1);
   const tip=w+s*sway,inner=20+s*sway*.58+s*j.lattice*.6,h=end+s*j.lattice;
   c.beginPath();c.moveTo(2,5);
   c.quadraticCurveTo(28,-2,27,24);
   c.bezierCurveTo(29,h*.51,tip-4,h*.71,tip,h-6);
   c.quadraticCurveTo((tip+inner)*.49,h+1,inner,h);
   c.bezierCurveTo(inner*.76,h*.67,6,29,2,5);
   finish(c,wash(c,wine,4,8,tip,h*.53));
   dart(c,12,13,inner+4,h-7,-3,3.12,'#52191261');
   dart(c,14,13,inner+7,h-9,-5.1,3.12,'#efb07467');
   dart(c,21,12,tip-4,h-8,4.32,4.7,'#531b176b');
   inkLine(c,'#d6935fc4',1.14,6.1,10,14+s*sway*.31,h*.52,inner+2,h-2);
   c.restore()
  }
 }
}
function capeCollar(c,j){
 const {side,back,girl}=j,dye=girl?wine:pine;
 const w=girl?26:32;
 c.save();c.scale(side||1,1);
 const bottom=back?31:girl?18:22;
 c.beginPath();c.moveTo(-18,-5);c.quadraticCurveTo(0,3,18,-5);
 c.quadraticCurveTo(w,3,side?16:w,bottom-2);
 c.quadraticCurveTo(0,bottom+(back?26:7),-w,bottom-2);c.quadraticCurveTo(-w+1,3,-18,-5);
 finish(c,wash(c,dye,-30,2,24,17));
 if(!side&&!back)for(const s of [-1,1]){
  inkLine(c,'#421c13a2',1.65,0,10,13*s,13,w*s,bottom-2);
  inkLine(c,'#ffe1a454',1.22,1,8,13*s,10,(w-1)*s,bottom-4);
  inkLine(c,'#3b1b13',1.35,0,10,s*2.5,bottom+2)
 }
 if(!back){
  const x=side?15:0;
  if(girl)for(const s of [-1,1]){
   c.beginPath();c.ellipse(x+s*5,10,5.28,3.34,-s*.51,0,PI*2);c.lineWidth=1.7;c.strokeStyle='#e2ac62';c.stroke();
   inkLine(c,'#f0bc74',1.27,x,12,x+s*4,20)
  }
  metal(c,x,11,3.36)
 }else{
  c.beginPath();c.moveTo(-18,-1);c.lineTo(18,-1);c.quadraticCurveTo(19,14,1,24);c.quadraticCurveTo(-18,18,-18,-1);
  finish(c,wash(c,dye,-5,0,9,17));
  inkLine(c,shade,1.4,-1,1,4,12,1,23)
 }
 c.restore()
}
function belt(c,j,y,w){
 c.save();c.translate(0,y);c.rotate(j.torsion*.036);
 c.beginPath();c.moveTo(-w,-3);c.quadraticCurveTo(0,-1,w,-3);
 c.lineTo(w,3);c.quadraticCurveTo(2,5,-w,3);finish(c,wash(c,chestnut,-15,2,w,4));
 inkLine(c,'#d79b6166',1,-w+2,-1,2,1,w-1,-1);
 if(!j.back){
  const x=j.side?j.side*(w-3):j.torsion*2.5;
  c.strokeStyle='#ce9854';c.lineWidth=1.4;c.strokeRect(x-3.5,-2.2,7,5.3);
  inkLine(c,'#dcb767',1.2,x-4,0,x,0)
 }
 c.restore()
}
export function drape(c,j){
 if(j.name==='cloak')cloak(c,j,'under')
}
export function torso(c,j){
 const {girl,side,back,name,pose:p}=j;
 const trip=name==='traveler',knit=name==='vest',hood=name==='cloak',straw=name==='strawhat';
 const vest=knit||trip||hood&&!girl;
 const dye=knit?girl?moss:bark:trip?umber:hood&&!girl?pine:straw&&!girl?denim:j.sleeveTone;
 const cy=girl?47:55,w=(side?18:21)+(j.breath||0)*.62;
 const right=j.torsion*3.1,top=w+2,left=-w;
 const hem=cy+(girl?4:13)-(p?.sit||0)*3;
 const seam=side?side*(w-4):right;
 // Fill the seat beneath the jacket so the trouser legs meet at the waist.
 if(!girl){
  c.beginPath();c.moveTo(-20,cy);c.lineTo(20,cy);c.lineTo(21,73);
  c.quadraticCurveTo(0,85,-21,72);finish(c,wash(c,trip?bark:straw?denim:charcoal,-19,59,19,69),null)
 }
 if(girl)flare(c,j,cy-3,straw?36:knit?40:hood?43:39,hood?73:knit?44:54,
    straw?denim:knit?umber:hood?ivory:bark);
 c.beginPath();c.moveTo(-11,-5);c.lineTo(11,-5);
 c.quadraticCurveTo(top+5,1,top,15);
 c.bezierCurveTo(top-1,26,w-6,35,w,hem);
 c.quadraticCurveTo(0,hem+4,left,hem);
 c.bezierCurveTo(left+5,32,left-2,25,-top,17);
 c.quadraticCurveTo(-top-5,2,-11,-5);
 finish(c,wash(c,dye,-w,9,w,32));
 // Tailoring under the lapels, or the bib front of the overalls.
 if(!back&&!side&&(trip||knit||straw&&!girl)){
  c.beginPath();c.moveTo(-12,-4);c.lineTo(13,-4);
  if(trip){
   c.quadraticCurveTo(5+right,18,7+right,cy);c.lineTo(-7+right,cy);c.quadraticCurveTo(right-5,20,-12,-4)
  }else{
   c.lineTo(right,knit?16:26);c.lineTo(-12,-4)
  }
  finish(c,wash(c,j.sleeveTone,-7,0,8,9),'#653c25',1.1);
  if(trip)for(const y of [19,31,43])metal(c,seam*.67,y,1.42)
 }
 if(straw&&!girl&&!side){
  for(const s of [-1,1]){
   const x=s*14+right*.3;
   inkLine(c,'#283c4e',7.1,x,-1,s*10,22);
   inkLine(c,'#58758c',4.5,x-1,-1,s*10,22);
   metal(c,s*10,22,2.06)
  }
  inkLine(c,'#304257',1.6,-9,29,0,32,10,29)
 }
 if(vest){
  if(knit){
   for(let i=-3;i<=3;i++){
    const x=i*w*.238;
    inkLine(c,'#2a201443',1.35,x,19,x+right*.58,31,x*.9,hem-5)
   }
   inkLine(c,shade,3.2,-w,hem-4,1,hem-1,w,hem-4)
  }else for(const s of [-1,1]){
   dart(c,s*(w-3),9,s*(w-8),cy-3,2.4*s,2.2);
   inkLine(c,rim,.91,s*(w-2),cy-14,s*(w-9),cy-13)
  }
 }
 if(side)inkLine(c,'#321d1846',1.5,2,6,right,22,1,hem-1);
 dart(c,left+2,cy-2,seam,cy-9,j.tail*.31,2.18);
 dart(c,left+2,cy+1,seam-1,cy-6,j.tail*.28,1.62,rim);
 dart(c,w-1,cy-8,seam*.8,cy+1,-j.tail*.3,2.56);
 if(!back)lapel(c,j,side?side*6:0,-1,side?16:14,9,j.sleeveTone);
 else inkLine(c,'#76533f',2.4,-12,-2,0,7,12,-2);
 if((trip||hood)&&!knit||girl&&straw)belt(c,j,cy-1,w);
 if(hood)cloak(c,j,'over');
 if(straw){satchel(c,j,false);satchel(c,j,true)}
}
export function collar(c,j){
 if(j.name==='cloak')capeCollar(c,j);
 const x=j.side?j.side*3:0;
 bead(c,x,.25,10.2,3.45,'#48251421');
 dart(c,x-11,1,x+10,2,-3,2.4,'#57332650')
}

function palm(c,j,s,k,side){
 const p=j.pose,act=j.act;
 const strength=p?.emotion||0;
 const spread=act==='greet'&&s>0?strength:act==='happy'?strength*.79:act==='hurt'&&s<0?strength*.74:0;
 const grip=act==='attack'||act==='hurt'&&s>0?strength:clamp(j.amp*(j.run?.78:.27)+Number(j.mounted)*.64);
 const turn=act==='greet'&&s>0?.17*spread*sin(j.local*17.6):0;
 c.save();c.scale(side||s,1);c.rotate(turn+.062*(j.torsion*(side?1:s)+j.amp*k.swing));
 const facing=side||j.back;
 const width=5.4+.68*spread+.93*grip;
 // Group the fingers in profile. A resting hand is narrower than an
 // open palm; keep the thumb against the leading edge of the sleeve.
 if(side&&!spread)c.scale(.90,1);
 c.beginPath();c.moveTo(-4.6,-1);c.lineTo(4.6,-1);c.bezierCurveTo(4.2,3,width+1,4,width,8);
 c.quadraticCurveTo(width*.6,12,-width+.47,9);c.quadraticCurveTo(-width-1,6,-4.6,-1);
 finish(c,wash(c,j.studio?.skin||skin,-5,2,6,5,!!facing),'#6c3b24',1.25);
 // Curl the fingers around the palm when punching, or open them in order
 // from index to pinky for a greeting. Their tips travel on separate arcs.
 for(let i=3;i>=0;i--){
  const x=(i-1.5)*2.53,y0=7.55;
  const curl=clamp(grip+.17*(1-spread)+(3-i)*.034*(1-spread));
  const q=clamp(spread*(1-.075*i));
  const l=[6.2,6.98,6.1,4.6][i];
  const jointX=x*(1+q*.31),jointY=y0+l*(.61-.27*curl);
  const tipX=x*(1+q*.78)-curl*1.48,tipY=y0+l*(1+.23*q-1.12*curl);
  inkLine(c,'#754126',3.71,x,y0,jointX,jointY,tipX,tipY);
  inkLine(c,j.studio?.skin[1]||(facing?'#dfaa80':'#f0bf91'),2.49,x,y0,jointX,jointY,tipX,tipY)
 }
 bead(c,0,7.2,width-.68,2.4,j.studio?.skin[1]||(side?'#e0ac85':'#eebf96'));
 const tx=-4.75-spread*4.88+grip*5.48,ty=7.75+grip*1.1;
 inkLine(c,'#804228',5.3,-4.3,3.2,-7,5.7,tx,ty);
 inkLine(c,j.studio?.skin[2]||'#ffd0a6',3.34,-4.3,3.2,-7,5.7,tx,ty);
 dart(c,-2,6.5,2.43,5.3,1.1,.98,'#b3694778');c.restore()
}
function upperSleeve(c,j,ax,ay,ex,ey,dye,far,swing){
 c.save();
 const h=orient(c,ax,ay,ex,ey),r=j.studio?(j.girl?7.55:8.13):(j.girl?8.2:8.95);
 const wide=r+(j.girl?2.7:1.21),tight=r-1.64;
 // Gather at the shoulder and along the elbow. The compressed side of
 // the elbow carries more folds than the extended side.
 c.beginPath();c.moveTo(-r,0);
 c.bezierCurveTo(-r+1,-10,r-1.23,-11,r,.1);
 c.bezierCurveTo(wide+1,h*.32,tight-1,h*.58,tight+.7,h);
 c.quadraticCurveTo(1,h+7,-tight,h+1);
 c.bezierCurveTo(-wide+1,h*.57,-wide-1.46,h*.27,-r,0);
 finish(c,wash(c,dye,-wide,-1,wide,h*.42,far),j.studio?'#714431a1':'#613825',j.studio?.91:1.18);
 dart(c,-r*.23,-5,-wide*.56,h*.5,-3.3,2,'#fff0c769');
 dart(c,-r*.62,-1,-r*.59,h*.44,-3.63,1.28,'#73391e46');
 dart(c,r*.78,2,r*.59,h*.59,3.3,1.45,'#45230e41');
 dart(c,r*.61,h*.57,-r*.62,h*.65,-2.6+swing,1.72,'#63321356');
 dart(c,r*.59,h*.58+1.43,-r*.32,h*.64+2.35,-2+swing,1.3,'#fff3c791');
 if(j.studio){
  const top=j.studio.s.top,im=j.studio.torso;
  if(!j.side&&im&&top!=='coat'){
   c.save();c.clip();c.globalAlpha*=.70;
   c.drawImage(im,0,im.height*.085,im.width*.23,im.height*.54,-r-2,-4,r*2+4,h+8);c.restore()
  }
  if(top==='jacket'||top==='sailor'){
   inkLine(c,j.studio.shirt[0],5.2,-r*.88,h*.63,1,h*.71,r*.86,h*.62);
   inkLine(c,'#f3d08d',1.68,-r*.88,h*.62,1,h*.70,r*.86,h*.61)
  }
 }
 if(j.name==='strawhat'&&j.girl||j.name==='vest'){
  inkLine(c,'#87532d86',2.83,-r*.91,h*.79,.72,h*.91,r*.9,h*.8);
  inkLine(c,'#ffebc5b8',1.45,-r*.89,h*.77,1.2,h*.88,r*.8,h*.78)
 }
 c.restore()
}
function wrist(c,j,ex,ey,x,y,dye,far,swing){
 const rolled=j.name==='vest'||j.name==='strawhat';
 c.save();
 const len=orient(c,ex,ey,x,y),hem=rolled?len*.24:len-5;
 if(rolled){
  c.beginPath();c.moveTo(-7,-1);c.quadraticCurveTo(-7,len*.4,-5,len+2);
  c.lineTo(5,len+2);c.quadraticCurveTo(8,len*.18,7,-1);
  finish(c,wash(c,j.studio?.skin||skin,-7,-1,7,len*.27,far),'#723e24',1.2);
  dart(c,-4,len*.2,-3,len*.9,-1,1.68,'#ffe5be69')
 }
 const r=7.23,w=j.girl?7.25:7.48;
 c.beginPath();c.moveTo(-r,-1);c.quadraticCurveTo(0,-5,r,-1);
 c.quadraticCurveTo(w+2,hem*.55,w-.48,hem+.7);
 c.quadraticCurveTo(.36,hem+2,-w+.5,hem+.2);
 c.quadraticCurveTo(-w-1.42,hem*.35,-r,-1);
 finish(c,wash(c,dye,-w,1,w,hem*.39,far),j.studio?'#73452b9b':'#5f3926',j.studio?.9:1.23);
 dart(c,-6.2,.3,6,1.2+swing,-2.7,1.5,'#77482866');
 if(!rolled){
  dart(c,5.7,hem-8,-5,hem-1,-1.2+swing,1.6);
  dart(c,4.1,hem-5,-3,hem-.12,-2+swing,1.37,rim)
 }
 const band=rolled?hem-1:len-4;
 c.beginPath();c.moveTo(-7.6,band-2);
 c.quadraticCurveTo(3,band+.24,7.73,band-2);
 c.lineTo(7.17,band+3);c.quadraticCurveTo(-1.44,band+5.1,-7.2,band+3);
 finish(c,far?dye[1]:dye[2],j.studio?'#724832ab':'#60371f',j.studio?.8:1.21);
 if(j.name==='cloak'||j.name==='traveler')metal(c,3.9,band+1,1.39);
 c.restore()
}
export function arm(c,j,s,k){
 const {side,girl,amp,run,back,pose:p,mounted}=j;
 const far=!!(side&&s<0),sign=side||s,grip=p?.fist||0;
 const torsoYaw=s*j.torsion;
 const drive=k.drive*amp,toward=(back?-1:1)*drive,pace=j.pace??Number(run);
 const shoulderX=side?(far?side*5.76:-side*4.22)+side*torsoYaw*4.1:
  s*((girl?20.6:22)-(j.studio?1.4:0)-abs(j.torsion)*1.05+amp*1.15);
 const shoulderY=5.47+(side?-amp*k.recover*2.45:torsoYaw*3.18)-(p?.recoil||0)*(s>0?2.77:-.74);
 let arm=.259+.052*j.breath,fore=-.1+.11*j.rest;
 let upper=27.38,lower=24.36;
 if(side){
  arm=mix(-.107,-.108-.171*pace,amp)+(.604+.34*pace)*drive+.092*amp*k.recover;
  fore=mix(.22,.37+.83*pace,amp)+(.544+.213*pace)*drive-.148*amp*k.recover+.104*max(0,drive);
 }else{
  // Foreshorten the incoming forearm to show the elbow leading the
  // fist. The receding hand passes behind the hips and coat hem.
  const coming=max(0,toward),going=max(0,-toward);
  arm+=amp*.078-(.096+.064*pace)*coming-.136*going;
  fore-=amp*.047+(.67+.54*pace)*coming-.11*going-.105*amp*k.recover;
  upper-=abs(toward)*(3.96+1.44*pace);
  lower-=coming*(7.3+.6*pace)+going*(3.8+3.44*pace)
 }
 if(j.studio&&!mounted){
  const rest=1-amp;
  if(side){
   arm-=rest*(.044+.059*s);
   fore+=rest*(.115-.091*s+.024*j.breath)
  }else{
   arm+=rest*(-.018+s*.048);
   fore-=rest*(.006+s*.072-.041*j.breath);
  }
 }
 if(mounted){
  arm=side?.44:.27;fore=side?1.12:-.53
 }
 if(p){
  const [gain,a,b]=s>0?p.right:p.left;
  arm=mix(arm,a,gain);fore=mix(fore,b,gain);
  if(side){
   // Separate the palms in profile. Let the near hand settle under
   // the jaw in a nap and the far hand rest against the raised knee.
   if(j.act==='happy'){
    arm+=s*.33*gain;fore+=s*.23*gain
   }else if(j.act==='sleep'){
    arm=mix(arm,far?.21:.47,gain);
    fore=mix(fore,far?1.87:2.99+.096*p.swivel,gain)
   }
  }else if(j.act==='sleep'){
   arm=mix(arm,.14,gain);fore=mix(fore,s>0?-2.87+.08*j.lattice:-1.73,gain)
  }else if(j.act==='attack'&&s>0){
   upper-=(back?3.1:7.6)*grip;lower-=(back?4.6:11.2)*grip
  }
 }
 const ex=shoulderX+sign*sin(arm)*upper,ey=shoulderY+cos(arm)*upper;
 const x=ex+sign*sin(fore)*lower,y=ey+cos(fore)*lower;
 const dye=j.name==='cloak'&&!girl?pine:j.sleeveTone;
 const flex=sin(arm-fore);
 upperSleeve(c,j,shoulderX,shoulderY,ex,ey,dye,far,flex);
 wrist(c,j,ex,ey,x,y,dye,far,flex);
 c.save();c.translate(x,y);
 c.rotate(-sign*(fore+.12*amp*k.recover-(side?1:0)*amp*(.093+.127*pace)));
 if(!side&&amp){const gain=1+toward*.152;c.scale(gain,gain)}
 if(!side&&s>0&&grip)c.scale(1+.34*grip,1+.34*grip);
 palm(c,j,s,k,side);c.restore()
}

// Source-specific facial landmarks: front eye x/y, lip y, profile eye
// x/y and lip x/y. The eyes keep the character's original colour.
const faces={
 traveler:[[108,147,95,117,100,91,91,113],[110,143,80,95,99,76,94,93]],
 strawhat:[[108,148,103,123,97,98,88,120],[107,145,102,121,104,90,97,108]],
 cloak:[[109,147,104,129,97,105,88,129],[114,140,68,81,96,62,93,79]],
 vest:[[109,148,94,113,97,87,88,108],[106,146,95,112,99,82,89,100]]
};
function eye(c,x,y,rx,ry,out,profile,close,joy,pain,focus,gaze,head){
 c.save();c.translate(x,y);c.scale(out*rx,ry);
 const tight=clamp(close+.06+focus*.16),base=.1+joy*.14-pain*.16;
 const up=mix(-1.04,base,tight),down=mix(.93,base,tight);
 const edge=base+focus*.18,peak=-.56*joy+.21*close-.24*pain;
 const lashes=profile?1:1.07;
 // A painted orbital wash covers only the iris and lash margin. Keep the
 // original nose, cheek outline and eyebrow under the moving expression.
 c.beginPath();c.ellipse(0,0,1.13,1.21,0,0,PI*2);c.fillStyle='#f8d4af';c.fill();
 if(tight<.98){
  c.save();c.beginPath();c.moveTo(-.94,base+.05);
  c.bezierCurveTo(-.85,1.4*up+peak+focus*.16,.74,1.34*up+peak,1.01,edge-.16);
  c.bezierCurveTo(.76,down*1.23,-.67,down*1.25,-.94,base+.05);
  c.clip();c.fillStyle='#fff3df';c.fillRect(-1.26,-1.5,2.52,3);
  const irisX=(profile?-.21:0)+out*gaze,irisY=.08+head;
  const iris=profile?.63:.706;
  bead(c,irisX,irisY,iris,.94,'#432923');
  bead(c,irisX,irisY+.12,iris-.08,.74,'#89542d');
  bead(c,irisX,irisY+.42,iris*.76,.3,'#c4823f');
  bead(c,irisX,irisY-.1,iris*.68,.62,'#35211a');
  bead(c,irisX-out*.25,irisY-.37,.18,.19,'#fff6d8');
  bead(c,irisX+out*.19,irisY+.24,.08,.08,'#ffdeb3');
  c.restore()
 }
 c.beginPath();c.moveTo(-.94,base+.05);
 c.bezierCurveTo(-.86,1.39*up+peak+.17*focus,.66,1.34*up+peak,lashes,edge-.18);
 c.strokeStyle='#492922';c.lineWidth=.181-.022*close;c.stroke();
 dart(c,.46,up*.67,lashes+.2,edge-.33,.34,.11,'#47241e');
 if(focus+joy+pain>.03){
  c.save();c.globalAlpha*=clamp(focus+joy+pain);
  inkLine(c,'#553325',.21,-.84,-1.19+focus*.29-pain*.32,.15,-1.53-joy*.24,.91,-1.32-pain*.08);
  c.restore()
 }
 c.restore()
}
export function expression(c,j){
 const {side,back,name,girl,act,pose,blink}=j;
 if(back)return;
 const q=pose?.emotion||0;
 const joy=act==='happy'?q:act==='greet'?q*.62:0,pain=act==='hurt'?q:0;
 const focus=act==='attack'?q:j.amp*(j.run?.31:.098),rest=act==='sleep'?q:0;
 const [xl,xr,frontY,lipY,px,py,mx,my]=faces[name][+girl];
 const head=clamp(j.nod,-.2,.2)*.51+rest*.15;
 const faceSize=girl&&name==='cloak'?.69:girl&&name==='traveler'?.85:1;
 const rx=(side?7.45:girl?10.07:9.56)*faceSize;
 const ry=(girl?10.12:name==='strawhat'?10.15:8.72)*faceSize;
 const gaze=clamp(j.torsion*.061+j.rest*.081+side*.123*j.amp,-.17,.17);
 const eyeY=side?py:frontY;
 for(const sign of [-1,1]){
  if(side&&sign===side)continue;
  const x=side?side<0?px:256-px:sign<0?xl:xr;
  eye(c,x,eyeY,rx,ry,sign,side,blink,joy,pain,focus,gaze,head);
  c.save();c.globalAlpha*=.11+.17*joy+.08*pain+.056*rest;
  bead(c,x+sign*rx*.43,eyeY+ry*1.17,rx*.8,ry*.29,'#db704c');
  c.restore()
 }
 // Keep the jaw contour and original mouth at rest; an open mouth reveals
 // a tongue, bottom lip and teeth during the rising half of the action.
 const mouthX=side?side<0?mx:256-mx:127.9;
 const amount=max(q,j.amp*(j.run?.66:.07));
 c.save();c.translate(mouthX,side?my:lipY);
 c.scale(side?side<0?.59:-.59:1,1);c.scale(faceSize,faceSize);
 const wide=8.16+joy*1.7-pain*1.76,arc=2.9+joy*1.8-6.13*pain-2.06*rest-2.52*focus;
 const open=joy*(5.68+.51*j.torsion)+focus*(2.06+3.52*(pose?.fist||0))+pain*3.87+rest*(1.62+.38*j.lattice)+
   j.amp*(j.run?2.72+.32*j.lattice:.16);
 c.globalAlpha*=clamp(.42+amount);
 if(!side)bead(c,0,.1,wide+2.91,4.07,'#f9d8b3');
 c.beginPath();c.moveTo(-wide,0);c.quadraticCurveTo(0,arc,wide,0);
 c.quadraticCurveTo(0,arc+open*1.79,-wide,0);finish(c,'#74392c','#793e32',1.17);
 if(open>2.53){
  inkLine(c,'#ed9886',1.12,-wide*.44,(arc+open*1.55)*.4,0,(arc+open*1.55)*.55,wide*.44,(arc+open*1.55)*.4);
  if(joy>.56)inkLine(c,'#fff6da',1.22,-wide*.63,arc*.43,1,arc*.91,wide*.63,arc*.43)
 }
 c.restore()
}
