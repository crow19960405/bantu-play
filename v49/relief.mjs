const sky=new Set(['peak','snow','orchard','rise','ravine','forest','bank','coast','spring','gorge']);
const films=new Map();
export function prepareWildlife(m,load){
 const key=m.world?.movement==='dive'?'tide':sky.has(m.landform49)?'wind':null;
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
  const trench=m.world.id==='W31';
  c.fillStyle='rgba(2,13,47,'+((3-l)*.063+(trench?.12:.02))+')';c.fillRect(x0,y0,xw,yh);
  for(let k=0;k<6;k++){
   const v=x0-8+(k*.23+.058*Math.sin(t*.28+k))*(xw+14);
   const glow=c.createLinearGradient(v,y0,v+.26*yh,y1);
   glow.addColorStop(0,'rgba(118,255,235,'+(.032+l*.021)+')');glow.addColorStop(1,'#54e0fe00');
   c.fillStyle=glow;c.beginPath();c.moveTo(v,y0);c.lineTo(v+1.4,y0);c.lineTo(v+.26*yh+3.7,y1);c.lineTo(v+.26*yh,y1);c.fill()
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
