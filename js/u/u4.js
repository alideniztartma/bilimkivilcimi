/* #BilimKıvılcımı · Yazılım 4. ünite (u4, Değişkenler): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   KODS: programı satır satır gerçekten çalıştıran ortak sahne kurucusu. Hesabı kodcalistir.js'teki yorumlayıcı yapar, u5 de bunu kullanır.
     prg:['göz = {0}'] ({n} boş yuva) · sec: tepsideki parçalar · dogru: yuvaların çözümü · dolu: yuvalar baştan dolu gelir
     gir:[1] bu satırlara dokununca satır içeri girer ya da dışarı çıkar, dgir:[1] doğru programda içeride olan satırlar
     mod yok  izleme ('git' ile çalışır, sor ve kelime için) · yaz  yuvaları doldur, çalıştır · canli  her düğme bir satırı hemen çalıştırır
     serbest:1 hata vermeyen her program kabul
   canavar  kutular canavarın gözünü, dişini, kolunu, rengini belirler. canli: tus:['göz = 4'], v0:'göz=2', hedefler:['göz=4'], cozum:[düğme sırası]
   koyun    koyunlar çitten atlar, sayaç kutusu sayar. n: bekleyen koyun. canli: gelen:['koyun','kopek']
   skor     yıldız tutma oyunu: '@yildiz tutunca: puan = puan + 10'. v0:'puan=0,can=3', gelen:['yildiz','tas','altin','kalp']
            mod 'oyun': tur:[[['yildiz',0],['tas',2]],...] çocuk yola dokunur, robot oraya koşar
   RES: dkutu:göz,3 · canavar:göz,diş,kol,renk · koyun · kopek · altin · kare4 */
