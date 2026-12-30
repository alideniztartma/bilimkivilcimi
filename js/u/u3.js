/* #BilimKıvılcımı · Yazılım 3. ünite (u3, Koşullar): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Üç sahne aynı kural panelini kullanır: satır doğruysa yeşil, yanlışsa soluk olur, yalnız doğru satırın komutu çalışır.
   yolcu   robot yolda ilerler, önüne çıkan duruma göre kural çalışır.
           {olay:['tas','cicek','tunel','duz','yagmur','gunes','kar','kirmizi','sari','yesil'], prg:[['tas','zipla'],['degilse','yuru']]}
   kavsak  arabaların ışığını kural yakar. {olay:['yaya','bos','ambulans'], prg:[['yaya','kyak'],['degilse','yyak']]}
   olcu    sayı doğrusunda karşılaştırma. {tema:'fan'|'soba'|'boy'|'ev'|'hiz', gun:[25,30], prg:['>',30]}
   Ortak alanlar: null boş yuva · sec: kartlar · dogru: çözüm (aynı sonucu veren her kural kabul edilir)
     mod yok izleme ('git') · canli: kuralı çocuk uygular (tus:['zipla','yuru']) · yaz: yuvaları doldur, duz:1 ise dolu kartlar da değişir
     olcu için mod 'isi': sıcaklığı parmakla kaydır, cihaz çalışana kadar (ilkisi: başlangıç) */
