/* #BilimKıvılcımı · Elektronik 5. ünite (ek5): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Yeni sahneler: bread (deneme tahtası: aynı sütundaki delikler birbirine bağlı), pilolc (pilleri ölç, biteni değiştir), sistem (sinyalin nerede durduğunu bul, onar) */
'use strict';
(function(){
const dersYaz=(id,d)=>{izlet(d.ex);window.dersYaz(id,d)},kupaYaz=(u,L)=>window.kupaYaz(u,izlet(L));
const {I,S2,S3,cl,f1,q,T,yazi,Anka,golge,dunya,tepsi,etiket,tus,git,ekran,led,direnc}=OC;
RES.bread=()=>`<rect x="-46" y="-32" width="92" height="64" rx="7" fill="#FBF6EA" ${S3}/><path d="M-38 -23H38" stroke="${GK.red}" stroke-width="4"/><path d="M-38 23H38" stroke="${GK.blue}" stroke-width="4"/>${[-11,0,11].map(y=>[-34,-22,-10,2,14,26,37].map(x=>`<circle cx="${x}" cy="${y}" r="3" fill="${I}"/>`).join('')).join('')}`;
RES.pilbit=()=>`${iaRes('pilbos')}`;

/* ===== Deneme tahtası ===== {dir:1, arti:3, eksi:5, bas0?:sütun}  + tel dir sütununa, direnç dir→arti, LED uzun bacak arti'da, eksi sütunundan tel − hattına. Kısa bacağın sütununu çocuk seçer */
const BX=c=>30+c*37.500,BY=r=>70+r*21;
OYN.bread={yuk:ex=>ex.izle?216:280,kes:()=>212,ip:'LED\'in kısa bacağına bir sütun seç, sonra pili bağla.',coz:ex=>['c'+ex.eksi,'git'],bas:ex=>({c:ex.bas0||0,t:0,o:0}),bitti:s=>s.ok&&s.t>1.3,
 parmak(s,ex,m){return s.mesgul||ex.izle?null:s.c===ex.eksi?{x:180,y:246}:m>1||!s.c?{x:BX(m>1?ex.eksi:ex.eksi+1),y:BY(3)}:null},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='git'){if(!s.c){A.de('Önce kısa bacağı bir sütuna tak.');return}s.mesgul=true;s.t=0;s.duy=0;s.ok=s.c===ex.eksi;A.ses(s.ok?'on':'thud');return}s.c=+k.slice(1);A.ses('pick')},
 ciz(s,ex){const yan=s.mesgul&&s.ok,x=BX(ex.arti),X=s.c?BX(s.c):x+60;return dunya(280,218,'lab')+`<rect x="14" y="14" width="332" height="192" rx="14" fill="#8E7F5C"/><rect x="14" y="10" width="332" height="192" rx="14" fill="#FBF6EA" ${S3}/><path d="M34 30H326" stroke="${GK.red}" stroke-width="5" stroke-linecap="round"/><path d="M34 184H326" stroke="${GK.blue}" stroke-width="5" stroke-linecap="round"/>${yazi(25,37,'+',{s:18,c:GK.red})}${yazi(25,190,'−',{s:18,c:GK.blue})}`+
  Array.from({length:8},(_,i)=>{const c=i+1,on=c===s.c||c===ex.dir||c===ex.arti||c===ex.eksi;return `<g ${ex.izle?'':`data-k="c${c}"`} aria-label="${c}. sütun"><rect x="${BX(c)-18.500}" y="50" width="37" height="122" fill="transparent"/><rect x="${BX(c)-10}" y="${BY(0)-11}" width="20" height="${4*21+22}" rx="10" fill="${c===s.c?'#FFE58A':on?'#EFE3BF':'#F3EBD6'}" stroke="${c===s.c?GK.ember:'#D8CDB4'}" stroke-width="2"/>${[0,1,2,3,4].map(r=>`<circle cx="${BX(c)}" cy="${BY(r)}" r="4.500" fill="${I}"/>`).join('')}</g>`}).join('')+
  `<g pointer-events="none"><path d="M${BX(ex.dir)} 30V${BY(0)}" stroke="${I}" stroke-width="8" stroke-linecap="round"/><path d="M${BX(ex.dir)} 30V${BY(0)}" stroke="${GK.red}" stroke-width="4" stroke-linecap="round"/><path d="M${BX(ex.eksi)} ${BY(4)}V184" stroke="${I}" stroke-width="8" stroke-linecap="round"/><path d="M${BX(ex.eksi)} ${BY(4)}V184" stroke="${GK.blue}" stroke-width="4" stroke-linecap="round"/><path d="M${BX(ex.dir)} ${BY(3)}H${x}" stroke="${GK.steelD}" stroke-width="4"/><g transform="translate(${(BX(ex.dir)+x)/2} ${BY(3)})">${direnc(0,0,300,.75)}</g>
   <path d="M${x} ${BY(1)}V54H${(x+X)/2-7}V44M${X} ${s.c?BY(1):78}V54H${(x+X)/2+7}V44" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g data-a="ld" transform="translate(${(x+X)/2} 44)">${yan?`<circle cy="-14" r="34" fill="#FF7A5A" opacity=".4"/>`:''}<path d="M-14 6V-12A14 14 0 0 1 14 -12V6Z" fill="${yan?'#FF6A4A':'#C78376'}" ${S2}/><rect x="-17" y="4" width="34" height="7" rx="3" fill="${yan?'#FF6A4A':'#B97468'}" ${S2}/></g>${s.c?'':`<circle cx="${X}" cy="80" r="8" fill="${GK.yellow}" ${S2}/>`}${etiket(x-2,BY(4)+18,'uzun',{s:10})}</g>`+(ex.izle?'':tepsi(222,54)+git(180,247,'Pili bağla',{w:170,h:42,kapali:s.mesgul||!s.c}))},
 hareket(svg,s,dt,A,ex){if(!s.mesgul)return;s.t+=dt;if(!s.ok&&s.t>1.2){const a=s.c===ex.arti;s.mesgul=false;s.t=0;A.yanlis(a?'İki bacak da aynı sütunda. Akım LED\'e girmeden geçiyor.':'Bu sütun eksi hattına bağlı değil, yol kapanmadı.');A.yenile()}}};

