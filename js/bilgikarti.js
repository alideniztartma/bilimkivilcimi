/* Her yerel günde bir kısa bilim bilgisi. Hesap, ağ veya yeni ödül mekaniği yok. */
'use strict';
const GUN_BILGI=[
 ['Işık','Gökkuşağı, güneş ışığının su damlalarında renklerine ayrılmasıyla oluşur.'],
 ['Uzay','Ay kendi ışığını üretmez; Güneş’ten gelen ışığı yansıtır.'],
 ['Fizik','Buz, sıvı sudan daha az yoğundur. Bu yüzden suyun üstünde yüzer.'],
 ['Ses','Ses yayılmak için maddeye ihtiyaç duyar; boş uzayda ses duyamazsın.'],
 ['Uzay','Güneş de bir yıldızdır; bize yakın olduğu için büyük görünür.'],
 ['Uzay','Dünya kendi ekseni çevresinde döndüğü için gece ve gündüz yaşarız.'],
 ['Fizik','Mıknatısın kuzey ve güney kutupları vardır. Aynı kutuplar birbirini iter.'],
 ['Işık','Aynalar ışığı yansıtır; periskoplar bu özelliği kullanır.'],
 ['Mekanik','Uzun bir salıncak ipi, aynı yerde kısa ipe göre daha yavaş salınır.'],
 ['Canlılar','Balinalar balık değildir; akciğerleriyle hava soluyan memelilerdir.'],
 ['Bitkiler','Bitkiler ışık enerjisini kullanarak şeker üretir; buna fotosentez denir.'],
 ['Canlılar','Ahtapotların üç kalbi vardır.'],
 ['Ölçüm','Termometre sıcaklığı ölçer; cetvel ise uzunluğu ölçer.'],
 ['Elektronik','Basit bir devrede anahtar yolu kestiğinde akım durur.'],
 ['Uzay','Dünya’nın atmosferi, Güneş’ten gelen zararlı ışınların bir bölümünü engeller.'],
 ['Fizik','Sıcak hava, aynı basınçta soğuk havadan daha az yoğundur; sıcak hava balonu bu farkla yükselir.'],
 ['Bitkiler','Tohumların çimlenmesi için genellikle su, uygun sıcaklık ve oksijen gerekir.'],
 ['Dünya','Dünya’nın büyük bölümü okyanuslarla kaplıdır; bu sular tuzludur.'],
 ['Kodlama','Döngü, aynı komutu tekrar tekrar yazmak yerine onu yinelememizi sağlar.'],
 ['Mekanik','Bir gemi çelikten yapılsa bile içindeki hava ve geniş gövdesi sayesinde yüzebilir.']
];
function dailyFact(day=dkey()){const i=((dayNum(day)%GUN_BILGI.length)+GUN_BILGI.length)%GUN_BILGI.length;return GUN_BILGI[i]}
function dailyFactCard(compact=false){const [category,fact]=dailyFact();
  const label='<span class="daily-fact-icon">'+ic('bulb',25)+'</span><span class="daily-fact-title"><small>'+esc(category)+'</small><b>Günün kıvılcımı</b></span>';
  return compact?'<details class="daily-fact mini-fact"><summary>'+label+'<span class="daily-fact-open">Keşfet <span aria-hidden="true">›</span></span></summary><p>'+esc(fact)+'</p></details>':
  '<article class="daily-fact"><div class="daily-fact-header">'+label+'</div><p>'+esc(fact)+'</p></article>';
}