'use strict';
(function(){
const {I,S2,S3,cl,f1,ton,q,yazi,golge,dunya,tus,etiket}=OC,{kay,yum}=YUR;
const KISA=Math.max(innerWidth,innerHeight)/Math.min(innerWidth,innerHeight)<2.1,RH=KISA?38:44,YS='#4F8A3A',KR=GK.red;

/* ================= RESİMLER ================= */
const BUL='M-30 8Q-46 8 -44 -8Q-42 -22 -26 -20Q-20 -40 2 -36Q20 -34 22 -18Q42 -20 42 -4Q42 8 28 8Z';
const isin=(r1,r2,w)=>Array.from({length:8},(_,i)=>`<path d="M0 ${-r1}V${-r2}" transform="rotate(${i*45})" stroke="${GK.ember}" stroke-width="${w}" stroke-linecap="round"/>`).join('');
RES.yagmurlu=()=>`<path d="M-24 16l-6 16M-4 16l-6 16M16 16l-6 16M34 16l-6 16" stroke="#3E8FC4" stroke-width="6" stroke-linecap="round"/><path d="${BUL}" fill="#9FB2BD" ${S3}/>`;
RES.karli=()=>`<path d="${BUL}" fill="#E8EEF0" ${S3}/>${[[-24,24],[0,32],[24,24]].map(([x,y])=>`<path d="M${x-8} ${y}h16M${x} ${y-8}v16M${x-6} ${y-6}l12 12M${x+6} ${y-6}l-12 12" stroke="#5E9BC4" stroke-width="3.500" stroke-linecap="round"/>`).join('')}`;
RES.gunesli=()=>isin(32,44,7)+`<circle r="24" fill="${GK.yellow}" ${S3}/><path d="M-10 -10Q-4 -16 4 -14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
RES.gece=()=>`<circle r="42" fill="#2C3452" ${S3}/><path d="M10 -26A26 26 0 1 0 24 14A22 22 0 0 1 10 -26Z" fill="#FFE58A" ${S2}/><circle cx="20" cy="-18" r="3.500" fill="#fff"/><circle cx="28" cy="-2" r="2.500" fill="#fff"/>`;
RES.zipla=()=>`<path d="M-34 26Q-24 -34 8 -32Q30 -30 32 4" fill="none" stroke="${I}" stroke-width="15" stroke-linecap="round"/><path d="M14 0H50L32 28Z" fill="${GK.ember}" ${S3}/><path d="M-34 26Q-24 -34 8 -32Q30 -30 32 4" fill="none" stroke="${GK.ember}" stroke-width="8" stroke-linecap="round"/><path d="M-14 40Q-10 24 0 24Q10 24 14 40Z" fill="#9A968A" ${S2}/>`;
RES.gec=()=>`<circle r="40" fill="${YS}" ${S3}/><path d="M-20 0H16M2 -16L18 0L2 16" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
const araba=(t,o)=>{o=o||{};const c=o.c||GK.red;return t==='ambulans'?`<rect x="-44" y="-26" width="62" height="42" rx="6" fill="#FBF6EA" ${S3}/><path d="M18 -14H34L44 2V16H18Z" fill="#FBF6EA" ${S3}/><path d="M22 -8H31L38 2H22Z" fill="#B9D8E6" ${S2}/><path d="M-20 -18v20M-30 -8h20" stroke="${KR}" stroke-width="8"/><path d="M-44 8H44" stroke="${KR}" stroke-width="4"/><rect x="-6" y="-35" width="18" height="9" rx="4" fill="${o.yan?'#5EB0FF':KR}" ${S2}/><circle cx="-24" cy="18" r="10" fill="#3A392F" ${S2}/><circle cx="24" cy="18" r="10" fill="#3A392F" ${S2}/><circle cx="-24" cy="18" r="4" fill="${GK.cream}"/><circle cx="24" cy="18" r="4" fill="${GK.cream}"/>`
 :`<path d="M-42 16V2Q-40 -4 -28 -6L-18 -24H14L28 -6Q42 -4 44 6V16Z" fill="${c}" ${S3}/><path d="M-20 -7L-13 -18H-2V-7ZM4 -18H11L20 -7H4Z" fill="#D6E9EA" ${S2}/><circle cx="-23" cy="17" r="10" fill="#3A392F" ${S2}/><circle cx="24" cy="17" r="10" fill="#3A392F" ${S2}/><circle cx="-23" cy="17" r="4" fill="${GK.cream}"/><circle cx="24" cy="17" r="4" fill="${GK.cream}"/><circle cx="39" cy="4" r="3.500" fill="#FFE58A" ${S2}/>`};
RES.ambulans=()=>araba('ambulans');
RES.radar=()=>`<path d="M0 2V44" stroke="${I}" stroke-width="12"/><path d="M0 2V44" stroke="${GK.steel}" stroke-width="6"/><rect x="-28" y="-34" width="56" height="40" rx="8" fill="${GK.steelD}" ${S3}/><circle cy="-14" r="13" fill="#23221B" ${S2}/><circle cy="-14" r="6" fill="#5FA6D0"/><circle cx="20" cy="-27" r="4" fill="${KR}"/>`;
RES.soba=v=>`<path d="M14 -26V-46H34" fill="none" stroke="${I}" stroke-width="13"/><path d="M14 -26V-46H34" fill="none" stroke="${GK.steel}" stroke-width="7"/><rect x="-28" y="-28" width="56" height="60" rx="7" fill="#5B4A44" ${S3}/><rect x="-18" y="-14" width="36" height="28" rx="5" fill="${v==='on'?'#FFB03A':'#2A2420'}" ${S2}/>${v==='on'?`<g transform="translate(0 2) scale(.32)">${RES.ates()}</g>`:''}<path d="M-20 32v10M20 32v10" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`;
/* Karşılaştırma kartı: krs:>30 */
RES.krs=v=>{const m=String(v||'>30').match(/^([<>]=?)(.*)$/);return `<rect x="-46" y="-24" width="92" height="48" rx="12" fill="#2F2E24" ${S3}/>${yazi(m[2]?-18:0,11,esc(m[1]),{s:30,c:GK.yellow})}${m[2]?yazi(20,10,m[2],{s:26,c:'#FFF8EC'}):''}`};
RES.kapidolap=()=>`<path d="M-20 42L0 2L20 42" fill="none" ${S3}/><circle cy="-2" r="32" fill="none" stroke="${I}" stroke-width="7"/><circle cy="-2" r="32" fill="none" stroke="${GK.ember}" stroke-width="3"/>${[0,60,120,180,240,300].map(a=>`<path d="M0 -2L${f1(Math.sin(a*Math.PI/180)*32)} ${f1(-2-Math.cos(a*Math.PI/180)*32)}" stroke="${I}" stroke-width="2"/><circle cx="${f1(Math.sin(a*Math.PI/180)*32)}" cy="${f1(-2-Math.cos(a*Math.PI/180)*32)}" r="8" fill="${[GK.red,GK.yellow,GK.blue][a/60%3]}" ${S2}/>`).join('')}<circle cy="-2" r="5" fill="${GK.cream}" ${S2}/>`;

/* Koşullar (k) ve komutlar: [tür, panelde yazan, resim] */
const KT={tas:['k','taş varsa','tas'],cicek:['k','çiçek varsa','cicek'],karanlik:['k','karanlıksa','gece'],aydinlik:['k','aydınlıksa','gunesli'],yagmur:['k','yağmur varsa','yagmurlu'],gunes:['k','güneş varsa','gunesli'],kirmizi:['k','kırmızıysa','trafik:k'],sari:['k','sarıysa','trafik:s'],yesil:['k','yeşilse','trafik:y'],yaya:['k','yaya varsa','yetiskin'],ambulans:['k','ambulanssa','ambulans'],
 zipla:['c','zıpla','zipla'],yuru:['c','yürü','ok:sag'],fener:['c','feneri yak','fener:on'],semsiye:['c','şemsiye','semsiye'],sapka:['c','şapka','sapka'],dur:['c','dur','dur'],gec:['c','geç','gec'],kyak:['c','kırmızı','trafik:k'],yyak:['c','yeşil','trafik:y']};
const OLAY={tas:['tas'],cicek:['cicek'],tunel:['karanlik'],duz:[],yagmur:['yagmur'],gunes:['gunes'],kar:[],kirmizi:['kirmizi'],sari:['sari'],yesil:['yesil'],yaya:['yaya'],bos:[],ambulans:['ambulans']};
const dogruMu=(k,e)=>k==='aydinlik'?e!=='tunel':OLAY[e].includes(k);
/* Kuralın bir durumdaki sonucu: hangi satırlar doğru, hangi komutlar çalıştı */
const isle=(p,e)=>{const d=[],kom=[];p.forEach(([k,c],i)=>{d[i]=k==='degilse'?!d[i-1]:dogruMu(k,e);if(d[i]&&c&&c!=='yuru'&&c!=='gec')kom.push(c)});return{d,kom:kom.sort()}};

const TIK=(x,y,v,r)=>`<circle cx="${x}" cy="${y}" r="${r||11}" fill="${v==null?'#55534A':v?'#6CBF4B':'#E2553A'}" ${S2}/>${v==null?'':v?`<path d="M${x-5} ${y}l4 5l7 -9" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>`:`<path d="M${x-4} ${y-4}l8 8M${x+4} ${y-4}l-8 8" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/>`}`;
const okk=(x,y,on)=>`<path d="M${x} ${y}h13M${x+7} ${y-6}l7 6l-7 6" fill="none" stroke="${on?'#CDE8A8':'#8E8B78'}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
/* Paneldeki kart ya da boş yuva */
const yuvaC=(x,y,w,h,ic,o)=>`<g ${o.k?`data-k="${o.k}" aria-label="${esc(o.ad||'Boş yuva')}"`:''}><g class="${ic==null&&!o.dur?'ia-nab':''}">${ic==null?`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="9" fill="#FFF3C4" stroke="${GK.ember}" stroke-width="3" stroke-dasharray="5 5"/>${yazi(x,y+8,'?',{s:22,c:GK.terra})}`:`<rect x="${x-w/2}" y="${y-h/2+3}" width="${w}" height="${h}" rx="9" fill="#9C8A5E"/><rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="9" fill="${o.yan?GK.yellow:o.f||'#F3E6C6'}" stroke="${o.sec||o.k||o.yan?GK.ember:I}" stroke-width="${o.sec||o.yan?4:2.5}"/>${ic}`}</g></g>`;

/* ================= ORTAK SAHNE ================= */
const al=(p,y)=>y.split('_').reduce((a,i)=>a[+i],p),koy=(p,y,v)=>{const a=y.split('_');(a.length>1?p[+a[0]]:p)[+a[a.length-1]]=v},kop=p=>JSON.parse(JSON.stringify(p));
/* o: {olay(ex), yuva(p) → [[yol,tür]], tip(kart), ph(ex): panelin yüksekliği, panel(s,ex,g), isle(p,olay) → {d,kom}, ideal(ex,olay), neden(ex,olay,kom,ideal), sure, arka, ciz, tepsi(kart) → [çizim, ad]} */
function yap(ad,o){
 const DUR=o.sure||2.4,olc=ex=>{const ph=o.ph(ex)+8,tep=ex.mod?KISA?66:74:0,T=ex.mod?KISA?282:300:KISA?ex.opts?212:240:ex.opts?226:250,A=T-ph-tep;return{Y0:ph,A,H:T,y1:ph+A,ty:T-tep/2-3,tep}};
 const L=ex=>ex.mod==='canli'?ex.tus:ex.sec||[],TX=(ex,k)=>{if(k==='git')return 318;const n=L(ex).length,i=+k.slice(1);return ex.mod==='canli'?180+(i-(n-1)/2)*104:8+(270-n*Math.min(66,268/n))/2+(i+.5)*Math.min(66,268/n)};
 const coz1=(s,ex)=>{const t=[];o.yuva(ex.dogru||ex.prg).forEach(([y])=>{const v=al(s.p,y),h=al(ex.dogru||ex.prg,y);if(v===h)return;if(v!=null&&s.sel!==y)t.push('c'+y);t.push('e'+ex.sec.indexOf(h))});return t.concat('git')};
 const canliKom=k=>k==='yuru'||k==='gec'?[]:[k];
 const D=OYN[ad]={olc,yuk:ex=>olc(ex).H,ip:'',
  coz(ex){if(ex.mod==='canli')return o.olay(ex).map(e=>{const k=o.isle(ex.prg,e,ex).kom;return'e'+ex.tus.findIndex(t=>canliKom(t).join()===k.join())});return ex.mod?coz1(this.bas(ex),ex):['git']},
  sonuc(ex,p){for(const e of o.olay(ex)){const r=o.isle(p,e,ex),h=o.isle(ex.dogru||ex.prg,e,ex);if(r.kom.join()!==h.kom.join())return o.neden(ex,e,r.kom,h.kom)}return null},
  sure:ex=>Math.round(o.olay(ex).length*DUR*1000+700),
  bas(ex){if(ex.mod)this.ip=ex.mod==='canli'?'Kuralı oku, robotun yerine sen karar ver.':'Kuralı kur, sonra yeşil düğmeye bas.';const p=kop(ex.prg);return{p,yv:o.yuva(p).filter(([y])=>ex.duz&&al(p,y)!=='degilse'||al(p,y)==null).map(a=>a[0]),sel:null,i:0,u:0,t:0,e:0,geri:0,mesgul:ex.mod==='canli'?1:0,kos:ex.mod==='canli'}},
  bitti:s=>!!s.ok&&s.t>.9,
  parmak(s,ex,m){if(s.mesgul||s.ok)return null;const g=olc(ex);if(ex.mod==='canli')return m>=2||!s.i&&!ex.sus?{x:TX(ex,this.coz(ex)[s.i]),y:g.ty+6}:null;if(m<2&&(s.el||ex.sus))return null;const k=coz1(s,ex)[0];if(k[0]==='c')return o.yer(k.slice(1));return{x:TX(ex,k),y:g.ty+6}},
  baslat(s,ex){const e=o.olay(ex)[s.i],r=o.isle(s.p,e,ex);s.d=r.d;s.kom=r.kom;s.hd=o.isle(ex.dogru||ex.prg,e,ex).kom;s.u=0;s.sg=0},
  dokun(s,k,A,ex){if(s.ok)return;
   if(ex.mod==='canli'){if(!s.bekle){s.q=k;return}s.bekle=0;s.mesgul=1;s.kom=canliKom(ex.tus[+k.slice(1)]);s.u=.5;s.sg=1;A.ses('pick');return}
   if(s.mesgul)return;s.el=1;
   if(k==='git'){if(s.yv.some(y=>al(s.p,y)==null)){A.de('Önce boş yuvayı doldur.');return}s.sel=null;s.i=0;s.e=0;s.bitik=0;s.mesgul=1;s.kos=1;this.baslat(s,ex);A.ses('on');return}
   s.kos=0;s.i=0;s.u=0;s.d=null;s.bitik=0;
   if(k[0]==='c'){s.sel=k.slice(1);A.ses('pick');A.de('Şimdi yerine gelecek kartı seç.');return}
   if(k[0]==='e'){const v=ex.sec[+k.slice(1)],tp=o.tip(v),Y=o.yuva(s.p).filter(a=>a[1]===tp&&s.yv.includes(a[0])).map(a=>a[0]);let y=Y.includes(s.sel)?s.sel:Y.find(y=>al(s.p,y)==null);if(y==null&&Y.length===1)y=Y[0];if(y==null){A.de('Önce değiştirmek istediğin karta dokun.');return}koy(s.p,y,v);s.sel=null;A.ses('pick')}},
  ciz(s,ex){const g=olc(ex);let h=o.arka(ex,g,s)+'<g data-a="dn"></g>'+o.panel(s,ex,g);if(!g.tep)return h;const M=L(ex),n=M.length,by=g.ty,bh=KISA?50:56,w=ex.mod==='canli'?96:Math.min(60,268/n-6);
   h+=M.map((k,i)=>{const [ic,adi]=o.tepsi(k);return tus('e'+i,TX(ex,'e'+i),by,w,bh,ex.mod==='canli'?KT[k][1]:'',{ad:adi,s:14,c:o.tip(k)==='k'?'#D9E6EC':null,tc:I,nab:s.sel!=null&&o.yuva(s.p).some(a=>a[0]===s.sel&&a[1]===o.tip(k)),ic:`<g transform="scale(${ex.mod==='canli'?.78:1})">${ic}</g>`})}).join('');if(ex.mod==='canli')return h;
   const dolu=!s.mesgul&&!s.yv.some(y=>al(s.p,y)==null),x=318;return h+`<g data-k="git" aria-label="Dene" ${s.mesgul?'aria-disabled="true"':''}><rect x="${x-38}" y="${by-37}" width="78" height="74" fill="transparent"/><g class="${dolu&&s.el?'ia-nab':''}"><circle cx="${x}" cy="${by+4}" r="30" fill="${ton(GK.green,-.45)}" ${S2}/><circle cx="${x}" cy="${by-1}" r="30" fill="${dolu?GK.green:'#A9B49A'}" ${S3}/><path d="M${x-9} ${by-15}L${x+15} ${by-1}L${x-9} ${by+13}Z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></g></g>`},
  hareket(svg,s,dt,A,ex){const g=olc(ex),n=q(svg,'dn');s.t+=dt;s.e+=dt;const O=o.olay(ex);
   if(s.mesgul){if(!s.d)this.baslat(s,ex);
    if(s.geri>0){s.geri-=dt;if(s.geri<=0){s.geri=0;s.f=null;s.u=0;s.d=null;if(ex.mod==='canli')this.baslat(s,ex);else{s.mesgul=0;s.kos=0;s.i=0}A.yenile();return}}
    else{const u0=s.u;s.u=Math.min(1,s.u+dt/DUR);if(u0<.36&&s.u>=.36){if(ex.mod==='canli'){s.u=.36;s.bekle=1;s.mesgul=0;if(s.q){const k=s.q;s.q=null;this.dokun(s,k,A,ex)}A.yenile();return}A.ses('tick');A.yenile()}if(u0<.5&&s.u>=.5){A.ses(s.kom.length?'on':'tap');A.yenile()}
     if(s.u>=1){const f=s.kom.join()!==s.hd.join()?o.neden(ex,O[s.i],s.kom,s.hd):null;s.t=0;if(f&&ex.mod&&!A.izle){s.geri=2.2;s.f=f;A.yanlis(f);A.yenile();return}
      if(s.i>=O.length-1){s.e=0;s.mesgul=0;if(ex.mod&&!A.izle){s.ok=1;A.ses('coin')}else s.bitik=1;A.yenile();return}s.i++;this.baslat(s,ex);A.yenile()}}}
   if(n)n.innerHTML=o.ciz(ex,g,s)}};
 return D}
