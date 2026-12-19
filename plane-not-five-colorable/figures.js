// Optional factories keyed by scene key. Keep empty for a text reading.
const figuresByKey = Object.create(null)

// Formulas inside running text have the size of the text. Displays keep theirs, and those in two parts wrap on a phone.
// The dependency graph takes the full width, and the chosen result is described in the corner.
document.head.append(Object.assign(document.createElement('style'),{textContent:'.scene:not(.cover) :is(.text,.answer,figcaption) .nw .katex{font-size:1.04em}.show.pair{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:.1em 2em}.show.pair .calc{display:block;max-width:100%}@media (max-width:480px){.answer .show{font-size:.95em}}@media (min-width:1181px){#sheet:has(.graph){padding-inline:42px}.graph{grid-template-columns:minmax(0,1fr)}.graph .gcard{position:fixed;right:42px;bottom:28px;width:300px;padding:.8em 1em 1em;background:var(--paper);border:1px solid #cdbfa9;z-index:2}}'}))

// The drawings for “The Euclidean plane is not five-colorable”.
// cover: the seven points of Moser and Moser, the region with three colors, and the seven points inside it.
// history: the hexagon coloring. barrier: a connected set and the region it clears. sectors: the shaded region, with a point to drag.
;(()=>{
  const {cos,sin,PI,hypot,atan2,acos,sqrt,min,max}=Math
  const red='#b32b16',blue='#36495f',ochre='#c98f2b',green='#5f8465',violet='#8a6a9c'
  const n=v=>+v.toFixed(3)
  // The region: points within distance 1 of an odd number of the six corners e^{ikπ/3}. Six unit circles, filled by the even-odd rule.
  const corner=[0,1,2,3,4,5].map(k=>[cos(k*PI/3),sin(k*PI/3)])
  const flower=corner.map(([x,y])=>`M${n(x-1)} ${n(-y)}a1 1 0 1 0 2 0a1 1 0 1 0 -2 0z`).join('')
  const arc=(k,r=1)=>{const a=k*PI/3,b=a+PI/3;return `M${n(r*cos(a))} ${n(-r*sin(a))}A${r} ${r} 0 0 0 ${n(r*cos(b))} ${n(-r*sin(b))}`}
  const shaded=(x,y)=>corner.filter(([a,b])=>hypot(x-a,y-b)<1).length%2===1

  // The seven points in the placement (8.6) of the paper, centred at the common point x of the barriers.
  const turn=([a,b])=>[(35*(a-1.16)-12*(b+.596))/37,(12*(a-1.16)+35*(b+.596))/37]
  const s3=sqrt(3),s11=sqrt(11),s33=sqrt(33)
  const spot={O:[0,0],A:[s3/2,.5],B:[s3/2,-.5],T:[s3,0],uA:[(5*s3-s11)/12,(s33+5)/12],uB:[(5*s3+s11)/12,(s33-5)/12],uT:[5*s3/6,s33/6]}
  for(const k in spot)spot[k]=turn(spot[k])
  const edges=['O A','O B','A B','A T','B T','O uA','O uB','uA uB','uA uT','uB uT'].map(e=>e.split(' '))
  const shade={O:red,T:red,uT:red,A:blue,uA:blue,B:ochre,uB:ochre}

  // ───────────── Prelude: three panes beside the abstract. Scroll, swipe, use the arrow keys or the dots.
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
    // One unit of length is 1 in both groups, so the points glide into the region at its own scale.
    const c=[-.4714,.7785],line=([a,b],cls='')=>`<path class="${cls}" d="M${n(spot[a][0]-c[0])} ${n(c[1]-spot[a][1])}L${n(spot[b][0]-c[0])} ${n(c[1]-spot[b][1])}"/>`
    const point=k=>`<circle class="point" style="--c:${shade[k]}" cx="${n(spot[k][0]-c[0])}" cy="${n(c[1]-spot[k][1])}" r=".045"/>`
    const art=document.createElementNS('http://www.w3.org/2000/svg','svg')
    art.setAttribute('viewBox','0 0 640 306')
    art.setAttribute('role','img')
    art.classList.add('spindle')
    art.innerHTML=`
      <g class="camera"><g class="region">
        <path class="three" fill-rule="evenodd" d="${flower}"/>
        ${corner.map(([x,y])=>`<path class="ray" d="M0 0L${n(2*x)} ${n(-2*y)}"/>`).join('')}
        ${[0,1,2,3,4,5].map(k=>`<path class="arc" style="animation-delay:${.16+.085*k}s" stroke="${k%2?violet:green}" d="${arc(k)}"/>`).join('')}
        <circle class="centre" r=".02"/>
      </g>
      <g class="seven">
        ${edges.slice(0,5).map(e=>line(e,'edge')).join('')}
        ${line(['T','uT'],'bad')}
        <g class="hinge">
          ${edges.slice(5).map(e=>line(e,'edge')).join('')}
          ${['uA','uB','uT'].map(point).join('')}
        </g>
        ${['O','A','B','T'].map(point).join('')}
      </g></g>`
    story.append(art)
    const descriptions=[
      'Seven points joined by eleven segments of length 1, colored with red, blue and ochre. One segment joins two red points.',
      'A circle of radius 1 divided into six sectors that are alternately green and violet. The region in which neither color can occur is shaded. The seven points wait beside it.',
      'All seven points lie inside the shaded region. With three colors, one segment still joins two red points.'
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
      .plate.panes .story{--height:clamp(185px,min(24vw,40vh),430px);--slide:.8s cubic-bezier(.22,.72,.22,1)}
      .plate.panes .story>div{display:grid;grid-template-rows:var(--heading,auto) var(--height) auto;align-content:start}
      .plate.panes .story p{grid-row:3}
      .plate.panes .spindle{grid-area:1/1;align-self:start;width:100%;height:calc(var(--height) - 3.4vh);margin:calc(var(--heading) + 1.7vh) 0 1.7vh;pointer-events:none;overflow:hidden}
      .spindle path,.spindle circle{vector-effect:non-scaling-stroke}
      .spindle .three{fill:#e9dcc3;stroke:#b7a581;stroke-width:.7}
      .spindle .ray{stroke:#17160f3a;stroke-width:.8;stroke-dasharray:1.5 4;fill:none}
      .spindle .arc{stroke-width:5;fill:none}
      .spindle .centre{fill:var(--ink)}
      .spindle .edge{stroke:var(--ink);stroke-width:1.3;fill:none}
      .spindle .bad{stroke:var(--rubric);stroke-width:4;fill:none}
      .spindle .point{fill:var(--c);stroke:var(--paper);stroke-width:1.5}
      .spindle .region{transform:translate(400px,153px) scale(74);opacity:0}
      .spindle .seven{transform:translate(320px,153px) scale(170)}
      .spindle[data-step="1"] .region{opacity:1}
      .spindle[data-step="1"] .seven{transform:translate(108px,153px) scale(74)}
      .spindle[data-step="1"] .point{fill:var(--paper);stroke:var(--ink);r:.06px}
      .spindle[data-step="1"] .bad{stroke:var(--ink);stroke-width:1.3}
      .spindle[data-step="2"] .region{opacity:1}
      .spindle .camera{transform-origin:400px 153px}
      .spindle[data-step="2"] .camera{transform:translate(-19.2px,104px) scale(${129/74})}
      .spindle[data-step="2"] .seven{transform:translate(${400+c[0]*74}px,${153-c[1]*74}px) scale(74)}
      .spindle[data-step="2"] .point{r:.052px}
      @media (prefers-reduced-motion:no-preference){
        .spindle .region,.spindle .seven{transition:transform var(--slide),opacity .35s}
        .spindle .point{transition:fill .4s,stroke .4s,r var(--slide)}.spindle .bad{transition:stroke .4s,stroke-width .4s}
        .spindle .camera{transition:transform var(--slide)}
        .spindle[data-step="2"] .camera{transition-delay:.62s}
        .spindle[data-step="2"] .point{transition-delay:1s,1s,.62s}
        .spindle[data-step="2"] .bad{transition-delay:1.4s}
        .spindle[data-step="1"] .arc{animation:trace-sector .45s ease-out backwards}
        @keyframes trace-sector{from{stroke-dasharray:0 1000}to{stroke-dasharray:120 1000}}
      }
      .scene .plate.panes .story p{font-size:clamp(15px,min(1.2vw,2.1vh),21px);line-height:1.48}
      .plate.panes .dots{display:flex;gap:2px;margin:1.1em 0 .5em -8px}
      .plate.panes .dots button{padding:8px;line-height:0}
      .plate.panes .dots button:before{content:'';display:block;width:7px;height:7px;border-radius:50%;background:#cdbfa9;transition:background .3s}
      .plate.panes .dots .on:before{background:var(--rubric)}
      @media (max-width:900px){.plate.panes{justify-content:flex-start}.plate.panes .story{--height:min(46vw,23svh)}.scene .plate.panes h2{font-size:21px}.plate.panes .dots{margin:.4em 0 .2em -8px}.spindle .bad{stroke-width:3}.spindle .arc{stroke-width:3.5}}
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
    const turnPane=by=>{const to=max(0,min(2,at+by));if(to!==at)setCover(stops[to])}
    // Sideways swipes, on a touch screen or a trackpad, turn one pane at a time.
    let down=null,calm=0
    plate.style.touchAction='pan-y'
    plate.addEventListener('touchstart',e=>{down=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true})
    plate.addEventListener('touchend',e=>{
      if(!down)return
      const x=e.changedTouches[0].clientX-down[0],y=e.changedTouches[0].clientY-down[1];down=null
      if(Math.abs(x)>40&&Math.abs(x)>1.5*Math.abs(y)){e.stopPropagation();turnPane(x<0?1:-1)}
    },{passive:true})
    plate.addEventListener('wheel',e=>{
      if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return
      e.preventDefault();e.stopPropagation()
      const now=performance.now(),fresh=now-calm>180;calm=now
      if(fresh)turnPane(e.deltaX>0?1:-1)
    },{passive:false})
    // Undo the spindle rotation, then open the copy about the shared vertex.
    const hinge=art.querySelector('.hinge'),closing=art.querySelector('.bad')
    const pivot=[spot.O[0]-c[0],c[1]-spot.O[1]]
    const ease=t=>{t=max(0,min(1,t));return t*t*(3-2*t)}
    let opening=null
    return {paint(now,p){
      const i=p<.2?0:p<.62?1:2
      if(at===-1&&i===0&&!reduce)opening=now
      if(opening!==null){
        const elapsed=now-opening
        if(i!==0||elapsed>=2450){
          hinge.removeAttribute('transform')
          closing.removeAttribute('transform')
          opening=null
        }else{
          const angle=acos(5/6)*180/PI*(1-ease((elapsed-350)/1450))
          hinge.setAttribute('transform',`rotate(${angle} ${pivot.join(' ')})`)
          const x=spot.T[0]-c[0],y=c[1]-spot.T[1]
          closing.setAttribute('transform',`translate(${x} ${y}) scale(${ease((elapsed-1850)/600)}) translate(${-x} ${-y})`)
        }
      }
      if(i===at)return
      at=i
      art.dataset.step=i
      art.setAttribute('aria-label',descriptions[i])
      panes.forEach((el,k)=>{el.classList.toggle('before',k<i);el.classList.toggle('after',k>i)})
      ;[...dots.children].forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-current',k===i)})
    }}
  }

  // ───────────── Figures inside the scenes: one plate with an SVG, KaTeX labels and a one-line caption.
  const drawing=(section,w,h,svg,tags,caption)=>{
    const figure=section.querySelector('.figure'),plate=document.createElement('figure');plate.className='drawn'
    plate.innerHTML=`<div class="drawing" style="max-width:${w}px">${svg}${tags.map(([x,y,tex,c=''])=>`<span class="tag ${c}" style="left:${x/w*100}%;top:${y/h*100}%">${math(tex)}</span>`).join('')}</div><figcaption>${prose(caption)}</figcaption>`
    figure.querySelector('canvas').style.display='none';figure.append(plate)
    const style=document.createElement('style')
    style.textContent=`
      .drawn{margin:.8em auto .1em}
      .drawn .drawing{position:relative;margin:0 auto}.drawn svg{display:block;width:100%;height:auto;color:var(--ink)}
      .drawn .tag{position:absolute;transform:translate(-50%,-50%);font-size:clamp(12px,1.05vw,16px);line-height:1;white-space:nowrap;color:var(--ink);pointer-events:none}
      .drawn .red{color:var(--rubric)}.drawn .soft{color:var(--muted)}
      .drawn figcaption{display:block;padding:0;margin-top:.55em;font-size:.88em;line-height:1.45;color:#4a463d;text-align:center;text-wrap:balance}`
    section.append(style)
    return plate
  }

  // Hexagons of circumradius 2/5. The center a+bω has color a+2b modulo 7, as 2−ω generates the sublattice.
  figuresByKey.history=(section,reduce)=>{
    const w=612,h=214,u=96,r=.4*u,step=s3*r,o=[306,107]
    const hex=corner.map(([x,y])=>[n(r*y),n(r*x)]).join('L')
    let cells=''
    for(let b=-6;b<=6;b++)for(let a=-10;a<=10;a++){
      const x=o[0]+step*(a-b/2),y=o[1]-step*b*s3/2
      if(x<-r||x>w+r||y<-r||y>h+r)continue
      const color=((a+2*b)%7+7)%7+1,visible=x>12&&x<w-12&&y>8&&y<h-8
      cells+=`<g transform="translate(${n(x)} ${n(y)})" data-color="${color}" data-ring="${max(Math.abs(a),Math.abs(b),Math.abs(a-b))}" ${visible?'role="button" tabindex="0" aria-label="Color '+color+'" style="cursor:pointer"':''}>
        <path d="M${hex}Z" stroke="#17160f55" stroke-width=".8"/>
        ${visible?'<text y="5" text-anchor="middle" style="user-select:none">'+color+'</text>':''}</g>`
    }
    const plate=drawing(section,w,h,`<svg viewBox="0 0 ${w} ${h}" style="font:15px KaTeX_Main,serif" role="group" aria-label="Choose a numbered hexagon to center the unit circle and highlight all hexagons of that color.">${cells}<circle r="${u}" fill="none" stroke="${red}" stroke-width="1.5" pointer-events="none"/></svg>`,[],
      'Choose a hexagon to move the unit circle. Each hexagon is $4/5$ across. Hexagons of the same color are more than $1$ apart.')
    const tiles=[...plate.querySelectorAll('g[data-color]')],ring=plate.querySelector('circle')
    const center=tiles.find(t=>t.dataset.ring==='0')
    const select=tile=>{
      const {e:x,f:y}=tile.transform.baseVal.getItem(0).matrix
      ring.style.transform=`translate(${x}px,${y}px)`
      for(const t of tiles){
        const same=t.dataset.color===tile.dataset.color
        t.firstElementChild.setAttribute('fill',same?'#b32b1624':'transparent')
        t.setAttribute('fill',same?red:'#6d665a')
        if(t.hasAttribute('role'))t.setAttribute('aria-pressed',t===tile)
      }
    }
    const finish=()=>plate.getAnimations({subtree:true}).forEach(a=>a.finish())
    for(const t of tiles)if(t.hasAttribute('role')){
      const choose=()=>{finish();select(t)}
      t.onclick=choose
      t.onkeydown=e=>{
        if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();choose()}
      }
    }
    return {activate(){
      finish()
      ring.style.transition='none'
      select(center)
      if(reduce)return
      for(const t of tiles){
        const {e:x,f:y}=t.transform.baseVal.getItem(0).matrix
        t.animate([{transform:`translate(${o[0]+.72*(x-o[0])}px,${o[1]+.72*(y-o[1])}px) scale(.7)`,opacity:0},
          {transform:`translate(${x}px,${y}px) scale(1)`,opacity:1}],
          {duration:660,delay:140*t.dataset.ring,fill:'backwards',easing:'cubic-bezier(.2,.7,.2,1)'})
      }
      ring.style.transition='transform .55s cubic-bezier(.22,.72,.22,1)'
      ring.animate([{strokeDasharray:`0 ${2*PI*u}`},{strokeDasharray:`${2*PI*u} ${2*PI*u}`}],
        {duration:1100,delay:860,fill:'backwards',easing:'ease-in-out'})
    }}
  }

  // A connected set K through x. In polar coordinates around x, the union of the unit disks around the points of K
  // and their intersection are both star-shaped, so the cleared region lies between two graphs.
  figuresByKey.barrier=section=>{
    const w=560,h=236,u=88,o=[262,122]
    const K=[...Array(81)].map((_,i)=>{const t=i/80;return [.5*t+.035*sin(9*t)*(t<1),.2*t+.06*sin(13*t)*t]})
    const exit=([a,b],f)=>{const p=a*cos(f)+b*sin(f);return p+sqrt(p*p+1-a*a-b*b)}
    // Cache the envelope of each prefix so dragging backwards also removes its trail.
    const directions=Array.from({length:360},(_,i)=>i*PI/180)
    const outer=directions.map(()=>1),inner=outer.slice()
    const outline=radii=>'M'+radii.map((r,i)=>[n(o[0]+u*r*cos(directions[i])),n(o[1]-u*r*sin(directions[i]))]).join('L')+'Z'
    const bands=K.map(q=>{
      directions.forEach((f,i)=>{
        const r=exit(q,f)
        outer[i]=max(outer[i],r);inner[i]=min(inner[i],r)
      })
      return outline(outer)+outline(inner)
    })
    const at=([x,y])=>[o[0]+u*x,o[1]-u*y],z=at([1.27,-.06]),end=at(K[80])
    const plate=drawing(section,w,h,`<svg viewBox="0 0 ${w} ${h}" style="cursor:ew-resize;touch-action:pan-y" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="80" aria-label="Move the unit circle along K. A short wiggly curve K leaves x to the right. The region cleared by K is a crescent outside the unit circle around x on the right and a crescent inside it on the left.">
      <path fill-rule="evenodd" fill="#e9dcc3" stroke="#b7a581" stroke-width=".7" class="band"/>
      <circle cx="${o[0]}" cy="${o[1]}" r="${u}" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="2 4"/>
      <circle class="sweep" r="${u}" fill="none" stroke="${red}" stroke-width="1.3"/>
      <path class="distances" d="M${o.join(' ')}L${z.join(' ')}M${end.join(' ')}L${z.join(' ')}" stroke="currentColor" stroke-width=".9" fill="none"/>
      <path d="M${K.map(q=>at(q).map(n).join(' ')).join('L')}" stroke="${red}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${o[0]}" cy="${o[1]}" r="3.2" fill="currentColor"/><circle cx="${z[0]}" cy="${z[1]}" r="3.2" fill="currentColor" class="sample"/><circle class="handle" r="5" stroke="#faf7f0" stroke-width="1.5" fill="${red}"/></svg>`,
      [[o[0]-11,o[1]+3,'x'],[z[0]+1,z[1]+14,'z'],[end[0]-10,end[1]-15,'K','red'],[o[0]+54,o[1]+15,'>1'],[end[0]+21,end[1]-9,'<1'],[o[0]+163,o[1]-58,'\\Delta(K)','soft'],[o[0]-118,o[1]+40,'\\Delta(K)','soft']],
      'Drag the red point along $K$. Its unit circle sweeps out the shaded region $\\Delta(K)$.')
    const svg=plate.querySelector('svg'),band=svg.querySelector('.band'),sweep=svg.querySelector('.sweep'),handle=svg.querySelector('.handle')
    const details=plate.querySelectorAll('.distances,.sample,.tag:not(.red)')
    let index=-1,drag=null
    const show=i=>{
      if(index===i)return
      index=i
      const [x,y]=at(K[i])
      band.setAttribute('d',bands[i])
      for(const el of [sweep,handle])el.setAttribute('transform',`translate(${x} ${y})`)
      sweep.style.opacity=i===80?'.55':'1'
      details.forEach(el=>el.style.opacity=i===80?'1':'0')
      svg.setAttribute('aria-valuenow',i)
    }
    const move=e=>{
      const x=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse()).x
      show(K.reduce((best,p,i)=>Math.abs(at(p)[0]-x)<Math.abs(at(K[best])[0]-x)?i:best,0))
    }
    svg.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return
      drag=e.pointerId;svg.setPointerCapture(drag);move(e)
    }
    svg.onpointermove=e=>{if(e.pointerId===drag)move(e)}
    svg.onlostpointercapture=()=>{drag=null}
    svg.onkeydown=e=>{
      const to={ArrowLeft:index-2,ArrowRight:index+2,ArrowDown:index-2,ArrowUp:index+2,Home:0,End:80}
      if(!Object.hasOwn(to,e.key))return
      e.stopPropagation();e.preventDefault();show(max(0,min(80,to[e.key])))
    }
    show(80)
    return {activate(){show(80)}}
  }

  // The region without X and Y. The reader drags z, and its two arms e and v follow.
  figuresByKey.sectors=section=>{
    const w=560,h=282,u=72,o=[280,141]
    const plate=drawing(section,w,h,`<svg viewBox="0 0 ${w} ${h}" style="touch-action:none" role="img" aria-label="Six sectors around x in which X and Y alternate, the shaded region without X and Y, and a point z that is the sum of two unit vectors e and v.">
      <path transform="translate(${o}) scale(${u})" vector-effect="non-scaling-stroke" fill-rule="evenodd" fill="#e9dcc3" stroke="#b7a581" stroke-width=".7" d="${flower}"/>
      ${[0,1,2,3,4,5].map(k=>`<path transform="translate(${o}) scale(${u})" vector-effect="non-scaling-stroke" fill="none" stroke="${k%2?violet:green}" stroke-width="4" d="${arc(k)}"/>`).join('')}
      <path class="arms" fill="none" stroke="${red}" stroke-width="1.6" stroke-linejoin="round"/>
      <circle cx="${o[0]}" cy="${o[1]}" r="3.2" fill="currentColor"/>
      <circle class="e" r="3.6" fill="currentColor"/><circle class="v" r="3.6" fill="currentColor"/>
      <g class="grip" style="cursor:grab"><circle r="20" fill="transparent"/><circle class="knob" r="6" stroke="${red}" stroke-width="1.8"/></g></svg>`,
      [...[0,1,2,3,4,5].map(k=>[o[0]+.83*u*cos((k+.5)*PI/3),o[1]-.83*u*sin((k+.5)*PI/3),k%2?'Y':'X',k%2?'violet':'green']),[o[0]-11,o[1]+10,'x'],[0,0,'e','move'],[0,0,'v','move'],[0,0,'z','move red']],' ')
    const style=document.createElement('style')
    style.textContent='.drawn .tag.move{text-shadow:0 0 3px #faf7f0,0 0 3px #faf7f0}.drawn .grip:active{cursor:grabbing!important}.drawn .green{color:#4b6f52}.drawn .violet{color:#785889}.scene[data-i] .drawn figcaption{min-height:1.45em}'
    section.append(style)
    const svg=plate.querySelector('svg'),q=s=>svg.querySelector(s),tags=[...plate.querySelectorAll('.move')],caption=plate.querySelector('figcaption')
    const put=(el,x,y)=>{el.setAttribute('cx',x);el.setAttribute('cy',y)}
    const set=(x,y)=>{
      let r=hypot(x,y);const f=atan2(y,x);r=max(.12,min(1.93,r));x=r*cos(f);y=r*sin(f)
      const d=acos(r/2),e=[cos(f+d),sin(f+d)],v=[cos(f-d),sin(f-d)],at=([a,b])=>[n(o[0]+u*a),n(o[1]-u*b)]
      const [E,V,Z]=[at(e),at(v),at([x,y])],on=shaded(x,y)
      q('.arms').setAttribute('d',`M${o}L${E}L${Z}L${V}Z`)
      put(q('.e'),...E);put(q('.v'),...V);q('.grip').setAttribute('transform',`translate(${Z})`)
      q('.knob').setAttribute('fill',on?red:'#faf7f0')
      const side=([a,b],k)=>[o[0]+u*a*k,o[1]-u*b*k]
      ;[side(e,1.2),side(v,1.2),[Z[0]+15*cos(f),Z[1]-15*sin(f)]].forEach(([a,b],i)=>{tags[i].style.left=a/w*100+'%';tags[i].style.top=b/h*100+'%'})
      caption.innerHTML=prose(on?'Drag $z$. Its arms $e$ and $v$ end in sectors of <span class="nw">different colors,</span> so near $z$ only $1,2,3$ are left.':'Drag $z$. Its arms $e$ and $v$ end in sectors of <span class="nw">the same color,</span> so the other may occur near $z$.')
    }
    let held=false
    const move=ev=>{const b=svg.getBoundingClientRect();set(((ev.clientX-b.left)/b.width*w-o[0])/u,(o[1]-(ev.clientY-b.top)/b.height*h)/u)}
    svg.addEventListener('pointerdown',ev=>{held=true;svg.setPointerCapture(ev.pointerId);ev.preventDefault();move(ev)})
    svg.addEventListener('pointermove',ev=>{if(held)move(ev)})
    for(const t of ['pointerup','pointercancel'])svg.addEventListener(t,()=>{held=false})
    for(const t of ['touchstart','touchend'])svg.addEventListener(t,ev=>ev.stopPropagation(),{passive:true})
    set(1.36*cos(2.02),1.36*sin(2.02))
    return {}
  }
})()
