/* #BilimKıvılcımı · Elektronik 3. ünite (ek3): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Yeni sahneler: kisici (direnç akımı kısar, LED patlar ya da sönük kalır), gecit (diyot tek yönlü kapı), sinyal (0 ve 1 ile motoru aç kapa, kediye çarpma) */
'use strict';
(function(){
const dersYaz=(id,d)=>{izlet(d.ex);window.dersYaz(id,d)},kupaYaz=(u,L)=>window.kupaYaz(u,izlet(L));
const {I,S2,S3,cl,f1,q,T,yazi,Anka,golge,dunya,tepsi,etiket,tus,git,tel,led,direnc}=OC;
RES.kapitek=()=>`<path d="M-46 0H46" stroke="${I}" stroke-width="18"/><path d="M-46 0H46" stroke="#D65A3A" stroke-width="10"/><path d="M-20 -30L22 0L-20 30Z" fill="${GK.gold}" ${S3}/><path d="M24 -30V30" stroke="${I}" stroke-width="10" stroke-linecap="round"/>`;
RES.bir=()=>`<rect x="-34" y="-34" width="68" height="68" rx="14" fill="${GK.green}" ${S3}/>${yazi(0,18,1,{s:52,c:'#fff'})}`;
RES.sifir=()=>`<rect x="-34" y="-34" width="68" height="68" rx="14" fill="${GK.steel}" ${S3}/>${yazi(0,18,0,{s:52,c:'#fff'})}`;
/* yol boyunca yürüyen ışık noktaları */
const NK=(P,o,n,c)=>{let L=0;const s=P.slice(1).map((b,i)=>{const a=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),r={a,b,l,w:L};L+=l;return r});let h='';for(let i=0;i<n;i++){const w=(((i+o)/n%1)+1)%1*L,k=s.find(k=>w<=k.w+k.l)||s[s.length-1],u=(w-k.w)/k.l;h+=`<circle cx="${f1(k.a[0]+(k.b[0]-k.a[0])*u)}" cy="${f1(k.a[1]+(k.b[1]-k.a[1])*u)}" r="4" fill="${c||'#FFF0A8'}" stroke="${I}" stroke-width="1.200"/>`}return h};
OC.NK=NK;

/* ===== Direnç akımı kısar ===== {volt:5, sec:[0,300,10000] (ohm), hedef:300, bas0?:ohm} */
const OHM=r=>r?String(r).replace(/(\d)(?=(\d{3})+$)/g,'$1.')+' Ω':'Yok',AK=(v,r)=>r?(v-2)/r*1000:200;
OYN.kisici={yuk:ex=>ex.izle?216:288,kes:()=>212,ip:'Bir direnç seç, sonra düğmeye bas.',coz:ex=>['r'+ex.sec.indexOf(ex.hedef),'git'],bas:ex=>({r:ex.bas0!=null?ex.sec.indexOf(ex.bas0):-1,t:0,o:0}),bitti:s=>s.ok&&s.t>1.4,
 X:(ex,i)=>ex.sec.length>3?46+i*56:54+i*78,parmak(s,ex,m){return s.mesgul||ex.izle?null:ex.sec[s.r]===ex.hedef?{x:300,y:250}:m>1||s.r<0?{x:this.X(ex,ex.sec.indexOf(ex.hedef)),y:250}:null},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='git'){if(s.r<0){A.de('Önce bir direnç seç.');return}s.mesgul=true;s.t=0;s.duy=0;s.i=AK(ex.volt,ex.sec[s.r]);s.ok=ex.sec[s.r]===ex.hedef;A.ses('on');return}s.r=+k[1];A.ses('pick')},
 ciz(s,ex){const r=ex.sec[s.r];return dunya(288,250,'lab')+`<rect x="14" y="10" width="332" height="194" rx="18" fill="#F6F3DC" ${S3}/>`+tel('M70 160V50H300V160H70',0)+`<g data-a="nk"></g><g transform="translate(180 160) scale(.95)">${RES.pil()}</g>${etiket(180,194,ex.volt+' V',{s:12})}
   <rect x="96" y="22" width="112" height="56" rx="13" fill="#FFF8EC" ${S2} ${s.r<0?'stroke-dasharray="7 5"':''}/>${s.r<0?yazi(152,56,'direnç?',{s:14}):r?direnc(152,46,r,1.05)+yazi(152,73,OHM(r),{s:13}):`<path d="M96 50H208" stroke="${I}" stroke-width="10"/><path d="M96 50H208" stroke="#D65A3A" stroke-width="5"/>`+yazi(152,73,'direnç yok',{s:12})}<g data-a="ld"></g>`+
  (ex.izle?'':tepsi(214,70)+ex.sec.map((r,i)=>tus('r'+i,this.X(ex,i),248,ex.sec.length>3?52:72,48,OHM(r),{on:s.r===i,s:ex.sec.length>3?11:12,ad:r?r+' ohm':'Direnç yok',ic:r?direnc(0,-4,r,ex.sec.length>3?.5:.62):`<path d="M-22 -4H22" stroke="${I}" stroke-width="5"/>`})).join('')+git(300,248,'Yak',{w:76,h:48,kapali:s.mesgul}))},
 hareket(svg,s,dt,A,ex){if(s.mesgul)s.t+=dt;const i=s.mesgul?s.i:0,yan=i>20&&s.t>.55,on=i&&!yan?i<8?3:i>20?2:1:0;if(i&&!yan)s.o+=dt*cl(i/10,.12,3.4)*3;const n=q(svg,'nk');if(n)n.innerHTML=NK([[70,160],[70,50],[300,50],[300,160],[70,160]].reverse(),i&&!yan?-s.o:0,22,i&&!yan?'#FFF0A8':'#E8B9A4');
  const l=q(svg,'ld');if(l)l.innerHTML=`<rect x="252" y="16" width="86" height="74" rx="14" fill="#FFF8EC" ${S2}/>`+led(295,52,on,false,.95,yan?'#4A443A':null)+(yan?[0,1,2].map(k=>{const u=((s.t*.7+k/3)%1);return `<circle cx="${f1(286+k*9+Math.sin(u*6)*5)}" cy="${f1(34-u*30)}" r="${f1(5+u*8)}" fill="#6E6A5E" opacity="${(.7*(1-u)).toFixed(2)}"/>`}).join(''):'');
  if(yan&&!s.duy){s.duy=1;A.ses('thud')}if(s.mesgul&&!s.ok&&s.t>2){s.mesgul=false;s.t=0;A.yanlis(i>20?'Akım fazla geldi, LED yandı bitti. Daha büyük bir direnç tak.':'Akım çok kısıldı, LED sönük kaldı. Daha küçük bir direnç dene.');A.yenile()}}};

