// One second of play corresponds to one local minute. Waiting affects schedules only.
export const cast = Object.freeze({
  smith:    ['鑄匠',390,1200,720,97,'鍛鐵'],
  mishu:    ['新手嚮導・米穗',420,1260,690,183,'整理手帖'],
  nanny:    ['育幼師',360,1290,750,99,'照料藥草'],
  shopkeep: ['雜貨商',450,1200,810,98,'清點果品'],
  g1n:      ['田務',300,1110,660,124,'耕作'],
  poach:    ['籠販',510,1320,780,132,'修整木籠'],
  g9n:      ['洞監',360,1380,840,135,'巡查礦脈']
});
const url = key => new URL('./npc-art/'+key+'.webp',import.meta.url).href;
export function portraitURL(id,mood='smile'){
 if((id==='smith'||id==='mishu')&&['warm','explain','tired'].includes(mood))return new URL('../v46/'+id+'-'+mood+'.webp',import.meta.url).href;
 return (Object.hasOwn(cast,id)||id==='zhaowu') ? url(id+'-'+(mood==='serious'?'serious':'smile')) : ''
}
const day = v=>((v%1440)+1440)%1440;
export const npcMinute = (playMs=0, offsetMinutes=0) => day(540+(Number(playMs)||0)/1000+(Number(offsetMinutes)||0));
export const timeLabel = m=>[Math.floor(day(m)/60),Math.floor(day(m)%60)].map(n=>String(n).padStart(2,'0')).join(':');
export const current = save => npcMinute(save?.playMs,save?.npcShift?.localMinute);
export function npcPose(id,m) {
  const a=cast[id];
  if(!a)return {action:'idle',closed:false,progress:0,label:'休息'};
  m=day(m);
  const [,open,close,lunch]=a,closed=m<open||m>=close,wait=closed?day(open-m):0;
  function scene(action,label,start,duration){
    return {action,label,closed,wait,open,close,progress:day(m-start)/duration};
  }
  if(closed){
    let d=day(m-close);
    if(d<5)return scene('lock','上鎖',close,5);
    if(d<10)return scene('bed','就寢',close+5,5);
    if(wait<=6)return scene('wake','起床開門',open-6,6);
    return scene('sleep','熟睡',close+10,day(open-close)-16);
  }
  for(const meal of [open+15,lunch,close-75])
    if(m>=meal&&m<meal+36)return scene('eat','用餐',meal,36);
  const cycle=day(m-open)%100;
  return cycle>=86?scene('idle','歇息',m-cycle+86,14):scene('work',a[5],m-cycle,86);
}
export function waitForNpc(game){
  const a=game.closedV44;
  if(!a||game.mode!=='talk'||!game.save||a.region!==game.region?.id||a.id!==game.talkNpc)return;
  const npc=game.region.npcs.find(b=>b.id===a.id);
  if(!npc)return;
  const next=npcPose(a.id,current(game.save));
  if(next.closed){
    const shift=game.save.npcShift||{};
    game.save.npcShift={...shift,localMinute:day((+shift.localMinute||0)+next.wait+.001)};
  }
  game.closedV44=null;
  game.mode='world';
  game.clearAllMovementInput();
  game.talk(npc);
}
const serious = /危險|小心|當心|注意|別|不可|不能|無法|失去|不足|沒有|怪物|困難|受傷|敵|戰鬥|攻擊|故障|威脅|挑戰|捕捉|拜託|任務|試煉|求助|上鎖|關門|歇業|休息中|鎖門|失蹤|鐵鎚/;
export function emotion(id,line){
  if(id==='mishu'||id==='smith'){
   if(/晚安|好累|休息一下|準備打烊/.test(line))return 'tired';
   if(/太好|謝謝|辛苦|完成|獲得/.test(line))return 'smile';
   if(!serious.test(line))return /打造|裝備|前往|路線|步驟|可以|地圖|如何|教學/.test(line)?'explain':'warm'
  }
  return serious.test(line)||id==='poach'&&!/謝謝|太好|高興|辛苦|拿到/.test(line)?'serious':'smile';
}
export function shell(id,name,html,opts={}){
  const {line='',original='',closed=false}=opts;
  const mood=closed?(['smith','mishu'].includes(id)?'tired':'serious'):emotion(id,line);
  const src=portraitURL(id,mood)||original;
  const title=name||cast[id]?.[0]||'';
  return '<div class="talkstage npc44" data-actor="'+id+'" data-mood="'+mood+'">'+
    '<img class="talkportrait" alt="" src="'+src+'" data-original="'+original+'">'+
    '<div class="talkbox"><div class="talkname">'+title+'</div><div class="talkbody">'+html+'</div></div></div>';
}
export function closedShell(id,save){
  const m=current(save),p=npcPose(id,m);
  return shell(id,'','<p>現在是 '+timeLabel(m)+'，'+cast[id][0]+'正在'+p.label+'。'+timeLabel(p.open)+' 再來吧。</p>'+
    '<div class="talkactions"><button data-act="close">先離開</button><button data-act="npc-wait-v44">等到 '+timeLabel(p.open)+' 開門</button><a class="npc44-room" href="./v44/day.html?npc='+id+'&amp;scene=lock" target="_blank" rel="noopener noreferrer">探訪小屋 ↗</a></div>',
    {closed:true});
}
export function speech(id,line,buttons){
  return shell(id,'','<p class="npc44-line"></p><div class="talkactions"><button data-act="talk-review">回看對話</button>'+buttons+'</div>',{line});
}
export function bind(game){
  const box=game.ui.panel.querySelector('.npc44');
  game.ui.stage.classList.toggle('npc44-active',!!box);
  if(!box)return;
  const id=box.dataset.actor,img=box.querySelector('.talkportrait'),line=box.querySelector('.npc44-line');
  if(line)line.textContent=game.lines[0].slice(0,game.chars);
  const fallback=img.dataset.original;
  img.onerror=()=>{img.onerror=null;if(fallback)img.src=fallback;else img.hidden=true};
  function change(m){
    const src=portraitURL(id,m);
    if(!src||box.dataset.mood===m)return;
    box.dataset.mood=m;img.src=src;
  }
  if(game.closedV44&&game.mode==='talk')return;
  let base=box.dataset.mood;
  const focus=e=>{
    const el=e.target.closest('button,p');
    if(!el)return;
    change(el.dataset.act==='npc-forge'||el.dataset.act==='npc-daycare'||el.dataset.act==='guide-all'?'serious':emotion(id,el.textContent));
  };
  box.addEventListener('pointerover',focus);
  box.addEventListener('focusin',focus);
  box.addEventListener('pointerleave',()=>change(base));
  // Greet first, then concentrate on the job. Do not replace a player-selected response.
  if(game.mode==='talk'&&!game.talkHealed){
    const task=id==='nanny'?'smile':'serious';base=task;
    change(task==='serious'?'smile':'serious');
    setTimeout(()=>{if(box.isConnected&&!box.querySelector('button:is(:hover,:focus-visible)'))change(task)},1650);
  }
}

