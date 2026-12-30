/* #BilimKıvılcımı · Yazılım 2. ünite (u2, Döngüler): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Dört sahne aynı program şeridini kullanır. Döngü, kartları saran çerçevedir, rozetinde tekrar sayısı yazar.
   balonpompa pompala kartı balonu şişirir. Az gelirse yerde kalır, fazla gelirse patlar. {cizgi:7}
   dongu      robot bahçesi: f ileri, l sola dön, r sağa dön, s sula. {harita, yon, ev?:1 (turun sonunda eve dönmeli), sayac?:1}
              R robot, * hedef, # taş, o göl, c susuz çiçek (kareye gelince sulanır)
   dondurma   k külah, t top, v vişne. Külahtan önce gelen top masaya düşer. Sipariş, dogru programının sonucudur.
   halay      sag, sol, vur, mendil. Hedef dans, dogru programının açılımıdır.
   Ortak alanlar: prg:['k',[3,'t'],null] (iç dizi döngüdür, ilk sayı tekrar) · dogru: aynı biçimde çözüm
     mod yok  izleme: 'git' ile çalışır (sor ve kelime için).
     canli    her dokunuşta bir kart çalışır (tus:['f','s'])
     yaz      null yuvalar sec kartlarıyla dolar, ay:1 ise tekrar sayısı − ve + ile değişir, tasi:1 ise dokunulan kart çerçeveye girer ya da çıkar.
   RES: dng:4,f,r (döngü rozeti ve kartları) · dond:ttt,tv (külahlar) · iz:kare|duz|merdiven · dans:sag|sol|vur|mendil */
'use strict';
(function(){
const {I,S2,S3,cl,f1,ton,q,yazi,golge,blok,dunya,tus,etiket}=OC,{kay,yum}=YUR;
const KISA=Math.max(innerWidth,innerHeight)/Math.min(innerWidth,innerHeight)<2.1;
const DX=[0,1,0,-1],DY=[-1,0,1,0],MAVI=GK.blue,TURUNCU='#B9652F';

/* ================= RESİMLER ================= */
const cz=d=>`<path d="${d}" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
const TOPR=['#F4A6B4','#FFF3D2','#A9CB83','#B98A5E'];
const topc=(x,y,r,i)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${TOPR[i%4]}" ${S2}/><path d="M${f1(x-r*.55)} ${f1(y-r*.35)}Q${f1(x-r*.3)} ${f1(y-r*.75)} ${f1(x+r*.1)} ${f1(y-r*.7)}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
const visne=(x,y,r)=>`<path d="M${f1(x)} ${f1(y-r*.6)}q${f1(r*.2)} ${f1(-r*1.3)} ${f1(r*1.2)} ${f1(-r*1.7)}" fill="none" stroke="${GK.green}" stroke-width="3" stroke-linecap="round"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="#C4262E" ${S2}/><circle cx="${f1(x-r*.35)}" cy="${f1(y-r*.35)}" r="${f1(r*.25)}" fill="#fff"/>`;
const kulah=(x,y,h)=>`<path d="M${f1(x-h*.38)} ${f1(y-h)}H${f1(x+h*.38)}L${f1(x)} ${f1(y)}Z" fill="#E2AE62" ${S2}/><path d="M${f1(x-h*.2)} ${f1(y-h+2)}L${f1(x+h*.1)} ${f1(y-h*.3)}M${f1(x+h*.2)} ${f1(y-h+2)}L${f1(x-h*.1)} ${f1(y-h*.3)}" stroke="#B57F35" stroke-width="2.500" stroke-linecap="round"/>`;
RES.kulah=()=>kulah(0,38,70);RES.dtop=()=>topc(0,0,32,0);RES.visne=()=>visne(-4,12,23);
RES.damla=()=>`<path d="M0 -38Q30 0 24 18Q18 36 0 36Q-18 36 -24 18Q-30 0 0 -38Z" fill="#5FA6D0" ${S3}/><path d="M-11 14Q-10 24 0 26" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
RES.hava=()=>`<path d="M-2 -40V-12M-22 -40H18" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M-22 -40H18" stroke="${GK.red}" stroke-width="7" stroke-linecap="round"/><path d="M-2 -34V-12" stroke="${GK.steel}" stroke-width="6"/><rect x="-14" y="-16" width="24" height="50" rx="5" fill="${GK.ember}" ${S3}/><path d="M-26 37H22" stroke="${I}" stroke-width="9" stroke-linecap="round"/><path d="M12 24Q42 26 38 -4" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`;
RES.balon=()=>`<path d="M-12 14L-8 30H8L12 14Z" fill="none" ${S2}/><path d="M0 -44C38 -44 36 -6 10 16H-10C-36 -6 -38 -44 0 -44Z" fill="${GK.red}" ${S3}/><path d="M0 -44C14 -40 14 -4 4 16H-4C-14 -4 -14 -40 0 -44Z" fill="${GK.gold}" ${S2}/><rect x="-11" y="28" width="22" height="16" rx="3" fill="#B98A4E" ${S3}/>`;
RES.mendil=()=>`<path d="M-30 -20Q-6 -38 10 -22T36 -26Q40 2 26 22Q8 10 -8 24T-34 20Q-26 0 -30 -20Z" fill="${GK.red}" ${S3}/>${[[-14,-10],[8,-8],[-12,8],[14,8]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#fff"/>`).join('')}`;
const DANS={sag:['Sağa adım','#E9A35B',cz('M-10 0H9M2 -8L10 0L2 8')],sol:['Sola adım','#8FBBD6',cz('M10 0H-9M-2 -8L-10 0L-2 8')],vur:['Ayak vur','#E58A78',`<path d="M-7 -13H4V0L13 4V10H-7Z" fill="${I}"/><path d="M-12 14H14" stroke="${I}" stroke-width="3.500" stroke-linecap="round"/>`],mendil:['Mendil salla','#C7D9A4',`<g transform="scale(.33)">${RES.mendil()}</g>`]};
RES.dans=v=>{const d=DANS[v||'sag'];return `<rect x="-36" y="-36" width="72" height="72" rx="16" fill="${d[1]}" ${S3}/><g transform="scale(2.1)">${d[2]}</g>`};
/* Kartın adı ve 30 birimlik resmi */
const K={f:['İleri',cz('M0 12V-10M-8 -3L0 -12L8 -3')],l:['Sola dön',cz('M9 12V1Q9 -6 2 -6H-9M-3 -13L-10 -6L-3 1')],r:['Sağa dön',cz('M-9 12V1Q-9 -6 -2 -6H9M3 -13L10 -6L3 1')],s:['Sula',`<g transform="scale(.4)">${RES.damla()}</g>`],
 p:['Pompala',`<g transform="translate(0 1) scale(.36)">${RES.hava()}</g>`],k:['Külah',`<g transform="scale(.42)">${RES.kulah()}</g>`],t:['Top',`<g transform="scale(.46)">${RES.dtop()}</g>`],v:['Vişne',`<g transform="scale(.44)">${RES.visne()}</g>`]};
Object.keys(DANS).forEach(k=>K[k]=[DANS[k][0],DANS[k][2],DANS[k][1]]);
const rozet=(x,y,r,t,o)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${o&&o.f||'#FFF8EC'}" stroke="${o&&o.st||I}" stroke-width="${o&&o.st?4:2}"/><path d="M${f1(x-r*.62)} ${f1(y-r*1.02)}A${f1(r*1.2)} ${f1(r*1.2)} 0 0 1 ${f1(x+r*.86)} ${f1(y-r*.84)}" fill="none" stroke="${GK.yellow}" stroke-width="3.500" stroke-linecap="round"/><path d="M${f1(x+r*.92)} ${f1(y-r*1.32)}l1.500 9l-9 -1.500Z" fill="${GK.yellow}" stroke="${GK.yellow}" stroke-width="2" stroke-linejoin="round"/>${yazi(f1(x),f1(y+(String(t).length>2?4.7:6)),t,{s:String(t).length>2?13:17})}`;
RES.dng=v=>{const [n,...L]=String(v||'3,f').split(','),w=Math.min(24,56/L.length),W=34+L.length*w+6,x=-W/2;return `<rect x="${f1(x)}" y="-22" width="${f1(W)}" height="44" rx="11" fill="${MAVI}" ${S3}/>${rozet(x+18,2,12.5,n)}`+L.map((k,i)=>`<rect x="${f1(x+34+i*w)}" y="-15" width="${f1(w-2)}" height="30" rx="5" fill="${K[k][2]||'#F3E6C6'}"/><g transform="translate(${f1(x+33+(i+.5)*w)} 0) scale(${(w/32).toFixed(2)})">${K[k][1]}</g>`).join('')};
RES.yoliz=v=>{const d={duz:'M-38 0H36',kare:'M-26 26V-26H26V26H-20',merdiven:'M-38 34V12H-14V-10H10V-32H34'}[v||'duz'];return `<path d="${d}" fill="none" stroke="${I}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${GK.red}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`};

/* ================= PROGRAM ŞERİDİ ================= */
const LP=Array.isArray,kop=p=>JSON.parse(JSON.stringify(p)),al=(p,y)=>y.split('_').reduce((a,i)=>a[+i],p),koy=(p,y,v)=>{const a=y.split('_'),i=+a.pop();(a.length?al(p,a.join('_')):p)[i]=v};
/* Bütün kartlar ve döngüler, soldan sağa: [yol, değer] */
const gez=(p,f,on,b)=>p.forEach((k,i)=>{if(b&&!i)return;const y=on==null?String(i):on+'_'+i;f(y,k);if(LP(k))gez(k,f,y,1)});
/* Programı aç: çalışacak kartların sırası, her birinin hangi turda olduğu */
const ac=p=>{const o=[],git=(L,on,tur,b)=>L.forEach((k,i)=>{if(b&&!i)return;const y=on==null?String(i):on+'_'+i;if(LP(k)){for(let t=1;t<=k[0]&&o.length<90;t++)git(k,y,Object.assign({},tur,{[y]:t}),1)}else if(k!=null)o.push({k,y,tur})});git(p,null,{});return o};
const derin=p=>p.reduce((m,k)=>LP(k)?Math.max(m,1+derin(k.slice(1))):m,0);
function serit(p){const ch=KISA?32:38,md=Math.max(1,derin(p)),BW=40,PD=6;let nk=0,nd=0;gez(p,(y,k)=>LP(k)?nd++:nk++);const cw=Math.min(46,(338-nd*(BW+PD+4))/nk),C=[],D=[];
 const diz=(L,on,x,d,b)=>{L.forEach((k,i)=>{if(b&&!i)return;const y=on==null?String(i):on+'_'+i;if(LP(k)){const e={y,x,d,n:k[0]};D.push(e);x=diz(k,y,x+BW+2,d+1,1)+PD-2;e.w=x-e.x;x+=2}else{C.push({y,k,x:x+cw/2});x+=cw}});return x};
 const W=diz(p,null,0,0),of=180-W/2;C.forEach(c=>c.x+=of);D.forEach(c=>{c.x+=of;c.bx=c.x+BW/2+1});const h=ch+12*md+10;return{C,D,W,x:of,h,ch,cw,md,cy:7+h/2}}