/* ===== Pilleri ölç ===== {v:[1.5,0.3,1.4]}  dokununca ölçer, biteni 'degis' ile değiştir */
OYN.pilolc={yuk:ex=>ex.izle?206:276,kes:()=>204,ip:'Pillere dokun, ölç. Bitmiş olanı değiştir.',B:ex=>ex.v.indexOf(Math.min(...ex.v)),coz(ex){return['p'+this.B(ex),'degis']},bas:()=>({o:{},p:-1,x:null,n:0,t:0}),bitti:s=>s.ok&&s.t>1.2,
 X:(ex,i)=>180+(i-(ex.v.length-1)/2)*(ex.v.length>3?78:96),
 parmak(s,ex,m){if(s.ok||ex.izle)return null;const b=this.B(ex);return m>1?(s.p===b?{x:180,y:242}:{x:this.X(ex,b),y:80}):s.p<0?{x:this.X(ex,0),y:80}:null},
 dokun(s,k,A,ex){if(s.ok)return;if(k==='degis'){if(s.p<0)return;if(s.p===this.B(ex)){s.ok=1;s.t=0;A.ses('coin')}else A.yanlis('Bu pil sağlam, 1,5 V\'a yakın gösteriyor. Ölçmeye devam et.');return}s.p=+k[1];s.o[k[1]]=1;s.t=0;A.ses('tick')},
 ciz(s,ex){const y=74;return dunya(276,130,'atolye')+ex.v.map((v,i)=>{const x=this.X(ex,i),b=i===this.B(ex),yeni=s.ok&&b;return `<g ${ex.izle?'':`data-k="p${i}"`} aria-label="${i+1}. pil"><rect x="${x-38}" y="18" width="76" height="112" fill="transparent"/>${golge(x,128,26)}<g transform="translate(${x} ${y}) rotate(-90)"><g transform="scale(1.08)">${RES.pil()}</g></g>${s.o[i]||s.ok?etiket(x,24,(yeni?'1,5':String(v).replace('.',','))+' V',{s:14,f:yeni?'#CDE8A8':v<1?'#F2B5A5':'#CDE8A8'}):yazi(x,30,'?',{s:20})}</g>`}).join('')+
  `<rect x="104" y="152" width="152" height="50" rx="12" fill="${GK.yellow}" ${S3}/><g data-a="ek"></g><g data-a="uc" pointer-events="none"></g>`+(ex.izle?'':tepsi(210,58)+tus('degis',180,238,220,44,'Bu pili değiştir',{s:16,c:GK.green,kapali:s.p<0||s.ok}))},
 hareket(svg,s,dt,A,ex){s.t+=dt;const h=s.p<0?0:s.ok?1.5:ex.v[s.p];s.n+=(h-s.n)*Math.min(1,dt*8);const e=q(svg,'ek'),t=s.p<0?'- - -':(Math.round(s.n*10)/10).toFixed(1).replace('.',',')+' V';if(e&&(s.tx!==t||!e.firstChild)){s.tx=t;e.innerHTML=ekran(180,177,122,34,t,{s:22})}
  const hx=s.p<0?180:this.X(ex,s.p);s.gx=s.gx==null?hx:s.gx+(hx-s.gx)*Math.min(1,dt*10);const u=q(svg,'uc'),a=s.p<0?0:1;if(u)u.innerHTML=a?`<path d="M124 154C90 120 ${f1(s.gx-30)} 150 ${f1(s.gx-13)} 122" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/><path d="M124 154C90 120 ${f1(s.gx-30)} 150 ${f1(s.gx-13)} 122" fill="none" stroke="#4A493D" stroke-width="3" stroke-linecap="round"/><path d="M236 154C270 120 ${f1(s.gx+60)} 90 ${f1(s.gx+7)} 34" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/><path d="M236 154C270 120 ${f1(s.gx+60)} 90 ${f1(s.gx+7)} 34" fill="none" stroke="${GK.red}" stroke-width="3.500" stroke-linecap="round"/>`:''}};

