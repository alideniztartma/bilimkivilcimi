/* #BilimKıvılcımı · Mekanik 3. ünite (mk3): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Sahneler: dizi (yan yana dişliler, yöne göre renk değiştirir), oran (iki çarkı çevir, turları say; dişli, kayış, zincir, yük),
   kule (saat kulesi: yönü ve hızı birlikte ayarla) */
'use strict';
(function(){
const {I,S2,S3,cl,f1,ton,q,T,tr,yazi,Anka,blok,golge,cark,dunya,tepsi,tus,git,ekran,etiket,yonOk,cisli}=OC;
const P=Math.PI,SAG=GK.ember,SOL=GK.blue,KR='#D8412F';

/* ===== Resimler ===== */
RES.cirpici=()=>`<path d="M-8 6Q-26 22 -8 42Q10 22 -8 6ZM12 6Q-6 22 12 42Q30 22 12 6Z" fill="none" stroke="${I}" stroke-width="7"/><path d="M-8 6Q-26 22 -8 42Q10 22 -8 6ZM12 6Q-6 22 12 42Q30 22 12 6Z" fill="none" stroke="${GK.steel}" stroke-width="3"/><path d="M2 -20V-44" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M2 -22V-43" stroke="${GK.red}" stroke-width="7" stroke-linecap="round"/><g transform="translate(2 -8)">${gGear(0,0,18,10,GK.gold)}</g><path d="M4 -8L32 -20V-30" fill="none" stroke="${I}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="-33" r="6" fill="${GK.red}" ${S2}/>`;
RES.kasabandi=()=>`<rect x="-46" y="4" width="92" height="28" rx="14" fill="#3A392F" ${S3}/><rect x="-38" y="11" width="76" height="14" rx="7" fill="#6B5A48"/>${[-30,0,30].map(x=>`<circle cx="${x}" cy="18" r="8" fill="${GK.steel}" ${S2}/>`).join('')}<path d="M-30 32V44M30 32V44" stroke="${I}" stroke-width="6" stroke-linecap="round"/><rect x="-22" y="-26" width="30" height="29" rx="3" fill="${GK.gold}" ${S3}/><path d="M-7 -26V3" stroke="${GK.rust}" stroke-width="4"/><path d="M18 -14h20m-8 -8l9 8l-9 8" fill="none" stroke="${GK.ember}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
RES.palet=()=>`<rect x="-22" y="-34" width="44" height="34" rx="8" fill="${GK.olive}" ${S3}/><circle cx="-9" cy="-19" r="6" fill="${GK.gold}" ${S2}/><circle cx="9" cy="-19" r="6" fill="${GK.gold}" ${S2}/><path d="M-30 -2H30L44 14L30 34H-30L-44 14Z" fill="#3A392F" ${S3} stroke-dasharray="none"/><path d="M-28 5H28L36 14L28 27H-28L-36 14Z" fill="#6B5A48"/>${[-22,0,22].map(x=>`<circle cx="${x}" cy="16" r="9" fill="${GK.steel}" ${S2}/>`).join('')}`;
/* Kayış çiftleri: kemer:duz · kemer:capraz · kemer:kb (küçükten büyüğe) */
RES.kemer=v=>{const a=v==='kb'?10:16,b=v==='kb'?20:16,x=v==='kb'?-32:-28,z=v==='kb'?24:28,d=yol(x,a,z,b,0,v==='capraz');return `<circle cx="${x}" cy="0" r="${a}" fill="${GK.ember}"/><circle cx="${z}" cy="0" r="${b}" fill="${GK.green}"/><path d="${d}" fill="none" stroke="${I}" stroke-width="9" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#B98A4E" stroke-width="4" stroke-linejoin="round"/><circle cx="${x}" cy="0" r="4" fill="${GK.cream}" ${S2}/><circle cx="${z}" cy="0" r="4" fill="${GK.cream}" ${S2}/>`};
/* Motor dişlisi (turuncu) ve çıkış dişlisi (yeşil): cift:kb küçükten büyüğe · cift:bk büyükten küçüğe · cift:ee eşit */
RES.cift=v=>{const [a,b]=v==='bk'?[29,14]:v==='ee'?[21,21]:[14,29],x=-43+a;return `<g transform="translate(${x} 0)">${cisli(a,Math.round(a/1.8)*2>>1,GK.ember,5)}</g><g transform="translate(${x+a+b-4} 0) rotate(${b===14?22:6})">${cisli(b,Math.round(b/1.8)*2>>1,GK.green,5)}</g>`};

/* ===== Dişli sırası =====
   Dönünce saat yönündekiler turuncu, tersine dönenler mavi olur. {n:2-7, yon:1|-1 (kendi dönerken ilk dişli), bos:yeri boş dişli, ucgen:1 (üç dişli birbirine değer), saat:1 (son dişlide saatin ibresi)}
   tuşlar: g0 (ilk dişliyi çevir), tak (boşluğa dişli koy), don (kendi döner) */
const DR={2:52,3:44,4:36,5:31,6:27,7:23},DY=106,dg=ex=>{const r=DR[ex.ucgen?3:ex.n],h=Math.min(8,r*.2),a=2*r-h;if(ex.ucgen)return{r:42,h,X:i=>180+[-38,38,0][i],Y:i=>[136,136,70.2][i]};return{r,h,X:i=>180+(i-(ex.n-1)/2)*a-(ex.saat?14:0),Y:()=>DY}};
OYN.dizi={yuk:ex=>ex.bos!=null&&!ex.izle?304:216,kes:()=>216,ip:'İlk dişliyi parmağınla çevir.',
 coz:ex=>(ex.bos!=null?['tak']:[]).concat(Array(6).fill('g0')),
 bas:ex=>({a:0,h:0,p:0,y:0,b:0,tk:ex.bos==null,son:0}),
 parmak(s,ex){const G=dg(ex);if(!s.tk)return{x:180,y:262,x2:G.X(ex.bos),y2:DY};return s.p>=1?null:{x:G.X(0)-G.r*.6,y:DY-G.r*.5,x2:G.X(0)+G.r*.65,y2:DY-G.r*.35}},
 bitti:s=>s.p>=1&&s.son>.5,
 yonu(s,d,A){s.b=cl(s.b+d,-.3,.3);const y=s.b>.12?1:s.b<-.12?-1:s.y;if(y!==s.y){s.y=y;A.yenile()}},
 cevir(s,k,d,A){s.h+=d;s.a+=d;if(s.tk)s.p=Math.min(1,s.p+Math.abs(d)/6);this.yonu(s,d,A);if((s.z=(s.z||0)+Math.abs(d))>.55){s.z=0;A.ses('tick')}},
 dokun(s,k,A,ex){if(k==='tak'){s.tk=true;s.y=s.b=0;A.ses('on');A.de('Oldu! Şimdi ilk dişliyi çevir.');return}if(k==='don'){s.oto=2.5;A.ses(ex.ucgen?'thud':'motor');if(!ex.ucgen)s.y=ex.yon||1;return}s.h+=1.3;s.y=1;s.b=.3;if(s.tk)s.p=Math.min(1,s.p+.2);A.ses('tick')},
 don:(s,ex,i)=>ex.bos==null||s.tk||i<ex.bos,
 ciz(s,ex){const G=dg(ex),n=ex.n||3,izl=Array.from({length:n},(_,i)=>i),yy=i=>s.y*(i%2?-1:1),N=12;
  return dunya(ex.bos!=null&&!ex.izle?304:216,184,'atolye')+(ex.saat?`<circle cx="${f1(G.X(n-1))}" cy="${DY}" r="${G.r+20}" fill="${GK.terra}" ${S3}/><circle cx="${f1(G.X(n-1))}" cy="${DY}" r="${G.r+13}" fill="#FFF8EC" ${S2}/>${Array.from({length:12},(_,i)=>`<path d="M0 ${-G.r-11}V${-G.r-(i%3?7:3)}" transform="translate(${f1(G.X(n-1))} ${DY}) rotate(${i*30})" stroke="${I}" stroke-width="${i%3?2:4}"/>`).join('')}`:'')+
  izl.map(i=>`<path d="M${f1(G.X(i))} ${G.Y(i)}V184" stroke="${I}" stroke-width="12"/><path d="M${f1(G.X(i))} ${G.Y(i)}V184" stroke="${GK.steelD}" stroke-width="6"/>`).join('')+
  izl.map(i=>i===ex.bos&&!s.tk?`<circle cx="${f1(G.X(i))}" cy="${DY}" r="${G.r-4}" fill="#FFF8EC" fill-opacity=".55" stroke="${GK.ember}" stroke-width="4" stroke-dasharray="8 6"/>`:
   `<g ${i?'':`data-k="g0" data-r data-cx="${f1(G.X(0))}" data-cy="${DY}" aria-label="İlk dişli"`}><circle cx="${f1(G.X(i))}" cy="${G.Y(i)}" r="${G.r}" fill="transparent"/><g data-a="g${i}">${cisli(G.r,N,ex.ucgen?[GK.ember,GK.blue,GK.oliveL][i]:s.y&&this.don(s,ex,i)?(yy(i)>0?SAG:SOL):i?GK.steel:GK.gold,G.h)}${ex.saat&&i===n-1?`<path d="M0 8V${-G.r-6}" stroke="${I}" stroke-width="8" stroke-linecap="round"/><path d="M0 4V${-G.r-4}" stroke="${KR}" stroke-width="3" stroke-linecap="round"/>`:''}</g></g>`).join('')+
  (ex.ucgen?'':izl.map(i=>(s.y&&this.don(s,ex,i)&&!(ex.saat&&i===n-1)?yonOk(f1(G.X(i)),DY-G.r-(n>4?14:20),yy(i),n>4?9:13,yy(i)>0?SAG:SOL):'')+(ex.saat&&i===n-1?'':etiket(f1(G.X(i)),200,i+1,{s:13}))).join(''))+(ex.ucgen&&s.kil?`<g transform="translate(180 116) scale(.44)">${RES.hayir()}</g>`:'')+
  (s.tk||ex.izle?'':tepsi(218,80)+`<g data-k="tak" data-d aria-label="Boşluğa dişli koy"><circle cx="180" cy="258" r="40" fill="transparent"/><g transform="translate(180 258) scale(${f1(Math.min(1,34/G.r))})">${cisli(G.r,N,GK.oliveL,G.h)}</g></g>`)},
 hareket(svg,s,dt,A,ex){const G=dg(ex),n=ex.n||3;if(s.oto>0){s.oto-=dt;if(ex.ucgen){s.sal=Math.sin(s.oto*34)*2.2*(s.oto>.2);if(s.oto<1.5&&!s.kil){s.kil=1;A.ses('thud');A.yenile()}}else s.h+=(ex.yon||1)*dt*1.9}
  s.a+=(s.h-s.a)*Math.min(1,dt*9);if(s.p>=1)s.son+=dt;const d=s.a*180/P;
  for(let i=0;i<n;i++){const v=this.don(s,ex,i)?d:0;T(q(svg,'g'+i),`translate(${f1(G.X(i))} ${G.Y(i)}) rotate(${f1(ex.ucgen?(i?15:0)+(s.sal||0)*(i%2?-1:1):i%2?-v+15:v)})`)}}};

/* ===== İki çark: turları say =====
   {m,c: soldakinin ve sağdakinin diş sayısı ya da çapı, bag:undefined (dişli)|'kayis'|'capraz'|'zincir', hedef:sağdaki kaç tur atsın, kayar:1 (gevşek kayış), bis:1 (pedal ve arka teker),
    yuk:k (yükü kaldırmak için k kat güç gerek), secim:[...] (çıkış dişlisini seç, yeten en küçüğü)}
   tuşlar: g0 (yarım tur), tur (soldaki tam bir tur), cal (yükü çek), d0-d2, git */
const OY=90,ORK=1.9,og=(s,ex)=>{const b=s.b||0;if(ex.bag){const k=46/Math.max(ex.m,b);return{r1:ex.m*k,r2:b*k,h:0,x1:104,x2:256}}
  const mx=ex.secim?Math.max(...ex.secim):Math.max(ex.m,b),k=ex.yuk?Math.min(ORK,150/(ex.m+mx),60/mx):Math.min(3.4,170/(ex.m+b),62/Math.max(ex.m,b)),r1=ex.m*k,r2=b*k,t=2*r1+2*r2,x1=ex.yuk?56+r1:(360-t)/2+r1;return{r1,r2,h:Math.min(9,k*2.3),x1,x2:x1+r1+r2}};
/* Kayış yolu: iki çemberin ortak teğetleri */
const yol=(x1,r1,x2,r2,y,c)=>{const b=Math.asin((c?r1+r2:r1-r2)/(x2-x1)),e=c?-1:1,u=Math.sin(b),v=Math.cos(b),A=[x1+r1*u,y-r1*v],B=[x2+e*r2*u,y-e*r2*v],C=[x2+e*r2*u,y+e*r2*v],D=[x1+r1*u,y+r1*v];return`M${f1(A[0])} ${f1(A[1])}L${f1(B[0])} ${f1(B[1])}A${f1(r2)} ${f1(r2)} 0 ${c?1:+(r2>r1)} ${c?0:1} ${f1(C[0])} ${f1(C[1])}L${f1(D[0])} ${f1(D[1])}A${f1(r1)} ${f1(r1)} 0 ${c?1:+(r2<=r1)} 1 ${f1(A[0])} ${f1(A[1])}`};
const oTek=ex=>ex.secim.findIndex(b=>b/ex.m>=ex.yuk);
OYN.oran={yuk:ex=>ex.secim?290:214,kes:()=>214,ip:'Soldaki çarkı parmağınla çevir.',
 coz:ex=>ex.secim?['d'+oTek(ex),'git']:Array(Math.ceil(2*ex.hedef*ex.c/ex.m-1e-6)).fill('g0'),
 bas:ex=>({b:ex.c||0,a:0,h:0,c:0,y:0,t:0,son:0}),
 tam:ex=>ex.hedef?ex.hedef*ex.c/ex.m*2*P:1e9,
 parmak(s,ex,m){if(s.mesgul||s.ok)return null;if(ex.secim){const i=oTek(ex);return m>1?(s.b===ex.secim[i]?{x:304,y:253}:{x:20+78*(i+.5),y:253}):s.b?null:{x:137,y:253}}const g=og(s,ex);return Math.abs(s.a)>=this.tam(ex)-.03?null:{x:g.x1-g.r1*.6,y:OY-g.r1*.6,x2:g.x1+g.r1*.8,y2:OY-g.r1*.4}},
 bitti(s,ex){return ex.secim?s.ok&&s.t>.7:!!ex.hedef&&Math.abs(s.a)>=this.tam(ex)-.03&&s.son>.6},
 cevir(s,k,d,A,ex){const m=this.tam(ex);s.h=s.a=cl(s.a+d,-m,m);if(Math.abs(d)>.01)s.yo=d>0?1:-1;if((s.z=(s.z||0)+Math.abs(d))>.6){s.z=0;A.ses('tick')}},
 dokun(s,k,A,ex){if(s.mesgul||s.ok)return;if(k[0]==='d'){s.b=ex.secim[+k[1]];s.a=s.h=s.t=0;A.ses('pick');A.de('Şimdi Kaldır düğmesine bas.');return}
  if(k==='cal'||k==='git'){if(!s.b){A.de('Önce bir çıkış dişlisi seç.');return}s.mesgul=1;s.t=0;s.cal=1;s.yeter=s.b/ex.m>=ex.yuk;A.ses(s.yeter?'motor':'thud');return}
  if(k==='tur'){s.h+=2*P;s.mesgul=1;s.hz=6;s.yo=1;A.ses('motor');return}
  s.h=Math.min(this.tam(ex),s.h+P);s.hz=9;s.yo=1;A.ses('tick')},
 ciz(s,ex){const g=og(s,ex),B=ex.bag,k=ex.m<s.b?['Küçük','Büyük']:ex.m>s.b?['Büyük','Küçük']:['Sol','Sağ'],bir=B&&B!=='zincir'?'cm':'diş',ya=ex.bis?['Pedal','Teker']:k,c1=GK.ember,c2=GK.green,say=!ex.yuk;
  const kas=(r,c)=>cark(0,0,r,c,{ic:`<path d="M0 ${f1(-r+4)}V${f1(r-4)}M${f1(-r+4)} 0H${f1(r-4)}" stroke="${ton(c,-.35)}" stroke-width="5"/><circle cy="${f1(-r*.62)}" r="${f1(Math.max(4,r*.15))}" fill="#FFF8EC" ${S2}/>`}),iz=(r,n,c,f)=>`<g transform="rotate(${f||0})">${cisli(r+g.h/2,n,c,g.h)}</g><path d="M${f1(-Math.max(4,r*.16))} ${f1(-r*.24)}L0 ${f1(-r*.92)}L${f1(Math.max(4,r*.16))} ${f1(-r*.24)}Z" fill="#FFF8EC" ${S2}/>`,zin=(r,n,c)=>cisli(r+3,n,c,6)+`<path d="M0 ${f1(-r*.3)}V${f1(-r+8)}" stroke="#FFF8EC" stroke-width="5" stroke-linecap="round"/>`;
  let kay='';if(B){const d=ex.kayar?`M${g.x1} ${OY-g.r1}Q180 ${OY-g.r1+16} ${g.x2} ${f1(OY-g.r2)}A${f1(g.r2)} ${f1(g.r2)} 0 0 1 ${g.x2} ${f1(OY+g.r2)}Q180 ${OY+g.r1+30} ${g.x1} ${OY+g.r1}A${f1(g.r1)} ${f1(g.r1)} 0 0 1 ${g.x1} ${OY-g.r1}`:yol(g.x1,g.r1,g.x2,g.r2,OY,B==='capraz');
   kay=B==='zincir'?`<path d="${d}" fill="none" stroke="${I}" stroke-width="8"/><path data-a="ky" d="${d}" fill="none" stroke="#CFD6DA" stroke-width="4" stroke-dasharray="6 4"/>`:`<path d="${d}" fill="none" stroke="${I}" stroke-width="11" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#7A5A3A" stroke-width="6.500" stroke-linejoin="round"/><path data-a="ky" d="${d}" fill="none" stroke="#E9C48F" stroke-width="3" stroke-dasharray="5 11"/>`}
  const direk=[g.x1,s.b?g.x2:0].filter(Boolean).map(x=>`<path d="M${f1(x)} ${OY}V160" stroke="${I}" stroke-width="13"/><path d="M${f1(x)} ${OY}V160" stroke="${GK.steelD}" stroke-width="7"/>`).join('');
  return dunya(ex.secim?290:214,160,ex.bis?'bahce':'atolye')+(ex.hedef?etiket(180,17,`Hedef: ${ya[1].toLowerCase()} ${ex.hedef} tur`,{s:13}):'')+
  (ex.bis?`<circle cx="${g.x2}" cy="${OY}" r="62" fill="none" stroke="${I}" stroke-width="13"/><circle cx="${g.x2}" cy="${OY}" r="62" fill="none" stroke="#6E777C" stroke-width="5"/><g data-a="tk">${[0,1,2,3,4,5].map(i=>`<path d="M0 0V-56" transform="rotate(${i*60})" stroke="#8b9298" stroke-width="2.500"/>`).join('')}<circle cy="-62" r="6" fill="${GK.yellow}" ${S2}/></g><path d="M${g.x1} ${OY}H${g.x2}" stroke="${I}" stroke-width="11"/><path d="M${g.x1} ${OY}H${g.x2}" stroke="${GK.terra}" stroke-width="6"/>`:direk)+
  (ex.yuk?`<rect x="${f1(g.x1-24)}" y="${OY-24}" width="48" height="48" rx="9" fill="${GK.terra}" ${S3}/><path d="M${f1(g.x1-16)} ${OY-31}h32" stroke="${I}" stroke-width="8" stroke-linecap="round"/><path d="M318 ${OY-14}V34H352" fill="none" stroke="${I}" stroke-width="7"/>`:'')+
  `<g ${ex.hedef?`data-k="g0" data-r data-cx="${f1(g.x1)}" data-cy="${OY}"`:''} aria-label="Soldaki çark"><circle cx="${f1(g.x1)}" cy="${OY}" r="${f1(Math.max(34,g.r1+8))}" fill="transparent"/><g data-a="g1">${B==='zincir'?zin(g.r1,ex.m,c1):B?kas(g.r1,c1):iz(g.r1,ex.m,c1)}${ex.bis?`<path d="M0 -30V30" stroke="${I}" stroke-width="11" stroke-linecap="round"/><path d="M0 -30V30" stroke="${GK.steel}" stroke-width="5" stroke-linecap="round"/><rect x="-12" y="-37" width="24" height="9" rx="4" fill="${GK.red}" ${S2}/><rect x="-12" y="28" width="24" height="9" rx="4" fill="${GK.red}" ${S2}/>`:''}</g></g>`+
  (s.b?`<g data-a="g2">${B==='zincir'?zin(g.r2,s.b,c2):B?kas(g.r2,c2):iz(g.r2,s.b,c2,s.b%2?0:180/s.b)}${ex.yuk?`<circle r="14" fill="#C79A63" ${S3}/><circle r="4" fill="${GK.cream}" ${S2}/>`:''}</g>`:`<circle cx="${f1(g.x1+g.r1+38)}" cy="${OY}" r="36" fill="#FFF8EC" fill-opacity=".5" stroke="${GK.green}" stroke-width="4" stroke-dasharray="8 6"/>${yazi(f1(g.x1+g.r1+38),OY+9,'?',{s:26})}`)+kay+`<g data-a="ek"></g>`+
  (say?yazi(96,176,`${ya[0]}: ${ex.m} ${bir}`,{s:14,c:'#5A3210'})+yazi(264,176,`${ya[1]}: ${s.b} ${bir}`,{s:14,c:'#23401A'})+ekran(96,196,96,26,'')+ekran(264,196,96,26,'')+'<g data-a="sy"></g>':yazi(f1(g.x1),183,`Motor ${ex.m} diş`,{s:14})+(s.b?yazi(f1(Math.max(g.x2,g.x1+100)),183,`Çıkış ${s.b} diş`,{s:14}):''))+
  (ex.secim?tepsi(219,64)+ex.secim.map((v,i)=>tus('d'+i,20+78*(i+.5),250,70,44,v+' diş',{on:s.b===v,s:14})).join('')+git(304,250,'Kaldır',{w:84,s:15,kapali:!s.b||!!s.mesgul||!!s.ok})+etiket(110,17,`Bu yük ${ex.yuk} kat tork ister`,{s:13}):'')},
 hareket(svg,s,dt,A,ex){const g=og(s,ex),o=s.b?ex.m/s.b:0;
  if(s.cal){s.t+=dt;const top=52/14/o;if(s.yeter&&!s.ok){s.a=Math.min(top,s.a+dt*Math.max(5,top/2.6));if(s.a>=top){s.mesgul=0;s.t=0;s.cal=0;if(ex.secim&&s.b!==ex.secim[oTek(ex)]){s.a=0;A.yanlis('Kalktı ama çok yavaş. Daha küçük bir dişli de yeter.')}else{s.ok=1;A.ses('coin')}A.yenile();return}}
   else if(!s.ok){s.a=.05*Math.abs(Math.sin(s.t*20));if(s.t>1.5){s.mesgul=0;s.cal=0;s.a=0;A.yanlis(`Motor zorlandı. ${s.b} dişli çıkış ${tr(+(s.b/ex.m).toFixed(1))} kat tork verdi.`);A.yenile();return}}}
  else if(s.ok)s.t+=dt;else if(s.h>s.a+.001){const v=s.hz||5.2;s.a=Math.min(s.h,s.a+dt*v);if(s.a>=s.h-.001){s.a=s.h;s.mesgul=0}}
  s.c=s.a*o*(ex.kayar?.02:1);
  if(ex.hedef&&Math.abs(s.a)>=this.tam(ex)-.03)s.son+=dt;
  const D=180/P,ters=!ex.bag||ex.bag==='capraz'?-1:1,n=s.b;T(q(svg,'g1'),`translate(${f1(g.x1)} ${OY}) rotate(${f1(s.a*D)})`);
  if(n){T(q(svg,'g2'),`translate(${f1(g.x2)} ${OY}) rotate(${(ters*s.c*D).toFixed(2)})`);T(q(svg,'tk'),`translate(${f1(g.x2)} ${OY}) rotate(${f1(s.c*D)})`)}
  const ky=q(svg,'ky');if(ky)ky.setAttribute('stroke-dashoffset',f1(-s.a*g.r1%(ex.bag==='zincir'?10:16)));
  const sy=q(svg,'sy');if(sy){const t=v=>tr(+(Math.abs(v)/2/P).toFixed(1))+' tur';sy.innerHTML=yazi(96,201,t(s.a),{s:15,c:'#CDE8A8'})+yazi(264,201,t(ex.kayar?0:s.c),{s:15,c:'#CDE8A8'})}
  const ek=q(svg,'ek');if(!ek)return;let e='';if(ex.bag&&!ex.hedef&&Math.abs(s.a)>.25){e+=yonOk(g.x1,f1(OY-g.r1-20),s.yo||1,13,SAG);if(!ex.kayar)e+=yonOk(g.x2,f1(OY-g.r2-20),(s.yo||1)*ters,13,ters>0?SAG:SOL);else e+=[0,1,2].map(i=>{const u=(s.a*.35+i/3)%1;return `<circle cx="${f1(g.x2+(i-1)*13)}" cy="${f1(OY-g.r2-8-u*24)}" r="${f1(4+u*6)}" fill="#fff" stroke="${I}" stroke-width="1.500" opacity="${f1(1-u)}"/>`}).join('')}
  if(ex.yuk){const ly=OY+18+52-14*Math.min(52/14,Math.max(0,s.c)),z=s.cal&&!s.yeter,x=f1(g.x2),ip=`M${n?x:334} ${OY-14}H318A16 16 0 0 1 334 ${OY+2}V${f1(ly)}`;e+=(n?`<path d="${ip}" fill="none" stroke="${I}" stroke-width="7"/><path d="${ip}" fill="none" stroke="${GK.gold}" stroke-width="3.500"/>`:'')+cark(318,OY+2,14,GK.blue,{d:4,g:4})+blok(311+(z?Math.sin(s.t*50):0),f1(ly+34)*1,38,34,7,GK.rust)+yazi(330,f1(ly+22),'Ağır',{s:12,c:'#fff'});if(z)e+=[[-34,-30],[0,-42],[34,-30]].map(([a,b])=>`<path d="M${f1(g.x1+a)} ${OY+b}l${a/5} ${b/5}" stroke="${KR}" stroke-width="5" stroke-linecap="round"/>`).join('')+etiket(f1(Math.max(62,g.x1)),45,'Zorlandı!',{s:12,f:'#FFD9CF'})}
  ek.innerHTML=e}};

/* ===== Saat kulesi: yön ve hız birlikte =====
   Motor → (varsa ara dişli) → ibre dişlisi. İbre saat yönünde ve motordan `kat` kat yavaş dönmeli. {yon:1|-1 motorun yönü, kat:1|2|3}  tuşlar: a0 a1 (ara dişli yok, var), d1 d2 d3 (8, 16, 24 diş), git */
const KX=246,KYY=136,KK=1.85;
/* Çıkış dişlisi seçilen hâli: kendi yönergesi olsun diye ayrı ad */
OYN.disvinc=Object.assign({},OYN.oran,{ip:'Dişliyi seç, sonra Kaldır düğmesine bas.'});

OYN.kule={yuk:()=>338,kes:()=>234,ip:'Ara dişliyi ve ibre dişlisini seç, sonra çalıştır.',
 coz:ex=>['a'+(ex.yon>0?1:0),'d'+ex.kat,'git'],
 bas:()=>({ara:null,d:0,a:0,t:0}),bitti:s=>s.ok&&s.t>2.6,
 parmak(s,ex,m){if(s.mesgul)return null;const a=ex.yon>0?1:0;if(m<2)return s.ara==null?{x:64,y:268}:null;return s.ara!==a?{x:a?160:64,y:268}:s.d!==ex.kat?{x:48+(ex.kat-1)*64,y:312}:{x:294,y:290}},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='git'){if(s.ara==null||!s.d){A.de(s.d?'Ara dişli olsun mu, olmasın mı?':'Bir de ibre dişlisini seç.');return}s.mesgul=1;s.t=0;s.a=0;s.yn=ex.yon*(s.ara?1:-1);s.ok=s.yn===1&&s.d===ex.kat;A.ses('motor');return}if(k[0]==='a')s.ara=+k[1];else s.d=+k[1];s.a=0;A.ses('pick')},
 yer(s){const r2=(s.d||2)*8*KK,rm=8*KK,ra=12*KK;return{r2,rm,ra,xa:KX-r2-ra,xm:KX-r2-(s.ara?2*ra:0)-rm}},
 ciz(s,ex){const g=this.yer(s),h=KK*2.3,on=s.d,DN=(id,x,r,n,c)=>`<g data-a="${id}">${cisli(r+h/2,n,c,h)}<path d="M0 ${f1(-r*.3)}V${f1(-r+1)}" stroke="#FFF8EC" stroke-width="4" stroke-linecap="round"/></g>`;
  return dunya(338,222,'bahce')+`<g transform="translate(46 178) scale(.95)">${iaRes('agac')}</g>${golge(KX,226,92)}<path d="M174 222V72H318V222Z" fill="#D9B98A" ${S3}/><path d="M300 74H316V220H300Z" fill="#B99763"/><path d="M160 74L${KX} 26L332 74Z" fill="${GK.terra}" ${S3}/><path d="M164 214H328V222H164Z" fill="#A98656" ${S3}/>
  <path d="M230 72V60A16 16 0 0 1 262 60V72Z" fill="#3A2F22" ${S2}/><g data-a="zl"><g transform="translate(${KX} 60) scale(.22)">${iaRes(s.cn?'zil:on':'zil')}</g></g>
  <circle cx="${KX}" cy="${KYY}" r="61" fill="${GK.rust}" ${S3}/><circle cx="${KX}" cy="${KYY}" r="54" fill="#FFF8EC" ${S2}/>${Array.from({length:12},(_,i)=>`<path d="M0 -51V${i%3?-47:-44}" transform="translate(${KX} ${KYY}) rotate(${i*30})" stroke="${I}" stroke-width="${i%3?2.5:5}"/>`).join('')}
  <path d="M${f1(g.xm)} ${KYY}V222" stroke="${I}" stroke-width="12"/><path d="M${f1(g.xm)} ${KYY}V222" stroke="${GK.steelD}" stroke-width="6"/><rect x="${f1(g.xm-20)}" y="${KYY-20}" width="40" height="40" rx="8" fill="${GK.steelD}" ${S3}/>${yonOk(f1(g.xm),KYY-34,ex.yon,11,ex.yon>0?SAG:SOL)}
  ${s.ara?`<path d="M${f1(g.xa)} ${KYY}V222" stroke="${I}" stroke-width="10"/><path d="M${f1(g.xa)} ${KYY}V222" stroke="${GK.steelD}" stroke-width="5"/>`+DN('ga',g.xa,g.ra,12,GK.steel):''}${DN('gm',g.xm,g.rm,8,ex.yon>0?SAG:SOL)}${on?DN('g2',KX,g.r2,s.d*8,GK.green):''}
  <g data-a="ib"><path d="M0 10V-44" stroke="${I}" stroke-width="10" stroke-linecap="round"/><path d="M0 6V-43" stroke="${KR}" stroke-width="4" stroke-linecap="round"/></g><circle cx="${KX}" cy="${KYY}" r="6" fill="${GK.gold}" ${S2}/>
  ${etiket(180,14,`İbre: saat yönünde, motordan ${ex.kat===1?'yavaş değil':ex.kat+' kat yavaş'}`,{s:12})}${Anka(96,228,54,s.ok&&s.t>2?'cheer':s.mesgul?'wow':'happy')}`+
  tepsi(238,94)+tus('a0',64,268,88,38,'Ara yok',{on:s.ara===0,s:13,ad:'Ara dişli yok'})+tus('a1',160,268,92,38,'Ara dişli',{on:s.ara===1,s:13,ad:'Ara dişli var'})+[1,2,3].map(i=>tus('d'+i,48+(i-1)*64,311,58,36,i*8+' diş',{on:s.d===i,s:13,ad:'İbre dişlisi '+i*8+' diş'})).join('')+git(290,290,'Çalıştır',{w:96,h:60,s:16,kapali:!!s.mesgul})},
 hareket(svg,s,dt,A,ex){const g=this.yer(s);if(s.mesgul){s.t+=dt;s.a=Math.min(6*P,s.t*2.3*P);if(s.ok&&s.t>2&&!s.cn){s.cn=1;A.ses('bell');A.yenile();return}
   if(!s.ok&&s.t>2.8){const t=s.yn<0;s.mesgul=0;s.a=0;A.yanlis(t?`İbre ters döndü. ${s.ara?'Ara dişliyi çıkar.':'Araya bir dişli koy.'}`:`Yön doğru! Ama ibre ${s.d===1?'motorla aynı hızda':s.d+' kat yavaş'} döndü.`);A.yenile();return}}
  const D=180/P,m=ex.yon*s.a*D,sg=s.ara?1:-1,n2=s.d*8;T(q(svg,'gm'),`translate(${f1(g.xm)} ${KYY}) rotate(${f1(m)})`);if(s.ara)T(q(svg,'ga'),`translate(${f1(g.xa)} ${KYY}) rotate(${f1(-m*8/12+15)})`);if(s.d){T(q(svg,'g2'),`translate(${KX} ${KYY}) rotate(${f1(sg*m/s.d+(s.ara?0:180/n2))})`);T(q(svg,'ib'),`translate(${KX} ${KYY}) rotate(${f1(sg*m/s.d)})`)}else T(q(svg,'ib'),`translate(${KX} ${KYY})`);
  const z=q(svg,'zl');if(z)T(z,s.cn?`rotate(${f1(Math.sin(s.t*16)*14)} ${KX} 48)`:'')}};
