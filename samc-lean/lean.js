// The parallel reading. Every scene is a short sequence of beats. One beat ties together
// a phrase on the printed page, the same phrase in the statement, its Lean counterpart and a figure.
const Lean=(()=>{
const D=LEAN.scenes,views={},mix=(a,b,k)=>a+(b-a)*k,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),smooth=k=>{k=clamp(k);return k*k*(3-2*k)}
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
const el=(tag,cls,parent)=>{const e=document.createElement(tag);if(cls)e.className=cls;parent?.append(e);return e}
// «…» sets Lean inside prose.
const text=s=>prose(citeRefs(s.replace(/«([^»]+)»/g,(_,c)=>'<code>'+esc(c).replace(/\$/g,'&#36;')+'</code>')))

// ── reading Lean, token by token
const KEY=new Set('theorem lemma def structure where by have let obtain exact rw at omega by_contra classical fun only using change simpa'.split(' '))
const WHOLE=/^(Relation\.ReflTransGen|Finset\.univ|Fintype\.card|Nat\.card)/
function tokens(code){
 const out=[];let i=0
 const push=(t,k)=>{out.push({t,k,a:i,b:i+t.length});i+=t.length}
 while(i<code.length){
  const r=code.slice(i);let m
  if(m=/^\s+/.exec(r))push(m[0],'ws')
  else if(m=/^--[^\n]*/.exec(r))push(m[0],'comment')
  else if(m=WHOLE.exec(r))push(m[0],'lib')
  else if(m=/^#\w+ \w+/.exec(r))push(m[0],'kw')
  else if(m=/^\.[A-Za-z_][\w']*/.exec(r))push(m[0],LEAN.unfold[m[0].slice(1)]?'samc':'member')
  else if(m=/^\.\d/.exec(r))push(m[0],'member')
  else if(m=/^[A-Za-z_Ͱ-Ͽℕ][\w'✝Ͱ-Ͽ₀-ₜ]*/.exec(r))push(m[0],KEY.has(m[0])?'kw':LEAN.unfold[m[0]]?'samc':LEAN.mathlib[m[0]]?'lib':'id')
  else if(m=/^(:=|::|\+\+|=>)/.exec(r))push(m[0],'op')
  else push([...r][0],'op')
 }
 return out
}
// Names introduced in brackets, with what they stand for.
function binders(code){
 const m=new Map()
 for(const x of code.matchAll(/[({]([^(){}:]+) : /g)){let d=1,j=x.index+x[0].length;const s=j;while(j<code.length&&d){if('({'.includes(code[j]))d++;if(')}'.includes(code[j]))d--;j++}
  for(const n of x[1].trim().split(/\s+/))m.set(n,code.slice(s,j-1).replace(/\s+/g,' '))}
 for(const x of code.matchAll(/[∀∃] ([\w Γ'ΔΞ]+?)(?:,| :)/g))for(const n of x[1].split(' '))if(!m.has(n))m.set(n,'')
 return m
}
function codeHTML(code,names){
 return tokens(code).map(t=>{
  if(t.k==='ws')return t.t
  const u=t.k==='samc'?` data-unfold="${t.t.replace(/^\./,'')}" role="button" tabindex="0"`:''
  return `<span class="tk ${t.k}${names?.has(t.t)?' bound':''}" data-a="${t.a}" data-b="${t.b}"${u}>${esc(t.t)}</span>`
 }).join('')
}
function explain(t,view){
 const s=t.textContent,unf=t.dataset.unfold
 if(unf)return [unf,LEAN.unfold[unf].plain+' <em>Click to unfold.</em>']
 if(LEAN.mathlib[s])return [s.replace(/^\./,''),LEAN.mathlib[s]]
 if(/^\.\d$/.test(s))return [s,'Picks out one part of a bundle of facts.']
 if(Object.hasOwn(LEAN.syntax,s)&&!(s==='s'&&t.nextSibling?.textContent!=='('))return [s,LEAN.syntax[s]]
 const hyp=view&&view.names.get(s)
 if(hyp)return [s,'<code>'+esc(hyp)+'</code>']
 const g=view&&view.goalNames.get(s);if(g)return [s,'<code>'+esc(g)+'</code>']
 return null
}

// ── highlights that glide from one clause to the next
function glide(layer,pool,rects,cls){
 while(pool.length<rects.length){const d=el('i',cls,layer);pool.push(d)}
 pool.forEach((d,i)=>{
  const r=rects[Math.min(i,rects.length-1)],on=i<rects.length
  if(r){const fresh=!d.classList.contains('on');if(fresh&&on&&!d.dataset.ready){d.style.transition='none'}
   d.style.left=r[0]+'px';d.style.top=r[1]+'px';d.style.width=r[2]-r[0]+'px';d.style.height=r[3]-r[1]+'px'
   if(d.style.transition==='none'){d.getBoundingClientRect();d.style.transition='';d.dataset.ready=1}}
  d.classList.toggle('on',on)
 })
}
function lineRects(nodes,pad=[3,2]){
 const L=[]
 for(const n of nodes){
  const x=n.offsetLeft,y=n.offsetTop,w=n.offsetWidth,h=n.offsetHeight,c=y+h/2,l=L.find(l=>Math.abs((l[1]+l[3])/2-c)<10)
  if(l){l[0]=Math.min(l[0],x);l[2]=Math.max(l[2],x+w);l[1]=Math.min(l[1],y);l[3]=Math.max(l[3],y+h)}else L.push([x,y,x+w,y+h])
 }
 return L.sort((a,b)=>a[1]-b[1]).map(l=>[l[0]-pad[0],l[1]-pad[1],l[2]+pad[0],l[3]+pad[1]])
}

// The English statement, cut into words that can travel.
function wordsHTML(en){
 let html=''
 const piece=(s,id)=>{
  for(const m of s.matchAll(/\$[^$]+\$[,.;:?!]*|[^\s$]+|\s+/g)){
   if(/^\s+$/.test(m[0])){html+=' ';continue}
   html+=`<span class="wd"${id?` data-id="${id}"`:''}>${prose(m[0])}</span>`
  }
 }
 let last=0
 for(const m of en.matchAll(/\[\[(\w+)\|([\s\S]*?)\]\]/g)){piece(en.slice(last,m.index));piece(m[2],m[1]);last=m.index+m[0].length}
 piece(en.slice(last));return html
}

class View{
 constructor(section,key,reduce){
  Object.assign(this,{key,reduce,section,d:D[key],i:0,p:0,timers:new Set(),marksW:[],marksL:[],goalNames:new Map()})
  const d=this.d,s=reading[+section.dataset.i]
  section.classList.add('score');section.classList.toggle('proof',d.proof);section.classList.toggle('codeless',!d.code)
  const parts=s.location.split(' · ')
  section.innerHTML=`<div class="kicker"><span>${s.location}</span>${d.decl?`<a class="decl" href="${d.url}" target="_blank" rel="noopener" title="Open this passage of the Lean source">${d.decl} ↗</a>`:''}</div><h2>${s.title}</h2>`
  this.names=binders(d.code||'')
  if(d.code){
   const bar=el('div','dialrow',section)
   if(d.en)bar.innerHTML='<div class="dial"><button data-p="0">In words</button><input type="range" min="0" max="1000" value="0" aria-label="From the printed statement to Lean"><button data-p="1">In Lean</button></div>'
   const slab=this.slab=el('div','slab',section),inner=this.inner=el('div','inner',slab)
   if(d.en){this.W=el('div','en',inner);this.W.innerHTML='<div class="marks"></div>'+wordsHTML(d.en)}
   this.L=el('pre','ln',inner);this.L.innerHTML='<div class="marks"></div>'+codeHTML(d.code,this.names)+'<div class="checks"></div>'
   this.range=bar.querySelector('input');this.dial=bar
   if(d.en){
    this.range.addEventListener('input',()=>{cancelAnimationFrame(this.raf);this.morph(this.range.value/1000)})
    bar.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b)this.flip(+b.dataset.p)})
   }
   slab.addEventListener('click',e=>{const t=e.target.closest('.tk,.wd');if(!t||t.dataset.unfold)return;const j=this.beatOf(t);if(j>=0&&j!==this.i)this.go(j)})
  }
  const low=this.low=el('div','lower',section)
  this.stage=el('div',d.proof?'goals':'figwrap',low);this.note=el('div','note',low)
  if(!d.proof){this.host=el('div','fighost',this.stage);this.live=el('div','live',this.stage);this.live.setAttribute('aria-live','polite');this.ctl=el('div','figctl',this.stage)
   const self=this,ctx={host:this.host,reduce,later:(f,ms)=>{const t=setTimeout(()=>{this.timers.delete(t);f()},ms);this.timers.add(t)},clear:()=>this.stop(),say:h=>this.live.innerHTML=h,
    verdict:v=>this.verdict(v),controls:list=>{this.ctl.innerHTML='';for(const [n,f] of list){const b=el('button','',this.ctl);b.textContent=n;b.onclick=()=>{this.stop();f()}}},
    range:(n,a,b,v,f)=>{this.ctl.innerHTML=`<label><i>${n}</i><input type="range" min="${a}" max="${b}" value="${v}"><output>${v}</output></label>`;const r=this.ctl.querySelector('input');r.oninput=()=>{this.ctl.querySelector('output').value=r.value;f(+r.value)}}}
   this.show=FIGS.F[key]?.(ctx)
   if(!this.show)this.stage.remove(),low.classList.add('solo')
  }
  const foot=el('div','beats',section)
  foot.innerHTML='<button class="step" data-step="-1" aria-label="Previous step">←</button><div class="pips">'+d.beats.map((b,i)=>`<button data-beat="${i}" aria-label="Step ${i+1}: ${b.head.replace(/\$/g,'').replace(/"/g,'')}"></button>`).join('')+'</div><button class="step" data-step="1" aria-label="Next step">→</button>'
  foot.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.beat)this.go(+b.dataset.beat);else +b.dataset.step>0?next():prev()})
  this.pips=[...foot.querySelectorAll('[data-beat]')]
  this.groups();this.paintNote()
 }
 stop(){this.timers.forEach(clearTimeout);this.timers.clear()}
 toks(ranges){return [...this.L.querySelectorAll('.tk')].filter(t=>ranges.some(([a,b])=>+t.dataset.a>=a&&+t.dataset.b<=b))}
 groups(){
  if(!this.d.code)return
  const size=b=>b.ranges.reduce((a,[x,y])=>a+y-x,0),list=[...this.d.beats.filter(b=>b.ranges.length),...this.d.pairs].sort((a,b)=>size(b)-size(a))
  for(const b of list)for(const t of this.toks(b.ranges)){t.dataset.g=b.id||'';t.dataset.beat=this.d.beats.indexOf(b)}
  if(this.W)this.W.querySelectorAll('.wd[data-id]').forEach(w=>w.dataset.beat=this.d.beats.findIndex(b=>b.id===w.dataset.id))
 }
 beatOf(t){return t.dataset.beat===undefined?-1:+t.dataset.beat}
 // Where every word and token rests, measured without the travelling transforms.
 measure(){
  if(!this.d.code||!this.slab.clientWidth)return
  const cols=Math.max(...this.d.code.split('\n').map(l=>l.length)),W=this.slab.clientWidth-(this.hasChecks?30:8)
  this.L.style.fontSize=clamp((W-12)/(cols*.6),innerWidth<900?10:11,15.5)+'px'
  this.hL=this.L.offsetHeight;this.hW=this.W?this.W.offsetHeight:0
  if(this.W){
   const at=n=>[n.offsetLeft,n.offsetTop,n.offsetWidth,n.offsetHeight],gW=new Map(),gL=new Map(),add=(m,k,v)=>m.has(k)?m.get(k).push(v):m.set(k,[v])
   this.wd=[...this.W.querySelectorAll('.wd')].map(n=>({n,r:at(n),g:n.dataset.id}));this.tk=[...this.L.querySelectorAll('.tk')].map(n=>({n,r:at(n),g:n.dataset.g}))
   this.wd.forEach(w=>w.g&&add(gW,w.g,w));this.tk.forEach(t=>t.g&&add(gL,t.g,t))
   const ids=[...gW.keys()],link=(x,k,own,oth)=>{const o=oth?.[Math.min(oth.length-1,Math.floor((k+.5)/own.length*oth.length))];x.to=o?[o.r[0]+o.r[2]/2-x.r[0]-x.r[2]/2,o.r[1]+o.r[3]/2-x.r[1]-x.r[3]/2]:null;x.s=Math.max(0,ids.indexOf(x.g))/Math.max(1,ids.length)}
   for(const [g,ws] of gW)ws.forEach((w,k)=>link(w,k,ws,gL.get(g)));for(const [g,ts] of gL)ts.forEach((t,k)=>link(t,k,ts,gW.get(g)))
  }
  this.morph(this.p);this.mark();if(this.settle)requestAnimationFrame(this.settle)
 }
 // p runs from 0 (the printed sentence) to 1 (the Lean statement).
 morph(p){
  this.p=p
  const max=Math.max(130,$('#stage').clientHeight*(this.d.proof?.42:.42))
  if(!this.W){this.slab.style.height=Math.min(this.hL,max)+'px';this.slab.classList.toggle('scrolls',this.hL>max+4);this.L.style.opacity=1;return}
  const h=mix(this.hW,this.hL,smooth(p));this.slab.style.height=Math.min(h,max)+'px';this.inner.style.height=h+'px';this.slab.classList.toggle('scrolls',h>max+4)
  const lag=.42,local=s=>clamp((p-s*lag)/(1-lag)),rest=p===0||p===1
  this.W.style.visibility=p===1?'hidden':'';this.L.style.visibility=p===0?'hidden':''
  this.W.classList.toggle('back',p>.5);this.L.classList.toggle('back',p<=.5)
  if(this.wd)for(const w of this.wd){const k=local(w.s||0),x=smooth(k),y=smooth(Math.pow(k,1.5));w.n.style.transform=rest||!w.to?'':`translate(${w.to[0]*x}px,${w.to[1]*y}px)`;w.n.style.opacity=w.to?1-smooth(k/.62):1-smooth(p/.35)}
  if(this.tk)for(const t of this.tk){const k=local(t.s||0),x=1-smooth(k),y=1-smooth(Math.pow(k,1.5));t.n.style.transform=rest||!t.to?'':`translate(${t.to[0]*x}px,${t.to[1]*y}px)`;t.n.style.opacity=t.to?smooth((k-.38)/.62):smooth((p-.6)/.4)}
  this.W.firstChild.style.opacity=1-smooth(p/.25);this.L.firstChild.style.opacity=smooth((p-.75)/.25);this.L.lastChild.style.opacity=smooth((p-.8)/.2)
  this.range.value=p*1000;this.dial.querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.p===Math.round(p)))
 }
 flip(to,instant){
  cancelAnimationFrame(this.raf);if(!this.W)return
  if(instant||this.reduce){this.morph(to);return}
  const from=this.p,t0=performance.now(),T=1250*Math.abs(to-from);if(!T)return
  const step=now=>{const k=clamp((now-t0)/T);this.morph(mix(from,to,k));if(k<1)this.raf=requestAnimationFrame(step)}
  this.raf=requestAnimationFrame(step)
 }
 mark(){
  const b=this.d.beats[this.i];if(!this.d.code)return
  const on=b.ranges.length?this.toks(b.ranges):[]
  this.L.classList.toggle('focus',on.length>0);this.L.querySelectorAll('.tk').forEach(t=>t.classList.toggle('lit',on.includes(t)))
  const R=lineRects(on);glide(this.L.firstChild,this.marksL,R,'hi')
  if(this.W){const ws=b.id?[...this.W.querySelectorAll(`.wd[data-id="${b.id}"]`)]:[];glide(this.W.firstChild,this.marksW,lineRects(ws,[2,0]),'hi')}
  if(this.slab.classList.contains('scrolls')&&R.length){const mid=(R[0][1]+R.at(-1)[3])/2;this.slab.scrollTo({top:mid-this.slab.clientHeight/2,behavior:this.reduce?'auto':'smooth'})}
 }
 // ✓ or ✗ beside each clause, for definitions that are tested on the figure.
 verdict(v){
  if(!this.L)return
  const box=this.L.lastChild;this.hasChecks=true
  for(const b of this.d.beats){if(!b.id||!b.ranges.length||b.id==='head')continue
   let c=box.querySelector(`[data-v="${b.id}"]`);const has=Object.hasOwn(v,b.id)
   if(!c){if(!has)continue;c=el('b','',box);c.dataset.v=b.id}
   const t=this.toks([b.ranges[0]]),last=t.at(-1);c.style.top=last.offsetTop+'px';c.style.left=last.offsetLeft+last.offsetWidth+'px'
   const s=has?(v[b.id]?'ok':'no'):'';if(c.className!==s){c.className=s;c.textContent=s==='ok'?'✓':s==='no'?'✗':''}
  }
 }
 paintNote(){
  const b=this.d.beats[this.i],n=el('div','ncard')
  n.innerHTML=`<h3>${text(b.head)}</h3>${b.say?`<p class="say">“${prose(esc(b.say).replace(/e([₀ₙ])/g,(_,d)=>'$e_'+(d==='₀'?'0':'n')+'$'))}”</p>`:''}<p>${text(b.note)}</p>`
  cite(n);[...this.note.children].forEach(o=>{if(this.reduce)return o.remove();o.classList.add('gone');setTimeout(()=>o.remove(),200)})
  this.note.append(n);this.pips.forEach((p,i)=>{p.classList.toggle('now',i===this.i);p.classList.toggle('done',i<this.i)})
  if(this.d.proof)this.goal()
 }
 goal(){
  const b=this.d.beats[this.i],end=b.goal.goal===null,at=end?this.i-1:this.i,g=this.d.beats[at].goal,box=this.stage,prevG=end?g:this.d.beats[at-1]?.goal,first=this.d.beats[0].goal
  if(!box.children.length)box.innerHTML='<div class="ghead"><span>What Lean knows</span></div><div class="hyps"></div><div class="turnstile"></div>'
  const H=box.querySelector('.hyps'),Tn=box.querySelector('.turnstile'),hide=/✝|^V$/
  H.classList.toggle('spent',end)
  const key=h=>h[0]+':'+h[1],old=new Set((prevG?.hyps||g.hyps).map(key)),base=new Set(first.hyps.map(key)),shown=g.hyps.filter(h=>!hide.test(h[0]))
  const given=shown.filter(h=>base.has(key(h))),more=shown.filter(h=>!base.has(key(h)))
  const row=h=>`<div class="hyp${old.has(key(h))?'':' new'}"><b>${esc(h[0])}</b><span>: ${codeHTML(h[1].replace(/ :=\n[\s\S]*/,''))}</span></div>`
  this.goalNames=new Map(shown.map(h=>[h[0],h[1].replace(/ :=\n[\s\S]*/,'')]).flatMap(([n,t])=>n.split(' ').map(x=>[x,t])))
  H.innerHTML=this.i===0||!more.length?given.map(row).join(''):`<details><summary>${given.length} facts given at the start</summary>${given.map(row).join('')}</details>`+more.map(row).join('')
  const changed=prevG&&prevG.goal!==g.goal
  Tn.innerHTML=end?'<span class="nogoals">No goals</span><span class="after">The proof is complete.</span>':'<i>⊢</i> '+codeHTML(g.goal);Tn.classList.toggle('new',end||!!changed)
  const settle=()=>H.scrollTo({top:this.i?H.scrollHeight:0,behavior:'auto'});requestAnimationFrame(settle);this.settle=settle
 }
 go(i,{instant=false,fromScene=false}={}){
  i=clamp(i,0,this.d.beats.length-1);const same=i===this.i&&!fromScene;if(same)return
  this.stop();this.i=i;const b=this.d.beats[i]
  closeUnfold();clearTip();this.paintNote()
  if(this.W)this.flip(b.words?0:1,instant)
  this.mark();if(this.ctl)this.ctl.innerHTML=''
  if(this.show)this.show(b.fig,b,i)
  paperMark(instant,fromScene&&free);tickFill()
  history.replaceState(null,'','#'+(idx+1)+(i?'.'+(i+1):''))
 }
 // The reader's hooks
 activate(forward){const i=Math.min(wanted??(forward===false?this.d.beats.length-1:0),this.d.beats.length-1);wanted=null;this.p=this.d.beats[i].words&&this.W?0:1;this.measure();this.go(i,{instant:true,fromScene:true});this.measure()}
 resize(){this.measure()}
 leave(){this.stop();cancelAnimationFrame(this.raf)}
 step(dir){const j=this.i+dir;if(j<0||j>=this.d.beats.length)return false;this.go(j);return true}
 paint(){}
 // Room a clause may sit from the left edge and still be reached without crossing code.
 indent(){return this.p<.5&&this.W?4:this.L.offsetWidth?parseFloat(getComputedStyle(this.L).fontSize)*.6*4+6:0}
 anchor(){
  if(this.d.code){const m=(this.p<.5&&this.W?this.marksW:this.marksL).find(m=>m.classList.contains('on'));if(m){const r=m.getBoundingClientRect(),s=this.slab.getBoundingClientRect();if(r.bottom>s.top&&r.top<s.bottom){const inset=r.left-s.left-8>this.indent();return inset?{x:s.left+1,y:r.bottom-1,tail:r.left}:{x:r.left-7,y:r.top+Math.min(r.height,24)/2}}}}
  const r=this.section.querySelector('h2').getBoundingClientRect();return {x:r.left-14,y:r.top+r.height/2}
 }
}
let wanted=null
const view=()=>views[chapters[idx]?.[0]]

// ── the printed page
const paperPool=[]
const sheetRect=r=>{const s=$(`.sheet[data-page="${r[0]}"]`);return [s.offsetLeft+(r[1]-1.5)*pageScale,pageTop[r[0]]+(r[2]-.5)*pageScale,s.offsetLeft+(r[3]+1.5)*pageScale,pageTop[r[0]]+(r[4]+.5)*pageScale]}
function paperMark(instant,keepPosition=false){
 const vw=view(),rs=vw?vw.d.beats[vw.i].rects.filter(Boolean):[];if(!pageTop.length)return
 const R=rs.map(sheetRect);glide($('#sheets'),paperPool,R,'ph')
 if(keepPosition||!R.length||document.body.classList.contains('xray'))return
 const H=$('#lens').clientHeight,top=R[0][1],bot=R.at(-1)[3],base=cam.to
 $$('.sheet').forEach(s=>s.classList.toggle('here',+s.dataset.page===rs[0][0]))
 if(instant||top<base+H*.14||bot>base+H*.86){
  // Keep the whole passage in view when it fits, otherwise follow the phrase.
  let y=(top+bot)/2-H*.44;const f=rectOn(+chapters[idx][1],...span(chapters[idx][2]))
  if(instant&&f&&+chapters[idx][1]===rs[0][0]){const c=f.y+f.h/2-H*.44;if(top>c+H*.1&&bot<c+H*.9)y=c}
  flyTo(y)
 }
}
function relayPaper(){paperPool.forEach(p=>p.style.transition='none');const vw=view();if(vw&&pageTop.length)glide($('#sheets'),paperPool,vw.d.beats[vw.i].rects.map(sheetRect),'ph');$('#sheets').getBoundingClientRect();paperPool.forEach(p=>p.style.transition='')}

// ── progress inside the current scene
function tickFill(){const vw=view();$$('.tick').forEach(t=>t.style.removeProperty('--p'));const t=$('.tick.current');if(vw&&t)t.style.setProperty('--p',(vw.i+1)/vw.d.beats.length*100+'%')}

// ── unfolding definitions in place
let trail=[]
function unfold(name,from,keep){
 const u=LEAN.unfold[name];if(!u)return
 clearTip();const box=$('#unfold');if(!keep)trail=[];trail.push(name)
 box.innerHTML='<div class="crumbs">'+trail.map((t,i)=>i<trail.length-1?`<button data-crumb="${i}">${t}</button><i>›</i>`:`<b>${t}</b>`).join('')+`<a href="${u.url}" target="_blank" rel="noopener">${u.file} ↗</a></div><p>${text(u.plain)}</p><pre>${codeHTML(u.code,binders(u.code))}</pre>`
 if(from)place(from,box,true);box.hidden=false
 const r=box.getBoundingClientRect();if(r.bottom>innerHeight-8)box.style.top=Math.max(8,innerHeight-8-r.height)+'px'
}
function closeUnfold(){const b=$('#unfold');if(b&&!b.hidden){b.hidden=true;trail=[];return true}return false}

// ── the phrasebook
function phrasebook(){
 const rows=reading.map((s,i)=>[s,i]).filter(([s])=>D[s.key]?.code&&s.key!=='trust').map(([s,i])=>`<tr><td><a href="#${i+1}" data-to="${i}">${s.location.split(' · ')[1]}</a></td><td>${s.takeaway}</td><td><a class="mono" href="${D[s.key].url}" target="_blank" rel="noopener">${D[s.key].decl.replace('Samc.','')}</a></td></tr>`).join('')
 const dl=o=>'<dl class="terms syntax">'+Object.entries(o).filter(([k])=>k!=='|').map(([k,v])=>`<div><dt><code>${esc(k.replace(/^\./,''))}</code></dt><dd>${text(v)}</dd></div>`).join('')+'</dl>'
 overlay('<h1>Lean</h1><p class="bintro">How to read the code in this edition. Every fragment is copied unchanged from the authors’ source.</p><h3 class="cmp">The paper and its Lean counterpart</h3><table class="cmp"><tr><th>Paper</th><th>In short</th><th>Lean</th></tr>'+rows+'</table><h3 class="cmp">Symbols and words</h3>'+dl(LEAN.syntax)+'<h3 class="cmp">Notions from Mathlib, the shared library</h3>'+dl(LEAN.mathlib))
}

function install(){
 el('div','',document.body).id='unfold';$('#unfold').hidden=true
 const b=document.createElement('button');b.id='b-lean';b.textContent='Lean';b.onclick=phrasebook;$('#b-results').after(b)
 document.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const t=e.target.closest?.('.tk');if(!t)return;const x=explain(t,t.closest('.score')?view():{names:binders(t.closest('pre')?.textContent||''),goalNames:new Map()});if(x){$('#tip').innerHTML='<b class="lt">'+esc(x[0])+'</b>'+prose(x[1]);place(t,$('#tip'))}})
 document.addEventListener('pointerout',e=>{if(e.target.closest?.('.tk'))clearTip()})
 const open=t=>unfold(t.dataset.unfold,t.closest('#unfold')?null:t,!!t.closest('#unfold'))
 document.addEventListener('click',e=>{
  const t=e.target.closest('[data-unfold]');if(t)return open(t)
  const c=e.target.closest('[data-crumb]');if(c){const n=trail[+c.dataset.crumb];trail=trail.slice(0,+c.dataset.crumb);return unfold(n,null,true)}
  if(!e.target.closest('#unfold'))closeUnfold()
 })
 document.addEventListener('keydown',e=>{
  const t=e.target;if((e.key==='Enter'||e.key===' ')&&t.dataset?.unfold){e.preventDefault();e.stopImmediatePropagation();open(t)}
  if(e.key==='Escape'&&closeUnfold()){e.stopImmediatePropagation()}
  if((e.key==='l'||e.key==='L')&&!e.metaKey&&!e.ctrlKey&&$('#overlay').hidden&&view()?.W)view().flip(view().p<.5?1:0)
 },true)
 // One flick of the wheel is one step. Momentum from the same flick is ignored.
 let last=0,peak=0,sum=0,quietUntil=0
 $('#stage').addEventListener('wheel',e=>{
  if(!idx||!view()||e.ctrlKey)return
  const st=$('#stage'),sl=e.target.closest('.slab.scrolls,.hyps');
  if(sl&&sl.scrollHeight>sl.clientHeight+2&&!(e.deltaY>0?sl.scrollTop+sl.clientHeight>=sl.scrollHeight-2:sl.scrollTop<=1))return
  if(st.scrollHeight>st.clientHeight+4&&!(e.deltaY>0?st.scrollTop+st.clientHeight>=st.scrollHeight-2:st.scrollTop<=1))return
  e.preventDefault()
  const now=performance.now(),d=Math.abs(e.deltaY),fresh=now-last>140;last=now
  if(fresh){sum=0;peak=0}
  const push=d>peak*1.35+6;peak=Math.max(d,peak*.94)
  if(now<quietUntil&&!(fresh||push&&now>quietUntil-250))return
  if(!fresh&&!push&&sum===Infinity)return
  sum+=e.deltaY;if(Math.abs(sum)<34)return
  const dir=sum>0;sum=Infinity;quietUntil=now+480;dir?next():prev()
 },{passive:false})
 let tx=null;$('#stage').addEventListener('touchstart',e=>{tx=e.target.closest('input,.slab')?null:[e.touches[0].clientX,e.touches[0].clientY]},{passive:true})
 $('#stage').addEventListener('touchend',e=>{if(!tx||!idx)return;const t=e.changedTouches[0],dx=t.clientX-tx[0],dy=t.clientY-tx[1];if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))dx<0?next():prev()},{passive:true})
 const h=/^#\d+\.(\d+)/.exec(location.hash);if(h)wanted=+h[1]-1
}
// The cover runs the sampler itself: each step is a legal swap, written as Lean would state it.
figuresByKey.cover=(section,reduce)=>{
 const box=section.querySelector('.engraving');box.innerHTML='<div class="run"><div class="rb"></div><div class="term"></div></div>'
 const b=FIGS.F.cover(box.querySelector('.rb')),out=box.querySelector('.term'),G=FIGS.G;let S=FIGS.start,t=0,n=0,back=null
 b.set(S);const put=s=>out.innerHTML=s;put('Γ₀ : State G 1')
 return {paint(now){
  if(reduce)return;if(!t){t=now+1500;return}if(now<t)return;t=now+1150
  let ms=Samc.swaps(G,S);const f=ms.filter(m=>!back||!(m[0]===back[2]&&m[2]===back[0]));if(f.length)ms=f
  const m=ms[Math.floor(Math.random()*ms.length)];S=Samc.apply(S,m);back=m;n++;b.set(S,{move:m})
  const c=v=>'('+G.pos[v].join(', ')+')',sub=k=>String(k).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d])
  put(`SwapAt G 1 Γ${sub(n-1)} Γ${sub(n)} ${m.map(c).join(' ')}`)
 }}
}
return {has:k=>!!D[k],build(el,k,reduce){return views[k]=new View(el,k,reduce)},view,relayPaper,paperMark,tickFill,install}
})()
