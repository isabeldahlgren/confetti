const figuresByKey = Object.create(null)
;(()=>{
  // Four drawings. Only the tracing scene moves, and it plays once. Everything else is set as text and mathematics.
  const red='#b32b16', ink='#17160f', muted='#6d665a', paper='#faf7f0', blue='#36495f', hair='#c7bead', sheet='#fffdf8'
  const text=(x,y,t,size,c=ink,anchor='start',font='KaTeX_Main,Georgia,serif',extra='')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${c}" style="font-family:${font}" ${extra}>${t}</text>`
  function drawing(section,w,h,name){
    const figure=section.querySelector('.figure'),canvas=figure.querySelector('canvas')
    canvas.hidden=true;canvas.style.display='none'
    figure.insertAdjacentHTML('afterbegin',`<svg role="img" aria-label="${name}" viewBox="0 0 ${w} ${h}"></svg>`)
    return figure.querySelector('svg')
  }
  const ease=t=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,t)))

  // ───────────── The problem C+D=? of Figures 1 and 4, redrawn on a 300 × 300 canvas
  const ends={left:{A:66,B:113,C:137,D:160,E:184},right:{9:42,7:66,4:113,6:160,8:184}}
  const curves={
    A:[[25,66],[70,54],[114,74],[158,108],[210,111],[277,184]],
    B:[[25,113],[85,181],[122,129],[162,37],[210,66],[277,113]],
    E:[[25,184],[77,168],[129,92],[188,41],[232,42],[277,66]],
    C:[[25,137],[100,100],[158,89],[217,109],[277,160]],
    D:[[25,160],[88,100],[144,150],[195,178],[232,152],[277,42]]
  }
  // A smooth path through the points.
  const smooth=p=>{
    let d=`M${p[0]}`
    for(let i=0;i<p.length-1;i++){
      const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c
      d+=`C${b[0]+(c[0]-a[0])/6} ${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6} ${c[1]-(e[1]-b[1])/6} ${c[0]} ${c[1]}`
    }
    return d
  }
  // c and d are the inked fractions of the two curves; notes and answer are written text.
  function canvas({c=0,d=0,notes='',answer=''}){
    let s=`<rect x=".5" y=".5" width="299" height="299" fill="${sheet}" stroke="${hair}"/>`+text(8,22,'C + D = ?',17)
    for(const k in curves)s+=`<path d="${smooth(curves[k])}" fill="none" stroke="${hair}" stroke-width="1.3"/>`
    const trace=(k,f,col)=>f>0?`<path d="${smooth(curves[k])}" pathLength="1" stroke-dasharray="${f>=1?'none':f+' 2'}" fill="none" stroke="${col}" stroke-width="3.2"/>`:''
    s+=trace('C',c,red)+trace('D',d,blue)
    for(const k in ends.left)s+=text(8,ends.left[k]+5,k,15,k==='C'?red:k==='D'?blue:muted)
    for(const k in ends.right)s+=text(282,ends.right[k]+5,k,15,k==='6'&&c>=1?red:k==='9'&&d>=1?blue:muted)
    s+=`<path d="M10 240H290" stroke="${ink}" stroke-width="1.2"/>`
    return s+text(8,226,notes,17)+text(290,273,answer,19,ink,'end')
  }

  // ───────────── Cover: three moments of one solution, side by side
  figuresByKey.cover=section=>{
    const states=[{},{c:1,notes:'C = 6'},{c:1,d:1,notes:'C = 6,\u2002D = 9',answer:'15'}]
    section.querySelector('.engraving').innerHTML=`<svg role="img" aria-label="Three canvases for the question C plus D. The first shows the untraced curves, the second has curve C inked and the note C equals 6, the third has both curves inked and the answer 15." viewBox="-2 -2 1084 304" style="position:absolute;width:92%;height:88%">${states.map((q,i)=>`<g transform="translate(${390*i} 0)">${canvas(q)}</g>`).join('')}${[0,1].map(i=>`<path d="M${390*i+316} 150h52m-8 -5l8 5l-8 5" fill="none" stroke="${muted}" stroke-width="1.5"/>`).join('')}</svg>`
    const art=section.querySelector('.engraving svg')
    const narrow=matchMedia('(max-width:680px)')
    function fit(){
      art.setAttribute('viewBox',narrow.matches?'778 -2 304 304':'-2 -2 1084 304')
      art.style.maxWidth=narrow.matches?'252px':'870px'
      art.setAttribute('aria-label',narrow.matches?'Curve C ends at 6 and curve D ends at 9. Their sum is 15.':description)
    }
    const description=art.getAttribute('aria-label')
    narrow.addEventListener('change',fit)
    fit()
  }

  // ───────────── The same solution frame by frame: four quarters of C, a note, four quarters of D, a note, the sum
  figuresByKey['trace-then-sum']=(section,reduce)=>{
    const svg=drawing(section,304,304,'Curve C is inked from the letter C to the number 6 and the note C equals 6 is written. Then curve D is inked to 9, and the sum 15 is written below the line.')
    svg.setAttribute('viewBox','-2 -2 304 304')
    svg.classList.add('trace')
    const step=600,frames=11
    let start=null
    function draw(ms){
      const n=Math.min(frames,ms/step),part=(from)=>{const k=Math.max(0,Math.min(4,n-from)),q=Math.floor(k);return (q+ease((k-q)*1.6))/4}
      svg.innerHTML=canvas({c:part(0),d:part(5),notes:n>=10?'C = 6,\u2002D = 9':n>=4.3?'C = 6':'',answer:n>=10.7?'15':''})
    }
    draw(reduce?frames*step:0)
    return {
      activate(){if(reduce)return draw(frames*step);start=performance.now();draw(0)},
      paint(now){if(start===null)return;const ms=Math.max(0,now-start);draw(ms);if(ms>=frames*step)start=null}
    }
  }

  // ───────────── One character cell, 8 × 16 pixels, between noise and target
  figuresByKey['one-frame']=section=>{
    const svg=drawing(section,560,156,'A cell of eight by sixteen pixels at five times. At time zero it is noise. At time one it shows the digit 6.')
    const glyph=['........','........','..####..','.##..##.','##......','##......','##.###..','###..##.','##....##','##....##','##....##','.##..##.','..####..','........','........','........']
    // A fixed pseudo-random normal sample, so that the picture is the same on every visit.
    let seed=7
    const u=()=>{seed=(seed*16807)%2147483647;return seed/2147483647}
    const noise=glyph.map(r=>[...r].map(()=>Math.sqrt(-2*Math.log(u()))*Math.cos(2*Math.PI*u())))
    const a=[255,253,248],b=[23,22,15],px=9.5,w=8*px
    const strip=svg.parentElement
    strip.classList.add('pixel-strip')
    let s=''
    ;[0,.25,.5,.75,1].forEach((t,i)=>{
      const x=4+119*i
      glyph.forEach((row,r)=>[...row].forEach((ch,c)=>{
        const v=t*(ch==='#'?-1:1)+(1-t)*noise[r][c],k=Math.max(0,Math.min(1,(1-v)/2))
        s+=`<rect x="${(x+c*px).toFixed(1)}" y="${(1+r*px).toFixed(1)}" width="${px}" height="${px}" shape-rendering="crispEdges" fill="rgb(${a.map((p,j)=>Math.round(p+(b[j]-p)*k))})"/>`
      }))
      s+=`<rect x="${x}" y="1" width="${w}" height="${16*px}" fill="none" stroke="${hair}"/>`
    })
    svg.innerHTML=s
    const times=['0','1/4','1/2','3/4','1']
    svg.insertAdjacentHTML('afterend',`<div class="pixel-times">${times.map(t=>`<span><i>t</i> = ${t}</span>`).join('')}</div>`)
  }

  // ───────────── The Sum Maze of Figure 4 with two of its shortest paths
  figuresByKey.redrawing=section=>{
    const svg=drawing(section,264,264,'A five by five maze. Two shortest paths from S to G share their first four moves. The red one sums to 30 and the blue one to 28.')
    const rows=['#6#1G','#5212','S#431','875#4','4###5'],z=52
    svg.parentElement.classList.add('maze')
    let s=''
    rows.forEach((r,y)=>[...r].forEach((ch,x)=>{
      s+=`<rect x="${2+x*z}" y="${2+y*z}" width="${z}" height="${z}" fill="${ch==='#'?muted:sheet}" stroke="${hair}"/>`
      if(ch!=='#')s+=text(2+x*z+8,2+y*z+19,ch,17,ink)
    }))
    const at=([x,y],o)=>[2+(x+.5)*z+6+o,2+(y+.5)*z+7+o]
    const route=(p,o,c)=>`<path d="M${p.map(q=>at(q,o).join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`
    s+=route([[0,2],[0,3],[1,3],[2,3],[2,2],[3,2],[4,2],[4,1],[4,0]],3,red)
    s+=route([[0,2],[0,3],[1,3],[2,3],[2,2],[2,1],[3,1],[3,0],[4,0]],-3,blue)
    svg.innerHTML=s
    svg.insertAdjacentHTML('afterend',`<div class="routes">
      <div>Demonstrated path<span>8+7+5+4+3+1+2 = 30</span></div>
      <div>Another shortest path<span>8+7+5+4+2+1+1 = 28</span></div>
    </div>`)
  }
})()
