// Cover figure: the fibre through one parameter, with and without the skip.
// Scalar, unbiased, depth two, sigma(z)=z^3, parameter (w,v) in the plane.
//   plain   h(x) = (v (w x)^3)^3 = v^3 w^9 x^9          fibre {v^3 w^9 = 1}: a curve
//   ResNet  f(x) = u + (v u)^3,  u = x + (w x)^3        fibre {(1,1)}: a point
// With a = w^3, b = v^3 the ResNet output is x + (a+b)x^3 + 3ab x^5 + 3a^2b x^7 + a^3b x^9.
function fiberCover(section){
 const canvas=section.querySelector('canvas'),ctx=canvas.getContext('2d')
 const ink='#171811',paper='#faf7f0',red='#b32b16',muted='#8d8677',font='KaTeX_Main,Times,serif'
 const {sin,cos,exp,abs,sign,PI}=Math
 let W,H,dpr,phase=.9,paused=false,last=0,drag=null,manual=null
 const opening=section.querySelector('.opening'),changing=section.querySelector('.changing'),resolution=section.querySelector('.resolution'),line=section.querySelector('.instruction')
 const smooth=(a,b,x)=>{let v=Math.max(0,Math.min(1,(x-a)/(b-a)));return v*v*(3-2*v)}
 const R=2.75 // half-width of the plotted window in each coordinate
 function resize(){W=canvas.clientWidth;H=canvas.clientHeight;dpr=Math.min(2,devicePixelRatio);canvas.width=W*dpr;canvas.height=H*dpr}
 // Position on the fibre {v^3 w^9 = 1}, positive branch.
 const along=s=>{const w=exp(.34*sin(s));return [w,w**-3]}
 // Two quiet plots: axes, the fibre through (1,1), and a caption underneath.
 function panel(cx,cy,S,caption,alpha,plain,wv,now){
  const X=w=>cx+w/R*S/2,Y=v=>cy-v/R*S/2
  ctx.save();ctx.globalAlpha=alpha
  ctx.strokeStyle='#cfc7b6';ctx.lineWidth=1
  ctx.beginPath();ctx.moveTo(X(-R),Y(0));ctx.lineTo(X(R),Y(0));ctx.moveTo(X(0),Y(-R));ctx.lineTo(X(0),Y(R));ctx.stroke()
  ctx.fillStyle=muted;ctx.font='italic '+Math.max(13,S*.05)+'px '+font;ctx.textAlign='left'
  ctx.fillText('w',X(R)+6,Y(0)+5);ctx.fillText('v',X(0)+7,Y(R)+4)
  if(plain){
   ctx.beginPath();ctx.rect(cx-S/2,cy-S/2,S,S);ctx.clip()
   for(const sg of [-1,1]){
    ctx.beginPath();let first=true
    for(let i=0;i<=400;i++){
     const w=sg*(.3+i/400*(R-.3)),v=w**-3
     if(abs(v)>R*1.05){first=true;continue}
     first?ctx.moveTo(X(w),Y(v)):ctx.lineTo(X(w),Y(v));first=false
    }
    ctx.strokeStyle=red;ctx.lineWidth=2;ctx.lineCap='round';ctx.stroke()
   }
   dot(X(wv[0]),Y(wv[1]),6.5,red)
  }else{
   const pulse=reduce?0:(now/1600)%1
   ctx.beginPath();ctx.arc(X(1),Y(1),7+pulse*22,0,2*PI);ctx.strokeStyle=red;ctx.globalAlpha=alpha*(1-pulse)*.5;ctx.lineWidth=1.2;ctx.stroke()
   ctx.globalAlpha=alpha;dot(X(1),Y(1),6.5,red)
  }
  ctx.restore()
  ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle='#4d483f';ctx.textAlign='center'
  ctx.font='italic '+Math.max(15,S*.062)+'px '+font
  ctx.fillText(caption,cx,cy+S/2+S*.14)
  ctx.restore()
 }
 function dot(x,y,r,c){ctx.beginPath();ctx.arc(x,y,r+3,0,2*PI);ctx.fillStyle=paper;ctx.fill();ctx.beginPath();ctx.arc(x,y,r,0,2*PI);ctx.fillStyle=c;ctx.fill()}
 function geometry(){const S=Math.min(H*.68,W*.3),gap=Math.max(S*.55,W*.08);return {S,gap,cy:H*.44}}
 function paint(now){
  const dt=Math.min(.06,(now-last)/1000);last=now
  if(!paused&&!reduce&&!drag)phase+=dt*.55
  const p=coverP
  opening.style.opacity=p<.2?1:0
  changing.style.opacity=p>=.2&&p<.62?1:0
  resolution.style.opacity=p>=.62?1:0
  line.style.opacity=1-smooth(.02,.18,p)
  const wv=manual??along(phase)
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H)
  const {S,gap,cy}=geometry(),k=smooth(.5,.75,p)
  panel(W/2-gap/2-S/2,cy,S,'plain network',1-.5*k,true,wv,now)
  panel(W/2+gap/2+S/2,cy,S,'residual network',.35+.65*smooth(.15,.6,p),false,wv,now)
 }
 function toParam(e){
  const r=canvas.getBoundingClientRect(),{S,gap}=geometry()
  const left=e.clientX-r.left<W/2,cx=left?W/2-gap/2-S/2:W/2+gap/2+S/2
  const w=(e.clientX-r.left-cx)/(S/2)*R
  // Dragging moves the point along the plain fibre; only the horizontal coordinate matters.
  const ww=Math.max(.55,Math.min(1.9,abs(w)||1))
  return [ww,ww**-3]
 }
 canvas.onpointerdown=e=>{drag=true;canvas.setPointerCapture(e.pointerId);manual=toParam(e)}
 canvas.onpointermove=e=>{if(drag)manual=toParam(e)}
 canvas.onlostpointercapture=()=>{drag=false;if(manual){phase=Math.asin(Math.max(-1,Math.min(1,Math.log(manual[0])/.34)));manual=null}}
 section.querySelector('.still').onclick=()=>{paused=!paused;section.querySelector('.still').textContent=paused?'Play':'Pause'}
 if(reduce)section.querySelector('.still').hidden=true
 canvas.setAttribute('aria-label','Two parameter planes. In the plain network a whole curve of parameters gives the same function; in the residual network only the point (1, 1) does.')
 return {paint,resize,activate(){},state:()=>({key:'cover'}),angle:()=>.7}
}
