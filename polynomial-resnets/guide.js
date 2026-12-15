const $=q=>document.querySelector(q),modal=$('dialog'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const num=n=>String(n).padStart(2,'0')
let idx=0
const math=v=>katex.renderToString(v,{throwOnError:true})
const prose=s=>s.replace(/\$([^$]+)\$([,.?!]?)/g,(_,v,end)=>'<span style="white-space:nowrap">'+math(v)+end+'</span>')
const fmt=v=>String(+v.toFixed(3)).replace('-','−')
function notes(idx=activeIndex()){
 clearTip()
 let [k,n,bounds,loc,title]=chapters[idx], [a,b]=bounds.split(',').map(Number)
 let note=story.find(s=>s[0]===k)?.[6]|| (k==='factor'?story.find(s=>s[0]==='error')[6]:story.find(s=>s[0]==='tangent')[6])
 if(k==='skip')note+=' In the example the original pair (3,11) becomes (8,6). Swapping again gives (6,8), which differs from the original pair.'
 if(k==='error')note='This example uses the real cubic activation. Expanding (2x³ + ax)³ gives 8x⁹ + 12ax⁷ + 6a²x⁵ + a³x³. Matching the seventh power forces a = 2. The printed argument below explains why the first disagreement would always appear too high for the skip to hide.'
 $('#inside').innerHTML='<h2>'+loc+' · p. '+n+'</h2><div class="excerpt" style="aspect-ratio:390/'+(b-a)+'"><img style="top:'+(-100*a/(b-a))+'%" alt="Printed passage from page '+n+'" src="'+printPage(n)+'"></div><p>'+note+'</p><a href="https://arxiv.org/pdf/2610.33738#page='+n+'" target="_blank">Open the original PDF</a> &nbsp; <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank">CC BY 4.0</a><div class="source"><img src="'+printPage(n)+'" alt="Page '+n+'"><i style="top:'+a/7.92+'%;height:'+(b-a)/7.92+'%"></i></div>'
 markResults($('#inside'));modal.showModal();modal.scrollTop=0
}
const groups=[
 [0,'Prelude','One function, infinitely many networks'],
 [1,'Setup','§§ 1–2. What makes a network identifiable?'],
 [4,'Results','§ 3. Which parameters can be recovered?'],
 [8,'Proof','§§ 3.2–3.3. Recovering a network backwards'],
 [15,'Exceptions','§ 3.4. When the leading term vanishes'],
 [16,'Geometry','§ 4. Critical parameters and singular outputs'],
 [22,'Outlook','§ 5. What remains open?']
]
const takeaways=[
 'Two weights move around a circle. The function stays fixed.',
 'Permutations of hidden neurons leave plain networks unchanged.',
 'A skip ties each coordinate to its input.',
 'A fiber lists all the explanations of one function.',
 'Generic degree at least five gives uniqueness.',
 'A bias shift exposes hidden reflections.',
 'Common roots of unity describe the remaining ambiguity.',
 'Finite sign choices do not lower dimension.',
 'Every nondegenerate layer multiplies the degree by r.',
 'The highest power fixes the leading term up to a root.',
 'Recover a coefficient by subtracting a candidate cube.',
 'A wrong coefficient leaves an error the skip cannot cancel.',
 'The quadratic and cubic terms rule out every nontrivial root.',
 'Subtract the activation, then repeat on a shorter network.',
 'Without biases, the linear part gives independence.',
 'One dead row can produce a circle of solutions.',
 'A unique solution can still be critical.',
 'The degree gap also rules out invisible parameter motion.',
 'Criticality can occur without a zero row.',
 'The tangent space can exceed the dimension of the image.',
 'Three coefficients encode the entire two-layer scalar network.',
 'Two different layer orders meet at one singular point.',
 'A general classification of exceptional fibers is open.'
]
const labels=['Prelude','Plain networks','Skip connection','Fiber','Theorem 3.1','Centring','Theorem 3.2','Dimension','Nondegeneracy','Cubic example','Try the proof','Lemma 3.10','Why five?','Layer recovery','Theorem 3.3','Circle of solutions','Criticality','Lemma 4.3','Proposition 4.6','Singularities','Example 4.15','Figure 1','Open questions']
const figures=[],blocks=[]
const activeIndex=()=>idx
const ref=(i,str=labels[i])=>'<a href="#'+(i+1)+'" data-to="'+i+'">'+str+'</a>'
function groupAt(i){return groups.filter(g=>g[0]<=i).at(-1)}
function contents(){
 clearTip()
 $('#inside').innerHTML='<h2>Reading outline</h2>'+comparison()+groups.map(([j,name,head],g)=>'<h3>'+head+'</h3>'+takeaways.slice(j,groups[g+1]?.[0]).map((v,k)=>'<a class="list '+(j+k===idx?'here':'')+'" href="#'+(j+k+1)+'" data-to="'+(j+k)+'"><small>'+labels[j+k]+'</small><span>'+v+'</span><em>p. '+chapters[j+k][1]+'</em></a>').join('')).join('')
 markResults($('#inside'));prepareOutline();modal.showModal();modal.scrollTop=0
}
const comparison=()=>`<details id="compare"><summary>Compare assumptions and conclusions of Theorems 3.1–3.3</summary>
<p>All three results fix the activation, depth and constant width. Each describes every parameter choice giving the same function as a generic parameter.</p>
<table><thead><tr><th>Result</th><th>Assumptions</th><th>What survives?</th></tr></thead><tbody>
<tr><td>${ref(4,'3.1')}</td><td>Generic activation coefficients, degree at least 5. Biases free or fixed to zero.</td><td>One solution, even over the complex numbers.</td></tr>
<tr><td>${ref(6,'3.2')}</td><td>Free biases, degree at least 3. The ${ref(5,'centred activation')} has no linear term.</td><td>Only the allowed row signs, applied to weights and shifted biases together.</td></tr>
<tr><td>${ref(14,'3.3')}</td><td>Zero biases, degree at least 2. The activation has no constant or linear term.</td><td>Only the allowed row signs, applied directly to weights.</td></tr>
</tbody></table>
<p>For 3.2 and 3.3, a real sign flip is allowed exactly when every nonconstant power present is even. Check this after centring for 3.2. The degree bounds are sufficient conditions.</p>
</details>`
function build(){
 $('#nav').textContent='Polynomial Residual Networks are Generically Identifiable'
 chapters.forEach(([k,n,,loc,title,intro,formula,answer],i)=>{
 let el=document.createElement('section')
 el.id=String(i+1);el.className=i?'lesson':'start lesson'
 el.dataset.index=i
 let mark='symbols'+i
 if(notation[k])gloss.set(mark,{name:'Reading this equation',meaning:notation[k]})
 if(!i){
  el.innerHTML=`<div class="binding">
   <div class="masthead"><h1>Polynomial Residual Networks<br>are Generically Identifiable</h1>
   <div class="authors">Isabel Dahlgren, Giovanni Luca Marchetti, and Kathlén Kohn</div></div>
   <div class="engraving"><canvas></canvas></div>
   <div class="verse">
   <div class="opening"><h2>How many networks can hide inside one function?</h2>
   <div class="instruction">Scroll to unravel the paper</div></div>
   <div class="changing">Two weights move. <i>The function stays still.</i><br><span class="numbers"></span></div>
   <div class="resolution"><div>${math('\\alpha^2+\\beta^2=1')}</div>In Example 3.14, the network sees only the sum of two squared weights. Every point on this circle gives the same function.</div>
   </div><button class="still">Pause</button>
   </div><div class="bridge"><p>The surprise is how rarely this happens. Fix the depth and width. For a generic polynomial activation of degree at least five, the function of a generic residual network determines every weight and bias.</p><p>To see why, try to change a network without anyone noticing.</p></div>`
  $('#reading').append(el);blocks.push(el);figures.push(threshold(el));return
 }
 el.innerHTML='<div class="loc"><button class="passage" onclick="notes('+i+')">'+loc+' &nbsp;·&nbsp; p. '+n+'</button></div><h2>'+title+'</h2><div class="text"><p>'+prose(intro)+'</p></div><div class="equation">'+(formula?math(formula):'')+'</div><div class="figure"><canvas></canvas></div><div class="controls"></div><div class="answer">'+prose(answer)+'</div><div class="reference"><div class="actions">'+(notation[k]?'<button class="notation term" data-word="'+mark+'" aria-expanded="false" aria-controls="meaning">Notation</button>':'')+'<button class="replay">Replay</button></div></div><div class="turn"></div>'
 $('#reading').append(el);blocks.push(el);figures.push(makeFigure(el,i));insertResults(el,k);annotate(el)
 })

 $('#reading').insertAdjacentHTML('beforeend','<div class="colophon">'+ref(0,'Back to the opening')+' · <a href="https://arxiv.org/abs/2610.33738" target="_blank">arXiv</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank">CC BY 4.0</a></div>')
}
let visible=new Set(),pending=false
function resize(){
 figures.forEach(f=>f.resize())
 document.documentElement.style.setProperty('--head',$('header').offsetHeight+'px')
 requestSync()
}
function readingAnchor(){
 let block=blocks[idx]
 return [block,block.getBoundingClientRect().top]
}
function restoreAnchor([block,top]){window.scrollBy(0,block.getBoundingClientRect().top-top)}
function focusLesson(j,force=false){
 if(!force&&idx===j)return
 if(!force)history.replaceState(null,'',location.pathname+(j?'#'+(j+1):''))
 idx=j
 $('#nav').textContent=j?groupAt(j)[2]:'arXiv:2610.33738v1   ·   24 October 2026'
 refreshMargin()
}
function sync(){
 pending=false
 let line=Math.min(225,innerHeight*.28),j=0
 blocks.forEach((el,i)=>{
 const r=el.getBoundingClientRect()
 if(r.top<=line)j=i
 if(r.bottom>0&&r.top<innerHeight){
 visible.add(i)
 if(el.querySelector('canvas').getBoundingClientRect().top<innerHeight*.86||!i)figures[i].activate()
 }else visible.delete(i)
 })
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)j=blocks.length-1
 focusLesson(j)
}
function requestSync(){if(!pending){pending=true;requestAnimationFrame(sync)}}
function go(j,push=true){
 if(!blocks[j])return
 for(const a of document.getAnimations())if(a.effect?.target?.closest?.('.typeset'))a.finish()
 hideResult();modal.close();clearTip();closeRail()
 if(push){
  history.replaceState({y:scrollY},'',location.pathname+(idx?'#'+(idx+1):''))
  history.pushState(null,'',location.pathname+(j?'#'+(j+1):''))
 }
 blocks[j].scrollIntoView({block:'start',behavior:'instant'})
 focusLesson(j,true);sync()
}
function hashIndex(){return Math.min(chapters.length-1,Math.max(0,(parseInt(location.hash.slice(1))||1)-1))}
function loop(now){
 if(!modal.open)for(let i of visible)figures[i].paint(now)
 requestAnimationFrame(loop)
}
function boot(){
 history.scrollRestoration='manual'
 installMargin();build();installResults();resize();go(hashIndex(),false)
 document.addEventListener('click',e=>{
 let link=e.target.closest('[data-to]')
 if(!link||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return
 e.preventDefault();go(Number(link.dataset.to))
 })
 window.addEventListener('popstate',e=>{
 if(e.state?.y!=null)window.scrollTo(0,e.state.y)
 else go(hashIndex(),false)
 })
 window.addEventListener('scroll',requestSync,{passive:true})
 window.addEventListener('resize',resize)
 window.addEventListener('keydown',e=>{
 if(anchorResult||modal.open||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input'))return
 if(e.key==='n')notes()
 if(e.key==='m')contents()
 if(e.key==='r')figures[idx].activate(true)
 })
 document.fonts.ready.then(()=>{let anchor=readingAnchor();resize();restoreAnchor(anchor)})
 requestAnimationFrame(loop)
}
