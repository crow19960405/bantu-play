import {hasCel51} from '../v51/cels.mjs';
import {measured,stature} from '../v49/measure.mjs';
import {HEIGHT_DIRS as hDirs} from './runtime.mjs';
import {casts} from '../v47/ink.mjs';
// The released workshop maps use the same artwork, height and fence rules as the editor.
import {media} from './data.mjs';
import {cleanSprite} from './edge.mjs';
const dirs=['south','west','north','east'],ids=['house','forge','shop','oak','pine','maple','well','rock','flowers','nursery','sign','notice','lamp','bench','cliff','grotto','mountain',...Array.from({length:15},(_,i)=>'obj'+(i+17))],colors=['#9ebc62','#d8b374','#dfcfa8','#51a9b5','#ba8453','#d6ad3f','#956135','#938879','#246d9e','#182755','#bbc456','#658937','#976448','#594438','#655449'];
colors.push('#ced8db','#879ba2','#8d7762','#d66e35','#d7c096','#7ca7a0','#465b78','#b58b60','#765339','#67796e','#263957');
const volumeBuilding=id=>[0,1,2,9,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,150,151,152,153].includes(id);
const volumeWorld=id=>[64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,150,151,152,153].includes(id);
const volumeKey=(id,tier)=>({0:'house',1:'forge',2:'shop',64:'grainhouse',66:'coasthouse',68:'snowhouse',70:'volcanohouse',72:'shiphouse',74:'islandhouse',76:'capitalhouse',77:'palace',65:'grainpalace',67:'coastpalace',69:'snowpalace',71:'volcanopalace',73:'eastpalace',75:'islandpalace',78:'orchardshrine',79:'woodshrine',150:'market',151:'inn',152:'volcanoforge',153:'warehouse'}[id]||'nursery'+(tier??1));
const volumeDirection=o=>volumeWorld(o.id)&&o.v34Facing!==true?0:o.d;
const cardinalDirectional=id=>id>=177&&id<=182||[64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,150,151,152,153,95,111,156,165,166].includes(id);
const cardinalKey=(id,d)=>'cardinal'+id+'-'+([95,165,166].includes(id)?d%2:d);
const orgRegionKeys=['plain','coast','snow','volcano','east','island','capital'];const regionalOrg=id=>id>=177&&id<=182;const groundDetail=id=>id>=136&&id<148||[158,159,164].includes(id);
const animatedNpc=id=>[96,97,98,99,100,101,102,103,124,125,126,127,128,129,130,131,132,133,134,135,183].includes(id),isNpc=animatedNpc;
const plant=id=>Number.isInteger(id)&&id>=32&&id<48,worldAsset=id=>Number.isInteger(id)&&id>=48&&id<184;
function artKey(id,d,s,culture='plain'){if(regionalOrg(id)&&culture!=='plain'&&orgRegionKeys.includes(culture))return 'org43-'+culture+'-'+id+'-'+d;if(id===14)return 'rockFace';if(id===26)return 'rockCluster';if(id===31)return 'oreCrate';if(cardinalDirectional(id))return cardinalKey(id,d);if(animatedNpc(id))return 'motionNpc'+id+'-'+d+'-0';if(worldAsset(id))return 'world'+id;if(plant(id))return 'plant'+(id-32);return ids[id]+(id==9?s:'')+'_'+dirs[d]}
function water(v){return v==3||v==8||v==9}
function bridge(v){return v==4||v==7}

