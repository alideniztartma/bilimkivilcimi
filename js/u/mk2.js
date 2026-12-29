/* #BilimKıvılcımı · Mekanik 2. ünite (mk2): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Sahneler: kaldirac (desteği ya da Anka'yı kaydır, yükü kaldır), denk (numaralı terazi, tahmin için),
   palanga (ipi çek, kaç ip taşıyorsa o kadar az kuvvet), egikyol (rampayı uzat, kutuyu it), kuyu (kolu çevir, kovayı çıkar) */
'use strict';
(function(){
const {I,S2,S3,cl,f1,ton,q,T,tr,yazi,Anka,blok,golge,cark,dunya,tepsi,tus,git,etiket}=OC;
const P=Math.PI,YS='#4F8A3A',KR='#D8412F';
/* Her açıya dönebilen kuvvet oku */
const okc=(x,y,n,a,c)=>n<5?'':`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})"><path d="M0 0H${f1(n-8)}" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M${f1(n-14)} -13L${f1(n+3)} 0L${f1(n-14)} 13Z" fill="${c}" ${S2}/><path d="M0 0H${f1(n-10)}" stroke="${c}" stroke-width="8" stroke-linecap="round"/></g>`;
const halat=d=>`<path d="${d}" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${GK.gold}" stroke-width="3.500" stroke-linecap="round"/>`;

/* ===== Resimler ===== */
const EL=(x,y)=>`<g transform="translate(${x} ${y}) scale(.46)">${RES.parmak()}</g>`;
RES.kapi=v=>`<rect x="-34" y="-46" width="68" height="92" rx="4" fill="${GK.rust}" ${S3}/><rect x="-26" y="-39" width="52" height="85" rx="3" fill="${GK.gold}" ${S2}/><rect x="-17" y="-30" width="34" height="26" rx="3" fill="${ton(GK.gold,-.18)}" ${S2}/><path d="M-29 -28v12M-29 18v12" stroke="${GK.steel}" stroke-width="7"/><circle cx="17" cy="8" r="5" fill="${GK.steel}" ${S2}/>${EL(v==='kol'?17:-19,26)}`;
/* Kaldıraçta desteğin yeri: kaldir:yakin · kaldir:uzak */
RES.kaldir=v=>{const x=v==='uzak'?16:-20;return `<path d="M${x} 14L${x-15} 38H${x+15}Z" fill="${GK.rust}" ${S3}/><g transform="rotate(${v==='uzak'?-14:9} ${x} 14)"><rect x="-46" y="6" width="92" height="10" rx="5" fill="${GK.gold}" ${S3}/><g transform="translate(-34 -10) scale(.42)">${RES.tas()}</g></g><path d="M36 ${v==='uzak'?-34:-20}v18m-8 -8l8 9l8 -9" fill="none" stroke="${GK.ember}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`};
RES.elarabasi=()=>`<path d="M-40 -16L40 12" stroke="${I}" stroke-width="10" stroke-linecap="round"/><path d="M-40 -16L40 12" stroke="${GK.rust}" stroke-width="5" stroke-linecap="round"/><path d="M-20 -18H34L22 12H-6Z" fill="${GK.green}" ${S3}/><path d="M-16 -18Q8 -44 30 -18Z" fill="#9A968A" ${S3}/><path d="M-12 -4L-18 32" stroke="${I}" stroke-width="7" stroke-linecap="round"/><circle cx="32" cy="22" r="14" fill="#3A392F" ${S3}/><circle cx="32" cy="22" r="5" fill="${GK.gold}" ${S2}/>`;
RES.kaydirak=()=>`<path d="M-30 -30V38M-14 -30V38M-30 -14H-14M-30 4H-14M-30 22H-14" stroke="${I}" stroke-width="6" stroke-linecap="round"/><path d="M-22 -28L30 32H42" fill="none" stroke="${I}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="M-22 -28L30 32H42" fill="none" stroke="${GK.red}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><circle cx="4" cy="-14" r="10" fill="${GK.yellow}" ${S2}/>`;
RES.bayrak=()=>`<path d="M-22 42V-42" stroke="${I}" stroke-width="10" stroke-linecap="round"/><path d="M-22 42V-42" stroke="${GK.steel}" stroke-width="5" stroke-linecap="round"/><path d="M-16 -36H36L24 -18L36 0H-16Z" fill="${GK.blue}" ${S3}/><circle cx="-22" cy="-42" r="7" fill="${GK.gold}" ${S2}/><path d="M-30 -36V34" stroke="${GK.rust}" stroke-width="3" stroke-dasharray="6 4"/>`;
RES.rampali=()=>`<rect x="6" y="-40" width="38" height="58" rx="3" fill="${GK.blue}" ${S3}/><rect x="15" y="-28" width="20" height="46" rx="2" fill="#FFF8EC" ${S2}/><path d="M-46 40L14 18H46V40Z" fill="${GK.steel}" ${S3}/><path d="M-44 14L8 -4M-40 14V36M-8 2V24" stroke="${I}" stroke-width="4" stroke-linecap="round"/>`;
/* Dolap: kaldıraçta kaldırılan eşya */
RES.dolap=()=>`<rect x="-30" y="-42" width="60" height="82" rx="4" fill="${GK.rust}" ${S3}/><path d="M0 -36V34" stroke="${I}" stroke-width="3"/><rect x="-24" y="-35" width="20" height="68" rx="3" fill="${ton(GK.rust,.22)}" ${S2}/><rect x="4" y="-35" width="20" height="68" rx="3" fill="${ton(GK.rust,.22)}" ${S2}/><circle cx="-7" cy="0" r="3.500" fill="${GK.gold}"/><circle cx="7" cy="0" r="3.500" fill="${GK.gold}"/><path d="M-22 40v6M22 40v6" stroke="${I}" stroke-width="7"/>`;

/* ===== Kaldıraç =====
   Çubuk 6 birim. Yük sol uçta, destek d'de (1-5), Anka el'de (en çok 6). Kalkma koşulu: guc × (p − d) > yuk × d
   {yuk,guc,ne:'destek'|'el'|'iki' (parmakla kayan parça),d,el,esya}  tuşlar: d1-d5, p2-p6, git */
const KU=46,KX=42,KG=196,KH=18,KA=20.5*P/180;
OYN.kaldirac={yuk:()=>288,kes:()=>216,ip:'Kaydır, sonra Bas düğmesine dokun.',
 kalkar:(d,p,ex)=>ex.guc*(p-d)>ex.yuk*d,
 bas:ex=>({d:ex.d||3,p:ex.el||6,y:34,u:0,t:0,bek:ex.bekle}),
 cozum(ex){const D=ex.ne==='el'?[ex.d||3]:[1,2,3,4,5],E=ex.ne==='destek'?[ex.el||6]:[6,5,4,3,2];for(const d of D)for(const p of E)if(p>d&&this.kalkar(d,p,ex))return[d,p];return null},
 coz(ex){const [d,p]=this.cozum(ex);return(ex.ne!=='el'?['d'+d]:[]).concat(ex.ne!=='destek'&&ex.ne?['p'+p]:[],'git')},
 aci(s){const a0=-Math.min(KA,Math.asin(KH/(s.d*KU))),a1=Math.min(KA,Math.asin(KH/Math.max(KH+1,(6-s.d)*KU)));return a0+(a1-a0)*s.u},
 parmak(s,ex,m){if(s.mesgul||s.ok)return null;const [d,p]=this.cozum(ex),yd=ex.ne!=='el'&&!this.kalkar(s.d,ex.ne==='iki'?6:s.p,ex);if(yd)return{x:KX+s.d*KU,y:KG-6,x2:KX+(m>1?d:Math.max(1,s.d-1.6))*KU,y2:KG-6};if(ex.ne!=='destek'&&!this.kalkar(s.d,s.p,ex)){const a=this.aci(s),X=u=>KX+s.d*KU+(u-s.d)*KU*Math.cos(a)-6,Y=u=>KG-KH-14+(u-s.d)*KU*Math.sin(a)-34;return{x:X(s.p),y:Y(s.p),x2:X(p),y2:Y(p)}}return{x:180,y:256}},
 bitti:s=>s.ok&&s.t>1.7,
 dokun(s,k,A,ex){if(s.mesgul||s.ok)return;if(k==='git'){s.mesgul=1;s.t=0;s.tamam=this.kalkar(s.d,s.p,ex);A.ses('whoosh');return}
  if(k==='dst'||k==='ank'){A.de(k==='dst'?'Desteği tut, sağa sola kaydır.':'Anka\'yı tut, çubuk boyunca kaydır.');return}
  const n=+k[1];if(k[0]==='d'){s.d=n;if(s.p<=n)s.p=n+1}else{s.p=Math.max(n,s.d+1);s.bek=0}A.ses('pick')},
 cekBas(s,k){s.b0=k==='dst'?s.d:s.p},
 cek(s,k,dx,dy,A){if(s.mesgul||s.ok)return;if(k==='dst')s.d=cl(s.b0+dx/KU,1,Math.min(5,s.p-1));else if(k==='ank')s.p=cl(s.b0+dx/KU,s.d+1,6);const r=Math.round(k==='dst'?s.d:s.p);if(r!==s.r){s.r=r;A.ses('tick')}},
 birak(s,k,A){s.d=Math.round(s.d);s.p=Math.round(s.p);A.ses('pick')},iptal(s){s.d=Math.round(s.d);s.p=Math.round(s.p)},
 ciz(s,ex){const m=ex.ne,sur=(x,y)=>`<g class="ia-nab"><path d="M${x-26} ${y}l-10 7l10 7M${x+26} ${y}l10 7l-10 7" fill="none" stroke="${GK.ember}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  return dunya(288,KG,'bahce')+(m&&m!=='el'&&!ex.izle?[1,2,3,4,5].map(i=>`<g data-k="d${i}" aria-label="Destek ${i}. yere"><rect x="${KX+i*KU-22}" y="${KG-4}" width="44" height="26" fill="transparent"/><circle cx="${KX+i*KU}" cy="${KG+10}" r="5" fill="#FFF8EC" ${S2}/></g>`).join(''):'')+
  `<g data-a="tah"></g><g ${m&&m!=='el'?'data-k="dst" data-c':''} aria-label="Destek"><g data-a="dst"><rect x="-30" y="-30" width="60" height="56" fill="transparent"/><path d="M0 -${KH}L-20 0H20Z" fill="${GK.rust}" ${S3}/><path d="M-3 -14L-12 -3" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/>${m&&m!=='el'&&!ex.izle&&!s.ok&&!s.mesgul?sur(0,-9):''}</g></g>`+
  (m&&m!=='destek'&&!ex.izle?[2,3,4,5,6].filter(i=>i>s.d).map(i=>`<g data-k="p${i}" aria-label="Anka ${i}. yere"><g data-a="p${i}"><rect x="-22" y="-16" width="44" height="30" fill="transparent"/></g></g>`).join(''):'')+
  `<g ${m&&m!=='destek'?'data-k="ank" data-c':''} aria-label="Anka"><g data-a="ank"><rect x="-28" y="-56" width="56" height="58" fill="transparent"/>${Anka(0,0,54,s.ok?'cheer':s.mesgul?'wow':'happy')}${m&&m!=='destek'&&!ex.izle&&!s.ok&&!s.mesgul?sur(0,-30):''}</g></g>`+
  (ex.izle?'':tepsi(222,58)+git(180,250,'Bas!',{w:190,h:40,kapali:!!(s.mesgul||s.ok)}))},
 hareket(svg,s,dt,A,ex){if(s.mesgul||s.ok){s.t+=dt;const t=s.t;s.y=t<.32?34*(1-(t/.32)**2):0;
   if(s.tamam){const v=cl((t-.32)/.75,0,1);if(t>.32&&!s.vur){s.vur=1;A.ses('thud')}s.u=v*v*(3-2*v);if(v>=1&&!s.ok){s.ok=1;s.mesgul=0;A.ses('coin');A.yenile();return}}
   else{s.u=t>.32?Math.max(0,.07*Math.exp(-(t-.32)*4)*Math.abs(Math.sin((t-.32)*14))):0;if(t>.32&&!s.vur){s.vur=1;A.ses('thud')}if(t>1.5){s.mesgul=0;s.vur=0;s.t=0;s.y=34;s.u=0;A.yanlis(ex.ne==='el'?'Kalkmadı. Anka destekten daha uzağa bassın.':ex.ne==='iki'&&s.p<6?'Kalkmadı. Destek yüke yakın, Anka uçta olsun.':'Kalkmadı. Desteği yüke yaklaştır.');A.yenile();return}}}
  const a=this.aci(s),px=KX+s.d*KU,py=KG-KH-5,g=q(svg,'tah'),L=s.d*KU,Rr=(6-s.d)*KU,e=ex.esya||'tas',z=e==='tas'?cl(.42+ex.yuk*.028,.5,.86):.66,top=e==='tas'?28:46,dg=a*180/P;
  if(g)g.innerHTML=golge(KX+6,KG+4,34,.16)+`<g transform="translate(${px} ${f1(py)}) rotate(${dg.toFixed(2)})"><rect x="${f1(-L-8)}" y="-5" width="${f1(L+Rr+16)}" height="11" rx="5" fill="${GK.gold}" ${S3}/><path d="M${f1(-L-3)} .5H-3" stroke="${GK.terra}" stroke-width="6" stroke-linecap="round"/><path d="M3 .5H${f1((s.p-s.d)*KU-4)}" stroke="${YS}" stroke-width="6" stroke-linecap="round"/><g transform="translate(${f1(-L+(e==='tas'?8:4))} ${f1(-6-top*z)}) scale(${z.toFixed(2)})">${iaRes(e)}</g></g>`;
  T(q(svg,'dst'),`translate(${f1(px)} ${KG})`);const yer=u=>{const l=(u-s.d)*KU-(u>5.5?6:0);return[px+l*Math.cos(a)+5*Math.sin(a),py+l*Math.sin(a)-6]};
  const [ax,ay]=yer(s.p);s.sal=(s.sal||0)+dt;T(q(svg,'ank'),s.bek?`translate(180 ${f1(78+Math.sin(s.sal*4)*3)})`:`translate(${f1(ax)} ${f1(ay+4-s.y+(s.y>30?Math.sin(s.sal*4)*3:0))}) rotate(${s.y<1?dg.toFixed(1):0})`);
  for(let i=2;i<7;i++){const n=q(svg,'p'+i);if(n){const [x,y]=yer(i);T(n,`translate(${f1(x)} ${f1(y+6)}) rotate(${dg.toFixed(1)})`)}}}};

/* ===== Numaralı terazi, tahmin için ===== {sol:[[kg,yer],...],sag:[[kg,yer],...]}  tuş 'birak': destekler çekilir, iki yanın çarpımı görünür */
const mom=a=>a.reduce((t,[k,y])=>t+k*y,0),DS=37;
OYN.denk={H:216,ip:'Bırak ve gör.',coz:()=>['birak'],bas:()=>({b:0,a:0,v:0,t:0}),parmak:()=>null,bitti:s=>s.b&&s.t>1.4,
 dokun(s,k,A){if(s.b)return;s.b=1;s.t=0;A.ses('whoosh')},
 ciz(s,ex){const yuk=([kg,p],i)=>{const b=18+Math.min(20,kg*.42);return blok(i*p*DS-b/2,-7,b,b*.95,6,kg>25?GK.rust:kg>15?GK.terra:GK.ember)+yazi(i*p*DS,-7-b*.45+5,kg,{s:14,c:'#fff'})},ac=(a,x)=>etiket(x,30,a.map(([k,p])=>`${k} × ${p}`).join(' + ')+' = '+mom(a),{s:a.length>1?12:14});
  return dunya(216,190,'bahce')+golge(180,196,70)+(s.b?ac(ex.sol,92)+ac(ex.sag,268):'')+`<path d="M180 122L150 190H222Z" fill="${ton(GK.olive,-.3)}" ${S3}/><path d="M176 122L144 190H208Z" fill="${GK.olive}" ${S3}/>`+
  (s.b?'':[34,314].map(x=>`<rect x="${x}" y="128" width="12" height="62" fill="${GK.steel}" ${S2}/>`).join(''))+
  `<g data-a="kl"><rect x="-162" y="-2" width="324" height="13" rx="6" fill="${ton(GK.gold,-.4)}" ${S2}/><rect x="-162" y="-7" width="324" height="13" rx="6" fill="${GK.gold}" ${S2}/>${[-4,-3,-2,-1,1,2,3,4].map(p=>`<circle cx="${p*DS}" cy="-1" r="4" fill="#FFF8EC" stroke="${I}" stroke-width="2"/>`+yazi(p*DS,27,Math.abs(p),{s:15})).join('')}${ex.sol.map(y=>yuk(y,-1)).join('')}${ex.sag.map(y=>yuk(y,1)).join('')}</g><circle cx="180" cy="122" r="8" fill="#FFF8EC" ${S3}/>`},
 hareket(svg,s,dt,A,ex){s.t+=dt;if(s.b){const L=mom(ex.sol),f=mom(ex.sag)-L,h=f?Math.sign(f)*cl(Math.abs(f)/L*16,7,13):0;s.v=(s.v+(h-s.a)*60*dt)*Math.pow(.02,dt);s.a=cl(s.a+s.v*dt,-14,14);if(!f)s.a=Math.sin(s.t*9)*2*Math.exp(-s.t*2.4)}T(q(svg,'kl'),`translate(180 122) rotate(${s.a.toFixed(2)})`)}};

/* ===== Palanga: yükü kaç ip taşıyorsa kuvvet o kadar bölünür =====
   {yuk:N, n:1|2|4 | iki:[1,2] (yan yana) | secim:[1,2,4] ve guc:N (en az ipli yeten düzen), olc:1 çekilen ip boyu, bina:1}
   tuşlar: ip (sonuna kadar çek), m1 m2 m4, say (taşıyan ipleri sayar). Yük 28 birim yükselince el n × 28 birim iner. */
const YK=28,PT=56,PZ=228;
const plCoz=ex=>ex.secim.find(n=>ex.yuk/n<=ex.guc);
OYN.palanga={yuk:ex=>ex.secim?318:246,kes:()=>246,ip:'Halkayı aşağı çek.',
 coz(ex){return ex.secim?['m'+plCoz(ex),'ip']:['ip']},
 bas:ex=>({n:ex.iki||[ex.n||0],u:0,h:0,g:0,son:0,sh:0,say:0}),
 en:s=>Math.max(...s.n),
 duz(s,ex,i){const n=s.n[i],sp=ex.iki?26:30,cx=ex.iki?[84,248][i]:ex.guc!=null?136:180,x0=cx-n*sp/2,b=26+Math.min(20,ex.yuk*1.6);return{n,sp,x0,b,X:j=>x0+j*sp}},
 parmak(s,ex,m){if(s.oto||s.u>.98)return null;if(ex.secim&&(!s.n[0]||m>1&&s.n[0]!==plCoz(ex))){const i=ex.secim.indexOf(plCoz(ex));return m>1?{x:62+i*118,y:282}:s.n[0]?null:{x:180,y:282}}if(ex.iki)return null;const g=this.duz(s,ex,0),y=PT+20+s.u*g.n*YK+58;return{x:g.X(g.n),y,x2:g.X(g.n),y2:Math.min(226,y+60)}},
 bitti:(s,ex)=>s.u>=.985&&s.son>.7&&(!ex.secim||s.n[0]===plCoz(ex)),
 yeter:(s,ex)=>ex.guc==null||ex.yuk/s.n[0]<=ex.guc+1e-9,
 dokun(s,k,A,ex){if(s.mesgul)return;if(k[0]==='m'){s.n=[+k[1]];s.u=s.h=s.g=s.son=0;A.ses('pick');A.de('Halkayı aşağı çek.');return}
  if(k==='say'){s.sayT=0;s.say=1;A.ses('pick');return}
  if(!s.n[0]){A.de('Önce bir makara düzeni seç.');return}if(s.u>.98)return;s.oto=1;s.mesgul=1;A.ses('whoosh')},
 cekBas(s){s.b0=s.u*Math.max(1,s.n[0])*YK},
 cek(s,k,dx,dy,A,ex){if(s.mesgul||!s.n[0])return;s.tut=1;const u=cl((s.b0+dy)/(s.n[0]*YK),0,1);if(this.yeter(s,ex)){const e=Math.floor(u*s.n[0]*2);if(e!==s.e){s.e=e;A.ses('tick')}s.h=s.u=u}else{s.h=s.u=Math.min(.04,u);s.zor=u>.1}},
 birak(s,k,A,ex){s.tut=0;if(s.zor){s.zor=0;s.mesgul=1;s.oto=1}else if(s.u>.7)s.h=1},iptal(s){s.tut=0;s.zor=0},
 ciz(s,ex){const n0=s.n[0];return dunya(ex.secim?318:246,PZ,'atolye')+(ex.iki?`<path d="M166 30V${PZ}" stroke="#D9BE86" stroke-width="3" stroke-dasharray="7 7"/>`:'')+`<rect x="24" y="14" width="${ex.guc!=null?210:312}" height="13" rx="5" fill="#B98A4E" ${S3}/><path d="M34 18H${ex.guc!=null?222:324}" stroke="#fff" stroke-width="3" opacity=".3"/>`+
  (ex.guc!=null?etiket(284,52,`Anka ${ex.guc} N çeker`,{s:13})+Anka(302,PZ+4,64,s.zor||s.zorT?'wow':s.u>.98?'cheer':'happy'):'')+s.n.map((n,i)=>`<g data-a="p${i}"></g>`).join('')+
  (n0&&!ex.iki?`<g data-k="ip" data-c aria-label="Halkayı çek"><g data-a="hk"><rect x="-32" y="-46" width="64" height="86" fill="transparent"/></g></g>`:ex.iki?'<g data-k="ip" aria-label="İkisini de çek"></g>':'')+
  (ex.secim?tepsi(250,60)+ex.secim.map((m,i)=>tus('m'+m,62+i*118,279,108,46,m+' ip',{on:n0===m,s:14,ad:m+' taşıyan ip',ic:`<g transform="translate(0 -4)">${Array.from({length:m},(_,j)=>`<path d="M${(j-(m-1)/2)*9} -8V7" stroke="${n0===m?'#fff':I}" stroke-width="3.500"/>`).join('')}</g>`})).join(''):'')},
 hareket(svg,s,dt,A,ex){const N=this.en(s);if(s.oto){if(this.yeter(s,ex)){s.u=Math.min(1,s.u+dt*(ex.iki?.75:Math.min(1.1,2.1/Math.max(1,N))));if(s.u>=1){s.oto=0;s.mesgul=0;s.h=1;A.ses('coin')}}else{s.zorT=(s.zorT||0)+dt;s.u=.045*Math.abs(Math.sin(s.zorT*12));if(s.zorT>1){const n=s.n[0];s.oto=s.mesgul=0;s.zorT=0;s.u=s.h=0;A.yanlis(`Kalkmadı. ${n} ip varken ${tr(ex.yuk/n)} N gerekir, Anka ${ex.guc} N çeker.`);A.yenile();return}}}
  else if(!s.tut&&s.u<s.h)s.u=Math.min(s.h,s.u+dt*2);
  if(s.u>.985){if(!s.son&&ex.secim&&s.n[0]!==plCoz(ex)&&!s.f){s.f=1}s.son+=dt;if(s.f&&s.son>.9){s.f=0;s.n=[0];s.u=s.h=s.son=0;A.yanlis('Kalktı ama ipi boşuna uzun çektin. Daha az ip de yeter.');A.yenile();return}}
  const cek=s.u>.01||s.tut||s.oto;s.g+=((cek?1:0)-s.g)*Math.min(1,dt*9);if(s.say)s.sayT+=dt;
  s.n.forEach((n,i)=>{const G=q(svg,'p'+i);if(!G)return;const g=this.duz(s,ex,i),b=g.b;if(!n){G.innerHTML=golge(136,PZ+3,34)+blok(136-b/2,PZ,b,b,10,GK.terra)+yazi(136,PZ-b/2+5,ex.yuk+' N',{s:13,c:'#fff'});return}
   const r=g.sp/2,lk=YK*s.u,top=PZ-b-lk,ly=n===1?top:top-12-r,hy=PT+20+s.u*n*YK,X=g.X,F=ex.yuk/n;let o='',mk=[],altx=[];
   const mkr=(x,y,c,don)=>`<g transform="translate(${f1(x)} ${f1(y)})">${cark(0,0,r-1.5,c,{d:4,g:3.5,ic:`<path d="M0 ${f1(-r+5)}V${f1(r-5)}M${f1(-r+5)} 0H${f1(r-5)}" transform="rotate(${f1(don)})" stroke="${ton(c,-.38)}" stroke-width="3"/>`})}</g>`;
   for(let j=n-1;j>=0;j-=2)mk.push([X(j)+r,PT,GK.blue,j]);if(n>1)for(let j=0;j<n;j+=2){mk.push([X(j)+r,ly,GK.ember,j]);altx.push(X(j)+r)}
   const cx=n===1?X(0):altx.reduce((a,c)=>a+c,0)/altx.length;
   /* ipler: 0..n-1 yükü taşır, n çekilen uç */
   for(let j=0;j<n;j++){const y0=n>1&&j===0?27:PT;o+=halat(`M${f1(X(j))} ${y0}V${f1(ly)}`)}
   for(let j=n-1;j>=0;j-=2)o+=halat(`M${f1(X(j))} ${PT}A${r} ${r} 0 0 1 ${f1(X(j+1))} ${PT}`);if(n>1)for(let j=0;j<n;j+=2)o+=halat(`M${f1(X(j))} ${f1(ly)}A${r} ${r} 0 0 0 ${f1(X(j+1))} ${f1(ly)}`);
   o+=halat(`M${f1(X(n))} ${PT}V${f1(hy)}`);
   mk.filter(m=>m[2]===GK.blue).forEach(m=>o+=`<path d="M${f1(m[0])} 27V${PT}" stroke="${I}" stroke-width="6"/>`);
   if(n>1)o+=`<path d="M${f1(cx)} ${f1(ly+2)}V${f1(top)}" stroke="${I}" stroke-width="6"/>`+(n>2?`<rect x="${f1(altx[0]-6)}" y="${f1(ly-4)}" width="${f1(altx[altx.length-1]-altx[0]+12)}" height="9" rx="4" fill="${GK.steelD}" ${S2}/>`:'');
   mk.forEach(m=>o+=mkr(m[0],m[1],m[2],(m[3]+1)*lk/r*180/P));
   /* yaylı kuvvet ölçer: kırmızı çubuk uzadıkça kuvvet büyük */
   const dol=cl(F/8,0,1)*26*s.g;o+=`<rect x="${f1(X(n)-9)}" y="${f1(hy)}" width="18" height="36" rx="5" fill="#FFF8EC" ${S2}/><rect x="${f1(X(n)-5)}" y="${f1(hy+4)}" width="10" height="${f1(Math.max(2,dol))}" rx="3" fill="${KR}"/><path d="M${f1(X(n))} ${f1(hy+36)}v6" stroke="${I}" stroke-width="4"/><circle cx="${f1(X(n))}" cy="${f1(hy+52)}" r="10" fill="none" stroke="${I}" stroke-width="9"/><circle cx="${f1(X(n))}" cy="${f1(hy+52)}" r="10" fill="none" stroke="${GK.ember}" stroke-width="4.500"/>`;
   if(s.g>.5&&!ex.olc&&(!ex.izle||s.u>.02))o+=etiket(f1(X(n)+36),Math.round(hy+18),tr(F)+' N',{s:15,f:'#FFE3A8'});
   if(ex.olc&&s.u>.05){const x=X(n)+22,y0=PT+52+20,y1=hy+52;o+=`<path d="M${f1(x)} ${y0}V${f1(y1)}M${f1(x-6)} ${y0}h12M${f1(x-6)} ${f1(y1)}h12" stroke="${KR}" stroke-width="4" stroke-linecap="round"/>`;if(s.u>.9)o+=etiket(f1(x+22),Math.round((y0+y1)/2),n+' m',{s:14,f:'#FFE3A8'})}
   o+=(s.u<.05?golge(cx,PZ+3,34):golge(cx,PZ+3,26,.13))+`<g transform="translate(0 ${s.zorT?f1(Math.sin(s.zorT*50)*1.2):0})">${blok(f1(cx-b/2)*1,f1(top+b)*1,b,b,10,GK.terra)}${yazi(f1(cx),f1(top+b/2+5),ex.yuk+' N',{s:13,c:'#fff'})}</g>`;
   if(s.say)for(let j=0;j<n;j++)if(s.sayT>j*.32)o+=`<path d="M${f1(X(j))} ${PT+8}V${f1(ly-4)}" stroke="${YS}" stroke-width="7" stroke-linecap="round"/><circle cx="${f1(X(j))}" cy="${f1((PT+ly)/2+2)}" r="11" fill="#fff" ${S2}/>${yazi(f1(X(j)),f1((PT+ly)/2+7),j+1,{s:14})}`;
   G.innerHTML=o;if(!i)T(q(svg,'hk'),`translate(${f1(X(n))} ${f1(hy+44)})`)})}};

/* Düzen ya da kol seçilen hâlleri: kendi yönergeleri olsun diye ayrı ad */
OYN.palangasec=Object.assign({},OYN.palanga,{ip:'Düzeni seç, sonra halkayı aşağı çek.'});

/* ===== Eğik yol: rampa uzadıkça itmek kolaylaşır =====
   Yükseklik 1 m. Kuvvet = yuk ÷ rampa boyu. {yuk:N, boy | iki:[1.5,3] | sec:1 (rampanın ucu parmakla kayar), guc:N, yer:m duvara kadar yer, cizgi:1 yükseklik çizgisi}
   tuşlar: b0-b3 (1,5 · 2 · 3 · 4 m), git */
const RL=[1.5,2,3,4],RH=62,RT=286,RG=190,rx=L=>Math.sqrt(L*L-1)*RH;
OYN.egikyol={yuk:ex=>ex.iki||!ex.sec&&ex.izle?218:282,kes:()=>218,ip:'Rampanın ucunu sürükle, sonra it.',
 uyar:(L,ex)=>ex.yuk/L<=(ex.guc||99)+1e-9&&L<=(ex.yer||9),
 coz(ex){return ex.sec?['b'+RL.findIndex(L=>this.uyar(L,ex)),'git']:['git']},
 bas:ex=>({L:ex.boy||(ex.sec?1.5:3),p:0,t:0}),
 parmak(s,ex,m){if(s.mesgul||s.ok)return null;if(ex.sec&&!this.uyar(s.L,ex)){const L=m>1?RL.find(L=>this.uyar(L,ex)):3;return{x:RT-rx(s.L),y:RG+6,x2:RT-rx(L),y2:RG+6}}return{x:180,y:250}},
 bitti:s=>s.ok&&s.t>2,
 dokun(s,k,A,ex){if(s.mesgul||s.ok)return;if(k==='git'){s.mesgul=1;s.t=0;s.tamam=this.uyar(s.L,ex);A.ses(s.tamam?'whoosh':'thud');return}if(k==='uc'){A.de('Ucu tut, sola doğru sürükle.');return}
  const L=RL[+k[1]];if(L>(ex.yer||9)){A.de('Orada duvar var, rampa sığmıyor.');return}s.L=L;A.ses('pick')},
 cekBas(s){s.b0=rx(s.L)},
 cek(s,k,dx,dy,A,ex){if(s.mesgul||s.ok)return;s.kay=1;const b=cl(s.b0-dx,rx(1.5),rx(Math.min(4,ex.yer||4)));s.L=Math.sqrt(b*b/RH/RH+1);const r=Math.round(s.L*2);if(r!==s.r){s.r=r;A.ses('tick')}},
 birak(s,k,A,ex){s.kay=0;s.L=RL.filter(L=>L<=(ex.yer||9)).reduce((a,L)=>Math.abs(L-s.L)<Math.abs(a-s.L)?L:a);A.ses('pick')},iptal(s,k,A,ex){this.birak(s,k,A,ex)},
 ciz(s,ex){if(ex.iki)return dunya(218,RG,'saha')+`<g data-a="yl"></g><g data-k="git" aria-label="İkisini de it"></g>`;const w=ex.yer?RT-rx(ex.yer)-16:0;
  return dunya(282,RG,'saha')+(ex.guc?etiket(100,26,`Anka en çok ${ex.guc} N iter`,{s:13}):'')+
  (w?`<path d="M${f1(w)} ${RG-52}V${RG}" stroke="${I}" stroke-width="17"/><path d="M${f1(w)} ${RG-52}V${RG}" stroke="${GK.red}" stroke-width="11" stroke-dasharray="10 7"/>${etiket(Math.max(36,w),RG-66,'Duvar',{s:12})}`:'')+
  (ex.sec&&!ex.izle?RL.map((L,i)=>L>(ex.yer||9)?'':`<g data-k="b${i}" aria-label="${tr(L)} metre rampa"><rect x="${f1(RT-rx(L)-18)}" y="${RG+2}" width="36" height="28" fill="transparent"/><circle cx="${f1(RT-rx(L))}" cy="${RG+14}" r="5" fill="#FFF8EC" ${S2}/></g>`).join(''):'')+
  golge(330,RG+4,38)+blok(RT,RG-RH+10,70,10,10,GK.steelD)+`<path d="M${RT+8} ${RG-RH+10}H372V${RG-10}H${RT+8}Z" fill="${GK.steelD}" ${S2}/>${cark(RT+26,RG-10,13,'#3A392F')}`+
  `<g data-a="yl"></g>`+(ex.sec?`<g data-k="uc" data-c aria-label="Rampanın ucu"><g data-a="uc"><rect x="-26" y="-34" width="52" height="54" fill="transparent"/>${ex.izle||s.ok||s.mesgul?'':`<g class="ia-nab"><path d="M-12 -9l-10 7l10 7M12 -9l10 7l-10 7" fill="none" stroke="${GK.ember}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g><circle cy="-2" r="8" fill="${GK.ember}" ${S3}/>`}</g></g>`:'')+
  (ex.izle?'':tepsi(218,56)+git(180,245,'İt',{w:190,h:38,kapali:!!(s.mesgul||s.ok)}))},
 /* p: 0-1. Rampa: M (tepe x), yon: 1 sağa tırmanır, -1 sola */
 kutu(L,p,M,yon,F,yaz,kim,mood,yuk){const b=rx(L),a=Math.atan2(RH,b),y0=-b+Math.min(40,b*.5),son=30,u=p<.86?p/.86:1,v=p<.86?0:(p-.86)/.14,lx=y0-y0*u+son*v,ly=-RH*(b+Math.min(0,lx))/b,r=p<.86?-a*180/P:-a*180/P*cl(1-v*3,0,1),k=24,x=M+yon*lx,y=RG+ly;
  const it=`<g transform="translate(${f1(x)} ${f1(y)}) scale(${yon} 1) rotate(${f1(r)})">${kim==='anka'?`<g transform="translate(${-k/2-15} 4)">${Anka(0,0,34,mood)}</g>`:`<g transform="translate(${-k/2-13} -13) scale(.42)">${iaRes('robot')}</g>`}${yaz&&v<.3?okc(k/2+5,-k/2,F*5+10,0,KR):''}</g>`;
  return it+`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r*yon)})">${blok(-k/2,0,k,k,7,GK.terra)}</g>`+(yaz?etiket(f1(cl(x+(yon>0?-10:10),26,334)),Math.round(y-k-34),tr(+F.toFixed(1))+' N',{s:15,f:'#FFE3A8'}):'')},
 yol:(L,M,yon,yaz)=>{const b=rx(L),x=M-yon*b,mx=M-yon*b*.5;return `<path d="M${f1(x)} ${RG}L${M} ${RG-RH}V${RG}Z" fill="${GK.gold}" ${S3}/><path d="M${f1(x+yon*9)} ${RG-4}L${M} ${RG-RH+3}" stroke="#fff" stroke-width="3" opacity=".45"/>`+(yaz?yazi(f1(M-yon*b*.27),RG-9,tr(+L.toFixed(1))+' m',{s:15}):'')},
 hareket(svg,s,dt,A,ex){if(s.mesgul||s.ok){s.t+=dt;if(s.tamam){s.p=cl(s.t/1.7,0,1);if(s.p>=1&&!s.ok){s.ok=1;s.mesgul=0;A.ses('coin');A.yenile();return}}else{s.p=.13*Math.sin(cl(s.t/1.1,0,1)*P);if(s.t>1.25){s.mesgul=0;s.p=0;s.t=0;A.yanlis(`Kutu geri kaydı. ${tr(ex.yuk/s.L)} N gerekiyor. Rampayı uzat.`);A.yenile();return}}}
  const g=q(svg,'yl');if(!g)return;
  if(ex.iki){const [a,b]=ex.iki,M=a>b?212:88,W=60,go=s.t>0;g.innerHTML=this.yol(a,M,1,1)+this.yol(b,M+W,-1,1)+`<rect x="${M}" y="${RG-RH}" width="${W}" height="${RH}" fill="${GK.steelD}" ${S3}/><path d="M${M+8} ${RG-RH+12}H${M+W-8}" stroke="#fff" stroke-width="3" opacity=".3"/>`+this.kutu(a,s.p*.93,M,1,ex.yuk/a,go&&!ex.cizgi,'anka',s.ok?'cheer':'happy')+this.kutu(b,s.p*.93,M+W,-1,ex.yuk/b,go&&!ex.cizgi,'robot')+(ex.cizgi&&s.ok?`<path d="M14 ${RG-RH-26}H346" stroke="${KR}" stroke-width="4" stroke-dasharray="9 7"/>${etiket(282,RG-RH-44,'Aynı yükseklik',{s:13})}`:'');return}
  const go=!ex.izle||s.g||s.t>0;g.innerHTML=this.yol(s.L,RT,1,1)+this.kutu(s.L,s.p,RT,1,ex.yuk/s.L,go||ex.goster,'anka',s.ok?'cheer':s.mesgul&&!s.tamam?'wow':'happy');T(q(svg,'uc'),`translate(${f1(RT-rx(s.L))} ${RG})`)}};

