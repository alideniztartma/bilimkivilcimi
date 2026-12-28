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
        {h:'Boşluk bırak',p:'3 mm cıvata tam 3 mm deliğe zor girer. Deliği biraz geniş yaparız, örneğin 3,2 mm.'}],
 gloss:[
  ['CAD','Parçaları bilgisayarda çizip tasarlama.'],
  ['Eskiz','Parçanın düz, kalınlığı olmayan ilk çizimi.'],
  ['Milimetre (mm)','Küçük uzunluk birimi. 10 mm = 1 cm.'],
  ['Montaj','Parçaların bilgisayarda birleştirilmiş hâli.'],
  ['Çakışma','Ekranda iki parçanın iç içe girmesi.'],
  ['3B yazıcı','Tasarımı kat kat eriterek gerçek parçaya çeviren makine.']],
 lessons:[
 {id:'mkc1',title:'Önce bilgisayarda',ex:[
  {t:'cad',q:'İlk parçan. Kaydırıcılarla ölçüleri hedefe getir.',bas:{en:20,boy:20},hedef:{en:60,boy:40,kal:10,delik:0},ac:['en','boy'],goster:true,tip:'En sağa doğru, boy arkaya doğru uzar.',neden:'Ekranda ölçü değiştirmek bedavadır, malzeme harcanmaz.',
   sv:[{bas:{en:20,boy:20},hedef:{en:50,boy:40,kal:10,delik:0}},
       {},
       {q:'İlk parçan. Üç ölçüyü de hedefe getir.',bas:{en:20,boy:20,kal:5},hedef:{en:70,boy:50,kal:15,delik:0},ac:['en','boy','kal']}]},
  {t:'info',fig:'clAdim',h:'Çiz, ölç, kalınlaştır',p:'<b>CAD</b>, parçayı bilgisayarda çizmektir. Parça üç adımda doğar.',adim:['Önce düz bir <b>eskiz</b> çizip kenarlara ölçü verirsin.','Sonra <b>kalınlık</b> verirsin, çizim gerçek bir parçaya dönüşür.']},
  {t:'sira',q:'CAD adımlarına sırayla dokun.',kart:[['yazi:Eskiz','Eskiz çiz'],['yazi:40 mm','Ölçü ver'],['yazi:Kalınlık','Kalınlık ver'],['yazi:3B','Yazıcıda bas']],tip:'Yazıcı kâğıt gibi düz bir çizimi basamaz.',
   sv:[{kart:[['yazi:Eskiz','Eskiz çiz'],['yazi:40 mm','Ölçü ver'],['yazi:Kalınlık','Kalınlık ver']]},
       {},
       {kart:[['olcualeti','Gerçek parçayı ölç'],['yazi:Eskiz','Eskiz çiz'],['yazi:40 mm','Ölçü ver'],['yazi:Kalınlık','Kalınlık ver'],['yazi:3B','Yazıcıda bas']]}]},
  {t:'hizli',q:'Bu iş ekranda mı yapılır, atölyede mi? Hızlıca ayır.',sol:'Atölyede',sag:'Ekranda',sure:25,kartlar:[['Eskiz çizmek',1],['Parçayı zımparalamak',0],['Kalınlık vermek',1],['Cıvatayı sıkmak',0],['Ölçüyü değiştirmek',1],['Basılan parçayı takmak',0]],tip:'Elinde bir alet gerekiyorsa atölye işidir.'},
  {t:'mc',q:'Parçayı kesmeden önce neden bilgisayarda çizeriz?',opts:['Hatayı malzeme harcamadan görürüz','Bilgisayarda çizilen parça daha sağlam olur','Böylece hiç ölçü almamıza gerek kalmaz'],a:0,tip:'Ekranda bir hatayı düzeltmek sana neye mal olur?',neden:'Ekranda düzeltmek bedavadır, kesilmiş malzeme ise geri gelmez.'},
  {t:'tamir',duz:true,boss:true,q:'Bu planla parça kâğıt gibi düz çıkar. Hatayı bul ve onar.',kod:'Kare bir eskiz çiz\nKenarlara 40 mm yaz\nKalınlığı 0 mm yap\nYazıcıda bas',hata:2,sec:['Kalınlığı 10 mm yap','Kenarları 80 mm yap','Eskizi daire yap'],cikti:['40 × 40 × 10 mm bir parça'],tip:'Hangi satır parçayı üç boyutlu yapacaktı?',neden:'Kalınlık sıfır olursa parça yalnızca düz bir çizim olarak kalır.'}
 ]},
 {id:'mkc2',title:'Milimetrik iş',ex:[
  {t:'cad',q:'Çizimde en 5 cm, boy 3 cm yazıyor. Milimetreye çevirip ayarla.',bas:{en:20,boy:60},hedef:{en:50,boy:30,kal:10,delik:0},ac:['en','boy'],tip:'Her santimetrede 10 milimetre vardır.',neden:'5 cm = 50 mm, 3 cm = 30 mm.',
   sv:[{q:'Parça 4 cm eninde. Eni milimetreyle ayarla.',bas:{en:20},hedef:{en:40,boy:40,kal:10,delik:0},ac:['en'],neden:'4 cm = 40 mm.'},
       {},
       {q:'En 8 cm, boy 6 cm, kalınlık 1,5 cm. Hepsini mm ile ayarla.',bas:{en:20,boy:20,kal:5},hedef:{en:80,boy:60,kal:15,delik:0},ac:['en','boy','kal'],neden:'8 cm = 80 mm, 6 cm = 60 mm, 1,5 cm = 15 mm.'}]},
  {t:'info',h:'Mühendisler milimetre konuşur',p:'CAD’de ölçüler çoğu zaman <b>milimetre</b> (mm) ile yazılır. 1 cm, 10 mm eder.'},
  {t:'bagla',q:'Her ölçüyü milimetre karşılığına bağla.',cift:[[null,'2 cm',null,'20 mm'],[null,'7 cm',null,'70 mm'],[null,'0,5 cm',null,'5 mm'],[null,'12 cm',null,'120 mm']],tip:'Santimetreyi 10 ile çarp. Virgüllü sayıda da aynısı geçerli.',
   sv:[{cift:[[null,'2 cm',null,'20 mm'],[null,'5 cm',null,'50 mm'],[null,'9 cm',null,'90 mm']]},
       {},
       {cift:[[null,'1,2 cm',null,'12 mm'],[null,'12 cm',null,'120 mm'],[null,'0,3 cm',null,'3 mm'],[null,'3 cm',null,'30 mm']]}]},
  {t:'tahmin',once:'clParca',sonra:'clDelik',q:'3 mm cıvata, tam 3 mm deliğe girer mi?',opts:['Çok zor girer, belki hiç girmez','Rahatça girer','Delikten geçip düşer'],a:0,tip:'İkisi aynı ölçüdeyse aralarında ne kadar boşluk kalır?',neden:'Yazıcı ve matkap kusursuz değildir. Deliği biraz geniş çizeriz, örneğin 3,2 mm.'},
  {t:'sec',q:'5 mm cıvata için hangi delik en uygun?',kart:[['yazi:4,8 mm','4,8 mm'],['yazi:5 mm','5 mm'],['yazi:5,3 mm','5,3 mm'],['yazi:9 mm','9 mm']],a:2,tip:'Biraz pay olmalı ama cıvata delikte sallanmamalı.',neden:'Delik cıvatadan biraz geniş olunca rahat girer ve sallanmaz.',
   sv:[{q:'3 mm cıvata için hangi delik en uygun?',kart:[['yazi:2,5 mm','2,5 mm'],['yazi:3,2 mm','3,2 mm'],['yazi:8 mm','8 mm']],a:1},
       {},
       {q:'8 mm mil için hangi delik en uygun?',kart:[['yazi:7,8 mm','7,8 mm'],['yazi:8 mm','8 mm'],['yazi:8,4 mm','8,4 mm'],['yazi:12 mm','12 mm']],a:2}]},
  {t:'mc',boss:true,q:'50 mm yazacaktın, yanlışlıkla 50 cm yazdın. Parça ne olur?',opts:['10 kat uzun olur','2 kat uzun olur','Aynı kalır, sayı değişmedi'],a:0,tip:'50 cm kaç milimetre eder? Önce onu hesapla.',neden:'50 cm = 500 mm, bu da 50 mm’nin 10 katı.'}
 ]},
 {id:'mkc3',title:'Parçalar buluşuyor',ex:[
  {t:'cad',q:'Sensör 40 mm geniş. İki yanına 10’ar mm pay bırak, eni ayarla.',bas:{en:30},hedef:{en:60,boy:40,kal:10,delik:0},ac:['en'],tip:'Pay sensörün iki yanına da eklenir.',neden:'10 + 40 + 10 = 60 mm.',
   sv:[{q:'Sensör 30 mm geniş. İki yanına 10’ar mm pay bırak, eni ayarla.',hedef:{en:50,boy:40,kal:10,delik:0},neden:'10 + 30 + 10 = 50 mm.'},
       {},
       {q:'Sensör 50 mm eninde, 30 mm boyunda. Her yanına 10 mm pay bırak.',bas:{en:30,boy:20},hedef:{en:70,boy:50,kal:10,delik:0},ac:['en','boy'],neden:'En 10 + 50 + 10 = 70 mm, boy 10 + 30 + 10 = 50 mm.'}]},
  {t:'info',h:'Montaj',p:'Parçaları ekranda birleştirmeye <b>montaj</b> denir. İki parça iç içe girerse buna <b>çakışma</b> denir.'},
  {t:'evet',q:'Ekrandaki bu durum bir çakışma mı?',kart:[['motor','Motor tekerin içine girmiş',true],['civata','Cıvata deliğinden geçiyor',false],['kutu','İki kutu birbirinin içine girmiş',true],['mesafesensor','Sensör tutucuya değiyor ama girmiyor',false]],tip:'Gerçekte iki katı parça aynı yeri paylaşabilir mi?'},
  {t:'cad',q:'Tutucunun ortasına 10 mm delik aç, kalınlığı 15 mm yap.',bas:{kal:5,delik:0},hedef:{en:60,boy:50,kal:15,delik:10},ac:['kal','delik'],tip:'Delik kaydırıcısı ortadaki deliğin çapını ayarlar.'},
  {t:'sec',q:'100 mm çubukta iki uçtan 20’şer mm içeride delik var. Aralarında kaç mm?',kart:[['yazi:60 mm','60 mm'],['yazi:80 mm','80 mm'],['yazi:140 mm','140 mm']],a:0,tip:'Çubuğun boyundan iki uçtaki payı çıkar.',neden:'100 − 20 − 20 = 60 mm.',
   sv:[{q:'80 mm çubukta iki uçtan 10’ar mm içeride delik var. Aralarında kaç mm?',kart:[['yazi:60 mm','60 mm'],['yazi:70 mm','70 mm'],['yazi:100 mm','100 mm']],neden:'80 − 10 − 10 = 60 mm.'},
       {},
       {q:'120 mm çubukta iki uçtan 15’er mm içeride delik var. Aralarında kaç mm?',kart:[['yazi:90 mm','90 mm'],['yazi:105 mm','105 mm'],['yazi:150 mm','150 mm']],neden:'120 − 15 − 15 = 90 mm.'}]},
  {t:'mc',boss:true,q:'Bastığın parça çok ağır ama gereğinden sağlam. Ne denersin?',opts:['Az yük taşıyan yerlerden boşluk açarım','Bütün parçayı yarı kalınlığa inceltirim','Delikleri kapatıp düz yaparım'],a:0,tip:'Hem hafif olsun hem de sağlam kalsın istiyorsun.',neden:'Robot parçalarındaki delikler bu yüzden var: az malzeme, yine sağlam.'}
 ]},
 {id:'mkcg',title:'Görev: Sensör tutucu',gorev:{h:'Çark’ın gözü düşüyor',p:'Çark’ın mesafe sensörü sallanıyor. Ona bir tutucu çizip 3B yazıcıda basacaksın.'},ex:[
  {t:'sira',q:'İşi doğru sırayla yap.',kart:[['mesafesensor','Sensörü ölç'],['yazi:CAD','Tutucuyu çiz'],['yazi:3B','Yazıcıda bas'],['robot','Takıp dene']],tip:'Ölçmeden çizersen parça uymaz.'},
  {t:'cad',q:'Sensör 50 mm eninde, 20 mm boyunda. Her yanına 10 mm pay bırak.',bas:{en:30,boy:20},hedef:{en:70,boy:40,kal:10,delik:0},ac:['en','boy'],tip:'Pay sensörün iki yanına da eklenir.',neden:'En 10 + 50 + 10 = 70 mm, boy 10 + 20 + 10 = 40 mm.',
   sv:[{q:'Sensör 40 mm eninde, 20 mm boyunda. Her yanına 10 mm pay bırak.',hedef:{en:60,boy:40,kal:10,delik:0},neden:'En 10 + 40 + 10 = 60 mm, boy 10 + 20 + 10 = 40 mm.'},
       {},
       {q:'Sensör eni 50, boyu 30 mm. Her yana 10 mm pay, kalınlık 15 mm.',bas:{en:30,boy:20,kal:5},hedef:{en:70,boy:50,kal:15,delik:0},ac:['en','boy','kal'],neden:'En 10 + 50 + 10 = 70 mm, boy 10 + 30 + 10 = 50 mm.'}]},
  {t:'sec',q:'Yazıcı 1 mm kalınlığı 4 dakikada basıyor. 10 mm kaç dakika sürer?',kart:[['yazi:40 dk','40 dakika'],['yazi:14 dk','14 dakika'],['yazi:2,5 dk','2,5 dakika']],a:0,tip:'Her milimetre için 4 dakika eklenir.',neden:'10 × 4 = 40 dakika.',
   sv:[{q:'Yazıcı 1 mm kalınlığı 4 dakikada basıyor. 5 mm kaç dakika sürer?',kart:[['yazi:20 dk','20 dakika'],['yazi:9 dk','9 dakika'],['yazi:1 dk','1 dakika']],neden:'5 × 4 = 20 dakika.'},
       {},
       {q:'Yazıcı 1 mm kalınlığı 4 dakikada basıyor. 15 mm kaç dakika sürer?',kart:[['yazi:60 dk','60 dakika'],['yazi:19 dk','19 dakika'],['yazi:45 dk','45 dakika']],neden:'15 × 4 = 60 dakika, yani tam 1 saat.'}]},
  {t:'bagla',q:'Her sorunu çözümüne bağla.',cift:[[null,'Cıvata girmiyor',null,'Deliği biraz genişlet'],[null,'Parça esniyor',null,'Kalınlaştır'],[null,'Sensör sığmıyor',null,'Eni artır'],[null,'Parça çok ağır',null,'İçinden boşluk aç']],tip:'Her sorunda hangi ölçü yetmiyor ya da fazla geliyor?'},
  {t:'mc',q:'İlk bastığın tutucu 1 mm dar geldi. Ne yaparsın?',opts:['Çizimde ölçüyü düzeltip yeniden basarım','Sensörü zımparalayıp inceltirim','Tutucuyu zorlayıp takarım'],a:0,tip:'Sorun nerede doğdu: çizimde mi, sensörde mi?',neden:'İlk denemede tutmaması normaldir. Çizimde ölçüyü değiştirmek bir dakika sürer.'},
  {t:'tamir',duz:true,boss:true,q:'Tutucu planında bir ölçü cıvatayı sıkıştırıyor. Bul ve onar.',kod:'Sensör eni: 50 mm\nTutucu eni: 70 mm\nCıvata: 3 mm\nCıvata deliği: 3 mm',hata:3,sec:['Cıvata deliği: 3,2 mm','Cıvata deliği: 2,8 mm','Cıvata deliği: 6 mm'],cikti:['Cıvata rahatça girdi, sensör oturdu'],tip:'Cıvata ile delik aynı ölçüde olursa ne olur?',neden:'Delik cıvatadan biraz geniş olmalı ama sallanacak kadar bol olmamalı.'}
 ]}
],
 kupa:[
  {t:'mc',q:'CAD ne işe yarar?',opts:['Parçayı bilgisayarda tasarlamaya','Parçayı metalden kesmeye','Parçanın ağırlığını tartmaya','Kabloları lehimlemeye'],a:0,tip:'Kesmeden ve basmadan önce yapılan iş hangisi?'},
  {t:'sec',q:'8 cm kaç milimetre eder?',kart:[['yazi:80 mm','80 mm'],['yazi:8 mm','8 mm'],['yazi:800 mm','800 mm']],a:0,tip:'1 cm içinde 10 mm vardır.'},
  {t:'cad',q:'Parça 20 mm eninde. İki yanına 10’ar mm pay bırak, eni ayarla.',bas:{en:70},hedef:{en:40,boy:40,kal:10,delik:0},ac:['en'],tip:'Pay iki yana da eklenir.'},
  {t:'evet',q:'4 mm cıvata için bu delik uygun mu?',kart:[['yazi:4,3 mm','4,3 mm',true],['yazi:3,8 mm','3,8 mm',false],['yazi:4 mm','Tam 4 mm',false],['yazi:4,5 mm','4,5 mm',true]],tip:'Cıvata rahat girmeli ama delikte sallanmamalı.'},
  {t:'bagla',q:'Her CAD sözcüğünü anlamına bağla.',cift:[[null,'Eskiz',null,'Düz ilk çizim'],[null,'Kalınlık',null,'Parçayı üç boyutlu yapar'],[null,'Montaj',null,'Parçaları ekranda birleştirir']],tip:'Parça hangi adımda kâğıttan gerçeğe döner?'},
  {t:'mc',q:'İki parça ekranda iç içe geçiyorsa buna ne denir?',opts:['Çakışma','Eskiz','Montaj','Kalınlık'],a:0,tip:'Gerçekte iki parça aynı yeri paylaşamaz.'}
 ]};

