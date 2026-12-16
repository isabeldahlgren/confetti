const figuresByKey = Object.create(null)
;(()=>{
  // The prelude and three drawings, which play once on arrival and then rest. Everything else is set as mathematics.
  const red='#b32b16', ink='#17160f', muted='#6d665a', paper='#faf7f0', blue='#36495f', hair='#c7bead', edge='#b3ab9c'
  const line=(x,y,X,Y,color=muted,w=1)=>`<path d="M${x} ${y}L${X} ${Y}" stroke="${color}" stroke-width="${w}" fill="none"/>`
  const curve=(pts,color,w)=>`<path d="M${pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}" stroke="${color}" stroke-width="${w}" fill="none"/>`
  // Labels: letters are set in math italic, _ and ^ take one character or a {group}.
  function rich(t,size){
    let out='',shift=0,before=''
    for(const m of t.matchAll(/([_^])(?:\{([^}]*)\}|(.))|([^_^]+)/g)){
      const s=m[2]??m[3]??m[4],to=m[1]==='_'?size*.22:m[1]==='^'?-size*.36:0
      const set=s.replace(/[A-Za-zσΨ]+|[^A-Za-zσΨ]+/g,w=>/[A-Za-zσ]/.test(w)?`<tspan font-family="KaTeX_Math,serif" font-style="italic">${w}</tspan>`:w)
      // A superscript next to a subscript is stacked over it.
      const back=m[1]&&before?` dx="${(-before.length*size*.36).toFixed(2)}"`:''
      out+=`<tspan dy="${(to-shift).toFixed(2)}"${back} ${m[1]?`font-size="${(size*.7).toFixed(1)}"`:''}>${set}</tspan>`
      shift=to;before=m[1]&&!before?s:''
    }
    return out
  }
  const label=(x,y,t,size,c,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${c}" font-family="KaTeX_Main,Georgia,serif">${t}</text>`
  const tex=(x,y,t,size=17,c=ink,anchor='middle')=>label(x,y,rich(t,size),size,c,anchor)
  const node=(x,y,t,c=ink,r=19,size=18)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${paper}" stroke="${c}" stroke-width="1.5"/>`+(t?tex(x,y+size/3,t,size,c):'')
  const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="6" fill="${red}" stroke="${paper}" stroke-width="1.5"/>`
  const arrow=(x,y,X,Y,c,w=2)=>{
    const a=Math.atan2(Y-y,X-x),L=Math.hypot(X-x,Y-y);if(L<2)return ''
    const h=Math.min(7,L),bx=X-h*Math.cos(a),by=Y-h*Math.sin(a),s=h*.45
    return line(x,y,bx,by,c,w)+`<path d="M${X} ${Y}L${bx-s*Math.sin(a)} ${by+s*Math.cos(a)}L${bx+s*Math.sin(a)} ${by-s*Math.cos(a)}Z" fill="${c}"/>`
  }
  function drawing(section,w,h,name){
    const figure=section.querySelector('.figure'),canvas=figure.querySelector('canvas')
    canvas.hidden=true;canvas.style.display='none'
    figure.insertAdjacentHTML('afterbegin',`<svg role="img" aria-label="${name}" viewBox="0 0 ${w} ${h}" style="display:block;width:100%;max-width:${Math.round(w*1.16)}px;max-height:clamp(170px,36svh,400px);margin:.9em auto .7em;height:auto;overflow:visible"></svg>`)
    return figure.querySelector('svg')
  }
  const ease=t=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,t)))
  // Runs draw(t) for t from 0 to 1 each time the scene opens, or shows the end at once.
  function once(ms,reduce,draw){
    let start=null
    return {stop(){start=null},scene:{
      activate(){if(reduce)return draw(1);start=performance.now();draw(0)},
      paint(now){if(start===null)return;const t=Math.max(0,Math.min(1,(now-start)/ms));draw(t);if(t===1)start=null}}}
  }
  const column=(n,mid,gap)=>[...Array(n)].map((_,i)=>mid+gap*(i-(n-1)/2))
  const connect=(xs,ys)=>xs.slice(1).map((X,i)=>ys[i].map(y=>ys[i+1].map(Y=>line(xs[i],y,X,Y,edge,1.1)).join('')).join('')).join('')

  // A rotation of the two hidden forms takes (1,0) to (cos θ,sin θ).
  // Read the output along that circle, against the same angle on the right.
  // A new degree first bends the level curves, then the point makes one trip along the circle.
  figuresByKey.cover=(section,reduce)=>{
    const get=q=>section.querySelector(q),pane=get('.engraving'),story=get('.story')
    get('.output').remove()
    const abstract=get('.abstract p')
    function resize(){
      abstract.classList.toggle('more-below',abstract.scrollTop+abstract.clientHeight<abstract.scrollHeight-1)
    }
    abstract.addEventListener('scroll',resize)
    new ResizeObserver(resize).observe(abstract)
    pane.className='rotation'
    const heads=document.createElement('div'),nav=document.createElement('div')
    heads.className='heads';nav.className='steps-nav'
    pane.before(heads);story.after(nav)
    nav.innerHTML='<div class="dots"></div>'
    nav.append(get('.instruction'))
    const dots=get('.dots')
    const panes=[...story.children]
    panes.forEach((p,i)=>{
      const title=document.createElement('h2'),em=p.querySelector('em')
      title.append(...em.childNodes);heads.append(title)
      em.remove();p.querySelector('b').remove()
      const button=document.createElement('button')
      button.setAttribute('aria-label','Part '+(i+1)+' of 3')
      button.onclick=()=>{if(i===current)replay();setCover([0,.45,1][i])}
      dots.append(button)
    })
    const {PI,cos,sin,abs,min,max}=Math,rad=PI/180
    const X=t=>370+t*2,Y=f=>212-150*f
    const angles=Array.from({length:361},(_,i)=>i*rad)
    const ticks=[0,45,90].map(t=>line(X(t),Y(0),X(t),Y(1),hair,.7)+label(X(t),235,t+'°',16,muted)).join('')
    pane.innerHTML=`<svg viewBox="0 0 600 272" role="img">
      <defs>
        <radialGradient id="wash"><stop offset="55%" stop-color="white"/><stop offset="100%" stop-color="white" stop-opacity="0"/></radialGradient>
        <linearGradient id="ends"><stop stop-color="white" stop-opacity="0"/><stop offset=".18" stop-color="white"/><stop offset=".82" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
        <mask id="field"><ellipse cx="135" cy="137" rx="143" ry="135" fill="url(#wash)"/></mask>
        <mask id="fade"><rect x="338" y="35" width="244" height="190" fill="url(#ends)"/></mask>
      </defs>
      <g mask="url(#field)">
        <g class="levels"></g>
        ${line(-5,137,280,137,muted,.85)+line(135,0,135,270,muted,.85)}
      </g>
      <path class="unit" fill="none" stroke="${blue}" stroke-width="4.5" stroke-opacity=".55" stroke-linejoin="round"/>
      <circle cx="135" cy="137" r="90" stroke="${ink}" stroke-width="1.45" fill="none"/>
      ${tex(258,156,'a',18,muted)+tex(120,26,'b',18,muted)}
      <g mask="url(#fade)">
        ${[0,.5,1].map(y=>line(310,Y(y),610,Y(y),hair,.8)).join('')}
        <path class="squares" d="M310 ${Y(1)}H610" stroke="${blue}" stroke-width="1.3" stroke-dasharray="5 4" fill="none"/>
        <path class="wave" fill="none" stroke="${red}" stroke-width="2.2"/>
      </g>
      <g class="ticks">${ticks}</g>
      ${[0,.5,1].map(y=>label(324,Y(y)+5,String(y),16,muted,'end')).join('')}
      <g class="formula"></g><g class="level-name" font-family="var(--sans)" font-size="13" fill="${blue}"><text text-anchor="start">output 1</text></g><g class="selection"></g>
    </svg>`
    const svg=get('.rotation svg'),levels=get('.levels'),wave=get('.wave'),selection=get('.selection')
    const unit=get('.unit'),name=get('.level-name text'),squares=get('.squares')
    let current=-1,theta=45,target=45,last=0,drawn='',degree=2,morph=null,sweep=null
    // Between whole degrees the absolute values keep the powers real.
    const output=(t,r)=>abs(cos(t*rad))**r+abs(sin(t*rad))**r
    const reach=(t,r)=>output(t/rad,r)**(-1/r)
    const around=radius=>curve(angles.map(t=>{const q=radius(t);return [135+q*cos(t),137-q*sin(t)]}),hair,.8)
    function shape(r){
      // Each contour has the same output everywhere along it. The blue one has output 1.
      levels.innerHTML=Array.from({length:19},(_,j)=>around(t=>(j+1)*7.5*reach(t,r))).join('')
      unit.setAttribute('d',angles.map((t,i)=>{const q=90*reach(t,r);return (i?'L':'M')+(135+q*cos(t)).toFixed(1)+' '+(137-q*sin(t)).toFixed(1)}).join('')+'Z')
      wave.setAttribute('d',Array.from({length:601},(_,i)=>{
        const t=i/4-30
        return (i?'L':'M')+X(t)+' '+Y(output(t,r)).toFixed(3)
      }).join(''))
      const q=90*reach(28*rad,r)+9
      name.setAttribute('x',135+q*cos(28*rad));name.setAttribute('y',137-q*sin(28*rad))
      squares.style.opacity=min(1,(r-2)/1.5)
    }
    // From 45° back to 0°, across to 90°, and home again.
    const trip=[[0,45],[.24,0],[.74,90],[1,45]]
    const along=t=>{const i=trip.findIndex(k=>k[0]>=t),[a,x]=trip[i-1]||trip[0],[b,y]=trip[i||1];return x+(y-x)*ease((t-a)/(b-a))}
    function replay(){if(!reduce)sweep={start:null}}
    function paint(now,p){
      const index=p<.2?0:p<.62?1:2,r=[2,4,38][index]
      const dt=min(.06,(now-last)/1000);last=now
      if(index!==current){
        // Nothing moves until the reader has chosen a part.
        if(current>=0&&!reduce){morph={from:degree,start:now};replay();target=45}else{degree=r;shape(r)}
        current=index;drawn=''
        panes.forEach((el,i)=>{
          heads.children[i].classList.toggle('on',i===index)
          dots.children[i].setAttribute('aria-current',String(i===index))
        })
        get('.formula').innerHTML=tex(460,36,'a^{'+r+'} + b^{'+r+'}',21)
      }
      if(morph){
        const t=(now-morph.start)/(index===2?2400:1600)
        degree=t<1?morph.from*(r/morph.from)**ease(t):r
        shape(degree);if(t>=1)morph=null
      }
      if(sweep&&!morph){
        sweep.start??=now+250
        const t=(now-sweep.start)/3600
        theta=target=t<=0?45+(theta-45)*.8:along(min(1,t))
        if(t>=1)sweep=null
      }else theta=reduce||abs(target-theta)<.01?target:target+(theta-target)*Math.exp(-dt/.075)
      const state=degree+' '+theta
      if(drawn===state)return
      drawn=state
      const x=135+90*cos(theta*rad),y=137-90*sin(theta*rad),value=output(theta,degree)
      selection.innerHTML=`<g stroke-dasharray="3 4">${line(x,137,x,y,muted,1)+line(135,y,x,y,muted,1)+line(X(theta),212,X(theta),Y(value),red,1)}</g>`+
        line(135,137,x,y,red,1.8)+dot(x,y)+dot(X(theta),Y(value))
      if(!morph&&!sweep)svg.setAttribute('aria-label',`Degree ${r}. At ${theta.toFixed(1)} degrees on the unit circle the output is ${Number(value.toPrecision(4))}. ${index?'The curve with output one lies outside the circle, and the output dips between zero and ninety degrees.':'The curve with output one is the circle itself, so the output stays at one throughout the rotation.'}`)
    }
    function follow(e){
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
      const t=x<295?Math.atan2(max(0,137-y),max(0,x-135))/rad:(x-370)/2
      sweep=null;target=max(0,min(90,t))
    }
    svg.onpointermove=svg.onpointerdown=follow
    svg.onpointercancel=svg.onpointerleave=()=>{target=45}
    svg.onpointerup=e=>{if(e.pointerType!=='mouse')target=45}
    return {paint,resize}
  }

  // ───────────── The classic picture, annotated with widths, matrices and degrees
  figuresByKey.powers=(section,reduce)=>{
    const svg=drawing(section,560,276,'A network with widths three, four, four and two. Matrices act between layers and the power acts in each hidden layer.')
    const xs=[64,208,352,496],ys=[3,4,4,2].map(n=>column(n,128,46))
    let s=''
    for(let i=0;i<3;i++)s+='<g>'+connect(xs.slice(i,i+2),ys.slice(i,i+2))+tex(xs[i]+72,18,'W_'+(i+1),18)+'</g>'
    xs.forEach((x,i)=>{
      s+='<g>'
      const hidden=i===1||i===2
      s+=tex(x,18,'d_'+i+' = '+[3,4,4,2][i],16,muted)
      ys[i].forEach((y,j)=>s+=node(x,y,i===0?'x_'+(j+1):hidden?'z^r':'',hidden?red:ink,17,16))
      s+=tex(x,240,['x','h_1 = σ(W_1x)','h_2 = σ(W_2h_1)','W_3h_2'][i],16)
      s+=label(x,266,'degree '+rich(['1','r','r^2','r^2'][i],15),15,muted)
      s+='</g>'
    })
    svg.innerHTML=s
    // Input, matrix, layer, matrix, layer, in the order the network computes them.
    const parts=[...svg.children],order=[3,0,4,1,5,2,6].map(i=>parts[i])
    return once(3600,reduce,t=>order.forEach((g,i)=>g.style.opacity=ease(t*8-i))).scene
  }

  // ───────────── (ax₁+bx₂)²: two weights, and a cone in the space of three coefficients
  figuresByKey.freedom=(section,reduce)=>{
    const svg=drawing(section,520,262,'A point in the plane of two weights and its image on a cone of coefficient vectors.')
    const cx=92,cy=152,R=68,ax=366,ay=248,H=150,W=112
    // (A,B,C)=(a²,2ab,b²) lies on s²=u²+v² with s=A+C, u=A−C, v=B.
    const proj=(A,B,C)=>[ax+W*((A-C)*.94+B*.34),ay-H*(A+C)+W*.3*((A-C)*.34-B*.94)]
    const at=(a,b)=>proj(a*a,2*a*b,b*b),ring=s=>[...Array(61)].map((_,i)=>{const f=i/60*Math.PI;return at(Math.sqrt(s)*Math.cos(f),Math.sqrt(s)*Math.sin(f))})
    const cone=[.25,.5,.75,1].map(s=>curve(ring(s),s===1?muted:hair,s===1?1.2:.9)).join('')+[...Array(12)].map((_,i)=>{const f=i/12*Math.PI;return line(ax,ay,...at(Math.cos(f),Math.sin(f)),hair,.8)}).join('')
    function draw(a,b){
      const p=at(a,b),x=cx+R*a,y=cy-R*b,k=.11,[A,B,C]=[a*a,2*a*b,b*b],o=proj(.36,0,.36)
      let s=label(cx,50,'Weights',15,muted)+label(ax,14,'Coefficients',15,muted)
      s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#fffdf8" stroke="${hair}"/>`+line(cx-R,cy,cx+R,cy,hair)+line(cx,cy-R,cx,cy+R,hair)+tex(cx+R+11,cy+5,'a')+tex(cx,cy-R-7,'b')
      s+=arrow(x,y,x+30,y,red)+arrow(x,y,x,y-30,blue)+dot(x,y)+arrow(192,cy,240,cy,muted,1.2)+tex(216,cy-12,'Ψ',17,muted)
      s+=cone+arrow(...p,...proj(A+2*a*k,B+2*b*k,C),red)+arrow(...p,...proj(A,B+2*a*k,C+2*b*k),blue)+dot(...p)
      s+=`<circle cx="${o[0]}" cy="${o[1]}" r="4.5" fill="${paper}" stroke="${ink}" stroke-width="1.4"/>`+line(o[0]+6,o[1]+2,472,190,ink,.8)+label(452,206,'out of reach',14,ink,'start')
      svg.innerHTML=s
    }
    // One turn of the weights is two turns of the cone, since (a,b) and (−a,−b) agree.
    const tour=once(11000,reduce,t=>{const f=.367+2*Math.PI*ease(t),q=.836-.1*(1-Math.cos(4*Math.PI*ease(t)));draw(q*Math.cos(f),q*Math.sin(f))})
    let drag=false
    const point=e=>{const m=svg.getScreenCTM();return [((e.clientX-m.e)/m.a-cx)/R,(cy-(e.clientY-m.f)/m.d)/R]}
    const move=e=>{const [a,b]=point(e),n=Math.max(1,Math.hypot(a,b));draw(a/n,b/n)}
    svg.style.touchAction='pan-y'
    svg.onpointerdown=e=>{if(Math.hypot(...point(e))>1.2)return;tour.stop();drag=true;svg.setPointerCapture(e.pointerId);move(e)}
    svg.onpointermove=e=>{if(drag)move(e)};svg.onpointerup=svg.onpointercancel=()=>drag=false
    draw(.78,.3)
    return tour.scene
  }

  // ───────────── One hidden unit rescaled
  figuresByKey.scaling=(section,reduce)=>{
    const svg=drawing(section,470,190,'In a network with widths three, two and one, the weights into one hidden unit are multiplied by c and the weight out of it by c to the minus r.')
    const xs=[40,235,430],ys=[3,2,1].map(n=>column(n,98,n===2?84:60))
    let s=connect(xs,ys)
    ys[0].forEach(y=>s+=line(xs[0],y,xs[1],ys[1][0],red,1.9))
    s+=line(xs[1],ys[1][0],xs[2],ys[2][0],red,1.9)
    const count=connect(xs,ys).split('<path').length-1
    ys.forEach((c,i)=>c.forEach((y,j)=>s+=node(xs[i],y,i===0?'x_'+(j+1):i===1?'z^r':'Σ',i===1&&j===0?red:ink,20)))
    svg.innerHTML=s+tex(132,32,'× c',19,red)+tex(346,58,'× c^{−r}',19,red)
    // c grows and returns. Incoming edges thicken while the outgoing edge thins.
    const edges=[...svg.children].slice(count,count+4)
    return once(3800,reduce,t=>{const c=1+.9*Math.sin(Math.PI*ease(t))**2;edges.forEach((e,i)=>e.setAttribute('stroke-width',i<3?1.9*c:1.9/(c*c)))}).scene
  }
})()
