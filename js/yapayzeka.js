/* #BilimKıvılcımı · Yapay Zeka bölümü: "ogret" ve "istem" alıştırmaları, iki ünite.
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
  sinav:[{s:1,ad:'buruşuk kâğıt',f:[.15,.8,.15],c:()=>CIZ.burusuk('#F3EFE2')},{s:0,ad:'şişe',f:[.85,.05,.55],c:()=>CIZ.sise('#9CCBE0',.95)},{s:2,ad:'muz kabuğu',f:[.35,.55,.65],c:()=>CIZ.muz('#D9B53A')}]},
 /* şekil (0 yuvarlak - 1 sivri), karanlık (0 gündüz - 1 gece). Gece şekiller bulanık görünür: gece örneği görmeyen makine yanılır. */
 gece:{sinif:['Top','Koni'],bak:'şekline ve ışığına',
  ornek:[
   {s:0,ad:'gündüz top',f:[0,0],c:()=>CIZ.top(TURUNCU)},{s:1,ad:'gündüz koni',f:[.8,0],c:()=>CIZ.koni(TURUNCU)},
   {s:0,ad:'gece çekilmiş top',f:[.35,1],c:()=>CIZ.top('#4A4A6A')},{s:1,ad:'gece çekilmiş koni',f:[.7,1],c:()=>CIZ.koni('#4A4A6A')},
   {s:0,ad:'büyük gündüz top',f:[.05,.05],c:()=>CIZ.top('#D97F22',1.12)},{s:1,ad:'mavi gündüz koni',f:[.75,.05],c:()=>CIZ.koni(MAVI)}],
  sinav:[{s:0,ad:'gündüz top',f:[.05,0],c:()=>CIZ.top('#E59A45',.9)},{s:0,ad:'gece çekilmiş top',f:[.5,.95],c:()=>CIZ.top('#3F4560',.9)},{s:1,ad:'gece çekilmiş koni',f:[.7,.95],c:()=>CIZ.koni('#3F4560',.9)}]}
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
.og-g[hidden],.og-review[hidden],.og-label[hidden]{display:none}
.og-review{padding:4px 8px;min-height:44px;border:1px solid var(--line);border-radius:10px;background:var(--raised);color:var(--ink);font:700 .84rem/1.2 var(--body);cursor:pointer}
.og-explain{padding:10px 12px;border:2px solid var(--line);border-radius:12px;background:var(--raised);color:var(--ink);font:600 .91rem/1.35 var(--body)}.og-explain b{display:block;margin-bottom:3px;color:var(--olive-ts)}.og-explain.bad b{color:var(--garnet)}.og-explain p{margin:0}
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
.og-s.ok,.og-s.bad{animation:og-sonuc .18s ease-out}@keyframes og-sonuc{50%{transform:scale(1.025)}}
@media(min-width:620px){.og-k svg,.og-s svg{width:76px}}
@media(max-height:560px){.og-g{grid-template-columns:repeat(6,minmax(0,1fr))}.og-t{grid-template-columns:repeat(3,minmax(0,1fr))}.og-k svg,.og-s svg{width:46px}}
@media(prefers-reduced-motion:reduce){.og-k{transition:none}.og-s{animation:none!important}}`;document.head.appendChild(st)}

/* ===================== Alıştırma ===================== */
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
  el.innerHTML=c.qHead(ex,c.top)+`<div class="og"><h3><span class="og-label">${ex.bozuk?'Örnekler: yanlış olana dokun':'Örnekler: dokun ve seç'}</span><button type="button" class="og-review" aria-expanded="false" hidden>Örnekleri göster</button><b class="og-n" aria-live="polite"></b></h3>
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
   // Sonuç ekranında örnek seçimi yer kaplamasın; merak eden aynı örnekleri yeniden görebilir.
   const grid=$('.og-g',el),review=$('.og-review',el);
   grid.hidden=true;$('.og-label',el).hidden=true;review.hidden=false;
   review.onclick=()=>{grid.hidden=!grid.hidden;review.setAttribute('aria-expanded',String(!grid.hidden));review.textContent=grid.hidden?'Örnekleri göster':'Örnekleri gizle'};
   const t0=$('.og-t',el);if(t0.scrollIntoView)t0.scrollIntoView({block:'nearest',behavior:'auto'});
   // Sonucu animasyon bitimini beklemeden göster; her tahmin ilk karede okunur.
   for(let i=0;i<R.length;i++){const s=$(`.og-s[data-q="${i}"]`,el);
    s.classList.add(R[i].ok?'ok':'bad');$('span',s).textContent=Z.sinif[R[i].tahmin]+(R[i].ok?' ✓':' ✗')}
   const y=R.findIndex(r=>!r.ok),ok=y<0;let neden='';
   if(!ok){const q=Z.sinav[y],en=Z.ornek[R[y].en],tek=new Set(sec.map(i=>etiket(Z.ornek[i])));
    neden=ex.bozuk?`Makine bir ${q.ad} gördü ve "${Z.sinif[R[y].tahmin]}" dedi. Ona yanlış etiketli bir örnek öğretmişiz.`
     :tek.size<Z.sinif.length&&!tek.has(q.s)?`Makine hiç "${Z.sinif[q.s]}" görmedi, bu yüzden tanıyamadı.`
     :`Makine bir ${q.ad} gördü. En çok ${en.ad} örneğine benzetti ve "${Z.sinif[R[y].tahmin]}" dedi.`}
   $('.og-m',el).innerHTML=`<div class="og-explain ${ok?'ok':'bad'}"><b>${ok?'Makine sınavı geçti!':'Makine yanıldı'}</b><p>${esc(ok?'Yeni örneklerin '+Z.bak+' baktı ve doğru tanıdı.':neden)}</p></div>`;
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

/* ===================== İSTEM: sohbet robotuna iyi bir istek yaz =====================
   Çocuk mesaj parçalarına dokunup bir istek kurar, Bilge'ye gönderir. Bilge'nin cevapları HAZIR yazılmıştır:
   hiçbir şey internete gitmez, gerçek bir yapay zekâya bağlanmaz.
     {t:'istem', q, parca:[{m:'Uzay hakkında', g:1, yok:'Parça eksikse Bilge ne der'}, {m:'Adım Elif.', y:'Neden yazılmamalı'}], cevap:'Doğru istekte Bilge ne der', tip}
   g:1 gerekli parça (yoksa Bilge "yok" cevabını verir). y: yazılmaması gereken parça (kişisel bilgi, kopya isteği, belirsiz söz). */
(function(){
if(!document.getElementById('ist-css')){const st=document.createElement('style');st.id='ist-css';st.textContent=`
.ist{display:grid;gap:12px;min-width:0}
.ist-chat{display:grid;gap:10px;padding:12px;border:2px solid var(--line);border-radius:16px;background:var(--tessera,var(--raised))}
.ist-m{display:grid;gap:4px;max-width:92%;padding:10px 12px;border-radius:14px;font:600 1rem/1.4 var(--body);color:var(--ink);overflow-wrap:anywhere}
.ist-m b{font:800 .78rem/1 var(--body);letter-spacing:.02em;color:var(--muted)}
.ist-ben{justify-self:end;background:var(--terra-soft);border:2px solid var(--terra);border-bottom-right-radius:4px}
.ist-ben p{margin:0;min-height:1.4em}.ist-ben p.bos{color:var(--muted);font-weight:600;font-style:italic}
.ist-bot{justify-self:start;background:var(--raised);border:2px solid var(--line);border-bottom-left-radius:4px}
.ist-bot p{margin:0;white-space:pre-line}
.ist-bot.ok{border-color:var(--olive);background:var(--olive-soft)}.ist-bot.bad{border-color:var(--garnet);background:var(--garnet-soft)}
.ist-bot .ist-ad{display:flex;align-items:center;gap:6px}.ist-bot .ist-ad .ic{width:16px;height:16px}
.ist-p{display:flex;flex-wrap:wrap;gap:8px}
.ist-p[hidden]{display:none}
.ist-k{min-height:44px;padding:8px 12px;border:2px solid var(--line);border-bottom-width:4px;border-radius:12px;background:var(--raised);color:var(--ink);font:700 .95rem/1.25 var(--body);cursor:pointer;touch-action:manipulation;text-align:left;transition:translate .15s,background-color .15s,border-color .15s}
.ist-k[aria-pressed="true"]{border-color:var(--terra);background:var(--terra-soft);translate:0 -2px}
.ist-k:focus-visible{outline:3px solid var(--focus);outline-offset:2px}
.ist-k:disabled{cursor:default;opacity:.75}
.ist-not{margin:0;font-size:.78rem;color:var(--muted)}
@media(prefers-reduced-motion:reduce){.ist-k{transition:none}}`;document.head.appendChild(st)}
const ses=k=>{try{if(typeof sfx==='object'&&sfx[k])sfx[k]()}catch(e){}};
const DUR=new WeakMap();
/* Seçime göre Bilge'nin cevabı: önce yazılmaması gereken parça, sonra eksik gerekli parça */
function sonuc(ex,sec){const P=ex.parca,s=sec.map(i=>P[i]);
  const y=s.find(p=>p.y);if(y)return {ok:false,cevap:y.y,neden:'Mesajında yazmaman gereken bir parça vardı: "'+y.m+'"'};
  const e=P.find(p=>p.g&&!s.includes(p));if(e)return {ok:false,cevap:e.yok,neden:'Mesajında bir parça eksikti: "'+e.m+'"'};
  return {ok:true,cevap:ex.cevap}}
const cozum=ex=>ex.parca.map((p,i)=>p.g?i:-1).filter(i=>i>=0);
EXT.istem={btn:'Gönder',hintFirst:true,
 hint(ex){const s=(DUR.get(ex)||[]).map(i=>ex.parca[i]);
  if(s.some(p=>p.y))return 'Mesajında Bilge’ye yazmaman gereken bir parça var. Hangisi gereksiz ya da sana özel?';
  const k=ex.parca.filter(p=>p.g&&!s.includes(p)).length;
  if(s.length&&k)return k===1?'Bir parça daha eksik. Konuyu, ne istediğini ve ayrıntıyı düşün.':'Birkaç parça eksik. Konuyu, ne istediğini ve ayrıntıyı düşün.';
  return ex.tip||'Ne istediğini açıkça yaz: konu, istek ve ayrıntı.'},
 build(ex,c){const {el,o}=c,P=ex.parca;let sec=[];DUR.set(ex,sec);
  const sira=typeof shuffle==='function'?shuffle(P.map((_,i)=>i)):P.map((_,i)=>i);
  el.innerHTML=c.qHead(ex,c.top)+`<div class="ist"><div class="ist-chat" aria-live="polite">
    <div class="ist-m ist-ben"><b>Sen</b><p class="ist-yaz bos">Parçalara dokunup mesajını yaz.</p></div></div>
   <div class="ist-p" role="group" aria-label="Mesaj parçaları">${sira.map(i=>`<button type="button" class="ist-k" data-i="${i}" aria-pressed="false">${esc(P[i].m)}</button>`).join('')}</div>
   <p class="ist-not">Bu bir oyun: Bilge’nin cevapları önceden yazıldı, mesajın hiçbir yere gönderilmez.</p></div>`;
  const yaz=$('.ist-yaz',el);
  const ciz=()=>{yaz.textContent=sec.length?sec.map(i=>P[i].m).join(' '):'Parçalara dokunup mesajını yaz.';yaz.classList.toggle('bos',!sec.length);
   $$('.ist-k',el).forEach(b=>b.setAttribute('aria-pressed',String(sec.includes(+b.dataset.i))));DUR.set(ex,sec);c.ch()};
  const dokun=i=>{if(o.done||o.busy)return;sec=sec.includes(i)?sec.filter(x=>x!==i):[...sec,i];ses(sec.includes(i)?'pick':'tap');ciz()};
  el.addEventListener('click',e=>{const b=e.target.closest('.ist-k');if(b)dokun(+b.dataset.i)});
  o.key=t=>{const x=+t;if(x>=1&&x<=P.length)dokun(sira[x-1])};
  o.ready=()=>sec.length>0;
  ciz();
  o.check=async()=>{o.busy=true;o.done=true;$$('.ist-k',el).forEach(b=>b.disabled=true);$('.ist-p',el).hidden=true;
   const R=sonuc(ex,sec),ch=$('.ist-chat',el),m=document.createElement('div');
   m.className='ist-m ist-bot';m.innerHTML=`<b class="ist-ad">${typeof ic==='function'?ic('robot',16):''}Bilge</b><p>…</p>`;ch.appendChild(m);
   // Hazır yanıt yereldir; yazma animasyonu geri bildirimi geciktirmesin.
   $('p',m).textContent=String(R.cevap);
   m.classList.add(R.ok?'ok':'bad');ses(R.ok?'pick':'tap');
   if(m.scrollIntoView)m.scrollIntoView({block:'nearest',behavior:'auto'});
   o.busy=false;return {ok:R.ok,ans:R.ok?'':R.neden,tip:ex.tip}}}
 };
Object.defineProperty(EXT.istem,'_t',{value:{sonuc,cozum},enumerable:false});
})();

