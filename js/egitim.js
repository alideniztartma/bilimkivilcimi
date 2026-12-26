/* #BilimKıvılcımı · Alanlar: Yazılım, Mekanik, Elektronik, Yapay Zeka
   Her alan, kodlama yolundaki gibi ünitelerden oluşan bir yol haritasıdır.
   Yeni ünite eklemek için U.push(...) ile field alanı verilmiş bir ünite ekleyin.
   Ünitenin dersleri, rehberi (guide) ve kupa adı (badge) olmalı. "soon" listesi yolun sonunda "Yakında" diye görünür. */
'use strict';

const FIELDS=[
 {id:'yazilim',title:'Yazılım',icon:'code',desc:'Algoritmadan Python\'a, fonksiyonlardan kendi oyununa kadar.',soon:[]},
 {id:'mekanik',title:'Mekanik',icon:'gear',desc:'Kuvvetten dişlilere, basit makinelerden robotun mekanik sistemlerine.',soon:[]},
 {id:'elektronik',title:'Elektronik',icon:'chip',desc:'Akımdan devrelere, sensörlerden Arduino ile kodlamaya.',soon:[]},
 {id:'yapayzeka',title:'Yapay Zeka',icon:'bulb',desc:'Makine nasıl öğrenir, yapay zekâ akıllıca nasıl kullanılır.',soon:[]}
];
U.forEach(u=>{if(!u.field)u.field='yazilim'});
U.forEach((u,i)=>{if(!u.badge)u.badge=['Algoritmacı','Döngü Ustası','Karar Verici','Kutu Bekçisi','Pythoncu'][i]});

U.push(
/* ===== MEKANİK (FRC) ===== */
MEK[2],MEK[3],MEK[4],
/* ===== ELEKTRONİK 3-5. üniteler: eski FRC elektronik ünitelerinin (e1-e3) yerinde. Kupa kayıtları ünite sırasına bağlı. ===== */
ELK[2],ELK[3],ELK[4]
);

/* Mekanik 1. ve 2. üniteler: eski temel ünitelerin (tm1, tm2) yerinde. Kupa kayıtları ünite sırasına bağlı. */
U.push(MEK[0],MEK[1]);

/* Elektronik 1. ve 2. üniteler: eski temel ünitelerin (te1, te2) yerinde. */
U.push(ELK[0],ELK[1]);

/* Yazılım 7. ünite (Fonksiyonlar): yeni üniteler hep sona eklenir. */
U.push(YAZ7);
/* Yazılım 8. ünite (Listeler) ve Elektronik 6. ünite (Arduino) */
U.push(YAZ8,ELK6);
/* Mekanik 6. ünite (Robotun mekanik sistemleri) */
U.push(MEK6);
/* İlk Adım üniteleri: her alanın en başında görünür (ord), ama kupa kayıtları bozulmasın diye listenin sonunda durur. */
U.push(ILK_MEK,ILK_ELK,ILK_YAZ);
/* Yazılım 9. ünite (Yapay zekâya giriş): js/yapayzeka.js */
U.push(YAZ9);
/* Elektronik 7. ünite (Motor Sürücüler) ve Mekanik 7. ünite (Atölyede Şasi Yapımı): js/robotatolye.js */
U.push(ELK7,MEK7);
/* Yazılım 10. ünite (Oyun Programlama): js/oyunkod.js */
U.push(YAZ10);
/* Mekanik 8. ünite (CAD ile Robot Tasarımı) ve Elektronik 8. ünite (Lehim ve Konnektörler): js/cadlehim.js */
U.push(MEK8,ELK8);
/* Yapay Zeka 2. ünite (Yapay Zekâyı Kullan): js/yapayzeka.js. 1. ünite YAZ9 (u9) bu alana taşındı. */
U.push(YZK2);
/* Yapay Zeka 3. ünite (Yapay Zekâ ve Biz): js/yapayzeka.js */
U.push(YZU3);

/* Ders listeleri, sözlük ve kimlikler js/dersler.js içinde kurulur. */
