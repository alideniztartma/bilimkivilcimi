/* #BilimKıvılcımı · Elektronik 2. ünite (ek2, Elektrik Devrelerinin Temelleri): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Canlı devre js/u/ei0.js içindeki akim sahnesidir; ilk iki sahne onu içinde çalıştırır, akım ve parlaklık orada gerçekten hesaplanır.
   alicitak  Yuvaya lamba, pervane ya da zil tak, ne yaptığını gör. {alet:['lamba','fan','zil'], amac:'hepsi'|'zil'}  tuşlar t0..
   lambalar  Lamba ekle, sök, geri tak. {tur:'seri'|'paralel', say:2 (seride kaç lamba, paralelde kaç duy), dolu?:[1,0] (paralelde takılı olanlar),
             amac:'ekle' (seride enson kadar lamba ekle, paralelde bütün duyları doldur)|'sok'|'tam' (pil ekle, tam parlasın), enson?:3}
             tuşlar l0,l1.. lambayı sök ya da tak · ekle (seriye lamba) · parti, peksi (pil ekle, çıkar)
   zincir    Tek yollu ışık zinciri. Teli kopuk lambayı bul, değiştir. {adet:5, bozuk:[2], anahtar?:1 (açık başlar)}  tuşlar l0.. an
   pilyaris  İki devrenin pili yan yana boşalır; hız çekilen akımla orantılıdır. {solda:'tek'|'seri'|'paralel', sagda:..}  tuş git
   sema      Solda gerçek devre, sağda çizimi. {eksik:['lamba','dugme','pil'], sec:['lamba','pil','pilters',..]} simgeyi seç, çizim tamamlansın. tuşlar t0..
             {oku:1, anah:[1] ya da [1,0]} gerçek devre perdenin arkasında, tuş ac perdeyi kaldırır. (1 kapalı, 0 açık anahtar)
   agacev    Ağaç evde okuma ve merdiven lambası. {bag:'seri'|'paralel'|null, amac:'gor'|'kur', anaAcik?:1, bozuk?:1 (merdiven lambası bozuk)}
             tuşlar seri paralel git (dene) ana (ortak anahtar) oku, merd (lambayı sök, tak)
   RES: simge:pil|pilters|lamba|dugme|acik|kapali  baglama:seri|paralel */