/* ===== Sinyal nerede durdu? ===== {zin:[['pil','Pil'],['nemsensor','Sensör'],['arduino','Kart'],['pompa','Pompa']], kop:[1] (kopuk bağlantı no), son:'pompa'}  tuş 'git' sinyali yollar, 'b1' bağlantıyı onarır */
OYN.sistem={yuk:ex=>ex.izle?186:252,kes:()=>182,ip:'Sinyali yolla, ışığın durduğu yere dokun.',coz:ex=>['git'].concat(ex.kop.flatMap(i=>['b'+i,'git'])),bas:ex=>({k:ex.kop.slice(),t:0,p:0,d:null,g:0}),bitti:s=>s.ok&&s.t>1.1,
 X:(ex,i)=>48+i*(264/(ex.zin.length-1)),
 parmak(s,ex,m){if(s.mesgul||ex.izle)return null;if(!s.k.length)return{x:180,y:218};return s.g||m>1?{x:(this.X(ex,s.k[0])+this.X(ex,s.k[0]+1))/2,y:92}:{x:180,y:218}},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='git'){s.mesgul=true;s.p=0;s.t=0;s.g++;s.d=null;s.ok=!s.k.length;A.ses('on');return}const i=+k[1];if(!s.g){A.de('Önce sinyali yolla, nerede durduğunu gör.');return}if(s.k.includes(i)){s.k=s.k.filter(x=>x!==i);s.d=null;A.ses('coin');A.de('Bağlantı onarıldı. Sinyali yeniden yolla.','ok')}else A.yanlis('Bu bağlantı sağlam. Işığın söndüğü yere bak.')},
 ciz(s,ex){const n=ex.zin.length,w=n>4?50:62;return dunya(252,146,'lab')+ex.zin.slice(1).map((_,i)=>{const a=this.X(ex,i)+w/2-2,b=this.X(ex,i+1)-w/2+2,o=(a+b)/2,ger=s.k.includes(i),gor=ger&&s.d===i,kop=ger&&(gor||ex.izle);return `<g ${ex.izle?'':`data-k="b${i}"`} aria-label="${ex.zin[i][1]} ile ${ex.zin[i+1][1]} arası"><rect x="${f1(o-22)}" y="58" width="44" height="72" fill="transparent"/><path d="${kop?`M${a} 92h${f1((b-a)*.3)}M${b} 92h${f1(-(b-a)*.3)}`:`M${a} 92H${b}`}" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="${kop?`M${a} 92h${f1((b-a)*.3)}M${b} 92h${f1(-(b-a)*.3)}`:`M${a} 92H${b}`}" stroke="#D65A3A" stroke-width="7" stroke-linecap="round"/>${!gor&&!kop?`<rect x="${f1(o-9)}" y="82" width="18" height="20" rx="5" fill="#8E9296" ${S2}/>`:''}${gor?`<circle cx="${f1(o)}" cy="92" r="17" fill="none" stroke="${GK.red}" stroke-width="4" class="ia-nab"/>`:''}</g>`}).join('')+
   ex.zin.map(([r,ad],i)=>{const x=this.X(ex,i),y=s.ok&&s.mesgul&&s.p>=i||s.mesgul&&s.p>=i||s.d!=null&&i<=s.d;return `<rect x="${f1(x-w/2)}" y="${92-w/2}" width="${w}" height="${w}" rx="12" fill="${y?'#FFF3C4':'#FFF8EC'}" stroke="${y?GK.ember:I}" stroke-width="3.500"/><g data-a="r${i}" transform="translate(${f1(x)} 92) scale(${n>4?.38:.48})">${iaRes(r+(s.ok&&s.p>=n-1&&i===n-1&&/^(lamba|vantilator|zil|led)$/.test(r)?':on':''))}</g>${yazi(f1(x),140,ad,{s:12.500})}<circle cx="${f1(x)}" cy="46" r="8" fill="${y?'#8FD05A':'#C9C2AE'}" ${S2}/>`}).join('')+`<g data-a="no"></g>`+(ex.izle?'':tepsi(188,56)+git(180,215,'Sinyali yolla',{w:190,h:42,kapali:s.mesgul}))},
 hareket(svg,s,dt,A,ex){const n=ex.zin.length;if(s.mesgul){const lim=s.k.length?s.k[0]+.42:n-1;if(s.p<lim){const e=Math.floor(s.p);s.p=Math.min(lim,s.p+dt*2.1);if(Math.floor(s.p)!==e){A.ses('tick');A.yenile()}}else{s.t+=dt;if(!s.duy){s.duy=1;A.ses(s.ok?'coin':'thud');A.yenile()}if(!s.ok&&s.t>.45){s.d=s.k[0];s.mesgul=false;s.duy=0;s.t=0;A.de('Sinyal burada durdu!');A.yenile();return}}}
  const g=q(svg,'no'),x=48+s.p*(264/(n-1));if(g)g.innerHTML=s.mesgul&&s.p<n-1?`<circle cx="${f1(x)}" cy="92" r="15" fill="#FFE58A" opacity=".5"/><circle cx="${f1(x)}" cy="92" r="8" fill="#FFE58A" ${S2}/>`:'';if(s.ok&&s.p>=n-1)T(q(svg,'r'+(n-1)),`translate(${f1(48+264)} ${f1(92-Math.abs(Math.sin(s.t*9))*6)}) scale(${n>4?.42:.54})`)}};

