/* #BilimKıvılcımı · Yapay Zekâ 1. ünite (u9, Yapay Zekâ Nasıl Öğrenir?): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Robot GERÇEKTEN örneklerden öğrenir: yeni şeyi, kutulardaki en çok benzeyen örneğe bakıp adlandırır (en yakın komşu). Hazır cevap yoktur, hiçbir şey dışarı gitmez.
   ayiran   Çocuk kutulara örnek koyar, robot banttan gelen yenileri ayırır.
            {kutular:['Elma','Limon'], hafiza:['elmaK',['limon','Elma'],...] (ikincisi yanlış etiketli), raf:[eklenebilecek örnekler], hak:kaç örnek eklenir, sinav:[...],
             duzelt:1 (kutudaki örneğe dokununca öteki kutuya geçer), elle:1 (çocuk örneğin kutusunu seçer), adsiz:1 (kutuların adı yok),
             emin:1 (eminliği söyler), sinir:80 (altındaysa Anka'ya sorar), ayar:1 (çocuk sınırı ayarlar), soru:2 (en çok kaç kez sorabilir)}
            tuşlar: t0.. raftaki örnek  h0.. kutudaki örnek  b0.. kutu (elle)  arti eksi (sınır)  git
            eminlik = öteki cevaba uzaklık / (iki uzaklığın toplamı). Örnekler: YZO tablosu (f: robotun gördüğü sayılar).
   yuzemin  Ağzı oynat, robotun eminliği canlı değişsin. {ilkYer:.9, amac:'kararsiz'|'emin', sinir?:80}  tuşlar p0 p25 p50 p75 p100
   RES.yzo:ad örnek resmi · RES.kediler:ayni|cesit · RES.emin:93 */
