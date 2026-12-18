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
        {h:'Elektrik ve akım',p:'Her şeyin içinde minik yükler vardır. Pil bu yükleri iter, kabloda akım oluşur.'},
        {h:'Bu ünitede',p:'Elektroniği, akımı, gerilimi ve elektriği geçiren maddeleri öğreneceksin.'}],
 gloss:[
  ['Elektronik','Elektriği minik parçalarla yönetmek.','Telefon, bilgisayar, robot'],
  ['Elektron','Atomun içinde dönen eksi (−) yüklü minik parçacık.'],
  ['Akım','Yüklerin kabloda akması. Birimi amper (A).'],
  ['Gerilim','Pilin yükleri itme gücü. Birimi volt (V).','Kalem pil 1,5 V'],
  ['İletken','Elektriği geçiren madde.','Bakır, demir, alüminyum'],
  ['Yalıtkan','Elektriği geçirmeyen madde.','Plastik, lastik, tahta']],
 lessons:[
 {id:'ek01',rev:2,title:'Elektronik Nedir?',desc:'Elektronik nedir, nerede kullanılır?',ex:[
  {t:'tahmin',once:'teElek',q:'Lambayı da telefonu da elektrik çalıştırır. Fark ne?',opts:['Telefon elektriği yönetir, karar verir','İkisi tamamen aynıdır'],a:0,neden:'Lamba sadece yanar ve söner. Telefon elektriği minik parçalarla yönetir. Buna <b>elektronik</b> denir.',tip:'Elektronik, elektriği akıllıca yönetmektir.'},
  {t:'info',fig:'ekElektronik',h:'Elektronik nedir?',p:'<b>Elektronik</b>, elektriği minik parçalarla <b>yönetmektir</b>.',adim:['Duvardaki lamba sadece <b>açılır ve kapanır</b>.','Telefon dokunuşunu <b>anlar</b> ve karar verir.','Telefon, kumanda, robot: hepsi elektroniktir.']},
  {t:'mc',q:'Elektronik ne yapar?',opts:['Elektriği yönetip cihazlara iş yaptırır','Bitkileri büyütür','Suyu dondurur'],a:0},
  {t:'ayir',q:'Hangisi elektronik? Ayır.',kutular:['Elektronik','Elektronik değil'],ogeler:[['Akıllı telefon',0],['Kum saati',1],['Dijital saat',0],['Mum',1],['Oyun konsolu',0],['Kâğıt uçak',1]],tip:'Kum saati, mum ve kâğıt uçakta elektronik parça yok.'},
  {t:'match',q:'Cihazı yaptığı işle eşleştir.',pairs:[['Uzaktan kumanda','Televizyona ışıkla mesaj yollar'],['Dijital termometre','Ateşini ölçer'],['Trafik ışığı','Sırayla renk değiştirir'],['Oyun konsolu','Oyunu ekranda oynatır']]},
  {t:'line',q:'Hangisi karar verir?',lines:['Duvardaki priz','Akıllı saat','Su borusu'],a:[1],plain:true,tip:'Akıllı saat adımları sayar, bildirim verir.'},
  {t:'order',q:'Kumandanın tuşuna bastın. Sonra ne olur? Sırala.',lines:true,plain:true,items:['Tuşa basarsın','Kumanda görünmez bir ışık yollar','Televizyon ışığı okur','Kanal değişir']},
  {t:'mc',q:'Robot neden elektroniktir?',opts:['Sensörle algılar ve karar verir','Metalden yapılmıştır','Büyüktür'],a:0,tip:'Elektronik parçalar robotun beynidir.'},
  {t:'type',q:'Bilmece: "Elektronik" hangi minik parçacığın adından gelir?',a:['elektron','elektronlar'],tip:'ELEKTRON-ik. Kelimenin başında saklı.'},
  {t:'order',q:'Telefonla fotoğraf çekmeyi sırala.',lines:true,plain:true,items:['Kamera uygulamasını aç','Telefonu nesneye doğrult','Deklanşöre bas','Fotoğraf kaydedilir']},
  {t:'ayir',boss:true,q:'Yuvadaki eşyaları doğru kutuya koy.',kutular:['Elektronik','Sadece elektrikli','Elektriksiz'],ogeler:[['Akıllı telefon',0],['Düz el feneri',1],['Kum saati',2],['Robot süpürge',0],['Tablet',0],['Mum',2],['Basit duvar lambası',1],['Kâğıt uçak',2]],tip:'El feneri ve lamba sadece yanar. Telefon, tablet ve robot süpürge karar verir.'}
 ]},
 {id:'ek02',rev:2,title:'Elektrik ve Elektrik Akımı',desc:'Yük, akım, gerilim ve enerji.',ex:[
  {t:'tahmin',once:'ekYuk',q:'İki eksi (−) yük yan yana gelirse ne olur?',opts:['Birbirini iter','Birbirini çeker'],a:0,neden:'Aynı yükler iter, zıt yükler çeker. Mıknatıs gibi.',tip:'Aynı yükler iter.'},
  {t:'info',fig:'ekYuk',h:'Minik yükler',p:'Her şey <b>atomlardan</b> oluşur. Atomun içinde minik yükler var.',adim:['Ortada artı (+) <b>protonlar</b>, çevrede eksi (−) <b>elektronlar</b> var.','<b>Zıt yükler çeker</b>, aynı yükler iter.','Elektronlar yer değiştirince elektrik başlar.']},
  {t:'ayir',q:'Çeker mi, iter mi? Ayır.',kutular:['Çeker','İter'],ogeler:[['Artı ve eksi',0],['Eksi ve artı',0],['Artı ve artı',1],['Eksi ve eksi',1],['Proton ve elektron',0],['İki elektron',1]],tip:'Zıt yükler çeker, aynı yükler iter.'},
  {t:'mc',q:'Balonu saçına sürttün. Saçların balona doğru dikildi. Neden?',opts:['Balon ve saç zıt yüklendi, birbirini çekiyor','Saçlar korktu','Balon ağırlaştı'],a:0,tip:'Balon eksi, saç artı yüklendi. Zıtlar çeker.'},
  {t:'match',q:'Eşleştir.',pairs:[['Elektron','Eksi yüklü minik parçacık'],['Proton','Artı yüklü parçacık'],['Zıt yükler','Birbirini çeker'],['Aynı yükler','Birbirini iter']]},
  {t:'info',fig:'ekAkim',h:'Akım, gerilim, enerji',p:'Elektronlar kabloda akınca <b>akım</b> oluşur. Borudaki su gibi.',adim:['Pil elektronları iter. Bu güce <b>gerilim</b> denir. Birimi <b>volt</b> (V).','Akışın birimi <b>amper</b> (A).','Akım <b>enerji</b> taşır. Lamba yanar, motor döner.']},
  {t:'match',q:'Su ile elektriği eşleştir.',pairs:[['Su kulesinin yüksekliği','Gerilim'],['Borudaki su akışı','Akım'],['Suyla dönen çark','Enerjiyle iş yapmak'],['Su borusu','Kablo']]},
  {t:'fill',q:'Boşluğu doldur.',code:'Gerilimin birimi ___',opts:['volt','metre','kilogram'],a:0},
  {t:'canli',sahne:'genel',kim:'akim',q:'Enerjinin yolculuğunu diz ve Çalıştır.',adimlar:[{id:'sak',t:'Pil enerjiyi saklar',i:'battery'},{id:'it',t:'Pil elektronları iter',i:'plus'},{id:'kab',t:'Akım kablodan geçer',i:'wire',hata:'Elektronlar kıpırdamadı. Önce pil onları itmeli.'},{id:'lam',t:'Lamba ışık verir',i:'bulb',hata:'Lamba karanlık. Önce içinden akım geçmeli.'}],tip:'Pil saklar, pil iter, akım geçer, lamba yanar.'},
  {t:'circuit',q:'Pervaneyi döndür. Motoru çalıştıran devreyi kur.',slots:['pil','motor'],parts:['pil','motor','plastik']},
  {t:'type',q:'Arabada 1,5 voltluk 2 pil art arda takılı. Toplam kaç volt? (sadece sayıyı yaz)',a:['3','üç','uc','3 volt','3v'],tip:'Art arda pillerin voltları toplanır: 1,5 + 1,5 = 3.'},
  {t:'kaydir',boss:true,q:'Lamba 4,5 V ister. Kaç pil takarsan tam parlak yanar ama bozulmaz?',sahne:'pil',bas:1,hedef:[3,3],tip:'3 pil × 1,5 V = 4,5 V. Az pil sönük, çok pil bozar.'}
 ]},
 {id:'ek03',rev:2,title:'İletkenler ve Yalıtkanlar',desc:'Elektriği geçiren ve geçirmeyen maddeler.',ex:[
  {t:'tahmin',once:'teIletken',q:'Plastik kaşığı devreye koyarsak lamba yanar mı?',opts:['Yanmaz','Yanar'],a:0,neden:'Plastik <b>yalıtkandır</b>. Elektrik içinden geçemez.',tip:'Plastik elektriği geçirmez.'},
  {t:'info',fig:'teIletken',h:'Otoyol mu, duvar mı?',p:'Bazı maddeler elektrik için <b>otoyol</b>, bazıları <b>duvardır</b>.',adim:['<b>İletken</b>: elektrik geçer. Bakır, demir, alüminyum.','<b>Yalıtkan</b>: elektrik geçmez. Plastik, lastik, tahta, cam.','Kalemin ucu (grafit) de elektriği iletir.']},
  {t:'circuit',q:'Boşluğa bir şey koy, lamba yansın.',slots:['pil',['kasik','civi','bakir'],'lamba'],parts:['pil','lamba','silgi','kasik','tahta'],tip:'Ortaya metal bir şey koy.'},
  {t:'ayir',q:'İletenleri ve iletmeyenleri ayır.',kutular:['İletken','Yalıtkan'],ogeler:[['Bakır tel',0],['Plastik cetvel',1],['Demir çivi',0],['Silgi',1],['Alüminyum folyo',0],['Tahta kaşık',1],['Cam bardak',1],['Kurşun kalem ucu',0]],tip:'Metaller iletir. Plastik, silgi, tahta, cam iletmez. Kalem ucu da iletir.'},
  {t:'devre',q:'Devrede boşluk var. Boşluğa doğru malzemeyi koy.',yap:'seri',kollar:[[{k:'lamba',id:'L1'},{k:'bosluk'}]],tepsi:['plastik','bakir','tahta'],hedef:{yanik:['L1']},tip:'Bakır iletir. Plastik ve tahta iletmez.'},
  {t:'info',fig:'teKablo',h:'Kablo bir sandviçtir',p:'İçinde <b>bakır</b> tel, dışında <b>plastik kılıf</b> var.',adim:['Bakır elektriği taşır.','Plastik elektriği içeride tutar. Bize çarpmaz.']},
  {t:'match',q:'Parçayı göreviyle eşleştir.',pairs:[['Bakır tel','Elektriği taşır'],['Plastik kılıf','Elektriği içeride tutar'],['Tornavidanın plastik sapı','Elini korur']]},
  {t:'mc',q:'Elin ıslak, telefonun şarjda. Ne yaparsın?',opts:['Önce elimi kurularım','Hemen şarj kablosunu çekerim','Islak elle prize dokunurum'],a:0,tip:'Su ve vücut elektriği iletir. Önce kuru eller.'},
  {t:'canli',sahne:'genel',kim:'anka',q:'İletkenlik deneyini diz ve Çalıştır.',adimlar:[{id:'kur',t:'Pil, kablo ve lambayla açık bir devre kur',i:'wire'},{id:'koy',t:'Açık uçların arasına nesneyi koy',i:'hand',hata:'Devre yok. Kaşık sadece masada duruyor.'},{id:'bak',t:'Lambaya bak',i:'bulb',hata:'Uçların arasında nesne yok. Neyi deniyoruz?'},{id:'karar',t:'Lamba yanarsa iletken, yanmazsa yalıtkan de',i:'check',hata:'Lambaya bakmadan karar verdim. Önce gözlem yap.'}],tip:'Devreyi kur, nesneyi koy, lambaya bak, karar ver.'},
  {t:'circuit',q:'Deney zamanı. Lambayı yakacak iletkeni bul.',slots:['pil',['civi','bakir','kasik'],'lamba'],parts:['pil','plastik','civi','lamba','silgi']},
  {t:'type',q:'Bilmece: Turuncu bir metalim. Kablonun içindeyim. Ben kimim?',a:['bakır','bakir'],tip:'Kabloyu soyunca çıkan turuncu tel.'},
  {t:'devre',boss:true,q:'İki lamba da yansın. İki boşluğa doğru malzemeyi koy.',yap:'paralel',kollar:[[{k:'lamba',id:'L1'},{k:'bosluk'}],[{k:'lamba',id:'L2'},{k:'bosluk'}]],tepsi:['plastik','bakir','cam','demir','tahta'],hedef:{yanik:['L1','L2']},tip:'Her kola bakır ya da demir koy.'}
 ]},
 {id:'ekg1',rev:2,title:'Görev: Elektronik avı',desc:'Evdeki gizli elektronikleri bul.',ex:[
  {t:'info',h:'Dedektif Anka göreve!',p:'Evdeki elektronikleri bul. İletkenleri ve yalıtkanları ayır.'},
  {t:'line',q:'Mutfakta hangisi elektronik?',lines:['Tahta kaşık','Mikrodalga fırın','Porselen tabak','Cam bardak'],a:[1],plain:true},
  {t:'match',q:'Eşyayı doğru grupla eşleştir.',pairs:[['Bakır tel','İletken'],['Plastik tarak','Yalıtkan'],['Uzaktan kumanda','Elektronik cihaz']]},
  {t:'mc',q:'Şarj kablosunun dışı neden plastik?',opts:['Elektrik dışarı kaçmasın, bize çarpmasın','Güzel görünsün','Hafif olsun'],a:0},
  {t:'type',q:'Kumandada 1,5 voltluk 2 pil art arda takılı. Toplam kaç volt?',a:['3','üç','uc'],tip:'1,5 + 1,5 = 3.'},
  {t:'mc',q:'Hangisi elektriği sadece kullanır, yönetmez?',opts:['Basit bir el feneri','Akıllı telefon','Tablet'],a:0},
  {t:'order',q:'Kumandayla kanal değiştirmeyi sırala.',lines:true,plain:true,items:['Tuşa bas','Kumanda görünmez ışık yollar','Televizyon ışığı okur','Kanal değişir']},
  {t:'mc',q:'Kardeşin ıslak elle şarj aletine uzanıyor. Ne dersin?',opts:['Önce elini kurula, su elektriği iletir','Sorun yok, devam et','Daha hızlı tak'],a:0},
  {t:'fill',q:'Görev raporunu tamamla.',code:'Evde birçok ___ cihaz buldum.',opts:['elektronik','tahta','kumaş'],a:0},
  {t:'circuit',boss:true,q:'Son deney: hangi eşya lambayı yakar?',slots:['pil',['civi','kasik','bakir'],'lamba'],parts:['pil','tahta','lamba','civi','plastik']}
 ]}
],
 kupa:[
  {t:'mc',q:'Hangisi elektronik bir cihazdır?',opts:['Hesap makinesi','Tahta cetvel','Porselen tabak','Kâğıt uçak'],a:0},
  {t:'mc',q:'Elektrik akımı nedir?',opts:['Yüklerin kabloda akması','Kablonun rengi','Pilin ağırlığı','Lambanın şekli'],a:0},
  {t:'mc',q:'Akımın birimi nedir?',opts:['Amper','Volt','Metre','Gram'],a:0},
  {t:'mc',q:'Hangisi iletkendir?',opts:['Demir anahtar','Plastik tarak','Tahta kaşık','Cam bardak'],a:0},
  {t:'mc',q:'Kumaşa sürtülen tarak kâğıtları çekiyor. Neden?',opts:['Tarak elektrik yükü kazandı','Tarak mıknatıs oldu','Kâğıtlar ıslandı','Tarak ısındı'],a:0},
  {t:'type',q:'Fenerde 1,5 voltluk 3 pil art arda takılı. Toplam kaç volt? (sadece sayıyı yaz)',a:['4,5','4.5','dört buçuk','dort bucuk']}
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
 {id:'ek04',rev:2,lab:'devre',title:'Elektrik Devresinin Elemanları',desc:'Pil, kablo, anahtar ve alıcılar.',ex:[
  {t:'tahmin',once:'teDevre',sonra:'teAnahtarAcik',q:'Lamba yanıyor. Anahtarı AÇARSAK ne olur?',opts:['Söner','Daha parlak yanar'],a:0,neden:'Açık anahtar yolda boşluk yapar. Elektrik dönemez, lamba söner.',tip:'Açık anahtar yolu keser.'},
  {t:'info',fig:'teDevre',h:'Elektriğin yarış pisti',p:'<b>Devre</b> elektriğin pistidir. <b>Kapalı bir halka</b> olmalı.',adim:['Elektrik pilden çıkar, lambadan geçer, <b>pile döner</b>.','Pist koparsa lamba yanmaz.','<b>Anahtar</b> pisti açar ya da kapatır.']},
  {t:'devre',q:'Anahtarı kapat, lamba yansın.',yap:'seri',kollar:[[{k:'anahtar',acik:true},{k:'lamba',id:'L1'}]],hedef:{yanik:['L1']},tip:'Kapalı anahtar yolu tamamlar.'},
  {t:'spot',q:'Yolu açıp kapatan parçaya dokun.',img:'teAnahtarKapali',spots:[[76,92,'Pil'],[174,34,'Anahtar'],[272,90,'Lamba']],a:1},
  {t:'match',q:'Parçayı göreviyle eşleştir.',pairs:[['Pil','Enerji verir'],['Kablo','Elektriği taşır'],['Anahtar','Yolu açar ya da kapatır'],['Lamba','Elektriği ışığa çevirir']]},
  {t:'info',fig:'teMotor',h:'Alıcılar iş yapar',p:'Elektrikle iş yapan parçaya <b>alıcı</b> denir.',adim:['<b>Lamba</b> ışık, <b>motor</b> hareket verir.','<b>Zil</b> ses, <b>ısıtıcı</b> sıcaklık verir.']},
  {t:'circuit',q:'Lambayı yakan devreyi kur. Parçalara dokun.',slots:['pil','anahtar','lamba'],parts:['pil','lamba','anahtar','silgi']},
  {t:'devre',q:'Lamba bozuk. Yeni lambayla değiştir.',yap:'seri',kollar:[[{k:'anahtar',acik:false},{k:'bozuk',id:'L1'}]],tepsi:['lamba','plastik'],hedef:{yanik:['L1']},tip:'Yeni lamba takınca yol tamamlanır.'},
  {t:'canli',sahne:'genel',kim:'akim',q:'Lamba devresini kuran adımları diz ve Çalıştır.',adimlar:[{id:'art',t:'Pilin artı (+) ucuna kablo bağla',i:'plus'},{id:'lam',t:'Kabloyu lambaya bağla',i:'bulb',hata:'Kablonun ucu boşta. Önce pilin artı ucuna bağla.'},{id:'eks',t:'Lambadan pilin eksi (−) ucuna kablo çek',i:'minus'},{id:'kap',t:'Anahtarı kapat, lamba yansın',i:'power',hata:'Yol yarım. Akım pile dönemiyor, lamba sönük.'}],fazla:[{id:'kisa',t:'Artı ucu doğrudan eksi uca bağla',i:'wire',hata:'Kısa devre! Akım lambaya uğramadı. Kablo ısındı.'}],tip:'Artı uçtan lambaya, lambadan eksi uca. Sonra anahtarı kapat.'},
  {t:'mc',q:'Pilin iki ucunu tek kabloyla birleştirirsek ne olur?',opts:['Kısa devre olur, pil ısınır, tehlikeli','Lamba daha parlak yanar','Pil dolar'],a:0,tip:'Arada alıcı yoksa akım çok büyür. Asla yapma.'},
  {t:'circuit',q:'Bir kapı zili yap. Zili çalan devreyi kur.',slots:['pil','anahtar','zil'],parts:['pil','zil','tahta','anahtar']},
  {t:'devre',boss:true,q:'Lamba yansın. Boş kolda kısa devre tuzağı var.',yap:'paralel',ana:[{k:'anahtar',acik:true}],kollar:[[{k:'lamba',id:'L1'},{k:'bosluk'}],[{k:'bosluk'}]],tepsi:['bakir','plastik'],hedef:{yanik:['L1']},tip:'Bakırı lambanın koluna koy. Ana anahtarı kapat. Boş kola bakır koyma.'}
 ]},
 {id:'ek05',rev:2,lab:'devre',title:'Seri Devreler',desc:'Parçalar tek yolda art arda.',ex:[
  {t:'tahmin',once:'ekSeri',sonra:'ekSeriBozuk',q:'Seri lambalardan biri bozulursa diğeri yanar mı?',opts:['Söner','Yanmaya devam eder'],a:0,neden:'Seride tek yol var. Yol kopunca hepsi söner.',tip:'Tek yol kopunca hepsi söner.'},
  {t:'info',fig:'ekSeri',h:'Tren vagonları gibi',p:'<b>Seri devrede</b> parçalar <b>art arda</b> dizilir.',adim:['Elektriğin <b>tek bir yolu</b> var.','Önce 1. lambadan, sonra 2. lambadan geçer.','Biri bozulursa <b>hepsi</b> söner.']},
  {t:'spot',q:'Artı (+) uç üstte. Elektrik önce hangi lambadan geçer? Dokun.',img:'ekSeri',spots:[[150,36,'1. lamba'],[240,36,'2. lamba']],a:0,tip:'Elektrik üstteki artı uçtan çıkıp sağa gider.'},
  {t:'devre',q:'İki lambayı da yak.',yap:'seri',kollar:[[{k:'anahtar',acik:true},{k:'lamba',id:'L1'},{k:'lamba',id:'L2'}]],hedef:{yanik:['L1','L2']},tip:'Anahtarı kapat. İki lamba da yanar.'},
  {t:'circuit',q:'İki lambalı bir seri devre kur.',slots:['pil','lamba','lamba'],parts:['pil','lamba','silgi','lamba']},
  {t:'tahmin',once:'ekSeri',sonra:'ekSeri3',q:'Seriye bir lamba daha eklersek lambalar nasıl yanar?',opts:['Daha sönük','Daha parlak'],a:0,neden:'Pilin gücü lambalar arasında paylaşılır. Pizzayı çok kişiye bölmek gibi.',tip:'Seride lamba çoğalınca ışık azalır.'},
  {t:'devre',q:'Bir ampul bozuk. Onar, hepsini yak.',yap:'seri',kollar:[[{k:'lamba',id:'L1'},{k:'bozuk',id:'L2'},{k:'lamba',id:'L3'}]],tepsi:['lamba','plastik'],hedef:{yanik:['L1','L2','L3']},tip:'Bozuk ampulü değiştir. Halka tamamlanır.'},
  {t:'ayir',q:'Biri bozulunca ne olur? Ayır.',kutular:['Hepsi söner','Diğerleri yanar'],ogeler:[['Seri: 1 lamba bozuldu',0],['Paralel: 1 lamba bozuldu',1],['Seride anahtar açıldı',0],['Evde bir lamba bozuldu',1],['Seri 4 lambadan biri bozuldu',0],['Paralel 4 lambadan biri bozuldu',1]],tip:'Seride tek yol var. Evdeki lambalar paraleldir.'},
  {t:'fill',q:'Boşluğu doldur.',code:'Seri devrede parçalar ___ bağlanır.',opts:['art arda','yan yana ayrı kollarda','hiç'],a:0},
  {t:'mc',q:'Fenerde piller art arda (seri) takılır. Neden?',opts:['Voltları toplanır, ışık güçlenir','Piller daha hafif olur','Fener renk değiştirir'],a:0,tip:'1,5 + 1,5 = 3 V.'},
  {t:'type',q:'Seri bağlı 3 pil var, her biri 1,5 volt. Toplam kaç volt?',a:['4,5','4.5','dört buçuk','dort bucuk'],tip:'1,5 + 1,5 + 1,5 = 4,5.'},
  {t:'devre',boss:true,q:'Dizi karanlık. İki ampulü değiştir, kopuğu kapat, anahtarı kapat.',yap:'seri',kollar:[[{k:'anahtar',acik:true},{k:'lamba',id:'L1'},{k:'bozuk',id:'L2'},{k:'bosluk'},{k:'bozuk',id:'L3'}]],tepsi:['lamba','lamba','bakir','plastik'],hedef:{yanik:['L1','L2','L3']},tip:'Seride her halka çalışmalı. Ampulleri değiştir, boşluğa bakır koy.'}
 ]},
 {id:'ek06',rev:2,lab:'devre',title:'Paralel Devreler',desc:'Her parçanın kendi yolu var.',ex:[
  {t:'tahmin',once:'ekParalel',sonra:'ekParalelBozuk',q:'Paralel lambalardan biri bozulursa diğeri yanar mı?',opts:['Yanmaya devam eder','Söner'],a:0,neden:'Her lambanın kendi yolu var. Diğer yol açık kalır.',tip:'Paralelde her lambanın kendi yolu var.'},
  {t:'info',fig:'ekParalel',h:'Kollu su kaydırağı',p:'<b>Paralel devrede</b> yol <b>kollara</b> ayrılır.',adim:['Her lambanın <b>kendi yolu</b> var.','Biri bozulsa diğerleri <b>yanar</b>.','Evdeki lambalar paraleldir.']},
  {t:'devre',q:'Ana anahtarı kapat. İki lamba da yansın.',yap:'paralel',ana:[{k:'anahtar',acik:true}],kollar:[[{k:'lamba',id:'L1'}],[{k:'lamba',id:'L2'}]],hedef:{yanik:['L1','L2']},tip:'Ana anahtar bütün kolları açar.'},
  {t:'devre',q:'Sadece mutfak lambası (L2) yansın. Salon (L1) sönsün.',yap:'paralel',kollar:[[{k:'anahtar',acik:false},{k:'lamba',id:'L1'}],[{k:'anahtar',acik:false},{k:'lamba',id:'L2'}]],hedef:{yanik:['L2'],sonuk:['L1']},tip:'Her kolun kendi anahtarı var. Salonunkini aç.'},
  {t:'tahmin',once:'ekParalel',sonra:'ekParalel3',q:'Üçüncü lambayı eklersek lambalar sönükleşir mi?',opts:['Hayır, hepsi tam parlak','Evet, hepsi sönükleşir'],a:0,neden:'Her lamba pilin tüm gücünü alır. Ama pil daha çabuk biter.',tip:'Paralelde her lamba tam parlak yanar.'},
  {t:'ayir',q:'Seri mi, paralel mi? Ayır.',kutular:['Seri devre','Paralel devre'],ogeler:[['Tek şeritli yol',0],['Çok kollu kaydırak',1],['Eski yılbaşı ışıkları',0],['Evdeki lambalar',1],['Biri bozulunca hepsi söner',0],['Her lambanın kendi yolu var',1]],tip:'Seri: tek yol. Paralel: herkesin kendi yolu.'},
  {t:'type',q:'Paralel 3 lambadan 1\'i bozuldu. Kaç lamba yanar? (sadece sayıyı yaz)',a:['2','iki'],tip:'3 − 1 = 2.'},
  {t:'mc',q:'Robotun 4 motoru var. Biri bozulsa da diğerleri dönsün. Nasıl bağlarız?',opts:['Paralel','Seri','Hiç bağlamayız'],a:0,tip:'Paralelde her motorun kendi yolu var.'},
  {t:'fill',q:'Boşluğu doldur.',code:'Evdeki lambalar ve prizler\n___ bağlıdır.',opts:['paralel','seri','hiç'],a:0},
  {t:'devre',boss:true,q:'Salon (L1) ve yatak odası (L2) yansın. Boş kolda kısa devre tuzağı var.',yap:'paralel',ana:[{k:'anahtar',acik:true}],kollar:[[{k:'lamba',id:'L1'}],[{k:'bozuk',id:'L2'}],[{k:'bosluk'}]],tepsi:['lamba','bakir','plastik'],hedef:{yanik:['L1','L2']},tip:'Bozuk lambayı değiştir, ana anahtarı kapat. Boş kola bakır koyma.'}
 ]},
 {id:'ekg2',rev:2,title:'Görev: Ağaç ev ışıkları',desc:'Ağaç eve ışık devresi kur.',ex:[
  {t:'info',h:'Ağaç ev karanlık!',p:'Ağaç evin içi karanlık. İki lamba, pil ve anahtarla ışıkları sen kur.'},
  {t:'match',q:'Malzemeyi göreviyle eşleştir.',pairs:[['Pil','Enerji verir'],['Anahtar','Işıkları açıp kapatır'],['Kablo','Elektriği taşır'],['Lamba','Işık verir']]},
  {t:'mc',q:'Bir lamba bozulsa da diğeri yansın. Nasıl bağlarız?',opts:['Paralel','Seri','Hiç bağlamayız'],a:0},
  {t:'circuit',q:'Pil, anahtar ve iki lambayı yerleştir.',slots:['pil','anahtar','lamba','lamba'],parts:['pil','lamba','anahtar','silgi','lamba']},
  {t:'mc',q:'Işıklar yanmıyor. Anahtar nasıl olmalı?',opts:['Kapalı (yol tamam)','Açık (yolda boşluk)'],a:0},
  {t:'type',q:'Paralel 4 lambadan 1\'i bozuldu. Kaç lamba yanar?',a:['3','üç','uc'],tip:'4 − 1 = 3.'},
  {t:'line',q:'Hangisi tehlikelidir?',lines:['Lambaları paralel bağlamak','Anahtar eklemek','Pilin iki ucunu tek kabloyla birleştirmek'],a:[2],plain:true,tip:'Bu kısa devredir. Pil ısınır.'},
  {t:'mc',q:'Ağaç ev aydınlandı. Devrenin sırrı ne?',opts:['Kapalı ve kopuksuz bir yol','Kabloların rengi','Lambaların şekli'],a:0},
  {t:'mc',boss:true,q:'Lambaları seri bağlasaydık ne olurdu?',opts:['Lambalar daha sönük yanardı','Lambalar daha parlak yanardı','Hiç fark etmezdi'],a:0,tip:'Seride pilin gücü lambalar arasında paylaşılır.'}
 ]}
],
 kupa:[
  {t:'mc',q:'Lambanın yanması için devre nasıl olmalı?',opts:['Kapalı bir halka','Ortası kopuk','Pilsiz','Tek kablolu'],a:0},
  {t:'mc',q:'Odandaki ışık düğmesi hangi parçadır?',opts:['Anahtar','Pil','Alıcı','Sigorta'],a:0},
  {t:'mc',q:'Kapı zili ne verir?',opts:['Ses','Işık','Hareket','Soğukluk'],a:0},
  {t:'mc',q:'Seri devreye üçüncü lambayı eklersek ne olur?',opts:['Lambalar daha sönük yanar','Lambalar daha parlak yanar','Pil dolar','Hiçbir şey değişmez'],a:0},
  {t:'mc',q:'Paralel devreye lamba eklersek pile ne olur?',opts:['Daha çabuk biter','Daha yavaş biter','Hiç bitmez','Dolar'],a:0},
  {t:'mc',q:'Sınıfta bir lamba yanmıyor, diğerleri yanıyor. Lambalar nasıl bağlı?',opts:['Paralel','Seri','Hiç bağlı değil','Kısa devre'],a:0}
 ]},

