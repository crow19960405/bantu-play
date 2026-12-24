// These are the same authored encounter tables used by the story client.
// The workshop's numeric ground tiles have a different meaning from story glyphs.
import field from '../assets/field-route-B4hJslfL.js';
import mine from '../assets/cave-ore-DbOBoGOU.js';
import forest from '../assets/forest-path-B8y3db0D.js';
import coast from '../assets/coast-route-CkUL_XCZ.js';
import road from '../assets/lantern-road-BMvLPCwZ.js';
import pass from '../assets/high-pass-B56PzBBT.js';
import island from '../assets/salt-isle-CwU8utOa.js';
import shelf from '../assets/under-shelf-CGQJ96Qz.js';

const authored={W33:field,W34:mine,W03:road,W09:coast,W14:pass,W16:forest,W23:island,W28:shelf};
const storyIds={W01:'bay-town',W07:'temple-town',W08:'lantern-town',W10:'coral-town',W11:'sea-lane',W32:'capital'};
const towns=new Set(['W01','W04','W07','W08','W10','W13','W21','W27','W32']);
const shelters=new Set([2,4,6,7,14,18,22,23,24,25]);
const greens=new Set([0,5,10,11]);
const water=new Set([3,8,9]),bottom=new Set([20,21]);
// Combat data currently supports 001–025. Prefer local ordinary habitats once
// implemented, otherwise borrow the closest playable biome. Never add guardians,
// starter families, quest exclusives or generic placeholders to a random pool.
const substitute={
 W02:[field,3,6,[13,10,18]], W05:[field,4,7], W06:[forest,5,8],
 W11:[island,7,11], W12:[island,7,11], W15:[pass,9,13],
 W17:[mine,9,13,[25,23]], W18:[pass,12,16], W19:[mine,10,14],
 W20:[pass,12,17,[15,16]], W22:[island,9,13], W24:[shelf,12,16],
 W25:[pass,12,17], W26:[forest,10,14], W29:[shelf,12,17],
 W30:[shelf,14,19], W31:[shelf,16,22]
};
const rows=area=>area.encounters.flatMap(e=>e.table);
const walkableParty=save=>save?.party?.filter(m=>m&&!m.isEgg&&m.hp>0)??[];
function pickTable(game,world){
 const id=world.id,src=authored[id],extra=substitute[id];
 const valid=r=>{
  const id=r.speciesId,s=game.db?.speciesById?.get(id);
  return id>9&&s?.implemented&&!s.placeholder&&!game.lockedStarter?.(id);
 };
 if(src)return rows(src).filter(valid);
 if(!extra)return [];
 const [biome,min,max,allow]=extra;
 const native=(world.habitats??[]).filter(h=>h.mode?.startsWith('一般')&&(!h.map||h.map===id))
  .map(h=>({speciesId:Number(h.id),min,max,weight:1})).filter(valid);
 if(native.length)return native;
 return rows(biome).filter(x=>(!allow||allow.includes(x.speciesId))&&valid(x))
  .map(r=>({...r,min,max}));
}
const profiles={
 grass:{name:'草叢',chance:.23,first:3,limit:10},
 field:{name:'草地',chance:.16,first:4,limit:13},
 path:{name:'野徑',chance:.075,first:7,limit:18},
 mountain:{name:'山野',chance:.135,first:6,limit:14},
 cave:{name:'洞窟',chance:.17,first:5,limit:12},
 beach:{name:'岸邊',chance:.13,first:6,limit:14},
 sea:{name:'水域',chance:.14,first:6,limit:14},
 dive:{name:'海底',chance:.17,first:5,limit:12},
 trench:{name:'海溝',chance:.19,first:5,limit:12}
};
const herbLayer=new WeakMap();
function herbs(m){
 if(!herbLayer.has(m)){
  const cells=new Set();
  for(const o of m.objects??[])if([8,19,20,21].includes(o.id)||o.id>=32&&o.id<48)cells.add(o.y*m.w+o.x);
  herbLayer.set(m,cells);
 }
 return herbLayer.get(m)
}
function risk(S){
 const m=S.map,p=S.p,v=m?.world;
 if(!v||m.interior||towns.has(v.id)||!(authored[v.id]||substitute[v.id]))return null;
 const index=p.y*m.w+p.x,t=m.tiles[index];
 if(shelters.has(t)||m.stairs?.[index]||m.fences?.[index]||S.compiled?.canWalk?.(p.x,p.y)===false)return null;
 // Entry lanes, indoor thresholds, secret passages and moving NPCs stay safe.
 const near=q=>q&&Math.max(Math.abs(q.x-p.x),Math.abs(q.y-p.y))<=2;
 const gate=S.gate;
 if(near(v.spawn)||v.exits?.some(near)||v.secrets?.some(near)||m.portals?.some(near)||
    S.points?.some(near)||S.people?.list?.some(n=>near(n)||near(n.step))||S.people?.near?.(p.x,p.y)||
    m.npcs?.some(near)||gate&&Math.abs(p.x-gate.x)<=3&&Math.abs(p.y-gate.y)<=4)return null;
 if(v.movement==='water')return water.has(t)?profiles.sea:null;
 if(v.movement==='dive')return bottom.has(t)?(v.id==='W31'?profiles.trench:profiles.dive):null;
 if(water.has(t)||bottom.has(t))return null;
 if(['icecave','cave','mine'].includes(v.biome))return profiles.cave;
 if(t===11||t===5||herbs(m).has(index))return profiles.grass;
 if(greens.has(t))return profiles.field;
 if(t===1)return profiles.path;
 if(t===19)return profiles.beach;
 if([12,13,15,16,17].includes(t))return profiles.mountain;
 return null
}
// Advance the same deterministic stream as startWild. Polling the HUD never rolls.
function random(game){
 if(!Number.isInteger(game.rng))return Math.random();
 let n=(game.rng+1831565813)>>>0;
 n=Math.imul(n^(n>>>15),n|1);
 n^=n+Math.imul(n^(n>>>7),n|61);game.rng=n>>>0;
 return ((n^(n>>>14))>>>0)/4294967296;
}
function choose(game,pool,party,first){
 let roll=random(game)*pool.reduce((sum,r)=>sum+r.weight,0);
 const r=pool.find(r=>(roll-=r.weight)<0)??pool[0];
 const lead=party.find(m=>m===game.save.party[game.save.follower])||party[0];
 // A level-5 starter should not roll the toughest local foe on its first trip.
 // The published range of each species is still binding, even on a late map.
 const cap=first?Math.max(r.min,(lead.level||5)-1):Math.max(r.min,(lead.level||5)+2);
 const high=Math.min(cap,r.max),level=r.min+Math.floor(random(game)*(high-r.min+1));
 return {speciesId:r.speciesId,level}
}
const cooldownSteps=5;
export function createWild(game){
 let lastMap=null,lastX,lastY,eligible=0,rest=0,met=false,seq=game.battleSeq;
 function step(S){
  const p=S?.p,m=S?.map,save=game.save;
  // One completed cardinal move only. No extra rolls on idle frames, blocked
  // turns, spawning at a portal, or a second callback for the same landing.
  if(!p||!m||!save||game.battle||game.overlay47||game.zoneNet||p.step>0||
     !Number.isInteger(p.x)||!Number.isInteger(p.y)||p.x<0||p.y<0||p.x>=m.w||p.y>=m.h||
     !p.from||Math.abs(p.x-p.from.x)+Math.abs(p.y-p.from.y)!==1||
     (lastMap===m&&lastX===p.x&&lastY===p.y)||
     S.compiled?.canStep?.(p.from.x,p.from.y,p.x,p.y)===false)return null;
  if(lastMap!==m)eligible=0;
  lastMap=m;lastX=p.x;lastY=p.y;
  const id=m.world?.id,story=authored[id]?.id??storyIds[id];
  save.steps=(Number.isSafeInteger(save.steps)?save.steps:0)+1;
  const flags=save.flags??=[];
  function flag(key){if(!flags.includes(key))flags.push(key)}
  if(story)flag('visited:'+story);
  if(id==='W33')flag('left_town');
  const area=risk(S);
  if(area===profiles.grass||area===profiles.field)flag('entered_grass');
  game.hatch?.();
  if(seq!==game.battleSeq){seq=game.battleSeq;rest=cooldownSteps;eligible=0}
  if(rest>0){rest--;return null}
  if(!area||game.lines?.length||game.busy||save.pendingOverflow||save.riding||
     game.challengeAsk||game.catchResult||game.defeatShow||game.rideMotion)return null;
  const party=walkableParty(save);
  if(!party.length)return null;
  const pool=pickTable(game,m.world);
  if(!pool.length)return null;
  const first=!met&&!flags.includes('encountered')&&!flags.includes('caught_wild');
  const deadline=first?area.first:area.limit;
  eligible++;
  if(eligible<deadline&&random(game)>=area.chance*(first?1.6:1))return null;
  eligible=0;met=true;rest=cooldownSteps;
  return choose(game,pool,party,first)
 }
 function status(S){
  if(!S?.p||!S.map)return '';
  if(!walkableParty(game.save).length)return '請先讓萌伴恢復體力';
  if(game.save.pendingOverflow)return '請先安置新夥伴';
  if(game.save.riding)return '下坐騎後可遇敵';
  if(S.map.world?.id==='W01')return '往東到田埂路找萌伴';
  const area=risk(S);
  if(!area)return '安全區';
  if(rest>0)return '戰後休息 · '+rest+' 步';
  return area.name+' · 可能遇敵'
 }
 return {step,status}
}
