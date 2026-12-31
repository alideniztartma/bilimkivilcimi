/* #BilimKıvılcımı · Mekanik 8. ünite (mk8): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Yeni sahneler: cadk (ekranda kutu çiz: en, boy, yükseklik), delik (cıvataya göre delik aç), montaj (parça yerine sığar mı, pay bırak), hafif (plakaya boşluk aç) */
'use strict';
(function(){
const dersYaz=(id,d)=>{izlet(d.ex);window.dersYaz(id,d)},kupaYaz=(u,L)=>window.kupaYaz(u,izlet(L));
const {I,S2,S3,cl,q,T,yazi,Anka,golge,dunya,tepsi,etiket,tus,git}=OC;
RES.cad=()=>`<rect x="-44" y="-36" width="88" height="60" rx="8" fill="${GK.ink}" ${S3}/><rect x="-38" y="-30" width="76" height="48" rx="4" fill="#1F3A4A"/><path d="M0 -24L20 -14V4L0 14L-20 4V-14Z" fill="${GK.ember}" stroke="#fff" stroke-width="2.500" stroke-linejoin="round"/><path d="M-20 -14L0 -4L20 -14M0 -4V14" stroke="#fff" stroke-width="2.500" fill="none"/><path d="M-16 34h32M0 24v10" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`;
RES.milim=()=>`<rect x="-44" y="-18" width="88" height="36" rx="5" fill="#FFF3C4" ${S3}/>${Array.from({length:11},(_,i)=>`<path d="M${-36+i*7.2} -18v${i%5?11:20}" stroke="${I}" stroke-width="2.500"/>`).join('')}`;
RES.delikli=()=>`<rect x="-42" y="-24" width="84" height="48" rx="6" fill="${GK.steel}" ${S3}/>${[-24,0,24].map(x=>`<circle cx="${x}" r="9" fill="#FFF8EC" ${S3}/>`).join('')}`;
RES.baski=()=>`<path d="M-38 36V-38H38V36Z" fill="#F3E6C6" ${S3}/><path d="M-38 -20H38" stroke="${I}" stroke-width="7"/><rect x="-12" y="-28" width="24" height="18" rx="4" fill="${GK.red}" ${S3}/><path d="M-5 -10h10l-5 9Z" fill="${I}"/><path d="M-22 26h44M-22 18h44M-22 10h44M-20 2h22" stroke="${GK.ember}" stroke-width="7" stroke-linecap="round"/><path d="M-34 34h68" stroke="${I}" stroke-width="7"/>`;
RES.dolu=()=>`<rect x="-42" y="-24" width="84" height="48" rx="6" fill="${GK.steel}" ${S3}/><path d="M-32 -14h40" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/>`;
RES.carpis=()=>`<rect x="-40" y="-20" width="48" height="42" rx="5" fill="${GK.blue}" ${S3}/><rect x="-8" y="-30" width="48" height="42" rx="5" fill="${GK.gold}" ${S3}/><rect x="-8" y="-20" width="16" height="32" fill="${GK.red}" ${S3}/>`;

/* ===== Ekranda kutu ===== {hedef:[en,boy,yuk], bas0:[..], eks:['en','boy','yuk'] ayarlanan}  ölçüler cm; hedef kesik çizgiyle durur */
const AD={en:'En',boy:'Boy',yuk:'Yükseklik'},KS=['en','boy','yuk'],kut=(a,b,c,u,st)=>{const P=(x,y,z)=>`${((x-y)*u*.87).toFixed(1)} ${((x+y)*u*.5-z*u).toFixed(1)}`,f=(p,r)=>`<path d="M${p.map(v=>P(...v)).join('L')}Z" ${st||`fill="${r}" ${S3}`}/>`;return f([[0,b,0],[a,b,0],[a,b,c],[0,b,c]],GK.ember)+f([[a,0,0],[a,b,0],[a,b,c],[a,0,c]],GK.rust)+f([[0,0,c],[a,0,c],[a,b,c],[0,b,c]],GK.gold)};
OYN.cadk={yuk:ex=>ex.izle?230:312,kes:()=>222,ip:'Artı ve eksiyle kutuyu ölçüsüne getir.',E:ex=>ex.eks||KS,
 coz(ex){const b=ex.bas0||[2,2,2];return this.E(ex).flatMap(k=>{const i=KS.indexOf(k),f=ex.hedef[i]-b[i];return Array(Math.abs(f)).fill((f>0?'+':'-')+k)})},
 bas:ex=>({o:(ex.bas0||[2,2,2]).slice(),g:(ex.bas0||[2,2,2]).slice(),t:0}),bitti:(s,ex)=>s.o.every((v,i)=>v===ex.hedef[i])&&s.t>.7,
 X(ex,k){const e=this.E(ex);return 180+(e.indexOf(k)-(e.length-1)/2)*112},
 parmak(s,ex,m){if(ex.izle)return null;const k=this.E(ex).find(k=>s.o[KS.indexOf(k)]!==ex.hedef[KS.indexOf(k)]);if(!k||(s.el&&m<1))return null;const i=KS.indexOf(k);return{x:this.X(ex,k)+(s.o[i]<ex.hedef[i]?32:-32),y:276}},
 dokun(s,k,A,ex){if(ex.izle){s.o=ex.hedef.slice();A.ses('on');return}const i=KS.indexOf(k.slice(1)),v=s.o[i]+(k[0]==='+'?1:-1);if(v<1||v>7)return;s.el=1;s.o[i]=v;s.t=0;A.ses(v===ex.hedef[i]?'coin':'tick')},
 ciz(s,ex){const H=ex.izle?230:312;return dunya(H,H-14,'lab')+`<rect x="16" y="12" width="328" height="204" rx="12" fill="${I}"/><rect x="24" y="20" width="312" height="188" rx="6" fill="#1F3A4A"/>${Array.from({length:15},(_,i)=>`<path d="M${44+i*20} 20V208" stroke="#fff" opacity=".07"/>`).join('')}${Array.from({length:9},(_,i)=>`<path d="M24 ${40+i*20}H336" stroke="#fff" opacity=".07"/>`).join('')}<g data-a="kt"></g>${ex.izle?'<rect data-k="oyna" x="24" y="20" width="312" height="188" fill="transparent"/>':''}`+
  (ex.izle?'':tepsi(224,78)+this.E(ex).map(k=>{const x=this.X(ex,k),i=KS.indexOf(k),d=s.o[i]===ex.hedef[i];return yazi(x,243,`${AD[k]}: ${ex.hedef[i]}`,{s:13,c:d?GK.green:I})+tus('-'+k,x-32,274,38,42,'−',{s:20,ad:AD[k]+' azalt'})+yazi(x,281,s.o[i],{s:20,c:d?GK.green:I})+tus('+'+k,x+32,274,38,42,'+',{s:20,ad:AD[k]+' artır'})}).join(''))},
 hareket(svg,s,dt,A,ex){s.t+=dt;s.o.forEach((v,i)=>{s.g[i]+=(v-s.g[i])*Math.min(1,dt*10)});const g=q(svg,'kt');if(!g)return;const h=ex.hedef,m=[0,1,2].map(i=>Math.max(h[i],(ex.bas0||[2,2,2])[i],s.g[i])),u=Math.min(20,250/((m[0]+m[1])*.87),158/((m[0]+m[1])*.5+m[2])),cx=180-(m[0]-m[1])*u*.435,cy=114-((m[0]+m[1])*.5-m[2])*u*.5,P=(x,y,z)=>[(x-y)*u*.87,(x+y)*u*.5-z*u],[a,b,c]=s.g,e=(p,t)=>`<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})">${yazi(0,5,t,{s:15,c:'#fff',k:'#1F3A4A'})}</g>`;
  g.innerHTML=`<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)})">${kut(a,b,c,u)}${ex.izle?'':kut(h[0],h[1],h[2],u,'fill="none" stroke="#FFF3C4" stroke-width="2.500" stroke-dasharray="6 5" stroke-linejoin="round"')}${e([P(a/2,b,0)[0]-10,P(a/2,b,0)[1]+13],s.o[0])}${e([P(a,b/2,0)[0]+12,P(a,b/2,0)[1]+12],s.o[1])}${e([P(0,b,c/2)[0]-13,P(0,b,c/2)[1]],s.o[2])}</g>`}};

/* ===== Cıvata deliği ===== {civ:3 (mm), secim:[2.5,3.2,5], hedef:3.2, bas0?:deliğin eni (izletme)} */
const mm=v=>String(v).replace('.',',')+' mm';
OYN.delik={yuk:ex=>ex.izle?222:292,kes:()=>212,ip:'Deliği seç, sonra cıvatayı bırak.',coz:ex=>['s'+ex.secim.indexOf(ex.hedef),'git'],bas:ex=>({d:ex.bas0||0,t:0}),bitti:s=>s.ok&&s.t>1.4,
 X:(ex,i)=>ex.secim.length>3?46+i*54:54+i*74,parmak(s,ex,m){return s.mesgul||ex.izle?null:s.d===ex.hedef?{x:296,y:250}:m>1||!s.d?{x:this.X(ex,ex.secim.indexOf(ex.hedef)),y:250}:null},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='git'){if(!s.d){A.de('Önce bir delik seç.');return}s.mesgul=true;s.t=0;const f=s.d-ex.civ;s.f=f<=0?-1:f>.6?1:0;s.ok=!s.f;A.ses('whoosh');return}s.d=ex.secim[+k[1]];A.ses('tick')},
 ciz(s,ex){const w=s.d*17,c=ex.civ*17;return dunya(292,188,'atolye')+`<rect x="60" y="128" width="240" height="44" rx="4" fill="${GK.steel}" ${S3}/>${s.d?`<rect x="${180-w/2}" y="126" width="${w}" height="48" fill="#F1E2BF"/><path d="M${180-w/2} 128v44M${180+w/2} 128v44" stroke="${I}" stroke-width="4"/>`:yazi(180,156,'?',{s:24})}<path d="M84 172v16M276 172v16" stroke="${I}" stroke-width="12"/><g data-a="cv"><rect x="${-c/2}" y="-8" width="${c}" height="78" rx="3" fill="#C9D2D8" ${S3}/>${[8,20,32,44,56].map(y=>`<path d="M${-c/2} ${y}l${c} -6" stroke="${I}" stroke-width="2.500"/>`).join('')}<rect x="${-c/2-15}" y="-28" width="${c+30}" height="21" rx="6" fill="${GK.gold}" ${S3}/></g>${etiket(74,40,'Cıvata: '+mm(ex.civ),{s:13})}${s.d?etiket(290,104,'Delik: '+mm(s.d),{s:13}):''}`+
  (ex.izle?'':tepsi(214,70)+ex.secim.map((v,i)=>tus('s'+i,this.X(ex,i),248,ex.secim.length>3?49:68,46,String(v).replace('.',','),{on:s.d===v,s:17,ad:mm(v)+' delik'})).join('')+git(294,248,'Bırak',{w:92,h:48,kapali:s.mesgul}))},
 hareket(svg,s,dt,A,ex){if(s.mesgul)s.t+=dt;const t=s.t,f=s.f,al=f===-1?96+(-28):129,y=s.mesgul?Math.min(al,52+t*t*520):52+Math.sin((s.s=(s.s||0)+dt)*3)*2,ot=s.mesgul&&y>=al;if(ot&&!s.duy){s.duy=1;A.ses(f?'thud':'on')}
  T(q(svg,'cv'),`translate(${(180+(ot&&f===1?Math.sin(t*16)*5:0)).toFixed(1)} ${y.toFixed(1)}) rotate(${(ot&&f===1?Math.sin(t*13)*8:0).toFixed(1)})`);
  if(s.mesgul&&f&&t>1.9){Object.assign(s,{mesgul:false,t:0,duy:0,f:0});A.yanlis(f<0?'Cıvata deliğe girmedi. Delik biraz daha geniş olmalı.':'Cıvata içinde sallandı. Delik fazla geniş.');A.yenile()}}};

