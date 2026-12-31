/* #BilimKıvılcımı · Elektronik 8. ünite (ek8, lehim ve konnektör): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Yeni sahneler: lehimle (kaç saniye ısıtmalı? az: top, tam: parlak, çok: yanık), soket (konnektörü doğru çevir, renkleri eşle, tak) */
'use strict';
(function(){
const dersYaz=(id,d)=>{izlet(d.ex);window.dersYaz(id,d)},kupaYaz=(u,L)=>window.kupaYaz(u,izlet(L));
const {I,S2,S3,cl,f1,q,T,yazi,Anka,golge,dunya,tepsi,etiket,tus,git,led}=OC;
RES.havya=()=>`<g transform="rotate(38)"><rect x="-10" y="-46" width="20" height="44" rx="8" fill="${GK.blue}" ${S3}/><path d="M-7 -2H7V8H-7Z" fill="${I}"/><path d="M-5 8H5L3 34L0 44L-3 34Z" fill="${GK.steel}" ${S2}/><path d="M-3 32L0 44L3 32Z" fill="${GK.ember}"/></g>`;
RES.stand=()=>`<rect x="-34" y="22" width="68" height="14" rx="5" fill="${GK.steelD}" ${S3}/><path d="M-20 22q10 -10 0 -18t6 -18 6 -18 8 -12" fill="none" stroke="${I}" stroke-width="11" stroke-linecap="round"/><path d="M-20 22q10 -10 0 -18t6 -18 6 -18 8 -12" fill="none" stroke="${GK.gold}" stroke-width="5" stroke-linecap="round"/><g transform="translate(12 -14) scale(.72)">${RES.havya()}</g>`;
RES.lehimtel=()=>`<ellipse cy="-26" rx="30" ry="10" fill="${GK.steel}" ${S3}/><path d="M-30 -26V22Q0 38 30 22V-26" fill="#C9D2D8" ${S3}/><path d="M-30 -10Q0 6 30 -10M-30 4Q0 20 30 4M-30 16Q0 32 30 16" fill="none" stroke="${GK.steelD}" stroke-width="3"/><path d="M28 -4Q48 -4 44 26" fill="none" stroke="${GK.steelD}" stroke-width="5" stroke-linecap="round"/>`;
const top_=(x,y,k)=>({top:`<path d="M${x} ${y-34}V${y+10}" stroke="${GK.steelD}" stroke-width="8" stroke-linecap="round"/><circle cx="${x+7}" cy="${y-13}" r="14" fill="#9AA3A8" ${S3}/>`,iyi:`<path d="M${x} ${y-40}V${y+10}" stroke="${GK.steelD}" stroke-width="8" stroke-linecap="round"/><path d="M${x-26} ${y}Q${x-7} ${y-4} ${x-5} ${y-28}H${x+5}Q${x+7} ${y-4} ${x+26} ${y}Z" fill="#DCE4E8" ${S3}/><path d="M${x-12} ${y-6}Q${x-5} ${y-10} ${x-4} ${y-18}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`,yanik:`<path d="M${x} ${y-34}V${y+10}" stroke="${GK.steelD}" stroke-width="8" stroke-linecap="round"/><path d="M${x-30} ${y+3}Q${x-10} ${y-8} ${x-6} ${y-14}H${x+6}Q${x+12} ${y-8} ${x+30} ${y+3}Z" fill="#4A443A" ${S3}/><path d="M${x-22} ${y+9}l8 -6 8 6 8 -6 8 6 8 -6" fill="none" stroke="#3A2A1C" stroke-width="4"/>`}[k]);
RES.lehimiyi=()=>`<rect x="-46" y="14" width="92" height="18" rx="4" fill="${GK.green}" ${S3}/>${top_(0,14,'iyi')}`;
RES.lehimtop=()=>`<rect x="-46" y="14" width="92" height="18" rx="4" fill="${GK.green}" ${S3}/>${top_(0,14,'top')}`;
RES.lehimyanik=()=>`<rect x="-46" y="14" width="92" height="18" rx="4" fill="${GK.green}" ${S3}/>${top_(0,14,'yanik')}`;
RES.soket=()=>`<path d="M-48 -9H-20M-48 9H-20" stroke="${I}" stroke-width="10" stroke-linecap="round"/><path d="M-48 -9H-20" stroke="${GK.red}" stroke-width="5" stroke-linecap="round"/><path d="M-48 9H-20" stroke="#4A493D" stroke-width="5" stroke-linecap="round"/><rect x="-22" y="-22" width="44" height="44" rx="6" fill="#FBF6EA" ${S3}/><rect x="-8" y="-31" width="24" height="11" rx="4" fill="${GK.gold}" ${S2}/><rect x="22" y="-14" width="18" height="10" rx="3" fill="${GK.steel}" ${S2}/><rect x="22" y="5" width="18" height="10" rx="3" fill="${GK.steel}" ${S2}/>`;
RES.kopruleh=()=>`<rect x="-46" y="14" width="92" height="18" rx="4" fill="${GK.green}" ${S3}/><path d="M-20 -26V20M20 -26V20" stroke="${GK.steelD}" stroke-width="8" stroke-linecap="round"/><path d="M-40 14Q-24 10 -20 -8Q0 4 20 -8Q24 10 40 14Z" fill="#DCE4E8" ${S3}/>`;

/* ===== Lehim süresi ===== {sn:3, sec:[1,3,10], bas0?:sn (izletme)}  büyük havyayı tutar, çocuk süreyi söyler */
OYN.lehimle={yuk:ex=>ex.izle?216:282,kes:()=>212,ip:'Kaç saniye ısıtsın? Seç, sonra izle.',coz:ex=>['s'+ex.sec.indexOf(ex.sn),'git'],bas:ex=>({s:ex.bas0?ex.sec.indexOf(ex.bas0):-1,t:0}),bitti:s=>s.ok&&s.t>3.5,
 parmak(s,ex,m){return s.mesgul||ex.izle?null:ex.sec[s.s]===ex.sn?{x:300,y:246}:m>1||s.s<0?{x:58+ex.sec.indexOf(ex.sn)*78,y:246}:null},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='git'){if(s.s<0){A.de('Önce bir süre seç.');return}const v=ex.sec[s.s];Object.assign(s,{mesgul:true,t:0,duy:0,k:v<ex.sn?'top':v>ex.sn*1.5?'yanik':'iyi'});s.ok=s.k==='iyi';A.ses('on');return}s.s=+k[1];A.ses('pick')},
 ciz(s,ex){return dunya(282,190,'atolye')+`<rect x="40" y="150" width="280" height="22" rx="5" fill="${GK.green}" ${S3}/><rect x="146" y="146" width="68" height="8" rx="3" fill="${GK.gold}" ${S2}/><g data-a="lh"></g><g data-a="hv"></g><g data-a="st"></g><g data-a="ld"></g>`+(ex.izle?'':tepsi(208,68)+ex.sec.map((v,i)=>tus('s'+i,58+i*78,241,70,48,v+' sn',{on:s.s===i,s:17,ad:v+' saniye'})).join('')+git(300,241,'Lehimle',{w:84,h:48,s:14,kapali:s.mesgul}))},
 hareket(svg,s,dt,A,ex){if(s.mesgul)s.t+=dt;const v=s.s<0?0:ex.sec[s.s],t=s.t,is=cl((t-.5)/1.5,0,1),sn=is*v,L=q(svg,'lh'),H=q(svg,'hv'),bit=t>2.2,hal=!s.mesgul?null:sn<1?'tel':sn<ex.sn*.95?'top':sn<=ex.sn*1.5?'iyi':'yanik';
  if(L)L.innerHTML=hal&&hal!=='tel'?top_(180,148,hal):`<path d="M180 108V158" stroke="${GK.steelD}" stroke-width="8" stroke-linecap="round"/>`;
  const gir=s.mesgul?t<.5?t/.5:bit?1-cl((t-2.2)/.4,0,1):1:0,hx=250+(1-gir)*46,hy=66-(1-gir)*34;if(H)H.innerHTML=`<g transform="translate(${f1(hx-44)} ${f1(hy+50)})"><g transform="translate(26 -30) scale(1.15)">${RES.havya()}</g></g><g transform="translate(${f1(hx+38)} ${f1(hy-14)}) scale(.56)">${iaRes('yetiskin')}</g>${gir>.9?`<path d="M100 60Q140 96 168 ${f1(140)}" fill="none" stroke="${GK.steelD}" stroke-width="5" stroke-linecap="round"/>`:''}`+(gir>.9||hal==='yanik'&&s.mesgul?[0,1,2].map(i=>{const u=(t*.8+i/3)%1;return `<circle cx="${f1(172+Math.sin(u*6+i)*8)}" cy="${f1(120-u*60)}" r="${f1(4+u*8)}" fill="${hal==='yanik'?'#6E6A5E':'#fff'}" opacity="${(.7*(1-u)).toFixed(2)}"/>`}).join(''):'');
  const S=q(svg,'st');if(S)S.innerHTML=s.mesgul?`<circle cx="60" cy="56" r="32" fill="#FBF6EA" ${S3}/><path d="M60 56L60 28A28 28 0 ${is>.5?1:0} 1 ${f1(60+28*Math.sin(is*6.27))} ${f1(56-28*Math.cos(is*6.27))}Z" fill="${hal==='yanik'?GK.red:hal==='iyi'?GK.green:GK.gold}"/><circle cx="60" cy="56" r="19" fill="#FBF6EA" ${S2}/>${yazi(60,63,Math.floor(sn+.001),{s:20})}${yazi(60,104,'saniye',{s:13})}`:'';
  const D=q(svg,'ld');if(D)D.innerHTML=s.mesgul&&t>2.6?(s.ok?`<g transform="translate(64 146)">${led(0,-6,1,false,.9)}</g>`:`<g transform="translate(64 146)">${led(0,-6,0,false,.9)}</g>`)+etiket(180,24,{top:'Top gibi kaldı, tutmadı',iyi:'Parlak, küçük bir dağ!',yanik:'Yandı, karardı'}[s.k],{s:14,f:s.ok?'#CDE8A8':'#F2B5A5'}):'';
  if(s.mesgul&&t>2.2&&!s.duy){s.duy=1;A.ses(s.ok?'coin':'thud')}if(s.mesgul&&!s.ok&&t>4&&!ex.izle){const k=s.k;Object.assign(s,{mesgul:false,t:0});A.yanlis(k==='top'?'Az ısındı. Lehim yayılmadı, kablo kıpırdayınca kopar.':'Çok ısındı. Kart karardı, parça bozuldu.');A.yenile()}}};