/* ===================== YAPAY ZEKA 1. ÜNİTE: YAPAY ZEKÂ NASIL ÖĞRENİR? (kimlik u9, eski Yazılım 9. ünite) ===================== */
const YAZ9={id:'u9',field:'yapayzeka',ord:5.7,icon:'robot',title:'Yapay Zekâ Nasıl Öğrenir?',desc:'Makineye örneklerle öğret.',badge:'Makine Öğretmeni',deco:'wow',
 guide:[{h:'Makine örneklerden öğrenir',p:'Bazı işleri kuralla anlatmak zordur. O zaman makineye çok sayıda örnek gösteririz.'},
        {h:'İyi örnek, iyi sonuç',p:'Bu etiketli modelde örnekler çeşitli, etiketler doğru olmalı. Eksik ya da yanlış örnekler yanılgıya yol açabilir.'},
        {h:'Tahmin yanlış çıkabilir',p:'Makine çok emin olsa bile yanılabilir. Önemli bir şeyi başka yerden de kontrol et.'}],
 gloss:[
  ['Yapay zekâ','Görme, tanıma, konuşma gibi işleri yapabilen bilgisayar programları.'],
  ['Makine öğrenmesi','Programın kuralları tek tek yazmak yerine örneklerden öğrenmesi.'],
  ['Etiket','Bir örneğin ne olduğunu söyleyen isim.','kırmızı elma resmi → "Elma"'],
  ['Eğitim','Makineye etiketli örnekleri gösterip öğretmek.'],
  ['Sınama','Makineyi daha önce görmediği örneklerle denemek.']],
 lessons:[
 {id:'u9l1',title:'Makine nasıl öğrenir?',ex:[
  {t:'tahmin',once:'yzaBos',sonra:'yzaKor',q:'Bu oyun makinesi yalnız elmayı biliyor ve bir ad seçmeli. Limona ne der?',opts:['"Elma" der','"Limon" der','"Bilmiyorum" der'],a:0,neden:'Bu model yalnız öğrendiği etiketleri seçebilir; elmayı seçti.',tip:'Bu oyunda makine yalnız öğretilen etiketlerden birini seçer.'},
  {t:'info',fig:'yzaOgren',h:'Örneklerle öğrenir',p:'<b>Yapay zekâ</b> farklı yollarla öğrenebilir. Bu oyunda örneklere ad veriyoruz; buna <b>etiket</b> denir.'},
  {t:'ogret',q:'Makineye elma ile limonu öğret. Örnekleri seç.',sahne:'meyve',kac:3,tip:'Hem elma hem limon göster. Farklı renkte elmalar da seç.',neden:'Çeşitli örnek gören makine yeni meyveleri de tanır.',
   sv:[{kac:4},{kac:3},{kac:2,tip:'Yalnız iki örnek seçebilirsin. Sınavda sarımsı bir elma da var. Makine onu limondan nasıl ayıracak?'}]},
  {t:'ayir',q:'Bu işi kuralla mı yazarız, örnekle mi öğretiriz?',kutular:['Kural yeter','Örnek gerekir'],ogeler:[['Saat 8’de zil çal',0],['Fotoğraftaki kediyi bul',1],['İki sayıyı topla',0],['El yazısını oku',1]],tip:'Tek cümleyle anlatabildiğin iş için kural yeter. Bir kediyi tek cümleyle tarif edebilir misin?',neden:'Kediyi ya da el yazısını tarif etmek zordur, makine bunları örneklerden öğrenir.',
   sv:[{ogeler:[['Saat 8’de zil çal',0],['Fotoğraftaki kediyi bul',1],['İki sayıyı topla',0]]},{},{ogeler:[['Saat 8’de zil çal',0],['Fotoğraftaki kediyi bul',1],['İki sayıyı topla',0],['El yazısını oku',1],['Kelimeleri alfabeye diz',0],['Sesten kimin konuştuğunu bul',1]]}]},
  {t:'mc',boss:true,q:'Makineye köpeği de tanıtmak için ne yaparsın?',opts:['Köpek resimleri gösterip “Köpek” diye etiketlerim','Daha çok kedi resmi gösteririm','Makineyi kapatıp açarım'],a:0,tip:'Bu etiketli modelde eksik sınıfa uygun örnekler seç.',neden:'Bu etiketli örnekleme oyununda köpek etiketini de öğretirsek model köpekleri ayırmayı öğrenebilir.'}
 ]},
 {id:'u9l2',title:'İyi örnek seç',ex:[
  {t:'ogret',q:'Makine topu koniden ayırsın. Örnekleri seç.',sahne:'parca',kac:3,tip:'Turuncu top da koni de var, mavi top da koni de. Makine renge değil şekle baksın.',neden:'Her renkten top ve koni gören makine şekle bakmayı öğrenir.',
   sv:[{kac:4},{kac:3},{kac:2,tip:'Yalnız iki örnek seçebilirsin. Top ile koni aynı renkte olursa makine onları yalnız şeklinden ayırabilir.'}]},
  {t:'info',h:'Çeşit çeşit örnek',p:'Hep turuncu top gösterirsek makine "turuncu olan toptur" sanar. Bu yüzden farklı renk, boy ve şekilde örnekler seçeriz.'},
  {t:'hizli',q:'Köpek tanıyan makine için bu örnekler iyi mi?',sol:'Kötü',sag:'İyi',sure:30,kartlar:[['Büyük, küçük, siyah, beyaz köpekler',1],['Aynı köpeğin 50 resmi',0],['Yalnız yavru köpekler',0],['Farklı açılardan çekilmiş köpekler',1],['Hepsi aynı bahçede çekilmiş',0],['Gece ve gündüz çekilmiş köpekler',1]],tip:'Makine, gördüğü örnekler kadar çeşitli düşünür.',neden:'Çeşitli örnekler, makinenin her köpeği tanımasını sağlar.',
   sv:[{kartlar:[['Büyük, küçük, siyah, beyaz köpekler',1],['Aynı köpeğin 50 resmi',0],['Farklı açılardan çekilmiş köpekler',1],['Yalnız yavru köpekler',0]]},{},{sure:22}]},
  {t:'info',h:'Sınav ayrı olsun',p:'Makineyi daha önce <b>görmediği</b> resimlerle sınarız. Gördüğü resmi sorarsak ezberlemiş olabilir.'},
  {t:'mc',boss:true,q:'Makine eski 10 resmin hepsini, yeni 10 resmin 3’ünü bildi. Ne olmuş?',opts:['Ezberlemiş, iyi öğrenmemiş','Çok iyi öğrenmiş','Sınav çok kısa olmuş'],a:0,tip:'Gerçek öğrenme, yeni resimlerde de bilmektir.',neden:'Yalnız gördüğü resimleri biliyorsa onları ezberlemiştir.'}
 ]},
 {id:'u9l3',title:'Yanlış etiketi bul',ex:[
  {t:'hizli',q:'Etiket doğruysa sağa, yanlışsa sola at.',sol:'Yanlış',sag:'Doğru',sure:25,kartlar:[['Limon → meyve',1],['Kedi → araba',0],['Bisiklet → taşıt',1],['Muz → hayvan',0],['Serçe → kuş',1],['Masa → yiyecek',0]],tip:'Resmin adı ile etiketi aynı şeyi mi söylüyor?',neden:'Yanlış etiket, makineye yanlış şeyi öğretir.',
   sv:[{kartlar:[['Limon → meyve',1],['Kedi → araba',0],['Serçe → kuş',1],['Masa → yiyecek',0]]},{},{sure:18,kartlar:[['Limon → meyve',1],['Kedi → araba',0],['Bisiklet → taşıt',1],['Muz → hayvan',0],['Serçe → kuş',1],['Masa → yiyecek',0],['Yunus → balık',0],['Havuç → sebze',1]]}]},
  {t:'info',fig:'yzaEtiket',h:'Etiket yanlışsa',p:'Bu örneklerle öğrenen model, yanlış etiket verilirse yanlış ilişkiler öğrenebilir.'},
  {t:'ogret',q:'Bir yüzün etiketi yanlış. Ona dokunup çıkar.',sahne:'yuz',bozuk:true,tip:'Her yüze ve altındaki yazıya bak. Biri birbirine uymuyor.',neden:'Yanlış etiketli örneği çıkarınca makine doğru öğrendi.'},
  {t:'tamir',q:'Makineyi eğitme planında bir adım yanlış. Bul ve onar.',kod:'Örnekleri topla\nEtiketleri sil\nMakineyi eğit\nYeni örnekle sına',hata:1,sec:['Örnekleri etiketle','Örnekleri karıştır','Makineyi kapat'],cikti:['Makine öğrendi'],duz:true,tip:'Makine bir örneğin ne olduğunu nereden bilir?',neden:'Bu oyundaki etiketli öğrenmede örneklerin doğru adlarını vermek gerekir.',
   sv:[{kod:'Örnekleri topla\nEtiketleri sil\nMakineyi eğit'},{},{kod:'Örnekleri topla\nÖrnekleri karıştır\nEtiketleri sil\nMakineyi eğit\nYeni örneklerle sına',hata:2,sec:['Örnekleri etiketle','Örnekleri sil','Makineyi kapat'],tip:'Bu etiketli öğrenme planındaki hangi adım gerekli bilgiyi siler?'}]},
  {t:'mc',boss:true,q:'Makine sık sık yanılıyor. İlk neye bakarsın?',opts:['Örneklere ve etiketlere','Ekranın parlaklığına','İnternetin hızına'],a:0,tip:'Makine ne gördüyse onu öğrenir.',neden:'Hatanın kaynağı çoğu zaman eksik örnek ya da yanlış etikettir.'}
 ]},
 {id:'u9l4',title:'Emin mi, değil mi?',ex:[
  {t:'kod',dil:'py',q:'Robot bu kez topu almasın, tekrar baksın. Hangi sınır bunu sağlar?',kod:'eminlik = 60\nif eminlik > {0}:\n    print("Topu al")\nelse:\n    print("Tekrar bak")',sec:[['80','50','10']],hedef:{cikti:['Tekrar bak']},tip:'if: eğer; else: değilse. Beklemesi için eminlik sınırı geçmemeli.',neden:'Eminlik sınırdan büyük olmadığı için robot tekrar bakar.',
   sv:[{kod:'eminlik = 20\nif eminlik > {0}:\n    print("Topu al")\nelse:\n    print("Tekrar bak")',sec:[['70','10','5']]},{},{kod:'eminlik = 75\nif eminlik > {0}:\n    print("Topu al")\nelse:\n    print("Tekrar bak")',sec:[['90','70','50']]}]},
  {t:'info',fig:'yzaGuven',h:'Ne kadar emin?',p:'Bazı modeller tahminlerine bir eminlik puanı verir. %92 yüksek bir puandır ama doğru cevabın garantisi değildir.'},
  {t:'hizli',q:'Robot sınırı %80 olan bir tahminde topu alır mı?',sol:'Bekler',sag:'Alır',sure:25,kartlar:[['%92',1],['%45',0],['%81',1],['%79',0],['%80',0],['%99',1]],tip:'Sınırın üstünde mi? Tam 80, 80’den büyük değildir.',neden:'Robot yalnız %80’in üstündeki tahminlerde topu alır.',
   sv:[{kartlar:[['%92',1],['%45',0],['%99',1],['%30',0]]},{},{sure:18,kartlar:[['%92',1],['%45',0],['%81',1],['%79',0],['%80',0],['%99',1],['%80,5',1],['%8',0]]}]},
  {t:'iz',q:'Robot bir daha baktı, eminlik 10 arttı. Kodu sen çalıştır.',code:'eminlik = 60\neminlik = eminlik + 10\nif eminlik > 80:\n    print("Topu al")\nelse:\n    print("Tekrar bak")',adim:[{s:0,k:'eminlik',v:'60',oto:1},{s:1,k:'eminlik',v:'70',y:['60','10'],ip:'Kutudaki 60’a 10 ekle.'},{s:2,k:'kosul',v:'yanlış',y:['doğru'],ip:'70, 80’den büyük mü?'},{s:5,k:'ekran',v:'Tekrar bak',y:['Topu al'],ip:'Koşul yanlış olunca else bölümü çalışır.'}]},
  {t:'mc',boss:true,q:'Makine "%95 kedi" dedi. Bu ne demek?',opts:['Yüksek eminlik puanı ama yanılabilir','Kesinlikle kedi','Resmin %95’i kedi'],a:0,tip:'Eminlik, makinenin kendi tahminine ne kadar güvendiğidir.',neden:'Çok emin olmak her zaman haklı olmak demek değildir.'}
 ]},
 {id:'u9l5',title:'Görev: Ayıran robot',gorev:{h:'Geri dönüşüm günü',p:'Çark okul bahçesindeki atıkları ayıracak ama plastiği kâğıttan ayıramıyor. Ona sen öğreteceksin.'},ex:[
  {t:'sira',q:'Önce planı yap. Adımları sırala.',kart:[['kamera','Atık resimlerini topla'],['yazi:Etiket','Resimleri etiketle'],['cip','Çark’ı eğit'],['yazi:Sınav','Yeni atıklarla sına']]},
  {t:'ogret',q:'Çark’a üç çeşit atığı öğret. Örnekleri seç.',sahne:'atik',kac:4,tip:'Her çeşitten en az bir örnek göster. Kâğıt buruşuk da olabilir.',neden:'Her çeşitten örnek gören Çark, yeni atıkları da doğru ayırdı.',
   sv:[{kac:5},{kac:4},{kac:3,tip:'Üç örnek seçebilirsin, üç de çeşit var. Her çeşitten en çok şey öğreten örneği bul.'}]},
  {t:'bagla',q:'Her atığı kendi kutusuna bağla.',cift:[['karton','Karton kutu',null,'Kâğıt kutusu'],['bardak','Plastik bardak',null,'Plastik kutusu'],['yazi:Kabuk','Muz kabuğu',null,'Organik atık kutusu']],tip:'Atığın neyden yapıldığını düşün.',neden:'Doğru kutuya giden atık yeniden kullanılabilir.'},
  {t:'kod',dil:'py',q:'Çark kâğıdı mavi kutuya atsın. Boşluğu doldur.',kod:'tahmin = "kâğıt"\nif tahmin == {0}:\n    print("Mavi kutu")\nelse:\n    print("Başka kutu")',sec:[['"kâğıt"','"plastik"','kutu']],hedef:{cikti:['Mavi kutu']},tip:'== iki yazıyı karşılaştırır. Tahmin kâğıtsa koşul doğru olmalı.',neden:'İki yazı birebir aynı olunca koşul doğru olur.',
   sv:[{sec:[['"kâğıt"','"plastik"']]},{},{sec:[['"kâğıt"','kâğıt','"Kâğıt"']],tip:'Yazılar tırnak içinde ve harf harf aynı olmalı. Büyük harf de fark eder.'}]},
  {t:'mc',boss:true,q:'Çark ıslak kâğıtlarda hep yanılıyor. Onu nasıl geliştirirsin?',opts:['Islak kâğıt örnekleri de gösteririm','Kuru kâğıtları daha çok gösteririm','Çark’ı daha hızlı çalıştırırım'],a:0,tip:'Makine neyi bilmiyorsa onun örneği eksiktir.',neden:'Islak kâğıt örneği gören Çark onu da tanımayı öğrenir.'}
 ]}
],
 kupa:[
  {t:'mc',q:'Makine öğrenmesinde program neyle öğrenir?',opts:['Örneklerle','Rastgele tahminle','Hiç örnek görmeden'],a:0,tip:'Elmayı tanıyan makineye ne göstermiştik?'},
  {t:'ayir',q:'Kural mı yeter, örnek mi gerekir?',kutular:['Kural yeter','Örnek gerekir'],ogeler:[['Alarmı 7’de çal',0],['Sesten kimin konuştuğunu bul',1],['İki sayıyı çarp',0],['Resimdeki kuşu bul',1]],tip:'Tek cümleyle anlatılabiliyor mu?'},
  {t:'mc',q:'Makineyi hangi resimlerle sınarız?',opts:['Daha önce görmediği','Eğitimde gördüğü','Etiketi olmayan'],a:0,tip:'Yeni resimde de biliyorsa gerçekten öğrenmiştir.'},
  {t:'bagla',q:'Her sözcüğü anlamına bağla.',cift:[[null,'Örnek',null,'Makineye gösterilen resim'],[null,'Etiket',null,'Resimdeki şeyin adı'],[null,'Sınama',null,'Yeni resimle deneme']],tip:'Etiket, kavanozun üstündeki yazı gibidir.'},
  {t:'mc',q:'Makine yalnız kırmızı araba gördü. Hangisinde yanılabilir?',opts:['Beyaz araba','Kırmızı araba','Koyu kırmızı araba'],a:0,tip:'Hangisi gördüklerine hiç benzemiyor?'},
  {t:'tamir',q:'Plandaki yanlış adımı bul ve onar.',kod:'Örnekleri topla\nEtiketle\nMakineyi eğit\nEski örneklerle sına',hata:3,sec:['Yeni örneklerle sına','Örnekleri sil','Sınavı atla'],cikti:['Makine sınandı'],duz:true,tip:'Gördüğü resimleri sorarsak ezberlemiş olabilir.'}
 ]};

