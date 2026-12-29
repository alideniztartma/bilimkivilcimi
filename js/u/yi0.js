/* #BilimKıvılcımı · Yazılım İlk Adım (yi0): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Sahneler (u1 de kullanır, yardımcıları window.YUR):
   yuru     robot tahtası, üstünde komut şeridi. Çalışan kart parlar, robot kare kare yürür, iz bırakır, durduğu yerde kalır.
            {harita:['R.a','.#*'], don?:1, yon?:0..3, prg?:[komut], mod?:'canli'|'yaz'|'bos', ...}
            R robot, * hedef, # taş, küçük harf: esya:{a:'elma'} içindeki resim. hedef:'yildiz' (hedefin resmi), gece:1.
            don yoksa komutlar ok: sag sol yukari asagi. don:1 ise f ileri, l sola dön, r sağa dön (yon: baştaki yön).
            mod yok   izleme: hazır prg programı durur, 'git' ile yürür (sor ve kelime için). gizli:1 kartları '?' yapar. hata:i yanlış kartı sonda kızartır.
            canli     her dokunuşta yürür (tus:['f'] ile düğmeler sınırlanır)
            yaz       program yazma ve onarma: en (kutu sayısı), prg (hazır program). Karta dokun, yenisini seç ya da sil.
            bos       prg içindeki null kartları sec:[...] seçenekleriyle doldur, dolunca kendisi yürür.
   sirayap  sırası önemli işler: adımlar şeritteki sırayla yapılır, yanlış sıranın sonucu görünür.
            {is:'ayak'|'bardak'|'kutu'|..., prg?:[adım], mod?:'canli'|'yaz'|'bos', kart?:[adım], sec?:[adım], esya?:'top', robot?:1}  Yeni iş: YUR.IS.ad={...}
   RES: dizi:sag,sag,yukari (küçük program) · sonuc:kutu/top,kapak (işin son hali) */
