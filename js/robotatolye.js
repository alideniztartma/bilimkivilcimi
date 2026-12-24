/* #BilimKıvılcımı · Motor Sürücüler (Elektronik 7. ünite) ve Atölyede Şasi Yapımı (Mekanik 7. ünite) + üç canlı alıştırma:
     {t:'kopru', q, hedef:'ileri'|'geri'|'fren'|'bos', tip}     H köprüsü: 4 anahtara dokun, motor o an tepki verir; yanlış ikili kısa devre yapar
     {t:'pwm', q, bas:10, hedef:[45,55], tip}                    kaydırıcı: görev oranı (%), kare dalga ve motorun hızı canlı değişir
     {t:'agirlik', q, sabit:[['Kol',6,1]], parca:[['Batarya',6,0]], hedef:[3.5,4.5], tip}
                                                                 parçaları şaside kaydır; ağırlık merkezi tekerleklerin arasında kalmazsa robot devrilir
                                                                 yerler 0-8, tekerlekler 2 ve 6'da
   kodcalistir.js'ten sonra, egitim.js'ten ÖNCE yüklenir (ELK7 ve MEK7'yi egitim.js U'ya ekler). */
'use strict';
(function(){
const C=GK,W=360;
const ses=k=>{try{if(typeof sfx==='object'&&sfx[k])sfx[k]()}catch(e){}};
const kisaSes=()=>{try{EXT._t.SND.spark()}catch(e){ses('tap')}};
const durum=new WeakMap();
const kl=(v,a,b)=>Math.max(a,Math.min(b,v));

if(!document.getElementById('ra-css')){const st=document.createElement('style');st.id='ra-css';st.textContent=`
.ra-st{margin:0;font:800 .98rem/1.35 var(--body);text-align:center;min-height:1.4em;color:var(--ink)}
.ra-st.kotu{color:var(--garnet)}
.ra-k{position:absolute;width:60px;height:52px;transform:translate(-50%,-50%);border:2px dashed transparent;border-radius:12px;background:transparent;cursor:pointer;padding:0;touch-action:manipulation}
.ra-k:focus-visible{outline:3px solid var(--focus);outline-offset:1px}
.ra-hz{animation:gSpin var(--d,1s) linear infinite}.ra-hz.r{animation-direction:reverse}
.ra-r{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:10px;font:800 .95rem/1.2 var(--body);color:var(--ink)}
.ra-r input{width:100%;min-height:44px;accent-color:var(--terra)}
.ra-r b{min-width:3.2em;text-align:right;font-variant-numeric:tabular-nums}
.ra-p{display:grid;grid-template-columns:52px 1fr 52px;align-items:center;gap:8px;text-align:center;font:800 .95rem/1.25 var(--body);color:var(--ink)}
.ra-p button{height:48px;border:1px solid var(--line);border-bottom:4px solid var(--line);border-radius:10px;background:var(--raised);color:var(--ink);font:800 1.2rem/1 var(--body);cursor:pointer;touch-action:manipulation}
.ra-p button:disabled{opacity:.4;cursor:default}
.ra-p small{display:block;font-weight:700;font-size:.78rem;color:var(--muted)}
.ra-sasi{transition:transform .35s cubic-bezier(.3,1.3,.5,1)}
@media(max-height:560px){.ra .xk-sv{max-width:330px;margin:auto}}
@media(prefers-reduced-motion:reduce){.ra-hz{animation:none}.ra-sasi{transition:none}}`;document.head.appendChild(st)}

/* ===================== 1) H KÖPRÜSÜ ===================== */
/* s: [sol üst, sağ üst, sol alt, sağ alt] açık/kapalı -> motorun durumu */
function kopruDurum(s){const [a,b,c,d]=s;
  if((a&&c)||(b&&d))return 'kisa';
  if(a&&d)return 'ileri';if(b&&c)return 'geri';
  if((a&&b)||(c&&d))return 'fren';return 'bos'}
const KOPRU_AD={ileri:'Motor ileri dönüyor',geri:'Motor geri dönüyor',fren:'Motor frende',bos:'Elektrik geçmiyor, motor boşta',kisa:'Kısa devre! Elektrik motordan geçmeden aktı'};
const YER=[[84,62],[276,62],[84,158],[276,158]];
function kopruSvg(s,dr){const yol=dr==='ileri'?'M180 18H84V110H276V202H180':dr==='geri'?'M180 18H276V110H84V202H180':'';
  const kisa=dr==='kisa'?[s[0]&&s[2]?84:0,s[1]&&s[3]?276:0].filter(Boolean):[];
  return `<svg viewBox="0 0 ${W} 222" aria-hidden="true"><path d="M84 18H276M84 202H276M84 18V40M84 84V136M84 180V202M276 18V40M276 84V136M276 180V202M84 110H140M220 110H276" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
   ${s.map((v,i)=>{const [x,y]=YER[i];return `<path d="M${x} ${y-22}L${v?x:x+20} ${v?y+22:y+14}" stroke="${v?C.olive:C.ember}" stroke-width="8" stroke-linecap="round"/><circle cx="${x}" cy="${y-22}" r="6" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/><circle cx="${x}" cy="${y+22}" r="6" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/>${gt(x+(x<180?-32:34),y+6,i+1,{s:18,c:C.terra})}`}).join('')}
   ${yol?`<path class="gflow" d="${yol}" fill="none" stroke="${C.yellow}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 13"/>`:''}
   ${kisa.map(x=>`<path d="M${x} 18V202" stroke="${C.red}" stroke-width="6" opacity=".55"/><path d="M${x-14} 100L${x+4} 104L${x-6} 114L${x+14} 122" fill="none" stroke="${C.yellow}" stroke-width="5" stroke-linejoin="round"/>`).join('')}
   <circle cx="180" cy="110" r="40" fill="${C.steel}" stroke="${C.ink}" stroke-width="3"/><g class="${dr==='ileri'?'ra-hz':dr==='geri'?'ra-hz r':''}" style="transform-origin:180px 110px"><path d="M180 78V142M152 94L208 126M208 94L152 126" stroke="${dr==='fren'?C.red:C.ink}" stroke-width="7" stroke-linecap="round"/><circle cx="180" cy="78" r="6" fill="${C.ember}"/></g>
   ${gt(180,12,'Pil (+)',{s:12,c:C.red})}${gt(180,219,'Pil (−)',{s:12})}</svg>`}
EXT.kopru={btn:'Kontrol et',hintFirst:true,
 hint(ex){const s=durum.get(ex);if(s&&kopruDurum(s)==='kisa')return 'Aynı taraftaki iki anahtarı birlikte kapatma. Elektrik motora uğramadan akar.';
  return ex.hedef==='fren'?'Motorun iki ucunu aynı tarafa bağla: iki üst ya da iki alt.':ex.hedef==='bos'?'Hiç elektrik geçmesin.':'Elektrik motorun içinden geçmeli: bir üst anahtar ve karşı köşedeki alt anahtar.'},
 build(ex,c){const {el,o}=c,s=[false,false,false,false];durum.set(ex,s);let oynadi=false,once='bos';
  el.innerHTML=c.qHead(ex,c.top)+`<div class="xk-w xk-ky ra"><div class="xk-stage"><div class="xk-sv"><div class="ra-c"></div>${YER.map(([x,y],i)=>`<button type="button" class="ra-k" data-i="${i}" aria-pressed="false" style="left:${x/W*100}%;top:${y/222*100}%"></button>`).join('')}</div></div><p class="ra-st" aria-live="polite"></p></div>`;
  const ciz=()=>{const d=kopruDurum(s);$('.ra-c',el).innerHTML=kopruSvg(s,d);const p=$('.ra-st',el);p.textContent=oynadi?KOPRU_AD[d]:'Anahtarlara dokun ve ne olduğunu gör';p.classList.toggle('kotu',d==='kisa');
   $$('.ra-k',el).forEach((b,i)=>{b.setAttribute('aria-pressed',String(s[i]));b.setAttribute('aria-label',`${i+1}. anahtar: ${s[i]?'kapalı, elektrik geçer':'açık, elektrik geçmez'}`)});
   if(d==='kisa'&&once!=='kisa')kisaSes();once=d;c.ch()};
  const bas=i=>{if(o.done||i<0||i>3)return;s[i]=!s[i];oynadi=true;ses('tap');ciz()};
  el.addEventListener('click',e=>{const b=e.target.closest('.ra-k');if(b)bas(+b.dataset.i)});
  o.key=k=>bas(+k-1);o.ready=()=>oynadi;ciz();
  o.check=()=>{o.done=true;$$('.ra-k',el).forEach(b=>b.disabled=true);const d=kopruDurum(s);
   return {ok:d===ex.hedef,ans:d===ex.hedef?'':`${KOPRU_AD[d]}. ${ex.hedef==='ileri'?'İleri için 1 ve 4 kapalı olmalı.':ex.hedef==='geri'?'Geri için 2 ve 3 kapalı olmalı.':ex.hedef==='fren'?'Fren için 1 ve 2 ya da 3 ve 4 kapalı olmalı.':'Boşta kalması için elektriğin yolu kesilmeli.'}`,tip:ex.tip}}
 }};

/* ===================== 2) PWM ===================== */
function pwmSvg(v){const T=100,x0=20,ust=24,alt=78;let d=`M${x0} ${alt}`;
  for(let i=0;i<3;i++){const x=x0+i*T;if(v>0)d+=`V${ust}H${x+T*v/100}`;if(v<100)d+=`V${alt}H${x+T}`}
  const dn=v<15?0:kl(60/v,.5,4);
  return `<svg viewBox="0 0 ${W} 200" aria-hidden="true"><path d="M20 78H320" stroke="${C.line}" stroke-width="2"/>${v>0?`<path d="${[0,1,2].map(i=>`M${x0+i*T} ${alt}V${ust}h${T*v/100}V${alt}Z`).join('')}" fill="${C.gold}" opacity=".6"/>`:''}<path d="${d}" fill="none" stroke="${C.terra}" stroke-width="4" stroke-linejoin="round"/>
   ${gt(342,30,'açık',{s:11})}${gt(344,82,'kapalı',{s:11})}
   <rect x="46" y="112" width="92" height="66" rx="12" fill="${C.steel}" stroke="${C.ink}" stroke-width="3"/>${gt(92,150,'MOTOR',{s:14})}<rect x="138" y="140" width="34" height="10" fill="${C.ink}"/>
   <g class="${dn?'ra-hz':''}" style="transform-origin:206px 145px;--d:${dn}s"><circle cx="206" cy="145" r="36" fill="${C.ink}"/><circle cx="206" cy="145" r="22" fill="${C.ember}"/><path d="M206 125V165M186 145H226" stroke="${C.cream}" stroke-width="5" stroke-linecap="round"/></g>
   ${gt(302,140,v<15?'Dönmüyor':v<40?'Yavaş':v<75?'Orta':'Hızlı',{s:17,c:C.terra})}${gt(302,162,'hız',{s:12,c:'#6B604A'})}</svg>`}
EXT.pwm={btn:'Kontrol et',hintFirst:true,
 hint(ex){const v=durum.get(ex)||0,[a,b]=ex.hedef;return v<a?'Biraz daha açık kalmalı. Kaydırıcıyı sağa çek.':v>b?'Çok fazla açık kaldı. Kaydırıcıyı sola çek.':'Tam yerinde görünüyor!'},
 build(ex,c){const {el,o}=c;let v=ex.bas==null?10:ex.bas,oynadi=false;durum.set(ex,v);
  el.innerHTML=c.qHead(ex,c.top)+`<div class="xk-w xk-ky ra"><div class="xk-stage"><div class="ra-c"></div></div><label class="ra-r"><span>Açık kalma</span><input type="range" min="0" max="100" step="5" value="${v}"><b></b></label><p class="ra-st"><code></code></p></div>`;
  const ciz=()=>{$('.ra-c',el).innerHTML=pwmSvg(v);$('.ra-r b',el).textContent='%'+v;$('.ra-st code',el).textContent=`analogWrite(9, ${Math.min(255,Math.round(v*2.56))});`;durum.set(ex,v);c.ch()};
  const inp=$('input',el);inp.addEventListener('input',()=>{v=+inp.value;oynadi=true;ses('tick');ciz()});
  o.ready=()=>oynadi;ciz();
  o.check=()=>{o.done=true;inp.disabled=true;const ok=v>=ex.hedef[0]&&v<=ex.hedef[1];return {ok,ans:ok?'':`Sen %${v} seçtin. %${ex.hedef[0]} ile %${ex.hedef[1]} arası olmalıydı.`,tip:ex.tip}}
 }};

/* ===================== 3) AĞIRLIK MERKEZİ ===================== */
const TEK=[2,6];
const merkez=P=>P.reduce((t,p)=>t+p[1]*p[2],0)/P.reduce((t,p)=>t+p[1],0);
const PR=[C.ember,C.olive,C.blue,C.garnet];
function agirlikSvg(P,h){const m=merkez(P),x=y=>36+y*36,dev=m<TEK[0]?-1:m>TEK[1]?1:0,kat={};
  const d=dev?`rotate(${dev*13} ${x(dev<0?TEK[0]:TEK[1])} 168)`:'rotate(0 180 168)';
  const kutu=P.map((p,i)=>{const w=42+p[1]*3,hh=20+p[1]*2.2,alt=kat[p[2]]||132;kat[p[2]]=alt-hh-2;
    return `<rect x="${x(p[2])-w/2}" y="${alt-hh}" width="${w}" height="${hh}" rx="7" fill="${PR[i%4]}" stroke="${C.ink}" stroke-width="2.5"/>${gt(x(p[2]),alt-hh/2+4.5,p[0],{s:12,c:C.cream})}`}).join('');
  return `<svg viewBox="0 0 ${W} 214" aria-hidden="true"><path d="M10 190H350" stroke="${C.steelD}" stroke-width="4" stroke-linecap="round"/>
   <rect x="${x(h[0])}" y="193" width="${x(h[1])-x(h[0])}" height="9" rx="4" fill="${C.oliveL}"/>
   <g class="ra-sasi" transform="${d}">${kutu}<rect x="24" y="134" width="312" height="14" rx="5" fill="${C.steel}" stroke="${C.ink}" stroke-width="3"/>${TEK.map(t=>`<circle cx="${x(t)}" cy="168" r="20" fill="${C.ink}"/><circle cx="${x(t)}" cy="168" r="8" fill="${C.gold}"/>`).join('')}</g>
   <path d="M${x(m)} 186L${x(m)-9} 210H${x(m)+9}Z" fill="${dev?C.red:C.terra}" stroke="${C.ink}" stroke-width="2"/></svg>`}
EXT.agirlik={btn:'Kontrol et',hintFirst:true,
 hint(ex){const P=durum.get(ex);if(!P)return 'Ağırlık bir yana toplanınca robot o yana devrilir.';const m=merkez(P);return m<ex.hedef[0]?'Ağırlık solda toplanmış. Bir parçayı sağa kaydır.':m>ex.hedef[1]?'Ağırlık sağda toplanmış. Bir parçayı sola kaydır.':'Ağırlık merkezi yeşil bölgede!'},
 build(ex,c){const {el,o}=c,S0=(ex.sabit||[]).map(p=>p.slice()),M=ex.parca.map(p=>p.slice()),P=[...M,...S0];let oynadi=false;durum.set(ex,P);
  el.innerHTML=c.qHead(ex,c.top)+`<div class="xk-w xk-ky ra"><div class="xk-stage"><div class="ra-c"></div></div><p class="ra-st" aria-live="polite"></p>${M.map((p,i)=>`<div class="ra-p"><button type="button" data-i="${i}" data-d="-1" aria-label="${esc(p[0])}: sola kaydır">◀</button><span>${esc(p[0])}<small>${p[1]} kg</small></span><button type="button" data-i="${i}" data-d="1" aria-label="${esc(p[0])}: sağa kaydır">▶</button></div>`).join('')}</div>`;
  const ciz=()=>{const m=merkez(P),d=m<TEK[0]?'Robot sola devriliyor!':m>TEK[1]?'Robot sağa devriliyor!':m<ex.hedef[0]?'Ağırlık solda':m>ex.hedef[1]?'Ağırlık sağda':'Ağırlık merkezi ortada';
   $('.ra-c',el).innerHTML=agirlikSvg(P,ex.hedef);const p=$('.ra-st',el);p.textContent=d;p.classList.toggle('kotu',m<TEK[0]||m>TEK[1]);
   $$('.ra-p button',el).forEach(b=>{const y=M[+b.dataset.i][2]+ +b.dataset.d;b.disabled=o.done||y<0||y>8});c.ch()};
  el.addEventListener('click',e=>{const b=e.target.closest('.ra-p button');if(!b||o.done)return;const p=M[+b.dataset.i];p[2]=kl(p[2]+ +b.dataset.d,0,8);oynadi=true;ses('tap');ciz()});
  o.ready=()=>oynadi;ciz();
  o.check=()=>{const m=merkez(P),ok=m>=ex.hedef[0]&&m<=ex.hedef[1];o.done=true;ciz();return {ok,ans:ok?'':'Ağırlık merkezi yeşil bölgeye gelmeli. Ağır parçayı öbür tarafa kaydır.',tip:ex.tip}}
 }};
Object.defineProperty(EXT.kopru,'_t',{value:{kopruDurum,merkez},enumerable:false});

/* ===================== Görseller ===================== */
const kutu=(x,y,w,h,r,t,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${r}" stroke="${C.ink}" stroke-width="2.5"/>${gt(x+w/2,y+h/2+5,t,{s:o.s||13,c:o.c||C.cream})}`;
const oky=(x1,x2,y,r,k)=>`<path class="gflow" d="M${x1} ${y}H${x2-6}" stroke="${r}" stroke-width="${k}" stroke-dasharray="7 5"/><path d="M${x2-9} ${y-8}L${x2} ${y}L${x2-9} ${y+8}" fill="none" stroke="${r}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
Object.assign(FIG,{
 raSurucu:`<svg viewBox="0 0 360 170">${kutu(10,52,88,46,C.blue,'Arduino')}${oky(102,140,75,C.steelD,3)}${kutu(144,44,88,62,C.olive,'Sürücü')}${oky(236,274,75,C.red,7)}<circle cx="314" cy="75" r="34" fill="${C.steel}" stroke="${C.ink}" stroke-width="3"/>${gt(314,80,'Motor',{s:14})}${kutu(150,132,76,30,C.ink,'Pil',{c:C.gold})}<path class="gflow" d="M188 132V110" stroke="${C.red}" stroke-width="7" stroke-dasharray="7 5"/>${gt(120,34,'küçük komut',{s:12,c:C.steelD})}${gt(256,34,'büyük akım',{s:12,c:C.red})}</svg>`,
 raDogrudan:`<svg viewBox="0 0 360 140">${kutu(40,48,100,46,C.blue,'Arduino')}${oky(146,214,71,C.steelD,3)}<circle cx="262" cy="71" r="38" fill="${C.steel}" stroke="${C.ink}" stroke-width="3"/>${gt(262,76,'Motor',{s:14})}${gt(180,40,'?',{s:26,c:C.terra})}</svg>`,
 raYandi:`<svg viewBox="0 0 360 140">${kutu(40,48,100,46,C.garnet,'Arduino')}<path d="M70 40q-8 -10 0 -18t0 -16M92 40q-8 -10 0 -18t0 -16" fill="none" stroke="${C.steelD}" stroke-width="4" stroke-linecap="round"/>${oky(146,214,71,C.red,6)}<circle cx="262" cy="71" r="38" fill="${C.steel}" stroke="${C.ink}" stroke-width="3"/>${gt(262,76,'Motor',{s:14})}${gt(90,120,'Pin zorlanır, kart bozulabilir',{s:12,c:C.red})}</svg>`,
 raHkopru:`<svg viewBox="0 0 360 210">${[['ileri',4,[1,0,0,1],'1 ve 4: ileri'],['geri',184,[0,1,1,0],'2 ve 3: geri']].map(([d,x,s,t])=>`${kopruSvg(s.map(Boolean),d).replace('<svg ',`<svg x="${x}" y="22" width="172" height="106" `)}${gt(x+86,154,t,{s:14,c:C.terra})}`).join('')}${gt(180,190,'Motoru ortasına alan 4 anahtar: H harfi gibi',{s:12,c:'#6B604A'})}</svg>`,
 raPwm:`<svg viewBox="0 0 360 170">${[[25,'%25: yavaş',10],[50,'%50: orta',62],[90,'%90: hızlı',114]].map(([v,t,y])=>`<path d="M110 ${y+34}${[0,1,2,3].map(i=>`V${y+6}h${v*.6}V${y+34}H${110+(i+1)*60}`).join('')}" fill="none" stroke="${C.terra}" stroke-width="4" stroke-linejoin="round"/>${gt(98,y+26,t,{s:13,a:'end'})}`).join('')}${gt(230,166,'Çok hızlı aç kapa',{s:12,c:'#6B604A'})}</svg>`,
 raGuvenlik:`<svg viewBox="0 0 360 140"><g transform="translate(66 60)"><path d="M-40 -14H40V6C40 22 8 22 4 6H-4C-8 22 -40 22 -40 6Z" fill="#BFDCEB" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/></g>${gt(66,118,'Gözlük tak',{s:13})}<g transform="translate(180 58)"><circle cy="-26" r="13" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/><path d="M-24 34V10C-24 -8 24 -8 24 10V34Z" fill="${C.terra}" stroke="${C.ink}" stroke-width="3"/><circle cx="42" cy="-4" r="9" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/><path d="M28 34V20C28 8 56 8 56 20V34Z" fill="${C.olive}" stroke="${C.ink}" stroke-width="3"/></g>${gt(190,118,'Büyüğünle çalış',{s:13})}<g transform="translate(306 58)"><path d="M-30 30L20 -20" stroke="${C.steelD}" stroke-width="10" stroke-linecap="round"/><path d="M14 -34a18 18 0 1 0 20 20l-14 2l-8 -8z" fill="${C.steel}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/></g>${gt(306,118,'Aleti topla',{s:13})}</svg>`,
 raGonye:`<svg viewBox="0 0 360 150"><g stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"><path d="M30 118H150V98H50V20H30Z" fill="${C.steel}"/><path d="M50 98V62L86 98Z" fill="${C.ember}"/><circle cx="40" cy="44" r="5" fill="${C.ink}"/><circle cx="40" cy="80" r="5" fill="${C.ink}"/><circle cx="104" cy="108" r="5" fill="${C.ink}"/><circle cx="132" cy="108" r="5" fill="${C.ink}"/></g>${gt(94,142,'Köşebent köşeyi sabitler',{s:12})}<g transform="translate(270 62)" stroke="${C.ink}" stroke-width="3"><rect x="-10" y="-30" width="20" height="74" fill="${C.steel}"/><path d="M-10 -16L10 -10M-10 0L10 6M-10 16L10 22M-10 32L10 38" /><path d="M-24 -46H24V-28H-24Z" fill="${C.steelD}"/><path d="M-22 14H22V32H-22Z" fill="${C.gold}"/></g>${gt(270,142,'Cıvata ve somun',{s:12})}</svg>`,
 raDevril:`<svg viewBox="0 0 360 214">${agirlikSvg([['Batarya',10,1],['Kol',6,1]],[3,5]).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`,
 raSoru:`<svg viewBox="0 0 360 214">${agirlikSvg([['Batarya',10,1],['Kol',6,1]],[3,5]).replace(/^<svg[^>]*>|<\/svg>$/g,'').replace(/transform="rotate\(-13[^"]*"/,'')}</svg>`
});
})();

