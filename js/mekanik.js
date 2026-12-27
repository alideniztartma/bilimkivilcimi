/* #BilimKıvılcımı · Mekanik müfredatı: 5 ünite, 15 ders
   1 Mekaniği Tanıyalım · 2 Kuvvet ve Basit Makineler · 3 Dişliler ve Hareket Aktarımı
   4 Mekanik Parçalar ve Yapılar · 5 Tasarım ve Mühendislik Uygulamaları
   temel-mekanik.js'ten (görsel yardımcıları) SONRA, egitim.js'ten ÖNCE yüklenir.
   Üniteler MEK dizisinde durur. Kupa kayıtları ünite sırasına bağlı olduğu için U'ya eski mekanik
   ünitelerinin yerlerinde eklenir: MEK[2..4] egitim.js içinde, MEK[0..1] egitim.js'in sonunda. */
'use strict';

/* ---------- Yeni görseller ---------- */
(function(){
  const st=document.createElement('style');
  st.textContent=
  '.mkSlide{animation:mkSlide 3s ease-in-out infinite}@keyframes mkSlide{0%,100%{transform:translate(0,0)}50%{transform:translate(165px,-55px)}}'+
  '.mkUp{animation:mkUp 2.6s ease-in-out infinite}@keyframes mkUp{0%,100%{transform:translateY(0)}50%{transform:translateY(-26px)}}'+
  '.mkUp2{animation:mkUp2 2.6s ease-in-out infinite}@keyframes mkUp2{0%,100%{transform:translateY(0)}50%{transform:translateY(-13px)}}'+
  '.mkPull{animation:mkPull 2.6s ease-in-out infinite}@keyframes mkPull{0%,100%{transform:translateY(0)}50%{transform:translateY(26px)}}'+
  '.mkSag{animation:mkSag 2.4s ease-in-out infinite}@keyframes mkSag{0%,100%{transform:skewX(0)}50%{transform:skewX(-14deg)}}'+
  '.mkBall{animation:mkBall 2.8s ease-in infinite}@keyframes mkBall{0%{transform:translateX(0)}80%,100%{transform:translateX(170px)}}'+
  '@media (prefers-reduced-motion:reduce){.mkSlide,.mkUp,.mkUp2,.mkPull,.mkSag,.mkBall{animation:none}}';
  document.head.appendChild(st);
})();
const mkBox=(x,y,w,h,t,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c||GK.gold}" stroke="${GK.ink}" stroke-width="2.5"/>${t?gt(x+w/2,y+h/2+5,t,{s:13}):''}`;
const mkArrowD=(x,y1,y2,c)=>`<path d="M${x} ${y1}V${y2-8}" stroke="${c||GK.terra}" stroke-width="5" stroke-linecap="round"/><path d="M${x-9} ${y2-12}L${x} ${y2}L${x+9} ${y2-12}" fill="none" stroke="${c||GK.terra}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
const mkArrowU=(x,y1,y2,c)=>`<path d="M${x} ${y1}V${y2+8}" stroke="${c||GK.terra}" stroke-width="5" stroke-linecap="round"/><path d="M${x-9} ${y2+12}L${x} ${y2}L${x+9} ${y2+12}" fill="none" stroke="${c||GK.terra}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;