'use strict';
(function(){
const {I,S2,S3,cl,f1,ton,q,T,yazi,golge,blok,tepsi,tus}=OC;
const DX=[0,1,0,-1],DY=[-1,0,1,0],OKY={yukari:0,sag:1,asagi:2,sol:3},KAD={sol:'Sola',yukari:'Yukarı',asagi:'Aşağı',sag:'Sağa',f:'İleri',l:'Sola dön',r:'Sağa dön'};
/* Kısa ekranda (eski telefon, tarayıcı çubuğu açık) sahneler alçalır ki ders kaymasın. Açılışta bir kez ölçülür. */
const KISA=Math.max(innerWidth,innerHeight)/Math.min(innerWidth,innerHeight)<2.1;
const cizgi=(d)=>`<path d="${d}" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
const KIC={f:cizgi('M0 12V-10M-8 -3L0 -12L8 -3'),l:cizgi('M9 12V1Q9 -6 2 -6H-9M-3 -13L-10 -6L-3 1'),r:cizgi('M-9 12V1Q-9 -6 -2 -6H9M3 -13L10 -6L3 1')};
/* Komutun resmi, 30 birimlik karta göre */
const kom=(k,z)=>KIC[k]?`<g transform="scale(${f1(z*10)/10})">${KIC[k]}</g>`:`<g transform="scale(${(z*.36).toFixed(3)})">${RES.ok(k)}</g>`;
RES.dizi=v=>{const L=String(v).split(','),n=L.length,w=Math.min(26,96/n);return `<rect x="${f1(-n*w/2-3)}" y="-19" width="${f1(n*w+6)}" height="38" rx="8" fill="${I}"/>`+L.map((k,i)=>`<g transform="translate(${f1((i-(n-1)/2)*w)} 0)"><rect x="${f1(-w/2+1)}" y="-14" width="${f1(w-2)}" height="28" rx="5" fill="#F3E6C6"/>${kom(k,w/32)}</g>`).join('')};

/* ================= ROBOT TAHTASI ================= */
const TB=new WeakMap();
const oku=ex=>{let o=TB.get(ex);if(o)return o;const H=ex.harita.map(l=>[...l]),Y=[];let r=[0,0];H.forEach((l,y)=>l.forEach((c,x)=>{if(c==='R')r=[x,y];if(c==='*')Y.push(x+','+y)}));o={M:H,r,Y,w:H[0].length,h:H.length};TB.set(ex,o);return o};
const adimla=(ex,b,c)=>{const {M:H}=oku(ex);let d=b.d;if(c==='l')return{x:b.x,y:b.y,d:(d+3)%4,c};if(c==='r')return{x:b.x,y:b.y,d:(d+1)%4,c};if(c!=='f')d=OKY[c];const x=b.x+DX[d],y=b.y+DY[d];return !H[y]||!H[y][x]||H[y][x]==='#'?{x:b.x,y:b.y,d:c==='f'?d:b.d,c,v:1,vd:d}:{x,y,d:c==='f'?d:b.d,c}};
const basla=ex=>{const {r}=oku(ex);return{x:r[0],y:r[1],d:ex.yon||0}};
/* Programın her adımı ve sonucu. son: 'oldu' | 'carpti' | 'gecti' | 'eksik' */
function calis(ex,p){const {Y}=oku(ex),iz=[],al=new Set();let b=basla(ex);for(let j=0;j<p.length;j++){b=Object.assign(adimla(ex,b,p[j]),{j});iz.push(b);if(b.v)return{iz,son:'carpti',x:b.x,y:b.y,d:b.d};if(Y.includes(b.x+','+b.y))al.add(b.x+','+b.y)}
 return{iz,x:b.x,y:b.y,d:b.d,son:al.size===Y.length&&Y.includes(b.x+','+b.y)?'oldu':al.size===Y.length&&Y.length?'gecti':'eksik'}}
/* En kısa yol (komut dizisi). b: başlangıç durumu, al: toplanan hedefler */
function yolBul(ex,b,al){const {Y}=oku(ex),C=(ex.tus||(ex.don?['f','l','r']:['sag','yukari','asagi','sol'])),tam=(1<<Y.length)-1,bit=(b,m)=>{const i=Y.indexOf(b.x+','+b.y);return i<0?m:m|1<<i};b=b||basla(ex);let m0=0;(al||[]).forEach(k=>m0|=1<<Y.indexOf(k));
 const Q=[[b,m0,[]]],G=new Set([[b.x,b.y,b.d,m0].join()]);while(Q.length){const [s,m,p]=Q.shift();if(m===tam&&Y.includes(s.x+','+s.y))return p;if(p.length>13)continue;for(const c of C){const n=adimla(ex,s,c);if(n.v)continue;const k=bit(n,m),a=[n.x,n.y,n.d,k].join();if(!G.has(a)){G.add(a);Q.push([n,k,p.concat(c)])}}}return null}
/* Hazır programı en az dokunuşla onar: [tuş,...] */
const ON=new WeakMap();
function onar(ex){if(ON.has(ex))return ON.get(ex);const C=ex.don?['f','l','r']:['sag','yukari','asagi','sol'],p0=(ex.prg||[]).slice(),en=ex.en||p0.length;let r=null;
 const dene=(p,t,n)=>{if(r)return;if(p.length&&calis(ex,p).son==='oldu'){r=t;return}if(!n)return;for(let i=0;i<p.length&&!r;i++){for(const c of C)if(c!==p[i])dene(p.map((x,j)=>j===i?c:x),t.concat('c'+i,c),n-1);dene(p.filter((_,j)=>j!==i),t.concat('c'+i,'sil'),n-1)}if(p.length<en)for(const c of C)dene(p.concat(c),t.concat(c),n-1)};
 if(p0.length){dene(p0,[],1);if(!r)dene(p0,[],2)}if(!r)r=p0.map(()=>'sil').concat(yolBul(ex)||['yok-1']);ON.set(ex,r);return r}
const bosDoldur=ex=>{const B=[];ex.prg.forEach((k,i)=>{if(k==null)B.push(i)});let r=null;const ara=a=>{if(r)return;if(a.length===B.length){const p=ex.prg.slice();B.forEach((b,i)=>p[b]=ex.sec[a[i]]);if(calis(ex,p).son==='oldu')r=a;return}ex.sec.forEach((_,i)=>ara(a.concat(i)))};ara([]);return r};
const OL=ex=>{const t=oku(ex),ser=ex.mod!=='canli',tep=!!ex.mod,sh=ex.iri?KISA?66:74:KISA?48:56,Y0=ser?sh+(KISA?11:16):14,ga=KISA?13:18,bos=!KISA?tep?ser?196:226:236:(tep&&ser?ex.boss?286:318:tep?316:ex.opts?214:320)-Y0-ga-(tep?72:0),c=Math.min(86,324/t.w,bos/t.h),bh=Math.max(t.h*c,KISA?80:112),x0=180-t.w*c/2,y0=Y0+(bh-t.h*c)/2,y1=Y0+bh+ga,n=ser?ex.mod==='yaz'?ex.en:ex.prg.length:0,cw=n?Math.min(ex.iri?64:46,322/n):0,ky=7+sh/2;return Object.assign({ser,tep,sh,ky,c,x0,y0,y1,n,cw,H:y1+(tep?KISA?72:78:0),kx:i=>180+(i-(n-1)/2)*cw,hx:x=>x0+(x+.5)*c,hy:y=>y0+(y+.5)*c},t)};
const SOZ={carpti:'Yol kapalıydı, robot çarptı. Hangi komutta oldu?',gecti:'Hedefin üstünden geçti. Tam orada durmalı.',eksik:'Program bitti ama robot hedefe varmadı.'};
const robotUst=`<path d="M-9 -26L-24 -54H24L9 -26Z" fill="#FFD95C" opacity=".6"/><ellipse cx="2" cy="5" rx="22" ry="20" fill="#1d1a10" opacity=".25"/><rect x="-25" y="-15" width="10" height="30" rx="4" fill="${GK.steelD}" ${S2}/><rect x="15" y="-15" width="10" height="30" rx="4" fill="${GK.steelD}" ${S2}/><path d="M0 -33L11 -17H-11Z" fill="${GK.red}" ${S2}/><rect x="-18" y="-20" width="36" height="40" rx="10" fill="${GK.olive}" ${S3}/><circle cx="-8" cy="-7" r="6" fill="${GK.gold}" stroke="${I}" stroke-width="1.500"/><circle cx="8" cy="-7" r="6" fill="${GK.gold}" stroke="${I}" stroke-width="1.500"/><path d="M-9 7Q0 14 9 7" fill="none" stroke="${GK.cream}" stroke-width="3" stroke-linecap="round"/>`;
OYN.yuru={olc:OL,yuk:ex=>OL(ex).H,ip:'Robot yalnızca verdiğin komutu yapar.',
 coz(ex){if(ex.mod==='canli')return yolBul(ex)||['yok-1'];if(ex.mod==='bos'){const r=bosDoldur(ex);return r?r.map(i=>'s'+i):['yok-1']}if(ex.mod==='yaz'){const b=yolBul(ex);return !b||b.length>ex.en?['yok-1']:onar(ex).concat('git')};return['git']},
 bas(ex){const b=basla(ex);return Object.assign(b,{p:(ex.prg||[]).slice(),px:b.x,py:b.y,pd:b.d*90,yol:[[b.x,b.y]],al:[],iz:[],i:0,a:0,t:0,j:-1,kir:-1,sn:-1,bek:0,q:[]})},
 bitti:(s,ex)=>!!s.ok&&s.t>.45,
 parmak(s,ex,m){if(s.mesgul||s.ok)return null;const g=OL(ex),X=k=>this.tx(ex,g,k),ty=g.y1+38;
  if(ex.mod==='canli'){const bas=s.x===g.r[0]&&s.y===g.r[1]&&!s.iz.length;if(!(m>=2||s.carp>1||bas&&!ex.sus))return null;const r=yolBul(ex,s,s.al);return r&&r.length?{x:X(r[0]),y:ty}:null}
  if(ex.mod==='bos'){if(m<(ex.ilk?1:2))return null;const r=bosDoldur(ex),n=ex.prg.filter((k,i)=>k==null&&s.p[i]!=null).length;return{x:X('s'+r[n]),y:ty}}
  if(m<(ex.ilk&&s.izledi?1:2)){if(ex.prg&&ex.prg.length)return s.izledi||s.sec!=null?null:{x:X('git'),y:ty};return s.p.length||ex.sus?null:{x:X(yolBul(ex)[0]),y:ty}}
  const e=Object.assign({},ex,{prg:s.p}),r=onar(e);if(!r.length)return{x:X('git'),y:ty};if(r[0][0]==='c'&&/^c\d/.test(r[0])){const i=+r[0].slice(1);return s.sec===i?{x:X(r[1]),y:ty}:{x:g.kx(i),y:g.ky+2}}return{x:X(r[0]),y:ty}},
 /* tepsideki düğmelerin yeri */
 tl(ex){return ex.mod==='bos'?ex.sec.map((_,i)=>'s'+i):ex.mod==='canli'?ex.tus||(ex.don?['l','f','r']:['sol','yukari','asagi','sag']):(ex.tus||(ex.don?['f','l','r']:['sol','yukari','asagi','sag'])).concat('sil','git')},
 tx(ex,g,k){const L=this.tl(ex),i=L.indexOf(k),n=L.length;if(ex.mod!=='yaz')return 180+(i-(n-1)/2)*(n>3?82:98);const kn=n-2,w=kn>3?52:68;return k==='git'?318:k==='sil'?16+kn*w+26:14+w/2+i*w},
 dokun(s,k,A,ex){if(s.ok)return;
  if(ex.mod==='canli'){if(s.mesgul){if(s.q.length<3)s.q.push(k);return}s.iz=[adimla(ex,s,k)];s.i=0;s.mesgul=1;return}
  if(s.mesgul)return;
  if(k==='git'){if(!s.p.length){A.de('Program boş. Önce bir komut seç.');return}this.kos(s,A,ex);return}
  if(ex.mod==='bos'){const i=s.p.indexOf(null);if(i<0)return;s.p[i]=ex.sec[+k.slice(1)];A.ses('pick');if(!s.p.includes(null)){s.mesgul=1;s.kur=.45}return}
  s.kir=-1;if(/^c\d/.test(k)){const i=+k.slice(1);s.sec=s.sec===i?null:i;A.ses('pick');if(s.sec!=null)A.de('Şimdi yerine gelecek komutu seç ya da sil.');return}
  if(k==='sil'){if(s.sec!=null)s.p.splice(s.sec,1);else s.p.pop();s.sec=null;A.ses('whoosh');return}
  if(s.sec!=null){s.p[s.sec]=k;s.sec=null;A.ses('pick');return}
  if(s.p.length>=ex.en){A.de('Kutular doldu. Karta dokunup değiştirebilirsin.');return}s.p.push(k);A.ses('pick')},
 kos(s,A,ex){const b=basla(ex),r=calis(ex,s.p);Object.assign(s,b,{px:b.x,py:b.y,pd:b.d*90,yol:[[b.x,b.y]],al:[],r,iz:r.iz,i:0,a:0,j:r.iz[0].j,kir:-1,sec:null,bek:.35,mesgul:1,izledi:1,acik:1});A.ses('on')},
 ciz(s,ex){const g=OL(ex),c=g.c,G=ex.gece,ust=G?'#2C3452':'#CFE0D6',alt=G?'#39436A':'#B8C9A9';let o=`<rect width="360" height="${g.H}" fill="${ust}"/><rect y="${f1(g.y1-34)}" width="360" height="${f1(g.H-g.y1+34)}" fill="${alt}"/>`+(G?[[18,90],[340,84],[22,170],[346,190],[12,250]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.500" fill="#fff"/>`).join(''):'')+`<rect x="${f1(g.x0+5)}" y="${f1(g.y0+9)}" width="${f1(g.w*c)}" height="${f1(g.h*c+5)}" rx="10" fill="#1d1a10" opacity=".25"/>`;
  const H=g.M;
  H.forEach((l,y)=>l.forEach((k,x)=>{const X=g.x0+x*c,Y=g.y0+y*c,renk=G?(x+y)%2?'#8791B5':'#A5AECB':(x+y)%2?'#E3D3AE':'#F6EDD6';o+=`<rect x="${f1(X+1)}" y="${f1(Y+7)}" width="${f1(c-2)}" height="${f1(c-2)}" rx="7" fill="${ton(renk,-.38)}" stroke="${I}" stroke-width="1.500"/><rect x="${f1(X+1)}" y="${f1(Y+1)}" width="${f1(c-2)}" height="${f1(c-3)}" rx="7" fill="${renk}" stroke="${I}" stroke-width="1.500"/>`}));
  o+=`<circle cx="${f1(g.hx(g.r[0]))}" cy="${f1(g.hy(g.r[1]))}" r="${f1(c*.33)}" fill="none" stroke="${GK.rust}" stroke-width="3" stroke-dasharray="6 6" opacity=".6"/><path data-a="yol" d="" fill="none" stroke="${GK.red}" stroke-width="6" stroke-dasharray="1 11" stroke-linecap="round"/>`;
  let on='';H.forEach((l,y)=>l.forEach((k,x)=>{const X=g.hx(x),Y=g.hy(y);if(k==='#'){o+=golge(X,Y+c*.3,c*.36)+`<g transform="translate(${f1(X)} ${f1(Y-1)}) scale(${(c/104).toFixed(3)})">${RES.tas()}</g>`;return}
   const r=k==='*'?ex.hedef||'yildiz':ex.esya&&ex.esya[k];if(!r)return;const bur=s.x===x&&s.y===y&&!(x===g.r[0]&&y===g.r[1]),al=k==='*'&&s.al.includes(x+','+y),z=c/(bur?230:138);
   const h=`<g transform="translate(${f1(X+(bur?c*.31:0))} ${f1(Y-(bur?c*.3:0))}) scale(${z.toFixed(3)})">${iaRes(r)}</g>`;if(bur)on+=`<circle cx="${f1(X+c*.31)}" cy="${f1(Y-c*.3)}" r="${f1(c*.24)}" fill="#FFF8EC" ${S2}/>`+h;else o+=al?`<g opacity=".25">${h}</g>`:k==='*'?`<g class="${s.mesgul?'':'ia-nab'}">${h}</g>`:h}));
  o+=`<g data-a="bot">${ex.don?`<g transform="scale(${(c/64).toFixed(3)})">${robotUst}</g>`:`<ellipse cy="${f1(c*.34)}" rx="${f1(c*.3)}" ry="${f1(c*.08)}" fill="#1d1a10" opacity=".25"/><g transform="translate(0 ${f1(c*.12)}) scale(${(c/84).toFixed(3)})">${yzBot(0,0,1,{sad:s.carpti})}</g>`}</g>${on}<g data-a="bum" opacity="0"><path d="M0 -17L5 -6L16 -8L8 0L16 8L5 6L0 17L-5 6L-16 8L-8 0L-16 -8L-5 -6Z" fill="${GK.yellow}" ${S2}/></g>`;
  if(g.ser){const w=g.n*g.cw+14;o+=`<rect x="${f1(180-w/2)}" y="10" width="${f1(w)}" height="${g.sh}" rx="13" fill="${I}" opacity=".35"/><rect x="${f1(180-w/2)}" y="7" width="${f1(w)}" height="${g.sh}" rx="13" fill="#2F2E24" ${S2}/>`;
   for(let i=0;i<g.n;i++){const x=g.kx(i),h=g.sh/2-8,k=s.p[i],cal=s.mesgul&&s.j===i&&!s.kur,kir=s.kir===i,sc=s.sec===i,yy=g.ky-(cal||sc?4:0),b=g.cw/2-2,has=i<s.p.length;
    if(!has||k==null){o+=`<g ${has&&!s.mesgul?'class="ia-nab"':''}><rect x="${f1(x-b)}" y="15" width="${f1(b*2)}" height="40" rx="8" fill="${has?'#FFF3C4':'none'}" stroke="${has?GK.ember:'#6C6856'}" stroke-width="${has?3:2}" stroke-dasharray="5 5"/>${has?yazi(x,43,'?',{s:22,c:GK.terra}):''}</g>`;continue}
    o+=`<g ${ex.mod==='yaz'?`data-k="c${i}" aria-label="${i+1}. kart: ${KAD[k]}"`:''}><rect x="${f1(x-b)}" y="${yy-h+3}" width="${f1(b*2)}" height="${h*2}" rx="8" fill="#9C8A5E"/><rect x="${f1(x-b)}" y="${yy-h}" width="${f1(b*2)}" height="${h*2}" rx="8" fill="${kir?'#F2B5A5':cal?GK.yellow:sc?'#FFF3C4':'#F3E6C6'}" stroke="${kir?GK.red:cal||sc?GK.ember:I}" stroke-width="${kir||cal||sc?4:2}"/><g transform="translate(${f1(x)} ${yy})">${ex.gizli&&!s.acik?yazi(0,8,'?',{s:22,c:GK.terra}):kom(k,Math.min(ex.iri?1.45:1,g.cw/38))}</g></g>`}}
  if(g.tep){const y=g.y1+(KISA?33:36),L=this.tl(ex);o+=L.map(k=>{const x=this.tx(ex,g,k);if(k==='git'){const on=s.p.length&&!s.mesgul;return `<g data-k="git" aria-label="Çalıştır" ${s.mesgul?'aria-disabled="true"':''}><rect x="${x-40}" y="${y-38}" width="80" height="78" fill="transparent"/><g class="${on&&(s.p.length===ex.en||ex.prg&&ex.prg.length&&!s.izledi)?'ia-nab':''}"><circle cx="${x}" cy="${y+4}" r="32" fill="${ton(GK.green,-.45)}" ${S2}/><circle cx="${x}" cy="${y-1}" r="32" fill="${on?GK.green:'#A9B49A'}" ${S3}/><path d="M${x-9} ${y-16}L${x+16} ${y-1}L${x-9} ${y+14}Z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></g></g>`}
    if(k==='sil')return tus('sil',x,y,44,52,'',{ad:'Sil',c:s.p.length?'#F2C9BC':null,kapali:!s.p.length,ic:`<path d="M-9 -9L9 9M9 -9L-9 9" stroke="${s.p.length?GK.red:'#7A715C'}" stroke-width="6" stroke-linecap="round"/>`});
    const kk=ex.mod==='bos'?ex.sec[+k.slice(1)]:k,w=ex.mod==='yaz'?(L.length>5?47:65):ex.mod==='bos'?82:L.length>3?72:84;return tus(k,x,y,w,58,ex.don&&!ex.ilk?KAD[kk]:'',{ad:KAD[kk],nab:s.sec!=null,s:w<60?11:13,ic:kom(kk,ex.don&&!ex.ilk?.92:1.25)})}).join('')}
  return o},
 hareket(svg,s,dt,A,ex){const g=OL(ex);s.t+=dt;let bx=0,by=0,zip=0,bum=0;
  if(s.mesgul){
   if(s.kur>0){s.kur-=dt;if(s.kur<=0){s.kur=0;this.kos(s,A,ex);A.yenile()}}
   else if(s.geri>0){s.geri-=dt;if(s.geri<=0)this.don(s,A,ex)}
   else if(s.bek>0)s.bek-=dt;
   else{const e=s.iz[s.i];if(!s.bs){s.bs=1;s.ox=s.px;s.oy=s.py;s.od=s.pd;A.ses(e.c==='l'||e.c==='r'?'tick':'tap')}
    s.a=Math.min(1,s.a+dt/(ex.mod==='canli'?.38:.62));const p=s.a*s.a*(3-2*s.a);
    if(e.v){const k=Math.sin(s.a*Math.PI)*.3;bx=DX[e.vd]*k;by=DY[e.vd]*k;bum=s.a>.4?1:0;if(s.a>.45&&!s.vs){s.vs=1;A.ses('thud')}}
    else{s.px=s.ox+(e.x-s.ox)*p;s.py=s.oy+(e.y-s.oy)*p;const h=e.c==='l'?-90:e.c==='r'?90:0;s.pd=s.od+h*p;if(!h)zip=Math.abs(Math.sin(p*Math.PI*2))*(ex.don?0:4)}
    if(s.a>=1){s.px=e.x;s.py=e.y;s.x=e.x;s.y=e.y;s.d=e.d;s.a=0;s.bs=0;s.vs=0;if(!e.v&&(e.x!==s.ox||e.y!==s.oy))s.yol.push([e.x,e.y]);const k=e.x+','+e.y;if(g.Y.includes(k)&&!s.al.includes(k)){s.al.push(k);if(g.Y.length>1||ex.mod)A.ses('coin')}
     if(ex.mod==='canli'){s.mesgul=0;s.iz=s.iz.slice();if(e.v)s.carp=(s.carp||0)+1;if(s.al.length===g.Y.length){s.ok=1;s.t=0;s.q=[]}else if(s.q.length)this.dokun(s,s.q.shift(),A,ex);A.yenile();return}
     s.i++;s.bek=.16;if(s.i>=s.iz.length){const son=s.r.son;s.t=0;s.carpti=son==='carpti';if(s.carpti)s.kir=e.j;if(ex.hata!=null&&A.izle)s.kir=ex.hata;s.j=-1;
      if(son==='oldu'&&ex.mod){s.ok=1;s.mesgul=0}else if(ex.mod&&!A.izle){s.geri=1.700;A.yanlis(ex.ilk?'':ex.mod==='bos'?'Olmadı. Robot nerede şaştı, gördün mü?':SOZ[son])}else s.mesgul=0}else s.j=s.iz[s.i].j;A.yenile();return}}}
  if(s.carpti)bum=1;const X=g.hx(s.px+bx),Y=g.hy(s.py+by);T(q(svg,'bot'),`translate(${f1(X)} ${f1(Y-zip)})${ex.don?` rotate(${f1(s.pd)})`:''}`);
  const sv=s.iz[Math.min(s.i,s.iz.length-1)],b=q(svg,'bum');if(b){b.setAttribute('opacity',bum&&sv&&sv.v?1:0);if(bum&&sv&&sv.v)T(b,`translate(${f1(g.hx(s.x+DX[sv.vd]*.5))} ${f1(g.hy(s.y+DY[sv.vd]*.5))}) scale(${f1(g.c/60*10)/10})`)}
  const y=q(svg,'yol');if(y)y.setAttribute('d','M'+s.yol.concat([[s.px,s.py]]).map(p=>f1(g.hx(p[0]))+' '+f1(g.hy(p[1]))).join('L'))},
 /* Yanlış programdan sonra başa dön, program dursun ki çocuk düzeltsin */
 don(s,A,ex){const b=basla(ex),kir=s.kir;Object.assign(s,b,{px:b.x,py:b.y,pd:b.d*90,yol:[[b.x,b.y]],al:[],iz:[],i:0,mesgul:0,carpti:false,geri:0,kir});if(ex.mod==='bos')s.p=ex.prg.slice();A.yenile()}};

