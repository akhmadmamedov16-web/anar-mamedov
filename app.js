const $=s=>document.querySelector(s)
const toggle=$('#toggle'),menu=$('#menu'),dialog=$('dialog')
function expand(state){toggle.setAttribute('aria-expanded',state);menu.classList.toggle('open',state)}
toggle.onclick=()=>expand(!menu.classList.contains('open'))
document.addEventListener('click',e=>{if(!toggle.contains(e.target))expand(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){expand(false);toggle.focus()}})
const choices=[...document.querySelectorAll('.choices button')], answers=document.querySelectorAll('.answer article')
choices.forEach((btn,i)=>{
 btn.insertAdjacentHTML('beforeend','<svg aria-hidden="true"><use href="#up"/></svg>')
 btn.onclick=()=>{
 choices.forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);answers[j].hidden=i!==j})
 if(innerWidth<=700) $('.answer').scrollIntoView({block:'nearest'})
 }
})
const telegram=$('#telegram'),url=telegram.href
$('#pick').onclick=()=>telegram.href=url+'?text='+encodeURIComponent('Здравствуйте! Хочу обсудить задачу. '+$('.choices [aria-pressed=true]').textContent+'.')
for(const a of document.querySelectorAll('[href="#contact"]:not(#pick)')) a.onclick=()=>telegram.href=url
$('#show').onclick=$('.screen').onclick=e=>{e.preventDefault();dialog.showModal()}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
