// Folio edition. The printed paper stays on the desk to the left; each scene
// on the right is tethered to its source passage by a vermilion thread.
// The animated figures (stage.js) and some statements (results.js) are shared
// with the scrolling edition in index.html; the reading itself, its outline and
// glossary are in folio-reading.js, the bibliography in folio-references.js.
const $=q=>document.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)]
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches

// ───────────────────────────── Pace of the scrolling, in milliseconds (1000 = 1 second)
const HOLD=reduce?160:1000  // how long each passage holds the paper before you can scroll on
const DRAW=1000             // how long a new red line takes to reach its title
const FADE=1000             // how long the previous line, pointing up or down, takes to fade away; the new one is drawn after that

const math=(v,display=false)=>katex.renderToString(v,{throwOnError:false,displayMode:display})
const prose=s=>s.replace(/\$\$([^$]+)\$\$/g,(_,v)=>'<span class="calc">'+math(v,true)+'</span>').replace(/\$([^$]+)\$([,.?!]?)/g,(_,v,end)=>'<span class="nw">'+math(v)+end+'</span>')
const fmt=v=>String(+v.toFixed(3)).replace('-','−')
const figures=[],scenes=[]
let idx=0,seen=new Set([0])
const printPage=n=>'print/'+String(n).padStart(2,'0')+'.svg'
const span=s=>s.split(',').map(Number)

// ───────────────────────────── Reading structure
const partColors=['#8e8a82','#c4472d','#d98a1f','#2f7d6d','#3d6fb5','#7a5ab8']
const groupAt=i=>groups.filter(g=>g[0]<=i).at(-1)[1]
const citeResults=html=>html.replace(/\b(?:Lemma|Theorem|Proposition|Definition|Corollary|Remark|Example) (\d+\.\d+)(?![^<]*>)/g,(m,id)=>results.has(id)?'<button class="cite" data-result="'+id+'">'+m+'</button>':m)
// ───────────────────────────── Symbols: every letter in a display equation can explain itself
const SCENESYM={
plain:{u:'The value of the first hidden neuron.',v:'The value of the second hidden neuron.'},
skip:{f:'One residual layer.',x:'The vector entering the layer.'},
fiber:{F:'A target function.',θ:'A candidate parameter.'},
center:{w:'The weight.',b:'The bias.',x:'The input.'},
split:{F:'The output of two scalar cubic layers.',x:'The scalar input.'},
error:{F:'The output of two scalar cubic layers.',x:'The scalar input.'},
factor:{p:'$p$ and $\\tilde p$ are rival weighted inputs of degree $R$.',q:'The error $q:=\\omega p-\\tilde p$, of degree $m<R$.'},
peel:{u:'The skip, which is the entire output of the first layer.',p:'The last weighted input.',F:'The known output.'},
circle:{α:'A weight of layer 1.',β:'A weight of layer 2, sharing the input $x_1$ with $\\alpha$.',γ:'The other weight of layer 2.',x:'An input coordinate.',f:'The output after two layers.'},
tangent:{c:'The coefficient of $x^2$, equal to $w^2$.',w:'A scalar weight.'},
rows:{A:'The first weight matrix.',B:'The second weight matrix.'},
singular:{t:'The size of the perturbation.',A:'The direction of the perturbation.',f:'The output of the previous layer.',s:'The lowest exponent of the activation.',a:'The coefficient of that lowest power.'},
surface:{s:'$s:=a^2$, the first squared weight.',t:'$t:=b^2$, the second squared weight.',F:'The network function.'},
loop:{s:'The first squared weight. The second is $1-s$.',c:'$c_3$ and $c_4$ multiply $x^3$ and $x^4$.'}}
function symbolize(root,key){
 for(const leaf of $$('.katex-html span',root)){
  if(leaf.children.length||leaf.closest('.sym'))continue
  let ch=leaf.textContent.trim()
  if(ch.length!==1)continue
  let meaning=SCENESYM[key]?.[ch]||SYM[ch]
  if(!meaning)continue
  leaf.classList.add('sym');leaf.dataset.s=ch;leaf.dataset.m=meaning
 }
}

// ───────────────────────────── Definitions of words
const gloss=new Map()
for(const [terms,meaning] of Object.entries(definitions)){const names=terms.split('|');for(const n of names)gloss.set(n.toLowerCase(),{name:names[0],meaning})}
const words=new RegExp('\\b('+[...gloss.keys()].map(k=>k.replace(/-/g,'\\-')).sort((a,b)=>b.length-a.length).join('|')+')\\b','gi')
function textNodes(root){
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),out=[]
 while(w.nextNode())if(!w.currentNode.parentElement.closest('.katex,button,a,.term,.cite'))out.push(w.currentNode)
 return out
}
function defineTerms(region,used){
 let count=0
 for(const node of textNodes(region)){
  let s=node.data,last=0,frag=document.createDocumentFragment()
  for(const m of s.matchAll(words)){
   const e=gloss.get(m[0].toLowerCase());if(!e||used.has(e.name)||count>=1)continue
   used.add(e.name);count++
   const b=document.createElement('button');b.className='term';b.textContent=m[0];b.dataset.word=m[0].toLowerCase()
   frag.append(s.slice(last,m.index),b);last=m.index+m[0].length
  }
  if(last){frag.append(s.slice(last));node.replaceWith(frag)}
 }
}
// Results become live citations that can open the paper at the printed statement.
function cite(root){
 for(const node of textNodes(root)){
  let s=node.data,last=0,frag=document.createDocumentFragment()
  for(const m of s.matchAll(/\b(?:Lemma|Theorem|Proposition|Definition|Corollary|Remark|Example) (\d+\.\d+)/g)){
   if(!results.has(m[1]))continue
   const b=document.createElement('button');b.className='cite';b.dataset.result=m[1];b.textContent=m[0]
   frag.append(s.slice(last,m.index),b);last=m.index+m[0].length
  }
  if(last){frag.append(s.slice(last));node.replaceWith(frag)}
 }
}
function annotate(root){
 const key=chapters[+root.dataset.i]?.[0]
 cite(root)
 const used=new Set($$('.term',root).map(b=>gloss.get(b.dataset.word)?.name))
 for(const r of $$('.text,.answer,.fine',root))defineTerms(r,used)
 symbolize(root,key)
}