/* ================= SIRASI ÖNEMLİ İŞLER ================= */
const IS={};
const kay=(u,a,b)=>cl((u-a)/(b-a),0,1),yum=u=>u*u*(3-2*u);
const AYAK=(e,ust)=>`M${-24-e} ${ust}V${-14}Q${-28-e} ${14+e} 0 ${14+e}H${62+e*.6}Q${86+e} ${14+e} ${82+e} ${-6}Q${76+e} ${-22-e} 50 ${-26-e}L${24+e} ${-38-e*.4}V${ust}Z`;
/* Çocuk ayağını giydirir */
IS.ayak={ad:{corap:['Çorap','corap'],ayakkabi:['Ayakkabı','ayakkabi']},dogru:['corap','ayakkabi'],kirp:[178,104,.62],
 ciz(L,u){let o=golge(182,154,88),n=0;const ay=k=>{const i=L.indexOf(k);return i<0?null:{i,p:i===L.length-1?yum(kay(u,0,.75)):1}},c=ay('corap'),a=ay('ayakkabi'),ters=c&&a&&c.i>a.i;
  const uc=p=>`translate(${f1(150+(1-p)*150)} ${f1(134-(1-p)*70)}) scale(1.1)`,cor=()=>`<g transform="${uc(c.p)}"><path d="${AYAK(ters?15:3,-62)}" fill="${GK.terra}" ${S3}/><path d="M${ters?-38:-26} -48H${ters?38:26}M${ters?-38:-26} -34H${ters?38:26}" stroke="${GK.cream}" stroke-width="7"/><path d="M${ters?66:56} ${ters?-34:-20}Q${ters?98:88} ${ters?-28:-18} ${ters?92:80} ${ters?26:14}" fill="none" stroke="${GK.cream}" stroke-width="7"/></g>`,
  pab=()=>`<g transform="${uc(a.p)}"><path d="M-32 -34Q-10 -26 26 -40L52 -30Q84 -26 92 -4V12H-34Z" fill="${GK.blue}" ${S3}/><path d="M-37 10H95V24Q95 27 90 27H-32Q-37 27 -37 22Z" fill="${GK.cream}" ${S3}/><path d="M30 -30L40 -16M44 -28L54 -14M58 -24L66 -10" stroke="${GK.cream}" stroke-width="5" stroke-linecap="round"/></g>`;
  o+=`<g transform="translate(150 134) scale(1.1)"><path d="${AYAK(0,-96)}" fill="#E8B48C" ${S3}/><path d="M58 -6q8 -2 12 4M70 -8q8 0 10 6" fill="none" stroke="#B97F57" stroke-width="3" stroke-linecap="round"/></g>`;
  if(ters)o+=pab()+cor();else o+=(c?cor():'')+(a?pab():'');
  return o+`<path d="M113 6H191L190 62H114Z" fill="${GK.olive}" ${S3}/><path d="M114 52H190" stroke="${GK.oliveL}" stroke-width="6"/>`+(ters&&c.p===1?`<g transform="translate(286 60)">${yazi(0,12,'?',{s:44,c:GK.terra})}</g>`:'')}};
