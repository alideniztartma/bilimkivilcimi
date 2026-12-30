/* #BilimKıvılcımı · Yapay Zekâ 3. ünite (yzu, Yapay Zekâ ve Biz): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Robotlar taklittir ama kararları gerçekten hesaplanır; hiçbir şey dışarı gitmez. Ortak çizimler: window.YZ2 (yzk.js, önce yüklenir).
   foto     Yapay fotoğraftaki tuhaflığı bul. {foto:'park'|'parti'|'deniz', hata:['kedi',..], yapan?:1}  tuşlar f:kedi.. robot
   ilkkaynak Resmi ilk kim paylaşmış? {konu:'fil'|'balik', halka:['Anka','Sınıf grubu'], kaynak:'saka'|'muze'}  tuşlar geri gercek yapay
   yayil    Emin olmadan paylaşırsan ne olur? tuşlar paylas bekle
   kapi     Kapı robotu, gördüğü örneklere benzeyene açılır (en yakın komşu, eşik .3). {gordu:['uzun'], raf:[..], hak?, gelen:[..]}  tuşlar t0.. git
   boya     Resmi sen boya, robot fikir verir. {oneri:'..', imza?:1}  tuşlar fikir c0.. b:gok.. robot i0..
   hikaye   Robotun fikirlerini seç, hikâyeni kur. {secili?:{}, imza?:1}  tuşlar kim:kedi nere:ay is:dans git i0..
   goz      Robot kareleri görür. {nesne:'top', kare:2, karanlik?:1}  tuşlar arti eksi isik
   piksel   Kareleri boya, robot tanısın. {bas0:'top'|kare yazısı, hedef:'koni', siniflar:[..]} ya da {bas0:'koni'} izlet: bak
   gazete   Sayfanın üç kutusunu seç, bas. {foto0,haber0,imza0: baştaki sıra}  tuşlar foto haber imza git */
