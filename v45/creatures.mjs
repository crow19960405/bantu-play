// Companion art changes presentation only. The native database, unlocks and save schema stay intact.
import {portrait,keepOriginal,getDex} from './data.mjs';
import {cleanSprite} from './edge.mjs';
import {makeRig,hasDesign} from './redesign.mjs';
export {keepOriginal,hasDesign};
const code=id=>String(id).padStart(3,'0');
const encode=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const spriteId=url=>/^(?:\.\/)?assets\/(?:sprites|silhouettes)\/(\d{3})\.png$/.exec(url)?.[1];
const chosen=new Map(), pending=new Map(), managed=new Map(), generated=new Set();
const listeners=new Set();
export function onArtChange(handler){
  listeners.add(handler);
  return ()=>listeners.delete(handler)
}
globalThis.window?.addEventListener?.('bantu:art-changed',event=>{
  const ids=new Set(Array.from(event.detail?.ids||[],code).filter(id=>/^\d{3}$/.test(id)&&+id>0&&+id<=250));
  if(!ids.size)return;
  for(const id of ids){
    const url=chosen.get(id);
    pending.delete(id);chosen.delete(id);
    // Do not revoke URLs belonging to the shared media pack.
    if(generated.delete(url))setTimeout(()=>URL.revokeObjectURL(url),1000)
  }
  for(const handler of [...listeners])handler(ids)
});
export function singleSprite(img){
  // Only individual, already decoded character images are passed here.
  if(!img?.naturalWidth || img.tagName==='CANVAS')return img;
  try{return cleanSprite(img)||img}catch{return img}
}
export function designedRig(p,dir,rig=globalThis.BantuRig){
  return makeRig(p,dir,rig,async url=>singleSprite(await loadImage(url)))
}
export async function loadImage(url){
  if(typeof Image==='undefined'){
    // Read the same media bytes in the offline sprite exporter.
    const {createRequire}=await import('node:module');
    const source=new URL(url);
    const file=source.href.startsWith('file:///companions/')?new URL('../..'+source.pathname,import.meta.url):source;
    const local=file.protocol==='file:'?(await import('node:url')).fileURLToPath(file):new Uint8Array(await (await fetch(file)).arrayBuffer());
    return createRequire(import.meta.url)('@napi-rs/canvas').loadImage(local)
  }
  return new Promise((resolve,reject)=>{
    const img=new Image();
    img.decoding='async';
    img.onload=()=>resolve(img);
    img.onerror=()=>reject(new Error('萌伴圖檔載入失敗'));
    img.src=url;
  })
}
async function resolveSprite(id,original){
  const source=await portrait(id);
  if(!source)throw new Error('缺少圖鑑素材');
  const img=await loadImage(source);
  const frame=singleSprite(img);
  if(frame===img||!frame?.toBlob)return source;
  try{
    const blob=await new Promise(done=>frame.toBlob(done,'image/png'));
    if(!blob)return source;
    const url=URL.createObjectURL(blob);generated.add(url);return url
  }catch{return source}
}
// Only one edge-cleaned copy per species is generated for the page lifetime.
function asset(id,original){
  if(chosen.has(id))return Promise.resolve(chosen.get(id));
  if(!pending.has(id)){
    const task=resolveSprite(id,original).then(url=>{
      if(pending.get(id)!==task){
        if(generated.delete(url))URL.revokeObjectURL(url);
        return asset(id,original)
      }
      chosen.set(id,url);return url
    }).catch(()=>original).finally(()=>{if(pending.get(id)===task)pending.delete(id)});
    pending.set(id,task)
  }
  return pending.get(id)
}
export function faceSource(species){
  const id=code(species);
  return asset(id,new URL(Number(id)<=25?'../assets/sprites/'+id+'.png':'../pokedex250/large/'+id+'.webp',import.meta.url).href)
}
export function paint(img,url){
  const id=spriteId(url);
  if(!id){img.src=url;return}
  if(chosen.has(id)){img.src=chosen.get(id);return}
  return asset(id,url).then(src=>{img.src=src})
}
export function attr(url){
  const id=spriteId(url);
  if(!id)return `src="${encode(url)}"`;
  const ready=chosen.get(id);
  return `data-bantu-face="${id}" decoding="async" `+
    (ready?`src="${encode(ready)}"`:`data-original45="${encode(url)}"`);
}

