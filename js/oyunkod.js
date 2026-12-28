/* #BilimKıvılcımı · Oyun Programlama (Yazılım 10. ünite) ve "oyun" alıştırması.
   oyun: çocuk koddaki sayıları seçer, sonra o kurallarla GERÇEKTEN oynar. Dokununca (ya da boşluk tuşuyla) Çark zıplar.
     {t:'oyun', q, kod:'hiz = {0}\nyercekimi = 8\nziplama = {1}', ad:['hiz','ziplama'], sec:[[5,2,14],[8,3]],
      sabit:{yercekimi:8}, hedef:3, tip}
     ad[i]: {i} boşluğunun değiştirdiği değer. sabit: kodda sabit yazan değerler. hedef: atlanacak engel sayısı.
   Kaybetmek kalp götürmez: ayar geçilebilirse yeniden oynanır, geçilemezse nedeni söylenir ve sayı değiştirilir.
   Üç kez çarpan çocuğa Anka yardım eder: Çark o turu kendisi oynar. robotatolye.js'ten sonra, egitim.js'ten ÖNCE yüklenir. */
'use strict';
(function(){
const C=GK,W=360,H=190,YER=152,BX=64,BW=26,BH=30,EW=18,EH=34,ARA=300,UST=190; /* UST: bundan yükseğe çıkan Çark ekrandan uçup gider */
const ses=k=>{try{if(typeof sfx==='object'&&sfx[k])sfx[k]()}catch(e){}};
/* Çocuğun 1-20 arası sayıları -> ekran birimleri */
const olcek=a=>({v:a.hiz*36,g:a.yercekimi*180,j:a.ziplama*60});
/* Bu ayarla engel geçilebilir mi? Geçilemiyorsa nedeni */
function gecilir(a){const {v,g,j}=olcek(a),yuk=j*j/(2*g),hava=2*j/g;
  if(yuk<=EH+3)return {ok:false,neden:'alcak'};
  if(yuk>UST)return {ok:false,neden:'ucuyor'};
  const kok=Math.sqrt(j*j-2*g*EH);
  if(2*kok/g<(EW+BW)/v)return {ok:false,neden:'yavas'};                       /* engelin üstünde yeterince kalamıyor */
  if(ARA/v-hava/2-(EW+BW)/2/v<(j-kok)/g+.03)return {ok:false,neden:'hizli'}; /* inince sonrakine yetişemiyor */
  return {ok:true}}
const NEDEN={
 alcak:'Çark yeterince yükseğe zıplayamıyor. Zıplama gücünü artır ya da yer çekimini azalt.',
 ucuyor:'Çark ekrandan uçup gitti! Yer çekimini artır ya da zıplamayı azalt.',
 hizli:'Engeller çok hızlı geliyor. Hızı azalt.',
 yavas:'Engel altından geçerken Çark yere iniyor. Hızı biraz artır.'};
const T={oto:false,kat:1}; /* testler için: kendi oynasın, kaç kat hızlı aksın */

if(!document.getElementById('oy-css')){const st=document.createElement('style');st.id='oy-css';st.textContent=`
.oy-s{position:relative;border:2px solid var(--line);border-radius:12px;overflow:hidden;background:#FBF6EA;touch-action:manipulation;cursor:pointer;user-select:none;-webkit-user-select:none}
.oy-s canvas{display:block;width:100%;height:auto}
.oy-s:focus-visible{outline:3px solid var(--focus);outline-offset:2px}
.oy-i{margin:0;text-align:center;font:800 .98rem/1.35 var(--body);color:var(--ink);min-height:1.4em}
@media(max-height:560px){.oy-s{max-width:330px;margin:0 auto}}`;document.head.appendChild(st)}

function ciz(x,d){const r=(a,b,w,h,q,f,s=2.5)=>{x.beginPath();if(x.roundRect)x.roundRect(a,b,w,h,q);else x.rect(a,b,w,h);x.fillStyle=f;x.fill();if(s){x.lineWidth=s;x.strokeStyle=C.ink;x.stroke()}};
  x.fillStyle='#EAF1EE';x.fillRect(0,0,W,YER);x.fillStyle='#F2E4C4';
  [[40,34],[150,48],[285,30]].forEach(([a,b])=>{const q=((a-d.yol*.2)%(W+80)+W+80)%(W+80)-40;x.beginPath();x.arc(q,b,13,0,7);x.arc(q+17,b-5,16,0,7);x.arc(q+36,b,12,0,7);x.fill()});
  x.fillStyle=C.oliveL;x.fillRect(0,YER,W,H-YER);x.fillStyle=C.olive;for(let i=0;i<14;i++){const q=((i*32-d.yol)%(14*32)+14*32)%(14*32)-32;x.fillRect(q,YER+13,17,4)}
  x.fillStyle=C.ink;x.fillRect(0,YER,W,3);
  d.engel.forEach(e=>{r(e.x,YER-EH,EW,EH,4,C.ember);x.lineWidth=2;x.beginPath();x.moveTo(e.x+3,YER-EH+4);x.lineTo(e.x+EW-3,YER-4);x.moveTo(e.x+EW-3,YER-EH+4);x.lineTo(e.x+3,YER-4);x.stroke()});
  const y=YER-d.y-BH,hv=d.y>1;x.save();x.translate(BX,y);
  r(5,BH-7,7,7,3,C.ink,0);r(BW-12,BH-7,7,7,3,C.ink,0);r(0,0,BW,BH-6,7,d.carpti?C.garnet:C.olive);x.beginPath();x.moveTo(BW/2,0);x.lineTo(BW/2,-7);x.stroke();x.beginPath();x.arc(BW/2,-9,3,0,7);x.fillStyle=C.ember;x.fill();
  x.fillStyle=C.gold;x.beginPath();x.arc(8,9,hv?4:3.4,0,7);x.arc(BW-8,9,hv?4:3.4,0,7);x.fill();x.strokeStyle=C.cream;x.lineWidth=2;x.beginPath();if(d.carpti){x.moveTo(8,19);x.lineTo(BW-8,19)}else x.arc(BW/2,14,5,.3,2.84);x.stroke();x.restore();
  x.font='800 17px Manrope,system-ui,sans-serif';x.textAlign='right';x.fillStyle=C.ink;x.fillText('puan = '+d.puan,W-12,24)}

/* Oyunu oynatır. Sonuç: 'gecti' | 'carpti' | 'uctu' | 'kapandi' */
function oyna(cv,ayar,hedef,oto,alan){return new Promise(bitir=>{
  const x=cv.getContext('2d'),{v,g,j}=olcek(ayar),d={y:0,vy:0,yol:0,puan:0,carpti:false,engel:[]};
  d.engel=[0,1,2].map(i=>({x:W+40+i*ARA,say:false}));let once=0,bitti=false;
  const zipla=()=>{if(!bitti&&d.y<=0){d.vy=j;d.y=.01;ses('tap')}};
  const dok=e=>{e.preventDefault();zipla()},tus=e=>{if(e.code==='Space'||e.key==='ArrowUp'){e.preventDefault();e.stopPropagation();zipla()}};
  alan.addEventListener('pointerdown',dok);addEventListener('keydown',tus,true);
  const son=s=>{bitti=true;alan.removeEventListener('pointerdown',dok);removeEventListener('keydown',tus,true);ciz(x,d);bitir(s)};
  const kare=t=>{if(!cv.isConnected){son('kapandi');return}
    if(document.hidden){once=0;requestAnimationFrame(kare);return}
    const top=(once?Math.min(50,t-once):0)*T.kat;once=t;
    for(let k=top;k>0;k-=8){const s=Math.min(8,k)/1000;
      d.yol+=v*s;if(d.y>0||d.vy>0){d.y+=d.vy*s;d.vy-=g*s;if(d.y<=0){d.y=0;d.vy=0}if(d.y>UST){ses('bad');son('uctu');return}}
      for(const e of d.engel){e.x-=v*s;
        if(oto&&!e.zip&&(e.x+EW/2-BX-BW/2)/v<=j/g){e.zip=true;zipla()}
        if(e.x<BX+BW-4&&e.x+EW>BX+4&&d.y<EH-2){d.carpti=true;ses('bad');son('carpti');return}
        if(!e.say&&e.x+EW<BX){e.say=true;d.puan++;ses('pick')}
        if(e.x<-40){e.x=Math.max(...d.engel.map(q=>q.x))+ARA;e.say=false;e.zip=false}}
      if(d.puan>=hedef&&d.y<=0){son('gecti');return}}
    ciz(x,d);requestAnimationFrame(kare)};
  requestAnimationFrame(kare)})}

EXT.oyun={btn:'Oyna',
 hint(ex){return String(ex.tip||'').split(/(?<=[.!?])\s+/)[0]||'Sayıları değiştir ve ne olduğunu gör.'},
 build(ex,c){const {el,o}=c,src=String(ex.kod||''),sec=(ex.sec||[]).map(a=>a.slice()),pick=sec.map(()=>-1);let akt=0,carpma=0,oynuyor=false;
  const ord=sec.map(a=>typeof shuffle==='function'?shuffle(a.map((_,i)=>i)):a.map((_,i)=>i));
  const kodH=()=>src.split('\n').map((l,i)=>`<span class="kd-l"><b>${i+1}</b>${esc(l).replace(/\{(\d)\}/g,(m,k)=>`<button type="button" class="kd-slot ${pick[+k]>=0?'set':''} ${+k===akt&&sec.length>1?'act':''}" data-s="${k}" aria-label="${esc(ex.ad[+k])} değeri">${pick[+k]>=0?sec[+k][pick[+k]]:'?'}</button>`)}</span>`).join('');
  el.innerHTML=c.qHead(ex,c.top)+`<div class="kd"><div class="kd-ed"><div class="kd-bar"><i></i><i></i><i></i>oyun.py</div><pre class="kd-code"></pre></div><div class="kd-tray" role="group" aria-label="Seçenekler"></div>
   <div class="oy-s" role="button" tabindex="0" aria-label="Oyun alanı. Zıplamak için dokun ya da boşluk tuşuna bas"><canvas width="${W*2}" height="${H*2}"></canvas></div><p class="oy-i" aria-live="polite">Sayıyı seç, sonra Oyna’ya bas.</p></div>`;
  const cv=$('canvas',el),x=cv.getContext('2d'),alan=$('.oy-s',el),yazi=$('.oy-i',el);x.scale(2,2);
  const ayar=()=>{const a=Object.assign({hiz:5,yercekimi:8,ziplama:8},ex.sabit);ex.ad.forEach((n,i)=>{if(pick[i]>=0)a[n]=sec[i][pick[i]]});return a};
  const goster=()=>{$('.kd-code',el).innerHTML=kodH();$('.kd-tray',el).innerHTML=(ord[akt]||[]).map(i=>`<button type="button" class="kd-ch" data-c="${i}" aria-pressed="${pick[akt]===i}">${sec[akt][i]}</button>`).join('');c.ch()};
  const sec1=i=>{pick[akt]=i;carpma=0;ses('tap');const n=pick.findIndex(p=>p<0);if(n>=0)akt=n;goster()};
  el.addEventListener('click',e=>{if(o.done||oynuyor)return;const s=e.target.closest('.kd-slot'),h=e.target.closest('.kd-ch');if(s){akt=+s.dataset.s;goster();return}if(h)sec1(+h.dataset.c)});
  o.key=k=>{const n=+k,a=ord[akt]||[];if(!oynuyor&&n>=1&&n<=a.length)sec1(a[n-1])};
  o.ready=()=>!oynuyor&&pick.every(p=>p>=0);
  goster();ciz(x,{y:0,yol:0,puan:0,engel:[{x:230}]});
  o.check=async()=>{oynuyor=true;const a=ayar(),G=gecilir(a),yardim=T.oto||(G.ok&&carpma>=3);
   $$('.kd-ch,.kd-slot',el).forEach(b=>b.disabled=true);if(alan.scrollIntoView)alan.scrollIntoView({block:'nearest'});
   yazi.textContent=yardim?'Bu kez Çark kendisi oynuyor, izle!':'Zıplamak için oyuna dokun!';
   const s=await oyna(cv,a,ex.hedef||3,yardim,alan);oynuyor=false;
   $$('.kd-ch,.kd-slot',el).forEach(b=>b.disabled=false);
   if(s==='gecti'){o.done=true;$$('.kd-ch,.kd-slot',el).forEach(b=>b.disabled=true);yazi.textContent=(ex.hedef||3)+' engeli de geçtin!';return {ok:true,ans:'',tip:ex.tip}}
   carpma++;yazi.textContent=G.ok?(carpma>=3?'Zor oldu, değil mi? Bir daha bas, Çark göstersin.':'Çarptın! Biraz daha erken ya da geç zıpla.'):NEDEN[G.neden];
   return {more:true,btn:G.ok?'Yeniden oyna':'Tekrar dene'}}
 }};
Object.defineProperty(EXT.oyun,'_t',{value:{gecilir,T,olcek},enumerable:false});

/* ===================== Görseller ===================== */
const bot=(x,y,k=1)=>yzBotK(x,y,k);
function yzBotK(x,y,k){return `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -40V-48" stroke="${C.ink}" stroke-width="3"/><circle cy="-51" r="4" fill="${C.ember}"/><rect x="-17" y="-40" width="34" height="34" rx="9" fill="${C.olive}" stroke="${C.ink}" stroke-width="3"/><circle cx="-7" cy="-26" r="4.5" fill="${C.gold}"/><circle cx="7" cy="-26" r="4.5" fill="${C.gold}"/><path d="M-6 -15Q0 -10 6 -15" fill="none" stroke="${C.cream}" stroke-width="3" stroke-linecap="round"/><rect x="-12" y="-7" width="8" height="8" rx="3" fill="${C.ink}"/><rect x="4" y="-7" width="8" height="8" rx="3" fill="${C.ink}"/></g>`}
const kutu=(x,y)=>`<rect x="${x-10}" y="${y-34}" width="20" height="34" rx="4" fill="${C.ember}" stroke="${C.ink}" stroke-width="3"/>`;
Object.assign(FIG,{
 oyKare:`<svg viewBox="0 0 360 140">${[0,1,2,3].map(i=>`<rect x="${8+i*88}" y="20" width="80" height="84" rx="8" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.5"/><path d="M${10+i*88} 92H${86+i*88}" stroke="${C.oliveL}" stroke-width="5"/>${bot(26+i*88+i*8,90-[0,22,26,4][i],.62)}${gt(48+i*88,124,(i+1)+'. kare',{s:12})}`).join('')}</svg>`,
 oyFilm:`<svg viewBox="0 0 360 140"><path d="M10 116H350" stroke="${C.oliveL}" stroke-width="6"/>${[[46,0,.25],[110,34,.45],[176,46,.7],[242,34,.85],[308,0,1]].map(([x,h,a])=>`<g opacity="${a}">${bot(x,114-h,.8)}</g>`).join('')}<path class="gflow" d="M46 60Q176 -30 308 60" fill="none" stroke="${C.terra}" stroke-width="3" stroke-dasharray="6 6"/>${gt(180,136,'Kareler hızla değişince hareket görünür',{s:12,c:C.terra})}</svg>`,
 oyDongu:`<svg viewBox="0 0 360 190">${[[180,34,'1. Tuşa bak',C.blue],[292,120,'2. Hesapla',C.olive],[68,120,'3. Çiz',C.terra]].map(([x,y,t,r])=>`<rect x="${x-60}" y="${y-22}" width="120" height="44" rx="12" fill="${r}" stroke="${C.ink}" stroke-width="2.5"/>${gt(x,y+6,t,{s:15,c:C.cream})}`).join('')}<path class="gflow" d="M244 42Q292 52 292 94M232 128H132M68 94Q68 52 116 42" fill="none" stroke="${C.ink}" stroke-width="4" stroke-dasharray="6 5"/>${gt(180,180,'Saniyede 60 kez döner',{s:13,c:C.terra})}</svg>`,
 oyYer:`<svg viewBox="0 0 360 170"><path d="M10 146H350" stroke="${C.oliveL}" stroke-width="6"/><path d="M60 140Q180 -70 300 140" fill="none" stroke="${C.steelD}" stroke-width="3" stroke-dasharray="5 6"/>${bot(60,144,.7)}${bot(180,60,.7)}${bot(300,144,.7)}<path d="M106 92V58M98 66L106 56L114 66" fill="none" stroke="${C.olive}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M254 58V92M246 84L254 94L262 84" fill="none" stroke="${C.red}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${gt(74,52,'yavaşlar',{s:13,c:C.olive})}${gt(292,60,'hızlanır',{s:13,c:C.red})}</svg>`,
 oyCarp:`<svg viewBox="0 0 360 150"><path d="M10 122H350" stroke="${C.oliveL}" stroke-width="6"/>${bot(74,120,.9)}${kutu(140,120)}<path d="M52 70H96V122H52ZM128 84H152V122H128Z" fill="none" stroke="${C.blue}" stroke-width="2.5" stroke-dasharray="5 4"/>${gt(98,144,'Kutular ayrı: çarpışma yok',{s:11})}${bot(262,120,.9)}${kutu(284,120)}<path d="M240 70H284V122H240ZM272 84H296V122H272Z" fill="none" stroke="${C.red}" stroke-width="2.5" stroke-dasharray="5 4"/>${gt(270,144,'Kutular üst üste: çarptı!',{s:11,c:C.red})}</svg>`
});
})();

