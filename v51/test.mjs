// Run with Node 22+ in the standalone checkout. No art or approvals are written.
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import {jobs,lookup} from './jobs.mjs';
import {data} from './inventory.mjs';
import {approved} from './approved.mjs';
import {approve,analyse} from './approve.mjs';
import {samples,privateSamples} from './samples.mjs';
import {inspectSheet} from './inspect.mjs';
import {drawCel51,validGrid,validRecord,paintSheet,decodeSheet,key51} from './cels.mjs';
const {createCanvas,loadImage}=createRequire(import.meta.url)('@napi-rs/canvas');
const local=p=>new URL(p,import.meta.url);
const read=p=>readFileSync(local(p));
const grid={cols:8,rows:8,count:64};
assert.equal(data.hero.length,8);
assert.equal(data.map.length,40);
assert.equal(data.npc.length,21);
assert.equal(data.pet.length,250);
assert.ok(data.object.length>=116);
assert.equal(jobs.length,lookup.size);
for(const k of ['pet/003/fly/3','hero/boy-traveler/walk/1','npc/183/wake/2','object/80/loop/0','map/I06/loop/0','map/W31/loop/0'])assert.ok(lookup.has(k),k);
assert.equal(key51('pet',3,'fly',1),'pet/003/fly/1');
for(const k of Object.keys(approved))assert.ok(lookup.get(k)?.ready,k);
assert.equal(drawCel51(null,'pet','000','walk',0,.5,0,0,50),false);
assert.equal(validGrid({...grid,count:59}),false);
assert.equal(validGrid({...grid,count:60}),true);
assert.equal(validGrid({...grid,count:65}),false);
assert.equal(validGrid({...grid,cols:8.5}),false);
const fake={...grid,count:60,medium:'hand-drawn',reviewed:true,unique:60,file:'art/test-only.png',sha256:'a'.repeat(64),w:32,h:36,ax:16,ay:32,reference:30};
assert.equal(validRecord(fake),true);
for(const flags of [{unique:59},{reviewed:false},{medium:'generated'},{ax:-1},{w:0},{file:'../legacy.webp'},{reference:37},{sha256:''}])assert.equal(validRecord({...fake,...flags}),false);
await assert.rejects(approve([{...fake,key:'hero/boy-traveler/walk/1'}]),/缺少/);
await assert.rejects(approve([{...fake,key:'hero/invalid/walk/1'}]),/無效/);
const draw=[],c={drawImage(...a){draw.push(a.slice(1))}},im={width:256,height:288};
for(let i=0;i<60;i++){
  assert.ok(paintSheet(c,im,fake,(i+.5)/60,100,200,60));
  assert.deepEqual(draw.at(-1),[(i%8)*32,Math.floor(i/8)*36,32,36,68,136,64,72]);
}
assert.ok(paintSheet(c,im,fake,1,100,200,60));
assert.deepEqual(draw.at(-1),draw.at(-2));
assert.equal(paintSheet(c,im,fake,NaN,100,200,60),false);
assert.equal(paintSheet(c,{...im,width:250},fake,.5,100,200,60),false);
// Empty, copied, mirrored, shifted, flat and partly padded sheets.
const ctx=createCanvas(256,256).getContext('2d');
assert.equal(inspectSheet(ctx,grid).issues.length,64);
ctx.fillStyle='#5c8000';ctx.fillRect(0,0,256,256);
assert.equal(inspectSheet(ctx,grid).issues.length,64);
ctx.clearRect(0,0,256,256);
for(let i=0;i<64;i++){
  ctx.save();ctx.translate(i%8*32+14+i%4,Math.floor(i/8)*32+15);
  if(i%2)ctx.scale(-1,1);
  ctx.fillStyle='#dbded3';ctx.fillRect(-8,-8,15,15);
  ctx.fillStyle='#113541';ctx.fillRect(1,1,5,3);ctx.restore()
}
assert.equal(inspectSheet(ctx,grid).unique,1);
assert.equal(inspectSheet(ctx,{...grid,count:60}).issues.length,59);
assert.throws(()=>inspectSheet(ctx,{...grid,count:55}));
for(const [name,p,key] of [...samples,...privateSamples.filter(([,p])=>existsSync(local(p)))]){
 const current=await analyse(read(p),grid);
 if(key)assert.ok(lookup.has(key),key);
 assert.equal(current.unique,64,name);
 console.log(name,current.unique,'unique,',current.alerts.length,'edge warnings');
}
// A mocked bitmap checks that a stale or replaced deployment fails closed.
const realFetch=globalThis.fetch,realDecoder=globalThis.createImageBitmap;
try{
 const buf=Buffer.from('temporary test bytes');
 globalThis.fetch=async()=>new Response(buf);
 globalThis.createImageBitmap=async()=>im;
 await assert.rejects(decodeSheet(fake),/版本/);
 const checksum=createHash('sha256').update(buf).digest('hex');
 assert.equal(await decodeSheet({...fake,sha256:checksum}),im);
}finally{globalThis.fetch=realFetch;globalThis.createImageBitmap=realDecoder}
const html=read('index.html').toString(),review=read('review.mjs').toString();
for(const [,id] of review.matchAll(/\$\('([a-z]+)'\)/gi))assert.ok(html.includes('id="'+id+'"'),id);
console.log('PASS',jobs.length,'sets;',jobs.filter(j=>j.ready).length,'approved');
