/* #BilimKıvılcımı · Mekanik 4. ünite (mk4): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Yeni sahneler: donus (rulmanlı ve rulmansız teker), titre (sarsılan motor, bağlantı seç), itkare (kare yamulur, üçgen dik durur) */
'use strict';
(function(){
const {I,S2,S3,cl,q,T,yazi,Anka,golge,dunya,tepsi,etiket,tus,git,cark}=OC;
const bilye=(x,y,r,n,a)=>Array.from({length:n},(_,i)=>{const t=a+i/n*Math.PI*2;return `<circle cx="${(x+Math.cos(t)*r).toFixed(1)}" cy="${(y+Math.sin(t)*r).toFixed(1)}" r="5" fill="#F4F6F7" ${S2}/>`}).join('');
RES.kilitli=()=>`<path d="M-30 6L-15 -20H15L30 6L15 32H-15Z" fill="${GK.steel}" ${S3}/><circle cy="6" r="15" fill="${GK.blue}" ${S3}/><circle cy="6" r="8" fill="#3A392F"/><path d="M-10 -34v-6a10 10 0 0 1 20 0v6" fill="none" stroke="${I}" stroke-width="5"/><rect x="-14" y="-36" width="28" height="17" rx="4" fill="${GK.gold}" ${S2}/>`;
RES.capraz=()=>`<rect x="-32" y="-32" width="64" height="64" fill="none" stroke="${I}" stroke-width="13"/><rect x="-32" y="-32" width="64" height="64" fill="none" stroke="${GK.gold}" stroke-width="7"/><path d="M-32 32L32 -32" stroke="${I}" stroke-width="13"/><path d="M-32 32L32 -32" stroke="${GK.ember}" stroke-width="7"/>`;

/* ===== Dönen teker ===== {t2:['yok','var']} iki teker yan yana; {kur:1}: arabanın tekerini kur (mil, rulman, teker) */
const DUR={yok:1.5,var:.16};
OYN.donus={yuk:ex=>ex.kur2?300:226,kes:()=>226,ip:'Tekere dokun, döndür.',
 coz:ex=>ex.kur2?['pmil','prul','ptek']:ex.t2.map((_,i)=>'w'+i),
 bas:ex=>({a:[0,0],v:[0,0],o:[0,0],tk:[],t:0,x:0,son:0}),
 parmak(s,ex,m){if(ex.kur2){const S=['pmil','prul','ptek'],k=S[s.tk.length];return k&&(m||!s.tk.length)?{x:{pmil:180,prul:66,ptek:294}[k],y:258}:null}const i=ex.t2.findIndex((_,i)=>!s.o[i]);return i<0?null:{x:ex.t2.length>1?92+i*176:180,y:96}},
 bitti(s,ex){return ex.kur2?s.tk.length===3&&s.son>1.3:ex.t2.every((_,i)=>s.o[i])&&s.son>1.7},
 dokun(s,k,A,ex){if(s.mesgul)return;if(ex.kur2){const S=['pmil','prul','ptek'];if(s.tk.includes(k))return;if(k===S[s.tk.length]){s.tk.push(k);A.ses(k==='ptek'?'thud':'on');s.t=0;if(s.tk.length===3)A.ses('motor')}else A.yanlis(k==='ptek'?(s.tk.length?'Rulman yok, teker mile sürter. Önce rulmanı tak.':'Tekeri tutacak bir şey yok. Önce mili tak.'):'Rulman neyin çevresine geçecek? Önce mili tak.');return}
  const i=+k[1];s.o[i]=1;s.v[i]=13;s.son=0;A.ses('whoosh')},
 ciz(s,ex){if(ex.kur2){const h=s.tk.length;return dunya(300,196,'atolye')+`<g data-a="ar"><path d="M70 92H290L306 136H54Z" fill="${GK.blue}" ${S3}/><rect x="108" y="58" width="86" height="38" rx="8" fill="#D6E9EA" ${S3}/><circle cx="262" cy="154" r="36" fill="#3A392F" ${S3}/><circle cx="262" cy="154" r="16" fill="${GK.steel}" ${S2}/>
   ${h<1?`<circle cx="104" cy="154" r="30" fill="#FFF8EC" fill-opacity=".55" stroke="${GK.ember}" stroke-width="4" stroke-dasharray="8 6"/>`:''}${h>=3?`<circle cx="104" cy="154" r="36" fill="#3A392F" ${S3}/><g data-a="tk0"><path d="M104 122v12M104 174v12M72 154h12M124 154h12" stroke="${GK.cream}" stroke-width="5" stroke-linecap="round"/></g>`:''}${h>=2?`<circle cx="104" cy="154" r="21" fill="${GK.steel}" ${S3}/>${bilye(104,154,14.5,7,0)}`:''}${h>=1?`<circle cx="104" cy="154" r="8" fill="${GK.gold}" ${S3}/>`:''}</g>`+
   tepsi(212,82)+[['prul',66,'rulman','Rulman'],['pmil',180,'mil','Mil'],['ptek',294,'teker','Teker']].map(([k,x,r,ad])=>s.tk.includes(k)?'':`<g data-k="${k}" data-d aria-label="${ad}"><rect x="${x-50}" y="214" width="100" height="78" fill="transparent"/><g transform="translate(${x} 245) scale(.5)">${iaRes(r)}</g>${yazi(x,286,ad,{s:14})}</g>`).join('')}
  const n=ex.t2.length;return dunya(226,204,'atolye')+ex.t2.map((r,i)=>{const x=n>1?92+i*176:180;return `<path d="M${x} 96V204M${x-34} 204H${x+34}" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M${x} 96V202" stroke="${GK.rust}" stroke-width="7"/><g data-k="w${i}" aria-label="${r==='var'?'Rulmanlı teker':'Rulmansız teker'}"><circle cx="${x}" cy="96" r="70" fill="#3A392F" ${S3}/><circle cx="${x}" cy="96" r="50" fill="${r==='var'?GK.blue:GK.terra}" ${S2}/><g data-a="w${i}">${[0,1,2,3,4].map(j=>`<path d="M0 -22V-46" transform="rotate(${j*72})" stroke="${GK.cream}" stroke-width="8" stroke-linecap="round"/>`).join('')}<circle cy="-59" r="6" fill="${GK.gold}" ${S2}/></g><circle cx="${x}" cy="96" r="23" fill="${GK.steel}" ${S3}/>${r==='var'?`<g data-a="b${i}">${bilye(0,0,15.5,8,0)}</g>`:''}<circle cx="${x}" cy="96" r="8" fill="${GK.gold}" ${S2}/></g>`+(ex.ad0===0?'':etiket(x,190,r==='var'?'Rulman var':'Rulman yok'))}).join('')},
 hareket(svg,s,dt,A,ex){s.t+=dt;if(ex.kur2){if(s.tk.length===3){s.son+=dt;s.x+=dt*(s.t>.45?190:0);T(q(svg,'ar'),`translate(${s.x.toFixed(1)} 0)`);const w=q(svg,'tk0');if(w)T(w,`rotate(${(s.x*1.6).toFixed(0)} 104 154)`)}return}
  if(ex.t2.every((_,i)=>s.o[i]))s.son+=dt;ex.t2.forEach((r,i)=>{const x=ex.t2.length>1?92+i*176:180;if(s.v[i]>0){const e=s.a[i];s.a[i]+=s.v[i]*dt;s.v[i]=Math.max(0,s.v[i]-(r==='var'?1.3:11)*dt);if(Math.floor(e/2)!==Math.floor(s.a[i]/2))A.ses('tick')}
   const sar=r!=='var'&&s.v[i]>0?Math.sin(s.t*70)*1.4:0;T(q(svg,'w'+i),`translate(${(x+sar).toFixed(1)} 96) rotate(${(s.a[i]*57.3).toFixed(0)})`);const b=q(svg,'b'+i);if(b)T(b,`translate(${x} 96) rotate(${(s.a[i]*23).toFixed(0)})`)})}};

/* ===== Sarsılan motor ===== {yer:[['ac'|'kal','Yazı'],...], sec:['somun','kilitli','percin']}  tuşlar: s0.. parça, y0.. yer değişmez: sıradaki boş yere takılır */
const BAG={somun:'Somun',kilitli:'Kilitli somun',percin:'Perçin'},GEV={somun:1};
OYN.titre={yuk:()=>300,kes:()=>214,ip:'Bağlantıyı seç, motoru çalıştır.',
 dogru:t=>t==='ac'?'kilitli':'percin',
 coz(ex){return ex.is2.map(x=>'s'+ex.sec.indexOf(this.dogru(x[0]))).concat('git')},
 bas:ex=>({b:ex.is2.map(()=>null),t:0,d:[0,0]}),
 parmak(s,ex,m){if(s.mesgul)return null;const i=s.b.indexOf(null);if(i<0)return{x:306,y:262};if(m<1&&i)return null;const k=m>1?ex.sec.indexOf(this.dogru(ex.is2[i][0])):0;return{x:16+248/ex.sec.length*(k+.5),y:262}},
 bitti:s=>s.ok&&s.t>1.7,
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='git'){if(s.b.includes(null)){A.de('Önce bağlantıyı tak.');return}s.mesgul=true;s.t=0;s.duy=0;s.ok=ex.is2.every((x,i)=>s.b[i]===this.dogru(x[0])||ex.kolay&&!GEV[s.b[i]]);A.ses('motor');return}
  let i=s.b.indexOf(null);if(i<0){i=s.b.length-1}s.b[i]=ex.sec[+k[1]];A.ses('on')},
 ciz(s,ex){const n=ex.is2.length;return dunya(300,204,'atolye')+`<g data-a="mo">${n>1?'':`<path d="M250 96h36v60h-36Z" fill="${GK.steel}" ${S3}/><g data-a="pv" transform="translate(300 126)"><path d="M0 -46Q14 -22 0 0Q-14 22 0 46" fill="none" stroke="${GK.ember}" stroke-width="12" stroke-linecap="round"/></g>`}<rect x="${n>1?24:70}" y="60" width="${n>1?312:184}" height="128" rx="14" fill="${GK.terra}" ${S3}/>${n>1?'':Array.from({length:4},(_,i)=>`<path d="M${96+i*14} 166h7" stroke="${I}" stroke-width="5"/>`).join('')}
   ${ex.is2.map((x,i)=>{const cx=n>1?102+i*156:162;return `<g data-a="kp${i}"><rect x="${cx-62}" y="76" width="124" height="84" rx="9" fill="#F3E6C6" ${S3}/>${ex.is2[i][1]?yazi(cx,97,x[1],{s:13}):''}${s.b[i]?`<g data-a="sm${i}"><g transform="translate(${cx} 130) scale(.42)">${iaRes(s.b[i])}</g></g>`:`<circle cx="${cx}" cy="130" r="17" fill="#FFF8EC" stroke="${GK.ember}" stroke-width="4" stroke-dasharray="6 5"/>`}</g>`}).join('')}</g>`+
  tepsi(218,76)+ex.sec.map((k,i)=>{const w=248/ex.sec.length,x=16+w*(i+.5);return tus('s'+i,x,256,w-8,58,BAG[k].split(' ')[0],{s:13,on:false,ad:BAG[k],ic:`<g transform="translate(0 -4) scale(.3)">${iaRes(k)}</g>`})}).join('')+git(306,256,'Çalıştır',{w:80,h:56,s:14,kapali:s.b.includes(null)||s.mesgul})},
 hareket(svg,s,dt,A,ex){if(!s.mesgul)return;s.t+=dt;const f=Math.sin(s.t*62)*2.6*cl(2.2-s.t,0,1);T(q(svg,'mo'),`translate(${f.toFixed(1)} ${(-Math.abs(f)*.5).toFixed(1)})`);const pv=q(svg,'pv');if(pv)T(pv,`translate(300 126) scale(${Math.cos(s.t*30).toFixed(2)} 1)`);
  ex.is2.forEach((x,i)=>{const gev=GEV[s.b[i]],cx=ex.is2.length>1?102+i*156:162;if(gev){const d=cl(s.t-.55,0,1.4);T(q(svg,'sm'+i),`translate(${(d*22).toFixed(1)} ${(d*d*130).toFixed(1)}) rotate(${(s.t*260).toFixed(0)} ${cx} 130)`);if(d>.35){T(q(svg,'kp'+i),`rotate(${(cl(d-.35,0,.6)*34).toFixed(1)} ${cx-60} 80)`);if(!s.duy){s.duy=1;A.ses('thud')}}}});
  if(!s.ok&&s.t>1.9){const i=ex.is2.findIndex((x,j)=>s.b[j]!==this.dogru(x[0])&&!(ex.kolay&&!GEV[s.b[j]])),y=ex.is2[i],b=s.b[i];s.mesgul=false;s.t=0;s.b[i]=null;for(let j=i+1;j<s.b.length;j++)s.b[j]=null;A.yanlis(b==='somun'?'Düz somun sarsıntıda gevşedi ve düştü.':b==='percin'?'Perçin sağlam ama sökülmez. Bu kapak yarın açılacak.':'Bu kapak hiç açılmayacak. Kalıcı bağlantı seç.');A.yenile()}}};

