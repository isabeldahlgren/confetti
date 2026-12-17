// Optional factories keyed by scene key. Keep empty for a text reading.
const figuresByKey = Object.create(null)
;(()=>{
  const red='#b32b16'
  // A tag set with KaTeX, placed in the coordinates of a drawing of width W and height H.
  const tags=(W,H)=>(x,y,tex,c='')=>`<span class="tag ${c}" style="left:${100*x/W}%;top:${100*y/H}%">${math(tex)}</span>`
  const tip=id=>`<defs><marker id="${id}" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1L6.5 4L1 7" fill="none" stroke="context-stroke" stroke-width="1.2"/></marker></defs>`
  const dot=(x,y,c='')=>`<circle class="dot ${c}" cx="${x}" cy="${y}" r="3"/>`
  const arrow=(x1,y1,x2,y2,id,c='')=>{const h=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/h,uy=(y2-y1)/h;return `<path class="step ${c}" d="M${x1+7*ux} ${y1+7*uy}L${x2-7*ux} ${y2-7*uy}" marker-end="url(#${id})"/>`}

  // The basis g_ij, three rows deep. `cols` are the x positions of the drawn columns; a gap stands for the rest.
  const rows=[0,1,2]
  const grid=(cols,y0,dy,id,dotClass=()=>'')=>{
    let out=''
    cols.forEach((x,j)=>{
      rows.forEach(i=>{out+=dot(x,y0+dy*i,dotClass(j));if(i<2)out+=arrow(x,y0+dy*i,x,y0+dy*(i+1),id)})
      if(j<cols.length-1&&cols[j+1]-x<90)out+=arrow(x,y0+2*dy,cols[j+1],y0,id,'jump')
    })
    return out
  }

  const shared=`
    .scene :is(.text,.answer,.statement,.abstract) .nw>.katex{font-size:1.06em}
    .scene .identity .katex-display{margin:.5em 0}
    @media(max-width:440px){
      .scene .identity .katex{font-size:min(1.15em,5vw)}
      .scene .calc .katex{font-size:min(1.2em,5.2vw)}
    }
    .drawing{position:relative;width:100%;max-width:600px;margin:0 auto}
    .drawing svg{display:block;width:100%;height:auto;overflow:visible;color:var(--ink)}
    .drawing svg *{vector-effect:non-scaling-stroke}
    .drawing .dot{fill:var(--ink)}.drawing .dot.red{fill:${red}}
    .drawing .step{fill:none;stroke:#17160f80;stroke-width:1}.drawing .step.jump{stroke:${red};stroke-dasharray:3 3}.drawing .step.red{stroke:${red};stroke-width:1.5}
    .drawing .rule{fill:none;stroke:#17160f55;stroke-width:.9}.drawing .rule.red{stroke:${red}}
    .drawing .tag{position:absolute;transform:translate(-50%,-50%);line-height:1;white-space:nowrap;font-size:clamp(11px,1.05vw,15px);color:var(--ink)}
    .drawing .tag.red{color:${red}}.drawing .tag.word{font-family:var(--serif,serif);color:var(--muted);font-style:italic}
    @media (max-width:900px){.drawing .tag{font-size:12px}}
    .drawing.example{max-width:min(450px,46vh);margin-top:.65em}
    .scene .ask{font-size:.82em;color:#716353;white-space:normal}
    .scene .answer .statement p+p{margin-top:.25em}
    .scene .statement .calc{margin:.5em 0}
    @media(max-width:440px){
      .scene .statement .calc .katex{font-size:min(1.12em,4.7vw)}
      .scene .equation .katex{font-size:min(1.2em,5.25vw)}
    }`

  // ───────────── Prelude: three panes beside the abstract, one thought each.
  figuresByKey.cover=(section,reduce)=>{
    const plate=section.querySelector('.plate'),story=section.querySelector('.story'),panes=[...story.children]
    plate.classList.add('panes')
    section.querySelector('.engraving').remove();section.querySelector('.output').remove()

    // Draw each ribbon as a family of curves around its central path.
    const blue='#36495f',paper='#faf7f0'
    const series=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
    const line=(d,color,width=1,opacity=1)=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" opacity="${opacity}"/>`
    const curves=[]
    const ribbon=(path,color,n=12)=>{
      const index=curves.push(path)-1
      return `<g class="strands" data-curve="${index}">${series(2*n+1,i=>line(path(i/n-1),color,.72,.6))}</g>`
    }
    const bead=(x,y,color)=>`<circle cx="${x}" cy="${y}" r="4.4" fill="${color}" stroke="${paper}" stroke-width="1.6"/>`
    const head=(x,y,angle,color)=>`<path transform="translate(${x} ${y}) rotate(${angle})" d="M4 0L-4 -3.5L-2 0L-4 3.5Z" fill="${color}" stroke="${paper}" stroke-width="1" paint-order="stroke"/>`
    const illustration=(description,paths,labels)=>`<div class="drawing"><svg viewBox="0 0 440 180" role="img" aria-label="${description}">${paths}</svg>${labels}</div>`
    const t=tags(440,180)

    // Each half-wave pinches at a vector. The last three form the tail.
    const wave=(x,y,sign,u)=>{
      const h=sign*(48+32*u),skew=20*u
      return `M${x} ${y} C${x+36+skew} ${y-h} ${x+90+skew} ${y-h} ${x+126} ${y}`
    }
    const chain=illustration('Seven vectors lead to zero. The last three, in red, span an invariant subspace.',
      series(3,i=>{
        const x=15+126*i,s=i===1?-1:1,c=i===2?red:blue
        return ribbon(u=>wave(x,90,s,u),c,16)+line(wave(x,90,s,0),c,1.8)
          +head(x+29,90-26*s,-28*s,c)+head(x+97,90-26*s,28*s,c)
          +bead(x,90,c)+bead(x+63,90-36*s,c)
      })+bead(393,90,red)+line('M399 90H419',red,1.6)+head(419,90,0,red)
      +line('M267 110v6h132v-6',red),
      t(15,69,'e')+t(78,15,'Se')+t(159,63,'S^2e')+t(432,90,'0')+t(330,135,'\\text{invariant}','red'))

    // Three vectors per copy. The thin return strokes carry weight epsilon.
    const folded=illustration('Eight copies of a three-vector chain. Red arrows connect the bottom of each column to the next top with weight epsilon.',
      series(8,i=>{
        const x=55+50*i
        const column=u=>`M${x} 34 c${21*u} 15 ${21*u} 37 0 52 s${-21*u} 37 0 52`
        const jump=u=>`M${x} 138 c${30+18*u} 33 ${20-18*u} -137 50 -104`
        return ribbon(column,blue,8)+line(column(0),blue,1.5)
          +head(x,63,90,blue)+head(x,115,90,blue)
          +(i<7?'<g class="bridge">'+ribbon(jump,red,4)+line(jump(0),red,1.5)+head(x+25,86,-79,red)+'</g>':'')
      })+series(8,i=>series(3,j=>bead(55+50*i,34+52*j,blue))),
      t(55,13,'e')+t(17,86,'d=3')+t(92,13,'\\varepsilon','red')+t(230,167,'D\\text{ columns}'))

    // Real plane of the two vectors. The foot lies on the positive zeta ray.
    const ellipse=(angle,radius=1)=>{
      const x=radius*Math.cos(angle),y=radius*Math.sin(angle)
      return `matrix(${87*x} ${26*y} ${-43*y} ${13*x} ${190+87*x} ${68+26*y})`
    }
    const overlap=illustration('The projection of q(T) xi onto the real direction of zeta is strictly positive.',
      `<g class="petals">${series(48,i=>`<circle r="1" transform="${ellipse(i*Math.PI/24)}" fill="none" stroke="${blue}" opacity=".54" style="vector-effect:non-scaling-stroke" stroke-width=".72"/>`)}</g>`
      +line('M190 68H365',paper,5)
      +line('M190 68H365',blue,2)+head(365,68,0,blue)
      +'<g class="vector">'+line('M190 68L293 21',paper,5)+line('M190 68L293 21',red,2.3)+head(293,21,-24.5,red)+'</g>'
      +`<path class="drop" d="M293 21V68" stroke="${red}" stroke-dasharray="2 3"/>`
      +'<g class="foot">'+line('M285 68v-8h8',red)+line('M190 68H293',red,3)
      +bead(293,68,red)+'</g>'+bead(190,68,blue),
      t(382,68,'\\zeta')+t(325,17,'q(T)\\,\\xi','red')
      +t(220,153,'\\mathrm{Re}\\,\\langle q(T)\\,\\xi,\\zeta\\rangle>0','overlap'))

    const displays=[chain,folded,overlap]
    panes.forEach((pane,i)=>{
      pane.querySelector('b').remove()
      const title=document.createElement('h2'),shown=document.createElement('div'),em=pane.querySelector('em')
      title.append(...em.childNodes);em.remove();shown.className='shown';shown.innerHTML=displays[i]
      pane.prepend(title,shown)
    })
    // A moving point traces the actual operator steps. The strands open behind it.
    const phase=(ms,start,duration)=>Math.min(1,Math.max(0,(ms-start)/duration))
    const ease=p=>p*p*(3-2*p)
    function trace(pane,step){
      const svg=pane.querySelector('svg')
      const runs=[...svg.querySelectorAll('.strands')].map(group=>{
        const paths=[...group.children],curve=curves[group.dataset.curve]
        const axis=group.nextElementSibling
        return {paths,curve,axis,length:axis.getTotalLength()}
      })
      svg.insertAdjacentHTML('beforeend',`<g class="tracer" visibility="hidden">
        <circle r="10" fill="currentColor" opacity=".2"/>
        <circle r="4.5" fill="currentColor" stroke="${paper}" stroke-width="1.5"/>
      </g>`)
      const tracer=svg.lastElementChild
      const labels=pane.querySelectorAll('.tag')
      return ms=>{
        const time=ms-140
        runs.forEach((run,i)=>{
          const {paths,curve,axis,length}=run
          const local=time-step*i
          const spread=phase(local,0,step+650)
          // Sweep from one edge of the bundle to the other, then settle.
          if(spread!==run.spread){
            run.spread=spread
            paths.forEach((path,j)=>{
              const u=2*j/(paths.length-1)-1
              const p=phase(spread,.16*(u+1),.68)
              const width=1-(1-p)**3+Math.sin(2*Math.PI*p)*.24
              path.setAttribute('d',curve(u*width))
            })
            paths[0].parentNode.style.opacity=ease(phase(spread,0,.33))
          }
          if(local>=0&&local<step){
            const pos=axis.getPointAtLength(length*local/step)
            tracer.setAttribute('transform',`translate(${pos.x} ${pos.y})`)
            tracer.style.color=axis.getAttribute('stroke')
          }
        })
        tracer.setAttribute('visibility',time>=0&&time<step*runs.length?'visible':'hidden')
        if(pane===panes[0])labels[4].style.opacity=ease(phase(time,2*step,450))
      }
    }

    // Unwind the ellipses in pairs and drop the perpendicular to the zeta axis.
    function bloom(pane){
      const petals=pane.querySelectorAll('.petals circle')
      const vector=pane.querySelector('.vector'),drop=pane.querySelector('.drop')
      const foot=pane.querySelector('.foot'),labels=pane.querySelectorAll('.tag')
      return ms=>{
        petals.forEach((el,i)=>{
          const p=phase(ms,70+(i%24)*38,1500)
          const radius=1-(1-p)**3
          const angle=i*Math.PI/24-2.8*(1-ease(p))
          el.setAttribute('transform',ellipse(angle,radius))
          el.style.opacity=.54*ease(phase(p,0,.35))
        })
        const extend=1-(1-phase(ms,800,900))**3
        vector.setAttribute('transform',`translate(190 68) scale(${extend}) translate(-190 -68)`)
        labels[1].style.opacity=ease(phase(ms,1320,350))
        drop.setAttribute('d',`M293 21V${21+47*ease(phase(ms,1620,530))}`)
        foot.style.opacity=ease(phase(ms,2050,340))
        labels[2].style.opacity=ease(phase(ms,2180,550))
      }
    }
    const motions=reduce?[]:[trace(panes[0],640),null,bloom(panes[2])]
    let started=null
    function replay(i){
      if(reduce)return
      // Show all copies at once. Only the small connections fade in.
      if(i===1){
        started=null
        for(const el of panes[i].querySelectorAll('.bridge, .tag.red')){
          el.getAnimations().forEach(animation=>animation.cancel())
          el.animate([{opacity:0},{opacity:1}],{delay:160,duration:480,easing:'ease-out',fill:'backwards'})
        }
        return
      }
      started=performance.now()
      motions[i](0)
    }
    const dots=document.createElement('div');dots.className='dots'
    const stops=[0,.45,1]
    stops.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`Part ${i+1} of 3`);b.onclick=()=>{setCover(p);if(i===at)replay(i)};dots.append(b)})
    story.after(dots)
    const style=document.createElement('style')
    style.textContent=shared+`
      .plate.panes{display:flex;flex-direction:column;justify-content:center}
      .plate.panes figcaption{display:block;padding:0}
      .plate.panes .story{overflow:hidden}
      .plate.panes .story>div{transform:translateX(0);transition:transform .24s ease-in,opacity .18s,visibility 0s .24s}
      .plate.panes .story>.on{transition:transform .44s cubic-bezier(.2,.8,.2,1) .12s,opacity .3s .12s,visibility 0s}
      .plate.panes .story>.before{transform:translateX(-6%)}.plate.panes .story>.after{transform:translateX(6%)}
      .scene .plate.panes h2{font-size:clamp(22px,min(2.3vw,4.2vh),40px);margin:0;max-width:none;text-align:left}
      .plate.panes .shown{height:clamp(150px,29vh,290px);display:grid;align-items:center;font-size:clamp(24px,min(2.6vw,4.8vh),46px)}
      .plate.panes .shown .drawing{max-width:min(100%,70vh,700px);container-type:inline-size}
      .plate.panes .shown .tag{font-size:clamp(11px,3.45cqw,21px)}
      .plate.panes .shown .overlap{font-size:5.5cqw}
      .plate.panes .shown svg *{vector-effect:none}
      .scene .plate.panes .story p{font-size:clamp(15px,min(1.2vw,2.1vh),21px);line-height:1.48}
      .plate.panes .dots{display:flex;gap:2px;margin:1.1em 0 .5em -8px}
      .plate.panes .dots button{padding:8px;line-height:0}
      .plate.panes .dots button:before{content:'';display:block;width:7px;height:7px;border-radius:50%;background:#cdbfa9;transition:background .3s}
      .plate.panes .dots .on:before{background:var(--rubric)}
      @media (max-width:900px){.plate.panes{justify-content:flex-start}.plate.panes .shown{height:112px;font-size:22px}.plate.panes .shown .drawing{max-width:274px}.scene .plate.panes h2{font-size:20px}.plate.panes .dots{margin:.4em 0 .2em -8px}}
      @media (max-width:900px) and (min-height:820px){
        .plate.panes .shown{height:142px}
        .plate.panes .shown .drawing{max-width:344px}
      }
      @media (max-width:900px) and (max-height:760px){
        .scene .plate.panes .story p{font-size:13px;line-height:1.36}
        .prelude .abstract p{max-height:clamp(58px,100svh - 515px,24svh)}
      }
      @media (max-width:900px){.prelude{overflow-y:auto}}
      @media (prefers-reduced-motion:reduce){.plate.panes .story>div,.plate.panes .story>.on{transition:none}}`
    section.append(style)
    let at=-1
    const turn=by=>{const to=Math.max(0,Math.min(2,at+by));if(to!==at)setCover(stops[to])}
    let down=null,calm=0
    plate.style.touchAction='pan-y'
    plate.addEventListener('touchstart',e=>{down=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true})
    plate.addEventListener('touchend',e=>{
      if(!down)return
      const x=e.changedTouches[0].clientX-down[0],y=e.changedTouches[0].clientY-down[1];down=null
      if(Math.abs(x)>40&&Math.abs(x)>1.5*Math.abs(y)){e.stopPropagation();turn(x<0?1:-1)}
    },{passive:true})
    plate.addEventListener('wheel',e=>{
      if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return
      e.preventDefault();e.stopPropagation()
      const now=performance.now(),fresh=now-calm>180;calm=now
      if(fresh)turn(e.deltaX>0?1:-1)
    },{passive:false})
    return {paint(now,p){
      const i=p<.2?0:p<.62?1:2;if(i===at){
        if(started!==null){
          const elapsed=Math.max(0,now-started)
          motions[i](elapsed)
          if(elapsed>=3700)started=null
        }
        return
      }
      at=i
      replay(i)
      panes.forEach((el,k)=>{el.classList.toggle('before',k<i);el.classList.toggle('after',k>i)})
      ;[...dots.children].forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-current',k===i)})
    }}
  }

  // Static diagrams share the reader’s math labels and arrowheads.
  function diagram(section,height,description,paths,labels){
    const figure=section.querySelector('.figure')
    figure.querySelector('canvas').style.display='none'
    figure.insertAdjacentHTML('beforeend',`<div class="drawing example">
      <svg viewBox="0 0 450 ${height}" role="img" aria-label="${description}">${paths}</svg>${labels}</div>`)
  }

  figuresByKey.thread=section=>{
    const t=tags(450,144)
    let paths=tip('chain-tip'),labels=t(397,72,'\\cdots')
    for(let j=0;j<3;j++){
      const x=45+115*j
      rows.forEach(i=>{
        labels+=t(x,18+54*i,`g_{${i}${j}}`)
        if(i<2)paths+=arrow(x,25+54*i,x,65+54*i,'chain-tip')
      })
      const end=x+98
      paths+=arrow(x+17,126,end,18,'chain-tip','red')
      labels+=t(x+73,72,'\\varepsilon','red')
    }
    diagram(section,144,'First columns for d equal to three. From g00, go down twice, then jump to g01 with weight epsilon. Every three steps advance one column.',paths,labels)
  }

  figuresByKey.splitting=section=>{
    const t=tags(450,126)
    let paths=tip('merge-tip'),labels=t(225,109,'A','red')
    for(const sign of [-1,1]){
      const x=225+sign*110,sub=sign<0?'-':'+'
      labels+=t(x,62,`B_{${sub}}`)
      for(const side of [-1,1]){
        labels+=t(x+side*55,15,`A_{${side<0?'-':'+'}\\,${sub}}`)
        paths+=arrow(x+side*50,24,x+side*11,53,'merge-tip')
      }
      paths+=arrow(x-sign*17,68,225+sign*13,104,'merge-tip','red')
    }
    diagram(section,126,'Four branch moves are paired by their last sign. Split combines each pair into a move B, then combines the two B moves into A.',paths,labels)
  }

  figuresByKey.reach=(section,reduce)=>{
    const figure=section.querySelector('.figure'),t=tags(520,190),cols=[40,90,140,380,430,480]
    const plate=document.createElement('figure');plate.className='reach'
    plate.innerHTML=`<div class="drawing"><svg viewBox="0 0 520 190" role="img" aria-label="The basis in chain order. A vector with a nonzero first slot starts in the first d columns. The last slot lies in the span of the last d columns. A polynomial in S carries the one to the other.">${tip('tip-c')}
      ${grid(cols,62,34,'tip-c')}${arrow(140,130,190,62,'tip-c','jump')}${arrow(330,130,380,62,'tip-c','jump')}
      <path class="rule" d="M30 46v-7h120v7M370 46v-7h120v7"/>
      <clipPath id="reach-reveal"><rect x="94" y="130" width="340" height="60"/></clipPath>
      <path clip-path="url(#reach-reveal)" class="step red" d="M98 152C170 196 350 196 423 137" marker-end="url(#tip-c)"/><circle class="dot red" cx="90" cy="96" r="4.5"/></svg>
      ${t(90,22,'v\\text{ starts here}')}${t(430,22,'\\text{Last slot}')}${t(260,96,'\\cdots')}${t(260,171,'A_0','red')}</div>
      <figcaption>${prose('The chain, drawn for $d=3$. Each bracket spans $d$ columns, or $d^2$ places. A polynomial in $S$ can move a vector forward along the chain.')}</figcaption>`
    figure.querySelector('canvas').style.display='none';figure.append(plate)
    const style=document.createElement('style')
    style.textContent=`.reach{margin:.7em auto .3em;max-width:560px}
      .reach .drawing{max-width:clamp(340px,52vh,560px)}
      @media(min-width:901px) and (max-width:980px){.reach .drawing{max-width:340px}.reach{margin-block:0}}
      .reach figcaption{display:block;padding:.3em 0 0;font-size:.86em;line-height:1.45;color:#4a463d;text-align:center}`
    section.append(style)
    const reveal=plate.querySelector('clipPath rect'),label=plate.querySelector('.tag.red')
    let start=null
    return {
      activate(){
        if(reduce)return
        start=performance.now()
        reveal.setAttribute('width',0)
        label.style.opacity=0
      },
      paint(now){
        if(start===null)return
        const p=Math.min(1,Math.max(0,(now-start-450)/2600))
        reveal.setAttribute('width',340*p*p*(3-2*p))
        label.style.opacity=Math.min(1,Math.max(0,(p-.5)*5))
        if(p===1)start=null
      }
    }
  }
})()