'use strict';
(function(){
const {I,S2,S3,cl,f1,ton,q,T,yazi,Anka,golge,tepsi,tus,git,etiket}=OC,W2='stroke="#2F2E24" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"',{carpi,damga}=DVR;

/* ================= ÖRNEKLER ================= (100x100, merkez 0,0) */
const elma=(c,k=1)=>`<g transform="translate(0 4) scale(${k})"><path d="M0 -20C-11 -32 -36 -27 -36 0C-36 22 -20 37 -8 35C-3 33 3 33 8 35C20 37 36 22 36 0C36 -27 11 -32 0 -20Z" fill="${c}" ${S3}/><path d="M0 -20C0 -30 3 -37 8 -42" fill="none" ${S3}/><path d="M6 -33C14 -45 26 -43 30 -40C25 -30 14 -28 6 -33Z" fill="${GK.green}" ${S2}/><path d="M-23 -6C-22 -13 -18 -17 -13 -18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></g>`,
 limon=(c,k=1)=>`<g transform="scale(${k})"><path d="M-44 4C-38 0 -36 -7 -30 -14C-16 -28 16 -28 30 -14C36 -7 38 0 44 4C38 8 36 13 30 20C16 34 -16 34 -30 20C-36 13 -38 8 -44 4Z" fill="${c}" ${S3}/><path d="M-20 -8C-13 -15 -6 -17 3 -17" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/><path d="M-10 10h.1M6 4h.1M16 14h.1M-2 20h.1" stroke="${GK.rust}" stroke-width="4" stroke-linecap="round"/></g>`,
 domates=()=>`<ellipse cy="6" rx="38" ry="32" fill="#D93B2B" ${S3}/><path d="M0 -22L-18 -30L-12 -18L-26 -12L-8 -12L0 0L8 -12L26 -12L12 -18L18 -30Z" fill="${GK.green}" ${S2}/><path d="M0 -20V-36" ${S3}/><path d="M-25 2C-24 -4 -21 -7 -17 -9" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`,
 top=(c,k=1)=>`<g transform="scale(${k})"><circle r="35" fill="${c}" ${S3}/><path d="M-35 0C-14 12 14 12 35 0M0 -35C-12 -14 -12 14 0 35" fill="none" ${S2} opacity=".55"/><path d="M-21 -13C-18 -20 -13 -24 -6 -26" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/></g>`,
 koni=(c,k=1)=>`<g transform="scale(${k})"><path d="M-38 36H38V26H24L7 -38H-7L-24 26H-38Z" fill="${c}" ${S3}/><path d="M-16.500 0H16.500L12 -18H-12Z" fill="${GK.cream}" ${S2}/></g>`,
 gece=x=>`<rect x="-47" y="-47" width="94" height="94" rx="14" fill="#232B4A" ${S2}/><path d="M33 -38A13 13 0 1 0 38 -18A10 10 0 0 1 33 -38Z" fill="#FFF3C4"/><g transform="translate(-4 6) scale(.86)" opacity=".85">${x}</g>`,
 yuz=(a,g,c)=>`<circle r="40" fill="${c||karis('#A9C4D6','#F0C93A',a)}" ${S3}/>${g>.5?`<circle cx="-14" cy="-10" r="5" fill="${I}"/><circle cx="14" cy="-10" r="5" fill="${I}"/>`:`<path d="M-21 -9Q-14 -4 -7 -9M7 -9Q14 -4 21 -9" fill="none" ${S3}/>`}<path d="M-19 ${f1(24-a*13)}Q0 ${f1(6+a*32)} 19 ${f1(24-a*13)}" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`,
 karis=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join(''),
 sise=(c,k=1)=>`<g transform="scale(${k})"><path d="M-8 -36H8V-24C8 -17 19 -14 19 -3V38C19 42 16 44 12 44H-12C-16 44 -19 42 -19 38V-3C-19 -14 -8 -17 -8 -24Z" fill="${c}" ${S3}/><rect x="-10" y="-46" width="20" height="11" rx="3" fill="${GK.red}" ${S2}/><rect x="-19" y="8" width="38" height="17" fill="${GK.cream}" ${S2}/><path d="M-11 -5V2" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`,
 kagit=c=>`<path d="M-29 -40H15L31 -24V40H-29Z" fill="${c}" ${S3}/><path d="M15 -40V-24H31" fill="none" ${S2}/><path d="M-17 -14H16M-17 0H19M-17 14H8" fill="none" stroke="${I}" stroke-width="4" opacity=".45" stroke-linecap="round"/>`,
 burusuk=c=>`<path d="M-36 -10L-18 -34L7 -30L27 -36L38 -9L32 18L14 36L-14 32L-34 21Z" fill="${c}" ${S3}/><path d="M-18 -34L-7 -7L-36 -10M-7 -7L14 -12L27 -36M14 -12L38 -9M-7 -7L-14 32M14 -12L11 12L32 18M11 12L-14 32" fill="none" stroke="${I}" stroke-width="3" opacity=".45" stroke-linejoin="round"/>`,
 muz=c=>`<g transform="translate(1 -2) scale(1.600)"><path d="M-3 -22L4 -23C5 -14 5 -8 4 -3C13 -1 21 6 24 16C15 15 8 12 3 7C3 13 1 19 -3 24C-8 18 -9 12 -7 6C-12 11 -18 13 -25 12C-21 3 -14 -3 -5 -4C-6 -10 -5 -16 -3 -22Z" fill="${c}" stroke="${I}" stroke-width="2" stroke-linejoin="round"/><path d="M4 -3L3 7M-5 -4L-7 6" fill="none" stroke="${I}" stroke-width="1.500"/></g>`;
/* ad: [gerçek sınıf, f (robotun gördüğü sayılar), adı, "...ya" hâli, çizim]
   meyve f: kırmızılık, uzunluk · oyuncak f: turunculuk, sivrilik · gece f: şekil, karanlık · yüz f: ağız, göz · atık f: boy, buruşukluk, renk */
const E='Elma',Lm='Limon',Tp='Top',Kn='Koni',M='Mutlu',Uz='Üzgün',P='Plastik',Kg='Kâğıt',O='Organik';
const YZO={
 elmaK:[E,[1,.1],'kırmızı elma','kırmızı elmaya',()=>elma('#C9402F')],elmaKK:[E,[.95,.15],'koyu kırmızı elma','koyu kırmızı elmaya',()=>elma('#A32A22',.94)],elmaB:[E,[1,.05],'büyük kırmızı elma','büyük kırmızı elmaya',()=>elma('#D24A38',1.08)],elmaK2:[E,[.9,.05],'yeni kırmızı elma','yeni kırmızı elmaya',()=>elma('#C2382B',.86)],
 elmaS:[E,[.12,.1],'sarı elma','sarı elmaya',()=>elma('#EBCB55')],elmaY:[E,[.2,.12],'yeşilimsi elma','yeşilimsi elmaya',()=>elma('#C9C850',.94)],
 limon:[Lm,[.05,.85],'limon','limona',()=>limon('#F0C93A')],limonK:[Lm,[.1,.75],'küçük limon','küçük limona',()=>limon('#F4D860',.8)],limon2:[Lm,[.02,.9],'yeni limon','yeni limona',()=>limon('#EFD044',.94)],
 domates:['Domates',[.97,.12],'domates','domatese',domates],
 topT:[Tp,[1,0],'turuncu top','turuncu topa',()=>top('#E08A2E')],topB:[Tp,[.95,.05],'büyük turuncu top','büyük turuncu topa',()=>top('#D97F22',1.14)],topM:[Tp,[.05,0],'mavi top','mavi topa',()=>top('#4E86AC')],topM2:[Tp,[.1,.05],'yeni mavi top','yeni mavi topa',()=>top('#5C93B8',.88)],topT2:[Tp,[.9,0],'yeni turuncu top','yeni turuncu topa',()=>top('#E59A45',.88)],
 koniM:[Kn,[0,.75],'mavi koni','mavi koniye',()=>koni('#4E86AC')],koniR:[Kn,[.15,.75],'mor koni','mor koniye',()=>koni('#8A64AE')],koniT:[Kn,[1,.8],'turuncu koni','turuncu koniye',()=>koni('#E08A2E')],koniT2:[Kn,[.9,.75],'yeni turuncu koni','yeni turuncu koniye',()=>koni('#E59A45',.9)],
 gtop:[Tp,[0,0],'gündüz topu','gündüz topuna',()=>top('#E08A2E')],gkoni:[Kn,[.8,0],'gündüz konisi','gündüz konisine',()=>koni('#E08A2E')],gtop2:[Tp,[.05,.05],'büyük top','büyük topa',()=>top('#D97F22',1.14)],
 ntop:[Tp,[.35,1],'gece topu','gece topuna',()=>gece(top('#6E6A86'))],nkoni:[Kn,[.7,1],'gece konisi','gece konisine',()=>gece(koni('#6E6A86'))],ntop2:[Tp,[.5,.95],'yeni gece topu','yeni gece topuna',()=>gece(top('#5D6484',.9))],nkoni2:[Kn,[.72,.95],'yeni gece konisi','yeni gece konisine',()=>gece(koni('#5D6484',.9))],
 gulen:[M,[1,1],'gülen yüz','gülen yüze',()=>yuz(1,1)],gulenK:[M,[.95,.1],'gözü kapalı gülen yüz','gözü kapalı gülen yüze',()=>yuz(1,0)],gulen2:[M,[.85,.9],'gülümseyen yüz','gülümseyen yüze',()=>yuz(.85,1)],gulenY:[M,[.8,.95],'yeni gülen yüz','yeni gülen yüze',()=>yuz(.8,1)],
 uzgun:[Uz,[0,1],'üzgün yüz','üzgün yüze',()=>yuz(0,1)],uzgunK:[Uz,[.05,.1],'gözü kapalı üzgün yüz','gözü kapalı üzgün yüze',()=>yuz(.05,0)],uzgun2:[Uz,[.2,.9],'biraz üzgün yüz','biraz üzgün yüze',()=>yuz(.2,1)],uzgunY:[Uz,[.08,.95],'yeni üzgün yüz','yeni üzgün yüze',()=>yuz(.1,1)],
 sise:[P,[.9,0,.6],'mavi şişe','mavi şişeye',()=>sise('#8FC1DC')],siseK:[P,[.75,0,.5],'küçük şişe','küçük şişeye',()=>sise('#A9D3B0',.86)],sise2:[P,[.85,.05,.55],'yeni şişe','yeni şişeye',()=>sise('#9CCBE0',.95)],
 kagit:[Kg,[.55,0,0],'düz kâğıt','düz kâğıda',()=>kagit('#FFFFFF')],kagitS:[Kg,[.55,.05,.2],'sarı kâğıt','sarı kâğıda',()=>kagit('#F7EBC0')],kagit2:[Kg,[.6,0,.05],'yeni kâğıt','yeni kâğıda',()=>kagit('#F6F6F0')],
 burusuk:[Kg,[.1,.9,.05],'buruşuk kâğıt','buruşuk kâğıda',()=>burusuk('#FFFFFF')],burusuk2:[Kg,[.15,.8,.15],'yeni buruşuk kâğıt','yeni buruşuk kâğıda',()=>burusuk('#F3EFE2')],
 muz:[O,[.3,.5,.55],'muz kabuğu','muz kabuğuna',()=>muz('#F0C93A')],muz2:[O,[.35,.55,.65],'yeni muz kabuğu','yeni muz kabuğuna',()=>muz('#D9B53A')]};
RES.yzo=v=>YZO[v||'elmaK'][4]();
const kediR=(x,y,z,r)=>`<g transform="translate(${x} ${y}) scale(${z})" style="filter:${r}">${RES.kedi()}</g>`;
RES.kediler=v=>v==='cesit'?kediR(-24,-20,.42,'none')+kediR(22,-22,.54,'grayscale(1) brightness(1.250)')+kediR(-20,26,.52,'grayscale(1) brightness(.55)')+kediR(26,26,.34,'hue-rotate(-18deg) brightness(.75)'):[[-24,-22],[22,-22],[-24,24],[22,24]].map(p=>kediR(p[0],p[1],.42,'none')).join('');
RES.emin=v=>`<rect x="-44" y="-15" width="88" height="30" rx="15" fill="#FFF8EC" ${S3}/><rect x="-39" y="-10" width="${f1(78*(+v||50)/100)}" height="20" rx="10" fill="${v>=80?GK.green:GK.ember}"/>${gt(0,-24,'%'+(v||50),{s:22,c:I})}`;

/* ================= ROBOTUN AKLI ================= */
const uzak=(a,b)=>Math.sqrt(a.reduce((t,x,i)=>t+(x-b[i])**2,0));
/* mem: [{u,k}] → en benzeyen örnek, tahmin, eminlik (0-99) */
const karar=(mem,u)=>{if(!mem.length)return{en:-1,ad:null,emin:0};const D=mem.map(m=>uzak(YZO[m.u][1],YZO[u][1])),en=D.indexOf(Math.min(...D)),ot=D.filter((_,i)=>mem[i].k!==mem[en].k),d2=ot.length?Math.min(...ot):Infinity;return{en,ad:mem[en].k,emin:Math.min(99,isFinite(d2)?Math.round(100*d2/(D[en]+d2)):99)}};
const ilkMem=ex=>(ex.hafiza||[]).map(h=>Array.isArray(h)?{u:h[0],k:h[1],i:-1}:{u:h,k:YZO[h][0],i:-1});
const gecer=(ex,mem,sn)=>{let so=0;const ok=ex.sinav.every(u=>{const r=karar(mem,u);if(sn&&r.emin<sn){so++;return true}return r.ad===YZO[u][0]});return ok&&(ex.soru==null||so<=ex.soru)};
const KW=ex=>{const n=ex.kutular.length,w=n>2?110:164;return ex.kutular.map((_,i)=>({x:180+(i-(n-1)/2)*(w+7),w}))};
/* Kutudaki örneğin yeri */
const yeri=(ex,mem,i)=>{const kx=ex.kutular.indexOf(mem[i].k),B=KW(ex)[kx],L=mem.map((m,j)=>j).filter(j=>mem[j].k===mem[i].k),n=L.length,ar=Math.min(48,(B.w-12)/n);return{x:B.x+(L.indexOf(i)-(n-1)/2)*ar,y:154,k:Math.min(.44,ar/92)}};
const RX=232,DX=168,QX=n=>116-46*n;
const TX2=(ex,i)=>{const n=ex.raf.length,w=Math.min(50,240/n);return 26+w*(i+.5)};
OYN.ayiran={yuk:ex=>ex.raf||ex.duzelt||ex.ayar||ex.t==='oyna'?282:212,kes:()=>212,ip:'Hazır olunca Başlat düğmesine dokun.',
 coz(ex){const mem=ilkMem(ex),K=[];if(ex.duzelt)mem.forEach((m,i)=>{const a=ex.kutular.indexOf(m.k),b=ex.kutular.indexOf(YZO[m.u][0]),n=ex.kutular.length;for(let j=0;j<(b-a+n)%n;j++)K.push('h'+i);m.k=YZO[m.u][0]});
  if(ex.ayar){for(let v=ex.sinir;v<=100;v+=10){if(gecer(ex,mem,v))return K.concat(Array((v-ex.sinir)/10).fill('arti'),['git'])}return[]}
  const R=ex.raf||[],h=ex.hak||R.length;let en=null;for(let m=0;m<1<<R.length;m++){const s=R.map((_,i)=>i).filter(i=>m>>i&1);if(s.length>h||en&&s.length>=en.length)continue;if(gecer(ex,mem.concat(s.map(i=>({u:R[i],k:YZO[R[i]][0]}))),ex.sinir))en=s}
  return en?K.concat(en.flatMap(i=>ex.elle?['t'+i,'b'+ex.kutular.indexOf(YZO[R[i]][0])]:['t'+i]),['git']):[]},
 bas:ex=>({mem:ilkMem(ex),sn:ex.sinir||0,r:null,son:[],t:0,g:0,sec:-1,so:0}),
 bitti:s=>!!s.tm&&s.t>.7,
 parmak(s,ex,m){if(s.mesgul)return null;const K=this.coz(ex),yap=ex.raf?s.mem.filter(x=>x.i>=0).length:0;if(m<1){if(s.den)return null;if(ex.elle)return{x:TX2(ex,0),y:258,x2:KW(ex)[ex.kutular.indexOf(YZO[ex.raf[0]][0])].x,y2:156};if(ex.raf&&!ex.hak)return{x:TX2(ex,0),y:258};if(ex.raf&&ex.hak===ex.raf.length)return{x:TX2(ex,0),y:258};return null}
  if(m<2)return null;const y=ex.duzelt&&s.mem.findIndex(x=>x.k!==YZO[x.u][0]);if(ex.duzelt&&y>=0)return yeri(ex,s.mem,y);if(ex.ayar)return gecer(ex,s.mem,s.sn)?{x:300,y:252}:{x:200,y:252};
  if(ex.raf){const k=K.find(k=>k[0]==='t'&&!s.mem.some(x=>x.i===+k.slice(1)));if(k&&yap<(ex.hak||9))return{x:TX2(ex,+k.slice(1)),y:258};const fz=s.mem.findIndex(x=>x.i>=0&&!K.includes('t'+x.i));if(k&&fz>=0)return yeri(ex,s.mem,fz)}return{x:310,y:256}},
 dokun(s,k,A,ex,B){if(s.mesgul||s.tm)return;s.den=1;s.son=[];s.r=null;const n=s.mem.filter(m=>m.i>=0).length;
  if(k==='git'){if(!s.mem.length&&ex.t==='oyna'){A.de('Kutular boş. Robot hiç örnek görmedi.')}s.mesgul=1;s.so=0;s.r={i:0,f:0,t:0};s.sec=-1;A.ses('click');return}
  if(k==='arti'||k==='eksi'){s.sn=cl(s.sn+(k==='arti'?10:-10),50,100);A.ses('pick');return}
  const i=+k.slice(1);
  if(k[0]==='h'){const m=s.mem[i];if(!m)return;if(m.i>=0){s.mem.splice(i,1);A.ses('whoosh')}else if(ex.duzelt){m.k=ex.kutular[(ex.kutular.indexOf(m.k)+1)%ex.kutular.length];A.ses('pick')}return}
  if(k[0]==='b'){if(s.sec<0)return;s.mem.push({u:ex.raf[s.sec],k:ex.kutular[i],i:s.sec});s.sec=-1;A.ses('pick');return}
  if(s.mem.some(m=>m.i===i))return;if(ex.hak&&n>=ex.hak){A.ses('thud');A.de(`En çok ${ex.hak} örnek seçebilirsin. Kutudakine dokun, geri al.`);return}
  let kt=YZO[ex.raf[i]][0];if(B&&B.y>98&&B.y<214){const b=KW(ex).findIndex(b=>Math.abs(B.x-b.x)<=b.w/2+4);if(b>=0)kt=ex.kutular[b]}else if(ex.elle){s.sec=s.sec===i?-1:i;A.ses('pick');return}
  s.mem.push({u:ex.raf[i],k:kt,i});A.ses('pick')},
 ciz(s,ex){const H=this.yuk(ex),kw=KW(ex),R=s.r,oy=ex.t==='oyna';
  let o=`<rect width="360" height="${H}" fill="#E6EFE9"/><path d="M0 20H360" stroke="#CFE0D6" stroke-width="6"/><rect y="98" width="360" height="${H-98}" fill="#CFE0D6"/>`;
  /* bant */
  o+=`<rect x="-6" y="88" width="210" height="16" rx="8" fill="#5B5A50" ${S3}/><g data-a="bn"></g>`;
  o+=`<path data-a="isin" d="" fill="#FFE58A" opacity="0"/><g transform="translate(0 4)"><g data-a="bot">${yzBot(RX,66,1.050,{sad:s.son.some(x=>!x.ok)&&!s.tm})}</g></g><g data-a="ank">${Anka(322,102,64,s.tm?'cheer':R&&R.sor?'wave':s.son.some(x=>!x.ok)?'sad':'happy')}</g>`;
  /* kutular */
  kw.forEach((b,j)=>{const c=['#D9822B','#4E86AC','#6E9A46'][j],x=b.x-b.w/2,el=ex.elle&&s.sec>=0;o+=`<g ${el?`data-k="b${j}" aria-label="${ex.kutular[j]} kutusu"`:''}><rect x="${f1(x)}" y="108" width="${b.w}" height="98" rx="12" fill="#FFF8EC" ${S3}/><path d="M${f1(x)} 130V120Q${f1(x)} 108 ${f1(x+12)} 108H${f1(x+b.w-12)}Q${f1(x+b.w)} 108 ${f1(x+b.w)} 120V130Z" fill="${ex.adsiz?'#B9B09A':c}" ${S3}/>${yazi(b.x,125,ex.adsiz?'?':ex.kutular[j],{s:16,c:'#fff'})}${el?`<rect class="ia-nab" x="${f1(x+6)}" y="136" width="${b.w-12}" height="64" rx="10" fill="none" stroke="${GK.ember}" stroke-width="4" stroke-dasharray="9 6"/>`:''}</g>`});
  s.mem.forEach((m,i)=>{const p=yeri(ex,s.mem,i),d=oy&&!s.mesgul&&(ex.duzelt||m.i>=0)&&s.sec<0;o+=`<g ${d?`data-k="h${i}" aria-label="${YZO[m.u][2]}, ${ex.kutular.indexOf(m.k)+1}. kutuda"`:'pointer-events="none"'}><circle cx="${f1(p.x)}" cy="${p.y}" r="23" fill="transparent"/><circle data-a="h${i}" cx="${f1(p.x)}" cy="${p.y}" r="24" fill="#FFE58A" stroke="${GK.ember}" stroke-width="4" opacity="0"/><g transform="translate(${f1(p.x)} ${p.y}) scale(${p.k.toFixed(3)})">${YZO[m.u][4]()}</g></g>`});
  /* robotun ayırdıkları */
  kw.forEach((b,j)=>{const L=s.son.filter(x=>x.k===ex.kutular[j]);L.forEach((x,i)=>{const xx=b.x+(i-(L.length-1)/2)*42;o+=`<g transform="translate(${f1(xx-7)} 191) scale(.25)">${YZO[x.u][4]()}</g>${ex.adsiz?'':x.ok?`<path d="M${f1(xx+8)} 191l4 5 8 -10" fill="none" stroke="${GK.green}" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>`:`<path d="M${f1(xx+8)} 186l10 10m0 -10l-10 10" stroke="${GK.red}" stroke-width="4.500" stroke-linecap="round"/>`}`})});
  const sr=s.son.filter(x=>x.k==='?');sr.forEach((x,i)=>{o+=`<g transform="translate(${f1(342-i*28)} 22) scale(.26)">${YZO[x.u][4]()}</g>`});
  o+=`<path data-a="cizgi" d="" fill="none" stroke="${GK.ember}" stroke-width="4" stroke-dasharray="7 6" stroke-linecap="round"/><g data-a="sira" pointer-events="none">${ex.sinav.map((u,i)=>`<g data-a="q${i}"><g transform="scale(.52)">${YZO[u][4]()}</g></g>`).join('')}</g><g data-a="balon" pointer-events="none"></g>`;
  if(!oy)return o;
  if(ex.ayar)return o+tepsi(214,66)+tus('eksi',48,247,48,44,'−',{s:26,ad:'Sınırı azalt',kapali:s.sn<=50||!!s.mesgul})+yazi(116,236,'Sınır',{s:15})+yazi(116,262,'%'+s.sn,{s:24})+tus('arti',184,247,48,44,'+',{s:26,ad:'Sınırı artır',kapali:s.sn>=100||!!s.mesgul})+git(286,247,'Başlat',{w:106,kapali:!!s.mesgul});
  o+=tepsi(214,66);const n=s.mem.filter(m=>m.i>=0).length;
  if(ex.raf)o+=ex.raf.map((u,i)=>{const x=TX2(ex,i),v=s.mem.some(m=>m.i===i),w=Math.min(50,240/ex.raf.length);return `<g ${v||s.mesgul?'pointer-events="none"':`data-k="t${i}" data-d`} aria-label="${YZO[u][2]}" opacity="${v?.18:ex.hak&&n>=ex.hak?.5:1}"><rect x="${f1(x-w/2)}" y="216" width="${f1(w)}" height="60" fill="transparent"/>${s.sec===i?`<rect x="${f1(x-23)}" y="224" width="46" height="46" rx="10" fill="#FFE58A" stroke="${GK.ember}" stroke-width="3.500"/>`:''}<g transform="translate(${f1(x)} ${ex.hak?254:247}) scale(.46)">${YZO[u][4]()}</g></g>`}).join('')+(ex.hak?yazi(144,230,`Seçtiğin örnek: ${n} / ${ex.hak}`,{s:13}):'');
  else o+=yazi(136,252,ex.duzelt?'Yanlış kutudakine dokun':'Robot hazır',{s:15});
  return o+git(307,247,'Başlat',{w:76,s:15,kapali:!!s.mesgul,nab:!!(ex.raf&&n&&n===ex.hak&&!s.mesgul)})},
 hareket(svg,s,dt,A,ex){s.t+=dt;s.g+=dt;const R=s.r,B=q(svg,'balon');s.bk=(s.bk||0)+(R&&R.f===0?dt*70:0);
  const N=q(svg,'bn');if(N)N.innerHTML=Array.from({length:9},(_,i)=>`<circle cx="${f1(((i*24+s.bk)%212)-4)}" cy="96" r="3.500" fill="#B9B09A"/>`).join('');
  ex.sinav.forEach((u,i)=>{const g=q(svg,'q'+i);if(!g)return;let x,y=62,op=1,sc=1;const cur=R?R.i:0;
   if(s.son.length>i&&(!R||i<cur||R.f===9)||s.tm)op=0;
   if(!R||i>cur)x=QX(i-cur)-(R&&R.f===0?0:0);
   if(R&&i===cur){const h=cl(R.t/.45,0,1);if(R.f===0)x=QX(0)+(DX-QX(0))*h;else if(R.f<3)x=DX;else if(R.f===3){const v=cl(R.t/.5,0,1),b=R.sor?{x:322,y:60}:R.d.ad?{x:KW(ex)[ex.kutular.indexOf(R.d.ad)].x,y:170}:{x:DX,y:66};x=DX+(b.x-DX)*v;y=62+(b.y-62)*v-Math.sin(v*Math.PI)*34;sc=1-.45*v;op=v>=1?0:1}}
   if(R&&R.f===0&&i>cur){const h=cl(R.t/.45,0,1);x=QX(i-cur)}
   g.setAttribute('opacity',op);T(g,`translate(${f1(x==null?QX(i):x)} ${f1(y)}) scale(${f1(sc)})`)});
  const is=q(svg,'isin'),cz=q(svg,'cizgi');let bk='';s.mem.forEach((_,i)=>{const h=q(svg,'h'+i);if(h)h.setAttribute('opacity',R&&R.d&&R.d.en===i&&R.f>=1?(.55+.35*Math.sin(s.g*9)).toFixed(2):0)});
  if(R&&(R.f===1||R.f===2)){if(is){is.setAttribute('d',`M${RX-14} 56L${DX-22} 44V88Z`);is.setAttribute('opacity','.6')}if(cz&&R.d&&R.d.en>=0){const p=yeri(ex,s.mem,R.d.en),v=cl(R.t/.45+(R.f-1),0,1);cz.setAttribute('d',`M${DX} 88L${f1(DX+(p.x-DX)*v)} ${f1(88+(p.y-20-88)*v)}`)}}else{if(is)is.setAttribute('opacity',0);if(cz)cz.setAttribute('d','')}
  const D=R&&R.f>=2?R.d:s.soz;if(D){const t=!D.ad?'Bilmiyorum':D.sor?`${D.ad} mi? %${D.emin}. Sen söyle!`:ex.adsiz?'Buna benziyor. Adı ne?':ex.emin||ex.sinir?`${D.ad}! %${D.emin} eminim`:D.ad+'!';const w=[...t].length*8.200+24,x=cl(200-w,6,200);bk=`<path d="M${f1(x+w-24)} 34L${RX-8} 42L${f1(x+w-10)} 28Z" fill="#fff" ${S3}/><rect x="${f1(x)}" y="6" width="${f1(w)}" height="32" rx="14" fill="#fff" ${S3}/><path d="M${f1(x+w-22)} 34L${f1(x+w-12)} 30" stroke="#fff" stroke-width="6"/>${yazi(x+w/2,28,t,{s:15.5})}`}
  if(B&&B._k!==bk){B._k=bk;B.innerHTML=bk}
  T(q(svg,'bot'),R&&R.f<3?`translate(0 ${f1(Math.sin(s.g*9)*1.500)})`:'');
  if(!R)return;R.t+=dt;const ileri=()=>{R.f++;R.t=0},u=ex.sinav[R.i];
  if(R.f===0&&R.t>.45){R.d=karar(s.mem,u);R.sor=!!(s.sn&&R.d.ad&&R.d.emin<s.sn);R.d.sor=R.sor;s.soz=null;ileri();A.ses('tick')}
  else if(R.f===1&&R.t>.75){ileri();A.ses(R.d.ad&&!R.sor?'pick':'thud');if(R.sor)A.yenile()}
  else if(R.f===2&&R.t>(R.sor?1:.7)){s.soz=R.d;ileri();A.ses('whoosh')}
  else if(R.f===3&&R.t>.52){const ok=R.sor||R.d.ad===YZO[u][0];if(R.sor)s.so++;s.son.push({u,k:R.sor?'?':R.d.ad,ok,en:R.d.en});if(!R.sor)A.ses(ok?'coin':'thud');
   if(R.i<ex.sinav.length-1){R.i++;R.f=0;R.t=0;R.d=null;R.sor=0;A.yenile();return}
   R.f=9;R.t=0;A.yenile();return}
  else if(R.f===9&&R.t>.6){s.r=null;s.t=0;s.mesgul=0;const y=s.son.find(x=>!x.ok),cok=ex.soru!=null&&s.so>ex.soru;
   if(y||cok){A.yanlis(!y?`${s.so} kez sordu. En çok ${ex.soru} kez sorsun.`:!y.k?'Robot hiç örnek görmedi. Kutulara örnek koy.':`${YZO[y.u][3].charAt(0).toLocaleUpperCase('tr')+YZO[y.u][3].slice(1)} "${y.k}" dedi. ${s.mem[y.en].k!==YZO[s.mem[y.en].u][0]?`Çünkü ${YZO[s.mem[y.en].u][2]}, ${y.k} kutusunda.`:`En çok ${YZO[s.mem[y.en].u][2]} örneğine benzetti.`}`)}else s.tm=1;A.yenile()}}};
/* yer:[...] soruları için kutudaki örneklerin yeri */
const yerler=(ex,L)=>{const m=ilkMem(ex);return L.map(i=>{const p=yeri(ex,m,i);return[p.x,p.y,YZO[m[i].u][2],22]})};
window.YZK9={YZO,karar,ilkMem,gecer,yerler};

/* ================= YÜZ VE EMİNLİK ================= */
const YE=[[0,Uz],[.15,Uz],[.85,M],[1,M]],TXX=a=>44+a*272;
const yEmin=a=>{const D=YE.map(e=>Math.abs(e[0]-a)),en=D.indexOf(Math.min(...D)),k=YE[en][1],d2=Math.min(...D.filter((_,i)=>YE[i][1]!==k));return{en,ad:k,emin:Math.min(99,Math.round(100*d2/(D[en]+d2)))}};
OYN.yuzemin={H:262,kes:()=>262,ip:'Turuncu düğmeyi sağa sola kaydır.',
 coz:ex=>[ex.amac==='emin'?'p100':'p50'],bas:ex=>({a:ex.ilkYer??.9,h:null,t:0,g:0}),
 bitti:(s,ex)=>{if(!s.den||s.cek||s.h!=null)return false;const e=yEmin(s.a);return s.t>.9&&(ex.amac==='emin'?e.ad===M&&e.emin>=90:e.emin<60)},
 parmak:(s,ex,m)=>s.den&&m<2?null:{x:TXX(s.a),y:214,x2:TXX(ex.amac==='emin'?1:.5),y2:214},
 cekBas(s){s.x0=s.a;s.den=1;s.cek=1;s.h=null;return s.a},cek(s,k,dx){if(k!=='kol')return;s.a=cl(s.x0+dx/272,0,1);s.t=0},birak(s,k,A){s.cek=0;s.t=0;A.ses('pick')},iptal(s,k,A,ex,b){s.cek=0;if(b!=null)s.a=b},
 dokun(s,k,A){if(k[0]!=='p')return;s.den=1;s.cek=0;s.h=+k.slice(1)/100;s.t=0;s.mesgul=1;A.ses('whoosh')},
 ciz(s,ex){return `<rect width="360" height="262" fill="#E6EFE9"/><rect y="182" width="360" height="80" fill="#CFE0D6"/><path d="M0 182H360" stroke="${I}" stroke-width="3"/>${golge(94,178,52)}<g data-a="yz" transform="translate(94 116) scale(1.420)"></g>${golge(272,178,34)}${yzBot(272,146,1.250)}<g data-a="bl"></g><path d="M44 214H316" stroke="${I}" stroke-width="12" stroke-linecap="round"/><path d="M44 214H316" stroke="#F3E6C6" stroke-width="7" stroke-linecap="round"/>`+
  [0,25,50,75,100].map(p=>`<g data-k="p${p}" aria-label="Ağız ${p}"><rect x="${TXX(p/100)-30}" y="190" width="60" height="48" fill="transparent"/><circle cx="${TXX(p/100)}" cy="214" r="4" fill="${I}" opacity=".5"/></g>`).join('')+
  YE.map((e,i)=>`<circle data-a="e${i}" cx="${TXX(e[0])}" cy="243" r="17" fill="#FFE58A" stroke="${GK.ember}" stroke-width="3.500" opacity="0"/><g transform="translate(${TXX(e[0])} 243) scale(.3)">${yuz(e[0],1)}</g>`).join('')+yazi(180,248,'gördüğü örnekler',{s:13})+
  `<g data-k="kol" data-c aria-label="Ağzı oynat"><g data-a="kl"><circle r="26" fill="transparent"/><circle r="16" fill="${GK.ember}" ${S3}/><path d="M-5 -5L-10 0L-5 5M5 -5L10 0L5 5" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></g></g>`},
 hareket(svg,s,dt,A,ex){s.t+=dt;s.g+=dt;if(s.h!=null){const d=s.h-s.a,m=dt*.75;if(Math.abs(d)<=m){s.a=s.h;s.h=null;s.mesgul=0;s.t=0}else s.a+=Math.sign(d)*m}
  const e=yEmin(s.a),c=e.emin>=80?GK.green:e.emin>=60?GK.ember:GK.red,sor=ex.sinir&&e.emin<ex.sinir,y=q(svg,'yz');if(y)y.innerHTML=yuz(s.a,1);T(q(svg,'kl'),`translate(${f1(TXX(s.a))} 214)`);YE.forEach((_,i)=>{const n=q(svg,'e'+i);if(n)n.setAttribute('opacity',i===e.en?.9:0)});
  const b=q(svg,'bl');if(b)b.innerHTML=`<path d="M262 76L272 92L284 76Z" fill="#fff" ${S3}/><rect x="174" y="8" width="180" height="70" rx="16" fill="#fff" ${S3}/><path d="M264 77H282" stroke="#fff" stroke-width="5"/>${yazi(264,33,sor?'Sen söyle!':e.emin<60?(e.ad===M?'Mutlu mu?':'Üzgün mü?'):e.ad+'!',{s:19})}<rect x="188" y="46" width="100" height="19" rx="9.500" fill="#EDE6D2" ${S2}/><rect x="190" y="48" width="${f1(96*e.emin/100)}" height="15" rx="7.500" fill="${c}"/>${ex.sinir?`<path d="M${188+ex.sinir} 41V70" stroke="${I}" stroke-width="4" stroke-linecap="round"/>`:''}${yazi(319,62,'%'+e.emin,{s:18})}`}};

/* ================= DERSLER ================= */
const EL=[E,Lm],TK=[Tp,Kn],YU=[M,Uz],AT=[P,Kg,O];
const oy=(q,kutular,o)=>Object.assign({t:'oyna',q,sahne:'ayiran',kutular},o);
const so=(q,kutular,o,opts,a,neden,tip,x)=>Object.assign({t:'sor',q,sahne:'ayiran',kutular,opts,sabit:1,a,oynat:['git'],neden,tip,sure:2700},o,x);
const RE=[['yzo:elmaK','Elma'],['yzo:limon','Limon']],RT=[['yzo:topM','Top'],['yzo:koniM','Koni']];
const isaret=(q,kutular,hafiza,L,a,sinav,neden,tip,x)=>Object.assign({t:'sor',q,sahne:'ayiran',kutular,hafiza,sinav,yer:yerler({kutular,hafiza},L),a,oynat:['git'],neden,tip,sure:2700},x);

dersYaz('u9l1',{v:2,title:'Makine nasıl öğrenir?',is:'Robota meyveleri öğretelim!',ogren:[['yzo:elmaK','Örnek gösteririz'],['yzo:limon','Adını söyleriz'],['robot','En çok benzeyeni bulur']],ex:[
 oy('Robota elma ve limon göster. Sonra başlat.',EL,{raf:['elmaK','limon'],hak:2,sinav:['elmaK2','limon2'],tip:'İki meyveye de dokun, sonra Başlat.',neden:'Robot yeni meyveleri örneklere benzetti, doğru ayırdı.'}),
 {t:'kelime',ad:'Örnek',p:'Robota gösterdiğimiz şeydir. Robot yeni meyveyi örneklere benzetir.',sahne:'ayiran',kutular:EL,hafiza:['elmaK','limon'],sinav:['limon2'],oynat:['git'],sure:3000},
 so('Robot hiç örnek görmedi. Elma gelince ne der?',EL,{sinav:['elmaK2']},['Elma','Limon','Bilmiyorum'],2,'Örnek yoksa bilgi de yok.','Kutular bomboş.'),
 so('Robot yalnız elma gördü. Limona ne der?',EL,{hafiza:['elmaK'],sinav:['limon2']},RE,0,'Bildiği tek ad elma. Limona da elma dedi.','Limon adını hiç duydu mu?'),
 oy('Bu robotun bir eksiği var. Doğru örneği göster.',EL,{hafiza:['elmaK'],raf:['elmaKK','limon'],hak:1,sinav:['limon2','elmaK2'],tip:'Hangi kutu boş kalmış?',neden:'Limonu da gördü, artık ikisini ayırıyor.'}),
 {t:'kelime',ad:'Etiket',p:'Örneğin adıdır. Robot adı bizden öğrenir.',sahne:'ayiran',kutular:TK,hafiza:['topT','koniM'],sinav:['topT2'],oynat:['git'],sure:3000},
 isaret('Yeni elma geldi. Robot onu hangisine benzetir?',EL,['elmaK','limon','limonK'],[0,1,2],0,['elmaK2'],'Rengi ve şekli en çok ona benziyor.','Rengine ve şekline bak.'),
 oy('Şimdi oyuncakları öğret: top ve koni.',TK,{raf:['topT','koniM','topB'],hak:2,sinav:['topT2','koniR'],tip:'Her kutuya bir örnek düşsün.',neden:'Aynı robot, yeni örneklerle yeni bir iş öğrendi.'}),
 {t:'kelime',ad:'Yapay zekâ',p:'Görme ve tanıma gibi işleri yapan programlardır. Çoğu örneklerden öğrenir.',res:['robot']},
 {t:'evet',q:'Bunu öğretmek için örnek gerekir mi?',kart:[['kedi','Fotoğraftaki kediyi bulmak',true],['dsaat','Saat 8\'de zil çalmak',false],['yuz_','Yüzün mutlu olduğunu anlamak',true],['hesap','İki sayıyı toplamak',false]],tip:'Tek cümleyle anlatabiliyorsan kural yeter.',neden:'Kediyi tek cümleyle anlatmak zordur, örnek gerekir.'},
 oy('Üç meyveyi de bilsin. Örnekleri sen seç.',EL,{boss:true,raf:['elmaK','limon','elmaS','limonK','elmaKK'],hak:3,sinav:['elmaK2','elmaY','limon2'],tip:'Bantta sarımsı bir elma da var. Ona benzeyen örnek göster.',neden:'Farklı renkte elmalar gördü, hepsini tanıdı.',sv:[{hak:4},{hak:3},{hak:2}]})]});
RES.yuz_=()=>yuz(1,1);

dersYaz('u9l2',{v:2,title:'İyi örnek seç',is:'Robot neden yanılıyor?',ogren:[['yzo:elmaS','Farklı renkler'],['yzo:koniT','Farklı şekiller'],['yzo:limon2','Yeniyle sına']],ex:[
 oy('Yeşilimsi elma gelecek. Robota hangi örnek lazım?',EL,{hafiza:['elmaK','limon'],raf:['elmaKK','elmaS'],hak:1,sinav:['elmaY','limon2'],tip:'Yeni elmanın rengine en yakın örneği seç.',neden:'Açık renkli elma gördü, artık ona limon demiyor.'}),
 so('Mavi top geldi. Robot ne der?',TK,{hafiza:['topT','koniM'],sinav:['topM2']},RT,1,'Gördüğü tek mavi şey koniydi. Rengine aldandı.','Kutularda mavi ne var?'),
 {t:'kelime',ad:'Çeşitli örnek',p:'Farklı renk, boy ve şekil göster. Robot asıl farkı yakalar.',sahne:'ayiran',kutular:TK,hafiza:['topT','topM','koniM','koniT'],sinav:['topM2'],oynat:['git'],sure:3000},
 oy('Robot renge aldanıyor. İki örnekle düzelt.',TK,{hafiza:['topT','koniM'],raf:['topB','topM','koniR','koniT'],hak:2,sinav:['topM2','koniT2','topT2'],tip:'Mavi top ve turuncu koni hiç görmedi.',neden:'Her renkten gördü. Renk artık onu şaşırtmıyor.'}),
 so('Robot üç kırmızı elma gördü. Sarı elmaya ne der?',EL,{hafiza:['elmaK','elmaKK','elmaB','limon'],sinav:['elmaS']},RE,1,'Çok örnek yetmedi. Hepsi birbirine benziyordu.','Sarı elma hangi örneğin rengine yakın?'),
 {t:'sor',q:'Kedi tanıyan robota hangi örnekler iyi?',opts:[['kediler:ayni','Hep aynı kedi'],['kediler:cesit','Farklı kediler']],a:1,neden:'Farklı renk ve boyda kedi gören robot hepsini tanır.',tip:'Dışarıda her renkten kedi var.'},
 oy('Gündüz öğrendi, gece yanılıyor. İki örnek ekle.',TK,{hafiza:['gtop','gkoni'],raf:['gtop2','ntop','nkoni','koniM'],hak:2,sinav:['ntop2','nkoni2','gtop2'],tip:'Gece çekilmiş örnekleri göster.',neden:'Gece örnekleri de gördü, karanlıkta şaşırmadı.'}),
 so('Kutudaki elmanın aynısını soralım. Robot bilir mi?',EL,{hafiza:['elmaK','limon'],sinav:['elmaK']},[['evet','Bilir'],['hayir','Bilemez']],0,'Bildi ama bu elmayı zaten görmüştü.','Bu elma kutuda duruyor.'),
 {t:'kelime',ad:'Sınama',p:'Robotu görmediği şeylerle deneriz. Öğrendi mi, ezberledi mi anlarız.',sahne:'ayiran',kutular:EL,hafiza:['elmaK','limon'],sinav:['elmaY'],oynat:['git'],sure:3000},
 {t:'sor',q:'Robotu sınayacağız. Ona hangi resimleri göstermeliyiz?',opts:['Yeni resimler','Eski örnekler'],a:0,neden:'Eskileri ezberlemiş olabilir. Yeniler gerçeği gösterir.',tip:'Sınavda aynı soruyu çözmek öğrendiğini gösterir mi?'},
 oy('Az örnekle çok şey öğret. En iyilerini seç.',TK,{boss:true,raf:['topT','koniM','topM','koniT','topB'],hak:3,sinav:['topM2','koniT2','topT2'],tip:'Robot renge değil şekle baksın. Aynı renkte top ve koni göster.',neden:'Doğru seçilmiş az örnek işini gördü.',sv:[{hak:4},{hak:3},{hak:2}]})]});

const YANLIS=['elmaK',['limon',E],'limonK'];
dersYaz('u9l3',{v:2,title:'Yanlış etiketi bul',is:'Biri robotu şaşırtmış!',ogren:[['yzo:limon','Etiket doğru olmalı'],['robot','Robot bize inanır'],['yzo:gulen','Önce örneklere bak']],ex:[
 oy('Bir örnek yanlış kutuda. Dokun, öteki kutuya geçsin.',EL,{hafiza:YANLIS,duzelt:1,sinav:['limon2','elmaK2'],tip:'Elma kutusunda bir limon var.',neden:'Etiket düzeldi, robot da düzeldi.'}),
 so('Limonu Elma kutusuna koyduk. Yeni limona ne der?',EL,{hafiza:YANLIS,sinav:['limon2']},RE,0,'Robot bize inandı. Ona "Elma" diye öğretmiştik.','Yeni limon en çok hangi örneğe benziyor?'),
 {t:'kelime',ad:'Yanlış etiket',p:'Örneğin adı yanlışsa robot da yanlış öğrenir. Bunu kendi fark edemez.',sahne:'ayiran',kutular:EL,hafiza:YANLIS,sinav:['limon2'],oynat:['git'],sure:3000},
 isaret('Hangi örnek yanlış kutuda?',TK,['topT','koniM','topM2'].map((u,i)=>i===2?['topM',Kn]:u).concat(['koniT']),[0,1,2,3],2,['topM2'],'Mavi top, Koni kutusundaymış. Robot yeni topa da koni dedi.','Kutunun adına, sonra içindekilere bak.'),
 oy('Yüzleri karıştırmışlar. Yanlış yüzü bul, yerine geçir.',YU,{hafiza:['gulen','gulenK','uzgun',['gulen2',Uz],'uzgunK'],duzelt:1,sinav:['gulenY','uzgunY'],tip:'Üzgün kutusunda gülümseyen biri var.',neden:'Artık gülen yüzleri doğru tanıyor.'}),
 so('Etiketi düzelttik. Gülümseyen yüz gelince ne der?',YU,{hafiza:['gulen','gulen2','uzgun','uzgun2'],sinav:['gulenY']},[['yzo:gulen','Mutlu'],['yzo:uzgun','Üzgün']],0,'En çok benzeyen örnekler doğru kutuda.','Bu kez bütün yüzler yerinde mi?'),
 oy('Bu kez etiketleri sen ver. Her yüzü kutusuna koy.',YU,{raf:['gulenK','uzgun','gulen2','uzgunK'],elle:1,hak:4,sinav:['gulenY','uzgunY'],tip:'Önce yüze, sonra kutuya dokun.',neden:'Senin verdiğin adlarla öğrendi.'}),
 so('Kutuların adını sildik. Robot limona ne der?',EL,{hafiza:['elmaK','limon'],adsiz:1,sinav:['limon2']},['Limon','Adını bilemez'],1,'Benzeteni buldu ama adını kimse öğretmedi.','Limon adını nereden öğrenecek?'),
 {t:'evet',q:'Bu etiket doğru mu?',kart:[['yzo:limon','Meyve',true],['bisiklet','Yiyecek',false],['kedi','Hayvan',true],['yzo:topM','Kuş',false],['araba','Taşıt',true]],tip:'Resme bak, altındaki adı oku.',neden:'Yanlış etiket robota yanlış şey öğretir.'},
 {t:'sor',q:'Robot sık sık yanılıyor. Önce neye bakarız?',opts:['Örneklere ve etiketlere','Robotun boyasına','Ekranın parlaklığına'],a:0,neden:'Robot ne gördüyse onu öğrenir.',tip:'Robot bildiklerini nereden aldı?'},
 oy('Yanlış etiketi düzelt, eksik örneği ekle.',EL,{boss:true,hafiza:YANLIS,duzelt:1,raf:['elmaKK','elmaS'],hak:1,sinav:['limon2','elmaY','elmaK2'],tip:'Önce kutulara bak. Sonra yeşilimsi elmaya benzeyeni ekle.',neden:'Etiketler doğru, örnekler çeşitli. Hepsini bildi.',sv:[{raf:'',hak:'',sinav:['limon2','elmaK2']},{},{hafiza:['elmaK',['limon',E],['elmaKK',Lm],'limonK'],raf:['elmaB','elmaS']}]})]});

const ye=(q,o,opts,a,oynat,neden,tip)=>Object.assign({t:'sor',q,sahne:'yuzemin',opts,sabit:1,a,oynat,neden,tip,sure:2000},o);
dersYaz('u9l4',{v:2,title:'Emin mi, değil mi?',is:'Robot ne kadar emin?',ogren:[['emin:95','Çok emin'],['emin:52','Kararsız'],['anka','Emin değilse sorar']],ex:[
 {t:'oyna',q:'Ağzı kaydır. Robot ne zaman kararsız kalıyor?',sahne:'yuzemin',ilkYer:.95,amac:'kararsiz',tip:'Ağzı ne gülen ne üzgün yap.',neden:'Yüz iki örneğe de eşit benzeyince robot kararsız kaldı.'},
 {t:'kelime',ad:'Eminlik',p:'Robotun tahminine güvenidir. Yüzde 50 kararsız, yüzde 95 çok emin demektir.',sahne:'yuzemin',ilkYer:.5,oynat:['p100','p50'],ara:1800,sure:900},
 ye('Yüz kocaman gülecek. Eminlik ne olur?',{ilkYer:.55},['Artar','Azalır'],0,['p100'],'Yüz, gülen örneğe iyice benzedi.','Yüz hangi örneğe yaklaşacak?'),
 ye('Gülen yüz düzleşiyor. Eminlik ne olur?',{ilkYer:1},['Artar','Azalır'],1,['p50'],'Ortada iki örneğe de uzak kaldı. Eminlik düştü.','Düz ağız kime benziyor?'),
 {t:'oyna',q:'Robot en az yüzde 90 emin olsun: Mutlu!',sahne:'yuzemin',ilkYer:.4,amac:'emin',tip:'Ağzı gülen örneklere yaklaştır.',neden:'Örneğe çok benzeyince robot çok emin oldu.'},
 so('Robot domatesi hiç görmedi. Ona ne der?',EL,{hafiza:['elmaK','limon'],sinav:['domates'],emin:1},['Elma, çok eminim','Bilmiyorum'],0,'Çok emindi ama yanıldı. Emin olmak haklı olmak değildir.','Domates kırmızı ve yuvarlak.'),
 {t:'kelime',ad:'Sınır',p:'Eminlik sınırın altındaysa robot kendi karar vermez, bir insana sorar.',sahne:'ayiran',kutular:TK,hafiza:['topT','koniM'],sinav:['topM2'],emin:1,sinir:80,oynat:['git'],sure:3400},
 so('Sınır yüzde 80. Mavi topta emin değil. Ne yapar?',TK,{hafiza:['topT','koniM'],sinav:['topM2'],emin:1,sinir:80},['Kutuya atar','Anka\'ya sorar'],1,'Eminlik 80\'in altında kaldı. Anka\'ya sordu.','Emin değilse kime danışır?',{sure:3300}),
 so('Sınır yine 80. Turuncu top geldi. Ne yapar?',TK,{hafiza:['topT','koniM'],sinav:['topT2'],emin:1,sinir:80},['Kutuya atar','Anka\'ya sorar'],0,'Örneğe çok benziyor. Eminlik 80\'i geçti.','Kutudaki turuncu topa bak.',{sure:3300}),
 oy('Hiç yanılmasın, en çok 2 kez sorsun. Sınırı ayarla.',TK,{hafiza:['topT','koniM'],sinav:['topT2','topM2','koniR','koniT2'],emin:1,sinir:50,ayar:1,soru:2,tip:'Sınır düşükse yanılır, çok yüksekse hep sorar.',neden:'Bildiğini kendi yaptı, bilmediğini sordu.'}),
 {t:'evet',q:'Yapay zekâ söyledi. Bir büyüğe de sormalı mı?',kart:[['mantar_','Bu mantar yenir mi?',true],['fonograf_','Hangi şarkıyı çalsam?',false],['termometre','Hangi ilacı içeyim?',true],['kitap','Hangi masalı okusam?',false]],tip:'Yanılırsa biri zarar görür mü?',neden:'Sağlık ve güvenlikte hep bir büyüğe sorulur.'},
 oy('İki örnek ekle. Robot sormadan bilsin.',TK,{boss:true,hafiza:['topT','koniM'],raf:['topB','topM','koniR','koniT'],hak:2,sinav:['topM2','koniT2','topT2','koniR'],emin:1,sinir:80,soru:0,tip:'Hangi renkte top ve koni görmemiş?',neden:'Doğru örnekler eminliği artırdı.',sv:[{sinav:['topM2','koniT2']},{},{sinav:['topM2','topT2','koniT2','koniR']}]})]});
RES.mantar_=()=>`<path d="M-12 0Q-16 28 -20 38H20Q16 28 12 0Z" fill="#FFF3DC" ${S3}/><path d="M-42 4Q-40 -38 0 -38Q40 -38 42 4Q0 14 -42 4Z" fill="#C9402F" ${S3}/><circle cx="-18" cy="-14" r="7" fill="#fff"/><circle cx="8" cy="-24" r="6" fill="#fff"/><circle cx="24" cy="-6" r="6" fill="#fff"/>`;
RES.fonograf_=()=>`<path d="M-14 26V-28L28 -38V16" fill="none" stroke="${I}" stroke-width="8" stroke-linejoin="round"/><path d="M-14 -14L28 -24" stroke="${I}" stroke-width="8"/><ellipse cx="-24" cy="27" rx="14" ry="11" fill="${GK.blue}" ${S3}/><ellipse cx="18" cy="17" rx="14" ry="11" fill="${GK.blue}" ${S3}/>`;

dersYaz('u9l5',{v:2,title:'Görev: Ayıran robot',gorev:{h:'Geri dönüşüm günü',p:'Bahçede atıklar birbirine karışmış. Ayıran robot hiçbirini tanımıyor. Ona sen öğreteceksin.',son:'Her atık kendi kutusunda. Robot da artık işini biliyor.'},is:'Robota atıkları öğret!',ogren:[['yzo:sise','Örnek seç'],['yzo:burusuk','Çeşit ekle'],['anka','Emin değilse sorsun']],ex:[
 oy('Robota üç atığı da göster, sonra başlat.',AT,{raf:['sise','kagit','muz'],hak:3,sinav:['sise2','kagit2','muz2'],tip:'Üç örneğe de dokun.',neden:'Üç kutuya üç örnek. Robot işe başladı.'}),
 so('Buruşuk kâğıt geldi. Robot hangi kutuya atar?',AT,{hafiza:['sise','kagit','muz'],sinav:['burusuk2']},[P,Kg,O],2,'Kırışık muz kabuğuna benzetti. Buruşuk kâğıt hiç görmemişti.','Düz mü, kırışık mı? Kutulara bak.'),
 oy('Buruşuk kâğıtta yanılmasın. Bir örnek ekle.',AT,{hafiza:['sise','kagit','muz'],raf:['kagitS','burusuk','siseK'],hak:1,sinav:['burusuk2','kagit2','muz2'],tip:'Yanıldığı şeyin örneğini göster.',neden:'Kâğıdın iki hâlini de gördü.'}),
 isaret('Biri örnekleri karıştırmış. Hangisi yanlış kutuda?',AT,['sise',['siseK',Kg],'kagit','muz'],[0,1,2,3],1,['siseK'],'Küçük şişe Kâğıt kutusundaydı. Robot da şişeye kâğıt dedi.','Her kutunun adını oku.'),
 oy('Yanlış kutudaki örneği doğru kutuya geçir.',AT,{hafiza:['sise','kagit',['burusuk',O],'muz'],duzelt:1,sinav:['burusuk2','sise2','muz2'],tip:'Dokundukça sıradaki kutuya geçer.',neden:'Etiketler düzeldi, atıklar da doğru gitti.'}),
 so('Sınır yüzde 80. Buruşuk kâğıtta ne yapar?',AT,{hafiza:['sise','kagit','muz'],sinav:['burusuk2'],emin:1,sinir:80},['Kutuya atar','Anka\'ya sorar'],1,'Hiçbir örneğe iyice benzemedi. Karışık atmak yerine sordu.','Buruşuk kâğıt örneği var mı?',{sure:3300}),
 {t:'evet',q:'Bu atık Kâğıt kutusuna gider mi?',kart:[['karton','Karton kutu',true],['yzo:muz','Muz kabuğu',false],['kitap','Eski defter',true],['yzo:sise','Plastik şişe',false],['yzo:burusuk','Buruşuk kâğıt',true]],tip:'Neyden yapıldığını düşün.',neden:'Ayrılan kâğıttan yeniden kâğıt yapılır.'},
 {t:'sor',q:'Robot ıslak kâğıtlarda yanılıyor. Ne yaparsın?',opts:['Islak kâğıt örneği gösteririm','Kuru kâğıt gösteririm','Robotu hızlandırırım'],a:0,neden:'Robot neyi görmediyse onda yanılır.',tip:'Buruşuk kâğıtta ne yapmıştın?'},
 oy('Son sınav! Etiketi düzelt, örnek ekle.',AT,{boss:true,hafiza:['sise',['kagit',O],'muz'],duzelt:1,raf:['siseK','burusuk','kagitS'],hak:1,sinav:['kagit2','burusuk2','sise2','muz2'],tip:'Kâğıt kutusu bomboş. Kâğıt nereye gitmiş?',neden:'Dört atık da doğru kutuda!',sv:[{sinav:['kagit2','sise2','muz2'],raf:'',hak:''},{},{hafiza:[['sise',Kg],['kagit',O],'muz']}]})]});

kupaYaz('u9',[
 so('Robot yalnız limon gördü. Elmaya ne der?',EL,{hafiza:['limon','limonK'],sinav:['elmaK2']},RE,1,'Bildiği tek ad limon.','Elma adını hiç duydu mu?'),
 so('Turuncu koni geldi. Robot ne der?',TK,{hafiza:['topT','koniM'],sinav:['koniT2']},RT,0,'Turuncu olarak yalnız top görmüştü.','Kutularda turuncu ne var?'),
 isaret('Hangi örnek yanlış kutuda?',YU,['gulen',['uzgun2',M],'uzgun','uzgunK'],[0,1,2,3],1,['uzgun2'],'Üzgün yüz, Mutlu kutusunda kalmış.','Kutunun adına, sonra yüzlere bak.'),
 {t:'sor',q:'Robot gerçekten öğrendi mi? Nasıl anlarız?',opts:['Yeni resimlerle sınarız','Eski örnekleri sorarız','Robota sorarız'],a:0,neden:'Eski örnekleri ezberlemiş olabilir.',tip:'Ezber mi, öğrenme mi?'},
 {t:'sor',q:'Robot "Yüzde 95 kedi" dedi. Bu ne demek?',opts:['Büyük olasılıkla kedi','Kesinlikle kedi','Yarısı kedi'],a:0,neden:'Çok emin olan robot da yanılabilir.',tip:'Domatese ne demişti?'},
 {t:'evet',q:'Bunlar iyi örnek takımı mı?',kart:[['kediler:cesit','Farklı kediler',true],['kediler:ayni','Hep aynı kedi',false]],tip:'Robot her kediyi tanısın istiyoruz.',neden:'Çeşitli örnek daha iyi öğretir.'}]);

{const u=U.find(u=>u.id==='u9');if(u){u.guide=[{h:'Makine örneklerden öğrenir',p:'Robota örnek gösterir, adını söyleriz. O da yeni şeyi en çok benzediği örneğin adıyla çağırır.'},{h:'İyi örnek, iyi sonuç',p:'Örnekler çeşit çeşit, etiketleri doğru olmalı. Robot yanılıyorsa önce örneklere bak.'},{h:'Emin olan da yanılır',p:'Robot çok emin olsa bile yanılabilir. Sağlık ve güvenlikte hep bir büyüğe sor.'}];
 u.gloss=[['Yapay zekâ','Görme, tanıma, konuşma gibi işleri yapabilen bilgisayar programları.'],['Makine öğrenmesi','Programın kuralları tek tek yazmak yerine örneklerden öğrenmesi.'],['Örnek','Öğrensin diye makineye gösterdiğimiz şey.'],['Etiket','Bir örneğin ne olduğunu söyleyen ad.','kırmızı elma resmi: "Elma"'],['Sınama','Makineyi daha önce görmediği örneklerle denemek.'],['Eminlik','Makinenin tahminine ne kadar güvendiği. Yüksekse de yanılabilir.']]}}
})();
