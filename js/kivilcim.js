/* #BilimKıvılcımı · Yeni ders akışının türleri ve ortak sahneleri. Anlatım: docs/ders-tasarimi.md
   Bir ders tek bir fikri öğretir: önce yap, sonra adını duy, tahmin et ve gör, küçük değişikliklerle tekrar et, sonunda işini bitir.
   sor     Tahmin et, sonra gör.  Sahne durur, çocuk ne olacağını seçer, sahne oynar ve gerçeği gösterir.
           {t:'sor',q,sahne,...sahne ayarı, kur:[önceden basılan tuşlar], oynat:[cevaptan sonra basılan tuşlar],
            opts:['Yazı'] ya da [['resim','Yazı']], a, neden, tip?, sure?:ms, kes?:görünen yükseklik, sabit?:1 (şıklar karışmaz)}
           opts yerine yer:[[x,y,'ad',yarıçap?],...] verilirse çocuk sahnede doğru yere dokunur. sahne yerine res:'resim' ya da code verilebilir.
   kelime  Yaptığın şeyin adı.  {t:'kelime',ad,p,res | sahne,...,kur,oynat,sure}  Sahne kendi kendine oynar durur.
   ilkadim-motor.js, oyun-cizim.js ve sahne dosyalarından SONRA, dersler.js'ten ÖNCE yüklenir. */