const ground=["timber", "tex0", "tex1", "tex2", "tex3", "tex6", "tex5", "tex7", "tex4", "plank", "granite", "paving", "sleeper", "world136", "world137", "world138", "world139", "world140", "world141", "world142", "world143", "world146", "world147", "texRock", "rockFace", "rockCluster", "oreCrate", "dockFront", "dockSide", "dockBollard", "dockEnd"];
export function keysFor(m){
 const keys=new Set(ground);
 if(m.world?.movement==='dive')for(const i of [55,56,57,88,89,90])keys.add('world'+i);
 for(const o of m.objects){
  if(animatedNpc(o.id))continue;
  keys.add(artKey(o.id,volumeDirection(o),o.s??1,o.culture));
  if(o.id===80){keys.add('millBase');keys.add('world81')}
 }
 return [...keys];
}
const cache=new Map();
async function fetchArt(key){
 if(!cache.has(key))cache.set(key,(async()=>{
  const img=new Image();img.src=await media('terrain/'+key+'.webp');await img.decode();
  return ground.includes(key)?img:cleanSprite(img);
 })().catch(e=>{cache.delete(key);throw e}));
 return cache.get(key);
}
export async function prepareTerrain(m,id,load=fetchArt){
 const imgs={},keys=keysFor(m);
 for(let i=0;i<keys.length;i+=12)await Promise.all(keys.slice(i,i+12).map(async key=>imgs[key]=await load(key)));
 for(const key of cache.keys())if(!imgs[key])cache.delete(key);
 const autoNature=true;const base=document.createElement('canvas');let dirty=true,clock=0;const wheels=[];
const T=28,idx=(x,y)=>y*m.w+x,inside=(x,y)=>x>=0&&y>=0&&x<m.w&&y<m.h,at=(x,y)=>inside(x,y)?m.tiles[idx(x,y)]:-1,has=(x,y)=>inside(x,y)&&m.fences[idx(x,y)],clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
function terrainLevelArt(c){
 const altitude=(x,y)=>m.elevation?.[idx(x,y)]??0;
 const dive=m.world?.movement==='dive',waterway=m.world?.movement==='water',interior=!!m.interior;
 if(!m.elevation?.some(Boolean))return;
 const cave=!!m.heightStyle&&m.heightStyle==='cave';
 const rock=interior?imgs.plank:imgs.texRock,face=interior?rock:imgs.rockFace||rock,stone=interior?rock:imgs.granite||imgs.paving;
 const fill=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
 if(waterway)return; // Depth is already graded continuously on the sea surface.
 if(dive){
  // Scatter suspended sediment over the seafloor. The boundaries under
  // this veil remain sharp enough to identify ledges and current channels.
  const layer=document.createElement('canvas');layer.width=m.w;layer.height=m.h;
  const dc=layer.getContext('2d');
  for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){
   const a=altitude(x,y),q=lavaHash(idx(x,y),45);
   dc.fillStyle=['#010a31b8','#07194382','#0a437554','#40ceb523'][a];
   dc.fillRect(x,y,1,1);
   if(at(x,y)===25||q>.13)continue;
   const im=q>.066?imgs.rockCluster:imgs.world142;
   const w=.18+q*3,h=w*im.height/im.width;
   c.save();c.globalAlpha=.29;
   c.drawImage(im,x+.23+q*2,y+.38-h,w,h);c.restore();
  }
  c.save();c.imageSmoothingEnabled=true;c.drawImage(layer,0,0,m.w,m.h);c.restore()
 }
 for(let y=0;y<m.h;y++){
  for(let x=0,X=0;x<m.w;x=X){
   const a=altitude(x,y);X=x+1;while(X<m.w&&altitude(X,y)===a)X++;
   if(dive)continue;
   if(a)fill(x,y,X-x,1,cave?'rgba(199,164,103,'+(a*.085)+')':'rgba(247,233,153,'+(a*.049)+')')
  }
 }
 const solid=(x,y)=>[18,23,24,25].includes(at(x,y));
 const shelves=[];
 // Complete the little square of masonry at each outside corner.
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){
   if(solid(x,y))continue;
   const a=altitude(x,y);
   for(const dx of [-1,1])for(const dy of [-1,1]){
    if(!inside(x+dx,y+dy)||altitude(x+dx,y+dy)<=a||altitude(x+dx,y)!==a||altitude(x,y+dy)!==a)continue;
    const w=interior?.41:.28,h=interior?.41:dy<0?.78:.13,X=x+(dx<0?0:1-w),Y=y+(dy<0?0:1-h);
    c.drawImage(rock,0,0,rock.width*.24,rock.height*.24,X,Y,w,h);
    fill(X,Y,w,h,dive?'#052747ad':'#382d1b68');
    fill(X,Y,w,.053,dive?'#6bd7baaa':'#aaad74b0')
   }
 }
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const a=altitude(x,y),bits=m.stairs[idx(x,y)]||0;
  if(solid(x,y))continue;
  for(let d=0;d<4;d++){const [dx,dy]=hDirs[d],u=x+dx,v=y+dy;if(!inside(u,v)||solid(u,v))continue;const diff=altitude(u,v)-a;if(diff<=0)continue;
   // The visible south-facing cliff is drawn down onto low land north rim; perpendicular faces are narrowed.
   if(dive&&!bits&&((x*13+y*17)%11<3))shelves.push([x,y,d,a]);
   const depth=interior?.41:dive?(d%2?.66:.84):d===2?Math.min(.96,.78+(.10*(diff-1))):d===0?Math.min(.25,.13*diff):Math.min(.46,.28*diff);
   c.save();c.translate(x+.5,y+.5);c.rotate([Math.PI,-Math.PI/2,0,Math.PI/2][d]);
   const g=c.createLinearGradient(0,-.5+depth,0,-.5+Math.min(1,depth+.24));g.addColorStop(0,'#251d1590');g.addColorStop(1,'#251d1500');fill(-.5,-.5+depth,1,.19,g);
   // Same rock surface as the mine kit; cropped repeating texture instead of billboard blocks.
   let n=4,rx=((x*7+y*3)%n)*rock.width/n,ry=((x+y*5)%n)*rock.height/n;
   c.drawImage(rock,rx,ry,rock.width/n,rock.height/n,-.5,-.5,1,depth);
   // Continuous texture is the base, with painted rock strata blended across the exposed face.
   if(d===2){c.save();c.globalAlpha=.93;c.drawImage(face,face.width*.11,face.height*.10,face.width*.77,face.height*.78,-.5,-.5,1,depth);c.restore()}
   let shade=c.createLinearGradient(0,-.5,0,-.5+depth);shade.addColorStop(0,cave?'#e4c59366':'#c7bd726b');shade.addColorStop(.30,'#403a1f14');shade.addColorStop(1,'#211c16aa');fill(-.5,-.5,1,depth,shade);
   fill(-.5,-.5,1,.055,cave?'#d6bd93a0':'#a5b663c5');
   if(dive){
    const rim=c.createLinearGradient(0,-.5,0,-.5+depth);
    rim.addColorStop(0,'#2a989ba1');rim.addColorStop(.4,'#07365b81');rim.addColorStop(1,'#011130cd');
    fill(-.5,-.5,1,depth,rim);
    const q=lavaHash(idx(x,y),17);
    c.save();c.globalAlpha=.58;
    const im=imgs.rockCluster;
    c.drawImage(im,-.51,-.5,1.02,.38+.29*q);
    c.globalAlpha=.62;fill(-.5,-.5,1,depth,rim);c.restore();
    fill(-.5,-.5,1,.034,'#6bd7ba98')
   }
   if(d===2&&!cave&&!interior&&!dive&&m.world?.biome!=='summit'&&m.world?.biome!=='highland'&&m.world?.biome!=='mountain'){for(let i=0;i<13;i++){const q=(x*23+y*31+i*37)%101/101;fill(-.5+i/13,-.51,1/13,.045+q*.085,['#879744','#a6b35e','#6d853e'][i%3])}}
   if(d===2)fill(-.5,-.5+depth-.06,1,.06,'#3f372a80');
   for(let k=1;k<diff;k++)fill(-.5,-.5+depth*k/diff,1,.023,'#261c1490');
   if(bits&(1<<d)){
    // The stair actually occupies the low endpoint; treads descend toward it and replace cliff face.
    const len=interior?.62:d===2?.99:d===0?.68:.81,n=interior?4:7;
    const tangent=d%2?[0,1]:[1,0],neighbor=sgn=>inside(x+tangent[0]*sgn,y+tangent[1]*sgn)&&((m.stairs[idx(x+tangent[0]*sgn,y+tangent[1]*sgn)]||0)&(1<<d));
    const left=neighbor(d===0||d===1?1:-1),right=neighbor(d===0||d===1?-1:1),lx=left?-.5:-.42,rx=right?.5:.42,ww=rx-lx;
    if(dive){
      const s=c.createLinearGradient(0,-.5,0,len-.5);s.addColorStop(0,'#36a7b3');s.addColorStop(1,'#103363');
      fill(lx,-.5,ww,len,s);
      for(let j=0;j<3;j++){c.strokeStyle='#8fecdd9e';c.lineWidth=.043;c.beginPath();const py=-.46+j*.24;c.moveTo(lx+.11,py+.14);c.quadraticCurveTo(0,py-.05,rx-.11,py+.14);c.stroke()}
      c.restore();continue
    }
    fill(lx,-.5,ww,len,'#42382b');for(let j=0;j<n;j++){let py=-.5+j*len/n;
     c.drawImage(stone,(j%3)*stone.width/3,0,stone.width/3,stone.height/3,lx,py,ww,len/n);
     fill(lx,py,ww,.022,'#f0deaeaa');fill(lx,py+len/n-.032,ww,.03,'#65513c');}
    if(!left)fill(lx,-.5,.065,len,'#a68f68');if(!right)fill(rx-.065,-.5,.065,len,'#8a7756');
   }
   c.restore();
  }
 }
 if(dive){
  for(const [x,y,d,l] of shelves){
   const q=(x*17+y*47)%29/29;
   const kind=q<.16?55:l===0?90:q<.39?89:q<.58?88:q<.82?57:56,art=imgs['world'+kind];
   const w=.78+q*.88,h=art.height*w/art.width;
   const X=x+.5+hDirs[d][0]*.36,Y=y+.78+hDirs[d][1]*.31;
   c.save();c.globalAlpha=.59+l*.061;
   const glow=c.createRadialGradient(X,Y-.4,0,X,Y-.4,w*.85);
   glow.addColorStop(0,l<2?'#35b8d181':'#69e9bf62');glow.addColorStop(1,'#3bbdf600');
   fill(X-w,Y-.4-w,w*2,w*2,glow);
   scatter(c,kind,art,X-w/2,Y-h,w,h);c.restore()
  }
 }
}
function art(id,d,s,culture){let k=artKey(id,d,s,culture);return imgs[k]||fallbackAsset(k)}
function treeType(id){return [3,4,5,17,18,48,109,113].includes(id)}
function natural(id){return groundDetail(id)||treeType(id)||[7,8,19,20,21,57,89].includes(id)}
function variation(o){
 let h=Math.imul(o.x+19,374761393)^Math.imul(o.y+77,668265263)^Math.imul(o.id,1013904223)
 h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296
}
function rawGeom(o){let s=o.s??1,im=art(o.id,volumeDirection(o),s,o.culture);
 if(o.id===183){const h=1.65,w=h*im.width/im.height;return {im,w,h,x:o.x+.5-w/2,y:o.y+.95-h}}if(o.id>=177&&o.id<=182){let [fw]=footprint(o),w=fw*1.1,h=w*im.height/im.width;return {im,w,h,x:o.x+.5-w/2,y:o.y+.95-h}}if(o.id>=169){const w=[1.8,3.2,5][s],h=w*im.height/im.width;return {im,w,h,x:o.x+.5-w/2,y:o.y+.95-h}}
 if(o.id===166){const q=[1,3,5][s];if(o.d%2){const w=1.15,h=q+.17;return {im,w,h,x:o.x+.5-w/2,y:o.y+1-h}}const w=q+.02,h=1.65;return {im,w,h,x:o.x+.5-w/2,y:o.y+.95-h}}
 if(o.id===167||o.id===168){const w=o.id===167?[1.65,3.15,5.1][s]:[7,11,15][s],h=w*im.height/im.width;return {im,w,h,x:o.x+.5-w/2,y:o.y+.95-h}}
if(o.id===80){im=imgs.millBase||im;const w=8.2*[.68,1,1.42][s],h=w*im.height/im.width;return {im,w,h,x:o.x+.5-w*.315,y:o.y+.95-h}}let a=[5,5,5,3.55,2.8,3.55,1.95,1.8,1.1,5.8,1.5,1.9,2.15,1.9,3.35,3.5,5,3.7,3.95,1.12,1.43,1.64,1.6,1.6,3,1,3.35,1.53,1.53,1.55,1.2,1.85][o.id]*[.68,1,1.42][s];if(natural(o.id))a*=.92+.16*variation(o);if(plant(o.id))a=[.75,1.06,1.31][s]*(.955+.09*((o.x*31+o.y*23)%11)/10);if(o.id==9)a=[3.6,5.8,9][s];if([14,26].includes(o.id))a=[1.2,3.35,5.5][s];if(worldAsset(o.id)){let width=[3.3,2.7,4.2,4.6,3.8,3.8,4.6,3.9,2.3,2.15,5,4.4,3.25,6,4.2,7,5,7,5,7,5,7,5,7,5,7,5,7,5,9,6.5,7][o.id-48];if(o.id>=80)width=[5,3.5,2.2,3.7,3.7,2.4,3.2,2.6,2.65,2.4,2.8,5,4.2,3,1.65,4.2,1.24,1.30,1.26,1.22,1.25,1.28,1.25,1.25,1.24,1.24,1.24,1.24][o.id-80];if(o.id>=108)width=[3.35,3.9,3.8,3.5,3.25,3.6,3.0,5.6,4.4,1.9,1.75,3.3,2.4,3.6,3.0,2.2,1.32,1.25,1.32,1.27,1.32,1.25,1.4,1.40,1.35,1.3,1.3,1.35][o.id-108];if(o.id>=136&&o.id<148)width=[1.28,1.12,1.18,1.15,1.48,1.38,1.30,1.50,1.60,1.32,1.32,1.38][o.id-136];if(o.id>=148)width=[5.6,6,5.3,5,5.5,5.7,5.1,6.4,3.6,2.2,1.7,1.6,2.2,2.2,3.6,3.5,1.9,4.2][o.id-148];a=width*[.68,1,1.42][s]}let w=volumeBuilding(o.id)?a*(im.width>160?im.width/512:1):cardinalDirectional(o.id)&&o.d%2===1?a*im.width/im.height:Math.min(a,a*1.18*im.width/im.height),h=w*im.height/im.width;return {im,w,h,x:o.x+.5-w/2,y:o.y+.95-h}}
function geom(o){
 const g=measured(o,rawGeom(o),variation(o));
 if(isBuilding(o.id)&&o.id!==80){
  const upper=(m.portals||[]).filter(p=>o.y-p.y>=3&&p.y<o.y&&Math.abs(p.x-o.x)<g.w*.48).sort((a,b)=>b.y-a.y)[0];
  if(upper&&g.h>o.y-upper.y){
   // Only the foreground cottage is lowered. All destinations keep their original anchor.
   const h=Math.max(4.20,o.y-upper.y),w=g.w*h/g.h;
   if(h<g.h){g.y+=g.h-h;g.x+=(g.w-w)*.5;g.w=w;g.h=h}
  }
 }
 // Align the real painted bottom (not the padded sprite rectangle) with its tile threshold.
 // Preserve collision, portal anchors and the waterwheel/wall structural snapping.
 if(isBuilding(o.id)&&o.id!==80&&g.im&&g.h>0){
  const bottom=buildingLight(g.im).bottom;
  g.y+=Math.min(g.h*.090,g.h*(1-bottom)+.048);
 }
 return g;
}
function blocked(){let a=m.tiles.map((t,i)=>(m.world?.movement==='water'?!water(t):water(t)||[18,23,24,25].includes(t))||!!m.fences[i]);for(let o of m.objects){if(groundDetail(o.id)||plant(o.id)||[8,19,20,21,24,56,57,88,89,90,94,116].includes(o.id))continue;let [w,h]=footprint(o);for(let y=o.y-h+1;y<=o.y;y++)for(let x=o.x-(w-1)/2;x<=o.x+(w-1)/2;x++)if(inside(x,y))a[idx(x,y)]=true}return a}
let lavaLayout=null,lavaMist=null,lavaGlow=null,lavaCrust=null;
function lavaHash(k,s=0){let a=Math.imul(k+137,374761393)^Math.imul(s+173,668265263);a=Math.imul(a^(a>>>13),1274126177);return ((a^(a>>>16))>>>0)/4294967296}
function planLava(map){
 const w=map.w,h=map.h,N=w*h,dist=new Int32Array(N).fill(-1),seen=new Uint8Array(N),dx=new Int8Array(N),dy=new Int8Array(N),cells=[],vents=[],dirs=[[0,1],[1,0],[-1,0],[0,-1]];
 const adj=k=>{const x=k%w,y=Math.floor(k/w);return dirs.map(([a,b])=>x+a>=0&&x+a<w&&y+b>=0&&y+b<h?(y+b)*w+x+a:-1).filter(i=>i>=0&&map.tiles[i]===18)};
 for(let k=0;k<N;k++)if(map.tiles[k]===18&&!seen[k]){
  const component=[k];seen[k]=1;let south=Math.floor(k/w);
  for(let i=0;i<component.length;i++){const p=component[i];south=Math.max(south,Math.floor(p/w));for(let n of adj(p))if(!seen[n]){seen[n]=1;component.push(n)}}
  // The southernmost edge is an inferred downstream sink; four-connected BFS bends at channel corners.
  const q=component.filter(p=>Math.floor(p/w)===south);
  for(let p of q)dist[p]=0;
  for(let i=0;i<q.length;i++){let p=q[i];for(let n of adj(p))if(dist[n]<0){dist[n]=dist[p]+1;q.push(n)}}
  let ventsBefore=vents.length;for(let p of component){
   const x=p%w,y=Math.floor(p/w),links=adj(p),run=(a,b)=>{let n=1;for(let sign of [-1,1])for(let t=1;;t++){let X=x+a*t*sign,Y=y+b*t*sign;if(X<0||Y<0||X>=w||Y>=h||map.tiles[Y*w+X]!==18)break;n++}return n};
   const horizontal=run(1,0),vertical=run(0,1),down=links.filter(n=>dist[n]<dist[p]);
   // Width-aware preference follows long horizontal runs instead of draining a corner vertically.
   const axis=horizontal>vertical*1.2?1:vertical>horizontal*1.2?2:0;
   let n=(axis?down.find(n=>axis===1?Math.floor(n/w)===y:n%w===x):undefined)??down[0];
   if(n!==undefined){dx[p]=(n%w)-x;dy[p]=Math.floor(n/w)-y}else{dx[p]=0;dy[p]=1}
   cells.push(p);
   if(lavaHash(p,9)<.082)vents.push(p);
  }
  if(vents.length===ventsBefore)vents.push(component[Math.floor(component.length/2)])
 }
 return {map,cells,vents,dx,dy};
}
function lavaBase(c,x,y,k){
 // Soft burned-crust pigments replace the former dotted yellow repeating pattern.
 // A uniform translucent molten bed preserves the underlying subtle stone texture;
 // the broad flow lighting is drawn across grid boundaries instead of per-cell squares.
 c.fillStyle='#9e391cc8';c.fillRect(x,y,1,1);
 for(const [a,b] of [[0,1],[1,0],[-1,0],[0,-1]])if(at(x+a,y+b)!==18){
  const X=x+(1+a)/2,Y=y+(1+b)/2,edge=c.createLinearGradient(X,Y,X-a*.25,Y-b*.25);
  edge.addColorStop(0,'#351e1bd9');edge.addColorStop(.18,'#713522d9');edge.addColorStop(.48,'#c15423a0');edge.addColorStop(1,'#ea6b2b00');
  c.fillStyle=edge;c.fillRect(a===1?x+.75:x,b===1?y+.75:y,a?.25:1,b?.25:1);
 }
}
function terrain(){
lavaLayout=planLava(m);
const unit=Math.min(T,Math.max(12,Math.floor(3072/Math.max(m.w,m.h))));base.width=m.w*unit;base.height=m.h*unit;let c=base.getContext('2d');c.scale(unit,unit)
function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function dot(x,y,w,h,f){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()}
// Connected bridge spans: one axis per rectangular span; rails/joints are continuous.
const spans=[],spanAt=new Map(),steps=[[1,0],[-1,0],[0,1],[0,-1]];
for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){
 if(!bridge(at(x,y))||spanAt.has(idx(x,y)))continue;
 const p={cells:[[x,y]],x0:x,x1:x,y0:y,y1:y,stone:0,votes:[0,0]};spanAt.set(idx(x,y),p);
 for(let k=0;k<p.cells.length;k++){const [a,b]=p.cells[k];p.x0=Math.min(p.x0,a);p.x1=Math.max(p.x1,a);p.y0=Math.min(p.y0,b);p.y1=Math.max(p.y1,b);p.stone+=Number(at(a,b)===7);
  for(const [dx,dy] of steps){const u=a+dx,v=b+dy;if(!inside(u,v))continue;if(bridge(at(u,v))&&!spanAt.has(idx(u,v))){spanAt.set(idx(u,v),p);p.cells.push([u,v])}else if(water(at(u,v)))p.votes[dx?1:0]++}
 }
 p.w=p.x1-p.x0+1;p.h=p.y1-p.y0+1;p.hor=p.w===p.h?p.votes[0]>=p.votes[1]:p.w>p.h;
 p.straight=p.cells.length===p.w*p.h;
 const landEnd=(x,y)=>inside(x,y)&&!water(at(x,y))&&!bridge(at(x,y))&&![18,23,24,25].includes(at(x,y));
 const ends=p.hor?[p.cells.some(([x,y])=>x===p.x0&&landEnd(x-1,y)),p.cells.some(([x,y])=>x===p.x1&&landEnd(x+1,y))]:[p.cells.some(([x,y])=>y===p.y0&&landEnd(x,y-1)),p.cells.some(([x,y])=>y===p.y1&&landEnd(x,y+1))];
 p.pier=!p.straight||!ends.every(Boolean);spans.push(p)
}
for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){
let v=at(x,y),seed=18234+x*979+y*1311,r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
let t=m.grain[idx(x,y)],n=[4,7,10][t],wat=water(v),tex=imgs['tex'+([0,10,11].includes(v)?4:v>=15?({15:6,16:7,17:6,18:7,19:1,20:6,21:7,22:1,23:7,24:7,25:7})[v]:v>=10?v-6:wat?2:v==5?3:v==0?0:1)],u=x%n,p=y%n,flip=Math.floor(x/n)%2,fy=Math.floor(y/n)%2
c.save();c.translate(x+flip,y+fy);c.scale(flip?-1:1,fy?-1:1);c.drawImage(tex,(flip?n-1-u:u)*tex.width/n,(fy?n-1-p:p)*tex.height/n,tex.width/n,tex.height/n,0,0,1,1);c.restore()


if(v===2||v===7){
 let tex=v===2?imgs.paving:imgs.granite, span=[1,2,3][t]
 let unit=tex.width/span
 c.drawImage(tex,(x%span)*unit,(y%span)*unit,unit,unit,x,y,1,1)
 rect(x,y,1,1,v===2?'#f3dfb545':'#7481772a')
}
if(v===12||v===13)rect(x,y,1,1,v===12?'#35283737':'#1c233968')
if(v>=15){const tone={15:'#e9f3f9bc',16:'#a9c8dd92',17:'#8a766d92',18:'#a14020d0',19:'#e4c994a1',20:'#3f918a7f',21:'#223b708e',22:'#c5915266',23:'#5c362cb0',24:'#506354a0',25:'#081c45c7'}[v];rect(x,y,1,1,tone);if(v===18)lavaBase(c,x,y,idx(x,y));if(v===15&&r()<.2)dot(x+r(),y+r(),.08,.04,'#ffffff8a')}
if(v===22){let tex=imgs.plank,n=6,tx=tex.width/n,ty=tex.height/5;c.drawImage(tex,(x%n)*tx,(y%5)*ty,tx,ty,x,y,1,1);rect(x,y,1,1,'#c29e6440');rect(x,y,0.016,1,'#80563369');if((y+x*3)%5===0)rect(x,y,1,.015,'#80563361')}
if(v===23){let tex=imgs.plank,n=6,u=tex.width/n,vv=tex.height/3;c.drawImage(tex,(x%n)*u,(y%3)*vv,u,vv,x,y,1,1);rect(x,y,1,1,'#4a3527a5');rect(x,y,.017,1,'#36251f8e');if(at(x,y+1)===22){rect(x,y+.82,1,.12,'#9d6e40');rect(x,y+.82,1,.025,'#e1b978');rect(x,y+.94,1,.06,'#39261a')}if(at(x+1,y)===22){rect(x+.86,y,.14,1,'#795535');rect(x+.86,y,.018,1,'#c59e6b')}if(at(x-1,y)===22){rect(x,y,.13,1,'#795535');rect(x+.13,y,.018,1,'#c59e6b')}}
if(v===24||v===25){
 const im=imgs.texRock,n=6,u=x%n,p=y%n,flip=0,fy=0;
 c.save();c.translate(x+flip,y+fy);c.scale(flip?-1:1,fy?-1:1);c.drawImage(im,(flip?n-1-u:u)*im.width/n,(fy?n-1-p:p)*im.height/n,im.width/n,im.height/n,0,0,1,1);c.restore();
 if(v===25)rect(x,y,1,1,'#13284dc2');else{rect(x,y,1,1,((Math.floor(x/6)+Math.floor(y/6))%2)?'#7a68501c':'#1d17141a');
  const wall=(a,b)=>at(a,b)===24;
  // A continuous rock mass; only exposed faces gain the contact shadow and lit rock lip.
  for(const [a,b] of steps)if(inside(x+a,y+b)&&!wall(x+a,y+b)){
   const X=x+(1+a)/2,Y=y+(1+b)/2,g=c.createLinearGradient(X,Y,X-a*.35,Y-b*.35);
   g.addColorStop(0,b===-1?'#d0b59065':'#140e0cba');g.addColorStop(.35,b===-1?'#c1a38226':'#2b211a77');g.addColorStop(1,'#30231a00');
   rect(a===1?x+.65:x,b===1?y+.65:y,a?.35:1,b?.35:1,g)
  }
  if(!wall(x,y+1)&&inside(x,y+1)){
   const g=c.createLinearGradient(x,y+.56,x,y+1);g.addColorStop(0,'#281c1500');g.addColorStop(.7,'#281e1770');g.addColorStop(1,'#1c1512bd');rect(x,y+.56,1,.44,g)
  }
 }
}
if(v===25){rect(x,y,1,1,'#06142a80')}
if(bridge(v)){
 const span=spanAt.get(idx(x,y));
 const run=(a,b)=>{let n=1;for(const sign of [-1,1])for(let k=1;k<Math.max(span.w,span.h)&&bridge(at(x+a*k*sign,y+b*k*sign));k++)n++;return n};
 const hor=span.pier?(run(1,0)===run(0,1)?span.hor:run(1,0)>run(0,1)):span.hor;
 c.save();c.translate(x+.5,y+.5);if(!hor)c.rotate(Math.PI/2);
 const wooden=v===4,deck=wooden?imgs.plank:imgs.granite;
 const n=wooden?6:3;rect(-.5,-.5,1,1,wooden?'#8b5f38':'#827b64');
 for(let j=0;j<n;j++){const a=j/n-.5,sy=((hor?y:x)%3)*deck.height/3;
  c.drawImage(deck,(j%3)*deck.width/3,sy,deck.width/3,deck.height/3,a+.012,-.5,1/n-.022,1);
  rect(a,-.5,.018,1,wooden?'#70492aaf':'#726a5685');
  rect(a+.018,-.5,.014,1,wooden?'#f7d5a36b':'#e3d9b38a');
  if(wooden)for(const k of [-.36,.36])dot(a+.5/n,k,.018,.018,'#5c4734');
 }
 for(const side of [-1,1])if(!span.pier&&!bridge(at(x+(hor?0:side),y+(hor?side:0)))){
  const h=side*.43,u=wooden?'#76502e':'#8c8872',l=wooden?'#d8ad76':'#d9d0ac';
  // Lower girder, raised parapet, top cap and posts; a rail does not cross the entrance.
  rect(-.5,h-.076,1,.152,wooden?'#493924':'#5d6156');
  rect(-.5,h-.063,1,.102,u);rect(-.5,h-.063,1,.029,l);
  for(const a of [-.5,.43]){rect(a,h-.095,.07,.19,u);rect(a,h-.095,.07,.033,l)}
 }
 // The terminal transverse sill closes the structure at the bank, never across the rails.
 for(const side of [-1,1])if(!span.pier&&!bridge(at(x+(hor?side:0),y+(hor?0:side)))){
  let a=side<0?-.5:.41;rect(a,-.5,.09,1,wooden?'#a18c65':'#a7a089');rect(a,-.5,.023,1,'#e8dbb375')
 }
 c.restore()
}
}
// Bilinear colour field clipped to the actual meadow, so collision IDs remain unchanged.
if(m.tiles.some(v=>[0,10,11].includes(v))){
 const tone=document.createElement('canvas');tone.width=m.w+2;tone.height=m.h+2;const tc=tone.getContext('2d');c.save();c.beginPath();
 for(let y=-1;y<=m.h;y++)for(let x=-1;x<=m.w;x++){let v=at(x,y);if([0,10,11].includes(v))c.rect(x,y,1,1);else v=[at(x-1,y),at(x+1,y),at(x,y-1),at(x,y+1)].find(t=>[0,10,11].includes(t))??10;
 tc.fillStyle=({0:'#3264473b',10:'#b2ad4329',11:'#405c4b4b'})[v];tc.fillRect(x+1,y+1,1,1)}
 c.clip();c.imageSmoothingEnabled=true;c.drawImage(tone,-1,-1,m.w+2,m.h+2);c.restore()
}
// One tint sample per grid cell. Bilinear scaling keeps depth transitions continuous.
if(m.tiles.some(water)){
 let depth=document.createElement('canvas');depth.width=m.w+2;depth.height=m.h+2
 let dc=depth.getContext('2d');c.save();c.beginPath()
 for(let y=-1;y<=m.h;y++)for(let x=-1;x<=m.w;x++){
  let v=at(x,y)
  if(water(v))c.rect(x,y,1,1)
  else v=[at(x-1,y),at(x+1,y),at(x,y-1),at(x,y+1)].find(water)||3
  dc.fillStyle=m.world?.movement==='water'?(v===3?'#59cfb56a':v===8?'#126987bd':'#10274de6'):
    v===3?'#bde8bf35':v===8?'#22678cbb':'#192c55eb'
  dc.fillRect(x+1,y+1,1,1)
 }
 c.clip();c.imageSmoothingEnabled=true;
 if(m.world?.movement==='water'){
  // Smooth the depth samples over a neighbourhood before upscaling.
  // Leave shallow crossing lanes visible while breaking up square bands.
  const w=m.w+2,h=m.h+2,pixels=dc.getImageData(0,0,w,h),out=pixels.data,src=out.slice();
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const shiftX=.68*Math.sin(y*.62+x*.14)+.27*Math.sin(y*1.68);
   const shiftY=.83*Math.cos(x*.44+y*.12)+.31*Math.sin(x*1.2);
   const i=4*(y*w+x),sum=[0,0,0,0];let weight=0;
   for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
    const j=4*(clamp(y+dy,0,h-1)*w+clamp(x+dx,0,w-1));
    const a=Math.max(0,2.15-Math.hypot(dx+shiftX,dy+shiftY));
    for(let k=0;k<4;k++)sum[k]+=src[j+k]*a;weight+=a
   }
   for(let k=0;k<4;k++)out[i+k]=sum[k]/weight
  }
  dc.putImageData(pixels,0,0);
 }
 c.drawImage(depth,-1,-1,m.w+2,m.h+2);c.restore()
}

