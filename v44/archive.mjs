// The new trial retains the snapshot format with isolated keys. This file only
// reads the selected travel slot. No cookies, account or online room keys.
export function snapshot(slot,storage=localStorage){
  const key='bantu:v52:story:'+encodeURIComponent(String(slot));
  const rows=['',':bak',':premigrate',':seq'].map(s=>[s||'main',storage.getItem(key+s)]).filter(([,v])=>v!==null);
  return rows.some(([k])=>k!==':seq')?{format:'bantu-slot-snapshot-1',slot:String(slot),time:Date.now(),values:Object.fromEntries(rows)}:null
}
export function readBeforeBoot(slot,reader,store=localStorage){
  // The legacy migration may write to :premigrate or repair a malformed save.
  // Until the user explicitly continues, redirect all those writes to a copy.
  const overlay=new Map();
  return reader(slot,{getItem:k=>overlay.has(k)?overlay.get(k):store.getItem(k),setItem:(k,v)=>overlay.set(k,String(v))})
}
let copy;
export function rememberSlot(slot){
 let s;
 try{s=snapshot(slot)}catch{return}
 if(!s)return;
 copy=s;
 try{
  const request=indexedDB.open('bantu-safety-v52',1);
  request.onupgradeneeded=()=>request.result.createObjectStore('original');
  request.onsuccess=()=>{
   const db=request.result,tx=db.transaction('original','readwrite'),os=tx.objectStore('original'),r=os.get(s.slot);
   r.onsuccess=()=>{if(r.result)copy=r.result;else os.add(s,s.slot)};
   tx.oncomplete=tx.onabort=()=>db.close()
  }
 }catch{}
}
export function downloadSlot(slot,original){
 let s;
 try{s=original?copy:snapshot(slot)}catch{}
 if(!s)return false;
 const a=document.createElement('a');
 a.download='Bantu-'+(original?'before-V52':'current')+'-'+new Date(s.time).toISOString().slice(0,10)+'.json';
 a.href=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:'application/json'}));
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);return true
}