/* ===== Diyot: tek yönlü kapı ===== {ters:0|1, led?:1}  tuş 'cevir', 'git' */
OYN.gecit={yuk:ex=>ex.izle?200:270,kes:()=>196,ip:'Kapıyı çevir, sonra pili bağla.',coz:ex=>ex.ters?['cevir','git']:['git'],bas:ex=>({y:ex.ters?1:0,g:ex.ters?1:0,t:0,o:0,a:0}),bitti:s=>s.ok&&s.t>1.5,
 parmak(s,ex,m){return s.mesgul||ex.izle?null:s.y?(m>1||!s.el?{x:180,y:92}:null):{x:276,y:234}},
 dokun(s,k,A){if(s.mesgul)return;if(k==='cevir'){s.el=1;s.y=1-s.y;A.ses('whoosh');return}s.mesgul=true;s.t=0;s.duy=0;s.ok=!s.y;A.ses('on')},
 ciz(s,ex){return dunya(270,176,'lab')+`<rect x="14" y="54" width="332" height="78" rx="12" fill="${I}"/><rect x="20" y="60" width="326" height="66" rx="8" fill="#F0C7A4"/><g data-a="nk"></g><g transform="translate(46 93) rotate(-90) scale(.72)">${RES.pil()}</g>${yazi(46,150,'Pil',{s:14})}<g ${ex.izle?'':'data-k="cevir"'} aria-label="Diyotu çevir"><rect x="126" y="36" width="108" height="116" fill="transparent"/><g data-a="dy"><rect x="-42" y="-46" width="84" height="92" rx="12" fill="#FFF8EC" ${S3}/><path d="M-30 0H-14M20 0H30" stroke="${I}" stroke-width="6"/><path d="M-16 -26L16 0L-16 26Z" fill="${ex.led?'#E58A78':GK.gold}" ${S3}/><path data-a="kp" d="M20 -28V28" stroke="${GK.red}" stroke-width="9" stroke-linecap="round"/></g></g><g data-a="lm"></g>`+
  (ex.izle?'':tepsi(196,68)+tus('cevir',106,229,130,48,'↻ Çevir',{s:16,ad:'Diyotu çevir'})+git(262,229,'Pili bağla',{w:130,h:48,s:15,kapali:s.mesgul}))},
 hareket(svg,s,dt,A){s.g+=(s.y-s.g)*Math.min(1,dt*11);if(s.mesgul)s.t+=dt;const ac=s.mesgul&&!s.y;s.a+=((ac?1:0)-s.a)*Math.min(1,dt*7);if(s.mesgul)s.o+=dt*(s.y?Math.max(0,.5-s.t):1)*90;T(q(svg,'dy'),`translate(180 93) rotate(${f1(s.g*180)})`);const kp=q(svg,'kp');if(kp)kp.setAttribute('transform',`rotate(${f1(s.a*-82)} 20 -28)`);
  const n=q(svg,'nk');if(n){let h='';for(let r=0;r<3;r++)for(let i=0;i<14;i++){const ham=i*23+((r*9+s.o)%23),x=74+ham;if(x>338)continue;const sag=x>138;if(sag&&!ac&&!(s.mesgul&&!s.y))continue;if(sag&&s.mesgul&&!s.y&&x>138+s.t*260)continue;const yig=s.mesgul&&s.y?Math.sin(s.t*18+i+r)*2:0;h+=`<circle cx="${f1(Math.min(x,sag?340:136)+yig)}" cy="${76+r*17}" r="5" fill="${s.mesgul?'#FFF0A8':'#E8B9A4'}" stroke="${I}" stroke-width="1.500"/>`}n.innerHTML=h}
  const l=q(svg,'lm'),y=ac&&s.t>.75;if(l&&s.k!==y||!l.firstChild){s.k=y;l.innerHTML=`<g transform="translate(316 56) scale(.86)">${iaRes(y?'lamba:on':'lamba')}</g>`;if(y)A.ses('coin')}
  if(s.mesgul&&s.y&&!s.duy&&s.t>.4){s.duy=1;A.ses('thud')}if(s.mesgul&&s.y&&s.t>1.8){s.mesgul=false;s.t=0;s.o=0;A.yanlis('Kapı ters duruyor, akım geçemedi. Üçgenin ucu akımın gittiği yöne bakmalı.');A.yenile()}}};

