/* #BilimKıvılcımı · Yuvanın yeni görünümü (Pou / Konuşan Tom gibi)
   Oda sade: ortada büyük Anka, üstte göstergeler, altta büyük yuvarlak düğmeler (Besle, Giydir, Oyna, Müzik, Uyut).
   Düğmeler yuva.js'deki eski oda nesneleriyle aynı data-nobj değerlerini kullanır, bu yüzden besleme, dolap, oyunlar,
   müzik ve uyku aynı kodla çalışır. Anka'nın başına, karnına, ayağına dokununca farklı tepki verir. */
'use strict';

const NBAR=[
  {k:'food',cls:'nbas',lab:'Besle',col:'#C2412D',ico:()=>foodIcon('elma',34),cnt:true},
  {k:'wear',cls:'nwd',lab:'Giydir',col:'#4B5A3A',ico:()=>`<svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 20 L6 11 L6 29 Z M20 20 L34 11 L34 29 Z" fill="#FBF6EA"/><rect x="16" y="15" width="8" height="10" rx="3" fill="#F2B451"/></svg>`},
  {k:'games',cls:'ntoy',lab:'Oyna',col:'#2F7F8F',ico:()=>`<svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="14" fill="#FBF6EA"/><path d="M6 20h28M20 6c-6 5-6 23 0 28M20 6c6 5 6 23 0 28" stroke="#C2412D" stroke-width="3" fill="none"/></svg>`},
  {k:'music',cls:'nrad',lab:'Müzik',col:'#8E4FA0',ico:()=>`<svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><path d="M15 28 V10 L31 6 V24" stroke="#FBF6EA" stroke-width="4" fill="none" stroke-linejoin="round"/><circle cx="11" cy="28" r="5" fill="#FBF6EA"/><circle cx="27" cy="24" r="5" fill="#FBF6EA"/></svg>`},
  {k:'window',cls:'nwin',lab:'Uyut',col:'#2E3A66',ico:()=>`<svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><path d="M26 6 A14 14 0 1 0 34 26 A11 11 0 0 1 26 6 Z" fill="#F6E7A8"/><circle cx="12" cy="10" r="1.6" fill="#FBF6EA"/><circle cx="8" cy="18" r="1.2" fill="#FBF6EA"/></svg>`}
];

function nestPou(){
  const nest=$('#pgNest .nest'),sc=$('#nScene');if(!nest||!sc)return;
  nest.classList.add('pou');
  /* eski oda nesneleri: kodları düğmelerde yaşıyor */
  $$('.nobj',sc).forEach(o=>o.remove());
  const egg=typeof growStage==='function'&&growStage()===0;
  const bar=document.createElement('div');bar.className='nbar';bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','Anka ile ne yapalım?');
  if(egg){
    bar.innerHTML=`<button type="button" class="b3 ember negg-go" id="nEggGo">${ic('play',20)} İlk dersi bitir, yumurta çatlasın!</button>`;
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
  const b=e.target.closest('#pgNest #nBird');if(!b||YV.busy||YV.sleep||b.classList.contains('is-egg'))return;
  const svg=$('svg.anka',b);if(!svg)return;
  const now=Date.now();tapLog=tapLog.filter(t=>now-t<1600).concat(now);
  if(tapLog.length>=6){tapLog=[];ankaAct(svg,'spin');setTimeout(()=>{if($('#nBird'))nestBird('wow','act-shake')},700);nestSay('Başım döndü! Yavaş yavaş…');sfx.bad&&sfx.bad();return}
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
