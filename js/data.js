/* #BilimKıvılcımı · Müfredat ve içerik verileri */
'use strict';

/* Robot haritası: . boş, # duvar, * yıldız, R robot. Yön: 0 yukarı, 1 sağ, 2 aşağı, 3 sol */
const U=[
{id:'u1',title:'Algoritma',desc:'Adım adım düşünmeyi öğren.',deco:'happy',
 guide:[{h:'Algoritma nedir?',p:'Bir işi yapmak için sırayla izlenen adımlara algoritma denir. Yemek tarifi de bir algoritmadır.'},
        {h:'Sıra önemlidir',p:'Bilgisayar adımları yazıldığı sırayla yapar. Sıra yanlışsa sonuç da yanlış olur.'},
        {h:'Hata',p:'Programdaki yanlışa hata (bug) denir. Hatayı bulup düzeltmeye hata ayıklama denir.'}],
 lessons:[
 {id:'u1l1',rev:2,title:'Algoritma nedir?',desc:'Adım adım düşünmeyi öğren.',
  gorev:{h:'Kıvılcım uyanıyor',p:'Anka robotu Kıvılcım\'ı atölyede buldu ama robot kıpırdamıyor! Ona ne yapacağını adım adım anlatmalıyız.',son:'Kıvılcım gözlerini açtı! İlk algoritmanı yazdın.'},
  ex:[
  {t:'tahmin',once:'yzRobot',sonra:'yzRobotZzz',q:'Kıvılcım\'a hiç komut vermezsek ne yapar?',opts:['Olduğu yerde bekler','Kendi kendine yürür'],a:0,neden:'Robot yalnızca komut alınca hareket eder. Komut yoksa bekler. Ona yolu biz göstereceğiz!',tip:'Bilgisayarlar ve robotlar kendiliğinden bir şey yapmaz; komutları bekler.'},
  {t:'info',h:'Algoritma',p:'Bir işi yapmak için sırayla izlenen adımlara <b>algoritma</b> denir.',adim:['Yemek tarifi bir algoritmadır: önce malzemeler, sonra pişirme.','<span>Algoritmanın her adımına <b>komut</b> denir.</span>','<span>Komutları bilgisayarın anlayacağı dille yazarsan <b>program</b> olur.</span>']},
  {t:'ayir',q:'Hangileri adım adım yapılan bir iş (algoritma gibi)?',kutular:['Adımları olan iş','Adım değil, bir şey'],ogeler:[['Kek tarifi',0],['Dişleri fırçalamak',0],['Yol tarifi: düz git, sağa dön',0],['Bir elma',1],['Mavi renk',1],['Bir kedi',1]],tip:'Tarif, fırçalama ve yol tarifi sırayla yapılan adımlardır. Elma, renk ve kedi birer nesne ya da özelliktir.'},
  {t:'canli',sahne:'dis',q:'Dişlerini fırçalama programını kur, sonra Çalıştır\'a bas. Ne yazarsan harfiyen o yapılacak!',adimlar:['firca','macun','fircala','calkala'],fazla:['macunye'],tip:'Önce fırçayı hazırlarız, sonra fırçalarız. Çalkalamak en sona kalır. Macun yenmez!'},
  {t:'mc',q:'Önce ayakkabını, sonra çorabını giyersen ne olur?',opts:['Olmaz, sıra yanlış','Fark etmez','Daha çabuk giyinirim'],a:0,tip:'Adımların sırası önemlidir. Sıra bozulursa iş de bozulur.'},
  {t:'match',q:'Kavramları anlamlarıyla eşleştir.',pairs:[['Algoritma','Sıralı adımlar'],['Komut','Tek bir adım'],['Program','Bilgisayar için yazılmış adımlar'],['Robot','Komutu aynen yapar']]},
  {t:'fill',q:'Sandviç algoritmasında eksik adımı bul.',code:'1. Ekmeği ikiye kes\n2. ___\n3. Ekmeği kapat\n4. Sandviçi ye',opts:['Arasına peynir koy','Sandviçi ye','Tabağı yıka'],a:0,tip:'Ekmeği kapatmadan önce arasına bir şey koymak gerekir.'},
  {t:'canli',sahne:'kivilcim',boss:true,q:'BÜYÜK MEYDAN OKUMA: Kıvılcım\'ı uyandıran algoritmayı kur ve Çalıştır! Dikkat: bazı kartlar tuzak.',adimlar:['pil','guc','bekle','komut'],fazla:['ters','bagir','salla'],tip:'Önce pil (doğru yönde!), sonra güç düğmesi. Gözler yanınca robot hazırdır, komutu ondan sonra veririz.'}
 ]},
 {id:'u1l2',rev:2,title:'Robota komut ver',desc:'İleri git, sola dön, sağa dön.',
  gorev:{h:'Kıvılcım\'ın ilk yürüyüşü',p:'Kıvılcım ilk kez yürüyecek! Antakya\'daki mozaiğin kayıp parçaları ızgaranın üstünde yıldız olarak duruyor. Komutlarla ona yolu göster.',son:'Kıvılcım kayıp mozaik parçalarını topladı!'},
  ex:[
  {t:'info',h:'Üç komut',p:'Kıvılcım yalnızca üç komut bilir.',adim:['<span><b>İleri git</b>: baktığı yöne bir kare yürür.</span>','<span><b>Sola dön</b> ve <b>Sağa dön</b>: yerinde durup yüzünü çevirir.</span>','Duvarı görmez. Yalnızca söyleneni yapar.']},
  {t:'robot',q:'Robotu yıldıza götür. Yıldız tam karşısında!',map:['.....','.....','R..*.','.....','.....'],dir:1,max:5},
  {t:'tahmin',once:'yzDuvar',sonra:'yzDuvarCarp',q:'Kıvılcım\'ın önünde duvar var ve ona "İleri git" diyoruz. Ne olur?',opts:['Duvara çarpar','Duvarın içinden geçer','Duvarın üstünden atlar'],a:0,neden:'Robot duvarı görmez, yalnızca komutu yapar. Yolu sen planlamalısın!',tip:'Robot söyleneni yapar. Duvarı fark etmez.'},
  {t:'mc',q:'Robot yukarı bakıyor ve "Sağa dön" komutunu alıyor. Artık nereye bakar?',opts:['Sağa','Sola','Aşağı','Yukarı'],a:0,tip:'Yukarı bakan biri sağa dönünce sağ tarafına bakar.'},
  {t:'robot',q:'Robotu yıldıza götür. Bu sefer dönmen gerekecek.',map:['.R...','.....','.....','...*.','.....'],dir:1,max:8},
  {t:'ayir',q:'Kıvılcım hangi komutları biliyor?',kutular:['Kıvılcım bilir','Kıvılcım bilmez'],ogeler:[['İleri git',0],['Sola dön',0],['Sağa dön',0],['Zıpla ve uç!',1],['Duvarı gör',1],['Işık hızıyla koş',1]],tip:'Kıvılcım yalnızca üç komut biliyor: ileri git, sola dön ve sağa dön.'},
  {t:'robot',q:'İki yıldızı da topla. Hangisinden başlayacağına sen karar ver.',map:['R.*..','.....','..*..','.....','.....'],dir:1,max:6},
  {t:'match',q:'Sağa dön komutunu verince robot nereye bakar?',pairs:[['Yukarı bakan + sağa dön','Sağa bakar'],['Sağa bakan + sağa dön','Aşağı bakar'],['Aşağı bakan + sağa dön','Sola bakar'],['Sola bakan + sağa dön','Yukarı bakar']]},
  {t:'robot',q:'Duvarın etrafından dolaşıp yıldıza ulaş.',map:['R.#..','..#..','..#..','.....','...*.'],dir:1,max:11},
  {t:'robot',boss:true,q:'BÜYÜK MEYDAN OKUMA: Duvarlara çarpmadan iki mozaik parçasını da topla!',map:['..#R.','....*','.#.*#','.....','#....'],dir:1,max:10}
 ]},
 {id:'u1l3',rev:2,title:'Hata avcısı',desc:'Hatayı bul, düzelt.',
  gorev:{h:'Kıvılcım yolunu şaşırdı',p:'Kıvılcım\'ın programında hatalar var! Hata avcısı Anka\'yla birlikte yanlışları bul ve düzelt.',son:'Hatalar ayıklandı. Kıvılcım doğru yolda!'},
  ex:[
  {t:'tahmin',once:'yzHata1',sonra:'yzHata2',q:'Kıvılcım programı çalıştırıyor: üç kez "İleri git". Yıldıza ulaşır mı?',opts:['Evet, ulaşır','Hayır, geçip gider'],a:1,neden:'Üç adım gidip yıldızın yanından geçiyor. Aşağı dönmeyi unuttuk. İşte bir hata!',tip:'Programı komut komut izlersen yanlış yeri görürsün.'},
  {t:'info',h:'Hata ve ayıklama',p:'Programdaki yanlışa <b>hata</b> (İngilizcede <i>bug</i>, yani böcek) denir.',adim:['Hata, komutun yanlış ya da yanlış sırada olmasıdır.','<span>Hatayı bulup düzeltmeye <b>hata ayıklama</b> denir.</span>','Hata avcıları programı komut komut izler.']},
  {t:'canli',sahne:'sandvic',q:'Bu sandviç programında hata var! Önce Çalıştır\'a basıp ne olduğunu gör, sonra programı düzelt.',adimlar:['kes','peynir','domates','kapat','ye'],hazir:['kes','ye','peynir','domates','kapat'],tip:'Sandviç hazır olmadan yenmez. Yemek en sona gelmeli.'},
  {t:'ayir',q:'Hangisi hata, hangisi hata değil?',kutular:['Hata (bug)','Hata değil'],ogeler:[['Robotun duvara yürümesi',0],['Çorabı ayakkabıdan sonra giymek',0],['"İleri gt" diye yazmak',0],['Adımları doğru sırada yazmak',1],['Programı adım adım izlemek',1],['Yıldıza ulaşan program',1]],tip:'Programın istediğimizi yapmasını engelleyen her şey hatadır. Doğru çalışan program hata değildir.'},
  {t:'mc',q:'Robot sağa bakıyor, yıldız tam altında. Hangi program robotu yıldıza götürür?',mono:true,opts:['Sağa dön\nİleri git','Sola dön\nİleri git','İleri git\nİleri git'],a:0,tip:'Sağa bakan robot sağa dönünce aşağı bakar. Sonra yıldıza ilerler.'},
  {t:'robot',q:'Duvarın etrafından dolaşıp yıldıza ulaş.',map:['.....','R.#..','..#*.','.....','.....'],dir:1,max:11},
  {t:'canli',sahne:'giyin',q:'Okula hazırlanma programı bozuk! Çalıştır, Anka\'nın başına geleni gör, sonra düzelt.',adimlar:['uyan','giyin','corap','ayakkabi','canta','git'],hazir:['uyan','git','giyin','corap','ayakkabi','canta'],tip:'Okula gitmek en sona gelmeli. Önce giyinir, çoraptan sonra ayakkabını giyer, çantanı alırsın.'},
  {t:'fill',q:'Robot sağa bakıyor, yıldız tam yukarıda. İlk komut ne olmalı?',code:'1. ___\n2. İleri git',opts:['Sola dön','Sağa dön','İleri git'],a:0,tip:'Sağa bakan robot sola dönünce yukarı bakar.'},
  {t:'robot',boss:true,q:'BÜYÜK MEYDAN OKUMA: Üç mozaik parçasını topla! Robot duvara bakıyor, önce dönmen gerekebilir.',map:['R#...','..*##','.....','.#.#.','..**.'],dir:1,max:13}
 ]}
]},
{id:'u2',title:'Döngüler',desc:'Aynı işi tekrar tekrar yaptır.',deco:'wow',
 guide:[{h:'Döngü nedir?',p:'Aynı komutları tekrar tekrar yaptırmaya döngü denir.',code:'4 kez tekrarla:\n    İleri git'},
        {h:'Kısa ve doğru',p:'Bu program dört kez "İleri git" yazmakla aynıdır. Döngü programı kısaltır.'},
        {h:'İçeriden başlayan satırlar',p:'Döngüye ait komutlar biraz içeriden başlar. Yalnızca onlar tekrarlanır.'}],
 lessons:[
 {id:'u2l1',rev:2,title:'Tekrar eden adımlar',desc:'Aynı komutu defalarca yazma, döngü kullan.',
  gorev:{h:'Kıvılcım ip atlıyor',p:'Kıvılcım ip atlama yarışına katılacak ve 100 kez zıplayacak! Her zıplamayı tek tek yazmak çok uzun sürer. Döngü lazım!',son:'Kıvılcım yüz kez zıpladı, sen yalnızca iki satır yazdın!'},
  ex:[
  {t:'tahmin',once:'yzSatir',sonra:'dongu',q:'Kıvılcım 100 kez zıplayacak. Komutları tek tek yazsak program kaç satır olur?',opts:['100 satır','10 satır','2 satır'],a:0,neden:'Tek tek yazarsak 100 satır! Döngüyle yalnızca 2 satır yeter: "100 kez tekrarla" ve "Zıpla".',tip:'Her zıplama için bir satır gerekir. Döngü bunu kısaltır.'},
  {t:'info',fig:'dongu',h:'Döngüyle tanış',p:'<b>Döngü</b>, aynı komutu istediğin kadar tekrar ettirir.',adim:['Üç kez zıplamak için üç satır yazabiliriz.','<span>Ya da tek bir döngü yazarız: <b>3 kez tekrarla: Zıpla</b>.</span>','Yüz kez de olsa program kısa kalır!'],code:'3 kez tekrarla:\n    Zıpla'},
  {t:'mc',q:'"İleri git, İleri git, İleri git" programının kısa hâli hangisi?',mono:true,opts:['3 kez tekrarla:\n    İleri git','2 kez tekrarla:\n    İleri git','İleri git'],a:0,tip:'"3 kez tekrarla", içindeki komutu 3 kez yaptırır.'},
  {t:'fill',q:'Kurbağa 5 kez zıplamalı. Boşluğu doldur.',code:'___ kez tekrarla:\n    Zıpla',opts:['5','3','1'],a:0,tip:'Buraya yazılan sayı, kaç kez tekrarlanacağını söyler.'},
  {t:'ayir',q:'Hangileri bir döngüye benzer, hangileri benzemez?',kutular:['Tekrar eder (döngü)','Bir kez olur'],ogeler:[['İp atlarken 20 kez zıplamak',0],['Kalbin durmadan atması',0],['Saat ibresinin dönmesi',0],['Pastayı bir kez kesmek',1],['Okulun ilk günü',1],['Kapıyı bir kez çalmak',1]],tip:'Aynı şeyi tekrar tekrar yapıyorsan ortada bir döngü vardır.'},
  {t:'info',h:'İçeride mi, dışarıda mı?',p:'Döngüye ait komutlar <b>içeriden</b> başlar ve yalnızca onlar tekrarlanır. Hizadan başlayan satır bir kez çalışır.',code:'2 kez tekrarla:\n    Zıpla\nAlkışla'},
  {t:'type',q:'Bu programda Kıvılcım kaç kez zıplar?',code:'2 kez tekrarla:\n    Zıpla\nAlkışla',a:['2','iki'],tip:'Yalnızca içeriden başlayan "Zıpla" tekrarlanır: 2 kez. "Alkışla" bir kez yapılır.'},
  {t:'match',q:'Eşleri bul',mono:true,pairs:[['2 kez tekrarla: Alkışla','2 alkış'],['3 kez tekrarla: Zıpla','3 zıplama'],['4 kez tekrarla: Adım at','4 adım']]},
  {t:'ayir',boss:true,q:'BÜYÜK MEYDAN OKUMA: Programları zıplama sayılarına göre ayır!',kutular:['2 zıplama','3 zıplama','4 zıplama'],ogeler:[['2 kez tekrarla: Zıpla',0],['Zıpla, Zıpla',0],['3 kez tekrarla: Zıpla',1],['Zıpla, Zıpla, Zıpla',1],['4 kez tekrarla: Zıpla',2],['2 kez tekrarla: (Zıpla, Zıpla)',2]],tip:'Tekrar sayısı kaç zıplama olacağını söyler. Parantez içinde iki zıplama varsa 2 × 2 = 4 olur.'}
 ]},
 {id:'u2l2',rev:2,title:'Döngülü robot',desc:'Robotu tek bir tekrar bloğuyla yürüt.',
  gorev:{h:'Merdivenin tepesindeki mozaik',p:'Bir mozaik parçası merdivenin en üstünde kalmış! Kıvılcım\'a tek bir tekrar bloğuyla merdiven çıkarmayı öğret.',son:'Kıvılcım merdivenleri tırmandı. Döngü işe yaradı!'},
  ex:[
  {t:'info',h:'Turuncu çerçeve',p:'Robotun ekranındaki turuncu çerçeve bir döngüdür.',adim:['<span><b>−</b> ve <b>+</b> ile tekrar sayısını seç.</span>','Komutları çerçevenin içine yerleştir.','İçindekilerin hepsi seçtiğin kadar tekrarlanır.']},
  {t:'robot',q:'Robotu yıldıza götür. Tek komut yeter: İleri git. Kaç kez tekrarlanmalı?',map:['.....','.....','R...*','.....','.....'],dir:1,max:1,loop:true},
  {t:'tahmin',once:'yzMerdiven',sonra:'yzMerdivenSon',q:'Bu programı 3 kez tekrarlarsa Kıvılcım nasıl yürür?',opts:['Merdiven gibi yukarı çıkar','Kare çizer','Aynı yerde döner'],a:0,neden:'İleri, sola dön, ileri, sağa dön: her turda bir basamak çıkar. Üç tur, üç basamak!',tip:'Tek bir turu parmağınla izle: bir basamak çıkıyor.'},
  {t:'robot',q:'Küçük merdiven! Dört komut tekrarlanıyor: ileri, sola dön, ileri, sağa dön.',map:['..*..','.....','R....','.....','.....'],dir:1,max:4,loop:true},
  {t:'type',q:'Bu program kaç kez alkışlar?',code:'3 kez tekrarla:\n    Alkışla\n    Zıpla',a:['3','üç'],tip:'Döngü 3 tur döner, her turda bir kez alkışlanır.'},
  {t:'robot',q:'Büyük merdiveni çık! Aynı dört komut, ama daha çok tekrar.',map:['...#*','..#..','.#...','#....','R....'],dir:1,max:4,loop:true},
  {t:'ayir',q:'Kıvılcım kareyi dolaşıyor. Hangi komutlar döngünün içine, hangileri dışına girer?',kutular:['Döngünün içi (tekrarlanır)','Döngünün dışı (bir kez)'],ogeler:[['İleri git (her kenarda)',0],['Sağa dön (her köşede)',0],['Merdivende: ileri, sola dön, ileri, sağa dön',0],['Alkışla (en sonda)',1],['"Bitti" yaz (hepsinden sonra)',1],['Başlangıçta selam ver',1]],tip:'Her turda yapılacak komutlar içeride. Yalnızca bir kez yapılacaklar dışarıda.'},
  {t:'robot',q:'Üç yıldızı da topla. Karenin bütün kenarları eşit.',map:['R..*.','.....','.....','*..*.','.....'],dir:1,max:4,loop:true},
  {t:'mc',q:'Robot 20 adım ilerleyecek. Döngüyle program kaç satır olur?',opts:['2 satır','20 satır','10 satır'],a:0,tip:'"20 kez tekrarla:" ve "İleri git" yeter. Döngünün gücü burada!'},
  {t:'robot',boss:true,q:'BÜYÜK MEYDAN OKUMA: Bu dev karenin üç köşesindeki mozaik parçalarını topla! Kenar uzun, program kısa kalsın.',map:['R...*','.....','.....','.....','*...*'],dir:1,max:5,loop:true}
 ]},
 {id:'u2l3',rev:2,title:'Döngüyle düşün',desc:'Döngünün içinde döngü.',
  gorev:{h:'Börek tepsileri',p:'Mahalle düğününde Kıvılcım börek dağıtacak. Kaç börek olduğunu bulmak için döngüleri çarpacağız!',son:'Börekler tamam. Döngülerin gücünü gördün!'},
  ex:[
  {t:'tahmin',once:'yzIcIce',sonra:'yzIcIce6',q:'Düğünde 2 tepsi var ve her tepside 3 börek. Toplam kaç börek?',opts:['5','6','8'],a:1,neden:'2 × 3 = 6. Dıştaki döngü tepsileri, içteki döngü börekleri sayar. İç içe döngüde sayılar çarpılır!',tip:'Her tepsi için 3 börek: 3 + 3 = 6.'},
  {t:'info',h:'Döngünün içinde döngü',p:'Bir döngünün içine başka bir döngü koyabiliriz.',adim:['Dıştaki döngü tepsileri sayar, içteki döngü börekleri.','<span>Toplam, iki sayının <b>çarpımıdır</b>: 2 × 3 = 6.</span>'],code:'2 kez tekrarla:\n    3 kez tekrarla:\n        Börek ye'},
  {t:'mc',q:'Toplam kaç alkış olur?',code:'2 kez tekrarla:\n    3 kez tekrarla:\n        Alkışla',opts:['6','5','3','2'],a:0,tip:'Her dış turda 3 alkış var: 2 × 3 = 6.'},
  {t:'type',q:'Kıvılcım toplam kaç alkış yapar?',code:'3 kez tekrarla:\n    4 kez tekrarla:\n        Alkışla',a:['12','on iki'],tip:'3 × 4 = 12 alkış.'},
  {t:'ayir',q:'Hangi programlar toplam kaç kez tekrar eder?',kutular:['4 kez','6 kez','9 kez'],ogeler:[['2 kez tekrarla: 2 kez tekrarla: Zıpla',0],['4 kez tekrarla: Zıpla',0],['2 kez tekrarla: 3 kez tekrarla: Zıpla',1],['6 kez tekrarla: Zıpla',1],['3 kez tekrarla: 3 kez tekrarla: Zıpla',2],['9 kez tekrarla: Zıpla',2]],tip:'İç içe döngülerde sayılar çarpılır: 2 × 2 = 4, 2 × 3 = 6, 3 × 3 = 9.'},
  {t:'order',q:'Merdiven çıkan robotun programını sırala.',lines:true,items:['4 kez tekrarla:','    İleri git','    Sola dön','    İleri git','    Sağa dön'],tip:'Önce döngünün başlığı gelir, komutlar altında ve içeriden başlar.'},
  {t:'mc',q:'Hangi program robota bir kare çizdirir?',mono:true,opts:['4 kez tekrarla:\n    İleri git\n    Sağa dön','2 kez tekrarla:\n    İleri git\n    Sağa dön','4 kez tekrarla:\n    İleri git'],a:0,tip:'Karenin 4 kenarı var. Her kenarda ileri gidip sağa döneriz.'},
  {t:'robot',q:'Kıvılcım\'ın üç komutluk bir turu var: ileri, ileri, sağa dön. Üç mozaik parçasını topla!',map:['R.*..','.....','*.*..','.....','.....'],dir:1,max:3,loop:true},
  {t:'type',q:'Robot toplam kaç adım ilerler?',code:'5 kez tekrarla:\n    İleri git\n    İleri git',a:['10','on'],tip:'Her turda 2 adım: 5 × 2 = 10.'},
  {t:'robot',boss:true,q:'BÜYÜK MEYDAN OKUMA: Kıvılcım meydanı bir tur dolaşsın! Dört adım ileri, sola dön. Üç tekrar yeter.',map:['..**.','*#.#.','.....','.....','...#R'],dir:0,max:5,loop:true}
 ]}
]},
{id:'u3',title:'Koşullar',desc:'Bilgisayara karar verdir.',deco:'cheer',
 guide:[{h:'Eğer',p:'Koşul doğru ya da yanlış olabilen bir sorudur. Doğruysa içindeki komut çalışır.',code:'Eğer ışık kırmızıysa:\n    Dur'},
        {h:'Değilse',p:'Koşul yanlışsa ne yapılacağını "Değilse" söyler. İki yoldan biri mutlaka seçilir.',code:'Eğer yağmur yağıyorsa:\n    Şemsiye al\nDeğilse:\n    Şapka tak'},
        {h:'Karşılaştırma',p:'> büyüktür, < küçüktür, == eşittir, != eşit değildir demektir. Sonuç ya doğrudur ya yanlış.'}],
 lessons:[
 {id:'u3l1',rev:2,title:'Eğer',desc:'Koşul doğruysa komut çalışır.',
  gorev:{h:'Çarşıda trafik ışığı',p:'Kıvılcım Antakya çarşısına yürüyor. Işıkta ne yapacağını bilmeli: kırmızıda dur, yeşilde geç. Ona koşulları öğretelim!',son:'Kıvılcım karşıdan güvenle geçti!'},
  ex:[
  {t:'tahmin',once:'yzTrafik',sonra:'yzTrafikDur',q:'Işık kırmızı. Programda "Eğer ışık kırmızıysa: Dur" yazıyor. Kıvılcım ne yapar?',opts:['Durur','Yürümeye devam eder'],a:0,neden:'Koşul doğru: ışık kırmızı! Koşul doğru olunca içindeki komut çalışır.',tip:'Koşul doğruysa içindeki komut çalışır.'},
  {t:'info',fig:'kosul',h:'Bilgisayar da karar verir',p:'<b>Koşul</b>, doğru ya da yanlış olabilen bir sorudur. <b>Eğer</b> ile başlar.',adim:['Sabah pencereden bakarsın: yağmur yağıyorsa şemsiyeni alırsın.','<span>Koşul <b>doğruysa</b> komut çalışır.</span>','<span>Koşul <b>yanlışsa</b> komut atlanır.</span>'],code:'Eğer ışık kırmızıysa:\n    Dur'},
  {t:'match',q:'Koşulu komutuyla eşleştir.',pairs:[['Işık kırmızıysa','Dur'],['Acıktıysan','Yemek ye'],['Kapı çalarsa','Kapıyı aç'],['Hava soğuksa','Mont giy']]},
  {t:'ayir',q:'Kural: "Eğer yağmur yağıyorsa: Şemsiye al". Hangi durumlarda şemsiye alırız?',kutular:['Şemsiye alırız','Almayız'],ogeler:[['Gökyüzü gri, yağmur yağıyor',0],['Güneş parlıyor',1],['Sağanak başladı',0],['Gökyüzü bulutsuz',1],['Çatıdan damlalar düşüyor',0],['Hava sıcak ve kuru',1]],tip:'Yağmur yağıyorsa koşul doğrudur. Yağmur yoksa komut çalışmaz.'},
  {t:'mc',q:'Telefonun şarjı %90. Şarja takar mıyız?',code:'Eğer şarj azsa:\n    Şarja tak',opts:['Hayır','Evet'],a:0,tip:'%90 az değildir. Koşul yanlış olduğu için şarja takmayız.'},
  {t:'info',h:'Koşulun içi',p:'Koşula bağlı komutlar <b>içeriden</b> başlar. Hizadan başlayan komut her zaman çalışır.',code:'Eğer acıktıysan:\n    Elma ye\nSu iç'},
  {t:'type',q:'Işık yeşil. Bu programda kaç komut çalışır?',code:'Eğer ışık kırmızıysa:\n    Dur\nYürü\nSelam ver',a:['2','iki'],tip:'"Dur" koşula bağlı ve koşul yanlış, atlanır. "Yürü" ve "Selam ver" içeriden başlamıyor, her zaman çalışır: 2 komut.'},
  {t:'fill',q:'Boşluğu doldur.',code:'___ ışık yeşilse:\n    Karşıya geç',opts:['Eğer','Tekrarla','Değilse'],a:0,tip:'Koşul "Eğer" ile başlar. "Tekrarla" döngü içindir.'},
  {t:'ayir',boss:true,q:'BÜYÜK MEYDAN OKUMA: Hava soğuk değil, yağmur yağıyor, ışık yeşil. Hangi komutlar çalışır?',kutular:['Çalışır','Çalışmaz'],ogeler:[['Eğer hava soğuksa: Mont giy',1],['Eğer yağmur yağıyorsa: Şemsiye al',0],['Eğer ışık yeşilse: Karşıya geç',0],['Eğer ışık kırmızıysa: Dur',1],['Her zaman: Gülümse (içeriden başlamıyor)',0]],tip:'Yalnızca koşulu doğru olanlar çalışır. Girintisiz komut her zaman çalışır.'}
 ]},
 {id:'u3l2',rev:2,title:'Değilse',desc:'Koşul yanlışsa başka bir yol.',
  gorev:{h:'Akşam olunca sokak lambası',p:'Anka\'nın sokağındaki lamba karanlıkta yanmalı, aydınlıkta sönmeli. İki yol var: Eğer ve Değilse. Kıvılcım ikisini de bilecek!',son:'Sokak lambası kendi kendine yanıp sönüyor!'},
  ex:[
  {t:'tahmin',once:'kosul2',q:'Hava yağmurlu değil. Programda "Eğer yağmur yağıyorsa: Şemsiye al, Değilse: Şapka tak" yazıyor. Anka ne yapar?',opts:['Şapka takar','Şemsiye alır'],a:0,neden:'Koşul yanlış: yağmur yok. O zaman "Değilse" yolu çalışır.',tip:'Koşul yanlışsa "Değilse" kısmı çalışır.'},
  {t:'info',h:'Yol ikiye ayrılır',p:'Koşul yanlışsa ne yapılacağını <b>Değilse</b> söyler.',adim:['Koşul doğruysa bir yoldan gidilir.','Koşul yanlışsa ötekinden gidilir.','<span>İki yoldan <b>biri mutlaka</b> çalışır, ikisi birden asla.</span>'],code:'Eğer yağmur yağıyorsa:\n    Şemsiye al\nDeğilse:\n    Şapka tak'},
  {t:'mc',q:'Sayı 7. Ekrana ne yazılır?',code:'Eğer sayı 10\'dan büyükse:\n    "Büyük" yaz\nDeğilse:\n    "Küçük" yaz',opts:['Küçük','Büyük','Hiçbir şey'],a:0,tip:'7, 10\'dan büyük değil. Koşul yanlış, "Değilse" kısmı çalışır.'},
  {t:'ayir',q:'Program: Eğer sayı 10\'dan büyükse "Büyük", Değilse "Küçük" yazar. Hangi sayıda hangisi çalışır?',kutular:['Eğer kısmı','Değilse kısmı'],ogeler:[['Sayı 15',0],['Sayı 3',1],['Sayı 11',0],['Sayı 10',1],['Sayı 0',1],['Sayı 100',0]],tip:'10, 10\'dan büyük değil, eşit! Bu yüzden "Değilse" çalışır.'},
  {t:'type',q:'Sayı 15 olursa ekrana ne yazılır? (Tek kelime yaz.)',code:'Eğer sayı 10\'dan büyükse:\n    "Büyük" yaz\nDeğilse:\n    "Küçük" yaz',a:['büyük'],tip:'15, 10\'dan büyük. Koşul doğru, "Büyük" yazılır.'},
  {t:'order',q:'Programı sırala: Hava soğuksa mont giy, değilse tişört giy.',lines:true,items:['Eğer hava soğuksa:','    Mont giy','Değilse:','    Tişört giy'],tip:'Önce koşul ve altında yapılacak iş. Sonra "Değilse" ve altındaki iş.'},
  {t:'fill',q:'Işık yeşilse geç, değilse bekle.',code:'Eğer ışık yeşilse:\n    Karşıya geç\n___:\n    Bekle',opts:['Değilse','Eğer','Tekrarla'],a:0,tip:'Koşul yanlış olunca çalışacak kısmı "Değilse" başlatır.'},
  {t:'line',q:'Program soğuk değilken de mont giydiriyor. Hangi satır hatalı?',lines:['Eğer hava soğuksa:','    Mont giy','Değilse:','    Mont giy'],a:[3],tip:'Hava soğuk değilse mont yerine tişört giymeli. Son satırdaki komut yanlış.'},
  {t:'order',q:'Bahçeyi sulayan programı sırala.',lines:true,items:['Sürekli tekrarla:','    Eğer toprak kuruysa:','        Suyu aç','    Değilse:','        Suyu kapat'],tip:'En dışta sürekli tekrar, içinde koşul, onun altında iki yol.'},
  {t:'kaydir',boss:true,q:'BÜYÜK MEYDAN OKUMA: Sokak lambası hava kararınca yansın, aydınlıkta sönsün (Değilse)! Işık eşiğini ayarla.',sahne:'isik',bas:5,hedef:[20,50],tip:'Eşik çok düşükse lamba iyice kararana kadar yanmaz. Çok yüksekse gündüz yanar. Arası güzel!'}
 ]},
 {id:'u3l3',rev:2,title:'Karşılaştır',desc:'Büyük mü, küçük mü, eşit mi?',
  gorev:{h:'Kıvılcım kendi kararını veriyor',p:'Kıvılcım sayıları karşılaştırmayı öğrenecek: büyük mü, küçük mü, eşit mi? Sonunda sıcak havada fanını kendi açacak!',son:'Kıvılcım fanını doğru sıcaklıkta açıyor. Artık kendi kararını veriyor!'},
  ex:[
  {t:'tahmin',once:'yzKarsilastir',sonra:'yzKarsilastirSon',q:'Bilgisayara "5 > 5 doğru mu?" diye sorduk. Ne cevap verir?',opts:['Doğru','Yanlış'],a:1,neden:'5, 5\'ten büyük değil, eşit. Büyük ya da eşit demek için >= yazılır.',tip:'Büyüktür işareti eşit sayılar için yanlış verir.'},
  {t:'info',h:'Karşılaştırma işaretleri',p:'Bilgisayar iki sayıyı karşılaştırır. Sonuç ya <b>doğru</b> ya <b>yanlış</b> olur.',adim:['<span><code>&gt;</code> büyüktür, <code>&lt;</code> küçüktür.</span>','<span><code>==</code> eşit mi? (iki tane eşittir!)</span>','<span><code>!=</code> eşit değil, <code>&gt;=</code> büyük ya da eşit.</span>'],code:'8 > 3    # doğru\n4 == 4   # doğru\n4 != 4   # yanlış'},
  {t:'ayir',q:'Hangileri doğru, hangileri yanlış?',kutular:['Doğru','Yanlış'],ogeler:[['8 > 3',0],['2 > 6',1],['4 == 4',0],['4 != 4',1],['5 >= 5',0],['3 < 1',1],['7 != 2',0],['9 < 9',1]],tip:'Her birini kendi aklından kontrol et. 4 != 4 yanlış çünkü 4, 4\'e eşit.'},
  {t:'match',q:'İşareti anlamıyla eşleştir.',mono:true,pairs:[['>','büyüktür'],['<','küçüktür'],['==','eşittir'],['!=','eşit değildir']]},
  {t:'mc',q:'Ela 9 yaşında. Ekrana ne yazılır?',code:'Eğer yaş >= 10:\n    "Büyük çocuk" yaz\nDeğilse:\n    "Küçük çocuk" yaz',opts:['Küçük çocuk','Büyük çocuk'],a:0,tip:'9 ne 10\'dan büyük ne de 10\'a eşit. Koşul yanlış.'},
  {t:'type',q:'Sayı 10. Ekrana ne yazılır? (Evet ya da Hayır)',code:'Eğer sayı >= 10:\n    "Evet" yaz\nDeğilse:\n    "Hayır" yaz',a:['evet'],tip:'10 >= 10 doğru, çünkü 10 eşittir 10. "Evet" yazılır.'},
  {t:'line',q:'Ali 12 yaşında ama program "Küçük çocuk" yazıyor. Hangi satır hatalı?',lines:['yaş = 12','Eğer yaş < 10:','    "Büyük çocuk" yaz','Değilse:','    "Küçük çocuk" yaz'],a:[1],tip:'Büyük çocuk yazılması için koşul yaş >= 10 olmalı. 12 < 10 yanlış olduğu için program yanlış yola gidiyor.'},
  {t:'fill',q:'Puan 50\'den büyükse kazanalım.',code:'Eğer puan ___ 50:\n    "Kazandın" yaz',opts:['>','<','=='],a:0,tip:'"Büyükse" için > kullanılır.'},
  {t:'kaydir',boss:true,q:'BÜYÜK MEYDAN OKUMA: Kural: "Eğer sıcaklık >= eşik: Fanı aç". Fan, oda 28 °C ya da daha sıcak olunca açılsın. Eşiği ayarla!',sahne:'termostat',bas:40,hedef:[28,28],tip:'>= "büyük ya da eşit" demektir. Eşik 28 olunca oda tam 28 °C\'ye ulaştığında da fan açılır.'}
 ]}
]},
{id:'u4',title:'Değişkenler',desc:'Bilgiyi kutularda sakla.',deco:'happy',
 guide:[{h:'Değişken bir kutudur',p:'Değişken, üzerinde adı yazan bir kutuya benzer. İçine bilgi koyarız.',code:'puan = 5'},
        {h:'= işareti',p:'Burada = "kutuya koy" demektir, matematikteki eşittir değildir.',code:'puan = 5\npuan = puan + 2\n# puan artık 7'},
        {h:'Sayaç',p:'Her turda bir artan değişkene sayaç denir. Döngülerle birlikte çok kullanılır.'}],
 lessons:[
 {id:'u4l1',rev:2,title:'Bilgi kutusu',desc:'Değişken, adı olan bir kutudur.',
  gorev:{h:'Mozaik sandıkları',p:'Kıvılcım topladığı mozaik parçalarını adlı sandıklara koyacak. Her sandığın bir adı, içinde bir değeri var. Bunlara değişken diyoruz!',son:'Sandıklar yerli yerinde. Kıvılcım hiçbir şeyi karıştırmıyor!'},
  ex:[
  {t:'tahmin',once:'yzKutuAc',sonra:'yzKutuBes',q:'Kıvılcım "puan = 5" komutunu çalıştırıyor. puan kutusunda ne olur?',opts:['5 olur','"puan" yazısı olur'],a:0,neden:'Kutunun adı puan, içine 5 konur. = işareti "kutuya koy" demektir.',tip:'Soldaki kutunun adı, sağdaki içine konan değerdir.'},
  {t:'info',fig:'kutu',h:'Adı olan kutular',p:'<b>Değişken</b>, üzerinde adı yazan bir kutuya benzer.',adim:['<span><code>puan = 5</code> yazınca "puan" adlı kutuya 5 koyarız.</span>','Bu kutunun içine ne konursa, kutu onu hatırlar.','Her kutunun bir adı ve bir değeri vardır.']},
  {t:'ayir',q:'Kodlar: yaş = 10, can = 3, renk = "mavi". Hangisi kutunun adı, hangisi içindeki değer?',kutular:['Kutunun adı','İçindeki değer'],ogeler:[['yaş',0],['10',1],['can',0],['3',1],['renk',0],['"mavi"',1]],tip:'Eşittirin solundaki kutunun adı, sağındaki içine konan değerdir.'},
  {t:'info',h:'Yazı da konur',p:'Kutuya yazı da koyabiliriz. Yazıyı <b>tırnak</b> içine alırız. Tırnak "bu bir yazı" demektir.',code:'isim = "Ela"'},
  {t:'match',q:'Eşleri bul',mono:true,pairs:[['yaş = 10','yaş kutusunda 10'],['can = 3','can kutusunda 3'],['renk = "mavi"','renk kutusunda mavi']]},
  {t:'mc',q:'isim kutusunda ne var?',code:'isim = "Ela"',opts:['Ela','isim','Hiçbir şey'],a:0,tip:'Kutunun adı isim, içindeki yazı Ela.'},
  {t:'fill',q:'elma kutusuna 4 koy.',code:'elma ___ 4',opts:['=','+','?'],a:0,tip:'Kutuya bir şey koymak için = kullanırız.'},
  {t:'order',q:'Kutu kodunu kur: puan kutusuna 10 koy.',items:['puan','=','10'],extra:['+','"'],mono:true,tip:'Önce kutunun adı, sonra =, en sonda içine konan değer.'},
  {t:'ayir',boss:true,q:'BÜYÜK MEYDAN OKUMA: Sayıları sayı kutusuna, yazıları yazı kutusuna koy! (Tırnaklara dikkat!)',kutular:['Sayı kutusu','Yazı kutusu'],ogeler:[['42',0],['"Anka"',1],['7',0],['"mavi"',1],['100',0],['"Merhaba"',1],['"5"',1]],tip:'Tırnak içindeki her şey yazıdır. "5" bir sayı değil, tırnaklı yazıdır.'}
 ]},
 {id:'u4l2',rev:2,title:'Kutuyu değiştir',desc:'Yeni değer eskisinin yerine geçer.',
  gorev:{h:'Künefe stoğu',p:'Antakya\'da künefe tezgâhı kurduk! Kıvılcım kaç künefe kaldığını bir değişkenle sayacak. Şaşmaması lazım!',son:'Kıvılcım stoğu şaşmadan tuttu. Künefeler yetti!'},
  ex:[
  {t:'tahmin',once:'yzKutuTopla',sonra:'yzKutuYedi',q:'puan kutusunda 5 var. Kıvılcım "puan = puan + 2" komutunu çalıştırıyor. Kutuda ne olur?',opts:['7','2','52'],a:0,neden:'Önce kutudaki 5\'e 2 eklenir: 7. Sonra yeni değer kutuya konur, eskisinin yerine geçer.',tip:'Kumbarandaki 5 liraya 2 lira eklemek gibi: 7 lira olur.'},
  {t:'info',fig:'kutu2',h:'Yeni değer, eskisinin yerine',p:'Kutudaki değeri değiştirebiliriz. Yeni değer eskisinin yerini alır.',adim:['<span><code>puan = puan + 2</code> şöyle okunur: "puandaki sayıya 2 ekle, sonucu yine puana koy."</span>','<span><code>+</code> toplar, <code>-</code> çıkarır, <code>*</code> çarpar.</span>'],code:'puan = 5\npuan = puan + 2\n# puan artık 7'},
  {t:'type',q:'Sonunda x kaç?',code:'x = 4\nx = 9',a:['9'],tip:'Yeni değer eskisinin yerine geçer: x artık 9.'},
  {t:'type',q:'puan kaç oldu?',code:'puan = 5\npuan = puan + 3',a:['8'],tip:'Kutudaki 5\'e 3 eklenir: 8.'},
  {t:'ayir',q:'Bu komutlar canı artırır mı, azaltır mı, aynı mı bırakır?',kutular:['Artar','Azalır','Aynı kalır'],ogeler:[['can = can + 1',0],['can = can - 1',1],['can = can * 1',2],['can = can + 5',0],['can = can - 2',1],['can = can + 0',2]],tip:'+ sayıyı artırır, - azaltır. 1 ile çarpmak ya da 0 eklemek sayıyı değiştirmez.'},
  {t:'mc',q:'a kaç oldu?',code:'a = 2\na = a * 3',opts:['6','5','2','23'],a:0,tip:'* çarpı demektir: 2 × 3 = 6.'},
  {t:'line',q:'Elif\'in 3 elması var, 1 elma daha alıyor. Hangi satır yanlış?',lines:['elma = 3','elma = elma - 1','Ekrana elma yaz'],a:[1],tip:'Elma aldıysa sayı artmalı: elma = elma + 1'},
  {t:'order',q:'Künefe stoğunu tutan programı sırala.',lines:true,items:['künefe = 10','künefe = künefe - 4','Ekrana künefe yaz'],tip:'Önce kutu hazırlanır, sonra değeri değişir, en sonda ekrana yazılır.'},
  {t:'type',q:'Anka\'nın 10 künefesi var, 4\'ünü yedi. Kaç künefe kaldı?',code:'künefe = 10\nkünefe = künefe - 4',a:['6','altı'],tip:'10 − 4 = 6.'},
  {t:'ayir',boss:true,q:'BÜYÜK MEYDAN OKUMA: Programları sonunda x kaç olduğuna göre ayır!',kutular:['x = 6','x = 8','x = 10'],ogeler:[['x = 3, sonra x = x + 3',0],['x = 9, sonra x = x - 3',0],['x = 2, sonra x = x * 4',1],['x = 12, sonra x = x - 4',1],['x = 10',2],['x = 5, sonra x = x * 2',2]],tip:'Her birini hesapla: 3+3=6, 9-3=6, 2×4=8, 12-4=8, 10, 5×2=10.'}
 ]},
 {id:'u4l3',rev:2,title:'Sayaç',desc:'Her turda bir artan değişken.',
  gorev:{h:'Kıvılcım sayıyor',p:'Kıvılcım mozaik merdivenindeki basamakları sayacak. Her basamakta sayaç bir artacak. Döngü ve değişken el ele!',son:'Sayaç doğru saydı. Kıvılcım hiç şaşmadı!'},
  ex:[
  {t:'tahmin',once:'yzSayac0',sonra:'yzSayac3',q:'Kıvılcım sayaç = 0 yazdı, sonra 3 kez "sayaç = sayaç + 1" çalıştırdı. Sayaç kaç olur?',opts:['1','3','0'],a:1,neden:'Her turda sayaç bir artar: 0, 1, 2, 3. Üç tur, sayaç 3!',tip:'Her turda bir artıyor. Üç turda üç artar.'},
  {t:'info',h:'Döngü ve değişken',p:'Her turda bir artan değişkene <b>sayaç</b> denir.',adim:['Maçtaki skor tabelası gibi: her golde bir artar.','<span>Sayaç hep <b>0\'dan</b> başlar, çünkü henüz hiçbir şey saymadık.</span>'],code:'sayaç = 0\n3 kez tekrarla:\n    sayaç = sayaç + 1\n# sayaç artık 3'},
  {t:'mc',q:'Sayaç neden 0\'dan başlar?',opts:['Henüz hiçbir şey saymadık','Sıfır uğurludur','Bilgisayar sıfırı sever'],a:0,tip:'Saymaya başlamadan önce elimizde hiçbir şey yoktur.'},
  {t:'type',q:'Sonunda sayaç kaç?',code:'sayaç = 0\n5 kez tekrarla:\n    sayaç = sayaç + 1',a:['5','beş'],tip:'Her turda 1 artar. 5 tur sonra 5 olur.'},
  {t:'robot',q:'Kıvılcım 4 basamak çıkacak; sayaç 4\'e kadar sayacak. Tek komut yeter: İleri git. Kaç kez tekrarlanmalı?',map:['*....','.....','.....','.....','R....'],dir:0,max:1,loop:true},
  {t:'type',q:'Sonunda toplam kaç?',code:'toplam = 0\n4 kez tekrarla:\n    toplam = toplam + 2',a:['8','sekiz'],tip:'Her turda 2 eklenir: 2, 4, 6, 8.'},
  {t:'ayir',q:'Sayaç 0\'dan başlıyor. Sonunda kaç olur?',kutular:['5','10','15'],ogeler:[['5 kez tekrarla: sayaç + 1',0],['1 kez tekrarla: sayaç + 5',0],['5 kez tekrarla: sayaç + 2',1],['10 kez tekrarla: sayaç + 1',1],['5 kez tekrarla: sayaç + 3',2],['3 kez tekrarla: sayaç + 5',2]],tip:'Tekrar sayısı × her turda eklenen = sonuç. Mesela 5 × 3 = 15.'},
  {t:'mc',q:'Sonunda yıldız kaç?',code:'yıldız = 10\n3 kez tekrarla:\n    yıldız = yıldız - 1',opts:['7','13','10','3'],a:0,tip:'Her turda 1 azalır: 9, 8, 7.'},
  {t:'order',q:'Sayaç programını sırala.',lines:true,items:['sayaç = 0','3 kez tekrarla:','    sayaç = sayaç + 1'],tip:'Önce kutu 0 ile hazırlanır. Sonra döngü gelir, artırma satırı döngünün içindedir.'},
  {t:'robot',boss:true,q:'BÜYÜK MEYDAN OKUMA: Kıvılcım 4 basamaklı merdiveni sola doğru çıkacak. Dört komutluk turu seç, sayaç 4\'e ulaşınca tepede mozaik var!',map:['*#...','..#..','...#.','....#','....R'],dir:3,max:4,loop:true}
 ]}
]},
{id:'u5',title:'İlk Python kodum',desc:'Gerçek bir programlama dili yaz.',deco:'cheer',
 guide:[{h:'Python',p:'Python gerçek bir programlama dilidir. Dünyada milyonlarca kişi kullanır.'},
        {h:'print ile yazdır',p:'Ekrana yazı yazdırmak için print kullanılır. Yazılar tırnak içine yazılır.',code:'print("Merhaba!")'},
        {h:'Girinti önemli',p:'for ve if satırları iki noktayla (:) biter. İçlerindeki satırlar 4 boşluk içeriden başlar.',code:'for i in range(3):\n    print("Hey!")'}],
 lessons:[
 {id:'u5l1',rev:2,title:'print ile yazdır',desc:'Python\'la ilk kod.',
  gorev:{h:'Kıvılcım konuşuyor',p:'Kıvılcım artık Python biliyor ama sesi yok! print komutuyla ekrana yazdırarak ona ses verelim.',son:'Kıvılcım Hatay\'a merhaba dedi!'},
  ex:[
  {t:'tahmin',once:'yzPy1',sonra:'yzPy1S',q:'Bu kodu çalıştırınca ekranda ne görünür?',opts:['Merhaba Hatay!','print("Merhaba Hatay!")','Hiçbir şey'],a:0,neden:'print, tırnak içindeki yazıyı ekrana basar. Tırnaklar görünmez; yazının başını ve sonunu gösterir.',tip:'print ekrana yazdırır. Tırnak içindeki yazı olduğu gibi çıkar.'},
  {t:'info',fig:'py',h:'Python\'a hoş geldin',p:'<b>Python</b> gerçek bir programlama dilidir. Ekrana yazdırmak için <code>print</code> kullanılır.',adim:['<span>Yazdırılacak yazı <b>tırnak</b> içinde olur.</span>','Yazı parantezin içine konur.','Türkçe komutlarımız Python\'da İngilizce yazılır.'],code:'print("Merhaba Hatay!")'},
  {t:'mc',q:'Ekranda ne görünür?',code:'print("Bilim")',opts:['Bilim','print','"Bilim"','Hiçbir şey'],a:0,tip:'Tırnaklar ekrana yazılmaz, yalnızca yazının nerede başlayıp bittiğini gösterir.'},
  {t:'line',q:'Hangi satırda hata var?',lines:['print("Merhaba")','print("Nasılsın?)','print("Görüşürüz")'],a:[1],tip:'Tırnak açılmış ama kapanmamış. Doğrusu: print("Nasılsın?")'},
  {t:'ayir',q:'Hangi kodlar Python\'da çalışır, hangileri hata verir?',kutular:['Çalışır','Hata verir'],ogeler:[['print("Selam")',0],['print(5 + 2)',0],['print("Kıvılcım")',0],['yaz("Selam")',1],['print("Ali)',1],['print "Merhaba"',1]],tip:'Python\'da komutun adı print. Tırnak açılırsa kapanmalı, parantez de kapanmalı.'},
  {t:'fill',q:'Ekrana Kıvılcım yazdır.',code:'print(___)',opts:['"Kıvılcım"','Kıvılcım','(Kıvılcım)'],a:0,tip:'Yazı her zaman tırnak içinde olmalı.'},
  {t:'order',q:'Ekrana Merhaba yazan kodu kur.',items:['print','(','"Merhaba"',')'],extra:['yaz'],mono:true,tip:'Önce print, sonra parantez içinde tırnaklı yazı. Python\'da "yaz" diye bir komut yok.'},
  {t:'info',h:'Tırnak yoksa hesap',p:'Tırnak yoksa Python yazıyı değil, işlemin sonucunu yazar.',code:'print(3 + 4)   # 7 yazar'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'print(3 + 4)',a:['7','yedi'],tip:'Tırnak olmadığı için Python toplar: 3 + 4 = 7.'},
  {t:'ayir',boss:true,q:'BÜYÜK MEYDAN OKUMA: Her print ne yapar? Kodları ayır!',kutular:['Sonucu hesaplar','Yazıyı olduğu gibi basar','Hata verir'],ogeler:[['print(3 + 4)',0],['print(10 - 4)',0],['print("3 + 4")',1],['print("Merhaba")',1],['print("Selam)',2],['print("Anka"',2]],tip:'Tırnaksız işlem hesaplanır. Tırnaklı yazı olduğu gibi basılır. Tırnak ya da parantez eksikse hata verir.'}
 ]},
 {id:'u5l2',rev:2,title:'Python\'da değişken',desc:'Kutuları Python\'la kur.',
  gorev:{h:'Kıvılcım\'ın kimlik kartı',p:'Kıvılcım kendini tanıtacak: adı, yaşı, canı... Hepsini değişkenlerde saklayıp print ile söyleyecek.',son:'Kıvılcım kendini Python\'la tanıttı!'},
  ex:[
  {t:'tahmin',once:'yzPyIsim',sonra:'yzPyIsimS',q:'Kıvılcım isim kutusuna "Ali" koydu, sonra print("isim") yazdı. Ekranda ne görünür?',opts:['isim','Ali'],a:0,neden:'Tırnak içindeki yazı olduğu gibi basılır. Python kutuya bakmaz. Kutunun içini görmek için print(isim) yazmalıydık.',tip:'Tırnak varsa kutuya bakılmaz, yazı basılır.'},
  {t:'info',h:'Python\'da kutular',p:'Değişkenler Python\'da da aynı yazılır. Kutuyu yazdırırken tırnak kullanmayız.',adim:['<span>Tırnak yoksa Python kutunun <b>içine</b> bakar.</span>','Tırnak varsa yazıyı olduğu gibi basar.'],code:'can = 3\nprint(can)   # 3 yazar'},
  {t:'mc',q:'Ekranda ne görünür?',code:'isim = "Ali"\nprint(isim)',opts:['Ali','isim','"isim"'],a:0,tip:'Tırnak yok, Python isim kutusunun içine bakar: Ali.'},
  {t:'info',h:'Yan yana yazdır',p:'<code>print</code> içine virgülle ayırarak birden çok şey yazabiliriz. Python hepsini yan yana basar.',code:'isim = "Ali"\nprint("Merhaba", isim)   # Merhaba Ali'},
  {t:'ayir',q:'isim = "Ela" ve yas = 10. Hangi print kutunun içini, hangisi yazıyı basar?',kutular:['Kutunun içini basar','Tırnaktaki yazıyı basar'],ogeler:[['print(isim)',0],['print("isim")',1],['print(yas)',0],['print("yas")',1],['print("Ela")',1]],tip:'Tırnaksız ad kutuya bakar. Tırnaklı yazı olduğu gibi basılır.'},
  {t:'type',q:'Ekranda hangi sayı görünür?',code:'x = 5\ny = 3\nprint(x + y)',a:['8'],tip:'5 + 3 = 8.'},
  {t:'fill',q:'Ekranda 15 yazsın.',code:'puan = 10\npuan = puan ___ 5\nprint(puan)',opts:['+','-','*'],a:0,tip:'10 + 5 = 15.'},
  {t:'mc',q:'Ekranda ne görünür?',code:'isim = "Ela"\nprint("Selam", isim)',opts:['Selam Ela','Selam isim','Ela Selam'],a:0,tip:'Önce tırnaklı yazı, sonra kutunun içindeki değer: Selam Ela.'},
  {t:'order',q:'Kıvılcım\'ın canını azaltıp yazdıran programı sırala.',lines:true,items:['can = 3','can = can - 1','print(can)'],tip:'Önce kutu, sonra değişiklik, en sonda yazdırma.'},
  {t:'ayir',boss:true,q:'BÜYÜK MEYDAN OKUMA: isim = "Ela" ve yas = 10 iken her print ekrana ne yazar?',kutular:['Ela','10','Ela 10'],ogeler:[['print(isim)',0],['print("Ela")',0],['print(yas)',1],['print(5 + 5)',1],['print(isim, yas)',2],['print("Ela", 10)',2]],tip:'Virgülle ayrılan şeyler yan yana basılır: Ela 10.'}
 ]},
 {id:'u5l3',rev:2,title:'for döngüsü',desc:'Python\'da tekrar: for ve range.',
  gorev:{h:'for ile yıldız avı',p:'Robota "kez tekrarla" demiştik. Python\'da bunu <b>for</b> yazar! Kıvılcım\'ı for döngüsüyle yıldızlara gönderelim.',son:'for döngüsü Kıvılcım\'ı yıldızlara taşıdı!'},
  ex:[
  {t:'tahmin',once:'yzPyFor',sonra:'yzPyForS',q:'Bu kod çalışınca "Hey!" ekranda kaç kez görünür?',opts:['1','3','0'],a:1,neden:'range(3) döngüyü 3 kez döndürür. Her turda içeriden başlayan print çalışır: 3 kez Hey!',tip:'range içindeki sayı tur sayısıdır.'},
  {t:'info',h:'Python\'da döngü',p:'Python\'da döngü <b>for</b> ile yazılır. <code>range(3)</code> "3 kez" demektir.',adim:['<span>for satırı iki nokta <code>:</code> ile biter.</span>','<span>Döngünün içindeki satırlar <b>4 boşluk</b> içeriden başlar.</span>','Yalnızca içeriden başlayan satırlar tekrarlanır.'],code:'for i in range(3):\n    print("Hey!")'},
  {t:'type',q:'Kıvılcım kaç kez yazılır?',code:'for i in range(4):\n    print("Kıvılcım")',a:['4','dört'],tip:'range(4) döngüyü 4 kez döndürür.'},
  {t:'fill',q:'Zıpla 5 kez yazılsın.',code:'for i in range(___):\n    print("Zıpla")',opts:['5','4','6'],a:0,tip:'range içindeki sayı tur sayısını belirler.'},
  {t:'ayir',q:'Bunlar kaç kez tekrar eder? Python ve Türkçe yazılışları aynı kutuya koy.',kutular:['2 kez','3 kez','5 kez'],ogeler:[['for i in range(2):',0],['2 kez tekrarla:',0],['for i in range(3):',1],['3 kez tekrarla:',1],['for i in range(5):',2],['5 kez tekrarla:',2]],tip:'range içindeki sayı, "kez tekrarla" öncesindeki sayıyla aynı işi yapar.'},
  {t:'info',h:'i nedir?',p:'Döngüdeki <code>i</code> her turun numarasını tutar. Python saymaya <b>0</b>\'dan başlar.',code:'for i in range(3):\n    print(i)\n# 0\n# 1\n# 2'},
  {t:'mc',q:'Ekranda hangi sayılar görünür?',code:'for i in range(3):\n    print(i)',opts:['0 1 2','1 2 3','3','0 1 2 3'],a:0,tip:'Sayma 0\'dan başlar: 0, 1, 2. Yine 3 tur eder.'},
  {t:'mc',q:'Ekranda en son hangi sayı görünür?',code:'for i in range(5):\n    print(i)',opts:['4','5','6','0'],a:0,tip:'0, 1, 2, 3, 4: en sonuncusu 4.'},
  {t:'line',q:'Hangi satırın girintisi eksik?',lines:['for i in range(3):','print("Merhaba")'],a:[1],tip:'Döngünün içindeki satır 4 boşluk içeriden başlamalı.'},
  {t:'robot',boss:true,q:'BÜYÜK MEYDAN OKUMA: Python kodu "for i in range(?)" ve içinde robot komutları. Tekrar sayısını seç, iki mozaik parçasını topla!',map:['R....','..*..','....*','.....','.....'],dir:1,max:5,loop:true}
 ]},
 {id:'u5l4',rev:2,title:'if ile karar',desc:'Python\'da if ve else.',
  gorev:{h:'Kıvılcım kapıda karar veriyor',p:'Kıvılcım bir kapıya geldi. Puanı yetiyorsa içeri girecek. if ve else ile kararını Python\'da yazalım!',son:'Kıvılcım if ve else ile doğru kararlar verdi!'},
  ex:[
  {t:'tahmin',once:'yzPyIf',sonra:'yzPyIfS',q:'Bu kod çalışınca ekranda ne yazar?',opts:['Geçtin!','Tekrar dene'],a:1,neden:'30 > 50 yanlış. Koşul yanlış olduğu için else kısmı çalışır.',tip:'Koşul yanlışsa else çalışır.'},
  {t:'info',h:'Python\'da eğer',p:'Python\'da "eğer" <code>if</code>, "değilse" <code>else</code> ile yazılır.',adim:['<span>if ve else satırları iki nokta <code>:</code> ile biter.</span>','İçlerindeki satırlar içeriden başlar.','<span>Eşitliği sorarken <code>==</code> kullanırız.</span>'],code:'puan = 70\nif puan > 50:\n    print("Geçtin!")\nelse:\n    print("Tekrar dene")'},
  {t:'match',q:'Python kelimelerini eşleştir',pairs:[['if','eğer'],['else','değilse'],['for','tekrarla'],['print','yazdır']],monoL:true},
  {t:'line',q:'Hangi satırda hata var?',lines:['hava = "yağmurlu"','if hava == "yağmurlu"','    print("Şemsiye al")'],a:[1],tip:'if satırı iki noktayla (:) bitmeli.'},
  {t:'ayir',q:'Hangi satırlar doğru yazılmış, hangilerinde hata var?',kutular:['Doğru yazılmış','Hata var'],ogeler:[['if puan == 10:',0],['if puan = 10:',1],['if puan == 10',1],['else:',0],['else',1],['for i in range(3):',0],['for i in range(3)',1]],tip:'Karşılaştırmada == kullanılır ve if, else, for satırları iki nokta ile biter.'},
  {t:'order',q:'Programı sırala: sayı 0\'dan büyükse Büyük yazsın.',lines:true,items:['sayi = 5','if sayi > 0:','    print("Büyük")'],tip:'Önce kutu, sonra if satırı, en son içeriden başlayan print.'},
  {t:'fill',q:'Sayı 10\'dan küçükse "Küçük" yazsın.',code:'if sayi ___ 10:\n    print("Küçük")',opts:['<','>','=='],a:0,tip:'"Küçükse" için < kullanılır.'},
  {t:'type',q:'Ekranda ne görünür?',code:'a = 4\nif a == 4:\n    print("Evet")\nelse:\n    print("Hayır")',a:['evet'],tip:'a, 4\'e eşit. Koşul doğru, "Evet" yazılır.'},
  {t:'mc',q:'else kısmı ne zaman çalışır?',opts:['if\'in koşulu yanlış olduğunda','if\'in koşulu doğru olduğunda','Her zaman'],a:0,tip:'else yalnızca if koşulu yanlış olunca çalışır.'},
  {t:'ayir',boss:true,q:'BÜYÜK MEYDAN OKUMA: Kod "if puan > 50: print("Geçtin!") else: print("Tekrar dene")". Hangi puanda hangisi yazılır?',kutular:['Geçtin!','Tekrar dene'],ogeler:[['puan = 80',0],['puan = 51',0],['puan = 50',1],['puan = 10',1],['puan = 100',0],['puan = 0',1]],tip:'50, 50\'den büyük değil, eşit! Bu yüzden else çalışır. 51 ve üstü Geçtin! yazdırır.'}
 ]}
]}
];
/* ALL_LESSONS, EXBYID ve UNIT_BADGE, alan ünitelerinden sonra js/egitim.js dosyasında oluşturulur. */

