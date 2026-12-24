// Each row-major atlas has its own measured ground contact and reference height.
// The caller still owns world-space positioning, gameplay timing and collision.
import {approved} from './approved.mjs';
export const key51 = (kind,id,action,d) =>
  [kind,kind==='pet'?String(id).padStart(3,'0'):id,action,d].join('/');
export const minFrames=60;
const validPositive=n=>Number.isFinite(n)&&n>0;
export function validGrid({cols,rows,count}={}) {
  return [cols,rows,count].every(n=>Number.isInteger(n)&&n>0) &&
    count>=minFrames && count<=rows*cols && count>cols*(rows-1);
}
export function validRecord(r,key){
  if(key&&/^(hero|npc|pet)\//.test(key)){
    const check=r?.faceReview;
    if(check?.version!==1||check.key!==key||check.sha256!==r.sha256||check.count!==r.count)return false
  }
  return !!r && validGrid(r) && r.medium==='hand-drawn' && r.reviewed===true &&
    r.unique===r.count && /^[0-9a-f]{64}$/.test(r.sha256) &&
    /^art\/[a-z0-9_-]+\.(webp|png)$/i.test(r.file) &&
    [r.w,r.h].every(n=>Number.isInteger(n)&&n>=16) &&
    r.w*r.h*r.rows*r.cols<=16777216 &&
    [r.ax,r.ay,r.reference].every(Number.isFinite) &&
    r.ax>=0&&r.ax<=r.w&&r.ay>=0&&r.ay<=r.h&&r.reference>0&&r.reference<=r.h;
}
export const hasCel51=(kind,id,action,d)=>Object.hasOwn(approved,key51(kind,id,action,d))&&validRecord(approved[key51(kind,id,action,d)],key51(kind,id,action,d));
export function paintSheet(c,im,r,u,x,y,h,width){
  if(!Number.isFinite(u)||!validPositive(h)||!Number.isFinite(x+y)||
     im.width!==r.cols*r.w||im.height!==r.rows*r.h)return false;
  const n=Math.max(0,Math.min(r.count-1,Math.floor(u*r.count)));
  const sy=h/r.reference,sx=validPositive(width)?width/r.w:sy;
  c.drawImage(im,(n%r.cols)*r.w,Math.floor(n/r.cols)*r.h,r.w,r.h,
    x-r.ax*sx,y-r.ay*sy,r.w*sx,r.h*sy);
  return true;
}
// Content verification binds reviewed metadata to the exact bytes validated
// offline. Never silently substitute a stale sheet from an earlier release.
export async function decodeSheet(r) {
  if(!validRecord(r))throw Error('未通過原畫驗收');
  const url=new URL(r.file,import.meta.url);url.searchParams.set('rev',r.sha256.slice(0,12));
  const res=await fetch(url);
  if(!res.ok)throw Error('圖集無法讀取');
  const raw=await res.arrayBuffer();
  const sum=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',raw)),n=>n.toString(16).padStart(2,'0')).join('');
  if(sum!==r.sha256)throw Error('圖集與驗收版本不符');
  const im=await createImageBitmap(new Blob([raw],{type:r.file.endsWith('png')?'image/png':'image/webp'}));
  if(im.width!==r.cols*r.w||im.height!==r.rows*r.h){im.close();throw Error('圖集尺寸不符')}
  return im;
}
const sheets=new Map(),busy=new Set(),failures=new Map();
let bytes=0;
export function clearCels51(){
  for(const im of sheets.values())im.close();
  sheets.clear();failures.clear();bytes=0;
}
async function request(key,r){
  if(busy.has(key)||busy.size>=2||Date.now()<(failures.get(key)||0))return;
  busy.add(key);
  try{
    const im=await decodeSheet(r);
    bytes+=im.width*im.height*4;
    while(bytes>64*1024*1024&&sheets.size){
      const [k,old]=sheets.entries().next().value;
      bytes-=old.width*old.height*4;old.close();sheets.delete(k);
    }
    sheets.set(key,im);failures.delete(key);
  }catch(e){
    failures.set(key,Date.now()+60000);
    console.warn('逐格圖集暫停使用',key,e.message);
  }finally{busy.delete(key)}
}
const any=Object.keys(approved).length>0;
export function drawCel51(c,kind,id,action,d,u,x,feet,height,width) {
  if(!any)return false;
  const key=key51(kind,id,action,d),r=approved[key];
  if(!r||!validRecord(r,key))return false;
  const im=sheets.get(key);
  if(!im){void request(key,r);return false}
  sheets.delete(key);sheets.set(key,im);
  return paintSheet(c,im,r,u,x,feet,height,width);
}