/* ===== 0 ve 1 ile motor ===== {n:6, yol:4 (varışa kaç adım), kedi:[2,3] (kedinin yolda olduğu dilimler), nerede:2 (kedinin durduğu kare)}  her 1 bir kare yürütür */
OYN.sinyal={yuk:ex=>ex.izle?200:286,kes:()=>196,ip:'Dilimlere dokun: 1 yürütür, 0 durdurur.',
 benz(d,ex){let x=0;for(let i=0;i<d.length;i++){if(+d[i]){if((ex.kedi||[]).includes(i)&&x+1===ex.nerede)return{x,i,c:1};x++}}return{x}},
 coz(ex){const n=ex.n;for(let m=0;m<1<<n;m++){const d=Array.from({length:n},(_,i)=>m>>i&1),r=this.benz(d,ex);if(!r.c&&r.x===ex.yol)return d.map((v,i)=>v?'b'+i:null).filter(Boolean).concat('git')}return[]},
 bas:ex=>({d:(ex.bas0||Array(ex.n).fill(0)).slice?(ex.bas0?[...ex.bas0].map(Number):Array(ex.n).fill(0)):[],p:0,x:0,t:0}),bitti:s=>s.ok&&s.t>.9,
 X(ex,i){const g=ex.izle?300:258;return(ex.izle?30:18)+g/ex.n*(i+.5)},
 parmak(s,ex,m){if(s.mesgul||ex.izle)return null;const h=this.coz(ex),hd=Array.from({length:ex.n},(_,i)=>h.includes('b'+i)?1:0),i=hd.findIndex((v,i)=>v!==s.d[i]);return i<0?{x:314,y:248}:m>1||!s.el?{x:this.X(ex,i),y:248}:null},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='git'){s.mesgul=true;s.p=0;s.x=0;s.t=0;s.r=this.benz(s.d,ex);s.ok=!s.r.c&&s.r.x===ex.yol||!!ex.izle;s.bit=0;A.ses('motor');return}s.el=1;const i=+k[1];s.d[i]=1-s.d[i];A.ses(s.d[i]?'on':'pick')},
 ciz(s,ex){const w=this.X(ex,1)-this.X(ex,0),K=ex.yol+1,X=i=>48+i*(270/Math.max(4,K-1));return dunya(286,150,'bahce')+`<rect x="0" y="134" width="360" height="30" fill="#8E9296" ${S2}/>${Array.from({length:K},(_,i)=>`<path d="M${f1(X(i))} 164v8" stroke="${I}" stroke-width="3"/>`).join('')}<g transform="translate(${f1(X(ex.yol)+14)} 104) scale(.62)">${iaRes('bayrak')}</g><g data-a="kd"></g><g data-a="rb"><g transform="translate(0 112) scale(.62)">${iaRes('oyunrobot')}</g></g>`+
  (ex.izle?s.d.map((v,i)=>`<g data-a="e${i}"><rect x="${f1(this.X(ex,i)-w/2+3)}" y="14" width="${f1(w-6)}" height="34" rx="8" fill="${v?GK.green:GK.steel}" ${S2}/>${yazi(f1(this.X(ex,i)),39,v,{s:22,c:'#fff'})}</g>`).join('')
   :tepsi(206,74)+s.d.map((v,i)=>`<g data-k="b${i}" aria-label="${i+1}. dilim ${v}"><rect x="${f1(this.X(ex,i)-w/2)}" y="210" width="${f1(w)}" height="66" fill="transparent"/><rect x="${f1(this.X(ex,i)-w/2+2.5)}" y="${v?222:226}" width="${f1(w-5)}" height="44" rx="9" fill="${v?GK.green:'#D8CDB4'}" ${S3}/>${yazi(f1(this.X(ex,i)),v?252:256,v,{s:22,c:v?'#fff':I})}</g>`).join('')+git(314,246,'Başlat',{w:66,h:50,s:14,kapali:s.mesgul}))+`<path data-a="im" d="" fill="${GK.red}" ${S2}/>`},
 hareket(svg,s,dt,A,ex){const K=ex.yol+1,X=i=>48+i*(270/Math.max(4,K-1)),n=ex.n;let i=-1;if(s.mesgul){const lim=s.r.c?s.r.i+.62:n;if(s.p<lim){const e=Math.floor(s.p);s.p=Math.min(lim,s.p+dt/.62);if(Math.floor(s.p)!==e)A.ses('tick')}else{if(!s.bit){s.bit=1;s.t=0;A.ses(s.ok?'coin':'thud')}s.t+=dt;if(!s.ok&&s.t>1.2){const c=s.r.c,k=s.r.x<ex.yol;Object.assign(s,{mesgul:false,p:0,x:0,t:0});A.yanlis(c?'Dur! Yolda kedi vardı. O dilimde sinyal 0 olmalı.':k?'Bayrağa varamadı. Daha çok 1 gerekiyor.':'Bayrağı geçti. Bir tane 1 fazla.');A.yenile();return}}
   i=Math.min(n-1,Math.floor(s.p));let x=0;for(let j=0;j<n;j++){if(!s.d[j])continue;x+=cl((s.p-j)/.85,0,1)}s.x=x}
  T(q(svg,'rb'),`translate(${f1(X(Math.min(s.x,ex.yol+.6)))} ${f1(s.mesgul&&s.d[i]&&!s.bit?Math.sin(s.p*30)*1.5:0)})`);const kd=q(svg,'kd');if(kd&&ex.kedi){const v=!s.mesgul?1:s.p<ex.kedi[ex.kedi.length-1]+1?1:0;s.kx=(s.kx==null?1:s.kx)+((v)-(s.kx==null?1:s.kx))*Math.min(1,dt*3.4);kd.innerHTML=`<g transform="translate(${f1(X(ex.nerede)+6)} ${f1(118-(1-s.kx)*64)}) scale(${f1(.5-(1-s.kx)*.12)})" opacity="${f1(s.kx+.4)}">${iaRes('kedi')}</g>`}
  const im=q(svg,'im');if(im)im.setAttribute('d',s.mesgul&&!s.bit?`M${f1(this.X(ex,i)-8)} ${ex.izle?58:204}h16l-8 ${ex.izle?-8:10}Z`:'')}};

