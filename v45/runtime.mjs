// Bantu map import adapter; original client-side/data utility for feature-branch testing.
// A production server must independently authorize movement, portal conditions and rewards.
export const PASSABLE_OBJECTS = new Set([8,19,20,21,24,56,57,88,89,90,94,116,136,137,138,139,140,141,142,143,144,145,146,147,158,159,164]);
export const WATER = new Set([3,8,9]);
export function footprint(o) {
 if([65,67,69,71,73,75,77].includes(o.id)&&['palace','imperial'].includes(o.civicTier)){const [w,h]=o.civicTier==='imperial'?[31,15]:[23,11];return (o.d??0)%2?[h,w]:[w,h]}
 const s=o.s??1,id=o.id,three=[[1,1],[3,2],[5,3]],house=[[3,2],[5,3],[7,4]];
 if([0,1,2,9,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,150,151,152,153].includes(id)&&o.v34Facing===true&&o.d%2===1){const [a,b]=footprint({...o,v34Facing:false});return [b+(b%2===0?1:0),a]}
 if(id===166){const q=[1,3,5][s];return o.d%2?[1,q]:[q,1]}if(id===167)return [[1,1],[3,3],[5,4]][s];if(id===168)return [[7,2],[11,3],[15,4]][s];if(id>=148&&id<=155)return house[s];if(id===156){let q=[1,3,5][s];return o.d%2?[1,q]:[q,1]}if([157,160,161,162,163,165].includes(id))return three[s];
 if(id===183)return [1,1];if(id>=177&&id<=182){let [a,b]=house[s];return o.d%2?[b+(b%2===0?1:0),a]:[a,b]}
 if(id>=169)return three[s];
 if(id>=124)return [1,1];
 if(id>=108){if([108,110,112,114,115,117,119,120,121,122,123].includes(id))return three[s];return [1,1]}
 if(id>=96)return [1,1];
 if(id>=80){if([80,91,92].includes(id))return house[s];if([81,82,83,84,85,86,87,95].includes(id))return three[s];return [1,1]}
 if(id>=64||[61,63].includes(id))return s===2?[9,5]:house[s];
 if([50,51,52,55,14,26].includes(id))return [[1,1],[3,1],[5,1]][s];
 if([58,59,60,62,54].includes(id))return three[s];
 if(id===9&&s===2)return [9,5];if(id<3||[9,16].includes(id))return house[s];
 if(id===15)return [[1,1],[3,2],[5,2]][s];
 return s===2&&[6,7,11,13].includes(id)?[3,1]:[1,1]
}
export const HEIGHT_DIRS=[[0,1],[-1,0],[0,-1],[1,0]];
export const altitude=(m,x,y)=>m.elevation?.[y*m.w+x]??0;
const insideHeight=(m,x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<m.w&&y<m.h;
export function heightStep(m,x,y,u,v){
 if(!insideHeight(m,x,y)||!insideHeight(m,u,v)||Math.abs(x-u)+Math.abs(y-v)!==1)return false;
 const a=altitude(m,x,y),b=altitude(m,u,v);if(a===b)return true;if(Math.abs(a-b)!==1)return false;if(a>b)return heightStep(m,u,v,x,y);
 const d=HEIGHT_DIRS.findIndex(([dx,dy])=>x+dx===u&&y+dy===v);return !!((m.stairs?.[y*m.w+x]??0)&(1<<d))
}
export function validateElevation(m){
 if(m.elevation===undefined&&m.stairs===undefined)return true;
 const n=m.w*m.h;if(!Array.isArray(m.elevation)||!Array.isArray(m.stairs)||m.elevation.length!==n||m.stairs.length!==n||!m.elevation.every(v=>Number.isInteger(v)&&v>=0&&v<=3)||!m.stairs.every(v=>Number.isInteger(v)&&v>=0&&v<=15))return false;
 return m.stairs.every((bits,k)=>HEIGHT_DIRS.every(([dx,dy],d)=>!(bits&(1<<d))||insideHeight(m,k%m.w+dx,Math.floor(k/m.w)+dy)&&altitude(m,k%m.w+dx,Math.floor(k/m.w)+dy)===m.elevation[k]+1));
}
export function validateMap(m){
 const integer=(n,max)=>Number.isInteger(n)&&n>=0&&n<max;
 if(!m||m.format!=="bantu-workshop-2"||![m.w,m.h].every(v=>integer(v,161)&&v>=12)||typeof m.name!=="string")throw Error("Invalid map header");
 const size=m.w*m.h;
 for(const [key,limit] of [["tiles",26],["fences",4],["flow",2],["grain",3],["rails",2]])if(!Array.isArray(m[key])||m[key].length!==size||!m[key].every(v=>integer(v,limit)))throw Error("Invalid "+key);
 const pos=o=>o&&integer(o.x,m.w)&&integer(o.y,m.h);
 if(!Array.isArray(m.objects)||m.objects.length>size||m.objects.some(o=>!pos(o)||!integer(o.id,184)||!integer(o.d,4)||!integer(o.s??1,3)||(o.gateOpen!==undefined&&(![61,168].includes(o.id)||typeof o.gateOpen!=="boolean"))||(o.v34Facing!==undefined&&(![0,1,2,9,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,150,151,152,153].includes(o.id)||o.v34Facing!==true))))throw Error("Invalid objects");
 if(!validateElevation(m)||m.heightSpawn&&!pos(m.heightSpawn))throw Error("Invalid elevation or stairs");
 const portals=m.portals??[],npcs=m.npcs??[];
 if(!Array.isArray(portals)||new Set(portals.map(p=>p.id)).size!==portals.length||portals.some(p=>!pos(p)||typeof p.id!=="string"||!integer(p.ax,m.w)||!integer(p.ay,m.h)||!/^I0[1-6]$/.test(p.target)))throw Error("Invalid portals");
 if(!Array.isArray(npcs)||new Set(npcs.map(p=>p.id)).size!==npcs.length||npcs.some(p=>!pos(p)||typeof p.id!=="string"||!(p.assetId===183||(p.assetId>=96&&p.assetId<=103)||(p.assetId>=124&&p.assetId<=135))))throw Error("Invalid NPC data");
 return m
}
export function compileMap(input){
 const m=validateMap(input),idx=(x,y)=>y*m.w+x,inside=(x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<m.w&&y<m.h;
 const blocked=Uint8Array.from(m.tiles,(t,i)=>Number((m.world?.movement==='water'?!WATER.has(t):WATER.has(t)||[18,23,24,25].includes(t))||!!m.fences[i]));
 for(const o of m.objects){if(PASSABLE_OBJECTS.has(o.id)||(o.id>=32&&o.id<48))continue;const [w,h]=footprint(o);for(let y=o.y-h+1;y<=o.y;y++)for(let x=o.x-(w-1)/2;x<=o.x+(w-1)/2;x++)if(inside(x,y)&&!([61,168].includes(o.id)&&o.gateOpen!==false&&Math.abs(x-o.x)<=(o.id===61?[0,0,1]:[0,1,1])[o.s??1]))blocked[idx(x,y)]=1}
 const canWalk=(x,y)=>inside(x,y)&&blocked[idx(x,y)]===0;
 const canStep=(x,y,u,v)=>canWalk(x,y)&&canWalk(u,v)&&heightStep(m,x,y,u,v);
 const adjacentNpc=(x,y,range=2)=>(m.npcs??[]).filter(n=>altitude(m,n.x,n.y)===altitude(m,x,y)&&Math.abs(x-n.x)+Math.abs(y-n.y)<=range).sort((a,b)=>Math.abs(x-a.x)+Math.abs(y-a.y)-Math.abs(x-b.x)-Math.abs(y-b.y));
 const portalAt=(x,y)=>(m.portals??[]).find(p=>p.x===x&&p.y===y);
 const mapId=m.world?.id??m.interior?.id??m.name;
 const chunk=(cx,cy,size=32)=>{if(!Number.isInteger(cx)||!Number.isInteger(cy)||cx<0||cy<0||size!==32)throw Error("32x32 chunk required");const x=cx*size,y=cy*size,w=Math.max(0,Math.min(size,m.w-x)),h=Math.max(0,Math.min(size,m.h-y));if(!w||!h)return null;
 const tile=[],collision=[],elevation=[],stairs=[];for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){tile.push(m.tiles[idx(i,j)]);collision.push(blocked[idx(i,j)]);elevation.push(altitude(m,i,j));stairs.push(m.stairs?.[idx(i,j)]??0)}
 const contains=p=>p.x>=x&&p.x<x+w&&p.y>=y&&p.y<y+h;return {mapId,cx,cy,x,y,w,h,tiles:tile,collision,elevation,stairs,objects:m.objects.filter(contains),npcs:(m.npcs??[]).filter(contains),portals:(m.portals??[]).filter(contains)}
 };
 return {m,mapId,blocked,canWalk,canStep,portalAt,adjacentNpc,chunk}
}
// This only plans a transition; do not substitute this client function for authority.
export function planEntry(compiled,x,y,interior,authorize){
 const p=compiled.portalAt(x,y);if(!p||!compiled.canWalk(x,y)||p.target!==interior?.interior?.id||typeof authorize!=="function"||authorize(p)!==true)return null;
 const room=compileMap(interior),s=room.m.interior.spawn;if(!room.canWalk(s.x,s.y))return null;
 return {mapId:room.mapId,x:s.x,y:s.y,returnPoint:{mapId:compiled.mapId,portalId:p.id,x,y}}
}
