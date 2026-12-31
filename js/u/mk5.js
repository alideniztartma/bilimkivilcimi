/* #BilimKıvılcımı · Mekanik 5. ünite (mk5): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Yeni sahneler: kolsu (sulama kolunun boyunu ayarla), vinckur (motor, dişli, tambur, fren), yaris (adil test: iki araba) */
'use strict';
(function(){
const {I,S2,S3,cl,q,T,yazi,Anka,golge,dunya,tepsi,etiket,tus,git,cark}=OC;

/* ===== Sulama kolu ===== {uzak:5, tab?:1 (taban kayar), sinir?:4, kol0?:2}  1 birim = 10 cm */
const U1=34,X0=44;
OYN.kolsu={yuk:()=>300,kes:()=>216,ip:'Kolu uzat, sonra suyu aç.',
 coz(ex){const o=[],k0=ex.kol0||2,sn=ex.sinir||9,t=Math.max(0,ex.uzak-sn),k=ex.uzak-t;for(let i=0;i<t;i++)o.push('sag');for(let i=0;i<Math.abs(k-k0);i++)o.push(k>k0?'uzat':'kisalt');return o.concat('su')},
 bas:ex=>({k:ex.kol0||2,p:0,gk:ex.kol0||2,gp:0,t:0}),bitti:s=>s.ok&&s.t>1.5,
 parmak(s,ex,m){if(s.mesgul)return null;const sn=ex.sinir||9,t=Math.max(0,ex.uzak-sn),k=ex.uzak-t;if(ex.tab&&s.p!==t&&(m||!s.p))return{x:s.p<t?132:50,y:276};if(s.k!==k)return m<1&&s.k!==(ex.kol0||2)?null:{x:s.k<k?(ex.tab?246:150):(ex.tab?186:62),y:ex.tab?276:262};return{x:312,y:262}},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='su'){s.mesgul=true;s.t=0;s.uc=s.k+s.p;s.ok=s.uc===ex.uzak&&s.k<=(ex.sinir||9);A.ses('whoosh');return}
  if(k==='uzat')s.k=Math.min(7,s.k+1);else if(k==='kisalt')s.k=Math.max(1,s.k-1);else if(k==='sag')s.p=Math.min(4,s.p+1);else s.p=Math.max(0,s.p-1);A.ses('tick')},
 ciz(s,ex){const px=X0+ex.uzak*U1,b=ex.tab;return dunya(300,196,'atolye')+`<rect x="0" y="166" width="360" height="16" fill="#B98A4E" ${S3}/><path d="M22 182v14M338 182v14" stroke="${I}" stroke-width="12"/>`+
  `<g transform="translate(${px} 126)"><path d="M-20 14H20L14 40H-14Z" fill="${GK.terra}" ${S3}/><g data-a="cic" transform="translate(0 12)"><path d="M0 0V-22" stroke="#4F8A3A" stroke-width="6" stroke-linecap="round"/><path d="M0 -12q-16 -2 -18 -14q14 0 18 10M0 -16q14 -2 17 -13q-14 0 -17 9" fill="#6FA84F" ${S2}/><circle cy="-28" r="8" fill="${GK.ember}" ${S2}/></g></g>
   <g data-a="tb"><path d="M-22 166h44l-7 -14h-30Z" fill="${GK.blue}" ${S3}/><path d="M0 152V72" stroke="${I}" stroke-width="13"/><path d="M0 152V72" stroke="${GK.steel}" stroke-width="7"/></g><path data-a="kl" d="" stroke="${I}" stroke-width="17" stroke-linecap="round"/><path data-a="kl2" d="" stroke="#D9B27C" stroke-width="10" stroke-linecap="round"/><g data-a="uc"><path d="M-7 0h14v13h-14Z" fill="${GK.blue}" ${S3}/></g><g data-a="dm"></g><g data-a="ol"></g>`+
  (ex.sinir?etiket(290,24,'En çok '+ex.sinir*10+' cm',{s:13}):'')+tepsi(224,72)+(b?tus('sol',50,264,62,46,'◀',{s:18,ad:'Tabanı sola kaydır'})+tus('sag',118,264,62,46,'▶',{s:18,ad:'Tabanı sağa kaydır'})+tus('kisalt',186,264,56,46,'−',{s:22,ad:'Kolu kısalt'})+tus('uzat',246,264,56,46,'+',{s:22,ad:'Kolu uzat'}):tus('kisalt',62,260,84,50,'−',{s:24,ad:'Kolu kısalt'})+tus('uzat',156,260,84,50,'+',{s:24,ad:'Kolu uzat'}))+git(312,b?264:260,'Su',{w:66,h:50,kapali:s.mesgul}).replace('data-k="git"','data-k="su"')},
 hareket(svg,s,dt,A,ex){s.gk+=(s.k-s.gk)*Math.min(1,dt*12);s.gp+=(s.p-s.gp)*Math.min(1,dt*10);const x=X0+s.gp*U1,u=x+s.gk*U1,kis=ex.sinir&&s.k>ex.sinir;T(q(svg,'tb'),`translate(${x.toFixed(1)} 0)`);['kl','kl2'].forEach(k=>{const e=q(svg,k);if(e)e.setAttribute('d',`M${x.toFixed(1)} 74H${u.toFixed(1)}`)});q(svg,'kl2').setAttribute('stroke',kis?GK.red:'#D9B27C');T(q(svg,'uc'),`translate(${u.toFixed(1)} 80)`);
  q(svg,'ol').innerHTML=`<path d="M${(x+2).toFixed(1)} 50H${(u-2).toFixed(1)}M${(x+2).toFixed(1)} 45v10M${(u-2).toFixed(1)} 45v10" stroke="${I}" stroke-width="2.500"/>`+etiket((x+u)/2,50,Math.round(s.k)*10+' cm',{s:13,f:kis?'#F6C9B4':'#FFF8EC'});
  const d=q(svg,'dm');if(s.mesgul){s.t+=dt;const y=k=>{const f=((s.t*1.5+k/5)%1);return 94+f*f*(s.uc===ex.uzak?26:68)};d.innerHTML=s.t<1.4?[0,1,2,3,4].map(k=>`<path d="M${u.toFixed(1)} ${y(k).toFixed(1)}q7 9 0 14q-7 -5 0 -14Z" fill="#5FA9D0" ${S2}/>`).join('')+(s.uc!==ex.uzak&&s.t>.5?`<ellipse cx="${u.toFixed(1)}" cy="166" rx="${(8+s.t*13).toFixed(1)}" ry="4" fill="#8FC1D9" ${S2}/>`:''):'';if(s.ok)T(q(svg,'cic'),`translate(0 12) scale(${(1+Math.min(.45,s.t*.4)).toFixed(3)})`);if(!s.duy&&s.t>.4){s.duy=1;A.ses(s.ok?'coin':'thud')}
   if(!s.ok&&s.t>1.5){s.mesgul=false;s.t=0;s.duy=0;d.innerHTML='';A.yanlis(kis?`Kol sınırı aştı. En çok ${ex.sinir*10} cm olabilir.`:s.uc<ex.uzak?'Su saksıya yetişmedi, masa ıslandı.':'Su saksının üstünden geçti.');A.yenile()}}}};