/* ================= DERSLER ================= */
const YN=[['donsag','Saat yönü'],['donsol','Tersi']],EH=[['evet','Evet'],['hayir','Hayır']];
const dz=(q,o,a,neden,tip,opts)=>Object.assign({t:'sor',q,sahne:'dizi',izle:1,opts:opts||YN,sabit:1,a,oynat:['don'],sure:2300,neden,tip:tip||'Birinciden başla, her dişlide yönü değiştir.'},o);
dersYaz('mk07',{v:2,title:'Dişlileri Tanıyalım',is:'Saatin dişlileri hangi yana döner?',ogren:[['disli','Dişli'],['disliDegen','Yan yana: ters yön'],['donsag','Saat yönü']],ex:[
 {t:'oyna',q:'Soldaki dişliyi çevir. Sağdaki ne yapıyor?',sahne:'dizi',n:2,tip:'Sarı dişlinin kenarından tut, daire çiz.',neden:'Biri bir yana, öteki ters yana döndü.'},
 dz('Birinci saat yönünde dönüyor. İkinci ne yana döner?',{n:2,yon:1},1,'Dişler birbirini iter. Yandaki dişli ters döner.','Biraz önce ne olmuştu?'),
 {t:'kelime',ad:'Dişli',p:'Kenarında dişleri olan çark. Dişleriyle yandakini iter, ters döndürür.',sahne:'dizi',izle:1,n:2,yon:1,oynat:['don'],sure:2400},
 dz('Üç dişli oldu. Üçüncü ne yana döner?',{n:3,yon:1},0,'İki kez ters döndü, yine saat yönü oldu.'),
 dz('Bir dişli daha ekledik. Dördüncü ne yana döner?',{n:4,yon:1},1,'Yön üç kez değişti. Sıra bir turuncu, bir mavi gidiyor.'),
 dz('Aradan bir dişli düştü. Saatin ibresi döner mi?',{n:4,yon:1,bos:2,saat:1},1,'Dişler değmiyorsa dönüş karşıya geçmez.','Her dişli yandakine değiyor mu?',EH),
 {t:'oyna',q:'Dişliyi boşluğa tak, sonra birinciyi çevir.',sahne:'dizi',n:4,bos:2,saat:1,tip:'Dişliyi tepsiden boşluğa sürükle.',neden:'Dişler değdi, ibre yeniden döndü!'},
 {t:'kelime',ad:'Ara dişli',p:'İki dişlinin arasına girer. Çıkışın yönünü değiştirir.',sahne:'dizi',izle:1,n:3,yon:1,oynat:['don'],sure:2400},
 {t:'oyna',q:'Çıkış motorla aynı yöne dönsün. Araya dişli koy.',sahne:'disliyon',hedef:1,ara:[0,1,2],tip:'Motor bir, çıkış bir dişli. Aradakiyle sırayı say.',neden:'Araya bir dişli girdi, yön düzeldi.'},
 {t:'oyna',q:'İçinde dişli olanları bul.',sahne:'topla',liste:[['saat','Kurmalı saat',1],['bardak','Bardak',0,'Bardağın dönen parçası yok.'],['bisiklet','Bisiklet',1],['kitap','Kitap',0,'Kitapta dişli yok.'],['cirpici','El çırpıcısı',1],['mum','Mum',0,'Mumda dişli yok.']],neden:'Saat, bisiklet ve çırpıcı dönüşü dişliyle taşır.',tip:'Hangisinde bir parça ötekini döndürür?'},
 dz('Üç dişli birbirine değiyor. Dönebilirler mi?',{ucgen:1,n:3},1,'Üçüncü dişli iki yana birden itildi. Hepsi kilitlendi!','Yandakiler hep ters dönmeli. Üçünde de olur mu?',EH),
 {t:'oyna',boss:true,q:'Çıkış ters dönsün. Kaç ara dişli gerek?',sahne:'disliyon',hedef:-1,ara:[1,2,3],tip:'Bir dişli denedikten sonra bir tane daha düşün.',neden:'Motorla çıkış arasına iki dişli girdi: üç kez ters, sonuç ters.',sv:[{ara:[1,2]},{ara:[1,2,3]},{ara:[1,3,4,5],neden:'Araya dört dişli girdi. Yön beş kez değişti, sonuç ters.'}]}]});

