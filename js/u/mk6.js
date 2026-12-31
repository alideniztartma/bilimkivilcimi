/* #BilimKıvılcımı · Mekanik 6. ünite (mk6): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Yeni sahneler: turyol (teker bir turda ne kadar gider), kolrobot (robot kolu öne uzanır, karşı ağırlık dengeler) */
'use strict';
(function(){
const dersYaz=(id,d)=>{izlet(d.ex);window.dersYaz(id,d)},kupaYaz=(u,L)=>window.kupaYaz(u,izlet(L));
const {I,S2,S3,cl,q,T,yazi,Anka,golge,dunya,tepsi,etiket,tus,git}=OC;

/* ===== Teker yolu ===== {bir:30 (cm, bir tur), tur?:3 (izletme), hedef?:120 (cm; kaç tur gerekir)}  her turda yola iz basar */
OYN.turyol={yuk:ex=>ex.hedef?296:222,kes:()=>216,ip:'Kaç tur atsın? Seç, sonra yürüt.',
 coz:ex=>ex.hedef?Array(ex.hedef/ex.bir-1).fill('art').concat('git'):['git'],
 bas:ex=>({n:ex.tur||1,t:0,d:0}),bitti:s=>s.ok&&s.d>=s.n&&s.son>.5,
 parmak(s,ex,m){if(s.mesgul)return null;if(!ex.hedef)return{x:70,y:130};const g=ex.hedef/ex.bir;return s.n===g&&(m||s.el)?{x:306,y:256}:s.el&&m<2?null:{x:s.n<g?206:62,y:256}},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='git'){s.mesgul=true;s.d=0;s.son=0;s.ok=!ex.hedef||s.n*ex.bir===ex.hedef;A.ses('whoosh');return}s.el=1;s.n=cl(s.n+(k==='art'?1:-1),1,6);A.ses('tick')},
 ciz(s,ex){const w=46,n=6;return dunya(296,166,'saha')+Array.from({length:n+1},(_,i)=>`<path d="M${50+i*w} 166v${i%1?8:14}" stroke="${I}" stroke-width="3"/>`+(i&&i<=n?yazi(50+i*w,196,i*ex.bir,{s:13}):'')).join('')+yazi(24,196,'cm',{s:13})+
  (ex.hedef?`<g transform="translate(${50+ex.hedef/ex.bir*w} 166)"><path d="M0 0V-86" stroke="${I}" stroke-width="6"/><path d="M0 -86h34l-9 13 9 13h-34Z" fill="${GK.ember}" ${S3}/></g>`:'')+`<g data-a="iz"></g><g ${ex.hedef?'':'data-k="git" aria-label="Tekeri yürüt"'}><g data-a="tk"><circle r="33" fill="#3A392F" ${S3}/><circle r="21" fill="${GK.steel}" ${S2}/><path d="M0 -19V19M-19 0H19" stroke="${I}" stroke-width="4"/><circle cy="27" r="5" fill="${GK.ember}" stroke="#fff" stroke-width="2"/></g></g>`+
  (ex.hedef?tepsi(216,72)+tus('azal',62,252,70,48,'−',{s:24,ad:'Bir tur azalt'})+yazi(134,247,s.n,{s:28})+yazi(134,272,'tur',{s:14})+tus('art',206,252,70,48,'+',{s:24,ad:'Bir tur ekle'})+git(304,252,'Yürüt',{w:88,h:50,kapali:s.mesgul}):'')},
 hareket(svg,s,dt,A,ex){const w=46;if(s.mesgul){const e=s.d;s.d=Math.min(s.n,s.d+dt*1.7);if(Math.floor(s.d)>Math.floor(e)){A.ses('thud')}if(s.d>=s.n){s.son=(s.son||0)+dt;if(!s.ok&&s.son>.8){const f=s.n*ex.bir<ex.hedef;s.mesgul=false;s.d=0;A.yanlis(`${s.n} tur ${s.n*ex.bir} cm etti. ${f?'Bayrağa yetişmedi.':'Bayrağı geçti.'}`);A.yenile();return}}}
  T(q(svg,'tk'),`translate(${(50+s.d*w).toFixed(1)} 133) rotate(${(s.d*360).toFixed(0)})`);const g=q(svg,'iz');if(g)g.innerHTML=Array.from({length:Math.floor(s.d)},(_,i)=>`<path d="M${50+i*w+3} 163h${w-6}" stroke="${i%2?GK.blue:GK.ember}" stroke-width="7" stroke-linecap="round"/>`).join('')+`<circle cx="50" cy="164" r="4.500" fill="${GK.ember}" stroke="#fff" stroke-width="1.500"/>`}};

