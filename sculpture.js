(()=>{
const canvas=document.querySelector('canvas'),g=canvas.getContext('2d'),motion=document.querySelector('#motion')
const reduce=matchMedia('(prefers-reduced-motion:reduce)'),{cos:C,sin:S,PI}=Math

let time=0,last=0,paused=reduce.matches,visible=true,raf=0,aim=0,tilt=0,pointer=0,offset=0
const tau=PI*2
function draw(){
 const k=canvas.width/1000
 g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,1000,1000)
 g.save();g.translate(502,500)
 const t=time*.65

 // A shifting stack of anodised frames. Keep the camera still.
 const count=42,breath=S(t*.55),phase=.28*S(t*.62)
 g.rotate(-.59+tilt*.37);g.scale(.95,.95)
 for(let j=0;j<count;j++){
  const f=j/(count-1),u=f-.5
  const x=58*S(6*u+phase)+tilt*105*u
  const y=-u*(536+breath*12)+13*S(7*u+phase)
  const a=1.66*u+.32*S(5*u+.4*S(t*.7))+phase+tilt*.8+.34
  const scale=.51+.06*C(6*u+phase)+offset*.12
  const w=278+22*S(6*u+phase),h=208+22*C(u*5)
  const ring=new Path2D()
  ring.roundRect(-w,-h,w*2,h*2,88)
  ring.roundRect(-w+56,-h+56,2*w-112,2*h-112,40)
  const b=a+.23+.16*S(phase+4*f)
  function metal(colors){
   const dx=310*C(b),dy=-310*S(b)
   const l=g.createLinearGradient(-dx,-dy,dx,dy)
   colors.forEach((c,i)=>l.addColorStop(i/(colors.length-1),c))
   return l
  }
  g.save();g.translate(x,y);g.scale(1,scale);g.rotate(a)
  g.translate(10*S(a),10*C(a))
  g.fillStyle=metal(['#102348','#27519d','#071638','#0b2460','#173d81','#071632','#173974'])
  g.fill(ring,'evenodd');g.translate(-10*S(a),-10*C(a))
  g.fillStyle=metal(['#819bc0','#dce8f2','#678dcc','#214987','#0f2a62','#1d439b','#406cd0','#aec7f1','#345b9f'])
  g.fill(ring,'evenodd')
  g.strokeStyle=metal(['#abc4ff','#eff5ff','#6c98ef','#507bd0','#91aef6','#eff4ff','#819ff2'])
  g.lineWidth=2.1;g.stroke(ring)
  g.restore()
 }
 g.restore()

}
function frame(now){
 raf=0
 if(paused||!visible||document.hidden)return
 if(now-last>=32){time+=Math.min(60,now-last)*.001;last=now;tilt+=(aim-tilt)*.06;offset+=(pointer-offset)*.06;draw()}
 raf=requestAnimationFrame(frame)
}
function sync(){
 cancelAnimationFrame(raf)
 motion.setAttribute('aria-label',paused?'Запустить анимацию':'Остановить анимацию')
 motion.querySelector('path').setAttribute('d',paused?'M7 4 20 12 7 20Z':'M8 5v14M16 5v14')
 if(!paused&&visible&&!document.hidden)raf=requestAnimationFrame(frame)
}
motion.onclick=()=>{paused=!paused;sync()}
reduce.onchange=()=>{paused=reduce.matches;sync()}
canvas.onpointermove=e=>{pointer=e.offsetY/canvas.clientHeight-.5;aim=(e.offsetX/canvas.clientWidth-.5)*.65}
canvas.onpointerleave=()=>aim=pointer=0
document.addEventListener('visibilitychange',sync)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas)
new ResizeObserver(()=>{canvas.width=canvas.height=Math.min(1320,Math.ceil(canvas.clientWidth*Math.max(1.5,devicePixelRatio)));draw()}).observe(canvas)
draw();sync()
})()
