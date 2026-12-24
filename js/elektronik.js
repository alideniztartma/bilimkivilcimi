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
  ${gt(200,98,'1',{s:13,a:'start'})}${br?gt(300,70,'Bozuk!',{s:13,c:GK.red,a:'start'}):gt(320,98,'2',{s:13,a:'start'})}${gt(16,96,'Pil',{s:12,a:'end'})}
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

/* ---------- Tahmin dersleri için ek görseller ---------- */
const ekLampSoluk=(x,y)=>`<circle cx="${x}" cy="${y}" r="26" fill="${GK.ember}" opacity=".12"/><circle cx="${x}" cy="${y}" r="18" fill="#F1DFA6" stroke="${GK.ink}" stroke-width="3"/><path d="M${x-8} ${y+6}L${x-4} ${y-5}L${x} ${y+3}L${x+4} ${y-5}L${x+8} ${y+6}" fill="none" stroke="${GK.steelD}" stroke-width="2.5" stroke-linejoin="round"/>`;
/* Seri devre: üç lamba, ışık paylaşılır (sönük) */
FIG.ekSeri3=`<svg viewBox="0 0 360 192">${ekWire('M60 66V36H300V150H60V118',true)}${ekBat(60,92)}${ekLampSoluk(115,36)}${ekLampSoluk(180,36)}${ekLampSoluk(245,36)}
  ${gt(115,78,'1',{s:12})}${gt(180,78,'2',{s:12})}${gt(245,78,'3',{s:12})}${gt(26,96,'Pil',{s:12,a:'end'})}${gt(180,184,'Lamba çoğaldı: pilin gücü paylaşıldı, ışık sönük',{s:13,c:GK.terra})}</svg>`;
/* Paralel devre: üç lamba, hepsi tam parlak */
FIG.ekParalel3=`<svg viewBox="0 0 360 192">${['M50 66V30H130V158H50V118','M50 66V30H210V158H50V118','M50 66V30H290V158H50V118'].map(d=>ekWire(d,true)).join('')}
  ${ekBat(50,92)}${ekLamp(130,94,true,false)}${ekLamp(210,94,true,false)}${ekLamp(290,94,true,false)}
  ${gt(16,96,'Pil',{s:12,a:'end'})}${gt(180,184,'Üç ayrı yol: hepsi tam parlak',{s:13,c:GK.terra})}</svg>`;