/* ================= DERSLER ================= */
const SU=[['pil','Pil'],['nemsensor','Sensör'],['arduino','Kart'],['pompa','Pompa']],LA=[['pil','Pil'],['dugme','Düğme'],['direnc','Direnç'],['lamba','Lamba']];
dersYaz('ek13',{v:2,title:'Devre Tasarımına Giriş',is:'Lehimlemeden önce tahtada dene!',ogren:[['simge:lamba','Şema: devrenin planı'],['bread','Aynı sütundaki delikler bağlı'],['led:on','Önce dene, sonra yap']],ex:[
 {t:'oyna',q:'LED\'in kısa bacağını tak, sonra pili bağla.',sahne:'bread',dir:1,arti:3,eksi:5,tip:'Mavi tel hangi sütundan çıkıyor?',neden:'Kısa bacak mavi tele bağlandı, devre tamamlandı.'},
 {t:'kelime',ad:'Breadboard',p:'Lehimsiz deneme tahtası. Aynı sütundaki delikler içeriden bağlıdır.',res:'bread'},
 {t:'sor',q:'İki bacak da aynı sütunda. LED yanar mı?',sahne:'bread',dir:1,arti:3,eksi:6,bas0:3,opts:[['evet','Evet'],['hayir','Hayır']],sabit:1,a:1,oynat:['git'],sure:900,neden:'Aynı sütun tek tel gibidir, akım LED\'in içinden geçmez.',tip:'Aynı sütundaki delikler birbirine bağlı.'},
 {t:'kelime',ad:'Şema',p:'Devrenin simgelerle çizilmiş planı. Bu simge lambadır.',res:'simge:lamba'},
 {t:'sor',q:'Maketi yapıştırmadan önce ne yaparsın?',opts:[['bread','Tahtada denerim'],['kaynak','Hemen lehimlerim']],a:0,neden:'Tahtada hatayı bulmak bir dakika sürer.',tip:'Hangisinden geri dönmek kolay?'},
 {t:'oyna',boss:true,q:'Bağlantılar değişti. LED\'i yine yak!',sahne:'bread',dir:2,arti:5,eksi:8,tip:'Mavi teli izle, hangi sütunda?',neden:'Telleri izledin, yolu sen kapattın!',sv:[{dir:1,arti:4,eksi:6},{},{dir:3,arti:6,eksi:2}]}]});

