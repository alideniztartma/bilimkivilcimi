/* #BilimKıvılcımı · Etkileşimli alıştırmalar: devre (canlı devre kur/onar), kaydir (kaydırıcılı deney sahneleri),
   ayir (kutulara ayır, sürükle-bırak), tahmin (önce tahmin et, sonra gör), canli (canlı algoritma: dizilen program sahnede
   harfiyen çalışır; biçim aşağıda "5) CANLI" başlığında):
   {t:'canli', q:'Anka için Antakya usulü çay demle!', sahne:'cay',
    adimlar:['kaynat','demlik','dok','bekle','doldur'],   // DOĞRU sıra (sahne adım kimlikleri) ya da genel sahnede 'metin' / {id,t,hata,i}
    fazla:['tuz'],                // isteğe bağlı şaşırtmaca adımlar (sahnede tanımlı kimlik ya da {id,t,hata})
    hazir:['kaynat','doldur',...],// isteğe bağlı: program HATALI hazır gelir; ilk Çalıştır gösterir, çocuk düzeltir
    tip:'...'}
   learn.js → buildEx0 sonunda EXT[ex.t].build(ex,{el,o,ch,top,qHead,mini,autoCheck}) çağrılır.
   Bu dosya gorsel.js'ten hemen sonra yüklenir: GK, gt, gGear hazırdır; sfx, haptic, anka, FIG çalışma anında kullanılır.
   Bütün yardımcılar aşağıdaki kapalı fonksiyonun içindedir (genel ad alanını kirletmez); dışarıya yalnızca EXT açılır. */
'use strict';
const EXT={};
(function(){
const C=GK,BG='#FBF6EA',MUT='#6B604A',W=360;
const nf=(v,d=1)=>Number(v).toLocaleString('tr-TR',{maximumFractionDigits:d});
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const mix=(h1,h2,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),a=p(h1),b=p(h2);return '#'+a.map((x,i)=>Math.round(lerp(x,b[i],cl(t,0,1))).toString(16).padStart(2,'0')).join('')};
const RM=()=>typeof reduce!=='undefined'&&reduce;

/* ---------- Ses ve titreşim (ses kapalıysa sessizce geçer) ---------- */
const snd=k=>{try{if(typeof sfx==='object'&&sfx[k])sfx[k]()}catch(e){}};
const vib=k=>{try{if(typeof haptic==='function')haptic(k)}catch(e){}};
const syn=f=>{try{if(typeof seReady==='function'&&seReady())f(AC.currentTime)}catch(e){}};
const SND={
  click(){syn(t=>{seNoise({f:4200,q:5,t,v:.09,d:.02,a:.0005});seNote({f:1700,to:700,t,v:.05,d:.03,type:'triangle'})});vib('light')},
  on(){syn(t=>{const b=seBus(.25);seBell(seMidi(84),t,.05,.35,b);seBell(seMidi(91),t+.06,.04,.4,b)})},
  motor(){syn(t=>{seNote({f:70,to:190,glide:.45,type:'sawtooth',lp:700,t,v:.07,d:.55});seNote({f:140,to:380,glide:.45,type:'triangle',t,v:.03,d:.5})})},
  bell(){syn(t=>{const b=seBus(.3);[0,.12,.24,.36].forEach(d=>seBell(seMidi(93),t+d,.045,.22,b))})},
  spark(){syn(t=>{seNoise({f:2800,to:900,q:.9,t,v:.22,d:.34,a:.002});seNote({f:96,type:'sawtooth',lp:1400,t,v:.09,d:.4,vib:[38,24]});seNoise({f:6500,q:3,t:t+.06,v:.07,d:.07,a:.001});seNoise({f:5200,q:3,t:t+.17,v:.06,d:.06,a:.001})});vib('heavy')},
  pop(){syn(t=>{seNoise({f:2600,to:240,ft:'lowpass',q:.7,t,v:.34,d:.3,a:.001});seNote({f:190,to:48,t,v:.2,d:.22});seNoise({f:900,q:1,t:t+.12,v:.06,d:.6,a:.05})});vib('heavy')},
  drum(){syn(t=>{let o=0;for(let i=0;i<11;i++){seNoise({f:200+i*8,q:.9,t:t+o,v:.13+i*.012,d:.07,a:.002});seNote({f:72,t:t+o,v:.05+i*.006,d:.08});o+=Math.max(.045,.12-i*.008)}})},
  reveal(){syn(t=>{const b=seBus(.35);[72,76,79,84].forEach((m,i)=>seBell(seMidi(m),t+i*.055,.05,.55,b))});snd('whoosh')},
  balance(){syn(t=>{const b=seBus(.3);[79,84,88].forEach((m,i)=>seBell(seMidi(m),t+i*.07,.05,.5,b))});vib('ok')},
  /* canlı algoritma */
  pour(){syn(t=>{seNoise({f:700,to:1500,q:1.3,t,v:.13,d:.62,a:.06,swell:.5});seNoise({f:2600,q:2,t:t+.1,v:.04,d:.45,a:.05})})},
  boil(){syn(t=>{for(let i=0;i<8;i++)seNote({f:260+Math.random()*420,to:520+Math.random()*700,t:t+i*.065,v:.045,d:.05})})},
  clock(){syn(t=>{[0,.25,.5].forEach((d,i)=>seNoise({f:i%2?2600:3400,q:6,t:t+d,v:.1,d:.03,a:.001}))})},
  boot(){syn(t=>{const b=seBus(.3);[60,64,67,72].forEach((m,i)=>seNote({f:seMidi(m),t:t+i*.09,v:.06,d:.12,type:'square',lp:2400,bus:b}))})},
  brush(){syn(t=>{[0,.1,.2,.3,.4].forEach(d=>seNoise({f:3400,q:1.4,t:t+d,v:.08,d:.08,a:.01}))})},
  crunch(){syn(t=>{[0,.1,.2].forEach(d=>seNoise({f:2200,q:.8,t:t+d,v:.17,d:.06,a:.001}))})},
  squish(){syn(t=>{seNote({f:420,to:160,t,v:.1,d:.22,type:'triangle'});seNoise({f:900,q:2,t,v:.07,d:.18})})},
  wah(){syn(t=>{[[392,370,.2],[370,349,.2],[349,247,.6]].forEach(([a,b,d],i)=>seNote({f:a,to:b,glide:d*.9,t:t+i*.24,v:.08,d,type:'sawtooth',lp:1200,vib:i===2?[6,7]:null}))});vib('bad')},
  yay(){syn(t=>{const b=seBus(.35);[72,76,79,84,88].forEach((m,i)=>seBell(seMidi(m),t+i*.075,.05,.6,b))});vib('ok')}
};
let tickT=0;const tickS=()=>{const n=performance.now();if(n-tickT>55){tickT=n;snd('tick')}};

/* ---------- Stil: yalnız bir kez eklenir. Önek xk- (mevcut sınıflarla çakışmaz) ---------- */
(function(){if(document.getElementById('xk-css'))return;const st=document.createElement('style');st.id='xk-css';st.textContent=`
.xk-sade .xk-rd,.xk-sade .xk-sc,.xk-sade .xk-val b{display:none}
.xk-w{display:grid;gap:clamp(6px,1.3vh,12px);gap:clamp(6px,1.3dvh,12px);min-width:0}
.xk-stage{position:relative;background:${BG};border:2px solid var(--line);border-radius:12px;padding:6px;overflow:hidden}
.xk-sv{position:relative}
.xk-sv>svg{display:block;width:100%;height:auto;overflow:visible;user-select:none;-webkit-user-select:none}
.xk-hit{position:absolute;width:52px;height:52px;transform:translate(-50%,-50%);border:2px solid transparent;border-radius:12px;background:transparent;cursor:pointer;padding:0;touch-action:manipulation}
@media (hover:hover){.xk-hit:hover{border-color:rgba(163,70,31,.35);border-style:dashed}}
.xk-hit:focus-visible{outline:3px solid #D9822B;outline-offset:1px}
.xk-hit[aria-disabled="true"]{cursor:not-allowed}
.xk-hit.xk-no{animation:xkNo .35s ease}
.xk-st{display:flex;align-items:center;gap:8px;min-height:44px;margin:0;padding:8px 14px;border-radius:10px;border:1px solid var(--line);background:var(--raised);font-weight:800;font-size:.98rem;line-height:1.3}
.xk-st::before{content:"";flex:none;width:12px;height:12px;border-radius:50%;background:var(--off)}
.xk-st.ok{background:var(--olive-soft);border-color:var(--olive);color:var(--olive-ts)}.xk-st.ok::before{background:var(--olive)}
.xk-st.warn{background:color-mix(in srgb,var(--ember) 16%,var(--raised));border-color:var(--ember)}.xk-st.warn::before{background:var(--ember)}
.xk-st.bad{background:var(--garnet-soft);border-color:var(--garnet);color:var(--garnet)}.xk-st.bad::before{background:var(--garnet);animation:xkBlink .5s steps(2) infinite}
.xk-tl{font:800 .75rem/1.2 var(--body);letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin:2px 0 -4px}
.xk-tray{display:flex;flex-wrap:wrap;gap:8px}
.xk-pc{display:inline-flex;align-items:center;gap:8px;min-height:52px;padding:5px 12px 5px 5px;border:1px solid var(--line);border-bottom:4px solid var(--line);border-radius:10px;background:var(--raised);color:var(--ink);font:800 .92rem/1.15 var(--body);cursor:pointer;touch-action:manipulation;transition:transform .15s,background-color .15s,border-color .15s}
.xk-pc:active{transform:translateY(2px)}
.xk-pc .xk-ic{flex:none;width:52px;height:36px;display:grid;place-items:center;background:${BG};border-radius:7px;border:1px solid #E4D6B8}
.xk-pc .xk-ic svg{width:52px;height:36px;display:block}
.xk-pc[aria-pressed="true"]{border-color:var(--terra);background:var(--terra-soft);color:var(--terra-ts);transform:translateY(-3px)}
.xk-pc:disabled{opacity:.32;cursor:default;transform:none;border-style:dashed}
.xk-tray.xk-ask .xk-pc:not(:disabled){animation:xkAsk .6s ease 2}
.xk-jolt{animation:xkJolt .4s ease}
/* kaydırıcı */
.xk-ctl{display:grid;gap:4px;padding:10px 12px 8px;border:1px solid var(--line);border-radius:12px;background:var(--raised)}
.xk-val{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.xk-val b{font:800 1.55rem/1.1 var(--display);color:var(--terra);font-variant-numeric:tabular-nums}
.xk-sl{display:grid;grid-template-columns:48px 1fr 48px;gap:8px;align-items:center}
.xk-pm{width:48px;height:48px;display:grid;place-items:center;padding:0;border:1px solid var(--line);border-bottom-width:4px;border-radius:50%;background:var(--tessera);color:var(--terra);font:800 1.6rem/1 var(--body);cursor:pointer;touch-action:manipulation}
.xk-pm:active{transform:translateY(2px)}
.xk-pm:disabled{opacity:.4;cursor:default;transform:none}
.xk-rw{position:relative;height:52px}
.xk-tr{position:absolute;left:18px;right:18px;top:50%;height:12px;margin-top:-6px;border-radius:6px;background:var(--sand)}
.xk-tr>i{position:absolute;left:0;top:0;bottom:0;width:var(--p,0%);border-radius:6px;background:linear-gradient(90deg,var(--ember),var(--terra))}
.xk-band{position:absolute;top:-9px;bottom:-9px;border:2px solid var(--olive);border-radius:8px;background:color-mix(in srgb,var(--olive) 22%,transparent);animation:xkIn .4s ease both}
.xk-rw input.xk-rg{position:absolute;inset:0;width:100%;height:52px;margin:0;background:transparent;-webkit-appearance:none;appearance:none;cursor:pointer;touch-action:pan-y}
.xk-rg:focus-visible{outline:3px solid var(--focus);outline-offset:2px;border-radius:10px}
.xk-rg::-webkit-slider-runnable-track{height:52px;background:transparent;border:0}
.xk-rg::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:36px;height:36px;margin-top:8px;border-radius:50%;background:var(--raised);border:5px solid var(--terra);box-shadow:0 3px 0 var(--rust);cursor:grab}
.xk-rg:active::-webkit-slider-thumb{cursor:grabbing;transform:scale(1.12)}
.xk-rg::-moz-range-track{height:52px;background:transparent;border:0}
.xk-rg::-moz-range-thumb{width:26px;height:26px;border-radius:50%;background:var(--raised);border:5px solid var(--terra);box-shadow:0 3px 0 var(--rust)}
.xk-rg:disabled{cursor:default}
.xk-rg:disabled::-webkit-slider-thumb{border-color:var(--off);box-shadow:none}
.xk-sc{display:flex;justify-content:space-between;padding:0 56px;font:700 .78rem/1 var(--body);color:var(--muted)}
.xk-rd{display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:8px}
.xk-m{min-width:0;padding:8px 10px 9px;border:1px solid var(--line);border-radius:10px;background:var(--raised);display:grid;gap:4px}
.xk-m span{font:800 .68rem/1.1 var(--body);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.xk-m b{font:800 1.05rem/1.15 var(--body);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.xk-m i{display:block;height:7px;border-radius:4px;background:var(--sand);overflow:hidden}
.xk-m i>u{display:block;height:100%;width:var(--p);background:var(--olive);border-radius:4px;transition:width .25s ease}
.xk-m.warn i>u{background:var(--ember)}.xk-m.bad i>u{background:var(--garnet)}.xk-m.bad b{color:var(--garnet)}
/* ayır */
.xk-pool{display:flex;flex-wrap:wrap;gap:8px;min-height:60px;padding:8px;border:2px dashed var(--line);border-radius:12px;align-content:flex-start}
.xk-pool.xk-over{border-color:var(--terra);background:var(--terra-soft)}
.xk-pool .xk-emp{margin:auto;color:var(--muted);font-weight:700;font-size:.9rem}
.xk-chip{display:inline-flex;align-items:center;min-height:48px;padding:8px 14px;border:1px solid var(--line);border-bottom:4px solid var(--line);border-radius:10px;background:var(--raised);color:var(--ink);font:800 .95rem/1.2 var(--body);cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;text-align:left;max-width:100%}
.xk-chip[aria-pressed="true"]{border-color:var(--terra);background:var(--terra-soft);color:var(--terra-ts);transform:translateY(-3px);box-shadow:0 6px 12px rgba(47,46,36,.14)}
.xk-chip.xk-ghost{opacity:.3}
.xk-chip.ok{border-color:var(--olive);background:var(--olive-soft);color:var(--olive-ts)}
.xk-chip.bad{border-color:var(--garnet);background:var(--garnet-soft);color:var(--garnet);animation:xkShake .45s ease 2}
.xk-chip.bad{flex-direction:column;gap:2px}
.xk-chip small{display:block;font-weight:700;font-size:.75rem;opacity:.9}
.xk-drag{position:fixed;z-index:200;pointer-events:none;margin:0;transform:rotate(-3deg) scale(1.06);box-shadow:0 12px 24px rgba(0,0,0,.25);opacity:.96;border-color:var(--terra)}
.xk-bins{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:8px}
.xk-bin{display:grid;grid-template-rows:auto 1fr;grid-template-columns:minmax(0,1fr);min-height:150px;border:2px solid var(--line);border-radius:12px;background:var(--raised);overflow:hidden;cursor:pointer;transition:border-color .15s,background-color .15s,transform .15s}
.xk-binh{display:flex;align-items:center;justify-content:center;gap:6px;min-height:48px;padding:6px 8px;border:0;border-bottom:2px solid var(--line);background:var(--bc);color:var(--bt,#FBF6EA);font:800 1.05rem/1.15 var(--body);letter-spacing:.01em;text-align:center;cursor:pointer;overflow-wrap:anywhere}
.xk-binin{display:flex;flex-direction:column;gap:6px;padding:8px 6px}
.xk-binin .xk-chip{width:100%;min-height:44px;padding:6px 9px;font-size:.88rem;justify-content:center;text-align:center;overflow-wrap:anywhere;hyphens:auto}
.xk-bins.xk-arm .xk-bin{border-style:dashed;border-color:var(--terra);animation:xkArm 1.2s ease-in-out infinite}
.xk-bin.xk-over{border-color:var(--terra);border-style:solid;background:var(--terra-soft);transform:scale(1.03)}
.xk-bin.xk-got{animation:xkGot .35s ease}
.lock-ui .xk-hit,.lock-ui .xk-pc,.lock-ui .xk-chip,.lock-ui .xk-binh,.lock-ui .xk-bin,.lock-ui .xk-pm,.lock-ui .xk-rg{pointer-events:none}
/* hızlı kaydır */
.xk-hz{display:grid;gap:12px;user-select:none;-webkit-user-select:none}
.xk-hzh{display:flex;align-items:center;gap:10px}
.xk-hzt{position:relative;flex:1;height:14px;border-radius:7px;background:var(--line);overflow:hidden}
.xk-hzt i{position:absolute;left:0;top:0;bottom:0;width:100%;border-radius:7px;background:var(--olive);transition:width .1s linear,background-color .3s}
.xk-hz.xk-lo .xk-hzt i{background:var(--garnet)}
.xk-hzsn{min-width:1.6em;text-align:right;font:800 1.15rem/1 var(--body);color:var(--ink);font-variant-numeric:tabular-nums}
.xk-hz.xk-lo .xk-hzsn{color:var(--garnet)}
.xk-hzc{display:inline-flex;align-items:center;gap:2px;min-width:3.2em;justify-content:flex-end;font:800 1.1rem/1 var(--body);color:var(--muted);opacity:.45;transition:opacity .2s,color .2s}
.xk-hzc .ic{width:20px;height:20px}
.xk-hzc.on{opacity:1;color:var(--terra)}
.xk-hzc.bump{animation:xkHzBump .32s cubic-bezier(.3,1.6,.5,1)}
.xk-hz.xk-fire .xk-hzc{color:#E2561B}
.xk-hz.xk-fire .xk-hzc .ic{fill:#F29A2E;animation:xkFlame .45s ease-in-out infinite alternate}
.xk-hzs{position:relative;height:clamp(180px,32vh,250px);touch-action:none;overflow:visible}
.xk-hzst{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center}
.xk-hzn{margin:0;color:var(--muted);font-weight:700;line-height:1.5}
.xk-hzn b{color:var(--ink)}
.xk-hzgo{min-height:56px;min-width:180px;padding:10px 28px;border:0;border-bottom:5px solid var(--rust);border-radius:14px;background:var(--terra);color:var(--on-terra,#FBF6EA);font:800 1.2rem/1 var(--body);cursor:pointer}
.xk-hzgo:active{transform:translateY(3px);border-bottom-width:2px}
.xk-hzend b{font:800 1.5rem/1.1 var(--display,var(--body));color:var(--ink)}
.xk-hzend p{margin:0;font-weight:800;color:var(--muted)}
.xk-hzk{position:absolute;top:6px;bottom:6px;left:8%;right:8%;display:grid;place-items:center;padding:18px 16px;border:2px solid var(--line);border-bottom-width:6px;border-radius:18px;background:var(--raised);color:var(--ink);cursor:grab;transition:transform .3s cubic-bezier(.3,1.3,.5,1),opacity .3s,border-color .15s,box-shadow .3s;will-change:transform;touch-action:none}
.xk-hzk.xk-drg{transition:none;cursor:grabbing}
.xk-hzk.xk-in{animation:xkHzIn .26s cubic-bezier(.3,1.4,.5,1)}
.xk-hztx{font:800 clamp(1.2rem,5vw,1.55rem)/1.25 var(--display,var(--body));text-align:center;overflow-wrap:anywhere}
.xk-hzno{position:absolute;top:10px;left:50%;transform:translateX(-50%);font:800 .78rem/1 var(--body);color:var(--muted)}
.xk-hztg{position:absolute;top:10px;padding:4px 9px;border-radius:8px;font:800 .8rem/1 var(--body);color:#FBF6EA;opacity:0;transition:opacity .1s}
.xk-tl0{left:10px;background:var(--terra);opacity:var(--p0,0)}
.xk-tl1{right:10px;background:var(--olive);opacity:var(--p1,0)}
.xk-hzk.xk-out0{transform:translateX(-135%) rotate(-16deg)!important;opacity:0}
.xk-hzk.xk-out1{transform:translateX(135%) rotate(16deg)!important;opacity:0}
.xk-hzk.good{border-color:var(--olive);background:var(--olive-soft)}
.xk-hzk.bad{border-color:var(--garnet);background:var(--garnet-soft)}
.xk-hz.xk-fire .xk-hzk:not(.xk-gone){border-color:#F29A2E;box-shadow:0 0 0 3px rgba(242,154,46,.35),0 10px 26px rgba(226,86,27,.3)}
.xk-hzp{position:absolute;bottom:20%;width:22px;height:22px;color:#E2561B;pointer-events:none;animation:xkHzUp .8s ease-out forwards}
.xk-hzp .ic{width:22px;height:22px;fill:#F29A2E}
.xk-hzb{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.xk-hzb button{min-height:56px;padding:8px 10px;border:0;border-radius:14px;font:800 1.05rem/1.1 var(--body);cursor:pointer;color:#FBF6EA}
.xk-hzl{background:var(--terra);border-bottom:5px solid var(--rust)!important}
.xk-hzr{background:var(--olive);border-bottom:5px solid var(--olive-deep,#4f5a2a)!important}
.xk-hzb button:disabled{opacity:.45;cursor:default}
.xk-hzb button:not(:disabled):active{transform:translateY(3px)}
.xk-hzres{display:flex;flex-wrap:wrap;gap:6px}
.xk-hzres .xk-chip{flex-direction:column;align-items:flex-start;cursor:default;min-height:44px;animation:none}
.lock-ui .xk-hzb button,.lock-ui .xk-hzk,.lock-ui .xk-hzgo{pointer-events:none}
@keyframes xkHzIn{from{transform:translateY(18px) scale(.92);opacity:0}to{transform:none;opacity:1}}
@keyframes xkHzBump{0%{transform:scale(1)}45%{transform:scale(1.35)}100%{transform:scale(1)}}
@keyframes xkFlame{from{transform:scale(1) rotate(-4deg)}to{transform:scale(1.18) rotate(4deg)}}
@keyframes xkHzUp{0%{transform:translate(0,0) scale(.6);opacity:1}100%{transform:translate(var(--dx,0),-120px) scale(1.1);opacity:0}}
/* tahmin */
.xk-tf{position:relative;margin:0;padding:40px 14px 14px;background:${BG};border:2px solid var(--line);border-bottom-width:5px;border-radius:18px;display:grid;place-items:center;overflow:hidden;box-shadow:0 8px 20px rgba(47,46,36,.08)}
.xk-fi{width:100%;display:grid;place-items:center}
.xk-tf svg{width:100%;max-width:560px;height:auto;max-height:clamp(185px,31vh,290px);max-height:clamp(185px,31dvh,290px);object-fit:contain;display:block;overflow:visible;filter:drop-shadow(0 4px 10px rgba(47,46,36,.12))}
.xk-tf .xk-q{position:absolute;right:12px;top:9px;min-width:34px;height:34px;padding:0 8px;display:grid;place-items:center;border-radius:50%;background:var(--terra);color:var(--on-terra);font:800 1rem/1 var(--body);box-shadow:0 3px 0 var(--rust)}
.xk-tf.xk-tense{animation:xkTense .8s ease-in both}
.xk-tf.xk-tense .xk-q{animation:xkBeat .2s ease-in-out infinite alternate}
.xk-tf.xk-tense::after{content:"";position:absolute;inset:0;background:radial-gradient(circle,transparent 30%,rgba(47,46,36,.45));animation:xkIn .8s ease both;pointer-events:none}
.xk-tf.xk-rev{animation:xkRev .7s cubic-bezier(.2,1.3,.4,1) both;border-color:var(--ember)}
.xk-tf.xk-rev::before{content:"";position:absolute;inset:0;background:#fff;opacity:0;animation:xkFlash .6s ease-out both;pointer-events:none;z-index:2}
.xk-tf .xk-gr.xk-gr0{background:var(--sand);color:var(--ink)}
.xk-tf .xk-gr{position:absolute;left:12px;top:11px;padding:5px 12px;border-radius:999px;background:var(--olive);color:var(--on-olive);font:800 .74rem/1 var(--body);letter-spacing:.1em;text-transform:uppercase}
.xk-say{display:grid;grid-template-columns:78px 1fr;gap:10px;align-items:end;animation:xkUp .5s .15s cubic-bezier(.2,1.2,.4,1) both}
.xk-say .anka{width:78px;height:auto}
.xk-say .bubble{font-size:1.02rem;padding:12px 14px}
.xk-say .bubble b{display:block;font-family:var(--display);font-size:1.1rem;margin-bottom:4px}
/* SVG içi hareketler */
.xk-flow{animation:xkFlow .7s linear infinite}
.xk-fast{animation-duration:.22s}
.xk-glow{animation:xkGlow 1.6s ease-in-out infinite}
.xk-spin{animation:xkSpin .5s linear infinite}
.xk-ring{animation:xkRing .1s linear infinite alternate}
.xk-wave{animation:xkWave 1s ease-out infinite}
.xk-spark{animation:xkSpark .32s steps(2) infinite}
.xk-hot{animation:xkHot .5s ease-in-out infinite alternate}
.xk-pop{animation:xkPop .55s cubic-bezier(.2,1.5,.4,1) both}
.xk-smoke{animation:xkSmoke 2.2s ease-out infinite}
.xk-pulse{animation:xkPulse 1.4s ease-in-out infinite}
.xk-tw{animation:xkTw 1.1s ease-in-out infinite}
.xk-wind{animation:xkWind .9s linear infinite}
@keyframes xkFlow{to{stroke-dashoffset:-14}}
@keyframes xkGlow{0%,100%{opacity:.75;transform:scale(1)}50%{opacity:1;transform:scale(1.08)}}
@keyframes xkSpin{to{transform:rotate(360deg)}}
@keyframes xkRing{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}
@keyframes xkWave{0%{opacity:0;transform:scale(.7)}30%{opacity:1}100%{opacity:0;transform:scale(1.35)}}
@keyframes xkSpark{0%{opacity:1;transform:scale(1) rotate(0)}100%{opacity:.35;transform:scale(1.25) rotate(25deg)}}
@keyframes xkHot{from{opacity:.25}to{opacity:.7}}
@keyframes xkPop{0%{transform:scale(.6)}60%{transform:scale(1.25)}100%{transform:scale(1)}}
@keyframes xkSmoke{0%{opacity:0;transform:translate(0,0) scale(.5)}20%{opacity:.75}100%{opacity:0;transform:translate(6px,-38px) scale(1.6)}}
@keyframes xkPulse{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes xkTw{0%,100%{opacity:.2;transform:scale(.7)}50%{opacity:1;transform:scale(1.15)}}
@keyframes xkWind{from{stroke-dashoffset:0}to{stroke-dashoffset:-24}}
@keyframes xkBlink{50%{opacity:.25}}
@keyframes xkNo{25%{transform:translate(-56%,-50%)}75%{transform:translate(-44%,-50%)}}
@keyframes xkJolt{20%{transform:translate(-5px,2px)}40%{transform:translate(5px,-2px)}60%{transform:translate(-3px,1px)}80%{transform:translate(2px,0)}}
@keyframes xkAsk{50%{transform:translateY(-6px)}}
@keyframes xkShake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@keyframes xkArm{50%{background:var(--terra-soft)}}
@keyframes xkGot{50%{transform:scale(1.05)}}
@keyframes xkIn{from{opacity:0}}
@keyframes xkUp{from{opacity:0;transform:translateY(16px)}}
@keyframes xkTense{0%{transform:none;filter:none}20%{transform:rotate(-.6deg)}40%{transform:rotate(.6deg)}60%{transform:rotate(-.8deg) scale(.985)}80%{transform:rotate(.8deg) scale(.98)}100%{transform:scale(.97);filter:saturate(.4) brightness(.85)}}
@keyframes xkBeat{to{transform:scale(1.25)}}
@keyframes xkRev{0%{transform:scale(.9);clip-path:circle(0% at 50% 50%)}100%{transform:scale(1);clip-path:circle(75% at 50% 50%)}}
@keyframes xkFlash{0%{opacity:.85}100%{opacity:0}}
@media (max-width:400px){.xk-binh{font-size:.98rem}.xk-chip{font-size:.9rem;padding:8px 11px}.xk-val b{font-size:1.35rem}.xk-rd{grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:6px}.xk-m{padding:7px 8px 8px}.xk-m b{font-size:.95rem;overflow-wrap:normal}.xk-bins[style*="--n:3"] .xk-binin{padding:6px 4px}.xk-bins[style*="--n:3"] .xk-binin .xk-chip{padding:6px 5px;font-size:.82rem}}
@media (max-width:640px){.xk-bins.xk-stick{position:sticky;bottom:0;z-index:3;padding:10px 0 6px;background:linear-gradient(transparent,var(--tessera) 12px)}.xk-bins.xk-stick .xk-bin{min-height:104px}}
/* canlı algoritma */
.xk-cn .xk-stage{padding:4px}
.xk-nar{display:grid;grid-template-columns:54px minmax(0,1fr);gap:10px;align-items:center;min-height:70px}
.xk-na{display:block;width:54px}.xk-na .anka{width:54px;height:auto}
.xk-nar .bubble{font-size:.98rem;line-height:1.35;padding:9px 12px;min-height:52px;transition:background-color .2s,border-color .2s}
.xk-nar .bubble::before{bottom:auto;top:calc(50% - 7px)}
.xk-nar .bubble b{display:block;font-family:var(--display);font-size:1.02rem;margin-bottom:2px}
.xk-nar.run .bubble,.xk-nar.run .bubble::before{border-color:var(--ember)}
.xk-nar.ok .bubble,.xk-nar.ok .bubble::before{background:var(--olive-soft);border-color:var(--olive)}
.xk-nar.ok .bubble b{color:var(--olive-ts)}
.xk-nar.bad .bubble,.xk-nar.bad .bubble::before{background:var(--garnet-soft);border-color:var(--garnet)}
.xk-nar.bad .bubble b{color:var(--garnet)}
.xk-prog{list-style:none;margin:0;padding:6px;display:grid;gap:6px;border:2px dashed var(--line);border-radius:12px;min-height:62px}
.xk-emp{display:grid;place-items:center;min-height:46px;color:var(--muted);font-weight:700;font-size:.92rem;text-align:center;padding:0 8px}
.xk-pr{display:grid;grid-template-columns:30px minmax(0,1fr) auto;gap:6px;align-items:center}
.xk-hd{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--ink);color:var(--tessera);font:800 .9rem/1 var(--body);cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;transition:background-color .2s}
.xk-pt{display:flex;align-items:center;gap:8px;min-width:0;min-height:48px;padding:5px 8px 5px 5px;border:1px solid var(--line);border-bottom-width:3px;border-radius:10px;background:var(--raised);color:var(--ink);font:800 .92rem/1.2 var(--body);text-align:left;cursor:pointer;touch-action:manipulation;transition:background-color .2s,border-color .2s,box-shadow .2s,transform .2s}
.xk-tx{flex:1;min-width:0;overflow-wrap:anywhere}
.xk-x{flex:none;color:var(--muted);display:inline-flex}
.xk-ud{display:flex;gap:4px}
.xk-ud button{width:40px;min-height:48px;display:grid;place-items:center;padding:0;border:1px solid var(--line);border-bottom-width:3px;border-radius:10px;background:var(--tessera);color:var(--terra);cursor:pointer;touch-action:manipulation}
.xk-ud button:disabled{opacity:.3;cursor:default}
.xk-dn{display:inline-flex;transform:rotate(180deg)}
.xk-ci{flex:none;width:36px;height:36px;display:grid;place-items:center;border-radius:8px;background:${BG};border:1px solid #E4D6B8;color:#A3461F}
.xk-pr.xk-on .xk-pt{border-color:var(--ember);background:color-mix(in srgb,var(--ember) 20%,var(--raised));box-shadow:0 0 0 3px color-mix(in srgb,var(--ember) 40%,transparent);transform:translateX(4px)}
.xk-pr.xk-on .xk-hd{background:var(--ember);color:#2F2E24}
.xk-pr.xk-on .xk-pt{animation:xkHop .35s cubic-bezier(.3,1.6,.5,1)}
@keyframes xkHop{40%{transform:translateY(-6px) scale(1.04)}}
.xk-pr.xk-okd .xk-pt{border-color:var(--olive);background:var(--olive-soft);color:var(--olive-ts)}
.xk-pr.xk-okd .xk-hd{background:var(--olive);color:var(--on-olive,#FBF6EA)}
.xk-pr.xk-err .xk-pt{border-color:var(--garnet);background:var(--garnet-soft);color:var(--garnet);animation:xkShake .45s ease 2}
.xk-pr.xk-err .xk-hd{background:var(--garnet);color:#fff}
.xk-pr.xk-drg{position:relative;z-index:2}.xk-pr.xk-drg .xk-pt{border-color:var(--terra);box-shadow:0 8px 18px rgba(47,46,36,.22);transform:scale(1.02)}.xk-pr.xk-drg .xk-hd{cursor:grabbing;background:var(--terra)}
.xk-pal{display:flex;flex-wrap:wrap;gap:8px}
.xk-cc{display:inline-flex;align-items:center;gap:8px;min-height:48px;max-width:100%;padding:5px 12px 5px 5px;border:1px solid var(--line);border-bottom:4px solid var(--line);border-radius:10px;background:var(--raised);color:var(--ink);font:800 .92rem/1.2 var(--body);text-align:left;cursor:pointer;touch-action:manipulation;transition:transform .15s,opacity .2s}
.xk-cc:active{transform:translateY(2px)}
.xk-cc:disabled{opacity:.32;cursor:default;transform:none;border-style:dashed}
.xk-busy .xk-cc,.xk-busy .xk-pr button,.xk-busy .xk-hd,.lock-ui .xk-cc,.lock-ui .xk-pr button,.lock-ui .xk-hd{pointer-events:none}
.xk-fl{animation:xkFl .3s ease-in-out infinite alternate}
.xk-mv{animation:xkMv .5s cubic-bezier(.3,.9,.4,1) both}
.xk-fd{animation:xkIn .9s ease both}
.xk-br{animation:xkBr .2s ease-in-out infinite alternate}
.xk-wb{animation:xkWb 1.1s ease-in-out infinite}
.xk-fall{animation:xkFall .55s cubic-bezier(.4,0,.7,1.25) both;transform-box:fill-box;transform-origin:center}
.xk-ld{animation:xkLd 1s ease-out both}
.xk-walk{animation:xkWalk 1.4s ease-in-out both}
.xk-jmp{animation:xkJmp .45s ease-in-out infinite alternate}
.xk-sh{animation:xkShv .1s linear infinite alternate}
.xk-drp{animation:xkDrp .7s ease-in infinite}
.xk-hi{animation:xkHi .5s ease-in-out infinite alternate}
@keyframes xkFl{from{transform:scaleY(.82)}to{transform:scaleY(1.12)}}
@keyframes xkMv{from{transform:translate(var(--dx,0),var(--dy,0))}}
@keyframes xkBr{from{transform:translateX(-6px)}to{transform:translateX(6px)}}
@keyframes xkWb{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
@keyframes xkFall{from{transform:translate(var(--fx,0),var(--fy,-40px)) rotate(var(--fr,0deg));opacity:.3}}
@keyframes xkLd{from{transform:scaleX(0)}}
@keyframes xkWalk{from{transform:translateX(0)}to{transform:translateX(var(--wx,50px))}}
@keyframes xkJmp{to{transform:translateY(-8px)}}
@keyframes xkShv{from{transform:translateX(-1.5px)}to{transform:translateX(1.5px)}}
@keyframes xkDrp{0%{transform:translateY(-6px);opacity:0}30%{opacity:1}100%{transform:translateY(14px);opacity:0}}
@keyframes xkHi{from{transform:rotate(-18deg)}to{transform:rotate(14deg)}}
@media (max-width:400px){.xk-pt,.xk-cc{font-size:.88rem}.xk-ud button{width:36px}.xk-nar .bubble{font-size:.93rem}.xk-ci{width:32px;height:32px}}
@media (prefers-reduced-motion:reduce){.xk-w *,.xk-w *::before,.xk-w *::after,.xk-drag{animation:none!important;transition:none!important}}
`;document.head.appendChild(st)})();

/* =====================================================================
   ORTAK ÇİZİM PARÇALARI
   ===================================================================== */
const wire=(d,o)=>`<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
/* Akış: sarı noktalar yol yönünde akar. dur: saniye; hot: kısa devre (kırmızı, hızlı) */
const flow=(d,dur,hot)=>hot?`<path class="xk-hot" d="${d}" fill="none" stroke="#E2553A" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity=".35"/><path class="xk-flow xk-fast" d="${d}" fill="none" stroke="#FF6A3D" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 11"/>`
  :`<path class="xk-flow" d="${d}" fill="none" stroke="${C.yellow}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 13" style="animation-duration:${(dur||.7).toFixed(2)}s"/>`;
const rays=(x,y,r1,r2,col,n=8,w=3)=>Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n+Math.PI/n;return `<path d="M${(x+Math.cos(a)*r1).toFixed(1)} ${(y+Math.sin(a)*r1).toFixed(1)}L${(x+Math.cos(a)*r2).toFixed(1)} ${(y+Math.sin(a)*r2).toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`}).join('');
const smoke=(x,y,col)=>[0,1,2].map(i=>`<circle class="xk-smoke" cx="${x+(i-1)*5}" cy="${y}" r="${6+i}" fill="${col||'#8C8577'}" style="transform-origin:${x}px ${y}px;animation-delay:${(i*.6).toFixed(1)}s"/>`).join('');
const spark=(x,y)=>`<g class="xk-spark" style="transform-origin:${x}px ${y}px"><path d="M${x} ${y-18}L${x+5} ${y-5}L${x+18} ${y-6}L${x+7} ${y+3}L${x+12} ${y+16}L${x} ${y+7}L${x-12} ${y+16}L${x-7} ${y+3}L${x-18} ${y-6}L${x-5} ${y-5}Z" fill="#FFE27A" stroke="#E2553A" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="4" fill="#fff"/></g>`;
/* Dikey pil yığını (n hücre), (x,y) merkez. Dönüş: {s, top, bot} */
function batStack(x,y,n,hot,lab){
  n=cl(n|0||1,1,3);const ch=n>1?36:46,gap=4,tot=n*ch+(n-1)*gap,top=y-tot/2;let s='';
  if(hot)s+=`<ellipse class="xk-hot" cx="${x}" cy="${y}" rx="34" ry="${tot/2+16}" fill="#E2553A"/>`;
  for(let i=0;i<n;i++){const yy=top+i*(ch+gap);s+=`<rect x="${x-16}" y="${yy}" width="32" height="${ch}" rx="5" fill="${C.ink}"/>${gt(x,yy+15,'+',{s:15,c:C.gold})}${gt(x,yy+ch-5,'−',{s:15,c:C.cream})}`}
  s+=`<rect x="${x-7}" y="${top-6}" width="14" height="7" rx="2" fill="${C.red}"/>`;
  if(hot)s+=[0,1,2].map(i=>`<path class="xk-smoke" d="M${x+22+i*7} ${y+10}q4 -6 0 -12q-4 -6 0 -12" fill="none" stroke="#E2553A" stroke-width="2.5" stroke-linecap="round" style="transform-origin:${x+22}px ${y}px;animation-delay:${i*.4}s"/>`).join('')+gt(x+24,y+30,'SICAK!',{s:11,c:C.red,a:'start'});
  else if(lab!==false)s+=gt(x+24,y+4,lab||nf(n*1.5)+' V',{s:11,c:MUT,a:'start'});
  return {s,top:top-6,bot:top+tot};
}
/* Lamba (tel üstünde, merkezden). lv: 0..1.3 parlaklık */
function lampSvg(x,y,on,lv,broken){
  let s='';lv=lv==null?1:lv;
  if(on){const r=21+9*cl(lv,0,1.3);s+=`<circle class="xk-glow" cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="${C.ember}" opacity="${(.16+.2*cl(lv,0,1)).toFixed(2)}" style="transform-origin:${x}px ${y}px"/>`+rays(x,y,20,23+6*cl(lv,0,1.3),C.ember,8,lv>.5?2.6:1.8)}
  s+=`<circle cx="${x}" cy="${y}" r="16" fill="${broken?'#9C9384':on?(lv>1.05?'#FFF6D6':lv>.6?C.gold:mix('#E9DCC0',C.gold,lv*1.6)):C.sand}" stroke="${C.ink}" stroke-width="3"/>`;
  s+=broken?`<path d="M${x-8} ${y-8}L${x+8} ${y+8}M${x+8} ${y-8}L${x-8} ${y+8}" stroke="${C.red}" stroke-width="3.5" stroke-linecap="round"/>`
    :`<path d="M${x-6} ${y+15}V${y-1}M${x+6} ${y+15}V${y-1}" stroke="${C.steelD}" stroke-width="1.8"/><path d="M${x-6} ${y-1}q1.5 -5 3 0t3 0t3 0t3 0" fill="none" stroke="${on?(lv<.45?'#E0632B':C.terra):C.steelD}" stroke-width="2.4" stroke-linecap="round"/>`;
  return s;
}
function ledSvg(x,y,on,lv){
  let s='';lv=lv==null?1:lv;
  if(on)s+=`<circle class="xk-glow" cx="${x}" cy="${y-2}" r="${(15+9*cl(lv,0,1.2)).toFixed(1)}" fill="#FF4B3A" opacity="${(.14+.2*cl(lv,0,1)).toFixed(2)}" style="transform-origin:${x}px ${y-2}px"/>`;
  s+=`<rect x="${x-13}" y="${y+5}" width="26" height="6" rx="2" fill="${on?'#E0473A':'#B98F8A'}" stroke="${C.ink}" stroke-width="2"/><path d="M${x-10} ${y+6}V${y-4}A10 10 0 0 1 ${x+10} ${y-4}V${y+6}Z" fill="${on?mix('#E8857A','#FF4B3A',lv):'#D9A39C'}" stroke="${C.ink}" stroke-width="2.5"/>`;
  if(on)s+=`<path d="M${x-5} ${y-7}A5 5 0 0 1 ${x} ${y-11}" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".85"/>`;
  return s;
}
const resBands=(v)=>{const COL=['#2F2E24','#8E5A2B','#C0392B','#E67E22','#E3B53A','#3E8E4F','#3E6E8E','#7D4E9E','#8A8A86','#FFFFFF'];
  if(!v)return null;let m=0,n=v;while(n>=100){n/=10;m++}n=Math.round(n);return [COL[Math.floor(n/10)],COL[n%10],COL[m]]};
