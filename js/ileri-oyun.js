/* #BilimKıvılcımı · İleri ünitelere oynanan alıştırmalar: mini canlı kod (Python, Arduino), dişli, kaldıraç, canlı algoritma, kaydırıcılı deney.
   egitim.js'ten SONRA, icerik.js ve dersler.js'ten ÖNCE yüklenir. Her listedeki alıştırmalar o dersin son sorusunun
   (Büyük Meydan Okuma) hemen önüne eklenir. Seçeneklerde doğru cevap ilk sıradadır; ekranda karışık gelir. */
'use strict';
const ILERI_EK={
/* ===== Yazılım · İlk Python kodum ===== */
u5l3:[
 {t:'kod',dil:'py',q:'Ekrana 3 kez «Anka uçuyor!» yazsın. Sayıyı seç, Çalıştır.',kod:'for i in range({0}):\n    print("Anka uçuyor!")',sec:[['3','2','5']],hedef:{cikti:['Anka uçuyor!','Anka uçuyor!','Anka uçuyor!']},tip:'range(3) döngüyü 3 kez döndürür.'}],
u5l4:[
 {t:'kod',dil:'py',q:'Ekranda «Geçtin!» yazsın. Puanı seç.',kod:'puan = {0}\nif puan > 50:\n    print("Geçtin!")\nelse:\n    print("Tekrar dene")',sec:[['80','50','30']],hedef:{cikti:['Geçtin!']},tip:'50 > 50 yanlıştır. Puan 50\'den büyük olmalı.'}],
u5l5:[
 {t:'kod',dil:'py',q:'Hesap makinesi 20 göstersin. Sayıyı ve işlemi seç.',kod:'a = 12\nb = {0}\nprint(a {1} b)',sec:[['8','4','10'],['+','-','*']],hedef:{cikti:['20']},tip:'12 + 8 = 20.'}],
/* ===== Yazılım · Fonksiyonlar ===== */
u7l1:[
 {t:'kod',dil:'py',q:'Anka 4 kez zıplasın! Sayıyı seç.',kod:'def zipla():\n    print("Hop!")\n\nfor i in range({0}):\n    zipla()',sec:[['4','3','2']],hedef:{cikti:['Hop!','Hop!','Hop!','Hop!']},tip:'Fonksiyonu 4 kez çağırmalıyız: range(4).'}],
u7l2:[
 {t:'kod',dil:'py',q:'Ekranda «Merhaba Anka» yazsın.',kod:'def selamla(isim):\n    print("Merhaba", isim)\n\nselamla({0})',sec:[['"Anka"','Anka','isim']],hedef:{cikti:['Merhaba Anka']},tip:'Yazı tırnak içinde verilir: "Anka".'}],
u7l3:[
 {t:'kod',dil:'py',q:'Ekranda 14 çıksın.',kod:'def iki_kat(x):\n    return x * 2\n\nsonuc = iki_kat({0})\nprint(sonuc)',sec:[['7','14','2']],hedef:{cikti:['14']},tip:'iki_kat sayıyı 2 ile çarpar: 7 × 2 = 14.'},
 {t:'kod',dil:'py',q:'Fonksiyon sonucu geri versin. Boşluğu doldur.',kod:'def topla(a, b):\n    {0} a + b\n\nprint(topla(3, 4))',sec:[['return','print','def']],hedef:{cikti:['7']},tip:'Sonucu geri vermek için return yazılır.'}],
u7l4:[
 {t:'order',q:'Kıvılcım topu sepete atsın! Adımları sırala.',lines:true,items:['Topa git','Topu tut','Kolu kaldır','Sepete at'],extra:['Dans et'],tip:'Önce topa gidip tutmalı, sonra kolu kaldırıp atmalı.'},
 {t:'kod',dil:'py',q:'Robot toplam 5 adım gitsin.',kod:'def ileri(metre):\n    for i in range(metre):\n        print("vın")\n\nileri({0})\nileri(2)',sec:[['3','2','5']],hedef:{cikti:['vın','vın','vın','vın','vın']},tip:'3 + 2 = 5.'}],
/* ===== Yazılım · Listeler ===== */
u8l1:[
 {t:'kod',dil:'py',q:'Ekranda «Mersin» yazsın. Sıra numarasını seç.',kod:'sehirler = ["Antakya", "Adana", "Mersin"]\nprint(sehirler[{0}])',sec:[['2','3','1']],hedef:{cikti:['Mersin']},tip:'Sıra numarası 0\'dan başlar: 0, 1, 2.'}],
u8l2:[
 {t:'kod',dil:'py',q:'Çantaya silgi ekle.',kod:'canta = ["kalem", "defter"]\ncanta.{0}("silgi")\nprint(canta)',sec:[['append','print','len']],hedef:{cikti:["['kalem', 'defter', 'silgi']"]},tip:'append listenin sonuna ekler.'}],
u8l3:[
 {t:'kod',dil:'py',q:'Puanları topla: ekranda 10 çıksın. Kutuları izle!',kod:'puanlar = [3, 5, 2]\ntoplam = {0}\nfor p in puanlar:\n    toplam = toplam + p\nprint(toplam)',sec:[['0','1','3']],hedef:{cikti:['10']},tip:'Toplam kutusu 0\'dan başlamalı.'}],
u8l4:[
 {t:'kod',dil:'py',q:'Bütün vidaları say: ekranda 40 çıksın.',kod:'vidalar = [12, 8, 20]\ntoplam = 0\nfor v in {0}:\n    toplam = toplam + v\nprint(toplam)',sec:[['vidalar','v','toplam']],hedef:{cikti:['40']},tip:'Döngü listenin kendisini dolaşır: for v in vidalar.'}],
/* ===== Elektronik · Devre elemanları: yükler ve birimler (eskiden 2. dersteydi, başlangıç için zordu) ===== */
ek07:[
 {t:'info',fig:'ekYuk',h:'Minik yükler',p:'Her şey <b>atomlardan</b> oluşur. Atomun içinde minik yükler var.',adim:['Ortada artı (+) <b>protonlar</b>, çevrede eksi (−) <b>elektronlar</b> var.','<b>Zıt yükler çeker</b>, aynı yükler iter.','Elektronlar akınca <b>akım</b> olur. Birimi <b>amper (A)</b>.','Pilin itme gücü <b>gerilimdir</b>. Birimi <b>volt (V)</b>. Bir kalem pil 1,5 volttur.']},
 {t:'match',q:'Eşleştir.',pairs:[['Elektron','Eksi yüklü'],['Proton','Artı yüklü'],['Volt','Pilin itme gücü'],['Amper','Akan elektrik']]},
 {t:'type',q:'Kumandada 1,5 voltluk 2 pil art arda takılı. Toplam kaç volt?',a:['3','üç','uc'],tip:'1,5 + 1,5 = 3.'}],
/* ===== Elektronik · Arduino ile Kodlama ===== */
eka1:[
 {t:'kod',dil:'ino',q:'Kartı çalıştır: LED yanıp sönsün!',kod:'void setup() {\n  pinMode(13, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(13, {0});\n  delay(500);\n  digitalWrite(13, LOW);\n  delay(500);\n}',sec:[['HIGH','LOW','OUTPUT']],hedef:{yan:{13:3}},dongu:3,tip:'HIGH pini açar, LED yanar.'}],
eka2:[
 {t:'kod',dil:'ino',q:'LED 4 kez yanıp sönsün.',kod:'void setup() {\n  pinMode(8, OUTPUT);\n  for (int i = 0; i < {0}; i++) {\n    digitalWrite(8, HIGH);\n    delay(300);\n    digitalWrite(8, LOW);\n    delay(300);\n  }\n}\n\nvoid loop() {\n}',sec:[['4','3','5']],hedef:{yan:{8:4}},tip:'i 0, 1, 2, 3 olur: 4 tur.'},
 {t:'kod',dil:'ino',q:'Sarı LED hiç sönmüyor! Düzelt.',kod:'void setup() {\n  pinMode(12, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(12, HIGH);\n  delay(300);\n  digitalWrite(12, {0});\n  delay(300);\n}',sec:[['LOW','HIGH','12']],hedef:{yan:{12:3}},renk:{12:'sari'},dongu:3,tip:'Söndürmek için LOW yazılır.'}],
eka3:[
 {t:'kod',dil:'ino',q:'Işık değeri 300’den küçükken LED yansın. Başlangıç 150. Kuralı seç.',kod:'void setup() {\n  pinMode(9, OUTPUT);\n}\n\nvoid loop() {\n  int isik = analogRead(A0);\n  if (isik {0} 300) {\n    digitalWrite(9, HIGH);\n  } else {\n    digitalWrite(9, LOW);\n  }\n}',sec:[['<','>','==']],sensor:{ad:'Işık',bas:150,min:0,max:1023},hedef:{son:{9:1},senaryolar:[{sensor:150,son:{9:1}},{sensor:299,son:{9:1}},{sensor:300,son:{9:0}},{sensor:700,son:{9:0}}]},dongu:1,tip:'Karanlıkta sensör küçük sayı verir: isik < 300.'},
 
 {t:'kod',dil:'ino',q:'Sıcaklık 28 °C’yi aşınca fan (8. pin) çalışsın. Eşiği seç.',kod:'void setup() {\n  pinMode(8, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int sicaklik = analogRead(A0) / 10;\n  Serial.println(sicaklik);\n  if (sicaklik > {0}) {\n    digitalWrite(8, HIGH);\n  } else {\n    digitalWrite(8, LOW);\n  }\n}',sec:[['28','40','90']],sensor:{ad:'Isı',bas:350,min:0,max:600},hedef:{son:{8:1},senaryolar:[{sensor:280,son:{8:0}},{sensor:290,son:{8:1}},{sensor:350,son:{8:1}}]},dongu:1,tip:'Hedef 28 °C’yi aşınca açılması. 28 eşiğini seç.'}],
ekag:[
 {t:'kod',dil:'ino',q:'Yeşilden sonra sarı yansın. Sarı 12. pinde.',kod:'void loop() {\n  digitalWrite(13, HIGH);\n  delay(3000);\n  digitalWrite(13, LOW);\n  digitalWrite({0}, HIGH);\n  delay(1000);\n  digitalWrite(12, LOW);\n  digitalWrite(11, HIGH);\n  delay(3000);\n  digitalWrite(11, LOW);\n}',sec:[['12','11','13']],renk:{11:'kirmizi',12:'sari',13:'yesil'},hedef:{yan:{12:2}},dongu:2,tip:'Sarı LED 12. pinde.'},
 {t:'kod',dil:'ino',q:'Yayalar için zil 3 kez ötsün.',kod:'void setup() {\n  for (int i = 0; i < {0}; i++) {\n    tone(8, 880);\n    delay(200);\n    noTone(8);\n    delay(200);\n  }\n}\n\nvoid loop() {\n}',sec:[['3','2','8']],hedef:{ses:3},tip:'Döngü 3 tur dönmeli: i < 3.'}],
/* ===== Mekanik · Robotun Mekanik Sistemleri ===== */
mkr1:[
 {t:'info',h:'Hızı hesapla',p:'<b>Hız = yol ÷ zaman</b>.',adim:['Robot 6 metreyi 2 saniyede gitti.','6 ÷ 2 = 3. Saniyede 3 metre gider.']},
 {t:'type',q:'Robot 10 saniyede 50 metre gidiyor. Saniyede kaç metre gider? (sadece sayıyı yaz)',a:['5','beş'],tip:'50 ÷ 10 = 5.'},
 {t:'gear',q:'Motor dişlisi saat yönünde dönüyor. Tekerlek dişlisi hangi yöne döner?',teeth:[12,36],ask:'dir',target:1,first:1},
 {t:'kaydir',q:'Robot rampayı çıkamıyor. İdeal durumda tork 3 kat olsun.',sahne:'disli',bas:20,hedef:[60,60],tip:'Tork oranı = çıkış dişi ÷ 20. 60 dişte ideal tork 3 kat olur.'}],
mkr2:[
 {t:'gear',q:'Toplayıcının üst silindiri saat yönünde dönüyor. Alt silindir hangi yöne döner?',teeth:[20,20],ask:'dir',target:1,first:1,tip:'Birbirine geçen dişliler ters döner. Silindirler zıt yönde döner, top arada içeri çekilir.'},
 {t:'kod',dil:'ino',q:'Topu bırakmak için kapağı tam aç: 90 derece.',kod:'#include <Servo.h>\nServo kapak;\n\nvoid setup() {\n  kapak.attach(9);\n  kapak.write(0);\n  delay(500);\n  kapak.write({0});\n}\n\nvoid loop() {\n}',sec:[['90','0','180']],hedef:{servo:90},tip:'write(90) kolu 90 dereceye çevirir.'}],
mkr3:[
 {t:'lever',q:'Kolun ucunda 20 kg yük var. 40 kg karşı ağırlığı nereye koyarsın?',left:[20,4],right:40},
 {t:'lever',q:'Kol 30 kg kutuyu 2. delikte tutuyor. 20 kg ağırlık nereye?',left:[30,2],right:20},
 {t:'order',q:'Robot kolu kutuyu rafa koysun! Adımları sırala.',lines:true,items:['Kolu indir','Kutuyu tut','Asansörü kaldır','Kutuyu bırak'],extra:['Tekerleği sök'],tip:'Önce kol iner, kutu tutulur, asansör kalkar ve kutu rafa bırakılır.'}],
mkrg:[
 {t:'kod',dil:'ino',q:'Atış kolu yavaşça 90 dereceye kalksın.',kod:'#include <Servo.h>\nServo kol;\n\nvoid setup() {\n  kol.attach(9);\n  for (int a = 0; a <= {0}; a += 30) {\n    kol.write(a);\n    delay(300);\n  }\n}\n\nvoid loop() {\n}',sec:[['90','60','180']],hedef:{servo:90},tip:'Döngü a = 90 olunca son kez çalışır.'},
 {t:'gear',q:'Asansörün üç dişlisi var. En hızlı hangisi döner? Dokun.',teeth:[30,10,20],ask:'fast'}],
/* ===== Mekanik · Mekanik Parçalar ve Yapılar ===== */
mk10:[
 {t:'gear',q:'Hangi dişli en hızlı döner? Dokun.',teeth:[30,15,45],ask:'fast'}],
mk11:[
 {t:'gear',q:'Üç dişli zincir gibi bağlı. Turuncu dişli hangi yöne döner?',teeth:[18,12,24],ask:'dir',target:2,first:1}],
mk12:[
 {t:'info',h:'Denge kuralı',p:'Artık hesaplayabiliriz: <b>ağırlık × uzaklık</b> iki tarafta eşit olmalı.',adim:['40 kg, 3. delik: 40 × 3 = 120.','Öteki taraf da 120 olursa denge olur.']},
 {t:'lever',q:'Köprü dengede kalsın. 40 kg yük solda 3. delikte. 30 kg nereye?',left:[40,3],right:30}],
mkg4:[
 {t:'lever',q:'Kamyon köprünün solunda, 2. delikte, 60 kg. 40 kg karşı ağırlık nereye?',left:[60,2],right:40}],
/* ===== Mekanik · Tasarım ve Mühendislik ===== */
mk15:[
 {t:'info',h:'Kuvveti ölçelim',p:'Kuvvetin birimi <b>newton</b>, kısaca <b>N</b>.',adim:['Bir elmayı elinde tutmak yaklaşık 1 N ister.','10 kiloluk kutuyu kaldırmak yaklaşık 100 N ister.']},
 {t:'mc',q:'Hangisini kaldırmak daha çok newton ister?',opts:['Dolu sırt çantası','Bir elma','Bir tüy'],a:0,tip:'Ağır olan daha çok kuvvet ister.'}],
mk13:[
 {t:'gear',q:'Dört dişli yan yana. Turuncu dişli hangi yöne döner?',teeth:[16,24,16,24],ask:'dir',target:3,first:-1}],
mkg5:[
 {t:'lever',q:'Mancınığın kolu: 10 kg taş solda 4. delikte. 20 kg karşı ağırlık nereye?',left:[10,4],right:20},
 {t:'kaydir',q:'Dişli oranını ayarla: ideal durumda tork 2 kat olsun.',sahne:'disli',bas:20,hedef:[40,40],tip:'40 ÷ 20 = 2. İdeal durumda tork iki katına çıkar.'}]
};
U.forEach(u=>u.lessons.forEach(l=>{const add=ILERI_EK[l.id];if(!add)return;
  const bi=l.ex.findIndex(e=>e&&e.boss);l.ex.splice(bi<0?l.ex.length:bi,0,...add.map(e=>Object.assign({},e)))}));
