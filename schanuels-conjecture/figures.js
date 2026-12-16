const figuresByKey = Object.create(null)
;(()=>{
  const red='#b32b16',ink='#17160f',muted='#6d665a',paper='#faf7f0',{PI,sin,cos,exp,log,abs,max,min,round,floor,hypot,atan2}=Math,turn=2*PI
  const sans='-apple-system,BlinkMacSystemFont,Inter,system-ui,sans-serif'
  const fit=(c,g)=>{const d=min(2,devicePixelRatio),w=c.clientWidth,h=c.clientHeight;c.width=max(1,w*d);c.height=max(1,h*d);g.setTransform(d,0,0,d,0,0);return [w,h]}
  // Letters in math italic, digits and signs upright, ^ raises the next character.
  function write(g,x,y,text,size,color=ink,align='left',halo=0){
    const parts=[...text.matchAll(/\^(.)|([A-Za-zπθρ]+)|([^A-Za-zπθρ^]+)/g)].map(m=>m[1]?[m[1],size*.7,-size*.38]:[m[2]??m[3],size,0])
    const font=([s,z])=>/[A-Za-zπθρ]/.test(s)?`italic ${z}px KaTeX_Math,serif`:`${z}px KaTeX_Main,serif`
    const wide=parts.map(p=>{g.font=font(p);return g.measureText(p[0]).width}),total=wide.reduce((a,b)=>a+b,0)
    g.textAlign='left';g.textBaseline='alphabetic'
    const start=x-(align==='center'?total/2:align==='right'?total:0)
    for(const pass of halo?[0,1]:[1]){
      let at=start
      parts.forEach((p,i)=>{g.font=font(p);if(pass){g.fillStyle=color;g.fillText(p[0],at,y+p[2])}else{g.strokeStyle=paper;g.lineWidth=halo;g.lineJoin='round';g.strokeText(p[0],at,y+p[2])}at+=wide[i]})
    }
  }

  // Scenes set the notation first, then state the result, then explain it.
  const order=document.createElement('style')
  order.textContent=`.l-theorem>.text{order:2}.l-theorem>.statement{order:3;margin:.7em 0 .5em}.l-theorem>.text,.l-theorem>.answer{font-size:.96em;color:#3a372f}.l-theorem>.text{margin-top:0}.l-theorem>.answer{margin-top:.5em}.statement{font-size:1.04em;line-height:1.42}.text ol.steps{margin-bottom:0}.calc .katex-display{margin:.45em 0}
    span.gap{display:block;height:.6em}`
  document.head.append(order)

  // ───────────── Prelude: three panes beside the abstract, one thought each. Scroll, swipe, use the arrow keys or the dots.
  figuresByKey.cover=(section,reduce)=>{
    const plate=section.querySelector('.plate'),story=section.querySelector('.story'),panes=[...story.children]
    plate.classList.add('panes')
    section.querySelector('.engraving').remove();section.querySelector('.output').remove()
    panes.forEach(pane=>{
      pane.querySelector('b').remove()
      const title=document.createElement('h2'),em=pane.querySelector('em')
      title.append(...em.childNodes);em.remove()
      pane.prepend(title)
    })

    // A single engraving stays in place while the captions change.
    // Each strand is a rotated ellipse. The decimals run clockwise from the top.
    const seal=(id,digits,count)=>{
      const strands=Array.from({length:count},(_,j)=>
        `<ellipse rx="117" ry="62" transform="rotate(${180*j/count})"/>`).join('')
      return `<g class="seal ${id}">
        <g class="lace">
          <g fill="none" stroke="currentColor" stroke-width=".75">${strands}
            <circle r="120"/><circle r="59"/><circle r="141" opacity=".5"/>
          </g>
          <defs><path id="decimal-${id}" d="M0 -125a125 125 0 1 1 0 250a125 125 0 1 1 0 -250"/></defs>
          <text font-size="14" fill="currentColor"><textPath href="#decimal-${id}" textLength="776">${digits}…</textPath></text>
        </g>
        <text class="letter" y="20" text-anchor="middle" fill="currentColor">${id==='e'?'e':'<tspan class="imaginary">i</tspan>π'}</text>
      </g>`
    }
    const art=document.createElementNS('http://www.w3.org/2000/svg','svg')
    art.setAttribute('viewBox','0 0 640 306')
    art.setAttribute('role','img')
    art.classList.add('engraved')
    art.innerHTML=`
      ${seal('e','2.71828182845904523536028747135266249775724709369995957496696762772407663035354759',32)}
      ${seal('pi','3.14159265358979323846264338327950288419716939937510582097494459230781640628620899',40)}
      <g text-anchor="middle" fill="${ink}">
        <text class="plus" y="166" font-size="52">+</text>
        <g class="maps" font-size="54">
          <text x="28" y="171">1</text><text x="594" y="171">−1</text>
          ${[96,506].map(x=>`<g transform="translate(${x} 153)">
            <text y="-14" font-size="23">exp</text>
            <path d="M-36 0H36m-10 -6q3 5 10 6q-7 1 -10 6" stroke="${ink}" stroke-width="1.6" fill="none"/>
          </g>`).join('')}
        </g>
        <text class="result" x="560" y="169" font-size="60">∉ <tspan style="font-family:KaTeX_AMS">Q</tspan></text>
      </g>`
    story.append(art)
    const descriptions=[
      'The digits of e and π encircle the two terms of their sum.',
      'Exponentiating 1 gives e. Exponentiating iπ gives −1.',
      'The sum of e and π is irrational.'
    ]
    const dots=document.createElement('div');dots.className='dots'
    const stops=[0,.45,1]
    stops.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`Part ${i+1} of 3`);b.onclick=()=>setCover(p);dots.append(b)})
    story.after(dots)
    const style=document.createElement('style')
    style.textContent=`
      .plate.panes{display:flex;flex-direction:column;justify-content:center}
      .plate.panes figcaption{display:block;padding:0}
      .plate.panes .story{overflow:hidden}
      .plate.panes .story>div{transform:translateX(0);transition:transform .55s cubic-bezier(.2,.8,.2,1),opacity .4s,visibility 0s .55s}
      .plate.panes .story>.on{transition:transform .55s cubic-bezier(.2,.8,.2,1),opacity .4s,visibility 0s}
      .plate.panes .story>.before{transform:translateX(-22%)}.plate.panes .story>.after{transform:translateX(22%)}
      .scene .plate.panes h2{font-size:clamp(22px,min(2.4vw,4.4vh),42px);margin:0;max-width:none;text-align:left;align-self:start}
      .plate.panes .story{--height:clamp(185px,min(23vw,37vh),410px);--slide:.75s cubic-bezier(.22,.72,.22,1)}
      .plate.panes .story>div{display:grid;grid-template-rows:var(--heading,auto) var(--height) auto;align-content:start}
      .plate.panes .story p{grid-row:3}
      .plate.panes .engraved{grid-area:1/1;align-self:start;width:100%;height:var(--height);margin-top:var(--heading);box-sizing:border-box;padding:1.6vh 0;pointer-events:none;font-family:KaTeX_Main,serif}
      .engraved .letter{font:italic 96px KaTeX_Math,serif}
      .engraved .e{color:#36495f;transform:translate(151px,153px) scale(.96)}
      .engraved .pi{color:var(--rubric);transform:translate(489px,153px) scale(.96)}
      .engraved .plus{transform:translateX(320px)}
      .engraved .imaginary{display:none}
      .engraved .maps,.engraved .result{opacity:0}
      .engraved[data-step="1"] .e{transform:translate(220px,153px) scale(.57)}
      .engraved[data-step="1"] .pi{transform:translate(384px,153px) scale(.57)}
      .engraved[data-step="1"] .pi .letter{font-size:80px}
      .engraved[data-step="1"] .imaginary{display:inline}
      .engraved[data-step="1"] .plus{opacity:0}
      .engraved[data-step="1"] .maps,.engraved[data-step="2"] .result{opacity:1}
      .engraved[data-step="2"] .e{transform:translate(109px,153px) scale(.71)}
      .engraved[data-step="2"] .pi{transform:translate(369px,153px) scale(.71)}
      .engraved[data-step="2"] .plus{transform:translateX(239px)}
      .engraved[data-step="1"] .lace{transform:scale(.91);opacity:.76}
      @media (prefers-reduced-motion:no-preference){
        .engraved .seal,.engraved .plus,.engraved .lace{transition:transform var(--slide),opacity .25s}
        .engraved .maps,.engraved .result{transition:opacity .28s}
        .engraved[data-step="1"] .maps,.engraved[data-step="2"] .result{transition-delay:.36s}
      }
      .scene .plate.panes .story p{font-size:clamp(15px,min(1.2vw,2.1vh),21px);line-height:1.48}
      .plate.panes .dots{display:flex;gap:2px;margin:1.1em 0 .5em -8px}
      .plate.panes .dots button{padding:8px;line-height:0}
      .plate.panes .dots button:before{content:'';display:block;width:7px;height:7px;border-radius:50%;background:#cdbfa9;transition:background .3s}
      .plate.panes .dots .on:before{background:var(--rubric)}
      @media (max-width:900px){.plate.panes{justify-content:flex-start}.plate.panes .story{--height:min(46vw,23svh)}.scene .plate.panes h2{font-size:21px}.plate.panes .dots{margin:.4em 0 .2em -8px}}
      @media (max-width:900px) and (max-height:740px){
        .plate.panes .story{--height:19svh}
        .plate.panes .dots{margin-top:0}
        .scene .plate.panes .story p{font-size:13px;line-height:1.35}
      }
      @media (prefers-reduced-motion:reduce){.plate.panes .story>div,.plate.panes .story>.on{transition:none}}`
    section.append(style)
    const headings=panes.map(p=>p.querySelector('h2'))
    const sizeHeading=()=>story.style.setProperty('--heading',max(...headings.map(h=>h.offsetHeight))+'px')
    const observer=new ResizeObserver(sizeHeading)
    headings.forEach(h=>observer.observe(h))
    let at=-1
    const turn=by=>{const to=Math.max(0,Math.min(2,at+by));if(to!==at)setCover(stops[to])}
    // Sideways swipes, on a touch screen or a trackpad, turn one pane at a time.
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
      const i=p<.2?0:p<.62?1:2;if(i===at)return
      at=i
      art.dataset.step=i
      art.setAttribute('aria-label',descriptions[i])
      panes.forEach((el,k)=>{el.classList.toggle('before',k<i);el.classList.toggle('after',k>i)})
      ;[...dots.children].forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-current',k===i)})
    }}
  }

  // ───────────── Roots and loops: a path from 1 to 4 with b extra loops, and its lift under w ↦ w⁴.
  // The path is u(t) = exp(t(log 4 + 2πib)). Its lift exp(t(log 4 + 2πib)/4) ends at i^b √2.
  figuresByKey.roots=(section,reduce)=>{
    const figure=section.querySelector('.figure'),L={x:150,y:122,s:24},R={x:490,y:122,s:65},root2=2**.5
    const at=(P,x,y)=>[P.x+P.s*x,P.y-P.s*y]
    const axes=P=>`<path class="axis" d="M${P.x-112} ${P.y}h224M${P.x} ${P.y-112}v224"/>`
    const point=(P,x,y,c)=>{const [a,b]=at(P,x,y);return `<circle class="${c}" cx="${a}" cy="${b}" r="3.4"/>`}
    // Labels are typeset with KaTeX. Their anchor is given in the coordinates of the drawing.
    const label=([x,y],dx,dy,tex,c='')=>`<span class="tag ${c}" style="left:${(x+dx)/6.4}%;top:${(y+dy)/2.44}%">${math(tex)}</span>`
    const ends=['\\sqrt2','i\\sqrt2','-\\sqrt2','-i\\sqrt2']
    const plate=document.createElement('figure');plate.className='lift'
    plate.innerHTML=`<div class="drawing"><svg viewBox="0 0 640 244" role="img" aria-label="Left, a path from 1 to 4 that winds around 0. Right, its lift under the fourth power map, which starts at 1 and ends at a fourth root of 4.">
        <defs><marker id="lift-tip" viewBox="0 0 8 8" refX="5.5" refY="4" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M1 1L6.5 4L1 7" fill="none" stroke="currentColor" stroke-width="1.2"/></marker></defs>
        ${axes(L)}${axes(R)}<circle class="guide" cx="${R.x}" cy="${R.y}" r="${R.s*root2}"/>
        <path class="map" d="M350 ${L.y}H290" marker-end="url(#lift-tip)"/>
        <path class="path"/><path class="path"/>
        ${point(L,0,0,'hole')}${point(R,0,0,'hole')}${point(L,1,0,'start')}${point(R,1,0,'start')}
        ${[[1,0],[0,1],[-1,0],[0,-1]].map(([x,y])=>point(R,root2*x,root2*y,'hole')).join('')}
        <circle class="end" r="4"/><circle class="end" r="4"/></svg>
      ${label([320,L.y],0,-15,'w\\mapsto w^4','mid')}
      ${label(at(L,0,0),-10,12,'0','low')}${label(at(L,1,0),0,13,'1','low')}${label(at(L,4,0),11,13,'4','low')}${label([L.x+98,L.y-101],0,0,'u','plane')}
      ${label(at(R,0,0),-10,12,'0','low')}${label(at(R,1,0),-9,13,'1','low')}${label([R.x+98,R.y-101],0,0,'w','plane')}
      ${label(at(R,root2,0),20,-13,ends[0],'root')}${label(at(R,0,root2),22,-10,ends[1],'root')}${label(at(R,-root2,0),-21,14,ends[2],'root')}${label(at(R,0,-root2),27,11,ends[3],'root')}</div>
      <div class="loops" role="group" aria-label="Extra loops around 0"><span>Extra loops</span>${[0,1,2,3,4].map(k=>`<button type="button">${k}</button>`).join('')}</div>
      <figcaption></figcaption>`
    figure.querySelector('canvas').style.display='none';figure.append(plate)
    const style=document.createElement('style')
    style.textContent=`
      .lift{margin:.9em auto .2em;max-width:620px}
      .lift .drawing{position:relative}.lift .drawing>svg{display:block;width:100%;height:auto;overflow:visible;color:var(--ink)}
      .lift .drawing>svg *{vector-effect:non-scaling-stroke}
      .lift .axis{stroke:#17160f30;stroke-width:.8;fill:none}.lift .guide{stroke:#17160f45;stroke-width:.8;stroke-dasharray:2 4;fill:none}
      .lift .map{stroke:currentColor;stroke-width:1;fill:none}
      .lift .path{stroke:var(--rubric);stroke-width:1.6;fill:none;stroke-linejoin:round}
      .lift .hole{fill:var(--paper,#fbf8f0);stroke:var(--ink);stroke-width:1}.lift .start{fill:var(--ink)}.lift .end{fill:var(--rubric)}
      .lift .tag{position:absolute;transform:translate(-50%,-50%);font-size:clamp(11px,1.05vw,15px);line-height:1;white-space:nowrap;color:var(--ink);text-shadow:0 0 3px #faf7f0,0 0 3px #faf7f0,0 0 3px #faf7f0}
      .lift .tag.root{color:#8a8375;transition:color .3s}.lift .tag.root.now{color:var(--rubric)}
      .lift .tag.plane{color:var(--muted)}
      .lift .loops{display:flex;justify-content:center;align-items:baseline;gap:.2em;margin:.5em 0 .35em;font:13px/1.2 var(--sans);color:var(--muted)}
      .lift .loops span{margin-right:.7em}
      .lift .loops button{padding:.2em .55em;color:var(--muted);border-bottom:1px solid transparent;font:inherit;font-variant-numeric:tabular-nums;transition:color .2s,border-color .2s}
      .lift .loops button:hover{color:var(--ink)}.lift .loops .now{color:var(--ink);border-color:var(--rubric)}
      .lift figcaption{display:block;padding:0;font-size:.88em;line-height:1.45;color:#4a463d;text-align:center}
      @media (max-width:900px){.lift .tag{font-size:11px}.lift .tag.low{margin-top:4px}}`
    section.append(style)
    const paths=plate.querySelectorAll('.path'),tips=plate.querySelectorAll('.end'),roots=plate.querySelectorAll('.root'),buttons=plate.querySelectorAll('button'),caption=plate.querySelector('figcaption')
    let goal=1,b=1,from=1,began=0,drawn=null
    const trace=(P,power,b)=>{
      const pts=[...Array(361)].map((_,i)=>{const t=i/360/power,r=4**t,f=turn*b*t;return at(P,r*cos(f),r*sin(f))})
      return [pts.map(p=>p.map(v=>v.toFixed(2)).join(' ')).join('L'),pts.at(-1)]
    }
    const word=['no extra loop','one extra loop','two extra loops','three extra loops','four extra loops']
    const choose=k=>{
      from=b;goal=k;began=performance.now();if(reduce)b=k
      buttons.forEach((e,i)=>{e.classList.toggle('now',i===k);e.setAttribute('aria-pressed',i===k)})
      roots.forEach((e,i)=>e.classList.toggle('now',i===k%4))
      caption.innerHTML=prose(`A path from $1$ to $4$ with ${word[k]}, and its lift for $N=4$, which ends ${k===4?'again ':''}at $${ends[k%4]}$.`)
    }
    buttons.forEach((e,k)=>e.onclick=()=>choose(k));choose(1)
    return {paint(now){
      if(b!==goal){const t=min(1,max(0,(now-began)/800));b=t===1?goal:from+(goal-from)*(t*t*(3-2*t))}
      if(b===drawn)return;drawn=b
      ;[[L,1],[R,4]].forEach(([P,power],i)=>{const [d,end]=trace(P,power,b);paths[i].setAttribute('d','M'+d);tips[i].setAttribute('cx',end[0]);tips[i].setAttribute('cy',end[1])})
    }}
  }
})()
