/* #BilimKıvılcımı · Alanlar: Yazılım, Mekanik, Elektronik
   Her alan, kodlama yolundaki gibi ünitelerden oluşan bir yol haritasıdır.
   Yeni ünite eklemek için U.push(...) ile field alanı verilmiş bir ünite ekleyin.
   Ünitenin dersleri, rehberi (guide) ve kupa adı (badge) olmalı. "soon" listesi yolun sonunda "Yakında" diye görünür. */
'use strict';

const FIELDS=[
 {id:'yazilim',title:'Yazılım',icon:'code',desc:'Algoritmadan Python\'a, robot yazılımına kadar.',soon:['Değişkenler ve veri tipleri','Robotu otonom sürmek']},
 {id:'mekanik',title:'Mekanik',icon:'gear',desc:'Kuvvetten dişlilere, basit makinelerden kendi tasarımına.',soon:['CAD ile robot tasarımı','Atölyede şasi yapımı']},
 {id:'elektronik',title:'Elektronik',icon:'chip',desc:'Akımdan devrelere, LED ve sensörlerden kendi elektronik sistemine.',soon:['Lehim ve konnektörler','Arduino ile kodlama']}
];
U.forEach(u=>{if(!u.field)u.field='yazilim'});
U.forEach((u,i)=>{if(!u.badge)u.badge=['Algoritmacı','Döngü Ustası','Karar Verici','Kutu Bekçisi','Pythoncu'][i]});