const HZ=['Hızlı','Aynı hızda','Yavaş'],orS=(q,o,opts,a,neden,tip)=>Object.assign({t:'sor',q,sahne:'oran',opts,sabit:1,a,oynat:['tur'],sure:1600,neden,tip},o);
dersYaz('mk08',{v:2,title:'Dişli Oranı',is:'Küçük dişli büyüğü çevirirse ne olur?',ogren:[['cift:kb','Yavaş ama güçlü'],['cift:bk','Hızlı ama zayıf']],ex:[
 {t:'oyna',q:'Küçük dişliyi çevir. Büyük dişli bir tur atsın.',sahne:'oran',m:10,c:20,hedef:1,tip:'Turuncu dişlinin üstünde parmağınla daire çiz.',neden:'Küçük 2 tur attı, büyük ancak 1 tur döndü.'},
 orS('Küçük dişli bir tur atacak. Büyük ne kadar döner?',{m:10,c:30},['Daha az','Bir tur','Daha çok'],0,'10 diş ilerledi. Büyüğün 30 dişi var, tur bitmedi.','Küçük bir turda kaç diş iter?'),
 {t:'kelime',ad:'Dişli oranı',p:'Çıkışta kaç kat çok diş varsa, o kadar kat yavaş döner.',sahne:'oran',m:10,c:20,oynat:['tur','tur'],sure:1700},
 orS('Büyük dişli bir tur atsın. Küçük kaç tur atmalı?',{m:10,c:30,oynat:['tur','tur','tur']},['1 tur','2 tur','3 tur'],2,'30 ÷ 10 = 3. Küçük üç tur atınca büyük bir tur döner.','Büyüğün dişi kaç kat fazla?'),
 orS('Bu kez büyüğü çeviriyoruz. Küçük dişli nasıl döner?',{m:20,c:10},HZ,0,'Büyük 1 tur attı, küçük 2 tur döndü.','Küçük dişlinin turu çabuk biter.'),
 {t:'oyna',q:'Büyük dişliyi çevir. Küçük üç tur atsın.',sahne:'oran',m:24,c:8,hedef:3,tip:'Turuncu dişlinin üstünde daire çiz.',neden:'Büyük 1 tur attı, küçük 3 tur döndü.'},
 orS('Motor ve çıkış eşit. Motor bu ağır yükü kaldırır mı?',{m:10,c:10,yuk:3,oynat:['cal'],sure:1350},EH,1,'Eşit dişli kuvveti artırmaz. Motor tek başına yetmedi.','Eşit dişliler bir şeyi değiştirir mi?'),
 orS('Çıkışa üç kat büyük dişli taktık. Şimdi kaldırır mı?',{m:10,c:30,yuk:3,oynat:['cal'],sure:2900},EH,0,'Üç kat yavaş döndü ama üç kat kuvvetli döndürdü.','Yavaş dönen dişli ne kazanır?'),
 {t:'kelime',ad:'Tork',p:'Döndürme etkisinin adı. Çıkış yavaşladıkça tork artar.',sahne:'oran',m:10,c:20,yuk:2,oynat:['cal'],sure:2600},
 {t:'sec',q:'Robot yokuş çıkacak. Turuncu motor hangi dişliyi çevirsin?',kart:[['cift:bk','Küçük çıkış'],['cift:ee','Eşit çıkış'],['cift:kb','Büyük çıkış']],a:2,tip:'Yokuşta hız mı gerekir, kuvvet mi?'},
 {t:'oyna',q:'Çıkış dişlisini seç, turları izle.',sahne:'dislioran',motor:24,hedef:2,ne:'hizli',secim:[12,24,48],tip:'Hızlanmak için çıkış küçülür, yavaşlamak için büyür.',neden:'Diş sayısı hızı tam istediğin gibi değiştirdi.',sv:[{motor:12,hedef:2,ne:'yavas',secim:[12,24,36]},{motor:24,hedef:2,ne:'hizli',secim:[12,24,48]},{motor:36,hedef:3,ne:'hizli',secim:[12,18,36]}]},
 {t:'oyna',boss:true,q:'Yükü kaldır! Yeten en küçük dişliyi seç.',sahne:'disvinc',m:10,yuk:3,secim:[20,30,40],tip:'Çıkışın dişini motorun dişine böl.',neden:'30 ÷ 10 = 3 kat tork. Tam yetti!',sv:[{yuk:2,secim:[10,20,30],neden:'20 ÷ 10 = 2 kat tork. Tam yetti!'},{yuk:3,secim:[20,30,40]},{m:12,yuk:4,secim:[24,36,48],neden:'48 ÷ 12 = 4 kat tork. Tam yetti!'}]}]});