/* ===== Konnektör ===== {ters:1, adet:1|2}  'cevir' çevirir, 'tak' iter; tırnak üstte ve kırmızı kırmızıya gelmeli */
OYN.soket={yuk:ex=>ex.izle?200:266,kes:()=>196,ip:'Çevir, sonra it. Zorlama!',N:ex=>ex.adet||1,coz(ex){const o=[];for(let i=0;i<this.N(ex);i++){if(ex.ters&&!(i%2)||ex.tersler&&ex.tersler[i])o.push('cevir');o.push('tak')}return o},TR:(ex,i)=>ex.tersler?ex.tersler[i]:ex.ters&&!(i%2)?1:0,
 bas(ex){const y=this.TR(ex,0);return{n:0,y,g:y,p:0,t:0}},bitti(s,ex){return s.n>=this.N(ex)&&s.t>1},
 parmak(s,ex,m){return s.mesgul||ex.izle||s.n>=this.N(ex)?null:s.y?(m>1||!s.el?{x:98,y:232}:null):{x:262,y:232}},
 dokun(s,k,A,ex){if(s.mesgul||s.n>=this.N(ex))return;s.el=1;if(k==='cevir'){s.y=1-s.y;A.ses('whoosh');return}s.mesgul=true;s.t=0;s.duy=0;s.ok=!s.y;A.ses('pick')},
 ciz(s,ex){const n=this.N(ex);return dunya(266,176,'atolye')+`<g transform="translate(262 100)"><rect x="-44" y="-46" width="104" height="92" rx="10" fill="${GK.olive}" ${S3}/><rect x="-44" y="-30" width="56" height="60" rx="5" fill="#2C2B22" ${S2}/><rect x="-44" y="-41" width="30" height="12" rx="3" fill="#2C2B22" ${S2}/><rect x="-26" y="-20" width="30" height="11" rx="3" fill="${GK.red}" ${S2}/><rect x="-26" y="9" width="30" height="11" rx="3" fill="#8E8B78" ${S2}/>${yazi(34,-8,'+',{s:22,c:'#fff'})}${yazi(34,24,'−',{s:22,c:'#fff'})}</g><g data-a="fs"></g>${n>1?Array.from({length:n},(_,i)=>`<circle cx="${30+i*24}" cy="26" r="8" fill="${i<s.n?'#8FD05A':'#C9C2AE'}" ${S2}/>`).join(''):''}<g data-a="lm"></g>`+
  (ex.izle?'':tepsi(196,62)+tus('cevir',98,226,140,46,'↻ Çevir',{s:16,ad:'Konnektörü çevir'})+tus('tak',262,226,140,46,'Tak',{s:16,c:GK.green,kapali:s.mesgul}))},
 hareket(svg,s,dt,A,ex){const n=this.N(ex);s.g+=(s.y-s.g)*Math.min(1,dt*11);if(s.mesgul||s.n>=n)s.t+=dt;const lim=s.ok?1:.62;if(s.mesgul)s.p=Math.min(lim,s.t*2.6);const b=s.mesgul&&s.p>=lim,x=112+s.p*(s.ok?100:66)+(b&&!s.ok?Math.sin(s.t*40)*2:0),f=q(svg,'fs');if(b&&!s.duy){s.duy=1;A.ses(s.ok?'on':'thud')}
  if(f)f.innerHTML=`<g transform="translate(${f1(x)} 100) scale(1 ${f1(Math.cos(s.g*Math.PI)*10)/10||.1})"><path d="M-130 ${-15}H-40M-130 15H-40" stroke="${I}" stroke-width="16" stroke-linecap="round"/><path d="M-130 -15H-40" stroke="${GK.red}" stroke-width="9" stroke-linecap="round"/><path d="M-130 15H-40" stroke="#4A493D" stroke-width="9" stroke-linecap="round"/><rect x="-44" y="-27" width="62" height="54" rx="6" fill="#FBF6EA" ${S3}/><rect x="-14" y="-38" width="28" height="12" rx="4" fill="${GK.gold}" ${S2}/><rect x="18" y="-20" width="${s.ok&&s.p>.9?8:34}" height="11" rx="3" fill="${GK.red}" ${S2}/><rect x="18" y="9" width="${s.ok&&s.p>.9?8:34}" height="11" rx="3" fill="#4A493D" ${S2}/></g>`;
  const l=q(svg,'lm');if(l)l.innerHTML=s.ok&&s.p>=1||s.n>=n?`<g transform="translate(316 36) scale(.5)">${iaRes('lamba:on')}</g>`:'';
  if(b&&s.ok&&s.t>1){s.n++;s.mesgul=false;if(s.n<n){const y=this.TR(ex,s.n);Object.assign(s,{y,g:y,p:0,t:0,ok:false});A.ses('coin')}else s.t=.6;A.yenile()}else if(b&&!s.ok&&s.t>1.2&&!ex.izle){Object.assign(s,{mesgul:false,p:0,t:0});A.yanlis('Girmiyor! Sarı tırnak yuvanın tırnak yerine bakmalı, zorlama.');A.yenile()}}};

