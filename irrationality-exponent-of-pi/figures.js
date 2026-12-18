// Optional factories keyed by scene key. Keep empty for a text reading.
const figuresByKey = Object.create(null)

// ───────────── Figures for “The irrationality exponent of π is 2”.
// cover: the path to π in the Farey tessellation.
// curve:   the Taylor polynomials of log(1+t) follow X = log Y to finite order only.
;(()=>{
  const {log,abs,min,max}=Math
  const NS='http://www.w3.org/2000/svg'

  // ───────────── Prelude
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

    // Wrap the real line around the disk, fixing π at the top. Decreasing
    // the scale magnifies a neighbourhood of π without changing adjacency.
    const art=document.createElementNS(NS,'svg')
    art.setAttribute('viewBox','0 0 660 462')
    art.setAttribute('role','img')
    art.classList.add('engraved')
    story.append(art)
    const descriptions=[
      'In the Farey diagram the red triangle joins 3, 4 and their mediant 7/2. The orange triangles lead toward π at the top.',
      'A closer view of the same path. The mediant of 333/106 and 22/7 is 355/113, just to the right of π.',
      'Farther along the path, 103993/33102 and 104348/33215 bracket π. Their mediant is 208341/66317.'
    ]
    const scales=[.36,.00016,5e-10].map(log)
    const labels=[
      [[3,1],[4,1],[7,2],[10,3],[13,4],[16,5],[19,6],[22,7],[8,3],[11,4],[14,5],[17,6],[20,7],[23,7],[25,8]],
      [[333,106],[22,7],[355,113],[688,219],[1043,332],[1398,445],[1753,558],[311,99],[377,120]],
      [[103993,33102],[104348,33215],[208341,66317],[355,113],[312689,99532],[103638,32989],[104703,33328]]
    ]
    const R=193
    const render=(zoom,stage,opacity)=>{
      const scale=Math.exp(zoom)
      const point=(p,q)=>{
        const angle=2*Math.atan2(p-Math.PI*q,scale*q)
        return {p,q,angle,x:R*Math.sin(angle),y:-R*Math.cos(angle)}
      }
      const coord=a=>a.x.toFixed(2)+' '+a.y.toFixed(2)
      // The circular arc orthogonal to the boundary is a hyperbolic line.
      const arc=(a,b)=>{
        const k=Math.tan((b.angle-a.angle)/2),r=abs(R*k).toFixed(2)
        return abs(k)>1000?'L'+coord(b):'A'+r+' '+r+' 0 0 '+(k<0?1:0)+' '+coord(b)
      }
      const colors=['#112e46','#17465a','#216073','#307a86','#54989b','#80b3ab','#a7cbbd','#d3ded0','#ffd694','#f7a350','#e4703d','#ab301c']
      const focus=labels[stage][2]
      const paths=colors.map(()=>''),fine=colors.map(()=>''),narrow=colors.map(()=>'')
      const cell=(a,b,c,hot)=>{
        const size=max(Math.hypot(a.x-b.x,a.y-b.y),Math.hypot(a.x-c.x,a.y-c.y),Math.hypot(b.x-c.x,b.y-c.y))
        const selected=hot&&b.p===focus[0]&&b.q===focus[1]
        const j=selected?11:hot?(size>260?10:size>90?9:8):max(0,min(7,Math.floor(Math.log2(370/size))))
        // At the tip of a fan, hundreds of edges can share a pixel.
        const width=R*min(abs(a.angle-b.angle),abs(c.angle-b.angle))
        const batch=width<.8?fine:width<4?narrow:paths
        batch[j]+='M'+coord(a)+arc(a,b)+arc(b,c)+arc(c,a)+'Z'
      }
      const left=point(3,1),right=point(4,1),inf=point(1,0)
      cell(left,right,inf,false)
      const pending=[[point(-1,0),left,false],[left,right,true],[right,inf,false]]
      while(pending.length){
        const [a,b,hot]=pending.pop()
        if((b.angle-a.angle)*R<5)continue
        let m=point(a.p+b.p,a.q+b.q)
        // Adjacent triangles in a narrow fan share one endpoint. Batch
        // mediants (p+kP)/(q+kQ) while their other ends share a pixel.
        const [near,far]=m.angle-a.angle<b.angle-m.angle?[a,b]:[b,a]
        for(let k=2;R*abs(m.angle-near.angle)<.65&&k<=65536;k*=2){
          const next=point(near.p+k*far.p,near.q+k*far.q)
          if(R*abs(next.angle-near.angle)>.75||next.angle*near.angle<=0)break
          m=next
        }
        cell(a,m,b,hot)
        if((m.angle-a.angle)*R>=5)pending.push([a,m,hot&&m.angle>0])
        if((b.angle-m.angle)*R>=5)pending.push([m,b,hot&&m.angle<0])
      }
      const tags=[],boxes=[]
      const label=([p,q],i)=>{
        const pt=point(p,q),x=pt.x/R,y=pt.y/R
        const w=12*max(String(p).length,String(q).length)+4,h=q===1?25:44
        let u=x*(R+15+w/2),v=y*(R+10+h/2)
        if(stage===1&&i===1){u=112;v=188}
        if(stage===1&&i===2){u=94;v=-199}
        if(stage===2&&i===2){u=-118;v=-198}
        if(i<3){
          const endX=u-Math.sign(u)*(w/2+4)
          if(abs(u-pt.x)>w/2+22)tags.push(`<path d="M${pt.x} ${pt.y}L${endX} ${v}" stroke="#aa5037" fill="none"/>`)
          tags.push(`<circle cx="${pt.x}" cy="${pt.y}" r="4.3" stroke="var(--paper)" stroke-width="1.5" fill="#ab301c"/>`)
        }
        if(abs(v)+h/2>223||abs(u)<32&&v<0||boxes.some(([X,Y,W,H])=>abs(u-X)<(W+w)/2+7&&abs(v-Y)<(H+h)/2+5))return
        boxes.push([u,v,w,h])
        tags.push(`<g transform="translate(${u} ${v})" class="${i===2?'target':i<2?'primary':'minor'}">`+
          (q===1?`<text y="7">${p}</text>`:`<text y="-4">${p}</text><path d="M${-w/2} 1h${w}" stroke="currentColor"/><text y="20">${q}</text>`)+'</g>')
      }
      labels[stage].forEach(label)
      art.innerHTML=`<g transform="translate(330 237)">
        <circle r="${R}" fill="#b9d1c8"/>
        ${fine.map((d,i)=>d?'<path d="'+d+'" stroke="'+colors[i]+'" stroke-width=".4" fill="'+colors[i]+'"/>':'').join('')}
        <g class="tiles" stroke-width=".45" stroke-opacity=".43">${narrow.map((d,i)=>d?'<path d="'+d+'" fill="'+colors[i]+'"/>':'').join('')}</g>
        <g class="tiles">${paths.map((d,i)=>'<path d="'+d+'" stroke-width="'+(i<3 ? 1.1 : i<6 ? .65 : i<8 ? .35 : 1)+'" fill="'+colors[i]+'"/> ').join('')}</g>
        <circle r="${R}" stroke="#315361" stroke-width=".8" fill="none"/>
        <path d="M0 -216V-193" stroke="var(--rubric)" stroke-width="1.5"/>
        <text class="pi" y="-219">π</text>
        <g opacity="${opacity}">${tags.join('')}</g>
      </g>`
    }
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
      .plate.panes .story{--height:clamp(205px,min(34vw,54svh),620px)}
      .plate.panes .story>div{display:grid;grid-template-rows:var(--heading,auto) var(--height) auto;align-content:start}
      .plate.panes .story p{grid-row:3}
      .plate.panes .engraved{grid-area:1/1;align-self:start;width:100%;height:var(--height);margin-top:var(--heading);box-sizing:border-box;padding:1.6vh 0;pointer-events:none;font-family:KaTeX_Main,serif;overflow:visible}
      .engraved .tiles{stroke:var(--paper);stroke-linejoin:round}
      .scene .plate.panes .engraved text{font-size:20px;text-anchor:middle;fill:currentColor}
      .scene .plate.panes .engraved .pi{font:italic 26px KaTeX_Math;fill:var(--rubric)}
      .engraved .minor{color:var(--muted)}
      .engraved .primary{color:var(--ink)}.engraved .target{color:var(--rubric)}
      .scene .plate.panes .story p{font-size:clamp(15px,min(1.2vw,2.1vh),21px);line-height:1.48}
      .plate.panes .dots{display:flex;gap:2px;margin:1.1em 0 .5em -8px}
      .plate.panes .dots button{padding:8px;line-height:0}
      .plate.panes .dots button:before{content:'';display:block;width:7px;height:7px;border-radius:50%;background:#cdbfa9;transition:background .3s}
      .plate.panes .dots .on:before{background:var(--rubric)}
      @media(prefers-reduced-motion:reduce){.plate.panes .dots button:before{transition:none}}
      @media (max-width:900px){.plate.panes{justify-content:flex-start}.plate.panes .story{--height:min(63vw,32svh)}.scene .plate.panes h2{font-size:21px}.plate.panes .dots{margin:.4em 0 .2em -8px}}
      @media (max-width:900px) and (max-height:740px){
        .plate.panes .story{--height:min(58vw,26svh)}
        .plate.panes .dots{margin-top:0}
        .scene .plate.panes .story p{font-size:13px;line-height:1.35}
      }
      @media (prefers-reduced-motion:reduce){.plate.panes .story>div,.plate.panes .story>.on{transition:none}}`
    section.append(style)
    const headings=panes.map(p=>p.querySelector('h2'))
    const sizeHeading=()=>story.style.setProperty('--heading',max(...headings.map(h=>h.offsetHeight))+'px')
    const observer=new ResizeObserver(sizeHeading)
    headings.forEach(h=>observer.observe(h))
    let zoom=scales[0],from,started
    let at=-1
    const turn=by=>{const to=max(0,min(2,at+by));if(to!==at)setCover(stops[to])}
    let down=null,calm=0
    plate.style.touchAction='pan-y'
    plate.addEventListener('touchstart',e=>{down=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true})
    plate.addEventListener('touchend',e=>{
      if(!down)return
      const dx=e.changedTouches[0].clientX-down[0],dy=e.changedTouches[0].clientY-down[1];down=null
      if(abs(dx)>40&&abs(dx)>1.5*abs(dy)){e.stopPropagation();turn(dx<0?1:-1)}
    },{passive:true})
    plate.addEventListener('wheel',e=>{
      if(abs(e.deltaX)<=abs(e.deltaY))return
      e.preventDefault();e.stopPropagation()
      const now=performance.now(),fresh=now-calm>180;calm=now
      if(fresh)turn(e.deltaX>0?1:-1)
    },{passive:false})
    return {paint(now,p){
      const i=p<.2?0:p<.62?1:2
      if(i!==at){
        from=zoom
        started=reduce||at<0?now-2200:now
        at=i
        art.dataset.step=i
        art.setAttribute('aria-label',descriptions[i])
        panes.forEach((el,k)=>{el.classList.toggle('before',k<i);el.classList.toggle('after',k>i)})
        ;[...dots.children].forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-current',k===i)})
      }
      if(started===null)return
      const t=min(1,(now-started)/2200),u=t*t*(3-2*t)
      zoom=from*(1-u)+scales[i]*u
      render(zoom,i,max(0,1-8*(1-t)))
      if(t===1)started=null
    }}
  }

  // Shared look for the two figures inside the scenes.
  const sceneStyle=`
    .textbook{margin:.5em auto 0;max-width:420px}
    .textbook .drawing{position:relative}.textbook .drawing>svg{display:block;width:100%;height:auto;overflow:visible;color:var(--ink)}
    .textbook .drawing>svg *{vector-effect:non-scaling-stroke}
    .textbook .axis{stroke:#17160f40;stroke-width:.8;fill:none}
    .textbook .ink{stroke:var(--ink);stroke-width:1.3;fill:none}
    .textbook .red{stroke:var(--rubric);stroke-width:1.7;fill:none;stroke-linejoin:round}
    .textbook .pt{fill:var(--ink)}.textbook .pt.red{fill:var(--rubric);stroke:none}
    .textbook .tag{position:absolute;transform:translate(-50%,-50%);font-size:clamp(11px,1vw,14px);line-height:1;white-space:nowrap;color:var(--ink);text-shadow:0 0 3px #faf7f0,0 0 3px #faf7f0,0 0 3px #faf7f0}
    .textbook .tag.muted{color:var(--muted)}.textbook .tag.hot{color:var(--rubric)}
    .textbook .choose{display:flex;justify-content:center;align-items:baseline;gap:.2em;margin:.45em 0 .3em;font:13px/1.2 var(--sans);color:var(--muted)}
    .textbook .choose span{margin-right:.7em}
    .textbook .choose button{padding:.2em .55em;color:var(--muted);border-bottom:1px solid transparent;font:inherit;font-variant-numeric:tabular-nums;transition:color .2s,border-color .2s}
    .textbook .choose button:hover{color:var(--ink)}.textbook .choose .now{color:var(--ink);border-color:var(--rubric)}
    .textbook figcaption{display:block;padding:0;font-size:.88em;line-height:1.45;color:#4a463d;text-align:center;min-height:1.5em}
    @media (max-width:900px){.textbook .tag{font-size:11px}}`
  let styled=false
  const mount=(section,html,label)=>{
    const figure=section.querySelector('.figure'),plate=document.createElement('figure')
    plate.className='textbook';plate.innerHTML=html
    figure.querySelector('canvas').style.display='none';figure.append(plate);figure.style.order=8
    if(!styled){styled=true;const s=document.createElement('style');s.textContent=sceneStyle;document.head.append(s)}
    return plate
  }
  const tag=(W,H,x,y,tex,c='')=>`<span class="tag ${c}" style="left:${100*x/W}%;top:${100*y/H}%">${math(tex)}</span>`
  const row=(name,values)=>`<div class="choose" role="group" aria-label="${name}"><span>${name}</span>${values.map(v=>`<button type="button">${v}</button>`).join('')}</div>`

  // ───────────── Contact: X = G_k(Y − 1) against X = log Y, near the center (1, 0).
  figuresByKey.curve=(section,reduce)=>{
    const W=420,H=178,ox=150,oy=96,sx=124,sy=78,Y0=.3,Y1=2.45,Xlo=-1.05,Xhi=.95
    const P=(Y,X)=>[ox+sx*(Y-1),oy-sy*X]
    const G=(k,t)=>{let v=0;for(let j=1;j<=k;j++)v+=(j%2?1:-1)*t**j/j;return v}
    const path=f=>{let d='',pen=false;for(let i=0;i<=300;i++){const Y=Y0+i*(Y1-Y0)/300,X=f(Y);if(X<Xlo||X>Xhi){pen=false;continue}const [a,b]=P(Y,X);d+=(pen?'L':'M')+a.toFixed(1)+' '+b.toFixed(1);pen=true}return d}
    const L=P(.42,log(.42))
    const plate=mount(section,`<div class="drawing"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The curve X = log Y and a polynomial curve that agrees with it near Y = 1 and then leaves it.">
        <path class="axis" d="M${P(Y0-.05,0)[0]} ${oy}H${P(Y1+.1,0)[0]}M${P(Y0-.05,0)[0]} ${P(0,Xlo)[1]}V${P(0,Xhi)[1]}"/>
        <path class="ink" d="${path(log)}"/><path class="red"/>
        <circle class="pt" cx="${ox}" cy="${oy}" r="3.4"/></svg>
        ${tag(W,H,P(Y1+.1,0)[0]+12,oy+1,'Y','muted')}${tag(W,H,P(Y0-.05,0)[0],P(0,Xhi)[1]-12,'X','muted')}${tag(W,H,ox+8,oy+14,'1','muted')}
        ${tag(W,H,L[0]-52,L[1]-4,'X=\\log Y')}
        <span class="tag hot poly" style="left:0;top:0"></span></div>
      ${row('Degree',[1,2,3,4,5])}<figcaption></figcaption>`)
    const red=plate.querySelector('path.red'),label=plate.querySelector('.poly'),buttons=plate.querySelectorAll('button'),caption=plate.querySelector('figcaption')
    let goal=3,k=3,from=3,began=0,drawn=null
    const show=n=>{
      // Label the polynomial at the right end of its visible part.
      let Y=Y1;while(Y>1&&!(G(n,Y-1)>=Xlo&&G(n,Y-1)<=Xhi))Y-=.005
      const [a,b]=P(Y,G(n,Y-1))
      label.style.left=100*(a+58)/W+'%';label.style.top=100*min(H-10,max(10,b-5))/H+'%'
      label.innerHTML=math(`X=G_${n}(Y-1)`)
    }
    const choose=n=>{
      from=k;goal=n;began=performance.now();if(reduce)k=n
      buttons.forEach((b,i)=>{b.classList.toggle('now',i+1===n);b.setAttribute('aria-pressed',i+1===n)})
      show(n)
      caption.innerHTML=prose(`Degree $${n}$: contact of order $${n+1}$ at $Y=1$, then the curves part.`)
    }
    buttons.forEach((b,i)=>b.onclick=()=>choose(i+1));choose(3)
    return {paint(now){
      if(k!==goal){const t=min(1,max(0,(now-began)/600)),e=t*t*(3-2*t);k=t===1?goal:from+(goal-from)*e}
      if(k===drawn)return;drawn=k
      const lo=Math.floor(k),hi=Math.ceil(k),f=k-lo
      red.setAttribute('d',path(Y=>(1-f)*G(lo,Y-1)+f*G(hi,Y-1)))
    }}
  }

})()

// Cut the circle opposite zero. Brackets show the minimum gap before each point.
figuresByKey.spacing=section=>{
  const figure=section.querySelector('.figure')
  section.querySelector('.spacing-plot').replaceWith(figure)
  figure.classList.add('spacing')
  figure.querySelector('canvas').remove()
  figure.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 480 78" role="img" aria-label="The circle unrolled about zero. In either direction each gap is at least d, so the third point is at least 3d from zero.">'+
    '<path d="M12 42H468" stroke="var(--hair)"/><circle cx="240" cy="42" r="4" fill="var(--rubric)"/><text x="240" y="65" fill="var(--rubric)">0</text>'+
    [-1,1].map(side=>[0,62,136,202].map((r,i,rs)=>{
      if(!i)return ''
      const x=240+side*r,prev=240+side*rs[i-1]
      return '<path d="M'+prev+' 32v-6H'+x+'v6" stroke="var(--muted)" fill="none"/>'+
        '<text x="'+(prev+x)/2+'" y="19">≥ <tspan class="variable">d</tspan></text>'+
        '<circle cx="'+x+'" cy="42" r="4"/><text x="'+x+'" y="65">≥ '+(i===1?'':i)+'<tspan class="variable">d</tspan></text>'
    }).join('')).join('')+'</svg>')
  return {}
}

// Each vertical step adds one term, with angles in radians.
figuresByKey.partialSums=(section,reduce)=>{
  const x=n=>36+420*n/1000, y=s=>174-4.6*s
  const sums=[0]
  for(let n=1;n<=1000;n++) sums.push(sums[n-1]+1/(n**3*Math.sin(n)**2))

  // Give the vertical step at 355 its own stretch of time.
  const a=x(355), low=y(sums[354]), high=y(sums[355])
  const steps=(from,to)=>{
    let path=`M${x(from)} ${y(sums[from])}`
    for(let n=from+1;n<=to;n++) path+='H'+x(n).toFixed(2)+'V'+y(sums[n]).toFixed(3)
    return path
  }
  const left=steps(0,354)+'H'+a, right=steps(355,1000)
  const gain=n=>'+'+(sums[n]-sums[n-1]).toFixed(2)
  section.querySelector('canvas').outerHTML=`
    <svg viewBox="0 0 492 206" role="img" aria-label="Flint–Hills partial sums through 1,000 terms. The sum rises by ${gain(355)} at 355 and by ${gain(710)} at 710."
         style="display:block;width:100%;max-width:560px;margin:0 auto .6em;font:16px KaTeX_Main,serif;fill:var(--muted)">
      <defs>
        <linearGradient id="flint-wash" x2="0" y2="1">
          <stop stop-color="var(--blue)" stop-opacity=".12"/>
          <stop offset="1" stop-color="var(--blue)" stop-opacity=".015"/>
        </linearGradient>
        <clipPath id="flint-reveal"><rect x="36" width="420" height="174"/></clipPath>
      </defs>
      ${[0,10,20,30].map(s=>`
        <path d="M36 ${y(s)}H456" stroke="var(--hair)" stroke-width=".8" ${s?'stroke-dasharray="2 4"':''}/>
        <text x="26" y="${y(s)+5}" text-anchor="end">${s}</text>`).join('')}
      ${[0,355,710,1000].map(n=>`
        <path d="M${x(n)} 174v5" stroke="var(--muted)"/>
        <text x="${x(n)}" y="197" text-anchor="middle" fill="${n===355?'var(--rubric)':'var(--muted)'}">${n}</text>`).join('')}
      <g font-family="KaTeX_Math,serif" font-style="italic" fill="var(--ink)">
        <text x="11" y="16">S<tspan font-size="12" dy="4">N</tspan></text>
        <text x="471" y="179">N</text>
      </g>
      <path d="${left}V174Z ${right}V174H${a}Z" fill="url(#flint-wash)" clip-path="url(#flint-reveal)"/>
      <g fill="none" stroke="var(--blue)" stroke-width="2.2" stroke-linejoin="round">
        <path d="${left}" pathLength="1"/>
        <path d="M${a} ${low}V${high}" stroke="var(--rubric)" stroke-width="3" pathLength="1"/>
        <path d="${right}" pathLength="1"/>
      </g>
      <g class="rise" fill="var(--rubric)">
        <circle cx="${a}" cy="${low}" r="3.5"/>
        <circle cx="${a}" cy="${high}" r="3.5"/>
        <text x="${a+12}" y="${(low+high)/2+6}" font-size="21">${gain(355)}</text>
      </g>
      <g class="echo" fill="var(--blue)">
        <path d="M${x(710)} 24v7" stroke="var(--blue)"/>
        <text x="${x(710)}" y="19" text-anchor="middle">${gain(710)}</text>
      </g>
    </svg>`
  const svg=section.querySelector('.figure svg')
  const lines=svg.querySelectorAll('[pathLength]'), wash=svg.querySelector('rect')
  const rise=svg.querySelector('.rise'), echo=svg.querySelector('.echo')
  let start=null
  function draw(ms){
    const progress=(delay,duration)=>Math.max(0,Math.min(1,(ms-delay)/duration))
    const climb=progress(1450,750)
    const stages=[progress(180,1150),climb*climb*(3-2*climb),progress(2600,1700)]
    lines.forEach((line,i)=>line.setAttribute('stroke-dasharray',stages[i]+' 2'))
    // The first steps include the climb from zero to S_354.
    wash.setAttribute('width',Math.max(0,(a-36+174-low)*stages[0]-(174-low))+(456-a)*stages[2])
    rise.style.opacity=progress(2050,300)
    echo.style.opacity=progress(3550,300)
  }
  return {
    activate(){
      if(reduce)return
      start=performance.now()
      draw(0)
    },
    paint(now){
      if(start===null)return
      draw(now-start)
      if(now-start>=4300)start=null
    }
  }
}