/* Süt bardağa dökülür, bardak yoksa masaya */
RES.sut=()=>`<path d="M-22 -18L-12 -40H12L22 -18V40H-22Z" fill="#fff" ${S3}/><path d="M-22 -18H22M-12 -40H12" stroke="${I}" stroke-width="3"/><rect x="-22" y="0" width="44" height="22" fill="${GK.blue}" ${S2}/><path d="M0 4Q9 14 0 18Q-9 14 0 4Z" fill="#fff"/>`;
RES.bardakbos=()=>`<path d="M-24 -34H24L18 36H-18Z" fill="#B9D8E6" ${S3}/><path d="M-13 -24L-10 22" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
IS.bardak={ad:{bardak:['Bardak','bardakbos'],sut:['Süt','sut']},dogru:['bardak','sut'],kirp:[196,98,.62],
 ciz(L,u){const son=L.length-1,b=L.indexOf('bardak'),s=L.indexOf('sut'),bp=b<0?0:b===son?yum(kay(u,0,.7)):1,sp=s<0?0:s===son?u:1,var1=s>=0&&b>=0&&b<s,ak=kay(sp,.28,.8),ac=yum(kay(sp,0,.25))*(1-yum(kay(sp,.82,1)));
  let o=`<path d="M70 128V158M300 128V158" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M70 128V158M300 128V158" stroke="${GK.rust}" stroke-width="7" stroke-linecap="round"/><rect x="36" y="112" width="298" height="18" rx="6" fill="#B98A4E" ${S3}/><path d="M44 117H326" stroke="#fff" stroke-width="3" opacity=".3"/>`;
  if(s>=0&&!var1&&ak>0)o+=`<path d="M${f1(206-96*ak)} 113Q206 ${f1(113-13*ak)} ${f1(206+96*ak)} 113Q206 ${f1(113+9*ak)} ${f1(206-96*ak)} 113Z" fill="#fff" ${S2}/>`+(ak>.6?`<path d="M250 116V${f1(116+34*kay(ak,.6,1))}M232 118V${f1(118+22*kay(ak,.6,1))}" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M250 116V${f1(116+34*kay(ak,.6,1))}M232 118V${f1(118+22*kay(ak,.6,1))}" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`:'')+(ak>=1?`<ellipse cx="246" cy="164" rx="34" ry="7" fill="#fff" ${S2}/>`:'');
  if(s>=0&&ak>0&&ak<1)o+=`<path d="M206 40V${var1?f1(108-44*ak):110}" stroke="${I}" stroke-width="14" stroke-linecap="round"/><path d="M206 40V${var1?f1(108-44*ak):110}" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`;
  if(b>=0)o+=`<g transform="translate(${f1(206+(1-bp)*150)} 76)">${var1&&ak>0?`<path d="M${f1(-18-5*ak*.8)} ${f1(34-56*ak)}H${f1(18+5*ak*.8)}L18 34H-18Z" fill="#fff" ${S2}/>`:''}<path d="M-24 -34H24L18 36H-18Z" fill="#9CC6DA" fill-opacity="${var1&&ak>=1?.18:.6}" ${S3}/><path d="M-13 -24L-10 22" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`;
  if(s>=0){const x=90+(166-90)*ac,y=76+(26-76)*ac;o+=`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ac*98)}) scale(.86)">${RES.sut()}</g>`}
  return o}};