/* ===== İt bakalım ===== {sek:['kare','ucgen'|'capraz']}: çerçeveyi yandan it. Kare yamulur, üçgen ve çaprazlı kare dik durur. */
OYN.itkare={H:226,ip:'Çerçeveyi yandan it.',coz:ex=>ex.sek.map((_,i)=>'i'+i),X:(ex,i)=>ex.sek.length>1?96+i*170:180,
 bas:()=>({o:[0,0],t:[0,0]}),parmak(s,ex){const i=ex.sek.findIndex((_,i)=>!s.o[i]),x=this.X(ex,i);return i<0?null:{x:x-52,y:96,x2:x-8,y2:96}},
 bitti:(s,ex)=>ex.sek.every((_,i)=>s.o[i]&&s.t[i]>1),
 dokun(s,k,A,ex){const i=+k[1];s.o[i]=1;s.t[i]=0;A.ses('whoosh');if(ex.sek[i]!=='kare')s.duy=1},cek(){},birak(s,k,A,ex){this.dokun(s,k,A,ex)},iptal(){},
 ciz(s,ex){const c=(a,b,r)=>`<path d="M${a}L${b}" stroke="${I}" stroke-width="15" stroke-linecap="round"/><path d="M${a}L${b}" stroke="${r||GK.gold}" stroke-width="9" stroke-linecap="round"/>`,p=(x,y)=>`<circle cx="${x}" cy="${y}" r="8" fill="${GK.cream}" ${S3}/>`;
  return dunya(226,196,'saha')+ex.sek.map((k,i)=>{const x=this.X(ex,i);return `<g data-k="i${i}" data-d aria-label="${k==='kare'?'Kare':k==='ucgen'?'Üçgen':'Çaprazlı kare'}"><rect x="${x-78}" y="56" width="156" height="146" fill="transparent"/><g data-a="f${i}" data-f="${k}"></g></g><g data-a="el${i}">${Anka(0,0,54,'happy')}</g>`}).join('')},
 hareket(svg,s,dt,A,ex){ex.sek.forEach((k,i)=>{if(s.o[i])s.t[i]+=dt;const x=this.X(ex,i),t=s.t[i],it=s.o[i]?cl(t/.35,0,1):0,yam=k==='kare'?it*46*(1+.06*Math.sin(t*16)*Math.exp(-t*3)):it*3*Math.sin(t*34)*Math.exp(-t*5),g=q(svg,'f'+i);
   const c=(a,b,r)=>`<path d="M${a.map(v=>v.toFixed(1))}L${b.map(v=>v.toFixed(1))}" stroke="${I}" stroke-width="15" stroke-linecap="round"/><path d="M${a.map(v=>v.toFixed(1))}L${b.map(v=>v.toFixed(1))}" stroke="${r||GK.gold}" stroke-width="9" stroke-linecap="round"/>`,p=a=>`<circle cx="${a[0].toFixed(1)}" cy="${a[1].toFixed(1)}" r="8" fill="${GK.cream}" ${S3}/>`;
   if(g){const A1=[x-44,186],B1=[x+44,186],dus=yam>6?yam*.24:0;let h;if(k==='ucgen'){const C=[x+yam,94];h=c(A1,B1)+c(A1,C)+c(B1,C)+p(A1)+p(B1)+p(C)}else{const C=[x-44+yam,98+dus],D=[x+44+yam,98+dus];h=c(A1,B1)+c(A1,C)+c(B1,D)+c(C,D)+(k==='capraz'?c(A1,D,GK.ember):'')+[A1,B1,C,D].map(p).join('')}g.innerHTML=h}
   if(s.o[i]&&t>.3&&!s['z'+i]){s['z'+i]=1;A.ses(k==='kare'?'thud':'on')}
   const e=q(svg,'el'+i);if(e)T(e,`translate(${(x-(k==='ucgen'?66:78)+(s.o[i]?(k==='kare'?it*30:Math.sin(Math.min(t,.5)*6.3)*12):0)).toFixed(1)} ${k==='ucgen'?150:128})`)})}};

