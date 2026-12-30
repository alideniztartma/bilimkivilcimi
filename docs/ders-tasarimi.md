# Yeni ders akışı (v2)

Eski derslerde her soru başka bir oyun ve başka bir konuydu; yeni fikir bir kez yazıyla anlatılıp geçiliyordu. Çocuk altı oyunun düğmelerini öğreniyor, konuyu az tekrar ediyordu. Yeni akışta **ders tek bir fikri, birkaç dakikada, çok kısa adımlarla öğretir.**

## Aldığımız ilkeler
Duolingo, Brilliant ve Khan Academy Kids'in herkese açık yazılarından yalnız ilkeler alındı; görünüş, karakter ve metin alınmadı.
1. **Tek küçük hedef.** Dersin başında tek cümle: "Kutuyu kim çeker?"
2. **Önce yap, sonra adını duy.** İlk adım okumak değil, bir şeye dokunmak. Adı (kelime kartı) ancak gördükten sonra gelir.
3. **Tahmin et, sonra gör.** Çocuk sonucu seçer, sahne oynar, gerçek gözünün önünde olur. Açıklama tek cümle.
4. **Aynı fikir, küçük değişiklik.** Aynı sahne üst üste gelir; her seferinde tek bir şey değişir (taban aynı, pil aşağı indi).
5. **Yanlış geri gelir.** Yanlış yapılan adım dersin sonunda "Bir daha bakalım" diye döner. Önceki derslerden bir soru "Hatırlıyor musun?" diye karışır.
6. **Az yazı.** Okuyamayan çocuk resim, hareket ve sesle de anlar.
7. **Güzel son.** Son adım öğrenilenin hepsini ister (boss). Bitişte dersin iki üç kelimesi resmiyle durur.

## Dersin iskeleti (uzunluk konunun zorluğuna göre, 5-14 adım)
**Uzunluk ölçüsü (30 Aralık 2026):** Aynı şeyi ikinci kez soran adım yazılmaz. Çocuğun günlük hayattan bildiği kolay fikir (itmek, yuvarlanmak, aç-kapa) 5-6 adım. Bir yeni kural getiren ders 6-8. Birkaç kuralı ya da hesabı birleştiren zor ders 8-11. İlk Adım dersi en çok 8. Bir adımı silince çocuğun öğrendiği bir şey eksilmiyorsa o adım fazladır. Yanlış yapan çocuk için tekrar zaten sonda geri gelir.
Cevap paneli `PANEL_SURE` (js/ders-ayar.js, 450 ms) sonra yumuşakça gelir; çocuk önce sonucu görür, uzun canlandırmanın bitmesini beklemez: `sor`da sahne arkada oynar, `oyna`da sonuç kesinleşince (sahnenin kopyası ileri sarılır) beklenmez. Yeni sahnede `bitti` süre beklese de sorun değil, ama başarı başka dokunuş gerektirmeden gelmeli.
1. `oyna` kolay: hemen bir şey yap. 2. `sor` ya da ikinci `oyna`: aynı sahnede bir değişiklik. 3. `kelime`: yaptığının adı. 4-5. `sor`, `sor`: iki farklı durum, cevapları farklı. 6. Hızlı resimli adım (`evet`, `sec`, `topla`). 7. `oyna` biraz zor (`sv`). 8. Gerekirse ikinci `kelime` ve hemen ardından onu kullanan `sor`. 9-10. `sor`/`oyna`: işin ince noktası, sık yapılan yanılgı. 11. `boss:true` `oyna`: hepsi birlikte.
Görev dersleri (`...g`) ünitedeki fikirleri karıştırır, `gorev:{h,p,son}` hikâyesi vardır, 8-10 adımdır, yeni kelime öğretmez.

