// The old and new diagrams share a coordinate system. Carry the reader's
// actual settings, including the viewpoint on the coefficient surface.
let previousScene=null, animating=[], motionID=0
const cues=['Open the paper','Add the skip','Trace backwards','Test uniqueness','Find the mirror','Spin the roots','Count signs','Enter the proof','Open the last layer','Subtract the cube','Follow the error','Align the powers','Peel the layers','Keep the linear part','Break the assumption','Take a derivative','Move the weights','Cancel the motion','Unfold the tangent','Draw Figure 1','Cut the surface','Review the result','Restart']
function remember(){
 if(!key)return null
 const r=c.getBoundingClientRect(),eq=$('#equation').getBoundingClientRect()
 return {key,t,setting,idx,scale,mid,eq,r,swap:flip(),s:key==='surface'?(1-Math.cos(Math.min(t,3.61)*.87))/2:0}
}
function stopMotion(){
 motionID++
 for(let a of animating)a.cancel()
 animating=[]
 $('#turn').replaceChildren()

}
function perform(el,frames,ms,delay=0,remove=false,easing='cubic-bezier(.22,.7,.22,1)'){
 let a=el.animate(frames,{duration:ms,delay,easing,fill:'backwards'})
 animating.push(a)
 if(remove)a.onfinish=()=>el.remove()
 return a
}
function float(el,style={}){
 Object.assign(el.style,{position:'absolute',margin:0},style)
 $('#turn').append(el)
 return el
}
function position(el){
 let b=main.getBoundingClientRect(),r=el.getBoundingClientRect()
 return [r.x-b.x+r.width/2,r.y-b.y+r.height/2]
}
function equationRain(){
 let r=position(c),q=position($('#equation')),xs=[-372,-186,0,186,372],formula=['x','9x³','24x⁵','24x⁷','8x⁹']
 let range=document.createRange(),parts=[],node=$('#equation .katex-html')
 if(!node)return
 const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT)
 while(walker.nextNode()){
 let n=walker.currentNode
 if(!n.textContent.trim()||n.textContent==='​')continue
 range.selectNodeContents(n)
 let b=range.getBoundingClientRect()
 if(b.width>0)parts.push([n.textContent,b])
 }
 let groups=[[]]
 for(let [str,b] of parts){
 if(str==='+')groups.push([])
 else if(!['F','='].includes(str))groups.at(-1).push(b)
 }
 let left=main.getBoundingClientRect().left
 xs.forEach((x,i)=>{
 let el=float(document.createElement('span'),{left:0,top:0,color:i<2?blue:gold,fontSize:'1.34em',lineHeight:'1',whiteSpace:'nowrap'})
 el.textContent=formula[i]
 let b=groups[i],start=b?.length?(b[0].left+b.at(-1).right)/2-left:q[0]+x*.45
 let target=r[0]+x*scale, y=r[1]+[64,-10,-132,-132,0][i]*scale
 const at=(x,y,s)=>'translate('+x+'px,'+y+'px) translate(-50%,-50%) scale('+s+')'
 perform(el,[{transform:at(start,q[1],1),opacity:0},{transform:at(start,q[1],1.23),opacity:1,offset:.19},{transform:at(target,y,1),opacity:1,offset:.8},{transform:at(target,y+10,.45),opacity:0}],800,230+110*i,true,'cubic-bezier(.46,.01,.6,1)')
 })
}
function choreograph(old,initial){
 $('#next').textContent=(innerWidth<750?'Next':cues[idx])+' →'
 if(idx===chapters.length-1)$('#next').textContent='Restart ↺'
 $('#replay').hidden=reduce
 if(!reduce&&key==='split')equationRain()
}
// Draw the new bypass on the old graph, then turn the labels into numbers.
function drawBypass(){
 let morph=ease(t*1.45),build=ease((t-.38)*.93),add=ease((t-1.15)*2.4)
 let first=previousScene?.key==='plain'?previousScene.swap:0
 for(let j=0;j<2;j++){
 let a=j*2-1,y=(92-17*morph)*a,x=-410+7*morph,x2=410-123*morph
 let swap=first*(1-morph)+flip()*morph
 let cx=-58*morph+a*70*sin(Math.PI*swap),cy=y*cos(Math.PI*swap)
 for(let k of [-1,1]){
 let opacity=k===a?1:1-morph
 g.save();g.globalAlpha*=opacity
 signal(v=>[x+(cx-x)*v,k*Math.abs(y)*(1-v)+cy*v],j?blue:white,.2*j+.3*k+1)
 signal(v=>[cx+(x2-cx)*v,cy*(1-v)+k*Math.abs(y)*v],j?blue:white,.4*k+1)
 g.restore()
 }
 let path=u=>[x+(x2-x)*u,y+a*96*sin(PI*u)*(.6+.4*build)]
 if(build>0){
 if(build===1)signal(path,gold,0,3.6)
 else{line(seq(90,v=>path(v*build)),gold,3.6);orb(...path(build),7,gold)}
 }
 orb(x,y,9);orb(cx,cy,25+4*morph,j?blue:white)
 text(morph<.5?(j?'v':'u'):(j?'7':'2'),cx,cy+10,27,'#ffffff')
 text(morph<.5?(j?'x₂':'x₁'):(j?'4':'1'),-454,y+11,31)
 orb(x2,y,9+11*add,add>.1?gold:white)
 if(add>0){g.save();g.globalAlpha*=add;text('+',x2,y+9,25,'#ffffff')
 text((j?(swap>.5?'4 + 2 = 6':'4 + 7 = 11'):(swap>.5?'1 + 7 = 8':'1 + 2 = 3')),418,y+8,25);g.restore()}
 }
}
function flyOff(x,y,value,i,a){
 if(!value||a>=1)return
 g.save();g.translate(x+sin(i*2.7)*135*a,y-330*a*a);g.rotate((i-2)*a*.52);g.globalAlpha*=1-a
 g.fillStyle='#fffefa';g.strokeStyle=gold;g.lineWidth=1
 g.fillRect(-57,-19,114,46);g.strokeRect(-57,-19,114,46)
 text('−'+value+['x','x³','x⁵','x⁷','x⁹'][i],0,13,23,gold);g.restore()
}
function liveBars(){
 let values=a=>key==='split'||(key==='peel'&&a===0)?[1,9,24,24,8]:key==='peel'?(a===1?[1,1,0,0,0]:[1,0,0,0,0]):[1,9-a**3,24-6*a*a,24-12*a,0]
 let current=values(setting),last=values(oldValue)
 let initial=key==='error'&&t<1.65&&changed<=start
 if(initial)last=[1,9,24,24,8]
 let fly=key==='peel'&&setting>oldValue
 let elapsed=initial?t:(performance.now()-changed)/1000
 let base=key==='error'?(initial?80*(1-ease(t)):0):80
 let max=key==='error'?Math.max(24,...current.map(Math.abs)):24
 line([[-480,base],[480,base]],blue,1.5)
 for(let i=0;i<5;i++){
 let x=(i-2)*186,v=current[i],col=i<2?blue:gold
 let enter=key==='split'?ease((t-.67-i*.11)*2.8):key==='peel'?ease(t*2-i*.13):1
 let f=reduce?1:initial||fly?ease((elapsed-(4-i)*.125)*1.6):ease(elapsed*3.2)
 let num=last[i]*(1-f)+v*f
 let height=num/max*(119+base*85/80)*enter
 g.fillStyle=col;g.fillRect(x-45,base-height,90,height)
 if(enter>.1)text(fmt(f<.46?last[i]:v),x,base-height+(height<0?37:-14),29,col)
 text(['x','x³','x⁵','x⁷','x⁹'][i],x,181,30)
 if((fly||initial)&&f>0)flyOff(x,base-height-12,last[i]-v,i,f)
 }
 line([[-93,-165],[-93,185]],'#514d45',1.5,[6,7])
}
function traceFiber(){
 let one=key==='fiber',r=one?Math.min(1,flip()):1
 let open=one?0:flip()
 for(let j=0;j<2;j++){
 let y=(j?1:-1)*94*r,yy=(j?1:-1)*94*open
 if(j&&r===0)continue
 let path=v=>[246-520*v,y*v+yy*(1-v)+(j?1:-1)*sin(PI*v)*38*r*(1-open)]
 let draw=ease((t-.2-j*.12)*1.36)
 if(draw===1)signal(path,j?gold:blue,j*.5,3)
 else{line(seq(64,v=>path(v*draw)),j?gold:blue,3);orb(...path(draw),7,gold)}
 orb(246,yy,10,red)
 if(!j||Math.abs(yy)>22)text(one?(['x','x + x²','x + 2x²'][setting]):(setting?(j?'z⁶ − z³':'z⁶ + z³'):'z⁶'),376,yy+9,32)
 if(draw>.85){
 g.save();g.globalAlpha*=ease((draw-.85)/.15)
 orb(-274,y,10)
 if(!j||Math.abs(y)>22)text(one?'w = '+fmt((j?-1:1)*Math.sqrt(setting)):(j?'−z':'z'),-383,y+9,31)
 g.restore()
 }
 }
 text(one?(!setting?'One solution':'Two solutions'):(setting?'The cubic changes sign':'The signs agree'),0,171,26,gold)
}
