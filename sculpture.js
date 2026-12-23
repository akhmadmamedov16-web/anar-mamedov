(()=>{
const canvas=document.querySelector('canvas'),g=canvas.getContext('2d'),motion=document.querySelector('#motion')
const reduce=matchMedia('(prefers-reduced-motion:reduce)'),{cos:C,sin:S,PI}=Math

let time=0,last=0,paused=reduce.matches,visible=true,raf=0,aim=0,tilt=0,pointer=0,offset=0
const tau=PI*2
function draw(){
 const k=canvas.width/1000
 g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,1000,1000)
 g.save();g.translate(502,500)
 const t=time, pieces=[],N=83
 const pitch=.48+.34*S(t*.75)+offset*.55
 const cp=C(pitch),sp=S(pitch),yaw=.32*S(t*.61)+tilt
 const cy=C(yaw),sy=S(yaw)
 const project=(x,y,z)=>{let u=x*cy+z*sy,v=z*cy-x*sy;return [u,y*cp-v*sp,y*sp+v*cp]}
 const point=(a,f)=>{
   const v=a+t*.57
   const lat=(f/tau-.5)*PI
   const m=lat+.24*S(3*v+4*lat+t*.2)*C(lat)
   const r=(399+43*C(3*v+3*lat)+16*S(t+6*lat))*C(m)
   return project(r*C(a),r*S(a),409*S(m))
 }
  g.rotate(t*.34-.34);g.scale(1.04,1.04)
  for(let j=0;j<N;j++){
   const q=tau*(j+.5)/N
   let p=point(0,q)
   for(let i=0;i<80;i++){
    let b=point(tau*(i+1)/80,q)
    const d=.5+.5*C(q+2*tau*i/80+1.4*t)
    const s=Math.min(1,Math.max(0,.08+.63*d**2+.18*C(tau*i/80+t)+p[2]*.00065))
    pieces.push([p,b,s]);p=b
   }
  }
  pieces.sort((a,b)=>a[0][2]-b[0][2])
  g.lineCap='round'
  for(let [a,b,s] of pieces){
   g.strokeStyle='rgb('+Math.round(24+209*s*s)+','+Math.round(62+180*s)+','+Math.round(145+110*Math.sqrt(s))+')'
   g.lineWidth=2.2+2*s;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()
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
new ResizeObserver(()=>{canvas.width=canvas.height=Math.min(1180,Math.ceil(canvas.clientWidth*Math.max(1.5,devicePixelRatio)));draw()}).observe(canvas)
draw();sync()
})()
