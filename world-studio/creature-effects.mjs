import {drawSignature} from './creature-signatures.mjs';
// V43 · All paths use actor-local art coordinates, preserving a transparent FX pass.
const TAU=Math.PI*2, {sin,cos,PI}=Math;
export const clamp=(n,l=0,h=1)=>Math.min(h,Math.max(l,n));
export function ramp(n,a,b){let p=clamp((n-a)/(b-a));return p*p*(3-2*p)}
export const progress=(n,a,b,c,d)=>ramp(n,a,b)*(1-ramp(n,c,d));
export function timing(p){
  const s=p.skill,hit=({strike:.58,beam:.62,field:.7,volley:.75,ward:.63,vortex:.68,orb:.66})[s.type];
  return {release:s.release,hit:hit+s.cadence*.009,recover:.86,duration:+s.duration.toFixed(3)};
}
export function glow(c,x,y,r,col,a=1){
  if(a<=0||r<.01)return;
  c.save();c.globalAlpha*=clamp(a);let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#fffde9');g.addColorStop(.28,col);g.addColorStop(1,col+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore();
}
function stroke(c,pts,color,width,alpha,closed=false){
  if(alpha<=0)return;
  c.save();c.globalAlpha*=clamp(alpha);c.lineJoin=c.lineCap='round';c.strokeStyle=color;c.lineWidth=width;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(closed)c.closePath();c.stroke();c.restore()
}
function gem(c,x,y,r,angle,s,alpha){
  if(alpha<=0)return;
  c.save();c.translate(x,y);c.rotate(angle);c.globalAlpha*=clamp(alpha);c.fillStyle=s.primary;c.strokeStyle=s.secondary;c.lineWidth=Math.max(.7,r/8);
  c.beginPath();
  if(s.shape==='bolt'){c.moveTo(-.1*r,-r);c.lineTo(-.65*r,.12*r);c.lineTo(-.08*r,0);c.lineTo(-.15*r,r);c.lineTo(.66*r,-.21*r);c.lineTo(.08*r,-.05*r);c.lineTo(.33*r,-r)}
  else if(s.shape==='feather'||s.shape==='petal'||s.shape==='drop'){c.moveTo(0,-r);c.bezierCurveTo(-r*.7,-r*.18,-r*.55,r*.68,0,r);c.bezierCurveTo(r*.68,r*.5,r*.55,-r*.32,0,-r)}
  else if(s.shape==='crystal'||s.shape==='stone'){c.moveTo(-.12*r,-r);c.lineTo(.62*r,-r*.23);c.lineTo(.36*r,r*.7);c.lineTo(-.42*r,r*.75);c.lineTo(-.6*r,-.3*r)}
  else {let n=s.shape==='star'?5:4;for(let i=0;i<n*2;i++){let a=i*PI/n,r2=r*(i%2?.31:1);c.lineTo(sin(a)*r2,cos(a)*r2)}}
  c.closePath();c.fill();c.stroke();
  if(['feather','petal','crystal'].includes(s.shape))stroke(c,[[0,-.62*r],[-r*.1,r*.15],[0,r*.95]],s.secondary,1,.9);
  c.restore()
}
function motif(c,x,y,r,angle,s,alpha){
  if(alpha<=0)return;c.save();c.translate(x,y);c.rotate(angle);c.globalAlpha*=clamp(alpha);
  const trace=(points,width=3)=>{stroke(c,points,s.primary,width+3,.8);stroke(c,points,s.secondary,width,1)};
  switch(s.motif){
    case 'claw':case 'pincer':case 'horn':{
      for(let sign of (s.motif==='claw'?[-1,0,1]:[-1,1])){
        let bend=s.motif==='horn'?.6:s.motif==='pincer'?.31:.13;
        trace([[sign*r*.49,-r*.88],[sign*r*(.53-bend*.32),-.23*r],[sign*r*(.48-bend*.6),r*.4],[sign*r*(.45-bend*.6)-r*.22,r*.84]],2)
      }break}
    case 'wave':case 'cloud':case 'dragon':{
      for(let j=-1;j<=1;j++){let a=[];for(let i=0;i<=20;i++)a.push([(i/10-1)*r,(sin(i*.49+j*.48)*.22+j*.28)*r]);trace(a,2)}
      if(s.motif==='dragon')trace([[r*.2,-r*.3],[r*.25,-r*.84],[r*.54,-r*.47],[r,-r*.24]],2);break}
    case 'leaf':case 'feather':{
      for(let k=0;k<6;k++){let a=k*TAU/6;gem(c,cos(a)*r*.65,sin(a)*r*.65,r*.45,a+PI/2,{...s,shape:'petal'},1)}break}
    case 'shell':case 'gear':{
      let n=s.motif==='gear'?10:6,points=[];for(let i=0;i<n;i++){let a=i*TAU/n;points.push([cos(a)*r*.78,sin(a)*r*.78]);if(s.motif==='gear')trace([[cos(a)*r*.8,sin(a)*r*.8],[cos(a)*r,sin(a)*r]],3)}
      trace([...points,points[0]],2);trace([...points,points[0]].map(([x,y])=>[x*.51,y*.51]),2);break}
    default:gem(c,0,0,r,0,{...s,shape:s.motif==='gem'?'crystal':'star'},1)
  }c.restore()
}
export function cast(c,p,u,from,to,ordinary=false){
  if(!ordinary&&drawSignature(c,p,u,from,to,timing(p)))return;
  let {release,hit}=timing(p),s=p.skill;if(ordinary){release=.29;hit=.49;s={...s,type:p.attack==='遠射'?'orb':'strike',motif:p.attack==='浪擊'?'wave':'claw',charges:1}}
  const [x,y]=from,[tx,ty]=s.type==='ward'?from:to;
  const k=Number(p.id),angle=k*2.39996322973,twist=(k%2?1:-1),f=progress(u,.01,release,hit,.97),b=ramp(u,release,hit),e=ramp(u,hit,.93),spark=progress(u,hit-.045,hit+.032,hit+.051,.96);
  const count=5+s.charges+Math.min(4,s.cadence);
  if(u<release){const a=u/release;glow(c,x,y,9+a*32,s.primary,f*.68);
    for(let i=0;i<count;i++){let theta=i*TAU/count+angle+twist*(a+a*a)*2.4,r=(1-a)*45+8;gem(c,x+cos(theta)*r,y+sin(theta)*r*.8,3+a*4,theta,s,f)}
  }
  if(u>=release&&u<.96){
    function at(v,i=0){let q=clamp(v);return [x+(tx-x)*q,y+(ty-y)*q-(s.arc+i*5)*sin(PI*q)]}
    if(s.type==='beam'){
      let path=[];for(let j=0;j<=24;j++){let a=b*j/24;path.push([x+(tx-x)*a+sin(PI*a)*cos(22*a+u*35)*4,y+(ty-y)*a+sin(PI*a)*sin(20*a+u*35)*7])}
      stroke(c,path,s.primary,14+3*cos(40*u),f*.7);stroke(c,path,s.secondary,4,f);for(let i=1;i<6;i++)gem(c,...path[i*4],7,u*13+i,s,f);
    }else if(s.type==='strike'){
      const q=ramp(u,release,hit+.04);for(let j=-1;j<2;j++){let pts=[];for(let a=0;a<=16;a++){let w=(-1.5+q*a/5)*twist+angle;pts.push([tx+cos(w)*(35+j*6),ty+sin(w)*(41+j*6)])}stroke(c,pts,j?s.primary:s.secondary,j?3:5,f)}
    }else if(['field','ward'].includes(s.type)){
      let r=17+(24+s.spread)*b;for(let j=0;j<2;j++){let path=[];for(let i=0;i<=48;i++){let a=i*TAU/48;path.push([tx+cos(a)*r*(1-j*.19),ty+13+sin(a)*r*.4*(1-j*.2)])}stroke(c,path,j?s.primary:s.secondary,2.2,f)}
      for(let i=0;i<count;i++){let a=i*TAU/count+angle+twist*u;gem(c,tx+cos(a)*r,ty+12+sin(a)*r*.4-b*(21+11*sin(a*4)),5+6*b,a,s,f)}
    }else if(s.type==='vortex'){
      let [mx,my]=at(b);for(let i=0;i<count+5;i++){let a=i*TAU/(count+5)+angle+twist*u*16,dist=9+sin(PI*b)*(19+s.spread);gem(c,mx+cos(a)*dist,my+sin(a)*dist*.7,5+2*cos(a+u*7),a,s,f)}
    }else{
      const n=s.type==='volley'?s.charges+2:1;
      for(let i=0;i<n;i++){let q=clamp((b-.26*i/n)/(n===1?1:.8));let [mx,my]=at(q,i-1);for(let j=4;j>=1;j--)glow(c,...at(q-j*.033,i-1),13-j*1.6,s.primary,f*(1-j*.14));glow(c,mx,my,n===1?24:15,s.primary,f);gem(c,mx,my,n===1?15:9,angle+twist*u*9,s,f)}
    }
  }
  if(spark>0){
    const r=(23+s.spread*.54)*(ordinary?.65:1);glow(c,tx,ty,r*(1.3+e),s.primary,spark*.68);motif(c,tx,ty,r*(.72+.5*e),twist*(e-.4)*.32,s,spark);
    for(let i=0;i<count;i++){let a=i*TAU/count+angle,h=r*(.62+e*(.88+.22*sin(i*7)));gem(c,tx+cos(a)*h,ty+sin(a)*h+e*e*10,3+3*(1-e),a+e,s,spark)}
  }
}