function seritCiz(s,ex){const g=serit(s.p),a=s.mesgul&&!s.geri?s.st[s.j]:null,duz=ex.mod==='yaz';let o=`<rect x="${f1(g.x-7)}" y="10" width="${f1(g.W+14)}" height="${g.h}" rx="14" fill="${I}" opacity=".35"/><rect x="${f1(g.x-7)}" y="7" width="${f1(g.W+14)}" height="${g.h}" rx="14" fill="#2F2E24" ${S2}/>`;
 g.D.forEach(d=>{const h=g.ch+12*(g.md-d.d)-(g.md>1&&d.d===0?0:2),on=a&&a.tur[d.y],sc=ex.ay&&!s.mesgul&&!s.ok&&s.ds===d.y,r=Math.min(15,g.ch*.41);o+=`<rect x="${f1(d.x)}" y="${f1(g.cy-h/2)}" width="${f1(d.w)}" height="${h}" rx="11" fill="${d.d?TURUNCU:MAVI}" stroke="${on?GK.yellow:'#FBF6EA'}" stroke-width="${on?3:1.5}"/><g ${ex.ay&&ex.mod?`data-k="d${d.y}" aria-label="Döngü, ${d.n} kez"`:''}><rect x="${f1(d.x)}" y="${f1(g.cy-h/2)}" width="42" height="${h}" fill="transparent"/>${rozet(d.bx,g.cy+2,r,on?on+'/'+d.n:d.n,{f:on?'#FFE58A':sc?'#FFF3C4':null,st:sc?GK.ember:null})}</g>`});
 g.C.forEach(c=>{const b=g.cw/2-2,cal=a&&a.y===c.y,sc=s.sel===c.y,yv=ex.tasi||s.yv.includes(c.y),y=g.cy-(cal||sc?3:0),h=g.ch/2;if(c.k==null){o+=`<g ${duz?`data-k="c${c.y}" aria-label="Boş yuva"`:''}><g class="${s.mesgul?'':'ia-nab'}"><rect x="${f1(c.x-b)}" y="${f1(y-h)}" width="${f1(b*2)}" height="${g.ch}" rx="8" fill="#FFF3C4" stroke="${GK.ember}" stroke-width="3" stroke-dasharray="5 5"/>${yazi(f1(c.x),f1(y+8),'?',{s:22,c:GK.terra})}</g></g>`;return}
  const z=Math.min(1,g.cw/40,g.ch/36);o+=`<g ${duz&&yv?`data-k="c${c.y}" aria-label="${K[c.k][0]} kartı"`:''}><rect x="${f1(c.x-b)}" y="${f1(y-h+3)}" width="${f1(b*2)}" height="${g.ch}" rx="8" fill="#9C8A5E"/><rect x="${f1(c.x-b)}" y="${f1(y-h)}" width="${f1(b*2)}" height="${g.ch}" rx="8" fill="${cal?GK.yellow:K[c.k][2]||'#F3E6C6'}" stroke="${cal||sc?GK.ember:duz&&yv?GK.ember:I}" stroke-width="${cal||sc?4:2.5}"/><g transform="translate(${f1(c.x)} ${f1(y)}) scale(${z.toFixed(2)})">${K[c.k][1]}</g></g>`});
 return o}
/* Dokunulan kart döngünün içine girer ya da dışına çıkar */
function tasi(p,y){const a=y.split('_').map(Number);p=kop(p);if(a.length===1){const i=a[0],k=p[i];if(LP(p[i+1])){p[i+1].splice(1,0,k);p.splice(i,1);return p}if(LP(p[i-1])){p[i-1].push(k);p.splice(i,1);return p}return null}
 const [i,j]=a,L=p[i];if(L.length<3)return null;const k=L[j];if(j===L.length-1){L.pop();p.splice(i+1,0,k);return p}if(j===1){L.splice(1,1);p.splice(i,0,k);return p}return null}