/* ===== Vinci kur ===== {bos:['disli',...] eksik parçalar, fazla?:'teker', fren?:1 (fren yeri var), havada?:1 (yük yukarıda, tuş 'dur' motoru durdurur)} */
const VP={motor:[62,'Motor'],disli:[142,'Dişli'],tambur:[226,'Tambur'],fren:[300,'Fren']};
const vParca=(k,a)=>k==='motor'?`<g transform="scale(.62)">${iaRes('motor')}</g>`:k==='disli'?`<g data-a="${a||''}d">${gGear(0,0,30,12,GK.green)}</g>`:k==='tambur'?`<rect x="-28" y="-21" width="56" height="42" rx="7" fill="#D9B27C" ${S3}/><g data-a="${a||''}t"><path d="M-14 -21V21M0 -21V21M14 -21V21" stroke="${GK.rust}" stroke-width="5"/></g><path d="M-32 -26V26M32 -26V26" stroke="${I}" stroke-width="8" stroke-linecap="round"/>`:k==='fren'?`<path d="M-16 -26h32v30a16 16 0 0 1 -32 0Z" fill="${GK.red}" ${S3}/><path d="M-9 -14h18M-9 -4h18" stroke="#FFF8EC" stroke-width="5" stroke-linecap="round"/>`:`<g transform="scale(.6)">${iaRes(k)}</g>`;
OYN.vinckur={yuk:ex=>ex.havada||ex.izle?238:300,kes:()=>216,ip:'Eksik parçayı yerine tak, sonra çalıştır.',
 yerler:ex=>['motor','disli','tambur'].concat(ex.fren?['fren']:[]),raf(ex){return (ex.bos||[]).concat(ex.fazla?[ex.fazla]:[]).sort()},
 coz:ex=>ex.havada?['dur']:(ex.bos||[]).concat('git'),
 bas:ex=>({v:{},t:0,y:ex.havada?1:0,a:0}),bitti:(s,ex)=>s.ok&&s.t>(ex.havada?1.2:1.9),
 parmak(s,ex,m){if(s.mesgul||ex.havada)return null;const R=this.raf(ex),e=(ex.bos||[]).find(k=>!s.v[k]);return e?(m<1&&Object.keys(s.v).length?null:{x:this.rx(R,R.indexOf(e)),y:258}):{x:312,y:258}},
 rx:(R,i)=>14+260/R.length*(i+.5),
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='git'){const e=(ex.bos||[]).find(p=>!s.v[p]);if(e&&!ex.izle){A.de('Önce boş yerleri doldur.');return}s.mesgul=true;s.t=0;s.ek=e;s.ok=!e;A.ses('motor');return}
  if(k==='dur'){s.mesgul=true;s.t=0;s.durdu=1;s.ok=!!ex.frenli;A.ses('on');return}if((ex.bos||[]).includes(k)){s.v[k]=1;A.ses('on')}else A.yanlis('Vincin tekere ihtiyacı yok. Yük yukarı çıkacak.')},
 ciz(s,ex){const Y=this.yerler(ex),R=this.raf(ex),var_=k=>!(ex.bos||[]).includes(k)||s.v[k]||k==='fren'&&ex.frenli;return dunya(300,206,'saha')+`<path d="M20 74H340" stroke="${I}" stroke-width="15" stroke-linecap="round"/><path d="M20 74H340" stroke="${GK.gold}" stroke-width="8" stroke-linecap="round"/>`+
  (var_('disli')?`<path d="M88 40H198" stroke="${I}" stroke-width="7"/>`:`<path d="M88 40h18M178 40h20" stroke="${I}" stroke-width="7"/>`)+
  Y.map(k=>{const x=VP[k][0];return var_(k)?`<g transform="translate(${x} 40)">${vParca(k,'v')}</g>`:`<circle cx="${x}" cy="40" r="27" fill="#FFF8EC" fill-opacity=".7" stroke="${GK.ember}" stroke-width="4" stroke-dasharray="8 6"/>`+(ex.havada||ex.izle?'':yazi(x,46,'?',{s:20,c:GK.ember}))}).join('')+
  `<path data-a="ip" d="" stroke="${I}" stroke-width="4"/><g data-a="yk"><path d="M0 -26v10" stroke="${I}" stroke-width="5"/><rect x="-27" y="-16" width="54" height="42" rx="4" fill="${GK.terra}" ${S3}/><path d="M-20 -9L20 19M20 -9L-20 19" stroke="#7A2E16" stroke-width="4"/></g><g pointer-events="none">${Anka(60,206,72,s.ok?'cheer':'happy')}</g>`+
  (ex.havada||ex.izle?'':tepsi(222,74)+R.map((k,i)=>s.v[k]?'':`<g data-k="${k}" data-d aria-label="${(VP[k]||[0,'Teker'])[1]}"><rect x="${this.rx(R,i)-38}" y="224" width="76" height="70" fill="transparent"/><g transform="translate(${this.rx(R,i)} 250) scale(.72)">${vParca(k,'r')}</g>${yazi(this.rx(R,i),289,(VP[k]||[0,'Teker'])[1],{s:13})}</g>`).join('')+git(312,258,'Çek',{w:72,h:52,kapali:s.mesgul}))},
 hareket(svg,s,dt,A,ex){if(s.mesgul){s.t+=dt;if(s.durdu){if(!ex.frenli&&s.y>0){s.hz=(s.hz||0)+dt*3.6;s.y=Math.max(0,s.y-s.hz*dt);s.a-=s.hz*dt*300;if(!s.y)A.ses('thud')}else if(!ex.frenli&&s.t>1.6){s.mesgul=false;A.yanlis('Fren yok, yük düştü.')}}
   else if(s.ek){s.m=(s.m||0)+dt*500;if(s.t>1.5){s.mesgul=false;A.yanlis('Hareket yolda kesildi, yük kalkmadı.')}}else{s.a+=dt*230;s.y=Math.min(1,s.t/1.7)}}
  else if(ex.havada&&!s.durdu){s.y=1}
  const y=176-s.y*68;T(q(svg,'yk'),`translate(226 ${y.toFixed(1)})`);const ip=q(svg,'ip');if(ip)ip.setAttribute('d',`M226 62V${(y-24).toFixed(1)}`);T(q(svg,'vd'),`rotate(${s.a.toFixed(0)})`);T(q(svg,'vt'),`translate(${((s.a/14)%14).toFixed(1)} 0)`)}};