export function install(game,nativeImages){
  // Listen only for inserted HTML images. The map and battle canvases use their own image caches.
  const selector='img[data-original45]';
  const mount=img=>{
    const original=img.dataset.original45;
    if(original){delete img.dataset.original45;paint(img,original)}
  };
  const lazy=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries)if(isIntersecting){
      lazy.unobserve(target);if(target.isConnected)mount(target)
    }
  },{rootMargin:'144px 0px'}):null;
  function scan(node,removed){
    if(node.nodeType!==1)return;
    function visit(img){
      if(removed){lazy?.unobserve(img);return}
      if(lazy&&img.closest('.dexgrid'))lazy.observe(img);
      else mount(img)
    }
    const panel=node.matches('[data-dex45]')?node:node.querySelector('[data-dex45]');
    if(panel){
      if(removed)panel.stop45?.();
      else if(panel.isConnected&&!panel.stop45)inlinePreview(panel)
    }
    if(node.matches(selector))visit(node);
    node.querySelectorAll(selector).forEach(visit)
  }
  const root=game.ui.stage;
  new MutationObserver(changes=>{
    for(const change of changes){
      for(const el of change.removedNodes)scan(el,true);
      for(const el of change.addedNodes)scan(el,false)
    }
  }).observe(root,{childList:true,subtree:true});
  scan(root,false);
  onArtChange(ids=>{
    for(const [url,img] of nativeImages||[])if(ids.has(spriteId(url)))paint(img,url);
    root.querySelectorAll('img[data-bantu-face]').forEach(img=>{
      const id=img.dataset.bantuFace;
      if(ids.has(id)&&img.hasAttribute('src'))faceSource(id).then(src=>{
        if(img.isConnected&&img.dataset.bantuFace===id)img.src=src
      })
    })
  });
  getDex().then(list=>{
    for(const entry of list)managed.set(code(entry.id),entry);
    if(game.mode==='dex'&&game.catalog45!==false)game.renderDexKeep()
  }).catch(()=>{/* Native names and types remain available offline. */});
}

