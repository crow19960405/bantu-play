import * as C45 from '../v45/creatures.mjs';
import './assets.mjs';
// Trial combat presentation. All inputs are read from the existing game.
// No new animation loop, timers, save access, network actions or battle rules.
const dim = (n,a=0,b=1)=>Math.min(b,Math.max(a,n));
const ease = n=>dim(n)**2*(3-2*dim(n));
const mix = (a,b,t)=>a+(b-a)*t;
const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
const font='Cubic11, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
const drawings=new Map(),stageFrames=new WeakMap();
C45.onArtChange(ids=>{for(const key of drawings.keys())if(ids.has(key.slice(0,3)))drawings.delete(key)});
let moduleSet;
function motions(){
 return moduleSet??=Promise.all([import('../world-studio/creature-motion.mjs'),import('../world-studio/creature-effects.mjs'),import('../companions/advanced-profiles.js'),import('../companions/rig.js')]).then(([motion,fx])=>({motion,fx,profiles:new Map(globalThis.BantuAdvanced.map(a=>[a.id,a]))}))
}
async function loadImage(source){
 const path=source.replace(/^\//,'');
 const url=globalThis.bantuAssetURL?await globalThis.bantuAssetURL(path):new URL('../'+path,import.meta.url).href;
 return new Promise((resolve,reject)=>{
   const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(Error(path));im.src=url
 })
}
function acquire(id,side){
 id=String(id).padStart(3,'0');
 const key=id+'-'+side;
 if(drawings.has(key))return drawings.get(key);
 if(drawings.size>=12)drawings.delete(drawings.keys().next().value);
 const slot={};drawings.set(key,slot);
 motions().then(async lib=>{
   const p=lib.profiles.get(id);
   if(!p)return;
   const art=await lib.motion.prepare(p,'idle',side?1:3,loadImage);
   Object.assign(slot,{art,lib})
 }).catch(()=>{slot.useOriginal=true});
 return slot
}
const icons={
 fight:'M5 17 17 5l4-1-1 4L8 20M4 13l7 7m-8 1 4-4M13 4l7 7',
 bag:'M8 6V4q4-3 8 0v2M5 9q0-3 3-3h8q3 0 3 3v10q0 2-2 2H7q-2 0-2-2ZM5 12h14m-9-2h4v5h-4Z',
 party:'M4 9q1-6 10-5l4 2m0-4v5h-5M20 15q-1 6-10 5l-4-2m0 4v-5h5M4 12h.1M20 12h.1',
 catch:'M4 18v-6a8 8 0 0 1 16 0v6M2 19h20M9 18q-1-9 3-14 4 5 3 14M4 12h16M10 4a2 2 0 1 1 4 0',
 run:'M3 9h5M1 13h5m-2 4h3m9-10 5 5-5 5m-6-5h10'
};
function icon(key){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 const path=document.createElementNS(svg.namespaceURI,'path');
 for(const [k,v] of Object.entries({viewBox:'0 0 24 24','aria-hidden':'true',width:24,height:24,fill:'none',stroke:'currentColor','stroke-width':'1.8','stroke-linecap':'round','stroke-linejoin':'round'}))svg.setAttribute(k,v);
 path.setAttribute('d',icons[key]);svg.append(path);return svg
}
function fold(children,title){
 const nodes=children.filter(Boolean);if(!nodes.length)return;
 const box=document.createElement('details'),head=document.createElement('summary');
 head.textContent=title;box.className='v44-notes';nodes[0].before(box);box.append(head,...nodes);return box
}
export function prepareControls(ui,mode,remote){
 const {stage,panel,canvas}=ui;
 const on=mode==='battle'||mode==='switch'||(mode==='online'&&remote?.you&&remote?.foe&&['choose','switch','end'].includes(remote.phase));
 stage.toggleAttribute('data-bantu-battle',!!on);
 if(!on){if(stageFrames.has(canvas))canvas.removeAttribute('aria-label');stageFrames.delete(canvas);return}
 const hud=stage.querySelector('.hud');if(hud)hud.scrollTop=0;
 panel.scrollTop=0;
 for(const b of panel.querySelectorAll('.cmdgrid button.cmd')){
   const k=Object.keys(icons).find(k=>b.classList.contains(k));
   if(!k||b.querySelector('svg'))continue;
   const label=b.firstChild;if(label?.nodeType===3)label.textContent=label.textContent.replace(/^◆\s*/,'');
   b.prepend(icon(k));
   if(b.disabled&&b.querySelector('small'))b.title=b.querySelector('small').textContent
 }
 const shell=panel.querySelector('.battleshell');
 if(shell){
   const grid=shell.querySelector('.cmdgrid'),details=shell.querySelector('.battlefocus');
   shell.prepend(grid);
   const passive=details.querySelector('.battlepassive');
   if(passive&&!passive.textContent.trim())passive.remove();
   const foldout=fold([...details.querySelectorAll('.battleline,.battlepassive')],'行動順序與最近結果');
   if(foldout)details.append(foldout);
 }
 for(const row of panel.querySelectorAll('.movecard')){
   const l=row.querySelector('.movestat');
   if(l)l.textContent=l.textContent.replace(/　次數不限$/,'')
 }
 const catchPanel=panel.querySelector('.catchmenu');
 if(catchPanel){
   const tools=document.createElement('div');tools.className='v44-tools';
   tools.append(...catchPanel.querySelectorAll(':scope > button'));
   catchPanel.prepend(tools);
   fold([catchPanel.querySelector('.catchpreview')],'查看成功率明細')
 }
 if(panel.querySelector('.switchrow')){
   const card=panel.querySelector('.battlefocus');
   if(card){panel.append(card);fold([card],'速度與最近結果')}
 }
 for(const el of panel.querySelectorAll(':scope > .catchnote')){
   const facts=[...el.children].slice(1);fold(facts,'查看收服提示')
 }
 // Preserve the original event listeners and pointer/keyboard order.
 if(panel.querySelector(':scope >.card')&&panel.querySelector('[data-act="battle-log-close"],[data-act="star-close"]'))panel.prepend(panel.querySelector('button'));
 if(panel.querySelector('[data-act="cage-ok"]')){
   const facts=panel.querySelectorAll(':scope>.card:not(.catchnote) p');
   fold([...facts].slice(1),'查看捕獲籠效果')
 }
 if(panel.querySelector('.movecard')){
   const back=panel.querySelector('[data-act="battle-main"]');if(back)back.setAttribute('aria-label','返回對戰選單')
 }
}
export function revealControl(ui,button){
 if(ui.stage.hasAttribute('data-bantu-battle')&&button)button.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
}
export const engaged=cv=>!!cv?.parentElement?.hasAttribute('data-bantu-battle');
export function fitCanvas(cv){
 const w=cv.clientWidth,h=cv.clientHeight;
 if(!w||!h)return;
 const d=Math.min(2,Math.max(1,globalThis.devicePixelRatio||1),2048/w);
 const x=Math.round(w*d),y=Math.round(h*d);
 if(cv.width!==x||cv.height!==y){cv.width=x;cv.height=y}
}
// Original plate coordinates, measured at the stone circles, lakeshore,
// rice field ledges, and upper mine platforms. Ground anchors are not pivots.
const marks={
 valley:[.281,.799,.734,.558],lake:[.215,.798,.732,.649],
 farm:[.259,.621,.783,.474],cave:[.317,.654,.731,.717],track:[.264,.584,.815,.319]
};
export function layout(cv,scene='valley'){
 const w=cv.width,h=cv.height,k=w/(cv.clientWidth||w),cssW=w/k,cssH=h/k;
 const tiny=cssH<232,narrow=cssW<570;
 const margin=(narrow||tiny?7:16)*k,cardW=Math.min(w/2-margin*1.55,(tiny?232:346)*k);
 const cardH=Math.min(h*.28,(tiny?46:narrow?60:77)*k);
 const top=margin+cardH;
 const plate=marks[scene]||marks.valley;
 const lower=scene==='track'||scene==='farm';
 // Crop sky and foreground first. Keep the painted landing spots in the
 // visible region even when a landscape phone provides little height.
 const high=Math.min(plate[1],plate[3]),low=Math.max(plate[1],plate[3]);
 const floor=h*.845,guard=top+Math.min((h-top)*.38,w*.286);
 const dh=Math.max(h,Math.min(w*9/16,h*1.58,(floor-guard)/(low-high)));
 const dw=dim(dh*16/9,w,w*(scene==='track'?1.085:1.18));
 const offset=dim(floor-low*dh,h-dh,Math.min(top*.97,Math.max(0,guard-high*dh)));
 const back={x:(w-dw)/2,y:offset,w:dw,h:dh};
 const coord=(x,y,side)=>{
   const base=back.y+back.h*y;
   const size=Math.min(w*(narrow?.365:.31),h*(side?(lower?.33:.415):.49),(base-top)*1.08);
   const mid=dim(back.x+back.w*x,size*.51+3,w-size*.51-3);
   return {x:mid,y:base-size*.4,foot:base,size}
 };
 const you=coord(plate[0],plate[1],false),foe=coord(plate[2],plate[3],true);
 return {w,h,k,margin,cardW,cardH,top,back,you,foe,narrow,tiny}
}
export function starAt(cv,x,y){
 const {w,margin:m,cardW:b,cardH:h}=layout(cv);
 if(y<m||y>m+h)return null;
 return x>=m&&x<=m+b?'you':x>=w-m-b&&x<=w-m?'foe':null
}
function box(c,x,y,w,h,r,fill,line,width=1){
 c.beginPath();c.roundRect(x,y,w,h,Math.min(r,w*.5,h*.5));c.fillStyle=fill;c.fill();
 if(line){c.strokeStyle=line;c.lineWidth=width;c.stroke()}
}
function text(c,s,x,y,size,color,align='left',limit=4000){
 c.textAlign=align;c.textBaseline='middle';c.font='600 '+size+'px '+font;
 c.fillStyle=color;c.fillText(s,x,y,limit)
}
function background(c,t,l,engine,now){
 const {w,h,back:b}=l,im=engine.image(t.backdrop);
 c.fillStyle=t.back||'#425540';c.fillRect(0,0,w,h);
 if(im?.width&&im?.height){
   if(b.y>0){c.fillStyle='#193228';c.fillRect(0,0,w,b.y+1)}
   c.drawImage(im,b.x,b.y,b.w,b.h);
 }
 const grad=c.createLinearGradient(0,0,0,h);
 grad.addColorStop(0,'#0d261fcc');grad.addColorStop(.26,'#11231538');grad.addColorStop(.56,'#83642700');grad.addColorStop(.91,'#17281708');grad.addColorStop(1,'#10261885');
 c.fillStyle=grad;c.fillRect(0,0,w,h);
 if(!now)return;
 c.save();const dark=t.scene==='track'||t.scene==='cave';
 for(let i=0;i<17;i++){
   const f=(now/(7300+430*i)+i*.618)%1;
   const x=w*((f*.29+i*.42)%1),y=h*(.94-.81*f);
   c.globalAlpha=(.16+.37*Math.sin(f*Math.PI))*(dark?.86:.6);
   c.fillStyle=dark?'#aae7ff':'#ffe28f';
   c.beginPath();c.arc(x,y,Math.max(.7,l.k*(.85+.55*Math.cos(i))),0,2*Math.PI);c.fill()
 }
 c.restore()
}
function meter(c,a,l,side,hpLabel){
 if(!a)return;
 const {margin:m,w,cardW:b,cardH:h,k,narrow,tiny}=l;
 const x=side?w-m-b:m,y=m,pad=Math.min(14*k,b*.048);
 const ink=side?'#fff5d9':'#2b3b2d',sub=side?'#ffe19c':'#795025',small=narrow||tiny;
 c.save();c.shadowColor='#15291f88';c.shadowBlur=6*k;c.shadowOffsetY=2*k;
 box(c,x,y,b,h,Math.min(14*k,h*.19),side?'#173d35f3':'#fff5dbf5',a.focus?'#ffdf88':'#bb9858',k*1.7);
 c.shadowColor='transparent';
 const hp=dim(a.hp/Math.max(a.max,1)),left=x+pad,right=x+b-pad;
 const title=Math.min(small?14*k:19*k,h*.27),mini=Math.min(small?12*k:15*k,h*.226);
 const lvl='Lv.'+a.level;
 text(c,a.name,left,y+h*.25,title,ink,'left',b*.58);
 text(c,lvl,right,y+h*.25,mini,sub,'right',b*.27);
 const stars='★'.repeat(dim(a.stars??1,1,3)),status=({burn:'灼傷',poison:'中毒',chill:'冰寒'})[a.status]||'';
 const subtitle=[stars,a.typeName,status].filter(Boolean).join(' ');
 text(c,subtitle,left,y+h*.565,mini,sub,'left',b*(small?.47:.49));
 const amount=Math.max(0,Math.round(a.hp))+'/'+a.max;
 text(c,(small?'':(hpLabel||'生命')+' ')+amount,right,y+h*.565,mini,hp<=.23?side?'#ffbb94':'#ae391f':ink,'right',b*.42);
 const track=y+h*.746,bar=Math.max(3*k,h*.101);
 box(c,left,track,b-pad*2,bar,bar/2,side?'#102c28':'#b8b390');
 if(hp>.0001)box(c,left,track,(b-pad*2)*hp,bar,bar/2,hp>.5?'#4aad73':hp>.23?'#e1aa3d':'#d6533f');
 if(!side&&a.expNext>0){
   const progress=dim((a.shownExp??a.exp??0)/a.expNext);
   c.fillStyle='#a2aeab';c.fillRect(left,y+h*.9,b-pad*2,1.6*k);
   c.fillStyle='#488ead';c.fillRect(left,y+h*.9,(b-pad*2)*progress,1.6*k)
 }
 c.restore()
}
function phaseProgress(fx){
 if(!fx)return 0;
 if(!fx.span44)return fx.t;
 const q=dim(fx.t*560/Math.max(1,fx.span44));
 return ({windup:.30*q,travel:.30+.38*q,hitstop:.68+.045*q,impact:.725+.275*q})[fx.phase]??fx.t
}
function displayActor(c,a,side,t,l,engine,now,actionT){
 if(!a||a.show===false)return;
 const base=side?l.foe:l.you,target=side?l.you:l.foe;
 const {art,lib}=acquire(a.speciesId,side),fx=t.moveFx,dir=side?-1:1;
 const active=now&&fx?.side===side,hit=now&&t.hitFlash?.side===side;
 const melee=active&&['dive','pounce'].includes(fx.style);
 const charge=active?ease(actionT/.19)*(1-ease((actionT-.22)/.15)):0;
 const punch=active?ease((actionT-.28)/.39)*(1-ease((actionT-.73)/.27)):0;
 const recoil=hit?1-t.hitFlash.t:0;
 const travel=melee?punch*dim(1-(base.size+target.size)*.33/Math.max(1,Math.abs(target.x-base.x)),.48,.83):0;
 const flight=art?.p.gait==='飛行';
 const size=base.size*(flight?.956:1)*dim((art?.size?.height??1)**.098,.83,1.03);
 const arc=melee?Math.sin(punch*Math.PI)*(fx.style==='dive'?.24:.16):0;
 const pose=a.pose||{},faint=a.fainted&&a.alpha!==undefined;
 const px=mix(base.x,target.x,travel)+dir*size*((melee?0:.068)*punch-.063*charge-.063*recoil);
 const py=mix(base.foot,target.foot,travel);
 const y=py-size*(arc+.064*recoil)+(faint?(1-a.alpha)*size*.13:0);
 const alpha=dim(a.alpha??1);
 c.save();c.translate(px,py);c.globalAlpha=alpha;
 const rx=size*(.36-arc*.35),ry=rx*.205;
 const shadow=c.createRadialGradient(0,0,1,0,0,rx);shadow.addColorStop(0,'#0b1918a5');shadow.addColorStop(.52,'#13241469');shadow.addColorStop(1,'#13241400');
 c.save();c.scale(1,ry/rx);c.fillStyle=shadow;c.fillRect(-rx,-rx,2*rx,2*rx);c.restore();
 if(t.scene==='lake'&&side)for(let i=0;i<2;i++){
   const u=(i*.5+now/1470)%1;
   c.strokeStyle='rgba(237,255,254,'+(.74*(1-u))+')';c.lineWidth=l.k;
   c.beginPath();c.ellipse(0,0,rx*(.64+u),ry*(.7+u),0,0,Math.PI*2);c.stroke()
 }
 c.translate(0,y-py);
 c.rotate(dir*(.076*punch-.073*charge-.10*recoil)+(now?dim(pose.rot??0,-.3,.3)*.38:0));
 c.scale(1+.058*charge-.033*punch,1-.088*charge+.035*punch-(faint?(1-alpha)*.32:0));
 if(art){
   const moving=melee&&travel>.033;
   const mode=hit?'hurt':moving&&!flight?'run':'idle';
   const phase=hit?t.hitFlash.t:moving&&mode==='run'?actionT*1.9%1:(now/3200+side*.27)%1;
   const scale=size/(flight?301:333);
   c.scale(scale,scale);c.translate(-256,-363);c.scale(512/l.w,448/l.h);
   if(active&&lib.motion.specialActor(art))lib.motion.renderCombat(c,art,actionT,{skill:fx.name44===art.p.skill.name||fx.kind==='buff'});
   else lib.motion.render(c,{...art,act:mode},phase,{transparent:true,fx:false})
 }else engine.fallback(c,a.spec,a.imageUrl,0,-size*.44,size,!side,undefined,alpha);
 c.restore();
 return {x:px,y:y-size*.398,art,lib}
}
function message(c,s,l){
 if(!s)return;
 const n=Math.min(l.k*(l.narrow?14:18),l.h*.07);
 c.font='600 '+n+'px '+font;
 const w=Math.min(l.w*.94,c.measureText(s).width+2*n),h=n*1.76;
 box(c,(l.w-w)/2,l.h-h-4*l.k,w,h,h*.48,'#132e29e8','#edca7f',l.k);
 text(c,s,l.w*.5,l.h-h*.5-4*l.k,n,'#fff4d0','center',w-n)
}
function centered(c,l,boxW,boxH,midY,fn){
 const z=Math.min(l.w*.96/boxW,l.h*.95/boxH);
 c.save();c.translate(l.w*.5,l.h*.5);c.scale(z,z);c.translate(-640,-midY);fn();c.restore()
}
function cage(c,t,l,engine){
 const scale=Math.min(l.foe.size/207,l.w/550);
 // Reuse the game's original catcher and cage. The stage transform keeps
 // the nets aligned with this scene's actual opponent, including on mobile.
 const inv=p=>({x:p.x/scale,y:p.y/scale});
 c.save();c.scale(scale,scale);
 const phase=t.cage.phase;
 engine.cage(c,{...t,cage:{...t.cage,phase:phase==='fail'?'hold':phase==='success'?'hold':phase}},{
   portrait:true,foe:inv(l.foe),you:inv({...l.you,y:l.you.foot-28*scale})
 });
 c.restore();
 if(phase==='fail')message(c,t.cage.reason||'差一點就罩住了！',l);
 if(phase==='success')message(c,'收服成功！',l)
}
export function drawBattle(c,t,engine){
 const cv=c.canvas;
 if(!engaged(cv))return false;
 const l=layout(cv,t.scene),{w,h,k}=l;
 if(w<10||h<10)return false;
 const fx=t.moveFx,now=reduced?.matches||fx?.reduced44?0:t.timeMs||0;
 const full=now&&engine.effects(t.fxMode??'標準特效');
 const u=phaseProgress(fx);
 c.save();
 try{
   c.imageSmoothingEnabled=true;
   background(c,t,l,engine,full?now:0);
   // Physical attacks use actual leg cycles and return to the starting pad.
   const p=[];
   c.save();
   const shake=full?Math.min((t.fx?.shake??0)*k,4*k):0;
   c.translate(Math.sin(now*.038)*shake,Math.cos(now*.042)*shake*.4);
   for(const side of fx?.side===1?[0,1]:[1,0])p[side]=displayActor(c,side?t.foe:t.you,side,t,l,engine,now,u);
   if(fx&&full&&p[0]&&p[1]){
     const a=p[fx.side],b=fx.kind==='buff'?a:p[1-fx.side];
     const mult=Math.min(l.you.size,l.foe.size)/154,local=pt=>({x:pt.x/mult,y:pt.y/mult});
     c.save();c.scale(mult,mult);
     const source=local(a),dest=local(b);
     const signature=a.art&&a.lib.motion.specialActor(a.art)&&fx.name44===a.art.p.skill.name;
     if(signature)a.lib.fx.cast(c,a.art.p,u,[source.x,source.y],[dest.x,dest.y]);
     else engine.moves(c,{...fx,t:u},source,dest);
     if(!signature&&a.art&&fx.kind!=='buff'&&u>.59&&u<.965){
       // Keep the move's elemental trail and land a single species-specific
       // crest on impact. Do not attach a false second target to buff moves.
       const {p:profile}=a.art,{timing,cast}=a.lib.fx,hit=timing(profile).hit;
       const pulse=u<.68?mix(hit-.04,hit,(u-.59)/.09):mix(hit,.957,(u-.68)/.285);
       c.globalAlpha=.78;
       cast(c,profile,pulse,[dest.x,dest.y],[dest.x,dest.y])
     }
     c.restore()
   }
   if(t.cage)cage(c,t,l,engine);
   c.restore();
   meter(c,t.you,l,0,t.hpLabel);meter(c,t.foe,l,1,t.hpLabel);
   for(const item of t.floats||[]){
     const loc=item.side?l.foe:l.you;
     const value=(item.tag?item.tag+' ':'')+'−'+item.amount;
     c.save();c.globalAlpha=dim(1-item.age/1.15);
     c.shadowColor='#281909';c.shadowBlur=4*k;
     const n=Math.min(h*.10,k*(l.narrow?24:34)),x=loc.x+(item.side?-1:1)*loc.size*.32,y=Math.max(l.top+n*.6,loc.y-loc.size*.21-(now?item.age*.22*loc.size:0));
     c.strokeStyle='#583417';c.lineWidth=3*k;c.textAlign='center';c.textBaseline='middle';c.font='600 '+n+'px '+font;
     c.strokeText(value,x,y,w*.37);text(c,value,x,y,n,'#fff6c3','center',w*.37);c.restore()
   }
   if(t.rhythm)centered(c,l,964,324,438,()=>engine.rhythm(c,t.rhythm));
   else if(t.levelUp)centered(c,l,538,331,320,()=>engine.level(c,t.levelUp));
   else if(t.evolve)centered(c,l,660,570,338,()=>engine.evolve(c,t.evolve));
   else if(!t.cage)message(c,t.banner||(fx?.name44&&u<.98?fx.name44:''),l);
   if(t.fade>.01){c.fillStyle='rgba(22,36,29,'+Math.min(.72,t.fade)+')';c.fillRect(0,0,w,h)}
   const info=[t.you,t.foe].map(a=>a?a.name+' '+Math.max(0,Math.round(a.hp))+'/'+a.max:'').join(' · ');
   if(stageFrames.get(cv)!==info){
     stageFrames.set(cv,info);cv.setAttribute('aria-label',info)
   }
   return true
 }finally{c.restore()}
}
