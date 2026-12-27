/* #BilimKıvılcımı · Yazılım müfredatı (5 ünite; 6. ünite "Robot yazılımı" js/egitim.js içinde)
   Her ders: kısa bilgi kartı → tanıma → hatırlama → uygulama → biraz zor son soru (boss).
   Etkileşimli alıştırmalar (tahmin, ayir, canli, kaydir) js/etkilesim.js'te; görselleri (FIG) js/data.js'te.
   Her ünitenin 4. dersi "Görev": hikâyeli, karışık tekrar.
   Ders kimlikleri (u1l1…) ilerleme kaydına bağlı: değiştirme. data.js'ten ÖNCE yüklenir. */
'use strict';
/* Robot haritası: . boş, # duvar, * yıldız, R robot. Yön: 0 yukarı, 1 sağ, 2 aşağı, 3 sol */
const YAZ=[
/* ===================== 1. ÜNİTE: ALGORİTMA ===================== */
{id:'u1',title:'Algoritma',desc:'Adım adım düşünmeyi öğren.',deco:'happy',
 guide:[{h:'Algoritma nedir?',p:'Bir işi yapmak için sırayla izlenen adımlara algoritma denir. Yemek tarifi de bir algoritmadır.'},
        {h:'Sıra önemlidir',p:'Bilgisayar adımları yazıldığı sırayla yapar. Sıra yanlışsa sonuç da yanlış olur.'},
        {h:'Hata',p:'Programdaki yanlışa hata (bug) denir. Hatayı bulup düzeltmeye hata ayıklama denir.'}],
 lessons:[
 {id:'u1l1',rev:2,title:'Algoritma nedir?'},
 {id:'u1l2',rev:2,title:'Robota komut ver'},
 {id:'u1l3',rev:2,title:'Hata avcısı'},
 {id:'u1l4',rev:2,title:'Görev: Kayıp künefe'}
]},

/* ===================== 2. ÜNİTE: DÖNGÜLER ===================== */
{id:'u2',title:'Döngüler',desc:'Aynı işi tekrar tekrar yaptır.',deco:'wow',
 guide:[{h:'Döngü nedir?',p:'Aynı komutları tekrar tekrar yaptırmaya döngü denir.',code:'4 kez tekrarla:\n    İleri git'},
        {h:'Kısa ve doğru',p:'Bu program dört kez "İleri git" yazmakla aynıdır. Döngü programı kısaltır.'},
        {h:'İçeriden başlayan satırlar',p:'Döngüye ait komutlar biraz içeriden başlar. Yalnızca onlar tekrarlanır.'}],
 lessons:[
 {id:'u2l1',rev:2,title:'Tekrar eden adımlar'},
 {id:'u2l2',rev:2,title:'Döngülü robot'},
 {id:'u2l3',rev:2,title:'Döngüyle düşün'},
 {id:'u2l4',rev:2,title:'Görev: Halay zamanı'}
]},

/* ===================== 3. ÜNİTE: KOŞULLAR ===================== */
{id:'u3',title:'Koşullar',desc:'Bilgisayara karar verdir.',deco:'cheer',
 guide:[{h:'Eğer',p:'Koşul doğru ya da yanlış olabilen bir sorudur. Doğruysa içindeki komut çalışır.',code:'Eğer ışık kırmızıysa:\n    Dur'},
        {h:'Değilse',p:'Koşul yanlışsa ne yapılacağını "Değilse" söyler. İki yoldan biri mutlaka seçilir.',code:'Eğer yağmur yağıyorsa:\n    Şemsiye al\nDeğilse:\n    Şapka tak'},
        {h:'Karşılaştırma',p:'> büyüktür, < küçüktür, == eşittir, != eşit değildir demektir. >= büyük ya da eşit, <= küçük ya da eşit demektir. Sonuç ya doğrudur ya yanlış.'}],
 lessons:[
 {id:'u3l1',rev:2,title:'Eğer'},
 {id:'u3l2',rev:2,title:'Değilse'},
 {id:'u3l3',rev:2,title:'Karşılaştır'},
 {id:'u3l4',rev:2,title:'Görev: Akıllı trafik'}
]},

/* ===================== 4. ÜNİTE: DEĞİŞKENLER ===================== */
{id:'u4',title:'Değişkenler',desc:'Bilgiyi kutularda sakla.',deco:'happy',
 guide:[{h:'Değişken bir kutudur',p:'Değişken, üzerinde adı yazan bir kutuya benzer. İçine bilgi koyarız.',code:'puan = 5'},
        {h:'= işareti',p:'Burada = "kutuya koy" demektir, matematikteki eşittir değildir.',code:'puan = 5\npuan = puan + 2\n# puan artık 7'},
        {h:'Sayaç',p:'Her turda bir artan değişkene sayaç denir. Döngülerle birlikte çok kullanılır.'}],
 lessons:[
 {id:'u4l1',rev:2,title:'Bilgi kutusu'},
 {id:'u4l2',rev:2,title:'Kutuyu değiştir'},
 {id:'u4l3',rev:2,title:'Sayaç'},
 {id:'u4l4',rev:2,title:'Görev: Oyun skoru'}
]},

/* ===================== 5. ÜNİTE: PYTHON ===================== */
{id:'u5',title:'İlk Python kodum',desc:'Gerçek bir programlama dili yaz.',deco:'cheer',
 guide:[{h:'Python',p:'Python gerçek bir programlama dilidir. Dünyada milyonlarca kişi kullanır.'},
        {h:'print ile yazdır',p:'Ekrana yazı yazdırmak için print kullanılır. Yazılar tırnak içine yazılır.',code:'print("Merhaba!")'},
        {h:'Girinti önemli',p:'for ve if satırları iki noktayla (:) biter. İçlerindeki satırlar 4 boşluk içeriden başlar.',code:'for i in range(3):\n    print("Hey!")'}],
 lessons:[
 {id:'u5l1',rev:2,title:'print ile yazdır'},
 {id:'u5l2',rev:2,title:'Python\'da değişken'},
 {id:'u5l3',rev:2,title:'for döngüsü'},
 {id:'u5l4',rev:2,title:'if ile karar'},
 {id:'u5l5',rev:2,title:'Görev: Hesap makinesi'}
]},
/* ===================== 6. ÜNİTE: ROBOT YAZILIMI ===================== */
{id:'u6',field:'yazilim',title:'Robot yazılımı',desc:'Girdi, çıktı ve sensörle karar veren robotlar.',badge:'Robot Yazılımcısı',
 guide:[{h:'Girdi, işlem, çıktı',p:'Her program girdi alır, işler ve çıktı verir. Robotta girdi sensörlerden gelir, çıktı motorlara gider.'},
        {h:'Algıla, karar ver, hareket et',p:'Robot programı bu üç işi durmadan tekrarlar. FRC robotları bunu saniyede 50 kez yapar.'},
        {h:'Otonom',p:'Robotun kimse kumanda etmeden, kendi programıyla çalışmasına otonom denir.'}],
 lessons:[
 {id:'yz1',rev:2,title:'Program nasıl çalışır?',desc:'Girdi, işlem ve çıktı.'},
 {id:'yz2',rev:2,title:'Algıla, karar ver, hareket et',desc:'Sensörle karar veren robot.'},
 {id:'yz3',rev:2,title:'Otonom robot',desc:'Kimse kumanda etmeden çalışan robot.'},
 {id:'yz4',rev:2,title:'Görev: Robot maçı',desc:'Öğrendiklerinle robotu yarıştır.'}
]}
];