/* ================= DERSLER ================= */
const EH=[['evet','Evet'],['hayir','Hayır']];
dersYaz('ek07',{v:2,title:'Direnç ve Kondansatör',is:'Akımı kıs, enerjiyi biriktir!',ogren:[['direnc','Akımı azaltır'],['kondansator','Enerji biriktirir'],['led:on','LED güvende']],ex:[
 {t:'oyna',q:'Flaşı doldur, gece fotoğrafı çek.',sahne:'flas',atis:1,tip:'Gösterge kırmızı çizgiye gelsin.',neden:'Enerji birikti, sonra bir anda ışık oldu.'},
 {t:'kelime',ad:'Kondansatör',p:'Enerjiyi biriktirir, gerekince bir anda verir.',res:'kondansator'},
 {t:'oyna',q:'LED’i güvenle yakacak direnci seç.',sahne:'kisici',volt:5,sec:[0,300,10000],hedef:300,tip:'Hiç yoksa çok akım gelir, çok büyükse az.',neden:'300 Ω akımı tam kararında tuttu.'},
 {t:'kelime',ad:'Direnç',p:'Akımın geçişini zorlaştırır, akımı azaltır. Birimi ohm (Ω).',res:'direnc'},
 {t:'sor',q:'LED\'i dirençsiz bağladık. Ne olur?',sahne:'kisici',volt:5,sec:[0],hedef:300,bas0:0,opts:['Bir an parlar, bozulur','Güzelce yanar'],a:0,oynat:['git'],sure:1700,neden:'Akımı kısan bir şey yoktu, LED fazla akımdan yandı.',tip:'Musluğu sonuna kadar açmak gibi.'},
 {t:'sor',q:'Bu kez kocaman bir direnç taktık. LED nasıl yanar?',sahne:'kisici',volt:5,sec:[10000],hedef:300,bas0:10000,opts:['Çok sönük','Çok parlak'],a:0,oynat:['git'],sure:1500,neden:'Direnç büyüdükçe akım azalır.',tip:'Musluğu iyice kısarsan su nasıl akar?'},
 {t:'oyna',boss:true,q:'Pil 9 V oldu. Uygun direnci seç.',sahne:'kisici',volt:9,sec:[100,300,500,9000],hedef:500,tip:'Pil güçlenince direnç de büyümeli.',neden:'Daha güçlü pile daha büyük direnç.'}]});

