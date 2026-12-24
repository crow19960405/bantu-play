import {catalog,offsets} from './catalog.mjs';
import {loadArt,avatarFrameKey} from './renderer.mjs';
let art=null,task=null;
export const currentArt=()=>art;
export function loadAvatar(){
 if(task)return task;
 const packs=new Map();
 async function loadImage(path){
  if(path.startsWith('./art/')){
   const res=await fetch(new URL(path,import.meta.url));
   if(!res.ok)throw Error('無法取得旅人原畫');
   const src=URL.createObjectURL(await res.blob());
   try{const img=new Image();img.src=src;await img.decode();return img}finally{URL.revokeObjectURL(src)}
  }
  const [id,start,length]=offsets[path];
  if(!packs.has(id))packs.set(id,fetch(new URL('./wardrobe-'+id+'.bin',import.meta.url)).then(r=>{
    if(!r.ok)throw Error('無法取得衣櫥圖層');return r.blob();
  }));
  const blob=await packs.get(id);
  const url=URL.createObjectURL(blob.slice(start,start+length,'image/webp'));
  try{const img=new Image();img.src=url;await img.decode();return img}finally{URL.revokeObjectURL(url)}
 }
 // The field animates joints at runtime. Decode only the eight neutral
 // body drawings and equipment needed by the editor and world.
 const bodies=new Set(['male','female'].flatMap(g=>[0,1,2,3].map(d=>avatarFrameKey(catalog,g,d,0))));
 const files=catalog.files.filter(path=>bodies.has(path.split('/').pop())||!/(male|female|player)-/.test(path));
 for(const part of ['traveler','braided','trailPack','groveCape','sprout']){
  for(let d=0;d<4;d++)files.push('./art/'+part+'-'+d+'.webp');
 }
 task=loadArt({manifest:{...catalog,files},loadImage}).then(res=>art=res).catch(err=>{task=null;throw err}).finally(()=>packs.clear());
 return task;
}
