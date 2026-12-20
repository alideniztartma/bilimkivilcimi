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
 {id:'nar',name:'Antakya simidi',desc:'Susamlı, çıtır çıtır taze Antakya simidi. Anka bayılır!',price:12,food:{t:25,j:12}},
 {id:'kunefe',name:'Künefe',desc:'Hatay\'ın meşhur tatlısı. Anka için en büyük ödül.',price:20,food:{t:35,j:25}},
 /* Anka'nın dolabı: yuvada giydirilir */
 {id:'zeytin',name:'Zeytin tacı',desc:'Antakya\'nın zeytin dalları.',price:40,cos:1,slot:'head'},
 {id:'papyon',name:'Kırmızı papyon',desc:'Ödül töreni için şık bir papyon.',price:50,cos:1,slot:'neck'},
 {id:'gozluk',name:'Bilge gözlüğü',desc:'Anka daha bilge görünsün.',price:60,cos:1,slot:'face'},
 {id:'gunes',name:'Güneş gözlüğü',desc:'Hatay güneşine hazır.',price:70,cos:1,slot:'face'},
 {id:'atki',name:'Takım atkısı',desc:'Antioch Rising renklerinde sıcacık bir atkı.',price:80,cos:1,slot:'neck'},
 {id:'baret',name:'Mühendis bareti',desc:'Robot takımına hazır!',price:100,cos:1,slot:'head'},
 {id:'kep',name:'Mezuniyet kepi',desc:'Bütün dersleri bitirenlere yakışır.',price:120,cos:1,slot:'head'},
 {id:'bere',name:'Atölye beresi',desc:'Kışın sıcak tutan şık bere.',price:55,cos:1,slot:'head'},
 {id:'kulaklik',name:'Mucit kulaklığı',desc:'Atölyede müzik dinlemek için.',price:65,cos:1,slot:'head'},
 {id:'yildizg',name:'Yıldız gözlüğü',desc:'Sahne ışıklarını üzerine çek!',price:85,cos:1,slot:'face'},
 {id:'madalya',name:'Bilim madalyası',desc:'Yarışma şampiyonlarının nişanı.',price:90,cos:1,slot:'neck'},
 {id:'pelerin',name:'Süper pelerin',desc:'Bilim kahramanı Anka\'ya yakışır.',price:130,cos:1,slot:'neck'},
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
 yzMesafeSon:yzSahne(200,290,{waves:true,dim:'15 cm',say:'15 &lt; 20 doğru: şimdi durur',sayC:GK.olive})
});