/* ================= DERSLER ================= */
const EH=[['evet','Evet'],['hayir','Hayır']];
dersYaz('mk10',{v:2,title:'Miller ve Rulmanlar',is:'Ağır yükü yuvarlayarak taşıyalım!',ogren:[['mil','Mil'],['rulman','Rulman'],['teker','Kolay döner']],ex:[
 {t:'oyna',q:'Ağır kasayı it. Arkada kalan boruyu öne taşı.',sahne:'boru',yol:3,tip:'Boşta kalan boru yine işe yarar.',neden:'Borular yuvarlandı, kasa yere sürtmedi.'},
 {t:'kelime',ad:'Mil',p:'Dönen parçayı ortasından taşıyan çubuk.',sahne:'donus',t2:['yok'],ad0:0,oynat:['w0'],sure:1500},
 {t:'oyna',q:'İki tekeri de döndür. Hangisi daha uzun süre dönüyor?',sahne:'donus',t2:['yok','var'],neden:'Rulmanlı teker çok daha uzun döndü.'},
 {t:'kelime',ad:'Rulman',p:'İçindeki bilyeler yuvarlanır, mil kolayca döner.',sahne:'donus',t2:['var'],ad0:0,oynat:['w0'],sure:2600},
 {t:'sor',q:'Bu tekerin rulmanını çıkardık. Döndürünce ne olur?',sahne:'donus',t2:['yok'],opts:['Hemen durur','Uzun uzun döner'],a:0,oynat:['w0'],sure:1900,neden:'Teker mile sürttü, çabucak durdu.',tip:'Bilyeler yoksa teker neye sürter?'},
 {t:'sor',q:'Arkadaki boru boşta kaldı. Kasayı ilerletmek için ne yaparsın?',sahne:'boru',yol:3,kur:['it'],kes:216,opts:['Boruyu öne koyunca','Boru arkada kalınca'],a:0,oynat:['boru','it'],sure:2200,neden:'Boruyu öne alınca kasa yine borular üzerinde ilerledi.',tip:'Kasanın önünde boru yoksa nereye sürter?'},
 {t:'oyna',boss:true,q:'Arabanın tekerini içeriden dışarıya doğru tak.',sahne:'donus',kur2:1,ipu:'Parçaya dokun ya da sürükle.',tip:'Önce mil, çevresine rulman, en dışa teker.',neden:'Mil tekeri taşıdı, rulman kolayca dönmesini sağladı.'}]});