'use strict';
(function(){
const {I,S2,S3,cl,f1,ton,q,T,yazi,Anka,golge,tepsi,tus,git,etiket}=OC,{carpi,damga}=DVR,{ic,soz,zemin,nereCiz,insan,NERE}=YZ2;

/* ================= ŞÜPHELİ FOTOĞRAF ================= */
const el=(x,y,k,n)=>{const p=n-1;let s=`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-14 40V20H14V40Z" fill="${GK.blue}" ${S3}/>`;const A=Array.from({length:p},(_,i)=>-34+i*68/(p-1));s+=[-78].concat(A).map((a,i)=>`<g transform="translate(0 4) rotate(${f1(a)})"><rect x="-5.500" y="${i?-46:-34}" width="11" height="34" rx="5.500" fill="#E9B98E" ${S2}/></g>`).join('');return s+`<path d="M-17 -8Q0 -18 17 -8L15 22H-15Z" fill="#E9B98E" ${S2}/><path d="M-13 -6Q0 -14 13 -6V10H-13Z" fill="#E9B98E"/></g>`};
RES.el_=v=>el(0,8,1.020,+v||5);
const kopekB=n=>`<path d="M-30 -8C-44 -14 -46 -26 -40 -32" fill="none" stroke="${I}" stroke-width="11" stroke-linecap="round"/><path d="M-30 -8C-44 -14 -46 -26 -40 -32" fill="none" stroke="#B9793F" stroke-width="5" stroke-linecap="round"/>${Array.from({length:n},(_,i)=>`<rect x="${f1(-29+i*(48/(n-1))-4.500)}" y="4" width="9" height="28" rx="4" fill="${i%2?'#B9793F':'#C98A4C'}" ${S2}/>`).join('')}<rect x="-34" y="-16" width="60" height="27" rx="13" fill="#C98A4C" ${S3}/><circle cx="32" cy="-22" r="16" fill="#C98A4C" ${S3}/><path d="M22 -34L18 -14L28 -22Z" fill="#8A5A2C" ${S2}/><circle cx="37" cy="-25" r="2.500" fill="${I}"/><ellipse cx="47" cy="-19" rx="4" ry="3" fill="${I}"/>`;
const agac=(x,y)=>`<rect x="${x-7}" y="${y-44}" width="14" height="46" fill="#9A6A3A" ${S3}/><circle cx="${x}" cy="${y-66}" r="33" fill="${GK.green}" ${S3}/><path d="M${x-20} ${y-74}Q${x-14} ${y-88} ${x} ${y-90}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/>`;
const mrt=n=>`<path d="M0 0C-10 -14 -26 -14 -36 -6C-26 -6 -14 0 0 6C14 0 26 -6 36 -6C26 -14 10 -14 0 0Z" fill="#fff" ${S3}/>${n>2?`<path d="M0 0C-5 -16 -2 -30 8 -36C10 -24 8 -10 4 0Z" fill="#fff" ${S3}/>`:''}`;
/* k: [ad, x, y, yarıçap, olağan sözü, tuhaf sözü, çizim(tuhaf mı)] */
const FT={park:{bg:`<rect x="10" y="8" width="340" height="200" fill="#CFE6F2"/><rect x="10" y="126" width="340" height="82" fill="#B7CB95"/>`,o:{
  gunes:['Güneş',58,46,28,'Güneş tek ve yerinde.','',()=>`<circle cx="58" cy="46" r="20" fill="#FFD34D" ${S3}/>`],
  golge:['Gölge',232,166,30,'Gölge, Güneş\'in karşı tarafında.','Gölge, Güneş\'e doğru düşmüş.',h=>`<ellipse cx="${h?160:222}" cy="${h?148:156}" rx="44" ry="10" fill="#1d1a10" opacity=".34"/>`],
  agac:['Ağaç',194,78,34,'Ağaç olağan görünüyor.','',()=>agac(194,146)],
  kopek:['Köpek',92,164,38,'Köpeğin 4 bacağı var.','Köpeğin 6 bacağı var.',h=>`<g transform="translate(90 162) scale(1.050)">${kopekB(h?6:4)}</g>`],
  tabela:['Tabela',298,98,36,'Tabelada PARK yazıyor.','Tabeladaki yazı anlamsız.',h=>`<rect x="294" y="112" width="9" height="56" fill="#9A6A3A" ${S2}/><rect x="252" y="80" width="92" height="38" rx="6" fill="#FFF8EC" ${S3}/>${yazi(298,107,h?'PKRXAK':'PARK',{s:h?20:24})}`]}},
 parti:{bg:`<rect x="10" y="8" width="340" height="200" fill="#F3DFC0"/><rect x="10" y="172" width="340" height="36" fill="#B98A4E"/><path d="M10 172H350" ${S3}/><path d="M16 26Q90 58 180 26T344 26" fill="none" stroke="${I}" stroke-width="2.500"/>${[50,100,140,220,262,304].map((x,i)=>`<path d="M${x-9} ${[37,41,35,31,37,37][i]}h18l-9 17Z" fill="${[GK.red,GK.yellow,GK.blue][i%3]}" ${S2}/>`).join('')}`,o:{
  alev:['Mumlar',228,92,28,'Mumlar yukarı doğru yanıyor.','Alevler aşağı doğru yanıyor.',h=>[204,228,252].map(x=>`<rect x="${x-4}" y="94" width="8" height="26" fill="#fff" ${S2}/><path transform="translate(${x} ${h?102:94}) scale(1 ${h?-1:1})" d="M0 -22C8 -12 8 -4 0 0C-8 -4 -8 -12 0 -22Z" fill="${GK.ember}" ${S2}/>`).join('')],
  pasta:['Pasta',228,150,34,'Pastadaki yazı okunuyor.','Pastadaki yazı anlamsız.',h=>`<rect x="168" y="120" width="120" height="54" rx="8" fill="#F4B7C0" ${S3}/><path d="M168 134q10 12 20 0t20 0t20 0t20 0t20 0t20 0V128Q288 120 280 120H176Q168 120 168 128Z" fill="#fff" ${S2}/>${yazi(228,164,h?'KTULKU':'KUTLU',{s:18})}`],
  el:['El',86,118,40,'Elde 5 parmak var.','Elde 6 parmak var.',h=>el(86,132,1,h?6:5)],
  bardak:['Bardak',318,150,24,'Bardak olağan görünüyor.','',()=>`<path d="M304 136H332L328 172H308Z" fill="#BFE0EA" ${S3}/><path d="M306 150H330L328 172H308Z" fill="${GK.ember}" ${S2}/>`]}},
 deniz:{bg:`<rect x="10" y="8" width="340" height="200" fill="#CFE6F2"/><rect x="10" y="136" width="340" height="72" fill="#5AA0D0"/><path d="M24 178q9 -8 18 0t18 0M150 192q9 -8 18 0t18 0M290 180q9 -8 18 0t18 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`,o:{
  gunes:['Güneş',300,46,34,'Gökte bir Güneş var.','Gökte iki Güneş var.',h=>`<circle cx="312" cy="44" r="19" fill="#FFD34D" ${S3}/>${h?`<circle cx="262" cy="58" r="19" fill="#FFD34D" ${S3}/>`:''}`],
  tekne:['Tekne',150,116,42,'Tekne suyun üstünde.','Tekne havada duruyor.',h=>`<g transform="translate(150 ${h?96:138})"><path d="M0 0V-72" stroke="${I}" stroke-width="6"/><path d="M5 -70L46 -12H5Z" fill="#fff" ${S3}/><path d="M-5 -58L-30 -12H-5Z" fill="${GK.yellow}" ${S3}/><path d="M-50 -4H54L36 22H-34Z" fill="${GK.red}" ${S3}/></g>${h?`<ellipse cx="152" cy="150" rx="42" ry="6" fill="#1d1a10" opacity=".25"/>`:''}`],
  marti:['Martı',62,54,34,'Martının iki kanadı var.','Martının üç kanadı var.',h=>`<g transform="translate(62 60)">${mrt(h?3:2)}</g>`],
  balik:['Balık',252,176,28,'Balık suyun içinde.','',()=>`<g transform="translate(252 176) scale(.5)">${YZ2.NE.balik[1]('#EBBB35')}</g>`]}}};
const fMerkez=(ex,k)=>{const o=FT[ex.foto].o[k];return k==='golge'&&ex.hata.includes('golge')?{x:148,y:150}:k==='tekne'&&ex.hata.includes('tekne')?{x:150,y:74}:{x:o[1],y:o[2]}};
OYN.foto={yuk:ex=>ex.t==='oyna'?284:216,kes:()=>216,ip:'Tuhaf bir şey görürsen üstüne dokun.',coz:ex=>ex.hata.map(k=>'f:'+k),bas:()=>({b:[],t:0,g:0}),bitti:(s,ex)=>s.b.length===ex.hata.length&&!!ex.hata.length&&s.t>.7,
 parmak(s,ex,m){if(m<2)return null;const k=ex.hata.find(k=>!s.b.includes(k));return k?fMerkez(ex,k):null},
 dokun(s,k,A,ex){if(k==='robot'){s.rb=1;s.t=0;A.ses('pick');return}k=k.slice(2);if(s.b.includes(k))return;const o=FT[ex.foto].o[k];if(ex.hata.includes(k)){s.b.push(k);s.t=0;A.ses('coin');A.de(o[5],'ok')}else A.yanlis('Bu olağan. '+o[4])},
 ciz(s,ex){const F=FT[ex.foto],oy=ex.t==='oyna',H=this.yuk(ex),tm=s.b.length===ex.hata.length&&ex.hata.length;let z=`<rect width="360" height="${H}" fill="#E9DCC0"/><rect x="3" y="3" width="354" height="212" rx="8" fill="#fff" ${S3}/>${F.bg}`;
  Object.keys(F.o).forEach(k=>{const c=fMerkez(ex,k);z+=`<g ${s.b.includes(k)?'pointer-events="none"':`data-k="f:${k}"`} aria-label="${F.o[k][0]}"><circle cx="${c.x}" cy="${c.y}" r="${F.o[k][3]}" fill="transparent"/>${F.o[k][6](ex.hata.includes(k))}</g>`});
  s.b.forEach(k=>{const c=fMerkez(ex,k);z+=`<circle cx="${c.x}" cy="${c.y}" r="${F.o[k][3]+3}" fill="none" stroke="#fff" stroke-width="9"/><circle cx="${c.x}" cy="${c.y}" r="${F.o[k][3]+3}" fill="none" stroke="${GK.red}" stroke-width="5"/>`});
  z+=`<rect x="10" y="8" width="340" height="200" fill="none" ${S2}/>`;
  if(tm&&oy)z+=`<g transform="translate(180 108) rotate(-9)"><rect x="-70" y="-24" width="140" height="48" rx="9" fill="#fff" opacity=".9"/><rect x="-70" y="-24" width="140" height="48" rx="9" fill="none" stroke="${GK.red}" stroke-width="5"/>${yazi(0,10,'YAPAY',{s:28,c:GK.red})}</g>`;
  if(s.rb)z+=`<g data-a="rb">${yzBot(296,176,1.150)}${soz(118,152,132,40,274,166)}${yazi(184,178,'Ben yaptım!',{s:18})}</g>`;
  if(!oy)return z;z+=`<rect x="10" y="222" width="340" height="56" rx="16" fill="#FBF6EA" ${S3}/>`;const n=ex.hata.length;
  return z+ex.hata.map((_,i)=>{const w=332/n,x=14+w*(i+.5),k=s.b[i];return k?damga(x-w/2+22,250,true)+yazi(x-w/2+40,255,F.o[k][0],{s:15,a:'start'}):`<circle cx="${f1(x)}" cy="250" r="17" fill="#EFE4C8" ${S2}/>${yazi(x,257,'?',{s:20,c:'#8A7F66'})}`}).join('')},
 hareket(svg,s,dt){s.t+=dt;T(q(svg,'rb'),`translate(0 ${f1((1-cl(s.t/.35,0,1))*90)})`)}};
const fyer=(foto,hata,L)=>L.map(k=>{const c=fMerkez({foto,hata},k);return[c.x,c.y,FT[foto].o[k][0],FT[foto].o[k][3]]});

/* ================= İLK KAYNAK ================= */
const KN={fil:`<rect x="-64" y="-46" width="128" height="92" fill="#BFE0F0"/><path d="M-52 34a10 10 0 0 1 18 -6a9 9 0 0 1 14 6ZM24 40a10 10 0 0 1 18 -6a9 9 0 0 1 14 6Z" fill="#fff"/><path d="M-6 0L-18 -26M2 0L16 -28" ${S2}/><circle cx="-20" cy="-30" r="12" fill="${GK.red}" ${S2}/><circle cx="17" cy="-32" r="12" fill="${GK.yellow}" ${S2}/>`,balik:`<rect x="-64" y="-46" width="128" height="92" fill="#CFE6F2"/><rect x="-64" y="18" width="128" height="28" fill="#4E8FC0"/><path d="M-50 20q8 -8 16 0M20 22q8 -8 16 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`};
const konu=(x,y,k,v)=>`<g transform="translate(${x} ${y}) scale(${k})">${KN[v]}${v==='fil'?ic('fil',0,14,.5):`<g transform="rotate(14) translate(0 -8)"><path d="M4 -4L30 -34L34 -6Z" fill="#DDF0F6" ${S2}/><path d="M0 -4L-8 -36L22 -8Z" fill="#fff" ${S2}/><g transform="scale(.62 .44)">${YZ2.NE.balik[1]('#7C94AC')}</g></g>`}<rect x="-64" y="-46" width="128" height="92" fill="none" ${S3}/></g>`;
RES.konu_=v=>konu(0,0,.7,v||'fil');
const KY2={saka:['Şaka Atölyesi','"Robota çizdirdik."',0],muze:['Deniz Müzesi','"Biz çektik."',1]};
OYN.ilkkaynak={yuk:ex=>ex.t==='oyna'?288:210,kes:()=>210,ip:'Geri git, ilk paylaşanı bul.',coz:ex=>ex.halka.map(()=>'geri').concat(KY2[ex.kaynak][2]?'gercek':'yapay'),bas:()=>({n:1,t:9,g:0}),bitti:s=>!!s.tm&&s.t>.5,
 parmak(s,ex,m){if(s.den&&m<2)return null;return s.n<=ex.halka.length?{x:180,y:252}:m<2?null:{x:KY2[ex.kaynak][2]?100:260,y:252}},
 dokun(s,k,A,ex){if(s.tm)return;s.den=1;if(k==='geri'){if(s.n<=ex.halka.length){s.n++;s.t=0;A.ses(s.n>ex.halka.length?'coin':'pick')}return}if((k==='gercek')===!!KY2[ex.kaynak][2]){s.tm=1;s.t=0;s.dm=k==='gercek';A.ses('coin')}else A.yanlis(`İlk paylaşana bak: ${KY2[ex.kaynak][0]}.`)},
 ciz(s,ex){const oy=ex.t==='oyna',H=this.yuk(ex),n=ex.halka.length+1,w=332/n;let z=zemin(H,140,'#DCE6EC','#B8C6CF')+konu(180,64,1.200,ex.konu);
  if(s.dm!=null)z+=`<g transform="translate(180 66) rotate(-9)"><rect x="-64" y="-20" width="128" height="40" rx="8" fill="#fff" opacity=".92"/><rect x="-64" y="-20" width="128" height="40" rx="8" fill="none" stroke="${s.dm?GK.green:GK.red}" stroke-width="5"/>${yazi(0,8,s.dm?'GERÇEK':'YAPAY',{s:22,c:s.dm?GK.green:GK.red})}</g>`;
  for(let i=0;i<n;i++){const x=14+w*(n-1-i+.5),ac=i<s.n,son=i===n-1,K=KY2[ex.kaynak];if(i<n-1)z+=`<path d="M${f1(x-w/2+7)} 172h-14m6 -7l-7 7l7 7" fill="none" stroke="${i<s.n-1?GK.ember:'#7F93A0'}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
   z+=`<g ${i===s.n-1?'data-a="yn"':''}><rect x="${f1(x-w/2+12)}" y="146" width="${f1(w-24)}" height="54" rx="11" fill="${!ac?'#A9BAC5':son?'#FFE58A':'#fff'}" ${S3}/>${!ac?yazi(x,181,'?',{s:26,c:'#5D7280'}):son?yazi(x,168,K[0].split(' ')[0],{s:14})+yazi(x,186,K[0].split(' ')[1],{s:14}):yazi(x,178,ex.halka[i],{s:14})}</g>`}
  if(s.n===n&&s.dm==null)z+=soz(14,8,96,58,70,146,'#FFE58A')+yazi(62,32,KY2[ex.kaynak][2]?'"Biz':'"Robota',{s:15})+yazi(62,52,KY2[ex.kaynak][2]?'çektik."':'çizdirdik."',{s:15});
  if(!oy)return z;z+=tepsi(214,68);return s.n<n?z+tus('geri',180,246,210,46,'Kimden gelmiş?',{c:GK.blue,s:17,nab:!s.den}):z+tus('gercek',100,246,144,46,'Gerçek',{c:GK.green,s:18})+tus('yapay',260,246,144,46,'Yapay',{c:GK.red,s:18})},
 hareket(svg,s,dt){s.t+=dt;T(q(svg,'yn'),`translate(0 ${f1(-Math.sin(cl(s.t/.35,0,1)*Math.PI)*10)})`)}};
const YP=[[60,104,0]].concat([[150,48],[150,104],[150,160]].map(p=>[...p,1]),Array.from({length:9},(_,i)=>[232+(i%3)*46,34+Math.floor(i/3)*70+((i%3)%2?22:0),2]));
OYN.yayil={H:206,kes:()=>206,ip:'',coz:()=>['paylas'],bas:()=>({t:0,n:0}),bitti:()=>false,dokun(s,k,A){if(k==='paylas'){s.go=1;s.t=0;A.ses('whoosh')}else{s.bk=1}},
 ciz(s,ex){let z=`<rect width="360" height="206" fill="#DCE6EC"/>`;YP.forEach((p,i)=>{if(!i)return;const a=p[2]===1?YP[0]:YP[1+Math.floor((i-4)/3)],on=i<s.n;z+=`<path d="M${a[0]} ${a[1]}L${p[0]} ${p[1]}" stroke="${on?GK.red:'#A9BAC5'}" stroke-width="${on?5:3}"/>`});
  YP.forEach((p,i)=>{const on=i<s.n,r=[34,22,17][p[2]];z+=`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${on||!i?'#fff':'#C6D2D9'}" ${S3}/>${on||!i?konu(p[0],p[1],r/82,ex.konu||'fil'):`<circle cx="${p[0]}" cy="${p[1]-4}" r="${r*.32}" fill="#7F93A0"/><path d="M${p[0]-r*.5} ${p[1]+r*.6}Q${p[0]} ${p[1]} ${p[0]+r*.5} ${p[1]+r*.6}Z" fill="#7F93A0"/>`}`});return z+yazi(60,160,'Sen',{s:16})},
 hareket(svg,s,dt,A){if(!s.go)return;s.t+=dt;const n=cl(Math.floor(s.t/.11)+1,1,13);if(n!==s.n){s.n=n;A.yenile();A.ses('tick')}}};

/* ================= KAPI ROBOTU ================= [boy, genişlik] robotun gördüğü sayılar */
const KS={uzun:['Uzun yetişkin',[1,.2],100,{ust:GK.blue}],uzun2:['Başka bir yetişkin',[.95,.2],97,{ust:GK.olive,ten:'#C98F62',sac:'#1F1A17'}],kadin:['Yetişkin kadın',[.9,.2],94,{ust:GK.garnet,uzunsac:1}],cocuk:['Çocuk',[.45,.15],58,{ust:GK.yellow,alt:GK.blue}],cocuk2:['Küçük çocuk',[.4,.15],54,{ust:GK.green,ten:'#C98F62',sac:'#1F1A17'}],sandalye:['Tekerlekli sandalyeli kişi',[.5,.85],94,{tip:'sandalye',ust:GK.ember}],sandalye2:['Tekerlekli sandalyeli çocuk',[.42,.82],78,{tip:'sandalye',ust:GK.blue,uzunsac:1}],nine:['Bastonlu nine',[.7,.5],80,{tip:'baston',ust:'#8A64AE',sac:'#D9D9D9'}]};
RES.kisi=v=>insan(0,45,(KS[v||'uzun'][2])*.88,KS[v||'uzun'][3]);
RES.kisiler=v=>v==='tek'?[['uzun',-28],['uzun2',0],['uzun',28]].map(([k,x])=>insan(x,36,74,KS[k][3])).join(''):insan(-32,36,76,KS.uzun[3])+insan(-6,36,44,KS.cocuk[3])+insan(26,36,62,KS.sandalye[3]);
const kUzak=(a,b)=>Math.hypot(KS[a][1][0]-KS[b][1][0],KS[a][1][1]-KS[b][1][1]),acilir=(L,k)=>L.some(m=>kUzak(m,k)<.3);
const kGor=(ex,al)=>(ex.gordu||[]).concat((ex.raf||[]).filter((_,i)=>al[i]));
const KRX=(n,i)=>{const w=Math.min(56,246/n);return 20+w*(i+.5)};
OYN.kapi={yuk:ex=>ex.t==='oyna'?288:210,kes:()=>210,ip:'Robota örnek göster, sonra dene.',
 coz(ex){const R=ex.raf||[],h=ex.hak||R.length;let en=null;for(let m=1;m<1<<R.length;m++){const s=R.map((_,i)=>i).filter(i=>m>>i&1);if(s.length>h||en&&s.length>=en.length)continue;const al={};s.forEach(i=>al[i]=1);if(ex.gelen.every(g=>acilir(kGor(ex,al),g)))en=s}return en?en.map(i=>'t'+i).concat('git'):[]},
 bas:()=>({al:{},son:[],r:null,g:0,ap:0}),bitti:s=>!!s.tm,
 parmak(s,ex,m){if(s.mesgul||s.den&&m<2)return null;const K=this.coz(ex),n=ex.raf.length,k=K.find(k=>k[0]==='t'&&!s.al[k.slice(1)]),dolu=Object.values(s.al).filter(Boolean).length>=(ex.hak||9),f=Object.keys(s.al).find(i=>s.al[i]&&!K.includes('t'+i));if(k&&m<1&&ex.hak!==n)return null;return k?{x:KRX(n,dolu&&f!=null?+f:+k.slice(1)),y:250}:{x:310,y:248}},
 dokun(s,k,A,ex){if(s.mesgul||s.tm)return;s.den=1;s.son=[];if(k==='git'){if(!kGor(ex,s.al).length&&ex.t==='oyna'){A.de('Robot hiç örnek görmedi. Önce birini seç.');return}s.mesgul=1;s.r={i:0,f:0,t:0};A.ses('click');return}const i=+k.slice(1);if(s.al[i]){s.al[i]=0;A.ses('whoosh');return}if(ex.hak&&Object.values(s.al).filter(Boolean).length>=ex.hak){A.ses('thud');A.de(`En çok ${ex.hak} örnek. Seçtiğine dokun, geri al.`);return}s.al[i]=1;A.ses('pick')},
 ciz(s,ex){const oy=ex.t==='oyna',H=this.yuk(ex),G=kGor(ex,s.al);let z=zemin(H,186,'#C7D3DB','#8FA3B0');for(let i=0;i<16;i++)z+=`<path d="M${(i*53)%236} ${72+(i*37)%96}l-4 13" stroke="#8FB3C8" stroke-width="3" stroke-linecap="round"/>`;
  z+=`<rect x="240" y="0" width="120" height="188" fill="#E9C99A"/><path d="M240 0V188" ${S3}/><rect x="252" y="62" width="96" height="126" fill="#FFF0C4" ${S3}/><g data-a="ic"></g><g data-a="kp1"><rect x="254" y="64" width="46" height="122" fill="#A9D8E6" ${S2}/><path d="M262 76L280 100" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g><g data-a="kp2"><rect x="300" y="64" width="46" height="122" fill="#A9D8E6" ${S2}/><path d="M308 76L326 100" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g><rect x="244" y="0" width="112" height="60" fill="#E9C99A"/><path d="M244 60H356" ${S3}/>${yzBot(300,36,.8,{sad:s.r&&s.r.ok===false})}<g data-a="lm"></g>`;
  z+=`<rect x="8" y="6" width="224" height="60" rx="11" fill="#FFF8EC" ${S3}/>${yazi(18,22,'Gördüğü örnekler',{s:13,a:'start',c:'#6B604A'})}`+(G.length?G.map((k,i)=>insan(28+i*Math.min(38,200/G.length),62,KS[k][2]*.35,KS[k][3])).join(''):yazi(120,48,'Hiç yok',{s:15,c:'#8A7F66'}));
  const red=s.son.filter(x=>!x.ok),ge=s.son.filter(x=>x.ok);red.forEach((x,i)=>{z+=insan(34+i*48,204,KS[x.k][2]*.92,Object.assign({mutsuz:1},KS[x.k][3]))+carpi(34+i*48+20,204-KS[x.k][2]*.92,9)});
  ge.forEach((x,i)=>{z+=damga(262+i*25,178,true)});
  z+='<g data-a="yr" pointer-events="none"></g>';if(!s.r&&!s.son.length)z+=ex.gelen.map((k,i)=>insan(212-i*(ex.gelen.length>3?46:56),204,KS[k][2]*.92,KS[k][3])).join('');
  if(!oy)return z;const n=ex.raf.length,al=Object.values(s.al).filter(Boolean).length;z+=tepsi(214,68)+(ex.hak?yazi(144,230,`Örnek: ${al} / ${ex.hak}`,{s:13}):'');
  ex.raf.forEach((k,i)=>{const x=KRX(n,i);z+=`<g data-k="t${i}" aria-label="${KS[k][0]}" opacity="${s.al[i]?.25:ex.hak&&al>=ex.hak?.6:1}"><rect x="${f1(x-24)}" y="216" width="48" height="62" fill="transparent"/>${insan(x,277,KS[k][2]*(ex.hak?.42:.54),KS[k][3])}</g>`});
  return z+git(310,248,'Dene',{w:70,kapali:!!s.mesgul,nab:!!(al&&al===(ex.hak||n)&&!s.mesgul&&!s.son.length)})},
 hareket(svg,s,dt,A,ex){s.g+=dt;const R=s.r,hd=R&&R.ok&&R.f>=1&&R.f<3?1:s.tm?1:0;s.ap+=cl(hd-s.ap,-dt*5,dt*5);T(q(svg,'kp1'),`translate(${f1(-40*s.ap)} 0) scale(1 1)`);T(q(svg,'kp2'),`translate(${f1(40*s.ap)} 0)`);['kp1','kp2'].forEach(k=>{const n=q(svg,k);if(n)n.setAttribute('opacity',(1-s.ap*.92).toFixed(2))});
  const Y=q(svg,'yr');if(!R){if(Y&&Y.innerHTML)Y.innerHTML='';return}R.t+=dt;const k=ex.gelen[R.i],kn=KS[k];
  if(R.f===0&&R.t>.42){R.f=1;R.t=0;R.ok=acilir(kGor(ex,s.al),k);A.ses(R.ok?'coin':'thud');A.yenile()}
  else if(R.f===1&&R.t>.32){R.f=2;R.t=0}
  else if(R.f===2&&R.t>.36){s.son.push({k,ok:R.ok});R.i++;R.f=0;R.t=0;R.ok=null;if(R.i>=ex.gelen.length){R.f=9}A.yenile();return}
  if(R.f===9){if(Y)Y.innerHTML='';if(R.t>.35){s.r=null;s.mesgul=0;const y=s.son.find(x=>!x.ok);if(!y)s.tm=1;else A.yanlis(`Kapı açılmadı: ${KS[y.k][0]}. Robot ona benzeyen örnek görmemiş.`);A.yenile()}return}
  if(Y){const u=cl(R.t/(R.f===0?.42:.36),0,1),red=s.son.filter(x=>!x.ok).length,x=R.f===0?-20+232*u:R.f===1?212:R.ok?212+88*u:212+(34+red*48-212)*u;let z=ex.gelen.slice(R.i+1).map((g,i)=>'').join('');z+=insan(x,204,kn[2]*.92,Object.assign({mutsuz:R.ok===false},kn[3]));if(R.f===1)z+=R.ok?damga(300,76,true):carpi(300,76,12);Y.innerHTML=z}}};

/* ================= SEN BOYA ================= */
const BB=['#E08A2E','#EBBB35','#E58AA0','#4E8FC0','#4F8A3A'],BA=['turuncu','sarı','pembe','mavi','yeşil'],BL={gok:'Gökyüzü',gunes:'Güneş',deniz:'Deniz',yelken:'Yelken',tekne:'Tekne'};
const IMZA=['Ben yaptım, robot fikir verdi','Tek başıma yaptım','Hepsini robot yaptı'],imzaT=z=>IMZA.map((t,i)=>tus('i'+[1,0,2][i],180,[224,254,284][i]-4,314,26,IMZA[[1,0,2][i]],{s:15})).join('');
const imzaDokun=(s,k,A)=>{const i=+k.slice(1);if(i===0){s.iz=1;s.t=0;A.ses('coin')}else A.yanlis(i===1?'Fikri robottan aldın. Onu da söyle.':'Robot yalnız fikir verdi. Emek senin.')};
const tablo=c=>`<rect x="14" y="10" width="226" height="168" fill="${c.gok||'#fff'}"/><circle cx="196" cy="48" r="22" fill="${c.gunes||'#fff'}" ${S3}/><path d="M14 126q14 -10 28 0t28 0t28 0t28 0t28 0t28 0t28 0t30 -4V178H14Z" fill="${c.deniz||'#fff'}" ${S3}/><path d="M110 28L160 108H110Z" fill="${c.yelken||'#fff'}" ${S3}/><path d="M108 24V122" stroke="${I}" stroke-width="6"/><path d="M56 114H170L152 146H76Z" fill="${c.tekne||'#fff'}" ${S3}/>`;
RES.tablo_=v=>`<g transform="translate(-50 -37) scale(.4)"><g transform="translate(-2 0)">${tablo(v==='bos'?{}:{gok:BB[0],gunes:BB[1],deniz:BB[3],yelken:BB[2],tekne:BB[4]})}<rect x="14" y="10" width="226" height="168" fill="none" stroke="${I}" stroke-width="7"/></g></g>`;
OYN.boya={yuk:ex=>ex.t==='oyna'?(ex.imza?300:266):190,kes:()=>190,ip:'Önce renk seç, sonra resme dokun.',coz:ex=>['fikir','c0','b:gok','c1','b:gunes','c3','b:deniz','c2','b:yelken','c4','b:tekne'].concat(ex.imza?['i0']:[]),bas:()=>({c:{},sec:-1,t:0,g:0}),
 bitti:(s,ex)=>s.dol&&s.t>.5&&(!ex.imza||s.iz),
 parmak:(s,ex,m)=>s.dol?(m>1?{x:180,y:250}:null):!s.fk&&!s.den?{x:300,y:166}:s.sec<0&&(m||!s.den||s.fk&&!Object.keys(s.c).length)?{x:36,y:232,x2:36,y2:232}:m>1?{x:60,y:40}:null,
 dokun(s,k,A,ex){if(s.mesgul)return;s.den=1;if(k==='fikir'){s.fk=1;A.ses('pick');return}if(k==='robot'){s.mesgul=1;s.rb=0;s.t=0;s.c={};A.ses('whoosh');return}if(k[0]==='i'){imzaDokun(s,k,A);return}if(s.dol)return;if(k[0]==='c'){s.sec=+k.slice(1);s.son=0;A.ses('pick');return}const b=k.slice(2);if(s.sec<0){A.de('Önce alttan bir renk seç.');return}s.c[b]=BB[s.sec];s.son=0;A.ses('pick');if(Object.keys(BL).every(x=>s.c[x])){s.dol=1;s.t=0}},
 ciz(s,ex){const oy=ex.t==='oyna',H=this.yuk(ex);let z=zemin(H,150,'#F1E2BF','#D9B98A')+`<rect x="7" y="3" width="240" height="182" rx="6" fill="#B98A4E" ${S3}/>${tablo(s.c)}`;
  if(oy&&!s.dol)Object.keys(BL).forEach(b=>{const P={gok:'M14 10H240V120H14Z',gunes:'M174 26H220V72H174Z',deniz:'M14 146H240V178H14Z',yelken:'M108 28L164 110H108Z',tekne:'M52 112H174V148H52Z'}[b];z+=`<path data-k="b:${b}" aria-label="${BL[b]}" d="${P}" fill="transparent"/>`});
  z+=`<rect x="14" y="10" width="226" height="168" fill="none" ${S2}/>`;const rbt=s.rb!=null&&s.rbt;
  z+=golge(304,170,30)+yzBot(304,140,1.100)+(rbt?etiket(127,166,'Çizen: Robot',{s:14}):'')+(s.iz?etiket(127,166,'Çizen: Sen',{s:14,f:'#FFE58A'}):'');
  if(s.fk&&!s.dol)z+=soz(250,8,104,64,304,92)+ex.oneri.map((t,i)=>yazi(302,34+i*20,t,{s:14.500})).join('');else if(rbt)z+=soz(256,18,96,44,304,92)+yazi(304,45,'Bitti bile!',{s:15});else if(s.dol)z+=soz(256,18,96,44,304,92)+yazi(304,45,'Çok güzel!',{s:15});
  if(!oy)return z+Anka(228,190,58,rbt?'sad':'happy');
  if(s.dol&&ex.imza)return z+`<rect x="10" y="194" width="340" height="102" rx="16" fill="#FBF6EA" ${S3}/>`+imzaT();
  z+=tepsi(196,62);if(!s.fk)z=z.replace('</g></g></g>','</g></g></g>')+tus('fikir',304,178,96,30,'Fikir ver',{c:GK.blue,s:15,nab:!s.den});
  return z+BB.map((c,i)=>`<g data-k="c${i}" aria-label="${BA[i]}"><circle cx="${38+i*47}" cy="227" r="23" fill="transparent"/><circle cx="${38+i*47}" cy="227" r="${s.sec===i?20:16}" fill="${c}" stroke="${s.sec===i?I:'#5B5A50'}" stroke-width="${s.sec===i?5:3}"/></g>`).join('')+tus('robot',297,226,92,42,'Robot boyasın',{s:13}).replace(/<text[\s\S]*?<\/text>/,yazi(297,222,'Robot',{s:13.500})+yazi(297,238,'boyasın',{s:13.500}))},
 hareket(svg,s,dt,A,ex){s.t+=dt;if(s.mesgul){const K=Object.keys(BL),n=cl(Math.floor(s.t/.12),0,5);if(n!==s.rb){s.rb=n;K.slice(0,n).forEach((k,i)=>s.c[k]=['#8A64AE','#9AA3A8','#8A64AE','#9AA3A8','#8A64AE'][i]);A.ses('tick');if(n===5)s.rbt=1;A.yenile()}if(s.t>1.200){s.mesgul=0;if(!A.izle){s.c={};s.rb=null;s.rbt=0;A.yanlis('Robot boyadı ama o senin resmin olmadı. Sen boya.');A.yenile()}}}}};

/* ================= HİKÂYE KUR ================= */
const HK={kim:{kedi:['Kedi','kedi',.9],dino:['Dinozor','dino_',.95],robot:['Robot','robot',.9]},nere:{ay:['Ay\'da','gece'],deniz:['denizde','damla'],gok:['bulutta','karli']},is:{dans:['dans eder','dans'],uyur:['uyur','gece'],zipla:['zıplar','ok']}},HG=['kim','nere','is'];
OYN.hikaye={yuk:ex=>ex.t==='oyna'?296:186,kes:()=>186,ip:'Her satırdan bir fikir seç, sonra Oku.',coz:ex=>['kim:kedi','nere:ay','is:dans','git'].concat(ex.imza?['i0']:[]),bas:ex=>({sec:Object.assign({},ex.secili),t:0,g:0}),bitti:(s,ex)=>s.ok&&s.t>1.100&&(!ex.imza||s.iz),
 parmak:(s,ex,m)=>s.ok?(m>1&&ex.imza?{x:180,y:250}:null):!s.den?{x:130,y:210}:HG.every(g=>s.sec[g])?{x:314,y:240}:null,
 dokun(s,k,A,ex){if(k[0]==='i'&&k[1]!=='s'){imzaDokun(s,k,A);return}if(s.ok)return;s.den=1;if(k==='git'){if(!HG.every(g=>s.sec[g])){A.de('Her satırdan bir fikir seç.');return}s.ok=1;s.t=0;A.ses('coin');return}const [g,v]=k.split(':');s.sec[g]=s.sec[g]===v?null:v;A.ses('pick')},
 ciz(s,ex){const oy=ex.t==='oyna',H=this.yuk(ex),S=s.sec,n=S.nere;let z=`<rect width="360" height="${H}" fill="${n?NERE[n][1]:'#EFE3C8'}"/>`+(n?`<g>${nereCiz(n,360,184)}</g>`:'')+(oy?`<rect y="184" width="360" height="${H-184}" fill="#C99E6C"/>`:'');
  if(n==='gok')z+=`<path d="M90 160a28 28 0 0 1 48 -22a34 34 0 0 1 66 -2a28 28 0 0 1 62 24Z" fill="#fff" ${S3}/>`;if(n==='deniz')z+=`<circle cx="70" cy="90" r="7" fill="none" stroke="#fff" stroke-width="3"/><circle cx="290" cy="60" r="9" fill="none" stroke="#fff" stroke-width="3"/>`;
  z+=`<g data-a="kr">${S.kim?ic(HK.kim[S.kim][1],0,0,HK.kim[S.kim][2]):`<circle r="34" fill="#fff" opacity=".6"/>${yazi(0,15,'?',{s:44,c:'#8A7F66'})}`}</g><g data-a="ek"></g>`;
  const sz=HG.map(g=>S[g]?HK[g][S[g]][0]:'…').join(' ')+'.';z+=`<rect x="34" y="8" width="292" height="36" rx="12" fill="#fff" ${S3}/>${yazi(180,32,sz.charAt(0).toLocaleUpperCase('tr')+sz.slice(1),{s:18})}`+(s.iz?etiket(270,168,'Yazan: Sen',{s:14,f:'#FFE58A'}):'');
  if(!oy)return z;if(s.ok&&ex.imza)return z+`<rect x="10" y="194" width="340" height="102" rx="16" fill="#FBF6EA" ${S3}/>`+imzaT();
  z+=tepsi(190,98);HG.forEach((g,i)=>{const y=210+i*30;Object.keys(HK[g]).forEach((v,j)=>{z+=tus(g+':'+v,60+j*90,y,85,24,HK[g][v][0].replace(' eder',''),{on:S[g]===v,s:14})})});
  return z+git(314,239,'Oku',{w:58,h:62,kapali:!!s.ok,nab:HG.every(g=>S[g])&&!s.ok})},
 hareket(svg,s,dt){s.t+=dt;s.g+=dt;const k=q(svg,'kr'),e=q(svg,'ek'),i=s.sec.is,g=s.g*(s.ok?1.300:1);if(!k)return;T(k,`translate(${f1(180+(i==='dans'?Math.sin(g*5)*26:0))} ${f1(112-(i==='zipla'?Math.abs(Math.sin(g*4.500))*34:0))}) rotate(${f1(i==='dans'?Math.sin(g*5)*16:i==='uyur'?78:0)})`);if(e)e.innerHTML=i==='uyur'?[0,1,2].map(j=>{const u=(g*.45+j/3)%1;return `<text x="${f1(220+u*40)}" y="${f1(104-u*46)}" font-size="${f1(16+u*12)}" font-weight="900" font-family="Manrope,system-ui,sans-serif" fill="${s.sec.nere==='ay'?'#fff':I}" opacity="${f1(1-u)}">Z</text>`}).join(''):i==='dans'?[110,250].map((x,j)=>`<path transform="translate(${x} ${f1(96+Math.sin(g*5+j*2)*8)})" d="M-6 10V-14L10 -18V6" fill="none" stroke="${s.sec.nere==='ay'?'#fff':I}" stroke-width="4"/><circle cx="${x-10}" cy="${f1(106+Math.sin(g*5+j*2)*8)}" r="6" fill="${GK.ember}"/><circle cx="${x+6}" cy="${f1(102+Math.sin(g*5+j*2)*8)}" r="6" fill="${GK.ember}"/>`).join(''):''}};

/* ================= ROBOTUN GÖZÜ: KARELER ================= */
const SK={top:(x,y)=>Math.hypot(x-.5,y-.5)<.4,koni:(x,y)=>y>.1&&y<.9&&Math.abs(x-.5)<(y-.1)*.5,kutu:(x,y)=>Math.abs(x-.5)<.38&&Math.abs(y-.5)<.38},SA={top:'Top',koni:'Koni',kutu:'Kutu',kalp:'Kalp'},SC={top:'#E08A2E',koni:'#D2452F',kutu:'#4E8FC0',kalp:'#D2452F'};
const orn=(f,n,k)=>{const G=[];for(let j=0;j<n;j++)for(let i=0;i<n;i++){let c=0;for(let b=0;b<6;b++)for(let a=0;a<6;a++){const x=(i+(a+.5)/6)/n,y=(j+(b+.5)/6)/n;if(f((x-.5)/k+.5,(y-.5)/k+.5))c++}G.push(c/36)}return G};
/* Robot her kareyi dolu ya da boş sayar, bildiği şekillerle kare kare karşılaştırır */
const gozKarar=(nesne,n,kr)=>{if(kr)return{ad:null,emin:0};const G=orn(SK[nesne],n,.94).map(v=>v>.5?1:0),D=Object.keys(SK).map(k=>[k,orn(SK[k],n,1).map(v=>v>.5?1:0).reduce((t,v,i)=>t+Math.abs(v-G[i]),0)]).sort((a,b)=>a[1]-b[1]);const[a,b]=D;return{ad:a[0],emin:a[1]===b[1]?50:Math.min(99,50+Math.round(49*Math.min(1,(b[1]-a[1])/6)))}};
const KSA=[2,4,8,16];
OYN.goz={yuk:ex=>ex.t==='oyna'?286:206,kes:()=>206,ip:'Artı ile kareleri çoğalt.',coz(ex){const K=ex.karanlik?['isik']:[];let n=ex.kare;while(n<16&&gozKarar(ex.nesne,n).emin<80){K.push('arti');n*=2}return K},bas:ex=>({n:ex.kare,kr:!!ex.karanlik,t:0,g:0}),bitti:(s,ex)=>{const r=gozKarar(ex.nesne,s.n,s.kr);return s.den&&r.ad===ex.nesne&&r.emin>=80&&s.t>.7},
 parmak:(s,ex,m)=>s.kr?{x:308,y:246}:m<2&&s.den?null:{x:ex.karanlik?206:250,y:246},
 dokun(s,k,A){s.den=1;s.t=0;if(k==='isik'||k==='sondur'){s.kr=k==='sondur';A.ses('click');return}const i=KSA.indexOf(s.n)+(k==='eksi'?-1:1);if(KSA[i]){s.n=KSA[i];A.ses('pick')}},
 ciz(s,ex){const oy=ex.t==='oyna',H=this.yuk(ex),r=gozKarar(ex.nesne,s.n,s.kr),G=orn(SK[ex.nesne],s.n,.94),w=124/s.n,kc=(v)=>s.kr?'#20222C':YK(v,SC[ex.nesne]);let z=`<rect width="360" height="${H}" fill="${s.kr?'#3A4056':'#E6EFE9'}"/><rect y="156" width="360" height="${H-156}" fill="${s.kr?'#2C3144':'#CFE0D6'}"/>`;
  const S=(k,c)=>`<g transform="translate(12 22) scale(1.080)">${k==='top'?`<circle cx="50" cy="50" r="38" fill="${c}" ${S3}/><path d="M22 34Q50 50 78 34" fill="none" ${S2}/>`:k==='koni'?`<path d="M50 12L86 88H14Z" fill="${c}" ${S3}/><path d="M38 38H62L68 52H32Z" fill="#fff" ${S2}/>`:`<rect x="14" y="14" width="72" height="72" rx="4" fill="${c}" ${S3}/><path d="M14 14L86 86M86 14L14 86" ${S2}/>`}</g>`;
  z+=`<g opacity="${s.kr?.16:1}">${S(ex.nesne,SC[ex.nesne])}</g>${ic('kamera',150,84,.44)}<path d="M176 84h14m-7 -7l7 7l-7 7" fill="none" stroke="${s.kr?'#fff':I}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="200" y="14" width="136" height="136" rx="8" fill="${I}"/>`;
  G.forEach((v,i)=>{z+=`<rect x="${f1(206+(i%s.n)*w)}" y="${f1(20+Math.floor(i/s.n)*w)}" width="${f1(w-(s.n>8?.6:1.400))}" height="${f1(w-(s.n>8?.6:1.400))}" fill="${kc(v)}"/>`});
  const t=!r.ad?'Göremiyorum!':r.emin<80?'Bu ne? Bilemedim.':SA[r.ad]+'!';z+=yzBot(34,182,.72,{sad:r.emin<80})+soz(66,162,190,36,50,178)+yazi(161,186,t,{s:17})+etiket(304,180,s.n*s.n+' kare',{s:15});
  if(!oy)return z;z+=tepsi(212,68);const o=ex.karanlik;return z+tus('eksi',o?48:80,245,50,44,'−',{s:26,ad:'Kareleri azalt',kapali:s.n<=2})+yazi(o?126:165,251,'Kareler',{s:15})+tus('arti',o?206:250,245,50,44,'+',{s:26,ad:'Kareleri çoğalt',kapali:s.n>=16})+(o?tus(s.kr?'isik':'sondur',300,245,86,44,s.kr?'Işığı yak':'Işık açık',{s:14.500,c:s.kr?GK.ember:undefined}):'')},
 hareket(svg,s,dt){s.t+=dt}};
const YK=(v,c)=>'#'+[1,3,5].map(i=>Math.round(parseInt('#F3E6C6'.slice(i,i+2),16)*(1-v)+parseInt(c.slice(i,i+2),16)*v).toString(16).padStart(2,'0')).join('');

/* 5x5 kareyi boya */
const SB={top:'.###.###############.###.',koni:'..#....#...###..###.#####',kutu:'######...##...##...######',kalp:'.#.#.##########.###...#..'};
const pD=(a,b)=>[...a].reduce((t,c,i)=>t+(c!==b[i]),0),pKarar=(g,L)=>{if(!g.includes('#'))return{ad:null,emin:0,D:{}};const D=L.map(k=>[k,pD(g,SB[k])]).sort((a,b)=>a[1]-b[1]);return{ad:D[0][0],emin:D[0][1]===D[1][1]?50:Math.min(99,Math.round(100*D[1][1]/(D[0][1]+D[1][1])))}};
RES.kareli=v=>[...SB[v||'top']].map((c,i)=>`<rect x="${-45+(i%5)*18}" y="${-45+Math.floor(i/5)*18}" width="17" height="17" fill="${c==='#'?SC[v||'top']:'#EFE4C8'}" stroke="#CDBE98" stroke-width="1"/>`).join('');
RES.sekil=v=>v==='kalp'?`<path d="M0 36C-50 2 -40 -38 -16 -36C-6 -36 0 -28 0 -22C0 -28 6 -36 16 -36C40 -38 50 2 0 36Z" fill="${SC.kalp}" ${S3}/>`:v==='koni'?`<path d="M0 -38L36 36H-36Z" fill="${SC.koni}" ${S3}/><path d="M-12 -12H12L19 2H-19Z" fill="#fff" ${S2}/>`:v==='kutu'?`<rect x="-34" y="-34" width="68" height="68" fill="#fff" stroke="${I}" stroke-width="20"/><rect x="-34" y="-34" width="68" height="68" fill="none" stroke="${SC.kutu}" stroke-width="14"/>`:`<circle r="37" fill="${SC.top}" ${S3}/><path d="M-26 -14Q0 2 26 -14" fill="none" ${S2}/>`;
OYN.piksel={yuk:()=>212,kes:()=>212,ip:'Karelere dokun: dolu ya da boş yap.',ilk:ex=>SB[ex.bas0]||ex.bas0||'.'.repeat(25),
 coz(ex){const a=this.ilk(ex);return ex.hedef?[...SB[ex.hedef]].map((c,i)=>c!==a[i]?'p'+i:null).filter(Boolean):['bak']},bas(ex){return{g0:this.ilk(ex),t:0}},bitti:(s,ex)=>{if(!ex.hedef||!s.den)return false;const r=pKarar(s.g0,ex.siniflar);return r.ad===ex.hedef&&pD(s.g0,SB[ex.hedef])<=1&&s.t>.9},
 parmak(s,ex,m){if(s.den&&m<2)return null;const i=[...SB[ex.hedef]].findIndex((c,i)=>c!==s.g0[i]);return i<0?null:{x:30+(i%5)*37,y:32+Math.floor(i/5)*37}},
 dokun(s,k,A){if(k==='bak'){s.bak=1;s.t=0;A.ses('coin');return}const i=+k.slice(1);s.den=1;s.t=0;s.g0=s.g0.slice(0,i)+(s.g0[i]==='#'?'.':'#')+s.g0.slice(i+1);A.ses('pick')},
 ciz(s,ex){const L=ex.siniflar||['top','koni','kutu'],r=pKarar(s.g0,L),go=ex.hedef||s.bak,c=ex.hedef?SC[ex.hedef]:s.bak?SC[r.ad]:'#5D6E7A';let z=`<rect width="360" height="212" fill="#E6EFE9"/><rect x="6" y="6" width="196" height="196" rx="10" fill="${I}"/>`;
  [...s.g0].forEach((v,i)=>{const x=11.500+(i%5)*37.300,y=11.500+Math.floor(i/5)*37.300;z+=`<rect ${ex.hedef?`data-k="p${i}" aria-label="Kare ${i+1}${v==='#'?', dolu':''}"`:''} x="${f1(x)}" y="${f1(y)}" width="35.500" height="35.500" rx="3" fill="${v==='#'?c:'#F3E6C6'}"/>`});
  z+=yzBot(236,56,.95,{sad:go&&r.emin<80})+soz(268,12,86,42,254,46)+yazi(311,39,!go?'?':!r.ad?'Boş':r.emin<80?'Hımm':SA[r.ad],{s:18});
  L.forEach((k,i)=>{const y=102+i*(L.length>3?28:34),d=pD(s.g0,SB[k]),v=go&&r.ad?cl(1-d/14,0.03,1):.03,on=go&&k===r.ad&&r.emin>=60;z+=ic('sekil:'+k,226,y,.27)+`<rect x="246" y="${y-9}" width="104" height="18" rx="9" fill="#FFF8EC" ${S2}/><rect x="248" y="${y-7}" width="${f1(100*v)}" height="14" rx="7" fill="${on?GK.green:'#9DB1BD'}"/>${k===ex.hedef?`<rect x="209" y="${y-15}" width="34" height="30" rx="8" fill="none" stroke="${GK.ember}" stroke-width="3.500"/>`:''}`});
  return z},hareket(svg,s,dt){s.t+=dt}};

/* ================= GAZETE ================= [çizim ya da yazı, uygun mu, neden olmaz] */
const GZ={foto:[['el6',0,'Fotoğraftaki elde 6 parmak var. Yapay olabilir.'],['bahce',1],['yuz',0,'Arkadaşının yüzünü izinsiz basamayız.']],haber:[[['Güneş','bir gezegendir.'],0,'Haber yanlış: Güneş bir yıldızdır.'],[['Güneş','bir yıldızdır.'],1],[['Herkese','inanın!'],0,'Bu haber değil. Bilgi yok.']],imza:[['Yazan: Robot',0,'Köşeyi sen yazdın. Adını koy.'],['Yazan: Ben  Fikir: Robot',1],['Yazan: Ben, tek başıma',0,'Robottan fikir almıştın. Onu da söyle.']]};
const gFoto=k=>k==='el6'?el(82,98,.92,6):k==='bahce'?`<rect x="22" y="52" width="122" height="92" fill="#CFE6F2"/><rect x="22" y="112" width="122" height="32" fill="#9DB875"/>${agac(108,128).replace(/r="33"/,'r="26"')}<g transform="translate(52 108) scale(.55)">${YZ2.NE.cicek[1]('#D2452F')}</g>`:`<rect x="22" y="52" width="122" height="92" fill="#F3DFC0"/>${ic('foto_',83,84,.66)}${etiket(83,130,'İzin yok',{s:13,f:'#F6C9BC'})}`;
OYN.gazete={H:284,kes:()=>204,ip:'Kutulara dokun, doğrusunu getir. Sonra Bas.',ilk:ex=>({foto:ex.foto0|0,haber:ex.haber0|0,imza:ex.imza0|0}),
 coz(ex){const b=this.ilk(ex);return['foto','haber','imza'].flatMap(k=>Array((GZ[k].findIndex(x=>x[1])-b[k]+3)%3).fill(k)).concat('git')},bas(ex){return Object.assign(this.ilk(ex),{t:0,g:0})},bitti:s=>!!s.tm&&s.t>1.400,
 parmak(s,ex,m){const k=['foto','haber','imza'].find(k=>!GZ[k][s[k]][1]),P={foto:[83,98],haber:[248,98],imza:[180,172]};if(!s.den)return{x:P.foto[0],y:P.foto[1]};if(m<2)return null;return k?{x:P[k][0],y:P[k][1]}:{x:284,y:242}},
 dokun(s,k,A){if(s.tm)return;s.den=1;s.kt=null;if(k==='git'){const y=['foto','haber','imza'].find(k=>!GZ[k][s[k]][1]);if(y){s.kt=y;A.yanlis(GZ[y][s[y]][2])}else{s.tm=1;s.t=0;A.ses('whoosh')}return}s[k]=(s[k]+1)%3;A.ses('pick')},
 ciz(s,ex){let z=`<rect width="360" height="284" fill="#D9B98A"/><rect x="14" y="10" width="336" height="190" fill="#B08A5A" opacity=".6"/><rect x="10" y="6" width="340" height="190" fill="#FFFDF6" ${S3}/>${yazi(180,34,'SINIF GAZETESİ',{s:24})}<path d="M22 43H338" ${S2}/>`;const kn=k=>s.kt===k?`stroke="${GK.red}" stroke-width="5"`:`stroke="${GK.ember}" stroke-width="3.500" stroke-dasharray="8 6"`;
  const cv=(x,y)=>`<circle cx="${x}" cy="${y}" r="11" fill="${GK.ember}" ${S2}/><path d="M${x-5} ${y+1}a5 5 0 1 1 3 4m-5 -1l2 1.500l2.500 -2" transform="rotate(20 ${x} ${y})" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>`;
  z+=`<g data-k="foto" aria-label="Fotoğraf"><rect x="22" y="52" width="122" height="92" fill="#F3DFC0"/>${gFoto(GZ.foto[s.foto][0])}<rect x="22" y="52" width="122" height="92" fill="none" ${kn('foto')}/>${s.tm?'':cv(142,54)}</g><g data-k="haber" aria-label="Haber"><rect x="156" y="52" width="182" height="92" fill="#F7EFD9" ${kn('haber')}/>${GZ.haber[s.haber][0].map((t,i)=>yazi(247,84+i*24,t,{s:19})).join('')}<path d="M172 126H322" stroke="#CDBE98" stroke-width="5" stroke-dasharray="34 6"/>${s.tm?'':cv(336,54)}</g><g data-k="imza" aria-label="İmza"><rect x="22" y="154" width="316" height="34" fill="#F7EFD9" ${kn('imza')}/>${yazi(174,177,GZ.imza[s.imza][0].replace('  ',' · '),{s:17})}${s.tm?'':cv(336,156)}</g>`;
  if(s.tm)z+='<g data-a="uc" pointer-events="none"></g>';
  return z+tepsi(208,66)+Anka(46,272,56,s.tm?'cheer':s.kt?'sad':'happy')+yazi(146,246,s.tm?'Gazete çıktı!':'Her şey tamam mı?',{s:15})+git(286,240,'Bas',{w:100,kapali:!!s.tm})},
 hareket(svg,s,dt){s.t+=dt;const U=q(svg,'uc');if(U)U.innerHTML=Array.from({length:8},(_,i)=>{const u=cl(s.t*1.300-i*.13,0,1);return u>0&&u<1?`<g transform="translate(${f1(180+(i%2?1:-1)*u*(90+i*14))} ${f1(150-Math.sin(u*Math.PI)*120+u*70)}) rotate(${f1(u*(i%2?200:-200))}) scale(.9)"><rect x="-22" y="-28" width="44" height="56" fill="#FFFDF6" ${S3}/><path d="M-14 -18H14" stroke="${I}" stroke-width="5"/><rect x="-14" y="-10" width="12" height="14" fill="${GK.ember}"/><path d="M3 -7H14M3 1H14M-14 12H14M-14 19H8" stroke="${I}" stroke-width="2.500"/></g>`:''}).join('')}};
window.YZ3={gozKarar,pKarar,SB,acilir,KS,FT};

/* ================= DERSLER ================= */
const oy=(q,sahne,o)=>Object.assign({t:'oyna',q,sahne},o);
const so=(q,sahne,o,opts,a,oynat,neden,tip,sure)=>Object.assign({t:'sor',q,sahne},o,{opts,sabit:1,a,oynat,neden,tip,sure:sure||1800});
const EH=[['evet','Evet'],['hayir','Hayır']];

dersYaz('yzu1',{v:2,title:'Gerçek mi, yapay mı?',is:'Yapay resmi yakala!',ogren:[['el_:6','Tuhaflık ara'],['goz','İlk kaynağa bak'],['dur','Emin değilsen paylaşma']],ex:[
 oy('Bu resmi robot yaptı. İki tuhaflığı bul.','foto',{foto:'park',hata:['kopek','tabela'],tip:'Bacakları say, yazıyı oku.',neden:'Altı bacaklı köpek, anlamsız yazı: Yapay!'}),
 {t:'sor',q:'Bu resimde tuhaf olan hangisi?',sahne:'foto',foto:'parti',hata:['el'],yer:fyer('parti',['el'],['el','pasta','bardak']),a:0,oynat:['f:el'],neden:'Elde altı parmak var. Robotlar elleri bazen yanlış çizer.',tip:'Parmakları say.',sure:1000},
 {t:'kelime',ad:'Yapay görüntü',p:'Yapay zekânın yaptığı resim ya da videodur. Gerçek gibi görünebilir.',sahne:'foto',foto:'deniz',hata:[],oynat:['robot'],sure:1900},
 oy('İki tuhaflık daha! Dikkatli bak.','foto',{foto:'deniz',hata:['marti','gunes'],tip:'Gökyüzüne bak, say.',neden:'Üç kanatlı martı, iki Güneş. Dünyada olmaz.'}),
 so('Bu resimde hiç tuhaflık yok. Kesin gerçek mi?','foto',{foto:'park',hata:[]},[['evet','Kesin gerçek'],['hayir','Belli olmaz']],1,['robot'],'Bunu da robot yapmış! Yalnız bakmak yetmez.','Robot hatasız resim de yapabilir mi?'),
 oy('Uçan fil mi? İlk kim paylaşmış, bul.','ilkkaynak',{konu:'fil',halka:['Anka','Sınıf'],kaynak:'saka',tip:'Kaynağa kadar geri git.',neden:'İlk paylaşan "Robota çizdirdik" demiş.'}),
 {t:'kelime',ad:'İlk kaynak',p:'Resmi ilk paylaşan kişi ya da yerdir. Şaşırınca oraya bak.',sahne:'ilkkaynak',konu:'fil',halka:['Anka','Sınıf'],kaynak:'saka',oynat:['geri','geri'],ara:900,sure:1700},
 so('Uçan balığı ilk bir müze paylaşmış. Ne dersin?','ilkkaynak',{konu:'balik',halka:['Anka','Sınıf'],kaynak:'muze'},[['evet','Gerçek'],['hayir','Yapay']],0,['geri','geri','gercek'],'Uçan balıklar gerçekten var! Sudan fırlayıp süzülürler.','Müze güvenilir bir kaynak mı?',1300),
 so('Emin olmadan paylaştın. Kaç kişiye ulaşır?','yayil',{konu:'fil'},['Bir kişiye','Çok kişiye'],1,['paylas'],'Herkes başkasına yollar. Yanlış, hızla yayılır.','Arkadaşların da paylaşırsa?',2100),
 {t:'sor',q:'Biri, arkadaşının yüzünü komik yapmış. Paylaşır mısın?',opts:[['mesaj_','Paylaşırım'],['dur','Paylaşmam']],a:1,neden:'Resimdeki kişi incinebilir. Bir büyüğüne söyle.',tip:'O arkadaşın görse ne hisseder?'},
 oy('Son dedektiflik: Bütün tuhaflıkları bul.','foto',{boss:true,foto:'parti',hata:['alev','pasta','el'],tip:'Mumlara, yazıya ve ele bak.',neden:'Hepsini yakaladın, dedektif!',sv:[{hata:['el','pasta']},{},{foto:'park',hata:['golge','kopek','tabela'],tip:'Güneş nerede, gölge nerede?'}]})]});

dersYaz('yzu2',{v:2,title:'Adil makine',is:'Kapı herkese açılsın!',ogren:[['kisiler:tek','Tek tip örnek'],['kisiler:cesit','Herkesten örnek'],['kapi','Adil kapı']],ex:[
 oy('Kapı robotuna ikisini de göster, sonra dene.','kapi',{raf:['uzun','cocuk'],hak:2,gelen:['uzun2','cocuk2'],tip:'Yetişkine de çocuğa da dokun.',neden:'Robot ikisini de gördü, kapı ikisine de açıldı.'}),
 so('Bu robot yalnız uzunları gördü. Çocuğa açılır mı?','kapi',{gordu:['uzun','uzun2'],gelen:['cocuk']},[['evet','Açılır'],['hayir','Açılmaz']],1,['git'],'Hiç çocuk görmemişti. Çocuk yağmurda kaldı.','Gördüğü örneklere bak.',1700),
 {t:'kelime',ad:'Adil',p:'Herkese eşit davranan demektir. Adil kapı herkese açılır.',sahne:'kapi',gordu:['uzun','cocuk','sandalye'],gelen:['cocuk','sandalye2'],oynat:['git'],sure:3000},
 so('Beş yetişkin daha gösterdik. Şimdi çocuğa açılır mı?','kapi',{gordu:['uzun','uzun2','kadin','uzun','uzun2','kadin','uzun'],gelen:['cocuk2']},[['evet','Açılır'],['hayir','Açılmaz']],1,['git'],'Örnek çoktu ama hepsi birbirine benziyordu.','İçlerinde çocuk var mı?',1700),
 oy('Bir örnek ekle. Sandalyeli arkadaş da girsin.','kapi',{gordu:['uzun','cocuk'],raf:['uzun2','sandalye','cocuk2'],hak:1,gelen:['sandalye2','cocuk2'],tip:'Kapıda bekleyene kim benziyor?',neden:'Robot artık tekerlekli sandalyeyi de tanıyor.'}),
 {t:'kelime',ad:'Eksik örnek',p:'Örneklerde bazıları yoksa makine onlara haksızlık eder.',res:['kisiler:tek','kisiler:cesit']},
 so('Kapı bu kez nineye açılmadı. Suç kimde?','kapi',{gordu:['uzun','cocuk','sandalye'],gelen:['nine']},['Eksik örneklerde','Ninede'],0,['git'],'Bastonlu birini hiç görmemişti. Örnekleri düzeltmeliyiz.','Nine yanlış bir şey yaptı mı?',1700),
 {t:'evet',q:'Bu örnekler herkesi kapsıyor mu?',kart:[['kisiler:cesit','Her boydan insanlar',true],['kisiler:tek','Yalnız yetişkinler',false],['mikrofon','Yalnız erkek sesleri',false],['kulak','Çocuk, yaşlı, genç sesleri',true]],tip:'Dışarıda kalan biri var mı?',neden:'Adil makine için herkesten örnek gerekir.'},
 oy('Üç örnek seç. Kapıda kimse kalmasın.','kapi',{raf:['uzun','uzun2','cocuk','kadin','nine'],hak:3,gelen:['nine','cocuk2','kadin'],tip:'Aynı tip iki kişi seçersen yerin kalmaz.',neden:'Üç farklı örnek, üç mutlu insan.'}),
 {t:'sor',q:'Ses robotu çocukları anlamıyor. Ne yaparız?',opts:['Çocuk sesleri de dinletiriz','Çocuklar bağırır','Daha çok yetişkin sesi ekleriz'],a:0,neden:'Neyi eksik duyduysa onu ekleriz.',tip:'Kapıda ne yapmıştık?'},
 oy('Dört kişi geliyor. Kapı hepsine açılsın.','kapi',{boss:true,raf:['uzun','cocuk','uzun2','sandalye','cocuk2','nine'],hak:4,gelen:['kadin','sandalye2','nine','cocuk2'],tip:'Her tipten bir kişi göster.',neden:'Kapı artık adil. Kimse dışarıda kalmadı!',sv:[{raf:['uzun','cocuk','uzun2','sandalye'],hak:3,gelen:['kadin','sandalye2','cocuk2']},{},{gordu:['uzun'],hak:3}]})]});

dersYaz('yzu3',{v:2,title:'Fikir arkadaşı',is:'Fikir robottan, emek senden!',ogren:[['mesaj_','Fikir al'],['kalem_','Kendin yap'],['yuz_','Yardımı söyle']],ex:[
 oy('Robottan fikir al, resmi sen boya.','boya',{oneri:['Gün batımı','olsun mu?'],tip:'Önce bir renk seç, sonra resimde bir yere dokun.',neden:'Fikir robottan geldi, resmi sen yaptın.'}),
 so('Robot hepsini kendi boyadı. Bu kimin resmi?','boya',{oneri:['Gün batımı','olsun mu?']},[['robot','Robotun'],['anka','Anka\'nın']],0,['robot'],'Anka hiç boyamadı. O yüzden resim onun değil.','Kim boyadı?',1500),
 {t:'kelime',ad:'Emek',p:'Bir işi yapmak için harcadığın çabadır. Emek seni geliştirir.',res:['tablo_','kalem_']},
 oy('Robotun fikirlerinden kendi hikâyeni kur.','hikaye',{tip:'Kim, nerede, ne yapıyor? Birer tane seç.',neden:'Robot fikir verdi, hikâyeyi sen seçtin.'}),
 {t:'evet',q:'Bu istek fikir almak mı?',kart:[['mesaj_','Hikâyeme üç başlık öner',true],['mesaj_:kizil','Hikâyeyi sen yaz',false],['mesaj_','Resmime renk öner',true],['mesaj_:kizil','Ödevimi baştan yap',false]],tip:'Fikirden sonra işi kim yapacak?',neden:'Fikir yol gösterir, işi sen yaparsın.'},
 so('Robot fikir verdi, hikâyeyi sen kurdun. Öğretmenine ne dersin?','hikaye',{secili:{kim:'dino',nere:'gok',is:'zipla'}},['Robottan fikir aldım','Hiç yardım almadım'],0,['git'],'Yardımı söylemek dürüstlüktür. Emeğin yine senindir.','Hangisi doğru?',1300),
 {t:'kelime',ad:'Dürüstlük',p:'Aldığın yardımı söylemektir. Yaptığın işle de gurur duyarsın.',sahne:'hikaye',secili:{kim:'kedi',nere:'deniz',is:'dans'},oynat:['git'],sure:2600},
 {t:'sor',q:'Robotun fikrini beğenmedin. Ne yaparsın?',opts:[['kalem_','Kendi fikrimi bulurum'],['robot','Yine de onu yaparım']],a:0,neden:'Karar senin. En güzel fikir seninki olabilir.',tip:'Hikâye kimin?'},
 oy('Bir resim daha boya, altına doğru imzayı at.','boya',{oneri:['Pembe gök','olsun mu?'],imza:1,tip:'Fikir aldın mı? Kim boyadı?',neden:'İmzan da resmin kadar güzel.'}),
 {t:'sor',q:'Şiiri robot yazdı, sen "Ben yazdım" dedin. Doğru mu?',opts:EH,sabit:1,a:1,neden:'O şiir senin emeğin değil. Kimin yazdığını söylemelisin.',tip:'Kim yazdı?'},
 oy('Yeni bir hikâye kur, imzasını dürüst at.','hikaye',{boss:true,imza:1,tip:'Fikir robottan, seçim senden.',neden:'Güzel hikâye, dürüst yazar!'})]});

dersYaz('yzu4',{v:2,title:'Robotun gözü',is:'Robot nasıl görür?',ogren:[['kamera','Kamera görür'],['kareli:top','Kareler oluşur'],['cip','Yapay zekâ tanır']],ex:[
 oy('Kareleri çoğalt. Robot topu tanısın.','goz',{nesne:'top',kare:2,tip:'Artıya birkaç kez dokun.',neden:'Kareler çoğaldı, şekil ortaya çıktı.'}),
 so('Yalnız 4 kare var. Robot koniyi tanır mı?','goz',{nesne:'koni',kare:2},[['evet','Tanır'],['hayir','Tanımaz']],1,['arti','arti'],'4 karede şekil belli olmuyor. Kare artınca tanıdı.','Sağdaki kareler koniye benziyor mu?',1300),
 {t:'kelime',ad:'Piksel',p:'Resmi oluşturan küçük karelerden biridir. Robot resmi böyle görür.',sahne:'goz',nesne:'kutu',kare:2,oynat:['arti','arti','arti'],ara:700,sure:1200},
 {t:'sor',q:'Robotun gözü sensin. Bu kareler ne?',sahne:'piksel',bas0:'koni',opts:[['sekil:top','Top'],['sekil:koni','Koni'],['sekil:kutu','Kutu']],sabit:1,a:1,oynat:['bak'],neden:'Üstü ince, altı geniş: koni.',tip:'Üstü mü geniş, altı mı?',sure:900},
 oy('Eksik kareleri boya, robot koni desin.','piksel',{bas0:'..#....#....#...##..##...',hedef:'koni',siniflar:['top','koni','kutu'],tip:'Alta doğru genişlesin.',neden:'Kareler koniye benzedi, robot koni dedi.'}),
 so('Işığı söndürdük. Robot topu tanır mı?','goz',{nesne:'top',kare:16},[['evet','Tanır'],['hayir','Tanımaz']],1,['sondur'],'Bütün kareler karanlık kaldı. Hepsi aynı görünüyor.','Karanlıkta kareler nasıl olur?',1200),
 {t:'kelime',ad:'Tanıma',p:'Kamera kareleri yakalar. Yapay zekâ neye benzediğini tahmin eder.',res:['kamera','cip']},
 oy('Oda karanlık, kareler az. Robota yardım et.','goz',{nesne:'kutu',kare:2,karanlik:1,tip:'Önce ışığı yak, sonra kareleri çoğalt.',neden:'Işık ve kare olunca robot gördü.'}),
 oy('Bu bir top. Karelerle kutuya çevir.','piksel',{bas0:'########.###..###..######',hedef:'kutu',siniflar:['top','koni','kutu'],tip:'Kutunun içi boş olsun.',neden:'Birkaç kare değişti, robotun cevabı da değişti.'}),
 {t:'sor',q:'Robot ağlayan bir yüz gördü. Üzülür mü?',res:'uzgun_',opts:EH,sabit:1,a:1,neden:'Robot yüzü kareler olarak görür. Üzüntüyü hissetmez.',tip:'Robotun gördüğü ne?'},
 oy('Robot kalp görsün. Kareleri sen boya.','piksel',{boss:true,bas0:'.....#####.###...#.......',hedef:'kalp',siniflar:['top','koni','kutu','kalp'],tip:'Üstte iki tepe, altta tek uç.',neden:'Karelerden bir kalp yaptın, robot tanıdı!',sv:[{bas0:'.#.#.#####.###...#.......'},{},{bas0:'.#...##.##.###...#.......'}]})]});

const N=YZ2.NE,B3=(kac,renk,ne)=>({kac,renk,ne});
dersYaz('yzu5',{v:2,title:'Görev: Sınıf gazetesi',gorev:{h:'Sınıf gazetesi',p:'Sınıfınız gazete çıkarıyor. Robot yardımcın, karar veren sensin. Doğru, adil ve dürüst bir sayfa hazırla.',son:'Gazete basıldı! Her bilgi kontrol edildi, her yardım söylendi.'},is:'Gazeteyi hazırla!',ogren:[['kitap','Kontrol et'],['kilit_','Koru'],['kalem_','Dürüst ol']],ex:[
 oy('Kapak resmini robota açıkça anlat.','cizdir',{hayal:B3(2,'mavi','cicek'),gruplar:{kac:[2,5],renk:['kirmizi','mavi'],ne:['cicek','sey']},tip:'Kaç tane, ne renk, ne?',neden:'Kapak hazır, tam istediğin gibi.'}),
 oy('Robotun iki haberini kitaptan kontrol et.','kontrol',{iddia:['balina','gunes'],kitaplar:['hayvan','uzay'],tip:'Önce konunun kitabını aç.',neden:'Yanlış haber gazeteye girmedi.'}),
 oy('Gelen fotoğraf şüpheli. İki tuhaflığı bul.','foto',{foto:'deniz',hata:['tekne','marti'],tip:'Tekne nerede duruyor?',neden:'Yapay resmi yakaladın, gazeteye koymadın.'}),
 so('"Fil uçtu" haberi geldi. Gazeteye koyar mısın?','ilkkaynak',{konu:'fil',halka:['Anka','Sınıf'],kaynak:'saka'},[['evet','Koyarım'],['hayir','Koymam']],1,['geri','geri','yapay'],'İlk kaynağı bir şaka sayfası çıktı.','Önce kimden geldiğine bak.',1300),
 oy('Robottan başlık iste. Kişisel bilgileri karala.','karala',{mesaj:['gazete','arka','baslik','okul'],cevap:'Meraklı Kalemler nasıl?',tip:'Arkadaşının bilgisi de gizli kalmalı.',neden:'Güzel bir başlık aldın, kimsenin bilgisi gitmedi.'}),
 oy('Gazetenin işareti top olsun. Kareleri boya.','piksel',{bas0:'.##..##.##.###.####..##..',hedef:'top',siniflar:['top','koni','kutu'],tip:'Ortası dolu, köşeleri boş.',neden:'Robot bile hemen tanıdı.'}),
 {t:'sor',q:'Anketi yalnız bir sınıfa sorduk. Adil mi?',res:'kisiler:tek',opts:EH,sabit:1,a:1,neden:'Okulda başka sınıflar da var. Herkesten örnek gerekir.',tip:'Kapı robotunu hatırla.'},
 {t:'evet',q:'Bu, gazeteye girer mi?',kart:[['kitap','Kitaptan kontrol edilmiş bilgi',true],['foto_','İzinsiz çekilmiş yüz fotoğrafı',false],['cicek','Kendi çizdiğin resim',true],['evcik','Bir arkadaşının ev adresi',false]],tip:'Biri zarar görür ya da üzülür mü?',neden:'Doğru ve izinli olan girer.'},
 oy('Sayfada yanlışlar var. Düzelt, sonra bas.','gazete',{boss:true,tip:'Fotoğraf, haber, imza: üçüne de bak.',neden:'Doğru haber, izinli fotoğraf, dürüst imza!',sv:[{foto0:0,haber0:0,imza0:1},{foto0:2,haber0:0,imza0:0},{foto0:0,haber0:2,imza0:2}]})]});

kupaYaz('yzu',[
 {t:'sor',q:'Bu resimde tuhaf olan hangisi?',sahne:'foto',foto:'park',hata:['golge'],yer:fyer('park',['golge'],['golge','gunes','tabela']),a:0,oynat:['f:golge'],neden:'Gölge Güneş\'e doğru düşmez, öteki yana düşer.',tip:'Güneş hangi yanda?',sure:1000},
 oy('Bir örnek seç, kapı nineye de açılsın.','kapi',{gordu:['uzun','cocuk'],raf:['uzun2','nine','cocuk2'],hak:1,gelen:['nine','cocuk'],tip:'Kapıdakine kim benziyor?',neden:'Eksik örneği ekledin, kapı adil oldu.'}),
 oy('Bu fotoğraf nereden gelmiş? İlk kaynağı bul.','ilkkaynak',{konu:'balik',halka:['Anka','Sınıf'],kaynak:'muze',tip:'En başa kadar git.',neden:'Müze kendi çekmiş. Güvenilir bir kaynak.'}),
 {t:'sor',q:'Robottan fikir aldın, resmi sen çizdin. İmzan nasıl olsun?',opts:['Ben çizdim, robot fikir verdi','Tek başıma yaptım','Robot çizdi'],a:0,neden:'Hem emeğini hem yardımı söyledin.',tip:'Dürüst olan hangisi?'},
 {t:'sor',q:'Robotun gözü bu. Kareler hangi şekil?',sahne:'piksel',bas0:'kutu',opts:[['sekil:top','Top'],['sekil:koni','Koni'],['sekil:kutu','Kutu']],sabit:1,a:2,oynat:['bak'],neden:'Dört kenar dolu, içi boş: kutu.',tip:'Köşeleri var mı?',sure:900},
 {t:'sor',q:'Şaşırtıcı bir video geldi. Önce ne yaparsın?',opts:['İlk kaynağına bakarım','Herkese yollarım','Hemen inanırım'],a:0,neden:'Emin olmadan paylaşılan yanlış hızla yayılır.',tip:'Uçan fili hatırla.'}]);

{const u=U.find(u=>u.id==='yzu');if(u){u.guide=[{h:'Gerçek mi, yapay mı?',p:'Tuhaflık ara ama yetinme: Hatasız yapay resimler de var. İlk kaynağına bak, emin değilsen paylaşma.'},{h:'Adil makine',p:'Makine, örneklerinde olmayana haksızlık eder. Herkesten örnek göster.'},{h:'Emek senin',p:'Robottan fikir al, işi kendin yap. Aldığın yardımı söyle.'},{h:'Robotun gözü',p:'Kamera küçük kareler görür. Yapay zekâ bu karelerin neye benzediğini tahmin eder.'}];
 u.gloss=[['Yapay görüntü','Yapay zekânın yaptığı resim ya da video. Gerçek gibi görünebilir.'],['İlk kaynak','Bir resmi ya da haberi ilk paylaşan kişi ya da yer.'],['Adil','Herkese eşit davranan.'],['Emek','Bir işi yapmak için harcanan çaba.'],['Dürüstlük','Doğruyu ve aldığın yardımı söylemek.'],['Piksel','Resmi oluşturan küçük karelerden biri.']]}}
})();