/* ===== Adil test ===== İki araba yarışır. {a:{zemin,teker,renk}, b:{...}, ara?:'teker' (yalnız bu farklı olmalı), serbest?:1}  zemin: 0 halı 1 parke, teker: 0 küçük 1 büyük, renk: 0 kırmızı 1 mavi */
const OZ={zemin:['Halı','Parke'],teker:['Küçük teker','Büyük teker'],renk:['Kırmızı','Mavi']},YOL=o=>96+(o.zemin?92:0)+(o.teker?46:0);
OYN.yaris={yuk:ex=>ex.serbest||ex.izle?236:300,kes:()=>214,ip:'Alttaki arabayı ayarla, sonra yarıştır.',
 coz(ex){return ex.serbest?['git']:Object.keys(OZ).filter(k=>(ex.a[k]!==ex.b[k])!==(k===ex.ara)).concat('git')},
 bas:ex=>({b:Object.assign({},ex.b),t:0}),bitti:s=>s.ok&&s.t>2,
 parmak(s,ex,m){if(s.mesgul)return null;if(ex.serbest)return{x:180,y:118};const k=Object.keys(OZ),i=k.findIndex(k=>(ex.a[k]!==s.b[k])!==(k===ex.ara));return i<0?{x:312,y:260}:m>1||!s.el?{x:48+i*90,y:260}:null},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='git'){s.mesgul=true;s.t=0;const f=Object.keys(OZ).filter(k=>ex.a[k]!==s.b[k]);s.f=f;s.ok=!!ex.serbest||f.length===1&&f[0]===ex.ara;A.ses('whoosh');return}s.b[k]=1-s.b[k];s.el=1;A.ses('pick')},
 ciz(s,ex){const serit=(o,y,k,ad)=>`<rect x="0" y="${y}" width="360" height="34" fill="${o.zemin?'#D9B27C':'#8E5B4A'}" ${S2}/>${o.zemin?`<path d="M60 ${y}v34M150 ${y}v34M240 ${y}v34M320 ${y}v34" stroke="#B98A4E" stroke-width="2.500"/>`:Array.from({length:18},(_,i)=>`<path d="M${10+i*20} ${y+3}v-5" stroke="#6F4336" stroke-width="5" stroke-linecap="round"/>`).join('')}<g data-a="${k}"><path d="M-30 -14q2 -12 14 -12h6l8 -13h14l8 13h4q8 0 8 12Z" fill="${o.renk?GK.blue:GK.red}" ${S3}/>${[-15,15].map(x=>`<circle cx="${x}" cy="${o.teker?-12:-8}" r="${o.teker?13:8}" fill="#3A392F" ${S3}/><circle cx="${x}" cy="${o.teker?-12:-8}" r="3.500" fill="${GK.cream}"/>`).join('')}</g>${etiket(22,y-44,ad,{s:14})}`;
  return `<rect width="360" height="300" fill="#F1E2BF"/><rect y="${92}" width="360" height="10" fill="#C99E6C"/>`+serit(ex.a,66,'ca','A')+serit(s.b,168,'cb','B')+`<rect y="202" width="360" height="98" fill="#C99E6C"/><path d="M0 202H360" stroke="${I}" stroke-width="3"/>`+
  (ex.serbest&&!ex.izle?`<g data-k="git" aria-label="Yarıştır"><rect x="116" y="104" width="128" height="32" fill="transparent"/>${tus('git',180,119,128,30,'Yarıştır',{c:GK.green,s:15,kapali:s.mesgul})}</g>`:'')+
  (ex.serbest||ex.izle?'':tepsi(222,74)+Object.keys(OZ).map((k,i)=>tus(k,50+i*88,258,82,54,OZ[k][s.b[k]].split(' ')[0],{s:14,ad:'B arabası: '+OZ[k][s.b[k]],ic:`<g transform="translate(0 -3)">${k==='zemin'?`<rect x="-20" y="-7" width="40" height="13" rx="2" fill="${s.b.zemin?'#D9B27C':'#8E5B4A'}" ${S2}/>`:k==='teker'?`<circle r="${s.b.teker?11:7}" fill="#3A392F" ${S2}/><circle r="3" fill="${GK.cream}"/>`:`<rect x="-13" y="-9" width="26" height="17" rx="5" fill="${s.b.renk?GK.blue:GK.red}" ${S2}/>`}</g>`})).join('')+git(314,258,'Yarıştır',{w:74,h:54,s:14,kapali:s.mesgul}))},
 hareket(svg,s,dt,A,ex){if(s.mesgul)s.t+=dt;const p=cl(s.t/1.5,0,1),e=1-Math.pow(1-p,2.4);[['ca',ex.a,66],['cb',s.b,168]].forEach(([k,o,y])=>T(q(svg,k),`translate(${(70+YOL(o)*e).toFixed(1)} ${y+(o.zemin?2:0)})`));if(s.mesgul&&!s.ok&&s.t>1.9){s.mesgul=false;s.t=0;A.yanlis(!s.f.length?'İki araba tıpatıp aynı. Bir şeyi değiştir.':s.f.length>1?'Birden çok şey farklı. Hangisi yaptı, bilemeyiz.':`Farklı olan ${s.f[0]==='zemin'?'zemin':s.f[0]}. Biz ${ex.ara==='zemin'?'zemini':ex.ara+'i'} deniyoruz.`);A.yenile()}}};