dersYaz('ek08',{v:2,title:'LED ve Diyot',is:'Akım neden tek yönden geçiyor?',ogren:[['kapitek','Tek yönlü kapı'],['led:on','Uzun bacak artıya'],['direnc','Direnci unutma']],ex:[
 {t:'oyna',q:'Diyodu doğru yöne çevir, lambayı yak.',sahne:'gecit',ters:1,tip:'Üçgenin ucu lambaya baksın.',neden:'Kapı açıldı, akım lambaya ulaştı.'},
 {t:'kelime',ad:'Diyot',p:'Akımı yalnız bir yönde geçiren kapı.',sahne:'gecit',ters:0,oynat:['git'],sure:1700},
 {t:'sor',q:'Diyot ters duruyor. Pili bağlayınca ne olur?',sahne:'gecit',ters:1,opts:['Lamba yanar','Akım kapıda kalır'],a:1,oynat:['git'],sure:1500,neden:'Ters diyot akımı geçirmez.',tip:'Kapı akımın geldiği yöne mi bakıyor?'},
 {t:'kelime',ad:'LED',p:'Işık veren diyot. Uzun bacağı pilin artısına bağlanır.',res:'led:on'},
 {t:'sor',q:'Bisikletin LED\'i yanmıyor. Pil dolu, tel sağlam. Ne denersin?',res:'led',opts:['LED\'i ters çeviririm','Direnci ters çeviririm'],a:0,neden:'LED yönlüdür, direncin yönü fark etmez.',tip:'Hangisi tek yönlü kapıydı?'},
 {t:'oyna',boss:true,q:'LED\'i çevir, direncini seç, yak!',sahne:'ledkur',volt:5,direnc:[47,220,1000],tip:'Uzun bacak artıya. Direnç ne çok küçük ne çok büyük.',neden:'Yön doğru, direnç kararında. LED pırıl pırıl!'}]});

