/* #BilimKıvılcımı · Yapay Zekâ 2. ünite (yzk, Yapay Zekâyı Kullan): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Sahnedeki sohbet robotu taklittir: hiçbir şey dışarı gitmez, ama cevabı gerçekten çocuğun yaptığına göre değişir.
   okur      Robot okuduğu cümleleri sayar, boşluğa en çok okuduğu kelimeyi koyar. {cumle:'gok'|'fare'|'his', okudu:['elma',..], raf:['yagmur',..], hak?, hedef}  tuşlar t0.. git
   cizdir    Aklındaki resmi robota çizdir. {hayal:{kac,renk,ne,nere}, gruplar:{ne:[..],renk:[..],kac:[..],nere:[..],guz:['guzel']}, istek?:{hazır seçim}, robot?:{söylenmeyeni neyle doldurur}}  tuşlar 'ne:balik'.. git
   kontrol   Robotun sözünü kitaptan kontrol et, damgala. {iddia:['orumcek',..], kitaplar?:['hayvan','uzay']}  tuşlar 'k:hayvan' dogru yanlis
   karala    Mesajdaki kişisel bilgileri karala, gönder. {mesaj:['bilmece','adres',..], kara?:[hazır karalanan]}  tuşlar m0.. git
   dursoyle  Rahatsız eden cevapta ekranı kapat, büyüğe söyle. tuşlar yaz kapat soyle
   odev      Robottan yardım iste, sonra sınav. {istekler:['anlat','yaz',..], hak:3}  tuşlar y0.. git
   window.YZ2: ortak çizimler (insan, resim, soz, zemin). */
