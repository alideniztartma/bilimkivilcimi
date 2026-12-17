/* #BilimKıvılcımı · Yazılım müfredatı (5 ünite; 6. ünite "Robot yazılımı" js/egitim.js içinde)
   Her ders: kısa bilgi kartı → tanıma → hatırlama → uygulama → biraz zor son soru.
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
 {id:'u1l1',title:'Algoritma nedir?',ex:[
  {t:'info',h:'Adım adım',p:'Bir işi yapmak için sırayla izlediğimiz adımlara <b>algoritma</b> denir. Yemek tarifi de bir algoritmadır: önce tavayı ısıtırsın, sonra yumurtayı kırarsın.'},
  {t:'mc',q:'Hangisi bir algoritmadır?',opts:['Bir kek tarifi','Bir elma','Mavi renk','Bir kedi'],a:0,tip:'Tarif adım adım uygulanır. Ötekiler adım değil, birer nesnedir.'},
  {t:'order',q:'Dişlerini fırçalamanın adımlarını sırala.',lines:true,plain:true,items:['Diş fırçasını al','Üstüne macun sür','Dişlerini fırçala','Ağzını çalkala'],tip:'Önce fırçayı hazırlarız, sonra fırçalarız. Çalkalamak en sona kalır.'},
  {t:'mc',q:'Önce ayakkabını, sonra çorabını giyersen ne olur?',opts:['Olmaz, sıra yanlış','Fark etmez','Daha çabuk giyinirim'],a:0,tip:'Adımların sırası önemlidir. Sıra bozulursa iş de bozulur.'},
  {t:'line',q:'Kek tarifinde hangi adım yanlış yerde?',lines:['Unla yumurtayı karıştır','Keki fırından çıkar','Karışımı kalıba dök','Kalıbı fırına koy'],a:[1],plain:true,tip:'Kek fırına girmeden çıkarılamaz. Bu adım en sona gelmeli.'},
  {t:'info',h:'Komut ve program',p:'Algoritmanın her adımına <b>komut</b> denir. Komutları bilgisayarın anlayacağı biçimde yazarsak bir <b>program</b> olur.'},
  {t:'match',q:'Eşleri bul',pairs:[['Algoritma','Sıralı adımlar'],['Komut','Tek bir adım'],['Program','Bilgisayar için yazılan adımlar']]},
  {t:'order',q:'Bir çiçek yetiştirmenin adımlarını sırala.',lines:true,plain:true,items:['Saksıya toprak koy','Tohumu ek','Su ver','Filizlenmesini bekle'],tip:'Önce toprak, sonra tohum, sonra su. Filiz en son çıkar.'},
  {t:'mc',q:'Bilgisayara "Bana sandviç yap" dedik ama hiçbir şey yapmadı. Neden?',opts:['Adımları tek tek söylemedik','Bilgisayar acıkmadı','Sandviç çok büyük'],a:0,tip:'Bilgisayar ancak açık ve sıralı komutları anlar.'},
  {t:'type',q:'Bir işi yapmak için sırayla izlenen adımlara ne denir?',a:['algoritma'],tip:'A ile başlıyor, dersin adı!'},
  {t:'order',q:'Tabletten bir oyunu açmanın adımlarını sırala.',lines:true,plain:true,items:['Tableti aç','Oyunun simgesine dokun','Oyunun açılmasını bekle','Başla tuşuna bas'],tip:'Tablet kapalıyken oyun açılmaz. Başla tuşu da oyun açıldıktan sonra görünür.'}
 ]},
 {id:'u1l2',title:'Robota komut ver',ex:[
  {t:'info',h:'Robotun üç komutu',p:'Robotumuz üç komut bilir: <b>İleri git</b>, <b>Sola dön</b> ve <b>Sağa dön</b>. Dönerken yerinden kıpırdamaz, sadece yüzünü çevirir.'},
  {t:'robot',q:'Robotu yıldıza götür. Yıldız tam karşısında!',map:['.....','.....','R..*.','.....','.....'],dir:1,max:5},
  {t:'mc',q:'Robot yukarı bakıyor ve "Sağa dön" komutunu alıyor. Artık nereye bakar?',opts:['Sağa','Sola','Aşağı','Yukarı'],a:0,tip:'Yukarı bakan biri sağa dönünce sağ tarafına bakar.'},
  {t:'mc',q:'Robot sağa bakıyor ve "Sola dön" komutunu alıyor. Artık nereye bakar?',opts:['Yukarı','Aşağı','Sola','Sağa'],a:0,tip:'Sağa bakan biri sola dönünce haritanın üst tarafına bakar.'},
  {t:'robot',q:'Robotu yıldıza götür. Bu sefer dönmen gerekecek.',map:['.R...','.....','.....','...*.','.....'],dir:1,max:8},
  {t:'match',q:'Robot "Sağa dön" komutunu alırsa nereye bakar?',pairs:[['Yukarı bakıyorsa','Sağa bakar'],['Sağa bakıyorsa','Aşağı bakar'],['Aşağı bakıyorsa','Sola bakar'],['Sola bakıyorsa','Yukarı bakar']]},
  {t:'fill',q:'Robot sağa bakıyor, yıldız iki kare ileride. Programı tamamla.',code:'1. İleri git\n2. ___',opts:['İleri git','Sağa dön','Sola dön'],a:0,tip:'Yıldız tam önünde. Bir adım daha ileri gitmesi yeter.'},
  {t:'mc',q:'Robotun önünde duvar var ve ona "İleri git" dedik. Ne olur?',opts:['Duvara çarpar','Duvarın içinden geçer','Duvarın üstünden atlar'],a:0,tip:'Robot sadece söyleneni yapar. Yolu sen planlamalısın.'},
  {t:'robot',q:'İki yıldızı da topla. Hangisinden başlayacağına sen karar ver.',map:['R.*..','.....','..*..','.....','.....'],dir:1,max:6},
  {t:'type',q:'Robot sağa bakıyor. Art arda iki kez "Sağa dön" derse nereye bakar? (yukarı, aşağı, sağa ya da sola yaz)',a:['sola','sol'],tip:'İlk dönüşte aşağı, ikincide sola bakar. İki sağa dönüş = geri dönmek.'},
  {t:'robot',q:'Duvarın yanından geçip yıldıza ulaş.',map:['.....','.....','R.#*.','.....','.....'],dir:1,max:8}
 ]},
 {id:'u1l3',title:'Hata avcısı',ex:[
  {t:'info',h:'Hata avı',p:'Programdaki yanlışa <b>hata</b> denir. İngilizcede buna <i>bug</i>, yani böcek derler. Hatayı bulup düzeltmeye <b>hata ayıklama</b> denir.'},
  {t:'line',q:'Sandviç yapma adımlarından hangisi yanlış yerde?',lines:['Ekmeği ikiye kes','Sandviçi ye','Arasına peynir koy','Ekmeği kapat'],a:[1],plain:true,tip:'Sandviç hazır olmadan yenmez. Yemek en sona gelmeli.'},
  {t:'type',q:'İngilizcede programdaki hataya hangi böceğin adı verilir?',a:['bug'],tip:'Üç harfli: b-u-g.'},
  {t:'mc',q:'Robot sağa bakıyor, yıldız tam altında. Hangi program robotu yıldıza götürür?',mono:true,opts:['Sağa dön\nİleri git','Sola dön\nİleri git','İleri git\nİleri git'],a:0,tip:'Sağa bakan robot sağa dönünce aşağı bakar. Sonra yıldıza ilerler.'},
  {t:'line',q:'Robot sağa bakıyor, yıldız bir kare yukarıda. Hangi satır hatalı?',lines:['Sağa dön','İleri git'],a:[0],tip:'Sağa bakan robot yukarı bakmak için SOLA dönmeli.'},
  {t:'robot',q:'Duvarın etrafından dolaşıp yıldıza ulaş.',map:['.....','R.#..','..#*.','.....','.....'],dir:1,max:11},
  {t:'info',h:'Hata avcısının yolu',p:'Hatayı bulmak için programı <b>satır satır</b> izle. Yanlış yeri bulunca sadece orayı düzelt, sonra tekrar dene.'},
  {t:'order',q:'Hata ayıklamanın adımlarını sırala.',lines:true,plain:true,items:['Programı çalıştır','Yanlışlığı fark et','Komutları tek tek izle','Hatalı satırı düzelt','Tekrar çalıştır']},
  {t:'fill',q:'Robot sağa bakıyor, yıldız tam yukarıda. İlk komut ne olmalı?',code:'1. ___\n2. İleri git',opts:['Sola dön','Sağa dön','İleri git'],a:0,tip:'Sağa bakan robot sola dönünce yukarı bakar.'},
  {t:'line',q:'Okula hazırlanma adımlarından hangisi yanlış yerde?',lines:['Uyan','Okula git','Giyin','Çantanı al'],a:[1],plain:true,tip:'Okula gitmek en sona gelmeli. Önce giyinip çantanı alırsın.'},
  {t:'mc',q:'Programın beklediğin gibi çalışmadı. İlk ne yaparsın?',opts:['Komutları tek tek izleyip yanlış yeri ararım','Programı tümden silerim','Bilgisayarı kapatırım'],a:0,tip:'Hata avcıları komutları sırayla izler, sadece yanlış yeri düzeltir.'}
 ]},
 {id:'u1l4',title:'Görev: Kayıp künefe',ex:[
  {t:'info',h:'Görev başlıyor!',p:'Anka\'nın künefesi Uzun Çarşı\'da kayboldu! Robot yardımcımızla onu bulacağız. Bu görevde öğrendiğin <b>her şeyi</b> kullanacaksın.'},
  {t:'order',q:'Önce bir plan yapalım. Adımları sırala.',lines:true,plain:true,items:['Evden çık','Çarşının kapısına yürü','Künefecinin dükkânını bul','Künefeyi al','Eve dön']},
  {t:'robot',q:'Çarşının girişine ulaş. Yıldız girişin yeri.',map:['.....','.....','.....','.....','R...*'],dir:0,max:9,tip:'Robot yukarı bakıyor! Önce doğru yöne dön.'},
  {t:'mc',q:'Robot aşağı bakıyor ve "Sola dön" diyoruz. Ekranda hangi yöne bakar?',opts:['Sağa','Sola','Yukarı'],a:0,tip:'Aşağı bakan robotun solu, ekranın sağ tarafıdır. Kendini robotun yerine koy!'},
  {t:'robot',q:'Tezgâhların arasından geçerek iki ipucunu topla.',map:['R.#..','..#..','.*...','.#.*.','.#...'],dir:2,max:12},
  {t:'line',q:'Robot sağa bakıyor ve tam önündeki yıldıza gitmeli. Hangi satır fazla?',lines:['İleri git','Sola dön','İleri git'],a:[1],tip:'Yıldız düz karşıda. Dönmeye gerek yok.'},
  {t:'match',q:'Görev çantasını hazırla: kavramı anlamıyla eşleştir.',pairs:[['Algoritma','Plan: sıralı adımlar'],['Komut','Robotun tek bir hareketi'],['Hata','Programdaki yanlış'],['Hata ayıklama','Yanlışı bulup düzeltmek']]},
  {t:'fill',q:'Robot yukarı bakıyor, künefe sağ tarafında. Programı tamamla.',code:'1. ___\n2. İleri git',opts:['Sağa dön','Sola dön','İleri git'],a:0,tip:'Yukarı bakan robot sağa dönünce sağa bakar.'},
  {t:'mc',q:'İki program da robotu künefeye götürüyor. Hangisi daha iyi?',mono:true,opts:['İleri git\nİleri git','Sola dön\nSola dön\nSola dön\nSola dön\nİleri git\nİleri git'],a:0,tip:'Dört kez sola dönen robot başladığı yöne bakar. Gereksiz komutlar programı uzatır.'},
  {t:'robot',q:'Son durak: künefe! Duvarın arkasından dolaş.',map:['....*','.###.','.....','.....','R....'],dir:0,max:10}
 ]}
]},

/* ===================== 2. ÜNİTE: DÖNGÜLER ===================== */
{id:'u2',title:'Döngüler',desc:'Aynı işi tekrar tekrar yaptır.',deco:'wow',
 guide:[{h:'Döngü nedir?',p:'Aynı komutları tekrar tekrar yaptırmaya döngü denir.',code:'4 kez tekrarla:\n    İleri git'},
        {h:'Kısa ve doğru',p:'Bu program dört kez "İleri git" yazmakla aynıdır. Döngü programı kısaltır.'},
        {h:'İçeriden başlayan satırlar',p:'Döngüye ait komutlar biraz içeriden başlar. Yalnızca onlar tekrarlanır.'}],
 lessons:[
 {id:'u2l1',title:'Tekrar eden adımlar',ex:[
  {t:'info',fig:'dongu',h:'Döngüyle tanış',p:'Anka yüz kez zıplayacaksa yüz kez "Zıpla" mı yazacağız? Hayır! <b>Döngü</b> aynı komutu istediğimiz kadar tekrarlatır.',code:'3 kez tekrarla:\n    Zıpla'},
  {t:'mc',q:'Hangisi bir döngüye benzer?',opts:['İp atlarken 20 kez zıplamak','Pastayı bir kez kesmek','Okulun ilk günü'],a:0,tip:'Aynı hareketi tekrar tekrar yapıyorsan ortada bir döngü vardır.'},
  {t:'mc',q:'"İleri git, İleri git, İleri git" programının kısa hâli hangisi?',mono:true,opts:['3 kez tekrarla:\n    İleri git','2 kez tekrarla:\n    İleri git','İleri git'],a:0,tip:'"3 kez tekrarla", içindeki komutu 3 kez yaptırır.'},
  {t:'fill',q:'Kurbağa 5 kez zıplamalı. Boşluğu doldur.',code:'___ kez tekrarla:\n    Zıpla',opts:['5','3','1'],a:0,tip:'Buraya yazılan sayı, kaç kez tekrarlanacağını söyler.'},
  {t:'match',q:'Eşleri bul',mono:true,pairs:[['2 kez tekrarla: Alkışla','2 alkış'],['3 kez tekrarla: Zıpla','3 zıplama'],['4 kez tekrarla: Adım at','4 adım']]},
  {t:'info',h:'İçeride mi, dışarıda mı?',p:'Döngüye ait komutlar <b>içeriden</b> başlar ve sadece onlar tekrarlanır. Hizadan başlayan satır döngünün dışındadır, bir kez çalışır.',code:'2 kez tekrarla:\n    Zıpla\nAlkışla'},
  {t:'type',q:'Bu programda Anka kaç kez zıplar?',code:'2 kez tekrarla:\n    Zıpla\nAlkışla',a:['2','iki'],tip:'Sadece içeriden başlayan "Zıpla" tekrarlanır: 2 kez.'},
  {t:'type',q:'Peki kaç kez alkışlar?',code:'2 kez tekrarla:\n    Zıpla\nAlkışla',a:['1','bir'],tip:'"Alkışla" hizadan başlıyor, döngünün dışında. Bir kez çalışır.'},
  {t:'line',q:'Anka 3 kez el sallayıp sonra bir kez eğilecek. Hangi satırın yeri yanlış?',lines:['3 kez tekrarla:','    El salla','    Eğil'],a:[2],tip:'"Eğil" içeride olursa 3 kez tekrarlanır. Hizadan başlamalı.'},
  {t:'mc',q:'Bu programda Anka toplam kaç hareket yapar?',code:'3 kez tekrarla:\n    Zıpla\n    Dön',opts:['6','3','5','2'],a:0,tip:'Her turda 2 hareket var: 3 × 2 = 6.'}
 ]},
 {id:'u2l2',title:'Döngülü robot',ex:[
  {t:'info',h:'Robota döngü',p:'Turuncu çerçeve bir döngüdür. Tekrar sayısını <b>−</b> ve <b>+</b> ile seç, komutları çerçevenin içine yerleştir.'},
  {t:'robot',q:'Robotu yıldıza götür. Tek komut yeter: İleri git. Kaç kez tekrarlanmalı?',map:['.....','.....','R...*','.....','.....'],dir:1,max:1,loop:true},
  {t:'type',q:'Robot 4 kare ilerleyecek. Döngüdeki sayı kaç olmalı?',code:'___ kez tekrarla:\n    İleri git',a:['4','dört'],tip:'Her tur bir kare. 4 kare için 4 tur.'},
  {t:'type',q:'Bu program kaç kez alkışlar?',code:'3 kez tekrarla:\n    Alkışla\n    Zıpla',a:['3','üç'],tip:'Döngü 3 tur döner, her turda bir kez alkışlanır.'},
  {t:'robot',q:'Küçük merdiven! Dört komut tekrarlanıyor: ileri, sola dön, ileri, sağa dön.',map:['..*..','.....','R....','.....','.....'],dir:1,max:4,loop:true},
  {t:'mc',q:'Merdiven programında her turda robot kaç kare ilerler?',code:'İleri git\nSola dön\nİleri git\nSağa dön',opts:['2','4','1'],a:0,tip:'İki tane "İleri git" var. Dönüşler ilerletmez.'},
  {t:'robot',q:'Merdivenden aşağı in! Döngüye dört komut koy: ileri, sağa dön, ileri, sola dön.',map:['R....','.....','.....','.....','....*'],dir:1,max:4,loop:true},
  {t:'robot',q:'Büyük merdiveni çık! Aynı dört komut, ama daha çok tekrar.',map:['...#*','..#..','.#...','#....','R....'],dir:1,max:4,loop:true},
  {t:'robot',q:'Üç yıldızı da topla. Karenin bütün kenarları eşit.',map:['R..*.','.....','.....','*..*.','.....'],dir:1,max:4,loop:true}
 ]},
 {id:'u2l3',title:'Döngüyle düşün',ex:[
  {t:'info',h:'Döngünün içinde döngü',p:'Döngünün içine başka döngü de koyabiliriz. 2 tepside 3\'er börek varsa: 2 × 3 = 6 börek. Dıştaki döngü tepsileri, içteki börekleri sayar.',code:'2 kez tekrarla:\n    3 kez tekrarla:\n        Börek ye'},
  {t:'mc',q:'Toplam kaç alkış olur?',code:'2 kez tekrarla:\n    3 kez tekrarla:\n        Alkışla',opts:['6','5','3','2'],a:0,tip:'Her dış turda 3 alkış var: 2 × 3 = 6.'},
  {t:'type',q:'Toplam kaç zıplama olur?',code:'4 kez tekrarla:\n    2 kez tekrarla:\n        Zıpla',a:['8','sekiz'],tip:'4 × 2 = 8.'},
  {t:'mc',q:'Hangi program robota bir kare çizdirir?',mono:true,opts:['4 kez tekrarla:\n    İleri git\n    Sağa dön','2 kez tekrarla:\n    İleri git\n    Sağa dön','4 kez tekrarla:\n    İleri git'],a:0,tip:'Karenin 4 kenarı var. Her kenarda ileri gidip sağa döneriz.'},
  {t:'fill',q:'Robot bir üçgen çizsin. Üçgenin kaç kenarı var?',code:'___ kez tekrarla:\n    İleri git\n    Sağa dön',opts:['3','4','6'],a:0,tip:'Üçgenin 3 kenarı vardır.'},
  {t:'order',q:'Merdiven çıkan robotun programını sırala.',lines:true,items:['4 kez tekrarla:','    İleri git','    Sola dön','    İleri git','    Sağa dön'],tip:'Önce döngünün başlığı gelir, komutlar altında ve içeriden başlar.'},
  {t:'type',q:'Robot toplam kaç adım ilerler?',code:'5 kez tekrarla:\n    İleri git\n    İleri git',a:['10','on'],tip:'Her turda 2 adım: 5 × 2 = 10.'},
  {t:'mc',q:'Robot 20 adım ilerleyecek. Döngüyle program kaç satır olur?',opts:['2 satır','20 satır','10 satır'],a:0,tip:'"20 kez tekrarla:" ve "İleri git" yeter. Döngünün gücü burada!'},
  {t:'mc',q:'Toplam kaç kez "Kıvılcım" yazılır?',code:'2 kez tekrarla:\n    "Kıvılcım" yaz\n    3 kez tekrarla:\n        "Kıvılcım" yaz',opts:['8','6','5','12'],a:0,tip:'Her dış turda 1 + 3 = 4 yazı. 2 tur: 2 × 4 = 8.'}
 ]},
 {id:'u2l4',title:'Görev: Halay zamanı',ex:[
  {t:'info',h:'Düğün var!',p:'Antakya\'da bir düğün var ve robotlar halay çekecek! Halay figürleri hep tekrar eder. Döngülerle onlara dansı öğretelim.'},
  {t:'order',q:'Halay başı anlatıyor: "İki kez sağa adım atarız, sol ayakla vururuz, sonra omuz sallarız." Figürü sırala.',lines:true,plain:true,items:['Sağa adım at','Sağa adım at','Sol ayakla vur','Omuz salla']},
  {t:'mc',q:'Bu figür 8 kez tekrarlanacak. En kısa program hangisi?',mono:true,opts:['8 kez tekrarla:\n    Sağa adım at\n    Sağa adım at\n    Sol ayakla vur\n    Omuz salla','Sağa adım at\nSağa adım at\nSol ayakla vur\nOmuz salla','4 kez tekrarla:\n    Sağa adım at'],a:0,tip:'Bütün figür döngünün içinde olmalı ve 8 kez dönmeli.'},
  {t:'type',q:'Halayda toplam kaç kez sağa adım atılır?',code:'8 kez tekrarla:\n    Sağa adım at\n    Sağa adım at\n    Sol ayakla vur',a:['16','on altı','onaltı'],tip:'Her turda 2 adım: 8 × 2 = 16.'},
  {t:'robot',q:'Robot pistin köşelerindeki üç yıldızı topluyor. Her köşede aynı hareket!',map:['.....','.R.*.','.....','.*.*.','.....'],dir:1,max:3,loop:true},
  {t:'line',q:'Davulcu 4 kez vurup sonra bir kez "Hey!" diye bağıracak. Hangi satır yanlış yerde?',lines:['4 kez tekrarla:','    Davula vur','    Hey! diye bağır'],a:[2],tip:'İçeride olursa 4 kez bağırır. Hizadan başlamalı.'},
  {t:'mc',q:'Zurnacı kaç nota çalar?',code:'3 kez tekrarla:\n    2 kez tekrarla:\n        Nota çal\n    Nefes al',opts:['6','5','9','3'],a:0,tip:'İçteki döngü 2 nota çalar. Dış döngü 3 tur: 3 × 2 = 6. Nefes nota değil!'},
  {t:'fill',q:'Robot bir kare çizerek pistin etrafında dönsün.',code:'4 kez tekrarla:\n    İleri git\n    ___',opts:['Sağa dön','İleri git','Zıpla'],a:0,tip:'Her köşede dönmesi gerek.'},
  {t:'robot',q:'Final: merdivenden sahneye çık ve yıldızı al!',map:['....*','....#','...#.','..#..','R....'],dir:0,max:4,loop:true}
 ]}
]},