dersYaz('ek09',{v:2,title:'Transistör',is:'Minik bir sinyal, koca motoru nasıl çalıştırır?',ogren:[['transistor','Elektronik düğme'],['bir','1: çalış'],['sifir','0: dur']],ex:[
 {t:'oyna',q:'Kartın sinyaliyle büyük motoru çalıştır.',sahne:'transistor',tip:'Doğrudan motora bağlayınca güç yetiyor mu?',neden:'Küçük sinyal kapıyı açtı, motorun gücü pilden geldi.'},
 {t:'kelime',ad:'Transistör',p:'Küçük bir sinyalle açılıp kapanan elektronik düğme.',res:'transistor'},
 {t:'sor',q:'Kartı doğrudan motora bağladık. Ne olur?',sahne:'transistor',kur:['dogrudan'],kes:224,opts:['Motor hızla döner','Motor yalnız titrer'],a:1,oynat:['git'],sure:1500,neden:'Kartın verdiği akım büyük motora yetmez.',tip:'Kart çok az akım verebilir.'},
 {t:'kelime',ad:'Sinyal',p:'1 “çalış”, 0 “dur” demektir. Bilgisayarlar da böyle konuşur.',res:['bir','sifir']},
 {t:'sor',q:'Sinyaller 1, 1, 0, 1. Robot kaç adım yürür?',sahne:'sinyal',n:4,yol:4,bas0:'1101',opts:['2','3','4'],sabit:1,a:1,oynat:['git'],sure:3000,neden:'Her 1 bir adım, 0 ise bekleme.',tip:'Birleri say.'},
 {t:'oyna',boss:true,q:'Kedi yoldan geçiyor. Robotu durdur, sonra bayrağa ulaştır.',sahne:'sinyal',n:6,yol:3,kedi:[1,2],nerede:2,tip:'Kedi geçerken 0 ver, gidince 1.',neden:'Durdu, bekledi, yürüdü. Hepsi 0 ve 1 ile!'}]});

