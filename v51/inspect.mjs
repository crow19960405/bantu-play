import {validGrid} from './cels.mjs';
// Compare *visible* pixels inside each alpha bounding box, ignoring transparent
// RGB garbage, offsets, horizontal reflection, uniform opacity and small noise.
// This rejects repeated drawings. A positive result never proves authorship.
export function inspectSheet(ctx,grid){
  const {cols,rows,count}=grid;
  const W=ctx.canvas.width,H=ctx.canvas.height,w=W/cols,h=H/rows;
  if(!validGrid(grid))throw Error('每個動作至少 60 格，最後一列才可留空。');
  if(!Number.isInteger(w)||!Number.isInteger(h)||Math.min(w,h)<16||W*H>16777216)
    throw Error('尺寸須整除格數，每格至少 16 × 16，整張不超過 1678 萬像素。');
  const issues=[],alerts=[],seen=new Map(),fingerprints=[];
  for(let n=0;n<count;n++){
    const {data}=ctx.getImageData(n%cols*w,Math.floor(n/cols)*h,w,h);
    let L=w,T=h,R=-1,B=-1,peak=0,pixels=0;
    const colors=new Set();
    for(let i=0;i<w*h;i++){
      const j=i*4,a=data[j+3];
      if(a<18)continue;
      const x=i%w,y=Math.floor(i/w);
      if(x<L)L=x;if(x>R)R=x;if(y<T)T=y;if(y>B)B=y;
      if(peak<a)peak=a;pixels++;
      if(colors.size<8)colors.add((data[j]>>4)*256+(data[j+1]>>4)*16+(data[j+2]>>4));
    }
    const f=n+1,width=R-L+1,height=B-T+1;
    if(pixels<24||Math.min(width,height)<4||peak<48||colors.size<2){
      issues.push({frame:f,message:'空格、單色或畫面太小'});continue
    }
    if(pixels===w*h)issues.push({frame:f,message:'缺少透明區，可能遮住遊戲畫面'});
    if(L===0||R===w-1||T===0||B===h-1)alerts.push({frame:f,message:'輪廓接觸格線，請檢查裁切'});
    // A compact, reversible-in-orientation pixel signature, independent of
    // transparent margins. Hash both traversals so a flipped copy also fails.
    let a=2166136261,b=2166136261;
    const pixel=i=>data[i+3]<18?0:1+(data[i]>>3)+32*(data[i+1]>>3)+1024*(data[i+2]>>3)+32768*Math.round(data[i+3]*31/peak);
    for(let y=T;y<=B;y++){
      for(let x=0;x<width;x++){
        a=Math.imul(a^pixel(4*(y*w+L+x)),16777619);
        b=Math.imul(b^pixel(4*(y*w+R-x)),16777619);
      }
    }
    const k=[width,height,Math.min(a,b),Math.max(a,b)].join('.');
    if(seen.has(k))issues.push({frame:f,message:'重複第 '+seen.get(k)+' 格（含平移或鏡像）'});
    else seen.set(k,f);
    fingerprints.push(k);
  }
  return {w,h,unique:seen.size,issues,alerts,fingerprints};
}