/* ===== Yerine sığar mı ===== {parca:40, pay:10 (her yanda), bas0:40, ad:'Sensör', adim?:5}  yer = parca + 2*pay olmalı */
OYN.montaj={yuk:ex=>ex.izle?222:292,kes:()=>212,ip:'Yuvayı genişlet, sonra parçayı bırak.',H:ex=>ex.parca+2*ex.pay,
 coz(ex){const f=this.H(ex)-ex.bas0;return Array(Math.abs(f)/(ex.adim||5)).fill(f>0?'art':'azal').concat('git')},bas:ex=>({g:ex.bas0,v:ex.bas0,t:0}),bitti:s=>s.ok&&s.t>1.3,
 parmak(s,ex,m){return s.mesgul||ex.izle?null:s.g===this.H(ex)?{x:300,y:250}:!s.el||m>1?{x:s.g<this.H(ex)?200:62,y:250}:null},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='git'){s.mesgul=true;s.t=0;s.f=s.g<ex.parca?-1:s.g<this.H(ex)?-2:s.g>this.H(ex)?1:0;s.ok=!s.f;A.ses('whoosh');return}s.el=1;s.g=cl(s.g+(k==='art'?1:-1)*(ex.adim||5),20,90);A.ses('tick')},
 ciz(s,ex){const o=2.6;return dunya(292,188,'atolye')+`<g data-a="so"><rect x="-70" y="96" width="70" height="78" rx="4" fill="${GK.blue}" ${S3}/></g><g data-a="sa"><rect x="0" y="96" width="70" height="78" rx="4" fill="${GK.blue}" ${S3}/></g><rect x="24" y="172" width="312" height="16" rx="4" fill="${GK.steelD}" ${S3}/><g data-a="pr"><rect x="${-ex.parca*o/2}" y="-30" width="${ex.parca*o}" height="60" rx="7" fill="${GK.ember}" ${S3}/>${yazi(0,-4,ex.ad||'Sensör',{s:14,c:'#fff'})}${yazi(0,17,ex.parca+' mm',{s:14,c:'#fff'})}</g><g data-a="pa"></g>`+
  (ex.izle?'':etiket(180,22,`Her yanda ${ex.pay} mm boşluk`,{s:13})+tepsi(214,70)+tus('azal',62,248,70,46,'−',{s:22,ad:'Yuvayı daralt'})+yazi(131,247,s.g,{s:24})+yazi(131,268,'mm',{s:13})+tus('art',200,248,70,46,'+',{s:22,ad:'Yuvayı genişlet'})+git(298,248,'Bırak',{w:88,h:48,kapali:s.mesgul}))},
 hareket(svg,s,dt,A,ex){s.v+=(s.g-s.v)*Math.min(1,dt*12);if(s.mesgul)s.t+=dt;const o=2.6,w=s.v*o,f=s.f,dar=f===-1,al=dar?66:142,y=s.mesgul?Math.min(al,64+s.t*s.t*420):64,ot=s.mesgul&&y>=al;T(q(svg,'so'),`translate(${(180-w/2).toFixed(1)})`);T(q(svg,'sa'),`translate(${(180+w/2).toFixed(1)})`);
  T(q(svg,'pr'),`translate(180 ${y.toFixed(1)}) rotate(${ot&&dar?(Math.sin(s.t*24)*3*Math.exp(-s.t*2)).toFixed(1):0})`);if(ot&&!s.duy){s.duy=1;A.ses(f?'thud':'on')}const g=q(svg,'pa'),b=(s.g-ex.parca)/2;if(g)g.innerHTML=ot&&!dar&&b>0?[-1,1].map(k=>{const x=180+k*(ex.parca+b)*o/2;return `<rect x="${(x-b*o/2).toFixed(1)}" y="112" width="${(b*o).toFixed(1)}" height="60" fill="${f?GK.gold:GK.green}" opacity=".45"/>${yazi(x,110,b,{s:14})}`}).join(''):'';
  if(s.mesgul&&f&&s.t>1.9){Object.assign(s,{mesgul:false,t:0,duy:0,f:0});A.yanlis(f===-1?'Parça yuvaya çarptı. Yuva parçadan dar.':f===-2?'Girdi ama kabloya yeterli boşluk kalmadı.':'Fazla geniş oldu, parça oynar.');A.yenile()}}};

