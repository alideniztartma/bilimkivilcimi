/* #BilimKıvılcımı · Uzaktan anlık tema ve duyuru (live.json) */
(function(){
  const URL='https://raw.githubusercontent.com/alideniztartma/bilimkivilcimi/main/live.json';
  const KEY='bk_live_v1',DISM='bk_live_dism';
  let cur=null,raf=0,cvs=null,ctx=null,parts=[],onResize=null;

  function stopFx(){
    if(raf){cancelAnimationFrame(raf);raf=0}
    if(onResize){window.removeEventListener('resize',onResize);onResize=null}
    if(cvs){cvs.remove();cvs=null;ctx=null}
    parts=[];
    document.documentElement.removeAttribute('data-live-tema');
  }

  function startFx(kind){
    stopFx();
    if(!kind)return;
    document.documentElement.setAttribute('data-live-tema',kind);
    if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    if(kind!=='kar'&&kind!=='konfeti')return;
    cvs=document.createElement('canvas');
    cvs.id='bkFxCanvas';
    cvs.setAttribute('aria-hidden','true');
    cvs.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9990';
    document.body.appendChild(cvs);
    ctx=cvs.getContext('2d');
    let W=0,H=0;
    const resize=()=>{const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cvs.width=W*d;cvs.height=H*d;ctx.setTransform(d,0,0,d,0,0)};
    resize();
    onResize=resize;window.addEventListener('resize',resize,{passive:true});
    const n=kind==='kar'?42:28;
    const cols=['#E8B53A','#D9822B','#7E9B56','#E66B5B','#FBF6EA'];
    for(let i=0;i<n;i++){
      parts.push({
        x:Math.random()*W,y:Math.random()*H,
        r:kind==='kar'?1.8+Math.random()*3.2:2.5+Math.random()*3.5,
        vy:kind==='kar'?18+Math.random()*32:22+Math.random()*28,
        vx:(Math.random()-.5)*14,
        ph:Math.random()*6.28,
        a:.35+Math.random()*.5,
        c:cols[i%cols.length],
        rot:Math.random()*6.28
      });
    }
    let last=performance.now();
    const tick=now=>{
      if(!cvs)return;
      raf=requestAnimationFrame(tick);
      if(document.hidden){last=now;return}
      const dt=Math.min(.05,(now-last)/1000);last=now;
      ctx.clearRect(0,0,W,H);
      const dark=document.documentElement.dataset.theme==='dark';
      for(const p of parts){
        p.ph+=dt*1.2;
        p.x+=(p.vx+Math.sin(p.ph)*12)*dt;
        p.y+=p.vy*dt;
        if(p.y>H+12){p.y=-10;p.x=Math.random()*W}
        if(p.x<-12)p.x=W+10;if(p.x>W+12)p.x=-10;
        ctx.save();
        ctx.globalAlpha=p.a;
        if(kind==='kar'){
          ctx.fillStyle=dark?'#EEF6FF':'#FFFFFF';
          ctx.shadowColor=dark?'rgba(180,220,255,.45)':'rgba(120,150,190,.35)';
          ctx.shadowBlur=4;
          ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill();
        }else{
          p.rot+=dt*2;
          ctx.translate(p.x,p.y);ctx.rotate(p.rot);
          ctx.fillStyle=p.c;
          ctx.fillRect(-p.r,-p.r*.55,p.r*2,p.r*1.1);
        }
        ctx.restore();
      }
    };
    raf=requestAnimationFrame(tick);
  }

  function renderBanner(d){
    const old=document.getElementById('liveBanner');
    if(old)old.remove();
    if(!d||!d.metin)return;
    const id=String(d.id||d.metin);
    try{if(localStorage.getItem(DISM)===id)return}catch(_){}
    /* Öğren sayfasında yol haritasının üstü (#path yeniden çizilir, şerit onun dışında durur) */
    const pg=document.querySelector('section[data-page="ogren"]');
    if(!pg)return;
    const el=document.createElement('div');
    el.id='liveBanner';
    el.className='live-ban '+(d.renk||'ember');
    el.innerHTML=`<div class="live-ban-t">${d.baslik?`<b>${esc(d.baslik)}</b> `:''}<span>${esc(d.metin)}</span></div><button type="button" class="live-ban-x" aria-label="Kapat">&times;</button>`;
    el.querySelector('.live-ban-x').onclick=()=>{try{localStorage.setItem(DISM,id)}catch(_){};el.remove()};
    pg.insertBefore(el,pg.firstChild);
  }

  function applyLive(cfg){
    if(!cfg||typeof cfg!=='object')return;
    cur=cfg;
    startFx(cfg.tema||'');
    renderBanner(cfg.duyuru||null);
  }

  async function syncLive(){
    try{
      const r=await fetch(URL+'?t='+Math.floor(Date.now()/300000),{cache:'no-store'});
      if(!r.ok)return;
      const cfg=await r.json();
      if(cfg&&typeof cfg==='object'){
        try{localStorage.setItem(KEY,JSON.stringify(cfg))}catch(_){}
        applyLive(cfg);
      }
    }catch(_){}
  }

  window.bkLiveTest=function(cfg){applyLive(cfg||{})};
  window.addEventListener('DOMContentLoaded',()=>{
    try{const saved=JSON.parse(localStorage.getItem(KEY)||'null');if(saved)applyLive(saved)}catch(_){}
    const q=new URLSearchParams(location.search).get('tema');
    if(q)applyLive({tema:q});
    syncLive();
  });
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncLive()});
})();
