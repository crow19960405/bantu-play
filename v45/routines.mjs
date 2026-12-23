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
 if(!frames?.length){
  const im=local(base,t,action,d,id,rig);
  cropPose(c,im,128,6,248);return
 }
 const im=frames[Math.floor(u*frames.length)%frames.length],accent=rig?.pose?.(action,id,u,d);
 const side=d===1?-1:d===3?1:0,lead=side||1;
 const w=256*im.width/im.height;
 c.save();c.translate(128,249);c.scale(.92,.92);c.translate(-128,-254);
 const hip=195,neck=(faces[id]?.[2]??38)+23;
 function slice(x,y,W,H){
  c.save();c.beginPath();c.rect(x,y,W,H);c.clip();c.drawImage(im,128-w/2,0,w,256);c.restore()
 }
 const rise=s*s*(run?7.5:4.5);
 for(let i=0;i<2;i++){
  const foot=i?1:-1,px=128+foot*12,step=foot*co;
  const off=step*(side?5:1.6),lift=Math.max(0,foot*s)*(run?12:7.5);
  c.save();c.translate(px+off*lead,hip-rise*.55);c.rotate(.13*lead*step);
  c.translate(-px,-hip);slice(i*128,hip-6,128,36);c.restore();
  c.save();c.translate(px+off*lead*1.75,hip+22-lift*.48);c.rotate(.1*lead*step+lift*.012);
  c.translate(-px,-hip-22-lift*.52);slice(i*128,hip+15,128,49);c.restore()
 }
 c.save();c.translate(128+co*1.2,hip-rise);c.rotate(co*.018+side*(run?.038:.01));
 c.translate(-128,-hip);slice(0,neck-2,256,hip-neck+7);
 if(accent)rig.tailoring(c,id,d,action,u,accent);
 c.translate(128,neck);c.rotate(-s*.021);c.translate(-128,-neck);slice(0,0,256,neck+2);if(accent)rig.faceMotion(c,id,d,action,u,accent);c.restore();c.restore()
}
function door(c,r,t,u,rig){
 const {base,dir:d,role:id}=r,closing=sweep(.08,.69,u),latched=sweep(.67,.90,u);
 const flip=d===1?-1:1;
 const [, ,sleeve,trim]=rig.vocation?.[id]||[0,0,'#805737','#dba968'];
 c.save();c.translate(128,0);c.scale(flip,1);
 panel(c,-78,13,156,221,13,wash(c,13,220,'#674830','#2e2b2a','#403025'),walnut);
 for(const x of [-78,62]){
  panel(c,x,10,16,229,4,wash(c,10,230,'#ac6b36','#d49550','#8c5632'),walnut);
  stroke(c,x+4,17,x+4,235,1.7,'#f2c177');
  for(const y of [21,205])plank(c,x-3,y,22,13)
 }
 plank(c,-84,8,168,15);plank(c,-87,230,174,15);
 c.save();c.beginPath();c.rect(-62,23,124,207);c.clip();
 c.scale(flip,1);const body=local(base,t,'focus',d,id,rig);cropPose(c,body,0,34,196);
 // Curl the near hand around the inner handle, then withdraw it
 // behind the moving edge before the outside bolt is engaged.
 c.scale(flip,1);
 const edge=-62+124*Math.cos((1-closing)*1.5),reach=1-sweep(.38,.83,closing);
 const x=mix(-15,edge+2,reach),y=146+Math.sin(u*TAU)*4;
 if(reach>0){
  c.globalAlpha*=reach;
  stroke(c,-20,116,x+4,y,16,walnut);stroke(c,-20,116,x+4,y,13,sleeve);
  stroke(c,x+3,y-6,x+8,y,4,trim);
  for(let i=0;i<3;i++)stroke(c,x+3,y+3*i,x-2+i*.5,y-1+3*i,3,'#e7b27d')
 }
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
function eyelids(c,id,d,closed){
 if(d!==0||closed<=0||[98,103,134].includes(id))return;
 const [a,b,y]=faces[id]??faces[96],tone=[97,101,102,126,130,131].includes(id)?'#e7aa7b':'#f4c39b';
 c.save();c.globalAlpha*=closed;
 for(const x of [a,b]){
  const w=Math.max(3.4,(b-a)*.23);
  oval(c,x,y,w,1.1*w,tone);
  c.beginPath();c.moveTo(x-w*.8,y);c.quadraticCurveTo(x,y+2.7,x+w*.8,y);
  c.strokeStyle='#653c2c';c.lineWidth=1.6;c.stroke()
 }
 c.restore()
}
function restContour(c,id,d){
 if(d!==0)return;
 const mask={
  102:[76,166,147],126:[105,177,176],128:[99,181,176],130:[76,169,153],131:[69,165,151],135:[82,174,168]
 }[id];
 if(!mask)return;
 const [x,R,b]=mask;
 c.beginPath();c.moveTo(x,0);c.lineTo(R,0);c.lineTo(b,68);c.lineTo(R,92);c.lineTo(252,156);c.lineTo(252,256);c.lineTo(0,256);c.lineTo(0,138);c.lineTo(x,66);c.closePath();c.clip()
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
 const center=128+seat*(1-slide)*67,top=30+settle*8;
 const h=mix(206,190,settle);
 const im=local(base,t,'idle',d,id,rig);
 c.save();c.translate(center,top);c.scale(h/256,h/256);c.translate(-128,0);
 // Leave the guard's pike and the fisherman's catch outside the pillow.
 // Clip these silhouettes only against their own measured registrations.
 restContour(c,id,d);
 const hip=169;
 c.save();c.translate(128,hip);c.rotate(seat*chirp(slide)*.35);c.translate(-128,-hip);
 c.beginPath();c.rect(-5,hip-3,266,95);c.clip();cropPose(c,im,128,0,256);c.restore();
 c.save();c.translate(128,115);c.rotate(-seat*.095*chirp(settle));c.translate(-128,-115);
 c.beginPath();c.rect(-5,0,266,hip+1);c.clip();cropPose(c,im,128,0,256);
 eyelids(c,id,d,sweep(.5,.81,a));c.restore();c.restore();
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
  for(const side of [-1,1]){
   const x=128+side*(32-8*tuck+1.6*Math.sin(t*TAU/4+side)),y=quilt+3+side*breathe*.8;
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
function table(c,r,t,u,rig){
 const {base,dir:d,role:id,tool,action}=r,tea=action==='rest';
 const side=d===1?-1:d===3?1:0,hand=side||1;
 const face=faces[id]??faces[96],mouthX=side?128+side*24:(face[0]+face[1])*.5;
 const mouthY=(face[2]+(id===183?17:12))*.81+27;
 const lift=sweep(.12,.44,u)*(1-sweep(.55,.91,u));
 const front=d!==2,seat=128-hand*17;
 const raised=lift*(tea?1:.98);
 const [,,fabric,thread]=rig.vocation?.[id]||[0,0,'#8d633e','#e4c386'];
 panel(c,seat-41,77,82,130,12,'#925934',walnut);
 for(let j=0;j<3;j++)plank(c,seat-39,85+j*19,78,13);
 const im=local(base,t,'idle',d,id,rig);
 c.save();c.translate(seat,29);
 // A seated figure has the shins hidden by the front rail. The neck and head
 // dip independently as the spoon or tea cup reaches the mouth.
 const neck=face[2]+23;
 c.scale(.81,.81);c.translate(-128,0);
 const wide=id===97||id===131||id===126,armSpan=side?0:wide?40:30;
 c.save();c.beginPath();c.rect(0,neck-3,256,front?(side?25:14):159);c.clip();cropPose(c,im,128,0,256);c.restore();
 if(front){
  // Apron and upper sleeves replace the folded arms baked into the standing
  // illustration. Each hand is now connected to a shoulder and elbow.
  const span=side?23:wide?45:33;
  panel(c,128-span,neck+9,span*2,100,10,wash(c,neck+9,90,fabric,thread,fabric),walnut);
  // Register the original neckline, buttons and woven center panel below the
  // chin. Hide the folded hands in the source under the lower apron.
  c.save();c.beginPath();c.roundRect(130-span,neck+6,span*2-4,Math.min(43,(rig.vocation?.[id]?.[1]??113)-neck-13),7);c.clip();
  cropPose(c,im,128,0,256);c.restore();
  for(const s of [-1,1]){
   stroke(c,128+s*span*.56,neck+7,128+s*span*.7,neck+36,7,'#72462b');
   stroke(c,128+s*span*.56,neck+7,128+s*span*.7,neck+36,3,'#be8e62');
   pin(c,128+s*span*.7,neck+36,3)
  }
  stroke(c,128-span+5,neck+43,128+span-5,neck+43,1,'#e5bc84');
 }
 c.save();c.translate(128,neck);c.rotate(.07*lift*hand);c.translate(-128,-neck+lift*2);
 restContour(c,id,d);c.beginPath();c.rect(0,-12,256,neck+14);c.clip();cropPose(c,im,128,0,256);
 if(tea)eyelids(c,id,d,lift);c.restore();c.restore();
 const seatY=-13;
 const skin=[97,101,102,126,130,131].includes(id)?'#d99c68':'#efbf91';
 const shoulderY=29+(neck+18)*.81;
 const elbowX=(side?14:38+7*lift)+Math.sin(u*TAU)*2.7,elbowY=119+7*lift+Math.cos(u*TAU)*2.35;
 function sleeve(x,y,X,Y){
  stroke(c,x,y,X,Y,24,'#6e452e');stroke(c,x,y,X,Y,21,fabric);
  stroke(c,x-3,y-3,X-3,Y-5,10,thread);
  for(let j=0;j<3;j++)stroke(c,X-6,Y-12-j*4,X+5,Y-7-j*4,1.65,'#62412883');
  stroke(c,x-4,y-2,X-4,Y-7,2.2,'#fff2d4');
  stroke(c,X-9,Y+2,X+9,Y+2,8,'#ae8358');stroke(c,X-9,Y,X+9,Y,5,'#eed0a1')
 }
 if(front){
  if(!side){
   sleeve(seat-armSpan,shoulderY,seat-armSpan-4,121);
   stroke(c,seat-armSpan-4,124,seat-20,143,17,'#815534');
   stroke(c,seat-armSpan-4,124,seat-20,143,14,skin)
  }
  sleeve(seat+armSpan*hand,shoulderY,seat+elbowX*hand,elbowY);
 }
 c.save();c.translate(0,seatY);
 for(const x of [46,198])plank(c,x,183,11,61-seatY);
 panel(c,45,186,167,32,4,wash(c,186,32,'#a56740','#6b422c'),walnut);
 panel(c,33,147,190,54,9,wash(c,147,54,'#f1c98c','#b67642'),'#7c4c32');
 for(let i=0;i<5;i++){
  stroke(c,39,155+9*i,217,155+9*i,1,'#a6673e');
  stroke(c,39,156+9*i,217,156+9*i,.75,'#f7d796')
 }
 plank(c,28,193,200,14);
 for(const x of [42,214])pin(c,x,200);
 c.save();c.translate(seat,0);c.scale(hand,1);
 panel(c,-40,156,110,38,6,'#ead7a6','#956848',1.4);
 const guest=-48;
 if(!tea)drawTool(c,tool,guest,188,58);
 else {
  oval(c,guest,176,24,7,'#fff0bd','#9a6d3d');
  for(const x of [-8,8]){oval(c,guest+x,170,9,6,'#e2a954','#7b5029');oval(c,guest+x,168,6,3.2,'#efc176')}
 }
 if(!tea){
  panel(c,10,162,57,23,11,wash(c,162,23,'#f9f1d9','#b9cfbc','#6b978d'),'#5a644f');
  oval(c,38,162,29,9,'#fff2d2','#685844');oval(c,38,163,24,6,'#d78e3d');
  for(const [x,y,z]of [[32,162,'#efd49a'],[20,162,'#76984c'],[47,164,'#708c40'],[38,160,'#d76b36']])oval(c,x,y,4,2,z);
  stroke(c,16,174,60,174,1.5,'#f1d288');steam(c,34,153,u)
 }else oval(c,38,176,23,7,'#fff0bf','#a37543');
 // Elbow drives the wrist; the utensil tip follows a separate curved path.
 const tipX=mix(38,(mouthX-128)*hand+4,raised)+Math.sin(raised*Math.PI)*19;
 const tipY=mix(162,mouthY+3-seatY,raised)-Math.sin(Math.PI*raised)*8;
 const wristX=tipX+(tea?16:22),wristY=tipY+(tea?6:-8+lift*23);
 if(front){
  stroke(c,elbowX,elbowY-seatY,wristX,wristY,14,'#704734');
  stroke(c,elbowX,elbowY-seatY,wristX,wristY,11,skin);
  stroke(c,elbowX-1,elbowY-seatY-3,wristX-1,wristY-2,2.3,'#ffe5b6');
  if(tea){
   if(tool?.width)drawTool(c,tool,tipX+7,tipY+17,35);
   else panel(c,tipX,tipY-2,18,18,6,'#709383','#3d664c');
   steam(c,tipX+5,tipY-10,u)
  }else{
   stroke(c,wristX+4,wristY+(wristY-tipY)*.2,tipX,tipY,4.8,'#654328');
   stroke(c,wristX+3,wristY+(wristY-tipY)*.2,tipX,tipY-1,2.3,'#ebbc72');
   oval(c,tipX,tipY,7,3.3,'#c48b4a','#754b26');if(u<.45)oval(c,tipX,tipY-2,5,2.8,'#ffd38c')
  }
  oval(c,wristX,wristY,7.3,7.1,skin,'#84513b');
  const curl=lift*1.5+Math.sin(u*TAU)*.55;
  stroke(c,wristX-3,wristY-4,wristX-7+curl,wristY+2,5,'#915336');
  stroke(c,wristX-3,wristY-4,wristX-7+curl,wristY+2,3.4,skin);
  for(let k=0;k<3;k++)stroke(c,wristX+4,wristY-3+k*3,wristX+1,wristY-4+k*3,1.2,'#b4754e')
 }else{
  if(tea)drawTool(c,tool,37,180,33);
  steam(c,34,155,u);stroke(c,53,158,66,144+9*lift,3,'#785138')
 }
 c.restore();c.restore()
}
// The smith and the guide have spare painted poses. Borrow their separately
// visible cuffs, forearms and chest, keeping the standing boots anchored.
const registered=new WeakMap();
function plate(image){
 if(!image)return null;
 if(registered.has(image))return registered.get(image);
 const result=canvas(),ctx=result.getContext('2d');
 cropPose(ctx,image,128,0,256);registered.set(image,result);return result
}
function cut(c,im,x,y,w,h){
 c.drawImage(im,x,y,w,h,x,y,w,h)
}
function limb(c,donor,shoulder,elbow,wrist,smith,side){
 const im=donor?.image;
 const [X,Y]=shoulder,[x,y]=elbow,[a,b]=wrist;
 const ink=smith?'#63402a':'#524331',skin=smith?'#da9c67':'#e7b080';
 function segment(x,y,u,v,r,top,bottom){
  stroke(c,x,y,u,v,r*2+2,ink);
  const g=c.createLinearGradient(x,y,u,v);g.addColorStop(0,top);g.addColorStop(.55,bottom);g.addColorStop(1,top);
  stroke(c,x,y,u,v,r*2,g)
 }
 const upper=smith?12:7.5,lower=smith?9.5:5.2;
 segment(X,Y,x,y,upper,smith?'#cdad86':'#4a4935',smith?'#f7e1bf':'#787052');
 segment(x,y,a,b,lower,skin,smith?'#ffc78c':'#ffdab0');
 if(im){
  const source=donor.source;
  const mirror=donor.mirror??(side>0);
  function bone(x1,y1,x2,y2,u,v,U,V,r,extra=0){
   const len=Math.hypot(U-u,V-v),dy=Math.hypot(y2-y1,x2-x1);
   c.save();c.translate(u,v);c.rotate(Math.atan2(V-v,U-u)-Math.PI/2);
   if(mirror)c.scale(-1,1);
   c.beginPath();c.roundRect(-r,-r*.8,r*2,len+r*1.5+extra,r);c.clip();
   c.scale(1,len/dy);c.rotate(Math.PI/2-Math.atan2(y2-y1,x2-x1));c.drawImage(im,-x1,-y1);c.restore()
  }
  const [sx,sy,ex,ey,wx,wy]=source;
  bone(sx,sy,ex,ey,X,Y,x,y,upper+1);
  bone(ex,ey,wx,wy,x,y,a,b,lower+1.1,2)
 }else{
  stroke(c,a,b,a+.2,b,lower*2+1,skin)
 }
}
function tableTop(c,r,u,x){
 const y=164;
 for(const dx of [-64,55])plank(c,x+dx,y+21,10,62);
 panel(c,x-71,y+22,142,21,4,wash(c,y+22,21,'#c68e51','#845438'),walnut);
 panel(c,x-75,y-12,150,48,7,wash(c,y-12,48,'#ecc689','#b67642'),walnut);
 for(let i=0;i<4;i++)stroke(c,x-70,y-4+i*10,x+70,y-4+i*10,.85,'#965533');
 plank(c,x-77,y+29,154,11);pin(c,x-65,y+34,2.8);pin(c,x+65,y+34,2.8);
 panel(c,x-20,y-6,80,28,5,'#f4dfb7','#b67f58',1);
 if(r.action==='eat')drawTool(c,r.tool,x+44,y+19,55);
 else{
  oval(c,x+41,y+15,17,6,'#f4edc5','#986238');
  for(let i=0;i<3;i++)oval(c,x+33+i*7,y+11-i,6,4,'#ca974c','#8e5935')
 }
 oval(c,x-10,y+13,24,7,'#f4efda','#987753');
 panel(c,x-30,y,40,17,8,wash(c,y,19,'#f0ebce','#96bbad','#5d8b80'),'#536747');
 oval(c,x-10,y,21,6,'#f9ebce','#86613e');oval(c,x-10,y,18,4.2,'#da933a');
 for(const j of [-7,1,7])oval(c,x-10+j,y+Math.sin(j)*2,3,1.6,j<0?'#828f4a':'#f6d38e');
 steam(c,x-14,y-7,u)
}
function grip(c,x,y,smith){
 const w=smith?9.4:5.8;
 oval(c,x,y,w,w*.91,smith?'#c88c5d':'#edb58d','#77462d');
 oval(c,x-.7,y-1,w*.88,w*.74,smith?'#e6ad78':'#ffd3a5');
 for(let i=-1;i<=1;i++)stroke(c,x+w*.74,y+i*w*.37,x+w*.22,y-.9+i*w*.37,1,'#a56b4c')
}
function artisan(c,r,t,u,rig){
 const {base,role:id,action:a,dir:d,frames,tool}=r;
 const smith=id===97,far=d===2,side=d===1?-1:d===3?1:0;
 const work=a==='work',meal=a==='eat'||a==='rest',tea=a==='rest'||a==='sip',snack=a==='snack'||a==='sip';
 const feeding=snack||meal,active=work||feeding,raised=sweep(.09,.42,u)*(1-sweep(.58,.92,u));
 const strike=sweep(.31,.46,u)*(1-sweep(.52,.94,u));
 const q=u*TAU,pulse=chirp(u),sway=Math.sin(q);
 const nod=work?(smith?strike:chirp(2*u)*.56+.4):feeding?raised:a==='talk'?chirp(u*2):pulse;
 const body=plate(base),donor=smith&&frames?.[0]&&frames[0]!==base?plate(frames[0]):null;
 const hand=side||-1;
 const seatX=side?128+side*27:128,desk=far?172:128+hand*(side?39:14);
 function prop(){
  if(meal)tableTop(c,r,u,seatX);
  else if(work){
   const width=smith?90:130;
   oval(c,desk,247,width*.42,5,'#412e244d');drawTool(c,tool,desk,248,width)
  }
 }
 if(far){
  c.save();c.translate(0,-29+Math.sin(q)*.7);prop();c.restore()
 }
 const chestY=smith?54:78,shoulderY=smith?72:101;
 const lift=1.25*Math.sin(q+.3)+(active?nod*2.5:0);
 if(meal&&!far){
  panel(c,84,83,88,130,9,'#885731','#653a25');plank(c,82,83,92,14)
 }
 c.save();
 if(meal&&!far){c.beginPath();c.rect(0,0,256,179);c.clip()}
 if(!meal||far)cut(c,body,0,smith?111:169,256,smith?145:87);
 const lean=(work&&smith?.048*strike:feeding?.027*raised:.016*sway)*(side||1);
 c.translate(128,132);c.rotate(lean);c.translate(-128,-132+lift);
 if(d===0&&smith&&donor){
  cut(c,donor,98,53,65,62);
  cut(c,donor,89,52,81,22);
  // The collar belongs to the upright base pose, not the stepping boots.
  cut(c,body,103,45,53,27)
 }else if(d===0&&!smith){
  // Preserve the intact apron under both independently moving sleeves.
  cut(c,body,99,75,58,98);cut(c,body,91,77,74,34);
  c.save();c.beginPath();c.moveTo(97,101);c.lineTo(159,101);
  c.lineTo(165,158);c.lineTo(176,171);c.lineTo(80,171);c.lineTo(92,158);c.closePath();c.clip();
  cut(c,body,81,100,94,76);c.restore()
 }else if(side){
  // Profile artwork retains the coat and the far sleeve. The near sleeve is
  // separate so that a cup, hammer, or quill can be raised to eye level.
  const x=smith?(side===1?82:99):(side===1?100:96),width=smith?74:67;
  cut(c,body,x,chestY-5,width,(smith?118:175)-chestY+5);
  if(!smith){
   cut(c,body,side===1?78:138,74,38,69);
   if(frames?.[0])cut(c,plate(frames[0]),side===1?106:107,126,37,39)
  }
 }else cut(c,body,0,chestY-7,256,(smith?116:173)-chestY+7);
 c.save();c.translate(128,chestY);c.rotate((hand*(active?.085:.045)*nod)+sway*.016);c.translate(-128,-chestY+nod*1.5);
 cut(c,body,0,0,256,chestY+6);
 const mood=rig.pose?.(a,id,u,d);
 if(mood)rig.faceMotion(c,id,d,a,u,mood);
 const closed=Math.max(0,1-Math.abs(u-.72)*22);
 eyelids(c,id,d,Math.max(closed,feeding?raised*.94:a==='happy'?pulse:0));
 if(!smith&&!d&&['talk','greet','happy'].includes(a)){
  oval(c,127,69,4,.6+(a==='talk'?chirp(3*u):pulse)*2.1,'#914e39');
 }
 c.restore();c.restore();
 if(far){
  // From behind the work surface the upper arms mostly occlude the hands.
  // Keep the reach and tool motion visible on the right, behind the sleeve.
  if(work){
   if(smith){
    const fx=176-6*strike,fy=122+18*strike;
    stroke(c,174,94,fx,fy,15,'#784632');stroke(c,173,94,fx,fy,11,'#db9d69');
    stroke(c,fx,fy,fx+19,fy-17+31*strike,5,'#794c2e');
    panel(c,fx+12,fy-24+31*strike,12,15,2,'#8e827a',walnut);grip(c,fx,fy,true)
   }else{
    stroke(c,173+5*sway,135,182+7*sway,114,2.4,'#59391e');
    stroke(c,180+7*sway,121,185+7*sway,109,4.4,'#fbe1ae')
   }
  }
  return
 }
 prop();
 const sx=128+hand*(side?0:smith?38:31),sy=shoulderY+lift;
 let wx,wy,ex,ey;
 const donorArm=side?{
  image:frames?.[smith?1:0]?plate(frames[smith?1:0]):null,
  mirror:false,
  source:smith?(side===1?[113,73,142,104,179,119]:[138,72,116,104,78,118]):
    (side===1?[109,100,105,126,90,151]:[138,99,156,126,171,150])
 }:{image:smith?donor:body,source:smith?[82,66,77,97,80,140]:[100,97,90,126,82,155]};
 if(work&&smith){
  const target=desk,tipY=184;
  const angle=mix(-1.74,side?1.34:.77,strike),h=mix(87,tipY-(side?45:35),strike);
  wx=mix(128+hand*(side?45:65),target+hand*(side?12:29),strike);
  wy=h;
  ex=sx+hand*(21+8*strike);ey=sy+29+16*strike;

  limb(c,donorArm,[sx,sy],[ex,ey],[wx,wy],true,hand);
  c.save();c.translate(wx,wy);c.scale(-hand,1);c.rotate(angle);
  stroke(c,-9,0,44,0,7,'#542f21');stroke(c,-8,0,44,0,4,'#ba7940');stroke(c,-2,-1,39,-1,1,'#eabd80');
  panel(c,35,-15,16,29,3,wash(c,-15,29,'#d0c6b7','#564b4c','#88796b'),'#46332e');
  stroke(c,38,-12,48,-12,2,'#f5deb0');c.restore();
  grip(c,wx,wy,true);
  const z=(u-.445)/.32;
  if(z>0&&z<1){
   c.save();c.globalAlpha*=1-z;
   glow(c,target,tipY,37,.8);
   for(let j=0;j<8;j++){
    const dx=Math.cos(j*.42)*z*47,dy=-Math.sin(j*.42)*z*64+z*z*28;
    stroke(c,target+dx,tipY+dy,target+dx*.87,tipY+dy*.84,1.85,'#ffdd75')
   }
   c.restore()
  }
 }else if(work){
  const writeX=desk+6*Math.sin(3*q)+9*sway,writeY=158+Math.sin(4*q)*2;
  wx=writeX+hand*(side?-8:14);wy=writeY-15;
  ex=sx+hand*14;ey=sy+27;
  limb(c,donorArm,[sx,sy],[ex,ey],[wx,wy],false,hand);
  stroke(c,writeX,writeY,wx+hand*(side?-8:15),wy-20,2.6,'#643d23');
  c.save();c.translate(wx+hand*(side?-1:5),wy-5);c.rotate((side?-1:1)*hand*.53+.13*sway);
  oval(c,0,-10,3.8,12,'#fff2d0','#996839');stroke(c,0,-17,0,3,1,'#9c764a');c.restore();
  grip(c,wx,wy,false)
 }else if(feeding){
  const mouthX=side?128+side*(smith?22:29):128;
  const mouthY=(smith?42:69)+lift;
  const tipX=mix(meal?seatX-10:sx+hand*4,mouthX+hand*3,raised)+hand*13*Math.sin(raised*Math.PI);
  const tipY=mix(meal?162:137,mouthY+3,raised)-Math.sin(raised*Math.PI)*5;
  wx=tipX+hand*(tea||snack?11:18);wy=tipY+(snack?9:mix(-10,14,raised));
  ex=sx+hand*(18+raised*9);ey=sy+30-17*raised;
  limb(c,donorArm,[sx,sy],[ex,ey],[wx,wy],smith,hand);
  if(tea){
   drawTool(c,tool,tipX,tipY+21,30);steam(c,tipX-3,tipY,u)
  }else if(snack){
   oval(c,tipX,tipY,11,7.5,'#d0914a','#693b20');oval(c,tipX,tipY-2,10,4.5,'#eeb967');
   for(let j=-1;j<=1;j++)stroke(c,tipX-2+j*5,tipY,tipX+j*5,tipY-4,1.6,'#fff0bb')
  }else{
   stroke(c,tipX,tipY,wx,wy,4.5,'#613c24');stroke(c,tipX,tipY-1,wx,wy-1,2,'#cf9d63');
   oval(c,tipX,tipY,6,3,'#b98b50','#745032');if(u<.43)oval(c,tipX,tipY-2,4.5,1.8,'#e8b564')
  }
  grip(c,wx,wy,smith)
 }else{
  const wave=a==='talk'?.45+.32*chirp(2*u):a==='idle'?.05+.03*sway:pulse;
  ex=sx+hand*(10+19*wave);ey=sy+29-10*wave;
  wx=ex+hand*(4+12*wave+Math.sin(q*3)*wave*7);wy=ey+(smith?34:28)-wave*(smith?61:54);
  limb(c,donorArm,[sx,sy],[ex,ey],[wx,wy],smith,hand)
 }
 if(!side){
  const k=128-hand*(smith?38:31),helping=meal||work;
  const ax=helping?128-hand*(smith?27:22):k-hand*(4+3*sway);
  const ay=helping?(smith?137:148)+sway*2:sy+(smith?66:55)-sway*2;
  limb(c,donorArm,[k,sy],[k-hand*11,sy+31],[ax,ay],smith,-hand);
  if(work&&smith){
   for(const off of [-3,3])stroke(c,ax+off,ay,desk+12+off,179,3.2,'#463b38');
   grip(c,ax,ay,true)
  }
 }
}

const held=new WeakMap();
export function routineFrame(input,time=0,rig=globalThis.BantuNpcArt){
 const r={...input,dir:+input.dir||0,role:+input.role||96}, {base,action,dir,role}=r;
 if(!base?.width||typeof document==='undefined')return base;
 const duration=routineDuration(action)??rig?.duration?.(action)??2;
 const t=((time%duration)+duration)%duration,u=t/duration;
 const featured=(role===97||role===183)&&['work','eat','rest','snack','sip','greet','talk','happy'].includes(action);
 if(!featured&&!['work','walk','run','lock','bed','sleep','wake','eat','rest'].includes(action))return local(base,t,action,dir,role,rig);
 if(!featured&&action==='work')return local(base,t,action,dir,role,rig);
 // Reuse a private scratch surface per base. Consumers draw synchronously,
 // so even four-direction sheet export retains a bounded memory footprint.
 let out=held.get(base);
 if(!out){out=canvas();held.set(base,out)}
 const c=out.getContext('2d');c.clearRect(0,0,256,256);c.save();
 if(featured)artisan(c,r,t,u,rig);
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
 case 'eat':case 'rest':table(c,r,t,u,rig);break
 }
 c.restore();return out;
}
