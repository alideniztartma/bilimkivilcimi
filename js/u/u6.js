/* #BilimKıvılcımı · Yazılım 6. ünite (u6, robotun aklı): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Yeni sahne: hizyol (hız × süre: robot kaç metre gider). fonk, iso: oyun-yazilim.js · duvar, fren: ek4.js · sistem: ek5.js */
'use strict';
(function(){
const dersYaz=(id,d)=>{izlet(d.ex);window.dersYaz(id,d)},kupaYaz=(u,L)=>window.kupaYaz(u,izlet(L));
const {I,S2,S3,cl,f1,q,T,yazi,golge,dunya,tepsi,etiket,tus,git}=OC;
RES.giris=()=>`<rect x="-8" y="-30" width="50" height="60" rx="10" fill="${GK.blue}" ${S3}/><path d="M-46 0H-14" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M-46 0H-14" stroke="${GK.ember}" stroke-width="7" stroke-linecap="round"/><path d="M-22 -15L0 0L-22 15Z" fill="${GK.ember}" ${S3}/>`;
RES.cikis=()=>`<rect x="-42" y="-30" width="50" height="60" rx="10" fill="${GK.blue}" ${S3}/><path d="M8 0H34" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M8 0H34" stroke="${GK.green}" stroke-width="7" stroke-linecap="round"/><path d="M26 -15L48 0L26 15Z" fill="${GK.green}" ${S3}/>`;

/* ===== Hız × süre ===== {hiz:2 (metre/saniye), hedef?:6 (metre; süreyi çocuk seçer), sure0?:3 (izletme)} */
OYN.hizyol={yuk:ex=>ex.hedef&&!ex.izle?280:206,kes:()=>200,ip:'Kaç saniye gitsin? Seç, sonra yolla.',coz:ex=>Array(ex.hedef/ex.hiz-1).fill('art').concat('git'),bas:ex=>({n:ex.sure0||1,t:0,p:0}),bitti:s=>s.ok&&s.p>=s.n,
 parmak(s,ex,m){if(s.mesgul||ex.izle)return null;const h=ex.hedef/ex.hiz;return s.n===h?{x:304,y:246}:!s.el||m>1?{x:s.n<h?208:62,y:246}:null},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='git'){Object.assign(s,{mesgul:true,p:0,t:0,duy:0,ok:!ex.hedef||s.n*ex.hiz===ex.hedef});A.ses('motor');return}s.el=1;s.n=cl(s.n+(k==='art'?1:-1),1,6);A.ses('tick')},
 X(ex,m){const M=Math.max(ex.hedef||0,(ex.sure0||0)*ex.hiz,6*Math.min(ex.hiz,2))+ex.hiz;return 46+m*(286/M)},
 ciz(s,ex){const M=Math.max(ex.hedef||0,(ex.sure0||0)*ex.hiz,6*Math.min(ex.hiz,2))+ex.hiz;let o=dunya(280,150,'saha');for(let m=0;m<=M;m++)o+=`<path d="M${f1(this.X(ex,m))} 150v${m%ex.hiz?7:13}" stroke="${I}" stroke-width="3"/>`+(m%ex.hiz?'':yazi(f1(this.X(ex,m)),180,m,{s:13}));return o+yazi(20,180,'m',{s:13})+(ex.hedef?`<g transform="translate(${f1(this.X(ex,ex.hedef)+16)} 116) scale(.7)">${iaRes('bayrak')}</g>`:'')+`<g data-a="rb"></g><g data-a="st"></g>${etiket(278,26,`Saniyede ${ex.hiz} m`,{s:13})}`+(!ex.hedef||ex.izle?'':tepsi(204,68)+tus('azal',62,238,66,46,'−',{s:22,ad:'Süreyi kısalt'})+yazi(135,236,s.n,{s:26})+yazi(135,258,'saniye',{s:12})+tus('art',208,238,66,46,'+',{s:22,ad:'Süreyi uzat'})+git(304,238,'Yolla',{w:76,h:48,kapali:s.mesgul}))},
 hareket(svg,s,dt,A,ex){if(s.mesgul){if(s.p<s.n){const e=Math.floor(s.p);s.p=Math.min(s.n,s.p+dt*1.65);if(Math.floor(s.p)!==e)A.ses('tick')}else{s.t+=dt;if(!s.duy){s.duy=1;A.ses(s.ok?'coin':'thud')}if(!s.ok&&s.t>1.1){const y=s.n*ex.hiz;Object.assign(s,{mesgul:false,p:0,t:0});A.yanlis(`${s.n} saniyede ${y} metre gitti. ${y<ex.hedef?'Bayrağa yetişmedi.':'Bayrağı geçti.'}`);A.yenile();return}}}
  const m=s.p*ex.hiz,x=this.X(ex,m),r=q(svg,'rb');if(r)r.innerHTML=golge(x,152,24)+Array.from({length:Math.floor(s.p+.001)},(_,i)=>`<path d="M${f1(this.X(ex,i*ex.hiz)+3)} 143H${f1(this.X(ex,(i+1)*ex.hiz)-3)}" stroke="${i%2?GK.blue:GK.ember}" stroke-width="7" stroke-linecap="round"/>`).join('')+`<g transform="translate(${f1(x)} ${f1(112+(s.mesgul&&s.p<s.n?Math.sin(s.p*30)*1.2:0))}) scale(.62)">${iaRes('oyunrobot')}</g>`;
  const k=q(svg,'st');if(k){const u=s.p%1;k.innerHTML=`<circle cx="44" cy="42" r="28" fill="#FBF6EA" ${S3}/><path d="M44 42L${f1(44+20*Math.sin(u*6.283))} ${f1(42-20*Math.cos(u*6.283))}" stroke="${GK.red}" stroke-width="4" stroke-linecap="round"/>${yazi(98,50,Math.floor(s.p+.001)+' sn',{s:20})}`}}};

