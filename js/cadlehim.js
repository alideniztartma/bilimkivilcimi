/* #BilimKıvılcımı · CAD ile Tasarım (Mekanik 8. ünite) ve Lehim ve Konnektörler (Elektronik 8. ünite) + iki canlı alıştırma:
     {t:'cad', q, bas:{en:30,boy:30,kal:10,delik:0}, hedef:{en:60,boy:40,kal:10,delik:0}, ac:['en','boy'], goster:true, tip}
        ac: çocuğun değiştirebildiği ölçüler (mm). goster: hedef ölçüler ekranda yazar (yoksa sorudan bulunur).
     {t:'lehim', q, adet:2, tip}   basılı tutup ısıt, doğru anda bırak: az ısı soğuk lehim, çok ısı yanık yapar.
        Yanılmak kalp götürmez; aynı noktayı yeniden dener.
   robotatolye.js'ten sonra, egitim.js'ten ÖNCE yüklenir (MEK8 ve ELK8'i egitim.js U'ya ekler). */
'use strict';
(function(){
const C=GK;
const ses=k=>{try{if(typeof sfx==='object'&&sfx[k])sfx[k]()}catch(e){}};
const durum=new WeakMap();
const kl=(v,a,b)=>Math.max(a,Math.min(b,v));

if(!document.getElementById('cl-css')){const st=document.createElement('style');st.id='cl-css';st.textContent=`
.cl-h{margin:0;text-align:center;font:800 .95rem/1.35 var(--body);color:var(--ink)}
.cl-h.kotu{color:var(--garnet)}
.cl-r{display:grid;grid-template-columns:5.2em 1fr 4.2em;align-items:center;gap:8px;font:800 .92rem/1.2 var(--body);color:var(--ink)}
.cl-r input{width:100%;min-height:42px;accent-color:var(--terra)}
.cl-r b{text-align:right;font-variant-numeric:tabular-nums}
.cl-b{justify-self:center;min-height:60px;min-width:min(260px,100%);padding:10px 20px;border:1px solid var(--line);border-bottom:5px solid var(--line);border-radius:14px;background:var(--raised);color:var(--ink);font:800 1.02rem/1.2 var(--body);cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.cl-b.bas{border-color:var(--ember);background:var(--terra-soft);color:var(--terra-ts);transform:translateY(3px);border-bottom-width:2px;margin-bottom:3px}
.cl-b:disabled{opacity:.45;cursor:default}
.cl-b:focus-visible{outline:3px solid var(--focus);outline-offset:2px}
@media(max-height:560px){.clh .xk-stage svg{max-height:170px;margin:auto}}`;document.head.appendChild(st)}

/* ===================== 1) CAD ===================== */
const OLCU={en:{ad:'En',min:20,max:90,adim:10},boy:{ad:'Boy',min:20,max:70,adim:10},kal:{ad:'Kalınlık',min:5,max:30,adim:5},delik:{ad:'Delik',min:0,max:20,adim:5}};
const SIRA=['en','boy','kal','delik'];
/* Eğik bakış: x sağa, y arkaya, z yukarı (mm) */
const iz=(x,y,z,k,ox,oy)=>[ox+(x-y)*.866*k,oy+(x+y)*.5*k-z*k];
function cadSvg(o,h){const k=1.6,cx=180+(o.boy-o.en)*.433*k,cy=107-((o.en+o.boy)*.5*k+o.kal*k+24)/2+o.kal*k;
  const P=(x,y,z)=>iz(x,y,z,k,cx,cy).map(v=>v.toFixed(1)).join(' '),yuz=(a,f)=>`<path d="M${a.join('L')}Z" fill="${f}" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>`;
  const {en:e,boy:b,kal:t,delik:d}=o;let s='';
  for(let i=0;i<=10;i++)s+=`<path d="M${i*36} 0V214M0 ${i*36}H360" stroke="${C.line}" stroke-width="1" opacity=".55"/>`;
  s+=yuz([P(0,b,0),P(e,b,0),P(e,b,t),P(0,b,t)],C.ember)+yuz([P(e,0,0),P(e,b,0),P(e,b,t),P(e,0,t)],C.terra)+yuz([P(0,0,t),P(e,0,t),P(e,b,t),P(0,b,t)],C.gold);
  if(d){const [x,y]=iz(e/2,b/2,t,k,cx,cy);s+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(d*.612*k).toFixed(1)}" ry="${(d*.354*k).toFixed(1)}" fill="${C.ink}"/>`}
  const orta=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],A=iz(0,b,0,k,cx,cy),B=iz(e,b,0,k,cx,cy),D=iz(e,0,0,k,cx,cy),en=orta(A,B),bo=orta(B,D);
  s+=gt(en[0]-12,en[1]+20,e+' mm',{s:13,a:'end'})+gt(bo[0]+12,bo[1]+20,b+' mm',{s:13,a:'start'});
  return `<svg viewBox="0 0 360 214" aria-hidden="true">${s}</svg>`}
const oku=(o,ac)=>ac.map(a=>`${OLCU[a].ad.toLocaleLowerCase('tr')} ${o[a]} mm`).join(', ');
EXT.cad={btn:'Kontrol et',hintFirst:true,
 hint(ex){const o=durum.get(ex);if(!o)return 'Ölçüleri tek tek ayarla.';const a=ex.ac.find(a=>o[a]!==ex.hedef[a]);return a?`${OLCU[a].ad} ${o[a]<ex.hedef[a]?'daha büyük':'daha küçük'} olmalı.`:'Bütün ölçüler tamam görünüyor!'},
 build(ex,c){const {el,o}=c,d=Object.assign({},ex.hedef,ex.bas);let oynadi=false;durum.set(ex,d);
  el.innerHTML=c.qHead(ex,c.top)+`<div class="xk-w xk-ky clh"><div class="xk-stage"><div class="cl-c"></div></div>${ex.goster?`<p class="cl-h">Hedef: ${esc(oku(ex.hedef,ex.ac))}</p>`:''}
   ${ex.ac.map(a=>`<label class="cl-r"><span>${OLCU[a].ad}</span><input type="range" data-a="${a}" min="${OLCU[a].min}" max="${OLCU[a].max}" step="${OLCU[a].adim}" value="${d[a]}"><b></b></label>`).join('')}</div>`;
  const ciz=()=>{$('.cl-c',el).innerHTML=cadSvg(d,ex.hedef);$$('.cl-r',el).forEach(r=>{const a=$('input',r).dataset.a;$('b',r).textContent=d[a]?d[a]+' mm':'yok'});c.ch()};
  $$('.cl-r input',el).forEach(i=>i.addEventListener('input',()=>{d[i.dataset.a]=+i.value;oynadi=true;ses('tick');ciz()}));
  o.ready=()=>oynadi;ciz();
  o.check=()=>{o.done=true;$$('.cl-r input',el).forEach(i=>{i.disabled=true});const y=ex.ac.filter(a=>d[a]!==ex.hedef[a]);
   return {ok:!y.length,ans:y.length?'Doğrusu: '+oku(ex.hedef,y)+'.':'',tip:ex.tip}}
 }};

/* ===================== 2) LEHİM ===================== */
const SOGUK=40,YANIK=72,HIZ=24,T={kat:1};          /* ısı 0-100; saniyede 24 artar: iyi aralık 1,7-3 saniye */
const lehimDurum=i=>i<SOGUK?'soguk':i<=YANIK?'iyi':'yanik';
function lehimSvg(i,n,adet,basili,bitti){const d=lehimDurum(i),erir=kl((i-22)/(SOGUK-22),0,1),r=d==='yanik'?C.ink:C.steel,x=150;
  const uc=basili?`<g><path d="M${x+17} 104L${x+42} 84L${x+124} 22" stroke="${C.steelD}" stroke-width="9" stroke-linecap="round"/><path d="M${x+82} 54L${x+150} 4" stroke="${C.terra}" stroke-width="22" stroke-linecap="round"/><circle cx="${x+17}" cy="104" r="6" fill="${C.ember}"/></g>`:'';
  const duman=basili&&i>30?`<path class="gflow" d="M${x-8} 78q-9 -12 0 -24t0 -24" fill="none" stroke="${d==='yanik'?C.ink:C.steelD}" stroke-width="4" stroke-dasharray="7 5" stroke-linecap="round" opacity=".7"/>`:'';
  return `<svg viewBox="0 0 360 200" aria-hidden="true"><rect x="40" y="118" width="280" height="22" rx="5" fill="${C.olive}" stroke="${C.ink}" stroke-width="3"/><rect x="${x-34}" y="111" width="68" height="9" rx="3" fill="${C.gold}" stroke="${C.ink}" stroke-width="2.5"/>
   <rect x="${x-5}" y="70" width="10" height="92" fill="${C.steel}" stroke="${C.ink}" stroke-width="2.5"/>
   ${erir>0||bitti?`<path d="M${x-10-20*erir} 112Q${x-8} ${108-4*erir} ${x-5} ${108-26*erir}H${x+5}Q${x+8} ${108-4*erir} ${x+10+20*erir} 112Z" fill="${r}" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>${d==='iyi'?`<path d="M${x-11} 106Q${x-8} 98 ${x-7} 92" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`:''}`:''}${duman}${uc}
   <rect x="40" y="168" width="280" height="18" rx="6" fill="${C.sand}" stroke="${C.ink}" stroke-width="2.5"/><rect x="${40+SOGUK*2.8}" y="169.5" width="${(YANIK-SOGUK)*2.8}" height="15" fill="${C.oliveL}"/><rect x="${40+YANIK*2.8}" y="169.5" width="${(100-YANIK)*2.8-2}" height="15" fill="${C.red}" opacity=".75"/>
   <path d="M${40+i*2.8} 162V192" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>${gt(66,32,`${Math.min(n+1,adet)} / ${adet}`,{s:17,c:C.terra})}</svg>`}
const LYAZI={soguk:'Soğuk lehim: yeterince ısınmadı, tutmaz. Biraz daha uzun bas.',yanik:'Çok ısındı, yol yandı! Daha erken bırak.'};
EXT.lehim={btn:'Kontrol et',
 hint(){return 'Göstergedeki çizgi yeşil bölgeye gelince bırak.'},
 build(ex,c){const {el,o}=c,adet=kl(ex.adet|0||1,1,4);let i=0,n=0,basili=false,once=0,dondu=false;
  el.innerHTML=c.qHead(ex,c.top)+`<div class="xk-w xk-ky clh"><div class="xk-stage"><div class="cl-c"></div></div><p class="cl-h" aria-live="polite">Düğmeyi basılı tut, yeşilde bırak.</p><button type="button" class="cl-b">Basılı tut: ısıt</button></div>`;
  const dg=$('.cl-b',el),yz=$('.cl-h',el),ciz=()=>{$('.cl-c',el).innerHTML=lehimSvg(i,n,adet,basili,dondu)};
  const kare=t=>{if(!basili)return;if(!el.isConnected||document.hidden){birak();return}
    const f=once?Math.min(80,t-once):0;once=t;i=Math.min(100,i+HIZ*T.kat*f/1000);ciz();if(i>=100){birak();return}requestAnimationFrame(kare)};
  const bas=()=>{if(o.done||basili||n>=adet)return;i=0;dondu=false;yz.classList.remove('kotu');yz.textContent='Isınıyor…';basili=true;once=0;dg.classList.add('bas');ses('tap');requestAnimationFrame(kare)};
  function birak(){if(!basili)return;basili=false;dondu=true;dg.classList.remove('bas');const d=lehimDurum(i);
    if(d==='iyi'){n++;ses('pick');yz.textContent=n>=adet?'Parlak ve sağlam! Hepsi tamam.':'Parlak ve sağlam! Sıradaki nokta.';if(n>=adet)dg.disabled=true}
    else{ses('bad');yz.classList.add('kotu');yz.textContent=LYAZI[d]}
    ciz();c.ch()}
  dg.addEventListener('pointerdown',e=>{e.preventDefault();try{dg.setPointerCapture(e.pointerId)}catch(_){}bas()});
  ['pointerup','pointercancel','lostpointercapture'].forEach(k=>dg.addEventListener(k,birak));dg.addEventListener('contextmenu',e=>e.preventDefault());
  dg.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();e.stopPropagation();bas()}else if(e.key===' '||e.key==='Enter')e.preventDefault()});
  dg.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();birak()}});dg.addEventListener('blur',birak);
  o.ready=()=>n>=adet;ciz();
  o.check=()=>{o.done=true;return {ok:n>=adet,ans:n>=adet?'':'Bütün noktaları lehimlemelisin.',tip:ex.tip}}
 }};
