// Four independent 003 rows in S,W,N,E order. Each key is measured at the
// collar rather than the bounds; this anchors the breast on the recovery beat.
const rows=[
 [[21,0,303,287,164,118],[310,5,629,287,475,118],[629,5,955,287,786,118],[985,5,1211,287,1099,116]],
 [[48,299,286,595,137,428],[333,299,620,595,459,425],[624,299,925,595,766,426],[989,299,1197,595,1085,422]],
 [[27,607,301,896,164,727],[310,607,629,896,475,729],[629,607,959,896,786,727],[988,607,1216,896,1100,722]],
 [[44,911,275,1212,191,1040],[312,911,620,1212,513,1036],[644,911,953,1212,806,1037],[1006,911,1212,1212,1109,1033]]
];
const {sin,cos,PI,max,min,abs}=Math,TAU=PI*2;
const make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// Remove minute, disconnected bits on a cut edge. The threshold is based
// on component area, so feathers, tassels and translucent borders survive.
export function tidyCut(canvas,limit=72){
  const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
  const image=g.getImageData(0,0,w,h),a=image.data,seen=new Uint8Array(w*h),q=new Int32Array(w*h);
  let edited=false;
  for(let i=0;i<seen.length;i++){
    if(seen[i]||a[i*4+3]<8)continue;
    let n=1;q[0]=i;seen[i]=1;
    for(let j=0;j<n;j++){
      const u=q[j],l=u-1,r=u+1,b=u+w,t=u-w;
      if(!seen[l]&&a[l*4+3]>=8){q[n++]=l;seen[l]=1}
      if(!seen[r]&&a[r*4+3]>=8){q[n++]=r;seen[r]=1}
      if(!seen[b]&&a[b*4+3]>=8){q[n++]=b;seen[b]=1}
      if(!seen[t]&&a[t*4+3]>=8){q[n++]=t;seen[t]=1}
    }
    if(n<=limit){for(let j=0;j<n;j++)a[q[j]*4+3]=0;edited=true}
  }
  if(edited){g.save();g.resetTransform();g.putImageData(image,0,0);g.restore()}
}
// Each new facing contains 64 individually registered colour cels.
const cache=new Map();
let plate;
export function flightPose(d,load){
 if(!cache.has(d))cache.set(d,load(new URL('../v48/flight-'+'SWNE'[d]+'.webp',import.meta.url).href).then(sheet=>{
  if(sheet.width!==1280||sheet.height!==1280)throw Error('003 flight dimensions');
  return {sheet,d};
 }).catch(()=>legacy(d,load)).catch(e=>{cache.delete(d);throw e}));
 return cache.get(d)
}
async function legacy(d,load){
  plate??=load(new URL('../v46/flight.webp',import.meta.url).href).catch(e=>{plate=null;throw e});
  const img=await plate;
  if(!img||img.width!==1254||img.height!==1254)throw new Error('003 flight key registration');
  return rows[d].map((box,k)=>extract(img,box,k,d))
}
function extract(img,[l,t,r,b,cx,cy],k,d){
  const W=r-l,H=b-t,c=make(W,H),g=c.getContext('2d'),x0=cx-l,y0=cy-t;
  const side=d%2,mirror=d===3?-1:1;
  g.translate(x0,y0);g.drawImage(img,-cx,-cy);g.scale(mirror,1);
  // Ignore stray pixels and the few cropped tips of a neighbouring wing.
  const px=g.getImageData(0,0,W,H),a=px.data;
  const seen=new Uint8Array(W*H),q=[y0*W+x0];seen[q[0]]=1;
  for(let v=0;v<q.length;v++){
    const j=q[v];
    for(const n of [j-W,j+W,j-1,j+1])if(!seen[n]&&a[4*n+3]>14){q.push(n);seen[n]=1}
  }
  for(let i=0;i<seen.length;i++){
    const j=4*i;
    if(!seen[i])a[j+3]=0;
    else if(a[j+3]<220&&min(a[j],a[j+1],a[j+2])>207)a[j+3]*=.28;
  }
  g.save();g.resetTransform();g.putImageData(px,0,0);g.restore();
  const limbs=[];
  function cut(poly,px,py,sgn,front=false){
    const tile=make(W,H),tc=tile.getContext('2d');tc.translate(x0,y0);tc.scale(mirror,1);
    function path(ctx){ctx.beginPath();ctx.moveTo(poly[0],poly[1]);for(let j=2;j<poly.length;j+=2)ctx.lineTo(poly[j],poly[j+1]);ctx.closePath()}
    tc.save();path(tc);tc.clip();tc.scale(mirror,1);tc.drawImage(c,-x0,-y0);tc.restore();tidyCut(tile,105);
    g.save();g.globalCompositeOperation='destination-out';path(g);
    const m=g.createRadialGradient(px,py,1,px,py,18);m.addColorStop(0,'#0000');m.addColorStop(.61,'#0000');m.addColorStop(1,'#000');
    g.fillStyle=m;g.fill();g.restore();limbs.push({tile,px:px*mirror,py,sgn,front});
  }
  if(!side){
    const edge=d===2?29:31;
    const wing=[edge+2,-22,edge+8,-99,51,-148,188,-148,185,160,58,160,58,98,k<2?45:36,51,edge,36,edge-1,5];
    for(let s of [-1,1])cut(wing.map((v,i)=>i%2?v:v*s),36*s,10,s);
    cut([-38,124,-33,103,-23,94,0,112,23,94,33,103,38,124,34,166,-31,166],0,114,0);
  }else{
    const far=k<2?[-3,-12,-19,-33,-67,-43,-102,-42,-101,79,-26,78,-38,30,-50,10,-51,-6]:[-48,7,-41,31,-19,73,-6,96,-26,154,-157,156,-157,-18,-94,-4];
    if(k===0){far.splice(2,8,-16,-47,-59,-130,-116,-124,-103,81)}
    if(k===1)far.splice(8,8,-104,56,-57,47,-54,29,-63,8)
    cut(far,-41,16,-1);
    const near=[
      [-6,5,10,-24,9,-122,147,-135,158,46,39,52,18,40,-7,20],
      [-11,4,10,-24,28,-81,221,-91,222,57,43,54,15,33,-2,24],
      [-5,4,13,-13,170,-42,171,164,97,156,61,82,44,40,16,25],
      [-7,3,17,-54,124,-47,129,162,47,143,31,54,6,25]
    ][k];
    cut(near,7,5,1,true);
    cut([10,104,38,91,104,94,113,165,34,171],39,100,0);
  }
  tidyCut(c,72);return {body:c,x0,y0,limbs,side,mirror};
}
const tilt=[-1.02,-.12,.69,1.17,.14,-1.02],keys=[0,1,2,3,1,0],time=[0,.205,.445,.638,.814,1];
export function paintFlight(c,poses,u,x,y,scale,opts){
  if(poses.sheet){
    const j=Math.floor(u*64)%64,s=scale*1.17;
    const beat=u*TAU*(poses.d===2?4:8),air=.092-.023*cos(beat-.46);
    if(!opts.transparent){
      c.save();c.fillStyle='rgba(42,43,33,.19)';c.beginPath();c.ellipse(x,y,scale*(.224-air*.44),scale*.027,0,0,TAU);c.fill();c.restore()
    }
    c.drawImage(poses.sheet,(j%8)*160,(j>>3)*160,160,160,x-s*.5,y-s*.924-air*scale,s,s);
    return
  }
  const t=u*TAU*8,beat=t-.21*sin(t+.3),lift=.093-.037*cos(beat-.62);
  if(!opts.transparent){
    c.save();c.fillStyle='rgba(42,43,33,.19)';c.beginPath();c.ellipse(x,y,scale*(.22-lift*.44),scale*.028,0,0,TAU);c.fill();c.restore();
  }
  u=u*8%1;let j=0;while(j<4&&u>=time[j+1])j++;
  const v=(u-time[j])/(time[j+1]-time[j]),blend=v*v*(3-2*v);
  const current=tilt[j]+(tilt[j+1]-tilt[j])*blend;
  const key=j+Number(v>.5),pose=poses[keys[key]];
  const {body,x0,y0,side,mirror,limbs}=pose;
  const k=scale/300;
  c.save();c.translate(x+scale*.013*sin(beat-.1),y-scale*lift);c.scale(k,k);
  c.rotate(sin(beat-.58)*(side?.047:.028));c.translate(0,-158);
  function limb(z){
    const {sgn,px,py,tile}=z;
    const trail=sgn===0;
    const swing=(current-tilt[keys[key]])*(side?.92:1);
    const angle=trail?.051*sin(t-1.04):sgn*(swing+.031*cos(t-.47)+.032*sin(t*2+sgn*.2));
    c.save();c.translate(px,py);
    c.rotate(angle*(side?mirror:1));
    if(!trail){
      const reach=1+.045*cos(t-.4)-.095*max(0,-sin(t));
      c.scale(reach,1+.024*sin(t*2-.37));
    }
    c.drawImage(tile,-x0-px,-y0-py);c.restore();
  }
  limbs.filter(z=>!z.front).forEach(limb);
  c.drawImage(body,-x0,-y0);
  limbs.filter(z=>z.front).forEach(limb);
  c.restore();
}