/* ===================== ELEKTRONİK 7. ÜNİTE: MOTOR SÜRÜCÜLER ===================== */
const ELK7={id:'ek7',field:'elektronik',ord:11.6,icon:'bolt',title:'Motor Sürücüler',desc:'Robotun tekerleklerini kodla döndür.',badge:'Motor Kaptanı',
 guide:[{h:'Neden sürücü?',p:'Motor çok akım ister, Arduino pini ise az verir. Motor sürücü küçük komutu alır, pilin büyük akımını motora yollar.'},
        {h:'H köprüsü',p:'Dört anahtarla motorun iki ucunu yer değiştiririz. Böylece motor ileri de geri de döner.'},
        {h:'PWM',p:'Elektriği çok hızlı açıp kapatırız. Açık kaldığı süre uzadıkça motor hızlanır.',code:'analogWrite(9, 128);  // yarım güç'}],
 gloss:[
  ['Motor sürücü','Küçük komutla motorun büyük akımını yöneten devre.'],
  ['H köprüsü','Motoru iki yöne de döndürebilen dört anahtarlı devre.'],
  ['PWM','Elektriği çok hızlı açıp kapatarak gücü ayarlama yöntemi.','analogWrite(9, 128)'],
  ['analogWrite','PWM gücünü 0 ile 255 arasında ayarlar.','analogWrite(9, 255)']],
 lessons:[
 {id:'ekm1',title:'Motor neden sürücü ister?',ex:[
  {t:'tahmin',once:'raDogrudan',sonra:'raYandi',q:'Robotun motorunu doğrudan Arduino pinine bağlarsak ne olabilir?',opts:['Pin zorlanır, kart bozulabilir','Motor daha hızlı döner','Pil şarj olur'],a:0,neden:'Motor, bir pinin verebileceğinden çok daha fazla akım ister.',tip:'Pin bir LED yakabilir ama robotu taşıyan motor için zayıftır.'},
  {t:'info',fig:'raSurucu',h:'Araya sürücü koy',p:'<b>Motor sürücü</b> bir musluk gibidir.',adim:['Arduino küçük bir komut yollar.','Sürücü, pilin büyük akımını motora açar.','Arduino güvende kalır.']},
  {t:'match',q:'Parçayı göreviyle eşleştir.',pairs:[['Arduino','Karar verir'],['Sürücü','Büyük akımı açıp kapatır'],['Pil','Enerji verir'],['Motor','Tekerleği döndürür']]},
  {t:'mc',q:'Motorun döndüğü enerji nereden gelir?',opts:['Pilden','Arduino pininden','Tekerlekten'],a:0,tip:'Arduino yalnız komut verir. Güç pilden gelir.'},
  {t:'order',lines:true,q:'Tekerlek dönene kadar neler olur? Sırala.',items:['Kod "ileri" der','Arduino pini açar','Sürücü akımı motora yollar','Tekerlek döner'],tip:'Önce karar, sonra komut, sonra güç, en son hareket.'},
  {t:'mc',boss:true,guvenlik:true,q:'Sürücü kartı çok ısındı, koku geliyor. İlk ne yaparsın?',opts:['Pili çıkarır, bir büyüğe söylerim','Üflerim','Motoru hızlandırırım'],a:0,tip:'Koku ve ısı tehlike işaretidir. Önce elektriği kes, karta dokunma.'}
 ]},
 {id:'ekm2',title:'H köprüsü',ex:[
  {t:'info',fig:'raHkopru',h:'Dört anahtar, iki yön',p:'Motorun uçlarını yer değiştirirsek ters döner. <b>H köprüsü</b> bunu dört anahtarla yapar.'},
  {t:'kopru',q:'Motoru ileri döndür! Anahtarlara dokunup dene.',hedef:'ileri',tip:'1 ve 4 kapanınca elektrik motorun içinden soldan sağa geçer.'},
  {t:'kopru',q:'Şimdi geri döndür.',hedef:'geri',tip:'2 ve 3 kapanınca elektrik ters yönden geçer.'},
  {t:'mc',guvenlik:true,q:'Aynı taraftaki üst ve alt anahtar birlikte kapanırsa ne olur?',opts:['Kısa devre olur','Motor iki kat hızlanır','Robot zıplar'],a:0,tip:'Elektrik motora uğramadan artıdan eksiye akar. Kablolar çok ısınır.'},
  {t:'kopru',q:'Motoru frenle: iki ucu aynı yere bağlansın.',hedef:'fren',tip:'İki ucu birleşen motor dönmeye direnir ve çabuk durur.'},
  {t:'mc',boss:true,q:'Sol motor ileri, sağ motor geri dönüyor. Robot ne yapar?',opts:['Olduğu yerde sağa döner','Dümdüz ileri gider','Geri geri gider'],a:0,tip:'Sol taraf ileri iter, sağ taraf geri çeker.'}
 ]},
 {id:'ekm3',title:'Hızı ayarla: PWM',ex:[
  {t:'info',fig:'raPwm',h:'Çok hızlı aç kapa',p:'Lambayı çok hızlı açıp kapatırsan gözün onu kısık görür. Motor da öyle: açık kaldığı süre <b>azsa yavaş</b>, <b>çoksa hızlı</b> döner. Buna <b>PWM</b> denir.'},
  {t:'pwm',q:'Motor yarım güçle dönsün.',bas:10,hedef:[45,55],tip:'Zamanın yarısında açık, yarısında kapalı: %50.'},
  {t:'info',h:'Kodda PWM',p:'<code>analogWrite</code> gücü <b>0 ile 255</b> arasında ister.',adim:['0: kapalı','128: yaklaşık yarım güç','255: tam güç'],code:'analogWrite(9, 128);'},
  {t:'fill',q:'Motor tam güçle dönsün.',code:'analogWrite(9, ___);',opts:['255','100','0'],a:0,tip:'En büyük değer 255’tir.'},
  {t:'pwm',q:'Robot dar yoldan geçiyor. Yavaş ama durmadan gitsin.',bas:90,hedef:[20,35],tip:'Çok az güçte motor dönmeye bile başlayamaz.'},
  {t:'kod',dil:'ino',q:'Motor önce dönsün, 1 saniye sonra dursun. Boşluğu doldur.',kod:'void setup() {\n  pinMode(9, OUTPUT);\n  analogWrite(9, 200);\n  delay(1000);\n  analogWrite(9, {0});\n}\n\nvoid loop() {\n}',sec:[['0','255','9']],hedef:{yan:{9:1},son:{9:0}},tip:'0 güç, motor durur.'},
  {t:'mc',boss:true,q:'Robot düz gitmek yerine hafifçe sağa kayıyor. Hangi motorun gücünü azaltırsın?',opts:['Sol motorun','Sağ motorun','İkisinin de'],a:0,tip:'Sağa kayıyorsa sol taraf daha hızlı gidiyordur.'}
 ]},
 {id:'ekmg',title:'Görev: Çark yola çıkıyor',ex:[
  {t:'info',h:'İlk sürüş!',p:'Çark’ın yeni motorları takıldı. Bahçedeki yarış başlamadan sürücüsünü hazırlayalım.'},
  {t:'order',lines:true,q:'Kabloları doğru sırayla bağla. Pil en son!',items:['Motorları sürücüye bağla','Sürücüyü Arduino’ya bağla','Kabloları kontrol et','Pili tak'],tip:'Elektrik en son verilir. Önce kontrol!'},
  {t:'kopru',q:'Çark kutuya çarptı. Motoru geri döndür!',hedef:'geri',tip:'2 ve 3 kapalı: geri.'},
  {t:'pwm',q:'Düz yol! Çark neredeyse tam güçle gitsin.',bas:20,hedef:[85,95],tip:'%90 civarı neredeyse tam güçtür.'},
  {t:'line',q:'Çark hiç durmuyor. Hangi satır yanlış?',lines:['analogWrite(9, 200);','delay(2000);','analogWrite(9, 255);'],a:[2],tip:'Durmak için son satırda 0 yazmalı.'},
  {t:'match',q:'Eşleştir.',mono:true,pairs:[['analogWrite(9, 0)','Dur'],['analogWrite(9, 128)','Yarım güç'],['analogWrite(9, 255)','Tam güç']]},
  {t:'mc',boss:true,q:'Çark kalkarken Bluetooth bağlantısı kopuyor. En olası neden ne?',opts:['Motorlar çok akım çekince pilin gerilimi düşüyor','Tekerlekler çok yuvarlak','Kod çok kısa'],a:0,tip:'Kalkışta motor çok akım ister. Dolu pil ve yavaş kalkış yardımcı olur.'}
 ]}
],
 kupa:[
  {t:'mc',q:'Motor sürücü ne işe yarar?',opts:['Küçük komutla motorun büyük akımını yönetir','Pili şarj eder','Işık verir','Ses çıkarır'],a:0},
  {t:'kopru',q:'Motoru ileri döndür.',hedef:'ileri'},
  {t:'mc',q:'analogWrite(9, 0) ne yapar?',opts:['Motoru durdurur','Motoru en hızlı döndürür','Motoru ters döndürür','Pini okur'],a:0},
  {t:'pwm',q:'Gücü %75 yap.',bas:20,hedef:[70,80]},
  {t:'mc',guvenlik:true,q:'Devreyi kurarken pil ne zaman takılır?',opts:['En son, kontrolden sonra','En başta','Kabloları takarken','Hiçbir zaman'],a:0},
  {t:'mc',q:'Motorun iki ucu yer değiştirirse ne olur?',opts:['Ters yöne döner','Hızlanır','Bozulur','Isınmaz'],a:0}
 ]};

