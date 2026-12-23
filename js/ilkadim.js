/* #BilimKıvılcımı · İlk Adım üniteleri: hiçbir şey bilmeyen, okumayı yeni öğrenen çocuk için sıfırıncı basamak.
   Terim, birim, formül ve hesap YOK. Çocuk önce oynar, sonra kelimesini duyar.
   Türler js/ilkadim-motor.js, sahneler js/ilkadim-sahne.js, resimler js/ilkadim-resim.js içindedir.
   ilk:true → bu ünitede kalp gitmez, yönerge sesli okunur. Alanda ilerlemiş çocuk geri çekilmez (learn.js: curLesson). */
'use strict';
const ILK_MEK={id:'mi0',field:'mekanik',icon:'gear',ord:5.05,ilk:true,title:'İlk Adım: Oyuncaklar',desc:'Dokun, it, çek, çevir!',badge:'Oyuncak Kaşifi',
 guide:[{h:'Oyna ve gör',p:'Bu ünitede okuman gerekmez. Dokun, dene, ne olduğuna bak.'},{h:'Neler var?',p:'İtme, çekme, yuvarlanma, tahterevalli ve dişliler.'}],
 gloss:[['İtmek','Bir şeyi kendinden uzağa götürmek.','Kapıyı itmek'],['Çekmek','Bir şeyi kendine getirmek.','İpi çekmek'],['Dişli','Kenarı dişli tekerlek. Yanındaki dişliyi de döndürür.']],
 lessons:[
 {id:'mi1',title:'İt ve çek',ex:[
  {t:'oyna',q:'Topu it!',sahne:'it'},
  {t:'oyna',q:'Arabayı çek!',sahne:'cek'},
  {t:'gor',q:'İki kelime öğren.',kart:[['itmek','İtmek','İtmek: benden uzağa.'],['cekmek','Çekmek','Çekmek: bana doğru.']]},
  {t:'sec',q:'Hangisi itiyor?',kart:[['iterobot','İtiyor'],['cekrobot','Çekiyor']],a:0,tip:'İtince uzağa gider.'},
  {t:'sec',q:'Hangisi çekiyor?',kart:[['cekmek','Çekiyor'],['itmek','İtiyor']],a:0,tip:'Çekince sana gelir.'}]},
 {id:'mi2',title:'Yuvarlan!',ex:[
  {t:'oyna',q:'İkisini de bırak!',sahne:'yokus',tip:'Yuvarlak olan yuvarlanır.'},
  {t:'evet',q:'Yuvarlanır mı?',kart:[['portakal','Portakal',true],['kitap','Kitap',false],['teker','Teker',true],['kutu','Kutu',false]],tip:'Yuvarlak olan yuvarlanır.'},
  {t:'oyna',q:'Arabaya teker tak!',sahne:'teker'},
  {t:'sec',q:'Hangi araba daha rahat gider?',kart:[['araba:y','Yuvarlak teker'],['araba:k','Kare teker'],['araba:u','Üçgen teker']],a:0,tip:'Yuvarlak teker döner.'}]},
 {id:'mi3',title:'Tahterevalli',ex:[
  {t:'oyna',q:'Kediyi yukarı kaldır!',sahne:'tahter',tip:'Aynı uzaklıkta ağır olan aşağı iner.'},
  {t:'sec',q:'Hangisi daha ağır?',kart:[['fil','Fil'],['fare','Fare']],a:0,tip:'Aynı uzaklıkta ağır olan aşağı iner.'},
  {t:'oyna',q:'İki yanı eşitle!',sahne:'denge',sol:2,tip:'Eşit yerlerde yükler eşitse dengelenir.'},
  {t:'sec',q:'Hangisi genellikle en hafif?',kart:[['tuy','Tüy'],['tas','Taş'],['karpuz','Karpuz']],a:0,tip:'Tüyü üflesen uçar.'}]},
 {id:'mi4',title:'Dişliler',ex:[
  {t:'oyna',q:'Dişliyi çevir!',sahne:'cevir',tip:'Biri dönünce öteki de döner.'},
  {t:'oyna',q:'Eksik dişliyi bul!',sahne:'dislitak',r:48,tip:'Dişler iç içe geçmeli.'},
  {t:'sec',q:'Hangisinde ikisi de döner?',kart:[['disliDegen:0','Değiyor','disliDegen'],['disliAyri:0','Ayrı','disliAyri']],a:0,tip:'Dişleri geçmezse öbürünü döndüremez.'},
  {t:'evet',q:'Dönmek için tasarlanmış mı?',kart:[['vantilator','Pervane',true],['kitap','Kitap',false],['teker','Teker',true],['kasik','Kaşık',false],['disli','Dişli',true]]}]},
 {id:'mig',title:'Görev: Oyuncak tamircisi',ex:[
  {t:'oyna',q:'Kamyonete teker tak!',sahne:'teker',renk:'#4B5A3A'},
  {t:'oyna',q:'Dönme dolabı tamir et!',sahne:'dislitak',r:36},
  {t:'oyna',q:'Terazi eşit olsun!',sahne:'denge',sol:3},
  {t:'sira',q:'Önce hangisi? Sırayla dokun.',kart:[['araba:yok','Tekersiz'],['teker','Teker tak'],['araba:y','Hazır!']]},
  {t:'oyna',boss:true,q:'Bütün labutları devir!',sahne:'it',sayi:6}]}],
 kupa:[
  {t:'sec',q:'Hangisi yuvarlanır?',kart:[['karpuz','Karpuz'],['kutu','Kutu'],['kitap','Kitap']],a:0},
  {t:'sec',q:'Kim itiyor?',kart:[['itmek','İtiyor'],['cekmek','Çekiyor']],a:0},
  {t:'sec',q:'Kim çekiyor?',kart:[['cekrobot','Çekiyor'],['iterobot','İtiyor']],a:0},
  {t:'sec',q:'Hangisi en ağır?',kart:[['fil','Fil'],['kedi','Kedi'],['fare','Fare']],a:0},
  {t:'sec',q:'Hangi araba daha zor gider?',kart:[['araba:k','Kare teker'],['araba:y','Yuvarlak teker']],a:0},
  {t:'evet',q:'Ağır mı?',kart:[['tas','Kaya',true],['tuy','Tüy',false],['fil','Fil',true]]}]};

