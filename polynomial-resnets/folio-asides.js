// Asides: a question or a toy example that opens in place. At most one per scene, and
// only where it earns its keep. Each is offered right after the words in `after`,
// which must occur in the introduction or commentary of its scene.
const asides={
plain:{after:String.raw`[9, 5, 3, 24, 15].`,ask:'Can two small networks agree?',toy:true,body:String.raw`Take two scalar layers that square, so $h(x)=(v(wx)^2)^2=v^2w^4x^4$. The weights $(w,v)=(1,4)$ and $(2,1)$ both give $$h(x)=16x^4.$$ Every pair with $vw^2=4$ does the same.`},
skip:{after:String.raw`Generically, nothing else takes their place.</span>`,ask:'Does the trick still work with a skip?',toy:true,body:String.raw`Take two scalar layers that square and add a skip to each. Without the skips, the weights $(1,4)$ and $(2,1)$ both give $16x^4$. Now $$\begin{array}{c|l}(1,4)&x+17x^2+32x^3+16x^4\\(2,1)&x+5x^2+8x^3+16x^4\end{array}$$ The top terms still agree, but the lower ones give the weights away.`},
unique:{after:String.raw`which needs $r\ge5$.`,ask:'What goes wrong at degree four?',body:String.raw`Centering removes the coefficient of $z^{r-1}$, which for $r=4$ is the cubic one. The powers left above the linear term are $z^2$ and $z^4$. Both are unchanged when $z$ becomes $-z$, so they can no longer exclude a change of sign, and this argument stops.`},
degree:{after:String.raw`because the identity weights are nondegenerate.`,ask:'How can a neuron die?',toy:true,body:String.raw`Let the activation square, and let both rows of $W_1$ be $(1,1)$. Both neurons of $g_1$ equal $(x_1+x_2)^2$. If a row of $W_2$ is $(1,-1)$, the next neuron is $$\bigl((x_1+x_2)^2-(x_1+x_2)^2\bigr)^2=0.$$ Almost any change of the weights brings it back.`},
factor:{after:String.raw`This is the only step that uses the centering.</span>`,ask:'What does a wrong guess look like?',toy:true,body:String.raw`Let the true value be $p=2x^3+2x$ and guess $\tilde p=2x^3+x$. The leading terms agree and the error is only $q=x$. But the cubes differ by $$p^3-\tilde p^3=12x^7+18x^5+7x^3.$$ The skip has degree at most $3$, so it cannot hide the $x^7$.`},
peel:{after:String.raw`depends on $x_i$ alone.`,ask:'What if independence failed?',toy:true,body:String.raw`Suppose the two coordinates of $u$ were equal, $u_1=u_2$. Then $$u_1+u_2=2u_1+0\,u_2,$$ so the rows $(1,1)$ and $(2,0)$ would give the same $p$, and the weights could not be recovered.`},
plainhard:{after:String.raw`simpler than those of [2].`,ask:'Why is unmixing hard?',toy:true,body:String.raw`The same sum can come from different neurons. With squares, $$2x_1^2+2x_2^2=(x_1+x_2)^2+(x_1-x_2)^2.$$ One sum alone does not say whether the neurons were $x_1,x_2$ or $x_1+x_2,x_1-x_2$. The proofs have to show that this does not happen for large powers and typical weights.`},
velocity:{after:String.raw`not every degenerate parameter is critical.`,ask:'What does a critical point look like?',toy:true,body:String.raw`Take one scalar layer $f(x)=x+(wx)^2$. Moving $w$ changes the output at the rate $2wx^2$. This is zero only at $w=0$, where a small change of the weight is invisible to first order.`}}

// Weave the aside of a scene into a passage of its text.
function withAsides(key,s){
 const set=t=>prose(citeRefs(t)),a=asides[key],cut=a?s.indexOf(a.after)+a.after.length:0
 if(!a||!s.includes(a.after))return set(s)
 return set(s.slice(0,cut))+' <button type="button" class="ask" aria-expanded="false" aria-controls="aside-'+key+'">'+a.ask+'</button><span class="aside" id="aside-'+key+'" hidden><span>'+(a.toy?'<small>Toy example</small>':'')+set(a.body)+'</span></span>'+set(s.slice(cut))
}
function toggleAside(ask){
 const box=document.getElementById(ask.getAttribute('aria-controls')),open=ask.getAttribute('aria-expanded')!=='true',from=box.offsetHeight
 ask.setAttribute('aria-expanded',open);box.getAnimations().forEach(a=>a.cancel())
 if(reduce){box.hidden=!open;if(open)box.scrollIntoView({block:'nearest'});return}
 box.hidden=false
 box.animate([{height:from+'px',opacity:+!open},{height:(open?box.offsetHeight:0)+'px',opacity:+open}],{duration:open?460:300,easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'}).onfinish=e=>{box.hidden=!open;e.target.cancel();if(open)box.scrollIntoView({block:'nearest',behavior:'smooth'})}
}