/* Eğer / Değilse satırları */
const satirlar={ph:ex=>ex.prg.length*RH+6,tip:k=>KT[k][0],yuva:p=>p.flatMap(([k],i)=>(k==='degilse'?[]:[[i+'_0','k']]).concat([[i+'_1','c']])),
 yer:y=>{const [r,j]=y.split('_').map(Number);return{x:j?256:80,y:7+RH*(r+.5)+4}},
 tepsi:k=>[`<g transform="scale(.44)">${iaRes(KT[k][2])}</g>`,KT[k][1]],
 isle:(p,e)=>isle(p,e),
 panel(s,ex,g){const n=s.p.length,gs=(s.mesgul&&!s.geri||s.bitik||s.ok||s.geri||s.bekle)&&s.d&&s.u>=.36&&!(s.bekle)?s.d:null,cl2=s.ok||s.bitik||s.geri;let o=`<rect x="6" y="10" width="348" height="${n*RH+4}" rx="13" fill="${I}" opacity=".35"/><rect x="6" y="6" width="348" height="${n*RH+4}" rx="13" fill="#2F2E24" ${S2}/>`;
  s.p.forEach(([k,c],i)=>{const y=8+RH*(i+.5),d=gs?gs[i]:null,yan=d&&(s.u>=.5||cl2),h=RH-10,z=(h/104).toFixed(3),deg=k==='degilse',kart=(yol,x,v)=>{const e=s.yv.includes(yol)&&ex.mod==='yaz';return yuvaC(x,y,44,h,v==null?null:`<g transform="translate(${x} ${y}) scale(${z})">${iaRes(KT[v][2])}</g>`,{k:e?'c'+yol:null,ad:v&&KT[v][1],sec:s.sel===yol,yan:yan&&x>200,f:x<200?'#D9E6EC':null})};
   o+=(d?`<rect x="10" y="${y-RH/2+2}" width="340" height="${RH-4}" rx="10" fill="#3F6B32"/>`:'')+`<g opacity="${d===false?.55:1}">`+yazi(15,y+5,deg?'Değilse':'Eğer',{s:15,a:'start',c:GK.yellow})+(deg?`<path d="M80 ${y}H190" stroke="#8E8B78" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/>`:kart(i+'_0',80,k)+(k?yazi(103,y+5,KT[k][1],{s:KT[k][1].length>9?12.5:14,a:'start',c:'#FFF8EC'}):''))+okk(216,y,d)+kart(i+'_1',256,c)+(c?yazi(283,y+5,KT[c][1],{s:KT[c][1].length>8?13:14,a:'start',c:'#FFF8EC'}):'')+'</g>'+TIK(205,y,d,10)});return o}};

/* ================= YOLCU ================= */
const SEG=290,RX=88;
const fiz=(e,k)=>e==='tas'&&!k.includes('zipla')?'dus':e==='tunel'&&!k.includes('fener')?'kara':e==='yagmur'&&!k.includes('semsiye')?'islak':(e==='kirmizi'||e==='sari')&&!k.includes('dur')?'korna':e==='yesil'&&k.includes('dur')?'bekle':null;
const YM={tas:'Taşı umursamadı, takıldı.',tunel:'Karanlıkta önünü göremedi.',yagmur:'Yağmurda ıslandı.',kirmizi:'Kırmızıda geçti. Neyse ki araba durdu!',sari:'Sarıda da durmalıydı.'};
yap('yolcu',Object.assign({},satirlar,{sure:2.5,olay:ex=>ex.olay,
 neden(ex,e,k,h){return h.length&&!k.length&&YM[e]||(e==='tas'||e==='tunel')&&YM[e]||(e==='yagmur'?k.includes('sapka')?'Yağmurda şapka yetmedi, ıslandı.':YM[e]:e==='gunes'?k.includes('semsiye')?'Güneşte şemsiye açtı. Şapka yeterdi.':'Güneşte başı açık kaldı.':e==='kar'?'Karda bu komut olmazdı.':e==='kirmizi'||e==='sari'?YM[e]:e==='yesil'?'Yeşil yandı ama robot bekledi.':k.includes('zipla')?'Boşuna zıpladı. Orada taş yoktu.':k.includes('fener')?'Aydınlıkta feneri boşuna yaktı.':'Burada bu komut gerekmezdi.')},
 arka(ex,g){return `<rect width="360" height="${g.H}" fill="#CFE6EA"/><rect y="${g.y1-18}" width="360" height="${g.H-g.y1+18}" fill="#9DB875"/>`},
 ciz(ex,g,s){const O=ex.olay,u=s.kos?s.u:0,i=s.kos?s.i:0,e=O[i],k=s.kos&&s.kom&&u>=.5?s.kom:[],f=s.kos&&u>=.5?fiz(e,k):null,yer=g.y1-18,z=Math.min(1,(g.A-16)/124),b=88/SEG;
  const gir=yum(kay(u,0,.34))*b,cik=(a,s0,s1)=>b+(a/SEG-b)*yum(kay(u,s0,s1)),P=u<.5?gir:f==='dus'?cik(112,.5,.66):f==='kara'?cik(205,.5,.8):f==='korna'?cik(206,.5,.75):f==='bekle'?b:e==='kirmizi'||e==='sari'?cik(SEG,.74,1):cik(SEG,.5,1),cam=(i+P)*SEG,X=j=>238+j*SEG-cam,yurur=s.kos&&u>0&&u<1&&(u<.34||u>.5)&&!(f==='dus'&&u>.66)&&!(f==='bekle');
  let o=`<path d="${Array.from({length:6},(_,j)=>{const x=j*160-(cam*.3)%160-80;return `M${f1(x)} ${yer}Q${f1(x+80)} ${yer-58} ${f1(x+160)} ${yer}Z`}).join('')}" fill="#B7CB95"/>`,on='';
  O.forEach((v,j)=>{const x=X(j);if(x<-190||x>480)return;const w=x+50;
   if(v==='yagmur'||v==='kar'){o+=`<rect x="${f1(w-84)}" y="0" width="168" height="${yer}" fill="${v==='kar'?'#E3ECEF':'#9DB2BE'}" opacity=".75"/>`;if(v==='kar')o+=`<path d="M${f1(w-84)} ${yer+1}Q${f1(w)} ${yer-12} ${f1(w+84)} ${yer+1}Z" fill="#fff" ${S2}/>`}
   if(v==='gunes')o+=`<rect x="${f1(w-84)}" y="0" width="168" height="${yer}" fill="#FFE9A8" opacity=".8"/><g transform="translate(${f1(w+44)} ${g.Y0+26}) rotate(${f1(s.e*20%360)}) scale(.5)">${RES.gunesli()}</g>`;
   if(v==='tunel')o+=`<path d="M${f1(w-92)} ${yer}Q${f1(w-86)} ${yer-104*z} ${f1(w)} ${yer-106*z}Q${f1(w+86)} ${yer-104*z} ${f1(w+92)} ${yer}Z" fill="#8E8B78" ${S3}/><rect x="${f1(w-70)}" y="${f1(yer-88*z)}" width="140" height="${f1(88*z)}" rx="22" fill="#1D1F33" ${S2}/>`;
   if(v==='duz')o+=`<g transform="translate(${f1(x+40)} ${yer-44*z}) scale(${f1(z*10)/10})">${RES.agac()}</g>`;
   if(v==='cicek')o+=`<g transform="translate(${f1(x)} ${yer-22}) scale(.62)">${RES.cicek()}</g>`;
   if(v==='tas')o+=golge(x,yer+3,24)+`<g transform="translate(${f1(x)} ${yer-10}) scale(.52)">${RES.tas()}</g>`;
   if(v==='kirmizi'||v==='sari'||v==='yesil'){const yk=j===i&&s.kos?u>.72&&f!=='korna'&&v!=='yesil':j<i,c=yk||v==='yesil'?'y':v==='sari'?'s':'k';o+=`<rect x="${f1(x+26)}" y="${yer}" width="112" height="19" fill="#6E8290"/>${[0,1,2,3].map(n=>`<rect x="${f1(x+34+n*26)}" y="${yer+5}" width="16" height="9" fill="#fff"/>`).join('')}<path d="M${f1(x+8)} ${yer}V${f1(yer-60*z)}" stroke="${I}" stroke-width="8"/><g transform="translate(${f1(x+8)} ${f1(yer-74*z)}) scale(${(.72*z).toFixed(2)})">${iaRes('trafik:'+c)}</g>`}});
  o+=`<path d="M0 ${yer}H360" stroke="${I}" stroke-width="3"/>`+Array.from({length:8},(_,j)=>`<path d="M${f1(j*52-cam%52)} ${yer+10}h18" stroke="#7C9A55" stroke-width="4" stroke-linecap="round"/>`).join('');
  /* robot */
  const dx=X(i)-RX,zip=k.includes('zipla')?Math.sin(kay(dx,72,-72)*Math.PI)*46*z:0,dus=f==='dus'?kay(u,.62,.76):0,kapa=k.includes('semsiye'),sap=k.includes('sapka'),fen=k.includes('fener'),isl=f==='islak'&&u>.6,kor=f==='korna'&&u>.72,mut=s.ok?Math.abs(Math.sin(s.e*7))*8:0,bob=yurur&&!zip?Math.abs(Math.sin(cam*.09))*4:0,ry=yer-26*z-zip-bob-mut;
  o+=golge(RX,yer+3,22*z);let r=`<g transform="translate(${RX} ${f1(ry)}) scale(${z.toFixed(3)}) rotate(${f1(dus*82)} 0 22)">`+(kapa?`<g transform="translate(6 -58) scale(.86)">${RES.semsiye()}</g>`:'')+yzBot(0,0,1,{sad:dus>.5||isl||kor||f==='kara'&&u>.8})+(sap?`<g transform="translate(0 -38) scale(.6)">${RES.sapka()}</g>`:'')+(fen?`<g transform="translate(30 0) scale(.42)">${RES.fener()}</g>`:'')+'</g>';o+=r;
  O.forEach((v,j)=>{const x=X(j),w=x+50;if(x<-190||x>480)return;
   if(v==='tunel')o+=`<rect x="${f1(w-70)}" y="${f1(yer-88*z)}" width="140" height="${f1(88*z)}" rx="22" fill="#14162A" opacity="${j===i&&fen?.32:.86}"/>`;
   if(v==='yagmur'||v==='kar'){const h=yer-g.Y0;o+=`<g transform="translate(${f1(w)} ${g.Y0+20}) scale(.95 .62)"><path d="${BUL}" transform="scale(1.9 1.2)" fill="${v==='kar'?'#E8EEF0':'#7F95A3'}" ${S2}/></g>`;for(let n=0;n<16;n++){const hx=w-74+n*9.6,t=((s.e*(v==='kar'?.45:1.5)+n*.37)%1),alt=j===i&&kapa&&Math.abs(hx-RX)<34*z?yer-78*z:yer,hy=g.Y0+30+t*(h-32);if(hy<alt-6)o+=v==='kar'?`<circle cx="${f1(hx+Math.sin(t*6+n)*4)}" cy="${f1(hy)}" r="3.500" fill="#fff" stroke="#8FA9B8" stroke-width="1"/>`:`<path d="M${f1(hx)} ${f1(hy)}l-3 10" stroke="#2F7FB5" stroke-width="3" stroke-linecap="round"/>`}}});
  const fx=RX+38*z,fy=ry;if(fen)o+=`<path d="M${f1(fx)} ${f1(fy-6)}L${f1(fx+92)} ${f1(fy-34*z)}V${f1(Math.min(yer,fy+26))}L${f1(fx)} ${f1(fy+6)}Z" fill="#FFE58A" opacity="${e==='tunel'?.62:.5}"/>`;
  if(e==='tunel'&&!fen&&Math.abs(X(i)+50-RX)<74)o+=`<circle cx="${RX-10*z}" cy="${f1(ry-12*z)}" r="5" fill="${GK.gold}"/><circle cx="${RX+10*z}" cy="${f1(ry-12*z)}" r="5" fill="${GK.gold}"/>`;
  const yil=(x,y,m)=>`<path d="M0 -17L5 -6L16 -8L8 0L16 8L5 6L0 17L-5 6L-16 8L-8 0L-16 -8L-5 -6Z" transform="translate(${f1(x)} ${f1(y)}) scale(${m})" fill="${GK.yellow}" ${S2}/>`;
  if(dus>.2)o+=yil(RX+30,yer-24,1.1);if(f==='kara'&&u>.8)o+=yil(RX+28,ry-14,1.2);
  if(isl)o+=[-20,0,20].map((d,n)=>`<path d="M0 -7Q6 1 0 6Q-6 1 0 -7Z" transform="translate(${RX+d*z} ${f1(ry-34*z+((s.e*40+n*13)%34))})" fill="#5FA6D0" stroke="${I}" stroke-width="1.500"/>`).join('');
  if(kor){const cx=RX+96,cy=yer-4;o+=`<g transform="translate(${cx} ${cy}) scale(${(z*1.05).toFixed(2)})"><rect x="-30" y="2" width="14" height="16" rx="4" fill="#3A392F" ${S2}/><rect x="16" y="2" width="14" height="16" rx="4" fill="#3A392F" ${S2}/><path d="M-24 -24L-17 -46H17L24 -24Z" fill="#B9D8E6" ${S3}/><rect x="-34" y="-26" width="68" height="32" rx="9" fill="${GK.blue}" ${S3}/><circle cx="-23" cy="-12" r="7" fill="#FFE58A" ${S2}/><circle cx="23" cy="-12" r="7" fill="#FFE58A" ${S2}/><path d="M-10 -8H10M-10 -2H10" stroke="${I}" stroke-width="3" stroke-linecap="round"/></g>`+etiket(cx+4,g.Y0+20,'Düüt!',{s:15,f:'#FFE58A'})}
  if(f==='bekle'&&u>.7)o+=etiket(RX+2,ry-60*z,'…',{s:16});
  if(s.bekle)o+=`<g class="ia-nab">${etiket(RX+2,Math.max(g.Y0+16,ry-62*z),'?',{s:18,f:'#FFE58A'})}</g>`;
  return o}}));