Object.assign(FIG,{
 /* Hareket ve denge: yuvarlanan top ve dengede kalem */
 mkHareket:`<svg viewBox="0 0 360 180">
  ${gt(95,24,'Hareket',{s:14,c:GK.terra})}${gt(275,24,'Denge',{s:14,c:GK.olive})}
  <path d="M10 140H190" stroke="${GK.line}" stroke-width="4" stroke-linecap="round"/>
  <g class="mkBall"><circle cx="20" cy="124" r="15" fill="${GK.ember}" stroke="${GK.ink}" stroke-width="2.5"/><path d="M8 124H32M20 112V136" stroke="${GK.ink}" stroke-width="1.5"/></g>
  ${gt(95,164,'Yeri değişiyor',{s:12})}
  <path d="M215 140H350" stroke="${GK.line}" stroke-width="4" stroke-linecap="round"/>
  <path d="M262 140L288 140L275 112Z" fill="${GK.rust}" stroke="${GK.ink}" stroke-width="2" stroke-linejoin="round"/>
  <rect x="215" y="102" width="120" height="10" rx="4" fill="${GK.gold}" stroke="${GK.ink}" stroke-width="2"/>
  ${mkBox(220,76,30,26,'',GK.blue)}${mkBox(300,76,30,26,'',GK.blue)}
  ${gt(282,164,'Eşit ağırlık: dengede',{s:12})}</svg>`,

 /* Kaldıraç: destek noktası, kuvvet kolu, yük kolu */
 mkKaldirac:`<svg viewBox="0 0 360 200">
  <path d="M10 164H350" stroke="${GK.line}" stroke-width="4" stroke-linecap="round"/>
  <g class="tmTilt" style="transform-origin:120px 128px;animation-duration:3.6s">
   <rect x="30" y="122" width="300" height="11" rx="4" fill="${GK.gold}" stroke="${GK.ink}" stroke-width="2"/>
   ${mkBox(34,82,52,40,'Yük',GK.steel)}
   ${mkArrowD(312,64,118)}</g>
  <path d="M100 164L140 164L120 132Z" fill="${GK.rust}" stroke="${GK.ink}" stroke-width="2" stroke-linejoin="round"/><circle cx="120" cy="130" r="5" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="2"/>
  ${gt(312,52,'Kuvvet',{s:13,c:GK.terra})}
  <path d="M38 180H118M122 180H326" stroke="${GK.ink}" stroke-width="2"/><path d="M38 174V186M118 174V186M122 174V186M326 174V186" stroke="${GK.ink}" stroke-width="2"/>
  ${gt(78,197,'Yük kolu',{s:12,c:GK.olive})}${gt(224,197,'Kuvvet kolu (uzun)',{s:12,c:GK.terra})}
  ${gt(120,30,'Destek noktası',{s:12})}${tmLine(120,36,120,124)}</svg>`,

 /* Sabit ve hareketli makara */
 mkMakara:`<svg viewBox="0 0 360 224">
  <path d="M20 34H340" stroke="${GK.ink}" stroke-width="6" stroke-linecap="round"/>
  ${gt(90,22,'Sabit makara',{s:13,c:GK.terra})}${gt(270,22,'Hareketli makara',{s:13,c:GK.olive})}
  <path d="M90 34V60" stroke="${GK.ink}" stroke-width="3"/>
  ${tmPulley(90,78,20,2.4)}
  <path d="M70 78V124" stroke="${GK.ink}" stroke-width="2.5"/>
  <g class="mkUp"><path d="M70 124V140" stroke="${GK.ink}" stroke-width="2.5"/>${mkBox(52,140,36,32,'',GK.steel)}</g>
  <g class="mkPull"><path d="M110 78V150" stroke="${GK.ink}" stroke-width="2.5"/>${mkArrowD(110,150,178)}</g>
  ${gt(90,214,'Yönü değiştirir',{s:11})}
  <path d="M236 34V120" stroke="${GK.ink}" stroke-width="2.5"/>
  <g class="mkUp2">${tmPulley(270,120,34,2.4)}<path d="M270 154V160" stroke="${GK.ink}" stroke-width="3"/>${mkBox(250,160,40,32,'',GK.steel)}</g>
  <path d="M304 120V68" stroke="${GK.ink}" stroke-width="2.5"/>${mkArrowU(304,70,44)}
  ${gt(270,214,'Kuvvet yarıya iner',{s:11})}</svg>`,

 /* Eğik düzlem: rampada kutu yukarı kayar */
 mkEgik:`<svg viewBox="0 0 360 190">
  ${gt(180,22,'Uzun yol, az kuvvet',{s:13})}
  <path d="M30 160H330V60Z" fill="${GK.sand}" stroke="${GK.ink}" stroke-width="3" stroke-linejoin="round"/>
  <g class="mkSlide"><g transform="translate(90 140) rotate(-18.43)">${mkBox(0,-30,40,30,'',GK.gold)}</g></g>
  <path d="M330 160V60" stroke="${GK.terra}" stroke-width="3" stroke-dasharray="6 5"/>
  ${gt(330,50,'Yükseklik',{s:11,c:GK.terra})}
  ${gt(150,182,'Rampa: kutuyu dik kaldırmaktan kolay',{s:12,c:'#6B604A'})}</svg>`,

 /* Çıkrık: kuyu kovası */
 mkCikrik:`<svg viewBox="0 0 360 200">
  <rect x="96" y="54" width="12" height="110" fill="${GK.rust}" stroke="${GK.ink}" stroke-width="2"/><rect x="252" y="54" width="12" height="110" fill="${GK.rust}" stroke="${GK.ink}" stroke-width="2"/>
  <rect x="104" y="64" width="152" height="18" rx="8" fill="${GK.gold}" stroke="${GK.ink}" stroke-width="2"/>
  <g class="gspin" style="transform-origin:290px 73px;animation-duration:3s"><path d="M290 73L290 33M290 33L318 33" stroke="${GK.ink}" stroke-width="6" stroke-linecap="round"/></g>
  <path d="M256 73H290" stroke="${GK.ink}" stroke-width="5"/>
  <rect x="80" y="160" width="200" height="30" rx="4" fill="${GK.steel}" stroke="${GK.ink}" stroke-width="2"/>
  <g class="mkUp"><path d="M180 82V124" stroke="${GK.ink}" stroke-width="2.5"/><path d="M164 124H196L192 156H168Z" fill="${GK.blue}" stroke="${GK.ink}" stroke-width="2"/></g>
  ${gt(318,22,'Kol (büyük daire)',{s:11,a:'end',c:GK.terra})}${gt(180,52,'Silindir (küçük daire)',{s:11})}
  ${gt(40,120,'Kuyu',{s:12})}</svg>`,

 /* Ara dişli: üç dişli */
 mkAraDisli:`<svg viewBox="0 0 360 180">
  ${gGear(80,86,34,10,GK.ember,'gspin',2.4)}${gGear(150,86,34,10,GK.gold,'gspinr',2.4)}${gGear(220,86,34,10,GK.olive,'gspin',2.4)}
  ${gt(80,140,'Saat yönü',{s:11})}${gt(150,140,'Ara dişli',{s:11,c:GK.terra})}${gt(220,140,'Yine saat yönü',{s:11})}
  ${gt(310,82,'1 → 3',{s:15,c:GK.terra})}${gt(310,100,'aynı yön',{s:11})}
  ${gt(180,170,'Araya bir dişli girince yön eskisi gibi olur',{s:11,c:'#6B604A'})}</svg>`,

 /* Düz ve çapraz kayış */
 mkKayis:`<svg viewBox="0 0 360 180">
  ${gt(90,22,'Düz kayış',{s:13,c:GK.olive})}${gt(270,22,'Çapraz kayış',{s:13,c:GK.terra})}
  <path d="${tmBelt(50,90,26,130,26)}" fill="none" stroke="${GK.ink}" stroke-width="5"/>
  ${tmPulley(50,90,22,2.4)}${tmPulley(130,90,22,2.4)}
  ${gt(90,148,'Aynı yöne döner',{s:11})}
  <path d="M230 64L310 116M230 116L310 64" stroke="${GK.ink}" stroke-width="5"/>
  <path d="M230 64A26 26 0 0 0 230 116M310 64A26 26 0 0 1 310 116" fill="none" stroke="${GK.ink}" stroke-width="5"/>
  ${tmPulley(230,90,22,2.4)}<g class="gspinr" style="transform-origin:310px 90px;animation-duration:2.4s"><circle cx="310" cy="90" r="22" fill="${GK.sand}" stroke="${GK.ink}" stroke-width="3"/><path d="M294 90H326M310 74V106" stroke="${GK.ink}" stroke-width="2"/><circle cx="310" cy="90" r="5" fill="${GK.ember}" stroke="${GK.ink}" stroke-width="2"/></g>
  ${gt(270,148,'Ters yöne döner',{s:11})}</svg>`,

 /* Mil ve rulman */
 mkRulman:`<svg viewBox="0 0 360 190">
  ${gt(90,24,'Rulman (içi)',{s:13,c:GK.terra})}
  <circle cx="90" cy="100" r="62" fill="${GK.steel}" stroke="${GK.ink}" stroke-width="3"/>
  <circle cx="90" cy="100" r="30" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="3"/>
  <g class="gspin" style="transform-origin:90px 100px;animation-duration:5s">${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `<circle cx="${(90+Math.cos(a)*46).toFixed(1)}" cy="${(100+Math.sin(a)*46).toFixed(1)}" r="11" fill="${GK.gold}" stroke="${GK.ink}" stroke-width="2"/>`}).join('')}</g>
  <circle cx="90" cy="100" r="14" fill="${GK.steelD}" stroke="${GK.ink}" stroke-width="2"/>
  ${gt(90,180,'Bilyeler yuvarlanır',{s:11})}
  ${gt(270,24,'Mil',{s:13,c:GK.terra})}
  <rect x="190" y="90" width="160" height="20" rx="4" fill="${GK.steel}" stroke="${GK.ink}" stroke-width="2"/>
  <rect x="214" y="72" width="22" height="56" rx="4" fill="${GK.olive}" stroke="${GK.ink}" stroke-width="2"/><rect x="304" y="72" width="22" height="56" rx="4" fill="${GK.olive}" stroke="${GK.ink}" stroke-width="2"/>
  ${gGear(270,100,26,9,GK.ember,'gspin',2)}
  ${gt(225,150,'Rulman',{s:11})}${gt(315,150,'Rulman',{s:11})}${gt(270,176,'Mil, dönmeyi taşıyan çubuktur',{s:11,c:'#6B604A'})}</svg>`,

 /* Üçgen sağlamdır: kare yamulur */
 mkUcgen:`<svg viewBox="0 0 360 190">
  ${gt(95,24,'Kare',{s:14})}${gt(265,24,'Üçgen',{s:14,c:GK.olive})}
  <g class="mkSag" style="transform-origin:95px 150px"><path d="M45 150V60H145V150Z" fill="none" stroke="${GK.steelD}" stroke-width="9" stroke-linejoin="round"/></g>
  ${mkArrowD(95,36,58)}
  <path d="M30 150H160" stroke="${GK.line}" stroke-width="4"/>
  ${gt(95,176,'Bastırınca yamulur',{s:12,c:GK.red})}
  <path d="M215 150L265 60L315 150Z" fill="none" stroke="${GK.olive}" stroke-width="9" stroke-linejoin="round"/>
  ${mkArrowD(265,36,56)}
  <path d="M200 150H330" stroke="${GK.line}" stroke-width="4"/>
  ${gt(265,176,'Şeklini korur',{s:12,c:GK.green})}</svg>`,

 /* Mühendislik tasarım döngüsü */
 mkDongu:`<svg viewBox="0 0 360 230">
  <circle cx="180" cy="118" r="80" fill="none" stroke="${GK.line}" stroke-width="5" stroke-dasharray="10 8"/>
  <g class="gspin" style="transform-origin:180px 118px;animation-duration:12s"><circle cx="180" cy="38" r="7" fill="${GK.ember}"/></g>
  ${[['1 Problemi belirle',180,30,GK.terra],['2 Fikir ve çizim',294,92,GK.ember],['3 Prototip yap',262,206,GK.olive],['4 Test et',98,206,GK.blue],['5 Geliştir',66,92,GK.rust]].map(([t,x,y,c])=>`<rect x="${x-58}" y="${y-16}" width="116" height="30" rx="15" fill="${GK.cream}" stroke="${c}" stroke-width="3"/>${gt(x,y+4,t,{s:11,c})}`).join('')}
  ${gt(180,114,'Mühendis',{s:13})}${gt(180,132,'döngüsü',{s:13})}</svg>`
});