/* ===== 3. ÜNİTE ===== */
{id:'ek3',field:'elektronik',icon:'chip',title:'Elektronik Devre Elemanları',desc:'Elektronik devreleri oluşturan parçalar nelerdir?',badge:'Parça Ustası',
 guide:[{h:'Hangi parçalar var?',p:'Direnç akımı azaltır. Kondansatör elektriği saklar. Diyot tek yönde geçirir. Transistör anahtar gibidir.'},
        {h:'LED',p:'LED ışık veren bir diyottur. Uzun bacak artıya, kısa bacak eksiye gider.'},
        {h:'Bu ünitede',p:'Direnç, kondansatör, LED, diyot ve transistörü tanıyacaksın.'}],
 gloss:[
  ['Direnç','Akımı azaltan parça. Birimi ohm (Ω).','LED\'in koruyucusu'],
  ['Kondansatör','Elektriği biriktirip bir anda bırakan parça.','Fotoğraf makinesi flaşı'],
  ['Diyot','Elektriği tek yönde geçiren parça.'],
  ['LED','Işık veren diyot. Az enerji harcar.'],
  ['Transistör','Küçük sinyalle büyük akımı açıp kapatan anahtar.']],
 lessons:[
 {id:'ek07',rev:2,title:'Direnç ve Kondansatör',desc:'Akımı azaltan ve elektriği biriktiren parçalar.',ex:[
  {t:'tahmin',once:'ekLedDirencsiz',sonra:'ekLedPatla',q:'LED\'i dirençsiz pile bağlarsak ne olur?',opts:['Çok akım geçer, LED bozulabilir','Hiçbir şey olmaz, LED güzel yanar'],a:0,neden:'Direnç akımı azaltır. Direnç yoksa çok akım geçer, LED bozulur.',tip:'LED\'in yanına direnç koyarız.'},
  {t:'info',fig:'ekDirenc',h:'Direnç: dar bir boru',p:'<b>Direnç</b> akımı <b>azaltır</b>. Dar bir boru gibidir.',adim:['<b>Renkli halkalar</b> değerini söyler.','Birimi <b>ohm</b> (Ω). Direnç büyürse akım azalır.','LED\'i korur, onun <b>emniyet kemeridir</b>.']},
  {t:'kaydir',q:'Robotun gözü: direnci ayarla. LED parlasın ama bozulmasın.',sahne:'led',bas:900,hedef:[150,470],tip:'Direnç çok küçükse LED bozulur. Çok büyükse sönük kalır.'},
  {t:'kaydir',q:'Gece modu: LED hafif yansın. Direnci büyüt.',sahne:'led',bas:200,hedef:[650,800],tip:'Direnç büyüdükçe LED sönükleşir.'},
  {t:'type',q:'Ω işaretinin okunuşu nedir?',a:['ohm','om'],tip:'O-h-m: ohm.'},
  {t:'info',fig:'ekKondansator',h:'Kondansatör: elektrik kovası',p:'<b>Kondansatör</b> elektriği <b>biriktirir</b>, sonra <b>bir anda bırakır</b>.',adim:['Kova yavaş dolar, bir anda boşalır.','Fotoğraf makinesinin flaşı böyle çalışır.']},
  {t:'mc',fig:'ekKondansator',q:'Flaşta elektriği hangi parça biriktirir?',opts:['Kondansatör','Direnç','Kablo'],a:0},
  {t:'match',q:'Eşleştir.',pairs:[['Direnç','Akımı azaltır'],['Kondansatör','Elektriği biriktirip bırakır'],['Ohm (Ω)','Direncin birimi'],['Renkli halkalar','Direncin değerini söyler']]},
  {t:'line',q:'Üzerinde renkli halkalar olan parça hangisi?',lines:['Pil','Direnç','Motor','Anahtar'],a:[1],plain:true},
  {t:'fill',q:'Boşluğu doldur.',code:'LED bozulmasın diye\nyanına bir ___ koyarız.',opts:['direnç','mıknatıs','sünger'],a:0},
  {t:'mc',q:'Hangi direnç akımı EN çok azaltır?',opts:['1000 Ω','100 Ω','10 Ω'],a:0,tip:'Büyük direnç, daha dar boru demek.'},
  {t:'kaydir',boss:true,q:'LED en parlak yansın ama ısınmasın. Akım en fazla 20 mA olsun. Ekrana bak.',sahne:'led',bas:600,hedef:[150,200],tip:'150 Ω\'da akım 20 mA olur. Daha küçük direnç LED\'i ısıtır.'}
 ]},
 {id:'ek08',rev:2,title:'LED ve Diyot',desc:'Tek yönlü kapı diyot ve ışık veren LED.',ex:[
  {t:'tahmin',once:'ekLedDogru',sonra:'ekLedTers',q:'LED\'i ters takarsak ne olur?',opts:['Yanmaz','Daha parlak yanar'],a:0,neden:'LED bir diyottur. Elektriği sadece tek yönde geçirir.',tip:'Ters takılan LED yanmaz.'},
  {t:'info',fig:'ekLed',h:'Diyot: tek yönlü turnike',p:'<b>Diyot</b> elektriği sadece <b>tek yönde</b> geçirir.',adim:['Ters yönden gelen elektrik geçemez.','<b>LED</b> ışık veren bir diyottur. Az enerji harcar.','<b>Uzun bacak</b> artıya (+), <b>kısa bacak</b> eksiye (−) gider.']},
  {t:'line',q:'Hangisi tek yönlü bir kapıya benzer?',lines:['Direnç','Diyot','Kablo'],a:[1],plain:true},
  {t:'spot',q:'Işık veren ama ters takılınca yanmayan parçaya dokun.',img:'ekLed',spots:[[80,62,'LED'],[264,70,'Diyot sembolü']],a:0,tip:'LED ışık veren bir diyottur.'},
  {t:'ayir',q:'Hangisi artı (+), hangisi eksi (−) uca gider?',kutular:['Artı (+) uç','Eksi (−) uç'],ogeler:[['LED\'in uzun bacağı',0],['LED\'in kısa bacağı',1],['Pilin kırmızı kutbu (+)',0],['Pilin eksi kutbu (−)',1],['Diyot sembolünde çizgisiz taraf',0],['Diyot sembolünde dik çizgili taraf',1]],tip:'Uzun bacak artıya, kısa bacak eksiye. Diyot okunun ucu eksiye bakar.'},
  {t:'match',q:'Eşleştir.',pairs:[['Uzun bacak','Artı (+) uç'],['Kısa bacak','Eksi (−) uç'],['Diyot','Tek yönlü kapı'],['LED','Işık veren diyot']]},
  {t:'circuit',q:'LED devresini kur. Direnç LED\'den önce gelsin.',slots:['pil','direnc','led'],parts:['pil','led','direnc','silgi'],tip:'Önce pil, sonra direnç, sonra LED.'},
  {t:'devre',q:'Robotun sol gözünü yak. Boşluğa doğru malzemeyi koy, anahtarı kapat.',yap:'seri',kollar:[[{k:'anahtar',acik:true},{k:'direnc'},{k:'led',id:'L1'},{k:'bosluk'}]],tepsi:['bakir','plastik','lastik'],hedef:{yanik:['L1']},tip:'Boşluğa bakır koy, anahtarı kapat.'},
  {t:'canli',sahne:'genel',kim:'akim',q:'Akımın LED devresindeki yolunu diz. Önce dirençten geçsin.',adimlar:[{id:'art',t:'Pilin artı (+) ucu',i:'plus'},{id:'dir',t:'Direnç',i:'res'},{id:'uzun',t:'LED\'in uzun bacağı',i:'led',hata:'Dirençten geçmeden LED\'e girdim. Fazla akım LED\'i bozar.'},{id:'kisa',t:'LED\'in kısa bacağı',i:'led',hata:'LED\'e ters girdim, yanmadı. Akım uzun bacaktan girer.'},{id:'eks',t:'Pilin eksi (−) ucu',i:'minus'}],tip:'Artı uç, direnç, uzun bacak, kısa bacak, eksi uç.'},
  {t:'line',q:'Hangisinde LED yoktur?',lines:['Trafik ışığı','Televizyon ekranı','Bisiklet arka ışığı','Mum'],a:[3],plain:true,tip:'Mum ateşle yanar.'},
  {t:'mc',q:'Şehirler neden LED lamba kullanıyor?',opts:['Daha az enerji harcar, uzun ömürlüdür','Daha ağırdır','Daha çok ısınır'],a:0},
  {t:'devre',boss:true,q:'Robotun iki gözü de yansın. Boş kolda kısa devre tuzağı var.',yap:'paralel',ana:[{k:'anahtar',acik:true}],kollar:[[{k:'direnc'},{k:'led',id:'L1'},{k:'bosluk'}],[{k:'direnc'},{k:'led',id:'L2'},{k:'bosluk'}],[{k:'direnc'},{k:'bosluk'}]],tepsi:['bakir','plastik','demir'],hedef:{yanik:['L1','L2']},tip:'İki göz koluna iletken koy, ana anahtarı kapat. LED\'siz kola iletken koyma.'}
 ]},
 {id:'ek09',rev:2,title:'Transistör',desc:'Elektroniğin minik anahtarı.',ex:[
  {t:'tahmin',once:'ekTransistor',q:'Küçücük bir sinyal büyük bir motoru çalıştırabilir mi?',opts:['Evet, transistör sayesinde','Hayır, imkânsız'],a:0,neden:'Transistör küçük bir sinyalle büyük akımı açar. Elektronik bir anahtar gibi.',tip:'Transistör küçük sinyalle büyük akımı yönetir.'},
  {t:'info',fig:'ekTransistor',h:'Minik dokunuş, dev musluk',p:'<b>Transistör</b> elektronik bir <b>anahtardır</b>. Üç bacağı var.',adim:['<b>Baz</b> bacağına küçük bir sinyal gelir.','Diğer iki bacak arasından <b>büyük akım</b> geçer.','Sinyal gidince akım durur.']},
  {t:'devre',q:'İki anahtar var. Motoru çalıştır, lambayı söndür.',yap:'paralel',kollar:[[{k:'anahtar',acik:true},{k:'motor',id:'M1'}],[{k:'anahtar',acik:false},{k:'lamba',id:'L1'}]],hedef:{yanik:['M1'],sonuk:['L1']},tip:'Motorun anahtarını kapat, lambanınkini aç.'},
  {t:'info',h:'Milyarlarca minik anahtar',p:'Telefonun beyninde <b>milyarlarca</b> transistör var.',adim:['Her biri <b>açık (1)</b> ya da <b>kapalı (0)</b> olur.','Bilgisayar her şeyi 1 ve 0 ile hesaplar.']},
  {t:'ayir',q:'Hangisi 1, hangisi 0?',kutular:['Çalışıyor (1)','Duruyor (0)'],ogeler:[['Akım geçiyor',0],['Akım kesik',1],['Lamba yanıyor',0],['Lamba sönük',1],['Transistör iletiyor',0],['Transistör kapalı',1]],tip:'1 çalışıyor, 0 duruyor demek.'},
  {t:'match',q:'Eşleştir.',pairs:[['Transistör','Elektronik anahtar'],['Baz','Kontrol bacağı'],['Açık transistör','1'],['Kapalı transistör','0']]},
  {t:'mc',q:'Sensörün sinyali zayıf. Büyük motoru çalıştırmak için araya ne koyarız?',opts:['Transistör','Kondansatör','Plastik kılıf'],a:0,tip:'Transistör zayıf sinyalle büyük akımı açar.'},
  {t:'fill',q:'Boşluğu doldur.',code:'Transistör küçük bir sinyalle\nbüyük bir ___ açar.',opts:['akımı','kapıyı','pencereyi'],a:0},
  {t:'order',q:'Transistörle motoru çalıştırmayı sırala.',lines:true,plain:true,items:['Sensör küçük bir sinyal yollar','Sinyal baz bacağına gelir','Transistör açılır','Büyük akım motora gider','Motor döner']},
  {t:'type',q:'1 transistör 2 durum yapar (0 ya da 1). 2 transistör kaç durum yapar? (sadece sayıyı yaz)',a:['4','dört','dort'],tip:'00, 01, 10, 11. Tam 4 durum.'},
  {t:'mc',q:'Telefonda neden milyarlarca transistör var?',opts:['Çok hızlı ve çok sayıda hesap yapmak için','Telefon ağır olsun diye','Işık versin diye'],a:0},
  {t:'devre',boss:true,q:'Motor ve zil çalışsın, lamba sönük kalsın. Ana anahtarı unutma.',yap:'paralel',ana:[{k:'anahtar',acik:true}],kollar:[[{k:'anahtar',acik:true},{k:'motor',id:'M1'}],[{k:'anahtar',acik:true},{k:'zil',id:'Z1'}],[{k:'anahtar',acik:false},{k:'lamba',id:'L1'}]],hedef:{yanik:['M1','Z1'],sonuk:['L1']},tip:'Ana anahtarı, motor ve zil anahtarlarını kapat. Lambanınkini aç.'}
 ]},
 {id:'ekg3',rev:2,title:'Görev: Bozuk oyuncak',desc:'Işıklı oyuncak arabayı tamir et.',ex:[
  {t:'info',h:'Tamirci Anka',p:'Oyuncak arabanın farları yanmıyor, motoru da çalışmıyor. Parçaları tek tek inceleyelim.'},
  {t:'mc',q:'Far LED\'i yanmıyor. İlk neye bakarsın?',opts:['LED\'in yönü doğru mu','LED\'in rengi','Arabanın boyası'],a:0},
  {t:'type',q:'LED\'in uzun bacağı hangi uca bağlanır? (artı ya da eksi)',a:['artı','arti','+'],tip:'Uzun bacak artıya.'},
  {t:'mc',q:'LED bir an yandı, sonra söndü ve koktu. Ne unutulmuş?',opts:['Direnç','Kondansatör','Anahtar'],a:0,tip:'Direnç LED\'i çok akımdan korur.'},
  {t:'match',q:'Parçayı oyuncaktaki göreviyle eşleştir.',pairs:[['LED','Farları yakar'],['Direnç','LED\'i korur'],['Transistör','Motoru açıp kapatır'],['Diyot','Ters takılan pile karşı korur']]},
  {t:'mc',q:'Kumandanın sinyali zayıf, motor çalışmıyor. Araya ne koyarız?',opts:['Transistör','Daha uzun kablo','Plastik bant'],a:0},
  {t:'type',q:'Korna her basışta 3 saniye çalıyor. 4 kez basarsan toplam kaç saniye çalar?',a:['12','on iki','oniki'],tip:'4 × 3 = 12.'},
  {t:'mc',q:'Kardeşine hangi öğüdü verirsin?',opts:['Pilleri doğru yönde tak','Pilleri ters tak','Suya sok'],a:0},
  {t:'circuit',boss:true,q:'Far devresini tamir et: anahtar, direnç ve LED sırayla.',slots:['pil','anahtar','direnc','led'],parts:['pil','led','plastik','direnc','anahtar']}
 ]}
],
 kupa:[
  {t:'mc',q:'Hangi parça elektriği tek yönde geçirir?',opts:['Diyot','Direnç','Kondansatör','Kablo'],a:0},
  {t:'mc',q:'Direncin birimi nedir?',opts:['Ohm','Volt','Amper','Metre'],a:0},
  {t:'mc',q:'Dirençsiz pile bağlanan LED\'e ne olabilir?',opts:['Çok akım geçer, bozulur','Daha uzun yaşar','Renk değiştirir','Hiç yanmaz'],a:0},
  {t:'mc',q:'Kondansatör neye benzer?',opts:['Dolup boşalan kovaya','Tek yönlü kapıya','Dar boruya','Mıknatısa'],a:0},
  {t:'mc',q:'LED\'in kısa bacağı nereye bağlanır?',opts:['Eksi (−) uca','Artı (+) uca','Hiçbir yere','Direncin ortasına'],a:0},
  {t:'mc',q:'Bilgisayar 1 ve 0\'ları hangi parçayla yapar?',opts:['Transistör','Kondansatör','Direnç','Hoparlör'],a:0}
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
 {id:'ek10',rev:2,title:'Sensörleri Tanıyalım',desc:'Cihazların göz, kulak ve derisi.',ex:[
  {t:'tahmin',once:'teSensor',q:'Market kapısı sen yaklaşınca açılıyor. Nasıl?',opts:['Hareket sensörü seni sezer','Kapı kendi kendine tahmin eder'],a:0,neden:'Kapının üstünde bir <b>sensör</b> var. Hareketi hisseder, motora sinyal yollar.',tip:'Sensör hareketi hisseder.'},
  {t:'info',fig:'ekSensorler',h:'Cihazların duyuları',p:'Cihazlar <b>sensörlerle</b> hisseder. Bizim gözümüz, kulağımız gibi.',adim:['Sensör ışığı, sıcaklığı, mesafeyi ya da dokunmayı ölçer.','Bunu <b>elektrik sinyaline</b> çevirir.','Beyin sinyali okur, karar verir.']},
  {t:'ayir',q:'Hissedenler ve iş yapanlar. Ayır.',kutular:['Sensör (hisseder)','Çıkış (yapar)'],ogeler:[['Işık sensörü',0],['Hoparlör',1],['Mikrofon',0],['LED',1],['Mesafe sensörü',0],['Motor',1],['Nabız sensörü',0]],tip:'Sensör hisseder. Hoparlör, LED ve motor iş yapar.'},
  {t:'match',q:'Duyu organını sensörle eşleştir.',pairs:[['Göz','Işık sensörü'],['Kulak','Mikrofon'],['Derimizdeki sıcaklık hissi','Sıcaklık sensörü'],['Parmak ucu','Dokunma sensörü']]},
  {t:'spot',q:'Robotun duvara çarpmasını hangi sensör önler? Dokun.',img:'ekSensorler',spots:[[50,80,'Işık sensörü'],[140,80,'Sıcaklık sensörü'],[230,80,'Mesafe sensörü'],[315,96,'Dokunma sensörü']],a:2},
  {t:'type',q:'Sensör ölçtüğünü neye çevirir? (... sinyali)',a:['elektrik','elektrik sinyali','elektrik sinyaline','elektrik sinyal'],tip:'Beynin anladığı dile: elektrik sinyaline.'},
  {t:'mc',q:'Telefonla konuşurken ekran kararır. Hangi sensör?',opts:['Yakınlık sensörü','Sıcaklık sensörü','Nem sensörü'],a:0,tip:'Yüzün yaklaşınca ekran kapanır. Yanlışlıkla tuşa basmazsın.'},
  {t:'mc',q:'Akıllı saat kalp atışını nasıl bilir?',opts:['Nabız sensörüyle','Tahminle','Pilinin rengiyle'],a:0},
  {t:'order',q:'Sensör nasıl çalışır? Sırala.',lines:true,plain:true,items:['Çevrede bir değişiklik olur','Sensör bunu hisseder','Sensör elektrik sinyali yollar','Beyin sinyali okur']},
  {t:'type',q:'Bilmece: Sokak lambası karanlıkta kendi yanar. Sensörü neyi ölçer?',a:['ışık','isik','ışığı','isigi','aydınlık','aydinlik'],tip:'Gündüz bol, gece az olan şey.'},
  {t:'ayir',boss:true,q:'Her cihaz hangi sensörü kullanır? Ayır.',kutular:['Işık sensörü','Sıcaklık sensörü','Mesafe sensörü'],ogeler:[['Sokak lambası kendi yanar',0],['Telefon ekran parlaklığını ayarlar',0],['Fırın içinin ısısını ölçer',1],['Klima odanın ısısına bakar',1],['Park sensörü bip öter',2],['Robot engeli görünce durur',2],['Buzdolabı içini soğuk tutar',1],['Robot süpürge masaya çarpmaz',2]],tip:'Işık, ısı ve uzaklık: üç ayrı sensör.'}
 ]},
 {id:'ek11',rev:2,title:'Sensörlerle Ölçüm',desc:'Işık, sıcaklık ve mesafe ölçmek.',ex:[
  {t:'tahmin',once:'ekIsik',q:'Işık sensörü gece nasıl bir sayı verir?',opts:['Küçük bir sayı','Büyük bir sayı'],a:0,neden:'Aydınlıkta büyük, karanlıkta küçük sayı verir. Gündüz 90, gece 10 gibi.',tip:'Karanlıkta sayı küçülür.'},
  {t:'info',fig:'ekIsik',h:'Işığı sayıya çevirmek',p:'<b>Işık sensörü</b> aydınlıkta <b>büyük</b>, karanlıkta <b>küçük</b> sayı verir.',adim:['Gündüz 90, gece 10 gibi.','Beyin bu sayıya bakıp "hava karardı" der.']},
  {t:'type',q:'Işık sensörü gündüz 85, gece 15 gösterdi. Fark kaç?',a:['70','yetmiş','yetmis'],tip:'85 − 15 = 70.'},
  {t:'kaydir',q:'Sokak lambası hava kararınca yansın. Işık eşiğini ayarla.',sahne:'isik',bas:5,hedef:[20,50],tip:'Eşik çok yüksekse gündüz yanar. Çok düşükse geç yanar.'},
  {t:'info',h:'Sıcaklık sensörü',p:'<b>Sıcaklık sensörü</b> sıcaklığı <b>derece</b> (°C) ile ölçer. Buzdolabı 4 °C, sınıf 22 °C olabilir.'},
  {t:'line',q:'Hangi ölçüm SICAKLIK sensöründen gelir?',lines:['30 cm','25 °C','3 V','Işık: 70'],a:[1],plain:true,tip:'°C sıcaklığın birimidir.'},
  {t:'kaydir',q:'Sıcakta robotun fanı çalışsın. Fan kaç °C\'de açılsın?',sahne:'termostat',bas:40,hedef:[24,30],tip:'20 °C\'de fan boşuna dönmesin. 30 °C\'yi de geçmesin.'},
  {t:'info',fig:'ekMesafe',h:'Yarasa gibi ölçmek',p:'<b>Ultrasonik sensör</b> ince bir <b>ses</b> yollar. Yankıdan mesafeyi bulur.',adim:['Ses duvara çarpıp geri döner.','Çabuk dönerse duvar yakındır.']},
  {t:'type',q:'Duvar 10 cm uzakta. Ses gidip geri döndü. Toplam kaç cm yol aldı? (sadece sayıyı yaz)',a:['20','yirmi'],tip:'Gidiş 10, dönüş 10: 20 cm.'},
  {t:'match',q:'Ölçüleni birimiyle eşleştir.',pairs:[['Sıcaklık','Derece (°C)'],['Mesafe','Santimetre (cm)'],['Gerilim','Volt (V)'],['Akım','Amper (A)']]},
  {t:'mc',q:'Mesafe sensörü sırayla 50, 30, 10 cm gösteriyor. Ne oluyor?',opts:['Robot duvara yaklaşıyor','Robot duvardan uzaklaşıyor','Robot duruyor'],a:0,tip:'Sayı küçülüyorsa engel yaklaşıyor.'},
  {t:'kaydir',boss:true,q:'Robot fren yapınca 8 cm daha kayar. Duvara 12 cm kala dursun. Durma mesafesini ayarla.',sahne:'mesafe',bas:5,hedef:[20,20],tip:'Fren başlar, robot 8 cm kayar. 12 + 8 = 20 cm.'}
 ]},
 {id:'ek12',rev:2,title:'Elektronik Kontrol Sistemleri',desc:'Sensöre göre LED ya da motoru yönetmek.',ex:[
  {t:'tahmin',once:'ekKontrol',q:'Kural: "Işık azsa LED\'i yak." Oda kararırsa ne olur?',opts:['LED yanar','LED söner'],a:0,neden:'Sensör az ışık ölçer. Beyin kurala bakar, LED\'i yakar.',tip:'Işık azsa LED yanar.'},
  {t:'info',fig:'ekKontrol',h:'Giriş, işlem, çıkış',p:'Her akıllı sistemin üç parçası var.',adim:['<b>Giriş</b>: sensör ölçer.','<b>İşlem</b>: beyin (mikrodenetleyici) karar verir.','<b>Çıkış</b>: LED yanar ya da motor döner.']},
  {t:'ayir',q:'Giriş mi, işlem mi, çıkış mı? Ayır.',kutular:['Giriş','İşlem','Çıkış'],ogeler:[['Hareket sensörü',0],['Mikrodenetleyici',1],['Siren',2],['Işık sensörü',0],['Motor',2],['Düğme',0],['LED',2],['Karar veren kod',1]],tip:'Giriş bilgi getirir, işlem karar verir, çıkış uygular.'},
  {t:'match',q:'Eşleştir.',pairs:[['Giriş','Sensör'],['İşlem','Mikrodenetleyici (beyin)'],['Çıkış','LED ya da motor'],['Karar kuralı','Eğer ... ise ...']]},
  {t:'spot',q:'KARAR veren parçaya dokun.',img:'ekKontrol',spots:[[60,78,'Giriş: sensör'],[180,78,'İşlem: beyin'],[300,78,'Çıkış: LED ve motor']],a:1},
  {t:'fill',q:'Gece lambasının kodunu tamamla.',code:'eğer ışık < 30 ise:\n    LED\'i ___',opts:['yak','söndür','boya'],a:0},
  {t:'type',q:'Robot ne yapar? (durur ya da ilerler yaz)',code:'mesafe = 15\neğer mesafe < 20 ise:\n    motoru durdur\ndeğilse:\n    ilerle',a:['durur','dur','durdurur','motoru durdurur'],tip:'15, 20\'den küçük. Engel yakın: dur.'},
  {t:'order',q:'Akıllı vantilatör nasıl çalışır? Sırala.',lines:true,plain:true,items:['Sıcaklık sensörü 30 °C ölçer','Beyin bakar: 28\'den büyük mü?','Beyin "aç" der','Motor döner, vantilatör çalışır']},
  {t:'mc',q:'Sistem sensörü neden tekrar tekrar okur?',opts:['Çevre her an değişebilir','Sensör unutkan olduğu için','Pili bitirmek için'],a:0,tip:'Hava kararabilir, biri yaklaşabilir.'},
  {t:'mc',q:'Robot topu görünce toplayıcıyı çalıştırıyor. Bu nedir?',opts:['Elektronik kontrol sistemi','Seri devre','Kısa devre'],a:0},
  {t:'type',q:'Isıtıcı ne olur? (açık ya da kapalı yaz)',code:'sıcaklık = 18\neğer sıcaklık < 20 ise:\n    ısıtıcıyı aç\ndeğilse:\n    ısıtıcıyı kapat',a:['açık','acik','açılır','acilir','açar','acar'],tip:'18, 20\'den küçük. Isıtıcı açılır.'},
  {t:'kaydir',boss:true,q:'Kutu 28 °C\'yi geçerse ısınır. Fan 26 °C\'den önce de çalışmasın. Eşiği ayarla.',sahne:'termostat',bas:40,hedef:[26,28],tip:'Eşik 26 ile 28 °C arasında olmalı.'}
 ]},
 {id:'ekg4',rev:2,title:'Görev: Akıllı sera',desc:'Kendi kendini yöneten sera.',ex:[
  {t:'info',h:'Domatesler seni bekliyor!',p:'Samandağ\'daki serayı akıllı yapalım. Sensörlerle sera kendi kendine çalışsın.'},
  {t:'match',q:'İşi doğru sensörle eşleştir.',pairs:[['Akşam olunca lambaları yak','Işık sensörü'],['Çok ısınınca camı aç','Sıcaklık sensörü'],['Toprak kuruyunca sula','Nem sensörü']]},
  {t:'mc',q:'Sıcaklık 32 °C. Ne olur?',code:'eğer sıcaklık > 30 ise:\n    camı aç\ndeğilse:\n    camı kapat',opts:['Cam açılır','Cam kapanır','Hiçbir şey'],a:0},
  {t:'fill',q:'Hava kararınca lambalar yansın.',code:'eğer ışık ___ 20 ise:\n    lambaları yak',opts:['<','>','=='],a:0,tip:'Karanlıkta ışık değeri küçüktür.'},
  {t:'order',q:'Sulamanın bir turunu sırala.',lines:true,plain:true,items:['Nem sensörü toprağı ölçer','Beyin değeri kurala göre kontrol eder','Toprak kuruysa pompayı açar','Sensör tekrar ölçer']},
  {t:'line',q:'Bu sistemde ÇIKIŞ hangisi?',lines:['Nem sensörü','Mikrodenetleyici','Su pompası'],a:[2],plain:true},
  {t:'type',q:'Sensör kapıdaki kediyi 25 cm\'de gördü. Ses gidip döndü. Toplam kaç cm?',a:['50','elli'],tip:'Gidiş 25, dönüş 25: 50.'},
  {t:'mc',q:'Sensörler neden tekrar tekrar ölçer?',opts:['Sera her an değişebilir','Sensör sıkılmasın diye','Pil bitsin diye'],a:0},
  {t:'type',boss:true,q:'Gece ışık 10. Kural: "ışık < 20 ise lambaları yak". Lambalar yanar mı? (evet ya da hayır)',a:['evet'],tip:'10, 20\'den küçük. Koşul doğru.'}
 ]}
],
 kupa:[
  {t:'mc',q:'Sensörün görevi nedir?',opts:['Çevreyi hissedip sinyale çevirmek','Elektriği depolamak','Işık saçmak','Kabloyu korumak'],a:0},
  {t:'mc',q:'Mesafe sensörü 8 cm gösteriyor. Robot duvara göre nerede?',opts:['Çok yakın','Çok uzak','Duvarın üstünde','Bilinemez'],a:0},
  {t:'mc',q:'Hangisi sistemin İŞLEM bölümüdür?',opts:['Mikrodenetleyici','Işık sensörü','Motor','LED'],a:0},
  {t:'mc',q:'Sera 35 °C olunca camlar açılıyor. Hangi sensör var?',opts:['Sıcaklık sensörü','Işık sensörü','Mikrofon','Nem sensörü'],a:0},
  {t:'mc',q:'"Biri yaklaşırsa kapıyı aç." Bu kuralda çıkış ne?',opts:['Kapının açılması','Birinin yaklaşması','Sensör','Pil'],a:0},
  {t:'type',q:'Işık değeri 40. Kural: "ışık < 30 ise LED yak". LED yanar mı? (evet ya da hayır yaz)',a:['hayır','hayir'],tip:'40, 30\'dan küçük değil.'}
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
 {id:'ek13',rev:2,title:'Devre Tasarımına Giriş',desc:'Devre şeması, semboller ve deneme tahtası.',ex:[
  {t:'tahmin',once:'ekSembol',q:'Devreyi önce kâğıda çizersek hata yapma şansı ne olur?',opts:['Azalır','Artar'],a:0,neden:'Şema devrenin haritasıdır. Haritayla daha az kaybolursun.',tip:'Önce planla, sonra kur.'},
  {t:'info',fig:'ekSembol',h:'Devrenin haritası',p:'Devre çizimine <b>devre şeması</b> denir. Her parçanın bir <b>sembolü</b> var.',adim:['Her ülkedeki mühendis aynı sembolleri anlar.','Şemaya bakıp devreyi kurarız.']},
  {t:'match',q:'Sembolü parçayla eşleştir.',pairs:[['Uzun ve kısa iki çizgi','Pil'],['İçinde çarpı olan daire','Lamba'],['Zikzak çizgi','Direnç'],['İçinde M yazan daire','Motor']]},
  {t:'ayir',q:'Gece lambası yapacağız. Hangi parça gerekli?',kutular:['Gerekli','Gerekmez'],ogeler:[['Işık sensörü',0],['LED',0],['Direnç',0],['Pil',0],['Pervaneli motor',1],['Hoparlör',1]],tip:'Işık sensörü, LED, direnç ve pil yeter.'},
  {t:'info',fig:'ekBreadboard',h:'Breadboard: tak-çıkar tahtası',p:'<b>Breadboard</b> delikli bir deneme tahtasıdır. Lehim gerekmez.',adim:['Sıradaki delikler içeriden <b>birbirine bağlıdır</b>.','Hata yaparsan parçayı çek, başka yere tak.']},
  {t:'mc',q:'Neden önce breadboard\'da deneriz?',opts:['Hatayı düzeltmek kolay olsun diye','Daha ağır olsun diye','Lehim daha güzel olsun diye'],a:0},
  {t:'devre',q:'İki LED\'i paralel kur. Boşluğa doğru parçayı koy.',yap:'paralel',kollar:[[{k:'direnc'},{k:'led',id:'L1'}],[{k:'direnc'},{k:'led',id:'L2'},{k:'bosluk'}]],tepsi:['bakir','plastik'],hedef:{yanik:['L1','L2']},tip:'Boşluğa bakır tel koy.'},
  {t:'canli',sahne:'genel',kim:'anka',q:'Tasarım adımlarını diz ve Çalıştır.',adimlar:[{id:'ih',t:'İhtiyacı belirle',i:'target'},{id:'sem',t:'Devre şemasını çiz',i:'pen',hata:'Ne lazım bilmeden çizdim. Önce ihtiyacı belirle.'},{id:'mal',t:'Malzeme listesi hazırla',i:'list',hata:'Şema yok. Ne alacağımı bilmiyorum.'},{id:'kur',t:'Breadboard\'da kur',i:'chip',hata:'Malzeme eksik. Önce listeyi hazırla.'}],fazla:[{id:'lehim',t:'Hemen lehimle, sonra düşünürüz',i:'flame',hata:'Lehimledim ama hata var. Sökmek çok zor. Önce breadboard\'da dene.'}],tip:'İhtiyaç, şema, malzeme listesi, breadboard.'},
  {t:'type',q:'Bir LED 20 miliamper çeker. 3 LED toplam kaç miliamper çeker? (sadece sayıyı yaz)',a:['60','altmış','altmis'],tip:'20 + 20 + 20 = 60.'},
  {t:'mc',q:'Kurdun ama lamba yanmadı. Şema ne işe yarar?',opts:['Kurduğunu şemayla karşılaştırıp hatayı bulursun','Hiçbir işe yaramaz, at','Şemayı silersin'],a:0},
  {t:'order',q:'Gece lambasında elektriğin yolunu sırala.',lines:true,plain:true,items:['Pilin artı (+) ucu','Direnç','LED','Pilin eksi (−) ucu']},
  {t:'devre',boss:true,q:'LED (L1) ve motor (M1) çalışsın. Tahtadaki arızayı bul ve düzelt.',yap:'paralel',kollar:[[{k:'direnc'},{k:'led',id:'L1'},{k:'bosluk'}],[{k:'motor',id:'M1'},{k:'bosluk'}],[{k:'anahtar',acik:false},{k:'tel'}]],tepsi:['bakir','bakir','plastik','cam'],hedef:{yanik:['L1','M1']},tip:'Üçüncü kolda sadece tel var: kısa devre. Anahtarını aç. Boşluklara bakır koy.'}
 ]},
 {id:'ek14',rev:2,title:'Elektronik Sistem Oluşturma',desc:'Parçaları birleştirip akıllı sistem kurmak.',ex:[
  {t:'tahmin',once:'ekSaksi',q:'Tatildeyiz, toprak kurudu. Akıllı saksı çiçeği nasıl sular?',opts:['Sensör kuruluğu anlar, beyin pompayı çalıştırır','Çiçek kendi kendine su getirir'],a:0,neden:'Sensör ölçer, beyin karar verir, pompa sular.',tip:'Sensör, beyin ve pompa birlikte çalışır.'},
  {t:'info',fig:'ekSaksi',h:'Proje: Akıllı Saksı',p:'<b>Nem sensörü</b> toprağı ölçer. <b>Beyin</b> karar verir, <b>pompa</b> sular.',adim:['Beyin "toprak kuru mu?" diye bakar.','Kuruysa pompayı çalıştırır.']},
  {t:'match',q:'Parçayı göreviyle eşleştir.',pairs:[['Nem sensörü','Toprağın kuruluğunu ölçer'],['Mikrodenetleyici','Karar verir'],['Su pompası','Saksıyı sular'],['Pil','Sisteme enerji verir']]},
  {t:'spot',q:'Toprağın kuruluğunu ölçen parçaya dokun.',img:'ekSaksi',spots:[[112,107,'Nem sensörü'],[200,104,'Beyin'],[290,104,'Pompa']],a:0},
  {t:'fill',q:'Akıllı saksının kodunu tamamla.',code:'eğer nem < 40 ise:\n    pompayı ___',opts:['çalıştır','durdur','boya'],a:0},
  {t:'order',q:'Akıllı saksıda olanları sırala.',lines:true,plain:true,items:['Toprak kurur','Nem sensörü düşük değer ölçer','Beyin pompayı açar','Toprak ıslanır, beyin pompayı kapatır']},
  {t:'mc',q:'Pompa ne zaman DURMALI?',opts:['Toprak yeterince ıslanınca','Hiç durmamalı','Toprak kuruyunca'],a:0,tip:'Yoksa saksı suyla dolar.'},
  {t:'ayir',q:'Hangi proje hangi sensörü ister?',kutular:['Nem sensörü','Hareket sensörü','Işık sensörü'],ogeler:[['Akıllı saksı',0],['Hırsız alarmı',1],['Gece lambası',2],['Otomatik sulama',0],['Biri gelince yanan merdiven ışığı',1],['Sokak lambası',2]],tip:'Toprak için nem, hırsız için hareket, karanlık için ışık.'},
  {t:'devre',q:'Pompa (M1) ve uyarı ışığı (L1) birlikte çalışsın. Ana anahtarı kapat.',yap:'paralel',ana:[{k:'anahtar',acik:true}],kollar:[[{k:'motor',id:'M1'}],[{k:'led',id:'L1'},{k:'direnc'}]],hedef:{yanik:['M1','L1']},tip:'Ana anahtar kapanınca iki kol da çalışır.'},
  {t:'info',fig:'teRobot',h:'Dev bir sistem: robot',p:'Yarışma robotu büyük bir elektronik sistemdir.',adim:['<b>Akü</b> enerji verir, <b>sigorta</b> korur.','<b>Beyin</b> kodu çalıştırır, <b>sensörler</b> çevreyi görür.','<b>Motor sürücüler</b> motorları yönetir.']},
  {t:'mc',q:'Robotta neden büyük bir ana şalter var?',opts:['Tehlikede bütün elektriği hemen kesmek için','Süs olsun diye','Robot hızlansın diye'],a:0,tip:'Önce güvenlik. Şalter her şeyi bir anda kapatır.'},
  {t:'devre',boss:true,q:'Pompa (M1), LED (L1) ve yedek lamba (L2) çalışsın. Boşluk ve bozuk lamba var.',yap:'paralel',ana:[{k:'anahtar',acik:true}],kollar:[[{k:'motor',id:'M1'},{k:'bosluk'}],[{k:'direnc'},{k:'led',id:'L1'},{k:'bosluk'}],[{k:'bozuk',id:'L2'}]],tepsi:['bakir','bakir','plastik','lamba'],hedef:{yanik:['M1','L1','L2']},tip:'Boşluklara bakır koy, lambayı değiştir, ana anahtarı kapat.'}
 ]},
 {id:'ek15',rev:2,lab:'devre',title:'Test Etme ve Geliştirme',desc:'Ölç, arızayı bul, daha iyisini yap.',ex:[
  {t:'tahmin',once:'ekMultimetre',q:'1,5 voltluk pil 0,3 V ölçüldü. Lamba nasıl yanar?',opts:['Çok sönük ya da hiç yanmaz','Tam parlak yanar'],a:0,neden:'Pil bitmiş. Elektronları yeterince itemez.',tip:'0,3 V çok düşük. Pil bitmiş.'},
  {t:'info',fig:'ekMultimetre',h:'Elektronikçinin büyüteci',p:'<b>Multimetre</b> pilin <b>voltunu</b> ölçer.',adim:['Kablo kopuk mu? "Bip" sesiyle söyler.','Göremediğimiz elektriği görmemizi sağlar.']},
  {t:'spot',q:'Ölçülen voltu gösteren yere dokun.',img:'ekMultimetre',spots:[[94,56,'Ekran'],[94,122,'Seçme düğmesi'],[260,114,'Pil']],a:0},
  {t:'info',h:'Arıza dedektifliği',p:'Devre çalışmıyorsa <b>en basit sebepten</b> başla.',adim:['Pil dolu mu? Kablo sıkı mı? LED doğru yönde mi?','Her seferinde <b>tek bir şeyi</b> değiştir, tekrar dene.']},
  {t:'canli',sahne:'genel',kim:'anka',q:'Arızayı bulan adımları diz ve Çalıştır.',adimlar:[{id:'gor',t:'Sorunu gözle ve not al',i:'magnify'},{id:'basit',t:'En basit sebepten başla',i:'list',hata:'Sorunu görmeden sebep aradım. Önce gözle.'},{id:'tek',t:'Tek bir şeyi değiştir',i:'tools',hata:'Rastgele parça söktüm. Önce en basit sebebe bak.'},{id:'tekrar',t:'Tekrar test et',i:'reset'}],fazla:[{id:'at',t:'Devreyi çöpe at, yenisini al',i:'trash',hata:'Devre çöpe gitti. Belki sadece bir kablo çıkmıştı.'}],tip:'Gözle, basitten başla, tek şeyi değiştir, tekrar dene.'},
  {t:'devre',q:'Lamba yanmıyor. İki boşluğa bakır koy, anahtarı kapat.',yap:'seri',kollar:[[{k:'anahtar',acik:true},{k:'lamba',id:'L1'},{k:'bosluk'},{k:'bosluk'}]],tepsi:['bakir','bakir','plastik'],hedef:{yanik:['L1']},tip:'Seride her halka çalışmalı.'},
  {t:'match',q:'Sorunu çözümüyle eşleştir.',pairs:[['LED yanmıyor','LED\'i ters çevirip dene'],['Lamba çok sönük','Pili yenile'],['Motor ters dönüyor','Kablolarının yerini değiştir'],['Pil ısınıyor','Kısa devre var, hemen ayır']]},
  {t:'devre',q:'Pil ısınıyor, kısa devre var. Bul, kes, lambayı yak.',yap:'paralel',ana:[{k:'anahtar',acik:false}],kollar:[[{k:'lamba',id:'L1'}],[{k:'anahtar',acik:false},{k:'tel'}]],hedef:{yanik:['L1']},tip:'Lambasız tel kolu kısa devre yapar. Anahtarını aç.'},
  {t:'ayir',q:'Arıza hangi gruba girer?',kutular:['Yol kopuk','Kısa devre'],ogeler:[['Kablo çıkmış',0],['Lamba bozuk',0],['Anahtar açık',0],['Pilin iki ucu telle birleşti',1],['Paralelde lambasız tel kolu',1],['Seride boşluk var',0]],tip:'Kopuk yolda akım akmaz. Kısa devrede pil ısınır.'},
  {t:'info',fig:'ekDongu',h:'Bir tur daha!',p:'<b>Tasarla, kur, test et, geliştir.</b> Sonra yeniden başla.',adim:['Edison ampul için binlerce malzeme denedi.','Her hata sana bir şey öğretir.']},
  {t:'fill',q:'Döngüyü tamamla.',code:'Tasarla → Kur → Test et → ___',opts:['Geliştir','Bitir','Unut'],a:0},
  {t:'devre',boss:true,q:'Final testi: L1 ve L2 yansın. Kopuk yol, kısa devre ve bozuk lamba var.',yap:'paralel',ana:[{k:'anahtar',acik:true}],kollar:[[{k:'lamba',id:'L1'},{k:'bosluk'}],[{k:'anahtar',acik:false},{k:'tel'}],[{k:'bozuk',id:'L2'}]],tepsi:['bakir','plastik','lamba'],hedef:{yanik:['L1','L2']},tip:'Ana anahtarı kapat, boşluğa bakır koy. Tel kolunu aç, lambayı değiştir.'}
 ]},
 {id:'ekg5',rev:2,title:'Görev: Bilim şenliği',desc:'Kendi projeni tasarla ve test et.',ex:[
  {t:'info',h:'Şenlik başlıyor!',p:'Bilim şenliğinde <b>otomatik gece lambası</b> sergileyeceksin. Tasarla, kur, test et.'},
  {t:'order',q:'Proje adımlarını sırala.',lines:true,plain:true,items:['İhtiyacı belirle','Devre şemasını çiz','Breadboard\'da kur','Test et','Geliştir']},
  {t:'line',q:'Gece lambası için hangi parça GEREKMEZ?',lines:['Işık sensörü','LED','Direnç','Su pompası'],a:[3],plain:true},
  {t:'mc',q:'Neden önce breadboard kullanırız?',opts:['Lehimsiz kolayca deneyip düzeltmek için','Daha ağır olsun diye','Süs olsun diye'],a:0},
  {t:'match',q:'Parçayı göreviyle eşleştir.',pairs:[['Işık sensörü','Giriş'],['Mikrodenetleyici','İşlem'],['LED','Çıkış']]},
  {t:'mc',q:'Multimetre pili 0,2 V gösteriyor. Ne yaparsın?',opts:['Pili değiştiririm','LED\'i değiştiririm','Projeyi bırakırım'],a:0},
  {t:'type',q:'Projede 4 LED var, her biri 20 mA. Toplam kaç mA?',a:['80','seksen'],tip:'4 × 20 = 80.'},
  {t:'mc',q:'Ziyaretçiler projeni beğendi. Sırada ne var?',opts:['Geri bildirimle geliştirmek','Hiçbir şeyi değiştirmemek','Projeyi atmak'],a:0},
  {t:'mc',mono:true,boss:true,q:'Oda aydınlık ama LED yanıyor. Hangi kural yanlış?',opts:['eğer ışık > 20 ise LED\'i yak','eğer ışık < 20 ise LED\'i yak'],a:0,tip:'Aydınlıkta ışık büyüktür. Kural "küçükse yak" olmalı.'}
 ]}
],
 kupa:[
  {t:'mc',q:'Devreyi kurmadan önce ne çizeriz?',opts:['Devre şeması','Manzara resmi','Harita','Hiçbir şey'],a:0},
  {t:'mc',q:'Breadboard\'un faydası nedir?',opts:['Lehimsiz tak-çıkar deneme','Elektrik üretmesi','Işık vermesi','Ses çıkarması'],a:0},
  {t:'mc',q:'Pilin voltunu neyle ölçeriz?',opts:['Multimetre','Cetvel','Termometre','Pusula'],a:0},
  {t:'mc',q:'Devre çalışmıyor. İlk neye bakarsın?',opts:['Pil dolu mu','Kabloların rengi','Masanın boyu','Odanın sıcaklığı'],a:0},
  {t:'mc',q:'"Test et" adımından sonra ne gelir?',opts:['Geliştir','Bitir ve unut','Tasarımı sil','Satın al'],a:0},
  {t:'mc',q:'Bir fikrin ilk deneme modeline ne denir?',opts:['Prototip','Sigorta','Kondansatör','Şema'],a:0}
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
 {id:'eka1',rev:2,title:'Arduino ile Tanış',ex:[
  {t:'info',fig:'ekArduino',h:'Cebe sığan beyin',p:'<b>Arduino</b> küçük bir bilgisayar kartıdır. Kodla LED, motor ve sensör yönetiriz.',adim:['Kodu bilgisayarda yazarız.','<b>USB</b> kablosuyla karta göndeririz.']},
  {t:'mc',q:'Arduino ne işe yarar?',opts:['Kodla elektronik parçaları yönetir','Sadece ışık verir','Pil gibi enerji depolar'],a:0},
  {t:'spot',q:'Kod gönderen kablo nereye takılır? Dokun.',img:'ekArduino',spots:[[42,79,'USB girişi'],[195,109,'Beyin (çip)'],[270,78,'13. pindeki LED']],a:0},
  {t:'info',h:'Pinler: kartın bacakları',p:'Kenardaki deliklere <b>pin</b> denir. LED, motor ve sensör buraya bağlanır.',adim:['Her pinin bir <b>numarası</b> var.']},
  {t:'mc',q:'LED\'i Arduino\'nun neresine bağlarız?',opts:['Bir pine','Ekrana','Hoparlöre'],a:0},
  {t:'info',h:'setup ve loop',p:'<code>setup()</code> en başta <b>bir kez</b> çalışır. <code>loop()</code> <b>hep tekrar</b> eder.',code:'void setup() {\n  // bir kez çalışır\n}\nvoid loop() {\n  // hep tekrar eder\n}'},
  {t:'match',q:'Eşleştir.',mono:true,pairs:[['setup()','En başta bir kez çalışır'],['loop()','Hep tekrar eder'],['pin','Parçaların bağlandığı bacak']]},
  {t:'mc',q:'Robot sensörü hep okumalı. Bu kod nereye yazılır?',opts:['loop() içine','setup() içine','Hiçbir yere'],a:0,tip:'Hep yapılacak işler loop\'a yazılır.'},
  {t:'order',q:'Arduino\'yu çalıştırmayı sırala.',lines:true,plain:true,items:['Bilgisayarda kodu yaz','USB kablosunu tak','Kodu karta yükle','Kart kodu çalıştırır']},
  {t:'type',boss:true,q:'loop() 1 saniyede 1000 kez döner. 3 saniyede kaç kez döner?',a:['3000','üç bin','üçbin','ucbin'],tip:'1000 × 3 = 3000.'}
 ]},
 {id:'eka2',rev:2,title:'LED\'i Kodla Yak',ex:[
  {t:'info',h:'HIGH ve LOW',p:'<code>HIGH</code> pini <b>açar</b>, LED yanar. <code>LOW</code> pini <b>kapatır</b>.',adim:['Önce setup\'ta pini çıkış (OUTPUT) yaparız.'],code:'void setup() {\n  pinMode(13, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(13, HIGH);\n}'},
  {t:'mc',q:'LED\'i yakan satır hangisi?',mono:true,opts:['digitalWrite(13, HIGH);','digitalWrite(13, LOW);','delay(13);'],a:0},
  {t:'fill',q:'LED\'i söndür.',code:'digitalWrite(13, ___);',opts:['LOW','HIGH','OUTPUT'],a:0},
  {t:'info',fig:'ekBlink',h:'delay: bekle',p:'<code>delay(1000)</code> <b>1 saniye</b> bekletir.',adim:['Yak, bekle, söndür, bekle.','LED yanıp söner. Buna <b>Blink</b> denir.'],code:'void loop() {\n  digitalWrite(13, HIGH);\n  delay(1000);\n  digitalWrite(13, LOW);\n  delay(1000);\n}'},
  {t:'type',q:'delay(500) kaç milisaniye bekletir?',a:['500','beş yüz','beşyüz'],tip:'Parantezdeki sayı kadar milisaniye.'},
  {t:'mc',q:'delay(2000) kaç saniyedir?',opts:['2 saniye','2000 saniye','20 saniye'],a:0,tip:'1000 milisaniye 1 saniyedir.'},
  {t:'order',q:'Blink kodunu sırala.',lines:true,items:['digitalWrite(13, HIGH);','delay(1000);','digitalWrite(13, LOW);','delay(1000);']},
  {t:'line',q:'LED hiç sönmüyor gibi. Hangi satırdan sonra bekleme eksik?',lines:['digitalWrite(13, HIGH);','delay(1000);','digitalWrite(13, LOW);'],a:[2],tip:'LOW\'dan sonra da delay gerekir. Yoksa LED hemen yine yanar.'},
  {t:'type',q:'LED 1 saniye yanıyor, 1 saniye sönüyor. 10 saniyede kaç kez yanar?',a:['5','beş','bes'],tip:'Bir tur 2 saniye: 10 ÷ 2 = 5.'},
  {t:'fill',boss:true,q:'LED daha hızlı yanıp sönsün.',code:'digitalWrite(13, HIGH);\ndelay(___);',opts:['200','2000','5000'],a:0,tip:'Kısa bekleme, hızlı yanıp sönme.'}
 ]},
 {id:'eka3',rev:2,title:'Sensörü Oku',ex:[
  {t:'info',h:'Düğmeyi oku',p:'<code>digitalRead(2)</code> düğmeyi okur. Basılıysa <b>HIGH</b>, değilse <b>LOW</b>.',code:'if (digitalRead(2) == HIGH) {\n  digitalWrite(13, HIGH);\n}'},
  {t:'mc',q:'digitalRead ne yapar?',opts:['Pindeki durumu okur','LED\'i yakar','Bekler'],a:0},
  {t:'mc',q:'Düğmeye basıldı. LED ne olur?',code:'if (digitalRead(2) == HIGH) {\n  digitalWrite(13, HIGH);\n} else {\n  digitalWrite(13, LOW);\n}',opts:['Yanar','Söner','Yanıp söner'],a:0},
  {t:'info',h:'Analog okuma',p:'<code>analogRead(A0)</code> <b>0 ile 1023</b> arası bir sayı okur.',adim:['Işık sensörü karanlıkta küçük sayı verir.','Aydınlıkta büyük sayı verir.'],code:'int isik = analogRead(A0);\nif (isik < 300) {\n  digitalWrite(13, HIGH);\n}'},
  {t:'mc',q:'analogRead hangi aralıkta sayı verir?',opts:['0 ile 1023','0 ile 1','1 ile 10'],a:0},
  {t:'mc',q:'isik = 150. LED ne olur?',code:'if (isik < 300) {\n  digitalWrite(13, HIGH);\n} else {\n  digitalWrite(13, LOW);\n}',opts:['Yanar','Söner'],a:0,tip:'150, 300\'den küçük. LED yanar.'},
  {t:'type',q:'isik = 800 olursa LED yanar mı? (evet ya da hayır)',code:'if (isik < 300) {\n  digitalWrite(13, HIGH);\n} else {\n  digitalWrite(13, LOW);\n}',a:['hayır','hayir'],tip:'800, 300\'den küçük değil.'},
  {t:'match',q:'Eşleştir.',mono:true,pairs:[['digitalRead(2)','Düğme basılı mı?'],['analogRead(A0)','Işık ne kadar?'],['digitalWrite(13, HIGH)','LED\'i yak']]},
  {t:'fill',q:'Hava kararınca LED yansın.',code:'if (analogRead(A0) ___ 300) {\n  digitalWrite(13, HIGH);\n}',opts:['<','>','=='],a:0},
  {t:'type',boss:true,q:'analogRead en fazla kaç verebilir?',a:['1023','bin yirmi üç','binyirmiüç'],tip:'0 ile 1023 arası.'}
 ]},
 {id:'ekag',rev:2,title:'Görev: Trafik lambası',ex:[
  {t:'info',h:'Kavşak senin!',p:'Arduino ile trafik lambası yapıyoruz. Kırmızı 11., sarı 12., yeşil 13. pinde.'},
  {t:'match',q:'Rengi pinle eşleştir.',pairs:[['Kırmızı LED','11. pin'],['Sarı LED','12. pin'],['Yeşil LED','13. pin']]},
  {t:'fill',q:'Yeşil ışığı yak.',code:'digitalWrite(___, HIGH);',opts:['13','11','12'],a:0},
  {t:'order',q:'Yeşili yak, 5 saniye bekle, yeşili söndür, sarıyı yak. Sırala.',lines:true,items:['digitalWrite(13, HIGH);','delay(5000);','digitalWrite(13, LOW);','digitalWrite(12, HIGH);']},
  {t:'type',q:'Yeşil kaç saniye yanar?',code:'digitalWrite(13, HIGH);\ndelay(5000);\ndigitalWrite(13, LOW);',a:['5','beş','bes'],tip:'5000 milisaniye 5 saniyedir.'},
  {t:'mc',q:'Bu kod setup\'a mı, loop\'a mı yazılır?',opts:['loop: lamba hep dönsün','setup: bir kez yeter'],a:0},
  {t:'line',q:'Sarı ışık hiç sönmüyor. Hangi satır yanlış?',lines:['digitalWrite(12, HIGH);','delay(2000);','digitalWrite(12, HIGH);'],a:[2],tip:'Söndürmek için LOW yazılmalı.'},
  {t:'type',q:'Yeşil 5 s, sarı 2 s, kırmızı 5 s. Bir tur kaç saniye?',a:['12','on iki','oniki'],tip:'5 + 2 + 5 = 12.'},
  {t:'mc',q:'Gerçek trafik lambasında neyi geliştirebiliriz?',opts:['Araç sayısına göre süreyi değiştiren sensör eklemek','LED\'leri sökmek','Kodu silmek'],a:0},
  {t:'mc',boss:true,q:'Yaya düğmesine basılınca kırmızı yansın. Hangi kod doğru?',mono:true,opts:['if (digitalRead(2) == HIGH) {\n  digitalWrite(11, HIGH);\n}','if (digitalRead(11) == HIGH) {\n  digitalWrite(2, HIGH);\n}'],a:0,tip:'Düğme 2. pinde okunur. Kırmızı LED 11. pinde yanar.'}
 ]}
],
 kupa:[
  {t:'mc',q:'Arduino kodunda hep tekrar eden bölüm hangisi?',opts:['loop()','setup()','pinMode()','delay()'],a:0},
  {t:'mc',q:'delay(1000) kaç saniye bekletir?',opts:['1','1000','10','100'],a:0},
  {t:'mc',q:'LED\'i söndüren satır hangisi?',opts:['digitalWrite(13, LOW);','digitalWrite(13, HIGH);','analogRead(13);','delay(0);'],a:0},
  {t:'mc',q:'Işık sensörünü okuyan hangisi?',opts:['analogRead(A0)','digitalWrite(A0)','pinMode(A0)','delay(A0)'],a:0},
  {t:'mc',q:'Kodu karta neyle göndeririz?',opts:['USB kablosu','Hoparlör','Pil','Mıknatıs'],a:0},
  {t:'type',q:'delay(3000) kaç saniyedir?',a:['3','üç','uc']}
 ]};
