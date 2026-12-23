const sky=new Set(['peak','snow','orchard','rise','ravine','forest','bank','coast','spring','gorge']);
const films=new Map();
export function prepareWildlife(m,load){
 const key=m.world?.movement==='dive'?'tide':sky.has(m.landform49)?'wind':null;
 if(key==='tide'&&!films.has('reef')){
  films.set('reef',null);
  load(new URL('./reef.webp',import.meta.url).href).then(im=>films.set('reef',im)).catch(()=>films.delete('reef'));
 }
 if(!key||films.has(key))return;
 films.set(key,null);
 load(new URL('./'+key+'.webp',import.meta.url).href).then(im=>films.set(key,im)).catch(()=>films.delete(key))
}
export function layerName(m,l){
 const kind=m.landform49;
 if(m.interior)return ['大廳','內廳'][l]||'室內';
 if(m.world?.movement==='dive'){
  const depth=({W28:[42,28,16,6],W29:[97,73,52,36],W30:[230,176,130,96],W31:[1080,730,475,260]})[m.world.id];
  return ['溝底','深槽','海脊','上緣'][l]+' · 水深 '+(depth?.[l]??30)+' m'
 }
 if(kind==='swell')return ['海面','外海','潮間水道','淺灘'][l];
 if(m.heightStyle==='cave')return ['洞底','下層','石廊','上層'][l];
 if(['peak','rise','snow','volcano','ravine'].includes(kind))return ['山腳','半山腰','高嶺','山巔'][l];
 return ['平地','坡地','高台','丘頂'][l]
}
export function levelAt(m,p){
 return m.elevation?.[Math.round(p.y)*m.w+Math.round(p.x)]??0
}
export function climb(m,p){
 const a=levelAt(m,p.from??p),b=levelAt(m,p),u=p.step?1-p.step/p.duration:1;
 return a+(b-a)*(.5-.5*Math.cos(Math.PI*u))
}
export function wildlife(c,m,v,t,x0,x1,y0,y1,frames=films){
 const deep=m.world?.movement==='dive',sea=m.world?.movement==='water';
 const l=v.player?climb(m,v.player):1,xw=x1-x0,yh=y1-y0;
 const paint=(key,f,x,y,w,alpha=1)=>{
  const im=frames.get(key);if(!im)return;
  const j=Math.floor(f)%64;
  c.save();c.globalAlpha=alpha;c.drawImage(im,(j%8)*128,(j>>3)*128,128,128,x-w/2,y-w/2,w,w);c.restore()
 };
 if(deep){
  const vCam=v,trench=m.world.id==='W31';
  c.fillStyle='rgba(2,13,47,'+((3-l)*.063+(trench?.12:.02))+')';c.fillRect(x0,y0,xw,yh);
  for(let k=0;k<6;k++){
   const v=-vCam.x/vCam.size-8+(k*.23+.058*Math.sin(t*.28+k))*(vCam.w/vCam.size+14);
   const glow=c.createLinearGradient(v,y0,v+.26*yh,y1);
   glow.addColorStop(0,'rgba(118,255,235,'+((.032+l*.021)*(trench?.22:1))+')');glow.addColorStop(1,'#54e0fe00');
   c.fillStyle=glow;c.beginPath();c.moveTo(v,y0);c.lineTo(v+1.4,y0);c.lineTo(v+.26*yh+3.7,y1);c.lineTo(v+.26*yh,y1);c.fill()
  }
  // Reef blooms stay fixed beside the rocks. Each current starts on a distinct cel.
  for(let j=Math.max(0,Math.floor((y0-2)/8));j*8<=Math.min(m.h-1,y1+1);j++){
   for(let i=Math.max(0,Math.floor((x0-2)/10));i*10<=Math.min(m.w-1,x1+1);i++){
    const seed=i*37+j*23+13, x=i*10+3+seed%5,y=j*8+2+seed%4;
    if(x>=m.w-1||y>=m.h-1||m.tiles[y*m.w+x]===25)continue;
    const w=.72+.13*(seed%4);
    paint('reef',t*18+seed,x+.44,y+.97-w*.5,w,.91)
   }
  }
  // The colony is anchored to the sea floor, independently of the camera.
  for(let j=Math.floor(y0/12)-1;j<=Math.ceil(y1/12);j++)for(let i=Math.floor(x0/17)-1;i<=Math.ceil(x1/17);i++){
   const q=13*i+29*j+440,u=t+q;
   const x=17*i+9+Math.sin(q)*5+Math.cos(u*.52)*1.1,y=12*j+6+Math.cos(q)*2.6+.58*Math.sin(u*.91);
   if(x<x0-1||x>x1+1||y<y0-1||y>y1+1)continue;
   const n=Math.round(y)*m.w+Math.round(x);if(m.tiles[n]===25)continue;
   const w=1.06+.38*Math.cos(q*.3);
   const g=c.createRadialGradient(x,y,0,x,y,w);
   g.addColorStop(0,'#8efaf848');g.addColorStop(1,'#8efaf800');c.fillStyle=g;c.fillRect(x-w,y-w,w*2,w*2);
   paint('tide',u*18,x,y,w,.87)
  }
 }else if(sky.has(m.landform49)&&v.phase!=='night'){
  const n=m.landform49==='bank'?1:3;
  for(let j=0;j<n;j++){
   const d=t+j*2.65;
   const x=m.w+1-((d*4.9+m.w*.43)%(m.w+4)),y=m.h*(.41+.14*Math.sin(d*.29))+j*.65;
   if(x<x0-1||x>x1+1||y<y0-1||y>y1+1)continue;
   const w=1.03-j*.12;
   c.fillStyle='#352e3430';c.beginPath();c.ellipse(x+.57,y+1.94,w*.31,w*.126,0,0,Math.PI*2);c.fill();
   paint('wind',(t+j*.24)*59,x,y,w)
  }
 }else if(sea&&v.player){
  const p=v.player,u=p.step?1-p.step/p.duration:1;
  const x=p.from.x+(p.x-p.from.x)*u+.5,y=p.from.y+(p.y-p.from.y)*u+.93;
  for(let k=0;k<3;k++){const q=(t*.51+k/3)%1;c.strokeStyle='rgba(239,255,246,'+(.6*(1-q))+')';c.lineWidth=.036;
   c.beginPath();c.ellipse(x,y,.48+.91*q,.22+.44*q,0,.2,Math.PI-.2);c.stroke()}
 }
}