/* Günün bulmacaları (kısa çözüm uzunluğu + 3 blok sınırı) */
const DAILY=[
 {q:'Duvarın ucundan dolaşıp yıldıza ulaş.',map:['R....','####.','*....','.....','.....'],dir:1,max:15},
 {q:'İki yıldızı da topla. Duvarlara dikkat!',map:['*...R','.###.','.....','.###.','*....'],dir:3,max:12},
 {q:'Duvarın iki yanındaki yıldızları topla.',map:['.....','.*#*.','..#..','..R..','.....'],dir:0,max:14},
 {q:'Dört yöndeki yıldızları topla.',map:['..*..','.#.#.','R...*','.#.#.','..*..'],dir:1,max:18},
 {q:'Yukarı tırman ve iki yıldızı topla.',map:['....*','...#.','..*..','.#...','R....'],dir:0,max:13},
 {q:'Labirentten çık ve iki yıldızı topla.',map:['*#...','..#.R','.#...','..#.#','*....'],dir:3,max:17},
 {q:'Sütunların arasından geçerek yıldıza ulaş.',map:['R....','.#.#.','.....','.#.#.','....*'],dir:1,max:12},
 {q:'Duvarların uçlarındaki iki yıldızı topla.',map:['....*','.###.','R....','.###.','....*'],dir:1,max:16}
];
/* Sözlük */
const GLOSS=[
 {u:0,t:'Algoritma',d:'Bir işi yapmak için sırayla izlenen adımlar.',c:'1. Ekmeği al\n2. Peynir koy\n3. Ye'},
 {u:0,t:'Komut',d:'Bilgisayara verilen tek bir emir. "İleri git" bir komuttur.',c:'İleri git'},
 {u:0,t:'Program',d:'Bilgisayarın anlayacağı şekilde yazılmış algoritma.'},
 {u:0,t:'Hata (bug)',d:'Programdaki yanlış. İngilizcede böcek anlamına gelen bug denir.'},
 {u:0,t:'Hata ayıklama',d:'Programdaki hatayı bulup düzeltmek.'},
 {u:1,t:'Döngü',d:'Aynı komutları tekrar tekrar çalıştırmak.',c:'4 kez tekrarla:\n    İleri git'},
 {u:1,t:'Tekrar sayısı',d:'Döngünün kaç kez döneceği.'},
 {u:1,t:'İç içe döngü',d:'Döngünün içine konan başka bir döngü. 2 tepsi, her tepside 3 börek: 2 × 3 = 6 börek.',c:'2 kez tekrarla:\n    3 kez tekrarla:\n        Börek ye'},
 {u:2,t:'Koşul',d:'Doğru mu yanlış mı diye bakılan bir soru. Doğruysa içindeki komut çalışır.',c:'Eğer ışık kırmızıysa:\n    Dur'},
 {u:2,t:'Değilse',d:'Koşul yanlış olduğunda çalışan kısım.'},
 {u:2,t:'Karşılaştırma',d:'İki değeri büyüklük ya da eşitlik bakımından kıyaslamak.',c:'8 > 3   # doğru\n4 == 5  # yanlış'},
 {u:3,t:'Değişken',d:'Adı olan ve içinde bilgi saklanan bir kutu.',c:'puan = 5'},
 {u:3,t:'Sayaç',d:'Her turda bir artan değişken. Kaç kez olduğunu sayar.',c:'sayaç = sayaç + 1'},
 {u:4,t:'Python',d:'Dünyada çok kullanılan gerçek bir programlama dili.'},
 {u:4,t:'print',d:'Python\'da ekrana yazı yazdıran komut.',c:'print("Merhaba")'},
 {u:4,t:'for',d:'Python\'da döngü kurmak için kullanılır.',c:'for i in range(3):\n    print("Hey")'},
 {u:4,t:'if / else',d:'Python\'da "eğer" ve "değilse".',c:'if puan > 50:\n    print("Geçtin")\nelse:\n    print("Tekrar dene")'},
 {u:4,t:'Girinti',d:'Satır başındaki boşluk. Python\'da hangi satırın döngünün ya da koşulun içinde olduğunu gösterir.'}
];


