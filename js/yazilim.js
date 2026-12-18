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
 {id:'u1l1',rev:2,title:'Algoritma nedir?',ex:[
  {t:'info',h:'Adım adım',p:'Bir işi yapmak için sırayla izlenen adımlara <b>algoritma</b> denir. Yemek tarifi de bir algoritmadır.'},
  {t:'tahmin',once:'yzRobot',sonra:'yzRobotZzz',q:'Robota hiç komut vermezsek ne yapar?',opts:['Olduğu yerde bekler','Kendi kendine yürür'],a:0,neden:'Robot komut almadan kıpırdamaz. Ona yolu biz göstereceğiz.',tip:'Robotlar ve bilgisayarlar komut bekler.'},
  {t:'ayir',q:'Hangisi adım adım yapılan bir iş?',kutular:['Adımları var','Adımı yok'],ogeler:[['Kek tarifi',0],['Dişleri fırçalamak',0],['Yol tarifi: düz git, sağa dön',0],['Bir elma',1],['Mavi renk',1],['Bir kedi',1]],tip:'Tarifte ve fırçalamada adımlar sırayla yapılır. Elmanın, rengin ve kedinin adımı yoktur.'},
  {t:'canli',sahne:'dis',q:'Diş fırçalama programını kur. Sonra Çalıştır\'a bas.',adimlar:['firca','macun','fircala','calkala'],fazla:['macunye'],tip:'Önce fırça ve macun, sonra fırçalama. Çalkalamak en sonda. Macun yenmez!'},
  {t:'mc',q:'Önce ayakkabını, sonra çorabını giyersen ne olur?',opts:['Olmaz, sıra yanlış','Fark etmez','Daha çabuk giyinirim'],a:0,tip:'Adımların sırası önemlidir. Sıra bozulursa iş de bozulur.'},
  {t:'line',q:'Kek tarifinde hangi adım yanlış yerde?',lines:['Unla yumurtayı karıştır','Keki fırından çıkar','Karışımı kalıba dök','Kalıbı fırına koy'],a:[1],plain:true,tip:'Kek fırına girmeden çıkarılamaz. Bu adım en sona gelmeli.'},
  {t:'info',h:'Komut ve program',p:'Algoritmanın her adımına <b>komut</b> denir. Komutları bilgisayara yazarsak <b>program</b> olur.'},
  {t:'match',q:'Eşleri bul',pairs:[['Algoritma','Sıralı adımlar'],['Komut','Tek bir adım'],['Program','Bilgisayar için yazılan adımlar']]},
  {t:'order',q:'Çiçek yetiştirmenin adımlarını sırala.',lines:true,plain:true,items:['Saksıya toprak koy','Tohumu ek','Su ver','Filizlenmesini bekle'],tip:'Önce toprak, sonra tohum, sonra su. Filiz en son çıkar.'},
  {t:'mc',q:'Bilgisayara "Bana sandviç yap" dedik. Hiçbir şey yapmadı. Neden?',opts:['Adımları tek tek söylemedik','Bilgisayar acıkmadı','Sandviç çok büyük'],a:0,tip:'Bilgisayar yalnızca açık ve sıralı komutları anlar.'},
  {t:'type',q:'Bir işi yapmak için sırayla izlenen adımlara ne denir?',a:['algoritma'],tip:'A ile başlıyor. Dersin adı!'},
  {t:'canli',sahne:'kivilcim',boss:true,q:'Kıvılcım\'ı uyandıran programı kur ve Çalıştır! Dikkat: bazı kartlar tuzak.',adimlar:['pil','guc','bekle','komut'],fazla:['ters','bagir','salla'],tip:'Önce pil (doğru yönde!), sonra güç düğmesi. Gözler yanınca komut verilir.'}
 ]},
 {id:'u1l2',rev:2,title:'Robota komut ver',ex:[
  {t:'info',h:'Robotun üç komutu',p:'Robot yalnızca üç komut bilir.',adim:['<span><b>İleri git</b>: baktığı yöne bir kare yürür.</span>','<span><b>Sola dön</b> ve <b>Sağa dön</b>: yerinde durur, yüzünü çevirir.</span>','Duvarı görmez. Yalnızca söyleneni yapar.']},
  {t:'robot',q:'Robotu yıldıza götür.',map:['.....','.....','R..*.','.....','.....'],dir:1,max:5},
  {t:'tahmin',once:'yzDuvar',sonra:'yzDuvarCarp',q:'Robotun önünde duvar var. Ona "İleri git" dersek ne olur?',opts:['Duvara çarpar','Duvarın içinden geçer','Duvarın üstünden atlar'],a:0,neden:'Robot duvarı görmez, yalnızca komutu yapar. Yolu sen planlamalısın.',tip:'Robot söyleneni yapar. Duvarı fark etmez.'},
  {t:'mc',q:'Robot yukarı bakıyor. "Sağa dön" deriz. Artık nereye bakar?',opts:['Sağa','Sola','Aşağı','Yukarı'],a:0,tip:'Yukarı bakan biri sağa dönünce sağ tarafına bakar.'},
  {t:'mc',q:'Robot sağa bakıyor. "Sola dön" deriz. Artık nereye bakar?',opts:['Yukarı','Aşağı','Sola','Sağa'],a:0,tip:'Sağa bakan biri sola dönünce yukarı bakar.'},
  {t:'robot',q:'Robotu yıldıza götür. Bu sefer dönmen gerek.',map:['.R...','.....','.....','...*.','.....'],dir:1,max:8},
  {t:'ayir',q:'Robot hangi komutları biliyor?',kutular:['Bilir','Bilmez'],ogeler:[['İleri git',0],['Sola dön',0],['Sağa dön',0],['Zıpla ve uç!',1],['Duvarı gör',1],['Işık hızıyla koş',1]],tip:'Robot yalnızca üç komut bilir: ileri git, sola dön, sağa dön.'},
  {t:'match',q:'Robot "Sağa dön" komutunu alırsa nereye bakar?',pairs:[['Yukarı bakıyorsa','Sağa bakar'],['Sağa bakıyorsa','Aşağı bakar'],['Aşağı bakıyorsa','Sola bakar'],['Sola bakıyorsa','Yukarı bakar']]},
  {t:'robot',q:'İki yıldızı da topla. Hangisinden başlayacağını sen seç.',map:['R.*..','.....','..*..','.....','.....'],dir:1,max:6},
  {t:'type',q:'Robot sağa bakıyor. İki kez "Sağa dön" deriz. Nereye bakar? (yukarı, aşağı, sağa ya da sola yaz)',a:['sola','sol'],tip:'İlk dönüşte aşağı, ikincide sola bakar. İki sağa dönüş geriye çevirir.'},
  {t:'robot',boss:true,q:'Duvarın yanından geçip yıldıza ulaş.',map:['.....','.....','R.#*.','.....','.....'],dir:1,max:8}
 ]},
 {id:'u1l3',rev:2,title:'Hata avcısı',ex:[
  {t:'info',h:'Hata avı',p:'Programdaki yanlışa <b>hata</b> denir. Hatayı bulup düzeltmeye <b>hata ayıklama</b> denir.'},
  {t:'tahmin',once:'yzHata1',sonra:'yzHata2',q:'Robot üç kez "İleri git" yapıyor. Yıldıza ulaşır mı?',opts:['Evet, ulaşır','Hayır, geçip gider'],a:1,neden:'Robot yıldızın yanından geçip gidiyor. Aşağı dönmeyi unuttuk. İşte bir hata!',tip:'Programı komut komut izlersen yanlışı görürsün.'},
  {t:'canli',sahne:'sandvic',q:'Bu sandviç programında hata var! Önce Çalıştır\'a bas. Sonra programı düzelt.',adimlar:['kes','peynir','domates','kapat','ye'],hazir:['kes','ye','peynir','domates','kapat'],tip:'Sandviç hazır olmadan yenmez. Yemek en sona gelmeli.'},
  {t:'type',q:'İngilizcede programdaki hataya bir böceğin adı verilir. Hangisi?',a:['bug'],tip:'Üç harfli: b-u-g.'},
  {t:'ayir',q:'Hangisi hata, hangisi değil?',kutular:['Hata','Hata değil'],ogeler:[['Robotun duvara yürümesi',0],['Çorabı ayakkabıdan sonra giymek',0],['"İleri gt" diye yazmak',0],['Adımları doğru sırada yazmak',1],['Programı adım adım izlemek',1],['Yıldıza ulaşan program',1]],tip:'Programın istediğimizi yapmasını engelleyen her şey hatadır.'},
  {t:'mc',q:'Robot sağa bakıyor, yıldız tam altında. Hangi program doğru?',mono:true,opts:['Sağa dön\nİleri git','Sola dön\nİleri git','İleri git\nİleri git'],a:0,tip:'Sağa bakan robot sağa dönünce aşağı bakar. Sonra ilerler.'},
  {t:'line',q:'Robot sağa bakıyor, yıldız hemen üstünde. Hangi satır hatalı?',lines:['Sağa dön','İleri git'],a:[0],tip:'Sağa bakan robot yukarı bakmak için sola dönmeli.'},
  {t:'robot',q:'Duvarın etrafından dolaşıp yıldıza ulaş.',map:['.....','R.#..','..#*.','.....','.....'],dir:1,max:11},
  {t:'info',h:'Hata avcısının yolu',p:'Programı <b>satır satır</b> izle. Yanlış yeri bulunca yalnızca orayı düzelt ve tekrar dene.'},
  {t:'order',q:'Hata ayıklamanın adımlarını sırala.',lines:true,plain:true,items:['Programı çalıştır','Yanlışlığı fark et','Komutları tek tek izle','Hatalı satırı düzelt','Tekrar çalıştır']},
  {t:'canli',sahne:'giyin',boss:true,q:'Okula hazırlanma programı bozuk! Çalıştır, ne olduğunu gör. Sonra düzelt.',adimlar:['uyan','giyin','corap','ayakkabi','canta','git'],hazir:['uyan','git','giyin','corap','ayakkabi','canta'],tip:'Okula gitmek en sona gelir. Önce giyin, çoraptan sonra ayakkabı, sonra çanta.'}
 ]},
 {id:'u1l4',rev:2,title:'Görev: Kayıp künefe',ex:[
  {t:'info',h:'Görev başlıyor!',p:'Anka\'nın künefesi Uzun Çarşı\'da kayboldu! Robotla onu bulalım.'},
  {t:'order',q:'Önce bir plan yapalım. Adımları sırala.',lines:true,plain:true,items:['Evden çık','Çarşının kapısına yürü','Künefecinin dükkânını bul','Künefeyi al','Eve dön']},
  {t:'robot',q:'Çarşının girişine ulaş.',map:['.....','.....','.....','.....','R...*'],dir:0,max:9,tip:'Robot yukarı bakıyor! Önce doğru yöne dön.'},
  {t:'mc',q:'Robot aşağı bakıyor. "Sola dön" deriz. Ekranda hangi yöne bakar?',opts:['Sağa','Sola','Yukarı'],a:0,tip:'Aşağı bakan robotun solu ekranın sağıdır. Kendini robotun yerine koy!'},
  {t:'robot',q:'Tezgâhların arasından geç. İki ipucunu topla.',map:['R.#..','..#..','.*...','.#.*.','.#...'],dir:2,max:12},
  {t:'line',q:'Robot sağa bakıyor, yıldız tam önünde. Hangi satır fazla?',lines:['İleri git','Sola dön','İleri git'],a:[1],tip:'Yıldız düz karşıda. Dönmeye gerek yok.'},
  {t:'match',q:'Kavramı anlamıyla eşleştir.',pairs:[['Algoritma','Plan: sıralı adımlar'],['Komut','Robotun tek bir hareketi'],['Hata','Programdaki yanlış'],['Hata ayıklama','Yanlışı bulup düzeltmek']]},
  {t:'fill',q:'Robot yukarı bakıyor, künefe sağında. Programı tamamla.',code:'1. ___\n2. İleri git',opts:['Sağa dön','Sola dön','İleri git'],a:0,tip:'Yukarı bakan robot sağa dönünce sağa bakar.'},
  {t:'mc',q:'İki program da robotu künefeye götürüyor. Hangisi daha iyi?',mono:true,opts:['İleri git\nİleri git','Sola dön\nSola dön\nSola dön\nSola dön\nİleri git\nİleri git'],a:0,tip:'Dört kez sola dönen robot yine aynı yöne bakar. Gereksiz komut programı uzatır.'},
  {t:'robot',boss:true,q:'Son durak: künefe! Duvarın arkasından dolaş.',map:['....*','.###.','.....','.....','R....'],dir:0,max:10}
 ]}
]},