'use strict';
(function(){
const {I,S2,S3,cl,f1,ton,q,T,yazi,Anka,golge,tepsi,tus,git,etiket}=OC,{geo,hesap,ampul,carpi,damga,zemin,pilCiz}=DVR,W2='stroke="#2F2E24" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"',AKN=.1456,AK=()=>OYN.akim;

/* ================= SİMGELER ================= merkez (0,0), yatay; uçlar ±30 */
const CZ='stroke="#2F2E24" stroke-width="4" stroke-linecap="round" fill="none"';
const simge=(k,kol)=>k==='lamba'?`<path d="M-30 0H-17M17 0H30" ${CZ}/><circle r="17" ${CZ}/><path d="M-12 -12L12 12M12 -12L-12 12" ${CZ}/>`
 :k==='pil'||k==='pilters'?`<g transform="scale(${k==='pil'?1:-1} 1)"><path d="M-30 0H-6M6 0H30" ${CZ}/><path d="M6 -21V21" ${CZ}/><path d="M-6 -10V10" stroke="${I}" stroke-width="7.500"/></g>`
 :`<path d="M-30 0H-19M19 0H30" ${CZ}/><path d="M-19 0H19" transform="rotate(${f1(-32*(k==='acik'?1:k==='kapali'?0:kol==null?1:kol))} -19 0)" ${CZ}/><circle cx="-19" r="4.500" fill="${I}"/><circle cx="19" r="4.500" fill="${I}"/>`;
RES.simge=v=>`<rect x="-46" y="-38" width="92" height="76" rx="8" fill="#FFFDF6" ${S2}/><g transform="scale(1.250)">${simge(v||'lamba')}</g>`;
RES.simgeuc=()=>`<rect x="-48" y="-40" width="96" height="80" rx="8" fill="#FFFDF6" ${S2}/><path d="M-42 0H-14M14 0H42" ${CZ}/><path d="M14 -28V28" ${CZ}/><path d="M-14 -13V13" stroke="${I}" stroke-width="8"/>`;
RES.baglama=v=>`<g fill="none" stroke="#D65A3A" stroke-width="6" stroke-linejoin="round">${v==='paralel'?'<path d="M-38 34V-26H38V34ZM-38 4H38"/>':'<path d="M-38 34V-14H38V34Z"/>'}</g>`+(v==='paralel'?[[0,-26],[0,4]]:[[-17,-14],[17,-14]]).map(([x,y])=>`<g transform="translate(${x} ${y}) scale(.42)">${ampul(1)}</g>`).join('')+`<g transform="translate(0 34) scale(.5)">${pilCiz(1)}</g>`;

/* ================= ALICIYI TAK ================= */
const ALAD={lamba:['Lamba','Lamba ışık verdi.'],fan:['Pervane','Pervane döndü.','vantilator'],zil:['Zil','Zil çaldı.']};
const altex=(m=>(ex,ad,yap)=>{let o=m.get(ex);if(!o)m.set(ex,o={});return o[ad]||(o[ad]=yap())})(new WeakMap());
const tak=(ex,k)=>altex(ex,'a'+k,()=>k?{dal:[[k]],t:'oyna'}:{dal:[['bos']],t:'sor'});
OYN.alicitak={H:300,kes:()=>216,ip:'Bir parçaya dokun, yuvaya takılsın.',
 coz:ex=>ex.amac==='hepsi'?ex.alet.map((_,i)=>'t'+i):['t'+ex.alet.indexOf(ex.amac)],
 bas(ex){return{k:null,ic:AK().bas(tak(ex,null)),d:{},t:0}},
 bitti:(s,ex)=>!s.mesgul&&s.t>1.2&&(ex.amac==='hepsi'?ex.alet.every((_,i)=>s.d[i]):s.k===ex.amac),
 tx:(ex,i)=>180+(i-(ex.alet.length-1)/2)*104,
 parmak(s,ex,m){if(s.mesgul)return null;const i=ex.amac==='hepsi'?ex.alet.findIndex((_,i)=>!s.d[i]):m>1?ex.alet.indexOf(ex.amac):-1;return i<0?null:{x:this.tx(ex,i),y:256,x2:180,y2:90}},
 dokun(s,k,A,ex){if(s.mesgul)return;const i=+k.slice(1);s.i=i;s.k=ex.alet[i];s.ic=AK().bas(tak(ex,s.k));s.t=0;s.mesgul=1;A.ses('pick')},
 ciz(s,ex){return AK().ciz(s.ic,tak(ex,s.k))+`<rect y="216" width="360" height="84" fill="#CFE0D6"/>`+tepsi(218,74)+ex.alet.map((a,i)=>{const x=this.tx(ex,i),v=s.k===a;return `<g ${s.mesgul?'':`data-k="t${i}" data-d`} aria-label="${ALAD[a][0]}" opacity="${v?.25:1}"><rect x="${x-46}" y="222" width="92" height="66" fill="transparent"/><g transform="translate(${x} 248) scale(.5)">${iaRes(ALAD[a][2]||a)}</g>${yazi(x,287,ALAD[a][0],{s:13.5})}</g>${s.d[i]?damga(x+32,232,1):''}`}).join('')},
 hareket(svg,s,dt,A,ex){s.t+=dt;AK().hareket(svg,s.ic,dt,A,tak(ex,s.k));
  if(s.mesgul&&s.t>1.5){s.mesgul=0;if(ex.amac!=='hepsi'&&s.k!==ex.amac)A.yanlis(ALAD[s.k][1]+' Biz başka bir iş istiyoruz.');else{s.d[s.i]=1;A.de(ALAD[s.k][1],'ok')}A.yenile()}}};

/* ================= LAMBALAR: ekle, sök, tak ================= */
const LS=(ex,n)=>altex(ex,'n'+n,()=>({dal:ex.tur==='seri'?[Array(n).fill('lamba')]:Array.from({length:n},()=>['lamba']),t:'sor'}));
const LH=ex=>geo(LS(ex,ex.say)).H;
const duy=(g,e,bos)=>`<g transform="translate(${f1(e.x)} ${f1(e.y)}) scale(${g.k})">${bos?`<path d="M-12 -14Q-12 -24 -20 -31A26 26 0 1 1 20 -31Q12 -24 12 -14Z" fill="#FBF6EA" fill-opacity=".25" stroke="${GK.ember}" stroke-width="4" stroke-dasharray="8 6"/>`:''}<rect x="-30" y="-8" width="60" height="22" rx="7" fill="#3A392F" ${W2}/><circle cx="-22" cy="3" r="4.500" fill="${GK.gold}"/><circle cx="22" cy="3" r="4.500" fill="${GK.gold}"/>${bos?`<rect x="-13" y="-12" width="26" height="9" rx="3" fill="#1d1a10"/>`:''}</g>`;
OYN.lambalar={yuk:ex=>LH(ex)+(ex.amac==='tam'||ex.amac==='ekle'&&ex.tur==='seri'?72:0),kes:LH,ip:'Lambalara dokun, ışığa bak.',
 bas(ex){const n=ex.say,ic=AK().bas(LS(ex,n));ic.pil=ex.kacpil||1;(ex.dolu||[]).forEach((d,i)=>{if(!d)ic.pat[i]=1});const s={n,ic,an:Array(4).fill(1),yok:Array.from({length:4},(_,i)=>!!(ex.dolu&&!ex.dolu[i])),t:0,den:0,sok:0};for(let i=0;i<n;i++){const z=hesap(LS(ex,n),ic);ic.b[i]=ic.bc[i]=Math.abs(z.b[i])}ic.isik=ic.b.some(b=>b>.35)?1:0;return s},
 coz:ex=>ex.amac==='sok'?['l0']:ex.amac==='tam'?Array(ex.say-(ex.kacpil||1)).fill('parti'):ex.tur==='seri'?Array((ex.enson||3)-ex.say).fill('ekle'):ex.dolu.map((d,i)=>d?null:'l'+i).filter(Boolean),
 bitti(s,ex){if(s.mesgul||!s.den)return false;const T=1.7;if(ex.amac==='sok')return s.sok&&s.t>T;if(ex.amac==='tam')return s.t>1.3&&s.ic.b.slice(0,s.n).every(b=>Math.abs(b-1)<.1);return s.t>T&&(ex.tur==='seri'?s.n>=(ex.enson||3):!s.yok.slice(0,s.n).some(Boolean))},
 parmak(s,ex,m){if(s.mesgul||s.den&&m<1&&ex.amac==='sok')return null;const E=geo(LS(ex,s.n)).E,H=LH(ex);if(ex.amac==='tam')return s.ic.pil<ex.say?{x:236,y:H+34}:null;if(ex.amac==='ekle'&&ex.tur==='seri')return s.n<(ex.enson||3)?{x:134,y:H+34}:null;const i=ex.amac==='sok'?0:s.yok.findIndex((y,i)=>y&&i<s.n);return i<0?null:{x:E[i].x,y:E[i].y-24}},
 dokun(s,k,A,ex){if(s.mesgul)return;s.den=1;s.t=0;s.ic.t=0;
  if(k==='ekle'){if(s.n>=(ex.enson||3))return;const e=s.ic;s.n++;s.ic=AK().bas(LS(ex,s.n));s.ic.pil=e.pil;s.ic.isik=e.isik;s.ic.b=e.b.concat(0).slice(0,s.n);s.ic.bc=Array(s.n).fill(-1);s.ic.say=e.say;s.mesgul=1;s.an[s.n-1]=0;A.ses('pick');return}
  if(k==='parti'||k==='peksi'){s.ic.pil=cl(s.ic.pil+(k==='parti'?1:-1),1,4);A.ses('pick');return}
  const i=+k.slice(1);s.yok[i]=!s.yok[i];if(s.yok[i]){s.sok=1;s.ic.pat[i]=1;A.ses('whoosh')}else{s.ic.pat[i]=0;s.ic.b[i]=0;A.ses('pick')}s.mesgul=1},
 ciz(s,ex){const X=LS(ex,s.n),g=geo(X),H=LH(ex),do_=ex.amac==='sok'||ex.amac==='ekle'&&ex.tur!=='seri';
  let o=AK().ciz(s.ic,X)+g.E.slice(0,s.n).map((e,i)=>duy(g,e,s.yok[i])+`<g data-a="u${i}"></g>`+(do_?`<g data-k="l${i}" aria-label="${i+1}. lamba"><rect x="${f1(e.x-32)}" y="${f1(e.y-58*g.k-8)}" width="64" height="${f1(58*g.k+22)}" fill="transparent"/></g>`:'')).join('');
  if(this.yuk(ex)>H){o+=`<rect y="${H}" width="360" height="72" fill="#CFE0D6"/>`+tepsi(H+2,62);
   o+=ex.amac==='tam'?tus('peksi',124,H+31,64,44,'−',{s:26,ad:'Pil çıkar',kapali:s.ic.pil<2})+`<g transform="translate(180 ${H+34}) scale(.5)">${RES.pil()}</g>${yazi(180,H+18,s.ic.pil+' pil',{s:13})}`+tus('parti',236,H+31,64,44,'+',{s:26,ad:'Pil ekle',kapali:s.ic.pil>3})
    :tus('ekle',134,H+31,190,44,'Lamba ekle',{c:GK.green,s:17,kapali:s.n>=(ex.enson||3)||!!s.mesgul,nab:!s.den})+yazi(288,H+36,s.n+' lamba',{s:16})}
  return o},
 hareket(svg,s,dt,A,ex){const X=LS(ex,s.n),g=geo(X);s.t+=dt;AK().hareket(svg,s.ic,dt,A,X);let ok=1;
  g.E.slice(0,s.n).forEach((e,i)=>{const h=s.yok[i]?0:1,y=q(svg,'y'+i),u=q(svg,'u'+i);if(Math.abs(s.an[i]-h)>.02){s.an[i]+=(h-s.an[i])*Math.min(1,dt*7);ok=0}else s.an[i]=h;const a=s.an[i];
   if(y)y.setAttribute('display',a===1?'inline':'none');if(u){const v=a>0&&a<1?`<g transform="translate(${f1(e.x)} ${f1(e.y-34*(1-a))}) rotate(${f1((1-a)*16)}) scale(${g.k})" opacity="${f1(Math.min(1,a*1.6))}">${ampul(0)}</g>`:'';if(v!==s['_u'+i]||a<1){s['_u'+i]=v;u.innerHTML=v}}});
  if(s.mesgul&&ok){s.mesgul=0;A.yenile()}
  if(ex.amac==='tam'&&s.ic.b[0]>1.2&&s.t>.7&&!s.cok){s.cok=1;A.de('Fazla parladı. Bir pil çıkar.')}if(s.ic.b[0]<1.1)s.cok=0}};

/* ================= IŞIK ZİNCİRİ ================= */
const ZR=['#E2553A','#F0B93A','#6DB56A','#4E9CC9','#B277C4','#F08A3A'];
const ZX=(ex,i)=>180+(i-(ex.adet-1)/2)*Math.min(58,272/(ex.adet-1)),ZY=x=>92-Math.pow((x-180)/150,2)*36;
const ampulcuk=(c,on,bozuk)=>`${on>.05?`<circle cy="30" r="${f1(25+on*7)}" fill="${c}" opacity="${f1(on*.38)}"/>`:''}<path d="M-8 10Q-9 16 -14 21A19 19 0 1 0 14 21Q9 16 8 10Z" fill="${on>.05?ton(c,.15+.25*on):bozuk?'#A9A394':ton(c,.5)}" ${W2}/>${bozuk?'<path d="M-9 41Q0 48 9 41Q4 36 -9 41Z" fill="#55513F" opacity=".7"/>':''}<path d="${bozuk?'M-5 12V25L-9 33M5 12V24L10 30':'M-5 12V25L-2.500 31L0 25L2.500 31L5 25V12'}" fill="none" stroke="${on>.3?'#fff':I}" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"/><rect x="-9" y="-6" width="18" height="17" rx="4" fill="#3A392F" ${W2}/>`;
const zyol=ex=>{const P=[[62,196],[24,196],[24,56]];for(let x=30;x<=330;x+=12)P.push([x,ZY(x)]);P.push([336,56],[336,196],[118,196]);let L=0;const s=P.slice(1).map((b,i)=>{const a=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),o={a,b,l,s:L};L+=l;return o});return{P,L,s}};
OYN.zincir={H:232,ip:'Teli kopuk olan lambaya dokun, yenisi takılsın.',coz:ex=>ex.bozuk.map(i=>'l'+i).concat(ex.anahtar?['an']:[]),
 bas:ex=>({bz:ex.bozuk.slice(),an:ex.anahtar?0:1,t:0,b:0,o:0,g:0,de:null,kol:ex.anahtar?1:0}),bitti:(s,ex)=>!s.bz.length&&!!s.an&&s.t>1.7&&!s.mesgul,
 parmak(s,ex,m){if(m<2||s.mesgul)return null;if(s.bz.length){const x=ZX(ex,s.bz[0]);return{x,y:ZY(x)+30}}return s.an?null:{x:292,y:192}},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='an'){s.an=s.an?0:1;s.t=0;A.ses('click');if(s.an&&s.bz.length)A.de('Anahtar kapalı ama yol hâlâ kopuk.');return}
  const i=+k.slice(1);s.de={i,u:0,bz:s.bz.includes(i)};s.mesgul=1;s.t=0;A.ses('pick')},
 ciz(s,ex){const Y=zyol(ex),d='M'+Y.P.map(p=>f1(p[0])+' '+f1(p[1])).join('L'),L=s.b>.5;
  return `<rect data-a="duv" width="360" height="232" fill="${L?'#4A4F6E':'#2C3452'}"/>`+[[60,22],[130,14],[214,26],[300,16]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.500" fill="#fff"/>`).join('')+`<rect data-a="yer" y="204" width="360" height="28" fill="${L?'#7C9A55':'#46573E'}"/><path d="M0 204H360" stroke="${I}" stroke-width="3"/>`+
  [24,336].map(x=>`<path d="M${x} 204V44" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M${x} 204V44" stroke="#8E6B3F" stroke-width="8" stroke-linecap="round"/>`).join('')+`<g data-a="ank">${Anka(180,204,64,L?'cheer':'sad')}</g>`+
  `<path d="${d}" fill="none" stroke="${I}" stroke-width="8" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#D65A3A" stroke-width="4" stroke-linejoin="round"/><g data-a="nk"></g><g transform="translate(90 194) scale(.8)">${pilCiz(1)}</g>`+
  (ex.anahtar?`<g data-k="an" aria-label="Anahtar"><rect x="250" y="166" width="84" height="54" fill="transparent"/><rect x="258" y="180" width="68" height="32" rx="10" fill="#F3E6C6" ${S3}/><circle cx="272" cy="196" r="5.500" fill="${GK.gold}" ${W2}/><circle cx="312" cy="196" r="5.500" fill="${GK.gold}" ${W2}/><g data-a="kol"><path d="M272 196H312" stroke="${I}" stroke-width="12" stroke-linecap="round"/><path d="M272 196H312" stroke="${GK.ember}" stroke-width="6.500" stroke-linecap="round"/><circle cx="306" cy="192" r="8" fill="${GK.red}" ${W2}/></g></g>`:'')+
  Array.from({length:ex.adet},(_,i)=>{const x=ZX(ex,i);return `<g data-k="l${i}" aria-label="${i+1}. lamba"><rect x="${f1(x-27)}" y="${f1(ZY(x)-16)}" width="54" height="76" fill="transparent"/><g transform="translate(${f1(x)} ${f1(ZY(x))})"><g data-a="z${i}"></g></g></g>`}).join('')},
 hareket(svg,s,dt,A,ex){s.t+=dt;s.g+=dt;const Y=zyol(ex),tam=!s.bz.length&&s.an&&!s.de,h=tam?1:0;s.b+=(h-s.b)*Math.min(1,dt*5);if(Math.abs(h-s.b)<.02)s.b=h;if(tam)s.o=(s.o+dt*62)%20;
  const L=s.b>.5?1:0;if(L!==(s.L||0)){s.L=L;if(L)A.ses('on');A.yenile();zemin(svg,L?'#4A4F6E':'#2C3452',L?'#7C9A55':'#46573E');return}
  s.kol+=((s.an?0:1)-s.kol)*Math.min(1,dt*13);T(q(svg,'kol'),`rotate(${f1(-34*s.kol)} 272 196)`);
  if(s.de){s.de.u+=dt*1.900;if(s.de.u>=1){const D=s.de;s.de=null;s.mesgul=0;s.t=0;if(D.bz){s.bz=s.bz.filter(i=>i!==D.i);A.ses('coin');if(s.bz.length)A.de('Bozuk olanı buldun. Hâlâ sönük, bir tane daha var.');else if(!s.an)A.de('Lambalar tamam. Şimdi anahtarı kapat.')}else A.yanlis('O lamba sağlamdı. İçindeki teli kopuk olanı ara.')}}
  for(let i=0;i<ex.adet;i++){const n=q(svg,'z'+i);if(!n)continue;const D=s.de&&s.de.i===i?s.de:null,b=s.bz.includes(i)&&!(D&&D.u>.5&&D.bz),kod=[f1(s.b*3),b,D?f1(D.u*30):''].join();if(s['_z'+i]!==kod||!n.firstChild){s['_z'+i]=kod;n.innerHTML=ampulcuk(ZR[i%6],s.b,b)}T(n,D?`translate(0 ${f1(Math.sin(D.u*Math.PI)*58)})`:s.b>.5?`rotate(${f1(Math.sin(s.g*3+i)*5)})`:'')}
  const N=q(svg,'nk');if(N){let h2='';for(let w=s.o;w<Y.L;w+=20){let S=Y.s[0];for(const k of Y.s)if(w>=k.s)S=k;const u=(w-S.s)/S.l,x=S.a[0]+(S.b[0]-S.a[0])*u,y=S.a[1]+(S.b[1]-S.a[1])*u;h2+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="3" fill="${tam?'#FFF0A8':'#E8B9A4'}"/>`}N.innerHTML=h2}}};

/* ================= HANGİ PİL ÖNCE BİTER? ================= */
const YA={tek:{ad:'Tek lamba',I:1.5/10.3,p:[[90,86]]},seri:{ad:'Seri',I:1.5/20.3,p:[[58,86],[122,86]]},paralel:{ad:'Paralel',I:1.5/5.3,p:[[90,66],[90,120]]}};
OYN.pilyaris={H:214,ip:'Pillerin doluluğuna bak.',coz:()=>['git'],bas:()=>({a:[1,1],on:0,b:[0,0],t:0}),bitti:s=>s.a.some(l=>l<=0),dokun(s,k,A){s.on=1;s.t=0;A.ses('on')},
 ciz(s,ex){return `<rect width="360" height="214" fill="#343C5C"/>`+[ex.solda,ex.sagda].map((k,i)=>{const Y=YA[k],yk=Y.p.length>1&&k==='paralel'?[66,120]:[86],d=`M22 162V${yk[0]}H158V162Z`+(yk[1]?`M22 ${yk[1]}H158`:'');
   return `<g transform="translate(${i*180} 0)"><rect data-a="pn${i}" x="6" y="8" width="168" height="198" rx="18" fill="#414A70" ${S3}/><path d="${d}" fill="none" stroke="${I}" stroke-width="9" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#D65A3A" stroke-width="5" stroke-linejoin="round"/><path data-a="ak${i}" d="${d}" fill="none" stroke="#FFF0A8" stroke-width="5" stroke-dasharray="1 15" stroke-linecap="round" opacity="0"/>${Y.p.map((p,j)=>`<g transform="translate(${p[0]} ${p[1]}) scale(${k==='paralel'?.52:.62})"><g data-a="l${i}${j}"></g></g>`).join('')}<g data-a="pl${i}" transform="translate(88 162)"></g>${etiket(90,192,Y.ad,{s:14})}</g>`}).join('')},
 hareket(svg,s,dt,A,ex){s.t+=dt;[ex.solda,ex.sagda].forEach((k,i)=>{const Y=YA[k],dolu=s.a[i]>0,h=s.on&&dolu?Y.I/Y.p.length*(k==='seri'?2:1)/AKN:0;if(s.on&&dolu)s.a[i]=Math.max(0,s.a[i]-Y.I*dt*1.080);if(dolu&&!s.a[i])A.ses('thud');s.b[i]+=(h-s.b[i])*Math.min(1,dt*7);if(Math.abs(h-s.b[i])<.02)s.b[i]=h;
   Y.p.forEach((_,j)=>{const n=q(svg,'l'+i+j);if(n)n.innerHTML=ampul(s.b[i])});const p=q(svg,'pl'+i);if(p)p.innerHTML=pilCiz(s.a[i])+(s.a[i]?'':carpi(0,0,13));const a=q(svg,'ak'+i);if(a){a.setAttribute('opacity',h?1:0);s['o'+i]=((s['o'+i]||0)+dt*Y.I/AKN*52)%16;a.setAttribute('stroke-dashoffset',f1(s['o'+i]))}const P=q(svg,'pn'+i);if(P)P.setAttribute('fill',s.b[i]>.75?'#F3E3AE':s.b[i]>.3?'#8E8878':'#414A70')})}};

/* ================= DEVRE VE ÇİZİMİ ================= */
const SMAD={lamba:'lambanın',dugme:'anahtarın',pil:'pilin',pilters:'pilin'},SMP={lamba:[84,52],dugme:[148,108],dugme2:[20,108],pil:[84,170]};
const gercekAn=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(90)"><rect x="-27" y="-13" width="54" height="26" rx="9" fill="#F3E6C6" ${S2}/><g data-a="${a}"><path d="M-17 0H17" stroke="${I}" stroke-width="10" stroke-linecap="round"/><path d="M-17 0H17" stroke="${GK.ember}" stroke-width="5.500" stroke-linecap="round"/></g><circle cx="-17" r="4.500" fill="${GK.gold}" ${W2}/><circle cx="17" r="4.500" fill="${GK.gold}" ${W2}/></g>`;
OYN.sema={yuk:ex=>ex.oku?214:280,kes:()=>214,ip:'Parlayan parçanın simgesini seç.',
 coz:ex=>ex.oku?['ac']:ex.eksik.map(k=>'t'+ex.sec.indexOf(k)),
 bas:ex=>({n:0,b:0,bc:-1,t:0,kol:[1,1],sk:[1,1],ac:0,p:0,g:0}),
 bitti:(s,ex)=>ex.oku?s.ac&&s.t>1.5:s.n>=ex.eksik.length&&s.b>.9&&s.t>1.6,
 tx:(ex,i)=>180+(i-(ex.sec.length-1)/2)*Math.min(100,336/ex.sec.length),
 parmak(s,ex,m){if(ex.oku||s.n>=ex.eksik.length||m<2&&(s.n||ex.eksik.length>1))return null;return{x:this.tx(ex,ex.sec.indexOf(ex.eksik[s.n])),y:243}},
 dokun(s,k,A,ex){if(k==='ac'){s.ac=1;s.t=0;s.sk=ex.anah.map(a=>a?0:1);A.ses('whoosh');return}if(s.n>=ex.eksik.length)return;const m=ex.sec[+k.slice(1)],h=ex.eksik[s.n];
  if(m===h){s.n++;s.t=0;A.ses('coin');if(s.n<ex.eksik.length)A.de('Doğru. Sıradaki parçaya bak.','ok')}else A.yanlis(m==='pilters'||m==='pil'&&h==='pilters'?'Uzun çizgi artıdır. Pilin artı ucu sağda.':`O simge ${SMAD[m]}. ${h==='lamba'?'Lambanınki çarpılı daire.':h==='dugme'?'Anahtarınki kalkık bir çizgi.':'Pilinki uzun ve kısa iki çizgi.'}`)},
 ciz(s,ex){const iki=ex.oku&&ex.anah.length>1,bul=(k)=>ex.oku||!ex.eksik.includes(k)||ex.eksik.indexOf(k)<s.n,sira=!ex.oku&&ex.eksik[s.n],d='M20 52H148V170H20Z';
  let o=`<rect width="360" height="${this.yuk(ex)}" fill="#CFE0D6"/><rect data-a="pan" x="4" y="10" width="164" height="196" rx="16" fill="${s.b>.5?'#FCF0C8':'#414A70'}" ${S3}/><g transform="translate(2 0)"><path d="${d}" fill="none" stroke="${I}" stroke-width="9" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#D65A3A" stroke-width="5" stroke-linejoin="round"/><path data-a="ak" d="M148 170V52H20V170Z" fill="none" stroke="#FFF0A8" stroke-width="5" stroke-dasharray="1 15" stroke-linecap="round" opacity="0"/>
   <g transform="translate(84 52) scale(.62)"><g data-a="lm"></g></g>${gercekAn(148,108,'k0')}${iki?gercekAn(20,108,'k1'):''}<g transform="translate(84 170) scale(.84)">${RES.pil()}</g>${yazi(122,196,'+',{s:18,c:s.b>.5?I:'#fff'})}${yazi(46,195,'−',{s:18,c:s.b>.5?I:'#fff'})}`;
  if(sira){const p=SMP[sira];o+=`<circle data-a="hal" cx="${p[0]}" cy="${p[1]-(sira==='lamba'?22:0)}" r="30" fill="none" stroke="${GK.ember}" stroke-width="5" stroke-dasharray="9 6"/>`}
  o+=`</g><g transform="translate(180 0)"><path d="M8 12H174V206H8Z" fill="#FFFDF6" ${S3}/><path d="${[36,60,84,108,132,156,180].map(y=>`M10 ${y}H172`).join('')}" stroke="#DCE7EC" stroke-width="1.500"/>`;
  const yol=[['lamba',84,52,0],['dugme',148,108,90],['pil',84,170,0]].concat(iki?[['dugme2',20,108,90]]:[]);
  o+=`<path d="M54 52H20V${iki?'78M20 138V':''}170H54M114 52H148V78M148 138V170H114" ${CZ}/>`+yol.map(([k,x,y,r])=>{const v=bul(k);return v?`<g transform="translate(${x} ${y}) rotate(${r})"><g data-a="s${k}">${simge(k==='dugme2'?'dugme':k,k==='dugme'?s.sk[0]:s.sk[1])}</g></g>`:`<g class="${sira===k?'ia-nab':''}"><rect x="${x-24}" y="${y-24}" width="48" height="48" rx="10" fill="#FBF6EA" stroke="${sira===k?GK.ember:'#B9B09A'}" stroke-width="3.500" stroke-dasharray="7 5"/>${yazi(x,y+9,'?',{s:25,c:sira===k?GK.ember:'#B9B09A'})}</g>`}).join('')+'</g>';
  if(ex.oku)o+=`<g data-a="prd"><rect x="4" y="10" width="164" height="196" rx="16" fill="#7B4F9A" ${S3}/>${[34,62,90,118,146].map(x=>`<path d="M${x} 14V202" stroke="#5F3B79" stroke-width="5"/>`).join('')}${yazi(86,122,'?',{s:52,c:'#FFE58A'})}</g>`;
  else o+=tepsi(212,62)+ex.sec.map((k,i)=>{const x=this.tx(ex,i);return `<g data-k="t${i}" aria-label="Simge ${i+1}"><rect x="${f1(x-40)}" y="217" width="80" height="52" rx="12" fill="#FFFDF6" ${S3}/><g transform="translate(${f1(x)} 243) scale(1.050)">${simge(k)}</g></g>`}).join('');
  return o},
 hareket(svg,s,dt,A,ex){s.t+=dt;s.g+=dt;const bit=ex.oku?s.ac:s.n>=ex.eksik.length;if(ex.oku){s.p+=((s.ac?1:0)-s.p)*Math.min(1,dt*5);T(q(svg,'prd'),`translate(0 ${f1(-210*s.p)})`);if(q(svg,'prd'))q(svg,'prd').setAttribute('opacity',f1(1-s.p*.9))}else if(bit&&s.t>.5)s.sk=[0,0];
  const K=ex.oku?ex.anah.map(a=>a?0:1):s.sk,ak=ex.oku?(s.ac&&s.t>.5&&ex.anah.every(Boolean)):bit&&s.t>.5;K.forEach((h,i)=>{s.kol[i]+=(h-s.kol[i])*Math.min(1,dt*12);T(q(svg,'k'+i),`rotate(${f1(-34*(ex.oku?h:s.kol[i]))} -17 0)`)});
  const D=q(svg,'sdugme'),E=q(svg,'sdugme2');if(D)D.innerHTML=simge('dugme',ex.oku?K[0]:s.kol[0]);if(E)E.innerHTML=simge('dugme',K[1]);
  const h=ak?1:0;s.b+=(h-s.b)*Math.min(1,dt*7);if(Math.abs(h-s.b)<.02)s.b=h;if(h&&!s.ses){s.ses=1;A.ses('on')}if(s.bc!==s.b){s.bc=s.b;const l=q(svg,'lm');if(l)l.innerHTML=ampul(s.b);const P=q(svg,'pan');if(P)P.setAttribute('fill',s.b>.5?'#FCF0C8':'#414A70')}else{const l=q(svg,'lm');if(l&&!l.firstChild)l.innerHTML=ampul(s.b)}
  const a=q(svg,'ak');if(a){a.setAttribute('opacity',h);s.o=((s.o||0)+dt*52)%16;a.setAttribute('stroke-dashoffset',f1(-s.o))}const H=q(svg,'hal');if(H)H.setAttribute('r',f1(29+2.500*Math.sin(s.g*5)))}};

/* ================= AĞAÇ EV ================= */
const OX=72,MX=262,RY1=38,RY2=54;
OYN.agacev={yuk:ex=>ex.amac==='kur'?282:216,kes:()=>216,ip:'Dokun, ışıkların nasıl değiştiğini gör.',
 coz:ex=>ex.amac==='gor'?['oku']:(ex.bozuk?['merd']:[]).concat(ex.anaAcik?['ana']:[],['paralel','git']),
 bas:ex=>({bag:ex.bag||null,ana:ex.anaAcik?0:1,bz:!!ex.bozuk,O:1,M:1,aO:1,aM:1,bO:0,bM:0,t:0,kol:ex.anaAcik?1:0,k:''}),
 akim(s){const o=s.O?10:Infinity,m=s.M&&!s.bz?10:Infinity;if(!s.ana||!s.bag)return[0,0];if(s.bag==='seri'){const i=1.5/(.3+o+m);return[i/AKN,i/AKN]}const G=1/o+1/m;if(!G)return[0,0];const V=1.5/G/(.3+1/G);return[V/o/AKN,V/m/AKN]},
 bitti:(s,ex)=>!s.mesgul&&(ex.amac==='gor'?s.oy&&s.t>1.8:!!s.ok),
 parmak(s,ex,m){if(s.mesgul)return null;if(ex.amac==='gor')return s.oy?null:{x:OX,y:78};if(m<2&&s.den)return null;if(m<2)return{x:180,y:245};return s.bz?{x:MX,y:78}:!s.ana?{x:170,y:204}:s.bag!=='paralel'?{x:166,y:245}:{x:292,y:245}},
 dokun(s,k,A,ex){if(s.mesgul)return;s.den=1;s.t=0;
  if(k==='seri'||k==='paralel'){s.bag=k;A.ses('pick');return}
  if(k==='ana'){s.ana=s.ana?0:1;A.ses('click');return}
  if(k==='oku'){s.O=s.O?0:1;s.oy=1;A.ses(s.O?'pick':'whoosh');return}
  if(k==='merd'){if(s.bz){s.bz=false;s.aM=0;A.ses('coin');A.de('Bozuk lamba değişti.','ok')}else{s.M=s.M?0:1;A.ses(s.M?'pick':'whoosh')}return}
  if(k==='git'){if(!s.bag){A.de('Önce bağlamayı seç: seri mi, paralel mi?');return}s.O=s.M=1;const [o,m]=this.akim(s);if(!s.ana){A.yanlis('Hepsi sönük. Ortak anahtar açık kalmış.');return}if(m<.2||o<.2){A.yanlis('Merdiven lambası bozuk. Dokun, yenisini tak.');return}s.mesgul=1;s.dn=1;s.O=0;A.ses('whoosh');A.de('Okuma lambasını söktük. Merdivene bak.')}},
 ciz(s,ex){const kur=ex.amac==='kur',[lo,lm]=[s.bO>.3,s.bM>.3],H=this.yuk(ex),izl=ex.t!=='oyna';
  const kb=(d,c)=>`<path d="${d}" fill="none" stroke="${I}" stroke-width="7.500" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
  let o=`<rect data-a="duv" width="360" height="${H}" fill="#2C3452"/>`+[[226,16],[310,22],[340,74],[210,88]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.500" fill="#fff"/>`).join('')+
  `<path d="M206 14Q250 -14 290 12Q332 16 326 50Q300 40 270 44Q230 48 206 14Z" fill="#3D5A44"/><path d="M84 214Q92 170 88 130H128Q124 170 134 214Z" fill="#7A5636" ${S3}/><rect y="212" width="360" height="${H-212}" fill="#46573E"/><path d="M0 212H360" stroke="${I}" stroke-width="3"/>`;
  /* ev */
  o+=`<rect data-a="oda" x="36" y="34" width="140" height="96" fill="${lo?'#FCE9A8':'#5B5470'}" ${S3}/><path d="M22 36L106 2L190 36Z" fill="${GK.rust}" ${S3}/><rect x="24" y="128" width="182" height="11" rx="4" fill="#A87C4C" ${S3}/>`;
  o+=`<path data-a="kon" d="M${MX} 66L${MX-60} 212H${MX+44}Z" fill="#FFE58A" opacity="${f1(s.bM*.42)}"/>`;
  o+=`<g stroke="${I}" stroke-width="9" stroke-linecap="round"><path d="M188 134L212 212M216 134L240 212"/></g><g stroke="#C99E6C" stroke-width="5" stroke-linecap="round"><path d="M188 134L212 212M216 134L240 212"/>${[150,168,186,202].map(y=>`<path d="M${f1(188+(y-134)*.308)} ${y}h28" stroke="${I}" stroke-width="8"/><path d="M${f1(188+(y-134)*.308)} ${y}h28"/>`).join('')}</g>`;
  o+=`<g data-a="ank">${Anka(134,130,54,lo?'happy':'sleep')}</g><g transform="translate(284 184) scale(.56)">${RES.kedi()}</g>${lm?'':yazi(318,168,'?',{s:26,c:'#fff'})}`;
  /* kablolar */
  const m='#D65A3A',d='#4E9CC9';
  o+=kb(`M66 204H342V${s.bag==='paralel'?RY1:46}H${s.bag==='paralel'?OX-8:MX+10}`+(s.bag==='paralel'?`V60M${MX-8} ${RY1}V60`:'V60'),m)+kb(`M38 204H16V${s.bag==='paralel'?RY2:46}H${s.bag==='paralel'?MX+8:OX-10}V60`+(s.bag==='paralel'?`M${OX+8} ${RY2}V60`:''),d);
  if(s.bag==='seri')o+=kb(`M${MX-10} 60V46H${OX+10}V60`,'#F0B93A');
  if(!s.bag)o+=`<path d="M${OX+14} 50H${MX-14}" stroke="#fff" stroke-width="4" stroke-dasharray="3 10" stroke-linecap="round"/>`;
  o+=`<g transform="translate(56 200) scale(.72)">${pilCiz(1)}</g>`;
  o+=`<g ${izl?'':'data-k="ana"'} aria-label="Ortak anahtar"><rect x="130" y="168" width="82" height="50" fill="transparent"/><rect x="138" y="189" width="64" height="29" rx="9" fill="#F3E6C6" ${S3}/><circle cx="151" cy="204" r="5" fill="${GK.gold}" ${W2}/><circle cx="189" cy="204" r="5" fill="${GK.gold}" ${W2}/><g data-a="kol"><path d="M151 204H189" stroke="${I}" stroke-width="11" stroke-linecap="round"/><path d="M151 204H189" stroke="${GK.ember}" stroke-width="6" stroke-linecap="round"/><circle cx="183" cy="200" r="7" fill="${GK.red}" ${W2}/></g></g>`;
  o+=[['oku',OX,'O'],['merd',MX,'M']].map(([k,x,h])=>`<g ${izl?'':`data-k="${k}"`} aria-label="${k==='oku'?'Okuma lambası':'Merdiven lambası'}"><rect x="${x-30}" y="46" width="60" height="68" fill="transparent"/><rect x="${x-17}" y="54" width="34" height="11" rx="4" fill="#3A392F" ${W2}/><g transform="translate(${x} 60) scale(.56 -.56)"><g data-a="l${h}"></g></g></g>`).join('');
  if(kur)o+=tepsi(217,60)+tus('seri',74,245,100,42,'Seri',{s:16,on:s.bag==='seri'})+tus('paralel',184,245,108,42,'Paralel',{s:16,on:s.bag==='paralel'})+git(292,245,'Dene',{w:92,h:42,kapali:!!s.mesgul});
  return o},
 hareket(svg,s,dt,A,ex){s.t+=dt;const [o,m]=this.akim(s),y=(a,b)=>{const v=a+(b-a)*Math.min(1,dt*7);return Math.abs(b-v)<.02?b:v};const e=[s.bO>.3,s.bM>.3];s.bO=y(s.bO,o);s.bM=y(s.bM,m);s.aO=y(s.aO,s.O);s.aM=y(s.aM,s.M);
  s.kol+=((s.ana?0:1)-s.kol)*Math.min(1,dt*13);T(q(svg,'kol'),`rotate(${f1(-32*s.kol)} 151 204)`);
  [['O',s.bO,s.aO,0],['M',s.bM,s.aM,s.bz]].forEach(([h,b,a,z])=>{const n=q(svg,'l'+h);if(!n)return;const kod=f1(b*20)+'|'+z;if(n._k!==kod){n._k=kod;n.innerHTML=ampul(b,z?1:0)}T(n,`translate(0 ${f1(-(1-a)*50)})`);n.setAttribute('opacity',f1(a<.05?0:a))});
  const k=q(svg,'kon');if(k)k.setAttribute('opacity',(cl(s.bM,0,1)*.42).toFixed(2));if(e[0]!==(s.bO>.3)||e[1]!==(s.bM>.3)){if(s.bM>.3||s.bO>.3)A.ses('on');A.yenile()}
  if(s.dn&&s.t>2){s.dn=0;s.mesgul=0;if(m>.5)s.ok=1;else{A.yanlis('Merdiven de söndü. Seride yol tek.');s.O=1}A.yenile()}}};

/* ================= DERSLER ================= */
const YN=[['lamba:on','Yanar'],['lamba','Yanmaz']],YS=[['lamba:on','Yanar'],['lamba','Söner']],GU={guvenlik:true};
const ak=(q,o)=>Object.assign({t:'oyna',q,sahne:'akim'},o);
const so=(q,sahne,o,opts,a,oynat,neden,tip,x)=>Object.assign({t:'sor',q,sahne,opts,sabit:1,a,oynat,neden,tip,sure:2100},o,x);
const SP=[['baglama:seri','Seri'],['baglama:paralel','Paralel']];

dersYaz('ek04',{v:2,title:'Elektrik Devresinin Elemanları',is:'Devrede kim ne iş yapar?',ogren:[['lamba:on','Alıcı: iş yapar'],['dugme','Anahtar: yolu yönetir'],['simge:pil','Simge: kısa çizim']],ex:[
 {t:'oyna',q:'Üç parçayı da yuvaya tak. Hangisi ne yapıyor?',sahne:'alicitak',alet:['lamba','fan','zil'],amac:'hepsi',tip:'Alttaki parçalara sırayla dokun.',neden:'Aynı pil ışık, hareket ve ses yaptırdı.'},
 {t:'kelime',ad:'Alıcı',p:'Elektrikle iş yapan parçadır. Lamba, pervane ve zil birer alıcıdır.',sahne:'alicitak',alet:['lamba','fan','zil'],amac:'hepsi',oynat:['t1','t2'],sure:2000},
 {t:'evet',q:'Bu parça alıcı mı?',kart:[['lamba:on','Lamba',true],['pil','Pil',false],['vantilator','Pervane',true],['kablo','Tel',false],['zil','Zil',true]],tip:'Elektriği alıp bir iş yapıyor mu?',neden:'Pil enerji verir, tel yol olur. Alıcı iş yapar.'},
 so('Anahtarı kapattık, uçları birleşti. Lamba ne yapar?','akim',{dal:[['lamba','dugme']]},YN,0,['e1'],'Kapalı anahtar yolu tamamladı. Lamba yandı.','Akımın yolu şimdi tam mı?'),
 {t:'kelime',ad:'Anahtar',p:'Kapalı anahtar yolu birleştirir. Açık anahtar yolu ayırır.',sahne:'akim',dal:[['lamba','dugme']],oynat:['e1','e1'],ara:2100,sure:1500},
 ak('Lamba yansın. Hangi anahtar açık kalmış?',{dal:[['dugme:1','lamba','dugme']],tip:'Kolu havada duran anahtarı bul.',neden:'İki anahtar da kapandı, yol tamamlandı.'}),
 {t:'oyna',q:'Devreyi kâğıda çizelim. Lambanın simgesi hangisi?',sahne:'sema',eksik:['lamba'],sec:['dugme','lamba'],tip:'Lamba yuvarlaktır.',neden:'Çarpılı daire, lambanın simgesi.'},
 {t:'kelime',ad:'Simge',p:'Bir parçanın kısa çizimidir. Bütün devreler böyle çizilir.',sahne:'sema',eksik:['lamba','dugme','pil'],sec:['lamba','dugme','pil'],oynat:['t0','t1','t2'],ara:900,sure:2400},
 {t:'sor',q:'Bu, pilin simgesi. Artı uç hangisi?',res:'simgeuc',yer:[[130,180,'Kısa çizgi',42],[230,180,'Uzun çizgi',42]],a:1,neden:'Uzun ince çizgi artı, kısa kalın çizgi eksidir.',tip:'Artı uç, uzun olan çizgidir.'},
 so('Çizimi oku. Perde açılınca lamba yanıyor mu?','sema',{oku:1,anah:[1,0]},YN,1,['ac'],'Soldaki anahtar açık. Yol kopuk kaldı.','İki anahtara da bak.',{sure:2400}),
 {t:'oyna',boss:true,q:'Bütün simgeleri yerine koy, çizim canlansın.',sahne:'sema',eksik:['lamba','dugme','pil'],sec:['pilters','dugme','lamba','pil'],tip:'Pilin artı ucu sağda. Uzun çizgi de sağda olmalı.',neden:'Çizim devreyle aynı oldu, lamba yandı.',sv:[{eksik:['lamba','dugme'],sec:['dugme','pil','lamba']},{},{eksik:['pil','dugme','lamba']}]}]});

dersYaz('ek05',{v:2,title:'Seri Devreler',is:'Tek yolda çok lamba olursa?',ogren:[['baglama:seri','Seri: tek yol'],['lamba','Biri çıkar, hepsi söner'],['kopuk','Yol koparsa akım durur']],ex:[
 {t:'oyna',q:'Lamba ekle, üç tane olsun. Işığa ne oluyor?',sahne:'lambalar',tur:'seri',say:1,amac:'ekle',tip:'Yeşil düğmeye dokun.',neden:'Her yeni lambada hepsi biraz daha sönükleşti.'},
 {t:'kelime',ad:'Seri bağlama',p:'Lambalar tek yolda art arda durur. Akım hepsinden sırayla geçer.',sahne:'akim',dal:[['lamba','lamba']],pilyok:1,oynat:['pil'],sure:3400},
 {t:'oyna',q:'Bir lambaya dokun, yerinden sök.',sahne:'lambalar',tur:'seri',say:2,amac:'sok',tip:'İki lambadan birine dokun.',neden:'Biri çıkınca yol koptu, öteki de söndü.'},
 so('En soldaki lambayı söktük. En sağdaki ne yapar?','lambalar',{tur:'seri',say:3},YS,1,['l0'],'Yol nereden koparsa kopsun akım her yerde durur.','Akım pile geri dönebilir mi?'),
 so('Bir lamba daha ekledik. Eski lamba ne yapar?','lambalar',{tur:'seri',say:1,amac:'ekle',enson:2},['Daha parlak','Aynı kalır','Daha sönük'],2,['ekle'],'İki lamba akımı zorladı. Akım azaldı.','Tek yolda ilerlemek zorlaştı mı?'),
 {t:'oyna',q:'Işık zinciri söndü! Bozuk lambayı bul, değiştir.',sahne:'zincir',adet:5,bozuk:[3],tip:'Bozuk lambanın içindeki tel kopuktur.',neden:'Tek bozuk lamba bütün zinciri söndürmüştü.'},
 so('Pili taktık. Hangi lamba daha parlak yanar?','akim',{dal:[['lamba','lamba']],pilyok:1},['Soldaki','İkisi aynı','Sağdaki'],1,['pil'],'Tek yolda ikisinden de aynı akım geçer.','İkisinden geçen akım farklı olabilir mi?',{sure:2600}),
 {t:'evet',q:'Seri zincir söner mi?',kart:[['kopuk','Teli kopar',true],['gunesli','Güneş açar',false],['dugme','Anahtar açılır',true],['tuy','Lambaya tüy konar',false],['lamba','Bir lamba sökülür',true]],tip:'Yol kopuyor mu?',neden:'Yol koparsa söner. Tüy yolu koparmaz.'},
 {t:'oyna',q:'İki lamba sönük. Pil ekle, tam parlasınlar.',sahne:'lambalar',tur:'seri',say:2,amac:'tam',tip:'Bir pil bir lambayı tam yakıyordu.',neden:'İki pil iki lambaya tam yetti.'},
 so('Anahtarı lambaların arasına koyduk. Açınca hangisi söner?','akim',{dal:[['lamba','dugme:1','lamba']]},['Soldaki','Sağdaki','İkisi de'],2,['e1'],'Tek yol var. Anahtar nerede olursa olsun hepsini söndürür.','Yol kaç tane?'),
 {t:'oyna',boss:true,q:'Zinciri baştan sona onar. Birden çok arıza var.',sahne:'zincir',adet:6,bozuk:[1,4],anahtar:1,tip:'Teli kopuk lambaları değiştir. Anahtara da bak.',neden:'Tek yol tamamlandı, bütün zincir yandı.',sv:[{adet:5,bozuk:[1],anahtar:1},{adet:6,bozuk:[1,4],anahtar:1},{adet:6,bozuk:[0,2,5],anahtar:1}]}]});

const kapat=(o)=>Object.assign({dal:[['lamba'],['bos']]},o);
dersYaz('ek06',{v:2,title:'Paralel Devreler',is:'Biri sönünce öteki yansın!',ogren:[['baglama:paralel','Paralel: ayrı yollar'],['lamba:on','Hepsi tam parlar'],['pilbos','Pil çabuk biter']],ex:[
 {t:'oyna',q:'Bir lambayı sök. Öteki ne yapıyor?',sahne:'lambalar',tur:'paralel',say:2,amac:'sok',tip:'Lambalardan birine dokun.',neden:'Öteki yanmaya devam etti. Onun yolu ayrı.'},
 {t:'kelime',ad:'Paralel bağlama',p:'Her lambanın kendi yolu vardır. Bu yolların her birine kol denir.',sahne:'akim',dal:[['lamba'],['lamba']],oynat:['cevir'],sure:3000},
 so('Üç koldan ortadakini söktük. Kaç lamba yanar?','lambalar',{tur:'paralel',say:3},['Hiçbiri','1','2'],2,['l1'],'Öteki iki kolun yolu sağlam kaldı.','Kaç kolun yolu hâlâ tam?'),
 so('Boş kola bir lamba taktık. Üstteki lamba ne yapar?','lambalar',{tur:'paralel',say:2,dolu:[1,0]},['Aynı parlar','Azalır','Söner'],0,['l1'],'Her kola pilin bütün itişi gelir. Işık azalmadı.','Üsttekinin yolu değişti mi?'),
 so('Hangi devrenin pili önce biter?','pilyaris',{solda:'seri',sagda:'paralel'},SP,1,['git'],'Paralelde her kol ayrı akım çeker. Pil daha çok çalışır.','Hangisinde lambalar daha parlak?',{sure:4000}),
 {t:'oyna',q:'Pervane dönsün, lamba sönük kalsın.',sahne:'akim',dal:[['lamba','dugme:1'],['fan','dugme']],hedef:[0,1],tip:'Her kolun kendi anahtarı var.',neden:'Kollar ayrı, her alıcıyı tek başına yönettin.'},
 so('Ortak yoldaki anahtarı açtık. Kaç lamba söner?','akim',{dal:[['lamba'],['lamba']],sag:'dugme:1'},['Biri','İkisi de'],1,['e2'],'İki kol da pile bu yoldan ulaşıyordu.','Akım kollara ayrılmadan önce nereden geçiyor?'),
 {t:'sor',q:'Evde salon lambası bozuldu, mutfak yanıyor. Neden?',opts:['Lambalar paralel bağlı','Lambalar seri bağlı','Mutfağın pili dolu'],a:0,tip:'Seride biri bozulunca ne olurdu?',neden:'Evdeki lambaların her birinin yolu ayrıdır.'},
 so('Lambanın yanına boş bir tel taktık. Lamba ne yapar?','akim',kapat(),['Daha parlak','Aynı kalır','Söner'],2,['e1'],'Akım lambayı bıraktı, telden kestirme döndü. Pil kızardı.','Akım kolay yolu mu seçer, zor yolu mu?',Object.assign({sure:3000},GU)),
 {t:'kelime',...GU,ad:'Kısa devre',p:'Akım alıcıya uğramadan döner. Pil çok ısınır, tehlikelidir. Asla deneme.',sahne:'akim',...kapat(),oynat:['e1'],sure:3000},
 {t:'oyna',boss:true,q:'Lamba yansın, pervane dönsün, zil sussun.',sahne:'akim',dal:[['lamba','dugme'],['fan','dugme'],['zil','dugme:1']],sag:'dugme',hedef:[1,1,0],tip:'Önce ortak yoldaki anahtara bak.',neden:'Ortak yol açıldı, her kol ayrı yönetildi.',sv:[{dal:[['lamba','dugme'],['fan','dugme:1'],['zil','dugme:1']],sag:''},{},{dal:[['zil','dugme:1'],['lamba','dugme'],['fan','dugme']],sag:'dugme',hedef:[0,1,1]}]}]});

dersYaz('ekg2',{v:2,title:'Görev: Ağaç ev ışıkları',gorev:{h:'Ağaç ev ışıkları',p:'Anka okuma lambasını söndürünce merdiven de karanlıkta kalıyor. Kedi yolunu göremiyor. Işıkları sen düzelt.',son:'Merdiven hep aydınlık. Kedi eve çıktı, Anka mışıl mışıl uyudu.'},is:'Merdiven hep aydınlık kalsın!',ogren:[['baglama:paralel','Ayrı yollar'],['dugme','Ortak anahtar'],['simge:lamba','Devre çizimi']],ex:[
 {t:'oyna',q:'Okuma lambasını sök. Merdivene ne oluyor?',sahne:'agacev',bag:'seri',amac:'gor',tip:'Evin içindeki lambaya dokun.',neden:'İkisi de söndü. Kedi karanlıkta kaldı.'},
 so('Kablolara bak. Bu iki lamba nasıl bağlanmış?','agacev',{bag:'seri'},SP,0,['oku'],'Tek yol var, ikisi art arda. Bu seri bağlama.','Bir lamba sökülünce ikisi de sönmüştü.'),
 {t:'oyna',q:'Bağlamayı seç ve dene. Merdiven sönmesin.',sahne:'agacev',bag:'seri',amac:'kur',tip:'Her lambanın kendi yolu olmalı.',neden:'Paralelde merdivenin yolu ayrı kaldı.'},
 so('Merdiven lambasını söktük. Okuma lambası ne yapar?','agacev',{bag:'paralel'},YS,0,['merd'],'Okuma lambasının yolu ayrı, yanmaya devam etti.','Şimdi bağlama paralel.'),
 {t:'oyna',q:'Bahçedeki zincir de sönmüş. Bozuk lambayı değiştir.',sahne:'zincir',adet:6,bozuk:[4],tip:'İçindeki teli kopuk lambayı ara.',neden:'Zincir seri. Tek lamba hepsini söndürmüştü.'},
 so('Ortak anahtarı açtık. Hangi lambalar söner?','agacev',{bag:'paralel'},['Okuma','Merdiven','İkisi de'],2,['ana'],'Ortak anahtar iki kolun da yolunu keser.','Anahtar yollar ayrılmadan önce duruyor.'),
 so('Hangi devrenin pili daha uzun dayanır?','pilyaris',{solda:'tek',sagda:'paralel'},[['lamba:on','Tek lamba'],['baglama:paralel','Paralel iki lamba']],0,['git'],'İki kol iki kat akım çeker. Pil daha çabuk biter.','Hangi pil daha az çalışıyor?',{sure:4000}),
 {t:'oyna',q:'Devreni kâğıda çiz, sonra unutma.',sahne:'sema',eksik:['dugme','pil','lamba'],sec:['lamba','pil','dugme','pilters'],tip:'Parlayan parçanın simgesini bul.',neden:'Artık bu devreyi herkes kurabilir.'},
 {t:'sec',...GU,q:'Pilin iki ucuna aynı tel değiyor, pil ısındı. Ne yaparsın?',kart:[['parmak','Elimle tutarım'],['yetiskin','Uzak durur, büyüğe söylerim'],['pil','Bir pil daha eklerim']],a:1,tip:'Bu bir kısa devre.',neden:'Kısa devrede pil çok ısınır, yakabilir.'},
 {t:'oyna',boss:true,q:'Işıkları kur. Biri sökülse de merdiven yansın.',sahne:'agacev',bag:'',amac:'kur',anaAcik:1,bozuk:1,tip:'Bozuk lamba, ortak anahtar, sonra bağlama.',neden:'Bağlama paralel, anahtar kapalı, lamba sağlam.',sv:[{anaAcik:1,bozuk:0},{},{}]}]});

kupaYaz('ek2',[
 so('Üç lamba seri bağlı. Birini söktük. Ötekiler ne yapar?','lambalar',{tur:'seri',say:3},YS,1,['l1'],'Seride yol tek. Yol kopunca hepsi söner.','Akımın başka yolu var mı?'),
 {t:'evet',q:'Bu parça alıcı mı?',kart:[['zil','Zil',true],['pil','Pil',false],['lamba','Lamba',true]],tip:'Elektrikle iş yapan parçayı ara.',neden:'Pil enerji verir, zil ve lamba iş yapar.'},
 so('Çizimi oku. Lamba yanar mı?','sema',{oku:1,anah:[1,1]},YN,0,['ac'],'İki anahtar da kapalı, yol tam.','Anahtarlar açık mı, kapalı mı?',{sure:2400}),
 so('Paralel kola bir lamba daha taktık. İlk lamba ne yapar?','lambalar',{tur:'paralel',say:2,dolu:[1,0]},['Aynı parlar','Söner'],0,['l1'],'Paralelde her lamba tam parlar.','İlk lambanın yolu değişti mi?'),
 so('Hangi pil önce biter?','pilyaris',{solda:'paralel',sagda:'seri'},[['baglama:paralel','Paralel'],['baglama:seri','Seri']],0,['git'],'Paralelde pilden daha çok akım çekilir.','Lambalar hangisinde daha parlak?',{sure:4000}),
 {t:'sec',...GU,q:'Kısa devrede ne olur?',kart:[['lamba:on','Lamba parlar'],['pil','Pil çok ısınır'],['zil','Zil çalar']],a:1,tip:'Akım alıcıya uğramadan döner.',neden:'Pil aşırı akım verir ve tehlikeli biçimde ısınır.'}]);

{const u=U.find(u=>u.id==='ek2');u.guide=[{h:'Devrenin parçaları',p:'Pil enerji verir, tel yol olur, anahtar yolu birleştirir ya da ayırır. Lamba, pervane ve zil iş yapar: onlar alıcıdır.'},{h:'Seri ve paralel',p:'Seride tek yol vardır. Lamba arttıkça ışık azalır, biri çıkınca hepsi söner. Paralelde her lambanın kendi yolu vardır, hepsi tam parlar ama pil daha çabuk biter.'},{h:'Kısa devreden uzak dur',p:'Pilin iki ucunu düz telle birleştirme. Pil çok ısınır. <b>Deney için yalnız kalem pil kullan, prize asla dokunma.</b>'}];
 u.gloss=[['Devre','Elektriğin pilden çıkıp geri döndüğü kapalı yol.'],['Anahtar','Yolu birleştiren ve ayıran parça. Kapalıyken akım geçer.'],['Alıcı','Elektrikle iş yapan parça.','Lamba, pervane, zil'],['Simge','Bir parçanın kısa çizimi. Pilde uzun çizgi artıdır.'],['Seri devre','Parçalar art arda, tek yolda bağlıdır.','Eski ışık zincirleri'],['Paralel devre','Her parçanın kendi yolu vardır.','Evdeki lambalar'],['Kısa devre','Akımın alıcıya uğramadan geri dönmesi. Pil ısınır, tehlikelidir.']]}
})();