/* Çizim atölyesi görevleri (kalemli robot) */
const ANG=[30,45,60,72,90,120,144];
const PENC=['#A3461F','#4B5A3A','#D9822B','#2F2E24','#8E2B22','#2F6FB0'];
const CHAL=[
 {id:'kare',name:'Kare',hint:'4 eşit kenar, her köşede 90° dön.',sx:100,sy:200,prog:[{t:'rep',n:4,kids:[{t:'f',n:100},{t:'r',n:90}]}]},
 {id:'ucgen',name:'Üçgen',hint:'3 eşit kenar. 360 ÷ 3 = 120° dön.',sx:90,sy:220,prog:[{t:'rep',n:3,kids:[{t:'f',n:120},{t:'r',n:120}]}]},
 {id:'altigen',name:'Altıgen',hint:'6 kenar. 360 ÷ 6 = 60° dön.',sx:110,sy:210,prog:[{t:'rep',n:6,kids:[{t:'f',n:60},{t:'r',n:60}]}]},
 {id:'merdiven',name:'Merdiven',hint:'Yukarı, sağa, yukarı, sağa... 4 basamak.',sx:60,sy:250,prog:[{t:'rep',n:4,kids:[{t:'f',n:30},{t:'r',n:90},{t:'f',n:30},{t:'l',n:90}]}]},
 {id:'yildiz',name:'Yıldız',hint:'5 kenar, her köşede 144° dön.',sx:135,sy:200,prog:[{t:'rep',n:5,kids:[{t:'f',n:150},{t:'r',n:144}]}]},
 {id:'serbest',name:'Serbest çizim',hint:'İstediğini çiz! Kontrol yok.',sx:150,sy:150,free:true}
];

