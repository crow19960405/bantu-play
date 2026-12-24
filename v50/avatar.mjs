import {paintExpression} from './expression.mjs';
import {drawGuides} from './proportions.mjs';
// Studio drawings are resolved once per look and facing. Keep the painted
// face, dyed blouse and equipment at their own anatomical attachment points.
import {headPlate,normalize,OPTIONS,resolveSuit} from './renderer.mjs';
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
 const height=clamp(Number(input.height)||170,145,195),width=proportions[s.body]*(female?.879:.939);
 const identity=[d,s.gender,s.hair,s.hairColor,s.faceShape,s.skin,s.eyeShape,s.face,s.nose,s.mouth,s.ears,s.eyes,s.accessory].join('/');
 let plate=heads.get(identity);
 if(!plate){
  plate=headPlate(art,s,d);
  if(heads.size>=10)heads.delete(heads.keys().next().value);
  heads.set(identity,plate)
 }
 const skin=OPTIONS.skin[s.skin].slice(1);
 const skinColors=[[188,133,96],[235,186,143],[255,218,174]].map(a=>rgb(a.map((x,i)=>x*skin[i])));
 const top=OPTIONS.outfit[s.outfit][1];
 const sleeves=['vest','linen','sailor','embroidered'].includes(s.top)?['#bf956f','#eacea9','#fff2da']:palette(top);
 const get=(label,style)=>art.images[label+'-'+style+'-'+d+'.webp'];
 const hat=get('hat',s.hat),back=art.images[s.back+'-'+d+'.webp']||get('back',s.back);
 const hatRise=!hat?0:s.hat==='hood'?10:s.hat==='straw'?20:15;
 const trousers=OPTIONS.bottomColor[s.bottomColor][1],leather=OPTIONS.shoeColor[s.shoeColor][1];
 const texture=s.top==='vest'?'embroidered':s.top;
 const torso=dyed(art,get('top',texture),top,({embroidered:132,linen:197,jacket:114,coat:108,sailor:116})[texture],'top');
 const pantsArt=dyed(art,get('bottom',s.bottom),trousers,s.bottom==='cropped'?143:113,'leg');
 const shoeArt=dyed(art,get('shoe',s.shoes),leather,s.shoes==='riding'?165:112,'boot');
 return {s,d,female,side,height,width,...plate,torso,hat,hatRise,back,pantsArt,shoeArt,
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
 const special=s.back==='groveCape',newBag=s.back==='trailPack'||s.back==='sprout';
 if(special||newBag){
  const sit=j.pose?.sit||0,side=j.side,jar=s.back==='sprout';
  const w=special?(side?67:86):side?(jar?58:54):(jar?63:59);
  const h=special?104-40*sit:jar?69-11*sit:62-8*sit;
  const contact=side*(special?18:jar?21:20),flutter=j.flutter*(special?1.5:.42);
  const sway=side*(special?.12:.03)*j.amp*(j.run?1.3:.7);
  c.save();c.translate(-contact+j.torsion*(special?1.6:.72)+(special?.23:.11)*j.tail,
   (special?-11:jar?-7:-2)+j.packLift*(special?.32:.78));
  c.rotate(flutter+sway+(special?.007:.004)*j.tail);
  c.drawImage(back,-w*.5,0,w,h);
  c.restore();return
 }
 const w=(cape?79:bag?46:55)*(j.side?.87:1);
 const h=clamp(w*back.height/back.width,cape?83:35,cape?133-(j.pose?.sit||0)*65:74);
 c.save();c.translate(-j.side*(cape?23:20)+j.tail*.43,(bag?8:1)+j.packLift*(cape?.31:.7));
 c.rotate(cape?j.flutter*2.2+j.side*j.amp*(j.run?.16:.06):j.flutter*.49);
 c.drawImage(back,-w/2,0,w,h);c.restore()
}
export function studioBack(c,j){pack(c,j,false)}
export function studioBody(c,j){
 const {s,torso,shirt,pants,back}=j.studio;
 const width=(j.side?19.4:22.5)+.49*j.breath;
 const hem=(s.top==='coat'?79:68)-(j.pose?.sit||0)*15+j.packLift*(s.top==='coat'?.67:.28),turn=j.torsion*2.4;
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
 if(back&&!j.back&&s.back!=='cloak'&&s.back!=='cape'&&s.back!=='groveCape'){
  for(const v of [-1,1])if(!j.side||v!==j.side){
   const x=v*15,tip=v*19+j.tail*.12;
   curve(c,x,0,x*.82,17,tip,44,'#502e20',4.75);
   curve(c,x,0,x*.82,17,tip,44,'#92603a',3.12);
   curve(c,x-.73,1,x*.82-1,18,tip-.8,43,'#e7b67f',.63);
   c.strokeStyle='#d6a35e';c.lineWidth=1.18;c.strokeRect(x-2.3,21,5.1,4)
  }
  if(!j.side&&(s.back==='trailPack'||s.back==='sprout')){
   // The pack itself is hidden behind the torso from this angle. Use
   // the fastening on the shoulder straps to identify the equipment.
   const jar=s.back==='sprout',x=turn*.46,y=jar?28:26;
   curve(c,-15,23,x,y+2,15,23,'#502f22',3.5);
   curve(c,-15,23,x,y+2,15,23,jar?'#bc9555':'#b57a48',1.82);
   if(jar){
    ellipse(c,x,y-1,4.6,4.98,'#623e25');ellipse(c,x,y-1,3.9,4.22,'#e3ba56');
    ellipse(c,x,y-1,3,3.33,'#1a887c');ellipse(c,x-.84,y-1.84,1.52,1.68,'#a2e7c5');
    curve(c,x,y-6,x-1.3,y-9,x-4.13,y-8,'#728845',1.8);
    curve(c,x,y-6,x+2,y-9,x+4,y-9.2,'#a4ad52',1.8)
   }else{
    c.strokeStyle='#603821';c.lineWidth=2.5;c.strokeRect(x-3.1,y-3.46,6.2,5.15);
    c.strokeStyle='#edbc6b';c.lineWidth=1.22;c.strokeRect(x-3.1,y-3.46,6.2,5.15);
    curve(c,x-3,y-1,x-2,y-1,x+.57,y-1,'#ebc379',1.05)
   }
  }
 }
 c.restore();
 if(!j.back){
  c.save();c.scale(j.side||1,1);
  const x=j.side?1:0;
  const collar=c.createLinearGradient(-5,-6,4,4);
  collar.addColorStop(0,j.studio.skin[0]);collar.addColorStop(1,j.studio.skin[1]);
  c.beginPath();c.moveTo(x-7,-8);c.quadraticCurveTo(x,-4,x+7,-8);c.lineTo(x+8,-4);
  c.quadraticCurveTo(x+4,1,x,4);c.lineTo(x-8,-4);c.closePath();c.fillStyle=collar;c.fill();
  for(const sign of [-1,1]){
   if(j.side&&sign<0)continue;
   const drop=s.top==='sailor'?14:5;
   curve(c,x+sign*9.8,-3,x+sign*6,1,x+sign*2,drop,'#643822',2.4);
   curve(c,x+sign*10,-2,x+sign*7,2,x+sign*3,drop+1,'#f9dfac',1.4)
  }
  c.restore()
 }
 pack(c,j,true);
 if(back&&s.back==='groveCape'&&!j.side&&!j.back){
  // Draw the clasp and upper collar over the tunic, leaving the rest of
  // the cape behind the animated arms and legs.
  c.save();c.beginPath();c.moveTo(-21,-14);c.lineTo(21,-14);c.lineTo(20,13);
  c.quadraticCurveTo(6,11,4,34);c.lineTo(-4,34);c.quadraticCurveTo(-6,11,-20,13);c.closePath();
  c.clip();c.drawImage(back,-43,-11,86,104);c.restore()
 }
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
export function studioHead(c,j){
 const {head,headX,headY,headH,headW,s,hat,hatRise}=j.studio;
 const base=()=>{
  c.drawImage(head,headX,headY,headW,headH);
  paintExpression(c,j)
 };
 const shift=s.hair===10?j.torsion*(j.side?.55:1.02):0;
 c.save();c.translate(j.headX+j.side*1.2+shift,j.headY+1.55);c.rotate(j.nod*.84+.008*j.torsion);
 // Keep the face independent of chest girth. The crown remains at the same height.
 const slope=j.studio.width; c.scale(1/slope,1);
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
 drawGuides(c,j.studio.grid);
 c.restore()
}
