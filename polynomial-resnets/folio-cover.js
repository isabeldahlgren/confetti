// The prelude: a map of all networks with two scalar layers and sigma(z)=z^3.
// A point (w,v) is a network. With a skip of strength k in both layers it computes
//   u = k x + a x^3,   f = k u + b u^3,   a = w^3, b = v^3,
// and the contour lines show how far its coefficients are from those of the network (1,1).
// k=0 is the plain network: f = a^3 b x^9, so the match is the curve v w^3 = 1.
// For every k>0 the coefficients k a + k^3 b, 3k^2 ab and 3k a^2 b determine a and b,
// so the match is the single point (1,1). Scrolling raises k from 0 to 1.
// The abstract stays in view, word for word as on page 1. One map stays in view across three panes.
const abstract='We prove identifiability results for constant-width residual networks with polynomial activations and bias terms. For activations of degree at least five with generic coefficients, the fiber over a generic parameter is a singleton. For activations of degree at least three with no linear term after a suitable translation of the input, the generic fiber is given by translating biases and then scaling weights and translated biases by real roots of unity. These results specialize to networks without bias terms. With the same proof technique, we further derive necessary conditions for critical points of the ResNet parametrization, that are central in singular learning theory.'
const preludeStory=[
 ['Can we recover both weights?',String.raw`Two cubic layers with weights $w$ and $v$ compute $(vw^3)^3x^9$. Every pair on the red curve $vw^3=1$ gives the same function as $(1,1)$, namely $x^9$. This curve is the fiber over $(1,1)$.`,
  'The red dot and (1, 1) lie on the same curve of matching weights.'],
 ['Add a skip connection to each layer.',String.raw`Each layer now adds its input back in. The first gives $u:=x+(wx)^3$ and the second gives $u+(vu)^3$. The dashed curve shows the old fiber. The red dot now gives a different output from $(1,1)$.`,
  'The red dot lies on the dashed curve of former matches. Its output differs from that of (1, 1).'],
 ['Only $(1,1)$ remains.',String.raw`Matching the $x^5$ and $x^7$ terms gives $w^3v^3=w^6v^3=1$. Dividing gives $w^3=1$, so $w=v=1$. This uniqueness holds for generic real weights in cubic ResNets of any depth and constant width <span class="nw">(Corollary 3.4)</span>.`,
  'The fiber has shrunk to the single point (1, 1).']]
