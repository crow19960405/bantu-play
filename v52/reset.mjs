// The playtest owner retired the original trial. Never touch unrelated application data.
// The new namespace is disjoint even when a V51 tab closes late and writes its old slot.
const oldLocal=k=>typeof k==='string'&&(
 k.startsWith('mengshou:v1:') ||
 /^bantu:travel:46:(solo|world|host|guest):/.test(k) ||
 ['bantu.journey.last.v43','bantu:bag-pins','bantu:track-seen'].includes(k)
);
export async function resetLegacy({storage,tab,databases}={}){
 const outcome={removed:0,backup:'unavailable',errors:0};
 try{
  const db=storage??globalThis.localStorage;
  const obsolete=Array.from({length:db.length},(_,i)=>db.key(i)).filter(oldLocal);
  for(const key of obsolete){
   try{db.removeItem(key);if(db.getItem(key)===null)outcome.removed++;else outcome.errors++}
   catch{outcome.errors++}
  }
 }catch{outcome.errors++}
 try{(tab??globalThis.sessionStorage).removeItem('bantu.journey.session.v43')}catch{outcome.errors++}
 try{
  const idb=databases??globalThis.indexedDB;
  if(idb)outcome.backup=await new Promise(resolve=>{
   const request=idb.deleteDatabase('bantu-safety-v44');
   const timer=setTimeout(()=>resolve('pending'),1200);
   const finish=s=>{clearTimeout(timer);resolve(s)};
   request.onblocked=()=>finish('pending');
   request.onsuccess=()=>finish('deleted');
   request.onerror=()=>finish('error');
  });
 }catch{outcome.backup='error'}
 return outcome
}
export function retireTrial(){
 // All local removals run synchronously. IDB cleanup can finish after the title appears.
 void resetLegacy().then(r=>{
  if(r.errors||r.backup!=='deleted')console.warn('舊版資料可能尚未完整清除。請關閉舊遊戲分頁後再開啟。',r);
  if(!r.removed||typeof document==='undefined')return;
  const msg=document.createElement('div');
  msg.setAttribute('role','status');
  msg.style.cssText='position:fixed;z-index:10000;top:12px;left:50%;transform:translateX(-50%);width:max-content;max-width:85%;padding:11px 16px;background:#173f36;color:#fffbe8;border:1px solid #d6bf82;border-radius:12px;font:15px/1.5 system-ui;text-align:center;pointer-events:none';
  msg.textContent='本輪試玩進度已重置，請開始新的旅程。';
  document.body?.append(msg);setTimeout(()=>msg.remove(),5500);
 });
}