dersYaz('mk11',{v:2,title:'Bağlantı Elemanları',is:'Parçalar nasıl bir arada durur?',ogren:[['civata','Sökülür'],['percin','Kalıcı'],['kilitli','Gevşemez']],ex:[
 {t:'oyna',q:'Somunu sık, kapak yerinde dursun.',sahne:'somun',is:'sik',tip:'Saat yönüne, sağa çevir.',neden:'Sağa çevirince somun kapağa bastırdı.'},
 {t:'sor',q:'Somunu sola çevirince ne olur?',sahne:'somun',is:'sok',kes:216,opts:['Gevşer','Daha çok sıkışır'],a:0,oynat:['sol','sol','sol'],sure:1700,neden:'Sağ sıkar, sol gevşetir.',tip:'Musluğu ya da kavanozu açtığın yönü düşün.'},
 {t:'kelime',ad:'Cıvata ve somun',p:'Çevirince takılır, çevirince sökülür.',res:'civata'},
 {t:'oyna',q:'Motor çok sarsılıyor. Kapağı sağlamca bağla!',sahne:'titre',kolay:1,is2:[['ac','']],sec:['somun','kilitli'],tip:'Kendiliğinden dönmeye direnen somunu bul.',neden:'Kilitli somun sarsıntıda gevşemedi.'},
 {t:'sor',q:'Perçin iki ucundan ezildi. Çevirince çıkar mı?',res:'percin',opts:EH,sabit:1,a:1,neden:'Perçin kalıcıdır. Sökmek için kesmek ya da delmek gerekir.',tip:'Perçinde çevrilecek diş var mı?'},
 {t:'evet',q:'Bozmadan sökülür mü?',kart:[['civata','Cıvata ve somun',true],['kaynak','Kaynak',false],['kilitli','Kilitli somun',true],['percin','Perçin',false]],tip:'Çevirerek açılanlar sökülür.'},
 {t:'oyna',boss:true,q:'İki kapağa da en uygun bağlantıyı tak.',sahne:'titre',is2:[['ac','Sık açılır'],['kal','Hiç açılmaz']],sec:['somun','percin','kilitli'],tip:'Açılacak kapak sökülebilmeli ama sarsıntıda da durmalı.',neden:'Biri kolay sökülür, öteki kalıcı. İkisi de düşmedi!'}]});

