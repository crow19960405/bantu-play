// Story encounters use the real trainer parties, quest locks and settlement functions.
export const encounters={
 W01:[['practice52','泉禾',128]], W33:[['g1','田務',124],['poach1','籠販',132]],
 W34:[['g9','洞監',131]],W09:[['g2','岸守',100]],W10:[['g3','潮務',126]],
 W08:[['g4','燈正',127]],W07:[['g5','階守',103]],W16:[['g6','林務',129]],
 W14:[['g7','嶺郵',128]],W32:[['g8','城門',135],['throne','現任',103]],W23:[['g10','鹽長',100]]
};
const intro={id:'practice52',name:'訓練家・泉禾',party:[{speciesId:13,level:3}],
 intro:['我是泉禾，負責晨露鎮的訓練場。我的啾啾鵲有點怕生，可別小看牠。','來試一場一對一的練習戰吧。準備好了嗎？'],
 win:['打得好！往東走到田埂路，在野外試試收服萌伴。'],lose:['先去找育幼師恢復體力吧。'],rewardShells:5};
const distance=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
const step=[[1,0],[-1,0],[0,1],[0,-1]];
export function station(S,game,origin){
 const rows=encounters[S.meta.id];if(!rows||!game?.save)return [];
 const {compiled:C,people,map:m}=S;
 if(!game.db.trainerById.has(intro.id))game.db.trainerById.set(intro.id,intro);
 const reserved=[...(m.portals||[]),...(m.world.exits||[]),...(m.world.secrets||[]),m.world.spawn,...(m.views49||[]),...people.list.flatMap(n=>[n,...(n.path||[]),...(n.home||[])])].filter(Boolean);
 // Keep the west approach clear for the new player's first wild encounter.
 const start=m.world.id==='W33'&&m.world.exits?.find(q=>q.to==='W01');
 // Persist quest locations across door changes, fast travel and reloading a save.
 if(start){reserved.push(origin);origin=start}
 const candidates=[],seen=new Set(),queue=[{x:origin.x,y:origin.y,r:0}];
 for(let i=0;i<queue.length;i++){
  const p=queue[i],key=p.y*m.w+p.x;
  if(seen.has(key))continue;seen.add(key);
  const neighbours=step.map(([a,b])=>({x:p.x+a,y:p.y+b,r:p.r+1})).filter(q=>C.canStep(p.x,p.y,q.x,q.y));
  if(p.r<17)queue.push(...neighbours.filter(q=>!seen.has(q.y*m.w+q.x)));
  if(start&&p.x<=start.x+16&&Math.abs(p.y-start.y)<3)continue;
  if(p.r<3||neighbours.length<4||reserved.some(q=>distance(p,q)<=1)||m.stairs?.[key])continue;
  // Avoid standing in the only passage between two shelves.
  if(![1,-1].some(dx=>[1,-1].some(dy=>C.canStep(p.x+dx,p.y,p.x+dx,p.y+dy)&&C.canStep(p.x+dx,p.y+dy,p.x,p.y+dy))))continue;
  candidates.push(p);
 }
 const added=[];
 for(const [i,[id,name,assetId]] of rows.entries()){
  const prefer=i?1:-1;
  const score=p=>start&&origin.x<12?Math.abs(p.r-8)*3+Math.abs(p.x-origin.x-4)+Math.abs(p.y-origin.y-4*prefer):Math.abs(p.r-5)*3+Math.abs(p.x-origin.x-3*prefer)+Math.abs(p.y-origin.y+2);
  const at=candidates.filter(q=>!added.some(a=>distance(a,q)<4)).sort((a,b)=>score(a)-score(b))[0];
  if(!at||!game.db.trainerById.has(id))continue;
  const {x,y}=at;
  const n={x,y,rx:x,ry:y,d:0,id:'trainer-'+id,trainer52:id,assetId,role:(['g1','poach1','g9'].includes(id)?'委託・':'對戰・')+name,
   hidden:false,opacity:1,ordinal:people.list.length,peer:0,clock:i*.33,path:[at],step:null,action:'idle',status:{activity:'等待挑戰',progress:0}};
  added.push(n);people.list.push(n);
 }
 return added
}
export function meet(game,id){
 if(!game.save||!game.db.trainerById.has(id))return;
 game.mode='world';game.trainerId='';game.challengeAsk='';game.talkNpc='';
 if(!game.save.party.some(m=>!m.isEgg&&m.hp>0))return game.say(['萌伴需要休息，請先找育幼師治療。']);
 if(id==='practice52'){
  if(game.save.beaten.includes(id))return game.say(['第一次練習已經完成。東邊的田埂路有野生萌伴，遇到田務時替我打個招呼！']);
  return game.tryTrainer(id)
 }
 if(['g1','g9','poach1'].includes(id))return game.questDuel52(id);
 if(game.save.beaten.includes(id))return game.say(['我們已經比過一場了。這片土地上還有其他守護者等你來挑戰。']);
 return game.tryTrainer(id)
}
