import {drawCel51} from '../v51/cels.mjs';
// NPC data, props and four-way art adapted directly from the management centre.
import {bootMark,stepAt,weight,guideCoat,guideReach,changeHeading,turnSeconds} from '../v52/npc-motion.mjs';
import {brushArm,routineFrame,routineProp,routineDuration} from './routines.mjs';
import {HEIGHT,FOOT,stature,peopleCm} from '../v49/measure.mjs';
import {media} from './data.mjs';
import {cleanSprite} from './edge.mjs';
import {heightStep,altitude,HEIGHT_DIRS as DIRS} from './runtime.mjs';
import {portraitURL,cast,npcPose,timeLabel} from '../v44/npc.mjs';
const key=(p,w)=>p.y*w+p.x;
// Source of NPC routine decisions for map logic and the action inspector.
// Existing authored routes remain authoritative. Geometry is never edited here.
export const npcActions=[
 ['idle','待機與呼吸'],['walk','行走'],['run','奔跑'],['work','職業動作'],['greet','招呼'],['talk','交談'],['focus','專注'],['happy','開心'],['surprise','驚訝'],['sad','失落'],['hurt','受擊'],['eat','用餐'],['rest','喝茶小憩'],['sleep','睡眠']
];
const cycles={idle:4,walk:1,run:2/3,work:2,greet:2,talk:2,focus:2,happy:1.5,surprise:1.5,sad:3,hurt:1,eat:3,rest:4,sleep:4};
export const npcDuration=action=>action==='turn'?turnSeconds:cycles[action]??2;
export const directions=['南','西','北','東'];
// Ids belong to the map catalog. A profession's activity, anchored prop and lines
// belong together. In particular, the furnace and the repoussé artist differ.
const rows=[
 [96,'曦原村民','晾曬織品','沿著花樣繡線','摺好待洗的布巾','繡繃與衣料','這塊布繡的是晨露鎮第一朵春花。','穿針時別急，針腳齊了，花瓣才圓。','沿溪走到木橋，就看得到一排曬布架。'],
 [97,'曦原鐵匠','生火暖爐','鍛打鐵胚','淬火收錘','砧座與鐵胚','叮、叮！你也聽得出來哪塊鐵胚最紮實嗎？','要等鐵胚燒得像朝霞，再落錘。','礦洞裡潮氣重，出發前記得檢查燈芯。'],
 [98,'雜貨商','陳列生鮮','挑揀蔬果','清點餘貨','蔬果籃','這籃蘋果是今早從青丘坡送來的。','果皮碰傷的先挑起來，晚上熬成果醬。','廣場旁有長椅，找個蔭涼處歇腳吧。'],
 [99,'育幼師','換上潔淨被單','輕搖育幼籃','安撫幼伴','育幼籃','小聲點，牠剛剛才睡著呢。','牠的耳朵動了，聽見熟悉的聲音了。','帶著萌伴走走，牠也會漸漸認得回家的路。'],
 [100,'蒼瀾船員','檢查纜索','挽繩繫纜','收帆入港','繫纜樁','海風轉了，今晚港裡一定很熱鬧。','繩圈繞好，還要留一段活頭，潮水才拉不斷。','碼頭邊的石階溼滑，別跑太快。'],
 [101,'凜峰牧人','打開牧欄','照料小羊','清點羊群','牧場小羊','這隻小羊認得我的腳步，聽見就搖鈴。','梳毛要順著長勢，遇見結就慢慢理。','高原午後有霧，先記好沿路的旗子。'],
 [102,'燼岩爐工','整理爐灰','添炭控火','封爐保溫','銅製炭爐','看這團火，最亮的地方就在風口旁。','火星飛得太高，就得把風門關小些。','從爐邊往外走，先等眼睛適應暮色。'],
 [103,'王都學士','翻查藏書','研讀古籍','歸還卷冊','古籍與書架','同一條河，在三幅古地圖上有三個名字。','先比對山峰和河口，才能知道古人畫的是哪裡。','想找更細的路線，可以到冒險者公會問問。'],
 [124,'曦原農夫','巡視水渠','分揀穀粒','束麥入倉','麥穗與穀盤','稻穗愈沉，頭就垂得愈低。','風一吹，輕的穀殼就從盤邊飛走了。','田埂比水渠窄，一次讓一位旅人走。'],
 [125,'曦原照護員','準備早膳','調拌穀粥','清洗餐具','穀粥與木匙','這碗粥要再放一會兒，不能燙著小傢伙。','把粥搗細，餵一小口，等牠慢慢嚥下。','幼伴怕生，讓牠先聞聞你的手。'],
 [126,'蒼瀾漁夫','查看潮線','修補漁網','晾網分筐','補網架','有時撈起的全是海藻，還得慢慢解開。','先用細線繞住破口，再補一個方結。','潮水退時，淺灘邊最容易看到小生物。'],
 [127,'蒼瀾花商','剪去枯葉','照料花苗','收攏花束','海岸花箱','春天的風把海藍色花粉都送到這兒來了。','要澆在根旁，花瓣才不會被水壓傷。','早上經過花市，能聞到一點檸檬香。'],
 [128,'凜峰嚮導','檢查登山繩','校正石堆路標','記錄風向','石堆與風旗','石堆上的小旗子指著避風的山口。','旗子受潮就會纏住，我得重新綁好。','遇見濃霧，回到剛才看得清楚的岔路口。'],
 [129,'凜峰藥草師','揀選葉片','研磨藥草','分裝香草','石臼與藥草','閉上眼睛，你聞得出哪一片是薄荷嗎？','先把葉脈挑出來，再慢慢磨成細末。','山坡上的植物長得慢，要留幾株給明年。'],
 [130,'燼岩細工師','整理銅片','敲花鑲嵌','擦亮銅環','金工桌','這枚小銅環上的花紋，來自熔岩冷卻的裂線。','每一下只敲一點點，才不會讓銅片變形。','集市鐘響之後，常有旅人拿著舊飾品來修。'],
 [131,'燼岩石匠','選看石紋','雕刻石花','清掃石屑','雕花石座','石頭裡本來就有花，我只是把多餘的地方削掉。','順著紋路一層一層來，花瓣就不會缺角。','石門上的刻痕，記著每年雨水漲到哪裡。'],
 [132,'東瀾商旅','核對貨單','秤量貨品','封箱結帳','商用天平','船一入港，地上全是搬貨的腳印。','指針回到正中間，兩邊的分量才一樣。','出遠門前，先看看港口的公告。'],
 [133,'霧環探險者','查看羅盤','繪製島嶼地圖','標記營地','島圖與羅盤','霧裡的海岸線，每次看都像是新的地方。','先畫看得見的礁岩，退潮後再補上小徑。','繫在石頭上的布條能幫你找到回程的路。'],
 [134,'王畿學士','整理訪錄','謄寫卷軸','收筆封卷','筆墨與卷軸','昨天記下的名字，今天都成了旅途故事。','紙墨還沒乾，先把下一張紙壓平。','廣場的告示每天都有新消息。'],
 [135,'王畿守衛','早班巡查','檢視崗哨','點燈交班','守望燈','日安，沿著大路走就能到達廣場。','我在檢查燈油，天黑後行人才看得清台階。','夜裡若是迷了路，往亮著燈的哨所走。'],
 [183,'冒險者公會接待員','更新委託板','接待與登記','整理委託簿','櫃檯與登記簿','歡迎回來，今天的旅程順利嗎？','把委託記在簿子上，才能和歸來的旅人一一核對。','準備出發時，先去情報室看看新的地圖吧。']
];
export const professions=rows.map(([id,name,dawn,work,dusk,prop,welcome,method,tip])=>Object.freeze({id,name,dawn,work,dusk,prop,welcome,method,tip}));
const byID=new Map(professions.map(p=>[p.id,p]));
export function profileFor(id){return byID.get(+id)??professions[0]}
export const hours={dawn:6,day:10,dusk:18,night:22};
const closedFor=action=>['lock','bed','sleep','wake'].includes(action);
const normalize=h=>typeof h==='string'&&Object.hasOwn(hours,h)?hours[h]:Number.isFinite(+h)?((+h%24)+24)%24:10;
export function scheduleFor(id){
 const p=profileFor(id);
 if(p.id===135)return [[0,5,'work','夜班巡查'],[5,7+40/60,'greet',p.dawn],[7+40/60,7+50/60,'lock','關門上閂'],[7+50/60,8,'bed','上床就寢'],[8,9+50/60,'sleep','交班補眠'],[9+50/60,10,'wake','起床開門'],[10,12,'work',p.work],[12,13,'eat','輪班午餐'],[13,17,'rest','值勤間休息'],[17,20,'work',p.dusk],[20,24,'work','夜班巡查']];
 return [[0,4+50/60,'sleep','夜間休息'],[4+50/60,5,'wake','起床開門'],[5,8,'work',p.dawn],[8,12,'work',p.work],[12,13,'eat','享用午餐'],[13,16,'work',p.work],[16,17,'rest','午後茶歇'],[17,19,'work',p.dusk],[19,20+40/60,'eat','晚餐與閒談'],[20+40/60,20+50/60,'lock','關門上閂'],[20+50/60,21,'bed','上床就寢'],[21,24,'sleep','夜間休息']];
}
export function lifeFor(id,hour='day'){
 const p=profileFor(id),h=(normalize(hour)+1e-9)%24,[start,end,action,activity]=scheduleFor(p.id).find(([a,b])=>a<=h&&h<b);
 const phase=h<5||h>=21?'night':h<8?'dawn':h>=17?'dusk':'day';
 const text=closedFor(action)?'正在休息，等醒來再打招呼吧。': action==='rest'?'忙了一陣子，坐下喝杯茶吧。': action==='eat'?'剛好是用餐時間，你也吃點東西吧！':p.id===135&&phase==='night'?'夜深了。跟著燈火走，前面就是崗哨。':phase==='dawn'?'早安！'+p.welcome:phase==='dusk'?'傍晚好，我正要'+p.dusk+'。':p.welcome;
 return {id:p.id,phase,hour:h,start,end,action,activity,closed:closedFor(action),opens:p.id===135?10:5,progress:(h-start)/(end-start),dialogue:text,emotion:action==='work'?'focus':action==='eat'?'happy':'calm',active:action==='work'||action==='greet',prop:action==='work'?p.prop:action==='eat'?'野餐提籃':action==='sleep'?'毛毯與睡墊':'茶杯'};
}

