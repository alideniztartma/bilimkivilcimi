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
 guide:[{h:'Mekanik nedir?',p:'Mekanik, hareketi ve kuvvetleri inceler.'},
        {h:'Her yerde',p:'Kapı kolu, bisiklet, oyuncak araba ve robotlar mekanikle çalışır.'},
        {h:'Bu ünitede',p:'Kuvveti, hareketi ve dengeyi öğreneceksin.'}],
 gloss:[
  ['Mekanik','Hareketi ve kuvvetleri inceleyen bilim.'],
  ['Kuvvet','İtme ya da çekme. Newton (N) ile ölçülür.','Kapıyı itmek bir kuvvettir.'],
  ['Hareket','Bir cismin yerinin değişmesi.'],
  ['Hız','Belli bir sürede gidilen yol.','Saatte 60 km giden araba'],
  ['Denge','Kuvvetler eşit olunca cismin devrilmeden durması.']],
 lessons:[
 {id:'mk01',rev:2,title:'Mekanik Nedir?',desc:'Mekanik ne demek, nerede var?',ex:[
  {t:'info',fig:'tmMakine',h:'Mekanik nedir?',p:'<b>Mekanik</b>, hareketi ve <b>kuvvetleri</b> inceler. Topun neden yuvarlandığını mekanik anlatır.'},
  {t:'tahmin',once:'mkItme',sonra:'mkItmeS',q:'Top ve küpü aynı güçle itiyoruz. Hangisi daha uzağa gider?',opts:['Top','Küp','İkisi aynı yere'],a:0,neden:'Top yuvarlanır, kolay gider. Küp yerde kayar ve çabuk durur. Robotlarda bu yüzden tekerlek var.',tip:'Yuvarlanan cisim, kayan cisimden kolay gider.'},
  {t:'mc',q:'Mekanik neyi inceler?',opts:['Hareketi ve kuvvetleri','Bitkilerin büyümesini','Yıldızların rengini'],a:0},
  {t:'mc',q:'Bir topa vurunca neden yuvarlanır?',opts:['Ona kuvvet uyguladığımız için','Top üşüdüğü için','Top kendi karar verdiği için'],a:0,tip:'Cisimler kendi kendine hareket etmez. Bir kuvvet gerekir.'},
  {t:'info',h:'Etrafımız mekanik dolu',p:'Kapı kolu, makas, bisiklet ve salıncak mekaniktir. Robotun kolu ve tekerleği de öyle.'},
  {t:'ayir',q:'Hangileri mekanik sistem?',kutular:['Mekanik sistem','Mekanik değil'],ogeler:[['Bisiklet',0],['Kapı kolu',0],['Makas',0],['Robot kolu',0],['Bir şiir',1],['Duvardaki resim',1]],tip:'Mekanik sistemde itilen, çekilen ya da dönen parça vardır.'},
  {t:'match',q:'Her şeyi yaptığı işle eşleştir.',pairs:[['Bisiklet','Pedalı tekerleğe aktarır'],['Makas','Kâğıdı keser'],['Kapı kolu','Kilidi açar'],['Salıncak','İleri geri sallanır']]},
  {t:'type',q:'Bir oyuncak arabanın 4 tekerleği var. 3 araba kaç tekerlek eder? (sadece sayıyı yaz)',a:['12','on iki','oniki'],tip:'3 × 4 = 12'},
  {t:'type',q:'Bilmece: Hareketi ve kuvvetleri inceleyen bilimin adı ne?',a:['mekanik'],tip:'Bu ünitenin adında saklı!'},
  {t:'order',q:'Bisiklet nasıl ilerler? Sırala.',lines:true,plain:true,items:['Pedala basarsın','Zincir döner','Arka tekerlek döner','Bisiklet ilerler']},
  {t:'ayir',boss:true,q:'Robotun parçalarını ayır: hangisi hareket eder, hangisi sabit durur?',kutular:['Hareket eden parça','Sabit parça'],ogeler:[['Tekerlek',0],['Robot kolu',0],['Motor mili',0],['Şasi (iskelet)',1],['Pil kutusu',1],['Cıvata başı',1]],tip:'Tekerlek, kol ve mil döner ya da kalkar. Şasi yerinde durur.'}
 ]},
 {id:'mk02',rev:2,lab:'atis',title:'Kuvvet Nedir?',desc:'İtme, çekme ve kuvvetin etkileri.',ex:[
  {t:'info',fig:'tmKuvvet',h:'İtmek ve çekmek',p:'<b>Kuvvet</b>, itmek ya da çekmektir. Birimi <b>newton</b>, kısaca N.'},
  {t:'ayir',q:'Hangisinde itme, hangisinde çekme var?',kutular:['İtme','Çekme'],ogeler:[['Topa vurmak',0],['Çekmeceyi açmak',1],['Zilin düğmesine basmak',0],['Kovayı kuyudan çekmek',1],['Alışveriş arabasını sürmek',0],['Mıknatısın çiviyi çekmesi',1]],tip:'Cismi uzaklaştırıyorsan itiyorsun. Kendine getiriyorsan çekiyorsun.'},
  {t:'info',h:'Kuvvet ne yapar?',p:'Kuvvet cismi <b>harekete geçirir</b>, <b>durdurur</b>, <b>yönünü</b> ya da <b>şeklini</b> değiştirir.',adim:['Topa vurunca top fırlar.','Kaleci tutunca top durur.','Hamuru sıkınca şekli değişir.']},
  {t:'match',q:'Olayı kuvvetin etkisiyle eşleştir.',pairs:[['Duran topa vurmak','Harekete geçirir'],['Kalecinin topu tutması','Durdurur'],['Topa kafa vurmak','Yönünü değiştirir'],['Hamuru sıkmak','Şeklini değiştirir']]},
  {t:'mc',q:'Yerçekimi de bir kuvvettir. Topu bırakınca ne olur?',opts:['Yere düşer','Havada kalır','Yukarı uçar'],a:0,tip:'Dünya her şeyi kendine çeker. Buna yerçekimi denir.'},
  {t:'tahmin',once:'mkKutuEsit',sonra:'mkKutuEsitS',q:'İki robot kutuyu eşit kuvvetle, ZIT yönden itiyor. Kutu ne yapar?',opts:['Yerinde kalır','Sağa kayar','Sola kayar'],a:0,neden:'Eşit ve zıt kuvvetler birbirini götürür. Kutu kıpırdamaz.',tip:'Eşit ve zıt kuvvetler birbirini götürür.'},
  {t:'tahmin',once:'mkKutuAyni',sonra:'mkKutuAyniS',q:'Şimdi iki robot AYNI yöne itiyor: 30 N ve 20 N. Toplam kaç N?',opts:['50 N','10 N','30 N'],a:0,neden:'Aynı yöndeki kuvvetler toplanır: 30 + 20 = 50 N.',tip:'Aynı yöndeki kuvvetler toplanır.'},
  {t:'fill',q:'Boşluğu doldur.',code:'Kuvvetin birimi ___ (N)',opts:['newton','metre','kilogram'],a:0},
  {t:'type',q:'Halat çekmede sağ takım 60 N, sol takım 45 N çekiyor. Sağ takım kaç N fazla çekiyor?',a:['15','on beş','onbeş'],tip:'Zıt kuvvetlerde fark alınır: 60 − 45 = 15.'},
  {t:'ayir',boss:true,q:'Robot yarışırken kuvvet ne yaptı? Doğru kutuya koy.',kutular:['Harekete geçirdi','Durdurdu','Şeklini değiştirdi'],ogeler:[['Motor çalıştı, robot kıpırdadı',0],['Robot duran topa çarptı, top yuvarlandı',0],['Robot topu yakaladı, top durdu',1],['Fren yapınca robot durdu',1],['Süngerli tampon ezildi',2],['Sıkışan top biraz basıldı',2]],tip:'Kuvvet cismi başlatır, durdurur ya da şeklini bozar.'}
 ]},
 {id:'mk03',rev:2,lab:'kaldirac',title:'Hareket ve Denge',desc:'Hareket, hız ve denge.',ex:[
  {t:'info',fig:'mkHareket',h:'Hareket ve hız',p:'Yeri değişen cisim <b>hareket</b> eder. <b>Hız = yol ÷ zaman</b>.'},
  {t:'type',q:'Bir robot 10 saniyede 50 metre gidiyor. Saniyede kaç metre gider? (sadece sayıyı yaz)',a:['5','beş'],tip:'50 ÷ 10 = 5.'},
  {t:'mc',q:'İki koşucu aynı yolu koşuyor. Ali 20, Ece 25 saniyede bitiriyor. Kim daha hızlı?',opts:['Ali','Ece','İkisi eşit'],a:0,tip:'Aynı yolu kısa sürede giden daha hızlıdır.'},
  {t:'fill',q:'Hız formülünü tamamla.',code:'hız = yol ÷ ___',opts:['zaman','ağırlık','renk'],a:0},
  {t:'info',h:'Denge',p:'Kuvvetler eşitse cisim <b>dengede</b> kalır. Geniş ve alçak cisim zor devrilir.'},
  {t:'tahmin',once:'mkDevril',sonra:'mkDevrilS',q:'Zemin eğiliyor. Hangi robot önce devrilir?',opts:['Dar ve uzun robot','Geniş ve alçak robot','İkisi aynı anda'],a:0,neden:'Dar ve uzun robotun ağırlığı yukarıda, tabanı dar. Biraz eğilince devrilir.',tip:'Tabanı geniş ve alçak olan cisim dengede kalır.'},
  {t:'lever',q:'Solda 30 kg\'lık Ece 2. delikte. 30 kg\'lık Can\'ı sağda nereye oturtursun?',left:[30,2],right:30},
  {t:'lever',q:'Tahterevalliyi dengele! 30 kg\'lık kutuyu sağda hangi deliğe koyarsın?',left:[20,3],right:30,tip:'20 × 3 = 60. Sağda da 60 olmalı: 30 × 2.'},
  {t:'ayir',q:'Hangisi hareketi, hangisi dengeyi anlatıyor?',kutular:['Hareket','Denge'],ogeler:[['Yuvarlanan top',0],['Koşan robot',0],['Hız = yol ÷ zaman',0],['Eşit ağırlıklı tahterevalli',1],['Yerinde duran masa',1],['Geniş tabanlı robot devrilmez',1]],tip:'Hareket yer değiştirmektir. Dengede cisim devrilmez.'},
  {t:'canli',sahne:'genel',kim:'kivilcim',q:'Robotu devrilmez yapan programı kur ve Çalıştır!',adimlar:[{id:'agir',t:'En ağır parçayı en alta koy',i:'weight'},{id:'taban',t:'Tabanı genişlet',i:'wide',on:[]},{id:'dene',t:'Eğik zeminde dene',i:'tri',on:[0,1],hata:'Robot hazır değildi. Tepesi ağır, tabanı dar. Güm, devrildi!'},{id:'alcalt',t:'Devrilirse ağırlığı daha da alçalt',i:'arrowU',on:[2],hata:'Neyi düzelteceğimi bilmiyorum. Önce eğik zeminde denemeliyiz.'}],fazla:[{id:'kule',t:'Pili robotun en tepesine koy',i:'battery',hata:'Pil en tepede! Robot sallandı ve devrildi. Ağır parça alta konur.'}],tip:'Ağırlık aşağıda, taban geniş olsun. Sonra dene.'},
  {t:'ayir',boss:true,q:'Hangi robot zor devrilir, hangisi kolay?',kutular:['Zor devrilir','Kolay devrilir'],ogeler:[['Geniş tabanlı robot',0],['Pili en altta olan robot',0],['Alçak ve yayvan robot',0],['Dar ve çok uzun robot',1],['Pili en üstte olan robot',1],['Tek tekerlekli robot',1]],tip:'Geniş taban ve alçak ağırlık dengeyi artırır.'}
 ]},
 {id:'mkg1',rev:2,title:'Görev: Oyun parkı',desc:'Parktaki her şey mekanik!',ex:[
  {t:'info',h:'Parka gidiyoruz!',p:'Anka ile Hatay\'daki oyun parkındayız. Salıncaktan kaydırağa her şey mekanik!'},
  {t:'match',q:'Oyuncağı içindeki mekanikle eşleştir.',pairs:[['Salıncak','İleri geri hareket'],['Tahterevalli','Denge'],['Kaydırak','Yerçekimiyle kayma'],['Dönme dolap','Dönme hareketi']]},
  {t:'mc',q:'Salıncakta seni ileri iten nedir?',opts:['Bir kuvvet (itme)','Rüzgârın rengi','Hiçbir şey'],a:0},
  {t:'type',q:'Kaydıraktan 4 metreyi 2 saniyede kaydın. Saniyede kaç metre?',a:['2','iki'],tip:'4 ÷ 2 = 2.'},
  {t:'lever',q:'Ayşe (30 kg) solda 4. delikte. Mert (40 kg) nereye oturmalı?',left:[30,4],right:40},
  {t:'line',q:'Hangisinde topa kuvvet uygulanmıyor?',lines:['Topa vurmak','Topu tutmak','Topa sadece bakmak','Topu fırlatmak'],a:[2],plain:true},
  {t:'mc',q:'Halat çekmede iki takım da 50 N çekiyor. Halat ne olur?',opts:['Yerinde kalır','Sağa gider','Sola gider'],a:0,tip:'Eşit ve zıt kuvvetler birbirini götürür.'},
  {t:'mc',q:'Hangi oyuncak daha zor devrilir?',opts:['Geniş tabanlı kum kovası','Tek ayaklı uzun direk'],a:0},
  {t:'order',boss:true,q:'Salıncakta sallanmayı sırala.',lines:true,plain:true,items:['Salıncağa otur','Ayaklarınla geriye it','Bacaklarını ileri uzat','Salıncak ileri gider']}
 ]}
],
 kupa:[
  {t:'mc',q:'Hangisi bir kuvvet örneğidir?',opts:['Kapıyı itmek','Kitap okumak','Şarkı dinlemek','Uyumak'],a:0},
  {t:'mc',q:'Kuvvetin birimi nedir?',opts:['Newton','Metre','Saniye','Litre'],a:0},
  {t:'mc',q:'Bir araba 100 metreyi 20 saniyede gidiyor. Saniyede kaç metre gider?',opts:['5','20','100','2000'],a:0},
  {t:'mc',q:'Topu yere düşüren kuvvet hangisi?',opts:['Yerçekimi','Rüzgâr','Mıknatıs','Sürtünme'],a:0},
  {t:'mc',q:'Hangi masa daha zor devrilir?',opts:['Geniş ve alçak masa','Dar ve yüksek masa','Tek ayaklı masa','Hepsi aynı'],a:0},
  {t:'type',q:'Aynı yöne 25 N ve 15 N itiliyor. Toplam kaç N?',a:['40','kırk','kirk']}
 ]},