/* ===== Hafiflet ===== {hedef:60 (g), bas0:100}  plakadaki yuvarlaklara dokun, her delik 10 g azaltır; kırmızı kenar delikleri köşeyi zayıflatır */
OYN.hafif={H:300,ip:'Ortadaki yuvarlaklara dokun, boşluk aç.',Y:[[120,84],[180,84],[240,84],[120,140],[180,140],[240,140]],K:[[66,62],[294,62],[66,162],[294,162]],
 coz:ex=>Array.from({length:(100-ex.hedef)/10},(_,i)=>'d'+i),bas:()=>({d:{},t:0}),bitti:(s,ex)=>100-Object.keys(s.d).length*10<=ex.hedef&&s.t>.6,
 parmak(s,ex,m){const i=this.Y.findIndex((_,i)=>!s.d['d'+i]);return 100-Object.keys(s.d).length*10<=ex.hedef||(m<1&&Object.keys(s.d).length)?null:{x:this.Y[i][0],y:this.Y[i][1]}},
 dokun(s,k,A,ex){if(k[0]==='k'){A.yanlis('Köşe cıvatanın yeri. Orayı delersen plaka kopar.');return}if(s.d[k]||100-Object.keys(s.d).length*10<=ex.hedef)return;s.d[k]=1;s.t=0;A.ses('pick')},
 ciz(s,ex){const g=100-Object.keys(s.d).length*10,ok=g<=ex.hedef;return dunya(300,196,'atolye')+`<rect x="38" y="36" width="284" height="152" rx="14" fill="${GK.steel}" ${S3}/><path d="M56 52h90" stroke="#fff" stroke-width="6" opacity=".5" stroke-linecap="round"/>`+this.K.map(([x,y],i)=>`<g data-k="k${i}" aria-label="Köşe"><circle cx="${x}" cy="${y}" r="24" fill="transparent"/><path d="M${x-12} ${y}l6 -10h12l6 10 -6 10h-12Z" fill="#8E9296" ${S3}/></g>`).join('')+this.Y.map(([x,y],i)=>s.d['d'+i]?`<circle cx="${x}" cy="${y}" r="24" fill="#E4CFA0" ${S3}/>`:`<g data-k="d${i}" aria-label="Delik yeri"><circle cx="${x}" cy="${y}" r="24" fill="#fff" fill-opacity=".25" stroke="${I}" stroke-width="2.500" stroke-dasharray="6 5"/></g>`).join('')+tepsi(214,74)+yazi(74,246,'Ağırlık',{s:14})+yazi(74,272,g+' g',{s:20,c:ok?GK.green:I})+`<rect x="136" y="240" width="196" height="22" rx="11" fill="#E4D3B0" ${S2}/><rect x="138" y="242" width="${1.92*g}" height="18" rx="9" fill="${ok?GK.green:GK.ember}"/><path d="M${136+1.96*ex.hedef} 232v38" stroke="${I}" stroke-width="4"/>${yazi(136+1.96*ex.hedef,284,ex.hedef+' g',{s:12})}`},
 hareket(svg,s,dt){s.t+=dt}};

