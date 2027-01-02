/* #BilimKıvılcımı · Mekanik 7. ünite (mk7): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Yeni sahneler: gozluk (önce gözlük, sonra kesim izle), tehlike (atölyedeki tehlikeleri bul), kes (cetvelle ölç, işaretle, kestir), kose (tek cıvata döner, iki cıvata tutar), denger (ağır parçaların yeri, ağırlık merkezi) */
'use strict';
(function(){
const dersYaz=(id,d)=>{izlet(d.ex);window.dersYaz(id,d)},kupaYaz=(u,L)=>window.kupaYaz(u,izlet(L));
const {I,S2,S3,cl,q,T,yazi,Anka,golge,dunya,tepsi,etiket,tus,git,cark}=OC;
RES.gozlukk=()=>`<path d="M-44 -8Q0 -22 44 -8" fill="none" stroke="${I}" stroke-width="9"/><rect x="-42" y="-14" width="38" height="30" rx="11" fill="#BFE0EC" ${S3}/><rect x="4" y="-14" width="38" height="30" rx="11" fill="#BFE0EC" ${S3}/><path d="M-4 -2h8" stroke="${I}" stroke-width="6"/><path d="M-34 -4l9 -6M12 -4l9 -6" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
RES.toka=()=>`<path d="M-30 -30Q0 -48 30 -30L24 26Q0 40 -24 26Z" fill="#7A4A2A" ${S3}/><path d="M-26 -4Q0 8 26 -4" fill="none" stroke="${GK.red}" stroke-width="13" stroke-linecap="round"/><circle cy="4" r="8" fill="${GK.gold}" ${S2}/>`;
RES.atki=()=>`<path d="M-36 -26Q0 -6 36 -26L38 -6Q0 16 -38 -6Z" fill="${GK.red}" ${S3}/><path d="M8 0L22 38L2 40L-6 4Z" fill="${GK.red}" ${S3}/><path d="M6 20l12 -3M8 30l12 -3" stroke="#FFF8EC" stroke-width="4"/>`;
RES.terlik=()=>`<path d="M-38 8Q-40 -8 -16 -8H20Q40 -6 38 10Q36 20 20 20H-24Q-36 20 -38 8Z" fill="${GK.gold}" ${S3}/><path d="M-10 -8Q0 -30 18 -8" fill="none" stroke="${GK.blue}" stroke-width="10" stroke-linecap="round"/>`;
RES.testere=()=>`<path d="M-42 -2L22 -16V8L-42 14Z" fill="${GK.steel}" ${S3}/><path d="M-42 14l6 7 6 -8 6 7 6 -8 6 7 6 -8 6 7 6 -8 6 6 6 -7 4 5" fill="${GK.steel}" ${S2}/><path d="M18 -22h22q8 0 8 9v18q0 9 -8 9H18Z" fill="${GK.rust}" ${S3}/><rect x="27" y="-11" width="11" height="14" rx="5" fill="#F3E6C6" ${S2}/>`;
RES.matkap=()=>`<path d="M-24 -26H18q10 0 10 9v8q0 9 -10 9H-24Z" fill="${GK.ember}" ${S3}/><path d="M-20 0h20l-5 34h-20Z" fill="${GK.ember}" ${S3}/><path d="M28 -13h14M42 -13l6 0" stroke="${I}" stroke-width="9"/><path d="M42 -13h8" stroke="${GK.steel}" stroke-width="5"/><path d="M-1 6h8" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`;
RES.metre=()=>`<rect x="-34" y="-28" width="46" height="50" rx="11" fill="${GK.gold}" ${S3}/><circle cx="-11" cy="-3" r="11" fill="${GK.cream}" ${S2}/><path d="M12 8h34v14H-2" fill="#FFF3C4" ${S3}/><path d="M20 9v6M28 9v9M36 9v6" stroke="${I}" stroke-width="2.500"/>`;
RES.anahtar_=()=>`<g transform="rotate(-38)"><rect x="-8" y="-20" width="16" height="58" rx="6" fill="${GK.steel}" ${S3}/><path d="M-20 -40v14q0 14 20 14t20 -14v-14l-11 6v12h-18v-12Z" fill="${GK.steel}" ${S3}/></g>`;
RES.kosebent=()=>`<path d="M-30 -36h22v44h44v22h-66Z" fill="${GK.steel}" ${S3}/><circle cx="-19" cy="-20" r="5" fill="${I}"/><circle cx="-19" cy="2" r="5" fill="${I}"/><circle cx="2" cy="19" r="5" fill="${I}"/><circle cx="24" cy="19" r="5" fill="${I}"/>`;

/* ===== Önce gözlük ===== Anka izliyor, büyüğü metal kesiyor. Gözlük takılmadan kesim başlamaz. */
OYN.gozluk={H:296,ip:'Önce gözlüğü tak, sonra kesimi başlat.',coz:()=>['goz','git'],bas:()=>({g:0,t:0}),bitti:s=>s.ok&&s.t>1.7,
 parmak:(s,ex,m)=>s.mesgul?null:!s.g?{x:88,y:254,x2:92,y2:96}:{x:268,y:254},
 dokun(s,k,A){if(s.mesgul)return;if(k==='goz'){s.g=1;A.ses('on');return}if(!s.g){A.yanlis('Dur! Metal parçaları sıçrar. Önce gözlük.');return}s.mesgul=true;s.ok=true;s.t=0;A.ses('motor')},
 ciz(s){return dunya(296,196,'atolye')+`<rect x="176" y="146" width="176" height="14" rx="4" fill="#B98A4E" ${S3}/><path d="M196 160v36M334 160v36" stroke="${I}" stroke-width="10"/><rect x="186" y="128" width="156" height="18" rx="3" fill="${GK.steel}" ${S3}/><g data-a="ts" transform="translate(262 100)"><circle r="30" fill="#C9D2D8" ${S3}/>${Array.from({length:12},(_,i)=>`<path d="M0 -30l5 -7 3 8" transform="rotate(${i*30})" fill="#C9D2D8" ${S2}/>`).join('')}<circle r="7" fill="${I}"/></g><g transform="translate(312 104) scale(.8)">${iaRes('yetiskin')}</g><g data-a="tl"></g>`+
  golge(92,198,40)+Anka(92,198,108,s.g?'cheer':'happy')+(s.g?`<g transform="translate(92 142) scale(.72)">${iaRes('gozlukk')}</g>`:'')+tepsi(214,72)+(s.g?'':`<g data-k="goz" data-d aria-label="Gözlük"><rect x="40" y="218" width="96" height="66" fill="transparent"/><g transform="translate(88 250) scale(.85)">${iaRes('gozlukk')}</g></g>`)+git(268,250,'Kesimi izle',{w:134,h:50,kapali:s.mesgul})},
 hareket(svg,s,dt,A){if(!s.mesgul)return;s.t+=dt;T(q(svg,'ts'),`translate(262 ${(100+Math.min(12,s.t*14)).toFixed(1)}) rotate(${(s.t*700).toFixed(0)})`);const g=q(svg,'tl');if(g)g.innerHTML=s.t<1.7?Array.from({length:7},(_,i)=>{const u=(s.t*1.9+i/7)%1,vur=u>.7&&i<3,x=250-u*(vur?0:150)-(vur?105-(u-.7)*120:0),y=126-Math.sin(u*2.6)*46+(vur?(u-.7)*110:0);return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l7 -3 1 6Z" fill="${GK.yellow}" ${S2}/>`}).join(''):''}};