/* NPC life renderer. Regions are authored in a 256px orthographic registration
 * space. Dedicated walks stay with the original art. Props use isolated WebP
 * silhouettes and load only for the current occupation. No game-state writes. */
const paintRig=(()=>{
'use strict';
const ids=[96,97,98,99,100,101,102,103,124,125,126,127,128,129,130,131,132,133,134,135,183],dedicated=new Set([97,99,183]);
const cycles={idle:4,walk:1,run:2/3,work:2,greet:2,talk:2,focus:2,happy:1.5,surprise:1.5,sad:3,hurt:1,eat:3,rest:4,sleep:4};
const face={96:[122,141,47],97:[125,139,30],98:[118,137,42],99:[123,143,50],100:[122,138,45],101:[121,137,31],102:[117,134,45],103:[125,138,34],124:[115,134,46],125:[126,144,39],126:[125,140,28],127:[120,138,46],128:[126,143,32],129:[123,141,38],130:[117,136,49],131:[123,137,29],132:[122,139,44],133:[125,142,38],134:[127,143,34],135:[131,149,45],183:[113,141,56]};
const TAU=2*Math.PI, cache=new WeakMap(),props=new Map(),waits=new Map(),duration=a=>cycles[a]||2;
const propFor=(action,id)=>action==='work'?id:action==='eat'?'meal':action==='rest'?'tea':action==='sleep'?'bed':null;
const propURL=id=>'npc/props/'+id+'.webp';
function ensureProp(key){
 if(!key||props.has(key)||typeof Image==='undefined')return Promise.resolve(props.get(key));
 if(!waits.has(key))waits.set(key,fetchArt(propURL(key)).then(im=>{if(im)props.set(key,im);else waits.delete(key);return im}));
 return waits.get(key);
}
function canvas(){const c=document.createElement('canvas');c.width=c.height=256;return c}
function layer(im,flip){
 if(cache.has(im))return cache.get(im);
 const base=canvas(),w=256*im.width/im.height,ctx=base.getContext('2d');
 if(flip){ctx.translate(256,0);ctx.scale(-1,1)}
 ctx.drawImage(im,(256-w)*.5,0,w,256);
 const bytes=ctx.getImageData(0,0,256,256).data;
 let l=256,r=0,t=256,b=0;
 for(let y=0;y<256;y++)for(let p=0;p<256;p++)if(bytes[4*(256*y+p)+3]>115){l=Math.min(l,p);r=Math.max(r,p);t=Math.min(t,y);b=Math.max(b,y)}
 if(b<t)return null;
 const a={base,l,r,t,b,hip:Math.round(b-(b-t)*.205),mid:128,frames:new Map()};
 // The ankle rarely lies at the centre of a walking sprite. Use the
 // dominant run through the stocking, ignoring slender staffs and shadows.
 let run=0,longest=0;
 a.ankle=128;
 for(let x=64;x<192;x++){
  if(bytes[4*(256*(b-16)+x)+3]>110)run++;else run=0;
  if(run>longest){longest=run;a.ankle=x-(run-1)*.5}
 }
 cache.set(im,a);return a;
}
function dot(c,x,y,r,color){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=color;c.fill()}
function stroke(c,x,y,u,v,w,color){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.lineCap='round';c.strokeStyle=color;c.stroke()}
function star(c,x,y,r,col){c.beginPath();c.moveTo(x,y-r);c.lineTo(x+r*.24,y-r*.22);c.lineTo(x+r,y);c.lineTo(x+r*.24,y+r*.2);c.lineTo(x,y+r);c.lineTo(x-r*.25,y+r*.22);c.lineTo(x-r,y);c.lineTo(x-r*.25,y-r*.21);c.closePath();c.fillStyle=col;c.fill()}
const clamp=v=>Math.min(1,Math.max(0,v));
const smooth=v=>{const a=clamp(v);return a*a*(3-2*a)};
function pose(action,id,u,d){
 const q=u*TAU,w=Math.sin(q),cos=Math.cos(q),side=d===1?-1:d===3?1:0;
 const strike=[97,130,131].includes(id),care=[99,101,125].includes(id),gather=[96,98,124,126,127].includes(id),read=[103,132,133,134,183].includes(id);
 const impact=smooth((u-.32)/.17)*(1-smooth((u-.51)/.42)),pulse=Math.sin(Math.PI*u)**2;
 let bend=0,nod=.009*w,bob=.65*(1-cos),tilt=0,squash=0,expression='neutral',motion=false;
 if(action==='idle'){
  const pace=(id%7)*.26;
  // Asymmetric weight shift, first a glance and then a small head turn.
  const glance=smooth((u-.28)/.1)*(1-smooth((u-.52)/.19));
  nod=.024*Math.sin(q+pace)+.052*glance*(side||(id%2?1:-1))-.012*Math.sin(2*q);
  tilt=.016*Math.sin(q+pace)+.007*Math.sin(2*q-.3);
  squash=.012*(1-cos);bob=1.3*(1-cos)+.72*w
 }
 switch(action){
 case 'walk':case 'run':motion=true;bob=(action==='run'?5:3)*w*w;tilt=side*(action==='run'?.06:.023)+w*.014;nod=-.018*w-.021*Math.sin(2*q+.33);squash=(action==='run'?.029:.014)*w*w;break;
 case 'work':{
  if(strike){bend=impact;tilt=(side||1)*(.13*bend-.018*pulse);nod=.06*bend;bob=1.8*(1-cos);squash=.043*bend}
  else if(care){tilt=.033*w;nod=.045*Math.sin(q-.4);squash=.018*pulse}
  else if(gather){bend=Math.sin(q)**2;tilt=(side||-1)*.054*bend;nod=-.048*bend;squash=.027*bend}
  else if(read){tilt=(side||1)*.021*pulse;nod=.053*w;squash=.013*pulse}
  else {tilt=(side||1)*.038*w;nod=.031*cos;squash=.016*pulse}
  break}
 case 'greet':tilt=(side||1)*.065*pulse;nod=.095*pulse+.018*w;squash=.053*pulse;expression='smile';break;
 case 'talk':nod=.033*Math.sin(2*q);tilt=.012*w;bob=1.1*(1-Math.cos(2*q));expression='speak';break;
 case 'focus':nod=(side||1)*(.08*pulse+.017*w);squash=.024*pulse;tilt=(side||1)*.029*pulse;break;
 case 'happy':tilt=.028*w;bob=6*Math.pow(Math.sin(q),4);nod=-.03*w;expression='smile';break;
 case 'surprise':bob=6*Math.exp(-(((u-.28)*8)**2));tilt=-(side||1)*.063*pulse;nod=-.08*pulse;expression='gasp';break;
 case 'hurt':case 'attack':case 'skill':tilt=-(side||1)*.078*Math.sin(q)*pulse;squash=.05*pulse;bob=2*pulse;expression='squint';break;
 case 'sad':nod=.065+.036*w;squash=.035+.018*pulse;expression='quiet';break;
 case 'doze':nod=.012*w;expression='closed';break;
 case 'sleep':tilt=.04+.012*w;squash=.14+.019*pulse;nod=.14+.02*w;expression='closed';break;
 case 'eat':nod=-.05*Math.sin(2*q);squash=.026*Math.sin(q)**2;expression='speak';break;
 case 'rest':nod=.065*pulse;squash=.045+.018*pulse;expression='quiet';break;
 }
 // The head leads the shoulders; individual work accents arrive before contact.
 const effort=Math.sin(q+.24*(id%7))*pulse;
 if(action==='work'){nod+=.032*effort;tilt+=.019*effort*(side||1);bob+=.94*effort}
 else if(!motion){nod+=.013*effort;tilt+=.009*effort;bob+=.63*effort}
 const p={bend,nod,bob,tilt,squash,expression,motion,side,impact,pulse,q,w,cos};
 weight(p,id,action,u);return p;
}
// V47. Front wrist, sleeve palette, profile eye and weight transfer are keyed
// against the actual watercolor sheets in their 256 unit registration space.
const vocation={
96:[136,134,'#8b8245','#ecd595',110,43],97:[143,92,'#735139','#daa672',113,31],
98:[137,122,'#aa5743','#efcea6',119,42],99:[139,142,'#777345','#fae1ac',117,51],
100:[117,121,'#394c68','#c9b37e',111,46],101:[178,148,'#706b47','#dfccaa',115,34],
102:[102,121,'#77442f','#dd903b',111,47],103:[165,98,'#355465','#cfaa67',114,35],
124:[129,123,'#96733f','#e8b970',110,43],125:[134,106,'#ac694d','#f5d49c',114,41],
126:[115,110,'#475060','#dfb473',114,31],127:[132,131,'#43667b','#d8b992',116,43],
128:[117,120,'#60583f','#cdb182',113,34],129:[145,129,'#727187','#efe4cb',113,38],
130:[122,120,'#8c4d37','#ce914d',110,49],131:[119,108,'#79553e','#be915b',113,31],
132:[119,115,'#39496b','#e1aa60',114,44],133:[166,95,'#676049','#c6ac79',111,40],
134:[119,85,'#82587b','#dfbb83',115,34],135:[184,119,'#9a7444','#f2d590',111,44],
183:[170,158,'#5f593d','#e6cea6',106,56]};
const reverseWest=[127,128,129,130,131,132,135];
function curve(c,x,y,b,h,X,Y,w,col){
 c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(b,h,X,Y);c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.stroke()
}
// Front eyes and lip, west eye and lip, east eye and lip. Each view was
// measured separately on the centred 256-unit source, including the seven
// west plates that are stored facing east. A profile is not a mirrored front.
const features={
 96:[123,47,140,47,132,57,106,47,103,56,149,46,152,56],
 97:[124,30,138,30,131,39,124,29,119,40,127,30,132,40],
 98:[120,41,139,41,129,52,114,41,110,52,137,41,141,52],
 99:[123,50,143,49,134,59,113,48,109,59,144,44,150,55],
 100:[122,46,138,45,131,55,108,46,104,56,146,45,150,55],
 101:[123,32,137,32,130,42,110,33,107,43,139,33,143,43],
 102:[118,44,134,44,126,55,104,44,102,55,148,43,151,55],
 103:[125,33,140,33,132,44,114,33,111,43,140,33,143,43],
 124:[114,45,133,45,124,56,110,42,106,54,146,42,149,54],
 125:[125,39,143,39,134,50,115,39,112,50,141,38,144,50],
 126:[123,29,138,29,131,40,113,29,108,40,133,29,138,40],
 127:[120,46,138,46,129,57,117,44,113,55,136,42,140,55],
 128:[127,33,143,33,135,43,106,33,103,44,150,31,154,43],
 129:[122,38,140,38,131,49,113,37,109,49,136,37,140,49],
 130:[117,49,136,49,127,59,104,48,101,59,153,48,156,59],
 131:[123,28,137,28,130,38,120,28,115,39,127,28,132,39],
 132:[122,44,138,42,132,53,109,43,104,51,144,42,149,51],
 133:[124,37,142,37,133,49,107,37,103,49,150,37,154,49],
 134:[128,33,143,33,136,45,120,33,116,45,133,33,137,45],
 135:[135,45,150,45,142,55,108,43,104,55,149,43,153,55],
 183:[114,56,140,56,127,71,108,54,103,70,150,54,153,70]
};
// The three dedicated walk cycles have their own changing head registration.
// Only eyes move independently during a stride, so lips use the base artwork.
const walkEyes={
 97:[[125,29,140,29,118,30,137,29],[122,33,138,33,122,34,142,33],[125,33,141,33,119,34,142,33]],
 99:[[123,48,141,48,112,48,146,43],[121,54,140,53,120,52,144,50],[124,53,143,52,120,51,139,50]],
 183:[[118,56,143,56,112,55,141,55],[114,56,140,56,110,55,151,55]]
};
function landmarks(id,d,frame=0,normalised=false){
 const f=features[id]||features[96],walk=walkEyes[id]?.[frame-1];
 if(d!==1&&d!==3)return {eyes:[[walk?.[0]??f[0],walk?.[1]??f[1]],[walk?.[2]??f[2],walk?.[3]??f[3]]],lip:[f[4],f[5]]};
 const k=d===1?6:10,j=d===1?4:6,orient=x=>normalised&&d===1?256-x:x;
 return {eyes:[[orient(walk?.[j]??f[k]),walk?.[j+1]??f[k+1]]],lip:[orient(f[k+2]),f[k+3]]}
}
function faceMotion(c,id,d,action,u,p){
 if(d===2)return;
 const [l,r]=face[id]||face[96],side=p.side;
 const {eyes,lip:[mid,lipY]}=landmarks(id,p.sourceDir??d,p.plate,p.sourceDir===1);
 const w=Math.max(3.1,(r-l)*.224),beard=[97,101,102,126,130,131].includes(id);
 const closed=p.shut|| (p.expression==='closed'?1:p.expression==='squint'||p.expression==='quiet'?smooth(p.pulse*1.6):smooth(1-Math.abs(u-(.29+(id%9)*.052))*(action==='idle'?28:16)));
 const joy=p.expression==='smile'?p.pulse:0,focus=action==='work'||action==='focus'?p.pulse:0;
 c.save();c.globalCompositeOperation='source-atop';
 for(const [x,y] of eyes){
  const s=x<128?-1:1,blush=.12+joy*.42;
  c.globalAlpha=blush;curve(c,x+s*2,y+w,x+s*3,y+w+1,x+s*5,y+w-.5,2.2,'#d45236');
  if(![103,134,98].includes(id)){
   const high=y-w-1-p.pulse*(p.expression==='gasp'?3:0)+focus;
   c.globalAlpha=.45;curve(c,x-s*w,high+focus,x,high-1.7-joy,x+s*w*.86,high,.9,'#6d4328');
   c.globalAlpha=closed;
   if(closed>.01){
    c.fillStyle=beard?'#e4aa7d':'#f2c398';c.beginPath();c.ellipse(x,y,w,w,0,0,TAU);c.fill();
    curve(c,x-w*.85,y,x,y+w*(.7-joy),x+w*.87,y-.25,1.5,'#603724')
   }
   c.globalAlpha=.72*(1-closed);dot(c,x-.8+.65*p.w+(action==='idle'?p.nod*13:0),y-w*.26+.65*focus,.85,'#fff2cf')
  }
 }
 if(side&&id!==98){
  const smile=joy*1.8,open=p.expression==='speak'?Math.sin(2*p.q+.4)**2:p.expression==='gasp'?p.pulse:0;
  const x=mid,yy=lipY;
  c.globalAlpha=.7;
  if(open>.07){
   c.fillStyle='#71352b';c.beginPath();c.ellipse(x,yy,2,.55+2*open,.05,0,TAU);c.fill()
  }
  if(joy||p.expression==='quiet')curve(c,x-side*3,yy-smile,x-side,yy+smile,x,yy,1,'#a25c42')
 }
 if(!side&&id!==98){
  const yy=lipY,open=p.expression==='gasp'?p.pulse:p.expression==='speak'?Math.sin(p.q*2+.38*Math.sin(p.q))**2:0;
  c.globalAlpha=beard?.66:.83;
  if(open>.1){c.beginPath();c.ellipse(mid,yy,2.55,.55+2*open,0,0,TAU);c.fillStyle='#74392b';c.fill()}
  if(joy||p.expression==='quiet')curve(c,mid-3,yy,mid,yy+2.6*joy-p.pulse*.85,mid+3,yy,1.15,'#a05140')
 }
 c.restore()
}
function tailoring(c,id,d,action,u,p){
 const [x,y,cloth,gold]=vocation[id]||vocation[96],side=p.side;
 const breath=Math.sin(p.q+.21*(id%7)),wind=p.motion?p.w*4:breath*1.9,effort=action==='work'?p.pulse:0;
 c.save();c.globalCompositeOperation='source-atop';
 for(const sign of [-1,1]){
  const r=128+sign*(side?16:26),f=wind*sign;
  for(let i=0;i<3;i++){
   const h=147+15*i+f-3*effort;
   c.globalAlpha=.19;curve(c,r-sign*11,h+3,r+f,h+1,r+sign*11+f,h+9+f,2.8,'#422419');
   c.globalAlpha=.25;curve(c,r-sign*9,h+1,r+f,h-.6,r+sign*8+f,h+4+f,1.4,gold)
  }
 }
 if(!d&&action==='work'){
  const gloved=[101,102,128,130,131,133,135].includes(id);
  const skin=gloved?cloth:'#eabc8f',s=x<128?-1:1;
  const mx=x+s*3.3*p.w,my=y-5*effort;
  c.globalAlpha=.74;curve(c,x+s*7,y-10,x+s*10,my-3,mx+s*4,my,7,cloth);
  curve(c,x+s*3,y-7,x+s*6,my-3,mx+s*4,my,1.6,gold);
  for(let f=0;f<3;f++){
   const py=my+f*2.4,reach=4+Math.sin(p.q+f*.39);
   curve(c,mx+s*3,py,mx,py-1,mx-s*reach,py+1,3,'#73452b');
   curve(c,mx+s*3,py-.6,mx,py-1,mx-s*reach,py+.3,2,skin)
  }
 }
 c.restore()
}
// Side-facing originals often contain ONE visible boot. Restore the whole
// silhouette on both legs instead of splitting that boot at x=128. The sole
// stays flat during support; the ankle peels away on the returning leg.
function profileStride(c,a,id,p,run){
 const long=[96,98,103,125,127,129,133,134,135].includes(id);
 const sign=p.side,reach=run?37:long?27:32;
 const {top,center,left,width}=bootMark(id,sign);
 const knee=Math.min(a.b-42,top-3);
 if(id===135){const edge=sign<0?83:161;c.drawImage(a.base,edge,a.hip-7,12,256-a.hip,edge,a.hip-7,12,256-a.hip)}
 for(const leg of [-1,1]){
  // While weight is on this foot its world position advances only with
  // the ground. The free foot clears the floor, passes, and decelerates.
  const {travel:phase,lift,roll,knee:drive}=stepAt(p.q/TAU,leg,run);
  const ankle=128+sign*phase*reach,ay=a.b-12-lift;
  const joint=128+sign*(phase*reach*.58+drive),jy=knee-lift*.38;
  // The joint, outline and cuff disappear beneath the original hem.
  const dark=id===183;
  for(const [width,col] of [[23,dark?'#312227':'#543626'],[19,dark?'#533b36':long?'#977055':'#825438']]){
   stroke(c,128,a.hip-6,joint,jy,width,col);
   stroke(c,joint,jy,ankle,ay-3,width-2,col)
  }
  curve(c,joint-4,jy,joint-4,jy+4,ankle-5,ay-5,2,dark?'#7a5846':'#d4ae7b');
  c.save();
  c.translate(ankle,ay);c.rotate(roll*sign);c.translate(-center,-a.b+12);
  const shift=sign*(phase*reach*.48-drive*.45);
  c.translate(center,a.b-12);c.transform(1,0,shift/Math.max(15,a.b-top),1,0,0);c.translate(-center,12-a.b);
  if(id===97&&sign===-1){
   // On this profile the other boot touches the toe. Follow the painted
   // contour instead of duplicating the strip of the second ankle.
   c.beginPath();c.moveTo(133,top);c.lineTo(132,230);c.lineTo(122,238);
   c.lineTo(122,256);c.lineTo(170,256);c.lineTo(170,top);c.closePath();c.clip()
  }
  c.drawImage(a.base,left,top,width,256-top,left,top,width,256-top);
  if(leg<0){c.globalCompositeOperation='source-atop';c.fillStyle='#30171343';c.fillRect(left,top,width,256-top)}
  c.restore()
 }
 // Restore uncut skirt, belt and trouser creases. Only the cloth sways.
 c.save();c.translate(128+(p.hem||0)*.54,a.hip-p.bob*.65);c.rotate(.011*(p.hem||0));c.translate(-128,-a.hip);
 c.drawImage(a.base,0,a.hip-8,256,top-a.hip+9,0,a.hip-8,256,top-a.hip+9);c.restore()
}
function guideArm(c,src,d,p,far){
 const g=guideReach(p,d,far),side=!!p.side;
 const palette={id:183,side,image:src,cloth:'#655f3b',trim:'#be9359',skin:far?'#be8869':'#f2be99',neck:79};
 brushArm(c,palette,g.sx,g.sy,g.x,g.y,side?p.side:1,p.q,{open:g.open,turn:g.turn,elbow:[g.ex,g.ey]})
}
function drawBody(c,a,id,d,action,u,p){
 const src=a.base,guide=id===183&&(action==='idle'||action==='greet'||p.motion);
 if(guide)a={...a,base:guideCoat(src,d)};
 const hip=a.hip,mid=a.mid,neck=(face[id]?.[2]||44)+24;
 c.save();
 if(p.motion&&p.side)profileStride(c,a,id,p,action==='run');
 else if(p.motion){
  for(let leg=0;leg<2;leg++){
   const l=leg?mid:0,r=leg?256:mid,px=mid+(leg?13:-13);
   const foot=stepAt(u,leg?1:-1,action==='run');
   const phase=foot.travel,lift=foot.lift;
   const dx=phase*1.8,depth=phase*(d===2?-1:1);
   // Plant the supporting boot. The shin flexes relative to its own knee,
   // while the trailing ankle rolls toward the ground before the next contact.
   const swing=-(p.side||.35)*phase*(action==='run'?.29:.18),k=hip+22;
   c.save();c.translate(px+dx*.45,hip-p.bob);c.rotate(swing);c.translate(-px,-hip);
   c.drawImage(a.base,l,hip-4,r-l,32,l,hip-4,r-l,32);
   c.translate(px,k);c.rotate(-swing*.32+(p.side||.26)*lift*.031);
   c.scale(1,1+(p.bob-lift-Math.max(0,depth)*5)/Math.max(22,a.b-k));c.translate(-px,-k);
   const toe=Math.max(0,lift-1)*.022*(p.side||.21),ankle=a.b-14;
   c.drawImage(a.base,l,k-4,r-l,ankle-k+7,l,k-4,r-l,ankle-k+7);
   c.translate(px,ankle);c.rotate(toe);c.translate(-px,-ankle);
   c.drawImage(a.base,l,ankle-3,r-l,259-ankle,l,ankle-3,r-l,259-ankle);c.restore();
  }
 }else c.drawImage(a.base,0,hip-3,256,259-hip,0,hip-3,256,259-hip);
 if(guide&&p.side&&p.motion)guideArm(c,src,d,p,true);
 const shift=p.shift??Math.sin(p.q+(id%5)*.23)*(p.motion?3.2:action==='work'?1.85:1.95);
 c.translate(mid+shift,hip-p.bob);c.rotate(p.tilt);c.scale(1,1-p.squash);c.translate(-mid,-hip);
 // Shoulder leads the ribcage. Overlapping garment slices preserve
 // apron ties, carried baskets and fitted cuffs through the weight shift.
 const ribs=neck+Math.round((hip-neck)*.50);
 const breath=p.motion?(p.side||1)*p.w*2.5:1.5*Math.sin(p.q-.63);
 c.save();
 // The belt stays with the pelvis. Fabric lags shoulder rotation.
 const bias=(p.hem||0)/(hip-ribs);
 c.transform(1,0,bias*.68,1,-bias*.68*ribs,0);
 c.drawImage(a.base,0,ribs-3,256,hip-ribs+9,0,ribs-3,256,hip-ribs+9);
 c.restore();
 c.drawImage(a.base,0,neck-4,256,ribs-neck+8,breath*.55,neck-4-breath*.74,256,ribs-neck+8+breath*.74);
 tailoring(c,id,d,action,u,p);
 c.save();c.translate(mid+breath*.55,neck-breath*.74);c.rotate(p.nod);c.translate(-mid,-neck);c.drawImage(a.base,0,0,256,neck+3,0,0,256,neck+3);faceMotion(c,id,d,action,u,p);c.restore();
 if(guide)guideArm(c,src,d,p,false);c.restore();
}
function cues(c,act,dir,p,u){
 const x=dir===1?58:192,y=44-6*p.pulse,r=6+3*p.pulse;c.save();c.globalAlpha=Math.min(1,p.pulse*3);
 if(act==='happy'||act==='greet'){star(c,x,y,r,'#b77828');star(c,x,y,r*.77,'#fff4b2');star(c,x-10,y-10,r*.45,'#fff6cf')}
 if(act==='surprise'){stroke(c,x,y-9,x,y+4,6,'#6e4529');stroke(c,x,y-9,x,y+4,3,'#ffcb55');dot(c,x,y+11,3,'#734126')}
 if(act==='sad'||act==='hurt')for(let i=-1;i<2;i++)stroke(c,x+i*5,y+i*3,x+i*5-2,y+i*3+10,2.4,'#597692');
 if(act==='talk'){for(let i=-1;i<2;i++)dot(c,x+i*8,y-Math.sin(p.q*2+i)*2,2.8,'#f8ebac')}
 if(act==='sleep'){const z=1+u*.2;c.translate(x,y);c.rotate(-.22);c.scale(z,z);for(let i=0;i<2;i++){c.beginPath();c.moveTo(0,0);c.lineTo(9,0);c.lineTo(0,9);c.lineTo(9,9);c.lineJoin='round';c.strokeStyle='#495d66';c.lineWidth=2.6;c.stroke();c.translate(12,-9);c.scale(.72,.72)}}
 c.restore();
}
function steam(c,x,y,u,ink){for(let i=0;i<3;i++){let t=(u+i/3)%1;c.save();c.globalAlpha=Math.sin(t*Math.PI)*.66;c.beginPath();c.moveTo(x+3*i,y-t*28);c.bezierCurveTo(x+12,y-t*30-5,x-8,y-t*32-8,x+4*i,y-t*32-14);c.lineWidth=2.7;c.strokeStyle=ink;c.stroke();c.restore()}}
function prop(c,im,id,d,act,u,p){
 if(!im)return;
 const side=d===1?-1:1,front=d!==2;
 const w=act==='sleep'?142:act==='rest'?40:act==='eat'?78:({97:96,99:112,102:90,103:98,126:104,127:103,130:106,131:108,135:119,183:138}[id]||87);
 const pt=act==='sleep'?126:act==='rest'?128+side*36:act==='eat'?128+side*50:128+side*(d===2?55:d===0?(id===183?2:37):Math.min(67,118-w*.5));
 const x=Math.max(w*.5+7,Math.min(249-w*.5,pt));
 const y=act==='rest'?169-p.pulse*23:act==='sleep'?254:front?250:222;
 let angle=act==='work'?(id===99?.055*p.w:id===132?.02*p.w:0):act==='rest'?-.1*p.pulse:0;
 c.save();c.translate(x,y);c.rotate(angle);c.drawImage(im,-w/2,-w,w,w);
 if(act==='rest'||act==='eat'||act==='work'&&id===125)steam(c,-3,-w*.7,u,'#fff7dc');
 if(act==='work'){
  const top=-w*.8,offset=d===1?1:-1;
  if(id===97||id===131||id===130){
   const px=offset*14,ty=top+6,targetX=px-offset*7;
   // The hammer's head travels around its handle, landing at the anvil surface.
   c.save();c.translate(px,ty-14);c.scale(offset,1);c.rotate(-.5+1.7*(1-p.impact));
   stroke(c,-1,0,-17,7,5,'#67462d');stroke(c,-1,-1,-17,6,2,'#cd9855');stroke(c,-20,0,-14,14,10,'#473c38');stroke(c,-21,-1,-16,12,6,'#a8a49a');stroke(c,-23,-2,-19,7,2,'#f6e2b6');c.restore();
   const t=(u-.45)/.39;if(t>=0&&t<1){for(let i=0;i<8;i++){const angle=TAU*(i/16+.5);c.globalAlpha=1-t;const xx=targetX+Math.cos(angle)*t*41,yy=ty+Math.sin(angle)*t*41+t*t*16;dot(c,xx,yy,2*(1-t)+.5,id===131?'#e7d8bc':'#ffcf60')}}}
  else if(id===102||id===135){let g=c.createRadialGradient(-5,-w*.56,1,-5,-w*.56,42);g.addColorStop(0,'#ffc664a0');g.addColorStop(1,'#ffae3000');c.globalAlpha=.64+.18*Math.cos(3*p.q);c.fillStyle=g;c.fillRect(-50,-w*.56-45,90,90);if(id===102)for(let i=0;i<5;i++){let f=(u+i/5)%1;dot(c,Math.sin(f*10+i)*16,-w*.65-46*f,1.7-f,'#ffdb75')}}
  else if(id===127||id===124||id===98){for(let i=0;i<6;i++){const t=(u+i/6)%1;c.globalAlpha=Math.sin(t*Math.PI);dot(c,Math.sin(6*t+i)*17+2,top+32*t*t-15,1.8,id===127?'#c7eaff':'#f6d578')}}
  else if(id===96||id===100||id===126){c.beginPath();c.moveTo(-22,top+24);c.quadraticCurveTo(3,top-14*p.w,15+9*p.w,top-9*p.pulse);c.strokeStyle=id===96?'#aa4c2e':'#f2ce8b';c.lineWidth=id===96?1.5:2.8;c.stroke()}
  else if(id===125||id===129){stroke(c,p.w*10,top+14,-15*p.w,top-13,6,'#714933');stroke(c,p.w*10,top+13,-15*p.w,top-15,3,'#e4bc87')}
  else if([103,133,134,183].includes(id)){let tx=(id===183?-6:-15)+12*p.w,ty=id===183?-w*.57:top+24;stroke(c,tx,ty,tx+8,ty-20,2.2,'#67452f');stroke(c,tx+6,ty-13,tx+11,ty-23,4,'#fff1c8')}
  else if(id===99||id===101){c.globalAlpha=p.pulse;star(c,-10,top-3*p.pulse,5,'#fff8b3');star(c,9,top-12*p.pulse,4,'#ffd786')}
  else {c.globalAlpha=p.pulse;star(c,9*p.w,top+4,7,'#fff0a8')}
 }
 c.restore();
}
function draw(im,time,action='walk',dir=0,id=0){
 if(!im?.width||!im?.height||typeof document==='undefined')return im;
 const role=+id||+(im.src?.match(/(?:npc[-/])(\d+)-[0-3]-\d+\.webp/)?.[1])||96;
 const a=layer(im,+dir===1&&reverseWest.includes(role));if(!a)return im;
 const d=+dir||0,cycle=duration(action),steps=Math.max(96,Math.round(144*cycle)),f=((Math.floor(time*steps/cycle+.00001)%steps)+steps)%steps,u=f/steps,key=propFor(action,role),item=props.get(key);
 if(key&&!item)ensureProp(key);
 const code=[role,d,action,f,item?1:0].join('-');
 if(a.frames.has(code))return a.frames.get(code);
 const oldest=a.frames.size>=2?a.frames.keys().next().value:null;
 const out=oldest?a.frames.get(oldest):canvas(),ctx=out.getContext('2d'),p=pose(action,role,u,d);
 if(oldest){a.frames.delete(oldest);ctx.clearRect(0,0,256,256)}
 if(d===2&&action==='work')prop(ctx,item,role,d,action,u,p);
 drawBody(ctx,a,role,d,action,u,p);
 if(d!==2||action!=='work')prop(ctx,item,role,d,action,u,p);
 cues(ctx,action,d,p,u);

 a.frames.set(code,out);return out;
}
return {ids,dedicated,draw,duration,propFor,propURL,ensureProp,vocation,tailoring,faceMotion,landmarks,pose,registerProp:(key,im)=>props.set(key,im)};
})();