/* ================= DERSLER ================= */
dersYaz('mkc1',{v:2,title:'CAD\'e giriş',is:'Parçayı yapmadan önce ekranda çiz!',ogren:[['cad','CAD: ekranda çizmek'],['milim','1 cm = 10 mm'],['dkutu','En, boy, yükseklik']],ex:[
 {t:'oyna',q:'Kutunun ölçülerini çizgili örnekle aynı yap.',sahne:'cadk',hedef:[4,2,3],eks:['en','yuk'],tip:'Ölçüleri örnekteki sayılara getir.',neden:'Bir parçayı ekranda çizdin!'},
 {t:'kelime',ad:'CAD',p:'Parçayı bilgisayarda ölçüleriyle çizmek. Okunuşu: ked.',sahne:'cadk',hedef:[4,3,2],bas0:[1,1,1],oynat:['oyna'],sure:1200},
 {t:'kelime',ad:'Milimetre',p:'Cetveldeki en küçük aralık. 10 milimetre, 1 santimetredir.',res:'milim'},
 {t:'sor',q:'3 cm kaç mm eder?',res:'milim',opts:['3 mm','30 mm','300 mm'],sabit:1,a:1,neden:'Her santimde 10 mm var: 10 + 10 + 10.',tip:'10, 20, 30... Üç kez say.'},
 {t:'sor',q:'50 cm yerine 50 mm yazarsak parça küçülür mü, büyür mü?',opts:['Daha küçük','Daha büyük','Aynı boyda'],a:0,res:'metre',neden:'50 mm yalnız 5 cm eder. Parça 10 kat küçük olur!',tip:'Milimetre mi büyük, santimetre mi?'},
 {t:'oyna',boss:true,q:'Robotun pil kutusunu üç ölçüye uygun çiz.',sahne:'cadk',hedef:[5,3,2],bas0:[2,4,4],tip:'Sırayla git: önce en, sonra boy, sonra yükseklik.',neden:'Üç ölçü, bir kutu. Tasarımcı oldun!',sv:[{hedef:[4,3,2],bas0:[2,2,2]},{hedef:[5,3,2]},{hedef:[6,2,4],bas0:[2,5,1]}]}]});