/* ===================== ELEKTRONİK 8. ÜNİTE: LEHİM VE KONNEKTÖRLER ===================== */
const ELK8={id:'ek8',field:'elektronik',ord:11.7,icon:'bolt',title:'Lehim ve Konnektörler',desc:'Kabloları sağlam bağla.',badge:'Bağlantı Ustası',
 guide:[{h:'Lehim nedir?',p:'Lehim, ısınınca eriyen bir metaldir. Soğuyunca iki parçayı hem tutar hem de elektriği iletir.'},
        {h:'Önce güvenlik',p:'Havyanın ucu yaklaşık 350 °C’dir. Lehim her zaman bir büyükle, gözlükle ve havadar yerde yapılır.'},
        {h:'Konnektör',p:'Sık sökülen yerlere lehim yerine konnektör takarız. Böylece kablo kolayca çıkar ve ters takılmaz.'}],
 gloss:[
  ['Lehim','Isınınca eriyip parçaları birbirine bağlayan metal tel.'],
  ['Havya','Lehimi eriten, ucu çok ısınan alet.'],
  ['Soğuk lehim','Yeterince ısınmadığı için sağlam tutmayan lehim.'],
  ['Kısa devre','Akımın olması gereken yolu atlayıp kısa yoldan geçmesi.'],
  ['Konnektör','Kabloları söküp takmayı sağlayan parça.'],
  ['Makaron','Isıtınca büzülüp kabloyu saran plastik boru.']],
 lessons:[
 {id:'ekl1',title:'Lehimle tanış',ex:[
  {t:'sec',q:'Kabloyu karta hem tutturan hem de elektrik ileten hangisi?',kart:[['yazi:Lehim','Lehim'],['yazi:Silikon','Sıcak silikon'],['yazi:Bant','Selobant']],a:0,tip:'Metaller elektriği iletir, plastik ve yapıştırıcı iletmez.',neden:'Lehim bir metaldir: erir, soğuyunca tutar ve elektriği iletir.'},
  {t:'info',h:'Eriyen metal',p:'<b>Lehim</b> ince bir metal teldir, <b>havya</b> onu eritir. Soğuyunca kabloyu karta bağlar ve elektriği iletir.'},
  {t:'ayir',guvenlik:true,q:'Lehim yaparken hangisi güvenli, hangisi tehlikeli?',kutular:['Güvenli','Tehlikeli'],ogeler:[['Yanımda bir büyük var',0],['Havyanın ucuna dokunmak',1],['Gözlük takmak',0],['Pencereyi açmak',0],['Havyayı masaya bırakıp gitmek',1]],tip:'Havyanın ucu yaklaşık 350 °C’dir ve kapatınca da bir süre sıcak kalır.',
   sv:[{ogeler:[['Yanımda bir büyük var',0],['Havyanın ucuna dokunmak',1],['Gözlük takmak',0],['Havyayı masaya bırakıp gitmek',1]]},
       {},
       {ogeler:[['Yanımda bir büyük var',0],['Havyanın ucuna dokunmak',1],['Gözlük takmak',0],['Pencereyi açmak',0],['Kapattığın havyanın ucunu hemen tutmak',1],['İş bitince elimi yıkamak',0]]}]},
  {t:'bagla',q:'Her aleti işine bağla.',cift:[[null,'Havya',null,'Lehimi eritir'],[null,'Lehim teli',null,'Erir ve bağlar'],[null,'Stand',null,'Sıcak havyayı tutar'],[null,'Gözlük',null,'Gözü korur']],tip:'Her alet işin hangi parçasını yapıyor, onu düşün.',
   sv:[{cift:[[null,'Havya',null,'Lehimi eritir'],[null,'Stand',null,'Sıcak havyayı tutar'],[null,'Gözlük',null,'Gözü korur']]},
       {},
       {cift:[[null,'Havya',null,'Lehimi eritir'],[null,'Lehim teli',null,'Erir ve bağlar'],[null,'Makaron',null,'Açık teli sarar'],[null,'Kablo soyucu',null,'Teli plastiğinden ayırır']]}]},
  {t:'mc',guvenlik:true,q:'Havyayı elinden bırakacaksın. Nereye koyarsın?',opts:['Kendi standına','Masanın kenarına, ucu dışarıda','Kapatıp kabloların üstüne'],a:0,tip:'Sıcak uç neye değerse onu yakar.',neden:'Stand sıcak ucu havada tutar, hiçbir şeye değmez.'},
  {t:'evet',guvenlik:true,boss:true,q:'Lehime başlamadan bak: bu durum uygun mu?',kart:[['yetiskin','Yanımda bir büyük var',true],['goz','Gözlüğüm takılı',true],['pil','Devrede pil takılı',false],['yazi:Kapalı','Oda kapalı, pencere yok',false],['bardak','Masada su bardağı var',false]],tip:'Her kartta ısıya, dumana ya da elektriğe dikkat edilmiş mi?'}
 ]},
 {id:'ekl2',title:'Doğru an',ex:[
  {t:'lehim',q:'Basılı tut, gösterge yeşile gelince bırak.',adet:2,tip:'Çizgiyi izle. Yeşil bölge ne zaman başlıyor?',
   sv:[{adet:1},{},{adet:3}]},
  {t:'info',fig:'clLehim',h:'Az da olmaz, çok da',p:'İyi lehim <b>parlaktır</b> ve küçük bir dağa benzer. Havyayla 2 ile 3 saniye ısıtmak yeter.',adim:['Az ısınırsa top gibi kalır, tutmaz: <b>soğuk lehim</b>.','Çok ısınırsa karttaki bakır yol kalkar.']},
  {t:'sira',q:'Lehim adımlarına sırayla dokun.',kart:[['yazi:Isıt','Bacağı ve yolu ısıt'],['yazi:Lehim','Lehim telini değdir'],['yazi:Tel','Teli çek'],['yazi:Havya','Havyayı çek']],tip:'Lehim soğuk bir yüzeye değerse tutmaz.'},
  {t:'hizli',q:'İyi lehim mi, kötü lehim mi? Hızlı karar ver.',sol:'Kötü',sag:'İyi',sure:25,kartlar:[['Parlak, küçük bir dağ gibi',1],['Mat, top gibi duruyor',0],['Kararmış, yol kalkmış',0],['Bacağı her yandan sarmış',1],['Yandaki bacağa değiyor',0],['Dibinde parlak bir koni var',1]],tip:'Parlaklığa ve şekle bak.',neden:'İyi lehim parlak ve koni gibidir, başka bir bacağa değmez.',
   sv:[{sure:35},{},{sure:16}]},
  {t:'evet',q:'Bu, soğuk lehim işareti olabilir mi?',kart:[['led','Kablo kıpırdayınca LED sönüyor',true],['yazi:Mat','Lehim mat ve top gibi',true],['led:on','LED hep düzgün yanıyor',false],['pil','Pil bitince LED sönüyor',false]],tip:'Soğuk lehim bağlantıyı tam kurmaz, bağlantı gidip gelir.'},
  {t:'mc',boss:true,q:'İki komşu bacağın lehimi birleşmiş. Pili takarsan ne olur?',opts:['Kısa devre olur','LED daha parlak yanar','Lehim kendiliğinden ayrılır'],a:0,tip:'Akım hangi yolu seçer: uzun olanı mı, kısa olanı mı?',neden:'Akım kısa yoldan geçer ve devre ısınır. Pili takmadan önce fazla lehim temizlenir.'}
 ]},
 {id:'ekl3',title:'Tak çıkar: konnektör',ex:[
  {t:'sec',q:'Robotun pilini her gün söküp şarj edeceksin. Nasıl bağlarsın?',kart:[['yazi:Lehim','Lehimle'],['yazi:Soket','Konnektörle'],['yazi:Bant','Bantla sararak']],a:1,tip:'Her gün sökeceğin bir bağlantıyı her seferinde lehimlemek ister misin?',neden:'Konnektör saniyede çıkar ve takılır, kablo yıpranmaz.'},
  {t:'info',fig:'clKonnektor',h:'Ters takılmaz',p:'<b>Konnektör</b> kabloyu söküp takmayı sağlar. Tırnağı sayesinde tek yönde girer, artı ile eksi karışmaz.'},
  {t:'ayir',q:'Buraya lehim mi, konnektör mü?',kutular:['Lehim','Konnektör'],ogeler:[['Sık değişen robot pili',1],['Karttaki LED’in bacağı',0],['Sökülüp takılan motor',1],['Hiç sökülmeyen direnç',0]],tip:'Sık sökülecek bir yer mi, hiç sökülmeyecek bir yer mi?',
   sv:[{ogeler:[['Sık değişen robot pili',1],['Hiç sökülmeyen direnç',0],['Sökülüp takılan motor',1]]},
       {},
       {ogeler:[['Sık değişen robot pili',1],['Karttaki LED’in bacağı',0],['Sökülüp takılan motor',1],['Hiç sökülmeyen direnç',0],['Yeni modelle değişecek sensör',1],['Karta oturan kondansatör',0]]}]},
  {t:'bagla',q:'Her parçayı görevine bağla.',cift:[[null,'Kırmızı kablo',null,'Artı (+)'],[null,'Siyah kablo',null,'Eksi (−)'],[null,'Tırnak',null,'Ters takılmayı önler'],[null,'Makaron',null,'Açık teli sarar']],tip:'Pilin üstündeki işaretleri ve konnektörün şeklini hatırla.',
   sv:[{cift:[[null,'Kırmızı kablo',null,'Artı (+)'],[null,'Siyah kablo',null,'Eksi (−)'],[null,'Tırnak',null,'Ters takılmayı önler']]},
       {},
       {cift:[[null,'Tırnak',null,'Ters takılmayı önler'],[null,'Makaron',null,'Açık teli sarar'],[null,'Lehim',null,'Kalıcı bağlantı yapar'],[null,'Konnektör',null,'Söküp takmayı sağlar']]}]},
  {t:'mc',guvenlik:true,q:'Kablonun plastiği soyulmuş, içindeki tel görünüyor. Ne yaparız?',opts:['Pili çıkarır, bir büyükle yalıtım bandı ya da makaronla kapatırız','Pil takılıyken üstünü bantla sararız','Tel ince, sorun olmaz deriz'],a:0,tip:'Açık tel başka bir tele değerse ne olur?',neden:'Açık tel başka tele değerse kısa devre olur. Önce pil çıkarılır.'},
  {t:'tamir',duz:true,boss:true,q:'Motoru sökme planında bir adım yanlış. Bul ve onar.',kod:'Robotu kapat\nKablodan tutup çek\nKonnektörü kenara koy',hata:1,sec:['Tırnağa basıp gövdesinden çek','Kabloyu iki elle çek','Tırnağı kesip çek'],cikti:['Kablo sağlam çıktı'],tip:'Çekince kuvvet en zayıf yere biner. Neresi zayıf?',neden:'Kablodan çekersen tel konnektörün içinde kopabilir.'}
 ]},
 {id:'eklg',title:'Görev: Kopan kablo',gorev:{h:'Yarışa on dakika',p:'Çark’ın sol tekeri dönmüyor, motor kablosu kopmuş. Ekiple birlikte onarma zamanı.'},ex:[
  {t:'sira',q:'Onarımı doğru sırayla yap.',kart:[['pil','Pili çıkar'],['yazi:Makaron','Makaronu kabloya geçir'],['yazi:Lehim','Kabloyu lehimle'],['yazi:Isıt','Makaronu ısıtıp büz'],['teker','Pili takıp dene']],tip:'Elektrik varken lehim yapılmaz. Makaron kabloya hangi uçtan girer?'},
  {t:'lehim',q:'Motorun iki ucunu lehimle.',adet:2,tip:'Göstergeyi izle, yeşil bölgede bırak.',
   sv:[{q:'Kopan kabloyu motora lehimle.',adet:1},
       {},
       {q:'Motorun iki ucunu ve iki konnektör ucunu lehimle.',adet:4}]},
  {t:'tamir',duz:true,q:'Çark hâlâ dönmüyor. Kontrol listesindeki hatayı bul ve onar.',kod:'Pil dolu\nKırmızı artıya, siyah eksiye bağlı\nKonnektör yarım takılı\nLehim parlak',hata:2,sec:['Konnektör tık diye yerine oturdu','Konnektör ters takıldı','Konnektör yanına bantlandı'],cikti:['Teker dönüyor'],tip:'Hangi satır bağlantının tam olmadığını söylüyor?'},
  {t:'sec',q:'4 motorun her biri 2 noktadan lehimlenecek. Kaç lehim noktası olur?',kart:[['yazi:8','8 nokta'],['yazi:6','6 nokta'],['yazi:16','16 nokta']],a:0,tip:'Her motor için 2 nokta. Kaç motor var?',neden:'4 × 2 = 8 nokta.',
   sv:[{q:'2 motorun her biri 2 noktadan lehimlenecek. Kaç lehim noktası olur?',kart:[['yazi:4','4 nokta'],['yazi:2','2 nokta'],['yazi:6','6 nokta']],neden:'2 × 2 = 4 nokta.'},
       {},
       {q:'Her lehim 3 saniye. 4 motor var, her biri 2 nokta. Toplam kaç saniye?',kart:[['yazi:24 sn','24 saniye'],['yazi:9 sn','9 saniye'],['yazi:12 sn','12 saniye']],tip:'Önce kaç nokta olduğunu bul, sonra süreyle çarp.',neden:'4 × 2 = 8 nokta, 8 × 3 = 24 saniye.'}]},
  {t:'bagla',q:'Her belirtiyi olası nedenine bağla.',cift:[[null,'Kablo kıpırdayınca motor duruyor',null,'Soğuk lehim'],[null,'Pil hemen ısınıyor',null,'Kısa devre'],[null,'Motor ters dönüyor',null,'Kablolar ters bağlı'],[null,'Hiçbir şey çalışmıyor',null,'Pil bitmiş']],tip:'Belirti ne zaman ortaya çıkıyor, ona bak.'},
  {t:'mc',boss:true,q:'Motor kablosu her maçta aynı yerden kopuyor. En iyi çözüm ne?',opts:['Kabloyu gövdeye sabitleyip gerilmesini önlemek','Kopan yere daha çok lehim koymak','Daha güçlü bir motor takmak'],a:0,tip:'Kablo neden hep aynı yerden kopuyor? Oraya ne yük biniyor?',neden:'Kopmanın nedeni çekilmesi. Kabloyu sabitleyince lehime yük binmez.'}
 ]}
],
 kupa:[
  {t:'mc',guvenlik:true,q:'Lehim yaparken hangisi şarttır?',opts:['Yanımda bir büyük olması','Havyanın ucunu parmakla denemek','Pencereleri kapatmak','Pil takılıyken çalışmak'],a:0,tip:'Hangisi seni korur, hangisi tehlikeye sokar?'},
  {t:'lehim',q:'Bir noktayı parlak lehimle.',adet:1,tip:'Yeşil bölgeyi bekle, sonra bırak.'},
  {t:'evet',q:'Bu lehim iyi mi?',kart:[['yazi:Düzgün','Yolu ve bacağı düzgün kaplamış',true],['yazi:Yarım','Bacağa yapışmış, yola değmemiş',false],['yazi:Delik','İçinde delikler ve kabarcıklar var',false]],tip:'Parlaklığa ve şekle bak.'},
  {t:'mc',q:'Soğuk lehim neden kötüdür?',opts:['Sağlam tutmaz, bağlantı gidip gelir','Elektriği fazla iletir','Kartı ısıtıp yakar','Çok ağırdır'],a:0,tip:'Adı soğuk: yeterince ısınmış mı?'},
  {t:'bagla',q:'Her parçayı işine bağla.',cift:[[null,'Konnektör tırnağı',null,'Ters takılmayı önler'],[null,'Makaron',null,'Açık teli sarar'],[null,'Havya standı',null,'Sıcak havyayı tutar']],tip:'Önce en emin olduğun parçayla başla.'},
  {t:'mc',guvenlik:true,q:'Onarıma başlamadan önce ilk ne yapılır?',opts:['Pil çıkarılır','Motor çalıştırılıp denenir','Havya ısıtılır','Kopan kablo hemen lehimlenir'],a:0,tip:'Elektrik varken çalışmak güvenli mi?'}
 ]};