/* ===== Tehlike avı ===== Atölye resmi; bütün tehlikelere dokun. {tehlike:['canta','kablo','atki','yag'], guvenli:['gozluk','dolap']} */
const TH={canta:[92,214,'Çanta yolda','Yoldaki çantaya takılırsın.'],kablo:[232,216,'Yerde kablo','Kabloya takılıp düşebilirsin.'],yag:[300,212,'Yağlı zemin','Yağlı zemin kaydırır.'],atki:[180,108,'Makineye yakın atkı','Sarkan atkıyı dönen makine içine çeker.'],gozlukk:[60,86,'Asılı gözlük','Gözlük yerinde, bu güvenli.'],anahtar_:[118,84,'Asılı alet','Aletler yerinde, bu güvenli.'],kitap:[304,88,'Raftaki kitap','Raftaki kitap kimseye zarar vermez.']};
OYN.tehlike={H:262,ip:'Tehlikeli olan her şeye dokun.',coz:ex=>ex.tehlike.slice(),bas:()=>({b:{},t:0}),bitti:(s,ex)=>ex.tehlike.every(k=>s.b[k])&&s.t>.5,
 parmak(s,ex,m){const k=ex.tehlike.find(k=>!s.b[k]);return k&&(m||!Object.keys(s.b).length)?{x:TH[k][0],y:TH[k][1]}:null},
 dokun(s,k,A,ex){if(s.b[k])return;if(ex.tehlike.includes(k)){s.b[k]=1;s.t=0;A.ses('coin');A.de(TH[k][3])}else A.yanlis(TH[k][3])},
 ciz(s,ex){const V=k=>k==='kablo'?`<path d="M-42 6q14 -22 28 0t28 0t26 -4" fill="none" stroke="${I}" stroke-width="9" stroke-linecap="round"/><path d="M-42 6q14 -22 28 0t28 0t26 -4" fill="none" stroke="${GK.red}" stroke-width="4" stroke-linecap="round"/>`:k==='yag'?`<ellipse rx="40" ry="13" fill="#3A392F" opacity=".85" ${S2}/><path d="M-20 -3q10 -5 20 -2" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>`:`<g transform="scale(${k==='canta'?.72:k==='atki'?.62:.58})">${iaRes(k)}</g>`;
  return dunya(262,190,'atolye')+`<rect x="26" y="50" width="130" height="66" rx="6" fill="#E4CFA0" ${S3}/><path d="M268 116h74" stroke="${I}" stroke-width="10"/><path d="M268 116h74" stroke="#B98A4E" stroke-width="5"/><g transform="translate(214 150)"><rect x="-42" y="-22" width="84" height="62" rx="8" fill="${GK.blue}" ${S3}/><g class="cz-don" data-a="mk"><circle r="22" cy="-26" fill="${GK.steel}" ${S3}/>${[0,60,120].map(a=>`<path d="M-20 -26H20" transform="rotate(${a} 0 -26)" stroke="${I}" stroke-width="3"/>`).join('')}</g></g>`+
  ex.tehlike.concat(ex.guvenli).map(k=>{const [x,y,ad]=TH[k];return `<g data-k="${k}" aria-label="${ad}"><circle cx="${x}" cy="${y}" r="36" fill="transparent"/><g data-a="n${k}" transform="translate(${x} ${y})">${V(k)}</g>${s.b[k]?`<circle cx="${x}" cy="${y}" r="35" fill="none" stroke="${GK.ember}" stroke-width="6"/><g transform="translate(${x+26} ${y-26}) scale(.3)">${iaRes('evet')}</g>`:''}</g>`}).join('')+etiket(180,22,`${Object.keys(s.b).length} / ${ex.tehlike.length}`,{s:14})},
 hareket(svg,s,dt){s.t+=dt;s.d=(s.d||0)+dt*180;T(q(svg,'mk'),`rotate(${s.d.toFixed(0)} 0 -26)`)}};