// v23: square macro-geometry. Paint terrain in its own tile only; fine grass blades can overhang a fraction of a tile.
const meadow=v=>v===0||v===10||v===11
const pathTile=v=>v===1||v===2
const grassInk={0:['#57712c','#81a83c','#a4c457','#dce983'],10:['#707926','#9da938','#b6c347','#dfe87a'],11:['#535f1c','#798d29','#95a736','#cad95f']}
for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(water(at(x,y))){
 for(const [dx,dy] of [[0,1],[1,0],[-1,0],[0,-1]])if(inside(x+dx,y+dy)&&!water(at(x+dx,y+dy))&&!bridge(at(x+dx,y+dy))){
  const u=x+(1+dx)/2,v=y+(1+dy)/2,gr=c.createLinearGradient(u,v,u-dx*.17,v-dy*.17);
  gr.addColorStop(0,'#d7c598ce');gr.addColorStop(.22,'#9ea387ab');gr.addColorStop(.48,'#80c6b68a');gr.addColorStop(1,'#80c6b600');
  rect(dx===1?x+.83:x,dy===1?y+.83:y,dx?.17:1,dy?.17:1,gr);
  // A fine continuous contact shadow clarifies the orthogonal bank without a thick outline.
  rect(dx===1?x+.974:x,dy===1?y+.974:y,dx?.026:1,dy?.026:1,'#716b4a6b');
 }
}
// Sparse warm bank stones/reeds are scattered, rather than a uniform repeated stone chain.
for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(water(at(x,y))){
 for(const [dx,dy] of [[0,1],[1,0],[-1,0],[0,-1]])if(meadow(at(x+dx,y+dy))){
  const r=((x*7349+y*1931+dx*67+dy*113)%97+97)%97/97;
  if(r>.30)continue;
  const u=x+.5+dx*.38+(dy?(.4*Math.sin(x*12+y*7)):0),v=y+.5+dy*.38+(dx?(.4*Math.cos(x*13+y*5)):0);
  dot(u,v+.035,.11,.055,'#344f3950');dot(u,v,.085+r*.05,.052+r*.035,'#b8ab81c4');dot(u-.019,v-.018,.052,.027,'#e6d8ab9a');
 }
}