function resSvg(x,y,val,w){w=w||34;const b=val===0?null:resBands(val||1000);
  return `<rect x="${x-w/2}" y="${y-7}" width="${w}" height="14" rx="6" fill="#E2C792" stroke="${C.ink}" stroke-width="2"/>`+
   (b?b.map((c,i)=>`<rect x="${(x-w/2+w*.2+i*w*.17).toFixed(1)}" y="${y-6}" width="${(w*.1).toFixed(1)}" height="12" fill="${c}"/>`).join('')+`<rect x="${(x+w/2-w*.22).toFixed(1)}" y="${y-6}" width="${(w*.1).toFixed(1)}" height="12" fill="${C.gold}"/>`
    :`<rect x="${x-w*.05}" y="${y-6}" width="${w*.1}" height="12" fill="${C.ink}"/>`)}

/* ---------- Malzemeler (tepsi) ---------- */
const MAT={
 bakir:{ad:'Bakır tel',il:1},demir:{ad:'Demir çivi',il:1},aluminyum:{ad:'Alüminyum folyo',il:1},grafit:{ad:'Kurşun kalem ucu',il:1},
 plastik:{ad:'Plastik cetvel',il:0},tahta:{ad:'Tahta çubuk',il:0},lastik:{ad:'Lastik',il:0},cam:{ad:'Cam çubuk',il:0},kagit:{ad:'Kâğıt',il:0},
 lamba:{ad:'Yeni lamba',il:1,lamp:1}
};
function matSvg(m,x,y){
  switch(m){
  case 'bakir':return `<path d="M${x-24} ${y}C${x-15} ${y-10} ${x-7} ${y+10} ${x} ${y}S${x+15} ${y-10} ${x+24} ${y}" stroke="#A8541F" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M${x-24} ${y-1}C${x-15} ${y-11} ${x-7} ${y+9} ${x} ${y-1}S${x+15} ${y-11} ${x+24} ${y-1}" stroke="#F0A86E" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  case 'demir':return `<rect x="${x-25}" y="${y-8}" width="5" height="16" rx="1.5" fill="${C.steelD}" stroke="${C.ink}" stroke-width="1.5"/><rect x="${x-20}" y="${y-2.6}" width="38" height="5.2" fill="${C.steel}" stroke="${C.ink}" stroke-width="1.5"/><path d="M${x+18} ${y-2.6}L${x+26} ${y}L${x+18} ${y+2.6}Z" fill="${C.steel}" stroke="${C.ink}" stroke-width="1.5" stroke-linejoin="round"/>`;
  case 'aluminyum':return `<path d="M${x-25} ${y-3}L${x-17} ${y-9}L${x-8} ${y-5}L${x} ${y-10}L${x+9} ${y-6}L${x+18} ${y-9}L${x+25} ${y-2}L${x+20} ${y+6}L${x+10} ${y+9}L${x+1} ${y+5}L${x-9} ${y+9}L${x-19} ${y+6}Z" fill="#DCE1E4" stroke="${C.steelD}" stroke-width="1.8" stroke-linejoin="round"/><path d="M${x-14} ${y-4}L${x-6} ${y+3}M${x+3} ${y-6}L${x+9} ${y+2}M${x+15} ${y-4}L${x+19} ${y+3}" stroke="#A9B1B6" stroke-width="1.4"/>`;
  case 'grafit':return `<rect x="${x-25}" y="${y-3.5}" width="50" height="7" rx="3.5" fill="#46474A" stroke="${C.ink}" stroke-width="1.5"/><path d="M${x-20} ${y-1.6}H${x+18}" stroke="#9A9CA0" stroke-width="1.5" stroke-linecap="round"/>`;
  case 'plastik':return `<rect x="${x-26}" y="${y-7}" width="52" height="14" rx="2" fill="#86BBDD" stroke="#2F6385" stroke-width="1.8"/>`+[0,1,2,3,4,5,6,7].map(i=>`<path d="M${x-21+i*6} ${y-7}V${y-(i%2?3:1)}" stroke="#2F6385" stroke-width="1.2"/>`).join('');
  case 'tahta':return `<rect x="${x-26}" y="${y-6}" width="52" height="12" rx="3" fill="#C08F5A" stroke="#7A5530" stroke-width="1.8"/><path d="M${x-20} ${y-1}C${x-8} ${y-4} ${x+4} ${y+3} ${x+20} ${y-1}M${x-14} ${y+3}C${x-2} ${y+1} ${x+8} ${y+4} ${x+16} ${y+2}" stroke="#8E6234" stroke-width="1.1" fill="none"/>`;
  case 'lastik':return `<ellipse cx="${x}" cy="${y}" rx="23" ry="6.5" fill="none" stroke="#C0504D" stroke-width="4.5"/><ellipse cx="${x}" cy="${y-1}" rx="23" ry="6.5" fill="none" stroke="#E58A84" stroke-width="1.2"/>`;
  case 'cam':return `<rect x="${x-26}" y="${y-5}" width="52" height="10" rx="5" fill="#CFE8EE" stroke="#6F9DAA" stroke-width="1.8"/><path d="M${x-19} ${y-2}H${x+12}" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`;
  case 'kagit':return `<path d="M${x-25} ${y-7}H${x+25}V${y+7}H${x-25}Z" fill="#fff" stroke="#B5A27D" stroke-width="1.8"/><path d="M${x-19} ${y-2}H${x+19}M${x-19} ${y+2.5}H${x+10}" stroke="#C9BCA0" stroke-width="1.2"/>`;
  case 'lamba':return `<rect x="${x-5}" y="${y+5}" width="10" height="7" rx="1.5" fill="${C.steel}" stroke="${C.ink}" stroke-width="1.5"/><circle cx="${x}" cy="${y-2}" r="9" fill="${C.cream}" stroke="${C.ink}" stroke-width="2"/><path d="M${x-4} ${y+2}L${x-2} ${y-3}L${x} ${y+1}L${x+2} ${y-3}L${x+4} ${y+2}" fill="none" stroke="${C.steelD}" stroke-width="1.5"/>`;
  }return ''}
const matIcon=m=>`<span class="xk-ic" aria-hidden="true"><svg viewBox="-30 -16 60 32">${matSvg(m,0,0)}</svg></span>`;

/* =====================================================================
   1) DEVRE — devreyi kur / onar (canlı simülasyon)
   ===================================================================== */
const LOAD={lamba:1,led:1,motor:1,zil:1};
const isLoad=e=>LOAD[e.k]||(e.k==='bozuk'&&e.fix);
const isLim=e=>isLoad(e)||e.k==='direnc';
const cond=e=>e.k==='anahtar'?!e.acik:e.k==='bosluk'?!!(e.fill&&MAT[e.fill].il):e.k==='bozuk'?!!e.fix:true;
const KIND={lamba:'lamba',led:'LED',motor:'motor',zil:'zil',bozuk:'lamba'};
const nameOf=e=>e.id?String(e.id):KIND[e.k]||e.k;
const verb=(e,on)=>e.k==='motor'?(on?'dönmeli':'durmalı'):e.k==='zil'?(on?'çalmalı':'susmalı'):(on?'yanmalı':'sönük kalmalı');
const DVS=new WeakMap();/* hint() için canlı durum */

function dvSim(M){
  const r={short:false,bypass:false,work:new Set(),lv:new Map(),wFlow:{},spark:null};
  const nL=a=>a.filter(isLoad).length,res=a=>a.some(e=>e.k==='direnc');
  const lvl=(arr)=>{const n=Math.max(1,nL(arr));return cl(M.pil/n*(res(arr)?.6:1),.3,1.25)};
  if(M.yap!=='paralel'){
    const all=M.all,closed=all.every(cond);
    if(closed&&!all.some(isLim)){r.short=true;r.wFlow.loop='hot';r.spark=all.find(e=>e.k==='bosluk'&&e.fill)||null}
    else if(closed){all.filter(isLoad).forEach(e=>{r.work.add(e);r.lv.set(e,lvl(all))});r.wFlow.loop=true}
    return r}
  const anaOK=M.ana.every(cond),bc=M.kollar.map(k=>k.every(cond)),sh=M.kollar.map((k,i)=>bc[i]&&!k.some(isLim));
  if(!anaOK)return r;
  if(sh.some(Boolean)){
    const si=sh.indexOf(true);r.spark={row:si,e:M.kollar[si].find(e=>e.k==='bosluk'&&e.fill)||null};
    if(M.ana.some(isLim)){r.bypass=true;M.ana.filter(isLoad).forEach(e=>{r.work.add(e);r.lv.set(e,lvl(M.ana))});r.wFlow.ana=true;r.wFlow.rows=sh.map(Boolean);r.spark=null}
    else{r.short=true;r.wFlow.ana='hot';r.wFlow.rows=sh.map(x=>x?'hot':false)}
    return r}
  r.wFlow.rows=bc.slice();
  if(bc.some(Boolean)){r.wFlow.ana=true;M.ana.filter(isLoad).forEach(e=>{r.work.add(e);r.lv.set(e,1)})}
  M.kollar.forEach((k,i)=>{if(bc[i])k.filter(isLoad).forEach(e=>{r.work.add(e);r.lv.set(e,lvl(k.concat(M.ana)))})});
  return r;
}
function dvLayout(M){
  const it=[];let wires=[],H,bat;
  if(M.yap!=='paralel'){
    const E=M.all.filter(e=>e.k!=='tel'),n=E.length,top=n<=3?n:Math.ceil(n/2),bot=n-top;
    const L=46,R=326,Tp=60,B=Tp+150,cy=(Tp+B)/2;
    E.slice(0,top).forEach((e,i)=>it.push({e,x:L+(R-L)*(i+1)/(top+1),y:Tp}));
    E.slice(top).forEach((e,i)=>it.push({e,x:R-(R-L)*(i+1)/(bot+1),y:B}));
    bat={x:L,y:cy};H=B+(bot?48:24);
    wires=[{k:'loop',d:b=>`M${L} ${b.top}V${Tp}H${R}V${B}H${L}V${b.bot}`}];
    return {H,it,wires,bat,mid:{x:(L+R)/2,y:Tp}}}
  const k=M.kollar.length,L=40,XL=124,XR=330,Tp=58,G=80,ys=M.kollar.map((_,i)=>Tp+i*G),yl=ys[k-1],B=yl+66;
  bat={x:L,y:(Tp+B)/2};H=B+(M.ana.length>1?48:24);
  M.ana.filter(e=>e.k!=='tel').forEach((e,i)=>it.push({e,x:(L+XL)/2+(i>1?(i-1)*70:0),y:i===0?Tp:B}));
  M.kollar.forEach((kol,ri)=>{const E=kol.filter(e=>e.k!=='tel');E.forEach((e,j)=>it.push({e,x:XL+(XR-XL)*(j+1)/(E.length+1),y:ys[ri],row:ri}))});
  return {H,it,bat,ys,XL,XR,L,B,Tp};
}
function elSvg(e,x,y,on,lv){
  const lab=e.id&&(isLoad(e)||e.k==='bozuk'||e.k==='direnc'||e.k==='anahtar')?gt(x,y+(e.k==='anahtar'?30:35),esc(String(e.id)),{s:12}):'';
  switch(e.k){
  case 'lamba':return lampSvg(x,y,on,lv)+lab;
  case 'bozuk':return (e.fix?lampSvg(x,y,on,lv):lampSvg(x,y,false,0,true)+gt(x,y-24,'bozuk',{s:10,c:C.red}))+lab;
  case 'led':return ledSvg(x,y,on,lv)+lab;
  case 'motor':{const d=(.9-.55*cl(lv||1,0,1)).toFixed(2);
    return `<circle cx="${x}" cy="${y}" r="18" fill="${on?'#B9C2C6':C.steel}" stroke="${C.ink}" stroke-width="3"/><g class="${on?'xk-spin':''}" style="transform-origin:${x}px ${y}px;animation-duration:${d}s">${[0,120,240].map(a=>`<ellipse cx="${x}" cy="${y-7}" rx="4" ry="8" fill="${on?C.ember:C.steelD}" stroke="${C.ink}" stroke-width="1.5" transform="rotate(${a} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="3.5" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.5"/></g>`+lab}
  case 'zil':return `${on?[1,-1].map(sg=>`<path class="xk-wave" d="M${x+sg*20} ${y-12}q${sg*7} 8 0 16M${x+sg*26} ${y-16}q${sg*10} 12 0 24" fill="none" stroke="${C.ember}" stroke-width="2.5" stroke-linecap="round" style="transform-origin:${x}px ${y-4}px"/>`).join(''):''}<g class="${on?'xk-ring':''}" style="transform-origin:${x}px ${y-16}px"><path d="M${x-14} ${y+7}Q${x-14} ${y-15} ${x} ${y-16}Q${x+14} ${y-15} ${x+14} ${y+7}Z" fill="${on?C.yellow:C.gold}" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${x}" cy="${y+10}" r="3.5" fill="${C.ink}"/></g>`+lab;
  case 'direnc':return resSvg(x,y,1000)+lab;
  case 'anahtar':{const ang=e.acik?-36:0,col=e.sabit?C.steelD:C.ember;
    return `<rect x="${x-21}" y="${y-6}" width="42" height="12" fill="${BG}"/><g data-lever style="transform-origin:${x-18}px ${y}px;transform:rotate(${ang}deg)"><path d="M${x-18} ${y}H${x+19}" stroke="${col}" stroke-width="7" stroke-linecap="round"/></g><circle cx="${x-18}" cy="${y}" r="5.5" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/><circle cx="${x+18}" cy="${y}" r="5.5" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/>`+
      (e.sabit?`<g transform="translate(${x+4} ${y+12})"><rect x="-6" y="0" width="12" height="9" rx="2" fill="${C.steelD}"/><path d="M-3.5 0v-3a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="${C.steelD}" stroke-width="2"/></g>`:'')+lab}
  case 'bosluk':return `<rect x="${x-22}" y="${y-6}" width="44" height="12" fill="${BG}"/><circle cx="${x-22}" cy="${y}" r="3.5" fill="${C.ink}"/><circle cx="${x+22}" cy="${y}" r="3.5" fill="${C.ink}"/>`+
    (e.fill?matSvg(e.fill,x,y):`<rect class="xk-pulse" x="${x-21}" y="${y-15}" width="42" height="30" rx="7" fill="rgba(163,70,31,.08)" stroke="${C.terra}" stroke-width="2.2" stroke-dasharray="5 4"/>${gt(x,y+6,'?',{s:17,c:C.terra})}`);
  }return ''}
function dvRender(M,sim,fresh){
  const Ly=M.lay,bt=batStack(Ly.bat.x,Ly.bat.y,M.pil,sim.short);let w='',f='',el='';
  if(M.yap!=='paralel'){
    const d=Ly.wires[0].d(bt);w+=wire(d);
    if(sim.wFlow.loop)f+=flow(d,.55/Math.max(.4,(sim.lv.values().next().value||1)),sim.wFlow.loop==='hot');
    if(sim.short){const sp=sim.spark&&Ly.it.find(i=>i.e===sim.spark);f+=spark(sp?sp.x:Ly.mid.x,sp?sp.y-20:Ly.mid.y-20)}
  }else{
    const {L,XL,XR,Tp,B,ys}=Ly,yl=ys[ys.length-1];
    const ana=`M${L} ${bt.top}V${Tp}H${XL}`,ret=`M${XR} ${B}H${L}V${bt.bot}`;
    w+=wire(ana)+wire(`M${XL} ${Tp}V${yl}`)+wire(`M${XR} ${Tp}V${B}`)+wire(ret)+ys.map(y=>wire(`M${XL} ${y}H${XR}`)).join('');
    const rows=sim.wFlow.rows||[],fl=rows.map((v,i)=>v?i:-1).filter(i=>i>=0);
    if(sim.wFlow.ana&&fl.length){const hot=sim.wFlow.ana==='hot';
      const mx=ys[Math.max(...fl)],mn=ys[Math.min(...fl)];
      f+=flow(`${ana}V${mx}`,.6,hot);
      fl.forEach(i=>{f+=flow(`M${XL} ${ys[i]}H${XR}`,.6,rows[i]==='hot')});
      f+=flow(`M${XR} ${mn}V${B}H${L}V${bt.bot}`,.6,hot)}
    if(sim.short&&sim.spark){const sp=sim.spark.e&&Ly.it.find(i=>i.e===sim.spark.e);f+=spark(sp?sp.x:(XL+XR)/2,sp?sp.y-20:ys[sim.spark.row]-18)}
  }
  Ly.it.forEach(({e,x,y})=>{const on=sim.work.has(e);el+=`<g class="${fresh.has(e)?'xk-pop':''}" style="transform-origin:${x}px ${y}px">${elSvg(e,x,y,on,sim.lv.get(e))}</g>`});
  return `${w}${f}${bt.s}${el}`;
}
EXT.devre={btn:'Kontrol et',
 hint(ex){
  const st=DVS.get(ex);if(!st)return 'Akımın yolu pilden çıkıp yeniden pile dönen kesintisiz bir halka olmalı.';
  const {M,sim}=st;
  if(sim.short)return 'Kısa devre var! Bir yolda hiç lamba ya da motor yok. O yolu boşalt ya da anahtarını aç.';
  const H=M.hedef,find=id=>M.items.find(e=>e.id===id);
  const pathOf=e=>M.yap!=='paralel'?M.all:(M.kollar.find(k=>k.includes(e))||[]).concat(M.ana);
  for(const id of H.yanik||[]){const e=find(id);if(!e||sim.work.has(e))continue;const p=pathOf(e);
    const g=p.find(x=>x.k==='bosluk'&&!x.fill);if(g)return `${nameOf(e)} için yolda bir boşluk var. Oraya elektriği ileten bir parça koy.`;
    const ins=p.find(x=>x.k==='bosluk'&&x.fill&&!MAT[x.fill].il);if(ins)return `${MAT[ins.fill].ad} elektriği iletmez. ${nameOf(e)} için onu iletken bir parçayla değiştir.`;
    const sw=p.find(x=>x.k==='anahtar'&&x.acik&&!x.sabit);if(sw)return `${nameOf(e)} için yoldaki anahtarı kapat.`;
    const bz=p.find(x=>x.k==='bozuk'&&!x.fix);if(bz)return `Yolda bozuk bir lamba var. Ona dokun ve yenisiyle değiştir.`}
  for(const id of H.sonuk||[]){const e=find(id);if(e&&sim.work.has(e))return `${nameOf(e)} çalışmamalı. Onun yolunu kes: anahtarı aç ya da parçayı çıkar.`}
  return M.yap==='paralel'?'Paralel devrede her kol ayrı bir yoldur. Bir kol kesilse de diğerleri çalışır.':'Seri devrede tek yol vardır. Yolun bir yeri açıksa hiçbir şey çalışmaz.'},
 build(ex,c){
  const {el,o}=c;
  const mk=e=>Object.assign({k:'tel'},typeof e==='string'?{k:e}:e,{acik:!!(e&&e.acik),sabit:!!(e&&e.sabit),fill:null,fix:false});
  const M={yap:ex.yap==='paralel'?'paralel':'seri',pil:cl(+ex.pil||1,1,3),ana:(ex.ana||[]).map(mk),kollar:(ex.kollar&&ex.kollar.length?ex.kollar:[[]]).map(k=>(k||[]).map(mk))};
  if(M.yap==='paralel'&&M.kollar.length>3)M.kollar=M.kollar.slice(0,3);
  M.all=M.ana.concat(...M.kollar);M.items=M.all;
  M.hedef=ex.hedef||{yanik:M.all.filter(e=>isLoad(e)||e.k==='bozuk').map(e=>e.id).filter(Boolean)};
  M.lay=dvLayout(M);
  const pieces=(ex.tepsi||[]).filter(m=>MAT[m]).map((m,i)=>({m,i,at:null}));
  let sel=null,changes=0,sim=dvSim(M),prevWork=new Set(sim.work),prevShort=sim.short;
  const hits=M.lay.it.filter(({e})=>e.k==='anahtar'||e.k==='bosluk'||e.k==='bozuk');
  el.innerHTML=c.qHead(ex,c.top)+`<div class="xk-w xk-dv">
    <div class="xk-stage"><div class="xk-sv"><svg viewBox="0 0 ${W} ${M.lay.H}" role="img" aria-label="Devre şeması"></svg>${hits.map(({x,y},i)=>`<button class="xk-hit" type="button" data-h="${i}" style="left:${(x/W*100).toFixed(2)}%;top:${(y/M.lay.H*100).toFixed(2)}%"></button>`).join('')}</div></div>
    <p class="xk-st" role="status" aria-live="polite"></p>
    ${pieces.length?`<p class="xk-tl">Parçalar · önce seç, sonra boşluğa dokun</p><div class="xk-tray">${pieces.map(p=>`<button class="xk-pc" type="button" data-p="${p.i}" aria-pressed="false">${matIcon(p.m)}<span>${MAT[p.m].ad}</span></button>`).join('')}</div>`:''}</div>`;
  const svg=$('.xk-sv>svg',el),st=$('.xk-st',el),tray=$('.xk-tray',el),stage=$('.xk-stage',el);
  const status=()=>{
    if(sim.short)return ['bad','Kısa devre! Akım lambaya uğramadan kestirmeden gidiyor. Pil ısınıyor!'];
    const ws=[...sim.work];
    if(sim.bypass)return ['warn','Akım kestirme yoldan gidiyor: o koldaki yükler çalışmıyor.'];
    if(ws.length)return ['ok','Akım akıyor! Çalışan: '+ws.map(nameOf).join(', ')];
    const g=M.all.some(e=>e.k==='bosluk'&&!e.fill),b=M.all.some(e=>e.k==='bozuk'&&!e.fix),ins=M.all.find(e=>e.k==='bosluk'&&e.fill&&!MAT[e.fill].il),sw=M.all.some(e=>e.k==='anahtar'&&e.acik);
    return ['',ins?`${MAT[ins.fill].ad} elektriği iletmez: akım akmıyor.`:g?'Devrede bir boşluk var: akım akmıyor.':b?'Bozuk lamba yolu kesiyor: akım akmıyor.':sw?'Anahtar açık: akım akmıyor.':'Devre açık: akım akmıyor.']};
  const label=(e)=>e.k==='anahtar'?`Anahtar${e.id?' '+e.id:''}: ${e.acik?'açık':'kapalı'}. ${e.sabit?'Bu anahtar kilitli.':'Dokun, '+(e.acik?'kapat.':'aç.')}`
    :e.k==='bosluk'?(e.fill?`Boşlukta ${MAT[e.fill].ad} var. Dokun, çıkar.`:'Boş yer. Önce bir parça seç, sonra dokun.')
    :e.fix?`Lamba${e.id?' '+e.id:''}: yeni lamba takıldı. Dokun, çıkar.`:`Bozuk lamba${e.id?' '+e.id:''}. Dokun, yenisiyle değiştir.`;
  const draw=(toggled)=>{
    sim=dvSim(M);const fresh=new Set([...sim.work].filter(e=>!prevWork.has(e)));
    svg.innerHTML=dvRender(M,sim,fresh);
    hits.forEach(({e},i)=>{const b=$(`[data-h="${i}"]`,el);b.setAttribute('aria-label',label(e));if(e.k==='anahtar'){b.setAttribute('aria-pressed',String(!e.acik));if(e.sabit)b.setAttribute('aria-disabled','true')}});
    if(toggled&&!RM()){const it=M.lay.it.find(i=>i.e===toggled),lv=it&&svg.querySelectorAll('[data-lever]')[M.lay.it.filter(i=>i.e.k==='anahtar').indexOf(it)];
      if(lv&&lv.animate){const to=toggled.acik?-36:0,from=toggled.acik?0:-36;lv.animate([{transform:`rotate(${from}deg)`},{transform:`rotate(${to}deg)`}],{duration:220,easing:'cubic-bezier(.3,1.5,.5,1)'})}}
    const [k,t]=status();st.className='xk-st '+k;st.textContent=t;
    if(tray)pieces.forEach(p=>{const b=$(`[data-p="${p.i}"]`,tray);b.disabled=p.at!=null||o.done;b.setAttribute('aria-pressed',String(sel===p))});
    if(changes){
      if(sim.short&&!prevShort){SND.spark();if(!RM()){stage.classList.remove('xk-jolt');void stage.offsetWidth;stage.classList.add('xk-jolt')}}
      else if(fresh.size){const ks=[...fresh].map(e=>e.k);if(ks.includes('zil'))SND.bell();if(ks.includes('motor'))SND.motor();if(ks.some(k=>k!=='zil'&&k!=='motor'))SND.on();vib('ok')}}
    prevWork=new Set(sim.work);prevShort=sim.short;DVS.set(ex,{M,sim});c.ch()};
  const targets=p=>MAT[p.m].lamp?M.all.filter(e=>e.k==='bozuk'&&!e.fix):M.all.filter(e=>e.k==='bosluk'&&!e.fill);
  const put=(p,e)=>{if(MAT[p.m].lamp){e.fix=true}else e.fill=p.m;e.pc=p;p.at=e;sel=null;changes++;SND.click();snd('tap');draw()};
  const nope=(b,msg)=>{b.classList.remove('xk-no');void b.offsetWidth;b.classList.add('xk-no');snd('tap');if(msg){st.className='xk-st warn';st.textContent=msg}
    if(tray&&!RM()){tray.classList.remove('xk-ask');void tray.offsetWidth;tray.classList.add('xk-ask')}};
  el.addEventListener('click',ev=>{if(o.done)return;
    const pb=ev.target.closest('.xk-pc'),hb=ev.target.closest('.xk-hit');
    if(pb){const p=pieces[+pb.dataset.p];if(!p||p.at)return;
      if(sel===p){sel=null;snd('tap');draw();return}
      sel=p;snd('pick');const tg=targets(p);
      if(tg.length===1){put(p,tg[0]);return}
      if(!tg.length){sel=null;nope(pb,MAT[p.m].lamp?'Değiştirilecek bozuk lamba yok.':'Boş yer kalmadı. Önce bir boşluğa dokunup parçayı çıkar.');draw();return}
      draw();return}
    if(hb){const {e}=hits[+hb.dataset.h];
      if(e.k==='anahtar'){if(e.sabit){nope(hb,'Bu anahtar kilitli. Başka bir yol dene.');return}e.acik=!e.acik;changes++;SND.click();draw(e);return}
      if(e.k==='bosluk'){
        if(e.fill){e.pc.at=null;e.fill=null;e.pc=null;changes++;snd('tap');draw();return}
        if(sel&&!MAT[sel.m].lamp){put(sel,e);return}
        nope(hb,pieces.some(p=>!p.at&&!MAT[p.m].lamp)?'Önce aşağıdan bir parça seç, sonra boşluğa dokun.':'Tepside parça kalmadı.');return}
      if(e.k==='bozuk'){
        if(e.fix){e.pc.at=null;e.fix=false;e.pc=null;changes++;snd('tap');draw();return}
        if(sel&&MAT[sel.m].lamp){put(sel,e);return}
        const sp=pieces.find(p=>!p.at&&MAT[p.m].lamp);
        if(sp){put(sp,e);return}
        nope(hb,'Bu lamba bozuk ve yedek lamba yok.');return}}
  });
  draw();
  o.ready=()=>changes>0;
  o.check=()=>{o.done=true;el.classList.add('xk-done');$$('.xk-hit,.xk-pc',el).forEach(b=>b.disabled=true);
    const H=M.hedef,find=id=>M.all.find(e=>e.id===id),miss=[];
    (H.yanik||[]).forEach(id=>{const e=find(id);if(e&&!sim.work.has(e))miss.push(`${nameOf(e)} ${verb(e,true)}`)});
    (H.sonuk||[]).forEach(id=>{const e=find(id);if(e&&sim.work.has(e))miss.push(`${nameOf(e)} ${verb(e,false)}`)});
    const ok=!sim.short&&!miss.length;
    const ans=ok?'':sim.short?'Kısa devre oldu! Her yolda en az bir lamba ya da motor olmalı.'+(miss.length?' Hedef: '+miss.join(', ')+'.':''):'Hedef: '+miss.join(', ')+'.';
    return {ok,ans,tip:ex.tip}};
 }};

/* =====================================================================
   2) KAYDIR — kaydırıcıyla deney sahneleri
   Her sahne: min,max,step,bas,ad,fmt,H, draw(v,mem) (durağan SVG), anim(svg,v,dt,mem) (canlı kısım),
   read(v) → ölçümler, msg(v) → durum, ev(eski,yeni,mem) → olay sesi, ip → ipucu.
   ===================================================================== */
const ledI=R=>R>0?3000/R:Infinity;           /* 5 V kaynak, kırmızı LED ≈2 V → akım = 3 V / R */
const pilB=n=>Math.pow(n*1.5/4.5,2);           /* lamba gücü ∝ V² (4,5 V'ta 1) */
const D0=120,BRK=8,SPD=40;                     /* mesafe: başlangıç 120 cm, fren yolu 8 cm, hız 40 cm/sn */
const SAHNE={
 led:{min:0,max:1000,step:10,bas:900,ad:'Direnç',fmt:v=>v+' Ω',H:206,
  ip:'Direnç büyüdükçe akım azalır, LED sönükleşir. Direnç küçülünce akım artar.',
  draw(v,mem){const I=ledI(v),burnt=I>30,b=cl(I/20,0,1.2),L=46,R=322,Tp=56,B=168;
   const bt=batStack(L,(Tp+B)/2+12,1,false,'5 V'),d=`M${L} ${bt.top}V${Tp}H${R}V${B}H${L}V${bt.bot}`;let s=wire(d);
   if(!burnt)s+=flow(d,cl(6/I,.18,2.4));
   s+=bt.s;
   s+=`<rect x="122" y="${Tp-6}" width="60" height="12" fill="${BG}"/><path d="M118 ${Tp}H186" stroke="${C.steelD}" stroke-width="4" stroke-linecap="round"/>`+resSvg(152,Tp,v,46)+gt(152,Tp+28,v+' Ω',{s:12});
   s+=`<g transform="translate(262 ${Tp}) scale(1.45) translate(-262 ${-Tp})">`;
   s+=burnt?`<rect x="249" y="${Tp+5}" width="26" height="6" rx="2" fill="#5A4E48" stroke="${C.ink}" stroke-width="2"/><path d="M252 ${Tp+6}V${Tp-4}A10 10 0 0 1 272 ${Tp-4}V${Tp+6}Z" fill="#4A403B" stroke="${C.ink}" stroke-width="2.5"/><path d="M258 ${Tp-12}L263 ${Tp-5}L259 ${Tp}L264 ${Tp+5}" stroke="#E2553A" stroke-width="2" fill="none"/>`+smoke(262,Tp-16,'#7A6F66')
     :ledSvg(262,Tp,true,b);
   s+='</g>'+(burnt?gt(262,Tp-34,'Çok akım!',{s:13,c:C.red}):'');
   s+=gt(262,Tp+36,burnt?'LED yandı':'LED',{s:12,c:burnt?C.red:C.ink});
   /* ampermetre */
   s+=`<rect x="158" y="${B-6}" width="52" height="12" fill="${BG}"/><circle cx="184" cy="${B}" r="26" fill="#fff" stroke="${C.ink}" stroke-width="3"/><path d="M166 ${B+4}A20 20 0 0 1 202 ${B+4}" fill="none" stroke="${C.sand}" stroke-width="5"/><path d="M${(184+20*Math.cos(Math.PI+Math.PI*.75)).toFixed(1)} ${(B+4+20*Math.sin(Math.PI+Math.PI*.75)).toFixed(1)}A20 20 0 0 1 202 ${B+4}" fill="none" stroke="#E2553A" stroke-width="5"/><g data-a="ndl"><path d="M184 ${B+4}V${B-16}" stroke="${C.red}" stroke-width="2.5" stroke-linecap="round"/></g><circle cx="184" cy="${B+4}" r="3" fill="${C.ink}"/>${gt(184,B+17,'mA',{s:9,c:MUT})}`;
   return s},
  anim(svg,v,dt,mem){const n=svg.querySelector('[data-a="ndl"]');if(!n)return;const I=ledI(v);
   const tgt=cl(-84+168*Math.min(I,40)/40,-84,84);mem.na=mem.na==null||RM()?tgt:mem.na+(tgt-mem.na)*Math.min(1,dt*9);n.setAttribute('transform',`rotate(${mem.na.toFixed(1)} 184 172)`)},
  read(v){const I=ledI(v),bt=I>30,ok=I>=5&&I<=20;
   return [{l:'Akım',v:I===Infinity?'300+ mA':nf(I,I<10?1:0)+' mA',p:cl(I/40,0,1),c:bt?'bad':I>20||I<5?'warn':''},
           {l:'Parlaklık',v:bt?'Yandı':I>20?'Çok parlak':I>=5?(I>=10?'Parlak':'Orta'):I>=3.75?'Sönük':'Çok sönük',p:bt?0:cl(I/20,0,1),c:bt?'bad':ok?'':'warn'}]},
  msg(v){const I=ledI(v);return I>30?['bad','Çok akım! LED dayanamadı ve yandı.']:I>20?['warn','Çok parlak: LED ısınıyor, çabuk bozulur.']:I>=5?['ok','LED güzel ve güvenle parlıyor.']:I>=3.75?['warn','LED sönük: akım az.']:['warn','LED çok sönük: direnç akımı çok azaltıyor.']},
  ev(a,b){const x=ledI(a)>30,y=ledI(b)>30;if(!x&&y)SND.pop();else if(x&&!y){SND.on()}}},

 pil:{min:1,max:6,step:1,bas:1,ad:'Pil sayısı',fmt:v=>v+' pil',H:224,
  ip:'Her pil 1,5 volt ekler. Bu lamba 4,5 volt için yapılmış.',
  draw(v){const V=v*1.5,b=pilB(v),burnt=v>=5,L=40,R=320,Tp=78,B=176;
   let s=wire(`M${L} ${Tp}H${R}V${B}H${L}Z`);
   const cw=34,gap=4,tw=v*cw+(v-1)*gap,x0=180-tw/2;
   if(!burnt)s+=flow(`M${x0+tw} ${B}H${R}V${Tp}H${L}V${B}H${x0}`,cl(.9/(V/4.5),.25,2));
   s+=`<rect x="${x0-6}" y="${B-17}" width="${tw+12}" height="34" rx="6" fill="${BG}" stroke="${C.line}" stroke-width="2"/>`;
   for(let i=0;i<v;i++){const x=x0+i*(cw+gap);s+=`<rect x="${x}" y="${B-12}" width="${cw-5}" height="24" rx="4" fill="${C.ink}"/><rect x="${x+cw-5}" y="${B-5}" width="4" height="10" rx="1" fill="${C.red}"/>${gt(x+(cw-5)/2,B+4,'1,5V',{s:8,c:C.cream})}`}
   s+=gt(180,B+34,`${v} × 1,5 V = ${nf(V)} V`,{s:12,c:MUT});
   if(burnt)s+=`<circle cx="180" cy="${Tp}" r="22" fill="#8C8577" stroke="${C.ink}" stroke-width="3"/><path d="M172 ${Tp+20}V${Tp+2}M188 ${Tp+20}V${Tp+2}" stroke="${C.steelD}" stroke-width="2"/><path d="M172 ${Tp+2}q2 -6 4 0t4 -2M182 ${Tp-1}q2 -4 3 1t3 2" fill="none" stroke="${C.steelD}" stroke-width="2.4" stroke-linecap="round"/><path d="M172 ${Tp-14}L178 ${Tp-8}M186 ${Tp-16}L182 ${Tp-9}" stroke="#fff" stroke-width="2" opacity=".7"/>`+smoke(180,Tp-26)+gt(180,Tp+44,'Lambanın teli koptu!',{s:12,c:C.red});
   else{const g=cl(b,0,1.8);
    s+=`<circle class="xk-glow" cx="180" cy="${Tp}" r="${(26+22*g).toFixed(1)}" fill="${b>1.2?'#FFD27A':C.ember}" opacity="${cl(.08+.28*g,.08,.6).toFixed(2)}" style="transform-origin:180px ${Tp}px"/>`+(b>.3?rays(180,Tp,28,30+14*g,b>1.2?'#F5B941':C.ember,12,2.5):'');
    s+=`<circle cx="180" cy="${Tp}" r="22" fill="${b>1.2?'#FFFBEA':mix('#E9DCC0',C.gold,cl(b*1.3,0,1))}" stroke="${C.ink}" stroke-width="3"/><path d="M172 ${Tp+20}V${Tp+2}M188 ${Tp+20}V${Tp+2}" stroke="${C.steelD}" stroke-width="2"/><path d="M172 ${Tp+2}q2 -7 4 0t4 0t4 0t4 0" fill="none" stroke="${b<.2?'#B4532A':b<.6?'#E0632B':b>1.2?'#FFFFFF':C.terra}" stroke-width="${b>1.2?3.5:2.6}" stroke-linecap="round"/>`;
    s+=gt(180,Tp+44,'Lamba · 4,5 V',{s:12})}
   s+=`<rect x="169" y="${Tp+20}" width="22" height="10" rx="2" fill="${C.steel}" stroke="${C.ink}" stroke-width="2"/>`;
   return s},
  read(v){const V=v*1.5;return [{l:'Gerilim',v:nf(V)+' V',p:V/9,c:v>=5?'bad':v===4?'warn':v===3?'':'warn'},{l:'Parlaklık',v:['','Çok sönük','Sönük','Tam parlak','Aşırı parlak','Patladı','Patladı'][v],p:v>=5?0:cl(pilB(v)/1.8,0,1),c:v>=5?'bad':v===3?'':'warn'}]},
  msg(v){return v>=5?['bad','Çok fazla pil! Lambanın teli koptu.']:v===4?['warn','Çok parlak! Lamba ısınıyor, çabuk bozulur.']:v===3?['ok','Tam 4,5 V: lamba tam parlaklıkta!']:v===2?['warn','Lamba sönük yanıyor: pil az.']:['warn','Pil çok az: lamba zor yanıyor.']},
  ev(a,b){if(a<5&&b>=5)SND.pop();else if(b===3&&a!==3)SND.on()}},

 disli:{min:8,max:60,step:4,bas:20,ad:'Çıkış dişlisi',fmt:v=>v+' diş',H:250,
  ip:'Büyük çıkış dişlisi yavaş döner ama güçlüdür. Küçük çıkış dişlisi hızlı döner ama güçsüzdür.',
  gx(v){const k=1.7,r1=20*k+3.5,r2=v*k+3.5,span=r1+(20+v)*k+r2,cx1=Math.round(180-span/2+r1);return {k,r1,r2,cx1,cx2:cx1+(20+v)*k,cy:124}},
  draw(v){const {r1,r2,cx1,cx2,cy}=this.gx(v);
   let s=`<rect x="${cx1-40}" y="${cy+42}" width="80" height="40" rx="8" fill="${C.olive}"/><rect x="${cx1-4}" y="${cy}" width="8" height="46" fill="${C.steelD}"/>${gt(cx1,cy+60,'MOTOR',{s:11,c:C.cream})}${gt(cx1,cy+74,'100 tur/dk',{s:10,c:C.cream,w:700})}`;
   s+=`<g data-a="g1">${gGear(cx1,cy,r1,20,C.ember)}<circle cx="${cx1+r1-12}" cy="${cy}" r="3.5" fill="${C.ink}"/></g>`;
   s+=`<g data-a="g2">${gGear(cx2,cy,r2,v,C.oliveL)}<circle cx="${cx2+Math.max(8,r2-12)}" cy="${cy}" r="3.5" fill="${C.ink}"/></g>`;
   s+=gt(cx1,cy-r1-8,'20 diş',{s:11,c:C.terra})+gt(352,22,`Çıkış: ${v} diş`,{s:12,a:'end',c:C.olive});
   return s},
  anim(svg,v,dt,mem){const g1=svg.querySelector('[data-a="g1"]'),g2=svg.querySelector('[data-a="g2"]');if(!g1)return;
   if(!RM())mem.th=(mem.th||0)+dt*2*Math.PI*(100/60)*.35;const th=mem.th||0,{cx1,cx2,cy}=this.gx(v);
   const ph=Math.PI/v-th*20/v;g1.setAttribute('transform',`rotate(${(th*180/Math.PI).toFixed(2)} ${cx1} ${cy})`);g2.setAttribute('transform',`rotate(${(ph*180/Math.PI).toFixed(2)} ${cx2} ${cy})`)},
  read(v){const sp=100*20/v,tq=v/20;return [{l:'Çıkış hızı',v:nf(sp,0)+' tur/dk',p:sp/250,c:''},{l:'Güç',v:'× '+nf(tq,2),p:tq/3,c:''},{l:'Oran',v:'20 : '+v,p:v/60,c:''}]},
  msg(v){return v<20?['','Küçük çıkış dişlisi: hızlı döner ama gücü az.']:v===20?['','Eşit dişliler: hız da güç de aynı kalır.']:['','Büyük çıkış dişlisi: yavaş döner ama güçlüdür.']}},

 kaldirac:{min:1,max:8,step:1,bas:2,ad:'Hafif kutunun yeri',fmt:v=>v+' birim',H:196,
  ip:'Denge için iki tarafta ağırlık × uzaklık eşit olmalı. Sol taraf: 2 kg × 4 = 8.',
  draw(v){const P=180,py=116,u=18;
   let s=`<rect x="0" y="168" width="${W}" height="28" fill="#E3D3B0"/><path d="M${P} ${py+2}L${P-22} 168H${P+22}Z" fill="${C.terra}" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>`;
   s+=`<g data-a="pl"><rect x="${P-158}" y="${py-10}" width="316" height="10" rx="3" fill="#C08F5A" stroke="${C.ink}" stroke-width="2"/>`;
   for(let i=1;i<=8;i++)[-1,1].forEach(sg=>{s+=`<path d="M${P+sg*i*u} ${py-10}V${py-5}" stroke="${C.ink}" stroke-width="1.5"/>`;s+=gt(P+sg*i*u,py+10,String(i),{s:9,c:MUT,w:700})});
   s+=`<rect x="${P-4*u-17}" y="${py-44}" width="34" height="34" rx="4" fill="${C.olive}" stroke="${C.ink}" stroke-width="2"/>${gt(P-4*u,py-22,'2 kg',{s:11,c:C.cream})}`;
   s+=`<rect x="${P+v*u-13}" y="${py-36}" width="26" height="26" rx="4" fill="${C.ember}" stroke="${C.ink}" stroke-width="2"/>${gt(P+v*u,py-19,'1 kg',{s:10,c:C.ink})}`;
   if(v===8)s+=[[P-110,py-70],[P+112,py-72],[P,py-82]].map(([x,y],i)=>`<path class="xk-tw" d="M${x} ${y-8}L${x+2.5} ${y-2.5}L${x+8} ${y}L${x+2.5} ${y+2.5}L${x} ${y+8}L${x-2.5} ${y+2.5}L${x-8} ${y}L${x-2.5} ${y-2.5}Z" fill="${C.gold}" style="transform-origin:${x}px ${y}px;animation-delay:${i*.3}s"/>`).join('');
   s+=`</g><circle cx="${P}" cy="${py-4}" r="4" fill="${C.cream}" stroke="${C.ink}" stroke-width="2"/>`;
   s+=gt(P,24,v===8?'DENGE!':'',{s:16,c:C.olive});
   return s},
  anim(svg,v,dt,mem){const g=svg.querySelector('[data-a="pl"]');if(!g)return;const mx=Math.asin(48/158)*180/Math.PI,tgt=v===8?0:-mx;
   if(RM()||mem.a==null){mem.a=tgt;mem.av=0}else{mem.av=(mem.av||0)+((tgt-mem.a)*60-(mem.av||0)*9)*dt;mem.a+=mem.av*dt;if(mem.a<-mx){mem.a=-mx;mem.av=-mem.av*.25}}
   g.setAttribute('transform',`rotate(${mem.a.toFixed(2)} 180 112)`)},
  read(v){return [{l:'Sol taraf',v:'2 kg × 4 = 8',p:.5,c:''},{l:'Sağ taraf',v:`1 kg × ${v} = ${v}`,p:v/16,c:v===8?'':'warn'}]},
  msg(v){return v===8?['ok','Denge! İki tarafta da ağırlık × uzaklık = 8.']:['warn',`Sol taraf ağır basıyor: 8 > ${v}.`]},
  ev(a,b){if(b===8&&a!==8)SND.balance();else snd('thud')}},

 termostat:{min:15,max:45,step:1,bas:40,ad:'Fan açılma sıcaklığı',fmt:v=>v+' °C',H:212,
  ip:'Fan, oda sıcaklığı seçtiğin dereceye gelince açılır. Oda gün içinde 20 °C ile 38 °C arasında değişiyor.',
  draw(v){const y=T=>150-(T-10)*3;
   let s=`<rect x="46" y="22" width="20" height="140" rx="10" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/><rect data-a="hg" x="51" y="90" width="10" height="80" fill="${C.red}"/><circle cx="56" cy="172" r="15" fill="${C.red}" stroke="${C.ink}" stroke-width="2.5"/>`;
   for(let T=10;T<=50;T+=10)s+=`<path d="M46 ${y(T)}H54" stroke="${C.ink}" stroke-width="1.5"/>`+gt(40,y(T)+4,String(T),{s:10,a:'end',c:MUT});
   s+=`<path d="M30 ${y(v)}H84" stroke="${C.ember}" stroke-width="3" stroke-dasharray="5 3"/><path d="M84 ${y(v)-6}L92 ${y(v)}L84 ${y(v)+6}Z" fill="${C.ember}"/>`+gt(95,y(v)+4,v+'°',{s:12,c:C.terra,a:'start'});
   s+=`<rect x="128" y="14" width="222" height="184" rx="12" fill="${BG}" stroke="${C.line}" stroke-width="2"/><rect x="146" y="30" width="54" height="44" rx="4" fill="#BFE0F0" stroke="${C.ink}" stroke-width="2"/><circle data-a="sun" cx="173" cy="52" r="10" fill="${C.yellow}"/><path d="M173 30V74M146 52H200" stroke="${C.ink}" stroke-width="2"/>`;
   s+=`<text data-a="tt" x="338" y="44" font-size="24" font-weight="800" fill="${C.ink}" text-anchor="end" font-family="Manrope,system-ui,sans-serif">20 °C</text>${gt(338,60,'oda',{s:10,a:'end',c:MUT})}`;
   s+=`<path d="M258 148V182M238 184H278" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><circle cx="258" cy="112" r="40" fill="#fff" stroke="${C.ink}" stroke-width="3"/><g data-a="fan">${[0,120,240].map(a=>`<ellipse cx="258" cy="91" rx="10" ry="20" fill="${C.steel}" stroke="${C.ink}" stroke-width="2" transform="rotate(${a} 258 112)"/>`).join('')}</g><circle cx="258" cy="112" r="7" fill="${C.cream}" stroke="${C.ink}" stroke-width="2"/>`;
   s+=`<g data-a="wind" opacity="0">${[96,112,128].map(yy=>`<path class="xk-wind" d="M212 ${yy}h-58" stroke="#7FB3D5" stroke-width="3" stroke-linecap="round" stroke-dasharray="10 14"/>`).join('')}</g>`;
   s+=`<text data-a="fs" x="344" y="80" font-size="11" font-weight="800" fill="${C.ink}" text-anchor="end" font-family="Manrope,system-ui,sans-serif">FAN KAPALI</text>`;
   return s},
  anim(svg,v,dt,mem){const q=n=>svg.querySelector(`[data-a="${n}"]`);if(!q('fan'))return;
   mem.t=(mem.t||0)+dt;const tt=RM()?Math.floor(mem.t):mem.t,T=29-9*Math.cos(2*Math.PI*tt/14),on=T>=v,y=150-(T-10)*3;
   q('hg').setAttribute('y',y.toFixed(1));q('hg').setAttribute('height',(172-y).toFixed(1));q('tt').textContent=Math.round(T)+' °C';
   q('sun').setAttribute('opacity',(.35+.65*(T-20)/18).toFixed(2));
   mem.w=lerp(mem.w||0,on?1:0,Math.min(1,dt*2.5));if(!RM())mem.fa=((mem.fa||0)+mem.w*dt*900)%360;
   q('fan').setAttribute('transform',`rotate(${(mem.fa||0).toFixed(1)} 258 112)`);q('wind').setAttribute('opacity',RM()?(on?1:0):mem.w.toFixed(2));
   const fs=q('fs');fs.textContent=on?'FAN AÇIK':'FAN KAPALI';fs.setAttribute('fill',on?C.olive:MUT)},
  read(v){return [{l:'Sınır',v:v+' °C',p:(v-15)/30,c:''},{l:'Oda sıcaklığı',v:'20 – 38 °C',p:null,c:''}]},
  msg(v){return v<=20?['warn','Sınır çok düşük: fan hep açık kalır.']:v>38?['warn','Oda en fazla 38 °C oluyor: fan hiç açılmaz!']:['',`Oda ${v} °C olunca fan açılır.`]}},

 mesafe:{min:5,max:100,step:5,bas:50,ad:'Durma mesafesi',fmt:v=>v+' cm',H:176,
  ip:'Robot fren yapınca 8 cm daha kayar. Sınır çok küçükse robot duvara çarpar.',
  draw(v,mem){const k=2.4,wx=332,tx=wx-v*k;
   let s=`<rect x="0" y="146" width="${W}" height="30" fill="#E3D3B0"/><rect x="${wx}" y="40" width="28" height="106" fill="#B4532A"/>`;
   for(let r=0;r<9;r++)s+=`<path d="M${wx} ${40+r*12}H${wx+28}" stroke="#7A3518" stroke-width="1.5"/><path d="M${wx+(r%2?8:20)} ${40+r*12}V${52+r*12}" stroke="#7A3518" stroke-width="1.5"/>`;
   s+=`<path d="M${tx} 30V146" stroke="${C.ember}" stroke-width="2.5" stroke-dasharray="6 4"/>`+gt(tx,24,v+' cm',{s:12,c:C.terra});
   s+=`<g data-a="wv">${[0,1,2].map(i=>`<path data-w="${i}" d="M0 -14A14 14 0 0 1 0 14" fill="none" stroke="#3E6E8E" stroke-width="2.5" stroke-linecap="round" opacity="0"/>`).join('')}</g>`;
   s+=`<g data-a="bot"><rect x="-46" y="104" width="44" height="30" rx="7" fill="${C.olive}" stroke="${C.ink}" stroke-width="2.5"/><rect x="-6" y="110" width="8" height="18" rx="2" fill="${C.steelD}"/><circle cx="-2" cy="114" r="3.5" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.5"/><circle cx="-2" cy="124" r="3.5" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.5"/><circle cx="-36" cy="138" r="8" fill="${C.ink}"/><circle cx="-12" cy="138" r="8" fill="${C.ink}"/><circle cx="-36" cy="138" r="3" fill="${C.steel}"/><circle cx="-12" cy="138" r="3" fill="${C.steel}"/><path d="M-30 104V94" stroke="${C.ink}" stroke-width="2"/><circle cx="-30" cy="92" r="3.5" fill="${C.ember}"/><text data-a="rd" x="-24" y="84" font-size="12" font-weight="800" fill="${C.ink}" text-anchor="middle" font-family="Manrope,system-ui,sans-serif"></text></g>`;
   s+=`<g data-a="bam" opacity="0">${spark(wx-6,112)}${gt(wx-52,58,'ÇARPTI!',{s:15,c:C.red})}</g>`;
   return s},
  anim(svg,v,dt,mem){const q=n=>svg.querySelector(`[data-a="${n}"]`),bot=q('bot');if(!bot)return;const k=2.4,wx=332,fin=v-BRK;
   if(mem.v0!==v){mem.v0=v;mem.d=D0;mem.sp=SPD;mem.ph='go';mem.h=0;mem.wt=0}
   if(RM()){mem.d=Math.max(0,fin);mem.ph=fin<=0?'crash':'stop'}
   else if(mem.ph==='go'){mem.d-=mem.sp*dt;if(mem.d<=v)mem.ph='brk'}
   else if(mem.ph==='brk'){mem.sp=Math.max(0,mem.sp-SPD*SPD/(2*BRK)*dt);mem.d-=mem.sp*dt;if(mem.d<=0){mem.d=0;mem.ph='crash';mem.h=0;if(!mem.bang&&mem.user){mem.bang=1;snd('thud');vib('heavy')}}else if(mem.sp<=0){mem.ph='stop';mem.h=0}}
   else{mem.h+=dt;if(mem.h>1.6){mem.d=D0;mem.sp=SPD;mem.ph='go'}}
   const sh=mem.ph==='crash'&&!RM()&&mem.h<.35?Math.sin(mem.h*80)*3:0;
   bot.setAttribute('transform',`translate(${(wx-mem.d*k+sh).toFixed(1)} 0)`);q('rd').textContent=Math.round(mem.d)+' cm';
   q('bam').setAttribute('opacity',mem.ph==='crash'?1:0);
   mem.wt=(mem.wt||0)+dt;const fx=wx-mem.d*k+2,ws=svg.querySelectorAll('[data-w]');
   ws.forEach((w,i)=>{if(RM()||mem.ph==='crash'){w.setAttribute('opacity',0);return}const p=((mem.wt*1.6+i/3)%1),x=fx+p*(wx-fx);w.setAttribute('transform',`translate(${x.toFixed(1)} 119) scale(${(.6+p*.8).toFixed(2)})`);w.setAttribute('opacity',(1-p).toFixed(2))})},
  read(v){const f=v-BRK;return [{l:'Durma yeri',v:v+' cm',p:v/100,c:''},{l:'Fren yolu',v:BRK+' cm',p:BRK/100,c:''},{l:'Duvara kalan',v:f<=0?'Çarpar!':f+' cm',p:cl(f/100,0,1),c:f<=0?'bad':f<8?'warn':''}]},
  msg(v){const f=v-BRK;return f<=0?['bad','Fren yetişmiyor: robot duvara çarpıyor!']:f<8?['warn',`Az kalsın! Robot duvara ${f} cm kala duruyor.`]:f>=60?['',`Robot duvardan çok uzakta duruyor (${f} cm).`]:['ok',`Robot duvara ${f} cm kala güvenle duruyor.`]},
  ev(a,b,mem){mem.user=1;mem.bang=0}},

 rampa:{min:5,max:60,step:5,bas:60,ad:'Rampa açısı',fmt:v=>v+'°',H:206,
  ip:'Açı küçüldükçe kutuyu çekmek kolaylaşır ama yol uzar. Kuvvet × yol hep aynı kalır.',
  geo(v){const th=v*Math.PI/180,run=1/Math.tan(th),Lm=1/Math.sin(th),s=Math.min(272/run,140),PX=302,G=186;return {th,run,Lm,s,PX,G,h:s,rw:run*s,F:100*Math.sin(th)}},
  draw(v){const g=this.geo(v),{PX,G,h,rw}=g,x0=PX-rw;
   let s=`<rect x="0" y="${G}" width="${W}" height="20" fill="#E3D3B0"/><rect x="${PX}" y="${G-h}" width="48" height="${h}" fill="${C.oliveL}" stroke="${C.ink}" stroke-width="2"/>`+gt(PX+24,G-h/2+4,'1 m',{s:11,c:C.cream});
   s+=`<path d="M${x0.toFixed(1)} ${G}L${PX} ${(G-h).toFixed(1)}L${PX} ${G}Z" fill="#D9B98A" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>`;
   const ar=Math.min(34,rw*.5);s+=`<path d="M${(x0+ar).toFixed(1)} ${G}A${ar.toFixed(1)} ${ar.toFixed(1)} 0 0 0 ${(x0+ar*Math.cos(g.th)).toFixed(1)} ${(G-ar*Math.sin(g.th)).toFixed(1)}" fill="none" stroke="${C.terra}" stroke-width="2.5"/>`+gt(x0-6,G-4,v+'°',{s:13,c:C.terra,a:'end'});
   const mx=(x0+PX)/2,my=G-h/2;s+=`<text x="${(mx-10*Math.sin(g.th)).toFixed(1)}" y="${(my-14*Math.cos(g.th)).toFixed(1)}" font-size="11" font-weight="800" fill="${C.ink}" text-anchor="middle" font-family="Manrope,system-ui,sans-serif" transform="rotate(${(-v).toFixed(1)} ${(mx-10*Math.sin(g.th)).toFixed(1)} ${(my-14*Math.cos(g.th)).toFixed(1)})">yol ${nf(g.Lm)} m</text>`;
   const bs=cl(.35*g.s,16,30),al=14+60*g.F/100;
   s+=`<g data-a="box"><rect x="${-bs/2}" y="${-bs}" width="${bs}" height="${bs}" rx="3" fill="${C.ember}" stroke="${C.ink}" stroke-width="2"/><path d="M${bs/2} ${-bs/2}H${bs/2+al}" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/><path d="M${bs/2+al-2} ${-bs/2-7}L${bs/2+al+8} ${-bs/2}L${bs/2+al-2} ${-bs/2+7}Z" fill="${C.red}"/></g>`;
   s+=gt(12,22,'Kutu 10 kg · sürtünme yok',{s:11,c:MUT,a:'start'});
   return s},
  anim(svg,v,dt,mem){const b=svg.querySelector('[data-a="box"]');if(!b)return;const g=this.geo(v);
   if(mem.v0!==v){mem.v0=v;mem.p=0;mem.h=0}
   const dur=1+.45*g.Lm;if(RM())mem.p=.5;else if(mem.p<1)mem.p=Math.min(1,mem.p+dt/dur);else{mem.h+=dt;if(mem.h>.8){mem.p=0;mem.h=0}}
   const x=g.PX-g.rw+g.rw*mem.p,y=g.G-g.h*mem.p;b.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${-v})`)},
  read(v){const th=v*Math.PI/180,F=100*Math.sin(th),Lm=1/Math.sin(th);return [{l:'Kuvvet',v:nf(F,0)+' N',p:F/100,c:''},{l:'Yol',v:nf(Lm)+' m',p:Lm/11.5,c:''},{l:'İş',v:'100 J',p:1,c:''}]},
  msg(v){const th=v*Math.PI/180;return ['',`Kutuyu ${nf(100*Math.sin(th),0)} N ile ${nf(1/Math.sin(th))} m çekersin. İş hep 100 J.`]}},

 isik:{min:0,max:100,step:5,bas:0,ad:'Işık sınırı',fmt:v=>'%'+v,H:206,
  ip:'Sensör ortamdaki ışığı ölçer. Işık sınırın altına inince lamba yanar.',
  draw(v){let s=`<rect data-a="sky" x="0" y="0" width="${W}" height="172" fill="#9CC9E6"/><g data-a="stars" opacity="0">${[[40,30],[96,58],[150,22],[212,48],[300,26],[330,70],[120,96]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join('')}</g><circle data-a="sun" cx="110" cy="40" r="17" fill="${C.yellow}"/>`;
   s+=`<g transform="translate(40 0)"><path d="M0 172V128L26 110L52 128V172ZM58 172V120H112V172ZM120 172V136L150 116L180 136V172Z" fill="#5E5545"/><g data-a="win" opacity="0"><rect x="70" y="132" width="10" height="12" fill="#F5D37A"/><rect x="92" y="132" width="10" height="12" fill="#F5D37A"/><rect x="144" y="144" width="12" height="12" fill="#F5D37A"/><rect x="20" y="138" width="10" height="12" fill="#F5D37A"/></g></g>`;
   s+=`<rect x="0" y="172" width="${W}" height="34" fill="#4B5A3A"/><path d="M200 190H360" stroke="#E9DCC0" stroke-width="3" stroke-dasharray="14 10"/>`;
   s+=`<path data-a="cone" d="M226 70L192 176H262Z" fill="#FFE08A" opacity="0"/><path d="M262 176V62Q262 50 250 50H222" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><path d="M212 52H238L232 66H218Z" fill="${C.steelD}" stroke="${C.ink}" stroke-width="2"/><circle data-a="bulb" cx="225" cy="68" r="6" fill="${C.sand}" stroke="${C.ink}" stroke-width="1.5"/>`;
   s+=`<rect x="266" y="96" width="22" height="16" rx="3" fill="${C.ink}"/><circle cx="277" cy="104" r="4.5" fill="#E9C46A"/>${gt(292,96,'sensör',{s:10,c:'#fff',a:'start'})}<text data-a="lv" x="292" y="114" font-size="12" font-weight="800" fill="#fff" text-anchor="start" font-family="Manrope,system-ui,sans-serif">%100</text>`;
   s+=`<rect x="10" y="22" width="16" height="132" rx="8" fill="rgba(255,255,255,.75)" stroke="${C.ink}" stroke-width="2"/><rect data-a="lbar" x="13" y="25" width="10" height="126" rx="5" fill="${C.yellow}"/><path d="M4 ${(152-1.26*v).toFixed(1)}H32" stroke="${C.ember}" stroke-width="3"/><path d="M32 ${(146-1.26*v).toFixed(1)}L40 ${(152-1.26*v).toFixed(1)}L32 ${(158-1.26*v).toFixed(1)}Z" fill="${C.ember}"/>`+gt(18,168,'ışık',{s:10,c:'#fff'});
   return s},
  anim(svg,v,dt,mem){const q=n=>svg.querySelector(`[data-a="${n}"]`);if(!q('sky'))return;
   mem.t=(mem.t||0)+dt;const tt=RM()?Math.floor(mem.t):mem.t,a=.5+.5*Math.cos(2*Math.PI*tt/14),pc=Math.round(a*100),on=pc<v;
   q('sky').setAttribute('fill',a>.5?mix('#E9A56B','#9CC9E6',(a-.5)*2):mix('#1F2A44','#E9A56B',a*2));
   q('sun').setAttribute('cy',(190-150*a).toFixed(1));q('stars').setAttribute('opacity',cl((.35-a)*3,0,1).toFixed(2));q('win').setAttribute('opacity',a<.35?1:0);
   q('lv').textContent='%'+pc;q('lbar').setAttribute('y',(25+126*(1-a)).toFixed(1));q('lbar').setAttribute('height',(126*a).toFixed(1));
   q('cone').setAttribute('opacity',on?.55:0);q('bulb').setAttribute('fill',on?'#FFF3C4':C.sand)},
  read(v){return [{l:'Sınır',v:'%'+v,p:v/100,c:''},{l:'Lamba yanar',v:v?'ışık %'+v+' altında':'hiçbir zaman',p:v/100,c:v?'':'warn'}]},
  msg(v){return v===0?['warn','Işık %0\'dan aşağı inemez: lamba hiç yanmaz!']:v>=90?['warn','Lamba gündüz bile yanıyor.']:v<=10?['warn','Lamba sadece çok karanlıkta yanar.']:['',`Işık %${v} altına inince lamba yanar.`]}}
};
const KS=new WeakMap();
/* hedef: [a,b] (uçlar dahil); tek sayı ya da [a] de kabul edilir */
const hedefOf=(ex,S0)=>{let h=ex.hedef;if(h==null)h=[S0.min,S0.max];else if(!Array.isArray(h))h=[h,h];else if(h.length<2)h=[h[0],h[0]];return h.slice(0,2).map(Number).sort((a,b)=>a-b)};
/* sade:true → başlangıç dersleri: sahnede birim ve hesap yazmaz, göstergeler gizlenir, durum tek kısa cümledir */
const SADE={kaldirac:v=>v===8?['ok','Denge!']:v>5?['warn','Az kaldı, biraz daha uzağa.']:['warn','Sol taraf ağır basıyor.'],
 rampa:v=>v<=15?['ok','Çok kolay çekiliyor!']:v<=30?['','Biraz daha kolay.']:['warn','Rampa çok dik, zor çekiliyor.'],
 pil:v=>v>=5?['bad','Çok pil! Lamba bozuldu.']:v===4?['warn','Çok parlak, lamba ısınıyor.']:v===3?['ok','Tam parladı!']:['warn','Pil az, lamba sönük.']};
const sadeSvg=svg=>svg.querySelectorAll('text').forEach(t=>{if(/\d\s*(V|N|J|°|m)(?![a-zçğıöşü])|°|×|sürtünme/.test(t.textContent))t.remove()});
EXT.kaydir={btn:'Kontrol et',
 hint(ex){const S0=SAHNE[ex.sahne],st=KS.get(ex);if(!S0)return 'Kaydırıcıyı oynat ve sahnede ne değiştiğine bak.';
  const h=hedefOf(ex,S0);let d='';
  if(st){d=st.v<h[0]?'Değeri biraz artır. ':st.v>h[1]?'Değeri biraz azalt. ':'Şu anki değer iyi görünüyor. Sahneye bak ve kontrol et. '}
  return d+(ex.sade?ex.tip||'':S0.ip)},
 build(ex,c){const {el,o}=c,S0=SAHNE[ex.sahne];
  if(!S0){el.innerHTML=c.qHead(ex,c.top)+`<p class="xk-st warn">Bu deney sahnesi bulunamadı (${esc(String(ex.sahne))}).</p>`;o.ready=()=>true;o.check=()=>({ok:true,tip:''});return}
  const snap=x=>cl(Math.round((+x-S0.min)/S0.step)*S0.step+S0.min,S0.min,S0.max);
  const h=hedefOf(ex,S0);
  let v=snap(ex.bas!=null?ex.bas:S0.bas),moved=false;const mem={},state={v};KS.set(ex,state);
  const pc=x=>((x-S0.min)/(S0.max-S0.min)*100).toFixed(2)+'%';
  el.innerHTML=c.qHead(ex,c.top)+`<div class="xk-w xk-ky${ex.sade?' xk-sade':''}">
   <div class="xk-stage"><div class="xk-sv"><svg viewBox="0 0 ${W} ${S0.H}" role="img" aria-label="Deney sahnesi"></svg></div></div>
   <p class="xk-st" role="status" aria-live="polite"></p>
   <div class="xk-ctl"><div class="xk-val"><span class="lbl">${esc(S0.ad)}</span><b class="num"></b></div>
    <div class="xk-sl"><button class="xk-pm" type="button" data-d="-1" aria-label="Azalt">−</button>
     <div class="xk-rw"><div class="xk-tr"><i></i></div><input class="xk-rg" type="range" min="${S0.min}" max="${S0.max}" step="${S0.step}" value="${v}" aria-label="${esc(S0.ad)}"></div>
     <button class="xk-pm" type="button" data-d="1" aria-label="Artır">+</button></div>
    <div class="xk-sc"><span>${esc(S0.fmt(S0.min))}</span><span>${esc(S0.fmt(S0.max))}</span></div></div>
   <div class="xk-rd"></div></div>`;
  const svg=$('.xk-sv>svg',el),rg=$('.xk-rg',el),st=$('.xk-st',el),rd=$('.xk-rd',el),tr=$('.xk-tr',el),vb=$('.xk-val b',el);
  const set=(nv,user)=>{nv=snap(nv);const pv=v;
   if(user){if(o.done)return;if(nv===pv){return}moved=true;if(S0.ev)S0.ev(pv,nv,mem);tickS()}
   v=nv;state.v=v;svg.innerHTML=S0.draw(v,mem);if(ex.sade)sadeSvg(svg);if(S0.anim)S0.anim(svg,v,0,mem);
   rg.value=v;rg.setAttribute('aria-valuetext',S0.fmt(v));vb.textContent=S0.fmt(v);tr.style.setProperty('--p',pc(v));
   $$('.xk-pm',el).forEach(b=>b.disabled=o.done||(+b.dataset.d<0?v<=S0.min:v>=S0.max));
   const [k,t]=ex.sade&&SADE[ex.sahne]?SADE[ex.sahne](v):S0.msg(v);st.className='xk-st '+k;st.textContent=t;
   if(!ex.sade)rd.innerHTML=S0.read(v).map(m=>`<div class="xk-m ${m.c}"><span>${esc(m.l)}</span><b>${esc(m.v)}</b>${m.p==null?'':`<i><u style="--p:${(cl(m.p,0,1)*100).toFixed(1)}%"></u></i>`}</div>`).join('');
   if(user)c.ch()};
  rg.addEventListener('input',()=>set(+rg.value,true));
  el.addEventListener('click',e=>{const b=e.target.closest('.xk-pm');if(b&&!o.done)set(v+ +b.dataset.d*S0.step,true)});
  set(v,false);
  if(S0.anim){if(RM()){S0.anim(svg,v,0,mem)}else{let last=performance.now(),seen=false;const t0=last;
   const loop=now=>{if(!el.isConnected){if(seen||now-t0>8000)return}else seen=true;
    const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;if(el.isConnected&&!document.hidden)S0.anim(svg,v,dt,mem);requestAnimationFrame(loop)};
   requestAnimationFrame(loop)}}
  o.ready=()=>moved;
  o.check=()=>{o.done=true;rg.disabled=true;$$('.xk-pm',el).forEach(b=>b.disabled=true);
   const ok=v>=h[0]&&v<=h[1];
   tr.insertAdjacentHTML('beforeend',`<span class="xk-band" style="left:${pc(h[0])};width:calc(${pc(h[1])} - ${pc(h[0])});min-width:12px;${h[0]===h[1]?'transform:translateX(-6px)':''}" aria-hidden="true"></span>`);
   const rng=h[0]===h[1]?S0.fmt(h[0]):`${S0.fmt(h[0])} – ${S0.fmt(h[1])}`;
   return {ok,ans:ok?'':ex.sade?(v<h[0]?'Biraz daha artırmalıydın.':'Biraz daha azaltmalıydın.'):`${S0.ad}: ${rng} olmalı. Sen ${S0.fmt(v)} seçtin.`,tip:ex.tip}};
 }};

/* =====================================================================
   3) AYIR — kutulara ayır (dokun-seç-dokun-bırak + sürükle-bırak)
   ===================================================================== */
const AYS=new WeakMap();
const BINC=['var(--olive)','var(--terra)','var(--rust)'],BINT=['var(--on-olive,#FBF6EA)','var(--on-terra,#FBF6EA)','#FBF6EA'];
EXT.ayir={btn:'Kontrol et',
 hint(ex){const st=AYS.get(ex),K=ex.kutular||[],G=ex.ogeler||[];
  let i=-1;if(st){i=G.findIndex((g,j)=>st.at[j]!=null&&st.at[j]!==g[1]);if(i<0)i=G.findIndex((g,j)=>st.at[j]==null)}
  if(i<0)i=Math.floor(Math.random()*G.length);const g=G[i];
  return g?`İpucu: "${g[0]}" → ${K[g[1]]} kutusuna gider.`:'Her öğeyi tek tek düşün.'},
 build(ex,c){const {el,o}=c,K=(ex.kutular||[]).slice(0,3),G=ex.ogeler||[];
  const at=G.map(()=>null),st={at};AYS.set(ex,st);let sel=-1,drag=null,quiet=0;
  el.innerHTML=c.qHead(ex,c.top)+`<div class="xk-w xk-ay">
   <div class="xk-pool" aria-label="Yerleştirilecekler">${shuffle(G.map((g,i)=>i)).map(i=>`<button class="xk-chip" type="button" data-i="${i}" aria-pressed="false">${esc(G[i][0])}</button>`).join('')}<span class="xk-emp" hidden>Hepsini yerleştirdin!</span></div>
   <div class="xk-bins" style="--n:${K.length}">${K.map((k,b)=>`<div class="xk-bin" data-b="${b}" style="--bc:${BINC[b%3]};--bt:${BINT[b%3]}"><button class="xk-binh" type="button" data-bh="${b}" aria-label="${esc(k)} kutusuna koy">${esc(k)}</button><div class="xk-binin"></div></div>`).join('')}</div></div>`;
  const pool=$('.xk-pool',el),bins=$('.xk-bins',el),emp=$('.xk-emp',pool);
  const chip=i=>$(`.xk-chip[data-i="${i}"]`,el);
  const upd=()=>{emp.hidden=at.some(a=>a==null);bins.classList.toggle('xk-stick',!o.done&&at.some(a=>a==null)&&bins.offsetHeight<innerHeight*.42);bins.classList.toggle('xk-arm',sel>=0);$$('.xk-chip',el).forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.i===sel)));
   $$('.xk-chip',el).forEach(b=>{const i=+b.dataset.i;b.setAttribute('aria-label',at[i]==null?G[i][0]:`${G[i][0]}, ${K[at[i]]} kutusunda. Geri almak için dokun.`)});c.ch()};
  const move=(i,b)=>{const n=chip(i);if(!n)return;const r0=n.getBoundingClientRect();
   if(b==null){pool.insertBefore(n,emp);at[i]=null}else{$(`.xk-bin[data-b="${b}"] .xk-binin`,el).appendChild(n);at[i]=b;const bx=$(`.xk-bin[data-b="${b}"]`,el);bx.classList.remove('xk-got');void bx.offsetWidth;bx.classList.add('xk-got')}
   if(!RM()&&n.animate){const r1=n.getBoundingClientRect();n.animate([{transform:`translate(${r0.left-r1.left}px,${r0.top-r1.top}px)`},{transform:'none'}],{duration:340,easing:'cubic-bezier(.3,1.35,.5,1)'})}
   sel=-1;upd()};
  el.addEventListener('click',e=>{if(o.done||performance.now()<quiet)return;
   const cb=e.target.closest('.xk-chip'),bb=e.target.closest('.xk-bin');
   if(sel>=0&&bb){move(sel,+bb.dataset.b);snd('tap');SND.click();return}
   if(cb){const i=+cb.dataset.i;if(at[i]!=null){move(i,null);snd('tap');return}sel=sel===i?-1:i;snd(sel>=0?'pick':'tap');upd();return}
   if(bb&&sel<0){snd('tap');pool.classList.remove('xk-over');const f=$('.xk-chip',pool);if(f&&f.animate&&!RM())f.animate([{transform:'translateY(0)'},{transform:'translateY(-6px)'},{transform:'none'}],{duration:300})}});
  /* sürükle-bırak: pointer olayları (fare, kalem, dokunmatik) */
  const overAt=(x,y)=>{const t=document.elementFromPoint(x,y);if(!t)return null;const b=t.closest('.xk-bin');if(b&&el.contains(b))return b;const p=t.closest('.xk-pool');return p&&el.contains(p)?p:null};
  el.addEventListener('pointerdown',e=>{if(o.done||e.button>0||drag)return;const cb=e.target.closest('.xk-chip');if(!cb)return;
   drag={i:+cb.dataset.i,n:cb,x:e.clientX,y:e.clientY,id:e.pointerId,on:false,g:null,ov:null};try{cb.setPointerCapture(e.pointerId)}catch(_){}});
  el.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(!drag.on){if(dx*dx+dy*dy<64)return;drag.on=true;const r=drag.n.getBoundingClientRect(),g=drag.n.cloneNode(true);g.classList.add('xk-drag');g.removeAttribute('data-i');
    g.style.left=r.left+'px';g.style.top=r.top+'px';g.style.width=r.width+'px';document.body.appendChild(g);drag.g=g;drag.ox=e.clientX-r.left;drag.oy=e.clientY-r.top;drag.n.classList.add('xk-ghost');sel=-1;upd();snd('pick')}
   e.preventDefault();drag.g.style.left=(e.clientX-drag.ox)+'px';drag.g.style.top=(e.clientY-drag.oy)+'px';
   const ov=overAt(e.clientX,e.clientY);if(ov!==drag.ov){if(drag.ov)drag.ov.classList.remove('xk-over');if(ov)ov.classList.add('xk-over');drag.ov=ov}});
  const end=(e,cancel)=>{if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;if(!d.on)return;quiet=performance.now()+350;
   if(d.ov)d.ov.classList.remove('xk-over');d.n.classList.remove('xk-ghost');if(d.g)d.g.remove();
   if(cancel||!d.ov)return;if(d.ov.classList.contains('xk-bin')){move(d.i,+d.ov.dataset.b);SND.click();snd('tap')}else if(at[d.i]!=null){move(d.i,null);snd('tap')}};
  el.addEventListener('pointerup',e=>end(e,false));el.addEventListener('pointercancel',e=>end(e,true));
  upd();
  o.ready=()=>G.length>0&&at.every(a=>a!=null);
  o.check=()=>{o.done=true;sel=-1;bins.classList.remove('xk-arm','xk-stick');$$('.xk-chip,.xk-binh',el).forEach(b=>b.disabled=true);
   const wr=[];G.forEach((g,i)=>{const n=chip(i),ok=at[i]===g[1];n.classList.add(ok?'ok':'bad');if(!ok){wr.push(`${g[0]} (${K[g[1]]})`);n.insertAdjacentHTML('beforeend',`<small>→ ${esc(K[g[1]])}</small>`)}});
   return {ok:!wr.length,ans:wr.length?'Yanlış yerdekiler: '+wr.slice(0,3).join(', ')+(wr.length>3?` ve ${wr.length-3} tane daha. Kırmızı olanların altında doğru kutu yazıyor.`:''):'',tip:ex.tip}};
 }};

/* =====================================================================
   3b) HIZLI KAYDIR — kartlar tek tek gelir; sağa/sola kaydır; süre ve kombo
   {t:'hizli',q,sol:'Adımsız',sag:'Adımlı',kartlar:[['Kek tarifi',1],['Bir elma',0]],sure:10,tip}
   1 = sağ (sag), 0 = sol (sol). Süre bitince ya da kartlar bitince sonuç hazır olur.
   ===================================================================== */
EXT.hizli={btn:'Sonucu gör',
 hint(ex){const K=ex.kartlar||[],g=K[Math.floor(Math.random()*K.length)];return g?`İpucu: "${g[0]}" → ${g[1]?ex.sag:ex.sol} tarafına.`:'Önce düşün, sonra kaydır.'},
 build(ex,c){const {el,o}=c,K=shuffle((ex.kartlar||[]).slice()),T=Math.max(3,ex.sure||10)*1000,SL=ex.sol||'Sol',SR=ex.sag||'Sağ';
  let i=0,good=0,combo=0,best=0,run=false,fin=false,t0=0,tm=0,drag=null;const res=[];
  const fl=typeof ic==='function'?ic('flame',18):'';
  el.innerHTML=c.qHead(ex,c.top)+`<div class="xk-w xk-hz">
   <div class="xk-hzh"><div class="xk-hzt" aria-hidden="true"><i></i></div><b class="xk-hzsn" role="timer">${T/1000}</b><span class="xk-hzc" aria-live="polite"><span class="xk-hzf">${fl}</span><b>0</b></span></div>
   <div class="xk-hzs"><div class="xk-hzst"><p class="xk-hzn">${K.length} kart, ${T/1000} saniye.<br>Sağa: <b>${esc(SR)}</b> · Sola: <b>${esc(SL)}</b></p><button class="xk-hzgo" type="button">Başla</button></div></div>
   <div class="xk-hzb"><button class="xk-hzl" type="button" data-s="0" disabled><span aria-hidden="true">←</span> ${esc(SL)}</button><button class="xk-hzr" type="button" data-s="1" disabled>${esc(SR)} <span aria-hidden="true">→</span></button></div>
   <div class="xk-hzres" hidden></div></div>`;
  const W=$('.xk-hz',el),st=$('.xk-hzs',el),bar=$('.xk-hzt i',el),sn=$('.xk-hzsn',el),cb=$('.xk-hzc',el),cbn=$('.xk-hzc b',el);
  const btns=()=>$$('.xk-hzb button',el);
  const card=()=>$('.xk-hzk:not(.xk-gone)',st);
  const showCard=()=>{const k=K[i];if(!k)return;const d=document.createElement('div');d.className='xk-hzk'+(RM()?'':' xk-in');d.setAttribute('role','group');d.setAttribute('aria-label',`Kart ${i+1} / ${K.length}: ${k[0]}`);
   d.innerHTML=`<span class="xk-hzno">${i+1}/${K.length}</span><span class="xk-hztg xk-tl0">${esc(SL)}</span><span class="xk-hztg xk-tl1">${esc(SR)}</span><span class="xk-hztx">${esc(k[0])}</span>`;st.appendChild(d)};
  const burst=()=>{if(RM())return;for(let j=0;j<6;j++){const p=document.createElement('span');p.className='xk-hzp';p.innerHTML=fl;p.style.left=(20+Math.random()*60)+'%';p.style.setProperty('--dx',(Math.random()*80-40).toFixed(0)+'px');p.style.animationDelay=(j*35)+'ms';st.appendChild(p);setTimeout(()=>{if(p.parentNode)p.parentNode.removeChild(p)},900)}};
  const setCombo=()=>{cbn.textContent=combo>1?'x'+combo:String(combo);cb.classList.toggle('on',combo>1);W.classList.toggle('xk-fire',combo>=3);
   if(combo>1&&!RM()){cb.classList.remove('bump');void cb.offsetWidth;cb.classList.add('bump')}};
  let hid=0;/* uygulama arka plandayken süre durur */
  const tick=()=>{if(!el.isConnected){clearInterval(tm);return}if(document.hidden){hid=hid||performance.now();return}if(hid){t0+=performance.now()-hid;hid=0}const left=Math.max(0,T-(performance.now()-t0));bar.style.width=(left/T*100)+'%';sn.textContent=Math.ceil(left/1000);
   W.classList.toggle('xk-lo',left<3000);if(left<=0)finish(true)};
  const start=()=>{if(run||fin)return;run=true;st.innerHTML='';btns().forEach(b=>b.disabled=false);snd('whoosh');showCard();t0=performance.now();tm=setInterval(tick,100);tick()};
  const answer=s=>{if(!run||fin)return;const k=K[i],d=card();if(!k||!d)return;const ok=k[1]===s;res.push({k,s,ok});
   d.classList.add('xk-gone',s?'xk-out1':'xk-out0',ok?'good':'bad');d.style.transform='';setTimeout(()=>{if(d.parentNode)d.parentNode.removeChild(d)},RM()?0:320);
   if(ok){good++;combo++;best=Math.max(best,combo);snd(combo>=3?'coin':'pick');vib('light');if(combo>=3)burst()}
   else{combo=0;snd('thud');vib('heavy')}
   setCombo();i++;if(i>=K.length)finish(false);else showCard()};
  const finish=timeout=>{if(fin)return;fin=true;run=false;clearInterval(tm);btns().forEach(b=>b.disabled=true);
   const d=card();if(d&&d.parentNode)d.parentNode.removeChild(d);
   st.insertAdjacentHTML('beforeend',`<div class="xk-hzst xk-hzend"><b>${timeout?'Süre bitti!':'Bitti!'}</b><p>${good}/${K.length} doğru${best>1?` · En uzun kombo x${best}`:''}</p></div>`);
   snd(timeout?'tick':'win');c.ch();c.autoCheck()};
  el.addEventListener('click',e=>{if(o.done)return;if(e.target.closest('.xk-hzgo')){start();return}const b=e.target.closest('.xk-hzb button');if(b&&!b.disabled)answer(+b.dataset.s)});
  const kd=e=>{if(!el.isConnected){document.removeEventListener('keydown',kd);return}if(fin||o.done)return;
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();if(!run)start();else answer(e.key==='ArrowRight'?1:0)}};
  document.addEventListener('keydown',kd);
  o.key=k=>{if(k==='1'||k==='2'){if(!run)start();else answer(k==='2'?1:0)}};
  /* sürükle: kartı tut, sağa ya da sola fırlat */
  st.addEventListener('pointerdown',e=>{if(!run||fin||e.button>0)return;const d=e.target.closest('.xk-hzk');if(!d||d.classList.contains('xk-gone'))return;
   drag={d,x:e.clientX,y:e.clientY,id:e.pointerId,dx:0};d.classList.add('xk-drg');d.classList.remove('xk-in');try{d.setPointerCapture(e.pointerId)}catch(_){}});
  st.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x;drag.dx=dx;e.preventDefault();
   drag.d.style.transform=`translateX(${dx}px) rotate(${(dx/18).toFixed(1)}deg)`;drag.d.style.setProperty('--p0',cl(-dx/90,0,1).toFixed(2));drag.d.style.setProperty('--p1',cl(dx/90,0,1).toFixed(2))});
  const up=e=>{if(!drag||e.pointerId!==drag.id)return;const d=drag.d,dx=drag.dx;drag=null;d.classList.remove('xk-drg');d.style.removeProperty('--p0');d.style.removeProperty('--p1');
   if(Math.abs(dx)>60&&e.type==='pointerup')answer(dx>0?1:0);else d.style.transform=''};
  st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
  o.speech=(typeof qTxt==='function'?qTxt(ex):ex.q)+'. Sağa '+SR+', sola '+SL+'.';
  o.ready=()=>fin;
  o.check=()=>{o.done=true;clearInterval(tm);btns().forEach(b=>b.disabled=true);
   const need=Math.max(1,K.length-1),pass=good>=need,miss=K.slice(res.length);
   const box=$('.xk-hzres',el);box.hidden=false;
   box.innerHTML=res.map(r=>`<span class="xk-chip ${r.ok?'ok':'bad'}">${esc(r.k[0])}<small>${esc(r.k[1]?SR:SL)}</small></span>`).join('')+miss.map(k=>`<span class="xk-chip bad">${esc(k[0])}<small>${esc(k[1]?SR:SL)} (yetişmedi)</small></span>`).join('');
   const wr=res.filter(r=>!r.ok).map(r=>`${r.k[0]} → ${r.k[1]?SR:SL}`);
   return {ok:pass,ans:pass?'':`${good}/${K.length} doğru. `+(wr.length?'Karışanlar: '+wr.slice(0,3).join(', ')+'. ':'')+(miss.length?`${miss.length} karta süre yetmedi.`:''),tip:ex.tip}};
 }};

/* =====================================================================
   4) TAHMİN — önce tahmin et, sonra gör
   ===================================================================== */
const figOf=n=>!n?'':typeof FIG==='object'&&FIG[n]?FIG[n]:/^\s*<svg/.test(String(n))?String(n):'';
EXT.tahmin={btn:'Görelim!',
 hint(){return 'Bir an düşün: gerçek hayatta buna benzer bir şey gördün mü? Tahminin yanlış olsa bile ne olduğunu birlikte göreceğiz.'},
 build(ex,c){const {el,o}=c,opts=ex.opts||[];let sel=-1;const f0=figOf(ex.once);
  /* Şıklar karışık gelir (veride doğru cevap hep ilk sırada); data-i asıl sırayı tutar */
  const ord=opts.map((_,i)=>i);for(let i=ord.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ord[i],ord[j]]=[ord[j],ord[i]]}
  el.innerHTML=c.qHead(ex,c.top)+`<div class="xk-w xk-th">
   ${f0?`<figure class="xk-tf" aria-hidden="true"><div class="xk-fi">${f0}</div><span class="xk-gr xk-gr0">Ne olacak?</span><span class="xk-q">?</span></figure>`:''}
   <p class="xk-tl xk-tq">Sence ne olur? Bir tahmin seç</p>
   <div class="opts">${ord.map((i,k)=>`<button class="opt" type="button" data-i="${i}" aria-pressed="false"><kbd>${k+1}</kbd><span>${esc(opts[i])}</span></button>`).join('')}</div>
   <div class="xk-nd" aria-live="polite"></div></div>`;
  const pick=i=>{if(o.done||i<0||i>=opts.length)return;sel=i;$$('.opt',el).forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.i===i)));snd('pick');c.ch()};
  el.addEventListener('click',e=>{const b=e.target.closest('.opt');if(b)pick(+b.dataset.i)});
  o.key=k=>{const n=+k;if(n>=1&&n<=ord.length)pick(ord[n-1])};
  o.speech=(typeof qTxt==='function'?qTxt(ex):ex.q)+'. '+ord.map(i=>opts[i]).join('. ');
  o.ready=()=>sel>=0;
  o.check=async()=>{o.done=true;$$('.opt',el).forEach(b=>b.disabled=true);const tf=$('.xk-tf',el),ok=sel===ex.a;$('.xk-tq',el).textContent='Tahminin ve gerçek';
   if(tf){tf.classList.add('xk-tense');const q=$('.xk-q',tf);if(q)q.textContent='3';
    SND.drum();if(q&&!RM()){await sleep(270);if(!el.isConnected)return{ok,ans:''};q.textContent='2';await sleep(270);if(!el.isConnected)return{ok,ans:''};q.textContent='1';await sleep(260)}else await sleep(800);
    if(!el.isConnected)return{ok,ans:''};
    const f1=figOf(ex.sonra)||f0;tf.classList.remove('xk-tense');$('.xk-fi',tf).innerHTML=f1;if(q)q.remove();const g0=$('.xk-gr0',tf);if(g0)g0.remove();
    tf.insertAdjacentHTML('beforeend','<span class="xk-gr">Gerçekte</span>');void tf.offsetWidth;tf.classList.add('xk-rev')}
   else{SND.drum();await sleep(800);if(!el.isConnected)return{ok,ans:''}}
   SND.reveal();
   $$('.opt',el).forEach(b=>{const i=+b.dataset.i;b.classList.toggle('ok',i===ex.a);b.classList.toggle('bad',i===sel&&i!==ex.a)});
   if(ex.neden){const nd=$('.xk-nd',el);nd.innerHTML=`<div class="xk-say">${typeof anka==='function'?anka(ok?'cheer':'think',78,undefined,'act-enter'):''}<div class="bubble"><b>${ok?'Tahminin doğru!':'İşte gerçekte olan:'}</b>${esc(ex.neden)}</div></div>`;
    if(nd.scrollIntoView)setTimeout(()=>{try{nd.scrollIntoView({behavior:RM()?'auto':'smooth',block:'nearest'})}catch(_){}},120)}
   return {ok,ans:opts[ex.a]!=null?opts[ex.a]:'',tip:ex.tip}};
 }};

/* =====================================================================
   5) CANLI — canlı algoritma: çocuğun dizdiği program sahnede HARFİYEN çalışır.
   Veri: {t:'canli', q, sahne:'cay'|'kivilcim'|'sandvic'|'giyin'|'dis'|'genel',
     adimlar:[DOĞRU sıra: sahnedeki adım kimlikleri; genel sahnede 'metin' ya da {id,t,hata,i}],
     fazla:[şaşırtmaca adımlar: kimlik ya da {id,t,hata,i}],  hazir:[HATALI hazır program, kimlikler],
     kim:'kivilcim'|'anka'|'akim' (genel sahnede yürüyen), son:'kutlama metni' (isteğe bağlı), tip}
     Genel adımda on:[0,2] → ön koşul yalnızca o sıradaki adımlar (verilmezse önceki BÜTÜN adımlar).
   Sahne adımı: {t, i:ikon, ihtiyac:{önceAdım:hata}, engel:{sonraAdım:hata}, kos(h)→hata|null, hep:hata (şaşırtmaca), ses}
   Önce yapılmış olması gereken adım eksikse ya da adım çok geç kaldıysa çalışma O ADIMDA durur; sahne o hatayı çizer,
   Anka balonda açıklar. Alıştırmada olmayan adımlar "yapılmış" sayılır. Doğru = program hatasız biter VE doğru sıradaki
   bütün adımlar yapılmıştır (gerçekte de doğru olan başka bir sıra kabul edilir). Program erken biterse sahnenin erken mesajı.
   hazir: ilk "Çalıştır" hatalı programı gösterir (puanlanmaz), çocuk düzeltir, ikinci "Çalıştır" puanlanır.
   ===================================================================== */
let cnSeq=0;
/* Sahne içi konuşma balonu: (x,y) balonun alt ucu; o.a: 'l'|'r'|ortada, o.tx: kuyruk x */
function bub(x,y,t,o){o=o||{};const s=o.s||12,w=Math.round(Math.max(30,[...t].length*s*.6+16)),h=s+12;
  let x0=o.a==='l'?x:o.a==='r'?x-w:x-w/2;x0=cl(x0,2,W-2-w);const tx=cl(o.tx!=null?o.tx:x,x0+10,x0+w-10),y0=y-h;
  return `<g class="xk-pop" style="transform-origin:${tx}px ${y+7}px"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="${h/2}" fill="#fff" stroke="${C.ink}" stroke-width="2"/><path d="M${tx-6} ${y-1}L${tx} ${y+8}L${tx+5} ${y-1}" fill="#fff" stroke="${C.ink}" stroke-width="2" stroke-linejoin="round"/><rect x="${tx-6}" y="${y-4}" width="12" height="4" fill="#fff"/>${gt(x0+w/2,y0+h/2+s*.36,esc(t),{s,c:o.c||C.ink})}</g>`}
/* Sahnede Anka: (x,y) ayaklarının ortası. o.add: Anka'nın kendi koordinatlarında (0..140) çizilen aksesuar */
function ankaS(x,y,sz,mood,o){o=o||{};if(typeof anka!=='function')return '';
  let s=anka(mood||'happy',sz,o.acc).replace('<svg ',`<svg x="${(x-sz/2).toFixed(1)}" y="${(y-sz*.956).toFixed(1)}" `);
  if(o.add)s=s.replace(/<\/svg>\s*$/,o.add+'</svg>');
  return o.cls?`<g class="${o.cls}" style="transform-origin:${x}px ${y}px;${o.st||''}">${s}</g>`:s}
const zz=(x,y,c)=>`<g class="xk-pulse">${gt(x,y,'Z',{s:17,c:c||C.blue})}${gt(x+11,y-13,'z',{s:13,c:c||C.blue})}${gt(x+20,y-24,'z',{s:10,c:c||C.blue})}</g>`;
const star4=(x,y,r,c,i)=>`<path class="xk-tw" d="M${x} ${y-r}L${x+r*.3} ${y-r*.3}L${x+r} ${y}L${x+r*.3} ${y+r*.3}L${x} ${y+r}L${x-r*.3} ${y+r*.3}L${x-r} ${y}L${x-r*.3} ${y-r*.3}Z" fill="${c||C.gold}" style="transform-origin:${x}px ${y}px;animation-delay:${((i||0)*.25).toFixed(2)}s"/>`;
const stars=(pts,c)=>pts.map(([x,y,r],i)=>star4(x,y,r||8,c,i)).join('');
const steam=(x,y,n)=>Array.from({length:n||3},(_,i)=>`<path class="xk-smoke" d="M${x+(i-1)*9} ${y}q-5 -7 0 -13q5 -6 0 -13" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9" style="transform-origin:${x}px ${y}px;animation-delay:${(i*.5).toFixed(1)}s"/>`).join('');
const hourglass=(x,y)=>`<g transform="translate(${x} ${y})"><g class="xk-wb" style="transform-origin:0 0"><path d="M-11 -17H11M-11 17H11" stroke="${C.rust}" stroke-width="4" stroke-linecap="round"/><path d="M-8 -15C-8 -4 -2 -3 -2 0C-2 3 -8 4 -8 15H8C8 4 2 3 2 0C2 -3 8 -4 8 -15Z" fill="#E9F3F5" stroke="${C.ink}" stroke-width="2"/><path d="M-6 -12H6L1 -2H-1Z" fill="${C.gold}"/><path d="M-6 14C-4 8 4 8 6 14Z" fill="${C.gold}"/><path d="M0 0V12" stroke="${C.gold}" stroke-width="1.5" stroke-dasharray="2 2" class="xk-flow"/></g></g>`;
const puf=(x,y)=>[[-12,2,11],[0,-6,13],[12,2,11],[0,8,10]].map(([dx,dy,r],i)=>`<circle class="xk-pop" cx="${x+dx}" cy="${y+dy}" r="${r}" fill="#D9D2C4" stroke="#B5AA97" stroke-width="1.5" style="transform-origin:${x}px ${y}px;animation-delay:${i*.04}s"/>`).join('');
const dizzy=(x,y)=>`<g class="xk-spin" style="transform-origin:${x}px ${y}px;animation-duration:1.4s">${[0,120,240].map(a=>star4(x+Math.cos(a*Math.PI/180)*16,y+Math.sin(a*Math.PI/180)*5,6,C.gold)).join('')}</g>`;
const flake=(x,y,r)=>`<path d="M${x} ${y-r}V${y+r}M${x-r*.87} ${y-r/2}L${x+r*.87} ${y+r/2}M${x-r*.87} ${y+r/2}L${x+r*.87} ${y-r/2}" stroke="#6FA8C7" stroke-width="2" stroke-linecap="round"/>`;
/* Kart ikonları (24×24, çizgi): yoksa icons.js'teki ic()/fi() adları kullanılır */
const CIC={
 leaf:'<path d="M5 19C5 9 11 5 19 5c0 8-4 14-14 14zM5 19l8-8"/>',
 pour:'<path d="M4 9h10v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM14 11l4-3M18 8v0"/><path d="M19 11c0 2 1 3 1 4"/>',
 hourglass:'<path d="M7 3h10M7 21h10M8 3c0 5 8 6 8 9s-8 4-8 9M16 3c0 5-8 6-8 9s8 4 8 9"/>',
 glass:'<path d="M8 3h8c0 5-3 6-3 9s3 4 3 9H8c0-5 3-6 3-9S8 8 8 3zM5 21h14"/>',
 salt:'<path d="M8 10h8l-1 11H9zM9 10a3 3 0 0 1 6 0M11 6h.5M13 5h.5M12 3h.5"/>',
 fridge:'<path d="M6 3h12v18H6zM6 10h12M9 6v2M9 13v3"/>',
 battery:'<path d="M5 7h12v10H5zM17 10h2v4h-2M8 12h4M10 10v4"/>',
 power:'<path d="M12 3v8M7 6a7 7 0 1 0 10 0"/>',
 shout:'<path d="M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',
 knife:'<path d="M3 20 14 9l3 3L6 21zM14 9l6-6"/>',
 bread:'<path d="M4 12a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v1h-1v6H5v-6H4z"/>',
 cheese:'<path d="M3 18l9-9 9 4v5H3zM8 15h.5M14 15h.5M17 16h.5"/>',
 tomato:'<circle cx="12" cy="13" r="7"/><path d="M9 5l3 3 3-3M12 8V5"/>',
 eat:'<path d="M5 10c2 6 12 6 14 0zM8 10v2M12 10v3M16 10v2"/>',
 wake:'<circle cx="12" cy="13" r="7"/><path d="M12 10v3l2 2M4 5l3-2M20 5l-3-2"/>',
 sock:'<path d="M9 3h6v9l3 3a3 3 0 0 1-4 4l-6-5a2 2 0 0 1-1-2V3z"/>',
 shoe:'<path d="M3 17v-6l5 1 3 3 7 1a3 3 0 0 1 3 3H3zM3 17v2h18"/>',
 shirt:'<path d="M8 4 3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0z"/>',
 brush:'<path d="M3 21 14 10M13 4l7 7-3 3-7-7z"/>',
 paste:'<path d="M3 9h11l5 3-5 3H3zM19 12h2M7 9v6"/>',
 rinse:'<path d="M7 7h10l-1 13H8zM10 3c0 1 1 2 2 2s2-1 2-2"/>',
 cmd:'<path d="M4 12h12M12 7l5 5-5 5M20 5v14"/>',
 hand:'<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 10V4a1.5 1.5 0 0 1 3 0v6M14 10V6a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-1a5 5 0 0 1-4-2l-3-4a1.5 1.5 0 0 1 2.4-1.8L8 15"/>',
 wheel:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M12 4v6M12 14v6M4 12h6M14 12h6"/>',
 nut:'<path d="M7 4h10l5 8-5 8H7l-5-8z"/><circle cx="12" cy="12" r="3"/>',
 ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',
 tri:'<path d="M12 4 21 20H3zM12 10v4"/>',
 wide:'<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>',
 weight:'<path d="M6 9h12l2 11H4zM9 9a3 3 0 0 1 6 0"/>',
 fan:'<circle cx="12" cy="12" r="2"/><path d="M12 10c-1-4 0-7 3-7s2 5-1 8M14 12c4-1 7 0 7 3s-5 2-8-1M12 14c1 4 0 7-3 7s-2-5 1-8M10 12c-4 1-7 0-7-3s5-2 8 1"/>',
 plant:'<path d="M12 21v-8M12 13c0-4-3-6-7-6 0 4 3 6 7 6zM12 11c0-4 3-6 7-6 0 4-3 6-7 6zM7 21h10"/>',
 signal:'<path d="M3 12h4l2-5 3 10 2-5h7"/>',
 brain:'<path d="M10 4a3 3 0 0 0-4 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 4 3zM14 4a3 3 0 0 1 4 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-4 3z"/>',
 thermo:'<path d="M10 4a2 2 0 0 1 4 0v10a4 4 0 1 1-4 0zM12 9v7"/>',
 remote:'<path d="M8 2h8v20H8zM12 6v.5M10 10h4M10 13h4"/>',
 tv:'<path d="M3 6h18v12H3zM8 21h8M9 2l3 3 3-3"/>',
 wire:'<path d="M3 18c4 0 4-12 9-12s5 12 9 12"/>',
 ir:'<path d="M5 9a10 10 0 0 1 14 0M8 12a6 6 0 0 1 8 0M11 15a2 2 0 0 1 2 0"/>',
 magnify:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1"/>',
 motor:'<rect x="3" y="7" width="12" height="10" rx="2"/><path d="M15 12h6M8 10v4"/>',
 led:'<path d="M8 14V9a4 4 0 0 1 8 0v5zM6 14h12M10 14v6M14 14v4"/>',
 res:'<path d="M2 12h4l2-4 3 8 3-8 3 8 2-4h3"/>',
 plus:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/>',
 minus:'<circle cx="12" cy="12" r="8"/><path d="M8 12h8"/>',
 pump:'<path d="M5 20V9h6v11zM11 12h5a3 3 0 0 1 3 3v2M19 17c0 1.5-1 2.5-1 3.5a1 1 0 0 0 2 0c0-1-1-2-1-3.5M8 9V5"/>'
};
function cIcon(n){
  if(CIC[n])return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CIC[n]}</svg>`;
  if(typeof IF==='object'&&IF[n]&&typeof fi==='function')return fi(n,22);
  if(typeof IS==='object'&&IS[n]&&typeof ic==='function')return ic(n,22);
  return typeof ic==='function'?ic('play',22):''}
/* Sahne içinde ikon: (x,y) merkez */
const icAt=(n,x,y,sz,col)=>cIcon(n).replace(/<svg ([^>]*?)width="22" height="22"/,`<svg $1x="${x-sz/2}" y="${y-sz/2}" width="${sz}" height="${sz}" style="color:${col}"`);

/* Kıvılcım robotu: (x,y) tekerleklerin altı. o.eyes: on|off|boot|zzz|x; o.pil: true|'ters'; o.on (güç ışığı); o.arm:'wave'; o.load; o.m: smile|sad|o|flat */
function kvBot(x,y,k,o){o=o||{};const e=o.eyes||'on';
  const eye=cx=>e==='off'||e==='zzz'?`<path d="M${cx-6} -63H${cx+6}" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`
    :e==='x'?`<path d="M${cx-5} -69L${cx+5} -59M${cx+5} -69L${cx-5} -59" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`
    :e==='boot'?`<circle class="xk-pulse" cx="${cx}" cy="-64" r="5" fill="#EFE6B0" stroke="${C.ink}" stroke-width="1.5"/>`
    :`<circle cx="${cx}" cy="-64" r="10" fill="${C.yellow}" opacity=".4"/><circle cx="${cx}" cy="-64" r="6.5" fill="${C.gold}" stroke="${C.ink}" stroke-width="1.5"/><circle cx="${cx-2}" cy="-66" r="2" fill="#fff"/>`;
  const ant=e==='on'?'#7CCB6A':e==='boot'?C.ember:'#8C8577';
  let s=`<g transform="translate(${x} ${y}) scale(${k})">`;
  s+=`<circle cx="-13" cy="-8" r="8" fill="${C.ink}"/><circle cx="13" cy="-8" r="8" fill="${C.ink}"/><circle cx="-13" cy="-8" r="3" fill="${C.steel}"/><circle cx="13" cy="-8" r="3" fill="${C.steel}"/>`;
  s+=`<rect x="-29" y="-38" width="9" height="21" rx="4.5" fill="${C.steel}" stroke="${C.ink}" stroke-width="2"/>`;
  s+=o.arm==='wave'?`<g class="xk-hi" style="transform-origin:24px -36px"><rect x="20" y="-60" width="9" height="24" rx="4.5" fill="${C.steel}" stroke="${C.ink}" stroke-width="2"/><circle cx="24.5" cy="-62" r="5" fill="${C.steelD}" stroke="${C.ink}" stroke-width="2"/></g>`
    :`<rect x="20" y="-38" width="9" height="21" rx="4.5" fill="${C.steel}" stroke="${C.ink}" stroke-width="2"/>`;
  s+=`<rect x="-20" y="-41" width="40" height="31" rx="6" fill="${C.steel}" stroke="${C.ink}" stroke-width="2.5"/>`;
  s+=`<rect x="-16" y="-37" width="13" height="23" rx="2" fill="#4A4A40" stroke="${C.ink}" stroke-width="1.5"/><path d="M-9.5 -40.5v-3M-11 -42h3" stroke="${C.gold}" stroke-width="1.4"/>`;
  if(o.pil){const tr=o.pil==='ters';s+=`<rect x="-14.5" y="-35" width="10" height="19" rx="2" fill="${C.ember}" stroke="${C.ink}" stroke-width="1.2"/><rect x="-14.5" y="-29" width="10" height="5" fill="${C.ink}" opacity=".35"/><rect x="-12" y="${tr?-16:-37}" width="5" height="2.5" rx="1" fill="${C.steelD}"/>${gt(-9.5,tr?-19:-30,'+',{s:8,c:C.cream})}`}
  s+=`<circle cx="9" cy="-26" r="7" fill="${o.on?'#6DBE5A':'#A9493A'}" stroke="${C.ink}" stroke-width="2"/><path d="M9 -31v4M5.8 -28.5a4.3 4.3 0 1 0 6.4 0" fill="none" stroke="${C.cream}" stroke-width="1.6" stroke-linecap="round"/>`;
  if(o.on)s+=`<circle class="xk-glow" cx="9" cy="-26" r="10" fill="#9BE08A" opacity=".35" style="transform-origin:9px -26px"/>`;
  s+=`<path d="M0 -80V-90" stroke="${C.ink}" stroke-width="3"/><circle cx="0" cy="-93" r="4.5" fill="${ant}" stroke="${C.ink}" stroke-width="1.5"/>`;
  s+=`<rect x="-25" y="-81" width="50" height="41" rx="11" fill="${e==='on'||e==='boot'?C.olive:'#46523A'}" stroke="${C.ink}" stroke-width="3"/>${eye(-10)}${eye(10)}`;
  if(o.load)s+=`<rect x="-13" y="-54" width="26" height="7" rx="3.5" fill="#2F3A28" stroke="${C.ink}" stroke-width="1"/><rect class="xk-ld" x="-11.5" y="-52.5" width="23" height="4" rx="2" fill="${C.gold}" style="transform-origin:-11.5px -50px"/>`;
  else if(o.m==='o')s+=`<ellipse cx="0" cy="-50" rx="4" ry="4.5" fill="${C.ink}"/>`;
  else s+=`<path d="${o.m==='sad'?'M-8 -47q8 -6 16 0':o.m==='flat'?'M-7 -50H7':'M-9 -52q9 7 18 0'}" fill="none" stroke="${C.cream}" stroke-width="3" stroke-linecap="round"/>`;
  if(e==='zzz')s+=`<g transform="translate(26 -96)">${zz(0,0)}</g>`;
  return s+'</g>'}

/* ---------- Sahneler ---------- */
const CSAHNE={};
/* ÇAY: iki katlı çaydanlık (altta su, üstte cam demlik), ince belli bardak */
function caydanlik(x,y,tilt){/* (x,y) dip ortası */
  return `<g ${tilt?`transform="rotate(25 ${x+34} ${y})"`:''}><path d="M${x-34} ${y-40}C${x-54} ${y-40} ${x-54} ${y-12} ${x-34} ${y-12}" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><path d="M${x+33} ${y-14}Q${x+46} ${y-18} ${x+52} ${y-44}L${x+57} ${y-43}Q${x+54} ${y-12} ${x+35} ${y-4}Z" fill="${C.steel}" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x-34} ${y}C${x-40} ${y-10} ${x-40} ${y-44} ${x-28} ${y-52}H${x+28}C${x+40} ${y-44} ${x+40} ${y-10} ${x+34} ${y}Z" fill="${C.steel}" stroke="${C.ink}" stroke-width="2.5"/><path d="M${x-24} ${y-44}C${x-30} ${y-34} ${x-30} ${y-16} ${x-26} ${y-8}" stroke="#fff" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/><rect x="${x-26}" y="${y-57}" width="52" height="6" rx="3" fill="${C.steelD}" stroke="${C.ink}" stroke-width="2"/></g>`}
function demlikS(x,y,rot,cn){/* cn: {lv:'bot'|'float'|null, su:null|'hot'|'cold'|'brew'|'dark', bos} */
  const id='cnd'+(++cnSeq),body=`M${x-22} ${y}C${x-27} ${y-8} ${x-27} ${y-30} ${x-16} ${y-36}H${x+16}C${x+27} ${y-30} ${x+27} ${y-8} ${x+22} ${y}Z`;
  let s=`<g ${rot?`transform="rotate(${rot} ${x} ${y})"`:''}><clipPath id="${id}"><path d="${body}"/></clipPath>`;
  s+=`<path d="M${x-22} ${y-28}C${x-38} ${y-28} ${x-38} ${y-6} ${x-21} ${y-6}" fill="none" stroke="${C.rust}" stroke-width="4.5" stroke-linecap="round"/>`;
  s+=`<path d="M${x+21} ${y-8}Q${x+30} ${y-14} ${x+33} ${y-31}L${x+38} ${y-30}Q${x+36} ${y-9} ${x+23} ${y-1}Z" fill="#E4F0F3" stroke="#5E8C98" stroke-width="2.2" stroke-linejoin="round"/>`;
  s+=`<path d="${body}" fill="#E8F3F6"/><g clip-path="url(#${id})">`;
  const lvl=y-27;
  if(cn.su){const base=cn.su==='cold'?'#BFE3F2':cn.su==='dark'?'#7A2A14':'#E2F1F4';
    s+=`<rect x="${x-30}" y="${lvl}" width="60" height="30" fill="${base}"/>`;
    if(cn.su==='brew')s+=`<rect class="xk-fd" x="${x-30}" y="${lvl}" width="60" height="30" fill="#7A2A14" style="animation-duration:.85s"/>`;
    s+=`<path d="M${x-30} ${lvl}H${x+30}" stroke="#fff" stroke-width="2" opacity=".6"/>`}
  if(cn.lv){const yy=cn.lv==='float'?lvl+2:y-5;s+=[-12,-5,3,10,-8,7].map((d,i)=>`<ellipse cx="${x+d}" cy="${yy-(i>3?3:0)}" rx="3.6" ry="1.8" fill="${cn.su==='dark'||cn.su==='brew'?'#3A1A0C':'#4E5B2A'}" transform="rotate(${i*31} ${x+d} ${yy})"/>`).join('')}
  s+=`</g><path d="${body}" fill="none" stroke="#5E8C98" stroke-width="2.5"/><path d="M${x-14} ${y-30}C${x-19} ${y-22} ${x-19} ${y-12} ${x-16} ${y-6}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`;
  s+=`<rect x="${x-15}" y="${y-42}" width="30" height="7" rx="3" fill="${C.terra}" stroke="${C.ink}" stroke-width="2"/><circle cx="${x}" cy="${y-46}" r="3.5" fill="${C.terra}" stroke="${C.ink}" stroke-width="2"/></g>`;
  return s}
function bardak(x,y,su){/* (x,y) tabak üstü; su: null|'tavsan'|'acik'|'sicak'|'tuzlu'|'buz' */
  const id='cnb'+(++cnSeq),p=`M${x-12} ${y-42}C${x-12} ${y-30} ${x-6} ${y-26} ${x-6} ${y-20}C${x-6} ${y-14} ${x-12} ${y-8} ${x-10} ${y}H${x+10}C${x+12} ${y-8} ${x+6} ${y-14} ${x+6} ${y-20}C${x+6} ${y-26} ${x+12} ${y-30} ${x+12} ${y-42}Z`;
  const col={tavsan:'#B4361C',acik:'#E8C46E',sicak:'#E3F2F5',tuzlu:'#B4361C',buz:'#C9584A'}[su];
  let s=`<ellipse cx="${x}" cy="${y+2}" rx="22" ry="4.5" fill="${C.red}" stroke="${C.ink}" stroke-width="2"/><clipPath id="${id}"><path d="${p}"/></clipPath><path d="${p}" fill="#F3FAFB" opacity=".85"/>`;
  if(col)s+=`<g clip-path="url(#${id})"><rect class="xk-fd" x="${x-14}" y="${y-36}" width="28" height="38" fill="${col}" style="animation-duration:.5s"/><path d="M${x-14} ${y-36}H${x+14}" stroke="#fff" stroke-width="1.5" opacity=".5"/></g>`;
  if(su==='tuzlu')s+=[[-4,-30],[3,-26],[-1,-20],[4,-14]].map(([a,b])=>`<rect x="${x+a}" y="${y+b}" width="2.5" height="2.5" fill="#fff"/>`).join('');
  s+=`<path d="${p}" fill="none" stroke="${C.ink}" stroke-width="2"/><path d="M${x-8} ${y-38}C${x-8} ${y-32} ${x-4} ${y-28} ${x-3} ${y-24}" stroke="#fff" stroke-width="2" fill="none" opacity=".9" stroke-linecap="round"/>`;
  if(su==='tavsan'||su==='sicak'||su==='acik')s+=steam(x,y-48,2);
  return s}
CSAHNE.cay={H:222,ad:'Antakya usulü çay',
 adim:{kaynat:{t:'Suyu kaynat',i:'flame',ses:'boil'},
  demlik:{t:'Çayı demliğe koy',i:'leaf',ses:'pick'},
  dok:{t:'Kaynar suyu demliğe dök',i:'pour',ses:'pour',ihtiyac:{kaynat:'soguk'}},
  bekle:{t:'Demlenmesini bekle',i:'hourglass',ses:'clock',kos:h=>!h('dok')?(h('demlik')?'kuruBekle':'bosBekle'):!h('demlik')?'suBekle':null},
  doldur:{t:'Bardağa doldur',i:'glass',ses:'pour',kos:h=>!h('dok')?(h('demlik')?'kuruBardak':'bosBardak'):!h('demlik')?'sicakSu':!h('bekle')?'acik':null},
  tuz:{t:'Çaya tuz at',i:'salt',hep:'tuz'},
  buzdolabi:{t:'Bardağı buzdolabına koy',i:'fridge',hep:'buzdolabi'},
  buz:{t:'Çaya buz at',i:'snow',hep:'buz'}},
 hata:{soguk:{m:'Suyu kaynatmadan döktüm. Soğuk suda yapraklar yüzüyor, çay hiç demlenmiyor! Önce suyu kaynatmalıydık.',mood:'think'},
  bosBekle:{m:'Boş demliği bekledim, bekledim... Anka uyuyakaldı! Demlikte ne çay var ne su.',mood:'sleep'},
  kuruBekle:{m:'Kuru yaprakları bekledim ama demlikte su yok! Çay susuz demlenmez. Önce kaynar suyu dökmeliydik.',mood:'sleep'},
  suBekle:{m:'Demlikte yalnızca sıcak su var. Bekledim ama renk hiç değişmedi: çay koymayı unuttuk!',mood:'think'},
  bosBardak:{m:'Demlik bomboş, bardağa tek damla akmadı! Demliğe önce çay ve kaynar su gerekiyordu.',mood:'wow'},
  kuruBardak:{m:'Demlikte kuru yaprak var ama su yok. Bardağa tek damla akmadı!',mood:'wow'},
  sicakSu:{m:'Anka bir yudum aldı: "Bu çay değil, düpedüz sıcak su!" Demliğe çay koymayı unuttuk.',mood:'wow'},
  acik:{m:'Çay demlenmeden doldurdum: rengi su gibi açık! Anka yüzünü buruşturdu. Demlenmesini beklemeliydik.',mood:'sad'},
  tuz:{m:'Çaya tuz attım! Anka bir yudum aldı: "Iyy, deniz suyu gibi!" Tuz bu tarifte yok.',mood:'wow'},
  buzdolabi:{m:'Bardak buzdolabına girdi, çay buz kesti! Brr! Antakya usulü çay sıcacık içilir.',mood:'sad'},
  buz:{m:'Çaya buz attım: çay soğudu, Anka titredi! Bu adım tarifte yok.',mood:'sad'}},
 son:'Tavşan kanı çay hazır! Anka mis gibi çayını yudumluyor. Program tam dediğin gibi çalıştı!',
 erken:e=>`Program bitti ama çay daha hazır değil! Eksik adım: «${e}».`,
 draw(st){const h=st.has,c=st.cur,f=st.fail;
  const fire=h('kaynat')||c==='kaynat',lv=h('demlik')||c==='demlik',su=h('dok')||c==='dok',brew=c==='bekle'&&!f,dark=h('bekle');
  let s=`<rect width="${W}" height="172" fill="#F3E7CF"/>`;
  for(let i=0;i<24;i++)s+=`<rect x="${i*15+2}" y="16" width="11" height="11" rx="2" fill="${['#D9822B','#4B5A3A','#A3461F','#EBC27A','#3E6E8E'][(i*7)%5]}" opacity=".55"/>`;
  s+=`<rect y="170" width="${W}" height="52" fill="#C9A47A"/><rect y="168" width="${W}" height="5" fill="#B08657"/>`;
  s+=`<rect x="28" y="150" width="104" height="22" rx="4" fill="#4A4A40" stroke="${C.ink}" stroke-width="2"/><circle cx="46" cy="162" r="4" fill="${C.steel}"/><circle cx="114" cy="162" r="4" fill="${C.steel}"/><path d="M46 145H114M58 140V150M102 140V150" stroke="${C.ink}" stroke-width="3"/>`;
  if(fire)s+=[52,66,94,108].map((fx,i)=>`<g class="xk-fl" style="transform-origin:${fx}px 150px;animation-delay:${i*.08}s"><path d="M${fx} 150C${fx-6} 145 ${fx-3} 139 ${fx} 133C${fx+3} 139 ${fx+6} 145 ${fx} 150Z" fill="#4D8FE0"/><path d="M${fx} 150C${fx-3} 147 ${fx-1} 143 ${fx} 140C${fx+1} 143 ${fx+3} 147 ${fx} 150Z" fill="${C.yellow}"/></g>`).join('');
  const tilt=c==='dok';
  s+=caydanlik(80,140,tilt);
  if(fire&&!tilt)s+=steam(133,90,2)+(c==='kaynat'?bub(150,62,'fokur fokur!',{s:11,tx:136}):'');
  const cn={lv:lv?(f==='soguk'?'float':'bot'):null,su:su?(f==='soguk'?'cold':dark?'dark':brew?'brew':'hot'):null};
  let dx=80,dy=84,rot=0;
  if(c==='dok'){dx=196;dy=170}else if(c==='doldur'){dx=224;dy=112;rot=38}
  s+=demlikS(dx,dy,rot,cn);
  if(c==='demlik')s+=`<g class="xk-fall" style="--fy:-26px;--fr:0deg"><path d="M96 26L66 34" stroke="${C.steelD}" stroke-width="4" stroke-linecap="round"/><ellipse cx="66" cy="35" rx="9" ry="4" fill="#4E5B2A" stroke="${C.ink}" stroke-width="1.5"/></g>`;
  if(c==='dok'){const strm='M152 109Q178 102 192 130';s+=f==='soguk'?`<path d="${strm}" fill="none" stroke="#9FD3EA" stroke-width="5" stroke-linecap="round"/>`:`<path d="${strm}" fill="none" stroke="#D5EDF3" stroke-width="6" stroke-linecap="round"/><path class="xk-flow" d="${strm}" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 7" stroke-linecap="round"/>`+steam(196,118,2);
    if(f==='soguk')s+=bub(196,92,'Yapraklar yüzüyor!',{s:12})+`<g class="xk-pulse">${gt(232,140,'?',{s:20,c:C.blue})}${gt(162,150,'?',{s:16,c:C.blue})}</g>`}
  if(brew||f==='bosBekle'||f==='kuruBekle'||f==='suBekle')s+=hourglass(144,60);
  if(su&&!f&&c!=='dok'&&c!=='doldur')s+=steam(80,38,2);
  /* bardak */
  let gl=null;if(h('doldur')||c==='doldur')gl=f==='acik'?'acik':f==='sicakSu'?'sicak':f==='bosBardak'||f==='kuruBardak'?null:'tavsan';
  if(f==='tuz'&&gl)gl='tuzlu';if(f==='buz'&&gl)gl='buz';
  if(c==='doldur'){s+=f==='bosBardak'||f==='kuruBardak'?`<circle class="xk-drp" cx="271" cy="114" r="3" fill="#9FD3EA"/>`:`<path d="M271 111V132" stroke="${gl==='acik'?'#E8C46E':gl==='sicak'?'#CFE8EE':'#B4361C'}" stroke-width="4" stroke-linecap="round"/>`}
  if(f==='buzdolabi'){s+=`<rect x="226" y="44" width="76" height="126" rx="6" fill="#F7FBFC" stroke="${C.ink}" stroke-width="2.5"/><rect x="232" y="52" width="64" height="112" rx="3" fill="#D6ECF3"/><path d="M232 96H296M232 130H296" stroke="#A9CFDB" stroke-width="3"/><path d="M302 48L332 58V160L302 168Z" fill="#EDF5F7" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>`+bardak(264,128,'tavsan').replace(/<path class="xk-smoke"[^>]*>/g,'')+flake(246,64,6)+flake(284,70,5)+flake(252,112,4)+flake(290,116,5)}
  else s+=bardak(270,170,gl);
  if(f==='buz')s+=`<rect x="262" y="132" width="8" height="8" rx="2" fill="#E8F6FA" stroke="#8CC3D6" transform="rotate(15 266 136)"/><rect x="271" y="138" width="7" height="7" rx="2" fill="#E8F6FA" stroke="#8CC3D6"/>`+flake(250,108,6)+flake(292,100,5);
  if(f==='tuz')s+=`<g transform="rotate(160 270 96)"><rect x="262" y="84" width="16" height="24" rx="4" fill="#fff" stroke="${C.ink}" stroke-width="2"/><rect x="262" y="84" width="16" height="7" rx="3" fill="${C.steel}" stroke="${C.ink}" stroke-width="2"/></g>${gt(270,104,'TUZ',{s:8})}`+[0,1,2,3].map(i=>`<rect class="xk-drp" x="${266+(i%2)*6}" y="${112+i*3}" width="3" height="3" fill="#fff" stroke="#999" stroke-width=".6" style="animation-delay:${i*.2}s"/>`).join('');
  /* Anka */
  const mood=st.win?'love':f?(CSAHNE.cay.hata[f]||{}).mood||'sad':c==='bekle'?'think':'happy';
  const shiver=f==='buzdolabi'||f==='buz';
  s+=ankaS(330,172,62,mood,{cls:shiver?'xk-sh':''});
  if(f==='bosBekle'||f==='kuruBekle')s+=zz(318,92);
  const cap={sicakSu:'Bu çay değil!',acik:'Su gibi!',bosBardak:'Bardak boş!',kuruBardak:'Bardak boş!',tuz:'Iyy, tuzlu!',buzdolabi:'Brr! Buz gibi!',buz:'Brr!',suBekle:'Renk yok!'}[f];
  if(cap)s+=bub(356,104,cap,{a:'r',tx:326});
  if(st.win)s+=bub(356,104,'Tavşan kanı!',{a:'r',tx:326,c:C.terra})+stars([[246,96,8],[300,64,6],[226,140,6],[348,40,7]]);
  return s}};

/* KIVILCIM'I UYANDIR */
CSAHNE.kivilcim={H:208,ad:'Kıvılcım\'ı uyandır',
 adim:{pil:{t:'Pili yuvasına tak',i:'battery',ses:'click'},
  guc:{t:'Güç düğmesine bas',i:'power',ses:'click',ihtiyac:{pil:'pilsiz'}},
  bekle:{t:'Gözlerin yanmasını bekle',i:'eye',ses:'boot',ihtiyac:{guc:'bekleKapali'}},
  komut:{t:'İlk komutu ver: İleri git',i:'cmd',ses:'chirp',ihtiyac:{guc:'zzz',bekle:'acilmadi'}},
  ters:{t:'Pili ters tak',i:'battery',hep:'tersPil'},
  bagir:{t:'Kulağına "UYAN!" diye bağır',i:'shout',hep:'bagir'},
  salla:{t:'Robotu sarsarak salla',i:'reset',hep:'salla'}},
 hata:{pilsiz:{m:'Düğmeye bastım: tık! Ama hiçbir şey olmadı. Pil yok ki! Önce pili takmalıydık.',mood:'think'},
  bekleKapali:{m:'Bekledim, bekledim... Örümcek ağ kurdu ama gözler yanmadı! Robot açılmadan gözler yanmaz.',mood:'sleep'},
  zzz:{m:'Kıvılcım kapalı, horul horul uyuyor: Zzz! Komutu duymadı. Önce onu açmalıydık.',mood:'sad'},
  acilmadi:{m:'Kıvılcım daha açılıyordu, gözleri yanmamıştı. Komutu kaçırdı! Hazır olmasını beklemeliydik.',mood:'think'},
  tersPil:{m:'Pili ters taktım: artı ile eksi yer değiştirdi! Kıvılcım çalışmadı, bir de çıtırtı çıktı. Pilin + ucu yuvadaki + işaretine gelmeli.',mood:'wow'},
  bagir:{m:'"UYAN!" diye bağırdım ama Kıvılcım\'ın kulağı yok! Kapalı robot ses duymaz; onu güç düğmesi açar.',mood:'wow'},
  salla:{m:'Robotu salladım: vida tıngırdadı, Kıvılcım hâlâ kapalı! Robotlar sallanarak değil, düğmeyle açılır.',mood:'sad'}},
 son:'Kıvılcım gözlerini açtı, el salladı ve yürümeye başladı! Programın tam dediğin gibi çalıştı.',
 erken:e=>`Program bitti ama Kıvılcım hâlâ yürümüyor! Eksik adım: «${e}».`,
 draw(st){const h=st.has,c=st.cur,f=st.fail;
  const pil=h('pil')||c==='pil',on=pil&&(h('guc')||c==='guc'&&!f),ready=on&&(h('bekle')),booting=on&&!ready;
  let s=`<rect width="${W}" height="178" fill="#EFE3CB"/>`;
  for(let r=0;r<4;r++)for(let k=0;k<9;k++)s+=`<circle cx="${140+k*24}" cy="${22+r*20}" r="2" fill="#D3C19C"/>`;
  s+=`<path d="M300 34l14 14M296 38a7 7 0 1 1 8-8" stroke="${C.steelD}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M248 30v26M240 30h16" stroke="${C.rust}" stroke-width="5" stroke-linecap="round"/>`;
  s+=`<rect y="176" width="${W}" height="32" fill="#C9A47A"/><rect y="174" width="${W}" height="5" fill="#B08657"/>`;
  if(!pil&&f!=='tersPil')s+=`<g transform="translate(306 168)"><rect x="-17" y="-6" width="32" height="13" rx="3" fill="${C.ember}" stroke="${C.ink}" stroke-width="2"/><rect x="15" y="-2.5" width="4" height="6" rx="1" fill="${C.steelD}"/>${gt(0,4,'+  −',{s:9,c:C.cream})}</g>${gt(306,152,'pil',{s:11,c:MUT})}`;
  let eyes=f==='tersPil'?'x':!on?(c==='komut'&&f==='zzz'?'zzz':'off'):ready?'on':'boot';
  if(c==='bekle'&&!f)eyes='boot';
  const bot=kvBot(196,178,1.25,{eyes,pil:f==='tersPil'?'ters':pil,on,load:(booting||c==='bekle'&&!f)&&eyes==='boot',arm:st.win?'wave':null,m:f==='tersPil'?'o':f?'flat':null});
  if(st.win)s+=`<g class="xk-walk" style="--wx:56px">${bot}${bub(196,52,'Merhaba!',{s:13,c:C.olive})}</g>`+[0,1,2].map(i=>`<path d="M${150-i*6} ${150+i*8}h-${16+i*4}" stroke="${C.steelD}" stroke-width="3" stroke-linecap="round" class="xk-pulse"/>`).join('');
  else s+=`<g class="${f==='salla'?'xk-sh':''}" style="transform-origin:196px 178px">${bot}</g>`;
  if(c==='pil'&&!f)s+=bub(170,86,'tık!',{s:12,tx:180});
  if(c==='guc')s+=bub(232,120,'TIK!',{s:12,tx:212})+(f==='pilsiz'?bub(196,46,'...',{s:14}):'');
  if(c==='bekle'&&!f)s+=hourglass(262,86);
  if(f==='bekleKapali')s+=hourglass(262,86)+`<path d="M166 58L196 74M166 58L176 88M166 58H190M174 63q6 6 1 12M180 61q4 9 -2 14" stroke="#9A9283" stroke-width="1.2" fill="none"/><circle cx="182" cy="80" r="2.5" fill="${C.ink}"/>`+zz(78,70);
  if(f==='acilmadi')s+=bub(250,64,'Yükleniyor...',{s:11,tx:226});
  if(f==='tersPil')s+=spark(176,140)+smoke(168,128,'#9C9384');
  if(f==='salla')s+=`<g class="xk-pulse">${gt(242,120,'tıngır',{s:12,c:C.terra})}${gt(150,104,'mıngır',{s:12,c:C.terra})}</g>`;
  if(f==='bagir')s+=[0,1,2].map(i=>`<path class="xk-wave" d="M${104+i*12} 104q10 16 0 32" fill="none" stroke="${C.ember}" stroke-width="3" stroke-linecap="round" style="transform-origin:96px 120px;animation-delay:${i*.2}s"/>`).join('')+bub(196,46,'...',{s:14});
  const mood=st.win?'cheer':f?(CSAHNE.kivilcim.hata[f]||{}).mood||'sad':c==='komut'||c==='bagir'?'wow':'happy';
  s+=ankaS(62,178,74,mood);
  if(c==='komut')s+=bub(66,92,'İleri git!',{s:13,a:'l',tx:72})+(!f?bub(250,58,'Tamam!',{s:12,tx:226,c:C.olive}):f==='zzz'?'':'');
  if(c==='bagir')s+=bub(60,92,'UYAN!',{s:15,a:'l',tx:70,c:C.red});
  if(st.win)s+=stars([[112,40,7],[300,60,8],[330,120,6],[24,60,6]]);
  return s}};

/* SANDVİÇ */
CSAHNE.sandvic={H:200,ad:'Sandviç',
 adim:{kes:{t:'Ekmeği ikiye kes',i:'knife',ses:'whoosh'},
  peynir:{t:'Arasına peynir koy',i:'cheese',ses:'thud',ihtiyac:{kes:'kayarP'},engel:{kapat:'ustuneP'}},
  domates:{t:'Arasına domates koy',i:'tomato',ses:'thud',ihtiyac:{kes:'kayarD'},engel:{kapat:'ustuneD'}},
  kapat:{t:'Ekmeği kapat',i:'bread',ses:'thud',ihtiyac:{kes:'kapatButun'}},
  ye:{t:'Sandviçi ye',i:'eat',ses:'crunch',kos:h=>!h('kes')?'butun':!h('peynir')&&!h('domates')?'bosEkmek':!h('peynir')?'peynirYok':!h('domates')?'domatesYok':!h('kapat')?'dusur':null},
  yika:{t:'Ekmeği suyla yıka',i:'drop',hep:'yika'}},
 hata:{kayarP:{m:'Ekmeği kesmeden peyniri koydum: peynir somunun üstünden kayıp yere düştü! Önce ekmeği ikiye kesmeliydik.',mood:'wow'},
  kayarD:{m:'Kesilmemiş ekmeğin üstüne domates koydum: dilimler yuvarlanıp yere düştü! Önce ekmeği kesmeliydik.',mood:'wow'},
  ustuneP:{m:'Ekmek kapalıydı, peyniri en üste koydum. Sandviç değil, kule oldu! Önce içine koyup sonra kapatmalıydık.',mood:'think'},
  ustuneD:{m:'Ekmek kapalıydı, domatesi en üste koydum. Sandviç değil, kule oldu! Önce içine koyup sonra kapatmalıydık.',mood:'think'},
  kapatButun:{m:'Ekmek kesilmemişti, neyi kapatayım? Somun zaten kapalı! Önce ikiye kesmeliydik.',mood:'think'},
  butun:{m:'Koca somunu bütün ısırdım, ağzım doldu ama içinde hiçbir şey yok!',mood:'eat'},
  bosEkmek:{m:'Ağız dolusu kuru ekmek! Arası bomboş. Önce peynir ve domates koymalıydık.',mood:'eat'},
  peynirYok:{m:'Anka bir ısırık aldı: "Peynir nerede?" Peyniri koymayı unuttuk!',mood:'think'},
  domatesYok:{m:'Anka bir ısırık aldı: "Domates nerede?" Domatesi koymayı unuttuk!',mood:'think'},
  dusur:{m:'Ekmeği kapatmadan kaldırdım: peynir de domates de yere döküldü! Önce ekmeği kapatmalıydık.',mood:'sad'},
  yika:{m:'Ekmeği suyla yıkadım: hamur gibi oldu, şıp şıp damlıyor! Ekmek yıkanmaz.',mood:'sad'}},
 son:'Mis gibi sandviç! Anka afiyetle yedi. Program tam dediğin gibi çalıştı!',
 erken:e=>`Program bitti ama sandviç yenmedi! Eksik adım: «${e}».`,
 draw(st){const h=st.has,c=st.cur,f=st.fail;
  const cut=h('kes')||c==='kes',pey=h('peynir')||c==='peynir'&&!f,dom=h('domates')||c==='domates'&&!f,kap=h('kapat')||c==='kapat'&&!f,eaten=(h('ye')||c==='ye')&&!f||f==='bosEkmek'||f==='peynirYok'||f==='domatesYok'||f==='butun';
  let s=`<rect width="${W}" height="164" fill="#F3E7CF"/><rect y="162" width="${W}" height="38" fill="#C9A47A"/><rect y="160" width="${W}" height="5" fill="#B08657"/>`;
  s+=`<rect x="60" y="22" width="70" height="56" rx="4" fill="#BFE0F0" stroke="${C.ink}" stroke-width="2.5"/><path d="M95 22V78M60 50H130" stroke="${C.ink}" stroke-width="2"/>`;
  s+=`<rect x="84" y="152" width="176" height="10" rx="4" fill="#B97A45" stroke="${C.ink}" stroke-width="2"/><rect x="258" y="154" width="30" height="6" rx="3" fill="#8E5A2B"/>`;
  const X0=110,X1=230,crust='#C98A3F',crumb='#F2D9A6';
  const loaf=`<path d="M${X0} 152C${X0} 108 ${X1} 108 ${X1} 152Z" fill="${crust}" stroke="${C.ink}" stroke-width="2.5"/><path d="M140 126l10 -8M166 120l10 -6M192 122l10 -6" stroke="#E7B872" stroke-width="3" stroke-linecap="round"/>`;
  const bottom=`<path d="M${X0+2} 152Q${X0} 152 ${X0} 147V140H${X1}V147Q${X1} 152 ${X1-2} 152Z" fill="${crust}" stroke="${C.ink}" stroke-width="2.5"/><rect x="${X0+1}" y="137" width="${X1-X0-2}" height="5" fill="${crumb}"/>`;
  const topH=y=>`<path d="M${X0} ${y}C${X0} ${y-30} ${X1} ${y-30} ${X1} ${y}Z" fill="${crust}" stroke="${C.ink}" stroke-width="2.5"/><rect x="${X0+1}" y="${y-3}" width="${X1-X0-2}" height="4" fill="${crumb}"/><path d="M140 ${y-16}l10 -6M168 ${y-19}l10 -5M194 ${y-16}l10 -5" stroke="#E7B872" stroke-width="3" stroke-linecap="round"/>`;
  const cheese=(y,cls,st2)=>`<g class="${cls||''}" style="${st2||''}"><path d="M${X0-4} ${y+8}L${X1+4} ${y+8}L${X1-2} ${y}L${X0+2} ${y}Z" fill="#F2C94C" stroke="${C.ink}" stroke-width="2" stroke-linejoin="round"/><path d="M${X1+4} ${y+8}l-4 7l-6 -7Z" fill="#F2C94C" stroke="${C.ink}" stroke-width="1.5"/><circle cx="140" cy="${y+4}" r="2" fill="#D9A92E"/><circle cx="190" cy="${y+4}" r="2.5" fill="#D9A92E"/></g>`;
  const tom=(y,cls,st2)=>`<g class="${cls||''}" style="${st2||''}">${[136,170,204].map(x=>`<ellipse cx="${x}" cy="${y}" rx="17" ry="4.5" fill="#D9483B" stroke="${C.ink}" stroke-width="1.8"/><path d="M${x-8} ${y}h3M${x+5} ${y}h3" stroke="#F6D36B" stroke-width="1.6"/>`).join('')}</g>`;
  let sw='';
  if(!cut)sw+=loaf;
  else{sw+=bottom;
    if(pey)sw+=cheese(132,c==='peynir'?'xk-fall':'',c==='peynir'?'--fy:-36px;--fr:0deg':'');
    if(dom)sw+=tom(pey?128:135,c==='domates'?'xk-fall':'',c==='domates'?'--fy:-36px;--fr:0deg':'');
    const ty=pey&&dom?124:pey||dom?130:138;
    if(kap&&f!=='dusur')sw+=`<g class="${c==='kapat'?'xk-fall':''}" style="--fy:-30px;--fr:0deg">${topH(ty)}</g>`;
    else sw+=`<g transform="rotate(-28 ${X0} ${ty})">${topH(ty)}</g>`;
    if(f==='ustuneP')sw+=cheese(ty-36,'xk-wb','transform-origin:170px 96px');
    if(f==='ustuneD')sw+=tom(ty-30,'xk-wb','transform-origin:170px 96px')}
  if(eaten)sw+=`<circle cx="${X1+2}" cy="${cut?(kap?112:136):118}" r="17" fill="#F3E7CF"/><circle cx="${X1-14}" cy="${cut?(kap?102:128):108}" r="9" fill="#F3E7CF"/>`;
  if(f==='yika')sw=`<g class="xk-sh" style="transform-origin:170px 140px">${sw}</g>`+[0,1,2,3].map(i=>`<circle class="xk-drp" cx="${130+i*24}" cy="${150}" r="3" fill="#7FB3D5" style="animation-delay:${i*.2}s"/>`).join('')+`<path d="M150 70q8 -10 16 0q8 -10 16 0" stroke="#7FB3D5" stroke-width="3" fill="none"/>`;
  s+=sw;
  if(c==='kes'){s+=`<g class="xk-br" style="animation-iteration-count:4"><path d="M120 139H236" stroke="${C.steel}" stroke-width="5" stroke-linecap="round"/><path d="M118 139H236" stroke="#fff" stroke-width="1.5" opacity=".7"/><rect x="236" y="134" width="40" height="10" rx="4" fill="#5A3A22" stroke="${C.ink}" stroke-width="2"/></g>`+bub(250,112,'şak şak!',{s:11})}
  if(f==='kayarP')s+=`<g transform="translate(44 46) rotate(7 170 132)">${cheese(132,'xk-fall','--fx:-50px;--fy:-56px;--fr:-28deg')}</g>`+bub(300,150,'Kaydı!',{s:12,tx:290});
  if(f==='kayarD')s+=`<g class="xk-fall" style="--fx:-70px;--fy:-50px;--fr:-200deg">${[0,1,2].map(i=>`<circle cx="${262+i*26}" cy="${182-i%2*2}" r="10" fill="#D9483B" stroke="${C.ink}" stroke-width="1.8"/><circle cx="${262+i*26}" cy="${182-i%2*2}" r="5" fill="#F08A7E"/>`).join('')}</g>`+bub(280,160,'Yuvarlandı!',{s:12});
  if(f==='dusur')s+=`<g class="xk-fall" style="--fy:-50px;--fr:20deg">${cheese(178,'','').replace('<g class=""','<g transform="rotate(6 170 182)"')}${tom(190,'','')}</g>`;
  const mood=st.win||c==='ye'&&!f?'eat':f?(CSAHNE.sandvic.hata[f]||{}).mood||'sad':'happy';
  s+=ankaS(320,168,64,mood);
  const cap={ustuneP:'Kule oldu!',ustuneD:'Kule oldu!',kapatButun:'Neyi kapatayım?',butun:'Ağzım doldu!',bosEkmek:'Kupkuru!',peynirYok:'Peynir nerede?',domatesYok:'Domates nerede?',dusur:'Hepsi düştü!',yika:'Şıp şıp!'}[f];
  if(cap)s+=bub(356,100,cap,{a:'r',tx:318});
  if(st.win)s+=bub(356,100,'Nefis!',{a:'r',tx:318,c:C.terra})+stars([[100,96,7],[250,80,8],[40,120,6]])+[0,1,2].map(i=>`<circle cx="${236+i*9}" cy="${158+i%2*3}" r="2" fill="${crust}"/>`).join('');
  return s}};

/* OKULA HAZIRLAN: aksesuarlar Anka'nın kendi koordinatlarında (gövde 16..124, ayaklar 57 ve 83'te, y≈147) */
const AK={
 cap:`<path d="M36 42Q66 16 104 36L132 12L112 44Z" fill="#BFD9EA" stroke="#2F2E24" stroke-width="3" stroke-linejoin="round"/><path d="M56 30L64 40M80 26L86 38M100 32L104 40" stroke="#7FA8C9" stroke-width="4"/><circle cx="133" cy="11" r="7" fill="#fff" stroke="#2F2E24" stroke-width="2.5"/>`,
 pij:`<path d="M24 96C34 86 106 86 116 96L120 128C100 142 40 142 20 128Z" fill="#BFD9EA" stroke="#2F2E24" stroke-width="3"/><path d="M38 90V136M54 88V140M70 88V141M86 88V140M102 90V136" stroke="#8DB3D2" stroke-width="5"/><circle cx="70" cy="104" r="3" fill="#fff" stroke="#2F2E24" stroke-width="1.5"/><circle cx="70" cy="118" r="3" fill="#fff" stroke="#2F2E24" stroke-width="1.5"/>`,
 uni:`<path d="M24 96C34 86 106 86 116 96L120 128C100 142 40 142 20 128Z" fill="#2E4A6B" stroke="#2F2E24" stroke-width="3"/><path d="M56 89L70 106L84 89Z" fill="#fff" stroke="#2F2E24" stroke-width="2.5" stroke-linejoin="round"/><path d="M70 106L66 124L70 130L74 124Z" fill="#B23A2A" stroke="#2F2E24" stroke-width="2"/><rect x="88" y="108" width="14" height="12" rx="3" fill="#EBC27A" stroke="#2F2E24" stroke-width="1.5"/>`,
 sock:`<rect x="50" y="125" width="14" height="20" rx="5" fill="#fff" stroke="#2F2E24" stroke-width="2.5"/><rect x="76" y="125" width="14" height="20" rx="5" fill="#fff" stroke="#2F2E24" stroke-width="2.5"/><path d="M50 131H64M76 131H90" stroke="#B23A2A" stroke-width="3"/>`,
 shoe:`<path d="M44 146V139Q44 135 49 135H60Q66 135 68 141L70 146Z" fill="#B23A2A" stroke="#2F2E24" stroke-width="2.5" stroke-linejoin="round"/><path d="M72 146V139Q72 135 77 135H88Q94 135 96 141L98 146Z" fill="#B23A2A" stroke="#2F2E24" stroke-width="2.5" stroke-linejoin="round"/><path d="M44 146H70M72 146H98" stroke="#fff" stroke-width="3"/>`,
 sockOver:`<path d="M42 122H62V136Q72 138 72 146V151H40Z" fill="#fff" stroke="#2F2E24" stroke-width="2.5" stroke-linejoin="round"/><path d="M74 122H94V136Q104 138 104 146V151H72Z" fill="#fff" stroke="#2F2E24" stroke-width="2.5" stroke-linejoin="round"/><path d="M42 128H62M74 128H94" stroke="#B23A2A" stroke-width="3"/><path d="M48 151v-6M56 151v-6M80 151v-6M88 151v-6" stroke="#B23A2A" stroke-width="2"/>`,
 mud:`<ellipse cx="57" cy="143" rx="9" ry="4" fill="#7A5530"/><ellipse cx="83" cy="141" rx="8" ry="5" fill="#7A5530"/><circle cx="62" cy="132" r="3" fill="#7A5530"/><circle cx="80" cy="134" r="2.5" fill="#7A5530"/>`,
 bag:`<path d="M44 62L104 104" stroke="#6F3420" stroke-width="6" stroke-linecap="round"/><rect x="104" y="72" width="32" height="44" rx="9" fill="#D9822B" stroke="#2F2E24" stroke-width="3"/><path d="M104 88H136" stroke="#2F2E24" stroke-width="2.5"/><rect x="114" y="94" width="12" height="9" rx="2" fill="#EBC27A" stroke="#2F2E24" stroke-width="1.5"/>`,
 hat:{corap:`<rect x="56" y="-6" width="16" height="30" rx="6" fill="#fff" stroke="#2F2E24" stroke-width="2.5" transform="rotate(-24 64 10)"/><path d="M58 2l14 -6" stroke="#B23A2A" stroke-width="3"/>`,
  ayakkabi:`<path d="M44 30V20Q44 14 52 14H70Q82 14 86 24L90 30Z" fill="#B23A2A" stroke="#2F2E24" stroke-width="3" stroke-linejoin="round"/><path d="M44 30H90" stroke="#fff" stroke-width="3.5"/>`,
  canta:`<rect x="48" y="-4" width="40" height="34" rx="9" fill="#D9822B" stroke="#2F2E24" stroke-width="3"/><path d="M48 10H88" stroke="#2F2E24" stroke-width="2.5"/>`,
  giyin:`<path d="M34 34C44 10 96 10 106 34L110 20Q70 -6 30 20Z" fill="#2E4A6B" stroke="#2F2E24" stroke-width="3"/><path d="M60 14L70 24L80 14" fill="#fff" stroke="#2F2E24" stroke-width="2"/>`}
};
CSAHNE.giyin={H:212,ad:'Okula hazırlan',
 adim:{uyan:{t:'Uyan',i:'wake',ses:'bell'},
  giyin:{t:'Okul kıyafetini giy',i:'shirt',ses:'whoosh',ihtiyac:{uyan:'uyurgezer'}},
  corap:{t:'Çoraplarını giy',i:'sock',ses:'whoosh',ihtiyac:{uyan:'uyurgezer'},engel:{ayakkabi:'corapUstte'}},
  ayakkabi:{t:'Ayakkabılarını giy',i:'shoe',ses:'thud',ihtiyac:{uyan:'uyurgezer'}},
  canta:{t:'Çantanı al',i:'bag',ses:'pick',ihtiyac:{uyan:'uyurgezer'}},
  git:{t:'Okula git',i:'school',ses:'whoosh',kos:h=>!h('uyan')?'uyurYurur':!h('giyin')?'pijama':!h('ayakkabi')?'yalinayak':!h('corap')?'corapsiz':!h('canta')?'cantasiz':null},
  tv:{t:'Çizgi film izle',i:'tv',hep:'tv'}},
 hata:{uyurgezer:{m:st=>`Anka daha uyurken «${st.T}» adımını yapmaya çalıştı: uyurgezer oldu, Zzz! Önce uyanmalıydı.`,mood:'sleep'},
  corapUstte:{m:'Anka çoraplarını ayakkabının ÜSTÜNE giydi! Çok komik ama böyle yürünmez. Önce çorap, sonra ayakkabı.',mood:'wow'},
  uyurYurur:{m:'Anka uyurken yola çıktı: uyurgezer Anka direğe tosladı, bonk! Önce uyanmalıydı.',mood:'sleep'},
  pijama:{m:'Anka okula pijamayla gitti! Bütün sınıf kıkır kıkır güldü. Önce okul kıyafetini giymeliydi.',mood:'wow'},
  yalinayak:{m:'Anka okula ayakkabısız gitti; çorapları çamur oldu! Önce ayakkabılarını giymeliydi.',mood:'sad'},
  corapsiz:{m:'Anka çorapsız ayakkabı giydi; yolda ayakları vurdu, "Ah, ah!" Önce çoraplarını giymeliydi.',mood:'sad'},
  cantasiz:{m:'Anka okula vardı ama çantası evde kaldı! Ne kalem var ne defter. Çantasını almalıydı.',mood:'sad'},
  tv:{m:'Anka çizgi filme daldı, zaman uçup gitti! Okula hazırlanırken bu adım yok.',mood:'love'}},
 son:'Anka zamanında okulda! Zil çaldı, gün başladı. Program tam dediğin gibi çalıştı!',
 erken:e=>`Program bitti ama Anka daha hazır değil! Eksik adım: «${e}».`,
 draw(st){const h=st.has,c=st.cur,f=st.fail;
  const up=h('uyan')||c==='uyan',gy=h('giyin')||c==='giyin'&&!f,cr=h('corap')||c==='corap'&&!f,ayk=h('ayakkabi')||c==='ayakkabi'&&!f,ct=h('canta')||c==='canta'&&!f;
  const atSchool=(c==='git'||st.win)&&f!=='uyurYurur';
  let s=`<rect width="${W}" height="174" fill="#F3E7CF"/><rect y="172" width="${W}" height="40" fill="#D9C29A"/><rect y="170" width="${W}" height="4" fill="#B79E73"/>`;
  s+=`<rect x="20" y="20" width="64" height="58" rx="4" fill="#BFE0F0" stroke="${C.ink}" stroke-width="2.5"/><circle cx="66" cy="38" r="9" fill="${C.yellow}"/><path d="M52 20V78M20 49H84" stroke="${C.ink}" stroke-width="2"/>`;
  s+=`<rect x="8" y="150" width="128" height="22" rx="4" fill="#8E5A2B" stroke="${C.ink}" stroke-width="2"/><rect x="8" y="124" width="12" height="48" rx="3" fill="#8E5A2B" stroke="${C.ink}" stroke-width="2"/><rect x="18" y="138" width="114" height="14" rx="5" fill="#fff" stroke="${C.ink}" stroke-width="2"/><rect x="22" y="128" width="30" height="12" rx="6" fill="#F7DDA6" stroke="${C.ink}" stroke-width="2"/>`;
  s+=`<rect x="146" y="146" width="26" height="26" rx="3" fill="#C08F5A" stroke="${C.ink}" stroke-width="2"/><g class="${c==='uyan'?'xk-ring':''}" style="transform-origin:159px 132px"><circle cx="159" cy="134" r="10" fill="#fff" stroke="${C.ink}" stroke-width="2"/><path d="M159 128v6l4 2" stroke="${C.ink}" stroke-width="1.8" fill="none"/><circle cx="151" cy="125" r="3.5" fill="${C.red}"/><circle cx="167" cy="125" r="3.5" fill="${C.red}"/></g>`;
  if(c==='uyan')s+=bub(160,112,'Dırrrn!',{s:11});
  /* okul */
  s+=`<rect x="284" y="96" width="70" height="76" fill="#E8C48A" stroke="${C.ink}" stroke-width="2.5"/><path d="M278 98L319 70L360 98Z" fill="${C.terra}" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/><path d="M319 70V48" stroke="${C.ink}" stroke-width="2"/><path d="M319 48h16l-4 5 4 5h-16" fill="${C.red}"/><rect x="306" y="140" width="22" height="32" fill="${C.olive}" stroke="${C.ink}" stroke-width="2"/>${gt(319,118,'OKUL',{s:12})}`;
  if(f==='pijama')s+=`<rect x="290" y="124" width="14" height="12" fill="#BFE0F0" stroke="${C.ink}" stroke-width="1.5"/><rect x="334" y="124" width="14" height="12" fill="#BFE0F0" stroke="${C.ink}" stroke-width="1.5"/><circle cx="297" cy="132" r="4" fill="#F2C9A0"/><circle cx="341" cy="132" r="4" fill="#F2C9A0"/>`+bub(330,92,'Ha ha ha!',{s:11});
  if(st.win)s+=[1,-1].map(sg=>`<path class="xk-wave" d="M${319+sg*16} 126q${sg*6} 7 0 14" fill="none" stroke="${C.ember}" stroke-width="2.5" style="transform-origin:319px 134px"/>`).join('');
  if(f==='uyurYurur')s+=`<path d="M262 172V92" stroke="${C.steelD}" stroke-width="6"/><circle cx="262" cy="90" r="8" fill="${C.gold}" stroke="${C.ink}" stroke-width="2"/>`;
  /* Anka nerede, ne giyiyor */
  let ax=180,ay=172,sz=74;const inBed=!up&&c!=='uyan'&&f!=='uyurgezer'&&f!=='uyurYurur';if(inBed){ax=78;ay=150;sz=66}
  if(atSchool){ax=250;ay=172}
  if(f==='uyurYurur'){ax=240;ay=172}
  const asleep=!up||f==='uyurgezer'||f==='uyurYurur';
  let add='';
  add+=gy?AK.uni:AK.pij;
  if(f==='corapUstte')add+=AK.shoe+AK.sockOver;
  else{if(cr)add+=AK.sock;if(ayk)add+=AK.shoe;if(f==='yalinayak')add+=AK.mud}
  if(ct)add+=AK.bag;
  if(!gy)add+=AK.cap;
  if(f==='uyurgezer'&&AK.hat[st.failAt])add+=`<g class="xk-wb" style="transform-origin:70px 20px">${AK.hat[st.failAt]}</g>`;
  const mood=asleep?'sleep':st.win?'cheer':f?(CSAHNE.giyin.hata[f]||{}).mood||'sad':c==='uyan'?'wave':'happy';
  const mv=c==='git'&&!RM()?`--dx:${180-ax}px;--dy:0px`:'';
  const a=ankaS(ax,ay,sz,mood,{acc:null,add,cls:(mv?'xk-mv ':'')+(f==='uyurgezer'||f==='uyurYurur'?'xk-wb':''),st:mv});
  s+=inBed?a+`<path d="M38 122Q86 112 134 122V156H38Z" fill="#7FA8C9" stroke="${C.ink}" stroke-width="2"/><path d="M44 134Q86 126 128 134" stroke="#BFD9EA" stroke-width="3" fill="none"/>`+zz(108,84):a;
  if(f==='uyurgezer'||f==='uyurYurur')s+=zz(ax+22,ay-86);
  if(f==='uyurYurur')s+=star4(258,104,10,C.yellow)+bub(296,74,'Bonk!',{s:12,tx:266});
  if(f==='tv')s+=`<rect x="196" y="40" width="70" height="50" rx="6" fill="${C.ink}"/><rect x="202" y="46" width="58" height="38" rx="3" fill="#7FC4E8"/><circle cx="231" cy="66" r="9" fill="${C.ember}"/><circle cx="228" cy="63" r="2" fill="${C.ink}"/><circle cx="235" cy="63" r="2" fill="${C.ink}"/><path d="M218 90L210 100M244 90L252 100" stroke="${C.ink}" stroke-width="3"/>`;
  if(f==='cantasiz')s+=`<g transform="translate(96 118) scale(.6)">${AK.hat.canta}</g>`+gt(126,118,'?',{s:20,c:C.terra});
  const cap={corapUstte:'Hı?',pijama:'Eyvah!',yalinayak:'Çoraplarım!',corapsiz:'Ah, ayağım!',cantasiz:'Çantam evde!',tv:'Bir bölüm daha...'}[f];
  if(cap)s+=bub(ax-6,ay-80,cap,{s:12,tx:ax});
  if(st.win)s+=bub(ax-10,ay-80,'Günaydın okul!',{s:12,tx:ax,c:C.olive})+stars([[200,60,7],[150,40,6],[346,40,7]]);
  return s}};

/* DİŞ FIRÇALA: lavabo + çocuk yüzü */
CSAHNE.dis={H:210,ad:'Diş fırçalama',
 adim:{firca:{t:'Diş fırçasını al',i:'brush',ses:'pick'},
  macun:{t:'Üstüne macun sür',i:'paste',ses:'squish',ihtiyac:{firca:'macunElde'}},
  fircala:{t:'Dişlerini fırçala',i:'brush',ses:'brush',ihtiyac:{firca:'parmak',macun:'macunsuz'}},
  calkala:{t:'Ağzını çalkala',i:'rinse',ses:'splash',ihtiyac:{fircala:'erkenCalkala'}},
  macunye:{t:'Macunu ye',i:'eat',hep:'macunye'},
  sakla:{t:'Fırçayı ıslak ıslak çekmeceye at',i:'box',hep:'sakla'}},
 hata:{macunElde:{m:'Fırça yokken macunu sıktım: macun lavaboya ve elime aktı, yapış yapış! Önce fırçayı almalıydık.'},
  parmak:{m:'Fırçayı almadan fırçalamaya kalktım: parmağımla! Dişler hâlâ kirli. Önce fırçayı almalıydık.'},
  macunsuz:{m:'Macunsuz fırçaladım: hiç köpük yok, dişler tam temizlenmedi. Macun temizlemeye yardım eder ve dişi korur.'},
  erkenCalkala:{m:'Daha fırçalamadan ağzımı çalkaladım. Su tek başına lekeleri çıkarmaz! Önce fırçalamalıydık.'},
  macunye:{m:'Macunu yedim! Iyy, nane nane... Diş macunu yenmez; fırçaladıktan sonra tükürülür.'},
  sakla:{m:'Islak fırçayı kapalı çekmeceye attım: fırça kokmaya başladı, iyy! Fırça açıkta kurumalı. Bu adım burada yok.'}},
 son:'Pırıl pırıl dişler! Gülümseme parlıyor. Program tam dediğin gibi çalıştı!',
 erken:e=>`Program bitti ama dişler daha hazır değil! Eksik adım: «${e}».`,
 draw(st){const h=st.has,c=st.cur,f=st.fail;
  const fr=h('firca')||c==='firca',mc=h('macun')||c==='macun'&&!f,brushing=c==='fircala'&&!f,brushed=h('fircala'),rinse=c==='calkala'||f==='erkenCalkala',rinsed=h('calkala');
  const clean=brushed&&!f||st.win,foam=brushing||brushed&&!rinsed&&c!=='calkala';
  let s=`<rect width="${W}" height="176" fill="#E7F0EE"/>`;
  for(let x=0;x<W;x+=24)s+=`<path d="M${x} 0V176" stroke="#D2E2DE" stroke-width="1.5"/>`;for(let y=0;y<176;y+=24)s+=`<path d="M0 ${y}H${W}" stroke="#D2E2DE" stroke-width="1.5"/>`;
  s+=`<rect y="176" width="${W}" height="34" fill="#CBDCD8"/>`;
  s+=`<rect x="8" y="148" width="168" height="14" rx="4" fill="#fff" stroke="${C.ink}" stroke-width="2"/><path d="M30 162H154L146 196H38Z" fill="#fff" stroke="${C.ink}" stroke-width="2"/><path d="M96 148V128H118V134" fill="none" stroke="${C.steelD}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  s+=`<path d="M22 122H50L47 148H25Z" fill="#7FB3D5" stroke="${C.ink}" stroke-width="2"/>`;
  if(!fr)s+=`<path d="M38 124L46 84" stroke="#3AA6A0" stroke-width="6" stroke-linecap="round"/><rect x="42" y="72" width="8" height="14" rx="2" fill="#fff" stroke="${C.ink}" stroke-width="1.5" transform="rotate(11 46 79)"/>`;
  if(f!=='macunye')s+=`<g transform="translate(${c==='macun'?0:0} 0)"><path d="M120 140H158L166 146L158 152H120Z" fill="#fff" stroke="${C.ink}" stroke-width="2" stroke-linejoin="round"/><path d="M128 140V152" stroke="#3E6E8E" stroke-width="4"/><rect x="110" y="142" width="10" height="8" rx="2" fill="${C.red}" stroke="${C.ink}" stroke-width="1.5"/></g>`;
  if(f==='macunElde')s+=`<path d="M70 150q8 -10 16 -2q6 -8 14 0q4 -6 10 0" stroke="#7FD0CB" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M70 150q8 -10 16 -2q6 -8 14 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`+bub(84,124,'Yapış yapış!',{s:11});
  /* çocuk */
  const X=250,Y=96;
  s+=`<path d="M${X-36} 150C${X-30} 140 ${X+30} 140 ${X+36} 150L${X+70} 176H${X-70}Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="2.5"/><rect x="${X-10}" y="134" width="20" height="12" fill="#F2C9A0"/>`;
  s+=`<circle cx="${X-46}" cy="${Y}" r="9" fill="#F2C9A0" stroke="${C.ink}" stroke-width="2"/><circle cx="${X+46}" cy="${Y}" r="9" fill="#F2C9A0" stroke="${C.ink}" stroke-width="2"/><circle cx="${X}" cy="${Y}" r="46" fill="${f==='macunye'?'#D8D6A0':'#F2C9A0'}" stroke="${C.ink}" stroke-width="2.5"/>`;
  s+=`<path d="M${X-46} ${Y-6}C${X-50} ${Y-52} ${X+50} ${Y-52} ${X+46} ${Y-6}C${X+36} ${Y-28} ${X-10} ${Y-36} ${X-46} ${Y-6}Z" fill="#5A3A22" stroke="${C.ink}" stroke-width="2.5"/>`;
  const sq=f==='macunye'||f==='sakla';
  s+=sq?`<path d="M${X-24} ${Y-8}l8 4l-8 4M${X+24} ${Y-8}l-8 4l8 4" stroke="${C.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>`:`<circle cx="${X-17}" cy="${Y-4}" r="5" fill="${C.ink}"/><circle cx="${X+17}" cy="${Y-4}" r="5" fill="${C.ink}"/><circle cx="${X-15}" cy="${Y-6}" r="1.8" fill="#fff"/><circle cx="${X+19}" cy="${Y-6}" r="1.8" fill="#fff"/>`;
  s+=`<circle cx="${X-30}" cy="${Y+12}" r="7" fill="#E8776A" opacity=".45"/><circle cx="${X+30}" cy="${Y+12}" r="7" fill="#E8776A" opacity=".45"/>`;
  const mid='cnm'+(++cnSeq),mp=`M${X-26} ${Y+12}Q${X} ${Y+44} ${X+26} ${Y+12}Z`;
  s+=`<clipPath id="${mid}"><path d="${mp}"/></clipPath><path d="${mp}" fill="#7A2E2E" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/><g clip-path="url(#${mid})"><rect x="${X-28}" y="${Y+11}" width="56" height="9" fill="#fff"/>${[-18,-9,0,9,18].map(d=>`<path d="M${X+d+4.5} ${Y+12}V${Y+20}" stroke="#D8D2C2" stroke-width="1.2"/>`).join('')}<ellipse cx="${X}" cy="${Y+30}" rx="12" ry="6" fill="#E8776A"/>`;
  if(!clean)s+=[[-20,15],[-6,17],[7,14],[16,17],[-13,13]].map(([a,b])=>`<circle cx="${X+a}" cy="${Y+b}" r="2.6" fill="#C9A43A"/>`).join('');
  if(f==='macunye')s+=`<ellipse cx="${X}" cy="${Y+27}" rx="10" ry="5" fill="#7FD0CB"/>`;
  s+=`</g>`;
  if(foam)s+=[[-26,14,5],[-18,22,6],[-6,28,5],[8,28,6],[20,22,5],[27,14,4],[0,32,4]].map(([a,b,r],i)=>`<circle class="${brushing?'xk-pop':''}" cx="${X+a}" cy="${Y+b}" r="${r}" fill="#fff" stroke="#C9DCE0" stroke-width="1.2" style="transform-origin:${X+a}px ${Y+b}px;animation-delay:${i*.05}s"/>`).join('');
  /* fırça elde */
  const inHand=fr&&f!=='parmak'&&f!=='macunElde'&&!rinse&&!st.win&&f!=='sakla';
  if(inHand||f==='macunsuz'){const near=c==='fircala'||f==='macunsuz';const bx=near?X+18:X+66,by=near?Y+18:Y+30;
    s+=`<g class="${near?'xk-br':''}"><path d="M${bx+40} ${by+40}L${bx} ${by}" stroke="#3AA6A0" stroke-width="7" stroke-linecap="round"/><rect x="${bx-10}" y="${by-12}" width="9" height="16" rx="2" fill="#fff" stroke="${C.ink}" stroke-width="1.5" transform="rotate(-45 ${bx-5} ${by-4})"/>${mc&&f!=='macunsuz'&&!brushed&&c!=='fircala'?`<path d="M${bx-16} ${by-12}q6 -6 12 0q6 -6 10 2" stroke="#7FD0CB" stroke-width="5" fill="none" stroke-linecap="round"/>`:''}<circle cx="${bx+42}" cy="${by+42}" r="8" fill="#F2C9A0" stroke="${C.ink}" stroke-width="2"/></g>`}
  if(c==='macun'&&!f)s+=`<path d="M${X+40} ${Y+2}q-4 -14 8 -16" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  if(f==='parmak')s+=`<g class="xk-br"><rect x="${X+4}" y="${Y+14}" width="34" height="10" rx="5" fill="#F2C9A0" stroke="${C.ink}" stroke-width="2"/><circle cx="${X+44}" cy="${Y+22}" r="10" fill="#F2C9A0" stroke="${C.ink}" stroke-width="2"/></g>`;
  if(rinse||f==='erkenCalkala')s+=`<g transform="rotate(-30 ${X+40} ${Y+30})"><path d="M${X+30} ${Y+10}H${X+56}L${X+53} ${Y+40}H${X+33}Z" fill="#7FB3D5" stroke="${C.ink}" stroke-width="2"/></g>`+[0,1,2].map(i=>`<circle class="xk-drp" cx="${X-8+i*8}" cy="${Y+40}" r="3" fill="#9FD3EA" style="animation-delay:${i*.2}s"/>`).join('');
  if(f==='sakla')s+=`<rect x="20" y="182" width="60" height="22" rx="3" fill="#C08F5A" stroke="${C.ink}" stroke-width="2"/><path d="M44 192h12" stroke="${C.ink}" stroke-width="3"/>`+[0,1,2].map(i=>`<path class="xk-smoke" d="M${36+i*14} 180q-4 -6 0 -12q4 -6 0 -12" stroke="#9BB35A" stroke-width="3" fill="none" style="transform-origin:50px 180px;animation-delay:${i*.4}s"/>`).join('');
  const cap={parmak:'Parmakla mı?!',macunsuz:'Köpük yok!',erkenCalkala:'Hâlâ kirli!',macunye:'Iyy, nane!',sakla:'Kokuyor!'}[f];
  if(cap)s+=bub(X+26,Y-50,cap,{s:12,tx:X+20});
  if(st.win)s+=stars([[X-10,Y+16,7],[X+14,Y+16,6],[X-40,Y-50,8],[X+48,Y-44,7]])+bub(X+26,Y-50,'Pırıl pırıl!',{s:12,tx:X+20,c:C.olive});
  return s}};

/* GENEL: içerikten gelen adımlar; program bir yol üstünde ikonlu istasyonlar olarak dizilir, karakter istasyondan istasyona yürür.
   Ön koşul: doğru sıradaki ÖNCEKİ bütün adımlar. Hata metni adımın 'hata' alanından, yoksa «X» olmadan «Y» olmaz! */
const CNID=/^[\w-]{1,24}$/;
function akimSvg(x,y,o){o=o||{};/* küçük akım kıvılcımı: (x,y) alt uç */
  return `<g transform="translate(${x} ${y})"><circle class="xk-glow" cx="0" cy="-20" r="20" fill="${C.yellow}" opacity=".35" style="transform-origin:0 -20px"/><path d="M4 -44L-12 -18H-1L-6 0L13 -26H2L8 -44Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2.2" stroke-linejoin="round"/>${o.x?`<path d="M-4 -28l4 4M0 -28l-4 4M4 -30l4 4M8 -30l-4 4" stroke="${C.ink}" stroke-width="1.8"/>`:`<circle cx="-2" cy="-26" r="2" fill="${C.ink}"/><circle cx="5" cy="-28" r="2" fill="${C.ink}"/>`}</g>`}
function genelSahne(ex,steps,faz){
  const kim=['anka','kivilcim','akim'].includes(ex.kim)?ex.kim:'kivilcim';
  const adim={},T={};
  /* on: [önceki adımların sırası] verilirse ön koşul yalnızca onlardır (gerçekte sırası serbest adımlar için) */
  steps.forEach((p,k)=>{adim[p.id]={t:p.t,i:p.i||'play',onc:p.on?p.on.map(j=>steps[j]&&steps[j].id).filter(Boolean):steps.slice(0,k).map(q=>q.id),hata:p.hata,ses:'click'};T[p.id]=p.t});
  faz.forEach(p=>{adim[p.id]={t:p.t,i:p.i||'play',hep:'fazla',hata:p.hata};T[p.id]=p.t});
  const pos=(n,i)=>{/* n istasyon; i=-1 başlangıç, i=n bitiş */
    if(n<=4){const y=124,xs=k=>n<2?185:70+k*(230/(n-1));return i<0?[24,y]:i>=n?[338,y]:[xs(i),y]}
    const a=Math.ceil(n/2),b=n-a,sp=234/(a-1);
    if(i<0)return [22,84];if(i>=n)return [26,164];
    return i<a?[66+i*sp,84]:[300-(i-a)*sp,164]};
  const roadD=n=>{const p=[pos(n,-1)];for(let i=0;i<n;i++)p.push(pos(n,i));p.push(pos(n,n));
    if(n<=4)return 'M'+p.map(q=>q.join(' ')).join('L');
    let d='',a=Math.ceil(n/2);p.forEach((q,k)=>{if(k===0){d+=`M${q[0]} ${q[1]}`;return}
      const pr=p[k-1];if(pr[1]!==q[1])d+=`C${340} ${pr[1]} ${340} ${q[1]} ${q[0]} ${q[1]}`;else d+=`L${q[0]} ${q[1]}`});
    return d};
  const who=(x,y,mood,o)=>{o=o||{};
    if(kim==='anka')return ankaS(x,y,46,mood);
    if(kim==='akim')return akimSvg(x,y,{x:mood==='sad'});
    return kvBot(x,y,.44,{eyes:mood==='sad'?'x':'on',on:true,pil:true,arm:mood==='cheer'?'wave':null,m:mood==='sad'?'o':null})};
  return {H:206,ad:'Algoritma yolu',adim,genel:true,
   son:typeof ex.son==='string'&&ex.son.trim()?ex.son.trim():'Bütün adımlar doğru sırayla yapıldı. Program tam dediğin gibi çalıştı!',
   erken:e=>`Program bitti ama iş tamamlanmadı! Eksik adım: «${e}».`,
   msg(f,cx){const d=adim[f.id];if(d&&d.hata)return d.hata;
     return f.key==='fazla'?`«${cx.T}» bu işin adımı değil! Program şaşırdı, iş yarım kaldı.`:cx.need?`«${cx.need}» olmadan «${cx.T}» olmaz! Önce o adım gelmeli.`:`«${cx.T}» için daha erken!`},
   draw(st){const P=st.prog||[],n=P.length,idx=st.idx==null?-1:st.idx,f=st.fail;
    let s=`<rect width="${W}" height="206" fill="${BG}"/>`;
    for(let y=14;y<206;y+=24)for(let x=12;x<W;x+=24)s+=`<circle cx="${x}" cy="${y}" r="1.4" fill="#E2D5B8"/>`;
    const d=roadD(n);s+=`<path d="${d}" fill="none" stroke="#E3D3B0" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="7 8" stroke-linecap="round"/>`;
    const [sx,sy]=pos(n,-1),[fx,fy]=pos(n,n);
    s+=`<circle cx="${sx}" cy="${sy}" r="11" fill="${C.olive}" stroke="${C.ink}" stroke-width="2"/>${gt(sx,sy+26,'BAŞLA',{s:10,c:MUT})}`;
    s+=`<path d="M${fx} ${fy+10}V${fy-34}" stroke="${C.ink}" stroke-width="3"/><path class="xk-pulse" d="M${fx} ${fy-34}h22l-6 7 6 7h-22Z" fill="${C.red}" stroke="${C.ink}" stroke-width="1.5"/>${gt(fx,fy+26,'BİTİŞ',{s:10,c:MUT})}`;
    if(!n)s+=gt(180,60,'Program boş',{s:14,c:MUT})+gt(180,80,'Aşağıdan adım ekle',{s:12,c:MUT,w:700});
    P.forEach((id,i)=>{const [x,y]=pos(n,i),D=adim[id]||{};
      const state=f&&i===idx?'bad':i<idx||st.win||(i===idx&&st.ph==='rest')?'ok':i===idx?'now':'';
      const fill=state==='ok'?C.olive:state==='bad'?C.red:state==='now'?'#FCE3C2':'#fff',stroke=state==='ok'?C.olive:state==='bad'?C.garnet:state==='now'?C.ember:C.line,col=state==='ok'||state==='bad'?C.cream:C.terra;
      if(state==='now')s+=`<circle class="xk-pulse" cx="${x}" cy="${y}" r="26" fill="${C.ember}" opacity=".3"/>`;
      s+=`<g class="${state==='ok'&&i===idx?'xk-pop':''}" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="19" fill="${fill}" stroke="${stroke}" stroke-width="3"/>${icAt(D.i||'play',x,y,22,col)}</g>`;
      s+=`<circle cx="${x-15}" cy="${y+15}" r="9" fill="${C.ink}"/>${gt(x-15,y+19,String(i+1),{s:11,c:C.cream})}`;
      if(state==='ok')s+=`<circle cx="${x+15}" cy="${y+15}" r="8" fill="#fff" stroke="${C.olive}" stroke-width="2"/><path d="M${x+11} ${y+15}l3 3l5 -6" stroke="${C.olive}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
      if(state==='bad')s+=puf(x,y-4)+`<path d="M${x-7} ${y-7}l14 14M${x+7} ${y-7}l-14 14" stroke="${C.cream}" stroke-width="3.5" stroke-linecap="round"/>`});
    /* karakter */
    const at=st.win?n:idx,[cx,cy]=pos(n,at),base=cy-18;
    const mood=st.win?'cheer':f?'sad':'happy';
    let ch=who(cx,base,mood);
    if(st.mv&&!RM()){const [px,py]=pos(n,at-1);ch=`<g class="xk-mv" style="--dx:${(px-cx).toFixed(1)}px;--dy:${(py-cy).toFixed(1)}px">${ch}</g>`}
    if(st.win)ch=`<g class="xk-jmp">${ch}</g>`;
    s+=ch;
    if(f)s+=dizzy(cx,base-(kim==='anka'?48:kim==='akim'?50:46))+gt(cx+26,base-36,'?!',{s:18,c:C.red});
    if(st.win)s+=stars([[fx+30,fy-50,8],[fx-24,fy-56,7],[fx+6,fy-70,6],[180,30,7]]);
    return s}}}