/* Mağaza */
const SHOP=[
 {id:'kalp',name:'Kalpleri doldur',desc:'Bütün kalplerin dolar.',price:50},
 {id:'koruyucu',name:'Seri koruyucu',desc:'Bir gün ders yapmazsan serin bozulmaz. En fazla 2 tane alabilirsin.',price:80},
 /* Anka'nın mutfağı: yuvada Anka'yı besler. t: tokluk, j: mutluluk */
 {id:'misir',name:'Mısır taneleri',desc:'Küçük ama doyurucu bir atıştırmalık.',price:5,food:{t:15,j:3}},
 {id:'elma',name:'Elma dilimi',desc:'Taze ve çıtır.',price:8,food:{t:20,j:6}},
 {id:'nar',name:'Hatay narı',desc:'Antakya\'nın kıpkırmızı narı. Anka bayılır!',price:12,food:{t:25,j:12}},
 {id:'kunefe',name:'Künefe',desc:'Hatay\'ın meşhur tatlısı. Anka için en büyük ödül.',price:20,food:{t:35,j:25}},
 /* Anka'nın dolabı: yuvada giydirilir */
 {id:'zeytin',name:'Zeytin tacı',desc:'Antakya\'nın zeytin dalları.',price:40,cos:1,slot:'head'},
 {id:'papyon',name:'Kırmızı papyon',desc:'Ödül töreni için şık bir papyon.',price:50,cos:1,slot:'neck'},
 {id:'gozluk',name:'Bilge gözlüğü',desc:'Anka daha bilge görünsün.',price:60,cos:1,slot:'face'},
 {id:'gunes',name:'Güneş gözlüğü',desc:'Hatay güneşine hazır.',price:70,cos:1,slot:'face'},
 {id:'atki',name:'Takım atkısı',desc:'Antioch Rising renklerinde sıcacık bir atkı.',price:80,cos:1,slot:'neck'},
 {id:'baret',name:'Mühendis bareti',desc:'Robot takımına hazır!',price:100,cos:1,slot:'head'},
 {id:'kep',name:'Mezuniyet kepi',desc:'Bütün dersleri bitirenlere yakışır.',price:120,cos:1,slot:'head'},
 {id:'tac',name:'Kıvılcım tacı',desc:'Kodlamanın kralı.',price:150,cos:1,slot:'head'}
];
const SLOTS={head:'Baş',face:'Yüz',neck:'Boyun'};

