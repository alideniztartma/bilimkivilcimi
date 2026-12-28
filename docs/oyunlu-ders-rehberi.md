# Oyunlu ders rehberi

Yazılım, Mekanik, Elektronik ve Yapay Zeka derslerinin (İlk Adım hariç) nasıl yazıldığını anlatır.
Dersler `js/ders-yazilim.js`, `js/ders-mekanik.js`, `js/ders-elektronik.js` içindedir. Yapay Zeka bölümü ve gece eklenen üniteler kendi dosyalarındadır (`js/yapayzeka.js`, `js/robotatolye.js`, `js/oyunkod.js`, `js/cadlehim.js`).

## İlkeler

1. **Önce oyna, sonra adını öğren.** Ders bir deneyle ya da tahminle açılır. Bilgi kartı ondan sonra gelir.
2. **Kısa yaz.** Soru en çok 14 kelime. Bilgi kartında `p` en çok 2 kısa cümle, `adim` en çok 2 madde.
3. **Tablo yok.** `match`, `type`, `order`, `line`, `fill`, `spot`, `circuit`, `lever`, `gear`, `robot` türleri kullanılmaz.
4. **Aynı şeyi iki kez sorma.** Bir derste arka arkaya aynı tür gelmez (sahnesi farklı `oyna` olabilir), `mc` en çok bir kez kullanılır.
5. **Çeldirici mantıklı olsun.** Şaka şıkkı yok ("Robotu atar", "Boyasını değiştirir"). Yanlış şık, öğrencinin gerçekten düşebileceği yanılgıdır.
6. **Zorluk artsın.** Ders içinde kolaydan zora gidilir. Son alıştırma `boss:true` olur. İleri konular basitleştirilip boşaltılmaz: sayı, birim, oran, kod kalır.
7. **İpucu öğretsin.** `tip` cevabı söylemez, düşünme yolunu gösterir. `neden` doğru cevaptan sonra bir cümleyle sebebini anlatır.
8. "Sen" dili, sıcak ve sade Türkçe. Uzun tire (—), emoji ve ünlem yığını yok.

Ders başına 5-7 alıştırma. En az üçü oynanan tür olmalı (`oyna`, `devre`, `kaydir`, `iz`, `tamir`, `yerlestir`, `bagla`, `ayir`, `hizli`, `kod`).

## Biçim

```js
dersYaz('mk04',{title:'Kaldıraçlar',ex:[ {t:'oyna',...}, {t:'info',...} ]});
kupaYaz('mk2',[ ...6 soru... ]);   // kupada yalnız: mc, sec, evet, iz, tamir, devre, kaydir, kod, bagla, ayir
```
Ders kimlikleri ve sırası değişmez. Görev derslerinde (`...g`) `gorev:{h:'Kısa başlık',p:'Bir iki cümlelik hikâye'}` verilir, ayrıca `info` ile hikâye anlatılmaz.

## Uyarlanan zorluk: `sv`

Her türde `sv:[kolay,orta,zor]` verilebilir. Üç nesneden biri alıştırmanın üstüne yazılır. Öğrencinin son başarılarına göre seçilir; başlangıç "orta"dır.
```js
{t:'oyna',sahne:'terazi',q:'Tahterevalliyi dengele.',tip:'Ağırlık × uzaklık iki yanda eşit olmalı.',
 sv:[{sol:[[20,2]],sag:[20]},{sol:[[20,2]],sag:[40]},{sol:[[30,4]],sag:[20,40]}]}
```
Derslerin en az iki alıştırmasında `sv` olsun. `q` üç basamakta da doğru kalmalı; gerekiyorsa `sv` içinde `q` da değiştirilir.

## Türler

Var olanlar:
- `info` `{h,p,adim?,code?,fig?}` · `mc` `{q,opts,a,tip,code?,mono?}` · `tahmin` `{q,once,sonra,opts,a,neden,tip}` (figür adları eski derstekiyle aynı kalmalı)
- `sec` `{q,kart:[[resim,ad],...],a,tip}` 2-4 resimden birini seç · `evet` `{q,kart:[[resim,ad,true|false],...],tip}` 3-6 kart, tek tek gelir · `sira` `{q,kart:[[resim,ad],...]}` 3-5 kart, doğru sırayla yazılır
- `ayir` `{q,kutular:['A','B'],ogeler:[['ad',0],...],tip}` · `hizli` `{q,sol,sag,sure,kartlar:[['ad',1],...],tip}` (1: sağ)
- `devre`, `kaydir`, `kod`: eski derslerdeki örneklerin biçimi aynen geçerli. Yeni sayılar verirken eski örnekteki aralıkları koru.

