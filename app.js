const $=s=>document.querySelector(s)
const toggle=$('#toggle'),menu=$('#menu'),dialog=$('dialog')
function expand(state){toggle.setAttribute('aria-expanded',state);menu.classList.toggle('open',state)}
toggle.onclick=()=>{
 const open=!menu.classList.contains('open')
 expand(open)
 if(open) menu.querySelector('a').focus({preventScroll:true})
}
document.addEventListener('focusin',e=>{
 if(!menu.contains(e.target)&&!toggle.contains(e.target)) expand(false)
})
document.addEventListener('click',e=>{if(!toggle.contains(e.target))expand(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){expand(false);toggle.focus()}})
const choices=[...document.querySelectorAll('.choices button')], answers=document.querySelectorAll('.answer article')
choices.forEach((btn,i)=>{
 btn.insertAdjacentHTML('beforeend','<svg aria-hidden="true"><use href="#up"/></svg>')
 btn.onclick=()=>{
 choices.forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);answers[j].hidden=i!==j})
 draft();if(innerWidth<=700) $('.answer').scrollIntoView({block:'nearest'})
 }
})
const telegram=$('#telegram'),url=telegram.href
const topic=$('#topic')
function draft(){
 const title=$('.choices [aria-pressed=true]').textContent.trim()
 const link=new URL(url)
 link.searchParams.set('text','Здравствуйте! Хочу обсудить задачу. '+title+'.')
 telegram.href=link.href.replaceAll('+','%20')
 topic.querySelector('span').textContent='Тема для Telegram — «'+title+'»'
 topic.hidden=false
}
function resetTopic(){
 telegram.href=url
 topic.hidden=true
}
$('#pick').onclick=draft
$('#topic button').onclick=()=>{resetTopic();telegram.focus({preventScroll:true})}
for(const a of document.querySelectorAll('[href="#contact"]:not(#pick)')) a.onclick=resetTopic
$('#show').onclick=e=>{e.preventDefault();dialog.showModal()}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}

const data=[
['На сайте можно выбрать время замера.','Как замерщик получает адрес и время встречи?','Если менеджер переносит запись вручную, можно связать форму с календарём.'],
['На сайте есть прайс по маркам машин.','Сколько раз в день мастер отвечает на вопросы о ценах?','Если вопросы повторяются, можно настроить ответы по прайсу.'],
['На пробный урок записываются через форму и чат.','Как администратор замечает повторную запись?','Если повторов много, стоит сверять заявки из обоих каналов.']]
const tabs=[...document.querySelectorAll('.tabs button')]
function select(i){tabs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('#facts').innerHTML=data[i].map((v,j)=>'<small>'+['Что видно на сайте','Что спрошу у владельца','Возможное решение'][j]+'</small><p>'+v+'</p>').join('')}
tabs.forEach((b,i)=>b.onclick=()=>select(i));select(0)

let step=0
const pathSteps=[['Сайт мастерской','«Хочу заказать замер кухни. Перезвоните после 16:00».','Оставить тестовую заявку'],['Заявка в CRM','Заказ на замер сохранён. Менеджер Анна получила задачу на 16:00.','Посмотреть напоминание'],['Время перезвонить','Анна видит напоминание и текст заявки. После звонка она сможет отметить результат.','Пройти ещё раз']]
function stepView(){
 const [h,p,b]=pathSteps[step]
 $('#stage').innerHTML='<h3>'+h+'</h3><p>'+p+'</p>'
 $('#advance').textContent=b;$('#num').textContent='0'+(step+1)+' / 03'
 $('#track').style.strokeDasharray=step+' 3'
 $('#dot').setAttribute('cx',14+186*step)
}
$('#advance').onclick=()=>{step=(step+1)%3;stepView()};stepView()
