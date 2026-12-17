// Optional factories keyed by scene key. Keep empty for a text reading.
const figuresByKey = Object.create(null)
;(()=>{
  const {max}=Math

  // ───────────── Prelude: one sunflower across three panes. Its sets become rows, then bloom again.
  figuresByKey.cover=section=>{
    const plate=section.querySelector('.plate'),story=section.querySelector('.story'),panes=[...story.children]
    plate.classList.add('panes')
    section.querySelector('.engraving').remove();section.querySelector('.output').remove()
    panes.forEach(pane=>{
      pane.querySelector('b').remove()
      const title=document.createElement('h2'),em=pane.querySelector('em')
      title.append(...em.childNodes);em.remove()
      pane.prepend(title)
    })

    // A petal is a family of nested curves from the core to one tip, 132 units long.
    const curves=[4,10,16,22,28,34,40,46,52].map((w,i,all)=>
      `<path d="M0 0C34 ${-w} 92 ${-w} 134 0C92 ${w} 34 ${w} 0 0" ${i===all.length-1?'stroke-width="1.5"':'opacity=".62"'}/>`).join('')
    // The seeds of the core follow the golden angle, as in a real flower head.
    const seeds=[...Array(120)].map((_,n)=>{
      const r=2.55*Math.sqrt(n+.5),f=n*2.399963
      return r<14.5?'':`<circle cx="${(r*Math.cos(f)).toFixed(2)}" cy="${(r*Math.sin(f)).toFixed(2)}" r=".95"/>`
    }).join('')
    const letter=(id,s)=>`<g class="letter" data-id="${id}"><circle r="13.5"/><text y="8">${s}</text></g>`
    const art=document.createElementNS('http://www.w3.org/2000/svg','svg')
    art.setAttribute('viewBox','0 0 640 306');art.setAttribute('role','img');art.classList.add('engraved')
    art.innerHTML=`
      ${[0,1,2].map(i=>`<g class="petal" data-id="p${i}">${curves}</g>`).join('')}
      <path class="tie" d="M320 153V230"/>
      <g class="core" data-id="core"><circle r="29"/>${seeds}</g>
      ${letter('a1','a')}${letter('a2','a')}${letter('a3','a')}
      ${letter('b','b')}${letter('c','c')}${letter('d','d')}${letter('e','e')}
      <g class="letter" data-id="f"><circle r="13.5"/><text y="8" class="f">f</text><text y="8" class="d">d</text></g>${letter('g','g')}
      <g class="heads">${[200,320,440].map((x,i)=>`<text x="${x}" y="35">${i+1}</text>`).join('')}
        ${[76,153,230].map((y,i)=>`<text class="it" x="112" y="${y+7}">A<tspan class="sub" dy="5">${i+1}</tspan></text>`).join('')}</g>
      <g class="bound"><text class="it" x="60" y="166">N</text><text x="112" y="166">&gt;</text><text class="it" x="163" y="166">B</text><text class="small" x="186" y="179">3</text><text class="small it" x="190" y="145">k</text>
        <path d="M226 149.5H286M226 156.5H286M279 142q4 8 14 11q-10 3 -14 11"/></g>`
    story.append(art)
    const at=(x,y,s=1,r=0,sx=s)=>`translate(${x}px,${y}px) rotate(${r}deg) scale(${sx},${s})`
    // Letters on a flower centred at (x,y): two on each petal.
    const bloom=(x,y,k)=>{
      const out={core:at(x,y,k),a1:at(x,y,k),a2:at(x,y,k),a3:at(x,y,k)}
      ;[[-90,'b','c'],[30,'d','e'],[150,'f','g']].forEach(([deg,u,v],i)=>{
        const c=Math.cos(deg*Math.PI/180),s=Math.sin(deg*Math.PI/180)
        out['p'+i]=at(x,y,k,deg)
        out[u]=at(x+60*k*c,y+60*k*s,k);out[v]=at(x+97*k*c,y+97*k*s,k)
      })
      return out
    }
    const rows={core:at(200,153,.4)}
    ;[['a1','b','c'],['a2','d','e'],['a3','f','g']].forEach((row,i)=>{
      const y=76+77*i
      rows['p'+i]=at(148,y,.62,0,2.6)
      row.forEach((id,j)=>rows[id]=at(200+120*j,y))
    })
    const states=[bloom(320,172,1.12),rows,bloom(462,172,1.08)]
    const descriptions=[
      'A sunflower. The three sets share the core a, and their petals bc, de and fg are disjoint.',
      'The sets as rows a b c, a d e and a d g. Column 2 contains d twice but is not constant.',
      'If N is greater than B sub 3 to the power k, the family contains a sunflower with three petals.'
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
      .plate.panes .story{--height:clamp(185px,min(23vw,37vh),410px);--slide:.8s cubic-bezier(.22,.72,.22,1)}
      .plate.panes .story>div{display:grid;grid-template-rows:var(--heading,auto) var(--height) auto;align-content:start}
      .plate.panes .story p{grid-row:3}
      .plate.panes .engraved{grid-area:1/1;align-self:start;width:100%;height:var(--height);margin-top:var(--heading);box-sizing:border-box;padding:1.2vh 0;pointer-events:none;font-family:KaTeX_Main,serif}
      .engraved text{text-anchor:middle;fill:var(--ink)}
      .engraved .it,.engraved .letter text{font-family:KaTeX_Math,serif;font-style:italic}
      .engraved .petal path{fill:none;stroke:var(--blue);stroke-width:.8;vector-effect:non-scaling-stroke}
      .engraved .core circle:first-child{fill:var(--paper);stroke:var(--rubric);stroke-width:1.3}
      .engraved .core circle{fill:var(--rubric)}
      .engraved .letter circle{fill:var(--paper)}
      .engraved .letter text{font-size:25px}
      .engraved .letter[data-id^="a"] text{fill:var(--rubric)}
      .engraved .f,.engraved .d,.engraved .heads,.engraved .bound,.engraved .tie{opacity:0}
      .engraved .f{opacity:1}
      .engraved .heads text{font-size:19px;fill:var(--muted)}.engraved .heads .it{font-size:23px;fill:var(--ink)}.engraved .heads .sub{font:13px KaTeX_Main,serif}
      .engraved .bound text{font-size:46px}.engraved .bound .small{font-size:25px}
      .engraved .bound path{fill:none;stroke:var(--ink);stroke-width:1.6}
      .engraved .tie{stroke:var(--rubric);stroke-width:1.6}
      .engraved[data-step="1"] .core{opacity:0}
      .engraved[data-step="1"] .petal{opacity:.6}
      .engraved[data-step="1"] .heads,.engraved[data-step="1"] .tie,.engraved[data-step="1"] .d,.engraved[data-step="2"] .bound{opacity:1}
      .engraved[data-step="1"] .f{opacity:0}
      .engraved[data-step="1"] .letter[data-id^="a"] text{fill:var(--ink)}
      .engraved[data-step="1"] .letter[data-id="d"] text,.engraved[data-step="1"] .letter .d{fill:var(--rubric)}
      @media (prefers-reduced-motion:no-preference){
        .engraved .petal,.engraved .letter,.engraved .core{transition:transform var(--slide),opacity .35s}
        .engraved text{transition:fill .3s,opacity .3s}
        .engraved .heads,.engraved .bound,.engraved .tie{transition:opacity .25s}
        .engraved[data-step="1"] .heads,.engraved[data-step="2"] .bound{transition:opacity .35s .4s}
        .engraved[data-step="1"] .tie,.engraved[data-step="1"] .f,.engraved[data-step="1"] .d{transition:opacity .35s .7s}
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
    let now=-1
    const turn=by=>{const to=Math.max(0,Math.min(2,now+by));if(to!==now)setCover(stops[to])}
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
      const t=performance.now(),fresh=t-calm>180;calm=t
      if(fresh)turn(e.deltaX>0?1:-1)
    },{passive:false})
    const moving=[...art.querySelectorAll('[data-id]')]
    return {paint(_,p){
      const i=p<.2?0:p<.62?1:2;if(i===now)return
      now=i
      art.dataset.step=i
      art.setAttribute('aria-label',descriptions[i])
      moving.forEach(el=>el.style.transform=states[i][el.dataset.id])
      panes.forEach((el,k)=>{el.classList.toggle('before',k<i);el.classList.toggle('after',k>i)})
      ;[...dots.children].forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-current',k===i)})
    }}
  }

  // ───────────── The seven matchings {u, u+p} of the three-bit labels. Two labels are paired in exactly one.
  figuresByKey.matching=section=>{
    const figure=section.querySelector('.figure'),name=n=>n.toString(2).padStart(3,'0'),X=2
    const at=n=>[40+30*Math.sin(n*Math.PI/4),40-30*Math.cos(n*Math.PI/4)].map(v=>v.toFixed(1)).join(' ')
    const plate=document.createElement('figure');plate.className='pairs'
    plate.innerHTML=`<div class="seven">${[1,2,3,4,5,6,7].map(p=>`<div><svg viewBox="0 0 80 80" aria-hidden="true">
        ${[...Array(8).keys()].filter(u=>u<(u^p)).map(u=>`<path data-u="${u}" d="M${at(u)}L${at(u^p)}"/>`).join('')}
        ${[...Array(8).keys()].map(u=>`<circle data-u="${u}" transform="translate(${at(u)})" r="2"/>`).join('')}</svg><span>${math('p='+name(p))}</span></div>`).join('')}</div>
      <div class="pick" role="group" aria-label="Choose y"><span>${math('x='+name(X))}, and ${math('y=')}</span>${[...Array(8).keys()].map(n=>`<button type="button">${name(n)}</button>`).join('')}</div>
      <figcaption aria-live="polite"></figcaption>`
    figure.querySelector('canvas').style.display='none';figure.append(plate)
    const style=document.createElement('style')
    style.textContent=`
      .pairs{margin:.7em auto .3em;max-width:660px}
      .pairs .seven{display:grid;grid-template-columns:repeat(7,1fr);gap:.3em .5em;text-align:center}
      .pairs svg{display:block;width:100%;height:auto;overflow:visible}
      .pairs path{stroke:#17160f70;stroke-width:.9;fill:none;vector-effect:non-scaling-stroke}
      .pairs circle{fill:#8a8375}
      .pairs circle.end{fill:var(--ink);r:3.6px}
      .pairs path.hit{stroke:var(--rubric);stroke-width:2.2}.pairs .hit~circle.end{fill:var(--rubric)}
      .pairs .seven span{font-size:clamp(10px,.82vw,13px);color:var(--muted)}.pairs .seven .now>span{color:var(--rubric)}
      .pairs .pick{display:flex;flex-wrap:wrap;justify-content:center;align-items:baseline;gap:.1em;margin:.7em 0 .3em;font-size:.88em}
      .pairs .pick>span{margin-right:.5em}
      .pairs .pick button{padding:.15em .45em;color:var(--muted);border-bottom:1px solid transparent;font:inherit;transition:color .2s,border-color .2s}
      .pairs .pick button:hover{color:var(--ink)}.pairs .pick .now{color:var(--ink);border-color:var(--rubric)}
      .pairs figcaption{display:block;padding:0;font-size:.88em;line-height:1.45;color:#4a463d;text-align:center}
      @media (max-width:900px){.pairs .seven{grid-template-columns:repeat(4,1fr);max-width:320px;margin:auto}}`
    section.append(style)
    const cells=[...plate.querySelectorAll('.seven>div')],buttons=plate.querySelectorAll('button'),caption=plate.querySelector('figcaption')
    const choose=y=>{
      buttons.forEach((b,n)=>{b.classList.toggle('now',n===y);b.setAttribute('aria-pressed',n===y)})
      cells.forEach((c,i)=>{
        const p=i+1,hit=(X^y)===p
        c.classList.toggle('now',hit)
        c.querySelectorAll('circle').forEach(e=>e.classList.toggle('end',+e.dataset.u===X||+e.dataset.u===y))
        c.querySelectorAll('path').forEach(e=>e.classList.toggle('hit',hit&&+e.dataset.u===Math.min(X,y)))
      })
      caption.innerHTML=prose(y===X?'The labels are equal, so they have the same name in all seven matchings.'
        :`The labels $${name(X)}$ and $${name(y)}$ are joined only for $p=${name(X^y)}$, which is their sum.`)
    }
    buttons.forEach((b,y)=>b.onclick=()=>choose(y));choose(7)
    return {paint(){}}
  }
})()