export function buildPatrols(map,blocked){
 const w=map.w,h=map.h,reserved=new Set();
 for(const p of [...(map.portals||[]),...(map.world?.exits||[]),...(map.world?.secrets||[]),...(map.world?.spawn?[map.world.spawn]:[]),...(map.interior?.spawn?[map.interior.spawn]:[]),...(map.interior?.exit?[map.interior.exit]:[])])reserved.add(key(p,w));
 for(const n of map.npcs||[])reserved.add(key(n,w));
 const safe=p=>p.x>=0&&p.y>=0&&p.x<w&&p.y<h&&!blocked[key(p,w)]&&!reserved.has(key(p,w));
 const result=[];
 for(const n of map.npcs||[]){
  if(!paintRig.ids.includes(n.assetId))continue;
  const origin={x:n.x,y:n.y},path=[origin],local=new Set([key(origin,w)]);
  // Keep a short, collision-checked, mutually exclusive preview route near the NPC anchor.
  const heading=(origin.x*7+origin.y*3+n.assetId)%4;
  const delta=map.interior?[[n.x<map.interior.spawn.x?-1:1,0],[0,-1]]:[...DIRS.slice(heading),...DIRS.slice(0,heading)];
  for(let step=0;step<(n.id==="mishu"?0:map.interior?1:3);step++){
   const at=path.at(-1),options=delta.map(([dx,dy])=>({x:at.x+dx,y:at.y+dy})).filter(p=>safe(p)&&heightStep(map,at.x,at.y,p.x,p.y)&&!local.has(key(p,w)));
   if(!options.length)break;
   const preferred=options.find(p=>step>0&&p.x-at.x===at.x-path[path.length-2].x&&p.y-at.y===at.y-path[path.length-2].y)||options[0];
   path.push(preferred);local.add(key(preferred,w));
  }
  path.slice(1).forEach(p=>reserved.add(key(p,w)));
  result.push({id:n.id,assetId:n.assetId,anchor:origin,path,initialDirection:(map.objects||[]).find(o=>o.id===n.assetId&&o.x===n.x&&o.y===n.y)?.d??0});
 }
 return result;
}
function facing(a,b,prior){let dx=b.x-a.x,dy=b.y-a.y;return dx<0?1:dx>0?3:dy<0?2:dy>0?0:prior}

