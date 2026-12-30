/* #BilimKıvılcımı · Elektronik 4. ünite (ek4): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Yeni sahneler: algi (ışığı, uzaklığı, sıcaklığı değiştir, sensörün sayısını izle), duvar (robota doğru sensörü tak), fren (freni ne kadar önceden yapmalı) */
'use strict';
(function(){
const dersYaz=(id,d)=>{izlet(d.ex);window.dersYaz(id,d)},kupaYaz=(u,L)=>window.kupaYaz(u,izlet(L));
const {I,S2,S3,cl,f1,q,T,yazi,Anka,golge,dunya,tepsi,etiket,tus,git,ekran}=OC;
const robot=(x,y,k,sen,o)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${k||1}) rotate(${f1((o&&o.r)||0)})"><circle cx="-20" cy="-9" r="10" fill="#3A392F" ${S3}/><circle cx="18" cy="-9" r="10" fill="#3A392F" ${S3}/><rect x="-36" y="-62" width="66" height="48" rx="11" fill="${GK.olive}" ${S3}/><circle cx="-14" cy="-40" r="8" fill="${GK.yellow}" ${S2}/><circle cx="10" cy="-40" r="8" fill="${GK.yellow}" ${S2}/><circle cx="-12" cy="-40" r="3" fill="${I}"/><circle cx="12" cy="-40" r="3" fill="${I}"/><path d="${(o&&o.r)?'M-10 -24q8 -7 16 0':'M-10 -26q8 6 16 0'}" fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round"/>${sen?`<g transform="translate(37 -38) scale(.36)">${iaRes(sen)}</g>`:`<rect x="26" y="-50" width="20" height="24" rx="5" fill="#FBF6EA" stroke="${GK.ember}" stroke-width="3" stroke-dasharray="5 4"/>`}</g>`;
const duvarC=(x,y)=>`<rect x="${x}" y="${y-92}" width="34" height="92" rx="3" fill="${GK.rust}" ${S3}/>${[0,1,2,3].map(i=>`<path d="M${x} ${y-23-i*23}h34M${x+(i%2?11:22)} ${y-23*(i+1)}v23" stroke="${I}" stroke-width="2" opacity=".6"/>`).join('')}`;

/* ===== Sensörün sayısı ===== {tur:'isik'|'mesafe'|'isi', bas0:1..6, hedef?:[alt,ust]}  dünya 6 kademe; tuş azal/art */
const TUR={isik:{ad:'Işık',b:'',res:'isiksensor',v:p=>[4,20,38,60,80,96][p-1],sol:'Bulut',sag:'Güneş'},mesafe:{ad:'Uzaklık',b:' cm',res:'mesafesensor',v:p=>p*10,sol:'Yaklaş',sag:'Uzaklaş'},isi:{ad:'Sıcaklık',b:' °C',res:'isisensor',v:p=>[12,18,24,30,38,46][p-1],sol:'Soğut',sag:'Isıt'}};
OYN.algi={yuk:ex=>ex.izle?206:276,kes:()=>202,ip:'Düğmelere bas, sayının değişimini izle.',v:(s,ex)=>TUR[ex.tur].v(s.p),
 coz(ex){const d=[1,2,3,4,5,6].filter(p=>{const v=TUR[ex.tur].v(p);return v>=ex.hedef[0]&&v<=ex.hedef[1]}).sort((a,b)=>Math.abs(a-ex.bas0)-Math.abs(b-ex.bas0))[0];return Array(Math.abs(d-ex.bas0)).fill(d>ex.bas0?'art':'azal')},
 bas:ex=>({p:ex.bas0,g:ex.bas0,n:TUR[ex.tur].v(ex.bas0),t:0}),bitti(s,ex){if(!ex.hedef)return false;const v=this.v(s,ex);return v>=ex.hedef[0]&&v<=ex.hedef[1]&&s.t>.9},
 parmak(s,ex,m){if(ex.izle||s.el&&m<1)return null;const v=this.v(s,ex);return v<ex.hedef[0]?{x:276,y:238}:v>ex.hedef[1]?{x:84,y:238}:null},
 dokun(s,k,A,ex){const e=s.p;s.p=cl(s.p+(k==='art'?1:-1),1,6);if(e===s.p)return;s.el=1;s.t=0;A.ses('pick')},
 ciz(s,ex){const K=TUR[ex.tur];return dunya(276,168,ex.tur==='isi'?'lab':ex.tur==='mesafe'?'atolye':'bahce')+`<g data-a="dn"></g><rect x="14" y="12" width="132" height="62" rx="12" fill="${GK.steelD}" ${S3}/><g data-a="ek"></g>${yazi(80,68,K.ad,{s:12,c:'#fff'})}`+(ex.izle?'':(ex.hedef?etiket(80,94,`İstenen: ${ex.hedef[0]===0?ex.hedef[1]+' altı':ex.hedef[1]>=100?ex.hedef[0]+' üstü':ex.hedef.join('-')}`,{s:12}):'')+tepsi(204,66)+tus('azal',96,236,140,46,'◀ '+K.sol,{s:15,ad:K.sol})+tus('art',264,236,140,46,K.sag+' ▶',{s:15,ad:K.sag}))},
 hareket(svg,s,dt,A,ex){const K=TUR[ex.tur],v=K.v(s.p);s.t+=dt;s.g+=(s.p-s.g)*Math.min(1,dt*7);s.n+=(v-s.n)*Math.min(1,dt*9);const e=q(svg,'ek'),tx=Math.round(s.n)+K.b;if(e&&s.tx!==tx||!e.firstChild){s.tx=tx;e.innerHTML=ekran(80,36,112,36,tx,{s:21})}
  const u=(s.g-1)/5,d=q(svg,'dn');if(!d)return;d.innerHTML=ex.tur==='isik'?`<rect width="360" height="168" fill="#2C3452" opacity="${f1((1-u)*.5)}"/><circle cx="266" cy="50" r="${f1(24+u*6)}" fill="#FBD36A" ${S3}/>${u>.4?Array.from({length:8},(_,i)=>`<path d="M266 ${f1(50-38)}v-${f1(6+u*10)}" transform="rotate(${i*45+s.t*8} 266 50)" stroke="#FBD36A" stroke-width="6" stroke-linecap="round"/>`).join(''):''}<g transform="translate(${f1(266+u*120)} 58)"><path d="M-44 20Q-62 18 -58 0Q-54 -14 -38 -12Q-32 -34 -8 -30Q14 -40 26 -18Q48 -20 48 2Q48 20 30 20Z" fill="#C9D2D8" ${S3}/></g><g transform="translate(180 150) scale(.8)">${iaRes('isiksensor')}</g>`
   :ex.tur==='mesafe'?duvarC(304,168)+robot(246-u*150,168,.95,'mesafesensor')+`<path d="M${f1(290-u*150)} 178H302" stroke="${GK.ember}" stroke-width="5"/><path d="M${f1(290-u*150)} 172v12M302 172v12" stroke="${GK.ember}" stroke-width="5"/>${[0,1,2].map(i=>{const w=((s.t*.9+i/3)%1),X=292-u*150+(300-(292-u*150))*w;return `<path d="M${f1(X)} 124q7 9 0 18" fill="none" stroke="${GK.blue}" stroke-width="4" stroke-linecap="round" opacity="${f1(1-w*.6)}"/>`}).join('')}`
   :`<g transform="translate(290 126) scale(${f1(.45+u*.75)})">${iaRes(u>.12?'ates':'kartane_')}</g><g transform="translate(190 128)">${iaRes('isisensor')}</g>`}};

/* ===== Robota sensör tak ===== {sec:['mikrofon','mesafesensor','isisensor'], dogru:1} */
const SAD={mikrofon:'Ses',mesafesensor:'Uzaklık',isisensor:'Sıcaklık',isiksensor:'Işık',nemsensor:'Nem',dokunmasensor:'Dokunma'};
OYN.duvar={yuk:ex=>ex.izle?200:280,kes:()=>196,ip:'Bir sensör tak, sonra robotu yürüt.',coz:ex=>['s'+ex.dogru,'git'],bas:ex=>({s:ex.takili!=null?ex.takili:-1,t:0,x:0}),bitti:s=>s.ok&&s.t>2,
 parmak(s,ex,m){return s.mesgul||ex.izle?null:s.s===ex.dogru?{x:304,y:240}:m>1||s.s<0?{x:58+ex.dogru*80,y:240}:null},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='git'){if(s.s<0){A.de('Önce bir sensör tak.');return}s.mesgul=true;s.t=0;s.duy=0;s.ok=s.s===ex.dogru;A.ses('motor');return}s.s=+k[1];A.ses('on')},
 ciz(s,ex){return dunya(280,164,'atolye')+duvarC(304,164)+`<g data-a="rb"></g>`+(ex.izle?'':tepsi(204,68)+ex.sec.map((r,i)=>tus('s'+i,58+i*80,238,74,54,SAD[r],{on:s.s===i,s:12,ad:SAD[r]+' sensörü',ic:`<g transform="translate(0 -7) scale(.36)">${iaRes(r)}</g>`})).join('')+git(304,238,'Yürü',{w:74,h:50,kapali:s.mesgul}))},
 hareket(svg,s,dt,A,ex){if(s.mesgul)s.t+=dt;const ok=s.ok,son=ok?196:262,x=s.mesgul?Math.min(son,64+s.t*(ok?Math.max(40,130-Math.max(0,s.t-.7)*60):150)):64,vur=!ok&&s.mesgul&&x>=son,g=q(svg,'rb');if(vur&&!s.duy){s.duy=1;A.ses('thud')}if(ok&&x>=son&&!s.duy){s.duy=1;A.ses('coin')}
  if(g)g.innerHTML=golge(x,166,34)+robot(vur?x-Math.min(12,(s.t-1.32)*60):x,164,1,s.s<0?null:ex.sec[s.s],{r:vur?-9:0})+(s.mesgul&&ok?[0,1,2].map(i=>{const w=(s.t*1.1+i/3)%1;return `<path d="M${f1(x+44+w*(256-x))} ${f1(116)}q7 9 0 18" fill="none" stroke="${GK.blue}" stroke-width="4" stroke-linecap="round" opacity="${f1(1-w*.6)}"/>`}).join(''):'')+(vur?`<path d="M296 92l5 12 13 -5 -5 13 12 6 -13 5 5 13 -13 -6 -6 12 -4 -14 -13 3 8 -11 -11 -8 14 -2Z" fill="${GK.yellow}" ${S3}/>`:'')+(ok&&x>=son?etiket(x,82,'Duvar var, duruyorum!',{s:12}):'');
  if(s.mesgul&&!ok&&s.t>2.2){const r=ex.sec[s.s];Object.assign(s,{mesgul:false,t:0});A.yanlis(`${SAD[r]} sensörü duvarın uzaklığını ölçemez.`);A.yenile()}}};