const ky=(q,o,opts,a,neden,tip)=>orS(q,o,opts,a,neden,tip||'Kayışın üst yanını parmağınla izle.');
dersYaz('mk09',{v:2,title:'Kayış, Kasnak ve Zincir',is:'Uzaktaki çarkı nasıl döndürürüz?',ogren:[['kemer:duz','Düz kayış: aynı yön'],['kemer:capraz','Çapraz: ters yön'],['zincir','Zincir kaymaz']],ex:[
 {t:'oyna',q:'Soldaki çarkı çevir. Uzaktaki de bir tur atsın.',sahne:'oran',bag:'kayis',m:20,c:20,hedef:1,tip:'Turuncu çarkın üstünde daire çiz.',neden:'Çarklar değmiyor ama kayış dönüşü taşıdı.'},
 {t:'kelime',ad:'Kayış ve kasnak',p:'Kayış iki çarkı uzaktan bağlar. Bu çarklara kasnak denir.',sahne:'oran',bag:'kayis',m:20,c:20,oynat:['tur','tur'],sure:1600},
 ky('Soldaki saat yönünde dönüyor. Sağdaki ne yana döner?',{bag:'kayis',m:20,c:20,sure:1600},YN,0,'Düz kayış iki kasnağı aynı yöne çevirir.'),
 ky('Kayışı çapraz taktık. Sağdaki şimdi ne yana döner?',{bag:'capraz',m:20,c:20,sure:1600},YN,1,'Çapraz kayış yönü ters çevirir.'),
 ky('Çıkışa küçük kasnak taktık. Sağdaki nasıl döner?',{bag:'kayis',m:20,c:10,sure:1600},HZ,0,'Sol 1 tur attı, küçük kasnak 2 tur döndü.','Küçük çarkın çevresi kısa. Turu çabuk mu biter?'),
 {t:'oyna',q:'Kasnağın boyunu ve kayışı seç, çalıştır.',sahne:'kasnak',yon:-1,hiz:'ayni',tip:'Boy hızı değiştirir, kayışın takılışı yönü.',neden:'Boy hızı, kayış yönü ayarladı.',sv:[{yon:1,hiz:'hizli'},{yon:-1,hiz:'ayni'},{yon:-1,hiz:'hizli'}]},
 ky('Kayış gevşek kaldı. Sağdaki kasnak döner mi?',{bag:'kayis',kayar:1,m:20,c:20,oynat:['tur','tur'],sure:1600},EH,1,'Gevşek kayış kaydı, dönüş karşıya geçmedi.','Bol ayakkabıyla koştuğunu düşün.'),
 {t:'kelime',ad:'Zincir',p:'Halkaları dişlere oturur. Kayış gibi kaymaz.',sahne:'oran',bag:'zincir',bis:1,m:40,c:20,oynat:['tur'],sure:1600},
 {t:'oyna',q:'Pedalı çevir. Arka teker dört tur atsın.',sahne:'oran',bag:'zincir',bis:1,m:40,c:20,hedef:4,tip:'Pedalın üstünde daire çiz.',neden:'Pedal 2 tur attı, küçük arka dişli 4 tur döndü.'},
 {t:'evet',q:'İki çarkı aynı yöne mi döndürür?',kart:[['kemer:duz','Düz kayış',true],['disliDegen','Değen iki dişli',false],['bisiklet','Bisiklet zinciri',true],['kemer:capraz','Çapraz kayış',false]],tip:'Değen dişler ve çapraz kayış ters çevirir.'},
 {t:'oyna',q:'Kayış, palet ya da zincirle çalışanları bul.',sahne:'topla',liste:[['bisiklet','Bisiklet',1],['semsiye','Şemsiye',0,'Şemsiyede dönen çark yok.'],['kasabandi','Kasa bandı',1],['top','Top',0,'Topun içinde çark yok.'],['palet','Paletli robot',1],['canta','Çanta',0,'Çantada çark yok.']],neden:'Üçünde de çarkları saran bir kuşak ya da zincir var.',tip:'Çarkların çevresinde dolanan bir şey ara.'},
 {t:'oyna',boss:true,q:'Çıkışı istenen yönde ve hızda döndür.',sahne:'kasnak',yon:-1,hiz:'yavas',tip:'Önce hıza bak, boyu seç. Sonra yöne bak, kayışı seç.',neden:'Hem yön hem hız tamam!',sv:[{yon:1,hiz:'yavas'},{yon:-1,hiz:'yavas'},{yon:-1,hiz:'yavas'}]}]});

