/* #BilimKıvılcımı · İleri ünitelerin oyun türleri ve ders yazma işlevleri. Anlatım: docs/oyunlu-ders-rehberi.md
   iz        Bilgisayar sensin: kod satır satır ilerler, her adımda ne olacağını öğrenci seçer.
   tamir     Hatalı satırı bul, doğru onarımı tak.
   yerlestir Parçayı görevinin yazdığı yuvaya sürükle.  bagla  İki parçayı kabloyla bağla.
   egitim.js'ten SONRA, ders-*.js'ten ÖNCE yüklenir. */
'use strict';
const TUR_SND=k=>iaSnd(k);
const kodSatir=s=>s===''?'&nbsp;':hl(s);

/* ---------- BİLGİSAYAR SENSİN ---------- */
EXT.iz={btn:'Kontrol et',hintFirst:true,
 hint(ex){return ex.tip||'Satırı oku. Kutuda şimdi ne var? İşlemi onunla yap.'},
 build(ex,c){const {el,o}=c,L0=ex.code.split('\n'),kut=[...new Set(ex.adim.filter(a=>a.k!=='ekran'&&a.k!=='kosul').map(a=>a.k))],ek=ex.adim.some(a=>a.k==='ekran');
  let n=0,miss=0,ord=[],busy=true;const V={},E=[];
  el.innerHTML=c.qHead(Object.assign({},ex,{code:null}),c.top)+`<div class="iz"><div class="iz-kod">${L0.map((s,i)=>`<div class="izs" data-s="${i}"><i>${i+1}</i><code>${kodSatir(s)}</code></div>`).join('')}</div>
   <div class="iz-mem">${kut.map(k=>`<div class="izb" data-k="${esc(k)}"><b>${esc(k)}</b><span>·</span></div>`).join('')}${ek?'<div class="ize"><b>ekran</b><span></span></div>':''}</div>
   <p class="iz-q" role="status" aria-live="polite"></p><div class="iz-op"></div></div>`;
  const Q=$('.iz-q',el),P=$('.iz-op',el);
  const opts=a=>a.k==='kosul'?['doğru','yanlış']:iaKaris(1+(a.y||[]).length).map(i=>i?a.y[i-1]:a.v);
  const uygula=a=>{if(a.k==='ekran'){E.push(a.v);const s=$('.ize span',el);s.innerHTML=E.map(x=>`<em>${esc(x)}</em>`).join('')}
   else if(a.k!=='kosul'){V[a.k]=a.v;const b=$$('.izb',el).find(b=>b.dataset.k===a.k);$('span',b).textContent=a.v;b.classList.remove('vur');void b.offsetWidth;b.classList.add('vur')}};
  const satir=s=>$$('.izs',el).forEach(x=>x.classList.toggle('on',+x.dataset.s===s));
  const adim=async()=>{busy=true;if(n>=ex.adim.length){o.done=true;o.miss=miss;satir(-1);Q.textContent='Program bitti!';P.innerHTML='';c.ch(true);return}
   const a=ex.adim[n];satir(a.s);
   if(a.oto){Q.textContent=a.k==='ekran'?'Ekrana yazılıyor...':`${a.k} kutusuna ${a.v} konuyor...`;P.innerHTML='';await sleep(iaRM()?150:750);if(!el.isConnected)return;uygula(a);TUR_SND('pick');await sleep(iaRM()?80:450);if(!el.isConnected)return;n++;return adim()}
   ord=opts(a);Q.textContent=a.k==='ekran'?'Ekrana ne yazar?':a.k==='kosul'?'Koşul doğru mu, yanlış mı?':`${a.k} kutusunda şimdi ne olur?`;Q.className='iz-q';
   P.innerHTML=ord.map((v,i)=>`<button type="button" class="izo" data-i="${i}">${esc(v)}</button>`).join('');busy=false};
  const sec=async i=>{if(busy||o.done||ord[i]==null)return;const a=ex.adim[n],b=$$('.izo',P)[i];
   if(ord[i]===a.v){busy=true;b.classList.add('ok');uygula(a);TUR_SND('pick');n++;await sleep(iaRM()?120:480);if(!el.isConnected)return;adim()}
   else{miss++;TUR_SND('thud');b.disabled=true;b.classList.add('no');Q.textContent=a.ip||'Olmadı. Bu satırı baştan oku, kutudaki değeri kullan.';Q.className='iz-q bad'}};
  el.addEventListener('click',e=>{const b=e.target.closest('.izo');if(b)sec(+b.dataset.i)});
  o.deney=true;o.key=k=>sec(+k-1);o.ready=()=>!!o.done;
  o.check=()=>({ok:miss<=Math.max(1,Math.floor(ex.adim.filter(a=>!a.oto).length/3)),ans:ex.adim[ex.adim.length-1].v,tip:ex.neden||ex.tip,goster:!!ex.neden});
  adim()}};