'use strict';
(function(){
const {I,S2,S3,cl,f1,ton,q,yazi,golge,dunya,etiket}=OC,{kay,yum}=YUR;
const KISA=Math.max(innerWidth,innerHeight)/Math.min(innerWidth,innerHeight)<2.1;
const MONO='ui-monospace,SFMono-Regular,Menlo,Consolas,\'DejaVu Sans Mono\',monospace',uz=t=>[...String(t)].length;
const mono=(x,y,t,fs,c,w)=>`<text x="${f1(x)}" y="${f1(y)}" font-size="${f1(fs)}" font-weight="${w||700}" fill="${c||'#FFF8EC'}" font-family="${MONO}" textLength="${f1(uz(t)*fs*.6)}" lengthAdjust="spacingAndGlyphs" xml:space="preserve">${esc(t)}</text>`;
const KRN={'göz':'#8FC1DE','diş':'#F4E3A1',kol:'#B7D48A',renk:'#E9AFC9','sayaç':'#F0B27A',puan:'#F7D774',can:'#F2A091',kalan:'#B7D48A',ayak:'#C9B8E6',yedek:'#D8C7A4'},krn=a=>KRN[a]||'#E9DCC0';
const RENK={mor:'#9B7BC0','yeşil':'#6FAE5C',mavi:'#5C9DD0',pembe:'#E58FB2',turuncu:'#E8944A'};

/* ================= KUTU ================= */
const sade=v=>String(v).replace(/^'(.*)'$/,'$1');
/* Kutunun içindeki değer: küçük bir levha */
const levha=(x,y,v,o)=>{o=o||{};const t=sade(v),r=RENK[t],fs=o.s||(uz(t)>6?14:uz(t)>3?15:20),w=Math.max(34,uz(t)*fs*.62+14);return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(o.r||0)}) scale(${(o.z||1).toFixed(3)})" opacity="${o.o==null?1:o.o.toFixed(2)}"><rect x="${f1(-w/2)}" y="-15" width="${f1(w)}" height="31" rx="7" fill="${r||o.f||'#FFFDF6'}" ${S2}/>${yazi(0,f1(fs*.36),esc(t),{s:fs,c:r?'#fff':I})}</g>`};
const kutuC=(x,y,ad,ic,o)=>{o=o||{};const w=o.w||60,h=34,c=krn(ad),d=9;return golge(x,y+2,w*.6)+`<path d="M${f1(x-w/2)} ${f1(y-h)}l${d} ${-d}h${w-2*d}l${d} ${d}Z" fill="#8E6B3F" ${S2}/>`+(ic||'')+`<path d="M${f1(x-w/2)} ${f1(y-h)}l-8 7M${f1(x+w/2)} ${f1(y-h)}l8 7" stroke="${I}" stroke-width="7" stroke-linecap="round"/><path d="M${f1(x-w/2)} ${f1(y-h)}l-8 7M${f1(x+w/2)} ${f1(y-h)}l8 7" stroke="${ton('#C99E6C',.2)}" stroke-width="3" stroke-linecap="round"/><rect x="${f1(x-w/2)}" y="${f1(y-h)}" width="${w}" height="${h}" rx="4" fill="#C99E6C" ${S3}/><rect x="${f1(x-w/2+4)}" y="${f1(y-h+6)}" width="${w-8}" height="21" rx="5" fill="${o.yan?'#FFF3C4':c}" ${S2}/>${yazi(f1(x),f1(y-h+21.5),esc(ad),{s:uz(ad)>6?13:15})}`};
RES.dkutu=v=>{const [a,b]=String(v||'göz,3').split(',');return `<g transform="scale(1.22) translate(0 6)">${kutuC(0,24,a,b==null||b===''?'':levha(0,-21,b))}</g>`};

/* Satırın sağ tarafı: hangi kutulara bakılıyor, sayılar yerine konunca ne yazar */
const sagT=l=>l.replace(/^[^=]*=\s*/,'').trim(),solT=l=>{const m=String(l).match(/([\wÀ-ɏ]+)\s*=(?!=)/);return m&&m[1]};
const KEL=/[A-Za-z_À-ɏ][\wÀ-ɏ]*/g;
/* Kutular ve değerin yolculuğu. X: ad → x, y: taban, bas: değerin çıktığı nokta. f: o anki adım */
function kutular(AD,X,y,s,o){o=o||{};const f=s.fr,u=s.u,d=f&&f.deg,TY=y-45;let h='',on='';
 AD.forEach(a=>{const x=X(a),v0=f?f.v0[a]:s.v[a];let ic='';
  if(d===a){const R=sagT(f.metin),ref=(R.match(KEL)||[]).filter(k=>k in f.v0),hes=ref.length&&/[-+*]/.test(R),yn=f.v1[a],T0=ref.length?.58:.12,T1=ref.length?.76:.46,p=yum(kay(u,T0,T1)),g0=o.bas||[150,-10],bx=x,byy=Math.max(o.ust||16,TY-(o.bal||40));
   /* yeni değer: önce hesap balonu, sonra kutuya iniş */
   if(ref.length){const src=ref[0],sx=X(src)==null?x:X(src),k=yum(kay(u,0,.22)),cx=sx+(bx-sx)*k,cy=TY+(byy-TY)*k,yer=hes?R.replace(KEL,m=>m in f.v0?sade(f.v0[m]):m).replace('*','×').replace('-','−'):sade(f.v0[src]);
    if(p<1)on+=levha(p?bx:cx,p?byy+(TY-byy)*p:cy,hes&&u<.42?yer:yn,{f:'#FFF3C4',z:hes&&u>.4&&u<.52?1.18:1})}
   else if(p<1&&u>.02)on+=levha(g0[0]+(bx-g0[0])*p,g0[1]+(TY-g0[1])*p-Math.sin(p*Math.PI)*16,yn,{f:'#FFF3C4',z:.8+.2*p});
   if(p>=1)ic=levha(x,TY,yn,{f:'#FFF3C4',z:1+.16*Math.sin(kay(u,T1,1)*Math.PI)});
   /* eskisi uçup gider */
   if(v0!=null){const e=kay(u,T1-.08,.98);if(e<=0)ic=levha(x,TY,v0);else if(e<1)on+=levha(x-66*e,TY-46*Math.sin(e*2.5)+40*e*e,v0,{r:-200*e,o:1-e*e,f:'#E4DAC2'})}}
  else if(v0!=null)ic=levha(x,TY,v0);
  h+=kutuC(x,y,a,ic,{yan:d===a&&u>.1,w:o.w})});
 return h+on}

/* ================= PROGRAM PANELİ ================= */
const AN=/^(print|for|in|range|if|else|kez|tekrarla|koyun|atlar|tutunca|çarpınca)$/;
const cevir=l=>l.replace(/^(\s*)(\d+) kez tekrarla:/,'$1for _t in range($2):').replace(/koyun atlar/,'pass').replace(/= *(mor|yeşil|mavi|pembe|turuncu)\b/,(m,r)=>'= "'+r+'"');
const satirMetni=(s,ex)=>ex.prg.map((l,i)=>(s.gi?(s.gi[i]?'    ':'')+l.trim():l));
const doldur=(l,sl)=>l.replace(/\{(\d+)\}/g,(m,n)=>sl[+n]==null?'':sl[+n]);
/* 'göz=2,diş=7' → {göz:'2',diş:'7'} (yayın kopyası Türkçe harfli alan adı tutmaz, o yüzden yazıyla) */
const vOku=t=>{const o={};String(t||'').split(',').forEach(a=>{const [k,v]=a.split('=');if(k)o[k.trim()]=v.trim()});return o};
const yuvaN=ex=>(ex.prg||[]).reduce((m,l)=>{for(const k of l.matchAll(/\{(\d+)\}/g))m=Math.max(m,+k[1]+1);return m},0);
/* Panelin ölçüsü ve her parçanın yeri */
function duzen(s,ex,py){const L=satirMetni(s,ex),RH=py?KISA?22:25:KISA?28:31,enU=ex.sec?Math.min(8,Math.max(...ex.sec.map(uz))):4,x0=ex.gir?34:15;
 const olc=fs=>{const cw=fs*.6;return L.map((l,r)=>{let x=x0;const T=[];for(const m of l.matchAll(/\{(\d+)\}|"[^"]*"?|@[a-z]+|[A-Za-z_À-ɏ][\wÀ-ɏ]*|\d+|\s+|[<>=!]=|./g)){const t=m[0];let k='x',w=uz(t)*cw,n;
   if(m[1]!=null){n=+m[1];k='yuva';const v=s.sl[n];w=(v==null?enU:uz(v))*cw+14;w=Math.max(w,30)}
   else if(t[0]==='@'){k='res';w=RH-2}else if(t[0]==='"')k='yazi';else if(/^\d/.test(t))k='sayi';else if(/^\s/.test(t))k='bos';
   else if(!py&&(ex.kutu||[]).includes(t)){k='kutu';w+=10}else if(!py&&RENK[t]){k='renk';w+=10}else if(AN.test(t))k='an';else if(/^[A-Za-zÀ-ɏ_]/.test(t))k='ad';
   T.push({k,t:t.replace('@',''),x,w,n,r});x+=w}return{T,w:x}})};
 let fs=py?15.5:16.5,D=olc(fs);while(fs>12.5&&Math.max(...D.map(d=>d.w))>346){fs-=.5;D=olc(fs)}return{D,L,RH,fs,h:L.length*RH+16,yc:i=>13+RH*(i+.5)}}
const YR={yazi:'#CDE8A8',sayi:'#FFC27A',an:'#8FD0F0',ad:'#FFF8EC',x:'#FFF8EC'};
/* Parçanın içi: tepsideki kartta ve yuvada aynı yazı */
const parca=(t,x,y,fs)=>mono(x-uz(t)*fs*.3,y+fs*.34,t,fs,I,800);
function panel(s,ex,d,py){const f=s.fr,ak=f?f.ln:s.hl;let o=`<rect x="6" y="10" width="348" height="${d.h-8}" rx="13" fill="${I}" opacity=".35"/><rect x="6" y="6" width="348" height="${d.h-8}" rx="13" fill="#2F2E24" ${S2}/>`;
 d.D.forEach((l,i)=>{const y=d.yc(i)-2,gr=ex.gir&&ex.gir.includes(i)&&ex.mod,hat=s.hata&&s.hata.ln===i;if(ak===i||hat)o+=`<rect x="10" y="${f1(y-d.RH/2+1)}" width="340" height="${d.RH-2}" rx="8" fill="${hat?'#8E2B22':'#55704A'}"/>`;
  let r='';l.T.forEach(t=>{const by=y+d.fs*.34;if(t.k==='bos')return;
   if(t.k==='yuva'){const v=s.sl[t.n],h=d.RH-4,sc=s.sel===t.n,et=ex.mod&&ex.mod!=='canli';r+=`<g ${et?`data-k="c${t.n}" aria-label="${v==null?'Boş yuva':esc(v)}"`:''}>${et?`<rect x="${f1(t.x)}" y="${f1(y-Math.max(h,34)/2)}" width="${f1(t.w)}" height="${Math.max(h,34)}" fill="transparent"/>`:''}<g class="${v==null&&!s.mesgul?'ia-nab':''}"><rect x="${f1(t.x+1.5)}" y="${f1(y-h/2)}" width="${f1(t.w-3)}" height="${h}" rx="7" fill="${v==null?'#FFF3C4':sc?'#FFE58A':'#F3E6C6'}" stroke="${v==null||sc?GK.ember:I}" stroke-width="${sc?4:2.5}" ${v==null?'stroke-dasharray="5 4"':''}/>${v==null?yazi(f1(t.x+t.w/2),f1(y+6),'?',{s:17,c:GK.terra}):parca(v,t.x+t.w/2,y,d.fs)}</g></g>`}
   else if(t.k==='kutu'||t.k==='renk')r+=`<rect x="${f1(t.x+1)}" y="${f1(y-d.RH/2+4)}" width="${f1(t.w-2)}" height="${d.RH-8}" rx="6" fill="${t.k==='renk'?RENK[t.t]:krn(t.t)}" stroke="#FFF8EC" stroke-width="1.500"/>${mono(t.x+5,by,t.t,d.fs,t.k==='renk'?'#fff':I,800)}`;
   else if(t.k==='res')r+=`<g transform="translate(${f1(t.x+t.w/2)} ${f1(y)}) scale(${((d.RH-3)/100).toFixed(3)})">${iaRes(t.t)}</g>`;
   else r+=mono(t.x,by,t.t,d.fs,YR[t.k]||YR.x)});
  if(gr){const ic=s.gi[i];r+=`<path d="${ic?`M27 ${y}H13M18 ${y-5}L13 ${y}L18 ${y+5}`:`M13 ${y}H27M22 ${y-5}L27 ${y}L22 ${y+5}`}" fill="none" stroke="${GK.yellow}" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>`}
  o+=gr?`<g data-k="l${i}" aria-label="${esc(d.L[i].trim())}: ${s.gi[i]?'içeride':'dışarıda'}"><rect x="8" y="${f1(y-d.RH/2)}" width="344" height="${d.RH}" rx="8" fill="${ak===i||hat?'transparent':'#46442F'}" stroke="${GK.yellow}" stroke-width="1.500" stroke-dasharray="5 5"/>${r}</g>`:r;
  /* koşulun cevabı ve turun numarası */
  const b=f&&f.rz&&f.ln===i?f.rz:s.rz&&s.rz[i];if(b)o+=etiket(b.x||(350-(uz(b.t)*8.500+14)/2-2),y,b.t,{s:13,f:b.f})});
 return o}

/* ================= ÇALIŞTIRMA ================= */
/* Programı yorumlayıcıda çalıştır, adımlara böl: {ln, metin, v0, v1, deg, o0, o1, hata} */
function calistir(L,o){const K=EXT.kod._t,/* yorumlayıcının gerçek Python'dan ayrıldığı üç yer */yz=L.findIndex(l=>/\([^()]*\b(else|for|if|in)\b/.test(l.replace(/"[^"]*"/g,'""'))),R=yz>=0?{tr:[],err:{m:'',ln:yz}}:K.run(L.map(l=>cevir(l).replace(/(\w+) \* ("[^"]*")/g,'$2 * $1').replace('print(print)','print("<built-in function print>")')).join('\n'),'py'),F=[];let v=Object.assign({},o&&o.v0),out=[],f=null,oz={};
 R.tr.forEach(t=>{if(t.ln!=null){f={ln:t.ln,metin:L[t.ln],v0:v,v1:v,o0:out,o1:out,deg:null};const a=solT(L[t.ln]||'');if(a&&!/^\s*(if|for|else|print)\b/.test(L[t.ln]))f.deg=a;F.push(f)}else if(t.vars&&f){v=Object.assign({},t.vars);delete v._t;f.v1=v}else if(t.out&&f){out=t.out;f.o1=out}});
 F.forEach((a,i)=>{const m=a.metin||'';if(/^\s*if\b/.test(m)){const n=F[i+1],gi=s=>s.match(/^\s*/)[0].length,ev=!!n&&n.ln===a.ln+1&&gi(n.metin)>gi(m);a.rz={t:ev?'evet':'hayır',f:ev?'#CDE8A8':'#F2B5A5'}}
  const g=m.match(/^\s*for\s+(\w+)/)||/kez tekrarla/.test(m)&&['','_t'];if(g){oz[a.ln]=(oz[a.ln]||0)+1;a.rz=g[1]==='_t'?{t:oz[a.ln]+'. tur',f:'#FFE58A'}:{t:g[1]+' = '+a.v1[g[1]],f:'#FFE58A'};a.dongu=1}});
 if(R.err){const h=hataSoz(R.err,L,v),son=F[F.length-1];if(son&&son.ln===R.err.ln&&!son.rz)son.hata=h;else F.push({ln:Math.max(0,Math.min(L.length-1,R.err.ln||0)),metin:L[R.err.ln]||'',v0:v,v1:v,o0:out,o1:out,deg:null,hata:h})}
 return{F,v,out,hata:R.err?hataSoz(R.err,L,v):null,hln:R.err&&R.err.ln}}
/* Python'un hata iletisi, çocuk diliyle */
function hataSoz(e,L,v){const m=e.m,l=(L[e.ln]||'').trim();let k=m.match(/«(.+?)» diye bir (kutu|komut)/);
 if(k){const ay=Object.keys(v||{}).find(a=>a!==k[1]&&a.toLocaleLowerCase('tr')===k[1].toLocaleLowerCase('tr'));if(ay)return`${k[1]} ile ${ay} ayrı adlar. Büyük harfe dikkat!`;return k[2]==='komut'?`“${k[1]}” diye bir komut bilmiyorum.`:`${k[1]} diye bir kutu yok. Yazıysa tırnak ister.`}
 if(/Tırnak kapan/.test(m))return'Tırnağın biri eksik.';
 if(/girintili\) olmalı/.test(m))return'Bu satır içeriden başlamalı.';if(/Girinti/.test(m))return'Satırın başındaki boşluk yanlış.';if(/içeride en az/.test(m))return'İki noktadan sonra içeride bir satır olmalı.';
 if(/^(if|for|else)\b/.test(l)&&!/:$/.test(l))return'Satırın sonunda iki nokta (:) olmalı.';
 if(/toplanamaz/.test(m))return'Yazı ile sayı toplanmaz.';return'Bu satırı anlayamadım.'}

/* ================= ORTAK SAHNE =================
   o: {py?, arka(ex,g,s), ciz(ex,g,s), hiz(f,j,ex), neden(ex,R,H), cerceve?(L,ex), bek?, kutla?, ses?(f), canli?:{…}} */
