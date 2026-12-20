/* #BilimKıvılcımı · Anka büyüyor
   Ders bitirdikçe Anka yumurtadan çıkar ve büyür. Her yeni aşamada dolabına bir kostüm hediye gelir.
   Aşama, bitirilen ders sayısından (S.lessons) hesaplanır; S.grow son kutlanan aşamayı tutar.
   Yuvada: yumurta aşamasında Anka yerine sallanan yumurta, sonra aşamaya göre boy (--grow) ve üstte aşama çipi.
   Ders sonu: aşama atlanınca "Anka büyüdü!" ekranı (learn.js finish -> growStep). */
'use strict';

const GROW=[
  {n:0,ad:'Yumurta',k:0},
  {n:1,ad:'Yavru Anka',k:.86},
  {n:5,ad:'Çaylak Anka',k:.9,hediye:'papyon'},
  {n:15,ad:'Genç Anka',k:.95,hediye:'atki'},
  {n:30,ad:'Ateş Anka',k:1,hediye:'baret'},
  {n:60,ad:'Efsane Anka',k:1,hediye:'tac'}
];
const growStage=()=>{const n=S.lessons|0;let s=0;GROW.forEach((g,i)=>{if(n>=g.n)s=i});return s};
const growNext=()=>GROW[growStage()+1]||null;

/* Eski kullanıcılar: ulaştıkları aşamaların kostümleri sessizce dolaba konur, kutlama yapılmaz */
(function growInit(){if(typeof S==='undefined'||S.grow!=null)return;const s=growStage();
  for(let i=1;i<=s;i++){const h=GROW[i].hediye;if(h)S.owned[h]=1}S.grow=s;save()})();

/* Yumurta: krem kabuk, turuncu benekler. Üst ve alt kabuk ayrı gruplar: çatlama animasyonunda ikiye ayrılır. */
const EGG_TOP=`<path d="M50 4 C 74 4 89 36 91 58 L80 52 L70 62 L60 52 L50 63 L40 52 L30 62 L20 52 L9 58 C 11 36 26 4 50 4 Z" fill="#FBEBD0"/><ellipse cx="34" cy="28" rx="7" ry="12" fill="#FFFFFF" opacity=".6" transform="rotate(-20 34 28)"/><circle cx="62" cy="30" r="6" fill="#F2B451"/><circle cx="40" cy="48" r="4" fill="#C2412D" opacity=".7"/>`;
const EGG_BOT=`<path d="M9 58 L20 52 L30 62 L40 52 L50 63 L60 52 L70 62 L80 52 L91 58 C 92 63 92 68 92 72 C 92 98 74 112 50 112 C 26 112 8 98 8 72 C 8 68 8 63 9 58 Z" fill="#FBEBD0"/><path d="M78 62 C 86 78 82 100 60 110 C 76 106 92 92 92 72 C 92 68 92 64 91 60 Z" fill="#EBD2AA" opacity=".8"/><circle cx="36" cy="80" r="8" fill="#E58A2C" opacity=".85"/><circle cx="66" cy="90" r="5" fill="#C2412D" opacity=".7"/><circle cx="48" cy="100" r="4" fill="#F2B451"/>`;
function eggSvg(size,crack){
  return `<svg class="egg" width="${size}" height="${Math.round(size*1.2)}" viewBox="0 0 100 120" aria-hidden="true">
    <ellipse class="egg-sh" cx="50" cy="114" rx="30" ry="5" fill="rgba(60,30,10,.18)"/>
    <g class="egg-bot">${EGG_BOT}</g><g class="egg-top">${EGG_TOP}</g>
    ${crack?`<path class="egg-crack" d="M14 56 L22 50 L30 60 L40 50 L50 61 L60 50 L70 60 L78 50 L86 56" stroke="#7A2E16" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/>`:''}</svg>`}

/* Yavru aşamasında başında yumurta kabuğu kalır (aksesuar takılı değilse) */
const SHELL_HAT=`<g class="ak-shell"><path d="M38 36 C 38 10 102 10 102 36 L95 29 L88 37 L82 29 L76 37 L70 29 L64 37 L58 29 L52 37 L45 29 Z" fill="#FBEBD0" stroke="#E2C49A" stroke-width="1.5" stroke-linejoin="round"/><circle cx="58" cy="20" r="3.2" fill="#F2B451"/><circle cx="80" cy="24" r="2.4" fill="#E58A2C"/></g>`;