/* ===== Fren ===== {kay:8, sec:[5,20,60], dogru:1, ...}  freni o uzaklıkta yapar, kay kadar kayar */
OYN.fren={yuk:ex=>ex.izle?206:280,kes:()=>200,ip:'Frenin başlayacağı uzaklığı seç.',coz:ex=>['f'+ex.dogru,'git'],bas:ex=>({f:ex.bas0!=null?ex.bas0:-1,t:0,x:80,y:0}),bitti:s=>s.ok&&s.dur>1,
 parmak(s,ex,m){return s.mesgul||ex.izle?null:s.f===ex.dogru?{x:304,y:240}:m>1||s.f<0?{x:58+ex.dogru*80,y:240}:null},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='git'){if(s.f<0){A.de('Önce bir uzaklık seç.');return}Object.assign(s,{mesgul:true,t:0,x:80,dur:0,duy:0,ok:s.f===ex.dogru});A.ses('motor');return}s.f=+k[1];A.ses('pick')},
 ciz(s,ex){const P=v=>292-v*2.9;return dunya(280,160,'saha')+duvarC(304,160)+[0,20,40,60,80].map(v=>`<path d="M${f1(P(v)+12)} 160v9" stroke="${I}" stroke-width="3"/>${yazi(f1(P(v)+12),186,v,{s:12})}`).join('')+yazi(338,186,'cm',{s:12})+`<g data-a="rb"></g>`+(s.f>=0?`<path d="M${f1(P(ex.sec[s.f])+12)} 160V96" stroke="${GK.red}" stroke-width="4" stroke-dasharray="7 5"/>${etiket(f1(P(ex.sec[s.f])+12),84,'Fren!',{s:12})}`:'')+etiket(84,24,`Kayma: ${ex.kay} cm`,{s:13})+(ex.izle?'':tepsi(204,68)+ex.sec.map((r,i)=>tus('f'+i,58+i*80,238,72,50,r+' cm',{on:s.f===i,s:15,ad:r+' santimetrede fren'})).join('')+git(304,238,'Sür',{w:74,h:50,kapali:s.mesgul}))},
 hareket(svg,s,dt,A,ex){const P=v=>292-v*2.9,F=s.f<0?0:ex.sec[s.f],son=F-ex.kay;if(s.mesgul&&s.t!=null){s.t+=dt;if(s.x>F)s.x=Math.max(F,s.x-dt*52);else if(s.x>Math.max(0,son)){if(!s.fr){s.fr=1;A.ses('whoosh')}s.x=Math.max(Math.max(0,son),s.x-dt*Math.max(6,(s.x-son)*4))}else{if(!s.duy){s.duy=1;A.ses(son<=0?'thud':s.ok?'coin':'pick')}s.dur+=dt;if(!s.ok&&s.dur>1.2){Object.assign(s,{mesgul:false,x:80,t:0,fr:0});A.yanlis(son<=0?'Geç fren yaptı, kayıp duvara çarptı.':`Çok erken durdu, duvara ${son} cm kaldı.`);A.yenile();return}}}
  const vur=s.mesgul&&son<=0&&s.x<=0,g=q(svg,'rb');if(g)g.innerHTML=golge(P(s.x)-28,162,32)+robot(P(s.x)-28,160,1,'mesafesensor',{r:vur?-8:0})+(s.fr&&s.x>Math.max(0,son)+.5?`<path d="M${f1(P(s.x)-70)} 152h-22M${f1(P(s.x)-74)} 142h-14" stroke="${GK.steelD}" stroke-width="5" stroke-linecap="round"/>`:'')+(vur?`<path d="M296 92l5 12 13 -5 -5 13 12 6 -13 5 5 13 -13 -6 -6 12 -4 -14 -13 3 8 -11 -11 -8 14 -2Z" fill="${GK.yellow}" ${S3}/>`:s.duy&&son>0?etiket(f1((P(son)+300)/2+4),130,son+' cm',{s:12}):'')}};