/* ================= DERSLER ================= */
dersYaz('ekl1',{v:2,title:'Lehimle tanış',is:'Metal eriyince yapıştırıcı olur mu?',ogren:[['lehimtel','Lehim'],['havya','Havya çok sıcak'],['yetiskin','Hep bir büyükle']],ex:[
 {t:'oyna',q:'Lehim öncesi güvenli çalışma eşyalarını seç.',guvenlik:true,sahne:'topla',liste:[['gozlukk','Gözlük',1],['yetiskin','Yanında büyük',1],['stand','Havya standı',1],['pil','Takılı pil',0,'Önce pil çıkar, devrede elektrik kalmasın.'],['atki','Atkı',0,'Sarkan atkı sıcak uca değer.'],['karton','Karton yığını',0,'Kâğıt sıcak uçtan tutuşabilir.']],tip:'Gözlük, havya standı ve yetişkin gerekli.',neden:'Güvenli çalışma için gerekli önlemler alındı.'},
 {t:'kelime',ad:'Lehim',p:'Kolay eriyen metal tel. Soğuyunca kabloyu tutar, elektriği de geçirir.',res:'lehimtel'},
 {t:'kelime',ad:'Havya',p:'Lehimi eriten alet. Ucu fırından bile sıcaktır, büyüğün tutar.',res:'havya'},
 {t:'sor',q:'Hangisi kabloyu hem tutar hem elektriği geçirir?',opts:[['lehimtel','Lehim'],['bant','Bant']],a:0,neden:'Lehim metaldir, elektriği geçirir. Bant geçirmez.',tip:'Hangisi metal?'},
 {t:'sor',q:'Sıcak havya nereye konur?',guvenlik:true,opts:[['stand','Standına'],['tahta','Masanın üstüne']],a:0,neden:'Sıcak uç masayı ve kabloları yakar.',tip:'Sıcak tencere nereye konur?'},
 {t:'oyna',boss:true,q:'Oyunda yetişkin kaç saniye lehim yapsın?',sahne:'lehimle',sn:3,sec:[1,3,10],tip:'Az olursa yapışmaz, çok olursa yanar.',neden:'3 saniye: lehim yayıldı, LED yandı!'}]});

