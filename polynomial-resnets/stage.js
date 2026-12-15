function makeFigure(main,idx){
const $=q=>main.querySelector(q),key=chapters[idx][0],c=$('canvas'),g=c.getContext('2d'),gold='#b32b16',blue='#36495f',white='#151511',red='#c42c17',tau=Math.PI*2
let start=0,t=0,setting=0,auto=false,w,h,scale,mid,previousScene=null,animating=[],activated=false
function stopMotion(){

 for(let a of animating)a.cancel()
 animating=[]
 $('.turn').replaceChildren()

}
function perform(el,frames,ms,delay=0,remove=false,easing='cubic-bezier(.22,.7,.22,1)'){
 let a=el.animate(frames,{duration:ms,delay,easing,fill:'backwards'})
 animating.push(a)
 if(remove)a.onfinish=()=>el.remove()
 return a
}
function float(el,style={}){
 Object.assign(el.style,{position:'absolute',margin:0},style)
 $('.turn').append(el)
 return el
}
function position(el){
 let b=main.getBoundingClientRect(),r=el.getBoundingClientRect()
 return [r.x-b.x+r.width/2,r.y-b.y+r.height/2]
}
function equationRain(){
 let r=position(c),q=position($('.equation')),xs=[-372,-186,0,186,372],formula=['x','9x³','24x⁵','24x⁷','8x⁹']
 let range=document.createRange(),parts=[],node=$('.equation .katex-html')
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
 let initial=key==='error'&&t<1.65&&changed<=start&&setting===1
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
let needsPaint=true
const {sin,cos,PI,pow}=Math,seq=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n)),clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(1-cos(PI*clamp(x)))/2
function line(points,col=blue,l=1,dash=[]){
 g.strokeStyle=col;g.lineWidth=l;g.setLineDash(dash);g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.setLineDash([])
}
function orb(x,y,r,col=white,glow=true){
 
 g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,tau);g.fill();g.shadowBlur=0
}
function text(str,x,y,size=24,col=white,face='KaTeX_Main'){
 g.fillStyle=col;g.textAlign='center';g.font=Math.max(size*1.23,12/scale)+'px '+(face==='mono'?'KaTeX_Main':face)+',serif';g.fillText(str,x,y)
}
function ring(x,y,r,col,l=1){line(seq(100,a=>[x+r*cos(tau*a),y+r*sin(tau*a)]),col,l)}
function signal(f,col,offset=0,width=2){
 line(seq(72,f),col+'88',width)
 let p=(t*.32+offset+2)%1
 for(let j=0;j<19;j++)orb(...f((p+1-j*.004)%1),4-j*.19,col,j===0)
}
function network(){
 let swap=flip(),skip=key==='skip'
 for(let a of [-1,1]){
 let y=a*92,b=a*92*cos(PI*swap),z=a*70*sin(PI*swap)
 let col=a===1?blue:white
 for(let dest of [-1,1]){
 signal(v=>[-410+v*(410+z),dest*92*(1-v)+b*v],col,a*.2+dest*.4+1)
 signal(v=>[z+v*(410-z),b*(1-v)+dest*92*v],col,a*.2+dest*.4+1)
 }
 if(skip)for(let dir of [-1,1])signal(v=>[dir*(410-410*v),y+a*77*sin(PI*v)],gold,.4,3)
 orb(-410,y,9);orb(410,y,9);orb(z,b,25,col);text(a===1?'v':'u',z,b+8,23,'#ffffff')
 text(a===1?'x₂':'x₁',-458,y+9,31);text(a===1?'f₂':'f₁',458,y+9,31)
 if(skip)text('+',0,y+9,33,gold)
 }
 if(!skip)text(setting?'3v + 2u':'2u + 3v',0,-153,30,gold)
}
function center(){
 let v=flip(),x=-155+155*v
 line([[-425,123],[425,123]],blue);line([[0,-158],[0,149]],blue)
 line([[x,-163],[x,135]],gold,1,[5,5])
 let sweep=ease(t*.95)
 for(let sign of [-1,1]){
 let f=sign===1?2*sweep-1:1
 line(seq(92,u=>[x+sign*150*u*f,123-237*pow(u,4)]),sign>0?gold:white,3)
 }

 for(let sign of [-1,1])orb(x+(sign===1?2*sweep-1:-1)*120,123-237*.8**4,7,gold)
 text('−1',-155,156);text('0',0,156);text('bias  + '+v.toFixed(2),306,0,24,gold,'mono')
}
function roots(){
 let powers=key==='gcd'?(setting?[2,3]:[2,4]):[6,4,3].slice(0,1+(auto?Math.floor(t/2.6)%3:setting))
 let gcd=powers.length===1?6:powers.length===2&&powers[1]===4?2:1
 for(let j=0;j<powers.length;j++){
 let r=153-34*j,n=powers[j]
 let u=reduce?1:ease((t-j*.18)*1.23)
 let snap=reduce?1:ease((performance.now()-changed)/760)
 g.save();g.globalAlpha*=u
 g.translate((1-u)*(j%2===0?-231:231),-38*sin(u*PI));g.rotate((1-u+1-snap)*PI*(j%2?-1:1))
 ring(0,0,r,blue,1.3)
 for(let k=0;k<n;k++){
 let a=k*tau/n;orb(r*cos(a),r*sin(a),5,blue)
 }
 g.restore();text('ω'+['','','²','³','⁴','','⁶'][n]+' = 1',-341,-37+j*48,31,blue)

 }
 g.save();g.globalAlpha*=ease((t-.72)*2.5)*ease((performance.now()-changed)/640);for(let j=0;j<gcd;j++){let a=tau*j/gcd;line([[0,0],[153*cos(a),153*sin(a)]],gold,2);orb(153*cos(a),153*sin(a),9,gold)}
 g.restore();text('δ = '+gcd,330,0,43,gold);text(gcd%2?'real: +1':'real: ±1',330,48,23,white,'mono')
}
// One leaf for each factor of x in the leading monomial.
// Read from left to right: three copies of every existing factor.
function branching(){
 const x=j=>-409+j*272
 const y=(j,k)=>309*((k+.5)/(3**j)-.5)
 let levels=key==='linear'?3:setting
 let clock=Math.min(t,(performance.now()-changed)/1000+1)
 for(let j=1;j<=levels;j++){
  let reach=reduce?1:ease((clock-(j-1)*.6)*1.36)
  for(let k=0;k<3**j;k++){
   let a=y(j-1,Math.floor(k/3)),b=y(j,k)
   let f=u=>[x(j-1)+272*u,a+(b-a)*ease(u)]
   let pts=seq(38,i=>f(i*reach))
   line(pts,blue,Math.max(1.2,3.4-j*.68))
   if(reach>0)orb(...f(reach),j===3?3.5:6,j===levels?red:white)
  }
 }
 orb(x(0),0,8,white)
 for(let i=0;i<=levels;i++){
  let sup=['','³','⁹','²⁷'][i]
  text('x'+sup,x(i),200,29,i===levels?gold:white)
 }
 if(key==='linear'){
  line([[x(0),-174],[x(3),-174]],gold,3)
  for(let j=0;j<4;j++)orb(x(j),-174,6,gold)
 }
}
function towers(){
 if(key==='degree'||key==='linear'){branching();return}
 let err=true
 for(let n=0;n<=9;n++){
 let x=(n-4.5)*93
 g.fillStyle=n<=3?'#37495b20':'#37495b09';g.fillRect(x-41,-122,82,238)
 text(n,x,152,24,n<=3?blue:white,'mono')
 }
 line([[-93,-153],[-93,124]],blue,2,[6,6])
 text('skip  ≤  3',-276,-146,23,blue,'mono')
 if(err){
 let m=setting,x=(m-4.5)*93,finish=x+558
 for(let i=0;i<26;i++){
 let a=ease((t-i*.022)*.61)
 orb(x+558*a,58-116*a+sin(PI*a)*i*3,4,gold,i===0)
 }
 text('m = '+m,x,102,24,gold,'mono');text('6 + '+m+' = '+(6+m),finish,-80,26,gold,'mono')
 text('r = R = 3',268,92,22,blue,'mono')
 }else{
 for(let [n,y,col,str] of [[3,54,blue,'u'],[9,-65,gold,'p³']]){
 let end=-418.5+n*93*ease(t*.68)
 line([[-418.5,y],[end,y]],col,14);orb(end,y,10,col);text(str,end,y-24,36,col)
 }
 }
}
function inkRing(x,y,r,phase,motion=1,solid=false){
 const phrase='α² + β² = 1  ·  α² + β² = 1  ·  α² + β² = 1  ·  '
 g.save();g.translate(x,y)
 for(let j=0;j<16;j++){
  let p=j/16*tau
  let points=seq(92,v=>{
   let a=tau*v
   let radius=r*(1+motion*(.28*cos(a*3+p+phase)+.15*sin(a*2+p)))
   return [radius*cos(a),radius*sin(a)]
  })
  line(points,'#1e242634',.9)
 }
 if(r>35){
  g.font=(r*.133)+'px KaTeX_Main';g.fillStyle=solid?blue:white;g.textAlign='center'
  for(let j=0;j<phrase.length;j++){
   let a=j*tau/phrase.length+phase
   g.save();g.rotate(a);g.fillText(phrase[j],0,-r*1.09);g.restore()
  }
 }
 g.restore()
}
function circle(){
 let a=setting/100*tau
 let u=ease(t*.49)
 inkRing(-252,0,140,a+.8*(1-u),1-u)
 ring(-252,0,140,gold,2)
 line([[-252,0],[-252+140*cos(a),-140*sin(a)]],white,2)
 orb(-252+140*cos(a),-140*sin(a),9,gold)
 text('α = '+cos(a).toFixed(2),172,-82,26,blue,'mono')
 text('β = '+sin(a).toFixed(2),172,-32,26,blue,'mono')
 text('α² + β² = 1',202,68,48,gold)
}
function tangent(){
 if(key==='rows'){
 let a=setting/100
 for(let j of [-1,1]){
 let x=210*j
 text(j<0?'A':'B',x,-141,37,blue)
 for(let y of [-48,48])signal(u=>[x-128+(1-j*a)*155*u,y],gold,j*.4+1,6)
 text(j<0?'1 + t':'1 − t',x,139,29)
 }
 text('t = '+a.toFixed(2),0,8,23,white,'mono');return
 }
 if(key==='singular'){
 for(let j=0;j<82;j++){
 let a=tau*j/82,b=a+t*.35,r=sin(a*2)*.28+.68
 let f=v=>[v*430*r*cos(b),110-v*(226+80*sin(b)*r)]
 line([[0,110],f(1)],'#34496255')
 orb(...f((t*.32%1)**setting),3,gold,false)
 }
 orb(0,110,7);text('t = 0',0,161,24);return
 }
 const P=v=>[v*340,105-v*v*248]
 let v=setting/100
 line(seq(130,u=>P(2*u-1)),blue,3)
 let delta=-(v<0?-1:1)*.71*(1-ease((t-.65)*.61))
 let slope=-(2*v+delta)*248/340
 let span=Math.max(162,Math.abs(delta)*352)
 line([-1,1].map(j=>[340*v+span*j,105-v*v*248+j*span*slope]),gold,3)
 if(Math.abs(delta)>.008){
 orb(...P(v+delta),8,gold)
 text('secant',-380,122,25,gold)
 }
 orb(...P(v),9,white)
 text('w²',-408,-115,38,blue);text('2w = '+(2*v).toFixed(2),0,168,25,gold,'mono')
}
function surface(){
 let loop=key==='loop',angle=loop?(previousScene?.key==='surface'?previousScene.setting*tau/100:.7):tau*setting/100
 if(!loop)angle+=.64*(1-ease((t-.65)*.52))
 let cut=loop?ease((t-.72)*.74):0
 let start=loop?1:ease(t*1.04)
 function P(r,v){
 let x=(r-1)*315,y=2*v*(1-v)*r*r,z=v*v*(1-v)*r*r*r
 let X=x*cos(angle)+(y-.79)*290*sin(angle)
 let Y=(x*sin(angle)-(y-.79)*290*cos(angle))*.24-(z-.39)*265
 let Z=x*sin(angle)-(y-.79)*290*cos(angle)
 let f=2100/(2100+Z)
 return [X*f*(1-cut)+(2*v*(1-v)-.25)*1180*cut,(Y*f*start+(1-start)*(r-1)*28)*(1-cut)+(.074-v*v*(1-v))*1820*cut]
 }
 let pts=seq(20,r=>seq(36,v=>P(r*2,v))).flat(),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1])
 let dx=(Math.max(...xs)+Math.min(...xs))/2,dy=(Math.max(...ys)+Math.min(...ys))/2
 let zoom=Math.min(940/(Math.max(...xs)-Math.min(...xs)),330/(Math.max(...ys)-Math.min(...ys)))*(1-cut)+cut
 g.save();g.scale(zoom,zoom);g.translate(-dx*(1-cut),-dy*(1-cut))
 g.save();g.globalAlpha*=(1-cut)*.85
 if(cut<1){
 for(let i=1;i<=98;i++){
 let r=i/49
 if(loop&&Math.abs(r-1)>1-.98*ease(t*.84))continue
 line(seq(110,v=>P(r,v)),'#24394b70',1)
 }
 for(let i=0;i<60;i++)line(seq(80,r=>P(1+(2*r-1)*(loop?1-ease(t*.84):1),i/60)),'#35465865',.85)
 line(seq(80,r=>P(1+(2*r-1)*(loop?1-ease(t*.84):1),0)),red,3)
 }
 g.restore()
 if(loop){
 g.save();g.globalAlpha=cut
 line(seq(36,v=>P(1,-v*.065)),blue,2,[6,5]);line(seq(36,v=>P(1,1+v*.026)),blue,2,[6,5])
 text('c₃',340,139,30);text('c₄',-330,-126,30)
 g.restore()
 }
 if(loop&&t<1.1){
 let f=ease(t/.72)
 line(seq(190,v=>P(1,v)),gold,4+3*sin(PI*f))
 }else line(seq(190,v=>P(1,v)),loop?blue:white,3)
 let v=loop&&!auto?setting/100:(1-cos(Math.min(t,3.61)*.87))/2
 orb(...P(1,0),8,red);orb(...P(1,v),7,white)
 g.restore();if(loop&&cut>.8)text('s = '+v.toFixed(2),0,185,23,gold,'mono')
}
function finale(){
 const groups=[['One','Theorem 3.1'],['Four','Two sign choices'],['A circle','Example 3.14']]
 for(let j=0;j<3;j++){
  let x=(j-1)*342
  let progress=ease((t-.45-.18*j)/2.2)
  let start=(1-progress)*1.6
  if(j===2){
   inkRing(x,0,79,start,1-progress)
   ring(x,0,79,gold,2)
   orb(x+79*cos(start+.74),-79*sin(start+.74),6,gold)
  }else{
   for(let i=0;i<340;i++){
    let a=i/340*tau,initial=a+start,r=80+14*cos(3*a+t)*sin(a*17)
    let q=Math.floor(i*4/340)
    let end=j===1?54:0
    let xx=(1-progress)*r*cos(initial)+progress*end*(q%2?1:-1)
    let yy=(1-progress)*r*sin(initial)+progress*end*(q>1?1:-1)
    g.fillStyle=i%5?'#25241e88':'#b32b16'
    g.fillRect(x+xx,yy,2.2,2.2)
   }
   if(progress>.67)for(let m of [-1,1])for(let n of [-1,1])orb(x+m*54*j,n*54*j,8*ease((progress-.67)*3.1),j?blue:white)
  }
  text(groups[j][0],x,-150,30,white)
  text(groups[j][1],x,169,22,blue)
 }
}
let changed=0,oldValue=0
const flip=()=>reduce?setting:oldValue+(setting-oldValue)*ease((performance.now()-changed)/680)
function flow(){
 if(key==='cover'){
 for(let j=0;j<3;j++){
 let x=-375+250*j
 for(let i=-1;i<=1;i++){
 for(let k=-1;k<=1;k++)line([[x,82*i],[x+250,k*82]],'#28374964',1.5)
 let s=(t*.33+j/3+i*.11+1)%1
 orb(x+250*s,82*(i*(1-s)-i*s),5,white)
 }
 signal(u=>[x+250*u,-82-72*sin(PI*u)],gold,j/3,3)
 signal(u=>[x+250*u,82+72*sin(PI*u)],gold,j/3,3)
 }
 for(let j=0;j<4;j++)for(let i=-1;i<=1;i++)orb(-375+j*250,i*82,11,white)
 text('x',-446,10,36);text('F(x)',459,10,36)
 return
 }

}
function dimension(){
 for(let j=0;j<setting;j++){
 let x=(j-(setting-1)/2)*224
 for(let k=0;k<2;k++)for(let i=0;i<2;i++){
 let X=x-34+i*68,Y=-64+k*68
 g.strokeStyle=blue;g.lineWidth=2;g.strokeRect(X-27,Y-27,54,54)
 text('w',X,Y+9,25)
 }
 for(let k=0;k<2;k++)text('b',x+87,-54+k*68,28,gold)
 text('Layer '+(j+1),x,108,28)
 }
}
const renders={cover:flow,plain:network,skip:drawBypass,fiber:traceFiber,unique:traceFiber,center,roots,dimension,degree:towers,split:liveBars,error:liveBars,factor:towers,gcd:roots,peel:liveBars,linear:towers,circle,tangent,velocity:towers,rows:tangent,singular:tangent,surface,loop:surface,end:finale}
function update(){
 needsPaint=true
 let v=setting,caption='',a=$('.answer')
 switch(key){
 case 'end':caption='';break
 case 'plain':caption=v?'After swapping, 3v + 2u is unchanged.':'Follow u and v through the swap.';break
 case 'skip':caption=v?'Swapping back gives (6, 8), not (3, 11).':'The original output is (3, 11).';break
 case 'unique':caption=v?'σ(z) = z⁶ + z³':'σ(z) = z⁶';break
 case 'center':caption=v?'Shifted input · mirror at 0':'Original input · mirror at −1';break
 case 'dimension':caption=(v===1?'One layer of width 2 gives ':v+' layers of width 2 give ')+(6*v)+' parameters and '+2**(2*v)+' sign choices.';break
 case 'degree':caption='Degree '+3**v+' after '+v+(v===1?' layer.':' layers.')+' Each tip is one factor of x.';break
 case 'split':caption='Blue terms can include the skip. Red terms come only from the cube.';break
 case 'error':caption='a = '+v+'   ·   '+(v===2?'Only x + x³ remains.':'The x⁷ coefficient is '+fmt(24-12*v)+'.');break
 case 'velocity':case 'factor':caption=(key==='velocity'?'Velocity':'Error')+' of degree '+v+' gives degree '+(6+v)+'. The skip stops at 3.';break
 case 'peel':caption=['Output F','After subtracting the last cube, u = x + x³','After subtracting the first cube, only x remains.'][v];break
 case 'linear':caption='The red line carries x unchanged past the cubic layers.';break
 case 'circle':caption='Angle '+Math.round(v*3.6)+'°';break
 case 'tangent':caption='w = '+fmt(v/100)+'   ·   slope = '+fmt(2*v/100);break
 case 'rows':caption='t = '+fmt(v/100)+'   ·   total coefficient = 2 + 6t² = '+fmt(2+6*(v/100)**2);break
 case 'singular':caption='The first motion is of order '+v+'.';break
 case 'loop':caption='s = '+fmt(v/100)+'   ·   c₃ = '+fmt(2*v/100*(1-v/100))+'   ·   c₄ = '+fmt((v/100)**2*(1-v/100));break
 case 'surface':caption='Rotate Figure 1';break
 }
 $('.live').textContent=caption
 main.querySelectorAll('[data-choice]').forEach(b=>b.classList.toggle('selected',Number(b.dataset.choice)===setting))
 if(key==='error'&&v===2)$('.answer').innerHTML=prose('<b>Recovered.</b> The skip is $u=x+x^3$. Your guess $p=2x^3+2x$ is exactly twice that skip. The last layer therefore had weight $2$. The first layer added $x^3$, so its weight was $1$.');else if(key==='error')$('.answer').innerHTML=prose(chapters[idx][7]);
 if(key==='error'){
 $('.hint').hidden=v===2
 if(v!==2&&$('.hint').getAttribute('aria-expanded')==='true')$('.answer').innerHTML=prose('<b>Hint.</b> The seventh power comes from choosing $ax$ once and $2x^3$ twice. There are three ways to do that. The cube contributes $3a\\cdot 2^2=12a$, so solve $24-12a=0$.')
 }
 if(key==='error')$('.equation').innerHTML=math(chapters[idx][6])+'<div class="second">'+math('F-(2x^3'+(v===0?'':'+'+(v===1?'':v)+'x')+')^3')+'</div>'
}
function controls(){
 let div=$('.controls');div.replaceChildren()
 function set(v){
 if(!activated)activate()
 if(v===setting)return
 oldValue=setting;setting=v;auto=false;changed=performance.now();update()
 if(key==='error'){annotate(main);resize()}
 }
 function button(str,cb){let b=document.createElement('button');b.textContent=str;b.onclick=cb;div.append(b);return b}
 function choices(labels,initial=0){setting=initial;labels.forEach((v,i)=>{button(v,()=>set(i)).dataset.choice=i})}
 function range(lo,hi,v,label,step=1){
 let r=document.createElement('input');r.type='range';r.ariaLabel=label;r.min=lo;r.max=hi;r.step=step;r.value=v;setting=v;r.oninput=()=>set(+r.value);div.append(r)
 }
 switch(key){
 case 'cover':return
 case 'plain':case 'skip':button('Swap neurons',()=>set(1-setting));break
 case 'fiber':choices(['c = 0','c = 1','c = 2'],1);break
 case 'unique':button('Toggle the cubic term',()=>set(1-setting));break
 case 'center':button('Shift the origin',()=>set(1-setting));break
 case 'roots':choices(['z⁶','z⁶ + z⁴','z⁶ + z⁴ + z³']);break
 case 'dimension':range(1,4,2,'Number of layers');break
 case 'degree':range(0,3,3,'Number of cubic layers');break
 case 'error':{
 range(0,3,1,'Coefficient of x',.25)
 let hint=button('Hint',()=>{
 hint.setAttribute('aria-expanded',hint.getAttribute('aria-expanded')==='true'?'false':'true')
 hint.textContent=hint.getAttribute('aria-expanded')==='true'?'Hide hint':'Hint'
 update();annotate(main)
 })
 hint.className='hint';hint.setAttribute('aria-expanded','false');break}
 case 'factor':case 'velocity':range(0,2,1,'Degree of the difference');break
 case 'gcd':choices(['Powers 2 and 4','Powers 2 and 3'],1);break
 case 'peel':choices(['F','Remove layer 2','Remove both']);break
 case 'circle':range(0,100,11,'Angle on the circle');break
 case 'rows':case 'tangent':range(-65,65,35,'Position');button('Go to zero',()=>{div.querySelector('input').value=0;set(0)});break
 case 'singular':range(2,5,2,'Lowest activation exponent');break
 case 'surface':range(0,100,12,'Rotate the surface');break
 case 'loop':range(0,100,50,'First squared weight');break
 case 'end':break
 }
 let live=document.createElement('span');live.className='live';div.append(live);oldValue=setting;changed=performance.now()-1000;update()
}
function resize(){
 needsPaint=true
 w=c.clientWidth;h=c.clientHeight;let d=Math.min(devicePixelRatio,2)
 c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0)
 mid=h/2;scale=Math.min(w/1090,h/426)
 let eq=$('.equation');eq.style.fontSize=''
 let formula=eq.querySelector('.katex')
 if(formula&&formula.offsetWidth>eq.clientWidth)eq.style.fontSize=(parseFloat(getComputedStyle(eq).fontSize)*eq.clientWidth/formula.offsetWidth*.96)+'px'
}
let drag
c.onpointerdown=e=>{
 if(!$('.controls input'))return
 c.setPointerCapture(e.pointerId);drag={x:e.clientX,v:setting}
}
c.onlostpointercapture=()=>drag=null
c.onpointermove=e=>{

 if(!drag)return
 let input=$('.controls input'),rect=c.getBoundingClientRect(),x=(e.clientX-rect.left-w/2)/scale,y=(e.clientY-rect.top-h/2)/scale
 if(key==='circle')input.value=(100+Math.atan2(-y,x+252)*100/tau)%100
 else if(key==='tangent')input.value=x/3.4
 else if(key==='loop'){
 let best=Infinity
 for(let i=0;i<=100;i++){
 let u=i/100,d=Math.hypot((2*u*(1-u)-.25)*1180-x,(.074-u*u*(1-u))*1820-y)
 if(d<best){best=d;input.value=i}
 }
 }else input.value=drag.v+(e.clientX-drag.x)/w*(input.max-input.min)*1.8
 input.oninput()
}