/* Kutuya koy, kapat, bağla. esya: içine giren şey. robot:1 işi robot yapar */
RES.kapak=()=>`<rect x="-42" y="-14" width="84" height="26" rx="5" fill="${GK.gold}" ${S3}/><path d="M-36 -6H36" stroke="#fff" stroke-width="4" opacity=".45"/>`;
RES.kurdele=()=>`<path d="M0 4Q-34 -30 -38 -4Q-36 18 0 4Q34 -30 38 -4Q36 18 0 4Z" fill="${GK.red}" ${S3}/><path d="M-4 8L-18 38M4 8L18 38" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M-4 8L-18 38M4 8L18 38" stroke="${GK.red}" stroke-width="7" stroke-linecap="round"/><circle cy="4" r="9" fill="${GK.red}" ${S3}/>`;
RES.bant=()=>`<circle r="34" fill="${GK.ember}" ${S3}/><circle r="17" fill="${GK.cream}" ${S3}/><path d="M24 24L44 34L36 42L12 32Z" fill="#F0B56A" ${S2}/>`;
IS.kutu={ad:{koy:['Koy',null],kapak:['Kapat','kapak'],kurdele:['Bağla','kurdele'],bant:['Bantla','bant'],bir:['Koy',null]},dogru:['koy','kapak'],kirp:[238,90,.5],
 ciz(L,u,ex){const e=ex.esya||'top',n=L.length,P=k=>{const i=L.indexOf(k);return i<0?-1:i===n-1?u:1},once=(a,b)=>{const i=L.indexOf(a),j=L.indexOf(b);return i>=0&&(j<0||i<j)},koy=P('koy'),kp=P('kapak'),bag=L.includes('bant')?'bant':'kurdele',bg=P(bag),disari=koy>=0&&kp>=0&&once('kapak','koy');
  const es=(x,y,r,z)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r||0)}) scale(${z||.62})">${iaRes(e)}</g>`,hop=n?Math.sin(kay(u,0,.4)*Math.PI)*9:0;
  let o=ex.robot?golge(62,154,34)+`<g transform="translate(62 ${f1(126-hop)}) scale(1.150)">${yzBot(0,0,1)}</g>`:'';
  o+=golge(212,154,76)+`<rect x="150" y="60" width="118" height="92" rx="5" fill="#7A5428" ${S3}/>`;
  if(koy>=0&&!disari){const p=kay(koy,0,.7);o+=es(209,-20+(116+20)*p*p-(koy>.7?Math.sin(kay(koy,.7,1)*Math.PI)*7:0))}
  o+=`<path fill-rule="evenodd" d="M150 60H268V152H150ZM164 82V140H254V82Z" fill="${GK.gold}" ${S3}/><path d="M156 66H262" stroke="#fff" stroke-width="4" opacity=".4"/>`;
  const acik=bg>=0&&(kp<0||once(bag,'kapak'));
  if(acik){const p=yum(kay(bg,0,.7));o+=bag==='bant'?`<path d="M146 ${f1(60-50*(1-p))}Q209 ${f1(60+46*p-50*(1-p))} 272 ${f1(60-50*(1-p))}" fill="none" stroke="${I}" stroke-width="20" stroke-linecap="round"/><path d="M146 ${f1(60-50*(1-p))}Q209 ${f1(60+46*p-50*(1-p))} 272 ${f1(60-50*(1-p))}" fill="none" stroke="#F0B56A" stroke-width="14" stroke-linecap="round"/>`:`<g transform="translate(0 ${f1(-90*(1-p))})"><rect x="200" y="62" width="18" height="90" fill="${GK.red}" ${S2}/><g transform="translate(209 70) scale(.6)">${RES.kurdele()}</g></g>`}
  if(kp>=0){const p=yum(kay(kp,0,.7));o+=`<g transform="translate(${f1(209)} ${f1(52-90*(1-p))}) rotate(${acik?-5:0})"><rect x="-68" y="-9" width="136" height="19" rx="5" fill="${ton(GK.gold,.12)}" ${S3}/><path d="M-60 -3H60" stroke="#fff" stroke-width="4" opacity=".45"/></g>`}
  if(bg>=0&&!acik){const p=yum(kay(bg,0,.7)),y=f1(-90*(1-p));o+=bag==='bant'?`<g transform="translate(0 ${y})"><path d="M196 43H222V92H196Z" fill="#F0B56A" ${S3}/><path d="M203 48V88" stroke="#fff" stroke-width="3" opacity=".6"/></g>`:`<g transform="translate(0 ${y})"><rect x="200" y="43" width="18" height="109" fill="${GK.red}" ${S2}/><g transform="translate(209 38) scale(.78)">${RES.kurdele()}</g></g>`}
  if(disari){const a=kay(koy,0,.35),b=kay(koy,.35,1);o+=b>0?es(209+b*106,b<.5?22-Math.sin(b*2*Math.PI)*14:22+(130-22)*Math.pow((b-.5)*2,2),['top','elma'].includes(e)?b*300:b*34):es(209,-24+46*a*a)}
  const br=P('bir');if(br>=0){const p=yum(kay(br,0,.7));o+=es(62+(1-p)*60,-30+(58+30)*p,-8*p)}
  return o}};