function cnNorm(ex){
  if(CNN.has(ex))return CNN.get(ex);
  const idOf=x=>typeof x==='string'?x:x&&typeof x==='object'&&typeof x.id==='string'?x.id:null;
  const uniq=a=>a.filter((x,i)=>a.indexOf(x)===i);
  const S0=ex.sahne!=='genel'?CSAHNE[ex.sahne]:null;let N=null;
  if(S0){const req=uniq((ex.adimlar||[]).map(idOf).filter(id=>id&&S0.adim[id]));
    if(req.length>=2){const faz=uniq((ex.fazla||[]).map(idOf).filter(id=>id&&S0.adim[id]&&!req.includes(id))),T={};
      req.concat(faz).forEach(id=>T[id]=S0.adim[id].t);
      (ex.adimlar||[]).concat(ex.fazla||[]).forEach(x=>{if(x&&typeof x==='object'&&T[x.id]!=null&&typeof x.t==='string'&&x.t.trim())T[x.id]=x.t.trim().slice(0,120)});
      N={S:S0,req,faz,T}}}
  if(!N){const seen=new Set(),mk=(x,i,p)=>{const o=typeof x==='string'?{t:x}:x&&typeof x==='object'?x:null;if(!o||typeof o.t!=='string'||!o.t.trim())return null;
      let id=CNID.test(o.id||'')?o.id:p+i;while(seen.has(id))id+='_';seen.add(id);
      return {id,t:o.t.trim().slice(0,120),hata:typeof o.hata==='string'&&o.hata.trim()?o.hata.trim().slice(0,300):'',i:typeof o.i==='string'?o.i:'',on:Array.isArray(o.on)?o.on.filter(k=>Number.isInteger(k)&&k>=0&&k<i):null}};
    const st=(ex.adimlar||[]).map((x,i)=>mk(x,i,'a')).filter(Boolean),fz=(ex.fazla||[]).map((x,i)=>mk(x,i,'f')).filter(Boolean);
    const S=genelSahne(ex,st,fz),T={};st.concat(fz).forEach(p=>T[p.id]=p.t);
    N={S,req:st.map(p=>p.id),faz:fz.map(p=>p.id),T}}
  N.all=N.req.concat(N.faz);
  const hz=Array.isArray(ex.hazir)?uniq(ex.hazir.map(x=>{const id=idOf(x);if(id&&N.T[id]!=null)return id;return N.all.find(k=>N.T[k]===x)||null}).filter(Boolean)):[];
  N.haz=hz.length?hz:null;
  CNN.set(ex,N);return N}