/* ===================== 2. ÜNİTE: DÖNGÜLER ===================== */
{id:'u2',title:'Döngüler',desc:'Aynı işi tekrar tekrar yaptır.',deco:'wow',
 guide:[{h:'Döngü nedir?',p:'Aynı komutları tekrar tekrar yaptırmaya döngü denir.',code:'4 kez tekrarla:\n    İleri git'},
        {h:'Kısa ve doğru',p:'Bu program dört kez "İleri git" yazmakla aynıdır. Döngü programı kısaltır.'},
        {h:'İçeriden başlayan satırlar',p:'Döngüye ait komutlar biraz içeriden başlar. Yalnızca onlar tekrarlanır.'}],
 lessons:[
 {id:'u2l1',rev:2,title:'Tekrar eden adımlar',ex:[
  {t:'info',fig:'dongu',h:'Döngüyle tanış',p:'<b>Döngü</b>, aynı komutu istediğin kadar tekrarlatır. Yüz kez de olsa program kısa kalır.',code:'3 kez tekrarla:\n    Zıpla'},
  {t:'tahmin',once:'yzSatir',sonra:'dongu',q:'Anka 100 kez zıplayacak. Her zıplamayı tek tek yazarsak program kaç satır olur?',opts:['100 satır','10 satır','2 satır'],a:0,neden:'Tek tek yazarsak 100 satır! Döngüyle 2 satır yeter: "100 kez tekrarla" ve "Zıpla".',tip:'Her zıplama için bir satır gerekir. Döngü bunu kısaltır.'},
  {t:'ayir',q:'Hangisi tekrar eder, hangisi bir kez olur?',kutular:['Tekrar eder','Bir kez olur'],ogeler:[['İp atlarken 20 kez zıplamak',0],['Kalbin durmadan atması',0],['Saat ibresinin dönmesi',0],['Pastayı bir kez kesmek',1],['Okulun ilk günü',1],['Kapıyı bir kez çalmak',1]],tip:'Aynı şeyi tekrar tekrar yapıyorsan orada bir döngü vardır.'},
  {t:'mc',q:'"İleri git, İleri git, İleri git" programının kısa hâli hangisi?',mono:true,opts:['3 kez tekrarla:\n    İleri git','2 kez tekrarla:\n    İleri git','İleri git'],a:0,tip:'"3 kez tekrarla", içindeki komutu 3 kez yaptırır.'},
  {t:'fill',q:'Kurbağa 5 kez zıplamalı. Boşluğu doldur.',code:'___ kez tekrarla:\n    Zıpla',opts:['5','3','1'],a:0,tip:'Buradaki sayı, kaç kez tekrarlanacağını söyler.'},
  {t:'match',q:'Eşleri bul',mono:true,pairs:[['2 kez tekrarla: Alkışla','2 alkış'],['3 kez tekrarla: Zıpla','3 zıplama'],['4 kez tekrarla: Adım at','4 adım']]},
  {t:'info',h:'İçeride mi, dışarıda mı?',p:'Döngüye ait komutlar <b>içeriden</b> başlar ve yalnızca onlar tekrarlanır. Hizadan başlayan satır bir kez çalışır.',code:'2 kez tekrarla:\n    Zıpla\nAlkışla'},
  {t:'type',q:'Bu programda Anka kaç kez zıplar?',code:'2 kez tekrarla:\n    Zıpla\nAlkışla',a:['2','iki'],tip:'Yalnızca içeriden başlayan "Zıpla" tekrarlanır: 2 kez.'},
  {t:'type',q:'Peki kaç kez alkışlar?',code:'2 kez tekrarla:\n    Zıpla\nAlkışla',a:['1','bir'],tip:'"Alkışla" hizadan başlıyor, döngünün dışında. Bir kez çalışır.'},
  {t:'line',q:'Anka 3 kez el sallayıp sonra bir kez eğilecek. Hangi satırın yeri yanlış?',lines:['3 kez tekrarla:','    El salla','    Eğil'],a:[2],tip:'"Eğil" içeride olursa 3 kez tekrarlanır. Hizadan başlamalı.'},
  {t:'mc',q:'Anka toplam kaç hareket yapar?',code:'3 kez tekrarla:\n    Zıpla\n    Dön',opts:['6','3','5','2'],a:0,tip:'Her turda 2 hareket var: 3 × 2 = 6.'},
  {t:'ayir',boss:true,q:'Programları zıplama sayısına göre ayır!',kutular:['2 zıplama','3 zıplama','4 zıplama'],ogeler:[['2 kez tekrarla: Zıpla',0],['Zıpla, Zıpla',0],['3 kez tekrarla: Zıpla',1],['Zıpla, Zıpla, Zıpla',1],['4 kez tekrarla: Zıpla',2],['2 kez tekrarla: (Zıpla, Zıpla)',2]],tip:'Tekrar sayısı kaç zıplama olacağını söyler. Parantezde iki zıplama varsa 2 × 2 = 4 olur.'}
 ]},
 {id:'u2l2',rev:2,title:'Döngülü robot',ex:[
  {t:'info',h:'Robota döngü',p:'Turuncu çerçeve bir döngüdür. Tekrar sayısını <b>−</b> ve <b>+</b> ile seç, komutları çerçevenin içine koy.'},
  {t:'robot',q:'Robotu yıldıza götür. Tek komut yeter: İleri git. Kaç kez tekrarlanmalı?',map:['.....','.....','R...*','.....','.....'],dir:1,max:1,loop:true},
  {t:'type',q:'Robot 4 kare ilerleyecek. Döngüdeki sayı kaç olmalı?',code:'___ kez tekrarla:\n    İleri git',a:['4','dört'],tip:'Her tur bir kare. 4 kare için 4 tur.'},
  {t:'tahmin',once:'yzMerdiven',sonra:'yzMerdivenSon',q:'Bu programı 3 kez tekrarlarsak robot nasıl yürür?',opts:['Merdiven gibi yukarı çıkar','Kare çizer','Aynı yerde döner'],a:0,neden:'İleri, sola dön, ileri, sağa dön: her turda bir basamak. Üç tur, üç basamak!',tip:'Tek bir turu parmağınla izle: bir basamak çıkıyor.'},
  {t:'robot',q:'Küçük merdiven! Dört komut tekrarlanıyor: ileri, sola dön, ileri, sağa dön.',map:['..*..','.....','R....','.....','.....'],dir:1,max:4,loop:true},
  {t:'mc',q:'Merdiven programında robot her turda kaç kare ilerler?',code:'İleri git\nSola dön\nİleri git\nSağa dön',opts:['2','4','1'],a:0,tip:'İki tane "İleri git" var. Dönüşler ilerletmez.'},
  {t:'type',q:'Bu program kaç kez alkışlar?',code:'3 kez tekrarla:\n    Alkışla\n    Zıpla',a:['3','üç'],tip:'Döngü 3 tur döner. Her turda bir alkış.'},
  {t:'robot',q:'Merdivenden aşağı in! Döngüye dört komut koy: ileri, sağa dön, ileri, sola dön.',map:['R....','.....','.....','.....','....*'],dir:1,max:4,loop:true},
  {t:'ayir',q:'Robot kare çiziyor. Hangi komut döngünün içine, hangisi dışına girer?',kutular:['İçeride (tekrarlanır)','Dışarıda (bir kez)'],ogeler:[['İleri git (her kenarda)',0],['Sağa dön (her köşede)',0],['Başlangıçta selam ver',1],['Alkışla (en sonda)',1],['"Bitti" yaz (en sonda)',1]],tip:'Her turda yapılacak komutlar içeride. Bir kez yapılacaklar dışarıda.'},
  {t:'robot',q:'Büyük merdiveni çık! Aynı dört komut, daha çok tekrar.',map:['...#*','..#..','.#...','#....','R....'],dir:1,max:4,loop:true},
  {t:'robot',boss:true,q:'Üç yıldızı da topla. Karenin bütün kenarları eşit.',map:['R..*.','.....','.....','*..*.','.....'],dir:1,max:4,loop:true}
 ]},
 {id:'u2l3',rev:2,title:'Döngüyle düşün',ex:[
  {t:'info',h:'Döngünün içinde döngü',p:'Döngünün içine başka döngü de koyabiliriz. Dıştaki döngü tepsileri, içteki börekleri sayar.',code:'2 kez tekrarla:\n    3 kez tekrarla:\n        Börek ye'},
  {t:'tahmin',once:'yzIcIce',sonra:'yzIcIce6',q:'2 tepsi var, her tepside 3 börek. Toplam kaç börek?',opts:['5','6','8'],a:1,neden:'2 × 3 = 6. İç içe döngüde sayılar çarpılır!',tip:'Her tepside 3 börek: 3 + 3 = 6.'},
  {t:'mc',q:'Toplam kaç alkış olur?',code:'2 kez tekrarla:\n    3 kez tekrarla:\n        Alkışla',opts:['6','5','3','2'],a:0,tip:'Her dış turda 3 alkış var: 2 × 3 = 6.'},
  {t:'type',q:'Toplam kaç zıplama olur?',code:'4 kez tekrarla:\n    2 kez tekrarla:\n        Zıpla',a:['8','sekiz'],tip:'4 × 2 = 8.'},
  {t:'ayir',q:'Hangi program toplam kaç kez zıplar?',kutular:['4 kez','6 kez','9 kez'],ogeler:[['2 kez tekrarla: 2 kez tekrarla: Zıpla',0],['4 kez tekrarla: Zıpla',0],['2 kez tekrarla: 3 kez tekrarla: Zıpla',1],['6 kez tekrarla: Zıpla',1],['3 kez tekrarla: 3 kez tekrarla: Zıpla',2],['9 kez tekrarla: Zıpla',2]],tip:'İç içe döngüde sayılar çarpılır: 2 × 2 = 4, 2 × 3 = 6, 3 × 3 = 9.'},
  {t:'mc',q:'Hangi program robota kare çizdirir?',mono:true,opts:['4 kez tekrarla:\n    İleri git\n    Sağa dön','2 kez tekrarla:\n    İleri git\n    Sağa dön','4 kez tekrarla:\n    İleri git'],a:0,tip:'Karenin 4 kenarı var. Her kenarda ileri gidip sağa döneriz.'},
  {t:'fill',q:'Robot üçgen çizsin. Üçgenin kaç kenarı var?',code:'___ kez tekrarla:\n    İleri git\n    Sağa dön',opts:['3','4','6'],a:0,tip:'Üçgenin 3 kenarı vardır.'},
  {t:'order',q:'Merdiven çıkan robotun programını sırala.',lines:true,items:['4 kez tekrarla:','    İleri git','    Sola dön','    İleri git','    Sağa dön'],tip:'Önce döngünün başlığı. Komutlar altında, içeriden başlar.'},
  {t:'type',q:'Robot toplam kaç adım ilerler?',code:'5 kez tekrarla:\n    İleri git\n    İleri git',a:['10','on'],tip:'Her turda 2 adım: 5 × 2 = 10.'},
  {t:'mc',q:'Robot 20 adım ilerleyecek. Döngüyle program kaç satır olur?',opts:['2 satır','20 satır','10 satır'],a:0,tip:'"20 kez tekrarla:" ve "İleri git" yeter.'},
  {t:'mc',boss:true,q:'Toplam kaç kez "Kıvılcım" yazılır?',code:'2 kez tekrarla:\n    "Kıvılcım" yaz\n    3 kez tekrarla:\n        "Kıvılcım" yaz',opts:['8','6','5','12'],a:0,tip:'Her dış turda 1 + 3 = 4 yazı. 2 tur: 2 × 4 = 8.'}
 ]},
 {id:'u2l4',rev:2,title:'Görev: Halay zamanı',ex:[
  {t:'info',h:'Düğün var!',p:'Antakya\'da düğün var, robotlar halay çekecek! Halay figürleri hep tekrar eder.'},
  {t:'order',q:'Halay başı: "İki kez sağa adım, sol ayakla vur, sonra omuz salla." Figürü sırala.',lines:true,plain:true,items:['Sağa adım at','Sağa adım at','Sol ayakla vur','Omuz salla']},
  {t:'mc',q:'Bu figür 8 kez tekrarlanacak. En kısa program hangisi?',mono:true,opts:['8 kez tekrarla:\n    Sağa adım at\n    Sağa adım at\n    Sol ayakla vur\n    Omuz salla','Sağa adım at\nSağa adım at\nSol ayakla vur\nOmuz salla','4 kez tekrarla:\n    Sağa adım at'],a:0,tip:'Bütün figür döngünün içinde olmalı ve 8 kez dönmeli.'},
  {t:'type',q:'Halayda toplam kaç kez sağa adım atılır?',code:'8 kez tekrarla:\n    Sağa adım at\n    Sağa adım at\n    Sol ayakla vur',a:['16','on altı','onaltı'],tip:'Her turda 2 adım: 8 × 2 = 16.'},
  {t:'robot',q:'Pistin köşelerindeki üç yıldızı topla. Her köşede aynı hareket!',map:['.....','.R.*.','.....','.*.*.','.....'],dir:1,max:3,loop:true},
  {t:'line',q:'Davulcu 4 kez vurup bir kez "Hey!" diyecek. Hangi satır yanlış yerde?',lines:['4 kez tekrarla:','    Davula vur','    Hey! diye bağır'],a:[2],tip:'İçeride olursa 4 kez bağırır. Hizadan başlamalı.'},
  {t:'mc',q:'Zurnacı kaç nota çalar?',code:'3 kez tekrarla:\n    2 kez tekrarla:\n        Nota çal\n    Nefes al',opts:['6','5','9','3'],a:0,tip:'İçteki döngü 2 nota çalar. Dış döngü 3 tur: 3 × 2 = 6. Nefes nota değil!'},
  {t:'fill',q:'Robot pistin etrafında kare çizsin.',code:'4 kez tekrarla:\n    İleri git\n    ___',opts:['Sağa dön','İleri git','Zıpla'],a:0,tip:'Her köşede dönmesi gerek.'},
  {t:'robot',boss:true,q:'Final: merdivenden sahneye çık, yıldızı al!',map:['....*','....#','...#.','..#..','R....'],dir:0,max:4,loop:true}
 ]}
]},