/* ===== Kuyu: çıkrığın kolu uzadıkça çevirmek kolaylaşır =====
   İp, 16 birim yarıçaplı mile sarılır; kol 1, 2 ya da 3 kat uzun. Kuvvet = yuk ÷ kol. {yuk:N, kol | iki:[3,1] | secim:[1,2,3], guc:N}  tuşlar: k1 k2 k3, kol (sonuna kadar çevir) */
const CR=16,CY=78,CT=6.6;
OYN.kuyu={yuk:ex=>ex.secim?318:248,kes:()=>248,ip:'Kolu saat yönünde çevir.',
 coz:ex=>ex.secim?['k'+ex.secim.find(k=>ex.yuk/k<=ex.guc),'kol']:['kol'],
 bas:ex=>({k:ex.iki||[ex.kol||0],a:0,h:0,sh:0,z:0,son:0}),
 parmak(s,ex,m){if(s.mesgul||s.a>CT*.98)return null;const k=s.k[0];if(ex.secim&&(!k||ex.yuk/k>ex.guc)){const i=ex.secim.findIndex(k=>ex.yuk/k<=ex.guc);return m>1?{x:62+i*118,y:283}:k?null:{x:180,y:283}}const R=Math.max(24,k*CR),a=s.h-P/2;return{x:180+Math.cos(a)*R,y:CY+Math.sin(a)*R,x2:180+Math.cos(a+1.6)*(R+14),y2:CY+Math.sin(a+1.6)*(R+14)}},
 bitti:s=>s.a>=CT*.985&&s.son>.7,yeter:(s,ex)=>ex.guc==null||ex.yuk/s.k[0]<=ex.guc+1e-9,
 cevir(s,k,d,A,ex){if(s.mesgul||!s.k[0]||Math.abs(d)<.004)return;if(!this.yeter(s,ex)){if(!s.mesgul){s.mesgul=1;s.zor=0}return}s.h=s.a=cl(s.a+d,0,CT);if((s.z+=Math.abs(d))>.7){s.z=0;A.ses('tick')}},
 dokun(s,k,A,ex){if(s.mesgul)return;if(/^k\d/.test(k)){s.k=[+k[1]];s.a=s.h=s.son=0;A.ses('pick');A.de('Şimdi kolu çevir.');return}if(!s.k[0]){A.de('Önce bir kol seç.');return}s.mesgul=1;s.zor=0;s.oto=this.yeter(s,ex);A.ses(s.oto?'whoosh':'thud')},
 ciz(s,ex){const iki=ex.iki,X=iki?[92,268]:[180],T0=[1,2,3];return `<rect width="360" height="${ex.secim?318:248}" fill="#D6E9EA"/><circle cx="328" cy="30" r="18" fill="#FBE3A0"/><rect y="146" width="360" height="${ex.secim?172:102}" fill="#A8794A"/><rect y="146" width="360" height="16" fill="#9DB875"/><path d="M0 146H360M0 162H360" stroke="${I}" stroke-width="3"/>${[[24,190],[60,226],[320,184],[338,228],[180+(iki?0:96),206],[iki?166:92,184]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="#8C6138"/>`).join('')}`+
  X.map((x,i)=>`<path d="M${x-40} 146H${x+10}V248H${x-40}Z" fill="#4A3A2A" ${S3}/><path d="M${x-40} 236H${x+10}V248H${x-40}Z" fill="#5E9FC0"/><path d="M${x-48} 134H${x-36}V166H${x-48}ZM${x+6} 134H${x+18}V166H${x+6}Z" fill="#9A968A" ${S3}/><path d="M${x+12} 134L${x} ${CY}L${x-40} 134" fill="none" stroke="${I}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><path d="M${x+12} 134L${x} ${CY}L${x-40} 134" fill="none" stroke="#B98A4E" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><g data-a="w${i}"></g>`).join('')+
  (iki?'<g data-k="kol" aria-label="İki kolu da çevir"></g>':`<g data-k="kol" data-r data-cx="180" data-cy="${CY}" aria-label="Kolu çevir"><circle cx="180" cy="${CY}" r="74" fill="transparent"/><g data-a="kl"></g></g>`)+
  (ex.guc!=null?Anka(318,146,58,s.zorT?'wow':s.a>CT*.98?'cheer':'happy')+etiket(286,178,`Anka ${ex.guc} N çevirir`,{s:12}):'')+
  (ex.secim?tepsi(252,60)+ex.secim.map((k,i)=>tus('k'+k,62+i*118,281,108,46,['','Kısa kol','Orta kol','Uzun kol'][k],{on:s.k[0]===k,s:14,ic:`<path d="M${-k*9} -3H${k*9}" stroke="${I}" stroke-width="9" stroke-linecap="round"/><path d="M${-k*9} -3H${k*9}" stroke="${GK.yellow}" stroke-width="4.500" stroke-linecap="round"/>`})).join(''):'')},
 hareket(svg,s,dt,A,ex){if(s.mesgul){if(s.oto){s.a=s.h=Math.min(CT,s.a+dt*3.6);if(s.a>=CT){s.mesgul=0;s.oto=0;A.ses('coin')}}else{s.zor=(s.zor||0)+dt;s.zorT=1;if(s.zor>1){const k=s.k[0];s.mesgul=0;s.zor=0;s.zorT=0;A.yanlis(`Kol dönmedi. ${tr(ex.yuk/k)} N gerekiyor, Anka ${ex.guc} N uygular.`);A.yenile();return}}}
  if(s.a>=CT*.985)s.son+=dt;const X=ex.iki?[92,268]:[180],sal=s.mesgul&&!s.oto?Math.sin(s.zor*46)*.07:0;
  X.forEach((x,i)=>{const g=q(svg,'w'+i),k=s.k[i],a=s.h+sal,ky=228-a*CR,F=ex.yuk/k;if(!g)return;const kol=k?`<g transform="translate(${x} ${CY}) rotate(${f1(a*180/P)})"><path d="M0 0V${-Math.max(22,k*CR)}" stroke="${I}" stroke-width="15" stroke-linecap="round"/><path d="M0 0V${-Math.max(22,k*CR)}" stroke="${GK.yellow}" stroke-width="8" stroke-linecap="round"/><circle cy="${-Math.max(22,k*CR)}" r="11" fill="${GK.red}" ${S3}/></g><circle cx="${x}" cy="${CY}" r="5" fill="#FFF8EC" ${S2}/>`:'';
   g.innerHTML=`<path d="M${x-CR} ${CY}V${f1(ky-14)}" stroke="${I}" stroke-width="5"/><path d="M${x-CR} ${CY}V${f1(ky-14)}" stroke="${GK.gold}" stroke-width="2"/><path d="M${x-CR-14} ${f1(ky-2)}Q${x-CR} ${f1(ky-24)} ${x-CR+14} ${f1(ky-2)}" fill="none" stroke="${I}" stroke-width="3.500"/><path d="M${x-CR-16} ${f1(ky-4)}H${x-CR+16}L${x-CR+12} ${f1(ky+20)}H${x-CR-12}Z" fill="${GK.blue}" ${S3}/>${yazi(x-CR,f1(ky+12),ex.yuk,{s:13,c:'#fff'})}<circle cx="${x}" cy="${CY}" r="${CR+3}" fill="#C79A63" ${S3}/><circle cx="${x}" cy="${CY}" r="${CR-3}" fill="none" stroke="#8E6233" stroke-width="2.500"/>`+(ex.iki?kol:'')+(k&&(s.a>.05||s.zorT)?etiket(ex.iki?x+44:x+92,ex.iki?120:CY-46,tr(+F.toFixed(1))+' N',{s:15,f:'#FFE3A8'}):'');
   if(!ex.iki){const n=q(svg,'kl');if(n)n.innerHTML=kol}})}};