dersYaz('ek14',{v:2,title:'Elektronik Sistem Oluşturma',is:'Fesleğen tatilde de susuz kalmasın!',ogren:[['nemsensor','Sensör ölçer'],['arduino','Kart karar verir'],['pompa','Pompa sular']],ex:[
 {t:'oyna',q:'Pompa çalışmıyor. Sinyalin kesildiği yeri onar.',sahne:'sistem',zin:SU,kop:[1],tip:'Yeşil ışıkların bittiği yere bak.',neden:'Sensörün sesi artık karta ulaşıyor.'},
 {t:'kelime',ad:'Sistem',p:'Birlikte tek bir işi yapan parçalar. Biri koparsa iş durur.',sahne:'sistem',zin:SU,kop:[],oynat:['git'],sure:2600},
 {t:'sor',q:'Sensörün kartla bağlantısı koptu. Pompa çalışır mı?',sahne:'sistem',zin:SU,kop:[1],opts:['Çalışmaz','Yine de sular'],a:0,oynat:['git'],sure:1500,neden:'Kart toprağın kuruduğunu öğrenemez.',tip:'Karta haber gitmezse ne olur?'},
 {t:'sor',q:'Toprak ıslandı. Kart pompaya hangi komutu verir?',res:'saksi',opts:['“Dur”','“Daha çok sula”'],a:0,neden:'Fazla su da bitkiye zarar verir.',tip:'Islak toprağa su gerekir mi?'},
 {t:'oyna',boss:true,q:'Pompa yalnız toprak kuruyken çalışsın.',sahne:'gun',tur:'nem',alt:30,ust:60,tip:'Islak saatlerde çalışıyorsa çizgiyi indir.',neden:'Sen tatildeyken fesleğen iyi olacak!'}]});

dersYaz('ek15',{v:2,title:'Test Etme ve Geliştirme',is:'Tahmin etme, ölç!',ogren:[['olcualeti','Ölçü aleti'],['pilbos','Bitmiş pili bul'],['evet','Tek tek dene']],ex:[
 {t:'oyna',q:'Fener yanmıyor. Pilleri ölç, bitmiş olanı değiştir.',sahne:'pilolc',v:[1.5,0.3,1.4],tip:'Sağlam pil 1,5 V\'a yakın gösterir.',neden:'0,3 V gösteren pil bitmişti.'},
 {t:'kelime',ad:'Ölçü aleti',p:'Pilin gücünü volt olarak gösterir. Öbür adı multimetre.',res:'olcualeti'},
 {t:'sor',q:'Pil 1,5 V, yani dolu. Lamba hâlâ yanmıyor. Şimdi neye bakarsın?',opts:[['kablo','Kablolara'],['pil','Yine pile']],a:0,neden:'Pil sağlam çıktı, sıra bağlantılarda.',tip:'Pil sağlamsa sorun başka yerde.'},
 {t:'oyna',q:'Ölçü aletini gezdir, kopuk parçayı bul.',sahne:'ariza',parca:4,bozuk:2,tip:'Önce 9 V, sonra 0 V gördüğün yer.',neden:'Gerilim o parçada kayboldu.'},
 {t:'sor',q:'Pili, LED\'i ve kabloyu birden değiştirdin, çalıştı. Hangisi bozuktu?',res:'soruK_',opts:['Bilemem','Kesin LED'],a:0,neden:'Her seferinde tek şeyi değiştirirsen nedeni bulursun.',tip:'Üçünü birden değiştirdin.'},
 {t:'oyna',boss:true,q:'Dört pil var. Bitmiş olanı bul, değiştir.',sahne:'pilolc',v:[1.4,1.5,1.5,0.2],tip:'Hepsini tek tek ölç.',neden:'Ölçerek buldun, tahminle değil!',sv:[{v:[1.5,0.4,1.5]},{},{v:[1.5,1.4,0.9,1.5],q:'Bu kez fark az. En zayıf pili bul, değiştir.'}]}]});