/* ================= ORTAK SAHNE ================= */
const ayni=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
/* o: {ilk(ex), adim(dünya,kart,ex) → yeni dünya (hata:'…' ise durur), son(dünya,ex) → null ya da neden, arka(ex,g), ciz(ex,g,durum), en?(ex): alanın en çok yüksekliği, hiz?} */
function yap(ad,o){
 const olc=ex=>{const cn=ex.mod==='canli',sr=cn?null:serit(ex.dogru&&ex.mod?ex.dogru:ex.prg),tep=ex.mod?KISA?68:76:0,T=ex.mod?KISA?284:300:ex.yer?KISA?250:290:KISA?212:226,Y0=sr?sr.h+14:0,A=Math.min(o.en?o.en(ex):999,T-Y0-tep);return{Y0,A,H:Y0+A+tep,y1:Y0+A,tep,ty:Y0+A+tep/2-3}};
 const L=ex=>ex.mod==='canli'?ex.tus:ex.sec||[];
 /* Tepsideki düğmelerin yeri: kartlar, − sayı +, çalıştır */
 const TX=(ex,k)=>{const n=L(ex).length;if(ex.mod==='canli')return 180+(+k.slice(1)-(n-1)/2)*92;if(k==='git')return 318;const dar=n>2,aw=ex.ay?dar?94:138:0,w=n?Math.min(64,(268-aw)/n):0,x0=8+(270-n*w-aw)/2;return k[0]==='e'?x0+(+k.slice(1)+.5)*w:x0+n*w+(dar?{azal:24,art:70}:{azal:24,say:69,art:114})[k]};
 const coz1=(s,ex)=>{if(ex.tasi){const G=new Set([JSON.stringify(s.p)]),Q=[[s.p,[]]];while(Q.length){const [p,t]=Q.shift();if(ayni(p,ex.dogru))return t.concat('git');if(t.length>4)continue;gez(p,(y,k)=>{if(LP(k))return;const n=tasi(p,y),j=JSON.stringify(n);if(n&&!G.has(j)){G.add(j);Q.push([n,t.concat('c'+y)])}})}return['yok-1']}
  const t=[];let ds=s.ds,bosVar=false;gez(ex.dogru,(y,k)=>{const v=al(s.p,y);if(LP(k)){if(v[0]!==k[0]){if(ds!==y)t.push('d'+y);ds=y;for(let i=Math.abs(k[0]-v[0]);i--;)t.push(k[0]>v[0]?'art':'azal')}}else if(v!==k){if(v!=null&&s.sel!==y||bosVar)t.push('c'+y);const i=ex.sec.indexOf(k);t.push('e'+i)}});return t.concat('git')};
 const D=OYN[ad]={olc,yuk:ex=>olc(ex).H,ip:'Kartları ayarla, sonra yeşil düğmeye bas.',
  coz(ex){if(ex.mod==='canli')return ac(ex.dogru).map(a=>'e'+ex.tus.indexOf(a.k));return ex.mod?coz1(this.bas(ex),ex):['git']},
  sonuc(ex,p){let w=o.ilk(ex);for(const a of ac(p)){w=o.adim(w,a.k,ex);if(w.hata)return w.hata}return o.son(w,ex)},
  sure:ex=>{let t=0;const S=ac(ex.prg);let w=o.ilk(ex);for(let j=0;j<S.length;j++){t+=D.hz(j,ex);w=o.adim(w,S[j].k,ex);if(w.hata)break}return Math.round((t+(o.bek||1.5))*1000+400)},
  hz:(j,ex)=>ex.mod==='canli'?(o.hiz||.6)*.7:Math.max((o.hiz||.6)*.62,(o.hiz||.6)*Math.pow(.94,j)),
  bas(ex){if(ex.mod)this.ip=ex.mod==='canli'?'Düğmelere sen bas.':ex.tasi?'Karta dokun: çerçeveye girer ya da çıkar.':'Çerçevenin içi tekrar eder.';const yv=[];let ds=null;const p=kop(ex.prg||[]);gez(p,(y,k)=>{if(LP(k))ds=ds||y;else if(k==null||ex.duz)yv.push(y)});return{p,yv,ds,sel:null,st:[],j:0,u:0,w:o.ilk(ex),w1:null,q:[],t:0,e:0,bek:0,geri:0}},
  bitti:s=>!!s.ok&&s.t>(o.kutla||1),
  parmak(s,ex,m){if(s.mesgul||s.ok)return null;const g=olc(ex);if(ex.mod==='canli'){const A=ac(ex.dogru)[s.n||0];return A&&(m>=2||!s.n&&!ex.sus)?{x:TX(ex,'e'+ex.tus.indexOf(A.k)),y:g.ty+6}:null}
   if(m<2&&(s.el||ex.sus))return null;const k=coz1(s,ex)[0],r=serit(s.p);if(k==='yok-1')return null;if(k[0]==='c'&&k!=='c'){const c=r.C.find(c=>c.y===k.slice(1));return c&&{x:c.x,y:r.cy+4}}if(k[0]==='d'){const c=r.D.find(c=>c.y===k.slice(1));return{x:c.bx,y:r.cy+4}}return{x:TX(ex,k),y:g.ty+6}},
  dokun(s,k,A,ex){if(s.ok)return;
   if(ex.mod==='canli'){if(s.geri>0)return;if(s.mesgul){if(s.q.length<3)s.q.push(k);return}s.n=(s.n||0)+1;s.st=[{k:ex.tus[+k.slice(1)],tur:{}}];s.j=0;s.u=0;s.mesgul=1;s.w1=o.adim(s.w,s.st[0].k,ex);return}
   if(s.mesgul)return;s.el=1;
   if(k==='git'){let b=false;gez(s.p,(y,v)=>{if(v==null)b=true});if(b){A.de('Önce boş yuvayı doldur.');return}s.sel=null;s.w=o.ilk(ex);s.st=ac(s.p);s.j=0;s.u=0;s.e=0;s.f=undefined;s.bitik=0;s.mesgul=1;s.bek=.3;s.w1=o.adim(s.w,s.st[0].k,ex);A.ses('on');return}
   s.w=o.ilk(ex);s.bitik=0;s.f=undefined;s.e=0;
   if(k==='art'||k==='azal'){const d=al(s.p,s.ds);d[0]=cl(d[0]+(k==='art'?1:-1),1,9);A.ses('tick');return}
   if(k[0]==='d'){s.ds=k.slice(1);A.ses('pick');return}
   if(k[0]==='c'){const y=k.slice(1);if(ex.tasi){const n=tasi(s.p,y);if(!n){A.de('Döngünün içi boş kalamaz.');return}s.p=n;A.ses('whoosh');return}if(!s.yv.includes(y))return;s.sel=y;A.ses('pick');A.de('Şimdi yerine gelecek kartı seç.');return}
   if(k[0]==='e'){let y=s.sel;if(y==null)y=s.yv.find(y=>al(s.p,y)==null);if(y==null){if(s.yv.length===1)y=s.yv[0];else{A.de('Değiştirmek istediğin karta dokun.');return}}koy(s.p,y,ex.sec[+k.slice(1)]);s.sel=null;A.ses('pick')}},
  ciz(s,ex){const g=olc(ex);let h=o.arka(ex,g,s)+'<g data-a="dn"></g>';if(ex.mod!=='canli')h+=seritCiz(s,ex);if(!g.tep)return h;
   const M=L(ex),n=M.length,w=n?TX(ex,'e1')-TX(ex,'e0')||64:0,by=g.ty,bh=KISA?50:56;h+=M.map((k,i)=>tus('e'+i,TX(ex,'e'+i),by,Math.min(ex.mod==='canli'?82:58,w-6),bh,'',{ad:K[k][0],c:K[k][2]||null,nab:s.sel!=null,ic:`<g transform="scale(${ex.mod==='canli'?1.45:Math.min(1.3,(w-6)/38).toFixed(2)})">${K[k][1]}</g>`})).join('');
   if(ex.mod==='canli')return h;
   if(ex.ay){const v=al(s.p,s.ds)[0],b=(t,k)=>tus(k,TX(ex,k),by,42,bh-4,t,{s:28,ad:k==='art'?'Bir tekrar fazla':'Bir tekrar az',kapali:s.mesgul||(k==='art'?v>8:v<2)});h+=b('−','azal')+b('+','art')+(n>2?'':rozet(TX(ex,'say'),by+3,17,v,{f:'#FFF3C4'}))}
   const dolu=!s.mesgul&&!s.yv.some(y=>al(s.p,y)==null),x=318;return h+`<g data-k="git" aria-label="Çalıştır" ${s.mesgul?'aria-disabled="true"':''}><rect x="${x-38}" y="${by-37}" width="78" height="74" fill="transparent"/><g class="${dolu&&s.el?'ia-nab':''}"><circle cx="${x}" cy="${by+4}" r="30" fill="${ton(GK.green,-.45)}" ${S2}/><circle cx="${x}" cy="${by-1}" r="30" fill="${dolu?GK.green:'#A9B49A'}" ${S3}/><path d="M${x-9} ${by-15}L${x+15} ${by-1}L${x-9} ${by+13}Z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></g></g>`},
  hareket(svg,s,dt,A,ex){const g=olc(ex),n=q(svg,'dn');s.t+=dt;if(s.ok||s.bitik||s.geri>0)s.e+=dt;const cizdir=()=>{if(n)n.innerHTML=o.ciz(ex,g,s)};
   if(s.mesgul){
    if(s.geri>0){s.geri-=dt;if(s.geri<=0){s.geri=0;s.mesgul=0;s.w=o.ilk(ex);s.w1=null;s.e=0;s.f=undefined;s.n=0;s.q=[];A.yenile();return}}
    else if(s.bek>0)s.bek-=dt;
    else{if(!s.u)A.ses(o.ses?o.ses(s.st[s.j].k,s):'tap');s.u=Math.min(1,s.u+dt/D.hz(s.j,ex));
     if(s.u>=1){s.w=s.w1;s.w1=null;const h=s.w.hata;s.u=0;
      if(ex.mod==='canli'){const f=h||(ac(ex.dogru).length<=s.n?o.son(s.w,ex):'·');if(!f){s.ok=1;s.t=0;s.e=0;s.f=null;s.mesgul=0;s.q=[];A.ses('coin')}else if(h){s.f=h;s.e=0;s.geri=1.9;A.yanlis(h)}else if(f!=='·'&&o.erken&&o.erken(s.w,ex)){s.f=f;s.e=0;s.geri=1.9;A.yanlis(f)}else{s.mesgul=0;if(s.q.length)this.dokun(s,s.q.shift(),A,ex)}A.yenile();return}
      if(h||s.j>=s.st.length-1){const f=h||o.son(s.w,ex);s.f=f;s.e=0;s.t=0;if(ex.mod&&!A.izle){if(f){s.geri=2.1;A.yanlis(f)}else{s.ok=1;s.mesgul=0;A.ses('coin')}}else{s.bitik=1;s.mesgul=0}A.yenile();return}
      s.j++;s.w1=o.adim(s.w,s.st[s.j].k,ex);A.yenile();return}}
    cizdir()}
   else if(!dt||s.ok||s.bitik)cizdir()}};
 return D}

/* ================= BALON ================= */
const BR=g=>Math.min(56,(g.A-56)/2-4);
yap('balonpompa',{hiz:.6,bek:2,kutla:1.5,ses:()=>'whoosh',ilk:()=>({h:0}),
 adim:(w,k,ex)=>w.h+1>ex.cizgi?{h:w.h+1,hata:'Bir pompa fazla geldi, balon patladı!'}:{h:w.h+1},
 son:(w,ex)=>w.h===ex.cizgi?null:'Hava yetmedi, balon yerde kaldı.',
 arka:(ex,g)=>dunya(g.H,g.y1-16,'bahce'),
 ciz(ex,g,s){const N=ex.cizgi,yer=g.y1-16,R=BR(g),k=s.w1?kay(s.u,.35,.8):0,h=s.w.h+(s.w1?yum(k):0),pat=s.w.hata,ok=s.f===null,e=s.e,uc=ok?yum(kay(e,.2,2.4)):0,ust=uc*(g.A*.5-8),bx=202-uc*34,by=yer-ust,r=13+(R-13)*Math.min(h,N+.6)/N,my=by-34-r;let o='';
  /* gösterge */
  const gh=Math.min(130,g.A-44),gx=322,gy=yer-4,b=gh/(N+1);o+=`<rect x="${gx-13}" y="${f1(gy-gh)}" width="26" height="${gh}" rx="9" fill="#FFF8EC" ${S3}/><rect x="${gx-10}" y="${f1(gy-gh+3)}" width="20" height="${f1(b-3)}" rx="6" fill="#F2B5A5"/><rect x="${gx-9}" y="${f1(gy-3-b*Math.min(h,N+1)+3)}" width="18" height="${f1(Math.max(0,b*Math.min(h,N+1)-3))}" rx="4" fill="${pat?GK.red:GK.ember}"/>`+Array.from({length:N},(_,i)=>`<path d="M${gx-13} ${f1(gy-b*(i+1))}h${i===N-1?26:11}" stroke="${I}" stroke-width="${i===N-1?4:2.5}"/>`).join('')+`<path d="M${gx-17} ${f1(gy-b*N)}l-11 -7v14Z" fill="${GK.green}" ${S2}/>${etiket(gx-46,f1(gy-b*N)*1,N,{s:16})}`;
  /* pompa */
  const ph=s.w1?(s.u<.35?-yum(kay(s.u,0,.35)):-1+yum(kay(s.u,.35,.75))):0,px=74;if(!ok||e<.25)o+=`<path d="M${px+16} ${yer-14}Q${px+64} ${yer+6} ${bx-12} ${yer-6}Q${bx-4} ${yer-8} ${bx-2} ${f1(by-26)}" fill="none" stroke="${I}" stroke-width="9" stroke-linecap="round"/><path d="M${px+16} ${yer-14}Q${px+64} ${yer+6} ${bx-12} ${yer-6}Q${bx-4} ${yer-8} ${bx-2} ${f1(by-26)}" fill="none" stroke="#8B8F78" stroke-width="4" stroke-linecap="round"/>`;
  o+=golge(px,yer+3,34)+`<path d="M${px} ${f1(yer-58+ph*28)}V${yer-40}" stroke="${I}" stroke-width="11"/><path d="M${px} ${f1(yer-58+ph*28)}V${yer-40}" stroke="${GK.steel}" stroke-width="6"/><path d="M${px-24} ${f1(yer-60+ph*28)}h48" stroke="${I}" stroke-width="15" stroke-linecap="round"/><path d="M${px-24} ${f1(yer-60+ph*28)}h48" stroke="${GK.red}" stroke-width="9" stroke-linecap="round"/><rect x="${px-15}" y="${yer-46}" width="30" height="46" rx="6" fill="${GK.ember}" ${S3}/><path d="M${px-26} ${yer}h52" stroke="${I}" stroke-width="8" stroke-linecap="round"/>`+(s.w.h||s.w1?etiket(px,yer-20,Math.round(h),{s:17}):'');
  /* balon: uçarken uzaklaşır */
  o+=uc?`<g transform="translate(${f1(bx)} ${f1(by)}) scale(${(1-.42*uc).toFixed(3)}) translate(${f1(-bx)} ${f1(-by)})">`:golge(bx,yer+3,24);if(!s.ok&&!ok&&!pat)o+=`<circle cx="202" cy="${f1(yer-34-R)}" r="${f1(R+3)}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="7 7"/>`;
  const sp=(x,y)=>`<rect x="${f1(x-17)}" y="${f1(y-20)}" width="34" height="20" rx="4" fill="#B98A4E" ${S3}/><path d="M${f1(x-14)} ${f1(y-12)}h28" stroke="#8E6233" stroke-width="3"/>`,far=y=>`<g transform="translate(${f1(bx-2)} ${f1(y-27)}) scale(.36)">${RES.fare()}</g>`;
  if(pat){const u=Math.min(1,e*1.6);o+=Array.from({length:11},(_,i)=>{const a=i*.571,d=20+u*(R+14);return `<path d="M-7 -5L8 -3L2 8Z" transform="translate(${f1(bx+Math.cos(a)*d)} ${f1(yer-34-R*.8+Math.sin(a)*d*.8+u*u*22)}) rotate(${i*47+u*200})" fill="${i%2?GK.red:GK.gold}" ${S2}/>`}).join('')+far(yer)+sp(bx,yer)+(e<.9?`<g transform="translate(${bx} ${f1(yer-40-R*.7)})"><path d="M0 -34L8 -13L28 -20L16 0L28 20L8 13L0 34L-8 13L-28 20L-16 0L-28 -20L-8 -13Z" fill="${GK.yellow}" ${S3}/>${yazi(0,6,'PAT',{s:15})}</g>`:'')}
  else{const sal=s.f&&!pat?Math.abs(Math.sin(e*7))*Math.max(0,5-e*3):0,Y=my-sal;o+=`<path d="M${f1(bx-r*.42)} ${f1(Y+r*.86)}L${f1(bx-14)} ${f1(by-19-sal)}M${f1(bx+r*.42)} ${f1(Y+r*.86)}L${f1(bx+14)} ${f1(by-19-sal)}" stroke="${I}" stroke-width="2.500"/><circle cx="${f1(bx)}" cy="${f1(Y)}" r="${f1(r)}" fill="${GK.red}" ${S3}/><ellipse cx="${f1(bx)}" cy="${f1(Y)}" rx="${f1(r*.42)}" ry="${f1(r-1)}" fill="${GK.gold}" ${S2}/><path d="M${f1(bx-r*.66)} ${f1(Y-r*.3)}Q${f1(bx-r*.55)} ${f1(Y-r*.62)} ${f1(bx-r*.3)} ${f1(Y-r*.74)}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`+far(by-sal)+sp(bx,by-sal)}
  return o+(uc?'</g>':'')}});

