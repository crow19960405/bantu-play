import {OPTIONS} from './renderer.mjs';
import {fromLook,change} from './model.mjs';
import {hero,HEIGHT} from '../v44/world.mjs';
import {loadAvatar,currentArt} from './outfit.mjs';
const groups=[
 ['體型',['gender','height','body','skin']],
 ['頭髮',['hair','hairColor']],
 ['五官',['faceShape','eyeShape','eyes','nose','mouth','ears','face']],
 ['衣著',['suit','top','outfit','bottom','bottomColor','shoes','shoeColor']],
 ['配件',['hat','back','accessory']]
];
const labels={gender:'性別',height:'身高',body:'身材',skin:'膚色',hair:'髮型',hairColor:'髮色',
 faceShape:'臉型',eyeShape:'眼型',eyes:'瞳色',nose:'鼻子',mouth:'嘴巴',ears:'耳朵',face:'臉部細節',
 suit:'套服',top:'上衣',outfit:'上衣顏色',bottom:'褲子',bottomColor:'褲子顏色',shoes:'鞋子',shoeColor:'鞋子顏色',hat:'帽子',back:'背部配件',accessory:'飾品'};
const hues=['#efbb88','#ffdfbc','#c78f62','#895638','#f9af83','#d5ab69'];
const dirs=[['down','正面'],['left','左側'],['up','背面'],['right','右側']];
const esc=x=>String(x??'').replace(/[&<>"']/g,s=>'&#'+s.charCodeAt(0)+';');
function setLook(g,s){
 g.heroLook={...g.heroLook,gender:s.gender==='female'?'girl':'boy',studio:s};
}
function field(s,k){
 const id='av50-'+k,label=labels[k];
 if(k==='height')return '<div class="a50-height"><label for="'+id+'">身高</label><input type="range" min="145" max="195" step="1" data-piece="height" id="'+id+'" value="'+s.height+'"><output for="'+id+'">'+s.height+' cm</output></div>';
 const opts=Object.entries(OPTIONS[k]);
 const colors=Array.isArray(opts[0][1]);
 const choices=opts.map(([v,x],i)=>{
  if(colors){
   const c=k==='skin'?hues[i]:'rgb('+x[1].join(',')+')';
   return '<button type="button" aria-label="'+label+'・'+x[0]+'" title="'+x[0]+'" aria-pressed="'+(v===s[k])+'" data-piece="'+k+'" data-value="'+v+'" style="--tint:'+c+'"><i></i></button>'
  }
  return '<option value="'+v+'"'+(v===String(s[k])?' selected':'')+'>'+x+'</option>'
 }).join('');
 if(colors)return '<div class="a50-swatches" role="group" aria-label="'+label+'"><span>'+label+'<small>'+OPTIONS[k][s[k]][0]+'</small></span><div>'+choices+'</div></div>';
 return '<label class="a50-choice" for="'+id+'"><span>'+label+'</span><select data-piece="'+k+'" id="'+id+'">'+choices+'</select></label>';
}
export function editor(g,fresh){
 const s=fromLook(g.heroLook,fresh);
 setLook(g,s);
 g.heroDir=dirs.some(a=>a[0]===g.heroDir)?g.heroDir:'down';
 return `<section id="atelier50" aria-label="${fresh?'建立主角':'主角外觀'}">
 <div class="a50-scene">
 <div class="a50-heading"><span>伴 途　／　旅人衣裝室</span><h2>${fresh?'建立主角':'主角外觀'}</h2></div>
 <div class="a50-land"><canvas width="640" height="720" aria-label="旅人外觀預覽"></canvas><div class="a50-state" role="status">正在準備衣櫥…</div>
 <div class="a50-fit" aria-hidden="true"></div>
 <button type="button" class="a50-zoom" data-zoom>看五官</button></div>
 <div class="a50-tools">${dirs.map(([d,label])=>'<button data-dir="'+d+'">'+label+'</button>').join('')}<button data-walk>走路</button><button data-wave>揮手</button></div>
 </div>
 <div class="a50-edit">
 <label class="a50-name"><span>旅人暱稱</span><input id="${fresh?'name':'hero-name'}" maxlength="8" value="${esc(g.heroNick)}" autocomplete="off" placeholder="旅人"></label>
 <nav aria-label="外觀部位">${groups.map(([label],i)=>'<button data-tab="'+i+'">'+label+'</button>').join('')}</nav>
 <div class="a50-parts"></div>
 <footer><div class="a50-note" role="status"></div><button class="a50-cancel" data-act="${fresh?'single':'close'}">${fresh?'返回':'取消'}</button><button data-reset>還原造型</button><button class="a50-save" data-act="${fresh?'name-ok':'hero-apply'}" disabled>${fresh?'確認出發':'套用外觀'}</button></footer>
 </div></section>`;
}
function bind(g,root){
 const $=sel=>root.querySelector(sel);
 const state=root._view={tab:0,closeup:false,wave:null,initial:g.heroLook.studio};
 const notice=$('.a50-note'),status=$('.a50-state'),parts=$('.a50-parts');
 function tools(){
  const s=g.heroLook.studio;
  const text=state.tab===1?OPTIONS.hair[s.hair]:state.tab===2?OPTIONS.faceShape[s.faceShape]:state.tab===3?OPTIONS.suit[s.suit]:state.tab===4&&g.heroDir==='up'?OPTIONS.back[s.back]:s.height+' cm';
  $('.a50-fit').textContent=text;
  $('[data-wave]').setAttribute('aria-pressed',String(state.wave!==null));
  for(const b of root.querySelectorAll('[data-dir]'))b.setAttribute('aria-pressed',String(b.dataset.dir===g.heroDir));
  $('[data-walk]').setAttribute('aria-pressed',String(g.heroWalk));
  $('[data-walk]').textContent=g.heroWalk?'停步':'走路';
  $('[data-zoom]').textContent=state.closeup?'看全身':'看五官';
 }
 function panel(reset=false){
  const i=state.tab,scroll=reset?0:parts.scrollTop;
  for(const b of root.querySelectorAll('[data-tab]'))b.setAttribute('aria-pressed',String(+b.dataset.tab===i));
  const s=g.heroLook.studio;
  parts.innerHTML=groups[i][1].map(k=>field(s,k)).join('');
  parts.scrollTop=scroll;
  tools();
 }
 function update(el){
  const k=el.dataset.piece,old=g.heroLook.studio;
  const s=change(old,k,el.dataset.value??el.value);
  setLook(g,s);
  notice.textContent=old.suit!=='none'&&s.suit==='none'?'已切換為自由搭配，其他部位維持原樣。':'';
  if(k==='height'){
   $('output').textContent=s.height+' cm';
   el.setAttribute('aria-valuetext',s.height+' 公分');
   state.closeup=false;tools()
  }
  else {
   if(k==='back'||k==='hat'||k==='accessory'){
    state.closeup=false;g.heroDir=k==='back'?'up':'down'
   }
   if(state.tab===2&&g.heroDir==='up')g.heroDir='down';
   if(['bottom','shoes','shoeColor','bottomColor','suit'].includes(k))state.closeup=false;
   if(k==='accessory')g.heroDir='down';
   panel();
   const el2=k==='hair'||el.tagName==='SELECT'?$('#av50-'+k):parts.querySelector('[data-piece="'+k+'"][aria-pressed="true"]');
   el2?.focus({preventScroll:true});
  }
 }
 root.addEventListener('input',e=>{if(e.target.dataset.piece==='height'){e.stopPropagation();update(e.target)}});
 root.addEventListener('change',e=>{if(e.target.dataset.piece){e.stopPropagation();update(e.target)}});
 root.addEventListener('keydown',e=>{
  if(e.isComposing||e.keyCode===229||e.key!=='Escape'&&e.target.id!=='name')e.stopPropagation();
 });
 root.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.dataset.act)return;
  e.stopPropagation();
  if(b.hasAttribute('data-piece'))return update(b);
  if(b.hasAttribute('data-tab')){
   state.tab=+b.dataset.tab;state.closeup=[1,2].includes(state.tab);
   if(state.closeup||state.tab===3){g.heroDir='down';g.heroWalk=false;state.wave=null}
   notice.textContent=state.tab===3?'套服可拆開搭配，單改一件會保留其他部位。':'';
   panel(true);return;
  }
  if(b.hasAttribute('data-dir'))g.heroDir=b.dataset.dir;
  if(b.hasAttribute('data-walk')){g.heroWalk=!g.heroWalk;state.closeup=false;state.wave=null}
  if(b.hasAttribute('data-wave')){
   state.wave=state.wave===null?(g.timeMs||0):null;
   g.heroWalk=false;state.closeup=false
  }
  if(b.hasAttribute('data-zoom')){state.closeup=!state.closeup;if(state.closeup){g.heroWalk=false;state.wave=null}}
  if(b.hasAttribute('data-reset')){
   setLook(g,state.initial);g.heroDir='down';state.wave=null;g.heroWalk=false;panel();notice.textContent='已還原進入衣裝室時的造型。';
  }
  if(b.hasAttribute('data-retry'))prepare();
  tools();
 });
 function prepare(){
  status.hidden=false;status.textContent='正在準備衣櫥…';
  loadAvatar().then(()=>{status.hidden=true;$('.a50-save').disabled=false}).catch(()=>{
   status.innerHTML='衣櫥載入中斷 <button data-retry>重新載入</button>';
  });
 }
 panel(true);prepare();
}
export function paint(g){
 const root=g.ui.panel.querySelector('#atelier50');if(!root)return;
 if(!root._view)bind(g,root);
 if(!currentArt())return;
 const view=root._view,canvas=root.querySelector('canvas'),c=canvas.getContext('2d');
 const ms=g.timeMs||0,t=ms/395,z=view.closeup;
 const gesture=view.wave===null?{}:{action:'greet',progress:Math.min(1,(ms-view.wave)/1700)};
 if(gesture.progress>=1){
  view.wave=null;root.querySelector('[data-wave]').setAttribute('aria-pressed','false')
 }
 c.clearRect(0,0,640,720);
 if(!z){
  c.save();c.translate(320,673);c.scale(1,.21);
  const shade=c.createRadialGradient(0,0,0,0,0,164);
  shade.addColorStop(0,'#211c0fa1');shade.addColorStop(1,'#33291500');c.fillStyle=shade;
  c.fillRect(-164,-164,328,328);c.restore();
 }
 const scale=z?1140*170/g.heroLook.studio.height:508;
 hero(c,null,g.heroLook,320,z?1270:665,scale/HEIGHT,g.heroDir,!!g.heroWalk,t%1,Math.floor(t)%2,false,ms,gesture);
}
