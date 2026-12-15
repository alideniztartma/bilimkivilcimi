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
 {id:'ek01',rev:2,title:'Elektronik Nedir?',desc:'Elektroniğin ne olduğunu ve günlük hayattaki yerini.',
  gorev:{h:'Anka\'nın yuvasında elektronik avı',p:'Anka yeni yuvasına taşındı. Burada hangi eşyalar elektronik? Dedektif ol, hepsini bul!',son:'Yuvadaki elektronikleri buldun. Dedektif Anka seninle gurur duyuyor!'},ex:[
  {t:'tahmin',once:'teElek',q:'Duvardaki lambayı da telefonu da elektrik çalıştırır. Fark sence ne?',opts:['Telefon elektriği küçük parçalarla yönetip karar verir','İkisi de tamamen aynıdır'],a:0,neden:'Lamba sadece açılır ya da kapanır. Telefonda milyonlarca minik parça elektriği yönetir. İşte bu <b>elektronik</b>!',tip:'Elektronik, elektriği akıllıca yönetmektir.'},
  {t:'info',fig:'ekElektronik',h:'Dedektif Anka iş başında!',p:'<b>Elektronik</b>, elektriği minik parçalarla <b>yöneten</b> bilim dalıdır.',adim:['Telefon, kumanda, robot... Hepsi <b>elektronik</b> sayesinde çalışır.','Duvardaki lamba sadece <b>açılır ve kapanır</b>. Bu elektriktir.','Telefon dokunuşunu <b>anlar</b>, karar verir, oyun oynatır. Bu elektroniktir.']},
  {t:'ayir',q:'Hangisi elektronik, hangisi değil? Dedektif gibi ayır.',kutular:['Elektronik','Elektronik değil'],ogeler:[['Akıllı telefon',0],['Kum saati',1],['Dijital saat',0],['Mum',1],['Oyun konsolu',0],['Kâğıt uçak',1]],tip:'Elektroniklerde pil ya da prizle çalışan minik parçalar var. Kum saati, mum ve kâğıt uçakta yok.'},
  {t:'match',q:'Elektronik cihazı yaptığı işle eşleştir.',pairs:[['Uzaktan kumanda','Televizyona görünmez ışıkla mesaj yollar'],['Dijital termometre','Ateşini ölçer'],['Trafik ışığı','Sırayla renk değiştirir'],['Oyun konsolu','Oyunu ekranda oynatır']]},
  {t:'order',q:'Kumandanın tuşuna bastın. Sonra ne olur? Sırala.',lines:true,plain:true,items:['Tuşa basarsın','Kumanda görünmez bir ışık yollar','Televizyon ışığı okur','Kanal değişir']},
  {t:'line',q:'Dedektif görevi: Hangisinde elektronik YOK?',lines:['Akıllı telefon','Uzaktan kumanda','Kum saati','Dijital saat'],a:[2],plain:true,tip:'Kum saatinde sadece kum akar. Pil de kablo da yoktur.'},
  {t:'mc',q:'Robotlar neden elektronik sayılır?',opts:['Sensörlerle algılayıp karar verdikleri için','Metalden yapıldıkları için','Büyük oldukları için'],a:0,tip:'Elektronik parçalar robotun beyni, gözü ve kaslarını yönetir.'},
  {t:'type',q:'Bilmece: "Elektronik" kelimesi atomun içindeki hangi minik parçacığın adından gelir?',a:['elektron','elektronlar'],tip:'ELEKTRON-ik. Kelimenin başında saklanıyor!'},
  {t:'ayir',boss:true,q:'BÜYÜK DEDEKTİF GÖREVİ: Yuvadaki her eşyayı doğru kutuya koy!',kutular:['Elektronik (karar verir)','Sadece elektrikli','Elektriksiz'],ogeler:[['Akıllı telefon',0],['Düz el feneri',1],['Kum saati',2],['Robot süpürge',0],['Tablet',0],['Mum',2],['Basit duvar lambası',1],['Kâğıt uçak',2]],tip:'El feneri ve basit lamba sadece yanar. Karar vermezler. Telefon, tablet ve robot süpürge ise ortamı algılayıp karar verir.'}
 ]},
 {id:'ek02',rev:2,title:'Elektrik ve Elektrik Akımı',desc:'Elektrik yükü, akım, gerilim ve enerji.',
  gorev:{h:'Yuvaya enerji taşı',p:'Anka\'nın yuvası karanlık. Önce elektriğin ne olduğunu çözelim, sonra yuvaya enerji getirelim!',son:'Elektriğin sırrını çözdün. Yuvaya enerji gelmeye hazır!'},ex:[
  {t:'tahmin',once:'ekYuk',q:'İki eksi (−) yüklü parçacık yan yana gelirse ne olur?',opts:['Birbirini iter','Birbirini çeker'],a:0,neden:'Aynı yükler iter, zıt yükler çeker. Mıknatısın kutupları gibi!',tip:'Aynı yükler iter.'},
  {t:'info',fig:'ekYuk',h:'Minik yükler',p:'Her şey <b>atomlardan</b> oluşur. Atomun içinde minik yükler vardır.',adim:['Ortada artı (+) yüklü <b>protonlar</b>, etrafında eksi (−) yüklü <b>elektronlar</b> döner.','<b>Zıt yükler çeker</b>, aynı yükler iter. Mıknatıs gibi!','Elektronlar yer değiştirince elektrik olayları başlar.']},
  {t:'ayir',q:'Çeker mi, iter mi? Ayır.',kutular:['Çeker','İter'],ogeler:[['Artı ve eksi',0],['Eksi ve artı',0],['Artı ve artı',1],['Eksi ve eksi',1],['Proton ve elektron',0],['İki elektron',1]],tip:'Zıt yükler çeker, aynı yükler iter.'},
  {t:'mc',q:'Balonu saçına sürtüp kaldırınca saçların balona doğru dikilir. Neden?',opts:['Balon ve saç zıt yüklendi, birbirini çekiyor','Saçlar korktu','Balon ağırlaştı'],a:0,tip:'Sürtünce elektronlar saçtan balona geçer. Balon eksi, saç artı olur. Zıtlar çeker!'},
  {t:'info',fig:'ekAkim',h:'Akım, gerilim ve enerji',p:'Elektronlar kabloda yürüyünce <b>elektrik akımı</b> oluşur, tıpkı borudaki su gibi.',adim:['Pil elektronları iter. Bu itme gücüne <b>gerilim</b> denir. Birimi <b>volt</b> (V).','Elektronların akışına <b>akım</b> denir. Birimi <b>amper</b> (A).','Akım, pildeki <b>enerjiyi</b> taşır. Bu enerjiyle lamba ışık saçar, motor döner.']},
  {t:'match',q:'Su benzetmesini elektrikle eşleştir.',pairs:[['Su kulesinin yüksekliği','Gerilim'],['Borudaki su akışı','Akım'],['Suyla dönen çark','Enerjiyle iş yapmak'],['Su borusu','Kablo']]},
  {t:'canli',sahne:'genel',kim:'akim',q:'Akım yolculuğa çıkıyor! Enerjinin yolculuk programını kur ve Çalıştır.',adimlar:[{id:'sak',t:'Pil enerjiyi saklar',i:'battery'},{id:'it',t:'Pil elektronları iter',i:'plus'},{id:'kab',t:'Akım kablodan geçer',i:'wire',hata:'Kimse itmeden elektronlar kabloda yerinden kıpırdamadı! Önce pil onları itmeli.'},{id:'lam',t:'Lamba ışık verir',i:'bulb',hata:'Lambaya akım gelmeden ışık bekledim... Kapkaranlık! Lamba ancak içinden akım geçince yanar.'}],tip:'Enerji pilde saklıdır. Pil elektronları iter, akım kablodan geçer, lamba ışık verir.'},
  {t:'fill',q:'Boşluğu doldur.',code:'Gerilimin birimi ___',opts:['volt','metre','kilogram'],a:0},
  {t:'type',q:'Oyuncak arabada 1,5 voltluk 2 pil art arda takılı. Toplam kaç volt? (sadece sayıyı yaz)',a:['3','üç','uc','3 volt','3v'],tip:'Art arda takılan pillerin voltları toplanır: 1,5 + 1,5 = 3.'},
  {t:'kaydir',boss:true,q:'BÜYÜK MEYDAN OKUMA: Yuvanın lambası 4,5 V ister. Kaç pil takarsan lamba tam parlak yanar ama patlamaz?',sahne:'pil',bas:1,hedef:[3,3],tip:'3 pil × 1,5 V = 4,5 V. Az pil lambayı sönük, çok pil patlak yapar.'}
 ]},
 {id:'ek03',rev:2,title:'İletkenler ve Yalıtkanlar',desc:'Elektriği geçiren ve geçirmeyen maddeler.',
  gorev:{h:'Anka\'nın güvenli kablosu',p:'Yuvaya elektrik götürecek kablo lazım. Hangi madde elektriği taşır, hangisi korur? Hadi deneyelim!',son:'Kablonun sırrını buldun: içi iletken, dışı yalıtkan. Yuvaya güvenli kablo hazır!'},ex:[
  {t:'tahmin',once:'teIletken',q:'Plastik kaşığı devreye koyarsak lamba yanar mı?',opts:['Yanmaz','Yanar'],a:0,neden:'Plastik <b>yalıtkandır</b>. Elektronlar içinden geçemez, yol kapanmış gibi olur.',tip:'Plastik elektriği geçirmez.'},
  {t:'info',fig:'teIletken',h:'Otoyol mu, duvar mı?',p:'Bazı maddeler elektronlar için <b>otoyol</b>, bazıları <b>duvardır</b>.',adim:['<b>İletken</b>: elektrik kolayca geçer. Bakır, demir, alüminyum.','<b>Yalıtkan</b>: elektrik geçemez. Plastik, lastik, tahta, cam.','Kurşun kalemin ucu (grafit) de elektriği iletir. Şaşırtıcı, değil mi?']},
  {t:'devre',q:'Lamba yanmıyor, devrede boşluk var! Boşluğa doğru malzemeyi koy.',yap:'seri',kollar:[[{k:'lamba',id:'L1'},{k:'bosluk'}]],tepsi:['plastik','bakir','tahta'],hedef:{yanik:['L1']},tip:'Lamba yansın diye boşluğa iletken lazım. Bakır iletkendir. Plastik ve tahta yalıtkandır.'},
  {t:'ayir',q:'Elektriği iletenleri ve iletmeyenleri ayır.',kutular:['İletken','Yalıtkan'],ogeler:[['Bakır tel',0],['Plastik cetvel',1],['Demir çivi',0],['Silgi',1],['Alüminyum folyo',0],['Tahta kaşık',1],['Cam bardak',1],['Kurşun kalem ucu',0]],tip:'Metaller iletkendir. Plastik, silgi, tahta ve cam yalıtkandır. Kalem ucu grafittir, o da iletir!'},
  {t:'info',fig:'teKablo',h:'Kablo bir sandviçtir',p:'Kablonun içinde <b>bakır</b> tel, dışında <b>plastik kılıf</b> vardır.',adim:['Bakır elektriği taşır. Plastik elektriği içeride tutar.','Böylece elektrik kaçmaz, bize de çarpmaz.']},
  {t:'match',q:'Kablonun parçasını göreviyle eşleştir.',pairs:[['Bakır tel','Elektriği taşır'],['Plastik kılıf','Elektriği içeride tutar'],['Tornavidanın plastik sapı','Elini korur']]},
  {t:'mc',q:'Elin ıslak ve telefonun şarjda. Ne yaparsın?',opts:['Önce elimi kurularım','Hemen şarj kablosunu çekerim','Islak elle prize dokunurum'],a:0,tip:'Su ve vücudumuz elektriği iletir. Önce kuru eller!'},
  {t:'canli',sahne:'genel',kim:'anka',q:'İletkenlik deneyini program olarak kur ve Çalıştır!',adimlar:[{id:'kur',t:'Pil, kablo ve lambayla açık bir devre kur',i:'wire'},{id:'koy',t:'Açık uçların arasına nesneyi koy',i:'hand',hata:'Devre yokken kaşığı masaya koydum. Kaşık sadece... masada duruyor! Önce test devresini kurmalıydık.'},{id:'bak',t:'Lambaya bak',i:'bulb',hata:'Lambaya baktım ama uçların arasında test edilen bir nesne yok. Neyi ölçüyoruz ki?'},{id:'karar',t:'Lamba yanarsa iletken, yanmazsa yalıtkan de',i:'check',hata:'Lambaya bakmadan karar verdim: «Silgi iletken!» Yanlış! Gözlem yapmadan sonuç çıkarılmaz.'}],tip:'Önce test devresi kurulur, nesne açık uçların arasına konur. Lambaya bakıp öyle karar verilir.'},
  {t:'type',q:'Bilmece: Turuncu bir metalim, kabloların içinde saklanırım, elektriği çok iyi iletirim. Ben kimim?',a:['bakır','bakir'],tip:'Kabloyu soyunca içinden çıkan turuncu teller.'},
  {t:'devre',boss:true,q:'BÜYÜK MEYDAN OKUMA: İki lambanın da yanması için iki boşluğa doğru malzemeleri koy!',yap:'paralel',kollar:[[{k:'lamba',id:'L1'},{k:'bosluk'}],[{k:'lamba',id:'L2'},{k:'bosluk'}]],tepsi:['plastik','bakir','cam','demir','tahta'],hedef:{yanik:['L1','L2']},tip:'Her kolda bir iletken lazım: bakır ya da demir. Plastik, cam ve tahta yolu kapatır.'}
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
 {id:'ek04',rev:2,lab:'devre',title:'Elektrik Devresinin Elemanları',desc:'Pil, kablo, anahtar ve alıcılar.',
  gorev:{h:'Yuvanın ilk lambası',p:'Anka\'nın yuvası kapkaranlık! Pil, kablo, anahtar ve lambayla ilk ışığı yakalım.',son:'Yuvanın ilk lambası yandı! Anka sevinçten kanat çırpıyor.'},ex:[
  {t:'tahmin',once:'teDevre',sonra:'teAnahtarAcik',q:'Lamba yanıyor. Anahtarı AÇARSAK lamba ne olur?',opts:['Söner','Daha parlak yanar'],a:0,neden:'Anahtar açılınca yolda boşluk oluşur. Elektrik dönemez, lamba söner.',tip:'Açık anahtar yolu keser.'},
  {t:'info',fig:'teDevre',h:'Elektronların yarış pisti',p:'<b>Devre</b>, elektriğin yarış pistidir ve <b>kapalı bir halka</b> olmalıdır.',adim:['Elektronlar pilden çıkar, kablodan koşar, lambadan geçer ve <b>pile geri döner</b>.','Pist koparsa yarış durur, lamba yanmaz.','<b>Anahtar</b> pistin bariyeridir: yolu açar ya da kapatır.']},
  {t:'devre',q:'Anahtarı kapat, lamba yansın!',yap:'seri',kollar:[[{k:'anahtar',acik:true},{k:'lamba',id:'L1'}]],hedef:{yanik:['L1']},tip:'Kapalı anahtar yolu tamamlar. Elektrik dönünce lamba yanar.'},
  {t:'match',q:'Devre elemanını göreviyle eşleştir.',pairs:[['Pil','Enerji verir'],['Kablo','Elektriği taşır'],['Anahtar','Yolu açar ya da kapatır'],['Lamba','Elektriği ışığa çevirir']]},
  {t:'devre',q:'Lamba bozuk! Yeni bir lambayla değiştir.',yap:'seri',kollar:[[{k:'anahtar',acik:false},{k:'bozuk',id:'L1'}]],tepsi:['lamba','plastik'],hedef:{yanik:['L1']},tip:'Bozuk lambadan elektrik geçmez. Yeni lamba takınca yol tamamlanır.'},
  {t:'line',q:'Hangisi bir alıcı DEĞİLDİR?',lines:['Lamba','Zil','Motor','Anahtar'],a:[3],plain:true,tip:'Anahtar iş yapmaz, sadece yolu açıp kapatır.'},
  {t:'canli',sahne:'genel',kim:'akim',q:'Lamba devresini kuran programı yaz ve Çalıştır! Akım yolu bulabilecek mi?',adimlar:[{id:'art',t:'Pilin artı (+) ucuna kablo bağla',i:'plus'},{id:'lam',t:'Kabloyu lambaya bağla',i:'bulb',hata:'Kablonun öbür ucu boşta sallanıyor! Önce kabloyu pilin artı ucuna bağlamalıydık.'},{id:'eks',t:'Lambadan pilin eksi (−) ucuna kablo çek',i:'minus'},{id:'kap',t:'Anahtarı kapat, lamba yansın',i:'power',hata:'Anahtarı kapattım ama yol yarım: akım dönüp pile varamıyor, lamba sönük! Önce devreyi tamamlamalıydık.'}],fazla:[{id:'kisa',t:'Artı ucu doğrudan eksi uca bağla',i:'wire',hata:'Kısa devre! Akım lambaya uğramadan kestirmeden döndü, kablo ısındı, pil hızla bitiyor. Akım lambanın içinden geçmeli.'}],tip:'Akım pilin artı ucundan çıkar, kablodan lambaya, lambadan eksi uca gider. Anahtar kapanınca yol tamamlanır.'},
  {t:'mc',q:'Pilin iki ucunu tek bir kabloyla doğrudan birleştirirsek ne olur?',opts:['Kısa devre olur, pil ısınır, tehlikeli','Lamba daha parlak yanar','Pil dolar'],a:0,tip:'Arada alıcı yoksa akım çok büyür. Buna kısa devre denir. Asla yapma!'},
  {t:'devre',boss:true,q:'BÜYÜK MEYDAN OKUMA: Anka\'nın lambası yansın! Ama dikkat, boş kolda kısa devre tuzağı var.',yap:'paralel',ana:[{k:'anahtar',acik:true}],kollar:[[{k:'lamba',id:'L1'},{k:'bosluk'}],[{k:'bosluk'}]],tepsi:['bakir','plastik'],hedef:{yanik:['L1']},tip:'Lambanın kolundaki boşluğa bakır koy ve ana anahtarı kapat. Lambasız kola bakır koyarsan elektrik kestirme yoldan döner: kısa devre!'}
 ]},
 {id:'ek05',rev:2,lab:'devre',title:'Seri Devreler',desc:'Elemanların tek yol üzerinde art arda bağlanması.',
  gorev:{h:'Bozuk yılbaşı ışıkları',p:'Anka\'nın yuvasındaki yılbaşı ışıkları söndü! Sorunu bulup onaralım.',son:'Işıklar yeniden yanıyor. Yuvayı kurtardın!'},ex:[
  {t:'tahmin',once:'ekSeri',sonra:'ekSeriBozuk',q:'Seri bağlı lambalardan biri bozulursa diğeri yanar mı?',opts:['Söner','Yanmaya devam eder'],a:0,neden:'Seri devrede tek yol vardır. Yol kopunca elektrik ilerleyemez, hepsi söner.',tip:'Tek yol kopunca hepsi söner.'},
  {t:'info',fig:'ekSeri',h:'Tren vagonları gibi',p:'<b>Seri devrede</b> elemanlar tren vagonları gibi <b>art arda</b> dizilir.',adim:['Elektriğin gidebileceği <b>tek bir yol</b> vardır.','Elektrik önce birinci lambadan, sonra ikinciden geçer.','Bir eleman bozulursa yol kopar ve <b>hepsi</b> durur.']},
  {t:'devre',q:'İki lambayı da yak!',yap:'seri',kollar:[[{k:'anahtar',acik:true},{k:'lamba',id:'L1'},{k:'lamba',id:'L2'}]],hedef:{yanik:['L1','L2']},tip:'Tek yol var. Anahtarı kapatınca iki lamba da yanar.'},
  {t:'tahmin',once:'ekSeri',sonra:'ekSeri3',q:'Aynı pile bir lamba daha eklersek (seri) lambalar nasıl yanar?',opts:['Daha sönük','Daha parlak'],a:0,neden:'Pilin itme gücü (gerilimi) iki lamba arasında paylaşılır. Pizzayı çok kişiye bölersen dilimler küçülür!',tip:'Seride lamba çoğaldıkça ışık azalır.'},
  {t:'devre',q:'Yılbaşı ışıklarından biri bozuk! Onarıp hepsini yak.',yap:'seri',kollar:[[{k:'lamba',id:'L1'},{k:'bozuk',id:'L2'},{k:'lamba',id:'L3'}]],tepsi:['lamba','plastik'],hedef:{yanik:['L1','L2','L3']},tip:'Bozuk ampulü değiştirince halka tamamlanır, bütün ışıklar yanar.'},
  {t:'ayir',q:'Biri bozulunca ya da anahtar açılınca ne olur? Ayır.',kutular:['Hepsi söner','Diğerleri yanar'],ogeler:[['Seri: 1 lamba bozuldu',0],['Paralel: 1 lamba bozuldu',1],['Seri devrede anahtar açıldı',0],['Evdeki lambalardan biri bozuldu',1],['Seri 4 lambadan biri bozuldu',0],['Paralel 4 lambadan biri bozuldu',1]],tip:'Seride tek yol vardır, o yol kopunca hepsi söner. Evdeki lambalar paralel bağlıdır.'},
  {t:'type',q:'Seri bağlı 4 lambadan biri bozuldu. Kaç lamba yanar? (sadece sayıyı yaz)',a:['0','sıfır','sifir','hiç','hiçbiri','hic'],tip:'Tek yol koptu. Hiçbiri yanmaz.'},
  {t:'fill',q:'Boşluğu doldur.',code:'Seri devrede elemanlar ___ bağlanır.',opts:['art arda','yan yana ayrı kollarda','hiç'],a:0},
  {t:'mc',q:'El fenerinde piller art arda (seri) takılır. Neden?',opts:['Voltları toplanır, ışık güçlenir','Piller daha hafif olur','Fener renk değiştirir'],a:0,tip:'Seri bağlı pillerin voltları toplanır: 1,5 + 1,5 = 3 V.'},
  {t:'devre',boss:true,q:'BÜYÜK MEYDAN OKUMA: Yılbaşı dizisi tamamen karanlık! İki bozuk ampulü değiştir, kopuk yeri kapat, anahtarı kapat.',yap:'seri',kollar:[[{k:'anahtar',acik:true},{k:'lamba',id:'L1'},{k:'bozuk',id:'L2'},{k:'bosluk'},{k:'bozuk',id:'L3'}]],tepsi:['lamba','lamba','bakir','plastik'],hedef:{yanik:['L1','L2','L3']},tip:'Seride her halka çalışmalı: iki ampulü değiştir, boşluğa bakır koy, anahtarı kapat.'}
 ]},
 {id:'ek06',rev:2,lab:'devre',title:'Paralel Devreler',desc:'Her elemanın kendi yolu olan devreler.',
  gorev:{h:'Her odaya ayrı ışık',p:'Anka\'nın yuvasında salon, mutfak ve yatak odası var. Her biri kendi lambasıyla yansın!',son:'Her odanın lambası bağımsız yanıyor. Yuva artık ışıl ışıl!'},ex:[
  {t:'tahmin',once:'ekParalel',sonra:'ekParalelBozuk',q:'Paralel bağlı lambalardan biri bozulursa diğeri yanar mı?',opts:['Yanmaya devam eder','Söner'],a:0,neden:'Paralelde her lambanın kendi yolu var. Biri bozulsa da diğerinin yolu açık kalır.',tip:'Paralelde her lambanın kendi yolu vardır.'},
  {t:'info',fig:'ekParalel',h:'Kollu su kaydırağı',p:'<b>Paralel devrede</b> yol <b>kollara</b> ayrılır. Her lambanın <b>kendi yolu</b> vardır.',adim:['Su parkındaki çok kollu kaydırak gibi: her kol ayrı bir yoldur.','Biri bozulsa diğerleri yanmaya <b>devam eder</b>.','Evdeki lambalar paralel bağlıdır.']},
  {t:'devre',q:'Ana anahtarı kapat, iki lamba da yansın!',yap:'paralel',ana:[{k:'anahtar',acik:true}],kollar:[[{k:'lamba',id:'L1'}],[{k:'lamba',id:'L2'}]],hedef:{yanik:['L1','L2']},tip:'Ana anahtar bütün kolların ortak yoludur. Kapatınca iki kol da çalışır.'},
  {t:'devre',q:'Sadece mutfak lambası (L2) yansın! Salon lambasını (L1) söndür.',yap:'paralel',kollar:[[{k:'anahtar',acik:false},{k:'lamba',id:'L1'}],[{k:'anahtar',acik:false},{k:'lamba',id:'L2'}]],hedef:{yanik:['L2'],sonuk:['L1']},tip:'Her kolun kendi anahtarı var. Salonun anahtarını açınca sadece o kol söner.'},
  {t:'tahmin',once:'ekParalel',sonra:'ekParalel3',q:'Paralel devreye üçüncü bir lamba eklersek diğer lambalar sönükleşir mi?',opts:['Hayır, hepsi tam parlak','Evet, hepsi sönükleşir'],a:0,neden:'Her lamba pilin tüm itme gücünü alır. Ama pil daha çabuk biter.',tip:'Paralelde her lamba tam parlak yanar.'},
  {t:'ayir',q:'Seri mi, paralel mi? Ayır.',kutular:['Seri devre','Paralel devre'],ogeler:[['Tek şeritli yol',0],['Çok kollu kaydırak',1],['Eski yılbaşı ışıkları',0],['Evdeki lambalar',1],['Biri bozulunca hepsi söner',0],['Her lambanın kendi yolu var',1]],tip:'Seri: tek yol. Paralel: her elemanın kendi yolu.'},
  {t:'type',q:'Paralel bağlı 3 lambadan 1 tanesi bozuldu. Kaç lamba yanar? (sadece sayıyı yaz)',a:['2','iki'],tip:'Her lambanın kendi yolu var. Bozuk olan dışındakiler yanar: 3 − 1 = 2.'},
  {t:'match',q:'Eşleştir.',pairs:[['Tek şeritli yol','Seri devre'],['Çok kollu kaydırak','Paralel devre'],['Seride bir lamba bozulursa','Hepsi söner'],['Paralelde bir lamba bozulursa','Diğerleri yanmaya devam eder']]},
  {t:'mc',q:'Bir robotun 4 tekerlek motoru var. Biri bozulsa bile diğerleri çalışsın istiyoruz. Nasıl bağlarız?',opts:['Paralel','Seri','Hiç bağlamayız'],a:0,tip:'Paralelde her motorun kendi yolu var. Biri dursa öbürleri döner.'},
  {t:'devre',boss:true,q:'BÜYÜK MEYDAN OKUMA: Salon (L1) ve yatak odası (L2) yansın! Bozuk lambayı değiştir ama boş koldaki kısa devre tuzağına düşme.',yap:'paralel',ana:[{k:'anahtar',acik:true}],kollar:[[{k:'lamba',id:'L1'}],[{k:'bozuk',id:'L2'}],[{k:'bosluk'}]],tepsi:['lamba','bakir','plastik'],hedef:{yanik:['L1','L2']},tip:'Bozuk lambayı yenisiyle değiştir ve ana anahtarı kapat. Boş kola bakır koyma: lambasız iletken kol kısa devre yapar!'}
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
 guide:[{h:'Elektronik devreleri oluşturan parçalar nelerdir?',p:'Direnç akımı azaltır, kondansatör elektriği saklar, diyot tek yönde geçirir, transistör anahtar gibi açıp kapatır.'},
        {h:'LED',p:'LED ışık veren bir diyottur. Uzun bacağı artıya, kısa bacağı eksiye bağlanır.'},
        {h:'Bu ünitede',p:'Direnç, kondansatör, LED, diyot ve transistörü tanıyacaksın.'}],
 gloss:[
  ['Direnç','Akımı azaltan parça. Ohm (Ω) ile ölçülür.','LED\'in koruyucusu'],
  ['Kondansatör','Elektriği kısa süre biriktirip bırakan parça.','Fotoğraf makinesi flaşı'],
  ['Diyot','Elektriği sadece tek yönde geçiren parça.'],
  ['LED','Işık veren diyot. Az enerji harcar.'],
  ['Transistör','Küçük bir sinyalle büyük akımı açıp kapatan elektronik anahtar.']],
 lessons:[
 {id:'ek07',rev:2,title:'Direnç ve Kondansatör',desc:'Akımı azaltan ve elektriği biriktiren parçalar.',
  gorev:{h:'Robot Kıvılcım\'ın gözleri',p:'Anka bir robot yapmaya karar verdi: Kıvılcım! Önce gözleri için LED lazım, ama LED korunmalı.',son:'Kıvılcım\'ın gözleri güvenle parlıyor. Robot yapımı başladı!'},ex:[
  {t:'tahmin',once:'ekLedDirencsiz',sonra:'ekLedPatla',q:'LED\'i araya direnç koymadan doğrudan pile bağlarsak ne olur?',opts:['Çok akım geçer, LED bozulabilir','Hiçbir şey olmaz, LED güzel yanar'],a:0,neden:'Direnç akımı sınırlar. Dirençsiz LED\'den fazla akım geçer ve LED yanıp bozulabilir.',tip:'LED\'in yanına direnç koyarız.'},
  {t:'info',fig:'ekDirenc',h:'Direnç: "Yavaş ol!" tabelası',p:'<b>Direnç</b>, elektriğin önüne konan dar bir boru gibidir. Akımı <b>azaltır</b>.',adim:['Üzerindeki <b>renkli halkalar</b> değerini söyler.','Birimi <b>ohm</b> (Ω). Direnç büyüdükçe akım azalır.','LED\'in <b>emniyet kemeridir</b>.']},
  {t:'kaydir',q:'Kıvılcım\'ın gözü: Direnci ayarla, LED parlasın ama yanmasın!',sahne:'led',bas:900,hedef:[150,470],tip:'Direnç çok küçükse akım fazla olur, LED yanar. Çok büyükse LED sönük kalır.'},
  {t:'kaydir',q:'Gece modu: Kıvılcım\'ın gözü hafif yansın. Direnci büyüt.',sahne:'led',bas:200,hedef:[650,800],tip:'Direnç büyüdükçe akım azalır, LED sönükleşir.'},
  {t:'info',fig:'ekKondansator',h:'Kondansatör: elektrik kovası',p:'<b>Kondansatör</b> elektriği kova gibi <b>biriktirir</b>, sonra <b>bir anda bırakır</b>.',adim:['Fotoğraf makinesinin flaşı böyle çalışır.','Kova yavaş dolar, sonra şimşek gibi boşalır!']},
  {t:'match',q:'Eşleştir.',pairs:[['Direnç','Akımı azaltır'],['Kondansatör','Elektriği biriktirip bırakır'],['Ohm (Ω)','Direncin birimi'],['Renkli halkalar','Direncin değerini söyler']]},
  {t:'fill',q:'Boşluğu doldur.',code:'LED bozulmasın diye\nyanına bir ___ koyarız.',opts:['direnç','mıknatıs','sünger'],a:0},
  {t:'mc',fig:'ekKondansator',q:'Fotoğraf makinesinin flaşında hangi parça elektriği biriktirir?',opts:['Kondansatör','Direnç','Kablo'],a:0},
  {t:'kaydir',boss:true,q:'BÜYÜK MEYDAN OKUMA: LED\'i olabildiğince parlak yak ama ısınmasın! Akım en fazla 20 mA olmalı. Ekrandaki akıma bak.',sahne:'led',bas:600,hedef:[150,200],tip:'Direnç küçüldükçe akım artar. 150 Ω\'da akım 20 mA: en parlak güvenli ayar. 150 Ω\'dan küçükte LED ısınır.'}
 ]},
 {id:'ek08',rev:2,title:'LED ve Diyot',desc:'Tek yönlü kapı diyot ve ışık veren diyot LED.',
  gorev:{h:'Kıvılcım\'ın gözlerini yak',p:'Robotun iki gözü LED. Ama LED\'in yönü önemli. Doğru yöne takıp yakalım!',son:'Kıvılcım gözlerini açtı! İki göz de parlıyor.'},ex:[
  {t:'tahmin',once:'ekLedDogru',sonra:'ekLedTers',q:'LED\'i pile ters yönde takarsak ne olur?',opts:['Yanmaz','Daha parlak yanar'],a:0,neden:'LED bir diyottur. Elektriği sadece tek yönde geçirir, ters yönde kapı kapalıdır.',tip:'LED ters takılınca yanmaz.'},
  {t:'info',fig:'ekLed',h:'Diyot: tek yönlü turnike',p:'<b>Diyot</b> elektriği sadece <b>tek yönde</b> geçirir, metro turnikesi gibi.',adim:['Ters yönden gelen elektrik geçemez.','<b>LED</b> ışık veren bir diyottur.','<b>Uzun bacak</b> artıya (+), <b>kısa bacak</b> eksiye (−) bağlanır.']},
  {t:'ayir',q:'Hangisi pilin artı (+) ucuna, hangisi eksi (−) ucuna gider?',kutular:['Artı (+) uç','Eksi (−) uç'],ogeler:[['LED\'in uzun bacağı',0],['LED\'in kısa bacağı',1],['Pilin kırmızı kutbu (+)',0],['Pilin eksi kutbu (−)',1],['Diyot sembolünde çizgisiz taraf',0],['Diyot sembolündeki dik çizgi tarafı',1]],tip:'Uzun bacak artıya, kısa bacak eksiye gider. Diyot sembolünde ok artıdan eksiye bakar.'},
  {t:'devre',q:'Kıvılcım\'ın sol gözünü yak: boşluğa doğru malzemeyi koy ve anahtarı kapat.',yap:'seri',kollar:[[{k:'anahtar',acik:true},{k:'direnc'},{k:'led',id:'L1'},{k:'bosluk'}]],tepsi:['bakir','plastik','lastik'],hedef:{yanik:['L1']},tip:'LED yoluna direnç koyduk. Boşluğa bakır koyunca yol tamamlanır.'},
  {t:'canli',sahne:'genel',kim:'akim',q:'Akım, LED devresinde yola çıkıyor! Pilin artı ucundan başla, önce dirençten geç, eksi uca ulaş.',adimlar:[{id:'art',t:'Pilin artı (+) ucu',i:'plus'},{id:'dir',t:'Direnç',i:'res'},{id:'uzun',t:'LED\'in uzun bacağı',i:'led',hata:'Dirençten geçmeden LED\'e daldım! Bu devrede direnç LED\'den önce gelmeli; yoksa fazla akım LED\'i yakar.'},{id:'kisa',t:'LED\'in kısa bacağı',i:'led',hata:'LED\'e ters girdim! Akım kısa bacaktan giremez, LED yanmadı. Akım uzun bacaktan (+) girer, kısa bacaktan (−) çıkar.'},{id:'eks',t:'Pilin eksi (−) ucu',i:'minus'}],tip:'Akım artı uçtan çıkar, dirençten geçer, LED\'e uzun bacaktan girip kısa bacaktan çıkar ve eksi uca döner.'},
  {t:'line',q:'Hangisinde LED KULLANILMAZ?',lines:['Trafik ışığı','Televizyon ekranı','Bisiklet arka ışığı','Mum'],a:[3],plain:true,tip:'Mum ateşle yanar, elektrik kullanmaz.'},
  {t:'type',q:'LED\'in uzun bacağı pilin hangi ucuna bağlanır? (artı ya da eksi yaz)',a:['artı','arti','+','artı uç','arti uc'],tip:'Uzun bacak = artı. "Uzun ve artı" ikisi de büyük!'},
  {t:'match',q:'Eşleştir.',pairs:[['Uzun bacak','Artı (+) uç'],['Kısa bacak','Eksi (−) uç'],['Diyot','Tek yönlü kapı'],['LED','Işık veren diyot']]},
  {t:'mc',q:'Şehirler neden eski lambalar yerine LED kullanıyor?',opts:['Daha az enerji harcar, uzun ömürlüdür','Daha ağırdır','Daha çok ısınır'],a:0},
  {t:'devre',boss:true,q:'BÜYÜK MEYDAN OKUMA: Kıvılcım\'ın iki gözü de yansın! Boş koldaki kısa devre tuzağına dikkat.',yap:'paralel',ana:[{k:'anahtar',acik:true}],kollar:[[{k:'direnc'},{k:'led',id:'L1'},{k:'bosluk'}],[{k:'direnc'},{k:'led',id:'L2'},{k:'bosluk'}],[{k:'direnc'},{k:'bosluk'}]],tepsi:['bakir','plastik','demir'],hedef:{yanik:['L1','L2']},tip:'İki göz kolunu bakırla tamamla ve ana anahtarı kapat. Üçüncü kolda LED yok. Oraya iletken koyarsan kısa devre olur!'}
 ]},
 {id:'ek09',rev:2,title:'Transistör',desc:'Elektroniğin minik anahtarı ve güç artırıcısı.',
  gorev:{h:'Kıvılcım\'ın kolları kıpırdasın',p:'Robotun kolunu hareket ettirecek motor büyük akım ister. Minik transistör bunu yönetecek!',son:'Kıvılcım kolunu kaldırdı! Transistör işini yaptı.'},ex:[
  {t:'tahmin',once:'ekTransistor',q:'Küçücük bir sinyal, büyük bir motoru çalıştırabilir mi?',opts:['Evet, transistör sayesinde','Hayır, imkânsız'],a:0,neden:'Transistör, baz bacağına gelen küçük sinyalle büyük akımı açıp kapatır. Elektronik bir anahtar gibi!',tip:'Transistör küçük sinyalle büyük akımı yönetir.'},
  {t:'info',fig:'ekTransistor',h:'Minik dokunuş, dev musluk',p:'<b>Transistör</b> elektronik bir <b>musluk</b> ya da anahtar gibidir.',adim:['<b>Baz</b> bacağına küçük bir sinyal gelir.','Diğer iki bacak arasında <b>büyük akım</b> akmaya başlar.','Sinyal gidince akım da durur.']},
  {t:'ayir',q:'Bilgisayarın dili: Hangisi 1, hangisi 0?',kutular:['Çalışıyor (1)','Duruyor (0)'],ogeler:[['Akım geçiyor',0],['Akım kesik',1],['Lamba yanıyor',0],['Lamba sönük',1],['Transistör iletiyor',0],['Transistör kapalı',1]],tip:'Bilgisayar her şeyi 1 (çalışıyor) ve 0 (duruyor) ile yazar.'},
  {t:'devre',q:'İki minik anahtar (transistör gibi) var. Motoru çalıştır, lambayı söndür!',yap:'paralel',kollar:[[{k:'anahtar',acik:true},{k:'motor',id:'M1'}],[{k:'anahtar',acik:false},{k:'lamba',id:'L1'}]],hedef:{yanik:['M1'],sonuk:['L1']},tip:'Her kolun kendi anahtarı var. Bir kolu kapat, öbürünü aç.'},
  {t:'info',h:'Telefonundaki milyarlarca anahtar',p:'İşlemcide <b>milyarlarca</b> minik transistör vardır. Her biri <b>açık (1)</b> ya da <b>kapalı (0)</b> olur.',adim:['Bilgisayar her şeyi 1 ve 0\'larla hesaplar.']},
  {t:'match',q:'Eşleştir.',pairs:[['Transistör','Elektronik anahtar'],['Baz','Kontrol bacağı'],['Açık transistör','1'],['Kapalı transistör','0']]},
  {t:'order',q:'Transistörle motor çalıştırmayı sırala.',lines:true,plain:true,items:['Sensör küçük bir sinyal yollar','Sinyal transistörün baz bacağına gelir','Transistör açılır','Büyük akım motora gider','Motor döner']},
  {t:'mc',q:'Bir sensörün sinyali çok zayıf ama büyük bir motoru çalıştırmak istiyoruz. Araya ne koyarız?',opts:['Transistör','Kondansatör','Plastik kılıf'],a:0,tip:'Transistör zayıf sinyali alır, büyük akımı motora açar.'},
  {t:'type',q:'Bulmaca: 1 transistör 2 durum yapar (0 ya da 1). 2 transistör kaç farklı durum yapar? (sadece sayıyı yaz)',a:['4','dört','dort'],tip:'00, 01, 10, 11. Tam 4 durum!'},
  {t:'devre',boss:true,q:'BÜYÜK MEYDAN OKUMA: Kıvılcım\'ın motoru ve zili çalışsın, lambası sönük kalsın! Önce ana anahtarı unutma.',yap:'paralel',ana:[{k:'anahtar',acik:true}],kollar:[[{k:'anahtar',acik:true},{k:'motor',id:'M1'}],[{k:'anahtar',acik:true},{k:'zil',id:'Z1'}],[{k:'anahtar',acik:false},{k:'lamba',id:'L1'}]],hedef:{yanik:['M1','Z1'],sonuk:['L1']},tip:'Ana anahtarı ve motor ile zil kollarının anahtarlarını kapat. Lamba kolunun anahtarını aç.'}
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
 {id:'ek10',rev:2,title:'Sensörleri Tanıyalım',desc:'Cihazların göz, kulak ve derisi.',
  gorev:{h:'Kıvılcım\'ın duyuları',p:'Kıvılcım görüyor ama henüz hissetmiyor. Ona göz, kulak ve deri verecek sensörleri tanıyalım!',son:'Kıvılcım artık çevresini hissedebilir. Sensörleri tanıdın!'},ex:[
  {t:'tahmin',once:'teSensor',q:'Market kapısı sen yaklaşınca kendiliğinden açılıyor. Sence nasıl?',opts:['Hareket sensörü seni sezer','Kapı kendi kendine tahmin eder'],a:0,neden:'Kapının üstünde bir <b>sensör</b> var. Hareketi hisseder ve kapıyı açan motora sinyal yollar.',tip:'Sensör hareketi hisseder.'},
  {t:'info',fig:'ekSensorler',h:'Cihazların duyu organları',p:'Biz gözle görür, kulakla duyarız. Cihazlar da <b>sensörlerle</b> hisseder.',adim:['Sensör ışığı, sıcaklığı, mesafeyi ya da dokunmayı ölçer.','Bunu bir <b>elektrik sinyaline</b> çevirir.','Beyin sinyali okuyup karar verir.']},
  {t:'ayir',q:'Hissedenler (sensör) ve işi yapanlar (çıkış). Ayır!',kutular:['Sensör (hisseder)','Çıkış (yapar)'],ogeler:[['Işık sensörü',0],['Hoparlör',1],['Mikrofon',0],['LED',1],['Mesafe sensörü',0],['Motor',1],['Nabız sensörü',0]],tip:'Sensörler çevreyi hisseder. Hoparlör, LED ve motor ise işi yapar.'},
  {t:'match',q:'Duyu organımızı benzediği sensörle eşleştir.',pairs:[['Göz','Işık sensörü'],['Kulak','Mikrofon'],['Derimizdeki sıcaklık hissi','Sıcaklık sensörü'],['Parmak ucu','Dokunma sensörü']]},
  {t:'mc',q:'Telefonla konuşurken ekran yüzüne yaklaşınca kararır. Hangi sensör?',opts:['Yakınlık sensörü','Sıcaklık sensörü','Nem sensörü'],a:0,tip:'Yakınlık sensörü yüzünün yaklaştığını anlar, yanlışlıkla tuşa basmanı önler.'},
  {t:'order',q:'Bir sensör nasıl çalışır? Sırala.',lines:true,plain:true,items:['Çevrede bir değişiklik olur','Sensör bunu hisseder','Sensör elektrik sinyali yollar','Beyin sinyali okur']},
  {t:'line',q:'Hangisi sensör DEĞİLDİR?',lines:['Işık sensörü','Mikrofon','Mesafe sensörü','Hoparlör'],a:[3],plain:true,tip:'Hoparlör bir şey hissetmez, ses çıkarır. O bir çıkıştır.'},
  {t:'type',q:'Bilmece: Karanlık olunca kendiliğinden yanan sokak lambasındaki sensör neyi ölçer?',a:['ışık','isik','ışığı','isigi','aydınlık','aydinlik'],tip:'Gündüz bol, gece az olan şey!'},
  {t:'ayir',boss:true,q:'BÜYÜK MEYDAN OKUMA: Her cihazın hangi sensörü kullandığını bul!',kutular:['Işık sensörü','Sıcaklık sensörü','Mesafe sensörü'],ogeler:[['Sokak lambası kendiliğinden yanar',0],['Telefon ekran parlaklığını ayarlar',0],['Fırın içinin ısısını ölçer',1],['Klima odanın ısısına bakar',1],['Park sensörü bip öter',2],['Robot engeli görünce durur',2],['Buzdolabı iç sıcaklığını korur',1],['Robot süpürge masaya çarpmadan döner',2]],tip:'Işık, ısı ve uzaklık: üç farklı sensör üç farklı şeyi ölçer.'}
 ]},
 {id:'ek11',rev:2,title:'Sensörlerle Ölçüm',desc:'Işık, sıcaklık ve mesafe ölçmek.',
  gorev:{h:'Kıvılcım ölçüm yapıyor',p:'Kıvılcım\'ın ışık, sıcaklık ve mesafe sensörlerini ayarlayalım. Doğru eşiği bulmak senin işin!',son:'Kıvılcım ışığı, ısıyı ve mesafeyi doğru ölçüyor. Sensörler hazır!'},ex:[
  {t:'tahmin',once:'ekIsik',q:'Işık sensörü gece sence nasıl bir sayı verir?',opts:['Küçük bir sayı','Büyük bir sayı'],a:0,neden:'Işık sensörü aydınlıkta büyük, karanlıkta küçük sayı verir. Gündüz 90, gece 10 gibi.',tip:'Karanlıkta sayı küçülür.'},
  {t:'info',fig:'ekIsik',h:'Işığı sayıya çevirmek',p:'<b>Işık sensörü</b> aydınlıkta <b>büyük</b>, karanlıkta <b>küçük</b> bir sayı verir.',adim:['Gündüz 90, gece 10 gibi.','Beyin bu sayıya bakıp "hava karardı" der.']},
  {t:'kaydir',q:'Sokak lambası hava kararınca yansın! Işık eşiğini ayarla.',sahne:'isik',bas:5,hedef:[20,50],tip:'Eşik çok yüksekse lamba gündüz yanar. Çok düşükse hava iyice kararana kadar yanmaz. Arası güzel!'},
  {t:'line',q:'Hangi ölçüm SICAKLIK sensöründen gelmiştir?',lines:['30 cm','25 °C','3 V','Işık: 70'],a:[1],plain:true,tip:'°C sıcaklığın birimidir.'},
  {t:'kaydir',q:'Sıcak havada Kıvılcım\'ın fanı çalışsın. Fan kaç °C\'de açılsın?',sahne:'termostat',bas:40,hedef:[24,30],tip:'Oda 20 °C\'de serinken fan boşuna dönmesin, ama 30 °C\'yi de geçmesin. Arası ideal.'},
  {t:'info',fig:'ekMesafe',h:'Yarasa gibi ölçmek',p:'<b>Ultrasonik sensör</b> duyamayacağımız bir ses yollar, <b>yankıdan</b> mesafeyi bulur.',adim:['Ses duvara çarpıp geri döner.','Dönme süresi kısaysa duvar yakındır.']},
  {t:'type',q:'Duvar 10 cm uzakta. Ses duvara gidip geri döndü. Ses toplam kaç cm yol aldı? (sadece sayıyı yaz)',a:['20','yirmi'],tip:'Gidiş 10 + dönüş 10 = 20 cm.'},
  {t:'match',q:'Ne ölçtüğünü birimiyle eşleştir.',pairs:[['Sıcaklık','Santigrat derece (°C)'],['Mesafe','Santimetre (cm)'],['Gerilim','Volt (V)'],['Akım','Amper (A)']]},
  {t:'mc',q:'Robotun mesafe sensörü sırayla 50, 30, 10 cm gösteriyor. Ne oluyor?',opts:['Robot duvara yaklaşıyor','Robot duvardan uzaklaşıyor','Robot duruyor'],a:0,tip:'Sayı küçülüyorsa engel yaklaşıyor!'},
  {t:'kaydir',boss:true,q:'BÜYÜK MEYDAN OKUMA: Kıvılcım fren yapınca 8 cm daha kayar. Duvara tam 12 cm kala dursun! Durma mesafesini hesapla ve ayarla.',sahne:'mesafe',bas:5,hedef:[20,20],tip:'Sensör eşiği görünce fren başlar, robot 8 cm daha kayar. 12 + 8 = 20 cm.'}
 ]},
 {id:'ek12',rev:2,title:'Elektronik Kontrol Sistemleri',desc:'Sensör verisine göre LED ya da motor kontrol etmek.',
  gorev:{h:'Kıvılcım karar veriyor',p:'Kıvılcım hissediyor ama ne yapacağını bilmiyor. Ona kural verelim: "Eğer ... ise ...".',son:'Kıvılcım kendi kararlarını veriyor. Robotun beyni çalışıyor!'},ex:[
  {t:'tahmin',once:'ekKontrol',q:'Gece lambasında kural var: "Eğer ışık azsa LED\'i yak." Oda kararırsa ne olur?',opts:['LED yanar','LED söner'],a:0,neden:'Sensör az ışık ölçer, beyin kuralı kontrol eder ve LED\'i yakar.',tip:'Işık azsa LED yanar.'},
  {t:'info',fig:'ekKontrol',h:'Giriş, işlem, çıkış',p:'Her akıllı sistem üç parçadan oluşur ve bir takım gibi çalışır.',adim:['<b>Giriş</b>: sensör ölçer.','<b>İşlem</b>: beyin (mikrodenetleyici) karar verir.','<b>Çıkış</b>: LED yanar ya da motor döner.']},
  {t:'ayir',q:'Hangisi giriş, hangisi işlem, hangisi çıkış?',kutular:['Giriş','İşlem','Çıkış'],ogeler:[['Hareket sensörü',0],['Mikrodenetleyici',1],['Siren',2],['Işık sensörü',0],['Motor',2],['Düğme',0],['LED',2],['Karar veren kod',1]],tip:'Giriş bilgi getirir, işlem karar verir, çıkış uygular.'},
  {t:'match',q:'Eşleştir.',pairs:[['Giriş','Sensör'],['İşlem','Mikrodenetleyici (beyin)'],['Çıkış','LED ya da motor'],['Karar kuralı','Eğer ... ise ...']]},
  {t:'fill',q:'Gece lambasının kodunu tamamla.',code:'eğer ışık < 30 ise:\n    LED\'i ___',opts:['yak','söndür','boya'],a:0},
  {t:'type',q:'Robot ne yapar? (durur ya da ilerler yaz)',code:'mesafe = 15\neğer mesafe < 20 ise:\n    motoru durdur\ndeğilse:\n    ilerle',a:['durur','dur','durdurur','motoru durdurur'],tip:'15, 20\'den küçük. Yani engel yakın: dur!'},
  {t:'order',q:'Akıllı vantilatör nasıl çalışır? Sırala.',lines:true,plain:true,items:['Sıcaklık sensörü 30 °C ölçer','Beyin kuralı kontrol eder: 28\'den büyük mü?','Beyin "aç" kararı verir','Motor döner, vantilatör çalışır']},
  {t:'mc',q:'Kontrol sistemi sensörü neden sürekli tekrar tekrar okur?',opts:['Çevre her an değişebilir','Sensör unutkan olduğu için','Pili bitirmek için'],a:0,tip:'Hava kararabilir, biri yaklaşabilir. Sistem hep tetikte olmalı.'},
  {t:'kaydir',boss:true,q:'BÜYÜK MEYDAN OKUMA: Kıvılcım\'ın kutusu 28 °C\'yi geçerse ısınır. Ama fan 26 °C\'den önce boşuna da çalışmasın. Fanın açılma eşiğini ayarla!',sahne:'termostat',bas:40,hedef:[26,28],tip:'Eşik 26–28 °C olunca oda bunaltıcı olmadan fan çalışır. Hassas ayar gerekiyor!'}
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
 {id:'ek13',rev:2,title:'Devre Tasarımına Giriş',desc:'Devre şeması, semboller ve deneme tahtası.',
  gorev:{h:'Akıllı saksının planı',p:'Anka çiçeğini tatilde bile sulamak istiyor! Önce planı çizelim, sonra deneme tahtasında kuralım.',son:'Akıllı saksının planı hazır. Şimdi parçaları birleştirme zamanı!'},ex:[
  {t:'tahmin',once:'ekSembol',q:'Bir devreyi kurmadan önce kâğıda çizmek hata yapma ihtimalini ne yapar?',opts:['Azaltır','Artırır'],a:0,neden:'Şema devrenin haritasıdır. Haritayla yola çıkan daha az kaybolur!',tip:'Önce planla, sonra kur.'},
  {t:'info',fig:'ekSembol',h:'Mühendislerin gizli alfabesi',p:'Devre çizimine <b>devre şeması</b> denir. Her parçanın bir <b>sembolü</b> vardır.',adim:['Dünyanın her yerindeki mühendisler aynı sembolleri anlar.','Şema, devrenin haritasıdır.']},
  {t:'match',q:'Sembolü parçasıyla eşleştir.',pairs:[['Uzun ve kısa iki çizgi','Pil'],['İçinde çarpı olan daire','Lamba'],['Zikzak çizgi','Direnç'],['İçinde M yazan daire','Motor']]},
  {t:'ayir',q:'Bir gece lambası yapacağız. Hangi parça gerekli, hangisi gereksiz?',kutular:['Gerekli','Gerekmez'],ogeler:[['Işık sensörü',0],['LED',0],['Direnç',0],['Pil',0],['Pervaneli motor',1],['Hoparlör',1]],tip:'Gece lambası ışık sensörü, LED, direnç ve pille yapılır. Pervane ya da hoparlör gerekmez.'},
  {t:'info',fig:'ekBreadboard',h:'Breadboard: tak-çıkar tahtası',p:'<b>Breadboard</b> delikli bir deneme tahtasıdır. Lehim yapmadan parça takıp çıkarırız.',adim:['Delikler sıra sıra içeriden <b>birbirine bağlıdır</b>.','Hata yaparsan parçayı çek, başka yere tak.']},
  {t:'devre',q:'Şemaya göre iki LED\'i paralel kur. Boşluğa doğru parçayı koy.',yap:'paralel',kollar:[[{k:'direnc'},{k:'led',id:'L1'}],[{k:'direnc'},{k:'led',id:'L2'},{k:'bosluk'}]],tepsi:['bakir','plastik'],hedef:{yanik:['L1','L2']},tip:'İkinci kolun boşluğuna bakır tel koyunca yol tamamlanır.'},
  {t:'canli',sahne:'genel',kim:'anka',q:'Devre tasarlama programını kur ve Çalıştır!',adimlar:[{id:'ih',t:'İhtiyacı belirle',i:'target'},{id:'sem',t:'Devre şemasını çiz',i:'pen',hata:'Ne lazım olduğunu bilmeden şema çizdim: on iki LED\'li bir şey çıktı ama bize zil lazımmış! Önce ihtiyacı belirlemeliydik.'},{id:'mal',t:'Malzeme listesi hazırla',i:'list',hata:'Şema yokken malzeme topladım; ne alacağımı bilmeden sepete rastgele parça doldurdum! Önce şemayı çizmeliydik.'},{id:'kur',t:'Breadboard\'da kur',i:'chip',hata:'Kurmaya başladım ama direnç yok, LED yok; malzeme eksik! Önce listeyi hazırlayıp malzemeleri toplamalıydık.'}],fazla:[{id:'lehim',t:'Hemen lehimle, sonra düşünürüz',i:'flame',hata:'Lehimledim ama bir hata var ve sökmek artık çok zor! Önce breadboard\'da deneriz; orada parçalar kolayca takılıp çıkar.'}],tip:'Önce ihtiyaç, sonra şema, malzeme listesi ve breadboard\'da kurma.'},
  {t:'type',q:'Bir LED 20 miliamper akım çeker. 3 LED toplam kaç miliamper çeker? (sadece sayıyı yaz)',a:['60','altmış','altmis'],tip:'20 + 20 + 20 = 60.'},
  {t:'mc',q:'Şemayı çizdin, kurdun ama lamba yanmadı. Şema ne işe yarar?',opts:['Kurduğunu şemayla karşılaştırıp hatayı bulursun','Hiçbir işe yaramaz, at','Şemayı silersin'],a:0},
  {t:'devre',boss:true,q:'BÜYÜK MEYDAN OKUMA: LED (L1) ve motor (M1) çalışsın! Breadboard\'da bir arıza var, bul ve düzelt.',yap:'paralel',kollar:[[{k:'direnc'},{k:'led',id:'L1'},{k:'bosluk'}],[{k:'motor',id:'M1'},{k:'bosluk'}],[{k:'anahtar',acik:false},{k:'tel'}]],tepsi:['bakir','bakir','plastik','cam'],hedef:{yanik:['L1','M1']},tip:'Üçüncü kolda sadece tel var: kısa devre! Anahtarını aç. İki boşluğa da bakır koy.'}
 ]},
 {id:'ek14',rev:2,title:'Elektronik Sistem Oluşturma',desc:'Parçaları birleştirip akıllı bir sistem kurmak.',
  gorev:{h:'Akıllı saksıyı kur',p:'Plan hazır! Nem sensörü, beyin ve pompayı birleştirip Anka\'nın çiçeğini kendi kendine sulayalım.',son:'Akıllı saksı çalışıyor! Anka tatilde bile çiçeği için endişelenmeyecek.'},ex:[
  {t:'tahmin',once:'ekSaksi',q:'Tatildeyiz ve toprak kurudu. Akıllı saksı çiçeği nasıl sular?',opts:['Sensör kuruluğu anlar, beyin pompayı çalıştırır','Çiçek kendi kendine su getirir'],a:0,neden:'Nem sensörü ölçer, beyin karar verir, pompa sular. Giriş, işlem, çıkış!',tip:'Sensör, beyin ve pompa birlikte çalışır.'},
  {t:'info',fig:'ekSaksi',h:'Proje: Akıllı Saksı!',p:'<b>Nem sensörü</b> toprağın kuruluğunu ölçer. <b>Beyin</b> karar verir. <b>Pompa</b> sular.',adim:['Beyin "toprak kuru mu?" diye bakar.','Kuruysa pompayı çalıştırır, çiçek sulanır.']},
  {t:'match',q:'Akıllı saksının parçalarını göreviyle eşleştir.',pairs:[['Nem sensörü','Toprağın kuruluğunu ölçer'],['Mikrodenetleyici','Karar verir'],['Su pompası','Saksıyı sular'],['Pil','Sisteme enerji verir']]},
  {t:'fill',q:'Akıllı saksının kodunu tamamla.',code:'eğer nem < 40 ise:\n    pompayı ___',opts:['çalıştır','durdur','boya'],a:0},
  {t:'order',q:'Akıllı saksı çalışırken olanları sırala.',lines:true,plain:true,items:['Toprak kurur','Nem sensörü düşük değer ölçer','Beyin pompayı açar','Toprak ıslanır, beyin pompayı kapatır']},
  {t:'ayir',q:'Hangi proje için hangi sensör uygun?',kutular:['Nem sensörü','Hareket sensörü','Işık sensörü'],ogeler:[['Akıllı saksı',0],['Hırsız alarmı',1],['Gece lambası',2],['Otomatik sulama',0],['Merdiven ışığı biri gelince yanar',1],['Sokak lambası',2]],tip:'Toprak için nem, hırsız için hareket, aydınlık için ışık sensörü.'},
  {t:'devre',q:'Pompa (M1) ve uyarı ışığı (L1) birlikte çalışsın. Ana anahtarı kapat!',yap:'paralel',ana:[{k:'anahtar',acik:true}],kollar:[[{k:'motor',id:'M1'}],[{k:'led',id:'L1'},{k:'direnc'}]],hedef:{yanik:['M1','L1']},tip:'Ana anahtar kapanınca iki kol da çalışır.'},
  {t:'info',fig:'teRobot',h:'Dev bir elektronik sistem: robot',p:'Yarışma robotu kocaman bir sistemdir: <b>akü</b>, <b>beyin</b>, <b>sensörler</b>, <b>motorlar</b>.',adim:['Akü enerji verir, sigortalar korur.','Beyin kodu çalıştırır, motor sürücüler motorları yönetir.']},
  {t:'mc',q:'Robotta neden büyük bir ana şalter vardır?',opts:['Tehlikede bütün elektriği hemen kesmek için','Süs olsun diye','Robot hızlansın diye'],a:0,tip:'Önce güvenlik! Ana şalter bütün sistemi bir anda kapatır.'},
  {t:'devre',boss:true,q:'BÜYÜK MEYDAN OKUMA: Akıllı saksıyı kur! Pompa (M1), LED (L1) ve yedek lamba (L2) çalışsın. Dikkat: boş kol ve bozuk lamba var.',yap:'paralel',ana:[{k:'anahtar',acik:true}],kollar:[[{k:'motor',id:'M1'},{k:'bosluk'}],[{k:'direnc'},{k:'led',id:'L1'},{k:'bosluk'}],[{k:'bozuk',id:'L2'}]],tepsi:['bakir','bakir','plastik','lamba'],hedef:{yanik:['M1','L1','L2']},tip:'İki boşluğa bakır koy, bozuk lambayı yenisiyle değiştir, ana anahtarı kapat.'}
 ]},
 {id:'ek15',rev:2,lab:'devre',title:'Test Etme ve Geliştirme',desc:'Ölç, arızayı bul, daha iyisini yap.',
  gorev:{h:'Son test: arıza dedektifi',p:'Saksıyı son kez test etme zamanı. Arızaları bulup düzelt, projeyi bitir!',son:'Akıllı saksı kusursuz çalışıyor. Sen artık gerçek bir genç elektronikçisin!'},ex:[
  {t:'tahmin',once:'ekMultimetre',q:'1,5 voltluk pili multimetreyle ölçtün: 0,3 V. Bu pille lamba nasıl yanar?',opts:['Çok sönük ya da hiç yanmaz','Tam parlak yanar'],a:0,neden:'Pil bitmiş. Gerilim düştüğü için elektronları yeterince itemez.',tip:'0,3 V çok düşük, pil bitmiş.'},
  {t:'info',fig:'ekMultimetre',h:'Arıza dedektifliği',p:'Devre çalışmıyorsa panik yok! <b>En basit sebepten</b> başla.',adim:['Pil dolu mu? Kablolar sıkı mı? LED doğru yönde mi?','Her seferinde <b>tek bir şeyi</b> değiştir ve tekrar dene.']},
  {t:'canli',sahne:'genel',kim:'anka',q:'Arıza dedektifi ol! Bozuk devreyi onaran programı kur ve Çalıştır.',adimlar:[{id:'gor',t:'Sorunu gözle ve not al',i:'magnify'},{id:'basit',t:'En basit sebepten başla',i:'list',hata:'Sorunu görmeden sebep aradım; neyin bozuk olduğunu bile bilmiyorum! Önce gözleyip not almalıydık.'},{id:'tek',t:'Tek bir şeyi değiştir',i:'tools',hata:'Rastgele bir parça söktüm, uğraştım durdum. Oysa en basit sebebe, mesela pile bakmak gerekiyordu!'},{id:'tekrar',t:'Tekrar test et',i:'reset'}],fazla:[{id:'at',t:'Devreyi çöpe at, yenisini al',i:'trash',hata:'Devre çöpe gitti! Arıza dedektifi atmadan önce sebebi bulur; belki sadece bir kablo çıkmıştı.'}],tip:'Önce sorunu gözle, en basit sebepten başla. Tek bir şeyi değiştir ve tekrar test et.'},
  {t:'devre',q:'Lamba yanmıyor! İki kopukluğu bul: boşluklara bakır koy ve anahtarı kapat.',yap:'seri',kollar:[[{k:'anahtar',acik:true},{k:'lamba',id:'L1'},{k:'bosluk'},{k:'bosluk'}]],tepsi:['bakir','bakir','plastik'],hedef:{yanik:['L1']},tip:'Seride her halka çalışmalı. İki boşluğu da bakırla kapat.'},
  {t:'match',q:'Sorunu çözümüyle eşleştir.',pairs:[['LED yanmıyor','LED\'i ters çevirip dene'],['Lamba çok sönük','Pili yenile'],['Motor ters dönüyor','Kablolarının yerini değiştir'],['Pil ısınıyor','Kısa devre var, hemen ayır']]},
  {t:'devre',q:'Pil ısınıyor! Kısa devre var. Bul, kes ve lambayı yak.',yap:'paralel',ana:[{k:'anahtar',acik:false}],kollar:[[{k:'lamba',id:'L1'}],[{k:'anahtar',acik:false},{k:'tel'}]],hedef:{yanik:['L1']},tip:'Lambasız tel kolu kısa devre yapar. O kolun anahtarını açınca elektrik lambaya gider.'},
  {t:'info',fig:'ekDongu',h:'Bir tur daha!',p:'<b>Tasarla, kur, test et, geliştir.</b> Mühendisler ilk denemede mükemmel olmayı beklemez.',adim:['Edison, uzun süre yanan bir ampul yapana kadar binlerce malzeme denedi.','Her hata sana yeni bir şey öğretir!']},
  {t:'ayir',q:'Hangi arıza hangi gruba girer?',kutular:['Yol kopuk (yanmaz)','Kısa devre (pil ısınır)'],ogeler:[['Kablo çıkmış',0],['Lamba bozuk',0],['Anahtar açık',0],['Pilin iki ucu telle birleşti',1],['Paralelde lambasız tel kolu',1],['Seride kopuk boşluk',0]],tip:'Kopuk yolda akım hiç akmaz. Kısa devrede akım kestirme yoldan akar ve pil ısınır.'},
  {t:'type',q:'Akıllı saksı 5 testten 4\'ünde doğru çalıştı. Kaç testte hata yaptı? (sadece sayıyı yaz)',a:['1','bir'],tip:'5 − 4 = 1. O bir hatayı bulup düzeltmek senin görevin!'},
  {t:'devre',boss:true,q:'BÜYÜK MEYDAN OKUMA: Final testi! L1 ve L2 yansın. Kopuk yol, kısa devre ve bozuk lamba var. Hepsini düzelt!',yap:'paralel',ana:[{k:'anahtar',acik:true}],kollar:[[{k:'lamba',id:'L1'},{k:'bosluk'}],[{k:'anahtar',acik:false},{k:'tel'}],[{k:'bozuk',id:'L2'}]],tepsi:['bakir','plastik','lamba'],hedef:{yanik:['L1','L2']},tip:'Ana anahtarı kapat, boşluğa bakır koy, kısa devre kolunun anahtarını aç, bozuk lambayı değiştir.'}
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
