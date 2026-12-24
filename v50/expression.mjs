function ellipse(c,x,y,w,h,color){
 c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=color;c.fill()
}
function curve(c,x,y,k,v,a,b,color,width){
 c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(k,v,a,b);c.lineWidth=width;c.strokeStyle=color;c.stroke()
}
export function paintExpression(c,j){
 const {s,eyeY,eyes,lipX,lipY,lensW,lensH}=j.studio;
 if(j.back)return;
 const blink=j.blink,emotion=j.pose?.emotion||0;
 const happy=j.act==='happy'||j.act==='greet';
 if(blink>.035)for(const x of eyes){
  const w=lensW*(j.side?.83:s.hair===10?.94:1.04)*(s.eyeShape==='wide'?1.13:1);
  c.save();c.globalAlpha*=blink;
  if(s.hair===10){
   const rise=lensH*(['wide','round'].includes(s.eyeShape)?.92:.79);
   c.fillStyle=j.studio.eyelid;c.beginPath();c.moveTo(x-w,eyeY-1.17);
   c.bezierCurveTo(x-w*.74,eyeY-rise*1.39,x+w*.74,eyeY-rise*1.47,x+w,eyeY-1.24);
   c.bezierCurveTo(x+w*.58,eyeY+rise*1.55,x-w*.58,eyeY+rise*1.61,x-w,eyeY-1.17);c.fill()
  }else ellipse(c,x,eyeY,w,lensH*(['wide','round'].includes(s.eyeShape)?1.12:.99),j.studio.eyelid);
  const lash=Math.min(w*.82,j.side?3.32:5.2);
  curve(c,x-lash,eyeY,x,eyeY+(happy?-3.2:2.8),x+lash,eyeY,'#4b3028',s.hair===10?1.11:1.54);c.restore()
 }
 if(s.accessory==='glasses'){
  const w=lensW,h=lensH;
  c.save();
  for(const x of eyes){
   c.strokeStyle='#5e4938';c.lineWidth=1.09;
   c.beginPath();c.ellipse(x,eyeY,w,h,0,0,Math.PI*2);c.stroke();
   curve(c,x-w*.65,eyeY-h*.43,x-w*.42,eyeY-h*.88,x,eyeY-h*.8,'#fff8de99',.86)
  }
  if(!j.side)curve(c,eyes[0]+w,eyeY,(eyes[0]+eyes[1])/2,eyeY-2.4,eyes[1]-w,eyeY,'#5e4938',1.24);
  else curve(c,eyes[0]-j.side*w,eyeY,(eyes[0]+j.studio.earX)/2,eyeY-1,j.studio.earX,j.studio.earY-1,'#5e4938',1.2);
  c.restore()
 }
 if(s.face==='beauty'){
  // Keep a tiny mark legible after the map camera downsamples the face.
  const ctm=c.getTransform?.(),pixel=ctm?Math.hypot(ctm.a,ctm.b):1;
  if(pixel<.5)ellipse(c,eyes[0]+j.studio.headW*.055,eyeY+j.studio.headH*.09,1.88,1.88,'#795741')
 }
 if(emotion>.03&&j.act!=='sleep'&&!j.side){
  c.save();c.globalAlpha*=emotion;
  const y=lipY;
  ellipse(c,lipX,y,6.47,3.6,j.studio.eyelid);
  curve(c,lipX-4.6,y,lipX,y+(happy?4.7:j.act==='hurt'?-3:.3),lipX+4.6,y,'#7e4034',1.31);
  c.restore()
 }
}
