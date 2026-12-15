# Mağaza görselleri

| Görsel | Gereken | Durum | Dosya |
|---|---|---|---|
| Uygulama simgesi | 512x512, 32 bit PNG (alfa), en çok 1 MB | HAZIR | graphics/icon-512.png (assets/icon-only.png'den) |
| Öne çıkan görsel | 1024x500, PNG ya da JPEG, alfasız | HAZIR | graphics/feature-graphic-1024x500.png (kaynak: graphics/feature.html, `node docs/play-store/graphics/make-graphics.js` ile yeniden çizilir) |
| Telefon ekran görüntüleri | en az 2, en çok 8; 16:9 ile 9:16 arası, kenar 320-3840 px | TASLAK HAZIR (yeni dersler bitince betikle yenilenmeli) | screenshots/01..07 (1080x1920) |
| 7 inç tablet ekran görüntüleri | İsteğe bağlı (tablet desteği görünürlüğünü artırır) | YOK | screenshot.js'te viewport'u 600x960 yapıp çalıştırın |
| 10 inç tablet ekran görüntüleri | İsteğe bağlı | YOK | aynı yöntem (800x1280) |
| Tanıtım videosu (YouTube) | İsteğe bağlı | YOK | |

## Ekran görüntülerini yenileme
```
python3 -m http.server 8103 &
NODE_PATH=$(npm root -g) node docs/play-store/screenshot.js
kill %1
```
(`playwright` yüklü olmalı: `npm i -g playwright && npx playwright install chromium`.) Ortam: `LAB=lazer` gibi bir değişkenle başka laboratuvar oyunu yakalanabilir. Betik Supabase'e veri göndermez (istatistik kapalı tohumlanır).

Öneri: Yeni etkileşimli dersler (devre kurma, kaydırıcılı deney, kutulara ayırma, tahmin et-gör) bittikten sonra screenshot.js'e bu ekranları da ekleyin; Play'in ilk 3 görseli en çok görülür. Sırayı: ders yolu, devre kurma, laboratuvar oyunu, Anka'nın yuvası, görevler.

## Dikkat
- Görsellerde ve açıklamada "en iyi", "#1", fiyat, indirme çağrısı gibi ifadeler kullanmayın.
- Ekran görüntülerinde gerçek çocuk adı yok ("Elif" örnek addır).