/* ===================== 3. ÜNİTE: KOŞULLAR ===================== */
{id:'u3',title:'Koşullar',desc:'Bilgisayara karar verdir.',deco:'cheer',
 guide:[{h:'Eğer',p:'Koşul doğru ya da yanlış olabilen bir sorudur. Doğruysa içindeki komut çalışır.',code:'Eğer ışık kırmızıysa:\n    Dur'},
        {h:'Değilse',p:'Koşul yanlışsa ne yapılacağını "Değilse" söyler. İki yoldan biri mutlaka seçilir.',code:'Eğer yağmur yağıyorsa:\n    Şemsiye al\nDeğilse:\n    Şapka tak'},
        {h:'Karşılaştırma',p:'> büyüktür, < küçüktür, == eşittir, != eşit değildir demektir. Sonuç ya doğrudur ya yanlış.'}],
 lessons:[
 {id:'u3l1',rev:2,title:'Eğer',ex:[
  {t:'info',fig:'kosul',h:'Bilgisayar da karar verir',p:'Cevabı doğru ya da yanlış olan soruya <b>koşul</b> denir. Koşul <b>Eğer</b> ile başlar.',code:'Eğer ışık kırmızıysa:\n    Dur'},
  {t:'tahmin',once:'yzTrafik',sonra:'yzTrafikDur',q:'Işık kırmızı. Program: "Eğer ışık kırmızıysa: Dur". Robot ne yapar?',opts:['Durur','Yürümeye devam eder'],a:0,neden:'Işık kırmızı, yani koşul doğru. Koşul doğruysa içindeki komut çalışır.',tip:'Koşul doğruysa içindeki komut çalışır.'},
  {t:'mc',q:'Hangisi bir koşuldur?',opts:['Hava yağmurlu mu?','Elma','Koş!','Mavi'],a:0,tip:'Koşul, cevabı "evet" ya da "hayır" olan bir sorudur.'},
  {t:'ayir',q:'Kural: "Eğer yağmur yağıyorsa: Şemsiye al". Hangi durumda şemsiye alırız?',kutular:['Şemsiye alırız','Almayız'],ogeler:[['Gökyüzü gri, yağmur yağıyor',0],['Güneş parlıyor',1],['Sağanak başladı',0],['Gökyüzü bulutsuz',1],['Çatıdan damlalar düşüyor',0],['Hava sıcak ve kuru',1]],tip:'Yağmur yağıyorsa koşul doğrudur. Yağmur yoksa komut çalışmaz.'},
  {t:'match',q:'Koşulu komutuyla eşleştir.',pairs:[['Işık kırmızıysa','Dur'],['Acıktıysan','Yemek ye'],['Kapı çalarsa','Kapıyı aç'],['Hava soğuksa','Mont giy']]},
  {t:'mc',q:'Telefonun şarjı %90. Şarja takar mıyız?',code:'Eğer şarj azsa:\n    Şarja tak',opts:['Hayır','Evet'],a:0,tip:'%90 az değildir. Koşul yanlış, şarja takmayız.'},
  {t:'info',h:'Koşulun içi',p:'Koşula bağlı komutlar içeriden başlar. Hizadan başlayan komut <b>her zaman</b> çalışır.',code:'Eğer acıktıysan:\n    Elma ye\nSu iç'},
  {t:'mc',q:'Hava soğuk değil. Hangi komut yine de çalışır?',code:'Eğer hava soğuksa:\n    Mont giy\nŞapka tak',opts:['Şapka tak','Mont giy','İkisi de','Hiçbiri'],a:0,tip:'"Şapka tak" içeriden başlamıyor, koşula bağlı değil. Her zaman çalışır.'},
  {t:'fill',q:'Boşluğu doldur.',code:'___ ışık yeşilse:\n    Karşıya geç',opts:['Eğer','Tekrarla','Değilse'],a:0,tip:'Koşul "Eğer" ile başlar. "Tekrarla" döngü içindir.'},
  {t:'type',q:'Hava soğuk. Kaç komut çalışır?',code:'Eğer hava soğuksa:\n    Mont giy\n    Atkı tak\nKapıdan çık',a:['3','üç'],tip:'Koşul doğru: içerideki 2 komut çalışır. "Kapıdan çık" her zaman çalışır: 3.'},
  {t:'order',q:'Programı sırala: Köpek havlarsa kapıya bak.',lines:true,items:['Eğer köpek havlarsa:','    Kapıya bak'],tip:'Önce koşul, altında içeriden başlayan komut.'},
  {t:'ayir',boss:true,q:'Hava soğuk değil, yağmur yağıyor, ışık yeşil. Hangi komutlar çalışır?',kutular:['Çalışır','Çalışmaz'],ogeler:[['Eğer hava soğuksa: Mont giy',1],['Eğer yağmur yağıyorsa: Şemsiye al',0],['Eğer ışık yeşilse: Karşıya geç',0],['Eğer ışık kırmızıysa: Dur',1],['Gülümse (koşula bağlı değil)',0]],tip:'Yalnızca koşulu doğru olanlar çalışır. Koşula bağlı olmayan komut her zaman çalışır.'}
 ]},
 {id:'u3l2',rev:2,title:'Değilse',ex:[
  {t:'info',h:'Yol ikiye ayrılır',p:'Koşul yanlışsa ne yapılacağını <b>Değilse</b> söyler. İki yoldan yalnızca biri çalışır.',code:'Eğer yağmur yağıyorsa:\n    Şemsiye al\nDeğilse:\n    Şapka tak'},
  {t:'tahmin',once:'kosul2',q:'Güneşli bir gün. Kural: yağmur yağıyorsa şemsiye al, değilse şapka tak. Anka ne yapar?',opts:['Şapka takar','Şemsiye alır'],a:0,neden:'Yağmur yok, koşul yanlış. O zaman "Değilse" yolu çalışır.',tip:'Koşul yanlışsa "Değilse" kısmı çalışır.'},
  {t:'mc',q:'"Değilse" kısmı ne zaman çalışır?',opts:['Koşul yanlış olduğunda','Koşul doğru olduğunda','Her zaman'],a:0,tip:'"Değilse" yalnızca koşul yanlışken çalışır.'},
  {t:'mc',q:'Sayı 7. Ekrana ne yazılır?',code:'Eğer sayı 10\'dan büyükse:\n    "Büyük" yaz\nDeğilse:\n    "Küçük" yaz',opts:['Küçük','Büyük','Hiçbir şey'],a:0,tip:'7, 10\'dan büyük değil. Koşul yanlış, "Değilse" çalışır.'},
  {t:'ayir',q:'Program: Sayı 10\'dan büyükse "Büyük", değilse "Küçük" yazar. Hangi sayıda hangisi çalışır?',kutular:['Eğer kısmı','Değilse kısmı'],ogeler:[['Sayı 15',0],['Sayı 3',1],['Sayı 11',0],['Sayı 10',1],['Sayı 0',1],['Sayı 100',0]],tip:'10, 10\'dan büyük değil, eşit! Bu yüzden "Değilse" çalışır.'},
  {t:'type',q:'Sayı 15 olursa ekrana ne yazılır? (Tek kelime yaz.)',code:'Eğer sayı 10\'dan büyükse:\n    "Büyük" yaz\nDeğilse:\n    "Küçük" yaz',a:['büyük'],tip:'15, 10\'dan büyük. Koşul doğru, "Büyük" yazılır.'},
  {t:'order',q:'Programı sırala: Hava soğuksa mont giy, değilse tişört giy.',lines:true,items:['Eğer hava soğuksa:','    Mont giy','Değilse:','    Tişört giy'],tip:'Önce koşul ve altındaki iş. Sonra "Değilse" ve altındaki iş.'},
  {t:'line',q:'Bu programda bir hata var. Hangi satır?',lines:['Eğer pil bittiyse:','    Pili değiştir','Değilse','    Oyuna devam et'],a:[2],tip:'"Değilse" de iki noktayla (:) bitmeli.'},
  {t:'mc',q:'"Eğer" ve "Değilse" kısımlarının ikisi birden çalışabilir mi?',opts:['Hayır, yalnızca biri çalışır','Evet, ikisi de çalışır','Hiçbiri çalışmaz'],a:0,tip:'Yol ikiye ayrılır, robot yalnızca birinden gider.'},
  {t:'fill',q:'Karanlıksa lambayı yak, değilse söndür.',code:'Eğer karanlıksa:\n    Lambayı yak\n___:\n    Lambayı söndür',opts:['Değilse','Eğer','Tekrarla'],a:0,tip:'Koşul yanlışken çalışan kısım "Değilse".'},
  {t:'kaydir',boss:true,q:'Sokak lambası karanlıkta yansın, aydınlıkta sönsün. Işık eşiğini ayarla!',sahne:'isik',bas:5,hedef:[20,50],tip:'Eşik çok düşükse lamba geç yanar. Çok yüksekse gündüz de yanar.'}
 ]},
 {id:'u3l3',rev:2,title:'Karşılaştır',ex:[
  {t:'info',h:'Hangisi büyük?',p:'<code>&gt;</code> "büyüktür", <code>&lt;</code> "küçüktür" demektir. Sonuç ya doğrudur ya yanlış.',code:'8 > 3   # doğru\n2 > 6   # yanlış'},
  {t:'mc',q:'Bu doğru mu, yanlış mı?',code:'8 > 3',opts:['Doğru','Yanlış'],a:0,tip:'8, 3\'ten büyüktür.'},
  {t:'tahmin',once:'yzKarsilastir',sonra:'yzKarsilastirSon',q:'Bilgisayara "5 > 5 doğru mu?" diye sorduk. Ne der?',opts:['Doğru','Yanlış'],a:1,neden:'5, 5\'ten büyük değil, eşit. "Büyük" sorusu eşit sayılarda yanlış çıkar.',tip:'Büyüktür işareti eşit sayılarda yanlış verir.'},
  {t:'info',h:'Eşit mi?',p:'<code>==</code> "eşit mi?" diye sorar. <code>!=</code> "eşit değil", <code>&gt;=</code> "büyük ya da eşit" demektir.',code:'4 == 4   # doğru\n4 != 4   # yanlış\n5 >= 5   # doğru'},
  {t:'ayir',q:'Hangisi doğru, hangisi yanlış?',kutular:['Doğru','Yanlış'],ogeler:[['8 > 3',0],['2 > 6',1],['4 == 4',0],['4 != 4',1],['5 >= 5',0],['3 < 1',1],['7 != 2',0],['9 < 9',1]],tip:'Her birini aklından kontrol et. 4 != 4 yanlış, çünkü 4, 4\'e eşit.'},
  {t:'match',q:'İşareti anlamıyla eşleştir.',mono:true,pairs:[['>','büyüktür'],['<','küçüktür'],['==','eşittir'],['!=','eşit değildir']]},
  {t:'mc',q:'Ela 9 yaşında. Ekrana ne yazılır?',code:'Eğer yaş >= 10:\n    "Büyük çocuk" yaz\nDeğilse:\n    "Küçük çocuk" yaz',opts:['Küçük çocuk','Büyük çocuk'],a:0,tip:'9 ne 10\'dan büyük ne de 10\'a eşit. Koşul yanlış.'},
  {t:'fill',q:'Puan 50\'den büyükse kazanalım.',code:'Eğer puan ___ 50:\n    "Kazandın" yaz',opts:['>','<','=='],a:0,tip:'"Büyükse" için > kullanılır.'},
  {t:'line',q:'Hangisi YANLIŞ bir ifadedir?',lines:['7 > 3','2 == 2','6 != 6','1 < 9'],a:[2],tip:'6, 6\'ya eşit. "Eşit değil" demek yanlış olur.'},
  {t:'type',q:'Sıcaklık 30. Kaç komut çalışır?',code:'Eğer sıcaklık > 25:\n    Vantilatörü aç\n    Su iç\nDeğilse:\n    Pencereyi kapat',a:['2','iki'],tip:'30, 25\'ten büyük. "Eğer" kısmındaki 2 komut çalışır.'},
  {t:'mc',q:'Hangi sayıyla "Tam isabet" yazılır?',code:'Eğer sayı == 7:\n    "Tam isabet" yaz',opts:['7','17','70','Hepsi'],a:0,tip:'== yalnızca tam eşitken doğrudur.'},
  {t:'kaydir',boss:true,q:'Oda en az 28 °C olunca fan açılsın. Eşiği ayarla!',sahne:'termostat',bas:40,hedef:[28,28],tip:'Kural "büyük ya da eşit". Eşik 28 olursa oda tam 28 °C olunca da fan açılır.'}
 ]},
 {id:'u3l4',rev:2,title:'Görev: Akıllı trafik',ex:[
  {t:'info',h:'Şehrin trafiği karıştı!',p:'Antakya\'nın akıllı trafik ışığını sen programlayacaksın. Arabalar ve yayalar sana güveniyor!'},
  {t:'match',q:'Işığın rengini arabanın yapacağı şeyle eşleştir.',pairs:[['Kırmızı','Dur'],['Sarı','Yavaşla'],['Yeşil','Geç']]},
  {t:'mc',q:'Işık sarı. Araba ne yapar?',code:'Eğer ışık == "kırmızı":\n    Dur\nDeğilse:\n    Geç',opts:['Geçer','Durur','Hiçbir şey yapmaz'],a:0,tip:'Sarı, kırmızıya eşit değil. Koşul yanlış, "Değilse" çalışır. Bu programda bir eksik var, değil mi?'},
  {t:'order',q:'Yaya düğmesi programını sırala.',lines:true,items:['Eğer düğmeye basıldıysa:','    Yayalara yeşil yak','Değilse:','    Arabalara yeşil yak']},
  {t:'fill',q:'Hız 50\'den büyükse uyarı versin.',code:'Eğer hız ___ 50:\n    "Yavaşla!" yaz',opts:['>','<','=='],a:0},
  {t:'type',q:'Kavşakta 12 araba bekliyor. Ekrana ne yazılır? (Tek kelime)',code:'Eğer araba > 10:\n    "Kalabalık" yaz\nDeğilse:\n    "Sakin" yaz',a:['kalabalık','kalabalik'],tip:'12, 10\'dan büyük. Koşul doğru.'},
  {t:'line',q:'Ambulans gelince bütün ışıklar kırmızı olmalı. Hangi satır hatalı?',lines:['Eğer ambulans geliyorsa:','    Bütün ışıkları yeşil yak','Değilse:','    Normal çalış'],a:[1],tip:'Ambulansa yol açmak için öteki araçlar durmalı: kırmızı yak.'},
  {t:'mc',q:'Işık 3 kez yeşil yanacak. Hangi program doğru?',mono:true,opts:['3 kez tekrarla:\n    Yeşil yak\n    Bekle\n    Kırmızı yak','Eğer 3:\n    Yeşil yak','Yeşil yak\nDeğilse:\n    3'],a:0,tip:'Tekrar için döngü kullanılır. Koşul karar içindir.'},
  {t:'mc',q:'Saat 23. Ekrana ne yazılır?',code:'Eğer saat >= 22:\n    "Gece modu" yaz\nDeğilse:\n    "Gündüz modu" yaz',opts:['Gece modu','Gündüz modu','İkisi de'],a:0,tip:'23, 22\'den büyük. Koşul doğru.'},
  {t:'type',boss:true,q:'Bu program kaç kez "Bip" yazar?',code:'4 kez tekrarla:\n    Eğer ışık == "kırmızı":\n        "Bip" yaz\n# Işık hep yeşil',a:['0','sıfır','sifir','hiç','hic'],tip:'Işık hiç kırmızı olmuyor. Koşul hep yanlış: hiç bip yok!'}
 ]}
]},