/* ===== Ölç, işaretle, kestir ===== {boy:50, hedef:30, bas0?:20, yaz?:0 (hedef çizgisi görünmez), coklu?:45 (izletme: eşit parçalara böl)}  1 cm = 300/boy birim */
OYN.kes={yuk:ex=>ex.coklu||ex.izle?214:290,kes:()=>206,ip:'İşareti doğru sayıya getir, sonra kestir.',
 coz:ex=>ex.coklu?['git']:Array(Math.abs(ex.hedef-(ex.bas0||0))/5).fill(ex.hedef>(ex.bas0||0)?'art':'azal').concat('git'),
 bas:ex=>({m:ex.bas0||0,t:0}),bitti:s=>s.ok&&s.t>1.5,
 parmak(s,ex,m){if(s.mesgul||ex.coklu)return null;return s.m===ex.hedef?{x:300,y:250}:m>1||!s.el?{x:s.m<ex.hedef?196:64,y:250}:null},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='git'){if(!ex.coklu&&(!s.m||s.m>=ex.boy)){A.de('İşareti cetvelin üstünde bir yere getir.');return}s.mesgul=true;s.t=0;s.ok=!!ex.coklu||s.m===ex.hedef;A.ses('whoosh');return}s.el=1;s.m=cl(s.m+(k==='art'?5:-5),0,ex.boy);A.ses('tick')},
 ciz(s,ex){const o=300/ex.boy,n=ex.boy/5;return dunya(290,186,'atolye')+`<rect x="14" y="152" width="332" height="34" fill="#B98A4E" ${S3}/><rect x="30" y="118" width="300" height="32" rx="3" fill="#FFF3C4" ${S3}/>`+Array.from({length:n+1},(_,i)=>`<path d="M${(30+i*5*o).toFixed(1)} 118v${i%2?8:14}" stroke="${I}" stroke-width="2.500"/>`+(i%2||ex.boy>60&&i%4?'':yazi(cl(30+i*5*o,38,322),146,i*5,{s:13}))).join('')+
  `<g data-a="pa"></g>`+(ex.coklu?'':`<g data-a="is"><path d="M0 0V44" stroke="${GK.red}" stroke-width="5" stroke-dasharray="7 5"/><g transform="translate(0 -16) scale(.36) rotate(12)">${iaRes('grafit')}</g></g>`)+`<g data-a="ts"></g>`+(ex.coklu?'':etiket(180,24,`Gereken: ${ex.hedef} cm`,{s:14}))+
  (ex.coklu||ex.izle?'':tepsi(212,70)+tus('azal',64,248,76,48,'◀',{s:18,ad:'İşareti geri al'})+yazi(130,254,s.m,{s:22})+tus('art',196,248,76,48,'▶',{s:18,ad:'İşareti ilerlet'})+git(298,248,'Kestir',{w:92,h:50,kapali:s.mesgul}))},
 hareket(svg,s,dt,A,ex){if(s.mesgul)s.t+=dt;const o=300/ex.boy,p=(a,b,dx,c,t,y)=>`<g transform="translate(${dx.toFixed(1)} ${y||0})"><rect x="${(30+a*o).toFixed(1)}" y="76" width="${((b-a)*o).toFixed(1)}" height="36" rx="3" fill="${c}" ${S3}/><path d="M${(34+a*o).toFixed(1)} 86h${Math.max(0,(b-a)*o-8).toFixed(1)}" stroke="#fff" stroke-width="4" opacity=".4"/>${t?yazi(30+(a+b)/2*o,100,t,{s:14}):''}</g>`,g=q(svg,'pa');let h='',ts='';
  if(ex.coklu){const n=Math.floor(ex.boy/ex.coklu),k=Math.min(n,s.t/.7);for(let i=0;i<n;i++)h+=p(i*ex.coklu,(i+1)*ex.coklu,k>i+.9?(i-n/2)*4:0,k>i+.5?GK.ember:GK.steel,k>i+.5?ex.coklu+' cm':'');h+=p(n*ex.coklu,ex.boy,k>=n?6:0,GK.steel,k>=n&&ex.boy>n*ex.coklu?ex.boy-n*ex.coklu:'');if(k<n&&s.mesgul)ts=`<g transform="translate(${(30+(Math.floor(k)+1)*ex.coklu*o).toFixed(1)} ${(60+(k%1)*40).toFixed(1)}) scale(.5)">${iaRes('testere')}</g>`;if(s.mesgul&&Math.floor(k)>(s.k||0)){s.k=Math.floor(k);A.ses('thud')}}
  else{const y=s.t>.75;h=y?p(0,s.m,-5,s.ok?GK.ember:GK.gold,s.m+' cm')+p(s.m,ex.boy,14+Math.min(8,(s.t-.75)*30),GK.steel,'',s.ok?0:0):p(0,ex.boy,0,GK.steel,'');if(s.mesgul&&!y)ts=`<g transform="translate(${(30+s.m*o+Math.sin(s.t*30)*7).toFixed(1)} ${(58+s.t*46).toFixed(1)}) scale(.55)">${iaRes('testere')}</g>`;if(y&&!s.duy){s.duy=1;A.ses('thud')}T(q(svg,'is'),`translate(${(30+s.m*o).toFixed(1)} 74)`);
   if(s.mesgul&&!s.ok&&s.t>1.8){const k=s.m<ex.hedef;Object.assign(s,{mesgul:false,t:0,duy:0});A.yanlis(k?'Parça kısa kaldı. Kısa parça uzatılamaz, yeni profil lazım!':'Parça uzun oldu. Fazlasını kesmek gerekir.');A.yenile();return}}
  if(g)g.innerHTML=h;const e=q(svg,'ts');if(e)e.innerHTML=ts}};