U.push(
{id:'u6',field:'yazilim',title:'Robot yazılımı',desc:'Girdi, çıktı ve sensörle karar veren robotlar.',badge:'Robot Yazılımcısı',
 guide:[{h:'Girdi, işlem, çıktı',p:'Her program girdi alır, işler ve çıktı verir. Robotta girdi sensörlerden gelir, çıktı motorlara gider.'},
        {h:'Algıla, karar ver, hareket et',p:'Robot programı bu üç işi durmadan tekrarlar. FRC robotları bunu saniyede 50 kez yapar.'}],
 lessons:[
 {id:'yz1',rev:2,title:'Program nasıl çalışır?',desc:'Girdi, işlem ve çıktı.',
  gorev:{h:'Kıvılcım\'ın beyni',p:'Kıvılcım\'ın içinde bir program çalışıyor. Girdi alıyor, işliyor, çıktı veriyor. Bu üç adımı çözersek robotu anlarız!',son:'Kıvılcım\'ın beynini çözdün: girdi, işlem, çıktı!'},
  ex:[
  {t:'tahmin',once:'yzHesap',sonra:'yzHesap5',q:'Hesap makinesine 2 + 3 yazıp = tuşuna basıyoruz. Aynısını 10 kez yaparsak ne çıkar?',opts:['Hep 5 çıkar','Her seferinde farklı çıkar'],a:0,neden:'Bilgisayarın keyfi yoktur. Aynı girdiyle aynı adımları yapar, hep aynı çıktıyı verir.',tip:'Program her seferinde aynı adımları aynı sırayla yapar.'},
  {t:'info',fig:'gio',h:'Girdi, işlem, çıktı',p:'Her program üç adımda çalışır.',adim:['<span><b>Girdi</b>: programa dışarıdan gelen bilgi. Hesap makinesinde bastığın tuşlar.</span>','<span><b>İşlem</b>: programın yaptığı iş. Mesela toplamak.</span>','<span><b>Çıktı</b>: programın verdiği sonuç. Ekrandaki sayı.</span>']},
  {t:'ayir',q:'Hangisi girdi, hangisi işlem, hangisi çıktı?',kutular:['Girdi','İşlem','Çıktı'],ogeler:[['Klavyede basılan tuş',0],['Kameranın gördüğü top',0],['Sayıları toplamak',1],['Mesafeye bakıp karar vermek',1],['Ekranda görünen sonuç',2],['Motorun dönmesi',2]],tip:'Dışarıdan gelen bilgi girdidir, programın yaptığı iş işlemdir, dışarıya verilen sonuç çıktıdır.'},
  {t:'match',q:'Kavramları anlamlarıyla eşleştir.',pairs:[['Girdi','Klavyeden yazılan sayı'],['İşlem','Sayıları toplamak'],['Çıktı','Ekranda görünen sonuç'],['Hata','Programdaki yanlış']]},
  {t:'mc',q:'Marketin kapısı biri yaklaşınca kendiliğinden açılıyor. Kapının açılması nedir?',opts:['Çıktı','Girdi','İşlem'],a:0,tip:'Yaklaşan kişi girdidir. Kapının açılması programın sonucudur, yani çıktı.'},
  {t:'canli',sahne:'genel',kim:'kivilcim',q:'Hesap makinesi programını kur ve Çalıştır! Kıvılcım ne dersen harfiyen yapacak.',adimlar:[{id:'al',t:'İki sayıyı al',i:'pen'},{id:'top',t:'Sayıları topla',i:'plus',hata:'Elimde sayı yok, neyi toplayayım? Önce girdi gelir: iki sayıyı almalıydık.'},{id:'yaz',t:'Sonucu ekrana yaz',i:'tv',hata:'Ekrana yazacak sonuç yok, ekran bomboş kaldı! Önce işlem yapılır: sayıları toplamalıydık.'}],fazla:[{id:'sil',t:'Sayıları sil',i:'trash',hata:'Sayıları sildim! Kutular boşaldı, hesaplayacak bir şey kalmadı. Bu adım programa ait değil.'}],tip:'Önce girdi (sayılar), sonra işlem (toplama), en son çıktı (sonuç).'},
  {t:'info',h:'Kodu satır satır oku',p:'Bilgisayar satırları yukarıdan aşağıya sırayla okur. <code>yaz</code> komutu kutudakini ekrana yazar.',code:'sayı = 4\nsayı = sayı + 3\nyaz(sayı)   # 7'},
  {t:'type',q:'Bu program ekrana ne yazar?',code:'sayı = 4\nsayı = sayı + 3\nyaz(sayı)',a:['7','yedi'],tip:'Kutuda 4 vardı, 3 eklendi: 7.'},
  {t:'line',q:'Program 10 yazmalı ama 2 yazıyor. Hangi satır hatalı?',lines:['a = 6','b = 4','toplam = a - b','yaz(toplam)'],a:[2],tip:'6 − 4 = 2 eder. 10 bulmak için eksi yerine artı kullanılmalı.'},
  {t:'ayir',boss:true,q:'BÜYÜK MEYDAN OKUMA: Kıvılcım\'ın bir anını parçala! Hangisi girdi, işlem, çıktı?',kutular:['Girdi','İşlem','Çıktı'],ogeler:[['Mesafe sensörü 35 cm okudu',0],['Işık sensörü değeri okudu',0],['35, 20\'den küçük mü diye bakmak',1],['İki sensörün ortalamasını almak',1],['Motor yavaşladı',2],['Ekrana "Engel var" yazıldı',2]],tip:'Sensör ölçümleri girdi, karşılaştırma ve hesap işlem, motor ve ekran çıktıdır.'}
 ]},
 {id:'yz2',rev:2,title:'Algıla, karar ver, hareket et',desc:'Sensörle karar veren robot.',
  gorev:{h:'Kıvılcım\'ın gözleri',p:'Kıvılcım\'a sensörler taktık: mesafe, ışık, sıcaklık. Şimdi bu sensörlerin söylediğine göre karar vermeyi öğreteceğiz.',son:'Kıvılcım algılıyor, karar veriyor, hareket ediyor!'},
  ex:[
  {t:'tahmin',once:'yzMesafe',sonra:'yzMesafeSon',q:'Programda "Eğer mesafe < 20: Dur" yazıyor. Duvar 50 cm uzakta. Kıvılcım ne yapar?',opts:['Yürümeye devam eder','Hemen durur'],a:0,neden:'50, 20\'den küçük değil. Koşul yanlış, robot yürür. Mesafe 20 cm\'in altına düşünce durur.',tip:'Koşul doğru olana kadar robot yürür.'},
  {t:'info',fig:'sdh',h:'Robotun üç işi',p:'Sensörler robotun gözü ve kulağıdır. Robot üç işi durmadan tekrarlar.',adim:['<span><b>Algılar</b>: sensörden değer okur.</span>','<span><b>Karar verir</b>: koşula bakar.</span>','<span><b>Hareket eder</b>: motoru sürer. FRC robotları bunu saniyede 50 kez yapar.</span>']},
  {t:'match',q:'Robotun parçalarını görevleriyle eşleştir.',pairs:[['Sensör','Çevreyi ölçer'],['Motor','Robotu hareket ettirir'],['Eğer','Karar verir'],['Döngü','İşi sürekli tekrarlar']]},
  {t:'ayir',q:'Robotun işlerini algıla, karar ver, hareket et olarak ayır.',kutular:['Algıla','Karar ver','Hareket et'],ogeler:[['Mesafeyi ölçmek',0],['Işığı okumak',0],['Eğer mesafe < 20 diye bakmak',1],['Koşulu karşılaştırmak',1],['Motoru durdurmak',2],['Sola dönmek',2]],tip:'Sensör okumak algılamak, koşula bakmak karar vermek, motoru sürmek hareket etmektir.'},
  {t:'fill',q:'Engel yakınsa robot durmalı. Boşluğu doldur.',code:'Sürekli tekrarla:\n    mesafe = sensörü oku\n    ___ mesafe < 20:\n        Motoru durdur',opts:['Eğer','Tekrarla','Yaz'],a:0,tip:'Karar vermek için "Eğer" kullanırız.'},
  {t:'kaydir',q:'Kıvılcım duvara çarpmadan dursun! Durma mesafesini ayarla.',sahne:'mesafe',bas:5,hedef:[20,40],tip:'Çok küçük mesafede robot duvara çarpar. Çok büyükte gereksiz yere erkenden durur.'},
  {t:'mc',q:'Mesafe sensörü 10 cm gösteriyor. Programda "Eğer mesafe < 20 ise dur" yazıyor. Robot ne yapar?',opts:['Durur','Gitmeye devam eder','Geri döner'],a:0,tip:'10, 20\'den küçüktür. Koşul doğru, robot durur.'},
  {t:'order',q:'Çizgi izleyen robotun programını sırala.',lines:true,items:['Sürekli tekrarla:','    Işık sensörünü oku','    Eğer çizgi soldaysa:','        Sola dön','    Değilse:','        Sağa dön'],tip:'En dışta sürekli tekrar; içinde önce oku, sonra karar ver, sonra dön.'},
  {t:'kaydir',q:'Kıvılcım\'ın ışık sensörü sokak lambasını yönetiyor. Kural: "Eğer ışık < eşik: Lambayı yak". Işık %30\'un altına inince lamba yansın!',sahne:'isik',bas:5,hedef:[30,30],tip:'Eşik 30 olunca ışık %30\'un altına düştüğü an koşul doğru olur ve lamba yanar.'},
  {t:'type',q:'Robotun döngüsü saniyede 50 kez çalışıyor. 2 saniyede kaç kez çalışır?',a:['100','yüz'],tip:'Her saniye 50 tur var. 2 saniye × 50 tur = 100 tur.'},
  {t:'kaydir',boss:true,q:'BÜYÜK MEYDAN OKUMA: Kıvılcım\'ın kontrol kutusu ısınıyor (20 °C\'den 38 °C\'ye). "Eğer sıcaklık >= eşik: Fanı aç". Eşiği çok erken ya da çok geç koyma!',sahne:'termostat',bas:40,hedef:[26,30],tip:'Eşik 26-30 °C arasında olunca kutu ısındığında fan çalışır ama boşuna erken açılmaz.'}
 ]}]},
/* ===== MEKANİK (FRC) ===== */
MEK[2],MEK[3],MEK[4],
/* ===== ELEKTRONİK 3-5. üniteler: eski FRC elektronik ünitelerinin (e1-e3) yerinde. Kupa kayıtları ünite sırasına bağlı. ===== */
ELK[2],ELK[3],ELK[4]
);

/* Mekanik 1. ve 2. üniteler: eski temel ünitelerin (tm1, tm2) yerinde. Kupa kayıtları ünite sırasına bağlı. */
U.push(MEK[0],MEK[1]);

/* Elektronik 1. ve 2. üniteler: eski temel ünitelerin (te1, te2) yerinde. */
U.push(ELK[0],ELK[1]);

/* Ders listeleri, sözlük ve kimlikler js/dersler.js içinde kurulur. */
