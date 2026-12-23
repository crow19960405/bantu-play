// Original Bantu design dimensions in virtual metres. These are editable design values, not measured biology.
// height, body length (excluding extended wings), optional open wingspan. Curated per species, not uniform evolution-tier scaling.
const groups=[
// 001–010: corvid, shiba, cat, stick insect
[[.38,.43,.52],[.92,.68,1.3],[1.72,1.12,2.55],[.36,.55],[.74,1.10],[1.55,2.55],[.27,.48],[.51,.92],[1.35,2.34],[.10,.32]],
// 011–020
[[.25,.74],[.68,1.86],[.24,.38,.66],[.87,1.26,2.14],[.34,.48],[.73,.85],[1.26,1.58],[.17,.28],[.12,.22],[.62,1.05]],
// 021–030
[[.49,.72],[1.68,2.85],[.25,.42],[1.25,1.70],[.18,.32],[.49,.71],[1.30,1.95],[2.70,3.45],[.31,.42],[1.15,1.80]],
// 031–040
[[1.84,2.55],[.42,.58],[1.24,1.72],[2.05,2.78],[.28,.68],[.67,1.44],[.20,.32],[.64,1.02],[1.38,2.35],[.27,.36]],
// 041–050
[[.88,1.12],[.12,.22],[.34,.68],[2.60,3.55],[.36,.54],[1.38,2.02],[.28,.48],[1.55,2.65],[.33,.74],[1.08,2.65]],
// 051–060
[[1.15,1.82],[3.15,4.65],[.45,.58,1.05],[1.76,2.55,4.40],[3.20,4.75,8.10],[1.25,3.18],[.39,.94],[1.70,4.20],[4.60,10.80],[.13,.62,.87]],
// 061–070
[[.60,2.35,3.40],[1.55,5.80,8.40],[.53,.82],[1.85,2.75],[.25,.38,.72],[1.18,1.44,2.72],[.15,.32,.58],[1.35,2.05,4.60],[.22,.56],[.88,1.72]],
// 071–080
[[.52,.93],[1.64,2.82],[3.65,5.80,6.90],[1.20,2.44],[2.20,3.65],[.18,.47],[.54,1.12],[1.08,2.90],[.12,.24],[.38,.75]],
// 081–090
[[.86,1.76,2.18],[.34,.46],[.96,1.28],[.42,.64],[2.75,3.85],[.09,.19],[.57,1.18],[.21,.46,.75],[1.40,2.52,4.60],[1.12,1.85]],
// 091–100
[[2.14,3.56],[.45,.60],[1.35,1.92],[.13,.22],[.08,.19],[.08,.14],[.48,.54,.95],[.42,.68],[2.80,5.30],[2.90,2.45]],
// 101–110
[[.25,.58],[.92,1.70],[3.00,6.80],[.47,.78],[1.43,2.52],[2.10,3.72],[1.07,2.04],[2.33,3.90],[3.85,6.40],[.16,.28,.58]],
// 111–120
[[.42,.64,1.20],[1.28,1.75,3.42],[.16,.36],[.55,1.28],[1.35,2.93],[.52,1.06],[1.65,3.82],[1.10,1.45],[.50,.80],[1.65,2.82]],
// 121–130
[[.16,.28,.56],[.46,.81],[2.30,3.84],[1.25,4.98],[1.62,2.85],[.20,.50],[1.23,2.47],[.48,.85],[1.72,3.16],[3.80,6.95]],
// 131–140
[[.44,.68],[1.08,1.62],[2.48,3.25],[.45,.76],[1.36,2.28,3.85],[2.75,4.20],[.15,.25],[.53,.74],[1.68,2.12],[.19,.42,.75]],
// 141–150
[[3.25,5.65,9.80],[.22,1.12],[1.40,8.20],[1.16,1.80],[4.10,6.50],[.51,.74,1.26],[2.12,3.45,7.80],[1.18,2.82],[.68,.85],[2.80,7.50]],
// 151–160
[[.34,.58],[1.42,2.12,3.45],[1.95,2.75,5.20],[.35,.55],[1.82,3.20],[4.30,7.25],[.24,.40,.85],[1.05,2.30,4.15],[3.10,5.42,9.50],[.16,.55]],
// 161–170
[[1.66,4.90],[5.60,14.20],[.58,1.05],[2.56,4.35],[1.10,1.65],[2.13,3.05,5.35],[.18,.36],[1.15,2.60],[.12,.24],[.84,1.82]],
// 171–180
[[1.30,2.28],[2.35,3.85],[1.60,2.35,4.75],[.72,1.12],[4.85,9.60],[.85,1.15],[2.70,3.60],[5.80,6.40],[.14,.30],[.60,1.12]],
// 181–190
[[1.58,2.82],[.55,1.12],[1.94,3.31],[3.90,6.85],[.12,.30],[.45,1.08],[2.10,4.50],[.35,.80],[1.41,2.62],[1.38,1.75]],
// 191–200
[[.43,.68],[1.75,2.52],[.30,.67,1.85],[.64,1.04],[2.35,3.55],[.46,.94,1.34],[1.45,2.70,4.65],[3.62,6.12,10.10],[1.45,4.15],[1.20,10.10]],
// 201–210
[[.15,.33],[.48,1.05],[1.85,3.15],[.22,.38],[.70,1.08],[2.35,3.05],[.30,.55],[.79,1.35],[1.68,2.77],[.13,.48]],
// 211–220
[[.73,2.05],[1.55,1.85,3.25],[.38,.64],[1.47,1.95],[.29,.49],[1.27,1.76],[.40,.65],[2.17,2.65],[.34,.75],[.43,.92,1.42]],
// 221–230
[[1.57,2.68,4.85],[3.78,6.30,10.50],[1.18,2.70],[3.15,6.20],[4.20,11.55],[.10,.22],[.71,1.42],[.29,.55,1.84],[.13,.22],[.60,.94]],
// 231–240
[[1.98,2.60],[.48,.72],[1.47,2.20],[2.48,3.65],[.26,.49],[.76,1.30],[1.78,2.95],[.49,.78],[2.06,3.42],[.28,.69]],
// 241–250
[[.78,1.62],[.46,.70],[3.40,4.80],[2.05,2.92],[.46,.86,1.45],[1.53,2.48,4.75],[4.10,7.30,12.70],[.42,.80],[1.46,2.95],[6.75,11.80]]
];
const values=groups.flat();
export const PLAYER_METRES=1.7,PLAYER_GRID_HEIGHT=1.72,MAX_BODY=16,STORE_KEY='bantu.companion.size.v40';
export const CLASSES=[['micro','微型',.35],['small','小型',.9],['medium','中型',1.8],['large','大型',3.5],['giant','巨型',6],['colossal','超巨型',Infinity]];
const round=n=>Math.round(n*100)/100;
function widthFor(h,l){return round(Math.min(l,Math.max(.08,Math.min(h*.67,l*.54))))}
export const SIZE_TABLE=Object.fromEntries(values.map(([height,length,wingspan],i)=>{const id=String(i+1).padStart(3,'0');return [id,{id,height,length,width:widthFor(height,length),wingspan:wingspan??0}]}));
export function validSize(v){return v&&['height','length','width','wingspan'].every(k=>Number.isFinite(v[k])&&v[k]>= (k==='wingspan'?0:.05)&&v[k]<=MAX_BODY)&&v.width<=v.length*1.5}
export function sizeFor(id,overrides={}){const b=SIZE_TABLE[id];if(!b)return null;const o=overrides[id],v=validSize(o)?{...b,...o,id}:b;const largest=Math.max(v.height,v.length,v.wingspan),[classId,label]=CLASSES.find(([, ,max])=>largest<=max);return {...v,classId,label,largest,groundRadius:round(Math.max(v.width,v.length*.55)*.5),followDistance:Math.max(1,Math.ceil(Math.max(v.length*.55,v.width*.75)+.8)),indoor:v.height<=1.6&&v.length<=2.2&&v.width<=1.2}}
export function readOverrides(storage){try{const r=JSON.parse(storage.getItem(STORE_KEY)||'{}');return Object.fromEntries(Object.entries(r).filter(([id,v])=>SIZE_TABLE[id]&&validSize(v)))}catch{return {}}}
// Body height is the common visual reference; length/width/wingspan control size class and occupancy, not vertical sprite scale.
export function drawScale(v,d,bounds=[.08,.08,.92,.92],rigFactor=.91){const target=v.height*PLAYER_GRID_HEIGHT/PLAYER_METRES;const span=Math.max(.30,bounds[3]-bounds[1])*rigFactor;return target/span}
export function mountScale(v,d,dedicated=false){const target=v.height+1.0;return target*PLAYER_GRID_HEIGHT/PLAYER_METRES/(dedicated?.86:.72)}
// Footprint is conservative, directional, and independently checked against candidate cells.
export function footprintForSize(v,d){const side=d===1||d===3,ratio=PLAYER_GRID_HEIGHT/PLAYER_METRES;return {w:Math.max(1,Math.ceil((side?v.length*.75:v.width)*ratio)),h:Math.max(1,Math.ceil((side?v.width:v.length*.62)*ratio))}}
export function fitsAt(scene,v,point,d){if(!v||!point)return false;if(scene.s.roomStyle&&!v.indoor)return false;const f=footprintForSize(v,d),x=Math.round(point.x),y=Math.round(point.y),z=Math.round(point.z),halfw=Math.floor(f.w/2),halfh=Math.floor(f.h/2);for(let a=x-halfw;a<x-halfw+f.w;a++)for(let b=y-halfh;b<y-halfh+f.h;b++)if(!scene.cells.get(a+','+b+','+z)?.walkable)return false;return true}
