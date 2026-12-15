// Small, dependency-free model of states and swaps. Vertices are integers.
const Samc=(()=>{
 const ek=(a,b)=>a<b?a+'-'+b:b+'-'+a
 const ends=e=>e.split('-').map(Number)
 const graph=(n,pairs)=>{
  const E=[...new Set(pairs.map(([a,b])=>ek(a,b)))],nb=Array.from({length:n},()=>[])
  E.forEach(e=>{const [a,b]=ends(e);nb[a].push(b);nb[b].push(a)})
  return {n,edges:E,set:new Set(E),nb}
 }
 const grid=(w,h)=>{
  const id=(x,y)=>y*w+x,p=[]
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(x+1<w)p.push([id(x,y),id(x+1,y)]);if(y+1<h)p.push([id(x,y),id(x,y+1)])}
  return Object.assign(graph(w*h,p),{w,h,id,pos:Array.from({length:w*h},(_,i)=>[i%w,Math.floor(i/w)])})
 }
 const trail=(vs,closed)=>{const s=[];for(let i=0;i+1<vs.length;i++)s.push(ek(vs[i],vs[i+1]));if(closed)s.push(ek(vs.at(-1),vs[0]));return s}
 const degrees=(n,S)=>{const d=Array(n).fill(0);for(const e of S){const [a,b]=ends(e);d[a]++;d[b]++}return d}
 const nbrs=(S,v)=>{const r=[];for(const e of S){const [a,b]=ends(e);if(a===v)r.push(b);else if(b===v)r.push(a)}return r}
 const isState=(G,k,S)=>{const d=degrees(G.n,S);return [...S].every(e=>G.set.has(e))&&d.every(x=>x===1||x===2)&&d.filter(x=>x===1).length===2*k}
 const apply=(S,[x,y,z])=>{const T=new Set(S);T.delete(ek(y,z));T.add(ek(x,y));return T}
 // Every legal swap +xy-yz: x an endpoint, xy unoccupied, yz occupied, z of degree two.
 const swaps=(G,S)=>{
  const d=degrees(G.n,S),out=[]
  for(let x=0;x<G.n;x++)if(d[x]===1)for(const y of G.nb[x])if(!S.has(ek(x,y)))for(const z of G.nb[y])if(S.has(ek(y,z))&&d[z]===2)out.push([x,y,z])
  return out
 }
 const key=S=>[...S].sort().join(',')
 const q=(T,S)=>[...S].filter(e=>T.has(e)).length
 // Components as vertex lists, with closed set for rings.
 const components=(n,S)=>{
  const nb=Array.from({length:n},()=>[]);for(const e of S){const [a,b]=ends(e);nb[a].push(b);nb[b].push(a)}
  const seen=new Set(),out=[]
  const walk=s=>{const p=[s];seen.add(s);let c=s;for(;;){const m=nb[c].find(v=>!seen.has(v));if(m===undefined)break;seen.add(m);p.push(m);c=m}return p}
  for(let v=0;v<n;v++)if(!seen.has(v)&&nb[v].length<2)out.push({path:walk(v),ring:false})
  for(let v=0;v<n;v++)if(!seen.has(v))out.push({path:walk(v),ring:true})
  return out
 }
 // Shortest swap sequence from S to the first state accepted by goal.
 const route=(G,S,goal,limit=400000)=>{
  if(goal(S))return []
  const prev=new Map([[key(S),null]]);let layer=[S]
  while(layer.length&&prev.size<limit){const nx=[]
   for(const A of layer)for(const m of swaps(G,A)){const B=apply(A,m),kb=key(B);if(prev.has(kb))continue;prev.set(kb,[key(A),m])
    if(goal(B)){const r=[];let c=kb;while(prev.get(c)){const [p,mm]=prev.get(c);r.unshift(mm);c=p}return r}
    nx.push(B)}
   layer=nx}
  return null
 }
 const explore=(G,S)=>{const seen=new Map([[key(S),S]]),links=[];const todo=[S];while(todo.length){const A=todo.pop(),ka=key(A);for(const m of swaps(G,A)){const B=apply(A,m),kb=key(B);links.push([ka,kb]);if(!seen.has(kb)){seen.set(kb,B);todo.push(B)}}}return {states:seen,links}}
 // Every state with k chains, by exhaustive choice of edges.
 const allStates=(G,k)=>{
  const out=[],d=Array(G.n).fill(0),E=G.edges,last=Array(G.n).fill(-1);E.forEach((e,i)=>ends(e).forEach(v=>last[v]=i))
  const cur=[],go=i=>{
   if(i===E.length){if(d.filter(x=>x===1).length===2*k)out.push(new Set(cur));return}
   const [a,b]=ends(E[i])
   if(d[a]<2&&d[b]<2){d[a]++;d[b]++;cur.push(E[i]);if(ok(a,i)&&ok(b,i))go(i+1);cur.pop();d[a]--;d[b]--}
   if(ok(a,i)&&ok(b,i))go(i+1)
  },ok=(v,i)=>last[v]>i||d[v]>0
  go(0);return out
 }
 return {ek,ends,graph,grid,trail,degrees,nbrs,isState,apply,swaps,key,q,components,route,explore,allStates}
})()
if(typeof module!=='undefined')module.exports=Samc