OYN.kuyusec=Object.assign({},OYN.kuyu,{ip:'Kolu seç, sonra saat yönünde çevir.'});

/* ================= DERSLER ================= */
const KLK=['Kaya kalkar','Kaya kalkmaz'],KD=(q,o,a,neden,tip)=>Object.assign({t:'sor',q,sahne:'kaldirac',izle:1,opts:KLK,sabit:1,a,oynat:['git'],sure:1500,neden,tip},o);
const EG=[['egik:sol','Sol iner'],['egik:duz','Düz durur'],['egik:sag','Sağ iner']],dn=(q,sol,sag,a,neden)=>({t:'sor',q,sahne:'denk',sol,sag,opts:EG,sabit:1,a,oynat:['birak'],sure:1900,neden,tip:'Her yükün ağırlığını, durduğu sayıyla çarp.'});
dersYaz('mk04',{v:2,title:'Kaldıraçlar',is:'Koca kayayı nasıl kaldırırız?',ogren:[['tahterevalli','Kaldıraç'],['kaldir:yakin','Destek yüke yakın'],['kapi:kol','Uzaktan bas']],ex:[
 {t:'oyna',q:'Desteği sürükle, sonra bas. Kaya kalksın!',sahne:'kaldirac',ne:'destek',yuk:5,guc:3,d:4,tip:'Desteği kayaya doğru kaydır.',neden:'Destek kayaya yaklaşınca Anka\'nın gücü yetti.'},
 KD('Bu kaya daha ağır, destek de uzakta. Ne olur?',{yuk:8,guc:3,d:4},1,'Destek uzakta. Kayanın kolu uzun, Anka\'nınki kısa kaldı.','Yeşil kol mu uzun, kırmızı kol mu?'),
 KD('Desteği kayanın dibine koyduk. Şimdi ne olur?',{yuk:8,guc:3,d:1},0,'Anka\'nın kolu uzadı. Aynı Anka, aynı kaya, bu kez kalktı!','Yeşil kol mu uzun, kırmızı kol mu?'),
 {t:'kelime',ad:'Kaldıraç',p:'Desteğin üstünde dönen çubuk. Uzun koldan basınca ağır yük kalkar.',sahne:'kaldirac',izle:1,yuk:8,guc:3,d:1,oynat:['git'],sure:1900},
 {t:'sor',q:'Destek sabit. Anka nereye basarsa kaya kalkar?',sahne:'kaldirac',izle:1,bekle:1,yuk:5,guc:3,d:2,yer:[[179,140,'Desteğe yakın',27],[304,112,'Uca',27]],a:1,oynat:['p6','git'],sure:1500,neden:'Destekten uzağa basınca kuvvet büyür.',tip:'Hangi yer desteğe daha uzak?'},
 {t:'oyna',q:'Bu kez Anka\'yı sürükle, sonra bas.',sahne:'kaldirac',ne:'el',yuk:4,guc:3,d:2,el:3,tip:'Anka destekten uzaklaşsın.',neden:'Uzaktan basmak işi kolaylaştırdı.'},
 {t:'sec',q:'Ağır kapıyı nereden itmek daha kolay?',kart:[['kapi:mentese','Menteşenin yanından'],['kapi:kol','Kolun yanından']],a:1,tip:'Kapı menteşede döner. Uzağı mı kolay, yakını mı?',neden:'Kapı kolu bu yüzden menteşeden uzağa takılır.'},
 dn('İki yük de 2 numarada. Bırakınca ne olur?',[[20,2]],[[10,2]],0,'Uzaklık aynı. Ağır olan aşağı indi.'),
 dn('Hafif yükü 4 numaraya koyduk. Bırakınca ne olur?',[[20,2]],[[10,4]],1,'20 × 2 = 40, 10 × 4 = 40. İki yan eşit.'),
 {t:'oyna',q:'Yükü öyle bir yere koy ki çubuk düz dursun.',sahne:'terazi',tema:'park',sol:[[30,2]],sag:[20],tip:'İki yanda ağırlık × uzaklık eşit olmalı.',neden:'Ağırlık × uzaklık iki yanda eşit oldu.',sv:[{sol:[[20,1]],sag:[10]},{sol:[[30,2]],sag:[20]},{sol:[[40,3]],sag:[30]}]},
 {t:'oyna',q:'Kaldıraç gibi çalışanları bul.',sahne:'topla',liste:[['makas','Makas',1],['bardak','Bardak',0,'Bardakta dönen bir kol yok.'],['tahterevalli','Tahterevalli',1],['kitap','Kitap',0,'Kitapta destek yok.'],['elarabasi','El arabası',1],['top','Top',0,'Topun kolu yok.']],neden:'Hepsinde bir destek ve onun çevresinde dönen kol var.',tip:'Bir noktanın çevresinde dönen kolu var mı?'},
 {t:'oyna',boss:true,q:'Dev kaya! Hem desteği hem Anka\'yı yerleştir.',sahne:'kaldirac',ne:'iki',yuk:14,guc:3,d:4,el:5,tip:'Destek kayaya yakın, Anka uçta olsun.',neden:'Anka\'nın kolu en uzun hâline geldi. Dev kaya kalktı!',sv:[{yuk:8},{yuk:11},{yuk:14}]}]});

