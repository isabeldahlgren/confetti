// Page and line bounds refer to the printed v1. The formal readings are
// equivalent restatements, with individual rows in place of diagonal matrices.
const results=new Map()
function result(id,kind,page,from,to,plain,formal){
 results.set(id,{id,kind,page,from,to,plain,formal,label:kind+' '+id})
}
const tex=String.raw
result('3.1','Theorem',3,588,629,
'Give me the architecture, the activation and the answer to every possible input. Could I build a second network that agrees on all of them? For a typical polynomial of degree five or higher and typical weights and biases, I’d have to put every weight and bias back exactly where it was.',
tex`Fix a depth $L$ and constant width $d$. Let $\sigma$ be a polynomial of degree $r\ge5$ with generic coefficients. For a generic parameter $\theta$, the fibre of the complexified parameter map satisfies
@\psi_{\mathbb C}^{-1}(f_\theta)=\{\theta\}.
This holds both with free biases and with all biases fixed to zero.`)
result('3.2','Theorem',4,185,247,
'Imagine reflecting a neuron’s input about the centre of its activation. If the graph has that symmetry, the output won’t budge. For degree at least three with no linear term after centring, those independent reflections are the only possible ambiguity for a typical network with biases.',
tex`Let $\sigma(z)=\sum a_kz^k$ have degree $r\ge3$. Set $\tau:=a_{r-1}/(ra_r)$ and $s(z):=\sigma(z-\tau)=\sum c_kz^k$. Assume $s'(0)=0$. Put $q:=\gcd\{k\ge2:c_k\ne0\}$.
For a generic biased parameter, the real fibre consists exactly of the following choices for each weight row $w$ and its bias $b$, independently.
@(w,b)\mapsto(\omega w,\,\omega(b+\tau)-\tau),\qquad\omega\in\mathbb R,\quad\omega^q=1.`)
result('3.3','Theorem',4,313,378,
'Fix every bias at zero. If the activation starts at the square or higher, each layer passes the linear part of the input straight through. For a typical network you can recover every row, up to a sign if all the powers are even. One odd power removes even that choice.',
tex`Let $\sigma(z)=\sum a_kz^k$ have degree $r\ge2$ with $\sigma(0)=\sigma'(0)=0$. Set $q:=\gcd\{k\ge2:a_k\ne0\}$. For a generic unbiased parameter the real fibre is exactly the set obtained by replacing each weight row independently by
@w\mapsto\omega w,\qquad\omega\in\mathbb R,\quad\omega^q=1.`)
result('3.4','Corollary',4,396,473,
'With a single power, the whole question comes down to parity. An even power forgets the sign of every neuron’s input. An odd power remembers it. At generic parameters those are all the real choices.',
tex`Let $\sigma(z)=z^r$. For generic parameters with free biases and $r\ge3$, the real fibre consists of all independent row changes $(w,b)\mapsto(\omega w,\omega b)$ with $\omega\in\mathbb R$ and $\omega^r=1$. With zero biases the same row rule holds for $r\ge2$.`)
result('3.5','Corollary',4,545,584,
'Even a million sign choices use up no continuous freedom. When a typical output has only finitely many explanations, the set of functions has as many dimensions as there are adjustable numbers.',
tex`For depth $L$ and width $d$, let $\mathcal M$ be the image of the parameter map. Under the activation hypotheses of Theorem 3.1 or Theorem 3.2, the biased image has dimension $L(d^2+d)$. Under those of Theorem 3.1 or Theorem 3.3, the unbiased image has dimension $Ld^2$.`)
result('3.6','Definition',5,448,475,
'Keep the weights, throw away the skips and biases, and replace the activation by its highest power. If every neuron still produces a nonzero polynomial, the parameter is nondegenerate.',
tex`For activation degree $r$, put $g_0(x):=x$ and $g_\ell:=(W_\ell g_{\ell-1})^r$ coordinatewise. A parameter is nondegenerate if $(g_\ell)_i$ is not identically zero for any layer $1\le\ell\le L$ or coordinate $1\le i\le d$.`)
result('3.7','Lemma',5,579,648,
'Each time the signal passes through a layer, its highest degree gets multiplied by the activation degree. That works coordinate by coordinate provided no leading term gets wiped out. The skip can’t catch up.',
tex`Assume nondegeneracy as in Definition 3.6. For activation degree $r$ and every layer $\ell$, each coordinate of $p_\ell:=W_\ell f_{\ell-1}+b_\ell$ has degree $r^{\ell-1}$ and each coordinate of $f_\ell$ has degree $r^\ell$.
With $q_\ell:=W_\ell g_{\ell-1}$, $g_\ell:=q_\ell^r$, $g_0:=x$, $\kappa_0:=1$ and $\kappa_\ell:=a_r\kappa_{\ell-1}^r$, their leading parts are $\kappa_{\ell-1}q_\ell$ and $\kappa_\ell g_\ell$. Every weight row is nonzero.`)
result('3.8','Definition',6,159,210,
'If you know a weighted sum, can you tell which coefficients were used? Layer independence says yes at every stage. Strong independence says you can recover an added constant as well.',
tex`A parameter is layer-independent if the coordinate polynomials of $f_\ell$ are linearly independent for every $0\le\ell<L$. It is strongly layer-independent if adjoining the constant polynomial $1$ preserves independence at each such layer.`)
result('3.9','Theorem',6,375,466,
'Take degree three or higher and suppose the rotations that preserve the nonlinear powers also preserve the whole centred activation. Shift the biases to that centre. For each neuron, choose a multiplier the activation can’t detect. Multiply its weights and shifted bias together, then undo the shift. If the leading terms survive and the previous outputs are independent even with a constant, that list is complete.',
tex`Consider a biased network of depth $L$ and width $d$ with $\deg\sigma=r\ge3$. Centre it using $\tau:=a_{r-1}/(ra_r)$ and $s(z):=\sigma(z-\tau)=\sum c_kz^k$. Put $q:=\gcd\{k\ge2:c_k\ne0\}$. Require $s(\omega z)=s(z)$ for every complex $\omega$ with $\omega^q=1$.
At every nondegenerate, strongly layer-independent parameter (Definition 3.6 and Definition 3.8), the entire complex fibre consists of the independent row and bias transformations
@(w,b)\mapsto(\omega w,\,\omega(b+\tau)-\tau),\quad\omega^q=1.
There are $q^{Ld}$ complex choices. Restricting to real multipliers gives $2^{Ld}$ real choices for even $q$ and one for odd $q$.`)
result('3.10','Lemma',6,646,702,
'Could I change what goes into the activation and cover my tracks by changing the skip? The skip runs out of powers too soon. With the degree and symmetry assumptions here, the skips must be identical. The only freedom left is a multiplier the activation already ignores.',
tex`Let $s(z)=\sum c_kz^k$ have degree $r\ge3$ with $c_{r-1}=0$. Set $q:=\gcd\{k\ge2:c_k\ne0\}$ and assume $s(\omega z)=s(z)$ whenever $\omega^q=1$.
For complex polynomials $p,\tilde p,u,\tilde u$ in the input variables, suppose $\deg p=R\ge1$ and $\deg\tilde p,\deg u,\deg\tilde u\le R$. Then
@s(p)+u=s(\tilde p)+\tilde u
implies $\tilde u=u$ and $\tilde p=\omega p$ for some $\omega^q=1$.`)
result('3.11','Lemma',8,195,235,
'Every output still starts with its original input coordinate. Any polynomial relation between outputs would already show up in its lowest-degree terms, where the coordinates are just the independent inputs.',
tex`For an unbiased network with $\deg\sigma\ge2$ and $\sigma(0)=\sigma'(0)=0$, the coordinates of $f_\ell$ are algebraically independent for every parameter and $0\le\ell\le L$. In particular every parameter is strongly layer-independent.`)
result('3.12','Lemma',8,334,411,
'Without biases, both candidate inputs vanish at zero. Their difference can’t be a nonzero constant. That extra degree makes the comparison work even for a square.',
tex`Let $\sigma(z)=\sum a_kz^k$ have degree $r\ge2$ and $\sigma(0)=\sigma'(0)=0$. Put $q:=\gcd\{k\ge2:a_k\ne0\}$. For complex polynomials suppose $\deg p=R\ge1$, $\deg\tilde p,\deg u,\deg\tilde u\le R$ and $p(0)=\tilde p(0)=0$. If $\sigma(p)+u=\sigma(\tilde p)+\tilde u$, then $\tilde u=u$ and $\tilde p=\omega p$ for some $\omega^q=1$.`)
result('4.1','Proposition',10,401,444,
'Nudge the weights and biases in any direction. If the leading terms survive, the previous outputs are independent even with a constant, and the activation has degree at least three, the function responds to first order.',
tex`For $\deg\sigma\ge3$, the differential $J_\psi(\theta)$ of the biased parameter map is injective at every nondegenerate, strongly layer-independent parameter $\theta$.`)
result('4.2','Proposition',10,445,486,
'Fixing the biases to zero buys us a degree. If the activation sends zero to zero, even a quadratic can detect every small movement when the leading terms survive and the layer outputs are independent.',
tex`For $\deg\sigma\ge2$ and $\sigma(0)=0$, the unbiased differential $J_\psi(\theta)$ is injective at every nondegenerate, layer-independent parameter. If also $\sigma'(0)=0$, every critical unbiased parameter is degenerate.`)
result('4.3','Lemma',10,555,599,
'Watch the last weighted input while you move the parameters. If it moves at all to first order, the last activation creates a change at too high a degree for the skip to cancel.',
tex`Let $\theta$ be nondegenerate and write $p:=W_Lf_{L-1}+b_L$. For every parameter tangent, $\dot f_L=0$ implies $\dot p=0$ in either setting. With biases require $r:=\deg\sigma\ge3$. Without biases require $r\ge2$ and $\sigma(0)=0$.`)
result('4.5','Lemma',11,395,424,
'If a row is zero and the activation is flat at zero, moving just that row has no first-order effect.',
tex`In an unbiased network of activation degree at least two with $\sigma(0)=\sigma'(0)=0$, every parameter with a zero weight row is critical.`)
result('4.6','Proposition',12,115,188,
'Take two layers of width two, zero biases and a single power of degree at least three. A zero row makes the network critical. There’s exactly one other family. The rows line up so that both layers add multiples of the same power, and a change in one layer can cancel a change in the other.',
tex`Let $L=d=2$ and $\sigma(z)=z^r$, $r\ge3$, with zero biases. The pair $(A,B)$ is critical exactly when some weight row is zero or there exist nonzero real $\rho,\lambda,\mu,\nu$ such that, writing $v:=(1,-\lambda^{-r})$,
@A=\rho\begin{pmatrix}1\\\lambda\end{pmatrix}v,\qquad B=\begin{pmatrix}\mu\\\nu\end{pmatrix}v.`)
result('4.11','Proposition',14,159,188,
'Make every weight matrix the identity except the last, which you switch off. With at least two layers and two coordinates, zero biases and no constant or linear activation term, the resulting function sits at a singular point. Too many independent directions meet there for the space of functions to be smooth.',
tex`For zero biases, $L,d\ge2$ and a polynomial activation of degree at least two satisfying $\sigma(0)=\sigma'(0)=0$, the neurovariety $\overline{\mathcal M}$ is singular at $\psi(I,\ldots,I,0)$.`)
result('4.12','Lemma',14,232,261,
'A curve can leave a point with zero speed. Its first nonzero Taylor coefficient still tells you a tangent direction.',
tex`If a polynomial curve in the neurovariety has expansion $\gamma(t)=p+t^n v+O(t^{n+1})$ with $n\ge1$, then $v$ belongs to its Zariski tangent space at $p$.`)

