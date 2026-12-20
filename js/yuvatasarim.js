/* #BilimKıvılcımı · Yuvanın yeni görünümü (Pou / Konuşan Tom gibi)
   Oda sade: ortada büyük Anka, üstte göstergeler, altta büyük yuvarlak düğmeler (Besle, Giydir, Oyna, Müzik, Uyut).
   Düğmeler yuva.js'deki eski oda nesneleriyle aynı data-nobj değerlerini kullanır, bu yüzden besleme, dolap, oyunlar,
   müzik ve uyku aynı kodla çalışır. Anka'nın başına, karnına, ayağına dokununca farklı tepki verir. */
'use strict';

const NBAR=[
  {k:'food',cls:'nbas',lab:'Besle',col:'#E59A2B',ico:()=>foodIcon('elma',34),cnt:true},
  {k:'wear',cls:'nwd',lab:'Giydir',col:'#4B5A3A',ico:()=>`<svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><path d="M13 8 L7 13 L10 19 L13 17 V33 H27 V17 L30 19 L33 13 L27 8 C25 11 15 11 13 8 Z" fill="#FBF6EA" stroke="#2F2E24" stroke-width="2" stroke-linejoin="round"/><path d="M16 9 C18 12.5 22 12.5 24 9" stroke="#D9822B" stroke-width="2.2" fill="none"/></svg>`},
  {k:'games',cls:'ntoy',lab:'Oyna',col:'#2F7F8F',ico:()=>`<svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="12" width="32" height="18" rx="9" fill="#FBF6EA" stroke="#2F2E24" stroke-width="2"/><path d="M12 17 V25 M8 21 H16" stroke="#2F2E24" stroke-width="2.8" stroke-linecap="round"/><circle cx="26.5" cy="19" r="2.2" fill="#C2412D"/><circle cx="30.5" cy="23" r="2.2" fill="#E8B53A"/></svg>`},
  {k:'music',cls:'nrad',lab:'Müzik',col:'#8E4FA0',ico:()=>`<svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><path d="M15 28 V10 L31 6 V24" stroke="#FBF6EA" stroke-width="4" fill="none" stroke-linejoin="round"/><circle cx="11" cy="28" r="5" fill="#FBF6EA"/><circle cx="27" cy="24" r="5" fill="#FBF6EA"/></svg>`}
];

function nestPou(){
  const nest=$('#pgNest .nest'),sc=$('#nScene');if(!nest||!sc)return;
  nest.classList.add('pou');
  /* eski oda nesneleri: kodları düğmelerde yaşıyor. Pencere kalır: dokununca perde kapanır, Anka uyur (eski sistem). */
  $$('.nobj',sc).forEach(o=>{if(!o.classList.contains('nwin'))o.remove()});
  /* Sade üst çubuk: yalnızca tokluk ve mutluluk çubukları, büyüme simgesi */
  ['#nBack','#nCam'].forEach(k=>{const e=$(k);if(e)e.remove()});
  $$('.nchips .nchip:not(.ngrow)').forEach(e=>e.remove());
  const egg=typeof growStage==='function'&&growStage()===0;
  const bar=document.createElement('div');bar.className='nbar';bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','Anka ile ne yapalım?');
  if(egg){
    bar.innerHTML=`<button type="button" class="nobj nact negg" id="nEggGo" style="--bc:#D9822B" aria-label="İlk dersi bitir, yumurta çatlasın"><span class="nbub">${ic('play',34)}</span><span class="nlab">Derse başla</span></button>`;
  }else bar.innerHTML=NBAR.map(b=>`<button type="button" class="nobj nact ${b.cls}" data-nobj="${b.k}" style="--bc:${b.col}" aria-label="${b.lab}"><span class="nbub">${b.ico()}${b.cnt?'<span class="ncnt" id="nBasketN"></span>':''}</span><span class="nlab">${b.lab}</span></button>`).join('');
  sc.appendChild(bar);
  const go=$('#nEggGo');if(go)go.onclick=()=>{const c=typeof curLesson==='function'&&curLesson();if(c)startMode('lesson',{lesson:c});else location.hash='#ogren'};
  nestNeeds();
}
/* Karnı açsa Besle, canı sıkılıyorsa Oyna düğmesi zıplar (Pou'daki gibi) */
function nestNeeds(){const p=S.pet;const f=$('#pgNest .nact.nbas'),g=$('#pgNest .nact.ntoy');
  if(f)f.classList.toggle('need',p.food<35);if(g)g.classList.toggle('need',p.joy<35&&p.food>=35)}
if(typeof renderNest==='function'){const _r=renderNest;renderNest=function(){const r=_r.apply(this,arguments);nestPou();if(typeof nestBars==='function')nestBars();return r}}
if(typeof nestBars==='function'){const _b=nestBars;nestBars=function(){const r=_b.apply(this,arguments);nestNeeds();return r}}