/* ================= DERSLER ================= */
const EH=[['evet','Evet'],['hayir','Hayır']];
dersYaz('mk13',{v:2,title:'Mekanik Tasarıma Giriş',is:'Çiçeği kendi sulayan kol yapalım!',ogren:[['saksi','İhtiyaç'],['karton','Prototip'],['dur','Sınır']],ex:[
 {t:'oyna',q:'Karton kolu uzat, su çiçeğe ulaşsın.',sahne:'kolsu',uzak:5,tip:'Kolun ucu saksının tam üstünde olmalı.',neden:'50 cm\'lik kol çiçeğe tam ulaştı.'},
 {t:'sor',q:'Sulama kolu 30 cm. Suyu açınca çiçeğe ulaşır mı?',sahne:'kolsu',uzak:6,kol0:3,opts:['Çiçek sulanır','Masa ıslanır'],a:1,oynat:['su'],sure:1700,neden:'Kol kısa kaldı, su yere düştü.',tip:'Kolun ucu nerede, saksı nerede?'},
 {t:'kelime',ad:'Prototip',p:'Bir fikri denemek için yapılan ilk modeldir.',res:'karton'},
 {t:'sor',q:'Kolun uzunluğunu denemek için hangi malzemeyi seçersin?',opts:[['karton','Karton'],['celik','Çelik']],a:0,neden:'Karton ucuz ve hızlıdır, yanlışsa yenisini kesersin.',tip:'Yanlış olursa hangisini atmak daha kolay?'},
 {t:'kelime',ad:'Sınır',p:'Tasarımın aşmaması gereken boy, ağırlık veya zaman gibi ölçülerdir.',sahne:'kolsu',uzak:6,kol0:4,sinir:4,oynat:['uzat','uzat','uzat']},
 {t:'oyna',boss:true,q:'Kol en çok 40 cm. Tabanı kaydır, çiçeği sula.',sahne:'kolsu',uzak:7,tab:1,sinir:4,tip:'Kol kısa kalıyorsa tabanı saksıya yaklaştır.',neden:'Sınırı aşmadan çözdün. İşte tasarım bu!'}]});

