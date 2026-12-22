# Gece çalışması raporu (21-22 Aralık 2026)

Dal: `claude/gece-iyilestirme` · `main`'e ve kullanıcılara dokunulmadı. Her gönderim "Anka TEST" APK'sı üretir (Releases › `apk-test`).

## Yapılanlar

### 1. Hata avı
Otomatik tarayıcıyla taranan yerler:
- 81 dersin 546 alıştırması tek tek açıldı: hata yok.
- Doğru cevap ekranda gerçekten tıklandı (mc, boşluk doldurma, satır, sıralama, resme dokunma): hepsi doğru sayılıyor.
- Bütün dersler, 20 kupa sınavı, alıştırma, hata avı, günün bulmacası, hızlı tur ve üç alanın seviye sınavı baştan sona bitirildi: hata yok.
- 30 laboratuvar bölümü açılıp rastgele sürükle-bırak yapıldı: hata yok.
- 4 farklı ekranda 1600 rastgele dokunma: hata yok.
- Dosyadan açılış (USB, file://): sorunsuz.

Düzeltilen hatalar:
- **Titreşim:** Tarayıcıda, kullanıcı ekrana dokunmadan titreşim çağrılıyordu ve konsola 18 hata düşüyordu. Artık ilk dokunuşu bekliyor. APK'daki Haptics yolu değişmedi.
- **"Okula hazırlanma" sorusu (Algoritma ünitesi):** Satırlar "1" / ". Uyan" diye ikiye bölünüyor, numara iki kez görünüyordu. Düzeldi.
- **320 px telefonlar:** "Proje hakkında" kartı ve gizlilik sayfasındaki uzun GitHub bağlantısı ekrandan taşıyordu; Atölye, Laboratuvar ve Deney defteri sayfaları da başlık ve "Günün bulmacası" kartı yüzünden 1 px yana kayıyordu. Düzeldi.
- **Yazdırma (web):** Her öğretmen etkinlik kâğıdı 3 sayfa çıkıyordu (1 kâğıt + 2 boş sayfa). Başarı sertifikası ise iki sayfaya bölünüp ortadan kesiliyordu. İkisi de artık tek sayfa. Bunu denetleyen bir test de eklendi.
- **Yazdırma (Android uygulaması):** Android WebView `window.print()` desteklemediği için APK'da "Yazdır" düğmeleri hiçbir şey yapmıyordu. Artık Android'in yazdırma ekranı açılıyor: yazıcıya gönderilebilir ya da PDF olarak kaydedilebilir. Yeni APK kurulmadan, yalnızca otomatik güncellemeyle yeni dosyaları almış eski uygulamalarda "Uygulamayı güncelle" mesajı çıkıyor.
- **Robot ızgarası:** Yıldızın olduğu sütun diğerlerinden geniş çiziliyordu. Sütunlar artık eşit.
- **Ders sonu ekranı:** Anka, boyutunu belirleyen kural hiç işlemediği için hep 190 px çiziliyordu. Yatay ekranda "Kusursuz ders!" yazısının üstüne biniyor, dikeyde ayakları başlığa değiyordu. Artık kendine ayrılan alana sığıyor.
- **Uzun isimler:** Boşluksuz uzun bir ad (24 harf) yazılınca sertifika ve "Yazdır" düğmesi ekrandan taşıyor, 320 px telefonda ana sayfadaki Anka balonu da taşıyordu. Artık ad satıra kırılıyor.
- **Kapalı düğmeler:** Renkli düğmeler kapalıyken de renkli kalıyordu (stil sırası yüzünden). Mağazada kalpler doluyken "Dolu", taş yetmeyince fiyat düğmesi ve "kalbin kalmadı" penceresindeki satın alma düğmesi basılabilir gibi duruyordu. Artık soluk bej görünüyorlar.
- **"Sıradaki derse dön" oku:** Uygulama Öğren dışında bir sayfada açılınca (ör. Profil) sağ alttaki ok o sayfada asılı kalıyor, dokununca hiçbir şey yapmıyordu. Artık yalnızca Öğren sayfasında görünüyor.
- **Yuva oyunları:** Dar ekranda oyun adı iki satıra kırılıyordu. Düzeldi.
- **Uzaktan duyurular:** `live.json` ile gönderilen duyurular hiç görünmüyordu: kod, artık var olmayan bir sayfa öğesine ekliyordu. Artık Öğren sayfasının en üstünde görünüyor, kapatılabiliyor. Şerit rengi de koyulaştırıldı, yazı okunuyor.
- **Bozuk kayıt:** Telefondaki kayıtta bir alan bozulursa (ör. `done:null`) uygulama açılışta çöküyor, boş ekranda kalıyordu. Yükleyici bozuk alanları onarmak için bir yedek tutuyordu ama o yedeği de kayıtla eziyordu. Düzeldi; bunu denetleyen bir test eklendi.
- **Açılış ekranı:** Uygulamadaki logo ekranını kaldıran kod `main.js`'in sonundaydı. Açılışta herhangi bir hata olursa (yukarıdaki bozuk kayıt gibi) çocuk logoda sonsuza dek takılı kalıyordu. Artık 6 saniye sonra her durumda kalkıyor. Normal açılış değişmedi (yine 0,7 saniye).
- **Kalp yenilenmesi:** Tabletin saati ileri alınıp geri getirilirse kalp sayacı gelecekte kalıyor, kalpler günlerce yenilenmiyordu. Düzeldi; yuvadaki açlık sayacına da aynı koruma eklendi. (Seri, seri koruyucu ve gün geçişi senaryolarını da denedim; onlarda sorun yok.)
- **Hazine sandığı:** "Aç" düğmesine yarım saniye içinde birkaç kez dokunulunca ödül her dokunuşta veriliyordu (15 taşlık sandıktan 45 taş). Artık bir kez veriliyor; bunu denetleyen bir test eklendi. (Mağaza, kalp satın alma ve görev ödüllerini de aynı açıdan denedim; onlarda sorun yok.)
- **Hızlı tur:** Uygulama arka plana atılınca (bildirime bakmak, telefon çağrısı) 60 saniyelik süre işlemeye devam ediyor, dönünce tur bitmiş oluyordu. Artık süre arka planda duruyor. Derslerdeki 10 saniyelik "hızlı kaydır" oyununda da öyle (yuva oyunları zaten duruyordu).
- **Hata defteri:** Bir soru canlı içerikte değiştirilip silinirse, defterde sayılmaya devam ediyordu; çocuk bütün hatalarını düzeltse bile "Defterinde 2 soru kaldı" yazıyordu. Artık yalnızca var olan sorular sayılıyor. Profildeki "Bitirilen ders" sayısı da aynı nedenle 83/81 gibi görünebiliyordu; düzeldi.
- **Sesli okuma (Android):** Telefonda Türkçe ses paketi ya da metin okuma motoru yoksa hoparlör düğmesi hiçbir şey yapmıyordu. Artık bir kez "Telefonunda Türkçe ses yok. Telefon ayarlarında 'Metin okuma' bölümünden Türkçe sesi indirebilirsin." diyor. (Eklentinin kaynak kodundan hangi hatalarda reddettiğini doğruladım; sahte eklentiyle denedim, gerçek telefonda denenmedi.)
- **Kar/konfeti efekti:** Efekt kapandıktan sonra ekran döndürülünce hata veriyordu. Düzeldi.
- **"Hangi satır yanlış?" alıştırmaları:** Renklendirilmiş kod satırları ızgarada parçalara ayrılıyordu: "4 kez tekrarla:" satırı "4" / "kez tekrarla" / ":" diye üç satır görünüyordu. 34 alıştırmadaki 107 satırın 48'i böyleydi. Artık her satır tek parça.
- **Gece yarısı:** Gece yarısından önce başlayıp sonra biten ders, puanını dünün günlük hedefine yazıyordu; bugünün hedefi boş görünüyordu. Artık bitiş anındaki güne yazılıyor (seri hesabı değişmedi).
- **Eski tabletler (güncellenmemiş Android WebView, Chrome 108 öncesi):** Ekran yüksekliği için kullanılan `dvh` birimini tanımayan WebView'de Anka'nın yuvası bomboş görünüyordu (yükseklik sıfıra düşüyordu), ders ve sayfa düzeni de kayıyordu. Bu birimi kullanan 30 kurala `vh` yedeği eklendi; eski WebView benzetimiyle denendi, yeni cihazlarda görünüm aynı. `color-mix` ve `:has` olmadan da ekranlar düzgün.
- **Üst çubuk:** Chrome 111 öncesi WebView'de üst çubuğun arka planı saydam kalıyor, kaydırınca içerik arkasından görünüyordu; düz renk yedeği eklendi. Büyük yazı tipinde (ya da çok büyük taş/seri sayısında) kalp sayısı sağdan taşıp görünmüyordu; artık gerekirse "#BilimKıvılcımı" yazısı kısalıyor, sayılar hep görünüyor. %150 yazı boyutu benzetiminde yuva, mağaza, profil ve alıştırmaların çoğu sığıyor; soru balonundaki uzun kelimeler artık hoparlör düğmesini ekrandan itmiyor. Uzun kod satırları (23 alıştırma) %150'de kırılmadan yana kayıyor; kod olduğu için bilerek bölmedim.
- **Çok eski WebView (Chrome 88 öncesi):** Chrome 80 öncesinde uygulamanın kodu hiç çalışmıyor, boş ekran kalıyordu; 80–87 arasında da ders ekranı açılmıyor, yuva ve robot ızgarası bozuk çıkıyordu (benzetimle gördüm). Artık Anka'lı bir "Bir güncelleme gerekiyor" ekranı çıkıyor ve Play Store'dan *Android System WebView* ile *Chrome*'un güncellenmesini söylüyor.

### 2. Yatay telefon ve tablet
Uygulamanın ekran yönü kilitli değil, ama yatay telefonda ve 1024×600 gibi kısa yatay tablette birçok ekran sığmıyordu. Hepsi yatay ekran testiyle de korunuyor.
- **Ders ekranı:** Üst çubuk, konuşma balonu ve alt düğme alanı yüksekliğin üçte ikisini kaplıyordu; robot ızgarası ve devreler kesiliyordu. Artık bunlar küçülüyor, robot ızgarası ekrana sığıyor.
- **Ana sayfa:** Yapışkan ünite başlığı yolun üçte birini örtüyordu; yatayda inceliyor.
- **Tanışma:** "Ne öğrenmek istersin?" adımında yalnızca Yazılım görünüyor, Mekanik ve Elektronik aşağıda gizli kalıyordu. Seçenekler artık yan yana.
- **Açılır pencereler:** Açılır pencerelerde Anka ve boşluklar küçüldü, düğmeler görünür alanda kalıyor.
- **Yuva oyunları:** Oyun alanı ekrandan taşıyordu; sepet görünmüyor, tuval dokunmayı yakaladığı için sayfa da kaydırılamıyordu. Kısa ekranlarda oyun artık tam ekran açılıyor. Oyun görünmeyen bir alanda açılırsa her karede hata atan çizim döngüsü de düzeldi.
- **Laboratuvar:** Deney alanı görev kartı ile araç şeridi arasında pul kadar kalıyordu. Artık deney sağda tam yükseklikte, görev ve araçlar solda.

### 3. Otomatik testler
- `tests/` klasöründe 23 Playwright testi var (telefon ve masaüstü boyutunda toplam 30 çalıştırma, hepsi geçiyor): veri doğrulama, alıştırmalar, doğru cevaplar, bütün derslerin bitirilmesi, seviye sınavı, kod satırlarının tek parça görünmesi, kaldıraç/devre klavye kullanımı, kalp bitince durma, sayfalar, laboratuvar, rastgele dokunma, yazdırma, uzaktan duyuru, bozuk kayıt, sandık ödülü, açılış ekranı yedeği, eski WebView uyarısı, 320 px taşma, klavye odağı ve yatay ekran.
- `tests/veri-dogrula.js`: cevap anahtarı şık aralığında mı, aynı metinli şık var mı, eşleştirme belirsiz mi, robot bulmacası verilen blok sayısıyla çözülebiliyor mu?
- `.github/workflows/test.yml`: testler her gönderimde GitHub'da çalışıyor (yaklaşık 3 dakika). APK derlemez, sürüm yayınlamaz.

### 4. Dersler daha eğlenceli
- "Biliyor muydun?" bilgileri alan başına 4'ten 14'e çıktı (Harezmî, Ada Lovelace, Hatay'daki Titus Tüneli, Arduino, LED...). Hepsi bir kez görünmeden aynısı tekrar gelmiyor.
- 3, 5 ve 8 doğru kombolarında her seferinde aynı cümle yerine 3 farklı cümle var.
- **Yeni "küllerinden doğ" anı:** Yanlıştan hemen sonra doğru yapan çocuğa Anka "Gördün mü? Küllerinden doğdun!" gibi cümleler söylüyor.
- **Otonom robot dersi:** Etkileşimli alıştırması olmayan tek dersti. "Otonom mu, sürücülü mü?" kutulara ayırma alıştırması eklendi.
- Derste 5 ya da daha fazla doğru serisi yapan çocuk, ders sonu ekranında "En uzun seri: 7 doğru" şeridini görüyor.
- Ünitenin son dersi bitince ders sonu ekranında "Ünite bitti! Kupa sınavı açıldı" şeridi çıkıyor; çocuk yolda kupanın açıldığını kaçırmıyor.
- Ders sonundaki seri şeridi kilometre taşlarını kutluyor: "7 gün seri · Tam bir hafta!", 30 günde "Koca bir ay!", eski rekor geçilince "Yeni rekor!".
- Ana sayfada Anka, günün ilk ziyaretinde saate göre "Günaydın!" ya da "İyi akşamlar!" diyor.
- Art arda ikinci yanlışta "Doğru cevap:" yerine Anka cesaret veriyor, doğru cevap altında "Doğrusu:" ile yazıyor.

### 5. Performans ve erişilebilirlik
- **Pil:** Anka'nın SVG animasyonları boşta bile her karede yeniden yerleşim yaptırıyor. Artık ekranda görünmeyen (kaydırılıp geçilmiş) Anka'lar duruyor, ekrana gelince kaldığı yerden devam ediyor. 14 Anka'lı Mağaza boştayken işlemci yükü saniyede 378 ms'den 227 ms'ye indi (son ölçüm, `main` ile karşılaştırmalı; ders açıp kapamak da 358 → 305 ms). Ders ekranı açıkken arkada örtülü kalan sayfanın Anka'ları da duruyor (ders sırasında saniyede 198 → 116 ms). Görünen Anka'ya dokunulmadı. Daha fazlası için Anka'nın animasyonlarını SVG dışına taşımak gerekir; bu, gece için riskli bulduğum daha büyük bir iş.
- **Açılış hızı:** Yol haritasındaki çizgiyi çizen kod, her ünite için sil-ölç-ekle yaparak tarayıcıyı defalarca bütün sayfayı yeniden yerleştirmeye zorluyordu; artık ölçümler ve eklemeler toplu yapılıyor (çizgi birebir aynı, karşılaştırarak doğruladım). Gece içinde eklediğim "ders açıkken arkadaki Anka'lar dursun" kuralı ise `body:has()` seçicisi yüzünden açılışı yavaşlatıyordu; ölçümle yakalayıp sınıfla değiştirdim. Son durumda 6 kat yavaşlatılmış işlemcide (ucuz tablet) açılıştaki stil hesaplama `main`'e göre 819 → 690 ms, toplam işlemci süresi 3885 → 3775 ms (5 ölçümün ortancası).
- Açılışta yüklenen görseller 552 KB'tan 57 KB'a indi (`logo.png` 401→34 KB, `anka-bas` 151→23 KB, JPG'ye çevrildi). Güncelleme paketi de küçüldü.
- **Koyu tema:** Atölye ve Görevler başlıkları neredeyse okunmuyordu (kontrast 2.8). Artık 6.5.
- **Mağaza:** Seçili sekmenin yazısı silikti (koyu temada 1.97). Düzeldi.
- Su tankı ve Mancınık kartlarında, koyu temadaki ünite bandında ve mağaza etiketlerinde kontrast WCAG AA seviyesine çıktı.
- Kilitli deney kartlarının yazısı soluktu (kontrast 2.6); artık okunuyor (5.0). Koyu temada bu kartlar artık koyu: karanlık ekranda göz almıyor. Otomatik erişilebilirlik denetiminde (axe, WCAG AA) 11 sayfada ve 9 ayrı durumda (açılır pencereler, cevap geri bildirimi, ders sonu, deney, tanışma), açık ve koyu temada hiç ihlal kalmadı.
- Ünite rehberi düğmesine ekran okuyucu adı eklendi. Eşleştirme alıştırmasında eksik olan "Sesli oku" düğmesi eklendi; artık bütün alıştırma türlerinde var.
- Ders ilerleme çubuğu ekran okuyucuya kaçta kaç olduğunu söylüyor (önceden yalnızca "Ders ilerlemesi" diyordu). Kalp ve hızlı tur süresi de okunuyor ("5 kalp", "59 saniye kaldı"). Cevaptan sonraki "İşte bu!" / "Doğru cevap: …" geri bildirimi artık ekran okuyucuya duyuruluyor.
- **Ders ve deney ekranı (klavye ve ekran okuyucu):** Ders ya da laboratuvar deneyi açıkken Tab tuşu ve ekran okuyucu, arkada kalan ana sayfada geziniyordu. Artık arka sayfa devre dışı kalıyor, odak derse ya da deneye geçiyor.
- **Açılır pencereler (klavye):** Tab tuşu pencerenin arkasındaki sayfaya kaçıyordu; artık pencerenin içinde dönüyor. Pencere kapanınca odak, pencereyi açan düğmeye dönüyor (derste ise dersin içine).
- **Kaldıraç ve devre alıştırmaları (klavye):** Kaldıraçtaki deliklere ve devredeki yuvalara Tab ile gelip Enter'a basınca hata atılıyor, kaldıraç alıştırması klavyeyle hiç oynanamıyordu (SVG öğesinde `.click()` yok). Düzeldi. Bütün alıştırma türlerini yalnızca klavyeyle tek tek denedim; diğerleri çalışıyor.
- Derste Tab ile bir şıkka gelip Enter'a basınca şık seçiliyor (önceden doğrudan "Kontrol et" çalışıyordu). Fareyle kullanım değişmedi.
- Derste şıklara uzun basınca yazı seçilip menü açılmıyor (çocuklar sık uzun basar). Soru metni seçilebilir kalıyor.
- Öğretmen sayfasındaki öğrenci kodu kutusunda ve derslerdeki yazma kutusunda telefon klavyesinin otomatik düzeltmesi kapalı; kodlar ve cevaplar bozulmuyor.
- Masaüstünde iki kez görünen "Anka'nın yuvası" bağlantısı teke indi. Profilde "Deneyim puanı (DP)" yazısı üç satıra taşmıyor.

## Senin bakman gerekenler
- **Canlı içerik:** "Okula hazırlanma" düzeltmesi yerleşik ders verisinde. Bu dersi yönetici panelinden düzenleyip yayınladıysan, yayındaki eski sürüm görünmeye devam eder. Yönetici panelinden o soruyu kontrol et.
- **Kullanılmayan görseller:** `img/ekran-laboratuvar.jpg`, `ekran-mancinik.jpg` ve `ekran-yol.jpg` (220 KB) kodda hiçbir yerde kullanılmıyor ama APK'ya ve güncelleme paketine giriyor. Canlı içerikte de kullanılmıyorsa silinebilir. Silmedim.
- **Büyük yazı tipi (karar senin):** Android'de sistem yazı boyutu büyütülmüşse WebView uygulamadaki yazıları da büyütür (`textZoom`). Kodda buna dair bir ayar yok, yani büyük yazı tipli tabletlerde bazı ekranlar sıkışabilir. `MainActivity`'de `getBridge().getWebView().getSettings().setTextZoom(100)` ile sabitlenebilir, ama bu, görme güçlüğü olan çocukların seçtiği büyük yazıyı da yok sayar. Erişilebilirliği etkilediği için dokunmadım; bir tablette sistem yazı boyutunu en büyüğe alıp bakmanı öneririm.
- Bu rapor dosyası (`docs/gece-raporu.md`) yalnızca bilgi için. `main`'e almadan önce silebilirsin.
- **Telefonda denenecek:** Test APK'sında gerçek telefonda şunları dene; ben yalnızca derlendiğini ve tarayıcıdaki mantığı doğrulayabildim:
  - Yazdırma: Öğretmenler için › bir ders planı › Etkinlik kâğıdını yazdır, ve Profil › Sertifika.
  - Sesli okuma uyarısı: Türkçe sesi olmayan bir telefonda hoparlör düğmesi.

## Nasıl denenir
1. GitHub › Releases › `apk-test` sayfasından "Anka TEST" APK'sını telefona kur. Asıl uygulamanın yanına ayrı kurulur.
2. Beğenirsen `claude/gece-iyilestirme` dalını `main`'e birleştir. Ancak o zaman kullanıcılara gider.
