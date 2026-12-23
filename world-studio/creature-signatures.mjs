// Dedicated skill timelines. The same origin, target, release and hit cues
// are supplied by the atlas exporter, live duel, gallery and battle scene.
const {sin,cos,PI,min,max,atan2}=Math,T=2*PI;
const lerp=(u,a,b)=>min(1,max(0,(u-a)/(b-a)));
const ramp=(u,a,b)=>{const k=lerp(u,a,b);return k*k*(3-2*k)};
export function drawSignature(c,p,u,[x,y],[tx,ty],{release:r,hit:h}){
  if(!['003','010','029','248'].includes(p.id))return false;
  const k=ramp(u,.04,r),q=ramp(u,r,h),e=ramp(u,h,.965),burst=ramp(u,h-.037,h+.028)*(1-e);
  const dx=tx-x,dy=ty-y,angle=atan2(dy,dx);
  const mx=x+dx*q,my=y+dy*q-27*sin(q*PI);
  const line=(a,b,col,w=1)=>{c.beginPath();c.moveTo(...a);c.lineTo(...b);c.lineWidth=w;c.strokeStyle=col;c.stroke()};
  function ring(x,y,r,col,w=1,ry=r){
    c.beginPath();c.ellipse(x,y,r,ry,0,0,T);c.strokeStyle=col;c.lineWidth=w;c.stroke();
  }
  function hit(x,y,r,col){
    if(r<.5)return;
    const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#fff9dd');g.addColorStop(.24,col+'b9');g.addColorStop(1,col+'00');
    c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
  }
  function glint(x,y,r,a=0,col='#fff4b9'){
    c.save();c.translate(x,y);c.rotate(a);c.fillStyle=col;c.beginPath();
    for(let i=0;i<8;i++){let l=r*(i%2?.21:1);c.lineTo(l*cos(i*PI/4),l*sin(i*PI/4))}
    c.fill();c.restore()
  }
  function leaf(x,y,r,a,feather=false){
    c.save();c.translate(x,y);c.rotate(a);c.scale(r,r);
    c.beginPath();c.moveTo(-.87,0);c.quadraticCurveTo(-.4,-.59,.25,-.27);
    if(feather){c.lineTo(.13,-.13);c.lineTo(.43,-.22)}
    c.lineTo(1,0);c.quadraticCurveTo(.37,.35,-.16,.31);
    if(feather){c.lineTo(-.35,.13);c.lineTo(-.28,.30)}
    c.quadraticCurveTo(-.65,.39,-.87,0);
    c.fillStyle=feather?'#30253f':'#679e4a';c.fill();
    c.strokeStyle=feather?'#ffd57c':'#eaff91';c.lineWidth=.072;c.stroke();
    line([-1,0],[.71,0],feather?'#fac567':'#f1ffb5',.07);c.restore();
  }
  c.save();c.lineCap='round';c.globalAlpha*=ramp(u,.013,.18)*(1-e);
  if(p.id==='003'){
    // The quills gather around the signet, then fan out on the verdict.
    const radius=45-24*k+10*sin(q*PI)+44*e;
    c.save();c.translate(mx,my);c.rotate(.72+u*T);
    ring(0,0,radius,'#eeba55',1.4);ring(0,0,radius*.83,'#ffedac',.9);
    for(let i=0;i<8;i++){
      c.rotate(PI/4);line([radius*.84,0],[radius*1.08,0],'#ffed99',1.5);
      leaf(radius+6,0,9+4*k,.41+1.79*e,true);
      glint(radius*.8,0,3.5);
    }
    c.restore();hit(mx,my,23+31*burst,'#ffbb42');
    glint(mx,my,9+10*k+31*burst,.72,'#30223f');glint(mx,my,5+6*k+21*burst,.72);
    if(burst)for(let i=0;i<5;i++){
      const a=T*i/5+u;
      glint(tx+cos(a)*(30+50*e),ty+sin(a)*(30+50*e),11*burst,a)
    }
  }else if(p.id==='010'){
    // Three staggered bamboo shoots, then a spray of fresh leaves.
    for(let j=-1;j<=1;j++){
      const a=r+.047*(j+1),b=h-.043*(1-j),v=ramp(u,a,b),s=sin(v*PI);
      const px=x+dx*v-sin(angle)*j*(26+18*s)*(1-v),py=y+dy*v+cos(angle)*j*(26+18*s)*(1-v)-31*s;
      if(u<b){
        c.save();c.translate(px,py);c.rotate(angle-.21*cos(PI*v)-j*.054);
        const length=12+31*k;
        line([-length,0],[8,0],'#bae27e',7);line([-length,0],[8,0],'#426f3c',4);
        for(let i=0;i<3;i++)line([-length*i/3,-3],[-length*i/3,3],'#fff9ac',1.8);
        leaf(9,0,14,0);leaf(-19,5*j,10,.56*j);c.restore();
      }
      const f=ramp(u,b,b+.21);
      if(f>0)for(let i=0;i<4;i++){
        const a=1.74*i+j*.45,d=9+f*(34+12*j);
        leaf(tx+cos(a)*d,ty+sin(a)*d+f*f*19,9-5*f,a+f*3)
      }
    }
    hit(tx,ty,42*burst,'#d8ff6e');
  }else if(p.id==='029'){
    // The skid begins below the hooves; wet clods follow ballistic arcs.
    const dir=dx<0?-1:1,trail=37*q;
    for(let i=0;i<16;i++){
      const b=r-.1+(i%5)*.021,fly=lerp(u,b,h+.19+i*.004);
      if(fly<=0||fly>=1)continue;
      const z=(15+i*5)*fly,cy=y+42-(115+9*i)*fly*(1-fly),cx=x-dir*(16+z+trail);
      const size=(2+i%4)*sin(fly*PI);
      c.save();c.translate(cx,cy);c.rotate(i+fly*T);c.beginPath();
      c.ellipse(0,0,size*1.27,size,0,0,T);c.fillStyle=i%2?'#915532':'#b8773f';c.fill();line([-size*.5,-size*.66],[size*.22,-size*.76],'#ffcf85',1.3);c.restore();
    }
    if(u>=r&&u<h+.07)for(let i=-1;i<=1;i++)line([x-dir*(34+19*k),y+18*i],[x-dir*7,y+20*i],'#fcd9a9',2.8);
    if(burst){
      ring(tx,ty,12+54*e,'#fdbc78',4*burst);hit(tx,ty,52*burst,'#ffab41');
      for(let i=0;i<12;i++){
        const a=T*i/12+u,d=14+(53+22*sin(i))*e;
        glint(tx+cos(a)*d,ty+sin(a)*d+12*e*e,10*burst,a,i%2?'#ffeb95':'#b46334')
      }
    }
  }else{
    // Ward remains attached to the caster, independent of the target.
    const r0=29+39*k+4*sin(u*T)+11*q;
    c.save();c.translate(x,y-8);c.beginPath();c.arc(0,0,r0,0,T);
    let g=c.createRadialGradient(0,0,0,0,0,r0);g.addColorStop(0,'#4ad6c200');g.addColorStop(.71,'#73eacd22');g.addColorStop(1,'#9afff39c');c.fillStyle=g;c.fill();
    ring(0,0,r0,'#c5ffed',1.7);ring(0,r0*.67,r0*.84,'#f5e198',1.3,r0*.27);
    for(let j=0;j<12;j++){
      const a=j*T/12+u*1.7,by=(u*1.36+j*.137)%1,px=cos(a)*r0,py=sin(a)*r0;
      ring(px*1.15,r0*(1-2*by),1.8+3.7*by,'#c0fdfb',1.15);
      if(!(j%2)){glint(px,py,6+4*sin(j+u*9),a);hit(px,py,11*burst,'#7bfff0')}
    }
    for(const s of [-1,1]){
      c.save();c.scale(s,1);c.translate(r0*.68,r0*.67);c.scale(k,k);
      for(let i=0;i<4;i++){
        let v=-i*7;line([0,v],[2,v-8],'#ffab89',3.2);
        line([2,v-7],[i%2?8:-7,v-12],'#ffd0a4',2);c.translate(1,0);
      }
      c.restore();
    }
    c.restore();
  }
  c.restore();return true
}
