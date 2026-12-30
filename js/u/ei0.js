/* #BilimKıvılcımı · Elektronik İlk Adım (ei0): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Sahneler (sonraki Elektronik üniteleri de kullanır, yardımcıları window.DVR):

   akim     CANLI DEVRE. Pil altta, kollar üstte. Işık noktaları akımın yönünde (artı uçtan çıkıp eksi uca) akar; hızları akımla orantılıdır.
            Tel hep noktalarla doludur: yol tam değilse durur, tamamlanınca hepsi birlikte yürür. Akım, gerilim ve parlaklık gerçekten hesaplanır.
            {dal:[['lamba','bos'],...1-3 kol], sag?:'bos', sol?:'dugme', alt?:['bos','duz'], ...}  Tek kol seri devredir, iki ya da üç kol paraleldir.
            Elemanlar: lamba fan zil led ledters olcer · dugme (yol ayrık) dugme:1 (birleşik) · bos (boşluk) bos:civi (içi dolu boşluk)
                       · kopuk (kopmuş tel, onarılmaz) · tel (sökülebilen tel) · duz (düz tel). sag, sol: yan tellerin ortası. alt: pilin iki yanı.
            pil:1..4 (kaç pil, her biri 1,5 V)  ters:1 (pil ters)  pilyok:1 (pil havada bekler, 'pil' tuşu takar)
            tepsi:['kasik','silgi'] boşluğa konacak eşyalar (DVR.MAD: iletken mi, direnci). Tepsi yoksa boşluğa dokununca tel takılır.
            hedef:[1,0,'x'] her alıcı sırayla çalışsın / dursun / fark etmez. Yoksa hepsi çalışsın.   dene:1 tepsidekilerin hepsi tek tek denenir.
            pilmod:1, dayan:4.5  pil ekle, çıkar, dene: lamba dayandığı gerilimde tam parlar, çoğunda bozulur.   uyku:1 Anka karanlıkta uyur.
            Tuşlar: e0,e1.. eleman (DVR.no ile bul)  t0.. tepsi  pil  cevir (pili çevir)  ekle  cikar  git (pilmod: dene).
            Kabuller: ampul, pervane ve zil 10 birim direnç, pilin içi 0,3. LED tek yönlüdür ve en az 2 V ister (kendi direnci içindedir). Kısa devrede pil kızarır.
   oyuncak  pilli oyuncak. {ne:'araba'|'robot'|'fan', guc:0 pil yok|1 dolu|2 bitmek üzere, tepsi?:['pil','kasik','pilbos']}  tuş git: düğmesine basılır.
   raf      üç oyuncak, üç pil yuvası. {liste:['fan','robot','lamba'], tepsi:[...]}
   uzak     Anka'yı tehlikeden uzağa, büyüğün yanına götür. {tehlike:'kopuk'|'priz'|'su'}  Tehlikeye dokunmanın hiçbir karşılığı yoktur.
   kacin    kare kare güvenli yoldan yürü. {oda:['k.p','.s.',...]} k kopuk kablo, p priz, s suya düşen kablo, . güvenli
   kurula   ıslak eli havluyla kurula
   RES: kasikp (plastik kaşık) folyo havlu pilbos yasak:priz (yasak işaretli resim) dsaat (dijital saat) */