// ───────────────────────────── The paper on the desk
const X0=114,X1=498 // the printed text block, in PDF points
let pageScale=1,pageTop=[],lensH=0
// Everything that moves is a critically damped spring: it can be retargeted at
// any moment without losing its velocity, so no motion ever restarts or jumps.
const spring=(tau=.2)=>({x:0,v:0,to:0,tau})
function advance(s,dt){
 if(s.x===s.to&&!s.v)return false
 const w=2/s.tau,k=w*dt,e=1/(1+k+.48*k*k+.235*k*k*k),d=s.x-s.to,t=(s.v+w*d)*dt
 s.v=(s.v-w*t)*e;s.x=s.to+(d+t)*e
 if(reduce||Math.abs(s.x-s.to)<.05&&Math.abs(s.v)<2)snap(s)
 return true
}
function snap(s,to=s.to){s.x=s.to=to;s.v=0}
const cam=spring()                               // the paper under the lens
const band={a:spring(),b:spring(),glow:0}        // the passage being explained, top and bottom
function layoutPaper(){
 const lens=$('#lens'),W=lens.clientWidth,full=document.body.classList.contains('xray')
 if(W<60)return
 lensH=lens.clientHeight
 pageScale=full?Math.min((W-80)/612,1.9):W*.9/(X1-X0)
 const left=full?(W-612*pageScale)/2:W*.05-X0*pageScale,gap=full?36:22
 let y=0
 $$('.sheet').forEach((el,i)=>{
  el.style.width=612*pageScale+'px';el.style.height=792*pageScale+'px'
  el.style.left=left+'px';el.style.top=y+'px';pageTop[i+1]=y;y+=792*pageScale+gap
 })
 // The highlight runs to the edge of the pane, where the thread picks it up.
 const wash=$('.wash'),x=full?left+(X0-4)*pageScale:0
 wash.style.left=x+'px';wash.style.width=(full?(X1-X0+8)*pageScale:W-x)+'px'
 placeHighlights();planScenes();aim(true)
}
// Every scene has a home: the position of the paper at which the first line of its passage
// is level with its title, so that the thread between them runs straight. Scenes are kept in
// the order of the paper, with the positions at which the passage starts and stops being level.
let plan=[]
function planScenes(){
 const beside=innerWidth>900&&!document.body.classList.contains('xray'),lines=beside?titleLines():[]
 plan=chapters.map((c,i)=>{
  if(!i)return null
  const r=rectOn(+c[1],...span(c[2])),line=beside?lines[i]:lensH*.44,lead=beside?Math.min(r.h/2,9*pageScale):r.h/2
  return {i,y:r.y,home:r.y+lead-line,end:r.y+r.h-lead-line}
 }).filter(Boolean).sort((a,b)=>a.y-b.y)
 // A title much lower than the one before must not let its scene overtake.
 plan.forEach((p,k)=>{if(k)p.home=Math.max(p.home,plan[k-1].home+40);p.end=Math.max(p.end,p.home)})
}
// Height of each title in its scene, measured at the width the stage has beside the paper.
function titleLines(){
 const full=innerWidth-$('#lens').offsetWidth,stage=$('#stage'),top=stage.scrollTop
 const was=scenes.map(s=>[s.hidden,s.style.cssText])
 scenes.forEach((s,i)=>{if(i){s.hidden=false;s.style.cssText='position:absolute;top:0;left:0;margin:0;visibility:hidden;width:'+Math.min(full,parseFloat(getComputedStyle(s).maxWidth)||full)+'px'}})
 const lines=scenes.map((s,i)=>{if(!i)return 0;const h=s.querySelector('h2');return h.offsetTop+parseFloat(getComputedStyle(h).lineHeight)/2})
 scenes.forEach((s,i)=>{s.hidden=was[i][0];s.style.cssText=was[i][1]})
 stage.scrollTop=top
 return lines
}
function rectOn(page,a,b){return {page,a,b,y:pageTop[page]+a*pageScale,h:(b-a)*pageScale}}
function placeHighlights(){
 for(const m of $$('.mark,.hl2')){
  const a=+m.dataset.a,b=+m.dataset.b
  m.style.top=a*pageScale+'px';m.style.height=Math.max(6,(b-a)*pageScale)+'px'
  m.style.left=(X0-4)*pageScale+'px';m.style.width=(X1-X0+8)*pageScale+'px'
 }
}
function buildPaper(){
 const sheets=$('#sheets')
 for(let n=1;n<=18;n++){
  const el=document.createElement('div');el.className='sheet';el.dataset.page=n
  const img=new Image();img.src=printPage(n);img.alt='Printed page '+n;img.loading=n<4?'eager':'lazy';img.decoding='async'
  const no=document.createElement('span');no.className='pno mono';no.textContent=n
  el.append(img,no)
  chapters.forEach((c,i)=>{
   if(+c[1]!==n||!i)return
   const [a,b]=span(c[2]),m=document.createElement('button')
   m.className='mark';m.dataset.a=a;m.dataset.b=b;m.dataset.to=i;m.dataset.tipTitle=labels[i];m.dataset.tip=c[4]
   m.setAttribute('aria-label','Scene: '+c[4])
   el.append(m)
  })
  sheets.append(el)
 }
 linkPrintedCitations()
 for(const c of ['veil above','veil below','wash']){const el=document.createElement('div');el.className=c;sheets.append(el)}
 const hl2=document.createElement('div');hl2.className='hl2';hl2.hidden=true
 sheets.append(hl2)
 const lens=$('#lens')
 lens.addEventListener('wheel',onWheel,{passive:false})
 let drag=null
 lens.addEventListener('pointerdown',e=>{
  const button=e.target.closest('button')
  if(button&&!button.matches('.mark'))return
  drag={y:e.clientY,last:e.clientY,at:e.timeStamp,v:0,moved:false}
  if(free)snap(cam,cam.x) // Touching the paper stops it.
  const target=button||lens
  target.setPointerCapture(e.pointerId)
 })
 lens.addEventListener('pointermove',e=>{
  if(!drag)return
  if(!drag.moved&&Math.abs(e.clientY-drag.y)>3){
   drag.moved=true
   lens.setPointerCapture(e.pointerId) // Release over the lens so a drag won't click a passage.
  }
  const dy=drag.last-e.clientY,dt=Math.max(1,e.timeStamp-drag.at)
  if(drag.moved){drag.v+=(dy/dt-drag.v)*Math.min(1,dt/40);scrub(dy,0)}
  drag.last=e.clientY;drag.at=e.timeStamp
 })
 lens.addEventListener('pointerup',e=>{
  // Let go while moving and the paper glides on.
  if(drag?.moved&&free&&e.timeStamp-drag.at<60&&Math.abs(drag.v)>.1)scrub(drag.v*420,.34)
  drag=null
 })
 lens.addEventListener('pointercancel',()=>drag=null)
 $('#return').onclick=()=>{hideSecond();aim()}
 $('#expand').onclick=()=>toggleOriginal()
}
const clampCam=v=>Math.max(-48,Math.min(v,(pageTop[18]||0)+792*pageScale-lensH*.6))
function setCam(){$('#sheets').style.transform='translate3d(0,'+(-cam.x)+'px,0)';updateFolio()}
const glide=d=>.19+Math.min(.13,Math.abs(d)/30000)
function flyTo(y,instant=false){
 free=false;cam.to=clampCam(y);cam.tau=glide(cam.to-cam.x)
 if(instant||reduce){snap(cam);setCam()}
}
// Point the lens at the current passage.
function aim(instant=false,at,fresh=false){
 $('#return').hidden=true
 // The prelude has no passage of its own; the paper opens at the top of page 1.
 if(!idx){$$('.mark.current').forEach(m=>m.classList.remove('current'));return flyTo(-36,instant)}
 const r=markPassage(instant,fresh);if(!r)return
 flyTo(at??plan.find(p=>p.i===idx).home,instant)
 band.a.tau=band.b.tau=tie.x.tau=tie.y.tau=cam.tau // Highlight, paper and thread travel as one.
 if(!band.glow)tie.landing=true // A distant passage is tied to its title once it has arrived.
}
// Highlight the current passage without moving the paper.
function markPassage(instant=false,fresh=false){
 const c=chapters[idx];if(!idx||!c||!pageTop.length)return null
 const r=rectOn(+c[1],...span(c[2])),pad=2.5*pageScale
 // A near passage is reached by sliding; a distant one by fading in there.
 const far=fresh||Math.abs(r.y-band.a.x)>lensH*1.5
 band.a.to=r.y-pad;band.b.to=r.y+r.h+pad;band.a.tau=band.b.tau=.15
 if(instant||far||reduce){snap(band.a);snap(band.b);band.glow=instant||reduce?1:0}
 $$('.mark').forEach(m=>m.classList.toggle('current',+m.dataset.to===idx))
 placeBand()
 return r
}
function placeBand(){
 const a=band.a.x,b=band.b.x,[above,below,wash]=$('#sheets').querySelectorAll('.veil,.wash')
 above.style.transform='translate3d(0,'+(a-4000)+'px,0)'
 below.style.transform='translate3d(0,'+b+'px,0)'
 wash.style.transform='translate3d(0,'+a+'px,0) scaleY('+(b-a)/100+')'
 above.style.opacity=below.style.opacity=wash.style.opacity=band.glow
}