/* ================= KAVŞAK ================= */
yap('kavsak',Object.assign({},satirlar,{sure:2.6,olay:ex=>ex.olay,
 neden:(ex,e,k)=>{const kr=k.includes('kyak');return e==='yaya'?'Yeşil yandı, yaya karşıya geçemedi.':e==='ambulans'?'Kırmızı yandı, ambulans bekledi.':kr?'Yolda yaya yok, araba boşuna bekledi.':'Bu durumda kırmızı yanmalıydı.'},
 arka(ex,g){const a=g.Y0,h=g.A;return `<rect width="360" height="${g.H}" fill="#B7CB95"/><rect y="${f1(a+h*.24)}" width="360" height="${f1(h*.5)}" fill="#7E8387"/><path d="M0 ${f1(a+h*.24)}H360M0 ${f1(a+h*.74)}H360" stroke="${I}" stroke-width="3"/><rect y="${f1(a+h*.74+2)}" width="360" height="${f1(h*.26-2)}" fill="#D9CDB0"/><path d="M0 ${f1(a+h*.49)}H196M284 ${f1(a+h*.49)}H360" stroke="#fff" stroke-width="3" stroke-dasharray="16 12"/>${[0,1,2,3].map(i=>`<rect x="218" y="${f1(a+h*.24+5+i*(h*.5-8)/4)}" width="50" height="${f1((h*.5-8)/8+1)}" fill="#fff"/>`).join('')}<path d="M206 ${f1(a+h*.24+3)}V${f1(a+h*.74-3)}" stroke="#fff" stroke-width="5"/>`},
 ciz(ex,g,s){const u=s.kos?s.u:0,e=ex.olay[s.kos?s.i:0],k=s.kos&&s.kom||[],a=g.Y0,h=g.A,kr=u>=.5?k.includes('kyak'):null,renk=u<.5?null:kr?'k':'y',ry=a+h*.52,yv=e==='yaya',t=yum(kay(u,.55,1)),x=(-60+190*yum(kay(u,0,.34)))+(kr===false?t*330:kr?t*26:0),geciyor=yv&&kr,py=a+h*.9-(geciyor?yum(kay(u,.6,.98))*h*.78:0),mutsuz=yv&&kr===false&&u>.7;let o='';
  o+=golge(x,ry+16,40)+`<g transform="translate(${f1(x)} ${f1(ry)}) scale(.86)">${araba(e==='ambulans'?'ambulans':'araba',{yan:Math.floor(s.e*5)%2,c:[GK.red,GK.blue,'#D9822B'][(s.kos?s.i:0)%3]})}</g>`;
  if(yv)o+=golge(243,py+17,14)+`<g transform="translate(243 ${f1(py-4-(geciyor?Math.abs(Math.sin(u*40))*3:0))}) scale(.4)">${RES.yetiskin()}</g>`;
  if(mutsuz)o+=etiket(292,py-6,'Of!',{s:14});if(kr&&!yv&&u>.75)o+=etiket(x+4,a+h*.12+4,e==='ambulans'?'İuu iuu!':'Kimse yok ki…',{s:14});
  /* ışık */
  const lx=322,ly=a+h*.3;o+=`<path d="M${lx} ${f1(ly+20)}V${f1(a+h*.82)}" stroke="${I}" stroke-width="10"/><path d="M${lx} ${f1(ly+20)}V${f1(a+h*.82)}" stroke="${GK.steel}" stroke-width="4"/><rect x="${lx-15}" y="${f1(ly-30)}" width="30" height="56" rx="9" fill="#2C2B22" ${S3}/><circle cx="${lx}" cy="${f1(ly-15)}" r="10" fill="${renk==='k'?'#F0452F':'#55534A'}" ${S2}/><circle cx="${lx}" cy="${f1(ly+11)}" r="10" fill="${renk==='y'?'#5FCB45':'#55534A'}" ${S2}/>`+(renk?`<circle cx="${lx}" cy="${f1(renk==='k'?ly-15:ly+11)}" r="17" fill="${renk==='k'?'#F0452F':'#5FCB45'}" opacity=".35"/>`:'');
  return o}}));