/* ===== 2. ÜNİTE ===== */
{id:'mk2',field:'mekanik',icon:'lever',ord:5.2,title:'Kuvvet ve Basit Makineler',desc:'Kuvveti nasıl daha iyi kullanırız?',badge:'Kuvvet Ustası',
 guide:[{h:'Basit makineler',p:'Basit makineler ağır yükü kolay kaldırmamızı sağlar. Kuvvetin yönünü ya da büyüklüğünü değiştirirler.'},
        {h:'Bedava kazanç yok',p:'Az kuvvet harcarsın ama daha uzun yol gidersin.'},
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
 {id:'mk04',rev:2,lab:'kaldirac',title:'Kaldıraçlar',desc:'Destek noktası, kuvvet kolu, yük kolu.',ex:[
  {t:'info',fig:'mkKaldirac',h:'Kaldıraç',p:'<b>Kaldıraç</b>, bir noktada dönen çubuktur. Bu noktaya <b>destek noktası</b> denir.',adim:['Kuvvet ile destek arası <b>kuvvet kolu</b>dur.','Yük ile destek arası <b>yük kolu</b>dur.']},
  {t:'match',q:'Kaldıracın parçalarını eşleştir.',pairs:[['Destek noktası','Çubuğun döndüğü yer'],['Kuvvet kolu','Kuvvet ile destek arası'],['Yük kolu','Yük ile destek arası']]},
  {t:'spot',q:'Kaldıracın destek noktasına dokun.',img:'mkKaldirac',spots:[[60,100,'Yük'],[120,150,'Destek noktası'],[312,92,'Kuvvet']],a:1,tip:'Çubuğun üzerinde döndüğü üçgen.'},
  {t:'info',h:'Uzun kol, az kuvvet',p:'Kuvvet kolu uzunsa az kuvvet yeter. Kural: <b>kuvvet × kuvvet kolu = yük × yük kolu</b>.'},
  {t:'tahmin',once:'mkTahtA',sonra:'mkTahtB',q:'Solda 2 kg, 4 birim uzakta. Sağdaki 1 kg\'ı 8 birim uzağa koyarsak ne olur?',opts:['Denge olur','Sol taraf yine iner','Sağ taraf iner'],a:0,neden:'Sol: 2 × 4 = 8. Sağ: 1 × 8 = 8. Eşit olunca denge olur.',tip:'Ağırlık × uzaklık eşitse denge olur.'},
  {t:'kaydir',q:'1 kg\'lık kutuyu kaydır: tahterevalliyi dengele!',sahne:'kaldirac',bas:2,hedef:[8,8],tip:'Sol: 2 × 4 = 8. Sağ da 8 olmalı: 1 × 8.'},
  {t:'mc',q:'Ağır bir taşı kaldıraçla kaldıracaksın. En kolayı hangisi?',opts:['Destek noktasını taşa yaklaştırmak','Destek noktasını kendine yaklaştırmak','Çubuğu kısaltmak'],a:0,tip:'Destek taşa yaklaşınca senin kolun uzar. Uzun kol az kuvvet ister.'},
  {t:'fill',q:'Yük 100 N, yük kolu 1 m, kuvvet kolu 4 m. Kaç N kuvvet gerekir?',code:'kuvvet × 4 = 100 × 1\nkuvvet = ___',opts:['25','400','100'],a:0,tip:'100 ÷ 4 = 25 N.'},
  {t:'lever',q:'Kaldıracı dengele: 20 kg\'lık ağırlığı sağda hangi deliğe koyarsın?',left:[30,2],right:20},
  {t:'mc',q:'Kaldıraç az kuvvetle iş yaptırıyor. Karşılığında ne kaybederiz?',opts:['Elimiz daha uzun yol gider','Hiçbir şey kaybetmeyiz','Yük ağırlaşır'],a:0,tip:'Kuvvetten kazanırsın, yoldan kaybedersin.'},
  {t:'lever',q:'Baban (40 kg) solda 1. delikte. Sen 20 kg\'sın. Nereye oturmalısın?',left:[40,1],right:20,tip:'Hafif olan uzağa oturur: 40 × 1 = 20 × 2.'},
  {t:'ayir',boss:true,q:'Kaldıraçları ayır: ortada ne var?',kutular:['Destek ortada','Yük ortada','Kuvvet ortada'],ogeler:[['Tahterevalli',0],['Makas',0],['El arabası',1],['Fındıkkıran',1],['Cımbız',2],['Olta kamışı',2]],tip:'El arabasında teker destektir, yük ortadadır. Cımbızda parmaklar ortadan bastırır.'}
 ]},
 {id:'mk05',rev:2,title:'Makaralar',desc:'Sabit ve hareketli makara.',ex:[
  {t:'info',fig:'mkMakara',h:'Makara',p:'<b>Makara</b>, üzerinden ip geçen tekerlektir. <b>Sabit makara</b> yerinden oynamaz, sadece kuvvetin <b>yönünü</b> değiştirir.'},
  {t:'mc',q:'Bayrak direğinde ipi aşağı çekince bayrak yukarı çıkar. Burada hangi makara var?',opts:['Sabit makara','Hareketli makara','Makara yok'],a:0},
  {t:'fill',q:'Sabit makarayla 30 N yük kaldırıyorsun. Kaç N çekersin?',code:'kuvvet = ___ N',opts:['30','15','60'],a:0,tip:'Sabit makara kuvveti azaltmaz.'},
  {t:'tahmin',once:'mkHMak',sonra:'mkHMakS',q:'80 N\'luk yükü hareketli makarayla kaldırıyoruz. İpi kaç N ile çekeriz?',opts:['40 N','80 N','160 N'],a:0,neden:'Yükü iki ip birlikte taşır. Her ip yarısını çeker: 80 ÷ 2 = 40 N.',tip:'Hareketli makara kuvveti yarıya indirir.'},
  {t:'info',h:'Hareketli makara',p:'<b>Hareketli makara</b> yükle birlikte çıkar. Kuvvet yarıya iner ama ipi <b>2 kat</b> uzun çekersin.'},
  {t:'spot',q:'Kuvveti yarıya indiren makaraya dokun.',img:'mkMakara',spots:[[90,78,'Sabit makara'],[270,120,'Hareketli makara']],a:1,tip:'Yükle birlikte yukarı çıkan makara.'},
  {t:'mc',q:'Hareketli makarayla yükü 1 metre kaldıracaksın. İpi ne kadar çekersin?',opts:['2 metre','1 metre','Yarım metre'],a:0,tip:'Kuvvet yarıya iner, yol 2 katına çıkar.'},
  {t:'match',q:'Makara türlerini eşleştir.',pairs:[['Sabit makara','Yönü değiştirir'],['Hareketli makara','Kuvveti yarıya indirir'],['Palanga','Çok makara, kuvvet çok azalır']]},
  {t:'ayir',q:'Hangi özellik hangi makaranın?',kutular:['Sabit makara','Hareketli makara'],ogeler:[['Bayrak direğindeki makara',0],['Yerinden kıpırdamaz',0],['Sadece yönü değiştirir',0],['Yükle birlikte yukarı çıkar',1],['Kuvveti yarıya indirir',1],['İpi 2 kat uzun çekersin',1]],tip:'Sabit makara yön değiştirir. Hareketli makara kuvveti azaltır.'},
  {t:'type',q:'İki hareketli makaralı palanga kuvveti 4\'e böler. 200 N yük için kaç N gerekir?',a:['50','elli'],tip:'200 ÷ 4 = 50 N.'},
  {t:'ayir',boss:true,q:'Hangisinde aynı kuvvet, hangisinde yarı kuvvet gerekir?',kutular:['Aynı kuvvet (sadece yön)','Yarı kuvvet'],ogeler:[['Yük 60 N, çekme 60 N',0],['Yük 60 N, çekme 30 N',1],['Bayrağı çeken makara',0],['Vinç kancasındaki hareketli makara',1],['Perdeyi çeken sabit makara',0],['Yük 100 N, çekme 50 N',1]],tip:'Sabit makarada kuvvet aynı kalır. Hareketli makarada yarıya iner.'}
 ]},
 {id:'mk06',rev:2,title:'Eğik Düzlem ve Diğer Basit Makineler',desc:'Rampa, çıkrık ve vida.',ex:[
  {t:'info',fig:'mkEgik',h:'Eğik düzlem',p:'<b>Eğik düzlem</b> bir rampadır. Rampa uzun ve yatıksa az kuvvet gerekir, ama yol uzar.'},
  {t:'tahmin',once:'mkRampaIki',sonra:'mkRampaIkiS',q:'Kutuyu aynı yüksekliğe çıkaracağız. Hangi rampada daha az kuvvet gerekir?',opts:['Uzun ve yatık rampa','Kısa ve dik rampa','İkisi aynı'],a:0,neden:'Yatık rampada yol uzun ama kuvvet az. Dik rampada yol kısa ama kuvvet çok.',tip:'Uzun yol, az kuvvet.'},
  {t:'kaydir',q:'Rampa açısını ayarla: kutuyu 30 N\'dan az kuvvetle çek!',sahne:'rampa',bas:45,hedef:[5,15],tip:'Açı küçülünce kuvvet azalır, yol uzar. 15° ve altında kuvvet 30 N\'un altına iner.'},
  {t:'mc',q:'Engelli rampası neden uzun ve yatıktır?',opts:['Tekerlekli sandalye az kuvvetle çıksın diye','Daha çok yer kaplasın diye','Süs olsun diye'],a:0},
  {t:'info',fig:'mkCikrik',h:'Çıkrık',p:'<b>Çıkrık</b>, büyük bir kolu küçük bir silindire bağlar. Kol büyük daire çizer, bu yüzden az kuvvet yeter.'},
  {t:'mc',q:'Hangisi çıkrığa örnektir?',opts:['Kuyudan kova çeken kollu silindir','Kaydırak','Makas'],a:0},
  {t:'info',fig:'tmVida',h:'Vida',p:'<b>Vida</b>, silindire sarılmış bir rampadır. Kavanoz kapağı da bir vidadır!'},
  {t:'mc',q:'Vidayı tahtaya batırmak için ne yaparsın?',opts:['Çevirirsin','Çekiçle vurursun','Üzerine bastırırsın'],a:0,tip:'Vida çevrildikçe ilerler.'},
  {t:'ayir',q:'Hangi örnek hangi basit makine?',kutular:['Eğik düzlem','Çıkrık','Vida'],ogeler:[['Kamyona yük çıkaran tahta',0],['Dağdaki virajlı yol',0],['Kuyuda ipi saran kol',1],['El ile çevrilen ip sarma kolu',1],['Şişe kapağı',2],['Cıvata',2]],tip:'Dağ yolu da bir rampadır. Virajlar yolu uzatır, eğimi azaltır.'},
  {t:'ayir',q:'Az kuvvet mi, çok kuvvet mi?',kutular:['Az kuvvet, uzun yol','Çok kuvvet, kısa yol'],ogeler:[['Yatık rampa',0],['Uzun saplı anahtar',0],['İpi 2 kat çekip yarı kuvvet',0],['Dik rampa',1],['Kısa saplı anahtar',1],['Yükü dik kaldırmak',1]],tip:'Kuvvetten kazanırsan yoldan kaybedersin.'},
  {t:'kaydir',boss:true,q:'Robotun motoru en fazla 60 N çeker. Rampayı en kısa yap ama robot çıkabilsin!',sahne:'rampa',bas:5,hedef:[35,35],tip:'Açı büyüdükçe yol kısalır ama kuvvet artar. 35°\'de 57 N: motor yeter. 40°\'de 64 N: yetmez.'}
 ]},
 {id:'mkg2',rev:2,title:'Görev: Taşınma günü',desc:'Basit makinelerle ağır eşyaları taşı.',ex:[
  {t:'info',h:'Ağır işler!',p:'Komşumuz taşınıyor, eşyalar çok ağır. Basit makineler bize yardım edecek!'},
  {t:'match',q:'İşi doğru basit makineyle eşleştir.',pairs:[['Kamyona koli çıkarmak','Eğik düzlem'],['Bayrağı direğe çekmek','Sabit makara'],['Taşı yerinden oynatmak','Kaldıraç'],['Kuyudan su çekmek','Çıkrık']]},
  {t:'type',q:'Hareketli makarayla 120 N\'luk koliyi kaldırıyorsun. Kaç N çekersin?',a:['60','altmış','altmis'],tip:'120 ÷ 2 = 60.'},
  {t:'mc',q:'Rampayı iki kat uzattık. Ne olur?',opts:['Daha az kuvvet gerekir, yol uzar','Daha çok kuvvet gerekir','Hiçbir şey değişmez'],a:0},
  {t:'fill',q:'Kaldıraçla 200 N\'luk dolabı kaldır. Yük kolu 1 m, kuvvet kolu 4 m.',code:'kuvvet × 4 = 200 × 1\nkuvvet = ___ N',opts:['50','800','200'],a:0},
  {t:'lever',q:'60 kg\'lık dolap solda 2. delikte. 30 kg\'lık ağırlığı nereye koyarsın?',left:[60,2],right:30},
  {t:'line',q:'Hangi bilgi YANLIŞ?',lines:['Basit makineler işi kolaylaştırır','Kuvvetten kazanırsak yoldan kaybederiz','Basit makineler enerjiyi bedava çoğaltır'],a:[2],plain:true},
  {t:'mc',q:'El arabasında yük nerededir?',opts:['Tekerlek ile kollar arasında','Tekerleğin önünde','Kolların ucunda'],a:0,tip:'El arabasında destek tekerlektir. Yük ortada durur.'},
  {t:'type',q:'Palanga kuvveti 4\'e bölüyor. 400 N\'luk piyano için kaç N gerekir?',a:['100','yüz','yuz'],tip:'400 ÷ 4 = 100.'},
  {t:'mc',boss:true,q:'Basit makinelerin en büyük faydası ne?',opts:['Az kuvvetle büyük iş yapmak','İşi daha uzun sürdürmek','Eşyaları hafifletmek'],a:0}
 ]}
],
 kupa:[
  {t:'mc',q:'Kaldıracın döndüğü noktaya ne denir?',opts:['Destek noktası','Yük kolu','Makara','Kasnak'],a:0},
  {t:'mc',q:'Sabit makara ne işe yarar?',opts:['Kuvvetin yönünü değiştirir','Kuvveti yarıya indirir','Yükü hafifletir','Yolu kısaltır'],a:0},
  {t:'mc',q:'Hangi rampa daha az kuvvet ister?',opts:['Uzun ve yatık','Kısa ve dik','Dikey','İkisi aynı'],a:0},
  {t:'mc',q:'Kavanoz kapağı hangi basit makinedir?',opts:['Vida','Kaldıraç','Makara','Çıkrık'],a:0},
  {t:'mc',q:'Hareketli makarayla 1 m kaldırmak için ipi kaç m çekersin?',opts:['2','1','0,5','4'],a:0},
  {t:'type',q:'Yük 90 N, yük kolu 1 m, kuvvet kolu 3 m. Kaç N kuvvet gerekir?',a:['30','otuz']}
 ]},