/* ===================== MEKANİK 7. ÜNİTE: ATÖLYEDE ŞASİ YAPIMI ===================== */
const MEK7={id:'mk7',field:'mekanik',ord:8.6,icon:'wrench',title:'Atölyede Şasi Yapımı',desc:'Ölç, kes, bağla, dengele.',badge:'Atölye Ustası',
 guide:[{h:'Önce güvenlik',p:'Atölyede gözlük takılır, saç toplanır ve bir büyükle çalışılır. Kesici aletleri yalnız eğitimli kişiler kullanır.'},
        {h:'İki kez ölç, bir kez kes',p:'Kesilen parça geri uzamaz. Kesmeden önce bir daha ölçeriz.'},
        {h:'Ağırlık merkezi',p:'Robotun ağırlığı tekerleklerin arasında ve altta toplanırsa kolay devrilmez.'}],
 gloss:[
  ['Şasi','Robotun bütün parçalarını taşıyan iskeleti.'],
  ['Profil','İçi boş ya da köşeli uzun metal çubuk.'],
  ['Köşebent','İki parçayı köşeden sabitleyen L biçimli parça.'],
  ['Ağırlık merkezi','Ağırlığın dengede durduğu nokta.']],
 lessons:[
 {id:'mks1',title:'Atölyeye hoş geldin',ex:[
  {t:'info',fig:'raGuvenlik',h:'Önce güvenlik',p:'Atölyeye girince üç şey yaparız.',adim:['Koruyucu gözlük takarız.','Yanımızda bir büyük olur.','İşimiz bitince aletleri toplarız.']},
  {t:'ayir',guvenlik:true,q:'Atölyede hangisi güvenli?',kutular:['Güvenli','Tehlikeli'],ogeler:[['Gözlük takmak',0],['Matkapla tek başına oynamak',1],['Saçı toplamak',0],['Dönen parçaya dokunmak',1],['Alet kutusunu kapatmak',0]],tip:'Dönen parçalara dokunulmaz. Matkap gibi aletleri eğitimli bir büyük kullanır.'},
  {t:'mc',guvenlik:true,q:'Metal keserken neden gözlük takılır?',opts:['Küçük parçalar göze sıçrayabilir','Daha havalı görünür','Işık azalsın diye'],a:0,tip:'Minik metal parçaları gözü yaralayabilir.'},
  {t:'match',q:'Aleti işiyle eşleştir.',pairs:[['Metre','Uzunluk ölçer'],['Testere','Keser'],['Matkap','Delik açar'],['Anahtar','Somun sıkar']]},
  {t:'mc',boss:true,q:'Şasi robotun neyine benzer?',opts:['İskeletine','Beynine','Gözüne'],a:0,tip:'İskelet gibi bütün parçaları taşır.'}
 ]},
 {id:'mks2',title:'Ölç, çiz, kes',ex:[
  {t:'info',h:'İki kez ölç, bir kez kes',p:'Uzun kesilen parça kısaltılır ama kısa kesilen parça <b>uzatılamaz</b>. Bu yüzden iki kez ölçeriz.'},
  {t:'order',lines:true,q:'Profil kesme adımlarını sırala.',items:['Ölç','Kalemle işaretle','Bir daha ölç','Büyüğün kessin'],tip:'Kesmeden hemen önce ikinci kez ölçülür.'},
  {t:'type',q:'Şasi için 2 tane 50 cm ve 2 tane 30 cm profil gerekiyor. Toplam kaç cm?',a:['160','yüz altmış','yüzaltmış'],tip:'50 + 50 + 30 + 30 = 160.'},
  {t:'mc',q:'Parça 30 cm olmalıydı, 32 cm kestik. Ne yaparız?',opts:['2 cm daha keseriz','Çekip uzatırız','Yenisini alırız'],a:0,tip:'Uzunsa kurtarabiliriz.'},
  {t:'type',q:'200 cm profilden 45 cm’lik parçalar kesiyoruz. En çok kaç parça çıkar?',a:['4','dört','dort'],tip:'4 × 45 = 180. Kalan 20 cm yetmez.'},
  {t:'mc',boss:true,q:'Dikdörtgen şasinin köşeleri tam dik mi? Nasıl anlarız?',opts:['Köşeden köşeye iki çaprazı ölçeriz, eşitse diktir','Rengine bakarız','Tartarız'],a:0,tip:'Karşılıklı kenarları eşit olan şasinin iki çaprazı da eşitse köşeleri diktir.'}
 ]},
 {id:'mks3',title:'Sağlam bağla',ex:[
  {t:'info',fig:'raGonye',h:'Köşeleri güçlendir',p:'<b>Köşebent</b> iki profili köşeden tutar. <b>Cıvata</b> delikten geçer, <b>somun</b> öbür taraftan sıkar.'},
  {t:'spot',q:'Köşeyi sabitleyen turuncu parçaya dokun.',img:'raGonye',spots:[[62,86,'Turuncu köşebent'],[40,34,'Dik profil'],[270,90,'Somun']],a:0,tip:'İki profilin birleştiği köşeye bak.'},
  {t:'mc',q:'Köşede tek cıvata var. Ne olabilir?',opts:['Parça cıvatanın etrafında dönebilir','Daha sağlam olur','Hafifler, hızlanır'],a:0,tip:'İki cıvata parçanın dönmesini engeller.'},
  {t:'order',lines:true,q:'Dört cıvatayı takma sırası nasıl olmalı?',items:['Hepsini elle gevşekçe tak','Köşeler dik mi bak','Çapraz sırayla sık','Bir daha kontrol et'],tip:'Önce hepsi gevşek takılır ki parçalar yerine otursun.'},
  {t:'mc',q:'Robot çalışınca cıvatalar gevşiyor. Neden?',opts:['Titreşim yüzünden','Soğuk yüzünden','Boya yüzünden'],a:0,tip:'Titreşim somunu azar azar döndürür. Fiberli somun bunu önler.'},
  {t:'mc',boss:true,q:'Şasi yandan itilince yamuluyor. En iyi çözüm hangisi?',opts:['Çapraz bir destek eklemek','Daha çok boya sürmek','Tekerleği büyütmek'],a:0,tip:'Çapraz destek üçgen oluşturur. Üçgen kolay yamulmaz.'}
 ]},
 {id:'mks4',title:'Devrilmeyen robot',ex:[
  {t:'tahmin',once:'raSoru',sonra:'raDevril',q:'Bütün ağır parçalar robotun bir ucunda. Ne olur?',opts:['O tarafa devrilir','Daha hızlı gider','Hiçbir şey olmaz'],a:0,neden:'Ağırlık merkezi tekerleklerin dışına çıktı. Robot dengede kalamaz.',tip:'Tahterevallinin bir ucuna herkes binerse ne olur?'},
  {t:'info',h:'Ağırlık merkezi',p:'Bir kalemi parmağında dengede tut. Parmağının durduğu yer kalemin <b>ağırlık merkezidir</b>.',adim:['Robotun ağırlık merkezi tekerleklerin <b>arasında</b> olmalı.','Ne kadar <b>altta</b> olursa robot o kadar zor devrilir.']},
  {t:'agirlik',q:'Kol önde ağır duruyor. Bataryayı kaydırıp robotu dengele.',sabit:[['Kol',6,7]],parca:[['Batarya',6,8]],hedef:[3.5,4.5],tip:'Batarya, kolun karşı tarafına geçince ağırlık ortalanır.'},
  {t:'agirlik',q:'Batarya bu kez daha ağır. Yeşil bölgeye getir!',sabit:[['Kol',4,8]],parca:[['Batarya',8,6]],hedef:[3.5,4.5],tip:'Ağır parçayı çok uzağa götürmek gerekmez.'},
  {t:'mc',q:'Batarya nereye konursa robot en zor devrilir?',opts:['Altta ve ortada','En üstte','Kolun ucunda'],a:0,tip:'Ağır parçalar aşağıda durmalı.'},
  {t:'mc',boss:true,q:'Robot kolunu yukarı ve öne uzatınca neden kolay devrilir?',opts:['Ağırlık merkezi öne ve yukarı kayar','Pil biter','Tekerlek küçülür'],a:0,tip:'Kol uzadıkça ağırlık tekerleklerin önüne doğru kayar.'}
 ]},
 {id:'mksg',title:'Görev: Çark’ın yeni şasisi',ex:[
  {t:'info',h:'Yeni iskelet',p:'Çark büyüdü, eski şasisi dar geliyor. Atölye ekibiyle ona yenisini yapalım!'},
  {t:'order',lines:true,q:'İşin planını sırala.',items:['Çizimi yap','Ölç ve kes','Cıvatalarla birleştir','Dengesini dene'],tip:'Önce kâğıtta düşün, sonra yap, en son dene.'},
  {t:'type',q:'Dört köşenin her birine 4 cıvata lazım. Toplam kaç cıvata?',a:['16','on altı','onaltı'],tip:'4 × 4 = 16.'},
  {t:'agirlik',q:'Batarya ve motorları yerleştir. Çark devrilmesin!',sabit:[['Kol',5,8]],parca:[['Batarya',6,7],['Motor',4,6]],hedef:[3.5,4.5],tip:'Kol önde. Öbür parçaları arkaya al.'},
  {t:'line',plain:true,q:'Hangi adım yanlış?',lines:['Gözlüğünü tak','Köşeleri çapraz ölçerek kontrol et','Cıvataları yarım sıkılı bırak','Robotu yavaşça dene'],a:[2],tip:'Yarım kalan cıvata yolda düşer.'},
  {t:'mc',boss:true,q:'Çark rampada arkaya devriliyor. Ne denersin?',opts:['Ağır parçaları öne ve aşağı alırım','Rampayı boyarım','Kolu arkaya uzatırım'],a:0,tip:'Yokuş çıkarken ağırlık arkaya kayar. Parçaları öne ve aşağı almak yardımcı olur.'}
 ]}
],
 kupa:[
  {t:'mc',guvenlik:true,q:'Atölyede ilk ne yapılır?',opts:['Koruyucu gözlük takılır','Matkap çalıştırılır','Müzik açılır','Parçalar dağıtılır'],a:0},
  {t:'mc',q:'"İki kez ölç, bir kez kes" neden önemli?',opts:['Kısa kesilen parça uzatılamaz','Ölçmek eğlencelidir','Testere yorulur','Metre kısadır'],a:0},
  {t:'agirlik',q:'Robotu dengele.',sabit:[['Kol',6,0]],parca:[['Batarya',6,1]],hedef:[3.5,4.5]},
  {t:'type',q:'Kenarları 40 cm ve 30 cm olan dikdörtgen şasinin çevresi kaç cm?',a:['140','yüz kırk','yüzkırk'],tip:'40 + 30 + 40 + 30 = 140.'},
  {t:'mc',q:'Köşebent ne işe yarar?',opts:['İki parçayı köşeden sabitler','Uzunluk ölçer','Elektrik taşır','Metali keser'],a:0},
  {t:'mc',q:'Ağırlık merkezi nerede olursa robot daha zor devrilir?',opts:['Aşağıda ve ortada','Yukarıda','En önde','Kolun ucunda'],a:0}
 ]};