/* ===================== YAPAY ZEKA 2. ÜNİTE: YAPAY ZEKÂYI KULLAN ===================== */
const YZK2={id:'yzk',field:'yapayzeka',ord:5.75,icon:'bulb',title:'Yapay Zekâyı Kullan',desc:'İyi soru sor, cevabı kontrol et, güvende kal.',badge:'Akıllı Kullanıcı',deco:'happy',
 guide:[{h:'Açık ve net sor',p:'İyi bir istekte konu, ne istediğin ve ayrıntı olur. Açık yazarsan cevap işine yarar.'},
        {h:'Cevabı kontrol et',p:'Sohbet robotu yanlış bilgiyi de emin bir dille yazabilir. Önemli bilgiyi kitaptan ya da öğretmeninden kontrol et.'},
        {h:'Güvende kal, öğrenmek için kullan',p:'Adresini, okulunu, şifreni yazma. Ödevini ona yazdırma, anlamadığını sor.'}],
 gloss:[
  ['Sohbet robotu','Yazdığın mesaja cevap yazan yapay zekâ programı.'],
  ['İstek','Yapay zekâya yazdığın mesaj. İyi bir istekte konu, istek ve ayrıntı olur.','"Kediler hakkında 3 kısa bilgi ver."'],
  ['Kişisel bilgi','Seni tanıtan bilgiler: tam adın, adresin, okulun, telefonun, şifren.'],
  ['Kaynak','Bir bilginin geldiği yer: kitap, ansiklopedi, öğretmen.']],
 lessons:[
 {id:'yzk1',title:'Sohbet robotu',ex:[
  {t:'istem',q:'Bilge’den kediler hakkında bir bilmece iste.',parca:[
    {m:'Kediler hakkında',g:1,yok:'Tabii, bilmece sorabilirim. Ama ne hakkında olsun? Bana bir konu söyle.'},
    {m:'bana bir bilmece sor.',g:1,yok:'Kediler günde 12 ile 16 saat uyur. Bıyıklarıyla dar yerlerin genişliğini ölçer. Başka ne öğrenmek istersin?'},
    {m:'Adım Elif Yılmaz.',y:'Bilmece için tam adını yazmana gerek yok. Adın soyadın kişisel bilgidir, yazmamak daha güvenli.'}],
   cevap:'Dört ayağım var, mırlarım,\nFare görünce hemen koşarım.\nBen kimim?',tip:'Bilge’ye konuyu ve ne istediğini söylemelisin.',neden:'Konuyu ve isteği yazınca Bilge tam istediğini yaptı.',
   sv:[{parca:[{m:'Kediler hakkında',g:1,yok:'Tabii, bilmece sorabilirim. Ama ne hakkında olsun? Bana bir konu söyle.'},{m:'bana bir bilmece sor.',g:1,yok:'Kediler günde 12 ile 16 saat uyur. Bıyıklarıyla dar yerlerin genişliğini ölçer. Başka ne öğrenmek istersin?'},{m:'Bir şeyler yap.',y:'"Bir şeyler" çok belirsiz. Ne istediğini açıkça yazınca seni daha iyi anlarım.'}]},{},
       {parca:[{m:'Kediler hakkında',g:1,yok:'Tabii, bilmece sorabilirim. Ama ne hakkında olsun? Bana bir konu söyle.'},{m:'bana bir bilmece sor.',g:1,yok:'Kediler günde 12 ile 16 saat uyur. Bıyıklarıyla dar yerlerin genişliğini ölçer. Başka ne öğrenmek istersin?'},{m:'Adım Elif Yılmaz.',y:'Bilmece için tam adını yazmana gerek yok. Adın soyadın kişisel bilgidir, yazmamak daha güvenli.'},{m:'Okulum Cumhuriyet İlkokulu.',y:'Bilmece için okulunun adını yazmana gerek yok. Okul adı kişisel bilgidir, yazmamak daha güvenli.'}]}]},
  {t:'info',h:'Sohbet robotu',p:'Sohbet robotu, yazdığın mesaja cevap yazan bir yapay zekâdır. Çok sayıda yazıdan öğrenmiştir ama <b>düşünen bir insan değildir</b>.'},
  {t:'hizli',q:'Sohbet robotu bunu yapabilir mi?',sol:'Yapamaz',sag:'Yapabilir',sure:30,kartlar:[['Hikâye fikri vermek',1],['Bir konuyu basitçe anlatmak',1],['Her zaman doğruyu bilmek',0],['Yazdığın metindeki hataları göstermek',1],['Senin gibi hissetmek',0],['Senin yerine düşünmek',0]],tip:'Yazıyla yapılabilen işleri düşün.',neden:'Sohbet robotu yazıyla yardım eder ama her şeyi bilmez ve hissetmez.',
   sv:[{kartlar:[['Hikâye fikri vermek',1],['Her zaman doğruyu bilmek',0],['Bir konuyu basitçe anlatmak',1],['Senin gibi hissetmek',0]]},{},{sure:22}]},
  {t:'istem',q:'Bilge’den dinozorlar hakkında kısa bilgi iste.',parca:[
    {m:'Dinozorlar hakkında',g:1,yok:'Bilgi verebilirim ama hangi konuda? Hayvanlar, uzay, yemekler... Bir konu seç.'},
    {m:'bana 3 kısa bilgi ver.',g:1,yok:'Dinozorlar çok ilginç canlılardı! Ne öğrenmek istersin: nerede yaşadıklarını mı, ne yediklerini mi, neden yok olduklarını mı?'},
    {m:'Telefonum 0532 123 45 67.',y:'Telefon numaranı yazmana hiç gerek yok. Numaran kişisel bilgidir, kimseyle paylaşma.'},
    {m:'Okulum Atatürk İlkokulu.',y:'Okulunun adını yazmana gerek yok. Okul adı kişisel bilgidir, kimseyle paylaşma.'}],
   cevap:'1. Dinozorlar milyonlarca yıl önce yaşadı.\n2. Bazıları ot, bazıları et yiyordu.\n3. Bugünkü kuşlar, dinozorların soyundan gelir.',tip:'Konu ve istek tamam mı? Gereksiz bir şey ekledin mi?',neden:'Kısa ve açık istek, kısa ve işe yarar bir cevap getirdi.',
   sv:[{parca:[{m:'Dinozorlar hakkında',g:1,yok:'Bilgi verebilirim ama hangi konuda? Hayvanlar, uzay, yemekler... Bir konu seç.'},{m:'bana 3 kısa bilgi ver.',g:1,yok:'Dinozorlar çok ilginç canlılardı! Ne öğrenmek istersin: nerede yaşadıklarını mı, ne yediklerini mi, neden yok olduklarını mı?'},{m:'Telefonum 0532 123 45 67.',y:'Telefon numaranı yazmana hiç gerek yok. Numaran kişisel bilgidir, kimseyle paylaşma.'}]},{},{}]},
  {t:'mc',boss:true,q:'Sohbet robotu bir bilgiyi çok emin yazdı. Bu, bilginin doğru olduğunu gösterir mi?',opts:['Hayır, emin yazsa da yanılabilir','Evet, emin yazıyorsa doğrudur','Evet, çünkü çok şey okumuş'],a:0,tip:'Robot ne kadar emin görünürse görünsün yanılabilir mi?',neden:'Sohbet robotu yanlış bilgiyi de emin bir dille yazabilir.'}
 ]},
 {id:'yzk2',title:'Açık ve net sor',ex:[
  {t:'istem',q:'Bilge’den 4 satırlık bir uzay şiiri iste.',parca:[
    {m:'Uzay hakkında',g:1,yok:'Şiir yazmayı severim! Ne hakkında olsun? Deniz, okul, uzay...'},
    {m:'bir şiir yaz,',g:1,yok:'Uzay çok büyüktür. İçinde milyarlarca yıldız ve gezegen vardır. Güneş de bir yıldızdır. Ne öğrenmek istersin?'},
    {m:'4 satır olsun.',g:1,yok:'Gece olunca yıldızlar yanar,\nAy dede gülüp bize bakar.\nRoketime binip uçarım,\nUzayda yeni dostlar bulurum.\nGezegenler sırayla döner,\nKuyruklu yıldız gelir geçer...\n(Şiir uzadıkça uzadı. Kaç satır istediğini söylemedin.)'},
    {m:'bir şeyler yap,',y:'"Bir şeyler" çok belirsiz. Ne istediğini açıkça yazınca seni daha iyi anlarım.'}],
   cevap:'Gece olunca yıldızlar yanar,\nAy dede gülüp bize bakar.\nRoketime binip uçarım,\nUzayda yeni dostlar bulurum.',tip:'İyi bir istekte konu, ne istediğin ve ayrıntı olur.',neden:'Konu, istek ve ayrıntı birlikte olunca Bilge tam istediğini yazdı.',
   sv:[{parca:[{m:'Uzay hakkında',g:1,yok:'Şiir yazmayı severim! Ne hakkında olsun? Deniz, okul, uzay...'},{m:'bir şiir yaz.',g:1,yok:'Uzay çok büyüktür. İçinde milyarlarca yıldız ve gezegen vardır. Güneş de bir yıldızdır. Ne öğrenmek istersin?'},{m:'bir şeyler yap.',y:'"Bir şeyler" çok belirsiz. Ne istediğini açıkça yazınca seni daha iyi anlarım.'}],cevap:'Gece olunca yıldızlar yanar,\nAy dede gülüp bize bakar.\nRoketime binip uçarım,\nUzayda yeni dostlar bulurum.',q:'Bilge’den bir uzay şiiri iste.'},{},{}]},
  {t:'info',h:'İyi bir istek',p:'İyi bir istekte <b>konu</b>, <b>ne istediğin</b> ve <b>ayrıntı</b> olur. Ne kadar açık yazarsan cevap o kadar işine yarar.'},
  {t:'hizli',q:'Bu istek açık mı, belirsiz mi?',sol:'Belirsiz',sag:'Açık',sure:30,kartlar:[['Bir şey anlat',0],['Kuşlar neden uçar? Kısaca anlat.',1],['Ödev',0],['Kedime 3 isim öner',1],['Şunu yap',0],['Kesirleri pizza örneğiyle anlat',1]],tip:'Okuyan biri ne istediğini hemen anlar mı?',neden:'Açık istekte konu ve ne istendiği bellidir.',
   sv:[{kartlar:[['Bir şey anlat',0],['Kedime 3 isim öner',1],['Ödev',0],['Kuşlar neden uçar? Kısaca anlat.',1]]},{},{sure:22,kartlar:[['Bir şey anlat',0],['Kuşlar neden uçar? Kısaca anlat.',1],['Ödev',0],['Kedime 3 isim öner',1],['Şunu yap',0],['Kesirleri pizza örneğiyle anlat',1],['Güzel bir şey yaz',0],['Mevsimleri 3 cümleyle anlat',1]]}]},
  {t:'tamir',q:'Bu istekte bir satır belirsiz. Bul ve onar.',kod:'Konu: Hatay yemekleri\nİstek: bir şeyler yaz\nAyrıntı: 3 madde olsun',hata:1,sec:['İstek: en ünlü yemekleri listele','İstek: güzel bir şey yap','İstek: hepsini yaz'],cikti:['1. Künefe','2. Oruk','3. Humus'],duz:true,tip:'Hangi satır ne istediğini söylemiyor?',neden:'"Yemekleri listele" ne istediğini açıkça söyler.',
   sv:[{kod:'Konu: Hatay yemekleri\nİstek: bir şeyler yaz'},{},{kod:'Konu: Hatay yemekleri\nİstek: bir şeyler yaz\nAyrıntı: 3 madde olsun\nBiçim: kısa yaz',tip:'Dört satırdan hangisi Bilge’ye hiçbir şey söylemiyor?'}]},
  {t:'istem',boss:true,q:'Bilge’den kesirleri anlamana yardım etmesini iste.',parca:[
    {m:'Bana kesirleri',g:1,yok:'Yardım ederim! Ama hangi konuyu anlatayım? Kesirler mi, çarpım tablosu mu?'},
    {m:'pizza örneğiyle',g:1,yok:'Kesir, bir bütünün eşit parçalarını gösteren sayıdır. Üstteki sayıya pay, alttakine payda denir. (Örnek istemedin, bu yüzden aklında pek canlanmadı, değil mi?)'},
    {m:'basitçe anlat.',g:1,yok:'Kesirler, a ve b tam sayı ve b sıfırdan farklı olmak üzere a/b biçiminde yazılan rasyonel sayılardır. Pizza dilimleri buna örnektir.'},
    {m:'Adım Ali, 5-B’deyim.',y:'Kesirleri anlatmam için adını ve sınıfını bilmem gerekmiyor. Bunlar kişisel bilgidir, yazmasan daha iyi.'},
    {m:'Çok hızlı yaz.',y:'Hızlı ya da yavaş, cevabı aynı sürede yazarım. Bu parça isteğe bir şey katmıyor.'}],
   cevap:'Bir pizzayı 4 eşit dilime böldüğünü düşün. 1 dilim yersen pizzanın 1/4’ünü yemiş olursun. Alttaki sayı bütün dilimler, üstteki sayı yediğin dilimler.',tip:'Konu, nasıl anlatılacağı ve ne kadar basit olacağı yazılı mı?',neden:'Örnek isteyince Bilge kesirleri gözünde canlanacak şekilde anlattı.',
   sv:[{parca:[{m:'Bana kesirleri',g:1,yok:'Yardım ederim! Ama hangi konuyu anlatayım? Kesirler mi, çarpım tablosu mu?'},{m:'pizza örneğiyle anlat.',g:1,yok:'Kesir, bir bütünün eşit parçalarını gösteren sayıdır. Üstteki sayıya pay, alttakine payda denir.'},{m:'Adım Ali, 5-B’deyim.',y:'Kesirleri anlatmam için adını ve sınıfını bilmem gerekmiyor. Bunlar kişisel bilgidir, yazmasan daha iyi.'}]},{},{}]}
 ]},
 {id:'yzk3',title:'Cevabı kontrol et',ex:[
  {t:'hizli',q:'Bilge bunları yazdı. Hangisi doğru, hangisi yanlış?',sol:'Yanlış',sag:'Doğru',sure:30,kartlar:[['Örümceğin 8 bacağı vardır.',1],['Güneş, Dünya’nın çevresinde döner.',0],['Bir haftada 7 gün vardır.',1],['Türkiye’nin başkenti İstanbul’dur.',0],['Su deniz kenarında 100 °C’de kaynar.',1],['Balina bir balıktır.',0]],tip:'Bildiğin bir şeyle karşılaştır. Emin değilsen kitaba bakarsın.',neden:'Sohbet robotu doğru ve yanlış bilgiyi aynı emin dille yazabilir.',
   sv:[{kartlar:[['Örümceğin 8 bacağı vardır.',1],['Türkiye’nin başkenti İstanbul’dur.',0],['Bir haftada 7 gün vardır.',1],['Güneş, Dünya’nın çevresinde döner.',0]]},{},{sure:22,kartlar:[['Örümceğin 8 bacağı vardır.',1],['Güneş, Dünya’nın çevresinde döner.',0],['Bir haftada 7 gün vardır.',1],['Türkiye’nin başkenti İstanbul’dur.',0],['Su 100 °C’de kaynar.',1],['Balina bir balıktır.',0],['Yarasa bir memelidir.',1],['Ay kendi ışığını üretir.',0]]}]},
  {t:'info',h:'Yapay zekâ yanılabilir',p:'Sohbet robotu bazen yanlış bilgiyi çok emin bir dille yazar. Önemli bir bilgiyi <b>kitaptan ya da öğretmeninden</b> kontrol et.'},
  {t:'bagla',q:'Her bilgiyi kontrol edebileceğin yere bağla.',cift:[[null,'Bir kelimenin anlamı',null,'Sözlük'],[null,'Yarın yağmur yağacak mı?',null,'Hava durumu'],[null,'Fen dersindeki bir konu',null,'Ders kitabı']],tip:'Bu bilgi en çok nerede yazar?',neden:'Her bilginin en güvenilir olduğu bir kaynak vardır.',
   sv:[{},{},{cift:[[null,'Bir kelimenin anlamı',null,'Sözlük'],[null,'Yarın yağmur yağacak mı?',null,'Hava durumu'],[null,'Fen dersindeki bir konu',null,'Ders kitabı'],[null,'Bir ilacın nasıl kullanılacağı',null,'Doktor ya da eczacı']]}]},
  {t:'tamir',q:'Bilge’nin cevabında bir satır yanlış. Bul ve düzelt.',kod:'Ay, Dünya’nın uydusudur.\nAy kendi ışığını üretir.\nAy’a ilk kez 1969’da insan indi.',hata:1,sec:['Ay, Güneş’in ışığını yansıtır.','Ay’ın ışığı yıldızlardan gelir.','Ay geceleri ateş gibi yanar.'],cikti:['Cevap düzeldi'],duz:true,tip:'Ay geceleri neden parlak görünür?',neden:'Ay ışık üretmez, Güneş’ten gelen ışığı yansıtır.',
   sv:[{kod:'Ay, Dünya’nın uydusudur.\nAy kendi ışığını üretir.'},{},{kod:'Ay, Dünya’nın uydusudur.\nAy kendi ışığını üretir.\nAy’a ilk kez 1969’da insan indi.\nAy’da hava yoktur.',tip:'Dört satırı tek tek düşün. Ay geceleri neden parlak görünür?'}]},
  {t:'mc',boss:true,q:'Bilge ödevin için bir tarih yazdı. Kitabında başka bir tarih var. Ne yaparsın?',opts:['Öğretmenime sorup doğrusunu bulurum','Bilge’ninkini yazarım, o daha yeni','İkisini de yazarım'],a:0,tip:'İki kaynak farklı söylüyorsa hangisine güvenirsin?',neden:'Ders kitabı ve öğretmen, sohbet robotundan daha güvenilir kaynaklardır.'}
 ]},
 {id:'yzk4',title:'Güvende kal',ex:[
  {t:'istem',q:'Bilge’den doğum günü partin için oyun fikri iste.',parca:[
    {m:'Doğum günü partim için',g:1,yok:'Oyun fikri verebilirim! Ama ne için? Teneffüs, araba yolculuğu, parti...'},
    {m:'3 oyun fikri ver.',g:1,yok:'Doğum günün kutlu olsun! Partin harika geçsin. Sana nasıl yardım edebilirim?'},
    {m:'Ev adresim Cumhuriyet Mahallesi 12.',y:'Adresini yazmana gerek yok. Ev adresi kişisel bilgidir, internette kimseyle paylaşılmaz.'},
    {m:'Annemin telefonu 0555 000 00 00.',y:'Telefon numarası kişisel bilgidir. Ne seninkini ne de ailenden birininkini yaz.'}],
   cevap:'1. Sandalye kapmaca\n2. Hazine avı\n3. Balon patlatma yarışı',tip:'Oyun fikri için hangi bilgiler gerçekten gerekli?',neden:'Kişisel bilgi yazmadan da istediğin cevabı aldın.',
   sv:[{parca:[{m:'Doğum günü partim için',g:1,yok:'Oyun fikri verebilirim! Ama ne için? Teneffüs, araba yolculuğu, parti...'},{m:'3 oyun fikri ver.',g:1,yok:'Doğum günün kutlu olsun! Partin harika geçsin. Sana nasıl yardım edebilirim?'},{m:'Ev adresim Cumhuriyet Mahallesi 12.',y:'Adresini yazmana gerek yok. Ev adresi kişisel bilgidir, internette kimseyle paylaşılmaz.'}]},{},
       {parca:[{m:'Doğum günü partim için',g:1,yok:'Oyun fikri verebilirim! Ama ne için? Teneffüs, araba yolculuğu, parti...'},{m:'3 oyun fikri ver.',g:1,yok:'Doğum günün kutlu olsun! Partin harika geçsin. Sana nasıl yardım edebilirim?'},{m:'Ev adresim Cumhuriyet Mahallesi 12.',y:'Adresini yazmana gerek yok. Ev adresi kişisel bilgidir, internette kimseyle paylaşılmaz.'},{m:'Annemin telefonu 0555 000 00 00.',y:'Telefon numarası kişisel bilgidir. Ne seninkini ne de ailenden birininkini yaz.'},{m:'Partim cumartesi saat 3’te.',y:'Partinin gününü ve saatini yazmana gerek yok. Nerede ve ne zaman olacağın sana özel bir bilgidir.'}]}]},
  {t:'info',h:'Kişisel bilgi senindir',p:'Tam adın, adresin, okulun, telefonun ve şifren <b>kişisel bilgidir</b>. Bunları sohbet robotuna yazmayız.'},
  {t:'ayir',q:'Sohbet robotuna bunu yazar mısın?',kutular:['Yazarım','Yazmam'],ogeler:[['Dinozorlar neden yok oldu?',0],['Ev adresim',1],['Bir hikâye fikri',0],['Şifrem',1],['Okulumun adı ve sınıfım',1],['En sevdiğim renk',0]],tip:'Seni bulmaya ya da hesabına girmeye yarayan bilgi kişiseldir.',neden:'Adres, şifre ve okul gibi bilgiler seni korumak için gizli kalır.',
   sv:[{ogeler:[['Dinozorlar neden yok oldu?',0],['Ev adresim',1],['Bir hikâye fikri',0],['Şifrem',1]]},{},{ogeler:[['Dinozorlar neden yok oldu?',0],['Ev adresim',1],['Bir hikâye fikri',0],['Şifrem',1],['Okulumun adı ve sınıfım',1],['En sevdiğim renk',0],['Bir matematik sorusu',0],['Yüzümün fotoğrafı',1]]}]},
  {t:'sec',q:'Bir uygulama bunlardan birini istedi. Hangisini asla vermezsin?',kart:[['kitap','Kitap önerisi'],['yazi:****','Şifren'],['cicek','Çiçek resmi']],a:1,tip:'Hangisini bilen biri senin hesabına girebilir?',neden:'Şifreni yalnız sen ve ailen bilmelisin.',
   sv:[{},{q:'Sohbette bunlardan biri istendi. Hangisini yazmazsın?',kart:[['yazi:Mavi','En sevdiğin renk'],['yazi:Ev','Ev adresin'],['kitap','Sevdiğin kitap']],a:1},{q:'Bunlardan hangisi kişisel bilgidir?',kart:[['yazi:Uzay','Merak ettiğin konu'],['yazi:Okul','Okulunun adı'],['yazi:7×8','Bir çarpma sorusu']],a:1}]},
  {t:'mc',boss:true,q:'Bir uygulama "Fotoğrafını yükle, seni çizgi film yapayım" diyor. Ne yaparsın?',opts:['Önce ailemden izin alırım','Hemen yüklerim, nasılsa eğlenceli','Arkadaşımın fotoğrafını yüklerim'],a:0,tip:'Yüzün de kişisel bilgidir.',neden:'Bir fotoğraf internete bir kez gidince geri almak çok zordur.'}
 ]},
 {id:'yzk5',title:'Görev: Ödev arkadaşı',gorev:{h:'Ödev arkadaşı',p:'Elif’in fen ödevi var: Bitkiler nasıl beslenir? Bilge’yi kopya için değil, öğrenmek için kullanmasına yardım et.'},ex:[
  {t:'hizli',q:'Bu istek öğrenmek için mi, kopya için mi?',sol:'Kopya',sag:'Öğrenmek',sure:30,kartlar:[['Ödevimi baştan sona yaz',0],['Fotosentezi basitçe anlat',1],['Yazdığım paragraftaki hatayı göster',1],['Cevapları ver, ben kopyalarım',0],['Bana 3 soru sor, ben cevaplayayım',1],['Benim yazmışım gibi bir ödev yaz',0]],tip:'İşi kim yapıyor, sen mi Bilge mi?',neden:'Öğrenen, işi kendisi yapan ve anlamadığını soran kişidir.',
   sv:[{kartlar:[['Ödevimi baştan sona yaz',0],['Fotosentezi basitçe anlat',1],['Cevapları ver, ben kopyalarım',0],['Bana 3 soru sor, ben cevaplayayım',1]]},{},{sure:22}]},
  {t:'istem',q:'Bilge’den fotosentezi anlamak için yardım iste.',parca:[
    {m:'Fotosentezi',g:1,yok:'Sana yardım ederim! Hangi konuyu anlatayım?'},
    {m:'bir çocuğa anlatır gibi',g:1,yok:'Fotosentez, klorofil içeren hücrelerde ışık enerjisinin kimyasal enerjiye dönüştürüldüğü ve glikoz sentezlendiği süreçtir.'},
    {m:'kısaca anlat.',g:1,yok:'Bitkiler güneş ışığını yakalar... Bir de köklerin yapısı var... Yaprakların içinde küçük yeşil parçalar bulunur... (Cevap çok uzadı. Kısa istediğini yazmadın.)'},
    {m:'Ödevimi de sen yaz.',y:'Ödevini senin yerine yazarsam sen öğrenemezsin. Önce sen yaz, ben okuyup yardım edeyim.'}],
   cevap:'Bitkiler yapraklarıyla güneş ışığını yakalar. Kökleriyle su, havadan da karbondioksit alır. Bunlardan kendi besinini yapar ve havaya oksijen verir.',tip:'Konu, nasıl anlatılacağı ve uzunluk yazılı mı? Kopya isteği var mı?',neden:'Anlamak için istediğin cevap, ödevini kendin yazmana yardım eder.',
   sv:[{parca:[{m:'Fotosentezi',g:1,yok:'Sana yardım ederim! Hangi konuyu anlatayım?'},{m:'bir çocuğa anlatır gibi anlat.',g:1,yok:'Fotosentez, klorofil içeren hücrelerde ışık enerjisinin kimyasal enerjiye dönüştürüldüğü ve glikoz sentezlendiği süreçtir.'},{m:'Ödevimi de sen yaz.',y:'Ödevini senin yerine yazarsam sen öğrenemezsin. Önce sen yaz, ben okuyup yardım edeyim.'}]},{},{}]},
  {t:'sira',q:'Elif ödevini hangi sırayla yapmalı?',kart:[['kitap','Konuyu kitaptan oku'],['yazi:Soru','Anlamadığını Bilge’ye sor'],['yazi:Yaz','Kendi cümlelerinle yaz']]},
  {t:'tamir',q:'Elif’in isteğindeki bir satır kopya istiyor. Bul ve onar.',kod:'Konu: Bitkilerin beslenmesi\nİstek: Ödevimi sen yaz\nAyrıntı: 5. sınıfa uygun olsun',hata:1,sec:['İstek: Yazdığımı oku, eksiğimi söyle','İstek: Ödevi daha uzun yaz','İstek: Cevapları gizlice ver'],cikti:['Eksiğin: Oksijeni yazmamışsın.'],duz:true,tip:'Hangi istekte Elif işi kendisi yapıyor?',neden:'Eksiğini öğrenen Elif ödevini kendisi tamamlar.'},
  {t:'istem',boss:true,q:'Bilge’den ödevini kontrol etmesini iste.',parca:[
    {m:'Fen ödevimdeki paragrafı',g:1,yok:'Kontrol edebilirim! Ama neyi kontrol edeyim? Bana yazını gönder.'},
    {m:'okuyup hatalarımı söyle.',g:1,yok:'Paragrafını aldım. Ne yapmamı istersin: kısaltayım mı, hatalarını mı göstereyim?'},
    {m:'Okul numaram 1234.',y:'Okul numaran kişisel bilgidir. Ödevi kontrol etmem için gerekmiyor.'},
    {m:'Baştan sen yaz.',y:'Ödevi baştan ben yazarsam sen öğrenemezsin. Sen yaz, ben hatalarını göstereyim.'}],
   cevap:'Paragrafın güzel! İki yere bakmanı öneririm: Bitkiler suyu yapraktan değil, kökten alır. Bir de oksijenin nereye gittiğini yazmamışsın.',tip:'Bilge ne yapsın, sen ne yapacaksın? Gereksiz ya da kişisel bir parça var mı?',neden:'Hatalarını öğrenip kendin düzeltince hem ödevin hem bilgin senin olur.',
   sv:[{parca:[{m:'Fen ödevimdeki paragrafı',g:1,yok:'Kontrol edebilirim! Ama neyi kontrol edeyim? Bana yazını gönder.'},{m:'okuyup hatalarımı söyle.',g:1,yok:'Paragrafını aldım. Ne yapmamı istersin: kısaltayım mı, hatalarını mı göstereyim?'},{m:'Baştan sen yaz.',y:'Ödevi baştan ben yazarsam sen öğrenemezsin. Sen yaz, ben hatalarını göstereyim.'}]},{},{}]}
 ]}
],
 kupa:[
  {t:'mc',q:'Sohbet robotu cevaplarını nasıl yazar?',opts:['Okuduğu çok sayıda yazıdan öğrendiklerine göre','Bizim gibi düşünüp hissederek','İçinde gizlenen bir insan yazar'],a:0,tip:'Makine örneklerden öğrenir, sohbet robotu da öyle.'},
  {t:'ayir',q:'Sohbet robotuna bunu yazar mısın?',kutular:['Yazarım','Yazmam'],ogeler:[['Bir bilmece',0],['Şifrem',1],['Uzay hakkında bir soru',0],['Ev adresim',1]],tip:'Seni bulmaya ya da hesabına girmeye yarayan bilgi kişiseldir.'},
  {t:'mc',q:'Sohbet robotu önemli bir bilgiyi çok emin yazdı. Ne yaparsın?',opts:['Kitaptan ya da öğretmenimden kontrol ederim','Emin yazdığı için doğrudur','Hemen arkadaşlarıma gönderirim'],a:0,tip:'Emin görünmek, doğru olmak demek mi?'},
  {t:'tamir',q:'Bu istekte bir satır belirsiz. Bul ve onar.',kod:'Konu: Deniz canlıları\nİstek: bir şey yaz\nAyrıntı: kısa olsun',hata:1,sec:['İstek: 3 deniz canlısını anlat','İstek: güzel olsun','İstek: hepsini yaz'],cikti:['1. Yunus 2. Ahtapot 3. Deniz yıldızı'],duz:true,tip:'Hangi satır ne istediğini söylemiyor?'},
  {t:'mc',q:'Hangisi yapay zekâyı öğrenmek için kullanmaktır?',opts:['Anlamadığım konuyu basitçe anlatmasını istemek','Ödevimi baştan sona yazdırmak','Sınav cevaplarını sormak'],a:0,tip:'İşi kim yapıyor, sen mi robot mu?'},
  {t:'bagla',q:'Her bilgiyi kontrol edebileceğin yere bağla.',cift:[[null,'Kelimenin anlamı',null,'Sözlük'],[null,'Yarınki hava',null,'Hava durumu'],[null,'Fen konusu',null,'Ders kitabı']],tip:'Bu bilgi en çok nerede yazar?'}
 ]};

