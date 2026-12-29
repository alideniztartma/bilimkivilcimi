/* #BilimKıvılcımı · Yayınlanan ders içeriği
   Yöneticiler ders yazılarını uygulamadan düzenleyip yayınlar (js/icerikedit.js). Yayınlanan sürüm Supabase'teki
   bk_content tablosunda durur; burada önbellekten okunup derslerin üzerine uygulanır. Yeni APK gerekmez.
   temel-*.js dosyalarından SONRA, dersler.js'ten ÖNCE yüklenir. Biçim:
   {units:{<ünite id>:{title,desc}}, lessons:{<ders id>:{title, rev, ex:[alıştırmalar]}}}
   rev: yayınlanırken dersin yerleşik içerik sürümü (l.rev, yoksa 1). Yerleşik ders yenilenince (rev:2...) eski yayının
   alıştırmaları onun üzerine yazılmaz; yalnızca başlık uygulanır. */
'use strict';
const ICKEY='bk-icerik';
/* Değişmemiş içerik: düzenleyici "orijinale döndür" için kullanır */
const U_ORIG=JSON.parse(JSON.stringify(U));
let ICV=null;try{ICV=JSON.parse(localStorage.getItem(ICKEY))}catch(e){}

/* Yalnızca birkaç biçim etiketine izin ver (b, i, u, em, strong, code, br); geri kalan her < işareti metne dönüşür */
const icSafe=s=>typeof s==='string'?s.slice(0,4000).replace(/<(?!\/?(b|i|u|em|strong|code|br)\s*\/?>)/gi,'&lt;'):'';
/* Soru metni her yerde kaçışlanarak (esc) gösterilir: olduğu gibi kalır */
const icQ=s=>typeof s==='string'?s.slice(0,600):'';
const icPlain=s=>typeof s==='string'?s.slice(0,400).replace(/</g,'‹'):'';
const icStrs=(a,max=12)=>Array.isArray(a)?a.filter(x=>typeof x==='string'&&x.trim()).slice(0,max).map(x=>x.slice(0,400)):[];
const icCode=s=>typeof s==='string'?s.slice(0,3000):'';
/* Yalnızca sınırlı düz veri. Kod alanları güvenli kod renklendirici ile kaçışlanır;
   metin alanlarında HTML etiketi başlangıcını etkisizleştir, < ve <= karşılaştırmaları kalır.
   Eş çiftindeki null resim yer tutucusudur; Arduino hedeflerindeki sayılar pin kimliğidir. */
function icObj(v,d=0,alan=''){
  if(typeof v==='string'){
    if(['code','kod'].includes(alan))return v.slice(0,3000);
    if(alan==='sec')return v.slice(0,400);
    return v.slice(0,400).replace(/<(?=[A-Za-z!?/])/g,'‹');
  }
  if(typeof v==='number')return isFinite(v)?v:undefined;
  if(typeof v==='boolean')return v;
  if(v===null)return alan==='cift'||alan==='prg'?null:undefined;/* prg: çocuğun dolduracağı boş adım */
  if(!v||typeof v!=='object'||d>=7)return undefined;
  if(Array.isArray(v))return v.slice(0,16).map(x=>icObj(x,d+1,alan)).filter(x=>x!==undefined);
  const pin=['yan','son','renk'].includes(alan),o={};Object.keys(v).filter(k=>(/^[a-zA-Z_]\w{0,23}$/.test(k)||pin&&/^\d{1,3}$/.test(k))&&k!=='__proto__'&&k!=='constructor'&&k!=='prototype').slice(0,24).forEach(k=>{const x=icObj(v[k],d+1,k);if(x!==undefined)o[k]=x});return o}
const icFig=n=>typeof n==='string'&&n.length<=60&&(typeof FIG!=='object'||!!FIG[n]);
const icNum=v=>typeof v==='number'&&isFinite(v);
/* Etkileşimli türler (js/etkilesim.js) */
const IC_NEWT=['devre','kaydir','ayir','tahmin','canli'];