dersYaz('ekg3',{v:2,title:'Görev: Bozuk oyuncak',gorev:{h:'Bozuk oyuncak',p:'Küçük kardeşin oyuncak arabası sustu: farı yanmıyor, motoru dönmüyor. Onar bakalım.',son:'Araba yeniden yolda, kardeşin çok sevindi!'},ogren:[['led:on','Farı yaktın'],['transistor','Motoru döndürdün'],['bir','Komut verdin']],ex:[
 {t:'oyna',q:'Farın LED’i ters. Doğru yöne çevir.',sahne:'gecit',ters:1,led:1,tip:'Üçgenin ucu akımın gittiği yöne.',neden:'Far yandı!'},
 {t:'oyna',q:'Far yine bozulmasın. Doğru direnci tak.',sahne:'kisici',volt:6,sec:[0,400,10000],hedef:400,tip:'Ne hiç, ne de çok büyük.',neden:'Akım kısıldı, far güvende.'},
 {t:'oyna',q:'Kartın sinyaliyle motoru çalıştır.',sahne:'transistor',tip:'Araya elektronik düğme koy.',neden:'Transistör motoru pilden besledi.'},
 {t:'sor',q:'Motora hep 0 sinyali geliyor. Araba ne yapar?',res:'sifir',opts:['Durur','Hızlanır','Geri gider'],a:0,neden:'0, “dur” demek.',tip:'0 ne demekti?'},
 {t:'oyna',boss:true,q:'Son deneme! Kediyi bekle, bayrağa var.',sahne:'sinyal',n:6,yol:4,kedi:[2,3],nerede:3,tip:'Kediye varmadan dur, geçince devam et.',neden:'Oyuncak tamir oldu!'}]});

kupaYaz('ek3',[
 {t:'sor',q:'LED\'in akımını hangisi kısar?',opts:[['direnc','Direnç'],['pil','Pil'],['kablo','Kablo']],a:0,neden:'Direnç akımı azaltır.'},
 {t:'sor',q:'Kondansatör ne yapar?',res:'kondansator',opts:['Enerji biriktirir','Işık verir','Akımı ölçer'],a:0,neden:'Biriktirir, sonra bir anda verir.'},
 {t:'sor',q:'Diyot ters. Lamba yanar mı?',sahne:'gecit',ters:1,opts:EH,sabit:1,a:1,oynat:['git'],sure:1500,neden:'Ters diyot akımı geçirmez.'},
 {t:'oyna',q:'LED’i güvenle yakacak direnci seç.',sahne:'kisici',volt:5,sec:[0,250,9000],hedef:250,tip:'Ortadakini dene.',neden:'Tam kararında.'},
 {t:'sor',q:'Büyük motorun gücü nereden gelir?',opts:[['pil','Pilden'],['arduino','Kartın sinyalinden']],a:0,neden:'Sinyal yalnız kapıyı açar, güç pildedir.'},
 {t:'oyna',boss:true,q:'Kediyi bekle, bayrağa ulaş.',sahne:'sinyal',n:6,yol:3,kedi:[0,1],nerede:1,tip:'Kedi hemen önünde, önce bekle.',neden:'Sabırlı robot!'}]);

CIZGI.ekle({
ek07:['lab',['LED cız etti, söndü!','tuh','wow','s',['led 250 1.15 tit']],['Akımı biraz kısalım!','tik','think','s',['direnc 200 1 zip','led:on 314 .9 zip']]],
ek08:['gece',['Bisikletin ışığı yanmıyor!','tuh','sad','s',['bisiklet 210 1.05','led 320 .7 tit']],['Belki ters takılmıştır!','vij','think','s',['donsag 196 .7 zip','led:on 296 1 zip']]],
ek09:['atolye',['Motor kıpırdamıyor bile!','virr','sad','s',['arduino 196 .85','motor 312 .9 tit']],['Araya bir düğme koyalım!','tik','cheer','s',['transistor 210 1 zip','motor 314 .9 zip']]],
ekg3:['atolye',['Oyuncağım bozuldu!','tuh','sad','s',['araba 250 1.2 tit']],['Tamir vakti!','oldu','cheer','s',['led 178 .75 zip','transistor 250 .75 zip','motor 322 .75 zip']],'Farını yak, motorunu döndür!']});
})();