dersYaz('mk12',{v:2,title:'Mekanik Yapılar ve Dayanıklılık',is:'İnce çubuklar koca kamyonu nasıl taşır?',ogren:[['ucgen','Üçgen sağlam'],['capraz','Çapraz çubuk'],['sasi','Şasi']],ex:[
 {t:'oyna',q:'İki çerçeveyi yandan it. Hangisi yamuluyor?',sahne:'itkare',sek:['kare','ucgen'],neden:'Kare yamuldu, üçgen dimdik kaldı.'},
 {t:'kelime',ad:'Üçgen',p:'Kenarları sabitse biçimi bozulmaz. En sağlam şekildir.',sahne:'itkare',sek:['ucgen'],oynat:['i0']},
 {t:'sor',q:'Kareye çapraz bir çubuk taktık. İtince ne olur?',sahne:'itkare',sek:['capraz'],opts:['Yamulur','Dik durur'],a:1,oynat:['i0'],neden:'Çapraz çubuk kareyi iki üçgene böldü.',tip:'Çubuğun iki yanında hangi şekiller oluştu?'},
 {t:'oyna',q:'Köprüye çapraz çubuk tak, kamyonu geçir.',sahne:'kafes',bolme:2,tip:'Her bölmeye bir çapraz yeter.',neden:'Her bölme iki üçgen oldu, köprü taşıdı.'},
 {t:'sor',q:'İkinci bölmeye çubuk takmadık. Kamyon geçer mi?',sahne:'kafes',bolme:2,kur:['b0'],kes:216,opts:EH,sabit:1,a:1,oynat:['git'],sure:2700,neden:'Çaprazsız bölme yana kaydı.',tip:'Boş kalan bölme hâlâ bir kare.'},
 {t:'kelime',ad:'Şasi',p:'Robotun bütün parçalarını taşıyan iskelettir.',res:'sasi'},
 {t:'oyna',boss:true,q:'Uzun köprüyü en az çubukla sağlamlaştır.',sahne:'kafes',bolme:4,tip:'Bir bölmeye iki çapraz takma, boşuna ağırlaşır.',neden:'Dört çubuk yetti, kamyon geçti!'}]});