/* Tek halkalı devrede elemanların birbirlerine göre konumu sonucu değiştirmez.
   Her fiziksel parça en fazla bir gereksinimi karşılar. Alternatif parça listelerinde
   açgözlü seçim yerine eşleştirme yolunu yeniden kur (ör. [A/B, A] için A+B). */
function circuitMatched(wants,parts,ordered=false){
  const accepts=(w,k)=>k!=null&&(Array.isArray(w)?w:[w]).includes(k);
  if(ordered)return parts.map((k,i)=>i<wants.length&&accepts(wants[i],k));
  const owner=Array(parts.length).fill(-1);
  function assign(i,seen){
    for(let j=0;j<parts.length;j++){
      if(seen[j]||!accepts(wants[i],parts[j]))continue;
      seen[j]=true;
      if(owner[j]<0||assign(owner[j],seen)){owner[j]=i;return true}
    }
    return false;
  }
  wants.forEach((_,i)=>assign(i,Array(parts.length).fill(false)));
  return owner.map(i=>i>=0);
}

/* Varyantları ayrı ayrı aynı doğrulayıcıdan geçir. İlk yanlışın öğretici açıklaması
   ve güvenlik işareti, yayınlanan içerikte de yerleşik içerikteki gibi korunur. */
function icEx(e){
  const o=icEx0(e);if(!o)return null;
  if(typeof e.neden==='string')o.neden=icQ(e.neden);
  if(e.guvenlik===true)o.guvenlik=true;
  if(e.keepType===true)o.keepType=true;
  if(Array.isArray(e.sv)&&e.sv.length&&e.sv.length<=3){
    const vars=e.sv.map(v=>{
      if(!v||typeof v!=='object'||Array.isArray(v))return null;
      const base=Object.assign(Object.create(null),e,v,{t:e.t,sv:undefined});
      if(e.guvenlik===true)base.guvenlik=true;
      const clean=icEx(base);if(!clean)return null;
      const delta={};Object.keys(v).forEach(k=>{if(!['t','sv','id','ui','field','__proto__','constructor','prototype'].includes(k)&&Object.prototype.hasOwnProperty.call(clean,k))delta[k]=clean[k]});
      return delta;
    });
    if(vars.every(Boolean))o.sv=vars;
  }
  return o;
}

