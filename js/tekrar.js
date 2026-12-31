/* #BilimKıvılcımı · Aralıklı tekrar: biten ders 1, 3, 7, 16 ve 35 gün sonra kısa bir tekrarla geri gelir.
   Tekrarda ilk denemede bilinen dersin arası açılır; yanlış yapılan ders ertesi gün yeniden gelir.
   Veri cihazda S.tekrar içinde durur: {dersId:{g:gün sırası, a:aşama}}. learn.js'ten SONRA yüklenir. */
'use strict';
const TK_ARA=[1,3,7,16,35],TK_DERS=3,TK_SORU=6;
const tkGun=(d=new Date())=>Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5);
const tkSorulabilir=l=>gradables(l.ex).filter(e=>e.t!=='gor'&&!e.oyna);
const tkUygun=l=>!!l&&!l.ilk&&tkSorulabilir(l).length>0;
/* Eski ilerlemesi olan çocuk: biten dersleri bir yığın yapmamak için önümüzdeki 1-6 güne dağıt. */
function tkHazirla(){if(!S.tekrar||typeof S.tekrar!=='object'||Array.isArray(S.tekrar))S.tekrar={};
  const b=tkGun();let i=0,ek=false;
  for(const l of ALL_LESSONS)if(S.done[l.id]&&!S.tekrar[l.id]&&tkUygun(l)){S.tekrar[l.id]={g:b+1+(i++%6),a:0};ek=true}
  if(ek)save()}
function tkPlanla(id){const l=ALL_LESSONS.find(x=>x.id===id);if(!tkUygun(l))return;if(!S.tekrar)S.tekrar={};if(!S.tekrar[id])S.tekrar[id]={g:tkGun()+TK_ARA[0],a:0}}
function tkVadesi(){if(!S.tekrar)return [];const b=tkGun();
  return ALL_LESSONS.filter(l=>S.done[l.id]&&S.tekrar[l.id]&&S.tekrar[l.id].g<=b&&tkUygun(l)).sort((x,y)=>S.tekrar[x.id].g-S.tekrar[y.id].g)}
/* Her vadesi gelen dersten en az bir gerçek soru: ölçülmeyen dersin tekrar arası açılmaz. */
function tkSorular(){const ds=tkVadesi().slice(0,TK_DERS);if(!ds.length)return null;
  const pools=ds.map(l=>shuffle(tkSorulabilir(l))),first=pools.map(p=>p.shift()).filter(Boolean);
  const rest=variedPractice(shuffle(pools.flat()),Math.max(0,TK_SORU-first.length));
  const ex=variedPractice(shuffle(first.concat(rest)),TK_SORU);
  return {ex,ids:[...new Set(ex.map(tkDersOf))].filter(id=>ds.some(l=>l.id===id))}}
const tkDersOf=ex=>{const id=String(ex&&(ex._k&&ex._k.id||ex.id)||'');return id.slice(0,id.lastIndexOf('-'))};
/* Oturum bitince: ilk denemede yanlış soru çıkan ders yarın yeniden gelir, öteki derslerin arası açılır. */
function tkBitir(ids,yanlis){const b=tkGun(),kotu=new Set([...yanlis].map(tkDersOf));let acilan=0;
  for(const id of ids){const e=S.tekrar[id];if(!e)continue;
    if(kotu.has(id)){e.a=Math.max(0,e.a-1);e.g=b+1}else{e.a=Math.min(TK_ARA.length-1,e.a+1);e.g=b+TK_ARA[e.a];acilan++}}
  save();return acilan}
function tekrarKarti(){const n=tkVadesi().length;if(!n)return '';
  return `<button type="button" class="card mquest tkart" data-tekrar><span class="mq-i">${ic('loop',22)}</span><span><b>Tekrar zamanı</b><small>${n===1?'1 dersin':n+' dersin'} tekrar zamanı geldi · ${TK_SORU} soru</small></span><span class="mq-go">${ic('arrowU',18)}</span></button>`}
document.addEventListener('click',e=>{if(e.target.closest('[data-tekrar]')){sfx.tap();startMode('practice',{tekrar:true})}});
tkHazirla();
/* Yol sıradaki derse kaydığı için üstteki kart görünmeyebilir: o zaman sol altta küçük bir "Tekrar" düğmesi çıkar. */
function tkDugme(){let b=document.getElementById('tkPill');if(b||!document.body)return b;
  b=document.createElement('button');b.id='tkPill';b.type='button';b.className='tkpill';b.hidden=true;b.setAttribute('data-tekrar','');
  document.body.appendChild(b);return b}
function tkSpy(){const b=tkDugme();if(!b)return;const n=page==='ogren'?tkVadesi().length:0,k=document.querySelector('#path .tkart');
  let gizle=!n||!k;if(!gizle){const r=k.getBoundingClientRect();gizle=r.height>0&&r.bottom>90&&r.top<innerHeight-90}
  if(!gizle){const t=`${ic('loop',20)}<span>Tekrar zamanı</span><b>${n}</b>`;if(b._t!==t){b._t=t;b.innerHTML=t;b.setAttribute('aria-label',`Tekrar zamanı: ${n} ders`)}}
  b.hidden=gizle}
{const _rp=renderPath;renderPath=function(){const r=_rp.apply(this,arguments);setTimeout(tkSpy,0);return r}}
addEventListener('scroll',tkSpy,{passive:true});addEventListener('resize',tkSpy,{passive:true});addEventListener('hashchange',()=>setTimeout(tkSpy,80));
{const _m=document.getElementById('main');if(_m)_m.addEventListener('scroll',tkSpy,{passive:true})}
/* Profil: tekrarı en az iki kez ilk denemede geçen dersler "hafızada" sayılır */
function tkHafiza(){const t=S.tekrar||{};return ALL_LESSONS.filter(l=>S.done[l.id]&&t[l.id]&&t[l.id].a>=2&&tkUygun(l)).length}
function hafizaKarti(){const n=tkHafiza(),v=tkVadesi().length,top=ALL_LESSONS.filter(l=>S.done[l.id]&&tkUygun(l)).length;if(!top)return '';
  return `<div class="card tile tile-hafiza"><span style="color:var(--olive)">${ic('loop',30)}</span><div><b>${n}/${top}</b><span>Hafızadaki ders · ${v?`${v} ders bugün tekrar bekliyor`:'Bugün tekrar yok'}</span></div></div>`}
/* Uygulama açık kalırken gün değişirse (gece yarısı, ertesi sabah geri dönüş) kart ve düğme yenilenir */
let tkSonSayi=-1;
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')return;
  setTimeout(()=>{const n=tkVadesi().length;if(n!==tkSonSayi&&!L&&page==='ogren'){renderPath()}else tkSpy()},150)});
{const _rp2=renderPath;renderPath=function(){tkSonSayi=tkVadesi().length;return _rp2.apply(this,arguments)}}