function yap(ad,o){
 const CS=8.700,ku=(t,py)=>Math.max(46,uz(t)*CS+18);
 /* tepsi: parçalar satırlara dizilir */
 const tepsi=ex=>{const M=ex.mod==='canli'?ex.tus:ex.sec||[],en=ex.mod==='canli'?344:276,rh=KISA?40:44,R=[[]];let x=0;M.forEach((t,i)=>{const w=ku(t);if(x+w>en&&R[R.length-1].length){R.push([]);x=0}R[R.length-1].push({i,t,w});x+=w+8});const P=[];R.forEach((r,j)=>{const W=r.reduce((a,b)=>a+b.w+8,-8);let x=(ex.mod==='canli'?180:146)-W/2;r.forEach(k=>{P[k.i]={t:k.t,x:x+k.w/2,w:k.w,r:j};x+=k.w+8})});return{P,n:R.length,rh,h:Math.max(ex.mod==='canli'?0:KISA?64:70,R.length*rh+12)}};
 const bosS=ex=>({sl:ex.dolu||Array(yuvaN(ex)).fill(null),gi:ex.gir?ex.prg.map(l=>/^\s/.test(l)):null});
 const GM=new Map(),olc=(ex,s)=>{const d=!ex.prg?{h:0,D:[],L:[],RH:0,yc:()=>0}:duzen(s||bosS(ex),ex,o.py),T=ex.mod?KISA?284:300:KISA?212:226,tp=ex.mod&&ex.mod!=='oyun'?tepsi(ex):{P:[],n:0,h:0,rh:0},A=Math.min(ex.en||999,T-d.h-tp.h);return{d,tp,Y0:d.h,A,y1:d.h+A,H:d.h+A+tp.h,ty:r=>d.h+A+8+tp.rh*(r+.5)}};
 const metin=(ex,sl,gi)=>ex.prg.map((l,i)=>doldur(gi?(gi[i]?'    ':'')+l.trim():l,sl));
 const kos=(ex,L)=>o.cerceve?o.cerceve(L,ex):calistir(L);
 const hedef=ex=>{if(ex.hedefler)return null;let h=GM.get(ex);if(!h){h=kos(ex,metin(ex,ex.dogru||ex.dolu||[],ex.dgir?ex.prg.map((_,i)=>ex.dgir.includes(i)):ex.gir?bosS(ex).gi:null));if(GM.size>60)GM.clear();GM.set(ex,h)}return h};
 const coz=(s,ex)=>{const t=[];if(ex.gir)ex.gir.forEach(i=>{if(!!s.gi[i]!==(ex.dgir||[]).includes(i))t.push('l'+i)});(ex.dogru||[]).forEach((v,i)=>{if(s.sl[i]===v)return;if(s.sel!==i&&(s.sl[i]!=null||s.sl.findIndex(a=>a==null)!==i&&!t.length))t.push('c'+i);t.push('e'+ex.sec.indexOf(v))});return t.concat('git')};
 const hz=(f,j,ex)=>o.hiz(f,j,ex);
 const D=OYN[ad]={olc,yuk:ex=>olc(ex).H,ip:'Yuvayı doldur, yeşil düğmeye bas.',hedef,kos:(ex,sl,gi)=>kos(ex,metin(ex,sl||ex.dogru||ex.dolu||[],gi)),
  coz(ex){if(ex.mod==='canli'||ex.mod==='oyun')return o.canliCoz(ex);return ex.mod?coz(this.bas(ex),ex):['git']},
  sure:ex=>{const R=kos(ex,metin(ex,ex.dolu||[],null));return Math.round((R.F.reduce((t,f,j)=>t+hz(f,j,ex),0)+(R.hata?2.2:o.bek||1.6))*1000+450)},
  bas(ex){if(ex.mod)this.ip=ex.gir?'Kesikli satıra dokun: içeri girer ya da dışarı çıkar.':ex.mod==='canli'?'Bir düğmeye bas, kutuya bak.':ex.mod==='oyun'?'Bir yola dokun, robot oraya koşar.':'Bir parçaya dokun, yuvaya girsin. Sonra çalıştır.';const b=bosS(ex),v=vOku(ex.v0);return Object.assign({sl:b.sl.slice(),gi:b.gi&&b.gi.slice(),sel:null,F:[],j:0,u:0,fr:null,v,out:[],q:[],t:0,e:0,h:0,n:0,rz:null,hata:null,hd:ex.mod&&ex.mod!=='canli'&&ex.mod!=='oyun'?hedef(ex):null},o.ilkHal?o.ilkHal(ex):{})},
  bitti:s=>!!s.ok&&s.t>(o.kutla||1.1),
  parmak(s,ex,m){if(s.mesgul||s.ok)return null;const g=olc(ex,s);if(o.canliParmak&&(ex.mod==='canli'||ex.mod==='oyun')){return m>=2||!s.el&&!ex.sus?o.canliParmak(s,ex,g):null}if(m<2&&(s.el||ex.sus))return null;const k=coz(s,ex)[0];if(k==='git')return{x:322,y:g.y1+g.tp.h/2+2};if(k[0]==='l')return{x:60,y:g.d.yc(+k.slice(1))};if(k[0]==='c'){const n=+k.slice(1);for(const l of g.d.D)for(const t of l.T)if(t.k==='yuva'&&t.n===n)return{x:t.x+t.w/2,y:g.d.yc(t.r)}}const p=g.tp.P[+k.slice(1)];return p?{x:p.x,y:g.ty(p.r)}:null},
  basla(s,ex,F,A){s.F=F;s.j=0;s.u=0;s.fr=F[0];s.mesgul=1;s.e=0;s.rz={};if(F[0]&&F[0].hata===undefined&&o.ses)A.ses(o.ses(F[0]))},
  sifir(s,ex){s.v=vOku(ex.v0);s.out=[];s.fr=null;s.bitik=0;s.hata=null;s.f=null;s.rz=null;s.kaldi=0;s.e=0;if(o.ilkHal)Object.assign(s,o.ilkHal(ex))},
  dokun(s,k,A,ex){if(s.ok)return;if(ex.mod==='canli'||ex.mod==='oyun'){o.canliDokun(s,k,A,ex,D);return}
   if(s.mesgul)return;s.el=1;
   if(k==='git'){if(s.sl.some(v=>v==null)){A.de('Önce boş yuvayı doldur.');return}s.sel=null;D.sifir(s,ex);const R=kos(ex,metin(ex,s.sl,s.gi));s.R=R;A.ses('on');D.basla(s,ex,R.F,A);return}
   if(s.kaldi||s.bitik)D.sifir(s,ex);
   if(k[0]==='l'){const i=+k.slice(1);s.gi[i]=!s.gi[i];A.ses('whoosh');return}
   if(k[0]==='c'){const n=+k.slice(1);if(s.sel===n&&s.sl[n]!=null){s.sl[n]=null;s.sel=null;A.ses('tap');return}s.sel=n;A.ses('pick');A.de('Şimdi buraya girecek parçayı seç.');return}
   if(k[0]==='e'){let n=s.sel;if(n==null)n=s.sl.findIndex(v=>v==null);if(n<0){if(s.sl.length===1)n=0;else{A.de('Önce değiştireceğin yuvaya dokun.');return}}s.sl[n]=ex.sec[+k.slice(1)];s.sel=null;A.ses('pick')}},
  ciz(s,ex){const g=olc(ex,s);let h=o.arka(ex,g,s)+'<g data-a="dn"></g>'+(g.d.D.length?panel(s,ex,g.d,o.py):'')+(o.ust?o.ust(s,ex,g):'');if(!g.tp.h)return h;
   h+=g.tp.P.map((p,i)=>{const y=g.ty(p.r),H=g.tp.rh-8,kull=ex.mod==='canli'&&s.mesgul&&!o.canliP;return `<g data-k="e${i}" aria-label="${esc(p.t)}" ><rect x="${f1(p.x-p.w/2-3)}" y="${f1(y-g.tp.rh/2)}" width="${f1(p.w+6)}" height="${g.tp.rh}" fill="transparent"/><g class="${s.sel!=null?'ia-nab':''}" opacity="${kull?.65:1}"><rect x="${f1(p.x-p.w/2)}" y="${f1(y-H/2+4)}" width="${f1(p.w)}" height="${H}" rx="10" fill="#8E7F5C" ${S2}/><rect x="${f1(p.x-p.w/2)}" y="${f1(y-H/2)}" width="${f1(p.w)}" height="${H}" rx="10" fill="${o.tusRenk&&ex.mod==='canli'?o.tusRenk(p.t):RENK[p.t]||(!o.py&&KRN[p.t])||'#F3E6C6'}" ${S2}/>${mono(p.x-uz(p.t)*4.350,y+5,p.t,14.5,RENK[p.t]?'#fff':I,800)}</g></g>`}).join('');
   if(ex.mod==='canli')return h;
   const dolu=!s.mesgul&&!s.sl.some(v=>v==null),x=322,by=g.y1+g.tp.h/2;return h+`<g data-k="git" aria-label="Çalıştır" ${s.mesgul?'aria-disabled="true"':''}><rect x="${x-36}" y="${f1(by-32)}" width="74" height="66" fill="transparent"/><g class="${dolu&&s.el&&!s.kaldi?'ia-nab':''}"><circle cx="${x}" cy="${f1(by+4)}" r="27" fill="${ton(GK.green,-.45)}" ${S2}/><circle cx="${x}" cy="${f1(by-1)}" r="27" fill="${dolu?GK.green:'#A9B49A'}" ${S3}/><path d="M${x-8} ${f1(by-14)}L${x+14} ${f1(by-1)}L${x-8} ${f1(by+12)}Z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></g></g>`},
  hareket(svg,s,dt,A,ex){const g=olc(ex,s),n=q(svg,'dn');s.t+=dt;s.e+=dt;
   if(s.mesgul&&s.fr){const f=s.fr,u0=s.u;s.u=Math.min(1,s.u+dt/hz(f,s.j,ex));if(o.an)o.an(s,u0,A,ex);
    if(s.u>=1){s.v=f.v1;s.out=f.o1;if(f.rz)s.rz=Object.assign({},s.rz,{[f.ln]:f.rz});if(f.bitince)f.bitince(s);
     if(f.hata){s.hata={ln:f.ln,m:f.hata};s.fr=null;s.mesgul=0;s.e=0;s.t=0;s.f=f.hata;if(ex.mod&&!A.izle){s.kaldi=1;A.yanlis(f.hata)}else s.bitik=1;A.yenile();return}
     if(s.j<s.F.length-1){s.j++;s.u=0;s.fr=s.F[s.j];if(o.ses)A.ses(o.ses(s.fr));A.yenile();return}
     s.fr=null;s.mesgul=0;s.e=0;s.t=0;
     if(ex.mod==='canli'||ex.mod==='oyun'){o.canliSon(s,A,ex,D);A.yenile();return}
     if(ex.mod&&!A.izle){const H=hedef(ex),R=s.R,fr=ex.serbest?null:o.neden(ex,R,H,s);if(fr){s.f=fr;s.kaldi=1;A.yanlis(fr)}else{s.ok=1;A.ses('coin')}}else s.bitik=1;
     A.yenile();return}}
   if(n)n.innerHTML=o.ciz(ex,g,s)}};
 return D}
