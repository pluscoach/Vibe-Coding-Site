(()=>{
const base=new URL('assets/',document.currentScript.src)
class SeoulReel extends HTMLElement{
 connectedCallback(){
 const root=this.shadowRoot||this.attachShadow({mode:'open'})
 root.innerHTML=`<style>
 :host{display:block;width:min(90vw,455px,77svh);max-width:100%;color:#f5f5f5;font:600 14px/1.4 Pretendard,system-ui,sans-serif;font-variant-numeric:tabular-nums;--mint:#40eac0}
 header{width:76%;margin:0 auto 4%;display:flex;align-items:center;gap:9px}
 header:before{content:"";width:9px;height:9px;background:var(--mint);border-radius:50%}
 output{margin-left:auto}
 button{display:block;position:relative;padding:0;margin:auto;width:63%;aspect-ratio:5/7;border:0;border-radius:12px;overflow:hidden;background:#171717;cursor:pointer}
 button img,button video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;will-change:opacity,transform}
 button:after{content:"";position:absolute;inset:60% 0 0;background:linear-gradient(transparent,#0006)}
 i{position:absolute;z-index:1;left:7%;bottom:6%;display:flex;gap:5px;filter:drop-shadow(0 1px 4px #000)}
 i:before,i:after{content:"";width:5px;height:20px;border-radius:2px;background:white}
 .paused i{background:white;clip-path:polygon(0 0,100% 50%,0 100%);width:17px;height:20px}
 .paused i:before,.paused i:after{display:none}
 section{position:relative;margin:44px 0 14px;cursor:pointer}
 div{display:flex;overflow:hidden;border-radius:6px;background:#161616}
 div img{width:10%;aspect-ratio:8/7;box-sizing:border-box;border-right:1px solid #111;filter:brightness(.82)}
 svg{display:block;width:100%;margin-top:3%;height:19px}
 b{position:absolute;top:-12px;bottom:-7px;width:2px;background:white;box-shadow:0 0 4px #0006;pointer-events:none}
 span{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);font-size:11px;color:#111;background:white;border-radius:4px;padding:2px 5px}
 input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:pan-y}
 section:focus-within,button:focus-visible{outline:2px solid var(--mint);outline-offset:5px}
 </style><header>릴스 자동 편집 중<output aria-live="off"></output></header>
 <button><i></i></button><section><div></div><svg aria-hidden="true" viewBox="0 0 480 20" preserveAspectRatio="none"></svg><b><span></span></b><input type="range" min="0" max="100" step=".1" aria-label="미리보기 재생 위치"></section>`
 const q=s=>root.querySelector(s),btn=q('button'),slider=q('input'),head=q('b')
 const add=(el,name)=>{const im=new Image();im.alt='';im.src=new URL(name+'.webp',base);el.prepend(im);return im}
 // video 속성이 있으면 사진 3장 대신 실제 영상(무음 반복)을 재생하고, 진행률은 영상 시간에 맞춤
 const vsrc=this.getAttribute('video'),vdir=vsrc&&new URL('./',new URL(vsrc,document.baseURI))
 let vid=null
 if(vsrc){vid=document.createElement('video');Object.assign(vid,{muted:true,loop:true,playsInline:true,preload:'metadata'})
  vid.setAttribute('muted','');vid.setAttribute('playsinline','');vid.setAttribute('aria-hidden','true')
  if(this.getAttribute('poster'))vid.poster=new URL(this.getAttribute('poster'),document.baseURI);vid.src=new URL(vsrc,document.baseURI);btn.prepend(vid)}
 const imgs=vid?[]:[1,2,3].map(n=>add(btn,n)).reverse()
 for(let j=9;j>=0;j--){if(vid){const im=new Image();im.alt='';im.src=new URL('t'+j+'.jpg',vdir);q('div').prepend(im)}else add(q('div'),'t'+j)}
 q('svg').innerHTML=Array.from({length:160},(_,j)=>{
 const h=1+8*Math.abs(Math.sin(j*1.3)*Math.cos(.17*j)*Math.sin(.07*j))
 return '<rect fill="#40eac0" x="'+3*j+'" y="'+(10-h)+'" width="1.8" height="'+2*h+'" rx="1"/>'
 }).join('')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let p=vid?0:68,paused=reduced.matches,visible=false,drag=false,raf,last
 const draw=()=>{
 const label=Math.round(p)+'%'
 q('output').textContent=q('span').textContent=label
 head.style.left=p+'%';slider.value=p
 const clamp=x=>Math.min(1,Math.max(0,x))
 const ease=x=>x*x*(3-2*x)
 const fade=end=>ease(clamp((p-end+4)/4))
 if(vid)return
 imgs[0].style.opacity=p<30?1-fade(30):fade(100)
 imgs[1].style.opacity=p<30?1:1-fade(60)
 imgs[2].style.opacity=p<30?0:1
 imgs.forEach((im,j)=>{
 const t=clamp((p-[0,26,56][j])/[30,34,44][j])
 im.style.transform='scale('+(1.025+.065*(j===1?1-t:t))+') translateX('+((t-.5)*1.6)+'%)'
 })
 }
 const tick=now=>{if(vid){if(vid.duration)p=vid.currentTime/vid.duration*100}else p=(p+Math.min(60,now-last)/120)%100;last=now;draw();raf=requestAnimationFrame(tick)}
 const sync=()=>{cancelAnimationFrame(raf);btn.classList.toggle('paused',paused);btn.setAttribute('aria-label',paused?'미리보기 재생':'미리보기 일시정지')
 const run=!paused&&visible&&!document.hidden&&!drag
 if(vid){if(run)vid.play().catch(()=>{});else vid.pause()}
 if(run){last=performance.now();raf=requestAnimationFrame(tick)}}
 btn.onclick=()=>{paused=!paused;sync()}
 slider.onpointerdown=()=>{drag=true;sync()}
 slider.onpointerup=slider.onpointercancel=slider.onlostpointercapture=()=>{drag=false;sync()}
 slider.oninput=()=>{p=+slider.value;if(vid&&vid.duration)vid.currentTime=p/100*vid.duration;draw()}
 const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()})
 observer.observe(this)
 document.addEventListener('visibilitychange',sync)
 this.cleanup=()=>{observer.disconnect();cancelAnimationFrame(raf);if(vid)vid.pause();document.removeEventListener('visibilitychange',sync)}
 draw();sync()
 }
 disconnectedCallback(){this.cleanup?.()}
}
if(!customElements.get('seoul-reel'))customElements.define('seoul-reel',SeoulReel)
})()