/* ===== 3. ÜNİTE ===== */
{id:'mk3',field:'mekanik',icon:'gear',title:'Dişliler ve Hareket Aktarımı',desc:'Hareket bir parçadan ötekine nasıl geçer?',badge:'Dişli Ustası',
 guide:[{h:'Hareketi aktarmak',p:'Dişli, kayış ve zincir hareketi bir parçadan ötekine taşır.'},
        {h:'Dişli oranı',p:'Oran = çevrilen dişlinin dişi ÷ çeviren dişlinin dişi. Oran 3 ise 3 kat yavaş ama 3 kat güçlü döner.'},
        {h:'Her yerde',p:'Robotlarda, bisikletlerde ve saatlerde bu sistemler var.'}],
 gloss:[
  ['Dişli','Kenarında dişler olan çark.'],
  ['Ara dişli','İki dişlinin arasına konup yönü düzelten dişli.'],
  ['Dişli oranı','Çevrilen dişlinin dişi ÷ çeviren dişlinin dişi.','36 ÷ 12 = 3'],
  ['Tork','Döndürme gücü. Oran büyürse tork artar, hız azalır.'],
  ['Kasnak','Üzerinden kayış geçen tekerlek.'],
  ['Kayış','İki kasnağı bağlayan esnek bant.'],
  ['Zincir','Dişlileri bağlayan, kaymayan halkalı bağlantı.','Bisiklet zinciri']],
 lessons:[
 {id:'mk07',rev:2,title:'Dişlileri Tanıyalım',desc:'Dişli nedir, nasıl döner?',ex:[
  {t:'info',fig:'tmDisliEs',h:'Dişli nedir?',p:'<b>Dişli</b>, kenarında dişler olan bir çarktır. Biri dönünce dişleri öbürünü çevirir.'},
  {t:'mc',q:'Birbirine geçmiş iki dişliden biri saat yönünde dönüyor. Öbürü nasıl döner?',opts:['Saatin tersi yönünde','Saat yönünde','Hiç dönmez'],a:0,tip:'Birbirine dokunan dişliler ters yönde döner.'},
  {t:'ayir',q:'Hangilerinin içinde dişli var?',kutular:['Dişli var','Dişli yok'],ogeler:[['Mekanik saat',0],['Bisikletin vitesi',0],['El mikseri',0],['Çekiç',1],['Bardak',1],['Salıncak',1]],tip:'Saat, vites ve mikserde dönen dişliler var.'},
  {t:'info',fig:'mkAraDisli',h:'Ara dişli',p:'İki dişlinin arasına konan dişliye <b>ara dişli</b> denir. İlk ve son dişli aynı yöne döner.'},
  {t:'tahmin',once:'mkDisli4',sonra:'mkDisli4S',q:'Dört dişli yan yana. 1. dişli saat yönünde dönüyor. 4. dişli nasıl döner?',opts:['Saatin tersi yönünde','Saat yönünde','Dönmez'],a:0,neden:'Yön her dişlide değişir: saat, ters, saat, ters.',tip:'Yön her dişlide değişir.'},
  {t:'gear',q:'Dört dişli yan yana. Turuncu dişli hangi yöne döner?',teeth:[20,14,20,14],ask:'dir',target:3,first:1},
  {t:'gear',q:'Bu sefer ilk dişli ters dönüyor. Turuncu dişli hangi yöne döner?',teeth:[16,24,12,20,16],ask:'dir',target:4,first:-1},
  {t:'match',q:'Dişli örneklerini eşleştir.',pairs:[['Bisiklet','Pedal dişlisi'],['Mekanik saat','Akrep ve yelkovanı döndürür'],['Mikser','Çırpıcıları çevirir'],['Robot','Motoru tekerleğe bağlar']]},
  {t:'mc',q:'Dişlilerin dişleri neden var?',opts:['Birbirini kaymadan çevirsinler diye','Süs olsun diye','Hafif olsunlar diye'],a:0},
  {t:'fill',q:'Kuralı tamamla.',code:'Birbirine geçen iki dişli\n___ yönlere döner.',opts:['zıt','aynı','rastgele'],a:0},
  {t:'ayir',boss:true,q:'6 dişli yan yana. 1. dişli saat yönünde dönüyor. Hangisi hangi yöne döner?',kutular:['Saat yönü','Saatin tersi'],ogeler:[['1. dişli',0],['2. dişli',1],['3. dişli',0],['4. dişli',1],['5. dişli',0],['6. dişli',1]],tip:'Tek numaralar saat yönünde, çift numaralar tersine döner.'}
 ]},
 {id:'mk08',rev:2,title:'Dişli Oranı',desc:'Büyük ve küçük dişli: hız ve güç.',ex:[
  {t:'info',fig:'tmDisliBK',h:'Büyük ve küçük dişli',p:'Küçük dişli büyüğü çevirirse büyük dişli <b>yavaş ama güçlü</b> döner. Döndürme gücüne <b>tork</b> denir.'},
  {t:'tahmin',once:'mkDisliOran',sonra:'mkDisliOranS',q:'12 dişli küçük dişli, 36 dişli büyük dişliyi çeviriyor. Büyük dişli nasıl döner?',opts:['3 kat yavaş ama güçlü','3 kat hızlı ama zayıf','Aynı hızda'],a:0,neden:'Küçük dişli 3 tur atarken büyük dişli 1 tur atar. Yavaşlar ama gücü 3 kat artar.',tip:'Küçük dişli büyüğü çevirirse yavaş ama güçlü olur.'},
  {t:'spot',q:'Hangi dişli daha hızlı döner? Dokun.',img:'tmDisliBK',spots:[[100,95,'Küçük dişli'],[186,95,'Büyük dişli']],a:0,tip:'Küçük dişli daha çok tur atar.'},
  {t:'gear',q:'Hangi dişli en hızlı döner? Dokun.',teeth:[24,12,36],ask:'fast'},
  {t:'info',fig:'disli',h:'Oranı hesaplamak',p:'<b>Oran = çevrilen dişlinin dişi ÷ çeviren dişlinin dişi.</b> 36 ÷ 12 = 3: çevrilen dişli 3 kat yavaş, 3 kat güçlü.'},
  {t:'fill',q:'Çeviren dişli 10 diş, çevrilen dişli 40 diş. Oran kaç?',code:'40 ÷ 10 = ___',opts:['4','30','50'],a:0},
  {t:'type',q:'Motor dakikada 300 tur dönüyor. Oran 3 ise tekerlek dakikada kaç tur döner? (sadece sayıyı yaz)',a:['100','yüz','yuz'],tip:'Oran 3 demek 3 kat yavaş: 300 ÷ 3 = 100.'},
  {t:'kaydir',q:'Çıkış dişlisini seç: tekerlek tam 50 tur/dk dönsün!',sahne:'disli',bas:20,hedef:[40,40],tip:'Çıkış hızı = 100 × 20 ÷ diş sayısı. 40 dişte 50 tur/dk olur.'},
  {t:'mc',q:'Bisikletle yokuş çıkarken hangi vites seçilir?',opts:['Arkada büyük dişli: hafif ve güçlü','Arkada küçük dişli: ağır ve hızlı','Vites değişmez'],a:0,tip:'Arkada büyük dişli pedalı hafifletir.'},
  {t:'ayir',q:'Hangisinde hız, hangisinde güç kazanırız?',kutular:['Hızlı ama zayıf','Yavaş ama güçlü'],ogeler:[['Büyük dişli küçüğü çevirir',0],['Düz yolda arkada küçük dişli',0],['Hızlı tekerlek dişli kutusu',0],['Küçük dişli büyüğü çevirir',1],['Yokuşta arkada büyük dişli',1],['Robot kolunu kaldıran dişli kutusu',1]],tip:'Güç için çevrilen dişli büyük olmalı. Hız için küçük.'},
  {t:'gear',q:'Dört dişliden en hızlı döneni bul. Dokun.',teeth:[30,18,10,20],ask:'fast'},
  {t:'kaydir',boss:true,q:'Tekerlek tam 125 tur/dk dönmeli. Çıkış dişlisini hesapla ve ayarla!',sahne:'disli',bas:40,hedef:[16,16],tip:'100 × 20 ÷ diş = 125. Diş = 2000 ÷ 125 = 16.'}
 ]},
 {id:'mk09',rev:2,title:'Kayış, Kasnak ve Zincir Sistemleri',desc:'Hareketi uzağa taşımak.',ex:[
  {t:'info',fig:'tmKasnak',h:'Kayış ve kasnak',p:'Uzaktaki iki parçayı <b>kasnak</b> ve <b>kayış</b> bağlar. Küçük kasnak hızlı, büyük kasnak yavaş döner.'},
  {t:'mc',q:'Küçük ve büyük kasnak kayışla bağlı. Hangisi daha hızlı döner?',opts:['Küçük kasnak','Büyük kasnak','İkisi aynı'],a:0,tip:'Küçük olan daha çok tur atar.'},
  {t:'info',fig:'mkKayis',h:'Düz ve çapraz kayış',p:'<b>Düz</b> kayışta kasnaklar <b>aynı yöne</b> döner. <b>Çapraz</b> kayışta <b>ters yöne</b> döner.'},
  {t:'mc',q:'İki kasnak düz kayışla bağlı. Biri saat yönünde dönüyor. Öbürü?',opts:['Saat yönünde','Saatin tersi yönünde','Durur'],a:0,tip:'Düz kayışta kasnaklar aynı yöne döner.'},
  {t:'tahmin',once:'mkKayisC',sonra:'mkKayisCS',q:'Kayış çapraz takılı. Soldaki kasnak saat yönünde dönüyor. Sağdaki?',opts:['Saatin tersi yönünde','Saat yönünde','Dönmez'],a:0,neden:'Çapraz kayış yönü ters çevirir.',tip:'Çapraz kayış yönü ters çevirir.'},
  {t:'info',fig:'tmZincir',h:'Zincir',p:'<b>Zincir</b> dişlileri uzaktan bağlar. Dişlere geçtiği için <b>kaymaz</b>.'},
  {t:'mc',q:'Zincir neden gevşek bırakılmamalı?',opts:['Dişliden atlayıp çıkabilir','Daha hızlı döner','Daha güçlü olur'],a:0},
  {t:'type',q:'Pedal dişlisi 40, arka dişli 20 diş. Pedal 1 tur dönünce arka tekerlek kaç tur döner? (sadece sayıyı yaz)',a:['2','iki'],tip:'40 ÷ 20 = 2.'},
  {t:'kaydir',q:'Tekerlek, motorla aynı hızda dönsün: 100 tur/dk!',sahne:'disli',bas:40,hedef:[20,20],tip:'İki dişli de 20 dişliyse hız aynı kalır: 100 tur/dk.'},
  {t:'ayir',q:'Hangi özellik hangi aktarma yolunun?',kutular:['Dişli','Kayış','Zincir'],ogeler:[['Dişlilere dokunur, yönü çevirir',0],['Mekanik saatin içinde',0],['Ağır yükte kayabilir',1],['Eski çamaşır makinesinde',1],['Dişlere geçer, kaymaz',2],['Bisiklette pedalı tekerleğe bağlar',2]],tip:'Kayış kayabilir. Zincir kaymaz. Dişliler doğrudan dokunur.'},
  {t:'kaydir',boss:true,q:'Motor dişlisi 20 diş, dakikada 100 tur. Tekerlek dakikada tam 250 tur dönsün! Tekerlek dişlisini seç.',sahne:'disli',bas:40,hedef:[8,8],tip:'Hız = 100 × 20 ÷ diş. 250 için diş = 2000 ÷ 250 = 8.'}
 ]},
 {id:'mkg3',rev:2,title:'Görev: Saat ustası',desc:'Bozuk saati dişlilerle onar.',ex:[
  {t:'info',h:'Saat durdu!',p:'Antakya\'daki eski saat kulesi durdu! Dişlileri ve zinciri sen onaracaksın.'},
  {t:'gear',q:'Saatin iki dişlisi. Turuncu dişli hangi yöne döner?',teeth:[24,16],ask:'dir',target:1,first:1},
  {t:'type',q:'Çeviren dişli 10, çevrilen 60 diş. Oran kaç?',a:['6','altı','alti'],tip:'60 ÷ 10 = 6.'},
  {t:'mc',q:'Yelkovan akrepten 12 kat hızlı döner. Yelkovanı hangi dişli çevirir?',opts:['Daha küçük dişli','Daha büyük dişli'],a:0,tip:'Küçük dişli daha hızlı döner.'},
  {t:'gear',q:'Kulenin beş dişlisi! İlki ters dönüyor. Turuncu dişli hangi yöne döner?',teeth:[20,12,20,12,24],ask:'dir',target:4,first:-1},
  {t:'match',q:'Aktarma yolunu özelliğiyle eşleştir.',pairs:[['Dişli','Yakın millere, kaymadan'],['Kayış','Uzak millere, sessiz'],['Zincir','Uzak millere, kaymadan']]},
  {t:'fill',q:'Zincir gevşek olursa ne olur?',code:'Gevşek zincir dişliden ___',opts:['çıkabilir','güçlenir','kısalır'],a:0},
  {t:'type',q:'Büyük dişli 1 tur dönünce küçük dişli 4 tur dönüyor. Büyük dişli 5 tur dönerse küçük kaç tur döner?',a:['20','yirmi'],tip:'5 × 4 = 20.'},
  {t:'gear',q:'Yelkovanı hangi dişli çevirmeli? En hızlı döneni bul.',teeth:[40,10,20],ask:'fast'},
  {t:'mc',boss:true,q:'Saat yeniden çalıştı! Saatte dişliler neden var?',opts:['Hareketi farklı hızlarda aktarmak için','Süs olsun diye','Saati ağırlaştırmak için'],a:0}
 ]}
],
 kupa:[
  {t:'mc',q:'Birbirine geçen iki dişli nasıl döner?',opts:['Zıt yönlerde','Aynı yönde','Biri durur','Rastgele'],a:0},
  {t:'mc',q:'Küçük dişli büyük dişliyi çevirirse büyük dişli nasıl döner?',opts:['Yavaş ama güçlü','Hızlı ama zayıf','Aynı hızda','Hiç dönmez'],a:0},
  {t:'mc',q:'Çapraz kayış ne yapar?',opts:['Dönme yönünü değiştirir','Hızı ikiye katlar','Hareketi durdurur','Hiçbir şey'],a:0},
  {t:'mc',q:'Bisiklette pedal ile arka tekerleği ne bağlar?',opts:['Zincir','Kayış','Halat','Mil'],a:0},
  {t:'mc',q:'Yan yana 3 dişlide birinci saat yönünde dönüyor. Üçüncü?',opts:['Saat yönünde','Ters yönde','Durur','Bilinemez'],a:0},
  {t:'type',q:'Çeviren dişli 15, çevrilen 45 diş. Oran kaç?',a:['3','üç','uc']}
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
 {id:'mk10',rev:2,title:'Miller ve Rulmanlar',desc:'Mil, sürtünme ve rulman.',ex:[
  {t:'info',fig:'mkRulman',h:'Mil',p:'<b>Mil</b>, dişli ve tekerleği taşıyan çubuktur. Motor mili çevirir, mil de tekerleği.'},
  {t:'mc',q:'Milin görevi nedir?',opts:['Dönmeyi taşımak','Işık vermek','Ses çıkarmak'],a:0},
  {t:'line',q:'Hangisinde mil var?',lines:['Tekerlek ekseni','Taş','Kâğıt','Cetvel'],a:[0],plain:true},
  {t:'info',h:'Sürtünme',p:'İki yüzey sürtünürse hareket zorlaşır ve ısı çıkar. Buna <b>sürtünme</b> denir.'},
  {t:'tahmin',once:'mkKutuKayma',sonra:'mkKutuBoru',q:'Ağır kutuyu yerde sürüklüyorsun. Altına yuvarlak borular koyarsak ne olur?',opts:['Çok daha kolay gider','Daha zor gider','Fark etmez'],a:0,neden:'Kutu kaymaz, yuvarlanır. Sürtünme çok azalır.',tip:'Yuvarlanmak, kaymaktan kolaydır.'},
  {t:'info',h:'Rulman',p:'<b>Rulman</b>ın içinde küçük <b>bilyeler</b> vardır. Bilyeler yuvarlanır, sürtünme azalır.'},
  {t:'ayir',q:'Hangisi sürtünmeyi azaltır, hangisi artırır?',kutular:['Azaltır','Artırır'],ogeler:[['Rulman',0],['Makine yağı',0],['Buz',0],['Zımpara kâğıdı',1],['Lastik tekerlek',1],['Halı',1]],tip:'Rulman ve yağ kaydırır. Zımpara, lastik ve halı tutar.'},
  {t:'match',q:'Parçaları görevleriyle eşleştir.',pairs:[['Mil','Dönmeyi taşır'],['Rulman','Milin kolay dönmesini sağlar'],['Yağ','Sürtünmeyi azaltır'],['Motor','Mili döndürür']]},
  {t:'fill',q:'Rulmanın içinde ne var?',code:'Rulmanın içinde küçük çelik ___ vardır.',opts:['bilyeler','yaylar','mıknatıslar'],a:0,tip:'Bilyeler yuvarlanır, kaymaz.'},
  {t:'mc',q:'Robotun tekerleği zor dönüyor ve ısınıyor. Sorun ne olabilir?',opts:['Rulman bozuk, sürtünme arttı','Tekerlek çok hafif','Pil fazla dolu'],a:0},
  {t:'ayir',boss:true,q:'Robotta sürtünme nerede istenir, nerede istenmez?',kutular:['İstenir','İstenmez'],ogeler:[['Lastik tekerleğin yere teması',0],['Fren balatası',0],['Ayakkabı tabanı',0],['Mil ile yatak arası',1],['Dişlilerin dişleri arası',1],['Zincir halkaları arası',1]],tip:'Yerde tutunmak için sürtünme gerekir. Dönen parçalarda istenmez.'}
 ]},
 {id:'mk11',rev:2,title:'Bağlantı Elemanları',desc:'Vida, somun, cıvata ve bağlantılar.',ex:[
  {t:'info',fig:'montaj',h:'Parçaları birleştirmek',p:'<b>Cıvata ve somun</b> sökülebilir. <b>Perçin</b> ve <b>kaynak</b> kalıcıdır.'},
  {t:'match',q:'Bağlantı elemanlarını eşleştir.',pairs:[['Cıvata ve somun','Sökülüp takılabilir'],['Perçin','Kalıcı, sökülmez'],['Kaynak','Metali eritip birleştirir'],['Rondela','Cıvatanın altına konan pul']]},
  {t:'ayir',q:'Hangi bağlantı sökülebilir, hangisi kalıcı?',kutular:['Sökülebilir','Kalıcı'],ogeler:[['Cıvata ve somun',0],['Vida',0],['Kilitli somun',0],['Kaynak',1],['Perçin',1],['Güçlü yapıştırıcı',1]],tip:'Sökülecek parça cıvatayla bağlanır.'},
  {t:'mc',q:'Robot sarsılırken somun gevşemesin. Ne kullanırız?',opts:['Kilitli somun (içinde plastik halka var)','Daha kısa cıvata','Bant'],a:0},
  {t:'tahmin',once:'mkCivata',sonra:'mkCivataS',q:'Somunu saat yönünde çevirirsen ne olur?',opts:['Sıkılır','Gevşer','Hiçbir şey olmaz'],a:0,neden:'Çoğu cıvatada saat yönü sıkar. Somun ilerler.',tip:'Sağa sıkı, sola gevşek.'},
  {t:'info',h:'Sağa sıkı, sola gevşek',p:'Çoğu cıvata <b>saat yönünde</b> sıkılır. <b>Tersine</b> çevirince gevşer.'},
  {t:'ayir',q:'Hangi iş hangi yöne çevrilir?',kutular:['Saat yönü (sıkar)','Saatin tersi (gevşetir)'],ogeler:[['Cıvatayı sıkmak',0],['Somunu takmak',0],['Kavanoz kapağını kapatmak',0],['Cıvatayı sökmek',1],['Paslı somunu gevşetmek',1],['Kavanoz kapağını açmak',1]],tip:'Sağa sıkı, sola gevşek.'},
  {t:'type',q:'Kural: sağa sıkı, sola ___ (tek kelime yaz)',a:['gevşek','gevsek'],tip:'Saat yönü sıkar, tersi gevşetir.'},
  {t:'mc',q:'Cıvatayı sıktın ama parça hâlâ oynuyor. İlk ne denersin?',opts:['Biraz daha sıkar, rondela eklerim','Parçayı yapıştırırım','Robotu boyarım'],a:0},
  {t:'canli',sahne:'genel',kim:'kivilcim',boss:true,q:'İki parçayı cıvatayla birleştiren programı kur! Dikkat: bazı kartlar tuzak.',adimlar:[{id:'hiz',t:'Delikleri hizala',i:'target'},{id:'civ',t:'Cıvatayı deliklerden geçir',i:'tools',hata:'Delikler hizalı değil! Cıvata geçemedi. Önce delikleri hizala.'},{id:'ron',t:'Rondelayı tak',i:'nut',hata:'Cıvata takılı değil! Rondela yere düştü. Önce cıvatayı geçir.'},{id:'som',t:'Somunu tak ve sık',i:'nut'}],fazla:[{id:'cek',t:'Cıvatayı çekiçle çak',i:'tools',hata:'Cıvata çivi değil! Dişleri ezildi. Cıvata çevrilerek sıkılır.'},{id:'bant',t:'Somunu bantla yapıştır',i:'nut',hata:'Bant ilk sarsıntıda açıldı! Somun çevrilerek sıkılır.'}],tip:'Delikler hizalanır, cıvata geçer. Önce rondela, en son somun.'}
 ]},
 {id:'mk12',rev:2,title:'Mekanik Yapılar ve Dayanıklılık',desc:'İskelet, yük ve sağlamlık.',ex:[
  {t:'info',fig:'sasi',h:'Taşıyıcı yapı',p:'Her makinenin bir <b>iskeleti</b> var. Robotta buna <b>şasi</b> denir.'},
  {t:'mc',q:'Robotta motor ve tekerleklerin bağlandığı iskelete ne denir?',opts:['Şasi','Rulman','Kasnak'],a:0},
  {t:'info',fig:'mkUcgen',h:'Üçgen sağlamdır',p:'Kare bastırınca <b>yamulur</b>, üçgen şeklini <b>korur</b>. Üçgenlerden yapılan yapıya <b>kafes yapı</b> denir.'},
  {t:'mc',q:'Hangi şekil bastırınca yamulmaz?',opts:['Üçgen','Kare','Dikdörtgen'],a:0},
  {t:'tahmin',once:'mkKare',sonra:'mkKareC',q:'Kare çerçeveye çapraz bir çubuk ekliyoruz. Yandan itince ne olur?',opts:['Yamulmaz','Yine yamulur'],a:0,neden:'Çapraz çubuk kareyi iki üçgene böler. Üçgen yamulmaz.',tip:'Üçgen şeklini korur.'},
  {t:'info',h:'Hafif ama sağlam',p:'Robotlarda <b>içi boş alüminyum boru</b> kullanılır. Hem hafif hem sağlamdır.'},
  {t:'match',q:'Malzemeleri özellikleriyle eşleştir.',pairs:[['Alüminyum','Hafif ve sağlam metal'],['Çelik','Çok sağlam ama ağır'],['Ahşap','Kolay işlenir, nemden bozulur'],['Plastik','Hafif, kolay şekil alır']]},
  {t:'ayir',q:'Hangi malzeme hafif, hangisi ağır ama çok sağlam?',kutular:['Hafif','Ağır ama çok sağlam'],ogeler:[['İçi boş alüminyum boru',0],['Plastik levha',0],['Ahşap çıta',0],['Çelik boru',1],['Demir levha',1],['Dökme demir parça',1]],tip:'Alüminyum ve plastik hafiftir. Çelik ve demir ağırdır.'},
  {t:'mc',q:'Rafa çok kitap koyduk, raf ortasından eğildi. Neden?',opts:['Yük, rafın taşıyabileceğinden fazla','Kitaplar çok hafif','Raf çok kalın'],a:0,tip:'Her yapı belli bir yüke kadar dayanır.'},
  {t:'canli',sahne:'genel',kim:'kivilcim',q:'Sağlam bir şasi kuran programı yaz ve Çalıştır!',adimlar:[{id:'olc',t:'Boruları ölçüp kes',i:'ruler'},{id:'cer',t:'Dikdörtgen çerçeveyi cıvatala',i:'nut',hata:'Borular ölçülmedi, boyları tutmuyor! Çerçeve eğri oldu.'},{id:'cap',t:'Çapraz çubukla üçgenler oluştur',i:'tri',hata:'Çerçeve yok! Çapraz çubuk havada kaldı.'},{id:'dene',t:'Şasiyi bastırarak dene',i:'hand',hata:'Şasi bitmedi, bastırınca yamuldu! Önce çerçeve, sonra çapraz çubuk.'}],fazla:[{id:'bant',t:'Köşeleri bantla tuttur',i:'tools',hata:'Bant yük taşımaz! Köşeler ayrıldı. Şasi cıvatayla bağlanır.'}],tip:'Ölç, kes, çerçeveyi kur. Çapraz çubuk ekle. En son dene.'},
  {t:'ayir',boss:true,q:'Hangi yapı sağlam kalır, hangisi yamulabilir?',kutular:['Sağlam (üçgenli)','Yamulabilir (üçgensiz)'],ogeler:[['Elektrik direği',0],['Vinç kolu',0],['Kafesli köprü',0],['Üçgen çerçeve',0],['Kare çerçeve',1],['Çaprazı olmayan dikdörtgen çerçeve',1]],tip:'Üçgen şeklini korur. Kare ve dikdörtgen yamulur.'}
 ]},
 {id:'mkg4',rev:2,title:'Görev: Köprü kuruyoruz',desc:'Sağlam ve hafif bir köprü yap.',ex:[
  {t:'info',h:'Asi Nehri\'ne köprü!',p:'Asi Nehri üzerine bir köprü modeli kuracağız. Hem hafif hem sağlam olmalı!'},
  {t:'mc',q:'Köprünün iskeleti için hangi şekli kullanırsın?',opts:['Üçgenler','Kareler','Daireler'],a:0},
  {t:'match',q:'İş için doğru malzemeyi seç.',pairs:[['Hafif ve sağlam iskelet','Alüminyum'],['Çok ağır yük taşıyan kiriş','Çelik'],['Hızlı bir model','Ahşap çubuk']]},
  {t:'order',q:'Parçaları cıvatayla birleştir.',lines:true,plain:true,items:['Delikleri hizala','Cıvatayı geçir','Rondelayı tak','Somunu sağa çevirerek sık']},
  {t:'mc',q:'Köprüde yürürken somunlar gevşiyor. Ne kullanırız?',opts:['Kilitli somun','Daha kısa cıvata','Yapıştırıcı'],a:0},
  {t:'line',q:'Hangisi sökülemez bir bağlantıdır?',lines:['Cıvata','Perçin','Vida'],a:[1],plain:true},
  {t:'mc',q:'Köprünün açılır kapağı zor dönüyor. Ne kullanırsın?',opts:['Rulmanlı mil','Bant','İp'],a:0},
  {t:'type',q:'Köprüde 4 bölme var, her bölmede 2 üçgen. Kaç üçgen var?',a:['8','sekiz'],tip:'4 × 2 = 8.'},
  {t:'mc',boss:true,q:'Test günü: köprü ortasından eğildi. Ne yaparız?',opts:['Ortaya çapraz destek ekleriz','Köprüyü boyarız','Yükü artırırız'],a:0}
 ]}
],
 kupa:[
  {t:'mc',q:'Rulman neyi azaltır?',opts:['Sürtünmeyi','Ağırlığı','Hızı','Rengi'],a:0},
  {t:'mc',q:'Cıvatayı gevşetmek için hangi yöne çevirirsin?',opts:['Sola (saatin tersine)','Sağa (saat yönüne)','Yukarı','Fark etmez'],a:0},
  {t:'mc',q:'Hangi şekil yük altında şeklini en iyi korur?',opts:['Üçgen','Kare','Beşgen','Daire'],a:0},
  {t:'mc',q:'Robotlarda neden alüminyum kullanılır?',opts:['Hafif ve sağlam olduğu için','En ağır metal olduğu için','Mıknatıs olduğu için','Kırmızı olduğu için'],a:0},
  {t:'mc',q:'Hangisi kalıcı bir bağlantıdır?',opts:['Perçin','Cıvata','Vida','Kelepçe'],a:0},
  {t:'mc',q:'Tekerleğin etrafında döndüğü çubuğa ne denir?',opts:['Mil','Somun','Rondela','Kayış'],a:0}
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
 {id:'mk13',rev:2,title:'Mekanik Tasarıma Giriş',desc:'Sorunu belirle, çiz, parça seç.',ex:[
  {t:'info',fig:'mkDongu',h:'Mühendis döngüsü',p:'Mühendis sorunu belirler, çizer, <b>prototip</b> yapar, test eder ve geliştirir. Prototip, ilk deneme modelidir.'},
  {t:'canli',sahne:'genel',kim:'kivilcim',q:'Mühendislik döngüsünü program olarak kur ve Çalıştır!',adimlar:[{id:'pro',t:'Problemi belirle',i:'magnify'},{id:'fik',t:'Fikir bul ve taslak çiz',i:'pen',hata:'Sorunu bilmeden çizdim: roket çizdim ama sorun kapının gıcırdamasıymış! Önce problemi belirle.'},{id:'pro2',t:'Prototip yap',i:'tools',hata:'Plan yok! Parçaları rastgele yapıştırdım. Önce taslak çiz.'},{id:'test',t:'Test et',i:'check',hata:'Test edilecek bir şey yok! Önce prototip yap.'},{id:'gel',t:'Geliştir',i:'reset',hata:'Test etmeden neyi geliştireceğimi bilemem. Önce test!'}],tip:'Problem, taslak, prototip, test, geliştir.'},
  {t:'info',h:'Önce problem',p:'Makine <b>ne yapmalı</b>? Hangi <b>sınırlara</b> uymalı: boyut, ağırlık, para, zaman?'},
  {t:'mc',q:'Sınıfa bitki sulama makinesi yapacaksın. İlk adım ne?',opts:['Makinenin ne yapacağını yazmak','Hemen kesip yapıştırmak','Boyamak'],a:0},
  {t:'line',q:'Hangisi iyi tanımlanmış bir problem?',lines:['Bir şey yap','Sınıftaki 5 saksıyı her gün sulayan makine','Güzel bir robot'],a:[1],plain:true,tip:'İyi problem açık ve ölçülebilirdir.'},
  {t:'ayir',q:'Hangisi robotun yapacağı iş, hangisi uyacağı sınır?',kutular:['Ne yapmalı?','Hangi sınıra uymalı?'],ogeler:[['Topu yakalamalı',0],['Rampayı çıkmalı',0],['Yükü kaldırmalı',0],['Ölçü kutusuna sığmalı',1],['Ağırlık sınırını geçmemeli',1],['Bütçeyi aşmamalı',1]],tip:'İş ne yapacağını söyler. Sınır nelere dikkat edeceğini.'},
  {t:'info',h:'Taslak ve parça seçimi',p:'<b>Taslak</b> hızlı bir çizimdir, üstüne ölçüler yazılır. Sonra her iş için doğru <b>parça</b> seçilir.'},
  {t:'tahmin',once:'mkProto',sonra:'mkProtoS',q:'Yeni robot kolu için ilk deneme hangisi olsun?',opts:['Kartondan prototip','Hemen pahalı metal','Hiç denemeden yarışma'],a:0,neden:'Karton ucuz ve hızlıdır. Hatayı erken görürsün, metal boşa gitmez.',tip:'Önce ucuz ve hızlı prototip denenir.'},
  {t:'ayir',q:'Robotun ihtiyacına uygun parçayı seç.',kutular:['Güç lazım','Uzağa taşı','Sürtünmeyi azalt'],ogeler:[['Ağır kolu kaldırmak',0],['Büyük dişli oranı',0],['Motor tekerlekten uzak',1],['Zincir',1],['Mil çok ısınıyor',2],['Rulman ve yağ',2]],tip:'Güç için büyük oran, uzak için zincir, sürtünme için rulman.'},
  {t:'mc',q:'Taslağa neden ölçüler yazılır?',opts:['Parçalar doğru boyutta yapılsın diye','Çizim güzel görünsün diye','Hiçbir sebebi yok'],a:0},
  {t:'canli',sahne:'genel',kim:'kivilcim',boss:true,q:'Robota top kaldıran bir kol tasarla. Mühendis gibi programı kur! Dikkat: tuzak kartlar var.',adimlar:[{id:'hed',t:'Hedefi yaz: kol 1 kg\'lık topu kaldırmalı',i:'target'},{id:'tas',t:'Kolun taslağını ölçüleriyle çiz',i:'ruler',hata:'Hedef yok! Kol ne kadar yük kaldıracak, bilmiyorum. Önce hedefi yaz.'},{id:'pro',t:'Kartondan prototip yap',i:'tools',hata:'Ölçüsüz kartonlar uymadı, kol yamuk çıktı! Önce taslak çiz.'},{id:'test',t:'Topla test et, sonucu yaz',i:'check',hata:'Ortada kol yok! Önce prototip yap.'},{id:'gel',t:'Dişli oranını büyütüp geliştir',i:'gear',hata:'Test etmeden dişliyi değiştirdim. Neyin eksik olduğunu bilmiyorum! Önce test.'}],fazla:[{id:'boya',t:'Kolu güzelce boya',i:'pen',hata:'Kol parlak oldu ama topu kaldıramıyor! Boyamak döngünün adımı değil.'},{id:'uret',t:'Test etmeden 100 tane üret',i:'gear',hata:'100 kol yapıldı, hiçbiri denenmedi! Ya hepsi bozuksa?'}],tip:'Hedef, taslak, prototip, test, geliştir.'}
 ]},
 {id:'mk14',rev:2,title:'Mekanik Sistem Tasarlama',desc:'Parçaları birleştirip mekanizma yapmak.',ex:[
  {t:'info',fig:'mekanizma',h:'Parçalar birleşince',p:'<b>Mekanizma</b>, birlikte çalışan parçalardır. Vinçte her parçanın bir işi var.',adim:['Motor <b>mili</b> çevirir.','<b>Dişliler</b> hızı azaltır, gücü artırır.','<b>Çıkrık</b> ipi sarar, yük kalkar.']},
  {t:'tahmin',once:'mkVinc',sonra:'mkVincS',q:'Motorun küçük dişlisi büyük dişliyi çeviriyor. Yük nasıl kalkar?',opts:['Yavaş ama güçlü','Hızlı ama zayıf','Hiç kalkmaz'],a:0,neden:'Büyük dişli yavaşlar ama gücü artar. Ağır yük için tam gereken bu.',tip:'Küçük dişli büyüğü çevirirse yavaş ama güçlü olur.'},
  {t:'order',q:'Oyuncak vincin hareket yolunu sırala.',lines:true,plain:true,items:['Motor döner','Küçük dişli büyük dişliyi çevirir','Mil çıkrığı döndürür','İp sarılır','Yük yukarı kalkar']},
  {t:'mc',q:'Vinç ağır yükü kaldıramıyor. En iyi çözüm hangisi?',opts:['Dişli oranını büyütmek','Motoru daha hızlı yapmak','İpi kısaltmak'],a:0,tip:'Büyük oran yavaş ama güçlü döndürür.'},
  {t:'info',fig:'tmRobot',h:'Robot da bir mekanizmadır',p:'Robotta <b>şasi</b>, <b>tekerlek</b>, <b>dişli</b>, <b>kol</b> ve <b>cıvata</b> birlikte çalışır.'},
  {t:'match',q:'Robot parçasını öğrendiğin konuyla eşleştir.',pairs:[['Robot kolu','Kaldıraç'],['Tekerlek dişli kutusu','Dişli oranı'],['Şasi','Taşıyıcı yapı'],['Tekerlek ekseni','Mil ve rulman']]},
  {t:'ayir',q:'Robot parçalarını konularına göre ayır.',kutular:['Kaldıraç ve makara','Dişli, kayış, zincir','Mil ve rulman'],ogeler:[['Robot kolu',0],['Palanga',0],['Dişli kutusu',1],['Zincir',1],['Tekerlek aksı',2],['Bilyeli yatak',2]],tip:'Kol kaldıraçtır. Dişli ve zincir hareket taşır. Rulman dönmeyi kolaylaştırır.'},
  {t:'mc',q:'Otomatik kapıda motor kapıdan uzakta. Hareketi nasıl taşırsın?',opts:['Zincir ya da kayışla','Bantla yapıştırarak','Taşıyamazsın'],a:0},
  {t:'type',q:'Vincin dişli oranı 2. Motor 100 tur atınca çıkrık kaç tur atar?',a:['50','elli'],tip:'100 ÷ 2 = 50.'},
  {t:'mc',q:'Hareket parçadan parçaya geçerken kaybolmasın. Ne önemli?',opts:['Parçalar sıkı ve doğru hizada olsun','Parçalar renkli olsun','Çok parça kullanılsın'],a:0},
  {t:'kaydir',boss:true,q:'Vinç dişli kutusu: çıkış, motordan en az 3 kat yavaş dönmeli. Ayarla!',sahne:'disli',bas:20,hedef:[60,60],tip:'Oran = çıkış dişi ÷ 20. 60 ÷ 20 = 3.'}
 ]},
 {id:'mk15',rev:2,title:'Test Etme ve Geliştirme',desc:'Test et, hatayı bul, geliştir.',ex:[
  {t:'info',h:'Test et',p:'<b>Test</b>, tasarımın işi yapıp yapmadığını denemektir. Hedef sayıyla ölçülebilmeli.',adim:['Örnek hedef: Vinç 500 gramı 30 cm kaldırmalı.','Dene ve sonucu yaz.']},
  {t:'ayir',q:'Hangi hedef ölçülebilir, hangisi ölçülemez?',kutular:['Ölçülebilir','Ölçülemez'],ogeler:[['Araba 2 metreyi 5 saniyede gitsin',0],['Kol 500 gramı kaldırsın',0],['Robot 3 topu 10 saniyede taşısın',0],['Robot güzel görünsün',1],['Araba iyi çalışsın',1],['Robot hızlı olsun',1]],tip:'Sayı varsa ölçebilirsin.'},
  {t:'info',h:'Hata öğretir',p:'Bir şey bozulursa <b>nedenini</b> bul. Her seferinde <b>tek şeyi</b> değiştir ve yeniden dene.'},
  {t:'tahmin',once:'mkDegisim',sonra:'mkDegisimS',q:'Takım motoru, dişliyi ve tekerleği aynı anda değiştirdi. Robot hızlandı. Hangisi işe yaradı, anlayabilir miyiz?',opts:['Hayır, anlayamayız','Evet, anlarız'],a:0,neden:'Üç şey birden değişince sebebi bilemeyiz. Her seferinde tek şeyi değiştir.',tip:'Her seferinde tek şeyi değiştir.'},
  {t:'mc',q:'Arabanın tekerleği takılıyor. Ne yaparsın?',opts:['Sebebini bulur, tek şeyi değiştirir, yeniden denerim','Hepsini çöpe atarım','Hiç denemem'],a:0},
  {t:'match',q:'Sorunu çözümüyle eşleştir.',pairs:[['Kol yükü kaldıramıyor','Dişli oranını büyüt'],['Çerçeve yamuluyor','Çapraz çubukla üçgen yap'],['Cıvata gevşiyor','Kilitli somun kullan'],['Mil zor dönüyor','Rulman ekle']]},
  {t:'canli',sahne:'genel',kim:'kivilcim',q:'Robot bozuldu! Sorunu çözen programı kur ve Çalıştır.',adimlar:[{id:'test',t:'Test et ve sonucu yaz',i:'check'},{id:'seb',t:'Sorunun sebebini bul',i:'magnify',hata:'Sorunu görmeden sebep aradım! Önce test et.'},{id:'deg',t:'Tek bir şeyi değiştir',i:'tools',hata:'Sebebi bilmeden vida söktüm, robot daha kötü oldu! Önce sebebi bul.'},{id:'yen',t:'Yeniden test et',i:'reset'}],fazla:[{id:'hepsi',t:'Her şeyi aynı anda değiştir',i:'gear',hata:'Beş şeyi birden değiştirdim. Hangisi işe yaradı, bilmiyoruz! Tek şey değiştir.'}],tip:'Test et, sebebi bul, tek şeyi değiştir, yeniden test et.'},
  {t:'type',q:'Vinç 5 denemenin 3\'ünde yükü kaldırdı. Kaç denemede başaramadı?',a:['2','iki'],tip:'5 − 3 = 2.'},
  {t:'ayir',q:'Hangisi doğru test alışkanlığı, hangisi yanlış?',kutular:['Doğru','Yanlış'],ogeler:[['Tek şeyi değiştirip yeniden denemek',0],['Sonucu sayıyla yazmak',0],['Her denemeden sonra not almak',0],['Her şeyi aynı anda değiştirmek',1],['Sonucu hiç yazmamak',1],['İlk hatada vazgeçmek',1]],tip:'Tek değişiklik, ölçüm ve not.'},
  {t:'kaydir',boss:true,q:'Test hedefi: kuvvet 40 N\'dan az olsun. Rampa da en fazla 3 m olsun. İkisini tutan açıyı bul!',sahne:'rampa',bas:60,hedef:[20,20],tip:'20°\'de 34 N ve 2,9 m: ikisi de tutar. 25°\'de kuvvet 42 N, 15°\'de yol 3,9 m.'}
 ]},
 {id:'mkg5',rev:2,title:'Görev: Mini mancınık',desc:'Mühendis gibi tasarla, test et, geliştir.',ex:[
  {t:'info',h:'Mancınık yarışması!',p:'Okulda mini mancınık yarışması var! Hedef: pinpon topunu 3 metreye atmak.'},
  {t:'order',q:'Mühendislik döngüsünü sırala.',lines:true,plain:true,items:['Problemi belirle','Taslak çiz','Prototip yap','Test et','Geliştir']},
  {t:'line',q:'Hangisi ölçülebilir bir hedef?',lines:['Uzağa atsın','Topu 3 metreye atsın','Havalı görünsün'],a:[1],plain:true},
  {t:'mc',q:'Mancınığın kolu hangi basit makinedir?',opts:['Kaldıraç','Vida','Eğik düzlem'],a:0},
  {t:'mc',q:'Top kısa mesafeye gidiyor. Kolu nasıl değiştirirsin?',opts:['Kolu uzatırım, ucu daha hızlı gider','Kolu kısaltırım','Topu ağırlaştırırım'],a:0,tip:'Uzun kolun ucu aynı dönüşte daha uzun yol gider.'},
  {t:'type',q:'Üç atış: 2 m, 3 m, 4 m. Ortalama kaç metre?',a:['3','üç','uc'],tip:'(2 + 3 + 4) ÷ 3 = 3.'},
  {t:'match',q:'Sorunu çözümle eşleştir.',pairs:[['Mancınık atarken devriliyor','Tabanı genişlet'],['Kol eğiliyor','Daha sağlam malzeme kullan'],['Mil zor dönüyor','Rulman ekle']]},
  {t:'mc',q:'Bir değişiklik yaptın. Sonra ne yaparsın?',opts:['Tekrar test edip sonucu yazarım','Hemen yarışırım','Değişikliği unuturum'],a:0},
  {t:'mc',boss:true,q:'Mancınık hedefi tuttu! Mühendisler şimdi ne yapar?',opts:['Daha iyisi için döngüye yeniden başlar','Hiçbir şeyi değiştirmez','Projeyi saklar'],a:0}
 ]}
],
 kupa:[
  {t:'mc',q:'Mühendislik döngüsü hangi adımla başlar?',opts:['Problemi belirlemek','Test etmek','Boyamak','Satmak'],a:0},
  {t:'mc',q:'Tasarımın ilk deneme modeline ne denir?',opts:['Prototip','Şasi','Rulman','Palanga'],a:0},
  {t:'mc',q:'Hangisi iyi bir test hedefidir?',opts:['1 kg\'ı 20 cm kaldırsın','İyi çalışsın','Güzel olsun','Hızlı olsun'],a:0},
  {t:'mc',q:'Taslağa neden ölçü yazılır?',opts:['Parçalar doğru boyutta yapılsın','Kâğıt dolsun','Renkli olsun','Gerek yok'],a:0},
  {t:'mc',q:'Test başarısız oldu. Ne yapmalı?',opts:['Sebebi bulup geliştirmek','Projeyi bırakmak','Sonucu saklamak','Aynı şeyi tekrar etmek'],a:0},
  {t:'mc',q:'Neden önce kartondan model yaparız?',opts:['Ucuz ve hızlı denemek için','Daha sağlam olduğu için','Zorunlu olduğu için','Güzel göründüğü için'],a:0}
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
 {id:'mkr1',rev:2,title:'Sürüş Sistemi',ex:[
  {t:'info',fig:'mkTank',h:'Tank gibi sür!',p:'Sol ve sağ tekerlekler ayrı motorla döner. İki taraf <b>aynı hızda</b> dönerse robot <b>düz</b> gider.'},
  {t:'mc',q:'Sol ve sağ taraf aynı hızda ileri dönüyor. Robot ne yapar?',opts:['Düz ileri gider','Sağa döner','Yerinde döner'],a:0},
  {t:'info',h:'Nasıl döner?',p:'Sol taraf hızlıysa robot <b>sağa</b> kıvrılır. Sol ileri, sağ <b>geri</b> dönerse robot <b>yerinde</b> döner.'},
  {t:'mc',q:'Sol taraf hızlı, sağ taraf yavaş. Robot hangi yöne kıvrılır?',opts:['Sağa','Sola','Düz gider'],a:0,tip:'Hızlı taraf, yavaş tarafın etrafında döner.'},
  {t:'mc',q:'Sol taraf geri, sağ taraf ileri dönüyor. Ne olur?',opts:['Robot yerinde sola döner','Robot düz geri gider','Robot durur'],a:0},
  {t:'match',q:'Tekerlek hareketini robot hareketiyle eşleştir.',pairs:[['İkisi de ileri, aynı hız','Düz ileri'],['İkisi de geri, aynı hız','Düz geri'],['Sol ileri, sağ geri','Yerinde sağa döner'],['Sol yavaş, sağ hızlı','Sola kıvrılır']]},
  {t:'type',q:'Tekerleğin çevresi 30 cm. Tekerlek 4 tur atarsa robot kaç cm gider?',a:['120','yüz yirmi','yüzyirmi'],tip:'Her tur bir çevre: 4 × 30 = 120.'},
  {t:'mc',q:'Robot rampada kayıyor, çıkamıyor. Ne yaparsın?',opts:['Daha iyi tutunan tekerlek takarım','Tekerlekleri yağlarım','Robotu boyarım'],a:0,tip:'Burada sürtünme işimize yarar!'},
  {t:'fill',q:'Robot daha güçlü ama yavaş gitsin.',code:'Dişli oranını ___',opts:['büyüt','küçült','sil'],a:0,tip:'Büyük oran: yavaş ama güçlü.'},
  {t:'line',boss:true,q:'Hangisi sürüş sisteminin parçası DEĞİL?',lines:['Tekerlek','Motor','Dişli kutusu','Kamera'],a:[3],plain:true}
 ]},
 {id:'mkr2',rev:2,title:'Toplayıcı',ex:[
  {t:'info',fig:'mkIntake',h:'Topu yut!',p:'<b>Toplayıcı</b> topu robota çeker. İki <b>silindir</b> zıt yönde döner.'},
  {t:'mc',q:'Toplayıcı topu neyle içeri çeker?',opts:['Dönen silindirlerle','Mıknatısla','Rüzgârla'],a:0},
  {t:'mc',q:'İki silindir AYNI yöne dönerse ne olur?',opts:['Top içeri girmez, yana kayar','Top daha hızlı girer','Hiçbir şey değişmez'],a:0,tip:'Biri içeri çekerken öbürü dışarı iter.'},
  {t:'spot',q:'Topu içeri çeken parçalardan birine dokun.',img:'mkIntake',spots:[[112,95,'Top'],[190,60,'Silindir'],[290,70,'Robot gövdesi']],a:1},
  {t:'info',h:'Kavrama',p:'Silindirler <b>lastikle</b> kaplanır. Böylece top kaymaz.'},
  {t:'mc',q:'Top silindirde kayıyor, içeri girmiyor. Ne yaparsın?',opts:['Silindiri lastikle kaplarım','Silindiri yağlarım','Silindiri çıkarırım'],a:0},
  {t:'type',q:'Silindir motoru dakikada 3000 tur dönüyor, oran 5. Silindir dakikada kaç tur döner?',a:['600','altı yüz','altıyüz'],tip:'3000 ÷ 5 = 600.'},
  {t:'order',q:'Topu toplamayı sırala.',lines:true,plain:true,items:['Robot topa yaklaşır','Silindirler döner','Top içeri çekilir','Sensör topu görür, silindirler durur']},
  {t:'match',q:'Parçayı göreviyle eşleştir.',pairs:[['Silindir','Topu çeker'],['Lastik kaplama','Kaymayı önler'],['Motor','Silindiri döndürür']]},
  {t:'mc',boss:true,q:'Toplayıcı topu hızla geri fırlatıyor. En iyi çözüm ne?',opts:['Silindir hızını azaltmak','Daha çok silindir eklemek','Topu ağırlaştırmak'],a:0}
 ]},
 {id:'mkr3',rev:2,title:'Kol ve Asansör',ex:[
  {t:'info',h:'Robot kolu',p:'Robot kolu bir <b>kaldıraçtır</b>. Ağır yük için kola <b>büyük dişli oranı</b> konur.'},
  {t:'mc',q:'Robot kolu hangi basit makineye benzer?',opts:['Kaldıraç','Vida','Eğik düzlem'],a:0},
  {t:'mc',q:'Kol ağır yükü kaldıramıyor. Ne yaparsın?',opts:['Dişli oranını büyütürüm','Kolu uzatırım','Motoru sökerim'],a:0,tip:'Büyük oran daha çok güç verir.'},
  {t:'info',h:'Karşı ağırlık ve yay',p:'Kolun arkasına <b>karşı ağırlık</b> ya da <b>yay</b> konur. Kol tahterevalli gibi dengelenir.'},
  {t:'mc',q:'Karşı ağırlık neden kullanılır?',opts:['Kolu dengeleyip motora yardım etmek için','Robotu süslemek için','Kolu ağırlaştırmak için'],a:0},
  {t:'info',h:'Asansör',p:'<b>Asansör</b> parçayı yukarı taşır. Makara ve ip ya da zincir kullanır.'},
  {t:'match',q:'Robot sistemini basit makineyle eşleştir.',pairs:[['Kol','Kaldıraç'],['Asansör','Makara ve zincir'],['Sürüş','Dişli oranı'],['Toplayıcı','Sürtünme']]},
  {t:'type',q:'Asansör hareketli makarayla 40 N yükü kaldırıyor. Kaç N kuvvet gerekir?',a:['20','yirmi'],tip:'Hareketli makara kuvveti yarıya indirir.'},
  {t:'mc',q:'Kol yükü kaldırınca robot öne devriliyor. Ne yaparsın?',opts:['Ağır parçaları şasinin altına koyarım','Kolu daha da uzatırım','Tekerlekleri çıkarırım'],a:0},
  {t:'type',boss:true,q:'Kolun dişli oranı 50. Motor 1000 tur atarsa kol mili kaç tur atar?',a:['20','yirmi'],tip:'1000 ÷ 50 = 20.'}
 ]},
 {id:'mkrg',rev:2,title:'Görev: Maç robotu',ex:[
  {t:'info',h:'Sezon başladı!',p:'Oyun: topları toplayıp yüksek bir sepete atmak. Antioch Rising\'in mekanik ekibinin lideri sensin!'},
  {t:'match',q:'Görevi doğru sistemle eşleştir.',pairs:[['Sahada hareket etmek','Sürüş sistemi'],['Topları almak','Toplayıcı'],['Topu yukarı taşımak','Asansör'],['Sepete uzanmak','Kol']]},
  {t:'mc',q:'Robot yerinde dönmeli. Tekerlekler nasıl dönmeli?',opts:['Bir taraf ileri, öbürü geri','İkisi de ileri','İkisi de durur'],a:0},
  {t:'mc',q:'Sepet çok yüksek, kol ağır kalıyor. Hangisi yardım eder?',opts:['Karşı ağırlık ya da yay','Daha küçük dişli oranı','Daha kaygan tekerlek'],a:0},
  {t:'type',q:'Ağırlık sınırı 55 kg. Şasi 20, sürüş 15, kol 12 kg. Kaç kg hakkımız kaldı?',a:['8','sekiz'],tip:'55 − (20 + 15 + 12) = 8.'},
  {t:'line',q:'Hangisi iyi bir test hedefi?',lines:['Robot güzel olsun','Robot 10 saniyede 3 top toplasın','Robot hızlı olsun'],a:[1],plain:true},
  {t:'mc',q:'Şasi maçta yamuldu. Nasıl güçlendirirsin?',opts:['Çapraz destekle üçgenler eklerim','Şasiyi boyarım','Cıvataları sökerim'],a:0},
  {t:'order',q:'Robot tasarımını sırala.',lines:true,plain:true,items:['Oyun kurallarını oku','Robotun ne yapacağına karar ver','Taslak ve CAD çiz','Prototip yap ve test et','Geliştir']},
  {t:'type',q:'Robot saniyede 3 metre gidiyor. Saha 15 metre. Bir uçtan öbürüne kaç saniyede gider?',a:['5','beş','bes'],tip:'15 ÷ 3 = 5.'},
  {t:'mc',boss:true,q:'Robot iyi oynadı ama asansör yavaştı. Takım ne yapar?',opts:['Asansörün dişli oranını değiştirip test eder','Asansörü söküp atar','Hiçbir şey yapmaz'],a:0}
 ]}
],
 kupa:[
  {t:'mc',q:'Tank sürüşünde robot nasıl düz gider?',opts:['İki taraf aynı hızda döner','Sadece sol taraf döner','Bir taraf ileri, diğeri geri','Tekerlekler durur'],a:0},
  {t:'mc',q:'Toplayıcının silindirleri nasıl dönmeli?',opts:['Zıt yönlerde','Aynı yönde','Hiç dönmemeli','Rastgele'],a:0},
  {t:'mc',q:'Robot kolu hangi basit makinedir?',opts:['Kaldıraç','Vida','Eğik düzlem','Makara'],a:0},
  {t:'mc',q:'Ağır kol için nasıl bir dişli oranı seçilir?',opts:['Büyük (yavaş ama güçlü)','Küçük (hızlı ama zayıf)','Oran fark etmez','Dişli kullanılmaz'],a:0},
  {t:'mc',q:'Asansörde genelde ne kullanılır?',opts:['Makara ve zincir','Mıknatıs','Su','Lastik bant'],a:0},
  {t:'type',q:'Tekerlek çevresi 25 cm. 4 tur atarsa kaç cm gider?',a:['100','yüz','yuz']}
 ]};
