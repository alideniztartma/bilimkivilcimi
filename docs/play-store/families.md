# Aileler (Families) politikası ve hedef kitle

## Hedef kitle beyanı (Play Console > Uygulama içeriği > Hedef kitle ve içerik)
- Hedef yaş grupları: **6-8, 9-12, 13-15** (uygulama 8-14 yaş için tasarlandı). 5 yaş ve altı, 16+ SEÇİLMEZ.
- Çocuklara yönelik olduğu için "Aileler" gereklilikleri geçerlidir.
- Çocukları çekecek unsurlar: sorulacak "Uygulama çocukları çekiyor mu?" sorusuna "Evet" (maskot Anka, çizgi film görseller, oyunlaştırma).
- Reklam: **Hayır**, uygulama reklam içermiyor.
- "Öğretmen onaylı" programı isteğe bağlıdır; ileride başvurulabilir.

## Politika kontrol listesi
| Gereklilik | Durum |
|---|---|
| Reklam yok / yalnızca sertifikalı reklam SDK'sı | Reklam yok. KARŞILANIYOR |
| Reklam kimliği (AD_ID) kullanılmıyor | Manifestten kaldırılıyor (patch-manifest.js `tools:node="remove"`). KARŞILANIYOR |
| Çocuklardan kişisel/hassas veri toplanmıyor | Ad yalnızca cihazda; e-posta, konum vb. yok. KARŞILANIYOR |
| Hassas izinler (konum, kamera, mikrofon, rehber, depolama) | Yok; olası kütüphane izinleri de kaldırılıyor. KARŞILANIYOR |
| Sadece Families'e uygun SDK'lar | Analitik/reklam SDK'sı yok; Capacitor eklentileri (Haptics, StatusBar, SplashScreen, Share, TTS, Filesystem, App) yerel. KARŞILANIYOR |
| Adsız istatistik çocuk uygulamasında | Varsayılan açık, ayarlardan kapatılır. SDK yok, reklam kimliği yok, cihaz kimliği yok; yalnızca uygulamanın ürettiği rastgele kimlik ve ders/deney sayıları, kendi Supabase sunucumuza HTTPS ile. Gizlilik politikası ve Veri güvenliği formunda açıkça beyan edilir. Aileler politikası, çocuklardan toplanan verinin açıklanmasını ve tanımlayıcı (AD_ID, IMEI, MAC, seri no vb.) gönderilmemesini ister; bu koşullar karşılanıyor. DOĞRULANMALI: inceleme sırasında Play'in ek onay isteyip istemediği. |
| Dışarıya giden bağlantılar / uygulama dışına çıkış | Ebeveyn kapısı arkasında (main.js). KARŞILANIYOR |
| Yönetici/giriş ekranları çocuk yüzeyinde yok | Play sürümünde bağlantılar gizli, `#yonetici` açılmıyor. KARŞILANIYOR |
| Gizlilik politikası herkese açık URL'de, çocuk verisi bölümü var | gizlilik.html güncellendi. URL'yi yayınlamak KULLANICI görevi |
| Uygulama içi satın alma / gerçek para | Yok |
| Sosyal özellik, sohbet, konum paylaşımı | Yok |
| Yaşa uygun içerik | Evet (bkz. content-rating.md) |
| Kendi kendini güncelleme / kod indirme yok | Play sürümünde kapalı (BK_STORE). Not: yayınlanmış ders METNİ Supabase'ten indirilir (veri, kod değil) |
| Bildirimler | Yalnızca yerel günlük hatırlatma, çocuğun onayıyla (Android 13+ sistem izni). Tehdit/utandırma, reklam ya da satın alma çağrısı içermemeli (metinleri AnkaCore.java'da kontrol edin) |
| Karanlık desenler | Yok. "Seri kaybı" duygusal baskı sayılmaması için dili yumuşak tutun; DOĞRULANMALI |
| COPPA / KVKK | Hukuki tavsiye değildir; alanında uzman biriyle gözden geçirin |

## Bilinen risk notları
- "Anonim istatistik" konusu Aileler incelemesinde sorulabilir. Kararı veren sizsiniz: istatistikten vazgeçmek en düşük risklidir.
- Mağaza girdisi çocuklara yönelikken dış bağlantı (GitHub) içeriyorsa ebeveyn kapısı şart; kapı uygulamada var.