function leaf(x,y,dx,dy,w,f){
 c.fillStyle=f;c.beginPath();c.moveTo(x-w,y)
 c.quadraticCurveTo(x+dx*.4-w,y+dy*.8,x+dx,y+dy)
 c.quadraticCurveTo(x+dx*.55+w,y+dy*.65,x+w,y);c.fill()
}
for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){
 let v=at(x,y);if(!meadow(v))continue
 let seed=(((x+14)*73856093)^((y+17)*19349663))>>>0
 let r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),ink=grassInk[v]
 if(r()<.29){
  let u=x+.14+r()*.74,p=y+.14+r()*.74
  for(let k=0;k<5;k++)leaf(u+r()*.18,p+r()*.05,(r()-.45)*.16,-.05-r()*.12,.019,ink[k%4]+'95')
  if(r()<.2)dot(u+.08,p-.13,.039,.032,'#fff4becc')
 }
 for(let [a,b] of [[0,1],[0,-1],[1,0],[-1,0]]){
  let next=at(x+a,y+b);if(!pathTile(next)&&!water(next)&&next!==5)continue
  const u=x+(1+a)/2,p=y+(1+b)/2,grassy=meadow(next),size=grassy?1.6:water(next)?.31:.65
  let fade=c.createLinearGradient(u-.22*a,p-.22*b,u+.21*a,p+.21*b)
  fade.addColorStop(0,ink[0]+'00');fade.addColorStop(.46,ink[0]+'25');fade.addColorStop(1,'#544d2200')
  rect(u-(a?.22:.5),p-(b?.22:.5),a?.43:1,b?.43:1,fade)
  for(let k=0;k<9;k++){
   let z=(k+r())/9-.5,d=size*(.014+.035*Math.sin(14*z+x*31+y*9)+r()*.055),
   X=u+(a?a*d:z),Y=p+(b?b*d:z)
   dot(X+a*.014,Y+b*.027,.056,.047,ink[0]+'97')
   dot(X-a*.024,Y-b*.03,.063,.058,ink[1]+'d5')
   let dx=(r()-.5)*.18,dy=.045+r()*.102
   leaf(X-a*.03,Y-b*.022,dx+a*dy*.76,(-dy+b*dy*1.5)*(b<0?.28+.48*r():1),.016+r()*.021,ink[r()>.48?1:2]+'ed')
   if(k%2===0)leaf(X-.02-a*.044,Y-b*.05,dx-.035,-dy*.87,.02,ink[r()>.75?3:2]+'ca')
   if(r()<.026)dot(X-a*.13,Y-b*.13,.028,.022,r()<.5?'#ffe49a':'#ffcab2')
  }
 }
}