dersYaz('ekl2',{v:2,title:'Doğru an',is:'Az da olmaz, çok da!',ogren:[['lehimtop','Az: top gibi'],['lehimiyi','Tam: parlak dağ'],['lehimyanik','Çok: yanık']],ex:[
 {t:'sor',q:'Oyunda 1 saniye ısıttık. Lehim nasıl görünür?',sahne:'lehimle',sn:3,sec:[1,3,10],bas0:1,opts:[['lehimtop','Top gibi'],['lehimiyi','Dağ gibi']],a:0,oynat:['git'],sure:3300,neden:'Yayılamadı. Buna soğuk lehim denir, kolay kopar.',tip:'Az ısınan yağ tavaya yayılır mı?'},
 {t:'oyna',q:'Oyundaki lehim için doğru süreyi seç.',sahne:'lehimle',sn:3,sec:[1,3,10],tip:'Lehim küçük bir dağ gibi yayılsın.',neden:'Parlak ve yayılmış: iyi lehim.'},
 {t:'sor',q:'Hangisi iyi lehim?',opts:[['lehimtop','Birinci'],['lehimiyi','İkinci'],['lehimyanik','Üçüncü']],sabit:1,a:1,neden:'Parlak, kenarları yayılmış, küçük bir dağ gibi.',tip:'Parlak olanı ara.'},
 {t:'sor',q:'Kabloyu oynatınca LED yanıp sönüyor. Neden?',res:'led',opts:['Lehim tam tutmamış','Pil fazla dolu'],a:0,neden:'Gevşek lehim yolu bir açar bir kapar.',tip:'Oynatınca ne kopup birleşiyor?'},
 {t:'sor',q:'İki komşu bacak lehimle birleşmiş. Pil takılırsa ne olur?',guvenlik:true,res:'kopruleh',opts:['Kısa devre olur','Daha sağlam olur'],a:0,neden:'Akım kısa yoldan geçer, parça ısınır.',tip:'Akım artık nereden geçebilir?'},
 {t:'oyna',boss:true,q:'Oyunda kalın kablo için süreyi seç.',sahne:'lehimle',sn:5,sec:[2,5,15],tip:'3 saniyeden biraz fazla.',neden:'Oyunda 5 saniye yeterli oldu.'}]});