dersYaz('mkg3',{v:2,title:'Görev: Saat ustası',gorev:{h:'Kuledeki saat durdu',p:'Dişliler paslandı, çan sustu. Parçaları onar, saati yeniden çalıştır.',son:'Çan çaldı! Kasaba saatine kavuştu.'},ogren:[['disliDegen','Yan yana: ters yön'],['cift:kb','Büyük dişli: yavaş, güçlü'],['kemer:duz','Kayış: uzaktan']],ex:[
 {t:'oyna',q:'Paslı dişliyi söktük. Yenisini tak, birinciyi çevir.',sahne:'dizi',n:3,bos:1,saat:1,tip:'Dişliyi boşluğa sürükle.',neden:'İbre kıpırdadı, ilk parça tamam!'},
 dz('Motor saat yönünde dönüyor. İbre ne yana döner?',{n:4,yon:1,saat:1},1,'Yön üç kez değişti, ibre ters döndü. Bunu düzeltmeliyiz.'),
 {t:'oyna',q:'Ara dişli sayısını seç, ibre motorla aynı yöne dönsün.',sahne:'disliyon',hedef:1,ara:[1,2,4],tip:'Motoru ve çıkışı da say. Tek sayılılar aynı yöne döner.',neden:'İbrenin yönü düzeldi.',sv:[{ara:[0,1]},{ara:[0,1,2]},{ara:[2,3,4]}]},
 orS('Çanın dişlisi motorunkinden dört kat büyük. Nasıl döner?',{m:8,c:32},HZ,2,'Motor 1 tur attı, çan çeyrek tur döndü.','Büyük dişlinin turu geç biter.'),
 {t:'oyna',q:'Motoru elinle çevir. Çan dişlisi iki tur atsın.',sahne:'oran',m:12,c:24,hedef:2,tip:'Turuncu dişliyi dört tur çevirmen gerekiyor.',neden:'Motor 4 tur attı, çan 2 kez vurdu.'},
 ky('Tepedeki fener kayışla dönüyor. Kayış çapraz. Fener ne yana döner?',{bag:'capraz',m:20,c:20,sure:1600},YN,1,'Çapraz kayış feneri ters yana çevirdi.'),
 {t:'evet',q:'Çıkışı yavaşlatır mı?',kart:[['cift:kb','Büyük çıkış dişlisi',true],['cift:bk','Küçük çıkış dişlisi',false],['kemer:capraz','Kayışı çapraz takmak',false],['kemer:kb','Büyük çıkış kasnağı',true]],tip:'Hızı boy değiştirir, yönü kayış.'},
 {t:'oyna',q:'Çanın ağır tokmağını kaldır. Yeten en küçük dişliyi seç.',sahne:'disvinc',m:10,yuk:2,secim:[10,20,30],tip:'Çıkışın dişini motorun dişine böl.',neden:'Tokmak kalktı, çan hazır.',sv:[{yuk:2,secim:[10,20,30]},{yuk:3,secim:[20,30,40]},{m:8,yuk:4,secim:[16,24,32]}]},
 {t:'oyna',boss:true,q:'Saati çalıştır! Yönü ve hızı ayarla.',sahne:'kule',yon:1,kat:3,tip:'Yön için ara dişliye, hız için diş sayısına bak.',neden:'İbre doğru yönde, doğru hızda. Çan çaldı!',sv:[{yon:-1,kat:2},{yon:1,kat:3},{yon:1,kat:2}]}]});

