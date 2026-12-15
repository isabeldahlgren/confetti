// Drawn figures for the folio: static SVG set as a journal sets its figures.
// The only motion is the salient path drawing itself in when the scene opens.
const C={ink:'#17160f',rubric:'#b32b16',blue:'#36495f',muted:'#8d8677',hair:'#cfc7b6',paper:'#faf7f0',tintR:'#b32b1614',tintB:'#36495f14'}
// A formula placed in SVG user space, typeset by KaTeX.
function fo(x,y,tex,{w=120,h=40,size=18,align='middle',color=C.ink}={}){
 const left=align==='middle'?x-w/2:align==='end'?x-w:x
 const just=align==='middle'?'center':align==='end'?'flex-end':'flex-start'
 return `<foreignObject x="${left}" y="${y-h/2}" width="${w}" height="${h}"><div xmlns="http://www.w3.org/1999/xhtml" class="fo" style="font-size:${size}px;justify-content:${just};color:${color}">${math(tex)}</div></foreignObject>`
}
const label=(x,y,t,{anchor='middle',cls=''}={})=>`<text x="${x}" y="${y}" text-anchor="${anchor}" class="svglabel ${cls}">${t}</text>`
const arrowDefs=id=>`<defs>${['ink','red','blue'].map((n,i)=>`<marker id="${id}-${n}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,1.2 L9,5 L0,8.8 z" fill="${[C.ink,C.rubric,C.blue][i]}"/></marker>`).join('')}</defs>`
const plus=(x,y,col=C.rubric,r=10)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${C.paper}" stroke="${col}" stroke-width="1.8"/><path d="M${x-r*.55},${y}H${x+r*.55}M${x},${y-r*.55}V${y+r*.55}" stroke="${col}" stroke-width="1.8"/>`
const fig=(cls,svg,cap)=>`<figure class="diagram ${cls}">${svg}<figcaption><span class="sc">Figure.</span> ${cap}</figcaption></figure>`

