// Single transparent pass for both the field and the directional animation studio.
// Source art uses a 256-unit registration area. No scene writes to player data.
export const routineActions=[['lock','關門上閂'],['bed','上床就寢'],['wake','起床開門']];
const seconds={work:2,eat:3,rest:4,snack:3,sip:4,sleep:4,lock:3,bed:4,wake:6,walk:1,run:2/3};
export const routineDuration=action=>seconds[action];
export const routineProp=(action,id)=>action==='work'?+id:action==='eat'?'meal':['rest','sip'].includes(action)?'tea':['bed','sleep','wake'].includes(action)?'bed':null;
const TAU=Math.PI*2;
const clamp=v=>Math.max(0,Math.min(1,v));
const sweep=(a,b,t)=>{const v=clamp((t-a)/(b-a));return v*v*(3-2*v)};
const mix=(a,b,v)=>a+v*(b-a);
const chirp=t=>Math.sin(Math.PI*t)**2;
const faces={96:[122,141,47],97:[125,139,30],98:[118,137,42],99:[123,143,50],100:[122,138,45],101:[121,137,31],102:[117,134,45],103:[125,138,34],124:[115,134,46],125:[126,144,39],126:[125,140,28],127:[120,138,46],128:[126,143,32],129:[123,141,38],130:[117,136,49],131:[123,137,29],132:[122,139,44],133:[125,142,38],134:[127,143,34],135:[131,149,45],183:[113,141,56]};
const walnut='#5b3727',bronze='#a57437',light='#ffe7a9';
function canvas(w=256,h=w){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function wash(c,y,h,...colors){const g=c.createLinearGradient(0,y,0,y+h);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function panel(c,x,y,w,h,r,fill,line,width=1.8){
 c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,Math.max(0,Math.min(r,w/2,h/2)));else c.rect(x,y,w,h);
 if(fill){c.fillStyle=fill;c.fill()}if(line){c.lineWidth=width;c.strokeStyle=line;c.stroke()}
}
function oval(c,x,y,a,b,col,outline){
 c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fillStyle=col;c.fill();
 if(outline){c.strokeStyle=outline;c.lineWidth=1.4;c.stroke()}
}
function stroke(c,x,y,X,Y,r,ink){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=ink;c.lineWidth=r;c.lineCap='round';c.stroke()}
function plank(c,x,y,w,h){
 panel(c,x,y,w,h,2,wash(c,y,h,'#ebbc79','#bb7b42','#835036'),walnut);
 stroke(c,x+2,y+2,x+w-2,y+2,1,'#ffdc9c');
 for(let i=0;i<w/18;i++)stroke(c,x+4+12*i,y+5+(i%3),Math.min(x+w-3,x+13+12*i),y+6+(i%3),.8,'#71422e82')
}
function pin(c,x,y,r=4){
 oval(c,x,y,r,r,bronze,walnut);oval(c,x-1,y-1,r*.5,r*.39,light)
}
function glow(c,x,y,r,alpha){
 c.save();c.globalAlpha*=alpha;const g=c.createRadialGradient(x,y,1,x,y,r);
 g.addColorStop(0,'#ffda77c0');g.addColorStop(.4,'#ffc45670');g.addColorStop(1,'#ffbd5300');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()
}
function lamp(c,x,y,t,alpha){
 c.save();c.translate(x,y);panel(c,-7,-19,14,19,4,'#bf8546',walnut);
 panel(c,-5,-17,10,14,3,wash(c,-17,14,'#fffcb8','#fac054','#dc7841'));
 stroke(c,0,-1,0,-18,1.2,bronze);stroke(c,-8,-19,8,-19,3,walnut);stroke(c,-8,0,8,0,3,walnut);
 glow(c,0,-11,26,alpha*(.86+Math.sin(t*3)*.12));c.restore()
}
function drawTool(c,tool,x,y,w){
 if(tool?.width)c.drawImage(tool,x-w*.5,y-w,w,w)
}
function cropPose(c,im,x,y,h){
 const w=h*im.width/im.height;c.drawImage(im,x-w*.5,y,w,h)
}
function local(base,t,action,d,id,rig){
 return rig?.draw?.(base,t,action,d,id)??base
}
// Four authored contact poses supply the contours. The supporting knee and the
// swinging leg use opposite phases, with the foot planted during transfer.
function stride(c,r,t,u,rig){
 const {base,frames,action,dir:d,role:id}=r,run=action==='run';
 const phase=TAU*u,s=Math.sin(phase),co=Math.cos(phase);
 if(!frames?.length||rig?.draw){
  const im=local(base,t,action,d,id,rig);
  cropPose(c,im,128,6,248);return
 }
 const phaseIndex=Math.floor(u*frames.length+.5)%frames.length;
 const im=frames[phaseIndex],accent=rig?.pose?.(action,id,u,d);
 if(accent)accent.plate=im===base?0:(id===183?[1,0,2,0]:[2,1,3,1])[phaseIndex];
 const side=d===1?-1:d===3?1:0,lead=side||1;
 const w=256*im.width/im.height;
 c.save();c.translate(128,249);c.scale(.92,.92);c.translate(-128,-254);
 const hip=195,neck=(faces[id]?.[2]??38)+23;
 function slice(x,y,W,H){
  c.save();c.beginPath();c.rect(x,y,W,H);c.clip();c.drawImage(im,128-w/2,0,w,256);c.restore()
 }
 // The wide watercolor poses represent heel strike. The two neutral
 // poses are passing beats. Add knee flexion near the crossing only.
 const rise=s*s*(run?5.6:3.6);
 for(let i=0;i<2;i++){
  const foot=i?1:-1,px=128+foot*12,step=foot*co;
  const off=step*(side?2:1.4),lift=Math.max(0,foot*s)*(run?10:6);
  c.save();c.translate(px+off*lead,hip-rise*.55);c.rotate(.058*lead*step);
  c.translate(-px,-hip);slice(i*128,hip-6,128,36);c.restore();
  c.save();c.translate(px+off*lead*1.75,hip+22-lift*.48);c.rotate(.055*lead*step+lift*.009*lead);
  c.translate(-px,-hip-22-lift*.52);slice(i*128,hip+15,128,49);c.restore()
 }
 c.save();c.translate(128+co*1.2,hip-rise);c.rotate(co*.018+side*(run?.038:.01));
 c.translate(-128,-hip);slice(0,neck-2,256,hip-neck+7);
 if(accent)rig.tailoring(c,id,d,action,u,accent);
 c.translate(128,neck);c.rotate(-s*.021);c.translate(-128,-neck);slice(0,0,256,neck+2);if(accent)rig.faceMotion(c,id,d,action,u,accent);c.restore();c.restore()
}
function door(c,r,t,u,rig){
 const {base,dir:d,role:id}=r,closing=sweep(.08,.69,u),latched=sweep(.67,.90,u);
 const flip=d===3?-1:1;

 c.save();c.translate(128,0);c.scale(flip,1);
 panel(c,-78,13,156,221,13,wash(c,13,220,'#674830','#2e2b2a','#403025'),walnut);
 for(const x of [-78,62]){
  panel(c,x,10,16,229,4,wash(c,10,230,'#ac6b36','#d49550','#8c5632'),walnut);
  stroke(c,x+4,17,x+4,235,1.7,'#f2c177');
  for(const y of [21,205])plank(c,x-3,y,22,13)
 }
 plank(c,-84,8,168,15);plank(c,-87,230,174,15);
 c.save();c.beginPath();c.rect(-62,23,124,207);c.clip();
 // The character and knuckles travel on the inside face of the moving
 // leaf. The latch stays above them on the near side.
 const p=costume(r,rig),edge=-62+124*Math.cos((1-closing)*1.5);
 const side=p.side?-1:1,reach=1-sweep(.31,.62,closing),center=5+closing*11;
 c.translate(center,33);c.scale(side*.77,.77);c.translate(-128,0);
 const X=128+side*(edge-center+2)/.77;
 const x=mix(128-side*10,X,reach),y=143+8*Math.sin(u*TAU)-3*closing;
 const arm=()=>brushArm(c,p,128+(p.side?1:-p.span+3),p.shoulder+closing*4,x,y,p.side?-1:-1,u*TAU,{turn:.65});
 if(p.back)arm();
 jacket(c,p,u*TAU,'stand',closing*2);
 crown(c,p,rig,'focus',u,.025+.078*closing,3*closing);
 if(!p.back){arm();if(!p.side)brushArm(c,p,128+p.span,p.shoulder,165,146,1,u*TAU+.41)}
 c.restore();
 // A hinged door presents a narrower face as it swings away. The frame, jamb
 // and the character behind it remain orthographic and retain their own depth.
 const openAngle=(1-closing)*1.5,leaf=124*Math.cos(openAngle),depth=14*Math.sin(openAngle);
 c.save();c.translate(-62,24);c.transform(leaf/124,depth/124,0,1-depth/208,0,0);
 panel(c,0,0,124,206,2,wash(c,0,206,'#c18a4d','#9e5f32','#82432a'),walnut);
 for(let j=0;j<6;j++){
  const x=3+j*20;stroke(c,x,2,x,203,1.6,'#684128');
  stroke(c,x+2,3,x+2,202,1.3,'#e8b577');
  for(let z=0;z<4;z++)stroke(c,x+7+z,12+z*42,x+10+z,38+z*42,.9,'#71462990')
 }
 for(const y of [13,151,183])plank(c,1,y,122,13);
 panel(c,20,33,84,58,5,'#583620',walnut);
 panel(c,24,37,76,50,4,wash(c,37,50,'#ffcb68','#ffe5a2','#fac96e'),bronze);
 for(let x=42;x<100;x+=20)stroke(c,x,37,x,87,4,walnut);
 stroke(c,24,62,100,62,4,walnut);
 for(const y of [22,168]){
  panel(c,-3,y,31,9,4,'#635247',walnut);pin(c,4,y+4,3);pin(c,23,y+4,3)
 }
 // Lever drops under the fingers, then springs back after the catch.
 const handle=Math.sin(sweep(.25,.76,u)*Math.PI);
 stroke(c,103,130,87,130+6*handle,6,'#553420');
 stroke(c,103,129,87,129+6*handle,3.4,'#cd9853');
 pin(c,103,130,7);pin(c,102,129,3);
 c.restore();
 if(depth>.1)stroke(c,-62+leaf,24+depth,-62+leaf,227,3,'#563222');
 if(closing>.87){
  c.save();c.globalAlpha*=sweep(.87,.99,closing);
  panel(c,30,122,21,18,3,'#78533a',walnut);
  panel(c,61,121,13,20,3,'#c08f4f',walnut);
  panel(c,20+latched*19,126,34,9,2,wash(c,126,9,'#fbcb73','#b99251','#77522a'),walnut);
  pin(c,27+latched*19,130,4);
  glow(c,65,127,12,chirp(latched));c.restore()
 }
 lamp(c,-89,85,t,1);c.restore()
}
function sleeper(c,r,t,u,rig){
 const {base,dir:d,role:id,tool,action}=r;
 const a=action==='sleep'?1:u,slide=sweep(.05,.49,a),settle=sweep(.32,.75,a);
 const breathe=Math.sin(Math.PI*2*t/4),tuck=sweep(.48,.92,a);
 const quilt=mix(199,98,tuck)-breathe*tuck*2.4;
 const [,,fabric,thread]=rig.vocation?.[id]||[0,0,'#617f56','#efe0ac'];
 const seat=d===1?1:-1;
 // Carved headboard, goose-down pillow, then actual actor, then the quilt.
 panel(c,61,17,134,215,12,wash(c,17,215,'#a16b3f','#895432','#714227'),walnut);
 panel(c,65,22,126,203,8,'#edd4ad',walnut);
 for(const x of [57,188]){
  panel(c,x,12,12,230,3,wash(c,12,230,'#d79958','#79442e'),walnut);pin(c,x+6,12,7)
 }
 plank(c,61,14,134,17);
 panel(c,74,37,108,57,16,wash(c,34,60,'#eed3a4','#fff7d9','#caa776'),'#ad8055');
 for(const x of [79,177])stroke(c,x,48,x,80,1.65,'#c09a72');
 const p=costume(r,rig),center=128+seat*(1-slide)*63,top=30+settle*9;
 const h=mix(211,187,settle),turn=seat*(.21*chirp(slide)+settle*.13);
 const q=t*TAU/4;
 // The knees swing over the mattress first. The shoulders settle later,
 // then both hands draw the quilt up to the sternum.
 c.save();c.translate(center,top);c.scale(h/256,h/256);c.translate(-128,0);orient(c,p);
 c.save();c.translate(128,157);c.rotate(seat*.52*chirp(slide));c.translate(-128,-157);
 c.beginPath();c.rect(73,145,110,112);c.clip();c.drawImage(p.image,0,0);c.restore();
 c.save();c.translate(128,146);c.rotate(turn*.32);c.translate(-128,-146);
 jacket(c,p,q,'lie',breathe*.8);
 crown(c,p,rig,'idle',a*.23,turn+.018*breathe,1.5*breathe,sweep(.45,.74,a));
 const reach=sweep(.36,.66,a);
 if(!p.back)for(const sign of p.side?[1]:[-1,1]){
  const x=128+sign*(32-7*reach),y=mix(146,(quilt-top)*256/h+4,reach);
  brushArm(c,p,128+(p.side?0:sign*p.span),p.shoulder,x,y,p.side?-1:sign,q,{turn:.1*sign})
 }
 c.restore();c.restore();
 c.save();c.beginPath();c.rect(62,quilt-6,132,229-quilt);c.clip();
 panel(c,62,quilt,132,229-quilt,10,wash(c,quilt,129,thread,fabric,'#3d3942'),'#463e29');
 c.strokeStyle='#d3c79091';c.lineWidth=1;
 for(let i=-8;i<=8;i++){
  const x=128+i*25;
  for(const s of [-1,1])stroke(c,x,quilt+12,x+s*114,quilt+146,.8,'#dbc89c65')
 }
 for(let i=0;i<5;i++){
  const x=78+i*25,y=quilt+27;
  for(const off of [-1,1]){oval(c,x+off*3,y,3.1,1.7,'#d5c68b');oval(c,x,y+off*3,1.7,3.1,'#efe0ac')}
  oval(c,x,y,1.4,1.4,'#967643')
 }
 panel(c,62,quilt-2,132,16,6,wash(c,quilt,13,'#fff8dd','#e0c497','#c49d72'),'#9e7550');
 stroke(c,66,quilt+9,190,quilt+9,1,'#ffefcc');c.restore();
 if(tuck>.03&&d!==2){
  c.save();c.globalAlpha*=sweep(.03,.35,tuck);
  // Each wrist settles at its own pace against the embroidered edge.
  for(const side of p.side?[d===1?-1:1]:[-1,1]){
   const x=center+side*(25-5*tuck+1.6*Math.sin(t*TAU/4+side)),y=quilt+3+side*breathe*.8;
   oval(c,x,y+2,8,3,'#63362b66');
   for(let i=0;i<4;i++){
    const sx=x+side*(i-2)*3,end=y+4+(i===1?1:0)-i*.35;
    stroke(c,sx,y-3,sx+side,end,4.1,'#9b6645');stroke(c,sx-.35,y-3,sx+side-.6,end-.5,3.1,'#efc49c')
   }
  }
  c.restore()
 }
 plank(c,55,216,146,18);for(const x of [64,192])pin(c,x,225);
 const table=seat===1?31:225;
 panel(c,table-14,161,28,38,2,'#845031',walnut);plank(c,table-20,152,40,11);
 lamp(c,table,151,t,1-.58*settle);
 // A drawer and a recessed ring pull replace a second miniature bed under the
 // lamp. The small bedside cabinet stays anchored independently of the quilt.
 panel(c,table-11,168,22,18,2,'#8d5836',walnut,1.15);
 pin(c,table,176,3);stroke(c,table-11,200,table-11,205,4,walnut);stroke(c,table+11,200,table+11,205,4,walnut);
 if(a>.72){
  c.save();c.globalAlpha*=sweep(.72,.95,a);
  for(let i=0;i<3;i++){
   const f=((t/4+i/3)%1+1)%1;
   c.save();c.globalAlpha*=Math.sin(f*Math.PI);const x=180+24*f,y=63-42*f;
   stroke(c,x,y,x+6,y,2.4,'#ece4bd');stroke(c,x+6,y,x,y+6,2.4,'#ece4bd');stroke(c,x,y+6,x+6,y+6,2.4,'#ece4bd');c.restore()
  }c.restore()
 }
}
function steam(c,x,y,u){
 for(let j=0;j<3;j++){
  const t=(u+j/3)%1;
  c.save();c.globalAlpha*=Math.sin(Math.PI*t)*.8;c.beginPath();
  c.moveTo(x+4*j,y-t*33);c.bezierCurveTo(x+14,y-t*34-6,x-6,y-t*35-10,x+4*j,y-t*35-15);
  c.strokeStyle='#fff4cd';c.lineWidth=2.2;c.stroke();c.restore()
 }
}
// All poses share one dry-brush wardrobe and a registered head. Coordinates
// are actor-local, with the west-facing source normalised before articulation.
// The four source headings are kept apart (including the seven reversed plates).
const registered=new WeakMap();
const sameProfile=new Set([127,128,129,130,131,132,135]);
function costume(r,rig){
 const {base,dir:d,role:id}=r,side=d===1||d===3,back=d===2;
 let group=registered.get(base);
 if(!group){group=new Map();registered.set(base,group)}
 const key=id*4+d;
 if(group.has(key))return group.get(key);
 const image=canvas(),c=image.getContext('2d');
 if(d===1&&!sameProfile.has(id)){c.translate(256,0);c.scale(-1,1)}
 cropPose(c,base,128,0,256);
 // In these standing sources the guard's spear and the guide's lowered
 // hands cross the skirt. Separate them from the stationary coat before
 // rendering the moving arms. Never alter the registered source image.
 c.setTransform(1,0,0,1,0,0);
 if(id===135){
  if(back)c.clearRect(0,131,85,125);
  else c.clearRect(side?162:173,129,85,127)
 }
 if(id===183&&!side){
  c.save();c.globalCompositeOperation='destination-out';
  for(const sign of [-1,1]){
   c.beginPath();c.moveTo(128+sign*34,129);c.lineTo(128+sign*39,163);
   c.lineTo(128+sign*44,177);c.lineTo(128+sign*65,177);c.lineTo(128+sign*65,129);
   c.closePath();c.fill()
  }
  c.restore()
 }
 const [, ,cloth,trim,ex,ey]=rig.vocation?.[id]||[0,0,'#785138','#ffd592',112,42];
 const broad=[97,101,126,128,131].includes(id),fur=[101,128,129,133].includes(id);
 const skin=[97,101,102,126,130,131].includes(id)?'#d99865':'#ebba8c';
 const [l,h,f]=faces[id]||faces[96],y=side?ey:f;
 const p={image,id,d,side,back,broad,fur,cloth,trim,skin,
  shoulder:y+(broad?39:37),span:side?21:broad?37:30,neck:y+23,
  lip:rig.landmarks?.(id,d,0,true).lip??[side?256-ex+6:(l+h)/2,y+(id===183?14:11)]};
 group.set(key,p);return p
}
function arcStroke(c,x,y,a,b,u,v,w,color){
 c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b,u,v);c.lineWidth=w;c.lineCap='round';c.strokeStyle=color;c.stroke()
}
function shape(c,fill,line,w=1){
 c.closePath();c.fillStyle=fill;c.fill();if(line){c.strokeStyle=line;c.lineWidth=w;c.stroke()}
}
// Sleeve, wrist, knuckles and opposing thumb are painted independently.
// The elbow is the outside intersection of the two arm circles. A near-straight
// reach follows its own continuous arc instead of swapping bend direction.
export function brushArm(c,p,sx,sy,wx,wy,bend,q,{open=0,turn=0,glove=false,cuff=true,elbow}={}){
 const {cloth,trim,skin,broad,fur,side,image}=p;
 const dx=wx-sx,dy=wy-sy,reach=Math.max(1,Math.hypot(dx,dy)),bone=broad?41:36;
 const h=Math.sqrt(Math.max(3,bone*bone-reach*reach*.25));
 // Keep the elbow below the shoulder as the wrist comes up to a face.
 // The visible length shortens in depth instead of flipping across the eyes.
 const sideBend=side?-1:bend;
 const raised=sweep(17,-19,dy);
 const ex=elbow?elbow[0]:side?mix(sx,wx,.40)-Math.min(16,4+Math.max(dy,0)*.17):
   mix(mix(sx,wx,.45),sx+sideBend*(17+8*raised),.48)+sideBend*(Math.min(9,h*.31)+Math.cos(q+.18)*1.5);
 const ey=elbow?elbow[1]:side?mix(sy,wy,.52)+Math.min(29,11+h*.51):
   Math.max(sy+8,mix(sy,wy,.49)+Math.max(3,h*.61)+3.8*Math.sin(q));
 const radius=elbow?11:(broad?11.6:8.9)+(fur?1.8:0);
 const lower=glove?'#714a33':skin;
 const sleeves={96:['#c19870','#fdf2cb'],97:['#b9916b','#f6e7c0'],99:['#cea678','#fff1cc'],101:['#574937','#d7bf8f'],102:['#d99765','#ffd5a1'],124:['#b58f61','#f5deb4'],128:['#6a5638','#e8d5a3'],130:['#d59b72','#f0bf85'],131:['#b1835d','#ebd2a2'],134:['#bc9671','#fff1bb'],135:['#aa824d','#f7db98'],183:['#4b4933','#93815d']};
 const [sleeve,hem]=sleeves[p.id]||[cloth,trim];
 function paintBone(x,y,X,Y,r,R,base,light,upper){
  const len=Math.max(1,Math.hypot(X-x,Y-y));
  c.save();c.translate(x,y);c.rotate(Math.atan2(Y-y,X-x)-Math.PI*.5);
  const fill=c.createLinearGradient(-r,0,r,0);
  fill.addColorStop(0,'#624332');fill.addColorStop(.19,base);fill.addColorStop(.32,light);fill.addColorStop(.62,base);
  fill.addColorStop(.83,base);fill.addColorStop(1,'#67442f');
  c.beginPath();c.moveTo(-r,0);c.bezierCurveTo(-r,-r*1.24,r,-r*1.24,r,0);
  c.quadraticCurveTo(r+1,len*.45,R,len);c.quadraticCurveTo(0,len+R*1.47,-R,len);
  c.quadraticCurveTo(-r-1,len*.33,-r,0);shape(c,fill,'#5d402c',1.45);
  c.clip();
  if(upper){
   // Reuse actual coat pigment and seams in the sleeve, clipped to its
   // changing contour. The donor never contributes extra fingers or props.
   c.save();c.globalAlpha*=.65;
   c.drawImage(image,side?118:bend<0?107:134,p.neck+5,15,41,-r-1,-r,2*r+2,len+2*r);c.restore();
   for(let i=0;i<2;i++){
    const a=(i+1)*len*.278,b=Math.sin(q+.83*i)*3.2;
    arcStroke(c,-r,a,r*.1,a+5+b,r*.83,a-3+b,2.5,'#42261445');
    arcStroke(c,-r,a-1,r*.1,a+3+b,r*.75,a-4+b,1.1,'#fff2c788')
   }
   if(cuff){
    arcStroke(c,-r,len-4,0,len+1,R,len-4,8,'#6c4831');
    arcStroke(c,-r,len-4,0,len+1,R,len-4,5.5,hem);
    arcStroke(c,-r,len-6,0,len-1,R,len-6,1.1,'#fff6ce')
   }
  }else arcStroke(c,-r*.45,3,-r*.26,len*.42,-R*.42,len-3,1.35,'#ffdfac8a');
  c.restore()
 }
 paintBone(sx,sy,ex,ey,radius,radius*.85,sleeve,hem,true);
 paintBone(ex,ey,wx,wy,radius*.71,radius*.51,lower,glove?'#b17b4a':'#ffdbb0',false);
 const s=broad?1.09:.91;
 c.save();c.translate(wx,wy);c.rotate(turn);c.scale(s*bend,s);
 oval(c,0,0,7.7,6.8,lower,'#795137');
 for(let i=0;i<4;i++){
  const x=i*3.1-4.4,y=-1.2+.95*Math.sin(q+i*.48),v=3-(i-1)**2*.48;
  const toe=x+(i-1.5)*(open*1.9),tip=mix(y+5.2,y-v-9,open);
  stroke(c,x,y,toe,tip,4.4,'#825037');stroke(c,x-.25,y-.2,toe-.25,tip-.3,3.4,lower);
  stroke(c,toe-.56,tip-.7,toe+.32,tip-.75,1,glove?'#cf9757':'#fce2bc')
 }
 arcStroke(c,-5,2,-10,-1,-4,-4+open,5,'#83513a');
 arcStroke(c,-5,1,-9.5,-1,-4,-4+open,3.7,lower);c.restore()
}
// Recompose the coat below its original neckline. Standing figures keep
// the lower silhouette and boots. A seated figure has a real lap and knees.
function jacket(c,p,q,mode,lean=0){
 const {image,span:w,neck:n,cloth,trim,broad,side,back,id}=p;
 if(mode==='stand'){
  c.save();c.beginPath();c.moveTo(128-w-4,131);c.lineTo(128+w+5,131);
  c.lineTo(128+w+11,150);c.lineTo(200,185);c.lineTo(219,256);c.lineTo(39,256);c.lineTo(58,171);c.lineTo(128-w-8,146);c.closePath();c.clip();
  c.drawImage(image,0,0);
  if(id===183&&side||id===135&&!back){
   // Belt pouch doubles as an occlusion layer for the painted resting hand.
   const x=id===183?125:side?143:112,y=id===183?155:151;
   c.save();c.translate(x,y);c.rotate(side?-.065:.075);
   panel(c,-16,-13,32,29,5,wash(c,-13,28,'#745133','#96633a','#5c3924'),'#502c20',1.3);
   panel(c,-16,-12,32,14,5,wash(c,-13,16,'#bb8750','#87522e'),'#5b3721',1.1);
   stroke(c,-13,9,13,9,.85,'#deb676');pin(c,0,1,2.8);c.restore()
  }
  c.restore()
 }
 if(back){
  c.save();c.translate(128+lean,143);c.rotate(.014*Math.sin(q));c.translate(-128,-143);
  c.beginPath();c.moveTo(90,n-12);c.lineTo(161,n-12);c.lineTo(169,82);
  c.lineTo(164,139);c.lineTo(155,mode==='stand'?159:150);
  c.lineTo(98,mode==='stand'?159:150);c.lineTo(87,93);c.closePath();c.clip();
  c.drawImage(image,0,0);c.restore();return
 }
 const mid=128+lean,bot=mode==='seat'?172:147,dx=side?11:0;
 c.save();c.translate(mid,0);
 const grad=c.createLinearGradient(-w,0,w,0);grad.addColorStop(0,'#583721');grad.addColorStop(.2,cloth);grad.addColorStop(.37,trim);grad.addColorStop(.67,cloth);grad.addColorStop(1,'#563b2d');
 c.beginPath();c.moveTo(-w-1,n+18);c.quadraticCurveTo(-w-4,n-5,0,n-5);
 c.quadraticCurveTo(w+5,n-5,w+1,n+19);c.bezierCurveTo(w+2,n+35,w-5,bot-25,w+6,bot);
 c.quadraticCurveTo(0,bot+6,-w-6,bot);c.bezierCurveTo(-w+6,bot-25,-w-1,n+45,-w-1,n+18);
 shape(c,grad,walnut,1.4);c.clip();
 c.save();c.globalAlpha*=.91;c.drawImage(image,128-w,n-4,2*w,39,-w-1,n-4,2*w+2,43);
 c.globalAlpha*=[96,98,99,102,131].includes(id)?.46:.75;
 c.drawImage(image,128-w,id===98?182:154,2*w,id===98?28:36,-w-6,n+35,2*w+12,bot-n-30);c.restore();
 if(!back&&!side&&[96,99,100,102,126,127,130,132,134,135,183].includes(id)){
  for(const sign of [-1,1]){
   const X=dx+sign*w*.6;
   arcStroke(c,X,n+2,X-sign*4,n+27,dx,n+41,6,'#50342385');
   arcStroke(c,X,n+2,X-sign*4,n+26,dx,n+40,3.9,cloth);
   arcStroke(c,X+1,n+2,X-sign*4,n+23,dx,n+40,1.2,trim)
  }
  for(let y=n+38;y<bot-14;y+=13)pin(c,dx,y,2.2)
 }
 for(let i=0;i<2;i++){
  const y=bot-9-i*11+Math.cos(q+i)*1.7;
  arcStroke(c,-w,y-4,-3,y+5,w,y-8,2.9,'#41230d44');arcStroke(c,-w,y-5,0,y+4,w,y-9,1.15,'#ffe6ba7d')
 }
 if(mode==='stand'){
  arcStroke(c,-w-3,bot-10,dx,bot-3,w+3,bot-11,11,'#51321c');arcStroke(c,-w-3,bot-11,dx,bot-5,w+3,bot-12,7,'#94603d');
  if(!back)panel(c,dx-5,bot-13,10,9,2,'#99663d','#e4b86a',1.7)
 }
 c.restore()
}
// Carry props on several of the painted originals cross the neck line.
// Give the sleeping, eating and working body a clean collar around them.
function crown(c,p,rig,action,u,nod,drop=0,eyes=0){
 const {image,id,side,back,d,neck:n}=p;
 const border=back?({102:[99,183],126:[70,157],128:[70,161],130:[105,185],131:[107,182],135:[99,189]})[id]:
 side?({102:[76,162],126:[105,175],124:[64,162],127:[65,162],128:[102,168],130:[72,157],131:[84,166],135:[55,152]})[id]:
 ({102:[71,155],126:[105,177],128:[102,182],130:[72,165],131:[72,164],135:[76,165]})[id];
 const [l,r]=border||[0,256];
 c.save();c.translate(128,n+drop);c.rotate(nod);c.translate(-128,-n);
 c.beginPath();c.rect(l,-1,r-l,n+18);c.clip();
 const collar=side?22:p.span+1;
 c.beginPath();c.moveTo(l,-1);c.lineTo(r,-1);c.lineTo(r,n-13);
 c.lineTo(128+collar,n+5);c.quadraticCurveTo(128,n+17,128-collar,n+5);c.lineTo(l,n-14);c.closePath();c.clip();
 c.drawImage(image,0,0);
 if(!back&&rig.pose){
  const a=rig.pose(action,id,u,side?3:0);a.shut=eyes;a.sourceDir=d;
  rig.faceMotion(c,id,side?3:0,action,u,a)
 }
 c.restore()
}
function orient(c,p){if(p.d===1){c.translate(256,0);c.scale(-1,1)}}
function lowStand(c,x,y,w){
 for(const s of [-1,1]){
  const X=x+s*(w*.5-9);
  panel(c,X-4,y-1,8,246-y,2,wash(c,y,245-y,'#604022','#ad7543','#603e28'),walnut,1.2);
  stroke(c,X-2,y+10,X-2,239,1,'#eab477')
 }
 panel(c,x-w*.5+4,y-1,w-8,16,3,'#9d6034',walnut);
 plank(c,x-w*.5,y-4,w,11);for(const s of [-1,1])pin(c,x+s*(w*.5-8),y+2,2.3)
}
// Art dimensions, prop baseline, and hand contact (fractions of its square).
const workMarks={
 96:[91,189,.70,.64],97:[109,250,.50,.27],98:[94,187,.71,.39],
 99:[107,198,.62,.41],100:[75,190,.72,.62],101:[107,199,.59,.37],
 102:[97,209,.47,.31],103:[101,197,.64,.22],124:[101,199,.64,.62],
 125:[89,192,.63,.44],126:[105,203,.63,.51],127:[102,194,.60,.43],
 128:[89,204,.58,.25],129:[91,194,.57,.41],130:[113,222,.40,.36],
 131:[112,222,.62,.36],132:[103,206,.72,.54],133:[97,184,.63,.51],
 134:[95,183,.58,.56],135:[109,247,.48,.55],183:[132,250,.54,.37]
};
function workBody(c,r,u,rig){
 const p=costume(r,rig);orient(c,p);
 const {id,side,back,span,shoulder,trim}=p,q=u*TAU,s=Math.sin(q),pulse=chirp(u);
 const [w,ground,ax,ay]=workMarks[id]||workMarks[96];
 const tool=r.tool,hammer=[97,130,131].includes(id);
 const hit=sweep(.28,.465,u)*(1-sweep(.535,.91,u));
 const lift=hammer?hit:pulse,armLead=Math.sin(q+.27);
 const x=back?Math.min(244-w/2,175):side?Math.min(241-w/2,166):131;
 const y=ground-(back?23:0),X=x+w*(ax-.5),Y=y-w*(1-ay);
 const lean=(side?3:1.6)*armLead+lift*(side?3.3:1.8);
 const sy=shoulder+3*lift+Math.sin(q+.6);
 const sx=128+(side?0:span-2)+lean;
 const glove=[97,102,128,130,131,135].includes(id);
 let wx=X+8*armLead,wy=Y-6-9*pulse,extra=()=>{},tilt=0;
 const pen=(x,y,b)=>{
  stroke(c,x,y,wx+b,wy-11,3.4,'#51361f');stroke(c,x,y,wx+b,wy-11,1.2,'#cc9762')
 };
 switch(id){
  case 96:case 100:case 126:{
   wx=X+4+15*s;wy=Y-5-24*pulse;
   extra=()=>{
    const col=id===96?'#a44a33':id===100?'#9b713b':'#c5ac73';
    arcStroke(c,X-9,Y+3,X+5*s,Y-27*pulse+18,wx,wy,id===96?1.3:3,col);
    if(id===96)stroke(c,wx-3,wy+7,wx+4,wy-10,1.4,'#e7ddc3');
    else arcStroke(c,wx-5,wy+4,wx-17,wy+19,wx+4,wy+6,1.3,'#eddb9d')
   };break
  }
  case 98:case 124:{
   wx=X+8+13*s;wy=Y-4-23*pulse;
   extra=()=>{
    if(id===98){
     oval(c,wx-5,wy+3,7,6,'#b94727','#693322');oval(c,wx-7,wy,3,1.9,'#fbb977');
     stroke(c,wx-4,wy-3,wx-1,wy-7,2,'#69833a')
    }else for(let i=0;i<5;i++){
     const f=(u+i*.2)%1;
     oval(c,wx-4+i,wy+4+f*f*(Y-wy+2),1.2,2.4,'#d99838')
    }
   };break
  }
  case 99:case 101:{
   tilt=.056*s;wx=X+4+11*armLead;wy=Y-7+4*Math.sin(2*q);
   if(id===101)extra=()=>{panel(c,wx-13,wy+3,22,6,3,'#995633','#6b442f');for(let j=0;j<6;j++)stroke(c,wx-10+j*3,wy+8,wx-10+j*3,wy+11,1.9,'#dfb67b')};break
  }
  case 102:case 135:{
   wx=X+13+8*s;wy=Y-13-10*pulse;
   extra=()=>{
    stroke(c,wx+4,wy-5,X-5+4*s,Y+1,4,'#653e28');stroke(c,wx+4,wy-6,X-5+4*s,Y,1.7,'#d9a764');
    glow(c,X-3,Y,20+8*pulse,.54+.24*s);
    if(id===102)for(let i=0;i<5;i++){
     const f=(u+.2*i)%1;
     oval(c,X+Math.sin(i+q)*12,Y-f*25,1.2,1.7,'#ffc456')
    }
   };break
  }
  case 103:{
   wx=X+7-25*pulse;wy=Y-3-9*pulse;
   extra=()=>{
    c.save();c.globalAlpha*=pulse;
    c.beginPath();c.moveTo(x,Y+2);c.lineTo(wx-3,wy);
    c.quadraticCurveTo(wx-17,wy-11,wx-23,wy+2);c.lineTo(x-12,Y+10);shape(c,'#f1dfae','#80613c');
    for(let i=0;i<3;i++)stroke(c,wx-18,wy+1+i*2,wx-10,wy+i*2,1,'#9c7945');
    c.restore()
   };break
  }
  case 125:case 129:{
   wx=X+13*s;wy=Y-21+(id===125?6:13)*Math.cos(q);
   extra=()=>{
    const bx=X+(id===125?7:4)*s-6,by=Y+6;
    stroke(c,bx,by,wx+1,wy-9,7,'#78573c');stroke(c,bx,by,wx+1,wy-9,3.8,'#dab783');
    if(id===125)steam(c,X-11,Y-13,u)
   };break
  }
  case 127:{
   wx=X+14+7*s;wy=Y-24-5*pulse;
   extra=()=>{
    panel(c,wx-16,wy,20,14,4,'#759990','#4c6553');
    stroke(c,wx-13,wy+8,wx-26,wy+2,5,'#899e7f');
    for(let i=0;i<4;i++){
     const f=(u+i*.25)%1;
     oval(c,wx-26-f*7,wy+4+f*f*22,1.2,2.2,'#baedff')
    }
   };break
  }
  case 128:tilt=.042*s;wx=X+8+7*s;wy=Y+3*s;break;
  case 132:tilt=.045*s*(1-.5*pulse);wx=X+3+8*s;wy=Y-14+11*s;
   extra=()=>{panel(c,wx-6,wy+4,10,8,2,'#d19d45','#805729');pin(c,wx-1,wy+4,2)};break;
  case 97:case 130:case 131:{
   const h=id===97?42:31,angle=mix(-1.36,.69,hit);
   wx=X+Math.cos(.69)*h+5*armLead*(1-hit);wy=mix(87,Y-h*Math.sin(.69)-6,hit)+1.6*s*(1-hit);
   extra=()=>{
    c.save();c.translate(wx,wy);c.scale(-1,1);c.rotate(angle);
    stroke(c,-10,0,h,0,6,'#492a1c');stroke(c,-9,-.7,h,-.7,3.5,'#c08340');
    panel(c,h-6,-10,12,20,2,wash(c,-10,20,'#d8ceb5','#6f5e55','#3e332e'),'#483528');
    stroke(c,h-4,-7,h+4,-7,1.4,'#fff1c0');c.restore();
    const z=(u-.444)/.32;
    if(z>=0&&z<1){
     c.save();c.globalAlpha*=1-z;
     if(id!==131)glow(c,X,Y,26,.58);
     for(let j=0;j<7;j++){
      const a=.21+j*.45,dx=z*29*Math.cos(a),dy=-z*43*Math.sin(a)+z*z*17;
      stroke(c,X+dx,Y+dy,X+dx*.82,Y+dy*.78,1.6,id===131?'#e1c096':'#ffdc75')
     }
     c.restore()
    }
   };break
  }
  default:{
   const px=X+11*s,py=Y+(Math.sin(q*3)*2.3);
   wx=px+8;wy=py-16;
   extra=()=>{
    pen(px,py,4);
    arcStroke(c,wx+1,wy-4,wx+4,wy-15,wx+12,wy-21,4.7,'#ebdebc');
    stroke(c,wx+3,wy-4,wx+11,wy-20,.8,'#947251');
    arcStroke(c,X-13,Y+2,X,Y+1,px,py,1.2,'#644732')
   }
  }
 }
 function counter(){
  const shelf=y-w*({96:.16,98:.086,99:.15,100:.17,101:.21,102:.12,103:.19,124:.09,125:.16,126:.19,127:.16,128:.04,129:.09,130:.12,131:.11,132:.14,133:.16,134:.18}[id]||.05);
  if(y<235)lowStand(c,x,shelf-3,w*.87);
  oval(c,x,shelf,w*.40,4.8,'#382b1f50');
  c.save();c.translate(x,y);c.rotate(tilt);drawTool(c,tool,0,0,w);c.restore()
 }
 function activeArm(){
  brushArm(c,p,sx,sy,wx,wy,side?-1:1,q,{glove,turn:side?.4:-.48,open:id===99?.53:0});
  extra();
  // The tool passes between the curled fingers and thumb.
  arcStroke(c,wx-3,wy-2,wx+1,wy+1,wx+4,wy-1,3,glove?'#b37b46':'#f6c59b')
 }
 if(back){counter();activeArm()}
 jacket(c,p,q,'stand',lean);
 crown(c,p,rig,'work',u,(side?.062:.018)*lift+.029*s,lift*3.5);
 if(back)return;
 counter();
 if(!side){
  const x2=x-w*.23+4*s,y2=Math.min(158,Y+(hammer?1:6)+3*armLead);
  brushArm(c,p,128-span+lean,sy,x2,y2,-1,q+.57,{turn:.31,glove});
  if(hammer)for(const dy of [0,3])stroke(c,x2+2,y2+dy,X-4,Y+dy,2,'#433933')
 }
 activeArm()
}
function dining(c,r,u,rig){
 const p=costume(r,rig);orient(c,p);
 const {side,back,id,lip,span,shoulder,cloth,trim}=p,tea=r.action==='rest'||r.action==='sip',outside=r.action==='sip'||r.action==='snack';
 const q=u*TAU,s=Math.sin(q),lift=sweep(.10,.415,u)*(1-sweep(.61,.935,u));
 const swallow=chirp(sweep(.39,.65,u)),inhale=Math.sin(q+.59)*1.5;
 const seatX=side&&!outside?99:121,bowlX=side?151:153,tableY=back?112:163;
 const dx=outside?0:seatX-128,dy=outside?0:18;
 const headDrop=lift*2+swallow*1.4+inhale;
 // Distinct table planes. Behind the actor in the north view the far edge
 // comes first; the nearer seat and chair back are the last things painted.
 function table(){
  const x=back?136:side?159:123,width=back?194:side?163:191;
  const l=x-width*.5;
  for(const corner of [l+9,l+width-18]){
   panel(c,corner,tableY+18,10,226-tableY,2,wash(c,tableY,230-tableY,'#714328','#b77d48','#6c4329'),walnut,1.25);
   stroke(c,corner+2,tableY+20,corner+2,240,1.2,'#e7bb77')
  }
  panel(c,l+3,tableY+19,width-6,21,4,wash(c,tableY,31,'#a56740','#6b422c'),walnut);
  panel(c,l,tableY-15,width,46,6,wash(c,tableY-12,43,'#f0cb93','#bc8248'),'#69482f');
  for(let i=0;i<4;i++){
   const y=tableY-8+i*10;
   arcStroke(c,l+4,y,x,y+(i%2?2:-2),l+width-4,y,.9,'#916335');
   arcStroke(c,l+4,y+1,x,y+(i%2?3:-1),l+width-4,y+1,.75,'#ffe7b4')
  }
  plank(c,l-2,tableY+26,width+4,12);
  panel(c,bowlX-34,tableY-10,76,33,6,'#f8e6c8','#9c693e',1.1);
  const guest=back?66:side?213:64;
  if(!tea)drawTool(c,r.tool,guest,tableY+23,side?43:54);
  else{
   oval(c,guest,tableY+12,20,6,'#fff2d2','#8c6541');
   for(const d of [-7,6]){oval(c,guest+d,tableY+6,9,6,'#c28343','#6f4226');oval(c,guest+d,tableY+4,7,3.5,'#f0bd76')}
  }
  const bx=back?199:bowlX;
  oval(c,bx,tableY+12,24,6,'#fbefd3','#8a6037');
  if(!tea){
   panel(c,bx-22,tableY-1,44,17,8,wash(c,tableY,18,'#f4efdb','#a5c3b4','#5e8f82'),'#566955');
   oval(c,bx,tableY,23,7,'#fef1d3','#765939');oval(c,bx,tableY+.4,20,4.8,id%2?'#d68a39':'#c68552');
   for(const [x,y,z] of [[-8,0,'#f8cf8a'],[6,1,'#759845'],[10,-2,'#e15934'],[2,-2,'#f4e1b2']])oval(c,bx+x+Math.sin(q+y)*.59,tableY+y,3,1.8,z);
   arcStroke(c,bx-17,tableY+9,bx,tableY+15,bx+17,tableY+9,1.4,'#f2e1a7');
   steam(c,bx-4,tableY-7,u)
  }
 }
 function chair(){
  const x=seatX-40;
  for(const a of [x,x+72])plank(c,a,134,8,110);
  panel(c,x,back?131:73,80,back?72:106,8,wash(c,82,116,'#b7743a','#714124'),walnut);
  for(let j=0;j<3;j++)plank(c,x+3,(back?137:83)+16*j,74,11)
 }
 const tx=mix(outside?171:back?199:bowlX,back?164:lip[0]+dx+(side?4:1),lift)+s*1.6;
 const ty=mix(outside?131:tableY-1,lip[1]+dy+headDrop+(tea?0:2),lift)-Math.sin(lift*Math.PI)*7;
 const wx=tx+(tea?13:outside?7:side?14:20),wy=ty+(tea?11:outside?8:mix(-9,13,lift));
 function reach(){
  brushArm(c,p,128+dx+(side?1:span-2),shoulder+dy+inhale,wx,wy,side?-1:1,q,{turn:.55*lift});
  if(tea){
   c.save();c.translate(tx,ty);c.rotate(-lift*.34-.11*swallow);
   drawTool(c,r.tool,0,20,29);c.restore();steam(c,tx-4,ty-4,u)
  }else if(outside){
   oval(c,tx,ty,10,7,'#c48842','#794b29');oval(c,tx,ty-2,9,4.5,'#edb163');
   for(let i=-1;i<=1;i++)stroke(c,tx-3+i*4,ty,tx+i*4,ty-4,1.6,'#ffeca7')
  }else{
   stroke(c,wx+3,wy,tx,ty,4.4,'#71472e');stroke(c,wx+2,wy-1,tx,ty-1,2.1,'#deb273');
   oval(c,tx,ty,6,3.1,'#cd9351','#6c472c');
   if(u<.49)oval(c,tx,ty-1.5,4.7,2.5,'#fccf83')
  }
  stroke(c,wx+1,wy-3,wx-3,wy+1,3.4,'#f3c196')
 }
 if(!outside){if(back)table();else chair()}
 if(back)reach();
 c.save();c.translate(dx,dy);jacket(c,p,q,outside?'stand':'seat',.98*s);
 crown(c,p,rig,tea?'rest':'eat',u,(side?.09:.032)*lift-.052*swallow,headDrop,swallow*.86);c.restore();
 if(back){if(!outside)chair();return}
 if(!outside)table();
 if(!side)brushArm(c,p,128+dx-span,shoulder+dy+inhale,128+dx-20+1.8*s,outside?144:149+inhale,-1,q+.8,{open:.21,turn:-.48});
 reach()
}
function gesture(c,r,u,rig){
 const p=costume(r,rig);orient(c,p);
 const {side,back,span,shoulder,id}=p;
 const a=r.action,q=u*TAU,s=Math.sin(q),pulse=chirp(u),accent=Math.sin(q+.31)*pulse;
 const hi=a==='happy'||a==='greet',ouch=a==='hurt',startled=a==='surprise';
 const anxious=a==='sad'||ouch,listen=a==='focus',talk=a==='talk';
 const forward=hi||talk||startled;
 const roll=ouch?-.082*accent:listen?.048*pulse:.016*s;
 const rise=hi?-4*pulse:startled?-4*chirp(sweep(.06,.48,u)):anxious?3*pulse:1.35*s+.65*Math.sin(q*2-.2);
 const lean=2*s+((side?3:1)*accent);
 const sy=shoulder+rise;
 function hand(sign,primary){
  const sx=128+(side?0:sign*(span-1))+lean;
  let x=sx+sign*10,y=sy+60,open=.08,turn=0;
  const signX=side?1:sign,give=primary||a==='happy'||startled;
  const phase=(id%7)*.27;
  const movement=talk?.44+.18*Math.sin(q*2+phase)+.1*pulse:pulse;
  const nod=[96,98,99,103,125,134].includes(id),salute=[100,128,135].includes(id);
  if(forward&&give){
   x=sx+signX*(8+20*movement+8*Math.sin(q*2)*movement);
   y=sy+59-movement*(talk?63:startled?68:80);
   turn=signX*(.13+.39*Math.sin(2*q+phase))*movement;open=movement;
   if(a==='greet'&&primary&&salute){
    x=mix(sx+4,side?162:164,pulse);y=mix(sy+57,p.neck-33,pulse);turn=(side?1.17:-1.14)*pulse;open=.87*pulse
   }else if(a==='greet'&&primary&&nod){
    x=mix(sx+5,side?146:130,pulse);y=mix(sy+52,sy+14,pulse);turn=-.92*pulse;open=.42*pulse
   }else if(talk){
    x+=5*Math.sin(q+phase);y+=7*Math.cos(q+phase)
   }
  }else if(anxious||listen){
   x=mix(x,side?150:primary?132:114,pulse);y=mix(y,primary?sy+(listen?-20:3):sy+41,pulse);turn=.8*pulse
  }else if(side){x=sx+10+5*s;y=sy+58}
  brushArm(c,p,sx,sy,x,y,side?-1:sign,q+(primary?0:.44),{turn,open})
 }
 if(back){hand(-1,false);hand(1,true)}
 jacket(c,p,q,'stand',lean);
 const bow=a==='greet'&&[96,98,99,103,125,134].includes(id);
 crown(c,p,rig,a,u,roll+(hi?.084*pulse:anxious?.09*pulse:talk?.041*Math.sin(q*2):.03*accent),rise+2*accent+(bow?5*pulse:0));
 if(!back){if(!side)hand(-1,false);hand(1,true)}
}

