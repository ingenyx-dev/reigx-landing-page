(()=>{
 const buttons=[...document.querySelectorAll('.switch')],panels=document.querySelectorAll('.panel'),side=document.querySelectorAll('.side span'),pause=$('pause')
 let active=0,playing=!matchMedia('(prefers-reduced-motion:reduce)').matches,elapsed=0,last=0,visible=true
 function control(){
  pause.innerText=playing?'Ⅱ':'▶'
  pause.setAttribute('aria-label',tr(playing?'일시 정지|Pause slideshow':'재생|Play slideshow'))
 }
 function select(i){
  active=i; elapsed=0
  buttons.forEach((b,j)=>{
   b.setAttribute('aria-pressed',i===j)
   panels[j].hidden=i!==j
   side[j].classList.toggle('active',i===j)
   b.style.setProperty('--fill',j===i&&!playing?'100%':'0%')
  })
  control()
 }
 buttons.forEach((b,i)=>b.onclick=()=>{playing=false;select(i)})
 pause.onclick=()=>{playing=!playing;control()}
 new MutationObserver(control).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 new IntersectionObserver(([e])=>visible=e.isIntersecting).observe($('product'))
 function frame(t){
  if(playing&&visible&&!document.hidden){
   elapsed+=Math.min(t-last,100)
   if(elapsed>=7000)select((active+1)%3)
   buttons[active].style.setProperty('--fill',elapsed/70+'%')
  }
  last=t;requestAnimationFrame(frame)
 }
 select(0);requestAnimationFrame(frame)
 if($('backup'))$('backup').onclick=()=>{$('list').lastElementChild.click()}
 const header=document.querySelector('header')
 function scrollStyle(){header.classList.toggle('compact',scrollY>40)}
 addEventListener('scroll',scrollStyle,{passive:true});scrollStyle()
})()