/* ===== Kollu robot ===== {uzun:1|2 (kolun boyu), yuk2:kaç kutu, arka:kaç ağırlık, sec?:1 (ağırlığı sen koy)}  tuş 'uzat': kol yükü öne uzatır */
OYN.kolrobot={yuk:ex=>ex.sec?298:232,kes:()=>220,ip:'Arkaya ağırlık koy, sonra kolu uzat.',ger:ex=>ex.yuk2*ex.uzun,
 coz(ex){return ex.sec?Array(this.ger(ex)).fill('koy').concat('uzat'):['uzat']},bas:ex=>({w:ex.arka||0,t:0,u:0,e:0}),bitti:s=>s.ok&&s.t>1.6,
 parmak(s,ex,m){if(s.mesgul)return null;if(!ex.sec)return{x:180,y:120};return s.w<this.ger(ex)&&(m||!s.w)?{x:66,y:256}:s.w>=this.ger(ex)||m>1?{x:300,y:256}:null},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='uzat'){s.mesgul=true;s.t=0;const f=this.ger(ex)-s.w;s.f=f;s.ok=Math.abs(f)<=0||!f;if(ex.izle)s.ok=!f;A.ses('whoosh');return}s.w=cl(s.w+(k==='koy'?1:-1),0,5);A.ses(k==='koy'?'thud':'pick')},
 ciz(s,ex){return dunya(298,206,'atolye')+`<g data-a="rb"><path data-a="kol" d="" stroke="${I}" stroke-width="17" stroke-linecap="round"/><path data-a="kol2" d="" stroke="${GK.ember}" stroke-width="10" stroke-linecap="round"/><g data-a="yk">${Array.from({length:ex.yuk2},(_,i)=>`<rect x="-15" y="${4+i*24}" width="30" height="24" rx="3" fill="${GK.gold}" ${S3}/>`).join('')}</g><rect x="-34" y="-108" width="56" height="78" rx="9" fill="${GK.blue}" ${S3}/><circle cx="-14" cy="-86" r="7" fill="${GK.yellow}" ${S2}/><circle cx="8" cy="-86" r="7" fill="${GK.yellow}" ${S2}/><path d="M-12 -68q8 7 16 0" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"/>
   <rect x="-62" y="-34" width="104" height="18" rx="6" fill="${GK.steelD}" ${S3}/>${Array.from({length:s.w},(_,i)=>`<rect x="-60" y="${-52-i*16}" width="24" height="16" rx="3" fill="#5B6670" ${S3}/>`).join('')}<circle cx="-40" cy="-13" r="13" fill="#3A392F" ${S3}/><circle cx="24" cy="-13" r="13" fill="#3A392F" ${S3}/></g>`+
  (ex.sec?tepsi(218,72)+tus('koy',74,254,104,50,'+ Ağırlık',{s:14,ad:'Arkaya ağırlık koy'})+tus('al',176,254,76,50,'− Al',{s:14,ad:'Ağırlık al'})+git(290,254,'Kolu uzat',{w:110,h:50,s:15,kapali:s.mesgul}).replace('data-k="git"','data-k="uzat"'):`<g data-k="uzat" aria-label="Kolu uzat"><rect x="70" y="80" width="220" height="130" fill="transparent"/></g>`)},
 hareket(svg,s,dt,A,ex){if(s.mesgul){s.t+=dt;s.u=cl(s.t/.7,0,1);if(s.u>=1&&s.f){s.v=(s.v||0)+dt*220;const lim=s.f>0?64:40;if(s.e<lim){s.e=Math.min(lim,s.e+s.v*dt);if(s.e>=lim&&!s.duy){s.duy=1;A.ses('thud')}}else if(s.t>2.3){const f=s.f;Object.assign(s,{mesgul:false,t:0,u:0,e:0,v:0,duy:0});A.yanlis(f>0?'Robot öne devrildi. Arkaya biraz daha ağırlık lazım.':'Arka çok ağır oldu, robot geriye yattı.');A.yenile();return}}}
  const L=36+s.u*ex.uzun*44,a=s.f>0?s.e:-s.e,x0=s.f>0?162+30:162-46;T(q(svg,'rb'),`translate(162 206) ${s.e?`rotate(${a.toFixed(1)} ${s.f>0?30:-46} 0)`:''}`);['kol','kol2'].forEach(k=>{const e=q(svg,k);if(e)e.setAttribute('d',`M14 -96L${(14+L).toFixed(1)} -112`)});T(q(svg,'yk'),`translate(${(14+L).toFixed(1)} -112)`)}};