const paintings=new Map(),cached=new Map();
function fetchArt(path) {
 if(cached.has(path))return cached.get(path);
 if(typeof Image==='undefined')return Promise.resolve(null);
 const result=Promise.resolve().then(()=>media(path)).then(async src=>{
   if(!src)return null;
   const im=new Image();
   im.decoding='async';im.src=src;await im.decode();
   if(!im.width||!im.height)throw Error('empty resident art');
   let sprite=im;try{sprite=cleanSprite(im)||im}catch{/* use original when pixel reads are blocked */}
   paintings.set(path,sprite);return sprite;
 }).catch(()=>null);
 cached.set(path,result);return result;
}
const actorFile=(id,d,f=0)=>'npc/'+id+'-'+d+'-'+f+'.webp';
function imageOf(id,d,f=0){
 const file=actorFile(id,d,f);
 if(!paintings.has(file))fetchArt(file);
 return paintings.get(file);
}
// Used by the village room preview. It runs on its own clock and never mutates
// a save. Prefetching all four headings avoids a flash at a doorway turn.
export async function prepareResident(id){
 const art=[];
 for(let d=0;d<4;d++){
  const count=paintRig.dedicated.has(id)?(id===183?3:4):1;
  for(let f=0;f<count;f++)art.push(fetchArt(actorFile(id,d,f)));
 }
 const result=await Promise.all([...art,paintRig.ensureProp(id),paintRig.ensureProp('meal')]);
 return result.every(Boolean)
}
const turnPlates=new WeakMap();
export function poseImage(id,d,action,t,fromDir=(d+3)%4){
 if(action==='turn'){
  const ref=imageOf(id,d)||imageOf(id,fromDir)||imageOf(id,0);if(!ref)return;
  let plate=turnPlates.get(ref);
  if(!plate){plate=document.createElement('canvas');plate.width=plate.height=256;turnPlates.set(ref,plate)}
  const c=plate.getContext('2d');c.clearRect(0,0,256,256);c.save();
  const face=changeHeading(c,t,fromDir,d),base=imageOf(id,face)||ref;
  c.drawImage(paintRig.draw(base,t,'idle',face,id),0,0,256,256);c.restore();return plate
 }
 const im=imageOf(id,d);
 if(!im)return imageOf(id,0);
 // Continuous gait uses one registered costume. Avoid switching to freshly
 // loaded contact plates mid-step, which moved the eyes and hands abruptly.
 const frames=null;
 const key=routineProp(action,id),path=key?'npc/props/'+key+'.webp':null;
 if(key&&!paintings.has(path))paintRig.ensureProp(key);
 return routineFrame({base:im,frames,role:id,dir:d,action,tool:paintings.get(path)},t,paintRig)
}
const storyDir={down:0,left:1,up:2,right:3};
// Measured crown-to-sole heights. The adult traveller stands 1.44 tiles
// high; stature and costume, rather than the art's transparent padding, set scale.
export const residentCentimetres=Object.freeze(Object.fromEntries(professions.map(({id})=>[id,peopleCm[id]])));
export function residentCm(n){
 const base=residentCentimetres[n.assetId]??170;
 // A repeat resident keeps one stature on every patrol and in every pose.
 return base+(n.peer?[0,-3,4,-5,2,1,-2,5,-4,3][n.peer%10]:0)
}
function drawResidentCel(c,id,d,action,time,x,feet,height){
 const cycle=routineDuration(action)??npcDuration(action);
 const u=((time%cycle)+cycle)%cycle/cycle;
 return drawCel51(c,'npc',id,action,d,u,x,feet,height)
}
export const residentHeight=Object.freeze(Object.fromEntries(Object.entries(residentCentimetres).map(([id,cm])=>[id,stature(cm)])));
const neckLine={96:65,97:55,98:63,99:67,100:65,101:52,102:63,103:56,124:64,125:62,126:52,127:65,128:57,129:63,130:67,131:52,132:68,133:57,134:56,135:68,183:79};
const registration=new WeakMap();
function actorBounds(ref){
 if(!ref)return {top:6,sole:248};
 if(registration.has(ref))return registration.get(ref);
 const c=document.createElement('canvas');c.width=c.height=256;
 const w=256*ref.width/ref.height,ctx=c.getContext('2d');
 ctx.drawImage(ref,128-w/2,0,w,256);
 const bytes=ctx.getImageData(0,0,256,256).data;
 let top=256,sole=0;
 for(let y=0;y<256;y++){
  let row=0;
  for(let x=0;x<256;x++)if(bytes[(y*256+x)*4+3]>110)row++;
  if(row>3){top=Math.min(top,y);sole=y+1}
 }
 const value=sole>top?{top,sole}:{top:5,sole:249};
 registration.set(ref,value);return value
}
// Register the skull and coat separately, with both boots on the same world
// baseline as the traveller. A foot lifted during a stride remains in motion.
export function paintResident(c,img,role,dir,action,x,feet,height){
 const ref=imageOf(role,dir)||imageOf(role,0);
 const {top,sole}=actorBounds(ref);
 const moving=action==='walk'||action==='run';
 const ay=moving?6+top*248/256:top;
 const by=moving?6+sole*248/256:sole;
 const neck=neckLine[role]||65;
 const seam=moving?6+neck*248/256:neck;
 const portion=Math.max(.27,Math.min(.312,(seam-ay)/(by-ay)*.61+.3*.39));
 const body=height*(1-portion)/(by-seam);
 const skull=height*portion/(seam-ay);
 const y=feet-height*(1-portion);
 const w=img.width,h=img.height,z=seam/256*h;
 // Whole source width remains continuous across the neck. In particular
 // a held spear or curled hair must not split at the skull's side boundary.
 c.drawImage(img,0,z-1,w,h-z+1,x-128*body,y-body,256*body,(257-seam)*body);
 c.drawImage(img,0,0,w,z+1,x-128*body,y-seam*skull,256*body,(seam+1)*skull)
}
export function streetPose(id,action,clock,ordinal){
 if(action!=='eat'&&action!=='rest')return action;
 // The map shows passers-by with hand food or tea. Tables belong indoors.
 const slot=Math.floor((clock+ordinal*3.83+id*.923)/4.7)%6;
 if(id===97||id===183)return (slot===1||slot===5)?'idle':slot===3?'focus':action==='eat'?'snack':'sip';
 return ['idle','focus',action==='eat'?'snack':'sip','talk','idle','greet'][slot]
}
function paintBody(ctx,img,x,y,h){
 if(!img)return;
 const w=h*img.width/img.height;
 ctx.drawImage(img,x-w*.5,y-h,w,h);
}
// The original game controls quest and business state. Night scenes retain
// the original V44 lock times and associated story triggers.
export function storyActor(c,id,x,y,size,dir,ms,minute,talking){
 const asset=cast[id]?.[4];if(!asset||!size)return;
 const pose=npcPose(id,minute??540);
 if(pose.closed)return;
 const d=storyDir[dir]??0;
 const action=talking?'talk':streetPose(asset,pose.action,ms/1000,0);
 const h=size*(residentHeight[asset]??HEIGHT);
 const bottom=y+size*FOOT;
 if(drawResidentCel(c,asset,d,action,ms/1000,x+size*.5,bottom,h))return bottom-h;
 const im=poseImage(asset,d,action,ms/1000);
 if(!im)return;
 c.save();c.imageSmoothingEnabled=true;paintResident(c,im,asset,d,action,x+size*.5,bottom,h);c.restore();
 return bottom-h;
}

