import {assetURL} from './assets.mjs';
import {cultures,regionBuilding,regionItem} from '../world-studio/regions-v43.mjs';
import {organizations,ranks,extraEmblems,directions,emblemArt} from '../world-studio/organizations.mjs';

// Contract snapshot from the V43 server. No game state is read or modified.
export const contracts={
 adventurer:[['調查密林異象','step',6],['繪製秘境地圖','step',12],['巡查遺跡','step',18]],
 guild:[['募集建材','ore',3],['照護站補給','herb',4],['種植公會田','seed',3]],
 merchant:[['查驗礦料','ore',2],['備妥商旅穀種','seed',3],['準備藥草貨箱','herb',4]],
 mercenary:[['隨隊護送','step',8],['守衛巡邏','step',15],['整備訓練物資','ore',4]],
 gang:[['探訪林地線人','step',6],['準備據點補給','herb',3],['清點隱蔽倉庫','seed',3]]
};
const $=id=>document.getElementById(id);
const el=(tag,value='')=>{const node=document.createElement(tag);node.textContent=value;return node};
const url=new URL(location.href),params=url.searchParams,seen=new Set(),faces=['S','W','N','E'];
const choose=(list,id)=>list.find(p=>p.id===id)??list[0];
let region=choose(cultures,params.get('region')),org=choose(organizations,params.get('org'));
let facing=Math.max(0,faces.indexOf((params.get('dir')||'S').toUpperCase()));
function picture(img,path,label){
 img.alt=label;img.dataset.path=path;img.removeAttribute('src');
 const fail=()=>{if(img.dataset.path===path&&img===$('hall'))$('status').textContent='圖稿未載入，請切換朝向重試。'};
 img.onerror=fail;
 assetURL(path).then(src=>{if(img.dataset.path===path)img.src=src},fail);
 return img
}
const art=(path,label='')=>picture(el('img'),path,label);
function view(path,label){
 picture($('closeup'),path,label);$('caption').textContent=label;
 $('lightbox').showModal()
}
function tile(path,label,caption){
 const button=el('button');button.type='button';button.append(art(path),el('strong',label));
 if(caption)button.append(el('span',caption));
 button.addEventListener('click',()=>view(path,caption?label+'　'+caption:label));
 return button
}
function options(id,values,pick,image){
 const node=$(id);
 values.forEach((item,i)=>{
   const button=el('button');button.type='button';
   if(image)button.append(art(image(item)));
   button.append(el('span',item.name??item));
   button.onclick=()=>{pick(item,i);refresh()};node.append(button)
 });
 node.addEventListener('keydown',event=>{
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return;
   event.preventDefault();const list=[...node.children],i=list.indexOf(event.target);
   const next=list[(i+(['ArrowLeft','ArrowUp'].includes(event.key)?-1:1)+list.length)%list.length];
   next.focus();next.click()
 })
}
function selected(id,item){
 [...$(id).children].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===item)))
}
function missions(){
 const jobs=$('jobs'),all=$('scope').value==='all',goods={ore:'鐵礦',herb:'藥草',seed:'穀種'};
 jobs.replaceChildren();
 if(!all&&org.id==='watch'){
   $('rules').textContent='治安所提供公共服務，不佔用勢力名額。';
   for(const label of org.tasks)jobs.append(el('div',label));
   return
 }
 $('rules').textContent='加入勢力後，一次可接一份委託，同一份每天限領一次。';
 for(const o of all?organizations.filter(p=>p.id!=='watch'):[org]){
   jobs.append(el('h3',o.name+'　每件 '+(o.id==='mercenary'?36:24)+' 界幣與 4 聲望'));
   for(const [title,kind,count] of contracts[o.id]){
     const row=el('div',title);row.append(el('span',kind==='step'?'行走 '+count+' 步':'交付'+goods[kind]+' × '+count));jobs.append(row)
   }
 }
}
function stamps(){
 $('visited').textContent=seen.size===7?'七境印記齊全':'旅行印記　'+seen.size+' / 7';
 $('stamps').replaceChildren(...cultures.map(c=>{
   const mark=el('span');if(seen.has(c.id)){mark.className='filled';mark.append(art(regionItem(c.id,'crest')))}
   return mark
 }));
 $('stamp').disabled=seen.has(region.id);
 $('stamp').textContent=seen.has(region.id)?'已收藏・'+region.items[0]:'蓋上旅行印記'
}
function refresh(){
 const r=region,o=org,idx=cultures.indexOf(r);
 selected('regions',idx);selected('guilds',organizations.indexOf(o));selected('directions',facing);
 document.documentElement.style.setProperty('--regional',r.color);
 $('loc').textContent=r.name+'　／　'+r.anchor;
 $('name').textContent=o.name;$('folio').textContent='0'+(idx+1)+' · 0'+(organizations.indexOf(o)+1);
 $('status').textContent='選擇朝向，點圖放大檢視。';
 const desc=r.name+'・'+o.name+'・'+directions[facing],path=regionBuilding(r.id,o.asset,facing);
 picture($('hall'),path,desc);$('expand').onclick=()=>view(path,desc);
 $('place').textContent=r.country;$('theme').textContent=r.theme;
 picture($('seal'),regionItem(r.id,'crest'),r.items[0]);
 $('culture').textContent=r.culture+'。';$('materials').textContent='當地建築常見'+r.architecture+'。';
 $('collection').replaceChildren(tile(regionItem(r.id,'attire'),r.items[1]),tile(regionItem(r.id,'furniture'),r.items[2]));
 $('brief').textContent=o.name+'筆記';$('purpose').textContent=o.purpose;
 $('rooms').replaceChildren();
 for(const [k,v] of [['空間',o.rooms.join('、')],['職務',o.roles.join('、')],['服務',o.benefit],['規則',o.rule]])$('rooms').append(el('dt',k),el('dd',v.replaceAll('；','，')));
 missions();stamps();
 params.set('region',r.id);params.set('org',o.id);params.set('dir',faces[facing]);
 url.hash=location.hash;history.replaceState(null,'',url)
}
options('regions',cultures,p=>region=p,p=>regionItem(p.id,'crest'));
options('guilds',organizations,p=>org=p,p=>emblemArt(p.emblem));
options('directions',directions,(_,i)=>facing=i);
for(const p of [...ranks,...extraEmblems]){
 const info=(p.rep!=null?'聲望 '+p.rep+'　':'')+p.condition.replaceAll('；','，');
 $('ranks').append(tile(emblemArt(p.id),p.name,info))
}
$('stamp').onclick=()=>{seen.add(region.id);stamps()};
$('scope').onchange=missions;
$('lightbox').onclick=e=>{if(e.target===$('lightbox'))$('lightbox').close()};
refresh();