const IK=[[74,206,'Tek ip',34],[238,206,'İki ip',34]];
dersYaz('mk05',{v:2,title:'Makaralar',is:'Ağır kutuyu iple yukarı çekelim!',ogren:[['makara','Makara yön değiştirir'],['makarah','İpler yükü paylaşır']],ex:[
 {t:'oyna',q:'Halkayı aşağı çek. Kutuya ne oluyor?',sahne:'palanga',n:1,yuk:4,neden:'Sen aşağı çektin, kutu yukarı çıktı.',tip:'Turuncu halkayı tut, aşağı sürükle.'},
 {t:'kelime',ad:'Makara',p:'Üstünden ip geçen tekerlek. Çekme yönünü değiştirir.',sahne:'palanga',izle:1,n:1,yuk:4,oynat:['ip'],sure:1600},
 {t:'sor',q:'Kutu 6 N. Tek ip taşıyor. Kaç N ile çekeriz?',sahne:'palanga',izle:1,n:1,yuk:6,opts:['3 N','6 N','12 N'],sabit:1,a:1,oynat:['ip'],sure:1600,neden:'Yükün hepsi tek ipte. Makara yalnız yönü değiştirdi.',tip:'Yükü paylaşan başka ip var mı?'},
 {t:'oyna',q:'Kutuya da bir makara taktık. Yine çek.',sahne:'palanga',n:2,yuk:6,neden:'Kutuyu iki ip taşıdı. Bu kez 3 N yetti.',tip:'Halkayı sonuna kadar çek.'},
 {t:'sor',q:'Kutular aynı. Hangisini çekmek daha kolay?',sahne:'palanga',izle:1,iki:[1,2],yuk:8,yer:IK,a:1,oynat:['ip'],sure:1700,neden:'İki ip yükü paylaştı: 8 N yerine 4 N.',tip:'Kutuyu tutan ipleri say.'},
 {t:'kelime',ad:'Hareketli makara',p:'Yükle birlikte yükselir. Yükü iki ip paylaşır.',sahne:'palanga',izle:1,n:2,yuk:8,oynat:['ip'],sure:1900},
 {t:'sor',q:'Bu düzende kutuyu kaç ip taşıyor?',sahne:'palanga',izle:1,n:4,yuk:8,opts:['2 ip','4 ip','5 ip'],sabit:1,a:1,oynat:['say'],sure:2100,neden:'Dört ip kutuyu tutuyor. Çektiğin uç sayılmaz.',tip:'Turuncu makaralara bağlı ipleri say.'},
 {t:'sor',q:'Yük 8 N, dört ip taşıyor. Kaç N yeter?',sahne:'palanga',izle:1,n:4,yuk:8,opts:['2 N','4 N','8 N'],sabit:1,a:0,oynat:['ip'],sure:2600,neden:'8 ÷ 4 = 2 N.',tip:'Yükü ip sayısına böl.'},
 {t:'oyna',q:'Makarayla çalışanları bul.',sahne:'topla',liste:[['vinc','Vinç',1],['kitap','Kitap',0,'Kitapta ip yok.'],['bayrak','Bayrak direği',1],['semsiye','Şemsiye',0,'Şemsiyede ip yok.'],['asansor','Asansör',1],['kutu','Kutu',0,'Kutu yalnızca yük.']],neden:'Üçünde de ip ya da halat bir tekerlekten geçer.',tip:'Bir şeyi iple yukarı çeken hangisi?'},
 {t:'sor',q:'Kutular 1 m yükselecek. Hangisinde ipi daha uzun çekeriz?',sahne:'palanga',izle:1,iki:[1,2],olc:1,yuk:8,yer:IK,a:1,oynat:['ip'],sure:1900,neden:'Az kuvvetin bedeli var: 2 m ip çektik.',tip:'İki ipin ikisi de kısalmalı.'},
 {t:'oyna',q:'Yeten en az ipli düzeni seç, sonra halkayı çek.',sahne:'palangasec',secim:[1,2,4],yuk:6,guc:3,tip:'Yükü ip sayısına böl, Anka\'nın gücüyle karşılaştır.',neden:'Yük iplere bölündü, Anka\'nın gücü yetti.',sv:[{yuk:4,guc:4},{yuk:6,guc:3},{yuk:10,guc:5}]},
 {t:'oyna',boss:true,q:'En ağır kutu! Yeten en az ipli düzeni bul.',sahne:'palangasec',secim:[1,2,4],yuk:12,guc:4,tip:'12\'yi önce 1\'e, sonra 2\'ye, sonra 4\'e böl.',neden:'12 ÷ 4 = 3 N. Anka\'nın gücü yetti.',sv:[{yuk:8,guc:4,tip:'8\'i önce 1\'e, sonra 2\'ye böl.',neden:'8 ÷ 2 = 4 N. Anka\'nın gücü yetti.'},{yuk:12,guc:4},{yuk:10,guc:3,tip:'10\'u önce 1\'e, sonra 2\'ye, sonra 4\'e böl.',neden:'10 ÷ 4 = 2,5 N. Anka\'nın gücü yetti.'}]}]});

