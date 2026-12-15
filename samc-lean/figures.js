// The figures. Each runs on the small model in samc.js: states are sets of edges,
// and every move shown has passed the same tests as the definition of a swap.
const figuresByKey=Object.create(null)
const FIGS=(()=>{
const NS='http://www.w3.org/2000/svg',U=60,{ek,ends}=Samc
const svgEl=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p?.append(e);return e}
let serial=0

class Board{
 constructor(host,{G,pos,extra=[],max=540,pad=34,label='A configuration of chains and rings'}){
  Object.assign(this,{G,pos:pos||G.pos.map(([x,y])=>[x,-y]),S:new Set()})
  const xs=this.pos.map(p=>p[0]*U),ys=this.pos.map(p=>p[1]*U),x0=Math.min(...xs)-pad,y0=Math.min(...ys)-pad
  const w=Math.max(...xs)+pad-x0,h=Math.max(...ys)+pad-y0
  this.svg=svgEl('svg',{class:'board',viewBox:`${x0} ${y0} ${w} ${h}`,role:'img','aria-label':label});this.svg.style.maxWidth=max+'px'
  host.append(this.svg)
  for(const n of ['rings','lattice','lines','hits','dots','labels'])this[n]=svgEl('g',{class:n},this.svg)
  this.E=new Map();this.V=[]
  ;[...G.edges,...extra.map(([a,b])=>ek(a,b))].forEach((e,i)=>{
   const [a,b]=ends(e),A=this.at(a),B=this.at(b),at={x1:A[0],y1:A[1],x2:B[0],y2:B[1]},host=i<G.edges.length
   const o={a,b,host,lat:host?svgEl('line',{...at,class:'lat'},this.lattice):null,gap:svgEl('line',{...at,class:'gapline'},this.lines),on:svgEl('line',{...at,class:'on',pathLength:1},this.lines),hit:svgEl('line',{...at,class:'hit'},this.hits)}
   o.hit.addEventListener('click',()=>this.onEdge?.(e));this.E.set(e,o)
  })
  this.pos.forEach((_,v)=>{
   const [x,y]=this.at(v),g=svgEl('g',{class:'v',transform:`translate(${x},${y})`},this.dots)
   const c=svgEl('circle',{r:4,class:'dot'},g),h=svgEl('circle',{r:20,class:'vhit'},g);h.addEventListener('click',()=>this.onVertex?.(v))
   this.V.push({g,c})
  })
 }
 at(v){return this.pos[v].map(t=>t*U)}
 // S: occupied edges. T: reference tiling, used when colour is set. move: the swap that led here.
 set(S,{T=null,colour=false,gaps=[],mark=[],cand=[],labels={},two=false,bare=false,nolattice=false,move=null,tile=false,hot=[]}={}){
  this.S=S;const d=Samc.degrees(this.G.n,S),Q=x=>new Set(x),gp=Q(gaps),mk=Q(mark),cd=Q(cand)
  this.svg.classList.toggle('nolattice',nolattice);this.svg.classList.toggle('two',two);this.svg.classList.toggle('tile',tile)
  if(move){const [x,y,z]=move;for(const [e,p,q] of [[ek(x,y),x,y],[ek(y,z),z,y]]){const o=this.E.get(e),A=this.at(p),B=this.at(q);if(!o)continue;for(const [k,v] of [['x1',A[0]],['y1',A[1]],['x2',B[0]],['y2',B[1]]])o.on.setAttribute(k,v);o.on.getBoundingClientRect()}}
  for(const [e,o] of this.E){
   const on=S.has(e),t=T?.has(e),cls=['on'];if(on)cls.push('live');else if(colour&&t)cls.push('live','blue')
   if(on&&colour&&!t)cls.push('red');if(mk.has(e))cls.push('mark')
   o.on.setAttribute('class',cls.join(' '));o.gap.setAttribute('class','gapline'+(gp.has(e)&&!on?' show':'')+(cd.has(e)?' show cand':''))
  }
  this.V.forEach(({g},v)=>{const k=d[v];g.setAttribute('class','v '+(bare?'free':k===1?'end':k===2?'mid':k===0&&!S.size?'free':'bad')+(hot.includes(v)?' hot':'')+((this.pos[v][0]+this.pos[v][1])&1?' odd':' even'))})
  this.fill(S);this.tag(labels);return this
 }
 fill(S){
  const want=new Map();for(const c of Samc.components(this.G.n,S))if(c.ring&&c.path.length>3)want.set([...c.path].sort((a,b)=>a-b)+'|'+c.path.length,c.path)
  this.polys??=new Map()
  for(const [k,p] of this.polys)if(!want.has(k)){p.classList.remove('show');this.polys.delete(k);setTimeout(()=>p.remove(),500)}
  for(const [k,path] of want)if(!this.polys.has(k)){const p=svgEl('polygon',{class:'ring',points:path.map(v=>this.at(v).join()).join(' ')},this.rings);this.polys.set(k,p);p.getBoundingClientRect();p.classList.add('show')}
 }
 tag(labels){
  const key=JSON.stringify(labels);if(key===this.lkey)return;this.lkey=key;this.labels.replaceChildren()
  for(const [v,l] of Object.entries(labels)){
   const [t,dx=14,dy=-12]=Array.isArray(l)?l:[l],[x,y]=v.includes('~')?v.split('~').map(Number).map((n,i,a)=>0)&&(p=>[(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2])(v.split('~').map(n=>this.at(+n))):this.at(+v)
   const e=svgEl('text',{x:x+dx,y:y+dy,class:'vlabel'+(t.length>4?' words':'')},this.labels),m=/^(.)_(.+)$/.exec(t)
   if(m){e.append(m[1]);const s=svgEl('tspan',{dy:5,class:'sub'},e);s.textContent=m[2]}else e.textContent=t
  }
 }
}

// The 6×4 box of Figure 1.
const G=Samc.grid(6,4),v=(x,y)=>G.id(x,y),P=a=>a.map(([x,y])=>v(x,y)),trail=Samc.trail
const left=P([[0,0],[1,0],[1,1],[1,2],[1,3],[0,3],[0,2],[0,1]]),right=P([[2,0],[3,0],[4,0],[5,0],[5,1],[4,1],[3,1],[3,2],[4,2],[5,2],[5,3],[4,3],[3,3],[2,3],[2,2],[2,1]])
const T=new Set([...trail(left,1),...trail(right,1)])
const start=new Set([...trail(left,1),...trail(P([[2,2],[3,2],[3,3],[2,3]]),1),...trail(P([[2,1],[2,0],[3,0],[3,1],[4,1],[4,0],[5,0],[5,1],[5,2],[4,2],[4,3],[5,3]]))])
const other=(()=>{const s=new Set(trail(P([[0,0],[0,1],[0,2],[0,3],[1,3],[2,3],[3,3],[4,3],[5,3],[5,2],[4,2],[3,2],[2,2],[1,2],[1,1],[2,1],[3,1],[4,1],[5,1],[5,0],[4,0],[3,0],[2,0],[1,0]])));return s})()
const without=(S,...es)=>{const s=new Set(S);es.forEach(e=>s.delete(e));return s}
const plus=(S,...es)=>new Set([...S,...es])
const nm={vv:v(2,1),a:v(3,1),x:v(3,0),y:v(4,1),b:v(2,2),z:v(3,2),c:v(1,1)}
const names={[nm.vv]:['v',-15,17],[nm.a]:['a',13,17],[nm.x]:['x',0,24],[nm.y]:['y',13,-11],[nm.b]:['b',-16,-9],[nm.z]:['z',13,17],[nm.c]:['c',-15,5]}
const sites={[v(0,1)]:['8 sites',30,-25],[v(3,1)]:['16 sites',30,-25]}
const tally=S=>{const c=Samc.components(G.n,S),n=c.filter(x=>x.ring).length;return n===1?'1 ring':n+' rings'}

// Let the reader swap by clicking a chain end, a neighbour and, if needed, an edge to delete.
function playable(ctx,board,GG,S0,opts=()=>({}),after=()=>{}){
 let S=S0,x=null,y=null
 const draw=(move)=>{
  const all=Samc.swaps(GG,S),m=x===null?[]:all.filter(m=>m[0]===x&&(y===null||m[1]===y))
  board.set(S,{...opts(S),cand:y===null?m.map(m=>ek(x,m[1])):[ek(x,y)],mark:y===null?[]:m.map(m=>ek(y,m[2])),move,hot:y!==null?[x]:x!==null?[x]:all.map(m=>m[0])})
 }
 const doit=m=>{S=Samc.apply(S,m);x=y=null;draw(m);after(S,m)}
 board.onVertex=w=>{
  const all=Samc.swaps(GG,S)
  if(y!==null){const m=all.find(m=>m[0]===x&&m[1]===y&&m[2]===w);if(m)return doit(m)}
  if(x!==null){const ms=all.filter(m=>m[0]===x&&m[1]===w);if(ms.length===1)return doit(ms[0]);if(ms.length){y=w;draw();ctx.say('Now click one of the two marked edges to delete it.');return}}
  y=null;x=all.some(m=>m[0]===w)?w:null;draw();ctx.say(x===null?'Pick an open circle, a chain end.':'Click a site at the end of a dashed edge.')
 }
 board.onEdge=e=>{const [a,b]=ends(e);if(y!==null){const m=Samc.swaps(GG,S).find(m=>m[0]===x&&ek(m[1],m[2])===e&&m[1]===y);if(m)return doit(m)}if(x!==null&&(a===x||b===x))board.onVertex(a===x?b:a)}
 draw();return {set(s){S=s;x=y=null;draw()},get S(){return S}}
}
const quiet=b=>{b.onEdge=b.onVertex=null}
// Play a list of swaps, one after another.
function run(ctx,board,S,moves,opts,{gap=760,first=500,say=()=>''}={}){
 let s=S,i=0;board.set(s,opts(s));say&&ctx.say(say(0,s))
 if(ctx.reduce){for(const m of moves)s=Samc.apply(s,m);board.set(s,opts(s));ctx.say(say(moves.length,s));return}
 const tick=()=>{if(i>=moves.length)return;s=Samc.apply(s,moves[i++]);board.set(s,{...opts(s),move:moves[i-1]});ctx.say(say(i,s));ctx.later(tick,gap)}
 ctx.later(tick,first)
}
const edit=(ctx,b,get,set)=>{b.onEdge=e=>{const s=new Set(get());s.has(e)?s.delete(e):s.add(e);set(s)}}

const F={}
F.cover=host=>new Board(host,{G,max:560,pad:30,label:'A random sequence of swaps on a six by four box'})

F.move=ctx=>{
 const b=new Board(ctx.host,{G});let p
 return f=>{
  quiet(b);const go=(m,t)=>{b.set(start,{labels:names,cand:[ek(m[0],m[1])],mark:[ek(m[1],m[2])]});const S=Samc.apply(start,m);ctx.later(()=>{b.set(S,{labels:names,move:m,gaps:[ek(m[1],m[2])]});ctx.say(t+': '+tally(S))},ctx.reduce?0:900);ctx.say('Before: 2 rings')}
  if(f==='start'){b.set(start);ctx.say('1 chain, 2 rings, 24 sites')}
  if(f==='options'){b.set(start,{labels:names,cand:[ek(nm.vv,nm.a),ek(nm.vv,nm.b),ek(nm.vv,nm.c)],hot:[nm.vv]});ctx.say('Three free neighbours, six possible moves at v')}
  if(f==='b')go([nm.vv,nm.a,nm.y],'+va −ay')
  if(f==='c')go([nm.vv,nm.a,nm.x],'+va −ax')
  if(f==='d')go([nm.vv,nm.b,nm.z],'+vb −bz')
  if(f==='play'){let n=0;p=playable(ctx,b,G,start,undefined,S=>ctx.say(++n+(n===1?' swap':' swaps')+' · '+tally(S)));ctx.say('Your turn: click an open circle.')}
 }}

let way=null
const route=()=>way??=Samc.route(G,start,S=>Samc.key(S)===Samc.key(other))
F.theorem=ctx=>{
 const b=new Board(ctx.host,{G}),none=new Set()
 return f=>{
  quiet(b)
  if(f==='start'){b.set(start);ctx.say('')}
  if(f==='sites'){b.set(none,{nolattice:true});ctx.say('V: 24 sites and nothing else')}
  if(f==='lattice'){b.set(none);ctx.say('G: the allowed edges')}
  if(f==='connected'){b.set(none,{mark:[]});ctx.say('G in one piece')}
  if(f==='bipartite'){b.set(none,{two:true});ctx.say('Every edge joins a dark site to a light one')}
  if(f==='factor'){b.set(T,{tile:true});ctx.say('T: two rings that cover every site')}
  if(f==='long'){b.set(T,{tile:true,labels:sites});ctx.say('With k = 1 both rings are longer than 2')}
  if(f==='pair'){let k=0;const flip=()=>{b.set(k%2?other:start);ctx.say(k%2?'Γ′: one long chain':'Γ: one chain, two rings');k++;if(!ctx.reduce)ctx.later(flip,2100)};flip()}
  if(f==='route'){const r=route();run(ctx,b,start,r,()=>({}),{say:(i)=>i===0?'Γ':i===r.length?`Γ′, after ${r.length} swaps`:`swap ${i} of ${r.length}`})}
 }}

const bad=(S,ok)=>{const d=Samc.degrees(G.n,S);const i=d.findIndex(x=>!ok(x));return i<0?null:[i,d[i]]}
const diag=[[v(1,1),v(2,2)],[v(1,2),v(2,1)]],crossed=()=>plus(without(T,ek(v(1,1),v(1,2)),ek(v(2,1),v(2,2))),...diag.map(d=>ek(...d)))
F.factor=ctx=>{
 const b=new Board(ctx.host,{G,extra:diag});let S=T
 const set=s=>{S=s;b.set(S);const o=[...S].find(e=>!G.set.has(e)),w=bad(S,x=>x===2);ctx.verdict({sub:!o,deg:!w});ctx.say(w?`One site has degree ${w[1]}. Not a 2-factor.`:o?'An edge outside G is used. Not a 2-factor.':'Both tests pass: a 2-factor')}
 return f=>{edit(ctx,b,()=>S,set);ctx.controls([['Restore',()=>set(T)],['Drop an edge',()=>set(without(T,ek(v(3,0),v(4,0))))],['Use diagonals',()=>set(crossed())],['Another tiling',()=>set(new Set([0,2,4].flatMap(x=>[0,2].flatMap(y=>trail(P([[x,y],[x+1,y],[x+1,y+1],[x,y+1]]),1)))))]])
  set(f==='diagonal'?crossed():f==='drop'?without(T,ek(v(3,0),v(4,0))):T)}}

F.long=ctx=>{
 const b=new Board(ctx.host,{G});let k=1
 const draw=()=>{const ok=2*k<8;b.set(T,{tile:true,labels:sites});ctx.verdict({size:ok});ctx.say(`2k = ${2*k}. `+(ok?'Both rings are longer.':`The ring with 8 sites is not longer than ${2*k}.`))}
 return ()=>{k=1;ctx.range('k',1,5,k,x=>{k=x;draw()});draw()}}

F.state=ctx=>{
 const b=new Board(ctx.host,{G,extra:diag});let S=start
 const set=s=>{S=s;const d=Samc.degrees(G.n,S),n=d.filter(x=>x===1).length,w=bad(S,x=>x===1||x===2),o=[...S].some(e=>!G.set.has(e));b.set(S)
  ctx.verdict({sub:!o,deg:!w,count:n===2});ctx.say(w?`One site has degree ${w[1]}; ${n} ${n===1?'end':'ends'} in all.`:n!==2?`${n} ends, so ${n/2} chains. A state, but for k = ${n/2}.`:o?'An edge outside G is used.':'All three tests pass: a state with k = 1')}
 return f=>{edit(ctx,b,()=>S,set);ctx.controls([['Restore',()=>set(start)],['Branch',()=>set(plus(start,ek(v(1,1),v(2,1))))],['Cut a ring',()=>set(without(start,ek(v(0,1),v(0,2))))],['Use a diagonal',()=>set(plus(without(start,ek(v(2,2),v(2,3)),ek(v(1,1),v(1,2))),ek(...diag[0])))]])
  set(f==='branch'?plus(start,ek(nm.vv,nm.a)):f==='cut'?without(start,ek(v(0,1),v(0,2))):start)}}

// Two chains: here z is already a chain end, so deleting its only edge must be refused.
// (With one chain this cannot happen on a bipartite box, as its ends have different colours.)
const refused=()=>[without(start,ek(v(2,3),v(3,3))),[nm.vv,nm.b,v(2,3)],2]
F.swap=ctx=>{
 const b=new Board(ctx.host,{G}),legal=[nm.vv,nm.a,nm.x];let S=start,t=legal,K=1
 const draw=()=>{
  const [x,y,z]=t,labels={};[['x',x],['y',y],['z',z]].forEach(([n,w])=>{if(w!==undefined)labels[w]=[n,-15,-11]})
  if(z===undefined){b.set(S,{labels,hot:t});ctx.verdict({});ctx.say(`Choose ${t.length===1?'y, the site to attack':'z, the site that loses an edge'}.`);return}
  const d=Samc.degrees(24,S),N=Samc.apply(S,t),c={end:d[x]===1,adj:G.set.has(ek(x,y)),new:!S.has(ek(x,y)),yz:S.has(ek(y,z)),eq:true}
  c.state=Samc.isState(G,K,N)
  b.set(S,{labels,cand:c.adj&&c.new?[ek(x,y)]:[],mark:c.yz?[ek(y,z)]:[],hot:[x]});ctx.verdict(c)
  if(Object.values(c).every(Boolean)){ctx.say('All seven hold: a legal swap');if(!ctx.reduce)ctx.later(()=>{b.set(N,{labels,move:t,gaps:[ek(y,z)]});ctx.later(draw,2200)},1300)}
  else ctx.say((K>1?'Two chains. ':'')+(!c.end?'x is not a chain end.':!c.adj?'x and y are not neighbours in G.':!c.new?'xy is already occupied.':!c.yz?'yz is not an edge of Γ.':'Deleting yz would leave z with no edge.'))
 }
 const use=(state,triple,k=1)=>{ctx.clear();S=state;t=triple;K=k;draw()}
 return f=>{
  b.onVertex=w=>{ctx.clear();if(t.length===3)t=[];if(!t.includes(w))t=[...t,w];draw()}
  ctx.controls([['A legal swap',()=>use(start,legal)],['z is a chain end',()=>use(...refused())],['x is not a chain end',()=>use(start,[nm.c,nm.vv,v(2,0)])]])
  f==='illegal'?use(...refused()):use(start,legal)}}

F.steps=ctx=>{
 const b=new Board(ctx.host,{G}),back=()=>{const r=route(),o=[];for(const [x,y,z] of [...r].reverse())o.push([z,y,x]);return o}
 return f=>{const r=route()
  if(f==='one')run(ctx,b,start,r.slice(0,1),()=>({}),{first:900,say:i=>i?'Γ′, with the witness x, y, z shown by the new and missing edges':'Γ'})
  if(f==='route')run(ctx,b,start,r,()=>({}),{say:i=>i?`refl, then tail × ${i}`:'refl: zero swaps'})
  if(f==='back')run(ctx,b,other,back(),()=>({}),{say:i=>i?`undoing: ${i} of ${r.length}`:'Γ′'})}}

let climb=null
F.overlap=ctx=>{
 const b=new Board(ctx.host,{G}),o=S=>({T,colour:true}),n=S=>Samc.q(T,S)
 return f=>{climb??=Samc.route(G,start,S=>[...S].every(e=>T.has(e)))
  if(f==='climb')run(ctx,b,start,climb,o,{gap:950,first:900,say:(i,S)=>`q = ${n(S)} of at most 23`})
  else{b.set(start,o());ctx.say(f==='count'?`23 edges in Γ, of which ${n(start)} are in T: q = ${n(start)}`:'black: both · red: only Γ · blue: only T')}}}

// ── the state space of a 4×3 box, drawn by height q
const B=Samc.grid(4,3),bt=[[0,0],[1,0],[2,0],[3,0],[3,1],[3,2],[2,2],[2,1],[1,1],[1,2],[0,2],[0,1]].map(p=>B.id(...p)),BT=new Set(trail(bt,1))
let space=null
function buildSpace(GG,T,states){
 const keys=states.map(Samc.key),ix=new Map(keys.map((k,i)=>[k,i])),q=states.map(s=>T?Samc.q(T,s):0)
 const moves=states.map(s=>Samc.swaps(GG,s).map(m=>[ix.get(Samc.key(Samc.apply(s,m))),m])),nb=moves.map(m=>[...new Set(m.map(x=>x[0]))])
 const hi=Math.max(...q),lo=Math.min(...q),rows=[];for(let h=lo;h<=hi;h++)rows.push(q.map((x,i)=>x===h?i:-1).filter(i=>i>=0))
 const X=Array(states.length).fill(.5);rows.forEach(r=>r.forEach((i,j)=>X[i]=(j+.5)/r.length))
 for(let t=0;t<40;t++)rows.forEach(r=>{const w=new Map(r.map(i=>[i,nb[i].length?nb[i].reduce((a,j)=>a+X[j],0)/nb[i].length:X[i]]));r.sort((a,b)=>w.get(a)-w.get(b));const g=Math.min(1/r.length,.085);r.forEach((i,j)=>X[i]=.5+(j-(r.length-1)/2)*g)})
 return {G:GG,T,states,q,moves,nb,X,hi,lo,rows}
}
const getSpace=()=>space??=buildSpace(B,BT,Samc.allStates(B,1))
const reach=(sp,i,cap=99)=>{const seen=new Set([i]),td=[i];while(td.length){const a=td.pop();for(const b of sp.nb[a])if(!seen.has(b)&&sp.q[b]<=cap){seen.add(b);td.push(b)}}return seen}
const pathTo=(sp,i,goal)=>{const pv=new Map([[i,null]]);let L=[i];while(L.length){const N=[];for(const a of L)for(const b of sp.nb[a])if(!pv.has(b)){pv.set(b,a);if(goal(b)){const r=[b];while(pv.get(r[0])!==null)r.unshift(pv.get(r[0]));return r}N.push(b)}L=N}}
function Landscape(ctx){
 const sp=getSpace(),W=470,H=300,x=i=>24+sp.X[i]*(W-60),y=h=>H-26-(h-sp.lo)/(sp.hi-sp.lo)*(H-56)
 const wrap=document.createElement('div');wrap.className='landscape';ctx.host.append(wrap)
 const svg=svgEl('svg',{viewBox:`0 0 ${W} ${H}`,class:'space',role:'img','aria-label':'All 113 states of a four by three box, by overlap with T'});wrap.append(svg)
 const water=svgEl('rect',{x:0,width:W,y:0,height:H,class:'water'},svg),links=svgEl('g',{class:'links'},svg),trace=svgEl('polyline',{class:'trace'},svg),nodes=svgEl('g',{},svg)
 for(let h=sp.lo;h<=sp.hi;h++){const t=svgEl('text',{x:W-4,y:y(h)+4,class:'qlab','text-anchor':'end'},svg);t.textContent=h===sp.hi?'q = '+h:h}
 const L=[];sp.nb.forEach((n,i)=>n.forEach(j=>{if(i<j)L.push([i,j,svgEl('line',{x1:x(i),y1:y(sp.q[i]),x2:x(j),y2:y(sp.q[j])},links)])}))
 const N=sp.states.map((_,i)=>{const c=svgEl('circle',{cx:x(i),cy:y(sp.q[i]),r:4.2,class:'st'},nodes);const h=svgEl('circle',{cx:x(i),cy:y(sp.q[i]),r:9,class:'vhit'},nodes);h.addEventListener('pointerenter',()=>show(i,true));h.addEventListener('pointerleave',()=>base&&base());h.addEventListener('click',()=>{const b=()=>show(i);base=b;b()});return c})
 const mini=document.createElement('div');mini.className='mini';wrap.append(mini);const bd=new Board(mini,{G:B,max:150,pad:22,label:'The selected state'})
 let base=null
 const pick=(sel,inN,line,tr=[])=>{
  N.forEach((c,i)=>c.setAttribute('class','st'+(inN?inN.has(i)?' in':' out':'')+(i===sel?' sel':'')+(tr.includes(i)?' on':'')))
  L.forEach(([a,b,l])=>l.setAttribute('class',inN?(inN.has(a)&&inN.has(b)?'in':'out'):''))
  const top=line===null?H+4:y(line)-9;water.style.transform=`translateY(${top}px)`;trace.setAttribute('points',tr.map(i=>x(i)+','+y(sp.q[i])).join(' '))
 }
 const show=(i,hover)=>{const n=[...reach(sp,i)].filter(j=>sp.q[j]<=sp.q[i]);pick(i,new Set(n),sp.q[i]);bd.set(sp.states[i],{T:BT,colour:true});ctx.say(`q(Γ) = ${sp.q[i]} · N(Γ) has ${n.length} of 113 states`)}
 const at=h=>sp.rows[h-sp.lo],middle=h=>at(h)[Math.floor(at(h).length/2)]
 return f=>{
  base=null
  if(f==='all'){const i=middle(sp.hi);base=()=>{pick(null,null,null);bd.set(sp.states[middle(9)],{T:BT,colour:true});ctx.say('113 states; height is the overlap q')}}
  if(f==='mid')base=()=>show(middle(9))
  if(f==='top'||f==='allbelow')base=()=>show(middle(sp.hi))
  if(f==='gaps')base=()=>{pick(null,new Set(at(sp.hi)),sp.hi);bd.set(sp.states[middle(sp.hi)],{T:BT,colour:true});ctx.say('Twelve states T ∖ D, all with q = 11')}
  if(f==='over')base=()=>{let hit;for(const i of at(9)){const low=reach(sp,i,9),miss=sp.states.map((_,j)=>j).filter(j=>sp.q[j]<=9&&!low.has(j));if(miss.length===4){hit=[i,miss,low];break}}
    const [i,miss]=hit,p=pathTo(sp,i,j=>miss.includes(j)),n=new Set(sp.states.map((_,j)=>j).filter(j=>sp.q[j]<=9));pick(i,n,9,p);bd.set(sp.states[i],{T:BT,colour:true});ctx.say(`A route of ${p.length-1} swaps that has to climb above the line`)}
  base()
 }}
F.nbhd=F.maximal=F.main=Landscape

// ── broken tilings
const oneGap=ek(v(0,1),v(0,2))
F.complete=ctx=>{
 const b=new Board(ctx.host,{G}),D=[ek(v(1,1),v(1,2)),ek(v(3,1),v(3,2))],S=without(T,...D)
 return f=>{if(f==='fill'){b.set(T,{tile:true,mark:D});ctx.say('F: the two missing edges D put back')}else{b.set(S,{gaps:D});ctx.say('Γ with k = 2: four ends, paired along two gaps')}}}

const ringPos=n=>Array.from({length:n},(_,i)=>{const t=-Math.PI*(i+.5)/n*2-Math.PI/2+Math.PI*.6;return [2.05*Math.cos(t),1.55*Math.sin(t)]})
F.transport=ctx=>{
 const n=10,R=Samc.graph(n,Array.from({length:n},(_,i)=>[i,(i+1)%n])),pos=ringPos(n),b=new Board(ctx.host,{G:R,pos,max:430,pad:40})
 const out=(i,k=.36)=>{const p=pos[i];return [p[0]*U*k*.36,p[1]*U*k*.5+5]},lab={}
 for(let i=0;i<=4;i++){const [x0,y0]=[0,1].map(t=>(pos[i][t]+pos[(i+1)%n][t])/2),L=Math.hypot(x0,y0);lab[i+'~'+(i+1)]=['e_'+i,x0/L*20-6,y0/L*20+5]}
 lab[0]=['v_0',pos[0][0]*9-6,pos[0][1]*12+6]
 const e=i=>ek(i,(i+1)%n),S0=without(new Set(R.edges),e(0),e(2)),m1=[2,3,4],m2=[0,1,2],S1=Samc.apply(S0,m1),S2=Samc.apply(S1,m2),g=S=>R.edges.filter(x=>!S.has(x))
 return f=>{const o=(S,x={})=>b.set(S,{gaps:g(S),labels:lab,hot:S===S0?[0]:[],...x})
  if(f==='t0'){o(S0);ctx.say('gaps at e₀ and e₂')}
  if(f==='guard'){o(S0,{mark:[e(4)]});ctx.say('the guard e₄ stays occupied throughout')}
  if(f==='t1'){o(S0);ctx.later(()=>{o(S1,{move:m1});ctx.say('+e₂ −e₃')},ctx.reduce?0:600)}
  if(f==='t2'){o(S1);ctx.later(()=>{o(S2,{move:m2});ctx.say('+e₀ −e₁ · gaps now at e₁ and e₃')},ctx.reduce?0:600)}}}

const two=(()=>{const g=Samc.graph(8,[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[2,4]]);g.pos2=[[0,0],[0,1.25],[1.25,1.25],[1.25,0],[2.55,1.25],[3.8,1.25],[3.8,0],[2.55,0]];g.F=new Set(g.edges.filter(e=>e!==ek(2,4)));return g})()
const abcd={3:['a',-3,-16],2:['b',-5,28],4:['d',-5,28],7:['c',-3,-16]}
F.transfer=ctx=>{
 const b=new Board(ctx.host,{G:two,pos:two.pos2,max:470,pad:42}),S0=without(two.F,ek(2,3)),m=[[2,4,7],[3,2,4]],S1=Samc.apply(S0,m[0]),S2=Samc.apply(S1,m[1]),g=S=>[...two.F].filter(e=>!S.has(e))
 return f=>{const o=(S,x={})=>b.set(S,{gaps:g(S),labels:abcd,...x})
  if(f==='f0'){o(S0);ctx.say('gap at ab')}
  if(f==='bridge'){o(S0,{cand:[ek(2,4)]});ctx.say('bd joins the two rings')}
  if(f==='f1'){o(S0);ctx.later(()=>{o(S1,{move:m[0]});ctx.say('one chain from a to c')},ctx.reduce?0:500)}
  if(f==='f2'){o(S1);ctx.later(()=>{o(S2,{move:m[1]});ctx.say('gap at cd, left ring whole')},ctx.reduce?0:500)}}}

F.edges=ctx=>{
 const A=document.createElement('div'),C=document.createElement('div');ctx.host.append(A,C)
 const b=new Board(A,{G}),c=new Board(C,{G:two,pos:two.pos2,max:470,pad:36});let S=without(T,oneGap),busy=false
 const g=s=>[...T].filter(e=>!s.has(e)),o=s=>({gaps:g(s)})
 const St=without(two.F,ek(2,3),ek(0,1)),mv=[[2,4,7],[3,2,4]],gg=s=>({gaps:[...two.F].filter(e=>!s.has(e))})
 return f=>{busy=false;A.hidden=f!=='pick';C.hidden=f==='pick'
  if(f==='pick'){b.set(S,o(S));ctx.say('One gap. Click any solid edge.');b.onEdge=e=>{if(busy||!S.has(e))return;const goal=without(T,e),k=Samc.key(goal),r=Samc.route(G,S,s=>Samc.key(s)===k);if(!r)return;busy=true;const from=S;S=goal;run(ctx,b,from,r,o,{gap:420,first:120,say:i=>i===r.length?`The gap arrived after ${r.length} ${r.length===1?'swap':'swaps'}`:`swap ${i} of ${r.length}`});ctx.later(()=>busy=false,ctx.reduce?0:r.length*420+150)}}
  if(f==='stuck'){c.set(St,gg(St));ctx.say('Left: every site is an end. Right: room to spare.')}
  if(f==='unstuck')run(ctx,c,St,mv,gg,{gap:1100,first:600,say:i=>['stuck','+bd −dc','+ab −bd · both rings can slide now'][i]})}}

const GATHER={"a":[[5,4,3],[4,3,2],[3,2,8],[8,7,1],[2,8,7],[7,1,0],[1,0,6],[22,21,20],[21,20,14],[14,13,19],[20,14,13],[13,19,18],[19,18,12]],"b":[[6,0,1],[0,1,7],[7,8,2],[1,7,8],[8,2,3],[2,3,4],[3,4,5],[4,5,11],[5,11,10],[11,10,9],[10,9,15],[18,12,6]]}
F.gather=ctx=>{
 const b=new Board(ctx.host,{G}),E=(p,q)=>ek(v(...p),v(...q)),D=without(T,E([4,0],[5,0]),E([4,3],[3,3])),St=without(T,E([0,0],[0,1]),E([0,2],[0,3])),o=s=>({gaps:[...T].filter(e=>!s.has(e))})
 const st={[v(0,0)+'~'+v(0,1)]:['e_1',-26,5],[v(0,2)+'~'+v(0,3)]:['e_2',-26,5]}
 return f=>{if(f==='D'){b.set(D,o(D));ctx.say('T ∖ D: both gaps on the long ring')}
  if(f==='star'){b.set(St,{...o(St),labels:st});ctx.say('T ∖ D∗: gaps gathered on one ring')}
  if(f==='toStar')run(ctx,b,D,GATHER.a,s=>({...o(s),labels:st}),{gap:520,say:i=>i===GATHER.a.length?'T ∖ D∗':`T ∖ D, swap ${i} of ${GATHER.a.length}`})
  if(f==='fromStar')run(ctx,b,St,GATHER.b,s=>({...o(s),labels:i0(s)}),{gap:520,say:i=>i===GATHER.b.length?'T ∖ D′':`from T ∖ D∗, swap ${i} of ${GATHER.b.length}`})}
 function i0(){return {}}}

F.finding=ctx=>{
 const R=Samc.graph(6,[0,1,2,3,4,5].map(i=>[i,(i+1)%6])),pos=[0,1,2,3,4,5].map(i=>{const t=Math.PI/3*i-Math.PI*2/3;return [1.5*Math.cos(t),1.5*Math.sin(t)]}),b=new Board(ctx.host,{G:R,pos,max:340,pad:34}),F0=new Set(R.edges),S=without(F0,ek(0,1),ek(2,3))
 const lab=Object.fromEntries(pos.map((p,i)=>[i,[String(i),p[0]*13-4,p[1]*13+6]]))
 return f=>{if(f==='plain'){b.set(F0,{labels:lab,tile:true});ctx.say('A ring of six sites')}else{b.set(S,{labels:lab,gaps:[ek(0,1),ek(2,3)],mark:f==='bad'?[ek(1,2)]:[],hot:f==='bad'?[1,2]:[]});ctx.say(f==='bad'?'1 and 2 are both ends, joined by a black edge':'k = 2: the edges 01 and 23 are removed')}}}

F.melt=ctx=>{
 const t=document.createElement('div');t.className='fits';ctx.host.append(t);const n=x=>x.toFixed(1),dd=x=>3.29+2.37*x**1.52,us=x=>3.14+2.80*x**1.24
 return f=>{t.innerHTML='<table class="booktabs"><thead><tr><th>'+math('x')+'</th><th>knotted</th><th class="a">lower density</th><th class="b">fully packed</th></tr></thead><tbody>'+[1,2,3,4,5,6].map(x=>`<tr><td>${x}</td><td>${(100*(1-Math.exp(-x))).toFixed(1)}%</td><td class="a">${n(dd(x))}</td><td class="b">${n(us(x))}</td></tr>`).join('')+'</tbody></table>';t.className='fits '+f;ctx.say(f==='intro'?'':'Mean crossing number, computed from the two fitted formulas')}}

// ── a box with one extra site
const pore=(()=>{const g=Samc.grid(3,4),p=Samc.graph(13,[...g.edges.map(ends),[12,1]]);p.pos=[...g.pos,[1,-1]];return p})()
F.islands=ctx=>{
 const A=document.createElement('div'),C=document.createElement('div'),D=document.createElement('div');C.className='six';ctx.host.append(A,C,D)
 const ls=Landscape({...ctx,host:A}),st=Samc.allStates(pore,1),done=new Set(),pairs=[];st.forEach((s,i)=>{if(done.has(i))return;const m=Samc.swaps(pore,s)[0],j=st.findIndex(t=>Samc.key(t)===Samc.key(Samc.apply(s,m)));done.add(i);done.add(j);pairs.push([s,st[j]])})
 for(const [p,q] of pairs){const r=document.createElement('div');r.className='pair';C.append(r);new Board(r,{G:pore,max:105,pad:20}).set(p);r.insertAdjacentHTML('beforeend','<span>⇄</span>');new Board(r,{G:pore,max:105,pad:20}).set(q)}
 const b=new Board(D,{G:pore,max:230,pad:34}),lab={12:['p',15,6],1:['q',12,22],0:['c_1',-22,20],2:['c_2',12,20]}
 return f=>{A.hidden=f!=='whole';C.hidden=f!=='split';D.hidden=f!=='play'
  if(f==='whole'){ls('all');ctx.say('The box without the extra site: 113 states, one piece')}
  if(f==='split')ctx.say('With the extra site: 6 states in 3 separate pairs')
  if(f==='play'){const seen=new Set([Samc.key(pairs[0][0])]);let n=0;playable(ctx,b,pore,pairs[0][0],()=>({labels:lab}),S=>{seen.add(Samc.key(S));ctx.say(`${++n} ${n===1?'swap':'swaps'}, ${seen.size} of 6 states seen`)});ctx.say('1 of 6 states seen')}}}
return {F,Board,G,start,Samc}
})()
