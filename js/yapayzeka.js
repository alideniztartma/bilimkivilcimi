/* #BilimKıvılcımı · Yapay zekâya giriş (Yazılım 9. ünite) ve "ogret" alıştırması.
   ogret: çocuk örnek seçer, küçük bir makine GERÇEKTEN o örneklerden öğrenir ve sınava girer.
   Makine en yakın komşu yöntemini kullanır: yeni şeyi, gördüğü örneklerden en çok benzeyene bakıp adlandırır.
   Hazır cevap yoktur; az ya da tek çeşit örnek seçilirse makine kendiliğinden yanılır.
     {t:'ogret', q, sahne:'meyve', kac:4, tip}            kac: seçilecek örnek sayısı
     {t:'ogret', q, sahne:'yuz', bozuk:true, tip}         bütün örnekler hazır gelir, etiketi yanlış olan çıkarılır
   Hiçbir veri cihazdan çıkmaz. kodcalistir.js'ten sonra, egitim.js'ten ÖNCE yüklenir (YAZ9'u egitim.js U'ya ekler). */
'use strict';
(function(){
const C=GK;
/* ===================== Çizimler (64x64) ===================== */
const kar=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const S=(ic,k=1)=>`<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="translate(32 34) scale(${k})" stroke="${C.ink}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${ic}</g></svg>`;
const CIZ={
 elma:(renk,k)=>S(`<path d="M0 -13C-7 -20 -22 -17 -22 -1C-22 13 -12 22 -5 21C-2 20 2 20 5 21C12 22 22 13 22 -1C22 -17 7 -20 0 -13Z" fill="${renk}"/><path d="M0 -13C0 -19 2 -23 5 -26" fill="none"/><path d="M4 -21C9 -28 16 -27 18 -25C15 -19 9 -18 4 -21Z" fill="${C.green}"/><path d="M-14 -5C-13 -9 -11 -11 -8 -12" stroke="#fff" fill="none" opacity=".7"/>`,k),
 limon:(renk,k)=>S(`<path d="M-27 2C-23 0 -22 -4 -18 -8C-10 -16 10 -16 18 -8C22 -4 23 0 27 2C23 4 22 8 18 12C10 20 -10 20 -18 12C-22 8 -23 4 -27 2Z" fill="${renk}"/><path d="M-12 -5C-8 -9 -3 -10 2 -10" stroke="#fff" fill="none" opacity=".8"/><path d="M-6 6h.1M4 3h.1M9 9h.1M-1 12h.1" stroke="${C.rust}" stroke-width="2"/>`,k),
 top:(renk,k)=>S(`<circle r="21" fill="${renk}"/><path d="M-21 0C-9 7 9 7 21 0M0 -21C-7 -9 -7 9 0 21" fill="none" opacity=".55"/><path d="M-12 -9C-10 -13 -7 -15 -3 -16" stroke="#fff" fill="none" opacity=".8"/>`,k),
 koni:(renk,k)=>S(`<path d="M-24 21H24V15H15L4 -23H-4L-15 15H-24Z" fill="${renk}"/><path d="M-11 2H11L8 -8H-8Z" fill="${C.cream}"/>`,k),
 yuz:(ag,goz,renk)=>S(`<circle r="23" fill="${renk}"/>${goz>.5?`<circle cx="-8" cy="-6" r="2.6" fill="${C.ink}"/><circle cx="8" cy="-6" r="2.6" fill="${C.ink}"/>`:`<path d="M-12 -6H-5M5 -6H12" fill="none"/>`}<path d="M-11 ${9-ag*5}Q0 ${9+ag*11} 11 ${9-ag*5}" fill="none" stroke-width="3"/>`),
 sise:(renk,k)=>S(`<path d="M-5 -25H5V-17C5 -13 11 -11 11 -4V21C11 24 9 25 7 25H-7C-9 25 -11 24 -11 21V-4C-11 -11 -5 -13 -5 -17Z" fill="${renk}"/><path d="M-6 -28H6V-22H-6Z" fill="${C.red}"/><path d="M-11 3H11V13H-11Z" fill="${C.cream}"/><path d="M-6 -4V-1" stroke="#fff"/>`,k),
 kagit:(renk)=>S(`<path d="M-17 -23H9L18 -14V23H-17Z" fill="${renk}"/><path d="M9 -23V-14H18" fill="none"/><path d="M-10 -8H9M-10 0H11M-10 8H4" fill="none" opacity=".55"/>`),
 burusuk:(renk)=>S(`<path d="M-20 -6L-10 -19L4 -17L15 -20L21 -5L18 10L8 20L-8 18L-19 12Z" fill="${renk}"/><path d="M-10 -19L-4 -4L-20 -6M-4 -4L8 -7L15 -20M8 -7L21 -5M-4 -4L-8 18M8 -7L6 7L18 10M6 7L-8 18" fill="none" opacity=".5"/>`),
 muz:(renk)=>S(`<path d="M-3 -22L4 -23C5 -14 5 -8 4 -3C13 -1 21 6 24 16C15 15 8 12 3 7C3 13 1 19 -3 24C-8 18 -9 12 -7 6C-12 11 -18 13 -25 12C-21 3 -14 -3 -5 -4C-6 -10 -5 -16 -3 -22Z" fill="${renk}"/><path d="M4 -3L3 7M-5 -4L-7 6" fill="none"/>`)
};
const SARI='#F0C93A',KIRMIZI='#C9402F',YESIL='#8DB548',TURUNCU='#E08A2E',MAVI='#4E86AC',MOR='#8A64AE';

/* ===================== Sahneler =====================
   s: gerçek sınıf, f: makinenin gördüğü sayılar (0-1), c: çizim. ad: ekran okuyucu ve açıklama için.
   e: üstünde yazan etiket (yalnız "bozuk" sahnede gerçeğinden farklı) */
const SAHNE={
 /* renk (0 sarı - 1 kırmızı), uzunluk (0 yuvarlak - 1 uzun) */
 meyve:{sinif:['Elma','Limon'],bak:'rengine ve şekline',
  ornek:[
   {s:0,ad:'kırmızı elma',f:[1,.1],c:()=>CIZ.elma(KIRMIZI)},{s:1,ad:'sarı limon',f:[.05,.85],c:()=>CIZ.limon(SARI)},
   {s:0,ad:'koyu kırmızı elma',f:[.95,.15],c:()=>CIZ.elma('#A92E25',.92)},{s:0,ad:'sarı elma',f:[.12,.1],c:()=>CIZ.elma('#EBCB55')},
   {s:1,ad:'küçük limon',f:[.1,.75],c:()=>CIZ.limon('#F4D860',.78)},{s:0,ad:'turuncu elma',f:[.75,.1],c:()=>CIZ.elma('#DB6B35')}],
  sinav:[{s:0,ad:'kırmızı elma',f:[.9,.05],c:()=>CIZ.elma('#C2382B',.84)},{s:0,ad:'yeşilimsi sarı elma',f:[.2,.12],c:()=>CIZ.elma('#C9C850')},{s:1,ad:'limon',f:[.02,.9],c:()=>CIZ.limon('#EFD044')}]},
 /* renk (0 mavi - 1 turuncu), sivrilik */
 parca:{sinif:['Top','Koni'],bak:'rengine ve şekline',
  ornek:[
   {s:0,ad:'turuncu top',f:[1,0],c:()=>CIZ.top(TURUNCU)},{s:1,ad:'mavi koni',f:[0,.75],c:()=>CIZ.koni(MAVI)},
   {s:0,ad:'büyük turuncu top',f:[.95,.05],c:()=>CIZ.top('#D97F22',1.12)},{s:0,ad:'mavi top',f:[.05,0],c:()=>CIZ.top(MAVI)},
   {s:1,ad:'mor koni',f:[.15,.75],c:()=>CIZ.koni(MOR)},{s:1,ad:'turuncu koni',f:[1,.8],c:()=>CIZ.koni(TURUNCU)}],
  sinav:[{s:0,ad:'mavi top',f:[.1,.05],c:()=>CIZ.top('#5C93B8',.86)},{s:1,ad:'turuncu koni',f:[.9,.75],c:()=>CIZ.koni('#E59A45',.9)},{s:0,ad:'turuncu top',f:[.9,0],c:()=>CIZ.top('#E59A45',.9)}]},
 /* ağız (0 üzgün - 1 mutlu), göz (0 kapalı - 1 açık) */
 yuz:{sinif:['Mutlu','Üzgün'],bak:'ağzına ve gözüne',
  ornek:[
   {s:0,ad:'gülen yüz',f:[1,1],c:()=>CIZ.yuz(1,1,SARI)},{s:1,ad:'üzgün yüz',f:[0,1],c:()=>CIZ.yuz(-1,1,'#A9C4D6')},
   {s:0,ad:'gözü kapalı gülen yüz',f:[.95,.1],c:()=>CIZ.yuz(1,0,SARI)},{s:0,e:1,ad:'gülen yüz',f:[.85,.9],c:()=>CIZ.yuz(.8,1,'#F3D568')},
   {s:1,ad:'gözü kapalı üzgün yüz',f:[.05,.1],c:()=>CIZ.yuz(-1,0,'#A9C4D6')},{s:1,ad:'biraz üzgün yüz',f:[.2,.9],c:()=>CIZ.yuz(-.6,1,'#C3D6E2')}],
  sinav:[{s:0,ad:'gülümseyen yüz',f:[.8,.95],c:()=>CIZ.yuz(.65,1,SARI)},{s:1,ad:'üzgün yüz',f:[.08,.95],c:()=>CIZ.yuz(-.85,1,'#A9C4D6')},{s:0,ad:'gülen yüz',f:[.88,.85],c:()=>CIZ.yuz(.85,1,'#F3D568')}]},
 /* boy, buruşukluk, renk */
 atik:{sinif:['Plastik','Kâğıt','Yemek artığı'],bak:'boyuna, rengine ve buruşukluğuna',
  ornek:[
   {s:0,ad:'mavi şişe',f:[.9,0,.6],c:()=>CIZ.sise('#8FC1DC')},{s:1,ad:'düz kâğıt',f:[.55,0,0],c:()=>CIZ.kagit('#FFFFFF')},
   {s:2,ad:'muz kabuğu',f:[.3,.5,.55],c:()=>CIZ.muz(SARI)},{s:1,ad:'buruşuk kâğıt',f:[.1,.9,.05],c:()=>CIZ.burusuk('#FFFFFF')},
   {s:0,ad:'küçük şişe',f:[.75,0,.5],c:()=>CIZ.sise('#A9D3B0',.85)},{s:1,ad:'sarı kâğıt',f:[.55,.05,.2],c:()=>CIZ.kagit('#F7EBC0')}],
  sinav:[{s:1,ad:'buruşuk kâğıt',f:[.15,.8,.15],c:()=>CIZ.burusuk('#F3EFE2')},{s:0,ad:'şişe',f:[.85,.05,.55],c:()=>CIZ.sise('#9CCBE0',.95)},{s:2,ad:'muz kabuğu',f:[.35,.55,.65],c:()=>CIZ.muz('#D9B53A')}]}
};
const etiket=o=>o.e!=null?o.e:o.s;
/* Makinenin kendisi: örnekler (indeks listesi) -> her sınav sorusu için en yakın örnek ve tahmin */
const uzak=(a,b)=>Math.sqrt(a.reduce((t,x,i)=>t+(x-b[i])*(x-b[i]),0));
function ogren(sahne,secili){const Z=SAHNE[sahne];
  return Z.sinav.map(q=>{let en=-1,d=1e9;secili.forEach(i=>{const u=uzak(Z.ornek[i].f,q.f);if(u<d){d=u;en=i}});
    const t=en<0?-1:etiket(Z.ornek[en]);return {en,tahmin:t,ok:t===q.s}})}
const kacSec=ex=>{const n=SAHNE[ex.sahne].ornek.length;return ex.bozuk?n-1:Math.max(2,Math.min(n-1,ex.kac|0||4))};
/* Bir ögret sorusunu çözen bütün seçimler (testler ve ipucu için) */
function cozumler(ex){const n=SAHNE[ex.sahne].ornek.length,k=kacSec(ex),out=[];
  for(let m=0;m<1<<n;m++){const s=[];for(let i=0;i<n;i++)if(m>>i&1)s.push(i);if(s.length===k&&ogren(ex.sahne,s).every(r=>r.ok))out.push(s)}return out}

/* ===================== Stil ===================== */
if(!document.getElementById('og-css')){const st=document.createElement('style');st.id='og-css';st.textContent=`
.og{display:grid;gap:12px;min-width:0}
.og h3{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:0;font:800 .95rem/1.3 var(--body);color:var(--ink)}
.og h3 b{font:800 .95rem/1 var(--body);color:var(--terra-ts)}
.og-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.og-k,.og-s{position:relative;display:grid;justify-items:center;gap:2px;padding:6px 4px 8px;border:2px solid var(--line);border-radius:12px;background:var(--raised);color:var(--ink);font:800 .84rem/1.2 var(--body);min-width:0}
.og-k{border-bottom-width:4px;cursor:pointer;touch-action:manipulation;transition:translate .18s,background-color .18s,border-color .18s}
.og-k svg,.og-s svg{width:min(64px,100%);height:auto;display:block}
.og-k[aria-pressed="true"]{border-color:var(--olive);background:var(--olive-soft);color:var(--olive-ts);translate:0 -2px}
.og-k[aria-pressed="false"]{opacity:.82}
.og-k[aria-pressed="true"]::after{content:"✓";position:absolute;top:4px;right:6px;width:20px;height:20px;border-radius:50%;background:var(--olive);color:var(--on-olive);display:grid;place-items:center;font-size:.75rem}
.og-k:focus-visible{outline:3px solid var(--focus);outline-offset:2px}
.og-k.en{border-color:var(--ember);box-shadow:0 0 0 3px var(--ember);opacity:1}
.og-s span{min-height:1.2em;color:var(--muted)}
.og-s.bak{border-color:var(--ember)}
.og-s.ok{border-color:var(--olive);background:var(--olive-soft)}.og-s.ok span{color:var(--olive-ts)}
.og-s.bad{border-color:var(--garnet);background:var(--garnet-soft)}.og-s.bad span{color:var(--garnet)}
@media(min-width:620px){.og-k svg,.og-s svg{width:76px}}
@media(max-height:560px){.og-g{grid-template-columns:repeat(6,minmax(0,1fr))}.og-t{grid-template-columns:repeat(3,minmax(0,1fr))}.og-k svg,.og-s svg{width:46px}}
@media(prefers-reduced-motion:reduce){.og-k{transition:none}}`;document.head.appendChild(st)}

/* ===================== Alıştırma ===================== */
const az=()=>typeof reduce!=='undefined'&&reduce;
const bekle=ms=>new Promise(r=>setTimeout(r,az()?Math.min(ms,30):ms));
const ses=k=>{try{if(typeof sfx==='object'&&sfx[k])sfx[k]()}catch(e){}};
const DUR=new WeakMap();
EXT.ogret={btn:'Öğret ve sına',hintFirst:true,
 hint(ex){const Z=SAHNE[ex.sahne],s=DUR.get(ex)||[];
  if(ex.bozuk)return 'Her resme ve altındaki yazıya bak. Biri birbirine uymuyor.';
  const eksik=Z.sinif.findIndex((_,k)=>!s.some(i=>Z.ornek[i].s===k));
  if(s.length&&eksik>=0)return `Makineye hiç "${Z.sinif[eksik]}" göstermedin.`;
  return 'Birbirine benzemeyen örnekler seç. Aynısını iki kez göstermek yeni bir şey öğretmez.'},
 build(ex,c){const {el,o}=c,Z=SAHNE[ex.sahne],k=kacSec(ex),n=Z.ornek.length;
  let sec=ex.bozuk?Z.ornek.map((_,i)=>i):[];DUR.set(ex,sec);
  const sira=typeof shuffle==='function'?shuffle(Z.ornek.map((_,i)=>i)):Z.ornek.map((_,i)=>i);
  el.innerHTML=c.qHead(ex,c.top)+`<div class="og"><h3><span>${ex.bozuk?'Örnekler: yanlış olana dokun':'Örnekler: dokun ve seç'}</span><b class="og-n" aria-live="polite"></b></h3>
   <div class="og-g" role="group" aria-label="Örnekler">${sira.map(i=>`<button type="button" class="og-k" data-i="${i}">${Z.ornek[i].c()}<span>${esc(Z.sinif[etiket(Z.ornek[i])])}</span></button>`).join('')}</div>
   <h3><span>Makinenin sınavı</span></h3>
   <div class="og-g og-t" aria-live="polite">${Z.sinav.map((q,i)=>`<div class="og-s" data-q="${i}">${q.c()}<span>?</span></div>`).join('')}</div>
   <div class="og-m" aria-live="polite"></div></div>`;
  const kart=i=>$(`.og-k[data-i="${i}"]`,el);
  const ciz=()=>{$('.og-n',el).textContent=ex.bozuk?(sec.length===n?'1 tane çıkar':'Hazır'):`${sec.length} / ${k}`;
   $$('.og-k',el).forEach(b=>{const i=+b.dataset.i,v=sec.includes(i);b.setAttribute('aria-pressed',String(v));b.setAttribute('aria-label',`${Z.ornek[i].ad}, etiketi ${Z.sinif[etiket(Z.ornek[i])]}`)});DUR.set(ex,sec);c.ch()};
  const dokun=i=>{if(o.done||o.busy)return;
   if(sec.includes(i))sec=sec.filter(x=>x!==i);
   else sec=ex.bozuk||sec.length<k?[...sec,i]:[...sec.slice(1),i];               /* fazlası seçilince en eskisi çıkar */
   if(ex.bozuk&&sec.length<n-1)sec=Z.ornek.map((_,x)=>x).filter(x=>x!==i);       /* tek kart çıkarılabilir */
   ses(sec.includes(i)?'pick':'tap');ciz()};
  el.addEventListener('click',e=>{const b=e.target.closest('.og-k');if(b)dokun(+b.dataset.i)});
  o.key=t=>{const x=+t;if(x>=1&&x<=n)dokun(sira[x-1])};
  o.ready=()=>sec.length===k;
  ciz();
  o.check=async()=>{o.busy=true;o.done=true;const R=ogren(ex.sahne,sec);
   $$('.og-k',el).forEach(b=>b.disabled=true);
   const t0=$('.og-t',el);if(t0.scrollIntoView)t0.scrollIntoView({block:'nearest',behavior:az()?'auto':'smooth'});
   for(let i=0;i<R.length;i++){if(!el.isConnected)break;const s=$(`.og-s[data-q="${i}"]`,el),b=kart(R[i].en);
    s.classList.add('bak');if(b)b.classList.add('en');ses('tick');await bekle(620);
    s.classList.remove('bak');s.classList.add(R[i].ok?'ok':'bad');$('span',s).textContent=Z.sinif[R[i].tahmin]+(R[i].ok?' ✓':' ✗');ses(R[i].ok?'pick':'tap');await bekle(420);if(b)b.classList.remove('en')}
   const y=R.findIndex(r=>!r.ok),ok=y<0;let neden='';
   if(!ok){const q=Z.sinav[y],en=Z.ornek[R[y].en],tek=new Set(sec.map(i=>etiket(Z.ornek[i])));
    neden=ex.bozuk?`Makine bir ${q.ad} gördü ve "${Z.sinif[R[y].tahmin]}" dedi. Ona yanlış etiketli bir örnek öğretmişiz.`
     :tek.size<Z.sinif.length&&!tek.has(q.s)?`Makine hiç "${Z.sinif[q.s]}" görmedi, bu yüzden tanıyamadı.`
     :`Makine bir ${q.ad} gördü. En çok ${en.ad} örneğine benzetti ve "${Z.sinif[R[y].tahmin]}" dedi.`}
   $('.og-m',el).innerHTML=`<div class="xk-say">${typeof anka==='function'?anka(ok?'cheer':'think',70,undefined,'act-enter'):''}<div class="bubble"><b>${ok?'Makine sınavı geçti!':'Makine yanıldı'}</b>${esc(ok?'Senin örneklerinden öğrendi. Yeni gördüğü şeylerin '+Z.bak+' baktı.':neden)}</div></div>`;
   o.busy=false;return {ok,ans:ok?'':neden,tip:ex.tip}}
 }};
Object.defineProperty(EXT.ogret,'_t',{value:{SAHNE,ogren,cozumler,kacSec},enumerable:false});

/* ===================== Ders görselleri ===================== */
const mini=(s,x,y,b)=>s.replace('<svg ',`<svg x="${x}" y="${y}" width="${b}" height="${b}" `);
const beyin=(x,y,yuz)=>`<g transform="translate(${x} ${y})"><path d="M0 -42V-52" stroke="${C.ink}" stroke-width="3"/><circle cy="-55" r="5" fill="${C.ember}" stroke="${C.ink}" stroke-width="2"/><rect x="-42" y="-42" width="84" height="66" rx="16" fill="${C.olive}" stroke="${C.ink}" stroke-width="3"/><circle cx="-16" cy="-16" r="8" fill="${C.gold}" stroke="${C.ink}" stroke-width="2"/><circle cx="16" cy="-16" r="8" fill="${C.gold}" stroke="${C.ink}" stroke-width="2"/><path d="${yuz==='?'?'M-10 9H10':'M-12 4Q0 15 12 4'}" fill="none" stroke="${C.cream}" stroke-width="4" stroke-linecap="round"/></g>`;
const okc=(x1,x2,y)=>`<path class="gflow" d="M${x1} ${y}H${x2}" stroke="${C.ink}" stroke-width="4" stroke-dasharray="6 5"/><path d="M${x2-7} ${y-7}L${x2+2} ${y}L${x2-7} ${y+7}" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
Object.assign(FIG,{
 yzaOgren:`<svg viewBox="0 0 360 150">${mini(CIZ.elma(KIRMIZI),6,8,46)}${mini(CIZ.elma('#EBCB55'),54,8,46)}${mini(CIZ.limon(SARI),6,66,46)}${mini(CIZ.limon('#F4D860',.8),54,66,46)}${gt(54,136,'Örnekler',{s:13})}${okc(108,136,68)}${beyin(188,82)}${gt(188,136,'Makine öğrenir',{s:13})}${okc(240,266,68)}${mini(CIZ.limon('#EFD044'),282,36,60)}${gt(312,116,'"Limon!"',{s:15,c:C.terra})}${gt(312,136,'Tahmin',{s:13})}</svg>`,
 yzaBos:`<svg viewBox="0 0 360 150">${mini(CIZ.elma(KIRMIZI),14,12,52)}${mini(CIZ.elma('#A92E25',.92),62,48,52)}${gt(64,128,'Yalnız elma gördü',{s:12})}${okc(122,146,68)}${beyin(198,82,'?')}${okc(250,272,68)}${mini(CIZ.limon(SARI),286,36,60)}${gt(316,120,'Bu ne?',{s:14,c:C.terra})}</svg>`,
 yzaKor:`<svg viewBox="0 0 360 150">${mini(CIZ.elma(KIRMIZI),14,12,52)}${mini(CIZ.elma('#A92E25',.92),62,48,52)}${gt(64,128,'Yalnız elma gördü',{s:12})}${okc(122,146,68)}${beyin(198,82)}${okc(250,272,68)}${mini(CIZ.limon(SARI),286,30,60)}${gt(316,110,'"Elma!"',{s:15,c:C.red})}${gt(316,130,'Yanıldı',{s:12,c:C.red})}</svg>`,
 yzaEtiket:`<svg viewBox="0 0 360 140">${[[CIZ.yuz(1,1,SARI),'Mutlu',C.olive,20],[CIZ.yuz(-1,1,'#A9C4D6'),'Üzgün',C.olive,140],[CIZ.yuz(.8,1,'#F3D568'),'Üzgün',C.red,260]].map(([s,t,c,x])=>`${mini(s,x+8,8,64)}<rect x="${x}" y="82" width="80" height="26" rx="8" fill="${c}"/>${gt(x+40,100,t,{s:13,c:C.cream})}`).join('')}${gt(300,130,'Etiket yanlış!',{s:12,c:C.red})}${gt(120,130,'Etiketler doğru',{s:12})}</svg>`,
 yzaGuven:`<svg viewBox="0 0 360 150">${mini(CIZ.koni(TURUNCU),20,30,84)}${okc(116,146,72)}${[['Koni',.92,C.olive],['Top',.06,C.steelD],['Kutu',.02,C.steelD]].map(([t,v,c],i)=>`${gt(160,48+i*32,t,{s:13,a:'start'})}<rect x="205" y="${36+i*32}" width="100" height="16" rx="5" fill="${C.sand}"/><rect x="205" y="${36+i*32}" width="${Math.max(3,v*100)}" height="16" rx="5" fill="${c}"/>${gt(312,49+i*32,'%'+Math.round(v*100),{s:13,a:'start'})}`).join('')}${gt(180,142,'Makine ne kadar emin olduğunu da söyler',{s:12,c:'#6B604A'})}</svg>`
});
})();

/* ===================== 9. ÜNİTE: YAPAY ZEKÂYA GİRİŞ ===================== */
const YAZ9={id:'u9',field:'yazilim',ord:5.7,icon:'robot',title:'Yapay Zekâya Giriş',desc:'Makineye örneklerle öğret.',badge:'Makine Öğretmeni',deco:'wow',
 guide:[{h:'Makine örneklerden öğrenir',p:'Bazı işleri kuralla anlatmak zordur. O zaman makineye bol bol örnek gösteririz. Makine örneklere bakıp yeni bir şeyi tahmin eder.'},
        {h:'İyi örnek, iyi sonuç',p:'Örnekler çeşitli ve etiketleri doğru olmalı. Eksik ya da yanlış örnekle öğrenen makine yanılır.'},
        {h:'Tahmin yanlış çıkabilir',p:'Yapay zekâ her zaman haklı değildir. Önemli bilgiyi başka bir yerden de kontrol et ve bir büyüğüne sor.'}],
 gloss:[
  ['Yapay zekâ','Görme, tanıma, konuşma gibi işleri yapabilen bilgisayar programları.'],
  ['Makine öğrenmesi','Programın kuralları tek tek yazmak yerine örneklerden öğrenmesi.'],
  ['Etiket','Bir örneğin ne olduğunu söyleyen isim.','kırmızı elma resmi → "Elma"'],
  ['Eğitim','Makineye etiketli örnekleri gösterip öğretmek.'],
  ['Sınama','Makineyi daha önce görmediği örneklerle denemek.']],
 lessons:[
 {id:'u9l1',title:'Makine nasıl öğrenir?',ex:[
  {t:'tahmin',once:'yzaBos',sonra:'yzaKor',q:'Bu makine yalnız elma gördü. Ona limon gösterirsek ne der?',opts:['"Elma" der','"Limon" der','"Muz" der'],a:0,neden:'Limonu hiç görmedi. Bildiği tek şey elma olduğu için ona elma dedi.',tip:'Makine yalnız gördüğü örnekleri bilir.'},
  {t:'info',fig:'yzaOgren',h:'Örneklerle öğretmek',p:'<b>Yapay zekâ</b> çoğu zaman örneklerden öğrenir.',adim:['Ona örnek gösteririz.','Her örneğin ne olduğunu söyleriz. Buna <b>etiket</b> denir.','Makine yeni bir şey görünce en çok neye benzediğine bakar.']},
  {t:'ogret',q:'Makineye elma ile limonu öğret. 4 örnek seç!',sahne:'meyve',kac:4,tip:'Hem elma hem limon göster. Farklı renkte elmalar da seç.'},
  {t:'mc',q:'Örneğin ne olduğunu söyleyen isme ne denir?',opts:['Etiket','Döngü','Pil'],a:0,tip:'Kavanozun üstündeki etiket gibi: içinde ne olduğunu söyler.'},
  {t:'ayir',q:'Bunu kuralla mı yazarız, örneklerle mi öğretiriz?',kutular:['Kural yeter','Örnek gerekir'],ogeler:[['Saat 8’de zil çal',0],['Fotoğraftaki kediyi bul',1],['İki sayıyı topla',0],['El yazısını oku',1]],tip:'Tek cümleyle anlatabildiğin iş için kural yeter. Kediyi tek cümleyle tarif etmek zordur.'},
  {t:'mc',boss:true,q:'Makineye 100 kedi resmi gösterdik, hiç köpek göstermedik. Köpek görünce büyük olasılıkla ne der?',opts:['Kedi','Köpek','Hiçbiri, kendini kapatır'],a:0,tip:'Bildiği tek hayvan kedi.'}
 ]},
 {id:'u9l2',title:'İyi örnek seç',ex:[
  {t:'info',h:'Çeşit çeşit örnek',p:'Makineye hep aynı şeyi gösterirsek yanlış şeyi öğrenebilir.',adim:['Bütün toplar turuncuysa makine "turuncu olan toptur" sanar.','Mavi top görünce şaşırır.','Farklı renk, boy ve şekilde örnekler gösterelim.']},
  {t:'ogret',q:'Robot, topu koniden ayırsın. 4 örnek seç!',sahne:'parca',kac:4,tip:'Turuncu top da koni de var, mavi top da koni de. Makine renge değil şekle baksın.'},
  {t:'mc',q:'Makine mavi topa "koni" dedi. Öğrenirken neyi görmemiş olabilir?',opts:['Mavi bir top','Büyük bir koni','Turuncu bir top'],a:0,tip:'Mavi olarak yalnız koni gördüyse mavi olan her şeyi koni sanır.'},
  {t:'mc',q:'Köpekleri tanıyan bir makine yapacağız. Hangi resimler daha iyi öğretir?',opts:['Büyük, küçük, siyah ve beyaz köpekler','Aynı köpeğin 50 resmi','Yalnız küçük köpekler'],a:0,tip:'Ne kadar çeşitli örnek, o kadar iyi.'},
  {t:'info',h:'Sınav ayrı olsun',p:'Makineyi, öğrenirken <b>görmediği</b> örneklerle sınarız. Gördüğü örneği sorarsak ezberlemiş olabilir.'},
  {t:'mc',boss:true,q:'Makine öğrendiği 10 resmin 10’unu bildi, 10 yeni resmin 3’ünü bildi. Ne olmuş?',opts:['Öğrenmemiş, ezberlemiş','Çok iyi öğrenmiş','Yeni resimler bozuk'],a:0,tip:'Gerçek öğrenme, yeni resimlerde de bilmektir.'}
 ]},
 {id:'u9l3',title:'Yanlış etiketi bul',ex:[
  {t:'info',fig:'yzaEtiket',h:'Etiket yanlışsa',p:'Makine bize güvenir. Gülen yüze "Üzgün" dersek, o da öyle öğrenir.'},
  {t:'ogret',q:'Bir yüzün etiketi yanlış. Ona dokunup çıkar!',sahne:'yuz',bozuk:true,tip:'Gülen bir yüzün altında "Üzgün" yazıyor.'},
  {t:'hizli',q:'Etiket doğruysa sağa, yanlışsa sola at.',sol:'Yanlış',sag:'Doğru',sure:25,kartlar:[['Limon → meyve',1],['Kedi → araba',0],['Bisiklet → taşıt',1],['Muz → hayvan',0],['Serçe → kuş',1],['Masa → yiyecek',0]],tip:'Kedi araba değildir, muz hayvan değildir, masa yenmez.'},
  {t:'line',plain:true,q:'Makineyi eğitme adımlarında hangisi yanlış yerde?',lines:['Örnekleri topla','Makineyi sına','Örnekleri etiketle','Makineyi eğit'],a:[1],tip:'Sınav en sona gelir. Önce öğretmek gerekir.'},
  {t:'order',lines:true,q:'Doğru sırayla diz.',items:['Örnekleri topla','Her örneği etiketle','Makineyi eğit','Yeni örneklerle sına'],tip:'Topla, etiketle, eğit, sına.'},
  {t:'mc',boss:true,q:'Makine sık yanılıyor. İlk olarak ne yaparsın?',opts:['Örneklere ve etiketlere bakarım','Ekranı büyütürüm','Makineye kızarım'],a:0,tip:'Makine ne gördüyse onu öğrenir. Hata çoğu zaman örneklerdedir.'}
 ]},
 {id:'u9l4',title:'Akıllıca kullan',ex:[
  {t:'info',fig:'yzaGuven',h:'Emin mi, değil mi?',p:'Makine tahmin ederken ne kadar emin olduğunu da hesaplar. %92 çok emin demektir ama yine de <b>yanılabilir</b>.'},
  {t:'kod',dil:'py',q:'Robot yalnız çok eminse topu alsın. Eminlik 60, bu yüzden beklemeli. Sınırı seç.',kod:'eminlik = 60\nif eminlik > {0}:\n    print("Topu al")\nelse:\n    print("Tekrar bak")',sec:[['80','50','10']],hedef:{cikti:['Tekrar bak']},tip:'60 > 80 yanlıştır, bu yüzden robot tekrar bakar.'},
  {t:'mc',q:'Yapay zekâ sana ödevinle ilgili bir bilgi verdi. Ne yaparsın?',opts:['Kitaptan ya da öğretmenimden de kontrol ederim','Hemen yazarım, hep doğrudur','Kimseye söylemem'],a:0,tip:'Yapay zekâ yanlış bilgiyi de çok emin bir şekilde söyleyebilir.'},
  {t:'ayir',q:'Yapay zekâ ile konuşurken hangisini yazabilirsin?',kutular:['Yazabilirim','Yazmam'],ogeler:[['Dinozorlar neden yok oldu?',0],['Ev adresim',1],['Bir hikâye fikri',0],['Şifrem',1],['Okulumun adı ve sınıfım',1]],tip:'Adres, şifre, okul gibi kişisel bilgiler paylaşılmaz.'},
  {t:'match',q:'Eşleştir.',pairs:[['Örnek','Makineye gösterdiğimiz resim'],['Etiket','Resimde ne olduğu'],['Eğitim','Örneklerle öğretmek'],['Sınama','Yeni resimle denemek']]},
  {t:'mc',boss:true,q:'Gördüğün bir video gerçek mi, yapay zekâ ile mi yapılmış? Emin değilsin. En doğrusu ne?',opts:['Paylaşmadan önce bir büyüğümle kontrol ederim','Hemen herkese gönderirim','Her video gerçektir'],a:0,tip:'Yapay zekâ gerçek gibi görünen resim ve video yapabilir.'}
 ]},
 {id:'u9l5',title:'Görev: Ayıran robot',ex:[
  {t:'info',h:'Geri dönüşüm günü',p:'Çark, okul bahçesindeki atıkları ayıracak. Ama plastiği kâğıttan ayırmayı bilmiyor. Ona sen öğreteceksin!'},
  {t:'order',lines:true,q:'Önce planı yap.',items:['Atık resimleri topla','Resimleri etiketle','Çark’ı eğit','Yeni atıklarla sına'],extra:['Resimleri sil'],tip:'Topla, etiketle, eğit, sına.'},
  {t:'ogret',q:'Çark’a üç çeşit atığı öğret. 4 örnek seç!',sahne:'atik',kac:4,tip:'Her çeşitten en az bir örnek göster. Kâğıt buruşuk da olabilir.'},
  {t:'kod',dil:'py',q:'Çark kâğıdı mavi kutuya atsın.',kod:'tahmin = "kâğıt"\nif tahmin == {0}:\n    print("Mavi kutu")\nelse:\n    print("Başka kutu")',sec:[['"kâğıt"','"plastik"','kutu']],hedef:{cikti:['Mavi kutu']},tip:'Tahmin "kâğıt" olunca koşul doğru olmalı.'},
  {t:'type',q:'Çark 10 atığın 8’ini doğru ayırdı. Kaç tanesinde yanıldı?',a:['2','iki'],tip:'10 − 8 = 2.'},
  {t:'mc',boss:true,q:'Çark ıslak kâğıtlarda hep yanılıyor. Onu nasıl geliştirirsin?',opts:['Islak kâğıt örnekleri de gösteririm','Kâğıt atmayı yasaklarım','Aynı örnekleri tekrar gösteririm'],a:0,tip:'Makine neyi bilmiyorsa onun örneği eksiktir.'}
 ]}
],
 kupa:[
  {t:'mc',q:'Makine öğrenmesinde program neyle öğrenir?',opts:['Örneklerle','Pille','Şansla','Uyuyarak'],a:0},
  {t:'mc',q:'Makineyi hangi örneklerle sınarız?',opts:['Daha önce görmediği','Yalnız ezberlediği','Etiketi yanlış','Boş'],a:0,tip:'Yeni örnekte biliyorsa gerçekten öğrenmiştir.'},
  {t:'mc',q:'Makine yalnız kırmızı araba gördü. Hangisinde yanılması daha olasıdır?',opts:['Beyaz araba','Kırmızı araba','Koyu kırmızı araba'],a:0},
  {t:'order',lines:true,q:'Eğitme adımlarını sırala.',items:['Örnek topla','Etiketle','Eğit','Sına']},
  {t:'mc',q:'Hangisini yapay zekâ sohbetine yazmamalısın?',opts:['Ev adresini','En sevdiğin rengi','Bir bilmeceyi','Bir şiir fikrini'],a:0},
  {t:'mc',q:'Yapay zekâ çok emin konuşuyor. Bu ne demek?',opts:['Yine de yanılabilir','Kesin doğrudur','Bozulmuştur'],a:0}
 ]};