const isAd=(ex,k)=>{const a=IS[ex.is].ad[k];return[a[0],a[1]||ex.esya||'top']};
const isDogru=ex=>ex.dogru||IS[ex.is].dogru,ayni=(a,b)=>a.length===b.length&&a.every((k,i)=>String(k).replace(/2$/,'')===String(b[i]).replace(/2$/,''));
const SL=ex=>{const n=ex.mod==='bos'||!ex.mod?ex.prg.length:isDogru(ex).length,cw=Math.min(62,336/n);return{n,cw,kx:i=>180+(i-(n-1)/2)*cw}};
/* Ölçüler: h2 kartın yarı boyu, ust sahnenin üstü, z sahnenin ölçeği, B tepsinin başladığı yer */
const SG=ex=>{const n=ex.mod?OYN.sirayap.L(ex).length:0,iki=n>4,h2=KISA?20:24,ust=h2*2+26,tep=!n?0:iki?KISA?106:142:KISA?90:100,H=!n?KISA?ex.opts?226:250:250:KISA?iki?ex.boss?284:326:306:250+tep,B=H-tep;return{n,iki,h2,ust,H,B,z:(B-ust)/176}};
/* tepsi: 4 karta kadar tek sıra, fazlası üçerli iki sıra. j kartların sayısına eşitse çalıştır düğmesi */
const YR=(ex,j)=>{const {n,iki,B}=SG(ex),g=ex.mod==='yaz';if(!iki){const m=n+(g?1:0),d=m>4?68:m>3?78:98;return{x:180+(j-(m-1)/2)*d,y:B+42,w:d-8,h:KISA?78:84,z:m>4?.56:m>3?.62:KISA?.62:.68,s:m>4?12.5:14}}const d=KISA?52:70;return j===n?{x:322,y:B+d*.5+33}:{x:54+(j%3)*92,y:B+(KISA?25:34)+Math.floor(j/3)*d,w:84,h:KISA?45:60,z:KISA?.33:.42,s:KISA?11.5:12.5}};
OYN.sirayap={yuk:ex=>SG(ex).H,ip:'Adımlar soldan sağa sırayla yapılır.',
 L:ex=>ex.mod==='bos'?ex.sec:ex.kart||[...isDogru(ex)],
 coz(ex){const D=isDogru(ex),K=this.L(ex);if(ex.mod==='bos')return ex.prg.map((k,i)=>k==null?'e'+K.findIndex(x=>ayni([x],[D[i]])):null).filter(Boolean);const kul=new Set();return D.map(k=>{const i=K.findIndex((x,i)=>!kul.has(i)&&ayni([x],[k]));kul.add(i);return'e'+i}).concat(ex.mod==='yaz'?'git':[])},
 bas(ex){const n=ex.mod?this.L(ex).length:0;let o=ex.mod?iaKaris(n):[];if(n>1&&o.every((v,i)=>v===i))o=o.slice(1).concat(0);return{p:(ex.prg||[]).slice(),kul:[],ord:o,L:[],u:1,i:-1,t:0,bek:0}},
 bitti:s=>!!s.ok&&s.t>.7,
 parmak(s,ex,m){if(s.mesgul||s.ok)return null;const K=this.L(ex),D=isDogru(ex),n=K.length,yer=i=>{const p=YR(ex,s.ord.indexOf(i));return{x:p.x,y:p.y+4}};if(ex.mod==='bos')return m<2?null:yer(+this.coz(ex)[0].slice(1));if(m<2)return null;
  if(ex.mod==='yaz'){const b=s.p.findIndex((k,i)=>!ayni([k],[D[i]]));if(b>=0&&s.p[b]!=null)return{x:SL(ex).kx(b),y:36};if(s.p.filter(Boolean).length===D.length)return YR(ex,n)}
  const bs=s.p.indexOf(null),h=D[ex.mod==='yaz'?bs<0?s.p.length:bs:s.L.length],i=K.findIndex((x,i)=>!s.kul.includes(i)&&ayni([x],[h]));return i<0?null:yer(i)},
 dokun(s,k,A,ex){if(s.ok)return;if(s.mesgul)return;const K=this.L(ex);
  if(k==='git'){const n=ex.mod==='yaz'?isDogru(ex).length:0;if(s.p.filter(Boolean).length<n){A.de('Önce bütün adımları şeride diz.');return}s.L=[];s.i=0;s.mesgul=1;s.bek=.3;s.u=1;A.ses('on');return}
  if(k[0]==='c'){const i=+k.slice(1);if(s.p[i]==null)return;s.p[i]=null;s.kul[i]=null;A.ses('whoosh');return}
  const i=+k.slice(1);if(ex.mod==='bos'){const b=s.p.indexOf(null);if(b<0)return;s.p[b]=K[i];s.kul.push(i);A.ses('pick');if(!s.p.includes(null)){s.L=[];s.i=0;s.mesgul=1;s.bek=.5}return}
  if(s.kul.includes(i))return;const b=s.p.indexOf(null),j=b<0?s.p.length:b;s.kul[j]=i;s.p[j]=K[i];A.ses('pick');if(ex.mod==='canli'){s.i=s.p.length-1;s.mesgul=1;s.bek=0}},
 ciz(s,ex){const g=SL(ex),{h2,ust,H,z}=SG(ex),zem=f1(ust+148*z),t=!!ex.mod,w=g.n*g.cw+12;let o=`<rect width="360" height="${H}" fill="#F1E2BF"/><rect x="26" y="96" width="70" height="8" rx="3" fill="#E0C78F"/><rect x="286" y="88" width="50" height="42" rx="6" fill="#D6E9EA" stroke="#D9BE86" stroke-width="5"/><rect y="${zem}" width="360" height="${f1(H-zem)}" fill="#C99E6C"/><path d="M0 ${zem}H360" stroke="${I}" stroke-width="3"/><path d="M0 ${+zem+4}H360" stroke="#fff" stroke-width="3" opacity=".28"/><svg x="0" y="${ust}" width="360" height="${f1(200*z)}" viewBox="0 0 360 200"><g data-a="is"></g></svg>`;
  o+=`<rect x="${f1(180-w/2)}" y="7" width="${w}" height="${h2*2+16}" rx="13" fill="#2F2E24" ${S2}/>`;
  for(let i=0;i<g.n;i++){const x=g.kx(i),k=s.p[i],b=g.cw/2-2,cal=s.mesgul&&s.i===i&&s.bek<=.3,has=i<s.p.length,y=h2+(cal?11:15);if(k==null){o+=`<g class="${has?'ia-nab':''}"><rect x="${f1(x-b)}" y="15" width="${f1(b*2)}" height="${h2*2}" rx="8" fill="${has?'#FFF3C4':'none'}" stroke="${has?GK.ember:'#6C6856'}" stroke-width="${has?3:2}" stroke-dasharray="5 5"/>${has?yazi(x,h2+24,'?',{s:26,c:GK.terra}):''}</g>`;continue}
   o+=`<g ${ex.mod==='yaz'&&!s.mesgul?`data-k="c${i}" aria-label="${i+1}. adım: ${esc(isAd(ex,k)[0])}, geri al"`:''}><rect x="${f1(x-b)}" y="${y-h2+3}" width="${f1(b*2)}" height="${h2*2}" rx="8" fill="#9C8A5E"/><rect x="${f1(x-b)}" y="${y-h2}" width="${f1(b*2)}" height="${h2*2}" rx="8" fill="${cal?GK.yellow:'#F3E6C6'}" stroke="${cal?GK.ember:I}" stroke-width="${cal?4:2}"/><g transform="translate(${f1(x)} ${y}) scale(${f1(Math.min(h2/52,g.cw/112)*100)/100})">${iaRes(isAd(ex,k)[1])}</g></g>`}
  if(t){const K=this.L(ex),n=K.length;o+=s.ord.map((i,j)=>{if(s.kul.includes(i))return '';const a=isAd(ex,K[i]),p=YR(ex,j);return tus('e'+i,p.x,p.y,p.w,p.h,ex.ilk?'':a[0],{ad:a[0],s:p.s,ic:`<g transform="translate(0 ${ex.ilk?0:p.h<70?-3:-5}) scale(${ex.ilk?p.z+.04:p.z})">${iaRes(a[1])}</g>`})}).join('');
   if(ex.mod==='yaz'){const {x,y}=YR(ex,n),on=s.p.filter(Boolean).length===g.n&&!s.mesgul;o+=`<g data-k="git" aria-label="Çalıştır"><rect x="${x-34}" y="${y-38}" width="68" height="78" fill="transparent"/><g class="${on?'ia-nab':''}"><circle cx="${x}" cy="${y+4}" r="28" fill="${ton(GK.green,-.45)}" ${S2}/><circle cx="${x}" cy="${y-1}" r="28" fill="${on?GK.green:'#A9B49A'}" ${S3}/><path d="M${x-8} ${y-14}L${x+14} ${y-1}L${x-8} ${y+12}Z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></g></g>`}}
  return o},
 hareket(svg,s,dt,A,ex){s.t+=dt;const G=q(svg,'is'),koy=()=>{if(G)G.innerHTML=IS[ex.is].ciz(s.L,s.u,ex)};
  if(s.mesgul){if(s.geri>0){s.geri-=dt;if(s.geri<=0){s.L=[];s.u=1;s.mesgul=0;s.i=-1;if(ex.mod==='canli'){s.p=[];s.kul=[]}else if(ex.mod==='bos'){s.p=ex.prg.slice();s.kul=[]}A.yenile();return}}
   else if(s.bek>0){const b=s.bek;s.bek-=dt;if(b>.3&&s.bek<=.3)A.yenile()}
   else{if(s.L.length<=s.i){s.L.push(s.p[s.i]);s.u=0;A.ses('whoosh')}s.u=Math.min(1,s.u+dt/(ex.is==='bardak'&&s.p[s.i]==='sut'?1.5:1));
    if(s.u>=1){A.ses('thud');const son=s.i>=(ex.mod==='canli'?isDogru(ex).length:s.p.length)-1;
     if(son){s.t=0;if(!ex.mod||A.izle)s.mesgul=0;else if(ayni(s.p,isDogru(ex))){s.ok=1;s.mesgul=0;A.ses('coin')}else{s.geri=2.300;const z=IS[ex.is].soz;A.yanlis(ex.ilk?'':(z&&z(s.p.slice())||'Sıra karıştı.')+(ex.mod==='yaz'?' Karta dokun, geri al.':''))}}else if(ex.mod==='canli')s.mesgul=0;else{s.i++;s.bek=.3}A.yenile();return}}}
  if(s.mesgul||!G||!G.firstChild)koy()}};