/* ---------- HATAYI ONAR ---------- */
EXT.tamir={btn:'Kontrol et',hintFirst:true,
 hint(ex){return ex.tip||'Satırları sırayla çalıştır. İstenmeyen şey ilk nerede oluyor?'},
 build(ex,c){const {el,o}=c,L0=ex.kod.split('\n');let as=0,miss=0,ord=[];const D=s=>ex.duz?esc(s):kodSatir(s);
  el.innerHTML=c.qHead(ex,c.top)+`<div class="iz tm${ex.duz?' duz':''}"><div class="iz-kod">${L0.map((s,i)=>s.trim()?`<button type="button" class="izs" data-s="${i}"><i>${i+1}</i><code>${D(s)}</code></button>`:`<div class="izs"><i>${i+1}</i></div>`).join('')}</div>
   <p class="iz-q" role="status" aria-live="polite">Hatalı satıra dokun.</p><div class="iz-op tek"></div></div>`;
  const Q=$('.iz-q',el),P=$('.iz-op',el),de=(t,bad)=>{Q.textContent=t;Q.className='iz-q'+(bad?' bad':'')};
  const satir=i=>{if(as||o.done)return;const b=$(`.izs[data-s="${i}"]`,el);
   if(i!==ex.hata){miss++;TUR_SND('thud');b.classList.remove('no');void b.offsetWidth;b.classList.add('no');de('Bu satır işini doğru yapıyor. Başka satıra bak.',1);return}
   as=1;TUR_SND('pick');b.classList.add('hata');de('Buldun! Şimdi doğru onarımı seç.');ord=iaKaris(ex.sec.length);
   P.innerHTML=ord.map(j=>`<button type="button" class="izo" data-j="${j}">${ex.duz?esc(ex.sec[j]):`<code>${kodSatir(ex.sec[j])}</code>`}</button>`).join('')};
  const onar=j=>{if(as!==1||o.done)return;const b=$(`.izo[data-j="${j}"]`,P);if(!b||b.disabled)return;
   if(j){miss++;TUR_SND('thud');b.disabled=true;b.classList.add('no');de('Bu onarım sorunu çözmüyor. '+(ex.tip||''),1);return}
   as=2;const s=$(`.izs[data-s="${ex.hata}"]`,el);s.classList.remove('hata');s.classList.add('saglam');$('code',s).innerHTML=D(ex.sec[0]);
   P.innerHTML=ex.cikti&&ex.cikti.length?`<div class="ize"><b>${ex.duz?'sonuç':'ekran'}</b><span>${ex.cikti.map(x=>`<em>${esc(x)}</em>`).join('')}</span></div>`:'';de('Onarıldı, çalışıyor!');TUR_SND('yay');o.done=true;o.miss=miss;c.ch(true)};
  el.addEventListener('click',e=>{const a=e.target.closest('.izo');if(a)return onar(+a.dataset.j);const b=e.target.closest('button.izs');if(b)satir(+b.dataset.s)});
  o.key=k=>{if(as===1)onar(ord[+k-1]);else satir(+k-1)};
  o.deney=true;o.ready=()=>!!o.done;o.check=()=>({ok:miss<=1,ans:ex.sec[0].trim(),tip:ex.neden||ex.tip,goster:!!ex.neden})}};

