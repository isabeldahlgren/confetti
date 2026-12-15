// Still figures for the informal reading, drawn with the same boards as the formal one.
(()=>{
const {Board,G,start}=FIGS,{ek}=Samc,v=(x,y)=>G.id(x,y),NS='http://www.w3.org/2000/svg'
const make=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.append(e);return e}
const figure=(s,cls,label)=>{s.querySelector('.figure').hidden=true;const f=document.createElement('figure');f.className='diagram plate '+cls;f.setAttribute('role','img');f.setAttribute('aria-label',label);s.append(f);return f}
const cell=(f,cap)=>{const d=document.createElement('div');d.className='cell';f.append(d);const b=document.createElement('div');d.append(b);if(cap){const c=document.createElement('div');c.className='ccap';c.innerHTML=prose(cap);d.append(c)}return b}
const still=draw=>s=>{draw(s);return {}}
const less=(S,...e)=>new Set([...S].filter(x=>!e.includes(x)))

figuresByKey['i-melt']=still(s=>{const f=figure(s,'one','A six by four box filled by one chain and two rings');new Board(cell(f),{G,max:400,pad:22}).set(start)})

figuresByKey['i-move']=still(s=>{
 const f=figure(s,'quad','A swap at the chain end v, with three possible results')
 const V=v(2,1),a=v(3,1),x=v(3,0),y=v(4,1),b=v(2,2),z=v(3,2),at={[V]:['v',-17,20],[a]:['a',10,21],[b]:['b',-19,-8]}
 const one=(cap,m)=>{const B=new Board(cell(f,cap),{G,max:230,pad:22}),lab={...at};if(m){lab[m[2]]=m[2]===y?['y',12,-9]:m[2]===x?['x',-5,26]:['z',11,20]}
  const S=m?Samc.apply(start,m):start;B.set(S,{labels:lab,mark:m?[ek(m[0],m[1])]:[],gaps:m?[ek(m[1],m[2])]:[],hot:m?[]:[V]})}
 one('Before: two rings');one('$+va-ay$: three rings',[V,a,y]);one('$+va-ax$: still two',[V,a,x]);one('$+vb-bz$: one ring',[V,b,z])})

// The whole state space of the 3×2 box with one chain. The top row is the ring with one edge missing.
const S32=Samc.grid(3,2),T32=new Set(Samc.trail([0,1,2,5,4,3],1)),all=Samc.allStates(S32,1),key=all.map(Samc.key)
const find=(...miss)=>key.indexOf(Samc.key(less(T32,ek(...miss))))
const top=[[4,5],[2,5],[3,4],[0,3],[0,1],[1,2]].map(m=>find(...m)),low=[['0-3','1-2','1-4','2-5','3-4'],['0-1','0-3','1-4','2-5','3-4'],['0-3','1-2','1-4','2-5','4-5'],['0-1','0-3','1-4','2-5','4-5']].map(e=>key.indexOf([...e].sort().join(',')))
figuresByKey['i-state']=still(s=>{
 const f=figure(s,'space10','All ten states of the three by two box, with lines for swaps'),W=720,H=268,svg=make('svg',{viewBox:`0 0 ${W} ${H}`},f),w=78
 const nb=all.map(S=>new Set(Samc.swaps(S32,S).map(m=>key.indexOf(Samc.key(Samc.apply(S,m))))))
 // Order the top row along its cycle of swaps, so that neighbours in the row are one swap apart.
 const ring=[top[0]];while(ring.length<6)ring.push([...nb[ring.at(-1)]].find(i=>top.includes(i)&&!ring.includes(i)))
 const at=new Map();ring.forEach((i,j)=>at.set(i,[60+j*120,52]))
 const mean=i=>{const t=[...nb[i]].filter(j=>top.includes(j)).map(j=>at.get(j)[0]);return t.reduce((a,b)=>a+b,0)/t.length}
 const L=[...low].sort((a,b)=>mean(a)-mean(b));L.forEach((i,j)=>at.set(i,[132+j*152,214]))
 const links=make('g',{class:'s10'},svg)
 nb.forEach((n,i)=>n.forEach(j=>{if(i>j)return;const [a,b]=at.get(i),[c,d]=at.get(j),same=b===d,step=same&&Math.abs(a-c)<160,k=b<100?-1:1
  make('path',{d:same&&!step?`M${a},${b+k*22}Q${(a+c)/2},${b+k*(b<100?68:58)} ${c},${d+k*22}`:`M${a},${b}L${c},${d}`},links)}))
 at.forEach(([x,y],i)=>{make('rect',{x:x-w/2,y:y-29,width:w,height:58,rx:6,class:'pad10'},svg);const g=make('foreignObject',{x:x-w/2,y:y-29,width:w,height:58},svg);const d=document.createElement('div');g.append(d);new Board(d,{G:S32,max:w,pad:15}).set(all[i])})})

figuresByKey['i-boxes']=still(s=>{
 const f=figure(s,'one','One ring through all sites of a six by four box'),P=[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[5,1],[5,2],[5,3],[4,3],[4,2],[4,1],[3,1],[3,2],[3,3],[2,3],[2,2],[2,1],[1,1],[1,2],[1,3],[0,3],[0,2],[0,1]].map(p=>v(...p))
 new Board(cell(f),{G,max:370,pad:22}).set(new Set(Samc.trail(P,1)),{tile:true})})

figuresByKey['i-overlap']=still(s=>{
 const f=figure(s,'trio','A state, the landmark ring, and the two laid over each other'),S=all[low[0]],o={G:S32,max:190,pad:24}
 new Board(cell(f,'The state $\\Gamma$'),o).set(S);new Board(cell(f,'The landmark $T$'),o).set(T32,{tile:true});new Board(cell(f,'Both: four black edges'),o).set(S,{T:T32,colour:true})})

figuresByKey['i-transfer']=still(s=>{
 const two=Samc.graph(8,[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[2,4]]),pos=[[0,0],[0,1.1],[1.1,1.1],[1.1,0],[2.1,1.1],[3.2,1.1],[3.2,0],[2.1,0]]
 const f=figure(s,'trio','A gap moves from the left ring to the right one in two swaps'),F=less(new Set(two.edges),ek(2,4)),m=[[2,4,7],[3,2,4]],S0=less(F,ek(2,3)),S1=Samc.apply(S0,m[0]),S2=Samc.apply(S1,m[1]),lab={3:['a',-4,-15],2:['b',-5,28],4:['d',-5,28],7:['c',-4,-15]}
 const one=(cap,S,x={})=>new Board(cell(f,cap),{G:two,pos,max:215,pad:32}).set(S,{labels:lab,gaps:[...F].filter(e=>!S.has(e)),...x})
 one('A gap at $ab$',S0);one('After $+bd-dc$',S1,{mark:[ek(2,4)]});one('After $+ab-bd$',S2)})

figuresByKey['i-breaks']=still(s=>{
 const g=Samc.grid(3,4),P=Samc.graph(13,[...g.edges.map(Samc.ends),[12,1]]);P.pos=[...g.pos,[1,-1]]
 const f=figure(s,'six6','The six states of the box with an extra site, in three pairs'),st=Samc.allStates(P,1),done=new Set()
 st.forEach((S,i)=>{if(done.has(i))return;const N=Samc.apply(S,Samc.swaps(P,S)[0]),j=st.findIndex(t=>Samc.key(t)===Samc.key(N));done.add(i).add(j)
  const d=document.createElement('div');d.className='pr';f.append(d);for(const q of [S,N]){const c=document.createElement('div');d.append(c);new Board(c,{G:P,max:96,pad:16}).set(q,{labels:{12:['p',13,6]}})}d.children[0].insertAdjacentHTML('afterend','<span aria-hidden="true">⇄</span>')})})
})()