const townRole={97:'smith',98:'shopkeep',99:'nanny',124:'g1n',135:'g9n',183:'mishu'};
const service={97:'前往鑄造台',98:'前往雜貨店',99:'拜訪育幼師'};
const dirTo=(a,b,dir)=>Math.abs(b.x-a.x)>Math.abs(b.y-a.y)?b.x<a.x?1:3:b.y===a.y?dir:b.y<a.y?2:0;
const distance=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
const atPoint=(a,b)=>!!a&&!!b&&a.x===b.x&&a.y===b.y;
const profileName=n=>n.id==='mishu'?'新手嚮導・米穗':n.name&&!['居民','地方居民','市集商人'].includes(n.name)?n.name:n.role&&!['居民','地方居民','市集商人'].includes(n.role)?n.role:profileFor(n.assetId).name;
const guideFor=(m,blocked)=>{
 if(m.world?.id!=='W01'||!m.world.spawn||m.npcs?.some(n=>n.assetId===183))return null;
 const p=m.world.spawn;
 for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const x=p.x+dx,y=p.y+dy;
  if(heightStep(m,p.x,p.y,x,y)&&!blocked[y*m.w+x]&&!(m.portals||[]).some(n=>n.x===x&&n.y===y))return {id:'mishu',assetId:183,x,y,role:'新手嚮導・米穗'};
 }
 return null;
};
// The opening time and the resident inside the room share the same schedule.
// Map templates sometimes use the same interior for several houses.
const roomHost={I01:96,I02:97,I03:98,I04:99,I05:103,I06:96};
export function businessHours(mapId,minute=540){
 const id=typeof mapId==='string'?mapId:mapId?.interior?.id??mapId?.id;
 return lifeFor(roomHost[id]??96,minute/60)
}
function roomResidents(map,blocked,location){
 const room=map.interior,at=room.spawn;
 const role=roomHost[room.id];
 const roster=map.npcs?.length?map.npcs:role?[{id:room.id+'-host',assetId:role}]:[];
 const chosen=new Set(),queue=[{...at,cost:0}],visited=new Set([key(at,map.w)]);
 // Show the host on the walkable side of the counter, a few steps from
 // the visitor. Preserve the centre aisle, the door and all furniture.
 for(const cell of queue){
  if(cell.cost>=6)continue;
  for(const [dx,dy] of DIRS){
   const p={x:cell.x+dx,y:cell.y+dy,cost:cell.cost+1};
   const k=key(p,map.w);
   if(visited.has(k)||p.x<=0||p.y<=0||p.x>=map.w-1||p.y>=map.h-1||blocked[k]||atPoint(p,room.exit)||!heightStep(map,cell.x,cell.y,p.x,p.y))continue;
   visited.add(k);queue.push(p)
  }
 }
 const score=p=>3*Math.abs(p.y-at.y+1)+Math.abs(Math.abs(p.x-at.x)-1)+p.cost*.14+(p.x>at.x?0:.1);
 const positions=queue.filter(p=>p.y<at.y&&p.x!==at.x).sort((a,b)=>score(a)-score(b));
 return roster.map(n=>{
  const point=positions.find(p=>!chosen.has(key(p,map.w)))||n;
  chosen.add(key(point,map.w));
  const title=room.id==='I06'?'磨坊管理人':room.id==='I01'?'屋主':profileFor(n.assetId).name;
  const place=String(location?.doorName||'').trim().slice(0,18);
  return {...n,name:(place?place+'・':'')+title,x:point.x,y:point.y};
 })
}
// A short walk to the nearest door, stopping one tile away. Never move through
// the doorway, a neighbour's destination, a fence, or a change in elevation.
function routeHome(map,blocked,plan,reserved){
 const {anchor}=plan,doors=(map.portals||[]).filter(d=>distance(anchor,d)<=9);
 if(!doors.length)return [anchor];
 const queue=[[anchor]],seen=new Set([key(anchor,map.w)]);
 for(const route of queue){
  const at=route.at(-1);
  if(doors.some(d=>distance(at,d)===1&&heightStep(map,at.x,at.y,d.x,d.y)))return route;
  if(route.length>9)continue;
  for(const [dx,dy] of DIRS){
   const p={x:at.x+dx,y:at.y+dy},k=key(p,map.w);
   if(seen.has(k)||reserved.has(k)||blocked[k]||p.x<0||p.y<0||p.x>=map.w||p.y>=map.h||!heightStep(map,at.x,at.y,p.x,p.y))continue;
   seen.add(k);queue.push([...route,p])
  }
 }
 return [anchor]
}
function initResidents(map,blocked,location,minute){
 const guide=guideFor(map,blocked),inside=!!map.interior;
 const npcs=(inside?roomResidents(map,blocked,location):guide?[...map.npcs,guide]:map.npcs||[]).filter(n=>paintRig.ids.includes(n.assetId));
 const plans=buildPatrols({...map,npcs},blocked);
 const groups=new Map(),reserved=new Set();
 for(const p of [...(map.portals||[]),...(map.world?.exits||[]),...(map.world?.secrets||[]),map.world?.spawn,...plans.flatMap(a=>a.path)])if(p)reserved.add(key(p,map.w));
 return plans.map((plan,i)=>{
  const n=npcs[i],peer=groups.get(n.assetId)||0,seed=(n.x*37+n.y*89+i*71)%127;
  groups.set(n.assetId,peer+1);
  const home=inside?[plan.anchor]:routeHome(map,blocked,plan,reserved);
  for(const p of home)reserved.add(key(p,map.w));
  const status=lifeFor(n.assetId,minute/60),hidden=!inside&&status.closed;
  return {...plan,inside,hidden,home,peer,seed,ordinal:i,x:n.x,y:n.y,role:profileName(n),story:townRole[n.assetId],index:0,sign:1,wait:1.6+(seed%18)*.27,step:null,d:plan.initialDirection,rx:n.x,ry:n.y,t:seed*.137,action:status.action,activity:status.activity,status,clock:seed*.137,greeting:0,opacity:hidden?0:1};
 })
}
function resetPosition(n,point){
 n.x=n.rx=point.x;n.y=n.ry=point.y;n.index=0;n.step=null;n.turn=0;n.sign=1
}
function simulate(n,dt,hour,player){
 if(n.trainer52){n.clock+=dt;n.d=distance(n,player)<=4?dirTo(n,player,n.d):0;n.action=distance(n,player)<4?'greet':'idle';return}
 const life=n.status=lifeFor(n.assetId,hour),nearby=distance(n,player)<=1;
 const guard=n.assetId===135,until=(guard?7+40/60:20+40/60)-life.hour;
 const returning=!n.inside&&until>0&&until<(15+n.seed%9)/60;
 const old=n.action;
 n.t+=dt;
 // A closed home is occupied inside, not represented by a dummy on the
 // street. Doorways remain traversable. A new arrival during the night
 // sees no stranded workers or inactive collision boxes.
 if(!n.inside&&life.closed){
  n.hidden=true;n.opacity=0;n.action=life.action;n.activity=life.activity;n.visibleAction=null;
  resetPosition(n,n.anchor);n.commute=false;n.greeting=0;n.watching=false;return
 }
 if(n.inside&&life.closed){
  // Opening the room from a different clock phase must not leave someone
  // walking with a bed. Never snap a sleeper onto an occupied tile.
  if(!atPoint(n.anchor,player))resetPosition(n,n.anchor);
  else {n.step=null;n.rx=n.x;n.ry=n.y}
  n.action=life.action;n.activity=life.activity;n.clock=n.action===old?n.clock+dt:0;n.d=n.initialDirection;return
 }
 if(n.hidden){
  if(atPoint(n.home.at(-1),player)||atPoint(n.anchor,player))return;
  resetPosition(n,n.home.at(-1));n.commute=true;n.index=n.home.length-1;
  if(!dt){resetPosition(n,n.anchor);n.commute=false}
  n.hidden=false;n.opacity=dt>0?0:1
 }
 n.opacity=Math.min(1,n.opacity+dt*2.3);
 if(n.turn>0){
  n.turn=Math.max(0,n.turn-dt);n.clock+=dt;
  if(n.turn>0)return
 }
 const patrol=life.active&&!returning&&!nearby;
 if(!n.step){
  n.wait=Math.max(0,n.wait-dt);
  if(n.index===0)n.commute=returning;
  const path=n.commute?n.home:n.path;
  let move=false;
  if(n.commute){
   n.sign=returning?1:-1;move=!!path[n.index+n.sign]
  }else if(n.index&&(!life.active||returning)){
   n.sign=-1;move=true
  }else if(patrol&&n.wait<=0&&path.length>1){
   if(n.index===path.length-1)n.sign=-1;
   else if(n.index===0)n.sign=1;
   move=true
  }
  const next=move&&path[n.index+n.sign];
  if(next&&!atPoint(next,player)&&!atPoint(next,player.pet)&&!(player.step&&atPoint(next,player.from))){
   const heading=facing(n,next,n.d);
   if(heading!==n.d&&dt>0){
    // Let residents face the next block and settle their weight before
    // departing. A half turn goes through a profile, never a single flip.
    n.fromDir=n.d;
    n.d=Math.abs(n.d-heading)===2?(n.d+(n.seed%2?3:1))%4:heading;
    n.turn=turnSeconds;n.action='turn';n.clock=0;imageOf(n.assetId,n.d);
    return
   }
   n.step={x:next.x,y:next.y,u:0};n.d=heading
  }
 }
 if(n.step){
  const next=n.step;
  if(atPoint(next,player)){n.step=null;n.rx=n.x;n.ry=n.y;n.wait=.75;return}
  // One complete stride per tile. Fractional movement now drives the
  // supporting heel rather than a wall clock shared by all townspeople.
  next.u=Math.min(1,next.u+dt*(guard?1.34:1.02+(n.seed%9)*.036));
  const travel=next.u-.007*Math.sin(next.u*4*Math.PI);
  n.rx=n.x+(next.x-n.x)*travel;n.ry=n.y+(next.y-n.y)*travel;
  n.clock=next.u;
  n.action='walk';n.activity=n.commute?returning?'回家':'上工':'巡視';
  if(next.u>=1){
   n.index+=n.sign;n.x=next.x;n.y=next.y;n.step=null;
   if(n.index===0||n.index===(n.commute?n.home:n.path).length-1)n.wait=guard?1.6:3.2+((n.seed+Math.floor(n.t))%8)*.62
  }
  n.watching=false
 }else{
  n.action=life.action;n.activity=life.activity;
  if(nearby&&life.active&&!n.watching&&n.t>=(n.nextGreet??0)){
   n.greeting=npcDuration('greet')+dt;n.nextGreet=n.t+8
  }
  n.watching=nearby&&life.active;
  n.greeting=Math.max(0,n.greeting-dt);
  if(n.watching&&!returning){
   n.d=dirTo(n,player,n.d);
   n.action=n.greeting>0?'greet':'idle'
  }else if(returning){
   n.action='idle';n.activity='準備休息';
   n.opacity=Math.min(n.opacity,Math.min(1,until*60/2))
  }else if(life.active){
   // Benches, forges and cradles belong at the workplace. On a patrol
   // stop residents look around, stagger their pauses, and put tools away.
   const beat=(n.t+n.seed*.46)%17;
   if(n.index!==0||guard||beat<3.2)n.action=beat<2?'focus':'idle';
   n.d=n.index===0?n.initialDirection:beat<5?(n.seed%2?1:3):n.d;
   if(n.action==='greet')n.action='idle'
  }else n.d=n.initialDirection;
  if(n.action!==old)n.clock=0;
  else n.clock+=dt
 }
}
function oval(ctx,x,y,rx,ry,fill){
 ctx.fillStyle=fill;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();
}
function label(ctx,text,x,y,size,w,h,hi){
 const font=Math.max(12,Math.min(15,Math.round(size*.34)));
 ctx.font='600 '+font+'px "Noto Sans CJK TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif';ctx.textBaseline='middle';ctx.textAlign='center';
 const ww=ctx.measureText(text).width+16,hh=font+9;
 const l=Math.max(5,Math.min(w-ww-5,x-ww/2)),t=Math.max(5,Math.min(h-hh-5,y-hh));
 ctx.fillStyle=hi?'#27463df7':'#2d3229d9';ctx.strokeStyle=hi?'#ffe6a1':'#e6c996';ctx.lineWidth=1;
 ctx.beginPath();if(ctx.roundRect)ctx.roundRect(l,t,ww,hh,hh*.35);else ctx.rect(l,t,ww,hh);
 ctx.fill();ctx.stroke();ctx.fillStyle='#fff8dc';ctx.fillText(text,l+ww/2,t+hh/2);
}
// Some compact overview WebPs include a stationary NPC painting. This code
// applies only to that fallback, never to the live terrain renderer.
function baseCovers(map,blocked){
 const covers=[];
 for(const n of map.npcs||[]){
  const same=(x,y)=>x>0&&x<map.w-1&&y>0&&y<map.h&&map.tiles[y*map.w+x]===map.tiles[n.y*map.w+n.x]&&!blocked[y*map.w+x]&&!blocked[(y-1)*map.w+x];
  let src;
  outer:for(let k=1;k<=7;k++)for(const[dx,dy]of[[k,0],[-k,0],[0,k+1],[0,-k-1],[k,k],[-k,k],[k,-k],[-k,-k]]){
   const x=n.x+dx,y=n.y+dy;if(same(x,y)){src={x,y};break outer}
  }
  if(src)covers.push({x:n.x,y:n.y,u:src.x,v:src.y});
 }
 return covers
}
function chatView(n,onDone,onService,host){
 const dialog=document.createElement('dialog');
 dialog.className='v45-resident';
 dialog.setAttribute('aria-labelledby','resident45-name');
 dialog.innerHTML='<div class="res45-frame"><figure><canvas width="340" height="340" aria-hidden="true"></canvas><img hidden alt=""></figure><article><header><strong id="resident45-name"></strong><small></small></header><p aria-live="polite"></p><nav></nav></article></div>';
 const q=k=>dialog.querySelector(k),ink=q('canvas'),ctx=ink.getContext('2d'),big=q('img');
 const p=profileFor(n.assetId),job=n.status,night=job.closed,guide=n.id==='mishu';
 const first=guide&&job.active?'嗨，我是米穗。你身後就是晨露鎮的廣場，來登記一趟新的旅程嗎？':job.dialogue;
 let mood='greet',frame=0,disposed=false,started=performance.now(),last=-Infinity;
 q('strong').textContent=n.role;
 q('small').textContent=timeLabel(job.hour*60)+'　'+job.activity;
 const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 const face=()=>{
  if(disposed)return;
  const now=performance.now(),t=(now-started)/1000;
  if(!big.hidden||now-last<(reduced?300:1000/60)){frame=requestAnimationFrame(face);return}
  last=now;ctx.clearRect(0,0,340,340);
  // Use the resident's own front art with the same expression rig as the field.
  const img=night?poseImage(n.assetId,n.d,job.action,job.action==='sleep'?t:Math.min(t,routineDuration(job.action)-.03)):poseImage(n.assetId,0,t>2?'idle':mood,t);
  const act=night?job.action:t>2?'idle':mood;
  if(!drawResidentCel(ctx,n.assetId,night?n.d:0,act,night&&act!=='sleep'?Math.min(t,routineDuration(act)-.03):t,170,night?336:420,night?330:405)&&img)
   paintBody(ctx,img,170,night?336:420,night?330:405);
  frame=requestAnimationFrame(face);
 };
 function say(line,expression){
  started=performance.now();mood=expression;last=-Infinity;
  q('p').textContent=line;
  if(!n.story||night)return;
  const guest=n.story==='mishu'||n.story==='smith';
  const state=guest?(expression==='talk'?'explain':expression==='focus'?'serious':expression==='happy'?'smile':job.hour>=19?'tired':'warm'):['focus','sad','sleep'].includes(expression)?'serious':'smile';
  const url=portraitURL(n.story,state);
  if(!url)return;
  big.onload=()=>{big.hidden=false;ink.hidden=true};
  big.onerror=()=>{big.hidden=true;ink.hidden=false};
  big.src=url;big.alt=n.role+({smile:'微笑',serious:'認真',warm:'親切',explain:'解說',tired:'疲倦'})[state];
 }
 function cleanup(report=true){
  if(disposed)return;disposed=true;cancelAnimationFrame(frame);
  if(dialog.open)dialog.close();
  dialog.remove();
  if(report)onDone()
 }
 function button(label,go,primary=false){
  const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=go;
  if(primary)b.className='res45-primary';q('nav').append(b);return b;
 }
 if(night){
  const wake=job.opens;
  say('門已上閂。'+n.role+'正在休息，'+timeLabel(wake*60)+' 以後再來吧。','sleep')
 }else{
  say(first,job.action==='eat'?'happy':'greet');
  if(onService&&service[n.assetId])button(service[n.assetId]+' ↗',()=>{cleanup();onService(n.story)},true).title='返回旅人模式，使用原本的店鋪和服務';
  button(guide?'怎麼探索？':'在忙什麼？',()=>say(guide?'靠近村民按互動，或直接點選身旁的人。想歇歇腳，就走到屋門前進去看看。':job.action==='eat'?'先把這頓飯吃完。等等還得'+p.work+'呢！':p.method,'focus'));
  button(guide?'打聽路線':'旅行建議',()=>say(guide?'在廣場往北走就能找到育幼院。穿過西邊的木橋，田邊還有一條小路。':p.tip,'talk'));
  button('道謝',()=>say(guide?'不客氣。下次來公會，記得跟我說說你遇見了哪些萌伴！':'路上小心，等你下次回來，再來找我聊聊吧！','happy'));
 }
 if(n.story&&night){
  const link=document.createElement('a');link.href=new URL('../v44/day.html?npc='+n.story+'&scene=sleep',import.meta.url).href;
  link.target='_blank';link.rel='noopener noreferrer';link.textContent='查看小屋 ↗';q('nav').append(link);
 }
 button(night?'輕聲離開':'告別',()=>cleanup());
 dialog.addEventListener('click',e=>{e.stopPropagation();if(e.target===dialog)cleanup()});
 dialog.addEventListener('cancel',e=>{e.preventDefault();cleanup()});
 dialog.addEventListener('keydown',e=>e.stopPropagation());
 (host||document.body).append(dialog);dialog.showModal();
 frame=requestAnimationFrame(face);
 return ()=>cleanup(false)
}
export function loadVisitor52(id){fetchArt(actorFile(id,0));paintRig.ensureProp(id)}
export async function residents({map,blocked,returnToTown,host,location,minute=540}){
 const people=initResidents(map,blocked,location,minute),guide=people.find(n=>n.id==='mishu')??null;
 let now=null,chat=null,closeDialog=null,disposed=false;
 // Load the first usable direction for each profession. Other directions are
 // fetched lazily, so small villages and wilderness maps stay lightweight.
 for(const id of new Set(people.map(n=>n.assetId))){
  fetchArt(actorFile(id,0));paintRig.ensureProp(id);
 }
 const covers=baseCovers(map,blocked);
 const at=(x,y)=>people.find(n=>!n.hidden&&(atPoint(n,{x,y})||atPoint(n.step,{x,y})))??null;
 const near=(x,y)=>{
  if(disposed)return null;
  const target={x,y};let found=null,best=2.01;
  for(const n of people){
   if(n.hidden||altitude(map,n.x,n.y)!==altitude(map,x,y))continue;
   const d=distance(n,target);if(d>=best)continue;
   if(d===2){
    const clear=DIRS.some(([dx,dy])=>{
     const u=x+dx,v=y+dy;
     return distance(n,{x:u,y:v})===1&&heightStep(map,x,y,u,v)&&!blocked[v*map.w+u]&&heightStep(map,u,v,n.x,n.y)
    });
    if(!clear)continue;
   }
   best=d;found=n;
  }
  return found
 };
 function draw(c,view){
  if(disposed||!people.length)return;
  const {x,y,size,w,h,ms,player,minute,phase}=view;
  const hour=Number.isFinite(minute)?minute/60:(hours[phase]??10);
  const dt=now==null?0:Math.max(0,Math.min(.13,(ms-now)/1000));now=ms;
  if(!chat)for(const n of people)simulate(n,dt,hour,player);
  else chat.talkClock=(chat.talkClock??0)+dt;
  const nearest=chat??near(player.x,player.y);
  c.save();c.imageSmoothingEnabled=true;
  const labels=[];
  for(const n of [...people].sort((a,b)=>a.ry-b.ry)){
   if(n.hidden)continue;
   const px=x+(n.rx+.5)*size,py=y+(n.ry+FOOT)*size;
   if(px<-size||px>w+size||py<0||py>h+2*size)continue;
   const focused=n===nearest;
   const sleeping=closedFor(n.action),transition=sleeping&&n.action!=='sleep';
   const time=n===chat&&!sleeping?n.talkClock:transition?Math.min(.999,n.status.progress)*routineDuration(n.action):n.clock;
   const extent=stature(residentCm(n))*size;
   const activity=map.interior?n.action:streetPose(n.assetId,n.action,time,n.ordinal);
   const action=n===chat&&!sleeping?'talk':activity;
   n.visibleAction=action;
   const d=n===chat&&!sleeping?dirTo(n,player,n.d):n.d;
   // Pose rasters use a shared scratch canvas. Generate inside the sorted
   // draw, otherwise two residents of the same profession steal poses.
   const draw=()=>{
    c.save();c.imageSmoothingEnabled=true;c.globalAlpha*=n.opacity;
    const climbing=n.step&&altitude(map,n.x,n.y)!==altitude(map,n.step.x,n.step.y);
    const feet=py-(climbing?.09*size*Math.sin(Math.PI*n.step.u):0);
    oval(c,px,py-.018*size,.29*size,.076*size,'#34281550');
    if(!drawResidentCel(c,n.assetId,d,action,time,px,feet,extent)){
     const face=poseImage(n.assetId,d,action,time,n.fromDir);
     if(face){
      if(sleeping||action==='eat'||action==='rest')paintBody(c,face,px,feet,extent);
      else paintResident(c,face,n.assetId,d,action,px,feet,extent);
     }
    }
    c.restore();
    view.occlude?.(c,n.rx,n.ry,'npc',focused)
   };
   if(view.actors)view.actors.push({foot:py,draw});else draw();
   if(!chat&&(focused||n.trainer52&&distance(n,player)<12||n===guide&&distance(n,player)<6||map.interior&&distance(n,player)<=4))labels.push([n.role+(sleeping?'・'+n.status.activity:''),px,py-extent<34?py+35:py-extent-4,focused]);
  }
  const paintLabels=()=>{for(const [text,l,t,hi] of labels)label(c,text,l,t,size,w,h,hi)};
  if(view.labels)view.labels.push(paintLabels);else paintLabels();
  c.restore();
 }
 return {
  guide,draw,near,at,list:people,
  occupied:(x,y)=>!!at(x,y),
  clearBaked(c,{x,y,size,w,h,background}){
   if(disposed||!background||!covers.length)return;
   const a=background.width/map.w,b=background.height/map.h;
   for(const p of covers){
    const l=x+p.x*size,t=y+p.y*size;
    if(l< -size||l>w||t< -size||t>h+size)continue;
    c.save();c.beginPath();c.ellipse(l+.5*size,t+.22*size,size*.49,size*.85,0,0,Math.PI*2);c.clip();
    c.drawImage(background,p.u*a,(p.v-.68)*b,a,1.8*b,l,t-.68*size,size,1.8*size);c.restore()
   }
  },
  talk(n,done){
   if(disposed||chat||!people.includes(n)||n.hidden){done?.();return}
   chat=n;chat.talkClock=0;
   closeDialog=chatView(n,()=>{chat=null;closeDialog=null;done?.()},returnToTown,host)
  },
  dispose(){disposed=true;closeDialog?.();closeDialog=null;chat=null}
 }
}