/* ---------- Tahmin figürleri (önce / sonra) ---------- */
const mkPul=(cx,cy,r,cls,dur)=>`<g class="${cls||''}" style="transform-origin:${cx}px ${cy}px;${dur?`animation-duration:${dur}s`:''}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${GK.sand}" stroke="${GK.ink}" stroke-width="3"/><path d="M${cx-r+5} ${cy}H${cx+r-5}M${cx} ${cy-r+5}V${cy+r-5}" stroke="${GK.ink}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="5" fill="${GK.ember}" stroke="${GK.ink}" stroke-width="2"/></g>`;
const mkArrowL=(x1,x2,y,w)=>`<path d="M${x1} ${y}H${x2+8}" stroke="${GK.terra}" stroke-width="${w||5}" stroke-linecap="round"/><path d="M${x2+12} ${y-9}L${x2} ${y}L${x2+12} ${y+9}Z" fill="${GK.terra}"/>`;
const mkSee=(m1,l1,m2,l2,etiket)=>{const u=16,rot=Math.max(-12,Math.min(12,(m2*l2-m1*l1)*1.2));
 const bx=(m,l,sg,c)=>{const s=18+m*8,x=180+sg*l*u;return `<rect x="${x-s/2}" y="${140-s}" width="${s}" height="${s}" rx="4" fill="${c}" stroke="${GK.ink}" stroke-width="2.5"/>${gt(x,140-s/2+4,m>1?'Ağır':'Hafif',{s:m>1?11:9})}${sg>0?gt(x,168,l>4?'uzak':'yakın',{s:12,c:'#6B604A'}):''}`};
 return `<svg viewBox="0 0 360 210"><path d="M20 196H340" stroke="${GK.line}" stroke-width="4" stroke-linecap="round"/><g transform="rotate(${rot} 180 145)"><rect x="30" y="140" width="300" height="10" rx="4" fill="${GK.gold}" stroke="${GK.ink}" stroke-width="2"/>${bx(m1,l1,-1,GK.steel)}${bx(m2,l2,1,GK.blue)}</g><path d="M158 196L202 196L180 150Z" fill="${GK.rust}" stroke="${GK.ink}" stroke-width="2" stroke-linejoin="round"/>${gt(180,30,etiket,{s:14,c:GK.terra})}</svg>`};
