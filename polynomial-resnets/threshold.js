// A family of closed curves on a torus. Scrolling takes the same parameter
// around the torus to the unit circle in Example 3.14.
function threshold(section){
 const canvas=section.querySelector('canvas'),ctx=canvas.getContext('2d'),stage=section.querySelector('.binding')
 const {cos,sin,PI}=Math,twopi=PI*2,ink='#171811',paper='#fffefa',vermilion='#b32b16'
 let width,height,dpr,progress=0,drag=null,angle=.74,twist=0,tilt=0,paused=false,last=0,dirty=true,started=false
 const smooth=(a,b,x)=>{let v=Math.max(0,Math.min(1,(x-a)/(b-a)));return v*v*(3-2*v)}
 const quote=section.querySelector('.changing'),opening=section.querySelector('.opening'),resolution=section.querySelector('.resolution'),line=section.querySelector('.instruction')
 const font='KaTeX_Main,Times,serif'
 // Cache the individual sorts once, then place them on the moving parallels.
 const atlas=document.createElement('canvas'),pen=atlas.getContext('2d')
 const letters=[...new Set(paperInk+'α² + β² = 1   F(x)   ∞   ')]
 const lookup=new Map(letters.map((l,i)=>[l,i]))
 atlas.width=32*48;atlas.height=48*Math.ceil(letters.length/32)
 function typeset(){
  pen.clearRect(0,0,atlas.width,atlas.height)
  pen.font='36px '+font;pen.fillStyle=ink;pen.textAlign='center'
  letters.forEach((ch,i)=>pen.fillText(ch,i%32*48+24,Math.floor(i/32)*48+35))
  dirty=true
 }
 typeset();document.fonts.ready.then(typeset)
 let seed=13
 function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
 const dust=Array.from({length:1900},()=>[random()*twopi,random()*twopi,random()**3,random()])
 const ribbon=Array.from({length:45},(_,j)=>{
  let n=103+Math.floor(19*cos(twopi*j/45))
  return Array.from({length:n},(_,i)=>lookup.get(paperInk[(j*647+i)%paperInk.length]))
 })
 function resize(){
  width=canvas.clientWidth;height=canvas.clientHeight;dpr=Math.min(2,devicePixelRatio)
  canvas.width=width*dpr;canvas.height=height*dpr;dirty=true
 }
 function draw(now){
  if(now-last<30&&!dirty)return;let dt=Math.min(.06,(now-last)/1000);last=now
  let rect=section.getBoundingClientRect(),top=$('header').offsetHeight
  let p=Math.max(0,Math.min(1,(top-rect.top)/Math.max(1,rect.height-stage.offsetHeight-parseFloat(getComputedStyle(section).paddingBottom))))
  if(reduce)p=p<.48?0:1
  if(Math.abs(p-progress)>.00001){progress=p;dirty=true}
  if(!dirty&&(paused||reduce||drag))return
  dirty=false
  if(!drag&&!paused&&!reduce){angle+=dt*(.18+p*.18);twist+=dt*.058}
  const q=smooth(.04,.92,p),flat=smooth(.46,.94,p),fade=1-smooth(.58,.95,p)
  opening.style.opacity=p<.215?1:0
  quote.style.opacity=p>=.215&&p<.65?1:0
  resolution.style.opacity=p>=.65?1:0
  line.style.opacity=1-smooth(.02,.2,p)
  const unit=Math.min(width/818,height/516);let cx=width/2,cy=height*.5
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height)
  const swing=.27*sin(twist*2)+tilt
  let radius=unit*(241+70*sin(q*PI)-39*q)
  const yaw=(1-q)*(-.31+swing*.18)+.68*sin(q*PI)
  let A=cos(yaw),B=sin(yaw)
  const axis=(1-q)*(.98+swing*.35)+.42*sin(q*twopi)
  let C=cos(axis),S=sin(axis)
  const rot=twist*.37+q*1.32
  function project(u,v,offset=0){
   let wave=3*u+twist*2+q*2
   let tube=(1-q)*(.37+.055*cos(2*u-twist)+offset)
   let V=v+2*u+.52*sin(3*u+twist)
   let r=1+tube*cos(V)+(1-q)*.07*cos(wave)
   let x=r*cos(u), y=r*sin(u)
   let z=tube*sin(V)+(1-q)*(.34*sin(2*u-twist)+.09*cos(3*u+twist))
   let b=C*y-S*z,depth=S*y+C*z, f=1/(1-.14*depth)
   return [cx+radius*(x*A-b*B)*f,cy-radius*(x*B+b*A)*f,depth]
  }
  // Fit the torus for every view, including pointer-driven rotations.
  let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity
  for(let i=0;i<56;i++)for(let j=0;j<14;j++){
   let [x,y]=project(twopi*i/56,twopi*j/14)
   x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)
  }
  let fit=Math.min(width*.89/(x1-x0),height*.83/(y1-y0))
  let ratio=fit*(1-flat)+flat
  cx-=(1-flat)*ratio*((x1+x0)/2-cx)
  cy-=(1-flat)*ratio*((y1+y0)/2-cy)
  radius*=ratio
  function path(points,color,l,alpha=1){
   ctx.strokeStyle=color;ctx.lineWidth=l;ctx.globalAlpha=alpha;ctx.beginPath()
   for(let i=0;i<points.length;i++){let pt=points[i];if(i)ctx.lineTo(pt[0],pt[1]);else ctx.moveTo(pt[0],pt[1])}
   ctx.stroke()
  }
  function dot(pt,r,col,alpha=1){ctx.fillStyle=col;ctx.globalAlpha=alpha;ctx.beginPath();ctx.arc(pt[0],pt[1],r,0,twopi);ctx.fill()}
  const arc=(fn,n=210)=>Array.from({length:n+1},(_,i)=>fn(twopi*i/n))
  if(fade>.001){
   ctx.fillStyle=ink
   for(let [u,v,d,z] of dust){
    let pt=project(u+twist*.36,v+twist,d*.58)
    let size=unit*(.6+z*1.6)
    ctx.globalAlpha=(.72-d*.42)*fade*smooth(0,30,Math.min(pt[1],height-pt[1],pt[0],width-pt[0]))
    ctx.fillRect(pt[0],pt[1],size,size)
   }
   // Fine engraved parallels and ribs. The sparse outer lines open as the
   // reader scrolls, leaving a single curve with the same moving point.
   for(let j=0;j<96;j++){
    let v=j*twopi/96+rot
    path(arc(u=>project(u,v)),ink,Math.max(.32,.66*unit),(.19+.085*cos(v*4))*fade)
   }
   for(let j=0;j<56;j++){
    let u=j*twopi/56+rot*.65
    path(arc(v=>project(u,v),46),ink,.52,.22*fade)
   }
   for(let j=0;j<ribbon.length;j++){
    let row=ribbon[j],n=row.length,v=j*twopi/ribbon.length+rot
    for(let i=0;i<n;i++){
     let ch=row[i];if(ch===lookup.get(' '))continue
     let u=twopi*i/n+twist*.28+q*2+j*.018
     let pt=project(u,v),to=project(u+.004,v),dx=to[0]-pt[0],dy=to[1]-pt[1],len=Math.hypot(dx,dy)
     let size=unit*(13+5.8*pt[2])*Math.min(1,len/(.77*unit))
     if(size<1||!len)continue
     let fx=dx/len*dpr,fy=dy/len*dpr
     ctx.setTransform(fx,fy,-fy,fx,pt[0]*dpr,pt[1]*dpr)
     ctx.globalAlpha=Math.min(1,.61+.36*pt[2])*fade
     ctx.drawImage(atlas,(ch%32)*48,Math.floor(ch/32)*48,48,48,-size*.5,-size*.5,size,size)
    }
   }
   ctx.setTransform(dpr,0,0,dpr,0,0)
  }
  // An orbit of legible type follows the very same parameter as the ink.
  if(fade>.01&&width>500){
   const words='POLYNOMIAL RESIDUAL NETWORKS ARE GENERICALLY IDENTIFIABLE   ·   DAHLGREN   ·   MARCHETTI   ·   KOHN   ·   '
   ctx.font=(13*unit)+'px KaTeX_Main,serif'
   ctx.textAlign='center'
   ctx.globalAlpha=.77*fade
   for(let i=0;i<words.length;i++){
    let u=i*twopi/words.length-twist*.16,pt=project(u,1.08,.085),next=project(u+.01,1.08,.085)
    let a=Math.atan2(next[1]-pt[1],next[0]-pt[0])
    if(Math.hypot(next[1]-pt[1],next[0]-pt[0])<1.25*unit)continue
    ctx.save();ctx.translate(...pt.slice(0,2));ctx.rotate(a);ctx.fillStyle=ink;ctx.fillText(words[i],0,4*unit);ctx.restore()
   }
  }
  if(flat>0){
   for(let j=0;j<2;j++)path(j?[[cx,cy-radius*1.09],[cx,cy+radius*1.09]]:[[cx-radius*1.09,cy],[cx+radius*1.09,cy]],ink,.8,flat*.58)
   let x=cx+radius*cos(angle),y=cy-radius*sin(angle)
   path([[cx,cy],[x,y]],ink,1,flat)
   path([[cx,cy],[x,cy],[x,y]],vermilion,1.8,flat)
   let fontSize=Math.max(16,unit*25)
   ctx.font=fontSize+'px '+font;ctx.fillStyle=ink;ctx.globalAlpha=flat;ctx.textAlign='center'
   ctx.fillText('α',cx+1.15*radius,cy+5);ctx.fillText('β',cx,cy-radius*1.13)
   dot([cx,cy],2.5,ink,flat)
  }
  let orbit=arc(u=>project(u,0),330)
  path(orbit,paper,3.8,1-flat);path(orbit,vermilion,1.45)
  let pt=project(angle,0)
  dot(pt,Math.max(6,10*unit),paper);dot(pt,Math.max(4,7*unit),vermilion)
  ctx.globalAlpha=1
  section.querySelector('.numbers').textContent='α = '+fmt(cos(angle))+'      β = '+fmt(sin(angle))
 }
 function adjust(e){
  let b=canvas.getBoundingClientRect(),x=e.clientX-b.left-width/2,y=e.clientY-b.top-height/2
  if(progress>.65)angle=Math.atan2(-y,x)
  else if(drag){twist=drag.t+(x-drag.x)*5/width;angle=drag.a+(x-drag.x)*7/width;tilt=drag.b+Math.max(-1.3,Math.min(1.3,(y-drag.y)*3/height))}
  dirty=true
 }
 canvas.onpointerdown=e=>{
  let b=canvas.getBoundingClientRect()
  drag={x:e.clientX-b.left-width/2,y:e.clientY-b.top-height/2,a:angle,t:twist,b:tilt}
  canvas.setPointerCapture(e.pointerId);adjust(e)
 }
 canvas.onpointermove=e=>{if(drag)adjust(e)}
 canvas.onlostpointercapture=()=>{drag=null;dirty=true}
 canvas.tabIndex=0
 canvas.setAttribute('aria-label','Move the weights around the circle using left and right. Space pauses the motion.')
 canvas.onkeydown=e=>{
  if(e.key===' '){section.querySelector('.still').click();e.preventDefault()}
  if(['ArrowRight','ArrowLeft'].includes(e.key)){let n=e.key==='ArrowRight'?.1:-.1;angle+=n;twist+=n;paused=true;section.querySelector('.still').textContent='Play';e.preventDefault()}
  dirty=true
 }
 section.querySelector('.still').onclick=()=>{paused=!paused;dirty=true;section.querySelector('.still').textContent=paused?'Play':'Pause'}
 if(reduce)section.querySelector('.still').hidden=true
 return {paint:draw,resize,activate(){started=true},state:()=>({key:'cover'}),angle:()=>angle}
}