/* ===== Köşe ===== {c0?:1 takılı cıvata, bent?:1 köşebent, n?:1|2 köşe}  yuvaya dokun cıvata tak, sonra it */
OYN.kose={yuk:ex=>ex.izle?222:290,kes:()=>214,ip:'Deliklere cıvata tak, sonra çubuğu it.',N:ex=>ex.n||1,
 coz(ex){const o=[];for(let j=0;j<this.N(ex);j++)for(let i=0;i<2;i++)if(i>=(ex.c0||0))o.push('d'+j+i);return o.concat('it')},
 bas(ex){const c={};for(let j=0;j<this.N(ex);j++)for(let i=0;i<(ex.c0||0);i++)c['d'+j+i]=1;return{c,t:0,a:0}},bitti:s=>s.ok&&s.t>1.1,
 X(ex,j){return this.N(ex)>1?64+j*172:120},D:[[-14,14],[14,-14]],
 parmak(s,ex,m){if(s.mesgul)return null;const k=this.coz(ex).find(k=>k!=='it'&&!s.c[k]);if(!k)return{x:180,y:250};if(m<1&&Object.keys(s.c).length>(ex.c0||0))return null;const x=this.X(ex,+k[1]),d=this.D[+k[2]];return{x:x+d[0],y:156+d[1]}},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='it'){s.mesgul=true;s.t=0;s.say=Array.from({length:this.N(ex)},(_,j)=>[0,1].filter(i=>s.c['d'+j+i]).length);s.ok=s.say.every(v=>v>1);A.ses('whoosh');return}if(!s.c[k]){s.c[k]=1;A.ses('on')}},
 ciz(s,ex){const n=this.N(ex);return dunya(290,196,'atolye')+Array.from({length:n},(_,j)=>{const x=this.X(ex,j);return `<rect x="${x-26}" y="130" width="${n>1?150:206}" height="52" rx="5" fill="${GK.steel}" ${S3}/><g data-a="c${j}"><rect x="${x-26}" y="40" width="52" height="142" rx="5" fill="${GK.gold}" ${S3}/>${ex.bent?`<g transform="translate(${x+14} 134) scale(1.1)" opacity=".95">${iaRes('kosebent')}</g>`:''}</g>`+this.D.map((d,i)=>{const k='d'+j+i,X=x+d[0],Y=156+d[1];return `<g data-k="${k}" aria-label="Cıvata deliği"><circle cx="${X}" cy="${Y}" r="17" fill="transparent"/>${s.c[k]?`<path d="M${X-9} ${Y}l4.500 -8h9l4.500 8 -4.500 8h-9Z" fill="#8E9296" ${S3}/><circle cx="${X}" cy="${Y}" r="2.500" fill="${I}"/>`:`<circle cx="${X}" cy="${Y}" r="7" fill="${I}"/>`}</g>`}).join('')}).join('')+
  (ex.izle?'':tepsi(212,70)+git(180,248,'İt bakalım',{w:160,h:50,kapali:s.mesgul}).replace('data-k="git"','data-k="it"'))+`<g data-a="el">${Anka(0,0,58,'happy')}</g>`},
 hareket(svg,s,dt,A,ex){if(s.mesgul)s.t+=dt;const n=this.N(ex);for(let j=0;j<n;j++){const x=this.X(ex,j),g=q(svg,'c'+j),v=s.say?s.say[j]:2,d=this.D[0];let a=0;if(s.mesgul){a=v>1?Math.sin(s.t*40)*2*Math.exp(-s.t*6):v===1?Math.min(74,s.t*s.t*190):0;const y=v?0:Math.min(60,s.t*s.t*160);T(g,v?`rotate(${a.toFixed(1)} ${x+d[0]} ${156+d[1]})`:`translate(${(s.t*60).toFixed(1)} ${y.toFixed(1)}) rotate(${(s.t*50).toFixed(0)} ${x} 150)`)}else T(g,'')}
  T(q(svg,'el'),`translate(${(this.X(ex,0)-(n>1?34:58)+Math.min(14,s.t*70)).toFixed(1)} 108)`);if(s.mesgul&&!s.duy&&s.t>.3){s.duy=1;A.ses(s.ok?'on':'thud')}
  if(s.mesgul&&!s.ok&&s.t>1.5){const v=Math.min(...s.say);Object.assign(s,{mesgul:false,t:0,duy:0,say:null});A.yanlis(v?'Tek cıvata menteşe gibi oldu, çubuk döndü.':'Cıvatasız çubuk hemen düştü.');A.yenile()}}};

