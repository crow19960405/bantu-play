// V52.0.2. Distances below are in the 256-unit resident registration space.
const {sin,cos,PI,min,max}=Math,TAU=2*PI;
const ease=t=>{t=min(1,max(0,t));return t*t*(3-2*t)};
const ramp=(a,b,t)=>ease((t-a)/(b-a));
const moving=a=>a==='walk'||a==='run';
export const turnSeconds=.34;
export function changeHeading(c,t,oldDir,newDir){
 const u=min(1,max(0,t/turnSeconds)),from=u<.46;
 const twist=sin(PI*u)**2,side=(newDir-oldDir+4)%4===1?1:-1;
 // Pivot on a supporting boot, compressing the coat as the weight changes.
 c.translate(128+side*3*sin(TAU*u)*twist,246-2.1*twist);
 c.rotate(side*.036*sin(TAU*u)*twist);c.scale(1-.122*twist,1-.016*twist);
 c.translate(-128,-246);
 return from?oldDir:newDir
}
export function stepAt(u,leg,run){
 const phase=(u+(leg===1?.75:.25))%1,plant=run?.405:.535;
 const swing=max(0,(phase-plant)/(1-plant)),off=sin(PI*swing)**2;
 // Match the tangent of the ground track at heel contact and toe release.
 const travel=phase<plant?1-2*phase/plant:
  -1+2*ease(swing)-2*(1-plant)/plant*swing*(1-swing)*(1-2*swing);
 return {travel,off,lift:off*(run?18:11)*(1+.21*cos(PI*swing)),
  knee:off*(run?15:9),roll:off*(.19-.19*travel),support:phase<plant}
}
export function weight(p,id,action,u){
 const q=u*TAU,run=action==='run',side=p.side;
 if(moving(action)){
  const pace=[97,101,126,128,131].includes(id)?.83:[98,125].includes(id)?.72:1;
  const pass=.5+.5*cos(2*q-.15),absorb=(.5-.5*cos(2*q-.61))**3;
  p.bob=pace*((run?6.5:3.45)*pass-1.08*absorb);
  p.shift=pace*(side?1.58*sin(2*q-.42):3.62*cos(q-.22));
  p.tilt=pace*(side*(run?.07:.027)+(side?.012:.019)*sin(q-.27));
  p.nod=pace*(-.027*sin(q-.45)+.017*sin(2*q-.88));
  p.squash=.011*absorb;
  p.hem=pace*(side*(run?4:2)+3.5*sin(q-.79));
  p.swing=pace*sin(q-.16)*(run?1.16:1);
 }else if(action==='idle'){
  const pause=ramp(.21,.36,u)*(1-ramp(.51,.74,u)),sign=side||((id%2)?1:-1);
  const wave=sin(q-.35),quiet=sin(q*2-.79);
  p.shift=1.6*wave+sign*2.75*pause;
  p.hem=.92*sin(q-.98)+sign*1.6*ramp(.26,.41,u)*(1-ramp(.57,.8,u));
  p.nod=.018*wave+sign*.055*pause+.011*quiet;
  p.tilt=-sign*.019*pause+.008*wave;
  p.bob=.81*wave+.21*quiet;
  p.squash=.005*(1+cos(q-.4));
 }else if(action==='greet'&&id===183){
  const rise=ramp(.065,.314,u)*(1-ramp(.707,.947,u));
  const bow=ramp(.012,.115,u)*(1-ramp(.12,.278,u));
  const wave=ramp(.247,.337,u)*(1-ramp(.662,.766,u));
  const sway=TAU*2.22*(u-.28)/.475;
  p.wave={rise,bow,osc:sin(sway)*wave,wrist:sin(sway-.7)*wave,
   open:ramp(.151,.297,u)*(1-ramp(.747,.891,u))};
  p.shift=2.7*rise+1.1*p.wave.wrist;
  p.hem=1.43*sin(q-.75)+1.9*rise;
  p.nod=.073*rise+.088*bow+.013*p.wave.wrist;
  p.tilt=-.026*rise+.016*bow;
  p.bob=2.28*rise-1.7*bow+.39*p.wave.osc;
  p.squash=.016*bow;
 }
}
// On the guide only, separate the near sleeve from the braid, handbag,
// collar and dress. The source plate is never modified.
const coats=new WeakMap();
export function guideCoat(base,d){
 if(coats.has(base))return coats.get(base);
 const im=document.createElement('canvas');im.width=im.height=256;
 const c=im.getContext('2d');c.drawImage(base,0,0);
 const side=d===1||d===3;
 c.save();if(d===1){c.translate(256,0);c.scale(-1,1)}
 if(side){
  c.beginPath();c.moveTo(114,98);c.lineTo(138,94);c.lineTo(142,124);
  c.lineTo(141,169);c.lineTo(114,170);c.lineTo(111,130);c.closePath();c.clip();
  // Restore the apron shadow and belt underneath the lifted hand.
  const g=c.createLinearGradient(112,0,142,0);
  g.addColorStop(0,'#454332');g.addColorStop(.4,'#575234');g.addColorStop(1,'#827049');
  c.fillStyle=g;c.fillRect(108,92,37,82);
  c.fillStyle='#493327';c.fillRect(108,126,39,9);
  c.fillStyle='#aa7245';c.fillRect(108,128,39,1.7);
  c.drawImage(base,116,166,21,14,115,136,24,35)
 }else{
  // Remove only the waving arm on the viewer's right.
  c.globalCompositeOperation='destination-out';c.beginPath();
  c.moveTo(150,97);c.lineTo(151,127);c.lineTo(162,151);c.lineTo(168,176);
  c.lineTo(190,176);c.lineTo(190,108);c.lineTo(168,104);
  c.lineTo(160,95);c.closePath();c.fill()
 }
 c.restore();
 if(d===0){
  // The braid lies behind the moving shoulder. Continue its original
  // contour down from the hair instead of leaving a disconnected tip.
  c.save();c.lineCap='round';
  for(let j=0;j<6;j++){
   const x=155+j*2.45,y=95+j*7;
   c.beginPath();c.ellipse(x,y,6.1,8,.12*(j%2?-1:1),0,TAU);
   c.fillStyle='#543329';c.fill();c.strokeStyle='#36251f';c.lineWidth=1.2;c.stroke();
   c.beginPath();c.moveTo(x-3,y+1);c.quadraticCurveTo(x+2,y,x+3,y-4);
   c.strokeStyle='#94654a';c.lineWidth=1.25;c.stroke()
  }
  c.fillStyle='#244038';c.fillRect(161,126,12,5);c.restore()
 }
 coats.set(base,im);return im
}
export function guideReach(p,d,far=false){
 const side=d===1||d===3,a=p.wave||{},rise=a.rise||0;
 // The near arm leads with the far foot. Keep front and rear views in
 // anatomical phase through the turn.
 const swing=(p.swing||0)*(far?1:-1),front=d===2?-1:1;
 const sx=side?127:155,sy=105;
 const dir=d===1?-1:1;
 let x=side?127+dir*(25*swing+1.8*p.w):168+2.2*p.w+4*front*swing;
 let y=(side?151:155)+1.05*p.w-Math.abs(swing)*(side?7:2.2)-front*swing*(side?0:7.5);
 let ex=side?126+dir*(13*swing-4):162+2*p.w,ey=128-Math.abs(swing)*2;
 if(!far&&p.wave){
  const out=sin(PI*rise);
  x+=(side?dir*61:23)*rise+(side?dir:1)*(8.2*a.osc+16*out);
  y-=rise*(side?80:81)+3*a.osc;
  ex+=(side?dir*36:20)*rise+(side?dir:1)*(8*out+1.71*a.osc);
  ey-=rise*19+1.29*a.wrist;
 }
 return {sx,sy,x,y,ex,ey,open:a.open||0,turn:(side?dir:1)*(.18*rise+.47*(a.wrist||0)+.14*swing)}
}
// Visible footwear and the last row of clothing, measured on the registered
// profile source. The smith has two visible boots on the west plate. Keep
// only the nearer one. The guard's spear is outside the boot rectangle.
const bootMarks={
 96:[218,123,124],97:[213,150,114],98:[234,133,115],99:[229,127,130],
 100:[210,122,130],101:[211,126,122],102:[214,120,129],103:[218,123,130],
 124:[211,122,124],125:[221,125,123],126:[213,129,113],127:[220,140,113],
 128:[211,126,127],129:[224,133,114],130:[210,123,132],131:[215,139,112],
 132:[210,123,128],133:[211,122,133],134:[222,132,116],135:[216,123,132],
 183:[210,130,124]
};
export function bootMark(id,sign){
 const [top,west,east]=bootMarks[id]||[215,127,127];
 const center=sign<0?west:east;
 let left=center-(sign<0?44:21),right=center+(sign<0?21:44);
 if(id===97&&sign<0){left=123;right=170}
 if(id===135){if(sign<0)left=92;else right=161}
 return {top,center,left,width:right-left}
}