// Drawings for the reading. Keep all dimensions in the SVG's local coordinates.
;(()=>{
  const blue='var(--blue)', red='var(--rubric)', muted='var(--muted)', hair='#c7bead'
  const line=(d,color=blue,w=1,extra='')=>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" ${extra}/>`
  const dot=(x,y,color=blue,r=3.6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
  const label=(x,y,s,color=muted,size=16,font='var(--sans)')=>
    `<text x="${x}" y="${y}" fill="${color}" text-anchor="middle" style="font:${size}px ${font}">${s}</text>`
  const num=(x,y,s,color=blue,size=20)=>label(x,y,
    String(s).replace(/[δdtηTz]/g,'<tspan font-family="KaTeX_Math" font-style="italic">$&</tspan>'),
    color,size,'KaTeX_Main,serif')
  const variable=(x,y,s,color=blue)=>label(x,y,s,color,21,'KaTeX_Math,serif').replace('font:','font:italic ')
  const range=n=>Array.from({length:n},(_,i)=>i)
  const draw=(items,fn)=>items.map(fn).join('')
  const trace=(d,start,duration,color=red,w=2.4)=>
    line(d,color,w,`pathLength="1" stroke-dasharray="1 1" data-start="${start}" data-duration="${duration}"`)
  function plate(section,reduce,height,description,content){
    const host=section.querySelector('.figure')
    host.querySelector('canvas').style.display='none'
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
    svg.setAttribute('viewBox',`0 0 560 ${height}`)
    svg.setAttribute('role','img')
    svg.setAttribute('aria-label',description)
    svg.style.cssText=`display:block;width:100%;max-width:min(34em,${560*21/height}svh);margin:.7em auto .25em`
    svg.innerHTML=content
    host.append(svg)
    const strokes=[...svg.querySelectorAll('[data-start]')]
    if(reduce||!strokes.length)return {}
    let epoch
    return {
      activate(){
        epoch=performance.now()
        for(const path of strokes)path.style.strokeDashoffset=1
      },
      paint(now){
        if(epoch==null)return
        let done=true
        for(const path of strokes){
          const t=Math.min(1,Math.max(0,(now-epoch-path.dataset.start)/path.dataset.duration))
          path.style.strokeDashoffset=1-t*t*(3-2*t)
          if(t<1)done=false
        }
        if(done)epoch=null
      }
    }
  }

  // Each coordinate indexes one of 00, 01, 10, 11. Three binary entries
  // can never all differ, so a passing bit must be constant.
  figuresByKey.plan=(section,reduce)=>{
    const words=range(4)
    const triples=words.flatMap(x=>words.flatMap(y=>words.map(z=>[x,y,z])))
    const cube=(cx,step)=>{
      const point=([x,y,z])=>[cx+27*(x-1.5)+10*(z-1.5),104-24*y+6*z]
      const frame=draw(triples.filter(p=>p.every(v=>v%3===0)),p=>
        draw([0,1,2],i=>p[i]?'':line(`M${point(p)}L${point(p.map((v,j)=>i===j?3:v))}`,hair)))
      const keep=([x,y,z])=>(((x^y)|(y^z)) & [0,2,3][step])===0
      const dots=draw(triples,p=>keep(p)?dot(...point(p),step===2?red:blue,step?3.7:3):dot(...point(p),hair,1.4))
      return frame+(step===2?line(`M${point([0,0,0])}L${point([3,3,3])}`,red,1.6):'')+dots+
        label(cx,151,['64 triples','16 agree on bit 1','4 agree on both'][step],step===2?red:muted)
    }
    const centers=[87,280,473]
    const heading='Each axis lists the choices 00, 01, 10, 11'
    const art=plate(section,reduce,160,'Three groups each pick 00, 01, 10 or 11. Testing the first bit leaves two smaller cubes. Testing both leaves the four diagonal triples.',
      label(280,15,heading)+draw(centers,cube))
    // Follow one triple through both tests, keeping its pass/fail colors intact.
    const svg=section.querySelector('.figure svg'),title=svg.querySelector('text')
    const points=[...svg.querySelectorAll('circle')]
    const rings=centers.map(()=>{
      const ring=document.createElementNS(svg.namespaceURI,'circle')
      ring.setAttribute('r',5.6)
      ring.style.cssText='fill:none;stroke:var(--ink);pointer-events:none;opacity:0'
      if(!reduce)ring.style.transition='opacity .12s'
      svg.append(ring)
      return ring
    })
    points.forEach((point,i)=>{
      point.style.cssText='stroke:transparent;stroke-width:5'
      point.onpointerenter=()=>{
        const index=i%triples.length
        title.textContent='('+triples[index].map(n=>n.toString(2).padStart(2,'0')).join(', ')+')'
        rings.forEach((ring,j)=>{
          const {cx,cy}=points[index+j*triples.length]
          ring.setAttribute('cx',cx.baseVal.value)
          ring.setAttribute('cy',cy.baseVal.value)
          ring.style.opacity=.7
        })
      }
    })
    svg.onpointerleave=()=>{
      title.textContent=heading
      rings.forEach(ring=>ring.style.opacity=0)
    }
    return art
  }

  // Half a circuit of the hull. The segment has two coincident sides.
  figuresByKey.width=(section,reduce)=>{
    const triangle='M386 97V37L466 97Z'
    return plate(section,reduce,158,'A point has width zero. A segment of length four has width four. The red half of the perimeter of a 3–4–5 triangle has length six.',
      dot(89,67,red,4.5)+num(89,149,'δ = 0',red)+
      line('M209 67H289',blue,2)+trace('M209 67H289',350,1050)+
      dot(209,67)+dot(289,67)+num(249,54,'4')+num(249,149,'δ = 4',red)+
      line(triangle,blue,1.6)+trace('M386 97V37L434 73',1500,1750)+
      dot(386,97)+dot(386,37)+dot(466,97)+dot(434,73,red,3)+
      num(369,74,'3')+num(426,119,'4')+num(441,56,'5')+
      num(426,149,'δ = (3 + 4 + 5) / 2 = 6',red))
  }

  // r = 4. Enlarge the four sites involved in the satellite-pair test.
  figuresByKey.placement=(section,reduce)=>{
    const a=80,b=212+132/144,z=a+22
    const wall=x=>line(`M${x} 26v132`,blue,2)+draw([26,70,114,158],y=>dot(x,y))
    return plate(section,reduce,190,'For four groups the satellites lie one sixth of a unit from A. The detail shows a rectangle twice as tall as it is wide.',
      line(`M80 26H${b}V158H80Z`,hair)+
      line(`M80 70H${b}M80 114H${b}`,hair,1.2,'stroke-dasharray="4 4"')+
      line('M102 70L370 37M102 114L370 147',hair,1,'stroke-dasharray="2 5"')+
      wall(a)+wall(b)+line('M80 70H102V114H80Z',red,1.4)+
      dot(z,70,red)+dot(z,114,red)+variable(a,18,'A')+variable(b,18,'B')+
      num(146,181,'1 + η')+
      line('M370 37H425V147H370Z',hair,1.4)+line('M370 37V147',blue,2.5)+
      line('M425 37V147',red,2.5)+draw([37,147],(y,i)=>
        dot(370,y)+dot(425,y,red)+variable(451,y+6,'Z<tspan dy="4" font-size="14">'+(i+1)+'</tspan>',red))+
      num(327,98,'d = 1/3')+num(397,177,'t = 1/6',red))
  }

  // Figure 3. The two copies of 1011 share a mask before all five tails meet.
  figuresByKey.mask=(section,reduce)=>{
    const inputs=['0010','0101','1011','1011','1110']
    const rows=draw(inputs,(word,i)=>{
      const y=48+i*32,repeat=i===2||i===3,color=repeat?red:blue
      const tail=word.slice(2),mask=(parseInt(tail,2)^1).toString(2).padStart(2,'0')
      const branch=`M185 ${y}C230 ${y} 220 ${repeat?128:y} 268 ${repeat?128:y}`
      const tie=`M306 ${repeat?128:y}C390 ${repeat?128:y} 383 112 455 112`
      return variable(36,y+7,'ABPRT'[i],color)+num(102,y+7,word.slice(0,2),color)+num(153,y+7,tail,color)+
        line(branch,hair,1.5)+(repeat?trace(branch,400,1100):'')+
        (i===3?'':num(287,(repeat?128:y)+7,mask,color)+line(tie,hair,1.5)+trace(tie,1550,1500,color,1.8))
    })
    return plate(section,reduce,191,'P and R both hold 1011 and use mask 10. Adding the indicated masks bitwise sends all five tails to 01.',
      label(36,18,'Site')+label(102,18,'Head')+label(153,18,'Tail')+label(287,18,'Mask')+
      label(488,18,'Shifted tail')+rows+dot(455,112,blue)+num(498,119,'z = 01',blue,23))
  }

  // Schematic projection onto the code axis. Only the projections are
  // significant here. The transverse positions separate coincident sites.
  figuresByKey.layout=(section,reduce)=>{
    const fan=(x,end,i)=>{
      const wire=`M${x} 32L${end} 91`
      return line(`M${x} 32V91`,hair,1,'stroke-dasharray="3 4"')+
        draw(range(5),j=>line(`M${x} ${32+j*12}L${end} 91`,hair,1.15))+
        trace(wire,300+i*1300,1300,blue,2.2)+draw(range(5),j=>dot(x,32+j*12,blue,3.3))+
        dot(end,91,blue,4.3)+variable(x,20,'C<tspan dy="4" font-size="14">'+(2-i)+'</tspan>')+
        num(x,112,i)+variable(end,71,i?'U':'V')
    }
    return plate(section,reduce,159,'Schematic projection. Class 2 at coordinate zero votes toward V. Class 1 at coordinate one votes toward U. The destinations are 2T apart.',
      line('M50 91H510',hair,1.2)+fan(280,50,0)+fan(351,510,1)+
      line('M50 100v44M510 100v44',hair)+line('M50 136H257M303 136H510M55 132l-5 4 5 4M505 132l5 4-5 4',red,1.4)+
      num(280,142,'2T',red))
  }
})()
