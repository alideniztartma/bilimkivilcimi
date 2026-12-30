/* #BilimKıvılcımı · Yazılım 7. ünite (u7, fonksiyonlar): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Sahneler: ekran (js/u/u5.js, gerçek Python), fonk ve iso (oyun-yazilim.js). */
'use strict';
(function(){
const dersYaz=(id,d)=>{izlet(d.ex);window.dersYaz(id,d)},kupaYaz=(u,L)=>window.kupaYaz(u,izlet(L));
const {I,S2,S3,yazi}=OC;
RES.paket=v=>`<path d="M-40 -14L0 -30L40 -14V28L0 42L-40 28Z" fill="${GK.gold}" ${S3}/><path d="M-40 -14L0 2L40 -14M0 2V42" fill="none" ${S3}/><rect x="-36" y="-44" width="72" height="22" rx="7" fill="#2F2E24" ${S2}/>${yazi(0,-27,(v||'zipla')+'()',{s:14,c:'#CDE8A8'})}`;
RES.geriver=()=>`<rect x="-44" y="-30" width="48" height="60" rx="9" fill="#2F2E24" ${S3}/>${yazi(-20,8,'f( )',{s:18,c:'#CDE8A8'})}<path d="M4 0H28" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M4 0H28" stroke="${GK.green}" stroke-width="7" stroke-linecap="round"/><path d="M22 -14L46 0L22 14Z" fill="${GK.green}" ${S3}/>`;
const o1=(q,o)=>Object.assign({t:'oyna',q,sahne:'ekran',mod:'yaz'},o);
const so=(q,o,opts,a,neden,ek)=>Object.assign({t:'sor',q,sahne:'ekran'},o,{opts,a,neden,oynat:['git'],sure:OYN.ekran.sure(o)},ek);
const ke=(ad,p,o)=>Object.assign({t:'kelime',ad,p,sahne:'ekran'},o,{oynat:['git'],sure:OYN.ekran.sure(o)});
const ZP=['def zipla():','    print("Hop!")'];

dersYaz('u7l1',{v:2,title:'Kendi komutun',is:'Robota yeni bir komut öğret!',ogren:[['paket:zipla','def: komutu öğret'],['py:zipla()','Adıyla çağır'],['zipla','İstediğin kadar kullan']],ex:[
 o1('Robot iki kez hoplasın. İkinci satırı da ekle.',{prg:ZP.concat('zipla()','{0}'),dogru:['zipla()'],sec:['zipla()','zipla','hopla()'],tip:'Birinci hoplamayı hangi satır yaptırdı?',neden:'Komutu bir kez öğrettin, iki kez çağırdın.'}),
 ke('Fonksiyon','Ad verdiğin komut paketi. def ile öğretilir, adıyla çağrılır.',{prg:ZP.concat('zipla()')}),
 so('Komutu öğrettik ama çağırmadık. Ekranda ne yazar?',{prg:ZP.concat('print("Bitti")')},['Hop! ve Bitti','Yalnız Bitti'],1,'Çağrılmayan fonksiyon çalışmaz.',{tip:'zipla() yazan bir satır var mı?'}),
 so('alkis() iki kez çağrıldı. Kaç satır yazar?',{prg:['def alkis():','    print("Şak")','    print("Şak")','alkis()','alkis()']},['2','4','5'],1,'Her çağrıda iki satır: 2 + 2.',{sabit:1,tip:'Bir çağrı kaç satır yazıyor?'}),
 o1('Robot tam 4 kez hoplasın.',{sus:1,prg:ZP.concat('for i in range({0}):','    {1}'),dogru:['4','zipla()'],sec:['zipla','4','zipla()','3'],tip:'Döngü çağrıyı tekrarlar. Parantezi unutma.',neden:'Döngü, kendi komutunu dört kez çağırdı.'}),
 o1('Komutu baştan sen yap: robot “Selam” desin.',{boss:true,sus:1,prg:['{0} selam():','    print("Selam")','{1}'],dogru:['def','selam()'],sec:['selam()','for','def','selam'],tip:'Öğreten kelime neydi? Sonra adıyla çağır.',neden:'Robotun artık senin yazdığın bir komutu var!'})]});

dersYaz('u7l2',{v:2,title:'Parametre',is:'Aynı komut, her seferinde başka bilgi!',ogren:[['paket:selamla','Parantezin içi'],['dkutu:isim,Ece','Bilgi kutuya girer'],['giris','Her çağrıda değişir']],ex:[
 {t:'oyna',q:'Makineye sayı ver, kuralını bul.',sahne:'fonk',kural:'x * 10',secim:['x * 10','x + 10','x * 5'],tip:'İki farklı sayı dene.',neden:'Her sayıyı 10 ile çarptı.'},
 ke('Parametre','Çağırırken parantez içinde verdiğin bilgi.',{dun:'kutu',kutu:['isim'],prg:['def selamla(isim):','    print("Merhaba", isim)','selamla("Ece")']}),
 so('ileri(3) çağrıldı. Ekranda ne yazar?',{prg:['def ileri(n):','    print(n * 10)','ileri(3)']},['3','13','30'],2,'n kutusuna 3 girdi, 3 × 10 = 30.',{sabit:1,tip:'n yerine 3 koy.'}),
 o1('Robot “Selam Anka” desin.',{prg:['def selamla(isim):','    print("Selam", isim)','selamla({0})'],dogru:['"Anka"'],sec:['Anka','"Anka"','isim'],tip:'Ad bir yazı, tırnak ister.',neden:'“Anka” isim kutusuna girdi.'}),
 so('topla iki sayı istiyor, bir tane verdik. Ne olur?',{prg:['def topla(a, b):','    print(a + b)','topla(4)']},['4 yazar','Hata verir'],1,'b kutusu boş kaldı, Python duruyor.',{tip:'b nereden gelecek?'}),
 o1('Robot Ece\'ye 3 kez selam versin.',{boss:true,sus:1,prg:['def selamla(isim, kez):','    for i in range(kez):','        print("Selam", isim)','selamla({0}, {1})'],dogru:['"Ece"','3'],sec:['3','"Ece"','Ece','2'],tip:'Önce isim, sonra sayı.',neden:'Tek komut, iki bilgi, istediğin sonuç!'})]});

dersYaz('u7l3',{v:2,title:'Sonuç döndür',is:'Fonksiyon sonucu sana geri versin!',ogren:[['geriver','return: geri ver'],['py:print','print: yalnız göster'],['hesap','Sonuçla hesap yap']],ex:[
 o1('Ekranda 10 çıksın. Hangi sayıyı verelim?',{prg:['def iki_kat(x):','    return x * 2','print(iki_kat({0}))'],dogru:['5'],sec:['10','5','2'],tip:'Kaçın iki katı 10?',neden:'5 girdi, 10 geri geldi.'}),
 ke('return','Sonucu çağıran yere geri verir. O sonuçla hesap yapabilirsin.',{dun:'kutu',kutu:['a'],prg:['def iki_kat(x):','    return x * 2','a = iki_kat(4)','print(a)']}),
 so('topla 5 geri verdi, 1 ekledik. Ekranda ne yazar?',{prg:['def topla(a, b):','    return a + b','print(topla(2, 3) + 1)']},['5','6','2 3 1'],1,'topla(2, 3) yerine 5 gelir, 5 + 1 = 6.',{sabit:1,tip:'Önce topla ne verir?'}),
 so('Bu kez fonksiyon yalnız gösteriyor. Sonucuna 1 ekleyebilir miyiz?',{prg:['def uc_kat(x):','    print(x * 3)','print(uc_kat(4) + 1)']},[['evet','Evet'],['hayir','Hayır']],1,'print ekrana yazdı ama geriye bir şey vermedi.',{sabit:1,tip:'return var mı?'}),
 o1('13 çıkmalı. Sonucu geri veren kelimeyi koy.',{prg:['def uc_kat(x):','    {0}','print(uc_kat(4) + 1)'],dogru:['return x * 3'],sec:['print(x * 3)','return x * 3','return x + 3'],tip:'Göstermek yetmez, geri vermeli.',neden:'12 geri geldi, 1 eklendi: 13.'}),
 o1('Kapı “Bekle” desin. Hangi boyu verelim?',{boss:true,prg:['def kapi(boy):','    if boy >= 120:','        return "Bin"','    return "Bekle"','print(kapi({0}))'],dogru:['110'],sec:['130','110','120'],tip:'Koşul yanlış olsun ki alttaki return çalışsın.',neden:'110 yetmedi, “Bekle” geri geldi. return çalışınca fonksiyon biter.'})]});

dersYaz('u7l4',{v:2,title:'Görev: Robot kumandası',gorev:{h:'Robot kumandası',p:'Kumandanın düğmeleri boş kaldı. Her düğmeye bir komut yaz, robotu depodan çıkar.',son:'Kumanda çalışıyor, robot depodan çıktı!'},ogren:[['kumanda','Düğmeye komut'],['paket:ileri','ileri(3)'],['paket:don','don("sag")']],ex:[
 o1('ileri düğmesi: robot 3 kez “vın” desin.',{prg:['def ileri(m):','    for i in range(m):','        print("vın")','ileri({0})'],dogru:['3'],sec:['2','3','"vın"'],tip:'m kaç kez döneceğini söylüyor.',neden:'ileri(3): üç vın!'}),
 o1('Dönüş düğmesi hata veriyor. Onar.',{prg:['def don(yon):','    print("Dönüyor:", yon)','don({0})'],dogru:['"sag"'],sec:['sag','"sag"','yon'],tip:'Yön bir yazı.',neden:'Tırnak gelince robot anladı.'}),
 so('ileri(2) ve ileri(3) çağrıldı. Toplam kaç adım?',{prg:['def ileri(m):','    for i in range(m):','        print("vın")','ileri(2)','ileri(3)']},['3','5','6'],1,'2 + 3 = 5 vın.',{sabit:1,tip:'İki çağrıyı topla.'}),
 o1('Toplam yol 50 cm olsun.',{prg:['def yol(adim):','    return adim * 10','print(yol(2) + yol({0}))'],dogru:['3'],sec:['5','3','30'],tip:'yol(2) kaç eder? Kalanı bul.',neden:'20 + 30 = 50.'}),
 {t:'oyna',boss:true,q:'Kumandan hazır. Robotu depodan çıkar!',sahne:'iso',harita:['.#*','R..','.#.'],yon:1,en:6,tip:'Önce yolu parmağınla çiz.',neden:'Bütün düğmeler çalışıyor, robot dışarıda!',sv:[{harita:['.*','R.'],yon:1,en:4},{},{harita:['..#*','R#..','....'],yon:0,en:10}]}]});

kupaYaz('u7',[
 so('Bu program ne yazar?',{prg:ZP.concat('print("Son")')},['Hop! ve Son','Yalnız Son'],1,'zipla çağrılmadı.',{tip:'Çağrı var mı?'}),
 o1('Robot 3 kez hoplasın.',{sus:1,prg:ZP.concat('for i in range({0}):','    {1}'),dogru:['3','zipla()'],sec:['zipla','3','zipla()','2'],tip:'Parantezle çağır.',neden:'Üç hop!'}),
 so('kare(4) ne yazar?',{prg:['def kare(n):','    print(n * n)','kare(4)']},['8','16','44'],1,'4 × 4 = 16.',{sabit:1,tip:'n yerine 4.'}),
 {t:'oyna',q:'Makinenin kuralını bul.',sahne:'fonk',kural:'x * 2',secim:['x * 2','x + 2','x + 4'],tip:'İki sayı dene.',neden:'İki katı.'},
 {t:'sor',q:'Sonucu geri veren kelime hangisi?',res:'geriver',mono:true,opts:['return','print','def'],a:0,neden:'print yalnız gösterir.'},
 o1('Ekranda 21 çıksın.',{boss:true,sus:1,prg:['def uc_kat(x):','    {0} x * 3','print(uc_kat({1}))'],dogru:['return','7'],sec:['7','return','21','def'],tip:'Kaçın üç katı 21?',neden:'7 × 3 = 21.'})]);

CIZGI.ekle({
u7l1:['lab',['Aynı satırları yazmaktan sıkıldım!','tuh','sleep','s',['ekran 250 1.15']],['Kendi komutumu yapayım!','oldu','cheer','s',['paket:zipla 200 1 zip','robot 312 .9 - 104']]],
u7l2:['lab',['Herkese “Selam Ali” diyor!','hop','think','s',['robot 206 .95','mesaj_ 312 .8 zip']],['İsmi biz verelim!','tik','cheer','s',['giris 190 .85 zip','paket:selamla 306 .95 zip']]],
u7l3:['lab',['Sonuç nereye gitti?','hop','think','s',['paket:topla 250 1.15']],['Bana geri versin!','vij','cheer','s',['geriver 250 1.2 zip']]],
u7l4:['atolye',['Kumandanın düğmeleri boş!','tuh','wow','s',['kumanda 206 1 tit','robot 312 .85']],['Hepsine komut yazalım!','tik','cheer','s',['paket:ileri 196 .9 zip','paket:don 310 .9 zip']],'Robotu depodan çıkar!']});
})();