// Original painted verge/shore scatter; deterministic and strictly visual, can be switched off.
if(autoNature&&!m.interior&&m.world?.movement!=='dive'){
 const occ=blocked(),anchors=new Set(m.objects.map(o=>idx(o.x,o.y)));
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){
  const v=at(x,y),k=idx(x,y);if(anchors.has(k)||m.fences[k]||m.rails[k])continue;
  const h=((Math.imul(x+123,73856093)^Math.imul(y+47,19349663))>>>0),r=(h%997)/997;
  if(meadow(v)&&!occ[k]){
   const shore=[[0,1],[1,0],[-1,0],[0,-1]].find(([a,b])=>water(at(x+a,y+b)));
   const path=[[0,1],[1,0],[-1,0],[0,-1]].find(([a,b])=>pathTile(at(x+a,y+b)));
   const edge=shore||path;
   if(!edge||r>(shore?.22:.12))continue;
   const id=shore?[140,141,142][h%3]:[136,137,138,139,146,147][h%6],im=imgs['world'+id];
   if(!im)continue;const w=shore?.45+r*.8:.36+r*.9,hh=w*im.height/im.width;
   const X=x+.5+edge[0]*.24+(edge[1]?(r-.15)*.7:0),Y=y+.62+edge[1]*.20+(edge[0]?(r-.15)*.6:0);
   scatter(c,id,im,X-w/2,Y-hh,w,hh)
  }else if(v===3&&r<.055&&[[0,1],[1,0],[-1,0],[0,-1]].some(([a,b])=>meadow(at(x+a,y+b)))){
   let im=imgs.world143;if(im){let w=.53,hh=w*im.height/im.width;scatter(c,143,im,x+.5-w/2,y+.55-hh/2,w,hh)}
  }
 }
}
// Piers are real connected platforms, including L/T junctions. No rail across an internal deck joint.
for(const p of spans.filter(p=>p.pier)){
 if(p.straight&&p.stone===0&&!p.hor&&p.w<=2&&p.h>=3&&imgs.dockSide){
   for(let y=p.y0;y<=p.y1;y+=4){const h=Math.min(4,p.y1-y+1);c.drawImage(imgs.dockSide,p.x0-.10,y,p.w+.20,h)}
 }
 for(const [x,y] of p.cells){
  const wood=at(x,y)===4;
  for(const [dx,dy] of steps){
   const nx=x+dx,ny=y+dy;if(!inside(nx,ny)||!water(at(nx,ny)))continue;
   const X=x+(1+dx)/2,Y=y+(1+dy)/2;
   rect(dx===1?X:X-(dx?.13:.5),dy===1?Y:Y-(dy?.13:.5),dx?.13:1,dy?.13:1,'#153e466e');
   rect(dx===1?X-.09:dx===-1?X:X-.5,dy===1?Y-.09:dy===-1?Y:Y-.5,dx?.09:1,dy?.09:1,wood?'#754b2a':'#777365');
   rect(dx===1?X-.105:dx===-1?X+.07:X-.5,dy===1?Y-.105:dy===-1?Y+.07:Y-.5,dx?.025:1,dy?.025:1,wood?'#d1aa74':'#c1b79c');
   // A south-facing timber girder with visible driven piles. Its support extends into water, not onto the walking surface.
   if(wood&&dy===1&&(!bridge(at(x-1,y))||!water(at(x-1,y+1))||x%3===0)){
     let length=1;while(length<3&&bridge(at(x+length,y))&&water(at(x+length,y+1))&&(x+length)%3!==0)length++;
     const im=length===1?imgs.dockEnd:imgs.dockFront;if(im)c.drawImage(im,x,y+.86,length,Math.min(.66,.28+length*.17))
   }
   // Pilings / mooring bollards on side edges and corners, leaving the berth and entry unobstructed.
   const edgeIndex=dx?y:x,corner=!bridge(at(x-dy,y-dx))||!bridge(at(x+dy,y+dx));
   if(wood&&(corner||edgeIndex%3===0)){
     const im=imgs.dockBollard;if(im){const ww=.21,hh=.48;c.drawImage(im,X-dx*.08-ww/2,Y-dy*.08-hh*.47,ww,hh)}
   }
   if(!wood){const dim=.12;rect(X-dim/2,Y-dim/2,dim,dim,'#9b9987')}
  }
 }
}
// Painted structures are fitted to the same walkable span; no diagonal sprites and no floating deck.
for(const p of spans){
 const kind=p.stone>=p.cells.length*.5?165:95,im=imgs[cardinalKey(kind,p.hor?0:1)];
 const length=p.hor?p.w:p.h,breadth=p.hor?p.h:p.w;
 // Boardwalks and irregular harbor intersections use the continuous modular geometry above.
 if(!im||p.pier||!p.straight||length<3||length<1.15*breadth)continue;
 const cap=Math.min(.30,breadth*.15),extra=Math.min(.55,breadth*.25);
 const x=p.x0,y=p.y0,w=p.w,h=p.h;
 // A two-bank span can be long: use a scalable central repeating bay while preserving both bridgeheads.
 const axis=p.hor?im.width:im.height,perp=p.hor?im.height:im.width;
 const srcCap=Math.round(axis*.13),dstCap=Math.max(.28,Math.min(length*.20,breadth*.55)),remaining=length-2*dstCap;
 const drawPart=(start,size,offset,extent)=>{if(p.hor)c.drawImage(im,start,0,size,perp,x+offset,y-cap,extent,h+cap+extra);else c.drawImage(im,0,start,perp,size,x-cap,y+offset,w+cap*2,extent)};
 c.save();c.imageSmoothingEnabled=true;
 // A little contact shadow on water only, under the visible supporting members.
 for(const [u,v] of p.cells)for(const side of [-1,1]){let a=u+(p.hor?0:side),b=v+(p.hor?side:0);if(water(at(a,b)))rect(p.hor?u:side<0?u-.12:u+1,p.hor?side<0?v-.12:v+1:v,p.hor?1:.12,p.hor?.12:1,'#173d43a0')}
 if(length/breadth<4.8){if(p.hor)c.drawImage(im,x,y-cap,w,h+cap+extra);else c.drawImage(im,x-cap,y,w+2*cap,h)}
 else {drawPart(0,srcCap,0,dstCap);let bays=Math.max(1,Math.round(remaining/(breadth*1.3))),bay=remaining/bays;const mid=Math.round(axis*.27),midW=Math.round(axis*.235);for(let i=0;i<bays;i++)drawPart(mid,midW,dstCap+i*bay,bay+.004);drawPart(axis-srcCap,srcCap,length-dstCap,dstCap)}
 c.restore()
}
// Wind-scoured snow collects beside the trail. Keep the central steps,
 // doors and crossing lanes bare, and keep all scattered detail ankle-high.
