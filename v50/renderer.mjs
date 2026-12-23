export const PRESET_KEY='bantu-character-preset-v1';
export const DEFAULT={version:3,name:'旅人',gender:'male',body:'standard',hair:0,hairColor:'chestnut',skin:'warm',eyes:'amber',face:'natural',faceShape:'natural',eyeShape:'natural',nose:'natural',mouth:'natural',ears:'natural',top:'vest',outfit:'sage',bottom:'breeches',bottomColor:'brown',shoes:'boots',shoeColor:'brown',suit:'none',hat:'none',back:'none',accessory:'none'};
export const OPTIONS={
 gender:{male:'男性',female:'女性'},body:{standard:'標準',slim:'纖細',sturdy:'健壯',petite:'嬌小',tall:'高挑'},
 hair:['原型髮型','雙束長髮','鮑伯短髮','編髮','波浪中長髮','高馬尾','俐落後梳','低髮髻','直順長髮','蓬鬆捲髮'],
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
 back:{none:'無背部配飾',pack:'旅行背包',cape:'葉紋披風',satchel:'皮革旅行挎包',cloak:'深青旅行披風'},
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
// Western/eastern heads use mirrored coordinates, except the hand-painted native head.
const FRONT=[
 [45,75,84,60,94,60,102,98,88],[48,79,64,63,76,63,85,94,74],
 [46,80,76,63,89,63,101,95,84],[44,80,77,62,88,62,96,96,84],
 [44,79,76,62,87,62,96,94,83],[43,75,80,59,90,59,99,95,85],
 [44,81,66,63,76,63,84,100,73],[43,79,64,61,75,61,83,96,73],
 [42,80,62,62,73,62,82,98,72],[45,77,68,61,78,61,86,96,76]
];
const PROFILE=[
 [38,0,78,23,88,30,97,66,89],[33,0,61,18,73,25,83,67,72],
 [30,0,74,15,85,20,98,62,86],[29,0,61,16,70,24,79,65,69],
 [28,0,73,16,81,23,94,61,82],[31,0,77,16,86,23,98,62,86],
 [26,0,62,9,72,17,81,64,69],[33,0,58,17,68,24,80,65,68],
 [28,0,57,14,67,21,77,62,65],[36,0,63,21,73,28,83,68,73]
];
export function features(s,d){
 const [a,b,y,n,z,m,t,e,r]=(d===0?FRONT:PROFILE)[s.hair],flip=x=>d===3?1-x/120:x/120;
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
  const centre=front?.5:direction===1?marks.eyes[0]:1-marks.eyes[0];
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
 if(d===0&&s.nose!=='natural'){
  const [rise,span,bend,offset]={
   button:[.005,.018,.019,.004],defined:[.052,.029,.023,.003],
   straight:[.046,.014,.009,0],upturned:[.007,.025,-.018,-.009]
  }[s.nose];
  q.save();q.translate(x+w*f.n,y+h*(f.z+offset));q.lineCap='round';
  q.lineWidth=Math.max(.8,w*.011);q.strokeStyle=s.skin==='deep'?'#4d201ec2':'#a36244a6';
  q.beginPath();q.moveTo(-w*span*.32,-h*rise);q.quadraticCurveTo(-w*span*.56,-h*rise*.34,-w*span,0);
  q.quadraticCurveTo(0,h*bend,w*span,0);q.stroke();q.restore();
 }
 if(s.mouth!=='natural'&&d===0){
  const [length,arc,thickness]={smile:[.054,.028,.011],small:[.024,.007,.009],wide:[.070,.011,.010],soft:[.038,.004,.008],pout:[.033,.016,.018]}[s.mouth];
  const mx=x+w*f.m,my=y+h*f.t;
  q.save();q.lineCap='round';q.lineWidth=Math.max(.87,w*thickness);
  q.strokeStyle=s.skin==='deep'?'#55251fce':'#9d4936b3';q.beginPath();
  q.moveTo(mx-w*length,my);q.quadraticCurveTo(mx,my+h*arc,mx+w*length,my);
  q.stroke();q.restore()
 }
 if(s.face==='freckles'||s.face==='rosy'||s.face==='sun'||s.face==='beauty'){q.save();q.fillStyle=s.face==='freckles'?'#a96c496f':'#d97b644e';
 for(const a of eyes){const xx=a+(d===1?.03:d===3?-.03:0)*w;if(s.face==='beauty'){if(a===eyes[0]){q.fillStyle='#795741';q.beginPath();q.arc(xx+w*.055,ey+h*.09,Math.max(1,w*.016),0,6.283);q.fill()}}else if(s.face==='rosy'||s.face==='sun'){q.beginPath();q.ellipse(xx,ey+h*.12,w*(s.face==='sun'?.085:.052),h*.032,0,0,Math.PI*2);q.fill()}else for(let k=0;k<3;k++){q.beginPath();q.arc(xx+(k-1)*w*.024,ey+h*.11+(k%2)*h*.018,Math.max(.6,w*.006),0,Math.PI*2);q.fill()}}q.restore()}
 if(s.accessory==='glasses'){q.save();q.strokeStyle='#735b45';q.lineWidth=Math.max(1,w*.017);for(const ex of eyes){q.beginPath();q.ellipse(ex,ey,w*.092,h*.065,0,0,Math.PI*2);q.stroke()}if(d===0){q.beginPath();q.moveTo(eyes[0]+w*.092,ey);q.quadraticCurveTo((eyes[0]+eyes[1])/2,ey-h*.026,eyes[1]-w*.092,ey);q.stroke()}q.restore()}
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
  fields.push([front?.5:f.m,f.t,.42,.22,a,b,0]);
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
 const skinShape=['faceShape','eyeShape','nose','mouth','ears'].some(k=>s[k]!=='natural'),newHead=s.hair!==0||skinShape||s.skin!=='warm'||s.eyes!=='amber'||s.face!=='natural'||['glasses','leafpin','earring'].includes(s.accessory);
 let hw=p.headWidth*sc*sx,hh=cut*sc*sy,hx=hc-hw/2,hy=top,head=null;const hl=Math.max(0,Math.floor(p.headCenter-p.headWidth*.62)),hr=Math.min(im.width,Math.ceil(p.headCenter+p.headWidth*.62)),headCropW=hr-hl;
 if(newHead){
 let hi;if(s.hair===0){hi=buildCanvas(art,headCropW,cut+4);hi.getContext('2d').drawImage(im,hl,0,headCropW,cut+4,0,0,headCropW,cut+4)}else hi=art.images['head-'+s.hair+'-'+d+'.webp'];
 if(!hi)throw Error('髮型素材缺失');
 head=headWarp(art,colorize(art,hi,s,{head:true,direction:d,style:s.hair}),s,d,(blink||pose===15)&&s.hair!==0);
 const shape={natural:1,round:1.09,oval:.93,angular:1.06,heart:.97,long:.89}[s.faceShape];if(s.hair===0){hw=headCropW*sc*sx*shape;hh=(cut+4)*sc*sy;hx=hc-((p.headCenter-hl)*sc*sx*shape);hy=cy-hh+4*sc*sy}
 else{
  const side=d===1||d===3;
  // Match painted chin to the neck and allow braids to overlap the shoulders.
  const neck=[0,.77,.92,.86,.93,.94,.88,.88,.85,.87][s.hair];
  hw=p.headWidth*sc*sx*(s.hair>=3?1.09:1.04)*shape;
  hh=Math.min(hw*head.height/head.width/shape,(cy-1)/neck);
  hw=Math.min(hw,hh*head.width/head.height*shape*1.10);
  hy=cy-hh*neck+5;
  hx=hc-hw*(side?(d===1?.535:.465):.5);
 }
 }
 const bw=Math.max(45,p.headWidth*sc*sx*.79),moving=[1,2,3,4,5,6,8,9,10,11].includes(pose),phase=[1,4,8,9].includes(pose)?1:[2,5,10,11].includes(pose)?-1:0,headSway=moving?phase*.024:0;
 function pivot(x,y,angle,draw){q.save();q.translate(x,y);q.rotate(angle);q.translate(-x,-y);draw();q.restore()}
 function backLayer(){if(s.back==='none')return;const a=art.images['back-'+s.back+'-'+d+'.webp'];if(!a)return;const cape=['cape','cloak'].includes(s.back);let w=bw*(s.back==='cloak'?1.49:cape?1.38:s.back==='satchel'?.91:1.04)*(d===1||d===3?.78:1),h=w*a.height/a.width;const x=hc-w/2+(d===1?bw*.36:d===3?-bw*.36:0);let y=cy+5;if(cape){h=Math.min(306-cy,Math.max(h,(309-cy)*.55));y-=4}pivot(hc,cy+4,cape?headSway*3.1:headSway*.45,()=>q.drawImage(a,x,y,w,h));}
 if(s.back!=='none'&&d!==2)backLayer();
 if(newHead){const c=buildCanvas(art,im.width,im.height),cq=c.getContext('2d');cq.drawImage(body,0,0);cq.clearRect(hl,0,headCropW,cut-(s.hair===0?1:4));
 if(s.hair!==0){
  // Remove the old bob tips outside the neck. Keep the collar and raised hands.
  const radius=p.headWidth*(d===1||d===3?.166:.23);
  cq.clearRect(hl,cut-4,p.headCenter-radius-hl,7);
  cq.clearRect(p.headCenter+radius,cut-4,hr-p.headCenter-radius,7);
 }q.drawImage(c,left,top,iw,ih)}else q.drawImage(body,left,top,iw,ih);
 if(s.back!=='none'&&(d===2||(['cape','cloak'].includes(s.back)&&d===0)))backLayer();
 if(['cape','cloak'].includes(s.back)&&d===0&&[12,13,14,15,18,19].includes(pose)){const hands=buildCanvas(art,im.width,im.height),hq=hands.getContext('2d');hq.drawImage(body,0,0);const a=hq.getImageData(0,0,im.width,im.height),buf=a.data;for(let y=0;y<im.height;y++)for(let x=0;x<im.width;x++){const i=(y*im.width+x)*4,R=buf[i],G=buf[i+1],B=buf[i+2];if(y<cut-3||y>cut+(im.height-cut)*.49||!(R>145&&R-G>12&&R-G<80&&G-B>12&&G-B<76&&G>84))buf[i+3]=0}hq.putImageData(a,0,0);q.drawImage(hands,left,top,iw,ih)}
 if(['pack','satchel'].includes(s.back)&&d===0){q.save();q.lineCap='round';q.strokeStyle='#76543d';q.lineWidth=3.2;for(const sign of [-1,1]){q.beginPath();q.moveTo(hc+sign*bw*.29,cy+5);q.lineTo(hc+sign*bw*.32,cy+(309-cy)*.32);q.stroke()}q.restore()}
 if(newHead)pivot(hc,cy,headSway,()=>{q.drawImage(head,hx,hy,hw,hh);faceDetails(q,{x:hx,y:hy,w:hw,h:hh,style:s.hair},d,s);faceAccessory(q,hx,hy,hw,hh,d,s)});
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
 const native=s.hair===0&&!newHead;
 const lx=native?left+hl*sc*sx:hx,ly=native?top:hy,lw=native?headCropW*sc*sx:hw,lh=native?(cut+4)*sc*sy:hh;
 result.faceBox={x:ox+factor*(64+lx),y:309+factor*(64+ly-down-1),w:factor*lw,h:factor*lh};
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
 const chin=(
  back ? [1,.80,.94,.73,.94,.92,.79,.78,.79,.79] :
  side ? [.94,.80,.95,.73,.91,.92,.78,.78,.77,.79] :
  [.94,.82,.99,.91,.89,.92,.82,.82,.81,.84]
 )[k];
 let src=art.images['head-'+k+'-'+d+'.webp'],centre=.5;
 if(k===0){
  const l=Math.max(0,Math.floor(p.headCenter-p.headWidth*.62)),r=Math.min(p.w,Math.ceil(p.headCenter+p.headWidth*.62));
  src=buildCanvas(art,r-l,p.cut+4);
  const q=src.getContext('2d'),w=src.width,h=src.height;
  centre=(p.headCenter-l)/w;
  q.beginPath();q.moveTo(0,0);q.lineTo(w,0);q.lineTo(w,h*.88);
  q.quadraticCurveTo(w*.48,h*(back?1.11:1.09),0,h*.88);q.closePath();q.clip();
  q.drawImage(art.images[key],l,0,w,h,0,0,w,h);
 }else if(side)centre=d===1?[.5,.47,.48,.426,.475,.46,.50,.47,.46,.49][k]:[.5,.53,.52,.574,.525,.54,.50,.53,.54,.51][k];
 const painted=headWarp(art,colorize(art,src,s,{head:true,direction:d,style:k}),s,d);
 const head=buildCanvas(art,painted.width,painted.height),q=head.getContext('2d'),w=head.width,h=head.height;
 const jaw={natural:1,round:1.075,oval:.93,angular:1.053,heart:.97,long:.89}[s.faceShape];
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
 const height=74/chin,width=Math.min(100,Math.max(65,height*w/h))*jaw;
 return {head,headX:-centre*width,headY:-80,headW:width,headH:height};
}
