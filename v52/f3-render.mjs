// Original F3 sheets. All paths are relative to this module in the offline game.
import {isF3} from './f3-choice.mjs';

const root=new URL('../looks/motion/',import.meta.url);
const directions={down:'front',up:'back',left:'left',right:'right'};
const actions=['idle','walk','run','ride'];
const field=new Map(),gallery=new Map(),states=new WeakMap();
let preparing;
const retryDelay=15000;
let index,unavailableUntil=0;

async function catalogue(){
 const response=await fetch(new URL('manifest.json',root),{signal:globalThis.AbortSignal?.timeout?.(10000)});
 if(!response.ok)throw Error('manifest '+response.status);
 const {clips}=await response.json(),out=new Map();
 for(const clip of clips){
  const {action,direction,src,verified,frames,cols,width,height,footX,footY,standing,duration}=clip||{};
  const key=action+'-'+direction;
  if(!actions.includes(action)||!Object.values(directions).includes(direction)||
     verified===false||src!==key+'.webp'||frames!==64||cols!==8||
     ![width,height].every(n=>Number.isSafeInteger(n)&&n>0)||
     ![standing,duration].every(n=>Number.isFinite(n)&&n>0)||
     ![footX,footY].every(Number.isFinite))continue;
  out.set(key,clip)
 }
 if(!out.size)throw Error('empty F3 manifest');
 return out
}
// Field actors never exceed 42 * 1.26 * 1.44 * 2 device pixels in height.
// Resize once in memory. Keep every cel, and use the unscaled anchor values
// when painting. The fitting room still has a separate full-size cache.
async function compact(clip,image){
 const cols=clip.cols,rows=clip.frames/cols,h=Math.min(clip.height,Math.ceil(156*clip.height/clip.standing));
 const w=Math.round(clip.width*h/clip.height),width=cols*w,height=rows*h;
 if(typeof createImageBitmap==='function'){
  try{
   const bitmap=await createImageBitmap(image,{resizeWidth:width,resizeHeight:height,resizeQuality:'high'});
   if(bitmap.width===width&&bitmap.height===height)return {clip,image:bitmap,w,h};
   bitmap.close?.()
  }catch{} // Fall through to the local canvas on older browser engines.
 }
 if(typeof document!=='undefined'){
  const small=document.createElement('canvas');small.width=width;small.height=height;
  const c=small.getContext('2d');
  if(c){
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
   c.drawImage(image,0,0,width,height);
   return {clip,image:small,w,h}
  }
 }
 return {clip,image}
}
async function load(key,local){
 if(Date.now()<unavailableUntil)return null;
 index??=catalogue().catch(error=>{
  index=null;unavailableUntil=Date.now()+retryDelay;
  console.warn('F3 動作清單載入失敗',error);
  return null
 });
 const records=await index;
 if(!records)return null;
 const clip=records.get(key);
 if(!clip)throw Error('missing F3 clip '+key);
 const image=new Image();
 image.decoding='async';
 image.src=new URL(clip.src,root).href;
 let timer;
 try{
  await Promise.race([image.decode(),new Promise((_,reject)=>{
   timer=setTimeout(()=>reject(Error('F3 decode timeout '+key)),10000)
  })])
 }finally{clearTimeout(timer)}
 if(image.naturalWidth!==clip.width*clip.cols||
    image.naturalHeight!==clip.height*Math.ceil(clip.frames/clip.cols))throw Error('invalid F3 sheet '+key);
 return local?compact(clip,image):{clip,image}
}
function sheet(key,cache){
 const local=cache===field;
 let entry=cache.get(key);
 if(entry&&entry.retry&&Date.now()>=entry.retry){cache.delete(key);entry=null}
 if(!entry){
  entry={};
  cache.set(key,entry);
  entry.ready=load(key,local).catch(error=>{
   console.warn('F3 動作載入失敗',key,error);return null
  }).then(result=>{
   entry.sheet=result;
   if(!result)entry.retry=Date.now()+retryDelay;
   // Compact map sheets stay resident across turns and speed changes.
   // Full-size previews only need the currently selected and last poses.
   if(!local)for(const [id,item] of cache){
    if(cache.size<=3)break;
    if(id!==key&&item.sheet)cache.delete(id)
   }
   return !!result
  })
 }else if(!local&&entry.sheet){
  cache.delete(key);cache.set(key,entry)
 }
 return entry
}
// Prepare only when an eligible 006 is active, reuse the cached sheets
// when the player turns or rides again.
export async function warmRideF3(look,dir='down'){
 if(!isF3(look))return false;
 const first=directions[dir]||'front';
 const faces=[...new Set([first,...Object.values(directions)])];
 let ok=true;
 async function worker(){
  while(faces.length&&isF3(look)){
   if(!await sheet('ride-'+faces.shift(),field).ready)ok=false
  }
 }
 await Promise.all([worker(),worker()]);
 return ok
}
export async function warmF3(look,dir='down'){
 if(!isF3(look))return false;
 const face=directions[dir]||'front';
 const pose=sheet('idle-'+face,field);
 if(!preparing){
  const faces=[...new Set([face,...Object.values(directions)])];
  const queue=['walk','run','idle'].flatMap(a=>faces.map(f=>a+'-'+f));
  // Two lanes, in parallel with terrain preparation. A turn can request
  // a queued sheet immediately and still shares its single in-flight decode.
  async function lane(){while(queue.length&&isF3(look))await sheet(queue.shift(),field).ready}
  preparing=Promise.all([pose.ready.then(lane),lane()]).finally(()=>{preparing=null});
 }
 let timer;
 try{
  return await Promise.race([Promise.all([pose.ready,preparing]).then(([ok])=>ok),
   new Promise(resolve=>{timer=setTimeout(()=>resolve(!!pose.sheet),2600)})])
 }finally{clearTimeout(timer)}
}