/* ===================== 3. ÜNİTE: KOŞULLAR ===================== */
{id:'u3',title:'Koşullar',desc:'Bilgisayara karar verdir.',deco:'cheer',
 guide:[{h:'Eğer',p:'Koşul doğru ya da yanlış olabilen bir sorudur. Doğruysa içindeki komut çalışır.',code:'Eğer ışık kırmızıysa:\n    Dur'},
        {h:'Değilse',p:'Koşul yanlışsa ne yapılacağını "Değilse" söyler. İki yoldan biri mutlaka seçilir.',code:'Eğer yağmur yağıyorsa:\n    Şemsiye al\nDeğilse:\n    Şapka tak'},
        {h:'Karşılaştırma',p:'> büyüktür, < küçüktür, == eşittir, != eşit değildir demektir. Sonuç ya doğrudur ya yanlış.'}],
 lessons:[
 {id:'u3l1',title:'Eğer',ex:[
  {t:'info',fig:'kosul',h:'Bilgisayar da karar verir',p:'Yağmur yağıyorsa şemsiyeni alırsın. Doğru ya da yanlış olabilen bu soruya <b>koşul</b> denir ve <b>Eğer</b> ile başlar.',code:'Eğer ışık kırmızıysa:\n    Dur'},
  {t:'mc',q:'Hangisi bir koşuldur? (Cevabı doğru ya da yanlış olabilen)',opts:['Hava yağmurlu mu?','Elma','Koş!','Mavi'],a:0,tip:'Koşul, cevabı "evet" ya da "hayır" olan bir sorudur.'},
  {t:'mc',q:'Bugün hava güneşli. Ne olur?',code:'Eğer hava yağmurluysa:\n    Şemsiye al',opts:['Şemsiye almayız','Şemsiye alırız','Hava yağmurlu olur'],a:0,tip:'Hava yağmurlu değil, yani koşul yanlış. İçindeki komut çalışmaz.'},
  {t:'match',q:'Eşleri bul',pairs:[['Işık kırmızıysa','Dur'],['Acıktıysan','Yemek ye'],['Kapı çalarsa','Kapıyı aç'],['Hava soğuksa','Mont giy']]},
  {t:'mc',q:'Telefonun şarjı %90. Şarja takar mıyız?',code:'Eğer şarj azsa:\n    Şarja tak',opts:['Hayır','Evet'],a:0,tip:'%90 az değildir. Koşul yanlış olduğu için şarja takmayız.'},
  {t:'info',h:'Koşulun içi',p:'Koşula bağlı komutlar içeriden başlar. Hizadan başlayan komut koşula bağlı değildir, <b>her zaman</b> çalışır.',code:'Eğer acıktıysan:\n    Elma ye\nSu iç'},
  {t:'mc',q:'Hava soğuk değil. Hangi komut yine de çalışır?',code:'Eğer hava soğuksa:\n    Mont giy\nŞapka tak',opts:['Şapka tak','Mont giy','İkisi de','Hiçbiri'],a:0,tip:'"Şapka tak" içeriden başlamıyor, koşula bağlı değil. Her zaman çalışır.'},
  {t:'fill',q:'Boşluğu doldur.',code:'___ ışık yeşilse:\n    Karşıya geç',opts:['Eğer','Tekrarla','Değilse'],a:0,tip:'Koşul "Eğer" ile başlar. "Tekrarla" döngü içindir.'},
  {t:'type',q:'Hava soğuk. Kaç komut çalışır?',code:'Eğer hava soğuksa:\n    Mont giy\n    Atkı tak\nKapıdan çık',a:['3','üç'],tip:'Koşul doğru: içerideki 2 komut çalışır. "Kapıdan çık" zaten her zaman çalışır: 3.'},
  {t:'order',q:'Programı sırala: Köpek havlarsa kapıya bak.',lines:true,items:['Eğer köpek havlarsa:','    Kapıya bak'],tip:'Önce koşul, altında içeriden başlayan komut.'}
 ]},
 {id:'u3l2',title:'Değilse',ex:[
  {t:'info',fig:'kosul2',h:'Yol ikiye ayrılır',p:'Koşul yanlış olduğunda ne yapılacağını <b>Değilse</b> söyler. Koşul doğruysa bir yoldan, yanlışsa ötekinden gidilir.',code:'Eğer yağmur yağıyorsa:\n    Şemsiye al\nDeğilse:\n    Şapka tak'},
  {t:'mc',q:'Güneşli bir gün. Anka ne yapar?',code:'Eğer yağmur yağıyorsa:\n    Şemsiye al\nDeğilse:\n    Şapka tak',opts:['Şapka takar','Şemsiye alır','İkisini de yapar'],a:0,tip:'Yağmur yağmıyor, koşul yanlış. "Değilse" kısmı çalışır.'},
  {t:'mc',q:'"Değilse" kısmı ne zaman çalışır?',opts:['Koşul yanlış olduğunda','Koşul doğru olduğunda','Her zaman'],a:0,tip:'"Değilse" sadece koşul yanlış olduğunda devreye girer.'},
  {t:'mc',q:'Sayı 7. Ekrana ne yazılır?',code:'Eğer sayı 10\'dan büyükse:\n    "Büyük" yaz\nDeğilse:\n    "Küçük" yaz',opts:['Küçük','Büyük','Hiçbir şey'],a:0,tip:'7, 10\'dan büyük değil. Koşul yanlış, "Değilse" kısmı çalışır.'},
  {t:'type',q:'Sayı 15 olursa ekrana ne yazılır? (Tek kelime yaz.)',code:'Eğer sayı 10\'dan büyükse:\n    "Büyük" yaz\nDeğilse:\n    "Küçük" yaz',a:['büyük'],tip:'15, 10\'dan büyük. Koşul doğru, "Büyük" yazılır.'},
  {t:'mc',q:'Kapı açık. Ne yaparız?',code:'Eğer kapı kilitliyse:\n    Anahtarı kullan\nDeğilse:\n    Kapıyı it',opts:['Kapıyı iteriz','Anahtarı kullanırız','İkisini de yaparız'],a:0,tip:'Kapı kilitli değil, koşul yanlış. "Değilse" kısmı çalışır.'},
  {t:'order',q:'Programı sırala: Hava soğuksa mont giy, değilse tişört giy.',lines:true,items:['Eğer hava soğuksa:','    Mont giy','Değilse:','    Tişört giy'],tip:'Önce koşul ve altındaki iş. Sonra "Değilse" ve altındaki iş.'},
  {t:'line',q:'Bu programda bir hata var. Hangi satır?',lines:['Eğer pil bittiyse:','    Pili değiştir','Değilse','    Oyuna devam et'],a:[2],tip:'"Değilse" de iki noktayla (:) bitmeli.'},
  {t:'mc',q:'Bir koşulda "Eğer" ve "Değilse" kısımlarının ikisi birden çalışabilir mi?',opts:['Hayır, sadece biri çalışır','Evet, ikisi de çalışır','Hiçbiri çalışmaz'],a:0,tip:'Yol ikiye ayrılır, robot sadece bir yoldan gider.'},
  {t:'fill',q:'Karanlıksa lambayı yak, ___ lambayı söndür.',code:'Eğer karanlıksa:\n    Lambayı yak\n___:\n    Lambayı söndür',opts:['Değilse','Eğer','Tekrarla'],a:0,tip:'Koşul yanlışsa çalışan kısım "Değilse".'}
 ]},
 {id:'u3l3',title:'Karşılaştır',ex:[
  {t:'info',h:'Hangisi büyük?',p:'<code>&gt;</code> "büyüktür", <code>&lt;</code> "küçüktür" demektir. İşaretin geniş ağzı büyük sayıya bakar. Sonuç ya doğrudur ya yanlış.',code:'8 > 3   # doğru\n2 > 6   # yanlış'},
  {t:'mc',q:'Bu doğru mu, yanlış mı?',code:'8 > 3',opts:['Doğru','Yanlış'],a:0,tip:'8, 3\'ten büyüktür.'},
  {t:'mc',q:'Bu doğru mu, yanlış mı?',code:'5 < 2',opts:['Yanlış','Doğru'],a:0,tip:'5, 2\'den küçük değildir.'},
  {t:'info',h:'Eşit mi?',p:'İki eşittir <code>==</code> "eşit mi?" diye sorar. <code>!=</code> "eşit değil", <code>&gt;=</code> ise "büyük ya da eşit" demektir.',code:'4 == 4   # doğru\n4 != 4   # yanlış\n5 >= 5   # doğru'},
  {t:'match',q:'Eşleri bul',mono:true,pairs:[['>','büyüktür'],['<','küçüktür'],['==','eşittir'],['!=','eşit değildir']]},
  {t:'mc',q:'Bu doğru mu, yanlış mı?',code:'4 == 5',opts:['Yanlış','Doğru'],a:0,tip:'4 ile 5 eşit değildir.'},
  {t:'mc',q:'Ela 9 yaşında. Ekrana ne yazılır?',code:'Eğer yaş >= 10:\n    "Büyük çocuk" yaz\nDeğilse:\n    "Küçük çocuk" yaz',opts:['Küçük çocuk','Büyük çocuk'],a:0,tip:'9 ne 10\'dan büyük ne de 10\'a eşit. Koşul yanlış.'},
  {t:'fill',q:'Puan 50\'den büyükse kazanalım.',code:'Eğer puan ___ 50:\n    "Kazandın" yaz',opts:['>','<','=='],a:0,tip:'"Büyükse" için > kullanılır.'},
  {t:'line',q:'Hangisi YANLIŞ bir ifadedir?',lines:['7 > 3','2 == 2','6 != 6','1 < 9'],a:[2],tip:'6, 6\'ya eşit. "Eşit değil" demek yanlış olur.'},
  {t:'type',q:'Sıcaklık 30. Kaç komut çalışır?',code:'Eğer sıcaklık > 25:\n    Vantilatörü aç\n    Su iç\nDeğilse:\n    Pencereyi kapat',a:['2','iki'],tip:'30 > 25 doğru. "Eğer" kısmındaki 2 komut çalışır.'},
  {t:'mc',q:'Hangi sayıyla "Tam isabet" yazılır?',code:'Eğer sayı == 7:\n    "Tam isabet" yaz',opts:['7','17','70','Hepsi'],a:0,tip:'== sadece tam eşitlikte doğrudur.'}
 ]},
 {id:'u3l4',title:'Görev: Akıllı trafik',ex:[
  {t:'info',h:'Şehrin trafiği karıştı!',p:'Antakya\'nın yeni akıllı trafik ışığını sen programlayacaksın. Arabalar ve yayalar senin koşullarına güveniyor!'},
  {t:'match',q:'Işığın rengini arabanın yapacağı şeyle eşleştir.',pairs:[['Kırmızı','Dur'],['Sarı','Yavaşla'],['Yeşil','Geç']]},
  {t:'mc',q:'Işık sarı. Araba ne yapar?',code:'Eğer ışık == "kırmızı":\n    Dur\nDeğilse:\n    Geç',opts:['Geçer','Durur','Hiçbir şey yapmaz'],a:0,tip:'Sarı, kırmızıya eşit değil. Koşul yanlış, "Değilse" çalışır. Bu programda bir eksik var gibi, değil mi?'},
  {t:'order',q:'Yaya düğmesi programını sırala.',lines:true,items:['Eğer düğmeye basıldıysa:','    Yayalara yeşil yak','Değilse:','    Arabalara yeşil yak']},
  {t:'fill',q:'Hız 50\'den büyükse uyarı versin.',code:'Eğer hız ___ 50:\n    "Yavaşla!" yaz',opts:['>','<','=='],a:0},
  {t:'type',q:'Kavşakta 12 araba bekliyor. Ekrana ne yazılır? (Tek kelime)',code:'Eğer araba > 10:\n    "Kalabalık" yaz\nDeğilse:\n    "Sakin" yaz',a:['kalabalık','kalabalik'],tip:'12 > 10 doğru.'},
  {t:'line',q:'Ambulans gelince bütün ışıklar kırmızı olmalı. Hangi satır hatalı?',lines:['Eğer ambulans geliyorsa:','    Bütün ışıkları yeşil yak','Değilse:','    Normal çalış'],a:[1],tip:'Ambulansa yol açmak için diğer araçlar durmalı: kırmızı yak.'},
  {t:'mc',q:'Işık 3 kez yeşil yanacak. Hangi program doğru?',mono:true,opts:['3 kez tekrarla:\n    Yeşil yak\n    Bekle\n    Kırmızı yak','Eğer 3:\n    Yeşil yak','Yeşil yak\nDeğilse:\n    3'],a:0,tip:'Tekrar için döngü kullanılır. Koşul karar içindir.'},
  {t:'mc',q:'Saat 23. Ekrana ne yazılır?',code:'Eğer saat >= 22:\n    "Gece modu" yaz\nDeğilse:\n    "Gündüz modu" yaz',opts:['Gece modu','Gündüz modu','İkisi de'],a:0,tip:'23, 22\'den büyük. Koşul doğru.'},
  {t:'type',q:'Bu program kaç kez "Bip" yazar?',code:'4 kez tekrarla:\n    Eğer ışık == "kırmızı":\n        "Bip" yaz\n# Işık hep yeşil',a:['0','sıfır','sifir','hiç','hic'],tip:'Işık hiç kırmızı olmuyor. Koşul hep yanlış: hiç bip yok!'}
 ]}
]},