const IR=[[56,176,'Kısa rampa',34],[276,164,'Uzun rampa',34]];
dersYaz('mk06',{v:2,title:'Rampa ve Çıkrık',is:'Uzun yol, kolay iş!',ogren:[['rampa','Rampa'],['cikrik','Çıkrık'],['ok:asagi','Uzun yol, az kuvvet']],ex:[
 {t:'oyna',q:'Rampanın ucunu sürükle, sonra kutuyu it.',sahne:'egikyol',sec:1,yuk:12,guc:4,boy:1.5,tip:'Ucu sola çek, rampa uzasın.',neden:'Rampa uzadıkça itmek kolaylaştı.'},
 {t:'sor',q:'Kutular aynı. Hangi rampada itmek daha kolay?',sahne:'egikyol',izle:1,iki:[1.5,3],yuk:12,yer:IR,a:1,oynat:['git'],sure:2000,neden:'Uzun rampa daha yatık: 8 N yerine 4 N yetti.',tip:'Dik yokuş mu yorar, yatık yokuş mu?'},
 {t:'kelime',ad:'Rampa',p:'Yükü yukarı çıkaran eğik yol. Uzadıkça itmek kolaylaşır.',sahne:'egikyol',izle:1,boy:4,yuk:12,oynat:['git'],sure:2100},
 {t:'sor',q:'İtince hangi kutu daha yükseğe çıkar?',sahne:'egikyol',izle:1,iki:[1.5,3],cizgi:1,yuk:12,opts:['Soldaki','Sağdaki','İkisi eşit'],sabit:1,a:2,oynat:['git'],sure:2200,neden:'Yol farklı, yükseklik aynı.',tip:'Rampaların bittiği yere bak.'},
 {t:'sor',q:'4 m rampayı 2 m yaptık. Gereken itme ne olur?',sahne:'egikyol',izle:1,goster:1,boy:4,yuk:12,opts:['Azalır','Aynı kalır','Artar'],sabit:1,a:2,oynat:['b1','git'],ara:900,sure:2100,neden:'Yol yarıya indi, kuvvet iki katına çıktı: 3 N yerine 6 N.',tip:'Rampa dikleşince itmek zorlaşır mı?'},
 {t:'oyna',q:'Rampayı duvara çarpmadan yeterince uzat, sonra it.',sahne:'egikyol',sec:1,yuk:12,guc:4,yer:3,boy:1.5,tip:'Duvar izin verdiği kadar uzat.',neden:'Rampa hem sığdı hem itmeye yetti.',sv:[{yuk:8,guc:4,yer:3},{yuk:12,guc:4,yer:3},{yuk:12,guc:3,yer:4}]},
 {t:'oyna',q:'Kolu çevir, kovayı kuyudan çıkar.',sahne:'kuyu',kol:2,yuk:6,tip:'Kırmızı tutacağı saat yönünde döndür.',neden:'Kol döndü, ip sarıldı, kova yükseldi.'},
 {t:'kelime',ad:'Çıkrık',p:'Kolu çevirince ip mile sarılır, yük yükselir.',sahne:'kuyu',izle:1,kol:3,yuk:6,oynat:['kol'],sure:2300},
 {t:'sor',q:'Kovalar aynı. Hangi kolu çevirmek daha kolay?',sahne:'kuyu',izle:1,iki:[3,1],yuk:6,yer:[[92,66,'Uzun kol',50],[268,66,'Kısa kol',50]],a:0,oynat:['kol'],sure:2300,neden:'Uzun kolda elin daha uzun yol gider, 2 N yeter.',tip:'Kapıyı uzaktan itmeyi hatırla.'},
 {t:'evet',q:'Bu bir rampa mı?',kart:[['kaydirak','Kaydırak',true],['cikrik','Çıkrık',false],['rampali','Tekerlekli sandalye yolu',true],['makara','Makara',false]],tip:'Eğik bir yol görüyor musun?'},
 {t:'oyna',q:'Anka\'nın gücüne uygun kolu tak ve çevir.',sahne:'kuyusec',secim:[1,2,3],yuk:6,guc:3,tip:'Kol kaç kat uzunsa kuvvet o kadar bölünür.',neden:'Kol uzadı, Anka\'nın gücü yetti.',sv:[{yuk:6,guc:3},{yuk:8,guc:4},{yuk:9,guc:3}]},
 {t:'oyna',boss:true,q:'En ağır kasa! Rampayı kur, kamyona çıkar.',sahne:'egikyol',sec:1,yuk:16,guc:4,yer:4,boy:1.5,tip:'Kasayı rampa boyuna böl. Anka\'nın gücünü geçmesin.',neden:'16 ÷ 4 = 4 N. Uzun rampa işi çözdü.',sv:[{yuk:12,guc:6,yer:3,neden:'12 ÷ 2 = 6 N. Rampa uzadı, Anka\'nın gücü yetti.'},{yuk:16,guc:4,yer:4},{yuk:18,guc:6,yer:3,neden:'18 ÷ 3 = 6 N. Rampa uzadı, Anka\'nın gücü yetti.'}]}]});