const mkDevril=dus=>`<svg viewBox="0 0 360 240">${gt(180,22,dus?'Dar ve uzun robot devrildi':'Zemin yavaşça eğiliyor',{s:14,c:GK.terra})}
 <g transform="rotate(22 180 140)"><rect x="30" y="140" width="300" height="12" rx="4" fill="${GK.sand}" stroke="${GK.ink}" stroke-width="2.5"/>
 <g ${dus?'transform="rotate(80 74 140)"':''}><rect x="50" y="70" width="24" height="70" rx="4" fill="${GK.rust}" stroke="${GK.ink}" stroke-width="2.5"/><circle cx="62" cy="86" r="5" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="1.5"/></g>
 <rect x="200" y="110" width="80" height="30" rx="4" fill="${GK.olive}" stroke="${GK.ink}" stroke-width="2.5"/><circle cx="240" cy="124" r="5" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="1.5"/></g>
 ${gt(70,230,'Dar ve uzun',{s:12})}${gt(250,230,'Geniş ve alçak',{s:12})}</svg>`;
const mkItme=son=>{const bx=son?292:76,kx=son?116:76;return `<svg viewBox="0 0 360 200">${gt(180,22,'Aynı güçle itiyoruz',{s:14,c:GK.terra})}
 <path d="M10 84H350M10 164H350" stroke="${GK.line}" stroke-width="4" stroke-linecap="round"/>
 <circle cx="${bx}" cy="66" r="18" fill="${GK.ember}" stroke="${GK.ink}" stroke-width="2.5"/><path d="M${bx-18} 66H${bx+18}M${bx} 48V84" stroke="${GK.ink}" stroke-width="1.5"/>
 ${mkBox(kx-18,128,36,36,'',GK.gold)}
 ${son?'':tmArrow(8,44,66)+tmArrow(8,44,146)}
 ${gt(330,50,'Top',{s:12,a:'end'})}${gt(330,130,'Küp',{s:12,a:'end'})}
 ${son?gt(bx-10,108,'Çok uzağa gitti',{s:12,c:GK.green})+gt(kx+20,192,'Çabuk durdu',{s:12,c:GK.red}):''}</svg>`};
const mkKutuEsit=son=>`<svg viewBox="0 0 360 200">${gt(180,30,son?'Kutu kıpırdamadı!':'İki robot eşit güçle itiyor',{s:14,c:GK.terra})}
 <path d="M10 150H350" stroke="${GK.line}" stroke-width="4" stroke-linecap="round"/>
 ${mkBox(150,100,60,50,'Kutu',GK.gold)}${tmArrow(50,146,125)}${mkArrowL(310,214,125)}
 ${son?gt(180,182,'İki taraf da eşit güçte: kutu yerinde',{s:12,c:GK.green}):''}</svg>`;
const mkKutuAyni=son=>{const x=son?210:150;return `<svg viewBox="0 0 360 200">${gt(180,30,son?'Toplam kuvvet: 30 + 20 = 50 N':'İki robot aynı yönde itiyor',{s:14,c:GK.terra})}
 <path d="M10 150H350" stroke="${GK.line}" stroke-width="4" stroke-linecap="round"/>
 ${mkBox(x,100,60,50,'Kutu',GK.gold)}${tmArrow(x-110,x-4,112)}${tmArrow(x-90,x-4,138)}
 ${gt(x-60,100,'30 N',{s:13})}${gt(x-60,166,'20 N',{s:13})}${son?gt(180,190,'Kuvvetler toplandı: kutu kolayca kaydı',{s:12,c:GK.green}):''}</svg>`};
const mkHMak=son=>`<svg viewBox="0 0 360 240"><path d="M30 28H330" stroke="${GK.ink}" stroke-width="6" stroke-linecap="round"/>
 <path d="M140 28V120" stroke="${GK.ink}" stroke-width="2.5"/><path d="M220 120V60" stroke="${GK.ink}" stroke-width="2.5"/>
 ${tmPulley(180,120,40,2.4)}<path d="M180 120V172" stroke="${GK.ink}" stroke-width="3"/>${mkBox(148,172,64,42,'Yük',GK.steel)}
 ${mkArrowU(220,90,48)}${gt(236,70,son?'Yarı güç yeter':'Ne kadar güç?',{s:14,a:'start',c:GK.terra})}
 ${gt(70,100,'Hareketli',{s:12,a:'start'})}${gt(70,116,'makara',{s:12,a:'start'})}
 ${son?gt(180,232,'Yükü iki ip paylaştı',{s:12,c:GK.green}):''}</svg>`;
const mkRampaIki=son=>`<svg viewBox="0 0 360 220">${gt(180,24,'Kutuyu aynı yüksekliğe çıkaracağız',{s:13,c:GK.terra})}
 <path d="M20 170H120V70Z" fill="${GK.sand}" stroke="${GK.ink}" stroke-width="3" stroke-linejoin="round"/><path d="M180 170H340V70Z" fill="${GK.sand}" stroke="${GK.ink}" stroke-width="3" stroke-linejoin="round"/>
 <g transform="translate(30 160) rotate(-45)">${mkBox(0,-26,26,26,'',GK.gold)}</g><g transform="translate(192 162.6) rotate(-32)">${mkBox(0,-26,26,26,'',GK.gold)}</g>
 ${gt(70,192,'Kısa ve dik',{s:12})}${gt(260,192,'Uzun ve yatık',{s:12})}
 ${son?gt(70,210,'Çok kuvvet',{s:12,c:GK.red})+gt(260,210,'Az kuvvet, uzun yol',{s:12,c:GK.green}):''}</svg>`;
