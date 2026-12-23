import {OPTIONS,DEFAULT,normalize,resolveSuit} from './renderer.mjs';
const cm=x=>Math.min(195,Math.max(145,Math.round(Number(x)||170)));
export function clean(raw){
 const input={};
 for(const k of Object.keys(OPTIONS)){
  const a=raw?.[k];
  if(k==='hair'?Number.isInteger(a):typeof a==='string')input[k]=a;
 }
 const s=resolveSuit(normalize(input));delete s.name;
 return {...s,height:cm(raw?.height)};
}
export function fromLook(t={},fresh=false){
 if(t.studio)return clean(t.studio);
 if(fresh)return clean(DEFAULT);
 return clean({gender:t.gender==='girl'?'female':'male',hairColor:({honey:'gold',mist:'silver',pine:'ash',rust:'auburn'})[t.hairColor]||t.hairColor,
  body:t.body,skin:t.skin,hat:t.outfit==='strawhat'?'straw':t.hat,top:t.outfit==='vest'?'vest':t.outfit==='cloak'?'coat':'linen',
  back:t.outfit==='cloak'?'cloak':t.pack,bottomColor:t.pantsColor,shoes:t.shoes,
  outfit:({moss:'sage',clay:'rust',rose:'wine'})[t.shirtColor]||t.shirtColor});
}
export function change(s,k,v){
 if(k!=='height'&&!Object.hasOwn(OPTIONS,k))return s;
 const next={...s,[k]:k==='hair'?Number(v):v};
 if(['top','bottom','outfit','bottomColor'].includes(k))next.suit='none';
 return clean(next);
}