function growDecorate(root){
  if(!root||growStage()!==1||(S.wear&&S.wear.head))return;
  const list=root.matches&&root.matches('svg.anka')?[root]:$$('svg.anka',root);
  list.forEach(sv=>{const bd=$('.ak-bd',sv);if(bd&&!$('.ak-shell',bd))bd.insertAdjacentHTML('beforeend',SHELL_HAT)});
}
/* Yuvaya uygula: renderNest ve nestBird'den sonra çalışır */
function growApply(){
  const b=typeof $==='function'&&$('#nBird');if(!b)return;
  const s=growStage(),g=GROW[s],nx=growNext();
  for(let i=0;i<GROW.length;i++)b.classList.toggle('g'+i,i===s);
  if(s===0){if(!$('svg.egg',b))b.innerHTML=eggSvg(220,true);b.classList.add('is-egg');b.setAttribute('aria-label','Anka yumurtası. İlk dersini bitirince yumurtadan çıkar.');
    if(typeof nestSay==='function')nestSay('Tık tık… İlk dersini bitir, yumurtadan çıkayım!')}
  else{b.classList.remove('is-egg');b.style.setProperty('--grow',g.k);growDecorate(b)}
  const chips=$('.nchips');if(chips&&!$('#nGrow')){
    const left=nx?nx.n-(S.lessons|0):0;
    chips.insertAdjacentHTML('afterbegin',`<button type="button" class="nchip ngrow" id="nGrow" aria-label="${esc(g.ad)}. ${nx?`Büyümesi için ${left} ders daha.`:'En büyük aşamada.'} Büyüme yolunu aç.">${s===0?eggSvg(18):anka('happy',22,[])}<span class="nglbl">${esc(g.ad.split(' ')[0])}</span>${nx?`<i class="ngbar"><i style="width:${Math.round(100*((S.lessons|0)-g.n)/(nx.n-g.n))}%"></i></i>`:''}</button>`);
    $('#nGrow').onclick=()=>{sfx.tap&&sfx.tap();growPath()}}
}
/* Büyüme yolu: 6 aşama, şu an neredesin, sıradaki için kaç ders, hangi hediye */
function growPath(){
  const s=growStage(),n=S.lessons|0;
  const step=(g,i)=>{const done=i<s,cur=i===s,h=g.hediye&&SHOP.find(x=>x.id===g.hediye);
    return `<li class="gp ${done?'done':''} ${cur?'cur':''}"><span class="gp-pic">${i===0?eggSvg(38):anka(i===s?'happy':'happy',Math.round(30+GROW[i].k*22),[])}</span><span class="gp-t"><b>${esc(g.ad)}</b><small>${i===0?'Başlangıç':g.n+'. ders'}${h?' · Hediye: '+esc(h.name):''}</small></span><span class="gp-s">${done?ic('check',18):cur?'Şimdi':ic('lock',16)}</span></li>`};
  const nx=growNext();
  openModal(`<h2>Anka'nın büyüme yolu</h2><p>${nx?`Ders bitirdikçe Anka büyür. <b>${nx.n-n} ders</b> daha bitirirsen <b>${esc(nx.ad)}</b> olacak.`:'Anka en büyük hâline ulaştı. Efsanesin!'}</p><ol class="gpath">${GROW.map(step).join('')}</ol><button class="b3" type="button" onclick="closeModal()">Tamam</button>`)}
if(typeof renderNest==='function'){const _rn=renderNest;renderNest=function(){const r=_rn.apply(this,arguments);growApply();return r}}
/* İlk dersten yeni çıktıysa yuvada sevinçle karşılasın */
if(typeof renderNest==='function'){const _rh=renderNest;renderNest=function(){const r=_rh.apply(this,arguments);if(window.ankaHatched&&growStage()>0){window.ankaHatched=0;setTimeout(()=>{if(typeof nestBird==='function')nestBird('cheer','act-jump');if(typeof nestSay==='function')nestSay('Merhaba! Yumurtadan çıktım!')},250)}return r}}
if(typeof nestBird==='function'){const _nb=nestBird;nestBird=function(){if(growStage()===0){growApply();return}const r=_nb.apply(this,arguments);growApply();return r}}

/* Ders sonu: aşama atladıysa kutlama ekranı (hediye kostüm dolaba konur). learn.js finish() çağırır.
   İlk ders: yumurta sallanır, çatlar, kabuk ikiye ayrılır, ışık patlar, Anka çıkar (CSS: .hatch). Sonraki aşamalar: Anka parlayıp büyür (.levelup). */