const mkDisliOran=son=>`<svg viewBox="0 0 360 210">
 ${gGear(70,110,24,12,GK.ember,son?'gspin':'',son?1:0)}${gGear(162,110,72,36,GK.olive,son?'gspinr':'',son?3:0)}
 ${gt(300,70,'Motor dişlisi',{s:12})}${gt(300,88,'12 diş',{s:13,c:GK.terra,w:700})}${gt(300,128,'Tekerlek dişlisi',{s:12})}${gt(300,146,'36 diş',{s:13,c:GK.olive,w:700})}
 ${gt(300,184,son?'Oran 3':'Nasıl döner?',{s:14,c:GK.terra})}</svg>`;
const mkDisli4=son=>{const xs=[50,122,194,266],cl=['gspin','gspinr','gspin','gspinr'],cs=[GK.ember,GK.gold,GK.olive,GK.blue];
 return `<svg viewBox="0 0 360 180">${xs.map((x,i)=>gGear(x,90,36,14,cs[i],son?cl[i]:'',son?3:0)).join('')}
 ${xs.map((x,i)=>gt(x,30,String(i+1)+'. dişli',{s:12})).join('')}
 ${xs.map((x,i)=>gt(x,150,son?(i%2?'Ters yön':'Saat yönü'):(i===0?'Saat yönü':i===3?'?':''),{s:10,c:i===3&&!son?GK.red:i%2?GK.terra:GK.olive})).join('')}</svg>`};
const mkKayisC=son=>`<svg viewBox="0 0 360 180">${gt(180,24,'Çapraz takılı kayış',{s:14,c:GK.terra})}
 <path d="M140 64L220 116M140 116L220 64" stroke="${GK.ink}" stroke-width="5"/><path d="M140 64A26 26 0 0 0 140 116M220 64A26 26 0 0 1 220 116" fill="none" stroke="${GK.ink}" stroke-width="5"/>
 ${mkPul(140,90,22,son?'gspin':'',son?2.4:0)}${mkPul(220,90,22,son?'gspinr':'',son?2.4:0)}
 ${gt(140,146,'Saat yönü',{s:12,c:GK.olive})}${gt(220,146,son?'Ters yön':'?',{s:son?12:16,c:son?GK.terra:GK.red})}</svg>`;
const mkKutuBoru=boru=>`<svg viewBox="0 0 360 200">${gt(180,28,boru?'Altında yuvarlak borular var':'Ağır kutuyu sürüklüyoruz',{s:14,c:GK.terra})}
 <path d="M10 160H350" stroke="${GK.line}" stroke-width="4" stroke-linecap="round"/>
 ${boru?[1,2,3].map(i=>`<circle cx="${130+i*40}" cy="150" r="10" fill="${GK.steel}" stroke="${GK.ink}" stroke-width="2.5"/>`).join('')+mkBox(140,92,80,48,'Kutu',GK.gold)+tmArrow(60,134,116):mkBox(140,110,80,50,'Kutu',GK.gold)+tmArrow(30,134,136)}
 ${boru?gt(180,190,'Kayma yok, yuvarlanır: sürtünme az',{s:12,c:GK.green}):gt(180,190,'Yerde sürtünüyor',{s:12,c:GK.red})}</svg>`;
const mkCivata=son=>{const nx=son?76:226;return `<svg viewBox="0 0 360 190">${gt(180,28,son?'Somun ilerledi: SIKILDI':'Somunu saat yönünde çeviriyoruz',{s:14,c:son?GK.green:GK.terra})}
 <rect x="30" y="64" width="28" height="76" rx="6" fill="${GK.steelD}" stroke="${GK.ink}" stroke-width="2"/>
 <rect x="58" y="86" width="250" height="32" fill="${GK.steel}" stroke="${GK.steelD}" stroke-width="2"/>${Array.from({length:20},(_,i)=>`<path d="M${66+i*12} 86l8 32" stroke="${GK.steelD}" stroke-width="2"/>`).join('')}
 <rect x="${nx}" y="68" width="38" height="68" rx="7" fill="${GK.gold}" stroke="${GK.ink}" stroke-width="2.5"/><path d="M${nx+10} 70V134M${nx+28} 70V134" stroke="${GK.ink}" stroke-width="1.5"/>
 ${gt(10,166,'Cıvata başı',{s:11,a:'start'})}${gt(nx+19,180,'Somun',{s:12,c:GK.terra})}</svg>`};
const mkKare=c=>`<svg viewBox="0 0 360 200">${gt(180,28,c?'Çapraz çubuk: iki üçgen oldu':'Kare çerçeveye yandan itiyoruz',{s:14,c:GK.terra})}
 <path d="M130 70V170H230V70Z" fill="none" stroke="${GK.steelD}" stroke-width="9" stroke-linejoin="round"/>
 ${c?`<path d="M130 170L230 70" stroke="${GK.olive}" stroke-width="9" stroke-linecap="round"/>`:''}
 <path d="M90 170H270" stroke="${GK.line}" stroke-width="4"/>${tmArrow(40,124,70)}
 ${c?gt(180,192,'Şeklini korur',{s:12,c:GK.green}):''}</svg>`;
const mkProto=son=>`<svg viewBox="0 0 360 210">${gt(180,24,'İlk deneme hangisi olsun?',{s:14,c:GK.terra})}
 <rect x="24" y="44" width="148" height="100" rx="12" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="2.5"/><rect x="188" y="44" width="148" height="100" rx="12" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="2.5"/>
 ${mkBox(66,62,64,36,'',GK.sand)}${mkBox(230,62,64,36,'',GK.steel)}
 ${gt(98,118,'Karton prototip',{s:12})}${gt(98,134,'Ucuz, hızlı',{s:11,c:GK.green})}${gt(262,118,'Metal robot',{s:12})}${gt(262,134,'Pahalı, uzun sürer',{s:11,c:GK.red})}
 ${son?gt(180,176,'Hata kartonda bulundu,',{s:13,c:GK.green})+gt(180,194,'metal parça boşa gitmedi',{s:13,c:GK.green}):''}</svg>`;