window.KODS={yap,kutular,kutuC,levha,calistir,mono,sade,krn,KISA,MONO};

/* ================= CANAVAR ================= */
function canavar(v,x,y,z,t){v=v||{};const c=RENK[sade(v.renk)]||RENK.mor,g=v['göz'],d=v['diş'],k=Math.min(8,+v.kol||0);let o=golge(0,2,44);
 for(let i=0;i<k;i++){const s=i%2?1:-1,yy=-60+Math.floor(i/2)*15,dy=-16+Math.sin((t||0)*6+i)*5;o+=`<path d="M${s*36} ${yy}Q${s*58} ${yy+8} ${s*62} ${f1(yy+dy)}" fill="none" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M${s*36} ${yy}Q${s*58} ${yy+8} ${s*62} ${f1(yy+dy)}" fill="none" stroke="${ton(c,.2)}" stroke-width="7" stroke-linecap="round"/><circle cx="${s*62}" cy="${f1(yy+dy-2)}" r="7" fill="${ton(c,.2)}" ${S2}/>`}
 o+=`<path d="M-20 -4v8h-10M20 -4v8h10" fill="none" stroke="${I}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M-26 -84Q-34 -98 -26 -106Q-16 -98 -14 -88ZM26 -84Q34 -98 26 -106Q16 -98 14 -88Z" fill="${GK.gold}" ${S2}/><path d="M0 -94C36 -94 46 -62 44 -34C43 -10 30 0 0 0C-30 0 -43 -10 -44 -34C-46 -62 -36 -94 0 -94Z" fill="${c}" ${S3}/><path d="M-32 -66Q-28 -80 -14 -85" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/><ellipse cx="0" cy="-14" rx="20" ry="9" fill="${ton(c,.35)}"/>`;
 const n=Math.min(9,Math.max(0,+g||0)),R=n<4?[n]:n<7?[Math.ceil(n/2),Math.floor(n/2)]:n<9?[3,3,n-6].sort((a,b)=>b-a):[3,3,3],r=n<2?15:n<4?11.5:n<7?9.5:8;
 if(g!=null)R.forEach((m,j)=>{for(let i=0;i<m;i++){const ex=(i-(m-1)/2)*(r*2+3),ey=-60+(j-(R.length-1)/2)*(r*2+1)-(R.length>2?2:0);o+=`<circle cx="${f1(ex)}" cy="${f1(ey)}" r="${r}" fill="#fff" ${S2}/><circle cx="${f1(ex+Math.sin((t||0)*1.3)*r*.25)}" cy="${f1(ey+r*.12)}" r="${f1(r*.45)}" fill="${I}"/>`}});
 if(d!=null){const m=Math.min(9,+d||0),w=Math.min(11,50/Math.max(1,m));o+=`<path d="M-29 -34H29Q27 -14 0 -14Q-27 -14 -29 -34Z" fill="#5A2430" ${S2}/>`+Array.from({length:m},(_,i)=>{const a=(i-m/2)*w;return `<path d="M${f1(a+.6)} -33h${f1(w-1.2)}l${f1(-(w-1.2)/2)} 13Z" fill="#fff" stroke="${I}" stroke-width="1.200" stroke-linejoin="round"/>`}).join('')}
 else o+=`<path d="M-14 -30Q0 -20 14 -30" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"/>`;
 return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${z.toFixed(3)})">${o}</g>`}
RES.canavar=v=>{const [a,b,c,r]=String(v||'3,4,2,mor').split(',');return canavar({'göz':a||null,'diş':b||null,kol:c||0,renk:r},0,44,.86)};
const adlar=ex=>ex.kutu,VAD={'göz':'göz','diş':'diş',kol:'kol'};
const poster=(x,y,z,v)=>`<g transform="translate(${x} ${f1(y)}) scale(${z.toFixed(3)})"><path d="M0 -58V-50" stroke="${I}" stroke-width="5"/><rect x="-37" y="-50" width="74" height="98" rx="5" fill="${ton('#B98A4E',-.2)}" ${S2}/><rect x="-34" y="-47" width="68" height="92" rx="3" fill="#FFF8EC" ${S2}/>${yazi(0,-33,'İSTENEN',{s:13,c:GK.terra})}${canavar(v,0,40,.56)}</g>`;
yap('canavar',{bek:1.4,kutla:1.2,hiz:(f,j)=>f.hata?.8:/[A-Za-zÀ-ɏ]/.test(sagT(f.metin).replace(/mor|yeşil|mavi|pembe|turuncu/,''))?2.1:1.35,ses:()=>'whoosh',
 neden(ex,R,H){if(R.hata)return R.hata;for(const a of ex.kutu){const r=R.v[a],h=H.v[a];if(r===h)continue;if(r==null)return`${a} kutusu boş kaldı.`;if(h==null)return`Canavarda ${a} olmayacaktı.`;return a==='renk'?`Canavar ${sade(r)} oldu, resimdeki ${sade(h)}.`:`Canavarda ${r} ${a} var, resimde ${h}.`}return null},
 arka:(ex,g)=>dunya(g.H,g.y1-14,'lab'),
 ciz(ex,g,s){const y=g.y1-10,K=ex.kutu,m=K.length,w=m>2?52:60,X=a=>{const i=K.indexOf(a);return i<0?null:(ex.mod?m>2?36:44:50)+i*(m>2?62:78)},f=s.fr,v=f&&s.u>.78?f.v1:f?f.v0:s.v,he=ex.mod&&(ex.hedefler?vOku(ex.hedefler[Math.min(s.h,ex.hedefler.length-1)]):s.hd.v),pop=f&&f.deg&&s.u>.78?1+.1*Math.sin(kay(s.u,.78,1)*Math.PI):1,zip=s.ok?Math.abs(Math.sin(s.e*7))*Math.max(0,9-s.e*5):0,MX=ex.mod?296:m>2?298:m>1?264:222,kl=K.includes('kol'),z=Math.min(1.12,(g.A-18)/112,ex.mod&&kl?.96:9);
  let bal=40;const top=g.Y0+17;const h=kutular(K,X,y,s,{w,ust:top,bal,bas:[200,g.d.D.length&&f?g.d.yc(f.ln):g.y1+20]});
  return `<path d="M${f1(MX-52*z)} ${y+3}h${f1(104*z)}" stroke="${I}" stroke-width="9" stroke-linecap="round"/><path d="M${f1(MX-52*z)} ${y+3}h${f1(104*z)}" stroke="#B98A4E" stroke-width="4" stroke-linecap="round"/>`+(he?poster(m>2?208:kl?196:205,g.Y0+g.A*.47,Math.min(kl?.84:.95,(g.A-24)/112),he):'')+h+canavar(v,MX,y-1-zip,z*pop*(ex.mod?.86:1),s.t)},
 canliP:0,tusRenk:t=>krn(solT(t)),canliCoz:ex=>ex.cozum.map(i=>'e'+i),
 canliParmak(s,ex,g){const p=g.tp.P[ex.cozum[Math.min(s.n,ex.cozum.length-1)]];return p&&{x:p.x,y:g.ty(p.r)}},
 canliDokun(s,k,A,ex,D){if(s.mesgul){if(s.q.length<4)s.q.push(k);return}s.el=1;const l=ex.tus[+k.slice(1)],on=Object.keys(s.v),R=calistir(on.map(a=>a+' = '+s.v[a]).concat(l)),f=R.F[R.F.length-1];if(!f||f.hata)return;f.ln=-1;s.n++;f.tus=+k.slice(1);D.basla(s,ex,[f],A)},
 canliSon(s,A,ex,D){const H=vOku(ex.hedefler[s.h]),ay=Object.keys(H).every(a=>String(s.v[a])===String(H[a]));if(ay){s.h++;if(s.h>=ex.hedefler.length){s.h--;s.ok=1;A.ses('coin');return}A.ses('coin');A.de('Oldu! Şimdi yeni resme bak.','ok');s.n=ex.cozum.length;}
  else{const a=Object.keys(H).find(a=>String(s.v[a])!==String(H[a]));if(ex.birer)A.de(`Şimdi ${s.v[a]} ${a}. Resimde ${H[a]} var.`);else A.yanlis(`Şimdi ${s.v[a]} ${a} oldu. Resimde ${H[a]} var.`)}
  if(s.q.length)D.dokun(s,s.q.shift(),A,ex)}});

