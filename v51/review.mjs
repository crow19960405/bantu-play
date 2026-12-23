import {jobs,labels,lookup} from './jobs.mjs';
import {data,groups} from './inventory.mjs';
import {key51,decodeSheet,paintSheet,minFrames} from './cels.mjs';
import {approved} from './approved.mjs';
import {samples,privateSamples} from './samples.mjs';
import {inspectSheet} from './inspect.mjs';
const $=id=>document.getElementById(id);
const refs=location.pathname.startsWith('/trial/')?[...privateSamples,...samples]:samples;
const nf=n=>n.toLocaleString('en-US');
const total=jobs.filter(j=>j.ready).length;
$('total').textContent=nf(total)+' / '+nf(jobs.length);
$('summary').textContent='尚缺 '+nf(jobs.length-total)+' 組，至少 '+nf((jobs.length-total)*minFrames)+' 格';
const select=(id,items,value)=>{
  const el=$(id);
  el.replaceChildren(...items.map(([v,l])=>new Option(l,v)));
  if(items.some(([v])=>String(v)===String(value)))el.value=value;
};
let kind,job,seq=0,frame=0,sheet=null,playing=false,last=0;
const pen=$('canvas').getContext('2d');
const strip=Array.from({length:7},(_,i)=>{
  const b=document.createElement('button'),cv=document.createElement('canvas'),s=document.createElement('span');
  cv.width=136;cv.height=116;b.type='button';
  b.append(cv,s);$('strip').append(b);
  b.onclick=()=>step(frame+i-3);
  return {b,g:cv.getContext('2d'),s}
});
const wrap=f=>(f%sheet.r.count+sheet.r.count)%sheet.r.count;
function render(g,i,alpha=1){
  const {im,r}=sheet,{width:w,height:h}=g.canvas;
  const s=Math.min(w*.9/r.w,h*.85/r.h);
  g.save();g.globalAlpha=alpha;
  paintSheet(g,im,r,(wrap(i)+.5)/r.count,(w-r.w*s)/2+r.ax*s,(h-r.h*s)/2+r.ay*s,r.reference*s);
  g.restore();
}
function show(i){
  if(!sheet)return;
  frame=wrap(i);const {r}=sheet;
  pen.clearRect(0,0,640,464);
  if($('ground').checked){
    const s=Math.min(640*.9/r.w,464*.85/r.h),base=(464-r.h*s)/2+r.ay*s;
    pen.save();pen.strokeStyle=$('stage').classList.contains('dark')?'#9beece94':'#32695684';
    pen.setLineDash([7,6]);pen.beginPath();pen.moveTo(320,0);pen.lineTo(320,464);pen.moveTo(0,base);pen.lineTo(640,base);pen.stroke();pen.restore();
  }
  if($('onion').checked){render(pen,frame-1,.2);render(pen,frame+1,.2)}
  render(pen,frame);
  $('counter').value=(frame+1)+' / '+r.count;
  $('seek').value=frame;
  if(!playing)strip.forEach(({g,s,b},j)=>{
    const num=wrap(frame+j-3);g.clearRect(0,0,136,116);render(g,num);
    s.textContent=num+1;b.setAttribute('aria-current',String(j===3));
    b.setAttribute('aria-label','第 '+(num+1)+' 格');
  });
}
function tick(time){
  if(!playing||!sheet)return;
  if(!last)last=time;
  const dt=1000/Number($('speed').value),n=Math.floor((time-last)/dt);
  if(n>0){last+=n*dt;show(frame+n)}
  raf=requestAnimationFrame(tick)
}
let raf=0;
function play(on){
  cancelAnimationFrame(raf);playing=!!(on&&sheet);last=0;
  $('play').textContent=playing?'暫停':'播放';$('strip').hidden=playing||!sheet;
  if(playing)raf=requestAnimationFrame(tick);
}
function step(i){play(false);show(i)}
function reset(){
  ++seq;sheet?.im.close();sheet=null;frame=0;play(false);
  pen.clearRect(0,0,640,464);$('counter').value='—';$('seek').value=0;
  for(const k of ['play','prev','next','seek'])$(k).disabled=true;
  $('warnings').replaceChildren();$('notes').textContent='';$('analysis').textContent='';
  $('empty').hidden=false;$('empty').textContent='準備圖集…';$('tag').classList.remove('ok');
  return seq;
}
function display(im,grid,hint,reviewed=false){
  if(im.width*im.height>16777216)throw Error('請使用 1678 萬像素以內的圖集。');
  const cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;
  const g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);
  const {w,h,unique,issues,alerts}=inspectSheet(g,grid);
  cv.width=cv.height=1;
  sheet={im,r:{w,h,ax:w/2,ay:h,reference:h,...grid}};
  $('empty').hidden=true;$('tag').classList.toggle('ok',reviewed);
  $('analysis').textContent=w+' × '+h+' px／格 · '+unique+' 格可辨識 · '+issues.length+' 項異常 · '+alerts.length+' 項裁切提醒';
  $('notes').textContent=hint+(issues.length+alerts.length>100?' 以下顯示前 100 項。':'');
  for(const a of [...issues,...alerts].slice(0,100)){
    const b=document.createElement('button');b.textContent='第 '+a.frame+' 格 · '+a.message;
    b.onclick=()=>step(a.frame-1);$('warnings').append(b)
  }
  for(const k of ['play','prev','next','seek'])$(k).disabled=false;
  $('seek').max=grid.count-1;step(0);
}
async function open(local=false){
  const mine=reset(),value=$('pick').value;
  let im;
  try{
    let grid,hint,reviewed=false;
    if(local){
      $('caption').textContent='本機圖集';$('tag').textContent='僅供檢查';
      const file=$('file').files[0];
      if(!file||!['image/webp','image/png'].includes(file.type))throw Error('請先選擇 PNG 或 WebP 圖集。');
      grid=Object.fromEntries(['cols','rows','count'].map(k=>[k,Number($(k).value)]));
      im=await createImageBitmap(file);
      hint='本機圖集僅供比對。請保留原始圖層與每一格的繪製紀錄。';
    }else if(value==='job'){
      $('caption').textContent=job.name+'・'+job.label+'・'+job.dir;
      $('tag').textContent=job.ready?'手繪已複核':'尚缺原畫';
      if(!job.ready){
        $('empty').textContent='這組動作尚未有經複核的獨立手繪圖集。';
        $('analysis').textContent='最少 60 格 · '+job.note;
        $('notes').textContent='可在「檢視素材」挑選既有圖稿，或匯入本機圖集逐格比對。';
        return;
      }
      grid=approved[job.key];im=await decodeSheet(grid);reviewed=true;
      hint='已複核原畫，使用與遊戲相同的圖集與落腳位置。';
    }else{
      const [label,path,key]=refs[Number(value)];
      $('caption').textContent=label;$('tag').textContent='生成參考稿';
      const res=await fetch(new URL(path,import.meta.url));
      if(!res.ok)throw Error('此入口缺少該參考圖。');
      im=await createImageBitmap(await res.blob());grid={cols:8,rows:8,count:64};
      hint=key==='npc/183/walk/1'?'建議檢查第 24、32、40、54 格的辮尾及 31 至 33 格的步幅。':
        key==='hero/boy-traveler/walk/1'?'建議比對第 10 至 16 格的重心、30 至 33 格的跨步與最後一格的銜接。':
        '生成參考稿可用於核對輪廓、重心與循環節奏，未列入手繪驗收。';
    }
    if(mine!==seq){im?.close();return}
    display(im,grid,hint,reviewed)
  }catch(e){
    im?.close();if(mine!==seq)return;
    $('tag').textContent='無法檢視';$('empty').textContent=e.message;
  }
}
function choose(preferred){
  const id=$('subject').value,a=$('action').value;
  job=lookup.get(key51(kind,id,a,+$('direction').value));
  const u=new URL(location.href);u.searchParams.set('job',job.key);history.replaceState(null,'',u);
  $('jobstate').textContent=job.ready?'原畫已複核':'待補獨立手繪圖稿';
  $('note').textContent=job.note;$('key').textContent=job.key;
  const matching=refs.findIndex(r=>r[2]===job.key);
  const v=preferred!==undefined?preferred:!job.ready&&matching!==-1?String(matching):'job';
  select('pick',[['job','此動作的手繪原畫'],...refs.map(([label],n)=>[n,'參考 · '+label])],v);
  open()
}
function pickSubject(want,preferred){
  const row=data[kind].find(s=>s[0]===$('subject').value);
  select('action',row[3]||groups[kind],want?.action);
  const directional=!['object','map'].includes(kind);
  select('direction',directional?[[0,'南'],[1,'西'],[2,'北'],[3,'東']]:[[0,'全景']],want?.d??0);
  $('direction').disabled=!directional;
  choose(preferred);
}
function pickKind(k,want){
  kind=k;
  for(const b of $('kinds').children)b.setAttribute('aria-pressed',String(b.dataset.kind===k));
  select('subject',data[k].map(([id,name])=>[id,id+' · '+name]),want?.id);
  pickSubject(want);
}
for(const [k,l] of Object.entries(labels)){
  const b=document.createElement('button'),n=document.createElement('small');
  n.textContent=data[k].length;b.dataset.kind=k;b.append(l,n);b.onclick=()=>pickKind(k);
  $('kinds').append(b);
}
$('subject').onchange=()=>pickSubject();
$('action').onchange=$('direction').onchange=()=>choose();
$('pick').onchange=()=>open();
$('inspect').onclick=()=>open(true);
$('play').onclick=()=>{play(!playing);show(frame)};
$('prev').onclick=()=>step(frame-1);
$('next').onclick=()=>step(frame+1);
$('seek').oninput=()=>step(+$('seek').value);
$('onion').onchange=$('ground').onchange=()=>show(frame);
$('tone').onclick=()=>{$('tone').textContent=$('stage').classList.toggle('dark')?'淺色底':'深色底';show(frame)};
$('csv').onclick=()=>{
  const rows=[['分類','代號','名稱','動作','朝向','最低繪稿數','核准格數','狀態','交稿代碼','說明'],...jobs.map(j=>
    [labels[j.kind],j.id,j.name,j.label,j.dir,minFrames,j.ready?approved[j.key].count:0,j.ready?'已複核':'待補',j.key,j.note])];
  const csv=rows.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
  link.download='Bantu-Cel-Inventory.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
};
document.addEventListener('keydown',e=>{
  if(!sheet||['INPUT','SELECT'].includes(e.target.tagName)||e.altKey||e.metaKey||e.ctrlKey)return;
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(frame+(e.key==='ArrowLeft'?-1:1))}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)step(frame)});
const first=lookup.get(new URL(location.href).searchParams.get('job'))||lookup.get(refs.find(r=>r[2])[2]);
pickKind(first.kind,first);