'use strict';
(function(){
const {I,S2,S3,cl,f1,ton,q,T,tr,yazi,Anka,golge,dunya,tepsi,tus,git,etiket}=OC,W2='stroke="#2F2E24" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"';

/* ---------- Resimler ---------- */
RES.kasikp=()=>`<g transform="rotate(40)"><rect x="-4" y="-8" width="8" height="54" rx="4" fill="#E2553A" ${S2}/><ellipse cy="-26" rx="16" ry="21" fill="#E2553A" ${S2}/><ellipse cx="-3" cy="-29" rx="7" ry="11" fill="#F2A08C"/></g>`;
RES.folyo=()=>`<path d="M-38 -20L-18 -28L4 -22L26 -30L40 -16L34 4L42 22L18 30L-6 24L-28 32L-42 16L-34 -2Z" fill="#D5DBDE" ${S2}/><path d="M-34 -2L-8 -8L4 -22M-8 -8L-6 24M-8 -8L16 0L34 4M16 0L18 30M16 0L26 -30" fill="none" stroke="#9AA3A8" stroke-width="2.500" stroke-linejoin="round"/><path d="M-26 -18L-14 -16M22 12L32 14" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
RES.havlu=()=>`<path d="M-34 -38H20Q34 -38 34 -24V34H-22V-24Q-22 -34 -34 -38Z" fill="#6FB3D9" ${S2}/><path d="M-34 -38Q-44 -34 -44 -24V20H-22" fill="${ton('#6FB3D9',-.25)}" ${S2}/><path d="M-22 14H34M-22 24H34" stroke="#fff" stroke-width="4"/>`;
/* l: 0..1 doluluk */
const pilCiz=l=>`<rect x="-36" y="-18" width="64" height="36" rx="6" fill="${GK.ember}" ${S2}/><path d="M-36 -12Q-36 -18 -30 -18H-22V18H-30Q-36 18 -36 12Z" fill="#3A392F" ${S2}/><rect x="28" y="-9" width="9" height="18" rx="3" fill="${GK.steel}" ${S2}/><rect x="-16" y="-10" width="38" height="20" rx="4" fill="#2C2B22" ${S2}/><rect x="-13" y="-7" width="${f1(Math.max(4,32*l))}" height="14" rx="2" fill="${l<.3?'#E2553A':'#8CCB5E'}"/>`;
RES.pilbos=()=>pilCiz(.08);RES.pildolu=()=>pilCiz(1);
RES.yasak=v=>`<g transform="scale(.74)">${iaRes(v)}</g><circle r="44" fill="none" stroke="${I}" stroke-width="11"/><circle r="44" fill="none" stroke="${GK.red}" stroke-width="7"/><path d="M-31 -31L31 31" stroke="${I}" stroke-width="11"/><path d="M-31 -31L31 31" stroke="${GK.red}" stroke-width="7"/>`;
RES.dsaat=v=>`<rect x="-44" y="-26" width="88" height="54" rx="12" fill="${GK.blue}" ${S2}/><rect x="-35" y="-17" width="70" height="34" rx="5" fill="#23301F" ${S2}/>${gt(0,8,v||'07:30',{s:21,c:'#CDE8A8'})}<path d="M-24 28L-30 36M24 28L30 36" stroke="${I}" stroke-width="6" stroke-linecap="round"/>`;

/* ================= CANLI DEVRE ================= */
const TUK={lamba:10,fan:10,zil:10,led:10,ledters:10};
/* ad, direnç (null: geçirmez), resim */
const MAD={tel:['Tel',0,'kablo'],kasik:['Metal kaşık',0],para:['Metal para',0],civi:['Demir çivi',0],folyo:['Folyo',0],kablo:['Bakır tel',0],grafit:['Kalem ucu',9],
 kasikp:['Plastik kaşık',null],silgi:['Silgi',null],tahta:['Kuru tahta',null],cam:['Cam',null],tuy:['Tüy',null],karton:['Karton',null],corap:['Çorap',null]};
const GEO={1:{r:[94],yp:186,H:216,k:.76},2:{r:[74,140],yp:194,H:220,k:.58},3:{r:[60,110,160],yp:204,H:230,k:.46}},LX=42,RX=318,HW={dugme:24,bos:27,kopuk:22,tel:27};
const DG=new WeakMap();
const geo=ex=>{let g=DG.get(ex);if(g)return g;const n=ex.dal.length,B=GEO[n],E=[];
 const ekle=(kod,x,y,dik,b)=>{const [k,v]=String(kod).split(':');if(k==='duz')return;E.push({i:E.length,k,v0:k==='dugme'?+(v||0):k==='tel'?1:v||null,x,y,dik,b})};
 ex.dal.forEach((d,j)=>d.forEach((e,i)=>ekle(e,LX+(RX-LX)*(i+1)/(d.length+1),B.r[j],0,j)));
 const ym=(B.r[n-1]+B.yp)/2;if(ex.sag)ekle(ex.sag,RX,ym,1,-1);if(ex.sol)ekle(ex.sol,LX,ym,1,-1);if(ex.alt)ex.alt.forEach((e,i)=>ekle(e,i?266:94,B.yp,0,-1));
 const yk=E.filter(e=>TUK[e.k]),hb=x=>x>1?33*x*.72+6:36*B.k+2;
 const Y=B.yp,P=[];if(n===1)P.push({d:[[180,Y],[RX,Y],[RX,B.r[0]],[LX,B.r[0]],[LX,Y],[180,Y]],I:z=>z.I});
 else{P.push({d:[[180,Y],[RX,Y],[RX,B.r[n-1]]],I:z=>z.I});B.r.forEach((y,j)=>P.push({d:[[RX,y],[LX,y]],I:z=>z.Ib[j]}));
  for(let j=n-1;j>0;j--){const ust=z=>z.Ib.slice(0,j).reduce((a,b)=>a+b,0);P.push({d:[[RX,B.r[j]],[RX,B.r[j-1]]],I:ust},{d:[[LX,B.r[j-1]],[LX,B.r[j]]],I:ust})}P.push({d:[[LX,B.r[n-1]],[LX,Y],[180,Y]],I:z=>z.I})}
 P.forEach(p=>{p.L=0;p.s=p.d.slice(1).map((b,i)=>{const a=p.d[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),o={a,b,l,bas:p.L};p.L+=l;return o});p.n=Math.max(1,Math.round(p.L/21));p.ar=p.L/p.n});
 g=Object.assign({n,E,P,yk,hb,isik:E.some(e=>e.k==='lamba'||e.k==='led'||e.k==='ledters')},B);DG.set(ex,g);return g};
const kesik=(e,v)=>!TUK[e.k]&&e.k!=='olcer'&&!(e.k==='bos'?v!=null&&MAD[v][1]!=null:e.k==='kopuk'?false:!!v);
/* Devrenin gerçek hesabı: her kolun direnci, ana kol, pilin iç direnci. I artı uçtan çıkan akım (ters pilde eksi) */
const hesap=(ex,s)=>{const g=geo(ex),V=s.dus>0?0:1.5*s.pil*(s.ters?-1:1),R=(e)=>{const v=s.v[e.i];if(TUK[e.k])return s.pat[e.i]?Infinity:(e.k==='led'&&V<2||e.k==='ledters'&&V>-2)?Infinity:10;if(e.k==='olcer')return 0;return kesik(e,v)?Infinity:e.k==='bos'?MAD[v][1]:0};
 const Rb=ex.dal.map((_,j)=>g.E.filter(e=>e.b===j).reduce((a,e)=>a+R(e),0)),Ra=g.E.filter(e=>e.b<0).reduce((a,e)=>a+R(e),0)+.3*Math.max(1,s.pil),G=Rb.reduce((a,r)=>a+1/Math.max(r,.02),0),Rt=G>0?Ra+1/G:Infinity,I=isFinite(Rt)?V/Rt:0,Vp=G>0&&I?I/G:0,Ib=Rb.map(r=>I?Vp/Math.max(r,.02):0);
 return{V,I,Ib,kisa:!!I&&Rt<3,b:g.E.map(e=>{const i=e.b<0?I:Ib[e.b];return TUK[e.k]?i/.1456:i})}};
const AKN=.1456; /* bir pil, bir lamba akımı: parlaklık ve hız birimi */
const calisan=(ex,s)=>{const z=hesap(ex,s);return geo(ex).yk.map(e=>Math.abs(z.b[e.i])>.25)};
const oldu=(ex,s)=>{if(ex.dene)return ex.tepsi.every((_,i)=>s.d[i]!=null);if(ex.pilmod){const z=hesap(ex,s);return !!z.I&&Math.abs(z.V-ex.dayan)<.1}
 const c=calisan(ex,s);return ex.hedef?c.every((v,i)=>ex.hedef[i]==='x'||v===!!ex.hedef[i]):c.every(Boolean)&&c.length>0};

/* Alıcılar: (0,0) telin üstü, k boy, b parlaklık (1: bir pille tam) */
const karis=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const ampul=(b,pat)=>{const u=cl(b,0,1),r=cl(b,0,2);return `<g transform="translate(0 -36)">${b>.06?`<circle cy="-8" r="${f1(34+r*22)}" fill="#FFD76A" opacity="${f1(.1+u*.22)}"/><circle cy="-8" r="${f1(30+r*11)}" fill="#FFE9A6" opacity="${(u*.6).toFixed(2)}"/>`:''}${b>.3?Array.from({length:8},(_,i)=>{const a=i*Math.PI/4,r0=33,r1=33+11*Math.min(1.7,b);return `<path d="M${f1(Math.cos(a)*r0)} ${f1(-8+Math.sin(a)*r0)}L${f1(Math.cos(a)*r1)} ${f1(-8+Math.sin(a)*r1)}" stroke="${GK.ember}" stroke-width="5" stroke-linecap="round" opacity="${f1(.35+.65*u)}"/>`}).join(''):''}<path d="M-11 22Q-12 12 -20 5A26 26 0 1 1 20 5Q12 12 11 22Z" fill="${pat?'#6B675B':karis('#D8D6CE','#FFE58A',u)}" ${W2}/>${pat?`<path d="M-14 -20L-4 -10L-12 0M10 -26L4 -12L16 -6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M-7 20V6M7 20V8" stroke="${I}" stroke-width="3"/>`:`<path d="M-7 20V4L-3 -3L0 4L3 -3L7 4V20" fill="none" stroke="${karis('#8A8779','#C2501E',u)}" stroke-width="3" stroke-linejoin="round"/>`}<path d="M-12 22H12V36H-12Z" fill="${GK.steel}" ${W2}/><path d="M-12 29H12" ${W2}/><path d="M-18 36H18V44H-18Z" fill="#3A392F" ${W2}/></g>`};
const alici=(e,b,pat)=>{const a=Math.abs(b);
 if(e.k==='lamba')return ampul(a,pat);
 if(e.k==='fan')return `<path d="M0 6V-20M-18 6H18" stroke="${I}" stroke-width="8" stroke-linecap="round"/><circle cy="-48" r="37" fill="#EAF2F2" ${W2}/><g transform="translate(0 -48)"><g data-a="f${e.i}">${[0,120,240].map(r=>`<path d="M0 -3Q17 -18 9 -31Q-8 -33 -9 -17Z" transform="rotate(${r})" fill="${GK.blue}" ${W2}/>`).join('')}</g></g><circle cy="-48" r="6" fill="${GK.gold}" ${W2}/>`;
 if(e.k==='zil')return `<path d="M-18 6H18M0 6V-6" stroke="${I}" stroke-width="8" stroke-linecap="round"/><g data-a="f${e.i}" ><g transform="translate(0 -38)">${RES.zil(a>.25?'on':'')}</g></g>`;
 return `<path d="M-8 0V-18M8 0V-18" stroke="${GK.steelD}" stroke-width="4"/>${a>.25?`<circle cy="-36" r="38" fill="#F58C7A" opacity=".45"/>`:''}<path d="M-19 -18V-40A19 19 0 0 1 19 -40V-18Z" fill="${a>.25?'#FF6A52':'#C98A80'}" ${W2}/><rect x="-24" y="-22" width="48" height="9" rx="3" fill="${a>.25?'#FF6A52':'#B97468'}" ${W2}/><path d="${e.k==='led'?'M8 14H-8M-2 8L-9 14L-2 20':'M-8 14H8M2 8L9 14L2 20'}" fill="none" stroke="${I}" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>`};
const kesit=(g)=>{/* tellerin çizimi: boşluklarda kesilir */const K=g.E.filter(e=>HW[e.k]);let d='';g.P.forEach(p=>p.s.forEach(({a,b,l})=>{const ux=(b[0]-a[0])/l,uy=(b[1]-a[1])/l,C=K.map(e=>{const w=(e.x-a[0])*ux+(e.y-a[1])*uy,o=Math.abs((e.x-a[0])*uy-(e.y-a[1])*ux);return o<2&&w>0&&w<l?[w-HW[e.k],w+HW[e.k]]:null}).filter(Boolean).sort((m,n)=>m[0]-n[0]);let w=0;const nk=w=>f1(a[0]+ux*w)+' '+f1(a[1]+uy*w);C.concat([[l,l]]).forEach(c=>{if(c[0]>w)d+=`M${nk(w)}L${nk(c[0])}`;w=c[1]})}));return d};
const parca=(e,v,s,g,ex)=>{const w=HW[e.k],uc=[-w,w].map(x=>`<circle cx="${x}" r="6" fill="${GK.gold}" ${W2}/>`).join(''),kap=e.dik?'rotate(90)':'',koy=!A_(ex)&&v==null;
 if(e.k==='olcer')return `<circle r="21" fill="#FFF8EC" ${S3}/><path d="M-13 4A14 14 0 0 1 13 4" fill="none" stroke="${GK.steelD}" stroke-width="3"/><path data-a="ib${e.i}" d="M0 9V-9" stroke="${GK.red}" stroke-width="3.500" stroke-linecap="round"/><circle cy="9" r="3.500" fill="${I}"/>`;
 if(e.k==='dugme')return `<g transform="${kap}"><rect x="-36" y="-17" width="72" height="34" rx="11" fill="#F3E6C6" ${S3}/>${uc}<g data-a="kol${e.i}"><path d="M${-w} 0H${w}" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M${-w} 0H${w}" stroke="${GK.ember}" stroke-width="7" stroke-linecap="round"/><circle cx="${w-6}" cy="-5" r="10" fill="${GK.red}" ${W2}/></g><circle cx="${-w}" r="4" fill="${I}"/></g>`;
 if(e.k==='kopuk')return `<g transform="${kap}">${[-1,1].map(y=>`<g transform="scale(${y} 1)"><path d="M23 0L13 -7M23 0H10M23 0L13 8" stroke="#C9772B" stroke-width="3.500" stroke-linecap="round"/></g>`).join('')}</g><g data-a="x${e.i}" opacity="0">${carpi(0,0,13)}</g>`;
 if(e.k==='tel')return `<g transform="${kap}">${v?`<path d="M${-w} 0H${w}" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M${-w} 0H${w}" stroke="${GK.blue}" stroke-width="8" stroke-linecap="round"/><path d="M-14 0H14" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>`:''}${uc}</g>`+(v?'':`<g data-a="x${e.i}" opacity="0">${carpi(0,0,13)}</g>`);
 if(v==='tel')return `<g transform="${kap}"><path d="M${-w} 0H${w}" stroke="${I}" stroke-width="11" stroke-linecap="round"/><path d="M${-w} 0H${w}" stroke="#D65A3A" stroke-width="6" stroke-linecap="round"/>${uc}</g>`;
 if(v!=null)return `<g transform="${kap}">${uc}</g><rect x="-25" y="-23" width="50" height="46" rx="11" fill="#FFF8EC" ${W2}/><g data-a="m${e.i}"><g transform="scale(.43)">${iaRes(MAD[v][2]||v)}</g></g>`;
 return `<g class="${koy?'ia-nab':''}"><rect x="-21" y="-20" width="42" height="40" rx="11" fill="#FBF6EA" fill-opacity=".92" stroke="${GK.ember}" stroke-width="3.500" stroke-dasharray="7 5"/>${koy?`<path d="M-8 0H8M0 -8V8" stroke="${GK.ember}" stroke-width="5" stroke-linecap="round"/>`:''}</g><g transform="${kap}">${uc}</g><g data-a="x${e.i}" opacity="0">${carpi(0,0,13)}</g>`};
const A_=ex=>!!(ex.t==='sor'||ex.t==='kelime');
const carpi=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${GK.red}" stroke="#fff" stroke-width="3"/><path d="M${x-r*.4} ${y-r*.4}l${r*.8} ${r*.8}M${x+r*.4} ${y-r*.4}l${-r*.8} ${r*.8}" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
const damga=(x,y,ok)=>ok?`<circle cx="${x}" cy="${y}" r="12" fill="${GK.green}" stroke="#fff" stroke-width="3"/><path d="M${x-5.5} ${y}l4 5 7.500 -9" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>`:carpi(x,y,12);
const DUV={g0:['#343C5C','#414A70'],g1:['#F5DD9C','#FCF0C8'],d0:['#CFE0D6','#E9F1EC'],d1:['#CFE0D6','#F6F3DC']};
const renkler=(g,s)=>DUV[(g.isik?'g':'d')+(s.isik?1:0)];
const zemin=(svg,ust,alt)=>{const st=svg.closest('.ia-stage');if(st){st.style.setProperty('--ust',ust);st.style.setProperty('--alt',alt||ust)}};
const TX=(n,i)=>180+(i-(n-1)/2)*Math.min(88,328/n);
const ruh=(ex,g,s)=>s.isik?'cheer':ex.uyku?'sleep':g.isik?'sad':'happy';
const pilX=(ex)=>ex.pilyok&&geo(ex).n===1?108:180;

OYN.akim={yuk:ex=>geo(ex).H+(ex.tepsi?84:ex.pilmod?74:0),kes:ex=>geo(ex).H,ip:'Yolu tamamla, noktalar yürüsün.',
 bas(ex){const g=geo(ex);return{v:g.E.map(e=>e.v0),ti:g.E.map(()=>null),pat:g.E.map(()=>0),b:g.E.map(()=>0),bc:g.E.map(()=>0),f:g.E.map(()=>0),kol:g.E.map(e=>e.v0?0:1),o:g.P.map(()=>0),pil:ex.pilyok?0:ex.pil||1,ters:ex.ters?1:0,dus:0,d:{},t:0,say:0,sic:0,don:ex.ters?180:0}},
 coz(ex){const g=geo(ex),s=this.bas(ex),K=[],nop={ses(){},de(){},yanlis(){},yenile(){},izle:true},bas=k=>{K.push(k);this.dokun(s,k,nop,ex);s.dus=0};
  if(ex.dene)return ex.tepsi.map((_,i)=>'t'+i);if(ex.pilyok)bas('pil');
  if(ex.pilmod){while(s.pil*1.5<ex.dayan-.1)bas('ekle');K.push('git');return K}
  g.E.forEach(e=>{if(e.k==='bos'&&s.v[e.i]==null&&!ex.tepsi)bas('e'+e.i)});
  if(ex.tepsi){let n=g.E.filter(e=>e.k==='bos'&&s.v[e.i]==null).length;ex.tepsi.forEach((m,i)=>{if(n&&MAD[m][1]!=null){n--;bas('t'+i)}})}
  if(oldu(ex,s))return K;const D=g.E.filter(e=>e.k==='dugme'||e.k==='tel').map(e=>e.i);
  let en=null;for(let m=1;m<1<<D.length;m++){const v=s.v.slice();D.forEach((i,j)=>{if(m>>j&1)s.v[i]=s.v[i]?0:1});if(oldu(ex,s)){const a=D.filter((_,j)=>m>>j&1);if(!en||a.length<en.length)en=a}s.v=v}
  return en?K.concat(en.map(i=>'e'+i)):[]},
 parmak(s,ex,m){if(s.mesgul)return null;const g=geo(ex);if(ex.pilyok&&!s.pil)return{x:226,y:140,x2:180,y2:g.yp};
  if(ex.pilmod)return m>1||!s.den?{x:s.pil*1.5<ex.dayan-.1?236:302,y:g.H+36}:null;
  const b=g.E.find(e=>e.k==='bos'&&s.v[e.i]==null);if(b&&!ex.tepsi)return{x:b.x,y:b.y};
  if(b){const n=ex.tepsi.length,L=ex.tepsi.map((x,i)=>i).filter(i=>s.d[i]==null&&!s.ti.includes(i)),i=ex.dene?L[0]:m>=2?L.find(i=>MAD[ex.tepsi[i]][1]!=null):s.den?null:L[0];return i==null?null:{x:TX(n,i),y:g.H+40,x2:b.x,y2:b.y}}
  if(m<1&&s.den)return null;const D=g.E.filter(e=>e.k==='dugme'||e.k==='tel');if(!D.length||oldu(ex,s))return null;if(D.length===1)return{x:D[0].x,y:D[0].y};
  if(m<1&&!ex.goster)return null;const c=this.coz(ex).find(k=>k[0]==='e'&&s.v[+k.slice(1)]===g.E[+k.slice(1)].v0);return c?{x:g.E[+c.slice(1)].x,y:g.E[+c.slice(1)].y}:null},
 bitti:(s,ex)=>oldu(ex,s)&&s.t>(ex.pilmod?1.6:1.25)&&!s.mesgul,
 dokun(s,k,A,ex,B){const g=geo(ex);if(s.mesgul)return;s.t=0;s.den=1;
  if(k==='pil'){if(s.pil)return;s.pil=ex.pil||1;s.dus=1;return}
  if(k==='cevir'){s.ters=s.ters?0:1;A.ses('click');return}
  if(k==='ekle'||k==='cikar'){s.pil=cl(s.pil+(k==='ekle'?1:-1),1,4);A.ses('pick');return}
  if(k==='git'){const e=g.E.find(e=>e.k==='dugme');if(e)s.v[e.i]=1;s.mesgul=1;A.ses('click');return}
  if(k[0]==='t'){const i=+k.slice(1);if(s.d[i]!=null&&!ex.dene||s.ti.includes(i))return;const L=g.E.filter(e=>e.k==='bos'&&s.v[e.i]==null);if(!L.length)return;const e=B?L.slice().sort((a,b)=>Math.hypot(a.x-B.x,a.y-B.y)-Math.hypot(b.x-B.x,b.y-B.y))[0]:L[0];s.v[e.i]=ex.tepsi[i];s.ti[e.i]=i;if(ex.dene)s.mesgul=1;A.ses('pick');return}
  const i=+k.slice(1),e=g.E[i];if(!e)return;
  if(e.k==='bos'){if(ex.tepsi){if(s.v[i]!=null){s.v[i]=null;s.ti[i]=null;A.ses('whoosh')}}else if(s.v[i]==null){s.v[i]='tel';A.ses('pick')}}
  else if(e.k==='dugme'||e.k==='tel'){s.v[i]=s.v[i]?0:1;A.ses(e.k==='tel'?'whoosh':'click')}},
 ciz(s,ex){const g=geo(ex),c=renkler(g,s),H=this.yuk(ex),y=g.yp,w=kesit(g),n=Math.max(1,s.pil||ex.pil||1),kp=n>1?.72:g.k,izl=A_(ex);
  let o=`<rect data-a="duv" width="360" height="${H}" fill="${c[0]}"/><rect data-a="pan" x="9" y="7" width="342" height="${g.H-13}" rx="20" fill="${c[1]}" ${S3}/>`;
  if(g.n===1&&!ex.pilmod&&!ex.ankasiz&&!(ex.alt||[]).length)o+=`<g data-a="ank">${Anka(pilX(ex),y-19,66,ruh(ex,g,s))}</g>`;
  o+=`<path d="${w}" fill="none" stroke="${I}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="${w}" fill="none" stroke="#D65A3A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  const parcalar=g.E.filter(e=>!TUK[e.k]).map(e=>{const kk=(e.k==='bos'&&(!ex.tepsi?s.v[e.i]==null:s.v[e.i]!=null&&!ex.dene)||e.k==='dugme'&&!ex.pilmod||e.k==='tel')&&!izl;return `<g ${kk?`data-k="e${e.i}" aria-label="${e.k==='dugme'?'Düğme':e.k==='tel'?'Mavi tel':'Boşluk'}"`:''} transform="translate(${f1(e.x)} ${f1(e.y)})">${kk?'<circle r="35" fill="transparent"/>':''}${parca(e,s.v[e.i],s,g,ex)}</g>`}).join('');
  o+=parcalar+`<g data-a="nk">${g.P.map(p=>'<circle r="3.600"/>'.repeat(p.n)).join('')}</g>`;
  o+=g.E.filter(e=>TUK[e.k]).map(e=>`<g transform="translate(${f1(e.x)} ${f1(e.y)}) scale(${g.k})"><g data-a="y${e.i}">${alici(e,s.b[e.i],s.pat[e.i])}</g></g>`).join('');
  o+=s.pil||!ex.pilyok?`<g data-a="pil"><circle data-a="sic" cx="180" cy="${y}" r="42" fill="#E2553A" opacity="0"/><g data-a="don" transform="rotate(${s.don} 180 ${y})">${Array.from({length:n},(_,i)=>`<g transform="translate(${f1(180+(i-(n-1)/2)*73*kp)} ${y}) scale(${kp})">${RES.pil()}</g>`).join('')}</g></g>`
   :`<rect x="${180-37*kp}" y="${y-19*kp}" width="${74*kp}" height="${38*kp}" rx="7" fill="#FBF6EA" fill-opacity=".9" stroke="${GK.ember}" stroke-width="3.500" stroke-dasharray="7 5"/><g ${izl?'':'data-k="pil" data-d'} aria-label="Pil"><rect x="184" y="112" width="84" height="54" fill="transparent"/><g class="${izl?'':'ia-nab'}"><g transform="translate(226 138) scale(.86)">${RES.pil()}</g></g></g>`;
  if(ex.dayan)o+=etiket(180,114,`Lamba: ${tr(ex.dayan)} V`)+etiket(180,142,`Piller: ${tr(s.pil*1.5)} V`,{f:'#FFE58A'});
  if(ex.tepsi)o+=tepsi(g.H+2,74)+ex.tepsi.map((m,i)=>{const x=TX(ex.tepsi.length,i),kul=s.ti.includes(i),yy=g.H+(ex.ilk?39:32);return `<g ${kul||ex.dene&&s.d[i]!=null?'':`data-k="t${i}" data-d`} aria-label="${MAD[m][0]}" opacity="${kul?.25:1}"><rect x="${f1(x-36)}" y="${g.H+6}" width="72" height="66" fill="transparent"/><g transform="translate(${f1(x)} ${yy}) scale(${ex.ilk?.62:.48})">${iaRes(MAD[m][2]||m)}</g>${ex.ilk?'':yazi(x,g.H+69,MAD[m][0],{s:ex.tepsi.length>3?11.5:13})}</g>${s.d[i]!=null?damga(x+24,g.H+17,s.d[i]):''}`}).join('');
  if(ex.pilmod)o+=tepsi(g.H+2,64)+tus('cikar',56,g.H+32,64,44,'−',{s:26,ad:'Pil çıkar',kapali:s.pil<2||!!s.mesgul})+`<g transform="translate(144 ${g.H+34}) scale(.62)">${RES.pil()}</g>${yazi(144,g.H+17,s.pil+' pil',{s:13})}`+tus('ekle',226,g.H+32,64,44,'+',{s:26,ad:'Pil ekle',kapali:s.pil>3||!!s.mesgul})+git(302,g.H+32,'Dene',{w:74,kapali:!!s.mesgul});
  return o},
 soz(ex,s){const g=geo(ex),k=g.E.filter(e=>e.k==='bos'&&s.v[e.i]!=null&&MAD[s.v[e.i]][1]==null).map(e=>MAD[s.v[e.i]][0]);return k.length>1?`${k[0]} ve ${k[1].toLocaleLowerCase('tr')} elektriği geçirmedi.`:`${k[0]} elektriği geçirmedi.`},
 hareket(svg,s,dt,A,ex){const g=geo(ex);s.t+=dt;
  if(s.dus>0){s.dus=Math.max(0,s.dus-dt*3.4);const u=1-(1-s.dus)*(1-s.dus);T(q(svg,'pil'),`translate(${f1(46*s.dus)} ${f1(-48*u)})`);if(!s.dus)A.ses('tick')}
  const hd=s.ters?180:0;if(s.don!==hd){s.don+=(hd-s.don)*Math.min(1,dt*9);if(Math.abs(hd-s.don)<1)s.don=hd;T(q(svg,'don'),`rotate(${f1(s.don)} 180 ${g.yp})`)}
  const z=hesap(ex,s),akar=!!z.I&&s.don===hd;
  /* ışık noktaları */
  const N=q(svg,'nk');if(N){const acik=g.E.filter(e=>HW[e.k]&&kesik(e,s.v[e.i])),pw=g.hb(s.pil);let c=N.firstElementChild;const yl=s.pil&&!s.dus;
   g.P.forEach((p,j)=>{const i=akar?p.I(z)/AKN:0;s.o[j]=(((s.o[j]+cl(i,-2.8,2.8)*dt*62)%p.ar)+p.ar)%p.ar;const ak=Math.abs(i)>.02;
    for(let m=0;m<p.n;m++,c=c.nextElementSibling){let w=(m*p.ar+s.o[j])%p.L,S=p.s[0];for(const k of p.s)if(w>=k.bas)S=k;const u=(w-S.bas)/S.l,x=S.a[0]+(S.b[0]-S.a[0])*u,y=S.a[1]+(S.b[1]-S.a[1])*u;
     const gz=yl&&Math.abs(x-180)<pw&&Math.abs(y-g.yp)<4||acik.some(e=>Math.abs(x-e.x)<HW[e.k]+3&&Math.abs(y-e.y)<HW[e.k]+3);
     c.setAttribute('cx',f1(x));c.setAttribute('cy',f1(y));c.setAttribute('opacity',gz?0:ak?1:.6);c.setAttribute('fill',ak?z.kisa?'#FF7A4D':'#FFF0A8':'#E8B9A4');if(ak){c.setAttribute('stroke',I);c.setAttribute('stroke-width','1.200')}else c.removeAttribute('stroke')}})}
  /* alıcılar */
  let lit=0,say=0;g.E.forEach(e=>{if(e.k==='olcer'){s.b[e.i]+=(cl(akar?z.b[e.i]/AKN:0,-1.6,1.6)-s.b[e.i])*Math.min(1,dt*6);const n=q(svg,'ib'+e.i);if(n)n.setAttribute('transform',`rotate(${f1(42*cl(s.b[e.i],-1.4,1.4))} 0 9)`);return}
   if(e.k==='dugme'){const hh=s.v[e.i]?0:1;s.kol[e.i]+=(hh-s.kol[e.i])*Math.min(1,dt*13);T(q(svg,'kol'+e.i),`rotate(${f1(-34*s.kol[e.i])} -24 0)`);return}
   const X=q(svg,'x'+e.i);if(X)X.setAttribute('opacity',s.pil&&!s.dus&&!z.I&&s.t>.35&&(A_(ex)?s.den:s.t>2.4&&ex.pilyok)?1:0);if(!TUK[e.k])return;
   const h=akar&&!z.kisa?z.b[e.i]/(ex.dayan?ex.dayan/1.5:1):0;s.b[e.i]+=(h-s.b[e.i])*Math.min(1,dt*7);if(Math.abs(h-s.b[e.i])<.02)s.b[e.i]=h;const a=Math.abs(s.b[e.i]);
   if(Math.abs(h)>.2)say++;if((e.k==='lamba'||e.k[0]==='l')&&a>.35)lit=1;
   if(Math.abs(a-s.bc[e.i])>.045||a!==s.bc[e.i]&&(a===0||s.b[e.i]===h)){s.bc[e.i]=a;const n=q(svg,'y'+e.i);if(n)n.innerHTML=alici(e,s.b[e.i],s.pat[e.i])}
   if(e.k==='fan'){s.f[e.i]+=s.b[e.i]*dt*620;T(q(svg,'f'+e.i),`rotate(${f1(s.f[e.i]%360)})`)}
   if(e.k==='zil')T(q(svg,'f'+e.i),a>.25?`rotate(${f1(Math.sin(s.t*46)*9)} 0 -70)`:'')});
  if(say>s.say){const y=g.yk.find(e=>Math.abs(z.b[e.i])>.2);A.ses(y.k==='fan'?'motor':y.k==='zil'?'bell':'on')}s.say=say;
  if(!g.isik)lit=say>0?1:0;if(lit!==(s.isik||0)){s.isik=lit;const c=renkler(g,s),D=q(svg,'duv');if(D){D.setAttribute('fill',c[0]);q(svg,'pan').setAttribute('fill',c[1]);zemin(svg,c[0])}const a=q(svg,'ank');if(a)a.innerHTML=Anka(pilX(ex),g.yp-19,66,ruh(ex,g,s))}
  s.sic+=((z.kisa?1:0)-s.sic)*Math.min(1,dt*3);const si=q(svg,'sic');if(si)si.setAttribute('opacity',(s.sic*.55).toFixed(2));
  /* denemenin sonucu */
  if(ex.dene&&s.mesgul){if(s.t>1.35){const e=g.E.find(e=>e.k==='bos'),i=s.ti[e.i];s.d[i]=z.I?1:0;if(!z.I)A.ses('thud');A.de(`${MAD[ex.tepsi[i]][0]} elektriği ${z.I?'geçirdi':'geçirmedi'}.`,z.I?'ok':'');if(!oldu(ex,s)){s.v[e.i]=null;s.ti[e.i]=null}s.mesgul=0;A.yenile()}return}
  if(ex.pilmod&&s.mesgul){const e=g.E.find(e=>e.k==='lamba');if(z.V>ex.dayan*1.15&&s.t>.7&&!s.pat[e.i]){s.pat[e.i]=1;s.bc[e.i]=-1;A.ses('thud');A.yenile()}
   if(oldu(ex,s)){if(s.t>1.6)s.mesgul=0}else if(s.t>2.1&&!s.son){s.son=1;A.yanlis(s.pat[e.i]?'Fazla geldi, lamba bozuldu. Bir pil çıkar.':'Lamba sönük yandı. Bir pil daha ekle.')}
   if(s.son&&s.t>2.6){s.son=0;s.mesgul=0;s.pat[e.i]=0;s.v[g.E.find(e=>e.k==='dugme').i]=0;A.yenile()}return}
  if(!ex.tepsi||A.izle||A_(ex))return;
  const kotu=g.E.filter(e=>e.k==='bos'&&s.v[e.i]!=null&&MAD[s.v[e.i]][1]==null);
  if(kotu.length&&s.t>1.1&&!g.E.some(e=>e.k==='bos'&&s.v[e.i]==null)){A.yanlis(this.soz(ex,s));kotu.forEach(e=>{s.v[e.i]=null;s.ti[e.i]=null});s.t=0;A.yenile()}}};
/* Elemanın sıra numarası ve yeri: DVR.no(ex,'dugme',1) → ikinci düğme; DVR.nokta(ex,no) → [x,y] */
const no=(ex,k,n)=>{const L=geo(ex).E.filter(e=>e.k===k);return L[n||0].i},nokta=(ex,i)=>{const e=geo(ex).E[i];return[e.x,e.y]};
window.DVR={MAD,geo,hesap,calisan,no,nokta,ampul,alici,karis,carpi,damga,zemin,pilCiz};

/* ================= PİLLİ OYUNCAK ================= */
/* (0,0) oyuncağın yerdeki ortası; yuva pil penceresidir. u: çalışma (0..1), g: geçen süre */
const TEKER=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#3A392F" ${S3}/><circle cx="${x}" cy="${y}" r="${r*.45}" fill="${GK.steel}" ${S2}/>`;
const OYU={
 araba:{y:[2,-45],ciz:(u)=>`<path d="M-74 -18V-46Q-74 -62 -58 -64L-40 -66L-22 -94H26L48 -66L66 -62Q78 -58 78 -44V-18Z" fill="${GK.red}" ${S3}/><path d="M-26 -68L-15 -86H-1V-68ZM7 -86H21L34 -68H7Z" fill="#CFE6EE" ${S2}/><circle cx="71" cy="-46" r="7" fill="${u>.1?'#FFE58A':'#8A8779'}" ${S2}/>${TEKER(-44,-16,16)}${TEKER(46,-16,16)}`},
 robot:{y:[0,-42],ciz:(u)=>`<path d="M-24 -6V-18M24 -6V-18" stroke="${I}" stroke-width="16" stroke-linecap="round"/><rect x="-54" y="-74" width="108" height="60" rx="15" fill="${GK.steel}" ${S3}/><rect x="-40" y="-130" width="80" height="50" rx="16" fill="${GK.olive}" ${S3}/><path d="M0 -130V-142" stroke="${I}" stroke-width="5"/><circle cy="-144" r="6" fill="${u>.1?'#7CCB6A':'#8C8577'}" ${S3}/>${[-17,17].map(x=>u>.1?`<circle cx="${x}" cy="-108" r="9" fill="${GK.gold}" ${S2}/><circle cx="${x+2}" cy="-110" r="2.500" fill="#fff"/>`:`<path d="M${x-9} -107H${x+9}" stroke="${GK.cream}" stroke-width="5" stroke-linecap="round"/>`).join('')}<path d="${u>.1?'M-11 -95Q0 -86 11 -95':'M-9 -93H9'}" fill="none" stroke="${GK.cream}" stroke-width="4" stroke-linecap="round"/>`},
 fan:{y:[0,-26],ciz:(u,g)=>`<path d="M0 -40V-70" stroke="${I}" stroke-width="12"/><rect x="-54" y="-50" width="108" height="48" rx="14" fill="${GK.gold}" ${S3}/><circle cy="-104" r="42" fill="#EAF2F2" ${S3}/><g transform="translate(0 -104) rotate(${f1(g*900%360)})">${[0,120,240].map(r=>`<path d="M0 -3Q20 -20 11 -36Q-9 -38 -11 -20Z" transform="rotate(${r})" fill="${GK.blue}" ${W2}/>`).join('')}</g><circle cy="-104" r="7" fill="${GK.ember}" ${S2}/>`},
 lamba:{y:[0,-26],ciz:(u)=>`<rect x="-54" y="-50" width="108" height="48" rx="14" fill="${GK.terra}" ${S3}/><g transform="translate(0 -46) scale(.94)">${ampul(u)}</g>`}};
const yuvaCiz=(x,y,p,l,z)=>`<g transform="translate(${x} ${y}) scale(${z||1})"><rect x="-42" y="-19" width="84" height="38" rx="9" fill="#2C2B22" ${S3}/>${p?`<g transform="scale(.82)">${p==='pil'?pilCiz(l):p==='pilbos'?pilCiz(Math.min(l,.08)):''}</g>${/^pil/.test(p)?'':`<g transform="rotate(${p==='kasik'?48:0}) scale(.5)">${iaRes(p)}</g>`}`:`<rect x="-34" y="-12" width="68" height="24" rx="5" fill="none" stroke="${GK.ember}" stroke-width="3" stroke-dasharray="6 5"/>`}</g>`;
const ESY={pil:'Pil',pilbos:'Bitmiş pil',kasik:'Kaşık',tuy:'Tüy',top:'Top',silgi:'Silgi',elma:'Elma',corap:'Çorap'};
const tepsiCiz=(L,H,kul)=>tepsi(H+2,76)+L.map((m,i)=>{const x=TX(L.length,i);return kul(i)?'':`<g data-k="t${i}" data-d aria-label="${ESY[m]||m}"><rect x="${f1(x-38)}" y="${H+6}" width="76" height="68" fill="transparent"/><g transform="translate(${f1(x)} ${H+40}) scale(${m==='pil'?1:m==='pilbos'?1:.66})">${m==='pil'?pilCiz(1):iaRes(m)}</g></g>`}).join('');
OYN.oyuncak={yuk:ex=>ex.tepsi?292:210,kes:()=>210,ip:'Pili yuvaya koy.',
 coz:ex=>['t'+ex.tepsi.indexOf('pil')],
 bas:ex=>({p:ex.guc===1||ex.guc===2?'pil':null,l:ex.guc===2?.55:1,u:0,g:0,x:0,t:0,bs:0,on:0}),
 bitti:(s,ex)=>s.p==='pil'&&s.on&&s.t>1.7,
 parmak(s,ex,m){if(!ex.tepsi||s.p)return null;const n=ex.tepsi.length,i=m>=2||n===1||!s.den?m>=2||n===1?ex.tepsi.indexOf('pil'):0:null;return i==null?null:{x:TX(n,i),y:250,x2:ex.ne==='araba'?92:180,y2:130}},
 dokun(s,k,A,ex){if(k==='git'){s.bs=.45;s.on=1;s.t=0;A.ses('click');return}if(s.p)return;const i=+k.slice(1);s.den=1;s.p=ex.tepsi[i];s.i=i;s.t=0;s.on=1;s.l=1;s.mesgul=s.p==='pil'?0:1;A.ses(s.p==='pil'?'on':'pick')},
 ciz(s,ex){const O=OYU[ex.ne],ar=ex.ne==='araba',x=ar?90:180;return dunya(this.yuk(ex),172,'atolye')+(ar?`<path d="M296 172V84" stroke="${I}" stroke-width="6" stroke-linecap="round"/><path d="M296 86L266 98L296 110Z" fill="${GK.green}" ${S3}/>`:'')+`<g data-a="pk">${Anka(ar?328:62,176,ar?58:76,'happy')}</g>`+golge(x,176,ar?0:56)+`<g data-a="oy" transform="translate(${x} 172)"></g>`+(ex.tepsi?tepsiCiz(ex.tepsi,210,i=>s.p&&s.i===i):'')},
 hareket(svg,s,dt,A,ex){const O=OYU[ex.ne],ar=ex.ne==='araba',ok=s.p==='pil'&&s.on&&s.l>.03||s.p==='pilbos'&&s.on&&s.t<.45;s.t+=dt;s.bs=Math.max(0,s.bs-dt);
  if(ok&&!s.cal){s.cal=1;A.ses('motor')}const guc=ok?(ex.guc===2?cl(s.l*2.4,.12,1):1):0;s.u+=(guc-s.u)*Math.min(1,dt*(ok?9:4));if(s.u<.02)s.u=0;s.g+=dt*s.u;if(ex.guc===2&&ok)s.l=Math.max(0,s.l-dt*.25);
  if(s.p&&s.p!=='pil'&&s.on&&s.t>1.15){A.yanlis('');s.p=null;s.on=0;s.mesgul=0;s.cal=0;A.yenile();return}
  if(ar)s.x=Math.min(118,s.x+dt*s.u*115);const zp=ar?(s.u&&s.x<118?Math.sin(s.g*40)*1.200:0):ex.ne==='robot'?-Math.abs(Math.sin(s.g*7))*13:0,don=ex.ne==='robot'?Math.sin(s.g*7)*5:0,tk=s.bs>0&&!ok?Math.sin(s.bs*60)*2:0,fir=s.p&&!/^pil/.test(s.p)&&s.t>.55?(s.t-.55)*150:0;
  const n=q(svg,'oy');if(n){n.innerHTML=O.ciz(s.u,s.g)+yuvaCiz(O.y[0],O.y[1],fir?null:s.p,s.l)+(fir?`<g transform="translate(${f1(fir*.5)} ${f1(O.y[1]-fir)}) rotate(${f1(fir*4)}) scale(.5)">${iaRes(s.p)}</g>`:'');T(n,`translate(${f1((ar?90:180)+s.x+tk)} ${f1(172+zp)}) rotate(${f1(don)})`)}
  const r=ok?'cheer':s.on&&s.t>.5?'sad':'happy';if(r!==s.ruh){s.ruh=r;const a=q(svg,'pk');if(a)a.innerHTML=Anka(ar?328:62,176,ar?58:76,r)}}};

/* Üç oyuncak, üç yuva */
const RX3=[66,180,294];
OYN.raf={H:300,ip:'Pilleri yuvalara koy.',coz:ex=>ex.tepsi.map((m,i)=>m==='pil'?'t'+i:null).filter(Boolean),
 bas:()=>({p:[null,null,null],i:[null,null,null],u:[0,0,0],g:[0,0,0],t:0,at:[0,0,0]}),bitti:s=>s.p.every(p=>p==='pil')&&s.t>1.2,
 parmak(s,ex,m){if(s.den&&m<1)return null;const b=s.p.indexOf(null),i=ex.tepsi.findIndex((x,i)=>x==='pil'&&!s.i.includes(i));return b<0||i<0?null:{x:TX(ex.tepsi.length,i),y:258,x2:RX3[b],y2:152}},
 dokun(s,k,A,ex,B){const i=+k.slice(1);if(s.i.includes(i))return;let b=s.p.map((p,j)=>p?-1:j).filter(j=>j>=0);if(!b.length)return;if(B)b.sort((m,n)=>Math.abs(RX3[m]-B.x)-Math.abs(RX3[n]-B.x));b=b[0];s.den=1;s.p[b]=ex.tepsi[i];s.i[b]=i;s.at[b]=0;s.t=0;A.ses(s.p[b]==='pil'?['motor','on','coin'][b]:'pick')},
 ciz(s,ex){return `<rect width="360" height="300" fill="#F1E2BF"/><rect y="150" width="360" height="150" fill="#C99E6C"/><path d="M0 178H360" stroke="${I}" stroke-width="3"/><rect x="0" y="172" width="360" height="12" fill="#B98A4E" ${S2}/>`+ex.liste.map((n,j)=>`<g data-a="o${j}" transform="translate(${RX3[j]} 172) scale(.86)"></g>`).join('')+tepsiCiz(ex.tepsi,216,i=>s.i.includes(i))},
 hareket(svg,s,dt,A,ex){s.t+=dt;ex.liste.forEach((n,j)=>{const ok=s.p[j]==='pil'||s.p[j]==='pilbos'&&s.at[j]<.4;if(s.p[j])s.at[j]+=dt;s.u[j]+=((ok?1:0)-s.u[j])*Math.min(1,dt*8);if(s.u[j]<.02)s.u[j]=0;s.g[j]+=dt*s.u[j];
  if(s.p[j]&&s.p[j]!=='pil'&&s.at[j]>1.1){s.p[j]=null;s.i[j]=null;A.yanlis('');A.yenile();return}
  const O=OYU[n],e=q(svg,'o'+j),fir=s.p[j]&&!/^pil/.test(s.p[j])&&s.at[j]>.5?(s.at[j]-.5)*140:0;if(e){e.innerHTML=O.ciz(s.u[j],s.g[j])+yuvaCiz(O.y[0],O.y[1],fir?null:s.p[j],1)+(fir?`<g transform="translate(${f1(fir*.4)} ${f1(O.y[1]-fir)}) rotate(${f1(fir*4)}) scale(.5)">${iaRes(s.p[j])}</g>`:'');T(e,`translate(${RX3[j]} ${f1(172-(n==='robot'?Math.abs(Math.sin(s.g[j]*7))*10:0))}) scale(.86)`)}})}};

/* ================= GÜVENLİK ================= */
/* Kıvılcım saçan kopuk kablo, priz, suya düşmüş kablo. (0,0) yerdeki ortası, a: elektrik var mı */
const kiv=(x,y,t)=>`<g transform="translate(${x} ${y}) rotate(${Math.floor(t*9)*47}) scale(${.8+.35*Math.abs(Math.sin(t*17))})"><path d="M0 -16L4 -5L15 -7L7 1L13 10L3 6L-2 16L-5 5L-16 6L-7 -1L-13 -10L-4 -6Z" fill="#FFE24D" stroke="${GK.ember}" stroke-width="2.500" stroke-linejoin="round"/></g>`;
const TEH={
 kopuk:(a,t)=>`<path d="M-52 -118V-34Q-52 -8 -30 -8Q-14 -8 -8 -14" fill="none" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M-52 -118V-34Q-52 -8 -30 -8Q-14 -8 -8 -14" fill="none" stroke="#5A584C" stroke-width="7" stroke-linecap="round"/><path d="M-8 -14L4 -22M-8 -14L6 -13M-8 -14L2 -5" stroke="#C9772B" stroke-width="4" stroke-linecap="round"/>${a?kiv(16,-18,t):''}`,
 priz:(a)=>`<g transform="translate(-14 -74) scale(.92)">${RES.priz()}</g>`,
 su:(a,t)=>`<ellipse cx="-4" cy="2" rx="60" ry="13" fill="#6FB3D9" ${S3}/><path d="M-30 0Q-16 -5 0 -2M14 4Q26 6 34 2" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-56 -118V-40Q-54 -6 -14 -4" fill="none" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M-56 -118V-40Q-54 -6 -14 -4" fill="none" stroke="#5A584C" stroke-width="7" stroke-linecap="round"/><path d="M-14 -4L0 -8M-14 -4L-2 2" stroke="#C9772B" stroke-width="4" stroke-linecap="round"/>${a?kiv(8,-8,t):''}`};
const BUYUK=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-14 -2V-56M14 -2V-56" stroke="${I}" stroke-width="25" stroke-linecap="butt"/><path d="M-14 -4V-56M14 -4V-56" stroke="${GK.blue}" stroke-width="19"/><path d="M-26 0H-3M3 0H26" stroke="${I}" stroke-width="9" stroke-linecap="round"/><g transform="translate(0 -92)">${RES.yetiskin()}</g></g>`;
OYN.uzak={H:216,ip:'Anka\'yı büyüğün yanına götür.',coz:()=>['anka'],bas:()=>({x:150,g:0,t:0,on:1,sg:0}),bitti:s=>s.sg>1.3,
 parmak:s=>s.g?null:{x:150,y:150,x2:236,y2:150},
 dokun(s,k,A){if(s.g)return;s.g=1;s.t=0;A.ses('whoosh')},
 ciz(s,ex){return `<rect width="360" height="216" fill="#F1E2BF"/><rect y="176" width="360" height="40" fill="#C99E6C"/><path d="M0 176H360" stroke="${I}" stroke-width="3"/><ellipse cx="72" cy="190" rx="66" ry="14" fill="#E2896B" ${S3}/><ellipse cx="72" cy="190" rx="50" ry="9" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="9 7"/><ellipse cx="282" cy="190" rx="74" ry="14" fill="#9DBF72" ${S3}/><ellipse cx="282" cy="190" rx="58" ry="9" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="9 7"/><g data-a="te" transform="translate(76 176)"></g>${BUYUK(316,190,1)}<g data-a="tk"></g><g data-k="anka" data-d aria-label="Anka"><g data-a="an"><rect x="-44" y="-84" width="88" height="96" fill="transparent"/><g data-a="ai">${Anka(0,8,74,s.sg?'cheer':s.g?'wow':'sad')}</g></g></g>`},
 hareket(svg,s,dt,A,ex){s.t+=dt;if(s.g&&s.x<244){s.x=Math.min(244,s.x+dt*130);if(s.x>=244){s.sg=.01;s.on=0;A.ses('on');A.yenile();return}}if(s.sg)s.sg+=dt;
  T(q(svg,'an'),`translate(${f1(s.x)} ${f1(178-(s.g&&!s.sg?Math.abs(Math.sin(s.t*13))*12:0))})`);const n=q(svg,'te');if(n)n.innerHTML=TEH[ex.tehlike](s.on,s.t);
  const k=q(svg,'tk');if(k)k.innerHTML=s.sg>.15?`<g transform="translate(76 104) scale(${f1(Math.min(1,(s.sg-.15)*4)*10)/10})"><path d="M0 -56L50 -36Q50 24 0 52Q-50 24 -50 -36Z" fill="${GK.green}" ${S3}/><path d="M-20 0L-5 17L22 -18" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>`:''}};

/* Güvenli yoldan yürü: odadaki kareler yukarıdan görünür */
const KC=(c,r)=>[70+c*110,214-(2-r)*0-(2-r)*66];
OYN.kacin={H:296,ip:'Güvenli karelere dokun.',coz:ex=>ex.oda.map((l,r)=>['h'+r+[...l].indexOf('.')]).flat().reverse(),
 bas:ex=>({r:ex.oda.length,c:1,x:180,y:276,t:0,hop:1,dr:null,dt:0}),bitti:s=>s.r<0&&s.t>1.1,
 parmak(s,ex,m){if(s.r<=0||s.den&&m<1)return null;const p=KC([...ex.oda[s.r-1]].indexOf('.'),s.r-1);return{x:p[0],y:p[1]}},
 dokun(s,k,A,ex){if(s.mesgul)return;const r=+k[1],c=+k[2];if(r!==s.r-1)return;s.den=1;if(ex.oda[r][c]!=='.'){s.dr=[r,c];s.dt=1.1;s.mesgul=1;A.yanlis('');return}s.r=r;s.c=c;s.ox=s.x;s.oy=s.y;s.hop=0;s.t=0;s.mesgul=1;A.ses('tap')},
 ciz(s,ex){const B={k:'kopuk',p:'priz',s:'suk'};let o=`<rect width="360" height="296" fill="#9DBF72"/><rect x="0" y="48" width="360" height="248" fill="#E8D3A6"/><path d="M0 48H360" stroke="${I}" stroke-width="3"/><g transform="translate(180 26) scale(.5)">${RES.yetiskin()}</g>`;
  ex.oda.forEach((l,r)=>[...l].forEach((k,c)=>{const [x,y]=KC(c,r),ak=r===s.r-1&&s.hop>=1;o+=`<g ${ak?`data-k="h${r}${c}" aria-label="${k==='.'?'Güvenli kare':'Tehlikeli kare'}"`:''}><rect x="${x-51}" y="${y-30}" width="102" height="60" rx="12" fill="${k==='.'?ak?'#FFF3C4':'#F6EDD6':'#EFBFA6'}" stroke="${ak&&k==='.'?GK.ember:I}" stroke-width="3" ${ak&&k==='.'?'':''}/>${k==='.'?`<path d="M${x-9} ${y+6}l9 -11 9 11" fill="none" stroke="${GK.line}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`:`<g transform="translate(${x} ${y}) scale(.5)">${k==='s'?`<g transform="scale(1.100) translate(0 26)">${TEH.su(0,0).replace(/M-56 -118V-40/g,'M-56 -52V-40')}</g>${`<path d="M44 -46L33 -26H42L35 -10L55 -33H46L53 -46Z" fill="${GK.yellow}" ${S2}/>`}`:iaRes(B[k])}</g>`}</g>`}));
  return o+`<g data-a="dur"></g><g data-a="an"><g data-a="ai">${Anka(0,16,56,s.r<0?'cheer':s.dr?'wow':'happy')}</g></g>`},
 hareket(svg,s,dt,A,ex){s.t+=dt;if(s.hop<1){s.hop=Math.min(1,s.hop+dt*2.8);const [hx,hy]=s.r<0?[118,30]:KC(s.c,s.r),u=s.hop;s.x=s.ox+(hx-s.ox)*u;s.y=s.oy+(hy-s.oy)*u;if(s.hop>=1){if(s.r===0){s.r=-1;s.ox=s.x;s.oy=s.y;s.hop=0;s.t=0;return}s.mesgul=0;if(s.r<0)A.ses('coin');A.yenile();return}}
  const z=s.hop<1?Math.sin(s.hop*Math.PI)*22:0;let sx=0;if(s.dr){s.dt-=dt;sx=Math.sin(s.dt*30)*3;if(s.dt<=0){s.dr=null;s.mesgul=0;A.yenile();return}}
  T(q(svg,'an'),`translate(${f1(s.x+sx)} ${f1(s.y-z)})`);const d=q(svg,'dur');if(d)d.innerHTML=s.dr?(([x,y])=>`<g transform="translate(${x} ${y}) scale(.66)">${RES.dur()}</g>`)(KC(s.dr[1],s.dr[0])):''}};

/* Islak eli kurula */
OYN.kurula={H:250,ip:'Havluyu elin üstünde gezdir.',coz:()=>Array(5).fill('havlu'),bas:()=>({y:0,dx:0,dy:0,px:0,py:0,s:0,t:0}),bitti:s=>s.y>=1&&s.t>1,
 parmak:s=>s.y>0&&s.y<.3||s.y>=1?null:{x:292,y:150,x2:176,y2:128},
 dokun(s,k,A){if(s.y>=1)return;s.y=Math.min(1,s.y+.21);s.s=1;s.t=0;A.ses('whoosh');if(s.y>=1)A.ses('coin')},
 cek(s,k,dx,dy,A){if(s.y<1&&Math.hypot(292+dx-172,150+dy-128)<92){s.y=Math.min(1,s.y+Math.hypot(dx-s.dx,dy-s.dy)/620);s.t=0;if(s.y>=1)A.ses('coin')}s.dx=dx;s.dy=dy},birak(s){s.dx=0;s.dy=0},iptal(s){s.dx=0;s.dy=0},
 ciz(s){return `<rect width="360" height="250" fill="#CFE0D6"/><rect y="208" width="360" height="42" fill="#B8C9A9"/><path d="M0 208H360" stroke="${I}" stroke-width="3"/><g data-a="ank">${Anka(52,212,76,s.y>=1?'cheer':'happy')}</g><g transform="translate(160 122) scale(2.500)">${IA_EL}</g><g data-a="dm"></g><g data-k="havlu" data-c aria-label="Havlu"><g data-a="hv"><circle r="52" fill="transparent"/>${RES.havlu()}</g></g>`},
 hareket(svg,s,dt,A){s.t+=dt;s.s=Math.max(0,s.s-dt*1.7);const tx=s.dx||(s.s>0?-112+Math.sin(s.s*20)*26:0),ty=s.dx||s.dy?s.dy:s.s>0?-16:0;s.px+=(tx-s.px)*Math.min(1,dt*16);s.py+=(ty-s.py)*Math.min(1,dt*16);T(q(svg,'hv'),`translate(${f1(292+s.px)} ${f1(150+s.py)})`);
  const D=[[150,84],[196,122],[136,138],[176,168],[112,150],[204,166],[158,116],[132,180],[186,196]],n=Math.ceil((1-s.y)*D.length),d=q(svg,'dm');if(d&&s.n!==n+'/'+!!s.y){s.n=n+'/'+!!s.y;d.innerHTML=D.slice(0,n).map(([x,y])=>`<path d="M${x} ${y-13}Q${x+12} ${y+3} ${x} ${y+10}Q${x-12} ${y+3} ${x} ${y-13}Z" fill="#6FB3D9" stroke="${GK.blue}" stroke-width="2.500"/>`).join('')}
  if(s.y>=1&&!s.sv){s.sv=1;A.yenile()}else if(d&&s.y>=1&&!d.firstChild)d.innerHTML=[[118,92],[214,104],[206,186]].map(([x,y])=>yzStar(x,y,11)).join('')}};

/* Eski iki sahnede (dugme, gece) ışık yanınca ekrana yayılan kenar renkleri de değişsin */
['dugme','gece'].forEach(ad=>{const D=OYN[ad],h=D.hareket;D.hareket=function(svg,s,dt,A,ex){h.call(this,svg,s,dt,A,ex);const on=!!s.on;if(s._z!==on){s._z=on;zemin(svg,on?'#F1E2BF':'#2C3452',on?'#C99E6C':'#3B3A4E')}}});

/* ================= DERSLER ================= */
const EH=[['evet','Evet'],['hayir','Hayır']],YN=[['lamba:on','Yanar'],['lamba','Yanmaz']],DN=[['vantilator:on','Döner'],['vantilator','Durur']];
const ak=(q,o)=>Object.assign({t:'oyna',q,sahne:'akim'},o);
const as=(q,o,opts,a,oynat,neden,x)=>Object.assign({t:'sor',q,sahne:'akim',opts,sabit:1,a,oynat,neden,sure:2000},o,x);
const oy=(q,ne,o)=>Object.assign({t:'oyna',q,sahne:'oyuncak',ne,tepsi:['pil']},o);

dersYaz('ei1',{v:2,is:'Oyuncakları uyandıralım!',ogren:[['pil','Pil güç verir'],['fener:on','Pil var, yanar'],['pilbos','Pil biter']],ex:[
 {t:'oyna',q:'Feneri yak!',sahne:'pil',tip:'Pil güç verir.'},
 oy('Robotu uyandır!','robot',{tip:'Pil güç verir.'}),
 {t:'sor',q:'Pili yok. Araba gider mi?',sahne:'oyuncak',ne:'araba',guc:0,opts:EH,sabit:1,a:1,oynat:['git'],sure:1500,neden:'Pil yoksa güç yok.'},
 {t:'kelime',ad:'Pil',p:'Pil, oyuncağa güç verir.',sahne:'oyuncak',ne:'robot',guc:1,oynat:['git'],sure:2400},
 {t:'sor',q:'Pil taktık. Şimdi gider mi?',sahne:'oyuncak',ne:'araba',guc:1,opts:EH,sabit:1,a:0,oynat:['git'],sure:2000,neden:'Pil güç verdi, araba gitti.'},
 oy('Pervaneye hangisi güç verir?','fan',{tepsi:['kasik','pil','tuy'],tip:'Fenere ne takmıştın?'}),
 {t:'evet',q:'Pille çalışır mı?',kart:[['fener','Fener',true],['top','Top',false],['kumanda','Kumanda',true],['kasik','Kaşık',false],['robot','Oyuncak robot',true]],tip:'Güç isteyen eşya pil ister.'},
 {t:'sor',q:'Pili bitince robot ne yapar?',sahne:'oyuncak',ne:'robot',guc:2,opts:[['robot','Hep oynar'],['robotuyku','Uyur']],sabit:1,a:1,oynat:['git'],sure:4200,neden:'Pilin gücü bitti, robot durdu.'},
 oy('Dolu pili bul, robotu uyandır!','robot',{tepsi:['pilbos','pil'],tip:'Dolu pilin çizgisi yeşil ve uzun.'}),
 {t:'sec',q:'Hangi pil dolu?',kart:[['pilbos','Bitmiş'],['pildolu','Dolu']],a:1,tip:'Dolu pilin çizgisi uzun.'},
 {t:'oyna',boss:true,q:'Bütün oyuncaklara pil tak!',sahne:'raf',liste:['fan','robot','lamba'],tepsi:['pil','pilbos','pil','pil'],tip:'Kırmızı çizgili pil bitmiştir.'}]});
RES.robotuyku=()=>`<g transform="translate(0 12)">${yzBot(0,0,1.12,{off:1})}</g><path d="M30 -34H42L30 -20H42" fill="none" stroke="${GK.blue}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;

const GU={guvenlik:true};
dersYaz('ei2',{v:2,title:'Dikkat, elektrik!',is:'Kendimizi nasıl koruruz?',ogren:[['yasak:priz','Dokunma'],['yetiskin','Büyüğe söyle'],['havlu','Elini kurula']],ex:[
 {t:'oyna',...GU,q:'Kablo kopmuş! Anka\'yı uzaklaştır!',sahne:'uzak',tehlike:'kopuk',tip:'Büyüğün yanı güvenli.'},
 {t:'gor',...GU,q:'Üç kural var. Dokun, dinle.',kart:[['yasak:priz','Priz','Prize asla dokunma!'],['yasak:kopuk','Kopuk kablo','Kopuk kabloya asla dokunma!'],['yasak:islak','Islak el','Islak elle elektrikli eşyaya dokunma!']]},
 {t:'sor',...GU,q:'Anka priz gördü. Ne yapsın?',sahne:'uzak',tehlike:'priz',opts:[['yetiskin','Büyüğün yanına gitsin'],['parmak','Elini uzatsın']],a:0,oynat:['anka'],sure:2300,neden:'Prize dokunulmaz. Büyüğün yanı güvenli.',tip:'Priz oyuncak değildir.'},
 {t:'evet',...GU,q:'Güvenli mi?',kart:[['fener:on','Feneri yakmak',true],['priz:el','Prize dokunmak',false],['robot','Pilli robotla oynamak',true],['kopuk','Kopuk kabloyu tutmak',false]],tip:'Priz ve kopuk kablo çok tehlikelidir.'},
 {t:'kelime',ad:'Dur, uzaklaş, söyle!',p:'Tehlike görünce dokunma, büyüğe söyle.',sahne:'uzak',tehlike:'su',oynat:['anka'],sure:2500},
 {t:'oyna',...GU,q:'Güvenli eşyaları topla!',sahne:'topla',liste:[['robot','Pilli robot',1],['priz','Priz',0],['top','Top',1],['fener','Fener',1],['kopuk','Kopuk kablo',0],['kitap','Kitap',1]],tip:'Şimşek varsa dokunma.'},
 {t:'oyna',...GU,q:'Ellerin ıslak. Kurula!',sahne:'kurula',tip:'Havluyu elin üstünde gezdir.'},
 {t:'sor',...GU,q:'Islak elle düğmeye basılır mı?',res:'islak',opts:EH,sabit:1,a:1,neden:'Su elektriği geçirir. Önce elini kurula.',tip:'Su ile elektrik yan yana gelmez.'},
 {t:'sira',...GU,q:'Kablo kopuk! Sırayla ne yaparsın?',kart:[['dur','Dur, dokunma'],['anka','Uzaklaş'],['yetiskin','Büyüğe söyle']],tip:'Önce dur, sonra uzaklaş.'},
 {t:'sec',...GU,q:'Top prizin yanında. Ne yaparsın?',kart:[['yetiskin','Büyükten isterim'],['parmak','Elimi uzatırım']],a:0,tip:'Priz yakınsa büyük yardım eder.'},
 {t:'oyna',...GU,boss:true,q:'Anka\'yı güvenli yoldan götür!',sahne:'kacin',oda:['kp.','.sk','p.k'],tip:'Şimşek olan yere basma.'}]});

dersYaz('ei3',{v:2,title:'Yolu tamamla',is:'Elektriğe yol yapalım!',ogren:[['devre:lamba','Yol tam'],['devreKopuk:lamba','Yol kopuk']],ex:[
 ak('Yolu tamamla, lamba yansın!',{dal:[['lamba','bos']],tip:'Yol tam olunca elektrik dolaşır.'}),
 as('Yol kopuk. Lamba yanar mı?',{dal:[['lamba']],sag:'kopuk',pilyok:1},YN,1,['pil'],'Yol kopuk, elektrik geçemedi.'),
 as('Yol tam. Lamba yanar mı?',{dal:[['lamba']],pilyok:1},YN,0,['pil'],'Yol tam, elektrik dolaştı.'),
 {t:'kelime',ad:'Elektriğin yolu',p:'Pilden çıkar, dolaşır, pile döner.',sahne:'akim',dal:[['lamba']],pilyok:1,oynat:['pil'],sure:3200},
 ak('Pervaneyi döndür!',{dal:[['bos','fan']],sag:'bos',sol:'bos',tip:'Bütün boşlukları kapat.'}),
 {t:'sor',q:'Yol nerede kopuk?',sahne:'akim',dal:[['lamba','duz']],sol:'kopuk',pilyok:1,yer:[[42,140,'Sol yan',34],[226,94,'Üst',34],[318,140,'Sağ yan',34]],a:0,oynat:['pil'],sure:2000,neden:'Elektrik oradan geçemedi.',tip:'Yolu parmağınla izle.'},
 ak('Mavi teli çıkar, pervane dursun!',{dal:[['fan','tel']],hedef:[0],tip:'Yol koparsa her şey durur.'}),
 as('Mavi teli çıkarırsak ne olur?',{dal:[['tel','lamba']]},YN,1,['e0'],'Yol koptu, elektrik durdu.',{tip:'Yol yine tam kalır mı?'}),
 {t:'oyna',q:'Telleri çevir, lamba yansın!',sahne:'telbul',boy:3,tohum:1,tip:'Yol pilden çıkıp pile dönmeli.'},
 {t:'sec',q:'Hangi lamba yanar?',kart:[['devreKopuk:lamba','Yol kopuk'],['devre:lamba0','Yol tam','devre:lamba']],a:1,tip:'Yol koparsa elektrik geçemez.'},
 ak('Lamba yansın, pervane dönsün!',{boss:true,dal:[['fan','bos','lamba']],sag:'bos',sol:'bos',pilyok:1,ankasiz:1,tip:'Pili de unutma.'})]});

const ikiDal=(o)=>Object.assign({dal:[['lamba','dugme'],['fan','dugme']]},o);
dersYaz('ei4',{v:2,title:'Düğmeye bas',is:'Düğme içeride ne yapar?',ogren:[['dugme:on','Yol birleşir'],['dugme','Yol ayrılır']],ex:[
 {t:'oyna',q:'Işığı yak!',sahne:'dugme',tip:'Duvardaki düğmeye dokun.'},
 {t:'oyna',q:'Işığı kapat, Anka uyusun!',sahne:'dugme',hedef:'kapat',tip:'Düğmeye bir daha dokun.'},
 ak('Düğmeye bas, içini gör!',{dal:[['lamba','dugme']],tip:'Düğme yolu birleştirir.'}),
 {t:'kelime',ad:'Düğme',p:'Basınca yol birleşir. Yine basınca ayrılır.',sahne:'akim',dal:[['lamba','dugme']],oynat:['e1','e1'],ara:1900,sure:1300},
 as('Basınca pervane ne yapar?',{dal:[['dugme','fan']]},DN,0,['e0'],'Yol birleşti, pervane döndü.',{tip:'Yol birleşince elektrik dolaşır.'}),
 as('Bir daha basınca ne yapar?',{dal:[['dugme','fan']],kur:['e0']},DN,1,['e0'],'Yol ayrıldı, pervane durdu.',{tip:'Yol birleşik kalır mı?'}),
 {t:'oyna',q:'Zili çal!',sahne:'teli',tip:'Zilin telini parmağınla izle.'},
 {t:'sor',q:'Pervaneyi hangi düğme çalıştırır?',sahne:'akim',...ikiDal(),yer:[[226,74,'Üstteki düğme',32],[226,140,'Alttaki düğme',32]],a:1,oynat:['e3'],sure:1900,neden:'Alttaki düğme pervanenin yolunda.',tip:'Pervanenin yolunu izle.'},
 ak('Yalnız lamba yansın!',ikiDal({hedef:[1,0],tip:'Lambanın yolundaki düğmeyi bul.'})),
 {t:'evet',q:'Düğmesi var mı?',kart:[['fener','Fener',true],['karpuz','Karpuz',false],['kumanda','Kumanda',true],['kitap','Kitap',false],['vantilator','Pervane',true]],tip:'Açıp kapattığın eşyaları düşün.'},
 ak('Zil sussun, pervane dönsün!',{boss:true,dal:[['zil','dugme:1'],['fan','dugme']],hedef:[0,1],tip:'Önce zilin düğmesini bul.'})]});

const kop=(m,q,a,neden,o)=>as(q,Object.assign({dal:[['lamba']],sag:'bos:'+m,pilyok:1},o),YN,a,['pil'],neden,{tip:'Metal mi, değil mi?'});
dersYaz('ei5',{v:2,title:'Geçer mi?',is:'Elektrik nelerden geçer?',ogren:[['kasik','Metal: geçer'],['kasikp','Plastik: geçmez']],ex:[
 ak('Kaşığı boşluğa koy!',{dal:[['lamba','bos']],tepsi:['kasik'],tip:'Kaşık yolu tamamlar.'}),
 kop('silgi','Silgi koyduk. Lamba yanar mı?',1,'Silgi elektriği geçirmedi.'),
 kop('para','Metal para koyduk. Yanar mı?',0,'Para metal, elektrik geçti.'),
 {t:'kelime',ad:'Metal',p:'Elektrik metalden geçer.',sahne:'akim',dal:[['lamba']],sag:'bos:civi',pilyok:1,oynat:['pil'],sure:2800},
 kop('kasikp','Bu kaşık plastik. Yanar mı?',1,'Aynı kaşık ama plastik. Geçmedi.'),
 ak('Hepsini tek tek dene!',{dal:[['lamba','bos']],tepsi:['tahta','civi','silgi','para'],dene:1,tip:'Lamba yanarsa elektrik geçti.'}),
 {t:'evet',q:'Elektrik geçer mi?',kart:[['para','Metal para',true],['silgi','Silgi',false],['civi','Çivi',true],['tahta','Kuru tahta',false],['kasik','Metal kaşık',true]],tip:'Metaller elektriği geçirir.'},
 kop('folyo','Folyo da metal. Yanar mı?',0,'Folyo ince ama metal, geçti.'),
 {t:'sor',...GU,q:'Prize metal sokulur mu?',res:'yasak:priz',opts:EH,sabit:1,a:1,neden:'Asla! Priz çok tehlikeli. Hep uzak dur.',tip:'Prizle deney yapılmaz.'},
 ak('Hangi kaşık lambayı yakar?',{dal:[['lamba','bos']],tepsi:['kasikp','kasik'],tip:'Metal olanı seç.'}),
 ak('Boşlukları doldur, pervane dönsün!',{boss:true,dal:[['bos','fan','bos']],tepsi:['silgi','folyo','tahta','civi'],tip:'İki metal bul.'})]});

dersYaz('eig',{v:2,title:'Görev: Gece lambası',gorev:{h:'Gece lambası bozuldu',p:'Anka karanlıkta uyuyamıyor. Öğrendiklerinle lambayı tamir et.',son:'Lamba yandı, Anka mışıl mışıl uyudu.'},is:'Gece lambasını tamir edelim!',ogren:[['pil','Pil'],['devre:lamba','Tam yol'],['dugme:on','Düğme']],ex:[
 oy('Lambaya hangisi güç verir?','lamba',{tepsi:['corap','pil','elma'],tip:'Robotu ne uyandırmıştı?'}),
 as('Lamba yanar mı?',{dal:[['kopuk','lamba']],pilyok:1},YN,1,['pil'],'Yol kopuk, elektrik geçemedi.',{tip:'Yolu parmağınla izle.'}),
 ak('Yolu tamir et, lamba yansın!',{dal:[['bos','lamba','bos']],sol:'bos',tip:'Bütün boşlukları kapat.'}),
 {t:'evet',q:'Gece lambasına lazım mı?',kart:[['pil','Pil',true],['ayakkabi','Ayakkabı',false],['kablo','Tel',true],['dugme','Düğme',true],['karpuz','Karpuz',false]],tip:'Güç, yol ve düğme lazım.'},
 ak('Boşluğu metalle kapat!',{dal:[['lamba','bos']],tepsi:['tuy','kasikp','para'],tip:'Elektrik metalden geçer.'}),
 as('Basınca lamba ne olur?',{dal:[['lamba','dugme:1']]},YN,1,['e1'],'Yol ayrıldı, lamba söndü.',{tip:'Düğme şimdi yolu birleştiriyor.'}),
 {t:'sec',...GU,q:'Lambanın kablosu kopmuş. Ne yaparsın?',kart:[['kopuk','Tutarım'],['yetiskin','Büyüğe söylerim']],a:1,tip:'Kopuk kabloya dokunma.'},
 ak('Zil sussun, lamba yansın!',{dal:[['zil','dugme:1'],['lamba','dugme']],hedef:[0,1],tip:'Yolu parmağınla izle.'}),
 {t:'oyna',boss:true,q:'Anka karanlıktan korktu. Lambayı yak!',sahne:'gece',tip:'Pili tak, teli bağla, düğmeye bas.'}]});

kupaYaz('ei0',[
 {t:'sec',q:'Fenere ne takılır?',kart:[['kasik','Kaşık'],['pil','Pil'],['tuy','Tüy']],a:1,tip:'Güç veren hangisi?'},
 as('Lamba yanar mı?',{dal:[['lamba']],sol:'kopuk',pilyok:1},YN,1,['pil'],'Yol kopuk, elektrik geçemedi.',{tip:'Yolu parmağınla izle.'}),
 as('Basınca pervane ne yapar?',{dal:[['fan','dugme']]},DN,0,['e1'],'Yol birleşti, pervane döndü.',{tip:'Düğme yolu birleştirir.'}),
 {t:'sec',...GU,q:'Kopuk kablo gördün. Ne yaparsın?',kart:[['yetiskin','Büyüğe söylerim'],['parmak','Dokunurum']],a:0,tip:'Dokunma, uzaklaş.'},
 kop('civi','Çivi koyduk. Lamba yanar mı?',0,'Çivi metal, elektrik geçti.'),
 {t:'evet',q:'Pille çalışır mı?',kart:[['kumanda','Kumanda',true],['kitap','Kitap',false],['robot','Oyuncak robot',true]],tip:'Güç isteyen eşya pil ister.'}]);

{const u=U.find(u=>u.id==='ei0');u.guide=[{h:'Oyna ve gör',p:'Az okuma var. Dokun, dene, ne olduğuna bak. Hoparlöre dokunursan soruyu okurum.'},{h:'Önce güvenlik',p:'Deneyleri uygulamada yap. Gerçek pilli deneyler için bir büyükten yardım iste. <b>Prize asla dokunma.</b>'}];
 u.gloss=[['Pil','Oyuncaklara güç veren küçük kutu.','Fenerin pili'],['Düğme','Elektriğin yolunu birleştiren ve ayıran parça.','Işık düğmesi'],['Metal','Elektriği geçiren madde.','Metal kaşık, çivi, para'],['Priz','Duvardaki elektrik yeri. Çocuklar dokunmaz!']]}
})();