/* ================= DERSLER ================= */
const EH=[['evet','Evet'],['hayir','Hayır']],TK=['..*','.R.','...'];
dersYaz('mkr1',{v:2,title:'Sürüş Sistemi',is:'İki motorla robotu her yere sür!',ogren:[['ok:yukari','İkisi ileri: düz'],['donsag','Zıt yön: döner'],['teker','Tur yolu verir']],ex:[
 {t:'oyna',q:'İki motoru da ileri çalıştır, robot yıldıza ulaşsın.',sahne:'tank',yon:0,en:2,harita:['.*.','...','.R.'],tip:'İki yan aynı yönde dönerse robot düz gider.',neden:'İki yan birlikte döndü, robot düz gitti.'},
 {t:'sor',q:'Sol motor ileri, sağ motor geri dönüyor. Robot ne yapar?',sahne:'tank',yon:0,en:9,harita:TK,kur:['Lu','Rd'],kes:222,opts:[['ok:yukari','Düz gider'],['donsag','Sağa döner'],['donsol','Sola döner']],sabit:1,a:1,oynat:['git'],sure:1300,neden:'Sol yan öne, sağ yan arkaya gitti. Robot yerinde sağa döndü.',tip:'Sol omzunu öne, sağ omzunu arkaya it. Nereye döndün?'},
 {t:'kelime',ad:'Yerinde dönüş',p:'İki teker aynı hızda, ters yönlerde dönerse robot yerinde döner.',sahne:'tank',yon:0,en:9,harita:TK,oynat:['Ld','Ru','git'],sure:1300},
 {t:'sor',q:'Teker bir turda 30 cm ilerliyor. 3 turda kaç cm ilerler?',sahne:'turyol',bir:30,tur:3,opts:['33 cm','60 cm','90 cm'],sabit:1,a:2,oynat:['git'],sure:2600,neden:'30 + 30 + 30 = 90 cm.',tip:'Her tur yola bir iz daha ekler.'},
 {t:'oyna',q:'Bayrak 200 cm ötede. Teker kaç tur atsın?',sahne:'turyol',bir:50,hedef:200,tip:'50, 100, 150... Bayrağa kadar say.',neden:'4 × 50 = 200 cm. Tam bayrakta durdu.',sv:[{bir:50,hedef:150,q:'Bayrak 150 cm ötede. Teker kaç tur atsın?',neden:'3 × 50 = 150 cm.'},{bir:50,hedef:200},{bir:40,hedef:200,q:'Bayrak 200 cm ötede. Teker kaç tur atsın?',tip:'40, 80, 120... Bayrağa kadar say.',neden:'5 × 40 = 200 cm.'}]},
 {t:'oyna',boss:true,q:'Engellerin çevresinden dolaş, yıldıza ulaş.',sahne:'tank',yon:0,en:5,harita:['..*','.##','R..'],tip:'Önce ileri, köşede yerinde dön.',neden:'Dönüşleri iki motorla sen yaptın!'}]});