/* ================= ROBOT BAHÇESİ ================= */
const TB=new WeakMap(),oku=ex=>{let o=TB.get(ex);if(o)return o;const M=ex.harita.map(l=>[...l]),Y=[],C=[];let r=[0,0];M.forEach((l,y)=>l.forEach((c,x)=>{if(c==='R')r=[x,y];if(c==='*')Y.push(x+','+y);if(c==='c')C.push(x+','+y)}));o={M,Y,C,r,w:M[0].length,h:M.length};TB.set(ex,o);return o};
const TG=(ex,g)=>{const t=oku(ex),cc=t.C.length?1:0,c=Math.min(76,328/t.w,(g.A-22)/(t.h+cc*.75));return Object.assign({c,x0:180-t.w*c/2,y0:g.Y0+(g.A-(t.h+cc*.75)*c)/2+cc*.75*c-3},t)};
const robotUst=`<path d="M-9 -26L-24 -54H24L9 -26Z" fill="#FFD95C" opacity=".6"/><ellipse cx="2" cy="5" rx="22" ry="20" fill="#1d1a10" opacity=".25"/><rect x="-25" y="-15" width="10" height="30" rx="4" fill="${GK.steelD}" ${S2}/><rect x="15" y="-15" width="10" height="30" rx="4" fill="${GK.steelD}" ${S2}/><path d="M0 -33L11 -17H-11Z" fill="${GK.red}" ${S2}/><rect x="-18" y="-20" width="36" height="40" rx="10" fill="${GK.olive}" ${S3}/><circle cx="-8" cy="-7" r="6" fill="${GK.gold}" stroke="${I}" stroke-width="1.500"/><circle cx="8" cy="-7" r="6" fill="${GK.gold}" stroke="${I}" stroke-width="1.500"/><path d="M-9 7Q0 14 9 7" fill="none" stroke="${GK.cream}" stroke-width="3" stroke-linecap="round"/>`;
const cicek=(x,y,z,u)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${z.toFixed(3)})">`+(u<.5?`<path d="M0 0Q0 -24 14 -30Q24 -32 26 -20" fill="none" stroke="${I}" stroke-width="9" stroke-linecap="round"/><path d="M0 0Q0 -24 14 -30Q24 -32 26 -20" fill="none" stroke="#A89A4E" stroke-width="5" stroke-linecap="round"/><ellipse cx="26" cy="-13" rx="8" ry="10" fill="#B58A5A" ${S2}/>`:`<path d="M0 0V${f1(-20-24*u)}" stroke="${I}" stroke-width="10" stroke-linecap="round"/><path d="M0 0V${f1(-20-24*u)}" stroke="${GK.green}" stroke-width="5" stroke-linecap="round"/><path d="M0 -10Q18 -26 22 -10Q12 -2 0 -8Z" fill="#6BA34B" ${S2}/><g transform="translate(0 ${f1(-22-26*u)}) scale(${u.toFixed(2)})">${[0,72,144,216,288].map(a=>`<circle cy="-11" r="9" transform="rotate(${a})" fill="${GK.red}" ${S2}/>`).join('')}<circle r="8" fill="${GK.yellow}" ${S2}/></g>`)+'</g>';
yap('dongu',{hiz:.6,bek:.9,ses:k=>k==='s'?'whoosh':k==='f'?'tap':'tick',
 ilk:ex=>{const {r}=oku(ex);return{x:r[0],y:r[1],d:ex.yon||0,yol:[r],al:[],su:[],n:0,tur:0}},
 adim(w,k,ex){const {M,Y,C}=oku(ex),n=Object.assign({},w,{n:w.n+1,c:k});if(k==='l')n.d=(w.d+3)%4;else if(k==='r')n.d=(w.d+1)%4;else if(k==='s'){const a=w.x+','+w.y;n.su=w.su.concat(a);n.bos=!C.includes(a)}
  else{const x=w.x+DX[w.d],y=w.y+DY[w.d];if(!M[y]||!M[y][x]||'#o'.includes(M[y][x])){n.v=1;n.hata=M[y]&&M[y][x]==='o'?'Robot göle giriyordu. Köşede dönmeyi unutma.':M[y]&&M[y][x]?'Robot taşa çarptı. Hangi turda oldu?':'Robot bahçeden çıkıyordu. Hangi turda oldu?'}else{n.x=x;n.y=y;n.yol=w.yol.concat([[x,y]]);if(Y.includes(x+','+y)&&!w.al.includes(x+','+y))n.al=w.al.concat(x+','+y)}}return n},
 son(w,ex){const {Y,C,r}=oku(ex);if(C.length&&!C.every(c=>w.su.includes(c)))return 'Susuz kalan çiçek var.';if(Y.length>w.al.length)return 'Program bitti ama yıldıza varamadı.';if(ex.ev)return w.x===r[0]&&w.y===r[1]?null:'Robot eve dönemedi.';return Y.length===1&&w.x+','+w.y!==Y[0]?'Yıldızı geçti. Fazla tekrar var.':null},
 erken:(w,ex)=>w.n>=ac(ex.dogru).length+2,
 en:ex=>oku(ex).h===1&&!oku(ex).C.length?130:999,
 arka(ex,g){const t=TG(ex,g),c=t.c;let o=`<rect width="360" height="${g.H}" fill="#CFE0D6"/><rect y="${f1(g.y1-(g.tep?26:40))}" width="360" height="${f1(g.H-g.y1+(g.tep?26:40))}" fill="#B8C9A9"/><rect x="${f1(t.x0+5)}" y="${f1(t.y0+9)}" width="${f1(t.w*c)}" height="${f1(t.h*c+4)}" rx="10" fill="#1d1a10" opacity=".25"/>`;
  t.M.forEach((l,y)=>l.forEach((k,x)=>{const X=t.x0+x*c,Y=t.y0+y*c,re=k==='o'?'#7FB6D6':(x+y)%2?'#E3D3AE':'#F6EDD6';o+=`<rect x="${f1(X+1)}" y="${f1(Y+6)}" width="${f1(c-2)}" height="${f1(c-2)}" rx="7" fill="${ton(re,-.38)}" stroke="${I}" stroke-width="1.500"/><rect x="${f1(X+1)}" y="${f1(Y+1)}" width="${f1(c-2)}" height="${f1(c-3)}" rx="7" fill="${re}" stroke="${I}" stroke-width="1.500"/>`;if(k==='o')o+=`<path d="M${f1(X+c*.22)} ${f1(Y+c*.4)}q${f1(c*.14)} ${f1(-c*.12)} ${f1(c*.28)} 0t${f1(c*.28)} 0M${f1(X+c*.22)} ${f1(Y+c*.66)}q${f1(c*.14)} ${f1(-c*.12)} ${f1(c*.28)} 0t${f1(c*.28)} 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;if(k==='#')o+=`<g transform="translate(${f1(X+c/2)} ${f1(Y+c/2-1)}) scale(${(c/108).toFixed(3)})">${RES.tas()}</g>`}));
  return o+`<circle cx="${f1(t.x0+(t.r[0]+.5)*c)}" cy="${f1(t.y0+(t.r[1]+.5)*c)}" r="${f1(c*.36)}" fill="none" stroke="${GK.rust}" stroke-width="3" stroke-dasharray="6 6" opacity=".6"/>`},
 ciz(ex,g,s){const t=TG(ex,g),c=t.c,w=s.w,n=s.w1,u=yum(s.u),HX=x=>t.x0+(x+.5)*c,HY=y=>t.y0+(y+.5)*c;let x=w.x,y=w.y,d=w.d*90,o='',bum=w.v;if(w.v&&!n&&w.c!=='s')bum=1;
  if(n){if(n.c==='l')d-=90*u;else if(n.c==='r')d+=90*u;else if(n.c==='f'){if(n.v){const k=Math.sin(s.u*Math.PI)*.3;x+=DX[w.d]*k;y+=DY[w.d]*k;bum=s.u>.4}else{x+=(n.x-w.x)*u;y+=(n.y-w.y)*u}}}
  o+=`<path d="M${w.yol.concat([[x,y]]).map(p=>f1(HX(p[0]))+' '+f1(HY(p[1]))).join('L')}" fill="none" stroke="${GK.red}" stroke-width="6" stroke-dasharray="1 11" stroke-linecap="round"/>`;
  t.C.forEach(a=>{const [X,Y]=a.split(',').map(Number),su=w.su.includes(a),yeni=n&&n.c==='s'&&w.x===X&&w.y===Y&&!su;o+=`<ellipse cx="${f1(HX(X))}" cy="${f1(t.y0+Y*c+1)}" rx="${f1(c*.3)}" ry="${f1(c*.1)}" fill="#7A5230" ${S2}/>`+cicek(HX(X),t.y0+Y*c,c/72,su?1:yeni?yum(kay(s.u,.4,1)):0)});
  let ek='';t.Y.forEach(a=>{const [X,Y]=a.split(',').map(Number),bur=w.x===X&&w.y===Y&&!n,al=w.al.includes(a),h=(x,y,z)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${z.toFixed(3)})">${iaRes(ex.hedef||'yildiz')}</g>`;if(bur)ek+=`<circle cx="${f1(HX(X)+c*.31)}" cy="${f1(HY(Y)-c*.3)}" r="${f1(c*.24)}" fill="#FFF8EC" ${S2}/>`+h(HX(X)+c*.31,HY(Y)-c*.3,c/230);else o+=al?`<g opacity=".25">${h(HX(X),HY(Y),c/138)}</g>`:h(HX(X),HY(Y),c/138)});
  o+=`<g transform="translate(${f1(HX(x))} ${f1(HY(y))}) rotate(${f1(d)}) scale(${(c/64).toFixed(3)})">${robotUst}</g>${ek}`;
  if(n&&n.c==='s'){const k=kay(s.u,0,.6);if(n.bos)o+=`<ellipse cx="${f1(HX(x))}" cy="${f1(HY(y)+c*.36)}" rx="${f1(c*.4*k)}" ry="${f1(c*.1*k)}" fill="#5FA6D0" ${S2}/>`;o+=[0,1,2].map(i=>`<circle cx="${f1(HX(x)+(i-1)*c*.14)}" cy="${f1(HY(y)-c*.1-Math.sin(k*Math.PI)*c*.5+(n.bos?k*c*.4:-k*c*.4)+i*2)}" r="${f1(c*.06)}" fill="#5FA6D0" stroke="${I}" stroke-width="1.500"/>`).join('')}
  if(w.bos&&w.c==='s'&&!n)o+=`<ellipse cx="${f1(HX(x))}" cy="${f1(HY(y)+c*.36)}" rx="${f1(c*.4)}" ry="${f1(c*.1)}" fill="#5FA6D0" ${S2}/>`;
  if(bum)o+=`<path d="M0 -17L5 -6L16 -8L8 0L16 8L5 6L0 17L-5 6L-16 8L-8 0L-16 -8L-5 -6Z" transform="translate(${f1(HX(w.x+DX[w.d]*.5))} ${f1(HY(w.y+DY[w.d]*.5))}) scale(${f1(c/50*10)/10})" fill="${GK.yellow}" ${S2}/>`;
  if(ex.sayac)o+=etiket(312,g.y1-22,(w.n+(n?1:0))+' komut',{s:15});return o}});

/* ================= DONDURMACI ================= */
const dy=L=>L.reduce((h,k)=>h+(k==='v'?17:23),0),DDP=ex=>ex.dogru||ex.prg;
const sonD=(ex,p)=>{let w={K:[],sp:[]};ac(p).forEach(a=>{w=dAdim(w,a.k)});return w},dAdim=(w,k)=>{const K2=w.K.map(a=>a.slice());if(k==='k')K2.push([]);else if(!K2.length)return{K:K2,sp:w.sp.concat(k),c:k,ds:1};else K2[K2.length-1].push(k);return{K:K2,sp:w.sp,c:k}};
/* Bir külah: taban (x,y), z ölçek. u: en üstteki parçanın düşüşü (0-1) */
const kul=(L,x,y,z,u,gir)=>{let h=46,o='',ti=0;L.forEach((k,i)=>{const son=u!=null&&i===L.length-1,p=son?kay(u,0,.72):1,d=son?-(1-p*p)*150-(u>.72?Math.sin(kay(u,.72,1)*Math.PI)*6:0):0;if(k==='t'){o+=topc(0,-h-11+d,18,ti++);h+=23}else{o+=visne(0,-h-4+d,10);h+=17}});return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${z.toFixed(3)})"><g transform="translate(0 ${gir!=null?f1((1-yum(kay(gir,0,.7)))*-130):0})">${kulah(0,0,46)}</g>${o}<path d="M-20 -16H20L16 2H-16Z" fill="${GK.steel}" ${S2}/></g>`};
RES.dond=v=>{const L=String(v||'ttt').split(',').map(a=>[...a]),mh=Math.max(...L.map(dy))+58,z=Math.min(.85,92/mh,96/(L.length*46));return L.map((a,i)=>kul(a,(i-(L.length-1)/2)*46*z,mh*z/2,z)).join('')};
RES.masada=()=>`<path d="M-46 34H46" stroke="${I}" stroke-width="9" stroke-linecap="round"/><path d="M-40 30Q-34 6 -16 8Q4 8 10 30Z" fill="${TOPR[0]}" ${S3}/>${kul([],28,28,.9)}`;
yap('dondurma',{hiz:.62,bek:1.2,ses:k=>k==='k'?'whoosh':'tap',ilk:()=>({K:[],sp:[]}),
 adim:(w,k,ex)=>{const n=dAdim(w,k);if(ex.mod&&n.ds)n.hata='Külah yoktu, '+(k==='t'?'top':'vişne')+' masaya düştü.';if(ex.mod==='canli'&&!n.hata){const h=sonD(ex,ex.dogru).K,i=n.K.length-1;if(!h[i]||!n.K[i].every((a,j)=>a===h[i][j]))n.hata='Sipariş böyle değildi. Kâğıttaki resme bak.'}return n},
 son(w,ex){if(!ex.dogru)return null;const h=sonD(ex,ex.dogru);if(ayni(w.K,h.K))return null;const say=(K,c)=>K.flat().filter(k=>k===c).length;return w.K.length!==h.K.length?`${h.K.length} külah istendi, ${w.K.length} külah oldu.`:say(w.K,'t')!==say(h.K,'t')?'Topların sayısı siparişe uymuyor.':say(w.K,'v')>say(h.K,'v')?'Vişne her turda kondu. Döngüden çıkmalı.':say(w.K,'v')<say(h.K,'v')?'Bazı külahlar vişnesiz kaldı.':'Parçaların sırası siparişe uymuyor.'},
 arka(ex,g){const y=g.y1-20;let o=`<rect width="360" height="${g.H}" fill="#F6DDD3"/>`+Array.from({length:12},(_,i)=>i%2?'':`<rect x="${i*30}" y="0" width="30" height="${y}" fill="#FBEBE3"/>`).join('')+`<rect x="0" y="${y}" width="360" height="${g.H-y}" fill="#8FB7B0"/><rect x="-6" y="${y}" width="372" height="13" rx="4" fill="#C99E6C" ${S3}/><path d="M4 ${y+4}H356" stroke="#fff" stroke-width="3" opacity=".35"/>`;
  if(ex.mod){const h=sonD(ex,ex.dogru).K,n=h.length,mh=Math.max(...h.map(dy))+58,ph=Math.min(118,g.A-34),z=Math.min(.9,(ph-34)/mh,76/(n*46)),py=g.Y0+(g.A-20-ph)/2+2;o+=`<rect x="10" y="${f1(py+3)}" width="92" height="${ph}" rx="8" fill="${I}" opacity=".3"/><rect x="10" y="${f1(py)}" width="92" height="${ph}" rx="8" fill="#FFF8EC" ${S3}/><rect x="38" y="${f1(py-6)}" width="36" height="12" rx="4" fill="${GK.ember}" ${S2}/>${yazi(56,f1(py+22),'Sipariş',{s:14})}`+h.map((a,i)=>kul(a,56+(i-(n-1)/2)*46*z,py+ph-7,z)).join('')}
  else o+=golge(40,y+2,24)+`<g transform="translate(40 ${y-24})">${yzBot(0,0,1)}<path d="M-19 -30Q-30 -48 -10 -48Q0 -60 10 -48Q30 -48 19 -30Z" fill="#fff" ${S3}/></g>`;return o},
 ciz(ex,g,s){const hz=ex.dogru&&ex.mod?sonD(ex,ex.dogru):null,p=s.mesgul||s.bitik||s.ok||s.geri?ex.mod==='canli'?ex.dogru:s.p:DDP(ex),F=sonD(ex,p),sp=F.sp.length?1:0,n=Math.max(1,F.K.length+sp,hz?hz.K.length:0),mh=Math.max(23,...F.K.map(dy),...(hz?hz.K.map(dy):[]))+56,sol=ex.mod?112:76,gen=352-sol,z=Math.min(1.15,(g.A-26)/mh,gen/(n*48)),y=g.y1-22,ar=Math.min(84,gen/n),X=i=>sol+gen/2+(i+sp-(n-1)/2)*ar,w=s.w1||s.w,u=s.w1?s.u:null,L=w.K.length-1;let o='';
  if(w.sp.length){const x=X(-1),d=w.ds&&u!=null?kay(u,0,.6):1,k=w.sp[w.sp.length-1];if(d<1)o+=k==='t'?topc(x,y-150*(1-d*d)-14,18*z,0):visne(x,y-150*(1-d*d)-8,10);else o+=w.sp.map((a,i)=>a==='t'?`<path d="M${f1(x-30-i*3)} ${y+2}Q${f1(x-30)} ${y-12} ${f1(x-14)} ${y-14}Q${f1(x)} ${y-24} ${f1(x+13)} ${y-13}Q${f1(x+30)} ${y-10} ${f1(x+30+i*3)} ${y+2}Z" fill="${TOPR[0]}" ${S3}/>`:visne(x+i*14,y-9,10)).join('')}
  w.K.forEach((a,i)=>{const son=i===L&&u!=null&&!w.ds;o+=kul(a,X(i),y,z,son&&w.c!=='k'?u:null,son&&w.c==='k'?u:null)});
  if(s.ok||s.bitik&&s.f===null&&!w.sp.length)o+=[0,1,2].map(i=>{const t=(s.e*.9+i*.33)%1;return `<path d="M0 -8L2.500 -2.500L8 0L2.500 2.500L0 8L-2.500 2.500L-8 0L-2.500 -2.500Z" transform="translate(${f1(X(0)+(i-1)*52)} ${f1(y-60-t*50)})" fill="${GK.yellow}" opacity="${f1(1-t)}" stroke="${I}" stroke-width="1.500"/>`}).join('');
  return o}});

/* ================= HALAY ================= */
const HD=ex=>ex.dogru?ac(ex.dogru).map(a=>a.k):null;
const oyuncu=(x,y,c,sac,P)=>{const v=P.vur||0,a=P.ac||0;return `<g transform="translate(${f1(x)} ${f1(y-(P.zip||0))})"><path d="M-5 -28L${f1(-7-a*9)} ${f1(-v*0)}M5 -28L${f1(7+a*9+v*4)} ${f1(-v*15)}" stroke="${I}" stroke-width="11" stroke-linecap="round"/><path d="M-5 -28L${f1(-7-a*9)} 0M5 -28L${f1(7+a*9+v*4)} ${f1(-v*15)}" stroke="#4A4A66" stroke-width="6" stroke-linecap="round"/><path d="M${f1(-12-a*9)} 1h12M${f1(2+a*9+v*4)} ${f1(1-v*15)}h13" stroke="${I}" stroke-width="7" stroke-linecap="round"/><path d="M-13 -58H13L17 -24H-17Z" fill="${c}" ${S3}/><path d="M-15 -34H15" stroke="${GK.gold}" stroke-width="5"/><circle cy="-70" r="13" fill="#E8B48C" ${S3}/><path d="M-14 -70Q-14 -87 0 -86Q14 -87 14 -70Q8 -79 -2 -78Q-10 -78 -14 -70Z" fill="${sac}" ${S2}/><circle cx="-4" cy="-69" r="2" fill="${I}"/><circle cx="6" cy="-69" r="2" fill="${I}"/><path d="M-3 -63Q1 -59 6 -63" fill="none" stroke="${I}" stroke-width="2" stroke-linecap="round"/></g>`};
yap('halay',{hiz:.6,bek:1,kutla:1.3,ses:k=>k==='vur'?'thud':k==='mendil'?'whoosh':'tick',ilk:()=>({n:0,L:[],kx:0}),
 adim(w,k,ex){const H=HD(ex),n={n:w.n+1,L:w.L.concat(k),c:k,kx:w.kx+(k==='sag'?1:k==='sol'?-1:0)};if(H&&H[w.n]!==k)n.hata=w.n>=H.length?'Dans bitti ama robot durmadı.':`${w.n+1}. adımda robot şaştı, çemberi bozdu.`;return n},
 son:(w,ex)=>{const H=HD(ex);return H&&w.n<H.length?`Dans ${H.length} adımdı, robot ${w.n} adımda durdu.`:null},
 arka(ex,g){const y=g.y1-16;return dunya(g.H,y,'gece')+`<path d="M0 ${g.Y0+14}Q90 ${g.Y0+40} 180 ${g.Y0+22}T360 ${g.Y0+16}" fill="none" stroke="${I}" stroke-width="2"/>`+Array.from({length:13},(_,i)=>`<circle cx="${8+i*29}" cy="${f1(g.Y0+27+Math.sin(i*.9)*6)}" r="5" fill="${[GK.yellow,GK.red,'#8FD05A'][i%3]}" ${S2}/>`).join('')},
 ciz(ex,g,s){const w=s.w,n=s.w1,k=n?n.c:null,u=s.u,H=HD(ex),yer=g.y1-14,hk=n&&H?H[w.n]:k,e=Math.sin(u*Math.PI),dus=w.hata?1:n&&n.hata?kay(u,.45,1):0;
  const P=k=>({ac:k==='sag'||k==='sol'?e:0,vur:k==='vur'?(u<.55?yum(kay(u,0,.5)):1-kay(u,.55,.7)):0,kol:k==='mendil'?e:0,x:k==='sag'?u*26:k==='sol'?-u*26:0,zip:s.ok?Math.abs(Math.sin(s.e*7))*9:0});
  /* Halay ilerledikçe yer kayar */
  const kx=((w.kx+(n&&!n.hata?(n.kx-w.kx)*u:0))*26)%52;let o=`<clipPath id="hly"><rect x="0" y="${yer-1}" width="360" height="${g.H-yer}"/></clipPath><g clip-path="url(#hly)">${Array.from({length:10},(_,i)=>`<path d="M${f1(i*52-kx-52)} ${yer+1}l-14 15" stroke="#5E5E80" stroke-width="5"/>`).join('')}</g>`;
  /* Üstte hedef dans ya da yapılanlar */
  const L=H||w.L.concat(n?[k]:[]),sn=L.length,kw=Math.min(28,344/Math.max(sn,1)),ry=g.Y0+(g.A>150?22:17);if(sn)o+=`<rect x="${f1(180-sn*kw/2-5)}" y="${f1(ry-kw/2-3)}" width="${f1(sn*kw+10)}" height="${f1(kw+6)}" rx="9" fill="${I}" opacity=".55"/>`;
  L.forEach((a,i)=>{const x=180+(i-(sn-1)/2)*kw,ol=H?i<w.n-(w.hata?1:0):true,sim=H&&(n?i===w.n:w.hata&&i===w.n-1),ht=sim&&(w.hata||n&&n.hata&&u>.5);o+=`<rect x="${f1(x-kw/2+1.5)}" y="${f1(ry-kw/2+1)}" width="${f1(kw-3)}" height="${f1(kw-2)}" rx="6" fill="${ht?'#F2B5A5':DANS[a][1]}" stroke="${ht?GK.red:sim?'#fff':ol&&H?'#8FD05A':I}" stroke-width="${sim||ol&&H?3.5:2}"/><g transform="translate(${f1(x)} ${f1(ry)}) scale(${(kw/34).toFixed(2)})">${DANS[a][2]}</g>`});
  /* Halay: üç arkadaş ve başta mendilli robot. Arkadaşlar hedef dansı, robot kendi programını yapar */
  const z=Math.min(1,(g.A-54)/92),A=P(hk),B=P(k),X=i=>66+i*66,sx=a=>a.x-(hk&&!dus?A.x:0),kol=(x1,y1,x2,y2,yu)=>{const mx=(x1+x2)/2,my=(y1+y2)/2+10-yu*30;return `<path d="M${f1(x1)} ${f1(y1)}Q${f1(mx)} ${f1(my)} ${f1(x2)} ${f1(y2)}" fill="none" stroke="${I}" stroke-width="10" stroke-linecap="round"/><path d="M${f1(x1)} ${f1(y1)}Q${f1(mx)} ${f1(my)} ${f1(x2)} ${f1(y2)}" fill="none" stroke="#E8B48C" stroke-width="5" stroke-linecap="round"/>`};
  o+=`<g transform="translate(180 ${yer}) scale(${z.toFixed(3)}) translate(-180 0)">`;[0,1,2].forEach(i=>{o+=golge(X(i),3,20,.35)});for(let i=0;i<2;i++)o+=kol(X(i)+13,-50-A.zip,X(i+1)-13,-50-A.zip,A.kol);
  if(!dus)o+=kol(X(2)+13,-50-A.zip,X(3)-20+sx(B),-46-B.zip,B.kol);['#8E6FA8','#5E9BC4','#7FA65A'].forEach((c,i)=>{o+=oyuncu(X(i),0,c,['#3B2A20','#6F3420','#2F2E24'][i],A)});
  const mk=B.kol?Math.sin(u*Math.PI*4)*22:0,my=-52-B.kol*34,rx=X(3)+sx(B);o+=golge(X(3),3,24,.35)+`<g transform="translate(${f1(rx)} ${f1(-B.zip)}) rotate(${f1(dus*82)} 0 0)"><path d="M-8 -12L${f1(-9-B.ac*9)} 0M8 -12L${f1(9+B.ac*9+B.vur*4)} ${f1(-B.vur*13)}" stroke="${I}" stroke-width="10" stroke-linecap="round"/><path d="M${f1(-15-B.ac*9)} 1h13M${f1(3+B.ac*9+B.vur*4)} ${f1(1-B.vur*13)}h14" stroke="${I}" stroke-width="7" stroke-linecap="round"/><g transform="translate(0 -34)">${yzBot(0,0,1,{sad:dus>.5})}</g><path d="M22 -42L36 ${f1(my)}" stroke="${I}" stroke-width="9" stroke-linecap="round"/><path d="M22 -42L36 ${f1(my)}" stroke="${GK.steel}" stroke-width="5" stroke-linecap="round"/><g transform="translate(${f1(48+mk*.4)} ${f1(my-6)}) rotate(${f1(mk)}) scale(.34)">${RES.mendil()}</g></g>`;
  if(dus>=1)o+=[0,1,2].map(i=>`<path d="M0 -8L2.500 -2.500L8 0L2.500 2.500L0 8L-2.500 2.500L-8 0L-2.500 -2.500Z" transform="translate(${f1(X(3)+34+Math.cos(s.e*4+i*2.1)*24)} ${f1(-44+Math.sin(s.e*4+i*2.1)*8)})" fill="${GK.yellow}" stroke="${I}" stroke-width="1.500"/>`).join('');
  return o+'</g>'}});

/* ================= YARDIMCILAR ================= */
const o1=(sahne,q,o)=>Object.assign({t:'oyna',q,sahne,mod:'yaz'},o),sure=(s,o)=>OYN[s].sure(o);
const so=(sahne,q,o,opts,a,neden,ek)=>Object.assign({t:'sor',q,sahne},o,{opts,a,neden,oynat:['git'],sure:sure(sahne,o)},ek);
const ke=(sahne,ad,p,o)=>Object.assign({t:'kelime',ad,p,sahne},o,{oynat:['git'],sure:sure(sahne,o)});
/* Kareye dokunarak tahmin. K: [x,y,'Ad'] */
const yer=(q,o,Y,a,neden,ek)=>{const e=Object.assign({t:'sor',q,sahne:'dongu',yer:Y},o),g=OYN.dongu.olc(e),t=TG(e,g);return Object.assign(e,{yer:Y.map(k=>[Math.round(t.x0+(k[0]+.5)*t.c),Math.round(t.y0+(k[1]+.5)*t.c),k[2],Math.round(Math.max(24,t.c*.47))]),a,neden,oynat:['git'],sure:sure('dongu',o)},ek)};
window.DNG={yap,serit,ac,K,rozet,TG,so,ke,yer,o1,kul,topc,visne};

/* ================= DERSLER ================= */
const SR=[[2,0,'Üçüncü kare'],[3,0,'Dördüncü kare'],[4,0,'Beşinci kare']];
dersYaz('u2l1',{v:2,title:'Tekrar eden adımlar',is:'Dokuz kez basmak yerine tek kart!',ogren:[['dng:4,f','Döngü: tekrarlatır'],['balon','Tekrar sayısı: tam yetmeli']],ex:[
 o1('balonpompa','Fare uçmak istiyor. Balonu pompala!',{mod:'canli',cizgi:7,tus:['p'],dogru:[[7,'p']],neden:'Aynı düğmeye yedi kez bastın.'}),
 o1('balonpompa','Bu balon 9 pompa istiyor. Döngüye söyle.',{cizgi:9,prg:[[2,'p']],dogru:[[9,'p']],ay:1,tip:'Artı düğmesiyle sayıyı büyüt, sonra çalıştır.',neden:'Tek kart dokuz kez çalıştı. Parmağın yorulmadı!'}),
 ke('balonpompa','Döngü','Aynı komutu senin yerine tekrarlar.',{cizgi:5,prg:[[5,'p']]}),
 so('balonpompa','5 pompa gerek. Döngü 4 kez çalışırsa ne olur?',{cizgi:5,prg:[[4,'p']]},['Uçar','Yerde kalır','Patlar'],1,'Bir tekrar eksik kaldı, hava yetmedi.',{sabit:1,tip:'Dört pompa beş çizgiye yeter mi?'}),
 so('balonpompa','Şimdi döngü 6 kez çalışacak. Ne olur?',{cizgi:5,prg:[[6,'p']]},['Uçar','Yerde kalır','Patlar'],2,'Bir tekrar fazla geldi. Döngü kendiliğinden durmaz.',{sabit:1,tip:'Döngü balona bakmaz, yalnız sayar.'}),
 yer('“İleri” 3 kez tekrar edecek. Robot nerede durur?',{harita:['R.....'],yon:1,prg:[[3,'f']]},SR,1,'Üç tekrar, üç adım. Durduğu kare sayılmaz.',{tip:'Robotun yanındaki kareden saymaya başla.'}),
 so('dongu','Hangi döngü bu programla aynı işi yapar?',{harita:['R....'],yon:1,prg:['f','f','f','f']},[['dng:3,f','3 kez ileri'],['dng:4,f','4 kez ileri'],['dng:5,f','5 kez ileri']],1,'Dört kartın işini tek kart yaptı.',{tip:'Şeritte kaç “ileri” var?'}),
 o1('dongu','Yıldıza kaç adım var? Döngüyü ayarla.',{harita:['R....*'],yon:1,prg:[[1,'f']],dogru:[[5,'f']],ay:1,sus:1,tip:'Robotun durduğu kareyi sayma.',neden:'Kaç adım varsa o kadar tekrar.',sv:[{harita:['R..*'],dogru:[[3,'f']]},{harita:['R....*'],dogru:[[5,'f']]},{harita:['R......*'],dogru:[[7,'f']]}]}),
 {t:'evet',q:'Bu iş döngüyle kısalır mı?',kart:[['hava','Sekiz kez pompala',true],['kapak','Kapağı bir kez kapat',false],['dizi:f,f,f,f','Dört kez ileri',true],['dizi:r,f','Dön, sonra ilerle',false]],tip:'Aynı adım art arda geliyor mu?'},
 so('dongu','Döngü bir fazla dönerse robot ne yapar?',{harita:['R...*#'],yon:1,prg:[[5,'f']]},['Yıldızda durur','Taşa çarpar'],1,'Döngü yıldızı görmez, sayısı bitene kadar döner.',{tip:'Yıldıza dört adım var, döngü beş kez dönecek.'}),
 o1('dongu','İki döngü, bir köşe. İki sayıyı da ayarla.',{boss:true,sus:1,harita:['R....','###..','###.*'],yon:1,prg:[[1,'f'],'r',[1,'f']],dogru:[[4,'f'],'r',[2,'f']],ay:1,tip:'Önce köşeye, sonra yıldıza kaç adım? Sayı rozetine dokunup seç.',neden:'Üç kartla koca yolu yazdın!',sv:[{harita:['R...','##.*'],dogru:[[3,'f'],'r',[1,'f']]},{harita:['R....','###..','###.*'],dogru:[[4,'f'],'r',[2,'f']]},{harita:['R......','####.#.','#.#.#.*'],dogru:[[6,'f'],'r',[2,'f']]}]})]});

const MER=n=>Array.from({length:n+1},(_,y)=>Array.from({length:n+1},(_,x)=>x===n&&!y?'*':!x&&y===n?'R':x===n-y||x===n-y-1?'.':'#').join(''));
dersYaz('u2l2',{v:2,title:'Döngülü robot',is:'Bir turu kur, gerisini döngü yapsın.',ogren:[['dng:3,f,s','Tur: çerçevenin içi'],['yoliz:merdiven','Tur tekrar ettikçe yol uzar']],ex:[
 o1('dongu','Çiçekler susamış. Yürü, sula, yürü, sula!',{mod:'canli',harita:['Rcccc'],yon:1,tus:['f','s'],dogru:[[4,'f','s']],tip:'Önce çiçeğin altına git, sonra sula.',neden:'Hep aynı ikili: ileri, sula.'}),
 o1('dongu','Aynı ikili şimdi döngüde. Kaç tur lazım?',{harita:['Rccccc'],yon:1,prg:[[1,'f','s']],dogru:[[5,'f','s']],ay:1,tip:'Her tur bir çiçek sular.',neden:'Beş tur, beş çiçek. On komut yaptı!'}),
 ke('dongu','Tur','Çerçevedeki bütün kartlar bir kez çalışınca bir tur biter.',{harita:['Rccc'],yon:1,prg:[[3,'f','s']]}),
 yer('Her turda iki “ileri” var. 3 turda nereye varır?',{harita:['R......'],yon:1,prg:[[3,'f','f']]},[[3,0,'Üç kare ileride'],[5,0,'Beş kare ileride'],[6,0,'Altı kare ileride']],2,'Üç turun her birinde iki adım: altı.',{tip:'Bir turda kaç adım atıyor? Üç kez say.'}),
 yer('Şimdi önce suluyor, sonra yürüyor. Hangi çiçek susuz kalır?',{harita:['Rccc'],yon:1,prg:[[3,'s','f']]},[[1,0,'Birinci çiçek'],[2,0,'İkinci çiçek'],[3,0,'Üçüncü çiçek']],2,'İlk sulama boşa gitti, son çiçeğe sıra gelmedi.',{tip:'Robot ilk suyu nereye döküyor?'}),
 o1('dongu','Bu kez kartları sen diz. Hepsi sulansın.',{harita:['Rcccc'],yon:1,prg:[[4,null,null]],dogru:[[4,'f','s']],sec:['s','f'],sus:1,tip:'Robotun altında çiçek yokken sulasın mı?',neden:'Sıra tamam, bütün çiçekler açtı.'}),
 so('dongu','Tur: ileri, sağa dön. Dört turda ne çizer?',{harita:['...','R..','...'],yon:0,prg:[[4,'f','r']]},[['yoliz:duz','Düz çizgi'],['yoliz:kare','Kare'],['yoliz:merdiven','Merdiven']],1,'Dört kenar, dört köşe. Başladığı yere döndü.',{tip:'Bir turda bir kenar çizer, köşede döner.'}),
 o1('dongu','Merdiven çıkıyor. Turun son kartı hangisi?',{harita:MER(3),yon:0,prg:[[3,'f','r','f',null]],dogru:[[3,'f','r','f','l']],sec:['r','l','f'],sus:1,tip:'Yeni basamakta yüzü yine yukarı bakmalı.',neden:'Her tur başladığı yöne bakarak bitti.'}),
 so('dongu','Turda 3 kart var, 2 tur dönecek. Kaç komut çalışır?',{harita:['..','..','R.'],yon:0,prg:[[2,'f','r','l']],sayac:1},['3','5','6'],2,'İki turun her birinde üç kart: altı komut.',{sabit:1,tip:'Döngü her turda bütün kartları çalıştırır.'}),
 o1('dongu','Gölün çevresini dolaş, eve dön. Bir turu kur.',{harita:['*.*','.o.','R.*'],yon:0,ev:1,prg:[[4,null,null,null]],dogru:[[4,'f','f','r']],sec:['f','l','r'],sus:1,tip:'Bir tur: kenarı yürü, köşede dön.',neden:'Üç kartla bütün gölü dolaştı.'}),
 o1('dongu','Merdiveni baştan sen kur. Tek tur, çok basamak.',{boss:true,sus:1,harita:MER(3),yon:0,prg:[[1,null,null,null,null]],dogru:[[3,'f','r','f','l']],sec:['f','l','r'],ay:1,tip:'Çık, dön, geç, eski yönüne dön.',neden:'Bir basamak yazdın, döngü hepsini çıktı!',sv:[{harita:MER(2),dogru:[[2,'f','r','f','l']]},{harita:MER(3),dogru:[[3,'f','r','f','l']]},{harita:['####*','##...','R..##'],yon:1,prg:[[1,null,null,null,null,null]],dogru:[[2,'f','f','l','f','r']]}]})]});

dersYaz('u2l3',{v:2,title:'Döngüyle düşün',is:'Dondurma robotu: ne içeride, ne dışarıda?',ogren:[['dng:3,t','İçerisi her turda'],['dond:tttv','Dışarısı bir kez'],['dond:ttt,ttt','Döngü içinde döngü']],ex:[
 o1('dondurma','Siparişi hazırla: külah, üç top, bir vişne.',{mod:'canli',tus:['k','t','v'],dogru:['k',[3,'t'],'v'],tip:'Önce külahı koy.',neden:'Yalnız “top” kartına üst üste bastın.'}),
 o1('dondurma','Bu sipariş dört toplu! Döngüyü ayarla.',{prg:['k',[1,'t'],'v'],dogru:['k',[4,'t'],'v'],ay:1,tip:'Çerçevenin içinde yalnız top var.',neden:'Top dört kez, külah ve vişne bir kez kondu.'}),
 so('dondurma','Vişne de çerçevenin içine girdi. Kaç vişne konur?',{prg:['k',[3,'t','v']]},['Bir vişne','Üç vişne'],1,'İçerideki her kart her turda çalışır.',{sabit:1,tip:'Vişne kartı kaç kez çalışacak?'}),
 ke('dondurma','İçi ve dışı','Çerçevenin içi her turda, dışı yalnız bir kez çalışır.',{prg:['k',[3,'t'],'v']}),
 so('dondurma','Şimdi külah da içeride. Masada ne olur?',{prg:[[3,'k','t']]},[['dond:ttt','Bir büyük dondurma'],['dond:t,t,t','Üç küçük dondurma']],1,'Her turda yeni bir külah kondu.',{tip:'Her turda önce ne konuyor?'}),
 o1('dondurma','Vişne yalnız en üste konsun. Vişneye dokun, taşı.',{prg:['k',[3,'t','v']],dogru:['k',[3,'t'],'v'],tasi:1,tip:'Bir kez çalışacak kart nerede durmalı?',neden:'Vişne dışarı çıktı, bir kez kondu.'}),
 so('dondurma','İçeride önce top, sonra külah var. Ne olur?',{prg:[[2,'t','k']]},[['masada','İlk top düşer'],['dond:t,t','İki dondurma']],0,'İlk topun altında külah yoktu.',{tip:'İlk turda ilk kart hangisi?'}),
 o1('dondurma','Üç vişneli dondurma! Bir turu sen kur.',{prg:[[3,null,null,null]],dogru:[[3,'k','t','v']],sec:['v','t','k'],sus:1,tip:'Bir dondurmayı nasıl yaparsın? Sırayla koy.',neden:'Bir dondurmayı anlattın, döngü üç tane yaptı.'}),
 ke('dondurma','İç içe döngü','Döngünün içinde bir döngü daha dönebilir.',{prg:[[2,'k',[3,'t']]]}),
 so('dondurma','Dıştaki 2 tur, içteki 4 tur. Kaç top konur?',{prg:[[2,'k',[4,'t']]]},['4','6','8'],2,'İki külahın her birine dört top.',{sabit:1,tip:'Dıştaki her turda içteki döngü baştan başlar.'}),
 o1('dondurma','Büyük sipariş! İki döngüyü de sen ayarla.',{boss:true,sus:1,prg:[[1,null,[1,'t'],null]],dogru:[[3,'k',[2,'t'],'v']],sec:['k','v'],ay:1,tip:'Dıştaki külahları, içteki topları sayar. Rozete dokunup seç.',neden:'İç içe iki döngüyle bütün masa hazır!',sv:[{prg:[[1,'k',[1,'t'],null]],dogru:[[2,'k',[2,'t'],'v']]},{dogru:[[3,'k',[2,'t'],'v']]},{prg:[[1,null,[1,'t'],null],null],dogru:[[2,'k',[3,'t'],'v'],'k']}]})]});

dersYaz('u2l4',{v:2,title:'Görev: Halay zamanı',gorev:{h:'Halayı kurtar',p:'Düğünde halay başlayacak ama Böcek-9 halaybaşı robotun programını karıştırdı. Dansı yeniden kur.',son:'Herkes aynı anda bastı, mendiller havada! Böcek-9 bile halaya katıldı.'},ogren:[['dans:vur','Tekrar eden parça'],['dng:3,sag,vur','Döngü'],['mendil','İçi ve dışı']],ex:[
 o1('halay','Yukarıdaki dansa bak. Tekrar eden iki adımı bul.',{prg:[[4,null,null]],dogru:[[4,'sag','vur']],sec:['vur','sag','sol'],tip:'Dans hangi iki adımla baştan başlıyor?',neden:'Sekiz adımlık dans, iki kart!'}),
 so('halay','Bu programla kaç kez ayak vurulur?',{prg:[[4,'sag','sag','vur']]},['4','8','12'],0,'Her turda bir vuruş, dört turda dört.',{sabit:1,tip:'Bir turda kaç vuruş var?'}),
 o1('halay','Şimdi parça üç adımlık. Kaç tur olduğunu da bul.',{sus:1,prg:[[1,null,null,null]],dogru:[[3,'sag','sag','vur']],sec:['sag','sol','vur'],ay:1,tip:'Dans nerede baştan başlıyor? Oraya kadar bir tur.',neden:'Parçayı buldun, gerisini döngü yaptı.',sv:[{dogru:[[2,'sol','sol','vur']]},{dogru:[[3,'sag','sag','vur']]},{dogru:[[4,'sag','vur','sol']]}]}),
 so('halay','Mendil çerçevenin dışında. Kaç kez sallanır?',{prg:[[3,'sag','vur'],'mendil']},['Bir kez','Üç kez'],0,'Dışarıdaki kart, döngü bitince bir kez çalışır.',{sabit:1,tip:'Mendil kartı turun içinde mi?'}),
 o1('halay','Mendil yalnız sonda sallansın. Kartı taşı.',{sus:1,prg:[[3,'sag','vur','mendil']],dogru:[[3,'sag','vur'],'mendil'],tasi:1,tip:'Karta dokununca çerçeveden çıkar.',neden:'Üç tur dans, en sonda mendil.'}),
 o1('dondurma','Misafirlere ikram: üç külah, ikişer top.',{sus:1,prg:[[1,'k',[1,'t']]],dogru:[[3,'k',[2,'t']]],ay:1,tip:'Dıştaki döngü külahları sayar.',neden:'Üç külah, altı top. İkram hazır!'}),
 so('halay','Dans on adım. Turda iki kart var, döngü 4 tur. Yeter mi?',{prg:[[4,'sag','vur']],dogru:[[5,'sag','vur']]},['Tam yeter','İki adım eksik kalır'],1,'Dört turda sekiz adım olur. Beş tur gerek.',{tip:'Dört turda kaç adım atılır?'}),
 o1('dongu','Mendil gölün karşısında. Bir turu kur, mendili al.',{sus:1,hedef:'mendil',harita:['..*','.oo','R##'],yon:0,prg:[[2,null,null,null]],dogru:[[2,'f','f','r']],sec:['l','f','r'],tip:'Kenarı yürü, köşede dön.',neden:'İki turda köşeyi döndü, mendili aldı.'}),
 o1('halay','Büyük final! Halayı baştan sona sen programla.',{boss:true,sus:1,prg:[[1,null,null,null],null],dogru:[[3,'sag','vur','sol'],'mendil'],sec:['sag','sol','vur','mendil'],ay:1,tip:'Önce tekrar eden parçayı bul. Sonda kalan adım dışarıya.',neden:'Birkaç kartla koca halay!',sv:[{prg:[[1,null,null],null],dogru:[[3,'sag','vur'],'mendil']},{dogru:[[3,'sag','vur','sol'],'mendil']},{dogru:[[4,'sol','sol','vur'],'mendil']}]})]});

kupaYaz('u2',[
 so('balonpompa','6 pompa gerek. Bu döngü balonu uçurur mu?',{cizgi:6,prg:[[7,'p']]},['Uçurur','Patlatır','Yerde bırakır'],1,'Yedi tekrar, bir fazla.',{sabit:1,tip:'Döngünün sayısını çizgiyle karşılaştır.'}),
 yer('Bu döngü bitince robot nerede durur?',{harita:['R......'],yon:1,prg:[[2,'f','f']]},[[2,0,'İki kare ileride'],[4,0,'Dört kare ileride'],[5,0,'Beş kare ileride']],1,'İki turda ikişer adım: dört.',{tip:'Bir turda kaç adım var?'}),
 so('dondurma','Bu program masaya ne koyar?',{prg:[[2,'k','t','v']]},[['dond:ttv','Bir büyük dondurma'],['dond:tv,tv','İki vişneli dondurma']],1,'Külah içeride, her turda yenisi gelir.',{tip:'Külah kartı kaç kez çalışır?'}),
 o1('dongu','Bütün çiçekler sulansın. Turu ve sayıyı ayarla.',{harita:['Rcccc'],yon:1,prg:[[1,null,null]],dogru:[[4,'f','s']],sec:['s','f'],ay:1,sus:1,tip:'Önce çiçeğe git, sonra sula.',neden:'Dört tur, dört çiçek.'}),
 so('halay','Mendil çerçevenin içinde. Kaç kez sallanır?',{prg:[[3,'sag','mendil']]},['Bir kez','Üç kez'],1,'İçerideki kart her turda çalışır.',{sabit:1,tip:'Kaç tur var?'}),
 so('dondurma','Kaç top dondurma gerekir?',{prg:[[3,'k',[2,'t']]]},['5','6','3'],1,'Üç külahın her birine iki top.',{sabit:1,tip:'Bir külahta kaç top var? Kaç külah var?'})]);

{const u=U.find(u=>u.id==='u2');u.guide=[{h:'Döngü nedir?',p:'Aynı komutları senin yerine tekrarlayan karttır. Sayısı kaçsa o kadar döner.',code:'4 kez tekrarla:\n    İleri git'},
 {h:'İçi ve dışı',p:'Yazılı programda döngünün içi biraz sağdan başlar. İçerideki satırlar her turda, dışarıdaki satır bir kez çalışır.',code:'3 kez tekrarla:\n    Top koy\nVişne koy'},
 {h:'İç içe döngü',p:'Dıştaki döngünün her turunda içteki döngü baştan sona çalışır.',code:'2 kez tekrarla:\n    Külah al\n    3 kez tekrarla:\n        Top koy'}];
 const g=typeof GLOSS!=='undefined'&&GLOSS.find(g=>g.t==='İç içe döngü');if(g){g.d='Döngünün içine konan başka bir döngü. 2 külah, her külahta 3 top: 2 × 3 = 6 top.';g.c='2 kez tekrarla:\n    Külah al\n    3 kez tekrarla:\n        Top koy'}}
})();
