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

  // ───────────── Prelude: the graph of F = |ℓ₁|^r + |ℓ₂|^r over the plane of the two forms, cut off at F = 1
  // For even r this is the network of widths (3,2,1) with output weights one. Turning the pair (ℓ₁,ℓ₂)
  // preserves F for every angle at r = 2, and for every other r > 2 only by quarter turns, which reorder the
  // units and change a sign. Scrolling takes r from 2 to 4 and then to 38, the first degree covered by Theorem 18.
  figuresByKey.cover=(section,reduce)=>{
    const pane=section.querySelector('.engraving'),side=section.querySelector('.output')
    pane.classList.add('bleed')
    pane.innerHTML='<canvas role="img" aria-label="The graph of a sum of two powers, drawn as a bowl. At degree two it stays the same when the two linear forms turn. At higher degrees it has four corners that turn with them." style="width:100%;height:100%;min-height:0;cursor:grab;touch-action:pan-y"></canvas>'
    side.innerHTML='<figcaption style="max-width:none"><b></b><span></span></figcaption>'
    const canvas=pane.querySelector('canvas'),g=canvas.getContext('2d'),note=side.querySelector('b'),detail=side.querySelector('span')
    const {PI,sin,cos,abs,max,min,pow,round}=Math,quarter=PI/2,tilt=.66,view=.42,tall=1.02
    const smooth=(a,b,x)=>{const v=max(0,min(1,(x-a)/(b-a)));return v*v*(3-2*v)}
    let W=1,H=1,S=100,ox=0,oy=0,r=2,angle=reduce?.42:0,last=0,drag=null,settled=false,move=null,shown=''
    function resize(){
      const d=min(2,devicePixelRatio);W=canvas.clientWidth;H=canvas.clientHeight
      canvas.width=max(1,W*d);canvas.height=max(1,H*d);g.setTransform(d,0,0,d,0,0)
      const wide=innerWidth>900
      S=min(W/(wide?3.7:3.1),H/2.75);ox=W*(wide?.615:.5);oy=H*.5+S*tall*cos(tilt)/2
    }
    // A point with values (p,q) of the turned forms, at height h.
    const place=(p,q,h,a=angle)=>{const t=a+view,x=p*cos(t)-q*sin(t),y=p*sin(t)+q*cos(t);return [ox+S*x,oy-S*(y*sin(tilt)+tall*h*cos(tilt))]}
    const trace=(points,color,width)=>{g.beginPath();points.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.strokeStyle=color;g.lineWidth=width;g.stroke()}
    const level=(h,a)=>[...Array(481)].map((_,i)=>{const f=i/240*PI,c=cos(f),s=sin(f),R=pow(h/(pow(abs(c),r)+pow(abs(s),r)),1/r);return place(R*c,R*s,h,a)})
    // The curve on the bowl where one form has the constant value c. Points gather at the steep ends.
    const slice=(c,first)=>{const end=pow(max(0,1-pow(abs(c),r)),1/r);return [...Array(81)].map((_,i)=>{const v=i/40-1,t=end*Math.sign(v)*(1-(1-abs(v))**3),h=pow(abs(c),r)+pow(abs(t),r);return first?place(c,t,h):place(t,c,h)})}
    function draw(){
      g.clearRect(0,0,W,H);g.lineJoin=g.lineCap='round'
      for(const h of [.04,.12,.24,.4,.6,.8])trace(level(h),'#6d665a59',.8)
      for(let i=-11;i<=11;i++)if(i)for(const first of [true,false])trace(slice(i/12,first),'#6d665a73',.8)
      trace(level(1,0),'#cbbfa9',max(5,min(9,S/28)))
      trace(slice(0,true),red,1.8);trace(slice(0,false),red,1.8);trace(level(1),red,2.2)
      for(const [p,q,n] of [[1,0,'1'],[0,1,'2']]){
        const [x,y]=place(p,q,1),out=1+max(.15,24/S),[X,Y]=place(p*out,q*out,1)
        g.beginPath();g.arc(x,y,max(4.5,min(6.5,S/38)),0,2*PI);g.fillStyle=red;g.fill();g.strokeStyle=paper;g.lineWidth=2;g.stroke()
        g.textAlign='center';g.textBaseline='middle';g.strokeStyle=paper;g.lineWidth=6;g.fillStyle=ink
        g.font='22px KaTeX_Main,serif';g.strokeText('ℓ',X-3,Y);g.fillText('ℓ',X-3,Y)
        g.font='14px KaTeX_Main,serif';g.strokeText(n,X+6,Y+6);g.fillText(n,X+6,Y+6)
      }
    }
    const nearest=a=>round(a/quarter)*quarter
    function paint(now,p){
      const dt=min(.05,(now-last)/1000);last=now
      r=p<=.5?2+2*smooth(.12,.42,p):4*pow(9.5,smooth(.62,.9,p))
      const settle=p>.66
      if(drag===null){
        if(reduce)angle=settle?0:.42
        else{
          if(settle!==settled){settled=settle;move=settle?{from:angle,to:nearest(angle),t:0,ms:1.2}:null}
          // Left alone, the pair makes a quarter turn, rests, and goes on. At the end it comes to rest.
          if(!move&&!settle)move={from:angle,to:(Math.floor(angle/quarter+1e-6)+1)*quarter,t:0,ms:6}
          if(move){move.t+=dt;angle=move.t>=move.ms?move.to:move.from+(move.to-move.from)*ease(move.t/move.ms);if(move.t>=move.ms+(settle?0:1.2))move=null}
        }
      }
      draw()
      const same=r===2||abs(angle-nearest(angle))<1e-9
      const degree=Number.isInteger(r)?`Degree ${r}: dimension ${r===2?5:6} of 6`:`Degree ${r.toFixed(1)}`
      const words=(same?'The same function':'A different function')+'|'+degree+'. Drag the bowl to turn the weights.'
      if(words!==shown){shown=words;[note.textContent,detail.textContent]=words.split('|');note.classList.toggle('same',same)}
    }
    // Quarter turns have no width, so a drag that ends up close to one is drawn onto it.
    canvas.onpointerdown=e=>{drag={x:e.clientX,angle};canvas.setPointerCapture(e.pointerId);canvas.style.cursor='grabbing'}
    canvas.onpointermove=e=>{if(!drag)return;const a=drag.angle+(e.clientX-drag.x)/S;angle=abs(a-nearest(a))<.035?nearest(a):a}
    canvas.onpointerup=canvas.onpointercancel=()=>{drag=null;canvas.style.cursor='grab';move=settled?{from:angle,to:nearest(angle),t:0,ms:1.2}:null}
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