/* ---------- Sahne üstünde çalışan türler: motoru EXT.oyna'dan alır ---------- */
(function(){
const {I,S2,S3,yazi,tepsi,blok,golge,dunya,cark}=OC;
/* Metni en çok n harflik satırlara böl */
const bol=(t,n)=>{const o=[];String(t).split(/\s+/).forEach(w=>{const l=o.length-1;if(l>=0&&(o[l]+' '+w).length<=n)o[l]+=' '+w;else o.push(w)});return o};
const metin=(x,y,t,w,o)=>{o=o||{};let s=o.s||13;let L=bol(t,Math.floor(w/(s*.56)));const uz=Math.max(...L.map(l=>l.length));if(uz*s*.58>w)s=Math.max(9.5,w/(uz*.58));if(L.length>3){s=Math.min(s,11);L=bol(t,Math.floor(w/(s*.54)))}
 const lh=s*1.12;return L.map((l,i)=>yazi(x,y+(i-(L.length-1)/2)*lh+s*.35,esc(l),{s:+s.toFixed(1),c:o.c||I,a:o.a})).join('')};
OC.metin=metin;OC.bol=bol;
const sahneli=(sahne,uyari)=>({btn:'Oyna',hintFirst:true,hint:ex=>EXT.oyna.hint(Object.assign({},ex,{sahne,_k:ex._k||ex}))||uyari,
 build(ex,c){EXT.oyna.build(Object.assign({},ex,{sahne,_k:ex._k||ex}),c);const f=c.o.check;c.o.check=()=>{const m=c.o.miss||0;return Object.assign(f(),{ok:m<=2,ans:'Yeniden dene, bu kez görevlerini düşün.'})}}});

/* Zeminler: yuva merkezleri ve arka plan */
const ZEMIN={
 robot:{y:{kol:[176,30],sensor:[308,88],toplayici:[308,160],beyin:[134,106],pil:[218,106],teker:[134,190]},
  ciz:()=>dunya(226,196,'saha')+golge(180,204,120)+`<path d="M176 74V48" stroke="${I}" stroke-width="14" stroke-linecap="round"/><path d="M176 74V48" stroke="${GK.steel}" stroke-width="8" stroke-linecap="round"/>`+blok(84,164,180,88,20,GK.terra)+cark(230,178,24,'#4A493D')+`<path d="M284 150H262" stroke="${I}" stroke-width="8"/><path d="M284 92H284" stroke="${I}" stroke-width="8"/>`},
 vinc:{y:{motor:[70,164],disli:[166,164],makara:[250,42],kanca:[302,142]},
  ciz:()=>dunya(226,196,'atolye')+blok(20,196,200,60,16,GK.olive)+`<path d="M120 134L236 46" stroke="${I}" stroke-width="18" stroke-linecap="round"/><path d="M120 134L236 46" stroke="${GK.ember}" stroke-width="11" stroke-linecap="round"/><path d="M302 48V120M262 48H302" fill="none" stroke="${I}" stroke-width="4"/>`},
 sema:{y:{ust:[180,40],sag:[304,113],alt:[180,186],sol:[56,113]},
  ciz:()=>`<rect width="360" height="226" fill="#E6EFE9"/><path d="M0 20H360M0 60H360M0 100H360M0 140H360M0 180H360M40 0V226M100 0V226M160 0V226M220 0V226M280 0V226M340 0V226" stroke="#D3E2DA" stroke-width="2"/>`+OC.tel('M56 40H304V186H56Z')},
 sera:{y:{tavan:[180,34],duvar:[64,112],toprak:[180,186],su:[300,140]},
  ciz:()=>dunya(226,170,'bahce')+`<path d="M24 172V84L180 14L336 84V172Z" fill="#EAF6F4" opacity=".75" ${S3}/><path d="M102 50V172M258 50V172M24 84H336" stroke="#8FB3AE" stroke-width="3"/>`+[130,180,230].map(x=>`<g transform="translate(${x} 138) scale(.62)">${iaRes('filiz')}</g>`).join('')},
 tezgah:{y:{a:[50,104],b:[137,104],c:[223,104],d:[310,104]},
  ciz:()=>dunya(226,150,'atolye')+blok(4,196,340,46,12,'#B98A4E')}
};
const YUK_H=226,yerler=ex=>{const Z=ZEMIN[ex.zemin].y;return Object.keys(ex.yuva).map(k=>({k,x:Z[k][0],y:Z[k][1]}))};
const parcaKon=(i,n)=>{const kol=n===4?2:Math.min(3,n),w=(340-(kol-1)*8)/kol,r=Math.floor(i/kol);return{x:10+(i%kol)*(w+8)+w/2,y:YUK_H+38+r*70,w}};
OYN._yerlestir={ZEMIN,H:296,yuk:ex=>YUK_H+76+(ex.parca.length+(ex.fazla||[]).length>3?70:0),ip:'Parçayı tut, görevinin yazdığı yere sürükle.',
 coz:ex=>ex.parca.flatMap((p,i)=>['p'+i,'y:'+p[2]]),
 bas(ex){const P=ex.parca.map(p=>p).concat((ex.fazla||[]).map(p=>[p[0],p[1],null]));return{P,ord:iaKaris(P.length),kon:{},sec:null,t:0}},
 bitti:(s,ex)=>Object.keys(s.kon).length===Object.keys(ex.yuva).length&&s.t>.5,hareket(svg,s,dt){s.t+=dt},
 parmak(s,ex,m){const i=ex.parca.findIndex((p,i)=>!s.kon[p[2]]);if(i<0)return null;const a=parcaKon(s.ord.indexOf(i),s.P.length);if(s.sec!=null&&m<2)return null;const Y=yerler(ex).find(y=>y.k===ex.parca[i][2]);
  return m>=2?{x:a.x,y:a.y,x2:Y.x,y2:Y.y}:Object.keys(s.kon).length?null:{x:a.x,y:a.y,x2:180,y2:120}},
 dokun(s,k,A,ex,B){
  if(k[0]==='p'){const i=+k.slice(1);if(!B){s.sec=s.sec===i?null:i;A.ses('pick');if(s.sec!=null)A.de(`${s.P[i][1]} elinde. Yerine dokun.`);return}
   s.sec=i;const y=yerler(ex).map(y=>({y,d:Math.hypot((y.x-B.x)/1.3,y.y-B.y)})).sort((a,b)=>a.d-b.d)[0];if(y.d>52){s.sec=null;return}k='y:'+y.y.k}
  const y=k.slice(2);if(s.kon[y])return;if(s.sec==null){A.de('Önce aşağıdan bir parça seç.');return}
  const p=s.P[s.sec];if(p[2]===y){s.kon[y]=s.sec+1;A.ses('on');A.de(`${p[1]}: ${ex.yuva[y]}.`,'ok');s.t=0}else A.yanlis(`${p[1]} bu işi yapmaz. Burada görev: ${ex.yuva[y]}.`);s.sec=null},
 ciz(s,ex){const n=s.P.length,Z=ZEMIN[ex.zemin];
  return Z.ciz()+yerler(ex).map(({k,x,y})=>{const d=s.kon[k],p=d&&s.P[d-1];return `<g data-k="y:${k}" aria-label="${esc(ex.yuva[k])}${p?': '+esc(p[1]):''}"><rect x="${x-42}" y="${y-28}" width="84" height="56" rx="12" fill="${d?'#EAF3DC':'#FFF8EC'}" stroke="${d?GK.green:s.sec!=null?GK.ember:I}" stroke-width="3" ${d?'':'stroke-dasharray="7 5"'}/>${p?iaAt(p[0],x,y,.5)+`<circle cx="${x+36}" cy="${y-24}" r="10" fill="${GK.green}" stroke="#fff" stroke-width="2"/><path d="M${x+31} ${y-24}l3.500 4 6 -7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`:metin(x,y,ex.yuva[k],76,{s:12.5})}</g>`}).join('')+
  `<rect y="${YUK_H}" width="360" height="200" fill="#EFE3C8"/><path d="M0 ${YUK_H}H360" stroke="${I}" stroke-width="3"/>`+
  s.ord.map((i,j)=>{const a=parcaKon(j,n),p=s.P[i];if(Object.values(s.kon).includes(i+1))return `<rect x="${a.x-a.w/2}" y="${a.y-30}" width="${a.w}" height="60" rx="13" fill="none" stroke="#CDBB93" stroke-width="2" stroke-dasharray="5 5"/>`;const on=s.sec===i;
   return `<g data-k="p${i}" data-d aria-pressed="${on}" aria-label="${esc(p[1])}"><rect x="${a.x-a.w/2}" y="${a.y-26}" width="${a.w}" height="60" rx="13" fill="#B98A4E" ${S2}/><rect x="${a.x-a.w/2}" y="${a.y-30}" width="${a.w}" height="60" rx="13" fill="${on?'#FFE3A8':'#FFF8EC'}" ${S2}/>${iaAt(p[0],a.x-a.w/2+25,a.y,.42)}${metin(a.x+22,a.y,p[1],a.w-54,{s:12.5})}</g>`}).join('')}};
EXT.yerlestir=sahneli('_yerlestir','Yuvadaki görevi oku, o işi yapan parçayı bul.');

/* Kabloyla bağla */
const BY=i=>42+i*74,RENK=[GK.terra,GK.blue,GK.green,'#8A5AA0',GK.ember];
OYN._bagla={H:304,yuk:ex=>ex.cift.length*74+10,ip:'Soldaki uçtan tut, eşine kadar kabloyu çek.',
 coz:ex=>ex.cift.flatMap((_,i)=>['l'+i,'r'+i]),
 bas(ex){const n=ex.cift.length;let o=iaKaris(n);while(n>1&&o.every((v,i)=>v===i))o=iaKaris(n);return{o,b:{},sec:null,dr:null,t:0}},
 bitti:(s,ex)=>Object.keys(s.b).length===ex.cift.length&&s.t>.5,
 parmak(s,ex,m){const i=ex.cift.findIndex((_,i)=>!s.b[i]);if(i<0)return null;if(m>=2)return{x:148,y:BY(i),x2:216,y2:BY(s.o.indexOf(i))};return Object.keys(s.b).length||s.sec!=null?null:{x:148,y:BY(0),x2:206,y2:BY(0)}},
 bag(s,i,j,A,ex){s.sec=null;if(s.b[i]||s.b2&&s.b2[j])return;if(i===j){s.b[i]=1;s.t=0;A.ses('on');A.de(`${ex.cift[i][1]}: ${ex.cift[i][3]}`,'ok')}else A.yanlis(ex.tip||'Bu ikisi eş değil. Görevlerini düşün.')},
 dokun(s,k,A,ex){const i=+k.slice(1);if(k[0]==='l'){if(s.b[i])return;s.sec=s.sec===i?null:i;A.ses('pick')}else if(!s.b[i]){if(s.sec==null)A.de('Önce soldan birini seç.');else OYN._bagla.bag(s,s.sec,i,A,ex)}},
 iptal(s){s.dr=null},
 cek(s,k,dx,dy){if(k[0]==='l'&&!s.b[+k.slice(1)])s.dr={i:+k.slice(1),dx,dy}},
 birak(s,k,A,ex){const d=s.dr;s.dr=null;if(!d)return;const y=BY(d.i)+d.dy;if(d.dx<34)return;const n=ex.cift.length,j=Math.round((y-42)/74);if(j<0||j>=n||Math.abs(y-BY(j))>38)return;const r=s.o[j];if(!s.b[r])OYN._bagla.bag(s,d.i,r,A,ex)},
 ciz(s,ex){const n=ex.cift.length,H=n*74+10,kart=(x,y,res,ad,on,ok)=>`<rect x="${x}" y="${y-28}" width="142" height="62" rx="13" fill="${ok?'#4F7A3A':'#B98A4E'}" ${S2}/><rect x="${x}" y="${y-32}" width="142" height="62" rx="13" fill="${ok?'#EAF3DC':on?'#FFE3A8':'#FFF8EC'}" ${S2}/>${res?iaAt(res,x+30,y-1,.46)+metin(x+97,y-1,ad,82,{s:13}):ex.mono?yazi(x+71,y+4,esc(ad),{s:Math.min(14,(130/String(ad).length)/.6)}).replace('Manrope,system-ui,sans-serif','ui-monospace,Menlo,Consolas,monospace'):metin(x+71,y-1,ad,128,{s:14})}`;
  return `<rect width="360" height="${H}" fill="#E8DFC6"/><path d="M180 0V${H}" stroke="#D8C7A4" stroke-width="58"/>`+
  ex.cift.map((p,i)=>`<g data-k="l${i}" ${s.b[i]?'':'data-c'} aria-pressed="${s.sec===i}" aria-label="${esc(p[1])}">${kart(6,BY(i),p[0],p[1],s.sec===i,s.b[i])}<circle cx="148" cy="${BY(i)}" r="9" fill="${s.b[i]?RENK[i]:GK.gold}" ${S2}/></g>`).join('')+
  s.o.map((r,j)=>{const p=ex.cift[r];return `<g data-k="r${r}" aria-label="${esc(p[3])}">${kart(212,BY(j),p[2],p[3],false,s.b[r])}<circle cx="212" cy="${BY(j)}" r="9" fill="${s.b[r]?RENK[r]:GK.steel}" ${S2}/></g>`}).join('')+
  `<g pointer-events="none">${ex.cift.map((_,i)=>s.b[i]?kab(148,BY(i),212,BY(s.o.indexOf(i)),RENK[i]):'').join('')}<g data-a="dr"></g></g>`},
 hareket(svg,s,dt){s.t+=dt;const g=OC.q(svg,'dr');if(!g)return;g.innerHTML=s.dr?kab(148,BY(s.dr.i),148+s.dr.dx,BY(s.dr.i)+s.dr.dy,RENK[s.dr.i])+`<circle cx="${148+s.dr.dx}" cy="${BY(s.dr.i)+s.dr.dy}" r="8" fill="${GK.cream}" ${S2}/>`:''}};
const kab=(a,b,c,d,r)=>{const m=Math.max(24,Math.abs(c-a)*.5),p=`M${a} ${b}C${a+m} ${b} ${c-m} ${d} ${c} ${d}`;return `<path d="${p}" fill="none" stroke="${I}" stroke-width="10" stroke-linecap="round"/><path d="${p}" fill="none" stroke="${r}" stroke-width="5.500" stroke-linecap="round"/>`};
EXT.bagla=sahneli('_bagla','Emin olduğun eşle başla.');
})();

/* ---------- Dersleri yaz: kimlik, sıra ve ünite değişmez; yalnızca başlık ve alıştırmalar yenilenir ---------- */
const DERS_REV=10;/* icerik.js: eski yayınlanan alıştırmalar yeni derslerin üzerine yazılmasın */
function dersYaz(id,d){for(const u of U){const l=u.lessons.find(l=>l.id===id);if(!l)continue;if(d.title)l.title=d.title;['gorev','is','ogren','v'].forEach(k=>{if(d[k])l[k]=d[k]});l.ex=d.ex;l.rev=d.v===2?DERS_REV+1:DERS_REV;return}throw new Error('Ders yok: '+id)}
/* İzletilen sahne (sor, kelime) düğmesiz çizilsin diye ex.izle=1 koyar. Yeni üniteler dersYaz/kupaYaz'ı bununla sarar. */
const izlet=L=>{L.forEach(e=>{if(e.sahne&&(e.t==='sor'||e.t==='kelime')&&e.izle==null)e.izle=1});return L};
function kupaYaz(uid,list){const u=U.find(u=>u.id===uid);if(!u)throw new Error('Ünite yok: '+uid);u.kupa=list}

(function(){const st=document.createElement('style');st.id='iz-css';st.textContent=`
.iz{display:grid;gap:12px;margin-top:10px}
.iz-kod{background:var(--code);color:var(--code-ink);border-radius:16px;border:3px solid var(--ink);padding:8px 6px;overflow-x:auto}
:root[data-theme="dark"] .iz-kod{border-color:#574E3B}
.izs{display:flex;gap:10px;align-items:center;width:100%;min-height:32px;padding:3px 10px;border:0;border-radius:10px;background:none;color:inherit;text-align:left;font:500 1rem/1.4 var(--mono)}
.izs code,.izo code{background:none;border:0;padding:0;border-radius:0}.tm .izo{text-align:left}.izs code *,.izo code *{font-style:normal}
/* >= ve == tek işarete dönüşmesin: çocuk yazacağı harfleri görsün */
#lesson *{font-variant-ligatures:none}
.izs code{font:inherit;white-space:pre;tab-size:4}.izs>i{font-style:normal;opacity:.5;font-size:.78rem;min-width:1.1em;text-align:right}
.duz .izs code{font:700 1rem/1.35 Manrope,system-ui,sans-serif;white-space:normal}
button.izs{cursor:pointer;min-height:44px;-webkit-tap-highlight-color:transparent}button.izs+button.izs{margin-top:3px}
button.izs{background:rgba(255,255,255,.07)}button.izs:focus-visible,.izo:focus-visible{outline:3px solid var(--ember);outline-offset:1px}
.izs.on{background:var(--ember);color:#241a0d}.izs.on code *{color:#241a0d}.izs.on>i{opacity:1}
.izs.hata{background:#8E2B22;color:#fff}.izs.saglam{background:#3F6B2E;color:#fff}.izs.no{animation:iaNo .4s}
.iz-mem{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:stretch;padding-top:6px}
.izb{min-width:84px;text-align:center;border:3px solid var(--ink);border-radius:6px 6px 14px 14px;background:linear-gradient(#D9A95C,#EBC27A);color:#2F2E24;padding:2px 10px 8px;box-shadow:0 5px 0 #A97B36}
.izb b{display:inline-block;font:700 .85rem/1.4 var(--mono);background:#FFF8EC;border:2px solid #2F2E24;border-radius:6px;padding:0 8px;margin-top:-11px;transform:translateY(-7px)}
.izb span{display:block;font:800 1.5rem/1 Manrope,system-ui,sans-serif;overflow-wrap:anywhere}.izb.vur{animation:iaHop .4s cubic-bezier(.3,1.5,.5,1)}
.ize{flex:1 1 140px;min-height:58px;background:#23301F;color:#CDE8A8;border:3px solid var(--ink);border-radius:12px;padding:5px 12px}
.ize b{font:700 .74rem/1.2 Manrope,system-ui,sans-serif;opacity:.7}.ize span{display:block}.ize em{display:block;font:600 1.05rem/1.35 var(--mono);animation:iaHop .3s}
.iz-q{margin:0;text-align:center;font-weight:800;font-size:1.05rem;min-height:1.4em}.iz-q.bad{color:var(--garnet)}
.iz-op{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:10px;min-height:58px}.iz-op.tek{grid-auto-flow:row;grid-auto-columns:auto}
.izo{min-height:54px;min-width:0;padding:8px 10px;border:3px solid var(--line);border-bottom-width:7px;border-radius:16px;background:var(--raised);color:var(--ink);font:800 1.12rem/1.25 Manrope,system-ui,sans-serif;overflow-wrap:anywhere;cursor:pointer;touch-action:manipulation}
.izo code{font:600 .98rem/1.3 var(--mono);white-space:pre-wrap}.izo code *{color:inherit!important}.izo:active{transform:translateY(3px)}
.izo.ok{border-color:#4F8A3A;background:color-mix(in srgb,#4F8A3A 18%,var(--raised))}.izo.no{opacity:.45;animation:iaNo .4s}
@media (prefers-reduced-motion:reduce){.izb,.izs,.izo,.ize em{animation:none!important}}
`;document.head.appendChild(st)})();
