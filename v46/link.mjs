// Temporary co-exploration channel. Studio choices travel separately from movement.
// No account, party, save slot or credentials cross the connection.
import {clean} from '../v50/model.mjs';
import {OPTIONS} from '../v50/renderer.mjs';
const hostLook={gender:'girl',outfit:'traveler'},guestLook={gender:'boy',outfit:'vest'};
// V50 wire order. Append-only option lists, bump the tag for a new layout.
// Never serialize a preset object, even when it came from a trusted save.
const styleTag='look50',styleKeys=[
 'gender','body','skin','hair','hairColor','faceShape','eyeShape','eyes','nose','mouth','ears','face',
 'suit','top','outfit','bottom','bottomColor','shoes','shoeColor','hat','back','accessory'
];
const styleOptions=styleKeys.map(k=>k==='hair'?OPTIONS.hair.map((_,i)=>i):Object.keys(OPTIONS[k]));
function encodeStyle(s){
 return s?[styleTag,s.height,...styleKeys.map((k,i)=>styleOptions[i].indexOf(s[k]))]:[styleTag]
}
function decodeStyle(packet){
 if(packet.length===1)return null;
 const height=packet[1];
 if(packet.length!==styleKeys.length+2||!Number.isInteger(height)||height<145||height>195)return;
 const s={height};
 for(let i=0;i<styleKeys.length;i++){
  const n=packet[i+2],list=styleOptions[i];
  if(!Number.isInteger(n)||n<0||n>=list.length)return;
  s[styleKeys[i]]=list[n]
 }
 return clean(s)
}
function applyStyle(look,fallback,s){
 if(s){look.studio=s;look.gender=s.gender==='female'?'girl':'boy'}
 else{delete look.studio;look.gender=fallback.gender}
}
const directions=['up','down','left','right'];
const key=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();
const clock=()=>Math.floor(Date.now()/1000+480)%1440;
const ready=()=>typeof RTCPeerConnection==='function';
const tag='BT46.';
function description(raw,type){
 raw=raw.trim();
 if(!raw.startsWith(tag)||raw.length>24000)throw Error('請貼上完整的同行碼。');
 let d;try{d=JSON.parse(atob(raw.slice(tag.length)))}catch{}
 if(!d||d.type!==type||typeof d.sdp!=='string'||!d.sdp.includes('m=application')||/m=(audio|video)/.test(d.sdp))throw Error(type==='offer'?'需要房主的邀請碼。':'請貼上夥伴的回覆碼。');
 return {type,sdp:d.sdp}
}
async function gather(pc,sdp){
 await pc.setLocalDescription(sdp);
 if(pc.iceGatheringState!=='complete')await new Promise(resolve=>{
  const end=()=>{clearTimeout(timer);pc.removeEventListener('icegatheringstatechange',check);resolve()};
  const check=()=>{if(pc.iceGatheringState==='complete')end()};
  const timer=setTimeout(end,4500);pc.addEventListener('icegatheringstatechange',check);check()
 });
 if(!pc.localDescription?.sdp.includes('a=candidate:'))throw Error('裝置沒有可用連線，請確認兩台裝置在同一網路。');
 return tag+btoa(JSON.stringify({type:pc.localDescription.type,sdp:pc.localDescription.sdp}))
}
export function room(host,wire){
 const own=host?hostLook:guestLook,other=host?guestLook:hostLook;
 // Keep the two references stable for a field already on screen. Copies
 // prevent a previous session's clothing leaking into a new room.
 const look={...own},remoteLook={...other};
 let localStyle=null,received='';
 let stride=0,shown,last='',sent=0,lastPacket=0,remote,prev,arrival=0,offset=0,closed=false,force='',hint='',label,departed=false;
 const send=p=>{if(!closed)try{wire.send(JSON.stringify(p))}catch{departed=true}};
 wire.ondata=bytes=>{
  if(closed||typeof bytes!=='string'||bytes.length>256)return;
  let data;try{data=JSON.parse(bytes)}catch{return}
  if(!Array.isArray(data))return;
  if(data[0]==='bye'){departed=true;return}
  if(data[0]==='hello'){last='';if(localStyle)send(localStyle);return}
  if(data[0]===styleTag){
   if(bytes===received)return;
   const s=decodeStyle(data);
   if(s!==undefined){applyStyle(remoteLook,other,s);received=bytes}
   return
  }
  const [m,x,y,d,run,minute,px,py,pd,act,seq]=data;
  if(![px,py,seq].every(Number.isSafeInteger)||px<0||py<0||px>159||py>159||!directions.includes(pd)||!['','happy','sleep','hurt','attack','greet'].includes(act))return;
  if(typeof m!=='string'||!(/^[IW]\d\d$/).test(m)||![x,y,minute].every(Number.isInteger)||Math.min(x,y,minute)<0||x>159||y>159||minute>=1440||!directions.includes(d)||typeof run!=='boolean')return;
  lastPacket=performance.now();departed=false;
  if(!host)offset=minute-clock();
  if(remote?.m!==m||remote.x!==x||remote.y!==y){
    prev=remote?.m===m&&Math.abs(x-remote.x)+Math.abs(y-remote.y)===1?remote:{x,y};
    stride=prev===remote?(stride+(run?.5:1))%1:0;arrival=lastPacket;
  }
  const pet={x:px,y:py};
  remote={m,x,y,d,run,pet,pd,act,seq,since:remote?.seq===seq?remote.since:lastPacket};
 };
 wire.lost=()=>departed=true;
 const api={host,look,remoteLook,pet:host?'003':'010',remotePet:host?'010':'003',
  setStudio(raw){
   if(closed)return;
   const s=raw&&typeof raw==='object'&&!Array.isArray(raw)?clean(raw):null;
   const packet=encodeStyle(s);
   if(localStyle&&packet.length===localStyle.length&&packet.every((v,i)=>v===localStyle[i]))return;
   applyStyle(look,own,s);localStyle=packet;send(localStyle)
  },
  minute:()=>((clock()+offset)%1440+1440)%1440,
  attach(app,signal){
   label=document.createElement('div');label.className='link46';label.setAttribute('role','status');
   app.querySelector('.fh45').append(label);
   signal.addEventListener('abort',api.close,{once:true});window.addEventListener('pagehide',api.close,{once:true,signal});
   send(['hello'])
  },
  update(S,V,run){
    const now=performance.now(),p=S.p,id=S.meta.id;
    const stamp=[id,p.x,p.y,p.dir,!!run,api.minute(),p.pet.x,p.pet.y,p.petDir,p.emote||'',p.seq||0],mark=stamp.join('/');
    if((mark!==last&&now-sent>=45)||now-sent>1600){send(stamp);last=mark;sent=now}
    const expired=now-lastPacket>15000;
    hint=departed?'同行者已離開':!remote?'等待同行者':expired?'等待夥伴回應':remote.m===id?'雙人同行 · '+(host?'旅人二':'旅人一')+' '+remote.x+'，'+remote.y:'夥伴在 '+remote.m;
    if(hint!==shown&&label){label.textContent=hint;shown=hint}
    if(expired||departed||!remote||remote.m!==id||remote.x>=S.map.w||remote.y>=S.map.h)return;
    const duration=remote.run?212:395,step=Math.max(0,duration-(now-arrival)),still=prev.x===remote.x&&prev.y===remote.y;
    const pet=remote.pet;
    if(pet.x>=S.map.w||pet.y>=S.map.h||Math.abs(pet.x-remote.x)+Math.abs(pet.y-remote.y)>1)return;
    const point=prev.pet||pet;
    return {x:remote.x,y:remote.y,dir:remote.d,run:remote.run,step,duration,from:prev,petDir:remote.pd,pet,petFrom:point,emote:remote.act,progressMs:now-remote.since,motion:!still&&step>0?1:0,cycle:(stride-step/duration*(remote.run?.5:1)+1)%1};
  },
  label(c,V,p){
    const a=p.step/p.duration,x=V.x+V.size*(p.x+.5+(p.from.x-p.x)*a),y=V.y+V.size*(p.y-1.32+(p.from.y-p.y)*a);
    c.save();c.textAlign='center';c.fillStyle='#314b59';c.beginPath();c.roundRect(x-28,y-17,56,20,8);c.fill();c.font='600 12px system-ui';c.fillStyle='#fff6ca';c.fillText(host?'旅人二':'旅人一',x,y-3);c.restore()
  },
  close(){if(closed)return;send(['bye']);closed=true;wire.close()}
 };
 return api
}
function linkChannel(host,code){
 const bus=new BroadcastChannel('bantu-46-'+code);
 const w={send:s=>bus.postMessage(s),close:()=>bus.close()};
 bus.onmessage=e=>w.ondata?.(e.data);
 return room(host,w)
}
export function lobby(start){
 const dlg=document.createElement('dialog');
 dlg.className='peer46';dlg.innerHTML='<form method="dialog"><button aria-label="關閉同行視窗">×</button></form><small>伴途　·　雙人同行</small><h2>一起走訪晨露鎮</h2><p>同行時會同步旅人的造型、身高、位置與動作，暱稱和單人存檔留在本機。房主帶著墨金總裁，夥伴帶著竹節仔。</p><nav><button data-tab="lan">同一網路</button><button data-tab="tab">同一瀏覽器</button></nav><section></section><p role="status"></p>';
 document.body.append(dlg);
 const $=s=>dlg.querySelector(s),zone=$('section'),tell=t=>$('[role=status]').textContent=t;
 let pc,bus,channel,active=false,version=0;
 function clear(){version++;pc?.close();bus?.close();channel?.close();pc=bus=channel=null;tell('')}
 function launch(conn){if(active||!dlg.open)return;active=true;dlg.close();start(conn)}
 dlg.onclose=()=>{if(!active)clear();dlg.remove()};
 function add(label,fn,cls=''){
  const b=document.createElement('button');b.textContent=label;b.className=cls;zone.append(b);
  b.onclick=async()=>{const v=version;b.disabled=true;try{await fn()}catch(e){if(version===v){
    const message=e.name==='Error'?e.message:'連線未能建立，請重新建立邀請並確認網路環境。';
    if(!zone.contains(b))render('lan');
    tell(message+' 也可選擇「同一瀏覽器」測試。')
   }}finally{b.disabled=false}}
 }
 function showCode(code,label){
   const output=document.createElement('textarea');output.readOnly=true;output.value=code;output.setAttribute('aria-label',label);zone.append(output);
   add('複製'+label,async()=>{try{await navigator.clipboard.writeText(code);tell('已複製，請私下交給同行夥伴。')}catch{output.select();tell('已選取，可使用系統複製功能。')}})
 }
 function input(label){const t=document.createElement('textarea');t.placeholder=label;t.maxLength=24000;t.setAttribute('aria-label',label);zone.append(t);return t}
 function connect(host){
  const link=pc=new RTCPeerConnection({iceServers:[]});
  const establish=ch=>{
   channel=ch;
   ch.onopen=()=>{
    if(pc!==link||!dlg.open){ch.close();return}
    const wire={send:b=>ch.send(b),close:()=>{ch.close();link.close()}};
    ch.onmessage=e=>wire.ondata?.(e.data);ch.onclose=()=>wire.lost?.();
    launch(room(host,wire))
   }
  };
  if(host)establish(link.createDataChannel('bantu46'));else link.ondatachannel=e=>establish(e.channel);
  link.onconnectionstatechange=()=>{if(link.connectionState==='failed'&&dlg.open&&pc===link)tell('無法直連，請確認兩台裝置使用同一網路，並重新建立。')};
  return link
 }
 function render(tab){
  clear();zone.replaceChildren();
  for(const b of dlg.querySelectorAll('nav button'))b.setAttribute('aria-pressed',String(b.dataset.tab===tab));
  const local=tab==='tab',ver=version;
  zone.innerHTML='<p>'+(local?'在同一瀏覽器開啟兩個試玩版分頁，以房號相會。':'兩台裝置連上相同 Wi-Fi 後交換邀請碼與回覆碼。連線碼含網路連線資訊，只交給信任的夥伴。')+'</p>';
  if(local&&typeof BroadcastChannel!=='function'||!local&&!ready())return tell('此裝置不支援這種連線方式。');
  add(local?'建立房間':'建立邀請',async()=>{
    if(local){
     const code=key();bus=new BroadcastChannel('bantu-lobby46-'+code);
     zone.innerHTML='<p>在另一分頁輸入房號</p><strong>'+code+'</strong>';
     bus.onmessage=e=>{if(e.data==='join'&&!active){bus.postMessage('ok');bus.close();launch(linkChannel(true,code))}};
     tell('等待夥伴加入…');return
    }
    const link=connect(true);zone.replaceChildren();tell('正在建立邀請…');
    const code=await gather(link,await link.createOffer());if(ver!==version)return;
    showCode(code,'邀請碼');const field=input('貼上夥伴的回覆碼');
    tell('夥伴加入後，將收到的回覆碼貼到下方。');
    add('確認連線',async()=>{await link.setRemoteDescription(description(field.value,'answer'));tell('等待雙方完成連線…')},'main')
  },'main');
  const entry=input(local?'輸入房號':'貼上房主邀請碼');
  add(local?'加入房間':'產生回覆碼',async()=>{
    if(local){
     const code=entry.value.trim().toUpperCase();if(!/^[A-F0-9]{10}$/.test(code))return tell('請輸入 10 位房號。');
     bus?.close();bus=new BroadcastChannel('bantu-lobby46-'+code);
     bus.onmessage=e=>{if(e.data==='ok'){bus.close();launch(linkChannel(false,code))}};
     bus.postMessage('join');tell('正在找房主，若未加入請核對房號或請房主重新開房。');return
    }
    const d=description(entry.value,'offer'),link=connect(false);await link.setRemoteDescription(d);
    const code=await gather(link,await link.createAnswer());if(ver!==version)return;
    zone.replaceChildren();showCode(code,'回覆碼');tell('把回覆碼交給房主，雙方會自動進場。')
  })
 }
 for(const b of dlg.querySelectorAll('nav button'))b.onclick=()=>render(b.dataset.tab);
 dlg.showModal();render(ready()?'lan':'tab')
}