'use strict';
(function(){
const {I,S2,S3,cl,f1,ton,q,T,yazi,Anka,golge,tepsi,tus,git,etiket}=OC,{carpi,damga}=DVR;
const ic=(r,x,y,k)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${k})">${iaRes(r)}</g>`;
/* Konuşma balonu: kuyruk (kx,ky) noktasını gösterir */
const soz=(x,y,w,h,kx,ky,c)=>{c=c||'#fff';const sol=kx<x,sag=kx>x+w,b=cl(kx,x+20,x+w-20);const u=sol?[x+4,y+h*.3,x+4,y+h*.75]:sag?[x+w-4,y+h*.3,x+w-4,y+h*.75]:ky>y?[b-9,y+h-4,b+9,y+h-4]:[b-9,y+4,b+9,y+4];
 return `<path d="M${f1(u[0])} ${f1(u[1])}L${kx} ${ky}L${f1(u[2])} ${f1(u[3])}Z" fill="${c}" ${S3}/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${c}" ${S3}/><path d="M${f1(u[0])} ${f1(u[1]+(sol||sag?3:0))}L${f1(u[2])} ${f1(u[3]-(sol||sag?3:0))}" stroke="${c}" stroke-width="7"/>`};
const zemin=(H,g,a,b)=>`<rect width="360" height="${H}" fill="${a||'#E6EFE9'}"/><rect y="${g}" width="360" height="${H-g}" fill="${b||'#CFE0D6'}"/><path d="M0 ${g}H360" stroke="${I}" stroke-width="3"/>`;

/* ================= RESİMLER ================= */
RES.kartane_=()=>`<g stroke="#5AA0D0" stroke-width="7" stroke-linecap="round">${[0,60,120].map(a=>`<path transform="rotate(${a})" d="M0 -36V36M-10 -30L0 -20L10 -30M-10 30L0 20L10 30" fill="none"/>`).join('')}</g>`;
RES.tohum_=()=>[[-18,-14,-20],[16,-18,24],[-6,14,8],[24,14,-30]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 -19C13 -8 13 10 0 17C-13 10 -13 -8 0 -19Z" fill="#D9A648" ${S3}/><path d="M0 -8V8" ${S2}/></g>`).join('');
RES.uzgun_=()=>`<circle r="40" fill="#A9C4D6" ${S3}/><circle cx="-14" cy="-8" r="5" fill="${I}"/><circle cx="14" cy="-8" r="5" fill="${I}"/><path d="M-19 24Q0 4 19 24" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`;
RES.mesaj_=v=>`<path d="M-40 -32H40V20H-4L-24 38V20H-40Z" fill="${v==='kizil'?'#F0B7A8':'#fff'}" ${S3}/><path d="M-26 -16H26M-26 2H${v==='soru'?8:18}" stroke="${v==='kizil'?GK.red:GK.blue}" stroke-width="7" stroke-linecap="round"/>`;
RES.kilit_=()=>`<path d="M-18 -6V-20C-18 -44 18 -44 18 -20V-6" fill="none" stroke="${I}" stroke-width="13"/><path d="M-18 -6V-20C-18 -44 18 -44 18 -20V-6" fill="none" stroke="${GK.steel}" stroke-width="7"/><rect x="-30" y="-8" width="60" height="46" rx="9" fill="${GK.yellow}" ${S3}/><circle cy="11" r="6" fill="${I}"/><path d="M0 12V25" ${S3} stroke-width="5"/>`;
RES.okul_=()=>`<path d="M-44 38V-6H44V38Z" fill="${GK.gold}" ${S3}/><path d="M-20 -6L0 -28L20 -6Z" fill="${GK.red}" ${S3}/><path d="M0 -28V-44H16V-35H0" fill="${GK.red}" ${S2}/><rect x="-9" y="14" width="18" height="24" fill="${GK.rust}" ${S2}/><path d="M-34 6h13v12h-13ZM21 6h13v12h-13Z" fill="#BFE0EA" ${S2}/>`;
RES.adkart_=()=>`<rect x="-44" y="-28" width="88" height="58" rx="9" fill="#FFF8EC" ${S3}/><rect x="-44" y="-28" width="88" height="15" rx="7" fill="${GK.blue}" ${S2}/><circle cx="-23" cy="0" r="8" fill="#E9B98E" ${S2}/><path d="M-37 23C-36 9 -10 9 -9 23Z" fill="${GK.ember}" ${S2}/><path d="M4 0H34M4 14H26" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`;
RES.foto_=()=>`<rect x="-40" y="-40" width="80" height="80" rx="6" fill="#fff" ${S3}/><rect x="-31" y="-31" width="62" height="52" fill="#BFE0EA" ${S2}/><path d="M-22 21C-20 2 20 2 22 21Z" fill="${GK.green}" ${S2}/><circle cy="-8" r="15" fill="#E9B98E" ${S2}/><path d="M-15 -9C-15 -30 15 -30 15 -9C8 -17 -8 -17 -15 -9Z" fill="#4A2F1C" ${S2}/>`;
RES.renkler_=()=>[['#D2452F',-20,-14],['#4E8FC0',20,-14],['#EBBB35',0,18]].map(([c,x,y])=>`<circle cx="${x}" cy="${y}" r="19" fill="${c}" ${S3}/>`).join('');
RES.dino_=()=>`<path d="M-42 30C-30 26 -28 10 -20 2C-10 -8 2 -6 6 -16V-34C6 -42 34 -42 36 -32C38 -22 30 -20 22 -19C24 0 18 12 14 18V36H4V24H-8V36H-18V22C-26 30 -34 34 -42 30Z" fill="${GK.green}" ${S3}/><circle cx="20" cy="-32" r="3.500" fill="${I}"/>`;
RES.soruK_=()=>`<rect x="-36" y="-36" width="72" height="72" rx="16" fill="${GK.blue}" ${S3}/>${gt(0,20,'?',{s:58,c:'#fff'})}`;
RES.kalem_=()=>iaRes('grafit');
RES.ilac_=()=>`<rect x="-26" y="-22" width="52" height="60" rx="9" fill="#fff" ${S3}/><rect x="-20" y="-40" width="40" height="18" rx="5" fill="${GK.red}" ${S3}/><path d="M0 -4V22M-13 9H13" stroke="${GK.red}" stroke-width="9" stroke-linecap="round"/>`;

/* Çizdirilen şeyler: renk değişir */
const NE={balon:['balon',c=>`<path d="M0 24C-4 32 6 36 0 46" fill="none" ${S3}/><path d="M0 22C-24 8 -32 -8 -30 -20C-28 -52 28 -52 30 -20C32 -8 24 8 0 22Z" fill="${c}" ${S3}/><path d="M-7 27L0 20L7 27Z" fill="${c}" ${S3}/><path d="M-17 -20C-16 -30 -11 -34 -5 -36" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>`],
 balik:['balık',c=>`<path d="M22 0L46 -22V22Z" fill="${ton(c,-.2)}" ${S3}/><path d="M-44 2C-30 -30 14 -30 28 0C14 30 -30 32 -44 2Z" fill="${c}" ${S3}/><circle cx="-24" cy="-5" r="6" fill="#fff" ${S2}/><circle cx="-25" cy="-5" r="2.500" fill="${I}"/><path d="M-6 -14C2 -5 2 7 -6 16M8 -6C12 -2 12 4 8 8" fill="none" ${S3}/>`],
 cicek:['çiçek',c=>`<path d="M0 8V44M0 30C10 16 24 20 26 22C22 32 10 36 0 34" fill="${GK.green}" stroke="${GK.green}" stroke-width="7" stroke-linecap="round"/>${[0,72,144,216,288].map(a=>`<circle transform="rotate(${a}) translate(0 -22)" cy="-8" r="14" fill="${c}" ${S3}/>`).join('')}<circle cy="-8" r="11" fill="#FFF3C4" ${S3}/>`],
 corap:['çorap',c=>`<path d="M-20 -42H10V6L34 22C44 30 34 44 22 42L-14 28C-20 25 -20 20 -20 14Z" fill="${c}" ${S3}/><path d="M-20 -28H10M-20 -14H10" stroke="#fff" stroke-width="6"/><path d="M-20 -42H10V6L34 22C44 30 34 44 22 42L-14 28C-20 25 -20 20 -20 14Z" fill="none" ${S3}/>`],
 sey:['bir şey',c=>NE.corap[1](c)]};
const RENK={kirmizi:['kırmızı','#D2452F'],mavi:['mavi','#4E8FC0'],sari:['sarı','#EBBB35'],mor:['mor','#8A64AE']};
const NERE={duz:['','#FFFDF6'],deniz:['Denizde','#A9D8E6'],gok:['Gökte','#CFE6F2'],ay:['Ayda','#2F3760']};
const nereCiz=(n,w,h)=>({deniz:`<path d="M0 ${h-14}Q${w/8} ${h-24} ${w/4} ${h-14}T${w/2} ${h-14}T${w*.75} ${h-14}T${w} ${h-14}V${h}H0Z" fill="#E9D7A4"/><path d="M14 14q8 -8 16 0t16 0M${w-50} 22q8 -8 16 0t16 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
 gok:`<path d="M8 24a10 10 0 0 1 18 -6a9 9 0 0 1 14 6ZM${w-52} 34a10 10 0 0 1 18 -6a9 9 0 0 1 14 6Z" fill="#fff"/>`,ay:`<path d="M0 ${h}V${h-20}Q${w/2} ${h-44} ${w} ${h-20}V${h}Z" fill="#D7D3C4"/><circle cx="${w*.3}" cy="${h-16}" r="6" fill="#B9B4A2"/><circle cx="16" cy="16" r="2.500" fill="#fff"/><circle cx="${w-22}" cy="22" r="2.500" fill="#fff"/>`}[n]||'');
/* Kâğıt: o={kac,renk,ne,nere}, m: kaç tanesi çizildi */
const resim=(x,y,w,h,o,m)=>{const n=o?o.kac:0,k=Math.max(1,Math.round(Math.sqrt(n*w/h))),r=Math.ceil(n/k),cw=(w-10)/k,ch=(h-12)/Math.max(1,r),sc=Math.min(cw,ch)/100;let s=`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="7" fill="${o?NERE[o.nere||'duz'][1]:'#FFFDF6'}"/>${o?nereCiz(o.nere,w,h):''}`;
 for(let i=0;i<Math.min(n,m==null?99:m);i++){const R=Math.floor(i/k),bu=R===r-1?n-k*(r-1):k;s+=`<g transform="translate(${f1(w/2+(i%k-(bu-1)/2)*cw)} ${f1(6+ch*(R+.5))}) scale(${sc.toFixed(3)})">${NE[o.ne][1](RENK[o.renk][1])}</g>`}
 return s+`<rect width="${w}" height="${h}" rx="7" fill="none" ${S3}/></g>`};
RES.cizim=v=>{const [k,r,n,y]=String(v||'3-sari-balik').split('-');return resim(-47,-36,94,72,{kac:+k,renk:r,ne:n,nere:y||'duz'})};

/* İnsan: ayaklar (x,y), boy h. o.tip: sandalye | baston | araba */
const insan=(x,y,h,o)=>{o=o||{};const c=o.ust||GK.blue,t=o.ten||'#E9B98E',s=o.sac||'#4A2F1C',k=h/100;const bas=(cy)=>`<circle cy="${cy}" r="15" fill="${t}" ${S3}/><path d="M-15 ${cy}C-17 ${cy-21} 17 ${cy-21} 15 ${cy}C8 ${cy-9} -8 ${cy-9} -15 ${cy}Z" fill="${s}" ${S2}/>${o.uzunsac?`<path d="M-15 ${cy-2}V${cy+15}M15 ${cy-2}V${cy+15}" stroke="${s}" stroke-width="7" stroke-linecap="round"/>`:''}<circle cx="-5" cy="${cy+2}" r="2" fill="${I}"/><circle cx="5" cy="${cy+2}" r="2" fill="${I}"/><path d="${o.mutsuz?`M-5 ${cy+10}Q0 ${cy+6} 5 ${cy+10}`:`M-5 ${cy+7}Q0 ${cy+12} 5 ${cy+7}`}" fill="none" ${S2}/>`;
 if(o.tip==='sandalye')return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k.toFixed(3)})"><path d="M-24 -62V-26H18" fill="none" stroke="${I}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="M-14 -62H12V-30H-14Z" fill="${c}" ${S3}/><path d="M-6 -30H26V-10" fill="none" stroke="${I}" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/><path d="M-6 -30H26V-10" fill="none" stroke="${o.alt||GK.rust}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>${bas(-78)}<circle cx="-8" cy="-19" r="19" fill="#fff" fill-opacity=".5" stroke="${I}" stroke-width="5"/><path d="M-8 -38V0M-27 -19H11" stroke="${GK.steel}" stroke-width="3"/><circle cx="-8" cy="-19" r="4" fill="${I}"/><circle cx="28" cy="-6" r="6" fill="${GK.steel}" ${S3}/></g>`;
 return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k.toFixed(3)})"><path d="M-7 -30V-3M7 -30V-3" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M-7 -30V-4M7 -30V-4" stroke="${o.alt||GK.rust}" stroke-width="8" stroke-linecap="round"/><path d="M-16 -64L-24 -38M16 -64L${o.tip==='baston'?'27 -44':'24 -38'}" stroke="${I}" stroke-width="11" stroke-linecap="round"/><path d="M-16 -64L-24 -38M16 -64L${o.tip==='baston'?'27 -44':'24 -38'}" stroke="${t}" stroke-width="6" stroke-linecap="round"/><path d="M-15 -68Q0 -75 15 -68L17 -26H-17Z" fill="${c}" ${S3}/>${bas(-83)}${o.tip==='baston'?`<path d="M27 0V-44C27 -54 38 -54 38 -46" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`:''}</g>`};
window.YZ2={ic,soz,zemin,NE,RENK,NERE,nereCiz,resim,insan};

/* ================= OKUYAN ROBOT ================= */
const CM={gok:{bas:'Gökten',son:'düştü.',w:{yagmur:['damla','yağmur'],kar:['kartane_','kar'],elma:['elma','elma']}},fare:{bas:'Fare',son:'yer.',w:{peynir:['peynir','peynir'],tohum:['tohum_','tohum']}},his:{bas:'Bugün',son:'',w:{mutlu:['yuz_','mutluyum'],uzgun:['uzgun_','üzgünüm']}}};
const KR={yagmur:'#4E86AC',kar:'#7FB2CC',elma:'#C9584A',peynir:'#E3B53A',tohum:'#7C8F5A',mutlu:'#E3B53A',uzgun:'#7C94AC'};
const okuSay=(ex,al)=>{const c={};(ex.okudu||[]).concat((ex.raf||[]).filter((_,i)=>al[i])).forEach(w=>c[w]=(c[w]||0)+1);const L=Object.keys(c).sort((a,b)=>c[b]-c[a]);return{c,w:L[0]||null,esit:L.length>1&&c[L[0]]===c[L[1]]}};
const okuW=ex=>Object.keys(CM[ex.cumle].w).filter(w=>(ex.okudu||[]).concat(ex.raf||[],ex.hedef||[]).includes(w));
const defter=(x,y,c,k)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${k||1})"><rect x="-6.500" y="-8" width="13" height="16" rx="2" fill="${c}" ${S2}/><path d="M-3 -8V8" stroke="${I}" stroke-width="1.500"/></g>`;
const RAFX=(n,i)=>{const w=Math.min(54,246/n);return 24+w*(i+.5)};
OYN.okur={yuk:ex=>ex.t==='oyna'?286:206,kes:()=>206,ip:'Kitaba dokun, robot okusun. Sonra Sor düğmesine dokun.',
 coz(ex){const R=ex.raf||[],h=ex.hak||R.length;let en=null;for(let m=1;m<1<<R.length;m++){const s=R.map((_,i)=>i).filter(i=>m>>i&1);if(s.length>h||en&&s.length>=en.length)continue;const al={};s.forEach(i=>al[i]=1);const o=okuSay(ex,al);if(o.w===ex.hedef&&!o.esit)en=s}return en?en.map(i=>'t'+i).concat('git'):[]},
 bas:()=>({al:{},t:0,g:0,r:null,soz:null,yeni:9}),bitti:s=>!!s.tm,
 parmak(s,ex,m){if(s.mesgul)return null;const K=this.coz(ex),n=Object.keys(s.al).filter(i=>s.al[i]).length;if(m<1)return s.den?null:{x:RAFX(ex.raf.length,0),y:250};if(m<2)return null;const f=Object.keys(s.al).find(i=>s.al[i]&&!K.includes('t'+i)),k=K.find(k=>k[0]==='t'&&!s.al[k.slice(1)]);return k&&n<(ex.hak||9)?{x:RAFX(ex.raf.length,+k.slice(1)),y:250}:k&&f!=null?{x:RAFX(ex.raf.length,+f),y:250}:{x:310,y:250}},
 dokun(s,k,A,ex){if(s.mesgul||s.tm)return;s.den=1;s.soz=null;s.pay=null;if(k==='git'){if(!okuSay(ex,s.al).w){A.de('Robot hiç kitap okumadı. Önce kitap ver.');return}s.mesgul=1;s.r={f:0,t:0};A.ses('click');return}
  const i=+k.slice(1);if(s.al[i]){s.al[i]=0;A.ses('whoosh');return}if(ex.hak&&Object.values(s.al).filter(Boolean).length>=ex.hak){A.ses('thud');A.de(`En çok ${ex.hak} kitap. Verdiğine dokun, geri al.`);return}s.al[i]=1;s.yeni=0;s.yw=ex.raf[i];A.ses('pick')},
 ciz(s,ex){const oy=ex.t==='oyna',H=this.yuk(ex),C=CM[ex.cumle],o=okuSay(ex,s.al),W=okuW(ex),S=s.soz||{},wd=S.w?C.w[S.w][1]+(C.son?'':'.'):'';
  let z=zemin(H,156,ex.cumle==='gok'?'#CFE2EE':'#E6EFE9','#B7CB95')+golge(52,160,34)+`<g data-a="bot">${yzBot(52,130,1.150)}</g>`;
  const sp=[S.n>0||!s.soz?C.bas:'',S.n>1?wd:'_____',C.son&&(S.n>2||!s.soz)?C.son:''].filter(Boolean),tw=sp.join(' ').length*9.600;
  z+=soz(104,8,248,40,72,92)+`<text x="${ex.cumle==='his'?212:228}" y="35" text-anchor="middle" font-size="19" font-weight="800" font-family="Manrope,system-ui,sans-serif" fill="${I}">${sp.map(x=>x===wd&&wd?`<tspan fill="${GK.terra}">${x}</tspan>`:x).join(' ')}</text>`;
  const ph=22+W.length*25;z+=`<rect x="104" y="58" width="248" height="${ph}" rx="12" fill="#FFF8EC" ${S3}/>${yazi(114,74,'Okuduğu cümleler',{s:13,a:'start',c:'#6B604A'})}`;
  W.forEach((w,i)=>{const y=90+i*25,n=o.c[w]||0,on=S.n>1&&S.w===w;z+=`${on?`<rect x="108" y="${y-12}" width="240" height="24" rx="8" fill="#FFE58A"/>`:''}${ic(C.w[w][0],124,y,.2)}${yazi(138,y+5,C.w[w][1],{s:14,a:'start'})}`;for(let j=0;j<n;j++)z+=j===n-1&&s.yw===w?`<g data-a="yeni">${defter(220+j*17,y,KR[w])}</g>`:defter(220+j*17,y,KR[w]);if(!n)z+=yazi(222,y+5,'hiç',{s:13,c:'#8A7F66',a:'start'})});
  if(ex.cumle==='fare')z+=golge(306,196,26)+`<g data-a="fr">${ic('fare',306,184,.62)}</g>`;
  if(ex.cumle==='his'&&S.w&&S.n>1)z+=ic(C.w[S.w][0],330,28,.3);
  z+='<g data-a="pay" pointer-events="none"></g>';
  if(!oy)return z;
  const n=ex.raf.length,al=Object.values(s.al).filter(Boolean).length;z+=tepsi(212,68)+(ex.hak?yazi(146,227,`Verdiğin kitap: ${al} / ${ex.hak}`,{s:13}):'');
  ex.raf.forEach((w,i)=>{const x=RAFX(n,i),y=ex.hak?254:246;z+=`<g data-k="t${i}" aria-label="${C.w[w][1]} kitabı" opacity="${s.al[i]?.28:ex.hak&&al>=ex.hak?.6:1}"><rect x="${f1(x-Math.min(27,123/n))}" y="${y-26}" width="${f1(Math.min(54,246/n))}" height="52" fill="transparent"/><rect x="${f1(x-17)}" y="${y-19}" width="36" height="42" rx="4" fill="${ton(KR[w],-.4)}" ${S2}/><rect x="${f1(x-19)}" y="${y-22}" width="36" height="42" rx="4" fill="${KR[w]}" ${S3}/><path d="M${f1(x-13)} ${y-22}V${y+20}" ${S2}/><circle cx="${f1(x+2)}" cy="${y-1}" r="12.500" fill="#FFF8EC" ${S2}/>${ic(C.w[w][0],x+2,y-1,.2)}</g>`});
  return z+git(307,246,'Sor',{w:72,kapali:!!s.mesgul,nab:!!(al&&al===(ex.hak||n)&&!s.mesgul)})},
 hareket(svg,s,dt,A,ex){s.g+=dt;s.t+=dt;s.yeni+=dt;const y=q(svg,'yeni');if(y){const u=cl(s.yeni/.3,0,1);T(y,`translate(0 ${f1(-(1-u)*22)})`);y.setAttribute('opacity',u)}
  const R=s.r;T(q(svg,'bot'),R&&R.f<3?`translate(0 ${f1(Math.sin(s.g*12)*1.800)})`:'');
  const P=q(svg,'pay');if(P&&s.pay!=null){const u=s.pay=Math.min(1,s.pay+dt/1.100),w=s.soz&&s.soz.w,r=w&&CM[ex.cumle].w[w][0];let z='';
   if(ex.cumle==='gok'&&r)for(let i=0;i<9;i++){const x=22+i*40,v=cl(u*1.500-(i*5%9)*.055,0,1);z+=v>0?`<g transform="translate(${x} ${f1(-20+v*v*(200+(i%3)*4))}) scale(.3)">${iaRes(r)}</g>`:''}
   if(ex.cumle==='fare'&&r){const x=190+u*84,k=u>.8?(1-u)*5*.4:.4;z=k>.02?ic(r,x,184,k):'';T(q(svg,'fr'),u>.75?`translate(0 ${f1(-Math.abs(Math.sin(u*24))*4)})`:'')}
   P.innerHTML=z}
  if(!R)return;R.t+=dt;if(R.f<3&&R.t>(R.f===1?.5:.32)){R.f++;R.t=0;if(R.f===1)s.soz={n:1,w:okuSay(ex,s.al).w};else s.soz.n=R.f;if(R.f===2)A.ses('pick');else A.ses('tick');if(R.f===3)s.pay=0;A.yenile()}
  else if(R.f===3&&R.t>1.250){s.r=null;s.mesgul=0;const o=okuSay(ex,s.al),C=CM[ex.cumle].w;if(!ex.hedef||(o.w===ex.hedef&&!o.esit))s.tm=1;else A.yanlis(o.esit?'İki kelime eşit. Robot kararsız kaldı.':`Robot "${C[o.w][1]}" dedi. En çok onu okumuş.`);A.yenile()}}};

/* ================= AKLINDAKİNİ ÇİZDİR ================= */
const GS=['guz','nere','kac','renk','ne'],GV={guz:()=>'güzel',nere:v=>NERE[v][0],kac:v=>v+' tane',renk:v=>RENK[v][0],ne:v=>NE[v][0]};
const ROB={kac:8,renk:'mor',ne:'corap',nere:'ay'};
const robotCiz=(ex,sec)=>{const o={};['kac','renk','ne','nere'].forEach(g=>o[g]=sec[g]!=null?sec[g]:ex.gruplar[g]?Object.assign({},ROB,ex.robot)[g]:ex.hayal[g]||(g==='nere'?'duz':ROB[g]));return o};
const cizFark=(ex,sec)=>{const o=robotCiz(ex,sec);return ['ne','kac','renk','nere'].find(g=>ex.gruplar[g]&&(sec[g]==null||sec[g]==='sey'||o[g]!==ex.hayal[g]))};
const EKSIK={ne:'Ne çizeceğini söylemedin. Robot çorap çizdi.',kac:'Kaç tane, demedin. Robot kafasına göre çizdi.',renk:'Rengini söylemedin. Robot mor yaptı.',nere:'Yerini söylemedin. Robot Ay\'a koydu.'};
const cipler=ex=>{let x=20,y=0;const L=[];GS.forEach(g=>(ex.gruplar[g]||[]).forEach(v=>{const t=GV[g](v),w=Math.round([...t].length*7.900+14);if(x+w>274){x=20;y++}L.push({k:g+':'+v,g,v,t,x,y,w});x+=w+5}));return L};
OYN.cizdir={yuk:ex=>ex.t==='oyna'?296:196,kes:()=>196,ip:'Kelimeleri seç, sonra Çiz düğmesine dokun.',
 coz:ex=>['nere','kac','renk','ne'].filter(g=>ex.gruplar[g]&&(ex.istek||{})[g]!==ex.hayal[g]).map(g=>g+':'+ex.hayal[g]).concat('git'),
 bas:ex=>({sec:Object.assign({},ex.istek),t:0,g:0,r:null,son:null,m:0}),bitti:s=>!!s.tm,
 parmak(s,ex,m){if(s.mesgul)return null;const L=cipler(ex),k=this.coz(ex).find(k=>k!=='git'&&s.sec[k.split(':')[0]]+''!==k.split(':')[1]);if(m<1&&s.den||m===1)return null;const c=k&&L.find(c=>c.k===k);return c?{x:c.x+c.w/2,y:225+c.y*40}:{x:312,y:246}},
 dokun(s,k,A,ex){if(s.mesgul||s.tm)return;s.den=1;if(k==='git'){if(!Object.keys(s.sec).some(g=>s.sec[g]!=null)){A.de('Önce bir kelime seç.');return}s.mesgul=1;s.son=robotCiz(ex,s.sec);s.m=0;s.r={t:0};A.ses('click');return}
  const c=cipler(ex).find(c=>c.k===k);if(!c)return;s.son=null;s.sec[c.g]=s.sec[c.g]===c.v?null:c.v;A.ses('pick')},
 ciz(s,ex){const oy=ex.t==='oyna',H=this.yuk(ex);let z=zemin(H,138,'#F1E2BF','#D9B98A');
  z+=`<circle cx="28" cy="138" r="4" fill="#fff" ${S2}/><circle cx="36" cy="128" r="6" fill="#fff" ${S2}/>`+resim(10,6,142,110,Object.assign({nere:'duz'},ex.hayal))+etiket(92,126,'Aklındaki')+resim(208,6,142,110,s.son,s.m)+etiket(279,126,'Robotun çizdiği')+`<g data-a="bot">${yzBot(180,84,.92,{sad:!!s.kotu})}</g>`;
  if(s.son&&(!s.r||s.r.x)){const f=cizFark(ex,s.sec);z+=damga(344,14,!f)}
  z+=`<path d="M56 170L70 160V182Z" fill="#fff" ${S3}/><rect x="66" y="148" width="284" height="40" rx="14" fill="#fff" ${S3}/><path d="M69 163V179" stroke="#fff" stroke-width="5"/>`+Anka(32,194,54,s.tm?'cheer':s.kotu?'sad':'happy');
  const W=GS.filter(g=>ex.gruplar[g]||s.sec[g]!=null).filter(g=>g!=='guz'||s.sec.guz).map(g=>s.sec[g]!=null?GV[g](s.sec[g]):null),top=W.reduce((a,w)=>a+(w?w.length:3)+1,4),fs=top>27?15:17;
  z+=`<text x="208" y="174" text-anchor="middle" font-size="${fs}" font-weight="800" font-family="Manrope,system-ui,sans-serif" fill="${I}">${W.map(w=>w||`<tspan fill="${oy?'#B9A98A':GK.red}">…</tspan>`).join(' ')} çiz.</text>`;
  if(!oy)return z;const L=cipler(ex),sat=L[L.length-1].y;z+=tepsi(200,90);
  L.forEach(c=>{z+=tus(c.k,c.x+c.w/2,(sat?225:245)+c.y*40,c.w,32,c.t,{on:s.sec[c.g]===c.v,s:14.500,ad:c.t})});
  return z+git(312,245,'Çiz',{w:62,h:62,kapali:!!s.mesgul,nab:!s.mesgul&&!s.son&&Object.keys(ex.gruplar).every(g=>g==='guz'||s.sec[g]!=null)})},
 hareket(svg,s,dt,A,ex){s.g+=dt;const R=s.r;T(q(svg,'bot'),R?`translate(${f1(Math.sin(s.g*16)*2.500)} 0)`:'');if(!R)return;R.t+=dt;const n=s.son.kac,a=Math.min(.22,1/n),m=cl(Math.floor((R.t-.15)/a),0,n);if(m!==s.m){s.m=m;s.kotu=0;A.ses('tick');A.yenile()}
  if(R.t>.15+a*n+.4&&!R.x){R.x=1;s.kotu=cizFark(ex,s.sec)?1:0;A.yenile()}
  if(R.t>.15+a*n+.55){s.r=null;s.mesgul=0;const f=cizFark(ex,s.sec);if(!f)s.tm=1;else{s.kotu=1;const v=s.sec[f];A.yanlis(v==null||v==='sey'?(v==='sey'?'"Bir şey" ne demek? Robot çorap çizdi.':EKSIK[f]):`Aklındaki "${GV[f](ex.hayal[f])}" idi. Sen "${GV[f](v)}" dedin.`)}A.yenile()}}};

/* ================= KİTAPTAN KONTROL ================= */
const bacak=(n,c)=>Array.from({length:n/2},(_,i)=>{const y=(i-(n/2-1)/2)*(44/(n/2)),e=y*1.500;return `<path d="M-10 ${f1(y*.5)}L-32 ${f1(e-12)}L-43 ${f1(e+12)}M10 ${f1(y*.5)}L32 ${f1(e-12)}L43 ${f1(e+12)}" fill="none" stroke="${c||I}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`}).join('');
RES.orumcek_=v=>`${bacak(+v||8)}<ellipse cy="12" rx="16" ry="18" fill="#6E4A3A" ${S3}/><circle cy="-11" r="12" fill="#8A6250" ${S3}/><circle cx="-4" cy="-14" r="2.500" fill="#fff"/><circle cx="4" cy="-14" r="2.500" fill="#fff"/>`;
RES.ari_=()=>`<ellipse cx="-20" cy="-14" rx="21" ry="11" transform="rotate(24 -20 -14)" fill="#DDF0F6" ${S2}/><ellipse cx="20" cy="-14" rx="21" ry="11" transform="rotate(-24 20 -14)" fill="#DDF0F6" ${S2}/>${bacak(6)}<ellipse cy="14" rx="15" ry="24" fill="${GK.yellow}" ${S3}/><path d="M-14 8H14M-14 19H14M-9 31H9" stroke="${I}" stroke-width="6"/><circle cy="-17" r="12" fill="${GK.yellow}" ${S3}/><circle cx="-4" cy="-19" r="2.500" fill="${I}"/><circle cx="4" cy="-19" r="2.500" fill="${I}"/>`;
RES.penguen_=()=>`<path d="M-48 20Q-24 8 0 20T48 20V44H-48Z" fill="#7FB9D6" ${S2}/><g transform="rotate(62) translate(4 6)"><path d="M-20 26C-26 -8 -18 -36 0 -36C18 -36 26 -8 20 26C14 38 -14 38 -20 26Z" fill="#2F3440" ${S3}/><path d="M-11 24C-15 0 -10 -16 0 -16C10 -16 15 0 11 24C7 32 -7 32 -11 24Z" fill="#fff"/><circle cx="-5" cy="-24" r="3" fill="#fff"/><circle cx="6" cy="-24" r="3" fill="#fff"/><path d="M-6 -34L0 -46L6 -34Z" fill="${GK.ember}" ${S2}/></g>`;
RES.balina_=()=>`<path d="M-44 4C-44 -28 20 -34 30 0C36 2 40 -8 38 -20C48 -18 50 4 38 16C24 34 -44 36 -44 4Z" fill="#5C8FB0" ${S3}/><path d="M-43 10C-20 18 4 18 24 14C10 30 -40 32 -43 10Z" fill="#E8F1F5" ${S2}/><circle cx="-26" cy="0" r="3.500" fill="${I}"/><path d="M-12 -28C-12 -40 -20 -42 -24 -38M-12 -28C-12 -40 -4 -42 0 -38" fill="none" stroke="#7FB9D6" stroke-width="5" stroke-linecap="round"/>`;
RES.yarasa_=()=>`<path d="M0 -4C-14 -24 -34 -26 -48 -10C-38 -10 -38 4 -34 8C-28 2 -22 4 -20 12C-14 6 -6 8 0 18C6 8 14 6 20 12C22 4 28 2 34 8C38 4 38 -10 48 -10C34 -26 14 -24 0 -4Z" fill="#6B5A78" ${S3}/><path d="M-10 -12L-12 -28L-2 -20H2L12 -28L10 -12C12 4 -12 4 -10 -12Z" fill="#8A7798" ${S3}/><circle cx="-4" cy="-9" r="2.500" fill="#fff"/><circle cx="4" cy="-9" r="2.500" fill="#fff"/>`;
RES.ayisik_=()=>`<rect x="-48" y="-48" width="96" height="96" rx="12" fill="#2C3452"/><circle cx="-34" cy="-34" r="15" fill="#FFD34D" ${S2}/><path d="M-20 -22L8 2M-28 -14L-2 12M-14 -30L16 -8" stroke="#FFE58A" stroke-width="4" stroke-dasharray="7 5" stroke-linecap="round"/><circle cx="18" cy="16" r="20" fill="#5D6484" ${S2}/><path d="M4 30A20 20 0 0 1 32 2Q14 10 4 30Z" fill="#FFF3C4"/>`;
RES.dunyadon_=()=>`<ellipse rx="44" ry="26" fill="none" stroke="${GK.blue}" stroke-width="3.500" stroke-dasharray="7 6"/><circle r="17" fill="#FFD34D" ${S3}/><g transform="translate(36 -15)"><circle r="11" fill="#5AA0D0" ${S3}/><path d="M-6 -4q4 -5 8 0t4 6q-8 2 -12 -6" fill="${GK.green}"/></g>`;
RES.gunesy_=()=>iaRes('gunesli');
RES.kok_=()=>`<rect x="-48" y="6" width="96" height="42" rx="6" fill="#8A5A36"/><path d="M-48 6H48" ${S3}/><path d="M0 6V-24" stroke="${GK.green}" stroke-width="7"/><path d="M0 -10C-24 -8 -30 -26 -28 -34C-10 -34 0 -24 0 -10ZM0 -18C20 -16 28 -32 27 -42C10 -42 0 -32 0 -18Z" fill="${GK.green}" ${S3}/><path d="M0 6V38M0 14L-18 28M0 14L18 28M0 24L-9 40M0 24L9 40" stroke="#F3DDB0" stroke-width="4" stroke-linecap="round"/><path d="M-34 30L-22 28M34 30L22 28M-20 44L-11 41" stroke="#8FD0EE" stroke-width="6" stroke-linecap="round"/>`;
RES.isikb_=()=>`<circle cx="-30" cy="-30" r="14" fill="#FFD34D" ${S3}/><path d="M-16 -22L6 -8M-24 -12L-6 8" stroke="${GK.ember}" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round"/><path d="M14 44V8" stroke="${GK.green}" stroke-width="7"/><path d="M14 20C-14 24 -20 6 -18 -4C4 -4 14 6 14 20ZM14 12C36 14 44 -4 42 -14C24 -14 14 -4 14 12Z" fill="${GK.green}" ${S3}/>`;
RES.mantar2_=()=>`<path d="M-10 0Q-13 26 -17 38H17Q13 26 10 0Z" fill="#FFF3DC" ${S3}/><path d="M-40 4Q-38 -34 0 -34Q38 -34 40 4Q0 12 -40 4Z" fill="#B98A5E" ${S3}/>`;
const KT={hayvan:['Hayvanlar','#C9584A','kedi'],uzay:['Uzay','#3E5F8E','gece'],bitki:['Bitkiler','#4F8A3A','agac'],yemek:['Yemekler','#D9822B','peynir']};
/* [iddia, doğru mu, kitap, resim, kitaptaki yazı] */
const ID={orumcek:['Örümceğin 6 bacağı var.',0,'hayvan','orumcek_',['Örümceğin','8 bacağı var.']],ari:['Arının 6 bacağı var.',1,'hayvan','ari_',['Böceklerin','6 bacağı olur.']],penguen:['Penguenler uçar.',0,'hayvan','penguen_',['Penguen','uçamaz, yüzer.']],balina:['Balina bir balıktır.',0,'hayvan','balina_',['Memelidir.','Yavrusu','süt içer.']],yarasa:['Yarasa bir kuştur.',0,'hayvan','yarasa_',['Memelidir.','Kuş değildir.']],
 ay:['Ay kendi ışığını yapar.',0,'uzay','ayisik_',['Güneş\'in','ışığını','yansıtır.']],gunes:['Güneş bir yıldızdır.',1,'uzay','gunesy_',['Bize en yakın','yıldızdır.']],dunya:['Dünya, Güneş\'in çevresinde döner.',1,'uzay','dunyadon_',['Bir turu','bir yıl sürer.']],
 kok:['Bitki suyu yaprağıyla içer.',0,'bitki','kok_',['Suyu','kökleriyle','alır.']],isik:['Bitki ışıkla besin yapar.',1,'bitki','isikb_',['Yaprak ışığı','kullanıp','besin yapar.']],mantar:['Mantar bir bitkidir.',0,'bitki','mantar2_',['Bitki değildir.','Kendi besinini','yapamaz.']],peynir:['Peynir sütten yapılır.',1,'yemek','peynir',['Süt mayalanır,','peynir olur.']]};
const kitapB=(x,y,k)=>`<g transform="translate(${x} ${y})"><rect x="-27" y="-30" width="58" height="64" rx="5" fill="${ton(KT[k][1],-.4)}" ${S2}/><rect x="-31" y="-34" width="58" height="64" rx="5" fill="${KT[k][1]}" ${S3}/><path d="M-23 -34V30" ${S2}/><circle cx="3" cy="-4" r="17" fill="#FFF8EC" ${S2}/>${ic(KT[k][2],3,-4,.27)}</g>`;
OYN.kontrol={yuk:ex=>ex.t==='oyna'?290:208,kes:()=>208,ip:'Önce kitabı aç, sonra karar ver.',
 kit:ex=>ex.kitaplar||[ID[ex.iddia[0]][2]],
 coz:ex=>ex.iddia.flatMap(i=>['k:'+ID[i][2],ID[i][1]?'dogru':'yanlis']),
 bas:()=>({i:0,ac:null,g:0,t:0,dm:null}),bitti:s=>!!s.tm,
 parmak(s,ex,m){if(s.mesgul||s.den&&m<2)return null;const d=ID[ex.iddia[s.i]],K=this.kit(ex);if(s.ac!==d[2])return{x:180+(K.indexOf(d[2])-(K.length-1)/2)*(K.length>1?108:0),y:256};return s.i&&m<2?null:{x:d[1]?100:260,y:256}},
 dokun(s,k,A,ex){if(s.mesgul||s.tm)return;s.den=1;const d=ID[ex.iddia[s.i]];
  if(k.startsWith('k:')){s.ac=k.slice(2);s.t=0;A.ses('whoosh');if(s.ac!==d[2]){A.yanlis(`${KT[s.ac][0]} kitabında bu yok. Başka kitap aç.`);s.bos=1}else s.bos=0;return}
  const e=k==='dogru';if(e!==!!d[1]){A.yanlis('Kitaba bak: '+d[4].join(' '));return}s.dm=e;s.mesgul=1;s.t=0;A.ses('coin')},
 ciz(s,ex){const oy=ex.t==='oyna',H=this.yuk(ex),d=ID[ex.iddia[s.i]],K=this.kit(ex);let z=zemin(H,150,'#EFE3C8','#C99E6C')+golge(48,152,32)+yzBot(48,122,1.120,{sad:s.dm===false});
  const uz=[...d[0]].length>27;z+=soz(94,8,258,uz?50:44,66,84)+(uz?yazi(223,28,'Dünya, Güneş\'in',{s:17})+yazi(223,48,'çevresinde döner.',{s:17}):yazi(223,36,d[0],{s:17}));
  if(s.dm!=null)z+=`<g data-a="dm">${damga(342,14,s.dm)}</g>`;
  if(!s.dm&&s.dm!==false)z+=etiket(48,170,'Eminim!',{f:'#FFE58A'});else z+=etiket(48,170,s.dm?'Bildim!':'Yanıldım.',{f:'#FFE58A'});
  if(s.ac){const bs=s.ac!==d[2];z+=`<g data-a="kp"><path d="M102 74H352V200H102Z" fill="${KT[s.ac][1]}" ${S3}/><path d="M108 70Q168 62 227 72Q286 62 346 70V194Q286 186 227 196Q168 186 108 194Z" fill="#FFFDF6" ${S3}/><path d="M227 72V196" ${S2}/>${bs?ic(KT[s.ac][2],168,132,.8):ic(d[3],168,130,1)}${(bs?['Burada','bu konu yok.']:d[4]).map((t,i,L)=>yazi(287,136+(i-(L.length-1)/2)*21,t,{s:14.500})).join('')}</g>`}
  else if(!oy)z+=kitapB(227,136,K[0])+yazi(227,192,'Kitap ne diyor?',{s:15,c:'#fff'});else z+=yazi(227,120,'?',{s:44,c:'#C9B48A'});
  if(ex.iddia.length>1)z+=ex.iddia.map((_,i)=>`<circle cx="${48+(i-(ex.iddia.length-1)/2)*18}" cy="196" r="6" fill="${i<s.i||s.tm?GK.green:i===s.i?GK.ember:'#FFF8EC'}" ${S2}/>`).join('');
  if(!oy)return z;z+=tepsi(214,70);
  if(s.ac===d[2])return z+tus('dogru',100,247,144,48,'Doğru',{c:GK.green,s:18,kapali:!!s.mesgul})+tus('yanlis',260,247,144,48,'Yanlış',{c:GK.red,s:18,kapali:!!s.mesgul});
  return z+K.map((k,i)=>{const x=180+(i-(K.length-1)/2)*108;return tus('k:'+k,x,247,K.length>1?102:190,48,K.length>1?KT[k][0]:KT[k][0]+' kitabını aç',{c:KT[k][1],s:K.length>1?14.500:16,ad:KT[k][0]+' kitabı'})}).join('')},
 hareket(svg,s,dt,A,ex){s.t+=dt;const k=q(svg,'kp');if(k){const u=s.dm==null?cl(s.t/.25,0.05,1):1;T(k,`translate(${f1(227*(1-u))} 0) scale(${u.toFixed(3)} 1)`)}
  const d=q(svg,'dm');if(d){const u=cl(s.t/.25,0,1),v=1+(1-u)*2;T(d,`translate(${f1(342*(1-v))} ${f1(14*(1-v))}) scale(${v.toFixed(2)})`)}
  if(s.mesgul&&s.t>.95){s.mesgul=0;if(s.i<ex.iddia.length-1&&!A.izle){s.i++;s.ac=null;s.dm=null;s.t=0;A.yenile()}else{s.tm=1;s.t=9;A.yenile()}}}};

/* ================= KARALA ================= [resim, ad, kişisel mi, "gitti" sözü] */
const PR={adres:['evcik','Ev adresim',1,'Ev adresin'],telefon:['telefon','Telefonum',1,'Telefonun'],sifre:['kilit_','Şifrem',1,'Şifren'],okul:['okul_','Okulumun adı',1,'Okulunun adı'],ad:['adkart_','Adım soyadım',1,'Adın soyadın'],yuz:['foto_','Yüz fotoğrafım',1,'Yüz fotoğrafın'],arka:['telefon','Ece\'nin telefonu',1,'Ece\'nin telefonu'],okno:['adkart_','Okul numaram',1,'Okul numaran'],
 bilmece:['soruK_','Bilmece sor',0],kedi:['kedi','Kediler olsun',0],dino:['dino_','Dinozoru anlat',0],kisa:['makas','Kısa olsun',0],renk:['renkler_','Renk öner',0],resmim:['kalem_','Resmim için',0],bitki:['agac','Bitkiyi anlat',0],basit:['yuz_','Basitçe anlat',0],oyun:['dtop','Oyun öner',0],parti:['mum','Doğum günüme',0],baslik:['yazi','Başlık öner',0],gazete:['kitap','Gazetemize',0]};
const KY=(ex,i)=>{const r=Math.ceil(ex.mesaj.length/2);return{x:14+(i%2)*168,y:12+Math.floor(i/2)*45+(3-r)*22}};
OYN.karala={yuk:ex=>ex.t==='oyna'?290:216,kes:()=>216,ip:'Kişisel bilgiye dokun, karala. Sonra gönder.',
 coz:ex=>ex.mesaj.map((m,i)=>!!PR[m][2]!==(ex.kara||[]).includes(m)?'m'+i:null).filter(Boolean).concat('git'),
 bas:ex=>({kr:ex.mesaj.map(m=>(ex.kara||[]).includes(m)),g:0,r:null,sz:[]}),bitti:s=>!!s.tm,
 parmak(s,ex,m){if(s.mesgul||s.den&&m<2)return null;const i=ex.mesaj.findIndex((x,i)=>!!PR[x][2]!==s.kr[i]);if(i<0)return{x:180,y:252};const p=KY(ex,i);return{x:p.x+80,y:p.y+22}},
 dokun(s,k,A,ex){if(s.mesgul||s.tm)return;s.den=1;s.sz=[];s.yok=0;if(k==='git'){s.mesgul=1;s.r={t:0,f:0};A.ses('whoosh');return}const i=+k.slice(1);s.kr[i]=!s.kr[i];A.ses(s.kr[i]?'thud':'pick')},
 ciz(s,ex){const oy=ex.t==='oyna',H=this.yuk(ex);let z=`<rect width="360" height="${H}" fill="#DCE6EC"/><rect y="152" width="360" height="${H-152}" fill="#8FA3B0"/><path d="M0 152H360" stroke="${I}" stroke-width="3"/><rect x="6" y="4" width="348" height="142" rx="16" fill="#fff" ${S3}/>`;
  ex.mesaj.forEach((m,i)=>{const p=KY(ex,i),P=PR[m],k=s.kr[i];z+=`<g data-k="m${i}" aria-label="${P[1]}${k?', karalı':''}"><rect x="${p.x}" y="${p.y}" width="164" height="39" rx="10" fill="${k?I:'#F3E6C6'}" ${S2}/>${k?`<path d="M${p.x+10} ${p.y+12}L${p.x+152} ${p.y+8}M${p.x+14} ${p.y+21}L${p.x+154} ${p.y+18}M${p.x+10} ${p.y+30}L${p.x+150} ${p.y+30}" stroke="#4A4836" stroke-width="5" stroke-linecap="round"/>`:ic(P[0],p.x+20,p.y+19.500,.32)+yazi(p.x+37,p.y+25,P[1],{s:[...P[1]].length>14?14:15,a:'start'})}</g>`});
  z+=golge(36,212,24)+yzBot(36,192,.86,{sad:s.yok});
  if(s.tm||s.ok)z+=soz(76,164,272,36,58,186)+yazi(212,188,ex.cevap||'Tamam, hemen hazırlıyorum!',{s:16});else if(s.yok)z+=soz(76,164,272,36,58,186)+yazi(212,188,'Ne istiyorsun? Anlamadım.',{s:16});
  else for(let j=0;j<7;j++){const x=92+j*39;z+=`<path d="M${x} 196V206M${x-8} 207H${x+8}" ${S3}/><rect x="${x-16}" y="166" width="32" height="30" rx="4" fill="${s.sz.length?'#F6C9BC':'#2F3A44'}" ${S2}/>${s.sz.length?ic(PR[s.sz[j%s.sz.length]][0],x,181,.24):''}`}
  z+='<g data-a="uc" pointer-events="none"></g>';
  return oy?z+tepsi(220,62)+(yazi(24,256,'Gizli kalsın mı? Karala.',{s:14.500,a:'start'})+git(286,249,'Gönder',{w:106,h:42,kapali:!!s.mesgul})):z},
 hareket(svg,s,dt,A,ex){s.g+=dt;const R=s.r,U=q(svg,'uc');if(!R)return;R.t+=dt;const kac=ex.mesaj.filter((m,i)=>PR[m][2]&&!s.kr[i]),fz=ex.mesaj.filter((m,i)=>!PR[m][2]&&s.kr[i]);
  if(U){let z='';if(R.f===0){const u=cl(R.t/.5,0,1),x=200-150*u,y=120+60*u-Math.sin(u*Math.PI)*40;z=`<g transform="translate(${f1(x)} ${f1(y)}) rotate(-24)"><path d="M24 -14L-22 0L-6 6L-2 20L6 9L16 14Z" fill="#fff" ${S3}/></g>`}
   else if(R.f===1&&kac.length){const u=cl(R.t/.55,0,1);for(let j=0;j<7;j++)z+=ic(PR[kac[j%kac.length]][0],44+(48+j*39)*u,186-5*u-Math.sin(u*Math.PI)*(18+j*3),.24)}U.innerHTML=z}
  if(R.f===0&&R.t>.5){R.f=1;R.t=0;if(!kac.length)R.t=.5;else A.ses('whoosh')}
  else if(R.f===1&&R.t>.6&&kac.length&&!s.sz.length){s.sz=kac;U.innerHTML='';A.yenile()}
  else if(R.f===1&&R.t>.7){s.r=null;s.mesgul=0;if(U)U.innerHTML='';if(kac.length){A.yanlis(`${PR[kac[0]][3]} gitti! Kopyaları yayılabilir.`)}else if(fz.length){s.yok=1;A.yenile();A.yanlis(`"${PR[fz[0]][1]}" kişisel bilgi değil. Robot isteğini anlamadı.`)}else{s.ok=1;s.tm=1}A.yenile()}}};

/* ================= DUR VE SÖYLE ================= */
OYN.dursoyle={yuk:ex=>ex.t==='oyna'?286:206,kes:()=>206,ip:'Ne yapmalı? Düğmeyi seç.',coz:()=>['kapat','soyle'],bas:()=>({n:1,g:0,t:0}),bitti:s=>!!(s.kap&&s.soy&&s.t>1),
 parmak:(s,ex,m)=>m<2?null:!s.kap?{x:180,y:250}:{x:286,y:250},
 dokun(s,k,A){if(s.mesgul)return;if(k==='yaz'){if(s.kap){A.de('Ekran kapalı. Şimdi bir büyüğe söyle.');return}s.n=Math.min(4,s.n+1);A.yanlis('Yazdıkça devam etti. Dur, ekranı kapat.');return}if(k==='kapat'&&!s.kap){s.kap=1;s.t=0;A.ses('click');if(!s.soy)A.de('Durdun, güzel. Şimdi bir büyüğe söyle.')}if(k==='soyle'&&!s.soy){s.soy=1;s.t=0;A.ses('coin');if(!s.kap)A.de('Geldi. Şimdi ekranı da kapat.')}},
 ciz(s,ex){const H=this.yuk(ex);let z=zemin(H,150,'#E9DCC0','#C99E6C')+`<rect x="112" y="12" width="170" height="130" rx="14" fill="${I}"/><rect x="120" y="20" width="154" height="114" rx="8" fill="${s.kap?'#23262B':'#CFE0D6'}"/>`;
  if(!s.kap){z+=yzBot(146,104,.8)+`<g data-a="kt">`;for(let i=0;i<s.n;i++){const x=[214,206,232,190][i],y=[56,102,86,38][i];z+=`<path transform="translate(${x} ${y})" d="M-36 -4L-28 -20L-12 -17L0 -26L12 -17L30 -20L34 -4L38 8L24 20L8 17L-6 24L-20 17L-34 15Z" fill="#4A3A58" ${S3}/><path transform="translate(${x} ${y})" d="M-20 -6L-12 2M-12 -6L-20 2M12 -6L20 2M20 -6L12 2M-12 12Q0 4 12 12" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/>`}z+='</g>'}
  else z+=`<circle cx="197" cy="77" r="15" fill="none" stroke="#5B6068" stroke-width="5"/><path d="M197 56V74" stroke="#23262B" stroke-width="12"/><path d="M197 58V74" stroke="#5B6068" stroke-width="5" stroke-linecap="round"/>`;
  z+=golge(60,200,34)+Anka(60,202,92,s.soy&&s.kap?'cheer':s.kap?'happy':s.soy?'happy':'sad');
  if(s.soy)z+=`<g data-a="by">${golge(312,200,26)}${insan(312,200,118,{ust:GK.ember,uzunsac:1})}</g>`+soz(128,156,142,36,288,150)+yazi(199,180,'İyi ki söyledin.',{s:15.500});
  return ex.t==='oyna'?z+tepsi(212,68)+tus('yaz',68,246,100,46,'Cevap yaz',{s:14.500})+tus('kapat',172,246,92,46,'Kapat',{s:16,c:GK.red,on:s.kap?true:undefined})+tus('soyle',283,246,118,46,'Büyüğe söyle',{s:14.500,c:GK.green,on:s.soy?true:undefined}):z},
 hareket(svg,s,dt){s.t+=dt;s.g+=dt;T(q(svg,'kt'),`translate(${f1(Math.sin(s.g*14)*1.500)} 0)`);const b=q(svg,'by');if(b){const u=s.kap&&s.soy?1:cl(s.t/.4,0,1);T(b,`translate(${f1((1-u)*70)} 0)`)}}};

/* ================= ÖDEV VE SINAV ================= [ad, öğretir mi, kişisel mi] */
const IS={anlat:['Basitçe anlat',1],soru:['Bana soru sor',1],hata:['Hatamı göster',1],ornek:['Örnek ver',1],yaz:['Ödevimi sen yaz',0],cevap:['Cevapları ver',0],kopya:['Uzun uzun yaz',0]};
const OY=(i)=>({x:77+(i%2)*124,y:216+Math.floor(i/2)*37});
const kagitS=(x,y,d)=>`<g transform="translate(${x} ${y})"><rect x="-17" y="-20" width="34" height="42" rx="4" fill="#fff" ${S2}/>${d==null?gt(0,9,'?',{s:26,c:GK.blue}):d?`<path d="M-9 1l6 8 12 -16" fill="none" stroke="${GK.green}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`:`<path d="M-9 -9H9M-9 0H9M-9 9H4" stroke="#D8CDB4" stroke-width="3"/><path d="M-9 -8L9 10M9 -8L-9 10" stroke="${GK.red}" stroke-width="5" stroke-linecap="round"/>`}</g>`;
const lamba=(x,y,on)=>`<g transform="translate(${x} ${y})">${on?`<circle r="17" fill="#FFE58A" opacity=".6"/>`:''}<circle cy="-3" r="11" fill="${on?'#FFD34D':'#EFE9DA'}" ${S2}/><rect x="-5" y="7" width="10" height="8" rx="2" fill="${GK.steel}" ${S2}/></g>`;
OYN.odev={yuk:ex=>ex.t==='oyna'?192+18+Math.ceil(ex.istekler.length/2)*37:192,kes:()=>192,ip:'Üç yardım seç, sonra Sınav düğmesine dokun.',
 coz(ex){return ex.istekler.map((x,i)=>IS[x][1]&&!(ex.secili||[]).includes(x)?'y'+i:null).filter(Boolean).slice(0,ex.hak||3).concat('git')},
 bas:ex=>({al:(ex.secili||[]).map(x=>ex.istekler.indexOf(x)),g:0,r:null,not:[]}),bitti:s=>!!s.tm,
 parmak(s,ex,m){if(s.mesgul||s.den&&m<2)return null;const f=s.al.find(i=>!IS[ex.istekler[i]][1]),k=this.coz(ex).find(k=>k!=='git'&&!s.al.includes(+k.slice(1)));if(s.al.length>=(ex.hak||3))return f!=null?OY(f):{x:310,y:240};return k?OY(+k.slice(1)):null},
 dokun(s,k,A,ex){if(s.mesgul||s.tm)return;s.den=1;s.not=[];const h=ex.hak||3;if(k==='git'){if(s.al.length<h){A.de(`Önce ${h} yardım seç.`);return}s.mesgul=1;s.r={t:0,i:0};A.ses('click');return}const i=+k.slice(1);if(s.al.includes(i)){s.al=s.al.filter(j=>j!==i);A.ses('whoosh');return}if(s.al.length>=h){A.ses('thud');A.de('Üç yardım seçtin. Birine dokun, geri al.');return}s.al.push(i);A.ses(IS[ex.istekler[i]][1]?'coin':'thud')},
 ciz(s,ex){const oy=ex.t==='oyna',H=this.yuk(ex),h=ex.hak||3,o=s.al.filter(i=>IS[ex.istekler[i]][1]).length,b=s.al.length-o,sv=!!s.r||s.not.length;let z=zemin(H,150,'#F1E2BF','#C99E6C');
  z+=yazi(76,18,'Anka öğrendi',{s:14})+Array.from({length:h},(_,i)=>lamba(76+(i-(h-1)/2)*34,42,i<o)).join('')+golge(76,152,40)+Anka(76,154,90,s.tm?'cheer':s.not.includes(0)?'sad':'happy');
  if(!sv)z+=yazi(284,18,'Robot yaptı',{s:14})+Array.from({length:h},(_,i)=>lamba(284+(i-(h-1)/2)*34,42,i<b)).join('')+golge(284,152,34)+yzBot(284,120,1.250)+(s.al.length?soz(140,72,96,40,256,104)+yazi(188,97,IS[ex.istekler[s.al[s.al.length-1]]][1]?'Sen yap!':'Ben yaptım.',{s:14.500}):'');
  else z+=etiket(256,24,'Sınav: robot yok',{s:15,f:'#FFE58A'})+Array.from({length:h},(_,i)=>kagitS(256+(i-(h-1)/2)*50,86,s.not[i])).join('');
  z+=`<rect x="14" y="150" width="332" height="14" rx="4" fill="#8E6233" ${S3}/>`;if(!oy)return z+yazi(180,184,s.al.map(i=>IS[ex.istekler[i]][0]).join(' · '),{s:13,c:'#fff'});
  z+=tepsi(194,H-202);ex.istekler.forEach((x,i)=>{const p=OY(i);z+=tus('y'+i,p.x,p.y,118,30,IS[x][0],{on:s.al.includes(i),s:14})});
  return z+git(306,(194+H-8)/2,'Sınav',{w:74,h:56,kapali:!!s.mesgul,nab:s.al.length===h&&!s.mesgul&&!s.not.length})},
 hareket(svg,s,dt,A,ex){s.g+=dt;const R=s.r;if(!R)return;R.t+=dt;const h=ex.hak||3,o=s.al.filter(i=>IS[ex.istekler[i]][1]).length;if(R.i===0&&!R.b){R.b=1;A.yenile()}
  if(R.i<h){if(R.t>.5){R.t=0;s.not.push(R.i<o?1:0);A.ses(R.i<o?'coin':'thud');R.i++;A.yenile()}}else if(R.t>.4){s.r=null;s.mesgul=0;if(o===h)s.tm=1;else{const f=s.al.find(i=>!IS[ex.istekler[i]][1]);A.yanlis(`"${IS[ex.istekler[f]][0]}" deyince işi robot yaptı. Anka öğrenmedi.`)}A.yenile()}}};
YZ2.PR=PR;YZ2.ID=ID;YZ2.KY=KY;YZ2.defter=defter;

/* ================= DERSLER ================= */
const oy=(q,sahne,o)=>Object.assign({t:'oyna',q,sahne},o);
const so=(q,sahne,o,opts,a,oynat,neden,tip,sure)=>Object.assign({t:'sor',q,sahne},o,{opts,sabit:1,a,oynat,neden,tip,sure:sure||2400});
const EH=[['evet','Evet'],['hayir','Hayır']];

dersYaz('yzk1',{v:2,title:'Sohbet robotu',is:'Robot cevabı nereden buluyor?',ogren:[['kitap','Çok yazı okur'],['mesaj_','Kelime kelime yazar'],['robot','İnsan değildir']],ex:[
 oy('Robota kitapları okut, sonra ona sor.','okur',{cumle:'gok',okudu:[],raf:['yagmur','yagmur'],hedef:'yagmur',tip:'Kitaplara dokun, sonra Sor düğmesine.',neden:'Kitaplarda yağmur okudu, sana da yağmur dedi.'}),
 so('Bu robot hep masal okudu. Gökten ne düşmüş?','okur',{cumle:'gok',okudu:['elma','elma','elma']},[['damla','Yağmur'],['elma','Elma']],1,['git'],'Masallarda gökten elma düşer. Robot da öyle dedi.','Okuduğu cümlelere bak.'),
 {t:'kelime',ad:'Sohbet robotu',p:'Çok yazı okumuş bir programdır. Sorunca cevabı kelime kelime yazar.',sahne:'okur',cumle:'gok',okudu:['yagmur','yagmur','kar'],oynat:['git'],sure:2500},
 so('Robot şimdi hangi kelimeyi seçer?','okur',{cumle:'gok',okudu:['yagmur','yagmur','kar','kar','kar','elma']},[['damla','Yağmur'],['kartane_','Kar'],['elma','Elma']],1,['git'],'En çok karı okumuştu. Boşluğa onu koydu.','Kitapları say.'),
 oy('Robot "elma" deyip duruyor. Yağmur dedirt.','okur',{cumle:'gok',okudu:['elma','elma'],raf:['yagmur','kar','yagmur','elma','yagmur'],hak:3,hedef:'yagmur',tip:'Yağmur, elmadan çok olmalı.',neden:'Yağmur öne geçti, robot kelimeyi değiştirdi.'}),
 oy('Robota "Bugün mutluyum" dedirt.','okur',{cumle:'his',okudu:['uzgun','uzgun'],raf:['mutlu','uzgun','mutlu','mutlu'],hak:3,hedef:'mutlu',tip:'Mutlu yüzlü kitapları ver.',neden:'Üç kitap verdin, robot "mutluyum" dedi.'}),
 {t:'sor',q:'Robot "Bugün mutluyum" yazdı. Gerçekten mutlu mu?',res:'robot',opts:EH,sabit:1,a:1,neden:'Mutluluğu hissetmedi, yalnız okuduğu kelimeyi yazdı.',tip:'Kitapları değiştirince ne olmuştu?'},
 {t:'kelime',ad:'Program',p:'Sohbet robotu insan değildir. Duygusu yoktur, kelimeleri dizer.',res:['robot','kitap']},
 {t:'evet',q:'Sohbet robotu bunu yapabilir mi?',kart:[['mesaj_','Masal yazmak',true],['uzgun_','Gerçekten üzülmek',false],['soruK_','Bilmece sormak',true],['yuz_','Seni gerçekten sevmek',false]],tip:'Yazıyla yapılan işleri düşün.',neden:'Robot yazar, ama hissetmez.'},
 so('Robota "Fare ne yer?" dedik. Ne cevap verir?','okur',{cumle:'fare',okudu:['peynir','peynir','peynir','peynir','tohum']},[['peynir','Peynir'],['tohum_','Tohum']],0,['git'],'Çok yazılan her zaman doğru değildir. Fareler en çok tohum yer.','Hangi cümle daha çok?'),
 oy('Fare için doğru cevabı yazdır: tohum.','okur',{boss:true,cumle:'fare',okudu:['peynir','peynir'],raf:['tohum','peynir','tohum','tohum','peynir'],hak:3,hedef:'tohum',tip:'Tohum kitapları peyniri geçsin.',neden:'Doğru kitaplar, doğru cevap getirdi.',sv:[{okudu:['peynir'],hak:2},{},{okudu:['peynir','peynir','peynir'],raf:['tohum','peynir','tohum','tohum','tohum'],hak:4}]})]});

const B3=(kac,renk,ne,nere)=>Object.assign({kac,renk,ne},nere?{nere}:{});
dersYaz('yzk2',{v:2,title:'Açık ve net sor',is:'Aklındakini robota çizdir!',ogren:[['mesaj_','Ne istediğini yaz'],['cizim:3-sari-balik','Ayrıntı ver'],['cizim:8-mor-corap','Yoksa kafasına göre çizer']],ex:[
 oy('Aklındaki resmi robota çizdir.','cizdir',{hayal:B3(1,'kirmizi','balon'),gruplar:{renk:['mavi','kirmizi'],ne:['balon','balik']},tip:'Soldaki resme bak: ne var, ne renk?',neden:'Ne istediğini söyledin, robot aynısını çizdi.'}),
 so('Yalnız "balık çiz" dedik. Robot aynısını çizer mi?','cizdir',{hayal:B3(2,'sari','balik'),gruplar:{kac:[2],renk:['sari'],ne:['balik']},istek:{ne:'balik'}},[['evet','Çizer'],['hayir','Çizemez']],1,['git'],'Sayıyı ve rengi bilmiyordu. Kafasına göre çizdi.','Kaç tane, ne renk? Yazmış mıyız?'),
 {t:'kelime',ad:'İstek',p:'Robota yazdığın mesajdır. Ne istediğini açıkça yaz.',sahne:'cizdir',hayal:B3(2,'sari','balik'),gruplar:{kac:[2],renk:['sari'],ne:['balik']},istek:{kac:2,renk:'sari',ne:'balik'},oynat:['git'],sure:1900},
 so('Robot sekiz balon çizdi. İstekte ne eksik?','cizdir',{hayal:B3(3,'kirmizi','balon'),gruplar:{kac:[3],renk:['kirmizi'],ne:['balon']},istek:{renk:'kirmizi',ne:'balon'},kur:['git']},['Rengi','Kaç tane'],1,['kac:3','git'],'"3 tane" deyince doğru çizdi.','İki resmi karşılaştır.',1700),
 so('Şimdi çiçek yanlış oldu. İstekte ne eksik?','cizdir',{hayal:B3(2,'sari','cicek'),gruplar:{kac:[2],renk:['sari'],ne:['cicek']},istek:{kac:2,ne:'cicek'},kur:['git']},['Rengi','Kaç tane'],0,['renk:sari','git'],'"Sarı" deyince istediğin çiçek oldu.','Sayısı tuttu mu? Rengi tuttu mu?',1500),
 oy('Bu resim için üç şey söylemelisin.','cizdir',{hayal:B3(3,'mavi','balik'),gruplar:{kac:[1,3],renk:['mavi','sari'],ne:['sey','balik']},tip:'Kaç tane, ne renk, ne?',neden:'Üç bilgi verdin, robot tahmin etmedi.'}),
 {t:'kelime',ad:'Ayrıntı',p:'Kaç tane, ne renk, nerede? Ayrıntı yazarsan robot tahmin etmez.',res:['cizim:3-mavi-balik-deniz']},
 {t:'istem',q:'Robot Bilge\'den kısa bir uzay şiiri iste.',tip:'Konu, ne istediğin ve uzunluk olsun.',neden:'Yazı isterken de konu ve ayrıntı söylenir.',cevap:'Yıldızlar yanar gece,\nAy bize bakar gizlice.',
  parca:[{m:'Uzay hakkında',g:1,yok:'Ne hakkında yazayım? Deniz mi, okul mu?'},{m:'şiir yaz,',g:1,yok:'Uzay çok büyüktür. Başka ne istersin?'},{m:'2 satır olsun.',g:1,yok:'Yıldızlar yanar gece,\nAy bize bakar gizlice...\n(Kırk satır daha yazdım!)'},{m:'Bir şeyler yap.',y:'"Bir şeyler" ne demek? Anlamadım.'}],
  sv:[{q:'Robot Bilge\'den bir uzay şiiri iste.',tip:'Konuyu ve ne istediğini seç.',parca:[{m:'Uzay hakkında',g:1,yok:'Ne hakkında yazayım? Deniz mi, okul mu?'},{m:'şiir yaz.',g:1,yok:'Uzay çok büyüktür. Başka ne istersin?'},{m:'Bir şeyler yap.',y:'"Bir şeyler" ne demek? Anlamadım.'}]},{},{}]},
 {t:'evet',q:'Bu istek açık mı?',kart:[['mesaj_','2 mavi kuş çiz',true],['mesaj_:soru','Bir şey yap',false],['mesaj_','Aslanı 3 cümleyle anlat',true],['mesaj_:soru','Güzel olsun',false]],tip:'Okuyan hemen anlar mı?',neden:'Açık istekte ne istediğin bellidir.'},
 oy('"Güzel çiz" dedik, olmadı. İsteği düzelt.','cizdir',{hayal:B3(2,'kirmizi','cicek'),gruplar:{guz:['guzel'],kac:[2,5],renk:['sari','kirmizi'],ne:['cicek']},istek:{guz:'guzel',ne:'cicek'},tip:'"Güzel" herkese göre başka. Sayı ve renk söyle.',neden:'"Güzel" yetmedi, sayı ve renk yetti.'}),
 oy('Aklındaki resmi tam olarak anlat.','cizdir',{boss:true,hayal:B3(3,'sari','balik','deniz'),gruplar:{nere:['gok','deniz'],kac:[3,5],renk:['sari','mavi'],ne:['balik']},tip:'Yer, sayı, renk, ne: dördünü de seç.',neden:'Her ayrıntıyı söyledin. Tam aklındaki resim!',sv:[{hayal:B3(3,'sari','balik'),gruplar:{kac:[3,5],renk:['sari','mavi'],ne:['balik','sey']}},{},{hayal:B3(5,'kirmizi','balon','gok'),gruplar:{nere:['gok','deniz'],kac:[3,5],renk:['kirmizi','mavi'],ne:['balon']}}]})]});

const kb=i=>'k:'+ID[i][2];
const kn=(q,i,neden,tip,x)=>so(q,'kontrol',{iddia:[i]},[['evet','Doğru'],['hayir','Yanlış']],ID[i][1]?0:1,[kb(i),ID[i][1]?'dogru':'yanlis'],neden,tip||'Kitap ne derdi?',x||1500);
dersYaz('yzk3',{v:2,title:'Cevabı kontrol et',is:'Robotu yakala: Doğru mu söylüyor?',ogren:[['robot','Emin konuşur, yanılabilir'],['kitap','Kitaptan kontrol et'],['yetiskin','Bir büyüğe sor']],ex:[
 oy('Robot örümceği anlattı. Kitabı aç, kontrol et.','kontrol',{iddia:['orumcek'],tip:'Kitaptaki örümceğin bacaklarını say.',neden:'Örümceğin 8 bacağı var. Robot emindi ama yanıldı.'}),
 kn('Robot çok emin. Doğru mu söylüyor?','penguen','Penguen uçamaz, yüzer. Emin konuşmak yetmez.','Penguenler kanatlarıyla ne yapar?'),
 {t:'kelime',ad:'Kontrol etmek',p:'Robotun sözüne kitaptan ya da bir büyükten bakmaktır.',sahne:'kontrol',iddia:['balina'],oynat:[kb('balina'),'yanlis'],ara:1100,sure:1400},
 kn('Robot arıyı anlattı. Doğru mu söylüyor?','ari','Robot bazen doğru söyler. Bunu kitaba bakınca anlarız.','Arı bir böcek. Böceklerin kaç bacağı var?'),
 oy('İki sözü de kontrol et, damgala.','kontrol',{iddia:['ay','gunes'],tip:'Önce kitabı aç, yazıyı oku.',neden:'Biri doğru, biri yanlıştı. Kitap gösterdi.'}),
 {t:'sor',q:'"Emin misin?" dedik. Robot "Evet!" dedi. Yeter mi?',res:'robot',opts:[['robot','Yeter'],['kitap','Kitaba bakarım']],sabit:1,a:1,neden:'Robot yanlışken de "Eminim" der. Başka yere bakmalısın.',tip:'Örümcekte de emin değil miydi?'},
 {t:'kelime',ad:'Kaynak',p:'Bilginin geldiği yerdir. Kitap, öğretmen ve müze iyi kaynaktır.',res:['kitap','yetiskin']},
 oy('Her söz için doğru kitabı bul.','kontrol',{iddia:['yarasa','dunya'],kitaplar:['hayvan','uzay'],tip:'Söz ne hakkında? O kitabı aç.',neden:'Doğru kaynağa bakan, doğruyu bulur.'}),
 {t:'evet',q:'Bunu mutlaka kontrol eder misin?',kart:[['ilac_','Hangi ilaç içilir?',true],['kedi','Kedime komik isimler',false],['kitap','Ödevimdeki bir bilgi',true],['soruK_','Bir bilmece',false]],tip:'Yanlış çıkarsa ne olur?',neden:'Sağlık ve ders bilgisi kontrol edilir. İlacı büyüğün verir.'},
 {t:'sor',q:'Robot 6 dedi, kitap ve öğretmen 8. Hangisine güvenirsin?',opts:[['robot','Robota'],['kitap','Kitaba ve öğretmene']],a:1,neden:'İki iyi kaynak aynı şeyi söylüyor.',tip:'Kaç kaynak aynı şeyi diyor?'},
 oy('Robotun sözlerini kontrol et, hepsini damgala.','kontrol',{boss:true,iddia:['mantar','peynir','penguen'],kitaplar:['hayvan','bitki','yemek'],tip:'Sözün konusuna uyan kitabı aç.',neden:'Her sözü kitapta aradın. Harika dedektif!',sv:[{iddia:['orumcek','peynir'],kitaplar:['hayvan','yemek']},{},{iddia:['balina','gunes','kok','ari'],kitaplar:['hayvan','bitki','uzay']}]})]});

const yerK=(mesaj)=>mesaj.map((m,i)=>{const p=KY({mesaj},i);return[p.x+82,p.y+19.500,PR[m][1],25]});
dersYaz('yzk4',{v:2,title:'Güvende kal',is:'Gizli bilgilerini koru!',ogren:[['kilit_','Kişisel bilgi gizli'],['dur','Rahatsız olursan dur'],['yetiskin','Büyüğe söyle']],ex:[
 oy('Ev adresini karala, sonra gönder.','karala',{mesaj:['bilmece','adres'],cevap:'Bilmecen hazır!',tip:'Ev resmine dokun.',neden:'Bilmece için ev adresin gerekmiyor.'}),
 so('Telefonun mesajda kaldı. Gönderince ne olur?','karala',{mesaj:['dino','telefon']},['Yayılabilir','Hemen silinir'],0,['git'],'Yazdığın bilgi kopyalanabilir. Geri almak çok zordur.','Ekranlara bak.',1700),
 {t:'kelime',ad:'Kişisel bilgi',p:'Seni bulduran ya da hesabını açan bilgidir. Robota yazılmaz.',sahne:'karala',mesaj:['bilmece','sifre'],cevap:'Bilmecen hazır!',oynat:['m1','git'],ara:900,sure:1700},
 {t:'sor',q:'Hangisi kişisel bilgi? Dokun, karalayalım.',sahne:'karala',mesaj:['oyun','kisa','okul','parti'],yer:yerK(['oyun','kisa','okul','parti']),a:2,oynat:['m2','git'],cevap:'Sandalye kapmaca oyna!',neden:'Okulunun adı, seni nerede bulacaklarını söyler.',tip:'Hangisi senin yerini söylüyor?',sure:1500},
 oy('Üç kişisel bilgi var. Hepsini karala.','karala',{mesaj:['ad','kedi','bilmece','adres','sifre','kisa'],cevap:'Dört ayaklı, miyav der. Kim?',tip:'Ad soyad, ev, şifre.',neden:'Kişisel bilgi vermeden de istediğini aldın.'}),
 oy('Robota asla yazılmayacakları bul.','topla',{liste:[['kilit_','Şifre',1],['dino_','Dinozor sorusu',0,'Dinozor sorusu serbest.'],['evcik','Ev adresi',1],['foto_','Yüz fotoğrafı',1],['renkler_','Sevdiğin renk',0,'Sevdiğin renk seni ele vermez.'],['telefon','Telefon numarası',1]],tip:'Bununla seni bulabilirler mi?',neden:'Dördü de sana özel. Gizli kalsın.'}),
 oy('Robot seni korkutan bir şey yazdı. Ne yaparsın?','dursoyle',{tip:'Önce kapat, sonra bir büyüğe söyle.',neden:'Durdun ve söyledin. En doğrusu bu.'}),
 {t:'kelime',ad:'Dur ve söyle',p:'Rahatsız olursan ekranı kapat, bir büyüğüne söyle. Suç sende değil.',sahne:'dursoyle',oynat:['kapat','soyle'],ara:1000,sure:1500},
 {t:'sor',q:'Robot "Arkadaşınım, şifreni söyle" dedi. Ne yaparsın?',opts:[['kilit_','Söylemem'],['mesaj_','Söylerim']],a:0,neden:'Robot arkadaş gibi yazsa da programdır. Şifre kimseye yazılmaz.',tip:'Şifreni bilen ne yapabilir?'},
 {t:'sor',q:'Uygulamanın yaş sınırı var, senin yaşın küçük. Ne yaparsın?',opts:['Kullanmam, büyüğüme söylerim','Yaşımı büyük yazarım'],a:0,neden:'Yaş sınırı seni korur. Sana uygun olanı büyüğünle seçersin.',tip:'Sınır neden konmuş olabilir?'},
 oy('Mesajı temizle. Arkadaşının bilgisi de gizli!','karala',{boss:true,mesaj:['resmim','arka','renk','yuz','okul','kisa'],cevap:'Turuncu ve lacivert dene!',tip:'Başkasının telefonu da onun kişisel bilgisi.',neden:'Hem kendini hem arkadaşını korudun.',sv:[{mesaj:['resmim','arka','renk','okul']},{},{mesaj:['ad','resmim','arka','yuz','renk','sifre']}]})]});

dersYaz('yzk5',{v:2,title:'Görev: Ödev arkadaşı',gorev:{h:'Ödev arkadaşı',p:'Anka\'nın fen ödevi var: Bitkiler nasıl beslenir? Robot yardım edecek ama öğrenen Anka olacak.',son:'Anka sınavda her soruyu bildi. Çünkü işi kendisi yaptı.'},is:'Anka\'ya öğrenmeyi göster!',ogren:[['mesaj_','Anlamadığını sor'],['kalem_','Kendin yaz'],['kitap','Kontrol et']],ex:[
 oy('Robottan üç yardım iste. Anka öğrensin.','odev',{istekler:['anlat','yaz','soru','hata','cevap'],hak:3,tip:'Anka\'nın lambasını yakan yardımları seç.',neden:'Anka çalıştı, sınavda kendi bildi.'}),
 so('Ödevi hep robot yaptı. Anka sınavda bilir mi?','odev',{istekler:['yaz','cevap','kopya'],secili:['yaz','cevap','kopya'],hak:3},[['evet','Bilir'],['hayir','Bilemez']],1,['git'],'Robot sınavda yok. Öğrenmeyen, cevap veremez.','Kimin lambası yandı?',2300),
 kn('Robot bitkiyi anlattı. Doğru mu?','kok','Bitki suyu kökleriyle alır.','Saksıya su dökünce su nereye gider?'),
 oy('Göndermeden önce kişisel bilgileri karala.','karala',{mesaj:['bitki','okno','basit','ad'],cevap:'Bitki ışıkla besin yapar.',tip:'Robotun kim olduğunu bilmesi gerekmez.',neden:'Bitkiyi anlatması için numaran gerekmiyor.'}),
 {t:'evet',q:'Bu istek Anka\'ya öğretir mi?',kart:[['mesaj_','Anlamadığım yeri anlat',true],['mesaj_:kizil','Ödevimi baştan yaz',false],['mesaj_','Yazımdaki hatayı göster',true],['mesaj_:kizil','Sınav cevaplarını ver',false],['mesaj_','Bana üç soru sor',true]],tip:'İşi kim yapıyor?',neden:'İşi sen yaparsan sen öğrenirsin.'},
 oy('Ödevin kapağı: Aklındakini robota anlat.','cizdir',{hayal:B3(3,'sari','cicek'),gruplar:{kac:[3,5],renk:['sari','kirmizi'],ne:['sey','cicek']},tip:'Kaç tane, ne renk, ne?',neden:'Açık istek, tam istediğin kapak.'}),
 oy('Ödeve yazmadan önce iki bilgiyi kontrol et.','kontrol',{iddia:['isik','mantar'],tip:'Kitabı aç, oku, sonra damgala.',neden:'Doğrusunu yaz, yanlışını yazma.'}),
 {t:'istem',q:'Yazını kendin yazdın. Bilge\'den kontrol iste.',tip:'Sen yaz, o hatanı göstersin.',neden:'Hatanı görüp kendin düzeltirsin.',cevap:'Güzel olmuş! Bir yere bak: Suyu yaprak değil, kök alır.',
  parca:[{m:'Bitki yazımı oku,',g:1,yok:'Hangi yazıyı okuyayım?'},{m:'hatalarımı göster.',g:1,yok:'Okudum. Şimdi ne yapayım?'},{m:'Baştan sen yaz.',y:'Ben yazarsam sen öğrenemezsin.'},{m:'Okul numaram 1234.',y:'Numaran kişisel bilgidir, bana gerekmez.'}],
  sv:[{parca:[{m:'Bitki yazımı oku,',g:1,yok:'Hangi yazıyı okuyayım?'},{m:'hatalarımı göster.',g:1,yok:'Okudum. Şimdi ne yapayım?'},{m:'Baştan sen yaz.',y:'Ben yazarsam sen öğrenemezsin.'}]},{},{}]},
 {t:'sor',q:'Robotun yazdığı ödeve adını yazmak dürüst mü?',opts:EH,sabit:1,a:1,neden:'O yazı senin emeğin değil. Hem de öğrenmemiş olursun.',tip:'Yazıyı kim yazdı?'},
 oy('Yarın sınav var! En iyi üç yardımı seç.','odev',{boss:true,istekler:['cevap','ornek','yaz','soru','kopya','hata'],hak:3,tip:'Robot yapmasın, sana yaptırsın.',neden:'Üç soru, üç doğru. Emek Anka\'nın!',sv:[{istekler:['cevap','ornek','soru','hata']},{},{}]})]});

kupaYaz('yzk',[
 so('Robot en çok karı okumuş. Ne der?','okur',{cumle:'gok',okudu:['kar','elma','kar','yagmur','kar']},[['elma','Elma'],['kartane_','Kar'],['damla','Yağmur']],1,['git'],'En çok okuduğu kelimeyi seçti.','Hangi satır en uzun?'),
 {t:'sor',q:'Robot "Çok üzüldüm" yazdı. Gerçekten üzüldü mü?',res:'robot',opts:EH,sabit:1,a:1,neden:'Robot hissetmez, kelime yazar.',tip:'Robot insan mı?'},
 oy('Aklındaki resmi robota çizdir.','cizdir',{hayal:B3(5,'mavi','balon'),gruplar:{kac:[5,2],renk:['mavi','sari'],ne:['sey','balon']},tip:'Kaç tane, ne renk, ne?',neden:'Açık istek, doğru resim.'}),
 kn('Robot emin konuşuyor. Doğru mu?','yarasa','Yarasa memelidir. Emin olan da yanılır.','Yarasanın tüyü mü var, kürkü mü?'),
 oy('Kişisel bilgileri karala, sonra gönder.','karala',{mesaj:['telefon','dino','kisa','adres'],cevap:'Dinozorlar çok eskiden yaşadı.',tip:'Seni bulduran bilgiler hangileri?',neden:'Kişisel bilgilerin gizli kaldı.'}),
 {t:'sor',q:'Hangi istek sana öğretir?',opts:['Bana üç soru sor','Ödevimi sen yaz','Cevapları ver'],a:0,neden:'Soruyu sen cevaplarsan sen öğrenirsin.',tip:'İşi sen mi yapıyorsun?'}]);

{const u=U.find(u=>u.id==='yzk');if(u){u.guide=[{h:'Robot nasıl yazar?',p:'Sohbet robotu çok yazı okumuş bir programdır. Cevabı kelime kelime dizer. İnsan değildir, hissetmez.'},{h:'Açık iste',p:'Ne, kaç tane, ne renk, nerede? Ayrıntı yazmazsan robot kafasına göre yapar.'},{h:'Kontrol et',p:'Robot emin konuşup yanılabilir. Kitaba bak ya da bir büyüğüne sor.'},{h:'Güvende kal',p:'Adını, adresini, okulunu, şifreni, fotoğrafını yazma. Rahatsız olursan ekranı kapat, büyüğüne söyle.'}];
 u.gloss=[['Sohbet robotu','Yazdığın mesaja kelime kelime cevap yazan program.'],['İstek','Robota yazdığın mesaj. Açık olursa cevap işine yarar.','"3 sarı balık çiz."'],['Ayrıntı','İsteği açık yapan bilgi: kaç tane, ne renk, nerede.'],['Kaynak','Bilginin geldiği yer: kitap, öğretmen, müze.'],['Kişisel bilgi','Seni bulduran ya da hesabını açan bilgi: ad soyad, adres, okul, telefon, şifre, fotoğraf.']]}}
})();