/* ================= KOYUN ================= */
const koyunC=(x,y,z,t,r)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r||0)}) scale(${z.toFixed(3)})"><path d="M-14 -14V0M-5 -14V0M7 -14V0M15 -14V0" stroke="${I}" stroke-width="5" stroke-linecap="round"/><path d="M-20 -14C-32 -16 -30 -32 -20 -32C-20 -44 -4 -46 0 -38C6 -46 20 -42 19 -32C30 -30 28 -14 18 -14C12 -8 -14 -8 -20 -14Z" fill="#FBF6EA" ${S3}/><ellipse cx="25" cy="-32" rx="10" ry="12" fill="#5B5245" ${S2}/><path d="M17 -40l-8 -1 5 7Z" fill="#5B5245" ${S2}/><circle cx="27" cy="-34" r="3" fill="#fff"/><circle cx="28" cy="-34" r="1.500" fill="${I}"/></g>`;
const kopekC=(x,y,z,t,r)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r||0)}) scale(${z.toFixed(3)})"><path d="M-16 -14V0M-8 -14V0M8 -14V0M15 -14V0" stroke="${I}" stroke-width="7" stroke-linecap="round"/><path d="M-20 -22Q-32 -30 -30 -40" fill="none" stroke="${I}" stroke-width="8" stroke-linecap="round"/><path d="M-20 -22Q-32 -30 -30 -40" fill="none" stroke="#C98B4E" stroke-width="4" stroke-linecap="round"/><rect x="-22" y="-28" width="42" height="17" rx="8" fill="#C98B4E" ${S3}/><path d="M12 -44H28Q31 -36 40 -34Q41 -25 30 -25H16Q9 -32 12 -44Z" fill="#C98B4E" ${S3}/><path d="M13 -44Q5 -40 8 -28Q15 -28 17 -40Z" fill="#7A4A26" ${S2}/><circle cx="25" cy="-37" r="2.500" fill="${I}"/><circle cx="39" cy="-33" r="3" fill="${I}"/></g>`;
RES.koyun=()=>`<g transform="translate(-2 38)">${koyunC(0,0,1.55)}</g>`;RES.kopek=()=>`<g transform="translate(-4 38)">${kopekC(0,0,1.45)}</g>`;
const HAY={koyun:koyunC,kopek:kopekC};
yap('koyun',{bek:1.5,kutla:1.2,ses:f=>/koyun atlar/.test(f.metin)?'whoosh':f.dongu?'tick':'tap',
 hiz:(f,j,ex)=>{const hy=j>9?.42:j>6?.52:j>3?.72:1;return(f.hayvan?1.25:/koyun atlar/.test(f.metin)?.8:f.dongu?.35:f.deg&&/[A-Za-zÀ-ɏ]/.test(sagT(f.metin))?1.35:.95)*hy},
 ilkHal:ex=>({at:[],sira:0}),
 neden(ex,R,H,s){const a=ex.kutu[0],n=s.at.length;if(R.v[a]===H.v[a])return null;return a==='kalan'?`Geride ${ex.n-n} koyun var, kutuda ${R.v[a]} yazıyor.`:a==='ayak'?`${n} koyunun ${n*4} ayağı var, kutuda ${R.v[a]} yazıyor.`:`${n} koyun atladı, kutuda ${R.v[a]} yazıyor.`},
 arka:(ex,g)=>dunya(g.H,g.y1-16,'bahce'),
 ciz(ex,g,s){const y=g.y1-12,f=s.fr,z=Math.min(.95,(g.A-22)/70),zK=z*.86,FX=184,u=s.u,at=f&&(f.hayvan||/koyun atlar/.test(f.metin)),canli=ex.mod==='canli',G=canli?ex.gelen:Array(Math.max(ex.n||5,0)).fill('koyun'),i=s.at.length,ar=Math.min(38,(330-FX-24)/Math.max(1,G.length)),zJ=Math.min(zK,ar/50);let o='';
  const SX=j=>FX-38-(j-i)*41*z,YX=j=>FX+24+(j+.5)*ar;
  /* çit */
  const cit=`<path d="M${FX-13} ${y}V${f1(y-34*z)}M${FX+13} ${y}V${f1(y-34*z)}M${FX-20} ${f1(y-12*z)}H${FX+20}M${FX-20} ${f1(y-26*z)}H${FX+20}" stroke="${I}" stroke-width="11" stroke-linecap="round"/><path d="M${FX-13} ${y}V${f1(y-34*z)}M${FX+13} ${y}V${f1(y-34*z)}M${FX-20} ${f1(y-12*z)}H${FX+20}M${FX-20} ${f1(y-26*z)}H${FX+20}" stroke="#D9B27A" stroke-width="5" stroke-linecap="round"/>`;
  s.at.forEach((h,j)=>{o+=HAY[h](YX(j),y+(j%2?3:0),zJ)});
  for(let j=G.length-1;j>=i+(at?1:0);j--){const x=SX(j)-(at?-yum(kay(u,.5,1))*41*z:0);if(x>90)o+=HAY[G[j]](x,y+(j%2?2:0),zK)}
  o+=cit;if(at){const p=yum(kay(u,.05,f.hayvan?.55:.95)),x0=SX(i),x1=YX(i);o+=HAY[G[i]||'koyun'](x0+(x1-x0)*p,y-Math.sin(p*Math.PI)*Math.min(50,g.A-46),zK+(zJ-zK)*p,0,-18*Math.cos(p*Math.PI)*(p>0&&p<1?1:0))}
  /* sayılan koyunlar: son levha */
  if((s.bitik||s.kaldi||s.ok)&&!canli&&i){const a=ex.kutu[0],t=a==='kalan'?`Geride ${G.length-i} koyun`:`${i} koyun`,tx=a==='kalan'?134:Math.min(304,(YX(0)+YX(i-1))/2);if(a!=='kalan'||G.length>i)o+=etiket(tx,Math.max(g.Y0+16,y-50*z),t,{s:14,f:'#FFF3C4'})}
  const fk=f&&f.hayvan?Object.assign({},f,{deg:f.deg}):f,uk=f&&f.hayvan?kay(u,.35,1):u;
  return o+kutular(ex.kutu,()=>44,y+2,{fr:fk,u:uk,v:s.v},{w:ex.kutu[0]==='sayaç'?64:60,ust:g.Y0+17,bal:36,bas:[150,f&&f.ln>=0&&g.d.D.length?g.d.yc(f.ln):y-60]})},
 an(s,u0,A,ex){const f=s.fr;if(s.u>=1&&(f.hayvan||/koyun atlar/.test(f.metin)))f.bitince=s=>{s.at=s.at.concat(f.hayvan||'koyun')}},
 canliP:1,tusRenk:t=>/sayaç/.test(t)?KRN['sayaç']:'#E4DAC2',canliCoz:ex=>ex.gelen.map(h=>h==='koyun'?'e0':'e1'),
 canliParmak:(s,ex,g)=>{const p=g.tp.P[ex.gelen[s.at.length]==='koyun'?0:1];return{x:p.x,y:g.ty(p.r)}},
 canliDokun(s,k,A,ex,D){if(s.mesgul){if(s.q.length<2)s.q.push(k);return}s.el=1;const h=ex.gelen[s.at.length];if(!h)return;const say=k==='e0';if(say&&h!=='koyun'){A.yanlis('Bu bir köpek! Yalnız koyunları sayıyoruz.');s.q=[];return}if(!say&&h==='koyun'){A.yanlis('Bu bir koyun. Onu da saymalısın.');s.q=[];return}
  const n=+s.v['sayaç'];D.basla(s,ex,[{ln:-1,metin:say?ex.tus[0]:'',v0:s.v,v1:say?{'sayaç':String(n+1)}:s.v,o0:[],o1:[],deg:say?'sayaç':null,hayvan:h}],A);A.ses('whoosh')},
 canliSon(s,A,ex,D){if(s.at.length>=ex.gelen.length){s.ok=1;A.ses('coin');return}if(s.q.length)D.dokun(s,s.q.shift(),A,ex)}});

/* ================= SKOR ================= */
RES.altin=()=>`<circle r="40" fill="#FFF3C4" opacity=".8"/><path d="M0 -40L11 -13L40 -11L18 8L25 37L0 21L-25 37L-18 8L-40 -11L-11 -13Z" fill="${GK.yellow}" ${S3}/>${yazi(0,12,'×2',{s:26})}`;
RES.kalp=()=>`<path d="M0 36C-46 6 -40 -34 -18 -34C-6 -34 0 -24 0 -18C0 -24 6 -34 18 -34C40 -34 46 6 0 36Z" fill="${GK.red}" ${S3}/><path d="M-26 -14Q-24 -24 -14 -24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
RES.kare4=()=>`<rect x="-34" y="-34" width="68" height="68" rx="3" fill="${GK.gold}" ${S3}/>${[[-34,-34],[34,-34],[-34,34],[34,34]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="${GK.red}" ${S2}/>`).join('')}`;
RES.oyunrobot=()=>`<g transform="translate(0 40) scale(1.35)">${sepetli(0,0,1,0)}</g>`;
const sepetli=(x,y,z,k)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1((k||0)*8)}) scale(${z.toFixed(3)})">${golge(0,2,20)}<path d="M-9 -8V0M9 -8V0" stroke="${I}" stroke-width="7" stroke-linecap="round"/><rect x="-17" y="-32" width="34" height="26" rx="8" fill="${GK.olive}" ${S3}/><circle cx="-7" cy="-21" r="5" fill="${GK.gold}" stroke="${I}" stroke-width="1.500"/><circle cx="7" cy="-21" r="5" fill="${GK.gold}" stroke="${I}" stroke-width="1.500"/><path d="M-6 -12Q0 -8 6 -12" fill="none" stroke="${GK.cream}" stroke-width="2.500" stroke-linecap="round"/><path d="M-22 -46H22L16 -31H-16Z" fill="#C79A63" ${S3}/><path d="M-19 -40H19" stroke="#8E6233" stroke-width="2.500"/></g>`;
const YOL3=[0,2,1,0,2,1],iyi=h=>h!=='tas',LX=j=>146+j*76;
/* Kurallar: '@yildiz tutunca: puan = puan + 10'. Her olay kendi satırını çalıştırır */
const kural=(L,h)=>L.findIndex(l=>l.includes('@'+h));
function olayKos(v,L,h){const ln=kural(L,h);if(ln<0)return{ln:-1,metin:'',v1:v,deg:null};const m=L[ln].replace(/^[^:]*:\s*/,''),on=Object.keys(v),R=calistir(on.map(a=>a+' = '+v[a]).concat(m));return{ln,metin:m,v1:R.hata?v:Object.assign({},v,R.v),deg:solT(m),hata:R.hata||undefined}}
function skorKos(L,ex){let v=vOku(ex.v0);const F=[],B=L.map((l,i)=>[l,i]).filter(a=>!a[0].includes('@'));B.forEach(([l,i])=>{const R=calistir(Object.keys(v).map(a=>a+' = '+v[a]).concat(l)),f=R.F[R.F.length-1];F.push(Object.assign(f,{ln:i,v0:v,v1:R.v}));v=R.v});
 let y=1;for(let j=0;j<ex.gelen.length;j++){const h=ex.gelen[j],r=olayKos(v,L,h),yl=YOL3[j%6];F.push(Object.assign(r,{v0:v,o0:[],o1:[],olay:[[h,yl]],yol:yl,y0:y,tut:h}));v=r.v1;y=yl;if(r.hata)return{F,v,out:[],hata:r.hata};if(v.can!=null&&+v.can<=0)break}return{F,v,out:[],hata:null}}
