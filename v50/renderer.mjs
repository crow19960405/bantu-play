import {reference,register} from './proportions.mjs';
import {paintExpression} from './expression.mjs';
export const PRESET_KEY='bantu-character-preset-v1';
export const DEFAULT={version:3,name:'旅人',gender:'male',body:'standard',hair:10,hairColor:'chestnut',skin:'warm',eyes:'amber',face:'natural',faceShape:'natural',eyeShape:'natural',nose:'natural',mouth:'natural',ears:'natural',top:'vest',outfit:'teal',bottom:'long',bottomColor:'brown',shoes:'boots',shoeColor:'brown',suit:'none',hat:'none',back:'trailPack',accessory:'none'};
export const OPTIONS={
 gender:{male:'男性',female:'女性'},body:{standard:'標準',slim:'纖細',sturdy:'健壯',petite:'嬌小',tall:'高挑'},
 hair:['原型髮型','雙束長髮','鮑伯短髮','編髮','波浪中長髮','高馬尾','俐落後梳','低髮髻','直順長髮','蓬鬆捲髮','曦原旅人'],
 faceShape:{natural:'自然臉型',round:'圓臉',oval:'鵝蛋臉',angular:'方下顎',heart:'心形臉',long:'長臉'},
 eyeShape:{natural:'自然眼',round:'圓眼',narrow:'細長眼',wide:'明亮大眼',sleepy:'柔和垂眼',sharp:'俐落上揚眼'},
 nose:{natural:'自然鼻',button:'小巧鼻',defined:'立體鼻',straight:'直鼻',upturned:'微翹鼻'},
 mouth:{natural:'自然嘴型',smile:'微笑',small:'小嘴',wide:'寬嘴',soft:'柔和嘴型',pout:'豐潤嘴型'},
 ears:{natural:'自然耳',round:'圓耳',pointed:'微尖耳',small:'小耳',large:'大耳'},
 top:{vest:'旅人背心',linen:'亞麻襯衣',jacket:'刺繡外套',coat:'暖陶長衣',sailor:'蒼瀾水手衫',embroidered:'暖陶繡襟衣'},
 bottom:{breeches:'旅人褲',long:'護膝長褲',cropped:'束口短褲',overalls:'森林工作褲'},
 shoes:{boots:'旅行靴',low:'繫帶皮鞋',cloth:'布面短鞋',riding:'高筒騎行靴'},
 suit:{none:'自由搭配',traveler:'旅人套服',herbalist:'藥草師套服',guard:'暖陶守衛套服',sailor:'蒼瀾水手套服',woodsman:'林地採集套服',courier:'郵差旅行套服'},
 hat:{none:'不戴帽',straw:'編織草帽',cap:'暖陶布帽',hood:'森林風帽',beret:'蒼藍貝雷帽'},
 back:{none:'無背部配飾',pack:'旅行背包',cape:'葉紋披風',satchel:'皮革旅行挎包',cloak:'深青旅行披風',trailPack:'探索背包',groveCape:'翠綠披風',sprout:'芽光生態瓶'},
 bottomColor:{brown:['原色',[125,93,61]],olive:['橄欖綠',[97,110,69]],navy:['靛藍',[69,88,120]],charcoal:['炭灰',[69,65,61]],sand:['亞麻色',[177,149,105]],wine:['莓紅',[134,74,74]]},
 shoeColor:{brown:['原色',[120,83,55]],ink:['深棕',[73,52,41]],sand:['砂岩色',[166,132,84]],olive:['橄欖綠',[96,105,66]],navy:['深藍',[68,83,106]]},
 hairColor:{chestnut:['栗棕',[130,86,59]],ink:['墨黑',[60,51,48]],gold:['蜂蜜金',[182,136,73]],silver:['霜灰',[144,141,136]],auburn:['紅棕',[149,72,51]],ash:['霧棕',[113,105,91]],sand:['亞麻金',[196,167,115]],copper:['赤銅',[159,92,57]]},
 skin:{warm:['自然暖膚',1,1,1],fair:['白皙',1.04,1.06,1.08],tan:['小麥膚',.84,.79,.73],deep:['深膚',.61,.51,.45],peach:['蜜桃膚',1.06,.97,.92],olive:['橄欖膚',.94,.94,.82]},
 eyes:{amber:['琥珀',[113,76,49]],moss:['苔綠',[71,108,74]],ocean:['海藍',[66,105,137]],ink:['深棕',[53,42,36]],gray:['霧灰',[111,121,121]],hazel:['榛果綠',[123,111,63]],violet:['淡紫',[114,91,135]]},
 face:{natural:'自然',freckles:'雀斑',rosy:'紅潤',beauty:'淚痣',sun:'日曬紅暈'},
 outfit:{sage:['鼠尾草綠',[115,121,74]],navy:['海港藍',[73,104,137]],rust:['暖陶紅',[154,89,64]],plum:['暮紫',[115,83,131]],gold:['麥穗金',[161,132,63]],cream:['亞麻白',[192,174,143]],teal:['苔湖青',[68,119,112]],wine:['莓果紅',[135,75,84]]},
 accessory:{none:'無',scarf:'旅人領巾',brooch:'琥珀胸針',glasses:'細框眼鏡',ribbon:'旅人蝴蝶結',leafpin:'葉形髮夾',earring:'琥珀耳飾',pendant:'木雕吊墜'}
};
export function normalize(v={}){
 v=v&&typeof v==='object'?v:{};const o={...DEFAULT};o.name=String(v.name??o.name).trim().slice(0,16)||o.name;
 if(Number.isInteger(v.hair)&&v.hair>=0&&v.hair<OPTIONS.hair.length)o.hair=v.hair;
 for(const k of Object.keys(OPTIONS).filter(k=>k!=='hair'))if(Object.hasOwn(OPTIONS[k],v[k]))o[k]=v[k];return o
}
const cv=()=>document.createElement('canvas');
const load=async url=>{const im=new Image();im.src=url;await im.decode();return im};
const suffix='/character-studio/frames/';
export async function loadArt({createCanvas=cv,loadImage=load,manifest}={}){
 const catalog=manifest??await fetch('/character-studio/manifest.json').then(r=>{if(!r.ok)throw Error('人物素材索引無法讀取');return r.json()});
 const images={};for(let i=0;i<catalog.files.length;i+=18)await Promise.all(catalog.files.slice(i,i+18).map(async u=>images[u.split('/').pop()]=await loadImage(u)));
 return {catalog,images,createCanvas};
}
// Eye centres, nose, lips and near ear registered on a 120-unit plate.
// Left and right landmarks use the actual painting for each direction.
const FRONT=[
 [45,75,84,60,94,60,102,98,88],[48,77,64,63,76,63,84,94,74],
 [48,79,77,63,90,63,101,95,84],[45,79,77,62,88,62,96,96,84],
 [44,79,76,62,87,62,96,94,83],[43,75,80,59,90,59,99,95,85],
 [44,81,66,63,76,63,84,100,73],[43,79,64,61,75,61,83,96,73],
 [44,79,62,62,73,62,82,98,72],[46,77,68,61,78,61,86,96,76]
];
const LEFT=[
 [76,155,45,174,64,195,133,177],[64,122,34,140,50,165,134,142],
 [56,149,28,171,43,199,124,174],[53,122,30,138,46,155,131,136],
 [55,146,31,164,47,188,122,162],[56,154,32,173,49,196,124,170],
 [52,124,18,143,41,162,129,139],[62,116,33,138,52,158,130,136],
 [54,114,22,134,43,155,125,131],[69,126,41,146,61,166,135,143]
];
const RIGHT=[
 [179,155,203,174,184,193,124,177],[180,122,209,140,197,165,113,142],
 [187,149,216,171,200,199,116,174],[182,122,208,138,189,155,103,136],
 [189,143,211,161,196,183,116,159],[185,151,210,171,194,196,115,168],
 [185,124,214,143,195,162,108,139],[181,116,210,138,190,158,108,136],
 [184,114,211,134,195,155,112,131],[183,126,211,146,193,166,114,143]
];
// Registration points use the unscaled directional paintings. Both profiles
// are individually measured to keep the eyes and ear jewellery aligned.
const original52={
 male:[
  [413,407,160,263,235,211,293,212,322,318,273,212,380],
  [440,405,115,null,225,63,279,101,312,255,257,185,375],
  [417,410,0,null,0,0,0,0,0,0,0,192,387],
  [432,411,328,null,224,379,277,339,312,184,257,269,375]
 ],
 female:[
  [428,418,170,282,231,226,282,227,315,327,278,226,375],
  [436,416,115,null,220,64,270,100,303,248,249,181,361],
  [415,411,0,null,0,0,0,0,0,0,0,205,383],
  [429,419,326,null,223,379,273,343,310,188,248,255,362]
 ]
};
export function features(s,d){
 const f=paintedMarks(s,d);
 if(d===2)f.eyes=[];
 if(d===0)f.grid=reference(s,f);
 return f
}
function paintedMarks(s,d){
 if(s.hair===10){
  const [w,h,a,b,y,n,z,m,t,e,r,neck,chin]=original52[s.gender][d];
  return {eyes:(b==null?[a]:[a,b]).map(v=>v/w),y:y/h,n:n/w,z:z/h,m:m/w,t:t/h,ear:e/w,r:r/h,neck:neck/w,chin:chin/h}
 }
 // The old profile plates are independently drawn, not reflections.
 // Measure their visible eye and near ear on the actual right/left plates.
 if(d===1||d===3){
  const female=s.gender==='female'&&s.hair===0;
  const [eye,cy,nose,nY,lip,lY,ear,earY]=female?
   (d===1?[61,160,36,182,49,201,123,183]:[189,160,211,180,200,201,131,182]):
   (d===1?LEFT:RIGHT)[s.hair];
  return {eyes:[eye/240],y:cy/240,n:nose/240,z:nY/240,m:lip/240,t:lY/240,ear:ear/240,r:earY/240}
 }
 const [a,b,y,n,z,m,t,e,r]=FRONT[s.hair],flip=x=>x/120;
 return {eyes:d===0?[a/120,b/120]:[flip(a)],y:y/120,n:flip(n),z:z/120,m:flip(m),t:t/120,ear:flip(e),r:r/120};
}
function colorize(art,img,settings,{head=false,direction=0,style=0,bodyFull=false,cut=0}={}){
 const c=art.createCanvas(img.width,img.height);c.width=img.width;c.height=img.height;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(img,0,0);
 const b=q.getImageData(0,0,c.width,c.height),a=b.data,w=c.width,h=c.height;
 const marks=features(settings,direction),hair=OPTIONS.hairColor[settings.hairColor][1],skin=OPTIONS.skin[settings.skin].slice(1),coat=OPTIONS.outfit[settings.outfit][1],iris=OPTIONS.eyes[settings.eyes][1];
 function tint(i,target,s=1){const lum=.3*a[i]+.59*a[i+1]+.11*a[i+2],base=.3*target[0]+.59*target[1]+.11*target[2];for(let k=0;k<3;k++)a[i+k]=Math.max(0,Math.min(255,a[i+k]*(1-s)+(target[k]+(lum-base)*.89)*s))}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 const i=(y*w+x)*4;if(a[i+3]<16)continue;
 const [r,g,b]=[a[i],a[i+1],a[i+2]],ny=y/h,nx=x/w;
 const headRegion=head||(bodyFull&&y<cut);
 const skinLike=r>143&&r-g>12&&r-g<78&&g-b>11&&g-b<63&&g>87&&r>b*1.19;
 if(headRegion){
 // Skin hue mask is applied separately from darker painted hair; preserve original highlights/shading.
 // Avoid tinting rectangular patches of brown hair on either side of the forehead.
 const faceY=head?ny:y/cut,near=direction===1?nx:direction===3?1-nx:Math.abs(nx-.5);
 const inFace=direction!==2&&near<(direction===0?.39:.62)&&faceY>marks.y-.31;
 const skinMix=inFace&&skinLike?Math.max(0,Math.min(1,(g-115)/42,(r-161)/50)):0;
 if(skinMix){for(let k=0;k<3;k++)a[i+k]*=1+(skin[k]-1)*skinMix}
 if(settings.hairColor!=='chestnut'&&r>=g&&g>=b&&r-g<82&&r<232){
  // Grade the painted chestnut midtone against a fixed reference. Subtracting the
  // selected dye's own luminance would make all the neutral shades nearly equal.
  const front=direction===0;
  const centre=front?marks.grid.center:direction===2?0:direction===1?marks.eyes[0]:1-marks.eyes[0];
  const dr=front?nx-centre:near-centre;
  const zone=(dr/(front?.32:.23))**2+((faceY-marks.y-.066)/.21)**2;
  const earX=front?marks.ear-.5:direction===1?marks.ear:1-marks.ear;
  const ear=((faceY-marks.r)/.106)**2+((near-earX)/.073)**2;
  const protect=direction===2?0:Math.max(0,Math.min(1,1.48-Math.min(zone,ear)));
  if(protect<1&&!(inFace&&skinLike&&g>=139)){
   const light=.30*r+.59*g+.11*b;
   const strength=.93*Math.max(0,Math.min(1,(light-21)/39,(222-light)/45))*(1-skinMix)*(1-protect);
   for(let k=0;k<3;k++){
    const tone=hair[k]+(light-105)*.91;
    a[i+k]+=strength*(Math.max(5,Math.min(250,tone))-a[i+k]);
   }
  }
 }
 if(head&&direction!==2&&settings.eyes!=='amber'&&r<157&&r-g>5&&Math.abs(ny-marks.y)<.085&&marks.eyes.some(ex=>((nx-ex)/.071)**2+((ny-marks.y)/.085)**2<1))tint(i,iris,.77)
 }else{
  if(settings.skin!=='warm'&&skinLike&&r-g>18&&g-b>20&&ny<.77&&((nx<.30||nx>.70)||ny<.47)){for(let k=0;k<3;k++)a[i+k]=Math.min(255,a[i+k]*skin[k])}
  if(settings.outfit!=='sage'&&ny>.31&&ny<.72&&g>=r*.81&&g<=r*1.25&&g>b*1.14&&r-g<35&&g>54&&g<175)tint(i,coat,.73)
 }
 }
 q.putImageData(b,0,0);return c
}
function faceDetails(q,box,d,s){if(d===2)return;const {x,y,w,h}=box,f=features(s,d),ey=y+h*f.y;
 const eyes=f.eyes.map(v=>x+w*v);
 // Tiny painted noses have few source pixels. Add a style-specific bridge and tip
 // inside the front-facing plate, keeping profile silhouette work in headWarp.
 if(d===0&&s.nose!=='natural'&&s.hair!==10){
  const [rise,span,bend,offset]={
   button:[.005,.018,.019,.004],defined:[.052,.029,.023,.003],
   straight:[.046,.014,.009,0],upturned:[.007,.025,-.018,-.009]
  }[s.nose];
  q.save();q.translate(x+w*f.n,y+h*(f.z+offset));q.lineCap='round';
  q.lineWidth=Math.max(.8,w*.011);q.strokeStyle=s.skin==='deep'?'#4d201ec2':'#a36244a6';
  q.beginPath();q.moveTo(-w*span*.32,-h*rise);q.quadraticCurveTo(-w*span*.56,-h*rise*.34,-w*span,0);
  q.quadraticCurveTo(0,h*bend,w*span,0);q.stroke();q.restore();
 }
 if(s.mouth!=='natural'&&d===0&&s.hair!==10){
  const [length,arc,thickness]={smile:[.054,.028,.011],small:[.024,.007,.009],wide:[.070,.011,.010],soft:[.038,.004,.008],pout:[.033,.016,.018]}[s.mouth];
  const mx=x+w*f.m,my=y+h*f.t;
  q.save();q.lineCap='round';q.lineWidth=Math.max(.87,w*thickness);
  q.strokeStyle=s.skin==='deep'?'#55251fce':'#9d4936b3';q.beginPath();
  q.moveTo(mx-w*length,my);q.quadraticCurveTo(mx,my+h*arc,mx+w*length,my);
  q.stroke();q.restore()
 }
 if(s.face==='freckles'||s.face==='rosy'||s.face==='sun'||s.face==='beauty'){q.save();q.fillStyle=s.face==='freckles'?'#a96c496f':'#d97b644e';
 for(const a of eyes){const xx=a+(d===1?.03:d===3?-.03:0)*w;if(s.face==='beauty'){if(a===eyes[0]){q.fillStyle='#795741';q.beginPath();q.arc(xx+w*.055,ey+h*.09,Math.max(1,w*.016),0,6.283);q.fill()}}else if(s.face==='rosy'||s.face==='sun'){q.beginPath();q.ellipse(xx,ey+h*.12,w*(s.face==='sun'?.085:.052),h*.032,0,0,Math.PI*2);q.fill()}else for(let k=0;k<3;k++){q.beginPath();q.arc(xx+(k-1)*w*.024,ey+h*.11+(k%2)*h*.018,Math.max(.6,w*.006),0,Math.PI*2);q.fill()}}q.restore()}

}
function neckAccessory(q,x,y,w,d,s){if(s.accessory==='scarf'){q.save();q.fillStyle='#8f4d3d';q.strokeStyle='#583a2f';q.lineWidth=1;let k=w*.24;q.beginPath();q.ellipse(x,y+1,k,w*.075,.03,0,Math.PI*2);q.fill();q.stroke();q.fillStyle='#bb7657';q.beginPath();q.ellipse(x,y-1,k*.92,w*.036,0,0,Math.PI*2);q.fill();if(d!==2){q.fillStyle='#a95d47';q.beginPath();q.moveTo(x+w*.14,y);q.lineTo(x+w*.23,y+w*.30);q.lineTo(x+w*.04,y+w*.24);q.closePath();q.fill();q.stroke()}q.restore()}else if(s.accessory==='brooch'&&d!==2){q.save();const dx=d===0?w*.12:d===1?-w*.04:w*.04;let r=w*.065;q.fillStyle='#684831';q.beginPath();q.arc(x+dx,y+w*.14,r,0,Math.PI*2);q.fill();q.fillStyle='#d3aa60';q.beginPath();q.arc(x+dx,y+w*.14,r*.75,0,Math.PI*2);q.fill();q.fillStyle='#fff1bb';q.beginPath();q.arc(x+dx-r*.23,y+w*.14-r*.21,r*.25,0,Math.PI*2);q.fill();q.restore()}}
const buildCanvas=(art,w,h)=>{const c=art.createCanvas(w,h);c.width=w;c.height=h;return c};
function headWarp(art,im,s,d,blink=false){
 if(d===2||(!blink&&['faceShape','eyeShape','nose','mouth','ears'].every(k=>s[k]==='natural')))return im;
 const c=buildCanvas(art,im.width,im.height),q=c.getContext('2d',{willReadFrequently:true});q.drawImage(im,0,0);const w=c.width,h=c.height,src=q.getImageData(0,0,w,h),dst=q.createImageData(w,h),a=src.data,b=dst.data;
 const front=d===0,f=features(s,d),fields=[];
 const eye=blink?[1.06,.10]:{round:[.95,1.35],narrow:[1.2,.56],wide:[1.29,1.36],sleepy:[1.06,.72],sharp:[1.23,.72]}[s.eyeShape];
 if(eye)for(const ex of f.eyes){
  const sign=front?Math.sign(ex-.5):d===1?1:-1;
  fields.push([ex,f.y,.145,.133,...eye,0,sign*(s.eyeShape==='sharp'?-.38:s.eyeShape==='sleepy'?.34:0)]);
 }
 if(s.nose!=='natural'){
  const n={button:[.55,.68,.004],defined:[1.6,1.55,.002],straight:[.73,1.55,0],upturned:[1.2,.9,-.027]}[s.nose];
  fields.push([f.n,f.z,.118,.076,...n]);
 }
 if(s.mouth!=='natural'){
  const m={small:[.56,1,0],wide:[1.7,1,0],smile:[1.22,1.55,.009],soft:[.78,.73,-.007],pout:[.91,1.65,.009]}[s.mouth];
  fields.push([f.m,f.t,.161,.083,...m,0,s.mouth==='smile'?-2.5:0]);
 }
 if(s.ears!=='natural'){
  const e={round:[1.34,1.09,.002],pointed:[1.16,1.56,-.044],small:[.62,.64,0],large:[1.51,1.4,0]}[s.ears];
  for(const ex of front?[1-f.ear,f.ear]:[f.ear])fields.push([ex,f.r,.15,.16,...e]);
 }
 if(s.faceShape!=='natural'){
  const [a,b]={heart:[.74,.99],long:[.91,1.18],oval:[.86,1.07],angular:[1.26,1],round:[1.21,.94]}[s.faceShape];
  fields.push([front?f.grid.center:f.m,f.t+.012,front?f.grid.fifth*2.83:.36,Math.min(.203,f.t-f.y+.017),a,b,0]);
 }
 // Sub-pixel displacement keeps small facial changes visible. Sample premultiplied
 // colours so that translucent outlines cannot pull black into a painted edge.
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  let X=i/w,Y=j/h;
  for(const [cx,cy,rx,ry,sx,sy,shift,tilt=0,curve=0] of fields){
   const dx=X-cx,dy=Y-cy,m=(dx/rx)**2+(dy/ry)**2;
   if(m<1){const k=(1-m)**2;X-=dx*(1-1/sx)*k;Y-=(dy*(1-1/sy)+shift+dx*tilt+dx*dx*curve)*k}
  }
  const u=Math.min(w-1,Math.max(0,X*w)),v=Math.min(h-1,Math.max(0,Y*h)),x0=u|0,y0=v|0,fx=u-x0,fy=v-y0;
  const A=4*(y0*w+x0),B=A+(x0===w-1?0:4),C=A+(y0===h-1?0:w*4),D=C+B-A,out=4*(j*w+i);
  const wa=a[A+3]*(1-fx)*(1-fy),wb=a[B+3]*fx*(1-fy),wc=a[C+3]*(1-fx)*fy,wd=a[D+3]*fx*fy,t=wa+wb+wc+wd;
  b[out+3]=t;
  if(t>0)for(let k=0;k<3;k++)b[out+k]=(a[A+k]*wa+a[B+k]*wb+a[C+k]*wc+a[D+k]*wd)/t;
 }
 q.putImageData(dst,0,0);return c
}
export const resolveSuit=s=>({...s,...({traveler:{top:'vest',bottom:'long',outfit:'sage',bottomColor:'brown'},herbalist:{top:'jacket',bottom:'cropped',outfit:'sage',bottomColor:'olive'},guard:{top:'coat',bottom:'long',outfit:'rust',bottomColor:'charcoal'},sailor:{top:'sailor',bottom:'cropped',outfit:'navy',bottomColor:'sand'},woodsman:{top:'linen',bottom:'overalls',outfit:'cream',bottomColor:'olive'},courier:{top:'embroidered',bottom:'long',outfit:'rust',bottomColor:'navy'}}[s.suit]||{})});
function wardrobe(art,body,cut,s,d,p,pose){
 const q=body.getContext('2d',{willReadFrequently:true}),w=body.width,h=body.height,source=q.getImageData(0,0,w,h),a=source.data;
 const layers=[{key:s.top==='vest'?null:'top-'+s.top+'-'+d+'.webp',color:s.outfit==='sage'?null:OPTIONS.outfit[s.outfit][1],start:0,end:s.top==='coat'?.55:.49},{key:s.bottom==='breeches'?null:'bottom-'+s.bottom+'-'+d+'.webp',color:s.bottomColor==='brown'?null:OPTIONS.bottomColor[s.bottomColor][1],start:s.top==='coat'?.55:.49,end:s.bottom==='cropped'?.79:.82},{key:s.shoes==='boots'?null:'shoe-'+s.shoes+'-'+d+'.webp',color:s.shoeColor==='brown'?null:OPTIONS.shoeColor[s.shoeColor][1],start:s.shoes==='riding'?.74:.82,end:1.01}];
 for(let n=0;n<layers.length;n++){const {key,color,start,end}=layers[n];if(!key&&!color)continue;const mask=buildCanvas(art,w,h),mq=mask.getContext('2d'),md=mq.createImageData(w,h);let l=w,r=-1,t=h,b=-1;
 for(let y=cut;y<h;y++)for(let x=0;x<w;x++){const i=4*(y*w+x),v=(y-cut)/(h-cut);if(v<start||v>=end||a[i+3]<25)continue;const [R,G,B]=[a[i],a[i+1],a[i+2]],skin=R>145&&R-G>12&&R-G<77&&G-B>12&&G-B<63&&G>85;const nx=x/w;if(n===0&&skin&&(nx<.28||nx>.72))continue;if(n===0&&pose>=12&&key&&Math.abs(x-p.headCenter)>p.headWidth*.53)continue;md.data[i+3]=a[i+3];l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
 if(r<l||b<t)continue;mq.putImageData(md,0,0);
 const layer=buildCanvas(art,w,h),lq=layer.getContext('2d');if(key&&art.images[key]){const im=art.images[key];if(s.bottom==='overalls'&&n===1){const crop=Math.floor(im.height*.29);lq.drawImage(im,0,crop,im.width,im.height-crop,l,t,r-l+1,b-t+1)}else lq.drawImage(im,l,t,r-l+1,b-t+1)}else lq.drawImage(body,0,0);
 if(color){const v=lq.getImageData(0,0,w,h),p=v.data;for(let i=0;i<p.length;i+=4){if(p[i+3]<16)continue;const lum=.3*p[i]+.59*p[i+1]+.11*p[i+2],base=.3*color[0]+.59*color[1]+.11*color[2];for(let k=0;k<3;k++)p[i+k]=p[i+k]*.22+(color[k]+(lum-base)*.9)*.78}lq.putImageData(v,0,0)}
 lq.globalCompositeOperation='destination-in';lq.drawImage(mask,0,0);q.save();q.globalAlpha=key?(pose>=12?.62:.78):.85;q.drawImage(layer,0,0);q.restore();
 }return body
}
function composeModular(art,input,d,pose){
 const s=resolveSuit(input),female=s.gender==='female',key=avatarFrameKey(art.catalog,s.gender,d,pose),im=art.images[key],p=art.catalog.frames[key],blink=(pose===7||pose===17);if(!im||!p)throw Error('缺少角色素材 '+key);
 const out=buildCanvas(art,384,448),q=out.getContext('2d',{willReadFrequently:true});q.translate(64,64);
 const [sx,sy]=({standard:[1,1],slim:[.88,1],sturdy:[1.13,.98],petite:[.91,.88],tall:[.94,1.035]})[s.body];
 const sc=Math.min(274/im.height,230/(im.width*sx)),iw=im.width*sc*sx,ih=im.height*sc*sy,left=(256-iw)/2,top=309-ih,cut=p.cut,cy=top+cut*sc*sy,hc=left+p.headCenter*sc*sx;
 // Keep the painted body pose; use masked fabric art and independent painted accessory layers.
 let body=wardrobe(art,colorize(art,im,s,{bodyFull:true,direction:d,cut}),cut,s,d,p,pose);
 // The two generated north/south contact cycles sometimes repeat the same supporting foot.
 // Reverse the symmetric torso only for these specified phases; keep face/hair and asymmetric accessory layers facing their actual direction.
 if(art.catalog.mirrorTorso?.[s.gender]?.[d]?.includes(pose)){
  const c=buildCanvas(art,im.width,im.height),cq=c.getContext('2d');cq.drawImage(body,0,0);cq.clearRect(0,cut-1,im.width,im.height-cut+1);cq.save();cq.translate(im.width,0);cq.scale(-1,1);cq.drawImage(body,0,cut-1,im.width,im.height-cut+1,0,cut-1,im.width,im.height-cut+1);cq.restore();body=c;
 }
 const plate=headPlate(art,s,d),head=plate.head;
 const hl=Math.max(0,Math.floor(p.headCenter-p.headWidth*.62)),hr=Math.min(im.width,Math.ceil(p.headCenter+p.headWidth*.62)),headCropW=hr-hl;
 const scale=(cut*sc*sy)/(s.hair===10?72:74);
 const hw=plate.headW*scale,hh=plate.headH*scale,hx=hc+plate.headX*scale,hy=cy-plate.headH*scale*(s.hair===10?features(s,d).chin:74/plate.headH)+3;
 const bw=Math.max(45,p.headWidth*sc*sx*.79),moving=[1,2,3,4,5,6,8,9,10,11].includes(pose),phase=[1,4,8,9].includes(pose)?1:[2,5,10,11].includes(pose)?-1:0,headSway=moving?phase*.024:0;
 function pivot(x,y,angle,draw){q.save();q.translate(x,y);q.rotate(angle);q.translate(-x,-y);draw();q.restore()}
 function backLayer(){if(s.back==='none')return;const a=art.images[s.back+'-'+d+'.webp']||art.images['back-'+s.back+'-'+d+'.webp'];if(!a)return;const cape=['cape','cloak','groveCape'].includes(s.back);let w=bw*(s.back==='cloak'?1.49:cape?1.38:s.back==='satchel'?.91:1.04)*(d===1||d===3?.78:1),h=w*a.height/a.width;const x=hc-w/2+(d===1?bw*.36:d===3?-bw*.36:0);let y=cy+5;if(cape){h=Math.min(306-cy,Math.max(h,(309-cy)*.55));y-=4}pivot(hc,cy+4,cape?headSway*3.1:headSway*.45,()=>q.drawImage(a,x,y,w,h));}
 if(s.back!=='none'&&d!==2)backLayer();
 {const c=buildCanvas(art,im.width,im.height),cq=c.getContext('2d');cq.drawImage(body,0,0);cq.clearRect(hl,0,headCropW,cut-(s.hair===0?1:4));
 if(s.hair!==0){
  // Remove the old bob tips outside the neck. Keep the collar and raised hands.
  const radius=p.headWidth*(d===1||d===3?.166:.23);
  cq.clearRect(hl,cut-4,p.headCenter-radius-hl,7);
  cq.clearRect(p.headCenter+radius,cut-4,hr-p.headCenter-radius,7);
 }q.drawImage(c,left,top,iw,ih)}
 if(s.back!=='none'&&(d===2||(['cape','cloak','groveCape'].includes(s.back)&&d===0)))backLayer();
 if(['cape','cloak','groveCape'].includes(s.back)&&d===0&&[12,13,14,15,18,19].includes(pose)){const hands=buildCanvas(art,im.width,im.height),hq=hands.getContext('2d');hq.drawImage(body,0,0);const a=hq.getImageData(0,0,im.width,im.height),buf=a.data;for(let y=0;y<im.height;y++)for(let x=0;x<im.width;x++){const i=(y*im.width+x)*4,R=buf[i],G=buf[i+1],B=buf[i+2];if(y<cut-3||y>cut+(im.height-cut)*.49||!(R>145&&R-G>12&&R-G<80&&G-B>12&&G-B<76&&G>84))buf[i+3]=0}hq.putImageData(a,0,0);q.drawImage(hands,left,top,iw,ih)}
 if(['pack','satchel','trailPack','sprout'].includes(s.back)&&d===0){q.save();q.lineCap='round';q.strokeStyle='#76543d';q.lineWidth=3.2;for(const sign of [-1,1]){q.beginPath();q.moveTo(hc+sign*bw*.29,cy+5);q.lineTo(hc+sign*bw*.32,cy+(309-cy)*.32);q.stroke()}q.restore()}
 pivot(hc,cy,headSway,()=>{q.drawImage(head,hx,hy,hw,hh);
  q.save();q.translate(hx,hy);q.scale(scale,scale);q.translate(-plate.headX,-plate.headY);
  const eyelid='rgb('+[251,206,165].map((v,i)=>Math.round(v*OPTIONS.skin[s.skin][i+1])).join(',')+')';
  paintExpression(q,{studio:{...plate,s,eyelid},side:d===1?-1:d===3?1:0,back:d===2,blink:blink||pose===15?1:0});
  q.restore()});
 neckAccessory(q,hc,cy,p.headWidth*sc*sx,d,s);smallNeckAccessory(q,hc,cy,bw,d,s);
 if(s.hat!=='none'){const a=art.images['hat-'+s.hat+'-'+d+'.webp'];if(s.hat==='hood'){const w=p.headWidth*sc*sx*1.38,h=Math.min(hh*1.13,w*a.height/a.width),y=Math.max(3,cy-h+9);const previous=buildCanvas(art,256,320);previous.getContext('2d').drawImage(out,-64,-64);pivot(hc,cy,headSway,()=>q.drawImage(a,hc-w/2,y,w,h));if(d!==2){q.save();q.beginPath();q.ellipse(hc+(d===1?-w*.15:d===3?w*.15:0),y+h*.66,w*(d===0?.33:.25),h*.29,0,0,6.283);q.clip();q.drawImage(previous,0,0);q.restore()}}else{const w=p.headWidth*sc*sx*(s.hat==='straw'?1.38:1.15),h=Math.min(w*a.height/a.width,Math.max(35,hh*.67));pivot(hc,cy,headSway,()=>q.drawImage(a,hc-w/2,Math.min(hy+hh*.27-h*.62,hy+hh*(features(s,d).y-.08)-h),w,h))}}
 // Keep the same ground line across views even with a wide hat or swinging cloak.
 const result=buildCanvas(art,256,320),rq=result.getContext('2d'),rgba=q.getImageData(0,0,out.width,out.height).data;
 let lo=out.width,hi=0,up=out.height,down=0;
 for(let y=0;y<out.height;y++)for(let x=0,o=4*y*out.width;x<out.width;x++,o+=4){
  if(rgba[o+3]<=12)continue;
  if(x<lo)lo=x;if(x>hi)hi=x;if(y<up)up=y;if(y>down)down=y;
 }
 const factor=Math.min(1,247/(hi-lo+1),305/(down-up+1));
 const ox=Math.min(251-factor*hi,Math.max(4-factor*lo,128-factor*192));
 rq.drawImage(out,ox,309-factor*(down+1),out.width*factor,out.height*factor);
 result.faceBox={x:ox+factor*(64+hx),y:309+factor*(64+hy-down-1),w:factor*hw,h:factor*hh};
 return result
}
function faceAccessory(q,x,y,w,h,d,s){if(d===2)return;q.save();const f=features(s,d),ex=x+w*f.ear,ey=y+h*(f.r+.07);if(s.accessory==='earring'){q.strokeStyle='#6a4b30';q.lineWidth=1.5;q.fillStyle='#d3a754';q.beginPath();q.ellipse(ex,ey,w*.023,h*.035,0,0,6.283);q.fill();q.stroke();q.fillStyle='#f7e2a5';q.beginPath();q.arc(ex-w*.007,ey-h*.012,w*.007,0,6.283);q.fill()}else if(s.accessory==='leafpin'){q.translate(x+w*(d===1?.42:.72),y+h*.27);q.rotate(-.6);q.fillStyle='#647f58';q.strokeStyle='#cfbd7c';q.lineWidth=1.3;q.beginPath();q.ellipse(0,0,w*.1,h*.028,0,0,6.283);q.fill();q.stroke();q.strokeStyle='#e1ce9a';q.beginPath();q.moveTo(-w*.075,0);q.lineTo(w*.075,0);q.stroke()}q.restore()}
function smallNeckAccessory(q,x,y,w,d,s){if(d===2)return;q.save();if(s.accessory==='ribbon'){q.fillStyle='#8f554d';q.strokeStyle='#5d3a36';q.lineWidth=1.1;for(const sign of [-1,1]){q.beginPath();q.moveTo(x,y+6);q.quadraticCurveTo(x+sign*w*.29,y-w*.02,x+sign*w*.21,y+w*.13);q.closePath();q.fill();q.stroke()}q.fillStyle='#ba7c68';q.beginPath();q.arc(x,y+7,w*.055,0,6.283);q.fill()}else if(s.accessory==='pendant'){q.strokeStyle='#745239';q.lineWidth=1.5;q.beginPath();q.moveTo(x-w*.21,y);q.lineTo(x,y+w*.27);q.lineTo(x+w*.21,y);q.stroke();q.fillStyle='#bb9763';q.strokeStyle='#795941';q.beginPath();q.ellipse(x,y+w*.28,w*.07,w*.09,0,0,6.283);q.fill();q.stroke()}q.restore()}
export const MOTION={idle:[0,16,7,17],walk:[1,4,2,5],run:[8,9,10,11],ready:[12],attack:[12,13,14,12],skill:[12,19,19,14,12],hurt:[12,15,15,12],greet:[0,18,18,0]};
export const MOTION_FPS={idle:2,walk:8,run:12,ready:2,attack:7,skill:5,hurt:6,greet:4};
export const NPC_MOTION={idle:[0],walk:[2,1,3,1]};
export function avatarFrameKey(catalog,gender,d,pose){return catalog.avatarPoseKeys?.[gender]?.[d]?.[pose]??((gender==='female'?'female-':'player-')+d+'-'+(gender==='female'?[0,1,2,3,2,1,3,0,3,1,3,2][pose]??0:pose%12)+'.webp')}
export function compose(art,input,d,pose){const s=normalize(input);if(!Number.isInteger(d)||d<0||d>3||!Number.isInteger(pose)||pose<0||pose>=art.catalog.playerPoses.length)throw Error('不支援的方向或姿勢');return composeModular(art,s,d,pose)}
export function renderFrames(art,preset,{count=art.catalog.playerPoses.length}={}){return Array.from({length:4},(_,d)=>Array.from({length:count},(_,p)=>compose(art,preset,d,p)))}
export function createFrameCache(art,preset){const data=Array.from({length:4},()=>[]);return (d,p)=>data[d][p]??(data[d][p]=compose(art,preset,d,p))}
export function poseAt(action,time){time=Math.max(0,Number(time)||0);if(action==='idle'){const t=time%5.2;return t>=5.02?7:t>=3.62&&t<3.78?17:Math.floor(t*2)%2===0?0:16}const row=MOTION[action]||MOTION.idle;return row[Math.floor(time*(MOTION_FPS[action]||2))%row.length]}
export function npcPoseAt(action,time){const row=NPC_MOTION[action]||NPC_MOTION.idle;return row[Math.floor(Math.max(0,time||0)*6)%row.length]}

// A travel sprite has an articulated body. Keep each hair drawing intact,
// including the twin tails and braid that fall below the collar. Register by
// chin / nape instead of cutting every drawing along a common horizontal line.
export function headPlate(art,s,d){
 const k=s.hair,side=d===1||d===3,back=d===2;
 const key=avatarFrameKey(art.catalog,s.gender,d,0),p=art.catalog.frames[key];
 const painted52=k===10,anchors=painted52?features(s,d):null;
 const chin=painted52?anchors.chin:(
  back ? [1,.80,.94,.73,.94,.92,.79,.78,.79,.79] :
  side ? [.94,.80,.95,.73,.91,.92,.78,.78,.77,.79] :
  [.94,.82,.99,.91,.89,.92,.82,.82,.81,.84]
 )[k];
 let src=art.images['head-'+k+'-'+d+'.webp'],centre=.5;
 if(painted52){
  src=art.images[(s.gender==='female'?'braided':'traveler')+'-'+d+'.webp'];
  centre=anchors.neck;
 }
 if(k===0){
  const l=Math.max(0,Math.floor(p.headCenter-p.headWidth*.62)),r=Math.min(p.w,Math.ceil(p.headCenter+p.headWidth*.62));
  src=buildCanvas(art,r-l,p.cut+4);
  const q=src.getContext('2d'),w=src.width,h=src.height;
  centre=(p.headCenter-l)/w;
  q.beginPath();q.moveTo(0,0);q.lineTo(w,0);q.lineTo(w,h*.88);
  q.quadraticCurveTo(w*.48,h*(back?1.11:1.09),0,h*.88);q.closePath();q.clip();
  q.drawImage(art.images[key],l,0,w,h,0,0,w,h);
 }else if(side&&!painted52)centre=d===1?[.5,.47,.48,.426,.475,.46,.50,.47,.46,.49][k]:[.5,.53,.52,.574,.525,.54,.50,.53,.54,.51][k];
 const neutral=s.hairColor==='chestnut'&&s.skin==='warm'&&s.eyes==='amber';
 const painted=headWarp(art,neutral?src:painted52?colorize52(art,src,s,d):colorize(art,src,s,{head:true,direction:d,style:k}),s,d);
 const head=buildCanvas(art,painted.width,painted.height),q=head.getContext('2d'),w=head.width,h=head.height;
 // Jaw variation is confined to the lower face in headWarp.
 if([3,4,5,6,7,8,9].includes(k)){
  // Trim only the neck and painted undershirt. The outer locks may extend
  // past the shoulders, particularly in the side view of a braid.
  const cx=(side?(d===1?.44:.56):.5)*w;
  const radius=w*(side?.185:.24);
  q.beginPath();q.moveTo(0,0);q.lineTo(w,0);q.lineTo(w,h);
  q.lineTo(cx+radius,h);q.lineTo(cx+radius,h*(chin+.018));
  q.quadraticCurveTo(cx,h*(chin+.08),cx-radius,h*(chin+.018));
  q.lineTo(cx-radius,h);q.lineTo(0,h);q.closePath();q.clip();
 }
 q.drawImage(painted,0,0);
 faceDetails(q,{x:0,y:0,w,h},d,s.accessory==='glasses'?{...s,accessory:'none'}:s);faceAccessory(q,0,0,w,h,d,s);
 const height=(painted52?(s.gender==='female'?73:72):74)/chin,width=height*w/h;
 const box={head,headX:-centre*width,headY:painted52?-82:-80,headW:width,headH:height};
 return {...box,...register(features(s,d),s,d,box)};
}

// Local contours belong to the two new paintings. They keep the face, ears,
// brows and neck under the hanging locks in the correct dye group.
const skinContours52={
 male:[
  [[119,235],[121,200],[138,202],[168,164],[177,211],[185,222],[174,187],[202,245],[229,255],[206,229],[209,178],[218,151],[243,148],[274,159],[274,192],[288,179],[300,205],[304,252],[294,271],[304,258],[304,270],[295,284],[313,267],[327,236],[341,244],[339,268],[314,301],[298,301],[282,330],[286,353],[220,402],[191,400],[138,354],[126,302],[111,306],[83,278],[81,249],[95,232],[103,265],[126,292],[119,267],[134,275]],
  [[76,231],[73,186],[90,147],[110,139],[113,159],[102,197],[125,165],[133,182],[154,199],[169,224],[155,251],[177,226],[191,243],[183,219],[200,236],[196,265],[204,249],[203,279],[225,257],[231,235],[254,215],[271,211],[286,228],[284,261],[260,279],[267,306],[259,335],[273,318],[265,348],[178,398],[26,374],[33,244]],
  [],[[365,231],[365,202],[350,152],[343,148],[323,169],[303,194],[301,173],[285,198],[278,223],[290,246],[272,225],[258,244],[266,222],[251,240],[254,269],[245,254],[242,280],[224,259],[209,232],[185,217],[171,221],[160,242],[168,268],[184,281],[178,305],[186,335],[173,317],[175,345],[263,395],[388,376],[406,251]]
 ],
 female:[
  [[126,236],[136,186],[148,172],[149,198],[160,216],[154,185],[165,146],[182,123],[195,119],[199,167],[219,221],[229,231],[210,190],[232,219],[252,232],[233,198],[229,155],[248,179],[276,201],[260,183],[302,210],[324,218],[324,254],[310,282],[324,273],[320,291],[335,279],[348,251],[357,249],[357,272],[340,299],[313,302],[296,321],[229,386],[154,338],[135,302],[123,300],[100,278],[90,247],[98,229],[111,238],[117,270],[145,291],[128,267],[144,280],[129,257]],
  [[75,210],[69,177],[76,142],[92,119],[100,118],[110,157],[135,190],[123,166],[160,211],[191,236],[220,243],[210,230],[227,229],[248,205],[261,206],[276,226],[274,256],[247,277],[249,310],[237,326],[244,321],[241,337],[190,370],[33,366],[35,226]],
  [],[[358,219],[367,205],[367,171],[357,141],[340,122],[325,125],[316,153],[303,181],[305,165],[273,207],[249,229],[221,242],[222,232],[204,227],[188,216],[176,219],[164,236],[167,260],[200,290],[199,317],[217,344],[257,381],[404,370],[400,227]]
 ]
};
function colorize52(art,img,s,d){
 const w=img.width,h=img.height,c=buildCanvas(art,w,h),q=c.getContext('2d',{willReadFrequently:true});
 const hair=OPTIONS.hairColor[s.hairColor][1],skin=OPTIONS.skin[s.skin].slice(1),iris=OPTIONS.eyes[s.eyes][1];
 const marks=features(s,d),front=d===0,back=d===2;
 const start=skinContours52[s.gender][d];
 if(start.length){
  q.beginPath();for(const [x,y] of start)q.lineTo(x,y);q.closePath();
  q.fillStyle='#fff';q.fill();
  if(s.gender==='female'&&!front){
   q.globalCompositeOperation='destination-out';
   const sign=d===1?1:-1;
   q.lineWidth=7;q.beginPath();
   if(sign>0){q.moveTo(194,232);q.bezierCurveTo(203,266,173,312,192,352)}
   else{q.moveTo(253,226);q.bezierCurveTo(248,284,278,324,253,353)}
   q.stroke()
  }
 }
 const mask=q.getImageData(0,0,w,h).data;
 q.globalCompositeOperation='source-over';q.clearRect(0,0,w,h);q.drawImage(img,0,0);
 const source=q.getImageData(0,0,w,h),p=source.data;
 const clamp=v=>Math.max(0,Math.min(1,v));
 const eyeX=marks.eyes.map(v=>v*w),eyeY=marks.y*h;
 for(let i=0;i<p.length;i+=4){
  if(p[i+3]<4)continue;
  const x=(i>>2)%w,y=Math.floor(i/(4*w));
  const r=p[i],g=p[i+1],b=p[i+2],l=.3*r+.59*g+.11*b;
  const face=mask[i+3]/255;
  const brow=front?y>eyeY-38&&y<eyeY-10:y>eyeY-40&&y<eyeY-16;
  const near=!back&&eyeX.some(ex=>Math.abs(x-ex)<37);
  const contact=near&&Math.abs(y-eyeY)<21;
  // Keep eye whites, highlights and the dark lash line outside the skin wash.
  const dye=face*clamp((l-54)/76)*(contact&&l<160?0:1);
  const color=clamp((l-14)/37)*clamp((254-l)/68)*Math.max(1-face,brow&&near?clamp((137-l)/62):0);
  const eye=contact&&s.eyes!=='amber'&&eyeX.some(ex=>((x-ex)/(front?16:7))**2+((y-eyeY)/(front?15:17))**2<1);
  for(let k=0;k<3;k++){
   let v=p[i+k]*(1+(skin[k]-1)*dye);
   if(s.hairColor!=='chestnut'){
    const target=hair[k]+(l-102)*.92;
    v+=.91*color*(Math.max(8,Math.min(252,target))-v)
   }
   if(eye){
    const weight=clamp((l-25)/47)*clamp((210-l)/54);
    v+=.95*weight*(iris[k]+(l-91)*.84-v)
   }
   p[i+k]=v
  }
 }
 q.putImageData(source,0,0);return c
}