/* ===================== 4. ÜNİTE: DEĞİŞKENLER ===================== */
{id:'u4',title:'Değişkenler',desc:'Bilgiyi kutularda sakla.',deco:'happy',
 guide:[{h:'Değişken bir kutudur',p:'Değişken, üzerinde adı yazan bir kutuya benzer. İçine bilgi koyarız.',code:'puan = 5'},
        {h:'= işareti',p:'Burada = "kutuya koy" demektir, matematikteki eşittir değildir.',code:'puan = 5\npuan = puan + 2\n# puan artık 7'},
        {h:'Sayaç',p:'Her turda bir artan değişkene sayaç denir. Döngülerle birlikte çok kullanılır.'}],
 lessons:[
 {id:'u4l1',title:'Bilgi kutusu',ex:[
  {t:'info',fig:'kutu',h:'Adı olan kutular',p:'<b>Değişken</b>, üzerinde adı yazan bir kutuya benzer. <code>puan = 5</code> yazınca "puan" adlı kutuya 5 koyarız.'},
  {t:'mc',q:'puan kutusunda ne var?',code:'puan = 5',opts:['5','puan','0'],a:0,tip:'Kutunun adı puan, içindeki değer 5.'},
  {t:'mc',q:'Kutunun ADI hangisi?',code:'can = 3',opts:['can','3','='],a:0,tip:'= işaretinin solunda kutunun adı, sağında içine konan değer var.'},
  {t:'fill',q:'elma kutusuna 4 koy.',code:'elma ___ 4',opts:['=','+','?'],a:0,tip:'Kutuya bir şey koymak için = kullanırız.'},
  {t:'info',h:'Yazı da konur',p:'Kutuya yazı da koyabiliriz. Yazıyı <b>tırnak</b> içine alırız. Tırnak "bu bir yazı" demektir.',code:'isim = "Ela"'},
  {t:'mc',q:'isim kutusunda ne var?',code:'isim = "Ela"',opts:['Ela','isim','Hiçbir şey'],a:0,tip:'Kutunun adı isim, içindeki yazı Ela.'},
  {t:'match',q:'Eşleri bul',mono:true,pairs:[['yaş = 10','yaş kutusunda 10'],['can = 3','can kutusunda 3'],['renk = "mavi"','renk kutusunda mavi']]},
  {t:'line',q:'Kutulara yazı koyuyoruz. Hangi satır hatalı?',lines:['şehir = "Hatay"','renk = "turuncu"','hayvan = kedi'],a:[2],tip:'Yazılar tırnak içinde olmalı: hayvan = "kedi"'},
  {t:'type',q:'Bu programda kaç tane kutu (değişken) var?',code:'isim = "Can"\nyaş = 11\nşehir = "Antakya"',a:['3','üç'],tip:'isim, yaş ve şehir: üç kutu.'},
  {t:'fill',q:'Anka\'nın en sevdiği tatlıyı kutuya koy.',code:'tatlı = ___',opts:['"künefe"','künefe','(künefe)'],a:0,tip:'Yazı tırnak içinde olmalı.'}
 ]},
 {id:'u4l2',title:'Kutuyu değiştir',ex:[
  {t:'info',fig:'kutu2',h:'Yeni değer, eskisinin yerine',p:'Kutudaki değeri değiştirebiliriz. Yeni değer eskisinin <b>yerini alır</b>. Kutuya iki şey sığmaz!',code:'x = 4\nx = 9\n# x artık 9'},
  {t:'type',q:'Sonunda x kaç?',code:'x = 4\nx = 9',a:['9','dokuz'],tip:'Yeni değer eskisinin yerine geçer: x artık 9.'},
  {t:'mc',q:'Sonunda renk ne?',code:'renk = "mavi"\nrenk = "yeşil"\nrenk = "sarı"',opts:['sarı','mavi','yeşil','hepsi'],a:0,tip:'Kutuda en son konan değer kalır.'},
  {t:'info',h:'Kutuya ekle',p:'<code>puan = puan + 2</code> şöyle okunur: "puandaki sayıya 2 ekle, sonucu yine puana koy." Kumbarandaki paraya para eklemek gibi.',code:'puan = 5\npuan = puan + 2\n# puan artık 7'},
  {t:'type',q:'puan kaç oldu?',code:'puan = 5\npuan = puan + 3',a:['8','sekiz'],tip:'Kutudaki 5\'e 3 eklenir: 8.'},
  {t:'mc',q:'a kaç oldu? (* çarpı demektir)',code:'a = 2\na = a * 3',opts:['6','5','2','23'],a:0,tip:'2 × 3 = 6.'},
  {t:'match',q:'İşareti anlamıyla eşleştir.',mono:true,pairs:[['+','topla'],['-','çıkar'],['*','çarp']]},
  {t:'line',q:'Elif\'in 3 elması var, 1 elma daha alıyor. Hangi satır yanlış?',lines:['elma = 3','elma = elma - 1','Ekrana elma yaz'],a:[1],tip:'Elma aldıysa sayı artmalı: elma = elma + 1'},
  {t:'type',q:'Anka\'nın 10 künefesi var, 4\'ünü yedi. Kaç künefe kaldı?',code:'künefe = 10\nkünefe = künefe - 4',a:['6','altı','alti'],tip:'10 − 4 = 6.'},
  {t:'type',q:'Dikkatli izle! Sonunda b kaç?',code:'b = 3\nb = b + 2\nb = b * 2',a:['10','on'],tip:'Önce 3 + 2 = 5, sonra 5 × 2 = 10.'}
 ]},
 {id:'u4l3',title:'Sayaç',ex:[
  {t:'info',h:'Döngü ve değişken',p:'Her turda bir artan değişkene <b>sayaç</b> denir. Maçtaki skor tabelası gibi sayar.',code:'sayaç = 0\n3 kez tekrarla:\n    sayaç = sayaç + 1\n# sayaç artık 3'},
  {t:'mc',q:'Sayaç neden 0\'dan başlar?',opts:['Henüz hiçbir şey saymadık','Sıfır uğurludur','Bilgisayar sıfırı sever'],a:0,tip:'Saymaya başlamadan önce elimizde hiçbir şey yoktur.'},
  {t:'type',q:'Sonunda sayaç kaç?',code:'sayaç = 0\n5 kez tekrarla:\n    sayaç = sayaç + 1',a:['5','beş','bes'],tip:'Her turda 1 artar. 5 tur sonra 5 olur.'},
  {t:'type',q:'Sonunda toplam kaç?',code:'toplam = 0\n4 kez tekrarla:\n    toplam = toplam + 2',a:['8','sekiz'],tip:'Her turda 2 eklenir: 2, 4, 6, 8.'},
  {t:'mc',q:'Sonunda yıldız kaç?',code:'yıldız = 10\n3 kez tekrarla:\n    yıldız = yıldız - 1',opts:['7','13','10','3'],a:0,tip:'Her turda 1 azalır: 9, 8, 7.'},
  {t:'order',q:'Sayaç programını sırala.',lines:true,items:['sayaç = 0','3 kez tekrarla:','    sayaç = sayaç + 1'],tip:'Önce kutu 0 ile hazırlanır. Sonra döngü gelir, artırma satırı döngünün içindedir.'},
  {t:'line',q:'Bu sayaç hep 1 çıkıyor. Hangi satır yanlış yerde?',lines:['5 kez tekrarla:','    sayaç = 0','    sayaç = sayaç + 1'],a:[1],tip:'Sayaç her turda sıfırlanıyor! "sayaç = 0" döngüden ÖNCE gelmeli.'},
  {t:'fill',q:'Robot her adımda 1 puan kazansın.',code:'puan = 0\n6 kez tekrarla:\n    İleri git\n    puan = puan ___ 1',opts:['+','-','*'],a:0},
  {t:'type',q:'Sonunda para kaç?',code:'para = 1\n3 kez tekrarla:\n    para = para * 2',a:['8','sekiz'],tip:'Her turda ikiye katlanır: 2, 4, 8.'}
 ]},
 {id:'u4l4',title:'Görev: Oyun skoru',ex:[
  {t:'info',h:'Oyun tasarımcısı sensin!',p:'Bir yıldız toplama oyunu yapıyoruz. Puanları, canları ve süreyi değişkenlerle tutacağız. Hazır mısın?'},
  {t:'match',q:'Oyundaki bilgiyi kutusuyla eşleştir.',monoR:true,pairs:[['Oyuncunun adı','isim = "Defne"'],['Kalan can','can = 3'],['Toplanan yıldız','yıldız = 0']]},
  {t:'mc',q:'Oyuncu bir yıldız topladı. Hangi satır doğru?',mono:true,opts:['yıldız = yıldız + 1','yıldız = 1','yıldız + 1 = yıldız'],a:0,tip:'Kutudaki sayıya 1 ekleyip yine kutuya koyarız.'},
  {t:'type',q:'Oyuncu 2 kez tuzağa düştü. Kaç canı kaldı?',code:'can = 3\ncan = can - 1\ncan = can - 1',a:['1','bir'],tip:'3 − 1 − 1 = 1.'},
  {t:'fill',q:'Can bitince oyun bitsin.',code:'Eğer can ___ 0:\n    "Oyun bitti" yaz',opts:['==','+','='],a:0,tip:'Karşılaştırmada == kullanırız. Tek = kutuya koymaktır.'},
  {t:'type',q:'Her yıldız 10 puan. Sonunda puan kaç?',code:'puan = 0\n5 kez tekrarla:\n    puan = puan + 10',a:['50','elli'],tip:'5 × 10 = 50.'},
  {t:'order',q:'Oyunun başlangıcını sırala.',lines:true,items:['puan = 0','4 kez tekrarla:','    Yıldız topla','    puan = puan + 10']},
  {t:'mc',q:'Ekrana ne yazılır?',code:'puan = 70\nEğer puan >= 50:\n    "Yeni seviye!" yaz\nDeğilse:\n    "Tekrar dene" yaz',opts:['Yeni seviye!','Tekrar dene'],a:0,tip:'70, 50\'den büyük.'},
  {t:'line',q:'Süre her saniye 1 azalmalı ama artıyor. Hangi satır hatalı?',lines:['süre = 60','60 kez tekrarla:','    süre = süre + 1'],a:[2],tip:'Azalması için süre = süre - 1 olmalı.'},
  {t:'type',q:'Bonus turu! Sonunda puan kaç?',code:'puan = 20\n2 kez tekrarla:\n    puan = puan * 2\npuan = puan + 5',a:['85','seksen beş','seksenbeş'],tip:'20 → 40 → 80, sonra +5 = 85.'}
 ]}
]},