yap('skor',{bek:1.7,kutla:1.3,cerceve:skorKos,ses:f=>f.olay?'whoosh':'tap',hiz:(f,j)=>f.olay?j>2?1.7:2.1:1.1,ilkHal:()=>({yy:1}),
 neden(ex,R,H){if(R.hata)return R.hata;for(const a of ex.kutu){if(R.v[a]!==H.v[a])return a==='puan'?`Sonunda ${H.v[a]} puan olmalıydı, ${R.v[a]} oldu.`:`Sonunda ${H.v[a]} can kalmalıydı, ${R.v[a]} oldu.`}return null},
 arka(ex,g,s){let o=dunya(g.H,g.y1-14,'gece');if(ex.mod==='oyun'||1)o+=[0,1,2].map(j=>`<rect x="${LX(j)-34}" y="${g.Y0+4}" width="68" height="${f1(g.A-20)}" rx="10" fill="#fff" opacity=".07"/>`).join('');return o},
 ust(s,ex,g){if(ex.mod!=='oyun')return'';const r=ex.tur[s.h];return [0,1,2].map(j=>`<g data-k="y${j}" aria-label="${['Sol','Orta','Sağ'][j]} yol${r&&r.find(a=>a[1]===j)?', '+{yildiz:'yıldız',tas:'taş',altin:'altın yıldız',kalp:'kalp'}[r.find(a=>a[1]===j)[0]]:''}" ${s.mesgul?'aria-disabled="true"':''}><rect x="${LX(j)-37}" y="${g.Y0+2}" width="74" height="${f1(g.A-4)}" rx="10" fill="transparent" stroke="${s.mesgul||s.ok?'none':'#FFF3C4'}" stroke-width="2.500" stroke-dasharray="6 7"/></g>`).join('')},
 ciz(ex,g,s){const y=g.y1-12,f=s.fr,u=s.u,ol=f&&f.olay,gx=y0=>LX(y0),p=ol?yum(kay(u,.02,.26)):0,rx=ol?gx(f.y0)+(gx(f.yol)-gx(f.y0))*p:gx(s.yy),d=ol?kay(u,.2,.5):0,z=Math.min(1.3,(g.A-20)/92),ty=g.Y0+24,top=y-50*z,carp=ol&&f.tut==='tas'&&u>.5&&u<.8;let o='';
  const R=ol?f.olay:ex.mod==='oyun'&&!s.ok?ex.tur[s.h]||[]:[];
  const bitti=s.v.can!=null&&+s.v.can<=0&&!f;
  o+=bitti?`<g transform="translate(${f1(rx)} ${y}) rotate(82)">${sepetli(0,0,z,0)}</g>`:sepetli(rx,y-(s.ok?Math.abs(Math.sin(s.e*7))*Math.max(0,8-s.e*4):0),z,carp?Math.sin(u*70):ol&&p<1&&p>0?Math.sign(f.yol-f.y0):0);
  R.forEach(([h,j])=>{const son=ol&&j===f.yol?top+8*z:y-10,Y=ty+(ol?(son-ty)*d*d:Math.sin(s.t*3+j)*3);if(ol&&d>=1&&u>.52){if(j===f.yol){if(h==='tas'){const k=kay(u,.5,.72);if(k<1)o+=iaAt('tas',LX(j)+30*k,top-20*Math.sin(k*3)+30*k,.32*z,k*200)}return}o+=`<g opacity="${(1-kay(u,.52,.7)).toFixed(2)}">${iaAt(h,LX(j),y-10,.3*z)}</g>`;return}o+=iaAt(h,LX(j),Y,.36*Math.max(.8,z),h==='tas'?0:Math.sin(s.t*2)*8)});
  if(ol&&u>.5&&u<.72&&f.tut&&f.tut!=='tas')o+=[0,1,2,3,4].map(i=>`<circle cx="${f1(LX(f.yol)+Math.cos(i*1.3)*26*kay(u,.5,.72))}" cy="${f1(top-Math.abs(Math.sin(i*1.3))*22*kay(u,.5,.72))}" r="3" fill="${GK.yellow}"/>`).join('');
  if(carp)o+=`<path d="M0 -17L5 -6L16 -8L8 0L16 8L5 6L0 17L-5 6L-16 8L-8 0L-16 -8L-5 -6Z" transform="translate(${f1(rx)} ${f1(top)}) scale(1.3)" fill="${GK.yellow}" ${S2}/>`;
  if(bitti)o+=`<rect x="146" y="${f1(g.Y0+g.A*.3-20)}" width="152" height="36" rx="10" fill="${GK.red}" ${S3}/>${yazi(222,f1(g.Y0+g.A*.3+4),'OYUN BİTTİ',{s:18,c:'#fff'})}`;
  /* kutular solda; ikisi üst üste sığmazsa küçülür */
  const K=ex.kutu,k2=K.length>1,zk=k2?Math.min(.98,(g.A-6)/150):Math.min(1.1,(g.A-10)/92),sk=ol?{fr:Object.assign({},f),u:kay(u,.5,1),v:s.v}:s,cx=52;
  K.forEach((a,i)=>{const yb=k2?(i?y+2:y+2-74*zk):y+2;const ben=sk.fr&&sk.fr.deg===a;o+=`<g transform="translate(${cx} ${f1(yb)}) scale(${zk.toFixed(3)})">${kutular([a],()=>0,0,ben?sk:{fr:null,u:0,v:f?f.v0:s.v},{w:62,ust:-88,bal:k2?26:38,bas:[60,-60]})}</g>`});
  return o},
 canliP:1,canliCoz:ex=>ex.tur.map(r=>'y'+(r.find(a=>a[0]!=='tas')||[0,[0,1,2].find(j=>!r.some(a=>a[1]===j))])[1]),
 canliParmak(s,ex,g){const r=ex.tur[s.h];if(!r)return null;const j=+this.canliCoz(ex)[s.h].slice(1);return{x:LX(j),y:g.Y0+g.A*.6}},
 canliDokun(s,k,A,ex,D){if(s.mesgul||k[0]!=='y')return;s.el=1;const j=+k.slice(1),r=ex.tur[s.h],h=r.find(a=>a[1]===j),L=ex.prg,b=h?olayKos(s.v,L,h[0]):{ln:-1,metin:'',v1:s.v,deg:null};s.son=h?h[0]:null;s.kac=!h&&r.some(a=>a[0]!=='tas');s.yy0=s.yy;D.basla(s,ex,[Object.assign(b,{v0:s.v,o0:[],o1:[],olay:r,yol:j,y0:s.yy,tut:s.son,bitince:s=>{s.yy=j}})],A)},
 canliSon(s,A,ex,D){if(s.son==='tas'){if(+s.v.can<=0){A.yanlis('Can bitti! Baştan başlıyoruz.');s.v=vOku(ex.v0);s.h=0;return}A.yanlis('Taşa çarptın, can 1 azaldı.');return}
  if(s.kac){A.yanlis('Yıldız kaçtı! Tam altına geç.');return}s.h++;if(s.h>=ex.tur.length){s.h--;s.ok=1;A.ses('coin')}else if(s.son)A.ses('coin')}});
/* izlemede robotun son yeri */
{const D=OYN.skor,h0=D.hareket;D.hareket=function(svg,s,dt,A,ex){const f=s.fr;if(f&&f.olay&&!f.bitince)f.bitince=s=>{s.yy=f.yol};return h0.call(D,svg,s,dt,A,ex)}}
/* ================= DERSLER ================= */
const o1=(sahne,q,o)=>Object.assign({t:'oyna',q,sahne,mod:'yaz'},o);
const so=(sahne,q,o,opts,a,neden,ek)=>Object.assign({t:'sor',q,sahne},o,{opts,a,neden,oynat:['git'],sure:OYN[sahne].sure(o)},ek);
const ke=(sahne,ad,p,o)=>Object.assign({t:'kelime',ad,p,sahne},o,{oynat:['git'],sure:OYN[sahne].sure(o)});
const G=['göz'],GD=['göz','diş'];

dersYaz('u4l1',{v:2,title:'Bilgi kutusu',is:'Canavarını kutularla yarat.',ogren:[['dkutu:göz,3','Değişken: adı olan kutu'],['canavar:3,4,2,yeşil','Kutu değişince canavar da değişir']],ex:[
 o1('canavar','Canavarın gözü yok! Resimdeki kadar göz tak.',{mod:'canli',kutu:G,v0:'',tus:['göz = 1','göz = 4','göz = 7'],hedefler:['göz=4','göz=1'],cozum:[1,0],tip:'Resimdeki canavarın gözlerini say.',neden:'4 gitti, yerine 1 geldi. Kutu tek sayı tutuyor.'}),
 so('canavar','İki satır sırayla çalışacak. Sonunda kaç göz olur?',{kutu:G,prg:['göz = 3','göz = 5']},['3','5','8'],1,'5 girince 3 uçtu gitti. Sayılar toplanmaz.',{sabit:1,tip:'Yeni sayı girince eskisine ne oluyordu?'}),
 ke('canavar','Değişken','Adı olan bir kutu. İçinde tek bir değer durur.',{kutu:G,prg:['göz = 3','göz = 2']}),
 o1('canavar','İki kutu var: göz ve diş. İkisini de doldur.',{kutu:GD,prg:['göz = {0}','diş = {1}'],dogru:['2','6'],sec:['6','2','4'],tip:'Önce resimdeki gözleri, sonra dişleri say.',neden:'Her kutunun kendi değeri var.'}),
 so('canavar','Son satır “diş = 7” diyor. Ne değişir?',{kutu:GD,prg:['göz = 3','diş = 1','diş = 7']},['Gözleri','Dişleri','İkisi de'],1,'Yalnız adı yazan kutu değişir.',{sabit:1,tip:'Satırın başında hangi ad var?'}),
 ke('canavar','= işareti','“Kutuya koy” demek. Sağdaki değer, soldaki kutuya girer.',{kutu:['kol'],prg:['kol = 4']}),
 o1('canavar','4 kol, 1 göz istiyor. Kutuların adını koy.',{sus:1,kutu:['göz','kol'],prg:['{0} = 1','{1} = 4'],dogru:['göz','kol'],sec:['kol','göz'],tip:'Resimde hangisinden 4 tane var?',neden:'Ad solda, değer sağda durur.'}),
 so('canavar','Kutuya renk de konur. Sonunda canavar ne renk?',{kutu:['renk'],prg:['renk = mor','renk = yeşil']},[['canavar:,,,mor','Mor'],['canavar:,,,yeşil','Yeşil']],1,'Renkler karışmaz. Son gelen kutuda kalır.',{tip:'En son hangi satır çalışıyor?'}),
 so('canavar','Üç satır da göz diyor. Sonunda kaç göz kalır?',{kutu:G,prg:['göz = 6','göz = 1','göz = 4']},['6','11','4'],2,'Her satır öncekinin yerine geçti.',{tip:'En son giren sayı hangisi?'}),
 {t:'evet',q:'Bu bilgi oyun sırasında değişir mi?',kart:[['yildiz','Topladığın yıldız sayısı',true],['kalp','Kalan can',true],['kare4','Karenin köşe sayısı',false],['saat','Kalan süre',true]],tip:'Oyun sürerken artar ya da azalır mı?'},
 o1('canavar','Resimdeki canavarı baştan sen yaz.',{boss:true,sus:1,kutu:['göz','diş','renk'],prg:['göz = {0}','diş = {1}','{2} = pembe'],dogru:['3','5','renk'],sec:['5','renk','3','kol'],tip:'Gözleri ve dişleri say. Pembe neyin değeri?',neden:'Üç kutu, bir canavar. Hepsini sen kurdun!',sv:[{kutu:GD,prg:['göz = {0}','diş = {1}'],dogru:['3','5'],sec:['5','3','7']},{},{prg:['göz = {0}','{1} = 8','{2} = turuncu'],dogru:['5','diş','renk'],sec:['renk','8','5','diş']}]})]});

