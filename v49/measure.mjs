// The fixed survey never rescales the scene when a player changes height.
export const HERO_CM=170, HEIGHT=1.44, FOOT=.93, CM_PER_TILE=HERO_CM/HEIGHT;
export const stature=cm=>cm/CM_PER_TILE;
export const peopleCm=Object.freeze({
 96:168,97:181,98:161,99:168,100:170,101:174,102:171,103:169,104:170,105:170,106:170,107:170,
 124:169,125:165,126:172,127:166,128:174,129:162,130:166,131:177,132:170,133:170,134:171,135:177,183:166
});
// Length is the horizontal span including eaves, or the projected vertical
// span of a side-facing building. Tall, narrow assets use height instead.
const spans={
 0:690,1:730,2:690,6:206,9:770,10:106,11:188,13:185,14:378,15:453,16:598,
 22:165,23:151,24:337,26:371,27:120,28:105,29:118,30:91,31:149,
 50:498,51:510,52:308,53:266,54:535,55:365,58:470,59:551,60:377,62:461,63:762,
 64:736,65:1380,66:720,67:1450,68:734,69:1380,70:708,71:1420,72:733,73:1520,74:727,75:1380,76:727,77:1600,78:846,79:820,
 80:1010,81:343,83:368,84:300,85:174,86:251,88:163,89:120,90:168,91:593,92:475,93:190,
 108:318,110:430,112:281,114:276,115:637,116:323,118:85,119:204,122:152,123:122,
 148:685,149:758,150:666,151:763,152:720,153:803,154:684,155:763,158:141,159:113,160:347,161:274,163:358,164:230,
 169:391,170:414,171:389,172:445,173:390,174:444,175:473,176:424,177:754,178:812,179:751,180:775,181:818,182:751
};
const heights={...peopleCm,3:493,4:628,5:490,7:104,8:41,12:311,17:510,18:474,19:45,20:62,21:86,25:109,
 32:93,33:51,34:111,35:165,36:64,37:99,38:44,39:48,40:69,41:51,42:60,43:142,44:71,45:80,46:58,47:52,
 48:628,49:126,56:141,57:101,82:212,87:203,94:215,109:410,113:555,117:114,120:174,121:208,
 136:43,137:62,138:42,139:38,140:71,141:88,142:61,143:52,144:56,145:67,146:33,147:46,157:241,162:483};
// Structural pieces lock to their existing grid joints. 1 tile = 118.06 cm.
const modules={61:[3.3,6,8.6],95:[1.2,3.2,5.2],111:[1.25,3.2,5.2],156:[1.12,3.1,5.1],165:[1.2,3.2,5.2],
 166:[1.02,3.02,5.02],167:[1.65,3.15,5.1],168:[7,11,15]};
const spread=new Set([3,4,5,7,8,17,18,19,20,21,48,49,52,55,56,57,88,89,90,109,113]);
export function dimensions(o,variation=.5){
 const i=o.id,s=o.s??1;
 if(modules[i]){
  const side=(i===166||i===156||i===95||i===111||i===165)&&o.d%2;
  return {axis:side?'h':'w',cm:(modules[i][s]+(side&&i===166?.15:0))*CM_PER_TILE};
 }
 const facade=i<3||i===9||i>=64&&i<=80||i>=148&&i<=155||i>=177&&i<=182;
 const ratio=peopleCm[i]?1:facade?[.928,1,1.22][s]:[.81,1,1.22][s];
 const natural=spread.has(i)||i>=32&&i<48||i>=136&&i<148;
 const cm=heights[i]??spans[i];
 if(!cm)return null;
 return {axis:heights[i]||facade&&o.v34Facing&&o.d%2?'h':'w',cm:cm*ratio*(natural?.907+.186*variation:1)};
}
export function measured(o,g,variation=.5){
 const i=o.id,d=dimensions(o,variation);
 if(!d||!g.im||!(g.w>0&&g.h>0))return g;
 const scale=stature(d.cm)/g[d.axis],anchor=i===80?.315:.5;
 return {...g,x:g.x+g.w*anchor*(1-scale),y:g.y+g.h*(1-scale),w:g.w*scale,h:g.h*scale}
}