dersYaz('ekg5',{v:2,title:'Görev: Bilim şenliği',gorev:{h:'Yıldız panosu',p:'Şenliğe iki saat kaldı! Karanlıkta kendi yanan yıldız panosunu yetiştir.',son:'Işıklar söndü, yıldızlar yandı. Herkes alkışladı!'},ogren:[['bread','Denedin'],['isiksensor','Karanlığı öğrettin'],['olcualeti','Arızayı buldun']],ex:[
 {t:'oyna',q:'Önce tahtada bir yıldız LED\'i yak.',sahne:'bread',dir:2,arti:4,eksi:7,tip:'Mavi telin sütununa.',neden:'İlk yıldız parladı.'},
 {t:'sor',q:'Bir LED 20 mA çekiyor. 4 yıldız kaç mA çeker?',res:'led:on',opts:['24 mA','40 mA','80 mA'],sabit:1,a:2,neden:'20 + 20 + 20 + 20 = 80 mA.',tip:'Dört tane 20 topla.'},
 {t:'oyna',q:'Yıldızlar yalnız karanlıkta yansın.',sahne:'gun',tur:'isik',alt:35,ust:50,tip:'Gündüz yanıyorsa çizgiyi indir.',neden:'Karanlığı kendisi anlıyor.'},
 {t:'oyna',q:'Pano çalışmıyor. Sinyalin kesildiği yeri onar.',sahne:'sistem',zin:[['pil','Pil'],['isiksensor','Sensör'],['arduino','Kart'],['led','Yıldız']],kop:[2],tip:'Yeşil ışıklar nerede bitiyor?',neden:'Kart yıldızlara yeniden ulaştı.'},
 {t:'oyna',boss:true,q:'İki bağlantı birden koptu! İkisini de bul.',sahne:'sistem',zin:[['pil','Pil'],['dugme','Düğme'],['isiksensor','Sensör'],['arduino','Kart'],['lamba','Pano']],kop:[0,3],tip:'Onar, sinyali tekrar gönder.',neden:'Adım adım aradın, ikisini de buldun!'}]});

kupaYaz('ek5',[
 {t:'sor',q:'Breadboard\'da aynı sütundaki delikler nasıldır?',res:'bread',opts:['Birbirine bağlı','Birbirinden ayrı'],a:0,neden:'Sütunun altında metal şerit var.'},
 {t:'oyna',q:'LED\'in kısa bacağını tak, yak.',sahne:'bread',dir:1,arti:4,eksi:7,tip:'Mavi teli izle.',neden:'Devre tamamlandı.'},
 {t:'sor',q:'Pilde 0,2 V ölçtün. Ne yaparsın?',res:'olcualeti',opts:['Pili değiştiririm','LED\'i değiştiririm'],a:0,neden:'0,2 V bitmiş pil demek.'},
 {t:'sor',q:'Sensörün kartla bağlantısı kopuk. Pompa çalışır mı?',sahne:'sistem',zin:SU,kop:[1],opts:[['evet','Evet'],['hayir','Hayır']],sabit:1,a:1,oynat:['git'],sure:1500,neden:'Haber karta ulaşmaz.'},
 {t:'oyna',q:'Biten pili bul, değiştir.',sahne:'pilolc',v:[0.4,1.5,1.4],tip:'En küçük sayı.',neden:'Bulundu.'},
 {t:'oyna',boss:true,q:'Sinyalin kesildiği iki yeri onar.',sahne:'sistem',zin:SU,kop:[0,2],tip:'Onar, yeniden yolla.',neden:'Sistem çalışıyor!'}]);

CIZGI.ekle({
ek13:['atolye',['Yapıştırdım ama yanmıyor!','tuh','sad','s',['led 250 1.15 tit']],['Önce tahtada deneyelim!','tik','cheer','s',['bread 210 1.15 zip','led:on 320 .8 zip']]],
ek14:['bahce',['Tatildeyim, fesleğen kurudu!','tuh','sad','s',['saksi 250 1.1 tit']],['Kendi kendini sulasın!','virr','cheer','s',['nemsensor 176 .75 zip','arduino 250 .75 zip','pompa 324 .75 zip']]],
ek15:['gece',['Fener neden yanmıyor?','tik','think','s',['fener 206 1 tit','soruK_ 312 .7 zip']],['Ölçelim, bulalım!','oldu','cheer','s',['olcualeti 200 1.05 zip','fener:on 312 .95 zip']]],
ekg5:['gece',['Şenliğe iki saat kaldı!','davul','wow','s',['saat 250 1.1 sal']],['Yıldızlar yansın!','geri','cheer','s',['yildiz 176 .7 zip','yildiz 250 .9 zip','yildiz 324 .7 zip']],'Karanlıkta parlayan panoyu yetiştir!']});
})();