// Camera-space planes are independent of the collision grid. Foreground motes
// move faster than the diver, distant mist banks slower than the mountain.
const uplands=new Set(['peak','rise','snow','ravine','gorge','volcano','forest','orchard','spring']);
const wrap=(v,w)=>v-Math.floor(v/w)*w;
export function atmosphere(c,m,V,front=false){
 if(!V.player||m.interior)return;
 const deep=m.world?.movement==='dive',sea=m.world?.movement==='water';
 const high=uplands.has(m.landform49);
 if(!deep&&!sea&&!high)return;
 const {x,y,w,h,size:s}=V,t=V.ms*.001,L=climb(m,V.player);
 const floor=-y/s,left=-x/s,W=w/s,H=h/s;
 c.save();c.beginPath();c.rect(0,0,m.w,m.h);c.clip();
 if(!front&&high){
  // Valley haze hugs the lower terraces. Never obscure the landing or steps.
  const shade=V.phase==='night'?'#b5d4fa':m.landform49==='volcano'?'#fdd39a':'#f3fcff';
  c.fillStyle=shade;
  const a=Math.max(0,Math.floor(left)),b=Math.min(m.w,Math.ceil(left+W));
  for(let row=Math.max(0,Math.floor(floor));row<Math.min(m.h,Math.ceil(floor+H));row++){
   for(let j=a,end;j<b;j=end){
    const at=row*m.w+j,level=m.elevation?.[at]??0;
    for(end=j+1;end<b&&m.elevation?.[row*m.w+end]===level;end++);
    if(level<L){c.globalAlpha=Math.min(.21,.085*(L-level));c.fillRect(j,row,end-j,1)}
   }
  }
  c.globalAlpha=1;
  // Broad, soft-edged mist banks, keyed to world position, with no screen
  // snapping when the viewport crosses an integer row.
  for(let i=0;i<6;i++){
   const z=i%2?.73:.89,span=6+(i%3)*2;
   const X=left+wrap(i*14.679+t*.38-left*z,W+2*span)-span;
   const Y=floor+wrap(i*7.87+L*.9-floor*z,H+6)-3;
   c.save();c.translate(X,Y);c.scale(span,1.6+.58*(i%3));
   const g=c.createRadialGradient(0,0,0,0,0,1);
   g.addColorStop(0,shade);g.addColorStop(1,shade+'00');
   c.globalAlpha=.048+.035*L;c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
  }
 }
 if(deep&&!front){
  // At trench depth, the player's local pool of light replaces surface sun.
  const p=V.player,u=p.step?1-p.step/p.duration:1;
  const X=(p.from??p).x*(1-u)+p.x*u+.5,Y=(p.from??p).y*(1-u)+p.y*u+.23;
  const radius=4+L*1.7;
  const g=c.createRadialGradient(X,Y,.4,X,Y,radius);
  g.addColorStop(0,'#96fff844');g.addColorStop(.54,'#35cec714');g.addColorStop(1,'#05113900');
  c.fillStyle=g;c.fillRect(X-radius,Y-radius,2*radius,2*radius)
 }
 if(deep||sea||high&&front&&['snow','volcano'].includes(m.landform49)){
  const z=front?1.36:.67;
  const snow=m.landform49==='snow',ash=m.landform49==='volcano';
  c.fillStyle=ash?'#ffac60':deep?'#bdfff4':'#fcffff';
  const count=Math.min(76,Math.ceil(W*H/(front?14:9)));
  for(let i=0;i<count;i++){
   const t0=t*(.6+.4*Math.sin(27*i));
   const X=left+wrap(i*19.784+Math.sin(.8*t0+i*5.28)*.55+t0*(sea?-1.3:.46)-left*z,W+2)-1;
   const Y=floor+wrap(i*67.942+t0*(deep||ash?-.57:snow?.76:.12)+L*(front?-.56:.35)-floor*z,H+2)-1;
   const r=(.019+.019*Math.cos(t0*2+i)**2)*z;
   c.globalAlpha=(.36+.23*Math.sin(t0+i))*(front?1:.66);
   c.beginPath();c.ellipse(X,Y,r*(sea?5:1),r,sea?-.12:0,0,Math.PI*2);c.fill()
  }
 }
 c.restore()
}