Object.defineProperty(EXT.lehim,'_t',{value:{T,lehimDurum,OLCU},enumerable:false});

/* ===================== Görseller ===================== */
const ic1=s=>s.replace(/^<svg[^>]*>|<\/svg>$/g,'');
Object.assign(FIG,{
 clAdim:`<svg viewBox="0 0 360 150"><path d="M20 100L62 124L104 100L62 76Z" fill="none" stroke="${C.blue}" stroke-width="3.5" stroke-linejoin="round"/>${gt(62,146,'1. Eskiz çiz',{s:12})}<path d="M138 100L180 124L222 100L180 76Z" fill="none" stroke="${C.blue}" stroke-width="3.5" stroke-linejoin="round"/>${gt(144,122,'40',{s:13,c:C.terra})}${gt(216,122,'40',{s:13,c:C.terra})}${gt(180,146,'2. Ölçü ver',{s:12})}<g stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"><path d="M256 74L298 98V124L256 100Z" fill="${C.ember}"/><path d="M340 74L298 98V124L340 100Z" fill="${C.terra}"/><path d="M256 74L298 50L340 74L298 98Z" fill="${C.gold}"/></g>${gt(298,146,'3. Kalınlık ver',{s:12})}<path class="gflow" d="M108 66H132M226 66H250" stroke="${C.ink}" stroke-width="4" stroke-dasharray="6 5"/></svg>`,
 clDelik:`<svg viewBox="0 0 360 160">${[[90,20,'Delik 3 mm: girmez',C.red],[270,27,'Delik 3,2 mm: rahat girer',C.olive]].map(([x,r,t,k])=>`<rect x="${x-60}" y="14" width="120" height="100" rx="8" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/><circle cx="${x}" cy="64" r="${r}" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/><circle cx="${x}" cy="64" r="20" fill="${C.steel}" stroke="${C.steelD}" stroke-width="3" ${r===20?'':'opacity=".95"'}/>${gt(x,140,t,{s:12,c:k})}`).join('')}${gt(180,156,'Gri: 3 mm cıvata',{s:11,c:'#6B604A'})}</svg>`,
 clLehim:`<svg viewBox="0 0 360 170">${[[20,'Soğuk',C.red,'top gibi, tutmaz'],[55,'İyi',C.olive,'parlak, dağ gibi'],[95,'Yanmış',C.red,'kara, yol kalkmış']].map(([i,t,k,a],n)=>{const x=62+n*118,g=i===20,y=i===95;return `<rect x="${x-46}" y="92" width="92" height="16" rx="4" fill="${C.olive}" stroke="${C.ink}" stroke-width="2.5"/><rect x="${x-28}" y="86" width="56" height="7" rx="2" fill="${y?C.rust:C.gold}" stroke="${C.ink}" stroke-width="2"/><rect x="${x-4}" y="40" width="8" height="78" fill="${C.steel}" stroke="${C.ink}" stroke-width="2"/>${g?`<circle cx="${x+8}" cy="74" r="13" fill="${C.steelD}" stroke="${C.ink}" stroke-width="2.5"/>`:`<path d="M${x-24} 87Q${x-7} 82 ${x-4} 58H${x+4}Q${x+7} 82 ${x+24} 87Z" fill="${y?C.ink:C.steel}" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>`}${gt(x,136,t,{s:14,c:k})}${gt(x,154,a,{s:11,c:'#6B604A'})}`}).join('')}</svg>`,
 clKonnektor:`<svg viewBox="0 0 360 160"><path d="M10 58H96" stroke="${C.red}" stroke-width="8"/><path d="M10 84H96" stroke="${C.ink}" stroke-width="8"/><rect x="92" y="40" width="58" height="62" rx="8" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/><rect x="106" y="32" width="18" height="10" rx="3" fill="${C.ember}" stroke="${C.ink}" stroke-width="2"/><rect x="206" y="40" width="58" height="62" rx="8" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/><path d="M198 58H214M198 84H214" stroke="${C.steelD}" stroke-width="7"/><path d="M262 58H350" stroke="${C.red}" stroke-width="8"/><path d="M262 84H350" stroke="${C.ink}" stroke-width="8"/><path class="gflow" d="M158 71H192" stroke="${C.terra}" stroke-width="4" stroke-dasharray="6 5"/>${gt(115,24,'Tırnak',{s:12,c:C.terra})}${gt(180,130,'Yalnızca tek yönde takılır',{s:14})}${gt(180,150,'Kırmızı artı (+), siyah eksi (−)',{s:12,c:'#6B604A'})}</svg>`,
 clParca:`<svg viewBox="0 0 360 214">${ic1(cadSvg({en:60,boy:40,kal:15,delik:15},{}))}</svg>`
});
})();