dersYaz('mkg2',{v:2,title:'Görev: Taşınma günü',gorev:{h:'Kukla atölyesi taşınıyor',p:'Eşyalar ağır, sokak dar. Basit makinelerle hepsini kamyona taşı.',son:'Atölye yeni yerinde! Ağır yükleri makinelerle kaldırdın.'},ogren:[['tahterevalli','Kaldıraç'],['makarah','Makara'],['rampa','Rampa']],ex:[
 {t:'oyna',q:'Dolabın altına çubuk soktuk. Desteği yerleştir, kaldır.',sahne:'kaldirac',ne:'destek',esya:'dolap',yuk:9,guc:3,d:3,tip:'Destek dolaba yakın olsun.',neden:'Dolap kalktı, altına tekerlek sığar.'},
 dn('Sandıkları sırıkla taşıyacağız. Sırık düz durur mu?',[[30,1]],[[10,2]],0,'30 × 1 = 30, 10 × 2 = 20. Sol ağır bastı.'),
 {t:'oyna',q:'Sağdaki sandığın yerini bul, sırık düz dursun.',sahne:'terazi',tema:'kol',sol:[[30,1]],sag:[10],tip:'Hafif sandığı kaç kat uzağa koymalı?',neden:'Üç kat hafif yük, üç kat uzakta dengeledi.',sv:[{sol:[[20,1]],sag:[10]},{sol:[[30,1]],sag:[10]},{sol:[[40,3]],sag:[30]}]},
 {t:'oyna',q:'Kukla sandığını çek. En az ipli düzeni seç.',sahne:'palangasec',secim:[1,2,4],yuk:8,guc:4,tip:'Yükü ip sayısına böl.',neden:'İpler yükü paylaştı, sandık yükseldi.',sv:[{yuk:6,guc:3},{yuk:8,guc:4},{yuk:12,guc:4}]},
 {t:'sor',q:'Sandık 1 m yükseldi. Dört ipte kaç metre ip çektik?',sahne:'palanga',izle:1,n:4,olc:1,yuk:8,opts:['1 m','2 m','4 m'],sabit:1,a:2,oynat:['ip'],sure:2700,neden:'Dört ipin her biri 1 m kısaldı.',tip:'Her ip 1 m kısalırsa elinden toplam ne kadar geçer?'},
 {t:'bagla',q:'Hangi iş, hangi makineyle?',cift:[['makarah','Makara',null,'Yükü iplere paylaştırır'],['rampa','Rampa',null,'Yükü eğik yolda çıkarır'],['cikrik','Çıkrık',null,'Kol dönünce ip sarılır']],tip:'İpi saran kolu olan hangisi?',neden:'Üçü de az kuvvetle iş yaptırır.'},
 {t:'sor',q:'Kuyudan su çekeceğiz. Hangi kol daha çok yorar?',sahne:'kuyu',izle:1,iki:[1,2],yuk:8,yer:[[92,66,'Kısa kol',50],[268,66,'Uzun kol',50]],a:0,oynat:['kol'],sure:2300,neden:'Kısa kolda 8 N gerekti, uzun kolda 4 N.',tip:'Yoran, daha çok kuvvet isteyendir.'},
 {t:'evet',q:'İşi kolaylaştırır mı?',kart:[['rampa','Rampayı uzatmak',true],['kapi:mentese','Kapıyı menteşeden itmek',false],['makarah','Yükü daha çok ipe asmak',true],['kaldir:uzak','Desteği yükten uzaklaştırmak',false]],tip:'Elin daha uzun yol alıyorsa kuvvet azalır.'},
 {t:'oyna',boss:true,q:'Son sandık! Rampayı kur, kamyona çıkar.',sahne:'egikyol',sec:1,yuk:12,guc:4,yer:3,boy:1.5,tip:'Rampa duvara değmeden uzasın.',neden:'Son sandık da kamyonda!',sv:[{yuk:10,guc:5,yer:3},{yuk:12,guc:4,yer:3},{yuk:12,guc:3,yer:4}]}]});

