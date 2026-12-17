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
    span.gap{display:block;height:.6em}
    /* One size and one measure for running text. Statements and displays carry the rhythm of the page. */
    .scene:not(.cover)>:is(.equation,.figure){width:100%;max-width:calc(36*clamp(16px,min(1.18vw,2.05vh),21px))}
    .scene:not(.cover)>.text,.scene:not(.cover)>.answer{max-width:36em;font-size:1em;line-height:1.5;color:#24211b;text-wrap:pretty;hanging-punctuation:first}
    .scene:not(.cover)>.answer{margin-top:.75em}.scene:not(.cover)>.answer:first-child{margin-top:0}
    .answer>p{margin:0}.answer>p+p{margin-top:.6em}
    .answer .statement{max-width:none;margin:.95em 0;padding:.1em 0 .1em 1.15em;border-left:2px solid var(--rubric);font-size:1.06em;line-height:1.46}
    .answer>.statement:first-child{margin-top:.15em}
    .answer .statement p{margin:0}.statement b.lead{font-weight:bold}.statement .name{font-style:normal;color:#5b5549}.statement .name .term{text-decoration:none}
    .answer .refs{font-style:normal}
    .show{margin:.65em 0;font-size:1.1em;font-style:normal}.show .calc{margin:0;font-size:1em}.show .katex-display{margin:0;padding:.1em 0;overflow-x:auto;overflow-y:hidden}
    .statement .show{margin:.5em 0 .1em}
    .qed{float:right;font-size:.85em}`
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
  // The path is u(t) = exp(t(log 4 + 2πib)). For integer b its lift exp(t(log 4 + 2πib)/4) ends at i^b √2.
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
      <div class="loops">
        <label for="lift-turns">Turns <output for="lift-turns">1.00</output></label>
        <div class="scale">
          <input id="lift-turns" type="range" min="0" max="4" step="0.01" value="1" aria-label="Turns around zero">
          <div class="ticks">${[0,1,2,3,4].map(k=>`<button type="button" aria-label="${k} ${k===1?'turn':'turns'}">${k}</button>`).join('')}</div>
        </div>
      </div>
      <figcaption></figcaption>`
    figure.querySelector('canvas').style.display='none';figure.append(plate)
    const style=document.createElement('style')
    style.textContent=`
      @media (min-width:901px){.scene:has(.lift){padding-block:2vh}}
      .lift{margin:1.85em auto 1.2em;max-width:560px}
      .lift .drawing{position:relative}.lift .drawing>svg{display:block;width:100%;height:auto;overflow:visible;color:var(--ink)}
      .lift .drawing>svg *{vector-effect:non-scaling-stroke}
      .lift .axis{stroke:#17160f30;stroke-width:.8;fill:none}.lift .guide{stroke:#17160f45;stroke-width:.8;stroke-dasharray:2 4;fill:none}
      .lift .map{stroke:currentColor;stroke-width:1;fill:none}
      .lift .path{stroke:var(--rubric);stroke-width:1.6;fill:none;stroke-linejoin:round}
      .lift .hole{fill:var(--paper,#fbf8f0);stroke:var(--ink);stroke-width:1}.lift .start{fill:var(--ink)}.lift .end{fill:var(--rubric)}
      .lift .tag{position:absolute;transform:translate(-50%,-50%);font-size:clamp(11px,1.05vw,15px);line-height:1;white-space:nowrap;color:var(--ink);text-shadow:0 0 3px #faf7f0,0 0 3px #faf7f0,0 0 3px #faf7f0}
      .lift .tag.root{color:#8a8375;transition:color .3s}.lift .tag.root.now{color:var(--rubric)}
      .lift .tag.plane{color:var(--muted)}
      .lift .loops{display:flex;justify-content:center;gap:18px;margin:.95em auto .55em;font:13px/1 var(--sans);color:var(--muted);font-variant-numeric:tabular-nums}
      .lift .loops label{line-height:32px}
      .lift output{margin-left:.3em;color:var(--ink)}
      .lift .scale{width:min(60%,260px);position:relative}
      .lift .scale:before{content:'';position:absolute;top:15px;inset-inline:6px;height:2px;background:linear-gradient(to right,var(--rubric) var(--fill),#c7bead var(--fill))}
      .lift input{position:relative;display:block;appearance:none;width:100%;height:32px;margin:0;background:transparent;cursor:pointer;touch-action:pan-y}
      .lift input::-webkit-slider-thumb{appearance:none;width:12px;height:12px;border-radius:50%;background:var(--rubric);box-shadow:0 0 0 2px var(--paper)}
      .lift input::-moz-range-thumb{width:12px;height:12px;border:0;border-radius:50%;background:var(--rubric);box-shadow:0 0 0 2px var(--paper)}
      .lift input:focus-visible{outline:1px dotted var(--rubric)}
      .lift .ticks{display:flex;justify-content:space-between;margin:-6px -10px 0}
      .lift .ticks button{position:relative;width:32px;height:26px;color:inherit;font:inherit}
      .lift .ticks button:before{content:'';position:absolute;left:50%;top:-4px;height:4px;border-left:1px solid #afa695}
      .lift .ticks button:hover,.lift .ticks .now{color:var(--rubric)}
      .lift figcaption{display:block;padding:0;font-size:.88em;line-height:1.45;color:#4a463d;text-align:center}
      @media (max-width:900px){.lift .tag{font-size:11px}.lift .tag.low{margin-top:4px}}`
    section.append(style)
    const paths=plate.querySelectorAll('.path'),tips=plate.querySelectorAll('.end'),roots=plate.querySelectorAll('.root'),buttons=plate.querySelectorAll('button'),caption=plate.querySelector('figcaption')
    const slider=plate.querySelector('input'),value=plate.querySelector('output')
    const diagram=plate.querySelector('svg'),description=diagram.getAttribute('aria-label')
    let drawn=null
    const trace=(P,power,b)=>{
      const pts=[...Array(361)].map((_,i)=>{const t=i/360/power,r=4**t,f=turn*b*t;return at(P,r*cos(f),r*sin(f))})
      return [pts.map(p=>p.map(v=>v.toFixed(2)).join(' ')).join('L'),pts.at(-1)]
    }
    const between='One full turn on the left gives a quarter turn on the right.'
    const captions=[0,1,2,3,4].map(k=>prose(`The path ends at $4$ and its lift ends ${k===4?'again ':''}at $${ends[k%4]}$.`))
    buttons.forEach((button,k)=>button.onclick=()=>{slider.value=k})
    return {paint(){
      const b=slider.valueAsNumber
      if(b===drawn)return
      if(drawn===null||Number.isInteger(drawn)||Number.isInteger(b)){
        buttons.forEach((e,i)=>e.classList.toggle('now',i===b))
        roots.forEach((e,i)=>e.classList.toggle('now',i===b%4))
        caption.innerHTML=captions[b]??between
        diagram.setAttribute('aria-label',Number.isInteger(b)?description:between)
      }
      drawn=b
      value.value=b.toFixed(2)
      slider.parentElement.style.setProperty('--fill',25*b+'%')
      ;[[L,1],[R,4]].forEach(([P,power],i)=>{const [d,end]=trace(P,power,b);paths[i].setAttribute('d','M'+d);tips[i].setAttribute('cx',end[0]);tips[i].setAttribute('cy',end[1])})
    }}
  }

  // ───────────── Line drawings in space, for the two pictures below.
  // Orthographic view from azimuth `turned` and height `lift`. Returns screen x, y and the distance from the viewer.
  const camera=(turned,lift,scale,ox,oy)=>([x,y,z])=>{
    const a=x*cos(turned)-y*sin(turned),b=x*sin(turned)+y*cos(turned)
    return [ox+scale*a,oy-scale*(z*cos(lift)+b*sin(lift)),b*cos(lift)-z*sin(lift)]
  }
  const line=pts=>'M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')
  const mix=(a,b,t)=>'rgb('+a.map((v,i)=>round(v+(b[i]-v)*t)).join()+')'
  function drawing(section,key,w,h,svg,tags,caption,describe){
    const figure=section.querySelector('.figure'),plate=document.createElement('figure')
    plate.className='space '+key
    plate.innerHTML=`<div class="drawing"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${describe}">${svg}</svg>${
      tags.map(([x,y,tex,c=''])=>`<span class="tag ${c}" style="left:${100*x/w}%;top:${100*y/h}%">${math(tex)}</span>`).join('')}</div><figcaption>${prose(caption)}</figcaption>`
    figure.querySelector('canvas').style.display='none';figure.append(plate)
    const style=document.createElement('style')
    style.textContent=`
      .space{margin:.5em auto .3em}.space .drawing{position:relative;margin:auto}
      .space svg{display:block;width:100%;height:auto;overflow:visible;color:var(--ink)}.space svg *{vector-effect:non-scaling-stroke}
      .space .tag{position:absolute;transform:translate(-50%,-50%);font-size:clamp(12px,1.1vw,16px);line-height:1;white-space:nowrap;color:var(--ink);text-shadow:0 0 3px #faf7f0,0 0 3px #faf7f0,0 0 4px #faf7f0}
      .space .red{color:var(--rubric)}.space .beside{transform:translate(0,-50%)}.space .blue{color:var(--blue)}.space .quiet{color:var(--muted)}
      .space figcaption{display:block;padding:0;margin-top:.5em;font-size:.88em;line-height:1.45;color:#4a463d;text-align:center}
      @media (min-width:901px){.scene:has(.space){padding-block:2vh}}`
    section.append(style)
    return plate
  }

  // ───────────── What the exponential forgets: the graph of Im log u over the punctured plane.
  // A path runs from 1 to y and then twice around 0. Below it closes up, above it climbs by 2π each time.
  figuresByKey.loops=(section,reduce)=>{
    const R=1.75,hole=.14,rise=.118,floor=-1.2,first=-.07*turn,last=2.34*turn
    const turned=-2.62,see=camera(turned,.4,76,320,168)
    const arg=.52*PI,ry=1.4
    const on=(r,f)=>[r*cos(f),r*sin(f),rise*f]
    const items=[]                              // [distance, markup]
    // The surface, as a mesh of small pieces shaded by the direction they face.
    const NF=40,rings=[hole,.5,.9,1.3,R]
    for(let i=0;i<(last-first)/turn*NF;i++)for(let k=0;k<rings.length-1;k++){
      const f0=first+i*turn/NF,f1=f0+turn/NF,c=[on(rings[k],f0),on(rings[k+1],f0),on(rings[k+1],f1),on(rings[k],f1)].map(see)
      const face=.5+.5*cos(f0+turn/NF/2+turned-.6),tone=mix([251,248,242],[222,212,193],face)
      const edge=k===rings.length-2?`<path d="${line([c[1],c[2]])}" stroke="#4a463d" stroke-width="1"/>`:''
      const spoke=i%5===0?`<path d="${line([c[0],c[1]])}" stroke="#b9ae9a" stroke-width=".6"/>`:''
      items.push([c.reduce((s,p)=>s+p[2],0)/4,`<path d="${line(c)}Z" fill="${tone}" stroke="${tone}" stroke-width=".6"/><path d="${line([c[0],c[3]])}" stroke="#cfc5b2" stroke-width=".6"/>${spoke}${edge}`])
    }
    // The path: first to y, then twice around at the same distance.
    const stop=arg+2*turn,M=300,where=t=>{const f=stop*t;return [f<arg?1+(ry-1)*f/arg:ry,f]}
    for(let i=0;i<M;i++){
      const a=see(on(...where(i/M))),b=see(on(...where((i+1)/M)))
      items.push([(a[2]+b[2])/2-.4,`<path class="step" data-t="${(i+1)/M}" d="${line([a,b])}" stroke="${red}" stroke-width="2" stroke-linecap="round"/>`])
    }
    items.sort((a,b)=>b[0]-a[0])
    const flat=(r,f)=>see([r*cos(f),r*sin(f),floor]),ring=(r,n=120)=>line([...Array(n+1)].map((_,i)=>flat(r,i*turn/n)))
    const shadow=line([...Array(M+1)].map((_,i)=>flat(...where(min(1,i/M*(arg+turn)/stop)))))
    const Y=k=>see(on(ry,arg+k*turn)),y=flat(ry,arg),one=flat(1,0),up=see(on(1,0)),O=flat(0,0)
    const side=484,dot=(p,c,r=3.4)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${c}"/>`
    const svg=`<g fill="none">
      <path d="${ring(R)}Z" fill="#f5f0e5" stroke="#a89e8b" stroke-width=".9"/>
      ${[.5,.9,1.3].map(r=>`<path d="${ring(r)}" stroke="#ddd4c3" stroke-width=".6"/>`).join('')}
      <path class="shadow" d="${shadow}" stroke="${red}" stroke-width="1.6" pathLength="1" style="vector-effect:none"/>
      <circle cx="${O[0]}" cy="${O[1]}" r="3.2" fill="${paper}" stroke="${ink}"/>${dot(one,ink)}${dot(y,ink)}
      ${items.map(i=>i[1]).join('')}
      <path d="${line([y,Y(2)])}" stroke="#36495f" stroke-width=".9" stroke-dasharray="2 3"/>
      ${dot(up,ink)}</g>${[0,1,2].map(k=>`<g class="over" data-t="${(arg+k*turn)/stop}"><path d="M${Y(k)[0]} ${Y(k)[1]}H${side-8}" stroke="${red}" stroke-width=".7" opacity=".55"/>${dot(Y(k),red,3.8)}</g>`).join('')}`
    const tags=[[y[0]+13,y[1]+9,'y'],[one[0]+2,one[1]+14,'1'],[O[0]-11,O[1]+5,'0'],
      [side,Y(0)[1],'z','red beside'],[side,Y(1)[1],'z+\\theta','red beside'],[side,Y(2)[1],'z+2\\theta','red beside']]
    const plate=drawing(section,'helix',640,312,svg,tags,'The logarithms of $y$ are stacked above it. A loop closes up below and climbs by $\\theta$ above.',
      'A spiral staircase over the punctured plane. Below, a red path runs from 1 to y and around 0. Above, its lift climbs from z to z plus theta to z plus two theta.')
    const steps=[...plate.querySelectorAll('.step,.over')].map(el=>[+el.dataset.t,el]),under=plate.querySelector('.shadow')
    const labels=[...plate.querySelectorAll('.tag.red')].map((el,k)=>[(arg+k*turn)/stop,el])
    let began=null,drawn=-1
    const show=t=>{
      if(t===drawn)return;drawn=t
      for(const [at,el] of steps)el.style.opacity=at<=t+1e-9?1:0
      for(const [at,el] of labels)el.style.opacity=at<=t+1e-9?1:0
      const below=min(1,t*stop/(arg+turn))
      under.style.strokeDasharray='1 1';under.style.strokeDashoffset=1-below
    }
    show(1)
    return {activate(){began=reduce?null:performance.now()+500;if(!reduce)show(0)},paint(now){
      if(began===null)return
      const s=max(0,min(1,(now-began)/5200));show(s*s*(3-2*s));if(s===1)began=null
    }}
  }

  // ───────────── Two inclusions: the sheet in the group, the group in the image. The image is drawn as the
  // surface z = xy/5 - 2y²/5, which contains the straight line y = 0 that stands for H.
  figuresByKey.sandwich=section=>{
    const right=camera(.42,.72,74,482,112),left=camera(.5,.8,64,142,106)
    const saddle=(x,y)=>[x,y,.2*x*y-.4*y*y],dome=(x,y)=>[x,y,.5-.16*(x*x+y*y)-.06*x]
    const steps=(a,b,n=24)=>[...Array(n+1)].map((_,i)=>a+(b-a)*i/n)
    const mesh=(see,f,ax,ay)=>{
      const rim=[...steps(-ax,ax).map(x=>f(x,-ay)),...steps(-ay,ay).map(y=>f(ax,y)),...steps(ax,-ax).map(x=>f(x,ay)),...steps(ay,-ay).map(y=>f(-ax,y))].map(see)
      let d='';for(const x of steps(-ax,ax,10).slice(1,-1))d+=line(steps(-ay,ay).map(y=>see(f(x,y))));for(const y of steps(-ay,ay,8).slice(1,-1))d+=line(steps(-ax,ax).map(x=>see(f(x,y))))
      return `<path d="${line(rim)}Z" fill="#f3ede0"/><path d="${d}" stroke="#d3c9b6" stroke-width=".6"/><path d="${line(rim)}Z" stroke="#6d665a" stroke-width=".9"/>`
    }
    const arc=x=>[x,.12+.5*x*x-.1*x],S=steps(-.75,.7).map(x=>left(dome(...arc(x)))),p=left(dome(...arc(0))),x0=left(dome(.16,-.2))
    const H=[right(saddle(-1.35,0)),right(saddle(1.35,0))],T=[right(saddle(-.5,0)),right(saddle(.55,0))],I=right(saddle(0,0))
    const dot=(q,c)=>`<circle cx="${q[0]}" cy="${q[1]}" r="3.4" fill="${c}"/>`
    const svg=`<defs><marker id="space-tip" viewBox="0 0 8 8" refX="5.5" refY="4" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M1 1L6.5 4L1 7" fill="none" stroke="currentColor" stroke-width="1.2"/></marker></defs><g fill="none">
      ${mesh(left,dome,1.25,1.05)}${mesh(right,saddle,1.35,1.05)}
      <path d="${line(S)}" stroke="${red}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="${line(H)}" stroke="#36495f" stroke-width="1.5"/><path d="${line(T)}" stroke="${red}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M268 104H332" stroke="currentColor" marker-end="url(#space-tip)"/>
      ${dot(p,red)}${dot(x0,ink)}${dot(I,red)}</g>`
    drawing(section,'trap',640,224,svg,[
      [300,88,'\\Phi_p'],[p[0]-4,p[1]-13,'p','red'],[x0[0]+12,x0[1]+6,'x'],[S[0][0]-13,S[0][1]-2,'S','red'],[left(dome(-1.25,-1.05))[0]+2,left(dome(-1.25,-1.05))[1]+14,'W','quiet'],
      [I[0]+2,I[1]+16,'(1,0)'],[T[1][0]+6,T[1][1]-17,'\\Phi_p(S)','red'],[H[1][0]+14,H[1][1],'H','blue'],[right(saddle(-1.35,-1.05))[0]+2,right(saddle(-1.35,-1.05))[1]+14,'Y_p','quiet']
    ],'The map $\\Phi_p$ takes $p$ to the identity $(1,0)$. Here $H$ is drawn as a line.',
    'Left, a surface W with the point x and, close to it, a short red curve S through p. Right, the image surface contains a straight line H through the identity, and the image of S is a red piece of that line.')
    return {}
  }
})()
