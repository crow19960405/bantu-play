// A disposable ride on the live map and input handlers. No game save,
// ticket, checkpoint, player identifier, or account is required here.
async function start(){
 const {openField}=await import('../v45/field.mjs');
 const pet={hp:1,level:8,speciesId:6};
 const game={
  trial006:true,
  save:{playerAppearance:{gender:'girl',outfit:'traveler',previewF3:true},riding:false,party:[pet],follower:0},
  db:{speciesById:new Map([[6,{ride:{kind:'land',speed:1.55}}]])},
  followMon:()=>pet,ride006Available:()=>true
 };
 document.getElementById?.('intro')?.setAttribute('hidden','');
 await openField({game,solo:true,initialMap:'W33',previewMinute:620,close:()=>location.replace('./')});
}
start().catch(e=>{
 console.warn('試騎載入失敗',e);
 document.getElementById?.('intro')?.removeAttribute('hidden');
 document.querySelector('#intro p').textContent='載入中斷，請重新整理後再試。';
});