function paint(now){
 if(!activated||(!needsPaint&&t>=4&&now-changed>1400))return
 needsPaint=false
 t=reduce?4:Math.min(4,Math.max(0,(now-start)/1000))
 g.clearRect(0,0,w,h);g.save();g.translate(w/2,mid);g.scale(scale,scale)
 renders[key]();g.restore()
}
function activate(replay=false){
 if(activated&&!replay)return
 stopMotion()
 previousScene=figures[idx-1]?.state()
 if(key==='circle'&&!activated){
 setting=Math.round(((figures[0].angle()/tau)%1+1)%1*100)
 $('.controls input').value=setting;update()
 }
 if(key==='loop'&&previousScene?.key==='surface'&&!activated){
 setting=Math.round(previousScene.s*100)
 $('.controls input').value=setting;update()
 }
 start=performance.now();activated=true;needsPaint=true
 if(!reduce&&key==='split')equationRain()
}
controls()
main.querySelector('.figure').classList.toggle('direct',!!$('.controls input'))
c.setAttribute('aria-label',chapters[idx][4])
$('.replay').hidden=reduce
$('.replay').onclick=()=>activate(true)
return {paint,activate,resize,state:()=>({key,setting,swap:flip(),s:(1-Math.cos(Math.min(t,3.61)*.87))/2})}
}
boot()
