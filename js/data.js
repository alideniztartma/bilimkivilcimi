/* #BilimKıvılcımı · Müfredat ve içerik verileri */
'use strict';

/* Yazılım üniteleri (u1-u5) js/yazilim.js içindeki YAZ dizisindedir. Alan üniteleri sonradan eklenir. */
const U=YAZ.slice();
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
