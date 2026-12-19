/* #BilimKıvılcımı · Anka büyüyor
   Ders bitirdikçe Anka yumurtadan çıkar ve büyür. Her yeni aşamada dolabına bir kostüm hediye gelir.
   Aşama, bitirilen ders sayısından (S.lessons) hesaplanır; S.grow son kutlanan aşamayı tutar.
   Yuvada: yumurta aşamasında Anka yerine sallanan yumurta, sonra aşamaya göre boy (--grow) ve üstte aşama çipi.
   Ders sonu: aşama atlanınca "Anka büyüdü!" ekranı (learn.js finish -> growStep). */
'use strict';

const GROW=[
  {n:0,ad:'Yumurta',k:0},
  {n:1,ad:'Yavru Anka',k:.72},
  {n:5,ad:'Çaylak Anka',k:.82,hediye:'papyon'},
  {n:15,ad:'Genç Anka',k:.92,hediye:'atki'},
  {n:30,ad:'Ateş Anka',k:1,hediye:'baret'},
  {n:60,ad:'Efsane Anka',k:1,hediye:'tac'}
];
const growStage=()=>{const n=S.lessons|0;let s=0;GROW.forEach((g,i)=>{if(n>=g.n)s=i});return s};
const growNext=()=>GROW[growStage()+1]||null;

/* Eski kullanıcılar: ulaştıkları aşamaların kostümleri sessizce dolaba konur, kutlama yapılmaz */
(function growInit(){if(typeof S==='undefined'||S.grow!=null)return;const s=growStage();
  for(let i=1;i<=s;i++){const h=GROW[i].hediye;if(h)S.owned[h]=1}S.grow=s;save()})();

/* Yumurta: krem kabuk, turuncu benekler, bir çatlak; ders sayısı arttıkça çatlak büyür (ilk derste kırılır) */
function eggSvg(size){
  return `<svg class="egg" width="${size}" height="${Math.round(size*1.2)}" viewBox="0 0 100 120" aria-hidden="true">
    <ellipse cx="50" cy="114" rx="30" ry="5" fill="rgba(60,30,10,.18)"/>
    <g class="egg-b"><path d="M50 4 C 76 4 92 44 92 72 C 92 98 74 112 50 112 C 26 112 8 98 8 72 C 8 44 24 4 50 4 Z" fill="#FBEBD0"/>
    <path d="M70 18 C 84 34 92 54 92 72 C 92 98 74 112 50 112 C 66 104 78 88 78 66 C 78 46 74 30 70 18 Z" fill="#EBD2AA" opacity=".8"/>
    <ellipse cx="34" cy="34" rx="8" ry="13" fill="#FFFFFF" opacity=".6" transform="rotate(-20 34 34)"/>
    <circle cx="62" cy="40" r="6" fill="#F2B451"/><circle cx="36" cy="70" r="8" fill="#E58A2C" opacity=".85"/><circle cx="66" cy="84" r="5" fill="#C2412D" opacity=".7"/><circle cx="48" cy="96" r="4" fill="#F2B451"/>
    <path d="M30 52 L40 58 L46 50 L54 60 L62 52 L70 58" stroke="#A3461F" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`}

/* Yuvaya uygula: renderNest ve nestBird'den sonra çalışır */
function growApply(){
  const b=typeof $==='function'&&$('#nBird');if(!b)return;
  const s=growStage(),g=GROW[s],nx=growNext();
  if(s===0){b.innerHTML=eggSvg(220);b.classList.add('is-egg');b.setAttribute('aria-label','Anka yumurtası. İlk dersini bitirince yumurtadan çıkar.');
    const say=$('#nSay');if(say)say.textContent='Tık tık… İlk dersini bitir, yumurtadan çıkayım!'}
  else{b.classList.remove('is-egg');b.style.setProperty('--grow',g.k)}
  const chips=$('.nchips');if(chips&&!$('#nGrow')){
    const left=nx?nx.n-(S.lessons|0):0;
    chips.insertAdjacentHTML('afterbegin',`<button type="button" class="nchip ngrow" id="nGrow" aria-label="${esc(g.ad)}. ${nx?`Büyümesi için ${left} ders daha.`:'En büyük aşamada.'}"><b>${esc(g.ad)}</b>${nx?`<i class="ngbar"><i style="width:${Math.round(100*((S.lessons|0)-g.n)/(nx.n-g.n))}%"></i></i>`:''}</button>`);
    $('#nGrow').onclick=()=>{if(typeof nestSay==='function')nestSay(nx?`${left} ders daha bitirirsen ${nx.ad} olacağım!${nx.hediye?' Bir de kostüm hediyesi var.':''}`:'Ben artık efsane bir Anka\'yım! Teşekkürler!')}}
}
if(typeof renderNest==='function'){const _rn=renderNest;renderNest=function(){const r=_rn.apply(this,arguments);growApply();return r}}
if(typeof nestBird==='function'){const _nb=nestBird;nestBird=function(){if(growStage()===0){growApply();return}const r=_nb.apply(this,arguments);growApply();return r}}

/* Ders sonu: aşama atladıysa kutlama ekranı (hediye kostüm dolaba konur). learn.js finish() çağırır. */
function growStep(){
  const s=growStage();if(S.grow==null)S.grow=0;if(s<=S.grow)return null;
  const from=S.grow;S.grow=s;const g=GROW[s],h=g.hediye&&SHOP.find(i=>i.id===g.hediye);
  if(h)S.owned[h.id]=1;save();
  const nx=growNext();
  return ()=>`<div class="done-screen grow-up">${from===0?`<div class="egg-hatch">${eggSvg(110)}</div>`:''}${anka('cheer',150,undefined,'act-jump')}
    <h1>${from===0?'Anka yumurtadan çıktı!':'Anka büyüdü!'}</h1><p>Artık bir <b>${esc(g.ad)}</b>.${nx?` ${nx.n-(S.lessons|0)} ders daha bitirirsen ${esc(nx.ad)} olacak.`:' Daha büyüğü yok, efsanesin!'}</p>
    ${h?`<div class="grow-gift"><div>${anka('happy',90,[h.id])}</div><p>Hediye kostüm: <b>${esc(h.name)}</b><br><small>Dolapta seni bekliyor. Yuvada giydirebilirsin.</small></p></div>`:''}</div>`}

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