kupaYaz('mk3',[
 dz('Beş dişli yan yana. Beşinci ne yana döner?',{n:5,yon:1},0,'Tek sayılılar birinciyle aynı yöne döner.'),
 orS('Büyük dişli bir tur atsın. Küçük kaç tur atmalı?',{m:12,c:24,oynat:['tur','tur']},['1 tur','2 tur','4 tur'],1,'24 ÷ 12 = 2 tur.','Büyüğün dişi kaç kat fazla?'),
 {t:'evet',q:'Çıkış motorun tersine mi döner?',kart:[['kemer:capraz','Çapraz kayış',true],['kemer:duz','Düz kayış',false],['disliDegen','Değen iki dişli',true],['bisiklet','Bisiklet zinciri',false]],tip:'Değen dişler ve çapraz kayış ters çevirir.'},
 {t:'sec',q:'Motor turuncu. Hangisi yükü en güçlü çeker?',kart:[['cift:kb','Büyük çıkış'],['cift:ee','Eşit çıkış'],['cift:bk','Küçük çıkış']],a:0,tip:'En yavaş dönen çıkış hangisi?'},
 ky('Çıkış kasnağı iki kat büyük. Sağdaki nasıl döner?',{bag:'kayis',m:10,c:20,sure:1600},HZ,2,'Sol 1 tur attı, sağ yarım tur döndü.','Büyük çarkın turu geç biter.'),
 {t:'mc',q:'Pedal dişlisi 40, arka dişli 20 diş. Pedal 3 tur atarsa teker?',opts:['3 tur','6 tur','9 tur'],a:1,tip:'Arka dişli kaç kat küçük?',neden:'40 ÷ 20 = 2. Teker 3 × 2 = 6 tur döner.'}]);
})();