dersYaz('mk14',{v:2,title:'Mekanik Sistem Tasarlama',is:'Parçaları birleştir, vinç çalışsın!',ogren:[['motor','Motor döndürür'],['disli','Dişli aktarır'],['cikrik','Tambur sarar']],ex:[
 {t:'oyna',q:'Vinci tamamla, sonra kasayı yukarı çek.',sahne:'vinckur',bos:['disli','tambur'],fazla:'teker',tip:'Hareket motordan başlar, ipe kadar gider.',neden:'Motor dişliyi, dişli tamburu döndürdü. İp sarıldı.'},
 {t:'sor',q:'Dişliyi çıkardık. Motor dönünce kasa kalkar mı?',sahne:'vinckur',bos:['disli'],opts:EH,sabit:1,a:1,oynat:['git'],sure:1700,neden:'Hareket yolda kesildi, tambur dönmedi.',tip:'Motorla tamburun arasında ne kaldı?'},
 {t:'kelime',ad:'Mekanizma',p:'Hareketi birbirine aktaran parçaların bütünüdür.',sahne:'vinckur',bos:[],oynat:['git'],sure:2000},
 {t:'sor',q:'Motor durdu ama vinçte fren yok. Kasa ne yapar?',sahne:'vinckur',havada:1,fren:1,bos:['fren'],opts:['Havada kalır','Aşağı düşer'],a:1,oynat:['dur'],sure:1500,neden:'Tamburu tutan bir şey yok, ip geri boşaldı.',tip:'Yükü yukarıda tutan motordu. Şimdi kim tutacak?'},
 {t:'sor',q:'Tambura çok büyük dişli taktık. Kasa daha hızlı mı, yavaş mı yükselir?',sahne:'disvinc',m:10,yuk:3,secim:[20,30,40],kur:['d2'],kes:210,opts:['Yavaş ama güçlü','Hızlı ama zayıf'],a:0,oynat:['git'],sure:2400,neden:'Büyük dişli yavaş döner, daha güçlü çeker.',tip:'Küçük dişli büyüğü döndürürken ne olmuştu?'},
 {t:'oyna',boss:true,q:'Vincin her şeyini sen tak. Freni unutma!',sahne:'vinckur',bos:['motor','disli','tambur','fren'],fren:1,tip:'Motor, dişli, tambur, fren: dört yer var.',neden:'Yük kalktı, fren de onu yukarıda tutar.'}]});