RES.sonuc=v=>{const [a,b,e]=String(v).split('/'),t=IS[a],[x,y,z]=t.kirp;return `<g transform="scale(${z}) translate(${-x} ${-y})">${t.ciz(b?b.split(','):[],1,{is:a,esya:e})}</g>`};

/* ================= YARDIMCILAR ================= */
/* Tahmin: 'robot nerede durur?' Kareler [x,y,'Ad'] olarak verilir, cevap sahne kodundan bulunur */
const nerede=(q,ex,K,neden,ek)=>{const e=Object.assign({t:'sor',q,sahne:'yuru',oynat:['git'],neden},ex),g=OL(e),r=calis(e,e.prg),a=K.findIndex(k=>k[0]===r.x&&k[1]===r.y);if(a<0)throw new Error('nerede: cevap karelerde yok: '+q);return Object.assign(e,{yer:K.map(k=>[g.hx(k[0]),g.hy(k[1]),k[2],Math.max(24,g.c*.47)]),a,sure:r.iz.length*800+800},ek)};
/* Tahmin: 'hangi kart?' Şeritteki kartlara dokunulur */
const hangiKart=(q,ex,a,neden,ek)=>{const e=Object.assign({t:'sor',q,sahne:'yuru',oynat:['git'],neden,a,hata:a,iri:1},ex),g=OL(e),r=calis(e,e.prg);return Object.assign(e,{yer:e.prg.map((k,i)=>[g.kx(i),g.ky,`${i+1}. kart: ${KAD[k]}`,28]),sure:r.iz.length*800+800},ek)};
const bak=(q,ex,opts,a,neden,ek)=>Object.assign({t:'sor',q,sahne:'yuru',oynat:['git'],opts,a,neden,sure:calis(ex,ex.prg).iz.length*800+800},ex,ek);
window.YUR={IS,calis,yolBul,nerede,hangiKart,bak,kay,yum};

/* ================= DERSLER ================= */
const EH=[['evet','Evet'],['hayir','Hayır']],KL={ilk:1};
const y=(q,o)=>Object.assign({t:'oyna',q,sahne:'yuru'},o),isl=(q,o)=>Object.assign({t:'oyna',q,sahne:'sirayap'},o);
const son=(q,is,p,opts,a,neden,o)=>Object.assign({t:'sor',q,sahne:'sirayap',is,prg:p,opts,a,oynat:['git'],sure:p.length*(is==='bardak'?1650:1350)+400,neden},o);
const yk=(ad,p,o,pr)=>({t:'kelime',ad,p,sahne:'yuru',...o,oynat:['git'],sure:pr*800+900});

dersYaz('yi1',{v:2,is:'Oklarla robotu yürütelim!',ogren:[['ok:sag','Ok yolu gösterir'],['dizi:sag','Bir ok, bir adım']],ex:[
 y('Oka dokun, robot yürüsün!',{mod:'canli',harita:['R.*'],tus:['sag']}),
 y('Yıldız yukarıda. Robotu götür!',{mod:'canli',harita:['*','.','R'],tus:['asagi','yukari']}),
 nerede('Robot hangisine gider?',{harita:['.a.','.Rb','...'],esya:{a:'elma',b:'top'},prg:['sag']},[[1,0,'Elma'],[2,1,'Top']],'Ok sağı gösteriyor. Robot sağa gitti.'),
 yk('Ok','Robot, okun gösterdiği yere gider.',{harita:['...','.R.','...'],prg:['yukari']},1),
 nerede('Şimdi hangisine gider?',{harita:['.a.','bR.','.c.'],esya:{a:'elma',b:'top',c:'cicek'},prg:['asagi']},[[1,0,'Elma'],[0,1,'Top'],[1,2,'Çiçek']],'Ok aşağıyı gösteriyor.'),
 y('Elmaya götüren oku seç!',{mod:'bos',harita:['*..','.R.','..a'],hedef:'elma',esya:{a:'top'},prg:[null,'sol'],sec:['asagi','yukari']}),
 nerede('Tek ok var. Nerede durur?',{harita:['Rab'],esya:{a:'top',b:'elma'},prg:['sag']},[[1,0,'Top'],[2,0,'Elma']],'Bir ok, bir adım.'),
 yk('Adım','Bir ok, bir adım demek.',{harita:['R..'],prg:['sag','sag']},2),
 nerede('İki ok var. Nerede durur?',{harita:['Rabc'],esya:{a:'top',b:'elma',c:'cicek'},prg:['sag','sag']},[[1,0,'Top'],[2,0,'Elma'],[3,0,'Çiçek']],'İki ok, iki adım.'),
 y('Taşın yanından geç!',{mod:'canli',harita:['R#*','...'],sus:1}),
 {t:'sec',q:'Robot aşağı insin. Hangi ok?',kart:[['ok:yukari','Yukarı'],['ok:asagi','Aşağı'],['ok:sol','Sola']],a:1,tip:'Okun ucu nereye bakıyor?'},
 y('Taşlara çarpma, yıldızı al!',{boss:true,mod:'canli',sus:1,harita:['R.#*','#...','....']})]});