dersYaz('ekl3',{v:2,title:'Tak çıkar: konnektör',is:'Her gün sökülen pil lehimlenir mi?',ogren:[['soket','Tek yönde girer'],['kablo','Kırmızı: artı'],['parmak','Gövdesinden tut']],ex:[
 {t:'oyna',q:'Konnektörü doğru çevir, tak.',sahne:'soket',ters:1,tip:'Sarı tırnak üste, kırmızı kırmızıya.',neden:'Tık! Yerine oturdu.'},
 {t:'kelime',ad:'Konnektör',p:'Kabloyu söküp takmayı sağlar. Tırnağı ters takılmasını önler.',res:'soket'},
 {t:'sor',q:'Robotun pilini her gün söküp şarj ediyorsun. Nasıl bağlarsın?',opts:[['soket','Konnektörle'],['lehimtel','Lehimle']],a:0,neden:'Lehim her seferinde sökülmez, konnektör tık diye çıkar.',tip:'Hangisi kolay çıkar?'},
 {t:'sor',q:'Konnektör ters duruyor. Zorlamadan takılır mı?',sahne:'soket',ters:1,opts:[['evet','Evet'],['hayir','Hayır']],sabit:1,a:1,oynat:['tak'],sure:1100,neden:'Tırnak bunun için var. Zorlarsan kırılır.',tip:'Sarı tırnağın yerine bak.'},
 {t:'sor',q:'Kablonun çıplak teli görünüyor. Ne yaparsın?',guvenlik:true,opts:[['yetiskin','Büyüğüme gösteririm'],['parmak','Elimle düzeltirim']],a:0,neden:'Çıplak tel kısa devre yapar. Büyüğün pili çıkarıp kapatır.',tip:'Çıplak tele dokunma, yetişkine haber ver.'},
 {t:'oyna',boss:true,q:'Üç konnektörü doğru yönde tak.',sahne:'soket',adet:3,tersler:[0,1,1],tip:'Her seferinde önce tırnağa bak.',neden:'Üçü de oturdu, hiç zorlamadın!'}]});

