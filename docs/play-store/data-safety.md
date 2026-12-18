# Veri güvenliği formu (Play Console > Uygulama içeriği > Veri güvenliği)

Aşağıdakiler kod ve gizlilik politikasına göre hazırlanmış önerilerdir. Form sorumluluğu geliştiricidedir; emin olmadığınız yerler "DOĞRULANMALI" ile işaretli. Politika ile form birbiriyle çelişmemeli.

## Kod denetiminden özet
- Reklam SDK'sı yok, analitik SDK'sı yok (Firebase, Google Analytics, Crashlytics, AdMob yok). Reklam kimliği (AD_ID) izni manifestten ayrıca kaldırılıyor (android/patch-manifest.js).
- Tek dış sunucu: Supabase (adsız ilerleme gönderimi `bk_sync`, silme `bk_forget`, yayınlanmış ders metni okuma `bk_content`).
- Adsız istatistik varsayılan AÇIK; Profil › Ayarlar › Anonim istatistik'ten tek dokunuşla kapatılır (kapatınca hiçbir şey gönderilmez). Reklam kimliği, cihaz donanım kimliği ya da kişisel bilgi gönderilmez; yalnızca uygulamanın ürettiği rastgele kimlik.
- Hesap / giriş yok (yönetici paneli Play sürümünde gizli ve kapalı).
- Uygulama kendini güncellemez (GitHub'dan güncelleme kodu BK_STORE ile kapalı).

## Sorular
| Soru | Cevap |
|---|---|
| Uygulama kullanıcılardan veri topluyor mu / paylaşıyor mu? | Evet (adsız istatistik; varsayılan açık, kullanıcı kapatabilir) |
| Toplanan tüm veriler aktarım sırasında şifreleniyor mu? | Evet (HTTPS) |
| Kullanıcılar veri silme isteyebilir mi? | Evet (uygulama içi "İlerlemeyi sıfırla" sunucudaki kaydı da siler; e-postayla da istenebilir) |
| Veri silme isteği için web bağlantısı | Gizlilik politikası adresi + `#4` bölümü (silme yolları orada yazılı). Ayrı sayfa yoksa politika adresini yazın. DOĞRULANMALI |
| Hesap oluşturma | Yok. "Uygulama içinde hesap silme" bölümü geçerli değil |
| Aileler politikasına uyuyor mu | Evet (bkz. families.md) |
| Bağımsız güvenlik incelemesi (MASA) | Hayır |

## Veri türleri
Yalnızca aşağıdaki türler "toplanıyor" olarak işaretlenir. Diğer her şey: toplanmıyor.

### 1. Uygulama etkinliği > Uygulama etkileşimleri
- Toplanıyor: Evet (yalnızca kullanıcı adsız istatistiği açarsa)
- Paylaşılıyor: Hayır (Supabase hizmet sağlayıcıdır; Play tanımına göre "hizmet sağlayıcıya aktarım" paylaşım sayılmaz)
- İşleme: Kullanıcı ayarlardan kapatabilir → "Veri toplama isteğe bağlıdır" (Play, kullanıcının toplamayı kapatabildiği veriyi isteğe bağlı sayar; DOĞRULANMALI)
- Amaç: Analitik
- İçerik: bitirilen ders ve görev listesi, puan, seri, kupa ve rozet sayıları, son 60 günde hangi günler kullanıldığı, katılma ve son kullanım tarihi

### 2. Cihaz veya diğer kimlikler
- Toplanıyor: Evet (adsız istatistik açıkken; varsayılan açık, kapatılabilir). Uygulamanın kendi ürettiği rastgele kimlik (`uid`) ve cihazda saklanan gizli anahtar. Cihaz donanım kimliği ya da reklam kimliği DEĞİLDİR.
- Paylaşılıyor: Hayır
- Amaç: Analitik
- DOĞRULANMALI: Play bu rastgele uygulama kimliğini "Cihaz veya diğer kimlikler" altında sayabilir; ihtiyatlı davranıp işaretlemek önerilir.

### Toplanmıyor olarak işaretlenecekler
Ad, e-posta, kullanıcı kimlikleri (hesap yok), adres, telefon, kesin/yaklaşık konum, kişi listesi, mesajlar, fotoğraf/video, ses, dosyalar, takvim, sağlık, finans, web gezinme geçmişi, çökme kayıtları, tanılama verileri, reklam kimliği.

- Çocuğun profilde yazdığı ad yalnızca cihazda kalır ve sunucuya gönderilmez (`p.n=''`, js/sync.js). Cihazda kalan veri "toplanıyor" sayılmaz.
- IP adresi: Supabase'e yapılan her istekte (ders metni indirme dahil) sunucu IP'yi görür. Play, yalnızca isteği işlemek için geçici işlenen veriyi toplanmış saymaz. DOĞRULANMALI (Google'ın "ephemeral processing" tanımı).

## Saklama süresi (SQL ile uygulanmalı, KULLANICI YAPACAK)
Gizlilik politikası "son gönderimden 12 ay sonra silinir" diyor. Bunu gerçekten uygulamak için Supabase SQL Editor'de çalıştırın (tablo adı supabase/kurulum.sql'e göre `bk_progress`, sütun `updated_at`; pg_cron eklentisi gerekir, Database > Extensions):
```sql
select cron.schedule('bk-12-ay-temizlik', '0 3 * * 0',
  $$ delete from public.bk_progress where updated_at < now() - interval '12 months' $$);
```
pg_cron kullanmayacaksanız politikadaki "12 ay" ifadesini değiştirin ya da silmeyi elle yapın.

## Onay kutuları
- "Bu veri türleri için kullanıcı verilerinin toplanıp toplanmadığı ve nasıl işlendiği" beyanını Gizlilik Politikası ile tutarlı doldurun.
- Aileler politikası kapsamında olduğu için reklam, analitik ya da izleme SDK'sı eklenirse (örn. Firebase) bu form ve politika yeniden gözden geçirilmeli; çocuklara yönelik uygulamalarda yalnızca Play Families'e uygun (sertifikalı) SDK'lar kullanılabilir.