## Kurallar (tests/veri-dogrula.js denetler)
- `dersYaz('mk02',{v:2,title?,is:'Kısa iş cümlesi',ogren:[['resim','Kelime'],...2-3],ex:[...]})`, dosya `js/u/<ünite>.js`, index.html'de ders-yazilim.js'ten sonra. Ders kimlikleri değişmez.
- Soru en çok 12 kelime, tercihen 5-9. `neden` ve `tip` tek kısa cümle. `kelime.p` en çok 14 kelime. Şık 1-4 kelime.
- En çok 3 `kelime`, `info` yok, en az 2 `sor`. Son adım `boss:true`. Derste en çok 5 ayrı oyun; ideali 1-3 sahne.
- `sor` cevapları hep aynı şıkta olmasın. Çeldirici gerçek yanılgı olsun.
- Ünitenin kupası (`kupaYaz`) yalnız derslerde öğretileni sorar.
- Sen dili, sıcak ve sade Türkçe. Uzun tire, emoji, ünlem yığını yok. İlk Adım'da soru en çok 6 kelime, sayı ve hesap yok.
- Her bilgi, cevap ve sahnedeki fizik doğru olmalı. Hesabı sahnenin kodundan doğrula.

## Türler
Eski türler duruyor (docs/oyunlu-ders-rehberi.md). Yeniler:
- `sor` `{t:'sor',q,sahne,<sahne ayarı>,kur:['r0'],oynat:['git'],opts:['A','B'] | [['resim','Yazı'],...],a,neden,tip,sure:1500,kes:216,sabit:1}`
  Sahne `kur` tuşlarıyla hazırlanır ve durur. Cevaptan sonra `oynat` tuşlarına basılır, `sure` kadar izlenir, son görüntüde donar. Tuş adları sahnenin `dokun`undaki `data-k` adlarıdır. `kes`: alttaki düğme tepsisini gizlemek için gösterilen yükseklik. `opts` yerine `yer:[[x,y,'Ad',yarıçap]]` ile sahnenin içine dokunulur. `sabit:1` şıkları karıştırmaz (Sola/Durur/Sağa, Evet/Hayır). Sahnesiz de olur: `code:'...'`, `res:'resim'`, `mono:true`.
- `kelime` `{t:'kelime',ad:'Kuvvet',p:'Bir şeyi iten ya da çeken etkidir.',sahne...,kur,oynat,sure}` ya da `res:'resim'`. Sahne kendi kendine döner durur.
- `oyna` `sahne:'topla'` `{liste:[['resim','Ad',1],['resim','Ad',0,'Neden olmadığı']],...}` 4-6 eşyadan uyanları bul.

## Sahne yazmak
`OYN.ad={H,ip,coz(ex)→[tuşlar],bas(ex)→durum,ciz(s,ex)→svg,dokun(s,k,A,ex,B),bitti(s,ex),hareket(svg,s,dt,A,ex),parmak(s,ex,m)}`. Genişlik 360. Çizim yardımcıları `OC` (js/oyun-cizim.js), resimler `RES` (100×100, merkez 0,0). Arka plan `dunya(H,zemin,'bahce|atolye|saha|lab|gece')`: telefonda sahne boşluğa yayılınca üst ve alt renkler bundan alınır. `A.yanlis(söz)` yanlış denemeyi sayar, `A.de(söz)` bilgi verir. `ex.izle` ya da `A.izle` izletme modudur. Yeni sahne ünitenin kendi dosyasına yazılır, başka ünite de kullanabilir.
**Ad çakışması:** sahne ayarlarına sorunun kendi alan adlarını verme (`t q a p ad tip neden opts yer kur oynat sure kes sabit boss sv res code id ui field sahne`). Boş adım için `null` yalnız `prg` ve `cift` içinde yayın kopyasında korunur. Canlandırma sürerken `s.mesgul=true` yap: testler ve oynatıcı buna bakar, dokunuş boşa gitmez.
Aynı görünüş dili: 3 kalınlıkta koyu dış çizgi, GK renkleri, ışık sol üstten. Anka'nın çizimi değişmez.

## Deneme
Kayıtlar: `v:2` dersin eski yanlışları ilk açılışta arşive geçer (js/core.js, `S.yeniDers`), ders kimliği, puan, seri ve kupalar değişmez.
Her ders telefon boyutunda baştan sona oynanır, her adımın önce ve sonra resmine bakılır: taşma, üst üste binme, yanlış cevap gösterimi, sahnenin sorulan şeyi gerçekten gösterip göstermediği.