/* Bir alıştırmayı denetle ve temizle. Bozuksa null döner (o alıştırma atlanır). */
function icEx0(e){
  if(!e||typeof e!=='object')return null;
  const o={t:e.t};
  ['fig','mono','monoL','monoR','plain','lines','loop'].forEach(k=>{if(e[k]!=null&&typeof e[k]!=='object')o[k]=e[k]});
  if(typeof e.fig==='string'&&typeof FIG==='object'&&!FIG[e.fig])delete o.fig;
  if(e.code)o.code=icCode(e.code);
  if(e.tip)o.tip=icQ(e.tip);
  if(e.boss===true)o.boss=true;
  /* Yeni ya da EXT'e kayıtlı türler: düz veriyi sınırlı kopyala, metin alanlarını ayrıca temizle, sonra türe göre denetle */
  const ext=IC_NEWT.includes(e.t)||(typeof EXT==='object'&&EXT&&typeof e.t==='string'&&Object.prototype.hasOwnProperty.call(EXT,e.t)&&!['info','mc','fill','type','order','line','match','robot'].includes(e.t));
  if(ext){const g=icObj(e)||{};['t','q','tip','neden','code','fig','id','ui','field','sv'].forEach(k=>delete g[k]);Object.keys(g).forEach(k=>{if(!(k in o))o[k]=g[k]});
    o.q=icQ(e.q);if(typeof e.neden==='string')o.neden=icQ(e.neden)}
  switch(e.t){
    case 'info':o.h=icSafe(e.h);o.p=icSafe(e.p);if(Array.isArray(e.adim)){const a=icStrs(e.adim,8).map(icSafe);if(a.length)o.adim=a}return o.h||o.p||o.adim?o:null;
    case 'mc':case 'fill':{o.q=icQ(e.q);o.opts=icStrs(e.opts,8);o.a=e.a|0;
      if(o.opts.length<2||o.a<0||o.a>=o.opts.length)return null;
      if(e.t==='fill'&&!(o.code||'').includes('___'))return null;return o}
    case 'type':{o.q=icQ(e.q);o.a=icStrs(Array.isArray(e.a)?e.a:[e.a],8);return o.q&&o.a.length?o:null}
    case 'order':{o.q=icQ(e.q);o.items=icStrs(e.items,10);if(Array.isArray(e.extra))o.extra=icStrs(e.extra,4);return o.items.length>=2?o:null}
    case 'line':{o.q=icQ(e.q);o.lines=icStrs(e.lines,12);o.a=(Array.isArray(e.a)?e.a:[e.a]).map(x=>x|0).filter(x=>x>=0&&x<o.lines.length);
      return o.lines.length>=2&&o.a.length?o:null}
    case 'match':{o.q=icQ(e.q)||'Eşleri bul';o.pairs=(Array.isArray(e.pairs)?e.pairs:[]).filter(p=>Array.isArray(p)&&typeof p[0]==='string'&&typeof p[1]==='string'&&p[0].trim()&&p[1].trim()).slice(0,6).map(p=>[p[0].slice(0,200),p[1].slice(0,200)]);
      return o.pairs.length>=2?o:null}
    case 'spot':{if(typeof e.img!=='string'||typeof FIG!=='object'||!FIG[e.img]||!Array.isArray(e.spots))return null;o.q=icQ(e.q);o.img=e.img;
      o.spots=e.spots.filter(p=>Array.isArray(p)&&isFinite(p[0])&&isFinite(p[1])).slice(0,6).map(p=>[+p[0],+p[1],icPlain(String(p[2]||''))]);o.a=e.a|0;
      return o.spots.length>=2&&o.a>=0&&o.a<o.spots.length?o:null}
    case 'circuit':{const P=typeof PART_LBL==='object'?PART_LBL:{pil:'Pil',kablo:'Kablo',anahtar:'Anahtar',lamba:'Lamba',led:'LED',direnc:'Direnç',motor:'Motor',zil:'Zil',buzzer:'Zil',bakir:'Bakır tel',civi:'Demir çivi',silgi:'Silgi',tahta:'Tahta',plastik:'Plastik',kasik:'Kaşık'};if(!Array.isArray(e.slots)||!Array.isArray(e.parts))return null;
      o.q=icQ(e.q);const valid=k=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(P,k);o.slots=e.slots.slice(0,5).map(w=>Array.isArray(w)?w.filter(valid):valid(w)?w:null);o.parts=e.parts.filter(valid).slice(0,8);
      if(!o.slots.length||o.slots.some(w=>!w||(Array.isArray(w)&&!w.length))||o.parts.length<o.slots.length)return null;
      if(circuitMatched(o.slots,o.parts).filter(Boolean).length!==o.slots.length)return null;
      if(e.ordered===true)o.ordered=true;
      return o}
    case 'bagla':{
      if(!Array.isArray(o.cift)||o.cift.length<2||o.cift.length>5||!o.cift.every(p=>Array.isArray(p)&&p.length===4&&[0,2].every(i=>p[i]===null||typeof p[i]==='string')&&[1,3].every(i=>typeof p[i]==='string'&&p[i].trim())))return null;
      return o.q?o:null}
    case 'gear':{if(!Array.isArray(e.teeth)||e.teeth.length<2||e.teeth.length>5||e.teeth.some(t=>!(t>=6&&t<=60)))return null;o.q=icQ(e.q);o.teeth=e.teeth.map(Number);
      o.ask=e.ask==='fast'?'fast':'dir';o.first=e.first===-1?-1:1;o.target=e.target|0;
      if(o.ask==='dir'&&(o.target<1||o.target>=o.teeth.length))return null;
      if(o.ask==='fast'&&o.teeth.filter(t=>t===Math.min(...o.teeth)).length>1)return null;return o}
    case 'lever':{const l=e.left,m=+e.right,mx=e.max||4;if(!Array.isArray(l)||!(l[0]>0)||!(l[1]>=1&&l[1]<=mx)||!(m>0))return null;
      const need=l[0]*l[1]/m;if(!Number.isInteger(need)||need<1||need>mx)return null;o.q=icQ(e.q);o.left=[+l[0],+l[1]];o.right=m;o.max=mx;return o}
    case 'robot':{if(!Array.isArray(e.map)||!e.map.every(r=>typeof r==='string'))return null;o.q=icQ(e.q);o.map=e.map.slice(0,12);o.dir=e.dir|0;o.max=Math.max(1,e.max|0);if(e.loop!=null)o.loop=e.loop;return o}
    case 'devre':{o.yap=o.yap==='paralel'?'paralel':'seri';
      const kol=a=>Array.isArray(a)&&a.length&&a.every(x=>x&&typeof x==='object'&&!Array.isArray(x)&&typeof x.k==='string');
      if(!Array.isArray(o.kollar)||!o.kollar.length||o.kollar.length>4||!o.kollar.every(kol))return null;
      if(o.ana!=null&&!(Array.isArray(o.ana)&&(!o.ana.length||kol(o.ana))))return null;
      if(o.tepsi!=null&&!(Array.isArray(o.tepsi)&&o.tepsi.every(x=>typeof x==='string')))return null;
      if(o.pil!=null)o.pil=Math.max(1,Math.min(3,o.pil|0));
      const h=o.hedef;if(!h||typeof h!=='object'||Array.isArray(h))return null;
      for(const k of ['yanik','sonuk'])if(h[k]!=null&&!(Array.isArray(h[k])&&h[k].every(x=>typeof x==='string')))return null;
      return o.q?o:null}
    case 'kaydir':{if(typeof o.sahne!=='string'||!/^[a-z]{2,20}$/.test(o.sahne))return null;
      if(!Array.isArray(o.hedef)||o.hedef.length!==2||!o.hedef.every(icNum)||o.hedef[0]>o.hedef[1])return null;
      if(o.bas!=null&&!icNum(o.bas))delete o.bas;return o.q?o:null}
    case 'ayir':{if(!Array.isArray(o.kutular)||o.kutular.length<2||o.kutular.length>3||!o.kutular.every(x=>typeof x==='string'&&x.trim()))return null;
      if(!Array.isArray(o.ogeler)||o.ogeler.length<2||o.ogeler.length>8)return null;
      if(!o.ogeler.every(x=>Array.isArray(x)&&typeof x[0]==='string'&&x[0].trim()&&Number.isInteger(x[1])&&x[1]>=0&&x[1]<o.kutular.length))return null;
      return o.q?o:null}
    case 'tahmin':{if(!Array.isArray(o.opts)||o.opts.length<2||o.opts.length>6||!o.opts.every(x=>typeof x==='string'&&x.trim()))return null;
      o.a=e.a|0;if(o.a<0||o.a>=o.opts.length)return null;
      if(!icFig(o.once))delete o.once;if(!icFig(o.sonra))delete o.sonra;return o.q?o:null}
    case 'kelime':return typeof o.ad==='string'&&o.ad.trim()&&typeof o.p==='string'&&o.p.trim()?o:null;
    case 'sor':{const y=Array.isArray(o.yer)?o.yer:o.opts;if(!Array.isArray(y)||y.length<2||y.length>4)return null;
      o.a=e.a|0;return o.a>=0&&o.a<y.length&&o.q?o:null}
    case 'canli':{/* adımlar: kimlik ya da {id,t,hata,i}; metinler kısaltılır, < etkisizleşir (icObj) */
      const ID=/^[\w-]{1,24}$/,adm=x=>typeof x==='string'?(x.trim()?x.slice(0,120):null)
        :x&&typeof x==='object'&&!Array.isArray(x)&&(typeof x.t==='string'&&x.t.trim()||typeof x.id==='string'&&ID.test(x.id))?
          Object.assign({},typeof x.id==='string'&&ID.test(x.id)?{id:x.id}:{},typeof x.t==='string'&&x.t.trim()?{t:x.t.slice(0,120)}:{},typeof x.hata==='string'&&x.hata.trim()?{hata:x.hata.slice(0,300)}:{},typeof x.i==='string'&&ID.test(x.i)?{i:x.i}:{},Array.isArray(x.on)?{on:x.on.filter(k=>Number.isInteger(k)&&k>=0&&k<10).slice(0,10)}:{}):null;
      if(o.sahne!=null&&(typeof o.sahne!=='string'||!/^[a-z]{2,20}$/.test(o.sahne)))return null;
      if(!Array.isArray(o.adimlar))return null;o.adimlar=o.adimlar.slice(0,10).map(adm).filter(Boolean);if(o.adimlar.length<2)return null;
      if(o.fazla!=null){o.fazla=Array.isArray(o.fazla)?o.fazla.slice(0,4).map(adm).filter(Boolean):[];if(!o.fazla.length)delete o.fazla}
      if(o.hazir!=null){o.hazir=Array.isArray(o.hazir)?o.hazir.filter(x=>typeof x==='string'&&x.trim()).slice(0,14).map(x=>x.slice(0,120)):[];if(!o.hazir.length)delete o.hazir}
      if(o.kim!=null&&!['anka','kivilcim','akim'].includes(o.kim))delete o.kim;
      if(o.son!=null)o.son=typeof o.son==='string'?o.son.slice(0,300):undefined;if(o.son===undefined)delete o.son;
      Object.keys(o).forEach(k=>{if(!['t','q','tip','boss','fig','sahne','adimlar','fazla','hazir','kim','son'].includes(k))delete o[k]});
      return o.q?o:null}
  }
  /* etkilesim.js'e sonradan eklenen başka bir tür: en azından soru metni olmalı */
  if(ext&&e.t!=='info')return o.q?o:null;
  return null;
}
const icRev=x=>Number.isInteger(x&&x.rev)&&x.rev>0?x.rev:1;
function icApply(d){
  if(!d||typeof d!=='object')return;
  const us=d.units||{},ls=d.lessons||{};
  U.forEach(u=>{const x=us[u.id];if(x){if(x.title)u.title=icPlain(x.title);if(x.desc!=null)u.desc=icSafe(x.desc)}
    u.lessons.forEach(l=>{const y=ls[l.id];if(!y)return;if(y.title)l.title=icPlain(y.title);
      /* Yayındaki alıştırmalar yalnızca aynı içerik sürümündeki derse uygulanır (rev yoksa 1 sayılır) */
      if(Array.isArray(y.ex)&&icRev(y)===icRev(l)){const ex=y.ex.map(icEx);/* Bozuk soru varsa bütün yerleşik dersi koru: soru sırası ve yanlış kimlikleri kaymasın. */if(ex.length&&ex.every(Boolean))l.ex=ex}})});
}
try{if(ICV&&ICV.data)icApply(ICV.data)}catch(e){console.warn('İçerik uygulanamadı',e)}

/* Arka planda en son yayınlanan sürümü indir; yeniyse sakla ve "Yenile" öner */
async function contentSync(manual){
  if(typeof sbFetch!=='function')return null;
  try{const r=await sbFetch('/rest/v1/bk_content?select=version,data,created_at&order=version.desc&limit=1');
    if(!r.ok)return null;const row=(await r.json())[0];
    const cur=ICV?ICV.v:0;
    if(!row){if(cur){localStorage.removeItem(ICKEY);ICV=null;icAsk()}return 0}
    if(row.version===cur)return row.version;
    ICV={v:row.version,data:row.data,at:row.created_at};localStorage.setItem(ICKEY,JSON.stringify(ICV));
    if(!manual)icAsk();return row.version;
  }catch(e){return null}
}
function icAsk(){if(typeof toast!=='function')return;
  toast(`Ders içerikleri güncellendi. <button class="b3 sm" type="button" onclick="location.reload()" style="margin-left:6px">Yenile</button>`,8000)}
window.addEventListener('load',()=>setTimeout(()=>contentSync(),2500));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){const n=Date.now();if(!contentSync.t||n-contentSync.t>10*60000){contentSync.t=n;contentSync()}}});
