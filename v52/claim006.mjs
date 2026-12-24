// Offline ticket. No remote profile lookup, no inventory change during startup.
// A receipt belongs to this story save and survives the normal slot export.
const stamp='75865680efd046ec7ba9cb84a971083605ab58245bb9d283d0df7d578a9c6221';
const receipt='received:companion-006-v52';
const occupied=new WeakSet();
const fail=message=>({ok:false,message});
const already='這份旅程已經領取過了。';
const stale='另一個分頁已儲存新進度，請先回到最新的旅程。';
const retry='儲存未完成。請確認瀏覽器可以保存遊戲進度、空間足夠，再試一次。';
const wrong='請回到原角色的單人旅程，再從旅人手帖領取。';
function active(g){
 return !!(g?.save && g.overlay47 && g.mode==='menu' && !g.exploring45 &&
   !g.v44Browsing && !g.zoneNet && !g.battle && g.canSaveToTitle46?.() &&
   g.save.slot!=null && String(g.save.slot)===String(g.slot));
}
export function canReceive006(g){
 return active(g)&&Array.isArray(g.save.flags)&&!g.save.flags.includes(receipt)
}
function destination(g,h){
 return h.room(g.save,g.db.rules.partySize)?'party':'box'
}
export async function receive006(g,code,h,{stillOpen=()=>true,store=globalThis.localStorage}={}){
 if(!active(g))return fail(wrong);
 if(!canReceive006(g))return fail(already);
 if(occupied.has(g))return fail('正在處理這份序號。');
 const s=g.save,view=g.overlay47,slot=String(g.slot),dest=destination(g,h);
 if(s.pendingOverflow)return fail('請先處理等待安置的萌伴，再回來領取。');
 if(s.riding||g.rideMotion)return fail('請先在安全的陸地上下坐騎，再回來領取。');
 const normalized=String(code).normalize('NFKC').toUpperCase().replace(/[\s-]/g,'');
 const invalid='序號不符，請確認已貼上整組領取碼。';
 if(!/^[A-HJ-NP-Z2-9]{20}$/.test(normalized))return fail(invalid);
 occupied.add(g);
 try{
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(normalized));
  if(Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('')!==stamp)return fail(invalid);
  // Never use a stale reference if the modal closed or its slot changed while awaiting the digest.
  if(!stillOpen()||!canReceive006(g)||g.save!==s||view!==g.overlay47||String(g.slot)!==slot||
     s.pendingOverflow||s.riding||g.rideMotion||dest!==destination(g,h))return fail(wrong);
  const k=h.key(slot),raw=store.getItem(k),previous=h.read(raw,slot);
  if(!previous||previous.saveSeq!==s.saveSeq||previous.flags.includes(receipt))return fail(previous?.flags.includes(receipt)?already:stale);
  const candidate=JSON.parse(JSON.stringify(s));
  const random=crypto.getRandomValues(new Uint32Array(4));
  const uid='m'+Array.from(random.slice(1),n=>n.toString(36)).join('');
  const mon=h.make(6,8,g.db,random[0],{uid}).mon;
  if(mon.speciesId!==6||mon.level!==8||!(mon.hp>0)||!mon.moves.length||h.all(candidate).some(m=>m.uid===uid||m.instanceId===uid))return fail(retry);
  candidate[dest].push(mon);
  if(dest==='party'&&!h.lead(candidate,mon.uid))return fail(retry);
  if(!candidate.seen.includes(6))candidate.seen.push(6);
  if(!candidate.caught.includes(6))candidate.caught.push(6);
  candidate.flags.push(receipt);
  // Retain a second, immutable pre-gift copy even after the usual :bak rotates.
  const copyKey=k+':before006:'+uid;
  if(store.getItem(copyKey)!==null||store.getItem(k)!==raw)return fail(stale);
  let result;
  try{
   store.setItem(copyKey,raw);
   if(store.getItem(copyKey)!==raw||store.getItem(k)!==raw)return fail(stale);
   result=h.write(candidate,store);
  }finally{
   if(!result?.ok&&store.getItem(copyKey)===raw)store.removeItem(copyKey)
  }
  if(!result?.ok)return fail(result?.reason==='stale'?stale:retry);
  // Match the original game's in-place party mutations. Preserve held references
  // to the story and to the player's existing companions in the running field.
  if(dest==='party'){s.party.unshift(mon);s.follower=0;s.riding=false;g.partySel=uid}
  else s.box.push(mon);
  s.seen=candidate.seen;s.caught=candidate.caught;s.flags=candidate.flags;
  s.saveSeq=candidate.saveSeq;s.savedAt=candidate.savedAt;s.formatVersion=candidate.formatVersion;
  g.saveFault='';
  if(dest==='party'){
   g.syncFollower();g.resetFollow()
  }
  return {ok:true,dest,message:dest==='party'?'8 等木靈柴老大已加入隊伍並設為首發。':'8 等木靈柴老大已寄放在育幼院。請找育幼師取出，再到隊伍設為首發。'}
 }catch{return fail(retry)}
 finally{occupied.delete(g)}
}
export function claimDialog006(g,h){
 if(!canReceive006(g)||document.getElementById('companion-ticket52'))return;
 const d=document.createElement('dialog'),slot=g.save,view=g.overlay47,into=destination(g,h);
 const party=into==='party';
 d.id='companion-ticket52';d.setAttribute('aria-labelledby','ticket-title52');
 d.style.cssText='width:min(418px,92vw);max-width:94vw;box-sizing:border-box;padding:0;border:1px solid #c4a269;border-radius:16px;color:#244538;background:#fff8e8;font:16px/1.6 system-ui,sans-serif;box-shadow:0 18px 80px #12271dcc;max-height:91dvh;overflow:auto;text-align:left';
 const el=(tag,parent,label,style='')=>{
  const e=document.createElement(tag);e.textContent=label;e.style.cssText=style;parent.append(e);return e
 };
 const header=el('div',d,'旅人手帖　·　領取萌伴','padding:15px 22px;background:#1d503e;color:#ffefc6;font-weight:700;letter-spacing:.08em');
 header.id='ticket-title52';
 const b=el('div',d,'','padding:18px 22px 22px');
 el('p',b,'領取角色　'+(slot.playerNickname||slot.playerName||'旅人'),'margin:0 0 5px;color:#6a644b');
 el('strong',b,'圖鑑 006　木靈柴老大　Lv.8','font-size:19px;color:#174937');
 const expl=el('p',b,party?'領取後會加入隊伍，成為首發並跟著你探險。原有萌伴都會保留。':'目前隊伍已滿。可先取消並到育幼院空出一格，或直接將新萌伴寄放在育幼院。','margin:8px 0 16px');
 const input=el('input',b,'','width:100%;min-height:48px;box-sizing:border-box;border:1px solid #bb9f66;background:white;color:#1b402f;border-radius:9px;padding:0 12px;font:16px monospace;letter-spacing:.02em');
 input.autocomplete='off';input.spellcheck=false;input.maxLength=64;input.placeholder='貼上領取碼';input.setAttribute('aria-label','領取碼');
 const msg=el('div',b,'','margin:8px 0;font-size:14px;color:#96432d');msg.setAttribute('role','status');
 const bar=el('div',b,'','display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;margin-top:15px');
 const control='font:600 15px system-ui;border-radius:9px;padding:10px 13px;min-height:43px;cursor:pointer;line-height:1.4;border:1px solid #b49a66;';
 const cancel=el('button',bar,'取消',control+'background:#faf0d7;color:#284639');
 const go=el('button',bar,party?'領取並設為首發':'領取並寄放',control+'background:#21523f;color:#fff2cd');
 cancel.type=go.type='button';
 const valid=()=>d.open&&g.save===slot&&g.overlay47===view&&destination(g,h)===into;
 const exit=()=>{d.close();d.remove()};
 cancel.onclick=exit;d.onclose=()=>d.remove();
 go.onclick=async()=>{
  if(!valid()||!canReceive006(g)){msg.textContent=wrong;return}
  go.disabled=true;
  let r;
  try{r=await receive006(g,input.value,h,{stillOpen:valid})}catch{r=fail(retry)}
  if(!d.open)return;
  go.disabled=false;
  if(!r.ok){msg.textContent=r.message;input.focus();input.select();return}
  input.value='';input.remove();msg.textContent='';cancel.remove();
  expl.textContent=r.message;go.textContent='回到地圖';
  go.onclick=()=>{exit();if(g.overlay47===view&&g.mode==='menu'){g.mode='world';view.resume()}};
  d.oncancel=e=>{e.preventDefault();go.click()};
  g.render();go.focus()
 };
 d.addEventListener('keydown',e=>{
  e.stopPropagation();
  if(e.target===input&&e.key==='Enter'&&!e.isComposing){e.preventDefault();if(!e.repeat)go.click()}
 });
 d.addEventListener('keyup',e=>e.stopPropagation());
 document.body.append(d);d.showModal();input.focus()
}
