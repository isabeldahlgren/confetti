// Two readings of the same paper. The informal one explains the ideas; the formal one walks through
// the Lean. They share the printed page and the cover, and never appear on the same slide.
const Mode=(()=>{
const sets={},M={name:'informal',sets}
let link=null,timer
const rows=(scenes,groups)=>{
 const reading=[{...cover,key:'cover',label:groups[0][1],takeaway:cover.answer},...scenes]
 return {reading,groups,chapters:reading.map(s=>[s.key,s.page,s.from+','+s.to,s.location,s.title,s.intro,s.formula,s.answer]),
  labels:reading.map(s=>attr(s.label)),takeaways:reading.map(s=>attr(s.takeaway)),scenes:[],figures:[],seen:new Set([0])}
}
function use(name){
 M.name=name;document.body.dataset.mode=name
 ;({reading,groups,chapters,labels,takeaways,scenes,figures,seen}=sets[name])
 document.querySelectorAll('#mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===name))
}
M.prepare=()=>{sets.informal=rows(edition.scenes,edition.groups);sets.formal=rows(edition.formal.scenes,edition.formal.groups);use('informal')}
// Build every scene once, in both readings, around one shared cover.
M.build=()=>{
 buildCover();sets.formal.scenes.push(scenes[0]);sets.formal.figures.push(figures[0])
 for(const name of ['informal','formal']){use(name);for(let i=1;i<chapters.length;i++)buildScene(i)}
 const bar=document.querySelector('#mode');bar.addEventListener('click',e=>{const b=e.target.closest('button');if(b)M.change(b.dataset.mode)})
 addEventListener('keydown',e=>{if((e.key==='f'||e.key==='F')&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&$('#overlay').hidden&&!e.target.matches('input,textarea'))M.change(M.name==='formal'?'informal':'formal')})
}
// #12 is an informal scene; #formal/5.2 is step 2 of a formal one.
const parse=()=>{const m=/^#(formal\/)?(\d+)?(?:\.(\d+))?/.exec(location.hash)||[];return {name:m[1]?'formal':'informal',i:(+m[2]||1)-1,beat:(+m[3]||1)-1}}
M.start=()=>{const h=parse();use(h.name);if(h.beat)Lean.open(h.beat);return Math.min(chapters.length-1,Math.max(0,h.i))}
M.address=()=>{clearTimeout(timer);timer=setTimeout(()=>{const b=Lean.view()?.i;history.replaceState(null,'','#'+(M.name==='formal'?'formal/':'')+(idx+1)+(b?'.'+(b+1):''))},220)}
M.follow=()=>{const h=parse();if(h.name!==M.name){link=null;M.change(h.name,[Math.min(sets[h.name].chapters.length-1,h.i),h.beat])}else if(h.i!==idx){if(h.beat)Lean.open(h.beat);go(h.i,{push:false})}else{const v=Lean.view();if(v&&h.beat!==v.i)v.go(Math.min(h.beat,v.d.beats.length-1))}}
// The same place in the other reading. Switching straight back returns to where you came from.
const here=()=>[idx,Lean.view()?.i||0]
function counterpart(name){
 const h=here();if(link&&link.name===name&&link.at.join()===h.join())return link.back
 if(!idx)return [0,0]
 if(name==='formal'){const [key,b]=edition.twins[chapters[idx][0]];return [sets.formal.chapters.findIndex(c=>c[0]===key),b]}
 const key=chapters[idx][0],v=Lean.view(),r=v.d.beats[v.i].rects[0],[page,y]=r?[r[0],(r[2]+r[4])/2]:[reading[idx].page,(reading[idx].from+reading[idx].to)/2]
 let best=1,least=Infinity
 sets.informal.reading.forEach((s,i)=>{if(!i)return;const d=Math.abs(s.page-page)*900+(s.page===page?Math.max(s.from-y,y-s.to,0):0)-(edition.twins[s.key][0]===key?200:0);if(d<least){least=d;best=i}})
 return [best,0]
}
M.change=(name,to)=>{
 if(name===M.name)return
 const back=here(),[j,b]=to||counterpart(name),old=scenes[idx],wasCover=!idx
 closeOverlay();hidePeek();clearTip();hideSecond();figures[idx].leave?.()
 use(name);idx=j;seen.add(j);switched=performance.now();buildSpine();refreshSpine()
 if(scenes[j]!==old)swap(old,scenes[j],name==='formal',false,'X')
 document.body.classList.toggle('cover',!j)
 if(wasCover!==!j){holdWidth(scenes[j],!j);holdThread(640)}
 figures[j].resize()
 if(j){if(name==='formal')Lean.open(b);if(!scenes[j].classList.contains('textonly'))figures[j].activate(true);Lean.phrases(true);aim(wasCover)}else Lean.phrases(true)
 link={name:name==='formal'?'informal':'formal',at:here(),back}
 Lean.tickFill();M.address()
}
return M
})()