/* ================= DERSLER ================= */
dersYaz('ek10',{v:2,title:'Sensörleri Tanıyalım',is:'Robotun gözü kulağı nerede?',ogren:[['mesafesensor','Uzaklığı ölçer'],['isiksensor','Işığı ölçer'],['mikrofon','Sesi duyar']],ex:[
 {t:'oyna',q:'Robot duvara çarpmasın. Doğru sensörü tak.',sahne:'duvar',sec:['mikrofon','mesafesensor','isisensor'],dogru:1,tip:'Duvarın uzaklığını hangisi ölçer?',neden:'Uzaklık sensörü duvarı fark etti, robot durdu.'},
 {t:'kelime',ad:'Sensör',p:'Çevreyi ölçer, sonucu elektrik sinyaline çevirir.',sahne:'algi',tur:'mesafe',bas0:5,oynat:['azal','azal','azal'],ara:450,sure:900},
 {t:'sor',q:'Kapı biri yaklaşınca kendi kendine açılıyor. Hangi sensör?',opts:[['mesafesensor','Uzaklık sensörü'],['isisensor','Sıcaklık sensörü'],['nemsensor','Nem sensörü']],a:0,neden:'Yaklaşan kişi uzaklığı azaltır, sensör bunu görür.',tip:'Kapı neyi fark ediyor?'},
 {t:'sor',q:'El çırpınca lamba yanıyor. Lambanın “kulağı” hangisi?',opts:[['isiksensor','Işık sensörü'],['mikrofon','Mikrofon'],['dokunmasensor','Dokunma sensörü']],a:1,neden:'Mikrofon sesi elektrik sinyaline çevirir.',tip:'Çırpınca ne çıkar?'},
 {t:'oyna',boss:true,q:'Sensör aydınlığı ölçüyor. Sayıyı 80\'in üstüne çıkar.',sahne:'algi',tur:'isik',bas0:2,hedef:[80,100],tip:'Bulut çekilsin, güneş çıksın.',neden:'Işık arttı, sayı da arttı.'}]});

