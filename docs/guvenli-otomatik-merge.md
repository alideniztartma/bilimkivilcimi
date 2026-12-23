# Güvenli otomatik merge ve Google Play

Moon'un otomatik merge denetimi bu depoda opt-in çalışır. Otomatik ele alınması istenen düşük riskli değişiklikler için aynı depoda `claude/auto-...` dalı ve `[AUTO]` ile başlayan PR başlığı kullanılır. PR sahibi depo sahibi olmalıdır; hedef `main` olmalıdır.

Otomatik birleştirmeden önce:
- Dal güncel main'in üzerinde olmalı ve çakışmamalı.
- PR'ın tam head commit'i için **Testler** ve **Android APK** iş akışları başarılı olmalı.
- Diff incelenir; yetki, kimlik, veri güvenliği, bağımlılık, yayın/CI, native izinler ve diğer hassas değişiklikler otomatik birleşmez.
- Taslaklar, dış fork'lar, istenen değişiklikler veya açık inceleme sorunları birleştirilmez.
- Birleştirme beklenen head SHA ile yapılır. Etiket/başlık tek başına yeterli değildir.

Bu kural sadece BilimKıvılcımı içindir. Bilerek opt-in yapılmamış PR'lar normal inceleme sürecinde kalır. Main merge mevcut APK güncelleme kanalını da tetiklediğinden kapsam dar tutulur.

## Play AAB
`main` güncellendiğinde `.github/workflows/play.yml` Google Play için imzalı AAB derler. Servis hesabı GitHub Actions secret'ı `PLAY_SERVICE_ACCOUNT_JSON` tanımlıysa otomatik yükleme **yalnızca internal (iç test)** kanalına yapılır; değilse AAB bir GitHub taslağı/artifact olarak kalır.

Google Play Developer API'yi etkinleştirip Play Console'da yalnızca bu uygulamanın test sürümlerini yönetme yetkisi olan hizmet hesabını ekleyin. Gerekli kimlik bilgisi GitHub repo Settings > Secrets and variables > Actions altında secret olarak saklanmalıdır; sohbete veya kaynak koduna eklenmemelidir.

Üretime yayınlama sadece kullanıcı tarafından ayrıca seçilen manuel `Google Play paketi` iş akışıyla veya Play Console üzerinden yapılır. Varsayılan manuel kanal da internal'dır.
