# İlk Adım: ders akışı ve erişilebilirlik kalite turu

23 Aralık 2026 · temel: claude/ilk-adim (922d88d)

## Öğrenci deneyimi

- Son sekiz ilk deneme alan ve başlangıç düzeyine göre cihazda saklanır. Zorlanan öğrenciye seçenek eleme veya açıklayıcı ipucu verilir. Yardımla bulunan cevap bağımsız başarıyla aynı tutulmaz.
- Başarı serisi olan öğrenciye, daha önce bitirdiği aynı alandaki derslerden isteğe bağlı bir uygulama sunulur. Temel sorular atlanmaz; ek soru kalp ve hata defterini etkilemez.
- Sınav, yerleştirme, önizleme ve günlük bulmaca uyarlanabilir veri toplamaz. Güvenlik sorusunda kritik yanlış başarı sayılmaz; ünite atlama güvenlik dersini atlamaz.
- İlk Adım resimli sıralama ve son doğru kart geri bildirimi 90 ms zamanlayıcıyla açılır. Tek seçimde mevcut hemen kontrol ayarı korunur. Geciken kontrol eski dersi değiştirmez.
- Klik/tik yerine daha alçak, yumuşak sesler; hızlı tekrarlar sınırlandırıldı. Profilde cihazın uygun Türkçe sesleri dinlenebilir. Anlatım daha düşük ses seviyesinde, biraz daha yavaş. Efektleri kapatmak İlk Adım anlatımını susturmaz. Gerçek ses kalitesi cihaz motoruna bağlı.

## İçerik denetimi

- 96 ders ve 613 alıştırmanın kimlik/sırası korundu. Önce günlük örnekler ve oyun, sonra kavram, sonra hesap. Basit makineler ve LED/direnç derslerinde ön bilgiler eklendi.
- Tork/güç, sürtünme varsayımları, robot mesafe, iç içe döngü, trafik ve Arduino sensör eşiği hataları düzeltildi.
- Güvenlik soruları açık; ilgili kupada en az bir kritik soru garanti edilir.

## Yerel kontrol

- 390×844 çevrimdışı Chromium: 96 ders/613 alıştırma, veri doğrulayıcı sıfır sorun, sıfır sayfa hatası; 120 örnek güvenlik kupasının her birinde işaretli soru mevcut.
- Uyarlanabilir akış, geri bildirim süresi, ses tercihi ve dersler için otomatik testler eklendi.

## Kalan gerçek cihaz doğrulaması

İlk 10 dakikada öğrencinin takıldığı/sıkıldığı anlar, Android ses motorunun doğallığı, düşük donanımlı telefonlarda dokunma performansı. Gerçek öğrenci testi olmadan Duolingo düzeyinde öğrenme verimi iddia edilmez.