/* ===================== 7. ÜNİTE: FONKSİYONLAR =====================
   U dizisinin sonuna eklenir (egitim.js): kupa kayıtları ünite sırasına bağlı olduğu için araya girmez. */
const YAZ7={id:'u7',field:'yazilim',ord:5.5,icon:'puzzle',title:'Fonksiyonlar',desc:'Kendi komutlarını yarat.',badge:'Fonksiyon Ustası',deco:'wow',
 guide:[{h:'Fonksiyon nedir?',p:'Bir işi yapan komutları tek bir isim altında topladığımız pakete fonksiyon denir. Bir kez yazar, istediğimiz kadar kullanırız.',code:'def selamla():\n    print("Merhaba!")\n\nselamla()'},
        {h:'Tanımla ve çağır',p:'def ile fonksiyonu tanımlarız. Adını ve parantezleri yazınca fonksiyon çalışır. Buna çağırmak denir.'},
        {h:'Parametre ve return',p:'Parantez içine verdiğimiz bilgiye parametre denir. return, fonksiyonun bulduğu sonucu geri verir.',code:'def iki_kat(x):\n    return x * 2'}],
 gloss:[
  ['Fonksiyon','Bir işi yapan, adı olan komut paketi.','def selamla():'],
  ['Tanımlamak','Fonksiyonu def ile yazmak. Henüz çalışmaz.'],
  ['Çağırmak','Fonksiyonun adını parantezle yazıp çalıştırmak.','selamla()'],
  ['Parametre','Fonksiyona verilen bilgi.','selamla("Ela")'],
  ['return','Fonksiyonun bulduğu sonucu geri vermesi.','return x * 2']],
 lessons:[
 {id:'u7l1',rev:2,title:'Kendi komutun'},
 {id:'u7l2',rev:2,title:'Parametre'},
 {id:'u7l3',rev:2,title:'Sonuç döndür'},
 {id:'u7l4',rev:2,title:'Görev: Robot kumandası'}
]};

/* ===================== 8. ÜNİTE: LİSTELER ===================== */
const YAZ8={id:'u8',field:'yazilim',ord:5.6,icon:'notebook',title:'Listeler',desc:'Birçok bilgiyi tek kutuda sakla.',badge:'Liste Kaşifi',deco:'happy',
 guide:[{h:'Liste nedir?',p:'Liste, birçok bilgiyi sırayla tutan bir kutudur. Köşeli parantezle yazılır.',code:'meyveler = ["elma", "nar", "incir"]'},
        {h:'Sıra numarası 0\'dan başlar',p:'Listenin ilk elemanı 0. sıradadır. meyveler[0] elmayı verir.'},
        {h:'Listeyle döngü',p:'for ile listedeki her elemana tek tek bakabiliriz.',code:'for m in meyveler:\n    print(m)'}],
 gloss:[
  ['Liste','Birçok bilgiyi sırayla tutan kutu.','["elma", "nar"]'],
  ['Eleman','Listenin içindeki her bir bilgi.'],
  ['İndeks','Elemanın sıra numarası. 0\'dan başlar.','meyveler[0]'],
  ['len','Listede kaç eleman olduğunu verir.','len(meyveler)'],
  ['append','Listenin sonuna eleman ekler.','meyveler.append("kiraz")']],
 lessons:[
 {id:'u8l1',rev:2,title:'Liste nedir?'},
 {id:'u8l2',rev:2,title:'Listeyi değiştir'},
 {id:'u8l3',rev:2,title:'Listeyle döngü'},
 {id:'u8l4',rev:2,title:'Görev: Robot envanteri'}
]};