/* ===================== 10. ÜNİTE: OYUN PROGRAMLAMA ===================== */
const YAZ10={id:'u10',field:'yazilim',ord:5.8,icon:'puzzle',title:'Oyun Programlama',desc:'Kendi oyununun kurallarını yaz.',badge:'Oyun Yapımcısı',deco:'happy',
 guide:[{h:'Oyun döngüsü',p:'Oyun, çok hızlı dönen bir döngüdür. Her turda tuşa bakar, yeni yerleri hesaplar ve ekrana çizer.'},
        {h:'Yer çekimi bir sayıdır',p:'Zıplayan karakterin hızı her karede biraz azalır, sonra aşağı doğru artar.',code:'y = y + hiz\nhiz = hiz - yercekimi'},
        {h:'Çarpışma',p:'İki şeklin kutuları üst üste gelirse çarpışmışlardır. Bunu bir "eğer" ile sorarız.'}],
 gloss:[
  ['Kare (frame)','Oyunun ekrana çizdiği tek bir resim. Saniyede çok sayıda kare çizilir.'],
  ['Oyun döngüsü','Tuşa bak, hesapla, çiz: oyun bitene kadar tekrar eder.'],
  ['Çarpışma','İki nesnenin kutularının üst üste gelmesi.','if carpisti:\n    print("Oyun bitti")'],
  ['Oyun dengesi','Oyunun ne çok kolay ne çok zor olması için sayıların ayarlanması.']],
 lessons:[
 {id:'ual1',title:'Oyun bir döngüdür',ex:[
  {t:'tahmin',once:'oyKare',sonra:'oyFilm',q:'Bu dört resmi çok hızlı arka arkaya gösterirsek ne görürüz?',opts:['Zıplayan bir robot','Yan yana dört robot','Titreyen tek bir resim'],a:0,tip:'Defterin köşesine çizip hızla çevirdiğin resimleri düşün.',neden:'Resimler hızla değişince gözümüz hareket görür. Çizgi filmler ve oyunlar böyle çalışır.'},
  {t:'info',fig:'oyDongu',h:'Oyun döngüsü',p:'Oyun hiç durmayan bir <b>döngüdür</b>. Her turda tuşa bakar, yeni yerleri hesaplar ve ekrana bir <b>kare</b> çizer.',adim:['Kare, ekrandaki tek bir resimdir.','Bu döngü saniyede 60 kez döner.']},
  {t:'sira',q:'Oyun döngüsünün bir turunu sırala.',kart:[['klavye','Tuşa bak'],['hesap','Yeni yeri hesapla'],['ekran','Ekrana çiz']]},
  {t:'oyun',q:'İlk oyunun. Zıplama gücünü seç, 3 engeli atla.',kod:'hiz = 5\nyercekimi = 8\nziplama = {0}',ad:['ziplama'],sec:[[8,3]],sabit:{hiz:5,yercekimi:8},hedef:3,tip:'Zıplama sayısı, Çark’ın ne kadar yükseğe çıkacağını belirler. Engelin üstünden geçebilmeli.'},
  {t:'iz',q:'Oyun her saniye 60 kare çiziyor. 2 saniyede kaç kare olur? Kodu izle.',code:'kare = 0\nfor saniye in range(2):\n    kare = kare + 60\nprint(kare)',
   adim:[{s:0,k:'kare',v:'0',oto:1},{s:2,k:'kare',v:'60',y:['1','0'],ip:'Kutudaki 0’a 60 ekle.'},{s:2,k:'kare',v:'120',y:['61','60'],ip:'Kutuda artık 60 var. Bir 60 daha ekle.'},{s:3,k:'ekran',v:'120',y:['kare','60'],ip:'print kutudaki sayıyı yazar, kutunun adını değil.'}],
   sv:[{q:'Bu oyun her saniye 30 kare çiziyor. 2 saniyede kaç kare olur? Kodu izle.',code:'kare = 0\nfor saniye in range(2):\n    kare = kare + 30\nprint(kare)',
        adim:[{s:0,k:'kare',v:'0',oto:1},{s:2,k:'kare',v:'30',y:['1','0'],ip:'Kutudaki 0’a 30 ekle.'},{s:2,k:'kare',v:'60',y:['31','30'],ip:'Kutuda artık 30 var. Bir 30 daha ekle.'},{s:3,k:'ekran',v:'60',y:['kare','30'],ip:'print kutudaki sayıyı yazar, kutunun adını değil.'}]},
       {},
       {code:'kare = 0\nfor saniye in range(3):\n    kare = kare + 60\nprint(kare)',
        adim:[{s:0,k:'kare',v:'0',oto:1},{s:2,k:'kare',v:'60',y:['1','0'],ip:'Kutudaki 0’a 60 ekle.'},{s:2,k:'kare',v:'120',y:['61','60'],ip:'Kutuda artık 60 var. Bir 60 daha ekle.'},{s:2,k:'kare',v:'180',y:['121','120'],ip:'Döngü 3 kez döner. Bir 60 daha ekle.'},{s:3,k:'ekran',v:'180',y:['kare','120'],ip:'print kutudaki sayıyı yazar, kutunun adını değil.'}]}]},
  {t:'tamir',boss:true,q:'Çark ekranda hiç kıpırdamıyor. Hatalı satırı bul, onar.',kod:'while oyun_acik:\n    tusa_bak()\n    hesapla()\nciz()',hata:3,sec:['    ciz()','print("ciz")','    hesapla()'],cikti:['Çark hareket ediyor'],tip:'Döngü her turda yalnız içeri girintili satırları çalıştırır.',neden:'Çizim döngünün içinde olmalı. Yoksa ekrana hiç yeni kare gelmez.',
   sv:[{kod:'while oyun_acik:\n    tusa_bak()\n    hesapla()\n    tusa_bak()',sec:['    ciz()','    hesapla()','    bekle()'],tip:'Bir oyun turunda yapılan üç işi hatırla. Hangisi iki kez var, hangisi hiç yok?',neden:'Döngü çizmezse ekrana yeni kare gelmez.'},
       {},
       {kod:'x = 0\nwhile oyun_acik:\n    tusa_bak()\n    x = 0\n    ciz(x)',sec:['    x = x + 5','    x = 5','    x = x'],tip:'Her turda x kutusunda hangi sayı kalıyor? Turları tek tek düşün.',neden:'x her turda 5 artarsa Çark her karede biraz ilerler.'}]}
 ]},
 {id:'ual2',title:'Yer çekimi ve zıplama',ex:[
  {t:'oyun',q:'Biri yer çekimini Ay’daki gibi çok az yazmış. Çark uçup gidiyor. Düzelt.',kod:'hiz = 5\nyercekimi = {0}\nziplama = 8',ad:['yercekimi'],sec:[[8,1]],sabit:{hiz:5,ziplama:8},hedef:3,tip:'Yer çekimi Çark’ı aşağı çeker. Daha güçlü çekmesi için sayı nasıl olmalı?'},
  {t:'info',fig:'oyYer',h:'Yukarı çık, aşağı in',p:'Zıplayınca yukarı doğru hızın büyüktür. <b>Yer çekimi</b> bu hızı her karede biraz azaltır.',adim:['Hız sıfır olunca en tepedesin.','Sonra aşağı doğru hızlanarak düşersin.']},
  {t:'iz',q:'Çark zıplıyor. Her satırda kutulara ne olur, sen bul.',code:'y = 0\nhiz = 6\ny = y + hiz\nhiz = hiz - 2\ny = y + hiz\nprint(y)',
   adim:[{s:0,k:'y',v:'0',oto:1},{s:1,k:'hiz',v:'6',oto:1},{s:2,k:'y',v:'6',y:['0','8'],ip:'y kutusuna hız kadar ekle.'},{s:3,k:'hiz',v:'4',y:['8','2'],ip:'Yer çekimi hızı 2 azaltır.'},{s:4,k:'y',v:'10',y:['12','4'],ip:'y’de 6 var, hız artık 4.'},{s:5,k:'ekran',v:'10',y:['y','6'],ip:'print, y kutusundaki sayıyı yazar.'}],
   sv:[{code:'y = 0\nhiz = 4\ny = y + hiz\nhiz = hiz - 2\ny = y + hiz\nprint(y)',
        adim:[{s:0,k:'y',v:'0',oto:1},{s:1,k:'hiz',v:'4',oto:1},{s:2,k:'y',v:'4',y:['0','6'],ip:'y kutusuna hız kadar ekle.'},{s:3,k:'hiz',v:'2',y:['6','4'],ip:'Yer çekimi hızı 2 azaltır.'},{s:4,k:'y',v:'6',y:['8','2'],ip:'y’de 4 var, hız artık 2.'},{s:5,k:'ekran',v:'6',y:['y','4'],ip:'print, y kutusundaki sayıyı yazar.'}]},
       {},
       {code:'y = 0\nhiz = 6\ny = y + hiz\nhiz = hiz - 2\ny = y + hiz\nhiz = hiz - 2\ny = y + hiz\nprint(y)',
        adim:[{s:0,k:'y',v:'0',oto:1},{s:1,k:'hiz',v:'6',oto:1},{s:2,k:'y',v:'6',y:['0','8'],ip:'y kutusuna hız kadar ekle.'},{s:3,k:'hiz',v:'4',y:['8','2'],ip:'Yer çekimi hızı 2 azaltır.'},{s:4,k:'y',v:'10',y:['12','4'],ip:'y’de 6 var, hız artık 4.'},{s:5,k:'hiz',v:'2',y:['6','0'],ip:'Hız yine 2 azalır.'},{s:6,k:'y',v:'12',y:['14','10'],ip:'y’de 10 var, hız artık 2.'},{s:7,k:'ekran',v:'12',y:['y','2'],ip:'print, y kutusundaki sayıyı yazar.'}]}]},
  {t:'mc',q:'Yer çekimini iki katına çıkarırsak zıplama nasıl olur?',opts:['Daha alçak ve kısa','Daha yüksek ve uzun','Hiç değişmez'],a:0,tip:'Hız her karede daha çok azalırsa tepeye ne zaman varılır?',neden:'Hız daha çabuk sıfıra iner, bu yüzden Çark daha az yükselir ve çabuk iner.'},
  {t:'tamir',q:'Çark zıplayınca hiç inmiyor, hep yükseliyor. Hatayı bul, onar.',kod:'y = y + hiz\nhiz = hiz + yercekimi\nciz(y)',hata:1,sec:['hiz = hiz - yercekimi','hiz = hiz * yercekimi','hiz = yercekimi'],tip:'Yer çekimi yukarı doğru hızı büyütmeli mi, küçültmeli mi?',neden:'Yer çekimi yukarı doğru hızı her karede azaltır. Hız sıfırın altına inince Çark geri iner.'},
  {t:'kod',dil:'py',boss:true,q:'Çark tam 12 birim yükselsin. Yer çekimini seç.',kod:'y = 0\nhiz = 6\nfor kare in range(3):\n    y = y + hiz\n    hiz = hiz - {0}\nprint(y)',sec:[['2','3','1']],hedef:{cikti:['12']},tip:'Her turda hızı y’ye ekle, sonra azalt. Turları tek tek topla.',neden:'Hız her karede 2 azalınca Çark 6, 4 ve 2 birim çıkar. Toplam 12 eder.',
   sv:[{q:'Hız her karede 2 azalsın. Ekranda 12 yazsın.',sec:[['2','6','0']],tip:'Kodda hızı azaltan satırı bul. Orada kaç çıkmalı?'},
       {},
       {q:'Çark tepeye varınca dursun. Ekranda 12 yazsın.',kod:'y = 0\nhiz = 6\nwhile hiz {0} 0:\n    y = y + hiz\n    hiz = hiz - {1}\nprint(y)',sec:[['>','<'],['2','4']],tip:'Döngü hız sıfırdan büyükken dönmeli. Sonra azalan hızları topla.',neden:'Hız 6, 4, 2 diye azalır. Sıfır olunca koşul yanlış olur ve Çark tepede durur.'}]}
 ]},
 {id:'ual3',title:'Çarpışma ve puan',ex:[
  {t:'oyun',q:'Engeller çok hızlı geliyor. Hızı ayarla, 4 engeli geç.',kod:'hiz = {0}\nyercekimi = 8\nziplama = 8',ad:['hiz'],sec:[[6,20]],sabit:{yercekimi:8,ziplama:8},hedef:4,tip:'Çark’ın zıplayıp inmesine zaman kalmalı. Engeller ne kadar hızlı gelmeli?'},
  {t:'info',fig:'oyCarp',h:'Kutular değdi mi?',p:'Bilgisayar resme bakmaz. Her şeyin çevresinde görünmez bir <b>kutu</b> vardır.',adim:['Kutular üst üste gelirse çarpışma olur.','Bunu bir if ile sorarız.']},
  {t:'iz',q:'Engel sola kayıyor. 50’nin altına inerse Çark’a değer. Kodu izle.',code:'engel_x = 70\nengel_x = engel_x - 30\nif engel_x < 50:\n    print("Çarptı")\nprint("Devam")',
   adim:[{s:0,k:'engel_x',v:'70',oto:1},{s:1,k:'engel_x',v:'40',y:['100','30'],ip:'Engel sola kayıyor. 70’ten 30 çıkar.'},{s:2,k:'kosul',v:'doğru',y:['yanlış'],ip:'Kutudaki sayı 50’den küçük mü?'},{s:3,k:'ekran',v:'Çarptı',y:['Devam'],ip:'Koşul doğruysa içerideki satır çalışır.'},{s:4,k:'ekran',v:'Devam',y:['Çarptı'],ip:'Bu satır if’in dışında, her zaman çalışır.'}],
   sv:[{code:'engel_x = 70\nengel_x = engel_x - 10\nif engel_x < 50:\n    print("Çarptı")\nprint("Devam")',
        adim:[{s:0,k:'engel_x',v:'70',oto:1},{s:1,k:'engel_x',v:'60',y:['80','10'],ip:'Engel sola kayıyor. 70’ten 10 çıkar.'},{s:2,k:'kosul',v:'yanlış',y:['doğru'],ip:'Kutudaki sayı 50’den küçük mü?'},{s:4,k:'ekran',v:'Devam',y:['Çarptı'],ip:'Koşul yanlışsa içerideki satır atlanır.'}]},
       {},
       {code:'engel_x = 90\nengel_x = engel_x - 25\nengel_x = engel_x - 25\nif engel_x < 50:\n    print("Çarptı")\nprint("Devam")',
        adim:[{s:0,k:'engel_x',v:'90',oto:1},{s:1,k:'engel_x',v:'65',y:['115','25'],ip:'Engel sola kayıyor. 90’dan 25 çıkar.'},{s:2,k:'engel_x',v:'40',y:['65','50'],ip:'Bir 25 daha çıkar.'},{s:3,k:'kosul',v:'doğru',y:['yanlış'],ip:'Kutudaki sayı 50’den küçük mü?'},{s:4,k:'ekran',v:'Çarptı',y:['Devam'],ip:'Koşul doğruysa içerideki satır çalışır.'},{s:5,k:'ekran',v:'Devam',y:['Çarptı'],ip:'Bu satır if’in dışında, her zaman çalışır.'}]}]},
  {t:'kod',dil:'py',q:'Çark 3 engel geçti. Ekranda puan 30 yazsın.',kod:'puan = 0\nfor engel in range(3):\n    puan = puan + {0}\nprint(puan)',sec:[['10','3','30']],hedef:{cikti:['30']},tip:'Döngü 3 kez döner. Her turda kaç eklenirse toplam 30 olur?',neden:'Her engelde 10 eklenir: 10, 20, 30.',
   sv:[{q:'Her engel 5 puan. Ekranda 10 yazsın. Döngü kaç kez dönmeli?',kod:'puan = 0\nfor engel in range({0}):\n    puan = puan + 5\nprint(puan)',sec:[['2','5','10']],hedef:{cikti:['10']},tip:'Her turda 5 eklenir. Kaç tane 5, 10 eder?',neden:'Döngü 2 kez döner: 5, sonra 10.'},
       {},
       {q:'Her engel 10 puan, bitişte 5 ödül var. Ekranda 75 yazsın.',kod:'puan = 0\nfor engel in range({0}):\n    puan = puan + 10\npuan = puan + {1}\nprint(puan)',sec:[['7','5','8'],['5','10','0']],hedef:{cikti:['75']},tip:'Önce ödülü ayır. Geriye kalan puan kaç engelden gelir?',neden:'7 engel 70 puan eder, 5 ödülle 75 olur.'}]},
  {t:'mc',q:'Oyuncular oyunu çok zor buldu. Ne yaparsın?',opts:['Hızı biraz azaltıp yeniden denerim','Hızı iki katına çıkarırım','Engelleri daha uzun yaparım'],a:0,tip:'Hangi değişiklik oyunu kolaylaştırır? Büyük adım mı, küçük adım mı?',neden:'Oyun yapımcıları sayıları azar azar değiştirip çok dener. Buna oyun dengesi denir.'},
  {t:'tamir',boss:true,q:'Çark 5 engel geçti ama puan hep 1. Hatayı bul, onar.',kod:'puan = 0\nfor engel in range(5):\n    puan = 1\nprint(puan)',hata:2,sec:['    puan = puan + 1','    puan = 1 + 1','    puan = puan + 0'],cikti:['5'],tip:'Her turda kutudaki eski puan korunuyor mu, siliniyor mu?',neden:'puan = puan + 1 eski puanın üstüne ekler. Böylece puan her engelde bir büyür.'}
 ]},
 {id:'ual4',title:'Görev: Çark’ın oyunu',gorev:{h:'Okul şenliği',p:'Şenlikte herkes senin oyununu oynayacak. Çark başrolde, son ayarları sen yapacaksın.'},ex:[
  {t:'bagla',mono:true,q:'Oyunun parçalarını kod satırlarıyla bağla.',tip:'Satırın başındaki kelime ne iş yaptığını söyler.',cift:[[null,'Değişken',null,'puan = 0'],[null,'Döngü',null,'while oyun_acik:'],[null,'Koşul',null,'if carpisti:'],[null,'Fonksiyon',null,'def zipla():']],
   sv:[{cift:[[null,'Değişken',null,'puan = 0'],[null,'Döngü',null,'while oyun_acik:'],[null,'Koşul',null,'if carpisti:']]},
       {},
       {cift:[[null,'Değişken',null,'can = can - 1'],[null,'Döngü',null,'for engel in range(5):'],[null,'Koşul',null,'if can == 0:'],[null,'Fonksiyon',null,'def zipla(y):']]}]},
  {t:'iz',q:'Çark yalnız yerdeyken zıplasın. y == 0 yerde demek. Kodu izle.',code:'y = 0\nhiz = 0\nif y == 0:\n    hiz = 8\nprint(hiz)',
   adim:[{s:0,k:'y',v:'0',oto:1},{s:1,k:'hiz',v:'0',oto:1},{s:2,k:'kosul',v:'doğru',y:['yanlış'],ip:'y kutusunda 0 var. 0, 0’a eşit mi?'},{s:3,k:'hiz',v:'8',y:['0','16'],ip:'Koşul doğruysa içerideki satır çalışır.'},{s:4,k:'ekran',v:'8',y:['0','hiz'],ip:'print, hiz kutusundaki sayıyı yazar.'}]},
  {t:'kod',dil:'py',q:'Yerdeyken Hop, havadayken Havada yazsın.',kod:'def zipla(y):\n    if y {0} 0:\n        print("Hop")\n    else:\n        print("Havada")\nzipla(0)\nzipla(6)',sec:[['==','>','!=']],hedef:{cikti:['Hop','Havada']},tip:'İlk çağrıda y 0, ikincide 6. Hangi işaret yalnız 0 için doğru olur?',neden:'== iki değerin eşit olup olmadığını sorar. Yalnız y 0 iken Hop yazar.',
   sv:[{q:'Çark yerde, y 0. Ekranda Hop yazsın.',kod:'y = 0\nif y {0} 0:\n    print("Hop")',sec:[['==','>']],hedef:{cikti:['Hop']},tip:'0, 0’dan büyük mü, yoksa 0’a eşit mi?',neden:'== eşitliği sorar. 0, 0’a eşit olduğu için Hop yazar.'},
       {},
       {q:'Yerdeyken Hop, havadayken Havada yazsın. İki boşluğu doldur.',kod:'def zipla(y):\n    if y {0} 0:\n        print("Hop")\n    else:\n        print({1})\nzipla(0)\nzipla(6)',sec:[['==','>','!='],['"Havada"','Havada','"Hop"']],hedef:{cikti:['Hop','Havada']},tip:'Önce işareti düşün. Sonra yazının tırnak isteyip istemediğine bak.',neden:'== yalnız y 0 iken doğrudur. Yazılar tırnak içinde yazılır.'}]},
  {t:'tamir',q:'Çark havadayken de zıplıyor ve uçup gidiyor. Hatayı bul, onar.',kod:'def zipla():\n    if dokundu:\n        hiz = 8',hata:1,sec:['    if dokundu and y == 0:','    if dokundu or y == 0:','    if y > 0:'],tip:'Çark ne zaman zıplayabilmeli? Dokunmaktan başka bir şart daha düşün.',neden:'and iki şartı birden ister. Dokunduysan ve yerdeysen zıplarsın.'},
  {t:'oyun',boss:true,q:'Şenlik başlıyor. Hızı ve zıplamayı sen seç, 5 engeli geç.',kod:'hiz = {0}\nyercekimi = 8\nziplama = {1}',ad:['hiz','ziplama'],sec:[[5,7,20],[8,3]],sabit:{yercekimi:8},hedef:5,tip:'Önce zıplama engeli aşmaya yetsin. Sonra Çark’a inecek zaman bırakan hızı seç.'}
 ]}
],
 kupa:[
  {t:'ayir',q:'Oyun döngüsündeki satırları işine göre ayır.',kutular:['Hesapla','Çiz'],ogeler:[['y = y + hiz',0],['hiz = hiz - 2',0],['puan = puan + 10',0],['ciz(cark)',1],['ciz(engel)',1],['ciz(puan)',1]],tip:'Satır bir kutunun değerini mi değiştiriyor, ekrana mı gösteriyor?'},
  {t:'mc',q:'Yer çekimi sayısı küçülürse Çark ne yapar?',opts:['Havada daha uzun kalır','Daha çabuk düşer','Daha alçak zıplar'],a:0,tip:'Yer çekimi hızı her karede azaltır. Daha az azaltırsa ne olur?'},
  {t:'iz',q:'Ekranda hangi sayı görünür? Kodu adım adım izle.',code:'puan = 0\nfor i in range(3):\n    puan = puan + 5\nprint(puan)',
   adim:[{s:0,k:'puan',v:'0',oto:1},{s:2,k:'puan',v:'5',y:['0','3'],ip:'Kutudaki 0’a 5 ekle.'},{s:2,k:'puan',v:'10',y:['6','15'],ip:'Kutuda 5 var. Bir 5 daha ekle.'},{s:2,k:'puan',v:'15',y:['11','20'],ip:'Döngü 3 kez döner. Bir 5 daha ekle.'},{s:3,k:'ekran',v:'15',y:['puan','5'],ip:'print kutudaki sayıyı yazar.'}]},
  {t:'tamir',q:'Can bitince "Oyun bitti" yazsın ama kod çalışmıyor. Onar.',kod:'can = 0\nif can = 0:\n    print("Oyun bitti")',hata:1,sec:['if can == 0:','if can > 0:','if can != 0:'],cikti:['Oyun bitti'],tip:'Kutuya değer koymak ile iki değeri karşılaştırmak farklı işaretler ister.',neden:'Tek = kutuya değer koyar. == iki değeri karşılaştırır.'},
  {t:'bagla',q:'Kare sayısını ekranda göreceğin hareketle bağla.',tip:'Resimler ne kadar sık değişirse hareket o kadar akıcı görünür.',cift:[[null,'Saniyede 60 kare',null,'Akıcı hareket'],[null,'Saniyede 5 kare',null,'Takılan hareket'],[null,'Hiç yeni kare yok',null,'Donmuş görüntü']]},
  {t:'kod',dil:'py',q:'Çark 3 canla başladı. Kaç çarpmada can 0 olur?',kod:'can = 3\nfor carpma in range({0}):\n    can = can - 1\nprint(can)',sec:[['3','2','4']],hedef:{cikti:['0']},tip:'Her çarpmada can bir azalır. 3’ten 0’a kaç adım var?'}
 ]};