// ───────────────────────────── Scrolling
// Scrolling moves through the paper, wherever the pointer is. Every passage is a
// stop: the paper is caught there, its scene arrives, and only then can it move on.
let secondOn=false,free=false,switched=0,overTop=0
// One uninterrupted run of wheel events, momentum included, has one owner: the
// paper, a scene too long for the stage, or nobody once it has done its work.
const gesture={owner:null,at:-1e9,size:0,since:0}
function swallowGesture(){gesture.owner='nobody';gesture.at=gesture.since=performance.now()}
// A stop holds for as long as its scene takes to arrive, and then until the reader
// scrolls anew: what is left of a flick's momentum, which only ever fades, is absorbed.
const stop={on:false,until:0,low:0,last:0,rises:[]}
// A line still being drawn to the title keeps the stop closed until it gets there.
const arriving=now=>now<stop.until||now<stop.until+DRAW&&tie.drawn>0&&tie.drawn<1
function stopped(now,size,gap){
 if(!stop.on)return false
 if(size>stop.last)stop.rises=[...stop.rises.slice(-1),now]
 stop.last=size;stop.low=Math.min(stop.low,size)
 if(arriving(now))return true
 const notch=size>=80&&gap>28,push=size>stop.low*1.5+6
 const finger=stop.rises.length>1&&now-stop.rises[0]<250 // Fingers waver; momentum does not.
 stop.on=!(gap>120||notch||push||finger||now>stop.until+DRAW+400)
 return stop.on
}
function stopAt(p,at){
 const v=cam.v
 go(p.i,{at})
 const now=performance.now(),until=Math.max(now+HOLD,tie.hold>now?tie.hold+DRAW:0) // Fade, then draw, then move on.
 Object.assign(stop,{on:true,until,low:1e9,last:1e9,rises:[]})
 if(reduce)return
 // Brake harder the faster the paper comes in, and never run past the stop.
 const d=cam.to-cam.x
 if(v*d>0)cam.tau=Math.max(.09,Math.min(cam.tau,2*d/v))
 const most=2*d/cam.tau
 cam.v=v*d>0?Math.sign(d)*Math.min(Math.abs(v),Math.abs(most)):0
}
// The stop that a move to this position would reach, if any.
function catchPaper(to,dy){
 const k=plan.findIndex(p=>p.i===idx),here=plan[k],after=plan[k+1],before=plan[k-1]
 if(dy>0&&after&&to>=after.home-Math.min(40,(after.home-here.home)/2))return [after,after.home]
 // On the way back up, the scene before returns once its last line is level.
 if(dy<0&&before&&to<=Math.min(here.home-24,before.end))return [before,Math.max(before.home,Math.min(before.end,here.home-90))]
}
function onWheel(e){
 if(e.ctrlKey)return
 const stage=$('#stage'),onStage=stage.contains(e.target),now=performance.now()
 const dy=e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?lensH:1),size=Math.abs(dy)
 if(onStage&&Math.abs(e.deltaX)>size)return // Long equations scroll sideways.
 const gap=now-gesture.at,was=stop.on
 if(stopped(now,size,gap)){gesture.at=now;gesture.size=size;e.preventDefault();return}
 const fresh=was||gap>160||gesture.owner==='nobody'&&now-gesture.since>1200
 const pushed=size>gesture.size*1.6+10 // A second flick on top of the first one's momentum.
 gesture.at=now;gesture.size=size
 // A few pixels of overflow are not worth a gesture of their own; they move along with the paper.
 const over=stage.scrollHeight-stage.clientHeight,slight=over<60
 const room=!slight&&(dy>0?over-stage.scrollTop>1:stage.scrollTop>1)
 if(fresh)gesture.owner=idx&&onStage&&room?'scene':'paper'
 else if(gesture.owner==='scene'&&!room&&(pushed||gap>60))gesture.owner='paper'
 if(gesture.owner==='scene'&&onStage&&room)return
 e.preventDefault()
 if(gesture.owner!=='paper')return
 if(!idx&&!document.body.classList.contains('xray'))return scrollCover(dy)
 if(slight&&over>0)stage.scrollTop+=dy
 // A mouse wheel arrives in steps and needs rounding off; a trackpad is already smooth.
 scrub(dy,size>=80&&gap>28?.13:free&&cam.tau>.1&&gap<90?cam.tau*.9:.05)
}
let coverOver=0
function scrollCover(dy){
 if(coverGoal>=1&&coverP>.97&&dy>0){coverOver+=dy;if(coverOver>260){coverOver=0;swallowGesture();go(1)}return}
 coverOver=0;setCover(coverGoal+dy/900)
}
function scrub(dy,tau=.05){
 if(!idx&&!document.body.classList.contains('xray')||!pageTop.length)return
 if(secondOn&&!idx){hideSecond();$('#return').hidden=true}
 if(secondOn){aim();swallowGesture();hideSecond();return}
 const xray=document.body.classList.contains('xray')
 if(!xray&&arriving(performance.now()))return
 if(!free){free=true;cam.to=cam.x}
 const to=cam.to+dy,caught=!xray&&catchPaper(to,dy)
 if(caught){overTop=0;return stopAt(...caught)}
 cam.to=clampCam(to);cam.tau=tau||.05
 if(!tau||reduce){snap(cam);setCam()}
 // Leaving for the cover takes a deliberate pull past the top of page 1.
 overTop=to<cam.to?overTop+cam.to-to:0
 if(idx&&overTop>240){overTop=0;swallowGesture();go(0);setCover(1)}
}
// The original has no stops: there the scene only keeps track of the page, though not
// while the paper is flying past.
function followPaper(now){
 if(!free||!idx||!document.body.classList.contains('xray')||Math.abs(cam.v)>1900||now-switched<170)return
 const j=sceneAt();if(j!==idx)go(j,{follow:false})
}
function sceneAt(){
 const now=plan.findIndex(p=>p.i===idx);let k=now
 while(plan[k+1]&&cam.x>=plan[k+1].home)k++
 // On the way back up, the scene before returns once its last line is level; the margin stops flicker.
 if(k===now)while(k>0&&cam.x<Math.min(plan[k].home-24,plan[k-1].end))k--
 return plan[k]?.i??idx
}
function updateFolio(){
 const mid=cam.x+lensH/2
 let n=1;for(let p=1;p<=18;p++)if(pageTop[p]<=mid)n=p
 $('#folio').textContent='p. '+n+' / 18'
}
// Show a cited statement on the paper without leaving the scene.
function showSecond(id){
 const r=results.get(id);if(!r)return
 // The prelude hides the paper: open it, and point once it has been laid out.
 if(!idx&&!document.body.classList.contains('xray')){toggleOriginal(true);requestAnimationFrame(()=>requestAnimationFrame(()=>showSecond(id)));return}
 const hl2=$('.hl2');hl2.dataset.a=r.from;hl2.dataset.b=r.to;hl2.hidden=false
 hl2.innerHTML='<span class="mono">'+r.label+'</span>'
 $(`.sheet[data-page="${r.page}"]`).append(hl2);placeHighlights()
 const y=pageTop[r.page]+(r.from+r.to)/2*pageScale
 flyTo(y-lensH*.44);secondOn=true;document.body.classList.add('citing')
 $('#return').hidden=false;$('#return').textContent='↩ Back to p. '+chapters[idx][1]
}
function hideSecond(){$('.hl2').hidden=true;secondOn=false;document.body.classList.remove('citing')}
function toggleOriginal(force,fade=true){
 // Closing the original fades back to the reading, where the browser can do it.
 if(fade&&!reduce&&!force&&document.body.classList.contains('xray')&&document.startViewTransition){
  document.startViewTransition(()=>{toggleOriginal(false,false);layoutPaper()});return
 }
 const on=document.body.classList.toggle('xray',force)
 $('#expand').innerHTML=on?'Back to the reading':'Read the original'
 if(on&&!idx)hideSecond()
 $('#leave').hidden=!on;if(on)$('#leave').focus({preventScroll:true})
 requestAnimationFrame(()=>{layoutPaper()})
}

