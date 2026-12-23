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
export function cleanSprite(img){
 if(!img||cleaned.has(img))return cleaned.get(img)||img;
 const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height;
 if(!w||!h||w*h>5000000)return img;
 const out=document.createElement('canvas');out.width=w;out.height=h;
 const ctx=out.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0);
 const pixels=ctx.getImageData(0,0,w,h),d=pixels.data,src=d.slice();
 trimBacking(src,d,w,h);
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
