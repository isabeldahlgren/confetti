const printPage=n=>'print/'+String(n).padStart(2,'0')+'.svg'
const definitions={
'activation|activations':'A function applied to each neuron’s weighted input. In this paper it is a polynomial, such as $\\sigma(z)=z^3$.',
'weight|weights':'A number that multiplies an input before the neuron adds its inputs together. In $2x+3y$, the weights are 2 and 3.',
'bias|biases':'A constant added to the weighted sum before the activation. In $\\sigma(wx+b)$, the bias is $b$.',
'residual network|residual networks|residual layer':'Each layer adds the input back after transforming it. A scalar example is $x\\mapsto x+(wx)^2$.',
'skip connection|skip|skips':'The unchanged input added to the transformed output. In $u+u^3$, the skip contributes $u$.',
'neuron|neurons':'One unit that takes a weighted sum, adds a bias if present and applies the activation.',
'layer|layers':'A group of neurons acting on the same input. Each layer passes its output to the next one.',
'width':'The number of coordinates carried from layer to layer. Here the input, hidden layers and output all have the same width $d$.',
'depth':'The number $L$ of layers applied in sequence.',
'parameter|parameters':'The collection of choices inside the network. Here $\\theta$ contains all the weight matrices and any free biases.',
'fiber|fibers':'All parameter choices that produce exactly the same function on every input. For the coefficient $w^2=4$, the real choices are $2$ and $-2$.',
'identifiable|identifiability':'Knowing the whole function singles out one parameter choice in the fixed architecture.',
'generic|generically':'The claim holds outside an exceptional set cut out by polynomial equations. A weight being exactly zero is one possible exception.',
'polynomial|polynomials':'A finite sum of powers with coefficients, such as $x+3x^2$. With several variables, a term can also be a product such as $x^2y$.',
'coefficient|coefficients':'The number multiplying a given power. The coefficient of $x^3$ in $x+9x^3$ is 9.',
'degree':'The highest power with a nonzero coefficient. For multiple variables use the largest total exponent. The term $x^2y$ has degree three.',
'leading term|leading terms|leading parts':'The part of highest degree. In $x+2x^3$, it is $2x^3$. Several terms can share that degree.',
'monomial|monomials':'A polynomial with a single term, such as $z^4$.',
'cubic|cubics':'A polynomial of degree three. The cubic activation used in the worked example is $z^3$.',
'quadratic|quadratics':'A polynomial of degree two. The quadratic examples here use the activation $z^2$.',
'linear term|linear part':'All terms of degree one. The linear part of $3x+x^2$ is $3x$.',
'centred activation|centring':'The activation after shifting its input so the power immediately below the highest disappears. The corresponding bias shift keeps the layer unchanged.',
'preactivation|preactivations|weighted input|weighted inputs':'The quantity fed into the activation. For a layer with input $u$ this is $p=Wu+b$.',
'root of unity|roots of unity|common root|common rotations':'A number $\\omega$ whose positive integer power is 1. For example, $(-1)^4=1$. Complex roots lie on the unit circle.',
'greatest common divisor':'The largest positive integer dividing every exponent in the list. For 6 and 4 it is 2.',
'nondegenerate|nondegeneracy':'Keep just the highest power of each activation and remove skips and biases. No coordinate of this auxiliary network may vanish as a polynomial.',
'degenerate|degeneracy':'At least one neuron in the auxiliary network of highest powers is the zero polynomial. The usual leading-degree argument can then fail.',
'linearly independent|independence|layer independence':'No nontrivial linear combination of the coordinate polynomials gives zero. Consequently their coefficients in a weighted sum are unique.',
'strongly layer-independent':'At each layer before the last, the coordinates together with the constant 1 are linearly independent. This lets us identify biases as well as weights.',
'neuromanifold':'The set of functions the network can produce, represented by their polynomial coefficients. Despite the name, it need not be smooth.',
'neurovariety|algebraic closure':'The smallest set given by polynomial equations in the coefficients that contains the network image. It can contain extra points.',
'dimension|dimensions':'The number of independent continuous directions. A circle is one-dimensional even though each point has two coordinates.',
'derivative|first order':'The linear response to a small change. If $w$ moves by $h$, then $w^2$ changes by $2wh+h^2$. Only $2wh$ is first order.',
'critical parameter|criticality':'A parameter where the derivative of the map to functions has lower rank than its maximum. Some parameter motion becomes invisible to first order.',
'tangent direction|tangent space|algebraic tangent space':'Linearise the equations defining the variety at a point. The directions satisfying those linear equations form its algebraic tangent space.',
'singular point|singularity|singularities|singular':'A point where the algebraic tangent space is larger than the variety’s dimension. Two branches crossing give a visual example.',
'chain rule':'When one quantity depends on another, multiply the rates of change. The velocity of $\\sigma(p)$ is $\\sigma\'(p)\\dot p$.',
'zero biases|unbiased networks':'The bias of every neuron is fixed at zero. Only weights can vary.',
'sign choices|signs':'Choices of positive or negative sign. Even powers erase that distinction because $(-z)^{2k}=z^{2k}$.'
}
const gloss=new Map()
for(const [terms,meaning] of Object.entries(definitions)){
 const names=terms.split('|')
 for(let name of names)gloss.set(name,{name:names[0],meaning})
}
const words=new RegExp('\\b('+[...gloss.keys()].sort((a,b)=>b.length-a.length).join('|')+')\\b','gi')
function annotate(root){
 let seen=new Set([...root.querySelectorAll(".text .term")].map(b=>gloss.get(b.dataset.word).name))
 for(let region of [root.querySelector('.typeset'),root.querySelector('.text'),root.querySelector('.answer')]){
 if(region)defineTerms(region,seen)
 }
}
function defineTerms(region,seen=new Set()){
 let walker=document.createTreeWalker(region,NodeFilter.SHOW_TEXT),nodes=[]
 while(walker.nextNode())if(!walker.currentNode.parentElement.closest('.katex,button,a,.overprint'))nodes.push(walker.currentNode)
 let count=0
 for(let node of nodes){
 let s=node.data,last=0,out=document.createDocumentFragment()
 for(let m of s.matchAll(words)){
 let term=m[0].toLowerCase(),entry=gloss.get(term)
 if(seen.has(entry.name)||count>=2)continue
 seen.add(entry.name);count++
 let b=document.createElement('button')
 b.className='term';b.textContent=m[0];b.dataset.word=term
 b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','meaning')
 out.append(s.slice(last,m.index),b);last=m.index+m[0].length
 }
 if(last){out.append(s.slice(last));node.replaceWith(out)}
 }
}
function placePopup(el,box,side=false){
 const r=el.getBoundingClientRect()
 box.hidden=false
 let x=side?r.left-box.offsetWidth-22:r.left+r.width/2-box.offsetWidth/2
 let y=side?r.top:r.top-box.offsetHeight-10
 if(y<10)y=r.bottom+10
 box.style.left=Math.min(innerWidth-box.offsetWidth-10,Math.max(10,x))+'px'
 box.style.top=Math.min(innerHeight-box.offsetHeight-10,Math.max(10,y))+'px'
}
let activeTerm=null,pinned=false
function clearTip(){
 $('#meaning').hidden=true;$('#jump').hidden=true
 activeTerm?.setAttribute('aria-expanded','false')
 activeTerm=null;pinned=false
}
function explain(el){
 clearTip()
 activeTerm=el
 let entry=gloss.get(el.dataset.word)
 $('#meaning').innerHTML='<b>'+entry.name+'</b>'+prose(entry.meaning)
 el.setAttribute('aria-expanded','true')
 placePopup(el,$('#meaning'))
}
function glossary(){
 clearTip()
 $('#inside').innerHTML='<h2>Definitions</h2><dl id="terms">'+[...Object.keys(definitions)].sort().map(k=>'<div><dt>'+k.split('|')[0]+'</dt><dd>'+prose(definitions[k])+'</dd></div>').join('')+'</dl>'
 modal.showModal();modal.scrollTop=0
}
function installMargin(){
 const rail=$('#pages')
 for(let n=1;n<=18;n++){
 let here=chapters.map((s,i)=>({...s,i})).filter(s=>+s[1]===n)
 let div=document.createElement('div');div.id='paper'+n;div.className='folio'
 let img=new Image();img.src=printPage(n);img.loading='lazy';img.alt='Page '+n;div.append(img)
 let name=document.createElement('div');name.className='pageno'
 name.innerHTML='<button aria-label="Enlarge page '+n+'">p. '+n+'</button>'
 name.firstElementChild.onclick=()=>fullPage(n)
 div.onclick=e=>{if(e.target===div)fullPage(n)}
 for(let item of here){
 let [a,b]=item[2].split(',').map(Number),mark=document.createElement('button')
 mark.className='mark';mark.dataset.jump=item.i
 mark.setAttribute('aria-label',item[4]);mark.style.top=a/7.92+'%';mark.style.height=Math.max(2,(b-a)/7.92)+'%'
 mark.onclick=()=>{closeRail();go(item.i)}
 div.append(mark)
 }
 if(here.length){
 let ref=document.createElement('button')
 ref.textContent=here.length===1?here[0][3].split(' · ').at(-1):here.length+' passages'
 ref.onclick=()=>{closeRail();go(here[0].i)}
 name.append(ref)
 }else name.append(n>16?'References':'Proof continued')
 rail.append(div,name)
 }
 document.addEventListener('pointerover',e=>{
 if(e.pointerType==='touch')return
 if(e.target.matches('.term')&&!pinned&&!anchorResult)explain(e.target)
 if(e.target.matches('.mark'))showJump(e.target)
 })
 document.addEventListener('focusin',e=>{
 if(e.target.matches('.term')&&e.target.matches(':focus-visible'))explain(e.target)
 if(e.target.matches('.mark'))showJump(e.target)
 })
 document.addEventListener('focusout',e=>{if(e.target.matches('.term,.mark'))clearTip()})
 document.addEventListener('pointerout',e=>{
 if(e.pointerType!=='touch'&&e.target.matches('.term,.mark')&&!pinned)clearTip()
 })
 document.addEventListener('click',e=>{
 if(e.target.matches('.term')){
 if(pinned&&activeTerm===e.target)clearTip()
 else{explain(e.target);pinned=true}
 }else clearTip()
 })
 window.addEventListener('keydown',e=>{if(e.key==='Escape'){clearTip();closeRail()}})
 window.addEventListener('scroll',clearTip)
 rail.addEventListener('scroll',()=>{$('#jump').hidden=true;let r=$('.mark.current')?.getBoundingClientRect(),area=rail.getBoundingClientRect()
 if(r)$('#follow').textContent=r.bottom<area.top||r.top>area.bottom?'Return to p. '+chapters[idx][1]:'Locate p. '+chapters[idx][1]})
 window.addEventListener('resize',()=>{clearTip();locate(false)})
}
function showJump(el){
 let s=chapters[+el.dataset.jump]
 $('#jump').innerHTML='<b>'+s[3]+'</b>'+s[4]+'<br><small>'+ 'Go to explanation'+'</small>'
 placePopup(el,$('#jump'),true)
}
function locate(animate=true){
 let rail=$('#pages'),target=$('.mark.current')
 if(!target||!rail.clientHeight)return
 let r=target.getBoundingClientRect(),bounds=rail.getBoundingClientRect()
 let top=rail.scrollTop+r.top+r.height/2-bounds.top-rail.clientHeight*.42
 let far=Math.abs(top-rail.scrollTop)>rail.clientHeight
 rail.scrollTo({top,behavior:animate&&!reduce&&!far?'smooth':'instant'})
}
function refreshMargin(){
 clearTip()
 document.querySelectorAll('.folio.active,.mark.current').forEach(e=>e.classList.remove('active','current'))
 let target=$('[data-jump="'+idx+'"]')
 target.classList.add('current');target.parentElement.classList.add('active')
 $('#follow').textContent='Locate p. '+chapters[idx][1]
 $('#browse').textContent='Paper · '+chapters[idx][1]
 locate()
}
function toggleWide(){
 let rail=$('#pages'),area=rail.getBoundingClientRect()
 let center=area.top+area.height*.42
 let current=Array.from(rail.querySelectorAll('.folio')).find(el=>el.getBoundingClientRect().bottom>=center)
 let ratio=current?(center-current.getBoundingClientRect().top)/current.offsetHeight:0
 let before=readingAnchor()
 let wide=$('#desk').classList.toggle('wide')
 $('#widen').textContent=wide?'Narrow':'Expand'
 resize();restoreAnchor(before)
 if(current)rail.scrollTop+=current.getBoundingClientRect().top+current.offsetHeight*ratio-center
 else locate(false)
}
function showRail(){$('#desk').classList.add('open');locate(false)}
function closeRail(){$('#desk').classList.remove('open')}
function fullPage(n){
 $('#inside').innerHTML='<h2>Page '+n+'</h2><a href="https://arxiv.org/pdf/2610.33738#page='+n+'" target="_blank">Original PDF</a><div class="fullpage"><img src="'+printPage(n)+'" alt="Original page '+n+'"></div>'
 modal.showModal();modal.scrollTop=0
}
const notation={
plain:'$u,v$ are the two hidden values. The numbers $2,3$ are their outgoing weights.',
skip:'$x$ is the input vector, $W$ the matrix of weights, $b$ the biases and $\\sigma$ the activation. The red $x$ is added coordinate by coordinate.',
fiber:'$F$ is the entire target function. $\\theta$ is a candidate set of parameters. $\\psi^{-1}(F)$ means every candidate that produces $F$.',
unique:'$\\psi$ sends the parameters $\\theta$ to the output $f_\\theta$. The braces on the right contain exactly one solution.',
center:'$x$ is the input and $w,b$ are the original weight and bias. The extra 1 shifts the centre of the fourth power.',
roots:'$c_k$ is the coefficient of $z^k$ after centring. $\\delta$ is the greatest common divisor of the nonlinear exponents present. $\\omega$ is an allowed multiplier.',
dimension:'$L$ counts layers, $d$ counts coordinates per layer and $\\mathcal M$ is the set of output functions. The # sign means “number of”.',
degree:'$x$ is the starting input. Each arrow takes the previous polynomial, cubes it, then adds back that polynomial.',
split:'$x$ is the scalar input. $F$ is the full output. Each bar below shows the coefficient of the corresponding power of $x$.',
error:'$F$ is the observed output. $2x^3+ax$ is a guess for the last weighted input. The red expression is what remains after removing its cube.',
factor:'$p$ and $\\tilde p$ are competing weighted inputs of degree $R$. The multiplier $\\omega$ aligns the leading terms. Their remaining difference $q$ has degree $m$ if nonzero.',
gcd:'$\\omega$ multiplies the weighted input. To preserve both square and cube terms it must satisfy both conditions at once.',
peel:'$F$ is the known output. $p$ is the last weighted input and $u$ is the preceding layer’s output. The ratio between $p$ and $u$ gives the last weight here.',
linear:'$f_\\ell$ is the output after layer $\\ell$. Its terms of degree one are exactly the original coordinates $x$.',
circle:'$x_1,x_2$ are the input coordinates. $\\alpha$ belongs to the first layer, $\\beta$ and $\\gamma$ to the second. The two rows give the two output coordinates.',
tangent:'$w$ is a scalar weight. $c=w^2$ is the quadratic coefficient. Its derivative tells us how fast that coefficient changes as we vary the weight.',
velocity:'A dot indicates change along a chosen parameter motion. $F$ is the output, $u$ the skip and $p$ the preactivation. The prime means the ordinary derivative of the activation.',
rows:'$A$ and $B$ are the first and second weight matrices. Each row computes the difference between the two incoming coordinates.',
singular:'$t$ controls the size of the perturbation, $A$ its direction and $f$ the preceding output. The lowest power of the activation is $s$, with coefficient $a_s$.',
surface:'$s=a^2$ and $t=b^2$ are the squared weights in layer order. The coefficients of $x^2,x^3,x^4$ are the three plotted coordinates.',
loop:'$s$ and $1-s$ are the two squared weights. The horizontal coordinate $c_3$ multiplies $x^3$, and the vertical coordinate $c_4$ multiplies $x^4$.'
}