/* Ders sonunda Anka büyüdüyse: durumu kaydeder, ders sonu ekranında tek satırlık şerit metnini döner (ayrı ekran yok) */
function growUp(){
  const s=growStage();if(S.grow==null)S.grow=0;if(s<=S.grow)return null;
  const from=S.grow;S.grow=s;const g=GROW[s],h=g.hediye&&SHOP.find(i=>i.id===g.hediye);
  if(h)S.owned[h.id]=1;save();if(from===0)window.ankaHatched=1;
  return from===0?'Anka yumurtadan çıktı!':`Anka büyüdü: ${esc(g.ad)}${h?' · Hediye: '+esc(h.name||h.ad||''):''}`}
function growStep(){
  const s=growStage();if(S.grow==null)S.grow=0;if(s<=S.grow)return null;
  const from=S.grow;S.grow=s;const g=GROW[s],h=g.hediye&&SHOP.find(i=>i.id===g.hediye);
  if(h)S.owned[h.id]=1;save();
  const nx=growNext(),k0=GROW[from].k||.5;
  const fx=()=>{if(typeof sfx==='undefined'||reduce)return;if(from===0){[0,350,700,1050].forEach(t=>setTimeout(()=>sfx.tick&&sfx.tick(),t));setTimeout(()=>sfx.win&&sfx.win(),1650);setTimeout(()=>{if(typeof confetti==='function')confetti()},1700)}
    else{setTimeout(()=>sfx.win&&sfx.win(),900);setTimeout(()=>{if(typeof confetti==='function')confetti()},950)}};
  const fn=()=>{setTimeout(fx,30);
    const stage=from===0?`<div class="hatch"><span class="hx-burst"></span><span class="hx-ank">${anka('cheer',150,[])}</span>${eggSvg(130,true)}</div>`
      :`<div class="levelup" style="--k0:${(k0/g.k).toFixed(2)}"><span class="hx-burst"></span><span class="lv-ank">${anka('cheer',150)}</span></div>`;
    return `<div class="done-screen grow-up">${stage}
    <div class="gu-txt"><span class="lbl">${from===0?'YENİ DOST':'BÜYÜDÜ'}</span><h1>${from===0?'Anka yumurtadan çıktı!':'Anka büyüdü!'}</h1><p>Artık bir <b>${esc(g.ad)}</b>.${nx?` ${nx.n-(S.lessons|0)} ders daha bitirirsen <b>${esc(nx.ad)}</b> olacak.`:' Daha büyüğü yok, efsanesin!'}</p>
    ${from===0?`<p class="muted">Ona alt çubuktaki <b>Yuva</b>'dan bakabilirsin: besle, oyna, giydir.</p>`:''}
    ${h?`<div class="grow-gift"><div>${anka('happy',80,[h.id])}</div><p>Hediye kostüm: <b>${esc(h.name)}</b><br><small>Yuvada Giydir düğmesinde seni bekliyor.</small></p></div>`:''}</div></div>`};
  return fn}

/* Seri sönünce Anka üzülür: o gün ders yapılana kadar yuvada ve ana sayfada üzgün */
const streakLostToday=()=>!!(S.lost&&S.lost.k===dkey()&&S.lastDay!==dkey());
if(typeof petMood==='function'){const _pm=petMood;petMood=function(){const m=_pm.apply(this,arguments);return m==='happy'&&streakLostToday()?'sad':m}}
if(typeof petLine==='function'){const _pl=petLine;petLine=function(){if(!YV.sleep&&streakLostToday())return `${S.lost.n} günlük serimiz söndü… Bir ders yaparsak yeniden yakarız!`;return _pl.apply(this,arguments)}}
/* Seri söndüğü gün, uygulama açılınca bir kez: üzgün Anka */
function streakLostShow(){
  if(!S.onb||!S.lost||S.lost.k!==dkey()||S.lost.shown||S.lastDay===dkey())return;
  if(!$('#modal').hidden||($('#lesson')&&$('#lesson').hidden===false))return;
  S.lost.shown=1;save();sfx.bad&&sfx.bad();
  openModal(`${anka('sad',130,undefined,'act-shake')}<h2>Serin söndü…</h2><p><b>${S.lost.n} günlük</b> serin bitti. Anka çok üzüldü. Bugün bir ders yap, yeni bir seri başlatalım!</p><button class="b3 ember" type="button" id="lostGo">Derse başla</button><button class="b3 ghost" type="button" onclick="closeModal()">Sonra</button>`);
  $('#lostGo').onclick=()=>{closeModal();const c=typeof curLesson==='function'&&curLesson();if(c)startMode('lesson',{lesson:c});else location.hash='#ogren'}}
addEventListener('load',()=>setTimeout(streakLostShow,1200));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(streakLostShow,800)});
