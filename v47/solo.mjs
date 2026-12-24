// Bind current field maps to story events. Story positions remain in story
// coordinates. Only the separate per-slot travel checkpoint uses editor tiles.
const regions={W01:'bay-town',W33:'field-route',W34:'cave-ore',W09:'coast-route',W10:'coral-town',W08:'lantern-town',W03:'lantern-road',W07:'temple-town',W16:'forest-path',W14:'high-pass',W32:'capital',W23:'salt-isle',W11:'sea-lane',W28:'under-shelf'};
export function mapFor(region){return Object.keys(regions).find(k=>regions[k]===region)||'W01'}
export function singlePlay({game,practice,goEast,terrain,land006,toggle006,app,canvas,ready,location,place,remember,atlas,rejoin,exit,story,signal}){
 const stage=game.ui.stage;
 const dialog=document.createElement('dialog');
 dialog.className='travel46 story47';dialog.setAttribute('aria-label','單人旅程');app.append(dialog);
 let scene=null,epoch=0;
 const close=()=>{epoch++;if(dialog.open)dialog.close();app.focus({preventScroll:true})};
 const add=(tag,text)=>{
  const item=document.createElement(tag);item.textContent=text;dialog.append(item);return item
 };
 const button=(name,handler)=>{
  const b=add('button',name);b.type='button';b.onclick=handler;return b
 };
 function present(title){
  dialog.replaceChildren();
  add('small','伴途 · 單人遊玩  V52.0.9 網頁版');add('h2',title);
  if(!dialog.open)dialog.showModal()
 }
 function intro(){
  const lines=['歡迎來到晨露鎮。先和米穗交談，左上方的泉禾可以陪你練習對戰。','往東走到田埂路就會遇到野生萌伴。打開導覽，可以自動走向出入口或訓練家。',...game.db.meta.intro];
  let i=0;
  const page=()=>{
   present('初抵晨露鎮');
   add('p',lines[i]);
   const next=button(i+1<lines.length?'繼續':'開始探索',()=>{
    if(++i<lines.length)return page();
    close()
   });
   next.className='primary45';next.focus();
   if(location()==='W01'){
    button('和米穗談第一份委託',()=>launch(()=>game.talk({id:'mishu',name:'新手嚮導・米穗',lines:['歡迎來到晨露鎮。']})));
    button('先和泉禾練習對戰',()=>{close();practice()});
    button('直接前往田埂路',()=>{close();goEast()})
   }
   button('自由探索',close)
  };
  if(lines?.length)page()
 }
 function launch(fn){
  if(game.overlay47||!ready())return;
  close();
  app.inert=true;app.classList.add('reading49');stage.classList.add('reading49');stage.inert=false;
  game.clearAllMovementInput();game.exploring45=false;game.lastTs=0;
  const restore=()=>{
   if(!game.overlay47)return;
   game.overlay47=null;stage.inert=true;game.exploring45=true;
   game.clearAllMovementInput();app.inert=false;app.classList.remove('reading49');stage.classList.remove('reading49');
   rejoin();app.focus({preventScroll:true})
  };
  const region=terrain?.(),biome=region?.biome;
  const arena52={id:regions[location()]||location(),kind:region?.movement==='water'?'sea':region?.movement==='dive'?'underwater':
    ['cave','icecave','mine'].includes(biome)?'cave':biome==='town'?'town':'field'};
  game.overlay47={canvas,place,nearby,arena52,land006,toggle006,atlas(){restore();atlas()},resume:restore,checkpoint:remember,end:()=>{restore();exit()}};
  try{fn();game.draw();stage.querySelector('.ledger49 nav button[aria-current],.ledger49 .scene51 button,.ledger49 header button')?.focus({preventScroll:true})}catch(e){restore();console.error(e);present('暫時無法開啟');button('回到地圖',close)}
 }
 async function localEvents(){
  const place=location(),key=regions[place]||({I02:'bay-town',I03:'bay-town',I04:'bay-town'})[place];
  scene=key?await story(key):null;
  return scene
 }
 function open(key='menu'){
  if(!ready())return;
  launch(()=>game.onAct(key))
 }
 // Render local actions inside the same sheet, without another modal or viewport.
 async function nearby(target){
  const shown=game.overlay47;
  const current=()=>target.isConnected&&shown===game.overlay47&&game.mode==='menu';
  try{
   const area=await localEvents();
   if(!current())return;
   target.replaceChildren();
   const offer=(label,fn)=>{
    const b=document.createElement('button');b.type='button';b.textContent=label;
    b.onclick=ev=>{ev.stopPropagation();if(!current())return;game.mode='world';fn()};
    target.append(b);
   };
   if(location()==='W01'){
    if(!game.save.beaten.includes('practice52'))offer('練習對戰・泉禾',()=>{shown.resume();practice()});
    offer('前往田埂路找萌伴',()=>{shown.resume();goEast()});
   }
   for(const person of area?.npcs||[])offer(person.name,()=>person.trainer&&['g1','g9','poach1'].includes(person.trainer)?game.questDuel52(person.trainer):game.talk(person));
   const candidates=(area?.encounters||[]).flatMap(x=>x.table||[]).filter(x=>game.db.speciesById.get(x.speciesId)?.implemented);
   if(candidates.length)offer('尋找野生萌伴',()=>{
    let roll=Math.random()*candidates.reduce((s,x)=>s+x.weight,0);
    const m=candidates.find(x=>(roll-=x.weight)<0)||candidates[0];
    game.startWild(m.speciesId,Math.floor(m.min+Math.random()*(m.max-m.min+1)))
   });
   if(!target.childElementCount)target.closest('section').hidden=true
  }catch{if(current())target.textContent='此處的事件暫時無法讀取。'}
 }
 async function service(id){
  const place=location();
  const people=(await localEvents())?.npcs||[];
  if(signal.aborted||place!==location())return;
  const person=people.find(p=>p.id===id);
  if(person)launch(()=>game.talk(person));else open()
 }
 return {intro,open,service,dialog,launch}
}
