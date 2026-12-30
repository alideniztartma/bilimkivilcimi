/* #BilimKıvılcımı · Yazılım 10. ünite (u10, oyun programlama): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   kosu  Çark'ın oyunu gerçekten oynanır. Çocuk koddaki sayıyı seçer, Oyna'ya basar, zıplamak için sahaya dokunur.
         {ayar:{hiz,yercekimi,ziplama}, sec?:{ziplama:[3,8]}, hedef:3, cizgi?:8 (bu yer çekimindeki zıplama boyu kesik çizgiyle durur)}
         Fizik js/oyunkod.js'teki oyunla aynıdır (EXT.oyun._t). Sayılar kötüyse oyun nedenini gösterir; sayılar iyiyse
         iki kez çarpan çocuğun yerine Çark kendisi zıplar, kimse takılıp kalmaz.
   film  saniyedeki kare sayısını artır, takılan film akıcı olsun: {kare0?:2} */
'use strict';
(function(){
const dersYaz=(id,d)=>{izlet(d.ex);window.dersYaz(id,d)},kupaYaz=(u,L)=>window.kupaYaz(u,izlet(L));
const {I,S2,S3,cl,f1,q,yazi,golge,dunya,tepsi,etiket,tus,git}=OC,{mono}=KODS;
const FZ=()=>EXT.oyun._t,YER=156,BX=64,BW=26,EW=18,EH=34,ARA=300,AD=['hiz','yercekimi','ziplama'];

/* Koşan Çark: ayakları yere basar (x orta, y taban) */
const kosan=(x,y,o)=>{o=o||{};const a=o.hava?0:Math.sin((o.yol||0)*.16)*7,z=o.z||1;return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(o.d||0)} 0 -16) scale(${z})">
 <path d="M-6 -9L${f1(o.hava?-11:-6+a)} ${f1(o.hava?-3:-1-Math.max(0,a)*.5)}M6 -9L${f1(o.hava?9:6-a)} ${f1(o.hava?-5:-1-Math.max(0,-a)*.5)}" stroke="${I}" stroke-width="7" stroke-linecap="round"/>
 <rect x="-14" y="-33" width="28" height="25" rx="8" fill="${o.vur?GK.red:GK.olive}" ${S3}/><path d="M0 -33V-41" ${S3}/><circle cx="0" cy="-43" r="3.500" fill="${GK.ember}" ${S2}/>
 <circle cx="-3" cy="-23" r="${o.vur?2.4:3.6}" fill="${GK.yellow}"/><circle cx="8" cy="-23" r="${o.vur?2.4:3.6}" fill="${GK.yellow}"/><path d="${o.vur?'M-3 -13H8':'M-3 -15Q2 -11 8 -15'}" fill="none" stroke="#FFF3DA" stroke-width="2.500" stroke-linecap="round"/></g>`};
const kutuEngel=(x,o)=>{o=o||{};return `<g transform="translate(${f1(x+EW/2)} ${f1(YER-(o.u||0))}) rotate(${f1(o.d||0)})"><rect x="${-EW/2}" y="${-EH}" width="${EW}" height="${EH}" rx="4" fill="${GK.ember}" ${S3}/><path d="M${-EW/2+4} ${-EH+5}L${EW/2-4} -5M${EW/2-4} ${-EH+5}L${-EW/2+4} -5" stroke="${I}" stroke-width="2"/></g>`};
RES.kosan=()=>`<g transform="translate(0 40) scale(1.75)">${kosan(0,0,{hava:1})}</g>`;
RES.engel=()=>`<g transform="translate(0 38) scale(2.1)"><g transform="translate(${-EW/2} ${-YER})">${kutuEngel(0)}</g></g>`;
RES.filmserit=()=>`<rect x="-48" y="-26" width="96" height="52" rx="5" fill="#2F2E24" ${S3}/>${[-32,0,32].map((x,i)=>`<rect x="${x-14}" y="-16" width="28" height="32" rx="3" fill="#EAF1EE"/>${kosan(x,14-[0,9,2][i],{z:.42,hava:i===1})}`).join('')}${[-40,-24,-8,8,24,40].map(x=>`<path d="M${x-3} -21h6M${x-3} 21h6" stroke="#FFF3DA" stroke-width="4"/>`).join('')}`;
RES.kare1=()=>`<rect x="-34" y="-34" width="68" height="68" rx="6" fill="#2F2E24" ${S3}/><rect x="-26" y="-26" width="52" height="52" rx="3" fill="#EAF1EE"/>${kosan(0,18,{z:.9})}`;
RES.oyundongu=()=>`<path d="M0 -32A32 32 0 0 1 28 16M20 25A32 32 0 0 1 -24 21M-30 11A32 32 0 0 1 -9 -31" fill="none" stroke="${I}" stroke-width="11"/><path d="M0 -32A32 32 0 0 1 28 16M20 25A32 32 0 0 1 -24 21M-30 11A32 32 0 0 1 -9 -31" fill="none" stroke="${GK.gold}" stroke-width="5"/>${[['klavye',0,-32],['hesap',30,20],['ekran',-30,20]].map(([r,x,y])=>`<g transform="translate(${x} ${y}) scale(.4)"><circle r="46" fill="#FFF8EC" stroke="${I}" stroke-width="7"/><g transform="scale(.75)">${iaRes(r)}</g></g>`).join('')}`;
RES.carpisma=()=>`<g transform="translate(-14 28) scale(1.3)">${kosan(0,0,{vur:1})}</g><g transform="translate(6 28) scale(1.3)"><g transform="translate(0 ${-YER})">${kutuEngel(0)}</g></g><rect x="-36" y="-22" width="44" height="52" rx="3" fill="none" stroke="${GK.blue}" stroke-width="3.500" stroke-dasharray="6 4"/><rect x="3" y="-19" width="31" height="50" rx="3" fill="none" stroke="${GK.red}" stroke-width="3.500" stroke-dasharray="6 4"/>`;

/* ===== Koşu ===== */
const NEDEN={alcak:'Çark yeterince yükselemedi, engele takıldı.',ucuyor:'Çark ekrandan uçup gitti!',hizli:'Engeller çok hızlı, Çark yetişemedi.',yavas:'Engel çok yavaş, Çark üstüne indi.'};
const secAd=ex=>ex.sec&&!ex.izle?AD.filter(a=>ex.sec[a]):[];
const ayarla=(ex,s)=>Object.assign({hiz:6,yercekimi:8,ziplama:8},ex.ayar,s.a);
const dogruA=ex=>{const K=secAd(ex);let r=null;const gez=(i,a)=>{if(r)return;if(i===K.length){if(FZ().gecilir(ayarla(ex,{a})).ok)r=a;return}ex.sec[K[i]].forEach(v=>gez(i+1,Object.assign({},a,{[K[i]]:v})))};gez(0,{});return r||{}};
const TY=(ex,i)=>YER+46+i*42;
OYN.kosu={elle:1,yuk:ex=>ex.izle?186:YER+30+secAd(ex).length*42+8,ip:'Sayıyı seç, Oyna\'ya bas. Zıplamak için oyuna dokun.',
 coz(ex){if(ex.izle)return['git'];const a=dogruA(ex);return secAd(ex).map(k=>k[0]+k[1]+ex.sec[k].indexOf(a[k])).concat('git')},
 bas:()=>({a:{},puan:0,yol:0,y:0,vy:0,E:[],t:0,vur:0,car:0}),bitti:s=>s.ok&&s.t>.5,
 sure:()=>4200,
 parmak(s,ex,m){if(s.mesgul){const w=s.mesgul&&!s.oto&&this.pencere(s,ex);return w&&s.puan<2?{x:200,y:96}:null}if(ex.izle)return null;const K=secAd(ex),i=K.findIndex(k=>s.a[k]==null);if(i<0)return{x:314,y:f1(TY(ex,(K.length-1)/2))};if(m<2)return null;const a=dogruA(ex);return{x:this.X(ex,K[i],ex.sec[K[i]].indexOf(a[K[i]])),y:TY(ex,i)}},
 X:(ex,k,j)=>150+j*(ex.sec[k].length>2?48:56),
 pencere(s,ex){const {v,g,j}=FZ().olcek(ayarla(ex,s));return s.y<=0&&s.E.some(e=>!e.say&&!e.dus&&(e.x+EW/2-BX)/v<=j/g+.12&&e.x>BX)},
 dokun(s,k,A,ex){if(k==='alan'){if(s.mesgul&&!s.fin&&s.y<=0){s.zip=1}return}if(s.mesgul)return;
  if(k==='git'){if(secAd(ex).some(a=>s.a[a]==null)){A.de('Önce sayıyı seç.');return}const G=FZ().gecilir(ayarla(ex,s));Object.assign(s,{mesgul:true,G,oto:!G.ok||!!ex.izle,puan:0,yol:0,y:0,vy:0,car:0,vur:0,fin:0,t:0,iz:[],E:[0,1,2].map(i=>({x:360+i*ARA}))});A.ses('motor');return}
  s.el=1;const a=AD.find(a=>k.startsWith(a[0]+a[1]));s.a[a]=ex.sec[a][+k.slice(2)];A.ses('pick')},
 ciz(s,ex){const K=secAd(ex),a=ayarla(ex,s),H=this.yuk(ex);let o=dunya(H,YER,'bahce')+`<g data-a="o"></g><g data-k="alan" data-an aria-label="Zıpla" ${s.mesgul?'':'aria-disabled="true"'}><rect x="0" y="0" width="360" height="${YER+22}" fill="transparent"/></g>`;
  o+=`<g pointer-events="none"><rect x="216" y="8" width="136" height="66" rx="10" fill="#2F2E24" ${S2}/>${AD.map((k,i)=>{const bos=K.includes(k)&&s.a[k]==null;return (K.includes(k)?`<rect x="220" y="${12+i*20}" width="128" height="19" rx="6" fill="#55704A"/>`:'')+mono(226,27+i*20,k+' =',14)+(bos?yazi(334,28+i*20,'?',{s:16,c:GK.yellow}):mono(324,27+i*20,String(a[k]),14.5,'#FFC27A'))}).join('')}</g>`;
  if(K.length){o+=tepsi(YER+22,K.length*42+8);K.forEach((k,i)=>{const y=TY(ex,i);o+=mono(20,y+5,k,14.5,I);ex.sec[k].forEach((v,j)=>{o+=tus(k[0]+k[1]+j,this.X(ex,k,j),y,ex.sec[k].length>2?42:48,34,v,{s:18,on:s.a[k]===v,kapali:false,ad:k+' = '+v})})});o+=git(314,TY(ex,(K.length-1)/2),'Oyna',{w:62,h:42,kapali:s.mesgul})}
  return o},
 bitir(s,ex,A,n){s.fin=.001;s.n=n;A.ses(n?'thud':'coin')},
 hareket(svg,s,dt,A,ex){const a=ayarla(ex,s),{v,g,j}=FZ().olcek(a);
  if(s.mesgul&&!s.fin){for(let k=Math.min(dt,.05);k>0&&!s.fin;k-=.008){const d=Math.min(.008,k);s.yol+=v*d;s.vur=Math.max(0,s.vur-d);
    const oto=s.oto||s.car>=2;if(oto&&s.y<=0&&s.E.some(e=>!e.z&&!e.dus&&e.x>BX&&(e.x+EW/2-BX)/v<=j/g&&(e.z=1)))s.zip=1;
    if(s.zip){s.zip=0;if(s.y<=0){s.vy=j;s.y=.01;s.iz=[];A.ses('whoosh')}}
    if(s.y>0||s.vy>0){s.y+=s.vy*d;s.vy-=g*d;if(s.y<=0){s.y=0;s.vy=0;s.yerde=.18;A.ses('tap')}else if(s.y>190){this.bitir(s,ex,A,'ucuyor');break}}
    for(const e of s.E){e.x-=v*d;if(e.dus){e.dus+=d;}
     else if(e.x<BX+BW/2-4&&e.x+EW>BX-BW/2+4&&s.y<EH-2){if(!s.G.ok){s.vur=1;this.bitir(s,ex,A,s.G.neden);break}s.vur=.5;s.car++;e.dus=.001;A.ses('thud')}
     if(!e.say&&!e.dus&&e.x+EW<BX-BW/2){e.say=1;s.puan++;s.art=.6;A.ses('coin')}
     if(e.x<-60&&!(e.dus>0&&e.dus<.6)){e.x=Math.max(...s.E.map(b=>b.x))+ARA;e.say=e.z=e.dus=0}}
    if(!s.fin&&s.puan>=(ex.hedef||3)&&s.y<=0){this.bitir(s,ex,A,s.G.ok?0:s.G.neden)}}}
  if(s.fin){s.fin+=dt;if(s.n){if(s.n==='ucuyor')s.y+=dt*420;if(s.fin>1.2&&!ex.izle){const n=s.n;Object.assign(s,{mesgul:false,fin:0,E:[],y:0,vy:0,vur:0,puan:0,a:{}});A.yanlis(NEDEN[n]);A.yenile();return}if(s.fin>1.2)s.ok=true}
   else{s.ok=true;s.t+=dt}}
  if(s.art)s.art=Math.max(0,s.art-dt);s.yerde=Math.max(0,(s.yerde||0)-dt);s.saat=(s.saat||0)+dt;
  const w=q(svg,'o');if(!w)return;let o='';
  for(let i=0;i<13;i++){const x=((i*32-s.yol)%416+416)%416-32;o+=`<path d="M${f1(x)} ${YER+12}h16" stroke="#7C9A55" stroke-width="5" stroke-linecap="round"/>`}
  o+=`<path d="M0 ${YER}H360" stroke="${I}" stroke-width="3"/>`;
  if(ex.cizgi){const Z=j*j/(2*180*ex.cizgi),y=YER-Z-20;o+=`<path d="M14 ${f1(y)}H206" stroke="${GK.red}" stroke-width="3" stroke-dasharray="7 6"/>${etiket(150,y-14,'yer çekimi '+ex.cizgi,{s:12})}`}
  if(s.mesgul)s.E.forEach(e=>{if(e.x>-40&&e.x<380||e.dus)o+=kutuEngel(e.x+(e.dus||0)*260,e.dus?{d:e.dus*520,u:Math.sin(Math.min(1,e.dus/.7)*Math.PI)*46-(e.dus>.7?(e.dus-.7)*300:0)}:{})});else if(!s.ok)o+=kutuEngel(190);
  const hv=s.y>1;if(!hv)o+=golge(BX,YER+2,17);else o+=golge(BX,YER+2,cl(17-s.y*.1,7,17));
  if(hv&&s.iz&&s.mesgul){const L=s.iz;if(!L.length||Math.abs(L[L.length-1][1]-s.y)>7||s.yol-L[L.length-1][0]>14)L.push([s.yol,s.y])}
  if(s.iz&&s.mesgul)s.iz.forEach(([m,y])=>{const x=BX-(s.yol-m);if(x>-6&&x<BX-6)o+=`<circle cx="${f1(x)}" cy="${f1(YER-y-16)}" r="3" fill="${GK.ember}" opacity=".6"/>`});
  o+=kosan(BX,YER-s.y,{hava:hv,yol:s.mesgul&&!s.fin?s.yol:0,vur:s.vur>0,d:hv?cl(-s.vy*.03,-12,14):s.vur?-8:0,z:s.yerde&&!hv?1-s.yerde*.6:1});
  if(s.mesgul){o+=etiket(52,24,'puan '+s.puan*10,{s:16,f:s.art?'#FFE58A':'#FFF8EC'});if(s.art)o+=yazi(BX+34,f1(YER-70-(.6-s.art)*40),'+10',{s:20,c:GK.green});
   if(!s.oto&&s.car<2&&!s.fin&&this.pencere(s,ex)){const p=1+.08*Math.sin(s.saat*18);o+=`<g transform="translate(128 60) scale(${p.toFixed(3)})">${etiket(0,0,'DOKUN, ZIPLA!',{s:16,f:'#FFE58A'})}</g>`}
   if(s.car>=2&&!s.fin)o+=etiket(128,56,'Çark gösteriyor',{s:13})}
  w.innerHTML=o}};

/* ===== Film: saniyede kaç kare? ===== */
const HZ=[2,4,8,24,60];
OYN.film={yuk:ex=>ex.izle?200:272,ip:'Kareleri artır, film akıcı olunca Tamam\'a bas.',coz:()=>['art','art','art','git'],bas:ex=>({n:ex.kare0?HZ.indexOf(ex.kare0):0,t:0,e:0}),bitti:s=>s.ok&&s.e>.9,sure:()=>3200,
 parmak(s,ex,m){if(s.mesgul||ex.izle)return null;return s.n>=3?{x:304,y:236}:!s.el||m>1?{x:208,y:236}:null},
 dokun(s,k,A,ex){if(s.mesgul)return;if(k==='git'){if(ex.izle){s.mesgul=true;s.ok=true;s.e=0;return}if(s.n<3){A.ses('thud');A.yanlis(`Saniyede ${HZ[s.n]} kare az, film hâlâ takılıyor.`);return}s.mesgul=true;s.ok=true;s.e=0;A.ses('coin');return}s.el=1;const o=s.n;s.n=cl(s.n+(k==='art'?1:-1),0,4);A.ses(s.n>o?'on':'pick')},
 ciz(s,ex){let o=dunya(this.yuk(ex),176,'gece')+`<rect x="24" y="8" width="312" height="132" rx="10" fill="#2F2E24" ${S3}/><g data-a="f"></g><g data-a="sr"></g>`;
  return o+(ex.izle?'':tepsi(202,64)+tus('azal',62,234,66,44,'−',{s:22,ad:'Kareleri azalt'})+yazi(135,233,HZ[s.n],{s:26})+yazi(135,254,'kare / sn',{s:12})+tus('art',208,234,66,44,'+',{s:22,ad:'Kareleri artır'})+git(304,234,'Tamam',{w:76,h:46,kapali:s.mesgul}))},
 hareket(svg,s,dt){s.t+=dt;if(s.ok)s.e+=dt;const h=HZ[s.n],kr=Math.floor(s.t*h),t=kr/h;if(s.kr===kr+':'+h)return;s.kr=kr+':'+h;
  const x=t*92%360-10,ex0=210,d=x-ex0,z=Math.abs(d)<62?(1-(d/62)**2)*54:0,f=q(svg,'f'),sr=q(svg,'sr');
  if(f)f.innerHTML=`<svg x="32" y="16" width="296" height="116" viewBox="32 16 296 116"><rect x="32" y="16" width="296" height="116" fill="#D6E9EA"/><rect x="32" y="112" width="296" height="20" fill="#9DB875"/><path d="M32 112H328" stroke="${I}" stroke-width="3"/><circle cx="290" cy="42" r="13" fill="${GK.yellow}" ${S2}/><g transform="translate(${ex0-EW/2} ${112-YER})">${kutuEngel(0)}</g>${kosan(x,112-z,{hava:z>1,yol:t*92,z:1.05})}</svg>${etiket(74,32,'kare '+(kr%h+1),{s:13})}`;
  if(sr){const W=312/h;sr.innerHTML=`<rect x="24" y="150" width="312" height="22" rx="5" fill="#2F2E24" ${S2}/>${Array.from({length:h},(_,i)=>`<rect x="${f1(24+i*W+Math.min(2,W*.18))}" y="154" width="${f1(W-Math.min(4,W*.36))}" height="14" rx="${W>9?2:0}" fill="${i===kr%h?GK.ember:'#EAF1EE'}"/>`).join('')}${yazi(180,192,'1 saniye',{s:13,c:'#FFF8EC'})}`}}};

/* ================= DERSLER ================= */
const o1=(q,o)=>Object.assign({t:'oyna',q,sahne:'ekran',mod:'yaz'},o);
const so=(q,o,opts,a,neden,ek)=>Object.assign({t:'sor',q,sahne:'ekran'},o,{opts,a,neden,oynat:['git'],sure:OYN.ekran.sure(o)},ek);
const ks=(q,o)=>Object.assign({t:'oyna',q,sahne:'kosu'},o);
dersYaz('ual1',{v:2,title:'Oyun bir döngüdür',is:'İlk oyununu yap, sonra oyna!',ogren:[['kare1','Kare: tek bir resim'],['oyundongu','Oyun hiç durmadan döner'],['kosan','Sayıyı sen seçersin']],ex:[
 {t:'oyna',q:'Film takılıyor. Akıcı olana kadar kare ekle.',sahne:'film',tip:'Artıya bas, Çark\'a bak.',neden:'Saniyede çok kare geçince gözün hareket görüyor.'},
 {t:'kelime',ad:'Kare',p:'Ekrandaki tek bir resim. Hızla değişince hareket olur.',res:'filmserit'},
 {t:'sor',q:'Oyun saniyede 60 kare çiziyor. 2 saniyede kaç kare?',res:'filmserit',opts:['62','120','30'],a:1,sabit:1,neden:'60 + 60 = 120 kare.',tip:'Her saniye için 60 ekle.'},
 {t:'kelime',ad:'Oyun döngüsü',p:'Tuşa bak, hesapla, çiz. Oyun bunu durmadan yapar.',res:'oyundongu'},
 {t:'sor',q:'Döngü çizmeyi unuttu. Oyuncu ne görür?',res:'oyundongu',opts:['Donmuş bir resim','Daha hızlı bir oyun'],a:0,neden:'Yeni kare gelmezse eski resim ekranda kalır.',tip:'Hareketi görmeni ne sağlıyordu?'},
 ks('İlk oyunun! Zıplama gücünü seç, 3 engel geç.',{boss:true,ayar:{hiz:5,yercekimi:8},sec:{ziplama:[3,8]},hedef:3,tip:'Çark engelden daha yükseğe çıkmalı.',neden:'Sayıyı sen seçtin, oyunu sen oynadın!'})]});

dersYaz('ual2',{v:2,title:'Yer çekimi ve zıplama',is:'Çark uçup gitmesin!',ogren:[['kosan','Zıpla: hız yukarı'],['py:hiz - 2','Yer çekimi hızı azaltır'],['engel','Tam boyda zıpla']],ex:[
 ks('Yer çekimini seç, Çark uçup gitmesin.',{ayar:{hiz:5,ziplama:8},sec:{yercekimi:[1,8]},hedef:2,tip:'Yer çekimi Çark\'ı aşağı çeker.',neden:'Güçlü yer çekimi Çark\'ı geri indirdi.'}),
 {t:'kelime',ad:'Yer çekimi',p:'Oyunda bir sayıdır. Zıplayan her şeyi aşağı çeker.',sahne:'kosu',ayar:{hiz:5,yercekimi:8,ziplama:8},hedef:1,oynat:['git'],sure:3000},
 {t:'sor',q:'Yer çekimi 8\'den 14\'e çıktı. Çark nasıl zıplar?',sahne:'kosu',ayar:{hiz:5,yercekimi:14,ziplama:8},hedef:1,cizgi:8,oynat:['git'],sure:3200,opts:['Daha alçak','Daha yüksek'],a:0,neden:'Daha güçlü çekildi, çizgiye ulaşamadı.',tip:'Yer çekimi hangi yöne çeker?'},
 o1('Yer çekimi yukarı hızı azaltsın, ekranda 4 yazsın.',{prg:['hiz = 6','hiz = hiz {0} 2','print(hiz)'],dogru:['-'],sec:['+','-','*'],dun:'kutu',kutu:['hiz'],tip:'6\'dan 4\'e nasıl inersin?',neden:'Her karede hız biraz azalır.'}),
 so('Çark önce 6, sonra 4 yükseldi. y kaç?',{prg:['y = 0','y = y + 6','y = y + 4','print(y)'],dun:'kutu',kutu:['y']},['6','10','24'],1,'Önce 6, sonra 4 yükseldi: 10.',{sabit:1,tip:'İki yükselişi topla.'}),
 ks('İki sayıyı da sen seç, 3 engel geç.',{boss:true,ayar:{hiz:5},sec:{yercekimi:[1,8],ziplama:[3,8]},hedef:3,tip:'Çark hem engeli aşmalı hem de yere inmeli.',neden:'Zıplaması tam ayarında bir oyun yaptın!'})]});

dersYaz('ual3',{v:2,title:'Çarpışma ve puan',is:'Çarptı mı, geçti mi? Oyun nereden bilir?',ogren:[['carpisma','Kutular değdi mi?'],['py:if','if ile sorarız'],['altin','Geçince puan artar']],ex:[
 ks('Engeller çok hızlı. Hızı ayarla, 3 engel geç.',{ayar:{yercekimi:8,ziplama:8},sec:{hiz:[6,20]},hedef:3,tip:'Çark\'ın inip yeniden zıplamasına zaman kalmalı.',neden:'Çark\'ın zıplamaya zamanı kaldı.'}),
 {t:'kelime',ad:'Çarpışma',p:'Her şeyin çevresinde görünmez bir kutu var. Kutular değerse çarpışma olur.',res:'carpisma'},
 so('Engel 40\'ta. Ekranda ne yazar?',{prg:['engel_x = 40','if engel_x < 50:','    print("Çarptı")','else:','    print("Geçti")']},['Çarptı','Geçti'],0,'40, 50\'den küçük. Koşul doğru.',{tip:'40 küçük mü 50\'den?'}),
 o1('3 engel geçildi, puan 30 olsun.',{prg:['puan = 0','for i in range(3):','    puan = puan + {0}','print(puan)'],dogru:['10'],sec:['3','10','30'],tip:'Üç turda 30 olacak.',neden:'10, 20, 30. Her engel 10 puan.'}),
 so('5 engel geçtik ama satır yanlış. Ekranda ne yazar?',{prg:['puan = 0','for i in range(5):','    puan = 1','print(puan)']},['1','5','0'],0,'Her turda yeniden 1 oldu. Artması için puan + 1 gerek.',{sabit:1,tip:'puan = 1 ekler mi, yerine mi yazar?'}),
 ks('Hızı ve zıplamayı seç, 4 engel geç.',{boss:true,ayar:{yercekimi:8},sec:{hiz:[2,6,20],ziplama:[3,8,15]},hedef:4,tip:'Çok küçük de olmaz, çok büyük de.',neden:'Tam kıvamında: ne kolay ne zor!'})]});

dersYaz('ual4',{v:2,title:'Görev: Çark\'ın oyunu',gorev:{h:'Çark\'ın oyunu',p:'Şenlikte herkes senin oyununu oynayacak. Eksikleri tamamla, hızını ayarla, oyunu aç.',son:'Oyunun açıldı, sırada bekleyen var! Şimdi bir arkadaşına oynat.'},ogren:[['kosan','Zıplatırsın'],['altin','Puan verirsin'],['oyundongu','Ayarlarsın']],ex:[
 o1('Çark yalnız yerdeyken zıplasın. Yer, y 0 demek.',{prg:['y = 0','if y {0} 0:','    print("Hop!")'],dogru:['=='],sec:['>','==','!='],tip:'“Eşit mi?” diye soran işaret hangisi?',neden:'y 0, yani yerde. Zıpladı!'}),
 so('Çark havada, yine dokundun. Ne yazar?',{prg:['y = 40','if y == 0:','    print("Hop!")','else:','    print("Bekle")']},['Hop!','Bekle'],1,'y 40, yerde değil. Havada zıplayamaz.',{tip:'40 eşit mi 0\'a?'}),
 o1('Altın yıldız puanı ikiye katlasın: 40 yazsın.',{prg:['puan = 20','puan = puan {0} 2','print(puan)'],dogru:['*'],sec:['+','*','-'],dun:'kutu',kutu:['puan'],tip:'İki katı demek 2 ile çarpmak.',neden:'20 × 2 = 40.'}),
 {t:'sor',q:'Oyuncular “çok zor” dedi. Önce ne yaparsın?',res:'engel',opts:['Hızı biraz azaltırım','Oyunu silerim','Engelleri uzatırım'],a:0,neden:'Küçük bir değişiklik, sonra yeniden deneme. Oyunlar böyle güzelleşir.',tip:'Hangisi oyunu kolaylaştırır?'},
 ks('Şenlik başladı! Üç sayıyı da ayarla, 4 engel geç.',{boss:true,ayar:{},sec:{hiz:[6,20],yercekimi:[1,8],ziplama:[3,8]},hedef:4,tip:'Yavaş koş, engelden yüksek zıpla, yere geri in.',neden:'Bu oyunun bütün kuralları senin!'})]});

kupaYaz('u10',[
 {t:'oyna',q:'Filmi akıcı yap.',sahne:'film',tip:'Kareleri artır.',neden:'Çok kare, akıcı hareket.'},
 {t:'sor',q:'Saniyede 30 kare. 3 saniyede kaç kare?',res:'filmserit',opts:['33','90','60'],a:1,sabit:1,neden:'30 + 30 + 30 = 90.',tip:'Üç kez 30.'},
 ks('Çark takılıyor. Zıplamayı düzelt.',{ayar:{hiz:6,yercekimi:8},sec:{ziplama:[3,8]},hedef:2,tip:'Daha yükseğe çıkmalı.',neden:'Engeli rahatça aştı.'}),
 so('Engel 70\'te. Ekranda ne yazar?',{prg:['engel_x = 70','if engel_x < 50:','    print("Çarptı")','else:','    print("Geçti")']},['Çarptı','Geçti'],1,'70, 50\'den küçük değil.',{tip:'70 küçük mü 50\'den?'}),
 o1('4 engel, 20 puan.',{prg:['puan = 0','for i in range(4):','    puan = puan + {0}','print(puan)'],dogru:['5'],sec:['4','5','20'],tip:'Dört turda 20 olacak.',neden:'5, 10, 15, 20.'}),
 ks('Bütün ayarlar sende. 3 engel geç!',{boss:true,ayar:{},sec:{hiz:[5,20],yercekimi:[1,8],ziplama:[3,8]},hedef:3,tip:'Yavaş koş, yüksek zıpla, geri in.',neden:'Usta oyun yapımcısı!'})]);

CIZGI.ekle({
ual1:['lab',['Bu resim neden kıpırdamıyor?','kare','think','s',['kare1 250 1.25 tit']],['Çok kare gerek!','vij','wow','s',['filmserit 250 1.4 zip']]],
ual2:['gece',['Çark, geri gel!','virr','sad','s',['kosan 270 1 sal 70','engel 200 .8']],['Yer çekimini açalım!','oldu','cheer','s',['kosan 250 1.1 zip','engel 326 .8']]],
ual3:['bahce',['Çarptı mı, geçti mi?','gum','think','s',['carpisma 250 1.3 tit']],['Kutulara bakalım!','oldu','happy','s',['carpisma 200 1 zip','altin 316 .8 sal 84']]],
ual4:['gece',['Şenlikte oyunum yok!','hop','sad','s',['engel 206 .8','engel 310 .8']],['Bugün yapıyoruz!','oldu','love','s',['kosan 214 1.1 zip','oyundongu 312 .9 zip']],'Oyununu bitir, şenlikte herkes oynasın!']});
})();
