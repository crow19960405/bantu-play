import {directions,seatPoint,frameCount} from './creature-motion.mjs';

// Each direction uses its own sheet. The decoded bitmap stays small on mobile.
export async function atlas(req,{resources,draw,describe,canvas,toBytes,progress=()=>{},yieldFrame=async()=>{}}){
 const {id,act,comp,p}=req;
 if(!Number.isFinite(req.clip?.duration)||req.clip.duration<=0)throw new Error('動作秒數無效');
 // Upgrade older 3–12-frame requests before allocating the four sheets.
 const clip={...req.clip,frames:comp&&id==='003'&&act==='fly'?64:frameCount(req.clip.duration)};
 const files=new Map(),width=192,height=168,columns=Math.ceil(Math.sqrt(clip.frames*height/width)),rows=Math.ceil(clip.frames/columns);
 const sheet=canvas(width*columns,height*rows),out=sheet.getContext('2d'),tile=canvas(width,height),ctx=tile.getContext('2d');
 const meta={format:'bantu-cardinal-clip-1',kind:comp?'companion':'npc',id,name:p.name,action:act,opponent:req.op?.id||null,clip,secondsPerFrame:clip.duration/clip.frames,cellWidth:width,cellHeight:height,columns,rows,layout:'row-major',skill:comp&&['skill','duel'].includes(act)?p.skill:undefined,partnerSkill:req.op?.skill,views:[]};
 try{
  for(let d=0;d<4;d++){
   progress(d+1);
   const r=await resources({...req,d,clip}),path=directions[d]+'.png';
   out.clearRect(0,0,sheet.width,sheet.height);
   for(let j=0;j<clip.frames;j++){
    ctx.clearRect(0,0,width,height);draw(ctx,r,j/clip.frames,true);
    out.drawImage(tile,(j%columns)*width,Math.floor(j/columns)*height);
    if(j%14===13)await yieldFrame()
   }
   files.set(path,await toBytes(sheet));
   meta.views.push({direction:directions[d],path,source:r.art?.flight?.sheet?'每向 64 張獨立生成圖格':r.art?.flight?"四向獨立飛行原畫與關節補間":r.art?.redesigned?"新版立繪與分層動作":r.art?.retained?"保留立繪與分層動作":describe(r),mirrored:!!(r.art&&!r.art.frames&&r.art.v.mirror),seat:r.art?.rider?seatPoint(r.art,req.seats[d]):null})
  }
  files.set('clip.json',new TextEncoder().encode(JSON.stringify(meta,null,2)));
  return {files,meta}
 }finally{sheet.width=tile.width=1}
}