const held=new WeakMap();
export function routineFrame(input,time=0,rig=globalThis.BantuNpcArt){
 const r={...input,dir:+input.dir||0,role:+input.role||96}, {base,action,dir,role}=r;
 if(!base?.width||typeof document==='undefined')return base;
 const duration=routineDuration(action)??rig?.duration?.(action)??2;
 const t=((time%duration)+duration)%duration,u=t/duration;
 const expressive=['greet','talk','focus','happy','surprise','sad','hurt'].includes(action);
 if(role===183&&action==='greet'&&rig?.draw)return local(base,t,action,dir,role,rig);
 if(!expressive&&!['work','walk','run','lock','bed','sleep','wake','eat','rest','snack','sip'].includes(action))return local(base,t,action,dir,role,rig);
 // Reuse a private scratch surface per base. Consumers draw synchronously,
 // so even four-direction sheet export retains a bounded memory footprint.
 let out=held.get(base);
 if(!out){out=canvas();held.set(base,out)}
 const c=out.getContext('2d');c.clearRect(0,0,256,256);c.save();
 if(expressive)gesture(c,r,u,rig);
 else switch(action){
 case 'walk':case 'run':stride(c,r,t,u,rig);break;
 case 'lock':door(c,r,t,u,rig);break;
 case 'sleep':case 'bed':sleeper(c,r,t,u,rig);break;
 case 'wake':{
  const cut=sweep(.48,.6,u);
  if(cut<1){c.save();c.globalAlpha*=1-cut;sleeper(c,r,t,1-sweep(.04,.52,u),rig);c.restore()}
  if(cut>0){c.save();c.globalAlpha*=cut;door(c,r,t,1-sweep(.53,.995,u),rig);c.restore()}
  break
 }
 case 'work':workBody(c,r,u,rig);break;
 case 'eat':case 'rest':case 'sip':case 'snack':dining(c,r,u,rig);break
 }
 c.restore();return out;
}