dersYaz('mkc2',{v:2,title:'İyi parça tasarımı',is:'Cıvata deliğe neden girmiyor?',ogren:[['civata','Delik biraz geniş'],['delikli','Boşluk hafifletir'],['kosebent','Köşe sağlam kalır']],ex:[
 {t:'oyna',q:'Cıvataya uygun deliği seç, sonra bırak.',sahne:'delik',civ:3,secim:[2.5,3.2,5],hedef:3.2,tip:'Cıvatadan azıcık geniş olsun.',neden:'3,2 mm delik: rahat girdi, sallanmadı.'},
 {t:'sor',q:'Cıvata ve delik 4 mm. Cıvata rahatça girer mi?',sahne:'delik',civ:4,secim:[4],hedef:4.3,bas0:4,opts:['Rahatça girer','Sıkışır, girmez'],a:1,oynat:['git'],sure:1300,neden:'Arada hiç boşluk yok, cıvata takılır.',tip:'Ayağınla aynı boydaki ayakkabıyı düşün.'},
 {t:'oyna',q:'Plaka ağır. Boşluk aç, 60 grama indir.',sahne:'hafif',hedef:60,tip:'Köşelere dokunma, cıvatalar orada.',neden:'Ortadan boşluk açtın, köşeler sağlam kaldı.'},
 {t:'kelime',ad:'Hafifletme deliği',p:'Yük taşımayan yerden malzeme çıkarılarak parça hafifletilir.',res:'delikli'},
 {t:'sor',q:'Köşe yük taşıyor. Köşeye ne yaparsın?',opts:[['kosebent','Güçlendiririm'],['delikli','Delerim']],a:0,neden:'Yük nereye biniyorsa orası dolu ve güçlü kalır.',tip:'Boşluk yük taşımayan yere açılır.'},
 {t:'oyna',boss:true,q:'Cıvata 5 mm. Doğru deliği bul, dene.',sahne:'delik',civ:5,secim:[4.5,5,5.3,7],hedef:5.3,tip:'Aynısı sıkışır, çok genişi sallanır.',neden:'5,3 mm! Azıcık pay her şeyi çözdü.'}]});