const inlineResults={unique:['3.1'],roots:['3.2'],dimension:['3.5'],degree:['3.7'],factor:['3.10'],peel:['3.9'],linear:['3.3'],tangent:['4.1','4.2'],velocity:['4.3'],rows:['4.6'],singular:['4.11']}
const citations={unique:'3.1',center:'3.2',roots:'3.2',dimension:'3.5',degree:'3.7',split:'3.10',error:'3.10',factor:'3.10',gcd:'3.1',peel:'3.9',linear:'3.3',tangent:'4.1',velocity:'4.3',rows:'4.6',singular:'4.11'}
function resultText(s){
 return s.split('\n').map(line=>line.startsWith('@')?'<div class="identity">'+math(line.slice(1))+'</div>':'<p>'+prose(line)+'</p>').join('')
}
function resultReference(id,display){
 let r=results.get(id)
 return '<button type="button" class="cite" data-result="'+id+'" aria-haspopup="dialog" aria-expanded="false">'+(display||r.label)+'</button>'
}
function setProofText(el,ids,compact=false){
 const data=ids.map(id=>results.get(id))
 let title=data.length>1?'Propositions 4.1 and 4.2':data[0].label
 let head=data.length===1?resultReference(ids[0]):ids.map((id,j)=>resultReference(id,j?id:'Propositions '+id)).join(' and ')
 el.className='statement'+(compact?' smallproof':'')
 el.innerHTML='<div class="topline"><strong>'+(compact?title:head)+'</strong><div class="lens" role="group" aria-label="Wording of '+title+'"><button aria-pressed="true">Over a pint</button><button aria-pressed="false">Formal</button></div></div><div class="typeset" aria-live="polite"></div>'
 const lens=el.querySelector('.lens'),body=el.querySelector('.typeset')
 let buttons=lens.querySelectorAll('button'),current=0
 function wording(mode){
  return data.map(r=>'<div class="version">'+(data.length===1?'':'<em>'+r.id+'</em>')+resultText(mode?r.formal:r.plain)+'</div>').join('')
 }
 body.innerHTML=wording(0)
 function choose(mode){
  if(current===mode)return
  current=mode
  let old=body.cloneNode(true),height=body.offsetHeight
  old.removeAttribute('aria-live');old.setAttribute('aria-hidden','true');old.inert=true
  body.getAnimations({subtree:true}).forEach(a=>a.cancel())
  old.querySelectorAll('.overprint,.nib').forEach(e=>e.remove())
  el.classList.toggle('formal',!!mode)
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===mode)))
  body.innerHTML=wording(mode)
  if(!compact){markResults(body);defineTerms(body)}
  let target=body.offsetHeight
  if(!reduce){
   const speed={duration:520,easing:'cubic-bezier(.35,.04,.2,1)'}
   old.className='overprint'
   let nib=document.createElement('i');nib.className='nib'
   const clip=mode?['inset(0 100% 0 0)','inset(0 0% 0 0)']:['inset(0 0 0 100%)','inset(0 0 0 0%)']
   for(let v of body.children)v.animate([{clipPath:clip[0]},{clipPath:clip[1]}],speed)
   body.append(old,nib)
   body.animate([{height:height+'px'},{height:target+'px'}],speed)
   old.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:mode?'inset(0 0 0 100%)':'inset(0 100% 0 0)'}],speed).onfinish=()=>old.remove()
   nib.animate([{left:mode?'0%':'100%',opacity:0},{opacity:1,offset:.18},{opacity:1,offset:.8},{left:mode?'100%':'0%',opacity:0}],speed).onfinish=()=>nib.remove()
  }
  if(compact)placePreview()
  else requestSync()
 }
 buttons.forEach((btn,i)=>btn.onclick=()=>choose(i))
}
function markResults(root){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 let list=[]
 while(walker.nextNode())if(!walker.currentNode.parentElement.closest('.katex,button,a,.overprint'))list.push(walker.currentNode)
 for(let node of list){
  let last=0,fragment=document.createDocumentFragment()
  const pattern=/\b(?:Lemma|Theorem|Proposition|Definition|Corollary) (\d+\.\d+)/g
  for(let m of node.data.matchAll(pattern)){
   if(!results.has(m[1]))continue
   let tag=document.createElement('span')
   tag.innerHTML=resultReference(m[1])
   fragment.append(node.data.slice(last,m.index),tag.firstElementChild)
   last=m.index+m[0].length
  }
  if(last){fragment.append(node.data.slice(last));node.replaceWith(fragment)}
 }
}
function prepareOutline(){
 for(const link of document.querySelectorAll('#inside a[data-to]')){
  let piece=link.querySelector('small')||link
  let id=piece.textContent.match(/\b[34]\.\d+\b/)?.[0]
  if(results.has(id))link.dataset.result=id
 }
}
function insertResults(el,k){
 const ids=inlineResults[k]
 if(ids){
  let block=document.createElement('div')
  setProofText(block,ids)
  el.querySelector('h2').after(block)
 }
 let loc=el.querySelector('.passage')
 if(citations[k]){
  const heading=chapters[+el.dataset.index][3]
  const section=heading.split(' · ')[0]
  const source=chapters[+el.dataset.index][1]
  const parent=loc.parentElement
  let title=section
  if(!ids)title=heading
  if(k==='dimension')title+=' · '+resultReference('3.4')
  if(k==='degree')title+=' · '+resultReference('3.6')
  if(k==='peel')title='3.2. Proof · Recovering the layers'
  parent.innerHTML=title+' · '
  loc.textContent='p. '+source;parent.append(loc)
 }
 markResults(el)
}
const preview=document.createElement('div')
preview.id='resultPeek'
preview.setAttribute('popover','manual')
preview.setAttribute('role','dialog')
preview.setAttribute('aria-label','Statement preview')
document.body.append(preview)
let anchorResult=null,locked=false,timer,opening
function hideResult(){
 clearTimeout(timer);clearTimeout(opening)
 if(anchorResult)anchorResult.setAttribute('aria-expanded','false')
 anchorResult=null;locked=false
 if(preview.matches(':popover-open'))preview.hidePopover()
}
function placePreview(){
 if(!anchorResult)return
 const r=anchorResult.getBoundingClientRect(),b=preview.getBoundingClientRect()
 let top=r.bottom+10
 if(top+b.height>innerHeight-10&&r.top-b.height-10>5)top=r.top-b.height-10
 preview.style.left=Math.min(innerWidth-b.width-9,Math.max(9,r.left+r.width/2-b.width/2))+'px'
 preview.style.top=Math.max(8,Math.min(innerHeight-b.height-10,top))+'px'
}
function showResult(target){
 clearTip();hideResult()
 anchorResult=target;target.setAttribute('aria-expanded','true')
 let id=target.dataset.result,r=results.get(id)
 if(modal.open)modal.append(preview)
 else document.body.append(preview)
 preview.innerHTML='<div></div><div class="peekfoot"><button class="origin">Original · '+(id==='3.10'?'pp. 6–7':'p. '+r.page)+'</button><button class="dismiss">Close</button></div>'
 setProofText(preview.firstElementChild,[id],true)
 preview.querySelector('.dismiss').onclick=()=>{hideResult()}
 preview.querySelector('.origin').onclick=()=>{hideResult();originalStatement(id)}
 preview.showPopover();preview.scrollTop=0;placePreview()
}
function originalStatement(id){
 let r=results.get(id)
 function extract(page,a,b){
  return '<div class="excerpt" style="aspect-ratio:390/'+(b-a)+'"><img style="top:'+(-100*a/(b-a))+'%" alt="Page '+page+' of the paper" src="'+printPage(page)+'"></div>'
 }
 $('#inside').innerHTML='<h2>'+r.label+'</h2>'+extract(r.page,r.from,r.to)+(id==='3.10'?extract(7,115,134):'')+'<a href="https://arxiv.org/pdf/2610.33738#page='+r.page+'" target="_blank">Original PDF · p. '+r.page+'</a>'
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function installResults(){
 const trigger=e=>e.target.closest('[data-result]')
 document.addEventListener('pointerover',e=>{
  if(e.pointerType==='touch')return
  if(preview.contains(e.target)){clearTimeout(timer);return}
  let el=trigger(e)
  if(!el||locked)return
  clearTimeout(timer);clearTimeout(opening)
  if(el!==anchorResult)opening=setTimeout(()=>showResult(el),210)
 })
 document.addEventListener('pointerout',e=>{
  if(e.pointerType==='touch'||locked)return
  let el=trigger(e)
  if(el&&el.contains(e.relatedTarget))return
  if(preview.contains(e.target)&&preview.contains(e.relatedTarget))return
  if(el||preview.contains(e.target)){
   clearTimeout(opening);clearTimeout(timer)
   timer=setTimeout(hideResult,220)
  }
 })
 document.addEventListener('focusin',e=>{
  let el=trigger(e)
  if(el&&el.matches(':focus-visible'))showResult(el)
  else if(!el&&!preview.contains(e.target))hideResult()
 })
 document.addEventListener('click',e=>{
  let target=trigger(e)
  if(target?.closest('a')){hideResult();return}
  if(target){
   if(locked&&anchorResult===target){hideResult();return}
   if(target!==anchorResult)showResult(target)
   locked=true;clearTimeout(timer)
  }else if(!preview.contains(e.target))hideResult()
 })
 document.addEventListener('keydown',e=>{
  if(!anchorResult)return
  if(e.key==='Escape'){e.preventDefault();hideResult()}
  else if(e.key==='Tab'&&e.target===anchorResult&&!e.shiftKey){
   e.preventDefault();locked=true;preview.querySelector('.lens button').focus()
  }
 })
 window.addEventListener('resize',hideResult)
 window.addEventListener('scroll',hideResult)
 modal.addEventListener('close',hideResult)
 modal.addEventListener('scroll',hideResult)
 new ResizeObserver(placePreview).observe(preview)
}
