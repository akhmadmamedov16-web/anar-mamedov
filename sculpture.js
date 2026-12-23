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

 // A stack of plates with varying aperture, twist, tilt and spacing.
 const N=60;g.scale(.9,.9)
 g.rotate(-.68+.15*S(.54*t)+tilt*.58)
 const h=.69+.11*C(.8*t)+offset*.16
 for(let i=0;i<N;i++){
 const f=i/(N-1),u=f-.5
 const w=253*(1+.078*C(f*tau-t*.77)+.037*S(t+f*8))
 const turn=u*1.68+.45*S(5*u-t*.8)+t*.17+.2+tilt
 const x=48*S(u*5+t*.61)+offset*42*u
 const y=-u*518*Math.sqrt(1-h*h)+20*S(t+u*6)
 g.save();g.translate(x,y);g.scale(1,h);g.rotate(turn)
 const p=new Path2D()
 const hole=.66+.07*S(t*.91+u*4)
 for(let r of [w,w*hole]){
 p.roundRect(-r,-r,r*2,r*2,r*(.32+.22*S(u*5-t*.66)))
 }
 const b=turn+.72+.22*S(t+.7*f),dx=C(b)*w*1.27,dy=-S(b)*w*1.27
 function grad(colors){
 const a=g.createLinearGradient(-dx,-dy,dx,dy)
 colors.forEach((c,j)=>a.addColorStop(j/(colors.length-1),c));return a
 }
 g.globalAlpha=.56+.36*Math.pow(f,12)
 g.fillStyle=grad(['#8adfff','#326dd3','#092764','#185ee1','#508aff','#112977','#072455','#559dff','#bcf4ff'])
 g.fill(p,'evenodd')
 g.globalAlpha=.93
 g.strokeStyle=grad(['#d2faff','#7ddcff','#3672d3','#a7e5ff','#efffff','#539aff','#235ac5','#90e6ff','#efffff'])
 g.lineWidth=2.1+1.4*C(t+f*6)**4;g.stroke(p)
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
