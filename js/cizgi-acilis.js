/* #BilimKıvılcımı · Derslerin çizgi roman açılışları. Motor: js/cizgi.js, anlatım: docs/ders-tasarimi.md
   Her derste iki kare: önce sorun, sonra bugünkü iş. Söz en çok 4 kelime. Kare 360×190, zemin 150'de.
   Satır: kimlik:[ortam,[söz,ses,ruh hali,yan,parçalar],[...], altyazı?]  yan: 's' Anka solda, 'g' Anka sağda.
   Parça: 'resim x ölçü [hareket|-] [y] [açı]' (y yoksa yere oturur) ya da hazır svg. Hareketler: zip tit don nod sal kac.
   js/u/*.js dosyalarından sonra yüklenir. */
'use strict';
(function(){
const {S2,S3,Anka,golge,dunya,yazi}=OC,GOK={atolye:'#F1E2BF',lab:'#E6EFE9',gece:'#2C3452',saha:'#DCE6EC',bahce:'#D6E9EA'};
const parca=p=>{if(p[0]==='<')return p;const [k,x,s,c,y,r]=p.split(' '),z=+s;if(k[0]==='!')return `<g transform="translate(${x} ${y||60})"><g class="${c&&c!=='-'?'cz-'+c:''}">${yazi(0,0,k.slice(1),{s:z,c:GK.ember})}</g></g>`;
 const yy=y&&y!=='-'?+y:162-37*z;return (y&&y!=='-'?'':golge(+x,162,40*z))+`<g transform="translate(${x} ${yy.toFixed(1)})${r?` rotate(${r})`:''} scale(${z})" data-r="${k}"${y&&y!=='-'?' data-h':''}><g class="${c&&c!=='-'?'cz-'+c:''}">${iaRes(k)}</g></g>`};
const HAL={wow:'cz-tit',cheer:'cz-zip',sad:'cz-sal',think:'',happy:'',sleep:'',love:'cz-zip'};
const kare=(ort,[soz,ses,m,yan,ic])=>{const x=yan==='g'?296:64,h=m==='cheer'?108:98;return{soz,ses,kuy:yan==='g'?'sag':'sol',yer:(yan==='g'?'right':'left')+':25%;top:6%',
 ic:()=>`<rect y="-40" width="360" height="44" fill="${GOK[ort]}"/>${dunya(190,150,ort)}${ic.filter(Boolean).map(parca).join('')}${golge(x,169,h*.36)}<g class="${HAL[m]||''}">${Anka(x,170,h,m)}</g>`}};
/* Hazır küçük çizimler */
const ok='<g class="cz-sal"><path d="M150 112h52M188 94l20 18-20 18" fill="none" stroke="#D65A3A" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g>',
 soru=(x,y)=>`!? ${x} 50 zip ${y||74}`,ter='<path d="M104 84q8 11 0 15q-8 -4 0 -15ZM28 92q8 11 0 15q-8 -4 0 -15Z" fill="#7FB4CF" stroke="#2F2E24" stroke-width="2"/>',
 yokus=`<path d="M120 150L330 78H360V150Z" fill="#B98A4E" ${S3}/>`,kasa=`<rect x="196" y="92" width="140" height="58" rx="5" fill="${GK.blue}" ${S3}/><circle cx="226" cy="154" r="15" fill="#3A392F" ${S3}/><circle cx="308" cy="154" r="15" fill="#3A392F" ${S3}/>`,
 ip='<path d="M250 4V60" stroke="#2F2E24" stroke-width="5"/>',sac=`<g class="cz-tit"><circle cx="230" cy="86" r="34" fill="${GK.red}" ${S3}/><path d="M230 120l-7 11h14Z" fill="${GK.red}" ${S2}/><path d="M230 131q9 20 -4 36" fill="none" stroke="#2F2E24" stroke-width="3"/><path d="M216 70q6 -9 16 -9" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g><path d="M118 84l16 -8M122 98h18M116 112l16 8" stroke="${GK.gold}" stroke-width="5" stroke-linecap="round"/>`;
const A={
/* Yazılım */
yi1:['bahce',['Yıldız çok uzakta!','hop','wow','s',['cark 150 .8','yildiz 304 .62 sal 78']],['Oklar yol göstersin!','vij','cheer','s',['ok:sag 158 .5 zip','ok:sag 218 .5 zip','ok:yukari 278 .5 zip','yildiz 322 .4 sal 78']]],
yi2:['bahce',['Çorabım dışarıda kaldı!','tuh','wow','s',['ayakkabi 206 .9','corap 292 .78 tit']],['Önce çorap, sonra ayakkabı!','oldu','cheer','s',['!1 172 34 - 92','corap 206 .72','!2 262 34 - 92','ayakkabi 306 .72']]],
yi3:['bahce',['Tek tek yoruldum!','tuh','sad','s',[ter,'ok:sag 176 .5 - - 9','ok:yukari 238 .5 - - -12','ok:sol 300 .5 - - 7']],['Hepsini birden dizelim!','virr','cheer','s',[`<rect x="138" y="100" width="206" height="62" rx="12" fill="#FFF8EC" ${S3}/>`,'ok:sag 172 .5 zip 131','ok:sag 241 .5 zip 131','ok:yukari 310 .5 zip 131']]],
yig:['gece',['Yıldızlar yere düşmüş!','patir','wow','s',['yildiz 170 .5 tit','yildiz 246 .6 tit','yildiz 318 .45 tit']],['Robotla hepsini toplayalım!','vij','cheer','s',['cark 180 .85 zip','yildiz 262 .5 sal 78','yildiz 320 .4 sal 48']],'Yıldızları gökyüzüne geri verelim!'],
u1l1:['atolye',['Kutu boş gitmiş!','tuh','wow','s',['kutu 220 .85 tit','kitap 312 .66']],['Demek sıra önemliymiş!','sayfa','think','s',['tarif 180 .8','ok:sag 246 .36 - 122','kutu 312 .72']]],
u1l2:['bahce',['Robot, buraya gel!','vij','wow','s',['cark 286 1 tit']],['Üç komut yeter!','oldu','cheer','s',['ok:yukari 164 .56 zip','donsag 232 .66 zip','donsol 304 .66 zip']]],
u1l3:['atolye',['Robot kayaya çarptı!','gum','wow','s',['cark 208 .85 tit - -9','tas 304 .85']],['Programda böcek var!','patir','think','s',['tamirli 200 .9','bocek 304 .7 tit']]],
u1l4:['saha',['Künefem nerede kaldı?','tuh','sad','s',['cark 236 .95 tit',soru(320,100)]],['Parçalarını biz bulalım!','vij','cheer','s',['teker 172 .55 sal','disli 236 .6 don','pil 306 .6 zip']],'Çark\'ı onar, künefe yola çıksın!'],
u2l1:['bahce',['Şişir, şişir, yoruldum!','patir','sad','s',[ter,'hava 178 .8 zip','fare 252 .62','balon 316 .8 sal 66']],['Döngü bizim için yapsın!','virr','cheer','s',['dng 220 1.1 zip','balon 316 .85 sal 60']]],
u2l2:['bahce',['Bütün çiçekler susamış!','tuh','wow','s',['cicek 176 .62 sal','cicek 242 .62 sal','cicek 308 .62 sal']],['Robot turla sulasın!','vij','cheer','s',['cark 166 .85 zip','damla 226 .4 tit 96','cicek 290 .8 sal']]],
u2l3:['lab',['Dört top istiyorum!','hop','wow','s',['kulah 190 .7 -','dtop 256 .5 zip','dtop 312 .5 zip','visne 286 .4 zip 80']],['Döngüyle üst üste!','oldu','cheer','s',['dng 190 .95 zip','dond 292 1.1 sal']]],
u2l4:['bahce',['Halay başlıyor!','davul','cheer','s',['robot 180 .7 zip','robot 246 .7 zip','robot 312 .7 zip','mendil 142 .4 sal 80']],['Hep aynı adımlar!','oldu','think','s',['dng 180 .8','dans 250 .62 zip','dans 314 .62 zip']],'Halayı döngüyle programla!'],
u3l1:['bahce',['Önümde taş var!','gum','wow','s',['cark 186 .85 tit','tas 296 .75']],['Taş varsa zıpla!','hop','cheer','s',['cark 184 .8 zip 96','zipla 292 1']]],
u3l2:['bahce',['Yağmur mu yağacak?','tik','think','s',['yagmurlu 200 .9 sal 104','gunesli 304 .8 don 100']],['Robot kendisi baksın!','hop','cheer','s',['cark 186 .85 zip','semsiye 292 .85 sal']]],
u3l3:['lab',['Of, çok sıcak!','tuh','sad','s',[ter,'termometre 204 1 tit','vantilator 304 .9']],['Robot dereceye baksın!','virr','cheer','s',['krs 196 .95 zip','vantilator:on 304 .95']]],
u3l4:['saha',['Herkes aynı anda geçiyor!','gum','wow','s',['araba 176 .7 tit','ambulans 262 .8 tit','kisi 332 .62 tit']],['Işıklara kural lazım!','tik','cheer','s',['trafik:k 186 .95','trafik:s 252 .95','trafik:y 318 .95']],'Kavşağın kurallarını sen yaz!'],
u4l1:['lab',['Kaç gözü olsun?','hop','think','s',['canavar 260 1.1 sal',soru(166)]],['Sayıyı kutuya yazalım!','kare','cheer','s',['dkutu 200 1.05 zip','canavar 308 .78 sal']]],
u4l2:['lab',['Daha çok göz istiyor!','hop','wow','s',['canavar 214 1.05 tit','goz 318 .5 zip 90']],['Kutudaki sayıyı artıralım!','kare','cheer','s',['dkutu 206 1.05 zip','!+1 306 46 zip 100']]],
u4l3:['bahce',['Kaç koyun geçti?','hop','think','s',['koyun 168 .62 zip','koyun 240 .62 zip','koyun 312 .62 zip']],['Bir sayaç saysın!','tik','cheer','s',['dkutu 200 1 zip','koyun 306 .8 zip']]],
u4l4:['gece',['Kendi oyunum olsa!','hop','love','s',['yildiz 180 .5 sal 84','altin 246 .6 zip','kalp 318 .5 zip 88']],['Kuralları biz yazalım!','oldu','cheer','s',['oyunrobot 214 .95 zip','altin 304 .7 sal 84']],'Puanı ve canı sen ayarla!'],
u5l1:['atolye',['Robot, konuşsana!','tik','wow','s',['robot 208 .95','mesaj_ 304 .7 tit 84']],['Python ile konuşturalım!','virr','cheer','s',['py 206 1.05 zip','robot 312 .75 zip']]],
u5l2:['atolye',['Adımı unutmuş!','tuh','sad','s',['robot 224 .95 sal',soru(310)]],['Kutuya yazalım!','kare','cheer','s',['dkutu 196 .95 zip','py 306 .95']]],
u5l3:['atolye',['Beş kez yazmışım!','tuh','sad','s',[ter,'pyt 190 .72 - 60','pyt 190 .72 - 104','pyt 296 .72 - 60','pyt 296 .72 - 104','pyt 244 .72 - 146']],['Tek döngü yeter!','oldu','cheer','s',['dng 196 1 zip','robot 306 .85 zip']]],
u5l4:['bahce',['Kim geçebilir?','tik','think','s',['kapi 210 1.05','kisi 306 .72']],['Boyuna kod baksın!','virr','cheer','s',['pyt 206 .9 zip','kapi 310 .85']]],
u5l5:['lab',['Hesap ne kadar?','tik','think','s',['tost 200 .85','ayran 300 .85']],['Kasayı biz yazalım!','oldu','cheer','s',['kasa 222 1.15 zip','para 318 .5 don']],'Kantinin kasasını kodla!'],
/* Yapay zekâ */
u9l1:['lab',['Bu ne ki?','tik','wow','s',['robot 206 .95 sal','elma 304 .75 tit']],['Örnek görürse öğrenir!','oldu','cheer','s',['elma 176 .55 zip','elma 232 .5 zip','robot 312 .85']]],
u9l2:['lab',['Mavi topu tanımadı!','tuh','sad','s',['robot 206 .95 sal',`<circle cx="304" cy="132" r="28" fill="${GK.blue}" ${S3}/>`]],['Çeşit çeşit örnek lazım!','hop','cheer','s',['top 176 .6 zip',`<g class="cz-zip"><circle cx="240" cy="138" r="23" fill="${GK.blue}" ${S3}/></g>`,'karpuz 306 .62 zip']]],
u9l3:['lab',['Muza elma dedi!','tuh','wow','s',['robot 206 .95 tit','muz 304 .8']],['Biri kutuları karıştırmış!','patir','think','s',[`<path d="M150 112h76v50h-76Z" fill="#B98A4E" ${S3}/><path d="M260 112h76v50h-76Z" fill="#B98A4E" ${S3}/>`,'muz 188 .56 tit 100','elma 298 .56 tit 100']]],
u9l4:['lab',['Robot emin değil!','tik','think','s',['robot 206 .95 sal',soru(304)]],['Emin değilse sorsun!','oldu','cheer','s',['emin 196 1 zip','robot 306 .8']]],
u9l5:['bahce',['Atıklar karışmış!','patir','wow','s',['folyo 176 .6 tit','cam 234 .6 tit','muz 306 .66 tit']],['Ayıran robot yapalım!','virr','cheer','s',['robot 190 .9 zip',`<path d="M250 116h40v46h-40ZM300 116h40v46h-40Z" fill="${GK.blue}" ${S3}/><path d="M246 112h48M296 112h48" stroke="#2F2E24" stroke-width="7" stroke-linecap="round"/>`]],'Çöpü ayıran robotu eğit!'],
yzk1:['lab',['Robot cevap yazdı!','tik','wow','s',['robot 206 .95','mesaj_ 304 .75 zip 84']],['Cevabı nereden buldu?','sayfa','think','s',['kitap 186 .75','kitap 256 .6','robot 320 .66']]],
yzk2:['atolye',['Bunu istememiştim!','tuh','sad','s',['robot 188 .8','cizim 294 1.05 tit']],['Açık açık anlatalım!','hop','cheer','s',['mesaj_ 190 .85 zip 96','cizim 302 .95 zip']]],
yzk3:['lab',['Bu doğru mu?','tik','think','s',['robot 190 .85','orumcek_ 300 .85 tit']],['Kitaba da bakalım!','sayfa','cheer','s',['kitap 212 1.05 zip','evet 312 .6 zip']]],
yzk4:['lab',['Adresimi soruyor!','tuh','wow','s',['telefon 210 1 tit','mesaj_ 306 .7 - 84']],['Dur, bu özel!','gum','think','s',['kilit_ 212 1 zip','adkart_ 312 .8']]],
yzk5:['atolye',['Ödevim çok zor!','tuh','sad','s',['kitap 196 .85','kok_ 304 .85']],['Yardım al, kendin yaz!','oldu','cheer','s',['robot 196 .85 zip','kalem_ 304 .8 sal']],'Robottan yardım al, ödevi kendin yap!'],
yzu1:['lab',['Fil mi uçuyor?','hop','wow','s',['konu_ 256 1.35 sal']],['Dedektif gibi bakalım!','tik','think','s',['rontgen 196 .95 sal','foto_ 304 .9']]],
yzu2:['saha',['Kapı bana açılmadı!','gum','sad','g',['kapi 92 .95','robot 178 .6']],['Herkese açılsın!','oldu','cheer','s',['kapi 178 1','kisiler 288 1.1 zip']]],
yzu3:['atolye',['Aklıma fikir gelmiyor!','tuh','sad','s',['kalem_ 202 .8 sal',`<rect x="258" y="86" width="78" height="76" rx="5" fill="#fff" ${S3}/>`]],['Fikri al, sen boya!','hop','cheer','s',['robot 184 .8 zip','tablo_ 296 1.05']]],
yzu4:['lab',['Robot nasıl görüyor?','tik','think','s',['robot 206 .95','top 304 .7']],['Her şeyi kare kare!','patir','wow','s',['goz_ 188 .8 -','kareli 296 1.05']]],
yzu5:['atolye',['Gazete yarına yetişmeli!','tik','wow','s',['foto_ 186 .8 tit','kalem_ 250 .7','mesaj_ 316 .66']],['Haydi, iş başına!','sayfa','cheer','s',['robot 184 .8 zip',`<rect x="246" y="78" width="92" height="84" rx="4" fill="#FFF8EC" ${S3}/><path d="M256 92h72M256 134h72M256 146h50" stroke="#2F2E24" stroke-width="4" stroke-linecap="round"/><rect x="256" y="102" width="34" height="24" fill="${GK.gold}" ${S2}/><path d="M298 106h30M298 116h30" stroke="#2F2E24" stroke-width="3" stroke-linecap="round"/>`]],'Robot yardım etsin, son sözü sen söyle!'],
/* Mekanik */
mk01:['bahce',['Her şey dönüyor!','virr','wow','s',['kapidolap 210 1.25 don','teker 316 .6 don']],['İzini takip edelim!','vij','cheer','s',['iz:daire 206 1 don 104','iz:duz 306 .85 sal 116']]],
mk02:['bahce',['Araba çok ileri gitti!','vij','wow','s',['araba 300 .75 tit','!P 186 34 - 146']],['Gücü ayarlayalım!','gum','cheer','s',['iterobot 208 1','cekrobot 310 .8']]],
mk03:['saha',['Robot devriliyor!','gum','wow','s',['durus:dar 246 1.3 tit 104 24']],['Daha sağlam kuralım!','oldu','cheer','s',['durus:genis 256 1.2 - 118']]],
mkg1:['bahce',['Oyun parkı bozulmuş!','tuh','sad','s',['tahterevalli 186 .9 -','kapidolap 300 1.1 tit']],['Birlikte onaralım!','virr','cheer','s',['disli 176 .6 don','teker 240 .55 don','kaydirak 314 .8']],'Parktaki oyuncakları çalıştır!'],
mk04:['bahce',['Kaya yolu kapatmış!','gum','wow','s',['tas 256 1.35']],['Çubukla kaldıralım!','hop','cheer','s',['kaldir 256 1.4']]],
mk05:['saha',['Kutu çok ağır!','tuh','sad','s',[ter,'kutu 256 1.1 tit']],['Makara takalım!','cek','cheer','s',[ip,'makara 252 1.1 sal 98']]],
mk06:['saha',['Kamyona nasıl çıkacak?','tuh','think','s',[kasa,'kutu 154 .62 tit']],['Rampadan iteriz!','cek','cheer','s',[yokus,'kutu 246 .6 - 87 -19']]],
mkg2:['bahce',['Bugün taşınıyoruz!','gum','wow','s',['dolap 182 .9','kutu 252 .75','kutu 316 .6 tit']],['Makineler yardım etsin!','cek','cheer','s',['makara 178 .8 - 112','elarabasi 246 .8','rampa 316 .75']],'Eşyaları makinelerle taşı!'],
mk07:['atolye',['Saatim durmuş!','tuh','sad','s',['saat 256 1.35 tit']],['Dişlisi düşmüş!','tik','think','s',['disliAyri 214 1.3','saat 318 .7']]],
mk08:['saha',['Robot yokuşu çıkamıyor!','tuh','sad','s',[yokus,'cark 216 .7 tit 92 -14']],['Büyük dişli takalım!','virr','cheer','s',['cift 256 1.4 zip']]],
mk09:['atolye',['Teker çok uzakta!','tuh','think','s',['disli 168 .7 don','teker 310 .85']],['Kayışla bağlayalım!','virr','cheer','s',['kayis 250 1.5 tit']]],
mkg3:['saha',['Saat kulesi susmuş!','tuh','sad','s',[`<path d="M208 150V44H304V150Z" fill="#D9B27C" ${S3}/><path d="M198 46L256 2L314 46Z" fill="${GK.terra}" ${S3}/>`,'saat 256 .85 tit 92']],['Usta biz oluruz!','virr','cheer','s',['cift 196 .95 zip','zil 304 .85 sal']],'Kulenin saatini yeniden çalıştır!'],
/* Elektronik */
ei1:['gece',['Fenerim yanmıyor!','tuh','sad','s',['fener 250 1.1 tit']],['Pili bitmiş!','tik','think','s',['pilbos 194 .9 tit','ok:sag 252 .34 - 122','pildolu 312 .8 zip']]],
ei2:['lab',['Kablo kopmuş!','patir','wow','s',['kopuk 250 1.35 tit 116']],['Dokunma, uzaklaş!','gum','think','s',['dur 220 1 zip','priz 316 .7']]],
ei3:['lab',['Lamba neden yanmıyor?','tik','think','s',['devreKopuk 250 1.35 - 102']],['Yolu tamamlayalım!','oldu','cheer','s',['devre 250 1.35 - 102']]],
ei4:['gece',['Işıkta uyuyamıyorum!','tuh','sad','s',['lamba:on 230 1.15 -','dsaat 324 .5']],['Düğmeye basalım!','tik','cheer','s',['dugme 206 1 zip','parmak 304 .75 sal']]],
ei5:['atolye',['Telim kısa kaldı!','tuh','wow','s',['kablo 196 .9 tit','lamba 304 .85']],['Kaşık olur mu?','hop','think','s',['kasik 200 .95 sal','silgi 304 .8']]],
eig:['gece',['Karanlıktan korkuyorum!','tuh','sad','s',['lamba 256 1.1']],['Gece lambası yapalım!','oldu','cheer','s',['pil 178 .7 zip','kablo 246 .65 zip','lamba:on 318 .75']],'Anka\'nın gece lambasını yak!'],
ek01:['lab',['İçinde ne var?','tik','think','s',['hesap 204 .95','kumanda 304 .9 tit']],['Röntgenle bakalım!','vij','cheer','s',['rontgen 206 1.1 sal','cip 312 .7']]],
ek02:['lab',['Saçım havalandı!','hop','wow','s',[sac]],['Elektriği telde akıtalım!','virr','cheer','s',['pil 186 .75 zip','devre 300 .95']]],
ek03:['atolye',['Hangisi elektriği geçirir?','tik','think','s',['kasik 180 .75','silgi 246 .7','para 312 .62']],['Deneyip görelim!','oldu','cheer','s',['devre 250 1.35 - 102']]],
ekg1:['gece',['Lambam gece yanmıyor!','tuh','sad','s',['lamba 200 1','gece 312 .7 sal 74']],['İçini onaralım!','tik','cheer','s',['cip 186 .75 zip','isiksensor 250 .75 zip','pil 316 .7 zip']],'Karanlıkta kendi yanan lamba yap!'],
ek04:['atolye',['Bu parçalar ne?','patir','wow','s',['lamba 176 .7 tit','dugme 244 .7 tit','pil 314 .7 tit']],['Çalıştırıp görelim!','oldu','cheer','s',['baglama 256 1.35 - 100']]],
ek05:['gece',['Işık zinciri söndü!','patir','wow','s',['<path d="M130 60Q240 108 350 56" fill="none" stroke="#2F2E24" stroke-width="5"/>','lamba 172 .5 tit 100','lamba 242 .5 tit 110','lamba 312 .5 tit 98']],['Hangisi bozuk?','tik','think','s',['lamba 176 .7 sal','lamba 246 .7 sal','lamba 316 .7 sal']]],
ek06:['gece',['Biri söndü, öteki yanıyor!','tik','wow','s',['lamba 206 .95','lamba:on 306 .95']],['Yolları ayrıymış!','oldu','cheer','s',['baglama 256 1.35 - 100']]],
ekg2:['gece',['Ağaç evim karanlık!','tuh','sad','s',['agac 206 1.35','evcik 306 .9']],['Işıkları kuralım!','oldu','cheer','s',['agac 206 1.35','lamba:on 312 .8 -','kablo 262 .45 - 140']],'Ağaç evin ışıklarını kur!']
};
/* Ünite dosyaları kendi açılışını aynı biçimde CIZGI.ekle({kimlik:[...]}) ile verir */
Object.assign(A,CIZGI.EK);
for(const id in A){const [ort,a,b,is]=A[id];CIZGI.yaz(id,{is,kare:[kare(ort,a),kare(ort,b)]})}
})();