const ILK_ELK={id:'ei0',field:'elektronik',icon:'bulb',ord:8.05,ilk:true,title:'İlk Adım: Işık ve Pil',desc:'Pili tak, yolu tamamla, ışığı yak!',badge:'Işık Kaşifi',
 guide:[{h:'Oyna ve gör',p:'Bu ünitede okuman gerekmez. Dokun, dene, ne olduğuna bak.'},{h:'Önce güvenlik',p:'Deneyleri uygulamada yap. Gerçek pilli deneyler için bir büyükten yardım iste. <b>Prize asla dokunma.</b>'}],
 gloss:[['Pil','Oyuncaklara güç veren küçük kutu.','Fenerin pili'],['Düğme','Işığı açıp kapatan parça.'],['Priz','Duvardaki elektrik yeri. Çocuklar dokunmaz!']],
 lessons:[
 {id:'ei1',title:'Pili tak',ex:[
  {t:'oyna',q:'Feneri yak!',sahne:'pil',tip:'Pil güç verir.'},
  {t:'oyna',q:'Robotu uyandır!',sahne:'pil',ne:'robot',tip:'Pil güç verir.'},
  {t:'sec',q:'Hangi lamba yanıyor?',kart:[['lamba:on','Yanıyor'],['lamba','Sönük']],a:0},
  {t:'evet',q:'Genellikle pille çalışır mı?',kart:[['fener','Fener',true],['top','Top',false],['kumanda','Kumanda',true],['kasik','Kaşık',false],['robot','Oyuncak robot',true]]}]},
 {id:'ei2',title:'Dikkat, elektrik!',ex:[
  {t:'gor',guvenlik:true,q:'Bunlara dokunma!',kart:[['priz','Priz','Prize dokunma!'],['kopuk','Kopuk kablo','Kopuk kabloya dokunma!'],['islak','Islak el','Islak elle elektrikli aletlere dokunma!']]},
  {t:'evet',guvenlik:true,q:'Güvenli mi?',kart:[['fener:on','Feneri yakmak',true],['priz:el','Prize dokunmak',false],['robot','Pilli robotla oynamak',true],['kopuk','Kopuk kabloyu tutmak',false]],tip:'Priz ve kopuk kablo çok tehlikelidir.'},
  {t:'sec',guvenlik:true,q:'Kopuk kablo gördün. Kime söylersin?',kart:[['yetiskin','Bir büyüğe'],['kedi','Kediye']],a:0,tip:'Hemen bir büyüğe haber ver.'},
  {t:'sec',guvenlik:true,q:'Hangisine asla dokunmazsın?',kart:[['priz','Priz'],['top','Top'],['kitap','Kitap']],a:0,tip:'Prize asla dokunma.'}]},
 {id:'ei3',title:'Yolu tamamla',ex:[
  {t:'oyna',q:'Yolu tamamla, lamba yansın!',sahne:'kablo',bos:[1],tip:'Yol tam olunca elektrik dolaşır.'},
  {t:'sec',q:'Hangi lamba yanar?',kart:[['devre:lamba0','Yol tam','devre:lamba'],['devreKopuk:lamba','Yol kopuk']],a:0,tip:'Yol koparsa elektrik geçemez.'},
  {t:'oyna',q:'Pervaneyi döndür!',sahne:'kablo',ne:'fan',bos:[0,2,3],tip:'Bütün yol tamam olmalı.'},
  {t:'sec',q:'Hangi pervane dönmez?',kart:[['devreKopuk:fan','Yol kopuk'],['devre:fan0','Yol tam','devre:fan']],a:0,tip:'Yol koparsa elektrik geçemez.'}]},
 {id:'ei4',title:'Düğmeye bas',ex:[
  {t:'oyna',q:'Işığı yak!',sahne:'dugme',tip:'Düğme yolu açar ve kapatır.'},
  {t:'oyna',q:'Işığı kapat, Anka uyusun!',sahne:'dugme',hedef:'kapat'},
  {t:'oyna',q:'Zili çal!',sahne:'teli',tip:'Teli takip et.'},
  {t:'sira',q:'Önce hangisi? Sırayla dokun.',kart:[['lamba','Lamba sönük'],['dugme:on','Düğmeye bas'],['lamba:on','Lamba yandı']]}]},
 {id:'ei5',title:'Geçer mi?',ex:[
  {t:'oyna',q:'Hepsini tek tek dene!',sahne:'gecer',tip:'Metaller elektriği geçirir.'},
  {t:'evet',q:'Elektrik geçer mi?',kart:[['para','Metal para',true],['silgi','Silgi',false],['civi','Çivi',true],['tahta','Kuru tahta',false]],tip:'Metaller elektriği geçirir.'},
  {t:'sec',q:'Hangisi elektriği geçirir?',kart:[['kasik','Metal kaşık'],['silgi','Silgi'],['kitap','Kitap']],a:0,tip:'Metaller elektriği geçirir.'}]},
 {id:'eig',title:'Görev: Gece lambası',ex:[
  {t:'oyna',q:'Yolu tamamla!',sahne:'kablo',bos:[1,2]},
  {t:'evet',q:'Gece lambamızın parçası mı?',kart:[['pil','Pil',true],['ayakkabi','Ayakkabı',false],['dugme','Düğme',true],['karpuz','Karpuz',false]]},
  {t:'oyna',boss:true,q:'Anka karanlıktan korktu. Lambayı yak!',sahne:'gece'}]}],
 kupa:[
  {t:'sec',q:'Fenere ne takılır?',kart:[['pil','Pil'],['kasik','Kaşık'],['tuy','Tüy']],a:0},
  {t:'sec',q:'Hangi lamba yanar?',kart:[['devre:lamba0','Yol tam','devre:lamba'],['devreKopuk:lamba','Yol kopuk']],a:0},
  {t:'sec',q:'Işığı ne açar?',kart:[['dugme','Düğme'],['ayakkabi','Ayakkabı'],['top','Top']],a:0},
  {t:'sec',guvenlik:true,q:'Hangisi tehlikeli?',kart:[['priz:el','Prize dokunmak'],['fener:on','Feneri yakmak']],a:0},
  {t:'sec',q:'Elektrik hangisinden geçmez?',kart:[['silgi','Silgi'],['civi','Çivi'],['para','Metal para']],a:0},
  {t:'evet',q:'Genellikle pille çalışır mı?',kart:[['kumanda','Kumanda',true],['kitap','Kitap',false],['fener','Fener',true]]}]};