if(['peak','snow','rise'].includes(m.landform49)){
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){
  const v=at(x,y),k=idx(x,y);if(v!==15&&v!==16||m.stairs[k])continue;
  const edge=steps.find(([a,b])=>[1,2].includes(at(x+a,y+b)));
  const q=lavaHash(k,9);
  if(edge){
   const [a,b]=edge,X=x+(1+a)/2,Y=y+(1+b)/2;
   const g=c.createLinearGradient(X,Y,X-a*.73,Y-b*.73);
   g.addColorStop(0,'#4f769365');g.addColorStop(.29,'#ffffff90');g.addColorStop(1,'#bde8ff00');
   rect(x,y,1,1,g);
   for(let j=0;j<7;j++){
    const d=lavaHash(k,j+50),px=X-(a?0:(j-3)/7),py=Y-(b?0:(j-3)/7);
    dot(px,py,.095+.07*d,.064+.041*d,'#eeeae1c4')
   }
  }
  if(q<(edge?.21:.053)){
   const im=imgs.rockCluster,w=.32+.58*lavaHash(k,33),h=w*im.height/im.width;
   c.save();c.globalAlpha=.68;c.drawImage(im,x+.5-w/2,y+.82-h,w,h);c.restore();
   dot(x+.47,y+.93-h,w*.29,h*.17,'#fffef4b9')
  }else if(q<.56){
   const X=x+lavaHash(k),Y=y+lavaHash(k,2);
   for(let j=0;j<3;j++){
    const r=.025+lavaHash(k,j+10)*.06;
    dot(X+.14*j,Y+.042*j,r,r*.42,'#69869b45');
    dot(X+.14*j,Y+.042*j-.021,r,r*.33,'#fffff5d2')
   }
  }
 }
}
terrainLevelArt(c);
let rail=(x,y)=>inside(x,y)&&m.rails[idx(x,y)]
for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(rail(x,y)){
 let h=rail(x-1,y)||rail(x+1,y),v=rail(x,y-1)||rail(x,y+1)
 for(let d of [0,1]){if(d?!v:(!h&&v))continue;c.save();c.translate(x+.5,y+.5);if(d)c.rotate(Math.PI/2)
 for(let a of [-.34,0,.34]){rect(a-.101,-.46,.21,.92,'#412c25');rect(a-.08,-.43,.14,.83,'#855939');c.drawImage(imgs.sleeper,85,15,92,350,a-.08,-.43,.16,.86);rect(a-.064,-.43,.022,.83,'#af8059')}
 for(let a of [-.305,.305]){rect(-.5,a-.06,1,.13,'#30282a');rect(-.5,a-.045,1,.076,'#817769');rect(-.5,a-.045,1,.025,'#dfcaaa');for(let b of [-.34,0,.34])dot(b,a,.028,.028,'#403939')}
 c.restore()}}
