(() => {
  if (customElements.get('vibe-work')) return
  const base = new URL('./assets/', document.currentScript.src || location.href)
  const images = [0,1,2].map(i=>new URL(i+'.webp',base).href)
  const places=['남산타워','한강의 저녁','북촌 한옥길']
  const data=[
    ['콘텐츠 제작','릴스 자동화',['02:00 주제 수집','02:14 대본 3편 작성','03:40 음성 합성','05:30 영상 편집','07:00 인스타그램 업로드 완료']],
    ['업무 자동화','주간 보고서',['08:00 주문 내역 수집','08:01 중복 데이터 정리','08:02 요일별 주문 집계','08:03 지난주와 비교','08:04 보고서 작성 완료']],
    ['나만의 서비스','예약 페이지 제작',['01 예약 항목 구성','02 날짜 선택 기능 구현','03 예약 가능 시간 연결','04 모바일 화면 확인','05 예약 페이지 완성']],
    ['개인 맞춤형 AI','아침 일정 브리핑',['07:30 오늘 일정 확인','07:31 메일에서 요청 사항 수집','07:32 마감 시간 확인','07:33 우선순위 정리','07:34 아침 브리핑 준비 완료']]
  ]
  const results=[
    '<div class="photos">'+images.map((src,i)=>`<button class="photo" aria-label="${places[i]} 사진 확대"><img loading="lazy" decoding="async" src="${src}" style="object-position:50% ${[44,52,46][i]}%" alt="${places[i]}"><svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M4 10V4H10M14 20H20V14M4 4L10 10M20 20L14 14"/></svg></button>`).join('')+'</div>',
    '<div class="box report"><div>이번 주 주문<strong>126건</strong>지난주 112건</div><div class="bars">'+[12,15,20,14,26,21,18].map((v,i)=>`<div><em style="height:${v*2}px"></em>${'월화수목금토일'[i]}</div>`).join('')+'</div></div>',
    '<div class="box booking"><img src="'+images[2]+'" alt="북촌"><div>스냅 촬영 예약<strong>북촌 한옥길</strong><small>10:00</small>　14:00　16:00</div></div>',
    '<div class="box brief"><div>오늘의 일정<strong>오전 10시 촬영이 있어요.</strong>출발 전에 고객이 보낸 촬영 목록을 확인하세요.</div></div>'
  ]
  class Work extends HTMLElement{
    static get observedAttributes(){return ['mode']}
    attributeChangedCallback(){if(this.active)this.render()}
    connectedCallback(){
      this.active=true
      if(!this.shadowRoot)this.attachShadow({mode:'open'})
      this.motion=matchMedia('(prefers-reduced-motion: reduce)')
      this.render()
      this.observer=new IntersectionObserver(entries=>{
        if(entries.some(e=>e.isIntersecting)){this.shown=true;this.start();this.observer.disconnect()}
      },{threshold:0.15})
      this.observer.observe(this)
    }
    disconnectedCallback(){this.active=false;this.observer.disconnect();clearTimeout(this.timer)}
    start(){
      const panel=this.shadowRoot.querySelector('article')
      if(this.motion.matches||this.hasAttribute('still')) return
      panel.classList.add('run')
      panel.querySelector('.state').textContent='진행 중'
      this.timer=setTimeout(()=>{panel.querySelector('.state').textContent='완료'},2020)
    }
    render(){
      clearTimeout(this.timer)
      const i=Number(this.getAttribute('mode'))||0
      const n=data[i]?i:0
      const root=this.shadowRoot
      root.innerHTML=`<style>
      :host{display:block;min-width:0;--a:var(--vibe-accent,#40eac0);color:#f7f7f8;font:500 16px/1.5 Pretendard,"Noto Sans KR",system-ui,sans-serif;letter-spacing:-.025em}
      *{box-sizing:border-box}button{font:inherit;color:inherit;cursor:pointer;background:transparent;border:0;padding:0}
      button:focus-visible{outline:2px solid var(--a);outline-offset:3px}
      article{padding:5%;border-radius:18px;border:1px solid #303036;background:linear-gradient(125deg,#141518,#0e0f11)}
      header,.line,.box,.bars,.photos{display:flex;align-items:center}
      header{justify-content:space-between;font-size:clamp(20px,1.55vw,25px);font-weight:700}
      .state{font-size:13px;font-weight:500;color:#c9cdcf}
      .state:before{content:"";display:inline-block;width:7px;height:7px;background:var(--a);border-radius:50%;margin-right:8px}
      .list{margin:18px 0 22px}
      .line{height:34px;font-size:15px}
      time{width:65px;font:13px monospace;color:#a3a6ad}
      .mark{position:relative;width:18px;height:18px;margin-right:16px}
      .line:not(:last-child) .mark:after{position:absolute;content:"";top:20px;left:8px;height:12px;width:1px;background:#3d494a}
      .mark svg{display:block;width:100%}
      .line:last-child{color:var(--a)}
      .result{display:grid;align-items:center;min-height:112px;aspect-ratio:4/1}.photos{gap:2%}.photo{width:32%;position:relative;border-radius:10px;overflow:hidden}
      .photo:before{content:"";display:block;padding-top:78%}
      .photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .5s}
      .photo svg{position:absolute;width:18px;bottom:9px;left:9px;filter:drop-shadow(0 1px 2px #000)}
      .box{min-height:112px;aspect-ratio:4/1;border-radius:10px;background:#1a1c20;padding:12px 5%;font-size:13px;color:#bbbfc7;justify-content:space-between}
      strong{display:block;font-size:19px;color:#fff;margin:4px 0}
      .bars{width:55%;justify-content:space-between;align-items:flex-end;font-size:11px}
      em{display:block;width:12px;background:var(--a);margin-bottom:6px;border-radius:3px}
      .booking{justify-content:flex-start;gap:6%}.booking img{width:24%;height:86px;object-fit:cover;border-radius:7px}
      small{color:var(--a);font-size:inherit}
      footer{margin-top:12px;font-size:12px;color:#999da5}
      dialog{background:#111;color:white;border:none;padding:0;border-radius:14px;max-width:88vw}
      dialog::backdrop{background:#000c}dialog img{display:block;max-height:80vh;max-width:85vw}
      dialog button{position:absolute;right:10px;top:10px;background:#111b;border-radius:50%;width:38px;height:38px;font-size:24px}
      @media(max-width:600px){.result,.box{aspect-ratio:auto;width:100%}.box{min-height:112px}.line{font-size:13px}time{width:53px;font-size:12px}.mark{margin-right:10px}.box{font-size:12px}strong{font-size:16px}}
      @media(prefers-reduced-motion:no-preference){
      .photo:hover img{transform:scale(1.05)}
      .run .line{animation:appear .38s ease-out both;animation-delay:var(--t)}
      .run .result{animation:appear .48s 2s both}
      @keyframes appear{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}}
      </style>
      <article aria-label="${data[n][0]} 시연"><header>${data[n][1]}<span class="state">완료</span></header>
      <div class="list">${data[n][2].map((s,j)=>`<div class="line" style="--t:${j*.4}s"><time>${s.split(' ')[0]}</time><div class="mark"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="var(--a)"/><path d="M5 10l3 3 7-7" fill="none" stroke="#101715" stroke-width="2"/></svg></div>${s.slice(s.indexOf(' ')+1)}</div>`).join('')}</div>
      <div class="result">${results[n]}</div><footer>자동화 시연 예시${n===0?', AI 생성 이미지':''}</footer></article>
      <dialog aria-label="사진 미리보기"><img alt=""><button aria-label="닫기">×</button></dialog>`
      const modal=root.querySelector('dialog')
      root.querySelectorAll('.photo').forEach((button,k)=>button.onclick=()=>{
        const photo=modal.querySelector('img')
        photo.src=images[k];photo.alt=places[k];modal.showModal()
      })
      modal.onclick=e=>{if(e.target.tagName!=='IMG')modal.close()}
      if(this.shown)this.start()
    }
  }
  customElements.define('vibe-work',Work)
})()