/* Programı sessizce çalıştır: {ok, fail:{i,id,key,need,late}|null, done, miss} */
function cnSim(N,prog){
  const S=N.S,done=new Set(),inEx=new Set(N.all),h=id=>done.has(id)||!inEx.has(id);
  for(let i=0;i<prog.length;i++){const id=prog[i],d=S.adim[id];if(!d||!inEx.has(id))continue;
    let key=null,need=null,late=null;
    if(d.hep)key=d.hep;
    if(!key&&d.ihtiyac)for(const k in d.ihtiyac)if(inEx.has(k)&&!done.has(k)){key=d.ihtiyac[k];need=k;break}
    if(!key&&d.engel)for(const k in d.engel)if(inEx.has(k)&&done.has(k)){key=d.engel[k];late=k;break}
    if(!key&&d.kos)key=d.kos(h)||null;
    if(!key&&d.onc){const m=d.onc.filter(k=>!done.has(k));if(m.length){key='once';need=m[m.length-1]}}
    if(key){if(!need&&!late&&!d.hep){const ix=N.req.indexOf(id),m=(ix<0?N.req:N.req.slice(0,ix)).filter(k=>!done.has(k));need=m.length?m[m.length-1]:null}
      return {ok:false,fail:{i,id,key,need,late},done,miss:N.req.filter(k=>!done.has(k))}}
    done.add(id)}
  const miss=N.req.filter(k=>!done.has(k));
  return {ok:!miss.length,fail:null,done,miss}}
