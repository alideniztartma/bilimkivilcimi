/* #BilimKıvılcımı · Etkileşimli alıştırmalar: devre (canlı devre kur/onar), kaydir (kaydırıcılı deney sahneleri),
   ayir (kutulara ayır, sürükle-bırak), tahmin (önce tahmin et, sonra gör).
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
  balance(){syn(t=>{const b=seBus(.3);[79,84,88].forEach((m,i)=>seBell(seMidi(m),t+i*.07,.05,.5,b))});vib('ok')}
};
let tickT=0;const tickS=()=>{const n=performance.now();if(n-tickT>55){tickT=n;snd('tick')}};

/* ---------- Stil: yalnız bir kez eklenir. Önek xk- (mevcut sınıflarla çakışmaz) ---------- */
(function(){if(document.getElementById('xk-css'))return;const st=document.createElement('style');st.id='xk-css';st.textContent=`
.xk-w{display:grid;gap:12px;min-width:0}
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
/* tahmin */
.xk-tf{position:relative;margin:0;padding:12px;background:${BG};border:2px solid var(--line);border-radius:12px;display:grid;place-items:center;overflow:hidden}
.xk-fi{width:100%;display:grid;place-items:center}
.xk-tf svg{width:100%;max-width:520px;height:auto;display:block;overflow:visible}
.xk-tf .xk-q{position:absolute;right:10px;top:10px;min-width:44px;height:44px;padding:0 12px;display:grid;place-items:center;border-radius:22px;background:var(--terra);color:#FBF6EA;font:800 1rem/1 var(--body);box-shadow:0 3px 0 var(--rust)}
.xk-tf.xk-tense{animation:xkTense .8s ease-in both}
.xk-tf.xk-tense .xk-q{animation:xkBeat .2s ease-in-out infinite alternate}
.xk-tf.xk-tense::after{content:"";position:absolute;inset:0;background:radial-gradient(circle,transparent 30%,rgba(47,46,36,.45));animation:xkIn .8s ease both;pointer-events:none}
.xk-tf.xk-rev{animation:xkRev .7s cubic-bezier(.2,1.3,.4,1) both;border-color:var(--ember)}
.xk-tf.xk-rev::before{content:"";position:absolute;inset:0;background:#fff;opacity:0;animation:xkFlash .6s ease-out both;pointer-events:none;z-index:2}
.xk-tf .xk-gr{position:absolute;left:10px;top:10px;padding:6px 12px;border-radius:16px;background:var(--olive);color:#FBF6EA;font:800 .78rem/1 var(--body);letter-spacing:.1em;text-transform:uppercase}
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
  msg(v){const I=ledI(v);return I>30?['bad','Çok akım! LED dayanamadı ve yandı.']:I>20?['warn','Çok parlak: LED ısınıyor, ömrü kısalır.']:I>=5?['ok','LED güzel ve güvenle parlıyor.']:I>=3.75?['warn','LED sönük: akım az.']:['warn','LED çok sönük: direnç akımı çok azaltıyor.']},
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
  msg(v){return v>=5?['bad','Fazla gerilim! Lambanın teli dayanamadı ve koptu.']:v===4?['warn','Çok parlak! Lamba ısınıyor, ömrü kısalır.']:v===3?['ok','Tam 4,5 V: lamba tam parlaklıkta!']:v===2?['warn','Lamba sönük yanıyor: gerilim az.']:['warn','Gerilim çok az: lamba zar zor kızarıyor.']},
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
  read(v){const sp=100*20/v,tq=v/20;return [{l:'Çıkış hızı',v:nf(sp,0)+' tur/dk',p:sp/250,c:''},{l:'Güç (tork)',v:'× '+nf(tq,2),p:tq/3,c:''},{l:'Oran',v:'20 : '+v,p:v/60,c:''}]},
  msg(v){return v<20?['','Küçük çıkış dişlisi: hızlı döner ama gücü az.']:v===20?['','Eşit dişliler: hız da güç de aynı kalır.']:['','Büyük çıkış dişlisi: yavaş döner ama güçlüdür.']}},

 kaldirac:{min:1,max:8,step:1,bas:2,ad:'1 kg\'ın uzaklığı',fmt:v=>v+' birim',H:196,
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
  ip:'Fan, oda sıcaklığı eşiğe ulaşınca açılır. Oda gün içinde 20 °C ile 38 °C arasında değişiyor.',
  draw(v){const y=T=>150-(T-10)*3;
   let s=`<rect x="46" y="22" width="20" height="140" rx="10" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/><rect data-a="hg" x="51" y="90" width="10" height="80" fill="${C.red}"/><circle cx="56" cy="172" r="15" fill="${C.red}" stroke="${C.ink}" stroke-width="2.5"/>`;
   for(let T=10;T<=50;T+=10)s+=`<path d="M46 ${y(T)}H54" stroke="${C.ink}" stroke-width="1.5"/>`+gt(40,y(T)+4,String(T),{s:10,a:'end',c:MUT});
   s+=`<path d="M30 ${y(v)}H84" stroke="${C.ember}" stroke-width="3" stroke-dasharray="5 3"/><path d="M84 ${y(v)-6}L92 ${y(v)}L84 ${y(v)+6}Z" fill="${C.ember}"/>`+gt(95,y(v)+4,v+'°',{s:12,c:C.terra,a:'start'});
   s+=`<rect x="128" y="14" width="222" height="184" rx="12" fill="#F3E7CF" stroke="${C.line}" stroke-width="2"/><rect x="146" y="30" width="54" height="44" rx="4" fill="#BFE0F0" stroke="${C.ink}" stroke-width="2"/><circle data-a="sun" cx="173" cy="52" r="10" fill="${C.yellow}"/><path d="M173 30V74M146 52H200" stroke="${C.ink}" stroke-width="2"/>`;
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
  read(v){return [{l:'Eşik',v:v+' °C',p:(v-15)/30,c:''},{l:'Oda sıcaklığı',v:'20 – 38 °C',p:null,c:''}]},
  msg(v){return v<=20?['warn','Eşik çok düşük: fan hep açık, enerji boşa gider.']:v>38?['warn','Oda en fazla 38 °C oluyor: fan hiç açılmaz!']:['',`Oda ${v} °C olunca fan açılır.`]}},

 mesafe:{min:5,max:100,step:5,bas:50,ad:'Durma mesafesi',fmt:v=>v+' cm',H:176,
  ip:'Robot fren yapınca 8 cm daha kayar. Eşik çok küçükse fren yetişmez ve robot çarpar.',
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
  read(v){const f=v-BRK;return [{l:'Durma eşiği',v:v+' cm',p:v/100,c:''},{l:'Fren yolu',v:BRK+' cm',p:BRK/100,c:''},{l:'Duvara kalan',v:f<=0?'Çarpar!':f+' cm',p:cl(f/100,0,1),c:f<=0?'bad':f<8?'warn':''}]},
  msg(v){const f=v-BRK;return f<=0?['bad','Fren yetişmiyor: robot duvara çarpıyor!']:f<8?['warn',`Kıl payı! Robot duvara ${f} cm kala duruyor.`]:f>=60?['',`Robot duvardan çok uzakta duruyor (${f} cm).`]:['ok',`Robot duvara ${f} cm kala güvenle duruyor.`]},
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
   s+=gt(12,22,'Kutu 10 kg (ağırlığı ≈100 N) · sürtünme yok',{s:11,c:MUT,a:'start'});
   return s},
  anim(svg,v,dt,mem){const b=svg.querySelector('[data-a="box"]');if(!b)return;const g=this.geo(v);
   if(mem.v0!==v){mem.v0=v;mem.p=0;mem.h=0}
   const dur=1+.45*g.Lm;if(RM())mem.p=.5;else if(mem.p<1)mem.p=Math.min(1,mem.p+dt/dur);else{mem.h+=dt;if(mem.h>.8){mem.p=0;mem.h=0}}
   const x=g.PX-g.rw+g.rw*mem.p,y=g.G-g.h*mem.p;b.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${-v})`)},
  read(v){const th=v*Math.PI/180,F=100*Math.sin(th),Lm=1/Math.sin(th);return [{l:'Kuvvet',v:nf(F,0)+' N',p:F/100,c:''},{l:'Yol',v:nf(Lm)+' m',p:Lm/11.5,c:''},{l:'İş',v:'100 J',p:1,c:''}]},
  msg(v){const th=v*Math.PI/180;return ['',`Kutuyu ${nf(100*Math.sin(th),0)} N ile ${nf(1/Math.sin(th))} m çekersin. İş hep 100 J.`]}},

 isik:{min:0,max:100,step:5,bas:0,ad:'Işık eşiği',fmt:v=>'%'+v,H:206,
  ip:'Sensör ortamdaki ışığı ölçer. Işık eşiğin altına inince lamba yanar.',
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
  read(v){return [{l:'Eşik',v:'%'+v,p:v/100,c:''},{l:'Lamba yanar',v:v?'ışık < %'+v:'hiçbir zaman',p:v/100,c:v?'':'warn'}]},
  msg(v){return v===0?['warn','Işık %0\'dan aşağı inemez: lamba hiç yanmaz!']:v>=90?['warn','Lamba gündüz bile yanıyor: enerji boşa gider.']:v<=10?['warn','Lamba ancak zifiri karanlıkta yanar.']:['',`Işık eşiğin (%${v}) altına inince lamba yanar.`]}}
};
const KS=new WeakMap();
/* hedef: [a,b] (uçlar dahil); tek sayı ya da [a] de kabul edilir */
const hedefOf=(ex,S0)=>{let h=ex.hedef;if(h==null)h=[S0.min,S0.max];else if(!Array.isArray(h))h=[h,h];else if(h.length<2)h=[h[0],h[0]];return h.slice(0,2).map(Number).sort((a,b)=>a-b)};
EXT.kaydir={btn:'Kontrol et',
 hint(ex){const S0=SAHNE[ex.sahne],st=KS.get(ex);if(!S0)return 'Kaydırıcıyı oynat ve sahnede ne değiştiğine bak.';
  const h=hedefOf(ex,S0);let d='';
  if(st){d=st.v<h[0]?'Değeri biraz artır. ':st.v>h[1]?'Değeri biraz azalt. ':'Şu anki değer iyi görünüyor. Sahneye bak ve kontrol et. '}
  return d+S0.ip},
 build(ex,c){const {el,o}=c,S0=SAHNE[ex.sahne];
  if(!S0){el.innerHTML=c.qHead(ex,c.top)+`<p class="xk-st warn">Bu deney sahnesi bulunamadı (${esc(String(ex.sahne))}).</p>`;o.ready=()=>true;o.check=()=>({ok:true,tip:''});return}
  const snap=x=>cl(Math.round((+x-S0.min)/S0.step)*S0.step+S0.min,S0.min,S0.max);
  const h=hedefOf(ex,S0);
  let v=snap(ex.bas!=null?ex.bas:S0.bas),moved=false;const mem={},state={v};KS.set(ex,state);
  const pc=x=>((x-S0.min)/(S0.max-S0.min)*100).toFixed(2)+'%';
  el.innerHTML=c.qHead(ex,c.top)+`<div class="xk-w xk-ky">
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
   v=nv;state.v=v;svg.innerHTML=S0.draw(v,mem);if(S0.anim)S0.anim(svg,v,0,mem);
   rg.value=v;rg.setAttribute('aria-valuetext',S0.fmt(v));vb.textContent=S0.fmt(v);tr.style.setProperty('--p',pc(v));
   $$('.xk-pm',el).forEach(b=>b.disabled=o.done||(+b.dataset.d<0?v<=S0.min:v>=S0.max));
   const [k,t]=S0.msg(v);st.className='xk-st '+k;st.textContent=t;
   rd.innerHTML=S0.read(v).map(m=>`<div class="xk-m ${m.c}"><span>${esc(m.l)}</span><b>${esc(m.v)}</b>${m.p==null?'':`<i><u style="--p:${(cl(m.p,0,1)*100).toFixed(1)}%"></u></i>`}</div>`).join('');
   if(user)c.ch()};
  rg.addEventListener('input',()=>set(+rg.value,true));
  el.addEventListener('click',e=>{const b=e.target.closest('.xk-pm');if(b&&!o.done)set(v+ +b.dataset.d*S0.step,true)});
  set(v,false);
  if(S0.anim){let last=performance.now(),seen=false;const t0=last;
   const loop=now=>{if(!el.isConnected){if(seen||now-t0>8000)return}else seen=true;
    const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;if(el.isConnected)S0.anim(svg,v,dt,mem);requestAnimationFrame(loop)};
   requestAnimationFrame(loop)}
  o.ready=()=>moved;
  o.check=()=>{o.done=true;rg.disabled=true;$$('.xk-pm',el).forEach(b=>b.disabled=true);
   const ok=v>=h[0]&&v<=h[1];
   tr.insertAdjacentHTML('beforeend',`<span class="xk-band" style="left:${pc(h[0])};width:calc(${pc(h[1])} - ${pc(h[0])});min-width:12px;${h[0]===h[1]?'transform:translateX(-6px)':''}" aria-hidden="true"></span>`);
   const rng=h[0]===h[1]?S0.fmt(h[0]):`${S0.fmt(h[0])} – ${S0.fmt(h[1])}`;
   return {ok,ans:ok?'':`${S0.ad}: ${rng} olmalı. Sen ${S0.fmt(v)} seçtin.`,tip:ex.tip}};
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
  el.addEventListener('pointerdown',e=>{if(o.done||e.button>0)return;const cb=e.target.closest('.xk-chip');if(!cb)return;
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
   4) TAHMİN — önce tahmin et, sonra gör
   ===================================================================== */
const figOf=n=>!n?'':typeof FIG==='object'&&FIG[n]?FIG[n]:/^\s*<svg/.test(String(n))?String(n):'';
EXT.tahmin={btn:'Görelim!',
 hint(){return 'Bir an düşün: gerçek hayatta buna benzer bir şey gördün mü? Tahminin yanlış olsa bile ne olduğunu birlikte göreceğiz.'},
 build(ex,c){const {el,o}=c,opts=ex.opts||[];let sel=-1;const f0=figOf(ex.once);
  el.innerHTML=c.qHead(ex,c.top)+`<div class="xk-w xk-th">
   ${f0?`<figure class="xk-tf" aria-hidden="true"><div class="xk-fi">${f0}</div><span class="xk-q">?</span></figure>`:''}
   <p class="xk-tl xk-tq">Sence ne olur? Bir tahmin seç</p>
   <div class="opts">${opts.map((t,i)=>`<button class="opt" type="button" data-i="${i}" aria-pressed="false"><kbd>${i+1}</kbd><span>${esc(t)}</span></button>`).join('')}</div>
   <div class="xk-nd" aria-live="polite"></div></div>`;
  const pick=i=>{if(o.done||i<0||i>=opts.length)return;sel=i;$$('.opt',el).forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.i===i)));snd('pick');c.ch()};
  el.addEventListener('click',e=>{const b=e.target.closest('.opt');if(b)pick(+b.dataset.i)});
  o.key=k=>pick(+k-1);
  o.speech=(typeof qTxt==='function'?qTxt(ex):ex.q)+'. '+opts.join('. ');
  o.ready=()=>sel>=0;
  o.check=async()=>{o.done=true;$$('.opt',el).forEach(b=>b.disabled=true);const tf=$('.xk-tf',el),ok=sel===ex.a;$('.xk-tq',el).textContent='Tahminin ve gerçek';
   if(tf){tf.classList.add('xk-tense');const q=$('.xk-q',tf);if(q)q.textContent='3';
    SND.drum();if(q&&!RM()){await sleep(270);q.textContent='2';await sleep(270);q.textContent='1';await sleep(260)}else await sleep(800);
    const f1=figOf(ex.sonra)||f0;tf.classList.remove('xk-tense');$('.xk-fi',tf).innerHTML=f1;if(q)q.remove();
    tf.insertAdjacentHTML('beforeend','<span class="xk-gr">Gerçekte</span>');void tf.offsetWidth;tf.classList.add('xk-rev')}
   else{SND.drum();await sleep(800)}
   SND.reveal();
   $$('.opt',el).forEach(b=>{const i=+b.dataset.i;b.classList.toggle('ok',i===ex.a);b.classList.toggle('bad',i===sel&&i!==ex.a)});
   if(ex.neden){const nd=$('.xk-nd',el);nd.innerHTML=`<div class="xk-say">${typeof anka==='function'?anka(ok?'cheer':'think',78,undefined,'act-enter'):''}<div class="bubble"><b>${ok?'Tahminin doğru!':'İşte gerçekte olan:'}</b>${esc(ex.neden)}</div></div>`;
    if(nd.scrollIntoView)setTimeout(()=>{try{nd.scrollIntoView({behavior:RM()?'auto':'smooth',block:'nearest'})}catch(_){}},120)}
   return {ok,ans:opts[ex.a]!=null?opts[ex.a]:'',tip:ex.tip}};
 }};
/* Testler için iç yardımcılar (denetim betikleri kullanır) */
Object.defineProperty(EXT,'_t',{value:{dvSim,isLoad,MAT,SAHNE,hedefOf},enumerable:false});
})();