/* ================= ÖLÇÜ: sayı doğrusunda karşılaştırma ================= */
const KRS={'>':(a,b)=>a>b,'<':(a,b)=>a<b,'>=':(a,b)=>a>=b,'<=':(a,b)=>a<=b},OPAD={'>':'büyükse','<':'küçükse','>=':'büyük ya da eşitse','<=':'küçük ya da eşitse'};
const TM={fan:['sıcaklık','vantilator','dönsün',[10,40],5,'°C'],soba:['sıcaklık','soba:on','yansın',[0,30],5,'°C'],boy:['boy','kapidolap','binsin',[95,145],10,'cm'],ev:['boy','evcik','girsin',[95,145],10,'cm'],hiz:['hız','radar','uyar',[20,80],10,'km/sa']};
RES.evcik=()=>`<path d="M-42 -8L0 -42L42 -8" fill="${GK.red}" ${S3}/><rect x="-32" y="-10" width="64" height="50" fill="${GK.gold}" ${S3}/><path d="M-12 40V14Q-12 2 0 2Q12 2 12 14V40Z" fill="${GK.rust}" ${S3}/>`;
const LH=KISA?46:54,NX=(ex,v)=>{const [a,b]=TM[ex.tema][3];return 28+(cl(v,a,b)-a)/(b-a)*304};
/* Çocuk: boyu santimetreden gelir */
const cocuk=(x,y,h,o)=>{const z=h/100;return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${o.sola?-z:z} ${z})"><path d="M-9 -34L${f1(-9-o.ad*10)} -2M9 -34L${f1(9+o.ad*10)} -2" stroke="${I}" stroke-width="15" stroke-linecap="round"/><path d="M-9 -34L${f1(-9-o.ad*10)} -2M9 -34L${f1(9+o.ad*10)} -2" stroke="#4A4A66" stroke-width="9" stroke-linecap="round"/><path d="M-18 -66H18L20 -28H-20Z" fill="${o.c}" ${S3}/><path d="M-18 -60L-28 -38M18 -60L28 ${o.sev?-84:-38}" stroke="${I}" stroke-width="12" stroke-linecap="round"/><path d="M-18 -60L-28 -38M18 -60L28 ${o.sev?-84:-38}" stroke="#E8B48C" stroke-width="6" stroke-linecap="round"/><circle cy="-81" r="19" fill="#E8B48C" ${S3}/><path d="M-20 -82Q-20 -101 0 -100Q20 -101 20 -82Q10 -92 -4 -91Q-14 -91 -20 -82Z" fill="${o.sac}" ${S2}/><circle cx="-3" cy="-80" r="2.500" fill="${I}"/><circle cx="10" cy="-80" r="2.500" fill="${I}"/><path d="${o.uz?'M-2 -68Q4 -74 10 -68':'M-2 -72Q4 -66 10 -72'}" fill="none" stroke="${I}" stroke-width="2.500" stroke-linecap="round"/></g>`};
const fanC=(x,y,z,on,t)=>`<g transform="translate(${x} ${f1(y)}) scale(${z})"><path d="M0 6V40M-18 42H18" stroke="${I}" stroke-width="7" stroke-linecap="round"/><circle cy="-6" r="36" fill="#EAF2F2" ${S2}/><g transform="rotate(${f1(on?t*620%360:14)} 0 -6)">${[0,120,240].map(a=>`<ellipse cy="-22" rx="9" ry="15" transform="rotate(${a} 0 -6)" fill="${GK.blue}" ${S2}/>`).join('')}</g><circle cy="-6" r="6" fill="${GK.gold}" ${S2}/></g>`;
const olcuIsle=(p,v)=>{const d=KRS[p[0]]?KRS[p[0]](v,p[1]):false;return{d:[d],kom:d?['on']:[]}};
yap('olcu',{sure:2.3,olay:ex=>ex.gun,ph:()=>RH+6+LH,tip:k=>typeof k==='number'?'n':'o',yuva:()=>[['0','o'],['1','n']],yer:y=>({x:y==='0'?146:198,y:8+RH/2+4}),
 tepsi:k=>[yazi(0,8,esc(k),{s:typeof k==='number'?21:25}),OPAD[k]||String(k)],isle:olcuIsle,
 neden(ex,v,k){const n=ex.dogru[1];return v===n||v===ex.prg[1]?`${v} tam sınırda. ${k.length?'Kural onu da saydı, saymamalıydı.':'Kural onu saymadı, saymalıydı.'}`:k.length?`${v} için çalıştı ama çalışmamalıydı.`:`${v} için çalışmalıydı ama çalışmadı.`},
 panel(s,ex,g){const T=TM[ex.tema],y=8+RH/2,h=RH-10,isi=ex.mod==='isi',gs=isi?[KRS[s.p[0]](s.v,s.p[1])]:s.kos&&s.d&&s.u>=.36?s.d:null,d=gs?gs[0]:null,kart=(yol,x,w)=>{const v=al(s.p,yol),e=s.yv.includes(yol)&&ex.mod==='yaz';return yuvaC(x,y,w,h,v==null?null:yazi(x,y+7,esc(v),{s:yol==='0'?22:19}),{k:e?'c'+yol:null,ad:OPAD[v]||String(v),sec:s.sel===yol})};
  let o=`<rect x="6" y="6" width="348" height="${RH+4}" rx="13" fill="#2F2E24" ${S2}/>${d?`<rect x="10" y="${y-RH/2+2}" width="340" height="${RH-4}" rx="10" fill="#3F6B32"/>`:''}`+yazi(15,y+5,'Eğer',{s:15,a:'start',c:GK.yellow})+yazi(54,y+5,T[0],{s:14,a:'start',c:'#FFF8EC'})+kart('0',146,42)+kart('1',198,48)+TIK(237,y,d)+okk(252,y,d)+`<g transform="translate(287 ${y}) scale(${(h/112).toFixed(2)})">${iaRes(T[1])}</g>`+yazi(307,y+5,T[2],{s:13,a:'start',c:'#FFF8EC'});
  /* sayı doğrusu */
  const [a,b]=T[3],ly=RH+10+(KISA?24:29),dol=s.p[0]!=null&&s.p[1]!=null&&(ex.mod||s.kos&&s.u>=.36);o+=`<rect x="0" y="${RH+12}" width="360" height="${LH-1}" fill="#FFF8EC"/><path d="M0 ${RH+12}H360M0 ${RH+11+LH}H360" stroke="${I}" stroke-width="2.500"/>`;
  if(dol){const x=NX(ex,s.p[1]),bu=s.p[0][0]==='>',ic=s.p[0].length>1;o+=`<path d="M${f1(x)} ${ly}H${bu?344:16}" stroke="#8FD05A" stroke-width="11" stroke-linecap="round"/><path d="M16 ${ly}H344" stroke="${I}" stroke-width="3" stroke-linecap="round"/>`+tik(ex,a,b,T[4],ly)+`<circle cx="${f1(x)}" cy="${ly}" r="7.500" fill="${ic?YS:'#FFF8EC'}" stroke="${ic?I:YS}" stroke-width="${ic?2:4}"/>`}
  else o+=`<path d="M16 ${ly}H344" stroke="${I}" stroke-width="3" stroke-linecap="round"/>`+tik(ex,a,b,T[4],ly);
  /* denenecek değerler: çalışsın mı, çalışmasın mı */
  if(ex.mod==='yaz')ex.gun.forEach((v,i)=>{const x=NX(ex,v),is=olcuIsle(ex.dogru,v).d[0],ol=s.kos&&(i<s.i||s.ok);o+=`<path d="M${f1(x)} ${ly-2}l-6 -8h12Z" fill="${is?YS:KR}"/>`+TIK(f1(x)*1,ly-(KISA?14:18),is,ol?10:9)});
  const cv=isi?s.v:s.kos?ex.gun[s.i]:ex.mod?null:ex.gun[0];if(cv!=null&&!(ex.mod==='yaz'))o+=`<g data-a="ib"></g>`;
  if(isi)o+=`<g data-k="ibre" data-c aria-label="Sıcaklık ibresi, kaydır"><rect x="0" y="${RH+8}" width="360" height="${LH+8}" fill="transparent"/></g>`;return o},
 arka(ex,g){const t=ex.tema,y=g.y1-16;return t==='fan'||t==='soba'?`<rect width="360" height="${g.H}" fill="${t==='fan'?'#F8DDB8':'#D9E3EC'}"/><rect y="${y}" width="360" height="${g.H-y}" fill="#B98A5E"/><path d="M0 ${y}H360" stroke="${I}" stroke-width="3"/><rect x="28" y="${g.Y0+12}" width="58" height="${Math.min(50,g.A-58)}" rx="5" fill="${t==='fan'?'#FFE9A8':'#EEF4F7'}" ${S3}/><path d="M57 ${g.Y0+12}v${Math.min(50,g.A-58)}M28 ${g.Y0+12+Math.min(50,g.A-58)/2}h58" stroke="${I}" stroke-width="2.500"/>${t==='soba'?[[40,24],[70,32],[46,44],[76,20]].map(([a,b])=>`<circle cx="${a}" cy="${g.Y0+b}" r="3" fill="#fff" stroke="#8FA9B8"/>`).join(''):`<circle cx="70" cy="${g.Y0+26}" r="8" fill="${GK.yellow}"/>`}`
  :t==='hiz'?`<rect width="360" height="${g.H}" fill="#CFE6EA"/><path d="M0 ${y-34}Q90 ${y-84} 190 ${y-40}T360 ${y-46}V${y-20}H0Z" fill="#B7CB95"/><rect y="${y-28}" width="360" height="44" fill="#7E8387"/><path d="M0 ${y-28}H360" stroke="${I}" stroke-width="3"/><path d="M0 ${y-4}H360" stroke="#fff" stroke-width="4" stroke-dasharray="18 14"/><rect y="${y+16}" width="360" height="${Math.max(0,g.H-y-16)}" fill="#9DB875"/>`
  :`<rect width="360" height="${g.H}" fill="#CFE6EA"/><rect y="${y}" width="360" height="${g.H-y}" fill="#9DB875"/><path d="M0 ${y}H360" stroke="${I}" stroke-width="3"/>`},
 ciz:olcuCiz});
