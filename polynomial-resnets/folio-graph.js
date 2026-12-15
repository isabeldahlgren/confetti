// The results as a graph. An arrow runs from a result to each result whose proof
// cites it; `uses` records those citations as printed. `speaks` lists the
// definitions a statement is phrased in, drawn only for the selected result.
// Example 3.14 is a direct computation, cites nothing and is left to the list.
// Each node is [row, horizontal position from 0 to 104, short name].
const graphNodes={
'3.6':[0,28,'Nondegeneracy'],'3.8':[0,69,'Layer independence'],
'3.10':[1,18,'Degree comparison'],'3.7':[1,40,'Degrees and leading terms'],'3.11':[1,58,'Algebraic independence'],'4.12':[1,80,'Tangents from curves'],
'3.9':[2,9,'Master theorem on fibers'],'3.12':[2,27,'Comparison without biases'],'4.13':[2,77,'Varying the last layer'],'4.3':[2,95,'Last preactivation is fixed'],
'3.1':[3,0,'Uniqueness for degree ≥ 5'],'3.2':[3,18,'Generic fiber with biases'],'3.3':[3,36,'Generic fiber without biases'],'4.2':[3,60,'Regularity without biases'],'4.8':[3,86,'Kernel, row by row'],'4.1':[3,104,'Regularity with biases'],
'3.5':[4,2,'Dimension'],'3.4':[4,20,'Monomial activations'],'4.5':[4,44,'Zero rows are critical'],'4.10':[4,85,'Both preactivations vanish'],'4.9':[4,103,'One preactivation vanishes'],
'3.13':[5,29,'All nondegenerate parameters'],'4.11':[5,56,'A singular point'],'4.6':[5,78,'Critical points, width two']}
const uses={
'3.1':['3.9'],'3.2':['3.9'],'3.3':['3.7','3.11','3.12'],'3.4':['3.2','3.3'],'3.5':['3.1','3.2','3.3'],
'3.9':['3.7','3.10'],'3.12':['3.10'],'3.13':['3.3'],
'4.1':['4.3'],'4.2':['3.11','4.3'],'4.3':['3.7'],'4.5':['4.2'],'4.6':['4.2','4.5','4.9','4.10'],
'4.9':['4.8'],'4.10':['4.8'],'4.11':['3.5','3.7','4.2','4.13'],'4.13':['3.11','4.12']}
const speaks={'3.7':['3.6'],'3.9':['3.6','3.8'],'3.11':['3.8'],'3.13':['3.6'],'4.1':['3.6','3.8'],'4.2':['3.6','3.8'],'4.3':['3.6']}
const usedBy=(id,map=uses)=>Object.keys(graphNodes).filter(k=>map[k]?.includes(id)).sort(byNumber)
function byNumber(a,b){const [x,y]=a.split('.').map(Number),[u,v]=b.split('.').map(Number);return x-u||y-v}
// Everything reached by following `step` from a result, at any distance.
function reach(id,step){
 const found=new Set(),todo=[id]
 while(todo.length)for(const k of step(todo.pop()))if(!found.has(k)){found.add(k);todo.push(k)}
 return found
}

