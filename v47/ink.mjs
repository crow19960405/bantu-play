// Original painted cels projected in local, upright tile space. These four effects
// have 64 individual illustrations, no ping-pong or opacity crossfades.
const TAU=Math.PI*2,{sin,cos,PI,abs,pow,floor}=Math;
const plates=new Map();
export function usePlate(name,im){
 if(im?.width===768&&im?.height===768)plates.set(name,im)
}
if(typeof Image!=='undefined')for(const name of ['foam','flame','steam','lava']){
 const im=new Image();im.decoding='async';
 im.onload=()=>usePlate(name,im);
 im.src=new URL((name==='steam'||name==='lava'?'../v48/':'./')+name+'.webp',import.meta.url).href
}
function drop(c,x,y,rx,ry,color,rotation=0){
 c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,rotation,0,TAU);c.fill()
}
function glitter(c,x,y,r,col,tilt){
 c.beginPath();c.moveTo(x-r,y);c.quadraticCurveTo(x,y,x+tilt,y-r*1.6);
 c.quadraticCurveTo(x,y,x+r,y);c.quadraticCurveTo(x,y,x-tilt,y+r*1.6);
 c.quadraticCurveTo(x,y,x-r,y);c.fillStyle=col;c.fill()
}
export function drawCel(c,key,frame,x,y,w,h){
 const img=plates.get(key);if(!img)return false;
 const k=(floor(frame)%64+64)%64;
 c.drawImage(img,k%8*96,floor(k/8)*96,96,96,x-w/2,y-h*90/96,w,h);
 return true
}
function stroke(c,x,y,a,b,d,e,line,width){
 c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b,d,e);c.lineWidth=width;c.strokeStyle=line;c.stroke()
}
export function fire(c,x,y,w,t,phase=0){
 c.save();c.translate(x,y);c.scale(w,w);
 const clock=t*20+phase*64;
 const light=.5+.28*sin(clock*.76)+.22*cos(clock*1.41);
 const glow=c.createRadialGradient(0,-.28,0,0,-.28,.78);
 glow.addColorStop(0,'#ffcf70dd');glow.addColorStop(1,'#ff792100');
 c.globalAlpha=.56+.36*light;c.fillStyle=glow;c.fillRect(-.79,-1.06,1.58,1.58);
 c.globalAlpha=1;
 drawCel(c,'flame',clock,0,0,1.08,.99);
 for(let j=0;j<4;j++){
  const a=(clock/27+j*.271)%1,h=1-pow(1-a,1.72);
  const xx=sin(5*j+1)*.17+sin(5*a+4*j)*a*.12+.1*h*h;
  c.globalAlpha=sin(a*PI)*.88;
  drop(c,xx,-.22-.95*h,.014+.008*(1-h),.022+.045*(1-h),'#ffe39a',.28*cos(a*5+j))
 }
 c.restore()
}
export function splash(c,x,y,w,t,seed=0){
 c.save();c.translate(x,y);c.scale(w,w);
 const beat=t*28+seed*64,u=(beat/64)%1;
 for(let j=0;j<3;j++){
  const a=(u+j/3)%1;
  c.globalAlpha=.57*sin(a*PI);c.strokeStyle=j===1?'#f8ffe1':'#90e5da';c.lineWidth=.013;
  c.beginPath();c.ellipse(-.09*a,.02*a,.24+.39*a,.03+.053*a,0,.11,PI-.1);c.stroke()
 }
 c.globalAlpha=.89;drawCel(c,'foam',beat,0,0,1,.52);
 for(let j=0;j<7;j++){
  const u=(t*.92+seed+j*.618)%1,k=j%2?-1:1,spread=.32+.23*cos(j*1.7);
  const px=k*(.12+spread*u),py=-u*(1-u)*(.43+j*.107);
  c.globalAlpha=.84*sin(u*PI);drop(c,px,py,.009,.021,'#fffdf0',k*(.5-u)*2.2)
 }
 c.restore()
}
// Phase based on paddle travel. Small beads are shed from the ascending
// blade, then follow parabolic arcs into the wheel race.
export function mill(c,x,y,w,t,omega){
 c.save();c.translate(x,y);c.scale(w,w);
 const angle=t*omega;
 for(let j=0;j<12;j++){
  const a=angle+j*TAU/12,px=.436*cos(a),py=.436*sin(a);
  if(py>.18){
   c.globalAlpha=(py-.18)*1.82;stroke(c,px-.059,py,px,py+.016,px+.059,py,'#fff0c1',.014)
  }
  const u=(a-PI*.52+TAU)%TAU;
  if(u<.48){
   const q=u/.48;c.globalAlpha=sin(PI*q)*.81;
   drop(c,-.068-q*.35,.417-.275*q+.342*q*q,.013,.023,'#dcfff8',-.3+q*1.4)
  }
 }
 c.globalAlpha=1;splash(c,-.07,.474,.56,t,0);
 drop(c,0,0,.077,.075,'#573a29');drop(c,0,-.007,.054,.052,'#bf915c');
 drop(c,0,-.007,.039,.037,'#464042');drop(c,-.007,-.015,.017,.012,'#ffedbc');
 c.restore()
}
// The surface current transports dark crust; the fissures between the
// crustal plates close as their hot leading edge spreads.
export function magma(c,x,y,k,t,dx,dy){
 const u=(k*5.3+t*.34)%1,bend=.55*sin(5*k+t*.92),h=sin(PI*u);
 c.save();c.translate(x+.5+(u-.5)*dx,y+.5+(u-.5)*dy);c.rotate(Math.atan2(dy,dx)+bend);
 c.globalAlpha=.66*h;
 c.beginPath();c.moveTo(-.29,-.05);c.quadraticCurveTo(-.16,-.17,.02,-.108+.04*bend);
 c.lineTo(.23,-.048);c.lineTo(.13,.068);c.lineTo(-.13,.116);c.closePath();c.fillStyle='#62291c';c.fill();
 stroke(c,-.26,-.052,-.146,-.174,.013,-.11+.04*bend,'#ff8d27',.032);
 stroke(c,.023,-.103+.04*bend,.182,-.06,.225,-.047,'#ffe690',.016);
 if(k<.21){
  const v=(t*.68+k*12)%1;
  c.rotate(-Math.atan2(dy,dx)-bend);c.globalAlpha=h*sin(PI*v);
  if(plates.has('lava')){
   c.globalAlpha=h*.93;drawCel(c,'lava',t*9+k*64,0,.094,.64,.67)
  }else if(v<.62){
   drop(c,0,0,.046+v*.11,.028+v*.12,'#ffd080');
   drop(c,.015,.015,.031+v*.094,.018+v*.12,'#ec621b')
  }else{
   for(const s of [-1,1])drop(c,s*.38*(v-.58),-2.5*(v-.62)*(1-v),.027,.046,'#ffbc46',s*.63)
  }
 }
 c.restore()
}
export function eddy(c,x,y,k,t,vertical){
 const a=(k*13+t*.46)%1,s=sin(a*PI),q=2*a-1;
 const xx=x+(vertical?.25+.5*k:.5+.28*q),yy=y+(vertical?.5+.29*q:.24+.43*k);
 c.save();c.globalAlpha=s*.45;
 for(let j=0;j<2;j++){
  const w=(.131+.11*s)*(1-.38*j),h=.08*sin(t*2.6+k*8+j);
  const b=yy+.049*j;
  stroke(c,xx-w,b,xx-.02,b+h,xx+w,b-.012,j?'#90d5c6':'#f5fff2',j?.018:.026)
 }
 if(k<.13)glitter(c,xx+.09,yy-.04,.056*pow(s,5),'#fffede',.008);
 c.restore()
}
export function plume(c,x,y,t,seed,warm){
 // Successive eddies widen and advect away from the opening.
 c.save();c.translate(x,y);
 const painted=plates.has('steam');
 if(painted){
  c.globalAlpha=warm?.43:.34;
  drawCel(c,'steam',t*14+seed*64,0,.037,1.37,2.42)
 }
 for(let j=0;j<(painted?2:4);j++){
  const f=(t*.294+seed*.827+j/4)%1,phase=t*1.38+seed+f*5.6;
  const r=.075+.31*f,a=f*(.39+.25*sin(phase)),b=-.06-f*2.1;
  c.globalAlpha=(painted?.117:.25)*pow(sin(f*PI),.85)*(1-.6*f);
  c.fillStyle=warm?'#f9ead4':'#d7fffa';c.beginPath();c.moveTo(a-r*.4,b+r*.96);
  c.bezierCurveTo(a+r*.4,b+r*.18,a-r*1.52,b-r*.38,a-r*.32,b-r*.81);
  c.bezierCurveTo(a+r*.9,b-r*1.34,a+r*1.41,b+r*.27,a+r*.13,b+r*.43);
  c.quadraticCurveTo(a,b+r*.5,a-r*.4,b+r*.96);c.fill()
 }
 c.restore()
}
export function underwater(c,x,y,k,t){
 const phase=k*127+t*.92,rad=.09+.055*cos(phase);
 for(let i=0;i<3;i++){
  const u=(k*11+i*.336+t*.205)%1;
  const xx=x+.5+.25*sin(phase+u*5)+.19*cos(i*3),yy=y+.9-u*3.35;
  c.save();c.globalAlpha=.74*sin(PI*u);
  const r=rad*(.62+u*.4+i*.12);
  c.beginPath();c.ellipse(xx,yy,r,r*(1.05+sin(phase+i)*.09),0,0,TAU);
  c.strokeStyle='#caf4fe';c.lineWidth=.019;c.stroke();
  drop(c,xx-.29*r,yy-.44*r,.33*r,.18*r,'#ffffff',-.45);
  c.restore()
 }
}
export function foliage(c,x,y,w,h,wind,seed,kind,t=0){
 // Veined leaf tips are drawn over the moving crown with a pinned root.
 const kelp=kind===57||kind===89,accent=kelp?'#a6e4be':'#e4e583';
 c.save();c.translate(x,y);c.scale(w,h);
 for(let i=0;i<3;i++){
  const a=seed*27+i*2.14,base=.17*sin(a),reach=.36+.24*cos(a+1.4);
  const end=base+wind*(.43+.36*i)+.13*cos(a)+.047*sin(t*2.6+a);
  if(kind===8||kind===138||kind===139){
   c.save();c.translate(end,-reach-.027);c.rotate(.37*cos(t*1.7+a));
   c.globalAlpha=.77;const col=kind===139?'#ffe38b':i%2?'#ffeae7':'#efaaab';
   for(let z=0;z<5;z++){c.rotate(TAU/5);drop(c,0,-.034,.022,.029+.004*sin(z+t*3),col)}
   drop(c,0,0,.021,.023,'#ecb330');c.restore();continue
  }
  c.globalAlpha=.43;
  stroke(c,base,-.061,base,-reach*.64,end,-reach,kelp?'#286859':'#717525',.018);
  c.beginPath();c.moveTo(end,-reach);
  const side=i%2?-1:1;
  c.quadraticCurveTo(end+side*.13,-reach-.032,end+side*.09+wind*.36,-reach-.138);
  c.quadraticCurveTo(end,-reach-.11,end,-reach);c.fillStyle=accent;c.fill()
 }
 c.restore()
}
// Seasonal fall and the turn of each leaf are independent of the trunk.
// The same local coordinates are used by the player map and the room renderer.
const trees=new Set([3,4,5,17,18,48,109,113]);
function shed(c,id,t,k){
 const snow=id===48||id===113,red=id===5||id===18,cone=id===4;
 const palette=snow?['#f3fdff','#c6dee8']:red?['#d97431','#ffce6e']:cone?['#7a8d54','#adc471']:['#c2bc52','#e5df88'];
 for(let i=0;i<3;i++){
  const s=k*61+i*19.27,u=(t*(.208+.027*cos(s))+i/3+k)%1;
  const a=u*8+s,r=(snow?.009:.022)*(1+.27*cos(a));
  const px=.49+.294*sin(s)+u*(.103+.064*sin(a))+sin(a*1.6)*.036;
  const py=.16+.26*cos(s*.56)**2+u*.67-.045*sin(a*.95);
  c.save();c.translate(px,py);c.rotate(a+sin(a*.4));
  c.globalAlpha=.8*sin(PI*u);
  if(snow)drop(c,0,0,r,r*1.13,palette[i%2]);
  else{
   const b=.009*cos(a*2.17);
   c.beginPath();c.moveTo(-r,0);c.quadraticCurveTo(-.001,-.015+b,r,-.002);
   c.quadraticCurveTo(0,.011+b,-r,0);c.fillStyle=palette[i%2];c.fill();
   stroke(c,-r,0,0,b*.5,r,-.002,'#704724',.0024)
  }
  c.restore()
 }
}
function reef(c,id,t,k){
 for(let i=0;i<3;i++){
  const u=(t*.315+k+i*.333)%1,r=.008+u*.01,x=.5+.247*sin(i*7+k*16)+.04*cos(10*u+i),y=.67-.79*u;
  c.globalAlpha=.8*sin(PI*u);drop(c,x,y,r,r*1.13,'#b9fcff89');
  drop(c,x-r*.4,y-r*.46,.37*r,.29*r,'#fffffc')
 }
 // Two tiny fish pass in opposite directions just above the coral.
 for(let i=0;i<2;i++){
  const a=k*17+i*2.8+t*(1.19+i*.27),s=sin(a),b=cos(a),fin=sin(t*13.9+a);
  c.save();c.globalAlpha=.94;c.translate(.5+.37*s,.3+i*.16+.09*cos(2*a)+.021*sin(4*a));
  c.scale((b<0?-1:1)*(.29+.71*abs(b)),.82);c.rotate(-.28*sin(2*a));
  const col=i?'#ec9a46':'#53c5ca';
  c.beginPath();c.moveTo(-.029,0);c.lineTo(-.072-fin*.007,.031+fin*.013);
  c.quadraticCurveTo(-.058,fin*.019,-.072-fin*.007,-.032+fin*.013);c.closePath();c.fillStyle=col;c.fill();
  drop(c,0,0,.051,.028,col);drop(c,.007,.008,.034,.012,'#ffefb5');
  drop(c,.028,-.007,.006,.007,'#253a47');drop(c,-.016,.008,.01,.014,'#fff4c0',.71*fin);
  c.restore()
 }
}
function cascade(c,t,k,hot){
 for(let i=0;i<9;i++){
  const f=(k+t*(.73+i*.044)+i*.618)%1,z=f*f,h=.031+z*.14;
  const x=.29+i*.056+.017*sin(i*9+z*3),y=.12+.68*z;
  c.globalAlpha=(hot?.87:.66)*sin(PI*f);
  stroke(c,x,y,x+.011*cos(i),y+h*.44,x-.009,y+h,hot?'#ffac34':'#d6fcff',hot?.019:.012);
  drop(c,x-.009,y+h,.008,h*.11,hot?'#ffe780':'#f2ffff')
 }
 c.globalAlpha=hot?.82:.59;
 if(hot){drawCel(c,'lava',t*10+k*64,.43,.872,.42,.39)}
 else{drawCel(c,'foam',t*20+k*64,.52,.925,.57,.29)}
}
function sigil(c,id,t,k){
 const flat=id===116||id===143,portal=id===91,w=flat?.39:portal?.15:.124;
 c.save();c.translate(.5,id===143?.62:flat?.49:portal?.54:.395);c.scale(w,flat?w*.58:w*1.28);
 if(id===143){
  for(let i=0;i<2;i++){
   const u=(k+t*.43+i*.5)%1;c.globalAlpha=.63*sin(u*PI);
   c.strokeStyle='#c3f4eb';c.lineWidth=.027;c.beginPath();
   c.ellipse(0,.03,.58+u*.85,.38+u*.64,0,.2+u*.51,PI-.31);c.stroke()
  }
 }else{
  c.rotate(flat?t*.48:0);
  for(let i=0;i<7;i++){
   const a=i*TAU/7+(flat?0:t*.72),r=.71+.18*sin(a*3+t*.93),q=(.5+.5*cos(t*2.2+i*2.4));
   c.globalAlpha=.17+.68*q;
   glitter(c,cos(a)*r,sin(a)*r,.039+q*.08,portal?'#c6feff':'#fff2a5',.021*sin(a*3))
  }
 }
 c.restore()
}
export const accents=[[48,'雪松落雪'],[50,'冰瀑'],[52,'火山岩流'],[56,'珊瑚魚群'],[88,'礁魚'],[91,'水晶門'],[109,'果樹飛葉'],[113,'霜松'],[115,'神壇'],[116,'石刻陣'],[121,'壁爐'],[143,'睡蓮'],[160,'村落祠堂'],[161,'礦車寶石']];
export const casts=new Set([...trees,...accents.map(([i])=>i),12,25,27,28,53,54,84,90,94,114,162,172,176]);
export function place(c,id,cx,foot,w,h,t,seed){
 c.save();c.translate(cx-w/2,foot-h);c.scale(w,h);
 const a=seed*49+t*2.15;
 if(trees.has(id))shed(c,id,t,seed);
 else if(id===56||id===88)reef(c,id,t,seed);
 else if(id===50||id===52)cascade(c,t,seed,id===52);
 else if(id===91||id===115||id===116||id===143||id===160)sigil(c,id,t,seed);
 else if(id===121)fire(c,.746,.807,.175,t,seed);
 else if(id===84||id===114||id===172){
  const [y,W]=id===84?[.60,.269]:id===114?[.912,.181]:[.702,.153];
  fire(c,.502,y,W,t,seed)
 }else if(id===176){
  for(const m of [-1,1]){
   for(let i=0;i<8;i++){
    let u=(t*.93+i/8)%1,b=.607+.145*u*u;
    c.globalAlpha=.6*sin(PI*u);drop(c,.5+m*(.145+.046*u),b,.009,.022,'#fffdeb',m*-.17)
   }
   c.globalAlpha=1;splash(c,.5+m*.19,.749,.205,t,.32+m*.24)
  }
 }else if(id===54||id===162){
  if(id===54){c.save();c.translate(.49,.48);c.scale(.36,.36);plume(c,0,0,t,seed,false);c.restore();splash(c,.59,.55,.235,t,seed)}
  else {
   for(let i=0;i<2;i++){
    const u=(t*.52+i*.5)%1;
    c.globalAlpha=.62*sin(PI*u);
    stroke(c,.42-u*.42,.948-.044*u,.5,.978+u*.14,.58+.42*u,.938-.044*u,'#f5f9e4',.017)
   }
  }
 }else if(id===27||id===28||id===90||id===161){
  for(let i=0;i<3;i++){
   const u=sin(a*1.16+i*2.094)*.5+.5;
   c.globalAlpha=u*u*.8;
   glitter(c,.48+.24*cos(seed*54+i*2.1),id===161?.16+.056*sin(i):.41+.22*sin(seed*9+i*2.6),.02+.037*u,id===27?'#ffe5ff':'#dbfffd',.009*sin(a))
  }
 }else if(id===53){
  for(let i=0;i<3;i++){
   const u=(seed+t*.49+i*.333)%1;
   c.globalAlpha=.72*sin(PI*u);drop(c,.4+sin(i*4+u)*.1,.52-.6*u,.007,.016,'#ffc567',u-.5)
  }
 }else if(id===12||id===25||id===94){
  const L=id===94?.117:.49,T=id===94?.335:.39;
  const p=.5+.27*sin(a)+.16*cos(a*2.72);
  const grad=c.createRadialGradient(L,T,0,L,T,.14+p*.05);
  grad.addColorStop(0,'#ffed91aa');grad.addColorStop(1,'#ffae4500');
  c.fillStyle=grad;c.fillRect(L-.25,T-.25,.5,.5);
  glitter(c,L,T,.022+.022*p,'#fff5d0',.011*cos(a))
 }
 c.restore()
}
