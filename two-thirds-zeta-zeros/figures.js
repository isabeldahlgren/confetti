// Optional factories keyed by scene key. Keep empty for a text reading.
const figuresByKey = Object.create(null)

;(()=>{
  const {cos,sin,min,max,PI}=Math,turn=2*PI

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

    // Twelve imagined zeros. Each simple zero becomes a unit square and each mirror pair a
    // square of side two. In the last pane the squares fill a frame of area sixteen.
    const U=34,W=58,FX=34,FY=37                        // side of a unit square in panes b and c, corner of the frame
    const row=['z','z','pair','z','z','z','pair','z','z','z']
    const cells=[[0,3],[0,2],[1,3],[1,2],[2,0],[2,1],[3,0],[3,1]],big=[[0,0],[2,2]]
    const gaps=[0,9,20,8,15,11,18,10,19,9],off=[78,53]  // uneven heights, and distances from the line
    let x=58,units=0,pairs=0
    const heights=[241,222,195,165,147,128,100,76,54,31],zeros=[]
    let shapes='',mirrors=''
    row.forEach((kind,i)=>{
      x+=gaps[i]
      const pair=kind==='pair',n=pair?2:1,c=x+n*U/2
      const d=pair?off[pairs]:0,[a,b]=pair?big[pairs++]:cells[units++]
      const h=heights[i]
      const marks=(pair?[-d,d]:[0]).map(y=>{
        zeros.push([h,y])
        return `<circle class="zero" style="--dx:${y}px" r="6.5"/>`
      }).join('')
      if(pair)mirrors+=`<path d="M${320-d} ${h}h${2*d}"/>`
      const r=n*U/2
      shapes+=`<g class="tile ${pair?'stray':'unit'}" style="--point:translate(320px,${h}px);--start:translate(${c}px,153px);--end:translate(${FX+(a+n/2)*W}px,${FY+(b+n/2)*W}px) scale(${W/U});--lag:${i*24}ms">
        ${marks}
        <g class="square">
          <rect x="-${r}" y="-${r}" width="${2*r}" height="${2*r}" fill="url(#${kind}-hatch)" stroke="currentColor"/>
          <text class="num" y="${pair?10:6}">${n*n}</text>
        </g>
      </g>`
      x+=n*U
    })

    // Draw a symmetric family of contours around the illustrative points.
    // The field is the sum of inverse squared distances, not a model of zeta.
    function contours(){
      const levels=[8,11,14,17,20,24,29,35,42,51,62,75,90]
      const paths=levels.map(()=>new Map())
      const sample=y=>Array.from({length:128},(_,i)=>{
        let field=0
        for(const [cx,cy] of zeros)field+=1/((10+2*i-cx)**2+(y-cy)**2)
        return 1/Math.sqrt(field)
      })
      let top=sample(0)
      for(let y=0;y<300;y+=2){
        const bottom=sample(y+2)
        for(let i=0;i<127;i++){
          const a=top[i],b=top[i+1],c=bottom[i+1],d=bottom[i],left=10+2*i
          const lo=min(a,b,c,d),hi=max(a,b,c,d)
          levels.forEach((v,k)=>{
            if(v<=lo||v>hi)return
            const points=[]
            if((a<v)!==(b<v))points.push([left+2*(v-a)/(b-a),y])
            if((b<v)!==(c<v))points.push([left+2,y+2*(v-b)/(c-b)])
            if((c<v)!==(d<v))points.push([left+2*(v-d)/(c-d),y+2])
            if((d<v)!==(a<v))points.push([left,y+2*(v-a)/(d-a)])
            for(let j=0;j<points.length;j+=2){
              const [u,w]=points.slice(j,j+2).map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2))
              if(u===w)continue
              for(const [from,to] of [[u,w],[w,u]]){
                if(!paths[k].has(from))paths[k].set(from,[])
                paths[k].get(from).push(to)
              }
            }
          })
        }
        top=bottom
      }
      // Join the short segments so the fine strokes print without seams.
      return paths.map((edges,i)=>{
        let d=''
        function trace(point){
          d+='M'+point
          while(edges.has(point)){
            const next=edges.get(point).pop(),back=edges.get(next)
            back.splice(back.indexOf(point),1)
            if(!edges.get(point).length)edges.delete(point)
            if(!back.length)edges.delete(next)
            d+='L'+next
            point=next
          }
        }
        for(const [point,links] of edges)if(links.length===1)trace(point)
        for(const point of edges.keys())trace(point)
        return `<path opacity="${.32-.021*i}" d="${d}"/>`
      }).join('')
    }
    const art=document.createElementNS('http://www.w3.org/2000/svg','svg')
    art.setAttribute('viewBox','0 0 640 306')
    art.setAttribute('role','img')
    art.classList.add('engraved')
    art.innerHTML=`
      <defs>
        <pattern id="z-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <path d="M2 0V4" stroke="var(--blue)" stroke-opacity=".42" stroke-width=".8"/>
        </pattern>
        <pattern id="pair-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
          <path d="M2 0V4" stroke="var(--rubric)" stroke-opacity=".55" stroke-width="1"/>
        </pattern>
        <g id="zero-contours">${contours()}</g>
        <pattern id="plane-grid" width="33" height="33" patternUnits="userSpaceOnUse" x="188">
          <path d="M0 33V0H33" fill="none" stroke="var(--blue)" stroke-width="1.3" opacity=".24"/>
        </pattern>
        <linearGradient id="plane-fade">
          <stop stop-color="white" stop-opacity="0"/>
          <stop offset=".24" stop-color="white"/>
          <stop offset=".76" stop-color="white"/>
          <stop offset="1" stop-color="white" stop-opacity="0"/>
        </linearGradient>
        <mask id="plane-edges"><rect width="640" height="306" fill="url(#plane-fade)"/></mask>
      </defs>
      <g class="strip">
        <g mask="url(#plane-edges)">
          <rect x="188" y="10" width="264" height="254" fill="var(--blue)" opacity=".045"/>
          <rect y="10" width="640" height="296" fill="url(#plane-grid)"/>
          <g class="field" transform="translate(320 0) rotate(90)">
            <use href="#zero-contours"/><use href="#zero-contours" transform="scale(1 -1)"/>
          </g>
        </g>
        <g stroke="var(--ink)" stroke-width="1.2" fill="none">
          <path d="M188 299V10m-4 10 4-10 4 10M26 264H615m-10-4 10 4-10 4"/>
          <path d="M452 10V269" opacity=".58"/>
          <path d="M320 10V269" stroke="var(--blue)" stroke-width="1.6"/>
        </g>
        <g font-size="21" fill="var(--ink)">
          <text x="174" y="30" text-anchor="end">Im(<tspan font-style="italic">s</tspan>)</text>
          <text x="611" y="250" text-anchor="end">Re(<tspan font-style="italic">s</tspan>)</text>
          <g text-anchor="middle">
            <text x="174" y="287">0</text>
            <text x="452" y="287">1</text>
            <text x="320" y="284" font-size="16">1</text>
            <path d="M313 287h14" stroke="var(--ink)"/>
            <text x="320" y="302" font-size="16">2</text>
          </g>
        </g>
        <g fill="var(--blue)" font-size="21" font-style="italic">
          <path d="M320 65L375 34H468" fill="none" stroke="var(--blue)" stroke-width=".85"/>
          <text x="478" y="40">Critical line</text>
        </g>
      </g>
      <g class="mirrors">${mirrors}</g>
      ${shapes}
      <rect class="frame" x="${FX-4}" y="${FY-4}" width="${4*W+8}" height="${4*W+8}"/>

      <g class="tally" fill="var(--ink)">
        <text x="327" y="107" font-size="27">8 · 1 + <tspan class="red">2 · 4</tspan> = 16</text>
        <text class="gloss" x="327" y="133">Two pairs fill the budget.</text>
        <text x="327" y="203" font-size="27">6 · 1 + <tspan class="red">3 · 4</tspan> = 18</text>
        <text class="gloss" x="327" y="229">A third pair is too much.</text>
      </g>`
    story.append(art)
    const descriptions=[
      'The complex plane with real part horizontal and imaginary part vertical. Twelve imagined zeros lie in the strip between real parts zero and one. Eight lie on the critical line at real part one half. Four lie off it, in two mirror pairs.',
      'Each of the eight zeros on the line has become a square of area 1 and each mirror pair a square of area 4.',
      'Eight squares of area 1 and two of area 4 exactly fill a frame of area 16. With three pairs the total would be 18.'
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
      .engraved .strip text{paint-order:stroke;stroke:var(--paper);stroke-width:4;stroke-linejoin:round}
      .engraved .field{fill:none;stroke:var(--blue);stroke-width:1;stroke-linejoin:round}
      .engraved .mirrors{stroke:var(--rubric);stroke-width:1.4;stroke-dasharray:3 3}
      .engraved .tile{color:var(--blue);transform:var(--start)}
      .engraved[data-step="0"] .tile{transform:var(--point)}
      .engraved .stray{color:var(--rubric)}
      .engraved .red{fill:var(--rubric)}
      .engraved .zero{fill:currentColor;stroke:var(--paper);stroke-width:2;transform:translateX(var(--dx))}
      .engraved .square{opacity:0;transform:scale(.15)}
      .engraved .num{font-size:18px;fill:currentColor;text-anchor:middle;stroke:var(--paper);stroke-width:5;paint-order:stroke;stroke-linejoin:round}
      .engraved .stray .num{font-size:30px;stroke-width:8}
      .engraved:not([data-step="0"]) .zero{transform:translateX(0);opacity:0}
      .engraved:not([data-step="0"]) .square{opacity:1;transform:scale(1)}
      .engraved[data-step="2"] .tile{transform:var(--end)}
      .engraved .gloss{font:italic 18px var(--serif);fill:var(--muted)}
      .engraved .frame{fill:none;stroke:var(--ink);stroke-width:1;opacity:0}
      .engraved .tally{opacity:0}
      .engraved:not([data-step="0"]) :is(.strip,.mirrors){opacity:0}
      .engraved[data-step="2"] :is(.frame,.tally){opacity:1}
      @keyframes reveal-field{from{opacity:0}to{opacity:1}}
      @keyframes reflect-zero{from{transform:translateX(0)}to{transform:translateX(var(--dx))}}
      @media (prefers-reduced-motion:no-preference){
        .engraved.opening .field,.engraved.opening .mirrors{animation:reveal-field .95s .32s backwards}
        .engraved.opening .stray .zero{animation:reflect-zero .85s cubic-bezier(.32,0,.16,1) var(--lag) backwards}
        .engraved .tile{transition:transform var(--slide) var(--lag)}
        .engraved .zero{transition:transform .55s var(--lag),opacity .25s calc(.28s + var(--lag))}
        .engraved .square{transition:transform .55s calc(.25s + var(--lag)),opacity .26s calc(.25s + var(--lag))}
        .engraved[data-step="0"] .square{transition-delay:var(--lag)}
        .engraved[data-step="0"] .zero{transition-delay:calc(.23s + var(--lag))}
        .engraved :is(.strip,.mirrors,.frame,.tally){transition:opacity .28s}
        .engraved[data-step="0"] :is(.strip,.mirrors),.engraved[data-step="2"] :is(.frame,.tally){transition:opacity .52s .55s}
      }
      @media (max-width:900px){.engraved .gloss{font-size:19px}.scene .abstract p{max-height:24svh}.scene .plate.panes .story p{font-size:14.5px;line-height:1.42}}
      .scene .plate.panes .story p{font-size:clamp(15px,min(1.2vw,2.1vh),21px);line-height:1.48}
      .plate.panes .dots{display:flex;gap:2px;margin:1.1em 0 .5em -8px}
      .plate.panes .dots button{padding:8px;line-height:0}
      .plate.panes .dots button:before{content:'';display:block;width:7px;height:7px;border-radius:50%;background:#cdbfa9;transition:background .3s}
      .plate.panes .dots .on:before{background:var(--rubric)}
      @media (max-width:900px){.plate.panes{justify-content:flex-start}.plate.panes .story{--height:min(46vw,23svh)}.scene .plate.panes h2{font-size:21px}.plate.panes .dots{margin:.4em 0 .2em -8px}.scene .plate.panes .story p{font-size:14.5px;line-height:1.42}}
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
      art.classList.toggle('opening',at===-1&&i===0)
      at=i
      art.dataset.step=i
      art.setAttribute('aria-label',descriptions[i])
      panes.forEach((el,k)=>{el.classList.toggle('before',k<i);el.classList.toggle('after',k>i)})
      ;[...dots.children].forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-current',k===i)})
    }}
  }

  // ───────────── The parabola x² with its tangents at 1 and 2, the two inequalities behind Lemma 3.2.
  figuresByKey.tangents=section=>{
    const figure=section.querySelector('.figure'),H=274,X=x=>150+128*x,Y=y=>196-25*y
    const curve=(f,a,b)=>'M'+Array.from({length:81},(_,i)=>{const x=a+(b-a)*i/80;return X(x).toFixed(1)+' '+Y(f(x)).toFixed(1)}).join('L')
    const tag=(x,y,dx,dy,tex,c='')=>`<span class="tag ${c}" style="left:${(X(x)+dx)/6.4}%;top:${(Y(y)+dy)/H*100}%">${math(tex)}</span>`
    const plate=document.createElement('figure');plate.className='tangent'
    plate.innerHTML=`<div class="drawing"><svg viewBox="0 0 640 ${H}" role="img" aria-label="The parabola x squared with its tangent line 2x minus 1 at x equal to 1 and its tangent line 4x minus 4 at x equal to 2. Both lines lie below the parabola.">
        <path class="axis" d="M${X(-.75)} ${Y(0)}H${X(3.25)}M${X(0)} ${Y(-1.4)}V${Y(7.4)}"/>
        <path class="guide" d="M${X(1)} ${Y(0)}V${Y(1)}M${X(2)} ${Y(0)}V${Y(4)}"/>
        <path class="line" d="M${X(-.2)} ${Y(-1.4)}L${X(3)} ${Y(5)}"/><path class="line steep" d="M${X(.5)} ${Y(-2)}L${X(2.8)} ${Y(7.2)}"/>
        <path class="curve" d="${curve(x=>x*x,-.75,2.7)}"/>
        <circle class="touch" cx="${X(1)}" cy="${Y(1)}" r="4"/><circle class="touch" cx="${X(2)}" cy="${Y(4)}" r="4"/></svg>
      ${tag(2.6,6.76,-26,-2,'x^2')}${tag(3,5,50,0,'2x-1','shallow')}${tag(.5,-2,57,3,'4x-4','steep')}${tag(1,0,0,16,'1')}${tag(2,0,0,16,'2')}${tag(3.25,0,17,0,'x')}</div>
      <figcaption>Both lines stay below the parabola. They touch it at the eigenvalues of a simple and of a double zero.</figcaption>`
    figure.querySelector('canvas').style.display='none';figure.append(plate)
    const style=document.createElement('style')
    style.textContent=`
      .tangent{margin:.6em auto .2em;max-width:28em}
      .tangent .drawing{position:relative}.tangent svg{display:block;width:100%;height:auto;overflow:visible}
      .tangent svg *{vector-effect:non-scaling-stroke;fill:none}
      .tangent .axis{stroke:#17160f40;stroke-width:.8}.tangent .guide{stroke:#17160f45;stroke-width:.8;stroke-dasharray:2 4}
      .tangent .line{stroke:var(--blue);stroke-width:1.15}.tangent .line.steep{stroke:var(--rubric)}.tangent .curve{stroke:var(--ink);stroke-width:1.7}
      .tangent svg .touch{fill:var(--blue)}.tangent svg .touch:last-child{fill:var(--rubric)}
      .tangent .tag{position:absolute;transform:translate(-50%,-50%);font-size:clamp(12px,1.05vw,15px);line-height:1;white-space:nowrap;color:var(--ink)}
      .tangent .tag.shallow{color:var(--blue)}.tangent .tag.steep{color:var(--rubric)}
      .tangent figcaption{display:block;padding:0;margin-top:.5em;font-size:.88em;line-height:1.45;color:#4a463d;text-align:center}`
    section.append(style)
    return {}
  }
  // Room for the outermost arrows of the Dependencies graph, which run just left of the first column.
  const room=document.createElement('style');room.textContent='.gscroll{padding:0 34px}';document.head.append(room)
})()