/* ===== Denge robotu ===== yerler 1..7, tekerler 3 ve 5. {sabit:[['Kol',6,3]], parca:[['Pil',6,4]], } ağırlık merkezi 3 ile 5 arasında kalmalı. tuş p0+ / p0-  ve 'git' */
const DX=i=>36+i*36;
OYN.denger={yuk:ex=>ex.izle?230:300,kes:()=>222,ip:'Ağır parçayı kaydır, sonra robotu bırak.',
 mer(s,ex){let m=0,t=0;ex.sabit.forEach(([,x,w])=>{m+=w;t+=x*w});ex.parca.forEach(([,,w],i)=>{m+=w;t+=s.p[i]*w});return t/m},
 coz(ex){const n=ex.parca.length;let en=null;const dene=(i,p)=>{if(i===n){const c=this.mer({p},ex),u=new Set(p.concat(ex.sabit.map(x=>x[1])));if(Math.abs(c-4)<=.6&&u.size===n+ex.sabit.length){const f=p.reduce((a,v,j)=>a+Math.abs(v-ex.parca[j][1]),0);if(!en||f<en.f)en={f,p}}return}for(let v=1;v<8;v++)dene(i+1,p.concat(v))};dene(0,[]);return en?en.p.flatMap((v,j)=>Array(Math.abs(v-ex.parca[j][1])).fill((v>ex.parca[j][1]?'r':'l')+j)).concat('git'):['git']},
 bas:ex=>({p:ex.parca.map(x=>x[1]),g:ex.parca.map(x=>x[1]),t:0,e:0}),bitti:s=>s.ok&&s.t>1.2,
 parmak(s,ex,m){if(s.mesgul||ex.izle)return null;const h=this.coz(ex),j=s.p.findIndex((v,j)=>{const n=h.filter(k=>k[1]===String(j)&&k!=='git').length;return h.length&&v!==ex.parca[j][1]+(h.includes('r'+j)?n:-n)});return j<0?{x:304,y:262}:m>1||!s.el?{x:(ex.parca.length>1?46+j*122:64)+(h.includes('r'+j)?(ex.parca.length>1?56:110):0),y:270}:null},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='git'){s.mesgul=true;s.t=0;const c=this.mer(s,ex);s.yan=c>4.6?1:c<3.4?-1:0;s.ok=!s.yan;A.ses('whoosh');return}s.el=1;const j=+k[1];s.p[j]=cl(s.p[j]+(k[0]==='r'?1:-1),1,7);A.ses('tick')},
 ciz(s,ex){const n=ex.parca.length;return dunya(300,204,'saha')+`<g data-a="rb"><rect x="54" y="146" width="252" height="18" rx="6" fill="${GK.steelD}" ${S3}/>${[3,5].map(i=>`<circle cx="${DX(i)}" cy="184" r="20" fill="#3A392F" ${S3}/><circle cx="${DX(i)}" cy="184" r="8" fill="${GK.steel}"/>`).join('')}
   ${ex.sabit.map(([ad,x,w])=>`<g>${ad==='Kol'?`<path d="M${DX(x)-20} 142L${DX(x)} 96L${DX(x)+44} 74" fill="none" stroke="${I}" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/><path d="M${DX(x)-20} 142L${DX(x)} 96L${DX(x)+44} 74" fill="none" stroke="${GK.ember}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>`:`<rect x="${DX(x)-20}" y="116" width="40" height="30" rx="4" fill="${GK.green}" ${S3}/>`}${yazi(DX(x)-(ad==='Kol'?22:0),ad==='Kol'?84:136,ad,{s:13,c:ad==='Kol'?I:'#fff'})}</g>`).join('')}
   ${ex.parca.map(([ad],j)=>`<g data-a="p${j}"><rect x="-26" y="${j?-74:-38}" width="52" height="36" rx="5" fill="${j?GK.blue:GK.gold}" ${S3}/>${yazi(0,j?-51:-15,ad,{s:13,c:j?'#fff':I})}</g>`).join('')}
   <g data-a="am"><circle r="11" fill="#FFF8EC" ${S3}/><path d="M0 -11A11 11 0 0 1 11 0H0ZM0 11A11 11 0 0 1 -11 0H0Z" fill="${I}"/></g></g><path d="M${DX(3)-20} 215H${DX(5)+20}" stroke="${GK.green}" stroke-width="8" stroke-linecap="round"/>`+
  (ex.izle?'':tepsi(228,66)+ex.parca.map(([ad],j)=>n>1?tus('l'+j,46+j*122,262,50,46,'◀',{s:16,ad:ad+' sola'})+tus('r'+j,102+j*122,262,50,46,'▶',{s:16,ad:ad+' sağa'}):tus('l0',64,262,84,46,'◀',{s:18,ad:ad+' sola'})+tus('r0',174,262,84,46,'▶',{s:18,ad:ad+' sağa'})).join('')+git(304,262,'Bırak',{w:80,h:48,s:15,kapali:s.mesgul}))},
 hareket(svg,s,dt,A,ex){s.p.forEach((v,j)=>{s.g[j]+=(v-s.g[j])*Math.min(1,dt*12);T(q(svg,'p'+j),`translate(${DX(s.g[j]).toFixed(1)} 146)`)});const c=this.mer({p:s.g},ex);T(q(svg,'am'),`translate(${DX(c).toFixed(1)} 155)`);
  if(s.mesgul){s.t+=dt;if(s.yan){s.v=(s.v||0)+dt*150;if(s.e<34){s.e=Math.min(34,s.e+s.v*dt);if(s.e>=34){A.ses('thud')}}else if(s.t>1.9){const y=s.yan;Object.assign(s,{mesgul:false,t:0,e:0,v:0,yan:0});T(q(svg,'rb'),'');A.yanlis(`Ağırlık merkezi tekerlerin dışında kaldı, robot ${y>0?'öne':'arkaya'} devrildi.`);A.yenile();return}T(q(svg,'rb'),`rotate(${(s.yan*s.e).toFixed(1)} ${DX(s.yan>0?5:3)} 204)`)}else T(q(svg,'rb'),`rotate(${(Math.sin(s.t*14)*2.4*Math.exp(-s.t*3)).toFixed(2)} 180 204)`)}}};

