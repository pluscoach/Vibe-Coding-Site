(()=>{
const {sin,cos,exp,PI}=Math,clamp=v=>Math.max(0,Math.min(1,v));
const mounted=new WeakMap();
function mount(host){
 if(mounted.has(host))return mounted.get(host);
 const art=host.querySelector('.tvh-art'),canvas=art.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false});
 if(!ctx)return ()=>{};
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let width,height,scale,small,points,sky,inside=false,id=0,prev=0,time=0,mx=0,my=0,ax=0,ay=0,scroll=0;
 function size(){
  width=art.clientWidth;height=art.clientHeight;if(!width||!height)return;
  small=width<height;scale=Math.min(2,devicePixelRatio||1,Math.sqrt(5200000/width/height));
  canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);
  ctx.setTransform(scale,0,0,scale,0,0);
  sky=ctx.createRadialGradient(width*.45,height*.52,0,width*.45,height*.52,width*.85);
  sky.addColorStop(0,'#08090c');sky.addColorStop(1,'#040508');
  points=[];
  const cols=small?86:135,rows=small?47:65;
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
   const u=i/cols,v=j/rows;
   points.push([u,v,sin(i*887+j*73),cos(i*71+j*11),exp(-3.6*u)]);
  }
  read();draw(time);art.dataset.ready='';
 }
 function sheet(t,flip,s){
  const a=small?.65:1,ratio=Math.min(1.35,Math.max(.66,width/1600));
  const D=host.dataset,base=flip?(D.c2||'#8aa6ee'):(D.c1||'#bccfff'),mc=D.mc||'#3df5c4',mix=+(D.mix||0);ctx.fillStyle=base;
  for(const [u,v,jx,jy,q] of points){
   const phase=t+u*5.2-v*1.9,curve=sin(phase);
   let x=-.112+.94*u+.084*sin(4*v-1.7+u*4+.5*sin(t))*(.95-u)+.019*curve;
   const fa=PI*2*v+u*2.8-.67+.56*sin(t),fg=Math.abs(1+.18*PI*2*cos(fa)),ff=.45+.55*clamp(fg/.9);
   let y=.94-.91*q+.026*sin(5*u-t)+(.90-.56*u)*(v-.29+.18*sin(fa))+.046*curve;
   y+=.032*cos(8*u+4*v-t);
   x+=.019*mx*(v+.3);y+=.031*my*cos(5*u-v);
   let fade=clamp((.81-u)*3.4)*clamp(v*6)*clamp((1-v)*12);
   if(small){x*=1.55;y=.80+(y-.72)*.46}
   if(flip){x=1-x*.81;y=(1-y)*(small?.88:.91)}
   x+=s*(jx*.11+(flip?.045:-.045));y+=s*(jy*.12-.38); // 스크롤하면 위로 퍼져 올라감
   if(x<0||x>1||y<0||y>1)continue;
   const d=(x-.5)**2/(small?.53:.37)**2+(y-.49)**2/(small?.31:.37)**2;
   fade*=clamp((d-.73)*1.55)*(1-.8*s);
   const depth=flip?1-y:y;
   const alpha=fade*(flip?(.18+.82*clamp(y*7)):1)*1.18*(.12+.84*depth**2)*(.84+.16*curve)*(flip?.64:1)*.78*ff;
   if(alpha<.02)continue;
   const radius=(ratio*(.59+2.0*depth**3*(1-u)**2)*(flip?.78:1)*a+(small?.21:0))*(.72+.28*ff);
   if(mix){const m=(jx*.5+.5)<mix;ctx.fillStyle=m?mc:base;ctx.globalAlpha=clamp(alpha*(m?1.25:1))}else ctx.globalAlpha=clamp(alpha);
   ctx.beginPath();ctx.arc(x*width,y*height,radius,0,PI*2);ctx.fill()
  }
 }
 function draw(seconds){
  ctx.globalAlpha=1;ctx.fillStyle=sky;ctx.fillRect(0,0,width,height);
  const t=seconds*PI/15,s=reduce.matches?0:scroll;
  sheet(t,false,s);sheet(t+1.75,true,s);ctx.globalAlpha=1
 }
 function loop(now){
  id=0;if(!inside||document.hidden||reduce.matches)return;
  if(!prev||now-prev>=(small?39:31)){
   const dt=prev?Math.min((now-prev)/1000,.08):0;time+=dt;prev=now;
   const f=1-exp(-dt*4);mx+=(ax-mx)*f;my+=(ay-my)*f;draw(time)
  }
  id=requestAnimationFrame(loop)
 }
 function play(){
  cancelAnimationFrame(id);prev=0;
  if(reduce.matches){mx=my=0;if(sky)draw(0)}
  else if(inside&&!document.hidden)id=requestAnimationFrame(loop)
 }
 function read(){if(height)scroll=clamp(host.__tvhProgress?host.__tvhProgress():-host.getBoundingClientRect().top/height)}
 function move(e){if(e.pointerType==='touch'||reduce.matches)return;const r=host.getBoundingClientRect();ax=2*(e.clientX-r.left)/width-1;ay=2*(e.clientY-r.top)/height-1}
 function leave(){ax=ay=0}
 const ro=new ResizeObserver(size),io=new IntersectionObserver(([e])=>{inside=e.isIntersecting;read();play()});
 size();ro.observe(art);io.observe(host);
 host.addEventListener('pointermove',move);host.addEventListener('pointerleave',leave);
 window.addEventListener('scroll',read,{passive:true});document.addEventListener('visibilitychange',play);reduce.addEventListener('change',play);
 function dispose(){io.disconnect();ro.disconnect();cancelAnimationFrame(id);host.removeEventListener('pointermove',move);host.removeEventListener('pointerleave',leave);window.removeEventListener('scroll',read);document.removeEventListener('visibilitychange',play);reduce.removeEventListener('change',play);mounted.delete(host);delete art.dataset.ready;canvas.width=canvas.width}
 mounted.set(host,dispose);return dispose
}
window.TViewHero={mount};document.querySelectorAll('.tvh').forEach(mount)
})();
