# #BilimKıvılcımı

**Hatay'daki çocuklar için ücretsiz bilim ve kodlama sitesi.** Bir [Antioch Rising #10947](https://github.com/alideniztartma) projesi.

Öğrenciler maskotumuz **Anka** ile oyun oynar gibi kodlama öğrenir, laboratuvardaki deney oyunlarını oynar, sonuçları deney defterine kendiliğinden yazılır. Öğretmenler hazır ders planlarını ve yazdırılabilir etkinlik kâğıtlarını kullanır, sınıflarının ilerlemesini takip eder.

![Kodlama yolu](img/ekran-yol.jpg)

## Anka ile tanışın

Anka, Antioch Rising'in yavru anka kuşudur. Anka kuşu küllerinden yeniden doğar. Hatay da depremden sonra yeniden ayağa kalkıyor. Anka da çocuklara her hatadan sonra yeniden denemeyi öğretir. Göğsündeki mozaikler Antakya'nın ünlü mozaiklerinden gelir.

Anka sitenin her yerindedir: dersleri anlatır, doğru cevapta sevinir, yanlış cevapta cesaret verir, ders yolunda sıradaki dersi gösterir, laboratuvarda ipucu verir. Anka'ya dokununca **Anka'nın yuvası** açılır:

- **Besle:** Mağazadan alınan mısır, elma, Hatay narı ve künefe ile Anka'yı doyur. Tokluk ve mutluluk zamanla azalır.
- **Giydir:** Baş, yüz ve boyun için birer aksesuar: zeytin tacı, baret, mezuniyet kepi, taç, bilge gözlüğü, güneş gözlüğü, papyon, takım atkısı.
- **Sev:** Anka'yı okşa, gıdıkla, dans ettir, uyut. Her sevgi gösterisi dostluk seviyesini artırır.

Sayfalar arasında kayarak geçiş yapılır (sekmeler yana, alt sayfalar ileri ve geri). Ders yolu açılırken düğümler sırayla belirir.

Duolingo'daki Duo gibi canlıdır: nefes alır, göz kırpar, etrafına bakar, kuyruğunu sallar. Doğru cevapta zıplar, üst üste doğrularda takla atar ve döner, yanlışta başını sallayıp üzülür, ders bitince dans eder. Dokununca da rastgele bir hareket yapıp konuşur.

## Neler var?

### Kodlama yolu ("Yazılımın Duolingosu")
- 3 alan, 20 ünite, 81 ders, 800'den fazla alıştırma. Her ünitenin son dersi hikâyeli bir **Görev**
- Dersler Duolingo gibi kademeli: kısa bilgi kartı, tanıma, hatırlama, uygulama ve biraz zor bir son soru
- 13 çeşit alıştırma: seçmeli soru, boşluk doldurma, blok dizme, eşleştirme, cevabı yazma, hatalı satırı bulma, robot yönetme, resme dokunma ve beş etkileşimli tür (aşağıda)
- DP, günlük seri, kalpler, mozaik taşları, sandıklar, kupalar, rozetler ve ünite sertifikaları
- Karışık tekrar, hatalarımı çalış, hız turu, ünite sınavı ve günün robot bulmacası
- Çizim atölyesi (kaplumbağa grafiği), kodlama sözlüğü, sesli okuma
- Günlük görevler ve mağaza

### Etkileşimli dersler: okuma değil, deneme
Dersler "oku ve şık seç" diye değil, **dene, gör, öğren** diye ilerler. Her derste en az üç elle yapılan alıştırma vardır:

| Tür | Ne yapar? | Örnek |
|---|---|---|
| **Devre kur** (`devre`) | Canlı devre simülasyonu: anahtara dokun, boşluğa malzeme koy, bozuk lambayı değiştir. Akım akar, lamba parlar, motor döner, kısa devrede kıvılcım çıkar. | Seri ve paralel devre, iletken testi |
| **Kaydırıcıyla deney** (`kaydir`) | 8 hazır deney sahnesi: LED ve direnç, pil sayısı, dişli oranı, kaldıraç, termostat, mesafe sensörü, rampa, ışık sensörü | "LED parlasın ama yanmasın!" |
| **Kutulara ayır** (`ayir`) | Dokun ve bırak ya da sürükle bırak | İletken mi, yalıtkan mı? |
| **Önce tahmin et** (`tahmin`) | Tahmin et, "Görelim!" de, 3-2-1 sonra gerçeği gör | "Bir lamba bozulursa öteki yanar mı?" |
| **Mini canlı kod** (`kod`) | Python ya da Arduino kodundaki boşluğu seç, Çalıştır. Çalışan satır yanar; ekran, kutular (değişkenler), LED, zil ve servo canlı görünür. | "Anka 4 kez zıplasın!", "LED yanıp sönsün" |