const mkVinc=son=>`<svg viewBox="0 0 360 230">${gt(180,22,son?'Yavaş döner, güçlü kaldırır':'Motor küçük dişliyi çeviriyor',{s:14,c:GK.terra})}
 <rect x="10" y="84" width="46" height="40" rx="6" fill="${GK.steelD}" stroke="${GK.ink}" stroke-width="2"/>${gt(33,108,'Motor',{s:11,c:GK.cream})}
 <path d="M56 104H92" stroke="${GK.ink}" stroke-width="5"/>
 ${gGear(110,104,20,10,GK.ember,son?'gspin':'',son?1.5:0)}${gGear(170,104,40,20,GK.olive,son?'gspinr':'',son?3:0)}
 <path d="M170 104H240" stroke="${GK.ink}" stroke-width="5"/>
 ${mkPul(256,104,18,son?'gspinr':'',son?3:0)}
 <path d="M274 104V150" stroke="${GK.ink}" stroke-width="2.5"/>${mkBox(250,150,48,40,'Yük',GK.steel)}
 ${gt(110,160,'Küçük dişli',{s:11})}${gt(170,176,'Büyük dişli',{s:11,c:GK.olive})}${gt(256,76,'Çıkrık',{s:11})}</svg>`;
const mkDegisim=son=>`<svg viewBox="0 0 360 210">${gt(180,22,'Takım üç şeyi birden değiştirdi',{s:14,c:GK.terra})}
 ${[['Yeni motor',30,GK.blue],['Yeni dişli',130,GK.olive],['Yeni tekerlek',230,GK.ember]].map(([t,x,c])=>`<rect x="${x}" y="44" width="100" height="40" rx="10" fill="${c}"/>${gt(x+50,69,t,{s:12,c:GK.cream})}<path d="M${x+50} 86V112" stroke="${GK.ink}" stroke-width="3"/>`).join('')}
 <path d="M80 112H280" stroke="${GK.ink}" stroke-width="3"/><path d="M180 112V128" stroke="${GK.ink}" stroke-width="3"/>
 <rect x="110" y="128" width="140" height="40" rx="10" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="2.5"/>${gt(180,153,'Robot hızlandı!',{s:13})}
 ${gt(180,192,son?'Hangisi işe yaradı? Bilemeyiz!':'Hangisi işe yaradı?',{s:13,c:son?GK.red:GK.terra})}</svg>`;
