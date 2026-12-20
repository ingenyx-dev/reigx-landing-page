const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),tau=2*Math.PI
let running=!matchMedia('(prefers-reduced-motion: reduce)').matches,time=0,last=0,w,h
function draw(){
 ctx.clearRect(0,0,w,h)
 const mobile=w<=700,size=Math.min(w*(mobile?.265:.158),h*.258),cx=w*(mobile?.52:.765),cy=h*(mobile?.45:.485)
 ctx.save();ctx.translate(cx,cy);ctx.scale(size,size)
 const rings=[]
 for(let i=0;i<=260;i++){
  const u=tau*i/260,a=u+.24*Math.sin(3*u+time),r=1.03+.25*Math.cos(3*u+time),x=r*Math.cos(a),y=r*Math.sin(a),z=.64*Math.sin(3*u+time),R=.47+.115*Math.sin(3*u+time+.5)
  let ring=[]
  for(let j=0;j<96;j++){
   let v=tau*j/96+u*.5, X=x+R*Math.cos(v)*Math.cos(a),Y=y+R*Math.cos(v)*Math.sin(a),Z=z+R*Math.sin(v),b=Y*.76-Z*.65
   ring.push([X*.88+b*.475,b*.88-X*.475,Y*.65+Z*.76])
  }
  rings.push(ring)
 }
 ctx.globalCompositeOperation='lighter'
 for(let i=0;i<260;i++){
  let ring=rings[i]
  for(let j=0;j<96;j++){
   let [x,y,z]=ring[j],k=(z+1.9)/3.8,light=.16+.84*k*k,pt=rings[i+1][j]
   ctx.fillStyle='rgba(66,242,215,'+light+')'
   let s=(.004+.007*k)*(j%12===0?1.45:1)
   ctx.fillRect(x,y,s,s)
   if(j%3===0){ctx.strokeStyle='rgba(33,218,202,'+light*.53+')';ctx.lineWidth=.0028;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(...pt.slice(0,2));ctx.stroke()}
  }
 }
 ctx.restore()
}
function resize(){w=canvas.clientWidth;h=canvas.clientHeight;let d=Math.min(devicePixelRatio,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);draw()}
function frame(t){if(!running)return;if(t-last>55&&canvas.getBoundingClientRect().bottom>0){time+=.009;draw();last=t}requestAnimationFrame(frame)}
function update(){$('motion').classList.toggle('paused',!running);$('motion').ariaLabel=tr(running?'일시 정지|Pause animation':'재생|Play animation')}
$('motion').onclick=()=>{running=!running;update();if(running)requestAnimationFrame(frame)}
render();resize();addEventListener('resize',resize);requestAnimationFrame(frame)