// The classic fully connected picture. With swap, two neurons of the first
// hidden layer exchange places together with their incoming and outgoing weights.
function plainNet({swap=false}={}){
 const X=[70,200,330,460],Y=[34,84,134]
 let edges='',hot=''
 for(let c=0;c<3;c++)for(const a of Y)for(const b of Y){
  const touches=swap&&((c===0&&b!==134)||(c===1&&a!==134))
  const d=`M${X[c]},${a}L${X[c+1]},${b}`
  if(touches)hot+=`<path d="${d}" stroke="${C.rubric}" stroke-width="1.5" opacity=".75"/>`
  else edges+=`<path d="${d}" stroke="${C.muted}" stroke-width="1" opacity=".45"/>`
 }
 let nodes=''
 X.forEach((x,c)=>Y.forEach((y,i)=>{
  const red=swap&&c===1&&i<2
  nodes+=`<circle cx="${x}" cy="${y}" r="9" fill="${red?C.rubric:C.paper}" stroke="${red?C.rubric:C.ink}" stroke-width="1.4"/>`
 }))
 const names=['x','h_1','h_2','h_3'].map((t,c)=>fo(X[c],166,t,{w:50})).join('')
 return `<svg viewBox="0 0 530 184" role="img" aria-label="A plain fully connected network of depth three and width three">${edges}${hot}${nodes}${names}</svg>`
}
// The residual stream: each block reads from it and adds its output back.
function resStream(){
 const y=134,cs=[135,265,395],top=26,bot=70
 let s=`<path class="draw" pathLength="1" d="M40,${y}H498" stroke="${C.rubric}" stroke-width="3" marker-end="url(#stream-red)"/>`
 cs.forEach((cx,i)=>{
  const a=cx-26,b=cx+26
  s+=`<path d="M${a},${y}V${bot+3}" stroke="${C.blue}" stroke-width="1.4" marker-end="url(#stream-blue)"/>
  <rect x="${cx-46}" y="${top}" width="92" height="${bot-top}" rx="5" fill="#fffdf8" stroke="${C.blue}" stroke-width="1.4"/>
  ${fo(cx,(top+bot)/2,`\\mathrm{block}\\ ${i+1}`,{w:92,size:16,color:C.blue})}
  <path d="M${b},${bot}V${y-12}" stroke="${C.blue}" stroke-width="1.4" marker-end="url(#stream-blue)"/>
  <circle cx="${a}" cy="${y}" r="3" fill="${C.rubric}"/>${plus(b,y)}`
 })
 s+=fo(40,y+32,'x',{w:40,align:'start'})+fo(498,y+32,'f_3',{w:50,align:'end'})+
  [0,1].map(i=>fo((cs[i]+cs[i+1])/2,y+32,`f_{${i+1}}`,{w:50,color:C.muted})).join('')
 return `<svg viewBox="0 0 530 184" role="img" aria-label="A residual network: three blocks, each reading from the residual stream and adding its output back">${arrowDefs('stream')}${s}</svg>`
}
function architectures(){
 return fig('stacked',
 `<div class="ptitle"><span class="sc">Plain network</span>${math('h_l=\\sigma(W_lh_{l-1}+b_l)')}</div>${plainNet()}
 <div class="ptitle"><span class="sc">Residual network</span>${math('f_l=f_{l-1}+\\sigma(W_lf_{l-1}+b_l)')}</div>${resStream()}`,
 `Depth three, width three. A plain layer replaces its input; a residual block adds to a running sum, the residual stream (red), which carries ${math('x')} to the output unchanged.`)
}
function permutation(){
 return fig('narrow',plainNet({swap:true}),'Exchanging two hidden neurons together with their incoming and outgoing weights (red) changes the parameter but not the function.')
}
// One residual block, and the identity path around it.
function skipBlock(){
 const y=118
 return fig('narrow',`<svg viewBox="0 0 530 168" role="img" aria-label="One residual block: the affine map and the activation on the main path; the skip connection carries the input around the block to the sum">${arrowDefs('skip')}
 ${fo(36,y,'f_{l-1}',{w:70,size:20})}
 <path d="M66,${y}H134" stroke="${C.ink}" stroke-width="1.5" marker-end="url(#skip-ink)"/>
 <rect x="137" y="${y-22}" width="128" height="44" rx="5" fill="#fffdf8" stroke="${C.blue}" stroke-width="1.4"/>${fo(201,y,'W_l\\,\\cdot+\\,b_l',{w:128,color:C.blue})}
 <path d="M265,${y}H296" stroke="${C.ink}" stroke-width="1.5" marker-end="url(#skip-ink)"/>
 <rect x="299" y="${y-22}" width="56" height="44" rx="5" fill="#fffdf8" stroke="${C.blue}" stroke-width="1.4"/>${fo(327,y,'\\sigma',{w:56,size:20,color:C.blue})}
 <path d="M355,${y}H404" stroke="${C.ink}" stroke-width="1.5" marker-end="url(#skip-ink)"/>
 <path class="draw" pathLength="1" d="M96,${y}V46Q96,34 108,34H404Q416,34 416,46V${y-13}" fill="none" stroke="${C.rubric}" stroke-width="2.6" marker-end="url(#skip-red)"/>
 <circle cx="96" cy="${y}" r="3.5" fill="${C.rubric}"/>${plus(416,y)}
 <path d="M426,${y}H470" stroke="${C.ink}" stroke-width="1.5" marker-end="url(#skip-ink)"/>${fo(494,y,'f_l',{w:40,size:20})}
 ${label(256,24,'identity',{cls:'red'})}${label(246,y+46,'transformation')}</svg>`,
 `The main path transforms ${math('f_{l-1}')}; the skip connection carries it around the block unchanged and adds it back, so ${math('f_l')} always contains the input of the block verbatim.`)
}