dirty=false}
function footprint(o){let s=o.s??1;if(o.id===183)return [1,1];if(o.id>=177&&o.id<=182){let [a,b]=[[3,2],[5,3],[7,4]][s];return o.d%2?[b+(b%2===0?1:0),a]:[a,b]}
 if(volumeBuilding(o.id)&&o.v34Facing===true&&o.d%2===1){
   const [a,b]=footprint({...o,v34Facing:false});return [b+(b%2===0?1:0),a];
 }if(o.id>=169)return [[1,1],[3,2],[5,3]][s];if(o.id===166){let q=[1,3,5][s];return o.d%2?[1,q]:[q,1]}if(o.id===167)return [[1,1],[3,3],[5,4]][s];if(o.id===168)return [[7,2],[11,3],[15,4]][s];if(o.id>=148&&o.id<=155)return [[3,2],[5,3],[7,4]][s];if(o.id===156){let q=[1,3,5][s];return o.d%2?[1,q]:[q,1]}if([157,160,161,162,163,165].includes(o.id))return [[1,1],[3,2],[5,3]][s];if(o.id>=124)return [1,1];if(o.id>=108){if([108,110,112,114,115,117,119,120,121,122,123].includes(o.id))return [[1,1],[3,2],[5,3]][s];return [1,1]}if(o.id>=96)return [1,1];if(o.id>=80){if([80,91,92].includes(o.id))return [[3,2],[5,3],[7,4]][s];if([81,82,83,84,85,86,87,95].includes(o.id))return [[1,1],[3,2],[5,3]][s];return [1,1]}if(o.id>=64||[61,63].includes(o.id))return s===2?[9,5]:[[3,2],[5,3],[7,4]][s];if([50,51,52,55].includes(o.id))return [[1,1],[3,1],[5,1]][s];if([58,59,60,62,54].includes(o.id))return [[1,1],[3,2],[5,3]][s];if(o.id==9&&s==2)return [9,5];if(o.id<3||o.id==9||o.id==16)return [[3,2],[5,3],[7,4]][s];if([14,26].includes(o.id))return [[1,1],[3,1],[5,1]][s];if(o.id==15)return [[1,1],[3,2],[5,2]][s];return s==2&&[6,7,11,13].includes(o.id)?[3,1]:[1,1]}
const buildingLightCache=new WeakMap();
function hasBuildingDepth(id){return isBuilding(id)||[61,166,167,168,175].includes(id)}
function buildingLight(im){
 let entry=buildingLightCache.get(im);if(entry)return entry;
 const ratio=Math.min(1,440/Math.max(im.width,im.height)),w=Math.max(1,Math.round(im.width*ratio)),h=Math.max(1,Math.round(im.height*ratio));
 const lit=document.createElement('canvas');lit.width=w;lit.height=h;const lc=lit.getContext('2d');
 lc.drawImage(im,0,0,w,h);let bottom=1;
 try{
  const p=lc.getImageData(0,0,w,h),d=p.data;
  for(let y=h-1;y>=0;y--){let count=0;for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>=85)count++;if(count>=Math.max(3,Math.round(w*.018))){bottom=(y+1)/h;break}}
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const i=(y*w+x)*4;if(d[i+3]<25)continue;
   const l=.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];
   // Local painted relief: darker existing recesses, slight warm light from upper-left,
   // darken roof overhangs and masonry without large artificial shading bands.
   const contrast=(l-150)*.14,side=3.4-8*x/w-2.1*y/h;
   for(let k=0;k<3;k++)d[i+k]=Math.max(0,Math.min(255,d[i+k]+contrast+side+(d[i+k]-l)*.035+(k===0?.8:k===2?-1.0:0)));
  }
  lc.putImageData(p,0,0);
 }catch(e){/* same-origin images normally allow sampling; retain original if unavailable */}
 const shadow=document.createElement('canvas');shadow.width=Math.max(1,Math.round(w*.5));shadow.height=Math.max(1,Math.round(h*.5));const sc=shadow.getContext('2d');
 sc.drawImage(im,0,0,shadow.width,shadow.height);sc.globalCompositeOperation='source-in';sc.fillStyle='#273123';sc.fillRect(0,0,shadow.width,shadow.height);
 entry={lit,shadow,bottom};buildingLightCache.set(im,entry);return entry;
}
function buildingGroundShadow(c,o,g,env,shade){
 const {im,x,y,w,h}=g;if(!im||w<=0||h<=0)return;
 const {shadow}=buildingLight(im),foot=footprint(o),night=env.hour==='night',insideRoom=!!m.interior,dim=insideRoom||night||env.weather==='rain'||env.weather==='cloud'||env.weather==='fog'||m.world?.movement==='dive';
 const fall=insideRoom?.45:night?.47:dim?.68:1;
 const east=env.hour==='dusk'?-.37:env.hour==='dawn'?.56:.32,south=env.hour==='dawn'||env.hour==='dusk'?.24:.19;
 // All cast shadows are painted BEFORE object sprites, preventing dark overlays on roofs.
 // Faded multi-offset silhouette gives soft penumbra without per-frame canvas allocation.
 if(!insideRoom&&!night){
  const bottom=y+h*(buildingLight(im).bottom)-.045;
  for(const [dx,dy,a] of [[-.12,-.045,.045],[.12,.075,.045],[-.045,.075,.035],[.045,-.065,.035],[0,0,.15]]){
   c.save();c.globalAlpha=a*fall;
   c.translate(x+east*h+dx,bottom+south*h+dy);c.transform(1,0,-east,-south,0,0);
   c.drawImage(shadow,0,0,w,h);c.restore();
  }
 }
 // Foundation contact uses true render geometry, including asymmetrical water-mill artwork.
 const cx=x+w*.5,bottom=y+h*buildingLight(im).bottom-.05;
 shade(cx,bottom-.13,Math.min(w*.49,foot[0]*.60),Math.min(.62,h*.105),'rgba(38,45,25,'+(.43*fall)+')');
 shade(cx,bottom-.04,Math.min(w*.43,foot[0]*.55),Math.min(.24,h*.041),'rgba(33,39,24,'+(.65*fall)+')');
}
function isBuilding(id){return id>=177&&id<=182||id<3||id===9||id===80||(id>=64&&id<=79)||(id>=148&&id<=155)}

base.handProps=[];
const approvedObjects=new Map();
function paintedLoop(o){
 if(o.fx===false)return false;
 if(!approvedObjects.has(o.id))approvedObjects.set(o.id,hasCel51('object',o.id,'loop',0));
 return approvedObjects.get(o.id)
}
function scatter(c,id,im,x,y,w,h){
 if(paintedLoop({id})){
  base.handProps.push({id,im,x,y,w,h,ground:y+h,seed:variation({id,x,y})})
 }else c.drawImage(im,x,y,w,h)
}