kupaYaz('mk2',[
 KD('Destek kayaya yakın, Anka uçta. Ne olur?',{yuk:12,guc:3,d:1},0,'Anka\'nın kolu beş kat uzun. Kaya kalktı.','Hangi kol daha uzun?'),
 {t:'sor',q:'Yük 12 N, iki ip taşıyor. Kaç N yeter?',sahne:'palanga',izle:1,n:2,yuk:12,opts:['6 N','12 N','24 N'],sabit:1,a:0,oynat:['ip'],sure:1900,neden:'12 ÷ 2 = 6 N.',tip:'Yükü ip sayısına böl.'},
 {t:'evet',q:'Gereken kuvveti azaltır mı?',kart:[['makara','Yalnız çekme yönünü değiştirmek',false],['rampa','Rampayı uzatmak',true],['cikrik','Çıkrığın kolunu uzatmak',true],['kaldir:uzak','Desteği yükten uzaklaştırmak',false]],tip:'Elin daha uzun yol alıyorsa kuvvet azalır.'},
 dn('Solda 10 kg, sağda 20 kg var. Bırakınca ne olur?',[[10,4]],[[20,2]],1,'10 × 4 = 40, 20 × 2 = 40. İki yan eşit.'),
 {t:'sor',q:'Hangi rampada kutuyu itmek daha zor?',sahne:'egikyol',izle:1,iki:[1.5,3],yuk:12,yer:IR,a:0,oynat:['git'],sure:2000,neden:'Kısa rampa dik. 4 N yerine 8 N gerekti.',tip:'Dik olan mı zorlar, yatık olan mı?'},
 {t:'mc',q:'12 N yükü 4 m rampada itiyoruz, yükseklik 1 m. Kuvvet kaç N?',opts:['3 N','4 N','8 N'],a:0,tip:'Yükü rampanın boyuna böl.',neden:'12 ÷ 4 = 3 N.'}]);
})();
