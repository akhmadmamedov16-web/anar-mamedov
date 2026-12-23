(()=>{
 const link=document.querySelector('header .brand')
 const mid=link.querySelector('.inside'),tail=link.querySelector('.suffix'),stroke=link.querySelector('path')
 const quiet=matchMedia('(prefers-reduced-motion:reduce)')
 let effects=[]
 function stop(){effects.forEach(a=>a.cancel());effects=[]}
 function play(){
  stop()
  if(quiet.matches)return
  const width=mid.getBoundingClientRect().width
  const timing={delay:520,duration:760,easing:'cubic-bezier(.65,0,.18,1)',fill:'backwards'}
  effects.push(mid.animate([{clipPath:'inset(-35% 100% -35% 0)'},{clipPath:'inset(-35% 0% -35% 0)'}],timing))
  effects.push(tail.animate([{transform:'translateX(-'+width+'px)'},{transform:'translateX(0px)'}],timing))
  effects.push(stroke.animate([{strokeDasharray:'1 1',strokeDashoffset:1},{strokeDasharray:'1 1',strokeDashoffset:0}],{delay:1030,duration:870,easing:'ease-in-out',fill:'backwards'}))
 }
 quiet.addEventListener('change',stop)
 window.addEventListener('resize',stop)
 document.fonts.ready.then(play)
 link.addEventListener('click',play)
})()