dersYaz('mkc3',{v:2,title:'Parçaları birleştir',is:'Parçalar üretilmeden önce ekranda buluşsun!',ogren:[['carpis','Çakışma'],['milim','Boşluk payı'],['cad','Önce ekranda dene']],ex:[
 {t:'sor',q:'Sensör 40 mm, yuva 30 mm. Sensör yuvaya sığar mı?',sahne:'montaj',parca:40,pay:10,bas0:30,opts:['Yerine girer','Yuvaya çarpar'],a:1,oynat:['git'],sure:1300,neden:'Parça yuvadan geniş, sığmaz.',tip:'40 mı büyük, 30 mu?'},
 {t:'kelime',ad:'Çakışma',p:'İki parçanın aynı yere girmeye çalışması. Ekranda kırmızı yanar.',res:'carpis'},
 {t:'oyna',q:'Yuvayı genişlet: iki yanda 10 mm boşluk kalsın.',sahne:'montaj',parca:40,pay:10,bas0:40,tip:'40 mm parça, bir yanda 10, öbür yanda 10.',neden:'10 + 40 + 10 = 60 mm. İki yanda boşluk kaldı.'},
 {t:'sor',q:'Çakışmayı ne zaman bulmak daha ucuz?',opts:[['cad','Ekranda çizerken'],['testere','Parça kesildikten sonra']],a:0,neden:'Ekranda düzeltmek kolaydır. Yeniden kesmek malzeme ister.',tip:'Hangisinde malzeme boşa gitmez?'},
 {t:'sor',q:'1 mm baskı 4 dakika sürüyor. 10 mm kaç dakika sürer?',res:'baski',opts:['14 dakika','40 dakika','400 dakika'],sabit:1,a:1,neden:'10 × 4 = 40 dakika.',tip:'Dörtten on tane say.'},
 {t:'oyna',boss:true,q:'Pil 50 mm. İki yanda 5 mm boşluk bırak.',sahne:'montaj',ad:'Pil',parca:50,pay:5,bas0:40,tip:'50, bir de 5 ve 5.',neden:'5 + 50 + 5 = 60 mm. Tam oturdu!'}]});

