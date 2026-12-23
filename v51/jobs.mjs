import {data,groups} from './inventory.mjs';
import {key51,hasCel51} from './cels.mjs';
export const labels={hero:'主角',npc:'居民',pet:'萌伴',map:'地圖',object:'物件'};
export const face=['南','西','北','東'];
export const jobs=[];
for(const [kind,list] of Object.entries(data)){
  const directional=kind!=='map'&&kind!=='object';
  for(const [id,name,note,actions=groups[kind]] of list){
    for(const [action,label] of actions){
      for(let d=0;d<(directional?4:1);d++){
        const key=key51(kind,id,action,d);
        jobs.push({kind,id,name,note,action,label,d,dir:directional?face[d]:'全景',key,ready:hasCel51(kind,id,action,d)});
      }
    }
  }
}
export const lookup=new Map(jobs.map(j=>[j.key,j]));
