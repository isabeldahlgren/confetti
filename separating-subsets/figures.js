const figuresByKey = Object.create(null)

;(() => {
  const ink = '#17160f', red = '#b32b16', blue = '#36495f'
  const muted = '#6d665a', hair = '#c7bead', paper = '#faf7f0'
  const line = ([x,y],[u,v],color,w=1.8) =>
    `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${color}" stroke-width="${w}"/>`
  const dot = ([x,y],r,fill,stroke=fill,w=1.2) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
  const label = (x,y,str,color=muted,size=15,math=false,anchor='middle') =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}" style="font-family:${math?'KaTeX_Main':'var(--sans)'}">${str}</text>`
  // Progress from 0 to 1 between two times in milliseconds, eased at both ends.
  const ease = (t,from,to) => {
    const k = Math.max(0,Math.min(1,(t-from)/(to-from)))
    return k*k*(3-2*k)
  }
  const mix = ([x,y],[u,v],k) => [x+(u-x)*k,y+(v-y)*k]
  // With a pose function the figure plays once per visit and rests on its last pose.
  function still(key,width,height,maxWidth,description,draw,duration=0,pose=null) {
    figuresByKey[key] = (section,reduce) => {
      const box = section.querySelector('.figure')
      box.querySelector('canvas').style.display = 'none'
      box.insertAdjacentHTML('beforeend',
        `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${description}"
          style="display:block;width:100%;max-width:${maxWidth}px;height:auto;margin:.68em auto .1em">${draw()}</svg>`)
      if(!pose) return {}
      const svg = box.querySelector('svg')
      let start = null, playing = false
      pose(svg,reduce?duration:0)
      return {
        activate() {
          if(reduce) return
          start = null; playing = true
          pose(svg,0)
        },
        paint(now) {
          if(!playing) return
          start ??= now
          const t = Math.min(duration,now-start)
          pose(svg,t)
          if(t===duration) playing = false
        }
      }
    }
  }

  still('step1',440,163,510,
    'Two stars on the same six vertices. Moving the centre from 1 to 2 leaves the red edge joining 1 and 2 in both stars.', () => {
    function star(cx,centre) {
      const p = [[-65,68],[65,68],[-33,12],[33,12],[-33,124],[33,124]].map(([x,y])=>[cx+x,y])
      return `<g class="spokes${centre}">`+p.slice(2).map(q=>line(p[centre],q,blue)).join('')+'</g>'
        + line(p[0],p[1],red,3)
        + p.map((q,i)=>dot(q,i===centre&&!centre?6:4,i===centre&&!centre?ink:paper,ink,1.7)).join('')
        + (centre?'<g class="centre">'+dot(p[1],6,ink,ink,1.7)+'</g>':'')
        + label(cx-82,74,'1',ink,19,true) + label(cx+82,74,'2',ink,19,true)
        + label(cx,156,'Centre at '+(centre+1),muted,16)
    }
    return star(105,0) + star(335,1)
  },2600,(svg,t) => {
    const x = 270+130*ease(t,700,2600)
    svg.querySelectorAll('.spokes1 line').forEach(l=>l.setAttribute('x1',x))
    svg.querySelector('.centre circle').setAttribute('cx',x)
  })

  // Six straight lines and the circle give all seven translates of {0,1,3}.
  const h=100*Math.sqrt(3)
  const plane=[[119,18],[19,18+h],[219,18+h],[69,18+h/2],[119,18+h],[119,18+2*h/3],[169,18+h/2]]
  still('step7',436,218,460,
    'The seven-point Fano plane. The blue line through 0, 1 and 3 and its shift by three, the red circle through 3, 4 and 6, meet only at 3.', () => {
    const p=plane
    const gray=[[0,2],[1,2],[0,4],[1,6],[2,3]]
    return gray.map(([i,j])=>line(p[i],p[j],hair,1.6)).join('')
      + line(p[0],p[1],blue,3)
      + '<g class="image">'+dot(p[5],h/3,'none',red,2.6)+'</g>'
      + p.map(([x,y],i)=>dot([x,y],11,paper,ink,1.15)
        + label(x,y+5.6,i,ink,16,true)).join('')
      + '<g class="image">'+dot(p[3],11,red,red,1.15)+label(p[3][0],p[3][1]+5.6,3,paper,16,true)+'</g>'
      + '<g class="movers">'+[0,1,3].map(i=>dot(p[i],15,'none',blue,2.6)).join('')+'</g>'
      + line([260,60],[284,60],blue,3) + label(295,65,'Original line',blue,16,false,'start')
      + label(295,90,'{0, 1, 3}',ink,19,true,'start')
      + '<g class="image">'+line([260,128],[284,128],red,3) + label(295,133,'Shift by 3',red,16,false,'start')
      + label(295,158,'{3, 4, 6}',ink,19,true,'start')+'</g>'
  },4000,(svg,t) => {
    const k = ease(t,700,2800), shown = ease(t,2800,3500)
    svg.querySelectorAll('.movers circle').forEach((c,j)=>{
      const [x,y] = mix(plane[[0,1,3][j]],plane[[3,4,6][j]],k)
      c.setAttribute('cx',x); c.setAttribute('cy',y)
    })
    svg.querySelector('.movers').setAttribute('opacity',1-ease(t,3400,4000))
    svg.querySelectorAll('.image').forEach(g=>g.setAttribute('opacity',shown))
  })

  const arrow = (x,y) => line([x-18,y],[x+18,y],muted,1.4)
    +line([x+10,y-6],[x+18,y],muted,1.4)+line([x+10,y+6],[x+18,y],muted,1.4)

  still('step16',448,168,500,
    'Each column is a block. The full block moves from column one to column three. The two red positions in columns one and three belong to both selections.', () => {
    const sets=[[15,2,8,1],[4,1,15,2]]
    let svg=arrow(224,75)
    sets.forEach((cols,j)=>{
      const left=22+238*j
      cols.forEach((bits,i)=>{
        const x=left+44*i
        svg+='<rect x="'+(x-16)+'" y="9" width="32" height="122" rx="14" stroke="'+(bits===15?blue:hair)+'" fill="none" stroke-width="1.3"/>'
        for(let k=0;k<4;k++){
          const mask=1<<k
          const color=bits&sets[1-j][i]&mask?red:bits&mask?blue:null
          svg+=dot([x,25+30*k],6.5,color||paper,color||hair)
        }
      })
      svg+=label(left+66,158,j?'Full block moved':'Original selection',muted,15)
    })
    return svg
  })

  const cycle = (n,x) => Array.from({length:n},(_,i)=>{
    const a=(2*i+1)*Math.PI/n
    return [x+61*Math.sin(a),76-61*Math.cos(a)]
  })
  const cycles = [cycle(6,116),cycle(5,338)]
  still('step20',454,172,496,
    'Rings start on alternate points of a six-cycle and a five-cycle and move one step. On the six-cycle every ring lands on an empty point. On the five-cycle one ring lands on a chosen point, at the end of the red edge.', () =>
    cycles.map((points,j)=>{
      const n=points.length
      return points.map((p,i)=>line(p,points[(i+1)%n],blue,1.5)).join('')
        +(j?'<g class="clash">'+line(points[n-1],points[0],red,3)+'</g>':'')
        +points.map((p,i)=>dot(p,8,i%2?paper:blue,blue,1.7)).join('')
        +(j?'<g class="clash">'+dot(points[0],8,red,red,1.7)+'</g>':'')
        +points.filter((_,i)=>i%2===0).map(p=>'<g class="ring">'+dot(p,13,'none',ink,1.6)+'</g>').join('')
        +label(j?338:116,166,j?'One ring hits a chosen point':'Every ring lands on an empty point',j?red:muted,14)
    }).join(''),3000,(svg,t) => {
    const k = ease(t,700,2500), rings = svg.querySelectorAll('.ring circle')
    let r = 0
    for(const points of cycles) for(let i=0;i<points.length;i+=2) {
      const [x,y] = mix(points[i],points[(i+1)%points.length],k)
      rings[r].setAttribute('cx',x); rings[r].setAttribute('cy',y); r++
    }
    svg.querySelectorAll('.clash').forEach(g=>g.setAttribute('opacity',ease(t,2400,3000)))
  })
})()