/* Günlük görev havuzu */
const QPOOL=[
 {id:'les2',name:'2 ders bitir',n:2,f:'lessons',gems:15,icon:'book'},
 {id:'combo5',name:'5 soruyu arka arkaya doğru bil',n:5,f:'combo',gems:15,icon:'bolt'},
 {id:'perf1',name:'Bir dersi hiç hata yapmadan bitir',n:1,f:'perfect',gems:20,icon:'target2'},
 {id:'robot3',name:'Robotu 3 kez yıldıza ulaştır',n:3,f:'robot',gems:15,icon:'robot'},
 {id:'lab2',name:'Laboratuvarda 2 görev bitir',n:2,f:'lab',gems:20,icon:'flask'},
 {id:'les3',name:'3 ders bitir',n:3,f:'lessons',gems:20,icon:'book'}
];

/* Yazılım ünitelerinin görselleri (FIG js/gorsel.js içinde tanımlı) */
Object.assign(FIG,{
 dongu:`<svg viewBox="0 0 360 150"><rect x="130" y="62" width="100" height="40" rx="12" fill="${GK.ember}"/>${gt(180,88,'Zıpla',{s:16,c:GK.cream})}<path class="gflow" d="M230 82 C310 82 310 24 180 24 C50 24 50 82 130 82" fill="none" stroke="${GK.ink}" stroke-width="4" stroke-dasharray="6 5"/><circle cx="180" cy="24" r="17" fill="${GK.terra}"/>${gt(180,30,'3x',{s:16,c:GK.cream})}${gt(180,132,'3 kez tekrarla: aynı komut yine yine yine',{s:12,c:GK.terra})}</svg>`,
 kosul:`<svg viewBox="0 0 360 160"><polygon points="180,8 270,52 180,96 90,52" fill="${GK.gold}" stroke="${GK.ink}" stroke-width="2.5"/>${gt(180,48,'Yağmur',{s:12})}${gt(180,63,'yağıyor mu?',{s:12})}<path d="M100 74 L62 108" stroke="${GK.ink}" stroke-width="3"/><path d="M260 74 L298 108" stroke="${GK.ink}" stroke-width="3" stroke-dasharray="5 4"/>${gt(42,92,'EVET',{s:11,c:GK.olive})}${gt(320,92,'HAYIR',{s:11,c:GK.garnet})}<rect x="8" y="110" width="120" height="36" rx="10" fill="${GK.olive}"/>${gt(68,133,'Şemsiye al',{s:13,c:GK.cream})}<rect x="232" y="110" width="120" height="36" rx="10" fill="${GK.line}"/>${gt(292,133,'Hiçbir şey yapma',{s:11})}</svg>`,
 kosul2:`<svg viewBox="0 0 360 160"><polygon points="180,8 270,52 180,96 90,52" fill="${GK.gold}" stroke="${GK.ink}" stroke-width="2.5"/>${gt(180,48,'Yağmur',{s:12})}${gt(180,63,'yağıyor mu?',{s:12})}<path d="M100 74 L62 108" stroke="${GK.ink}" stroke-width="3"/><path d="M260 74 L298 108" stroke="${GK.ink}" stroke-width="3"/>${gt(42,92,'EVET',{s:11,c:GK.olive})}${gt(314,92,'DEĞİLSE',{s:11,c:GK.garnet})}<rect x="8" y="110" width="120" height="36" rx="10" fill="${GK.olive}"/>${gt(68,133,'Şemsiye al',{s:13,c:GK.cream})}<rect x="232" y="110" width="120" height="36" rx="10" fill="${GK.terra}"/>${gt(292,133,'Şapka tak',{s:13,c:GK.cream})}</svg>`,
 kutu:`<svg viewBox="0 0 360 150">${[['puan','5',GK.terra,10],['isim','Ela',GK.olive,130],['can','3',GK.ember,250]].map(([a,v,c,x])=>`<rect x="${x}" y="40" width="100" height="70" rx="8" fill="${GK.sand}" stroke="${GK.ink}" stroke-width="2.5"/><rect x="${x+20}" y="28" width="60" height="22" rx="6" fill="${c}"/>${gt(x+50,44,a,{s:13,c:GK.cream})}${gt(x+50,92,v,{s:28})}`).join('')}${gt(180,134,'Her kutunun bir adı ve içinde bir değer var',{s:12,c:'#6B604A'})}</svg>`,
 kutu2:`<svg viewBox="0 0 360 150">${[['5',10],['7',250]].map(([v,x])=>`<rect x="${x}" y="40" width="100" height="70" rx="8" fill="${GK.sand}" stroke="${GK.ink}" stroke-width="2.5"/><rect x="${x+20}" y="28" width="60" height="22" rx="6" fill="${GK.terra}"/>${gt(x+50,44,'puan',{s:13,c:GK.cream})}${gt(x+50,92,v,{s:28})}`).join('')}<path class="gflow" d="M120 75 H240" stroke="${GK.ink}" stroke-width="4" stroke-dasharray="6 5"/>${gt(180,64,'+ 2',{s:18,c:GK.terra})}${gt(60,134,'Önce',{s:12})}${gt(290,134,'Sonra: eskisinin yerine',{s:11})}</svg>`,
 py:`<svg viewBox="0 0 360 150"><rect x="10" y="30" width="160" height="70" rx="10" fill="${GK.ink}"/>${gt(90,60,'print("Merhaba")',{s:13,c:GK.gold})}${gt(90,82,'Python kodu',{s:11,c:GK.cream,w:600})}<path class="gflow" d="M178 65 H206" stroke="${GK.ink}" stroke-width="4" stroke-dasharray="4 3"/><rect x="214" y="22" width="136" height="86" rx="8" fill="${GK.steel}" stroke="${GK.steelD}" stroke-width="2"/><rect x="222" y="30" width="120" height="70" rx="4" fill="${GK.cream}"/>${gt(282,72,'Merhaba',{s:16,c:GK.terra})}${gt(282,130,'Ekranda görünen',{s:11,w:700})}${gt(90,130,'Sen yazarsın',{s:11,w:700})}</svg>`
});

