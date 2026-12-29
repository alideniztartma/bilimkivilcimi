/* #BilimKıvılcımı · Mekanik 1. ünite (mk1): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Sahne: iz (hareket eden parçanın üstündeki kırmızı nokta iz bırakır: daire, düz çizgi ya da yay) */
'use strict';
(function(){
const {I,S2,S3,cl,q,T,yazi,Anka,golge,dunya,etiket,blok}=OC,KR='#D8412F';
RES.iz=v=>{const d=v==='daire'?'M0 -32A32 32 0 1 1 -.1 -32':v==='yay'?'M-36 -10A44 44 0 0 0 36 -10':'M-38 0H38',p=v==='daire'?[0,-32]:v==='yay'?[36,-10]:[38,0];return `<path d="${d}" fill="none" stroke="${KR}" stroke-width="7" stroke-dasharray="1 13" stroke-linecap="round"/><circle cx="${p[0]}" cy="${p[1]}" r="10" fill="${KR}" ${S3}/>`};
/* Dar ve uzun robot ile geniş ve alçak robot */
RES.durus=v=>v==='dar'?`<rect x="-13" y="-34" width="26" height="62" rx="5" fill="${GK.terra}" ${S3}/><rect x="-8" y="-28" width="16" height="13" rx="3" fill="${GK.gold}" ${S2}/><rect x="-17" y="28" width="34" height="10" rx="4" fill="${I}"/>`:`<rect x="-32" y="0" width="64" height="28" rx="5" fill="${GK.terra}" ${S3}/><rect x="-9" y="9" width="18" height="13" rx="3" fill="${GK.gold}" ${S2}/><rect x="-42" y="28" width="84" height="10" rx="4" fill="${I}"/>`;

/* ===== Kırmızı noktanın izi ===== {ne:'teker'|'vantilator'|'saat'|'dolap'|'asansor'|'cekmece'|'tren'|'salincak'}  tuş 'don': kendi hareket eder */
const DON={teker:[180,118,46],vantilator:[180,104,44],saat:[180,118,48],dolap:[180,112,64]},DUZ={asansor:[180,176,0,-112],cekmece:[150,132,112,0],tren:[74,150,214,0]};
OYN.iz={H:256,ip:'Parçayı oynat, kırmızı noktayı izle.',
 coz:ex=>DON[ex.ne]?Array(7).fill('p'):['p'],
 bas:()=>({u:0,h:0,n:[],t:0,son:0,sal:0}),
 parmak(s,ex){if(s.h>.4||s.sal)return null;const D=DON[ex.ne],L=DUZ[ex.ne];if(D)return{x:D[0]-D[2],y:D[1]-10,x2:D[0]+D[2],y2:D[1]-10};if(L)return{x:L[0],y:L[1],x2:L[0]+L[2]*.7,y2:L[1]+L[3]*.7};return{x:180,y:170}},
 tamam:(s,ex)=>DON[ex.ne]?s.u>=Math.PI*2:DUZ[ex.ne]?s.u>=.985:s.sal>3.4,
 bitti(s,ex){return this.tamam(s,ex)&&s.son>.6},
 cevir(s,k,d,A){s.h+=d;s.u=s.h;if((s.z=(s.z||0)+Math.abs(d))>.7){s.z=0;A.ses('tick')}},
 cek(s,k,dx,dy,A,ex){const L=DUZ[ex.ne];if(!L)return;const a=(dx*L[2]+dy*L[3])/(L[2]*L[2]+L[3]*L[3]);s.h=s.u=Math.max(s.u,cl(a+(s.b0||0),0,1))},
 cekBas:s=>{s.b0=s.u},birak(s,k,A,ex){if(DUZ[ex.ne]&&s.u>.55)s.h=1;else if(!DUZ[ex.ne])this.dokun(s,k,A,ex)},iptal(){},
 dokun(s,k,A,ex){A.ses('whoosh');if(k==='don'&&DON[ex.ne]){s.oto=2.6;return}if(DON[ex.ne])s.h+=1.1;else if(DUZ[ex.ne])s.h=1;else if(!s.sal)s.sal=.001},
 ciz(s,ex){const n=ex.ne,D=DON[n],L=DUZ[n],g=212;let arka='',h='';
  if(n==='teker'){arka=dunya(256,g,'atolye')+`<path d="M180 118V212M140 212H220" stroke="${I}" stroke-width="12" stroke-linecap="round"/><path d="M180 118V210" stroke="${GK.steel}" stroke-width="6"/>`;h=`<circle r="64" fill="#3A392F" ${S3}/><circle r="38" fill="${GK.sand}" ${S3}/>${[0,60,120].map(a=>`<path d="M-36 0H36" transform="rotate(${a})" stroke="${I}" stroke-width="5"/>`).join('')}<circle r="10" fill="${GK.ember}" ${S3}/>`}
  if(n==='vantilator'){arka=dunya(256,g,'lab')+`<path d="M180 104V206M142 212H218" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M180 104V206" stroke="${GK.blue}" stroke-width="7"/><circle cx="180" cy="104" r="68" fill="#fff" fill-opacity=".35" ${S3}/>`;h=[0,120,240].map(a=>`<path d="M0 -6Q30 -34 14 -58Q-14 -58 -16 -30Z" transform="rotate(${a})" fill="${GK.blue}" ${S3}/>`).join('')+`<circle r="11" fill="${GK.gold}" ${S3}/>`}
  if(n==='saat'){arka=dunya(256,g,'atolye')+`<circle cx="180" cy="118" r="78" fill="${GK.terra}" ${S3}/><circle cx="180" cy="118" r="64" fill="#FFF8EC" ${S3}/>${Array.from({length:12},(_,i)=>`<path d="M0 -58V-50" transform="translate(180 118) rotate(${i*30})" stroke="${I}" stroke-width="${i%3?3:6}"/>`).join('')}<path d="M180 118L206 130" stroke="${I}" stroke-width="8" stroke-linecap="round"/>`;h=`<path d="M0 8V-48" stroke="${I}" stroke-width="7" stroke-linecap="round"/><circle r="7" fill="${GK.gold}" ${S2}/>`}
  if(n==='dolap'){arka=dunya(256,g,'bahce')+`<path d="M180 112L136 212M180 112L224 212" stroke="${I}" stroke-width="12" stroke-linecap="round"/><path d="M180 112L136 210M180 112L224 210" stroke="${GK.rust}" stroke-width="6"/>`;h=`<circle r="78" fill="none" stroke="${I}" stroke-width="11"/><circle r="78" fill="none" stroke="${GK.ember}" stroke-width="5"/>${[0,1,2,3,4,5].map(i=>`<path d="M0 0V-78" transform="rotate(${i*60})" stroke="${I}" stroke-width="5"/>`).join('')}<circle r="12" fill="${GK.gold}" ${S3}/>${[0,1,2,3,4,5].map(i=>`<g transform="rotate(${i*60}) translate(0 -78)"><circle r="13" fill="${[GK.red,GK.blue,GK.oliveL][i%3]}" ${S2}/></g>`).join('')}`}
  if(n==='asansor'){arka=dunya(256,g,'saha')+`<rect x="116" y="14" width="128" height="198" rx="8" fill="#8FA3B0" ${S3}/><path d="M124 112H236" stroke="#6E8290" stroke-width="4"/><path data-a="ip" d="" stroke="${I}" stroke-width="4"/>`;h=`<rect x="-46" y="-36" width="92" height="70" rx="6" fill="${GK.gold}" ${S3}/><rect x="-36" y="-26" width="72" height="50" rx="4" fill="#FFF8EC" ${S2}/>${iaAt('kedi',0,2,.44)}`}
  if(n==='cekmece'){arka=dunya(256,g,'atolye')+`<rect x="40" y="62" width="150" height="150" rx="8" fill="#B98A4E" ${S3}/><rect x="52" y="74" width="126" height="40" rx="5" fill="#D9B27C" ${S2}/><rect x="52" y="160" width="126" height="40" rx="5" fill="#D9B27C" ${S2}/>`;h=`<rect x="-98" y="-14" width="110" height="34" rx="4" fill="#EBD7AC" ${S2}/><rect x="0" y="-20" width="16" height="46" rx="4" fill="${GK.ember}" ${S3}/><circle cx="24" cy="3" r="8" fill="${GK.steel}" ${S2}/>`}
  if(n==='tren'){arka=dunya(256,g,'bahce')+`<path d="M0 196H360" stroke="${I}" stroke-width="7"/><path d="M0 206H360" stroke="${GK.rust}" stroke-width="8" stroke-dasharray="16 14"/>`;h=`<rect x="-44" y="-14" width="62" height="40" rx="6" fill="${GK.red}" ${S3}/><rect x="14" y="-34" width="32" height="60" rx="6" fill="${GK.blue}" ${S3}/><rect x="-36" y="-34" width="14" height="22" rx="3" fill="${I}"/><circle cx="-26" cy="32" r="12" fill="${GK.gold}" ${S3}/><circle cx="24" cy="32" r="12" fill="${GK.gold}" ${S3}/>`}
  if(n==='salincak'){arka=dunya(256,g,'bahce')+`<path d="M92 212L128 26L164 212M196 212L232 26L268 212M120 28H240" fill="none" stroke="${I}" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><path d="M92 210L128 28L164 210M196 210L232 28L268 210M122 28H238" fill="none" stroke="${GK.rust}" stroke-width="5" stroke-linejoin="round"/>`;h=`<path d="M-16 0V138M16 0V138" stroke="${I}" stroke-width="4"/><rect x="-28" y="138" width="56" height="10" rx="4" fill="${GK.ember}" ${S2}/>${Anka(0,140,56,'cheer')}`}
  const m=D?`data-r data-cx="${D[0]}" data-cy="${D[1]}"`:'data-c',nk=n==='tren'?[-44,-14]:n==='cekmece'?[24,3]:n==='asansor'?[0,-36]:n==='salincak'?[0,143]:n==='dolap'?[0,-78]:[0,-D[2]];
  return arka+`<path data-a="yol" d="" fill="none" stroke="${KR}" stroke-width="6" stroke-dasharray="1 11" stroke-linecap="round"/><g data-k="p" ${m} aria-label="Parça"><g data-a="p"><rect x="-70" y="-70" width="140" height="140" fill="transparent" ${n==='salincak'?'transform="translate(0 110)"':''}/>${h}<circle data-a="nk" cx="${nk[0]}" cy="${nk[1]}" r="10" fill="${KR}" stroke="#fff" stroke-width="3.500"/></g></g>`},
 hareket(svg,s,dt,A,ex){const n=ex.ne,D=DON[n],L=DUZ[n];if(s.oto>0){s.oto-=dt;s.h+=dt*2.7}
  if(D){if(s.u<s.h)s.u+=(s.h-s.u)*Math.min(1,dt*8);if(s.h-s.u<.01)s.u=s.h}else if(L)s.u+=(s.h-s.u)*Math.min(1,dt*(ex.izle?2.2:5));else if(s.sal)s.sal+=dt;
  if(L&&s.h-s.u<.012)s.u=s.h;let x,y,r=0,nx,ny;
  if(D){[x,y]=D;r=s.u*180/Math.PI;const R=n==='dolap'?78:D[2];nx=x+Math.sin(s.u)*R;ny=y-Math.cos(s.u)*R}
  else if(L){x=L[0]+L[2]*s.u;y=L[1]+L[3]*s.u;const o=n==='tren'?[-44,-14]:n==='cekmece'?[24,3]:[0,-36];nx=x+o[0];ny=y+o[1]}
  else{x=180;y=30;const a=s.sal?Math.sin(s.sal*3.3)*.62*Math.min(1,s.sal*2.2):0;r=a*180/Math.PI;nx=x-Math.sin(a)*143;ny=y+Math.cos(a)*143}
  T(q(svg,'p'),`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)})`);const ip=q(svg,'ip');if(ip)ip.setAttribute('d',`M180 16V${(y-36).toFixed(1)}`);
  const N=s.n,l=N[N.length-1];if((!l||Math.hypot(l[0]-nx,l[1]-ny)>5)&&N.length<140)N.push([nx,ny]);const yol=q(svg,'yol');if(yol)yol.setAttribute('d',N.length>1?'M'+N.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L'):'');
  if(this.tamam(s,ex))s.son+=dt}};

/* ================= DERSLER ================= */
const IZ=[['iz:daire','Daire'],['iz:duz','Düz çizgi']],IZ3=IZ.concat([['iz:yay','Yay']]);
const izSor=(ne,q,a,neden,o)=>Object.assign({t:'sor',q,sahne:'iz',ne,izle:1,opts:o||IZ,sabit:1,a,oynat:['don'],sure:DON[ne]?2700:ne==='salincak'?2600:1700,neden},{tip:'Parça ileri mi gidiyor, yoksa olduğu yerde mi dönüyor?'});
dersYaz('mk01',{v:2,is:'Makinelerde neler hareket eder?',ogren:[['iz:daire','Dönme'],['iz:duz','Düz hareket'],['iz:yay','Sallanma']],title:'Mekanik Nedir?',ex:[
 {t:'oyna',q:'Tekeri çevir. Kırmızı nokta nereye gidiyor?',sahne:'iz',ne:'teker',neden:'Nokta bir daire çizdi. Teker dönüyor.'},
 {t:'oyna',q:'Kediyi yukarı çıkar.',sahne:'iz',ne:'asansor',neden:'Bu kez düz bir çizgi oldu.'},
 {t:'kelime',ad:'Mekanik',p:'Makinelerin nasıl hareket ettiğini inceler.',sahne:'iz',ne:'dolap',oynat:['don'],sure:2700},
 izSor('vantilator','Pervane çalışınca nokta nasıl bir iz çizer?',0,'Pervane yerinde döner. İzi daire olur.'),
 izSor('cekmece','Çekmece açılınca iz nasıl olur?',1,'Çekmece dönmez, düz kayar.'),
 izSor('saat','Saatin kolu ilerleyince iz nasıl olur?',0,'Kol ortadaki noktanın çevresinde döner.'),
 {t:'oyna',q:'Dönen eşyaları bul.',sahne:'topla',liste:[['teker','Teker döner',1],['kitap','Kitap',0,'Kitap dönmez.'],['vantilator','Pervane döner',1],['tahta','Tahta',0,'Tahta dönmez.'],['disli','Dişli döner',1],['canta','Çanta',0,'Çanta dönmez.']],neden:'Teker, pervane ve dişli bir merkezin çevresinde döner.'},
 {t:'oyna',q:'Salıncağa dokun, izine bak.',sahne:'iz',ne:'salincak',neden:'Tam daire değil, yay çizdi. Bu hareket sallanma.'},
 {t:'sec',q:'Araba yuvarlansın. Hangi parça dönmeli?',kart:[['teker','Teker'],['sasi','Gövde'],['kamera','Kamera']],a:0,tip:'Yere hangi parça değiyor?'},
 izSor('tren','Tren giderken bacası nasıl bir iz çizer?',1,'Tren rayda düz gider, bacası da düz gider.',IZ3),
 {t:'evet',q:'Dönerek mi çalışır?',kart:[['makara','Makara',true],['cekmek','Halat çekmek',false],['bisiklet','Bisiklet tekeri',true],['asansor','Asansör',false]],tip:'Yerinde mi dönüyor, bir yere mi gidiyor?'},
 {t:'bagla',boss:true,q:'Her parçayı izine bağla.',cift:[['teker','Teker','iz:daire','Daire'],['asansor','Asansör','iz:duz','Düz çizgi'],['tahterevalli','Tahterevalli','iz:yay','Yay']],tip:'Kırmızı noktayı parçanın ucuna koyduğunu düşün.'}]});

const YON=[['ok:sol','Sola'],['dur','Durur'],['ok:sag','Sağa']];
const hal=(sol,secim,k,q,a,neden)=>({t:'sor',q,sahne:'halat',sol,secim,hedef:'sag',kur:k.map(i=>'r'+i),kes:216,opts:YON,sabit:1,a,oynat:['git'],sure:1300,neden,tip:'İki yandaki sayıları karşılaştır.'});
dersYaz('mk02',{v:2,is:'Kutuyu kim çeker?',ogren:[['itmek','Kuvvet: itme'],['cekmek','Kuvvet: çekme'],['dur','Eşitse durur']],title:'Kuvvet Nedir?',ex:[
 {t:'oyna',q:'Yayı ger ve bırak. Araba P çizgisinde dursun.',sahne:'kuvvet',guc:2,zemin:'yol',neden:'Yay arabayı itti.',tip:'Kısa kalırsa yayı biraz daha ger.'},
 {t:'sor',q:'Yayı çok az gerdik. Araba nerede durur?',sahne:'kuvvet',guc:4,zemin:'yol',kes:214,kur:['art','art'],oynat:['git'],sure:1700,yer:[[142,172,'Yakında',36],[262,172,'P çizgisinde',36]],a:0,neden:'Az gerilen yay az iter, araba yakında durur.',tip:'Az gerilen yay ne kadar iter?'},
 {t:'kelime',ad:'Kuvvet',p:'Bir şeyi iten ya da çeken etkidir.',sahne:'kuvvet',guc:3,zemin:'yol',kes:214,kur:['art','art','art'],oynat:['git'],sure:1900},
 hal([1],[2],[0],'Robotlar kutuyu çekecek. Kutu nereye gider?',2,'Sağdaki robot daha güçlü çeker.'),
 hal([2],[2],[0],'Şimdi iki robot da aynı güçte. Kutu ne yapar?',1,'İki kuvvet eşit. Kutu yerinde kalır.'),
 {t:'kelime',ad:'Newton',p:'Kuvvet newton ile ölçülür. Kısaca N yazılır.',sahne:'halat',sol:[1],secim:[3],hedef:'sag',kes:216,kur:['r0'],oynat:['git'],sure:1300},
 hal([2,1],[2],[0],'Solda iki robot var. Kutu nereye gider?',0,'Solda 2 + 1 = 3 N var. Sağdaki 2 N az kalır.'),
 {t:'oyna',q:'Kutu sağa gelsin. Sağ takıma robot koy.',sahne:'halat',sol:[2],secim:[1,2,3],hedef:'sag',tip:'Sağın toplamı daha büyük olmalı.',neden:'Sağın kuvveti büyük, kutu sağa geldi.',sv:[{sol:[1],secim:[1,2]},{sol:[2],secim:[1,2,3]},{sol:[3,1],secim:[1,2,3]}]},
 {t:'sor',q:'Sağa 3 N, sola 1 N çekiyorlar. Geriye kaç N kalır?',sahne:'halat',sol:[1],secim:[3],hedef:'sag',kes:216,kur:['r0'],oynat:['git'],sure:1300,opts:['1 N','2 N','4 N'],sabit:1,a:1,neden:'3 − 1 = 2 N. Kutu sağa gider.',tip:'Zıt yöndeki kuvveti çıkar.'},
 {t:'oyna',q:'Kutu yerinde kalsın. Sağ takımı kur.',sahne:'halat',sol:[2,1],secim:[1,2,3],hedef:'dur',tip:'İki yanın toplamı eşit olmalı.',neden:'Kuvvetler eşit, kutu kıpırdamadı.'},
 {t:'evet',q:'Bu bir çekme mi?',kart:[['cekmek','Yeşil çocuk',true],['iterobot','Kutulu robot',false],['cekrobot','Arabalı robot',true],['itmek','Mavi çocuk',false]],tip:'Çekince eşya sana doğru gelir.'},
 {t:'oyna',boss:true,q:'Sol takım güçlendi! Kutuyu yerinde tut.',sahne:'halat',sol:[3,2],secim:[1,2,3,4],hedef:'dur',tip:'Önce soldaki sayıları topla.',neden:'İki yan da eşit çekti, kutu durdu.',sv:[{sol:[2,2],secim:[1,3,2]},{sol:[3,2],secim:[1,2,4]},{sol:[3,2,1],secim:[1,2,3,4]}]}]});

const DV=['Devrilir','Ayakta kalır'],dv=(egim,w,p,q,a,neden)=>({t:'sor',q,sahne:'devrilme',egim,kes:216,kur:['w'+w,'p'+p],oynat:['git'],sure:1500,opts:DV,sabit:1,a,neden,tip:'Pil yukarıda mı, aşağıda mı? Taban geniş mi?'});
dersYaz('mk03',{v:2,title:'Denge: devrilme!',is:'Robotu yokuşta ayakta tutalım!',ogren:[['durus:genis','Geniş ve alçak: sağlam'],['durus:dar','Dar ve uzun: devrilir']],ex:[
 {t:'oyna',q:'Tabanı ve pilin yerini seç. Robot devrilmesin.',sahne:'devrilme',egim:12,tip:'Geniş tabanı dene.',neden:'Robot ayakta kaldı!'},
 dv(18,0,2,'Taban dar, pil en üstte. Zemin eğilince ne olur?',0,'Ağırlık yukarıda, taban dar. Kolayca devrildi.'),
 dv(18,2,0,'Şimdi taban geniş, pil en altta. Ne olur?',1,'Ağırlık aşağıda, taban geniş. Sağlam durdu.'),
 {t:'kelime',ad:'Ağırlık merkezi',p:'Ağırlığın toplandığı nokta. Alçaktaysa robot zor devrilir.',sahne:'devrilme',egim:18,kes:216,kur:['w2','p0'],oynat:['git'],sure:1500},
 {t:'sec',q:'Hangi robot daha zor devrilir?',kart:[['durus:dar','Dar ve uzun'],['durus:genis','Geniş ve alçak']],a:1,tip:'Ayaklarını açınca mı, bitiştirince mi sağlam durursun?'},
 dv(18,1,2,'Taban orta, pil hâlâ üstte. Ne olur?',0,'Pil yukarıda kalınca robot yine devrildi.'),
 dv(18,1,0,'Aynı taban. Bu kez pili alta indirdik.',1,'Pili indirmek yetti. Ağırlık alçaldı.'),
 {t:'oyna',q:'Yokuş dikleşti. Robotu yeniden kur.',sahne:'devrilme',egim:18,tip:'Ağır pil nerede dursun?',neden:'Alçak pil robotu sağlam tutar.'},
 {t:'evet',q:'Robotu daha sağlam yapar mı?',kart:[['pil','Pili alta koymak',true],['kamera','Ağır kamerayı tepeye koymak',false],['sasi','Tabanı genişletmek',true],['kol','Kolu hep yukarıda tutmak',false]],tip:'Ağır parçalar alçakta mı kalıyor?'},
 dv(24,2,2,'Yokuş çok dik. Taban geniş ama pil üstte. Ne olur?',0,'Bu eğimde geniş taban tek başına yetmedi.'),
 {t:'oyna',boss:true,q:'En dik yokuş! Robotu ayakta tut.',sahne:'devrilme',egim:24,tip:'Hem tabanı hem pili düşün.',neden:'Geniş taban ve alçak pil birlikte çalıştı.'}]});

dersYaz('mkg1',{v:2,title:'Görev: Oyun parkı',gorev:{h:'Parkı açılışa hazırla',p:'Çocuklar kapıda bekliyor. Oyuncakları dene, bozuk olanı düzelt.',son:'Park açıldı! Kuvveti ve dengeyi kullandın.'},ogren:[['itmek','Kuvvet'],['iz:daire','Dönme'],['durus:genis','Denge']],ex:[
 {t:'oyna',q:'Dönme dolabı çevir, bir tur attır.',sahne:'iz',ne:'dolap',neden:'Dolap dönüyor, izi daire.'},
 {t:'sor',q:'Tahterevallide kim aşağı iner?',sahne:'tahta',sol:['kedi'],sag:['yetiskin'],yer:[[78,92,'Kedi',46],[282,84,'Abi',46]],a:1,oynat:['birak'],neden:'Ağır olan aşağı iner.',tip:'Hangisi daha ağır?'},
 {t:'oyna',q:'Halı arabayı yavaşlatıyor. P çizgisine ulaştır.',sahne:'kuvvet',guc:4,zemin:'hali',tip:'Kısa kalırsa yayı biraz daha ger.',neden:'Halı arabayı tutar. Daha güçlü itmek gerekir.',sv:[{guc:3},{guc:4},{guc:5}]},
 {t:'sor',q:'Aynı itişle buzda ne olur?',sahne:'kuvvet',guc:2,zemin:'buz',kes:214,kur:['art','art','art'],oynat:['git'],sure:1350,opts:['P çizgisini geçer','Hemen durur'],sabit:1,a:0,neden:'Buz kaygan, arabayı az yavaşlatır.',tip:'Buzda durmak kolay mı?'},
 {t:'oyna',q:'Halat oyunu berabere bitsin.',sahne:'halat',sol:[3,1],secim:[1,2,3],hedef:'dur',tip:'Soldakileri topla, sağda aynısını kur.',neden:'Kuvvetler eşit: berabere!',sv:[{sol:[2],secim:[1,2]},{sol:[3,1],secim:[1,2,3]},{sol:[3,2],secim:[1,2,3]}]},
 {t:'oyna',q:'Kendi çevresinde dönen eşyaları bul.',sahne:'topla',liste:[['vantilator','Pervane',1],['kutu','Kutu',0,'Kutu dönmez.'],['disli','Dişli',1],['makara','Makara',1],['kitap','Kitap',0,'Kitap dönmez.'],['semsiye','Şemsiye',0,'Şemsiye açılır, kendi çevresinde çalışmaz.']],neden:'Üçü de bir merkezin çevresinde döner.'},
 dv(18,0,0,'Bilet robotunun tabanı dar, pili altta. Yokuşta ne olur?',0,'Taban çok dar. Pil altta olsa da yetmedi.'),
 {t:'oyna',boss:true,q:'Bilet robotunu düzelt, yokuşta dursun.',sahne:'devrilme',egim:24,tip:'Geniş ve alçak olan sağlam durur.',neden:'Park artık güvenli!'}]});

kupaYaz('mk1',[
 {t:'sec',q:'Hangisi bir merkezin çevresinde döner?',kart:[['teker','Teker'],['asansor','Asansör'],['kitap','Kitap']],a:0,tip:'Hangisi olduğu yerde dönebilir?'},
 {t:'evet',q:'Bu bir itme mi?',kart:[['itmek','Mavi çocuk',true],['cekmek','Yeşil çocuk',false],['iterobot','Kutulu robot',true],['cekrobot','Arabalı robot',false]],tip:'İten, eşyayı önünde götürür.'},
 hal([3],[1,2],[0,1],'Solda 3 N, sağda 1 + 2 N. Kutu ne yapar?',1,'İki yan da 3 N. Kutu durur.'),
 dv(18,2,2,'Taban geniş ama pil en üstte. Ne olur?',0,'Ağırlık çok yukarıda, bu yokuşta devrilir.'),
 {t:'evet',q:'Robotun devrilmesini zorlaştırır mı?',kart:[['pil','Pili alta taşı',true],['sasi','Tabanı genişlet',true],['kamera','Ağır kamerayı yükselt',false],['teker','Tekerleri yaklaştır',false]],tip:'Ağır parçalar alçakta mı? Taban geniş mi?'},
 {t:'mc',q:'Kutuyu sağa 5 N, sola 2 N çekiyorlar. Sonuç ne?',opts:['Sağa 7 N','Sağa 3 N','Sola 3 N'],a:1,tip:'Zıt kuvvetlerde büyükten küçüğü çıkar.',neden:'5 − 2 = 3 N kalır, kutu sağa gider.'}]);
})();