/* ===================== MEKANİK 8. ÜNİTE: CAD İLE ROBOT TASARIMI ===================== */
const MEK8={id:'mk8',field:'mekanik',ord:8.7,icon:'printer',title:'CAD ile Robot Tasarımı',desc:'Parçanı önce bilgisayarda yap.',badge:'Tasarım Kaptanı',
 guide:[{h:'CAD nedir?',p:'CAD, parçaları bilgisayarda üç boyutlu çizmektir. Kesmeden ve basmadan önce hataları görürüz.'},
        {h:'Üç adım',p:'Önce düz bir eskiz çiz, sonra ölçü ver, en son kalınlık ver.'},
        {h:'Boşluk bırak',p:'3 mm cıvata tam 3 mm deliğe zor girer. Deliği biraz geniş yaparız.'}],
 gloss:[
  ['CAD','Parçaları bilgisayarda çizip tasarlama.'],
  ['Eskiz','Parçanın düz, kalınlığı olmayan ilk çizimi.'],
  ['Milimetre (mm)','Küçük uzunluk birimi. 10 mm = 1 cm.'],
  ['Montaj','Parçaların bilgisayarda birleştirilmiş hâli.'],
  ['3B yazıcı','Tasarımı kat kat eriterek gerçek parçaya çeviren makine.']],
 lessons:[
 {id:'mkc1',title:'Önce bilgisayarda',ex:[
  {t:'info',fig:'clAdim',h:'Çiz, ölç, kalınlaştır',p:'<b>CAD</b> programında parça üç adımda doğar.',adim:['Düz bir <b>eskiz</b> çiz.','Kenarlara <b>ölçü</b> ver.','<b>Kalınlık</b> ver: çizim gerçek bir parçaya dönüşür.']},
  {t:'cad',q:'İlk parçan! Ölçüleri hedefe getir.',bas:{en:20,boy:20},hedef:{en:60,boy:40,kal:10,delik:0},ac:['en','boy'],goster:true,tip:'En sağa doğru, boy arkaya doğru uzar.'},
  {t:'order',lines:true,q:'CAD adımlarını sırala.',items:['Eskiz çiz','Ölçü ver','Kalınlık ver'],tip:'Kalınlık en son gelir.'},
  {t:'mc',q:'Parçayı kesmeden önce neden bilgisayarda çizeriz?',opts:['Hatayı malzeme harcamadan görürüz','Bilgisayar ısınsın diye','Parça ağırlaşsın diye'],a:0,tip:'Ekranda düzeltmek bedavadır.'},
  {t:'mc',boss:true,q:'Eskiz çizdin ama parça hâlâ kâğıt gibi düz. Hangi adım eksik?',opts:['Kalınlık vermek','Renk vermek','Kaydetmek'],a:0,tip:'Kalınlık verince üç boyutlu olur.'}
 ]},
 {id:'mkc2',title:'Milimetrik iş',ex:[
  {t:'info',h:'Mühendisler milimetre konuşur',p:'CAD’de ölçüler çoğu zaman <b>milimetre</b> ile yazılır. 1 santimetre 10 milimetredir.'},
  {t:'type',q:'Parça 6 cm uzunluğunda. Kaç mm yazarız?',a:['60','altmış'],tip:'6 × 10 = 60.'},
  {t:'cad',q:'Çizimde 5 cm en, 3 cm boy yazıyor. Milimetreye çevirip ayarla.',bas:{en:20,boy:60},hedef:{en:50,boy:30,kal:10,delik:0},ac:['en','boy'],tip:'5 cm = 50 mm, 3 cm = 30 mm.'},
  {t:'tahmin',once:'clParca',sonra:'clDelik',q:'3 mm cıvata, tam 3 mm deliğe girer mi?',opts:['Çok zor girer','Rahatça girer','Delikten düşer'],a:0,neden:'Yazıcı ve matkap kusursuz değildir. Deliği biraz geniş çizeriz, örneğin 3,2 mm.',tip:'İkisi aynı ölçüde olunca hiç boşluk kalmaz.'},
  {t:'line',plain:true,q:'5 mm cıvata için hangi delik en uygun?',lines:['4,8 mm','5 mm','5,3 mm','9 mm'],a:[2],tip:'Biraz geniş olmalı. 9 mm ise çok bol kalır.'},
  {t:'mc',boss:true,q:'Yanlışlıkla 50 mm yerine 50 cm yazdın. Parça ne kadar büyük olur?',opts:['10 kat uzun','2 kat uzun','Aynı kalır'],a:0,tip:'50 cm = 500 mm.'}
 ]},
 {id:'mkc3',title:'Parçalar buluşuyor',ex:[
  {t:'info',h:'Montaj',p:'Parçaları ekranda birleştirmeye <b>montaj</b> denir. İki parça iç içe geçiyorsa program bunu gösterir. Buna <b>çakışma</b> denir.'},
  {t:'cad',q:'Sensör 40 mm geniş. İki yanında 10’ar mm boşluk kalsın. En kaç olmalı?',bas:{en:30},hedef:{en:60,boy:40,kal:10,delik:0},ac:['en'],tip:'10 + 40 + 10 = 60.'},
  {t:'cad',q:'Üstüne 10 mm delik aç, kalınlığı 15 mm yap.',bas:{kal:5,delik:0},hedef:{en:60,boy:50,kal:15,delik:10},ac:['kal','delik'],tip:'Delik kaydırıcısı ortadaki deliğin çapını ayarlar.'},
  {t:'mc',q:'Ekranda motor, tekerleğin içine giriyor. Ne yaparız?',opts:['Yerini ya da ölçüsünü değiştiririz','Görmezden geliriz','Motoru kırarız'],a:0,tip:'Gerçekte iki parça aynı yerde duramaz.'},
  {t:'type',q:'100 mm profilde iki ucundan 20’şer mm içeride birer delik var. Delikler arası kaç mm?',a:['60','altmış'],tip:'100 − 20 − 20 = 60.'},
  {t:'mc',boss:true,q:'Bastığın parça çok ağır oldu ama sağlamlığı fazla bile. Ne denersin?',opts:['İçinden boşluklar çıkarırım','Daha kalın yaparım','Boyarım'],a:0,tip:'Robot parçalarındaki delikler bu yüzdendir: hafif ve yine sağlam.'}
 ]},
 {id:'mkcg',title:'Görev: Sensör tutucu',ex:[
  {t:'info',h:'Çark’ın gözü düşüyor!',p:'Çark’ın mesafe sensörü sallanıyor. Ona bir tutucu tasarlayıp 3B yazıcıda basacağız.'},
  {t:'order',lines:true,q:'İşi sırala.',items:['Sensörü ölç','CAD’de tutucuyu çiz','3B yazıcıda bas','Takıp dene'],tip:'Ölçmeden çizersek parça uymaz.'},
  {t:'cad',q:'Sensör 50 mm geniş, 20 mm boyunda. Her yandan 10 mm pay bırak.',bas:{en:30,boy:20},hedef:{en:70,boy:40,kal:10,delik:0},ac:['en','boy'],tip:'En: 10 + 50 + 10 = 70. Boy: 10 + 20 + 10 = 40.'},
  {t:'type',q:'Yazıcı 1 mm kalınlığı 4 dakikada basıyor. 10 mm kaç dakika sürer?',a:['40','kırk','kirk'],tip:'10 × 4 = 40.'},
  {t:'match',q:'Sorunu çözümüyle eşleştir.',pairs:[['Cıvata girmiyor','Deliği biraz genişlet'],['Parça esniyor','Kalınlaştır'],['Sensör sığmıyor','Eni artır'],['Çok ağır','İçini boşalt']]},
  {t:'mc',boss:true,q:'İlk bastığın tutucu 1 mm dar geldi. Ne yaparsın?',opts:['Çizimde ölçüyü düzeltip yeniden basarım','Sensörü keserim','Vazgeçerim'],a:0,tip:'İlk denemede tutmaması çok normaldir. Ölçüyü değiştirmek bir dakika sürer.'}
 ]}
],
 kupa:[
  {t:'mc',q:'CAD ne işe yarar?',opts:['Parçayı bilgisayarda tasarlamaya','Metal kesmeye','Pil ölçmeye','Müzik yapmaya'],a:0},
  {t:'type',q:'8 cm kaç mm eder?',a:['80','seksen']},
  {t:'cad',q:'20 mm’lik parça için her yanda 10 mm pay bırak: en kaç olur?',bas:{en:70},hedef:{en:40,boy:40,kal:10,delik:0},ac:['en'],tip:'10 + 20 + 10 = 40.'},
  {t:'mc',q:'4 mm cıvata için delik nasıl çizilir?',opts:['4 mm’den biraz geniş','4 mm’den dar','Tam 4 mm','Kare'],a:0},
  {t:'order',lines:true,q:'Sırala.',items:['Eskiz','Ölçü','Kalınlık']},
  {t:'mc',q:'İki parça ekranda iç içe geçiyorsa buna ne denir?',opts:['Çakışma','Eskiz','Döngü','Lehim'],a:0}
 ]};