/* LED + direnç + pil devresi: durum 'ok' | 'direncsiz' | 'patla' | 'ters' | 'dogru' */
function ekLedDevre(st){
  const on=st==='ok'||st==='dogru'||st==='direncsiz',ters=st==='ters',res=st!=='direncsiz'&&st!=='patla',x=250,y=36;
  const cap={ok:'Direnç var: LED güvenle parlıyor',dogru:'LED doğru yönde: yanıyor',ters:'LED ters takıldı: elektrik geçmez, yanmaz',direncsiz:'Dirençsiz LED: çok akım geçecek!',patla:'Pat! Çok akım LED\'i bozdu'}[st];
  const capc=(st==='ters'||st==='direncsiz'||st==='patla')?GK.red:GK.terra;
  const body=ters?'#B9A98A':'#E25A48';
  return `<svg viewBox="0 0 360 192">${ekWire('M60 66V36H300V150H60V118',on&&!ters)}${ekBat(60,92)}
  ${res?`<rect x="120" y="22" width="60" height="28" rx="12" fill="#E2C792" stroke="${GK.ink}" stroke-width="2.5"/>${[[132,'#8E5A2B'],[144,GK.ink],[156,GK.red],[168,GK.gold]].map(([dx,c])=>`<rect x="${dx}" y="23" width="6" height="26" fill="${c}"/>`).join('')}${gt(150,66,'Direnç',{s:12})}`:''}
  ${on?`<circle class="ekGlow" cx="${x}" cy="${y}" r="34" fill="${GK.red}"/>`:''}
  <path d="M${x-18} ${y+16}V${y-6}A18 18 0 0 1 ${x+18} ${y-6}V${y+16}Z" fill="${st==='patla'?'#3A3A3A':body}" stroke="${GK.ink}" stroke-width="3"/>
  ${st==='patla'?`<g opacity=".8"><circle cx="${x+30}" cy="${y-4}" r="9" fill="${GK.steel}"/><circle cx="${x+40}" cy="${y-18}" r="8" fill="${GK.steelD}"/><circle cx="${x+26}" cy="${y-20}" r="7" fill="${GK.steel}"/></g>`:''}
  ${ters?`<path d="M${x-8} ${y+30}H${x+10}M${x+2} ${y+24}L${x-8} ${y+30}L${x+2} ${y+36}" fill="none" stroke="${GK.red}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`:''}
  ${gt(x,y+54,'LED',{s:12})}${gt(26,96,'Pil',{s:12,a:'end'})}${gt(180,184,cap,{s:13,c:capc})}</svg>`;
}
FIG.ekLedDogru=ekLedDevre('dogru');FIG.ekLedTers=ekLedDevre('ters');FIG.ekLedDirencsiz=ekLedDevre('direncsiz');FIG.ekLedPatla=ekLedDevre('patla');FIG.ekLedDirencli=ekLedDevre('ok');

/* ---------- Üniteler ---------- */
const ELK=[
/* ===== 1. ÜNİTE ===== */
{id:'ek1',field:'elektronik',icon:'bulb',ord:8.1,title:'Elektroniği Tanıyalım',desc:'Elektronik nedir?',badge:'Kıvılcım Kaşifi',
 guide:[{h:'Elektronik nedir?',p:'Elektronik, elektriği minik parçalarla yönetmektir. Telefon, bilgisayar ve robotlar böyle çalışır.'},
        {h:'Elektrik ve akım',p:'Pil elektrik enerjisi sağlar. Tam bir devrede elektrik yükleri hareket eder.'},
        {h:'Bu ünitede',p:'Elektriğin nasıl aktığını ve nelerden geçtiğini öğreneceksin.'}],
 gloss:[
  ['Elektronik','Elektriği minik parçalarla yönetmek.','Telefon, bilgisayar, robot'],
  ['Elektron','Atomda çekirdeğin çevresinde bulunan eksi (−) yüklü parçacık.'],
  ['Akım','Elektriğin kabloda akması. Birimi amper (A).'],
  ['Gerilim','Yükleri hareket ettiren elektriksel fark. Birimi volt (V).','Kalem pil 1,5 V'],
  ['İletken','Elektriği geçiren madde.','Bakır, demir, alüminyum'],
  ['Yalıtkan','Elektriği geçirmeyen madde.','Plastik, lastik, tahta']],
 lessons:[
 {id:'ek01',rev:3,title:'Elektronik Nedir?',desc:'Elektronik nedir, nerede var?'},
 {id:'ek02',rev:3,title:'Elektrik Akar',desc:'Elektrik kabloda su gibi akar.'},
 {id:'ek03',rev:3,title:'İletkenler ve Yalıtkanlar',desc:'Elektrik nelerden geçer?'},
 {id:'ekg1',rev:3,title:'Görev: Elektronik avı',desc:'Evdeki gizli elektronikleri bul.'}
]},

/* ===== 2. ÜNİTE ===== */
{id:'ek2',field:'elektronik',icon:'loop',ord:8.2,title:'Elektrik Devrelerinin Temelleri',desc:'Elektrik devresi nasıl çalışır?',badge:'Devre Kurucu',
 guide:[{h:'Devre nasıl çalışır?',p:'Elektrik pilden çıkar, kablodan ve lambadan geçer, pile döner. Bu kapalı yola devre denir.'},
        {h:'Seri ve paralel',p:'Seride tek yol var, biri sönerse hepsi söner. Paralelde her lambanın kendi yolu var.'},
        {h:'Bu ünitede',p:'Devrenin parçalarını, seri ve paralel bağlamayı öğreneceksin.'}],
 gloss:[
  ['Devre','Elektriğin pilden çıkıp geri döndüğü kapalı yol.'],
  ['Anahtar','Devreyi açıp kapatan düğme.'],
  ['Alıcı','Elektrikle iş yapan parça.','Lamba, motor, zil'],
  ['Kısa devre','Pilin iki ucu doğrudan birleşir. Pil ısınır, tehlikelidir.'],
  ['Seri devre','Parçalar art arda, tek yolda bağlıdır.'],
  ['Paralel devre','Her parçanın kendi yolu vardır.','Evdeki lambalar']],
 lessons:[
 {id:'ek04',rev:3,lab:'devre',title:'Elektrik Devresinin Elemanları',desc:'Pil, kablo, anahtar ve alıcılar.'},
 {id:'ek05',rev:2,lab:'devre',title:'Seri Devreler',desc:'Parçalar tek yolda art arda.'},
 {id:'ek06',rev:2,lab:'devre',title:'Paralel Devreler',desc:'Her parçanın kendi yolu var.'},
 {id:'ekg2',rev:2,title:'Görev: Ağaç ev ışıkları',desc:'Ağaç eve ışık devresi kur.'}
]},

/* ===== 3. ÜNİTE ===== */
{id:'ek3',field:'elektronik',icon:'chip',title:'Elektronik Devre Elemanları',desc:'Elektronik devreleri oluşturan parçalar nelerdir?',badge:'Parça Ustası',
 guide:[{h:'Hangi parçalar var?',p:'Direnç akımı azaltır. Kondansatör elektrik enerjisini depolar. Diyot tek yönde geçirir. Transistör anahtar gibidir.'},
        {h:'LED',p:'LED ışık veren bir diyottur. Uzun bacak artıya, kısa bacak eksiye gider.'},
        {h:'Bu ünitede',p:'Direnç, kondansatör, LED, diyot ve transistörü tanıyacaksın.'}],
 gloss:[
  ['Direnç','Akımı azaltan parça. Birimi ohm (Ω).','LED\'in koruyucusu'],
  ['Kondansatör','Elektrik enerjisini depolayıp verebilen parça.','Fotoğraf makinesi flaşı'],
  ['Diyot','Elektriği tek yönde geçiren parça.'],
  ['LED','Işık veren diyot. Az enerji harcar.'],
  ['Transistör','Küçük sinyalle büyük akımı açıp kapatan anahtar.']],
 lessons:[
 {id:'ek07',rev:2,title:'Direnç ve Kondansatör',desc:'Akımı azaltan ve elektriği biriktiren parçalar.'},
 {id:'ek08',rev:2,title:'LED ve Diyot',desc:'Tek yönlü kapı diyot ve ışık veren LED.'},
 {id:'ek09',rev:2,title:'Transistör',desc:'Elektroniğin minik anahtarı.'},
 {id:'ekg3',rev:2,title:'Görev: Bozuk oyuncak',desc:'Işıklı oyuncak arabayı tamir et.'}
]},

/* ===== 4. ÜNİTE ===== */
{id:'ek4',field:'elektronik',icon:'eye',title:'Sensörler ve Elektronik Kontrol',desc:'Cihazlar çevreyi nasıl algılar?',badge:'Sensör Avcısı',
 guide:[{h:'Cihazlar nasıl algılar?',p:'Sensörler ışığı, sıcaklığı, mesafeyi hisseder. Bunu sinyale çevirir, beyin karar verir.'},
        {h:'Kontrol',p:'Sistem giriş, işlem ve çıkıştan oluşur. "Eğer karanlıksa LED\'i yak" gibi kurallarla çalışır.'},
        {h:'Bu ünitede',p:'Sensörleri tanıyacak, ölçüm yapacak, LED ve motor yöneteceksin.'}],
 gloss:[
  ['Sensör','Işık, sıcaklık, mesafe gibi şeyleri hissedip sinyale çeviren parça.'],
  ['Ultrasonik sensör','Ses yollayıp yankıyla mesafe ölçen sensör.','Yarasa gibi'],
  ['Mikrodenetleyici','Sensörü okuyup karar veren minik bilgisayar. Sistemin beyni.'],
  ['Giriş','Sisteme bilgi getiren parça.','Sensör, düğme'],
  ['Çıkış','Kararı uygulayan parça.','LED, motor, hoparlör']],
 lessons:[
 {id:'ek10',rev:2,title:'Sensörleri Tanıyalım',desc:'Cihazların göz, kulak ve derisi.'},
 {id:'ek11',rev:2,title:'Sensörlerle Ölçüm',desc:'Işık, sıcaklık ve mesafe ölçmek.'},
 {id:'ek12',rev:2,title:'Elektronik Kontrol Sistemleri',desc:'Sensöre göre LED ya da motoru yönetmek.'},
 {id:'ekg4',rev:2,title:'Görev: Akıllı sera',desc:'Kendi kendini yöneten sera.'}
]},

/* ===== 5. ÜNİTE ===== */
{id:'ek5',field:'elektronik',icon:'pen',title:'Elektronik Tasarım ve Uygulamalar',desc:'Öğrendiklerimizi nasıl kullanırız?',badge:'Genç Elektronikçi',
 guide:[{h:'Nasıl proje yapılır?',p:'Önce ihtiyacı bul. Sonra çiz, kur, test et ve geliştir.'},
        {h:'Sistem',p:'Sensör, beyin, çıkış ve pil birlikte çalışır. Böylece akıllı bir sistem olur.'},
        {h:'Bu ünitede',p:'Şema çizmeyi, sistem kurmayı ve test etmeyi öğreneceksin.'}],
 gloss:[
  ['Devre şeması','Devrenin sembollerle çizilmiş haritası.'],
  ['Breadboard','Lehimsiz parça takıp çıkardığımız deneme tahtası.'],
  ['Multimetre','Volt, akım ve direnç ölçen alet.'],
  ['Prototip','Bir fikrin ilk deneme modeli.'],
  ['Arıza bulma','Bozuk devrede sorunu adım adım aramak.']],
 lessons:[
 {id:'ek13',rev:2,title:'Devre Tasarımına Giriş',desc:'Devre şeması, semboller ve deneme tahtası.'},
 {id:'ek14',rev:2,title:'Elektronik Sistem Oluşturma',desc:'Parçaları birleştirip akıllı sistem kurmak.'},
 {id:'ek15',rev:2,lab:'devre',title:'Test Etme ve Geliştirme',desc:'Ölç, arızayı bul, daha iyisini yap.'},
 {id:'ekg5',rev:2,title:'Görev: Bilim şenliği',desc:'Kendi projeni tasarla ve test et.'}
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
 guide:[{h:'Arduino nedir?',p:'Arduino küçük bir bilgisayar kartıdır. Kod yazarak LED, motor ve sensör yönetiriz.'},
        {h:'setup ve loop',p:'setup() en başta bir kez çalışır. loop() hep tekrar eder.',code:'void setup() {\n  pinMode(13, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(13, HIGH);\n}'},
        {h:'Pinler',p:'Pinler kartın bacaklarıdır. Dijital pin açık ya da kapalıdır. Analog pin 0 ile 1023 arası okur.'}],
 gloss:[
  ['Arduino','Kodla elektronik parçaları yöneten küçük bilgisayar kartı.'],
  ['Pin','Kartın parçalara bağlandığı bacak.','13 numaralı pin'],
  ['HIGH / LOW','Pini aç (5 volt) ya da kapat (0 volt).'],
  ['delay','Bekle. 1000 milisaniye 1 saniyedir.','delay(500)'],
  ['loop','Hep tekrar eden ana döngü.']],
 lessons:[
 {id:'eka1',rev:2,title:'Arduino ile Tanış'},
 {id:'eka2',rev:2,title:'LED\'i Kodla Yak'},
 {id:'eka3',rev:2,title:'Sensörü Oku'},
 {id:'ekag',rev:2,title:'Görev: Trafik lambası'}
]};
