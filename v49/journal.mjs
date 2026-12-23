// Keep a single mounted field canvas. The story renderer contributes only its
// actionable content, never its second world viewport or the old HUD.
const pages=[['party','隊伍'],['bag','背包'],['dex','圖鑑'],['quests','委託'],['phone','手機'],['hero','外觀'],['ride-page','騎乘'],['skills','技能'],['settings','設定'],['save','存檔'],['menu','說明']];
export function journal49(game,content){
 const page=({box:'party',summary:'party',ride:'ride-page'})[game.mode]||game.mode;
 const button=([act,label])=>'<button type="button" data-act="'+act+'"'+(page===act?' aria-current="page"':'')+'>'+label+'</button>';
 return '<section class="ledger49" aria-label="旅人手帖"><header><strong>旅人手帖</strong><span>伴途　·　V49</span>'+button(['map','世界地圖'])+button(['close','回到地圖'])+'</header><nav aria-label="手帖分類">'+pages.map(button).join('')+'</nav><div class="leaf49 bookbody">'+content+'</div></section>'
}