/* ===================== 4. ÜNİTE: DEĞİŞKENLER ===================== */
{id:'u4',title:'Değişkenler',desc:'Bilgiyi kutularda sakla.',deco:'happy',
 guide:[{h:'Değişken bir kutudur',p:'Değişken, üzerinde adı yazan bir kutuya benzer. İçine bilgi koyarız.',code:'puan = 5'},
        {h:'= işareti',p:'Burada = "kutuya koy" demektir, matematikteki eşittir değildir.',code:'puan = 5\npuan = puan + 2\n# puan artık 7'},
        {h:'Sayaç',p:'Her turda bir artan değişkene sayaç denir. Döngülerle birlikte çok kullanılır.'}],
 lessons:[
 {id:'u4l1',rev:2,title:'Bilgi kutusu',ex:[
  {t:'info',fig:'kutu',h:'Adı olan kutular',p:'<b>Değişken</b>, üzerinde adı yazan bir kutuya benzer. İçine bilgi koyarız.'},
  {t:'tahmin',once:'yzKutuAc',sonra:'yzKutuBes',q:'Program "puan = 5" diyor. puan kutusunda ne olur?',opts:['5 olur','"puan" yazısı olur'],a:0,neden:'Kutunun adı puan, içine 5 konur. Buradaki = "kutuya koy" demektir.',tip:'Soldaki kutunun adı, sağdaki içine konan değerdir.'},
  {t:'ayir',q:'yaş = 10, can = 3, renk = "mavi". Hangisi kutunun adı, hangisi değeri?',kutular:['Kutunun adı','İçindeki değer'],ogeler:[['yaş',0],['10',1],['can',0],['3',1],['renk',0],['"mavi"',1]],tip:'= işaretinin solunda kutunun adı, sağında içine konan değer var.'},
  {t:'fill',q:'elma kutusuna 4 koy.',code:'elma ___ 4',opts:['=','+','?'],a:0,tip:'Kutuya bir şey koymak için = kullanırız.'},
  {t:'info',h:'Yazı da konur',p:'Kutuya yazı da koyabiliriz. Yazı <b>tırnak</b> içine alınır.',code:'isim = "Ela"'},
  {t:'mc',q:'isim kutusunda ne var?',code:'isim = "Ela"',opts:['Ela','isim','Hiçbir şey'],a:0,tip:'Kutunun adı isim, içindeki yazı Ela.'},
  {t:'match',q:'Eşleri bul',mono:true,pairs:[['yaş = 10','yaş kutusunda 10'],['can = 3','can kutusunda 3'],['renk = "mavi"','renk kutusunda mavi']]},
  {t:'line',q:'Kutulara yazı koyuyoruz. Hangi satır hatalı?',lines:['şehir = "Hatay"','renk = "turuncu"','hayvan = kedi'],a:[2],tip:'Yazılar tırnak içinde olmalı: hayvan = "kedi"'},
  {t:'type',q:'Bu programda kaç kutu (değişken) var?',code:'isim = "Can"\nyaş = 11\nşehir = "Antakya"',a:['3','üç'],tip:'isim, yaş ve şehir: üç kutu.'},
  {t:'fill',q:'Anka\'nın en sevdiği tatlıyı kutuya koy.',code:'tatlı = ___',opts:['"künefe"','künefe','(künefe)'],a:0,tip:'Yazı tırnak içinde olmalı.'},
  {t:'ayir',boss:true,q:'Sayıları sayı kutusuna, yazıları yazı kutusuna koy! Tırnaklara dikkat!',kutular:['Sayı kutusu','Yazı kutusu'],ogeler:[['42',0],['"Anka"',1],['7',0],['"mavi"',1],['100',0],['"Merhaba"',1],['"5"',1]],tip:'Tırnak içindeki her şey yazıdır. "5" sayı değil, tırnaklı bir yazıdır.'}
 ]},
 {id:'u4l2',rev:2,title:'Kutuyu değiştir',ex:[
  {t:'info',fig:'kutu2',h:'Yeni değer, eskisinin yerine',p:'Kutudaki değeri değiştirebiliriz. Yeni değer eskisinin <b>yerini alır</b>.',code:'x = 4\nx = 9\n# x artık 9'},
  {t:'type',q:'Sonunda x kaç?',code:'x = 4\nx = 9',a:['9','dokuz'],tip:'Yeni değer eskisinin yerine geçer: x artık 9.'},
  {t:'mc',q:'Sonunda renk ne?',code:'renk = "mavi"\nrenk = "yeşil"\nrenk = "sarı"',opts:['sarı','mavi','yeşil','hepsi'],a:0,tip:'Kutuda en son konan değer kalır.'},
  {t:'tahmin',once:'yzKutuTopla',sonra:'yzKutuYedi',q:'puan kutusunda 5 var. Program "puan = puan + 2" diyor. Kutuda ne olur?',opts:['7','2','52'],a:0,neden:'Kutudaki 5\'e 2 eklenir: 7. Yeni değer eskisinin yerine geçer.',tip:'Kumbarandaki 5 liraya 2 lira eklemek gibi.'},
  {t:'info',h:'Kutuya ekle',p:'<code>puan = puan + 2</code> şöyle okunur: "puana 2 ekle, sonucu yine puana koy."',code:'puan = 5\npuan = puan + 2\n# puan artık 7'},
  {t:'type',q:'puan kaç oldu?',code:'puan = 5\npuan = puan + 3',a:['8','sekiz'],tip:'Kutudaki 5\'e 3 eklenir: 8.'},
  {t:'mc',q:'a kaç oldu? (* çarpı demektir)',code:'a = 2\na = a * 3',opts:['6','5','2','23'],a:0,tip:'2 × 3 = 6.'},
  {t:'ayir',q:'Bu komut canı artırır mı, azaltır mı, aynı mı bırakır?',kutular:['Artar','Azalır','Aynı kalır'],ogeler:[['can = can + 1',0],['can = can - 1',1],['can = can * 1',2],['can = can + 5',0],['can = can - 2',1],['can = can + 0',2]],tip:'+ artırır, - azaltır. 1 ile çarpmak ya da 0 eklemek sayıyı değiştirmez.'},
  {t:'line',q:'Elif\'in 3 elması var, 1 elma daha alıyor. Hangi satır yanlış?',lines:['elma = 3','elma = elma - 1','Ekrana elma yaz'],a:[1],tip:'Elma aldıysa sayı artmalı: elma = elma + 1'},
  {t:'type',q:'Anka\'nın 10 künefesi var, 4\'ünü yedi. Kaç künefe kaldı?',code:'künefe = 10\nkünefe = künefe - 4',a:['6','altı','alti'],tip:'10 − 4 = 6.'},
  {t:'type',q:'Dikkatli izle! Sonunda b kaç?',code:'b = 3\nb = b + 2\nb = b * 2',a:['10','on'],tip:'Önce 3 + 2 = 5, sonra 5 × 2 = 10.'},
  {t:'ayir',boss:true,q:'Programları sonunda x kaç olduğuna göre ayır!',kutular:['x = 6','x = 8','x = 10'],ogeler:[['x = 3, sonra x = x + 3',0],['x = 9, sonra x = x - 3',0],['x = 2, sonra x = x * 4',1],['x = 12, sonra x = x - 4',1],['x = 10',2],['x = 5, sonra x = x * 2',2]],tip:'Her birini hesapla: 3 + 3 = 6, 9 − 3 = 6, 2 × 4 = 8, 12 − 4 = 8, 10, 5 × 2 = 10.'}
 ]},
 {id:'u4l3',rev:2,title:'Sayaç',ex:[
  {t:'info',h:'Döngü ve değişken',p:'Her turda bir artan değişkene <b>sayaç</b> denir. Maçtaki skor tabelası gibi sayar.',code:'sayaç = 0\n3 kez tekrarla:\n    sayaç = sayaç + 1'},
  {t:'tahmin',once:'yzSayac0',sonra:'yzSayac3',q:'Sayaç 0\'dan başlıyor. 3 kez "sayaç = sayaç + 1" çalışıyor. Sayaç kaç olur?',opts:['1','3','0'],a:1,neden:'Her turda bir artar: 0, 1, 2, 3. Üç tur, sayaç 3!',tip:'Her turda bir artıyor. Üç turda üç artar.'},
  {t:'mc',q:'Sayaç neden 0\'dan başlar?',opts:['Henüz hiçbir şey saymadık','Sıfır uğurludur','Bilgisayar sıfırı sever'],a:0,tip:'Saymaya başlamadan önce elimizde hiçbir şey yoktur.'},
  {t:'type',q:'Sonunda sayaç kaç?',code:'sayaç = 0\n5 kez tekrarla:\n    sayaç = sayaç + 1',a:['5','beş','bes'],tip:'Her turda 1 artar. 5 tur sonra 5 olur.'},
  {t:'type',q:'Sonunda toplam kaç?',code:'toplam = 0\n4 kez tekrarla:\n    toplam = toplam + 2',a:['8','sekiz'],tip:'Her turda 2 eklenir: 2, 4, 6, 8.'},
  {t:'ayir',q:'Sayaç 0\'dan başlıyor. Sonunda kaç olur?',kutular:['5','10','15'],ogeler:[['5 kez tekrarla: sayaç + 1',0],['1 kez tekrarla: sayaç + 5',0],['5 kez tekrarla: sayaç + 2',1],['10 kez tekrarla: sayaç + 1',1],['5 kez tekrarla: sayaç + 3',2],['3 kez tekrarla: sayaç + 5',2]],tip:'Tur sayısı × her turda eklenen = sonuç. Mesela 5 × 3 = 15.'},
  {t:'mc',q:'Sonunda yıldız kaç?',code:'yıldız = 10\n3 kez tekrarla:\n    yıldız = yıldız - 1',opts:['7','13','10','3'],a:0,tip:'Her turda 1 azalır: 9, 8, 7.'},
  {t:'order',q:'Sayaç programını sırala.',lines:true,items:['sayaç = 0','3 kez tekrarla:','    sayaç = sayaç + 1'],tip:'Önce kutuya 0 konur. Sonra döngü gelir. Artırma satırı döngünün içindedir.'},
  {t:'line',q:'Bu sayaç hep 1 çıkıyor. Hangi satır yanlış yerde?',lines:['5 kez tekrarla:','    sayaç = 0','    sayaç = sayaç + 1'],a:[1],tip:'Sayaç her turda sıfırlanıyor! "sayaç = 0" döngüden önce gelmeli.'},
  {t:'fill',q:'Robot her adımda 1 puan kazansın.',code:'puan = 0\n6 kez tekrarla:\n    İleri git\n    puan = puan ___ 1',opts:['+','-','*'],a:0},
  {t:'type',boss:true,q:'Sonunda para kaç?',code:'para = 1\n3 kez tekrarla:\n    para = para * 2',a:['8','sekiz'],tip:'Her turda ikiye katlanır: 2, 4, 8.'}
 ]},
 {id:'u4l4',rev:2,title:'Görev: Oyun skoru',ex:[
  {t:'info',h:'Oyun tasarımcısı sensin!',p:'Bir yıldız toplama oyunu yapıyoruz. Puanı, canı ve süreyi değişkenlerle tutacağız.'},
  {t:'match',q:'Oyundaki bilgiyi kutusuyla eşleştir.',monoR:true,pairs:[['Oyuncunun adı','isim = "Defne"'],['Kalan can','can = 3'],['Toplanan yıldız','yıldız = 0']]},
  {t:'mc',q:'Oyuncu bir yıldız topladı. Hangi satır doğru?',mono:true,opts:['yıldız = yıldız + 1','yıldız = 1','yıldız + 1 = yıldız'],a:0,tip:'Kutudaki sayıya 1 ekleyip yine kutuya koyarız.'},
  {t:'type',q:'Oyuncu 2 kez tuzağa düştü. Kaç canı kaldı?',code:'can = 3\ncan = can - 1\ncan = can - 1',a:['1','bir'],tip:'3 − 1 − 1 = 1.'},
  {t:'fill',q:'Can bitince oyun bitsin.',code:'Eğer can ___ 0:\n    "Oyun bitti" yaz',opts:['==','+','='],a:0,tip:'Karşılaştırmada == kullanılır. Tek = kutuya koymaktır.'},
  {t:'type',q:'Her yıldız 10 puan. Sonunda puan kaç?',code:'puan = 0\n5 kez tekrarla:\n    puan = puan + 10',a:['50','elli'],tip:'5 × 10 = 50.'},
  {t:'order',q:'Oyunun başlangıcını sırala.',lines:true,items:['puan = 0','4 kez tekrarla:','    Yıldız topla','    puan = puan + 10']},
  {t:'mc',q:'Ekrana ne yazılır?',code:'puan = 70\nEğer puan >= 50:\n    "Yeni seviye!" yaz\nDeğilse:\n    "Tekrar dene" yaz',opts:['Yeni seviye!','Tekrar dene'],a:0,tip:'70, 50\'den büyük.'},
  {t:'line',q:'Süre her saniye 1 azalmalı ama artıyor. Hangi satır hatalı?',lines:['süre = 60','60 kez tekrarla:','    süre = süre + 1'],a:[2],tip:'Azalması için süre = süre - 1 olmalı.'},
  {t:'type',boss:true,q:'Bonus turu! Sonunda puan kaç?',code:'puan = 20\n2 kez tekrarla:\n    puan = puan * 2\npuan = puan + 5',a:['85','seksen beş','seksenbeş'],tip:'20, sonra 40, sonra 80. En sonda 5 eklenir: 85.'}
 ]}
]},