dersYaz('mkcg',{v:2,title:'Görev: Kolu ekranda tasarla',gorev:{h:'Robot kolu',p:'Çark\'a yeni bir kol lazım. Üretmeden önce ekranda çiz ve dene.',son:'Kol baskıdan çıktı, ilk denemede oturdu!'},ogren:[['cad','Çizdin'],['civata','Deliği açtın'],['delikli','Hafiflettin']],ex:[
 {t:'oyna',q:'Kolun gövdesini çiz.',sahne:'cadk',hedef:[7,2,2],bas0:[3,2,4],eks:['en','yuk'],tip:'Kol uzun ve ince olacak.',neden:'Uzun, ince bir gövde.'},
 {t:'oyna',q:'Cıvata 4 mm. Uygun deliği aç.',sahne:'delik',civ:4,secim:[3.8,4.3,6],hedef:4.3,tip:'Cıvatadan azıcık geniş.',neden:'Cıvata rahatça girdi.'},
 {t:'oyna',q:'Kolu 70 grama kadar hafiflet.',sahne:'hafif',hedef:70,tip:'Ortadan boşluk aç.',neden:'30 gram hafifledi, motor rahatladı.'},
 {t:'sor',q:'Ekranda kol pile çarpıyor. Ne yaparsın?',res:'carpis',opts:['Ölçüyü ekranda düzeltirim','Yine de üretirim'],a:0,neden:'Çakışma ekranda düzelir, malzeme boşa gitmez.',tip:'Ekranda düzeltirsen malzeme boşa gitmez.'},
 {t:'oyna',boss:true,q:'Kol 30 mm. İki yanda 10 mm boşlukla yerleştir.',sahne:'montaj',ad:'Kol',parca:30,pay:10,bas0:30,tip:'10, 30 ve 10\'u topla.',neden:'50 mm yuva. Kol yerinde, görev tamam!'}]});

kupaYaz('mk8',[
 {t:'sor',q:'5 cm kaç mm eder?',res:'milim',opts:['5 mm','50 mm','500 mm'],sabit:1,a:1,neden:'5 × 10 = 50 mm.'},
 {t:'oyna',q:'Kutunun ölçülerini örnekle aynı yap.',sahne:'cadk',hedef:[3,5,2],bas0:[3,2,4],eks:['boy','yuk'],tip:'Ölçüyü örnekte yazan sayıya getir.',neden:'Ölçüler tuttu.'},
 {t:'sor',q:'Cıvata 3 mm, delik 5 mm. Ne olur?',sahne:'delik',civ:3,secim:[5],hedef:3.2,bas0:5,opts:['Cıvata sallanır','Tam oturur'],a:0,oynat:['git'],sure:1500,neden:'Delik fazla geniş.'},
 {t:'sor',q:'Robotu hafifletmek için nereye boşluk açılır?',res:'delikli',opts:['Yük taşımayan yere','Cıvatanın olduğu köşeye'],a:0,neden:'Köşe yük taşır, dolu kalır.'},
 {t:'sor',q:'İki parça ekranda aynı yere girmiş. Bunun adı ne?',res:'carpis',opts:['Çakışma','Milimetre','Boşluk payı'],a:0,neden:'Aynı yere iki parça sığmaz.'},
 {t:'oyna',boss:true,q:'Sensör 30 mm. İki yanda 5 mm boşluk bırak.',sahne:'montaj',parca:30,pay:5,bas0:30,tip:'30, bir de 5 ve 5.',neden:'40 mm!'}]);

CIZGI.ekle({
mkc1:['lab',['Parça kafamdaki gibi olmadı!','tuh','sad','s',['tahta 250 1 tit']],['Önce ekranda çizelim!','tik','cheer','s',['cad 210 1.05 zip','grafit 316 .8 sal']]],
mkc2:['atolye',['Cıvata deliğe girmiyor!','gum','wow','s',['civata 206 .95 tit','kare 306 .95']],['Azıcık pay bırakalım!','tik','cheer','s',['matkap 190 .85 zip','delikli 300 1']]],
mkc3:['lab',['İki parça çarpıştı!','gum','wow','s',['carpis 250 1.2 tit']],['Neyse ki ekrandayız!','oldu','happy','s',['cad 250 1.2 zip']]],
mkcg:['lab',['Bana yeni bir kol lazım!','virr','think','s',['cark 250 1.1']],['Çizelim, sonra üretelim!','tik','cheer','s',['cad 190 .95 zip','kol 310 .9 zip']],'Kolu ekranda çiz, sonra üret!']});
})();