dersYaz('ek11',{v:2,title:'Sensörlerle Ölçüm',is:'Sensör dünyayı sayılarla anlatır!',ogren:[['isiksensor','Az ışık, küçük sayı'],['mesafesensor','Yakın, küçük sayı'],['metre','Birimi oku']],ex:[
 {t:'oyna',q:'Sensörü gölgede bırak, sayı 20\'nin altına insin.',sahne:'algi',tur:'isik',bas0:5,hedef:[0,20],tip:'Bulutu güneşin önüne getir.',neden:'Işık azaldı, sayı küçüldü.'},
 {t:'sor',q:'Robot duvara yaklaşıyor. Uzaklık sayısı ne olur?',sahne:'algi',tur:'mesafe',bas0:5,opts:['Küçülür','Büyür','Değişmez'],a:0,oynat:['azal','azal','azal'],ara:450,sure:900,neden:'50, 40, 30... Yaklaştıkça sayı azaldı.',tip:'Yaklaşınca aradaki yol uzar mı, kısalır mı?'},
 {t:'sor',q:'Sensör 24 °C yazıyor. Neyi ölçtü?',res:'isisensor',opts:['Sıcaklığı','Uzaklığı','Işığı'],a:0,neden:'°C derece demektir, sıcaklığın birimi. cm uzaklığın birimi.',tip:'Sayının yanındaki işarete bak.'},
 {t:'oyna',q:'Robot frenden sonra 8 cm kayıyor. Duvara çarpmadan dursun.',sahne:'fren',kay:8,sec:[5,20,70],dogru:1,tip:'Kayma için yer bırak ama çok erken durma.',neden:'20 cm kala frene bastı, 12 cm kala durdu.'},
 {t:'sor',q:'Yer ıslak, kayma 25 cm oldu. Freni ne zaman yapmalı?',opts:['Daha erken','Daha geç'],a:0,res:'dur',neden:'Daha çok kayacaksa daha uzaktayken frene basmalı.',tip:'Islak yerde koşarken durmak kolay mı?'},
 {t:'oyna',boss:true,q:'Islak yer: kayma 25 cm! Fren uzaklığını seç.',sahne:'fren',kay:25,sec:[20,35,75],dogru:1,tip:'25 cm kayacak, birazcık da pay kalsın.',neden:'35 − 25 = 10 cm kala durdu.'}]});