/* Yazılım derslerinin ek görselleri (tahmin / bilgi kartları için) */
const yzBot=(x,y,k,o)=>{o=o||{};const eye=(cx)=>o.off?`<path d="M${cx-5} -12 H${cx+5}" stroke="${GK.ink}" stroke-width="3" stroke-linecap="round"/>`:`<circle cx="${cx}" cy="-12" r="6" fill="${GK.gold}" stroke="${GK.ink}" stroke-width="1.5"/>`;
 return `<g transform="translate(${x} ${y}) scale(${k||1})"><path d="M0 -30 V-40" stroke="${GK.ink}" stroke-width="3"/><circle cx="0" cy="-42" r="4" fill="${o.alarm?GK.red:GK.ember}"/><rect x="-24" y="-30" width="48" height="42" rx="11" fill="${GK.olive}" stroke="${GK.ink}" stroke-width="3"/>${eye(-10)}${eye(10)}<path d="${o.sad?'M-9 5 q9 -6 18 0':'M-9 1 q9 7 18 0'}" fill="none" stroke="${GK.cream}" stroke-width="3" stroke-linecap="round"/><rect x="-18" y="12" width="36" height="12" rx="5" fill="${GK.steelD}" stroke="${GK.ink}" stroke-width="2"/></g>`};