dersYaz('yi2',{v:2,is:'Önce ne, sonra ne?',ogren:[['corap','Önce'],['ayakkabi','Sonra'],['dizi:yukari,sag','Sıra']],ex:[
 isl('Ayağı giydir!',{mod:'canli',is:'ayak',tip:'Çorap içeride kalır.'}),
 son('Sırayı karıştırdık. Ne olur?','ayak',['ayakkabi','corap'],[['sonuc:ayak/corap,ayakkabi','Çorap içeride'],['sonuc:ayak/ayakkabi,corap','Çorap dışarıda']],1,'Çorap ayakkabının üstünde kaldı!'),
 {t:'kelime',ad:'Sıra',p:'Önce biri, sonra öteki.',sahne:'sirayap',is:'ayak',prg:['corap','ayakkabi'],oynat:['git'],sure:3100},
 son('Önce süt dökülürse ne olur?','bardak',['sut','bardak'],[['sonuc:bardak/bardak,sut','Bardak dolar'],['sonuc:bardak/sut,bardak','Masaya dökülür']],1,'Bardak yoktu, süt döküldü.'),
 isl('Anka süt istiyor. Hazırla!',{mod:'canli',is:'bardak',tip:'Süt neyin içine dökülür?'}),
 son('Önce topu koyduk. Ne olur?','kutu',['koy','kapak'],[['sonuc:kutu/koy,kapak','Top içeride'],['sonuc:kutu/kapak,koy','Top dışarıda']],0,'Top girdi, sonra kapak kapandı.'),
 {t:'sira',q:'Çiçek nasıl büyür?',kart:[['tohum','Tohum'],['filiz','Filiz'],['cicek','Çiçek']],tip:'En önce toprağa ne konur?'},
 bak('Yıldıza varır mı?',{harita:['.*','R#'],prg:['yukari','sag']},EH,0,'Önce yukarı, sonra sağa. Yol açık!',{sabit:1}),
 bak('Okların sırası değişti. Varır mı?',{harita:['.*','R#'],prg:['sag','yukari']},EH,1,'Önce sağa gitti, taşa çarptı.',{sabit:1}),
 y('Önce hangi ok, sonra hangisi?',{mod:'bos',harita:['R#','.*'],prg:[null,null],sec:['sag','asagi']}),
 isl('Hediyeyi hazırla!',{boss:true,mod:'yaz',is:'kutu',dogru:['koy','kapak','kurdele'],esya:'araba:y',tip:'Kurdele en sona kalır.'})]});

dersYaz('yi3',{v:2,is:'Okları diz, robot kendi yürüsün!',ogren:[['dizi:sag,sag,yukari','Program'],['robot','Robot sırayla yapar']],ex:[
 y('Okları diz, sonra çalıştır!',{mod:'yaz',en:2,harita:['R.*'],tus:['yukari','sag']}),
 nerede('Robot hangisine varır?',{harita:['.a','..','Rb'],esya:{a:'elma',b:'top'},prg:['yukari','yukari','sag']},[[1,0,'Elma'],[1,2,'Top']],'Okları sırayla yaptı, elmaya vardı.'),
 yk('Program','Robotun sırayla yaptığı komutlar.',{harita:['..*','R..'],prg:['sag','sag','yukari']},3),
 y('Yıldıza giden programı yap!',{mod:'yaz',en:3,harita:['.*','..','R.'],tus:['yukari','asagi','sag']}),
 nerede('Robot hangisine varır?',{harita:['a.b','.R.','c..'],esya:{a:'elma',b:'top',c:'cicek'},prg:['asagi','sol']},[[0,0,'Elma'],[2,0,'Top'],[0,2,'Çiçek']],'Önce aşağı, sonra sola gitti.'),
 y('Eksik oku bul!',{mod:'bos',harita:['..*','R..'],prg:['sag',null,'sag'],sec:['asagi','yukari','sol']}),
 {t:'sor',q:'Yıldıza hangi program götürür?',sahne:'yuru',harita:['R.','#.','.*'],prg:['sag','asagi','asagi'],gizli:1,opts:[['dizi:sag,asagi,asagi','Önce sağa'],['dizi:asagi,asagi,sag','Önce aşağı']],a:0,oynat:['git'],sure:3200,neden:'Aşağıda taş var. Önce sağa gitmeli.'},
 y('Taşa çarpma!',{mod:'yaz',en:4,harita:['R#*','...'],sus:1}),
 bak('Robot yıldıza varır mı?',{harita:['..*','R#.'],prg:['yukari','sag']},EH,1,'Bir ok eksik, yolda kaldı.',{sabit:1}),
 y('Bir ok daha ekle!',{mod:'yaz',en:3,harita:['..*','R#.'],prg:['yukari','sag'],sus:1}),
 y('Yanlış oku bul, değiştir!',{mod:'yaz',harita:['.#.','R.*','...'],prg:['sag','yukari'],sus:1,en:2,tip:'Çalıştır, nerede şaştığına bak.'}),
 y('Uzun yolu programla!',{boss:true,mod:'yaz',en:6,sus:1,harita:['..#*','.#..','R...']})]});

dersYaz('yig',{v:2,gorev:{h:'Yıldızları topla',p:'Yıldızlar yere düştü. Robotla hepsini bul, gökyüzüne geri ver.',son:'Yıldızlar yerine döndü. Gökyüzü yine parlıyor!'},is:'Düşen yıldızları toplayalım!',ogren:[['ok:sag','Oklar'],['corap','Sıra'],['dizi:sag,sag,yukari','Program']],ex:[
 y('İlk yıldızı al!',{mod:'canli',gece:1,sus:1,harita:['#..*','R.#.']}),
 nerede('Hangi yıldızı alır?',{gece:1,harita:['a..','.R.','..b'],esya:{a:'yildiz',b:'yildiz'},prg:['sag','asagi']},[[0,0,'Üstteki yıldız'],[2,2,'Alttaki yıldız']],'Önce sağa, sonra aşağı gitti.'),
 y('Eksik oku bul!',{mod:'bos',gece:1,harita:['*..','#.R'],prg:['yukari','sol',null],sec:['asagi','sol','sag']}),
 isl('Yıldızı kutuya sakla!',{mod:'canli',is:'kutu',esya:'yildiz',tip:'Kapak kapalıysa yıldız girmez.'}),
 bak('Yıldıza varır mı?',{gece:1,harita:['R#*','...'],prg:['sag','sag']},EH,1,'Yolda taş var. Önce aşağı inmeli.',{sabit:1}),
 y('Şimdi doğru programı yap!',{mod:'yaz',gece:1,sus:1,en:4,harita:['R#*','...']}),
 y('Yanlış oku bul, değiştir!',{mod:'yaz',gece:1,sus:1,harita:['...','.#*','R..'],prg:['sag','sag','asagi'],en:3,tip:'Çalıştır, nerede şaştığına bak.'}),
 {t:'sira',q:'Robot ne yapar? Sırayla dokun.',kart:[['dizi:sag,sag','Program çalışır'],['robot','Robot yürür'],['yildiz','Yıldızı alır']],tip:'Robot önce komut ister.'},
 y('Son iki yıldızı da topla!',{boss:true,mod:'yaz',gece:1,sus:1,en:5,harita:['..#*','.#..','R.*.'],tip:'Önce yakındakini al.'})]});

kupaYaz('yi0',[
 {t:'sec',q:'Hangisi sağa gösteriyor?',kart:[['ok:sag','Sağa'],['ok:sol','Sola'],['ok:yukari','Yukarı']],a:0},
 nerede('Robot hangisine varır?',{harita:['..a','R..','.b.'],esya:{a:'elma',b:'top'},prg:['asagi','sag']},[[2,0,'Elma'],[1,2,'Top']],'Önce aşağı, sonra sağa gitti.'),
 {t:'sec',q:'Önce hangisi giyilir?',kart:[['corap','Çorap'],['ayakkabi','Ayakkabı']],a:0},
 bak('Yıldıza varır mı?',{harita:['.*','R#'],prg:['sag','yukari']},EH,1,'Taşa çarptı. Önce yukarı gitmeli.',{sabit:1}),
 son('Önce kapağı kapattık. Ne olur?','kutu',['kapak','koy'],[['sonuc:kutu/koy,kapak/elma','Elma içeride'],['sonuc:kutu/kapak,koy/elma','Elma dışarıda']],1,'Kapak kapalı, elma giremedi.',{esya:'elma'}),
 nerede('Robot nerede durur?',{harita:['Rabc'],esya:{a:'elma',b:'top',c:'cicek'},prg:['sag','sag','sag']},[[1,0,'Elma'],[2,0,'Top'],[3,0,'Çiçek']],'Her ok bir adım.')]);
})();