function cnMsg(N,f){const S=N.S,cx={T:N.T[f.id],need:f.need?N.T[f.need]:'',late:f.late?N.T[f.late]:''};
  if(S.msg)return S.msg(f,cx);const H=S.hata&&S.hata[f.key],m=H&&H.m;
  return typeof m==='function'?m(cx):m||`«${cx.T}» adımında bir sorun çıktı!`}
const CNS=new WeakMap(),CNN=new WeakMap();
const OOPS=['Eyvah!','Hoppala!','Aaa!','Hay aksi!','Olamaz!'];
EXT.canli={btn:'Çalıştır',hintFirst:true,
 hint(ex){const N=cnNorm(ex),st=CNS.get(ex),prog=st?st.prog():[],T=N.T;
  if(!N.req.length)return 'Adımları sırayla programa ekle.';
  if(!prog.length)return `İlk adım: «${T[N.req[0]]}».`;
  const fz=prog.find(id=>N.faz.includes(id));if(fz)return `«${T[fz]}» bu işe yaramaz. Onu programdan çıkar!`;
  const r=cnSim(N,prog);
  if(r.fail){const f=r.fail;return f.late?`«${T[f.id]}», «${T[f.late]}» adımından ÖNCE gelmeli.`:f.need?`Program «${T[f.id]}» adımında takılıyor. Ondan önce «${T[f.need]}» gelmeli.`:`Program «${T[f.id]}» adımında takılıyor. Onu yerinden oynat.`}
  if(r.miss.length)return `Buraya kadar iyi! Sıradaki adım: «${T[r.miss[0]]}».`;
  return 'Program doğru görünüyor. Çalıştır ve izle!'},
 build(ex,c){const {el,o}=c,N=cnNorm(ex),S=N.S,T=N.T;
  if(N.req.length<2){el.innerHTML=c.qHead(ex,c.top)+`<p class="xk-st warn">Bu alıştırmanın adımları eksik.</p>`;o.ready=()=>true;o.check=()=>({ok:true,tip:''});return}
  let prog=N.haz?N.haz.slice():[],running=false,demoDone=!N.haz;CNS.set(ex,{prog:()=>prog});
  const iconOf=id=>(S.adim[id]&&S.adim[id].i)||'play';
  el.innerHTML=c.qHead(ex,c.top)+`<div class="xk-w xk-cn">
   <div class="xk-stage"><div class="xk-sv"><svg viewBox="0 0 ${W} ${S.H}" role="img" aria-label="${esc(S.ad||'Sahne')}"></svg></div></div>
   <div class="xk-nar" role="status" aria-live="polite"><span class="xk-na"></span><div class="bubble"><b></b><span></span></div></div>
   <p class="xk-tl">Program${N.haz?' · hazır geldi, içinde bir hata var':''}</p>
   <ol class="xk-prog" aria-label="Program"></ol>
   <p class="xk-tl xk-pl">Adımlar · dokun, programın sonuna eklensin</p>
   <div class="xk-pal">${shuffle(N.all.slice()).map(id=>`<button class="xk-cc" type="button" data-id="${esc(id)}"><span class="xk-ci">${cIcon(iconOf(id))}</span><span>${esc(T[id])}</span></button>`).join('')}</div></div>`;
  const svg=$('.xk-sv>svg',el),stage=$('.xk-stage',el),P=$('.xk-prog',el),nr=$('.xk-nar',el);
  const draw=vs=>{svg.innerHTML=S.draw(vs)};
  const idle=()=>({has:()=>false,cur:null,fail:null,prog,idx:-1,ph:'rest',win:false});
  const nar=(mood,b,t,k,act)=>{nr.className='xk-nar'+(k?' '+k:'');$('.xk-na',nr).innerHTML=typeof anka==='function'?anka(mood,54,undefined,act||''):'';$('.bubble>b',nr).textContent=b;$('.bubble>span',nr).textContent=t};
  const locked=()=>running||o.done||!demoDone;
  const drawProg=keep=>{
   P.innerHTML=prog.length?prog.map((id,i)=>`<li class="xk-pr" data-id="${esc(id)}"><span class="xk-hd" aria-hidden="true">${i+1}</span><button class="xk-pt" type="button" data-rm="${i}" aria-label="${i+1}. adım: ${esc(T[id])}. Çıkarmak için dokun."><span class="xk-ci">${cIcon(iconOf(id))}</span><span class="xk-tx">${esc(T[id])}</span><span class="xk-x" aria-hidden="true">${ic('x',14)}</span></button><span class="xk-ud"><button type="button" data-up="${i}" aria-label="${esc(T[id])}: yukarı taşı" ${i?'':'disabled'}>${ic('arrowU',18)}</button><button type="button" data-dn="${i}" aria-label="${esc(T[id])}: aşağı taşı" ${i<prog.length-1?'':'disabled'}><span class="xk-dn">${ic('arrowU',18)}</span></button></span></li>`).join('')
     :`<li class="xk-emp">Program boş. Aşağıdaki adımlara sırayla dokun.</li>`;
   if(locked())$$('.xk-pr button',el).forEach(b=>b.disabled=true);
   $$('.xk-cc',el).forEach(b=>{b.disabled=prog.includes(b.dataset.id)||locked()});
   if(!keep)draw(idle());c.ch()};
  const edited=()=>{if(demoDone&&N.haz)nar('happy','Düzeltiyorsun!','Programı istediğin gibi düzenle, sonra yeniden Çalıştır.','');else if(!N.haz&&!prog.length)nar('happy','Hazırım!','Adımlara dokunup programı kur, sonra Çalıştır\'a bas. Ne yazarsan onu aynen yaparım!','')};
  el.addEventListener('click',e=>{if(locked())return;
   const cc=e.target.closest('.xk-cc'),rm=e.target.closest('[data-rm]'),up=e.target.closest('[data-up]'),dn=e.target.closest('[data-dn]');
   if(cc){const id=cc.dataset.id;if(prog.includes(id))return;prog.push(id);SND.click();snd('tap');drawProg();edited();
     const li=P.lastElementChild;if(li&&!RM()&&li.animate)li.animate([{transform:'translateY(10px) scale(.96)',opacity:.3},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.3,1.4,.5,1)'});return}
   if(rm){prog.splice(+rm.dataset.rm,1);snd('tap');drawProg();edited();return}
   const mv=(i,j)=>{if(j<0||j>=prog.length)return;[prog[i],prog[j]]=[prog[j],prog[i]];snd('tap');drawProg();edited();
     const b=$(`[data-${j<i?'up':'dn'}="${j}"]`,el)||$(`[data-rm="${j}"]`,el);if(b&&!b.disabled)b.focus();
     const li=$$('.xk-pr',el)[j];if(li&&!RM()&&li.animate)li.animate([{transform:`translateY(${(i-j)*100}%)`},{transform:'none'}],{duration:220,easing:'ease-out'})};
   if(up){mv(+up.dataset.up,+up.dataset.up-1);return}
   if(dn){mv(+dn.dataset.dn,+dn.dataset.dn+1);return}});
  /* sürükle-bırak ile yer değiştir (numaralı tutamaktan) */
  let dg=null;
  P.addEventListener('pointerdown',e=>{if(locked()||e.button>0||dg)return;const hd=e.target.closest('.xk-hd');if(!hd)return;const li=hd.closest('.xk-pr');
   dg={li,id:e.pointerId,y:e.clientY,on:false,snap:prog.slice()};try{hd.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
  P.addEventListener('pointermove',e=>{if(!dg||e.pointerId!==dg.id)return;if(!dg.on){if(Math.abs(e.clientY-dg.y)<6)return;dg.on=true;dg.li.classList.add('xk-drg');snd('pick')}
   const rows=$$('.xk-pr',P),k=rows.indexOf(dg.li),pv=rows[k-1],nx=rows[k+1];
   if(pv){const r=pv.getBoundingClientRect();if(e.clientY<r.top+r.height/2){P.insertBefore(dg.li,pv);snd('tick')}}
   if(nx){const r=nx.getBoundingClientRect();if(e.clientY>r.top+r.height/2){P.insertBefore(nx,dg.li);snd('tick')}}});
  const dEnd=(e,cancel)=>{if(!dg||e.pointerId!==dg.id)return;const was=dg.on,snap=dg.snap;dg.li.classList.remove('xk-drg');dg=null;if(!was)return;
   if(cancel){prog=snap;drawProg();return}
   prog=$$('.xk-pr',P).map(li=>li.dataset.id);snd('tap');drawProg();edited()};
  P.addEventListener('pointerup',e=>dEnd(e,false));P.addEventListener('pointercancel',e=>dEnd(e,true));
  const play=(id,f)=>{const k=S.adim[id]&&S.adim[id].ses;if(f&&S.adim[id].hep){snd('pick');return}if(k&&SND[k])SND[k]();else if(k)snd(k);else SND.click()};
  const run=async()=>{running=true;el.classList.add('xk-busy');$$('.xk-cc,.xk-pr button',el).forEach(b=>b.disabled=true);
   const r=cnSim(N,prog),rows=$$('.xk-pr',P),done=new Set();
   const vs={has:id=>done.has(id),cur:null,fail:null,failAt:null,prog:prog.slice(),idx:-1,ph:'rest',win:false,mv:false};
   try{stage.scrollIntoView({block:'nearest',behavior:RM()?'auto':'smooth'})}catch(_){}
   nar('think','Çalışıyor...','Programı adım adım çalıştırıyorum.','run');draw(vs);await sleep(320);
   const nRun=r.fail?r.fail.i+1:prog.length;
   for(let i=0;i<nRun;i++){if(!el.isConnected)return r;
    const id=prog[i],f=r.fail&&r.fail.i===i?r.fail:null;
    rows.forEach((x,k)=>x.classList.toggle('xk-on',k===i));
    Object.assign(vs,{cur:id,idx:i,ph:'act',fail:f?f.key:null,failAt:f?id:null,mv:true});draw(vs);play(id,f);
    nar('think',`${i+1}. adım`,T[id],'run');
    if(f){await sleep(420);if(rows[i])rows[i].classList.replace('xk-on','xk-err');
     SND.wah();const H=S.hata&&S.hata[f.key];nar((H&&H.mood)||'sad',OOPS[Math.floor(Math.random()*OOPS.length)],cnMsg(N,f),'bad','act-shake');
     if(!RM()){stage.classList.remove('xk-jolt');void stage.offsetWidth;stage.classList.add('xk-jolt')}
     await sleep(1150);return r}
    await sleep(470);done.add(id);if(rows[i])rows[i].classList.replace('xk-on','xk-okd');
    Object.assign(vs,{ph:'rest',cur:null,mv:false});draw(vs);await sleep(170)}
   if(r.ok){Object.assign(vs,{win:true,idx:prog.length,mv:!!S.genel});draw(vs);SND.yay();if(typeof confetti==='function')confetti();nar('cheer','Harika!',S.son,'ok','act-jump');await sleep(1350)}
   else{nar('think','Bitti mi?',S.erken(T[r.miss[0]]),'bad','act-shake');snd('thud');await sleep(1000)}
   return r};
  o.ready=()=>!running&&!o.done&&prog.length>0&&!(N.haz&&demoDone&&prog.join('|')===N.haz.join('|'));
  o.check=async()=>{
   if(!demoDone){const r=await run();running=false;demoDone=true;el.classList.remove('xk-busy');if(!el.isConnected)return {more:true};
    drawProg(true);
    const why=r.fail?cnMsg(N,r.fail)+' ':!r.ok&&r.miss.length?S.erken(T[r.miss[0]])+' ':'';
    nar('think','Hatayı gördün mü?',r.ok?'Bu program çalıştı. Yine de istersen değiştirip yeniden çalıştır.':why+'Şimdi programı düzelt: kartları ▲ ▼ ile taşı ya da dokunup çıkar, sonra yeniden Çalıştır!','');
    setTimeout(()=>c.ch(),0);return {more:true,btn:'Çalıştır'}}
   const r=await run();running=false;o.done=true;el.classList.remove('xk-busy');$$('.xk-cc,.xk-pr button',el).forEach(b=>b.disabled=true);
   return {ok:r.ok,ans:r.ok?'':'Doğru sıra: '+N.req.map((id,i)=>`${i+1}) ${T[id]}`).join('  '),tip:ex.tip}};
  if(N.haz)nar('think','Hata avı!','Bu program hazır geldi ama içinde bir hata var. Önce Çalıştır\'a bas ve ne olduğunu izle!','');
  else nar('happy','Hazırım!','Adımlara dokunup programı kur, sonra Çalıştır\'a bas. Ne yazarsan onu aynen yaparım!','');
  drawProg();
 }};

/* Testler için iç yardımcılar (denetim betikleri kullanır) */
Object.defineProperty(EXT,'_t',{value:{SND,dvSim,isLoad,MAT,SAHNE,hedefOf,CSAHNE,cnNorm,cnSim,cnMsg},enumerable:false});
})();
