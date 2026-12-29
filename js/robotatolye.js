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
        {h:'PWM',p:'Sürücünün PWM girişini hızla açıp kapatırız. Açık kalma artınca motor genellikle hızlanır; hız yüke de bağlıdır.',code:'analogWrite(9, 128);  // yaklaşık %50 açık'}],
 gloss:[
  ['Motor sürücü','Küçük komutla motorun büyük akımını yöneten devre.'],
  ['H köprüsü','Motoru iki yöne de döndürebilen dört anahtarlı devre.'],
  ['PWM','Sinyali çok hızlı açıp kapatarak açık kalma oranını ayarlama yöntemi.','analogWrite(9, 128)'],
  ['analogWrite','PWM açık kalma oranını 0 ile 255 arasında ayarlar.','analogWrite(9, 255)']],
 lessons:[
 {id:'ekm1',title:'Motor neden sürücü ister?',ex:[
  {t:'tahmin',once:'raDogrudan',sonra:'raYandi',q:'Motoru doğrudan Arduino pinine bağlarsak ne olur?',opts:['Pin zorlanır, kart bozulabilir','Motor sorunsuz döner','Motor daha hızlı döner'],a:0,neden:'Motor, bir pinin verebileceğinden çok daha fazla akım ister.',tip:'Pin bir LED yakabilir. Robotu taşıyan motor ise çok daha güçlüdür.'},
  {t:'oyna',sahne:'transistor',q:'Motor dönsün. Kartın sinyal kablosunu nereye bağlarsın?',tip:'Kart az akım verir, motor ise çok ister. Araya ne girmeli?',neden:'Transistör küçük sinyali alır, pilin büyük akımını motora açar.'},
  {t:'info',fig:'raSurucu',h:'Araya sürücü koy',p:'<b>Motor sürücü</b> bir musluk gibidir. Arduino musluğu açar, akımı pil verir.'},
  {t:'hizli',q:'Bu işe Arduino pini yeter mi, sürücü mü gerekir?',sol:'Pin yeter',sag:'Sürücü gerek',sure:30,kartlar:[['Dirençli LED yakmak',0],['Motor döndürmek',1],['Sensör okumak',0],['Su pompası çalıştırmak',1],['Düğme okumak',0],['Fan döndürmek',1]],tip:'Bir şeyi döndüren ya da su pompalayan parça çok akım çeker.',neden:'Dirençli LED ve bazı sensörler az akımla çalışabilir; motorlu parçalar genellikle daha çok akım ister.',
   sv:[{sure:30,kartlar:[['Dirençli LED yakmak',0],['Motor döndürmek',1],['Sensör okumak',0],['Fan döndürmek',1]]},{sure:30,kartlar:[['Dirençli LED yakmak',0],['Motor döndürmek',1],['Sensör okumak',0],['Su pompası çalıştırmak',1],['Düğme okumak',0]]},{sure:24}]},
  {t:'sec',q:'Pin 20 mA verir, motor 200 mA ister. Kaç katı?',kart:[['yazi:10 kat','10 katı'],['yazi:180','180 katı'],['yazi:2 kat','2 katı']],a:0,tip:'Kaç katı olduğunu bulmak için büyük sayıyı küçüğe böl.',neden:'200 ÷ 20 = 10. Motor, pinin verdiğinin 10 katını ister.',
   sv:[{q:'Pin 20 mA verir, motor 100 mA ister. Kaç katı?',kart:[['yazi:5 kat','5 katı'],['yazi:80','80 katı'],['yazi:2 kat','2 katı']],a:0,neden:'100 ÷ 20 = 5. Motor, pinin verdiğinin 5 katını ister.'},
       {},
       {q:'Pin 20 mA verir, motor 500 mA ister. Kaç katı?',kart:[['yazi:25 kat','25 katı'],['yazi:480','480 katı'],['yazi:50 kat','50 katı']],a:0,neden:'500 ÷ 20 = 25. Motor, pinin verdiğinin 25 katını ister.'}]},
  {t:'mc',boss:true,guvenlik:true,q:'Sürücü kartı çok ısındı, yanık kokusu var. İlk ne yaparsın?',opts:['Sıcak parçaya dokunmadan bir büyüğe söylerim','Kartı parmağımla yoklarım','Motoru yavaşlatıp devam ederim'],a:0,tip:'Koku bir şeyin yandığını gösterir. Önce ne durmalı?',neden:'Sıcak karta ve pile dokunma; bir yetişkin gücü güvenle kesebilir.'}
 ]},
 {id:'ekm2',title:'H köprüsü',ex:[
  {t:'kopru',q:'Anahtarlara dokunup dene. Motor ileri dönsün.',hedef:'ileri',tip:'Akım pilin artısından çıkıp motorun içinden geçmeli.',neden:'1 ve 4 kapanınca akım motordan soldan sağa geçer.'},
  {t:'info',fig:'raHkopru',h:'Dört anahtar, iki yön',p:'Motorun uçlarını ters bağlarsan motor ters döner. <b>H köprüsü</b> bunu dört anahtarla yapar. Kapalı anahtardan elektrik geçer.'},
  {t:'mc',guvenlik:true,q:'Aynı taraftaki üst ve alt anahtar birlikte kapanırsa ne olur?',opts:['Kısa devre olur, kablolar ısınır','Motor iki kat hızlı döner','Motor frenler'],a:0,tip:'Bu yolda akım motora uğruyor mu, bak.',neden:'Akım motora uğramadan artıdan eksiye akar. Kablolar ve pil çok ısınır.'},
  {t:'kopru',q:'Şimdi motoru geri döndür.',hedef:'geri',tip:'Akım motorun içinden bu kez ters yönde geçmeli.',neden:'2 ve 3 kapanınca akım motordan sağdan sola geçer.'},
  {t:'evet',q:'Bu iki anahtar kapanınca motor döner mi?',kart:[['yazi:1 ve 4','1 ve 4 kapalı',true],['yazi:1 ve 3','1 ve 3 kapalı',false],['yazi:2 ve 3','2 ve 3 kapalı',true],['yazi:1 ve 2','1 ve 2 kapalı',false],['yazi:3 ve 4','3 ve 4 kapalı',false],['yazi:2 ve 4','2 ve 4 kapalı',false]],tip:'Motorun dönmesi için akım onun içinden geçmeli.',neden:'Yalnız çapraz ikililer akımı motordan geçirir.',
   sv:[{kart:[['yazi:1 ve 4','1 ve 4 kapalı',true],['yazi:1 ve 3','1 ve 3 kapalı',false],['yazi:2 ve 3','2 ve 3 kapalı',true]]},{kart:[['yazi:1 ve 4','1 ve 4 kapalı',true],['yazi:1 ve 3','1 ve 3 kapalı',false],['yazi:2 ve 3','2 ve 3 kapalı',true],['yazi:1 ve 2','1 ve 2 kapalı',false]]},{}]},
  {t:'kopru',q:'Motoru frenle. İki ucu aynı yere bağlansın.',hedef:'fren',tip:'Motorun iki ucunu aynı noktaya bağlayan ikiliyi ara.',neden:'Uçları birleşen motor dönmeye direnir ve çabuk durur.'},
  {t:'sec',boss:true,q:'Sol motor ileri, sağ motor geri dönüyor. Robot ne yapar?',kart:[['ok:sag','Yerinde sağa döner'],['ok:yukari','Dümdüz ileri gider'],['ok:sol','Yerinde sola döner']],a:0,tip:'Her tekerin robotun o yanını hangi yöne ittiğini düşün.',neden:'Sol yan öne, sağ yan geri gidince robot yerinde sağa döner.',
   sv:[{q:'İki motor da ileri dönüyor. Robot ne yapar?',a:1,neden:'İki teker aynı hızda öne itince robot düz gider.'},{},{q:'Sol motor geri, sağ motor ileri dönüyor. Robot ne yapar?',a:2,neden:'Sağ yan öne, sol yan geri gidince robot yerinde sola döner.'}]}
 ]},
 {id:'ekm3',title:'Hızı ayarla: PWM',ex:[
  {t:'pwm',q:'Kaydırıcıyı oynat. PWM sinyali yarı süre açık kalsın.',bas:10,hedef:[45,55],tip:'Bir turun ne kadarında sinyal açık kalmalı?',neden:'Yarı süre açık, yarı süre kapalı: %50.',
   sv:[{hedef:[40,60]},{},{hedef:[50,50]}]},
  {t:'info',fig:'raPwm',h:'Çok hızlı aç kapa',p:'Bu modelde pin 9 sürücü girişine bağlıdır, motora değil. <b>PWM</b> sinyali hızla açıp kapatır.',adim:['Açık kalma artınca motor genellikle hızlanır; hız yüke de bağlıdır.','<code>analogWrite</code> sürücünün PWM girişini 0–255 arasında ayarlar.'],code:'analogWrite(9, 128);  // yaklaşık %50 açık'},
  {t:'bagla',q:'analogWrite sayısını açık kalma oranıyla bağla.',cift:[[null,'0',null,'%0 açık'],[null,'128',null,'%50 açık'],[null,'255',null,'%100 açık']],tip:'0 hep kapalı, 255 hep açık sinyal demek.',neden:'255, %100 açık demektir. %50 için yaklaşık 128 yazılır.',
   sv:[{},{cift:[[null,'64',null,'%25 açık'],[null,'128',null,'%50 açık'],[null,'255',null,'%100 açık']],neden:'255, %100 açık; 128 yaklaşık %50; 64 yaklaşık %25.'},
       {cift:[[null,'64',null,'%25 açık'],[null,'128',null,'%50 açık'],[null,'191',null,'%75 açık'],[null,'255',null,'%100 açık']],neden:'255’i dörde bölersen her parça yaklaşık 64 eder.'}]},
  {t:'tamir',q:'PWM hep açık olmalı ama kapalı. Satırı bul, onar.',kod:'pinMode(9, OUTPUT);\nanalogWrite(9, 0);',hata:1,sec:['analogWrite(9, 255);','analogWrite(9, 100);','analogWrite(9, 1023);'],cikti:['PWM %100 açık'],tip:'analogWrite’ın alabildiği en büyük sayıyı hatırla.',neden:'255 en büyük değerdir. Sürücüye giden PWM sinyali hep açık kalır.'},
  {t:'pwm',q:'Bu modelde robot yavaş ama durmadan gitsin.',bas:90,hedef:[15,35],tip:'Bu modelde %15 altı yetmez. Açık kalma oranını biraz artır.',neden:'Bu modelde %15–35 açık kalma yeterli; gerçek motorda yük sonucu değiştirir.'},
  {t:'kod',dil:'ino',q:'Sürücü motoru 1 saniye döndürüp durdursun. Boşluğa ne gelir?',kod:'void setup() {\n  pinMode(9, OUTPUT);\n  analogWrite(9, 200);\n  delay(1000);\n  analogWrite(9, {0});\n}\n\nvoid loop() {\n}',sec:[['0','255','9']],hedef:{yan:{9:1},son:{9:0}},tip:'Sürücüye %0 açık PWM vermek için hangi sayı gerekir?',neden:'0 değeri PWM sinyalini hep kapalı tutar; bu sürücü motoru durdurur.'},
  {t:'mc',boss:true,q:'Robot düz gitmesi gerekirken sağa kayıyor. Hangi motoru yavaşlatırsın?',opts:['Sol motoru','Sağ motoru','İkisini de aynı oranda'],a:0,tip:'Sağa kayan robotta hangi yan öne geçiyor?',neden:'Sağa kayıyorsa sol teker daha hızlıdır. Onu biraz yavaşlatınca robot düzelir.'}
 ]},
 {id:'ekmg',title:'Görev: Çark yola çıkıyor',gorev:{h:'İlk sürüş',p:'Çark’ın yeni motorları takıldı. Bahçedeki yarıştan önce sürücüsünü birlikte hazırlayalım.'},ex:[
  {t:'sira',q:'Kabloları güvenli sırayla bağla.',kart:[['arduino','Kabloları bağla'],['goz','Kabloları kontrol et'],['pil','Pili tak'],['teker','Yavaşça dene']],tip:'Elektrik ne zaman verilmeli?',neden:'Pil en son takılır. Yanlış bir kablo varken elektrik akmaz.'},
  {t:'kopru',q:'Çark kutuya çarptı. Motoru geri döndür.',hedef:'geri',tip:'Geri gitmek için akım motordan ters yönde geçmeli.',neden:'2 ve 3 kapalıyken akım motordan sağdan sola geçer.'},
  {t:'pwm',q:'Düz yolda PWM neredeyse hep açık kalsın.',bas:20,hedef:[85,95],tip:'Hep açık %100. Buna yakın bir oran seç.',neden:'%90 civarı açık kalma, neredeyse hep açık demektir.',
   sv:[{hedef:[80,100]},{},{q:'PWM açık kalma oranını tam %90 yap.',hedef:[90,90]}]},
  {t:'tamir',q:'Çark hiç durmuyor. Hatalı satırı bul, onar.',kod:'analogWrite(9, 200);\ndelay(2000);\nanalogWrite(9, 255);',hata:2,sec:['analogWrite(9, 0);','analogWrite(9, 128);','delay(0);'],cikti:['Motor 2 saniye dönüp duruyor'],tip:'Son satır PWM girişini hep kapalı tutuyor mu?',neden:'0 değeri bu sürücünün PWM girişini kapatır, motor durur.'},
  {t:'hizli',q:'Bu modelde analogWrite sayısına bak. Motor döner mi?',sol:'Durur',sag:'Döner',sure:30,kartlar:[['0',0],['200',1],['5',0],['255',1],['150',1],['10',0]],tip:'Bu modelde çok küçük açık kalma motoru döndürmez.',neden:'Bu modelde 0 ve çok küçük oranlar motoru döndürmez; gerçek sınır yüke bağlıdır.',
   sv:[{kartlar:[['0',0],['200',1],['5',0],['255',1]]},{kartlar:[['0',0],['200',1],['5',0],['255',1],['150',1]]},{sure:24}]},
  {t:'mc',boss:true,q:'Çark kalkarken Bluetooth bağlantısı kopuyor. En olası neden ne?',opts:['Motorlar çok akım çekip pilin gerilimini düşürüyor','Bluetooth kodu çok uzun','Tekerlekler zeminde kayıyor'],a:0,tip:'Kalkış anında en çok akımı kim çeker? Pile ne olur?',neden:'Kalkışta motor çok akım çeker, pilin gerilimi bir an düşer. Dolu pil ve yavaş kalkış yardım eder.'}
 ]}
],
 kupa:[
  {t:'mc',q:'Motor sürücü ne işe yarar?',opts:['Küçük komutla motorun büyük akımını yönetir','Pili şarj eder','Motorun hep aynı yöne dönmesini sağlar','Arduino’ya enerji verir'],a:0,tip:'Arduino ile motorun arasında duran parçayı düşün.'},
  {t:'kopru',q:'Motoru ileri döndür.',hedef:'ileri',tip:'Akım motorun içinden soldan sağa geçmeli.'},
  {t:'tamir',q:'PWM yaklaşık %50 açık olmalı. Hatalı satırı onar.',kod:'pinMode(9, OUTPUT);\nanalogWrite(9, 50);',hata:1,sec:['analogWrite(9, 128);','analogWrite(9, 500);','analogWrite(9, 255);'],cikti:['PWM yaklaşık %50 açık'],tip:'Buradaki sayılar yüzde değil, 0 ile 255 arası.'},
  {t:'pwm',q:'PWM açık kalma oranını %75 yap.',bas:20,hedef:[70,80],tip:'%75, dört parçadan üçü açık demek.'},
  {t:'mc',guvenlik:true,q:'Devreyi kurarken pil ne zaman takılır?',opts:['En son, kontrolden sonra','En başta','Motoru bağlarken','Arduino’yu bağlamadan önce'],a:0,tip:'Kablo takarken elektrik varsa ne olabilir?'},
  {t:'sec',q:'İki motor da geri dönüyor. Robot ne yapar?',kart:[['ok:asagi','Dümdüz geri gider'],['ok:sol','Yerinde sola döner'],['ok:sag','Yerinde sağa döner']],a:0,tip:'Her tekerin robotun o yanını hangi yöne ittiğini düşün.'}
 ]};