export function changeTab(game,target){
  game.catalog45=target==='art';game.dexDetailOpen=false;
  game.dexStatus='all';game.dexType='';game.dexQuery='';
  game.render()
}
export function matches(species,query,type,db){
  const id=code(species.id),entry=managed.get(id);
  const q=(query||'').trim().replace(/^#/,'');
  if(type){
    const name=db.typeById.get(type)?.name??type;
    if(Array.isArray(entry?.attrs) ? !entry.attrs.includes(name) : !species.types.includes(type))return false
  }
  return !q||id.includes(q)||(entry?.name||species.name).includes(q)
}
export function typeOptions(db,current){
  const types=new Map(db.types.map(t=>[t.name,t.id]));
  for(const info of managed.values())for(const type of info.attrs||[])if(!types.has(type))types.set(type,type);
  return '<option value="">全部屬性</option>'+Array.from(types,([name,id])=>
    `<option value="${encode(id)}"${id===current?' selected':''}>${encode(name)}</option>`).join('')
}
export function tabs(art,progress,total){
  const toggle=(arg,label,selected)=>`<button class="${selected?'primary':''}" aria-pressed="${selected}" data-act="art45-tab" data-arg="${arg}">${label}</button>`;
  return `<div class="dexprog tabs45">${toggle('art','美術圖鑑',art)}${toggle('progress','冒險紀錄',!art)}<small>${art?'共 '+total+' 隻 ・ 觀賞不影響收服紀錄':progress}</small></div>`
}
export function caption(species){
  const m=managed.get(code(species.id));
  return encode(m?(m.attrs?.join('・')||'屬性待定'):'')
}
export function plate(species,url,db,seen,caught){
  const id=code(species.id),item=managed.get(id);
  const name=encode(item?.name||species.name);
  const elements=item?.attrs||species.types.map(type=>db.typeById.get(type)?.name||type);
  const chips=[...elements,item?.tier,item?.style].filter(Boolean).map(label=>`<span>${encode(label)}</span>`).join('');
  const evo=[item?.evoFrom,item?.name,item?.evoTo].filter(Boolean);
  const path=evo.length>1?`<p class="path45">${evo.map(label=>label===item.name?`<b>${name}</b>`:encode(label)).join(' <i>›</i> ')}</p>`:'';
  const state=caught?'已收服':seen?'已見過':species.implemented?'尚未遇見':'尚未開放收服';
  const bio=species.implemented&&species.desc?`<p class="desc45">${encode(species.desc)}</p>`:'';
  return `<article class="dexdetail card plate45" data-dex45="${id}">
    <header><span>圖鑑 ${id}</span><span>${state}</span></header>
    <div class="portrait45"><img ${attr(url)} alt="${name}"><canvas hidden width="512" height="448" aria-label="${name}動作"></canvas></div>
    <div class="preview45" hidden>
      <select aria-label="預覽動作"></select>
      <select aria-label="預覽朝向"><option>南</option><option>西</option><option>北</option><option>東</option></select>
      <button type="button">暫停</button>
    </div>
    <small class="angle45">${keepOriginal(id)?'原畫僅有單一視角，左右以鏡像呈現。':''}</small>
    <h3>${name}</h3><div class="chips45">${chips}</div>
    ${path}${bio}
    <a href="./pokedex250/?id=${id}&amp;act=idle" target="_blank" rel="noopener noreferrer">開啟動作圖鑑 ↗</a>
  </article>`
}

// Retained single-view illustrations use independent measured joint landmarks.
// The insect registrations use 384 px, subsequent art references use 320 px.
// Origin is the upper left. Each limb is [left,top,right,bottom,pivotX,pivotY].
const retained={
  '010':{
    bounds:[22,107,363,362],eyes:[[52,222],[98,229]],seat:[200,215],
    legs:[[26,278,85,338,72,282],[86,282,142,359,128,283],[143,274,168,318,162,276],
          [179,287,209,366,196,290],[222,278,263,318,233,278],[264,279,331,351,277,282]],
    antennae:[[17,101,81,182,70,181],[85,101,149,182,94,181]]
  },
  '011':{
    bounds:[39,22,345,362],eyes:[[85,131],[126,138]],seat:[184,211],
    legs:[[35,236,98,338,82,238],[98,252,139,366,132,255],[171,262,218,362,202,267],
          [218,279,248,319,231,280],[249,275,319,350,259,281]],
    wings:[[174,121,316,190,182,186],[197,190,300,224,200,202]],
    antennae:[[53,16,108,99,98,98],[114,16,147,99,120,98]]
  },
  '012':{
    bounds:[32,23,353,362],eyes:[[84,138],[132,142]],seat:[201,224],
    legs:[[27,248,95,345,81,249],[108,262,174,366,162,266],[176,272,207,325,198,275],
          [215,272,263,365,233,274],[273,265,344,348,286,268]],
    antennae:[[42,18,89,60,83,57],[155,23,205,60,160,57]]
  },
  '019':{bounds:[49,17,271,302],eyes:[[67,39],[121,39]],seat:[173,168],
    antennae:[[44,11,94,77,79,76],[98,11,144,78,116,77]]},
  '020':{bounds:[22,16,294,302],eyes:[[43,35],[104,39]],seat:[187,107],
    antennae:[[20,11,70,79,54,78],[73,15,123,81,88,80]]},
  '029':{bounds:[17,26,304,304],eyes:[[48,109],[110,118]],seat:[205,144],
    legs:[[52,243,107,295,81,247],[116,251,173,309,146,254],[174,253,224,285,200,255],[225,245,281,297,253,249]],
    ears:[[21,20,79,81,65,75],[146,36,211,105,155,96]],tail:[[273,120,311,164,278,153]]},
  '030':{bounds:[17,42,302,303],eyes:[[48,146],[100,149]],seat:[183,106],
    legs:[[46,239,111,297,81,242],[121,247,184,307,156,251],[170,244,218,287,202,247],[231,247,280,298,258,250]],
    ears:[[23,66,65,121,54,112],[135,74,178,133,141,123]],tail:[[274,182,309,238,278,191]]},
  '031':{bounds:[14,18,302,304],eyes:[[54,116],[95,115]],seat:[177,125],
    legs:[[31,239,99,299,73,242],[125,249,181,308,157,252],[178,246,217,288,199,249],[230,232,282,299,255,237]],
    ears:[[33,51,65,96,56,90],[119,59,157,109,125,99]],tail:[[275,174,307,239,277,180]]},
  '213':{bounds:[22,33,297,286],eyes:[[211,101],[250,94]],seat:[127,141],right:true,
    legs:[[28,223,95,290,66,229],[98,224,154,278,115,228],[156,219,231,285,188,224],[228,196,304,240,232,212]],
    ears:[[140,37,193,90,179,86],[227,28,270,71,238,68]],tail:[[18,148,60,208,56,186]]},
  '214':{bounds:[24,35,296,289],eyes:[[83,73],[106,74]],seat:[169,103],
    legs:[[16,217,101,276,77,221],[114,222,205,292,174,227],[200,222,235,261,218,225],[242,217,303,271,273,221]],
    ears:[[65,34,96,64,88,61],[119,26,155,62,129,60]]},
  '215':{bounds:[20,44,297,280],eyes:[[81,141],[118,131]],seat:[188,161],
    legs:[[47,231,100,272,80,234],[87,232,145,282,123,234],[142,224,179,266,161,228],[181,221,230,277,211,225]],
    ears:[[16,73,69,130,56,126],[98,54,140,110,111,104]],tail:[[217,36,304,174,224,152]]},
  '216':{bounds:[25,48,296,275],eyes:[[34,128],[60,129]],seat:[149,154],
    legs:[[47,217,104,264,79,219],[194,228,232,269,204,230],[226,225,276,278,233,229]],
    ears:[[21,64,55,110,47,105],[65,64,105,115,76,112]],tail:[[215,34,304,200,221,166]]},
  '248':{bounds:[23,76,296,242],eyes:[[135,163],[185,163]],seat:[160,162],
    legs:[[33,178,56,228,52,183],[51,189,78,244,73,191],[78,195,104,246,98,199],[217,195,244,247,221,199],[242,189,270,244,247,191],[266,178,286,226,268,183]],
    fins:[[15,111,86,173,81,166],[235,112,302,173,241,167]],antennae:[[78,71,147,135,124,130],[170,74,243,135,196,130]]}
};
export async function originalRig(p,dir,rig=globalThis.BantuRig){
  const id=code(p.id);
  if(!keepOriginal(id))throw new Error('沒有保留版的骨架');
  const unit=values=>values.map(x=>x/(+id>=10&&+id<=12?384:320));
  const points=retained[id]||{bounds:[10,10,310,310],eyes:[],seat:[160,140]};
  const img=typeof Image==='undefined'?singleSprite(await loadImage(await portrait(id))):await loadImage(await faceSource(id));
  const direction=typeof dir==='number'?['S','W','N','E'][dir]:dir;
  const parts=[];
  for(const [kind,regions] of [['leg',points.legs],['ear',points.antennae||points.ears],['tail',points.tail],['fin',points.fins],['wing',points.wings]]){
    regions?.forEach((box,j)=>{
      const phase=kind==='leg'&&regions.length===4?[0,1,1,0][j]:j%2;
      parts.push({kind,rect:unit(box.slice(0,4)),pivot:unit(box.slice(4)),phase:phase*Math.PI})
    })
  }
  const flip=points.right?direction==='W':direction==='E';
  const v={key:points.right?'E':'W',requested:direction,complete:direction==='E'||direction==='W',
    flip,mirror:flip,singleView:true,bounds:unit(points.bounds),seat:unit(points.seat),eyes:points.eyes.map(unit),parts};
  return {v,R:rig.layer(img,v)}
}

// Use the same clip, renderer and phase sampling as the full workshop. There
// is at most one live player in the in-game book. Detached pages release it.
let viewerModules;
const clips=new Map();
async function inlinePreview(panel){
  const id=panel.dataset.dex45,frame=panel.querySelector('canvas'),still=panel.querySelector('img');
  const controls=panel.querySelector('.preview45'),[action,dir]=controls.querySelectorAll('select');
  const button=controls.querySelector('button'),note=panel.querySelector('.angle45'),link=panel.querySelector('a');
  let serial=0,raf=0,closed=false,play=!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const release=onArtChange(ids=>{if(ids.has(id)){panel.stop45();if(panel.isConnected)inlinePreview(panel)}});
  panel.stop45=()=>{closed=true;serial++;cancelAnimationFrame(raf);release()};
  try{
    const [engine,asset,sizes]=await(viewerModules??=Promise.all([
      import('../world-studio/creature-motion.mjs'),import('../v44/assets.mjs'),import('../companions/sizes-v40.mjs'),
      import('../companions/advanced-profiles.js'),import('../companions/rig.js')
    ]));
    if(closed)return;
    const p=globalThis.BantuAdvanced.find(x=>x.id===id);
    if(!p)return;
    const load=path=>{
      if(!clips.has(path)){
        if(clips.size>=12)clips.delete(clips.keys().next().value);
        clips.set(path,asset.assetURL(path).then(loadImage).catch(error=>{clips.delete(path);throw error}))
      }
      return clips.get(path)
    };
    let options={};try{options=sizes.readOverrides(localStorage)}catch{}
    const size=sizes.sizeFor(id,options),ctx=frame.getContext('2d');
    const items=[['still','圖鑑原畫'],...engine.actions(p,size).filter(([a])=>a!=='duel')];
    action.replaceChildren(...items.map(([key,label])=>new Option(label,key)));action.value='idle';
    controls.hidden=false;
    const state=()=>button.textContent=play?'暫停':'播放';
    async function select(){
      const revision=++serial,d=dir.selectedIndex,act=action.value;
      cancelAnimationFrame(raf);still.hidden=false;frame.hidden=true;
      dir.disabled=act==='still';button.disabled=true;
      note.textContent=keepOriginal(id)?'僅有單一視角，左右以鏡像呈現。':'';
      link.href='./pokedex250/?id='+id+'&act='+act+'&dir='+engine.directions[d];
      if(act==='still')return;
      try{
        const actor=await engine.prepare(p,act,d,load,size);
        if(closed||revision!==serial)return;
        const {duration,frames}=engine.plan(p,act);
        let previous=0,time=0,last=-1,offset=[0,0];
        if(act==='mount'){
          try{
            const xy=JSON.parse(localStorage.getItem('bantu.saddle.v43.'+id+'.'+d));
            if(Array.isArray(xy)&&xy.length===2&&xy.every(x=>Number.isFinite(x)&&Math.abs(x)<=.2))offset=xy
          }catch{}
        }
        const tick=now=>{
          if(closed||revision!==serial||!panel.isConnected)return;
          if(previous&&play)time=(time+Math.min(.1,(now-previous)/1000))%duration;
          previous=now;
          const sample=Math.floor(time*frames/duration);
          if(sample!==last){
            ctx.clearRect(0,0,512,448);engine.render(ctx,actor,sample/frames,{offset});last=sample
          }
          if(play)raf=requestAnimationFrame(tick)
        };
        button.onclick=()=>{
          play=!play;state();cancelAnimationFrame(raf);previous=0;tick(performance.now())
        };
        tick(performance.now());
        button.disabled=false;state();frame.hidden=false;still.hidden=true
      }catch{
        if(!closed&&revision===serial)note.textContent='動作載入失敗，可切換方向重試。'
      }
    }
    action.onchange=dir.onchange=select;await select()
  }catch{viewerModules=null}
}
