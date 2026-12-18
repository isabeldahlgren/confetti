// Optional factories keyed by scene key. Keep empty for a text reading.
const figuresByKey = Object.create(null)

// ───────────── Figures for “The irrationality exponent of π is 2”.
// cover:   the Flint–Hills partial sums, whose two big jumps (n = 22, 355) become the exponents of 22/7 and 355/113, and then jumps again.
// curve:   the Taylor polynomials of log(1+t) follow X = log Y to finite order only.
;(()=>{
  const {log10,log,sin,cos,abs,min,max,round,PI}=Math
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

    // Partial sums of 1/(n^3 sin^2 n) up to 10^6, computed here.
    const x=n=>72+536*log10(n)/6,yS=s=>262-226*s/32,yE=m=>262-226*(m-1.6)/2
    let S=0,pts=[],lastX=-1,sums={}
    for(let n=1;n<=1e6;n++){
      const s=sin(n);S+=1/(n*n*n*s*s)
      if(n===21||n===22||n===354||n===355)sums[n]=S
      const X=x(n)
      if(n<=400||X-lastX>=.4||n===1e6){pts.push([X,yS(S)]);lastX=X}
    }
    const stair='M'+pts.map(([a,b],i)=>i?`H${a.toFixed(2)}V${b.toFixed(2)}`:`${a.toFixed(2)} ${b.toFixed(2)}`).join('')
    // Exponents −log|π−p/q|/log q of the convergents with p ≤ 10^6, computed with 40 digits.
    const conv=[[22,7,3.429],[333,106,2.014],[355,113,3.202],[103993,33102,2.044],[104348,33215,2.097],[208341,66317,2.056],[312689,99532,2.108],[833719,265381,2.039]]
    const red=[[22,7,3.429,sums[21],sums[22]],[355,113,3.202,sums[354],sums[355]]]
    const tick=k=>k?`10<tspan dy="-7" font-size="10">${k}</tspan>`:'1'
    const art=document.createElementNS(NS,'svg')
    art.setAttribute('viewBox','0 0 640 306');art.setAttribute('role','img');art.classList.add('engraved')
    art.innerHTML=`
      <g class="axes">
        <path d="M72 262H612" />
        ${[0,1,2,3,4,5,6].map(k=>`<path d="M${x(10**k)} 262v5"/>`).join('')}
      </g>
      <g class="ticks" text-anchor="middle">${[0,1,2,3,4,5,6].map(k=>`<text x="${x(10**k)}" y="284">${tick(k)}</text>`).join('')}<text class="var" x="624" y="266" text-anchor="start">n</text></g>
      <g class="sumaxis">
        ${[0,10,20,30].map(s=>`<path class="grid" d="M72 ${yS(s)}H612"/><text x="62" y="${yS(s)+5}" text-anchor="end">${s}</text>`).join('')}
        <text class="axislabel" x="72" y="18">partial sum up to <tspan class="var">n</tspan></text>
      </g>
      <g class="expaxis">
        <path class="grid" d="M72 ${yE(3)}H612"/><path class="grid" d="M72 ${yE(3.5)}H612"/>
        <path class="two" d="M72 ${yE(2)}H612"/><path class="five" d="M72 ${yE(2.5)}H612"/>
        <text x="62" y="${yE(2)+5}" text-anchor="end">2</text><text x="62" y="${yE(2.5)+5}" text-anchor="end">5/2</text>
        <text x="62" y="${yE(3)+5}" text-anchor="end">3</text><text x="62" y="${yE(3.5)+5}" text-anchor="end">3.5</text>
        <text class="axislabel" x="72" y="18">exponent achieved by <tspan class="var">p</tspan>/<tspan class="var">q</tspan>, placed at <tspan class="var">n</tspan> = <tspan class="var">p</tspan></text>
        ${conv.filter(c=>c[0]!==22&&c[0]!==355).map(c=>`<circle class="minor" cx="${x(c[0])}" cy="${yE(c[2])}" r="3"/>`).join('')}
      </g>
      <path class="stair" d="${stair}"/>
      <g class="limit"><path d="M${x(1e3)} ${yS(30.3145)}H612"/><text x="610" y="${yS(30.3145)-8}" text-anchor="end">30.3145 at <tspan class="var">n</tspan> = 10<tspan dy="-7" font-size="10">6</tspan></text></g>
      ${red.map(([n,q,mu,a,b],i)=>`<g class="jump j${i}">
        <path class="riser" d="M${x(n)} ${yS(a)}V${yS(b)}"/>
        <circle class="dot" r="5" style="transform:translate(${x(n)}px,${yS(b)}px)"/>
        <text class="lab sumlab" x="${x(n)+(i?-10:10)}" y="${yS(b)+(i?22:-10)}" text-anchor="${i?'end':'start'}">${n} ≈ ${q}π</text>
        <text class="lab explab" x="${x(n)+11}" y="${yE(mu)+5}">${n}/${q}</text>
        <text class="lab endlab" x="${x(n)+(i?-10:10)}" y="${yS(b)+(i?22:-10)}" text-anchor="${i?'end':'start'}">+${i?'24.6':'1.20'}</text>
      </g>`).join('')}`
    story.append(art)
    const dotsAt=[red.map(([n,,,,b])=>[x(n),yS(b)]),red.map(([n,,mu])=>[x(n),yE(mu)]),red.map(([n,,,,b])=>[x(n),yS(b)])]
    const descriptions=[
      'Partial sums of the Flint–Hills series for n up to one million, on a logarithmic axis. They jump by 1.20 at n = 22 and by 24.6 at n = 355.',
      'The same two jumps as dots at the exponents achieved by 22/7 (3.43) and 355/113 (3.20). The later convergents of π lie near 2, below the dashed line at 5/2.',
      'The partial sums again. After the jump at 355 they settle; at n equal to one million they are 30.3145.'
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
      .plate.panes .engraved{grid-area:1/1;align-self:start;width:100%;height:var(--height);margin-top:var(--heading);box-sizing:border-box;padding:1.6vh 0;pointer-events:none;font-family:KaTeX_Main,serif;overflow:visible}
      .engraved text{fill:var(--ink);font-size:15px}
      .engraved .var{font-family:KaTeX_Math,serif;font-style:italic}
      .engraved .ticks text,.engraved .sumaxis text,.engraved .expaxis text{fill:#6d675c;font-size:14px}
      .engraved .axislabel{font-size:14px}
      .engraved .axes path{stroke:#17160f66;stroke-width:1;fill:none}
      .engraved .grid{stroke:#17160f1c;stroke-width:1;fill:none}
      .engraved .two{stroke:#17160f80;stroke-width:1;fill:none}
      .engraved .five{stroke:var(--rubric);stroke-width:1;stroke-dasharray:4 4;fill:none;opacity:.7}
      .engraved .stair{stroke:var(--ink);stroke-width:1.4;fill:none;stroke-linejoin:round}
      .engraved .riser{stroke:var(--rubric);stroke-width:2.2;fill:none}
      .engraved .dot{fill:var(--rubric)}
      .engraved .minor{fill:var(--ink)}
      .engraved .lab{fill:var(--rubric);font-size:16px}
      .engraved .limit path{stroke:#17160f80;stroke-width:1;stroke-dasharray:2 4;fill:none}
      .engraved .limit text{font-size:14px;fill:#4a463d}
      .engraved .expaxis,.engraved .limit,.engraved .explab,.engraved .endlab{opacity:0}
      .engraved[data-step="1"] .sumaxis,.engraved[data-step="1"] .sumlab,.engraved[data-step="1"] .riser,.engraved[data-step="2"] .sumlab{opacity:0}
      .engraved[data-step="1"] .stair{opacity:.07}
      .engraved[data-step="1"] .expaxis,.engraved[data-step="1"] .explab,.engraved[data-step="2"] .limit,.engraved[data-step="2"] .endlab{opacity:1}
      @media (prefers-reduced-motion:no-preference){
        .engraved .dot{transition:transform var(--slide)}
        .engraved .stair,.engraved .riser,.engraved g,.engraved text{transition:opacity .35s}
        .engraved[data-step="1"] .expaxis,.engraved[data-step="1"] .explab,.engraved[data-step="2"] .limit,.engraved[data-step="2"] .endlab{transition-delay:.3s}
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
    const reds=[...art.querySelectorAll('.dot')]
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
      const i=p<.2?0:p<.62?1:2;if(i===at)return
      at=i
      art.dataset.step=i
      art.setAttribute('aria-label',descriptions[i])
      reds.forEach((c,k)=>{const [a,b]=dotsAt[i][k];c.style.transform=`translate(${a}px,${b}px)`})
      panes.forEach((el,k)=>{el.classList.toggle('before',k<i);el.classList.toggle('after',k>i)})
      ;[...dots.children].forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-current',k===i)})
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