const ILK_YAZ={id:'yi0',field:'yazilim',icon:'robot',ord:-.5,ilk:true,title:'İlk Adım: Robotu yürüt',desc:'Oklara dokun, robotu yıldıza götür!',badge:'Robot Arkadaşı',
 guide:[{h:'Oyna ve gör',p:'Bu ünitede okuman gerekmez. Oklara dokun, robot yürüsün.'},{h:'Neler var?',p:'Yön okları, sıraya koyma ve ilk programın.'}],
 gloss:[['Sıra','Önce ne, sonra ne yapılacağı.','Önce çorap, sonra ayakkabı']],
 lessons:[
 {id:'yi1',title:'Robotu yürüt',ex:[
  {t:'oyna',q:'Robotu yıldıza götür!',sahne:'yol',harita:['R..*'],cozum:['sag','sag','sag']},
  {t:'oyna',q:'Yıldız yukarıda!',sahne:'yol',harita:['...*','....','R...'],cozum:['yukari','yukari','sag','sag','sag']},
  {t:'sec',q:'Hangisi yukarı gösteriyor?',kart:[['ok:yukari','Yukarı'],['ok:asagi','Aşağı'],['ok:sag','Sağa']],a:0},
  {t:'oyna',q:'Taşların yanından geç!',sahne:'yol',harita:['R#.*','.#..','....'],cozum:['asagi','asagi','sag','sag','yukari','yukari','sag']}]},
 {id:'yi2',title:'Önce, sonra',ex:[
  {t:'sira',q:'Önce hangisi? Sırayla dokun.',kart:[['corap','Çorap'],['ayakkabi','Ayakkabı']],tip:'Çorap ayakkabının içinde kalır.'},
  {t:'sira',q:'Çiçek nasıl büyür?',kart:[['tohum','Tohum'],['filiz','Filiz'],['cicek','Çiçek']]},
  {t:'sira',q:'Fener nasıl yanar?',kart:[['fener','Fener'],['pil','Pil tak'],['fener:on','Yandı!']],tip:'Pil takılmadan yanmaz.'}]},
 {id:'yi3',title:'İlk programın',ex:[
  {t:'oyna',q:'Okları diz, sonra çalıştır!',sahne:'yol',prog:true,en:4,harita:['R.*'],cozum:['sag','sag']},
  {t:'oyna',q:'Programı yap, çalıştır!',sahne:'yol',prog:true,en:5,harita:['..*','R..'],cozum:['sag','sag','yukari']},
  {t:'sec',q:'Oyunda komutu kim yapar?',kart:[['robot','Robotu'],['tas','Taşı'],['karpuz','Karpuzu']],a:0,tip:'Robot programdaki okları sırayla yapar.'},
  {t:'oyna',q:'Taşa çarpma!',sahne:'yol',prog:true,en:6,harita:['R#*','...'],cozum:['asagi','sag','sag','yukari']}]},
 {id:'yig',title:'Görev: Yıldız avı',ex:[
  {t:'oyna',q:'Robotu yıldıza götür!',sahne:'yol',harita:['*..#','.#..','...R'],cozum:['sol','sol','sol','yukari','yukari']},
  {t:'sira',q:'Robot nasıl çalışır?',kart:[['robot','Robot'],['ok:sag','Ok seç'],['yildiz','Yıldıza ulaş']]},
  {t:'oyna',boss:true,q:'Kendi programını yaz!',sahne:'yol',prog:true,en:6,harita:['..*','.#.','R..'],cozum:['sag','sag','yukari','yukari']}]}],
 kupa:[
  {t:'sec',q:'Hangisi sağa gösteriyor?',kart:[['ok:sag','Sağa'],['ok:sol','Sola'],['ok:yukari','Yukarı']],a:0},
  {t:'sec',q:'Önce hangisi giyilir?',kart:[['corap','Çorap'],['ayakkabi','Ayakkabı']],a:0},
  {t:'sec',q:'En sonda ne olur?',kart:[['cicek','Çiçek'],['tohum','Tohum'],['filiz','Filiz']],a:0},
  {t:'sec',q:'Hangisi aşağı gösteriyor?',kart:[['ok:asagi','Aşağı'],['ok:yukari','Yukarı']],a:0},
  {t:'sira',q:'Çiçek nasıl büyür?',kart:[['tohum','Tohum'],['filiz','Filiz'],['cicek','Çiçek']]},
  {t:'evet',q:'Komut verince yürür mü?',kart:[['robot','Robot',true],['tas','Taş',false],['kitap','Kitap',false]]}]};