export function openingId(path){
  return ({mihui:'mishu',smith:'smith',healer:'nanny',shop:'shopkeep',zhaowu:'zhaowu'})[String(path).match(/portrait_(\w+)\./)?.[1]];
}
export function tag(id,name,m,near){
  const p=npcPose(id,m);
  return name+(p.closed?' · '+timeLabel(p.open)+' 開門':near?' · '+p.label:'');
}
const cache=new Map();
function sprite(key){
  if(!cache.has(key)){
    if(typeof Image==='undefined')return;
    const img=new Image();
    img.src=url(key);cache.set(key,img);
  }
  const im=cache.get(key);
  return im.complete&&im.naturalWidth?im:null;
}
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>(1-Math.cos(clamp(x)*Math.PI))/2;
const rows={down:0,left:1,right:2,up:3};
const full=Math.PI*2;
// Inside this function the ground contact point is (0,0), one tile is 100 units.
export function drawNpc(c,id,walk,x,y,size,dir='down',ms=0,minute=540,talking=false){
  if(!cast[id]||size<=0)return null;
  const p=npcPose(id,minute),t=Math.floor(ms*30/1000)/30;
  const action=talking&&!p.closed?'idle':p.action;
  const h=({smith:130,nanny:124,shopkeep:125,mishu:119,g1n:113,g9n:119,poach:125})[id];
  const work=action==='work',eat=action==='eat',asleep=p.closed;
  const period=id==='smith'?1.68:id==='g1n'?2.1:3.5;
  const f=t%period/period;
  const hit=work&&f>=.46&&f<.83;
  const a=work?sprite(id+'-work'):eat?sprite(id+'-dine'):asleep?sprite(id+'-sleep'):null;
  const b=work?sprite(id+'-action'):asleep?sprite('door-sleep'):null;
  if(!walk&&(!a||asleep&&action!=='sleep'))return null;
  c.save();c.translate(x+size*.5,y+size*.94);c.scale(size/100,size/100);c.imageSmoothingEnabled=true;
  function paint(im,cx,cy,height,alpha=1){
    if(!im||alpha<=0)return;
    const w=height*im.naturalWidth/im.naturalHeight;
    c.save();c.globalAlpha*=clamp(alpha);c.drawImage(im,cx-w/2,cy-height,w,height);c.restore();
  }
  function line(x1,y1,x2,y2,color,w=2){
    c.beginPath();c.lineCap='round';c.strokeStyle=color;c.lineWidth=w;c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
  }
  function actor(d,dx,dy,step,alpha=1){
    if(!walk||alpha<=0)return;
    const cell=walk.naturalWidth/3,side=h*1.105;
    c.save();c.globalAlpha*=clamp(alpha);
    c.drawImage(walk,cell*step,(rows[d]||0)*cell,cell,cell,dx-side/2,dy-side*.95,side,side);
    c.restore();
  }
  if(asleep&&a){
    // Night is a cutaway at the same interaction tile. No hidden collision changes.
    let u=action==='lock'?p.progress:action==='bed'?1+p.progress:action==='wake'?2*(1-p.progress):2;
    const tuck=ease((u-1.27)/.47),door=ease(u*6)*(1-ease((u-.88)/.32));
    if(door&&b){
      c.save();c.globalAlpha*=door;
      c.fillStyle='#38201d';c.beginPath();c.arc(0,-86,40,Math.PI,full);c.lineTo(40,0);c.lineTo(-40,0);c.fill();
      const swing=.13+.87*ease((u-.23)/.38);
      c.translate(42,0);c.scale(swing,1);paint(b,-43,0,124);c.restore();
      if(u>.6){
        const lock=ease((u-.6)/.17);
        c.save();c.globalAlpha*=door*lock;c.translate(-23,-57);
        c.strokeStyle='#fff1b9';c.lineWidth=3;c.beginPath();c.arc(0,-5-4*(1-lock),7,Math.PI,full);c.stroke();
        c.fillStyle='#f4b84b';c.fillRect(-11,-5,22,15);line(0,0,0,5,'#603317',4);c.restore();
      }
    }
    const settled = tuck > .53;
    if(u>=1&&tuck>0){
      // Draw the blanket from the feet upward, replacing the head just as it meets the pillow.
      c.save();c.beginPath();c.rect(-45,settled?-125:-125*tuck,90,126);c.clip();
      paint(a,0,0,125);c.restore();
    }
    if(!settled){
      let walkTime=u<1?u:1.72-u,step=[0,1,0,2][Math.floor(Math.abs(walkTime)*12)%4];
      const dx=27*ease(u*3)*(1-ease((u-1)/.35));
      c.save();c.beginPath();c.rect(-80,-155,160,155-124*tuck);c.clip();
      actor(u<.48?'up':u<1.4?'left':'down',dx,Math.sin(u*12)*1.5+12*tuck,(u<.36||u>1)?step:0,1);
      c.restore();
    }
    if(tuck>.9){
      for(let i=0;i<2;i++){
        const q=(t*.39+i*.5)%1;
        c.save();c.globalAlpha*=Math.sin(q*Math.PI);c.font='bold '+(14+q*8)+'px serif';
        c.fillStyle='#ffefc6';c.strokeStyle='#503820';c.lineWidth=3;
        c.strokeText('z',24+12*q,-82-37*q);c.fillText('z',24+12*q,-82-37*q);c.restore();
      }
    }
  }else if(eat&&a){
    const sip=ease((f-.12)*3)*(1-ease((f-.57)*3)),height=h*.86;
    paint(a,0,0,height-3*sip);
    // Lift the near arm, bowl and hands together around their elbow line.
    c.save();c.beginPath();c.ellipse(0,-height*.43,21,11,0,0,full);c.clip();
    paint(a,0,-sip*4.2,height-3*sip);
    c.restore();
    for(let j=0;j<3;j++){
      let q=(t*.66+j/3)%1,dx=Math.sin(q*6+j)*4-5+j*5,dy=-height*.52-q*18;
      line(dx,dy,dx+Math.cos(t*4+j)*3,dy-5,'rgba(255,245,212,'+(.8*(1-q))+')',2);
    }
  }else if(work&&a){
    const down=ease((f-.35)/.14)*(1-ease((f-.75)/.19)),swing=id==='smith'?5:2.5;
    const active=hit&&b?b:a;
    c.save();c.rotate((id==='g1n'?1:-1)*.024*down);
    paint(active,0,0,h-swing*down+1.2*Math.sin(t*2.2));c.restore();
    if(id==='smith'&&hit){
      const age=(f-.46)/.37;
      for(let j=0;j<6;j++){
        const dx=(j-3)*13,dy=-(j%3+1)*14;
        const px=-15+age*dx,py=-34+age*dy+age*age*24;
        line(px,py,px+dx*.16,py+dy*.16,'rgba(255,223,101,'+(1-age)+')',2.6);
      }
    }else if(id==='nanny'){
      const q=(t*2)%1;line(-24-q*5,-39+q*11,-25-q*5,-36+q*11,'#bde9fb',2.5);
    }else if(id==='g9n'){
      const g=c.createRadialGradient(-20,-46,1,-20,-46,27+5*Math.sin(4*t));
      g.addColorStop(0,'#ffc85a8c');g.addColorStop(1,'#ffa11c00');c.fillStyle=g;c.fillRect(-56,-80,70,70);
    }else if(id==='mishu'&&!hit){
      const dx=Math.sin(t*12)*2;line(-9+dx,-49,-15+dx,-60,'#f7edc4',2);
    }
  }else actor(dir,0,-1.35*Math.sin(2.5*t),0);
  c.restore();
  return y+size*(.94-(asleep?130:eat?h*.86:h)/100);
}