/* ================= DERSLER ================= */
const EH=[['evet','Evet'],['hayir','Hayır']];
dersYaz('yz1',{v:2,title:'Program nasıl çalışır?',is:'Makineye sayı at, sırrını çöz!',ogren:[['giris','Girdi: giren'],['cip','İşlem: içeride olan'],['cikis','Çıktı: çıkan']],ex:[
 {t:'oyna',q:'Makineye sayı ver, kuralını bul.',sahne:'fonk',kural:'x + 2',secim:['x + 2','x * 2','x + 3'],tip:'İki farklı sayı dene, giren ile çıkanı karşılaştır.',neden:'Her sayıya 2 ekliyordu.'},
 {t:'kelime',ad:'Girdi',p:'Programa giren bilgi: bastığın tuş, ölçülen sıcaklık.',res:'giris'},
 {t:'kelime',ad:'Çıktı',p:'Programın verdiği sonuç: ekrandaki yazı, dönen motor.',res:'cikis'},
 {t:'sor',q:'Hesap makinesinde 2 + 3 yazdın, 5 çıktı. Girdi hangisi?',res:'hesap',opts:['2 + 3','5'],a:0,neden:'Sen 2 + 3 verdin, makine 5 çıkardı.',tip:'Makineye ne girdin?'},
 {t:'sor',q:'2 + 3 işlemini on kez yaparsan ne çıkar?',res:'hesap',opts:['Hep 5','Her seferinde başka sayı'],a:0,neden:'Bu hesapta girdi ve kural değişmiyor; sonuç hep 5.',tip:'Kural değişti mi?'},
 {t:'oyna',boss:true,q:'Bu makine daha zor. Kuralını bul!',sahne:'fonk',kural:'x * 3',secim:['x * 3','x + 3','x + 6'],tip:'Önce 1’i, sonra 5’i dene.',neden:'Her sayıyı üçe katlıyor. Sır çözüldü!',sv:[{kural:'x * 2',secim:['x * 2','x + 2','x + 1']},{},{kural:'x * 2 + 1',secim:['x * 2 + 1','x * 3','x + 3']}]}]});

