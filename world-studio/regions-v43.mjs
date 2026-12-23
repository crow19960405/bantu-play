// 七區世界設定取自 world-v24/index.json。街廓、服飾及徽記是可調整的美術提案。
export const cultures=[
 {id:'plain',name:'曦原大陸',country:'曦原王國',theme:'穗田鼓市',culture:'溫暖農耕、鼓樂節慶',architecture:'蜂蜜木、赤瓦、米白石、麥穗與鼓樂紋樣',items:['金穗紋章','穗祭亞麻服','豐收大鼓'],color:'#b58848',floor:0,road:2,cliff:'earth',tree:17,resident:124,landmark:169,anchor:'晨露鎮外',layout:[[10,10],[27,10],[45,10],[17,22],null,[39,22]],specials:[159,118]},
 {id:'coast',name:'蒼瀾大陸',country:'蒼瀾海邦',theme:'珊瑚水巷',culture:'海岸、漁業、夜市商街',architecture:'海藍琉璃、貝灰石灰牆、帆布與珊瑚色',items:['潮珠紋章','珊瑚航海服','螺貝飾櫥'],color:'#367d81',floor:19,road:2,cliff:'coast',tree:18,resident:126,landmark:171,anchor:'潮堡港外',layout:[[11,10],[22,10],[43,13],[12,22],null,[43,24]],specials:[158,118]},
 {id:'snow',name:'凜峰大陸',country:'凜峰王國',theme:'雪松環街',culture:'高原牧業、登山與森林',architecture:'深木、霜灰石、斜坡屋頂、風旗與木雕',items:['霜松紋章','雪原羊毛袍','松雕書架'],color:'#556d89',floor:15,road:2,cliff:'snow',tree:48,resident:128,landmark:172,anchor:'風鳴台郊外',layout:[[12,15],[28,9],[44,15],[18,25],null,[38,25]],specials:[117,87]},
 {id:'volcano',name:'燼岩大陸',country:'燼岩部族聯邦',theme:'熔爐石街',culture:'火山工匠、鍛造、峽谷',architecture:'玄武岩、赤銅、陶瓦、爐火與工藝幾何',items:['銅焰紋章','精鍛工裝','玄鐵火盆'],color:'#a55639',floor:17,road:2,cliff:'volcano',tree:52,resident:130,landmark:173,anchor:'燼峰石殿城外',layout:[[14,10],[40,11],[14,22],[28,16],null,[42,22]],specials:[173,86]},
 {id:'east',name:'東瀾大陸',country:'東瀾商盟',theme:'船塢貨運街',culture:'商業、造船、港口',architecture:'深木、海軍藍屋瓦、銅五金及貨運裝飾',items:['遠帆紋章','織錦船商袍','舵輪帳桌'],color:'#314f6b',floor:19,road:4,cliff:'coast',tree:17,resident:132,landmark:174,anchor:'東瀾港外',layout:[[10,11],[22,11],[36,11],[13,22],null,[36,22]],specials:[121,158]},
 {id:'island',name:'霧環群島',country:'無統一國家',theme:'龜甲棧道',culture:'漁村、迷霧、古石像',architecture:'風化石、茅草、木樁、編織與龜殼石雕',items:['龜甲紋章','海風編織服','古龜石像'],color:'#597458',floor:19,road:4,cliff:'coast',tree:18,resident:133,landmark:175,anchor:'巨龜島聚落外',layout:[[12,10],[42,10],[13,23],[27,16],null,[42,22]],specials:[159,118]},
 {id:'capital',name:'中央王畿',country:'世界帝王直轄',theme:'金闕禮街',culture:'王都、帝王殿、鑄坊',architecture:'青瓦、金赭、白石、層疊宮闕與儀典大道',items:['金鳳紋章','青玉典禮袍','朱漆禮座'],color:'#95743c',floor:10,road:2,cliff:'earth',tree:5,resident:134,landmark:176,anchor:'玄京帝都外',layout:[[13,11],[28,10],[43,11],[13,23],null,[43,23]],specials:[122,118]}
];
export const regionFor=id=>cultures.find(r=>r.id===id)??cultures[0];
export const designTypes=['crest','attire','furniture'];
export const regionItem=(id,type)=>'/world-studio/art/regions/'+regionFor(id).id+'/'+type+'.webp';
export function regionBuilding(id,asset,d=0){
 const r=regionFor(id);
 return r.id==='plain'?'/world-studio/art/buildings/'+['adventurer','guild','merchant','mercenary','gang','watch'][asset-177]+'-'+['s','w','n','e'][d]+'.webp':regionItem(r.id,asset+'-'+d)
}
// No arbitrary paths from imported JSON. Only allow registered culture + role combinations.
export function regionalKey(o){
 const r=cultures.find(r=>r.id===o.culture);
 if(!r)return null;
 if(o.id>=177&&o.id<=182&&Number.isInteger(o.id)&&r.id!=='plain')return 'org43-'+r.id+'-'+o.id+'-'+(o.d??0);
 if(designTypes.includes(o.hallArt))return 'org43-'+r.id+'-'+o.hallArt;
 return null
}
export function registerCultures(catalog){
 for(const {id} of cultures){
  for(const type of designTypes)catalog.textures['org43-'+id+'-'+type]=regionItem(id,type);
  if(id!=='plain')for(let asset=177;asset<=182;asset++)for(let d=0;d<4;d++)catalog.textures['org43-'+id+'-'+asset+'-'+d]=regionBuilding(id,asset,d)
 }
 return catalog;
}
export function districtLink(id,room){return '/workshop/space/?region=organization&culture='+regionFor(id).id+(room?'&room='+encodeURIComponent(room):'')}