/* ===================== MEKANİK 7. ÜNİTE: ATÖLYEDE ŞASİ YAPIMI ===================== */
const MEK7={id:'mk7',field:'mekanik',ord:8.6,icon:'tools',title:'Atölyede Şasi Yapımı',desc:'Ölç, kes, bağla, dengele.',badge:'Atölye Ustası',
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
  {t:'ayir',guvenlik:true,q:'Atölyede hangisi güvenli, hangisi tehlikeli?',kutular:['Güvenli','Tehlikeli'],ogeler:[['Gözlük takmak',0],['Matkabı tek başına kullanmak',1],['Saçı toplamak',0],['Dönen parçaya dokunmak',1],['Aleti yerine koymak',0],['Bol kollu giysiyle çalışmak',1]],tip:'Kendine sor: bu davranış bir kazaya yol açabilir mi?',neden:'Dönen parça eli, bol kol ve açık saç makineyi yakalar. Matkap gibi aletleri bir büyükle kullanırız.',
   sv:[{ogeler:[['Gözlük takmak',0],['Matkabı tek başına kullanmak',1],['Saçı toplamak',0],['Dönen parçaya dokunmak',1]]},{ogeler:[['Gözlük takmak',0],['Matkabı tek başına kullanmak',1],['Saçı toplamak',0],['Dönen parçaya dokunmak',1],['Aleti yerine koymak',0]]},{}]},
  {t:'info',fig:'raGuvenlik',h:'Önce güvenlik',p:'Atölyede kurallar seni korur.',adim:['Gözlüğünü tak, bir büyükle çalış.','İşin bitince aletleri topla.']},
  {t:'bagla',q:'Aleti yaptığı işe bağla.',cift:[[null,'Metre',null,'Uzunluk ölçer'],[null,'Testere',null,'Keser'],[null,'Matkap',null,'Delik açar'],[null,'Somun anahtarı',null,'Somun sıkar']],tip:'Her aletin ucuna bak: ölçen mi, kesen mi, delen mi?',neden:'Doğru alet işi hem kolay hem güvenli yapar.',
   sv:[{cift:[[null,'Metre',null,'Uzunluk ölçer'],[null,'Testere',null,'Keser'],[null,'Matkap',null,'Delik açar']]},{},{cift:[[null,'Gönye',null,'Köşenin dik olup olmadığını gösterir'],[null,'Eğe',null,'Kesik kenarı düzeltir'],[null,'Matkap',null,'Delik açar'],[null,'Somun anahtarı',null,'Somun sıkar']]}]},
  {t:'mc',guvenlik:true,q:'Metal keserken neden koruyucu gözlük takarız?',opts:['Küçük metal parçaları göze sıçrayabilir','Testerenin ışığı gözü yorar','Kesilecek çizgiyi daha iyi görmek için'],a:0,tip:'Testere metali keserken etrafa ne saçılır?',neden:'Minik metal talaşları gözü yaralayabilir.'},
  {t:'evet',boss:true,q:'Atölyede bu durum güvenli mi?',kart:[['yazi:Gözlük','Gözlüğümü taktım',true],['yetiskin','Öğretmenim yanımda',true],['yazi:Saç','Uzun saçım açık',false],['parmak','Elim yağlı ve kaygan',false],['canta','Çantam yolun ortasında',false],['ayakkabi','Kapalı ayakkabı giydim',true]],tip:'Her durumda kendine sor: burada kim, nasıl yaralanabilir?',neden:'Açık saç dönen makineye takılır, yoldaki çanta insanı düşürür, kaygan el aleti kaçırır.',
   sv:[{kart:[['yazi:Gözlük','Gözlüğümü taktım',true],['yetiskin','Öğretmenim yanımda',true],['yazi:Saç','Uzun saçım açık',false],['canta','Çantam yolun ortasında',false]]},{kart:[['yazi:Gözlük','Gözlüğümü taktım',true],['yetiskin','Öğretmenim yanımda',true],['yazi:Saç','Uzun saçım açık',false],['parmak','Elim yağlı ve kaygan',false],['canta','Çantam yolun ortasında',false]]},{}]}
 ]},
 {id:'mks2',title:'Ölç, çiz, kes',ex:[
  {t:'sec',q:'Parça 30 cm olmalı. Hangisi kurtarılabilir?',kart:[['yazi:32 cm','32 cm kesilmiş'],['yazi:28 cm','28 cm kesilmiş']],a:0,tip:'Kesilmiş bir parça kısaltılabilir mi, uzatılabilir mi?',neden:'Uzun parçanın fazlası kesilir. Kısa parça ise uzatılamaz.',
   sv:[{},{kart:[['yazi:31 cm','31 cm kesilmiş'],['yazi:29 cm','29 cm kesilmiş'],['yazi:25 cm','25 cm kesilmiş']]},{q:'Parça 30 cm olmalı. Hangisi en az işle kurtarılır?',kart:[['yazi:35 cm','35 cm kesilmiş'],['yazi:31 cm','31 cm kesilmiş'],['yazi:29 cm','29 cm kesilmiş']],a:1,neden:'31 cm’lik parçadan yalnız 1 cm kesmek yeter. 29 cm’lik parça uzatılamaz.'}]},
  {t:'info',h:'İki kez ölç, bir kez kes',p:'Uzun kesilen parça kısaltılır ama kısa kesilen parça <b>uzatılamaz</b>. Bu yüzden kesmeden önce bir daha ölçeriz.'},
  {t:'yerlestir',q:'Kesme tezgâhını hazırla. Her aleti görevine sürükle.',zemin:'tezgah',yuva:{a:'Uzunluğu ölçer',b:'Kesilecek yeri çizer',c:'Parçayı sabit tutar',d:'Gözü korur'},parca:[['yazi:Metre','Metre','a'],['yazi:Kalem','Kalem','b'],['yazi:Mengene','Mengene','c'],['yazi:Gözlük','Gözlük','d']],fazla:[['yazi:Fırça','Fırça']],tip:'Kesilen parça kayarsa ne olur? Onu ne tutar?',neden:'Mengene parçayı sıkıca tutar. Kayan parçayla kesmek tehlikelidir.'},
  {t:'sira',q:'Profil kesme adımlarını sırala.',kart:[['yazi:Ölç','Ölç ve not al'],['yazi:Çiz','Kalemle işaretle'],['goz','Bir daha ölç'],['yetiskin','Büyüğün kessin']],tip:'Kesmeden hemen önce ne yapılmalı?'},
  {t:'sec',q:'2 tane 50 cm, 2 tane 30 cm profil lazım. Toplam kaç cm?',kart:[['yazi:80 cm','80 cm'],['yazi:160 cm','160 cm'],['yazi:130 cm','130 cm']],a:1,tip:'Dört parçanın hepsini topla, ikişer tane olduklarını unutma.',neden:'50 + 50 + 30 + 30 = 160 cm.',
   sv:[{q:'2 tane 50 cm’lik profil lazım. Toplam kaç cm?',kart:[['yazi:50 cm','50 cm'],['yazi:100 cm','100 cm'],['yazi:150 cm','150 cm']],a:1,neden:'50 + 50 = 100 cm.'},{},{q:'2 tane 45 cm, 2 tane 32 cm profil lazım. Toplam kaç cm?',kart:[['yazi:77 cm','77 cm'],['yazi:154 cm','154 cm'],['yazi:144 cm','144 cm']],a:1,neden:'45 + 45 + 32 + 32 = 154 cm.'}]},
  {t:'mc',q:'200 cm profilden 45 cm’lik kaç parça çıkar?',opts:['4 parça','5 parça','4,4 parça'],a:0,tip:'Yarım parça işe yarar mı? 45’i 200’e kaç kez sığdırabilirsin?',neden:'4 × 45 = 180 cm. Kalan 20 cm bir parçaya yetmez.'},
  {t:'evet',boss:true,q:'Karşılıklı kenarlar eşit. Çaprazlara bak: köşeler dik mi?',kart:[['yazi:50 / 50','Çaprazlar 50 ve 50 cm',true],['yazi:48 / 52','Çaprazlar 48 ve 52 cm',false],['yazi:61 / 61','Çaprazlar 61 ve 61 cm',true],['yazi:60 / 62','Çaprazlar 60 ve 62 cm',false],['yazi:45 / 45','Çaprazlar 45 ve 45 cm',true],['yazi:47 / 44','Çaprazlar 47 ve 44 cm',false]],tip:'Şasi yamulunca bir çapraz uzar, öbürü kısalır.',neden:'Çaprazları eşit olan dikdörtgen şasinin köşeleri diktir.',
   sv:[{kart:[['yazi:50 / 50','Çaprazlar 50 ve 50 cm',true],['yazi:48 / 52','Çaprazlar 48 ve 52 cm',false],['yazi:61 / 61','Çaprazlar 61 ve 61 cm',true],['yazi:60 / 62','Çaprazlar 60 ve 62 cm',false]]},{kart:[['yazi:50 / 50','Çaprazlar 50 ve 50 cm',true],['yazi:48 / 52','Çaprazlar 48 ve 52 cm',false],['yazi:61 / 61','Çaprazlar 61 ve 61 cm',true],['yazi:60 / 62','Çaprazlar 60 ve 62 cm',false],['yazi:45 / 45','Çaprazlar 45 ve 45 cm',true]]},{}]}
 ]},
 {id:'mks3',title:'Sağlam bağla',ex:[
  {t:'oyna',sahne:'kafes',bolme:3,q:'Kamyon geçecek. Köprüye çapraz çubuk ekleyip sağlamlaştır.',tip:'Her bölmenin şeklini koruyacak bir çubuk düşün.',neden:'Çapraz çubuk dörtgeni iki üçgene böler. Üçgen şeklini korur.',
   sv:[{bolme:2},{},{bolme:4}]},
  {t:'info',fig:'raGonye',h:'Köşeleri güçlendir',p:'<b>Köşebent</b> iki profili köşeden tutar. <b>Cıvata</b> delikten geçer, <b>somun</b> onu öbür yandan sıkar.'},
  {t:'oyna',sahne:'somun',is:'sok',q:'Cıvata yanlış deliğe takılmış. Somunu sök.',tip:'Sıkarken hangi yöne çevrilir? Sökmek için tersini düşün.',neden:'Somunlar saat yönünde sıkılır, ters yönde gevşer.'},
  {t:'mc',q:'Köşede tek cıvata var. Ne olabilir?',opts:['Parça cıvatanın çevresinde dönebilir','Köşe daha sağlam olur','Somun kendiliğinden sıkışır'],a:0,tip:'Tek çiviyle asılan bir tablo nasıl davranır?',neden:'İkinci cıvata parçanın dönmesini engeller.'},
  {t:'sira',q:'Dört cıvatayı nasıl sıkarsın? Sırala.',kart:[['civata','Hepsini elle gevşek tak'],['goz','Köşeler dik mi bak'],['somun','Çapraz sırayla sık']],tip:'Parçalar yerine oturmadan sıkarsan ne olur?'},
  {t:'hizli',boss:true,q:'Bu çerçeve yandan itilince yamulur mu?',sol:'Yamulmaz',sag:'Yamulur',sure:30,kartlar:[['Üçgen',0],['Kare',1],['Çaprazlı kare',0],['Dikdörtgen',1],['Çaprazlı dikdörtgen',0],['Beşgen',1]],tip:'Şeklin içinde üçgen var mı, bak.',neden:'Üçgen yamulmaz. Kare ya da dikdörtgene bir çapraz ekleyince iki üçgen olur, artık yamulmaz.',
   sv:[{kartlar:[['Üçgen',0],['Kare',1],['Çaprazlı kare',0],['Dikdörtgen',1]]},{kartlar:[['Üçgen',0],['Kare',1],['Çaprazlı kare',0],['Dikdörtgen',1],['Çaprazlı dikdörtgen',0]]},{sure:24}]}
 ]},
 {id:'mks4',title:'Devrilmeyen robot',ex:[
  {t:'tahmin',once:'raSoru',sonra:'raDevril',q:'Bütün ağır parçalar robotun bir ucunda. Ne olur?',opts:['O tarafa devrilir','Daha hızlı gider','Dengede kalır, sorun olmaz'],a:0,neden:'Ağırlık merkezi tekerleklerin dışına çıktı. Robot dengede kalamaz.',tip:'Tahterevallinin bir ucuna herkes binerse ne olur?'},
  {t:'info',h:'Ağırlık merkezi',p:'Kalemi parmağının üstünde dengede tut. Parmağının durduğu yer kalemin <b>ağırlık merkezidir</b>.',adim:['Robotta bu nokta tekerleklerin <b>arasında</b> olmalı.','Ne kadar <b>alçakta</b> olursa robot o kadar zor devrilir.']},
  {t:'agirlik',q:'Kol önde ve ağır. Bataryayı kaydırıp robotu dengele.',sabit:[['Kol',6,7]],parca:[['Batarya',6,8]],hedef:[3.5,4.5],tip:'Batarya kolun karşı tarafına geçerse ne olur?',neden:'İki eşit ağırlık ortanın iki yanında durunca robot dengelenir.',
   sv:[{sabit:[['Kol',4,6]],parca:[['Batarya',4,7]],hedef:[3,5]},{},{q:'Batarya bu kez daha ağır. Robotu yeşil bölgeye getir.',sabit:[['Kol',4,8]],parca:[['Batarya',8,7]],hedef:[3.5,4.5],neden:'Ağır batarya ortaya yakın durur, hafif kol uzakta kalır. Böylece denge kurulur.'}]},
  {t:'oyna',sahne:'devrilme',egim:18,q:'Robot eğik yolda devrilmesin. Tabanı ve pilin yerini seç.',tip:'Geniş taban ve alçakta duran ağırlık robotu nasıl etkiler?',neden:'Geniş taban ve aşağıdaki pil, ağırlık merkezini tabanın içinde tutar.',
   sv:[{egim:12},{},{egim:24}]},
  {t:'mc',q:'Robot kolunu yukarı ve öne uzatınca neden kolay devrilir?',opts:['Ağırlık merkezi öne ve yukarı kayar','Robotun toplam ağırlığı artar','Kolun motoru robotu öne iter'],a:0,tip:'Kol uzayınca robotun ağırlığı mı değişir, ağırlığın yeri mi?',neden:'Ağırlık değişmez, yeri değişir. Merkez tekerleklerin önüne yaklaşır.'},
  {t:'agirlik',boss:true,q:'Batarya ve motoru kaydır. Robot yeşil bölgede dursun.',sabit:[['Kol',6,8],['Sensör',2,7]],parca:[['Batarya',8,6],['Motor',4,5]],hedef:[3.5,4.5],tip:'Önce en ağır parçayı taşı, sonra küçükle ince ayar yap.',neden:'Ağır parçalar kolun karşı yanına geçince ağırlık merkezi ortaya gelir.',
   sv:[{hedef:[3,5]},{},{hedef:[3.8,4.2]}]}
 ]},
 {id:'mksg',title:'Görev: Çark’ın yeni şasisi',gorev:{h:'Yeni iskelet',p:'Çark büyüdü, eski şasisi dar geliyor. Atölye ekibiyle ona yenisini yapalım.'},ex:[
  {t:'sira',q:'İşin planını sırala.',kart:[['karton','Kâğıda çiz'],['yazi:Kes','Ölç ve kes'],['civata','Cıvatalarla birleştir'],['teker','Dengesini dene']],tip:'Önce düşün, sonra yap, en son dene.'},
  {t:'sec',q:'Dört köşenin her birine 4 cıvata lazım. Kaç cıvata alırsın?',kart:[['yazi:8','8 cıvata'],['yazi:16','16 cıvata'],['yazi:20','20 cıvata']],a:1,tip:'Aynı sayıyı köşe sayısı kadar topla.',neden:'4 köşe × 4 cıvata = 16 cıvata.',
   sv:[{q:'Dört köşenin her birine 2 cıvata lazım. Kaç cıvata alırsın?',kart:[['yazi:6','6 cıvata'],['yazi:8','8 cıvata'],['yazi:4','4 cıvata']],a:1,neden:'4 köşe × 2 cıvata = 8 cıvata.'},{},{q:'Dört köşeye 4’er cıvata ve 2 yedek lazım. Kaç cıvata?',kart:[['yazi:16','16 cıvata'],['yazi:18','18 cıvata'],['yazi:24','24 cıvata']],a:1,neden:'4 × 4 = 16, yedeklerle 16 + 2 = 18 cıvata.'}]},
  {t:'agirlik',q:'Batarya ve motoru yerleştir. Çark devrilmesin.',sabit:[['Kol',5,8]],parca:[['Batarya',6,7],['Motor',4,6]],hedef:[3.5,4.5],tip:'Kol önde duruyor. Öbür ağır parçalar nereye gitmeli?',neden:'Batarya ve motor arkaya geçince kolun ağırlığını dengeler.',
   sv:[{hedef:[3,5]},{},{hedef:[3.8,4.2]}]},
  {t:'tamir',duz:true,q:'Montaj planında bir adım yanlış. Bul ve onar.',kod:'Gözlüğünü tak\nKöşeleri çapraz ölçerek kontrol et\nCıvataları yarım sıkılı bırak\nRobotu yavaşça dene',hata:2,sec:['Cıvataları çapraz sırayla sık','Cıvataları tek tek sonuna kadar sık','Cıvataları bantla sar'],cikti:['Cıvatalar sıkı, şasi sağlam'],tip:'Yarım sıkılı cıvata yolda ne yapar? Sıkma sırasını da hatırla.',neden:'Çapraz sırayla sıkılan cıvatalar parçayı eşit çeker ve gevşemez.'},
  {t:'oyna',sahne:'somun',is:'sik',q:'Son cıvata kaldı. Somunu sık.',tip:'Sökerken hangi yöne çevirmiştin? Sıkmak için tersini düşün.',neden:'Somunlar saat yönünde çevrilince sıkışır.'},
  {t:'mc',boss:true,q:'Çark rampa çıkarken arkaya devriliyor. Ne denersin?',opts:['Ağır parçaları öne ve aşağı alırım','Bataryayı en üste koyarım','Kolu arkaya uzatırım'],a:0,tip:'Yokuş çıkarken ağırlık hangi yana kayar?',neden:'Yokuşta ağırlık arkaya kayar. Ağır parçaları öne ve aşağı almak dengeyi geri getirir.'}
 ]}
],
 kupa:[
  {t:'mc',guvenlik:true,q:'Atölyede işe başlamadan önce ilk ne yapılır?',opts:['Koruyucu gözlük takılır','Matkap çalıştırılıp denenir','Parçalar hemen kesilir','Aletler masaya dökülür'],a:0,tip:'Bir kaza olmadan önce seni ne korur?'},
  {t:'agirlik',q:'Kol arkada. Bataryayı kaydırıp robotu dengele.',sabit:[['Kol',6,0]],parca:[['Batarya',6,1]],hedef:[3.5,4.5],tip:'Ağırlık bir yana toplanınca robot o yana devrilir.'},
  {t:'sec',q:'Kenarları 40 cm ve 30 cm olan şasinin çevresi kaç cm?',kart:[['yazi:70 cm','70 cm'],['yazi:140 cm','140 cm'],['yazi:1200','1200 cm']],a:1,tip:'Çevre, dört kenarın hepsinin toplamıdır.'},
  {t:'tamir',duz:true,q:'Kesme planında bir yanlış var. Bul ve onar.',kod:'Profili ölç\nKalemle işaretle\nHemen kes\nKenarı eğele',hata:2,sec:['Bir daha ölç, sonra kes','Ölçüye bakmadan tahminle kes','Biraz kısa kes'],cikti:['Parça tam ölçüsünde çıktı'],tip:'Atölyedeki iki kez kuralını hatırla.'},
  {t:'bagla',q:'Parçayı işine bağla.',cift:[[null,'Köşebent',null,'Köşeyi sabitler'],['civata','Cıvata',null,'Delikten geçer'],['somun','Somun',null,'Cıvatayı sıkıştırır'],[null,'Çapraz çubuk',null,'Yamulmayı önler']],tip:'Her parçanın biçimini ve nereye takıldığını düşün.'},
  {t:'mc',q:'Ağırlık merkezi nerede olursa robot daha zor devrilir?',opts:['Alçakta ve tekerleklerin arasında','Yüksekte ve ortada','En önde','Kolun ucunda'],a:0,tip:'Ağır bir sırt çantasını aşağıda mı taşımak kolay, yukarıda mı?'}
 ]};