dersYaz('ek12',{v:2,title:'Elektronik Kontrol Sistemleri',is:'Lamba karanlığı kendi anlasın!',ogren:[['isiksensor','Ölçer'],['arduino','Karar verir'],['lamba:on','Yapar']],ex:[
 {t:'oyna',q:'Lamba yalnız karanlıkta yansın. Çizgiyi ayarla, günü oynat.',sahne:'gun',tur:'isik',alt:30,ust:50,tip:'Gündüz yanıyorsa çizgiyi indir, gece yanmıyorsa yükselt.',neden:'Çizginin altında yandı, üstünde söndü.'},
 {t:'kelime',ad:'Eşik',p:'Kararın değiştiği sınır sayı. Az önceki kırmızı çizgi.',sahne:'gun',tur:'isik',alt:30,ust:50,kur:['art','art','art','art','art','art'],kes:226,oynat:['git'],sure:3900},
 {t:'sor',q:'Kim ölçer, kim karar verir, kim yapar?',res:'arduino',opts:['Sensör, kart, lamba','Lamba, sensör, kart','Kart, lamba, sensör'],a:0,neden:'Sensör ölçer, kart karar verir, lamba yanar.',tip:'Göz, beyin, el gibi düşün.'},
 {t:'sor',q:'Fan 28 °C\'yi geçince çalışıyor. Şimdi 26 °C. Fan?',res:'termometre',opts:[['vantilator:on','Döner'],['vantilator','Durur']],a:1,neden:'26, 28\'den küçük. Daha sırası gelmedi.',tip:'26 sınırı geçti mi?'},
 {t:'sor',q:'Kart çıkarıldı. Sensör ve fan yerinde. Fan çalışır mı?',res:'isisensor',opts:[['evet','Evet'],['hayir','Hayır']],sabit:1,a:1,neden:'Karar veren yoksa fana “çalış” diyen de olmaz.',tip:'Kararı kim veriyordu?'},
 {t:'oyna',boss:true,q:'Fan yalnız sıcak saatlerde dönsün.',sahne:'gun',tur:'isi',alt:30,ust:50,tip:'Serin saatler çizginin altında kalsın.',neden:'Sıcakta döndü, serinde durdu.'}]});