dersYaz('mkr2',{v:2,title:'Toplayıcı',is:'Robot yerden topu nasıl kapar?',ogren:[['silindir','Zıt dönen silindirler'],['top','İçeri ya da dışarı'],['dur','Önce gücü kes']],ex:[
 {t:'oyna',q:'Silindirleri çevir, topu içeri al.',sahne:'silindir',is:'al',hiz:false,tip:'Topa değen iki yüzey de içeri doğru aksın.',neden:'Zıt dönen silindirler topu birlikte içeri itti.'},
 {t:'kelime',ad:'Toplayıcı',p:'Zıt dönen silindirlerle topu robotun içine çeker.',sahne:'silindir',is:'al',hiz:false,oynat:['Ut','As','git'],sure:2200},
 {t:'sor',q:'İki silindir de aynı yöne dönüyor. Top içeri girer mi?',sahne:'silindir',is:'al',hiz:false,kur:['Us','As'],kes:216,opts:EH,sabit:1,a:1,oynat:['git'],sure:1700,neden:'Biri içeri, öteki dışarı itti. Top yerinde döndü.',tip:'Topa değen iki yüzey aynı yana mı gidiyor?'},
 {t:'sor',q:'İki silindiri de ters çevirdik. Top ne yapar?',sahne:'silindir',is:'at',hiz:false,kur:['Us','At'],kes:216,opts:['İçeri girer','Dışarı fırlar'],a:1,oynat:['git'],sure:1700,neden:'Yönler ters dönünce top da ters yöne gitti.',tip:'İçeri alan dönüşün tam tersi.'},
 {t:'sor',q:'Top silindirde sıkıştı. İlk ne yaparsın?',guvenlik:true,opts:[['dugme','Gücü keserim'],['parmak','Elimi uzatırım']],a:0,neden:'Dönen silindir parmağı içeri çeker. Önce güç kesilir, sonra bir büyükle çıkarılır.',tip:'Silindir dönerken el uzatılmaz.'},
 {t:'oyna',boss:true,q:'Pas zamanı! Topu dışarı hızla fırlat.',sahne:'silindir',is:'at',hiz:true,tip:'İçeri alan yönlerin tersini seç, hızlıya bas.',neden:'Ters yön ve hız: harika pas!'}]});

dersYaz('mkr3',{v:2,title:'Kol ve Asansör',is:'Robot ağır kutuyu yükseğe nasıl taşır?',ogren:[['kol','Kol bir kaldıraç'],['tas','Karşı ağırlık'],['asansor','Asansör']],ex:[
 {t:'oyna',q:'Arkaya ağırlık koy, kol uzanınca robot devrilmesin.',sahne:'kolrobot',uzun:1,yuk2:2,sec:1,tip:'Öndeki iki kutuya karşı arkada ne olmalı?',neden:'Arkadaki ağırlık öndeki yükü dengeledi.'},
 {t:'sor',q:'Arkada hiç ağırlık yok. Kol uzanınca ne olur?',sahne:'kolrobot',uzun:2,yuk2:1,arka:0,opts:['Öne devrilir','Sapasağlam durur'],a:0,oynat:['uzat'],sure:2000,neden:'Yük öne gitti, onu tutacak ağırlık yoktu.',tip:'Kol uzadıkça yük tekerleklerin önüne geçer.'},
 {t:'kelime',ad:'Karşı ağırlık',p:'Öbür yana konur, yükü dengeler, motorun işi kolaylaşır.',sahne:'kolrobot',uzun:1,yuk2:1,arka:1,oynat:['uzat'],sure:1700},
 {t:'kelime',ad:'Asansör',p:'Yükü ip ya da zincirle dümdüz yukarı taşır.',res:'asansor'},
 {t:'sor',q:'Asansörde 8 N ağırlığındaki yükü iki ip taşıyor. Kaç N yeter?',sahne:'palanga',izle:1,n:2,yuk:8,opts:['4 N','8 N','16 N'],sabit:1,a:0,oynat:['ip'],sure:1900,neden:'8 ÷ 2 = 4 N. İpler yükü paylaştı.',tip:'Yükü ip sayısına böl.'},
 {t:'oyna',boss:true,q:'Kol iki kat uzadı ve iki kutu taşıyor. Robotu dengele.',sahne:'kolrobot',uzun:2,yuk2:2,sec:1,tip:'Kol iki kat uzunsa her kutu iki ağırlık ister.',neden:'Uzak yük daha çok devirir. Dört ağırlık tam yetti.'}]});