dersYaz('eklg',{v:2,title:'Görev: Kopan kablo',gorev:{h:'Kopan kablo',p:'Yarışa on dakika kala Çark\'ın motor kablosu koptu! Büyüğünle birlikte onar.',son:'Çark son saniyede piste yetişti!'},ogren:[['pil','Önce pil çıkar'],['lehimiyi','Lehimlettin'],['soket','Taktın']],ex:[
 {t:'sor',q:'Onarımdan önce ne yapılmalı?',guvenlik:true,opts:[['pil','Pili çıkarmak'],['havya','Havyayı ısıtmak']],a:0,neden:'Devrede elektrik varken lehim yapılmaz.',tip:'Önce güvenlik.'},
 {t:'oyna',q:'Oyunda kopan telin lehim süresini seç.',sahne:'lehimle',sn:3,sec:[1,3,12],tip:'Ne az, ne çok.',neden:'Tel sıkıca tutundu.'},
 {t:'sor',q:'4 motor var, her birinde 2 lehim noktası. Toplam kaç?',res:'motor',opts:['6','8','16'],sabit:1,a:1,neden:'4 × 2 = 8 nokta.',tip:'İkişer ikişer say.'},
 {t:'oyna',q:'Motorların konnektörlerini tak.',sahne:'soket',adet:2,tersler:[1,0],tip:'Tırnağa bak.',neden:'İkisi de tık dedi.'},
 {t:'oyna',boss:true,q:'Çark dönmüyor. Sinyalin kesildiği yeri bul.',sahne:'sistem',zin:[['pil','Pil'],['arduino','Kart'],['surucu','Sürücü'],['soket','Soket'],['motor','Motor']],kop:[2],tip:'Yolla, ışığın durduğu yere dokun.',neden:'Bulundu, onarıldı. Çark yarışta!'}]});

kupaYaz('ek8',[
 {t:'sor',q:'Hangisi iyi lehim?',opts:[['lehimyanik','Birinci'],['lehimtop','İkinci'],['lehimiyi','Üçüncü']],sabit:1,a:2,neden:'Parlak, küçük bir dağ gibi.'},
 {t:'sor',q:'Sıcak havya nereye konur?',guvenlik:true,opts:[['stand','Standına'],['karton','Kartonun üstüne']],a:0,neden:'Stand sıcak ucu havada tutar.'},
 {t:'oyna',q:'Konnektörü tak.',sahne:'soket',ters:1,tip:'Tırnak üstte.',neden:'Tık!'},
 {t:'sor',q:'Oyunda lehimi 10 saniye ısıttık. Ne olur?',sahne:'lehimle',sn:3,sec:[1,3,10],bas0:10,opts:['Yanar, kararır','Daha parlak olur'],a:0,oynat:['git'],sure:3300,neden:'Fazla ısı kartı bozar.'},
 {t:'sor',q:'Kırmızı kablo çoğunlukla nereye gider?',res:'kablo',opts:['Artıya','Eksiye'],a:0,neden:'Genellikle kırmızı artı, siyah eksi. Etiketi kontrol et.'},
 {t:'oyna',boss:true,q:'Oyunda doğru lehim süresini seç.',sahne:'lehimle',sn:3,sec:[1,3,8],tip:'Üçü hatırla.',neden:'Parlak lehim!'}]);

CIZGI.ekle({
ekl1:['atolye',['Kablo yine düştü!','tuh','sad','s',['kablo 206 1 tit','motor 312 .85']],['Lehim onu tutar!','cek','think','s',['lehimtel 196 .85 zip','havya 306 1 zip']]],
ekl2:['atolye',['Bu lehim top gibi oldu!','tuh','think','s',['lehimtop 250 1.25']],['Biraz daha ısınmalıydı!','tik','cheer','s',['saat 190 .85 zip','lehimiyi 306 1.05 zip']]],
ekl3:['atolye',['Her gün pili söküyorum!','cek','sad','s',['robot 206 .95','pil 312 .9 tit']],['Tık diye çıksın!','tik','cheer','s',['soket 206 1 zip','pildolu 316 .85 zip']]],
eklg:['saha',['Yarışa on dakika kaldı!','davul','wow','s',['cark 206 1 tit','saat 314 .85 sal']],['Hemen onaralım!','cek','cheer','s',['havya 190 .9 zip','soket 300 .95 zip']],'Çark\'ı yarışa yetiştir!']});
})();