/* ================= DERSLER ================= */
const EH=[['evet','Evet'],['hayir','Hayır']];
dersYaz('mks1',{v:2,title:'Atölyeye hoş geldin',is:'Atölyeye girmeden önce kuralları öğren!',ogren:[['gozlukk','Gözlük tak'],['yetiskin','Büyükle çalış'],['toka','Saçını topla']],ex:[
 {t:'oyna',q:'Anka\'ya gözlük tak, sonra kesimi izle.',guvenlik:true,sahne:'gozluk',tip:'Sıçrayan parçalar göze gelmemeli.',neden:'Parçalar gözlükten sekti, gözler güvende.'},
 {t:'kelime',ad:'Koruyucu gözlük',p:'Sıçrayan metal ve talaş parçalarından gözünü korur.',res:'gozlukk'},
 {t:'oyna',q:'Atölyeye güvenle girmek için doğru olanları seç.',guvenlik:true,sahne:'topla',liste:[['gozlukk','Gözlük',1],['atki','Atkı',0,'Sarkan atkıyı makine çekebilir.'],['ayakkabi','Kapalı ayakkabı',1],['terlik','Terlik',0,'Terlik düşen parçadan korumaz.'],['toka','Toplu saç',1],['yetiskin','Yanında büyük',1]],tip:'Sarkan giysi olmasın. Kapalı ayakkabı giy, bir yetişkinle çalış.',neden:'Artık atölyeye hazırsın.'},
 {t:'sor',q:'Tahtaya delik açmak için hangi alet kullanılır?',opts:[['testere','Testere'],['matkap','Matkap'],['metre','Metre']],a:1,neden:'Matkap deler, testere keser, metre ölçer.',tip:'Ucu dönerek içeri giren aleti ara.'},
 {t:'sor',q:'Matkabı kullanmak istiyorsun. Ne yaparsın?',guvenlik:true,opts:[['yetiskin','Bir yetişkinle kullanırım'],['parmak','Kendim denerim']],a:0,neden:'Dönen aletleri yalnızca yetişkin gözetiminde kullan.',tip:'Atölyenin ilk kuralı neydi?'},
 {t:'oyna',boss:true,q:'Atölyede dört tehlike var. Hepsini bul!',guvenlik:true,sahne:'tehlike',tehlike:['atki','canta','kablo','yag'],guvenli:['gozlukk','anahtar_','kitap'],tip:'Yere ve dönen makinenin yanına bak.',neden:'Dördünü de buldun, atölye artık güvenli!'}]});

dersYaz('mks2',{v:2,title:'Ölç, çiz, kes',is:'Bir kez kesmeden önce iki kez ölç!',ogren:[['metre','Ölç'],['grafit','İşaretle'],['testere','Büyüğün kessin']],ex:[
 {t:'oyna',q:'30 cm\'yi işaretle, yetişkin kessin.',sahne:'kes',boy:50,hedef:30,tip:'Cetvelde 30 yazan çizgide dur.',neden:'Tam 30 cm! Önce ölçtün, sonra kestirdin.'},
 {t:'sor',q:'30 cm gereken çubuğu 25 cm kestik. Uzatabilir miyiz?',res:'celik',opts:EH,sabit:1,a:1,neden:'Kısa parça uzamaz. Yeni bir profil gerekir.',tip:'Kesilen makarnayı eski boyuna getirebilir misin?'},
 {t:'kelime',ad:'İki kez ölç, bir kez kes',p:'Uzun parça kısaltılır, kısa parça uzatılamaz.',res:['metre','testere']},
 {t:'sor',q:'100 cm profilden 45 cm\'lik kaç parça çıkar?',sahne:'kes',boy:100,coklu:45,hedef:45,opts:['1 parça','2 parça','3 parça'],sabit:1,a:1,oynat:['git'],sure:2300,neden:'45 + 45 = 90. Kalan 10 cm yetmez.',tip:'45\'leri yan yana koy, 100\'ü geçme.'},
 {t:'sor',q:'Kesme sırası geldi. Testereyi kim kullanır?',guvenlik:true,opts:[['yetiskin','Yetişkin'],['parmak','Ben, tek başıma']],a:0,neden:'Sen ölçüp çiz. Kesmeyi yetişkin yapsın.',tip:'Kesici alet kimin işi?'},
 {t:'oyna',boss:true,q:'Çizimde 45 cm yazıyor. Uzun profili işaretle, kestir.',sahne:'kes',boy:80,hedef:45,bas0:20,tip:'40 ile 50\'nin tam ortası.',neden:'Milim şaşmadın, usta!',sv:[{hedef:40,q:'Çizimde 40 cm yazıyor. Uzun profili işaretle, kestir.',tip:'Cetvelde 40 yazan çizgi.'},{hedef:45},{hedef:65,q:'Çizimde 65 cm yazıyor. Uzun profili işaretle, kestir.',tip:'60 ile 70\'in tam ortası.'}]}]});