function olcuCiz(ex,g,s){const isi=ex.mod==='isi',u=isi?1:s.kos?s.u:0,i=s.kos?s.i:0,v=isi?s.v:ex.gun[i],on=isi?KRS[s.p[0]](v,s.p[1]):s.kos&&u>=.5&&s.kom.length>0,yer=g.y1-16,t=ex.tema,A=g.A;let o='';
  if(t==='fan'||t==='soba'){const z=Math.min(1,(A-18)/94);if(t==='fan'){const R=cl((v-18)/20,0,1);o+=`<rect x="0" y="${g.Y0}" width="360" height="${yer-g.Y0-1}" fill="#E2553A" opacity="${f1(R*.28*100)/100}"/>`+golge(272,yer+3,26)+fanC(272,yer-44*z,z,on,s.e);if(on)o+=[0,1,2].map(n=>{const k=(s.e*1.3+n*.33)%1;return `<path d="M${f1(232-k*66)} ${f1(yer-74*z+n*20)}q-10 -7 -20 0t-20 0" fill="none" stroke="#5E9BC4" stroke-width="4" stroke-linecap="round" opacity="${f1(1-k)}"/>`}).join('')}
   else o+=(on?`<circle cx="272" cy="${yer-34}" r="${f1(60+Math.sin(s.e*6)*4)}" fill="#FFB03A" opacity=".35"/>`:'')+golge(272,yer+3,30)+`<g transform="translate(272 ${f1(yer-46*z)}) scale(${z})">${RES.soba(on?'on':'')}</g>`;
   const sog=t==='soba'&&!on&&v<15,sic=t==='fan'&&!on&&v>=29;o+=golge(146,yer+3,28)+`<g transform="translate(${f1(146+(sog?Math.sin(s.e*40)*1.6:0))} ${f1(yer-38*z)}) scale(${z})">${RES.kedi()}</g>`+(sic?[0,1].map(n=>`<path d="M0 -7Q6 1 0 6Q-6 1 0 -7Z" transform="translate(${116+n*60} ${f1(yer-66*z+(s.e*26+n*12)%26)})" fill="#5FA6D0" stroke="${I}" stroke-width="1.500"/>`).join(''):'')}
  else if(t==='hiz'){const hz=v/50,x=-60+(u<.35?yum(kay(u,0,.35))*210:210+yum(kay(u,.5,.5+.5/Math.max(.8,hz)))*280);o+=`<g transform="translate(232 ${f1(yer-62)}) scale(.8)">${RES.radar()}</g><rect x="268" y="${g.Y0+8}" width="84" height="32" rx="7" fill="#23221B" ${S3}/>${yazi(310,g.Y0+29,on?'YAVAŞ!':'—',{s:15,c:on?'#FFB03A':'#6C6856'})}`+(on&&u<.66?`<circle cx="232" cy="${f1(yer-73)}" r="${f1(16+kay(u,.5,.66)*40)}" fill="#fff" opacity="${f1(.9-kay(u,.5,.66)*.8)}"/>`:'')+golge(x,yer+9,40)+`<g transform="translate(${f1(x)} ${f1(yer-10)}) scale(.9)">${araba('araba',{c:[GK.red,GK.blue,'#D9822B'][i%3]})}</g>`+(u<.6?etiket(cl(x,40,320),yer-52,v+' km/sa',{s:14}):'')}
  else{const olk=(A-26)/152,H=v*olk,sx=ex.prg[1]!=null&&s.p[1]!=null?s.p[1]:null,dir=108,gir=!!on,x=u<.35?18+yum(kay(u,0,.35))*(dir+22-18):s.kos&&u>=.5?(gir?dir+22+yum(kay(u,.62,1))*150:dir+22-yum(kay(u,.62,1))*104):dir+22,ad=u<.35||u>.62&&u<1?Math.abs(Math.sin(u*26)):0;
   if(t==='boy')o+=`<g transform="translate(300 ${f1(yer-Math.min(50,A*.42))}) scale(${f1(Math.min(1.15,A/104)*100)/100})">${RES.kapidolap()}</g>`;else o+=`<g transform="translate(296 ${f1(yer-40)}) scale(1)">${RES.evcik()}</g>`;
   /* boy cetveli */
   o+=`<rect x="${dir-9}" y="${f1(yer-148*olk)}" width="18" height="${f1(148*olk)}" fill="#FFF3C4" ${S3}/>`+Array.from({length:14},(_,n)=>`<path d="M${dir-9} ${f1(yer-(n+1)*10*olk)}h${n%5===4?11:6}" stroke="${I}" stroke-width="1.500"/>`).join('')+(sx?`<path d="M${dir-14} ${f1(yer-sx*olk)}H${dir+50}" stroke="${KR}" stroke-width="4" stroke-linecap="round" stroke-dasharray="7 6"/>${etiket(dir-38,f1(yer-sx*olk)*1,sx,{s:14})}`:'');
   const ka=gir?yum(kay(u,.5,.62)):0;const ky=yer-44;o+=`<path d="M206 ${yer}V${ky-4}" stroke="${I}" stroke-width="12"/><path d="M206 ${yer}V${ky-4}" stroke="${GK.steel}" stroke-width="6"/><g transform="translate(206 ${ky}) rotate(${f1(-78*ka)})"><rect x="-6" y="-5" width="56" height="10" rx="5" fill="#fff" ${S2}/><path d="M6 -4v8M22 -4v8M38 -4v8" stroke="${KR}" stroke-width="7"/></g><circle cx="206" cy="${ky}" r="6" fill="${s.kos&&u>=.5?gir?'#5FCB45':'#F0452F':GK.cream}" ${S2}/>`;
   o+=golge(x,yer+3,18)+cocuk(x,yer,H,{c:['#5E9BC4','#8E6FA8','#7FA65A'][i%3],sac:['#3B2A20','#6F3420','#2F2E24'][i%3],ad,sola:s.kos&&!gir&&u>.62,sev:gir&&u>.55,uz:s.kos&&!gir&&u>.52})+etiket(cl(x+(x>150?44:0),34,330),f1(Math.max(g.Y0+14,yer-H-13))*1,v+' cm',{s:14})}
  /* ibre */
  const ly=RH+10+(KISA?24:29);const cx=NX(ex,v);if(!ex.mod||isi)s.ib=`<path d="M${f1(cx)} ${ly-3}l-8 -9h16Z" fill="${GK.ember}" ${S2}/>${etiket(cl(cx,30,330),ly-(KISA?15:19),v+(t==='fan'||t==='soba'?'°':''),{s:15,f:'#FFE58A'})}`;
  return o}
function tik(ex,a,b,ad,ly){let o='';for(let v=a;v<=b;v+=ad){const x=NX(ex,v);o+=`<path d="M${f1(x)} ${ly-5}v10" stroke="${I}" stroke-width="2.500"/>${(v-a)%(ad*(ad===5?2:1))===0||ad===10&&b-a<=50?yazi(f1(x),ly+(KISA?18:21),v,{s:13}):''}`}return o}
/* İbre panelin üstünde durur, bu yüzden her karede ayrıca çizilir. 'isi' kipi: kaydır ya da − + */
{const D=OYN.olcu,eH=D.hareket,eD=D.dokun,eC=D.ciz,eB=D.bas,eP=D.parmak,eCo=D.coz;
 const ulas=ex=>{let v=ex.ilkisi,n=0,y=ex.prg[0][0]==='>'?1:-1;while(!KRS[ex.prg[0]](v,ex.prg[1])&&n<60){v+=y;n++}return[v,n,y]};
 D.bas=function(ex){const s=eB.call(this,ex);if(ex.mod==='isi'){this.ip='İbreyi kaydır ya da artı ve eksiye bas.';s.v=ex.ilkisi}return s};
 D.coz=function(ex){if(ex.mod!=='isi')return eCo.call(this,ex);const [,n,y]=ulas(ex);return Array(n).fill(y>0?'art':'azal')};
 D.parmak=function(s,ex,m){if(ex.mod!=='isi')return eP.call(this,s,ex,m);if(s.ok||s.el&&m<2)return null;const x=NX(ex,s.v),[v]=ulas(ex);return{x,y:RH+34,x2:NX(ex,v),y2:RH+34}};
 const ilerle=(s,v,A,ex)=>{const [a,b]=TM[ex.tema][3];v=cl(Math.round(v),a,b);if(v===s.v)return;s.v=v;s.el=1;A.ses('tick');if(KRS[ex.prg[0]](v,ex.prg[1])){s.ok=1;s.t=0;s.e=0;A.ses('on')}A.yenile()};
 D.dokun=function(s,k,A,ex){if(ex.mod!=='isi')return eD.call(this,s,k,A,ex);if(s.ok)return;if(k==='art'||k==='azal')ilerle(s,s.v+(k==='art'?1:-1),A,ex);else A.de('İbreyi tut, sağa sola kaydır.')};
 D.cekBas=s=>s.v0=s.v;D.cek=(s,k,dx,dy,A,ex)=>{if(s.ok)return;const [a,b]=TM[ex.tema][3];ilerle(s,s.v0+dx/304*(b-a),A,ex)};D.birak=()=>{};D.iptal=()=>{};
 D.ciz=function(s,ex){if(ex.mod!=='isi')return eC.call(this,s,ex);const e=Object.assign({},ex,{sec:[]}),g=D.olc(ex);let h=eC.call(this,s,e);h=h.replace(/<g data-k="git"[\s\S]*$/,'');return h+tus('azal',110,g.ty,92,KISA?48:54,'−',{s:30,ad:'Soğut',c:'#8FBBD6',tc:I})+tus('art',250,g.ty,92,KISA?48:54,'+',{s:30,ad:'Isıt',c:'#E9A35B',tc:I})};
 D.hareket=function(svg,s,dt,A,ex){if(ex.mod==='isi'){s.t+=dt;s.e+=dt;const n=q(svg,'dn');if(n)n.innerHTML=olcuCiz(ex,this.olc(ex),s)}else eH.call(this,svg,s,dt,A,ex);const b=q(svg,'ib');if(b&&s.ib&&b._h!==s.ib){b._h=s.ib;b.innerHTML=s.ib}}}