// Foreshortened clinker-built hull. Its gunwale covers the boots. The wake
// trails the stern, while the bow always points in the travel direction.
export function skiff(c,x,y,s,dir,t,speed,front){
 const side=dir==='left'||dir==='right',sign=dir==='left'||dir==='up'?-1:1;
 c.save();c.translate(x,y);c.scale(s,s);
 c.rotate(.024*Math.sin(t*2.36)+speed*.011*Math.sin(t*4));
 if(!front&&speed>.03){
  c.save();c.scale(side?sign:1,side?1:sign);if(!side)c.rotate(Math.PI/2);
  c.strokeStyle='#cafff4';c.lineCap='round';
  for(let i=0;i<5;i++){
   const a=(t*.86+i/5)%1;
   c.lineWidth=.038*(1-a)+.01;c.globalAlpha=.81*speed*(1-a);
   for(const d of [-1,1]){c.beginPath();c.moveTo(-.25-a*.96,d*(.26+a*.43));c.quadraticCurveTo(-.6-a*1.2,d*(.4+a*.61),-.83-a*1.3,d*(.39+a*.66));c.stroke()}
  }
  c.restore()
 }
 if(side)c.scale(sign,1);
 const hull=(bottom,lip,finish,outline)=>{
  const X=side?1.03:.47,Y=side?.29:.66;
  c.beginPath();c.moveTo(-X,-lip);
  if(!front)c.bezierCurveTo(-X*.79,-Y-lip,X*.58,-Y-.09-lip,X,-lip-.13);
  else c.bezierCurveTo(-X*.51,Y-lip,X*.7,Y-lip,X,-lip-.13);
  c.bezierCurveTo(X*.57,Y+bottom,-X*.66,Y+bottom,-X,-lip);
  c.fillStyle=finish;c.fill();c.strokeStyle=outline;c.lineWidth=.039;c.stroke()
 };
 if(!front){
  hull(.026,.16,'#79422b','#452c23');
  hull(-.3,.18,'#cc9251','#f8cf83');
  c.fillStyle='#623c29';c.beginPath();c.ellipse(0,-.2,side?.79:.36,side?.17:.41,-.04,0,Math.PI*2);c.fill();
  for(const d of [-1,1]){
   c.fillStyle='#c88d4e';c.fillRect(side?d*.51-.075:-.38,side?-.34:d*.28-.24,side?.15:.76,side?.31:.1)
  }
 }else{
  hull(.015,.26,'#8e5534','#53341e');
  hull(-.164,.28,'#e6a253','#794223');
  c.strokeStyle='#ffda90';c.lineWidth=.044;c.beginPath();c.moveTo(side?-1:-.45,-.28);
  c.bezierCurveTo(-.28,side?.018:.37,.35,side?.018:.37,side?1.01:.45,-.39);c.stroke();
 }
 c.restore()
}