terrain();
const canvas=base,c=canvas.getContext('2d');
// A sorted index of the actual painted facades. Keep the alpha silhouettes
// for depth compositing, independently of door positions and collision cells.
canvas.roofs=[];canvas.bounds=new WeakMap();
// Moving plants are kept in row order, with roots in map coordinates. They
// are not painted into the base a second time. Plants underneath roofs or
// tree canopies stay in the original layer so the canopy always wins.
canvas.paintedProps=[];
canvas.growth=Array.from({length:m.h},()=>[]);
canvas.lavaFlow=lavaLayout;
const behind=new Uint8Array(m.w*m.h);
const windPlant=id=>plant(id)||[8,19,20,21,57,89,136,137,138,139,140,146].includes(id);
for(const o of m.objects){
 if(!(hasBuildingDepth(o.id)||treeType(o.id)))continue;
 const g=geom(o);
 for(let yy=Math.max(0,Math.floor(g.y));yy<=o.y&&yy<m.h;yy++)
  for(let xx=Math.max(0,Math.floor(g.x));xx<g.x+g.w&&xx<m.w;xx++)behind[yy*m.w+xx]=1
}
const stems=new WeakMap();
function stemArt(im){
 if(stems.has(im))return stems.get(im);
 const r=Math.min(1,105/Math.max(im.width,im.height));
 if(r===1)return im;
 const cv=document.createElement('canvas');cv.width=Math.ceil(im.width*r);cv.height=Math.ceil(im.height*r);
 const pen=cv.getContext('2d');pen.imageSmoothingQuality='high';
 pen.drawImage(im,0,0,cv.width,cv.height);stems.set(im,cv);return cv
}
c.setTransform(base.width/m.w,0,0,base.width/m.w,0,0);
const clean=true,player=null,bx={x0:0,y0:0,x1:m.w,y1:m.h},lightEnv=m.environment||{},layerVisible=o=>!animatedNpc(o.id),npcPositions=new Map();
function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
for(const o of m.objects)if(o.id===116&&layerVisible(o,clean)&&!paintedLoop(o)){
 const {im,x,y,w,h}=geom(o);canvas.bounds.set(o,{x,y,w,h});c.drawImage(im,x,y,w,h)
}
for(const o of m.objects){if(!hasBuildingDepth(o.id)||!layerVisible(o,clean)||o.x<bx.x0-20||o.x>bx.x1+20||o.y<bx.y0-12||o.y>bx.y1+20)continue;buildingGroundShadow(c,o,geom(o),lightEnv,shade)}
const pairedWheels=new Set();const millWheels=new Map();for(const a of m.objects.filter(o=>o.id===80)){let b=m.objects.filter(o=>o.id===81&&!pairedWheels.has(o)&&o.x>a.x&&o.x-a.x<=5&&Math.abs(o.y-a.y)<=4).sort((u,v)=>Math.abs(u.x-a.x-3)+Math.abs(u.y-a.y+1)-Math.abs(v.x-a.x-3)-Math.abs(v.y-a.y+1))[0];if(b){pairedWheels.add(b);millWheels.set(a,b)}}
function sprite(o){if(pairedWheels.has(o))return;let {im,x,y,w,h}=geom(o);if(!im||![x,y,w,h].every(Number.isFinite)||w<=0||h<=0)return;let tree=treeType(o.id),house=isBuilding(o.id);
canvas.bounds.set(o,{x,y,w,h});
let X=o.x+.5,Y=o.y+.91
if(tree){
 shade(X+w*.13,Y-w*.062,w*.55,w*.233,'#283a21ab')
 for(let k=0;k<5;k++)shade(X+w*(.33*Math.sin(4*k)+.14),Y+w*(.078*Math.cos(4*k)-.068),w*.18,w*.081,'#253d242a')
}else if(!groundDetail(o.id)&&!hasBuildingDepth(o.id))shade(X+w*.085,Y-w*.034,w*.6,w*.145,'#273420a8')
if(!groundDetail(o.id)&&!hasBuildingDepth(o.id))shade(X,Y-.018,w*(tree?.23:.46),w*.071,'#2e311cba')
// Unbake an approved dynamic object. The normal sprite remains available
// during asynchronous decoding, and if a transfer fails.
if(paintedLoop(o)){
 canvas.handProps.push({id:o.id,im,x,y,w,h,ground:o.y+.95,seed:variation(o)});return
}
const stem=plant(o.id)||groundDetail(o.id)&&![142,143,144,145].includes(o.id)||[8,19,20,21].includes(o.id)
const push=player&&stem?displacement(o):0
if(windPlant(o.id)&&o.fx!==false&&!behind[idx(o.x,o.y)]&&!has(o.x,o.y)){
 const seed=variation(o);
 canvas.growth[o.y].push({kind:o.id,x:x+w*.5,y:y+h,w,h,img:stemArt(im),seed,
  flip:plant(o.id)&&(o.x*3+o.y*7+o.d)%2?-1:1,
  sway:o.id===57||o.id===89?.18:o.id===36||groundDetail(o.id)?.065:.119});
 return
}
if(plant(o.id)){
 c.save();c.translate(X,Y)
 if((o.x*3+o.y*7+o.d)%2)c.scale(-1,1)
 c.rotate(push*(o.id===36||o.id===38?.18:.39)*((o.x*3+o.y*7+o.d)%2?-1:1)+[-.045,-.105,.045,.105][o.d]+(!clean&&m.play&&o.fx!==false?.037*Math.sin(clock*1.65+o.x*.59+o.y*.29):0))
 c.drawImage(im,-w/2,.04-h,w,h);c.restore();return
}
if([25,27,28].includes(o.id)){
 const radius=w*(o.id===25?1.52:.81),f=c.createRadialGradient(X,Y-h*.4,0,X,Y-h*.4,radius)
 f.addColorStop(0,o.id===25?'#ffc56195':o.id===27?'#b398ff61':'#55f0d46b')
 f.addColorStop(1,'rgba(100,76,60,0)');box(X-radius,Y-h*.4-radius,radius*2,radius*2,f)
}
if(o.fx!==false&&casts.has(o.id)&&(!tree||variation(o)<.17))canvas.paintedProps.push({id:o.id,x,y,w,h,seed:variation(o)});
if(hasBuildingDepth(o.id))im=buildingLight(im).lit;

if(o.id===81){wheels.push({x:x+w/2,y:y+h/2,w,img:im});return}
// Tall objects occlude travellers passing behind them, too. Exclude
// floor decals and steps. Occlusion uses the same alpha as the painted art.
if(hasBuildingDepth(o.id)||tree||h>.84&&!groundDetail(o.id)&&!plant(o.id)&&![8,19,20,21,53,54,95,111,112,116,165].includes(o.id))
 canvas.roofs.push({im,x,y,w,h,ground:o.y+.95});
c.drawImage(im,x,y,w,h);
if(o.id===80&&imgs.world81)wheels.push({x:x+w*.731,y:y+h*.721,w:w*.31,img:imgs.world81});
}
let rows=Array.from({length:m.h},()=>[]);
for(let o of m.objects){
 if(!layerVisible(o,clean))continue;
 if(npcPositions.size&&animatedNpc(o.id)){let n=npcOf(o),p=n&&npcPositions.get(n.id);if(p)o={...o,x:p.x,y:p.y,d:p.d,previewMotion:p}}
 rows[Math.min(m.h-1,Math.max(0,Math.round(o.y)))].push(o)
}
// The reference strip supplies the actual wood faces. One cap per occupied cell.
const timber=imgs.timber
const fenceScale=(x,y)=>stature([0,67,92,118][m.fences[idx(x,y)]])/.78
function shade(x,y,w,h,color){
 if(![x,y,w,h].every(Number.isFinite)||w<=0||h<=0)return;
 c.save();c.translate(x,y);c.scale(w,h)
 let g=c.createRadialGradient(0,0,0,0,0,1)
 g.addColorStop(0,color);g.addColorStop(1,'rgba(34,46,15,0)')
 box(-1,-1,2,2,g);c.restore()
}
for(let j=bx.y0;j<Math.min(m.h,bx.y1+18);j++){
 for(let o of rows[j])if((o.id!==116||paintedLoop(o))&&o.x>=bx.x0-12&&o.x<bx.x1+12)sprite(o)
 if(player&&Math.round(player.y)===j){
  drawWalker(c,player)
  // Render only the lower leaves in front of the traveller's boots.
  for(const o of rows[j])if((plant(o.id)||[8,19,20,21].includes(o.id))&&Math.abs(o.x-player.x)<.75){
   c.save();c.beginPath();c.rect(player.x+.05,player.y+.53,.9,.47);c.clip();sprite(o);c.restore()
  }
 }
 for(let i=Math.max(0,bx.x0-2);i<Math.min(m.w,bx.x1+2);i++)if((clean||previewLayers.fence)&&has(i,j)){
  let x=i+.5,y=j+.89,s=fenceScale(i,j)
  shade(x+.09*s,y-.01,.43*s,.22*s,'#213512bb')
  if(has(i+1,j)){
   let q=fenceScale(i+1,j)
   shade(x+.51,y-.065,.83,.185*(s+q)/2,'#26300fb0')
   for(let [v,d] of [[26,.248],[17,.51]]){
    c.save();c.transform(1,d*(s-q),0,1,x,y-d*s)
    let h=.165*(s+q)/2
    c.drawImage(timber,66,v,21,6,0,-h/2,1,h);c.restore()
   }
  }
  if(has(i,j+1)){
   let q=fenceScale(i,j+1)
   shade(x+.06,y+.42,.21,.82,'#25391a88')
   c.drawImage(timber,160,54,7,14,x-.09*s,y-.39*s,.18*s,1+.39*s-.60*q)
  }
 }
 for(let i=Math.max(0,bx.x0-2);i<Math.min(m.w,bx.x1+2);i++)if((clean||previewLayers.fence)&&has(i,j)){
  let s=fenceScale(i,j),x=i+.5,y=j+.89
  c.save();c.translate(x,y);c.scale(s,s)
  c.beginPath();c.moveTo(-.167,-.65);c.bezierCurveTo(-.16,-.81,.16,-.81,.167,-.65)
  c.lineTo(.161,-.065);c.bezierCurveTo(.152,.05,-.154,.05,-.16,-.065);c.closePath();c.clip()
  c.drawImage(timber,[17,51,89,125][(i+3*j)%4],9,13,28,-.174,-.78,.36,.81);c.restore()
  if(has(i,j+1)){
   c.drawImage(timber,160,54,7,14,x-.083*s,y-.398*s,.166*s,.46*s)
   c.drawImage(timber,159,21,8,5,x-.095*s,y-.46*s,.19*s,.127*s)
  }
 }
}
// A shared warm wash ties the objects and terrain to the same daylight.
const light=c.createLinearGradient(0,0,m.w,m.h)
const biome=m.world?.biome
const cool=['snowroad','highland','summit','icecave','reef','deepwreck','trench','sea','channel','wreck'].includes(biome)
light.addColorStop(0,cool?'#c9ecff21':'#ffdc881b');light.addColorStop(.56,'#f9c66608');light.addColorStop(1,biome==='market'?'#29305c66':cool?'#183a6852':'#394d621a')
box(0,0,m.w,m.h,light)

canvas.wheels=wheels;return canvas;
}