function graphView(){
 return '<div class="graph"><div class="gscroll" tabindex="-1"><div class="gfield"><svg aria-hidden="true"></svg>'+
  Object.entries(graphNodes).map(([id,[row,x,name]])=>'<button type="button" class="gnode k-'+results.get(id).kind.toLowerCase()+'" data-node="'+id+'" aria-pressed="false" style="--x:'+x/104+';--y:'+row/5+'"><b>'+results.get(id).label+'</b><span>'+name+'</span></button>').join('')+
  '</div></div><aside class="gcard" aria-live="polite"></aside></div>'
}
function wireGraph(root){
 const field=root.querySelector('.gfield'),svg=field.querySelector('svg'),card=root.querySelector('.gcard')
 const node=id=>field.querySelector('[data-node="'+id+'"]')
 const links=[]
 for(const [map,kind] of [[uses,'proof'],[speaks,'phrase']])for(const to in map)for(const from of map[to]){
  const g=document.createElementNS('http://www.w3.org/2000/svg','g')
  g.setAttribute('class','glink '+kind);g.innerHTML='<path/><path class="head"/>'
  svg.append(g);links.push({from,to,kind,g})
 }
 function draw(){
  if(!field.isConnected||!field.offsetWidth)return
  for(const {from,to,g} of links){
   const a=node(from),b=node(to)
   const x1=a.offsetLeft+a.offsetWidth/2,y1=a.offsetTop+a.offsetHeight,x2=b.offsetLeft+b.offsetWidth/2,y2=b.offsetTop-2,k=(y2-y1)/2
   g.children[0].setAttribute('d',`M${x1},${y1}C${x1},${y1+k} ${x2},${y2-k} ${x2},${y2}`)
   g.children[1].setAttribute('d',`M${x2-3.5},${y2-6}L${x2},${y2}L${x2+3.5},${y2-6}`)
  }
 }
 let chosen=null
 function light(id){
  field.classList.toggle('lit',!!id)
  const below=id?reach(id,k=>uses[k]||[]):new Set(),above=id?reach(id,k=>usedBy(k)):new Set()
  const near=new Set(id?[...(speaks[id]||[]),...usedBy(id,speaks)]:[])
  for(const el of field.querySelectorAll('.gnode')){
   const k=el.dataset.node
   el.classList.toggle('self',k===id);el.classList.toggle('below',below.has(k));el.classList.toggle('above',above.has(k));el.classList.toggle('near',near.has(k))
  }
  for(const {from,to,kind,g} of links){
   const down=kind==='proof'&&below.has(from)&&(to===id||below.has(to)),up=kind==='proof'&&above.has(to)&&(from===id||above.has(from))
   g.classList.toggle('below',!!id&&down);g.classList.toggle('above',!!id&&up);g.classList.toggle('on',!!id&&kind==='phrase'&&(from===id||to===id))
  }
 }
 const row=(name,ids)=>ids.length?'<dt>'+name+'</dt><dd>'+ids.map(k=>'<button type="button" class="gjump" data-node="'+k+'">'+results.get(k).label+'</button>').join('')+'</dd>':''
 function describe(id){
  card.hidden=!id
  if(!id)return
  const r=results.get(id),definition=r.kind==='Definition'
  card.innerHTML='<div class="rhead">'+resultReference(id)+'<span class="mono">p.&nbsp;'+r.page+'</span></div>'+resultText(r.plain)+
   '<dl>'+(definition?row('Used in the statements of',usedBy(id,speaks)):row('The proof cites',uses[id]||[])+row('Cited in the proof of',usedBy(id))+row('Stated in terms of',speaks[id]||[]))+'</dl>'
 }
 function choose(id){
  chosen=id
  for(const el of field.querySelectorAll('.gnode'))el.setAttribute('aria-pressed',String(el.dataset.node===id))
  light(id);describe(id)
 }
 for(const el of field.querySelectorAll('.gnode')){
  el.onpointerenter=e=>{if(e.pointerType!=='touch')light(el.dataset.node)}
  el.onpointerleave=()=>light(chosen)
  el.onfocus=()=>{if(el.matches(':focus-visible'))light(el.dataset.node)}
  el.onblur=()=>light(chosen)
 }
 root.onclick=e=>{
  const b=e.target.closest('[data-node]')
  if(b){
   const id=b.dataset.node
   choose(b.matches('.gnode')&&id===chosen?null:id)
   if(b.matches('.gjump')){node(id).focus({preventScroll:true});node(id).scrollIntoView({block:'nearest',inline:'center',behavior:reduce?'auto':'smooth'})}
  }else if(e.target.closest('.gscroll'))choose(null)
 }
 choose(null);draw()
 new ResizeObserver(draw).observe(field)
}