const PG=['göz = 2','göz = göz {0}'];
dersYaz('u4l2',{v:2,title:'Kutuyu değiştir',is:'İçindekini al, değiştir, geri koy.',ogren:[['dkutu:göz,3','Önce hesapla, sonra koy'],['canavar:5,5,0,mavi','Kopyala: iki kutu da dolu']],ex:[
 o1('canavar','Gözleri birer birer artır. 5 göz olsun!',{mod:'canli',birer:1,kutu:G,v0:'göz=2',tus:['göz = göz - 1','göz = göz + 1'],hedefler:['göz=5'],cozum:[1,1,1],tip:'Artı 1 yazan düğme bir göz ekler.',neden:'Eski sayıyı aldı, 1 ekledi, geri koydu.'}),
 so('canavar','Kutuda 3 var. İkinci satırdan sonra kaç olur?',{kutu:G,prg:['göz = 3','göz = göz + 2']},['2','5','32'],1,'Önce 3 + 2 hesaplandı, sonra 5 kutuya girdi.',{sabit:1,tip:'göz yazan yere kutudaki sayıyı koy.'}),
 ke('canavar','Önce sağ taraf','Bilgisayar önce sağı hesaplar, sonucu soldaki kutuya koyar.',{kutu:G,prg:['göz = 4','göz = göz + 3']}),
 o1('canavar','2 göz var, resimde 6. Satırı tamamla.',{kutu:G,prg:PG,dogru:['+ 4'],sec:['+ 6','- 4','+ 4'],tip:'2’den 6’ya kaç eklemen gerekir?',neden:'2 + 4 = 6. Eskisi hesaba katıldı.'}),
 so('canavar','İşaret eksi oldu. Kaç göz kalır?',{kutu:G,prg:['göz = 7','göz = göz - 2']},['5','9','2'],0,'7 − 2 = 5. Kutu azalabilir de.',{tip:'7 gözden 2 tanesi gidiyor.'}),
 o1('canavar','Tek dokunuşla ikisini de 7 yap.',{mod:'canli',birer:1,sus:1,kutu:GD,v0:'göz=1,diş=7',tus:['diş = göz','göz = diş'],hedefler:['göz=7,diş=7'],cozum:[1],q:'Tek dokunuşla ikisini de 7 yap.',tip:'Değer sağdaki kutudan soldakine gider. 7 hangisinde?',neden:'Dişteki 7 kopyalandı, diş kutusu da dolu kaldı.'}),
 so('canavar','“göz = diş” çalışınca diş kutusuna ne olur?',{kutu:GD,prg:['göz = 2','diş = 6','göz = diş']},['Boşalır','6 kalır','2 olur'],1,'Değer kopyalanır. Diş kutusu hiç değişmez.',{sabit:1,tip:'Değişen kutunun adı solda yazar.'}),
 so('canavar','Kopyadan sonra diş 1 oldu. Peki göz kaç?',{kutu:GD,prg:['diş = 6','göz = diş','diş = 1']},['6','1'],0,'Kopya bir kez alınır. Sonra kutular birbirini izlemez.',{sabit:1,tip:'Son satırda göz yazıyor mu?'}),
 so('canavar','Önce 1 ekle, sonra 2 ile çarp. Kaç göz?',{kutu:G,prg:['göz = 2','göz = göz + 1','göz = göz * 2']},['5','6'],1,'2 + 1 = 3, 3 × 2 = 6. (* çarpı demek.)',{sabit:1,tip:'Satırları tek tek hesapla.'}),
 so('canavar','Son iki satır yer değiştirdi. Yine 6 mı?',{kutu:G,prg:['göz = 2','göz = göz * 2','göz = göz + 1']},['6 olur','5 olur'],1,'2 × 2 = 4, 4 + 1 = 5. Sıra değişince sonuç da değişti.',{sabit:1,tip:'Bu kez önce çarpma var.'}),
 o1('canavar','1 gözden 8 göze çık. Satırları doğru sıraya koy.',{boss:true,sus:1,kutu:G,prg:['göz = 1','{0}','{1}'],dogru:['göz = göz + 3','göz = göz * 2'],sec:['göz = göz * 2','göz = göz + 3'],tip:'Önce çarparsan 1 × 2 = 2. Sonra kaç olur?',neden:'1 + 3 = 4, 4 × 2 = 8. Sırayı sen buldun!',sv:[{prg:['göz = 1','göz = göz {0}','göz = göz {1}'],dogru:['+ 3','* 2'],sec:['* 2','+ 3']},{},{prg:['göz = 2','{0}','{1}'],dogru:['göz = göz - 1','göz = göz * 5'],sec:['göz = göz * 5','göz = göz + 1','göz = göz - 1'],q:'2 gözden 5 göze çık. İki satır seç.',tip:'5 ile çarpınca 5 olması için önce kaç olmalı?',neden:'2 − 1 = 1, 1 × 5 = 5. Sırayı sen buldun!'}]})]});

const SY=['sayaç'],KY=n=>['sayaç = 0',n+' kez tekrarla:','    koyun atlar','    sayaç = sayaç + 1'];
dersYaz('u4l3',{v:2,title:'Sayaç',is:'Koyunları bilgisayara saydır.',ogren:[['koyun','Sayaç: her seferinde 1 ekler'],['dkutu:sayaç,0','Saymaya 0’dan başlar']],ex:[
 o1('koyun','Koyunları say! Köpek gelirse sayma.',{mod:'canli',kutu:SY,v0:'sayaç=0',gelen:['koyun','koyun','kopek','koyun','kopek','koyun'],tus:['sayaç = sayaç + 1','sayma'],tip:'Koyun atlayınca 1 ekle, köpekte “sayma”ya bas.',neden:'4 koyun geçti, kutuda da 4 var.'}),
 so('koyun','Şimdi döngü sayıyor. Sonunda sayaç kaç olur?',{kutu:SY,n:4,prg:KY(4)},['1','4','5'],1,'Her turda bir koyun, her turda 1 fazla.',{sabit:1,tip:'Döngü kaç kez dönüyor?'}),
 ke('koyun','Sayaç','Her seferinde kendine 1 ekleyen kutu.',{kutu:SY,n:3,prg:KY(3)}),
 o1('koyun','Sayacın son satırı eksik. Koyunları doğru saysın.',{kutu:SY,n:5,prg:['sayaç = 0','5 kez tekrarla:','    koyun atlar','    sayaç = {0}'],dogru:['sayaç + 1'],sec:['1','sayaç + 1','sayaç'],tip:'Eski sayıyı al, üstüne 1 ekle.',neden:'Eskisine 1 ekledi: 1, 2, 3, 4, 5.'}),
 so('koyun','Birisi satırı bozmuş. Üç koyundan sonra sayaç kaç?',{kutu:SY,n:3,prg:['sayaç = 0','3 kez tekrarla:','    koyun atlar','    sayaç = 1']},['1','3'],0,'Her turda kutuya yine 1 koydu, hiç eklemedi.',{sabit:1,tip:'Son satır eski sayıya bakıyor mu?'}),
 so('koyun','Sayaç 1’den başlarsa ne olur?',{kutu:SY,n:4,prg:['sayaç = 1','4 kez tekrarla:','    koyun atlar','    sayaç = sayaç + 1']},['Doğru sayar','1 fazla sayar','1 eksik sayar'],1,'Daha koyun gelmeden 1 demiş oldu.',{tip:'İlk koyun atlayınca kutuda kaç yazar?'}),
 o1('koyun','Başlangıcı düzelt. 4 koyuna 4 desin.',{kutu:SY,n:4,prg:['sayaç = {0}','4 kez tekrarla:','    koyun atlar','    sayaç = sayaç + 1'],dolu:['1'],dogru:['0'],sec:['4','0','1'],sus:1,tip:'Hiç koyun atlamadan önce kaç koyun saydın?',neden:'Saymaya 0’dan başlanır.'}),
 so('koyun','“sayaç = 0” döngünün içine girmiş. Sonuç ne olur?',{kutu:SY,n:3,prg:['3 kez tekrarla:','    sayaç = 0','    koyun atlar','    sayaç = sayaç + 1']},['0','1','3'],1,'Her tur yeniden 0 oldu, sonra 1 eklendi.',{sabit:1,tip:'Her turun başında kutuya ne konuyor?'}),
 ke('koyun','Geri sayım','Her turda 1 çıkarırsan kutu geriye doğru sayar.',{kutu:['kalan'],n:4,prg:['kalan = 4','3 kez tekrarla:','    koyun atlar','    kalan = kalan - 1']}),
 so('koyun','Bu kez geride kalanları sayıyor. Sonunda kaç?',{kutu:['kalan'],n:5,prg:['kalan = 5','3 kez tekrarla:','    koyun atlar','    kalan = kalan - 1']},['3','2','8'],1,'5 koyundan 3’ü atladı, geride 2 kaldı.',{tip:'5’ten üç kez 1 çıkar.'}),
 o1('koyun','Ayakları say! Bir koyunun 4 ayağı var.',{sus:1,kutu:['ayak'],n:3,prg:['ayak = 0','3 kez tekrarla:','    koyun atlar','    ayak = ayak {0}'],dogru:['+ 4'],sec:['+ 1','+ 3','+ 4'],tip:'Her koyunda ayak sayısı kaç artmalı?',neden:'4, 8, 12. Sayaç 1’den fazla da ekleyebilir.'}),
 o1('koyun','Sayacı baştan kur. 6 koyunu tam saysın.',{boss:true,sus:1,kutu:SY,n:6,prg:['sayaç = {0}','6 kez tekrarla:','    koyun atlar','    sayaç = {1}'],dogru:['0','sayaç + 1'],sec:['1','sayaç + 1','0','sayaç'],tip:'Başta kaç koyun var? Her turda ne ekleniyor?',neden:'0’dan başladı, her turda 1 ekledi. Uyuyabilirsin!',sv:[{n:4,q:'Sayacı baştan kur. 4 koyunu tam saysın.',prg:['sayaç = {0}','4 kez tekrarla:','    koyun atlar','    sayaç = {1}'],sec:['1','sayaç + 1','0']},{},{kutu:['kalan'],n:6,prg:['kalan = {0}','5 kez tekrarla:','    koyun atlar','    kalan = {1}'],dogru:['6','kalan - 1'],sec:['kalan + 1','6','kalan - 1'],q:'6 koyundan 5’i atlayacak. Geride kalanı saydır.',tip:'Başta 6 koyun bekliyor. Atladıkça azalmalı.',neden:'6’dan geriye saydı. Geride 1 koyun kaldı!'}]})]});

