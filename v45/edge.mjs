// Use the alpha silhouette as a constraint. Only decontaminate edge colours,
// preserving solid interior highlights, eyes, fabric, and white fur.
const cleaned=new WeakMap();

// The front and back sheets of the three crow forms contain small wedges
// of the old backing between the feathers and legs. Asset packs use blob:
// URLs, so identify these particular silhouettes by opaque scanline lengths.
// A changed drawing or any other character stays on the normal path.
const crowCuts=new Set([
 '175,188,253,231,147,120','159,169,238,214,137,138', // 001 S, N
 '82,148,189,136,48,97','77,146,183,151,97,58',      // 002 S, N
 '93,178,226,222,130,107','83,173,219,215,167,113'   // 003 S, N
]);
function trimBacking(src,d,w,h){
 if(w!==400||h!==400)return;
 const cut=[100,150,225,300,325,350].map(y=>{
  let count=0;
  for(let i=4*y*w+3,end=i+4*w;i<end;i+=4)if(src[i]>125)count++;
  return count
 }).join(',');
 if(!crowCuts.has(cut))return;
 // Trace only desaturated light areas open to an actual transparent pixel.
 // Stay off the face and breast so even the ivory shirt is untouched.
 const size=w*h,mask=new Uint8Array(size),queue=new Int32Array(size);
 let end=0;
 for(let y=99;y<h-1;y++)for(let x=1;x<w-1;x++){
  if(y<242&&Math.abs(x-200)<(y<111?38:67))continue;
  const p=y*w+x,i=p*4,a=src[i+3];
  if(a<18)continue;
  const low=Math.min(src[i],src[i+1],src[i+2]),high=Math.max(src[i],src[i+1],src[i+2]);
  if(low<116||high-low>77)continue;
  mask[p]=Math.round(255*Math.min(1,(low-115)/58,(78-high+low)/39));
  if(low>152&&Math.min(src[i-1],src[i+7],src[i-w*4+3],src[i+w*4+3])<18)queue[end++]=p
 }
 const visit=p=>{
  if(!mask[p])return;
  const a=4*p+3;
  src[a]=d[a]=Math.round(src[a]*(1-mask[p]/255));mask[p]=0;
  queue[end++]=p
 };
 const seeds=end;
 for(let j=0;j<seeds;j++)visit(queue[j]);
 for(let j=seeds;j<end;j++){
  const p=queue[j];visit(p-1);visit(p+1);visit(p-w);visit(p+w)
 }
}

// Each signature describes five scan-line widths on one known 400px plate.
// Only clear neutral remnants inside the measured pockets of negative space.
// Bright white coats and all unregistered illustrations are left untouched.
const pockets={
 '232,288,273,182,147':[[0,0,400,400,138,238,109]], // 085 S
 '232,275,271,174,132':[[0,0,400,400,138,238,109]], // 085 N
 '256,259,241,145,77':[[87,179,161,219],[241,178,313,218]], // 039 S
 '251,251,238,143,86':[[91,180,161,220],[240,179,311,218]], // 039 N
 '200,235,310,227,56':[[55,174,269,256,163],[65,88,230,163,154],[174,265,286,315,154]], // 039 W
 '226,227,189,128,111':[[229,67,310,196]], // 069 S
 '219,217,202,208,167':[[99,74,182,207]], // 069 N
 '112,133,155,165,64':[[114,138,156,181,213],[230,135,275,180,213]], // 142 S
 '108,140,145,161,60':[[128,142,175,184,214],[237,138,289,186,214]], // 142 N
 '95,227,215,215,173':[[220,151,290,193]], // 014 W
 '118,269,257,225,69':[[278,169,338,226]], // 059 W
 '164,233,284,159,78':[[192,145,321,293,171],[86,172,140,210,171]], // 094 W
 '76,329,316,247,0':[[0,0,400,400,140]], // 096 W
 '99,290,322,93,0':[[0,0,400,400,163,231]], // 099 W
 '109,154,202,180,130':[[210,185,268,302]], // 100 W
 '87,222,289,188,43':[[93,99,300,235,167]], // 110 N
 '224,221,149,112,102':[[178,278,223,330,158]], // 111 S
 '117,313,327,256,144':[[0,0,400,400,140,227]], // 112 S
 '115,292,323,336,151':[[0,0,400,400,140,227]], // 112 N
 '110,227,211,241,180':[[151,132,228,174,213],[69,161,132,200,214],[73,226,155,283,222,255,34],[207,203,241,256,218,255,34],[155,265,225,298,220,255,34],[164,338,219,356,219,255,34]], // 143 S
 '104,230,215,237,178':[[172,133,246,174,213],[270,157,330,198,214],[240,225,330,282,222,255,34],[160,202,190,254,218,255,34],[175,264,248,298,220,255,34],[178,338,236,356,219,255,34]], // 143 N
 '165,168,168,174,140':[[158,47,230,75,209]], // 150 S
 '161,111,166,136,121':[[161,43,234,74,205]], // 150 N
 '150,262,258,267,222':[[186,74,309,183,173]], // 199 S
 '218,254,290,267,133':[[224,163,352,292,177]], // 222 W
 '286,246,223,205,173':[[0,0,400,400,133,222,87]], // 222 S
 '279,241,218,193,199':[[0,0,400,400,133,222,87]], // 222 N
 '95,214,242,204,274':[[0,0,400,400,145,210,75]], // 117 S
 '75,239,235,195,148':[[0,0,400,400,90,155,84]], // 100 S
 '87,241,225,170,146':[[0,0,400,400,90,155,84]], // 100 N
 '116,208,242,233,281':[[0,0,400,400,153,207,68]], // 117 N
 '254,267,218,234,205':[[0,0,400,400,143,215,69]], // 187 S
 '240,231,216,226,195':[[0,0,400,400,143,215,69]], // 187 N
 '201,155,151,162,69':[[159,98,231,158,192]] // 241 N
};
function clearPockets(src,d,w,h){
 if(w!==400||h!==400)return;
 const key=[100,184,220,284,324].map(y=>{
   let count=0;
   for(let i=4*y*w+3,end=i+4*w;i<end;i+=4)if(src[i]>125)count++;
   return count
 }).join(',');
 const regions=pockets[key];if(!regions)return;
 for(const [l,t,r,b,low=185,ceiling=255,limit=55] of regions)for(let y=t;y<b;y++)for(let x=l;x<r;x++){
  const i=4*(x+y*w),a=src[i+3];if(!a||a>ceiling)continue;
  const lo=Math.min(src[i],src[i+1],src[i+2]),chroma=Math.max(src[i],src[i+1],src[i+2])-lo;
  // Feather the transition into colored outlines and fine fur.
  if(lo<=low-33||chroma>=limit)continue;
  const weight=Math.min(1,(lo-low+33)/38,(limit-chroma)/29);
  src[i+3]=d[i+3]=Math.round(a*(1-weight))
 }
}

