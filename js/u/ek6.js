/* #BilimKıvılcımı · Elektronik 6. ünite (ek6, Arduino): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   pano   gerçek Arduino satırları çalışır (KODS + kodcalistir.js), LED, fan, zil karşısında canlanır.
          prg, sec, dogru, dolu: u4.js'teki gibi. cih:['led:8:r','fan:9'] (tür:pin:renk) · gir_:'dugme:1' | 'isik:200' | 'isi:31' (girişteki değer) · tur: loop kaç kez dönsün */
'use strict';
(function(){
const dersYaz=(id,d)=>{izlet(d.ex);window.dersYaz(id,d)},kupaYaz=(u,L)=>window.kupaYaz(u,izlet(L));
const {I,S2,S3,cl,f1,q,yazi,dunya,etiket,led,ekran}=OC,{yap,mono}=KODS;
const LR={r:['#FF6A4A','#C78376'],y:['#F7CB45','#C9B277'],g:['#5FC256','#86A67E'],b:['#5CB4F0','#83A0B5']};
const cz=c=>{const [k,p,r]=c.split(':');return{k,p:+p,r:LR[r||'r'],ad:{r:'',y:'',g:'',b:''}[r]}};
const kur=(L,ex)=>{const g=(ex.gir_||'').split(':'),R=EXT.kod._t.run('void setup(){} void loop(){\n'+L.join('\n')+'\n}','ino',{sensor:g[1]?+g[1]:0,dongu:ex.tur||2}),F=[];let v={},f=null;
 R.tr.forEach(t=>{if(t.ln!=null){const i=t.ln-1;if(i<0||i>=L.length){f=null;return}f={ln:i,metin:L[i],v0:v,v1:v,o0:[],o1:[],deg:null,bek:0};F.push(f)}else if(t.pin!=null){v=Object.assign({},v,{[t.pin]:t.v});if(f)f.v1=v}else if(t.tone!=null){v=Object.assign({},v,{8:t.tone?1:0});if(f)f.v1=v}else if(t.delay!=null&&f)f.bek+=t.delay});
 F.forEach((a,i)=>{if(/^\s*(\} else )?if\b/.test(a.metin)){const n=F[i+1],ev=!!n&&n.ln===a.ln+1;a.rz={t:ev?'evet':'hayır',f:ev?'#CDE8A8':'#F2B5A5'}}});
 const h=R.err?(/noktalı virgül/.test(R.err.m)?'Satırın sonunda noktalı virgül (;) eksik.':/tanımlı değil|komut yok/.test(R.err.m)?'Arduino bu kelimeyi bilmiyor.':'Bu satırı anlayamadım.'):null;if(h&&F.length)F[F.length-1].hata=h;else if(h)F.push({ln:cl((R.err.ln||1)-1,0,L.length-1),metin:'',v0:{},v1:{},o0:[],o1:[],hata:h});
 return{F,v,out:[],hata:h,hln:R.err&&R.err.ln-1}};
const iz=(R)=>{const o=[];R.F.forEach(f=>{if(!f.bek)return;const k=JSON.stringify(Object.keys(f.v1).filter(p=>f.v1[p]).sort());const s=o[o.length-1];if(s&&s.k===k)s.ms+=f.bek;else o.push({k,ms:f.bek})});return o};
const son=R=>JSON.stringify(Object.keys(R.v).filter(p=>R.v[p]).sort());

yap('pano',{py:1,bek:1.5,kutla:1.3,cerceve:kur,ses:f=>JSON.stringify(f.v0)!==JSON.stringify(f.v1)?'on':'tick',hiz:f=>f.hata?.7:f.bek?cl(f.bek/1000*1.2,.25,1.7):JSON.stringify(f.v0)!==JSON.stringify(f.v1)?.6:.45,
 neden(ex,R,H){if(R.hata)return R.hata;const a=iz(R),b=iz(H);if(!b.length||!a.length){if(!a.length&&!b.length){if(son(R)===son(H))return null;return son(R)==='[]'?'Hiçbir şey çalışmadı. Pin numarasına ve HIGH, LOW yazısına bak.':son(H)==='[]'?'Kapalı kalmalıydı ama çalıştı.':'Yanlış parça çalıştı. Pin numarasına bak.'}return'Beklemeler eksik kaldı.'}
  if(JSON.stringify(a)===JSON.stringify(b))return null;if(a.every(x=>x.k!=='[]')&&b.some(x=>x.k==='[]'))return'LED hiç sönmedi. Araya söndüren satır gerekiyor.';if(a.every(x=>x.k==='[]'))return'LED hiç yanmadı.';return a.map(x=>x.k).join()===b.map(x=>x.k).join()?'Sıra doğru ama süre istenenden farklı.':'Işıklar istenen sırayla yanmadı.'},
 arka:(ex,g)=>dunya(g.H,g.y1-10,'lab'),
 ciz(ex,g,s){const f=s.fr,v=f?(s.u>.22?f.v1:f.v0):s.v,A=g.A,o0=g.Y0,C=ex.cih.map(cz),cy=o0+A/2-3,z=cl(A/118,.55,1.05),n=C.length,gr=ex.gir_&&ex.gir_.split(':'),bx=gr?150:76,x0=bx+62*z,X=i=>n>1?x0+34+(338-x0-34)*(i+.5)/n:(x0+350)/2;let o='';
  if(gr){const ad={dugme:['dugme'+(+gr[1]?':on':''),+gr[1]?'Basılı':'Serbest'],isik:['isiksensor','Işık '+gr[1]],isi:['isisensor',gr[1]+' °C']}[gr[0]];o+=`<path d="M60 ${f1(cy)}H${bx-40*z}" stroke="${I}" stroke-width="8"/><path d="M60 ${f1(cy)}H${bx-40*z}" stroke="${GK.blue}" stroke-width="4"/><g transform="translate(46 ${f1(cy-6)}) scale(${f1(z*.62)})">${iaRes(ad[0])}</g>${etiket(50,cy+36*z+4,ad[1],{s:12})}`}
  C.forEach((c,i)=>{const on=v[c.p]||0,x=X(i),d=`M${f1(bx+40*z)} ${f1(cy-14*z+i*12)}H${f1(x0+6+i*7)}V${f1(cy+30*z)}H${f1(x)}V${f1(cy+16*z)}`;o+=`<path d="${d}" fill="none" stroke="${I}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${on?'#FFE58A':'#D65A3A'}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`+
    (c.k==='led'?(on?`<circle cx="${f1(x)}" cy="${f1(cy-14*z)}" r="${f1(34*z)}" fill="${c.r[0]}" opacity=".35"/>`:'')+led(f1(x),f1(cy+2*z),0,false,f1(z*.9*10)/10,on?c.r[0]:c.r[1]):`<g transform="translate(${f1(x)} ${f1(cy-8)}) scale(${f1(z*.95)}) ${c.k==='zil'&&on?`rotate(${f1(Math.sin(s.t*40)*8)})`:''}">${c.k==='fan'?`<g>${iaRes(on?'vantilator:on':'vantilator')}</g>${on?`<path d="M44 ${f1(-20+Math.sin(s.t*9)*4)}q12 -7 22 0M44 ${f1(2+Math.cos(s.t*9)*4)}q12 -7 22 0" fill="none" stroke="${GK.blue}" stroke-width="4" stroke-linecap="round"/>`:''}`:iaRes(on?'zil:on':'zil')}</g>`)+etiket(x,o0+A-14,'pin '+c.p,{s:11})});
  o+=`<g transform="translate(${bx} ${f1(cy)}) scale(${f1(z*.98)})">${iaRes('arduino')}</g>`;
  if(f&&f.bek){const u=s.u,x=bx,y=o0+14;o+=`<rect x="${x-52}" y="${y-10}" width="104" height="20" rx="10" fill="#FFF8EC" ${S2}/><rect x="${x-50}" y="${y-8}" width="${f1(100*u)}" height="16" rx="8" fill="${GK.gold}"/>${yazi(x,y+5,f.bek+' ms bekle',{s:12})}`}
  return o}});

/* ================= DERSLER ================= */
const o1=(q,o)=>Object.assign({t:'oyna',q,sahne:'pano',mod:'yaz',sus:0},o);
const so=(q,o,opts,a,neden,ek)=>Object.assign({t:'sor',q,sahne:'pano'},o,{opts,a,neden,oynat:['git'],sure:OYN.pano.sure(o)},ek);
const ke=(ad,p,o)=>Object.assign({t:'kelime',ad,p,sahne:'pano'},o,{oynat:['git'],sure:OYN.pano.sure(o)});
const YK=['digitalWrite(8, HIGH);','delay(500);','digitalWrite(8, LOW);','delay(500);'],DG=['if (digitalRead(2) == HIGH) {','  digitalWrite(8, HIGH);','} else {','  digitalWrite(8, LOW);','}'];
dersYaz('eka1',{v:2,is:'Kod yaz, gerçek ışık yansın!',ogren:[['arduino','Kodu çalıştıran kart'],['led:on','HIGH: yak'],['led','LOW: söndür']],ex:[
 o1('LED\'i yak. Boşluğa ne gelir?',{cih:['led:8'],prg:['digitalWrite(8, {0});'],dogru:['HIGH'],sec:['LOW','HIGH'],tip:'HIGH “yüksek”, LOW “alçak” demek. Hangisi yakar?',neden:'HIGH 8. pine elektrik verdi, LED yandı.'}),
 {t:'kelime',ad:'Arduino',p:'Yazdığın kodu çalıştıran küçük bilgisayar.',res:'arduino'},
 ke('Pin','Kartın numaralı bağlantı noktası. digitalWrite(8, …) 8. pine komut verir.',{cih:['led:8'],tur:1,prg:['digitalWrite(8, HIGH);']}),
 so('LED yanıyordu, bu satır geldi. Ne olur?',{cih:['led:8'],tur:1,prg:['digitalWrite(8, HIGH);','delay(800);','digitalWrite(8, LOW);']},[['led:on','Yanık kalır'],['led','Söner']],1,'LOW elektriği keser.',{sabit:1,tip:'Son satırda ne yazıyor?'}),
 {t:'sor',q:'Yazdığın kodu hangisi çalıştırır?',opts:[['usb','USB kablosu'],['arduino','Arduino kartı'],['led','LED']],a:1,neden:'Kablo kodu taşır, kart çalıştırır.',tip:'Küçük bilgisayar hangisiydi?'},
 o1('Yeşil LED 12. pinde. Yalnız onu yak.',{boss:true,cih:['led:8:r','led:12:g'],prg:['digitalWrite({0}, {1});'],dogru:['12','HIGH'],sec:['8','HIGH','12','LOW'],tip:'Önce pin numarası, sonra ne yapacağı.',neden:'Doğru pin, doğru komut. Arduino seni dinledi!',sv:[{prg:['digitalWrite({0}, HIGH);'],dogru:['12'],sec:['8','12'],tip:'Yeşil LED hangi pinde?'},{},{prg:['digitalWrite({0}, {1});','digitalWrite({2}, {3});'],dogru:['12','HIGH','8','HIGH'],sec:['8','HIGH','12','LOW'],q:'İki LED de yansın. Boşlukları doldur.',tip:'Önce 12, sonra 8.'}]})]});

dersYaz('eka2',{v:2,is:'Işık yanıp sönsün, göz kırpsın!',ogren:[['saat','delay: bekle'],['led:on','Yak, bekle'],['led','Söndür, bekle']],ex:[
 {t:'oyna',q:'Üstteki LED\'in ritmini kendi şeridinde kur.',sahne:'ritimled',desen:'11001000',tip:'Yandığı dilimleri say.',neden:'Aynı ritmi yakaladın.'},
 ke('delay','Bekle demek. delay(1000) bir saniye bekletir.',{cih:['led:8'],tur:1,prg:['digitalWrite(8, HIGH);','delay(1000);','digitalWrite(8, LOW);']}),
 o1('LED hep yanıyor. Yanıp sönmesi için onar.',{cih:['led:8:y'],prg:['digitalWrite(8, HIGH);','delay(500);','digitalWrite(8, {0});','delay(500);'],dogru:['LOW'],sec:['HIGH','LOW'],tip:'Yak, bekle, sonra?',neden:'Yak, bekle, söndür, bekle. Kart bunu durmadan tekrarlar.'}),
 so('LED kaç saniye yanık kalır?',{cih:['led:8'],tur:1,prg:['digitalWrite(8, HIGH);','delay(2000);','digitalWrite(8, LOW);']},['1 saniye','2 saniye','2000 saniye'],1,'1000 ms bir saniyedir, 2000 ms iki saniye.',{sabit:1,tip:'1000 ms = 1 saniye.'}),
 {t:'sor',q:'Daha hızlı yanıp sönsün istiyorsun. Beklemeleri ne yaparsın?',res:'saat',opts:['Kısaltırım','Uzatırım'],a:0,neden:'Az bekleyince ışık daha sık değişir.',tip:'500 yerine 100 yazarsan?'},
 o1('İki LED sırayla yansın: kırmızı, sonra mavi.',{boss:true,cih:['led:8:r','led:9:b'],prg:['digitalWrite(8, HIGH);','digitalWrite(9, LOW);','delay(500);','digitalWrite(8, {0});','digitalWrite(9, {1});','delay(500);'],dogru:['LOW','HIGH'],sec:['HIGH','LOW'],tip:'Biri sönerken öteki yanmalı.',neden:'Kırmızı, mavi, kırmızı, mavi! Kendi ışık gösterin.'})]});

dersYaz('eka3',{v:2,is:'Kart düğmeyi ve ışığı duysun!',ogren:[['dugme:on','Basılı mı, değil mi?'],['isiksensor','Ne kadar ışık var?'],['arduino','if: karar ver']],ex:[
 o1('Düğmeye basılı. LED yansın, bırakınca sönsün.',{cih:['led:8'],gir_:'dugme:1',tur:1,prg:['if (digitalRead(2) == HIGH) {','  digitalWrite(8, {0});','} else {','  digitalWrite(8, {1});','}'],dogru:['HIGH','LOW'],sec:['LOW','HIGH'],tip:'Basılıysa yak, değilse söndür.',neden:'Kart düğmeyi okudu, kararı verdi.'}),
 so('Bu kez düğmeye basmıyoruz. LED ne yapar?',{cih:['led:8'],gir_:'dugme:0',tur:1,prg:DG},[['led:on','Yanar'],['led','Yanmaz']],1,'Koşul “hayır” çıktı, else satırı çalıştı.',{sabit:1,tip:'Düğme serbestken HIGH mı, LOW mu?'}),
 ke('analogRead','Sensörün “ne kadar” dediğini okur: 0 ile 1023 arası bir sayı.',{cih:['led:8'],gir_:'isik:200',tur:1,prg:['if (analogRead(A0) < 300) {','  digitalWrite(8, HIGH);','}']}),
 {t:'sor',q:'“Ne kadar ışık var?” sorusuna hangisi cevap verir?',opts:[['dugme','Düğme'],['isiksensor','Işık sensörü']],a:1,neden:'Düğme yalnız iki şey söyler: basılı, basılı değil.',tip:'Hangisi çok sayıda farklı değer verir?'},
 so('Işık 800. LED yanar mı?',{cih:['led:8'],gir_:'isik:800',tur:1,prg:['if (analogRead(A0) < 300) {','  digitalWrite(8, HIGH);','}']},[['evet','Evet'],['hayir','Hayır']],1,'800, 300\'den küçük değil. Ortalık aydınlık.',{sabit:1,tip:'800 < 300 doğru mu?'}),
 o1('Hava 31 derece. Fan 28\'i geçince dönsün.',{boss:true,cih:['fan:9'],gir_:'isi:31',tur:1,prg:['if (analogRead(A0) {0} 28) {','  digitalWrite(9, {1});','}'],dogru:['>','HIGH'],sec:['<','HIGH','>','LOW'],tip:'“Geçince” büyük demek.',neden:'31 > 28, fan döndü. Kendi serinleticini yaptın!'})]});

dersYaz('ekag',{v:2,title:'Görev: Trafik lambası',gorev:{h:'Trafik lambası',p:'Kasabanın kavşağında ışıklar bozuldu, herkes korna çalıyor. Kartı programla, düzeni getir.',son:'Kavşak sakin, yayalar güvende!'},ogren:[['trafik:y','Geç'],['trafik:s','Hazırlan'],['trafik:k','Dur']],ex:[
 {t:'oyna',q:'Işıkların sırasını ve sarının süresini seç.',sahne:'trafik',yaya:false,tip:'Yeşilden sonra sürücüyü uyaran ışık gelir.',neden:'Yeşil, sarı, kırmızı. Kimse aniden fren yapmadı.'},
 o1('Yeşil sönsün, sarı yansın. Pinleri doldur.',{cih:['led:11:r','led:12:y','led:13:g'],tur:1,prg:['digitalWrite(13, HIGH);','delay(900);','digitalWrite({0}, LOW);','digitalWrite({1}, HIGH);','delay(600);'],dogru:['13','12'],sec:['11','12','13'],tip:'Yeşil 13, sarı 12, kırmızı 11.',neden:'Yeşil söndü, sarı yandı.'}),
 {t:'sor',q:'Yeşil 3 saniye, sarı 1 saniye. Kırmızı kaç saniye sonra yanar?',res:'trafik:s',opts:['3 saniye','4 saniye','31 saniye'],sabit:1,a:1,neden:'3 + 1 = 4 saniye.',tip:'İkisini topla.'},
 {t:'sor',q:'Yaya düğmeye bastı mı? Kart bunu nasıl anlar?',res:'dugme:on',mono:true,opts:['digitalRead(2)','digitalWrite(2)'],a:0,neden:'Read “oku”, Write “yaz” demek. Düğme okunur.',tip:'Kart düğmeyi dinleyecek, ona komut vermeyecek.'},
 {t:'oyna',boss:true,q:'Şimdi yayalar da var. Güvenle karşıya geçir.',sahne:'trafik',yaya:true,tip:'Yaya, araçlar dururken geçer.',neden:'Araçlar durdu, yayalar geçti. Kasaba sana minnettar!'}]});

kupaYaz('ek6',[
 o1('LED\'i yak.',{cih:['led:9:b'],prg:['digitalWrite(9, {0});'],dogru:['HIGH'],sec:['LOW','HIGH'],tip:'Yüksek mi, alçak mı?',neden:'HIGH yakar.'}),
 {t:'sor',q:'delay(3000) ne yapar?',res:'saat',opts:['3 saniye bekler','3000 kez yanar'],a:0,neden:'3000 ms = 3 saniye.'},
 so('LED sonunda yanık mı kalır?',{cih:['led:8'],tur:1,prg:YK},[['led:on','Yanık'],['led','Sönük']],1,'Son komut LOW, yani söndür.',{sabit:1,tip:'Son digitalWrite ne diyor?'}),
 so('Düğmeye basılı. LED?',{cih:['led:8'],gir_:'dugme:1',tur:1,prg:DG},[['led:on','Yanar'],['led','Yanmaz']],0,'Koşul doğru çıktı.',{sabit:1,tip:'Basılıysa HIGH okunur.'}),
 {t:'sor',q:'Işığın miktarını hangi komut okur?',res:'isiksensor',mono:true,opts:['analogRead(A0)','digitalWrite(8)'],a:0,neden:'analogRead “ne kadar” sorusuna sayı verir.'},
 o1('LED yanıp sönsün. İki boşluğu doldur.',{boss:true,cih:['led:8:g'],prg:['digitalWrite(8, {0});','delay(400);','digitalWrite(8, {1});','delay(400);'],dogru:['HIGH','LOW'],sec:['LOW','HIGH'],tip:'Yak, bekle, söndür, bekle.',neden:'Göz kırpan LED!'})]);

CIZGI.ekle({
eka1:['lab',['Bu kart ne işe yarar?','hop','think','s',['arduino 250 1.2']],['Kod yaz, ışık yansın!','tik','cheer','s',['arduino 190 .95','led:on 312 1 zip']]],
eka2:['gece',['LED hep yanıyor, sıkıldı!','tik','sleep','s',['led:on 250 1.15']],['Göz kırpsın!','tik','wow','s',['led:on 194 .95 zip','led 306 .95 zip']]],
eka3:['lab',['Kart beni duyuyor mu?','hop','think','s',['dugme 200 .9','arduino 306 .9']],['Basınca duydu!','tik','cheer','s',['dugme:on 190 .95 zip','led:on 312 1 zip']]],
ekag:['bahce',['Kavşak karıştı!','gum','wow','s',['araba 190 .8 tit','araba:y 312 .8 tit - 0']],['Işıkları programlayalım!','oldu','cheer','s',['arduino 194 .9 zip','trafik:y 310 1.05 zip']],'Kavşağa düzen getir!']});
})();