Yeni:
- `iz` **Bilgisayar sensin.** Kod satır satır ilerler, öğrenci her adımda ne olacağını seçer.
  `{t:'iz',q,code:'x = 4\nx = x + 2\nprint(x)',adim:[{s:0,k:'x',v:'4',oto:1},{s:1,k:'x',v:'6',y:['2','42'],ip:'Kutudaki 4 e 2 ekle.'},{s:2,k:'ekran',v:'6',y:['x','4']}]}`
  `s` satır sırası (0'dan), `k` kutu adı ya da `'ekran'` ya da `'kosul'` (`v` 'doğru'/'yanlış'), `v` doğru değer, `y` yanlış seçenekler (1-2), `ip` o adımın ipucu, `oto:1` kendiliğinden oynar. 3-6 karar olmalı. `adim` programın gerçek çalışma sırasını izler.
- `tamir` **Hatayı bul, onar.** `{t:'tamir',q,kod:'satır1\nsatır2',hata:1,sec:['doğru satır','yanlış onarım','yanlış onarım'],cikti:['ekranda görünen'],tip,duz?:true}`
  Önce hatalı satıra dokunulur, sonra onarım seçilir. `sec[0]` doğrudur (uygulama karıştırır). `duz:true` günlük dil listesi içindir.
- `yerlestir` **Parçayı yerine sürükle.** `{t:'yerlestir',q,zemin:'robot',yuva:{sensor:'Engeli görür',teker:'Robotu yürütür',beyin:'Karar verir'},parca:[['mesafesensor','Mesafe sensörü','sensor'],['teker','Tekerlek','teker'],['cip','Beyin','beyin']],fazla:[['pil','Pil']]}`
  Yuvada görev yazar, parça üstüne sürüklenir. Zeminler ve yuvaları: `robot` (sensor, kol, beyin, pil, teker, toplayici) · `vinc` (motor, disli, makara, kanca) · `sema` (ust, sag, alt, sol: devre halkasının dört kenarı) · `sera` (tavan, duvar, toprak, su) · `tezgah` (a, b, c, d: dört genel yer).
- `bagla` **Kabloyu bağla.** `{t:'bagla',q,cift:[[resimSol,'Sol ad',resimSag,'Sağ ad'],...]}` 3-4 çift. Resim yoksa `null`. `mono:true` kod yazısı için.
- `oyna` `{t:'oyna',sahne,q,tip,neden,...}` aşağıdaki sahneler.
- `ogret` **Makineye öğret.** `{t:'ogret',q,sahne:'meyve'|'parca'|'atik'|'gece',kac:3,tip}` Çocuk örnek seçer, makine en yakın komşuyla öğrenip sınava girer. `kac` azaldıkça zorlaşır. `{sahne:'yuz',bozuk:true}` yanlış etiketli örneği çıkarır.
- `istem` **Bilge'ye iste.** `{t:'istem',q,parca:[{m:'Uzay hakkında',g:1,yok:'Eksikse Bilge ne der'},{m:'Adım Elif.',y:'Neden yazılmaz'}],cevap,tip}` Parçalarla istek kurulur. `g:1` gerekli, `y` yazılmaması gereken parça (kişisel bilgi, kopya isteği, belirsiz söz). Zararsız bir şeyi `y` yapma. Cevaplar hazırdır, hiçbir şey internete gitmez.

## Sahneler

**Mekanik**
- `kuvvet` `{guc:2..5,zemin:'yol'|'buz'|'hali'}` Yaylı fırlatıcıyı çek, arabayı tam park yerine durdur. `guc` doğru çekme kademesi.
- `halat` `{sol:[2,1],secim:[1,2,3],hedef:'dur'|'sag'}` Sağ takıma robot koy: kutu dursun ya da sağa gitsin. Sayılar robotların kuvveti. `dur` için secim'den bir alt küme toplamı sol toplama eşit olmalı.
- `terazi` `{sol:[[kg,yer],...],sag:[kg,...],tema:'park'|'kol'|'kopru'}` Sağdaki yükleri 1-4 numaralı yerlere koyup dengele. Tam sayı çözümü olmalı.
- `devrilme` `{egim:12|18|24}` Taban genişliğini ve pilin yerini seç, robot eğik zeminde devrilmesin.
- `turla` `{motor,cikis,hedef,zincir?}` Bir turu bedava dene, sonra çıkış `hedef` tur atacak kadar motor turu kur (en çok 20 tur, sonuç tam sayı).
- `makara` `{yuk:4..12,guc:2..4}` Anka'nın gücü yetecek makara düzenini (1, 2 ya da 4 ip) seç, ipi çek. Doğrusu: yuk/ip <= guc koşulunu sağlayan en az ipli düzen.
- `rampa` `{yuk:4..12,guc:2..4,yer:2..6}` Kasayı kamyona çıkar. Rampa boyları 1,5 · 2 · 3 · 4 · 6 m, yükseklik 1 m. Gereken kuvvet yuk/boy. Boy `yer`den uzun olamaz.
- `cikrik` `{yuk:4..8,guc:1..3}` Kol uzunluğunu seç (1, 2, 4 kat), kolu çevirip kovayı çıkar. Gereken kuvvet yuk/kol.
- `disliyon` `{hedef:1|-1,ara:[0,1,2,3]}` Motorla çıkış arasına kaç dişli koymalı ki çıkış aynı (1) ya da ters (-1) yönde dönsün?
- `dislioran` `{motor:12,secim:[12,24,36],hedef:3,ne:'yavas'|'hizli'}` Çıkış dişlisini seç: `yavas` ve hedef 3 → çıkış 3 kat yavaş (çıkış = motor × hedef). `hizli` ve hedef 2 → çıkış 2 kat hızlı (çıkış = motor ÷ hedef). Doğru diş sayısı `secim` içinde olmalı, sayılar 8-48.
- `kasnak` `{yon:1|-1,hiz:'hizli'|'yavas'|'ayni'}` Çıkış kasnağının boyunu ve kayışı (düz, çapraz) seç.
- `boru` `{yol:4..7}` Kutuyu boruların üstünde yürüt. Arkada kalan boruyu öne taşı.
- `somun` `{is:'sik'|'sok'}` Somunu doğru yöne çevir.
- `kafes` `{bolme:2..4}` Köprüye çapraz çubuk ekle, kamyonla dene. Bölme başına bir çapraz yeter, fazlası ağırlıktır.
- `mancinik` `{hedef:2..5}` Germeyi (1-6) ve açıyı (30°, 45°, 60°) ayarla, topu hedefe at.
- `tank` `{harita:['..*','...','R..'],yon:0..3,en:6}` Sol ve sağ motora yön vererek yıldıza git. Haritada R robot, * yıldız, # engel. yon: 0 yukarı, 1 sağ, 2 aşağı, 3 sol. En çok 5 sütun, 4 satır.
- `silindir` `{is:'al'|'at',hiz:true|false}` İki silindirin yönünü seç, top içeri girsin ya da dışarı çıksın. `hiz:true` ise hız da seçilir.

**Elektronik**
- `telbul` `{boy:3|4,tohum:1..9}` Kablo parçalarını döndür, pilden lambaya yol kur, geri dön.
- `balon` `{}` Balonu saça sür, saç kalksın.
- `gecirgen` `{seyler:['civi','silgi','para','tahta','kasik','kablo','grafit','cam'],...}` 4 şey. Önce tahmin et, sonra devrede dene.
- `seripar` `{hedef:'biri'|'hepsi'}` Bir lamba çıkınca yalnız o sönsün (biri) ya da hepsi sönsün (hepsi). Devreyi seç, lambayı sök.
- `pilkutu` `{volt:3|4.5|6}` 1,5 V pilleri doğru yönde diz.
- `ledkur` `{volt:3|5|9,direnc:[47,220,1000]}` LED yönünü ve direnci seç. Doğru: akım 8-20 mA. LED 2 V harcar: I = (V-2)/R. Tam bir direnç bu aralığa düşmeli.
- `flas` `{atis:1..3}` Kondansatörü doldur, dolunca flaşı patlat.
- `transistor` `{}` Küçük sinyalle büyük motoru çalıştır.
- `gun` `{tur:'isik'|'nem'|'isi',alt:30,ust:50}` Eşiği ayarla, bütün günü oynat. Doğru eşik alt-ust arasında (0-100).
- `ariza` `{parca:3..5,bozuk:1..5}` Ölçü aletiyle noktaları yokla, kopuk parçayı bul.
- `ritimled` `{desen:'11001100'}` 8 dilimlik LED desenini YAK/SÖNDÜR blokları ile kur. Her dilim 250 ms.
- `trafik` `{yaya:true|false}` Işıkların sırasını ve sürelerini kur, kavşak kazasız çalışsın.

**Yazılım**
- `iso` `{harita:['R..*'],yon:0..3,en:4..10,dongu:true|false,hazir:['f','l'],kural:'mavi'}` 2.5D robot tahtası. Komutlar f (ileri), l (sola dön), r (sağa dön). R robot, * yıldız, # engel, m mavi kare. En çok 6 sütun, 5 satır.
  `dongu:true` bütün komutlar bir tekrar çerçevesinin içindedir, tekrar sayısı 2-9 seçilir. `hazir` hatalı bir programla başlatır, öğrenci düzeltir. `kural:'mavi'` robot kendiliğinden ileri gider, öğrenci yalnızca "mavi karedeysen ne yap" kuralını seçer (l, r).
- `ritim` `{desen:['sag','sag','vur'],kez:3}` Hedef figürü tek tur ve tekrar sayısıyla kur. Hareketler: sag, sol, vur, omuz. Desende 2-4 hareket, kez 2-5.
- `bant` `{sayilar:[3,12,8,15],op:'>',esik:10,birim:'kg',hedefAd:'Ağır kutular'}` Bantta gelen kutular için kuralı (işaret ve sayı) kur. op: > < >= <=. sayilar 4-6 tane, 0-99.
- `kumbara` `{ad:'can',bas:3,is:['can = can - 1','can = can * 2']}` Komutu okuyup kutudaki taş sayısını elle yap. Değerler 0-12, yalnız `ad = sayı`, `ad = ad + n`, `- n`, `* n`.
- `fonk` `{kural:'x * 2',secim:['x * 2','x + 2','x + 4']}` Sayı at, çıkanı gör, makinenin gizli kuralını bul. `secim[0]` doğru kural.
- `vagon` `{ad:'tren',liste:['elma','nar','incir'],is:[['oku',1],['ekle','kiraz'],['degis',0,'limon'],['say']]}` Kodun istediğini liste trenine yap.

## Resimler (`sec`, `evet`, `sira`, `yerlestir`, `bagla`)

Eldekiler: top kup kutu portakal kitap teker disli araba karpuz tuy tas kasik tahta silgi para civi fil fare kedi itmek cekmek pil lamba lamba:on vantilator vantilator:on zil zil:on fener fener:on kumanda robot dugme dugme:on priz kopuk yetiskin yildiz dur ok:yukari ok:asagi ok:sag ok:sol tohum filiz cicek corap ayakkabi disliDegen disliAyri

Yeni: makas bisiklet tahterevalli makara makarah rampa cikrik mil rulman civata somun percin kaynak rondela yag zincir kayis motor sasi kol asansor silindir kamera vinc celik ucgen kare karton semsiye sapka trafik:k trafik:s trafik:y telefon mum saat hesap tv kablo direnc led led:on diyot kondansator transistor arduino usb olcualeti isiksensor isisensor mesafesensor dokunmasensor nemsensor mikrofon pompa saksi cip goz kulak parmak termometre bocek klavye ekran canta agac bardak grafit
Yazılı kart: `yazi:5 V` (en çok 8 karakter, resim yerine büyük yazı).

## Gerçek mobil dokunma taraması

Normal Playwright paketi hızlı regresyonları çalıştırır. Tüm İlk Adım ve ileri
`oyna`, `yerlestir`, `bagla` sahnelerini her zorluk varyantıyla gerçek
mobil tarayıcı dokunuşlarıyla ayrıca sınamak için:

1. `cd tests && npm ci && npx playwright install chromium`
2. Depo kökünde başka bir terminalde `python3 -m http.server 8768`
3. `tests/` içinde `node mobile-scenes-audit.cjs 390x844 http://localhost:8768/`
4. Küçük telefon için aynı komutu `320x640` ile tekrarla.

Sadece belirli bir sahne için örneğin `AUDIT_FILTER='boru|balon'` ekle.
JSON raporunun konumunu `AUDIT_OUTPUT` ile seçebilirsin. Başarısız sahne
veya sayfa hatası varsa komut sıfır olmayan çıkış kodu verir. Test yalnızca
yerel sunucuya bağlanır, gerçek öğrenci kaydı veya sunucu verisi kullanmaz.