'use strict';
(function(){
/* Alttaki düğme tepsisi görünmesin diye tahmin sorularında sahnenin gösterilen yüksekliği */
const KES={it:250,cek:250,yokus:260,teker:182,tahter:198,denge:198,cevir:270,dislitak:186,pil:188,kablo:260,dugme:260,teli:290,gecer:192,gece:220,yol:214,
 kuvvet:0,halat:0,devrilme:0,terazi:0,turla:0,makara:0,rampa:0,cikrik:0,disliyon:0,dislioran:0,kasnak:0,boru:0,somun:0,kafes:0,mancinik:0,tank:0,silindir:0};
const cizilen=ex=>{const D=OYN[ex.sahne],H=(typeof D.yuk==='function'?D.yuk(ex):D.H)||270;return ex.kes||(D.kes&&(typeof D.kes==='function'?D.kes(ex):D.kes))||KES[ex.sahne]||H};
/* Kendi başına yaşayan sahne: dokunulmaz, tuşlara biz basarız */
function perde(ex,kutu,ek){const D=OYN[ex.sahne],H=cizilen(ex),hz=DERS_HIZ;
 kutu.innerHTML=`<div class="ia-stage kv-perde" style="--o:${(360/H).toFixed(4)}"><div class="kv-ic"><svg viewBox="0 0 360 ${H}" aria-hidden="true"><g class="ia-c"></g></svg>${ek||''}</div></div>`;
 const svg=$('svg',kutu),G=$('.ia-c',svg),P={D,svg,st:null,ex};
 const A={ses:k=>{if(P.sesli)iaSnd(k)},yenile:()=>{if(!P.dondu)P.ciz()},cocuk:kutu,miss:0,de(){},yanlis(){if(P.oynuyor)P.hata=true},izle:true};
 P.ciz=()=>{G.innerHTML=D.ciz(P.st,ex);G.querySelectorAll('[data-k]').forEach(n=>n.removeAttribute('data-k'));if(D.hareket)D.hareket(svg,P.st,0,A,ex)};
 /* Sahne yanlış denemeden sonra başa döner; izletirken son görüntüde donsun ki çocuk ne olduğunu görsün */
 P.kare=dt=>{if(P.dondu||!D.hareket)return;const son=P.oynuyor?G.innerHTML:null;D.hareket(svg,P.st,dt,A,ex);if(P.hata){G.innerHTML=son;P.dondu=true}};
 P.bas=()=>{P.sesli=P.dondu=P.hata=P.oynuyor=false;P.st=D.bas(ex);P.ciz();(ex.kur||[]).forEach(k=>{D.dokun(P.st,k,A,ex);for(let i=0;i<30;i++)P.kare(.05)});P.ciz();for(let i=0;i<40;i++)P.kare(.05)};
 P.tus=k=>{D.dokun(P.st,k,A,ex);P.ciz()};
 P.oyna=async(sesli,robotSonu=false)=>{P.sesli=sesli;P.oynuyor=true;const K=ex.oynat||[];for(let n=0;n<K.length;n++){const k=K[n];for(let i=0;P.st.mesgul&&!P.dondu&&i<100;i++)await sleep(80);if(!kutu.isConnected||P.dondu)return;P.tus(k);if(n<K.length-1)await sleep(iaRM()?60:(ex.ara||420)/hz)}
  if(robotSonu){const hareketSuruyor=()=>ex.sahne==='yol'?P.st.i>=0||P.st.px!==P.st.x||P.st.py!==P.st.y:!!P.st.mesgul&&!(D.bitti&&D.bitti(P.st,ex));
   while(kutu.isConnected&&!P.dondu&&hareketSuruyor())await new Promise(requestAnimationFrame);
   if(kutu.isConnected)P.dondu=true;return}
  if(D.hareket&&!(['dugme','kablo','teli','gecer','gece'].includes(ex.sahne)||(ex.sahne==='pil'&&ex.ne!=='robot'))){
   const end=performance.now()+(iaRM()?Math.min(500,(ex.sure||1500)/4):(ex.sure||1500)/hz);
   while(kutu.isConnected&&!P.dondu&&performance.now()<end)await new Promise(requestAnimationFrame);
  }P.dondu=true};
 P.bas();iaZemin(kutu.firstElementChild,svg,H);if(CIZGI.acik)CIZGI.sahne(svg,ex,()=>P.st);let t1=performance.now(),gor=false,raf=0;const t0=t1;
 // Donmuş sahnenin her karede boş yere çalışmasını önle; tekrar yalnız bir döngü başlatır.
 const baslat=()=>{if(raf||P.dondu)return;t1=performance.now();raf=requestAnimationFrame(don)};
 const don=now=>{raf=0;if(P.dondu)return;if(!kutu.isConnected){if(gor||now-t0>8000)return}else gor=true;
  const dt=Math.min(.05,Math.max(0,(now-t1)/1000));t1=now;if(gor&&!document.hidden)P.kare(iaRM()?dt*5:dt*hz);
  if(!P.dondu)raf=requestAnimationFrame(don)};
 const onceBas=P.bas;P.bas=()=>{onceBas();baslat()};baslat();
 return P}

EXT.sor={btn:'Bakalım',hintFirst:true,
 hint(ex){return ex.tip||'Aklında canlandır. Sonra ne olur?'},
 build(ex,c){const {el,o}=c,Y=ex.yer,K=(Y||ex.opts).map((x,i)=>({i,r:Y?null:Array.isArray(x)?x[0]:null,t:Y?x[2]:Array.isArray(x)?x[1]:x}));
  const ord=Y||ex.sabit?K.map(k=>k.i):iaKaris(K.length),resli=!Y&&K.every(k=>k.r),kisa=!Y&&!resli&&K.length<4&&K.every(k=>String(k.t).length<=11);let sel=-1,P=null;
  const nokta=H=>Y?Y.map((y,i)=>{
   /* Küçük ekranda hedef mümkünse en az 44 px; yakın iki şıkkın alanı
      üst üste binmesin. Uzaklık SVG koordinatlarında hesaplanır. */
   const gap=Math.min(360,...Y.filter((_,j)=>i!==j).map(z=>Math.hypot(y[0]-z[0],y[1]-z[1])));
   return `<button class="kv-yer" type="button" data-i="${i}" aria-pressed="false" aria-label="${esc(y[2]||'Yer '+(i+1))}" style="left:${(y[0]/3.6).toFixed(2)}%;top:${(y[1]/H*100).toFixed(2)}%;width:${((y[3]||34)*2/3.6).toFixed(2)}%;--kv-gap:${(Math.max(1,gap-1)/3.6).toFixed(2)}%"></button>`
  }).join(''):'';
  el.innerHTML=c.qHead(ex,c.top)+(ex.sahne||ex.res?'<div class="kv-w"></div>':'')+(Y?'':resli?`<div class="ia-kartlar kv-res" data-n="${K.length}">${ord.map(i=>`<button class="ia-kart" type="button" data-i="${i}" aria-pressed="false">${iaPic(K[i].r)}<span>${esc(K[i].t)}</span></button>`).join('')}</div>`
   :`<div class="opts kv-op${kisa?' yan':''}" data-n="${K.length}">${ord.map((i,n)=>`<button class="opt" type="button" data-i="${i}" aria-pressed="false"><kbd>${n+1}</kbd>${ex.mono?`<pre>${hl(String(K[i].t))}</pre>`:`<span>${esc(K[i].t)}</span>`}</button>`).join('')}</div>`);
  const W=$('.kv-w',el);
  if(ex.sahne)P=perde(ex,W,nokta(cizilen(ex)));else if(ex.res)W.innerHTML=`<div class="kv-tek">${iaPic(ex.res)}${Y?nokta(360):''}</div>`;
  const B=$$('[data-i]',el),sec=i=>{const b=B.find(b=>+b.dataset.i===i);if(o.done||!b||b.disabled)return;sel=i;B.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));iaSnd('pick');if(K[i].t)iaOku(ex,K[i].t);c.ch();c.autoCheck()};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)sec(+b.dataset.i)});
  o.key=k=>sec(ord[+k-1]);o.ready=()=>sel>=0;
  o.check=async()=>{o.done=true;el.classList.add('lock-ui');
   /* Tahmin canlandırılıyor ise son karede sonuç; statik soru beklemez. */
   const oy=P&&(ex.oynat||[]).length;if(oy)await P.oyna(true,['yuru','yol','iso','dongu','hizyol','sirayap','balonpompa','dondurma','halay','yolcu','kavsak','olcu','canavar','koyun','skor','ekran','tren','pano'].includes(ex.sahne));
   B.forEach(b=>{const i=+b.dataset.i;b.classList.toggle('ok',i===ex.a);b.classList.toggle('bad',i===sel&&i!==ex.a);b.classList.toggle('sol',i!==ex.a&&i!==sel)});
   if(resli&&Array.isArray(ex.opts[ex.a])&&ex.opts[ex.a][2]){const p=B.find(b=>+b.dataset.i===ex.a);$('.ia-pic',p).outerHTML=iaPic(ex.opts[ex.a][2])}
   return{ok:sel===ex.a,ans:K[ex.a].t,mono:ex.mono,tip:ex.neden||ex.tip,goster:!!ex.neden}}}};