const YP='@yildiz tutunca: puan = puan + 10',TC='@tas çarpınca: can = can - 1',P0='puan=0',PC='puan=0,can=3',PK=['puan'],PCK=['puan','can'];
dersYaz('u4l4',{v:2,title:'Görev: Oyun skoru',gorev:{h:'Yıldız Avcısı',p:'Oyun hazır ama skoru bozuk: puan artmıyor, canlar azalmıyor. Kutuları ve kuralları sen kur.',son:'Puan artıyor, can azalıyor, altın yıldız ikiye katlıyor. Bu artık gerçek bir oyun!'},ogren:[['altin','puan = puan * 2'],['kalp','can = can + 1'],['oyunrobot','Kurallar skoru değiştirir']],ex:[
 o1('skor','Yıldızları tut, taşlardan kaç!',{mod:'oyun',kutu:PCK,v0:PC,prg:[YP,TC],tur:[[['yildiz',0]],[['yildiz',2],['tas',0]],[['tas',1],['yildiz',0]],[['yildiz',1],['tas',2]]],tip:'Yıldızın altındaki yola dokun.',neden:'Her yıldızda puan kutusuna 10 eklendi.'}),
 so('skor','Robot bir yıldız tutacak, iki taşa çarpacak. Kaç can kalır?',{kutu:PCK,v0:PC,prg:[YP,TC],gelen:['tas','yildiz','tas']},['1','2','3'],0,'3’ten iki kez 1 çıktı.',{sabit:1,tip:'Her taşta can 1 azalır.'}),
 o1('skor','Her yıldız 10 puan. Kuralı tamamla.',{kutu:PK,v0:P0,prg:['@yildiz tutunca: puan = {0}'],dogru:['puan + 10'],sec:['10','puan + 10','puan + 1'],gelen:['yildiz','yildiz','yildiz'],tip:'Eski puan kaybolmasın, üstüne eklensin.',neden:'10, 20, 30. Eski puan hep hesaba katıldı.'}),
 so('skor','Kural “puan = 10” olsaydı, üç yıldızda puan kaç?',{kutu:PK,v0:P0,prg:['@yildiz tutunca: puan = 10'],gelen:['yildiz','yildiz','yildiz']},['30','10'],1,'Her yıldızda kutuya yine 10 kondu.',{sabit:1,tip:'Kural eski puana bakıyor mu?'}),
 o1('skor','Kalp can versin, taş can alsın. Kuralları kur.',{sus:1,kutu:['can'],v0:'can=1',prg:['@kalp tutunca: can = can {0}','@tas çarpınca: can = can {1}'],dogru:['+ 1','- 1'],sec:['- 1','+ 1'],gelen:['kalp','tas','kalp'],tip:'Can hangi olayda çoğalmalı?',neden:'1, 2, 1, 2. Oyun şimdi adil.'}),
 so('skor','Altın yıldız puanı ikiye katlıyor. Sonunda kaç puan?',{kutu:PK,v0:P0,prg:[YP,'@altin tutunca: puan = puan * 2'],gelen:['yildiz','yildiz','altin']},['20','30','40'],2,'10, 20, sonra 20 × 2 = 40.',{sabit:1,tip:'Altın gelmeden önce kaç puan var?'}),
 so('skor','Bu kez altın yıldız en başta geliyor. Kaç puan?',{kutu:PK,v0:P0,prg:[YP,'@altin tutunca: puan = puan * 2'],gelen:['altin','yildiz','yildiz']},['20','40'],0,'0’ın iki katı yine 0. Sıra önemli!',{sabit:1,tip:'Başta puan 0. İki katı kaç eder?'}),
 o1('skor','Altını en iyi anda tut: puan 40 olsun.',{sus:1,mod:'oyun',kutu:PCK,v0:PC,prg:[YP,'@altin tutunca: puan = puan * 2',TC],tur:[[['yildiz',2],['tas',1]],[['tas',0],['yildiz',1]],[['altin',0],['tas',2],['tas',1]]],q:'Önce yıldızlar, sonra altın! Hepsini tut.',tip:'Yıldızın altındaki yola dokun, taşlı yoldan kaç.',neden:'20 puanı altın yıldız 40 yaptı.'}),
 o1('skor','Son test! Bütün kuralları kur, robot oynasın.',{boss:true,sus:1,kutu:PCK,v0:'can=3',prg:['puan = {0}','@yildiz tutunca: puan = puan {1}','@tas çarpınca: can = can {2}'],dogru:['0','+ 10','- 1'],sec:['- 1','0','+ 10','+ 1'],gelen:['yildiz','tas','yildiz','yildiz'],tip:'Puan 0’dan başlar. Yıldız ekler, taş çıkarır.',neden:'Üç yıldız 30 puan, bir taş 1 can. Oyunun hazır!',sv:[{v0:PC,prg:['@yildiz tutunca: puan = puan {0}','@tas çarpınca: can = can {1}'],dogru:['+ 10','- 1'],sec:['- 1','+ 10','+ 1'],gelen:['yildiz','tas','yildiz'],neden:'İki yıldız 20 puan, bir taş 1 can. Oyunun hazır!'},{},{prg:['puan = {0}','@yildiz tutunca: puan = puan {1}','@altin tutunca: puan = puan {2}'],kutu:PK,v0:'',dogru:['0','+ 10','* 2'],sec:['* 2','0','+ 10','10'],gelen:['yildiz','altin','yildiz','altin'],tip:'Altın yıldız ikiye katlar. Çarpı işareti yıldızdır.',neden:'10, 20, 30, 60. Oyunun hazır!'}]})]});

kupaYaz('u4',[
 so('canavar','Sonunda kaç göz olur?',{kutu:G,prg:['göz = 4','göz = 9']},['4','9','13'],1,'9 girince 4 gitti.',{sabit:1,tip:'Kutuda kaç değer durabilir?'}),
 o1('canavar','3 diş var, resimde 7. Satırı tamamla.',{kutu:['diş'],prg:['diş = 3','diş = diş {0}'],dogru:['+ 4'],sec:['+ 7','+ 4','- 4'],sus:1,tip:'3’ten 7’ye kaç eklersin?',neden:'3 + 4 = 7.'}),
 so('canavar','“diş = göz” çalışınca göz kutusuna ne olur?',{kutu:GD,prg:['göz = 5','diş = 2','diş = göz']},['5 kalır','Boşalır','2 olur'],0,'Göz yalnız kopyalandı, değişmedi.',{tip:'Değişen kutunun adı solda yazar.'}),
 so('koyun','Döngü bitince sayaç kaç olur?',{kutu:SY,n:5,prg:KY(5)},['1','5','6'],1,'0’dan başladı, beş kez 1 ekledi.',{sabit:1,tip:'Kaç tur dönüyor?'}),
 so('skor','Bir yıldız, bir altın, bir yıldız daha. Kaç puan?',{kutu:PK,v0:P0,prg:[YP,'@altin tutunca: puan = puan * 2'],gelen:['yildiz','altin','yildiz']},['30','40'],0,'10, sonra 20, sonra 30.',{sabit:1,tip:'Sırayla hesapla: 10 ekle, ikiye katla, 10 ekle.'}),
 o1('koyun','4 koyunu tam saysın. Yuvaları doldur.',{sus:1,kutu:SY,n:4,prg:['sayaç = {0}','4 kez tekrarla:','    koyun atlar','    sayaç = {1}'],dogru:['0','sayaç + 1'],sec:['sayaç + 1','1','0'],tip:'Saymaya kaçtan başlanır?',neden:'0’dan başla, her turda 1 ekle.'})]);

{const u=U.find(u=>u.id==='u4');u.guide=[{h:'Değişken bir kutudur',p:'Kutunun bir adı vardır, içinde tek bir değer durur. Yeni değer gelince eskisi gider.',code:'göz = 3\ngöz = 5   # artık 5'},
 {h:'= işareti',p:'“Kutuya koy” demektir. Önce sağ taraf hesaplanır, sonuç soldaki kutuya girer.',code:'puan = 5\npuan = puan + 2   # artık 7'},
 {h:'Kopyalamak',p:'“göz = diş” dişteki değeri göze kopyalar. Diş kutusu değişmez.',code:'diş = 6\ngöz = diş'},
 {h:'Sayaç',p:'0’dan başlar, her turda kendine 1 ekler. 1 çıkarırsan geriye sayar.',code:'sayaç = 0\n3 kez tekrarla:\n    sayaç = sayaç + 1'}];}
})();