dersYaz('mkg4',{v:2,title:'Görev: Köprü kuruyoruz',gorev:{h:'Köprü yıkıldı',p:'Dere taştı, eski köprü gitti. Kamyon karşıya geçmek istiyor.',son:'Kamyon karşıda. Yeni köprü senin eserin!'},ogren:[['ucgen','Üçgenle güçlendi'],['civata','Sökülür bağlandı'],['tahterevalli','Dengede durdu']],ex:[
 {t:'oyna',q:'Kamyon solda duruyor. Sağa yük koy, köprü düz dursun.',sahne:'terazi',tema:'kopru',sol:[[40,2]],sag:[20],tip:'Hafif yük, ortaya daha uzakta dengeler.',neden:'İki yanda ağırlık çarpı uzaklık eşit oldu.',sv:[{sol:[[30,2]],sag:[20]},{sol:[[40,2]],sag:[20]},{sol:[[60,2]],sag:[40]}]},
 {t:'sor',q:'Kareleri boş bıraktık. Kamyon geçerse ne olur?',sahne:'kafes',bolme:3,kes:216,opts:['Köprü yamulur','Rahatça geçer'],a:0,oynat:['git'],sure:2500,neden:'Çaprazı olmayan kareler yana kayar.',tip:'Kareyi yandan itince ne olmuştu?'},
 {t:'sec',q:'Köprüyü kışın sökeceğiz. Hangisiyle bağlayalım?',kart:[['percin','Perçin'],['civata','Cıvata ve somun'],['kaynak','Kaynak']],a:1,tip:'Bozmadan açılabilmeli.',neden:'Somunu çevirir, köprüyü sökersin.'},
 {t:'sor',q:'Denerken köprünün ortası eğildi. Önce ne yaparsın?',guvenlik:true,res:'dur',opts:['Yükü güvenle indiririm','Daha ağır yük koyarım'],a:0,neden:'Önce yük iner, sonra köprü onarılır.',tip:'Yük üstündeyken altına girilmez.'},
 {t:'oyna',boss:true,q:'Üç bölmeli köprüyü kur, kamyonu geçir!',sahne:'kafes',bolme:3,tip:'Her bölmeye tek çapraz.',neden:'Köprü sağlam, kamyon karşıda!'}]});

