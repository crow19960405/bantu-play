import {assetURL} from './assets.mjs';
import {downloadSlot} from './archive.mjs';
const icons={phone:'mail',party:'social',bag:'bag',dex:'dex',map:'map',settings:'settings',menu:'journal',quests:'quest'};
export function travelBar(markup){
 return markup+'<button type="button" class="v44-phone" data-act="phone" aria-label="旅人手機"><img src="./v44/icons/mail.webp" alt="">手機</button>'
}
// The phone forwards existing game actions. It has no independent inventory.
const apps=[['v44-address','通訊錄','mail'],['party','隊伍','social'],['bag','背包','bag'],['v44-gallery','動態圖鑑','dex'],['field-v45','世界探索','map'],['quests','委託','quest'],['v44-atlas','各地會館','guild'],['v44-live','線上同行','teleport'],['v44-music','旅途原聲','notifications'],['menu','手帖','journal'],['save','存檔管理','shop'],['settings','設定','settings']];
function menu(name,act,pic){return '<button type="button" data-act="'+act+'"><img alt="" src="./v44/icons/'+pic+'.webp"><span>'+name+'</span></button>'}
export function phoneGrid(game){
 return '<section class="travel-phone"><div class="v44-banner"><b>旅人手訊</b><small>伴途　·　'+String(game.placeName()).replace(/[<>&]/g,'')+'</small><button class="v44-day" type="button" data-act="v44-day">村民作息 ↗</button></div><div class="v44-apps">'+apps.map(([act,n,p])=>menu(n,act,p)).join('')+'</div></section>'
}
export function onlineURL(){
 const path=document.documentElement.dataset.journey; if(!path)return null; const u=new URL(path,document.baseURI);return u.protocol==='https:'||u.origin===location.origin?u.href:null
}
export function liveCard(){
 const hosted=!!onlineURL();
 return '<div class="solo46"><small>伴途　·　V46</small><h2>連線遊玩</h2><p>'+(hosted?'建立八人房相約切磋，或在同一網路進入雙人探索。':'和身邊的朋友在同一網路探索 34 個地區與 6 處室內。每次同行獨立於單人存檔。')+'</p></div>'+
 (hosted?'<button class="primary" data-act="v44-live">進入八人房</button>':'')+
 '<button class="'+(hosted?'':'primary')+'" data-act="duo46">雙人同行</button><button data-act="v44-atlas">會館與委託</button><button data-act="title">返回</button>'
}
export function handleV44(game,action,arg){
 if(action==='phone'){game.v44Contacts=false;game.phoneChat='';return false}
 if(!action?.startsWith('v44-'))return false;
 game.clearAllMovementInput();
 if(action==='v44-address'||action==='v44-home'){game.v44Contacts=action==='v44-address';game.phoneChat='';game.phoneFee=false;game.phoneCall=null;game.phoneTab='村鎮人物';game.render()}
 if(action==='v44-day'||action==='v44-gallery'||action==='v44-atlas'||action==='v44-music'||action==='v44-live'){
  const url=({'v44-day':'./v44/day.html?npc=smith','v44-gallery':'./pokedex250/?id=003&act=fly','v44-atlas':'./v44/atlas.html','v44-music':'./v44/music.html','v44-live':onlineURL()})[action];
  if(!url){game.mode='online-plan';game.render();return true}
  window.open(url,'_blank','noopener,noreferrer')
 }
 if(action==='v44-snapshot'||action==='v44-current'){
  if(!downloadSlot(game.slot,action==='v44-snapshot')){game.notice='這個欄位沒有可匯出的備份';game.noticeMs=2400;game.render()}
 }
 return true
}
export const saveActions='<button data-act="v44-current">下載目前存檔</button><button data-act="v44-snapshot">下載本機更新前備份</button>';
export function installV44(game){
 const act=document.getElementById('act'),world=document.getElementById('worldacts');
 if(act&&world)world.prepend(act);
 const toggle=document.createElement('button');toggle.type='button';toggle.id='v44-trail';toggle.setAttribute('aria-expanded','false');toggle.textContent='隊況';
 toggle.addEventListener('click',()=>{const show=game.ui.stage.classList.toggle('tray-open');toggle.setAttribute('aria-expanded',String(show));toggle.textContent=show?'收起':'隊況'});
 document.querySelector('#toolfold').append(toggle);
 for(const b of document.querySelectorAll('#dpad button')){
  b.setAttribute('aria-label',b.textContent);b.textContent=({up:'▲',down:'▼',left:'◀',right:'▶'})[b.dataset.dir]
 }
 const hud=game.ui.stage;
 const onState=()=>{const world=['world','networld'].includes(hud.dataset.mode)&&hud.dataset.dialog!=='open';toggle.hidden=!world;if(!world){hud.classList.remove('tray-open');toggle.textContent='隊況';toggle.setAttribute('aria-expanded','false')}};
 new MutationObserver(onState).observe(hud,{attributes:true,attributeFilter:['data-mode','data-dialog']});onState();
}