dersYaz('mk15',{v:2,title:'Test Etme ve Geliştirme',is:'Hangi değişiklik işe yaradı, nasıl anlarız?',ogren:[['araba','Adil test'],['teker','Tek şey değişir']],ex:[
 {t:'oyna',q:'Arabaları yarıştır. Hangisi daha uzağa gidiyor?',sahne:'yaris',serbest:1,a:{zemin:0,teker:0,renk:0},b:{zemin:1,teker:0,renk:0},neden:'Yalnız zemin farklıydı. Araba parkede daha uzağa gitti.'},
 {t:'sor',q:'B arabasının hem zemini hem tekeri farklı. Neden kazandığını bilebilir miyiz?',sahne:'yaris',serbest:1,a:{zemin:0,teker:0,renk:0},b:{zemin:1,teker:1,renk:0},kes:206,opts:['Zemin yüzünden','Teker yüzünden','Bilemeyiz'],a:2,oynat:['git'],sure:1900,neden:'İki şey birden değişti. Hangisi yaptı, anlaşılmaz.',tip:'Kazandıran iki şeyden hangisi olabilir?'},
 {t:'kelime',ad:'Adil test',p:'Yalnız bir şeyi değiştir, gerisi aynı kalsın.',sahne:'yaris',serbest:1,a:{zemin:1,teker:0,renk:0},b:{zemin:1,teker:1,renk:0},oynat:['git'],sure:1900},
 {t:'oyna',q:'Tekerleri karşılaştıracağız. Sadece tekerler farklı olsun, sonra yarıştır.',sahne:'yaris',ara:'teker',a:{zemin:1,teker:0,renk:0},b:{zemin:0,teker:0,renk:0},tip:'A ile B yan yana: zemin ve renk aynı mı?',neden:'Adil test! Büyük teker biraz daha uzağa gitti.'},
 {t:'sor',q:'İki arabanın sadece rengi farklı. Hangisi daha uzağa gider?',sahne:'yaris',serbest:1,a:{zemin:1,teker:1,renk:0},b:{zemin:1,teker:1,renk:1},kes:206,opts:['Kırmızı','Mavi','İkisi aynı'],a:2,oynat:['git'],sure:1900,neden:'Renk arabayı hızlandırmaz.',tip:'Boya tekeri döndürür mü?'},
 {t:'sor',q:'Teker takılıyor. Motor kapalı. İlk ne yaparsın?',guvenlik:true,opts:[['teker','Elimle yavaşça çeviririm'],['motor','Hemen motoru değiştiririm']],a:0,neden:'Elle çevirince nerede sürttüğünü bulursun.',tip:'Önce sorunu bul, sonra parça değiştir.'},
 {t:'oyna',boss:true,q:'Zemini test ediyoruz. B arabasını adil bir deneme için hazırla.',sahne:'yaris',ara:'zemin',a:{zemin:0,teker:1,renk:1},b:{zemin:0,teker:0,renk:0},tip:'Zemin farklı, geri kalan her şey aynı olmalı.',neden:'Tam adil test! Farkı yalnız zemin yaptı.'}]});