## Çizgi roman görünüşü (js/cizgi.js)
Ders akışı aynı kalır (tahmin et, gör; yanlış sonda döner), yalnız ders ekranı çizgi roman gibi giyinir. `v:2` derslerin hepsi böyledir.
- **Tasarım dili bozulmaz:** renkler GK ve css değişkenlerinden, yazılar Zilla Slab ve Manrope, düğmeler, ilerleme çubuğu, geri bildirim paneli ve Anka uygulamanınki. Yeni renk ya da yazı tipi eklenmez.
- **Açmak:** ünite dosyasının sonunda `CIZGI.yaz('mi2',{kare:[{ic:()=>svg,soz,yer,kuy,ses},{...}]})`. İki kare: önce sorun, sonra bugünkü iş. `ic` 360×190 (üstte 36 birim gökyüzü payı), zemin 150'de. Söz en çok 4 kelime. `kuy` balon kuyruğu `sol|sag`, `ses` CIZGI.SES adı.
- **Kolay yol:** `CIZGI.ekle({ek07:['lab',['Söz!','tuh','sad','s',['lamba 200 .9 tit','pil 300 .7']],['Söz!','oldu','cheer','s',[...]],'Görev altyazısı'?]})`. Biçimin anlatımı ve 66 örnek js/cizgi-acilis.js içinde. Görev derslerinde (`gorev`) son alan tek cümlelik altyazıdır.
- **Hareketler (js/cizgi-canli.js):** parçalar ağırlığına göre sırayla gelir, Anka tepki verir, toz, kıvılcım ve kâğıt saçılır. Hiçbiri dokunmayı ya da paneli bekletmez.
- **Başla** açılış bitmeden açılmaz.
- **Ses yazıları:** sahne `A.ses('thud')` deyince `SOZ[sahne].thud` kareye yazıyı düşürür ve kendi sesini çalar. Yeni sahne için bir satır ekle; yoksa genel karşılığı kullanılır. Yazı, sorulan şeyi bir saniyeden uzun kapatmaz.
- **Bitiş sayfası** çocuğun oynadığı üç sahnenin son halinden kurulur.
- Bütün sesler `seReady()` üzerinden geçer: "Ses efektleri" kapalıysa çalmaz. "Hareketi azalt" açıksa sarsıntı, ışın ve hız çizgisi olmaz.

## Son eklenen kurallar
- **`izlet(L)`** (js/oyun-turler.js): her ünite dosyası başında `dersYaz`/`kupaYaz`'ı sarar, `sor` ve `kelime` sahnelerine `izle:1` koyar. Sahne `ex.izle` görünce tuşlarını çizmez, yalnız oynar.
- **`elle:1`** sahneye yazılırsa sonuç çocuğun elindedir (js/u/u10.js `kosu`): sahne ileri sarılıp önceden "doğru" denmez, azaltılmış harekette de hızlanmaz. `data-an` taşıyan tuş basar basmaz çalışır.
- **Gerçek kod sahneleri:** `ekran` (js/u/u5.js), `tren` (js/u/u8.js, listeler), `pano` (js/u/ek6.js, Arduino). Programı uygulamanın kendi yorumlayıcısı çalıştırır, sonuç elle yazılmaz.
- Derslerden çıkan eski soru türlerinin örnekleri `tests/eski-turler.json` içindedir; türler içerik düzenleyici için çalışmaya devam eder.
- **Hız ve açılışlar tek yerde:** `js/ders-ayar.js`. `DERS_HIZ` sahneleri, adım geçişlerini ve açılışı hızlandırır (`sure` ve `ara` ilk hıza göre yazılır, kendisi bölünür), `PANEL_SURE` doğru/yanlış paneli, `MEYDAN_SURE` büyük meydan okuma ekranı.
- **Açılış:** `ACILIS.kapali` içindeki ders doğrudan soruyla başlar (her ünitede 1-2 ders). Biçimler sırayla değişir: `iki`, `merak`, `tek`, `serit`; derse özel biçim `ACILIS.bicim`.
- **Seçme soruları** (`TEK_SECIM`, js/learn.js): dokunmak cevaptır, "Bakalım" düğmesi yoktur. Dizme, yazma ve birden çok seçimde düğme kalır.
