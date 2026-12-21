# Mobil kalite ve ders deneyimi incelemesi

Bu çalışma 6f22270 tabanındaki web/WebView sürümünü iyileştirir. Anka, Antakya mozaik kimliği, üç öğrenme alanı ve mevcut kayıt anahtarları korunur.

## Neler değişti?

- **Ders içeriği:** 107 alıştırma gözden geçirilip düzeltildi; 10 alıştırmanın türü değişti. Robot yolu, sınıflandırma ve sıralama gibi uygulamalı etkinlikler artırıldı. Gerçekçi çeldiriciler kullanılıyor; rastgele ilgisiz şıklar kaldırıldı. Fizik ve elektronik anlatımlarındaki güç/tork, yoğunluk, ideal makine ve LED devresi karışıklıkları düzeltildi.
- **Zorluk:** İlk hızlı sınıflandırma 25 saniyeye çıkarıldı; tekrar denemede iki kat süre. Zorlanan öğrenciye ipucu ve daha az seçenek, robot yanlış denemesinde önceki komutları düzenleme olanağı. Başarılı robot, son hedefe ulaşır ulaşmaz kazanır; sonradan eklenmiş komutlar için öğrenci cezalandırılmaz.
- **Görsel dil:** Kavramları gösteren yerel SVG örnekleri; bitişik görsel/soru kartları, daha rahat dokunma alanları, daha okunur ünite ilerleme ve ders adı, kompakt robot komutları. Yeni öğrenci iki karar verdikten sonra derse girebilir; isteğe bağlı kişiselleştirme korunur.
- **Hatalar:** Eski dersin gecikmeli yanıtının yeni derse sızması, ipucuyla silinmiş şıkkın klavyeden seçilebilmesi, eksik sıralamanın gönderilebilmesi, önizleme yanlışlarının gerçek ilerlemeyi etkilemesi, deney tepsisinin dar ekranda taşması, seviye değişiminde eski sürüklemenin ve cismin kalması, su üstünde hatalı konumlanan gemi çizimi ele alındı.

## Yerel doğrulama

Çevrimdışı, izole Chromium profili; dış ağ istekleri engellendi.

| Ekran | Ders ekranı oluşturma | Ana gezinme | Deney seviyelerini açma |
|---|---:|---:|---:|
| 320 × 640 (açık) | 546 | 11 | 30 |
| 390 × 844 (açık) | 546 | 11 | 30 |
| 430 × 932 (koyu) | 546 | 11 | 30 |

Toplam 81 ders, 546 alıştırma (mevcut kimlik ve sıraları korunuyor); ayrıca 20 robot/günlük bulmacanın çözümü doğrulandı. İlk ders gerçek mobil giriş akışından tamamlandı. Devreye kablo ekleme ve gemiyi yükleyip yola çıkarma oyunları gerçek dokunma ile tamamlandı. Yeni etkileşim türüne dönüştürülen 10 soru dokunma ve yanıt değerlendirme ile ayrı ayrı test edildi. 3 ekranda JS hata veya belirtilen eşik dışında yatay taşma gözlenmedi. Robotun hedef sonrası fazla komut kabulü ve başarısız denemede taslak koruma regresyon testleri var.

Tekrar çalıştırmak için:

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/mobile_smoke.py
```

Mevcut bir Chromium varsa `CHROMIUM_PATH=/path/to/chromium` ile çalıştırılabilir. Gerçek cihaz veya üretim sunucusunda öğrenci verisi oluşturmaz.

## Yayına hazırlıkta kalanlar

Bu bir kalite turudur, bütün olası hataların kapatıldığı anlamına gelmez:

1. Gerçek Android 15/16 cihaz: WebView kenar boşlukları, klavye, geri hareketi, bildirim, widget, sesli okuma ve çevrimdışı APK.
2. Her üç alan için farklı başlangıç seviyesinden 3–5 öğrenciyle kısa sınıf pilotu: hangi soruda takıldılar, nerede sıkıldılar, yardım almadan tamamlayabildiler mi? Zorluk ayarı gerçek gözleme göre yapılmalı.
3. Açık/koyu temada ve farklı erişilebilirlik tercihleriyle bütün alıştırma tiplerinin manuel etkileşim testi; mevcut özel testlerin CI'ya bağlanması.
4. Play Console yayın öncesi raporu, veri güvenliği ve çocuklara yönelik gizlilik/veli akışı; mağaza ekran görüntüleri güncellenmeli. Mağaza kabulü ve Android native davranışları bu web testleriyle doğrulanmış değildir.

İşlevsel ürün büyük ölçüde var; bence odağın yeni özellik eklemekten önce kararlılık ve öğrenme deneyiminin sınıfta doğrulanması olması gerekiyor.