const RZ=[['mesafesensor','Göz'],['cip','Beyin'],['motor','Motor']];
dersYaz('yz2',{v:2,title:'Algıla, karar ver, hareket et',is:'Robotun gözü, beyni, ayağı var!',ogren:[['mesafesensor','Algılar'],['cip','Karar verir'],['teker','Hareket eder']],ex:[
 {t:'oyna',q:'Robot duvarı görüyor ama durmuyor. Kopuk bağlantıyı onar.',sahne:'sistem',zin:RZ,kop:[0],tip:'Sinyali gönder. Nerede kesiliyor?',neden:'Göz beyne ulaştı, beyin “dur” dedi.'},
 {t:'kelime',ad:'Robot döngüsü',p:'Algıla, karar ver, hareket et. Robot bunu saniyede birçok kez yapar.',sahne:'sistem',zin:RZ,kop:[],oynat:['git'],sure:2200},
 {t:'sor',q:'Duvar 20 cm’den yakınsa robot durur. 50 cm uzaktaysa ne yapar?',res:'mesafesensor',opts:[['ok:sag','Yürür'],['dur','Durur']],a:0,neden:'50, 20\'den küçük değil. Yol açık.',tip:'50 cm yakın mı?'},
 {t:'sor',q:'Gözleri kapalı robot duvara yaklaşınca durur mu?',res:'bant',opts:EH,sabit:1,a:1,neden:'Algılamadan karar veremez.',tip:'Gözün kapalı koşar mısın?'},
 {t:'oyna',boss:true,q:'Robot durana kadar 10 cm kayıyor. Fren yerini seç.',sahne:'fren',kay:10,sec:[8,25,75],dogru:1,tip:'Kaymaya yer bırak ama çok erken durma.',neden:'Gördü, karar verdi, tam zamanında durdu.'}]});

dersYaz('yz3',{v:2,title:'Otonom robot',is:'Kumanda yok, robot kendi gidiyor!',ogren:[['robot','Kendi programıyla gider'],['saat','Hız × süre = yol'],['bayrak','Önceden planla']],ex:[
 {t:'oyna',q:'Robotu kendi programıyla yıldıza götür.',sahne:'iso',harita:['..*','R#.'],yon:0,en:5,tip:'Robotun baktığı yöne göre düşün.',neden:'Programı yazdın, robot tek başına gitti.'},
 {t:'kelime',ad:'Otonom',p:'Kimse sürmeden, kendi programıyla çalışan.',res:'robot'},
 {t:'sor',q:'Saniyede 2 metre giden robot 3 saniyede kaç metre gider?',sahne:'hizyol',hiz:2,sure0:3,opts:['5 m','6 m','9 m'],sabit:1,a:1,oynat:['git'],sure:3200,neden:'2 + 2 + 2 = 6 metre.',tip:'Her saniyeye bir 2 ekle.'},
 {t:'oyna',q:'Bayrağa 8 metre var. Robot kaç saniye gitmeli?',sahne:'hizyol',hiz:2,hedef:8,tip:'2, 4, 6, 8. Kaç kez saydın?',neden:'4 saniye × 2 metre = 8 metre.'},
 {t:'sor',q:'Hangisi otonom?',opts:[['kumanda','Kumandalı araba'],['trafik:y','Kendi değişen trafik ışığı']],a:1,neden:'Işığı kimse elle değiştirmez, programı değiştirir.',tip:'Hangisinde bir insan düğmeye basıyor?'},
 {t:'oyna',boss:true,q:'Engellere çarpmadan yıldıza giden yolu yaz.',sahne:'iso',harita:['..#*','.#..','R...'],yon:1,en:8,tip:'Önce yolu parmağınla çiz.',neden:'Robot tek başına bitirdi!',sv:[{harita:['..*','.##','R..'],yon:0,en:6},{},{harita:['.#.*','.#..','...#','R#..'],yon:0,en:11}]}]});