dersYaz('ekg4',{v:2,title:'Görev: Akıllı sera',gorev:{h:'Akıllı sera',p:'Domatesler sıcaktan bunaldı, toprağı kurudu. Seraya duyan ve karar veren bir sistem kur.',son:'Domatesler kızardı, sera kendi kendine bakıyor!'},ogren:[['isisensor','Sıcağı ölçtün'],['nemsensor','Kuruluğu ölçtün'],['pompa','Suyu yönettin']],ex:[
 {t:'sor',q:'Seranın çok ısındığını hangisi anlar?',opts:[['mikrofon','Mikrofon'],['isisensor','Sıcaklık sensörü'],['isiksensor','Işık sensörü']],a:1,neden:'Sıcaklığı sıcaklık sensörü ölçer.',tip:'Üstünde termometre olanı ara.'},
 {t:'oyna',q:'Sera 46 derece! 20 ile 30 arasına indir.',sahne:'algi',tur:'isi',bas0:6,hedef:[20,30],tip:'Soğut, sayı insin.',neden:'Domatesler rahatladı.'},
 {t:'oyna',q:'Fan yalnız sıcak saatlerde dönsün.',sahne:'gun',tur:'isi',alt:35,ust:55,tip:'Kırmızı çizgiyi ayarla.',neden:'Fan artık kendi karar veriyor.'},
 {t:'sor',q:'Toprak ıslak ama pompa çalışıyor. Neyi düzeltirsin?',res:'pompa',opts:['Nem çizgisini indiririm','Daha büyük pompa takarım'],a:0,neden:'Eşik çok yüksekse ıslak toprağı da kuru sanır.',tip:'Karar hangi sayıya göre veriliyor?'},
 {t:'oyna',boss:true,q:'Pompa yalnız toprak kuruyken çalışsın.',sahne:'gun',tur:'nem',alt:30,ust:50,tip:'Islak saatler çizginin üstünde kalsın.',neden:'Sera artık kendine bakıyor!'}]});

kupaYaz('ek4',[
 {t:'sor',q:'Robot duvarı hangisiyle fark eder?',opts:[['mesafesensor','Uzaklık sensörü'],['nemsensor','Nem sensörü'],['mikrofon','Mikrofon']],a:0,neden:'Uzaklığı ölçer.'},
 {t:'sor',q:'Bulut geldi. Işık sayısı ne olur?',sahne:'algi',tur:'isik',bas0:5,opts:['Küçülür','Büyür'],a:0,oynat:['azal','azal','azal'],ara:450,sure:900,neden:'Işık az, sayı küçük.'},
 {t:'sor',q:'Hangisi uzaklık ölçümü?',opts:['30 cm','30 °C'],a:0,res:'mesafesensor',neden:'cm uzunluk, °C sıcaklık birimidir.'},
 {t:'oyna',q:'Kayma 10 cm. Freni doğru yerde yap.',sahne:'fren',kay:10,sec:[8,25,75],dogru:1,tip:'Kaymaya yer bırak.',neden:'15 cm kala durdu.'},
 {t:'sor',q:'Işık 30\'un altındaysa lamba yanar. Işık şimdi 12. Lamba?',res:'isiksensor',opts:[['lamba:on','Yanar'],['lamba','Söner']],a:0,neden:'12, 30\'dan küçük.'},
 {t:'oyna',boss:true,q:'Lamba yalnız karanlıkta yansın.',sahne:'gun',tur:'isik',alt:35,ust:50,tip:'Çizgi ne çok altta ne çok üstte.',neden:'Tam yerinde!'}]);

CIZGI.ekle({
ek10:['saha',['Robot duvara tosladı!','gum','wow','s',['robot 220 1 tit','tas 316 .95']],['Ona bir göz takalım!','tik','cheer','s',['mesafesensor 200 .95 zip','robot 306 1 zip']]],
ek11:['bahce',['Bugün hava ne kadar aydınlık?','hop','think','s',['gunesli 306 .95 sal','isiksensor 204 .8']],['Sensör sayıyla söylüyor!','tik','cheer','s',['isiksensor 196 .85','!96 306 40 zip']]],
ek12:['gece',['Akşam oldu, lambayı kim yakacak?','cek','sleep','s',['gece 200 .8','lamba 306 .95']],['Kendi kendine yandı!','oldu','wow','s',['isiksensor 196 .8 zip','lamba:on 306 1.05 zip']]],
ekg4:['bahce',['Domatesler susadı!','tuh','sad','s',['saksi 200 .95 tit','gunesli 312 .8']],['Akıllı bir sera kuralım!','oldu','cheer','s',['nemsensor 176 .75 zip','pompa 250 .8 zip','saksi 322 .85 zip']],'Seraya duyan bir sistem kur!']});
})();