/* ===================== 5. ÜNİTE: PYTHON ===================== */
{id:'u5',title:'İlk Python kodum',desc:'Gerçek bir programlama dili yaz.',deco:'cheer',
 guide:[{h:'Python',p:'Python gerçek bir programlama dilidir. Dünyada milyonlarca kişi kullanır.'},
        {h:'print ile yazdır',p:'Ekrana yazı yazdırmak için print kullanılır. Yazılar tırnak içine yazılır.',code:'print("Merhaba!")'},
        {h:'Girinti önemli',p:'for ve if satırları iki noktayla (:) biter. İçlerindeki satırlar 4 boşluk içeriden başlar.',code:'for i in range(3):\n    print("Hey!")'}],
 lessons:[
 {id:'u5l1',title:'print ile yazdır',ex:[
  {t:'info',fig:'py',h:'Python\'a hoş geldin',p:'Şimdi gerçek bir programlama diliyle tanışıyoruz: <b>Python</b>. Ekrana yazı yazdırmak için <code>print</code> kullanılır. Yazı tırnak içinde olur.',code:'print("Merhaba Hatay!")'},
  {t:'mc',q:'Ekranda ne görünür?',code:'print("Bilim")',opts:['Bilim','print','"Bilim"','Hiçbir şey'],a:0,tip:'Tırnaklar ekrana yazılmaz, sadece yazının nerede başlayıp bittiğini gösterir.'},
  {t:'fill',q:'Ekrana Kıvılcım yazdır.',code:'print(___)',opts:['"Kıvılcım"','Kıvılcım','(Kıvılcım)'],a:0,tip:'Yazı her zaman tırnak içinde olmalı.'},
  {t:'line',q:'Hangi satırda hata var?',lines:['print("Merhaba")','print("Nasılsın?)','print("Görüşürüz")'],a:[1],tip:'Tırnak açılmış ama kapanmamış. Doğrusu: print("Nasılsın?")'},
  {t:'order',q:'Ekrana Merhaba yazan kodu kur.',items:['print','(','"Merhaba"',')'],extra:['yaz'],mono:true,tip:'Önce print, sonra parantez içinde tırnaklı yazı. Python\'da "yaz" diye bir komut yok.'},
  {t:'type',q:'Kaç satır yazı görünür?',code:'print("Bir")\nprint("İki")\nprint("Üç")',a:['3','üç','uc'],tip:'Her print yeni bir satır yazar.'},
  {t:'info',h:'Tırnak yoksa hesap',p:'Tırnak yoksa Python yazıyı değil, işlemin <b>sonucunu</b> yazar.',code:'print(3 + 4)     # 7 yazar\nprint("3 + 4")   # 3 + 4 yazar'},
  {t:'mc',q:'Ekranda ne görünür?',code:'print(3 + 4)',opts:['7','3 + 4','34'],a:0,tip:'Tırnak olmadığı için Python toplar: 3 + 4 = 7.'},
  {t:'mc',q:'Peki bu?',code:'print("3 + 4")',opts:['3 + 4','7','Hata verir'],a:0,tip:'Tırnak var: Python hesaplamaz, yazıyı olduğu gibi basar.'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'print(6 * 5)',a:['30','otuz'],tip:'* çarpı demektir: 6 × 5 = 30.'}
 ]},
 {id:'u5l2',title:'Python\'da değişken',ex:[
  {t:'info',h:'Python\'da kutular',p:'Değişkenler Python\'da da aynı yazılır. Değişkeni yazdırırken <b>tırnak kullanmayız</b>. Tırnak koyarsak Python kutuya bakmaz.',code:'can = 3\nprint(can)   # 3 yazar'},
  {t:'mc',q:'Ekranda ne görünür?',code:'isim = "Ali"\nprint(isim)',opts:['Ali','isim','"isim"'],a:0,tip:'Tırnak yok, Python isim kutusunun içine bakar: Ali.'},
  {t:'mc',q:'Peki bu kod ne yazar?',code:'isim = "Ali"\nprint("isim")',opts:['isim','Ali'],a:0,tip:'Tırnak içindeki yazı olduğu gibi basılır.'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'x = 5\ny = 3\nprint(x + y)',a:['8','sekiz'],tip:'5 + 3 = 8.'},
  {t:'info',h:'Yan yana yazdır',p:'<code>print</code> içine <b>virgülle</b> ayırarak birden çok şey yazabiliriz. Python hepsini yan yana basar.',code:'isim = "Ali"\nprint("Merhaba", isim)   # Merhaba Ali'},
  {t:'mc',q:'Ekranda ne görünür?',code:'isim = "Ela"\nprint("Selam", isim)',opts:['Selam Ela','Selam isim','Ela Selam'],a:0,tip:'Önce tırnaklı yazı, sonra kutunun içindeki değer: Selam Ela.'},
  {t:'fill',q:'Ekranda "Puan: 15" yazsın.',code:'puan = 15\nprint("Puan:", ___)',opts:['puan','"puan"','15puan'],a:0,tip:'Kutunun içindekini yazdırmak için adını tırnaksız yazarız.'},
  {t:'fill',q:'Ekranda 15 yazsın.',code:'puan = 10\npuan = puan ___ 5\nprint(puan)',opts:['+','-','*'],a:0,tip:'10 + 5 = 15.'},
  {t:'line',q:'Hangi satır hata verir?',lines:['şehir = "Hatay"','print("Ben", şehir, "dayım")','print(sehir)'],a:[2],tip:'Kutunun adı "şehir". Python harf harf aynı yazılmasını ister.'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'a = 4\nb = a * 2\nprint(b + a)',a:['12','on iki','oniki'],tip:'b = 8. Sonra 8 + 4 = 12.'}
 ]},
 {id:'u5l3',title:'for döngüsü',ex:[
  {t:'info',h:'Python\'da döngü',p:'Python\'da döngü <code>for</code> ile yazılır. <code>range(3)</code> "3 kez" demektir. İçteki satırlar <b>4 boşluk</b> içeriden başlar.',code:'for i in range(3):\n    print("Hey!")'},
  {t:'type',q:'Kıvılcım kaç kez yazılır?',code:'for i in range(4):\n    print("Kıvılcım")',a:['4','dört','dort'],tip:'range(4) döngüyü 4 kez döndürür.'},
  {t:'fill',q:'Zıpla 5 kez yazılsın.',code:'for i in range(___):\n    print("Zıpla")',opts:['5','4','6'],a:0,tip:'range içindeki sayı tur sayısını belirler.'},
  {t:'line',q:'Hangi satırın girintisi eksik?',lines:['for i in range(3):','print("Merhaba")'],a:[1],tip:'Döngünün içindeki satır 4 boşluk içeriden başlamalı.'},
  {t:'match',q:'Eski blokları Python ile eşleştir.',mono:true,monoR:true,pairs:[['3 kez tekrarla:','for i in range(3):'],['"Hey" yaz','print("Hey")'],['5 kez tekrarla:','for i in range(5):']]},
  {t:'info',h:'i nedir?',p:'Döngüdeki <code>i</code> her turun numarasını tutar. Python saymaya <b>0</b>\'dan başlar: <code>range(3)</code> 0, 1 ve 2\'yi verir.',code:'for i in range(3):\n    print(i)\n# 0\n# 1\n# 2'},
  {t:'mc',q:'Ekranda hangi sayılar görünür?',code:'for i in range(3):\n    print(i)',opts:['0 1 2','1 2 3','3','0 1 2 3'],a:0,tip:'Sayma 0\'dan başlar: 0, 1, 2. Yine 3 tur eder.'},
  {t:'mc',q:'Ekranda en son hangi sayı görünür?',code:'for i in range(5):\n    print(i)',opts:['4','5','6','0'],a:0,tip:'0, 1, 2, 3, 4: en sonuncusu 4.'},
  {t:'type',q:'Toplam kaç satır yazılır?',code:'for i in range(3):\n    print("A")\n    print("B")\nprint("Son")',a:['7','yedi'],tip:'Döngüde her turda 2 satır: 3 × 2 = 6. Sonra "Son" da 1: toplam 7.'},
  {t:'type',q:'Sonunda toplam kaç?',code:'toplam = 0\nfor i in range(4):\n    toplam = toplam + 3\nprint(toplam)',a:['12','on iki','oniki'],tip:'4 tur, her turda 3: 12.'}
 ]},
 {id:'u5l4',title:'if ile karar',ex:[
  {t:'info',h:'Python\'da eğer',p:'Python\'da "eğer" <code>if</code>, "değilse" <code>else</code> ile yazılır. Bu satırlar iki noktayla <code>:</code> biter.',code:'puan = 70\nif puan > 50:\n    print("Geçtin!")\nelse:\n    print("Tekrar dene")'},
  {t:'match',q:'Python kelimelerini eşleştir',pairs:[['if','eğer'],['else','değilse'],['for','tekrarla'],['print','yazdır']],monoL:true},
  {t:'mc',q:'Ekranda ne görünür?',code:'puan = 30\nif puan > 50:\n    print("Geçtin!")\nelse:\n    print("Tekrar dene")',opts:['Tekrar dene','Geçtin!','İkisi de'],a:0,tip:'30, 50\'den büyük değil. Koşul yanlış, else kısmı çalışır.'},
  {t:'line',q:'Hangi satırda hata var?',lines:['hava = "yağmurlu"','if hava == "yağmurlu"','    print("Şemsiye al")'],a:[1],tip:'if satırı iki noktayla (:) bitmeli.'},
  {t:'mc',q:'Hangisi doğru yazılmış?',mono:true,opts:['if puan == 10:','if puan = 10:','if puan == 10'],a:0,tip:'Karşılaştırmada == kullanılır ve satır : ile biter.'},
  {t:'order',q:'Programı sırala: sayı 0\'dan büyükse Büyük yazsın.',lines:true,items:['sayi = 5','if sayi > 0:','    print("Büyük")'],tip:'Önce kutu, sonra if satırı, en son içeriden başlayan print.'},
  {t:'type',q:'Ekranda ne görünür?',code:'a = 4\nif a == 4:\n    print("Evet")\nelse:\n    print("Hayır")',a:['evet'],tip:'a, 4\'e eşit. Koşul doğru, "Evet" yazılır.'},
  {t:'fill',q:'Yaş 12\'den küçükse "Çocuk bileti" yazsın.',code:'if yas ___ 12:\n    print("Çocuk bileti")',opts:['<','>','=='],a:0},
  {t:'type',q:'Kaç kez "Büyük" yazılır?',code:'for i in range(4):\n    if i > 1:\n        print("Büyük")',a:['2','iki'],tip:'i sırayla 0, 1, 2, 3 olur. Sadece 2 ve 3, 1\'den büyük: 2 kez.'}
 ]},
 {id:'u5l5',title:'Görev: Hesap makinesi',ex:[
  {t:'info',h:'Kendi uygulamanı yaz!',p:'Bütün Python bilgini birleştirip küçük bir <b>harçlık hesaplayıcı</b> yazacağız. Kutular, print, for ve if: hepsi lazım!'},
  {t:'order',q:'Harçlık programını sırala.',lines:true,items:['harclik = 0','for i in range(7):','    harclik = harclik + 10','print("Haftalık:", harclik)']},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'harclik = 0\nfor i in range(7):\n    harclik = harclik + 10\nprint(harclik)',a:['70','yetmiş','yetmis'],tip:'7 gün × 10 = 70.'},
  {t:'fill',q:'Para 50\'den fazlaysa "Kitap alabilirsin" yazsın.',code:'if harclik ___ 50:\n    print("Kitap alabilirsin")',opts:['>','<','='],a:0},
  {t:'mc',q:'Ekranda ne görünür?',code:'fiyat = 45\nharclik = 40\nif harclik >= fiyat:\n    print("Al!")\nelse:\n    print("Biriktir")',opts:['Biriktir','Al!','İkisi de'],a:0,tip:'40, 45\'ten küçük. Koşul yanlış.'},
  {t:'line',q:'Hangi satır hata verir?',lines:['kalan = 100','for i in range(3)','    kalan = kalan - 20','print(kalan)'],a:[1],tip:'for satırı : ile bitmeli.'},
  {t:'type',q:'Düzelttikten sonra ekranda hangi sayı görünür?',code:'kalan = 100\nfor i in range(3):\n    kalan = kalan - 20\nprint(kalan)',a:['40','kırk','kirk'],tip:'100 − 20 − 20 − 20 = 40.'},
  {t:'match',q:'Kodu yaptığı işle eşleştir.',mono:true,pairs:[['print(x)','x\'i ekrana yazar'],['x = x + 1','x\'i bir artırır'],['for i in range(5):','5 kez tekrarlar'],['if x > 5:','x 5\'ten büyük mü diye bakar']]},
  {t:'mc',q:'Ekranda ne görünür?',code:'isim = "Deniz"\nprint("Aferin", isim, "!")',opts:['Aferin Deniz !','Aferin isim !','Aferin, Deniz'],a:0,tip:'Virgüller yan yana basar, aralarına boşluk koyar.'},
  {t:'type',q:'Son soru! Ekranda hangi sayı görünür?',code:'toplam = 0\nfor i in range(4):\n    toplam = toplam + i\nprint(toplam)',a:['6','altı','alti'],tip:'i sırayla 0, 1, 2, 3 olur: 0 + 1 + 2 + 3 = 6.'}
 ]}
]},
/* ===================== 6. ÜNİTE: ROBOT YAZILIMI ===================== */
{id:'u6',field:'yazilim',title:'Robot yazılımı',desc:'Girdi, çıktı ve sensörle karar veren robotlar.',badge:'Robot Yazılımcısı',
 guide:[{h:'Girdi, işlem, çıktı',p:'Her program girdi alır, işler ve çıktı verir. Robotta girdi sensörlerden gelir, çıktı motorlara gider.'},
        {h:'Algıla, karar ver, hareket et',p:'Robot programı bu üç işi durmadan tekrarlar. FRC robotları bunu saniyede 50 kez yapar.'},
        {h:'Otonom',p:'Robotun kimse kumanda etmeden, kendi programıyla çalışmasına otonom denir.'}],
 lessons:[
 {id:'yz1',title:'Program nasıl çalışır?',desc:'Girdi, işlem ve çıktı.',ex:[
  {t:'info',fig:'gio',h:'Girdi, işlem, çıktı',p:'Her program <b>girdi</b> alır, <b>işlem</b> yapar, <b>çıktı</b> verir. Hesap makinesinde bastığın tuşlar girdi, toplama işlem, ekrandaki sonuç çıktıdır.'},
  {t:'mc',q:'Marketin kapısı biri yaklaşınca açılıyor. Kapının açılması nedir?',opts:['Çıktı','Girdi','İşlem'],a:0,tip:'Yaklaşan kişi girdidir. Kapının açılması programın sonucudur, yani çıktı.'},
  {t:'mc',q:'Robotun kamerası bir top gördü. Bu bilgi program için nedir?',opts:['Girdi','Çıktı','İşlem'],a:0,tip:'Programa dışarıdan gelen her bilgi girdidir.'},
  {t:'match',q:'Kavramları örnekleriyle eşleştir.',pairs:[['Girdi','Klavyeden yazılan sayı'],['İşlem','Sayıları toplamak'],['Çıktı','Ekranda görünen sonuç']]},
  {t:'spot',q:'Sonucun göründüğü bölüme dokun.',img:'gio',spots:[[65,75,'Girdi'],[180,75,'İşlem'],[295,75,'Çıktı']],a:2},
  {t:'order',q:'Hesap makinesi programının adımlarını sırala.',lines:true,plain:true,items:['İki sayıyı al','Sayıları topla','Sonucu ekrana yaz'],tip:'Önce girdi, sonra işlem, en son çıktı.'},
  {t:'line',q:'Hangisi bir ÇIKTI değildir?',lines:['Hoparlörden çıkan ses','Ekrandaki resim','Klavyeye basmak','Yanan LED'],a:[2],plain:true,tip:'Klavyeye basmak bilgisayara bilgi verir: girdi.'},
  {t:'info',h:'Kodu satır satır oku',p:'Bilgisayar satırları <b>yukarıdan aşağıya</b> sırayla okur. <code>yaz</code> komutu kutudakini ekrana yazar.',code:'sayı = 4\nsayı = sayı + 3\nyaz(sayı)   # 7'},
  {t:'type',q:'Bu program ekrana ne yazar?',code:'sayı = 4\nsayı = sayı + 3\nyaz(sayı)',a:['7','yedi'],tip:'Kutuda 4 vardı, 3 eklendi: 7.'},
  {t:'line',q:'Program 10 yazmalı ama 2 yazıyor. Hangi satır hatalı?',lines:['a = 6','b = 4','toplam = a - b','yaz(toplam)'],a:[2],tip:'6 − 4 = 2 eder. 10 bulmak için eksi yerine artı kullanılmalı.'},
  {t:'mc',q:'Bir programa aynı girdiyi iki kez verirsen ne olur?',opts:['İki seferde de aynı çıktıyı verir','Her seferinde başka bir şey yapar','İkinci seferde çalışmaz'],a:0,tip:'Bilgisayarın keyfi yoktur; her seferinde aynı adımları aynı sırayla yapar.'}
 ]},
 {id:'yz2',title:'Algıla, karar ver, hareket et',desc:'Sensörle karar veren robot.',ex:[
  {t:'info',fig:'sdh',h:'Robotun üç işi',p:'Robot programı üç işi durmadan tekrarlar: <b>algılar</b>, <b>karar verir</b>, <b>hareket eder</b>. FRC robotları bunu saniyede 50 kez yapar!'},
  {t:'match',q:'Robotun parçalarını görevleriyle eşleştir.',pairs:[['Sensör','Çevreyi ölçer'],['Motor','Robotu hareket ettirir'],['Eğer','Karar verir'],['Döngü','İşi sürekli tekrarlar']]},
  {t:'order',q:'Robotun bir turunu sırala.',lines:true,plain:true,items:['Sensörü oku','Karar ver','Motoru çalıştır']},
  {t:'info',h:'Mesafe sensörü',p:'Mesafe sensörü, önündeki engelin kaç santimetre uzakta olduğunu söyler. <code>mesafe &lt; 20</code>, "engel 20 cm\'den yakın" demektir.',code:'Eğer mesafe < 20:\n    Motoru durdur'},
  {t:'mc',q:'Sensör 50 cm gösteriyor. Robot ne yapar?',code:'Eğer mesafe < 20:\n    Motoru durdur',opts:['Gitmeye devam eder','Durur','Geri döner'],a:0,tip:'50, 20\'den küçük değil. Koşul yanlış, robot durmaz.'},
  {t:'mc',q:'Şimdi sensör 10 cm gösteriyor. Robot ne yapar?',code:'Eğer mesafe < 20:\n    Motoru durdur',opts:['Durur','Gitmeye devam eder','Geri döner'],a:0,tip:'10, 20\'den küçüktür. Koşul doğru, robot durur.'},
  {t:'fill',q:'Engel yakınsa robot durmalı. Boşluğu doldur.',code:'Sürekli tekrarla:\n    mesafe = sensörü oku\n    ___ mesafe < 20:\n        Motoru durdur',opts:['Eğer','Tekrarla','Yaz'],a:0,tip:'Karar vermek için "Eğer" kullanırız.'},
  {t:'mc',q:'Sensör okuma satırı neden döngünün İÇİNDE?',opts:['Engel her an yaklaşabilir, sürekli bakmak gerek','Sensör yorulmasın diye','Hiç fark etmez'],a:0,tip:'Bir kez bakıp unutan robot, sonradan gelen engeli göremez.'},
  {t:'order',q:'Çizgi izleyen robotun programını sırala.',lines:true,items:['Sürekli tekrarla:','    Işık sensörünü oku','    Eğer çizgi soldaysa:','        Sola dön','    Değilse:','        Sağa dön'],tip:'En dışta sürekli tekrar; içinde önce oku, sonra karar ver, sonra dön.'},
  {t:'type',q:'Robotun döngüsü saniyede 50 kez çalışıyor. 2 saniyede kaç kez çalışır?',a:['100','yüz','yuz'],tip:'2 saniye × 50 tur = 100 tur.'}
 ]},
 {id:'yz3',title:'Otonom robot',desc:'Kimse kumanda etmeden çalışan robot.',ex:[
  {t:'info',h:'Kendi başına!',p:'FRC maçlarının ilk 15 saniyesinde kimse robota dokunamaz. Robot sadece kendi programıyla çalışır. Buna <b>otonom</b> denir.'},
  {t:'mc',q:'Otonom robot nasıl çalışır?',opts:['Kendi programı ve sensörleriyle','Kumandayla','Rastgele'],a:0},
  {t:'mc',q:'Hangisi otonom çalışır?',opts:['Kendi kendine yolu temizleyen robot süpürge','Kumandalı oyuncak araba','Pedallı bisiklet'],a:0,tip:'Robot süpürge sensörleriyle yolunu kendi bulur.'},
  {t:'info',h:'Zamanla hareket',p:'Otonomda robot sık sık <b>süreye</b> göre hareket eder: "2 saniye ileri git" gibi. Hız ve süre birlikte gidilen yolu belirler.',code:'Motor hızı = 1 m/s\n2 saniye ileri git\n# 2 metre gider'},
  {t:'type',q:'Robot saniyede 2 metre gidiyor. 3 saniyede kaç metre gider?',a:['6','altı','alti'],tip:'2 × 3 = 6 metre.'},
  {t:'order',q:'Otonom görevini sırala: robot topu alıp kaleye atacak.',lines:true,plain:true,items:['Topa doğru ileri git','Toplayıcıyı çalıştır','Kaleye dön','Atıcıyı çalıştır']},
  {t:'fill',q:'Robot topu görünce toplayıcıyı çalıştırsın.',code:'Sürekli tekrarla:\n    Eğer kamera topu görüyorsa:\n        Toplayıcıyı ___',opts:['çalıştır','durdur','sil'],a:0},
  {t:'mc',q:'Otonom başladı ama robot duvara çarptı. Önce neye bakarsın?',opts:['Süreler ve dönüşler doğru mu','Robotun rengi','Seyircilerin sayısı'],a:0,tip:'Hata avcısı gibi: programı adım adım izle.'},
  {t:'line',q:'Robot 1 m/s hızla 3 metre gidip durmalı. Hangi satır hatalı?',lines:['Motor hızı = 1 m/s','5 saniye ileri git','Dur'],a:[1],tip:'3 metre için 3 saniye yeter.'},
  {t:'type',q:'Robot 15 saniyelik otonomda her 5 saniyede bir top atıyor. Kaç top atar?',a:['3','üç','uc'],tip:'15 ÷ 5 = 3.'}
 ]},
 {id:'yz4',title:'Görev: Robot maçı',desc:'Öğrendiklerinle robotu yarıştır.',ex:[
  {t:'info',h:'Maç günü!',p:'Antioch Rising robotu sahada! Önce otonom, sonra sürücü kontrollü kısım başlayacak. Robotun yazılımı senden sorulur.'},
  {t:'match',q:'Robotun bilgilerini türüyle eşleştir.',pairs:[['Kameranın gördüğü top','Girdi'],['Atıcının dönmesi','Çıktı'],['"Top var mı?" kararı','İşlem']]},
  {t:'mc',q:'Sensör 8 cm gösteriyor. Robot ne yapar?',code:'Eğer mesafe < 10:\n    Dur\nDeğilse:\n    İleri git',opts:['Durur','İleri gider','Geri gider'],a:0,tip:'8 < 10 doğru.'},
  {t:'order',q:'Robotun ana döngüsünü sırala.',lines:true,items:['Sürekli tekrarla:','    Sensörleri oku','    Eğer top varsa:','        Topu al','    Motorları güncelle']},
  {t:'type',q:'Robot 3 top aldı. Her top 4 puan. Sonunda puan kaç?',code:'puan = 0\n3 kez tekrarla:\n    puan = puan + 4',a:['12','on iki','oniki'],tip:'3 × 4 = 12.'},
  {t:'fill',q:'Pil 20\'nin altına düşerse uyarı versin.',code:'Eğer pil ___ 20:\n    "Pil az!" yaz',opts:['<','>','=='],a:0},
  {t:'mc',q:'Otonomda robotu kim kontrol eder?',opts:['Kendi programı','Sürücü','Hakem'],a:0},
  {t:'line',q:'Robot topu görünce DURMALI ama hızlanıyor. Hangi satır hatalı?',lines:['Eğer top görünüyorsa:','    Motor hızı = 1','Değilse:','    Motor hızı = 0.5'],a:[1],tip:'Durmak için hız 0 olmalı.'},
  {t:'type',q:'Döngü saniyede 50 kez dönüyor. 15 saniyelik otonomda kaç kez döner?',a:['750','yedi yüz elli','yediyüzelli'],tip:'50 × 15 = 750.'},
  {t:'mc',q:'Maçtan sonra robot bir hata yaptı. Takım ne yapar?',opts:['Hatayı bulup programı geliştirir','Robotu atar','Bir daha yarışmaz'],a:0,tip:'Her hata, bir sonraki maç için bir derstir.'}
 ]}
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
 {id:'u7l1',title:'Kendi komutun',ex:[
  {t:'info',h:'Komut paketi',p:'Halay figürünü her seferinde baştan anlatmak yerine ona bir ad verelim: "halay". Komutları bir ad altında toplamaya <b>fonksiyon</b> denir.',code:'def halay():\n    print("Sağa adım")\n    print("Omuz salla")'},
  {t:'mc',q:'Fonksiyon neye benzer?',opts:['Adı olan bir komut paketine','Bir sayıya','Bir renge'],a:0},
  {t:'mc',q:'Python\'da fonksiyon hangi kelimeyle tanımlanır?',opts:['def','for','print','if'],a:0,tip:'def, "define" yani "tanımla" kelimesinden gelir.'},
  {t:'fill',q:'Fonksiyonu tanımla.',code:'___ zipla():\n    print("Hop!")',opts:['def','for','if'],a:0},
  {t:'info',h:'Çağırmak',p:'Tanımlamak fonksiyonu sadece <b>öğretir</b>. Çalıştırmak için adını ve parantezleri yazarız. Buna <b>çağırmak</b> denir.',code:'def zipla():\n    print("Hop!")\n\nzipla()   # Hop!\nzipla()   # Hop!'},
  {t:'type',q:'"Hop!" kaç kez yazılır?',code:'def zipla():\n    print("Hop!")\n\nzipla()\nzipla()\nzipla()',a:['3','üç','uc'],tip:'Fonksiyon 3 kez çağrılmış.'},
  {t:'type',q:'Peki bu kez kaç kez yazılır?',code:'def zipla():\n    print("Hop!")',a:['0','sıfır','sifir','hiç','hic'],tip:'Fonksiyon tanımlandı ama hiç çağrılmadı!'},
  {t:'line',q:'Hangi satır fonksiyonu ÇAĞIRIYOR?',lines:['def selamla():','    print("Merhaba")','selamla()'],a:[2]},
  {t:'match',q:'Eşleştir.',mono:true,pairs:[['def dans():','Fonksiyonu tanımlar'],['dans()','Fonksiyonu çağırır'],['    print("Dön")','Fonksiyonun içindeki komut']]},
  {t:'type',q:'Toplam kaç satır yazılır?',code:'def alkis():\n    print("Şak")\n    print("Şak")\n\nalkis()\nalkis()',a:['4','dört','dort'],tip:'Her çağrıda 2 satır, 2 çağrı: 4.'}
 ]},
 {id:'u7l2',title:'Parametre',ex:[
  {t:'info',h:'Fonksiyona bilgi ver',p:'Fonksiyona parantez içinde bilgi verebiliriz. Bu bilgiye <b>parametre</b> denir. Aynı fonksiyon her seferinde başka biri için çalışır.',code:'def selamla(isim):\n    print("Merhaba", isim)\n\nselamla("Ela")   # Merhaba Ela'},
  {t:'mc',q:'Ekranda ne görünür?',code:'def selamla(isim):\n    print("Merhaba", isim)\n\nselamla("Can")',opts:['Merhaba Can','Merhaba isim','Can'],a:0},
  {t:'mc',q:'Bu fonksiyonun parametresi hangisi?',code:'def kare(kenar):\n    print(kenar * kenar)',opts:['kenar','kare','print'],a:0,tip:'Parantez içindeki ad parametredir.'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'def kare(kenar):\n    print(kenar * kenar)\n\nkare(5)',a:['25','yirmi beş','yirmibeş'],tip:'5 × 5 = 25.'},
  {t:'fill',q:'Anka\'yı selamla.',code:'def selamla(isim):\n    print("Selam", isim)\n\nselamla(___)',opts:['"Anka"','Anka','isim'],a:0,tip:'Yazı tırnak içinde verilir.'},
  {t:'info',h:'Birden çok parametre',p:'Virgülle ayırarak birden çok parametre verebiliriz. Sıra önemlidir!',code:'def topla(a, b):\n    print(a + b)\n\ntopla(3, 4)   # 7'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'def topla(a, b):\n    print(a + b)\n\ntopla(10, 6)',a:['16','on altı','onaltı'],tip:'10 + 6 = 16.'},
  {t:'mc',q:'Ekranda hangi sayı görünür?',code:'def fark(a, b):\n    print(a - b)\n\nfark(2, 9)',opts:['-7','7','11'],a:0,tip:'Sıra önemli: a = 2, b = 9. 2 − 9 = −7.'},
  {t:'line',q:'Hangi çağrı hata verir?',lines:['topla(1, 2)','topla(5, 5)','topla(3)'],a:[2],tip:'topla iki parametre bekliyor, burada bir tane var.'},
  {t:'type',q:'Kaç kez "Kıvılcım" yazılır?',code:'def tekrar(n):\n    for i in range(n):\n        print("Kıvılcım")\n\ntekrar(3)\ntekrar(2)',a:['5','beş','bes'],tip:'3 + 2 = 5.'}
 ]},
 {id:'u7l3',title:'Sonuç döndür',ex:[
  {t:'info',h:'return',p:'Bazen fonksiyonun ekrana yazmasını değil, bulduğu sonucu <b>geri vermesini</b> isteriz. Bunu <code>return</code> yapar. Sonucu bir kutuya koyabiliriz.',code:'def iki_kat(x):\n    return x * 2\n\nsonuc = iki_kat(5)   # 10'},
  {t:'mc',q:'return ne yapar?',opts:['Sonucu fonksiyonu çağırana geri verir','Programı kapatır','Ekranı temizler'],a:0},
  {t:'type',q:'sonuc kutusunda ne var?',code:'def iki_kat(x):\n    return x * 2\n\nsonuc = iki_kat(7)',a:['14','on dört','ondört'],tip:'7 × 2 = 14.'},
  {t:'fill',q:'Fonksiyon üç katını geri versin.',code:'def uc_kat(x):\n    ___ x * 3',opts:['return','print','def'],a:0},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'def topla(a, b):\n    return a + b\n\nprint(topla(2, 3) + 1)',a:['6','altı','alti'],tip:'topla(2, 3) = 5. Sonra 5 + 1 = 6.'},
  {t:'match',q:'Eşleştir.',mono:true,pairs:[['print(x)','Ekrana yazar'],['return x','Sonucu geri verir'],['def f(x):','Fonksiyonu tanımlar']]},
  {t:'info',h:'Neden fonksiyon?',p:'Fonksiyonlar programı <b>kısaltır</b>, okunur yapar ve hatayı tek yerde düzeltmemizi sağlar. Robot kodlarında her parça (sür, topla, at) ayrı bir fonksiyondur.'},
  {t:'mc',q:'Bir hesap 10 yerde kullanılıyor ve içinde hata çıktı. Fonksiyon kullandıysak kaç yerde düzeltiriz?',opts:['1 yerde','10 yerde','Hiçbir yerde'],a:0,tip:'Hesap tek bir fonksiyonda yazılı. Orayı düzeltmek yeter.'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'def kare(x):\n    return x * x\n\na = kare(3)\nb = kare(a)\nprint(b)',a:['81','seksen bir','seksenbir'],tip:'kare(3) = 9, kare(9) = 81.'},
  {t:'mc',q:'Ekranda ne görünür?',code:'def buyuk_mu(x):\n    if x > 10:\n        return "Evet"\n    return "Hayır"\n\nprint(buyuk_mu(4))',opts:['Hayır','Evet','4'],a:0,tip:'4, 10\'dan büyük değil. İlk return çalışmaz, "Hayır" döner.'}
 ]},
 {id:'u7l4',title:'Görev: Robot kumandası',ex:[
  {t:'info',h:'Kumanda tasarımı',p:'Takım robotu için bir yazılım kumandası yazıyoruz. Her düğme bir fonksiyon çağıracak: ileri, dön, topla ve at!'},
  {t:'match',q:'Düğmeyi çağıracağı fonksiyonla eşleştir.',mono:true,monoR:true,pairs:[['İleri düğmesi','ileri(1)'],['Dön düğmesi','don(90)'],['Topla düğmesi','topla()'],['At düğmesi','at()']]},
  {t:'order',q:'ileri fonksiyonunu yaz.',lines:true,items:['def ileri(metre):','    for i in range(metre):','        motor_calistir()']},
  {t:'type',q:'motor_calistir() kaç kez çalışır?',code:'def ileri(metre):\n    for i in range(metre):\n        motor_calistir()\n\nileri(3)\nileri(2)',a:['5','beş','bes'],tip:'3 + 2 = 5.'},
  {t:'fill',q:'Robot topu görünce toplasın.',code:'def kontrol(top_var):\n    if top_var:\n        ___()',opts:['topla','def','return'],a:0},
  {t:'type',q:'Robot kaç derece döner?',code:'def don(derece):\n    print("Dönüş:", derece)\n\nfor i in range(4):\n    don(90)\n# toplam derece?',a:['360','üç yüz altmış','üçyüzaltmış'],tip:'4 × 90 = 360: tam bir tur!'},
  {t:'line',q:'Bu kod hata verir. Hangi satır?',lines:['def at():','    print("Atış!")','at'],a:[2],tip:'Çağırmak için parantez gerekir: at()'},
  {t:'type',q:'Puan fonksiyonu kaç döndürür?',code:'def puan(top_sayisi):\n    return top_sayisi * 4\n\nprint(puan(5))',a:['20','yirmi'],tip:'5 × 4 = 20.'},
  {t:'mc',q:'Neden her düğme için ayrı fonksiyon yazdık?',opts:['Kod düzenli olsun, her parça tek yerde düzeltilsin','Kod uzasın','Bilgisayar yorulmasın'],a:0},
  {t:'type',q:'Son soru! Ekranda hangi sayı görünür?',code:'def hiz(seviye):\n    return seviye * 10\n\nh = hiz(2) + hiz(3)\nprint(h)',a:['50','elli'],tip:'20 + 30 = 50.'}
 ]}
],
 kupa:[
  {t:'mc',q:'Python\'da fonksiyon hangi kelimeyle tanımlanır?',opts:['def','func','for','print'],a:0},
  {t:'mc',q:'Tanımlanan ama hiç çağrılmayan fonksiyon ne yapar?',opts:['Hiçbir şey','İki kez çalışır','Hata verir','Kendi kendine çalışır'],a:0},
  {t:'mc',q:'Parametre nedir?',opts:['Fonksiyona verilen bilgi','Fonksiyonun adı','Bir döngü','Bir hata'],a:0},
  {t:'mc',q:'return ne işe yarar?',opts:['Sonucu geri verir','Fonksiyonu tanımlar','Ekrana yazar','Döngüyü başlatır'],a:0},
  {t:'type',q:'Ekranda ne görünür?',code:'def f(x):\n    return x + 1\n\nprint(f(9))',a:['10','on']},
  {t:'type',q:'Kaç kez "Hey" yazılır?',code:'def hey():\n    print("Hey")\n\nfor i in range(3):\n    hey()',a:['3','üç','uc']}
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
 {id:'u8l1',title:'Liste nedir?',ex:[
  {t:'info',h:'Bir kutuda çok bilgi',p:'Sınıftaki 30 öğrencinin adı için 30 kutu mu açacağız? Hayır! <b>Liste</b> birçok bilgiyi tek kutuda, <b>sırayla</b> tutar. Köşeli parantezle yazılır.',code:'meyveler = ["elma", "nar", "incir"]'},
  {t:'mc',q:'Bu listede kaç eleman var?',code:'renkler = ["mavi", "yeşil", "sarı", "mor"]',opts:['4','3','1'],a:0},
  {t:'mc',q:'Hangisi doğru yazılmış bir listedir?',mono:true,opts:['sayilar = [3, 5, 8]','sayilar = (3 5 8)','sayilar = 3, 5, 8]'],a:0,tip:'Liste köşeli parantezle açılıp kapanır, elemanlar virgülle ayrılır.'},
  {t:'fill',q:'Listeyi tamamla.',code:'hayvanlar = ["kedi", "köpek"___',opts:[']',')','}'],a:0},
  {t:'info',h:'Sıra numarası 0\'dan başlar',p:'Listedeki her elemanın bir sıra numarası (<b>indeks</b>) vardır. Python saymaya <b>0</b>\'dan başlar! İlk eleman 0, ikinci eleman 1.',code:'meyveler = ["elma", "nar", "incir"]\nprint(meyveler[0])   # elma\nprint(meyveler[2])   # incir'},
  {t:'mc',q:'Ekranda ne görünür?',code:'meyveler = ["elma", "nar", "incir"]\nprint(meyveler[1])',opts:['nar','elma','incir'],a:0,tip:'0 elma, 1 nar, 2 incir.'},
  {t:'type',q:'Ekranda ne görünür?',code:'sehirler = ["Antakya", "Adana", "Mersin"]\nprint(sehirler[0])',a:['antakya'],tip:'İndeks 0 ilk eleman demektir.'},
  {t:'match',q:'gunler = ["Pzt", "Sal", "Çar"]. İndeksi elemanla eşleştir.',mono:true,pairs:[['gunler[0]','Pzt'],['gunler[1]','Sal'],['gunler[2]','Çar']]},
  {t:'line',q:'Listede 3 eleman var. Hangi satır hata verir?',lines:['print(liste[0])','print(liste[2])','print(liste[3])'],a:[2],tip:'3 elemanlı listede indeksler 0, 1 ve 2\'dir. 3 yoktur!'},
  {t:'type',q:'5 elemanlı bir listede son elemanın indeksi kaçtır?',a:['4','dört','dort'],tip:'0, 1, 2, 3, 4: son indeks 4.'}
 ]},
 {id:'u8l2',title:'Listeyi değiştir',ex:[
  {t:'info',h:'Sona ekle',p:'<code>append</code> listenin <b>sonuna</b> yeni bir eleman ekler. <code>len</code> ise listede kaç eleman olduğunu söyler.',code:'canta = ["kalem", "defter"]\ncanta.append("silgi")\nprint(len(canta))   # 3'},
  {t:'mc',q:'Listenin sonuna eleman eklemek için ne kullanılır?',opts:['append','print','len'],a:0},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'canta = ["kalem", "defter"]\ncanta.append("silgi")\ncanta.append("cetvel")\nprint(len(canta))',a:['4','dört','dort'],tip:'2 eleman vardı, 2 eklendi: 4.'},
  {t:'mc',q:'Şimdi listenin son elemanı hangisi?',code:'takim = ["Ali", "Ece"]\ntakim.append("Can")',opts:['Can','Ece','Ali'],a:0,tip:'append sona ekler.'},
  {t:'fill',q:'Listeye nar ekle.',code:'meyveler = ["elma"]\nmeyveler.___("nar")',opts:['append','print','len'],a:0},
  {t:'info',h:'Elemanı değiştir',p:'İndeksi kullanarak bir elemanı değiştirebiliriz. Değişkendeki gibi, yeni değer eskisinin yerine geçer.',code:'renkler = ["mavi", "yeşil"]\nrenkler[0] = "kırmızı"\n# ["kırmızı", "yeşil"]'},
  {t:'mc',q:'Sonunda liste nasıl olur?',code:'puanlar = [5, 8, 3]\npuanlar[2] = 10',opts:['[5, 8, 10]','[10, 8, 3]','[5, 10, 3]'],a:0,mono:true,tip:'İndeks 2, üçüncü eleman: 3 yerine 10 gelir.'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'x = [4, 7, 1]\nx[0] = x[0] + 5\nprint(x[0])',a:['9','dokuz'],tip:'x[0] 4\'tü. 4 + 5 = 9.'},
  {t:'line',q:'Listeye "kiraz" eklemek istiyoruz. Hangi satır yanlış?',lines:['meyveler = ["elma"]','meyveler.append(kiraz)','print(meyveler)'],a:[1],tip:'Yazı tırnak içinde olmalı: append("kiraz")'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'liste = []\nfor i in range(5):\n    liste.append(i)\nprint(len(liste))',a:['5','beş','bes'],tip:'Boş listeye 5 kez eleman eklendi.'}
 ]},
 {id:'u8l3',title:'Listeyle döngü',ex:[
  {t:'info',h:'Her elemana tek tek bak',p:'<code>for</code> ile listedeki her elemanı sırayla alabiliriz. Döngünün her turunda <code>m</code> bir sonraki eleman olur.',code:'meyveler = ["elma", "nar"]\nfor m in meyveler:\n    print(m)\n# elma\n# nar'},
  {t:'type',q:'Kaç satır yazılır?',code:'renkler = ["mavi", "yeşil", "sarı"]\nfor r in renkler:\n    print(r)',a:['3','üç','uc'],tip:'Listede 3 eleman var, döngü 3 tur döner.'},
  {t:'mc',q:'Ekranda en son ne görünür?',code:'isimler = ["Ali", "Ece", "Can"]\nfor i in isimler:\n    print("Merhaba", i)',opts:['Merhaba Can','Merhaba Ali','Merhaba i'],a:0},
  {t:'info',h:'Listeyi topla',p:'Bir toplam kutusu açıp döngüde her elemanı ekleyerek listenin toplamını buluruz. Sayaçtaki gibi!',code:'puanlar = [3, 5, 2]\ntoplam = 0\nfor p in puanlar:\n    toplam = toplam + p\nprint(toplam)   # 10'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'sayilar = [4, 6, 10]\ntoplam = 0\nfor s in sayilar:\n    toplam = toplam + s\nprint(toplam)',a:['20','yirmi'],tip:'4 + 6 + 10 = 20.'},
  {t:'order',q:'Listenin toplamını bulan kodu sırala.',lines:true,items:['toplam = 0','for x in liste:','    toplam = toplam + x','print(toplam)']},
  {t:'info',h:'İçinde var mı?',p:'<code>in</code> bir elemanın listede olup olmadığını sorar. Cevap doğru ya da yanlıştır.',code:'meyveler = ["elma", "nar"]\nif "nar" in meyveler:\n    print("Nar var!")'},
  {t:'mc',q:'Ekranda ne görünür?',code:'canta = ["kalem", "silgi"]\nif "cetvel" in canta:\n    print("Hazırım")\nelse:\n    print("Cetvel eksik")',opts:['Cetvel eksik','Hazırım'],a:0},
  {t:'type',q:'Kaç kez "Büyük" yazılır?',code:'notlar = [45, 80, 92, 30]\nfor n in notlar:\n    if n > 50:\n        print("Büyük")',a:['2','iki'],tip:'Sadece 80 ve 92, 50\'den büyük.'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'adimlar = [2, 3, 5]\nsayac = 0\nfor a in adimlar:\n    sayac = sayac + 1\nprint(sayac)',a:['3','üç','uc'],tip:'Her turda 1 artar: listede 3 eleman var.'}
 ]},
 {id:'u8l4',title:'Görev: Robot envanteri',ex:[
  {t:'info',h:'Atölye envanteri',p:'Takımın atölyesinde parça listesi karıştı! Listelerle hangi parçalardan kaç tane olduğunu bulacağız.'},
  {t:'mc',q:'Ekranda ne görünür?',code:'parcalar = ["motor", "tekerlek", "sensör"]\nprint(parcalar[2])',opts:['sensör','tekerlek','motor'],a:0},
  {t:'fill',q:'Listeye "pil" ekle.',code:'parcalar.___("pil")',opts:['append','len','in'],a:0},
  {t:'type',q:'Kaç parça var?',code:'parcalar = ["motor", "tekerlek", "sensör"]\nparcalar.append("pil")\nprint(len(parcalar))',a:['4','dört','dort']},
  {t:'type',q:'Toplam kaç vida var?',code:'vidalar = [12, 8, 20]\ntoplam = 0\nfor v in vidalar:\n    toplam = toplam + v\nprint(toplam)',a:['40','kırk','kirk'],tip:'12 + 8 + 20 = 40.'},
  {t:'mc',q:'Ekranda ne görünür?',code:'parcalar = ["motor", "pil"]\nif "kamera" in parcalar:\n    print("Kamera hazır")\nelse:\n    print("Kamera sipariş et")',opts:['Kamera sipariş et','Kamera hazır'],a:0},
  {t:'line',q:'Bu kod hata verir. Hangi satır?',lines:['motorlar = [1, 2, 3, 4]','print(motorlar[4])'],a:[1],tip:'4 elemanlı listede son indeks 3\'tür.'},
  {t:'type',q:'Kaç motor sıcak? (40\'tan büyük)',code:'sicaklik = [35, 48, 52, 39]\nsicak = 0\nfor s in sicaklik:\n    if s > 40:\n        sicak = sicak + 1\nprint(sicak)',a:['2','iki'],tip:'48 ve 52: 2 motor.'},
  {t:'mc',q:'Sonunda liste nasıl olur?',mono:true,code:'pil = [100, 80, 60]\npil[0] = pil[0] - 30',opts:['[70, 80, 60]','[100, 50, 60]','[30, 80, 60]'],a:0},
  {t:'type',q:'Son soru! Ekranda hangi sayı görünür?',code:'tekerler = [4, 4, 6]\ntoplam = 0\nfor t in tekerler:\n    toplam = toplam + t\nprint(toplam - len(tekerler))',a:['11','on bir','onbir'],tip:'Toplam 14, eleman sayısı 3: 14 − 3 = 11.'}
 ]}
],
 kupa:[
  {t:'mc',q:'Listenin ilk elemanının indeksi kaçtır?',opts:['0','1','-1','Fark etmez'],a:0},
  {t:'mc',q:'len ne verir?',opts:['Listedeki eleman sayısını','İlk elemanı','Son elemanı','Toplamı'],a:0},
  {t:'type',q:'Ekranda ne görünür?',code:'x = ["a", "b", "c"]\nprint(x[1])',a:['b']},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'x = [1, 2]\nx.append(3)\nprint(len(x))',a:['3','üç','uc']},
  {t:'mc',q:'"in" ne sorar?',opts:['Eleman listede var mı?','Liste kaç elemanlı?','Liste boş mu?','İlk eleman ne?'],a:0},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'t = 0\nfor s in [1, 2, 3, 4]:\n    t = t + s\nprint(t)',a:['10','on']}
 ]};