dersYaz('mks3',{v:2,title:'Sağlam bağla',is:'Köşeler oynamasın diye ne yapmalı?',ogren:[['civata','İki cıvata'],['kosebent','Köşebent'],['capraz','Çapraz çubuk']],ex:[
 {t:'oyna',q:'Çubuğu cıvatayla bağla, sonra it. Kaç cıvata yeter?',sahne:'kose',tip:'Tek cıvatada çubuk dönüyorsa bir tane daha tak.',neden:'İki cıvata çubuğu kımıldatmadı.'},
 {t:'sor',q:'Köşede yalnız bir cıvata var. İtince ne olur?',sahne:'kose',c0:1,opts:['Çubuk döner','Çubuk sağlam durur'],a:0,oynat:['it'],sure:1300,neden:'Tek cıvata menteşe gibi çalışır.',tip:'Kapı menteşesini düşün.'},
 {t:'kelime',ad:'Köşebent',p:'İki çubuğu köşeden tutan L biçimli parçadır.',res:'kosebent'},
 {t:'oyna',q:'Somunu sık, köşe gevşemesin.',sahne:'somun',is:'sik',tip:'Sıkmak için sağa çevir.',neden:'Somun sıkıldı, köşe hazır.'},
 {t:'sor',q:'Dört cıvatayı da taktın. Nasıl sıkarsın?',opts:['Çapraz sırayla, azar azar','Birini sonuna kadar, sonra ötekini'],a:0,res:'sasi',neden:'Çapraz sıkınca parça her yandan eşit oturur.',tip:'Bir köşe erken sıkılırsa karşı köşe havada kalır.'},
 {t:'oyna',boss:true,q:'İki köşeyi de sağlam bağla, sonra it.',sahne:'kose',n:2,tip:'Her köşeye iki cıvata.',neden:'Dört cıvata, iki sağlam köşe!'}]});

dersYaz('mks4',{v:2,title:'Devrilmeyen robot',is:'Ağır parçaları nereye koymalı?',ogren:[['egik:duz','Ağırlık merkezi'],['pil','Pil dengeler'],['sasi','Alçak dur']],ex:[
 {t:'oyna',q:'Kol önde ve ağır. Pili kaydır, robot devrilmesin.',sahne:'denger',sabit:[['Kol',6,3]],parca:[['Pil',6,3]],tip:'Pil kolun öbür yanına geçsin.',neden:'Pil arkada, kol önde: denge kuruldu.'},
 {t:'kelime',ad:'Ağırlık merkezi',p:'Ağırlığın etkidiği noktadır. Yere izdüşümü tabanda kalınca robot dengededir.',sahne:'denger',sabit:[['Kol',6,3]],parca:[['Pil',2,3]],oynat:['git'],sure:1300},
 {t:'sor',q:'Pili de öndeki kolun yanına koyduk. Robot devrilir mi?',sahne:'denger',sabit:[['Kol',7,3]],parca:[['Pil',6,3]],opts:['Öne devrilir','Dengede durur'],a:0,oynat:['git'],sure:1500,neden:'Siyah beyaz nokta tekerlerin önüne geçti.',tip:'Siyah beyaz nokta yeşil çizginin üstünde mi?'},
 {t:'sor',q:'Ağır pil arkada, hafif kol önde. Robot devrilir mi?',sahne:'denger',sabit:[['Kol',6,1]],parca:[['Pil',1,5]],opts:['Dengede durur','Arkaya devrilir'],a:1,oynat:['git'],sure:1500,neden:'Bu kez arka taraf ağır bastı.',tip:'Nokta hangi yana kaymış?'},
 {t:'sor',q:'İki robot aynı. Hangisi yokuşta daha zor devrilir?',opts:[['durus:genis','Alçak ve geniş'],['durus:dar','Yüksek ve dar']],a:0,neden:'Ağırlık merkezi alçaktaysa robot daha sağlam durur.',tip:'Ağır parçalar yere yakın olunca ne olur?'},
 {t:'oyna',boss:true,q:'İki ağır parça var. Robotu dengele!',sahne:'denger',sabit:[['Kol',7,4]],parca:[['Pil',5,4],['Motor',6,3]],tip:'Nokta yeşil çizginin ortasına gelene kadar kaydır.',neden:'Nokta tam tekerlerin arasında. Robot ayakta!'}]});