/* ===================== 5. ÜNİTE: PYTHON ===================== */
{id:'u5',title:'İlk Python kodum',desc:'Gerçek bir programlama dili yaz.',deco:'cheer',
 guide:[{h:'Python',p:'Python gerçek bir programlama dilidir. Dünyada milyonlarca kişi kullanır.'},
        {h:'print ile yazdır',p:'Ekrana yazı yazdırmak için print kullanılır. Yazılar tırnak içine yazılır.',code:'print("Merhaba!")'},
        {h:'Girinti önemli',p:'for ve if satırları iki noktayla (:) biter. İçlerindeki satırlar 4 boşluk içeriden başlar.',code:'for i in range(3):\n    print("Hey!")'}],
 lessons:[
 {id:'u5l1',rev:2,title:'print ile yazdır',ex:[
  {t:'info',fig:'py',h:'Python\'a hoş geldin',p:'<b>Python</b> gerçek bir programlama dilidir. Ekrana yazdırmak için <code>print</code> kullanılır.',adim:['<span>Yazdırılacak yazı <b>tırnak</b> içinde olur.</span>','Yazı parantezin içine konur.'],code:'print("Merhaba Hatay!")'},
  {t:'tahmin',once:'yzPy1',sonra:'yzPy1S',q:'Bu kodu çalıştırınca ekranda ne görünür?',opts:['Merhaba Hatay!','print("Merhaba Hatay!")','Hiçbir şey'],a:0,neden:'print, tırnaktaki yazıyı ekrana basar. Tırnaklar ekranda görünmez.',tip:'Tırnaklar yalnızca yazının başını ve sonunu gösterir.'},
  {t:'fill',q:'Ekrana Kıvılcım yazdır.',code:'print(___)',opts:['"Kıvılcım"','Kıvılcım','(Kıvılcım)'],a:0,tip:'Yazı her zaman tırnak içinde olmalı.'},
  {t:'line',q:'Hangi satırda hata var?',lines:['print("Merhaba")','print("Nasılsın?)','print("Görüşürüz")'],a:[1],tip:'Tırnak açılmış ama kapanmamış. Doğrusu: print("Nasılsın?")'},
  {t:'ayir',q:'Hangi kod çalışır, hangisi hata verir?',kutular:['Çalışır','Hata verir'],ogeler:[['print("Selam")',0],['print(5 + 2)',0],['print("Kıvılcım")',0],['yaz("Selam")',1],['print("Ali)',1],['print "Merhaba"',1]],tip:'Komutun adı print. Açılan tırnak da parantez de kapanmalı.'},
  {t:'order',q:'Ekrana Merhaba yazan kodu kur.',items:['print','(','"Merhaba"',')'],extra:['yaz'],mono:true,tip:'Önce print, sonra parantez içinde tırnaklı yazı. Python\'da "yaz" diye komut yok.'},
  {t:'type',q:'Kaç satır yazı görünür?',code:'print("Bir")\nprint("İki")\nprint("Üç")',a:['3','üç','uc'],tip:'Her print yeni bir satır yazar.'},
  {t:'info',h:'Tırnak yoksa hesap',p:'Tırnak yoksa Python işlemin <b>sonucunu</b> yazar. Tırnak varsa yazıyı olduğu gibi basar.',code:'print(3 + 4)     # 7 yazar\nprint("3 + 4")   # 3 + 4 yazar'},
  {t:'mc',q:'Ekranda ne görünür?',code:'print(3 + 4)',opts:['7','3 + 4','34'],a:0,tip:'Tırnak yok, Python toplar: 3 + 4 = 7.'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'print(6 * 5)',a:['30','otuz'],tip:'* çarpı demektir: 6 × 5 = 30.'},
  {t:'ayir',boss:true,q:'Her print ne yapar? Kodları ayır!',kutular:['Hesaplar','Yazıyı basar','Hata verir'],ogeler:[['print(3 + 4)',0],['print(10 - 4)',0],['print("3 + 4")',1],['print("Merhaba")',1],['print("Selam)',2],['print("Anka"',2]],tip:'Tırnaksız işlem hesaplanır. Tırnaklı yazı olduğu gibi basılır. Tırnak ya da parantez eksikse hata çıkar.'}
 ]},
 {id:'u5l2',rev:2,title:'Python\'da değişken',ex:[
  {t:'info',h:'Python\'da kutular',p:'Değişkenler Python\'da da aynı yazılır. Kutuyu yazdırırken <b>tırnak kullanmayız</b>.',code:'can = 3\nprint(can)   # 3 yazar'},
  {t:'mc',q:'Ekranda ne görünür?',code:'isim = "Ali"\nprint(isim)',opts:['Ali','isim','"isim"'],a:0,tip:'Tırnak yok, Python isim kutusunun içine bakar: Ali.'},
  {t:'tahmin',once:'yzPyIsim',sonra:'yzPyIsimS',q:'isim kutusunda "Ali" var. Kod print("isim") diyor. Ekranda ne görünür?',opts:['isim','Ali'],a:0,neden:'Tırnak varsa Python kutuya bakmaz, yazıyı basar. Kutunun içi için print(isim) yazılır.',tip:'Tırnak varsa kutuya bakılmaz, yazı basılır.'},
  {t:'ayir',q:'isim = "Ela", yas = 10. Hangi print kutunun içini, hangisi yazıyı basar?',kutular:['Kutunun içini','Tırnaktaki yazıyı'],ogeler:[['print(isim)',0],['print("isim")',1],['print(yas)',0],['print("yas")',1],['print("Ela")',1]],tip:'Tırnaksız ad kutuya bakar. Tırnaklı yazı olduğu gibi basılır.'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'x = 5\ny = 3\nprint(x + y)',a:['8','sekiz'],tip:'5 + 3 = 8.'},
  {t:'info',h:'Yan yana yazdır',p:'<code>print</code> içine <b>virgülle</b> birden çok şey yazabiliriz. Python hepsini yan yana basar.',code:'isim = "Ali"\nprint("Merhaba", isim)   # Merhaba Ali'},
  {t:'mc',q:'Ekranda ne görünür?',code:'isim = "Ela"\nprint("Selam", isim)',opts:['Selam Ela','Selam isim','Ela Selam'],a:0,tip:'Önce tırnaklı yazı, sonra kutunun içi: Selam Ela.'},
  {t:'fill',q:'Ekranda "Puan: 15" yazsın.',code:'puan = 15\nprint("Puan:", ___)',opts:['puan','"puan"','15puan'],a:0,tip:'Kutunun içini yazdırmak için adını tırnaksız yazarız.'},
  {t:'fill',q:'Ekranda 15 yazsın.',code:'puan = 10\npuan = puan ___ 5\nprint(puan)',opts:['+','-','*'],a:0,tip:'10 + 5 = 15.'},
  {t:'line',q:'Hangi satır hata verir?',lines:['şehir = "Hatay"','print("Ben", şehir, "dayım")','print(sehir)'],a:[2],tip:'Kutunun adı "şehir". Python adın harfi harfine aynı yazılmasını ister.'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'a = 4\nb = a * 2\nprint(b + a)',a:['12','on iki','oniki'],tip:'b = 8. Sonra 8 + 4 = 12.'},
  {t:'ayir',boss:true,q:'isim = "Ela", yas = 10. Her print ekrana ne yazar?',kutular:['Ela','10','Ela 10'],ogeler:[['print(isim)',0],['print("Ela")',0],['print(yas)',1],['print(5 + 5)',1],['print(isim, yas)',2],['print("Ela", 10)',2]],tip:'Virgülle ayrılan şeyler yan yana basılır: Ela 10.'}
 ]},
 {id:'u5l3',rev:2,title:'for döngüsü',ex:[
  {t:'tahmin',once:'yzPyFor',sonra:'yzPyForS',q:'Bu kod çalışınca "Hey!" kaç kez görünür?',opts:['1','3','0'],a:1,neden:'range(3) döngüyü 3 kez döndürür. Her turda print çalışır: 3 kez Hey!',tip:'range içindeki sayı tur sayısıdır.'},
  {t:'info',h:'Python\'da döngü',p:'Python\'da döngü <code>for</code> ile yazılır. <code>range(3)</code> "3 kez" demektir.',adim:['<span>for satırı iki nokta <code>:</code> ile biter.</span>','<span>İçteki satırlar <b>4 boşluk</b> içeriden başlar.</span>'],code:'for i in range(3):\n    print("Hey!")'},
  {t:'type',q:'Kıvılcım kaç kez yazılır?',code:'for i in range(4):\n    print("Kıvılcım")',a:['4','dört','dort'],tip:'range(4) döngüyü 4 kez döndürür.'},
  {t:'fill',q:'Zıpla 5 kez yazılsın.',code:'for i in range(___):\n    print("Zıpla")',opts:['5','4','6'],a:0,tip:'range içindeki sayı tur sayısıdır.'},
  {t:'line',q:'Hangi satırın girintisi eksik?',lines:['for i in range(3):','print("Merhaba")'],a:[1],tip:'Döngünün içindeki satır 4 boşluk içeriden başlamalı.'},
  {t:'ayir',q:'Kaç kez tekrar eder? Python ve Türkçe yazılışı aynı kutuya koy.',kutular:['2 kez','3 kez','5 kez'],ogeler:[['for i in range(2):',0],['2 kez tekrarla:',0],['for i in range(3):',1],['3 kez tekrarla:',1],['for i in range(5):',2],['5 kez tekrarla:',2]],tip:'range içindeki sayı, "kez tekrarla" önündeki sayıyla aynı işi yapar.'},
  {t:'info',h:'i nedir?',p:'<code>i</code> her turun numarasını tutar. Python saymaya <b>0</b>\'dan başlar.',code:'for i in range(3):\n    print(i)\n# 0\n# 1\n# 2'},
  {t:'mc',q:'Ekranda hangi sayılar görünür?',code:'for i in range(3):\n    print(i)',opts:['0 1 2','1 2 3','3','0 1 2 3'],a:0,tip:'Sayma 0\'dan başlar: 0, 1, 2. Yine 3 tur eder.'},
  {t:'mc',q:'Ekranda en son hangi sayı görünür?',code:'for i in range(5):\n    print(i)',opts:['4','5','6','0'],a:0,tip:'0, 1, 2, 3, 4: en sonuncusu 4.'},
  {t:'type',q:'Toplam kaç satır yazılır?',code:'for i in range(3):\n    print("A")\n    print("B")\nprint("Son")',a:['7','yedi'],tip:'Döngüde her turda 2 satır: 3 × 2 = 6. Sonra "Son": toplam 7.'},
  {t:'type',boss:true,q:'Sonunda toplam kaç?',code:'toplam = 0\nfor i in range(4):\n    toplam = toplam + 3\nprint(toplam)',a:['12','on iki','oniki'],tip:'4 tur, her turda 3: 12.'}
 ]},
 {id:'u5l4',rev:2,title:'if ile karar',ex:[
  {t:'info',h:'Python\'da eğer',p:'Python\'da "eğer" <code>if</code>, "değilse" <code>else</code> ile yazılır. Bu satırlar iki noktayla <code>:</code> biter.',code:'puan = 70\nif puan > 50:\n    print("Geçtin!")\nelse:\n    print("Tekrar dene")'},
  {t:'match',q:'Python kelimelerini eşleştir',pairs:[['if','eğer'],['else','değilse'],['for','tekrarla'],['print','yazdır']],monoL:true},
  {t:'tahmin',once:'yzPyIf',sonra:'yzPyIfS',q:'Bu kod çalışınca ekranda ne yazar?',opts:['Geçtin!','Tekrar dene'],a:1,neden:'30, 50\'den büyük değil. Koşul yanlış, else kısmı çalışır.',tip:'Koşul yanlışsa else çalışır.'},
  {t:'line',q:'Hangi satırda hata var?',lines:['hava = "yağmurlu"','if hava == "yağmurlu"','    print("Şemsiye al")'],a:[1],tip:'if satırı iki noktayla (:) bitmeli.'},
  {t:'ayir',q:'Hangi satır doğru yazılmış, hangisinde hata var?',kutular:['Doğru','Hata var'],ogeler:[['if puan == 10:',0],['if puan = 10:',1],['if puan == 10',1],['else:',0],['else',1],['for i in range(3):',0],['for i in range(3)',1]],tip:'Karşılaştırmada == kullanılır. if, else ve for satırları iki noktayla biter.'},
  {t:'order',q:'Programı sırala: sayı 0\'dan büyükse Büyük yazsın.',lines:true,items:['sayi = 5','if sayi > 0:','    print("Büyük")'],tip:'Önce kutu, sonra if satırı, en son içeriden başlayan print.'},
  {t:'type',q:'Ekranda ne görünür?',code:'a = 4\nif a == 4:\n    print("Evet")\nelse:\n    print("Hayır")',a:['evet'],tip:'a, 4\'e eşit. Koşul doğru, "Evet" yazılır.'},
  {t:'fill',q:'Yaş 12\'den küçükse "Çocuk bileti" yazsın.',code:'if yas ___ 12:\n    print("Çocuk bileti")',opts:['<','>','=='],a:0},
  {t:'ayir',q:'Kod: puan 50\'den büyükse "Geçtin!", değilse "Tekrar dene" yazar. Hangi puanda hangisi yazılır?',kutular:['Geçtin!','Tekrar dene'],ogeler:[['puan = 80',0],['puan = 51',0],['puan = 50',1],['puan = 10',1],['puan = 100',0],['puan = 0',1]],tip:'50, 50\'den büyük değil, eşit! Bu yüzden else çalışır.'},
  {t:'type',boss:true,q:'Kaç kez "Büyük" yazılır?',code:'for i in range(4):\n    if i > 1:\n        print("Büyük")',a:['2','iki'],tip:'i sırayla 0, 1, 2, 3 olur. Yalnızca 2 ve 3, 1\'den büyük: 2 kez.'}
 ]},
 {id:'u5l5',rev:2,title:'Görev: Hesap makinesi',ex:[
  {t:'info',h:'Kendi uygulamanı yaz!',p:'Küçük bir <b>harçlık hesaplayıcı</b> yazacağız. Kutular, print, for ve if: hepsi lazım!'},
  {t:'order',q:'Harçlık programını sırala.',lines:true,items:['harclik = 0','for i in range(7):','    harclik = harclik + 10','print("Haftalık:", harclik)']},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'harclik = 0\nfor i in range(7):\n    harclik = harclik + 10\nprint(harclik)',a:['70','yetmiş','yetmis'],tip:'7 gün × 10 = 70.'},
  {t:'fill',q:'Para 50\'den fazlaysa "Kitap alabilirsin" yazsın.',code:'if harclik ___ 50:\n    print("Kitap alabilirsin")',opts:['>','<','='],a:0},
  {t:'mc',q:'Ekranda ne görünür?',code:'fiyat = 45\nharclik = 40\nif harclik >= fiyat:\n    print("Al!")\nelse:\n    print("Biriktir")',opts:['Biriktir','Al!','İkisi de'],a:0,tip:'40, 45\'ten küçük. Koşul yanlış.'},
  {t:'line',q:'Hangi satır hata verir?',lines:['kalan = 100','for i in range(3)','    kalan = kalan - 20','print(kalan)'],a:[1],tip:'for satırı : ile bitmeli.'},
  {t:'type',q:'Düzelttikten sonra ekranda hangi sayı görünür?',code:'kalan = 100\nfor i in range(3):\n    kalan = kalan - 20\nprint(kalan)',a:['40','kırk','kirk'],tip:'100 − 20 − 20 − 20 = 40.'},
  {t:'match',q:'Kodu yaptığı işle eşleştir.',mono:true,pairs:[['print(x)','x\'i ekrana yazar'],['x = x + 1','x\'i bir artırır'],['for i in range(5):','5 kez tekrarlar'],['if x > 5:','x 5\'ten büyük mü diye bakar']]},
  {t:'mc',q:'Ekranda ne görünür?',code:'isim = "Deniz"\nprint("Aferin", isim, "!")',opts:['Aferin Deniz !','Aferin isim !','Aferin, Deniz'],a:0,tip:'Virgüller yan yana basar, araya boşluk koyar.'},
  {t:'type',boss:true,q:'Son soru! Ekranda hangi sayı görünür?',code:'toplam = 0\nfor i in range(4):\n    toplam = toplam + i\nprint(toplam)',a:['6','altı','alti'],tip:'i sırayla 0, 1, 2, 3 olur: 0 + 1 + 2 + 3 = 6.'}
 ]}
]},
/* ===================== 6. ÜNİTE: ROBOT YAZILIMI ===================== */
{id:'u6',field:'yazilim',title:'Robot yazılımı',desc:'Girdi, çıktı ve sensörle karar veren robotlar.',badge:'Robot Yazılımcısı',
 guide:[{h:'Girdi, işlem, çıktı',p:'Her program girdi alır, işler ve çıktı verir. Robotta girdi sensörlerden gelir, çıktı motorlara gider.'},
        {h:'Algıla, karar ver, hareket et',p:'Robot programı bu üç işi durmadan tekrarlar. FRC robotları bunu saniyede 50 kez yapar.'},
        {h:'Otonom',p:'Robotun kimse kumanda etmeden, kendi programıyla çalışmasına otonom denir.'}],
 lessons:[
 {id:'yz1',rev:2,title:'Program nasıl çalışır?',desc:'Girdi, işlem ve çıktı.',ex:[
  {t:'info',fig:'gio',h:'Girdi, işlem, çıktı',p:'Her program üç adımda çalışır.',adim:['<span><b>Girdi</b>: dışarıdan gelen bilgi. Bastığın tuşlar.</span>','<span><b>İşlem</b>: programın yaptığı iş. Mesela toplamak.</span>','<span><b>Çıktı</b>: programın verdiği sonuç. Ekrandaki sayı.</span>']},
  {t:'tahmin',once:'yzHesap',sonra:'yzHesap5',q:'Hesap makinesinde 10 kez 2 + 3 yapıyoruz. Ne çıkar?',opts:['Hep 5 çıkar','Her seferinde başka sayı çıkar'],a:0,neden:'Bilgisayarın keyfi yoktur. Aynı girdiyle hep aynı çıktıyı verir.',tip:'Program her seferinde aynı adımları aynı sırayla yapar.'},
  {t:'ayir',q:'Hangisi girdi, hangisi işlem, hangisi çıktı?',kutular:['Girdi','İşlem','Çıktı'],ogeler:[['Klavyede basılan tuş',0],['Kameranın gördüğü top',0],['Sayıları toplamak',1],['Mesafeye bakıp karar vermek',1],['Ekranda görünen sonuç',2],['Motorun dönmesi',2]],tip:'Dışarıdan gelen bilgi girdi, programın işi işlem, dışarı verilen sonuç çıktıdır.'},
  {t:'mc',q:'Marketin kapısı biri yaklaşınca açılıyor. Kapının açılması nedir?',opts:['Çıktı','Girdi','İşlem'],a:0,tip:'Yaklaşan kişi girdidir. Kapının açılması sonuçtur, yani çıktı.'},
  {t:'match',q:'Kavramları örnekleriyle eşleştir.',pairs:[['Girdi','Klavyeden yazılan sayı'],['İşlem','Sayıları toplamak'],['Çıktı','Ekranda görünen sonuç']]},
  {t:'spot',q:'Sonucun göründüğü bölüme dokun.',img:'gio',spots:[[65,75,'Girdi'],[180,75,'İşlem'],[295,75,'Çıktı']],a:2},
  {t:'canli',sahne:'genel',kim:'kivilcim',q:'Hesap makinesi programını kur ve Çalıştır!',adimlar:[{id:'al',t:'İki sayıyı al',i:'pen'},{id:'top',t:'Sayıları topla',i:'plus',hata:'Elimde sayı yok, neyi toplayayım? Önce sayıları almalıydık.'},{id:'yaz',t:'Sonucu ekrana yaz',i:'tv',hata:'Yazacak sonuç yok, ekran boş kaldı! Önce sayıları toplamalıydık.'}],fazla:[{id:'sil',t:'Sayıları sil',i:'trash',hata:'Sayıları sildim! Hesaplayacak bir şey kalmadı. Bu adım gereksiz.'}],tip:'Önce girdi (sayılar), sonra işlem (toplama), en son çıktı (sonuç).'},
  {t:'line',q:'Hangisi bir ÇIKTI değildir?',lines:['Hoparlörden çıkan ses','Ekrandaki resim','Klavyeye basmak','Yanan LED'],a:[2],plain:true,tip:'Klavyeye basmak bilgisayara bilgi verir: bu girdidir.'},
  {t:'info',h:'Kodu satır satır oku',p:'Bilgisayar satırları <b>yukarıdan aşağıya</b> okur. <code>yaz</code> komutu kutudakini ekrana yazar.',code:'sayı = 4\nsayı = sayı + 3\nyaz(sayı)   # 7'},
  {t:'type',q:'Bu program ekrana ne yazar?',code:'sayı = 4\nsayı = sayı + 3\nyaz(sayı)',a:['7','yedi'],tip:'Kutuda 4 vardı, 3 eklendi: 7.'},
  {t:'line',q:'Program 10 yazmalı ama 2 yazıyor. Hangi satır hatalı?',lines:['a = 6','b = 4','toplam = a - b','yaz(toplam)'],a:[2],tip:'6 − 4 = 2 eder. 10 için eksi yerine artı kullanılmalı.'},
  {t:'ayir',boss:true,q:'Robotun bir anını parçala! Hangisi girdi, işlem, çıktı?',kutular:['Girdi','İşlem','Çıktı'],ogeler:[['Mesafe sensörü 35 cm okudu',0],['Işık sensörü değeri okudu',0],['35, 20\'den küçük mü diye bakmak',1],['İki sensörün ortalamasını almak',1],['Motor yavaşladı',2],['Ekrana "Engel var" yazıldı',2]],tip:'Sensör ölçümleri girdi, karşılaştırma ve hesap işlem, motor ve ekran çıktıdır.'}
 ]},
 {id:'yz2',rev:2,title:'Algıla, karar ver, hareket et',desc:'Sensörle karar veren robot.',ex:[
  {t:'info',fig:'sdh',h:'Robotun üç işi',p:'Sensörler robotun gözü ve kulağıdır. Robot üç işi durmadan tekrarlar.',adim:['<span><b>Algılar</b>: sensörden değer okur.</span>','<span><b>Karar verir</b>: koşula bakar.</span>','<span><b>Hareket eder</b>: motoru sürer. FRC robotları bunu saniyede 50 kez yapar.</span>']},
  {t:'match',q:'Robotun parçalarını görevleriyle eşleştir.',pairs:[['Sensör','Çevreyi ölçer'],['Motor','Robotu hareket ettirir'],['Eğer','Karar verir'],['Döngü','İşi sürekli tekrarlar']]},
  {t:'ayir',q:'Robotun işlerini ayır: algıla, karar ver, hareket et.',kutular:['Algıla','Karar ver','Hareket et'],ogeler:[['Mesafeyi ölçmek',0],['Işığı okumak',0],['Mesafe 20\'den az mı diye bakmak',1],['Koşulu karşılaştırmak',1],['Motoru durdurmak',2],['Sola dönmek',2]],tip:'Sensör okumak algılamak, koşula bakmak karar vermek, motoru sürmek hareket etmektir.'},
  {t:'info',h:'Mesafe sensörü',p:'Mesafe sensörü, engelin kaç santimetre uzakta olduğunu söyler. <code>mesafe &lt; 20</code>, "engel 20 cm\'den yakın" demektir.',code:'Eğer mesafe < 20:\n    Motoru durdur'},
  {t:'tahmin',once:'yzMesafe',sonra:'yzMesafeSon',q:'Kural: engel 20 cm\'den yakınsa dur. Duvar 50 cm uzakta. Robot ne yapar?',opts:['Yürümeye devam eder','Hemen durur'],a:0,neden:'50, 20\'den küçük değil. Koşul yanlış, robot yürür. 20 cm\'den yakına gelince durur.',tip:'Koşul doğru olana kadar robot yürür.'},
  {t:'mc',q:'Şimdi sensör 10 cm gösteriyor. Robot ne yapar?',code:'Eğer mesafe < 20:\n    Motoru durdur',opts:['Durur','Gitmeye devam eder','Geri döner'],a:0,tip:'10, 20\'den küçüktür. Koşul doğru, robot durur.'},
  {t:'fill',q:'Engel yakınsa robot durmalı. Boşluğu doldur.',code:'Sürekli tekrarla:\n    mesafe = sensörü oku\n    ___ mesafe < 20:\n        Motoru durdur',opts:['Eğer','Tekrarla','Yaz'],a:0,tip:'Karar vermek için "Eğer" kullanırız.'},
  {t:'kaydir',q:'Robot duvara çarpmadan dursun! Durma mesafesini ayarla.',sahne:'mesafe',bas:5,hedef:[20,40],tip:'Çok küçük mesafede robot duvara çarpar. Çok büyükte boşuna erken durur.'},
  {t:'mc',q:'Sensör okuma satırı neden döngünün İÇİNDE?',opts:['Engel her an yaklaşabilir, sürekli bakmak gerek','Sensör yorulmasın diye','Hiç fark etmez'],a:0,tip:'Bir kez bakıp unutan robot, sonra gelen engeli göremez.'},
  {t:'order',q:'Çizgi izleyen robotun programını sırala.',lines:true,items:['Sürekli tekrarla:','    Işık sensörünü oku','    Eğer çizgi soldaysa:','        Sola dön','    Değilse:','        Sağa dön'],tip:'En dışta sürekli tekrar. İçinde önce oku, sonra karar ver, sonra dön.'},
  {t:'type',q:'Robotun döngüsü saniyede 50 kez çalışıyor. 2 saniyede kaç kez çalışır?',a:['100','yüz','yuz'],tip:'2 saniye × 50 tur = 100 tur.'},
  {t:'kaydir',boss:true,q:'Robotun kontrol kutusu ısınıyor. Sıcaklık eşiği geçince fan açılsın. Eşiği ne çok erken ne çok geç koy!',sahne:'termostat',bas:40,hedef:[26,30],tip:'Eşik 26 ile 30 °C arasında olsun. Kutu ısınınca fan çalışır, boşuna erken açılmaz.'}
 ]},
 {id:'yz3',rev:2,title:'Otonom robot',desc:'Kimse kumanda etmeden çalışan robot.',ex:[
  {t:'info',h:'Kendi başına!',p:'FRC maçının ilk 15 saniyesinde robota kimse dokunamaz. Robotun kendi programıyla çalışmasına <b>otonom</b> denir.'},
  {t:'mc',q:'Otonom robot nasıl çalışır?',opts:['Kendi programı ve sensörleriyle','Kumandayla','Rastgele'],a:0},
  {t:'mc',q:'Hangisi otonom çalışır?',opts:['Yolu kendi bulan robot süpürge','Kumandalı oyuncak araba','Pedallı bisiklet'],a:0,tip:'Robot süpürge sensörleriyle yolunu kendi bulur.'},
  {t:'info',h:'Zamanla hareket',p:'Otonomda robot çoğu zaman <b>süreye</b> göre hareket eder. Hız ve süre, gidilen yolu belirler.',code:'Motor hızı = 1 m/s\n2 saniye ileri git\n# 2 metre gider'},
  {t:'type',q:'Robot saniyede 2 metre gidiyor. 3 saniyede kaç metre gider?',a:['6','altı','alti'],tip:'2 × 3 = 6 metre.'},
  {t:'order',q:'Otonom görevi: robot topu alıp kaleye atacak. Sırala.',lines:true,plain:true,items:['Topa doğru ileri git','Toplayıcıyı çalıştır','Kaleye dön','Atıcıyı çalıştır']},
  {t:'fill',q:'Robot topu görünce toplayıcıyı çalıştırsın.',code:'Sürekli tekrarla:\n    Eğer kamera topu görüyorsa:\n        Toplayıcıyı ___',opts:['çalıştır','durdur','sil'],a:0},
  {t:'mc',q:'Otonom başladı ama robot duvara çarptı. Önce neye bakarsın?',opts:['Süreler ve dönüşler doğru mu','Robotun rengi','Seyircilerin sayısı'],a:0,tip:'Hata avcısı gibi: programı adım adım izle.'},
  {t:'line',q:'Robot 1 m/s hızla 3 metre gidip durmalı. Hangi satır hatalı?',lines:['Motor hızı = 1 m/s','5 saniye ileri git','Dur'],a:[1],tip:'3 metre için 3 saniye yeter.'},
  {t:'type',boss:true,q:'Otonom 15 saniye sürüyor. Robot her 5 saniyede bir top atıyor. Kaç top atar?',a:['3','üç','uc'],tip:'15 ÷ 5 = 3.'}
 ]},
 {id:'yz4',rev:2,title:'Görev: Robot maçı',desc:'Öğrendiklerinle robotu yarıştır.',ex:[
  {t:'info',h:'Maç günü!',p:'Antioch Rising robotu sahada! Önce otonom, sonra sürücülü kısım başlıyor.'},
  {t:'match',q:'Robotun bilgilerini türüyle eşleştir.',pairs:[['Kameranın gördüğü top','Girdi'],['Atıcının dönmesi','Çıktı'],['"Top var mı?" kararı','İşlem']]},
  {t:'mc',q:'Sensör 8 cm gösteriyor. Robot ne yapar?',code:'Eğer mesafe < 10:\n    Dur\nDeğilse:\n    İleri git',opts:['Durur','İleri gider','Geri gider'],a:0,tip:'8, 10\'dan küçük. Koşul doğru.'},
  {t:'order',q:'Robotun ana döngüsünü sırala.',lines:true,items:['Sürekli tekrarla:','    Sensörleri oku','    Eğer top varsa:','        Topu al','    Motorları güncelle']},
  {t:'type',q:'Robot 3 top aldı. Her top 4 puan. Sonunda puan kaç?',code:'puan = 0\n3 kez tekrarla:\n    puan = puan + 4',a:['12','on iki','oniki'],tip:'3 × 4 = 12.'},
  {t:'fill',q:'Pil 20\'nin altına düşerse uyarı versin.',code:'Eğer pil ___ 20:\n    "Pil az!" yaz',opts:['<','>','=='],a:0},
  {t:'mc',q:'Otonomda robotu kim kontrol eder?',opts:['Kendi programı','Sürücü','Hakem'],a:0},
  {t:'line',q:'Robot topu görünce DURMALI ama hızlanıyor. Hangi satır hatalı?',lines:['Eğer top görünüyorsa:','    Motor hızı = 1','Değilse:','    Motor hızı = 0.5'],a:[1],tip:'Durmak için hız 0 olmalı.'},
  {t:'type',q:'Döngü saniyede 50 kez dönüyor. 15 saniyelik otonomda kaç kez döner?',a:['750','yedi yüz elli','yediyüzelli'],tip:'50 × 15 = 750.'},
  {t:'mc',boss:true,q:'Maçta robot bir hata yaptı. Takım ne yapar?',opts:['Hatayı bulup programı geliştirir','Robotu atar','Bir daha yarışmaz'],a:0,tip:'Her hata, bir sonraki maç için bir derstir.'}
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
 {id:'u7l1',rev:2,title:'Kendi komutun',ex:[
  {t:'info',h:'Komut paketi',p:'Komutları bir ad altında toplayabiliriz. Bu komut paketine <b>fonksiyon</b> denir.',code:'def halay():\n    print("Sağa adım")\n    print("Omuz salla")'},
  {t:'mc',q:'Fonksiyon neye benzer?',opts:['Adı olan bir komut paketine','Bir sayıya','Bir renge'],a:0},
  {t:'mc',q:'Python\'da fonksiyon hangi kelimeyle tanımlanır?',opts:['def','for','print','if'],a:0,tip:'def, "define" yani "tanımla" kelimesinden gelir.'},
  {t:'fill',q:'Fonksiyonu tanımla.',code:'___ zipla():\n    print("Hop!")',opts:['def','for','if'],a:0},
  {t:'info',h:'Çağırmak',p:'Tanımlamak fonksiyonu yalnızca <b>öğretir</b>. Adını ve parantezleri yazınca çalışır: buna <b>çağırmak</b> denir.',code:'def zipla():\n    print("Hop!")\n\nzipla()   # Hop!\nzipla()   # Hop!'},
  {t:'type',q:'"Hop!" kaç kez yazılır?',code:'def zipla():\n    print("Hop!")\n\nzipla()\nzipla()\nzipla()',a:['3','üç','uc'],tip:'Fonksiyon 3 kez çağrılmış.'},
  {t:'type',q:'Peki bu kez kaç kez yazılır?',code:'def zipla():\n    print("Hop!")',a:['0','sıfır','sifir','hiç','hic'],tip:'Fonksiyon tanımlandı ama hiç çağrılmadı!'},
  {t:'line',q:'Hangi satır fonksiyonu ÇAĞIRIYOR?',lines:['def selamla():','    print("Merhaba")','selamla()'],a:[2]},
  {t:'match',q:'Eşleştir.',mono:true,pairs:[['def dans():','Fonksiyonu tanımlar'],['dans()','Fonksiyonu çağırır'],['    print("Dön")','Fonksiyonun içindeki komut']]},
  {t:'type',boss:true,q:'Toplam kaç satır yazılır?',code:'def alkis():\n    print("Şak")\n    print("Şak")\n\nalkis()\nalkis()',a:['4','dört','dort'],tip:'Her çağrıda 2 satır, 2 çağrı: 4.'}
 ]},
 {id:'u7l2',rev:2,title:'Parametre',ex:[
  {t:'info',h:'Fonksiyona bilgi ver',p:'Fonksiyona parantez içinde bilgi verebiliriz. Bu bilgiye <b>parametre</b> denir.',code:'def selamla(isim):\n    print("Merhaba", isim)\n\nselamla("Ela")   # Merhaba Ela'},
  {t:'mc',q:'Ekranda ne görünür?',code:'def selamla(isim):\n    print("Merhaba", isim)\n\nselamla("Can")',opts:['Merhaba Can','Merhaba isim','Can'],a:0},
  {t:'mc',q:'Bu fonksiyonun parametresi hangisi?',code:'def kare(kenar):\n    print(kenar * kenar)',opts:['kenar','kare','print'],a:0,tip:'Parantez içindeki ad parametredir.'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'def kare(kenar):\n    print(kenar * kenar)\n\nkare(5)',a:['25','yirmi beş','yirmibeş'],tip:'5 × 5 = 25.'},
  {t:'fill',q:'Anka\'yı selamla.',code:'def selamla(isim):\n    print("Selam", isim)\n\nselamla(___)',opts:['"Anka"','Anka','isim'],a:0,tip:'Yazı tırnak içinde verilir.'},
  {t:'info',h:'Birden çok parametre',p:'Virgülle ayırarak birden çok parametre verebiliriz. Sıra önemlidir!',code:'def topla(a, b):\n    print(a + b)\n\ntopla(3, 4)   # 7'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'def topla(a, b):\n    print(a + b)\n\ntopla(10, 6)',a:['16','on altı','onaltı'],tip:'10 + 6 = 16.'},
  {t:'mc',q:'Ekranda hangi sayı görünür?',code:'def fark(a, b):\n    print(a - b)\n\nfark(2, 9)',opts:['-7','7','11'],a:0,tip:'Sıra önemli: a = 2, b = 9. 2 − 9 = −7.'},
  {t:'line',q:'Hangi çağrı hata verir?',lines:['topla(1, 2)','topla(5, 5)','topla(3)'],a:[2],tip:'topla iki parametre bekliyor, burada bir tane var.'},
  {t:'type',boss:true,q:'Kaç kez "Kıvılcım" yazılır?',code:'def tekrar(n):\n    for i in range(n):\n        print("Kıvılcım")\n\ntekrar(3)\ntekrar(2)',a:['5','beş','bes'],tip:'3 + 2 = 5.'}
 ]},
 {id:'u7l3',rev:2,title:'Sonuç döndür',ex:[
  {t:'info',h:'return',p:'<code>return</code>, fonksiyonun bulduğu sonucu <b>geri verir</b>. Bu sonucu bir kutuya koyabiliriz.',code:'def iki_kat(x):\n    return x * 2\n\nsonuc = iki_kat(5)   # 10'},
  {t:'mc',q:'return ne yapar?',opts:['Sonucu fonksiyonu çağırana geri verir','Programı kapatır','Ekranı temizler'],a:0},
  {t:'type',q:'sonuc kutusunda ne var?',code:'def iki_kat(x):\n    return x * 2\n\nsonuc = iki_kat(7)',a:['14','on dört','ondört'],tip:'7 × 2 = 14.'},
  {t:'fill',q:'Fonksiyon üç katını geri versin.',code:'def uc_kat(x):\n    ___ x * 3',opts:['return','print','def'],a:0},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'def topla(a, b):\n    return a + b\n\nprint(topla(2, 3) + 1)',a:['6','altı','alti'],tip:'topla(2, 3) = 5. Sonra 5 + 1 = 6.'},
  {t:'match',q:'Eşleştir.',mono:true,pairs:[['print(x)','Ekrana yazar'],['return x','Sonucu geri verir'],['def f(x):','Fonksiyonu tanımlar']]},
  {t:'info',h:'Neden fonksiyon?',p:'Fonksiyon programı <b>kısaltır</b> ve okunur yapar. Hata çıkarsa tek yerde düzeltiriz.'},
  {t:'mc',q:'Bir hesap 10 yerde kullanılıyor ve içinde hata çıktı. Fonksiyon kullandıysak kaç yerde düzeltiriz?',opts:['1 yerde','10 yerde','Hiçbir yerde'],a:0,tip:'Hesap tek bir fonksiyonda yazılı. Orayı düzeltmek yeter.'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'def kare(x):\n    return x * x\n\na = kare(3)\nb = kare(a)\nprint(b)',a:['81','seksen bir','seksenbir'],tip:'kare(3) = 9, kare(9) = 81.'},
  {t:'mc',boss:true,q:'Ekranda ne görünür?',code:'def buyuk_mu(x):\n    if x > 10:\n        return "Evet"\n    return "Hayır"\n\nprint(buyuk_mu(4))',opts:['Hayır','Evet','4'],a:0,tip:'4, 10\'dan büyük değil. İlk return çalışmaz, "Hayır" döner.'}
 ]},
 {id:'u7l4',rev:2,title:'Görev: Robot kumandası',ex:[
  {t:'info',h:'Kumanda tasarımı',p:'Robota yazılım kumandası yapıyoruz. Her düğme bir fonksiyon çağıracak.'},
  {t:'match',q:'Düğmeyi çağıracağı fonksiyonla eşleştir.',mono:true,monoR:true,pairs:[['İleri düğmesi','ileri(1)'],['Dön düğmesi','don(90)'],['Topla düğmesi','topla()'],['At düğmesi','at()']]},
  {t:'order',q:'ileri fonksiyonunu yaz.',lines:true,items:['def ileri(metre):','    for i in range(metre):','        motor_calistir()']},
  {t:'type',q:'motor_calistir() kaç kez çalışır?',code:'def ileri(metre):\n    for i in range(metre):\n        motor_calistir()\n\nileri(3)\nileri(2)',a:['5','beş','bes'],tip:'3 + 2 = 5.'},
  {t:'fill',q:'Robot topu görünce toplasın.',code:'def kontrol(top_var):\n    if top_var:\n        ___()',opts:['topla','def','return'],a:0},
  {t:'type',q:'Robot kaç derece döner?',code:'def don(derece):\n    print("Dönüş:", derece)\n\nfor i in range(4):\n    don(90)\n# toplam derece?',a:['360','üç yüz altmış','üçyüzaltmış'],tip:'4 × 90 = 360: tam bir tur!'},
  {t:'line',q:'Bu kod hata verir. Hangi satır?',lines:['def at():','    print("Atış!")','at'],a:[2],tip:'Çağırmak için parantez gerekir: at()'},
  {t:'type',q:'Puan fonksiyonu kaç döndürür?',code:'def puan(top_sayisi):\n    return top_sayisi * 4\n\nprint(puan(5))',a:['20','yirmi'],tip:'5 × 4 = 20.'},
  {t:'mc',q:'Neden her düğme için ayrı fonksiyon yazdık?',opts:['Kod düzenli olsun, her parça tek yerde düzeltilsin','Kod uzasın','Bilgisayar yorulmasın'],a:0},
  {t:'type',boss:true,q:'Son soru! Ekranda hangi sayı görünür?',code:'def hiz(seviye):\n    return seviye * 10\n\nh = hiz(2) + hiz(3)\nprint(h)',a:['50','elli'],tip:'20 + 30 = 50.'}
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
 {id:'u8l1',rev:2,title:'Liste nedir?',ex:[
  {t:'info',h:'Bir kutuda çok bilgi',p:'<b>Liste</b>, birçok bilgiyi tek kutuda <b>sırayla</b> tutar. Köşeli parantezle yazılır.',code:'meyveler = ["elma", "nar", "incir"]'},
  {t:'mc',q:'Bu listede kaç eleman var?',code:'renkler = ["mavi", "yeşil", "sarı", "mor"]',opts:['4','3','1'],a:0},
  {t:'mc',q:'Hangisi doğru yazılmış bir listedir?',mono:true,opts:['sayilar = [3, 5, 8]','sayilar = (3 5 8)','sayilar = 3, 5, 8]'],a:0,tip:'Liste köşeli parantezle açılıp kapanır, elemanlar virgülle ayrılır.'},
  {t:'fill',q:'Listeyi tamamla.',code:'hayvanlar = ["kedi", "köpek"___',opts:[']',')','}'],a:0},
  {t:'info',h:'Sıra numarası 0\'dan başlar',p:'Her elemanın bir sıra numarası (<b>indeks</b>) vardır. Python saymaya <b>0</b>\'dan başlar.',code:'meyveler = ["elma", "nar", "incir"]\nprint(meyveler[0])   # elma\nprint(meyveler[2])   # incir'},
  {t:'mc',q:'Ekranda ne görünür?',code:'meyveler = ["elma", "nar", "incir"]\nprint(meyveler[1])',opts:['nar','elma','incir'],a:0,tip:'0 elma, 1 nar, 2 incir.'},
  {t:'type',q:'Ekranda ne görünür?',code:'sehirler = ["Antakya", "Adana", "Mersin"]\nprint(sehirler[0])',a:['antakya'],tip:'İndeks 0 ilk eleman demektir.'},
  {t:'match',q:'gunler = ["Pzt", "Sal", "Çar"]. İndeksi elemanla eşleştir.',mono:true,pairs:[['gunler[0]','Pzt'],['gunler[1]','Sal'],['gunler[2]','Çar']]},
  {t:'line',q:'Listede 3 eleman var. Hangi satır hata verir?',lines:['print(liste[0])','print(liste[2])','print(liste[3])'],a:[2],tip:'3 elemanlı listede indeksler 0, 1 ve 2\'dir. 3 yoktur!'},
  {t:'type',boss:true,q:'5 elemanlı bir listede son elemanın indeksi kaçtır?',a:['4','dört','dort'],tip:'0, 1, 2, 3, 4: son indeks 4.'}
 ]},
 {id:'u8l2',rev:2,title:'Listeyi değiştir',ex:[
  {t:'info',h:'Sona ekle',p:'<code>append</code> listenin <b>sonuna</b> yeni bir eleman ekler. <code>len</code> ise listede kaç eleman olduğunu söyler.',code:'canta = ["kalem", "defter"]\ncanta.append("silgi")\nprint(len(canta))   # 3'},
  {t:'mc',q:'Listenin sonuna eleman eklemek için ne kullanılır?',opts:['append','print','len'],a:0},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'canta = ["kalem", "defter"]\ncanta.append("silgi")\ncanta.append("cetvel")\nprint(len(canta))',a:['4','dört','dort'],tip:'2 eleman vardı, 2 eklendi: 4.'},
  {t:'mc',q:'Şimdi listenin son elemanı hangisi?',code:'takim = ["Ali", "Ece"]\ntakim.append("Can")',opts:['Can','Ece','Ali'],a:0,tip:'append sona ekler.'},
  {t:'fill',q:'Listeye nar ekle.',code:'meyveler = ["elma"]\nmeyveler.___("nar")',opts:['append','print','len'],a:0},
  {t:'info',h:'Elemanı değiştir',p:'İndeksi kullanarak bir elemanı değiştirebiliriz. Değişkendeki gibi, yeni değer eskisinin yerine geçer.',code:'renkler = ["mavi", "yeşil"]\nrenkler[0] = "kırmızı"\n# ["kırmızı", "yeşil"]'},
  {t:'mc',q:'Sonunda liste nasıl olur?',code:'puanlar = [5, 8, 3]\npuanlar[2] = 10',opts:['[5, 8, 10]','[10, 8, 3]','[5, 10, 3]'],a:0,mono:true,tip:'İndeks 2, üçüncü eleman: 3 yerine 10 gelir.'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'x = [4, 7, 1]\nx[0] = x[0] + 5\nprint(x[0])',a:['9','dokuz'],tip:'x[0] 4\'tü. 4 + 5 = 9.'},
  {t:'line',q:'Listeye "kiraz" eklemek istiyoruz. Hangi satır yanlış?',lines:['meyveler = ["elma"]','meyveler.append(kiraz)','print(meyveler)'],a:[1],tip:'Yazı tırnak içinde olmalı: append("kiraz")'},
  {t:'type',boss:true,q:'Ekranda hangi sayı görünür?',code:'liste = []\nfor i in range(5):\n    liste.append(i)\nprint(len(liste))',a:['5','beş','bes'],tip:'Boş listeye 5 kez eleman eklendi.'}
 ]},
 {id:'u8l3',rev:2,title:'Listeyle döngü',ex:[
  {t:'info',h:'Her elemana tek tek bak',p:'<code>for</code> ile listedeki her elemanı sırayla alabiliriz. Döngünün her turunda <code>m</code> bir sonraki eleman olur.',code:'meyveler = ["elma", "nar"]\nfor m in meyveler:\n    print(m)\n# elma\n# nar'},
  {t:'type',q:'Kaç satır yazılır?',code:'renkler = ["mavi", "yeşil", "sarı"]\nfor r in renkler:\n    print(r)',a:['3','üç','uc'],tip:'Listede 3 eleman var, döngü 3 tur döner.'},
  {t:'mc',q:'Ekranda en son ne görünür?',code:'isimler = ["Ali", "Ece", "Can"]\nfor i in isimler:\n    print("Merhaba", i)',opts:['Merhaba Can','Merhaba Ali','Merhaba i'],a:0},
  {t:'info',h:'Listeyi topla',p:'Bir toplam kutusu açarız. Döngüde her elemanı ona ekleriz.',code:'puanlar = [3, 5, 2]\ntoplam = 0\nfor p in puanlar:\n    toplam = toplam + p\nprint(toplam)   # 10'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'sayilar = [4, 6, 10]\ntoplam = 0\nfor s in sayilar:\n    toplam = toplam + s\nprint(toplam)',a:['20','yirmi'],tip:'4 + 6 + 10 = 20.'},
  {t:'order',q:'Listenin toplamını bulan kodu sırala.',lines:true,items:['toplam = 0','for x in liste:','    toplam = toplam + x','print(toplam)']},
  {t:'info',h:'İçinde var mı?',p:'<code>in</code> bir elemanın listede olup olmadığını sorar. Cevap doğru ya da yanlıştır.',code:'meyveler = ["elma", "nar"]\nif "nar" in meyveler:\n    print("Nar var!")'},
  {t:'mc',q:'Ekranda ne görünür?',code:'canta = ["kalem", "silgi"]\nif "cetvel" in canta:\n    print("Hazırım")\nelse:\n    print("Cetvel eksik")',opts:['Cetvel eksik','Hazırım'],a:0},
  {t:'type',q:'Kaç kez "Büyük" yazılır?',code:'notlar = [45, 80, 92, 30]\nfor n in notlar:\n    if n > 50:\n        print("Büyük")',a:['2','iki'],tip:'Sadece 80 ve 92, 50\'den büyük.'},
  {t:'type',boss:true,q:'Ekranda hangi sayı görünür?',code:'adimlar = [2, 3, 5]\nsayac = 0\nfor a in adimlar:\n    sayac = sayac + 1\nprint(sayac)',a:['3','üç','uc'],tip:'Her turda 1 artar: listede 3 eleman var.'}
 ]},
 {id:'u8l4',rev:2,title:'Görev: Robot envanteri',ex:[
  {t:'info',h:'Atölye envanteri',p:'Atölyede parça listesi karıştı! Listelerle parçaları sayalım.'},
  {t:'mc',q:'Ekranda ne görünür?',code:'parcalar = ["motor", "tekerlek", "sensör"]\nprint(parcalar[2])',opts:['sensör','tekerlek','motor'],a:0},
  {t:'fill',q:'Listeye "pil" ekle.',code:'parcalar.___("pil")',opts:['append','len','in'],a:0},
  {t:'type',q:'Kaç parça var?',code:'parcalar = ["motor", "tekerlek", "sensör"]\nparcalar.append("pil")\nprint(len(parcalar))',a:['4','dört','dort']},
  {t:'type',q:'Toplam kaç vida var?',code:'vidalar = [12, 8, 20]\ntoplam = 0\nfor v in vidalar:\n    toplam = toplam + v\nprint(toplam)',a:['40','kırk','kirk'],tip:'12 + 8 + 20 = 40.'},
  {t:'mc',q:'Ekranda ne görünür?',code:'parcalar = ["motor", "pil"]\nif "kamera" in parcalar:\n    print("Kamera hazır")\nelse:\n    print("Kamera sipariş et")',opts:['Kamera sipariş et','Kamera hazır'],a:0},
  {t:'line',q:'Bu kod hata verir. Hangi satır?',lines:['motorlar = [1, 2, 3, 4]','print(motorlar[4])'],a:[1],tip:'4 elemanlı listede son indeks 3\'tür.'},
  {t:'type',q:'Kaç motor sıcak? (40\'tan büyük)',code:'sicaklik = [35, 48, 52, 39]\nsicak = 0\nfor s in sicaklik:\n    if s > 40:\n        sicak = sicak + 1\nprint(sicak)',a:['2','iki'],tip:'48 ve 52: 2 motor.'},
  {t:'mc',q:'Sonunda liste nasıl olur?',mono:true,code:'pil = [100, 80, 60]\npil[0] = pil[0] - 30',opts:['[70, 80, 60]','[100, 50, 60]','[30, 80, 60]'],a:0},
  {t:'type',boss:true,q:'Son soru! Ekranda hangi sayı görünür?',code:'tekerler = [4, 4, 6]\ntoplam = 0\nfor t in tekerler:\n    toplam = toplam + t\nprint(toplam - len(tekerler))',a:['11','on bir','onbir'],tip:'Toplam 14, eleman sayısı 3: 14 − 3 = 11.'}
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
