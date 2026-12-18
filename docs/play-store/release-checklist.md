# Yayın kontrol listesi

## 0. Kod tarafı (hazır)
- [x] Hedef API 36 / compileSdk 36 (play.yml "Sürüm numarası ve hedef Android sürümü")
- [x] versionCode her çalıştırmada artar: `GITHUB_RUN_NUMBER + 100`; versionName `1.0.<koşu>`
- [x] Play sürümü: BK_STORE=true (kendi kendini güncelleme kapalı, yönetici paneli gizli, ebeveyn kapısı, adsız istatistik varsayılan açık ve ayarlardan kapatılabilir)
- [x] Gereksiz izinler ve AD_ID kaldırılır, `usesCleartextTraffic=false`
- [x] 16 KB sayfa boyutu: uygulamada yerel (.so) kütüphane yok, Capacitor 7 + güncel AGP; play.yml derlemeden sonra .so varsa hizalamayı denetler
- [x] Edge-to-edge: `adjustMarginsForEdgeToEdge: 'force'`, StatusBar overlay kapalı
- [ ] Gerçek cihazda (Android 15/16) test: kenardan kenara düzen, geri tuşu / tahmini geri hareketi, bildirim izni, widget, simge değişimi (DOĞRULANMALI)

## 1. Yükleme anahtarı oluşturma (bir kez)
```
keytool -genkeypair -v -keystore upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000 \
  -dname "CN=Anka BilimKivilcimi, O=Antioch Rising, C=TR"
```
Şifreleri bir parola yöneticisinde saklayın. `upload.jks` dosyasını depoya KOYMAYIN ve kaybetmeyin (Play App Signing açıkken kaybolursa Google'dan sıfırlatılabilir).

## 2. Repo sırları
Base64'e çevirip GitHub sırrı olarak ekleyin (Settings > Secrets and variables > Actions) ya da `gh` ile:
```
base64 -w0 upload.jks | gh secret set PLAY_KEYSTORE_B64
gh secret set PLAY_KEYSTORE_PASS
gh secret set PLAY_KEY_ALIAS      # upload
gh secret set PLAY_KEY_PASS
```

## 3. Paketi derleme
```
gh workflow run "Google Play paketi"
gh run watch
gh run download -n BilimKivilcimi-play-aab
```
Çıktı: `BilimKivilcimi-play-<koşu>.aab`. Aynı koşulda "Play uyumluluk denetimi" adımı yeşil olmalı. Her yüklemede daha büyük versionCode gerekir; yeni koşu bunu otomatik sağlar.

## 4. Gizlilik politikası adresi
Play herkese açık bir URL ister. GitHub Pages'i depo için açın (Settings > Pages > Branch: bu dal/main, / root); adres büyük olasılıkla `https://alideniztartma.github.io/bilimkivilcimi/gizlilik.html` olur (DOĞRULANMALI). Bu adresi Play Console'a yazın.

## 5. Play Console adımları
1. Geliştirici hesabı (25 $ bir kerelik) ve kimlik doğrulama. Kişisel hesap mı kuruluş mu: bkz. "Test şartı".
2. Uygulama oluştur: ad "Anka #BilimKıvılcımı", varsayılan dil Türkçe, tür Uygulama, ücretsiz.
3. Pano > Uygulamanızı ayarlayın:
   - Gizlilik politikası URL'si (adım 4)
   - Uygulama erişimi: tüm işlevler giriş olmadan kullanılabilir
   - Reklamlar: Hayır
   - İçerik derecelendirme: content-rating.md
   - Hedef kitle ve içerik: families.md
   - Veri güvenliği: data-safety.md
   - Devlet uygulaması: Hayır; Finansal özellikler: yok; Sağlık: yok; Haber: Hayır
   - Mağaza girdisi: listing-tr.md, graphics.md görselleri
4. Play Uygulama İmzalama'ya katılın (önerilir), ilk .aab'yi yükleyin.
5. Tam ekran bildirimi / alarm izni formu gerekmez (tam zamanlı alarm kullanılmıyor, `setAndAllowWhileIdle`).

## 6. Test sırası
1. **Dahili test** (en çok 100 kişi, inceleme yok denecek kadar hızlı): .aab'yi yükleyin, kendi telefonunuzda deneyin, Play Console'daki "Yayın öncesi rapor" (pre-launch report) uyarılarına bakın.
2. **Kapalı test**: **Test şartı (DOĞRULANMALI, Google değiştirebilir):** 13 Kasım 2023'ten sonra açılan yeni kişisel geliştirici hesaplarında, üretime başvurmadan önce en az 12 test kullanıcısının en az 14 gün BOZULMADAN kapalı teste katılmış olması gerekir. Kuruluş hesapları bu şarttan muaf olabilir. Test kullanıcılarını e-posta listesi ya da Google Grubu ile ekleyin, davet bağlantısını gönderin. 14 gün sonra "Üretime erişim için başvur" formunu doldurun.
3. **Üretim**: Kademeli yayın (ör. %20 > %100) ile başlayın. İlk inceleme birkaç günden bir haftaya kadar sürebilir; Aileler incelemesi daha uzun olabilir.

## 7. Yayından sonra
- Yeni sürüm: kodu güncelle, workflow'u tekrar çalıştır (versionCode kendiliğinden artar), yeni .aab'yi yükle.
- Dersler yeni geldiğinde graphics.md'deki betikle ekran görüntülerini yenileyin.
- Kullanıcı yorumlarını ve "Android vitals" çökme/ANR oranını izleyin.