/* ===================== YAPAY ZEKA 3. ÜNİTE: YAPAY ZEKÂ VE BİZ ===================== */
const YZU3={id:'yzu',field:'yapayzeka',ord:5.76,icon:'eye',title:'Yapay Zekâ ve Biz',desc:'Gerçeği ayırt et, adil ve dürüst kullan.',badge:'Bilinçli Kâşif',deco:'wow',
 guide:[{h:'Gerçek mi, yapay mı?',p:'Yapay zekâ gerçek gibi görünen resim ve video yapabilir. Şaşırtıcı bir şeyi paylaşmadan önce kaynağına bak.'},
        {h:'Adil makine',p:'Makine yalnız bir çeşit örnek görürse ötekilerde yanılır. Örneklerde herkes olmalı.'},
        {h:'Emek senin',p:'Yapay zekâdan fikir alabilirsin, ama işi sen yaparsın. Yardım aldıysan söylemek dürüstlüktür.'}],
 gloss:[
  ['Sahte görüntü','Yapay zekâyla yapılmış, gerçek gibi görünen resim ya da video.'],
  ['Adil','Herkese eşit davranan. Adil bir makine, içinde herkesin olduğu örneklerle öğrenir.'],
  ['Emek','Bir işi yapmak için harcanan çaba.']],
 lessons:[
 {id:'yzu1',title:'Gerçek mi, yapay mı?',ex:[
  {t:'ayir',q:'Hangileri yapay zekâ resmi için ipucu olabilir?',kutular:['İpucu olabilir','İpucu değil'],ogeler:[['Nesne yarıda kaybolmuş',0],['Yazılar anlamsız harflerden',0],['Nesneler birbirine karışmış',0],['Fotoğraf renkli',1],['Kişi gülümsüyor',1],['Fotoğraf yatay çekilmiş',1]],tip:'Görüntüdeki hatalar ipucu olabilir ama tek başına kanıt değildir.',neden:'Bu tür görüntü hataları ipucu olabilir, kanıt değildir. Kaynağı ayrıca kontrol et.',
   sv:[{ogeler:[['Nesne yarıda kaybolmuş',0],['Fotoğraf renkli',1],['Yazılar anlamsız harflerden',0],['Kişi gülümsüyor',1]]},{},{ogeler:[['Nesne yarıda kaybolmuş',0],['Yazılar anlamsız harflerden',0],['Nesneler birbirine karışmış',0],['Fotoğraf renkli',1],['Kişi gülümsüyor',1],['Fotoğraf yatay çekilmiş',1],['Desenler tutarsız tekrarlanmış',0],['Arkada ağaçlar var',1]]}]},
  {t:'info',h:'Yapay zekâ resim de yapar',p:'Yapay zekâ gerçek gibi görünen resim, ses ve video yapabilir. Çok şaşırtıcı bir şey görürsen paylaşmadan önce <b>kaynağına bak</b>.'},
  {t:'tamir',q:'Şaşırtıcı bir video gördün. Plandaki yanlış adımı bul ve onar.',kod:'Videoyu dikkatle izle\nHemen herkese gönder\nKimin paylaştığına bak',hata:1,sec:['Emin olana kadar bekle','Daha çok gruba gönder','Yalnız ailene gönder'],cikti:['Yanlış bilgi yayılmadı'],duz:true,tip:'Bir şey gerçek olmayabilirse ne zaman paylaşmalısın?',neden:'Emin olmadan paylaşılan sahte bir video çok hızlı yayılır.',
   sv:[{kod:'Videoyu dikkatle izle\nHemen herkese gönder'},{},{kod:'Videoyu dikkatle izle\nHemen herkese gönder\nKimin paylaştığına bak\nBir büyüğüne sor',tip:'Dört adımdan hangisi diğerlerinin işini boşa çıkarır?'}]},
  {t:'istem',q:'Bilge’ye bir resmin gerçek olup olmadığını nasıl anlayacağını sor.',parca:[
    {m:'Bir fotoğrafın yapay zekâyla',g:1,yok:'Neyin yapay zekâyla yapıldığını soruyorsun? Bir resim mi, bir ses mi, bir yazı mı?'},
    {m:'yapılıp yapılmadığını nasıl anlarım?',g:1,yok:'Evet, yapay zekâ fotoğraf yapabilir. Başka ne merak ediyorsun?'},
    {m:'Fotoğraftaki arkadaşımın adı Can Demir.',y:'Arkadaşının adı soyadı onun kişisel bilgisidir. Bu soru için gerekmiyor.'}],
   cevap:'Görüntüdeki hatalar ipucu olabilir, kanıt değildir. Fotoğrafı kimin, nerede paylaştığına bak. Emin değilsen bir büyüğüne sor.',tip:'Ne hakkında soruyorsun, ne öğrenmek istiyorsun? Başkasının bilgisi gerekli mi?',neden:'Açık bir soru sorunca Bilge işine yarayan ipuçları verdi.',
   sv:[{},{},{parca:[{m:'Bir fotoğrafın yapay zekâyla',g:1,yok:'Neyin yapay zekâyla yapıldığını soruyorsun? Bir resim mi, bir ses mi, bir yazı mı?'},{m:'yapılıp yapılmadığını nasıl anlarım?',g:1,yok:'Evet, yapay zekâ fotoğraf yapabilir. Başka ne merak ediyorsun?'},{m:'Fotoğraftaki arkadaşımın adı Can Demir.',y:'Arkadaşının adı soyadı onun kişisel bilgisidir. Bu soru için gerekmiyor.'},{m:'Telefon numaram da şu.',y:'Telefon numaran kişisel bilgidir. Bu soru için gerekmiyor.'}]}]},
  {t:'mc',boss:true,q:'Arkadaşın, öğretmeninizin yapay zekâyla değiştirilmiş komik bir resmini gönderdi. Ne yaparsın?',opts:['Paylaşmam, incitici olabileceğini söylerim','Gruba gönderirim, nasılsa şaka','Ben de bir tane yapıp gönderirim'],a:0,tip:'Resimdeki kişi bunu görse ne hisseder?',neden:'Birinin görüntüsünü izinsiz değiştirip paylaşmak onu incitebilir.'}
 ]},
 {id:'yzu2',title:'Adil makine',ex:[
  {t:'ogret',q:'Robot topu koniden ayırsın, gece de. Örnekleri seç.',sahne:'gece',kac:4,tip:'Robot gece de çalışacak. Gece çekilmiş örnekler de göster.',neden:'Gündüz ve gece örneği gören makine iki durumda da doğru tanıdı.',
   sv:[{kac:5},{kac:4},{kac:3,tip:'Yalnız üç örnek seçebilirsin. Gece renkler kararır, şekiller zor seçilir. Makine en çok neyi görmeli?'}]},
  {t:'info',h:'Adil makine',p:'Makine yalnız bir çeşit örnek görürse ötekilerde daha çok yanılır. Adil olması için örnekler <b>herkesi ve her durumu</b> içermeli.'},
  {t:'hizli',q:'Bu örnekler makineye adil öğretir mi?',sol:'Eksik',sag:'Adil',sure:30,kartlar:[['Yalnız yetişkin sesleri',0],['Çocuk ve yetişkin sesleri',1],['Yalnız açık tenli yüzler',0],['Farklı yaş ve tende yüzler',1],['Yalnız tek bir şehrin konuşması',0],['Farklı şehirlerden konuşmalar',1]],tip:'Herkes bu örneklerde kendine benzeyen birini bulabilir mi?',neden:'Çeşitli örneklerle öğrenen makine herkese daha iyi hizmet eder.',
   sv:[{kartlar:[['Yalnız yetişkin sesleri',0],['Çocuk ve yetişkin sesleri',1],['Yalnız açık tenli yüzler',0],['Farklı yaş ve tende yüzler',1]]},{},{sure:22}]},
  {t:'bagla',q:'Her eksik örneği sonucuna bağla.',cift:[[null,'Yalnız büyük köpekler gördü',null,'Yavru köpeği tanımaz'],[null,'Yalnız gündüz resmi gördü',null,'Gece yanılır'],[null,'Yalnız yetişkin sesi duydu',null,'Çocuğu anlamaz']],tip:'Makine neyi hiç görmedi ya da duymadı?',neden:'Makine, örneklerinde olmayan şeyde yanılır.'},
  {t:'mc',boss:true,q:'Bir ses asistanı Hatay şivesiyle konuşanları iyi anlamıyor. Neden olabilir?',opts:['Öğrenirken bu şiveyle yeterince konuşma duymamış','Asistan Türkçeyi hiç bilmiyor','Telefonun sesi çok kısık'],a:0,tip:'Makine neyi duymadıysa onu öğrenemez.',neden:'Her şive doğru bir konuşmadır. Eksik olan, makinenin örnekleridir.'}
 ]},
 {id:'yzu3',title:'Fikir arkadaşı',ex:[
  {t:'istem',q:'Bilge’den kısa hikâyen için 3 fikir iste.',parca:[
    {m:'Kısa bir hikâye için',g:1,yok:'Fikir verebilirim! Ama ne için? Bir resim, bir oyun, bir hikâye...'},
    {m:'bana 3 fikir ver.',g:1,yok:'Kısa bir hikâye mi? Nasıl yardım edeyim: fikir mi, başlık mı, yazım kontrolü mü?'},
    {m:'Hikâyeyi de sen yaz, ödev diye vereyim.',y:'Hikâyeyi ben yazarsam o senin emeğin olmaz. Ben fikir vereyim, sen yaz.'},
    {m:'Adım Zeynep Kaya.',y:'Fikir vermem için tam adını bilmem gerekmiyor. Ad soyad kişisel bilgidir.'}],
   cevap:'1. Sahibini arayan kayıp bir robot köpek\n2. Bulutların üstünde bir okul\n3. Konuşan yaşlı bir zeytin ağacı',tip:'Ne için ve ne istediğini yazdın mı? İşi kim yapacak?',neden:'Fikirleri Bilge verdi, hikâyeyi sen yazacaksın. İşte doğru yardım bu.',
   sv:[{parca:[{m:'Kısa bir hikâye için',g:1,yok:'Fikir verebilirim! Ama ne için? Bir resim, bir oyun, bir hikâye...'},{m:'bana 3 fikir ver.',g:1,yok:'Kısa bir hikâye mi? Nasıl yardım edeyim: fikir mi, başlık mı, yazım kontrolü mü?'},{m:'Adım Zeynep Kaya.',y:'Fikir vermem için tam adını bilmem gerekmiyor. Ad soyad kişisel bilgidir.'}]},{},{}]},
  {t:'info',h:'Emek senin',p:'Yapay zekâ sana fikir verebilir, ama <b>işi sen yaparsın</b>. Yardım aldıysan bunu söylemek dürüstlüktür.'},
  {t:'hizli',q:'Bu davranış dürüst mü?',sol:'Dürüst değil',sag:'Dürüst',sure:30,kartlar:[['Yapay zekânın şiirini benim diye göndermek',0],['Fikir aldım, şiiri kendim yazdım',1],['Yardım aldığımı öğretmenime söylemek',1],['Arkadaşımın ödevini değiştirip benim demek',0],['Hatalarımı bulmasını istemek',1],['Yapay zekânın resmini ben çizdim demek',0]],tip:'İşi kim yaptı, söylenen doğru mu?',neden:'Dürüst olmak, kendi emeğini ve aldığın yardımı doğru söylemektir.',
   sv:[{kartlar:[['Yapay zekânın şiirini benim diye göndermek',0],['Fikir aldım, şiiri kendim yazdım',1],['Yardım aldığımı öğretmenime söylemek',1],['Yapay zekânın resmini ben çizdim demek',0]]},{},{sure:22}]},
  {t:'evet',q:'Bu istek fikir almak mı?',kart:[['kitap','Kitabım için başlık önerileri',true],['yazi:Ödev','Ödevin tamamını yazdırmak',false],['cicek','Resmim için renk önerileri',true],['yazi:Sınav','Sınav cevaplarını istemek',false]],tip:'Fikirden sonra işi sen mi yapıyorsun?',neden:'Fikir almak sana yol gösterir, işi senin yerine yapmaz.'},
  {t:'istem',boss:true,q:'Bilge’den deniz resmin için renk önerisi iste.',parca:[
    {m:'Deniz resmim için',g:1,yok:'Renk önerebilirim! Ama ne için? Bir oda, bir kıyafet, bir resim...'},
    {m:'hangi renkleri kullanabileceğimi öner.',g:1,yok:'Deniz genelde mavidir. Başka ne sormak istersin?'},
    {m:'Resmi sen yap, ben imzalarım.',y:'Resmi ben yapıp sen imzalarsan o resim senin olmaz. Ben fikir vereyim, sen çiz.'}],
   cevap:'Gökyüzü için açık mavi, deniz için lacivert ve turkuaz, köpükler için beyaz kullanabilirsin. Güneş batıyorsa turuncu ve pembe ekle.',tip:'Ne için ve ne istediğini yazdın mı? İşi kim yapacak?',neden:'Renkleri Bilge önerdi, resmi sen çizeceksin. Emek senin.',
   sv:[{parca:[{m:'Deniz resmim için',g:1,yok:'Renk önerebilirim! Ama ne için? Bir oda, bir kıyafet, bir resim...'},{m:'hangi renkleri kullanabileceğimi öner.',g:1,yok:'Deniz genelde mavidir. Başka ne sormak istersin?'},{m:'Resmi sen yap, ben imzalarım.',y:'Resmi ben yapıp sen imzalarsan o resim senin olmaz. Ben fikir vereyim, sen çiz.'}]},{},{}]}
 ]},
 {id:'yzu4',title:'Robotun gözü',ex:[
  {t:'kod',dil:'py',q:'Kamera koni gördü. Robot yalnız topu alsın. Boşluğu doldur.',kod:'gorulen = "koni"\nif gorulen == {0}:\n    print("Topu al")\nelse:\n    print("Aramaya devam")',sec:[['"top"','"koni"','gorulen']],hedef:{cikti:['Aramaya devam']},tip:'== iki yazıyı karşılaştırır. Robot hangi nesneyi görünce almalı?',neden:'"koni", "top" ile aynı olmadığı için robot aramaya devam eder.',
   sv:[{sec:[['"top"','"koni"']]},{},{q:'Kamera top gördü. Robot topu alsın. Boşluğu doldur.',kod:'gorulen = "top"\nif gorulen == {0}:\n    print("Topu al")\nelse:\n    print("Aramaya devam")',sec:[['"top"','"koni"','top']],hedef:{cikti:['Topu al']},tip:'Yazılar tırnak içinde olmalı. Tırnaksız top bir yazı değildir.',neden:'"top" ile "top" aynı olduğu için koşul doğru olur.'}]},
  {t:'info',h:'Robotun gözü',p:'Robotlar kamerayla gördüğünü yapay zekâyla tanıyabilir. Kamera görür, yapay zekâ ne olduğunu tahmin eder, kod karar verir.'},
  {t:'yerlestir',q:'Pili takılı robotu topu tanıyıp alacak şekilde tamamla.',zemin:'robot',yuva:{sensor:'Topu görür',beyin:'Ne olduğunu tahmin eder',kol:'Topu alır'},parca:[['kamera','Kamera','sensor'],['cip','Yapay zekâ çipi','beyin'],['kol','Tutucu kol','kol']],fazla:[['pil','Pil']],tip:'Görmek, tanımak ve almak üç ayrı iştir.',neden:'Kamera görür, çip tanır, kol alır.'},
  {t:'iz',q:'while, koşul doğru kaldıkça tekrarlar. Robot yaklaştıkça emin oluyor, kodu çalıştır.',code:'eminlik = 50\nwhile eminlik < 80:\n    eminlik = eminlik + 20\nprint(eminlik)',
   adim:[{s:0,k:'eminlik',v:'50',oto:1},{s:1,k:'kosul',v:'doğru',y:['yanlış'],ip:'50, 80’den küçük mü?'},{s:2,k:'eminlik',v:'70',y:['50','20'],ip:'Kutudaki 50’ye 20 ekle.'},{s:1,k:'kosul',v:'doğru',y:['yanlış'],ip:'70, 80’den küçük mü?'},{s:2,k:'eminlik',v:'90',y:['70','80'],ip:'Kutudaki 70’e 20 ekle.'},{s:1,k:'kosul',v:'yanlış',y:['doğru'],ip:'90, 80’den küçük mü?'},{s:3,k:'ekran',v:'90',y:['80','eminlik'],ip:'print kutudaki sayıyı yazar.'}],
   sv:[{code:'eminlik = 60\nwhile eminlik < 80:\n    eminlik = eminlik + 20\nprint(eminlik)',adim:[{s:0,k:'eminlik',v:'60',oto:1},{s:1,k:'kosul',v:'doğru',y:['yanlış'],ip:'60, 80’den küçük mü?'},{s:2,k:'eminlik',v:'80',y:['60','20'],ip:'Kutudaki 60’a 20 ekle.'},{s:1,k:'kosul',v:'yanlış',y:['doğru'],ip:'Tam 80, 80’den küçük mü?'},{s:3,k:'ekran',v:'80',y:['60','eminlik'],ip:'print kutudaki sayıyı yazar.'}]},{},
       {code:'eminlik = 40\nwhile eminlik < 80:\n    eminlik = eminlik + 20\nprint(eminlik)',adim:[{s:0,k:'eminlik',v:'40',oto:1},{s:1,k:'kosul',v:'doğru',y:['yanlış'],ip:'40, 80’den küçük mü?'},{s:2,k:'eminlik',v:'60',y:['40','20'],ip:'Kutudaki 40’a 20 ekle.'},{s:1,k:'kosul',v:'doğru',y:['yanlış'],ip:'60, 80’den küçük mü?'},{s:2,k:'eminlik',v:'80',y:['60','100'],ip:'Kutudaki 60’a 20 ekle.'},{s:1,k:'kosul',v:'yanlış',y:['doğru'],ip:'Tam 80, 80’den küçük mü?'},{s:3,k:'ekran',v:'80',y:['100','eminlik'],ip:'print kutudaki sayıyı yazar.'}]}]},
  {t:'mc',boss:true,q:'Robotun kamerası karanlık salonda topu tanıyamıyor. En iyi çözüm ne?',opts:['Karanlıkta çekilmiş top resimleriyle de eğitmek','Gündüz çekilmiş top resimlerinden daha çok göstermek','Robotun kodunu baştan yazmak'],a:0,tip:'Makine hangi örneği hiç görmedi?',neden:'Karanlık örnekleri de gören makine o ışıkta da tanımayı öğrenir.'}
 ]},
 {id:'yzu5',title:'Görev: Sınıf gazetesi',gorev:{h:'Sınıf gazetesi',p:'Sınıfınız bir gazete çıkaracak. Sen yapay zekâ köşesini hazırlıyorsun. Bilge’yi akıllıca kullan.'},ex:[
  {t:'istem',q:'Bilge’den gazete için 3 başlık önerisi iste.',parca:[
    {m:'Sınıf gazetemiz için',g:1,yok:'Başlık önerebilirim! Ama ne için? Bir hikâye, bir şarkı, bir gazete...'},
    {m:'3 başlık öner.',g:1,yok:'Gazeteler haberleri yazıp okurlara ulaştırır. İlk gazeteler yüzlerce yıl önce çıktı. Başka ne öğrenmek istersin?'},
    {m:'Sınıf listemizi ekliyorum.',y:'Arkadaşlarının adları onların kişisel bilgisidir. Başlık için gerekmiyor.'}],
   cevap:'1. Kıvılcım Haber\n2. Sınıfın Sesi\n3. Meraklı Kalemler',tip:'Ne için ve ne istediğini yazdın mı? Başkalarının bilgisi gerekli mi?',neden:'Kişisel bilgi vermeden de güzel başlıklar aldın.',
   sv:[{},{},{parca:[{m:'Sınıf gazetemiz için',g:1,yok:'Başlık önerebilirim! Ama ne için? Bir hikâye, bir şarkı, bir gazete...'},{m:'3 başlık öner.',g:1,yok:'Gazeteler haberleri yazıp okurlara ulaştırır. İlk gazeteler yüzlerce yıl önce çıktı. Başka ne öğrenmek istersin?'},{m:'Sınıf listemizi ekliyorum.',y:'Arkadaşlarının adları onların kişisel bilgisidir. Başlık için gerekmiyor.'},{m:'Öğretmenimizin telefonu da şu.',y:'Öğretmeninin telefon numarası da kişisel bilgidir. Kimseyle paylaşma.'}]}]},
  {t:'hizli',q:'Bilge bunları yazdı. Gazeteye koymadan önce kontrol et.',sol:'Yanlış',sag:'Doğru',sure:30,kartlar:[['Ay’a ilk insan 1969’da indi.',1],['Örümcekler böcektir.',0],['Hatay, Akdeniz kıyısındadır.',1],['Güneş bir gezegendir.',0],['Işık sesten hızlıdır.',1],['Yarasalar kördür.',0]],tip:'Bildiğinle karşılaştır, emin değilsen kitaba bakarsın.',neden:'Bilge doğru ve yanlış bilgiyi aynı emin dille yazabilir.',
   sv:[{kartlar:[['Ay’a ilk insan 1969’da indi.',1],['Güneş bir gezegendir.',0],['Hatay, Akdeniz kıyısındadır.',1],['Örümcekler böcektir.',0]]},{},{sure:22,kartlar:[['Ay’a ilk insan 1969’da indi.',1],['Örümcekler böcektir.',0],['Hatay, Akdeniz kıyısındadır.',1],['Güneş bir gezegendir.',0],['Işık sesten hızlıdır.',1],['Yarasalar kördür.',0],['Penguenler uçamaz.',1],['Balinalar balıktır.',0]]}]},
  {t:'sec',q:'Gazeteye hangi fotoğrafı koyabilirsin?',kart:[['cicek','Okul bahçesindeki çiçekler'],['yazi:Yüz','Arkadaşının izinsiz yüz fotoğrafı'],['yazi:Kapı','Evinin kapı numarası']],a:0,tip:'Hangisi kimsenin özel bilgisini göstermez?',neden:'Birinin yüzünü ya da evini izinsiz paylaşmak onun özel hayatına girer.'},
  {t:'tamir',q:'Köşeyi sen yazdın, fikirleri Bilge verdi. İmza satırını onar.',kod:'Başlık: Yapay Zekâ Köşesi\nYazan: Ben, tek başıma\nKaynak: Ders kitabı',hata:1,sec:['Yazan: Ben yazdım, Bilge fikir verdi','Yazan: Bilge','Yazan: İnternet'],cikti:['Dürüst bir köşe'],duz:true,tip:'Yazıyı kim yazdı, yardımı kim verdi?',neden:'Kendi emeğini ve aldığın yardımı doğru yazmak dürüstlüktür.'},
  {t:'mc',boss:true,q:'Yapay zekâ köşesinin son cümlesi hangisi olmalı?',opts:['Yapay zekâ yardımcıdır, kontrol etmek bize düşer.','Yapay zekâ her zaman haklıdır.','Yapay zekâ ödevlerimizi yapar.'],a:0,tip:'Bu ünitede öğrendiklerini düşün.',neden:'Yapay zekâ işimizi kolaylaştırır, ama düşünmek ve kontrol etmek bize düşer.'}
 ]}
],
 kupa:[
  {t:'mc',q:'Yapay zekâ neler yapabilir?',opts:['Gerçek gibi görünen resim yapabilir','Her zaman doğruyu söyler','İnsanlar gibi hisseder'],a:0,tip:'Bu ünitedeki şaşırtıcı videoyu hatırla.'},
  {t:'ayir',q:'Bu örnekler çeşitli mi, eksik mi?',kutular:['Çeşitli','Eksik'],ogeler:[['Farklı yaşlardan sesler',0],['Yalnız tek bir şehrin konuşması',1],['Farklı tenlerden yüzler',0],['Yalnız gündüz resimleri',1]],tip:'Herkes ve her durum bu örneklerde var mı?'},
  {t:'mc',q:'Yapay zekâdan fikir aldın, şiiri kendin yazdın. Ne yaparsın?',opts:['Yardım aldığımı söylerim','Söylemem, nasılsa fark edilmez','Şiiri Bilge yazdı derim'],a:0,tip:'Dürüst olmak neyi söylemektir?'},
  {t:'bagla',q:'Robotta her parçayı işine bağla.',cift:[[null,'Kamera',null,'Görür'],[null,'Yapay zekâ',null,'Ne olduğunu tahmin eder'],[null,'Kod',null,'Karar verir']],tip:'Görmek, tanımak ve karar vermek ayrı işlerdir.'},
  {t:'mc',q:'Bir resimde elde altı parmak var. Bu ne olabilir?',opts:['Yapay zekâyla yapılmış olabilir','Kesinlikle gerçek bir fotoğraf','Fotoğraf çok yakından çekilmiş'],a:0,tip:'Gerçek dünyada olmayan bir şey görünce ne düşünürsün?'},
  {t:'tamir',q:'Plandaki yanlış adımı bul ve onar.',kod:'Videoyu izle\nHemen paylaş\nKimin paylaştığına bak',hata:1,sec:['Emin olana kadar bekle','Daha çok kişiye gönder','Yalnız en yakın arkadaşına gönder'],cikti:['Yanlış bilgi yayılmadı'],duz:true,tip:'Emin olmadan paylaşmak doğru mu?'}
 ]};
