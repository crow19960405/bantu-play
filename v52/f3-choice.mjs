// Local display option, stored independently of the travel save and backups.
// This module is used for the local hero only. It never changes a peer or NPC.
const key = 'bantu:local:hero-outfit:52';
let active = false;
try { active = globalThis.localStorage?.getItem(key) === 'F3' } catch {}
export function isF3(look){return look?.previewF3===true||active}
export function chooseF3(on){
 active = !!on;
 try {
  if(active) localStorage.setItem(key,'F3'); else localStorage.removeItem(key);
  return true;
 } catch { return false }
}