/* ================= YARDIMCILAR ================= */
const o1=(sahne,q,o)=>Object.assign({t:'oyna',q,sahne,mod:'yaz'},o);
const so=(sahne,q,o,opts,a,neden,ek)=>Object.assign({t:'sor',q,sahne},o,{opts,a,neden,oynat:['git'],sure:OYN[sahne].sure(o)},ek);
const ke=(sahne,ad,p,o)=>Object.assign({t:'kelime',ad,p,sahne},o,{oynat:['git'],sure:OYN[sahne].sure(o)});
const TZ=[['tas','zipla']],YS2=[['yagmur','semsiye'],['degilse','sapka']];

/* ================= DERSLER ================= */
dersYaz('u3l1',{v:2,title:'Eğer',is:'Robota karar vermeyi öğret.',ogren:[['tas','Koşul: evet mi, hayır mı?'],['zipla','Doğruysa komut çalışır'],['cicek','Yanlışsa atlanır']],ex:[
 o1('yolcu','Kural: taş varsa zıpla. Robot sensin, karar ver!',{mod:'canli',olay:['tas','cicek','tas'],prg:TZ,tus:['zipla','yuru'],tip:'Önünde taş var mı? Kurala bak.',neden:'Her seferinde aynı soruyu sordun: taş var mı?'}),
 o1('yolcu','Robot taşa takılmasın. Ne görünce zıplasın?',{olay:['tas','cicek','tas'],prg:[[null,'zipla']],dogru:TZ,sec:['cicek','tas'],tip:'Neyin üstünden atlaması gerekiyor?',neden:'Artık robot kendi karar veriyor.'}),
 ke('yolcu','Koşul','Cevabı evet ya da hayır olan soru: taş var mı?',{olay:['tas'],prg:TZ}),
 so('yolcu','Önünde çiçek var. Bu kuralla robot ne yapar?',{olay:['cicek'],prg:TZ},['Zıplar','Yürür geçer'],1,'Taş yok, koşul yanlış. Komut çalışmadı.',{sabit:1,tip:'Kuralın sorusu ne? Cevabı evet mi?'}),
 ke('yolcu','Koşul yanlışsa','Komut atlanır, robot yoluna devam eder.',{olay:['cicek'],prg:TZ}),
 so('yolcu','Kurala yanlışlıkla çiçek yazdık. Taşta ne olur?',{olay:['tas'],prg:[['cicek','zipla']]},['Taşa takılır','Yine de zıplar'],0,'Robot yalnız kuralda yazanı kontrol eder.',{tip:'Kuralda taş yazıyor mu?'}),
 o1('yolcu','Tünel karanlık! Kuralı baştan sen kur.',{sus:1,olay:['tunel','duz'],prg:[[null,null]],dogru:[['karanlik','fener']],sec:['aydinlik','karanlik','zipla','fener'],tip:'Fener ne zaman işe yarar?',neden:'Tünelde yaktı, aydınlıkta pilini harcamadı.'}),
 so('yolcu','Aynı kural, bu kez dışarısı aydınlık. Fener yanar mı?',{olay:['duz'],prg:[['karanlik','fener']]},['Yanar','Yanmaz'],1,'Karanlık değil. Koşul yanlış, fener kapalı.',{sabit:1,tip:'Karanlık mı, diye sor.'}),
 {t:'evet',q:'Bu bir koşul olabilir mi?',kart:[['yagmurlu','Yağmur yağıyor mu?',true],['fener:on','Feneri yak',false],['pil','Pil bitti mi?',true],['zil','Zili çal',false]],tip:'Koşul bir sorudur, komut bir iştir.'},
 o1('yolcu','İki kural var. Her birine doğru komutu koy.',{sus:1,olay:['tas','tunel','cicek'],prg:[['karanlik',null],['tas',null]],dogru:[['karanlik','fener'],['tas','zipla']],sec:['zipla','fener'],tip:'Önce karanlık için ne lazım, onu düşün.',neden:'Robot her durumda iki soruyu da sordu.'}),
 o1('yolcu','Uzun yol! İki kuralı da baştan sen yaz.',{boss:true,sus:1,olay:['tunel','tas','cicek'],prg:[[null,null],[null,null]],dogru:[['tas','zipla'],['karanlik','fener']],sec:['tas','karanlik','zipla','fener'],tip:'Yolda iki zorluk var: taş ve karanlık.',neden:'Yolu sen değil, kuralların yönetti!',sv:[{olay:['tas','tunel'],prg:[['tas',null],[null,null]],sec:['karanlik','zipla','fener']},{olay:['tunel','tas','cicek']},{olay:['tas','cicek','tunel','tas'],sec:['cicek','tas','karanlik','zipla','fener']}]})]});

dersYaz('u3l2',{v:2,title:'Değilse',is:'İki yol var, robot birini seçecek.',ogren:[['semsiye','Eğer: koşul doğruysa'],['sapka','Değilse: yanlışsa']],ex:[
 o1('yolcu','Yağmurda şemsiye açıyor. Yağmur yoksa ne yapsın?',{olay:['yagmur','gunes','yagmur'],prg:[['yagmur','semsiye'],['degilse',null]],dogru:YS2,sec:['semsiye','sapka'],tip:'Güneşte başını ne korur?',neden:'Yağmurda bir satır, güneşte öteki satır çalıştı.'}),
 so('yolcu','Hava güneşli. Hangi satır çalışacak?',{olay:['gunes'],prg:YS2},['Eğer satırı','Değilse satırı'],1,'Yağmur yok, koşul yanlış. Sıra “değilse”de.',{sabit:1,tip:'Yağmur var mı? Cevap hayırsa hangi satır?'}),
 ke('yolcu','Değilse','Koşul yanlış olunca bu satır çalışır.',{olay:['gunes'],prg:YS2}),
 so('yolcu','Yağmur başladı. Robot ne yapar?',{olay:['yagmur'],prg:YS2},['Yalnız şemsiye açar','Yalnız şapka takar','İkisini de yapar'],0,'İki satırdan yalnız biri çalışır.',{tip:'Koşul doğruysa “değilse” satırına bakılır mı?'}),
 so('yolcu','Bu kez kar yağıyor! Robot ne yapar?',{olay:['kar'],prg:YS2},[['semsiye','Şemsiye açar'],['sapka','Şapka takar']],1,'Kar, yağmur değil. Yağmur yoksa “değilse” çalışır.',{tip:'Kuralın sorusu yalnız yağmuru soruyor.'}),
 o1('yolcu','Kırmızıda dursun, kırmızı değilse geçsin.',{sus:1,olay:['kirmizi','yesil'],prg:[['kirmizi',null],['degilse',null]],dogru:[['kirmizi','dur'],['degilse','gec']],sec:['gec','dur'],tip:'Üst satır kırmızı ışık için.',neden:'Kırmızıda bekledi, yeşilde geçti.'}),
 so('yolcu','Işık yeşil. Kaç satır çalışır?',{olay:['yesil'],prg:[['kirmizi','dur'],['degilse','gec']]},['Hiçbiri','Yalnız biri','İkisi de'],1,'Eğer ve değilse: her seferinde tam biri çalışır.',{sabit:1,tip:'Kırmızı mı? Hayırsa hangi satır kalır?'}),
 o1('yolcu','Komutlar yer değiştirmiş. Düzelt!',{duz:1,sus:1,olay:['yagmur','gunes'],prg:[['yagmur','sapka'],['degilse','semsiye']],dogru:YS2,sec:['sapka','semsiye'],tip:'Yanlış komuta dokun, sonra doğrusunu seç.',neden:'Yağmura şemsiye, güneşe şapka.'}),
 so('yolcu','Kural şimdi güneşi soruyor. Yağmurda ne yapar?',{olay:['yagmur'],prg:[['gunes','sapka'],['degilse','semsiye']]},[['sapka','Şapka takar'],['semsiye','Şemsiye açar']],1,'Güneş yok, “değilse” çalıştı: şemsiye.',{tip:'Güneş var mı? Cevap hayır.'}),
 {t:'evet',q:'“Karanlıksa yak, değilse söndür.” Lamba yanar mı?',kart:[['gece','Gece yarısı',true],['gunesli','Öğle vakti',false],['gece','Perdeler kapalı, oda karanlık',true],['agac','Güneşli bahçe',false]],tip:'Önce sor: karanlık mı?'},
 o1('yolcu','Hava her gün değişiyor. Bütün kuralı sen kur.',{boss:true,sus:1,olay:['gunes','yagmur','yagmur'],prg:[[null,null],['degilse',null]],dogru:YS2,sec:['gunes','yagmur','sapka','semsiye'],tip:'Önce bir hava seç, komutunu koy. Kalan hava “değilse”ye düşer.',neden:'Hava ne olursa olsun kural hazırdı!',sv:[{olay:['yagmur','gunes'],prg:[['yagmur',null],['degilse',null]],sec:['sapka','semsiye']},{olay:['gunes','yagmur','yagmur']},{olay:['gunes','yagmur','kar'],tip:'Karda da şapka taksın. Hangi hava yalnız kalıyor?',q:'Güneşte ve karda şapka, yağmurda şemsiye. Kuralı kur.'}]})]});