dersYaz('mksg',{v:2,title:'Görev: Çark\'ın yeni şasisi',gorev:{h:'Çark\'ın şasisi',p:'Çark\'ın şasisi eskidi, köşeleri oynuyor. Ona yepyeni bir iskelet yap.',son:'Çark yeni şasisiyle yola çıktı!'},ogren:[['metre','Ölçtün'],['civata','Bağladın'],['pil','Dengeledin']],ex:[
 {t:'oyna',q:'35 cm\'yi işaretle, çubuğu kestir.',sahne:'kes',boy:60,hedef:35,bas0:10,tip:'30 ile 40\'ın tam ortası.',neden:'İlk çubuk hazır.'},
 {t:'sor',q:'Dört köşe var, her köşeye 2 cıvata. Kaç cıvata alırsın?',res:'sasi',opts:['6','8','12'],sabit:1,a:1,neden:'2 + 2 + 2 + 2 = 8 cıvata.',tip:'Her köşe için iki say.'},
 {t:'oyna',q:'Köşeleri bağla, it ve dene.',sahne:'kose',n:2,c0:1,tip:'Tek cıvatalı köşe döner.',neden:'Köşeler artık oynamıyor.'},
 {t:'sor',q:'Yetişkin parçayı zımparalıyor. Sen ne takarsın?',guvenlik:true,opts:[['gozlukk','Koruyucu gözlük'],['atki','Atkı']],a:0,neden:'Toz ve talaş göze sıçrar, gözlük korur.',tip:'Sıçrayan şeyden neyi korursun?'},
 {t:'oyna',boss:true,q:'Pili ve motoru yerleştir, Çark devrilmesin.',sahne:'denger',sabit:[['Kol',6,4]],parca:[['Pil',6,3],['Motor',5,4]],tip:'Ağır parçalar kolun öbür yanına.',neden:'Çark dengede, görev tamam!'}]});

kupaYaz('mk7',[
 {t:'sor',q:'Metal kesilirken gözlerini neyle korursun?',guvenlik:true,opts:[['gozlukk','Koruyucu gözlük'],['atki','Atkı']],a:0,neden:'Parçalar sıçrar.'},
 {t:'oyna',q:'İki tehlikeyi bul.',sahne:'tehlike',tehlike:['canta','atki'],guvenli:['gozlukk','anahtar_','kitap'],tip:'Yola ve makineye bak.',neden:'İkisi de tehlikeliydi.'},
 {t:'sor',q:'90 cm profilden 40 cm\'lik kaç parça çıkar?',sahne:'kes',boy:90,coklu:40,hedef:40,opts:['2 parça','3 parça','4 parça'],sabit:1,a:0,oynat:['git'],sure:2300,neden:'40 + 40 = 80. Kalan 10 yetmez.'},
 {t:'sor',q:'Tek cıvatalı köşeyi ittik. Ne olur?',sahne:'kose',c0:1,opts:['Sağlam durur','Çubuk döner'],a:1,oynat:['it'],sure:1300,neden:'Tek cıvata menteşe olur.'},
 {t:'sor',q:'Kol da pil de önde. Robot ne yapar?',sahne:'denger',sabit:[['Kol',7,3]],parca:[['Pil',6,4]],opts:['Dengede durur','Öne devrilir'],a:1,oynat:['git'],sure:1500,neden:'Ağırlık merkezi öne kaydı.'},
 {t:'oyna',boss:true,q:'Pili kaydır, robotu dengele.',sahne:'denger',sabit:[['Kol',7,3]],parca:[['Pil',5,4]],tip:'Pili kolun karşı tarafına kaydır.',neden:'Dengede!'}]);

CIZGI.ekle({
mks1:['atolye',['Burası çok heyecanlı!','virr','wow','s',['matkap 190 .85 tit','testere 300 .95 sal']],['Önce kurallar!','oldu','cheer','s',['gozlukk 200 .95 zip','yetiskin 304 .9']]],
mks2:['atolye',['Eyvah, kısa kesmişim!','tuh','sad','s',['tahta 190 .8','testere 304 .9 tit']],['Bu kez önce ölçelim!','tik','cheer','s',['metre 196 1 zip','grafit 304 .8 sal']]],
mks3:['atolye',['Köşe oynuyor!','gum','wow','s',['kare 256 1.2 tit']],['Sıkı sıkı bağlayalım!','tik','cheer','s',['civata 180 .8 zip','kosebent 254 .9 zip','anahtar_ 326 .85 sal']]],
mks4:['saha',['Robot yine devrildi!','gum','wow','s',['durus:dar 250 1.2 tit 112 70']],['Ağırlığı yerleştirelim!','oldu','think','s',['pil 190 .85 zip','durus:genis 298 1 - 122']]],
mksg:['atolye',['Şasim takır takır!','patir','sad','s',['cark 200 .95 tit','sasi 304 .85 tit']],['Yenisini yapalım!','virr','cheer','s',['metre 176 .7 zip','civata 246 .7 zip','sasi 316 .85 zip']],'Çark\'a sağlam bir şasi yap!']});
/* İçerik revizyonu: eski yayın bu düzeltilmiş derslere geri yazılmasın. */
{const idler=new Set(['mks4']);U.forEach(u=>u.lessons.forEach(l=>{if(idler.has(l.id))l.rev=DERS_REV+2}))}
})();
