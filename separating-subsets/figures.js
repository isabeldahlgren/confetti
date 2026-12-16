const figuresByKey = Object.create(null)
;(()=>{
  const red='#b32b16',ink='#17160f',muted='#6d665a',paper='#faf7f0',hair='#c7bead'
  // ───────────── Prelude: a set of four points on a ring of thirteen, and its image under a turn
  // The set is {0,1,2,3}; scrolling slides it to {0,1,3,9}, whose differences give every nonzero residue
  // once, and then draws all thirteen images, the lines of a projective plane of order three.
  // The small plot has one dot for each ordered pair (a,b) of points of the set, at the turn b-a that
  // carries a to b. The stack over a turn is the number of points shared, and there are always 16 dots.
  const N=13,start=[0,1,2,3],end=[0,1,3,9],rest=5
  const mod=x=>((x%N)+N)%N
  const shared=(set,g)=>set.map(a=>mod(a+g)).filter(x=>set.includes(x))
  figuresByKey.cover=(section,reduce)=>{
    const pane=section.querySelector('.engraving'),side=section.querySelector('.output')
    pane.innerHTML='<canvas role="img" aria-label="Thirteen points on a ring. Four consecutive points can be turned off themselves. The points 0, 1, 3 and 9 meet each of their turned copies in exactly one point." style="cursor:crosshair;touch-action:pan-y"></canvas>'
    side.innerHTML='<canvas></canvas><span>Points shared, by turn</span>'
    const canvas=pane.querySelector('canvas'),c=canvas.getContext('2d'),plot=side.querySelector('canvas'),pc=plot.getContext('2d')
    const {PI,sin,cos,abs,max,min,round,exp}=Math
    const smooth=(a,b,x)=>{const v=max(0,min(1,(x-a)/(b-a)));return v*v*(3-2*v)}
    let W=1,H=1,PW=1,PH=1,R=100,ox=0,oy=0,held=null,turn=rest,last=0
    function resize(){
      const d=min(2,devicePixelRatio),fit=(e,x)=>{const w=e.clientWidth,h=e.clientHeight;e.width=max(1,w*d);e.height=max(1,h*d);x.setTransform(d,0,0,d,0,0);return [w,h]}
      ;[W,H]=fit(canvas,c);[PW,PH]=fit(plot,pc)
      const narrow=W<500 // Leaves room for the label beside the ring.
      R=narrow?min(W*.3,H*.36):min(W*.39,H*.385);ox=W*(narrow?.62:.5);oy=H*.5
    }
    const at=(x,r=R)=>{const t=x/N*2*PI-PI/2;return [ox+r*cos(t),oy+r*sin(t)]}
    const shape=set=>{c.beginPath();[...set].sort((a,b)=>a-b).forEach((x,i)=>i?c.lineTo(...at(x)):c.moveTo(...at(x)));c.closePath()}
    const disc=(x,r,fill,stroke,w)=>{c.beginPath();c.arc(...at(x),r,0,2*PI);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
    function draw(p){
      const slide=smooth(.2,.42,p),set=start.map((x,i)=>x+(end[i]-x)*slide),fan=smooth(.64,.92,p)*(N-1)
      const r=max(4.5,min(8,R/26)),g=mod(round(turn))
      c.clearRect(0,0,W,H);c.lineJoin='round'
      c.beginPath();c.arc(ox,oy,R,0,2*PI);c.strokeStyle=hair;c.lineWidth=1;c.stroke()
      for(let k=1;k<N;k++){const v=max(0,min(1,fan-k+1));if(v){c.globalAlpha=.5*v;shape(set.map(x=>x+k));c.strokeStyle=muted;c.lineWidth=1;c.stroke();c.globalAlpha=1}}
      const copy=set.map(x=>x+turn)
      shape(set);c.fillStyle='#b32b1614';c.fill();c.strokeStyle=red;c.lineWidth=2;c.stroke()
      shape(copy);c.strokeStyle=ink;c.lineWidth=1.5;c.stroke()
      for(let x=0;x<N;x++)disc(x,2.6,muted)
      for(const x of copy)disc(x,r+4.5,paper,ink,1.6),disc(x,2.6,muted)
      for(const x of set)disc(x,r,red)
      c.textAlign='center';c.textBaseline='middle';c.fillStyle=muted;c.font=`${max(13,min(19,R/11))}px KaTeX_Main,serif`
      for(let x=0;x<N;x++)c.fillText(x,...at(x,R+r+max(13,R*.11)))
      // The count is a statement about the two sets at rest, so it waits while the points slide.
      c.textAlign='left';c.textBaseline='alphabetic'
      const sans='-apple-system,BlinkMacSystemFont,Inter,system-ui,sans-serif'
      c.font='14px '+sans;c.fillStyle=ink;c.fillText(g?'Turn by '+g:'No turn',16,28)
      if(slide===0||slide===1){const n=shared(slide?end:start,g).length;c.font='13px '+sans;c.fillStyle=n?red:muted;c.fillText(n===0?'No shared point':n===1?'1 shared point':n+' shared points',16,48)}
      drawPlot(slide,g)
    }
    function drawPlot(slide,g){
      pc.clearRect(0,0,PW,PH)
      const step=PW/N,rad=min(step*.36,PH/11),base=PH-9,x=v=>(v+.5)*step
      pc.strokeStyle=hair;pc.lineWidth=1;pc.beginPath();pc.moveTo(0,base+3);pc.lineTo(PW,base+3);pc.stroke()
      pc.fillStyle=red;pc.fillRect(x(g)-step*.4,base+3,step*.8,2)
      for(const d of dots){
        const X=x(d.x+(d.X-d.x)*slide),Y=base-rad-(d.y+(d.Y-d.y)*slide)*rad*2.25
        pc.beginPath();pc.arc(X,Y,rad,0,2*PI);pc.fillStyle=(slide===0||slide===1)&&round(slide?d.X:d.x)===g?red:'#b3ab9c';pc.fill()
      }
    }
    const nearer=(a,to)=>a+round((to-a)/N)*N
    function paint(now,p){
      const dt=min(.05,(now-last)/1000);last=now
      const goal=nearer(held??rest,turn)
      turn+=(goal-turn)*(reduce?1:1-exp(-dt/.09));if(abs(goal-turn)<.002)turn=goal
      draw(p)
    }
    const hold=e=>{const b=canvas.getBoundingClientRect(),x=e.clientX-b.left-ox,y=e.clientY-b.top-oy;if(Math.hypot(x,y)>R*.15)held=mod(round((Math.atan2(y,x)+PI/2)/(2*PI)*N))}
    canvas.onpointerdown=canvas.onpointermove=hold
    canvas.onpointerleave=canvas.onpointercancel=()=>{held=null}
    return {paint,resize}
  }
  // One dot per ordered pair, with its turn and its height in the stack before and after.
  const dots=[],low={},high={}
  for(const i of [0,1,2,3])for(const j of [0,1,2,3]){
    const x=mod(start[j]-start[i]),X=mod(end[j]-end[i])
    dots.push({x,X,y:low[x]=(low[x]??-1)+1,Y:high[X]=(high[X]??-1)+1})
  }

  // On phones, long displayed formulas are set smaller, and scroll sideways if they still do not fit.
  document.head.insertAdjacentHTML('beforeend','<style>@media (max-width:480px){.scene .katex-display{font-size:.8em;overflow-x:auto;overflow-y:hidden;padding:.2em 0}}</style>')

  // ───────────── Still diagrams
  const text=(x,y,t,o='')=>`<text x="${x}" y="${y}" font-family="KaTeX_Main,Georgia,serif" font-size="15" fill="${ink}" text-anchor="middle" ${o}>${t}</text>`
  const it=t=>`<tspan font-family="KaTeX_Math,serif" font-style="italic">${t}</tspan>`
  function still(section,w,h,label,body,caption,narrow){
    section.querySelector('.figure').style.display='none'
    const f=document.createElement('figure');f.className='diagram'+(narrow?' narrow':'')
    f.innerHTML=`<svg role="img" aria-label="${label}" viewBox="0 0 ${w} ${h}">${body}</svg><figcaption>${prose(caption)}</figcaption>`
    section.querySelector('.figure').after(f)
    return {}
  }
  const ease=t=>{const v=Math.max(0,Math.min(1,t));return v*v*(3-2*v)}
  const mix=(a,b,t)=>a+(b-a)*t
  // Draws a figure that plays once each time the scene opens, and then rests.
  function motion(section,reduce,w,h,label,ms,draw,caption,narrow){
    still(section,w,h,label,'',caption,narrow)
    const svg=section.querySelector('.diagram svg');let from=null
    draw(svg,1)
    return {activate(){if(reduce)return;from=-1;draw(svg,0)},
      paint(now){if(from===null)return;if(from<0)from=now;const t=Math.min(1,(now-from)/ms);draw(svg,t);if(t===1)from=null}}
  }
  // A permutation moves a copy of each graph. The path comes clear; the star always shares an edge.
  figuresByKey.packing=(section,reduce)=>{
    const spot=(cx,i)=>[cx+78*Math.sin(i*2*Math.PI/5),98-78*Math.cos(i*2*Math.PI/5)]
    const graphs=[{cx:110,edges:[[0,1],[1,2],[2,3]],g:[0,2,4,1,3]},{cx:360,edges:[[0,1],[0,2],[0,3],[0,4]],g:[1,0,2,3,4],shared:[0,1]}]
    const path=(a,b,o)=>`<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}" ${o}/>`
    return motion(section,reduce,470,192,'Left, a copy of a path with three edges moves until it shares no edge with the original. Right, a copy of a star moves to a new centre and still shares one edge.',5200,(svg,t)=>{
      svg.innerHTML=graphs.map((G,n)=>{
        const s=ease((t*5.2-.6-n*2.3)/1.9),done=ease((t*5.2-2.5-n*2.3)/.4)
        const at=i=>{const a=spot(G.cx,i),b=spot(G.cx,G.g[i]);return [mix(a[0],b[0],s),mix(a[1],b[1],s)]}
        return (G.shared?path(spot(G.cx,0),spot(G.cx,1),`stroke="${red}" stroke-opacity="${.2*done}" stroke-width="14" stroke-linecap="round"`):'')
          +G.edges.map(([i,j])=>path(spot(G.cx,i),spot(G.cx,j),`stroke="${ink}" stroke-width="2"`)).join('')
          +[0,1,2,3,4].map(i=>{const [x,y]=spot(G.cx,i);return `<circle cx="${x}" cy="${y}" r="5" fill="${ink}" stroke="${paper}" stroke-width="2"/>`}).join('')
          +G.edges.map(([i,j])=>path(at(i),at(j),`stroke="${red}" stroke-width="2.2" stroke-dasharray="6 4"`)).join('')
          +[0,1,2,3,4].map(i=>{const [x,y]=at(i);return `<circle cx="${x}" cy="${y}" r="3" fill="${red}"/>`}).join('')
      }).join('')
    },'The dashed copy starts on top of the graph. Left: it comes clear. Right: with the centre moved, one edge is still shared.',true)
  }
  // Row g marks the image of the set under the turn g. Shaded columns are the set itself.
  figuresByKey.average=section=>{
    const c=15,grid=(x0,set)=>{
      let s=set.map(a=>`<rect x="${x0+a*c}" y="20" width="${c}" height="${N*c}" fill="${red}" fill-opacity=".09"/>`).join('')
      for(let g=0;g<N;g++){
        for(let x=0;x<N;x++){const on=set.includes(mod(x-g)),hit=on&&set.includes(x);s+=`<circle cx="${x0+x*c+c/2}" cy="${20+g*c+c/2}" r="${on?4.6:1}" fill="${hit?red:on?'#b3ab9c':hair}"/>`}
        const k=shared(set,g).length;s+=text(x0+N*c+13,20+g*c+c/2+4.5,k,`style="font-size:13px;fill:${k?ink:muted}"`)
      }
      return s+text(x0+N*c/2,12,`${it('A')} = {${set.join(', ')}}`)
    }
    return still(section,500,218,'Two grids of thirteen rows and columns. The shared points per row are 4, 3, 2, 1, then seven zeros wrapped around by 1, 2, 3 for the first set, and 4 followed by twelve ones for the second.',
      grid(10,start)+grid(272,end),'Rows are the turns $g=0,\\ldots,12$, with $|A\\cap A^g|$ at the end.')
  }
  // The plane of order two, with points 0 to 6 and lines {i,i+1,i+3} modulo 7.
  figuresByKey.plane=(section,reduce)=>{
    const R=88,cx=130,cy=112,pt=(r,d)=>[cx+r*Math.sin(d*Math.PI/180),cy-r*Math.cos(d*Math.PI/180)]
    const P=[pt(R,240),pt(R,120),pt(R,0),pt(R/2,180),pt(R/2,60),[cx,cy],pt(R/2,300)]
    // Each line is listed in the order of its points on the drawing; {3,4,6} is the inscribed circle.
    const route=[[0,3,1],[1,4,2],[2,5,3],null,[4,5,0],[6,5,1],[0,6,2]]
    const line=(i,o)=>route[i]?`<path d="M${P[route[i][0]].join(' ')}L${P[route[i][2]].join(' ')}" fill="none" ${o}/>`:`<circle cx="${cx}" cy="${cy}" r="${R/2}" fill="none" ${o}/>`
    const set=i=>[i,(i+1)%7,(i+3)%7]
    return motion(section,reduce,430,178,'The projective plane with seven points and seven lines. The six images of the line 0, 1, 3 are shown in turn, and each meets it in one point.',6600,(svg,t)=>{
      const g=Math.min(6,1+Math.floor(t*6)),B=set(g),both=B.filter(x=>set(0).includes(x))
      svg.innerHTML=[1,2,3,4,5,6].map(i=>line(i,`stroke="${hair}" stroke-width="1.4"`)).join('')
        +line(0,`stroke="${red}" stroke-width="3.2"`)+line(g,`stroke="${ink}" stroke-width="2.4"`)
        +both.map(x=>`<circle cx="${P[x][0]}" cy="${P[x][1]}" r="15" fill="none" stroke="${red}" stroke-width="1.6"/>`).join('')
        +P.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="10.5" fill="${paper}" stroke="${set(0).includes(i)?red:ink}" stroke-width="1.3"/>`+text(x,y+5,i,`style="font-size:14px"`)).join('')
        +text(258,78,`${it('A')} = {0, 1, 3}`,`text-anchor="start" style="text-anchor:start;fill:${red}"`)
        +text(258,104,`${it('A')} + ${g} = {${[...B].sort().join(', ')}}`,'style="text-anchor:start"')
        +text(258,130,`shared: ${both.join(', ')}`,'style="text-anchor:start"')
    },'The red line is $A$. The black one is its image after adding $1,\\ldots,6$ in turn. The inscribed circle also counts as a line.')
  }
  // Columns are blocks. A filled dot is a point of the set.
  const grid=(x0,y0,a,counts,o={})=>counts.map((n,i)=>{
    const x=x0+i*38,h=a*24+8
    return `<rect x="${x-14}" y="${y0-16}" width="28" height="${h}" rx="14" fill="none" stroke="${hair}"/>`+
      [...Array(a)].map((_,j)=>{const on=(o.from?.[i]??0)<=j&&j<(o.from?.[i]??0)+n;return `<circle cx="${x}" cy="${y0+j*24}" r="6.5" fill="${on?(o.color??red):paper}" stroke="${on?(o.color??red):'#b3ab9c'}" stroke-width="1.2"/>`}).join('')
  }).join('')
  figuresByKey.fullblock=section=>still(section,470,122,'Left, five blocks of four points, the first full and one point in each other block. Right, three blocks of three points with two, two and no points chosen.',
    grid(34,24,4,[4,1,1,1,1])+grid(330,36,3,[2,2,0]),'Columns are blocks. Left: $a=4$, $b=5$ and eight points. Right: $a=b=3$ and four points.')
  // Red points are the set; rings are its image. The first two blocks trade places, the others shift inside.
  figuresByKey.swap=(section,reduce)=>{
    const from=[[0,0],[0,1],[0,2],[1,0],[2,0],[3,0]],to=[[1,1],[1,2],[1,3],[0,3],[2,1],[3,1]]
    const at=([b,j])=>[175+b*40,24+j*24]
    return motion(section,reduce,470,122,'Four blocks of four points holding three, one, one and one points of the set. The image of the set moves to places that the set leaves free.',4200,(svg,t)=>{
      const s=t*4.2
      svg.innerHTML=[0,1,2,3].map(b=>`<rect x="${161+b*40}" y="8" width="28" height="104" rx="14" fill="none" stroke="${hair}"/>`+[0,1,2,3].map(j=>{const on=from.some(p=>p[0]===b&&p[1]===j),[x,y]=at([b,j]);return `<circle cx="${x}" cy="${y}" r="6" fill="${on?red:paper}" stroke="${on?red:'#b3ab9c'}" stroke-width="1.2"/>`}).join('')).join('')
        +from.map((p,i)=>{const v=ease((s-(i<4?.6:2.6))/(i<4?1.8:1.1)),a=at(p),b=at(to[i]);return `<circle cx="${mix(a[0],b[0],v)}" cy="${mix(a[1],b[1],v)}" r="9.5" fill="none" stroke="${ink}" stroke-width="1.8"/>`}).join('')
    },'Here $a=b=4$ and $A$ has $a+b-2=6$ points (red). The rings show its image. The crowded first block trades places with the second, and the last two are freed inside themselves.')
  }
  figuresByKey.pairs=section=>still(section,440,92,'Seven blocks of two points. Two blocks of X are empty, two blocks of Y are full, and three blocks are half full.',
    grid(106,20,2,[0,0,2,2,1,1,1],{from:[0,0,0,0,0,1,0]})+text(125,84,it('X'))+text(201,84,it('Y'))+text(296,84,'one point each'),
    'The set $A$ for $m=7$ and $k=2$. An element that carries it to its complement must send the empty blocks to the full ones.')
})()
