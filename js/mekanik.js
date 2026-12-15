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
 const bx=(m,l,sg,c)=>{const s=18+m*8,x=180+sg*l*u;return `<rect x="${x-s/2}" y="${140-s}" width="${s}" height="${s}" rx="4" fill="${c}" stroke="${GK.ink}" stroke-width="2.5"/>${gt(x,140-s/2+4,m+' kg',{s:11})}${gt(x,168,l+' birim',{s:11,c:'#6B604A'})}`};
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
const mkKutuEsit=son=>`<svg viewBox="0 0 360 200">${gt(180,30,son?'Toplam kuvvet: 0 N':'İki robot, eşit kuvvet, zıt yön',{s:14,c:GK.terra})}
 <path d="M10 150H350" stroke="${GK.line}" stroke-width="4" stroke-linecap="round"/>
 ${mkBox(150,100,60,50,'Kutu',GK.gold)}${tmArrow(50,146,125)}${mkArrowL(310,214,125)}
 ${gt(98,106,'50 N',{s:13})}${gt(262,106,'50 N',{s:13})}${son?gt(180,182,'Kuvvetler birbirini götürdü: kutu yerinde',{s:12,c:GK.green}):''}</svg>`;
const mkKutuAyni=son=>{const x=son?210:150;return `<svg viewBox="0 0 360 200">${gt(180,30,son?'Toplam kuvvet: 30 + 20 = 50 N':'İki robot aynı yönde itiyor',{s:14,c:GK.terra})}
 <path d="M10 150H350" stroke="${GK.line}" stroke-width="4" stroke-linecap="round"/>
 ${mkBox(x,100,60,50,'Kutu',GK.gold)}${tmArrow(x-110,x-4,112)}${tmArrow(x-90,x-4,138)}
 ${gt(x-60,100,'30 N',{s:13})}${gt(x-60,166,'20 N',{s:13})}${son?gt(180,190,'Kuvvetler toplandı: kutu kolayca kaydı',{s:12,c:GK.green}):''}</svg>`};