export function cleanSprite(img){
 if(!img||cleaned.has(img))return cleaned.get(img)||img;
 const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height;
 if(!w||!h||w*h>5000000)return img;
 const out=document.createElement('canvas');out.width=w;out.height=h;
 const ctx=out.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0);
 const pixels=ctx.getImageData(0,0,w,h),d=pixels.data,src=d.slice();
 trimBacking(src,d,w,h);
 clearPockets(src,d,w,h);
 const n=w*h,depth=new Uint8Array(n);
 for(let i=0;i<n;i++)depth[i]=src[i*4+3]<18?0:6;
 for(let i=0;i<n;i++)if(depth[i])depth[i]=Math.min(depth[i],1+(i%w?depth[i-1]:0),1+(i>=w?depth[i-w]:0));
 for(let i=n-1;i>=0;i--)if(depth[i])depth[i]=Math.min(depth[i],1+(i%w<w-1?depth[i+1]:0),1+(i<n-w?depth[i+w]:0));
 for(let i=0;i<n;i++){
  const j=i*4,a=src[j+3],t=depth[i];if(!t){d[j+3]=0;continue}
  if(t>4&&a>244)continue;
  const x=i%w,y=Math.floor(i/w);
  let best=0,k=j;
  for(let yy=Math.max(0,y-4);yy<=Math.min(y+4,h-1);yy++)for(let xx=Math.max(0,x-4);xx<=Math.min(w-1,x+4);xx++){
   const q=yy*w+xx,l=q*4;if(src[l+3]<205||depth[q]<t)continue;
   const weight=depth[q]*4+src[l+3]/20-((xx-x)**2+(yy-y)**2);
   if(weight>best){best=weight;k=l}
  }
  const lift=Math.min(src[j]-src[k],src[j+1]-src[k+1],src[j+2]-src[k+2]);
  const matte=Math.max(0,Math.min(1,(lift-8)/43)),fade=Math.min(1,(5-t)*.34);
  const f=Math.min(1,matte*fade+(1-a/255)*.72);
  for(let c=0;c<3;c++)d[j+c]+=f*(src[k+c]-src[j+c]);
  const white=Math.max(0,Math.min(1,(Math.min(src[j],src[j+1],src[j+2])-170)/55));
  d[j+3]=a*(1-white*matte*fade*(t===1?.94:t===2?.61:.21))*(t===1&&a<150?.78:1);
 }
 ctx.putImageData(pixels,0,0);cleaned.set(img,out);cleaned.set(out,out);return out;
}
