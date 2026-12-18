/* #BilimKıvılcımı · Elektronik müfredatı: 5 ünite, 15 ders
   1 Elektroniği Tanıyalım · 2 Elektrik Devrelerinin Temelleri · 3 Elektronik Devre Elemanları
   4 Sensörler ve Elektronik Kontrol · 5 Elektronik Tasarım ve Uygulamalar
   temel-elektronik.js'ten (teCircuit ve te* görselleri) SONRA, egitim.js'ten ÖNCE yüklenir.
   Üniteler ELK dizisinde durur. Kupa kayıtları ünite sırasına bağlı olduğu için U'ya eski elektronik
   ünitelerinin yerlerinde eklenir: ELK[2..4] egitim.js içinde (e1-e3'ün yeri), ELK[0..1] egitim.js'in sonunda (te1-te2'nin yeri). */
'use strict';

/* ---------- Hareket stilleri ---------- */
(function(){
  const st=document.createElement('style');
  st.textContent=
  '.ekGlow{animation:ekGlow 1.6s ease-in-out infinite}@keyframes ekGlow{0%,100%{opacity:.22}50%{opacity:.5}}'+
  '.ekFill{transform-box:fill-box;transform-origin:50% 100%;animation:ekFill 3.2s ease-in infinite}@keyframes ekFill{0%{transform:scaleY(.05)}80%{transform:scaleY(1)}86%,100%{transform:scaleY(.05)}}'+
  '.ekFlash{animation:ekFlash 3.2s linear infinite}@keyframes ekFlash{0%,80%{opacity:0}84%{opacity:1}92%,100%{opacity:0}}'+
  '.ekWave{animation:ekWave 1.8s linear infinite}@keyframes ekWave{0%{transform:translateX(0);opacity:1}90%{opacity:.9}100%{transform:translateX(150px);opacity:0}}'+
  '.ekWave2{animation-delay:.6s}.ekWave3{animation-delay:1.2s}'+
  '.ekDrop{animation:ekDrop 1.2s ease-in infinite}@keyframes ekDrop{0%{transform:translateY(0);opacity:1}100%{transform:translateY(34px);opacity:0}}'+
  '.ekRun{animation:ekRun 2.4s linear infinite}@keyframes ekRun{to{transform:translateX(56px)}}'+
  '.ekPush{animation:ekPush 2.4s ease-in-out infinite}@keyframes ekPush{0%,100%{transform:translateX(0)}50%{transform:translateX(9px)}}'+
  '.ekPull{animation:ekPull 2.4s ease-in-out infinite}@keyframes ekPull{0%,100%{transform:translateX(0)}50%{transform:translateX(-9px)}}'+
  '@media (prefers-reduced-motion:reduce){.ekGlow,.ekFill,.ekFlash,.ekWave,.ekDrop,.ekRun,.ekPush,.ekPull{animation:none}}';
  document.head.appendChild(st);
})();

/* ---------- Görsel yardımcıları ---------- */
const ekMut=(x,y,s,o)=>gt(x,y,s,Object.assign({s:10,w:600,c:'#6B604A'},o||{}));
/* Dikey pil: (x,y) merkez */
const ekBat=(x,y)=>`<rect x="${x-20}" y="${y-26}" width="40" height="52" rx="7" fill="${GK.ink}"/><rect x="${x-8}" y="${y-32}" width="16" height="7" rx="2" fill="${GK.red}"/>${gt(x,y-6,'+',{s:18,c:GK.gold})}${gt(x,y+18,'−',{s:18,c:GK.cream})}`;
/* Lamba (devre üstünde, merkezden): on yanık, br bozuk */
const ekLamp=(x,y,on,br)=>`${on?`<circle class="ekGlow" cx="${x}" cy="${y}" r="30" fill="${GK.ember}"/>`:''}<circle cx="${x}" cy="${y}" r="18" fill="${on?GK.gold:GK.sand}" stroke="${GK.ink}" stroke-width="3"/>`+
  (br?`<path d="M${x-9} ${y-9}L${x+9} ${y+9}M${x+9} ${y-9}L${x-9} ${y+9}" stroke="${GK.red}" stroke-width="3.5" stroke-linecap="round"/>`
     :`<path d="M${x-8} ${y+6}L${x-4} ${y-5}L${x} ${y+3}L${x+4} ${y-5}L${x+8} ${y+6}" fill="none" stroke="${on?GK.terra:GK.steelD}" stroke-width="2.5" stroke-linejoin="round"/>`);
