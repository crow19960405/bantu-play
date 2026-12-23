// An approval is explicit. This command does not grant one to imported images.
import {readFileSync,writeFileSync,existsSync,renameSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {lookup} from './jobs.mjs';
import {inspectSheet} from './inspect.mjs';
import {validRecord,validGrid} from './cels.mjs';
import {samples,privateSamples} from './samples.mjs';
const {createCanvas,loadImage}=createRequire(import.meta.url)('@napi-rs/canvas');
const local=p=>new URL(p,import.meta.url);
const digest=raw=>createHash('sha256').update(raw).digest('hex');
export async function analyse(raw,grid){
  const image=await loadImage(raw);
  if(image.width*image.height>16777216)throw Error('圖集尺寸太大');
  const c=createCanvas(image.width,image.height).getContext('2d');
  c.drawImage(image,0,0);
  return inspectSheet(c,grid);
}
export async function approve(records){
  if(!Array.isArray(records))throw Error('總表須為陣列');
  const verified={},files=new Set(),keys=new Set(),archive=new Set();
  const exclude=new Set([...samples,...privateSamples].filter(([,p])=>existsSync(local(p))).map(([,p])=>digest(readFileSync(local(p)))));
  for(const entry of records){
    const {key,file,cols,rows,count,ax,ay,reference,medium,reviewed,review,source}=entry;
    if(!lookup.has(key)||Object.hasOwn(verified,key))throw Error('無效或重複的動作 '+key);
    if(!/^art\/[a-z0-9_-]+\.(webp|png)$/i.test(file)||!validGrid(entry))throw Error(key+' 格數或圖檔路徑無效');
    if(medium!=='hand-drawn'||reviewed!==true||typeof review!=='string'||!review.trim()||
       typeof source!=='string'||!source.trim())throw Error(key+' 缺少逐格手繪繪稿來源或複核紀錄');
    const raw=readFileSync(local(file)),sha256=digest(raw);
    if(exclude.has(sha256)||files.has(sha256))throw Error(key+' 圖集重用或為既有生成參考稿');
    if(archive.has(source))throw Error(key+' 原稿索引重用');
    const {w,h,unique,issues,alerts,fingerprints}=await analyse(raw,entry);
    if(issues.length)throw Error(key+' '+JSON.stringify(issues));
    if(alerts.length&&!entry.edgesChecked)throw Error(key+' 請複核裁切範圍 '+JSON.stringify(alerts.map(a=>a.frame)));
    for(const k of fingerprints){
      if(keys.has(k))throw Error(key+' 與其他動作共用相同圖格');
      keys.add(k)
    }
    const r={file,cols,rows,count,w,h,ax,ay,reference,medium,reviewed,unique,sha256};
    if(!validRecord(r))throw Error(key+' 錨點或高度有誤');
    verified[key]=r;files.add(sha256);archive.add(source);
  }
  return verified;
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===fileURLToPath(pathToFileURL(process.argv[1]))){
  const args=process.argv.slice(2);
  if(!args[0])throw Error('請提供完整的已複核總表 JSON');
  const records=await approve(JSON.parse(readFileSync(args[0],'utf8')));
  const list=Object.keys(records);
  console.log('已核對',list.length,'組，合計',Object.values(records).reduce((n,s)=>n+s.count,0),'格');
  if(args.includes('--write')){
    const {approved}=await import('./approved.mjs');
    for(const k of Object.keys(approved))if(!records[k])throw Error('總表漏列原有圖集 '+k);
    const dest=local('approved.mjs'),tmp=local('approved.tmp');
    writeFileSync(tmp,'// Generated from reviewed original art.\nexport const approved = '+JSON.stringify(records,null,2)+';\n');
    renameSync(tmp,dest);
  }
}