// ───────────────────────────── The thread between source and explanation
// A rule along the edge of the passage, and a line from it to the title. The line
// leaves the rule at the height of the title whenever the passage reaches that far,
// so it is usually straight; otherwise it turns two round corners in the gutter.
// Once the passage has left the lens, the line stays and points up or down to it.
const tie={x:spring(.15),y:spring(.15),landing:false,drawn:0,away:0,hold:0}
const holdThread=ms=>{tie.hold=performance.now()+(reduce?0:ms);tie.drawn=0}
// Between neighbours the line glides along. A line that points away to its passage, or whose
// next passage is far off, stays behind and fades; only then is a new one drawn.
function passThread(move){
 const svg=$('#thread'),old=!reduce&&idx&&+svg.style.opacity>.05&&svg.cloneNode(true)
 move()
 if(!tie.landing)return
 tie.drawn=0;svg.style.opacity=0
 if(!old)return
 old.querySelector('#threadrule').remove() // The edge of the passage leaves with the paper.
 svg.after(old);tie.hold=performance.now()+FADE
 old.animate({opacity:[old.style.opacity,0]},{duration:FADE,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>old.remove()
}
function titleAt(){
 const h=scenes[idx].querySelector('h2'),s=scenes[idx]
 // Offsets ignore the transforms of a scene that is still arriving.
 return [s.offsetLeft+h.offsetLeft-18,s.offsetTop+h.offsetTop+parseFloat(getComputedStyle(h).lineHeight)/2]
}
function drawThread(now,dt){
 const svg=$('#thread'),body=document.body.classList
 if(free||Math.abs(cam.x-cam.to)<24)tie.landing=false
 if(!idx||body.contains('xray')||innerWidth<=900||!pageTop.length||now<tie.hold||tie.landing){svg.style.opacity=0;tie.drawn=0;return}
 const lens=$('#lens').getBoundingClientRect(),stage=$('#stage'),box=stage.getBoundingClientRect()
 const [tx,ty]=titleAt();tie.x.to=tx;tie.y.to=ty
 if(tie.drawn<.02){snap(tie.x);snap(tie.y)}else{advance(tie.x,dt);advance(tie.y,dt)}
 const top=Math.max(lens.top,lens.top+band.a.x-cam.x),bottom=Math.min(lens.bottom,lens.top+band.b.x-cam.x)
 const x1=lens.right,x2=box.left+tie.x.x,y2=box.top+tie.y.x-stage.scrollTop
 const shown=y2>box.top+6&&y2<box.bottom-6&&band.glow>.3
 const gone=bottom-top<10,up=band.b.x-cam.x<lensH/2
 tie.away=reduce||tie.drawn<.02?+gone:tie.away+(+gone-tie.away)*(1-Math.exp(-dt/.08))
 if(Math.abs(tie.away-gone)<.002)tie.away=+gone
 // A new line is drawn at the pace of a pen, easing in and out; an old one leaves quickly.
 const pen=Math.min(1,Math.acos(1-2*tie.drawn)/Math.PI+dt*1000/DRAW)
 tie.drawn=reduce?+shown:shown?(1-Math.cos(Math.PI*pen))/2:tie.drawn*Math.exp(-dt/.07)
 if(tie.drawn>.998)tie.drawn=1
 svg.style.opacity=Math.min(1,tie.drawn*2.5)
 if(tie.drawn<.004)return
 const t=Math.min(top,lens.bottom),b=Math.max(bottom,lens.top),inset=Math.min(9,Math.max(0,b-t)/2)
 // As the passage leaves, the foot of the line lets go of the paper and swings into the gutter.
 const edge=b>t?Math.max(t+inset,Math.min(y2,b-inset)):up?lens.top:lens.bottom
 const y1=edge+(up?16:-16)*tie.away,rail=x1+Math.min(26,(x2-x1)/2),x0=x1+(rail-x1)*tie.away
 const d=y2-y1,r=Math.min(13,Math.abs(d)/2,rail-x1),r0=Math.min(r,rail-x0),q=Math.sign(d)
 $('#threadpath').setAttribute('d',`M${x0},${y1}H${rail-r0}Q${rail},${y1} ${rail},${y1+q*r0}V${y2-q*r}Q${rail},${y2} ${rail+r},${y2}H${x2}`)
 $('#threadpath').style.strokeDashoffset=1-tie.drawn
 $('#threadrule').setAttribute('d',b>t?`M${x1},${t}V${b}`:'')
 const tip=$('#threadtip'),h=up?-1:1
 tip.setAttribute('d',`M${rail-4.5},${y1-5*h}L${rail},${y1+1*h}L${rail+4.5},${y1-5*h}`)
 tip.style.opacity=Math.max(0,tie.away*2-1)
 const end=$('#threadend');end.setAttribute('cx',x2);end.setAttribute('cy',y2);end.setAttribute('r',3*Math.max(0,tie.drawn*4-3))
}
// One clock moves the paper, then the highlight, then the thread, in that order,
// so that within a frame they always agree.
function moveDesk(now,dt){
 if(advance(cam,dt))setCam()
 followPaper(now)
 const moved=[advance(band.a,dt),advance(band.b,dt)].some(Boolean),glow=band.glow
 band.glow=Math.min(1,glow+dt/.35)
 if(moved||glow!==band.glow)placeBand()
 drawThread(now,dt)
}

// ───────────────────────────── Scenes
function buildCover(){
 const el=document.createElement('section');el.className='scene cover';el.dataset.i=0
 el.innerHTML=preludeHTML()
 $('#stage').append(el);scenes.push(el)
 figures.push(fiberCover(el))
}
let coverP=0,coverGoal=0,coverTween=null
function setCover(goal){
 coverGoal=Math.max(0,Math.min(1,goal));cancelAnimationFrame(coverTween)
 const step=()=>{coverP+=(coverGoal-coverP)*(reduce?1:.085);if(Math.abs(coverGoal-coverP)>.0005)coverTween=requestAnimationFrame(step);else coverP=coverGoal}
 step()
}
function buildScene(i){
 const [k,page,,loc,title,intro,formula,answer]=chapters[i]
 const el=document.createElement('section');el.className='scene';el.dataset.i=i;el.hidden=true
 const parts=loc.split(' · '),sec=parts[0],what=parts.slice(1).join(' · ')
 el.classList.add('l-'+(layouts[k]||'stack'))
 if(!animated.has(k))el.classList.add('textonly')
 const thm=statements[k]?results.get(statements[k]):null
 el.innerHTML=`<div class="kicker"><span class="sc">${sec}</span>${what?'<span class="what">'+what+'</span>':''}<button class="pg mono" hidden>p. ${page}</button></div>
 <h2>${title}</h2>
 ${thm?statement(thm):''}
 <div class="text"><p>${withAsides(k,intro)}</p></div>
 <div class="equation">${formula?math(formula,true):''}</div>
 <div class="figure"><canvas></canvas><div class="symcard" hidden></div></div>
 <div class="controls"></div>
 <div class="answer">${withAsides(k,rewrite[k]||answer)}</div>
 <div class="reference"><button class="replay" hidden></button></div>
 <div class="turn"></div>`
 $('#stage').append(el);scenes.push(el)
 extras[k]?.(el)
 annotate(el)
 figures.push(makeFigure(el,i))
 symbolize(el,k)
 el.querySelector('.pg').onclick=()=>{hideSecond();aim()}
}

// Scenes take different shapes so the eye does not settle into a template.
// A picture only where watching something move is the point. Elsewhere, text.
// A theorem set as a journal would set it: bold small-caps lead, italic body.
function statement(r){
 const lines=r.formal.split('\n')
 return '<div class="statement"><p><button class="cite lead" data-result="'+r.id+'">'+r.label+'.</button> '+lines.map(l=>l.startsWith('@')?'</p><div class="identity">'+math(l.slice(1),true)+'</div><p>':prose(l)+' ').join('')+'</p></div>'
}

// ───────────────────────────── Spine
function buildSpine(){
 const spine=$('#spine')
 let html='<div class="ticks">'
 groups.forEach(([start,name],g)=>{
  const end=groups[g+1]?.[0]??chapters.length
  html+='<div class="grp" style="flex:'+(end-start)+';--g:'+partColors[g]+'"><span class="gname">'+name+'</span><div class="row">'
  for(let i=start;i<end;i++)html+='<button class="tick" data-to="'+i+'" data-tip-title="'+labels[i]+' · p. '+chapters[i][1]+'" data-tip="'+takeaways[i]+'" aria-label="'+labels[i]+'"></button>'
  html+='</div></div>'
 })
 html+='</div><div class="count"><span id="count"></span></div>'
 spine.innerHTML=html
}
function refreshSpine(){
 $$('.tick').forEach(t=>{const i=+t.dataset.to;t.classList.toggle('current',i===idx);t.classList.toggle('read',seen.has(i)&&i!==idx)})
 $('#count').innerHTML=idx?'<b>'+idx+'</b> / '+(chapters.length-1):''
 $$('.grp').forEach(g=>g.classList.toggle('here',!!g.querySelector('.tick.current')))
}

// ───────────────────────────── Navigation
// Keep the clicked passage in view as the paper shrinks back into its pane.
function returnToSlide(mark){
 const paper=$('#paper'),lens=$('#lens')
 const full=paper.getBoundingClientRect(),start=mark.getBoundingClientRect()
 // Coming from the prelude the pane would still be opening; measure it at its final width.
 document.body.style.transition='none'
 go(+mark.dataset.to,{fromPaper:true})
 layoutPaper()
 const pane=paper.getBoundingClientRect(),end=mark.getBoundingClientRect()
 document.body.style.transition=''
 if(reduce)return
 const timing={duration:420,easing:'cubic-bezier(.22,.75,.25,1)'}
 // Hold the lens at its final size so resizing the frame doesn't relayout the PDF.
 const fixed={alignSelf:'flex-start',width:lens.clientWidth+'px',height:lens.clientHeight+'px',flex:'none',overflow:'visible',transformOrigin:'0 0'}
 const scale=start.width/end.width
 const x=start.left-full.left-(end.left-pane.left)*scale
 const y=start.top-full.top-(end.top-pane.top)*scale
 lens.animate([
  {...fixed,transform:`translate(${x}px,${y}px) scale(${scale})`},
  {...fixed,transform:'none'}
 ],timing)
 paper.animate([full,pane].map(r=>({width:r.width+'px',height:r.height+'px',zIndex:40})),timing)
}
// The old scene lifts away as the new one settles in, both in the direction of travel.
function swap(old,next,forward,instant){
 const stage=$('#stage'),top=stage.scrollTop,H=stage.clientHeight,W=stage.clientWidth
 const box=old&&old!==next&&!old.hidden&&{w:old.offsetWidth,r:W-old.offsetLeft-old.offsetWidth,o:+getComputedStyle(old).opacity}
 for(const s of scenes){s.getAnimations().forEach(a=>a.cancel());s.style.cssText='';s.hidden=s!==next&&s!==old}
 next.hidden=false
 if(reduce||instant||!box){if(old&&old!==next)old.hidden=true;stage.scrollTop=0;return}
 // Lifted out of the flow exactly where it was, pinned to the right edge of the stage.
 old.style.cssText=`position:absolute;top:${-top}px;right:${box.r}px;width:${box.w}px;height:${top+H}px;min-height:0;margin:0;overflow:hidden;pointer-events:none`
 stage.scrollTop=0
 const s=forward?1:-1
 old.animate([{opacity:box.o,transform:'none'},{opacity:0,transform:`translateY(${-12*s}px)`}],{duration:150,easing:'ease-in',fill:'forwards'}).onfinish=()=>{old.hidden=true;old.style.cssText='';old.getAnimations().forEach(a=>a.cancel())}
 next.animate([{opacity:0,transform:`translateY(${22*s}px)`},{opacity:1,transform:'none'}],{duration:460,delay:90,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'})
}
// While the paper slides in or out, set the scene at its final width so the text does not reflow.
let settleTimer
function holdWidth(el,cover){
 if(reduce||innerWidth<=900)return
 const full=innerWidth-(cover?0:$('#lens').offsetWidth),w=cover?full:Math.min(full,parseFloat(getComputedStyle(el).maxWidth)||full)
 el.style.width=w+'px';el.style.marginLeft=`calc(100% - ${(full+w)/2}px)`;el.style.marginRight=0
 clearTimeout(settleTimer);settleTimer=setTimeout(()=>{el.style.width=el.style.marginLeft=el.style.marginRight='';figures[idx].resize()},880)
}
let hashTimer
function go(j,{push=true,follow=true,fromPaper=false,at}={}){
 j=Math.max(0,Math.min(chapters.length-1,j))
 const from=idx,forward=j>from
 closeOverlay();hidePeek();clearTip();hideSecond()
 if(follow&&document.body.classList.contains('xray'))toggleOriginal(false,false)
 if(j===idx&&scenes[j].hidden===false){if(follow&&j)aim();return}
 idx=j;seen.add(j);switched=performance.now()
 // Browsers ration history updates; write the address once the reader has settled.
 clearTimeout(hashTimer);if(push)hashTimer=setTimeout(()=>history.replaceState(null,'','#'+(idx+1)),220)
 const wasCover=document.body.classList.contains('cover'),turning=wasCover!==(j===0)
 swap(scenes[from],scenes[j],forward,fromPaper)
 document.body.classList.toggle('cover',j===0)
 clearTimeout(settleTimer)
 if(turning)holdWidth(scenes[j],!j)
 if(turning||fromPaper)holdThread(fromPaper?440:640)
 figures[j].resize()
 if(j&&!scenes[j].classList.contains('textonly'))figures[j].activate(forward)
 if(j){if(follow)passThread(()=>aim(wasCover,at,tie.away>.5));else{markPassage(false,true);holdThread(140)}}
 refreshSpine()
}
const next=()=>{if(idx===0&&coverGoal<1&&!document.body.classList.contains('xray')){setCover(coverGoal<.3?.45:1);return}go(idx+1)}
const prev=()=>{if(idx===0){setCover(coverGoal>.6?.45:0);return}if(idx===1){go(0);setCover(1);return}go(idx-1)}

// ───────────────────────────── Tips, peeks, overlays
function place(el,box,below=false){
 const r=el.getBoundingClientRect();box.hidden=false
 let x=r.left+r.width/2-box.offsetWidth/2,y=below?r.bottom+10:r.top-box.offsetHeight-10
 if(y<8)y=r.bottom+10
 if(y+box.offsetHeight>innerHeight-8)y=r.top-box.offsetHeight-10
 box.style.left=Math.min(innerWidth-box.offsetWidth-10,Math.max(10,x))+'px'
 box.style.top=Math.max(8,y)+'px'
}
function clearTip(){$('#tip').hidden=true}
function tip(el,title,body){$('#tip').innerHTML=(title?'<b>'+title+'</b>':'')+prose(body);place(el,$('#tip'))}
let peekFor=null,peekTimer
function crop(page,a,b){
 const w=X1-X0
 return '<div class="crop" style="aspect-ratio:'+w+'/'+(b-a)+'"><img alt="Printed statement, page '+page+'" src="'+printPage(page)+'" style="width:'+(612/w*100)+'%;left:'+(-X0/w*100)+'%;top:'+(-a/(b-a)*100)+'%"></div>'
}
function showPeek(el){
 clearTimeout(peekTimer)
 const id=el.dataset.result,r=results.get(id);if(peekFor===el)return
 peekFor=el
 const box=$('#peek')
 box.innerHTML='<div class="phead"><b>'+r.label+'</b><span class="mono">p. '+r.page+'</span></div>'+crop(r.page,r.from,r.to)+'<div class="pplain">'+resultText(r.plain)+'</div><div class="pfoot mono">click to show it on the paper</div>'
 place(el,box,true)
}
function hidePeek(){peekFor=null;$('#peek').hidden=true}
// Panels fade in when they open (folio.css) and fade back to the reading when they close.
let panelFade=null
function overlay(html){panelFade?.cancel();panelFade=null;$('#sheet').innerHTML='<button class="x mono" type="button" onclick="closeOverlay()">Close</button>'+html;$('#overlay').hidden=false;$('#overlay').scrollTop=0;clearTip();hidePeek();$('#overlay').style.pointerEvents=''}
function closeOverlay(){
 const box=$('#overlay');if(box.hidden||panelFade)return
 if(reduce){box.hidden=true;return}
 box.style.pointerEvents='none'
 panelFade=box.animate({opacity:0},{duration:280,easing:'ease-out',fill:'forwards'})
 panelFade.onfinish=()=>{box.hidden=true;box.style.pointerEvents='';panelFade.cancel();panelFade=null}
}
function outline(){
 let html='<h1>Contents</h1><div class="toc">'
 groups.forEach(([start,name],g)=>{
  const end=groups[g+1]?.[0]??chapters.length
  html+='<section><h3 class="sc">'+name+'</h3>'
  for(let i=start;i<end;i++)html+='<a href="#'+(i+1)+'" data-to="'+i+'" class="'+(i===idx?'here':'')+'"><span class="n mono">'+String(i).padStart(2,'0')+'</span><span class="t"><b>'+(i?chapters[i][4]:'Does a network’s function determine its parameters?')+'</b><em>'+takeaways[i]+'</em></span><span class="p mono">p.&nbsp;'+chapters[i][1]+'</span></a>'
  html+='</section>'
 })
 overlay(html+'</div>'+comparison())
}
const comparison=()=>`<h3 class="sc cmp">The fiber theorems side by side</h3><table class="cmp"><thead><tr><th></th><th>Assumptions</th><th>Generic fiber</th></tr></thead><tbody>
<tr><td><a data-to="5" href="#6">3.1</a></td><td>Generic coefficients, ${math('r\\ge5')}. Biases free or zero.</td><td>A point, even over ${math('\\mathbb C')}.</td></tr>
<tr><td><a data-to="6" href="#7">3.2</a></td><td>Free biases, ${math('r\\ge3')}, ${math("\\sigma'(-\\tau)=0")}.</td><td>${math('(D_lW_l,\\,D_l(b_l+\\tau\\mathbf 1)-\\tau\\mathbf 1)')}, ${math('D_l\\in\\mu_d(\\delta(\\sigma_\\tau))_{\\mathbb R}')}.</td></tr>
<tr><td><a data-to="14" href="#15">3.3</a></td><td>Zero biases, ${math('r\\ge2')}, ${math("\\sigma(0)=\\sigma'(0)=0")}.</td><td>${math('(D_lW_l)')}, ${math('D_l\\in\\mu_d(\\delta(\\sigma))_{\\mathbb R}')}.</td></tr>
<tr><td><a data-to="7" href="#8">plain</a></td><td>Generic σ, ${math('r\\ge10d^2-9d+4')} ${reference(2,'[2]')}; monomial, ${math('r>6D^2-6D+1')} ${reference(5,'[5]')}.</td><td>Hidden-neuron permutations, and for monomials rescalings.</td></tr></tbody></table>`
function glossary(){
 overlay('<h1>Definitions</h1><dl class="terms">'+Object.keys(definitions).sort((a,b)=>a.localeCompare(b,'en',{sensitivity:'base'})).map(k=>'<div><dt>'+k.split('|')[0]+'</dt><dd>'+citeResults(prose(definitions[k]))+'</dd></div>').join('')+'</dl>')
}

// How the results depend on one another (folio-graph.js).
function dependenciesOverlay(){
 overlay('<h1>Dependencies</h1>'+graphView())
 wireGraph($('#sheet .graph'))
}

function bibliographyOverlay(id){
 overlay('<h1>References</h1><p class="bintro">Numbered as in the paper. Each entry notes the role the work plays in the argument.</p><ol class="biblist">'+bibliography.slice(1).map((b,i)=>'<li id="bib-'+(i+1)+'" class="'+(i+1===+id?'here':'')+'">'+bibCard(i+1)+'<div class="blinks mono">'+bibLinks(i+1)+'</div></li>').join('')+'</ol>')
 if(id)requestAnimationFrame(()=>$('#bib-'+id)?.scrollIntoView({block:'center'}))
}
function tipBib(el){const id=+el.dataset.bib,b=bibliography[id];$('#tip').innerHTML='<b>['+id+']</b><div class="tbib">'+bibText(id)+'</div>'+(b.role?'<div class="trole">'+citeResults(prose(b.role))+'</div>':'')+'<div class="tfoot mono">click for all references</div>';place(el,$('#tip'))}

// ───────────────────────────── Boot (called at the end of stage.js)
function boot(){
 history.scrollRestoration='manual'
 buildPaper();buildCover()
 for(let i=1;i<chapters.length;i++)buildScene(i)
 buildSpine()
 const start=Math.min(chapters.length-1,Math.max(0,(parseInt(location.hash.slice(1))||1)-1))
 idx=-1;scenes.forEach(s=>s.hidden=true)
 idx=start;scenes[start].hidden=false;document.body.classList.toggle('cover',!start);seen.add(start)
 requestAnimationFrame(()=>{layoutPaper();figures[start].resize();if(start)figures[start].activate();aim(true);holdThread(250);refreshSpine()})
 document.addEventListener('click',e=>{
  const ask=e.target.closest('.ask');if(ask)return toggleAside(ask)
  const to=e.target.closest('[data-to]')
  if(to&&!e.metaKey&&!e.ctrlKey){
   e.preventDefault()
   if(to.matches('body.xray .mark'))returnToSlide(to)
   else go(+to.dataset.to)
   return
  }
  const bb=e.target.closest('[data-bib]')
  if(bb){e.preventDefault();clearTip();bibliographyOverlay(bb.dataset.bib);return}
  const c=e.target.closest('.cite')
  if(c){closeOverlay();hidePeek();showSecond(c.dataset.result);return}
  if(e.target.closest('#overlay')&&!e.target.closest('#sheet'))closeOverlay()
 })
 document.addEventListener('pointerover',e=>{
  if(e.pointerType==='touch')return
  const t=e.target
  if(t.closest('#peek')){clearTimeout(peekTimer);return}
  const sym=t.closest('.sym');if(sym)return lightSymbol(sym)
  const term=t.closest('.term');if(term){const g=gloss.get(term.dataset.word);return tip(term,g.name,g.meaning)}
  const bb=t.closest('[data-bib]');if(bb)return tipBib(bb)
  const c=t.closest('.cite');if(c)return showPeek(c)
  const tk=t.closest('[data-tip]');if(tk)return tip(tk,tk.dataset.tipTitle,tk.dataset.tip)
 })
 document.addEventListener('pointerout',e=>{
  const t=e.target
  if(t.closest('.sym')&&!e.relatedTarget?.closest?.('.sym'))unlight()
  if(t.closest('.term,[data-tip],[data-bib]'))clearTip()
  if(t.closest('.cite,#peek')&&!e.relatedTarget?.closest?.('.cite,#peek'))peekTimer=setTimeout(hidePeek,260)
 })
 document.addEventListener('focusin',e=>{const t=e.target;if(t.matches('.term')){const g=gloss.get(t.dataset.word);tip(t,g.name,g.meaning)}else if(t.matches('[data-bib]'))tipBib(t);else if(t.matches('.cite'))showPeek(t)})
 document.addEventListener('focusout',()=>{clearTip()})
 $('#stage').addEventListener('scroll',()=>{clearTip();hidePeek()})
 $('#stage').addEventListener('wheel',onWheel,{passive:false})
 let touchY=null
 $('#stage').addEventListener('touchstart',e=>{if(!idx)touchY=e.touches[0].clientY},{passive:true})
 $('#stage').addEventListener('touchmove',e=>{if(idx||touchY==null)return;const y=e.touches[0].clientY;setCover(coverGoal+(touchY-y)/500);touchY=y},{passive:true})
 $('#b-terms').onclick=glossary;$('#b-deps').onclick=dependenciesOverlay;$('#b-refs').onclick=()=>bibliographyOverlay();$('#b-original').onclick=()=>toggleOriginal();$('#leave').onclick=()=>toggleOriginal(false)
 addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||e.target.matches('input,textarea'))return
  const k=e.key
  if(!$('#overlay').hidden&&!panelFade)return
  // A key held down also waits for each scene to arrive.
  if(e.repeat&&performance.now()<Math.max(switched+HOLD,tie.hold+DRAW)&&/^(Arrow|Page| $)/.test(k)){e.preventDefault();return}
  if(k==='Escape'){if(document.body.classList.contains('xray'))toggleOriginal(false);else{hidePeek();clearTip();hideSecond();aim()}return}
  if(['ArrowRight','ArrowDown','PageDown',' '].includes(k)){if(k===' '&&e.target.matches('button'))return;e.preventDefault();next()}
  else if(['ArrowLeft','ArrowUp','PageUp'].includes(k)){e.preventDefault();prev()}
  else if(k==='o'||k==='O')toggleOriginal()
  else if(k==='g'||k==='m')outline()
  else if(k==='d')glossary()
  else if(k==='t')dependenciesOverlay()
  else if(k==='b')bibliographyOverlay()
  else if(k==='r'&&idx)figures[idx].activate(true)
  else if(k==='Home')go(0)
  else if(k==='End')go(chapters.length-1)
 })
 // A slider keeps focus after a drag; give the arrow keys back to the reader.
 document.addEventListener('pointerup',e=>{if(e.target.matches?.('input[type=range]'))setTimeout(()=>e.target.blur(),0)})
 addEventListener('hashchange',()=>{const j=(parseInt(location.hash.slice(1))||1)-1;if(j!==idx)go(j,{push:false})})
 addEventListener('resize',()=>{layoutPaper();figures[idx].resize()})
 document.fonts.ready.then(()=>{layoutPaper();figures[idx].resize()})
 new ResizeObserver(()=>{layoutPaper();figures[idx]?.resize()}).observe($('#lens'))
 new ResizeObserver(()=>figures[idx]?.resize()).observe($('#stage'))
 let last=performance.now()
 const loop=now=>{
  const dt=Math.min(.05,Math.max(.001,(now-last)/1000));last=now
  if(($('#overlay').hidden||panelFade)&&!scenes[idx].classList.contains('textonly'))figures[idx].paint(now)
  moveDesk(now,dt)
  requestAnimationFrame(loop)
 }
 requestAnimationFrame(loop)
}
// Light up every occurrence of a symbol and say what it is.
function lightSymbol(el){
 const scene=el.closest('.scene'),s=el.dataset.s
 $$('.sym.lit').forEach(x=>x.classList.remove('lit'))
 $$('.sym',scene).filter(x=>x.dataset.s===s).forEach(x=>x.classList.add('lit'))
 const card=scene.querySelector('.symcard')
 card.innerHTML='<span class="glyph">'+math(s==='˙'?'\\dot{\\ }':s==='M'?'\\mathcal M':s)+'</span><span>'+prose(el.dataset.m)+'</span>'
 card.hidden=false
 const fig=scene.querySelector('.figure').getBoundingClientRect(),r=el.getBoundingClientRect()
 card.style.left=Math.max(0,Math.min(fig.width-card.offsetWidth,r.left+r.width/2-fig.left-card.offsetWidth/2))+'px'
}
function unlight(){$$('.sym.lit').forEach(x=>x.classList.remove('lit'));$$('.symcard').forEach(c=>c.hidden=true)}