// §3.4, Example 3.14: level sets in the (α, β)-plane, γ fixed.
function levelSets(){
 const cx=150,cy=150,s=90,a0=Math.cos(.87),b0=Math.sin(.87)
 let rings=''
 for(let k=1;k<=7;k++)if(k!==5)rings+=`<circle cx="${cx}" cy="${cy}" r="${k*s/5}" fill="none" stroke="${C.muted}" stroke-width=".9" opacity="${k%2?.35:.55}"/>`
 const orbit=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>`<circle cx="${cx+i*a0*s}" cy="${cy-j*b0*s}" r="5" fill="${C.paper}" stroke="${C.rubric}" stroke-width="1.8"/>`).join('')
 return `<svg class="level-sets" viewBox="0 0 300 300" role="img" aria-label="Concentric circles in the alpha-beta plane; the fiber is one circle, with four marked orbit points">${arrowDefs('level')}
 ${rings}
 <path d="M18,${cy}H284" stroke="${C.ink}" stroke-width="1" marker-end="url(#level-ink)"/><path d="M${cx},282V16" stroke="${C.ink}" stroke-width="1" marker-end="url(#level-ink)"/>
 ${fo(298,cy+16,'\\alpha',{w:30,align:'end'})}${fo(cx+16,9,'\\beta',{w:30})}
 <circle class="draw" pathLength="1" cx="${cx}" cy="${cy}" r="${s}" fill="none" stroke="${C.rubric}" stroke-width="2.4"/>${orbit}</svg>`
}
// The same fiber in (α, β, γ)-space: two circles, at ±γ.
function fiberSpace(){
 const cx=170,cy=150,s=92,e=.36,h=62,a0=Math.cos(.87),b0=Math.sin(.87)
 const P=(a,b,g)=>[cx+s*a,cy-h*g+s*e*b]
 const ring=g=>{const [x,y]=P(0,0,g);return `<path d="M${x-s},${y}A${s},${s*e} 0 0,1 ${x+s},${y}" fill="none" stroke="${C.rubric}" stroke-width="1.6" stroke-dasharray="4 4" opacity=".7"/><path class="draw" pathLength="1" d="M${x-s},${y}A${s},${s*e} 0 0,0 ${x+s},${y}" fill="none" stroke="${C.rubric}" stroke-width="2.4"/>`}
 let pts=''
 for(const g of[1,-1])for(const [i,j] of[[1,1],[-1,1],[-1,-1],[1,-1]]){const [x,y]=P(i*a0,-j*b0,g);pts+=`<circle cx="${x}" cy="${y}" r="4.5" fill="${C.paper}" stroke="${C.rubric}" stroke-width="1.6"/>`}
 const [ox,oy]=P(0,0,0)
 return `<svg viewBox="0 0 340 300" role="img" aria-label="In alpha-beta-gamma space the fiber is two horizontal circles at plus and minus gamma, with eight orbit points">${arrowDefs('space')}
 <path d="M${ox-130},${oy}H${ox+140}" stroke="${C.ink}" stroke-width="1" marker-end="url(#space-ink)"/>
 <path d="M${ox+28},${oy-28*e*2.2}L${ox-30},${oy+30*e*2.2}" stroke="${C.ink}" stroke-width="1" marker-end="url(#space-ink)"/>
 <path d="M${ox},${oy+120}V${oy-128}" stroke="${C.ink}" stroke-width="1" marker-end="url(#space-ink)"/>
 ${fo(ox+142,oy+16,'\\alpha',{w:30,align:'end'})}${fo(ox-44,oy+17,'\\beta',{w:30})}${fo(ox+16,oy-126,'\\gamma',{w:30})}
 ${ring(1)}${ring(-1)}${pts}
 ${fo(cx+s+34,cy-h,'\\gamma_0',{w:40,color:C.rubric})}${fo(cx+s+38,cy+h,'-\\gamma_0',{w:50,color:C.rubric})}</svg>`
}
function degenerateFibers(){
 return `<figure class="diagram stacked narrow">${levelSets()}<figcaption><span class="sc">Figure.</span> With ${math('\\gamma')} fixed, the fibers are the circles ${math('\\alpha^2+\\beta^2=c')}. The highlighted fiber is a whole circle; the row-sign orbit is its four marked points.</figcaption>
 ${fiberSpace()}<figcaption><span class="sc">Figure.</span> In ${math('(\\alpha,\\beta,\\gamma)')}-space the fiber is two circles, since ${math('\\gamma')} enters only through ${math('\\gamma^2')}; the row-sign orbit, the entire fiber at a nondegenerate parameter, is the eight marked points.</figcaption></figure>`
}