const ekWire=(d,flow)=>`<path d="${d}" fill="none" stroke="${GK.ink}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`+(flow?`<path class="gflow" d="${d}" fill="none" stroke="${GK.yellow}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 13"/>`:'');
const ekArrow=(x1,x2,y,c)=>`<path d="M${x1} ${y}H${x2-8}" stroke="${c||GK.terra}" stroke-width="4" stroke-linecap="round"/><path d="M${x2-14} ${y-8}L${x2-2} ${y}L${x2-14} ${y+8}" fill="none" stroke="${c||GK.terra}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;

/* Seri devre: iki lamba tek halkada */
function ekSeri(br,cap,capc){
  const d='M60 66V36H300V150H60V118',on=!br;
  return `<svg viewBox="0 0 360 192">${ekWire(d,on)}${ekBat(60,92)}${ekLamp(150,36,on,false)}${ekLamp(240,36,on,br)}
  ${gt(150,78,'Lamba 1',{s:12})}${gt(240,78,br?'Bozuk!':'Lamba 2',{s:12,c:br?GK.red:GK.ink})}${gt(26,96,'Pil',{s:12,a:'end'})}
  ${gt(180,184,cap,{s:13,c:capc||GK.terra})}</svg>`;
}
/* Paralel devre: iki lamba ayrı kollarda */
function ekParalel(br,cap,capc){
  const a='M50 66V30H170V158H50V118',b='M50 66V30H290V158H50V118';
  return `<svg viewBox="0 0 360 192">${ekWire(b,false)}${ekWire(a,false)}
  <path class="gflow" d="${a}" fill="none" stroke="${GK.yellow}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 13"/>
  ${br?'':`<path class="gflow" d="${b}" fill="none" stroke="${GK.yellow}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 13"/>`}
  ${ekBat(50,92)}${ekLamp(170,94,true,false)}${ekLamp(290,94,!br,br)}
  ${gt(200,98,'1',{s:13,a:'start'})}${br?gt(290,64,'Bozuk!',{s:13,c:GK.red}):gt(320,98,'2',{s:13,a:'start'})}${gt(16,96,'Pil',{s:12,a:'end'})}
  ${gt(180,184,cap,{s:13,c:capc||GK.terra})}</svg>`;
}
/* Direnç gövdesi: renkli halkalar */
const ekRes=(x,y)=>`<path d="M${x-58} ${y}H${x+58}" stroke="${GK.steelD}" stroke-width="4" stroke-linecap="round"/><rect x="${x-32}" y="${y-13}" width="64" height="26" rx="12" fill="#E2C792" stroke="${GK.ink}" stroke-width="2.5"/>`+
  [[-18,'#8E5A2B'],[-7,GK.ink],[4,GK.red],[20,GK.gold]].map(([dx,c])=>`<rect x="${x+dx}" y="${y-12}" width="6" height="24" fill="${c}"/>`).join('');

/* ---------- Yeni görseller ---------- */
Object.assign(FIG,{
 /* Elektrik ve elektronik: lamba sadece yanar, telefon karar verir */
 ekElektronik:`<svg viewBox="0 0 360 190">
  ${gt(90,20,'Sadece elektrik',{s:13,c:GK.steelD})}${gt(270,20,'Elektronik',{s:13,c:GK.terra})}
  <circle class="ekGlow" cx="90" cy="82" r="38" fill="${GK.ember}"/><circle cx="90" cy="80" r="26" fill="${GK.gold}" stroke="${GK.ink}" stroke-width="3"/><rect x="79" y="104" width="22" height="14" rx="3" fill="${GK.steel}" stroke="${GK.ink}" stroke-width="2"/>
  ${gt(90,142,'Açık ya da kapalı',{s:12})}${ekMut(90,158,'Tek bir iş yapar')}
  <path d="M180 34V170" stroke="${GK.line}" stroke-width="2" stroke-dasharray="4 6"/>
  <rect x="236" y="34" width="68" height="100" rx="11" fill="${GK.ink}"/><rect x="242" y="42" width="56" height="80" rx="4" fill="#8FB8D0"/>
  ${[[250,52,GK.red],[272,52,GK.green],[250,74,GK.gold],[272,74,GK.blue],[250,96,GK.olive],[272,96,GK.ember]].map(([x,y,c])=>`<rect x="${x}" y="${y}" width="16" height="16" rx="4" fill="${c}"/>`).join('')}
  <rect class="gblink" x="262" y="112" width="16" height="4" rx="2" fill="${GK.cream}"/>
  ${gt(270,152,'Düşünür, karar verir',{s:12})}${ekMut(270,168,'Milyonlarca minik parça')}</svg>`,

 /* Yükler: atom ve çekme/itme */
 ekYuk:`<svg viewBox="0 0 360 190">${gt(88,18,'Atomun içi',{s:13,c:GK.terra})}
  <circle cx="88" cy="96" r="58" fill="none" stroke="${GK.line}" stroke-width="2" stroke-dasharray="3 5"/>
  <g class="gorbit" style="transform-origin:88px 96px"><circle cx="88" cy="38" r="11" fill="${GK.blue}" stroke="${GK.ink}" stroke-width="2"/>${gt(88,43,'−',{s:15,c:GK.cream})}<circle cx="88" cy="154" r="11" fill="${GK.blue}" stroke="${GK.ink}" stroke-width="2"/>${gt(88,159,'−',{s:15,c:GK.cream})}</g>
  <circle cx="80" cy="92" r="13" fill="${GK.red}" stroke="${GK.ink}" stroke-width="2"/>${gt(80,97,'+',{s:15,c:GK.cream})}<circle cx="97" cy="102" r="13" fill="${GK.red}" stroke="${GK.ink}" stroke-width="2"/>${gt(97,107,'+',{s:15,c:GK.cream})}
  ${ekMut(88,180,'Elektron (−) dışarıda döner')}
  ${gt(268,30,'Zıtlar çeker',{s:13,c:GK.olive})}
  <g class="ekPush"><circle cx="228" cy="58" r="15" fill="${GK.red}" stroke="${GK.ink}" stroke-width="2"/>${gt(228,64,'+',{s:17,c:GK.cream})}</g>
  <g class="ekPull"><circle cx="308" cy="58" r="15" fill="${GK.blue}" stroke="${GK.ink}" stroke-width="2"/>${gt(308,64,'−',{s:17,c:GK.cream})}</g>
  ${gt(268,110,'Aynılar iter',{s:13,c:GK.red})}
  <g class="ekPull"><circle cx="238" cy="140" r="15" fill="${GK.blue}" stroke="${GK.ink}" stroke-width="2"/>${gt(238,146,'−',{s:17,c:GK.cream})}</g>
  <g class="ekPush"><circle cx="298" cy="140" r="15" fill="${GK.blue}" stroke="${GK.ink}" stroke-width="2"/>${gt(298,146,'−',{s:17,c:GK.cream})}</g></svg>`,

 /* Su benzetmesi: kule = gerilim, akış = akım, çark = enerji */
 ekAkim:`<svg viewBox="0 0 360 200">
  <rect x="30" y="26" width="70" height="62" rx="6" fill="${GK.blue}" stroke="${GK.ink}" stroke-width="3"/><rect x="34" y="40" width="62" height="44" rx="3" fill="#8FB8D0"/>
  <path d="M42 88V150M88 88V150" stroke="${GK.ink}" stroke-width="5"/>
  ${gt(65,18,'Su kulesi',{s:12})}${gt(65,170,'Gerilim (V)',{s:13,c:GK.terra})}${ekMut(65,185,'İtme gücü')}
  <path d="M100 72H200V132H236" fill="none" stroke="${GK.ink}" stroke-width="16" stroke-linejoin="round"/>
  <path class="gflow" d="M100 72H200V132H236" fill="none" stroke="#8FB8D0" stroke-width="7" stroke-linejoin="round" stroke-dasharray="6 8"/>
  ${gt(150,58,'Akım (A)',{s:13,c:GK.terra})}${ekMut(150,100,'Ne kadar akıyor?')}
  <g class="gspin" style="transform-origin:282px 128px;animation-duration:2.2s"><circle cx="282" cy="128" r="36" fill="${GK.gold}" stroke="${GK.ink}" stroke-width="3"/>${[0,45,90,135].map(a=>`<path d="M246 128H318" stroke="${GK.ink}" stroke-width="5" transform="rotate(${a} 282 128)"/>`).join('')}<circle cx="282" cy="128" r="8" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="2"/></g>
  ${gt(282,80,'Çark döner',{s:12})}${gt(282,184,'Enerji iş yapar',{s:13,c:GK.terra})}</svg>`,

 /* Devre sembolleri */
 ekSembol:`<svg viewBox="0 0 360 200">${gt(180,16,'Mühendislerin gizli alfabesi',{s:13,c:GK.terra})}
  ${[[60,52,'Pil',`<path d="M30 52H52M68 52H90" stroke="${GK.ink}" stroke-width="3"/><path d="M52 34V70" stroke="${GK.ink}" stroke-width="4"/><path d="M68 42V62" stroke="${GK.ink}" stroke-width="7"/>`],
     [180,52,'Lamba',`<path d="M140 52H164M196 52H220" stroke="${GK.ink}" stroke-width="3"/><circle cx="180" cy="52" r="16" fill="none" stroke="${GK.ink}" stroke-width="3"/><path d="M169 41L191 63M191 41L169 63" stroke="${GK.ink}" stroke-width="3"/>`],
     [300,52,'Anahtar',`<path d="M262 52H284M316 52H338" stroke="${GK.ink}" stroke-width="3"/><circle cx="284" cy="52" r="3.5" fill="${GK.ink}"/><circle cx="316" cy="52" r="3.5" fill="${GK.ink}"/><path d="M284 52L312 36" stroke="${GK.ink}" stroke-width="3" stroke-linecap="round"/>`],
     [60,138,'Direnç',`<path d="M24 138H36L42 126L52 150L62 126L72 150L80 138H96" fill="none" stroke="${GK.ink}" stroke-width="3" stroke-linejoin="round"/>`],
     [180,138,'LED',`<path d="M140 138H166M190 138H220" stroke="${GK.ink}" stroke-width="3"/><path d="M166 124V152L190 138Z" fill="${GK.red}" stroke="${GK.ink}" stroke-width="2.5" stroke-linejoin="round"/><path d="M190 124V152" stroke="${GK.ink}" stroke-width="3"/><path d="M188 118L198 108M196 124L206 114" stroke="${GK.ember}" stroke-width="2.5" stroke-linecap="round"/>`],
     [300,138,'Motor',`<path d="M262 138H284M316 138H338" stroke="${GK.ink}" stroke-width="3"/><circle cx="300" cy="138" r="16" fill="none" stroke="${GK.ink}" stroke-width="3"/>${gt(300,144,'M',{s:15})}`]
    ].map(([x,y,t,s])=>s+gt(x,y+44,t,{s:13})).join('')}</svg>`,

 /* Direnç: dar boru benzetmesi */
 ekDirenc:`<svg viewBox="0 0 360 190">${ekRes(180,40)}${gt(180,78,'Direnç',{s:14,c:GK.terra})}${ekMut(180,94,'Renkli halkalar değerini söyler')}
  <path d="M20 140H130L160 132H230L250 140H340" fill="none" stroke="${GK.ink}" stroke-width="3"/>
  <rect x="20" y="118" width="110" height="44" fill="#8FB8D0" stroke="${GK.ink}" stroke-width="3"/><rect x="130" y="132" width="100" height="16" fill="#8FB8D0" stroke="${GK.ink}" stroke-width="3"/><rect x="230" y="118" width="110" height="44" fill="#8FB8D0" stroke="${GK.ink}" stroke-width="3"/>
  <path class="gflow" d="M24 140H336" stroke="${GK.blue}" stroke-width="4" stroke-dasharray="6 8"/>
  ${gt(75,180,'Geniş boru',{s:12})}${gt(180,124,'Daralma',{s:12,c:GK.red})}${gt(285,180,'Akış azaldı',{s:12})}</svg>`,

 /* Kondansatör: kova dolar, bir anda boşalır */
 ekKondansator:`<svg viewBox="0 0 360 190">
  <rect x="58" y="44" width="56" height="78" rx="12" fill="${GK.blue}" stroke="${GK.ink}" stroke-width="3"/><rect x="98" y="44" width="10" height="78" fill="${GK.steel}"/>${gt(103,90,'−',{s:14,c:GK.ink})}
  <path d="M74 122V160M98 122V152" stroke="${GK.steelD}" stroke-width="4" stroke-linecap="round"/>${gt(86,30,'Kondansatör',{s:13,c:GK.terra})}
  ${ekArrow(140,200,84)}
  <path d="M220 56L230 150H300L310 56" fill="#FFF" stroke="${GK.ink}" stroke-width="3" stroke-linejoin="round"/>
  <rect class="ekFill" x="224" y="64" width="82" height="84" fill="${GK.yellow}" opacity=".85" clip-path="url(#ekKova)"/>
  <clipPath id="ekKova"><path d="M222 58L231 148H299L308 58Z"/></clipPath>
  <path d="M220 56L230 150H300L310 56" fill="none" stroke="${GK.ink}" stroke-width="3" stroke-linejoin="round"/>
  <g class="ekFlash"><circle cx="265" cy="100" r="44" fill="${GK.cream}" opacity=".9"/>${gt(265,106,'FLAŞ!',{s:16,c:GK.terra})}</g>
  ${gt(265,40,'Elektrik kovası',{s:12})}${gt(180,182,'Yavaş yavaş dolar, bir anda boşalır',{s:13,c:GK.terra})}</svg>`,

 /* LED ve diyot */
 ekLed:`<svg viewBox="0 0 360 200">
  <circle class="ekGlow" cx="80" cy="62" r="44" fill="${GK.red}"/>
  <path d="M58 92V58A22 22 0 0 1 102 58V92Z" fill="#E25A48" stroke="${GK.ink}" stroke-width="3"/><rect x="52" y="90" width="56" height="9" rx="2" fill="#C8473A" stroke="${GK.ink}" stroke-width="2"/>
  <path d="M70 99V176" stroke="${GK.steelD}" stroke-width="4" stroke-linecap="round"/><path d="M90 99V150" stroke="${GK.steelD}" stroke-width="4" stroke-linecap="round"/>
  ${gt(62,192,'Uzun: +',{s:12,a:'end',c:GK.red})}${gt(98,166,'Kısa: −',{s:12,a:'start',c:GK.blue})}${gt(80,16,'LED',{s:14,c:GK.terra})}
  ${gt(262,22,'Diyot: tek yönlü kapı',{s:13,c:GK.terra})}
  <path d="M190 70H340" stroke="${GK.ink}" stroke-width="5"/><path d="M250 50V90L278 70Z" fill="${GK.gold}" stroke="${GK.ink}" stroke-width="3" stroke-linejoin="round"/><path d="M278 50V90" stroke="${GK.ink}" stroke-width="4"/>
  <g class="ekRun"><circle cx="200" cy="70" r="6" fill="${GK.yellow}" stroke="${GK.ink}" stroke-width="1.5"/></g>
  ${ekArrow(200,330,112,GK.olive)}${gt(265,132,'Bu yönde geçer',{s:12,c:GK.olive})}
  <path d="M330 160H208" stroke="${GK.red}" stroke-width="4" stroke-linecap="round"/><path d="M220 152L208 160L220 168" fill="none" stroke="${GK.red}" stroke-width="4" stroke-linecap="round"/><path d="M256 150L274 170M274 150L256 170" stroke="${GK.red}" stroke-width="4" stroke-linecap="round"/>
  ${gt(265,190,'Ters yönde geçemez',{s:12,c:GK.red})}</svg>`,

 /* Transistör: küçük akım büyük akımı açar */
 ekTransistor:`<svg viewBox="0 0 360 200">
  <path d="M30 100V54A30 30 0 0 1 90 54V100Z" fill="${GK.ink}"/><rect x="34" y="74" width="52" height="4" fill="#4A4A40"/>
  <path d="M44 100V160M60 100V160M76 100V160" stroke="${GK.steelD}" stroke-width="4" stroke-linecap="round"/>
  ${gt(44,178,'E',{s:13})}${gt(60,178,'B',{s:13,c:GK.terra})}${gt(76,178,'C',{s:13})}${gt(60,196,'3 bacak',{s:11,w:600,c:'#6B604A'})}${gt(60,13,'Transistör',{s:13,c:GK.terra})}
  <path d="M130 130H350" stroke="${GK.ink}" stroke-width="22"/><path class="gflow" d="M134 130H346" stroke="${GK.yellow}" stroke-width="8" stroke-dasharray="1 13" stroke-linecap="round"/>
  <rect x="222" y="104" width="34" height="52" rx="5" fill="${GK.steel}" stroke="${GK.ink}" stroke-width="3"/>
  <g class="gbob"><path d="M239 104V66" stroke="${GK.ink}" stroke-width="5"/><rect x="218" y="56" width="42" height="12" rx="5" fill="${GK.red}" stroke="${GK.ink}" stroke-width="2"/></g>
  <path d="M150 62H212" stroke="${GK.gold}" stroke-width="3" stroke-dasharray="4 5"/>${gt(150,52,'Küçük sinyal',{s:12,a:'start'})}
  ${gt(240,170,'Büyük akım geçer',{s:13,c:GK.terra})}${ekMut(240,186,'Minik bir dokunuş, dev bir musluk')}</svg>`,

 /* Sensör çeşitleri */
 ekSensorler:`<svg viewBox="0 0 360 190">
  <rect x="10" y="14" width="80" height="128" rx="10" fill="${GK.cream}" stroke="${GK.line}" stroke-width="2"/>
  <g class="gspin" style="transform-origin:50px 52px;animation-duration:6s">${[0,1,2,3,4,5,6,7].map(i=>`<path d="M50 30V24" stroke="${GK.ember}" stroke-width="3" stroke-linecap="round" transform="rotate(${i*45} 50 52)"/>`).join('')}</g><circle cx="50" cy="52" r="14" fill="${GK.gold}" stroke="${GK.ink}" stroke-width="2"/>
  <circle cx="50" cy="104" r="14" fill="#E9B7A0" stroke="${GK.ink}" stroke-width="2"/><path d="M42 98Q46 104 50 98T58 98M42 108Q46 114 50 108T58 108" fill="none" stroke="${GK.garnet}" stroke-width="2"/>
  ${gt(50,162,'Işık',{s:13})}
  <rect x="100" y="14" width="80" height="128" rx="10" fill="${GK.cream}" stroke="${GK.line}" stroke-width="2"/>
  <rect x="133" y="30" width="14" height="70" rx="7" fill="#FFF" stroke="${GK.ink}" stroke-width="2.5"/><circle cx="140" cy="110" r="14" fill="${GK.red}" stroke="${GK.ink}" stroke-width="2.5"/><rect class="gbob" x="136" y="58" width="8" height="48" rx="4" fill="${GK.red}"/>
  ${gt(140,162,'Sıcaklık',{s:13})}
  <rect x="190" y="14" width="80" height="128" rx="10" fill="${GK.cream}" stroke="${GK.line}" stroke-width="2"/>
  <rect x="200" y="62" width="60" height="30" rx="4" fill="${GK.blue}" stroke="${GK.ink}" stroke-width="2"/><circle cx="216" cy="77" r="10" fill="${GK.steel}" stroke="${GK.ink}" stroke-width="2"/><circle cx="244" cy="77" r="10" fill="${GK.steel}" stroke="${GK.ink}" stroke-width="2"/>
  <path class="gcone" d="M214 50Q230 38 246 50M208 40Q230 22 252 40" fill="none" stroke="${GK.ember}" stroke-width="3" stroke-linecap="round"/>
  ${gt(230,162,'Mesafe',{s:13})}
  <rect x="280" y="14" width="70" height="128" rx="10" fill="${GK.cream}" stroke="${GK.line}" stroke-width="2"/>
  <rect x="295" y="80" width="40" height="30" rx="5" fill="${GK.ink}"/><g class="gbob"><circle cx="315" cy="78" r="12" fill="${GK.red}" stroke="${GK.ink}" stroke-width="2"/></g>
  ${gt(315,162,'Dokunma',{s:13})}${ekMut(180,182,'Cihazların göz, kulak ve derisi')}</svg>`,

 /* Mesafe sensörü: yarasa gibi ses yollar */
 ekMesafe:`<svg viewBox="0 0 360 190">
  <rect x="14" y="66" width="62" height="40" rx="5" fill="${GK.blue}" stroke="${GK.ink}" stroke-width="2.5"/><circle cx="32" cy="86" r="12" fill="${GK.steel}" stroke="${GK.ink}" stroke-width="2"/><circle cx="58" cy="86" r="12" fill="${GK.steel}" stroke="${GK.ink}" stroke-width="2"/>
  ${gt(45,52,'Sensör',{s:12})}
  ${['','ekWave2','ekWave3'].map(c=>`<path class="ekWave ${c}" d="M96 62Q110 86 96 110" fill="none" stroke="${GK.ember}" stroke-width="4" stroke-linecap="round"/>`).join('')}
  <rect x="278" y="24" width="24" height="124" fill="${GK.rust}" stroke="${GK.ink}" stroke-width="2.5"/>${[44,70,96,122].map(y=>`<path d="M278 ${y}H302" stroke="${GK.ink}" stroke-width="1.5"/>`).join('')}${gt(290,16,'Duvar',{s:12})}
  <path d="M82 160H272" stroke="${GK.ink}" stroke-width="2.5"/><path d="M82 152V168M272 152V168" stroke="${GK.ink}" stroke-width="2.5"/>${gt(177,154,'20 cm',{s:14,c:GK.terra})}
  ${gt(177,184,'Ses gider, duvara çarpar, geri döner',{s:13,c:GK.terra})}</svg>`,

 /* Işık sensörü: gündüz/gece okuması ve gece lambası */
 ekIsik:`<svg viewBox="0 0 360 190">
  <rect x="10" y="10" width="165" height="136" rx="12" fill="#CFE3EE"/><rect x="185" y="10" width="165" height="136" rx="12" fill="#2E3550"/>
  <circle cx="52" cy="46" r="20" fill="${GK.gold}" stroke="${GK.ink}" stroke-width="2"/>
  <path d="M222 34A18 18 0 1 0 240 62A14 14 0 1 1 222 34Z" fill="${GK.cream}"/>
  ${[[93,true],[268,false]].map(([x,day])=>`<rect x="${x-50}" y="86" width="100" height="14" rx="7" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="2"/><rect x="${x-48}" y="88" width="${day?86:10}" height="10" rx="5" fill="${GK.ember}"/>${gt(x,122,day?'Işık: 90':'Işık: 10',{s:14,c:day?GK.ink:GK.cream})}`).join('')}
  <circle class="ekGlow" cx="318" cy="46" r="26" fill="${GK.yellow}"/><circle cx="318" cy="46" r="13" fill="${GK.yellow}" stroke="${GK.ink}" stroke-width="2"/>
  ${gt(128,40,'Gündüz',{s:13})}${gt(268,40,'Gece',{s:13,c:GK.cream})}${gt(318,80,'LED yandı',{s:11,c:GK.yellow})}
  ${gt(180,176,'Karanlık olunca sayı küçülür',{s:13,c:GK.terra})}</svg>`,

 /* Kontrol sistemi: giriş, işlem, çıkış */
 ekKontrol:`<svg viewBox="0 0 360 200">
  ${[[60,'GİRİŞ','Sensör',GK.blue],[180,'İŞLEM','Beyin',GK.olive],[300,'ÇIKIŞ','LED / Motor',GK.terra]].map(([x,h,t,c])=>`${gt(x,22,h,{s:13,c})}<rect x="${x-46}" y="34" width="92" height="84" rx="12" fill="${GK.cream}" stroke="${c}" stroke-width="3"/>${gt(x,140,t,{s:13})}`).join('')}
  <path class="gcone" d="M40 76Q60 56 80 76" fill="none" stroke="${GK.ember}" stroke-width="3" stroke-linecap="round"/><rect x="38" y="80" width="44" height="24" rx="4" fill="${GK.blue}" stroke="${GK.ink}" stroke-width="2"/><circle cx="50" cy="92" r="7" fill="${GK.steel}"/><circle cx="70" cy="92" r="7" fill="${GK.steel}"/>
  <rect x="152" y="50" width="56" height="54" rx="6" fill="${GK.ink}"/>${[58,70,82,94].map(y=>`<path d="M146 ${y}H152M208 ${y}H214" stroke="${GK.steel}" stroke-width="3"/>`).join('')}<circle class="gblink" cx="180" cy="77" r="6" fill="${GK.yellow}"/>
  <circle class="ekGlow" cx="282" cy="72" r="20" fill="${GK.red}"/><circle cx="282" cy="72" r="10" fill="#E25A48" stroke="${GK.ink}" stroke-width="2"/>
  <g class="gspin" style="transform-origin:320px 78px;animation-duration:.8s"><path d="M320 62V94M304 78H336" stroke="${GK.ink}" stroke-width="5" stroke-linecap="round"/></g><circle cx="320" cy="78" r="5" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="2"/>
  <path class="gflow" d="M108 76H146M216 76H252" stroke="${GK.yellow}" stroke-width="5" stroke-dasharray="1 11" stroke-linecap="round"/>
  ${gt(180,172,'Eğer karanlıksa LED\'i yak',{s:13,c:GK.terra})}${ekMut(180,190,'Sensör ölçer, beyin karar verir, çıkış iş yapar')}</svg>`,

 /* Breadboard */
 ekBreadboard:`<svg viewBox="0 0 360 200">
  <rect x="40" y="40" width="280" height="120" rx="8" fill="#F4F1E8" stroke="${GK.ink}" stroke-width="2.5"/><path d="M40 100H320" stroke="${GK.line}" stroke-width="6"/>
  ${Array.from({length:13},(_,i)=>[0,1,2,3,4].map(r=>`<rect x="${58+i*20}" y="${50+r*9}" width="5" height="5" fill="#B9AE96"/><rect x="${58+i*20}" y="${108+r*9}" width="5" height="5" fill="#B9AE96"/>`).join('')).join('')}
  <rect x="96" y="46" width="11" height="46" rx="3" fill="${GK.ember}" opacity=".28"/>${gt(102,30,'Bu sütun bağlı',{s:11,c:GK.terra})}
  ${ekRes(160,70)}
  <circle class="ekGlow" cx="250" cy="52" r="22" fill="${GK.red}"/><path d="M240 70V48A10 10 0 0 1 260 48V70Z" fill="#E25A48" stroke="${GK.ink}" stroke-width="2"/><path d="M244 70V96M256 70V88" stroke="${GK.steelD}" stroke-width="3"/>
  <path d="M60 176C60 150 80 130 100 112" fill="none" stroke="${GK.red}" stroke-width="5" stroke-linecap="round"/><path d="M300 176C300 150 280 130 260 112" fill="none" stroke="${GK.ink}" stroke-width="5" stroke-linecap="round"/>
  ${gt(60,194,'+ kablo',{s:12,c:GK.red})}${gt(300,194,'− kablo',{s:12})}${gt(180,194,'Lehim yok, tak-çıkar!',{s:13,c:GK.terra})}</svg>`,

 /* Akıllı saksı sistemi */
 ekSaksi:`<svg viewBox="0 0 360 200">
  <path d="M30 120H130L118 186H42Z" fill="${GK.terra}" stroke="${GK.ink}" stroke-width="3" stroke-linejoin="round"/><rect x="26" y="112" width="108" height="14" rx="4" fill="${GK.rust}" stroke="${GK.ink}" stroke-width="2.5"/>
  <path d="M80 112V64" stroke="${GK.green}" stroke-width="5" stroke-linecap="round"/><ellipse cx="64" cy="76" rx="16" ry="8" fill="${GK.oliveL}" stroke="${GK.ink}" stroke-width="2" transform="rotate(-25 64 76)"/><ellipse cx="96" cy="64" rx="16" ry="8" fill="${GK.oliveL}" stroke="${GK.ink}" stroke-width="2" transform="rotate(25 96 64)"/>
  <rect x="104" y="96" width="16" height="22" rx="3" fill="${GK.blue}" stroke="${GK.ink}" stroke-width="2"/><path d="M108 118V140M116 118V140" stroke="${GK.steel}" stroke-width="3"/>${gt(112,88,'Nem',{s:11})}
  <path class="gflow" d="M120 104H170" stroke="${GK.yellow}" stroke-width="4" stroke-dasharray="1 10" stroke-linecap="round"/>
  <rect x="170" y="80" width="60" height="48" rx="6" fill="${GK.ink}"/><circle class="gblink" cx="200" cy="104" r="6" fill="${GK.yellow}"/>${gt(200,146,'Beyin',{s:12})}
  <path class="gflow" d="M230 104H262" stroke="${GK.yellow}" stroke-width="4" stroke-dasharray="1 10" stroke-linecap="round"/>
  <rect x="262" y="82" width="56" height="44" rx="8" fill="${GK.steel}" stroke="${GK.ink}" stroke-width="2.5"/>${gt(290,109,'Pompa',{s:12})}
  <path d="M318 96H334V40H96V52" fill="none" stroke="${GK.blue}" stroke-width="6" stroke-linejoin="round"/>
  <g class="ekDrop"><path d="M96 56Q90 66 96 70Q102 66 96 56Z" fill="${GK.blue}"/></g>
  ${gt(220,22,'Akıllı Saksı',{s:14,c:GK.terra})}${gt(250,180,'Toprak kuruyunca kendini sular',{s:12,c:GK.terra})}</svg>`,

 /* Multimetre */
 ekMultimetre:`<svg viewBox="0 0 360 200">
  <rect x="34" y="20" width="120" height="166" rx="16" fill="${GK.yellow}" stroke="${GK.ink}" stroke-width="3"/>
  <rect x="48" y="34" width="92" height="44" rx="5" fill="#C9D8B4" stroke="${GK.ink}" stroke-width="2"/>${gt(94,66,'1,5 V',{s:22,c:GK.ink})}
  <circle cx="94" cy="122" r="26" fill="${GK.ink}"/><g class="gbob"><path d="M94 122L94 100" stroke="${GK.cream}" stroke-width="5" stroke-linecap="round"/></g>
  <circle cx="72" cy="168" r="6" fill="${GK.ink}"/><circle cx="116" cy="168" r="6" fill="${GK.red}"/>
  <path d="M72 168C80 196 190 196 232 150" fill="none" stroke="${GK.ink}" stroke-width="4"/><path d="M116 168C130 210 250 150 262 72" fill="none" stroke="${GK.red}" stroke-width="4"/>
  <rect x="230" y="78" width="60" height="72" rx="8" fill="${GK.ink}"/><rect x="250" y="70" width="20" height="9" rx="2" fill="${GK.red}"/>${gt(260,104,'+',{s:18,c:GK.gold})}${gt(260,134,'−',{s:18,c:GK.cream})}
  ${gt(94,14,'Multimetre',{s:13,c:GK.terra})}${gt(300,40,'Pil dolu mu?',{s:13})}${gt(300,58,'Ölç ve gör!',{s:11,w:600,c:'#6B604A'})}</svg>`,

 /* Tasarla, kur, test et, geliştir döngüsü */
 ekDongu:`<svg viewBox="0 0 360 200">
  <g class="gorbit" style="transform-origin:180px 100px;animation-duration:8s"><circle cx="180" cy="100" r="62" fill="none" stroke="${GK.ember}" stroke-width="5" stroke-dasharray="40 25" stroke-linecap="round"/></g>
  ${[[180,26,'1 Tasarla',GK.blue],[296,100,'2 Kur',GK.olive],[180,182,'3 Test et',GK.terra],[64,100,'4 Geliştir',GK.rust]].map(([x,y,t,c])=>`<rect x="${x-50}" y="${y-16}" width="100" height="30" rx="15" fill="${c}"/>${gt(x,y+5,t,{s:13,c:GK.cream})}`).join('')}
  ${gt(180,96,'Bir tur',{s:13})}${gt(180,114,'daha!',{s:13})}</svg>`
});
FIG.ekSeri=ekSeri(false,'Tek yol: elektrik iki lambadan sırayla geçer');
FIG.ekSeriBozuk=ekSeri(true,'Biri bozuldu, yol koptu: hepsi söndü!',GK.red);
FIG.ekParalel=ekParalel(false,'İki ayrı yol: her lamba kendi yolunda');
FIG.ekParalelBozuk=ekParalel(true,'Biri bozuldu ama diğeri yanmaya devam ediyor');

/* ---------- Üniteler ---------- */
const ELK=[
/* ===== 1. ÜNİTE ===== */
{id:'ek1',field:'elektronik',icon:'bulb',ord:8.1,title:'Elektroniği Tanıyalım',desc:'Elektronik nedir?',badge:'Kıvılcım Kaşifi',
 guide:[{h:'Elektronik nedir?',p:'Elektronik, elektriği küçük parçalarla yöneterek cihazlara iş yaptıran bilim dalıdır. Telefon, bilgisayar, televizyon ve robotlar elektronik sayesinde çalışır.'},
        {h:'Elektrik ve akım',p:'Her şeyin içinde minik yükler vardır. Bu yükler bir kabloda yürüyünce elektrik akımı oluşur. Pil onları iter. Bu itmeye gerilim denir.'},
        {h:'Bu ünitede',p:'Elektroniğin ne olduğunu, elektrik akımını, gerilimi ve elektriği geçiren ya da geçirmeyen maddeleri öğreneceksin.'}],
 gloss:[
  ['Elektronik','Elektriği küçük parçalarla yöneterek cihazları çalıştıran bilim dalı.','Telefon, bilgisayar, robot'],
  ['Elektron','Atomun içinde dönen eksi (−) yüklü minik parçacık.'],
  ['Akım','Elektrik yüklerinin bir kabloda akması. Amper (A) ile ölçülür.'],
  ['Gerilim','Pilin yükleri itme gücü. Volt (V) ile ölçülür.','Kalem pil 1,5 V'],
  ['İletken','Elektriği geçiren madde.','Bakır, demir, alüminyum'],
  ['Yalıtkan','Elektriği geçirmeyen madde.','Plastik, lastik, tahta']],
 lessons:[
 {id:'ek01',title:'Elektronik Nedir?',desc:'Elektroniğin ne olduğunu ve günlük hayattaki yerini.',ex:[
  {t:'info',fig:'teElek',h:'Dedektif Anka iş başında!',p:'Merhaba, ben Anka! Bugün evde <b>gizli elektronikleri</b> arayacağız. <b>Elektronik</b>, elektriği minik parçalarla <b>yöneten</b> bilim dalıdır. Telefon, bilgisayar, kumanda, robot... Hepsi elektronik sayesinde çalışır.'},
  {t:'mc',q:'Elektronik ne yapar?',opts:['Elektriği yönetip cihazlara iş yaptırır','Bitkileri büyütür','Suyu dondurur'],a:0},
  {t:'info',fig:'ekElektronik',h:'Elektrik mi, elektronik mi?',p:'Duvardaki lamba sadece <b>açılır ve kapanır</b>. Telefonsa elektriği <b>milyonlarca minik parçayla</b> yönetir. Dokunuşunu anlar, fotoğraf çeker, oyun oynatır. İşte bu akıllı yönetime <b>elektronik</b> denir.'},
  {t:'mc',fig:'ekElektronik',q:'Hangisi daha "akıllı" bir elektronik cihazdır?',opts:['Tablet','El feneri','Kablo'],a:0,tip:'Tablet dokunuşunu anlar ve karar verir. El feneri sadece yanar.'},
  {t:'line',q:'Dedektif görevi: Hangisinde elektronik YOK?',lines:['Akıllı telefon','Uzaktan kumanda','Kum saati','Dijital saat'],a:[2],plain:true,tip:'Kum saatinde sadece kum akar. Pil de kablo da yoktur.'},
  {t:'match',q:'Elektronik cihazı yaptığı işle eşleştir.',pairs:[['Uzaktan kumanda','Televizyona görünmez ışıkla mesaj yollar'],['Dijital termometre','Ateşini ölçer'],['Trafik ışığı','Sırayla renk değiştirir'],['Oyun konsolu','Oyunu ekranda oynatır']]},
  {t:'line',q:'Hangisi elektriği yönetip karar verir?',lines:['Duvardaki priz','Akıllı saat','Su borusu'],a:[1],plain:true,tip:'Akıllı saat adımlarını sayar, saati gösterir, bildirim verir: elektronik!'},
  {t:'order',q:'Kumandanın tuşuna bastın. Sonra ne olur? Sırala.',lines:true,plain:true,items:['Tuşa basarsın','Kumanda görünmez bir ışık yollar','Televizyon ışığı okur','Kanal değişir']},
  {t:'mc',q:'Robotlar neden elektronik sayılır?',opts:['Sensörlerle algılayıp karar verdikleri için','Metalden yapıldıkları için','Büyük oldukları için'],a:0,tip:'Elektronik parçalar robotun beyni, gözü ve kaslarını yönetir.'},
  {t:'type',q:'Bilmece: "Elektronik" kelimesi atomun içindeki hangi minik parçacığın adından gelir?',a:['elektron','elektronlar'],tip:'ELEKTRON-ik. Kelimenin başında saklanıyor!'},
  {t:'order',q:'Telefonla fotoğraf çekmeyi sırala.',lines:true,plain:true,items:['Kamera uygulamasını aç','Telefonu nesneye doğrult','Deklanşöre bas','Fotoğraf kaydedilir']}
 ]},
 {id:'ek02',title:'Elektrik ve Elektrik Akımı',desc:'Elektrik yükü, akım, gerilim ve enerji.',ex:[
  {t:'info',fig:'ekYuk',h:'Minik yükler',p:'Her şey <b>atomlardan</b> oluşur. Atomun ortasında artı (+) yüklü <b>protonlar</b>, etrafında eksi (−) yüklü <b>elektronlar</b> vardır. <b>Zıt yükler çeker</b>, aynı yükler iter. Mıknatıs gibi!'},
  {t:'mc',fig:'ekYuk',q:'Bir artı (+) ve bir eksi (−) yük yan yana gelirse ne olur?',opts:['Birbirini çeker','Birbirini iter','Hiçbir şey olmaz'],a:0},
  {t:'mc',q:'Balonu saçına sürtüp kaldırınca saçların balona doğru dikilir. Neden?',opts:['Balon ve saç zıt yüklendi, birbirini çekiyor','Saçlar korktu','Balon ağırlaştı'],a:0,tip:'Sürtünce elektronlar saçtan balona geçer. Balon eksi, saç artı olur. Zıtlar çeker!'},
  {t:'type',q:'Atomun etrafında dönen eksi (−) yüklü minik parçacıklara ne denir?',a:['elektron','elektronlar'],tip:'Elektroniğin adı da ondan geliyor!'},
  {t:'match',q:'Eşleştir.',pairs:[['Elektron','Eksi yüklü minik parçacık'],['Proton','Artı yüklü parçacık'],['Zıt yükler','Birbirini çeker'],['Aynı yükler','Birbirini iter']]},
  {t:'info',fig:'ekAkim',h:'Akım, gerilim ve enerji',p:'Elektronlar kablonun içinde yürüyünce <b>elektrik akımı</b> oluşur. Su borusundaki akış gibi. Pil onları iter. Bu itme gücüne <b>gerilim</b> denir, birimi <b>volt</b>tur. Akan elektrik lambayı yakar, motoru döndürür. Buna <b>enerji</b> denir.'},
  {t:'match',q:'Su benzetmesini elektrikle eşleştir.',pairs:[['Su kulesinin yüksekliği','Gerilim'],['Borudaki su akışı','Akım'],['Suyla dönen çark','Enerjiyle iş yapmak'],['Su borusu','Kablo']]},
  {t:'mc',q:'Hangi pil elektronları daha güçlü iter?',opts:['9 voltluk pil','1,5 voltluk pil','İkisi aynı'],a:0,tip:'Volt ne kadar büyükse itme gücü o kadar fazla.'},
  {t:'fill',q:'Boşluğu doldur.',code:'Gerilimin birimi ___',opts:['volt','metre','kilogram'],a:0},
  {t:'order',q:'Enerjinin yolculuğunu sırala.',lines:true,plain:true,items:['Pil enerjiyi saklar','Pil elektronları iter','Akım kablodan geçer','Lamba ışık verir']},
  {t:'circuit',q:'Pervaneyi döndür! Motoru çalıştıran devreyi kur.',slots:['pil','motor'],parts:['pil','motor','plastik']},
  {t:'type',q:'Oyuncak arabada 1,5 voltluk 2 pil art arda takılı. Toplam kaç volt? (sadece sayıyı yaz)',a:['3','üç','uc','3 volt','3v'],tip:'Art arda takılan pillerin voltları toplanır: 1,5 + 1,5 = 3.'},
  {t:'mc',q:'Pilin üzerinde yazan “9 V” neyi gösterir?',opts:['Gerilimi (itme gücünü)','Ağırlığını','Fiyatını'],a:0,tip:'V, volt demektir. Volt gerilimin birimidir.'}
 ]},
 {id:'ek03',title:'İletkenler ve Yalıtkanlar',desc:'Elektriği geçiren ve geçirmeyen maddeler.',ex:[
  {t:'info',fig:'teIletken',h:'Otoyol mu, duvar mı?',p:'Bazı maddeler elektronlar için <b>otoyol</b> gibidir. Elektrik kolayca geçer. Bunlara <b>iletken</b> denir: bakır, demir, alüminyum. Bazıları <b>duvar</b> gibidir, elektrik geçemez. Bunlara <b>yalıtkan</b> denir: plastik, lastik, tahta, cam.'},
  {t:'mc',fig:'teIletken',q:'Devreye metal kaşık koyunca lamba yandı. Metal kaşık nedir?',opts:['İletken','Yalıtkan','Pil'],a:0},
  {t:'circuit',q:'Boşluğa öyle bir şey koy ki lamba yansın.',slots:['pil',['kasik','civi','bakir'],'lamba'],parts:['pil','lamba','silgi','kasik','tahta'],tip:'Ortaya elektriği ileten metal bir şey gerekir.'},
  {t:'line',q:'Hangisi elektronlar için bir DUVARDIR (yalıtkan)?',lines:['Bakır tel','Demir çivi','Lastik silgi','Alüminyum folyo'],a:[2],plain:true,tip:'Lastik elektriği geçirmez. Diğerleri metaldir.'},
  {t:'mc',q:'Hangisi elektriği iletir?',opts:['Metal çatal','Tahta kaşık','Plastik cetvel'],a:0},
  {t:'info',fig:'teKablo',h:'Kablo bir sandviçtir',p:'Kablonun içinde <b>bakır</b> teller var. Elektrik onların içinden akar. Dışında <b>plastik kılıf</b> var. Elektrik dışarı kaçmaz, bize de çarpmaz. İletken ve yalıtkan bir arada çalışır!'},
  {t:'match',q:'Kablonun parçasını göreviyle eşleştir.',pairs:[['Bakır tel','Elektriği taşır'],['Plastik kılıf','Elektriği içeride tutar'],['Tornavidanın plastik sapı','Elini korur']]},
  {t:'info',h:'Dikkat: Su ve vücut!',p:'İnsan vücudu ve musluk suyu da elektriği <b>iletir</b>. Bu yüzden ıslak elle prize, kabloya ya da elektrikli cihaza dokunmayız. Banyoda saç kurutma makinesini suya yaklaştırmayız.'},
  {t:'mc',q:'Elin ıslak ve telefonun şarjda. Ne yaparsın?',opts:['Önce elimi kurularım','Hemen şarj kablosunu çekerim','Islak elle prize dokunurum'],a:0,tip:'Su elektriği iletir. Önce kuru eller!'},
  {t:'order',q:'İletkenlik deneyinin adımlarını sırala.',lines:true,plain:true,items:['Pil, kablo ve lambayla açık bir devre kur','Açık uçların arasına nesneyi koy','Lambaya bak','Lamba yanarsa iletken, yanmazsa yalıtkan de']},
  {t:'circuit',q:'Deney zamanı! Lambayı yakacak iletkeni bul.',slots:['pil',['civi','bakir','kasik'],'lamba'],parts:['pil','plastik','civi','lamba','silgi']},
  {t:'type',q:'Bilmece: Turuncu bir metalim, kabloların içinde saklanırım, elektriği çok iyi iletirim. Ben kimim?',a:['bakır','bakir'],tip:'Kabloyu soyunca içinden çıkan turuncu teller.'},
  {t:'fill',q:'Boşluğu doldur.',code:'Plastik, lastik ve tahta\n___ maddelerdir.',opts:['yalıtkan','iletken','sıvı'],a:0}
 ]},
 {id:'ekg1',title:'Görev: Elektronik avı',desc:'Evdeki gizli elektronikleri bul.',ex:[
  {t:'info',h:'Dedektif Anka göreve!',p:'Evde gizlenen elektronikleri bulmak, iletken ve yalıtkanları ayırmak senin görevin. Büyüteç hazır mı?'},
  {t:'line',q:'Mutfakta hangisinde elektronik VAR?',lines:['Tahta kaşık','Mikrodalga fırın','Porselen tabak','Cam bardak'],a:[1],plain:true},
  {t:'match',q:'Eşyayı doğru gruba koy.',pairs:[['Bakır tel','İletken'],['Plastik tarak','Yalıtkan'],['Uzaktan kumanda','Elektronik cihaz']]},
  {t:'circuit',q:'Dedektif deneyi: evde bulduğun hangi eşya lambayı yakar?',slots:['pil',['civi','kasik','bakir'],'lamba'],parts:['pil','tahta','lamba','civi','plastik']},
  {t:'mc',q:'Şarj kablosunun dışı neden plastiktir?',opts:['Elektrik dışarı kaçmasın, bize çarpmasın','Güzel görünsün','Hafif olsun'],a:0},
  {t:'type',q:'Uzaktan kumandada 1,5 voltluk 2 pil var, art arda takılı. Toplam kaç volt?',a:['3','üç','uc'],tip:'1,5 + 1,5 = 3.'},
  {t:'mc',q:'Hangisi elektriği yöneten bir cihaz değil, sadece elektrik kullanır?',opts:['Basit bir el feneri','Akıllı telefon','Tablet'],a:0},
  {t:'order',q:'Kumanda ile kanal değiştirmeyi sırala.',lines:true,plain:true,items:['Tuşa bas','Kumanda görünmez ışık yollar','Televizyon ışığı okur','Kanal değişir']},
  {t:'mc',q:'Islak elle şarj aletine uzanan kardeşine ne dersin?',opts:['Önce elini kurula, su elektriği iletir!','Sorun yok, devam et','Daha hızlı tak'],a:0},
  {t:'fill',q:'Görev raporunu tamamla.',code:'Evde birçok ___ cihaz buldum.',opts:['elektronik','tahta','kumaş'],a:0}
 ]}
],
 kupa:[
  {t:'mc',q:'Hangisi elektronik bir cihazdır?',opts:['Hesap makinesi','Tahta cetvel','Porselen tabak','Kağıt uçak'],a:0},
  {t:'mc',q:'Elektrik akımı nedir?',opts:['Elektrik yüklerinin kabloda akması','Kablonun rengi','Pilin ağırlığı','Lambanın şekli'],a:0},
  {t:'mc',q:'Akımın birimi nedir?',opts:['Amper','Volt','Metre','Gram'],a:0},
  {t:'mc',q:'Hangisi iletkendir?',opts:['Demir anahtar','Plastik tarak','Tahta kaşık','Cam bardak'],a:0},
  {t:'mc',q:'Kumaşa sürtülen plastik tarak küçük kâğıtları çekiyor. Bu neyin işaretidir?',opts:['Tarak elektrik yükü kazandı','Tarak mıknatıs oldu','Kâğıtlar ıslandı','Tarak ısındı'],a:0},
  {t:'type',q:'Bir el fenerinde 1,5 voltluk 3 pil art arda takılı. Toplam kaç volt? (sadece sayıyı yaz)',a:['4,5','4.5','dört buçuk','dort bucuk']}
 ]},

/* ===== 2. ÜNİTE ===== */
{id:'ek2',field:'elektronik',icon:'loop',ord:8.2,title:'Elektrik Devrelerinin Temelleri',desc:'Elektrik devresi nasıl çalışır?',badge:'Devre Kurucu',
 guide:[{h:'Elektrik devresi nasıl çalışır?',p:'Elektrik, pilden çıkıp kablolardan ve alıcılardan geçerek pile geri döner. Bu kapalı yola devre denir. Yol koparsa elektrik durur.'},
        {h:'Seri ve paralel',p:'Seri devrede tek yol vardır, bir lamba sönerse hepsi söner. Paralel devrede her lambanın kendi yolu vardır.'},
        {h:'Bu ünitede',p:'Devrenin elemanlarını, seri ve paralel bağlamayı öğreneceksin.'}],
 gloss:[
  ['Devre','Elektriğin pilden çıkıp geri döndüğü kapalı yol.'],
  ['Anahtar','Devreyi açıp kapatan düğme.'],
  ['Alıcı','Elektriği kullanıp iş yapan parça.','Lamba, motor, zil'],
  ['Kısa devre','Pilin iki ucunun doğrudan birleşmesi. Pil ısınır, tehlikelidir.'],
  ['Seri devre','Elemanların art arda, tek yol üzerinde bağlandığı devre.'],
  ['Paralel devre','Her elemanın kendi yolu olan devre.','Evdeki lambalar']],
 lessons:[
 {id:'ek04',title:'Elektrik Devresinin Elemanları',desc:'Pil, kablo, anahtar ve alıcılar.',ex:[
  {t:'info',fig:'teDevre',h:'Elektronların yarış pisti',p:'<b>Devre</b>, elektriğin yarış pistidir. Elektronlar pilden çıkar, kablodan koşar, lambadan geçer ve <b>pile geri döner</b>. Pist <b>kapalı bir halka</b> olmalı. Yoksa yarış durur!'},
  {t:'mc',fig:'teDevreAcik',q:'Bu devrede lamba neden yanmıyor?',opts:['Kablo kopuk, halka açık','Lamba çok büyük','Pil fazla dolu'],a:0},
  {t:'type',q:'Kablo kopuksa devrede elektrik akar mı? (evet ya da hayır yaz)',a:['hayır','hayir'],tip:'Yol kopunca elektronlar ilerleyemez.'},
  {t:'match',q:'Devre elemanını göreviyle eşleştir.',pairs:[['Pil','Enerji verir'],['Kablo','Elektriği taşır'],['Anahtar','Yolu açar ya da kapatır'],['Lamba','Elektriği ışığa çevirir']]},
  {t:'info',fig:'teAnahtarAcik',h:'Anahtar: pistin bariyeri',p:'<b>Anahtar</b> pistteki bariyer gibidir. Anahtar <b>açıksa</b> yolda boşluk vardır, lamba söner. Anahtar <b>kapalıysa</b> yol tamamlanır, lamba yanar. Odandaki ışık düğmesi tam olarak budur!'},
  {t:'mc',fig:'teAnahtarKapali',q:'Anahtar kapalı. Lambaya ne olur?',opts:['Yanar','Söner','Patlar'],a:0,tip:'Kapalı anahtar yolu tamamlar.'},
  {t:'spot',q:'Bu devrede yolu açıp kapatan parçaya dokun.',img:'teAnahtarKapali',spots:[[76,92,'Pil'],[174,34,'Anahtar'],[272,90,'Lamba']],a:1},
  {t:'info',fig:'teMotor',h:'Alıcılar: işi yapanlar',p:'Elektriği kullanıp iş yapan parçalara <b>alıcı</b> denir. <b>Lamba</b> ışık, <b>motor</b> hareket, <b>zil</b> ses, <b>ısıtıcı</b> sıcaklık verir.'},
  {t:'line',q:'Hangisi bir alıcı DEĞİLDİR?',lines:['Lamba','Zil','Motor','Anahtar'],a:[3],plain:true,tip:'Anahtar iş yapmaz, sadece yolu açıp kapatır.'},
  {t:'circuit',q:'Lambayı yakan devreyi kur. Parçalara dokun.',slots:['pil','anahtar','lamba'],parts:['pil','lamba','anahtar','silgi']},
  {t:'mc',q:'Pilin iki ucunu tek bir kabloyla doğrudan birleştirirsek ne olur?',opts:['Kısa devre olur, pil ısınır, tehlikeli','Lamba daha parlak yanar','Pil dolar'],a:0,tip:'Arada alıcı yoksa akım çok büyür. Buna kısa devre denir. Asla yapma!'},
  {t:'line',q:'Hangisi bir alıcıdır?',lines:['Pil','Kablo','Zil','Anahtar'],a:[2],plain:true,tip:'Zil elektriği kullanıp ses çıkarır.'},
  {t:'circuit',q:'Şimdi bir kapı zili yap! Zili çalan devreyi kur.',slots:['pil','anahtar','zil'],parts:['pil','zil','tahta','anahtar']}
 ]},
 {id:'ek05',title:'Seri Devreler',desc:'Elemanların tek yol üzerinde art arda bağlanması.',ex:[
  {t:'info',fig:'ekSeri',h:'Tren vagonları gibi',p:'<b>Seri devrede</b> elemanlar tren vagonları gibi <b>art arda</b> dizilir. Elektriğin gidebileceği <b>tek bir yol</b> vardır. Elektrik önce birinci lambadan, sonra ikinci lambadan geçer.'},
  {t:'mc',fig:'ekSeri',q:'Seri devrede elektrik kaç farklı yoldan gidebilir?',opts:['Tek yoldan','İki yoldan','Sayısız yoldan'],a:0},
  {t:'spot',q:'Pilin artı (+) ucu üstte. Elektrik önce hangi lambadan geçer? Dokun.',img:'ekSeri',spots:[[150,36,'1. lamba'],[240,36,'2. lamba']],a:0,tip:'Elektrik pilin üstündeki artı uçtan çıkıp kablo boyunca sağa gider.'},
  {t:'info',h:'Lamba eklersen ışık azalır',p:'Seri devreye lamba ekledikçe pilin itme gücü lambalar arasında <b>paylaşılır</b>. Bu yüzden her lamba biraz daha <b>sönük</b> yanar. Bir pizzayı ne kadar çok kişiye bölersen dilimler o kadar küçülür!'},
  {t:'mc',q:'Aynı pille hangi seri devredeki lambalar daha parlak yanar?',opts:['1 lambalı devre','3 lambalı devre','5 lambalı devre'],a:0,tip:'Az lamba, büyük dilim: daha parlak ışık.'},
  {t:'info',fig:'ekSeriBozuk',h:'Biri giderse hepsi gider',p:'Seri devrede bir lamba <b>bozulursa</b> yol kopar. Elektrik ilerleyemez ve <b>bütün lambalar söner</b>. Eski yılbaşı ışıklarında tek bir ampul yüzünden bütün dizi kararırdı.'},
  {t:'mc',fig:'ekSeriBozuk',q:'Seri devredeki 2. lamba bozuldu. 1. lambaya ne olur?',opts:['O da söner','Daha parlak yanar','Hiçbir şey olmaz, yanar'],a:0},
  {t:'circuit',q:'İki lambalı bir seri devre kur.',slots:['pil','lamba','lamba'],parts:['pil','lamba','silgi','lamba']},
  {t:'type',q:'Seri bağlı 4 lambadan biri bozuldu. Kaç lamba yanar? (sadece sayıyı yaz)',a:['0','sıfır','sifir','hiç','hiçbiri','hic'],tip:'Tek yol koptu. Hiçbiri yanmaz.'},
  {t:'fill',q:'Boşluğu doldur.',code:'Seri devrede elemanlar ___ bağlanır.',opts:['art arda','yan yana ayrı kollarda','hiç'],a:0},
  {t:'mc',q:'El fenerinde piller art arda (seri) takılır. Neden?',opts:['Voltları toplanır, ışık güçlenir','Piller daha hafif olur','Fener renk değiştirir'],a:0,tip:'Seri bağlı pillerin voltları toplanır: 1,5 + 1,5 = 3 V.'},
  {t:'type',q:'Seri bağlı 3 kalem pil var, her biri 1,5 volt. Toplam kaç volt?',a:['4,5','4.5','dört buçuk','dort bucuk'],tip:'1,5 + 1,5 + 1,5 = 4,5.'}
 ]},
 {id:'ek06',title:'Paralel Devreler',desc:'Her elemanın kendi yolu olan devreler.',ex:[
  {t:'info',fig:'ekParalel',h:'Kollu su kaydırağı',p:'<b>Paralel devrede</b> elektrik yolu <b>kollara</b> ayrılır. Su parkındaki çok kollu kaydırak gibi! Her lambanın <b>kendi yolu</b> vardır. Elektrik bir kısmı bir lambaya, bir kısmı diğerine gider.'},
  {t:'mc',fig:'ekParalel',q:'Paralel devrede her lambanın nesi vardır?',opts:['Kendi yolu','Kendi pili','Kendi rengi'],a:0},
  {t:'info',h:'Hepsi tam parlak',p:'Paralel devrede her lamba pilin <b>tüm itme gücünü</b> alır. Bu yüzden lamba eklesen de her biri <b>tam parlak</b> yanar. Ama pil daha çabuk biter, çünkü daha çok elektrik harcanır.'},
  {t:'mc',q:'Paralel devreye bir lamba daha eklersen ne olur?',opts:['Her lamba yine tam parlak yanar','Hepsi söner','Hepsi sönükleşir'],a:0,tip:'Paralelde her lamba pilin tüm itme gücünü alır.'},
  {t:'info',fig:'ekParalelBozuk',h:'Biri sönse de diğerleri yanar',p:'Evdeki lambalar <b>paralel</b> bağlıdır. Mutfaktaki lamba bozulunca salondaki lamba yanmaya devam eder. Çünkü her birinin kendi yolu vardır.'},
  {t:'mc',fig:'ekParalelBozuk',q:'Paralel devrede 2. lamba bozuldu. 1. lambaya ne olur?',opts:['Yanmaya devam eder','O da söner','Patlar'],a:0},
  {t:'match',q:'Eşleştir.',pairs:[['Tek şeritli yol','Seri devre'],['Çok kollu kaydırak','Paralel devre'],['Eski yılbaşı ışıkları','Biri sönünce hepsi söner'],['Evdeki lambalar','Biri sönünce diğerleri yanar']]},
  {t:'type',q:'Paralel bağlı 3 lambadan 1 tanesi bozuldu. Kaç lamba yanar? (sadece sayıyı yaz)',a:['2','iki'],tip:'Her lambanın kendi yolu var. Bozuk olan dışındakiler yanar: 3 − 1 = 2.'},
  {t:'line',q:'Hangisi PARALEL devrenin özelliğidir?',lines:['Tek yol vardır','Lamba ekledikçe ışık azalır','Her lambanın kendi yolu vardır','Biri sönerse hepsi söner'],a:[2],plain:true},
  {t:'mc',q:'Bir robotun 4 tekerlek motoru var. Biri bozulsa bile diğerleri çalışsın istiyoruz. Nasıl bağlarız?',opts:['Paralel','Seri','Hiç bağlamayız'],a:0,tip:'Paralelde her motorun kendi yolu var. Biri dursa öbürleri döner.'},
  {t:'fill',q:'Boşluğu doldur.',code:'Evdeki lambalar ve prizler\n___ bağlıdır.',opts:['paralel','seri','hiç'],a:0}
 ]},
 {id:'ekg2',title:'Görev: Ağaç ev ışıkları',desc:'Ağaç eve ışık devresi kur.',ex:[
  {t:'info',h:'Ağaç ev karanlık!',p:'Arkadaşlarınla ağaç ev yaptınız ama içi karanlık. İki lamba, bir pil ve bir anahtarla ışıkları sen kuracaksın.'},
  {t:'match',q:'Malzemeyi göreviyle eşleştir.',pairs:[['Pil','Enerji verir'],['Anahtar','Işıkları açıp kapatır'],['Kablo','Elektriği taşır'],['Lamba','Işık verir']]},
  {t:'mc',q:'Bir lamba bozulsa bile diğeri yansın istiyoruz. Nasıl bağlarız?',opts:['Paralel','Seri','Hiç bağlamayız'],a:0},
  {t:'circuit',q:'Önce bir deneme: pil, anahtar ve iki lambayı yerleştir.',slots:['pil','anahtar','lamba','lamba'],parts:['pil','lamba','anahtar','silgi','lamba']},
  {t:'mc',q:'Işıklar yanmıyor. Anahtar açık mı, kapalı mı olmalı?',opts:['Kapalı (yol tamam)','Açık (yolda boşluk)'],a:0},
  {t:'type',q:'Paralel bağlı 4 lambadan 1\'i bozuldu. Kaç lamba yanar?',a:['3','üç','uc'],tip:'4 − 1 = 3.'},
  {t:'line',q:'Hangisi tehlikelidir?',lines:['Lambaları paralel bağlamak','Anahtar eklemek','Pilin iki ucunu tek kabloyla birleştirmek'],a:[2],plain:true,tip:'Bu kısa devredir: pil ısınır.'},
  {t:'mc',q:'Seri bağlasaydık ne olurdu?',opts:['Lambalar daha sönük yanardı','Lambalar daha parlak yanardı','Hiç fark etmezdi'],a:0},
  {t:'mc',q:'Ağaç ev aydınlandı! Hangisi devrenin çalışmasının sırrı?',opts:['Kapalı ve kopuksuz bir yol','Kabloların rengi','Lambaların şekli'],a:0}
 ]}
],
 kupa:[
  {t:'mc',q:'Lambanın yanması için devre nasıl olmalı?',opts:['Kapalı bir halka','Ortası kopuk','Pilsiz','Tek kablolu'],a:0},
  {t:'mc',q:'Odandaki ışık düğmesi devrenin hangi elemanıdır?',opts:['Anahtar','Pil','Alıcı','Sigorta'],a:0},
  {t:'mc',q:'Kapı zili hangi enerjiyi verir?',opts:['Ses','Işık','Hareket','Soğukluk'],a:0},
  {t:'mc',q:'Seri devreye üçüncü bir lamba eklersek ne olur?',opts:['Lambalar daha sönük yanar','Lambalar daha parlak yanar','Pil dolar','Hiçbir şey değişmez'],a:0},
  {t:'mc',q:'Paralel devreye yeni lamba eklersek pile ne olur?',opts:['Daha çabuk biter','Daha yavaş biter','Hiç bitmez','Dolar'],a:0},
  {t:'mc',q:'Sınıftaki lambalardan biri yanmıyor, diğerleri yanıyor. Lambalar nasıl bağlı?',opts:['Paralel','Seri','Hiç bağlı değil','Kısa devre'],a:0}
 ]},

/* ===== 3. ÜNİTE ===== */
{id:'ek3',field:'elektronik',icon:'chip',title:'Elektronik Devre Elemanları',desc:'Elektronik devreleri oluşturan parçalar nelerdir?',badge:'Parça Ustası',
 guide:[{h:'Elektronik devreleri oluşturan parçalar nelerdir?',p:'Elektronik devrelerde elektriği yöneten özel parçalar vardır. Direnç akımı azaltır, kondansatör elektriği kısa süre saklar, diyot tek yönde geçirir, transistör anahtar gibi açıp kapatır.'},
        {h:'LED',p:'LED ışık veren bir diyottur. Uzun bacağı artıya, kısa bacağı eksiye bağlanır.'},
        {h:'Bu ünitede',p:'Direnç, kondansatör, LED, diyot ve transistörü tanıyacaksın.'}],
 gloss:[
  ['Direnç','Akımı azaltan parça. Ohm (Ω) ile ölçülür.','LED\'in koruyucusu'],
  ['Kondansatör','Elektriği kısa süre biriktirip bırakan parça.','Fotoğraf makinesi flaşı'],
  ['Diyot','Elektriği sadece tek yönde geçiren parça.'],
  ['LED','Işık veren diyot. Az enerji harcar.'],
  ['Transistör','Küçük bir sinyalle büyük akımı açıp kapatan elektronik anahtar.']],
 lessons:[
 {id:'ek07',title:'Direnç ve Kondansatör',desc:'Akımı azaltan ve elektriği biriktiren parçalar.',ex:[
  {t:'info',fig:'ekDirenc',h:'Direnç: "Yavaş ol!" tabelası',p:'<b>Direnç</b>, elektriğin önüne konan dar bir boru gibidir. Akımı <b>azaltır</b>. Üzerindeki <b>renkli halkalar</b> ne kadar güçlü olduğunu söyler. Birimi <b>ohm</b> (Ω) dur.'},
  {t:'mc',fig:'ekDirenc',q:'Direnç akıma ne yapar?',opts:['Azaltır','Artırır','Renklendirir'],a:0},
  {t:'info',h:'LED\'in koruması',p:'<b>LED</b>, oyuncaklarda gördüğün minik ışıktır. Onu doğrudan pile bağlarsan çok akım geçer ve LED <b>yanıp bozulur</b>. Araya bir direnç koyarız. Direnç, LED\'in <b>emniyet kemeri</b> gibidir.'},
  {t:'mc',q:'Direnci büyütürsek LED nasıl yanar?',opts:['Daha sönük','Daha parlak','Kırmızıdan maviye döner'],a:0,tip:'Büyük direnç = daha dar boru = daha az akım.'},
  {t:'type',q:'Direncin birimi Ω işaretiyle gösterilir. Bu işaretin okunuşu nedir?',a:['ohm','om'],tip:'O-h-m: ohm.'},
  {t:'info',fig:'ekKondansator',h:'Kondansatör: elektrik kovası',p:'<b>Kondansatör</b>, elektriği bir kova gibi <b>biriktirir</b> ve sonra <b>bir anda bırakır</b>. Fotoğraf makinesinin <b>flaşı</b> böyle çalışır: kova yavaşça dolar, sonra şimşek gibi boşalır!'},
  {t:'mc',fig:'ekKondansator',q:'Fotoğraf makinesinin flaşında hangi parça elektriği biriktirir?',opts:['Kondansatör','Direnç','Kablo'],a:0},
  {t:'match',q:'Eşleştir.',pairs:[['Direnç','Akımı azaltır'],['Kondansatör','Elektriği biriktirip bırakır'],['Ohm (Ω)','Direncin birimi'],['Renkli halkalar','Direncin değerini söyler']]},
  {t:'line',q:'Üzerinde renkli halkalar olan küçük parça hangisi?',lines:['Pil','Direnç','Motor','Anahtar'],a:[1],plain:true},
  {t:'fill',q:'Boşluğu doldur.',code:'LED bozulmasın diye\nyanına bir ___ koyarız.',opts:['direnç','mıknatıs','sünger'],a:0},
  {t:'mc',q:'Hangi direnç akımı EN çok azaltır?',opts:['1000 Ω','100 Ω','10 Ω'],a:0,tip:'Büyük direnç = daha dar boru = daha az akım.'}
 ]},
 {id:'ek08',title:'LED ve Diyot',desc:'Tek yönlü kapı diyot ve ışık veren diyot LED.',ex:[
  {t:'info',fig:'ekLed',h:'Diyot: tek yönlü turnike',p:'<b>Diyot</b>, metro girişindeki turnike gibidir. Elektriği sadece <b>tek yönde</b> geçirir. Ters yönden gelen elektrik geçemez. Böylece cihazları yanlış takılan pillerden korur.'},
  {t:'mc',q:'Diyot elektriği nasıl geçirir?',opts:['Sadece tek yönde','İki yönde de','Hiç geçirmez'],a:0},
  {t:'line',q:'Hangisi tek yönlü bir kapıya benzer?',lines:['Direnç','Diyot','Kablo'],a:[1],plain:true},
  {t:'spot',q:'Hangisi ışık verir ama ters takılırsa yanmaz? Dokun.',img:'ekLed',spots:[[80,62,'LED'],[264,70,'Diyot sembolü']],a:0,tip:'LED, ışık veren bir diyottur.'},
  {t:'info',h:'LED: ışık saçan diyot',p:'<b>LED</b>, ışık veren bir diyottur. <b>Uzun bacağı</b> pilin artı (+) ucuna, <b>kısa bacağı</b> eksi (−) ucuna bağlanır. Ters takarsan yanmaz. Normal lambadan çok daha <b>az enerji</b> harcar.'},
  {t:'match',q:'Eşleştir.',pairs:[['Uzun bacak','Artı (+) uç'],['Kısa bacak','Eksi (−) uç'],['Diyot','Tek yönlü kapı'],['LED','Işık veren diyot']]},
  {t:'mc',fig:'ekLed',q:'LED\'i taktın ama yanmıyor. Önce ne denersin?',opts:['LED\'i ters çevirip takarım','LED\'i boyarım','Kabloyu keserim'],a:0,tip:'LED tek yönlüdür. Ters takılınca yanmaz.'},
  {t:'type',q:'LED\'in uzun bacağı pilin hangi ucuna bağlanır? (artı ya da eksi yaz)',a:['artı','arti','+','artı uç','arti uc'],tip:'Uzun bacak = artı. "Uzun ve artı" ikisi de büyük!'},
  {t:'circuit',q:'LED devresini kur: direnç LED\'den önce gelsin.',slots:['pil','direnc','led'],parts:['pil','led','direnc','silgi'],tip:'Pil → direnç → LED. Direnç LED\'i korur.'},
  {t:'line',q:'Hangisinde LED KULLANILMAZ?',lines:['Trafik ışığı','Televizyon ekranı','Bisiklet arka ışığı','Mum'],a:[3],plain:true,tip:'Mum ateşle yanar, elektrik kullanmaz.'},
  {t:'mc',q:'Şehirler neden eski lambalar yerine LED kullanıyor?',opts:['Daha az enerji harcar, uzun ömürlüdür','Daha ağırdır','Daha çok ısınır'],a:0},
  {t:'mc',q:'LED\'i pile ters taktın. Ne olur?',opts:['Yanmaz, ama düzeltince yanar','Patlar','Daha parlak yanar'],a:0,tip:'Diyot gibi tek yönlüdür: ters takılınca elektrik geçmez.'}
 ]},
 {id:'ek09',title:'Transistör',desc:'Elektroniğin minik anahtarı ve güç artırıcısı.',ex:[
  {t:'info',fig:'ekTransistor',h:'Minik dokunuş, dev musluk',p:'<b>Transistör</b> elektronik bir <b>musluk</b> gibidir. <b>Baz</b> denen bacağına küçük bir sinyal gelince, diğer iki bacağı arasında <b>büyük bir akım</b> akmaya başlar. Küçük bir parmakla dev bir kapıyı açmak gibi!'},
  {t:'mc',fig:'ekTransistor',q:'Transistörün kaç bacağı vardır?',opts:['3','2','10'],a:0},
  {t:'mc',q:'Transistör ne işe yarar?',opts:['Küçük bir sinyalle büyük akımı açıp kapatır','Elektriği biriktirir','Işık verir'],a:0},
  {t:'info',h:'Telefonundaki milyarlarca anahtar',p:'Telefonun ve bilgisayarın beyninde (işlemci) <b>milyarlarca</b> minik transistör vardır. Her biri <b>açık (1)</b> ya da <b>kapalı (0)</b> olur. Bilgisayar her şeyi bu 1 ve 0\'larla hesaplar!'},
  {t:'match',q:'Eşleştir.',pairs:[['Transistör','Elektronik anahtar'],['Baz','Kontrol bacağı'],['Açık transistör','1'],['Kapalı transistör','0']]},
  {t:'mc',q:'Bir sensörün sinyali çok zayıf ama büyük bir motoru çalıştırmak istiyoruz. Araya ne koyarız?',opts:['Transistör','Kondansatör','Plastik kılıf'],a:0,tip:'Transistör zayıf sinyali alır, büyük akımı motora açar.'},
  {t:'fill',q:'Boşluğu doldur.',code:'Transistör küçük bir sinyalle\nbüyük bir ___ açar.',opts:['akımı','kapıyı','pencereyi'],a:0},
  {t:'order',q:'Transistörle motor çalıştırmayı sırala.',lines:true,plain:true,items:['Sensör küçük bir sinyal yollar','Sinyal transistörün baz bacağına gelir','Transistör açılır','Büyük akım motora gider','Motor döner']},
  {t:'type',q:'Bulmaca: 1 transistör 2 durum yapar (0 ya da 1). 2 transistör kaç farklı durum yapar? (sadece sayıyı yaz)',a:['4','dört','dort'],tip:'00, 01, 10, 11. Tam 4 durum!'},
  {t:'fill',q:'Boşluğu doldur.',code:'Bilgisayarın beyninde milyarlarca\n___ vardır.',opts:['transistör','pil','mum'],a:0},
  {t:'mc',q:'Bir telefon işlemcisinde neden milyarlarca transistör var?',opts:['Çok hızlı ve çok sayıda hesap yapmak için','Telefon ağır olsun diye','Işık versin diye'],a:0}
 ]},
 {id:'ekg3',title:'Görev: Bozuk oyuncak',desc:'Işıklı oyuncak arabayı tamir et.',ex:[
  {t:'info',h:'Tamirci Anka',p:'Kardeşinin ışıklı oyuncak arabası bozuldu! Farlar yanmıyor, motor da çalışmıyor. Elektronik parçaları tek tek inceleyelim.'},
  {t:'mc',q:'Far LED\'i yanmıyor. İlk neye bakarsın?',opts:['LED\'in yönü doğru mu','LED\'in rengi','Arabanın boyası'],a:0},
  {t:'type',q:'LED\'in uzun bacağı pilin hangi ucuna bağlanmalı? (artı ya da eksi)',a:['artı','arti','+'],tip:'Uzun bacak = artı.'},
  {t:'mc',q:'LED\'i ters çevirince yandı ama hemen söndü ve koktu. Ne unutulmuş?',opts:['Direnç','Kondansatör','Anahtar'],a:0,tip:'Direnç, LED\'i çok akımdan korur.'},
  {t:'match',q:'Parçayı oyuncaktaki göreviyle eşleştir.',pairs:[['LED','Farları yakar'],['Direnç','LED\'i korur'],['Transistör','Motoru açıp kapatır'],['Diyot','Ters takılan pile karşı korur']]},
  {t:'circuit',q:'Far devresini tamir et: anahtar, direnç ve LED sırayla.',slots:['pil','anahtar','direnc','led'],parts:['pil','led','plastik','direnc','anahtar']},
  {t:'mc',q:'Kumandadan gelen sinyal çok zayıf, motor çalışmıyor. Araya ne koyarız?',opts:['Transistör','Daha uzun kablo','Plastik bant'],a:0},
  {t:'type',q:'Arabanın kornası basınca 3 saniye çalıyor, sonra kondansatör boşalıyor. 4 kez basarsan toplam kaç saniye çalar?',a:['12','on iki','oniki'],tip:'4 × 3 = 12.'},
  {t:'mc',q:'Oyuncak çalıştı! Kardeşine ne öğütlersin?',opts:['Pilleri doğru yönde tak','Pilleri ters tak','Suya sok'],a:0}
 ]}
],
 kupa:[
  {t:'mc',q:'Hangi parça elektriğin tek yönde geçmesini sağlar?',opts:['Diyot','Direnç','Kondansatör','Kablo'],a:0},
  {t:'mc',q:'Direncin birimi nedir?',opts:['Ohm','Volt','Amper','Metre'],a:0},
  {t:'mc',q:'Doğrudan pile bağlanan LED\'e ne olabilir?',opts:['Çok akım geçer, bozulur','Daha uzun yaşar','Renk değiştirir','Hiç yanmaz'],a:0},
  {t:'mc',q:'Kondansatörü neye benzetebiliriz?',opts:['Dolup boşalan kovaya','Tek yönlü kapıya','Dar boruya','Mıknatısa'],a:0},
  {t:'mc',q:'LED\'in kısa bacağı nereye bağlanır?',opts:['Eksi (−) uca','Artı (+) uca','Hiçbir yere','Direncin ortasına'],a:0},
  {t:'mc',q:'Bilgisayarlar 1 ve 0\'ları hangi parçayla oluşturur?',opts:['Transistör','Kondansatör','Direnç','Hoparlör'],a:0}
 ]},

/* ===== 4. ÜNİTE ===== */
{id:'ek4',field:'elektronik',icon:'eye',title:'Sensörler ve Elektronik Kontrol',desc:'Elektronik sistemler çevrelerini nasıl algılar?',badge:'Sensör Avcısı',
 guide:[{h:'Elektronik sistemler çevrelerini nasıl algılar?',p:'Sensörler ışığı, sıcaklığı, mesafeyi ve dokunmayı hisseder, elektrik sinyaline çevirir. Beyin bu sinyali okur ve karar verir.'},
        {h:'Kontrol',p:'Bir sistem giriş (sensör), işlem (beyin) ve çıkıştan (LED, motor) oluşur. "Eğer karanlıksa LED\'i yak" gibi kurallarla çalışır.'},
        {h:'Bu ünitede',p:'Sensörleri tanıyacak, ölçüm yapacak ve sensöre göre LED ya da motor kontrol edeceksin.'}],
 gloss:[
  ['Sensör','Çevredeki ışık, sıcaklık, mesafe gibi şeyleri hissedip sinyale çeviren parça.'],
  ['Ultrasonik sensör','Ses yollayıp yankıyı dinleyerek mesafe ölçen sensör.','Yarasa gibi'],
  ['Mikrodenetleyici','Sensörü okuyup karar veren minik bilgisayar. Sistemin beyni.'],
  ['Giriş','Sisteme bilgi getiren parça.','Sensör, düğme'],
  ['Çıkış','Kararı uygulayan parça.','LED, motor, hoparlör']],
 lessons:[
 {id:'ek10',title:'Sensörleri Tanıyalım',desc:'Cihazların göz, kulak ve derisi.',ex:[
  {t:'info',fig:'ekSensorler',h:'Cihazların duyu organları',p:'Biz dünyayı gözle görür, kulakla duyar, derimizle hissederiz. Cihazlar da <b>sensörlerle</b> hisseder. Sensör ışığı, sıcaklığı, mesafeyi ya da dokunmayı ölçer ve bunu bir <b>elektrik sinyaline</b> çevirir.'},
  {t:'match',q:'Duyu organımızı benzediği sensörle eşleştir.',pairs:[['Göz','Işık sensörü'],['Kulak','Mikrofon'],['Derimizdeki sıcaklık hissi','Sıcaklık sensörü'],['Parmak ucu','Dokunma sensörü']]},
  {t:'mc',fig:'teSensor',q:'Market kapısı sen yaklaşınca açılıyor. Kapıda ne var?',opts:['Hareket sensörü','Hoparlör','Pil kutusu'],a:0},
  {t:'line',q:'Hangisi sensör DEĞİLDİR?',lines:['Işık sensörü','Mikrofon','Mesafe sensörü','Hoparlör'],a:[3],plain:true,tip:'Hoparlör bir şey hissetmez, ses çıkarır. O bir çıkıştır.'},
  {t:'spot',q:'Robotun duvara çarpmasını hangi sensör önler? Dokun.',img:'ekSensorler',spots:[[50,80,'Işık sensörü'],[140,80,'Sıcaklık sensörü'],[230,80,'Mesafe sensörü'],[315,96,'Dokunma sensörü']],a:2},
  {t:'type',q:'Sensör ölçtüğü şeyi neye çevirir? (... sinyali)',a:['elektrik','elektrik sinyali','elektrik sinyaline','elektrik sinyal'],tip:'Beynin anlayacağı dile: elektrik sinyaline!'},
  {t:'mc',q:'Telefonla konuşurken ekran yüzüne yaklaşınca kararır. Hangi sensör?',opts:['Yakınlık sensörü','Sıcaklık sensörü','Nem sensörü'],a:0,tip:'Yakınlık sensörü yüzünün yaklaştığını anlar, yanlışlıkla tuşa basmanı önler.'},
  {t:'mc',q:'Akıllı saat kalbinin kaç kez attığını nasıl bilir?',opts:['Nabız sensörüyle','Tahminle','Pilinin rengiyle'],a:0},
  {t:'order',q:'Bir sensör nasıl çalışır? Sırala.',lines:true,plain:true,items:['Çevrede bir değişiklik olur','Sensör bunu hisseder','Sensör elektrik sinyali yollar','Beyin sinyali okur']},
  {t:'type',q:'Bilmece: Karanlık olunca kendiliğinden yanan sokak lambasındaki sensör neyi ölçer?',a:['ışık','isik','ışığı','isigi','aydınlık','aydinlik'],tip:'Gündüz bol, gece az olan şey!'},
  {t:'match',q:'Cihazı kullandığı sensörle eşleştir.',pairs:[['Otomatik kapı','Hareket sensörü'],['Sokak lambası','Işık sensörü'],['Klima','Sıcaklık sensörü'],['Araba park sensörü','Mesafe sensörü']]}
 ]},
 {id:'ek11',title:'Sensörlerle Ölçüm',desc:'Işık, sıcaklık ve mesafe ölçmek.',ex:[
  {t:'info',fig:'ekIsik',h:'Işığı sayıya çevirmek',p:'<b>Işık sensörü</b> ortam aydınlıkken <b>büyük</b>, karanlıkken <b>küçük</b> bir sayı verir. Örneğin gündüz 90, gece 10. Beyin bu sayılara bakarak "hava karardı" diye anlar.'},
  {t:'mc',fig:'ekIsik',q:'Işık sensörü 5 gösteriyor. Oda nasıl?',opts:['Çok karanlık','Çok aydınlık','Çok sıcak'],a:0},
  {t:'type',q:'Işık sensörü gündüz 85, gece 15 gösterdi. Aradaki fark kaç?',a:['70','yetmiş','yetmis'],tip:'85 − 15 = 70.'},
  {t:'info',h:'Sıcaklık sensörü',p:'<b>Sıcaklık sensörü</b> havanın ya da suyun ne kadar sıcak olduğunu <b>santigrat derece</b> (°C) ile ölçer. Buzdolabı içi 4 °C, sınıf 22 °C, çay 80 °C olabilir.'},
  {t:'line',q:'Hangi ölçüm SICAKLIK sensöründen gelmiştir?',lines:['30 cm','25 °C','3 V','Işık: 70'],a:[1],plain:true,tip:'°C sıcaklığın birimidir.'},
  {t:'info',fig:'ekMesafe',h:'Yarasa gibi ölçmek',p:'<b>Ultrasonik mesafe sensörü</b> yarasa gibi çalışır. Duyamayacağımız ince bir ses yollar. Ses duvara çarpıp <b>geri döner</b>. Sensör sesin ne kadar sürede döndüğüne bakarak <b>mesafeyi</b> bulur.'},
  {t:'mc',fig:'ekMesafe',q:'Ultrasonik sensör hangi hayvana benzer?',opts:['Yarasa','Kaplumbağa','Balık'],a:0},
  {t:'type',q:'Duvar 10 cm uzakta. Ses duvara gidip geri döndü. Ses toplam kaç cm yol aldı? (sadece sayıyı yaz)',a:['20','yirmi'],tip:'Gidiş 10 + dönüş 10 = 20 cm.'},
  {t:'match',q:'Ne ölçtüğünü birimiyle eşleştir.',pairs:[['Sıcaklık','Santigrat derece (°C)'],['Mesafe','Santimetre (cm)'],['Gerilim','Volt (V)'],['Akım','Amper (A)']]},
  {t:'mc',q:'Robotun mesafe sensörü sırayla 50, 30, 10 cm gösteriyor. Ne oluyor?',opts:['Robot duvara yaklaşıyor','Robot duvardan uzaklaşıyor','Robot duruyor'],a:0,tip:'Sayı küçülüyorsa engel yaklaşıyor!'},
  {t:'line',q:'Ultrasonik mesafe sensörü ne yollar?',lines:['Ses','Su','Mıknatıs'],a:[0],plain:true,tip:'Yarasa gibi: duyamadığımız ince bir ses.'}
 ]},
 {id:'ek12',title:'Elektronik Kontrol Sistemleri',desc:'Sensör verisine göre LED ya da motor kontrol etmek.',ex:[
  {t:'info',fig:'ekKontrol',h:'Giriş, işlem, çıkış',p:'Her akıllı sistem üç parçadan oluşur. <b>Giriş</b>: sensör ölçer. <b>İşlem</b>: beyin (mikrodenetleyici) karar verir. <b>Çıkış</b>: LED yanar ya da motor döner. Sıcak bir şeye dokununca elini çekmen de aynısı: deri hisseder, beyin karar verir, kas çeker!'},
  {t:'match',q:'Eşleştir.',pairs:[['Giriş','Sensör'],['İşlem','Mikrodenetleyici (beyin)'],['Çıkış','LED ya da motor'],['Karar kuralı','Eğer ... ise ...']]},
  {t:'spot',q:'Sistemde KARAR veren parçaya dokun.',img:'ekKontrol',spots:[[60,78,'Giriş: sensör'],[180,78,'İşlem: beyin'],[300,78,'Çıkış: LED ve motor']],a:1},
  {t:'mc',fig:'ekIsik',q:'Gece lambası yapıyoruz. Hangi kural doğru?',opts:['Eğer ışık azsa LED\'i yak','Eğer ışık çoksa LED\'i yak','LED hep yansın'],a:0},
  {t:'fill',q:'Gece lambasının kodunu tamamla.',code:'eğer ışık < 30 ise:\n    LED\'i ___',opts:['yak','söndür','boya'],a:0},
  {t:'type',q:'Robot ne yapar? (durur ya da ilerler yaz)',code:'mesafe = 15\neğer mesafe < 20 ise:\n    motoru durdur\ndeğilse:\n    ilerle',a:['durur','dur','durdurur','motoru durdurur'],tip:'15, 20\'den küçük. Yani engel yakın: dur!'},
  {t:'mc',q:'Kontrol sisteminde “beyin” (mikrodenetleyici) ne yapar?',opts:['Sensörü okur ve karar verir','Işık saçar','Enerji üretir'],a:0},
  {t:'order',q:'Akıllı vantilatör nasıl çalışır? Sırala.',lines:true,plain:true,items:['Sıcaklık sensörü 30 °C ölçer','Beyin kuralı kontrol eder: 28\'den büyük mü?','Beyin "aç" kararı verir','Motor döner, vantilatör çalışır']},
  {t:'mc',q:'Kontrol sistemi sensörü neden sürekli tekrar tekrar okur?',opts:['Çevre her an değişebilir','Sensör unutkan olduğu için','Pili bitirmek için'],a:0,tip:'Hava kararabilir, biri yaklaşabilir. Sistem hep tetikte olmalı.'},
  {t:'line',q:'Bir hırsız alarmında ÇIKIŞ hangisidir?',lines:['Hareket sensörü','Mikrodenetleyici','Siren','Kapı düğmesi'],a:[2],plain:true,tip:'Siren kararı uygular, ses çıkarır.'},
  {t:'mc',q:'Otonom modda bir robot, sensörle topu görünce toplayıcıyı çalıştırıyor. Bu hangi sisteme örnektir?',opts:['Elektronik kontrol sistemi','Seri devre','Kısa devre'],a:0},
  {t:'type',q:'Isıtıcı ne olur? (açık ya da kapalı yaz)',code:'sıcaklık = 18\neğer sıcaklık < 20 ise:\n    ısıtıcıyı aç\ndeğilse:\n    ısıtıcıyı kapat',a:['açık','acik','açılır','acilir','açar','acar'],tip:'18, 20\'den küçük. Koşul doğru: ısıtıcı açılır.'}
 ]},
 {id:'ekg4',title:'Görev: Akıllı sera',desc:'Sensörlerle kendi kendini yöneten sera.',ex:[
  {t:'info',h:'Domatesler seni bekliyor!',p:'Samandağ\'daki serayı akıllı hale getireceğiz. Işık, sıcaklık ve nem sensörleriyle sera kendi kendine çalışacak.'},
  {t:'match',q:'Seradaki işi doğru sensörle eşleştir.',pairs:[['Akşam olunca lambaları yak','Işık sensörü'],['Çok ısınınca camı aç','Sıcaklık sensörü'],['Toprak kuruyunca sula','Nem sensörü']]},
  {t:'mc',q:'Sıcaklık 32 °C. Ne olur?',code:'eğer sıcaklık > 30 ise:\n    camı aç\ndeğilse:\n    camı kapat',opts:['Cam açılır','Cam kapanır','Hiçbir şey'],a:0},
  {t:'fill',q:'Hava kararınca lambalar yansın.',code:'eğer ışık ___ 20 ise:\n    lambaları yak',opts:['<','>','=='],a:0,tip:'Karanlıkta ışık değeri küçüktür.'},
  {t:'order',q:'Sulama sisteminin bir turunu sırala.',lines:true,plain:true,items:['Nem sensörü toprağı ölçer','Beyin değeri kurala göre kontrol eder','Toprak kuruysa pompayı açar','Sensörü tekrar ölçer']},
  {t:'line',q:'Bu sistemde ÇIKIŞ olan hangisi?',lines:['Nem sensörü','Mikrodenetleyici','Su pompası'],a:[2],plain:true},
  {t:'type',q:'Mesafe sensörü kapıdaki kediyi 25 cm\'de gördü. Ses gidip dönerken toplam kaç cm yol aldı?',a:['50','elli'],tip:'Gidiş 25 + dönüş 25 = 50.'},
  {t:'mc',q:'Sensörler neden sürekli tekrar tekrar ölçüm yapar?',opts:['Sera her an değişebilir','Sensör sıkılmasın diye','Pil bitsin diye'],a:0},
  {t:'type',q:'Gece ışık 10. Kural: "ışık < 20 ise lambaları yak". Lambalar yanar mı? (evet ya da hayır)',a:['evet'],tip:'10 < 20 doğru.'}
 ]}
],
 kupa:[
  {t:'mc',q:'Hangisi bir sensörün görevidir?',opts:['Çevreyi hissedip sinyale çevirmek','Elektriği depolamak','Işık saçmak','Kabloyu korumak'],a:0},
  {t:'mc',q:'Mesafe sensörü 8 cm gösteriyor. Robot duvara göre nerede?',opts:['Çok yakın','Çok uzak','Duvarın üstünde','Bilinemez'],a:0},
  {t:'mc',q:'Hangisi bir sistemin İŞLEM bölümüdür?',opts:['Mikrodenetleyici','Işık sensörü','Motor','LED'],a:0},
  {t:'mc',q:'Sera havası 35 °C olunca camlar açılıyor. Hangi sensör kullanılmış?',opts:['Sıcaklık sensörü','Işık sensörü','Mikrofon','Nem sensörü'],a:0},
  {t:'mc',q:'"Eğer biri yaklaşırsa kapıyı aç." Bu kuraldaki çıkış nedir?',opts:['Kapının açılması','Birinin yaklaşması','Sensör','Pil'],a:0},
  {t:'type',q:'Işık sensörü değeri 40. Kural: "Eğer ışık < 30 ise LED yak". LED yanar mı? (evet ya da hayır yaz)',a:['hayır','hayir'],tip:'40, 30\'dan küçük değil.'}
 ]},

/* ===== 5. ÜNİTE ===== */
{id:'ek5',field:'elektronik',icon:'pen',title:'Elektronik Tasarım ve Uygulamalar',desc:'Öğrendiklerimizi nasıl kullanırız?',badge:'Genç Elektronikçi',
 guide:[{h:'Öğrendiklerimizi nasıl kullanırız?',p:'Mühendisler önce bir ihtiyaç bulur, devreyi çizer, deneme tahtasında kurar, test eder ve geliştirir. Sen de aynı adımlarla kendi elektronik projelerini yapabilirsin.'},
        {h:'Sistem',p:'Sensör, beyin, çıkış ve güç kaynağı bir takım gibi birlikte çalışınca akıllı bir sistem ortaya çıkar.'},
        {h:'Bu ünitede',p:'Devre şeması çizmeyi, sistem kurmayı, test etmeyi ve geliştirmeyi öğreneceksin.'}],
 gloss:[
  ['Devre şeması','Devrenin sembollerle çizilmiş haritası.'],
  ['Breadboard','Lehim yapmadan parçaları takıp çıkarabildiğimiz deneme tahtası.'],
  ['Multimetre','Volt, amper ve direnç ölçen alet. Elektronikçinin büyüteci.'],
  ['Prototip','Bir fikrin ilk deneme modeli.'],
  ['Arıza bulma','Çalışmayan devrede sorunu adım adım aramak.']],
 lessons:[
 {id:'ek13',title:'Devre Tasarımına Giriş',desc:'Devre şeması, semboller ve deneme tahtası.',ex:[
  {t:'info',fig:'ekSembol',h:'Mühendislerin gizli alfabesi',p:'Mühendisler bir devreyi kurmadan önce <b>çizer</b>. Bu çizime <b>devre şeması</b> denir. Her parçanın kısa bir <b>sembolü</b> vardır. Dünyanın her yerindeki mühendisler aynı sembolleri anlar!'},
  {t:'match',q:'Sembolü parçasıyla eşleştir.',pairs:[['Uzun ve kısa iki çizgi','Pil'],['İçinde çarpı olan daire','Lamba'],['Zikzak çizgi','Direnç'],['İçinde M yazan daire','Motor']]},
  {t:'mc',fig:'ekSembol',q:'Devre şeması neye benzer?',opts:['Devrenin haritasına','Bir resme','Bir şarkıya'],a:0},
  {t:'mc',q:'Devre şemasında zikzak çizgi neyi gösterir?',opts:['Direnç','Pil','Motor'],a:0},
  {t:'info',fig:'ekBreadboard',h:'Breadboard: tak-çıkar tahtası',p:'<b>Breadboard</b> delikli bir deneme tahtasıdır. Parçaları <b>lehim yapmadan</b> takıp çıkarırız. Delikler sıra sıra içeriden <b>birbirine bağlıdır</b>. Hata yaparsan parçayı çek, başka yere tak. Bu kadar!'},
  {t:'mc',q:'Neden önce breadboard\'da deneriz?',opts:['Hatayı düzeltmek kolay olsun diye','Daha ağır olsun diye','Lehim daha güzel olsun diye'],a:0},
  {t:'order',q:'Tasarım adımlarını sırala.',lines:true,plain:true,items:['İhtiyacı belirle','Devre şemasını çiz','Malzeme listesi hazırla','Breadboard\'da kur']},
  {t:'line',q:'Bir gece lambası yapacağız. Hangi parçaya GEREK YOK?',lines:['Işık sensörü','LED','Direnç','Pervaneli motor'],a:[3],plain:true,tip:'Gece lambası ışık verir. Pervane döndürmeye gerek yok.'},
  {t:'type',q:'Bir LED 20 miliamper akım çeker. 3 LED toplam kaç miliamper çeker? (sadece sayıyı yaz)',a:['60','altmış','altmis'],tip:'20 + 20 + 20 = 60.'},
  {t:'mc',q:'Şemayı çizdin, kurdun ama lamba yanmadı. Şema ne işe yarar?',opts:['Kurduğunu şemayla karşılaştırıp hatayı bulursun','Hiçbir işe yaramaz, at','Şemayı silersin'],a:0},
  {t:'order',q:'Gece lambasında elektrik önce dirençten, sonra LED\'den geçiyor. Yolu sırala.',lines:true,plain:true,items:['Pilin artı (+) ucu','Direnç','LED','Pilin eksi (−) ucu']}
 ]},
 {id:'ek14',title:'Elektronik Sistem Oluşturma',desc:'Parçaları birleştirip akıllı bir sistem kurmak.',ex:[
  {t:'info',fig:'ekSaksi',h:'Proje: Akıllı Saksı!',p:'Hadi bir sistem kuralım. <b>Nem sensörü</b> toprağın kuruluğunu ölçer. <b>Beyin</b> (mikrodenetleyici) "toprak kuru mu?" diye bakar. Kuruysa <b>pompayı</b> çalıştırır ve çiçek sulanır. Tatilde bile çiçeğin susuz kalmaz!'},
  {t:'match',q:'Akıllı saksının parçalarını göreviyle eşleştir.',pairs:[['Nem sensörü','Toprağın kuruluğunu ölçer'],['Mikrodenetleyici','Karar verir'],['Su pompası','Saksıyı sular'],['Pil','Sisteme enerji verir']]},
  {t:'spot',q:'Toprağın kuruluğunu ölçen parçaya dokun.',img:'ekSaksi',spots:[[112,107,'Nem sensörü'],[200,104,'Beyin'],[290,104,'Pompa']],a:0},
  {t:'fill',q:'Akıllı saksının kodunu tamamla.',code:'eğer nem < 40 ise:\n    pompayı ___',opts:['çalıştır','durdur','boya'],a:0},
  {t:'order',q:'Akıllı saksı çalışırken olanları sırala.',lines:true,plain:true,items:['Toprak kurur','Nem sensörü düşük değer ölçer','Beyin pompayı açar','Toprak ıslanır, beyin pompayı kapatır']},
  {t:'mc',q:'Pompa ne zaman DURMALI?',opts:['Toprak yeterince ıslanınca','Hiç durmamalı','Toprak kuruyunca'],a:0,tip:'Yoksa saksı su içinde boğulur!'},
  {t:'type',q:'Toprağın nemi 30. Kural: “nem < 40 ise pompayı çalıştır”. Pompa çalışır mı? (evet ya da hayır yaz)',a:['evet'],tip:'30, 40\'tan küçük. Koşul doğru.'},
  {t:'info',fig:'teRobot',h:'Dev bir elektronik sistem: robot',p:'Bir yarışma robotu kocaman bir elektronik sistemdir. <b>Akü</b> enerji verir, <b>sigortalar</b> korur, <b>beyin</b> kodu çalıştırır, <b>motor sürücüler</b> motorları yönetir, <b>sensörler</b> çevreyi görür. Antioch Rising takımı da robotunu böyle kurar!'},
  {t:'mc',q:'Robotta kodu çalıştıran ve karar veren parça hangisi?',opts:['Beyin (ana bilgisayar)','Tekerlek','Akü'],a:0},
  {t:'mc',q:'Robotta neden büyük bir ana şalter vardır?',opts:['Tehlikede bütün elektriği hemen kesmek için','Süs olsun diye','Robot hızlansın diye'],a:0,tip:'Önce güvenlik! Ana şalter bütün sistemi bir anda kapatır.'},
  {t:'mc',q:'Sistemdeki parçalardan biri eksik olursa ne olur?',opts:['Sistem tam çalışmaz','Daha hızlı çalışır','Hiçbir şey değişmez'],a:0,tip:'Bir takım gibi: herkes kendi görevini yapmalı.'},
  {t:'match',q:'Projeyi en uygun sensörle eşleştir.',pairs:[['Hırsız alarmı','Hareket sensörü'],['Akıllı saksı','Nem sensörü'],['Otomatik gece lambası','Işık sensörü']]}
 ]},
 {id:'ek15',title:'Test Etme ve Geliştirme',desc:'Ölç, arızayı bul, daha iyisini yap.',ex:[
  {t:'info',fig:'ekMultimetre',h:'Elektronikçinin büyüteci',p:'<b>Multimetre</b>, elektronikçinin dedektif büyütecidir. Pilin <b>voltunu</b> ölçer, kablonun kopuk olup olmadığını <b>"bip"</b> sesiyle söyler. Gözle göremediğimiz elektriği görmemizi sağlar.'},
  {t:'mc',fig:'ekMultimetre',q:'1,5 voltluk pili ölçtün, multimetre 0,3 V gösteriyor. Ne anlarsın?',opts:['Pil bitmiş','Pil çok dolu','Multimetre bozuk olmalı'],a:0},
  {t:'spot',q:'Ölçülen voltu gösteren yere dokun.',img:'ekMultimetre',spots:[[94,56,'Ekran'],[94,122,'Seçme düğmesi'],[260,114,'Pil']],a:0},
  {t:'info',h:'Arıza dedektifliği',p:'Devre çalışmıyorsa panik yok! Dedektif gibi <b>en basit sebepten</b> başla: Pil dolu mu? Kablolar sıkı mı? LED doğru yönde mi? Her seferinde <b>tek bir şeyi</b> değiştir ve tekrar dene.'},
  {t:'order',q:'Arıza dedektifliğinin adımlarını sırala.',lines:true,plain:true,items:['Sorunu gözle ve not al','En basit sebepten başla','Tek bir şeyi değiştir','Tekrar test et']},
  {t:'line',q:'Multimetreyle hangisini ÖLÇEMEYİZ?',lines:['Pilin voltunu','Kablonun kopuk olup olmadığını','Kablonun rengini'],a:[2],plain:true},
  {t:'match',q:'Sorunu çözümüyle eşleştir.',pairs:[['LED yanmıyor','LED\'i ters çevirip dene'],['Lamba çok sönük','Pili yenile'],['Motor ters dönüyor','Kablolarının yerini değiştir'],['Pil ısınıyor','Kısa devre var, hemen ayır']]},
  {t:'info',fig:'ekDongu',h:'Bir tur daha!',p:'Mühendisler ilk denemede mükemmel olmayı beklemez. <b>Tasarla, kur, test et, geliştir</b> ve döngüye yeniden başla. Edison ampulü bulana kadar binlerce malzeme denedi. Her hata sana yeni bir şey öğretir!'},
  {t:'mc',fig:'ekDongu',q:'Test ettin ve küçük bir sorun buldun. Sırada ne var?',opts:['Geliştirip tekrar test etmek','Projeyi çöpe atmak','Hiç test etmemiş gibi davranmak'],a:0},
  {t:'mc',q:'Testlerin sonuçlarını neden bir deftere yazarız?',opts:['Neyi denediğimizi unutmayalım, karşılaştıralım','Defter dolsun','Öğretmen kızmasın'],a:0},
  {t:'type',q:'Akıllı saksı 5 testten 4\'ünde doğru çalıştı. Kaç testte hata yaptı? (sadece sayıyı yaz)',a:['1','bir'],tip:'5 − 4 = 1. O bir hatayı bulup düzeltmek senin görevin!'},
  {t:'fill',q:'Döngüyü tamamla.',code:'Tasarla → Kur → Test et → ___',opts:['Geliştir','Bitir','Unut'],a:0}
 ]},
 {id:'ekg5',title:'Görev: Bilim şenliği',desc:'Kendi elektronik projeni tasarla ve test et.',ex:[
  {t:'info',h:'Şenlik başlıyor!',p:'Okulun bilim şenliğinde bir proje sergileyeceksin: <b>otomatik gece lambası</b>. Tasarla, kur, test et ve geliştir!'},
  {t:'order',q:'Proje adımlarını sırala.',lines:true,plain:true,items:['İhtiyacı belirle','Devre şemasını çiz','Breadboard\'da kur','Test et','Geliştir']},
  {t:'line',q:'Gece lambası için hangi parça GEREKMEZ?',lines:['Işık sensörü','LED','Direnç','Su pompası'],a:[3],plain:true},
  {t:'mc',q:'Neden önce breadboard kullanırız?',opts:['Lehim yapmadan kolayca deneyip düzeltmek için','Daha ağır olsun diye','Süs olsun diye'],a:0},
  {t:'match',q:'Parçayı görevine göre eşleştir.',pairs:[['Işık sensörü','Giriş'],['Mikrodenetleyici','İşlem'],['LED','Çıkış']]},
  {t:'mc',mono:true,q:'Test: oda aydınlık ama LED yanıyor. Hangi kural yanlış yazılmış?',opts:['eğer ışık > 20 ise LED\'i yak','eğer ışık < 20 ise LED\'i yak'],a:0,tip:'Aydınlıkta ışık büyüktür. Doğru kural "küçükse yak" olmalı.'},
  {t:'mc',q:'Multimetre pili 0,2 V gösteriyor. Ne yaparsın?',opts:['Pili değiştiririm','LED\'i değiştiririm','Projeyi bırakırım'],a:0},
  {t:'type',q:'Projede 4 LED var, her biri 20 mA. Toplam kaç mA?',a:['80','seksen'],tip:'4 × 20 = 80.'},
  {t:'mc',q:'Ziyaretçiler projeni çok beğendi! Sırada ne var?',opts:['Geri bildirimle geliştirmek','Hiçbir şeyi değiştirmemek','Projeyi atmak'],a:0}
 ]}
],
 kupa:[
  {t:'mc',q:'Devreyi kurmadan önce ne çizeriz?',opts:['Devre şeması','Manzara resmi','Harita','Hiçbir şey'],a:0},
  {t:'mc',q:'Breadboard\'un en büyük faydası nedir?',opts:['Lehimsiz tak-çıkar deneme','Elektrik üretmesi','Işık vermesi','Ses çıkarması'],a:0},
  {t:'mc',q:'Pilin voltunu hangi aletle ölçeriz?',opts:['Multimetre','Cetvel','Termometre','Pusula'],a:0},
  {t:'mc',q:'Devre çalışmıyor. İlk neye bakarsın?',opts:['Pil dolu mu','Kabloların rengi','Masanın boyu','Odanın sıcaklığı'],a:0},
  {t:'mc',q:'Mühendislik döngüsünde "test et" adımından sonra ne gelir?',opts:['Geliştir','Bitir ve unut','Tasarımı sil','Satın al'],a:0},
  {t:'mc',q:'Bir projenin ilk deneme modeline ne denir?',opts:['Prototip','Sigorta','Kondansatör','Şema'],a:0}
 ]}
];

/* ===================== 6. ÜNİTE: ARDUINO İLE KODLAMA =====================
   U dizisinin sonuna eklenir (egitim.js). */
Object.assign(FIG,{
 ekArduino:`<svg viewBox="0 0 360 200">
  <rect x="40" y="36" width="270" height="140" rx="10" fill="#1F7A8C" stroke="${GK.ink}" stroke-width="3"/>
  <rect x="20" y="62" width="44" height="34" rx="3" fill="${GK.steel}" stroke="${GK.ink}" stroke-width="2.5"/>${gt(84,84,'USB',{s:11,c:GK.cream})}
  <rect x="24" y="126" width="34" height="34" rx="3" fill="${GK.ink}"/>${gt(84,148,'Güç',{s:11,c:GK.cream})}
  <rect x="140" y="92" width="110" height="34" rx="3" fill="${GK.ink}"/>${Array.from({length:8},(_,i)=>`<path d="M${148+i*13} 92V86M${148+i*13} 126V132" stroke="${GK.steel}" stroke-width="3"/>`).join('')}${gt(195,114,'BEYİN',{s:12,c:GK.cream})}
  <rect x="120" y="40" width="180" height="16" rx="2" fill="${GK.ink}"/>${Array.from({length:12},(_,i)=>`<rect x="${125+i*14.5}" y="44" width="7" height="8" fill="#555"/>`).join('')}
  ${gt(287,68,'13',{s:11,c:GK.cream})}
  <circle class="ekGlow" cx="270" cy="78" r="14" fill="${GK.yellow}"/><rect x="264" y="72" width="12" height="12" rx="2" fill="${GK.yellow}" stroke="${GK.ink}" stroke-width="1.5"/>${gt(244,82,'L',{s:11,c:GK.cream})}
  <rect x="120" y="152" width="180" height="16" rx="2" fill="${GK.ink}"/>${Array.from({length:12},(_,i)=>`<rect x="${125+i*14.5}" y="156" width="7" height="8" fill="#555"/>`).join('')}
  ${gt(210,30,'Dijital pinler',{s:11})}${gt(210,190,'Analog pinler (A0...)',{s:11})}</svg>`,
 ekBlink:`<svg viewBox="0 0 360 150">
  ${[[60,'HIGH',true],[180,'LOW',false],[300,'HIGH',true]].map(([x,t,on])=>`${on?`<circle class="ekGlow" cx="${x}" cy="52" r="30" fill="${GK.red}"/>`:''}<path d="M${x-14} 74V48A14 14 0 0 1 ${x+14} 48V74Z" fill="${on?'#E25A48':GK.sand}" stroke="${GK.ink}" stroke-width="2.5"/>${gt(x,102,t,{s:14,c:on?GK.terra:GK.steelD})}${gt(x,122,'1 saniye',{s:11,w:600,c:'#6B604A'})}`).join('')}
  ${ekArrow(90,148,60)}${ekArrow(210,268,60)}${gt(180,144,'Sonsuza kadar tekrar: loop()',{s:12,c:GK.terra})}</svg>`
});
const ELK6={id:'ek6',field:'elektronik',icon:'code',ord:11.5,title:'Arduino ile Kodlama',desc:'Elektroniği kodla yönet.',badge:'Arduino Ustası',
 guide:[{h:'Arduino nedir?',p:'Arduino, kod yazarak LED, motor ve sensörleri yönetebildiğimiz küçük bir bilgisayar kartıdır.'},
        {h:'setup ve loop',p:'setup() bir kez, en başta çalışır. loop() ise sonsuza kadar tekrar tekrar çalışır.',code:'void setup() {\n  pinMode(13, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(13, HIGH);\n}'},
        {h:'Pinler',p:'Pinler kartın bacaklarıdır. Dijital pinler açık/kapalı (HIGH/LOW), analog pinler 0 ile 1023 arasında değer okur.'}],
 gloss:[
  ['Arduino','Kodla elektronik parçaları yöneten küçük bilgisayar kartı.'],
  ['Pin','Kartın parçalara bağlandığı bacakları.','13 numaralı pin'],
  ['HIGH / LOW','Pini aç (5 volt) / kapat (0 volt).'],
  ['delay','Bekle. Milisaniye cinsinden: 1000 = 1 saniye.','delay(500)'],
  ['loop','Sonsuza kadar tekrar eden ana döngü.']],
 lessons:[
 {id:'eka1',title:'Arduino ile Tanış',ex:[
  {t:'info',fig:'ekArduino',h:'Cebe sığan beyin',p:'<b>Arduino</b>, kod yazarak LED\'leri, motorları ve sensörleri yönettiğimiz küçük bir bilgisayar kartıdır. Kodu bilgisayarda yazar, USB kablosuyla karta göndeririz.'},
  {t:'mc',q:'Arduino ne işe yarar?',opts:['Kodla elektronik parçaları yönetir','Sadece ışık verir','Pil gibi enerji depolar'],a:0},
  {t:'spot',q:'Kodu karta gönderdiğimiz kablonun takıldığı yere dokun.',img:'ekArduino',spots:[[42,79,'USB girişi'],[195,109,'Beyin (çip)'],[270,78,'13. pindeki LED']],a:0},
  {t:'info',h:'Pinler: kartın bacakları',p:'Kartın kenarındaki deliklere <b>pin</b> denir. LED\'i, motoru ya da sensörü bu pinlere bağlarız. Her pinin bir <b>numarası</b> vardır.'},
  {t:'mc',q:'LED\'i Arduino\'nun neresine bağlarız?',opts:['Bir pine','Ekrana','Hoparlöre'],a:0},
  {t:'info',h:'setup ve loop',p:'Arduino kodunun iki bölümü vardır. <code>setup()</code> en başta <b>bir kez</b> çalışır. <code>loop()</code> ise <b>sonsuza kadar</b> tekrar eder.',code:'void setup() {\n  // bir kez çalışır\n}\nvoid loop() {\n  // hep tekrar eder\n}'},
  {t:'match',q:'Eşleştir.',mono:true,pairs:[['setup()','En başta bir kez çalışır'],['loop()','Sonsuza kadar tekrar eder'],['pin','Parçaların bağlandığı bacak']]},
  {t:'mc',q:'Robot açıldığında sensörü sürekli okumalı. Bu kod nereye yazılır?',opts:['loop() içine','setup() içine','Hiçbir yere'],a:0,tip:'Sürekli yapılacak işler loop\'ta.'},
  {t:'order',q:'Arduino\'yu çalıştırmanın adımlarını sırala.',lines:true,plain:true,items:['Bilgisayarda kodu yaz','USB kablosunu tak','Kodu karta yükle','Kart kodu çalıştırır']},
  {t:'type',q:'loop() 1 saniyede 1000 kez dönüyor. 3 saniyede kaç kez döner?',a:['3000','üç bin','üçbin','ucbin'],tip:'1000 × 3 = 3000.'}
 ]},
 {id:'eka2',title:'LED\'i Kodla Yak',ex:[
  {t:'info',h:'HIGH ve LOW',p:'<code>digitalWrite(13, HIGH)</code> 13. pini <b>açar</b>, LED yanar. <code>LOW</code> ise <b>kapatır</b>. Önce setup\'ta pini çıkış (OUTPUT) yaparız.',code:'void setup() {\n  pinMode(13, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(13, HIGH);\n}'},
  {t:'mc',q:'LED\'i yakmak için hangisi?',mono:true,opts:['digitalWrite(13, HIGH);','digitalWrite(13, LOW);','delay(13);'],a:0},
  {t:'fill',q:'LED\'i söndür.',code:'digitalWrite(13, ___);',opts:['LOW','HIGH','OUTPUT'],a:0},
  {t:'info',fig:'ekBlink',h:'delay: bekle!',p:'<code>delay(1000)</code> 1000 milisaniye, yani <b>1 saniye</b> bekletir. Yak, bekle, söndür, bekle: LED yanıp söner! Buna <b>Blink</b> denir.',code:'void loop() {\n  digitalWrite(13, HIGH);\n  delay(1000);\n  digitalWrite(13, LOW);\n  delay(1000);\n}'},
  {t:'type',q:'delay(500) kaç milisaniye bekletir?',a:['500','beş yüz','beşyüz'],tip:'Parantezin içindeki sayı kadar milisaniye.'},
  {t:'mc',q:'delay(2000) kaç saniyedir?',opts:['2 saniye','2000 saniye','20 saniye'],a:0,tip:'1000 milisaniye = 1 saniye.'},
  {t:'order',q:'Blink kodunu sırala.',lines:true,items:['digitalWrite(13, HIGH);','delay(1000);','digitalWrite(13, LOW);','delay(1000);']},
  {t:'line',q:'LED hiç sönmüyor gibi görünüyor. Hangi satır eksik bekliyor?',lines:['digitalWrite(13, HIGH);','delay(1000);','digitalWrite(13, LOW);'],a:[2],tip:'Söndükten hemen sonra loop başa döner ve LED yine yanar. LOW\'dan sonra da delay gerekir.'},
  {t:'type',q:'LED 1 saniye yanıp 1 saniye sönüyor. 10 saniyede kaç kez yanar?',a:['5','beş','bes'],tip:'Her yanıp sönme 2 saniye: 10 ÷ 2 = 5.'},
  {t:'fill',q:'LED daha hızlı yanıp sönsün.',code:'digitalWrite(13, HIGH);\ndelay(___);',opts:['200','2000','5000'],a:0,tip:'Daha kısa bekleme = daha hızlı yanıp sönme.'}
 ]},
 {id:'eka3',title:'Sensörü Oku',ex:[
  {t:'info',h:'Düğmeyi oku',p:'<code>digitalRead(2)</code> 2. pindeki düğmeye basılıp basılmadığını okur: basılıysa <b>HIGH</b>, değilse <b>LOW</b>.',code:'if (digitalRead(2) == HIGH) {\n  digitalWrite(13, HIGH);\n}'},
  {t:'mc',q:'digitalRead ne yapar?',opts:['Pindeki durumu okur','LED\'i yakar','Bekler'],a:0},
  {t:'mc',q:'Düğmeye basıldı. LED ne olur?',code:'if (digitalRead(2) == HIGH) {\n  digitalWrite(13, HIGH);\n} else {\n  digitalWrite(13, LOW);\n}',opts:['Yanar','Söner','Yanıp söner'],a:0},
  {t:'info',h:'Analog okuma',p:'Işık sensörü gibi parçalar "biraz" değer verir. <code>analogRead(A0)</code> <b>0 ile 1023</b> arasında bir sayı okur. Karanlıkta küçük, aydınlıkta büyük.',code:'int isik = analogRead(A0);\nif (isik < 300) {\n  digitalWrite(13, HIGH);\n}'},
  {t:'mc',q:'analogRead hangi aralıkta sayı verir?',opts:['0 ile 1023','0 ile 1','1 ile 10'],a:0},
  {t:'mc',q:'isik = 150. LED ne olur?',code:'if (isik < 300) {\n  digitalWrite(13, HIGH);\n} else {\n  digitalWrite(13, LOW);\n}',opts:['Yanar','Söner'],a:0,tip:'150, 300\'den küçük: karanlık, LED yanar.'},
  {t:'type',q:'isik = 800 olursa LED yanar mı? (evet ya da hayır)',code:'if (isik < 300) {\n  digitalWrite(13, HIGH);\n} else {\n  digitalWrite(13, LOW);\n}',a:['hayır','hayir'],tip:'800, 300\'den küçük değil.'},
  {t:'match',q:'Eşleştir.',mono:true,pairs:[['digitalRead(2)','Düğme basılı mı?'],['analogRead(A0)','Işık ne kadar?'],['digitalWrite(13, HIGH)','LED\'i yak']]},
  {t:'fill',q:'Hava kararınca LED yansın.',code:'if (analogRead(A0) ___ 300) {\n  digitalWrite(13, HIGH);\n}',opts:['<','>','=='],a:0},
  {t:'type',q:'analogRead en fazla kaç verebilir?',a:['1023','bin yirmi üç','binyirmiüç'],tip:'0 ile 1023 arası.'}
 ]},
 {id:'ekag',title:'Görev: Trafik lambası',ex:[
  {t:'info',h:'Kavşak senin!',p:'Okulun önüne Arduino ile bir trafik lambası yapıyoruz. Kırmızı LED 11., sarı 12., yeşil 13. pinde. Kodları sen yazacaksın!'},
  {t:'match',q:'Rengi pinle eşleştir.',pairs:[['Kırmızı LED','11. pin'],['Sarı LED','12. pin'],['Yeşil LED','13. pin']]},
  {t:'fill',q:'Yeşil ışığı yak.',code:'digitalWrite(___, HIGH);',opts:['13','11','12'],a:0},
  {t:'order',q:'Yeşili yak, 5 saniye bekle, yeşili söndür, sonra sarıyı yak. Kodu sırala.',lines:true,items:['digitalWrite(13, HIGH);','delay(5000);','digitalWrite(13, LOW);','digitalWrite(12, HIGH);']},
  {t:'type',q:'Yeşil kaç saniye yanar?',code:'digitalWrite(13, HIGH);\ndelay(5000);\ndigitalWrite(13, LOW);',a:['5','beş','bes'],tip:'5000 milisaniye = 5 saniye.'},
  {t:'mc',q:'Bu kod setup\'a mı loop\'a mı yazılmalı?',opts:['loop: lamba sürekli dönsün','setup: bir kez yeter'],a:0},
  {t:'line',q:'Sarı ışık hiç sönmüyor. Hangi satır eksik ya da yanlış?',lines:['digitalWrite(12, HIGH);','delay(2000);','digitalWrite(12, HIGH);'],a:[2],tip:'Söndürmek için LOW yazılmalı.'},
  {t:'mc',q:'Yaya düğmesine basılınca kırmızı yansın. Hangi kod doğru?',mono:true,opts:['if (digitalRead(2) == HIGH) {\n  digitalWrite(11, HIGH);\n}','if (digitalRead(11) == HIGH) {\n  digitalWrite(2, HIGH);\n}'],a:0,tip:'Düğme 2. pinde okunur, kırmızı LED 11. pinde yakılır.'},
  {t:'type',q:'Bir tur: yeşil 5 s, sarı 2 s, kırmızı 5 s. Bir tur kaç saniye sürer?',a:['12','on iki','oniki'],tip:'5 + 2 + 5 = 12.'},
  {t:'mc',q:'Lamba çalıştı! Gerçek trafik lambalarında neyi geliştirebiliriz?',opts:['Araç sayısına göre süreyi değiştiren sensör eklemek','LED\'leri sökmek','Kodu silmek'],a:0}
 ]}
],
 kupa:[
  {t:'mc',q:'Arduino kodunda sürekli tekrar eden bölüm hangisi?',opts:['loop()','setup()','pinMode()','delay()'],a:0},
  {t:'mc',q:'delay(1000) kaç saniye bekletir?',opts:['1','1000','10','100'],a:0},
  {t:'mc',q:'LED\'i söndürmek için hangisi?',opts:['digitalWrite(13, LOW);','digitalWrite(13, HIGH);','analogRead(13);','delay(0);'],a:0},
  {t:'mc',q:'Işık sensörünü okumak için hangisi?',opts:['analogRead(A0)','digitalWrite(A0)','pinMode(A0)','delay(A0)'],a:0},
  {t:'mc',q:'Kodu karta neyle gönderiyoruz?',opts:['USB kablosu','Hoparlör','Pil','Mıknatıs'],a:0},
  {t:'type',q:'delay(3000) kaç saniyedir?',a:['3','üç','uc']}
 ]};