const yzStar=(cx,cy,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;d+=(i?'L':'M')+(cx+Math.cos(a)*rr).toFixed(1)+' '+(cy+Math.sin(a)*rr).toFixed(1)}return `<path d="${d}Z" fill="${GK.yellow}" stroke="${GK.ink}" stroke-width="1.5" stroke-linejoin="round"/>`};
/* 5x5 oyun tahtası: Kıvılcım, yıldız, adım izleri + sağda ikonlu program paneli. Açıklama yazısı yok: olay görselden okunur.
   o.path: yürüdüğü kareler (başlangıç dahil), o.end:[x,y] bitiş, o.edir: bitişte baktığı yön, o.sad: üzgün, o.win: kutlama,
   o.ghost: olması gereken (eksik) yol [[x,y],...] zeytin kesikli ok, o.prog: program satırları, o.ok: satırlar çalıştı (tik) */
const yzIco=(t,x,y)=>{const st=`fill="none" stroke="${GK.ember}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"`;
 const d=/tekrar/i.test(t)?'M5 -3 A6 6 0 1 0 6 2 M6 -7 V-2 H1':/sola/i.test(t)?'M4 7 V1 A5 5 0 0 0 -1 -4 H-6 M-3 -7 L-6 -4 L-3 -1':/sağa/i.test(t)?'M-4 7 V1 A5 5 0 0 1 1 -4 H6 M3 -7 L6 -4 L3 -1':'M0 7 V-6 M-5 -1 L0 -6 L5 -1';
 return `<path transform="translate(${x} ${y})" d="${d}" ${st}/>`};
const yzMap=(map,dir,o)=>{o=o||{};const c=34,ox=10,oy=10,n=map.length,gh=oy+n*c,cc=(p)=>[ox+p[0]*c+c/2,oy+p[1]*c+c/2];
 let s=`<svg viewBox="0 0 360 ${gh+10}"><rect x="2" y="2" width="${n*c+16}" height="${n*c+16}" rx="14" fill="${GK.olive}"/><rect x="${ox-2}" y="${oy-2}" width="${n*c+4}" height="${n*c+4}" rx="6" fill="${GK.rust}"/>`;
 let st=null,R=null;
 map.forEach((row,y)=>[...row].forEach((ch,x)=>{const X=ox+x*c,Y=oy+y*c;
  s+=`<rect x="${X+1}" y="${Y+1}" width="${c-2}" height="${c-2}" rx="4" fill="${ch==='#'?GK.rust:(x+y)%2?GK.sand:GK.cream}"/>`;
  if(ch==='*')st=[x,y];if(ch==='R')R=[x,y]}));
 const got=st&&o.end&&o.end[0]===st[0]&&o.end[1]===st[1];
 if(st){const [X,Y]=cc(st);s+=`<circle class="gglow" cx="${X}" cy="${Y}" r="15" fill="${GK.yellow}" opacity=".35"/>`+yzStar(X,Y,12)}
 if(o.ghost){const g=o.ghost.map(cc),P=g[g.length-2],L0=g[g.length-1],ang=Math.atan2(L0[1]-P[1],L0[0]-P[0]),L=[L0[0]-Math.cos(ang)*14,L0[1]-Math.sin(ang)*14];g[g.length-1]=L;
  s+=`<polyline points="${g.map(q=>q.join(',')).join(' ')}" fill="none" stroke="${GK.oliveL}" stroke-width="4" stroke-dasharray="3 6" stroke-linecap="round" stroke-linejoin="round"/>`;
  s+=`<path transform="translate(${L[0]-Math.cos(ang)*3} ${L[1]-Math.sin(ang)*3}) rotate(${ang*180/Math.PI})" d="M-7 -7 L3 0 L-7 7" fill="none" stroke="${GK.oliveL}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`}
 if(o.path){const P=o.path.map(cc);
  s+=`<polyline class="gflow" points="${P.map(q=>q.join(',')).join(' ')}" fill="none" stroke="${GK.terra}" stroke-width="4" stroke-dasharray="7 5" stroke-linecap="round" stroke-linejoin="round"/>`;
  for(let i=1;i<P.length;i++){if(P[i][0]===P[i-1][0]&&P[i][1]===P[i-1][1])continue;const mx=(P[i][0]+P[i-1][0])/2,my=(P[i][1]+P[i-1][1])/2;
   s+=`<circle cx="${mx}" cy="${my}" r="8" fill="${GK.terra}" stroke="${GK.cream}" stroke-width="1.5"/>`+gt(mx,my+3.6,String(i),{s:10,c:GK.cream})}}
 const bot=(p,d,k,o2)=>{const [X,Y]=cc(p),v=[[0,-1],[1,0],[0,1],[-1,0]][d%4];
  return `<path transform="translate(${X+v[0]*14} ${Y+v[1]*14}) rotate(${d*90})" d="M-5 2 L0 -4 L5 2Z" fill="${GK.ember}" stroke="${GK.ink}" stroke-width="1.2" stroke-linejoin="round"/>`+yzBot(X,Y+2,k,o2)};
 if(R&&o.end)s+=`<circle cx="${cc(R)[0]}" cy="${cc(R)[1]}" r="11" fill="none" stroke="${GK.olive}" stroke-width="2" stroke-dasharray="3 3" opacity=".7"/>`;
 s+=bot(o.end||R,o.end?(o.edir!=null?o.edir:dir):dir,.4,{sad:o.sad});
 if(o.win||got){const [X,Y]=cc(o.end);s+=[[-17,-14,6],[17,-16,7],[19,10,5],[-18,9,5]].map(([dx,dy,r],i)=>`<path class="gglow" style="animation-delay:${i*.3}s" d="M${X+dx} ${Y+dy-r}L${X+dx+r*.3} ${Y+dy-r*.3}L${X+dx+r} ${Y+dy}L${X+dx+r*.3} ${Y+dy+r*.3}L${X+dx} ${Y+dy+r}L${X+dx-r*.3} ${Y+dy+r*.3}L${X+dx-r} ${Y+dy}L${X+dx-r*.3} ${Y+dy-r*.3}Z" fill="${GK.yellow}"/>`).join('')}
 if(o.prog){const lh=24,ph=30+o.prog.length*lh,px=200,pw=156,py=Math.max(2,Math.round((gh+10-ph)/2));
  s+=`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="12" fill="${GK.ink}"/>`+['#E2553A','#EBC27A','#7C8F5A'].map((f,i)=>`<circle cx="${px+14+i*12}" cy="${py+13}" r="4" fill="${f}"/>`).join('');
  let ind=false;o.prog.forEach((l,i)=>{const y=py+30+i*lh+lh/2,sub=/^\s/.test(l),t=l.trim(),x=px+(sub?30:12);
   if(/tekrar/i.test(t))ind=true;
   s+=gt(px+pw-10,y+4,String(i+1),{s:9,c:'#8C8577',a:'end',w:700});
   if(sub)s+=`<path d="M${px+20} ${y-lh/2+2} V${y+lh/2-2}" stroke="${GK.ember}" stroke-width="2" opacity=".5"/>`;
   s+=yzIco(t,x+7,y)+gt(x+20,y+5,t.replace(/:$/,'').replace(/ /g,'&#160;'),{s:14,c:'#F4EAD6',a:'start',w:600});
   if(o.ok)s+=`<path d="M${px+pw-30} ${y} l3 3 l6 -7" fill="none" stroke="${GK.oliveL}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`})}
 return s+'</svg>'};
/* Python kodu ve ekran çizimi: soldaki kod, sağdaki ekran */
const yzEkran=(kod,cikti,alt)=>{const h=Math.max(70,22+kod.length*20),fs=kod.some(l=>l.length>21)?10.5:12;
 let s=`<svg viewBox="0 0 360 150"><rect x="8" y="10" width="172" height="${h}" rx="10" fill="${GK.ink}"/>`+kod.map((l,i)=>gt(18,32+i*20,l.replace(/ /g,'&#160;'),{s:fs,c:GK.gold,a:'start',w:700})).join('');
 s+=`<path class="gflow" d="M186 ${10+h/2} H206" stroke="${GK.ink}" stroke-width="4" stroke-dasharray="4 3"/><rect x="212" y="10" width="140" height="${Math.max(h,96)}" rx="8" fill="${GK.steel}" stroke="${GK.steelD}" stroke-width="2"/><rect x="220" y="18" width="124" height="${Math.max(h,96)-16}" rx="4" fill="${GK.cream}"/>`;
 s+=cikti.map((l,i)=>l==='?'?gt(282,18+(Math.max(h,96)-16)/2+14,'?',{s:38,c:GK.terra}):gt(282,38+i*22,l,{s:cikti.some(q=>q.length>12)?12:15,c:GK.terra})).join('');
 if(alt)s+=gt(282,Math.min(Math.max(h,96)+28,146),alt,{s:11,c:'#6B604A',w:700});
 return s+'</svg>'};
const yzKutu=(ad,v,x,y,c)=>`<rect x="${x}" y="${y+12}" width="100" height="70" rx="8" fill="${GK.sand}" stroke="${GK.ink}" stroke-width="2.5"/><rect x="${x+20}" y="${y}" width="60" height="22" rx="6" fill="${c||GK.terra}"/>${gt(x+50,y+16,ad,{s:13,c:GK.cream})}${gt(x+50,y+64,v,{s:v==='?'?34:28,c:v==='?'?GK.terra:GK.ink})}`;
/* robot ve duvar sahnesi (mesafe) */
const yzSahne=(rx,wx,o)=>{o=o||{};const g=118;let s=`<svg viewBox="0 0 360 150"><rect x="0" y="${g}" width="360" height="6" fill="${GK.line}"/>`;
 s+=`<rect x="${wx}" y="40" width="22" height="${g-40}" fill="${GK.rust}" stroke="${GK.ink}" stroke-width="2.5"/>`+[56,72,88,104].map(y=>`<path d="M${wx} ${y} h22" stroke="${GK.ink}" stroke-width="1.5"/>`).join('');
 s+=yzBot(rx,g-12,1,{sad:o.bump,alarm:o.alarm});
 if(o.waves)s+=[0,1,2].map(i=>`<path d="M${rx+34+i*10} ${g-48} q${6} 18 0 36" fill="none" stroke="${GK.blue}" stroke-width="3" stroke-linecap="round" opacity="${1-i*.25}"/>`).join('');
 if(o.dim)s+=`<path d="M${rx+28} 142 H${wx-2} M${rx+28} 137 v10 M${wx-2} 137 v10" stroke="${GK.ink}" stroke-width="2" fill="none"/>`+gt((rx+28+wx)/2,135,o.dim,{s:13,c:GK.terra});
 if(o.say)s+=gt(180,18,o.say,{s:13,c:o.sayC||GK.terra});
 if(o.bump)s+=`<g transform="translate(${wx-6} 70)"><path d="M0 -14 L4 -4 L14 -2 L6 5 L8 15 L0 9 L-8 15 L-6 5 L-14 -2 L-4 -4Z" fill="${GK.yellow}" stroke="${GK.ink}" stroke-width="2"/></g>`;
 return s+'</svg>'};