Her ders bir **görevle** başlar (Anka'nın yuvasına ışık getirmek, Kıvılcım robotunu yarışmaya hazırlamak, Antakya mozaiğinin kayıp parçalarını toplamak) ve bir **Büyük Meydan Okuma** sorusuyla biter. İlk denemede bilen +3 mozaik taşı kazanır. Uzun bilgi ekranları dokundukça açılan küçük kartlara bölünmüştür. Konusu uyan derslerin sonunda **Laboratuvarda oyna** düğmesi ilgili deney oyununu açar.

Yeni bir etkileşimli alıştırma türü eklemek için `js/etkilesim.js` içinde `EXT.<tür>={build(ex,c){...}}` tanımlamak yeterlidir. İçerik kuralları ve veri biçimi dosyanın başında anlatılır.

### Laboratuvar: 8 deney oyunu
Her deney bir oyundur. Ayarlar oyun alanının hemen altındadır, telefonda da oyunla birlikte görünür.

| Oyun | Sınıf | Konu | Oynanış |
|---|---|---|---|
| Sarkaç saati | 6–8 | Salınım süresi, yer çekimi | İpi ayarla, ritmi yakala. Dünya, Ay, Mars, Jüpiter |
| Denge ustası | 8 | Kaldıraç, kütle × uzaklık | Blokları deliklere koy, takozları çek |
| Işıkları yak | 4–7 | Seri, paralel, anahtar, kısa devre | Kablo tak, anahtarla, lambaları yak |
| Pizza dükkanı | 3–6 | Denk kesirler, karşılaştırma, toplama | Müşterilere istenen kesir kadar pizza ver |
| Kale kuşatması | 6–8 | Eğik atış, açı ve hız | Mancınığı çekip bırak, kuleleri yık |
| Yüzer mi, batar mı? | 6 | Yoğunluk | Tahmin et, sıvıyı seç, gemiyi yükle |
| Ay fotoğrafçısı | 5 | Ay'ın evreleri | Ay'ı yörüngede gezdir, hedef evreyi fotoğrafla |
| Lazer labirenti | 7 | Yansıma kanunu | Aynaları çevir ve yerleştir, kristalleri yak |

Her oyunda:
- 5 bölüm, her bölümde 1–3 yıldız. Bazı bölümler bir **tahmin sorusuyla** başlar
- Her deneme **deney defterine kendiliğinden** yazılır (tablo ve grafik, formül eğrisiyle karşılaştırma)
- "Bu nasıl çalışıyor?": formül, açıklama, gerçek hayattan örnek, ilginç bilgi
- İlk bitirilen bölüm başına +10 DP ve +5 mozaik taşı, üç yıldıza +3 taş

**Deney defterim** sayfası bütün ölçümleri tablo ve grafik olarak toplar, yazdırılabilir.

### Alanlar: Yazılım, Mekanik, Elektronik
Mekanik ve Elektronik alanları sıfırdan başlar ve FRC robotlarına kadar uzanır: kuvvet, basit makineler, dişliler ve robotun mekanik sistemleri; akım, devreler, devre elemanları, sensörler ve Arduino ile kodlama.

Öğrenci ilk açılışta hangi alanı öğrenmek istediğini seçer. Sonra üst çubuktaki küçük alan düğmesiyle (Duolingo'daki dil bayrağı gibi) istediği zaman geçebilir. Her alan, kodlama yolundaki gibi ünitelerden, derslerden, sandıklardan ve kupa sınavından oluşan bir yol haritasıdır. Yolun sonunda sıradaki üniteler "Yakında" olarak görünür.

| Alan | Üniteler |
|---|---|
| Yazılım | Algoritma · Döngüler · Koşullar · Değişkenler · İlk Python kodum · Robot yazılımı · Fonksiyonlar · Listeler |
| Mekanik | Mekaniği Tanıyalım · Kuvvet ve Basit Makineler · Dişliler ve Hareket Aktarımı · Mekanik Parçalar ve Yapılar · Tasarım ve Mühendislik · Robotun Mekanik Sistemleri |
| Elektronik | Elektroniği Tanıyalım · Elektrik Devrelerinin Temelleri · Elektronik Devre Elemanları · Sensörler ve Elektronik Kontrol · Elektronik Tasarım ve Uygulamalar · Arduino ile Kodlama |

Yeni ünite eklemek için `js/egitim.js` dosyasının **sonuna** `U.push(...)` ile `field` ve sıralama için `ord` alanı verilmiş bir ünite ekleyin (kupa kayıtları ünite sırasına bağlı olduğu için araya eklemeyin); "Yakında" listesi aynı dosyadaki `FIELDS` içindedir.

### Yönetici istatistik paneli (canlı)
`#yonetici` adresinde (menüde **Yönetici paneli**). Toplam kayıtlı kullanıcı, son 7 ve 30 günde aktif kullanıcı, yeni kayıtlar, ders bazında tamamlama sayıları, alan ve deney bazında kullanım, son 14 günün günlük aktif öğrenci grafiği ve öğrenci listesi. Veriler her dakika kendiliğinden yenilenir.

**Nasıl çalışır:** Öğrenci ders bitirdikçe site ilerlemesini [Supabase](https://supabase.com) veritabanına gönderir. Gönderilen veri **adsızdır**: rastgele bir kimlik, ders ve deney sayıları, etkinlik günleri. Her cihaz yalnızca kendi kaydını, cihazda saklanan gizli bir anahtarla güncelleyebilir; kayıtları yalnızca yönetici hesapları okuyabilir. İnternet yoksa site bekler, bağlantı gelince gönderir. Öğrenci isterse **Profil › Ayarlar › Anonim istatistik** ile gönderimi kapatabilir.

**Kurulum (bir kez):**
1. Supabase panelinde **SQL Editor › New query** açın, [`supabase/kurulum.sql`](supabase/kurulum.sql) dosyasının tamamını yapıştırıp **Run**'a basın.
2. **Authentication › Users › Add user › Create new user** ile yönetici hesabını oluşturun (e-posta ve şifre, **Auto Confirm User** işaretli). Yönetici e-postaları `kurulum.sql` içindeki `bk_admins` listesindedir.
3. İsteğe bağlı: ücretsiz projeler bir hafta etkinlik olmazsa duraklatılır. [`supabase/supabase-uyanik.yml`](supabase/supabase-uyanik.yml) dosyasını `.github/workflows/` klasörüne taşırsanız GitHub üç günde bir veritabanını yoklar.

İnternete hiç bağlanmayan sınıflar için panelin **Kodla veri ekle** bölümü öğrenci kodlarını ve öğretmen sınıf dosyalarını da okur; bunlar canlı verilerle birleştirilir.

### Öğretmenler için
- 9 hazır ders planı (8 deney + robot kodlama), her biri 40 dakikalık akışla
- Siyah beyaz basılabilen A4 etkinlik kâğıtları
- Sınıf takibi: öğrenciler profillerindeki ilerleme kodunu öğretmene gönderir, öğretmen kodları yapıştırıp ders, deney görevi ve DP tablosunu görür. Hiçbir veri sunucuya gönderilmez.

## Google Play

Mağaza metinleri, veri güvenliği ve Aileler politikası cevapları, görseller ve yayın adımları [`docs/play-store/`](docs/play-store/) klasöründedir. İmzalı paket **Actions › Google Play paketi** ile derlenir. Adımlar için [`release-checklist.md`](docs/play-store/release-checklist.md) dosyasına bakın.

## Kullanma

**İnternetten:** GitHub Pages ile yayınlanır. Depo ayarlarında *Settings › Pages › Deploy from a branch › main / (root)* seçmek yeterlidir.

**İnternetsiz:** *Code › Download ZIP* ile klasörü indirip USB belleğe kopyalayın. Sınıftaki bilgisayarda `index.html` dosyasına çift tıklayın. Kurulum gerekmez.

Bütün ilerleme tarayıcının `localStorage` alanında, yalnızca o cihazda saklanır. Hesap açmak ya da kişisel bilgi vermek gerekmez.

## Dosyalar

```
index.html        Uygulamanın kabuğu
lab.html          Eski bağlantılar için yönlendirme
css/style.css     Mozaik tasarım sistemi (açık ve koyu tema)
js/icons.js       Yardımcılar, simgeler, kod renklendirme
js/anka.js        Anka maskotu (SVG, ruh halleri, aksesuarlar)
js/yazilim.js     Yazılım dersleri (u1-u8)
js/mekanik.js     Mekanik dersleri ve görselleri
js/elektronik.js  Elektronik dersleri ve görselleri
js/data.js        Bulmacalar, sözlük, mağaza, görevler
js/core.js        Durum, ses, bildirim, ödüller
js/sync.js        Otomatik, adsız istatistik gönderimi (Supabase)
js/learn.js       Kodlama yolu, alıştırmalar, ders akışı (görev, büyük meydan okuma), atölye, profil
js/etkilesim.js   Etkileşimli alıştırmalar: devre, kaydir (8 deney sahnesi), ayir, tahmin
js/lab.js         8 deney oyunu (2B tuval), bölümler, deney defteri
js/yuva.js        Anka'nın yuvası: besle, giydir, sev
js/egitim.js      Alanlar (Yazılım, Mekanik, Elektronik) ve yeni üniteler
js/teacher.js     Öğretmen sayfası ve proje hakkında
js/admin.js       Yönetici istatistik paneli
js/main.js        Sayfa yönetimi ve başlatma
```

Derleme adımı yoktur. Dosyaları düzenleyip tarayıcıyı yenilemek yeterlidir.

## Engineering Inspiration

#BilimKıvılcımı, depremden sonra laboratuvarı ve kursu olmayan okullara ücretsiz bir bilim laboratuvarı götürmek için yapıldı. Ücretsiz, Türkçe, açık kaynak ve internetsiz çalışır. Öğretmenlerle birlikte okullara götürülür, sınıf takibiyle etkisi ölçülür.

## Lisans

Telif hakkı © 2026 Antioch Rising #10947.

Bu proje [GNU Genel Kamu Lisansı sürüm 3 (GPL-3.0)](LICENSE) ile lisanslanmıştır: kodu kullanabilir, değiştirebilir ve paylaşabilirsiniz; ama değiştirilmiş sürümleri de aynı lisansla ve kaynak koduyla birlikte paylaşmanız gerekir.

Uygulamadaki yazı tipleri (Manrope, Zilla Slab, JetBrains Mono) kendi lisansları olan SIL Open Font License 1.1 ile gelir.