EXT.kelime={btn:'Devam',
 build(ex,c){const {el,o}=c;
  el.innerHTML=`<div class="kv-kel"><div class="kv-w"></div><div class="kv-ad">${anka('wave',84,undefined,'act-enter')}<div><h2>${esc(ex.ad)}${spkBtn(ex.ad+'. '+(ex.p||''))}</h2>${ex.p?`<p>${icSafe(ex.p)}</p>`:''}</div></div>${ex.code?`<pre class="code">${hl(ex.code)}</pre>`:''}</div>`;
  const W=$('.kv-w',el);
  if(ex.sahne){const P=perde(ex,W);if((ex.oynat||[]).length)(async()=>{await sleep(700/DERS_HIZ);for(let n=0;el.isConnected&&!iaRM()||!n;n++){await P.oyna(n===0);if(!el.isConnected)return;await sleep(700);if(iaRM())return;P.bas();await sleep(500)}})()}
  else if(ex.res)W.innerHTML=`<div class="kv-tek">${[].concat(ex.res).map(r=>iaPic(r)).join('')}</div>`;else W.remove();
  o.speech=ex.ad+'. '+strip(ex.p||'');o.ready=()=>true;o.check=()=>({ok:true,silent:true})}};

/* ---------- HEPSİNİ BUL: raftaki eşyalardan özelliği tutanlara dokun ----------
   {t:'oyna',sahne:'topla',liste:[['resim','Ad',1|0,'yanlışsa neden?'],...4-6],neden} */
