# Ders yolu: daha az tekrar, daha çok uygulama

## Karar

130 ders / 862 aşamalık mevcut ana dalın dört alanı ve 31 ünitesi incelendi. Derslerin tamamını sil baştan yazmak yerine, birbirine çok yaklaşan iki zorunlu dersi birleştirdik. Başlangıç kademesi ile ileri teknik uygulamaların benzer başlıkları çoğu zaman bilinçli bir basamak; bu yüzden yalnız gerçekten tekrar eden akışları çıkardık.

| Kaldırılan ayrı ders | Öğrenme hedefi nerede kaldı? |
| --- | --- |
| `ei4` Düğmeye bas | `ei3` Devreyi tamamla: düğmeyle ışığı yak, sonra iki alıcıyı ayrı ayrı yönet. Gece lambası görevinde yeniden uygula. |
| `ek14` Elektronik Sistem Oluşturma | `ek12` Kontrol sistemleri: ölçüm, eşik, karar. `ek15` Ölç, arızayı bul: güvenli pompa kararı ve iki kopuk sinyal. Bilim şenliği görevinde transfer. |

- Görünür dersler: **128**. Aşamalar: **855**. Dört alan, 31 ünite, ünite kupaları ve görevler korunur.
- Var olan ders kimlikleri, ilk altı birleşen soru kimliği ve ünite sıraları aynı; yeni aşamalar sona eklendi. Eski tamamlanma, DP, sandık, kupa ve tekrar kayıtları silinmez. Kaldırılan derste kalmış çocuk sıradaki açık dersten devam eder. Eski, artık sorulamayan hata kayıtları aktif hata sayacına dahil edilmez.
- Elektrik güvenliği dersi korunmuştur. Birinci basamakta formül yok; kısa, dokunmalı uygulamalar. İleri kademeye bağlantı arızası ve güvenli durma kararı eklenmiştir.
- Elektron ve akım tanımı, kısa devre, seri/paralel bağlantı, volt ile güç/enerji ayrımı, ağırlık merkezi, yapay zekâ tahmin güveni ve eğitim simülasyonu açıklamaları netleştirildi. Sayısal cevap anahtarları değiştirilmedi.
- Değişen derslerin içerik revizyonu ayrıdır; eski önbellekten gelen yayın düzeltilen metinleri geri getirmez. Diğer derslerin sürümü değişmez.
- Görsel dil, Anka, dokunma geri bildirimi, çizgi roman biçimleri ve açık/koyu tema korunur. Uygulama sürümü ile Play üretim yayını bu çalışmanın parçası değildir.
- Fonksiyon makinesinde tekrar girilen aynı sayı yeni deney değildir: sonuç tablosu ve işaretler korunur, ipucu denenmemiş sayıya yöneltir. Geçerli alternatif robot programında ipucu gereksiz silme yerine çalıştırmayı önerir.
- İdeal dişli oranı tork ile hız arasında değiş tokuş sağlar; gücü artırmaz.

## Kavramsal doğrulama kaynakları

- OpenStax, *College Physics 2e*: [akım](https://openstax.org/books/college-physics-2e/pages/20-1-current), [Ohm yasası ve devre](https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits). Gerilim, akım, direnç ve güç aynı kavram değildir.
- Google, [What is machine learning?](https://developers.google.com/machine-learning/intro-to-ml/what-is-ml): veriyle eğitim ve tahmin ayrımı. Öğrencinin oynadığı sahne küçük bir öğretim modelidir; gerçek yapay zekânın doğruluk garantisi yoktur.

## Telefon geri bildirimi: girişleri kısalt

- Algoritma ve döngü girişleri sekizden altı adıma indi. Tek gündelik örnek (kutu/balon), kısa görsel tanım ve hemen robot üzerinde uygulama; künefe tarifi ünite görevinde kalır.
- Her iki çizgi roman açılışı, tahminler, uygulamalı son görev ve öğrenme hedefleri korunur.
- Algoritma soru numaraları `0,1,2,8,9,10`; döngü soru numaraları `0,3,2,4,5,7`. Silinen numaralar başka sorulara atanmaz. Bu iki dersin revizyonu 12; eski yayınlar kullanılmaz.
- Son durumda 128 ders, 851 aşama, 31 ünite. Öğrencinin tamamlamaları, puanı, seri ve ham hata/tekrar kayıtları kalır.

### Dokunma hedefleri (telefon geri bildirimi)
- Sahne üzerindeki yuvarlak seçenekler sabit: beklerken ölçeklenmez, basılıyken merkez koordinatı kaymaz. Çizgi roman modundaki soru giriş/geri dönüş animasyonu da halkaları kaydırmaz. Basma hissi renk ve gölgeyle verilir.
- Yakın seçenekler birbirini örtmeden, uzak seçenekler küçük ekranda mümkünse en az 44 CSS piksel olur.
- 320 ve 390 px mobil gerçek dokunma, iptal ve klavye testleri; mevcut 24 sahne sorusunun hedef geometrisi doğrulandı.