dersYaz('mkrg',{v:2,title:'Görev: Maç robotu',gorev:{h:'Maç robotu',p:'Final maçı bugün. Robot topa sürecek, topu kapacak, sepete koyacak.',son:'Maç bitti, kupa sizin!'},ogren:[['donsag','Sürdün'],['silindir','Topladın'],['asansor','Yükselttin']],ex:[
 {t:'oyna',q:'Engellere çarpmadan topa git.',sahne:'tank',yon:0,en:6,harita:['.*','.#','R.'],tip:'Düz git, köşede yerinde dön.',neden:'Robot topun başında!'},
 {t:'oyna',q:'Topu yakala. Silindirlerin yönünü ve hızını seç.',sahne:'silindir',is:'al',hiz:true,tip:'İki yüzey de içeri aksın.',neden:'Top robotun içinde!'},
 {t:'sor',q:'Sepet 6 m uzakta. Robot saniyede 2 m gidiyor. Kaç saniyede ulaşır?',res:'saat',opts:['3 saniye','4 saniye','12 saniye'],sabit:1,a:0,neden:'2 + 2 + 2 = 6 m. Üç saniyede varır.',tip:'2, 4, 6... Kaç kez saydın?'},
 {t:'sor',q:'Robotun kolu topla öne uzanıyor, arkada ağırlık var. Devrilir mi?',sahne:'kolrobot',uzun:1,yuk2:1,arka:1,opts:['Devrilir','Dengede kalır'],a:1,oynat:['uzat'],sure:1600,neden:'Karşı ağırlık yükü dengeledi.',tip:'Önde bir kutu, arkada bir ağırlık.'},
 {t:'oyna',boss:true,q:'Asansör geç kaldı. Çıkış dişlisini 3 kat hızlandır!',sahne:'dislioran',motor:48,hedef:3,secim:[12,16,24],ne:'hizli',tip:'Hızlanmak için çıkış dişlisi küçülür: 48 ÷ 3.',neden:'16 dişli çıkış 3 kat hızlı döndü. Sayı oldu!'}]});

kupaYaz('mk6',[
 {t:'sor',q:'İki motor da ileri dönüyor. Robot ne yapar?',sahne:'tank',yon:0,en:9,harita:TK,kur:['Lu','Ru'],kes:222,opts:[['ok:yukari','Düz gider'],['donsag','Sağa döner'],['donsol','Sola döner']],sabit:1,a:0,oynat:['git'],sure:1300,neden:'İki yan birlikte döndü.'},
 {t:'sor',q:'Teker bir turda 20 cm ilerliyor. 4 turda kaç cm ilerler?',sahne:'turyol',bir:20,tur:4,opts:['24 cm','60 cm','80 cm'],sabit:1,a:2,oynat:['git'],sure:3200,neden:'4 × 20 = 80 cm.'},
 {t:'sor',q:'Silindirler topu dışarı itiyor. İçeri almak için ne yaparsın?',res:'silindir',opts:['İkisini de ters çeviririm','İkisini de hızlandırırım'],a:0,neden:'Silindirler ters dönünce top içeri girer.'},
 {t:'sor',q:'Top silindirlerde sıkıştı. Önce ne yaparsın?',guvenlik:true,opts:[['dugme','Gücü keserim'],['parmak','Elimi uzatırım']],a:0,neden:'Önce güç kesilir.'},
 {t:'sor',q:'Arkada ağırlık yok, kol öne uzandı. Ne olur?',sahne:'kolrobot',uzun:2,yuk2:2,arka:0,opts:['Dik durur','Öne devrilir'],a:1,oynat:['uzat'],sure:2000,neden:'Öndeki yük ağır bastı.'},
 {t:'oyna',boss:true,q:'Robotu dengele, kolu uzat.',sahne:'kolrobot',uzun:1,yuk2:3,sec:1,tip:'Her kutuya bir ağırlık.',neden:'Üç kutu, üç ağırlık!'}]);

CIZGI.ekle({
mkr1:['saha',['Robot hep düz gidiyor!','gum','wow','s',['robot 216 1 tit','tas 314 .7']],['Döndürmeyi öğretelim!','vij','cheer','s',['donsol 186 .7 zip','robot 250 .85','donsag 318 .7 zip']]],
mkr2:['saha',['Top yerde kaldı!','yuvar','think','s',['robot 206 .9','top 306 .62']],['Bir toplayıcı takalım!','virr','cheer','s',['silindir 206 1 zip','top 312 .62 zip']]],
mkr3:['saha',['Kutuyu kaldırınca devrildi!','gum','wow','s',['robot 220 .95 tit 120 62','kutu 318 .6']],['Arkasına ağırlık koyalım!','oldu','cheer','s',['tas 180 .6','robot 244 .9 zip','kutu 320 .6 - 92']]],
mkrg:['saha',['Maç başlıyor!','davul','cheer','s',['robot 206 .95 zip','bayrak 306 .9 sal']],['Robot, topa!','vij','wow','s',['robot 186 .85','kol 254 .8','top 322 .55 zip']],'Topu kap, sepete yetiştir!']});
})();