dersYaz('yz4',{v:2,title:'Görev: Robot maçı',gorev:{h:'Robot maçı',p:'Büyük maç başlıyor! İlk 15 saniye robot tek başına, sonra takım devreye giriyor.',son:'Son saniyede sayı! Kupa sizin.'},ogren:[['robot','Otonom başladı'],['ok:sag','Kuralla döndü'],['yildiz','Puan topladı']],ex:[
 {t:'oyna',q:'Otonom bölüm: robot mavi karede ne yapsın?',sahne:'iso',harita:['R.m','##.','*.m'],yon:1,en:4,kural:'mavi',tip:'Robotun gözünden bak: yıldız sağında mı, solunda mı?',neden:'Tek kural bütün yolu çözdü.'},
 {t:'oyna',q:'Puan kutusunu satırlara göre güncelle.',sahne:'kumbara',ad:'puan',bas:0,is:['puan = puan + 4','puan = puan + 4','puan = puan - 2'],tip:'Kutudaki sayıyla başla.',neden:'4, 8, sonra ceza: 6 puan.'},
 {t:'sor',q:'Robot yanlış yöne döndü. Takım önce ne yapsın?',res:'bocek',opts:['Hangi adımda yanıldığını bulsun','Bütün programı silsin'],a:0,neden:'Hatalı adımı bulursan yalnız onu düzeltirsin.',tip:'Bir harf yanlışsa defteri atar mısın?'},
 {t:'sor',q:'Son 3 saniye! Robot saniyede 3 metre gidiyor. Kaç metre gider?',sahne:'hizyol',hiz:3,sure0:3,opts:['6 m','9 m','33 m'],sabit:1,a:1,oynat:['git'],sure:3200,neden:'3 + 3 + 3 = 9 metre.',tip:'Üç kez üç.'},
 {t:'oyna',boss:true,q:'Robotu yıldızdaki yükleme alanına götür!',sahne:'iso',harita:['..#*','.#..','...#','R#..'],yon:0,en:10,tip:'Duvarların arasındaki boşluğu bul.',neden:'Yükleme tamam, maç sizin!',sv:[{harita:['.#*','...','R#.'],en:7},{},{harita:['.#..*','.#.#.','...#.','R#...'],en:11}]}]});

kupaYaz('u6',[
 {t:'sor',q:'Düğmeye bastın, zil çaldı. Çıktı hangisi?',opts:[['zil:on','Zilin sesi'],['dugme','Düğmeye basmak']],a:0,neden:'Basmak girdi, ses çıktı.'},
 {t:'oyna',q:'Makinenin gizli kuralını bul.',sahne:'fonk',kural:'x + 3',secim:['x + 3','x * 3','x * 2'],tip:'İki sayı dene.',neden:'Her seferinde 3 fazla.'},
 {t:'sor',q:'Robotun göz bağlantısı kopmuş. Motor çalışır mı?',sahne:'sistem',zin:RZ,kop:[0],opts:EH,sabit:1,a:1,oynat:['git'],sure:1500,neden:'Beyne haber gitmedi.'},
 {t:'oyna',q:'Bayrağa 9 metre var. Robot kaç saniye gitmeli?',sahne:'hizyol',hiz:3,hedef:9,tip:'3, 6, 9.',neden:'3 saniye.'},
 {t:'sor',q:'Kimse sürmeden giden robota ne denir?',res:'robot',opts:['Otonom','Kumandalı'],a:0,neden:'Kendi programıyla gider.'},
 {t:'oyna',boss:true,q:'Yolu yaz, yıldıza ulaş.',sahne:'iso',harita:['.#*','...','R#.'],yon:0,en:7,tip:'Ortadaki boşluktan geç.',neden:'Yıldız senin!'}]);

CIZGI.ekle({
yz1:['lab',['2 attım, 4 çıktı!','virr','wow','s',['!2 176 34 zip','cip 250 .9','!4 326 34 zip']],['İçeride ne oluyor?','tik','think','s',['giris 186 .9 zip','cikis 314 .9 zip']]],
yz2:['saha',['Robot duvarı nasıl gördü?','hop','think','s',['robot 206 .95','tas 316 .95']],['Göz, beyin, ayak!','tik','cheer','s',['mesafesensor 172 .7 zip','cip 250 .7 zip','teker 328 .7 zip']]],
yz3:['saha',['Kumandayı kaybettim!','tuh','wow','s',['kumanda 250 1.1 tit']],['Olsun, kendi gider!','vij','cheer','s',['robot 206 .95 zip','bayrak 314 .9 sal']]],
yz4:['saha',['Büyük maç başlıyor!','davul','cheer','s',['cark 194 .95 zip','robot 312 .9 zip']],['Önce tek başına!','vij','wow','s',['robot 200 .95 zip','yildiz 314 .85 zip']],'Robotunu maça hazırla!']});
/* İçerik revizyonu: eski yayın bu düzeltilmiş derslere geri yazılmasın. */
{const idler=new Set(['yz1']);U.forEach(u=>u.lessons.forEach(l=>{if(idler.has(l.id))l.rev=DERS_REV+2}))}
})();
