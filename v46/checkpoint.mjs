// A travel bookmark never contains an account, a connection code or a copy of a story slot.
const modeKeys=['solo','world','host','guest'];
const pos=p=>p&&[p.x,p.y].every(x=>Number.isInteger(x)&&x>=0&&x<4096);
const code=s=>typeof s==='string'&&/^[IW]\d{2}$/.test(s);
function parse(raw,mode){
 try{
  const v=JSON.parse(raw);
  if(v?.schema!==1||v.mode!==mode||!code(v.id)||!pos(v.position)||
     !Number.isSafeInteger(v.savedAt)||!['down','left','up','right'].includes(v.dir)||
     !Number.isFinite(v.minute)||v.minute<0||v.minute>=1440||
     ![0,1,2].includes(v.zoom)||typeof v.run!=='boolean')return null;
  if(v.back&&(!code(v.back.id)||!pos(v.back.position)||typeof v.back.name!=='string'))return null;
  if(!Array.isArray(v.gates)||v.gates.length>80||v.gates.some(g=>!Array.isArray(g)||g.length!==2||!code(g[0])||typeof g[1]!=='boolean'))return null;
  return v
 }catch{return null}
}
export function checkpoint(slot,mode,storage){
 if(!modeKeys.includes(mode))throw Error('unknown travel mode');
 const key='bantu:v52:travel:'+mode+':'+JSON.stringify(String(slot)),bak=key+':previous';
 let db,raw,previous,value;
 const open=()=>{
   db=storage??globalThis.localStorage;
   raw=db.getItem(key);previous=db.getItem(bak);
   value=parse(raw,mode)||parse(previous,mode)
 };
 try{open()}catch{db=null}
 return {
  get value(){return value},
  write(location){
   try{
    if(!db)open();
    if(db.getItem(key)!==raw||db.getItem(bak)!==previous)return {ok:false,message:'另一個分頁已更新這份進度。請保留該分頁，避免覆蓋新存檔。'};
    const {id,position,dir,back,minute,run,zoom,gates}=location;
    const text=JSON.stringify({schema:1,mode,id,position,dir,back,minute,run,zoom,gates,savedAt:Date.now()});
    const next=parse(text,mode);
    if(!next)return {ok:false,message:'目前位置無法儲存，請回遊戲移動一步再試。'};
    if(parse(raw,mode)){db.setItem(bak,raw);previous=raw}
    db.setItem(key,text);
    if(db.getItem(key)!==text)return {ok:false,message:'無法確認存檔已寫入，已留在遊戲中。'};
    raw=text;value=next;
    return {ok:true}
   }catch{return {ok:false,message:'無法儲存。請確認瀏覽器允許網站儲存且空間足夠，再試一次。'}}
  }
 }
}