// Weight matrices drawn as 2×2 grids. rows: colour of each row, or null for zero.
function grid(x,y,name,entries,rows,{cell=30}={}){
 let s=name?fo(x+cell,y-14,name,{w:80,size:14,color:C.muted}):''
 entries.forEach((row,i)=>row.forEach((v,j)=>{
  const cx=x+j*(cell+3),cy=y+i*(cell+3),col=rows[i]
  s+=`<rect x="${cx}" y="${cy}" width="${cell}" height="${cell}" rx="3" fill="${col===C.rubric?C.tintR:col===C.blue?C.tintB:'none'}" stroke="${col||C.hair}" stroke-width="${col?1.2:.9}"/>`
  s+=fo(cx+cell/2,cy+cell/2,v,{w:cell,size:16,color:v==='0'?C.muted:(col||C.ink)})
 }))
 return s
}
const brace=(x,y0,y1)=>{const m=(y0+y1)/2;return `<path d="M${x},${y0}Q${x+12},${y0} ${x+12},${y0+12}V${m-16}Q${x+12},${m} ${x+24},${m}Q${x+12},${m} ${x+12},${m+16}V${y1-12}Q${x+12},${y1} ${x},${y1}" fill="none" stroke="${C.ink}" stroke-width="1.2"/>`}
// Example 3.15: both nonzero rows can sit in either layer.
function consolidation(){
 const Z=[['0','0'],['0','0']],Cm=[['\\gamma','0'],['\\alpha','\\beta']],rowsC=[C.blue,C.rubric]
 const params=[
  ['(A,B)',[['0','0'],['\\alpha','\\beta']],[null,C.rubric],[['\\gamma','0'],['0','0']],[C.blue,null]],
  ['(C,0)',Cm,rowsC,Z,[null,null]],
  ['(0,C)',Z,[null,null],Cm,rowsC]]
 let s=''
 params.forEach(([n,a,ra,b,rb],k)=>{const y=36+k*92;s+=fo(50,y+31,n,{w:80})+grid(120,y,k?'':'\\text{layer 1}',a,ra)+grid(220,y,k?'':'\\text{layer 2}',b,rb)})
 s+=brace(310,30,282)+fo(384,156,'f_2(x)',{w:80})
 return fig('narrow',`<svg viewBox="0 0 430 296" role="img" aria-label="Three parameters with the same output: the two nonzero rows split across the layers, both in layer one, or both in layer two">${s}</svg>`,
 'The nonzero rows (blue and red) can be split across the layers or consolidated in either one; all three parameters have the same output.')
}
// Example 3.16: the second row of B moves to the first layer.
function migration(){
 const P=[['(A,B)',[['\\alpha','\\beta'],['0','0']],[C.blue,null],[['\\delta','0'],['0','\\gamma']],[C.blue,C.rubric]],
  ['(\\tilde A,\\tilde B)',[['\\alpha','\\beta'],['0','\\gamma']],[C.blue,C.rubric],[['\\delta','0'],['0','0']],[C.blue,null]]]
 let s=''
 P.forEach(([n,a,ra,b,rb],k)=>{const y=36+k*112;s+=fo(50,y+31,n,{w:80})+grid(120,y,k?'':'\\text{layer 1}',a,ra)+grid(220,y,k?'':'\\text{layer 2}',b,rb)})
 s+=`<path class="draw" pathLength="1" d="M268,104C268,134 201,112 201,166Q201,196 187,196" fill="none" stroke="${C.rubric}" stroke-width="1.8" marker-end="url(#move-red)"/>`
 s+=brace(310,30,214)+fo(384,122,'f_2(x)',{w:80})
 return fig('narrow',`<svg viewBox="0 0 430 228" role="img" aria-label="The row (0, gamma) moves from the second layer to the first without changing the output">${arrowDefs('move')}${s}</svg>`,
 'The second row of the second layer (red) moves to the first layer; the output does not change.')
}

// §3.1 as two short journal tables.
function fiberTable(){
 const R=s=>citeResults(prose(citeRefs(s)))
 const row=(h,a,b,cls='')=>`<tr${cls?` class="${cls}"`:''}><th>${R(h)}</th><td>${R(a)}</td><td>${R(b)}</td></tr>`
 const table=(n,cap,rows)=>`<figure class="diagram tablefig"><div class="tcap"><span class="sc">Table ${n}.</span> ${R(cap)}</div><table class="booktabs"><thead><tr><th></th><th>Plain</th><th>ResNet</th></tr></thead><tbody>${rows}</tbody></table></figure>`
 return table(1,'Generic activation of degree $r$. The plain result [2] concerns unbiased networks.',
  row('Fiber','permutations [2]','$\\{\\theta\\}$ (Theorem 3.1)')+
  row('Size','$(d!)^{L-1}$','$1$')+
  row('Degree','$r\\ge10d^2-9d+4$','$r\\ge5$','bound'))+
 table(2,'Monomial activation $\\sigma(z)=z^r$, with $D:=2d-1$.',
  row('Fiber','permutations, rescalings [5]','row signs (Corollary 3.4)')+
  row('Dimension','$d(L-1)$','$0$')+
  row('Degree','$r>6D^2-6D+1$','$r\\ge2$; $r\\ge3$ biased','bound'))
}