// Zero-based passing/contact poses measured on the individual 64-frame
// sheets. The clips contain different numbers of steps. The field advances
// one step per half-cycle, including partial strides across tile boundaries.
const steps={
 walk:{front:[8,21,34,48],back:[0,16,32,48],left:[5,16,27,38,47,58],right:[4,20,36,52]},
 run:{front:[2,10,18,27,37,49,58],back:[3,10,18,24,32,40,49,57],
      left:[5,16,26,36,46,52,61],right:[5,10,20,30,40,49,59]}
};
function gaitFrame(clip,distance){
 const marks=steps[clip.action][clip.direction];
 const unit=distance%marks.length,i=Math.floor(unit);
 const a=marks[i],b=marks[i+1]??marks[0]+clip.frames;
 // A raw front-walk interval of 24 cels in 360 ms outruns a 60 Hz
 // display. Keep contact corrections small around the uniform stride
 // clock. The loop advances through all 64 cels in the same total time.
 const contact=a+(b-a)*(unit-i),steady=marks[0]+unit*clip.frames/marks.length;
 return Math.floor(steady+(contact-steady)*.25+1e-8)%clip.frames
}
function paint(c,x,feet,height,dir,action,ms,distance,cache=gallery){
 const face=directions[dir]||'front';
 const key=(actions.includes(action)?action:'idle')+'-'+face;
 const desired=sheet(key,cache);
 if(cache===gallery&&!desired.sheet)return false;
 let state=states.get(c);
 if(!state||state.cache!==cache){state={cache};states.set(c,state)}
 if(!desired.sheet){
  sheet('idle-'+face,cache);
  if(face!=='front'&&!state.last)sheet('idle-front',cache)
 }
 // Even during a cold start, prefer the same direction at a different
 // speed to showing the old direction while the player is already turning.
 const other=action==='walk'?'run':action==='run'?'walk':null;
 const active=desired.sheet||(other&&cache.get(other+'-'+face)?.sheet)
  ||cache.get('idle-'+face)?.sheet||cache.get('walk-'+face)?.sheet||cache.get('run-'+face)?.sheet
  ||state.last||cache.get('idle-front')?.sheet;
 if(!active)return false;
 const {clip,image}=active;
 const {width,height:h,cols,footX,footY,standing,frames,duration}=clip;
 const frame=steps[clip.action]&&Number.isFinite(distance)?gaitFrame(clip,distance):
  Math.floor(Math.max(0,ms||0)/(duration*1000)*frames)%frames;
 const k=height/standing;
 c.save();
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 const sw=active.w??width,sh=active.h??h;
 c.drawImage(image,frame%cols*sw,Math.floor(frame/cols)*sh,sw,sh,
  x-footX*k,feet-footY*k,width*k,h*k);
 c.restore();
 state.last=active;
 return true
}

// This explicit preview is separate from the player's saved wardrobe.
export function paintF3Preview(c,x,feetY,height,dir,action,ms){
 return paint(c,x,feetY,height,dir,action,ms)
}
export function paintF3Player(c,look,x,feet,height,dir,move,phase,parity,run,ms,opt,reduced){
 if(opt.f3Local!==true||opt.preview||!isF3(look))return false;
 const action=opt.mounted?'ride':move&&!opt.stopping&&!opt.boating&&!opt.diving?(run?'run':'walk'):'idle';
 let state=states.get(c);
 if(!state||state.cache!==field){state={cache:field};states.set(c,state)}
 // The field supplies continuous travelled strides, independent of RAF
 // count, tile boundaries and directional sprite changes. Retain the
 // phase/parity adapter for the older renderer and local tools.
 const raw=(phase||0)+((parity||0)%2);
 if(Number.isFinite(opt.strides))state.distance=opt.strides;
 else if(!steps[action]||state.raw==null||ms<state.ms||ms-state.ms>300)state.distance=raw;
 else state.distance+=(raw-state.raw+2)%2;
 state.raw=raw;state.ms=ms;
 // Reduced motion suppresses idle movement, not the feet while travelling.
 return paint(c,x,feet,height,dir,action,reduced?0:ms,state.distance,field)
}