kupaYaz('mk4',[
 {t:'sor',q:'Rulmanlı tekeri döndürdük. Ne olur?',sahne:'donus',t2:['var'],opts:['Uzun döner','Hemen durur'],a:0,oynat:['w0'],sure:1900,neden:'Bilyeler yuvarlandı, sürtünme azaldı.'},
 {t:'sor',q:'Somunu sağa çevirdik. Ne olur?',sahne:'somun',is:'sik',kes:216,opts:['Sıkışır','Gevşer'],a:0,oynat:['sag','sag','sag'],sure:1700,neden:'Saat yönü sıkar.'},
 {t:'sor',q:'Kareyi yandan ittik. Ne olur?',sahne:'itkare',sek:['kare'],opts:['Dik durur','Yamulur'],a:1,oynat:['i0'],neden:'Karenin köşeleri oynar.'},
 {t:'evet',q:'Bozmadan sökülür mü?',kart:[['percin','Perçin',false],['civata','Cıvata ve somun',true],['kaynak','Kaynak',false]],tip:'Çevirerek açılanı düşün.'},
 {t:'oyna',q:'Motor sarsılıyor. Kapağı sağlamca bağla!',sahne:'titre',kolay:1,is2:[['ac','']],sec:['somun','kilitli'],tip:'Gevşemeyen somunu seç.',neden:'Kilitli somun tuttu.'},
 {t:'oyna',boss:true,q:'Köprüyü sağlamlaştır, kamyonu geçir.',sahne:'kafes',bolme:3,tip:'Her bölmeye tek çapraz.',neden:'Üçgenler köprüyü taşıdı.'}]);

CIZGI.ekle({
mk10:['saha',['Kasa çok ağır!','tuh','sad','s',['kutu 256 1.15 tit']],['Altına boru koyalım!','yuvar','cheer','s',['kutu 256 .8 - 92','rulman 196 .42 don','rulman 256 .42 don','rulman 316 .42 don']]],
mk11:['atolye',['Kapak yine düştü!','gum','wow','s',['motor 220 1 tit','somun 316 .6 - - 20']],['Bu kez sıkı bağlayalım!','tik','cheer','s',['civata 200 .9 zip','kilitli 300 .85 zip']]],
mk12:['saha',['Köprü sallanıyor!','gum','wow','s',['kare 256 1.3 tit']],['Üçgen yapalım!','oldu','cheer','s',['capraz 206 .95 zip','ucgen 306 .95 zip']]],
mkg4:['bahce',['Köprü yıkılmış!','patir','wow','s',['araba 170 .75 tit','tahta 260 .7 - 136 24','tahta 322 .7 - 148 -30']],['Yenisini biz kurarız!','oldu','cheer','s',['ucgen 176 .7 zip','civata 246 .7 zip','capraz 316 .75 zip']],'Kamyonu karşıya geçirecek köprüyü kur!']});
})();