Object.assign(FIG,{
 mkTahtA:mkSee(2,4,1,4,'Sol taraf ağır basıyor'),mkTahtB:mkSee(2,4,1,8,'Dengede!'),
 mkDevril:mkDevril(0),mkDevrilS:mkDevril(1),mkItme:mkItme(0),mkItmeS:mkItme(1),
 mkKutuEsit:mkKutuEsit(0),mkKutuEsitS:mkKutuEsit(1),mkKutuAyni:mkKutuAyni(0),mkKutuAyniS:mkKutuAyni(1),
 mkHMak:mkHMak(0),mkHMakS:mkHMak(1),mkRampaIki:mkRampaIki(0),mkRampaIkiS:mkRampaIki(1),
 mkDisliOran:mkDisliOran(0),mkDisliOranS:mkDisliOran(1),mkDisli4:mkDisli4(0),mkDisli4S:mkDisli4(1),
 mkKayisC:mkKayisC(0),mkKayisCS:mkKayisC(1),mkKutuKayma:mkKutuBoru(0),mkKutuBoru:mkKutuBoru(1),
 mkCivata:mkCivata(0),mkCivataS:mkCivata(1),mkKare:mkKare(0),mkKareC:mkKare(1),
 mkProto:mkProto(0),mkProtoS:mkProto(1),mkVinc:mkVinc(0),mkVincS:mkVinc(1),mkDegisim:mkDegisim(0),mkDegisimS:mkDegisim(1)
});
/* ---------- Üniteler ---------- */
const MEK=[
/* ===== 1. ÜNİTE ===== */
{id:'mk1',field:'mekanik',icon:'bulb',ord:5.1,title:'Mekaniği Tanıyalım',desc:'Mekanik nedir?',badge:'Mekanik Kaşifi',
 guide:[{h:'Mekanik nedir?',p:'Mekanik, hareketi ve cisimlere uygulanan kuvvetleri anlatır.'},
        {h:'Her yerde',p:'Kapı kolu, bisiklet, oyuncak araba ve robotlar mekanikle çalışır.'},
        {h:'Bu ünitede',p:'Kuvveti, hareketi ve dengeyi öğreneceksin.'}],
 gloss:[
  ['Mekanik','Hareketi ve kuvvetleri inceleyen bilim.'],
  ['Kuvvet','İtme ya da çekme.','Kapıyı itmek bir kuvvettir.'],
  ['Hareket','Bir cismin yerinin değişmesi.'],
  ['Hız','Ne kadar çabuk gidildiği.','Tavşan hızlı, kaplumbağa yavaş'],
  ['Denge','İtmeler, çekmeler ve döndürmeler birbirini dengelerse duran cisim yerinde kalır.']],
 lessons:[
 {id:'mk01',rev:3,title:'Mekanik Nedir?',desc:'Mekanik ne demek, nerede var?'},
 {id:'mk02',rev:3,lab:'atis',title:'Kuvvet Nedir?',desc:'İtmek ve çekmek.'},
 {id:'mk03',rev:3,lab:'kaldirac',title:'Hareket ve Denge',desc:'Hızlı, yavaş ve dengede.'},
 {id:'mkg1',rev:3,title:'Görev: Oyun parkı',desc:'Parktaki her şey mekanik!'}
]},
/* ===== 2. ÜNİTE ===== */
{id:'mk2',field:'mekanik',icon:'lever',ord:5.2,title:'Kuvvet ve Basit Makineler',desc:'Kuvveti nasıl daha iyi kullanırız?',badge:'Kuvvet Ustası',
 guide:[{h:'Basit makineler',p:'Bazı basit makineler kuvvetin yönünü değiştirir, bazıları daha az kuvvetle yük kaldırmamıza yardım eder.'},
        {h:'Bedava kazanç yok',p:'Sürtünmeyi saymazsak kuvvet azalınca çekilen yol uzar.'},
        {h:'Bu ünitede',p:'Kaldıraç, makara, eğik düzlem, çıkrık ve vidayı öğreneceksin.'}],
 gloss:[
  ['Kaldıraç','Bir noktada dönen çubuk.','Tahterevalli, makas, el arabası'],
  ['Destek noktası','Kaldıracın döndüğü nokta.'],
  ['Kuvvet kolu','Kuvvet ile destek noktası arasındaki uzaklık.'],
  ['Yük kolu','Yük ile destek noktası arasındaki uzaklık.'],
  ['Makara','Üzerinden ip geçen, dönen tekerlek.','Bayrak direği'],
  ['Eğik düzlem','Yükü yukarı çıkarmak için rampa.'],
  ['Çıkrık','Büyük bir kolu küçük bir silindire bağlayan makine.','Kuyu çıkrığı']],
 lessons:[
 {id:'mk04',rev:3,lab:'kaldirac',title:'Kaldıraçlar',desc:'Tahterevalli gibi çubuklar.'},
 {id:'mk05',rev:3,title:'Makaralar',desc:'İple yük kaldıran tekerlek.'},
 {id:'mk06',rev:3,title:'Rampa ve Çıkrık',desc:'Rampa, çıkrık ve vida.'},
 {id:'mkg2',rev:3,title:'Görev: Taşınma günü',desc:'Ağır eşyaları kolayca taşı.'}
]},
/* ===== 3. ÜNİTE ===== */
{id:'mk3',field:'mekanik',icon:'gear',title:'Dişliler ve Hareket Aktarımı',desc:'Hareket bir parçadan ötekine nasıl geçer?',badge:'Dişli Ustası',
 guide:[{h:'Hareketi aktarmak',p:'Dişli, kayış ve zincir hareketi bir parçadan ötekine taşır.'},
        {h:'Dişli oranı',p:'Oran = çevrilen dişlinin dişi ÷ çeviren dişlinin dişi. 20 diş 40 dişi çevirirse oran 2 olur: 40 ÷ 20. Hız yarıya iner, ideal durumda tork iki katına çıkar; güç artmaz.'},
        {h:'Her yerde',p:'Robotlarda, bisikletlerde ve saatlerde bu sistemler var.'}],
 gloss:[
  ['Dişli','Kenarında dişler olan çark.'],
  ['Ara dişli','İki dişlinin arasına konup yönü düzelten dişli.'],
  ['Dişli oranı','Çevrilen dişlinin dişi ÷ çeviren dişlinin dişi.','36 ÷ 12 = 3'],
  ['Tork','Döndürme etkisi. Dişli oranı büyürse hız azalır, ideal durumda tork artar.'],
  ['Kasnak','Üzerinden kayış geçen tekerlek.'],
  ['Kayış','İki kasnağı bağlayan esnek bant.'],
  ['Zincir','Dişlileri bağlayan, kaymayan halkalı bağlantı.','Bisiklet zinciri']],
 lessons:[
 {id:'mk07',rev:2,title:'Dişlileri Tanıyalım',desc:'Dişli nedir, nasıl döner?'},
 {id:'mk08',rev:2,title:'Dişli Oranı',desc:'Büyük ve küçük dişli: hız ve tork.'},
 {id:'mk09',rev:2,title:'Kayış, Kasnak ve Zincir Sistemleri',desc:'Hareketi uzağa taşımak.'},
 {id:'mkg3',rev:2,title:'Görev: Saat ustası',desc:'Bozuk saati dişlilerle onar.'}
]},
/* ===== 4. ÜNİTE ===== */
{id:'mk4',field:'mekanik',icon:'tools',title:'Mekanik Parçalar ve Yapılar',desc:'Bir makine hangi parçalardan oluşur?',badge:'Yapı Ustası',
 guide:[{h:'Hareket etmeyen parçalar da var',p:'Makinede mil, rulman, cıvata ve iskelet de vardır.'},
        {h:'Doğru parça',p:'Doğru parça seçilirse makine sorunsuz çalışır.'},
        {h:'Üçgen sağlamdır',p:'Üçgen bastırınca yamulmaz. Köprüler ve vinçler bu yüzden üçgenlidir.'}],
 gloss:[
  ['Mil','Dişli ya da tekerleği taşıyan, dönen çubuk.'],
  ['Rulman','İçinde bilyeler olan, milin kolay dönmesini sağlayan parça.'],
  ['Sürtünme','Sürtünen yüzeylerin hareketi zorlaştırması.'],
  ['Cıvata','Somunla birlikte kullanılan dişli çubuk.'],
  ['Somun','Cıvataya takılıp sıkılan, ortası delik parça.'],
  ['Rondela','Cıvata ile parça arasına konan ince pul.'],
  ['Kafes yapı','Üçgenlerden yapılan sağlam ve hafif yapı.','Elektrik direği, vinç kolu']],
 lessons:[
 {id:'mk10',rev:2,title:'Miller ve Rulmanlar',desc:'Mil, sürtünme ve rulman.'},
 {id:'mk11',rev:2,title:'Bağlantı Elemanları',desc:'Vida, somun, cıvata ve bağlantılar.'},
 {id:'mk12',rev:2,title:'Mekanik Yapılar ve Dayanıklılık',desc:'İskelet, yük ve sağlamlık.'},
 {id:'mkg4',rev:2,title:'Görev: Köprü kuruyoruz',desc:'Sağlam ve hafif bir köprü yap.'}
]},
/* ===== 5. ÜNİTE ===== */
{id:'mk5',field:'mekanik',icon:'pen',title:'Tasarım ve Mühendislik Uygulamaları',desc:'Öğrendiklerimizi nasıl kullanırız?',badge:'Genç Mühendis',
 guide:[{h:'Mühendis gibi',p:'Mühendis önce sorunu anlar. Sonra çizer, dener ve geliştirir.'},
        {h:'Hepsi bir arada',p:'Bu ünitede öğrendiklerinle kendi makineni tasarlarsın.'},
        {h:'Hata öğretir',p:'İlk deneme nadiren mükemmel olur. Test et, hatayı bul, yeniden dene.'}],
 gloss:[
  ['Tasarım','Bir sorunu çözmek için yapılan plan ve çizim.'],
  ['Taslak','Fikri anlatan hızlı çizim.'],
  ['Prototip','Fikri denemek için yapılan ucuz ilk model.','Kartondan bir kol modeli'],
  ['Test','Tasarımın işi yapıp yapmadığını denemek.'],
  ['Mühendislik döngüsü','Belirle, çiz, yap, test et, geliştir. Sonra yeniden.']],
 lessons:[
 {id:'mk13',rev:2,title:'Mekanik Tasarıma Giriş',desc:'Sorunu belirle, çiz, parça seç.'},
 {id:'mk14',rev:2,title:'Mekanik Sistem Tasarlama',desc:'Parçaları birleştirip mekanizma yapmak.'},
 {id:'mk15',rev:2,title:'Test Etme ve Geliştirme',desc:'Test et, hatayı bul, geliştir.'},
 {id:'mkg5',rev:2,title:'Görev: Mini mancınık',desc:'Mühendis gibi tasarla, test et, geliştir.'}
]}
];

