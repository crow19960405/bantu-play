import {canReceive006} from '../v52/claim006.mjs';
import {shortcutURL} from '../v44/core.mjs';
// One journal, shared by the story scene, field, phone and shortcuts.
const pages=[['menu','首頁','journal'],['hero','外觀','social'],['party','隊伍','social'],['bag','背包','bag'],['dex','圖鑑','dex'],['quests','委託','quest'],['phone','手機','mail'],['ride-page','騎乘','teleport'],['skills','技能','guild'],['settings','設定','settings'],['save','存檔','shop']];
const esc=x=>String(x??'').replace(/[&<>"']/g,s=>'&#'+s.charCodeAt(0)+';');
export function journal49(game,content){
 const page=({box:'party',summary:'party',ride:'ride-page',courier:'phone'})[game.mode]||game.mode;
 const button=([act,label])=>'<button type="button" data-act="'+act+'"'+(page===act?' aria-current="page"':'')+'>'+label+'</button>';
 const s=game.save||{}, place=game.overlay47?.place?.()||game.placeName?.()||'旅程中';
 const name=s.playerNickname||s.playerName||'旅人';
 const home=page==='menu'&&!!s.party;
 const hero=home?'<div class="scene51"><div><span>'+esc(place)+'</span><h2>'+esc(name)+'</h2><p>同行 '+s.party.length+' 隻　·　已收服 '+new Set(s.caught||[]).size+' 種　·　金幣 '+esc(s.shells)+'</p></div><button type="button" data-act="hero">調整外觀</button></div>':'';
 const gift=home&&canReceive006(game)?'<button type="button" style="grid-column:auto" data-act="claim-companion52"><img alt="" width="48" height="48" src="'+shortcutURL('notifications')+'"><b>領取萌伴</b></button>':'';
 const group=home?'<div class="shortcuts51">'+pages.slice(2).map(([act,label,icon])=>'<button type="button" data-act="'+act+'"><img alt="" width="48" height="48" src="'+shortcutURL(icon)+'"><b>'+label+'</b></button>').join('')+gift+'</div>':'';
 const local=home&&game.overlay47?.nearby?'<section class="near51"><h3>附近的人與萌伴</h3><div data-local51 aria-live="polite">正在查看附近…</div></section>':'';
 const body=home?hero+group+local+'<details class="tips51"><summary>遊玩說明與教學</summary>'+content+'</details>':content;
 const nav=home?'':'<nav aria-label="手帖分類">'+pages.map(button).join('')+'</nav>';
 const status=game.saveFault||((game.noticeMs>0&&['save','menu'].includes(page))?game.notice:'');
 return '<section class="ledger49'+(home?' home51':'')+'" aria-label="旅人手帖"><header><strong>旅人手帖</strong><span>伴途　·　V52.0.9 網頁版</span>'+button(['map','世界地圖'])+button(['close','回到地圖'])+'</header>'+nav+'<div class="leaf49 bookbody">'+(status?'<p class="jmsg51" role="status">'+esc(status)+'</p>':'')+body+'</div></section>';
}