dersYaz('mkg5',{v:2,title:'Görev: Mini mancınık',gorev:{h:'Mini mancınık',p:'Bilim şenliğinde topu sepete atan mancınık yarışacak. Kur, dene, geliştir.',son:'Top sepette. Şenliğin birincisi sensin!'},ogren:[['tahterevalli','Kol bir kaldıraç'],['top','Çok ger, uzağa at'],['karton','Dene, düzelt']],ex:[
 {t:'oyna',q:'Isınma atışı: Yakındaki sepeti vur.',sahne:'mancinik',hedef:2,tip:'Açıyı ortada tut, germeyi birer birer değiştir.',neden:'Aynı açıda çok gerince top uzağa gider.'},
 {t:'sor',q:'Bu kez bir kademe fazla gerdik. Top nereye düşer?',sahne:'mancinik',hedef:2,kur:['a1','art','art'],kes:218,opts:['Sepetin önüne','Sepete','Sepetin arkasına'],sabit:1,a:2,oynat:['git'],sure:2600,neden:'Fazla gerilen kol topu daha uzağa attı.',tip:'Sepet için bir kademe yetmişti.'},
 {t:'sec',q:'Mancınığın kolu hangi basit makineye benziyor?',kart:[['makara','Makara'],['tahterevalli','Kaldıraç'],['rampa','Rampa']],a:1,tip:'Bir noktanın çevresinde dönen çubuğu ara.',neden:'Kol, desteğin çevresinde dönen bir kaldıraçtır.'},
 {t:'oyna',q:'Atıştan önce kolu karşı ağırlıkla düz tut.',sahne:'terazi',tema:'kol',sol:[[20,2]],sag:[10],tip:'Hafif ağırlık ortaya daha uzakta dengeler.',neden:'İki yanda ağırlık çarpı uzaklık eşit oldu.',sv:[{sol:[[20,1]],sag:[10]},{sol:[[20,2]],sag:[10]},{sol:[[20,3]],sag:[15]}]},
 {t:'oyna',boss:true,q:'Final atışı! Uzaktaki sepeti vur.',sahne:'mancinik',hedef:3,tip:'Her atıştan sonra yalnız bir şeyi değiştir.',neden:'Denedin, düzelttin, vurdun!'}]});

