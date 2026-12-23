const key='bantu.jukebox.v44',url=name=>'./sound/'+name+'.mp3';
export const names={theme:'初遇晨光',brook:'溪流與林鳥',battle:'並肩迎戰',open:'翻閱',walk:'草徑腳步',skill:'招式流光',hit:'命中',fly:'拍翼',mount:'上鞍',water:'入水',win:'勝利'};
let pref={music:40,sfx:65,ambient:38,muted:false};try{pref={...pref,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{}
let unlocked=false,scene='theme',loops={},voices=new Set(),last={},preview;
const clamp=v=>Math.min(100,Math.max(0,Number(v)||0));
export const settings=()=>({...pref});
function play(a){a.play().catch(()=>{if(a===preview)document.dispatchEvent(new CustomEvent('bantu-audio-error',{detail:a.src}))})}
function update(){
 if(preview)preview.volume=clamp(pref[preview.channel])/100;
 for(const name of ['theme','brook','battle']){
  const on=unlocked&&!preview&&!pref.muted&&!document.hidden&&(name==='brook'?scene==='town':name===(scene==='town'?'theme':scene));
  if(!loops[name]&&on){let a=loops[name]=new Audio(url(name));a.loop=true;a.preload='auto'}
  const a=loops[name];if(!a)continue;
  a.volume=clamp(name==='brook'?pref.ambient:pref.music)/100;
  if(on&&a.volume>0){if(a.paused)play(a)}else a.pause()
 }
 if(pref.muted||document.hidden){for(const a of voices)a.pause();voices.clear();preview?.pause()}
 document.querySelectorAll('[data-audio-toggle]').forEach(b=>{b.textContent=pref.muted?'開啟聲音':'靜音';b.setAttribute('aria-pressed',String(pref.muted))})
}
export function configure(change={}){Object.assign(pref,change);try{localStorage.setItem(key,JSON.stringify(pref))}catch{}update()}
export function ambience(k){scene=k;update()}
export function sound(cue,id=''){
 if(!Object.hasOwn(names,cue)||pref.muted||!unlocked||document.hidden||!pref.sfx)return;
 const now=performance.now();if(now-(last[cue]??-1000)<(cue==='walk'?240:80))return;last[cue]=now;
 if(voices.size>=7){let a=voices.values().next().value;a.pause();voices.delete(a)}
 const a=new Audio(url(cue));a.volume=clamp(pref.sfx)/100*(cue==='walk'?.45:cue==='open'?.5:.8);
 if(cue==='skill'&&+id){a.preservesPitch=false;a.playbackRate=.82+(Number(id)%23)*.017}
 voices.add(a);a.onended=a.onerror=()=>voices.delete(a);play(a)
}
export function audition(name){if(!Object.hasOwn(names,name))return;unlocked=true;if(pref.muted)configure({muted:false});preview?.pause();for(const a of Object.values(loops))a.pause();const a=preview=new Audio(url(name));a.channel=name==='brook'?'ambient':['theme','battle'].includes(name)?'music':'sfx';a.volume=clamp(pref[a.channel])/100;a.onended=a.onerror=()=>{if(a===preview){preview=null;update()}};play(a)}
export function stopPreview(){preview?.pause();preview=null;update()}
function unlock(){if(!unlocked){unlocked=true;update()}}
document.addEventListener('pointerdown',unlock,{capture:true});document.addEventListener('keydown',unlock,{capture:true});
document.addEventListener('click',ev=>{const b=ev.target.closest('button, [data-audio-toggle]');if(!b)return;if(b.hasAttribute('data-audio-toggle'))configure({muted:!pref.muted});else if(!b.matches('[data-no-click],[data-play],[data-move],#stop'))sound('open')});
document.addEventListener('bantu-sfx',e=>sound(e.detail?.cue,e.detail?.id));
document.addEventListener('visibilitychange',update);addEventListener('pagehide',()=>{for(const a of [...Object.values(loops),...voices])a.pause();preview?.pause()});addEventListener('pageshow',update);
addEventListener('storage',e=>{if(e.key===key&&e.newValue){try{pref={...pref,...JSON.parse(e.newValue)};update()}catch{}}});
update();
