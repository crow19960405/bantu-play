import {regionBuilding} from './regions-v43.mjs';
export const organizations=[
{id:"adventurer",name:"冒險者公會",asset:177,emblem:"adventurer",color:"#557550",purpose:"探索、隱藏地區與黑爐會線索調查",rooms:["大廳接待","委託公告牆","地圖情報室","探險補給室"],roles:["公會長","情報官","受理員","探險者"],benefit:"探索委託、地圖情報與線索追蹤",rule:"情報僅限公會內共享",tasks:["調查密林異象","繪製秘境地圖","巡查失落遺跡"]},
{id:"guild",name:"公會",asset:178,emblem:"guild",color:"#ac704e",purpose:"共同冒險、社交與互助",rooms:["集會大廳","共同倉庫","公會任務板","傳送室"],roles:["會長","副會長","幹部","會員"],benefit:"公會任務、共同倉庫、成員傳送點",rule:"成員上限暫定 50；倉庫、傳送需權限",tasks:["募集建築木材","共同探索晨露鎮","公會志願服務"]},
{id:"merchant",name:"商會",asset:179,emblem:"merchant",color:"#a88c43",purpose:"材料、道具與商業經營",rooms:["商務接待","契約室","貨倉","交易櫃檯"],roles:["商會長","帳房","貨倉管理員","商人"],benefit:"交易手續費降低、開設商會攤位",rule:"不得交易證明、劇情道具或他人萌伴",tasks:["交付工藝材料","確認港口貨單","辦理商旅攤位"]},
{id:"mercenary",name:"傭兵隊",asset:180,emblem:"mercenary",color:"#586d89",purpose:"受理護送、防守與懸賞委託",rooms:["契約大廳","訓練場","整備室","戰情桌"],roles:["隊長","副隊長","契約官","傭兵"],benefit:"委託額外報酬、王國戰爭防守",rule:"每日委託上限暫定；競爭限指定活動",tasks:["護送商旅","巡邏指定道路","支援防守演練"]},
{id:"gang",name:"幫派",asset:181,emblem:"gang",color:"#67506c",purpose:"線上限定的遊戲內犯罪勢力",rooms:["隱蔽接頭室","情報室","隱蔽倉庫","議事室"],roles:["首領","副手","聯絡員","成員"],benefit:"黑市管道與遊戲內犯罪報酬",rule:"新手保護、惡名、通緝、安全區與防刷限制；贓獸不能玩家間交易",tasks:["勢力劇情線索","幫派議事","查閱惡名與防護規則"]},
{id:"watch",name:"治安所",asset:182,emblem:"watch",color:"#577280",purpose:"公共治安服務（非玩家勢力）",rooms:["守衛值班室","尋回任務櫃檯","懸賞榜","紀錄保管室"],roles:["守衛長","巡查守衛","尋回受理員","值班員"],benefit:"尋回被偷萌伴、懸賞、悔過任務",rule:"受害者尋回任務不限期限；無真實金錢贖回",tasks:["領取尋回任務","查看通緝榜","查詢保護與保險"]}
];
export const ranks=[
{id:"traveller",name:"旅人",rep:0,condition:"一般冒險"},
{id:"renowned",name:"名人",rep:100,condition:"可以加入勢力（暫定）"},
{id:"sage",name:"賢士",rep:300,condition:"得以創立勢力（界幣門檻待定）"},
{id:"lord",name:"領主",rep:600,condition:"另需考核、線上任職；重犯不得擔任"},
{id:"prince",name:"王侯",rep:1000,condition:"可發起奪取國家的挑戰"},
{id:"king",name:"國王",rep:null,condition:"奪取國家成功，非聲望自動獲得"},
{id:"emperor",name:"世界帝王",rep:null,condition:"依企劃完成帝王資格、挑戰及治理"},
{id:"divine",name:"成神",rep:null,condition:"依成神路線及資格，非自動晉級"}
];
export const extraEmblems=[{id:"blackhearth",name:"黑爐會",condition:"NPC 敵對勢力辨識，非玩家可加入勢力"},{id:"wanted",name:"通緝",condition:"惡名達企劃門檻的狀態識別，不等於聲望"}];
export const directions=["南・正面","西・左側","北・背面","東・右側"];
export const buildingArt=(org,d=0,culture="plain")=>regionBuilding(culture,org.asset,d);
export const emblemArt=id=>"/world-studio/art/emblems/"+id+".webp";
export function rankFor(rep){return ranks.filter(x=>x.rep!==null&&x.rep<=rep&&x.rep<600||x.id==="prince"&&x.rep<=rep).at(-1)||ranks[0]}
export function eligibility({org,member,rep,protectedNew,mode,create=false}){
 if(org==="watch")return "治安所為公共服務，不佔勢力名額";
 if(mode!=="online")return "勢力功能限線上模式";
 if(member)return "同一時間只可屬於一個勢力，請先退出目前勢力";
 if(org==="gang"&&protectedNew)return "新手保護中不得加入幫派";
 if(rep<(create?300:100))return "聲望尚未達企劃暫定門檻";
 if(create)return "創建所需界幣、名稱審核待伺服器確認，本預覽不成立正式勢力";
 return "";
}