kupaYaz('mk5',[
 {t:'sor',q:'Sulama kolu saksıdan uzun. Suyu açınca ne olur?',sahne:'kolsu',uzak:4,kol0:6,opts:['Çiçek sulanır','Su öteye düşer'],a:1,oynat:['su'],sure:1700,neden:'Kol uzun kaldı.'},
 {t:'sor',q:'Tamburu çıkardık. Motor dönünce kasa kalkar mı?',sahne:'vinckur',bos:['tambur'],opts:EH,sabit:1,a:1,oynat:['git'],sure:1700,neden:'İpi saracak tambur yok.'},
 {t:'sec',q:'İlk deneme modeline ne denir?',kart:[['karton','Prototip'],['dur','Sınır'],['civata','Bağlantı']],a:0,tip:'Kartondan bile olabilir.',neden:'Prototip, fikri denemek için yapılır.'},
 {t:'sor',q:'Hem zemin hem teker farklı. Hangisinin kazandırdığını bilebilir miyiz?',sahne:'yaris',serbest:1,a:{zemin:0,teker:0,renk:0},b:{zemin:1,teker:1,renk:0},kes:206,opts:['Zemin','Teker','Bilemeyiz'],a:2,oynat:['git'],sure:1900,neden:'Adil testte tek şey değişir.'},
 {t:'oyna',q:'Tekerleri karşılaştıracağız. Sadece tekerler farklı olsun.',sahne:'yaris',ara:'teker',a:{zemin:0,teker:0,renk:1},b:{zemin:1,teker:0,renk:1},tip:'Zemin ve renk aynı olsun.',neden:'Adil test!'},
 {t:'oyna',boss:true,q:'Topu sepete at!',sahne:'mancinik',hedef:3,tip:'Açıyı ortada tut, germeyi değiştir.',neden:'Tam isabet!'}]);

CIZGI.ekle({
mk13:['atolye',['Çiçeğim solmuş!','tuh','sad','s',['cicek 256 1 sal']],['Sulama kolu yapalım!','hop','cheer','s',['karton 190 .8 zip','saksi 306 .95']]],
mk14:['saha',['Kasa yukarı çıkacak!','gum','think','s',['kutu 200 .95','ok:yukari 304 .8 zip']],['Vinç kuralım!','virr','cheer','s',['motor 176 .75 zip','disli 246 .65 don','cikrik 318 .8']]],
mk15:['atolye',['Arabam neden hızlandı?','vij','wow','s',['araba 224 1 tit','!? 320 50 zip 80']],['Tek tek deneyelim!','oldu','think','s',['teker 176 .65 don','araba 246 .7','saat 318 .65']]],
mkg5:['bahce',['Şenlik başlıyor!','davul','cheer','s',['bayrak 200 1 sal','top 304 .7 zip']],['Topu sepete atalım!','vij','cheer','s',['tahterevalli 206 1','top 314 .55 zip 74']],'Mancınığı kur, topu sepete at!']});
})();