dersYaz('u3l3',{v:2,title:'Karşılaştır',is:'Sayıları yarıştır, makineler karar versin.',ogren:[['krs:>30','30’dan büyükse'],['krs:<15','15’ten küçükse'],['krs:>=120','120 ve üstü']],ex:[
 o1('olcu','Odayı ısıt. Fan kaç derecede dönmeye başlar?',{mod:'isi',tema:'fan',ilkisi:24,gun:[24],prg:['>',30],tip:'İbreyi yeşil bölgeye götür.',neden:'31 oldu, 30’u geçti. Fan döndü!'}),
 so('olcu','Oda 25 derece. Fan döner mi?',{tema:'fan',gun:[25],prg:['>',30]},['Döner','Durur'],1,'25, 30’dan büyük değil.',{sabit:1,tip:'25 sayı doğrusunda 30’un neresinde?'}),
 ke('olcu','> ve <','İşaretin geniş ağzı büyük sayıya bakar.',{tema:'fan',gun:[35],prg:['>',30]}),
 so('olcu','İşaret döndü, soba geldi. 10 derecede soba yanar mı?',{tema:'soba',gun:[10],prg:['<',15]},['Yanar','Yanmaz'],0,'10, 15’ten küçük. Koşul doğru.',{sabit:1,tip:'< küçüktür demek. 10 küçük mü?'}),
 so('olcu','Oda şimdi tam 30. Fan döner mi?',{tema:'fan',gun:[30],prg:['>',30]},['Döner','Durur'],1,'30, 30’dan büyük değil, ona eşit.',{sabit:1,tip:'Bir sayı kendinden büyük olabilir mi?'}),
 ke('olcu','>= ve <=','Alttaki çizgi “eşit” demek. Sınırdaki sayı da sayılır.',{tema:'boy',gun:[120],prg:['>=',120]}),
 o1('olcu','Boyu tam 120 olan da binsin. İşareti seç.',{sus:1,tema:'boy',gun:[110,120,130],prg:[null,120],dogru:['>=',120],sec:['>','>=','<'],tip:'Sınırın kendisi de sayılsın istiyoruz.',neden:'120 de sayıldı, kapı ona da açıldı.'}),
 so('olcu','Oyun evinin kuralı bu. 120 cm olan girebilir mi?',{tema:'ev',gun:[120],prg:['<',120]},['Girer','Giremez'],1,'120, 120’den küçük değil. Sınır sayılmadı.',{sabit:1,tip:'İşaretin altında çizgi var mı?'}),
 {t:'evet',q:'Bu karşılaştırma doğru mu?',kart:[['yazi:8 > 3','8 büyüktür 3',true],['yazi:2 > 6','2 büyüktür 6',false],['yazi:4 <= 4','4 küçük ya da eşit 4',true],['yazi:7 < 7','7 küçüktür 7',false],['yazi:9 >= 1','9 büyük ya da eşit 1',true]],tip:'Geniş ağız büyük sayıya bakar. Çizgi varsa eşit de olur.'},
 o1('olcu','Fan 20’de dursun, 26’da dönsün. Sınırı seç.',{sus:1,tema:'fan',gun:[20,26],prg:['>',null],dogru:['>',23],sec:[15,23,30],tip:'Sınır iki sayının arasında olmalı.',neden:'20 sınırın altında, 26 üstünde kaldı.'}),
 o1('olcu','Oyun evi küçüklere: 120 cm ve altı girsin.',{boss:true,sus:1,tema:'ev',gun:[110,120,130],prg:[null,null],dogru:['<=',120],sec:['>=','<=',110,120],tip:'“Altı” küçük demek. 120 de girecek.',neden:'Sınır da işaret de tam yerinde!',sv:[{sec:['>=','<=',120]},{sec:['>=','<=',110,120]},{gun:[105,120,130,140],sec:['<','<=','>=',120,130],q:'120 cm ve altı girsin, 130 giremesin. Kuralı kur.'}]})]});

const YK=[['yaya','kyak'],['degilse','yyak']];
dersYaz('u3l4',{v:2,title:'Görev: Akıllı trafik',gorev:{h:'Kavşağı akıllandır',p:'Böcek-9 şehrin trafik kurallarını sildi. Kırmızı boşuna yanıyor, yayalar bekliyor. Kuralları yeniden yaz.',son:'Yayalar geçti, ambulans yetişti, arabalar boşuna beklemedi. Şehir sana teşekkür ediyor!'},ogren:[['yetiskin','Eğer'],['trafik:y','Değilse'],['krs:>50','Karşılaştır']],ex:[
 o1('kavsak','Yaya varsa arabalar dursun. Işık kurallarını kur.',{olay:['yaya','bos'],prg:[['yaya',null],['degilse',null]],dogru:YK,sec:['yyak','kyak'],tip:'Yaya geçerken arabalara hangi ışık yanmalı?',neden:'Yaya geçti, yol boşalınca araba beklemedi.'}),
 so('kavsak','Karşıya geçen yok. Arabalara hangi ışık yanar?',{olay:['bos'],prg:YK},[['trafik:k','Kırmızı'],['trafik:y','Yeşil']],1,'Yaya yok, “değilse” çalıştı: yeşil.',{sabit:1,tip:'Yaya var mı? Cevaba göre satırı bul.'}),
 o1('olcu','Hızı 50’yi geçen uyarılsın. 50 ile giden uyarılmasın.',{sus:1,tema:'hiz',gun:[35,50,65],prg:[null,50],dogru:['>',50],sec:['>=','<','>'],tip:'Tam 50 ile giden kurala uyuyor.',neden:'Yalnız 65 ile giden uyarıldı.'}),
 so('yolcu','Sarı yandı. Bu kuralla robot ne yapar?',{olay:['sari'],prg:[['kirmizi','dur'],['degilse','gec']]},['Durur','Geçer'],1,'Sarı, kırmızı değil. Kural onu unutmuş!',{sabit:1,tip:'Kuralın sorusu yalnız kırmızıyı soruyor.'}),
 o1('yolcu','Kuralı onar: robot yalnız yeşilde geçsin.',{sus:1,olay:['sari','yesil','kirmizi'],prg:[[null,null],['degilse',null]],dogru:[['yesil','gec'],['degilse','dur']],sec:['kirmizi','yesil','gec','dur'],tip:'Tek bir renkte geçiyor. O rengi sor.',neden:'Yeşili sordun, sarı da kırmızı da “değilse”ye düştü.'}),
 so('olcu','Kural değişti: >= 50. Tam 50 ile giden uyarılır mı?',{tema:'hiz',gun:[50],prg:['>=',50]},['Uyarılır','Uyarılmaz'],0,'Çizgi var, 50 de sayıldı.',{sabit:1,tip:'Alttaki çizgi ne demekti?'}),
 o1('kavsak','Ambulans hiç beklemesin! Karışan komutları düzelt.',{duz:1,sus:1,olay:['ambulans','yaya'],prg:[['ambulans','kyak'],['degilse','yyak']],dogru:[['ambulans','yyak'],['degilse','kyak']],sec:['kyak','yyak'],tip:'Ambulansa hangi ışık yanmalı?',neden:'Ambulans geçti, sonra yayalar geçti.'}),
 so('kavsak','Bu kuralda yaya da ambulans da yoksa ne yanar?',{olay:['bos'],prg:[['ambulans','yyak'],['degilse','kyak']]},[['trafik:k','Kırmızı'],['trafik:y','Yeşil']],0,'Ambulans yok, “değilse” çalıştı: kırmızı.',{sabit:1,tip:'Kural yalnız ambulansı soruyor.'}),
 o1('kavsak','Son kavşak! Herkes sırayla geçsin. Kuralı sen yaz.',{boss:true,sus:1,olay:['yaya','ambulans','bos'],prg:[[null,null],['degilse',null]],dogru:YK,sec:['ambulans','yaya','kyak','yyak'],tip:'Arabaları yalnız kim gelince durdurmalı?',neden:'Üç durumda da doğru ışık yandı!',sv:[{olay:['yaya','bos'],prg:[['yaya',null],['degilse',null]],sec:['kyak','yyak']},{olay:['yaya','ambulans','bos']},{olay:['bos','yaya','ambulans','yaya']}]})]});

kupaYaz('u3',[
 so('yolcu','Yolda çiçek var. Bu kuralla robot ne yapar?',{olay:['cicek'],prg:TZ},['Zıplar','Yürür geçer'],1,'Taş yok, komut atlandı.',{sabit:1,tip:'Koşul doğru mu?'}),
 so('yolcu','Hava güneşli. Robot ne yapar?',{olay:['gunes'],prg:YS2},[['semsiye','Şemsiye açar'],['sapka','Şapka takar']],1,'Yağmur yok, “değilse” çalıştı.',{tip:'Yağmur var mı?'}),
 so('olcu','Oda 12 derece. Soba yanar mı?',{tema:'soba',gun:[12],prg:['<',15]},['Yanar','Yanmaz'],0,'12, 15’ten küçük.',{sabit:1,tip:'< küçüktür demek.'}),
 so('olcu','Boyu tam 120. Bu kuralla binebilir mi?',{tema:'boy',gun:[120],prg:['>',120]},['Biner','Binemez'],1,'120, 120’den büyük değil.',{sabit:1,tip:'İşaretin altında çizgi var mı?'}),
 o1('kavsak','Yaya geçerken arabalar dursun. Komutları koy.',{sus:1,olay:['bos','yaya'],prg:[['yaya',null],['degilse',null]],dogru:YK,sec:['yyak','kyak'],tip:'Üst satır yaya gelince çalışır.',neden:'Yaya varken kırmızı, yokken yeşil.'}),
 {t:'evet',q:'Bu karşılaştırma doğru mu?',kart:[['yazi:6 >= 6','6 büyük ya da eşit 6',true],['yazi:3 > 3','3 büyüktür 3',false],['yazi:2 < 9','2 küçüktür 9',true],['yazi:10 <= 7','10 küçük ya da eşit 7',false]],tip:'Çizgi varsa eşit de olur.'}]);

{const u=U.find(u=>u.id==='u3');u.guide=[{h:'Eğer',p:'Koşul, cevabı evet ya da hayır olan bir sorudur. Doğruysa komut çalışır, yanlışsa atlanır.',code:'Eğer taş varsa:\n    Zıpla'},
 {h:'Değilse',p:'Koşul yanlış olunca “değilse” satırı çalışır. İki satırdan her seferinde yalnız biri çalışır.',code:'Eğer yağmur varsa:\n    Şemsiye aç\nDeğilse:\n    Şapka tak'},
 {h:'Karşılaştırma',p:'> büyüktür, < küçüktür. >= ve <= işaretlerinde sınırdaki sayı da sayılır. Python’da eşit mi diye sormak için == yazılır.',code:'Eğer sıcaklık > 30:\n    Fanı çalıştır'}];}
})();