const preludeHTML=()=>`<div class="prelude">
 <div class="titlepage">
  <div class="kicker">arXiv:2610.33738</div>
  <h1>Polynomial Residual Networks are Generically Identifiable</h1>
  <div class="authors">Isabel Dahlgren · Giovanni Luca Marchetti · Kathlén Kohn</div>
  <div class="abstract"><h2>Abstract</h2><p>${abstract}</p></div>
 </div>
 <figure class="plate panes">
  <div class="heads">${preludeStory.map(([head])=>`<h2>${prose(head)}</h2>`).join('')}</div>
  <div class="map">
   <canvas class="relief" aria-hidden="true"></canvas><canvas class="ink" role="img"></canvas>
   <div class="comparison"><canvas aria-hidden="true"></canvas><span></span></div>
  </div>
  <figcaption>
   <div class="story">${preludeStory.map(([,body])=>`<div><p>${citeResults(prose(body))}</p></div>`).join('')}</div>
   <div class="steps-nav">
    <div class="dots">${preludeStory.map((_,i)=>`<button type="button" aria-label="Part ${i+1} of 3"></button>`).join('')}</div>
    <div class="instruction"></div>
   </div>
  </figcaption>
 </figure>
</div>`
function fiberCover(section){
 const find=q=>section.querySelector(q)
 const used=new Set();for(const p of section.querySelectorAll('.story p'))defineTerms(p,used)
 const relief=find('.relief'),top=find('.ink'),ctx=top.getContext('2d')
 const plot=find('.comparison canvas'),pen=plot.getContext('2d'),label=find('.comparison span')
 let pw=0,ph=0
 const stories=[...section.querySelectorAll('.story>div')],cue=find('.instruction')
 const heads=find('.heads').children,dots=[...find('.dots').children]
 dots.forEach((button,i)=>button.onclick=()=>setCover([0,.45,1][i]))
 const abstractText=find('.abstract p')
 for(const event of ['wheel','touchstart'])abstractText.addEventListener(event,e=>{
  if(abstractText.scrollHeight>abstractText.clientHeight)e.stopPropagation()
 },{passive:true})
 let current=-1
 const red='#b32b16',paper='#faf7f0',{exp,abs,max,min,PI}=Math
 let k=0,settle=0
 let edges=[],extent=5,W=1,H=1,scale=100,ox=0,oy=0,last=0,held=null,stray=[0,0],at=[1,1]
 const X=w=>ox+w*scale,Y=v=>oy-v*scale
 const relieve=contours(relief)
 const size=(c,g)=>{const d=min(2,devicePixelRatio),w=c.clientWidth,h=c.clientHeight;c.width=max(1,w*d);c.height=max(1,h*d);g?.setTransform(d,0,0,d,0,0);return [w,h]}
 function resize(){
  [W,H]=size(top,ctx);size(relief);[pw,ph]=size(plot,pen)
  scale=min(W/4.6,H/4.6);ox=W*.5;oy=H*.52
  extent=max(5,W/(2*max(1,scale))+1)
  // Fade the lines into the page, keeping the labels and points sharp.
  edges=[[W,0],[0,H]].map(([x,y])=>{
   const fade=ctx.createLinearGradient(0,0,x,y)
   for(const t of [0,.13,.87,1])fade.addColorStop(t,t===0||t===1?'transparent':'black')
   return fade
  })
 }
 function paint(now){
  const dt=min(.05,(now-last)/1000);last=now
  const stage=coverP<.2?0:coverP<.62?1:2
  // Finish the transition even if a scroll gesture stops between the dots.
  const approach=(x,goal)=>reduce||abs(goal-x)<.001?goal:goal+(x-goal)*exp(-dt/.085)
  k=approach(k,stage===0?0:1)
  settle=approach(settle,stage===2?1:0)
  // The red network rests at one place on the curve, away from (1,1), and moves to (1,1) with the
  // last stage of the scroll. Nothing moves by itself. `stray` is what is left of the way back
  // after the cursor has left the map.
  const t=-.2*(1-settle),path=[exp(t),exp(-3*t)],ease=reduce?1:1-exp(-dt/(held?.05:.12))
  if(held){const goal=snapped(held,k);at=at.map((c,i)=>c+(goal[i]-c)*ease);stray=at.map((c,i)=>c-path[i])}
  else{stray=stray.map(c=>abs(c)<1e-3?0:c*(1-ease));at=path.map((c,i)=>c+stray[i])}
  relieve(k,ox,oy,scale)
  ctx.clearRect(0,0,W,H)
  drawAxes();drawCurve(k,settle)
  ctx.save()
  ctx.globalCompositeOperation='destination-in'
  for(const fade of edges){ctx.fillStyle=fade;ctx.fillRect(0,0,W,H)}
  ctx.restore()
  drawLabels();drawDot()
  const same=matches(at,k)
  if(pw&&ph)drawComparison(same)
  const description=held?'The selected weights '+(same?'match':'differ from')+' the reference network (1, 1).':preludeStory[stage][2]
  if(top.getAttribute('aria-label')!==description)top.setAttribute('aria-label',description)
  if(current===stage)return
  current=stage
  stories.forEach((s,i)=>{
   for(const el of [s,heads[i]]){
    el.classList.toggle('on',i===stage)
    el.classList.toggle('before',i<stage)
   }
   dots[i].setAttribute('aria-current',String(i===stage))
  })
  cue.textContent=['Scroll to add skip connections','Scroll to see which weights match','Scroll to begin reading'][stage]
 }
 // A match has no width, so the pointer is drawn onto one that is a few pixels away.
 function snapped([w,v],k){
  if(k<.002){
   let best=9/scale,hit=null
   for(const sign of [1,-1])for(let i=0;i<=400;i++){const x=sign*.5*(2*extent)**(i/400),y=x**-3,d=Math.hypot(w-x,v-y);if(d<best){best=d;hit=[x,y]}}
   if(hit)return hit
  }
  else if(Math.hypot(w-1,v-1)*scale<12)return [1,1]
  return [w,v]
 }
 function matches([w,v],k){const a=w**3,b=v**3;return max(abs(k*(a-1)+k**3*(b-1)),abs(3*k*k*(a*b-1)),abs(3*k*(a*a*b-1)),abs(a**3*b-1))<.02}
 function drawAxes(){
  ctx.strokeStyle='#17160f30';ctx.lineWidth=1
  ctx.beginPath();ctx.moveTo(0,Y(0));ctx.lineTo(W,Y(0));ctx.moveTo(X(0),0);ctx.lineTo(X(0),H);ctx.stroke()
 }
 function drawLabels(){
  ctx.fillStyle='#6d665a';ctx.font='italic 17px KaTeX_Main,serif';ctx.strokeStyle=paper;ctx.lineWidth=6;ctx.lineJoin='round'
  for(const [t,x,y] of [['w',W-26,Y(0)+20],['v',X(0)-19,22]]){ctx.strokeText(t,x,y);ctx.fillText(t,x,y)}
 }
 // The fiber of the plain network. With the skip it is only a memory of itself.
 function drawCurve(k,settle){
  ctx.save();ctx.lineCap='round';ctx.strokeStyle=red;ctx.lineWidth=2.1-.65*k;ctx.globalAlpha=(1-.32*k)*(1-settle)
  if(k>.02)ctx.setLineDash([4+15*(1-k),6*k])
  for(const s of [1,-1]){ctx.beginPath();for(let i=0;i<=240;i++){const w=.5*(2*extent)**(i/240),x=X(s*w),y=Y(s*w**-3);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}
  ctx.restore()
 }
 function disc(x,y,r,c){ctx.beginPath();ctx.arc(x,y,r,0,2*PI);ctx.fillStyle=c;ctx.fill()}
 function drawDot(){
  const x=X(at[0]),y=Y(at[1])
  // The network (1,1), whose function is the one to match.
  disc(X(1),Y(1),6,paper);ctx.beginPath();ctx.arc(X(1),Y(1),5,0,2*PI);ctx.strokeStyle='#17160f';ctx.lineWidth=1.4;ctx.stroke()
  ctx.font='16px KaTeX_Main,serif';ctx.strokeStyle=paper;ctx.lineWidth=5
  ctx.strokeText('(1, 1)',X(1)+13,Y(1)-5);ctx.fillStyle='#17160f';ctx.fillText('(1, 1)',X(1)+13,Y(1)-5)
  disc(x,y,9,paper);disc(x,y,6,red)
 }
 // Plot both functions on the same scale, with the reference underneath.
 function drawComparison(same){
  const output=(x,w,v)=>{const u=k*x+(w*x)**3;return k*u+(v*u)**3}
  const unit=output(1,1,1)
  pen.clearRect(0,0,pw,ph)
  pen.beginPath()
  pen.moveTo(0,ph/2);pen.lineTo(pw,ph/2)
  pen.moveTo(pw/2,0);pen.lineTo(pw/2,ph)
  pen.strokeStyle='#17160f30';pen.lineWidth=1;pen.stroke()
  function curve(w,v,color,width){
   pen.beginPath()
   for(let i=0;i<=160;i++){
    const x=i/80-1,y=output(x,w,v)/unit
    pen.lineTo(pw*(.5+.44*x),ph*(.5-.51*max(-2,min(2,y))))
   }
   pen.strokeStyle=color;pen.lineWidth=width;pen.stroke()
  }
  pen.lineJoin='round'
  curve(1,1,'#c9beaa',5)
  curve(...at,red,1.65)
  const words=same?'Same function':'Different functions'
  if(label.textContent!==words)label.textContent=words
 }
 const hold=e=>{const b=top.getBoundingClientRect();held=[(e.clientX-b.left-ox)/scale,(oy-e.clientY+b.top)/scale]}
 // The red network follows the cursor, or a finger while it is down, and goes back when it leaves.
 top.onpointerdown=top.onpointermove=hold
 top.onpointerleave=top.onpointercancel=()=>{held=null}
 top.onpointerup=e=>{if(e.pointerType!=='mouse')held=null}
 return {paint,resize,activate(){},state:()=>({key:'cover'}),angle:()=>.7}
}
// Contour lines of the distance between functions, drawn per pixel.
function contours(canvas){
 const gl=canvas.getContext('webgl2',{premultipliedAlpha:true,antialias:false});if(!gl)return ()=>{}
 const shader=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,'#version 300 es\n'+src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(s));return s}
 const prog=gl.createProgram()
 gl.attachShader(prog,shader(gl.VERTEX_SHADER,`void main(){gl_Position=vec4(vec2(gl_VertexID==1?3:-1,gl_VertexID==2?3:-1),0,1);}`))
 gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,`precision highp float;
uniform vec3 view;uniform float k,dpr;out vec4 color;
void main(){
 vec2 c=(gl_FragCoord.xy-view.xy)/view.z;
 float a=c.x*c.x*c.x,b=c.y*c.y*c.y;
 vec4 g=vec4(k*(a-1.)+k*k*k*(b-1.),3.*k*k*(a*b-1.),3.*k*(a*a*b-1.),a*a*a*b-1.);
 float t=.5*log(dot(g,g)+2e-3),L=t*1.65;
 float d=fwidth(L),line=abs(fract(L)-.5)/max(d,1e-5);
 float w=.55*dpr,ink=1.-smoothstep(w*.5,w*.5+1.,line);
 ink=mix(ink,.34,smoothstep(.28,.6,d));
 float near=exp(-max(t+2.6,0.)*.8);
 vec3 tone=mix(vec3(.43,.38,.31),vec3(.70,.17,.09),clamp(near*1.25,0.,1.));
 float alpha=ink*mix(.36,.85,near)*(1.-.45*smoothstep(1.5,9.,t))+near*near*.16;
 color=vec4(tone*alpha,alpha);}`))
 gl.linkProgram(prog);gl.useProgram(prog);gl.bindVertexArray(gl.createVertexArray())
 const at=n=>gl.getUniformLocation(prog,n),view=at('view'),k=at('k'),dpr=at('dpr')
 let key=''
 return (skip,ox,oy,scale)=>{
  const now=[skip.toFixed(4),ox,oy,scale,canvas.width,canvas.height].join();if(now===key)return;key=now
  const d=canvas.width/canvas.clientWidth
  gl.viewport(0,0,canvas.width,canvas.height);gl.uniform3f(view,ox*d,canvas.height-oy*d,scale*d);gl.uniform1f(k,skip);gl.uniform1f(dpr,d);gl.drawArrays(gl.TRIANGLES,0,3)
 }
}
