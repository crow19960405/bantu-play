// Feet land 7% above the south edge. 170 cm is the bare-headed player.
export const HEIGHT=1.44, stature=cm=>HEIGHT*cm/170, FOOT=.93;
// Projected measurements in centimetres. Building spans include the eaves.
// The collision grid, doorway tile and hinge stay on their surveyed anchors.
const spans=new Map(Object.entries({
  0:665,1:715,2:680,6:206,9:770,10:106,11:188,12:96,13:185,22:165,23:151,25:122,27:120,28:100,29:118,30:91,31:149,
  52:308,53:266,54:535,58:384,59:551,60:431,61:768,62:461,63:762,
  64:680,65:1380,66:681,67:1450,68:715,69:1380,70:660,71:1420,72:711,73:1520,74:660,75:1380,76:727,77:1600,78:846,79:820,
  80:1010,81:343,82:264,83:432,84:300,85:227,86:251,87:211,88:171,89:120,90:168,91:593,92:475,93:172,94:145,
  108:318,110:430,112:281,114:276,115:637,116:323,117:145,118:102,119:204,120:232,121:273,122:222,123:198,
  148:685,149:758,150:666,151:763,152:720,153:803,154:684,155:763,157:175,158:164,159:145,160:386,161:333,162:366,163:358,164:230,
  169:461,170:414,171:476,172:532,173:487,174:444,175:473,176:424,177:754,178:812,179:751,180:775,181:818,182:751
}).map(([k,v])=>[+k,v]));
const heights={3:512,4:643,5:490,7:111,8:46,12:311,17:520,18:474,19:51,20:73,21:95,48:628,49:126,56:141,57:87,94:201,109:435,113:620,136:43,137:62,138:42,139:38,140:71,141:88,142:61,143:52,144:56,145:67,146:33,147:46};
const masonry=[65,67,69,71,73,75,77];
export function measured(o,g,variation){
 const i=o.id,s=o.s??1;
 if(!g.im||!(g.w>0&&g.h>0))return g;
 // Segments and docks must butt together with no gaps, even after scaling.
 if([95,111,156,165,166,167,168].includes(i))return g;
 const facade=i<3||i===9||i>=64&&i<=80||i>=148&&i<=155||i>=177;
 const ratio=facade?[.9,1,1.22][s]:[.81,1,1.22][s];
 const width=spans.get(i),height=heights[i]??(i>=32&&i<48?71:null);
 const side=facade&&o.v34Facing&&o.d%2;
 let scale=height?stature(height)*ratio*(.905+.19*variation)/g.h:
  width?stature(width)*ratio/(side?g.h:g.w):stature(g.w*118)/g.w;
 if(masonry.includes(i))scale=Math.min(scale,18/g.w);
 if(!facade&&i!==12&&i!==94&&i!==80)scale=Math.min(scale,Math.max(1.32,stature(92)/g.w));
 const anchor=i===80?.315:.5;
 return {...g,x:g.x+g.w*anchor*(1-scale),y:g.y+g.h*(1-scale),w:g.w*scale,h:g.h*scale}
}