const {I,S2,S3,yazi,Anka,golge,etiket,dunya}=OC;
const TY=(n,i)=>{const ust=Math.ceil(n/2),r=i<ust?0:1,k=r?n-ust:ust,j=r?i-ust:i;return{x:180+(j-(k-1)/2)*(k>2?108:128),y:r?166:62}};
OYN.topla={H:300,ip:'Uyanların hepsine dokun.',coz:ex=>ex.liste.map((x,i)=>x[2]?'e'+i:null).filter(Boolean),
 bas:ex=>({al:{},ord:iaKaris(ex.liste.length),sal:{},t:0,n:0}),
 parmak(s,ex,m){if(m<2)return null;const i=ex.liste.findIndex((x,i)=>x[2]&&!s.al[i]);if(i<0)return null;const p=TY(ex.liste.length,s.ord.indexOf(i));return{x:p.x,y:p.y}},
 bitti:(s,ex)=>ex.liste.every((x,i)=>!x[2]||s.al[i])&&s.t>.8,
 dokun(s,k,A,ex){const i=+k.slice(1),e=ex.liste[i];if(s.al[i])return;if(e[2]){s.al[i]=++s.n;s.t=0;s.u=s.u||{};s.u[i]=0;A.ses('coin');A.de(e[1],'ok')}else{s.sal[i]=.5;A.yanlis(e[3]||`${e[1]} olmaz.`)}},
 ciz(s,ex){const L=ex.liste,n=L.length,top=L.filter(x=>x[2]).length;
  return `<rect width="360" height="300" fill="#F1E2BF"/><rect x="0" y="0" width="360" height="226" fill="#EBD7AC"/>`+[112,216].map(y=>`<rect x="14" y="${y}" width="332" height="12" rx="5" fill="#B98A4E" ${S2}/><path d="M40 ${y+12}v10M320 ${y+12}v10" stroke="${I}" stroke-width="4"/>`).join('')+
  `<rect y="236" width="360" height="64" fill="#C99E6C"/><path d="M0 236H360" stroke="${I}" stroke-width="3"/>`+
  `<path d="M96 246H264L250 292H110Z" fill="#C79A63" ${S3}/><path d="M102 262H258M107 277H253" stroke="#8E6233" stroke-width="3"/>`+Array.from({length:top},(_,i)=>`<circle cx="${180+(i-(top-1)/2)*22}" cy="270" r="8" fill="${i<s.n?GK.green:'#FFF8EC'}" ${S2}/>`).join('')+
  s.ord.map((i,j)=>{const p=TY(n,j);return `<g data-k="e${i}" aria-label="${esc(L[i][1])}" ${s.al[i]?'pointer-events="none"':''}><circle cx="${p.x}" cy="${p.y}" r="48" fill="transparent"/><g data-a="e${i}">${iaRes(L[i][0])}</g></g>`}).join('')},
 hareket(svg,s,dt,A,ex){s.t+=dt;const n=ex.liste.length;s.ord.forEach((i,j)=>{const g=svg.querySelector(`[data-a="e${i}"]`);if(!g)return;const p=TY(n,j);let x=p.x,y=p.y,k=.86,r=0,op=1;
  if(s.al[i]){const u=s.u[i]=Math.min(1,(s.u[i]||0)+dt*1.9);x+=(180-x)*u;y=y+(262-y)*u-Math.sin(u*Math.PI)*70;k=.86-.55*u;r=u*200;op=u>.92?0:1}
  if(s.sal[i]>0){s.sal[i]-=dt;r=Math.sin(s.sal[i]*38)*9}
  g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${k.toFixed(3)})`);g.setAttribute('opacity',op)})}};

window.KV={perde,cizilen,KES};
/* ---------- Stil ---------- */
const st=document.createElement('style');st.id='kv-css';st.textContent=`
.lbody .ex{min-height:100%}
.lbody .ex>:is(.ia-w,.ia-kartlar,.ia-ev,.kv-w){margin-block:auto}
.kv-w{display:grid;gap:12px;justify-items:stretch}
.kv-ic{position:relative;width:100%}.kv-ic>svg{display:block;width:100%;height:auto}
.kv-w+.opts,.kv-w+.kv-res{margin-top:0;margin-bottom:auto}
.kv-perde{--mh:calc(100vh - 380px);--mh:calc(100dvh - 380px)}
.kv-perde:has(.kv-yer){--mh:calc(100vh - 290px);--mh:calc(100dvh - 290px)}
.kv-tek{display:flex;justify-content:center;gap:12px;position:relative;margin-inline:auto}
.kv-tek .ia-pic{width:min(46vw,210px,26vh);max-width:none;border:3px solid var(--line);border-radius:22px}
.kv-op.yan{grid-template-columns:repeat(var(--kvn,2),minmax(0,1fr))}
.kv-op.yan[data-n="3"]{--kvn:3}
.kv-op.yan .opt{grid-template-columns:1fr;text-align:center;justify-items:center;padding-inline:8px;min-height:64px}
.kv-op.yan .opt kbd{display:none}
.kv-res{gap:10px}
.kv-op .opt.ok{border-color:#4F8A3A!important;background:color-mix(in srgb,#4F8A3A 24%,var(--raised))!important}
.lesson:has(#lfoot.ok) .ia-not{visibility:hidden}
.ia-kartlar.kv-res[data-n="3"]{grid-template-columns:repeat(3,minmax(0,1fr))}
.ia-kartlar.kv-res[data-n="3"]>:last-child{grid-column:auto;width:auto;justify-self:stretch}
.kv-res .ia-pic{max-width:min(112px,14vh)!important}
.kv-res .ia-kart{padding:8px 6px 9px;font-size:clamp(.88rem,3.5vw,1.05rem)}
/* Hedef sahnedeki nesneye sabitlenir. Genel basma hareketi yüzde konumunu
   değiştirmemeli: hem dokunma alanı hem halka aynı koordinatta kalır. */
.kv-yer{position:absolute;min-width:min(44px,var(--kv-gap,100%));max-width:var(--kv-gap,100%);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;border:4px dashed #fff;background:rgba(255,255,255,.2);box-shadow:0 0 0 3px rgba(47,46,36,.75);padding:0;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.kv-yer.bk-pressed:not(:disabled){translate:none!important;background:rgba(255,255,255,.42);box-shadow:0 0 0 3px #2F2E24}
.kv-yer:focus-visible{outline:3px solid #2F2E24;outline-offset:5px}
.kv-yer[aria-pressed="true"]{border:5px solid var(--ember);background:color-mix(in srgb,var(--ember) 28%,transparent)}
.kv-yer.ok{border:5px solid #4F8A3A;background:rgba(79,138,58,.3)}.kv-yer.bad{border:5px solid var(--garnet);background:rgba(142,43,34,.28)}.kv-yer.sol{opacity:.25}
.kv-izle .kv-yer:not([aria-pressed="true"]),.kv-izle .opt:not([aria-pressed="true"]),.kv-izle .ia-kart:not([aria-pressed="true"]){opacity:.4}
.kv-kel{display:flex;flex-direction:column;gap:clamp(14px,3vh,26px);margin-block:auto}
.kv-kel .kv-perde{--mh:calc(100vh - 360px);--mh:calc(100dvh - 360px)}
.kv-ad{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center;padding:14px 16px;border-radius:20px;border:2px solid var(--line);background:var(--raised);box-shadow:0 3px 0 color-mix(in srgb,var(--line) 75%,transparent)}
.kv-ad .anka{width:70px;height:auto}
.kv-ad h2{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:clamp(1.55rem,7vw,2.1rem);line-height:1.1;color:var(--terra);animation:kvAd .5s cubic-bezier(.3,1.5,.5,1) both}
.kv-ad p{margin:4px 0 0;font-size:clamp(1.08rem,4.3vw,1.25rem);line-height:1.35;font-weight:600}
.kv-ad .spk{flex:none}
.kv-band{align-self:center;display:inline-flex;gap:6px;align-items:center;padding:6px 14px;border-radius:20px;background:color-mix(in srgb,var(--blue,#3E6E8E) 16%,var(--raised));color:var(--ink);font:800 .92rem/1 var(--body)}
.kv-acilis{gap:14px;padding-top:0;align-content:center;min-height:100%}
.kv-acilis h2{font-size:clamp(1.7rem,8vw,2.4rem);line-height:1.12;margin:0}
.kv-acilis p{font-size:clamp(1.12rem,4.6vw,1.35rem);margin:0;max-width:24ch;font-weight:600}
.kv-ogr{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:2px 0 4px}
.kv-ogr span{display:grid;justify-items:center;gap:3px;width:92px;font:800 .92rem/1.15 var(--body)}
.kv-ogr .ia-pic{width:68px;border:2px solid var(--line)}
.lacts .b3.pasif:disabled{background:none;box-shadow:none;border-color:transparent;color:var(--muted);text-transform:none;letter-spacing:0;font-weight:700;opacity:1}
/* Telefonda sahne kenardan kenara ve boşluğa yayılır: üstü gökyüzü, altı yer rengi */
.ia-stage{background:linear-gradient(var(--ust,#DDEBE6) 0 50%,var(--alt,var(--ust,#DDEBE6)) 50% 100%)}
.ex>.combo{display:none}
@media (orientation:portrait) and (max-width:640px){
 .lbody .ex>.ia-w,.lbody .ex>.kv-w,.kv-kel>.kv-w{flex:1 1 auto;display:flex;flex-direction:column;justify-content:center;margin-block:0;margin-inline:calc(-1*clamp(12px,3.5vw,20px));min-height:0}
 .ia-stage{width:100%;flex:0 1 auto;display:flex;flex-direction:column;justify-content:center;border-inline:0;border-radius:0;flex-grow:1;max-height:calc(100vw/var(--o)*2)}
 .ia-stage>svg{width:100%;height:auto;max-height:100%;flex:none}
 .ia-w>.ia-not{margin-inline:16px}
 .kv-kel{flex:1;margin-block:0}
 .kv-perde:has(.kv-yer){justify-content:center}
}
/* Kısa ekranda sayfa kaymaz, sahne küçülür */
@media (orientation:portrait) and (max-width:640px) and (max-height:760px){
 .lbody>.ex:has(>.ia-w>.ia-stage,>.kv-w>.ia-stage){height:100%;min-height:0}
 .lbody>.ex>:not(.ia-w,.kv-w){flex:none}
 .lbody>.ex>:is(.ia-w,.kv-w){min-height:165px}
 .ia-stage{min-height:0}
 .lesson:has(#lfoot.ok,#lfoot.bad) .lbody>.ex>:is(.ia-w,.kv-w){min-height:110px}.lesson:has(#lfoot.ok,#lfoot.bad) .lbody>.ex{gap:6px}
 .lesson:has(#lfoot.ok,#lfoot.bad) .lbody .kv-op .opt:not(.ok,.bad,[aria-pressed="true"]){display:none}
}
@keyframes kvAd{0%{transform:scale(.7);opacity:0}100%{transform:none;opacity:1}}
@keyframes kvGir{0%{transform:translateX(34px);opacity:0}100%{transform:none;opacity:1}}
@media (prefers-reduced-motion:no-preference){.lbody .ex{animation:kvGir .24s cubic-bezier(.2,.8,.3,1) both}.lbody .ex.ayni{animation:none}.lbody .ex.ayni>.qh{animation:kvGir .22s cubic-bezier(.2,.8,.3,1) both}}
/* Sahneye dokunulan tahmin ilk kareden itibaren yerinden oynamaz. */
.lbody .ex:has(.kv-yer){animation:none}
@media (max-height:640px){.kv-perde,.kv-kel .kv-perde{--mh:calc(100vh - 330px)}.kv-ad .anka{width:52px}}
@media (orientation:landscape) and (max-height:620px){.kv-perde,.kv-perde:has(.kv-yer),.kv-kel .kv-perde{--mh:calc(100vh - 200px)}.lbody .ex{min-height:0}
 .lbody .ex:has(>.kv-w):has(>.kv-op,>.kv-res){display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:10px 18px;align-items:center}
 .lbody .ex:has(>.kv-w):has(>.kv-op,>.kv-res)>:not(.kv-w,.kv-op,.kv-res){grid-column:1/-1}
 .lbody .ex>.kv-w,.lbody .ex>.kv-op,.lbody .ex>.kv-res{margin:0}
 .kv-kel:has(>.kv-w){display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:18px;align-items:center}
}
@media (prefers-reduced-motion:reduce){.kv-ad h2{animation:none!important}}
`;document.head.appendChild(st);
})();