/* ===================== 6. ÜNİTE: ROBOTUN MEKANİK SİSTEMLERİ =====================
   U dizisinin sonuna eklenir (egitim.js). */
Object.assign(FIG,{
 /* Tank sürüşü: üstten robot, sol ve sağ tekerlek grupları */
 mkTank:`<svg viewBox="0 0 360 200">
  <rect x="120" y="40" width="120" height="120" rx="10" fill="${GK.sand}" stroke="${GK.ink}" stroke-width="3"/>
  ${[[100,58],[100,118],[240,58],[240,118]].map(([x,y])=>`<rect x="${x}" y="${y}" width="20" height="34" rx="5" fill="${GK.ink}"/>`).join('')}
  <path d="M180 70V50M172 58L180 48L188 58" stroke="${GK.terra}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${gt(180,108,'Ön',{s:13})}
  ${mkArrowU(70,150,60,GK.olive)}${gt(70,176,'Sol taraf',{s:12,c:GK.olive})}
  ${mkArrowU(290,150,60,GK.blue)}${gt(290,176,'Sağ taraf',{s:12,c:GK.blue})}
  ${gt(180,190,'İki taraf aynı hızda: düz gider',{s:12,c:GK.terra})}</svg>`,
 /* Toplayıcı: iki silindir topu içeri çeker */
 mkIntake:`<svg viewBox="0 0 360 190">
  <rect x="200" y="30" width="140" height="130" rx="10" fill="${GK.sand}" stroke="${GK.ink}" stroke-width="3"/>${gt(290,140,'Robot',{s:14})}
  <g class="gspin" style="transform-origin:190px 60px;animation-duration:.9s"><circle cx="190" cy="60" r="22" fill="${GK.olive}" stroke="${GK.ink}" stroke-width="3"/><path d="M190 40V80M170 60H210" stroke="${GK.cream}" stroke-width="3"/></g>
  <g class="gspinr" style="transform-origin:190px 130px;animation-duration:.9s"><circle cx="190" cy="130" r="22" fill="${GK.olive}" stroke="${GK.ink}" stroke-width="3"/><path d="M190 110V150M170 130H210" stroke="${GK.cream}" stroke-width="3"/></g>
  <g class="ekRun" style="animation-duration:1.6s"><circle cx="88" cy="95" r="22" fill="${GK.ember}" stroke="${GK.ink}" stroke-width="3"/></g>
  ${gt(190,24,'Saat yönünde',{s:11})}${gt(190,176,'Ters yönde',{s:11})}${gt(70,150,'Top içeri çekilir',{s:12,c:GK.terra})}</svg>`
});
const MEK6={id:'mk6',field:'mekanik',icon:'robot',ord:8.5,title:'Robotun Mekanik Sistemleri',desc:'Sürüş, toplayıcı, kol ve asansör.',badge:'Robot Mühendisi',
 guide:[{h:'Robotun sistemleri',p:'Yarışma robotunda sürüş, toplayıcı, kol ve asansör var. Hepsi basit makinelerle çalışır.'},
        {h:'Tank sürüşü',p:'Sol ve sağ tekerlekler ayrı döner. Aynı hızdaysa robot düz gider.'},
        {h:'Toplayıcı',p:'İki silindir zıt yönde döner ve topu içeri çeker.'}],
 gloss:[
  ['Sürüş sistemi','Robotu yürüten tekerlek, motor ve dişliler.'],
  ['Tank sürüşü','Sol ve sağ tekerleklerin ayrı motorla döndüğü sürüş.'],
  ['Toplayıcı (intake)','Oyun parçasını robota çeken parça.'],
  ['Asansör','Bir parçayı yukarı taşıyan sistem.'],
  ['Karşı ağırlık','Kolu dengelemek için öbür tarafa konan ağırlık.']],
 lessons:[
 {id:'mkr1',rev:2,title:'Sürüş Sistemi'},
 {id:'mkr2',rev:2,title:'Toplayıcı'},
 {id:'mkr3',rev:2,title:'Kol ve Asansör'},
 {id:'mkrg',rev:2,title:'Görev: Maç robotu'}
]};