/* Konuşan Tom gibi: dokunulan yere göre tepki. Çok hızlı dokunursan başı döner. */
const TAPS={head:['Başımı okşadın!','Tüylerim karıştı, hihi!','Tepemde kıvılcım var!'],belly:['Hihi, gıdıklanıyorum!','Karnım! Gıdık gıdık!','Ha ha ha, dur!'],feet:['Ayaklarım! Dans edeyim mi?','Tıp tıp tıp!','Yere basıyorum!']};
let tapLog=[];
document.addEventListener('click',e=>{
  const b=e.target.closest('#pgNest #nBird');if(!b||YV.busy||YV.sleep||b.classList.contains('is-egg')||Date.now()-(YV.justWoke||0)<300)return;
  const svg=$('svg.anka',b);if(!svg)return;
  const now=Date.now();tapLog=tapLog.filter(t=>now-t<1600).concat(now);
  if(tapLog.length>=6){tapLog=[];ankaAct(svg,'spin');clearTimeout(YV.dizzyT);YV.dizzyT=setTimeout(()=>{YV.dizzyT=0;if(!YV.busy&&!YV.sleep&&$('#nBird'))nestBird('wow','act-shake')},700);nestSay('Başım döndü!');sfx.bad&&sfx.bad();return}
  const r=svg.getBoundingClientRect(),y=(e.clientY-r.top)/r.height;
  const z=y<.42?'head':y<.8?'belly':'feet';
  setTimeout(()=>{const s=$('#nBird svg.anka');if(s)ankaAct(s,z==='head'?'nod':z==='belly'?'wiggle':'dance')},10);
  if(sfx.chirp)sfx.chirp();
  if(Math.random()<.7)nestSay(pickL(TAPS[z]));
});
/* Yumurtaya dokununca sallanır */
document.addEventListener('click',e=>{const b=e.target.closest('#pgNest #nBird.is-egg');if(!b)return;
  const g=$('svg.egg',b);if(!g)return;g.classList.remove('knock');void g.getBoundingClientRect();g.classList.add('knock');setTimeout(()=>g.classList.remove('knock'),650);
  if(sfx.tick){sfx.tick();setTimeout(()=>sfx.tick(),140)}nestSay(pickL(['Tık tık! İçeride biri var…','Az kaldı! Bir ders bitirince çıkacağım.','Kabuğum çatlamak üzere!']))});

/* Konuşma balonunda küçük resim ve kısa Türkçe yazı birlikte görünür. */
const PIC={
  heart:()=>fi('heart',24),gem:()=>fi('gem',24),flame:()=>fi('flame',24),
  food:()=>foodIcon('elma',26),ball:()=>`<span style="color:#C2412D">${ic('ball',24)}</span>`,
  moon:()=>`<svg width="24" height="24" viewBox="0 0 40 40" aria-hidden="true"><path d="M26 6 A14 14 0 1 0 34 26 A11 11 0 0 1 26 6 Z" fill="#E8B53A"/><text x="28" y="14" font-size="11" font-weight="800" fill="#2E3A66">z</text></svg>`,
  note:()=>`<b style="font-size:1.25rem;color:#8E4FA0">♪♫</b>`,
  dizzy:()=>`<b style="font-size:1.2rem;color:#E8B53A">✦✧</b>`,
  book:()=>`<span style="color:#D9822B">${ic('book',24)}</span>`,
  wear:()=>`<svg width="24" height="24" viewBox="0 0 40 40" aria-hidden="true"><path d="M13 8 L7 13 L10 19 L13 17 V33 H27 V17 L30 19 L33 13 L27 8 C25 11 15 11 13 8 Z" fill="#4B5A3A"/></svg>`};
function sayPic(t){t=String(t||'');
  if(/Zzz|uyu|gece|Günaydın|perde/i.test(t))return 'moon';
  if(/döndü/.test(t))return 'dizzy';
  if(/mozaik taşı/.test(t))return 'gem';
  if(/seri/i.test(t))return 'flame';
  if(/ders|yumurta|Tık tık|kabuğ/i.test(t))return 'book';
  if(/♪|dans|müzik|radyo|Ses kapalı/i.test(t))return 'note';
  if(/giy|yakıştı|görünüyor|havalı|çıkardım/i.test(t))return 'wear';
  if(/oyna|oyun|top/i.test(t))return 'ball';
  if(/Doydum|lezzet|Çıtır|simidi|Künefe|Mmm/i.test(t))return 'heart';
  if(/karn|acık|guruldadı|sepet|yiyecek|Ağzıma|kalmadı/i.test(t))return 'food';
  return 'heart'}
function nestPicSay(t){const e=$('#nSay');if(!e)return;const k=sayPic(t);
  e.innerHTML=`<span class="npic" aria-hidden="true">${PIC[k]()}</span><span class="nsayt">${esc(t)}</span>`;e.classList.add('picsay');
  e.classList.remove('spop');void e.offsetWidth;e.classList.add('spop')}
if(typeof nestSay==='function'){nestSay=function(t){nestPicSay(t)}}
if(typeof renderNest==='function'){const _r2=renderNest;renderNest=function(){const r=_r2.apply(this,arguments);const e=$('#nSay');if(e&&!e.classList.contains('picsay'))nestPicSay(e.textContent);return r}}
