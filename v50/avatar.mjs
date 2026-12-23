// Studio drawings are resolved once per look and facing. Keep the painted
// face, dyed blouse and equipment at their own anatomical attachment points.
import {headPlate,features as marksFor,normalize,OPTIONS,resolveSuit} from './renderer.mjs';
import {currentArt} from './outfit.mjs';
const cache=new Map(), heads=new Map(), fabrics=new Map(), facings={down:0,left:1,up:2,right:3};
const {max,min,round}=Math,clamp=(v,a=0,b=1)=>max(a,min(b,v));
const rgb=a=>'rgb('+a.map(x=>round(clamp(x,0,255))).join(',')+')';
const palette=a=>[.63,.98,1.24].map(m=>rgb(a.map(x=>x*m)));
const proportions={standard:1,sturdy:1.13,slim:.875,tall:.945,petite:.92};
let active=null;

// Keep the brush work of the original garments. Luminance is relative to
// a reference midtone for each fabric, so light and dark dyes stay distinct.
function dyed(art,img,target,mid,kind){
 if(!img)return null;
 const key=kind+'|'+mid+'|'+target;
 const hit=fabrics.get(img);
 if(hit?.key===key)return hit.v;
 const ratio=min(1,220/max(img.width,img.height));
 const w=round(img.width*ratio),h=round(img.height*ratio);
 const v=art.createCanvas(w,h);v.width=w;v.height=h;
 const c=v.getContext('2d',{willReadFrequently:true});c.drawImage(img,0,0,w,h);
 const a=c.getImageData(0,0,w,h),p=a.data;
 for(let i=0;i<p.length;i+=4){
  if(p[i+3]===0)continue;
  const l=.3*p[i]+.59*p[i+1]+.11*p[i+2];
  const preserve=kind==='boot'&&l>165 || kind==='top'&&l>184&&p[i]-p[i+2]>45;
  const amount=preserve?.25:.85;
  for(let k=0;k<3;k++){
   const tone=target[k]+(l-mid)*(l>mid?1.12:.88);
   p[i+k]+=amount*(tone-p[i+k]);
  }
 }
 c.putImageData(a,0,0);
 if(fabrics.size>=16)fabrics.delete(fabrics.keys().next().value);
 fabrics.set(img,{key,v});return v
}
function build(art,input,d){
 const s=resolveSuit(normalize(input)),female=s.gender==='female',side=d===1?-1:d===3?1:0;
 const height=clamp(Number(input.height)||170,145,195),width=proportions[s.body];
 const identity=[d,s.gender,s.hair,s.hairColor,s.faceShape,s.skin,s.eyeShape,s.face,s.nose,s.mouth,s.ears,s.eyes,s.accessory].join('/');
 let plate=heads.get(identity);
 if(!plate){
  plate=headPlate(art,s,d);
  if(heads.size>=10)heads.delete(heads.keys().next().value);
  heads.set(identity,plate)
 }
 const marks=marksFor(s,d);
 const eyes=marks.eyes.map(v=>plate.headX+v*plate.headW);
 const eyeY=plate.headY+plate.headH*marks.y,lipY=plate.headY+plate.headH*marks.t;
 const skin=OPTIONS.skin[s.skin].slice(1);
 const skinColors=[[188,133,96],[235,186,143],[255,218,174]].map(a=>rgb(a.map((x,i)=>x*skin[i])));
 const top=OPTIONS.outfit[s.outfit][1];
 const sleeves=['vest','linen','sailor','embroidered'].includes(s.top)?['#bf956f','#eacea9','#fff2da']:palette(top);
 const get=(label,style)=>art.images[label+'-'+style+'-'+d+'.webp'];
 const hat=get('hat',s.hat),back=get('back',s.back);
 const hatRise=!hat?0:s.hat==='hood'?10:s.hat==='straw'?20:15;
 const trousers=OPTIONS.bottomColor[s.bottomColor][1],leather=OPTIONS.shoeColor[s.shoeColor][1];
 const texture=s.top==='vest'?'embroidered':s.top;
 const torso=dyed(art,get('top',texture),top,({embroidered:132,linen:197,jacket:114,coat:108,sailor:116})[texture],'top');
 const pantsArt=dyed(art,get('bottom',s.bottom),trousers,s.bottom==='cropped'?143:113,'leg');
 const shoeArt=dyed(art,get('shoe',s.shoes),leather,s.shoes==='riding'?165:112,'boot');
 return {s,d,female,side,height,width,...plate,eyes,eyeY,lipY,torso,hat,hatRise,back,pantsArt,shoeArt,
  skin:skinColors,eyelid:rgb([251,206,165].map((x,i)=>x*skin[i])),sleeves,shirt:palette(top),
  pants:palette(trousers),boots:palette(leather)};
}
export function studioFrame(preset,dir){
 if(!preset||typeof preset!=='object')return null;
 const art=currentArt();if(!art)return null;
 if(active!==art){active=art;cache.clear();fabrics.clear();heads.clear()}
 const d=facings[dir]??0,{height=170,...look}=preset,id=d+JSON.stringify(look);
 // The ruler changes the camera scale only. Dragging it must not reprocess textures.
 if(cache.has(id))return {...cache.get(id),height:clamp(Number(height)||170,145,195)};
 if(cache.size>=16)cache.delete(cache.keys().next().value);
 let view=null;
 try{view=build(art,preset,d)}catch(error){console.warn('角色部件未備妥，沿用旅人外觀',error)}
 if(view)cache.set(id,view);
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
 const span=(width+3)*(j.side?1.09:s.top==='coat'?1.21:1.50);
 c.drawImage(torso,-span+turn,-4,span*2,hem+6);
 if(!j.side&&!j.back){
  const v=s.top==='sailor'?16:8;
  c.beginPath();c.moveTo(-8,-4);c.quadraticCurveTo(0,-1,8,-4);c.lineTo(turn,v);c.closePath();c.fillStyle=j.studio.skin[1];c.fill();
  if(s.top==='sailor'){
   for(const dir of [-1,1]){
    curve(c,dir*14,-1,dir*9,12,turn,18,'#ffedd2',5.7);
    curve(c,dir*14,-1,dir*9,12,turn,18,shirt[0],1.4);
   }
   ellipse(c,turn,18,3,3.3,'#ae5040')
  }
 }
 if(s.top==='vest'){
  curve(c,-width,hem-13,0,hem-10,width,hem-13,'#67432c',5);
  curve(c,-width,hem-14,0,hem-11,width,hem-14,'#c79e6b',1);
  if(!j.back&&!j.side){c.strokeStyle='#e3b971';c.lineWidth=1.5;c.strokeRect(turn-4.1,hem-14,8.2,5)}
 }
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
  curve(c,-14,0,0,9,14,0,'#853d2e',7);curve(c,-12,1,0,6,12,0,'#ce8153',2.1);
  if(!j.back)curve(c,6,4,8+j.tail*.15,14,14+j.tail*.56,22,'#a65438',7)
 }else if(!j.back){
  const x=j.side?j.side*14:turn;
  if(s.accessory==='pendant'){
   const w=j.side?5:12,tip=x+j.torsion*2;
   curve(c,x-w,1,x-w*.6,12,tip,21,'#694528',1.5);
   curve(c,x+w,1,x+w*.6,12,tip,21,'#694528',1.5);
   ellipse(c,tip,21,4.25,5.4,'#6e442c');ellipse(c,tip,21,3.1,4.35,'#d4a054');ellipse(c,tip-1,20,1.14,1.6,'#fee5ad')
  }
  if(s.accessory==='brooch'){
   const pin=j.side?x:x+11;
   ellipse(c,pin,13,4.7,4.9,'#6d3c1f');ellipse(c,pin,13,3.8,3.9,'#efc779');
   ellipse(c,pin,13,2.9,3,'#b75e31');ellipse(c,pin-1,12,1.1,1.2,'#ffeabc')
  }
  if(s.accessory==='ribbon'){
   for(const sign of [-1,1]){
    c.save();c.translate(x,7);c.scale(sign*(j.side?.57:1),1);
    curve(c,1,2,3,6,7+j.tail*.25,13,'#99392c',4);
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(14,-9,11,0);c.quadraticCurveTo(11,9,0,1);c.fillStyle='#aa4e3a';c.fill();
    c.strokeStyle='#643823';c.lineWidth=1.05;c.stroke();curve(c,0,0,6,-3,9,-2,'#e79e73',1.06);c.restore()
   }
   ellipse(c,x,7,3,3.5,'#8e382c');ellipse(c,x,6,2,1,'#d9855a')
  }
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
 if(s.accessory==='glasses'){
  const w=j.studio.headW*.092,h=j.studio.headH*.068;
  c.save();c.strokeStyle='#5e4938';c.lineWidth=1.32;
  for(const x of eyes){
   c.beginPath();c.ellipse(x,eyeY,w,h,0,0,Math.PI*2);c.stroke();
   curve(c,x-w*.65,eyeY-h*.43,x-w*.42,eyeY-h*.88,x,eyeY-h*.8,'#fff8de99',.86)
  }
  if(!j.side)curve(c,eyes[0]+w,eyeY,0,eyeY-2.4,eyes[1]-w,eyeY,'#5e4938',1.24);
  else curve(c,eyes[0]-j.side*w,eyeY,0,eyeY-1,-j.side*4,eyeY+1,'#5e4938',1.2);
  c.restore()
 }
 if(s.face==='beauty'){
  // Keep a tiny mark legible after the map camera downsamples the face.
  const ctm=c.getTransform?.(),pixel=ctm?Math.hypot(ctm.a,ctm.b):1;
  if(pixel<.5)ellipse(c,eyes[0]+j.studio.headW*.055,eyeY+j.studio.headH*.09,1.88,1.88,'#795741')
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
 const {head,headX,headY,headH,headW,s,hat,hatRise}=j.studio;
 const base=()=>{
  c.drawImage(head,headX,headY,headW,headH);
  features(c,j)
 };
 c.save();c.translate(j.headX+j.side*1.2,j.headY+1.55);c.rotate(j.nod);
 // Keep the face independent of chest girth. The crown remains at the same height.
 const slope=j.studio.width; c.scale(1/Math.pow(slope,.76),1);
 base();
 if(hat){
  const hood=s.hat==='hood',w=(s.hat==='straw'?1.43:hood?1.36:1.16)*clamp(headW,77,91);
  const h=hood?88:min(48,w*hat.height/hat.width);
  c.drawImage(hat,-w/2,-80-hatRise,w,h);
  if(hood&&!j.back){
   c.save();c.beginPath();c.ellipse(j.side*w*.207,-33,j.side?w*.221:w*.304,26,0,0,Math.PI*2);
   c.clip();base();c.restore()
  }
 }
 c.restore()
}
