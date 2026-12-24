import {studio,files} from './config.mjs';
const url=key=>new URL(key,import.meta.url).href;
const check=response=>{if(!response.ok)throw Error('載入遊戲素材失敗 '+response.status);return response};
const read=path=>fetch(path).then(check).then(r=>r.json());
const code=id=>String(id).padStart(3,'0');
const packs=new Map(),objects=new Map();
export async function media(key){
 const value=files[key];
 if(!value)throw Error('沒有對應素材 '+key);
 if(studio)return url(value);
 if(objects.has(key))return objects.get(key);
 const [pack,start,n]=value;
 if(!packs.has(pack))packs.set(pack,fetch(url('./media/'+pack)).then(check).then(r=>r.blob()).catch(e=>{packs.delete(pack);throw e}));
 const block=await packs.get(pack);
 if(start+n>block.size)throw Error('素材尚未完整下載');
 if(!objects.has(key))objects.set(key,URL.createObjectURL(block.slice(start,start+n,'image/webp')));
 return objects.get(key)
}
let dex,world;
export function getDex(){
 return dex??=read(studio?'/companions/list.json':url('dex.json')).catch(e=>{dex=null;throw e})
}
async function template(id){
 if(id!=='index'&&!/^[WI]\d\d$/.test(id))throw Error('地區代碼無效');
 if(studio)return read('/workshop/world-v24/'+id+'.json?v=49a');
 if(!globalThis.DecompressionStream)return read(url('regions/'+id+'.json'));
 world??=fetch(url('world.gz?v=49a')).then(check).then(async r=>{
  const data=new Uint8Array(await r.arrayBuffer());
  if(data[0]!==31||data[1]!==139)return JSON.parse(new TextDecoder().decode(data));
  if(!globalThis.DecompressionStream)throw Error('此瀏覽器無法解壓地圖');
  return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).json()
 }).catch(e=>{world=null;throw e});
 const data=(await world)[id];if(!data)throw Error('地圖尚未開放');
 return globalThis.structuredClone?structuredClone(data):JSON.parse(JSON.stringify(data))
}
export const getIndex=()=>template('index'),getMap=id=>template(id);
const redrawn=new Set(['010','011','012','019','020','029','030','031','213','214','215','216','248']);
let originals=new Set();
export const keepOriginal=id=>originals.has(code(id));
export async function portrait(value){
 const id=code(value);if(!/^\d{3}$/.test(id)||+id===0||+id>250)throw Error('圖鑑編號無效');
 if(keepOriginal(id))return url(studio?'/companions/original/'+id+'.webp':Number(id)<=25?'../assets/sprites/'+id+'.png':'../pokedex250/large/'+id+'.webp');
 return media('dex/'+id+'.webp')
}