/* ===================== ELEKTRONİK 8. ÜNİTE: LEHİM VE KONNEKTÖRLER ===================== */
const ELK8={id:'ek8',field:'elektronik',ord:11.7,icon:'bolt',title:'Lehim ve Konnektörler',desc:'Kabloları sağlam bağla.',badge:'Bağlantı Ustası',
 guide:[{h:'Lehim nedir?',p:'Lehim, ısınınca eriyen bir metaldir. Soğuyunca iki parçayı hem tutar hem de elektriği iletir.'},
        {h:'Önce güvenlik',p:'Havyanın ucu yaklaşık 350 derecedir. Lehim her zaman bir büyükle, gözlükle ve havadar yerde yapılır.'},
        {h:'Konnektör',p:'Sık sökülen yerlere lehim yerine konnektör takarız. Böylece kablo kolayca çıkar ve ters takılmaz.'}],
 gloss:[
  ['Lehim','Isınınca eriyip parçaları birbirine bağlayan metal tel.'],
  ['Havya','Lehimi eriten, ucu çok ısınan alet.'],
  ['Soğuk lehim','Yeterince ısınmadığı için sağlam tutmayan lehim.'],
  ['Konnektör','Kabloları söküp takmayı sağlayan parça.'],
  ['Makaron','Isıtınca büzülüp kabloyu saran plastik boru.']],
 lessons:[
 {id:'ekl1',title:'Lehimle tanış',ex:[
  {t:'info',h:'Eriyen metal',p:'<b>Lehim</b> ince bir metal teldir. <b>Havya</b> onu eritir. Soğuyunca kabloyla kartı birbirine bağlar ve elektriği iletir.'},
  {t:'ayir',guvenlik:true,q:'Lehim yaparken hangisi güvenli?',kutular:['Güvenli','Tehlikeli'],ogeler:[['Yanımda bir büyük var',0],['Havyanın ucuna dokunmak',1],['Gözlük takmak',0],['Pencereyi açmak',0],['Havyayı masaya bırakıp gitmek',1]],tip:'Havyanın ucu yaklaşık 350 derecedir ve kapatınca da uzun süre sıcak kalır.'},
  {t:'mc',guvenlik:true,q:'Havyayı elinden bırakacaksın. Nereye koyarsın?',opts:['Kendi standına','Masanın üstüne','Kabloların yanına'],a:0,tip:'Sıcak uç masayı ve kabloları yakar.'},
  {t:'match',q:'Eşleştir.',pairs:[['Havya','Isıtır'],['Lehim teli','Erir ve bağlar'],['Stand','Sıcak havyayı tutar'],['Gözlük','Gözü korur']]},
  {t:'mc',boss:true,q:'Yapıştırıcı yerine neden lehim kullanırız?',opts:['Lehim elektriği iletir','Lehim daha renklidir','Yapıştırıcı çok ağırdır'],a:0,tip:'Yapıştırıcı tutar ama elektrik geçirmez.'}
 ]},
 {id:'ekl2',title:'Doğru an',ex:[
  {t:'info',fig:'clLehim',h:'Az da olmaz, çok da',p:'İyi lehim <b>parlaktır</b> ve küçük bir dağa benzer.',adim:['Az ısınırsa top gibi kalır, tutmaz: <b>soğuk lehim</b>.','Çok ısınırsa kartın yolu yanar.','Doğru süre 2–3 saniyedir.']},
  {t:'lehim',q:'Basılı tut, gösterge yeşile gelince bırak!',adet:2,tip:'İyi lehim 2–3 saniyede olur.'},
  {t:'order',lines:true,q:'Lehim adımlarını sırala.',items:['Havyayla bacağı ve yolu ısıt','Lehim telini değdir','Teli çek','Havyayı çek'],tip:'Önce ısıt, sonra lehimi ver. Havya en son çekilir.'},
  {t:'mc',q:'LED bazen yanıyor, kabloyu kıpırdatınca sönüyor. En olası neden ne?',opts:['Soğuk lehim','Fazla ışık','Pilin rengi'],a:0,tip:'Soğuk lehim tam tutmaz, bağlantı gidip gelir.'},
  {t:'lehim',q:'Üç bacağı da parlak lehimle!',adet:3,tip:'Acele etme ama fazla da bekleme.'},
  {t:'mc',boss:true,q:'İki komşu bacağın lehimi birbirine değmiş. Ne olabilir?',opts:['Kısa devre olur','LED daha parlak yanar','Hiçbir şey olmaz'],a:0,tip:'Birbirine değmemesi gereken iki yol birleşmiş olur. Pil takmadan önce temizlenir.'}
 ]},
 {id:'ekl3',title:'Tak çıkar: konnektör',ex:[
  {t:'info',fig:'clKonnektor',h:'Ters takılmaz',p:'<b>Konnektör</b> kabloyu söküp takmayı sağlar. Tırnağı sayesinde yalnızca <b>tek yönde</b> girer, böylece artı ile eksi karışmaz.'},
  {t:'ayir',q:'Buraya lehim mi, konnektör mü?',kutular:['Lehim','Konnektör'],ogeler:[['Sık değişen robot pili',1],['Karttaki LED’in bacağı',0],['Sökülüp takılan motor',1],['Hiç sökülmeyen direnç',0]],tip:'Sık sökülen yer konnektör ister.'},
  {t:'spot',q:'Konnektörün ters takılmasını önleyen parçaya dokun.',img:'clKonnektor',spots:[[115,37,'Tırnak'],[50,58,'Kırmızı kablo'],[306,84,'Siyah kablo']],a:0,tip:'Konnektörün üstündeki küçük çıkıntı.'},
  {t:'mc',guvenlik:true,q:'Kablonun plastiği soyulmuş, içindeki tel görünüyor. Ne yaparız?',opts:['Pili çıkarıp bir büyükle makaron ya da bant takarız','Olduğu gibi bırakırız','Suyla yıkarız'],a:0,tip:'Açık tel başka bir tele değerse kısa devre olur.'},
  {t:'mc',q:'Konnektör girmiyor. Ne yaparsın?',opts:['Yönünü kontrol ederim','Çekiçle vururum','Tırnağını keserim'],a:0,tip:'Zorlamak yerine tırnağa bak: muhtemelen ters tutuyorsun.'},
  {t:'mc',boss:true,q:'Kabloyu sökerken nereden tutarız?',opts:['Konnektörün gövdesinden','Kablodan çekerek','Ucundan ısırarak'],a:0,tip:'Kablodan çekersen tel içeriden kopabilir.'}
 ]},
 {id:'eklg',title:'Görev: Kopan kablo',ex:[
  {t:'info',h:'Yarışa on dakika!',p:'Çark’ın sol tekeri dönmüyor: motor kablosu kopmuş. Ekiple birlikte onarma zamanı.'},
  {t:'order',lines:true,q:'Onarımı sırala.',items:['Pili çıkar','Kopan yeri bul','Lehimle','Makaronla kapat','Pili takıp dene'],tip:'Elektrik varken asla lehim yapılmaz.'},
  {t:'lehim',q:'Motorun iki ucunu lehimle.',adet:2,tip:'Yeşil bölgede bırak.'},
  {t:'line',plain:true,q:'Çark hâlâ dönmüyor. Kontrol listesinde hangisi hata?',lines:['Pil dolu','Kırmızı artıya, siyah eksiye bağlı','Konnektör yarım takılı','Lehim parlak'],a:[2],tip:'Konnektör "tık" diye oturmalı.'},
  {t:'type',q:'Robotta 4 motor var. Her motor 2 noktadan lehimleniyor. Toplam kaç lehim noktası olur?',a:['8','sekiz'],tip:'4 × 2 = 8.'},
  {t:'mc',boss:true,q:'Motor kablosu her maçta aynı yerden kopuyor. En iyi çözüm ne?',opts:['Kabloyu gövdeye sabitleyip gerilmesini önlemek','Daha çok lehim koymak','Motoru sökmek'],a:0,tip:'Kopmanın nedeni çekilmek. Kabloyu sabitleyince lehime yük binmez.'}
 ]}
],
 kupa:[
  {t:'mc',guvenlik:true,q:'Lehim yaparken hangisi şarttır?',opts:['Yanımda bir büyük olması','Müzik açık olması','Işığın kapalı olması','Elin ıslak olması'],a:0},
  {t:'mc',q:'İyi bir lehim nasıl görünür?',opts:['Parlak, küçük bir dağ gibi','Kapkara','Top gibi','Tüylü'],a:0},
  {t:'lehim',q:'Bir nokta lehimle.',adet:1},
  {t:'mc',q:'Soğuk lehim neden kötüdür?',opts:['Sağlam tutmaz, bağlantı gider gelir','Eli üşütür','Çok parlaktır','Ağırdır'],a:0},
  {t:'mc',q:'Konnektörün tırnağı ne işe yarar?',opts:['Ters takılmayı önler','Işık verir','Kabloyu keser','Pili şarj eder'],a:0},
  {t:'mc',guvenlik:true,q:'Onarıma başlamadan ilk ne yapılır?',opts:['Pil çıkarılır','Motor çalıştırılır','Lehim eritilir','Kablo çekilir'],a:0}
 ]};
