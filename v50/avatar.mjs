// Studio drawings are resolved once per look and facing. Keep the painted
// face, dyed blouse and equipment at their own anatomical attachment points.
import {compose,normalize,OPTIONS,avatarFrameKey} from './renderer.mjs';
import * as renderer from './renderer.mjs';
import {currentArt} from './outfit.mjs';
const cache=new Map(), facings={down:0,left:1,up:2,right:3};
const {max,min,round}=Math,clamp=(v,a=0,b=1)=>max(a,min(b,v));
const rgb=a=>'rgb('+a.map(x=>round(clamp(x,0,255))).join(',')+')';
const palette=a=>[.63,.98,1.24].map(m=>rgb(a.map(x=>x*m)));
const outfits={
 traveler:['vest','long','sage','brown'],herbalist:['jacket','cropped','sage','olive'],
 guard:['coat','long','rust','charcoal'],sailor:['sailor','cropped','navy','sand'],
 woodsman:['linen','overalls','cream','olive'],courier:['embroidered','long','rust','navy']
};
const proportions={standard:1,sturdy:1.12,slim:.89,tall:.94,petite:.93};
let active=null;
function build(art,input,d){
 const s=normalize(input),female=s.gender==='female',side=d===1?-1:d===3?1:0;
 if(Object.hasOwn(outfits,s.suit))[s.top,s.bottom,s.outfit,s.bottomColor]=outfits[s.suit];
 const height=clamp(Number(input.height)||170,145,195),width=proportions[s.body];
 const settings={...s,hat:'none',back:'none',body:'standard'};
 const drawing=compose(art,settings,d,0);
 const key=avatarFrameKey(art.catalog,s.gender,d,0),p=art.catalog.frames[key],sc=min(274/p.h,230/p.w);
 const cy=round(309-(p.h-p.cut)*sc),cx=round(128+(p.headCenter-p.w/2)*sc);
 const ctx=drawing.getContext('2d'),a=ctx.getImageData(0,0,256,cy+1).data;
 let crown=cy,lo=256,hi=0;
 for(let y=0;y<cy;y++)for(let x=0;x<256;x++){
  if(a[(y*256+x)*4+3]<128)continue;
  crown=min(y,crown);lo=min(x,lo);hi=max(x,hi)
 }
 const hat=art.images['hat-'+s.hat+'-'+d+'.webp'],back=art.images['back-'+s.back+'-'+d+'.webp'];
 // The wardrobe height is anatomical: exclude accessories from the ruler.
 const box=drawing.faceBox||{x:cx-(hi-lo+1)/2,y:crown,w:hi-lo+1,h:cy-crown};
 const marks=renderer.features?.(s,d);
 const chin=d===2?cy:clamp(round(marks?box.y+box.h*(marks.t+.103):cy+8),cy,cy+22);
 const headH=chin-crown,headW=clamp((hi-lo+1)*74/max(1,headH),62,91);
 const ratio=headW/(hi-lo+1),localX=v=>(box.x+box.w*v-cx)*ratio;
 const localY=v=>-6+(box.y+box.h*v-chin)*74/headH;
 const eyes=marks?.eyes.map(localX)||(!side?[-11,11]:[side*19]);
 const eyeY=marks?localY(marks.y):-27,lipY=marks?localY(marks.t):-13;
 const skin=OPTIONS.skin[s.skin].slice(1);
 const skinColors=[[188,133,96],[235,186,143],[255,218,174]].map(a=>rgb(a.map((x,i)=>x*skin[i])));
 const top=OPTIONS.outfit[s.outfit][1];
 const sleeves=s.top==='vest'||s.top==='linen'||s.top==='sailor'?['#bf956f','#eacea9','#fff2da']:palette(top);
 const hatRise=!hat?0:s.hat==='hood'?10:s.hat==='straw'?20:15;
 // Isolate head and the painted torso. Cut off static fists and sleeves,
 // which otherwise remain visible behind the articulated arms on profile.
 const shirtW=side?38:47,shirtH=s.top==='coat'?94:83;
 const head=art.createCanvas(256,chin+3);head.width=256;head.height=chin+3;
 const hq=head.getContext('2d');
 hq.beginPath();hq.moveTo(0,0);hq.lineTo(256,0);hq.lineTo(256,cy);
 hq.lineTo(cx+43,cy);hq.quadraticCurveTo(cx+27,chin+1,cx,chin+1);
 hq.quadraticCurveTo(cx-27,chin+1,cx-43,cy);hq.lineTo(0,cy);
 hq.closePath();hq.clip();hq.drawImage(drawing,0,0);
 const torso=art.createCanvas(shirtW,shirtH);torso.width=shirtW;torso.height=shirtH;
 const tq=torso.getContext('2d');
 tq.drawImage(drawing,cx-shirtW/2,chin,shirtW,shirtH,0,0,shirtW,shirtH);
 // Retain the profile's seams without painting a second stationary sleeve.
 if(side){
  const tone=palette(top),grad=tq.createLinearGradient(0,4,shirtW,23);
  grad.addColorStop(0,tone[0]);grad.addColorStop(.64,tone[1]);grad.addColorStop(1,tone[2]);
  tq.fillStyle=grad;tq.fillRect(0,0,shirtW,shirtH);
  const half=art.images['top-'+s.top+'-'+d+'.webp'];
  if(half){tq.save();tq.globalAlpha=.51;tq.drawImage(half,0,0,shirtW,shirtH);tq.restore()}
  curve(tq,shirtW*.34,0,shirtW*.49,40,shirtW*.32,shirtH,'#49362b69',1.9);
  curve(tq,0,52,shirtW/2,56,shirtW,52,'#694732',6);
  curve(tq,0,53,shirtW/2,57,shirtW,53,'#b88c58',1.4)
 }
 const view={s,d,female,side,height,width,head,cx,cy:chin,headRatio:ratio,eyes,eyeY,lipY,headW,headH,torso,hat,hatRise,back,
  skin:skinColors,eyelid:rgb([251,206,165].map((x,i)=>x*skin[i])),sleeves,shirt:palette(top),
  pants:palette(OPTIONS.bottomColor[s.bottomColor][1]),boots:palette(OPTIONS.shoeColor[s.shoeColor][1])};
 return view
}
export function studioFrame(preset,dir){
 if(!preset||typeof preset!=='object')return null;
 const art=currentArt();if(!art)return null;
 if(active!==art){active=art;cache.clear()}
 const d=facings[dir]??0,id=d+JSON.stringify(preset);
 if(cache.has(id))return cache.get(id);
 if(cache.size>=40)cache.delete(cache.keys().next().value);
 let view=null;
 try{view=build(art,preset,d)}catch(error){console.warn('角色部件未備妥，沿用旅人外觀',error)}
 cache.set(id,view);
 return view
}
function ellipse(c,x,y,w,h,color){
 c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=color;c.fill()
}
function curve(c,x,y,k,v,a,b,color,width){
 c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(k,v,a,b);c.lineWidth=width;c.strokeStyle=color;c.stroke()
}
function pack(c,j,front){
 const {s,back}=j.studio;
 if(!back||j.back!==front)return;
 const cape=s.back==='cape'||s.back==='cloak',bag=s.back==='satchel';
 const w=(cape?79:bag?46:55)*(j.side?.87:1);
 const h=clamp(w*back.height/back.width,cape?83:35,cape?133-(j.pose?.sit||0)*65:74);
 c.save();c.translate(-j.side*(cape?23:20)+j.tail*.43,bag?8:1);
 c.rotate(cape?j.flutter*2.2+j.side*j.amp*(j.run?.16:.06):j.flutter*.49);
 c.drawImage(back,-w/2,0,w,h);c.restore()
}
export function studioBack(c,j){pack(c,j,false)}
export function studioBody(c,j){
 const {s,torso,shirt,pants,back}=j.studio;
 const width=(j.side?19.4:22.5)+.49*j.breath;
 const hem=(s.top==='coat'?79:68)-(j.pose?.sit||0)*15,turn=j.torsion*2.4;
 const sit=j.pose?.sit||0;
 const seat=c.createLinearGradient(-width,65,width,65);
 seat.addColorStop(0,pants[0]);seat.addColorStop(.39,pants[1]);seat.addColorStop(.9,pants[0]);
 ellipse(c,0,65-8*sit,width-1-4*sit,11-sit*2,seat);
 c.save();c.beginPath();c.moveTo(-12,-4);c.lineTo(12,-4);
 c.quadraticCurveTo(width+5,0,width,23);
 c.quadraticCurveTo(width-5,40,width+3+j.tail*.27,hem);
 c.quadraticCurveTo(turn,hem+5,-width-3+j.tail*.27,hem);
 c.quadraticCurveTo(-width+5,37,-width,21);c.quadraticCurveTo(-width-6,1,-12,-4);
 c.closePath();c.fillStyle=shirt[1];c.fill();c.strokeStyle='#4e3325';c.lineWidth=1.8;c.stroke();c.clip();
 c.drawImage(torso,-width-5+turn,-3,width*2+10,hem+7);
 curve(c,-width-1,hem-3,turn,hem+2,width+1,hem-3,'#ffdda287',1.56);
 if(j.side){
  const edge=j.side*(width-2);
  curve(c,edge,2,edge*.74,26,edge+turn,hem-2,'#684127a3',1.4);
  curve(c,edge-j.side*1.24,2,edge*.64,26,edge+turn-j.side*1.5,hem-2,'#e3ba805c',1.23);
  for(let i=0;i<4;i++){
   const x=edge-j.side*(5+i*4.25);
   curve(c,x,hem-6,x-j.side*3,hem-11,x-j.side*3,hem-8,'#dbc28e8c',1.22)
  }
 }
 if(s.bottom==='overalls'&&!j.side)for(const v of [-1,1])curve(c,v*16,0,v*12,28,v*7,51,pants[1],5);
 if(back&&!j.back&&s.back!=='cloak'&&s.back!=='cape'){
  for(const v of [-1,1])if(!j.side||v!==j.side)curve(c,v*15,1,v*14,15,v*19,44,'#69442f',3.5)
 }
 c.restore();
 pack(c,j,true);
 if(s.accessory==='scarf'){
  curve(c,-14,0,0,7,14,0,'#803e2e',7);curve(c,-12,1,0,4,12,0,'#bf7553',2.1)
 }else if(!j.back&&j.side){
  const x=j.side*14;
  if(s.accessory==='pendant'){curve(c,x-4,2,x,14,x+4,2,'#6a4529',1.25);ellipse(c,x,10,3,3.5,'#ba9053')}
  if(s.accessory==='brooch')ellipse(c,x,9,3.7,3.4,'#e6bb68');
  if(s.accessory==='ribbon')ellipse(c,x,3,5,3,'#9c5441')
 }
}
function features(c,j){
 const {s,skin,eyeY,eyes,lipY}=j.studio;
 if(j.back)return;
 const blink=j.blink,emotion=j.pose?.emotion||0;
 const happy=j.act==='happy'||j.act==='greet';
 if(blink>.035)for(const x of eyes){
  const w=j.side?5.9:6.9;
  c.save();c.globalAlpha*=blink;
  ellipse(c,x,eyeY,w,6.3,j.studio.eyelid);
  curve(c,x-w*.89,eyeY,x,eyeY+(happy?-4:3.14),x+w*.89,eyeY,'#4b3028',1.54);c.restore()
 }
 if(emotion>.03&&j.act!=='sleep'&&!j.side){
  c.save();c.globalAlpha*=emotion;
  const y=lipY;
  ellipse(c,0,y,6.47,3.6,j.studio.eyelid);
  curve(c,-4.6,y,0,y+(happy?4.7:j.act==='hurt'?-3:.3),4.6,y,'#7e4034',1.31);
  c.restore()
 }
}
export function studioHead(c,j){
 const {head,cx,cy,headH,headW,headRatio:w,s,hat,hatRise}=j.studio;
 const base=()=>{
  c.drawImage(head,-cx*w,-6-cy*74/headH,256*w,head.height*74/headH);
  features(c,j)
 };
 c.save();c.translate(j.headX+j.side*1.2,j.headY);c.rotate(j.nod);
 base();
 if(hat){
  const hood=s.hat==='hood',w=(s.hat==='straw'?1.43:hood?1.36:1.16)*headW;
  const h=hood?88:min(48,w*hat.height/hat.width);
  c.drawImage(hat,-w/2,-80-hatRise,w,h);
  if(hood&&!j.back){
   c.save();c.beginPath();c.ellipse(j.side*w*.207,-33,j.side?w*.221:w*.304,26,0,0,Math.PI*2);
   c.clip();base();c.restore()
  }
 }
 c.restore()
}
