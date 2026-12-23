/* Bantu companion art lab · sections derived from original transparent artwork. */
(()=>{
const TAU=Math.PI*2,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),{sin,cos,abs,sqrt,atan2,PI}=Math
const directions=['N','NE','E','SE','S','SW','W','NW']
const label={N:'北・背面',NE:'東北・背斜',E:'東・右側',SE:'東南・前斜',S:'南・正面',SW:'西南・前斜',W:'西・左側',NW:'西北・背斜'}
const native={N:'N',NE:'NW',E:'W',SE:'SW',S:'S',SW:'SW',W:'W',NW:'NW'}
const opposite={N:'S',NE:'SW',E:'W',SE:'NW',S:'N',SW:'NE',W:'E',NW:'SE'}
const isMirror=d=>['NE','E','SE'].includes(d)
const smooth=t=>{t=clamp(t);return t*t*(3-2*t)}
const ramp=(t,a,b)=>smooth((t-a)/(b-a))
const vec=d=>{let a=directions.indexOf(d)*TAU/8;return[sin(a),-cos(a)]}
const canvas=(w,h)=>{let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function choose(p,d){
 const desired=native[d],key=p.views[desired]?desired:'SW',v=p.views[key]
 return {...v,key,requested:d,complete:key===desired,mirror:isMirror(d),flip:v.flip!==isMirror(d)}
}
function layer(img,v){
 const W=img.width,H=img.height,body=canvas(W,H),b=body.getContext('2d');b.drawImage(img,0,0)
 let image=b.getImageData(0,0,W,H),raw=image.data,parts=[]
 const order={tail:0,wing:1,fin:1,leg:2,ear:3}
 for(let p of [...v.parts].sort((a,b)=>order[a.kind]-order[b.kind])){
  let [l,t,r,d]=p.rect.map((x,i)=>Math.round(x*(i%2?H:W))),px=p.pivot[0]*W,py=p.pivot[1]*H
  l=clamp(l,0,W-1);r=clamp(r,l+1,W);t=clamp(t,0,H-1);d=clamp(d,t+1,H)
  let tile=canvas(r-l,d-t),c=tile.getContext('2d'),im=c.createImageData(r-l,d-t)
  for(let y=t;y<d;y++)for(let x=l;x<r;x++){
   let k=(y*W+x)*4,j=((y-t)*(r-l)+x-l)*4,edge=Math.min(x-l,r-x-1,y-t,d-y-1)
   let join=p.kind==='leg'?Math.max(0,y-py):p.kind==='ear'?Math.max(0,py-y):abs(x-px)
   let strength=clamp(edge/3),a=raw[k+3]*strength
   im.data[j]=raw[k];im.data[j+1]=raw[k+1];im.data[j+2]=raw[k+2];im.data[j+3]=a
   raw[k+3]*=1-strength*smooth(join/(p.kind==='leg'?9:12))
  }
  c.putImageData(im,0,0);parts.push({...p,img:tile,l,t,px,py})
 }
 b.putImageData(image,0,0)
 let original=canvas(W,H);original.getContext('2d').drawImage(img,0,0)
 return {img,body,parts,v,W,H,original}
}
function eyes(c,R,t,emotion,force){
 if(!R.v.eyes?.length)return
 let loop=(t+.72)%3.7,blink=force?1:loop<.18?sin(loop/.18*PI):0
 if(emotion==='sleep')blink=1
 if(emotion==='happy')blink=Math.max(blink,.58)
 if(blink<.05&&!['alert','scared','angry'].includes(emotion))return
 let src=R.original.getContext('2d')
 for(let [u,v] of R.v.eyes){
  let x=u*R.W,y=v*R.H,r=Math.max(2,R.W*.0145),patch=src.getImageData(clamp(Math.round(x-r),0,R.W-1),clamp(Math.round(y-r*2.6),0,R.H-1),1,1).data
  if(patch[3]<100)continue
  if(blink<.1&&['alert','scared','angry'].includes(emotion)){
   c.save();c.beginPath();c.ellipse(x,y,r*1.5,r*1.33,0,0,TAU);c.clip()
   let factor=emotion==='angry'?.82:1.18
   c.drawImage(R.original,x-r,y-r,r*2,r*2,x-r,y-r*factor,r*2,r*2*factor)
   c.restore()
   if(emotion==='angry'){c.save();c.strokeStyle='#6b4948';c.globalAlpha=.63;c.lineWidth=1.3;c.beginPath();c.moveTo(x-r*.8,y-r*.8);c.lineTo(x+r*.8,y-r*.18);c.stroke();c.restore()}
   continue
  }
  c.save();c.globalAlpha=clamp(blink*1.15)
  c.beginPath();c.ellipse(x,y,r*1.22,r*.86,0,0,TAU);c.fillStyle='rgb('+patch[0]+','+patch[1]+','+patch[2]+')';c.fill()
  c.beginPath();c.moveTo(x-r,y);c.quadraticCurveTo(x,y+(emotion==='happy'?-r*.65:r*.40),x+r,y);c.strokeStyle='#4d3940';c.lineWidth=Math.max(1,R.W*.003);c.stroke();c.restore()
 }
}
function period(p,m){return m===3?p.skill.duration:m===4?4.8+p.weight*.3:m===2?2.1+p.weight*.12:m===5?3.7:m===6?2.8:m===1?4:4.2}
function motion(p,mode,t,u,pace,emotion){
 let fast=(pace==='run'||mode===1)?.1:0,dt=t/(p.pace/1000)*(pace==='run'?1.55:1),a=dt*TAU,active=mode<2
 let flap=sin(a*(p.anatomy.wings?1.8:1)),step=sin(a),air=p.gait==='飛行'||p.gait==='浮游'||p.gait==='洄游'
 let hop=active?(air?13+6*sin(a):p.gait==='跳躍'?18*abs(sin(a)):2.3*abs(sin(a))):air?11+3*cos(t*2):0
 let breath=1+.011*sin(t*TAU/2.8)+(emotion==='scared'?.010*sin(t*24):0)
 if(emotion==='happy')hop+=3*abs(sin(t*7));if(emotion==='sleep')hop*=.2
 return {active,a,hop,breath,flap,fast,step,emotion,lean:emotion==='scared'?.019*sin(t*19):active?.025*sin(a):0}
}
function pose(c,R,p,x,y,s,d,m,st,opts,rider){
 let v=R.v,bottom=v.bounds[3],top=v.bounds[1],span=v.bounds[2]-v.bounds[0],scale=s/Math.max(R.W,R.H)
 let ground=ctx=>{ctx.save();ctx.translate(x,y);ctx.scale(1,.24);ctx.fillStyle='rgba(55,40,31,.22)';ctx.beginPath();ctx.ellipse(0,0,s*span*.47,22-st.hop*.11,0,0,TAU);ctx.fill();ctx.restore()}
 if(!opts.transparent)ground(c);c.save();c.translate(x,y-st.hop);c.rotate(st.lean||0);c.scale(scale*(v.flip?-1:1),scale*st.breath);c.translate(-R.W/2,-R.H*bottom)
 let show=opts.rig
 function drawPart(z){
  let k=z.kind,phase=st.a+z.phase,rot=k==='leg'?(st.active?sin(phase)*(.25+st.fast):0):k==='wing'?sin(phase*(p.anatomy.wings?1.6:1))*.23:k==='fin'?sin(phase)*.18:k==='tail'?sin(phase*.6)*.22:sin(phase*.6)*.095+(st.emotion==='scared'?.10:0)
  let dy=k==='leg'&&st.active?-Math.max(0,cos(phase))*R.H*.035:0
  c.save();c.translate(z.px,z.py+dy);c.rotate(rot);c.drawImage(z.img,z.l-z.px,z.t-z.py);c.restore()
 }
 let mount=m===1&&opts.mount==='saddle'&&rider,back=d==='N'||d==='NW'||d==='NE'
 let [sx,sy]=opts.seat||v.seat
 if(v.flip){sx=1-sx} // seat stored in screen-facing normalized coordinates
 let atX=sx*R.W,atY=sy*R.H
 const riderScale=(opts.riderHeightRatio??(p.weight===2?0.52:0.59))*R.H
 const rb=rider&&rider.bounds
 function person(){
  if(!mount)return
  let ri=rider.img||rider, rw=ri.width,rh=ri.height
  let height=riderScale/(rb?Math.max(.35,rb[3]-rb[1]):1),width=height*rw/rh
  let anchor=rb?rb[1]+(rb[3]-rb[1])*.63:.67
  c.save();c.translate(atX,atY);c.scale(v.flip?-1:1,1)
  if(rider.mirror)c.scale(-1,1)
  c.translate(0,-abs(sin(st.a))*.008*R.H);c.rotate(.025*cos(st.a))
  c.drawImage(ri,-width*.5,-height*anchor,width,height);c.restore()
 }
 for(let z of R.parts.filter(z=>['tail','wing','fin'].includes(z.kind)))drawPart(z)
 if(mount&&back)person()
 c.drawImage(R.body,0,0)
 for(let z of R.parts.filter(z=>['leg','ear'].includes(z.kind)))drawPart(z)
 eyes(c,R,st.time||0,st.emotion,opts.blink)
 if(mount&&!back){
  person()
  // Restore only the foreground head/neck above the saddle. Limits rider clipping on long-neck forms.
  if(p.anatomy.ears||p.anatomy.wings){
   let bx=v.flip?atX+R.W*.04:atX-R.W*.27
   c.save();c.beginPath();c.rect(bx,Math.max(0,atY-R.H*.28),R.W*.23,R.H*.26);c.clip();c.drawImage(R.original,0,0);c.restore()
  }
 }
 if(show){for(let z of R.parts){c.strokeStyle=z.kind==='leg'?'#f9d05c':'#90e5dc';c.lineWidth=2;c.strokeRect(z.l,z.t,z.img.width,z.img.height);c.fillStyle='#fff';c.beginPath();c.arc(z.px,z.py,4.4,0,TAU);c.fill()}if(mount){c.strokeStyle='#fff';c.beginPath();c.arc(atX,atY,8,0,TAU);c.stroke()}}
 c.restore()
}
function draw(c,p,R,rider,land,m,t,enemy,Q,opts={}){
 const dur=period(p,m),u=(t%dur)/dur,dir=opts.dir||'SW',motionMode=m===6?5:m,st=motion(p,m,t,u,opts.pace||'walk',opts.emotion||'calm')
 st.time=t
 const [dx,dy]=vec(dir),scale=c.canvas.width/720
 c.save();c.scale(scale,c.canvas.height/350)
 c.fillStyle='#e7d9b9';c.fillRect(0,0,720,350)
 if(land)c.drawImage(land,-20,-70,760,390)
 let g=c.createLinearGradient(0,125,0,350);g.addColorStop(0,'#e9daba00');g.addColorStop(.54,'#e9d8b4df');g.addColorStop(1,p.gait==='洄游'?'#72a5ae':'#c5b58d');c.fillStyle=g;c.fillRect(0,125,720,225)
 const oval=(x,y,rx,ry,col,alpha=1)=>{c.save();c.globalAlpha=clamp(alpha);c.fillStyle=col;c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,TAU);c.fill();c.restore()}
 const stroke=(pts,col,w=2,alpha=1)=>{c.save();c.globalAlpha=clamp(alpha);c.lineJoin=c.lineCap='round';c.beginPath();for(let i=0;i<pts.length;i+=2)i?c.lineTo(pts[i],pts[i+1]):c.moveTo(pts[i],pts[i+1]);c.strokeStyle=col;c.lineWidth=w;c.stroke();c.restore()}
 const ring=(x,y,rx,ry,col,a,w=2)=>{c.save();c.globalAlpha=clamp(a);c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(x,y,Math.max(.2,rx),Math.max(.2,ry),0,0,TAU);c.stroke();c.restore()}
 const glow=(x,y,r,col,a=1)=>{if(r<=0)return;let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#fff8df');g.addColorStop(.35,col);g.addColorStop(1,col+'00');oval(x,y,r,r,g,a)}
 for(let i=0;i<70;i++){let xx=(i*197+(m<2?-dx*t*54:0)+2000)%780-28,yy=202+i*43%145;oval(xx,yy,2+i%5,1.2,i%3?'#f8e8c1':'#66583b',.20)}
 function person(x,y,leaf=false){
  if(!rider)return
  let r=rider.img||rider,b=rider.bounds||[0,0,1,1],sz=leaf?112:130,ar=r.width/r.height,height=sz/Math.max(.3,b[3]-b[1]),width=height*ar
  if(leaf){oval(x,y+7,54,9,'#354d30',.25);oval(x,y,55,10,'#6d9b62');stroke([x-50,y,x+48,y-2],'#c6dca0',2)}
  else oval(x,y,22,7,'#453d2c',.2)
  c.save();c.translate(x,y-abs(sin(st.a))*(leaf?2:5));if(rider.mirror)c.scale(-1,1)
  if(leaf)c.drawImage(r,-width/2,-height*b[3],width,height)
  else{
   // Screen-direction-specific stride keeps soles near the ground.
   let hip=-37,walk=st.a,vertical=abs(dx)<.4
   for(let k=0;k<2;k++){
    let phase=walk+k*PI,step=sin(phase)*15,raise=Math.max(0,cos(phase))*11,xx=(k?7:-7)+(vertical?0:step),yy=-3-raise
    stroke([(k?6:-6),hip,xx*.65,-19-raise*.25,xx,yy],k?'#716d79':'#505665',10)
    stroke([xx,yy-2,xx+(vertical?0:dx*7),yy+2],k?'#765537':'#583f2c',7)
   }
   let cut=b[1]+(b[3]-b[1])*.63,headH=(cut-b[1])*height
   c.drawImage(r,0,b[1]*r.height,r.width,(cut-b[1])*r.height,-width/2,-38-headH,width,headH+2)
  }c.restore()
 }
 function flare(x,y,col,a=1,r=35){glow(x,y,r,col,a);for(let i=0;i<7;i++){let z=i*TAU/7+t*2;stroke([x+cos(z)*r*.2,y+sin(z)*r*.2,x+cos(z)*r,y+sin(z)*r],i%2?col:'#fff4dc',2,a)}}
 function cast(k,x,y,tx,ty,z){
  let s=k.skill,phase=s.release,release=ramp(z,phase,phase+.28),hit=ramp(z,.72,.82),fade=1-ramp(z,.82,1),charge=ramp(z,.02,phase)
  let ax=x+(tx-x)*release,ay=y+(ty-y)*release-s.arc*sin(PI*release),col=s.primary,sub=s.secondary
  function particle(x,y,r,a,j){
   if(s.shape==='bolt'){stroke([x-r,y+r,x,y-r,x-r*.25,y,x+r,y-r*.6],col,3,a)}
   else if(s.shape==='crystal'||s.shape==='stone'){c.save();c.globalAlpha=clamp(a);c.translate(x,y);c.rotate(j+t);c.fillStyle=col;c.beginPath();c.moveTo(0,-r);c.lineTo(r*.55,-r*.2);c.lineTo(r*.35,r*.75);c.lineTo(-r*.45,r*.6);c.lineTo(-r*.6,-r*.1);c.closePath();c.fill();c.restore()}
   else if(['petal','feather','drop'].includes(s.shape)){c.save();c.translate(x,y);c.rotate(j+t*3);oval(0,0,r*.45,r,col,a);stroke([0,-r,0,r*.85],sub,1,a);c.restore()}
   else{glow(x,y,r,col,a);stroke([x-r*.42,y,x+r*.42,y],sub,1.3,a);stroke([x,y-r*.42,x,y+r*.42],sub,1.3,a)}
  }
  if(z<phase){ring(x,y,10+26*charge,8+18*charge,col,.8,2);for(let i=0;i<8+s.charges;i++){let a=i*TAU/(8+s.charges)+t*3,r=35*(1-charge)+7;particle(x+cos(a)*r,y+sin(a)*r,4+charge*3,charge,i)}}
  if(s.type==='strike'){
   if(release>0&&z<.9){let r=40+18*k.weight;c.save();c.globalAlpha=fade;c.strokeStyle=col;c.lineWidth=9;c.beginPath();c.arc(tx,ty,r,-1.7+release,1.4+release);c.stroke();c.restore();flare(tx,ty,col,hit*fade,40)}
  }else if(s.type==='beam'){
   if(release>0){let pts=[];for(let j=0;j<=14;j++){let q=j/14;pts.push(x+(ax-x)*q,y+(ay-y)*q+sin(q*25+t*20)*7)}stroke(pts,col,15*fade,.75);stroke(pts,sub,4*fade);glow(ax,ay,35,col,fade)}
  }else if(s.type==='volley'){
   for(let j=0;j<3+s.charges+s.cadence;j++){let f=ramp(z,phase+j*.045,phase+.29+j*.045),xx=x+(tx-x)*f,yy=y+(ty-y)*f-(s.arc+j*s.spread/4)*sin(PI*f);if(f>0&&f<1) {stroke([xx,yy,xx-(tx-x)*.075,yy+6],sub,3,fade);particle(xx,yy,9,fade,j)}if(f>=1)flare(tx,ty,col,fade*.45,24+j*2)}
  }else if(s.type==='vortex'){
   if(release>0)for(let j=0;j<10+s.charges*2;j++){let a=j*TAU/11+t*5,rr=16+release*(30+s.spread);particle(ax+rr*cos(a),ay+rr*.65*sin(a),8,fade,j)}
  }else if(s.type==='ward'||s.type==='field'){
   let xx=s.type==='ward'?x:tx,yy=s.type==='ward'?y+54:ty+36,rr=(20+82*release)*(1+k.weight*.07)
   ring(xx,yy,rr,rr*.38,col,charge*fade,4);ring(xx,yy,rr*.7,rr*.26,sub,charge*fade)
   for(let j=0;j<8+s.charges;j++){let a=j*TAU/(8+s.charges)+t*.9;particle(xx+cos(a)*rr,yy+sin(a)*rr*.38-33-15*sin(a+t*2),8,charge*fade,j)}
   if(s.type==='ward')glow(x,y,72*charge,col,.3*fade)
  }else if(release>0){for(let j=0;j<4;j++)glow(ax+(x-tx)*j*.024,ay+3*j,23-j*4,col,fade*(1-j*.19));particle(ax,ay,23,fade,t)}
  if(hit>0&&s.type!=='ward'){
   flare(tx,ty,col,hit*fade,34+10*k.weight)
   // Identity cue: the silhouette/motif of its species survives releases and hit effects.
   let radius=(24+s.spread*hit)*(1+k.weight*.1),a=fade*hit
   c.save();c.translate(tx,ty);c.globalAlpha=clamp(a)
   if(s.motif==='claw'||s.motif==='pincer'){
    for(let j=-1;j<=1;j++){c.save();c.translate(j*14,0);c.rotate(-.45+j*.06);stroke([-3,-radius,6,-radius*.25,-3,radius],col,4);c.restore()}
   }else if(s.motif==='horn'){stroke([-radius,-radius*.7,-radius*.55,radius*.10,0,radius*.43,radius*.55,radius*.1,radius,-radius*.7],col,5)}
   else if(s.motif==='shell'||s.motif==='gear'){
    ring(0,0,radius,radius,sub,1,3);for(let j=0;j<10;j++){let q=j*TAU/10;stroke([cos(q)*radius,sin(q)*radius,cos(q)*(radius+8),sin(q)*(radius+8)],col,4)}
   }else if(s.motif==='wave'||s.motif==='cloud'){
    for(let j=-1;j<=1;j++){let pts=[];for(let i=0;i<=24;i++)pts.push(-radius+i*radius/12,j*11+sin(i*.55+t*5)*8);stroke(pts,col,3)}
   }else if(s.motif==='leaf'||s.motif==='feather'){
    for(let j=0;j<6;j++){let q=j*TAU/6+t*.5;c.save();c.translate(cos(q)*radius,sin(q)*radius);c.rotate(q);oval(0,0,15,4,col);stroke([-10,0,10,0],sub,1);c.restore()}
   }else if(s.motif==='note'){
    for(let j=0;j<4;j++){let q=j*TAU/4;oval(cos(q)*radius,sin(q)*radius,6,4,col);stroke([cos(q)*radius+5,sin(q)*radius,cos(q)*radius+5,sin(q)*radius-18],sub,2)}
   }else if(s.motif==='gem'||s.motif==='star'){
    let pts=[];for(let j=0;j<=10;j++){let q=j*TAU/10,r=radius*(j%2?.46:1);pts.push(cos(q)*r,sin(q)*r)}stroke(pts,sub,2)
   }else{let pts=[];for(let j=0;j<24;j++){let q=j*.27+t*.8;pts.push(cos(q)*radius*j/24,sin(q)*radius*j/24)}stroke(pts,col,4)}
   c.restore()
  }
 }
 const sz= p.weight===2?210:p.weight===1?191:174
 if(m===0||m===1){
  let dist=opts.pace==='run'?74:48,move=sin(u*TAU)*dist,x=360+dx*move,y=265+dy*move*.32
  if(m===0){let px=x+dx*158,py=y+dy*55;person(px,py,p.gait==='洄游');x-=dx*60;y-=dy*20}
  if(m===1&&opts.mount==='leaf'){person(x-dx*129,y-dy*44,true);x+=dx*42;y+=dy*15}
  let safeSize=m===1&&opts.mount==='saddle'?Math.min(213,sz):sz
  pose(c,R,p,x,y,safeSize,dir,m,st,opts,rider)
 }else if(m===4&&enemy&&Q){
  let second=u>=.5,z=(u*2)%1,att=second?enemy:p,attR=second?Q:R,def=second?p:enemy,defR=second?R:Q
  let axisX=abs(dx)>.3?dx:0,axisY=dy,ax0=360-dx*165,ay0=255-dy*62,bx0=360+dx*165,by0=255+dy*62,a=second?bx0:ax0,b=second?ax0:bx0,aa=second?by0:ay0,bb=second?ay0:by0,side=second?-1:1,advance=att.skill.type==='strike'?ramp(z,0,.37)-ramp(z,.5,.93):0
  let recoil=ramp(z,.70,.78)-ramp(z,.8,1)
  pose(c,defR,def,b+dx*side*recoil*23,bb+dy*side*recoil*12,154,second?dir:opposite[dir],m,{...st,hop:5*recoil,active:false},{...opts,mount:null},null)
  let xx=a+dx*side*advance*150,yy=aa+dy*side*advance*55
  pose(c,attR,att,xx,yy,154,second?opposite[dir]:dir,m,{...st,hop:st.hop+15*advance,active:advance>0},{...opts,mount:null},null)
  cast(att,xx,yy-72,b,bb-72,z)
 }else if(m===2||m===3){
  let ax=410-dx*70,ay=281-dy*20,tx=ax+dx*(abs(dx)>.4?220:110),ty=ay+dy*34-86
  let surge=m===2?ramp(u,.11,.40)-ramp(u,.51,.93):p.skill.type==='strike'?ramp(u,.18,.44)-ramp(u,.61,.94):0
  tx=clamp(tx,83,640);ty=clamp(ty,95,260)
  if(m===2){ring(tx,ty+64,34,10,'#b7a783',.65);ring(tx,ty,20,20,'#ffefd1',.8);stroke([tx-7,ty,tx+7,ty],'#e5cfaa',2);stroke([tx,ty-7,tx,ty+7],'#e5cfaa',2)}
  pose(c,R,p,ax+dx*surge*130,ay+dy*surge*28,sz,dir,m,{...st,hop:st.hop+12*surge,active:surge>.03},opts,null)
  cast(m===2?{...p,skill:{...p.skill,type:'strike',release:.39}}:p,ax+dx*surge*90,ay-100,tx,ty,u)
 }else{
  pose(c,R,p,360,291,Math.min(239,sz+20),dir,m,st,opts,null)
 }
 if(opts.emotion&&opts.emotion!=='calm'){
 const e={happy:'♥',alert:'!',scared:'…',sleep:'Z z',angry:'✦'}[opts.emotion]
 if(e){c.save();c.font='bold 26px sans-serif';c.textAlign='center';c.fillStyle=opts.emotion==='angry'?'#d47556':'#89614e';c.fillText(e,360+25*sin(t*1.2),53+4*cos(t*3));c.restore()}
 }
 c.restore()
}
function spritePeriod(p,m,pace='walk'){return m<2?p.pace/1000/(pace==='run'?1.55:1):m===5?2.8:period(p,m)}
function sprite(c,p,R,m,t,opts={},rider=null){
 let dir=opts.dir||'SW',dur=spritePeriod(p,m,opts.pace),u=(t%dur)/dur,st=motion(p,m,t,u,opts.pace||'walk',opts.emotion||'calm')
 st.time=t
 let size=Math.min(c.canvas.width,c.canvas.height),v=R.v,sz=size*(m===1&&opts.mount==='saddle'?.72:.91)
 st.hop*=size/240
 if(m===2||m===3||m===4){let a=ramp(u,.06,.26)-ramp(u,.45,.8);st.breath*=1+.04*a;st.hop+=size*.065*a;st.active=a>.06;st.lean=vec(dir)[0]*(.08*a-.05*ramp(u,0,.18))}
 c.clearRect(0,0,c.canvas.width,c.canvas.height)
 pose(c,R,p,c.canvas.width/2,c.canvas.height*.89,sz,dir,m,st,{...opts,transparent:true,seat:opts.seat||v.seat},rider)
}
globalThis.BantuRig={choose,layer,draw,sprite,spritePeriod,period,label,directions,opposite}
})()