const mkHMak=son=>`<svg viewBox="0 0 360 240"><path d="M30 28H330" stroke="${GK.ink}" stroke-width="6" stroke-linecap="round"/>
 <path d="M140 28V120" stroke="${GK.ink}" stroke-width="2.5"/><path d="M220 120V60" stroke="${GK.ink}" stroke-width="2.5"/>
 ${tmPulley(180,120,40,2.4)}<path d="M180 120V172" stroke="${GK.ink}" stroke-width="3"/>${mkBox(148,172,64,42,'80 N',GK.steel)}
 ${mkArrowU(220,90,48)}${gt(236,70,son?'Çekme: 40 N':'Çekme: ? N',{s:14,a:'start',c:GK.terra})}
 ${gt(70,100,'Hareketli',{s:12,a:'start'})}${gt(70,116,'makara',{s:12,a:'start'})}
 ${son?gt(180,232,'İp 2 m çekilir, yük 1 m çıkar',{s:12,c:GK.green}):''}</svg>`;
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
 guide:[{h:'Mekanik nedir?',p:'Mekanik, cisimlerin hareketini, kuvvetleri ve bu kuvvetlerin cisimler üzerindeki etkilerini inceleyen bilim dalıdır.'},
        {h:'Her yerde',p:'Kapı kolundan bisiklete, oyuncak arabalardan robotlara kadar birçok sistem mekanik prensiplerle çalışır.'},
        {h:'Bu ünitede',p:'Mekaniğin ne olduğunu, kuvveti, hareketi ve dengeyi öğreneceksin.'}],
 gloss:[
  ['Mekanik','Hareketi, kuvvetleri ve kuvvetlerin cisimlere etkisini inceleyen bilim dalı.'],
  ['Kuvvet','İtme ya da çekme. Newton (N) ile ölçülür.','Kapıyı itmek bir kuvvettir.'],
  ['Hareket','Bir cismin zamanla yerinin değişmesi.'],
  ['Hız','Bir cismin belli bir sürede ne kadar yol gittiği.','Saatte 60 km giden araba'],
  ['Denge','Cismin üzerindeki kuvvetlerin birbirini dengelemesi. Cisim devrilmez.']],
 lessons:[
 {id:'mk01',rev:2,title:'Mekanik Nedir?',desc:'Mekaniğin ne olduğunu ve günlük hayattaki örneklerini.',
  gorev:{h:'Robot takımına hoş geldin',p:'Anka robot takımına katıldı! Yarışma için Kıvılcım-1 adında bir robot yapacaksınız. Önce neyin mekanik olduğunu öğrenelim.',son:'Takımın ilk görevi tamam. Mekaniği tanıdın, Kıvılcım-1 yolculuğu başladı!'},ex:[
  {t:'tahmin',once:'mkItme',sonra:'mkItmeS',q:'Top ve küpü aynı güçle itiyoruz. Hangisi daha uzağa gider?',opts:['Top','Küp','İkisi aynı yere'],a:0,neden:'Top yuvarlanır, yere az sürtünür. Küp ise yerde kayar ve çabuk durur. Robotlar bu yüzden tekerlek kullanır!',tip:'Yuvarlanan cisim kayan cisimden daha az sürtünür.'},
  {t:'info',fig:'tmMakine',h:'Mekanik nedir?',p:'<b>Mekanik</b>, hareketi ve hareketi doğuran <b>kuvvetleri</b> inceleyen bilim dalıdır.',adim:['Top neden yuvarlanır? Kapı neden açılır? Mekanik bu soruların bilimidir.','Bisiklet, makas, kapı kolu ve robot kolu birer <b>mekanik sistemdir</b>.','Mekanik sistemlerde bir parça iter, çeker, döner ya da sallanır.']},
  {t:'ayir',q:'Anka’nın atölyesindeki şeyleri ayır: hangileri mekanik sistem?',kutular:['Mekanik sistem','Mekanik değil'],ogeler:[['Bisiklet',0],['Kapı kolu',0],['Makas',0],['Robot kolu',0],['Bir şiir',1],['Duvardaki resim',1]],tip:'Mekanik sistemde itilen, çekilen ya da dönen parçalar vardır.'},
  {t:'match',q:'Mekanik sistemleri ne yaptıklarıyla eşleştir.',pairs:[['Bisiklet','Pedalı tekerleğe aktarır'],['Makas','Kâğıdı keser'],['Kapı kolu','Kilidi açar'],['Salıncak','İleri geri sallanır']]},
  {t:'order',q:'Pedala basınca bisiklet nasıl ilerler? Sırala.',lines:true,plain:true,items:['Pedala basarsın','Zincir hareket eder','Arka tekerlek döner','Bisiklet ilerler']},
  {t:'mc',q:'Bir robot kolunun nasıl kalkacağını hesaplayan kişi hangi bilgiyi kullanır?',opts:['Mekanik','Müzik','Coğrafya'],a:0,tip:'Kol bir kuvvetle hareket eder. Bu mekaniğin konusudur.'},
  {t:'line',q:'Kıvılcım-1 pistte ilerliyor. Robotu ilerleten parça hangisi?',lines:['Takım logosu','Tekerlek','Robotun rengi','Pil kutusundaki etiket'],a:[1],plain:true,tip:'Tekerlek döner ve robotu yerde ilerletir.'},
  {t:'type',q:'Kıvılcım-1’in 4 tekerleği var. 3 robot için kaç tekerlek gerekir? (sadece sayıyı yaz)',a:['12','on iki','oniki'],tip:'3 × 4 = 12'},
  {t:'ayir',boss:true,q:'Kıvılcım-1’in parçalarını ayır: hangileri hareket eder, hangileri sabit durur?',kutular:['Hareket eden parça','Sabit parça'],ogeler:[['Tekerlek',0],['Robot kolu',0],['Motor mili',0],['Şasi (iskelet)',1],['Pil kutusu',1],['Cıvata başı',1]],tip:'Tekerlek, kol ve mil döner ya da kalkar. Şasi parçaları taşır ve yerinde durur.'}
 ]},
 {id:'mk02',rev:2,lab:'atis',title:'Kuvvet Nedir?',desc:'İtme, çekme ve kuvvetin cisimlere etkisini.',
  gorev:{h:'Robot yerinden kıpırdamıyor',p:'Kıvılcım-1 pistte öylece duruyor. Onu hareket ettirmek için kuvvetleri anlamamız lazım!',son:'Robotu hangi kuvvetlerin ittiğini artık biliyorsun.'},ex:[
  {t:'tahmin',once:'mkKutuEsit',sonra:'mkKutuEsitS',q:'İki robot kutuyu eşit kuvvetle, ZIT yönlerden itiyor. Kutu ne yapar?',opts:['Yerinde kalır','Sağa kayar','Sola kayar'],a:0,neden:'Eşit ve zıt kuvvetler birbirini götürür. Toplam kuvvet 0 olur, kutu kıpırdamaz.',tip:'Eşit ve zıt kuvvetler birbirini götürür.'},
  {t:'info',fig:'tmKuvvet',h:'İtmek ve çekmek',p:'<b>Kuvvet</b>, bir cismi itmek ya da çekmektir. Kuvvet <b>newton</b> (N) ile ölçülür.',adim:['Kapıyı iterken, çekmeceyi çekerken kuvvet uygularsın.','Kuvvetin birimi <b>newton</b>dur. Kısaca N yazılır.','Kuvvetin bir de <b>yönü</b> vardır. İtme ve çekme farklı yönlere gider.']},
  {t:'ayir',q:'Hangisinde itme, hangisinde çekme var?',kutular:['İtme','Çekme'],ogeler:[['Futbol topuna vurmak',0],['Çekmeceyi açmak',1],['Kapı zilinin düğmesine basmak',0],['Kovayı kuyudan yukarı almak',1],['Alışveriş arabasını önünde sürmek',0],['Mıknatısın çiviyi kendine getirmesi',1]],tip:'Cismi senden uzaklaştırıyorsan itiyorsun. Kendine doğru getiriyorsan çekiyorsun.'},
  {t:'tahmin',once:'mkKutuAyni',sonra:'mkKutuAyniS',q:'Bu sefer iki robot kutuyu AYNI yönde itiyor: biri 30 N, öbürü 20 N. Toplam kuvvet kaç N?',opts:['50 N','10 N','30 N'],a:0,neden:'Aynı yöndeki kuvvetler toplanır: 30 + 20 = 50 N. Kutu daha kolay kayar.',tip:'Aynı yöndeki kuvvetler toplanır.'},
  {t:'type',q:'Robot A kutuyu sağa 40 N, robot B sola 25 N ile itiyor. Net kuvvet kaç N? (sadece sayıyı yaz)',a:['15','on beş','onbeş'],tip:'Zıt yönde kuvvetler birbirinden çıkarılır: 40 − 25 = 15 N. Kutu sağa gider.'},
  {t:'info',h:'Kuvvet ne yapar?',p:'Kuvvet cismi <b>harekete geçirir</b>, <b>durdurur</b>, <b>yönünü</b> ya da <b>şeklini</b> değiştirir.',adim:['Topa vurunca top fırlar: kuvvet harekete geçirir.','Kaleci tutunca top durur: kuvvet durdurur.','Hamuru sıkınca şekli değişir: kuvvet şekil değiştirir.']},
  {t:'match',q:'Olayları kuvvetin etkisiyle eşleştir.',pairs:[['Duran topa vurmak','Harekete geçirir'],['Kalecinin topu tutması','Durdurur'],['Topa kafa vurmak','Yönünü değiştirir'],['Hamuru sıkmak','Şeklini değiştirir']]},
  {t:'mc',q:'Yerçekimi de bir kuvvettir. Elindeki topu bırakınca ne olur?',opts:['Yere düşer','Havada kalır','Yukarı uçar'],a:0,tip:'Dünya her şeyi kendine doğru çeker. Buna yerçekimi denir.'},
  {t:'ayir',boss:true,q:'Kıvılcım-1 yarışırken kuvvet ne yaptı? Doğru kutuya koy.',kutular:['Harekete geçirdi','Durdurdu','Şeklini değiştirdi'],ogeler:[['Motor çalışınca robot kıpırdadı',0],['Robot duran topa çarptı, top yuvarlandı',0],['Robot topu yakaladı, top durdu',1],['Fren yapınca robot durdu',1],['Çarpışmada süngerli tampon ezildi',2],['Sıkışan top biraz basıldı',2]],tip:'Kuvvet cismi başlatır, durdurur ya da şeklini bozar.'}
 ]},
 {id:'mk03',rev:2,lab:'kaldirac',title:'Hareket ve Denge',desc:'Hareket, durma, hız ve dengede olma kavramlarını.',
  gorev:{h:'Robot devrilmesin!',p:'Kıvılcım-1 virajda yan yattı! Hız ve dengeyi öğrenip devrilmeyen bir robot kuralım.',son:'Robot artık geniş ve alçak, virajlarda devrilmiyor.'},ex:[
  {t:'tahmin',once:'mkDevril',sonra:'mkDevrilS',q:'Zemin eğiliyor. İki robottan hangisi önce devrilir?',opts:['Dar ve uzun robot','Geniş ve alçak robot','İkisi aynı anda'],a:0,neden:'Dar ve uzun robotun ağırlığı yüksekte ve tabanı dardır. Biraz eğilince ağırlık merkezi tabanın dışına çıkar, devrilir.',tip:'Tabanı geniş ve alçak olan cisim dengede kalır.'},
  {t:'info',fig:'mkHareket',h:'Hareket ve hız',p:'Yeri değişen cisim <b>hareket</b> eder. <b>Hız</b>, belli sürede gidilen yoldur.',adim:['Yeri değişiyorsa cisim hareket ediyordur. Değişmiyorsa duruyordur.','<b>Hız = yol ÷ zaman</b>. Çok yolu kısa sürede giden daha hızlıdır.']},
  {t:'type',q:'Kıvılcım-1 pistte 6 saniyede 12 metre gidiyor. Hızı saniyede kaç metre? (sadece sayıyı yaz)',a:['2','iki'],tip:'Hız = yol ÷ zaman = 12 ÷ 6 = 2 metre/saniye.'},
  {t:'mc',q:'İki robot aynı yolu gidiyor. A robotu 20 saniyede, B robotu 25 saniyede bitiriyor. Hangisi daha hızlı?',opts:['A robotu','B robotu','İkisi eşit'],a:0,tip:'Aynı yolu daha kısa sürede giden daha hızlıdır.'},
  {t:'ayir',q:'Hangileri hareketi, hangileri dengeyi anlatıyor?',kutular:['Hareket','Denge'],ogeler:[['Yuvarlanan top',0],['Koşan robot',0],['Hız = yol ÷ zaman',0],['Eşit ağırlıklı tahterevalli',1],['Yerinde duran masa',1],['Geniş tabanlı robot devrilmez',1]],tip:'Hareket yer değiştirmektir. Denge ise kuvvetlerin birbirini götürmesidir.'},
  {t:'info',h:'Denge',p:'Kuvvetler birbirini <b>dengelerse</b> cisim devrilmez. Tahterevallide eşit çocuklar dengede durur.',adim:['Eşit ağırlıklı iki çocuk, destekten eşit uzaklıkta oturursa tahterevalli dengede kalır.','Geniş tabanlı ve ağırlığı <b>alçakta</b> olan cisim zor devrilir.']},
  {t:'mc',q:'Tahterevallinin bir ucunda 30 kg, öbür ucunda 30 kg çocuk var (destekten eşit uzaklıkta). Ne olur?',opts:['Dengede kalır','Ağır taraf iner','İkisi birden kalkar'],a:0,tip:'Eşit ağırlık ve eşit uzaklık: dengede.'},
  {t:'canli',sahne:'genel',kim:'kivilcim',q:'Kıvılcım-1’i devrilmeyen yapan programı kur ve Çalıştır!',adimlar:[{id:'agir',t:'En ağır parçayı en alta koy',i:'weight'},{id:'taban',t:'Tabanı genişlet',i:'wide',on:[]},{id:'dene',t:'Eğik zeminde dene',i:'tri',on:[0,1],hata:'Robotu hazırlamadan eğik zemine koydum: tepesi ağır, tabanı dar... Güm, devrildi! Önce ağırlığı alçaltıp tabanı genişletmeliydik.'},{id:'alcalt',t:'Devrilirse ağırlığı daha da alçalt',i:'arrowU',on:[2],hata:'Neyi düzelteceğimi nereden bileyim? Önce eğik zeminde deneyip devrilip devrilmediğini görmeliyiz.'}],fazla:[{id:'kule',t:'Pili robotun en tepesine koy',i:'battery',hata:'Pil en tepede! Ağırlık merkezi yükseldi, Kıvılcım-1 sallandı sallandı ve devrildi. Ağır parçalar alta konur.'}],tip:'Ağırlık aşağıda, taban geniş olunca robot zor devrilir. Sonra deneriz; devrilirse ağırlığı daha da alçaltırız.'},
  {t:'ayir',boss:true,q:'Hangi robot tasarımları zor devrilir, hangileri kolay?',kutular:['Zor devrilir','Kolay devrilir'],ogeler:[['Geniş tabanlı robot',0],['Ağır pili en altta olan robot',0],['Alçak ve yayvan robot',0],['Dar ve çok uzun robot',1],['Ağır pili en üstte olan robot',1],['Tek tekerlek üstünde dengelenen robot',1]],tip:'Geniş taban ve alçak ağırlık merkezi dengeyi artırır.'}
 ]}
]},
/* ===== 2. ÜNİTE ===== */
{id:'mk2',field:'mekanik',icon:'lever',ord:5.2,title:'Kuvvet ve Basit Makineler',desc:'Kuvveti nasıl daha etkili kullanırız?',badge:'Kuvvet Ustası',
 guide:[{h:'Basit makineler',p:'İnsanlar ağır cisimleri kaldırmak veya taşımak için basit makinelerden yararlanır. Basit makineler kuvvetin yönünü veya büyüklüğünü değiştirebilir.'},
        {h:'Bedava kazanç yok',p:'Basit makine kuvvetten kazandırırsa yoldan kaybettirir. Daha az kuvvetle iteriz ama daha uzun yol gideriz. Enerjiden bedava kazanç sağlamaz.'},
        {h:'Bu ünitede',p:'Kaldıraç, makara, eğik düzlem, çıkrık ve vidayı öğreneceksin.'}],
 gloss:[
  ['Kaldıraç','Bir destek noktası etrafında dönen çubuk.','Tahterevalli, makas, el arabası'],
  ['Destek noktası','Kaldıracın üzerinde döndüğü nokta.'],
  ['Kuvvet kolu','Kuvvetin uygulandığı yer ile destek noktası arasındaki uzaklık.'],
  ['Yük kolu','Yük ile destek noktası arasındaki uzaklık.'],
  ['Makara','Üzerinden ip geçen, dönebilen tekerlek.','Bayrak direği'],
  ['Eğik düzlem','Yükü yukarı çıkarmak için kullanılan rampa.'],
  ['Çıkrık','Büyük bir kolu küçük bir silindire bağlayan basit makine.','Kuyu çıkrığı']],
 lessons:[
 {id:'mk04',rev:2,lab:'kaldirac',title:'Kaldıraçlar',desc:'Destek noktası, kuvvet kolu ve yük kolu.',
  gorev:{h:'Ağır topu kaldır',p:'Yarışmada ağır bir topu yukarı kaldırmak gerekiyor. Kıvılcım-1’in koluna kaldıraç lazım!',son:'Robot kolu artık kaldıraçla ağır topu kolayca kaldırıyor.'},ex:[
  {t:'tahmin',once:'mkTahtA',sonra:'mkTahtB',q:'Solda 2 kg, destekten 4 birim uzakta. Sağdaki 1 kg’ı destekten 8 birim uzağa oturtursak ne olur?',opts:['Denge olur','Sol taraf yine iner','Sağ taraf iner'],a:0,neden:'Sol: 2 kg × 4 = 8. Sağ: 1 kg × 8 = 8. İkisi eşit olunca tahterevalli dengede kalır.',tip:'Kütle × uzaklık eşit olunca denge olur.'},
  {t:'info',fig:'mkKaldirac',h:'Kaldıraç',p:'<b>Kaldıraç</b>, bir nokta etrafında dönen çubuktur. Döndüğü noktaya <b>destek noktası</b> denir.',adim:['Kuvvet ile destek arası <b>kuvvet kolu</b>dur.','Yük ile destek arası <b>yük kolu</b>dur.','Kural: <b>kuvvet × kuvvet kolu = yük × yük kolu</b>.']},
  {t:'match',q:'Kaldıracın parçalarını eşleştir.',pairs:[['Destek noktası','Çubuğun döndüğü yer'],['Kuvvet kolu','Kuvvet ile destek arası'],['Yük kolu','Yük ile destek arası']]},
  {t:'kaydir',q:'1 kg’lık çocuğu kaydır: tahterevalliyi dengele!',sahne:'kaldirac',bas:2,hedef:[8,8],tip:'Sol: 2 kg × 4 = 8. Sağ: 1 kg × 8 = 8. Eşit olunca denge olur.'},
  {t:'fill',q:'Yük 100 N, yük kolu 1 m, kuvvet kolu 4 m. Kaç N kuvvet gerekir?',code:'kuvvet × 4 = 100 × 1\nkuvvet = ___',opts:['25','400','100'],a:0,tip:'100 ÷ 4 = 25 N.'},
  {t:'mc',q:'Ağır bir taşı kaldıraçla kaldıracaksın. En kolayı hangisi?',opts:['Destek noktasını taşa yaklaştırmak','Destek noktasını kendine yaklaştırmak','Çubuğu kısaltmak'],a:0,tip:'Destek taşa yaklaşınca senin kolun uzar. Uzun kol daha az kuvvet ister.'},
  {t:'type',q:'Yük 60 N, yük kolu 2 m, kuvvet kolu 4 m. Kaç N kuvvet gerekir? (sadece sayıyı yaz)',a:['30','otuz'],tip:'kuvvet × 4 = 60 × 2 = 120. Kuvvet = 120 ÷ 4 = 30 N.'},
  {t:'info',h:'Bedava kazanç yok',p:'Kaldıraç kuvvetten kazandırır ama <b>yoldan kaybettirir</b>. Elin daha uzun yol gider.'},
  {t:'mc',q:'Kaldıraç az kuvvetle iş yaptırıyor. Karşılığında ne kaybederiz?',opts:['Elimizi daha uzun yol hareket ettiririz','Hiçbir şey kaybetmeyiz','Yük ağırlaşır'],a:0,tip:'Kuvvetten kazanırsın, yoldan kaybedersin.'},
  {t:'ayir',boss:true,q:'Kaldıraçları ayır: destek noktası nerede?',kutular:['Destek ortada','Yük ortada','Kuvvet ortada'],ogeler:[['Tahterevalli',0],['Makas',0],['El arabası',1],['Fındıkkıran',1],['Cımbız',2],['Olta kamışı',2]],tip:'El arabasında teker destektir, yük ortadadır. Cımbızda destek uçtadır, parmaklar ortadan bastırır.'}
 ]},
 {id:'mk05',rev:2,title:'Makaralar',desc:'Sabit ve hareketli makara sistemleri.',
  gorev:{h:'Yükü yukarı çek',p:'Robotun tırmanma görevi için ip ve makara kuracağız. Hangi makara işimize yarar?',son:'Makaralar hazır. Robot yükü yukarı çekiyor!'},ex:[
  {t:'tahmin',once:'mkHMak',sonra:'mkHMakS',q:'80 N’luk yükü hareketli makarayla kaldırıyoruz. İpi yaklaşık kaç N ile çekeriz?',opts:['40 N','80 N','160 N'],a:0,neden:'Yükü iki ip birlikte taşır. Her ip yarısını üstlenir: 80 ÷ 2 = 40 N. Ama ipi 2 kat uzun çekersin.',tip:'Hareketli makara kuvveti yarıya indirir.'},
  {t:'info',fig:'mkMakara',h:'Makara',p:'<b>Makara</b>, üzerinden ip geçen dönen bir tekerlektir. İki türü vardır.',adim:['<b>Sabit makara</b> bir yere asılıdır. Kuvvetin sadece <b>yönünü</b> değiştirir: aşağı çekersin, yük yukarı çıkar.','<b>Hareketli makara</b> yükle birlikte yukarı çıkar. Kuvveti <b>yarıya</b> indirir.']},
  {t:'ayir',q:'Hangi özellik hangi makaraya ait?',kutular:['Sabit makara','Hareketli makara'],ogeler:[['Bayrak direğindeki makara',0],['Yerinden kıpırdamaz',0],['Sadece yönü değiştirir',0],['Yükle birlikte yukarı çıkar',1],['Kuvveti yarıya indirir',1],['İpi yolun 2 katı çekersin',1]],tip:'Sabit makara yön değiştirir. Hareketli makara kuvvetten kazandırır.'},
  {t:'mc',q:'Sabit makara kuvvetten kazandırır mı?',opts:['Hayır, sadece yönü değiştirir','Evet, kuvveti yarıya indirir','Evet, kuvveti 10 kat azaltır'],a:0,tip:'10 N yük için 10 N çekersin. Ama aşağı çekmek daha rahattır.'},
  {t:'type',q:'Hareketli makarayla 120 N yük kaldırıyorsun. Kaç N kuvvet gerekir? (sadece sayıyı yaz)',a:['60','altmış','altmis'],tip:'Hareketli makara kuvveti yarıya indirir: 120 ÷ 2 = 60.'},
  {t:'info',h:'Yoldan kayıp',p:'Kuvvet yarıya inerse ipi <b>2 kat</b> uzun çekersin. Basit makineler enerjiden bedava kazandırmaz.'},
  {t:'type',q:'Hareketli makarayla yükü 3 metre kaldırmak için ipi kaç metre çekersin? (sadece sayıyı yaz)',a:['6','altı','alti'],tip:'İp, yükün çıktığı yolun 2 katı çekilir: 3 × 2 = 6 metre.'},
  {t:'match',q:'Makara türlerini özellikleriyle eşleştir.',pairs:[['Sabit makara','Yönü değiştirir'],['Hareketli makara','Kuvveti yarıya indirir'],['Palanga','Çok makaralı sistem, kuvveti çok azaltır']]},
  {t:'order',q:'Kıvılcım-1 yükü çekerken ne olur? Sırala.',lines:true,plain:true,items:['Motor ipi sarar','İp makaralardan geçer','Makaralar yükü birlikte taşır','Yük yukarı çıkar']},
  {t:'ayir',boss:true,q:'Hangi durumda aynı kuvvet, hangisinde yarı kuvvet gerekir?',kutular:['Aynı kuvvet (sadece yön)','Yarı kuvvet'],ogeler:[['Yük 60 N: çekme 60 N',0],['Yük 60 N: çekme 30 N',1],['Bayrağı çeken makara',0],['Vinç kancasındaki hareketli makara',1],['Perdeyi çeken sabit makara',0],['Yük 100 N: çekme 50 N',1]],tip:'Sabit makarada kuvvet değişmez. Hareketli makarada yarıya iner.'}
 ]},
 {id:'mk06',rev:2,title:'Eğik Düzlem ve Diğer Basit Makineler',desc:'Eğik düzlem, çıkrık ve vida mantığı.',
  gorev:{h:'Rampa, çıkrık ve vida',p:'Pistte yüksek bir platform var. Kıvılcım-1’in oraya çıkması gerekiyor. Rampa mı, çıkrık mı?',son:'Rampa, çıkrık ve vidayı tanıdın. Robot platforma çıkıyor!'},ex:[
  {t:'tahmin',once:'mkRampaIki',sonra:'mkRampaIkiS',q:'Kutuyu aynı yüksekliğe çıkaracağız. Hangi rampada daha az kuvvet gerekir?',opts:['Uzun ve yatık rampa','Kısa ve dik rampa','İkisi aynı'],a:0,neden:'Yatık rampada yol uzar ama kutuyu az kuvvetle itebilirsin. Dik rampada yol kısadır ama çok kuvvet gerekir.',tip:'Uzun yol, az kuvvet.'},
  {t:'info',fig:'mkEgik',h:'Eğik düzlem',p:'<b>Eğik düzlem</b> bir rampadır. Kutuyu dik kaldırmak yerine rampadan iterek çıkarırsın.',adim:['Rampa ne kadar <b>uzun ve yatıksa</b> o kadar az kuvvet gerekir.','Ama yol uzar. Yine bedava kazanç yoktur.']},
  {t:'kaydir',q:'Rampa açısını ayarla: kutuyu 30 N’dan AZ kuvvetle yukarı çek!',sahne:'rampa',bas:45,hedef:[5,15],tip:'Açı küçüldükçe rampa yatıklaşır. Kuvvet azalır ama yol uzar. 15° ve altında kuvvet 30 N’un altına iner.'},
  {t:'kaydir',q:'Şimdi tersini dene: yol KISA olsun (çok dik rampa)!',sahne:'rampa',bas:20,hedef:[50,60],tip:'Dik rampada yol kısadır ama gereken kuvvet çok artar.'},
  {t:'mc',q:'Engelli rampası merdivenin yanında neden uzun ve yatıktır?',opts:['Tekerlekli sandalyeyi az kuvvetle çıkarmak için','Daha çok yer kaplasın diye','Süs olsun diye'],a:0},
  {t:'info',fig:'mkCikrik',h:'Çıkrık',p:'<b>Çıkrık</b>, büyük bir kolu küçük bir silindire bağlar. Kuyudan kova çekmek böyle kolaylaşır.',adim:['Kolu çevirince silindire ip sarılır.','Kol büyük daire çizdiği için az kuvvet yeter.']},
  {t:'info',fig:'tmVida',h:'Vida',p:'<b>Vida</b>, bir silindirin etrafına sarılmış eğik düzlemdir. Kavanoz kapağı da bir vidadır!'},
  {t:'match',q:'Basit makineleri örnekleriyle eşleştir.',pairs:[['Eğik düzlem','Rampa'],['Çıkrık','Kuyu kovası'],['Vida','Kavanoz kapağı'],['Kaldıraç','Tahterevalli']]},
  {t:'ayir',q:'Hangi örnek hangi basit makine?',kutular:['Eğik düzlem','Çıkrık','Vida'],ogeler:[['Kamyona yük çıkaran tahta',0],['Dağ yolundaki virajlı yol',0],['Kuyuda ipi saran kol',1],['El ile çevrilen ip sarma kolu',1],['Şişe kapağı',2],['Cıvata',2]],tip:'Dağ yolu da bir rampadır. Virajlı olması yolu uzatıp eğimi azaltır.'},
  {t:'ayir',q:'Az kuvvet mi, çok kuvvet mi? Hangisi yolu uzatır?',kutular:['Az kuvvet, uzun yol','Çok kuvvet, kısa yol'],ogeler:[['Yatık rampa',0],['Uzun saplı anahtar',0],['İpi 2 kat çekip yarı kuvvet',0],['Dik rampa',1],['Kısa saplı anahtar',1],['Yükü doğrudan dik kaldırmak',1]],tip:'Basit makinelerde kuvvetten kazanırsan yoldan kaybedersin.'},
  {t:'kaydir',boss:true,q:'BÜYÜK MEYDAN OKUMA: Kıvılcım-1’in motoru en fazla 60 N ile çekebilir. Rampa olabildiğince KISA olsun ama robot yine de çıkabilsin!',sahne:'rampa',bas:5,hedef:[35,35],tip:'Açı büyüdükçe yol kısalır ama kuvvet artar. 35°’de kuvvet 57 N: motor yetiyor. 40°’de 64 N: motor yetmez.'}
 ]}
]},
/* ===== 3. ÜNİTE ===== */
{id:'mk3',field:'mekanik',icon:'gear',title:'Dişliler ve Hareket Aktarımı',desc:'Hareket bir parçadan diğerine nasıl aktarılır?',badge:'Dişli Ustası',
 guide:[{h:'Hareketi aktarmak',p:'Makinelerde bir parçanın hareketi başka parçalara aktarılabilir. Dişliler, kayışlar, kasnaklar ve zincirler bu aktarımı sağlar.'},
        {h:'Dişli oranı',p:'Oran = çevrilen dişlinin diş sayısı ÷ çeviren dişlinin diş sayısı. Oran 3 ise çevrilen dişli 3 kat yavaş ama 3 kat güçlü döner.'},
        {h:'Her yerde',p:'Bu sistemler robotlarda, bisikletlerde ve birçok makinede kullanılır.'}],
 gloss:[
  ['Dişli','Kenarında dişler olan, başka dişliyi çeviren çark.'],
  ['Ara dişli','İki dişlinin arasına konup dönme yönünü düzelten dişli.'],
  ['Dişli oranı','Çevrilen dişlinin diş sayısı ÷ çeviren dişlinin diş sayısı.','36 ÷ 12 = 3'],
  ['Tork','Döndürme kuvveti. Oran büyüdükçe tork artar, hız azalır.'],
  ['Kasnak','Üzerinden kayış geçen tekerlek.'],
  ['Kayış','İki kasnağı birbirine bağlayan esnek bant.'],
  ['Zincir','Dişlileri birbirine bağlayan, kaymayan halkalı bağlantı.','Bisiklet zinciri']],
 lessons:[
 {id:'mk07',rev:2,title:'Dişlileri Tanıyalım',desc:'Dişli nedir, nasıl çalışır ve nasıl birbirine bağlanır?',
  gorev:{h:'Motoru tekerleğe bağla',p:'Motor hazır ama tekerlek dönmüyor! İkisini dişlilerle bağlayacağız.',son:'Dişliler birbirine geçti. Kıvılcım-1’in tekerlekleri dönüyor!'},ex:[
  {t:'tahmin',once:'mkDisli4',sonra:'mkDisli4S',q:'Dört dişli yan yana geçmiş. 1. dişli saat yönünde dönüyor. 4. dişli hangi yöne döner?',opts:['Saatin tersi yönüne','Saat yönüne','Dönmez'],a:0,neden:'Dişliler birbirini ters yöne çevirir. Yön her dişlide değişir: saat, ters, saat, ters.',tip:'Yön her dişlide değişir.'},
  {t:'info',fig:'tmDisliEs',h:'Dişli nedir?',p:'<b>Dişli</b>, kenarında dişler olan bir çarktır. Dişleri birbirine geçer, biri dönünce öbürünü çevirir.',adim:['Dişler sayesinde dişliler birbirine <b>kaymadan</b> bağlanır.','Birbirine dokunan iki dişli <b>ters yönde</b> döner.']},
  {t:'mc',q:'Birbirine geçmiş iki dişlinin biri saat yönünde dönüyor. Diğeri nasıl döner?',opts:['Saatin tersi yönünde','Saat yönünde','Hiç dönmez'],a:0,tip:'Birbirine dokunan dişliler hep ters yönde döner.'},
  {t:'info',fig:'mkAraDisli',h:'Ara dişli',p:'İki dişlinin arasına konan dişliye <b>ara dişli</b> denir. Dönme yönünü düzeltir.',adim:['1. dişli saat yönünde dönerse ara dişli ters döner.','3. dişli yine <b>saat yönünde</b> döner. İlk ve son aynı yöne gider.']},
  {t:'mc',q:'Yan yana 3 dişli var. 1. dişli saat yönünde dönüyor. 3. dişli nasıl döner?',opts:['Saat yönünde','Saatin tersi yönünde','Durur'],a:0,tip:'Saat, ters, saat.'},
  {t:'ayir',q:'Hangi şeylerin içinde dişli var?',kutular:['Dişli kullanır','Dişli kullanmaz'],ogeler:[['Mekanik saat',0],['Bisikletin vitesi',0],['El mikseri',0],['Çekiç',1],['Bardak',1],['Salıncak',1]],tip:'Saat, vites ve mikserde dönen dişliler vardır.'},
  {t:'order',q:'Motor tekerleği nasıl döndürür? Sırala.',lines:true,plain:true,items:['Motor mili döner','Motor dişlisi döner','Tekerlek dişlisi çevrilir','Tekerlek döner']},
  {t:'type',q:'Yan yana 5 dişli var. 1. dişli saat yönünde dönüyor. Kaç dişli saat yönünde döner? (sadece sayıyı yaz)',a:['3','üç','uc'],tip:'1., 3. ve 5. dişli saat yönünde, 2. ve 4. dişli saatin tersi yönünde döner.'},
  {t:'ayir',boss:true,q:'6 dişli yan yana geçmiş. 1. dişli saat yönünde dönüyor. Hangileri hangi yöne döner?',kutular:['Saat yönü','Saatin tersi yönü'],ogeler:[['1. dişli',0],['2. dişli',1],['3. dişli',0],['4. dişli',1],['5. dişli',0],['6. dişli',1]],tip:'Tek numaralılar saat yönünde, çift numaralılar saatin tersi yönünde döner.'}
 ]},
 {id:'mk08',rev:2,title:'Dişli Oranı',desc:'Büyük ve küçük dişlilerin hız ve tork ilişkisi.',
  gorev:{h:'Güçlü mü, hızlı mı?',p:'Kıvılcım-1’in kolu güçlü, tekerlekleri ise hızlı olmalı. Dişli oranını ayarlayacağız.',son:'Dişli kutusu hazır. Kol güçlü, tekerlekler hızlı!'},ex:[
  {t:'tahmin',once:'mkDisliOran',sonra:'mkDisliOranS',q:'Motorun küçük dişlisi (12 diş), büyük dişliyi (36 diş) çeviriyor. Büyük dişli nasıl döner?',opts:['3 kat yavaş ama güçlü','3 kat hızlı ama zayıf','Aynı hızda'],a:0,neden:'Küçük dişli 3 tur atarken büyük dişli 1 tur atar. Yavaşlar ama döndürme gücü (tork) 3 kat artar.',tip:'Küçük dişli büyüğü çevirirse yavaş ama güçlü olur.'},
  {t:'info',fig:'tmDisliBK',h:'Büyük ve küçük dişli',p:'Küçük dişli büyüğü çevirirse büyük dişli <b>yavaş ama güçlü</b> döner. Döndürme gücüne <b>tork</b> denir.',adim:['Büyük dişli küçüğü çevirirse küçük dişli <b>hızlı ama güçsüz</b> döner.','<b>Oran = çevrilen dişlinin dişi ÷ çeviren dişlinin dişi</b>.']},
  {t:'kaydir',q:'Çıkış dişlisini seç: tekerlek tam 50 tur/dk dönsün!',sahne:'disli',bas:20,hedef:[40,40],tip:'Çıkış hızı = 100 × 20 ÷ diş sayısı. 40 dişte: 100 × 20 ÷ 40 = 50 tur/dk.'},
  {t:'fill',q:'Çeviren dişli 10 diş, çevrilen dişli 40 diş. Oran kaçtır?',code:'40 ÷ 10 = ___',opts:['4','30','50'],a:0,tip:'Oran = 40 ÷ 10 = 4.'},
  {t:'kaydir',q:'Tekerlek çok HIZLI dönsün: 150 tur/dk’dan fazla!',sahne:'disli',bas:40,hedef:[8,12],tip:'Çıkış dişlisi küçülünce hız artar. 12 dişte 167, 8 dişte 250 tur/dk olur.'},
  {t:'type',q:'Motor dakikada 300 tur dönüyor. Oran 3 ise tekerlek dakikada kaç tur döner? (sadece sayıyı yaz)',a:['100','yüz','yuz'],tip:'Oran 3 demek 3 kat yavaş demek: 300 ÷ 3 = 100.'},
  {t:'mc',q:'Robot ağır bir kolu kaldıracak. Hangi oran daha iyi?',opts:['Büyük oran: yavaş ama güçlü','Küçük oran: hızlı ama güçsüz','Fark etmez'],a:0,tip:'Ağır iş için tork gerekir. Büyük oran torku artırır.'},
  {t:'ayir',q:'Hangi durumda hız, hangisinde güç kazanırız?',kutular:['Hızlı ama zayıf','Yavaş ama güçlü'],ogeler:[['Büyük dişli küçük dişliyi çevirir',0],['Bisikletle düz yolda arka küçük dişli',0],['Hızlı koşan tekerlek dişli kutusu',0],['Küçük dişli büyük dişliyi çevirir',1],['Bisikletle yokuşta arka büyük dişli',1],['Robot kolunu kaldıran dişli kutusu',1]],tip:'Güç istiyorsan çevrilen dişli büyük olmalı. Hız istiyorsan küçük.'},
  {t:'mc',q:'Bisikletle yokuş çıkarken hangi vites seçilir?',opts:['Arkada büyük dişli: hafif ve güçlü','Arkada küçük dişli: ağır ve hızlı','Vites değişmez'],a:0,tip:'Arkadaki büyük dişli oranı büyütür. Pedal hafifler, bisiklet yavaş ama güçlü gider.'},
  {t:'kaydir',boss:true,q:'Kıvılcım-1’in tekerleği tam 125 tur/dk dönmeli. Çıkış dişlisini hesapla ve ayarla!',sahne:'disli',bas:40,hedef:[16,16],tip:'100 × 20 ÷ diş = 125 → diş = 2000 ÷ 125 = 16.'}
 ]},
 {id:'mk09',rev:2,title:'Kayış, Kasnak ve Zincir Sistemleri',desc:'Hareketin farklı yöntemlerle aktarılması.',
  gorev:{h:'Uzaktaki tekerleği çevir',p:'Motor robotun ortasında, tekerlek ise uzakta! Hareketi kayış ve zincirle taşıyacağız.',son:'Zincir takıldı. Tekerlekler motorla birlikte dönüyor!'},ex:[
  {t:'tahmin',once:'mkKayisC',sonra:'mkKayisCS',q:'Kayış çapraz takılı. Soldaki kasnak saat yönünde dönüyor. Sağdaki kasnak?',opts:['Saatin tersi yönünde','Saat yönünde','Dönmez'],a:0,neden:'Düz kayış kasnakları aynı yöne döndürür. Çapraz kayış yönü ters çevirir.',tip:'Çapraz kayış yönü tersine çevirir.'},
  {t:'info',fig:'tmKasnak',h:'Kayış ve kasnak',p:'İki dönen parça uzaksa <b>kasnak</b>lara <b>kayış</b> geçiririz. Biri dönünce kayış öbürünü de çevirir.',adim:['Küçük kasnak hızlı, büyük kasnak yavaş döner.','<b>Düz</b> kayışta kasnaklar aynı yöne döner. <b>Çapraz</b> kayışta ters yöne.']},
  {t:'mc',q:'İki kasnak düz kayışla bağlı. Biri saat yönünde dönüyor. Diğeri?',opts:['Saat yönünde','Saatin tersi yönünde','Durur'],a:0,tip:'Dişlilerin aksine, düz kayışla bağlı kasnaklar aynı yöne döner.'},
  {t:'info',fig:'tmZincir',h:'Zincir',p:'<b>Zincir</b>, dişlileri uzaktan bağlar. Dişlere geçtiği için <b>kaymaz</b>. Bisiklet zinciri böyledir.'},
  {t:'type',q:'Pedal dişlisi 40, arka dişli 20 diş. Pedal 1 tur dönünce arka tekerlek kaç tur döner? (sadece sayıyı yaz)',a:['2','iki'],tip:'Arka dişli yarı büyüklükte, 2 kat hızlı döner: 40 ÷ 20 = 2.'},
  {t:'kaydir',q:'Zincirle bağlı: tekerlek, motorla AYNI hızda dönsün (100 tur/dk)!',sahne:'disli',bas:40,hedef:[20,20],tip:'İki dişli de 20 dişliyse hızları eşittir: 100 × 20 ÷ 20 = 100 tur/dk.'},
  {t:'match',q:'Aktarma yollarını özellikleriyle eşleştir.',pairs:[['Dişli','Birbirine dokunur, yön değişir'],['Düz kayış','Uzağa taşır, aynı yön'],['Çapraz kayış','Uzağa taşır, ters yön'],['Zincir','Uzağa taşır, kaymaz']]},
  {t:'order',q:'Pedaldan tekerleğe hareketin yolunu sırala.',lines:true,plain:true,items:['Pedala bas','Pedal dişlisi döner','Zincir hareket eder','Arka dişli döner','Tekerlek döner']},
  {t:'mc',q:'Zincir neden gevşek bırakılmamalı?',opts:['Dişliden atlayıp çıkabilir','Daha hızlı döner','Daha güçlü olur'],a:0},
  {t:'ayir',q:'Hangi aktarma yolu hangi özelliğe sahip?',kutular:['Dişli','Kayış','Zincir'],ogeler:[['Dişlilere dokunur, yönü ters çevirir',0],['Mekanik saatin içinde',0],['Aşırı yükte kayabilir',1],['Eski çamaşır makinesinin motorunda',1],['Dişlere geçtiği için kaymaz',2],['Bisiklette pedalı tekerleğe bağlar',2]],tip:'Kayış kayabilir. Zincir dişlere geçer, kaymaz. Dişliler doğrudan dokunur.'},
  {t:'kaydir',boss:true,q:'BÜYÜK MEYDAN OKUMA: Motor dişlisi 20 diş ve dakikada 100 tur dönüyor. Zincirle bağlı tekerlek dakikada tam 250 tur dönsün! Tekerlek dişlisini hesapla ve seç.',sahne:'disli',bas:40,hedef:[8,8],tip:'Hız = 100 × 20 ÷ diş. 250 tur/dk için diş = 2000 ÷ 250 = 8.'}
 ]}
]},
/* ===== 4. ÜNİTE ===== */
{id:'mk4',field:'mekanik',icon:'tools',title:'Mekanik Parçalar ve Yapılar',desc:'Bir makine hangi parçalardan oluşur?',badge:'Yapı Ustası',
 guide:[{h:'Sadece hareket eden parçalar değil',p:'Bir mekanik sistem yalnızca hareket eden parçalardan oluşmaz. Miller, yataklar, bağlantı elemanları ve taşıyıcı yapılar da vardır.'},
        {h:'Doğru parça',p:'Bu parçaların doğru seçilmesi sistemin güvenilir çalışması için önemlidir.'},
        {h:'Üçgen sağlamdır',p:'Üçgen şekli bastırınca yamulmaz. Köprüler ve vinçler bu yüzden üçgenlerle yapılır.'}],
 gloss:[
  ['Mil','Dişli ya da tekerleği taşıyan, dönmeyi ileten çubuk.'],
  ['Rulman','İçinde bilyeler olan, milin kolay dönmesini sağlayan parça.'],
  ['Sürtünme','Birbirine sürtünen yüzeylerin hareketi zorlaştırması.'],
  ['Cıvata','Somunla birlikte kullanılan, dişli çubuk.'],
  ['Somun','Cıvataya takılıp sıkılan, ortası dişli parça.'],
  ['Rondela','Cıvata ile parça arasına konan ince pul.'],
  ['Kafes yapı','Üçgenlerden oluşan sağlam ve hafif yapı.','Elektrik direği, vinç kolu']],
 lessons:[
 {id:'mk10',rev:2,title:'Miller ve Rulmanlar',desc:'Dönme hareketi, mil ve sürtünmeyi azaltan rulmanlar.',
  gorev:{h:'Tekerlek zor dönüyor',p:'Kıvılcım-1 ağır ve tekerlekleri zor dönüyor, motor da ısınıyor! Mil ve rulmanlar sorunu çözecek.',son:'Rulmanlar takıldı. Kıvılcım-1 rahatça dönüyor ve ısınmıyor!'},ex:[
  {t:'tahmin',once:'mkKutuKayma',sonra:'mkKutuBoru',q:'Ağır kutuyu yerde sürüklüyorsun. Altına yuvarlak borular koyarsak itmek nasıl olur?',opts:['Çok daha kolay','Daha zor','Fark etmez'],a:0,neden:'Kutu kaymak yerine yuvarlanır. Sürtünme çok azalır. Rulmanlardaki bilyeler de aynı fikirle çalışır.',tip:'Kaymak yerine yuvarlanmak sürtünmeyi azaltır.'},
  {t:'info',fig:'mkRulman',h:'Mil ve sürtünme',p:'<b>Mil</b>, dişli ve tekerlekleri taşıyıp dönmeyi ileten çubuktur. Dönerken <b>sürtünme</b> olur.',adim:['Motor mili döndürür, mil de üzerindeki tekerleği ya da dişliyi çevirir.','İki yüzey sürtünürse hareket zorlaşır ve ısı çıkar. Elini ovunca ısınırsın.']},
  {t:'mc',q:'Milin görevi nedir?',opts:['Dönmeyi taşımak','Işık vermek','Ses çıkarmak'],a:0},
  {t:'info',h:'Rulman',p:'<b>Rulman</b>ın içinde küçük <b>bilyeler</b> vardır. Mil dönerken bilyeler yuvarlanır ve sürtünmeyi çok azaltır.'},
  {t:'ayir',q:'Hangisi sürtünmeyi azaltır, hangisi artırır?',kutular:['Sürtünmeyi azaltır','Sürtünmeyi artırır'],ogeler:[['Rulman',0],['Makine yağı',0],['Buz',0],['Zımpara kâğıdı',1],['Lastik tekerlek',1],['Halı',1]],tip:'Rulman ve yağ kaydırır. Zımpara, lastik ve halı tutunmayı artırır.'},
  {t:'match',q:'Parçaları görevleriyle eşleştir.',pairs:[['Mil','Dönmeyi taşır'],['Rulman','Milin kolay dönmesini sağlar'],['Yağ','Sürtünmeyi azaltır'],['Motor','Mili döndürür']]},
  {t:'type',q:'Bir rulmanın içinde 8 bilye var. 3 rulmanda toplam kaç bilye vardır? (sadece sayıyı yaz)',a:['24','yirmi dört','yirmidört'],tip:'3 × 8 = 24'},
  {t:'mc',q:'Ağır bir dolabı taşırken altına yuvarlak borular koymak neden işe yarar?',opts:['Kaymak yerine yuvarlanır, sürtünme azalır','Dolap hafifler','Dolap daha sağlam olur'],a:0},
  {t:'ayir',boss:true,q:'Kıvılcım-1’de sürtünme nerede istenir, nerede istenmez?',kutular:['Sürtünme istenir','Sürtünme istenmez'],ogeler:[['Lastik tekerleğin yere teması',0],['Fren balatası',0],['Ayakkabı tabanı',0],['Mil ile yatak arası',1],['Dişlilerin dişleri arası',1],['Zincir halkaları arası',1]],tip:'Yerde tutunmak için sürtünme gerekir. Dönen parçalarda sürtünme enerjiyi boşa harcar.'}
 ]},
 {id:'mk11',rev:2,title:'Bağlantı Elemanları',desc:'Vida, somun, cıvata ve bağlantı yöntemleri.',
  gorev:{h:'Her şeyi sıkıca bağla',p:'Pistte çarpışmalar olacak. Cıvatalar gevşerse robot dağılır! Doğru bağlantı elemanlarını seçelim.',son:'Her parça sağlam bağlandı. Kıvılcım-1 çarpışmalara hazır.'},ex:[
  {t:'tahmin',once:'mkCivata',sonra:'mkCivataS',q:'Cıvatadaki somunu saat yönünde çevirirsen ne olur?',opts:['Sıkılır','Gevşer','Hiçbir şey olmaz'],a:0,neden:'Çoğu cıvatada saat yönünde çevirmek sıkar. Somun cıvata başına doğru ilerler. Sağa sıkı, sola gevşek!',tip:'Sağa sıkı, sola gevşek.'},
  {t:'info',fig:'montaj',h:'Parçaları birleştirmek',p:'Parçaları birbirine bağlamanın birkaç yolu vardır. Bazısı sökülür, bazısı kalıcıdır.',adim:['<b>Cıvata ve somun</b> ile birleşenler sonradan sökülebilir.','<b>Vida</b> doğrudan malzemenin içine girer.','<b>Perçin</b> ve <b>kaynak</b> kalıcıdır, sökülmez.']},
  {t:'ayir',q:'Hangi bağlantı sökülebilir, hangisi kalıcı?',kutular:['Sökülebilir','Kalıcı'],ogeler:[['Cıvata ve somun',0],['Vida',0],['Kilitli somun',0],['Kaynak',1],['Perçin',1],['Güçlü yapıştırıcı',1]],tip:'Sökülecek parçaları cıvatayla bağla. Kalıcı olacakları kaynak ya da perçinle.'},
  {t:'match',q:'Bağlantı elemanlarını özellikleriyle eşleştir.',pairs:[['Cıvata ve somun','Sökülüp takılabilir'],['Perçin','Kalıcı, sökülmez'],['Kaynak','Metalleri eriterek birleştirir'],['Rondela','Cıvatanın altına konan pul']]},
  {t:'mc',q:'Robot sarsılırken somun gevşemesin. Ne kullanırız?',opts:['Kilitli somun (içinde plastik halka var)','Daha kısa cıvata','Bant'],a:0},
  {t:'info',h:'Sağa sıkı, sola gevşek',p:'Çoğu cıvata <b>saat yönünde</b> çevrilince sıkılır, <b>tersine</b> çevrilince gevşer.'},
  {t:'ayir',q:'Hangi iş saat yönünde, hangisi saatin tersi yönünde çevirerek yapılır?',kutular:['Saat yönü (sıkar)','Saatin tersi (gevşetir)'],ogeler:[['Cıvatayı sıkmak',0],['Somunu takarken',0],['Kavanoz kapağını kapatmak',0],['Cıvatayı sökmek',1],['Paslı somunu gevşetmek',1],['Kavanoz kapağını açmak',1]],tip:'Sağa sıkı, sola gevşek.'},
  {t:'type',q:'Bir cıvatayı saat yönünde 4 tur çevirdin, sonra saatin tersine 1 tur geri çevirdin. Cıvata net kaç tur sıkıldı? (sadece sayıyı yaz)',a:['3','üç','uc'],tip:'4 tur sıkıldı, 1 tur gevşedi: 4 − 1 = 3 tur.'},
  {t:'canli',sahne:'genel',kim:'kivilcim',boss:true,q:'BÜYÜK MEYDAN OKUMA: İki robot parçasını cıvatayla birleştiren programı kur! Dikkat: bazı kartlar tuzak.',adimlar:[{id:'hiz',t:'Delikleri hizala',i:'target'},{id:'civ',t:'Cıvatayı deliklerden geçir',i:'tools',hata:'Delikler hizalı değil! Cıvata tahtaya «tak» diye çarptı, geçemedi. Önce delikleri üst üste getirmeliydik.'},{id:'ron',t:'Rondelayı tak',i:'nut',hata:'Cıvata takılı değil ki! Rondela yuvarlanıp masanın altına kaçtı. Önce cıvatayı deliklerden geçirmeliydik.'},{id:'som',t:'Somunu tak ve sık',i:'nut'}],fazla:[{id:'cek',t:'Cıvatayı çekiçle çak',i:'tools',hata:'Cıvata çivi değil! Çekiçle vurunca vida dişleri ezildi, somun artık takılmıyor. Cıvata çevrilerek sıkılır.'},{id:'bant',t:'Somunu bantla yapıştır',i:'nut',hata:'Bant ilk sarsıntıda açıldı, parçalar ayrıldı! Somun cıvataya çevrilerek sıkılır.'}],tip:'Önce delikler hizalanır, cıvata geçer. Rondela somundan önce takılır, somun en son sıkılır.'}
 ]},
 {id:'mk12',rev:2,title:'Mekanik Yapılar ve Dayanıklılık',desc:'Taşıyıcı yapılar, yük ve dayanıklılık.',
  gorev:{h:'Şasiyi kur',p:'Kıvılcım-1’in iskeleti yamuluyor! Hafif ama sağlam bir şasi kurmamız gerek.',son:'Şasi hazır: hafif, sağlam ve üçgenli!'},ex:[
  {t:'tahmin',once:'mkKare',sonra:'mkKareC',q:'Kare çerçeveye köşeden köşeye çapraz bir çubuk ekliyoruz. Yandan itince ne olur?',opts:['Yamulmaz','Yine yamulur'],a:0,neden:'Çapraz çubuk kareyi iki üçgene böler. Üçgen şeklini korur, bu yüzden çerçeve yamulmaz.',tip:'Üçgen şeklini korur.'},
  {t:'info',fig:'sasi',h:'Taşıyıcı yapı',p:'Her makinenin bir <b>iskeleti</b> vardır. Robotta buna <b>şasi</b> denir. Motorlar, tekerlekler ve kol şasiye bağlanır.'},
  {t:'info',fig:'mkUcgen',h:'Üçgen sağlamdır',p:'Kare çerçeve bastırınca <b>yamulur</b>, üçgen ise şeklini <b>korur</b>.',adim:['Köprüler, vinçler ve elektrik direkleri bu yüzden üçgenlerden yapılır.','Üçgenlerden oluşan yapıya <b>kafes yapı</b> denir.']},
  {t:'ayir',q:'Robot yapımında hangi malzeme hafif, hangisi ağır ama çok sağlam?',kutular:['Hafif','Ağır ama çok sağlam'],ogeler:[['İçi boş alüminyum boru',0],['Plastik levha',0],['Ahşap çıta',0],['Çelik boru',1],['Demir levha',1],['Dökme demir parça',1]],tip:'Alüminyum ve plastik hafiftir. Çelik ve demir daha ağırdır ama çok sağlamdır.'},
  {t:'type',q:'Kare bir çerçeveye köşeden köşeye bir çapraz çubuk ekledin. Kare kaç üçgene bölündü? (sadece sayıyı yaz)',a:['2','iki'],tip:'Köşegen kareyi iki üçgene böler.'},
  {t:'match',q:'Malzemeleri özellikleriyle eşleştir.',pairs:[['Alüminyum','Hafif ve sağlam metal'],['Çelik','Çok sağlam ama ağır'],['Ahşap','Kolay işlenir, nemden bozulur'],['Plastik','Hafif, kolay şekil alır']]},
  {t:'mc',q:'Bir rafa çok fazla kitap koyduk ve raf ortasından eğildi. Ne olmuş?',opts:['Yük, rafın dayanabileceğinden fazla','Kitaplar çok hafif','Raf çok kalın'],a:0,tip:'Her yapı belli bir yüke kadar dayanır.'},
  {t:'canli',sahne:'genel',kim:'kivilcim',q:'Sağlam bir şasi kuran programı yaz ve Çalıştır!',adimlar:[{id:'olc',t:'Boruları ölçüp kes',i:'ruler'},{id:'cer',t:'Dikdörtgen çerçeveyi cıvatala',i:'nut',hata:'Borular ölçülüp kesilmedi, boyları birbirini tutmuyor! Çerçeve eğri büğrü oldu.'},{id:'cap',t:'Çapraz çubukla üçgenler oluştur',i:'tri',hata:'Çerçeve yokken çapraz çubuk havada kaldı! Üçgenler çerçevenin içine kurulur.'},{id:'dene',t:'Şasiyi bastırarak dene',i:'hand',hata:'Şasi daha bitmedi, bastırınca yamuldu gitti! Dikdörtgen tek başına yamulur; önce çerçeveyi kurup çapraz çubukla üçgenler oluşturmalıydık.'}],fazla:[{id:'bant',t:'Köşeleri bantla tuttur',i:'tools',hata:'Bant yük taşımaz! Şasiye bastırınca köşeler ayrıldı. Taşıyıcı yapılar cıvatayla bağlanır.'}],tip:'Önce ölç ve kes, sonra çerçeveyi kur. Üçgen yamulmaz, bu yüzden çapraz çubuk eklenir. En son dene.'},
  {t:'ayir',boss:true,q:'Hangi yapılar sağlam kalır, hangileri yamulabilir?',kutular:['Sağlam (üçgenli)','Yamulabilir (üçgensiz)'],ogeler:[['Elektrik direği (kafes)',0],['Vinç kolu',0],['Kafesli köprü',0],['Üç çubuklu üçgen çerçeve',0],['Dört çubuklu kare çerçeve',1],['Çapraz çubuğu olmayan dikdörtgen çerçeve',1]],tip:'Üçgen şeklini korur. Kare ve dikdörtgen yamulur, ancak çapraz çubukla güçlenir.'}
 ]}
]},
/* ===== 5. ÜNİTE ===== */
{id:'mk5',field:'mekanik',icon:'pen',title:'Tasarım ve Mühendislik Uygulamaları',desc:'Öğrendiklerimizi nasıl kullanırız?',badge:'Genç Mühendis',
 guide:[{h:'Mühendis gibi',p:'Mühendisler bir problemi çözmek için önce ihtiyacı belirler, sonra tasarım yapar, prototip oluşturur ve sonuçları test eder.'},
        {h:'Hepsi bir arada',p:'Bu ünitede önceki dört ünitede öğrendiklerini bir araya getirerek kendi mekanik tasarımını oluşturursun.'},
        {h:'Hata öğretir',p:'İlk deneme nadiren mükemmel olur. Test et, hatayı bul, geliştir, tekrar dene.'}],
 gloss:[
  ['Tasarım','Bir problemi çözmek için yapılan plan ve çizim.'],
  ['Taslak','Fikri hızlıca anlatan basit çizim.'],
  ['Prototip','Fikri denemek için yapılan hızlı ve ucuz ilk örnek.','Kartondan bir kol modeli'],
  ['Test','Tasarımın istenen işi yapıp yapmadığını denemek.'],
  ['Mühendislik döngüsü','Belirle, tasarla, yap, test et, geliştir. Sonra yeniden.']],
 lessons:[
 {id:'mk13',rev:2,title:'Mekanik Tasarıma Giriş',desc:'Problem belirleme, taslak çizme ve parça seçimi.',
  gorev:{h:'Yarışma robotunun planı',p:'Takım tasarım toplantısında! Anka ile problemi yazıp taslak çizeceğiz.',son:'Plan hazır. Kıvılcım-1 için hangi parçaların gerektiğini biliyoruz.'},ex:[
  {t:'tahmin',once:'mkProto',sonra:'mkProtoS',q:'Yeni robot kolu için ilk deneme hangisi olsun?',opts:['Kartondan prototip','Hemen pahalı metal','Hiç denemeden yarışma'],a:0,neden:'Karton ucuz ve hızlıdır. Hatayı erken görürsün ve metal parça boşa gitmez.',tip:'Önce ucuz ve hızlı prototip denenir.'},
  {t:'info',fig:'mkDongu',h:'Mühendis döngüsü',p:'Mühendisler hep aynı yolu izler. Her adımdan sonra öğrenip başa dönerler.',adim:['<b>Problemi belirle</b>, fikir bul ve <b>çiz</b>.','<b>Prototip</b> yap, <b>test et</b> ve <b>geliştir</b>.','Sonra döngü yeniden başlar.']},
  {t:'canli',sahne:'genel',kim:'kivilcim',q:'Mühendislik döngüsünü program olarak kur ve Çalıştır!',adimlar:[{id:'pro',t:'Problemi belirle',i:'magnify'},{id:'fik',t:'Fikir bul ve taslak çiz',i:'pen',hata:'Neyi çözdüğümüzü bilmeden çizmeye başladım: koca bir roket çizdim ama sorun kapının gıcırdamasıymış! Önce problemi belirlemeliydik.'},{id:'pro2',t:'Prototip yap',i:'tools',hata:'Plansız prototip! Parçaları rastgele yapıştırdım, ne olduğu belirsiz bir şey çıktı. Önce taslak çizmeliydik.'},{id:'test',t:'Test et',i:'check',hata:'Ortada test edilecek bir şey yok! Önce prototipi yapmalıyız.'},{id:'gel',t:'Geliştir',i:'reset',hata:'Neyi geliştireceğim? Test etmeden hangi kısmın kötü çalıştığını bilemem. Önce test!'}],tip:'Problem → fikir ve taslak → prototip → test → geliştirme. Sonra döngü yeniden başlar.'},
  {t:'mc',q:'Sınıfa bitki sulama makinesi yapacaksın. İlk adım hangisi?',opts:['Makinenin ne yapması gerektiğini yazmak','Hemen kesip yapıştırmak','Boyamak'],a:0},
  {t:'info',h:'Önce problem',p:'İyi tasarım doğru soruyla başlar. <b>Ne</b> yapmalı? <b>Hangi sınırlara</b> uymalı?',adim:['Robot <b>ne yapmalı</b>? Topu yakalamalı, rampayı çıkmalı.','<b>Sınırlar</b> neler? Boyut, ağırlık, para ve zaman.']},
  {t:'ayir',q:'Hangisi robotun yapması gereken iş, hangisi uyulacak sınır?',kutular:['Robot ne yapmalı?','Hangi sınırlara uymalı?'],ogeler:[['Topu yakalayabilmeli',0],['Rampayı tırmanabilmeli',0],['Yükü kaldırabilmeli',0],['Boyutu ölçü kutusuna sığmalı',1],['Ağırlığı sınırı geçmemeli',1],['Bütçeyi aşmamalı',1]],tip:'İş ne yapacağını, sınır ise nelere dikkat edeceğini söyler.'},
  {t:'match',q:'İhtiyaca uygun parçayı seç.',pairs:[['Ağır yükü kaldırmak','Büyük dişli oranı'],['Dönmeyi uzağa taşımak','Zincir veya kayış'],['Yükü yukarı çıkarmak','Eğik düzlem'],['Milin kolay dönmesi','Rulman']]},
  {t:'mc',q:'Taslağa neden ölçüler yazılır?',opts:['Parçalar doğru boyutta yapılsın diye','Çizim güzel görünsün diye','Hiçbir sebebi yok'],a:0},
  {t:'ayir',q:'Robotun ihtiyacına uygun parçayı seç.',kutular:['Güç lazım (tork)','Uzağa taşı','Sürtünmeyi azalt'],ogeler:[['Ağır kolu kaldırmak',0],['Büyük dişli oranı',0],['Motor tekerlekten uzak',1],['Zincir',1],['Mil çok ısınıyor',2],['Rulman ve yağ',2]],tip:'Güç için büyük oran, uzağa taşımak için zincir, sürtünme için rulman.'},
  {t:'canli',sahne:'genel',kim:'kivilcim',boss:true,q:'BÜYÜK MEYDAN OKUMA: Kıvılcım-1’e top kaldıran bir kol tasarlıyorsun. Mühendis gibi programı kur! Dikkat: tuzak kartlar var.',adimlar:[{id:'hed',t:'Hedefi yaz: kol 1 kg’lık topu kaldırmalı',i:'target'},{id:'tas',t:'Kolun taslağını ölçüleriyle çiz',i:'ruler',hata:'Hedef yokken çizdim: kol ne kadar yük kaldıracak, hiç bilmiyorum! Önce ölçülebilir bir hedef yazmalıydık.'},{id:'pro',t:'Kartondan prototip yap',i:'tools',hata:'Ölçüsüz kesilen kartonlar birbirine uymadı, kol yamuk çıktı! Önce taslağı ölçüleriyle çizmeliydik.'},{id:'test',t:'Topla test et, sonucu yaz',i:'check',hata:'Ortada kol yok ki! Topu elimle kaldırdım, bu test sayılmaz. Önce prototip yapılmalı.'},{id:'gel',t:'Dişli oranını büyütüp geliştir',i:'gear',hata:'Test etmeden dişliyi değiştirdim: neyin eksik olduğunu bilmeden kurcaladım! Önce testle sorunu bulmalıydık.'}],fazla:[{id:'boya',t:'Kolu güzelce boya',i:'pen',hata:'Kol pırıl pırıl oldu ama topu hâlâ kaldıramıyor! Boyamak tasarım döngüsünün bir adımı değil.'},{id:'uret',t:'Test etmeden 100 tane üret',i:'gear',hata:'100 kol üretildi ve hiçbiri denenmedi! Ya hepsi bozuksa? Test etmeden çoğaltmak büyük israf.'}],tip:'Önce problem ve ölçülebilir hedef, sonra taslak, prototip, test ve geliştirme.'}
 ]},
 {id:'mk14',rev:2,title:'Mekanik Sistem Tasarlama',desc:'Basit bir mekanizmayı tasarlama ve birleştirme.',
  gorev:{h:'Kıvılcım-1’i birleştir',p:'Parçalar hazır! Dişli, makara, kol ve şasiyi bir araya getirip robotu yapacağız.',son:'Kıvılcım-1 birleşti. Her parça kendi işini yapıyor!'},ex:[
  {t:'tahmin',once:'mkVinc',sonra:'mkVincS',q:'Motorun küçük dişlisi büyük dişliyi çeviriyor, çıkrık da ipi sarıyor. Yük nasıl kalkar?',opts:['Yavaş ama güçlü','Hızlı ama zayıf','Hiç kalkmaz'],a:0,neden:'Küçük dişli büyüğü çevirince büyük dişli yavaşlar ama torku artar. Ağır yükü kaldırmak için tam gereken şey bu.',tip:'Küçük dişli büyüğü çevirirse yavaş ama güçlü olur.'},
  {t:'info',fig:'mekanizma',h:'Parçalar birleşince',p:'<b>Mekanizma</b>, birlikte çalışan parçalardır. Örneğin vinçte her parçanın bir işi vardır.',adim:['Motor <b>mili</b> çevirir.','<b>Dişliler</b> hızı azaltıp gücü artırır.','<b>Çıkrık</b> ipi sarar, <b>makara</b> yükü kaldırır.']},
  {t:'order',q:'Oyuncak vincin hareket yolunu sırala.',lines:true,plain:true,items:['Motor döner','Küçük dişli büyük dişliyi çevirir','Mil çıkrığı döndürür','İp sarılır','Yük yukarı kalkar']},
  {t:'mc',q:'Vinç ağır yükü kaldıramıyor. Hangisi en iyi çözüm?',opts:['Dişli oranını büyütmek','Motoru daha hızlı yapmak','İpi kısaltmak'],a:0,tip:'Büyük oran yavaş ama güçlü döndürür.'},
  {t:'info',fig:'tmRobot',h:'Robot da bir mekanizmadır',p:'Robotta hepsi bir aradadır: <b>şasi</b>, <b>tekerlek</b>, <b>dişli</b>, <b>kol</b> ve <b>cıvata</b>.',adim:['<b>Şasi</b> iskeleti taşır, <b>tekerlek ve mil</b> yürütür.','<b>Dişliler</b> güç verir, <b>kol</b> bir kaldıraç gibi kalkar.','<b>Cıvatalar</b> her şeyi bir arada tutar.']},
  {t:'match',q:'Robot parçalarını öğrendiğin konularla eşleştir.',pairs:[['Robot kolu','Kaldıraç'],['Tekerlek dişli kutusu','Dişli oranı'],['Şasi','Taşıyıcı yapı'],['Tekerlek ekseni','Mil ve rulman']]},
  {t:'ayir',q:'Robot parçalarını konularına göre ayır.',kutular:['Kaldıraç ve makara','Dişli, kayış, zincir','Mil ve rulman'],ogeler:[['Robot kolu',0],['Palanga',0],['Dişli kutusu',1],['Zincir',1],['Tekerlek aksı',2],['Bilyeli yatak',2]],tip:'Kol kaldıraçtır. Dişli ve zincir hareket taşır. Mil ve rulman dönmeyi kolaylaştırır.'},
  {t:'type',q:'Dişli kutusunda motor dakikada 120 tur dönüyor. Oran 4 ise çıkış dakikada kaç tur döner? (sadece sayıyı yaz)',a:['30','otuz'],tip:'Oran 4 demek 4 kat yavaş: 120 ÷ 4 = 30.'},
  {t:'mc',q:'Kapıyı otomatik açan mekanizmada motor kapıdan uzakta. Hareketi nasıl taşırsın?',opts:['Zincir ya da kayışla','Bantla yapıştırarak','Taşıyamazsın'],a:0},
  {t:'kaydir',boss:true,q:'Vinç dişli kutusu: çıkış, motordan EN AZ 3 kat yavaş dönmeli. Ayarla!',sahne:'disli',bas:20,hedef:[60,60],tip:'Oran = çıkış dişi ÷ 20. En az 3 için çıkış 60 diş olmalı: 60 ÷ 20 = 3.'}
 ]},
 {id:'mk15',rev:2,title:'Test Etme ve Geliştirme',desc:'Tasarımı test etme, hataları bulma ve iyileştirme.',
  gorev:{h:'Yarışma öncesi test',p:'Yarışmaya az kaldı! Kıvılcım-1’i test edip sorunlarını bulacağız.',son:'Kıvılcım-1 yarışmaya hazır! Anka seninle gurur duyuyor.'},ex:[
  {t:'tahmin',once:'mkDegisim',sonra:'mkDegisimS',q:'Takım motoru, dişliyi ve tekerleği aynı anda değiştirdi. Robot hızlandı. Hangi değişikliğin işe yaradığını anlayabilir miyiz?',opts:['Hayır, anlayamayız','Evet, anlarız'],a:0,neden:'Üç şeyi birden değiştirince sebebi bilemeyiz. İyi test için her seferinde tek şeyi değiştir.',tip:'Her seferinde tek şeyi değiştir.'},
  {t:'info',h:'Test et',p:'<b>Test</b>, tasarımın istenen işi yapıp yapmadığını denemektir. Hedef sayıyla ölçülebilmeli.',adim:['Örnek hedef: “Vinç 500 gramı 30 cm kaldırmalı.”','Sonra dene ve sonucu yaz.']},
  {t:'mc',q:'Hangisi iyi bir test hedefidir?',opts:['Araba 2 metreyi 5 saniyede gitmeli','Araba güzel olmalı','Araba iyi çalışmalı'],a:0,tip:'İyi hedef ölçülebilir. Sayılarla kontrol edebilirsin.'},
  {t:'ayir',q:'Hangi hedef ölçülebilir, hangisi ölçülemez?',kutular:['Ölçülebilir hedef','Ölçülemez hedef'],ogeler:[['Araba 2 metreyi 5 saniyede gitsin',0],['Kol 500 gramı kaldırsın',0],['Robot 3 topu 10 saniyede taşısın',0],['Robot güzel görünsün',1],['Araba iyi çalışsın',1],['Robot hızlı olsun',1]],tip:'Sayı varsa ölçebilirsin. “Güzel”, “iyi” ve “hızlı” ölçülemez.'},
  {t:'type',q:'Araba 6 metreyi 3 saniyede gitti. Hızı saniyede kaç metre? (sadece sayıyı yaz)',a:['2','iki'],tip:'Hız = yol ÷ zaman = 6 ÷ 3 = 2 m/sn.'},
  {t:'info',h:'Hata öğretir',p:'İlk deneme nadiren mükemmeldir. <b>Neden</b> bozulduğunu bul, <b>tek şeyi</b> değiştir, yeniden dene.'},
  {t:'match',q:'Sorunları çözümleriyle eşleştir.',pairs:[['Kol yükü kaldıramıyor','Dişli oranını büyüt'],['Çerçeve yamuluyor','Çapraz çubukla üçgen yap'],['Cıvata gevşiyor','Kilitli somun kullan'],['Mil zor dönüyor','Rulman ekle']]},
  {t:'mc',q:'Arabanın tekerleği takılıyor. Ne yaparsın?',opts:['Sebebini bulup tek bir şeyi değiştirir, yeniden denerim','Hepsini çöpe atarım','Hiç denemem'],a:0},
  {t:'canli',sahne:'genel',kim:'kivilcim',q:'Kıvılcım-1 bozuldu! Sorunu çözen programı kur ve Çalıştır.',adimlar:[{id:'test',t:'Test et ve sonucu yaz',i:'check'},{id:'seb',t:'Sorunun sebebini bul',i:'magnify',hata:'Sorunu görmeden sebep aradım; büyüteçle boş odaya baktım! Önce test edip sonucu yazmalıydık.'},{id:'deg',t:'Tek bir şeyi değiştir',i:'tools',hata:'Sebebi bilmeden rastgele bir vida söktüm, robot daha da kötü oldu! Önce sebebi bulmalıydık.'},{id:'yen',t:'Yeniden test et',i:'reset'}],fazla:[{id:'hepsi',t:'Her şeyi aynı anda değiştir',i:'gear',hata:'Beş şeyi birden değiştirdim. Robot düzeldi ama hangisi işe yaradı, hiç bilmiyoruz! Her seferinde tek bir şey değiştirilir.'}],tip:'Önce test edip sorunu görürüz, sonra sebebini buluruz. Tek bir şeyi değiştirip yeniden test ederiz.'},
  {t:'ayir',q:'Kıvılcım-1’i yarışmaya hazırla: hangisi doğru test alışkanlığı, hangisi yanlış?',kutular:['Doğru alışkanlık','Yanlış alışkanlık'],ogeler:[['Tek şeyi değiştirip yeniden denemek',0],['Sonucu sayıyla yazmak',0],['Her denemeden sonra not almak',0],['Aynı anda her şeyi değiştirmek',1],['Sonucu hiç not etmemek',1],['İlk hatada tamamen vazgeçmek',1]],tip:'Tek değişiklik, ölçüm ve not: mühendis gibi test etmek.'},
  {t:'kaydir',boss:true,q:'BÜYÜK MEYDAN OKUMA: Test hedefi: Kıvılcım-1 kutuyu rampada 40 N’dan AZ kuvvetle çekmeli VE yol 3 m’yi geçmemeli. İki hedefi birden tutan açıyı bul!',sahne:'rampa',bas:60,hedef:[20,20],tip:'Açı küçülünce kuvvet azalır ama yol uzar. 20°’de 34 N ve 2,9 m: iki hedef de tutar. 25°’de kuvvet 42 N, 15°’de yol 3,9 m olur.'}
 ]}
]}
];