Object.assign(FIG,{
 yzRobot:`<svg viewBox="0 0 360 150">${yzBot(180,92,1.4)}<circle cx="262" cy="44" r="26" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="2.5"/>${gt(262,56,'?',{s:34,c:GK.terra})}<circle cx="236" cy="72" r="5" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="2"/>${gt(180,146,'Kıvılcım',{s:12})}</svg>`,
 yzRobotZzz:`<svg viewBox="0 0 360 150">${yzBot(180,92,1.4,{off:true})}${gt(236,56,'Z',{s:30,c:GK.blue})}${gt(256,38,'z',{s:24,c:GK.blue})}${gt(272,22,'z',{s:18,c:GK.blue})}${gt(180,146,'Komut yok: Kıvılcım kıpırdamıyor',{s:12,c:GK.terra})}</svg>`,
 yzDuvar:yzSahne(70,260,{dim:'?',say:'İleri git'}),
 yzDuvarCarp:yzSahne(222,260,{bump:true,alarm:true,say:'Pat! Robot duvarı görmez'}),
 yzHata1:yzMap(['.....','.....','R....','..*..','.....'],1,{prog:['İleri git','İleri git','İleri git']}),
 yzHata2:yzMap(['.....','.....','R....','..*..','.....'],1,{path:[[0,2],[1,2],[2,2],[3,2]],end:[3,2],sad:true,ghost:[[2,2],[2,3]],ok:true,prog:['İleri git','İleri git','İleri git']}),
 yzSatir:`<svg viewBox="0 0 360 150">${[0,1,2,3,4].map(i=>`<rect x="40" y="${8+i*20}" width="110" height="17" rx="5" fill="${GK.ember}"/>${gt(95,21+i*20,'Zıpla',{s:11,c:GK.cream})}`).join('')}${gt(95,124,'...',{s:18})}${gt(95,144,'(100 satır?)',{s:11,c:GK.terra})}${yzBot(270,98,1.2)}${gt(270,144,'100 kez zıplayacak!',{s:11})}</svg>`,
 yzMerdiven:yzMap(['.....','.....','.....','.....','R....'],1,{prog:['3 kez tekrarla:','    İleri git','    Sola dön','    İleri git','    Sağa dön']}),
 yzMerdivenSon:yzMap(['.....','.....','.....','.....','R....'],1,{path:[[0,4],[1,4],[1,3],[2,3],[2,2],[3,2],[3,1]],end:[3,1],prog:['3 kez tekrarla:','    İleri git','    Sola dön','    İleri git','    Sağa dön'],win:true,ok:true}),
 yzIcIce:`<svg viewBox="0 0 360 150">${[40,200].map(x=>`<rect x="${x}" y="40" width="120" height="70" rx="14" fill="${GK.steel}" stroke="${GK.steelD}" stroke-width="3"/>${[0,1,2].map(i=>`<circle cx="${x+30+i*30}" cy="75" r="11" fill="${GK.gold}" stroke="${GK.ember}" stroke-width="3"/>`).join('')}`).join('')}${gt(100,30,'1. tepsi',{s:12})}${gt(260,30,'2. tepsi',{s:12})}${gt(180,132,'Toplam kaç börek?',{s:15,c:GK.terra})}</svg>`,
 yzIcIce6:`<svg viewBox="0 0 360 150">${[40,200].map((x,k)=>`<rect x="${x}" y="40" width="120" height="70" rx="14" fill="${GK.steel}" stroke="${GK.steelD}" stroke-width="3"/>${[0,1,2].map(i=>`<circle cx="${x+30+i*30}" cy="75" r="11" fill="${GK.gold}" stroke="${GK.ember}" stroke-width="3"/>${gt(x+30+i*30,80,String(k*3+i+1),{s:12})}`).join('')}`).join('')}${gt(100,30,'3 börek',{s:12})}${gt(260,30,'3 börek',{s:12})}${gt(180,132,'2 × 3 = 6 börek',{s:16,c:GK.olive})}</svg>`,
 yzTrafik:`<svg viewBox="0 0 360 150"><rect x="262" y="10" width="46" height="112" rx="12" fill="${GK.ink}"/><circle cx="285" cy="36" r="13" fill="${GK.red}"/><circle cx="285" cy="66" r="13" fill="#5A5A50"/><circle cx="285" cy="96" r="13" fill="#5A5A50"/><rect x="282" y="120" width="6" height="24" fill="${GK.ink}"/><rect x="0" y="130" width="360" height="6" fill="${GK.line}"/>${yzBot(90,118,1)}<path class="gflow" d="M130 90 H190" stroke="${GK.ink}" stroke-width="4" stroke-dasharray="6 5"/>${gt(140,30,'Eğer ışık kırmızıysa: Dur',{s:12,c:GK.terra})}${gt(140,52,'Işık kırmızı. Kıvılcım ne yapar?',{s:12})}</svg>`,
 yzTrafikDur:`<svg viewBox="0 0 360 150"><rect x="262" y="10" width="46" height="112" rx="12" fill="${GK.ink}"/><circle cx="285" cy="36" r="13" fill="${GK.red}"/><circle cx="285" cy="66" r="13" fill="#5A5A50"/><circle cx="285" cy="96" r="13" fill="#5A5A50"/><rect x="282" y="120" width="6" height="24" fill="${GK.ink}"/><rect x="0" y="130" width="360" height="6" fill="${GK.line}"/>${yzBot(200,118,1)}<rect x="132" y="44" width="40" height="44" rx="8" fill="${GK.red}"/>${gt(152,72,'DUR',{s:13,c:GK.cream})}${gt(170,26,'Koşul doğru: komut çalıştı!',{s:12,c:GK.olive})}</svg>`,
 yzKarsilastir:`<svg viewBox="0 0 360 150"><rect x="40" y="30" width="80" height="70" rx="12" fill="${GK.terra}"/>${gt(80,78,'5',{s:40,c:GK.cream})}<rect x="240" y="30" width="80" height="70" rx="12" fill="${GK.olive}"/>${gt(280,78,'5',{s:40,c:GK.cream})}<circle cx="180" cy="65" r="26" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="2.5"/>${gt(180,76,'&gt;',{s:30})}${gt(180,22,'5 &gt; 5 doğru mu?',{s:14,c:GK.terra})}${gt(180,132,'Sence ne olur?',{s:12})}</svg>`,
 yzKarsilastirSon:`<svg viewBox="0 0 360 150"><rect x="40" y="30" width="80" height="70" rx="12" fill="${GK.terra}"/>${gt(80,78,'5',{s:40,c:GK.cream})}<rect x="240" y="30" width="80" height="70" rx="12" fill="${GK.olive}"/>${gt(280,78,'5',{s:40,c:GK.cream})}<circle cx="180" cy="65" r="26" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="2.5"/>${gt(180,76,'=',{s:32})}${gt(180,22,'İkisi EŞİT',{s:14,c:GK.olive})}${gt(180,128,'5 &gt; 5 yanlış',{s:12,c:GK.garnet})}${gt(180,144,'5 &gt;= 5 doğru',{s:12,c:GK.olive})}</svg>`,
 yzKutuAc:`<svg viewBox="0 0 360 150">${yzKutu('puan','?',130,24)}${gt(180,140,'puan = 5 yazarsak kutuda ne olur?',{s:12,c:GK.terra})}</svg>`,
 yzKutuBes:`<svg viewBox="0 0 360 150">${yzKutu('puan','5',130,24)}${gt(180,140,'puan kutusuna 5 konur',{s:12,c:GK.olive})}</svg>`,
 yzKutuTopla:`<svg viewBox="0 0 360 150">${yzKutu('puan','5',20,24)}${yzKutu('puan','?',240,24,GK.ember)}<path class="gflow" d="M126 70 H236" stroke="${GK.ink}" stroke-width="4" stroke-dasharray="6 5"/>${gt(180,60,'puan + 2',{s:15,c:GK.terra})}${gt(70,130,'Önce',{s:12})}${gt(290,130,'Sonra: puan = puan + 2',{s:11,c:GK.terra})}</svg>`,
 yzKutuYedi:`<svg viewBox="0 0 360 150">${yzKutu('puan','5',20,24)}${yzKutu('puan','7',240,24,GK.olive)}<path class="gflow" d="M126 70 H236" stroke="${GK.ink}" stroke-width="4" stroke-dasharray="6 5"/>${gt(180,60,'+ 2',{s:18,c:GK.terra})}${gt(70,130,'Önce: 5',{s:12})}${gt(290,130,'Sonra: 7 (5 + 2)',{s:12,c:GK.olive})}</svg>`,
 yzSayac0:`<svg viewBox="0 0 360 150">${[0,1,2].map(i=>`<circle cx="${40+i*50}" cy="60" r="20" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="2.5" stroke-dasharray="5 4"/>${gt(40+i*50,66,String(i+1),{s:16,c:GK.line})}`).join('')}${gt(90,110,'3 tur',{s:12})}${yzKutu('sayaç','?',230,16,GK.olive)}${gt(180,142,'sayaç = 0 ... her turda +1',{s:12,c:GK.terra})}</svg>`,
 yzSayac3:`<svg viewBox="0 0 360 150">${[0,1,2].map(i=>`<circle cx="${40+i*50}" cy="60" r="20" fill="${GK.ember}" stroke="${GK.ink}" stroke-width="2.5"/>${gt(40+i*50,66,String(i+1),{s:16,c:GK.cream})}`).join('')}${gt(90,110,'3 tur bitti',{s:12})}${yzKutu('sayaç','3',230,16,GK.olive)}${gt(180,142,'0 + 1 + 1 + 1 = 3',{s:13,c:GK.olive})}</svg>`,
 yzHesap:`<svg viewBox="0 0 360 150"><rect x="120" y="8" width="120" height="136" rx="14" fill="${GK.ink}"/><rect x="130" y="18" width="100" height="32" rx="6" fill="${GK.cream}"/>${gt(222,41,'?',{s:22,c:GK.terra,a:'end'})}${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${132+c*32}" y="${60+r*26}" width="26" height="20" rx="5" fill="${GK.steel}"/>`).join('')).join('')}${gt(60,60,'2 + 3',{s:20})}${gt(60,86,'= tuşu',{s:12,c:GK.terra})}${gt(300,60,'Aynısını',{s:12})}${gt(300,78,'10 kez',{s:12})}${gt(300,96,'yaparsak?',{s:12})}</svg>`,
 yzHesap5:`<svg viewBox="0 0 360 150"><rect x="120" y="8" width="120" height="136" rx="14" fill="${GK.ink}"/><rect x="130" y="18" width="100" height="32" rx="6" fill="${GK.cream}"/>${gt(222,41,'5',{s:22,c:GK.olive,a:'end'})}${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${132+c*32}" y="${60+r*26}" width="26" height="20" rx="5" fill="${GK.steel}"/>`).join('')).join('')}${gt(60,60,'2 + 3',{s:20})}${gt(300,60,'Hep',{s:14,c:GK.olive})}${gt(300,80,'5 çıkar!',{s:14,c:GK.olive})}${gt(300,100,'Aynı girdi,',{s:11})}${gt(300,114,'aynı çıktı',{s:11})}</svg>`,
 yzPy1:yzEkran(['print("Merhaba Hatay!")'],['?']),
 yzPy1S:yzEkran(['print("Merhaba Hatay!")'],['Merhaba Hatay!']),
 yzPyIsim:yzEkran(['isim = "Ali"','print("isim")'],['?']),
 yzPyIsimS:yzEkran(['isim = "Ali"','print("isim")'],['isim'],'Tırnak: yazıyı basar'),
 yzPyFor:yzEkran(['for i in range(3):','    print("Hey!")'],['?']),
 yzPyForS:yzEkran(['for i in range(3):','    print("Hey!")'],['Hey!','Hey!','Hey!'],'3 tur = 3 kez'),
 yzPyIf:yzEkran(['puan = 30','if puan &gt; 50:','    print("Geçtin!")','else:','    print("Tekrar dene")'],['?']),
 yzPyIfS:yzEkran(['puan = 30','if puan &gt; 50:','    print("Geçtin!")','else:','    print("Tekrar dene")'],['Tekrar dene'],'30 &gt; 50 yanlış: else'),
 yzMesafe:yzSahne(60,290,{waves:true,dim:'50 cm',say:'Eğer mesafe &lt; 20: Dur'}),
 yzMesafeSon:yzSahne(170,290,{waves:true,dim:'20 cm',say:'20 cm: şimdi koşul doğru, durur'})
});
