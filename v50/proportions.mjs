// Front plates measured against a 240-unit square. The jaw, temples and
// brow come from each painting, not the outer silhouette of its hairstyle.
// The ruler is a reference only. Bangs may conceal the inferred hairline.
const front=[
 // brow, chin, cheek width
 [137,228, 90],[96,194,105],[114,233,112],[120,218,119],
 [121,215,111],[132,220,110],[105,193,138],[98,191,134],
 [95,189,131],[109,195,118],[210/407*240,380/407*240,212/413*240]
];
export function reference(s,marks){
 const [brow,chin,width]=s.gender==='female'&&s.hair===10?
  [201/418*240,375/418*240,205/428*240]:s.gender==='female'&&s.hair===0?[137,225,89]:front[s.hair];
 const third=(chin-brow)/480,fifth=width/1200,center=(marks.eyes[0]+marks.eyes[1])/2;
 const y=Array.from({length:4},(_,i)=>chin/240-(3-i)*third);
 const x=Array.from({length:6},(_,i)=>center+(i-2.5)*fifth);
 // Offsets preserve the artist's choice of pupil spacing and nose height.
 const eyes=marks.eyes.map((v,i)=>v-(center+(i?1:-1)*fifth));
 return {x,y,center,third,fifth,offsets:{eyes,nose:marks.z-y[2]}};
}

// The front, profile and rear paintings use the same coordinate conversion.
// A rear painting has neither a facial anchor nor a construction grid.
export function register(f,s,d,box){
 const {headX:x,headY:y,headW:w,headH:h}=box;
 const X=v=>x+w*v,Y=v=>y+h*v;
 const grid=d===0?{x:f.grid.x.map(X),y:f.grid.y.map(Y)}:null;
 const eyes=d===2?[]:f.eyes.map(X);
 const eyeY=Y(f.y),lipX=X(f.m),lipY=Y(f.t+({smile:.009,soft:-.007,pout:.009}[s.mouth]||0));
 const eyeSpan=grid?(grid.x[5]-grid.x[0])/5:w*(s.hair===10?.1:.104);
 const lensW=Math.min(eyeSpan*.798,eyes.length===2?(eyes[1]-eyes[0])*.425:Infinity);
 const lensH=Math.min(lensW*.85,h*(s.hair===10?.073:.089));
 return {grid,eyes,eyeY,lipX,lipY,earX:X(f.ear),earY:Y(f.r),lensW,lensH};
}

// Only the atelier's preview canvas can opt in. The field, save data and
// cached hairstyle textures never receive the guide.
const previews=new WeakSet();
export function showGuides(context,enabled){
 if(enabled)previews.add(context);else previews.delete(context);
}
export function drawGuides(c,grid){
 if(!grid||!previews.has(c))return;
 const {x,y}=grid,ext=4;
 c.save();c.lineCap='butt';c.lineJoin='round';
 const line=(x1,y1,x2,y2,color)=>{
  c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);
  c.strokeStyle='#12251d9e';c.lineWidth=.79;c.stroke();
  c.strokeStyle=color;c.lineWidth=.36;c.stroke()
 };
 c.setLineDash([1.55,.81]);
 for(const v of x)line(v,y[0]-ext,v,y[3]+ext,'#96fbea');
 for(const t of y)line(x[0]-ext,t,x[5]+ext,t,'#ffe8aa');
 c.setLineDash([]);
 c.font='600 4.7px "Microsoft JhengHei",Cubic11,sans-serif';c.textAlign='left';c.textBaseline='middle';
 for(const [i,txt] of ['髮際','眉線','鼻底','下巴'].entries()){
  c.fillStyle='#133329ed';c.fillRect(x[5]+ext+.73,y[i]-3.22,12.5,6.44);
  c.fillStyle='#fff0c0';c.fillText(txt,x[5]+ext+2.25,y[i])
 }
 c.textAlign='center';
 for(let i=0;i<5;i++){
  const v=(x[i]+x[i+1])/2;
  c.fillStyle='#103d36dc';c.beginPath();c.arc(v,y[0]-6.2,2.8,0,Math.PI*2);c.fill();
  c.fillStyle='#d2fff6';c.fillText(String(i+1),v,y[0]-6.1)
 }
 c.restore()
}
