/* #BilimKıvılcımı · Derslerin hızı ve çizgi roman açılışları: hepsi buradan ayarlanır. ilkadim-motor.js'ten ÖNCE yüklenir. */
'use strict';
/* Sahne canlandırmaları, adım geçişleri ve çizgi roman açılışı bu kadar kat hızlı oynar (1: ilk hız, 1.33: süreler dörtte bir kısa).
   Çocuğun kendi oynadığı oyun sahnesi (elle:1, Çark'ın oyunu) etkilenmez: zorluğu değişmesin. */
const DERS_HIZ=1.33;
/* Cevaptan doğru/yanlış paneline kadar geçen süre (ms). Çocuk önce dokunduğu şeyin sonucunu görür, panel hemen arkasından gelir.
   Resimli ve yazılı sorular ile kendi kendine biten sahneler bunun bir kısmını bekler (check'in döndürdüğü bekle: 0-1). Hız turunda beklenmez. */
const PANEL_SURE=450;
/* "Büyük meydan okuma" ekranı (ms). Dokununca hemen geçer. */
const MEYDAN_SURE=700;
/* Ders çizgi roman açılışıyla mı, doğrudan ilk soruyla mı başlasın? Kapalı listesindekiler doğrudan başlar; hikâyeleri silinmedi
   (js/cizgi-acilis.js ve js/u/), kimliği listeden çıkınca geri gelir.
   Açılış dört biçimde gelir, aynı ünitede art arda aynı biçim gelmez: iki (iki kare), merak (ikinci kare dokununca açılır),
   tek (tek kare), serit (üç kısa şerit). Bir derse özel biçim vermek için bicim:{u1l1:'tek'} yaz. */
const ACILIS={
 kapali:['yi3','u1l2','u2l3','u3l3','u4l2','u5l4','yz3','u7l3','u8l2','u9l2','u9l4','ual3','yzk2','yzk3','yzu3','yzu4',
  'mi4','mk02','mk05','mk09','mk11','mk14','mkr2','mks3','mks4','mkc3',
  'ei3','ei4','ek03','ek05','ek09','ek11','ek15','eka3','ekm3','ekl3'],
 sira:['iki','merak','tek','serit'],
 bicim:{}};
const acilisVar=id=>!ACILIS.kapali.includes(id);
const acilisBicim=id=>{if(ACILIS.bicim[id])return ACILIS.bicim[id];const ui=U.findIndex(u=>u.lessons.some(l=>l.id===id)),n=ui<0?0:U[ui].lessons.filter(l=>acilisVar(l.id)).findIndex(l=>l.id===id);return ACILIS.sira[(Math.max(0,ui)+Math.max(0,n))%ACILIS.sira.length]};
document.documentElement.style.setProperty('--hz',(1/DERS_HIZ).toFixed(3));
