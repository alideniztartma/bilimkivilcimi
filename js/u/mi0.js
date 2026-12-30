/* #BilimKıvılcımı · Mekanik İlk Adım (mi0): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Sahneler: itcek (it ya da çek), yuvar (hangisi yuvarlanır), tahta (tahterevalli), disliler (dişli sırası) */
'use strict';
(function(){
const {I,S2,S3,cl,q,T,Anka,golge,dunya,tepsi,tus,yonOk}=OC;
/* Dönme yönü okları */
RES.donsag=()=>yonOk(0,4,1,30,GK.ember);RES.donsol=()=>yonOk(0,4,-1,30,GK.blue);

RES.evet=()=>`<circle r="38" fill="${GK.green}" ${S3}/><path d="M-19 1l13 14 25 -29" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`;
RES.hayir=()=>`<circle r="38" fill="${GK.red}" ${S3}/><path d="M-15 -15l30 30M15 -15l-30 30" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/>`;
/* Tahterevalli nasıl durur: egik:sol · egik:duz · egik:sag (inen yan) */
RES.egik=v=>`<path d="M0 6L-16 38H16Z" fill="${GK.rust}" ${S3}/><g transform="rotate(${v==='sol'?-19:v==='sag'?19:0} 0 4)"><rect x="-44" y="-2" width="88" height="11" rx="5" fill="${GK.gold}" ${S3}/><circle cx="-32" cy="-14" r="11" fill="${GK.blue}" ${S3}/><circle cx="32" cy="-14" r="11" fill="${GK.red}" ${S3}/></g>`;

/* ===== İt ya da çek =====
   {ne:'kutu',hedef:'uzak'|'yakin',sec?:1 (iki düğme), liste?:[[ne,hedef],...], iki?:1 (iki yer de görünür, tahmin için)} */
const YER={uzak:306,yakin:134},BAS=216;
OYN.itcek={yuk:ex=>ex.sec?322:250,kes:()=>250,ip:'İt ya da çek.',
 L:ex=>ex.liste||[[ex.ne,ex.hedef]],
 coz(ex){return this.L(ex).map(x=>!ex.sec?'o':x[1]==='uzak'?'it':'cek')},
 bas:()=>({n:0,x:BAS,ax:56,f:null,t:0,y:0,son:0}),
 parmak(s,ex,m){if(s.f||s.n>=this.L(ex).length)return null;const h=this.L(ex)[s.n][1];if(ex.sec)return m>=2?{x:h==='uzak'?96:264,y:286}:null;return h==='uzak'?{x:s.x-6,y:176,x2:s.x+74,y2:176}:{x:s.x+6,y:176,x2:s.x-70,y2:176}},
 bitti(s,ex){return s.n>=this.L(ex).length&&s.son>.7},
 dokun(s,k,A,ex){if(s.f||s.n>=this.L(ex).length)return;if(k==='o')k=this.L(ex)[s.n][1]==='uzak'?'it':'cek';s.f=k;s.t=0;s.mesgul=true;A.ses(k==='it'?'pick':'whoosh')},
 cek(s,k,dx){if(!s.f)s.dx=cl(dx*.35,-26,26)},
 birak(s,k,A,ex){const d=s.dx||0;s.dx=0;if(Math.abs(d)>9)this.dokun(s,d>0?'it':'cek',A,ex)},iptal(s){s.dx=0},
 ciz(s,ex){const L=this.L(ex),e=L[Math.min(s.n,L.length-1)],hal=(x,on)=>`<ellipse cx="${x}" cy="206" rx="40" ry="11" fill="${on?GK.yellow:'#CFE0B0'}" ${S2}/><ellipse cx="${x}" cy="206" rx="27" ry="6.500" fill="none" stroke="${on?'#fff':'#9DB875'}" stroke-width="3"/>`+(on&&!ex.iki&&s.n<L.length?`<g class="ia-nab"><path d="M${x} 118v-26M${x-13} 104l13 15 13 -15" transform="translate(0 14)" fill="none" stroke="${GK.ember}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>`:'');
  return dunya(ex.sec?322:250,198,'bahce')+hal(YER.uzak,ex.iki||e[1]==='uzak')+hal(YER.yakin,ex.iki||e[1]==='yakin')+
  (L.length>1?L.map((x,i)=>`<circle cx="${24+i*22}" cy="24" r="8" fill="${i<s.n?GK.green:'#FFF8EC'}" ${S2}/>`).join(''):'')+
  `<path data-a="ip" d="" fill="none" stroke="${GK.rust}" stroke-width="5" stroke-linecap="round"/>${golge(0,0,1,0)}<g data-a="ank">${Anka(0,0,78,s.son?'cheer':s.f?'wow':'happy')}</g>`+
  `<g data-k="o" ${ex.sec?'':'data-c'} aria-label="Oyuncak"><rect x="${BAS-44}" y="120" width="88" height="88" fill="transparent"/><g data-a="obj">${iaRes(e[0])}</g></g>`+
  (ex.sec?`<rect y="242" width="360" height="80" fill="#EFE3C8"/><path d="M0 242H360" stroke="${I}" stroke-width="3"/>`+tus('it',96,284,152,56,'İt',{c:GK.ember,s:20,ic:''})+tus('cek',264,284,152,56,'Çek',{c:GK.blue,s:20}):'')},
 hareket(svg,s,dt,A,ex){const L=this.L(ex),e=L[Math.min(s.n,L.length-1)];s.t+=dt;if(s.n>=L.length)s.son+=dt;s.y=Math.max(0,s.y-dt*420);
  if(s.f==='it'){if(s.t<.32)s.ax+=(s.x-58-s.ax)*Math.min(1,dt*14);else{if(!s.v){s.v=1;A.ses('thud')}s.x+=(YER.uzak-s.x)*Math.min(1,dt*5);s.ax=Math.min(s.x-54,YER.uzak-70)}}
  else if(s.f==='cek'){if(s.t>.25)s.x+=(YER.yakin-s.x)*Math.min(1,dt*4.5)}
  else if(!s.f&&s.n<L.length)s.ax+=(56-s.ax)*Math.min(1,dt*8);
  if(s.f&&s.t>1.25&&!s.d){const ok=(s.f==='it')===(e[1]==='uzak');if(ex.iki){s.d=1}else if(ok){s.d=1;A.ses('coin');s.n++;s.son=0;if(s.n<L.length)s.bek=.55}else{s.d=2;A.yanlis('');s.bek=.5}}
  if(s.bek!=null&&(s.bek-=dt)<=0){const y=s.d===1;s.bek=null;s.f=null;s.mesgul=false;s.d=0;s.v=0;s.t=0;s.x=BAS;s.y=y?190:0;A.yenile();return}
  T(q(svg,'obj'),`translate(${(s.x+(s.dx||0)).toFixed(1)} ${(172-s.y).toFixed(1)}) scale(.72)${s.f==='it'&&s.v&&['top','karpuz','portakal'].includes(e[0])?` rotate(${((s.x-BAS)*1.9).toFixed(0)})`:''}`);
  const kos=s.f==='it'&&s.t<.9?Math.abs(Math.sin(s.t*22))*5:0;T(q(svg,'ank'),`translate(${s.ax.toFixed(1)} ${(202-kos).toFixed(1)}) rotate(${s.f==='cek'&&s.t<1?-9:s.f==='it'&&s.v&&s.t<1.1?9:0})`);
  const ip=q(svg,'ip');if(ip)ip.setAttribute('d',s.f==='cek'?`M${s.ax+22} 176Q${((s.ax+s.x)/2).toFixed(1)} ${s.t<.25?196:178} ${(s.x-26).toFixed(1)} 180`:'')}};

/* ===== Hangisi yuvarlanır? Üst üste iki hafif yokuş. {ust:'top',alt:'kutu'} Yuvarlak olan iner, köşeli olan yerinde kalır. ===== */
const YUV={top:1,portakal:1,karpuz:1,teker:1,elma:1,nar:1,para:1};
const RY=[96,226],AD={a:'ust',b:'alt'};
OYN.yuvar={H:262,ip:'İkisine de dokun. Hangisi gitti?',coz:()=>['a','b'],yuvarlak:r=>!!YUV[r],
 bas:()=>({o:{},p:{a:0,b:0},t:{a:0,b:0}}),parmak:s=>!s.o.a?{x:56,y:62}:!s.o.b?{x:56,y:192}:null,
 bitti:(s,ex)=>['a','b'].every(k=>s.o[k]&&s.t[k]>(YUV[ex[AD[k]]]?1.900:1)),
 dokun(s,k,A,ex){if(s.o[k])return;s.o[k]=1;A.ses(YUV[ex[AD[k]]]?'whoosh':'thud')},
 ciz(s,ex){return `<rect width="360" height="262" fill="#D6E9EA"/><circle cx="322" cy="34" r="20" fill="#FBE3A0"/>`+['a','b'].map((k,i)=>{const y=RY[i];return `<rect x="0" y="${y+20}" width="360" height="${i?40:12}" fill="${i?'#93AC6C':'#B7CB95'}"/><path d="M0 ${y+20}H360" stroke="${I}" stroke-width="3"/><path d="M14 ${y-34}H88L286 ${y+20}H14Z" fill="#D9B27C" ${S3}/><path d="M14 ${y-22}H84" stroke="#fff" stroke-width="3" opacity=".35"/><g data-a="z${k}" transform="translate(328 ${y-8})"><g transform="scale(.5)">${iaRes(s.p[k]>=1?'zil:on':'zil')}</g></g><g data-k="${k}" aria-label="${i?'Alttaki':'Üstteki'}"><circle cx="56" cy="${y-62}" r="40" fill="transparent"/><g data-a="${k}">${iaRes(ex[AD[k]])}</g></g>`}).join('')},
 hareket(svg,s,dt,A,ex){['a','b'].forEach((k,i)=>{const y=RY[i],r=!!YUV[ex[AD[k]]];if(s.o[k])s.t[k]+=dt;let x=56,yy=y-62,rot=0,p=s.p[k];
  if(s.o[k]&&r&&p<1){p=s.p[k]=Math.min(1,p+dt*(.28+p*1.1));if(p>=1){A.ses('bell');A.yenile();return}}
  if(r){x=56+p*238;const yol=x<=88?0:Math.min(1,(x-88)/198);yy=y-62+yol*54;rot=p*560}else if(s.o[k]&&s.t[k]<.7){x+=Math.sin(s.t[k]*40)*3*(1-s.t[k]/.7)}
  T(q(svg,k),`translate(${x.toFixed(1)} ${yy.toFixed(1)}) scale(.6) rotate(${rot.toFixed(0)})`)})}};

/* ===== Tahterevalli ===== {sol:['fil'],sag:['kedi'],tepsi?:['fare','fil'],hedef?:'kaldir'|'denge'}  tuş 'birak': destek çekilir (tahmin için) */
const KG={tuy:.1,yildiz:.5,elma:1,portakal:1,kup:1,fare:1,kitap:2,top:1,kedi:4,canta:4,karpuz:4,robot:9,yetiskin:12,tas:9,fil:30};
const BOY={fil:1,yetiskin:.8,tas:.72,robot:.72,karpuz:.68,kedi:.68,canta:.66};
const agir=a=>a.reduce((t,r)=>t+(KG[r]||1),0);
OYN.tahta={yuk:ex=>ex.tepsi?300:214,kes:()=>214,ip:'Ağır olan aşağı iner.',
 coz(ex){const i=ex.tepsi.findIndex(r=>ex.hedef==='denge'?agir(ex.sag.concat(r))===agir(ex.sol):agir(ex.sag.concat(r))>agir(ex.sol));return ['t'+i]},
 bas:ex=>({ek:null,a:ex.tepsi?null:0,v:0,t:0,b:!!ex.tepsi}),
 parmak(s,ex,m){if(!ex.tepsi||s.ek!=null)return null;const n=ex.tepsi.length,k=m>=2?+OYN.tahta.coz(ex)[0].slice(1):0;return m>=2||!s.den?{x:180+(k-(n-1)/2)*104,y:252,x2:284,y2:100}:null},
 bitti(s,ex){return s.ok&&s.t>.95},
 dokun(s,k,A,ex){if(k==='birak'){s.b=true;A.ses('whoosh');return}if(s.ek!=null)return;s.ek=+k.slice(1);s.t=0;s.den=1;s.ok=OYN.tahta.coz(ex)[0]===k;A.ses('thud')},
 ciz(s,ex){const sag=ex.sag.concat(s.ek!=null?[ex.tepsi[s.ek]]:[]),y=(L,cx)=>L.map((r,i)=>{const z=BOY[r]||.56,n=L.length;return `<g transform="translate(${cx+(i-(n-1)/2)*(n>2?36:50)} ${124-z*42}) scale(${n>1?z*.86:z})">${iaRes(r)}</g>`}).join('');
  return dunya(ex.tepsi?300:214,184,'bahce')+`<path d="M180 128L152 184H208Z" fill="${GK.rust}" ${S3}/>`+(s.b?'':`<g fill="${GK.steel}" ${S2}><rect x="58" y="136" width="14" height="48"/><rect x="288" y="136" width="14" height="48"/></g>`)+
  `<g data-a="tah"><rect x="30" y="122" width="300" height="14" rx="7" fill="${GK.gold}" ${S3}/>${y(ex.sol,78)}${y(sag,282)}</g><circle cx="180" cy="129" r="7" fill="${GK.cream}" ${S3}/>`+
  (ex.tepsi?tepsi(206,88)+ex.tepsi.map((r,i)=>{const x=180+(i-(ex.tepsi.length-1)/2)*104;return s.ek===i?'':`<g data-k="t${i}" data-d aria-label="${r}"><circle cx="${x}" cy="250" r="46" fill="transparent"/><g transform="translate(${x} 250) scale(${Math.min(.72,(BOY[r]||.56)+.06)})">${iaRes(r)}</g></g>`}).join(''):'')},
 hareket(svg,s,dt,A,ex){s.t+=dt;const w=agir(ex.sag.concat(s.ek!=null?[ex.tepsi[s.ek]]:[]))-agir(ex.sol),h=!s.b?0:Math.abs(w)<.05?0:Math.sign(w)*(Math.abs(w)>1.5?13:9);if(s.a==null)s.a=h;
  s.v=(s.v+(h-s.a)*70*dt)*Math.pow(.02,dt);s.a=cl(s.a+s.v*dt,-14,14);T(q(svg,'tah'),`rotate(${s.a.toFixed(2)} 180 129)`);
  if(s.ek!=null&&!s.ok&&s.t>1.3){s.ek=null;A.yanlis('');A.yenile()}}};

/* ===== Dişli sırası ===== {n:2..4,bos?:yeri boş dişli,yon?:1|-1}  Çocuk turuncu dişliyi çevirir; boşluk varsa önce dişliyi takar. tuş 'don': kendi döner */
const DG=n=>{const r={2:58,3:46,4:36}[n],a=2*r-5;return{r,x:i=>180+(i-(n-1)/2)*a,y:108,N:{2:14,3:12,4:10}[n]}};
const DR=[GK.ember,GK.blue,GK.oliveL,GK.yellow];
OYN.disliler={yuk:ex=>ex.bos!=null&&!ex.izle?290:206,kes:()=>206,ip:'Turuncu dişliyi çevir.',
 coz:ex=>(ex.bos!=null?['tak']:[]).concat(Array(7).fill('g0')),
 bas:ex=>({a:0,h:0,p:0,tk:ex.bos==null}),
 parmak(s,ex){const G=DG(ex.n);if(!s.tk)return{x:180,y:246,x2:G.x(ex.bos),y2:G.y};return s.p>1?null:{x:G.x(0)-G.r*.5,y:G.y-G.r*.5,x2:G.x(0)+G.r*.6,y2:G.y-G.r*.35}},
 bitti:s=>s.p>=1&&Math.abs(s.h-s.a)<.05,
 cevir(s,k,d,A){s.h+=d;s.a+=d;if(s.tk)s.p=Math.min(1,s.p+Math.abs(d)/9);if((s.z=(s.z||0)+Math.abs(d))>.62){s.z=0;A.ses('tick')}},
 dokun(s,k,A,ex){if(k==='tak'){s.tk=true;A.ses('on');return}if(k==='don'){s.oto=2.2;A.ses('motor');return}s.h+=1.4;if(s.tk)s.p=Math.min(1,s.p+.16);A.ses('tick')},
 ciz(s,ex){const G=DG(ex.n);return `<rect width="360" height="290" fill="#F1E2BF"/><rect y="186" width="360" height="104" fill="#C99E6C"/><path d="M0 186H360" stroke="${I}" stroke-width="3"/>`+
  Array.from({length:ex.n},(_,i)=>`<path d="M${G.x(i)} ${G.y}V186" stroke="${I}" stroke-width="13"/><path d="M${G.x(i)} ${G.y}V186" stroke="${GK.rust}" stroke-width="7"/>`).join('')+
  Array.from({length:ex.n},(_,i)=>i===ex.bos&&!s.tk?`<circle cx="${G.x(i)}" cy="${G.y}" r="${G.r-4}" fill="#FFF8EC" fill-opacity=".5" stroke="${GK.ember}" stroke-width="4" stroke-dasharray="8 6"/>`:
   `<g ${i?'':`data-k="g0" data-r data-cx="${G.x(0)}" data-cy="${G.y}" aria-label="Turuncu dişli"`}><circle cx="${G.x(i)}" cy="${G.y}" r="${G.r}" fill="transparent"/><g data-a="g${i}">${gGear(0,0,G.r,G.N,DR[i])}${i===ex.n-1&&ex.n>1?[0,1,2,3].map(j=>`<g transform="rotate(${j*90})"><path d="M0 0Q12 -${G.r*.34} 0 -${G.r*.74}Q-12 -${G.r*.34} 0 0Z" fill="${j%2?GK.red:GK.cream}" ${S2}/></g>`).join('')+`<circle r="6" fill="${GK.gold}" ${S2}/>`:`<circle cx="0" cy="${-G.r*.55}" r="${G.r*.14}" fill="${GK.cream}" ${S2}/>`}</g></g>`).join('')+
  (ex.ok||ex.izle?`<g transform="translate(${G.x(0)} ${G.y-G.r-6}) scale(.62)">${yonOk(0,0,ex.yon||1,30,GK.ember)}</g>`:'')+
  (s.tk||ex.izle?'':tepsi(200,84)+`<g data-k="tak" data-d aria-label="Dişli"><circle cx="180" cy="243" r="44" fill="transparent"/><g transform="translate(180 243) scale(${Math.min(1,38/G.r)})">${gGear(0,0,G.r,G.N,DR[ex.bos])}</g></g>`)},
 hareket(svg,s,dt,A,ex){if(s.oto>0){s.oto-=dt;s.h+=(ex.yon||1)*dt*2.4}s.a+=(s.h-s.a)*Math.min(1,dt*7);const G=DG(ex.n),d=s.a*180/Math.PI,ya=180/G.N;for(let i=0;i<ex.n;i++){const don=ex.bos==null||s.tk||i<ex.bos;T(q(svg,'g'+i),`translate(${G.x(i)} ${G.y}) rotate(${(i%2?-(don?d:0)+ya:(don?d:0)).toFixed(1)})`)}}};

/* ================= DERSLER ================= */
const SS=[['donsag','Sağa'],['donsol','Sola']],EH=[['evet','Evet'],['hayir','Hayır']],EG=[['egik:sol','Sol iner'],['egik:duz','Düz durur'],['egik:sag','Sağ iner']];
dersYaz('mi1',{v:2,is:'Oyuncakları yerine götürelim!',ogren:[['itmek','İtmek'],['cekmek','Çekmek']],ex:[
 {t:'oyna',q:'Topu it!',sahne:'it'},
 {t:'oyna',q:'Kutuyu ileri it!',sahne:'itcek',ne:'kutu',hedef:'uzak'},
 {t:'oyna',q:'Arabayı çek!',sahne:'cek'},
 {t:'oyna',q:'Topu kendine çek!',sahne:'itcek',ne:'top',hedef:'yakin'},
 {t:'kelime',ad:'İtmek',p:'İtince uzağa gider.',sahne:'itcek',ne:'kutu',hedef:'uzak',oynat:['it']},
 {t:'kelime',ad:'Çekmek',p:'Çekince sana gelir.',sahne:'itcek',ne:'kutu',hedef:'yakin',oynat:['cek']},
 {t:'sor',q:'Anka itecek. Nereye gider?',sahne:'itcek',ne:'karpuz',hedef:'uzak',iki:1,yer:[[134,192,'Yakına'],[306,192,'Uzağa']],a:1,oynat:['it'],neden:'İtince uzağa gider.'},
 {t:'sor',q:'Anka çekecek. Nereye gelir?',sahne:'itcek',ne:'canta',hedef:'yakin',iki:1,yer:[[134,192,'Yakına'],[306,192,'Uzağa']],a:0,oynat:['cek'],neden:'Çekince yanına gelir.'},
 {t:'sec',q:'Hangisi itiyor?',kart:[['itmek','Mavi çocuk'],['cekmek','Yeşil çocuk']],a:0,tip:'İten, kutuyu önünde götürür.'},
 {t:'oyna',q:'Robotu sarı yere götür!',sahne:'itcek',sec:1,ne:'robot',hedef:'yakin'},
 {t:'evet',q:'İtiyor mu?',kart:[['iterobot','Kutulu robot',true],['cekrobot','Arabalı robot',false],['cekmek','Yeşil çocuk',false],['itmek','Mavi çocuk',true]],tip:'İten, eşyayı önünde götürür.'},
 {t:'oyna',boss:true,q:'Dört oyuncağı yerine götür!',sahne:'itcek',sec:1,liste:[['top','uzak'],['kutu','yakin'],['karpuz','yakin'],['robot','uzak']]}]});

dersYaz('mi2',{v:2,is:'Neler yuvarlanır, bulalım!',ogren:[['top','Yuvarlanır'],['kutu','Yuvarlanmaz'],['araba:y','Yuvarlak teker']],ex:[
 {t:'oyna',q:'İkisine de dokun!',sahne:'yuvar',ust:'top',alt:'kutu'},
 {t:'sor',q:'Hangisi zile gider?',sahne:'yuvar',ust:'portakal',alt:'kitap',yer:[[56,34,'Portakal',40],[56,164,'Kitap',40]],a:0,oynat:['a','b'],sure:2600,neden:'Portakal yuvarlak, döner gider.'},
 {t:'sor',q:'Hangisi zile gider?',sahne:'yuvar',ust:'canta',alt:'karpuz',yer:[[56,34,'Çanta',40],[56,164,'Karpuz',40]],a:1,oynat:['a','b'],sure:2600,neden:'Karpuz yuvarlak, döner gider.'},
 {t:'kelime',ad:'Yuvarlak',p:'Yuvarlak olan döner, gider.',sahne:'yuvar',ust:'teker',alt:'kutu',oynat:['a','b'],sure:2600},
 {t:'oyna',q:'Yuvarlakları bul!',sahne:'topla',liste:[['portakal','Portakal',1],['kitap','Kitap',0],['karpuz','Karpuz',1],['kutu','Kutu',0],['para','Para',1],['telefon','Telefon',0]]},
 {t:'oyna',q:'Arabaya teker tak!',sahne:'teker'},
 {t:'sor',q:'Bu tekerle gider mi?',sahne:'teker',oynat:['k'],opts:EH,sabit:1,a:1,sure:1150,neden:'Köşeli teker dönmez.',renk:'#3E6E8E',kes:182},
 {t:'sec',q:'Hangi araba kolay gider?',kart:[['araba:y','Yuvarlak teker'],['araba:k','Kare teker'],['araba:u','Üçgen teker']],a:0,tip:'Yuvarlak teker döner.'},
 {t:'sor',q:'Hangisi yerinde kalır?',sahne:'yuvar',ust:'nar',alt:'tahta',yer:[[56,34,'Nar',40],[56,164,'Tahta',40]],a:1,oynat:['a','b'],sure:2600,neden:'Tahta köşeli, yuvarlanmaz.'},
 {t:'evet',q:'Yuvarlanır mı?',kart:[['elma','Elma',true],['kitap','Kitap',false],['teker','Teker',true],['canta','Çanta',false],['top','Top',true]],tip:'Yuvarlak olan yuvarlanır.'},
 {t:'oyna',boss:true,q:'Yuvarlanan her şeyi bul!',sahne:'topla',liste:[['nar','Nar',1],['ayakkabi','Ayakkabı',0],['teker','Teker',1],['tahta','Tahta',0],['top','Top',1],['tv','Televizyon',0]]}]});

dersYaz('mi3',{v:2,is:'Kim ağır, kim hafif?',ogren:[['fil','Ağır'],['tuy','Hafif'],['egik:duz','Denge']],ex:[
 {t:'oyna',q:'Kediyi yukarı kaldır!',sahne:'tahta',sol:['kedi'],sag:[],tepsi:['fare','fil'],hedef:'kaldir',tip:'Ağır olan aşağı iner.'},
 {t:'sor',q:'Hangisi aşağı iner?',sahne:'tahta',sol:['fil'],sag:['fare'],yer:[[78,88,'Fil',46],[282,98,'Fare',46]],a:0,oynat:['birak'],neden:'Fil ağır, aşağı indi.'},
 {t:'sor',q:'Hangisi aşağı iner?',sahne:'tahta',sol:['tuy'],sag:['karpuz'],yer:[[78,98,'Tüy',46],[282,92,'Karpuz',46]],a:1,oynat:['birak'],neden:'Karpuz ağır, aşağı indi.'},
 {t:'kelime',ad:'Ağır',p:'Ağır olan aşağı iner.',sahne:'tahta',sol:['tuy'],sag:['tas'],oynat:['birak']},
 {t:'sor',q:'Hangisi yukarı çıkar?',sahne:'tahta',sol:['robot'],sag:['elma'],yer:[[78,88,'Robot',46],[282,98,'Elma',46]],a:1,oynat:['birak'],neden:'Elma hafif, yukarı çıktı.'},
 {t:'sec',q:'Hangisi en ağır?',kart:[['kedi','Kedi'],['fil','Fil'],['tuy','Tüy']],a:1,tip:'Hangisini kucağına alamazsın?'},
 {t:'oyna',q:'Sağa da iki elma koy!',sahne:'denge',sol:2,tip:'İki yanda aynı sayıda elma olsun.'},
 {t:'kelime',ad:'Denge',p:'İki yan eşitse düz durur.',sahne:'tahta',sol:['elma','elma'],sag:['elma','elma'],oynat:['birak']},
 {t:'sor',q:'Bırakınca ne olur?',sahne:'tahta',sol:['elma','elma','elma'],sag:['elma'],opts:EG,sabit:1,a:0,oynat:['birak'],neden:'Üç elma, bir elmadan ağır.'},
 {t:'sor',q:'Bırakınca ne olur?',sahne:'tahta',sol:['portakal','portakal'],sag:['portakal','portakal'],opts:EG,sabit:1,a:1,oynat:['birak'],neden:'İki yan eşit, düz durdu.'},
 {t:'oyna',q:'İki yan eşit olsun!',sahne:'denge',sol:4,tip:'Soldaki elmaları say.'},
 {t:'oyna',boss:true,q:'Büyük kayayı yukarı kaldır!',sahne:'tahta',sol:['tas'],sag:[],tepsi:['karpuz','fil','kedi'],hedef:'kaldir',tip:'Kayadan daha ağır olanı bul.'}]});

dersYaz('mi4',{v:2,is:'Pervaneleri döndürelim!',ogren:[['disli','Dişli'],['disliDegen','Değince döner']],ex:[
 {t:'oyna',q:'Dişliyi çevir!',sahne:'cevir'},
 {t:'oyna',q:'Çevir, pervane dönsün!',sahne:'disliler',n:2},
 {t:'sor',q:'Pervane ne yana döner?',sahne:'disliler',n:2,izle:1,yon:1,opts:SS,sabit:1,a:1,oynat:['don'],sure:2400,neden:'Yandaki dişli ters yana döner.'},
 {t:'kelime',ad:'Dişli',p:'Dişler birbirini iter. Yandaki ters döner.',sahne:'disliler',n:2,izle:1,yon:1,oynat:['don'],sure:2400},
 {t:'sor',q:'Şimdi ne yana döner?',sahne:'disliler',n:2,izle:1,yon:-1,opts:SS,sabit:1,a:0,oynat:['don'],sure:2400,neden:'Biri sola, yandaki sağa döner.'},
 {t:'sor',q:'Pervane döner mi?',sahne:'disliler',n:3,bos:1,izle:1,yon:1,opts:EH,sabit:1,a:1,oynat:['don'],sure:2400,neden:'Arada boşluk var, dişler değmiyor.'},
 {t:'oyna',q:'Dişliyi tak ve çevir!',sahne:'disliler',n:3,bos:1},
 {t:'sec',q:'Hangisi arkadaşını döndürür?',kart:[['disliAyri','Uzak dişliler'],['disliDegen','Değen dişliler']],a:1,tip:'Dişler birbirine değmeli.'},
 {t:'oyna',q:'Boşluğa sığan dişliyi bul!',sahne:'dislitak'},
 {t:'sor',q:'Pervane döner mi?',sahne:'disliler',n:4,izle:1,yon:1,opts:EH,sabit:1,a:0,oynat:['don'],sure:2400,neden:'Hepsi değiyor, hepsi döner.'},
 {t:'oyna',boss:true,q:'Dört dişliyi birden döndür!',sahne:'disliler',n:4,bos:2}]});

dersYaz('mig',{v:2,is:'Bozulan oyuncakları tamir edelim!',ogren:[['araba:y','Tekeri taktın'],['disliDegen','Dişliyi taktın'],['tahterevalli','Dengeyi kurdun']],ex:[
 {t:'oyna',q:'Oyuncakları yerine götür!',sahne:'itcek',sec:1,liste:[['robot','uzak'],['top','yakin'],['araba:y','uzak']]},
 {t:'sira',q:'Arabayı sırayla tamir et.',kart:[['araba:yok','Tekersiz'],['teker','Teker tak'],['araba:y','Hazır!']]},
 {t:'oyna',q:'Yeşil arabaya teker tak!',sahne:'teker',renk:'#4B5A3A'},
 {t:'sor',q:'Hangisi yokuştan kaçar?',sahne:'yuvar',ust:'robot',alt:'top',yer:[[56,34,'Robot',40],[56,164,'Top',40]],oynat:['a','b'],sure:2600,neden:'Top yuvarlak, kaçtı!',a:1},
 {t:'oyna',q:'Pervaneyi tamir et!',sahne:'disliler',n:3,bos:1},
 {t:'sor',q:'Hangisi aşağı iner?',sahne:'tahta',sol:['elma'],sag:['robot'],yer:[[78,98,'Elma',46],[282,88,'Robot',46]],a:1,oynat:['birak'],neden:'Robot ağır, aşağı indi.'},
 {t:'oyna',q:'İki yan eşit olsun!',sahne:'denge',sol:3},
 {t:'oyna',q:'Atlıkarıncayı tamir et!',sahne:'dislitak',r:36},
 {t:'oyna',boss:true,q:'Topla hepsini devir!',sahne:'it',sayi:6}]});

/* ================= ÇİZGİ ROMAN AÇILIŞLARI (js/cizgi.js) =================
   Her derste iki kare: önce sorun, sonra bugünkü iş. Söz en çok 4 kelime. 360×190, zemin 150'de. */
const R=(k,x,y,s,c,r)=>`<g transform="translate(${x} ${y})${r?` rotate(${r})`:''} scale(${s})"><g class="${c||''}">${iaRes(k)}</g></g>`,gok=t=>`<rect y="-40" width="360" height="44" fill="${t==='atolye'?'#F1E2BF':'#D6E9EA'}"/>`+dunya(190,150,t),An=(x,y,s,m,c)=>`${golge(x,y,s*.36)}<g class="${c||''}">${Anka(x,y,s,m)}</g>`;
CIZGI.yaz('mi1',{kare:[
 {ic:()=>gok('bahce')+R('kutu',150,134,.62)+R('robot',322,128,.7)+An(62,168,88,'wow','cz-tit')+R('karpuz',262,146,.62)+R('top',204,160,.55,'cz-sal'),soz:'Oyuncaklar dağılmış!',yer:'left:18%;top:7%',ses:'patir'},
 {ic:()=>gok('bahce')+`<ellipse cx="302" cy="160" rx="46" ry="12" fill="${GK.yellow}" ${S2}/>`+R('kutu',212,140,.8,'cz-tit')+An(130,168,112,'cheer')+`<g class="cz-sal"><path d="M262 130h34M284 116l16 14-16 14" fill="none" stroke="${GK.ember}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>`,soz:'Haydi, toplayalım!',yer:'left:40%;top:7%',ses:'gum'}]});
CIZGI.yaz('mi2',{kare:[
 {ic:()=>`<rect y="-40" width="360" height="230" fill="#D6E9EA"/><circle cx="322" cy="34" r="20" fill="#FBE3A0"/><path d="M0 72H96L330 168H360V190H0Z" fill="#9DB875" ${S3}/>`+An(52,74,66,'wow','cz-tit')+R('top',128,64,.5,'cz-kac'),soz:'Topum kaçıyor!',yer:'left:36%;top:8%',kuy:'sol',ses:'yuvar'},
 {ic:()=>`<rect y="-40" width="360" height="230" fill="#D6E9EA"/><path d="M0 72H96L330 168H360V190H0Z" fill="#9DB875" ${S3}/>`+R('kutu',186,88,.62,'',22)+An(52,74,66,'think')+`<g class="cz-zip">${OC.yazi(262,108,'?',{s:54,c:GK.ember})}</g>`,soz:'Kutu neden durdu?',yer:'left:30%;top:5%',kuy:'sol',ses:'tik'}]});
CIZGI.yaz('mi3',{kare:[
 {ic:()=>gok('bahce')+`<path d="M180 116L156 150H204Z" fill="${GK.rust}" ${S3}/><g transform="rotate(-13 180 116)"><rect x="44" y="109" width="272" height="13" rx="6" fill="${GK.gold}" ${S3}/>${R('fil',84,70,.86)}</g><g class="cz-tit">${Anka(300,84,56,'wow')}</g>`,soz:'İmdat, çok yüksek!',yer:'right:22%;top:5%',kuy:'sag',ses:'hop'},
 {ic:()=>gok('bahce')+An(70,168,100,'think')+R('tas',206,132,.8)+R('tuy',304,118,.62,'cz-sal'),soz:'Hangisi daha ağır?',yer:'left:27%;top:6%',ses:'gum'}]});
CIZGI.yaz('mi4',{kare:[
 {ic:()=>gok('atolye')+An(82,170,104,'sad','cz-sal')+R('vantilator',272,108,1.1)+[[128,76],[34,90]].map(([x,y])=>`<path d="M${x} ${y}q8 11 0 15q-8 -4 0 -15Z" fill="#7FB4CF" ${S2}/>`).join(''),soz:'Of, çok sıcak!',yer:'left:30%;top:7%',ses:'tuh'},
 {ic:()=>gok('atolye')+An(66,170,96,'cheer')+`<g transform="translate(196 120)"><g class="cz-don">${gGear(0,0,42,12,GK.ember)}</g></g><g transform="translate(272 120)"><g class="cz-nod">${gGear(0,0,38,11,GK.blue)}</g></g>`,soz:'Dişlileri çevirelim!',yer:'left:27%;top:5%',ses:'virr'}]});
CIZGI.yaz('mig',{kare:[
 {ic:()=>gok('atolye')+An(180,168,92,'sad','cz-tit')+R('araba:yok',74,136,.78,'',-6)+R('disliAyri',294,130,.8),soz:'Hepsi bozulmuş!',yer:'left:47%;top:8%',ses:'tuh'},
 {ic:()=>gok('atolye')+An(180,168,104,'cheer','cz-zip')+R('teker',70,126,.66,'cz-don')+`<g transform="translate(294 126)"><g class="cz-nod">${gGear(0,0,32,10,GK.oliveL)}</g></g>`,soz:'Birlikte tamir edelim!',yer:'left:32%;top:4%',ses:'hop'}]});
})();
