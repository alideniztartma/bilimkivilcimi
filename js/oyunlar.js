/* #BilimKıvılcımı · Oynanan sorular: okumak yerine dokunarak çözülen mini oyunlar.
   circuit: Devre kur  · parçaları boş yerlere koy, devre çalışınca lamba yanar, motor döner
   gear:    Dişli      · dişlilerin hangi yöne ya da hangisinin daha hızlı döneceğini tahmin et
   lever:   Kaldıraç   · ağırlığı doğru deliğe koy, tahterevalli dengelensin
   learn.js'teki buildEx0, ex.t PLAY_T içindeyse buradaki kurucuyu çağırır. */
'use strict';

/* ---------- Devre parçaları ---------- */
const PART_LBL={pil:'Pil',lamba:'Lamba',anahtar:'Anahtar',motor:'Motor',zil:'Zil',led:'LED',direnc:'Direnç',bakir:'Bakır tel',civi:'Demir çivi',silgi:'Silgi',tahta:'Tahta çubuk',plastik:'Plastik cetvel',kasik:'Metal kaşık'};
/* Her parça (0,0) merkezli, yaklaşık 48 birimlik bir kutuya çizilir */
function partSvg(k){
  const I=GK.ink;
  switch(k){
    case 'pil':return `<rect x="-11" y="-17" width="22" height="36" rx="4" fill="${I}"/><rect x="-5" y="-22" width="10" height="6" rx="1.5" fill="${GK.red}"/>${gt(0,-3,'+',{s:13,c:GK.gold})}${gt(0,14,'−',{s:13,c:GK.cream})}`;
    case 'lamba':return `<circle class="pt-glow" cx="0" cy="-4" r="22" fill="${GK.ember}"/><circle class="pt-bulb" cx="0" cy="-4" r="14" fill="${GK.sand}" stroke="${I}" stroke-width="2.5"/><path d="M-6 0L-3 -8L0 -2L3 -8L6 0" fill="none" stroke="${GK.steelD}" stroke-width="2"/><rect x="-7" y="10" width="14" height="9" rx="2" fill="${GK.steel}" stroke="${I}" stroke-width="2"/>`;
    case 'anahtar':return `<rect x="-20" y="4" width="40" height="12" rx="3" fill="${GK.steel}" stroke="${I}" stroke-width="2"/><circle cx="-13" cy="0" r="4" fill="${I}"/><circle cx="13" cy="0" r="4" fill="${I}"/><path class="pt-lever" d="M-13 0L13 -2" stroke="${GK.red}" stroke-width="4" stroke-linecap="round"/>`;
    case 'motor':return `<circle cx="0" cy="0" r="17" fill="${GK.steel}" stroke="${I}" stroke-width="2.5"/><g class="pt-spin"><path d="M0 -12V12M-12 0H12" stroke="${I}" stroke-width="3" stroke-linecap="round"/></g>`;
    case 'zil':return `<g class="pt-ring"><path d="M-14 10C-14 -6 -10 -16 0 -16C10 -16 14 -6 14 10Z" fill="${GK.gold}" stroke="${I}" stroke-width="2.5" stroke-linejoin="round"/><rect x="-17" y="9" width="34" height="5" rx="2" fill="${GK.rust}" stroke="${I}" stroke-width="2"/><circle cx="0" cy="17" r="3.5" fill="${I}"/></g>`;
    case 'led':return `<circle class="pt-glow" cx="0" cy="-6" r="18" fill="${GK.red}"/><path d="M-9 4V-8A9 9 0 0 1 9 -8V4Z" fill="#E25A48" stroke="${I}" stroke-width="2"/><path d="M-4 4V20M5 4V14" stroke="${GK.steelD}" stroke-width="2.5" stroke-linecap="round"/>`;
    case 'direnc':return `<path d="M-24 0H24" stroke="${GK.steelD}" stroke-width="3"/><rect x="-14" y="-7" width="28" height="14" rx="6" fill="#E2C792" stroke="${I}" stroke-width="2"/>${[[-8,'#8E5A2B'],[-2,I],[4,GK.red]].map(([x,c])=>`<rect x="${x}" y="-6" width="3.5" height="12" fill="${c}"/>`).join('')}`;
    case 'bakir':return `<path d="M-20 6C-12 -14 -4 18 4 -2S16 -10 20 -4" fill="none" stroke="#C8702A" stroke-width="5" stroke-linecap="round"/>`;
    case 'civi':return `<path d="M-18 -3H14L22 0L14 3H-18Z" fill="${GK.steel}" stroke="${I}" stroke-width="2" stroke-linejoin="round"/><rect x="-22" y="-8" width="5" height="16" rx="1.5" fill="${GK.steelD}"/>`;
    case 'silgi':return `<rect x="-18" y="-9" width="36" height="18" rx="4" fill="#E9A2B2" stroke="${I}" stroke-width="2"/><rect x="2" y="-9" width="16" height="18" rx="0" fill="#7FA7C9" stroke="${I}" stroke-width="2"/>`;
    case 'tahta':return `<rect x="-22" y="-5" width="44" height="10" rx="3" fill="#B98A55" stroke="${I}" stroke-width="2"/><path d="M-14 -1H-2M4 1H14" stroke="#8A6236" stroke-width="1.5"/>`;
    case 'plastik':return `<rect x="-22" y="-7" width="44" height="14" rx="2" fill="#8FB8D0" stroke="${I}" stroke-width="2"/>${[-16,-10,-4,2,8,14].map(x=>`<path d="M${x} -7V-2" stroke="${I}" stroke-width="1.5"/>`).join('')}`;
    case 'kasik':return `<ellipse cx="-12" cy="0" rx="9" ry="7" fill="${GK.steel}" stroke="${I}" stroke-width="2"/><rect x="-3" y="-2.5" width="26" height="5" rx="2.5" fill="${GK.steel}" stroke="${I}" stroke-width="2"/>`;
  }
  return '';
}
const partBtn=(k,i,extra='')=>`<button class="pt" type="button" data-p="${i}" ${extra}><svg viewBox="-26 -26 52 52" aria-hidden="true">${partSvg(k)}</svg><span>${esc(PART_LBL[k]||k)}</span></button>`;
const slotOk=(want,k)=>(Array.isArray(want)?want:[want]).includes(k);
const SLOT_POS={1:[[50,110]],2:[[50,110],[310,110]],3:[[50,110],[180,40],[310,110]],4:[[50,110],[115,40],[245,40],[310,110]],5:[[50,110],[115,40],[245,40],[310,110],[180,180]]};

const PLAY_T={
 /* ===== Devre kur ===== */
 circuit(ex,o,el,top,ch){
  const n=ex.slots.length,pos=SLOT_POS[n]||SLOT_POS[3],fill=Array(n).fill(-1);
  const wire='M50 40H310V180H50Z';
  const draw=()=>{
    const used=new Set(fill.filter(x=>x>=0));
    $('.cboard',el).innerHTML=`<path d="${wire}" fill="none" stroke="${GK.ink}" stroke-width="6" stroke-linejoin="round"/><path class="cflow" d="${wire}" fill="none" stroke="${GK.yellow}" stroke-width="4" stroke-dasharray="1 13" stroke-linecap="round"/>`+
      pos.map(([x,y],i)=>{const p=fill[i];return `<g class="cslot ${p>=0?'full':''}" data-s="${i}" transform="translate(${x} ${y})" role="button" tabindex="0" aria-label="${p>=0?esc(PART_LBL[ex.parts[p]]||'')+', geri almak için dokun':'Boş yer '+(i+1)}"><rect x="-30" y="-30" width="60" height="60" rx="10" class="cslot-bg"/>${p>=0?partSvg(ex.parts[p]):`<text x="0" y="8" text-anchor="middle" class="cq">?</text>`}</g>`}).join('');
    $('.ctray',el).innerHTML=ex.parts.map((k,i)=>used.has(i)?`<span class="pt ghost"></span>`:partBtn(k,i)).join('');
    ch()};
  el.innerHTML=qHead(ex,top)+`<figure class="lfig cfig"><svg class="cboard" viewBox="0 0 360 220"></svg></figure><div class="ctray" aria-label="Parçalar"></div>`;
  let sel=-1;
  el.addEventListener('click',e=>{if(o.done)return;
    const b=e.target.closest('.pt[data-p]');if(b){const free=sel>=0&&fill[sel]<0?sel:fill.indexOf(-1);if(free<0)return;fill[free]=+b.dataset.p;sel=-1;sfx.tap();draw();if(fill.every(x=>x>=0)&&o.ready())autoCheck(o);return}
    const s=e.target.closest('.cslot');if(s){const i=+s.dataset.s;if(fill[i]>=0){fill[i]=-1;sfx.tap();sel=i;draw()}else{sel=i;$$('.cslot',el).forEach(g=>g.classList.toggle('sel',+g.dataset.s===i))}}});
  draw();
  o.ready=()=>fill.every(x=>x>=0);
  o.check=()=>{o.done=true;const ok=fill.every((p,i)=>slotOk(ex.slots[i],ex.parts[p]));
    $$('.cslot',el).forEach(g=>{const i=+g.dataset.s;g.classList.add(slotOk(ex.slots[i],ex.parts[fill[i]])?'ok':'bad')});
    if(ok)$('.cfig',el).classList.add('lit');
    return{ok,ans:ex.slots.map(w=>(Array.isArray(w)?w:[w]).map(k=>PART_LBL[k]).join(' ya da ')).join(', '),tip:ex.tip}};
  return o},

 /* ===== Dişli ===== */
 gear(ex,o,el,top,ch){
  const T=ex.teeth,first=ex.first===-1?-1:1,R=T.map(t=>14+t*1.6);
  const X=[0];for(let i=1;i<R.length;i++)X.push(X[i-1]+R[i-1]+R[i]-6);
  const span=X[X.length-1]+R[0]+R[R.length-1],sc=Math.min(330/span,72/Math.max(...R)),x0=(360-span*sc)/2+R[0]*sc,cx=X.map(v=>x0+v*sc);
  const dirOf=i=>first*(i%2?-1:1);
  const fastest=T.indexOf(Math.min(...T));
  const svg=spinAll=>`<svg viewBox="0 0 360 200">${R.map((r,i)=>{const dur=(1.2*T[i]/T[0]).toFixed(2),spin=spinAll||i===0;
      return gGear(cx[i],105,r*sc,Math.max(6,Math.round(T[i]/2)),i===ex.target&&ex.ask==='dir'?GK.ember:i===0?GK.gold:GK.steel,spin?(dirOf(i)>0?'gspin':'gspinr'):'',dur)}).join('')}
    ${gt(cx[0],105-R[0]*sc-14,first>0?'↻ saat yönünde':'↺ ters yönde',{s:12,c:GK.terra})}
    ${ex.ask==='dir'?gt(cx[ex.target],105+R[ex.target]*sc+22,'?',{s:20,c:GK.terra}):''}
    ${R.map((r,i)=>gt(cx[i],192,T[i]+' diş',{s:11,w:600,c:'#6B604A'})).join('')}</svg>`;
  let sel=null;
  if(ex.ask==='fast'){
    el.innerHTML=qHead(ex,top)+`<figure class="lfig spotf gearf"><div class="spotbox">${svg(false)}${R.map((r,i)=>`<button class="spot" type="button" data-i="${i}" aria-pressed="false" style="left:${cx[i]/360*100}%;top:${105/200*100}%" aria-label="${i+1}. dişli"><span>${i+1}</span></button>`).join('')}</div></figure>`;
    el.addEventListener('click',e=>{const b=e.target.closest('.spot');if(!b||o.done)return;sel=+b.dataset.i;$$('.spot',el).forEach(x=>x.setAttribute('aria-pressed',+x.dataset.i===sel));sfx.tap();ch();autoCheck(o)});
    o.ready=()=>sel!==null;
    o.check=()=>{o.done=true;$('.spotbox svg',el).outerHTML=svg(true);$$('.spot',el).forEach(b=>{const i=+b.dataset.i;b.classList.toggle('ok',i===fastest);b.classList.toggle('bad',i===sel&&i!==fastest)});
      return{ok:sel===fastest,ans:(fastest+1)+'. dişli ('+T[fastest]+' diş)',tip:ex.tip||'En az dişi olan dişli en hızlı döner.'}};
    return o}
  el.innerHTML=qHead(ex,top)+`<figure class="lfig gearf">${svg(false)}</figure><div class="opts gdir"><button class="opt" type="button" data-d="1" aria-pressed="false"><span class="gd">↻</span>Saat yönünde</button><button class="opt" type="button" data-d="-1" aria-pressed="false"><span class="gd">↺</span>Ters yönde</button></div>`;
  el.addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||o.done)return;sel=+b.dataset.d;$$('.opt',el).forEach(x=>x.setAttribute('aria-pressed',x===b));sfx.tap();ch();autoCheck(o)});
  o.key=k=>{if(k==='1'||k==='2')$$('.opt',el)[+k-1].click()};
  o.ready=()=>sel!==null;
  o.check=()=>{o.done=true;const want=dirOf(ex.target);$('.gearf',el).innerHTML=svg(true);
    $$('.opt',el).forEach(b=>{const d=+b.dataset.d;b.classList.toggle('ok',d===want);b.classList.toggle('bad',d===sel&&d!==want)});
    return{ok:sel===want,ans:want>0?'Saat yönünde':'Ters yönde',tip:ex.tip||'Birbirine geçen dişliler zıt yönlere döner: 1. dişli bir yöne dönerse 2. ters, 3. yine aynı yöne döner.'}};
  return o},

 /* ===== Kaldıraç dengesi ===== */
 lever(ex,o,el,top,ch){
  const [m1,d1]=ex.left,m2=ex.right,max=ex.max||4,U=34,cx=180,by=110;let sel=null,tilt=0;
  const box=(x,m,c)=>`<g transform="translate(${x} ${by-6})"><rect x="-17" y="-34" width="34" height="34" rx="5" fill="${c}" stroke="${GK.ink}" stroke-width="2.5"/>${gt(0,-12,m+' kg',{s:11,c:GK.cream})}</g>`;
  const draw=()=>{
    $('.lvsvg',el).innerHTML=`<path d="M${cx-22} 168L${cx} ${by+8}L${cx+22} 168Z" fill="${GK.rust}" stroke="${GK.ink}" stroke-width="3" stroke-linejoin="round"/><rect x="40" y="166" width="280" height="8" rx="3" fill="${GK.sand}"/>
      <g class="lvbeam" style="transform-origin:${cx}px ${by}px;transform:rotate(${tilt}deg)"><rect x="${cx-max*U-14}" y="${by-6}" width="${2*max*U+28}" height="12" rx="5" fill="${GK.gold}" stroke="${GK.ink}" stroke-width="2.5"/>
      ${Array.from({length:max},(_,i)=>`<circle cx="${cx-(i+1)*U}" cy="${by}" r="3" fill="${GK.ink}"/>${gt(cx-(i+1)*U,by+22,String(i+1),{s:11,c:'#6B604A'})}`).join('')}
      ${Array.from({length:max},(_,i)=>`<g class="lvpeg${sel===i+1?' on':''}" data-d="${i+1}" role="button" tabindex="0" aria-label="Sağda ${i+1}. delik"><circle cx="${cx+(i+1)*U}" cy="${by}" r="16" class="lvhit"/><circle cx="${cx+(i+1)*U}" cy="${by}" r="4" fill="${GK.ink}"/>${gt(cx+(i+1)*U,by+22,String(i+1),{s:11,c:GK.terra})}</g>`).join('')}
      ${box(cx-d1*U,m1,GK.blue)}${sel?box(cx+sel*U,m2,GK.terra):''}</g>
      ${sel?'':`<g transform="translate(${cx+max*U+2} 40)">${gt(0,0,m2+' kg',{s:12,c:GK.terra})}${gt(0,16,'nereye?',{s:11,w:600,c:'#6B604A'})}</g>`}`;
    ch()};
  el.innerHTML=qHead(ex,top)+`<figure class="lfig lvfig"><svg class="lvsvg" viewBox="0 0 360 190"></svg></figure><p class="lvnote">Sağdaki deliklerden birine dokun.</p>`;
  el.addEventListener('click',e=>{const g=e.target.closest('.lvpeg');if(!g||o.done)return;sel=+g.dataset.d;sfx.tap();draw();autoCheck(o)});
  draw();
  o.ready=()=>sel!==null;
  o.check=()=>{o.done=true;const L1=m1*d1,R1=m2*sel;tilt=L1===R1?0:L1>R1?-12:12;draw();
    $('.lvnote',el).innerHTML=`Sol: ${m1} × ${d1} = <b>${L1}</b> · Sağ: ${m2} × ${sel} = <b>${R1}</b>`;
    const need=L1/m2;return{ok:L1===R1,ans:need+'. delik',tip:ex.tip||`Denge için ağırlık × uzaklık iki tarafta eşit olmalı: ${m1} × ${d1} = ${m2} × ${need}.`}};
  return o}
};

/* ===================== Boss savaşı: kupa sınavı =====================
   Her doğru cevap Bozuk Robot'a vurur (6 can), her yanlış Anka'yı yorar (3 can).
   Robotun 6 canı biterse kupa senin; Anka'nın 3 canı biterse sınav erken biter. */
const BOSS={
 yazilim:{ad:'Böcek-9',renk:'#4F6D3A',not:'Kodları karıştıran hata böceği!'},
 mekanik:{ad:'Paslı Pala',renk:'#8F5314',not:'Dişlileri kilitleyen paslı dev!'},
 elektronik:{ad:'Kısa Devre',renk:'#2F6FB0',not:'Bütün sigortaları attıran kıvılcım canavarı!'}
};
const BOSS_HP=6,ANKA_HP=3;
function bossOf(ui){const f=(U[ui]&&U[ui].field)||'yazilim';return Object.assign({f},BOSS[f]||BOSS.yazilim)}
function bossSvg(b,cls=''){
  const c=b.renk,I=GK.ink;
  const extra=b.f==='yazilim'?`<path d="M44 18Q38 6 30 8M76 18Q82 6 90 8" fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="8" r="4" fill="${GK.red}"/><circle cx="90" cy="8" r="4" fill="${GK.red}"/>`
   :b.f==='mekanik'?`<circle cx="44" cy="40" r="5" fill="#B5652B" opacity=".8"/><circle cx="82" cy="70" r="7" fill="#B5652B" opacity=".8"/><path d="M60 14V6M54 8H66" stroke="${I}" stroke-width="3"/>`
   :`<path d="M62 2L52 18H62L56 30" fill="none" stroke="${GK.yellow}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
  return `<svg class="bossbot ${cls}" viewBox="0 0 120 120" aria-hidden="true"><g class="bb-body">
   <rect x="34" y="18" width="52" height="38" rx="9" fill="${c}" stroke="${I}" stroke-width="3"/>
   <rect x="42" y="27" width="36" height="16" rx="5" fill="${I}"/><circle class="bb-eye" cx="52" cy="35" r="5" fill="${GK.red}"/><circle class="bb-eye" cx="68" cy="35" r="5" fill="${GK.red}"/>
   <path d="M48 50H72" stroke="${I}" stroke-width="3" stroke-dasharray="4 3"/>
   <rect x="30" y="60" width="60" height="40" rx="8" fill="${c}" stroke="${I}" stroke-width="3"/><circle cx="60" cy="80" r="8" fill="${GK.cream}" stroke="${I}" stroke-width="2.5"/><path d="M56 80H64" stroke="${I}" stroke-width="2.5"/>
   <path class="bb-armL" d="M30 66L14 84" stroke="${I}" stroke-width="7" stroke-linecap="round"/><path class="bb-armR" d="M90 66L106 84" stroke="${I}" stroke-width="7" stroke-linecap="round"/>
   <path d="M44 100V114M76 100V114" stroke="${I}" stroke-width="7" stroke-linecap="round"/>${extra}</g>
   <g class="bb-boom"><path d="M60 40L66 54L80 50L70 62L82 72L66 70L60 84L54 70L38 72L50 62L40 50L54 54Z" fill="${GK.yellow}" stroke="${GK.ember}" stroke-width="3" stroke-linejoin="round"/></g></svg>`}
function bossArena(){
  const b=bossOf(L.ui),hits=Math.max(0,L.done-L.misses),bh=Math.max(0,BOSS_HP-hits),ah=Math.max(0,ANKA_HP-L.misses);
  return `<div class="arena" style="--bc:${b.renk}">
   <div class="ar-side"><div class="ar-anka">${anka(ah>=2?'happy':'sad',54)}</div><div class="ar-hp a">${Array.from({length:ANKA_HP},(_,i)=>`<i class="${i<ah?'on':''}">${fi('heart',14)}</i>`).join('')}</div><b>Anka</b></div>
   <div class="ar-vs">VS<small>${L.done+1} / ${L.total}</small></div>
   <div class="ar-side r"><div class="ar-boss">${bossSvg(b)}</div><div class="ar-hp b">${Array.from({length:BOSS_HP},(_,i)=>`<i class="${i<bh?'on':''}"></i>`).join('')}</div><b>${esc(b.ad)}</b></div></div>`}
function bossHit(ok){
  const a=$('#lbody .arena');if(!a)return;
  if(ok){const hits=L.done-L.misses+1,bh=BOSS_HP-hits;const segs=$$('.ar-hp.b i',a);if(segs[bh])segs[bh].classList.remove('on');
    const bot=$('.bossbot',a);bot.classList.remove('hit');void bot.getBoundingClientRect();bot.classList.add(bh<=0?'down':'hit');
    a.insertAdjacentHTML('beforeend',`<span class="ar-dmg">${bh<=0?'YENİLDİ!':'−1'}</span>`)}
  else{const ah=ANKA_HP-L.misses;const segs=$$('.ar-hp.a i',a);if(segs[ah])segs[ah].classList.remove('on');
    const an=$('.ar-anka',a);an.classList.remove('hurt');void an.getBoundingClientRect();an.classList.add('hurt');
    $('.bossbot',a).classList.add('laugh')}}


/* ===================== Mizah =====================
   Seçmeli sorulara ara sıra saçma bir şık eklenir (asla doğru değildir), doğru cevaptan sonra
   Anka bazen bir espri ya da şaşırtıcı bir bilgi söyler. */
const SILLY={
 yazilim:['Bilgisayar çay molası verdi','Robot dans etmeye başladı','Ekran gülümsedi','Fare peynir istedi','Klavye hapşırdı'],
 mekanik:['Dişli uykuya daldı','Kaldıraç tatile çıktı','Makara şarkı söyledi','Vida kendi kendine kaçtı','Tekerlek üşüdü'],
 elektronik:['Pil acıktı','Elektronlar halay çekti','LED göz kırptı','Kablo düğüm oldu, gülmekten','Lamba utancından kızardı']
};
const FUN={
 yazilim:['Bilgi: İlk bilgisayar "böceği" gerçek bir güveydi! 1947\'de bir bilgisayarın içinden çıktı.','Bilgi: Python adını yılandan değil, bir komedi programından almış!','Espri: Programcı neden denize girmez? Çünkü "hata" ayıklamaktan vakit bulamaz!','Bilgi: Bir robot saniyede 50 kez karar verebilir. Sen de az değilsin!'],
 mekanik:['Bilgi: Arşimet, uzun bir kaldıraçla dünyayı bile yerinden oynatabileceğini söylemiş!','Bilgi: Bir bisiklette yüzlerce parça var ama hepsi birkaç basit makineden oluşur.','Espri: Dişliler neden hiç kavga etmez? Çünkü hep birbirine uyum sağlar!','Bilgi: Eski saat kulelerindeki dişliler yüzlerce yıl boyunca dönebilir!'],
 elektronik:['Bilgi: Elektrikli yılan balığı 600 volta kadar elektrik üretebilir!','Bilgi: Telefonunun içinde milyarlarca minik transistör var!','Espri: Pil neden hiç üzülmez? Çünkü hep artı tarafından bakar!','Bilgi: Anahtara basınca lamba hemen yanar, çünkü elektrik sinyali neredeyse ışık hızında yayılır!']
};
function fieldNow(){try{return (L&&L.lesson&&L.lesson.field)||(L&&L.ui!=null&&U[L.ui]&&U[L.ui].field)||S.field||'yazilim'}catch(e){return 'yazilim'}}
function sillyEx(ex){
  if(ex.t!=='mc'||ex.mono||!L||L.mode!=='lesson'||ex.opts.length>3||ex.opts.some(o=>/^(Doğru|Yanlış|Evet|Hayır)$/.test(o))||Math.random()>.3)return ex;
  const f=fieldNow(),pool=(SILLY[f]||SILLY.yazilim).filter(x=>!ex.opts.includes(x));
  return Object.assign({},ex,{opts:ex.opts.concat(pool[Math.random()*pool.length|0])})}
function funLine(){if(!L||L.mode!=='lesson'||Math.random()>.18)return '';const f=fieldNow(),a=FUN[f]||FUN.yazilim;return `<p class="fun">${ic('bulb',16)} ${esc(a[Math.random()*a.length|0])}</p>`}

/* ===================== Robotunu kur =====================
   Her Görev dersi ilk kez bitince robotuna bir parça eklenir. İlerleme S.done'dan hesaplanır, ek kayıt gerekmez. */
const ROBOT_PARTS=[
 {id:'sasi',ad:'Şasi',d:`<rect x="50" y="110" width="100" height="70" rx="12" fill="#C8902A" stroke="#2F2E24" stroke-width="4"/>`},
 {id:'tekL',ad:'Sol tekerlek',d:`<circle cx="62" cy="186" r="18" fill="#2F2E24"/><circle cx="62" cy="186" r="7" fill="#9AA3A8"/>`},
 {id:'tekR',ad:'Sağ tekerlek',d:`<circle cx="138" cy="186" r="18" fill="#2F2E24"/><circle cx="138" cy="186" r="7" fill="#9AA3A8"/>`},
 {id:'pil',ad:'Pil',d:`<rect x="62" y="124" width="22" height="34" rx="4" fill="#2F2E24"/><rect x="68" y="119" width="10" height="6" rx="1" fill="#B23A2A"/>`},
 {id:'beyin',ad:'Beyin',d:`<rect x="96" y="124" width="42" height="34" rx="4" fill="#4F6D3A" stroke="#2F2E24" stroke-width="3"/><path d="M104 132H130M104 141H126M104 150H130" stroke="#E3B53A" stroke-width="2.5"/>`},
 {id:'kafa',ad:'Kafa',d:`<rect x="62" y="48" width="76" height="56" rx="14" fill="#D9822B" stroke="#2F2E24" stroke-width="4"/><rect x="92" y="102" width="16" height="10" fill="#9AA3A8" stroke="#2F2E24" stroke-width="2"/>`},
 {id:'goz',ad:'Kamera gözler',d:`<circle cx="84" cy="74" r="11" fill="#FBF6EA" stroke="#2F2E24" stroke-width="3"/><circle cx="116" cy="74" r="11" fill="#FBF6EA" stroke="#2F2E24" stroke-width="3"/><circle cx="86" cy="75" r="5" fill="#2F6FB0"/><circle cx="118" cy="75" r="5" fill="#2F6FB0"/>`},
 {id:'anten',ad:'Anten',d:`<path d="M100 48V26" stroke="#2F2E24" stroke-width="4"/><circle cx="100" cy="22" r="7" fill="#B23A2A" stroke="#2F2E24" stroke-width="2.5"/>`},
 {id:'kolL',ad:'Sol kol',d:`<path d="M50 124L26 150L34 160" fill="none" stroke="#2F2E24" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`},
 {id:'kolR',ad:'Sağ kol',d:`<path d="M150 124L174 104L184 112" fill="none" stroke="#2F2E24" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`},
 {id:'led',ad:'LED ışık',d:`<circle cx="100" cy="94" r="0"/><circle cx="74" cy="168" r="6" fill="#E3B53A" stroke="#2F2E24" stroke-width="2"/><circle cx="126" cy="168" r="6" fill="#B23A2A" stroke="#2F2E24" stroke-width="2"/>`},
 {id:'bayrak',ad:'Takım bayrağı',d:`<path d="M184 112V60" stroke="#2F2E24" stroke-width="4"/><path d="M184 60H214L206 72L214 84H184Z" fill="#B23A2A" stroke="#2F2E24" stroke-width="3" stroke-linejoin="round"/>`}
];
function gorevDone(){return ALL_LESSONS.filter(l=>/^Görev/.test(l.title)&&S.done[l.id]).length}
function robotSvg(n,newIdx=-1){
  const ghost=d=>d.replace(/fill="[^"]*"/g,'fill="none"').replace(/stroke="[^"]*"/g,'stroke="currentColor"').replace(/stroke-width="[^"]*"/g,'stroke-width="2" stroke-dasharray="5 4"');
  return `<svg class="rbt" viewBox="0 0 230 214" aria-label="Robotun: ${Math.min(n,ROBOT_PARTS.length)} / ${ROBOT_PARTS.length} parça">${ROBOT_PARTS.map((p,i)=>i<n?`<g class="${i===newIdx?'rb-new':''}">${p.d}</g>`:`<g class="rb-ghost">${ghost(p.d)}</g>`).join('')}</svg>`}
function robotCard(){const n=Math.min(gorevDone(),ROBOT_PARTS.length);
  return `<div class="card rbcard">${robotSvg(n)}<div><b>${n>=ROBOT_PARTS.length?'Çark yeniden ayakta!':'Çark\'ın '+(ROBOT_PARTS.length-n)+' parçası kayıp'}</b><p>Her <b>Görev</b> dersini bitirince Çark\'a yeni bir parça eklenir.${n<ROBOT_PARTS.length?' Sıradaki: '+ROBOT_PARTS[n].ad+'.':''}</p></div></div>`}
function robotNewPart(){const n=gorevDone();if(n<1||n>ROBOT_PARTS.length)return '';
  return `<div class="rbnew">${robotSvg(n,n-1)}<div><small>YENİ ROBOT PARÇASI</small><b>${esc(ROBOT_PARTS[n-1].ad)}</b><span>${n} / ${ROBOT_PARTS.length}</span></div></div>`}

/* ===================== Hikâye =====================
   Anka ve robot arkadaşı Çark, Hatay'ı üç Bozuk Robot'tan kurtarıyor. Her ünite bir bölüm.
   Ünitenin ilk dersi ilk kez açılınca bölümün giriş sahnesi gösterilir. */
const STORY={
 u1:['Karışık Tarifler','Böcek-9 adında yaramaz bir robot Anka\'nın künefe tarifinin adımlarını karıştırdı! Robot arkadaşımız Çark da kaçarken parçalarına ayrıldı. Adımları sıraya koyalım, her Görev\'de Çark\'ın bir parçasını bulalım.'],
 u2:['Bitmeyen Halay','Düğünde robotlar halay figürünü unuttu, Böcek-9 hepsini dondurdu. Aynı hareketi yüz kez yazmak yerine döngüyle tekrarlatmayı öğrenelim.'],
 u3:['Şaşkın Trafik','Böcek-9 trafik ışıklarına girdi: hepsi aynı anda yeşil! Işıklara "eğer" ile karar vermeyi öğretelim.'],
 u4:['Kayıp Puanlar','Oyun salonundaki skor tabelası her şeyi unutuyor. Bilgiyi kutularda saklamayı öğrenip puanları kurtaralım.'],
 u5:['Gerçek Kod','Çark diyor ki: "Bloklar güzel ama gerçek robotlar Python konuşur!" Böcek-9\'u gerçek kodla yakalamanın zamanı geldi.'],
 u6:['Maç Günü','Antioch Rising\'in robotu maça çıkacak ama Böcek-9 yazılımını bozmuş. Robotun algılamasını, karar vermesini ve otonom sürmesini sağlayalım.'],
 u7:['Komut Paketleri','Çark\'ın kumandasında çok tuş var, her biri upuzun kod. Komutları paketleyip kendi fonksiyonlarımızı yaratalım.'],
 u8:['Atölye Karmaşası','Böcek-9 atölyedeki bütün parçaları dağıttı. Listelerle her şeyi düzene sokalım.'],
 mk1:['Paslı Park','Paslı Pala adında dev bir robot parktaki salıncakları ve tahterevalliyi kilitledi! Kuvveti ve hareketi anlayarak parkı kurtaralım.'],
 mk2:['Ağır Yükler','Paslı Pala komşuların eşyalarını yerlere yapıştırdı. Basit makinelerle süper güç kazanıp hepsini taşıyalım.'],
 mk3:['Duran Saat','Saat kulesinin dişlileri pas tuttu, Antakya\'nın saati durdu! Dişlileri ve zincirleri öğrenip saati yeniden çalıştıralım.'],
 mk4:['Sallanan Köprü','Paslı Pala Asi Nehri\'ndeki köprünün cıvatalarını gevşetti. Sağlam yapıları ve bağlantı parçalarını öğrenelim.'],
 mk5:['Mucitler Atölyesi','Paslı Pala\'ya karşı kendi makinemizi tasarlama zamanı! Bir mühendis gibi tasarla, test et, geliştir.'],
 mk6:['Robot Fabrikası','Son savaş için takımın yarış robotunu kuruyoruz: sürüş sistemi, toplayıcı, kol ve asansör!'],
 ek1:['Karanlık Ev','Kısa Devre adında kıvılcım saçan bir robot evin bütün ışıklarını söndürdü! Önce elektriğin ne olduğunu öğrenelim.'],
 ek2:['Ağaç Ev','Ağaç evin ışıkları yanmıyor, Kısa Devre kabloları kopartmış. Devre kurmayı öğrenip ışıkları yakalım.'],
 ek3:['Bozuk Oyuncaklar','Kısa Devre oyuncakların içini karıştırdı. Direnç, LED ve transistörle hepsini tamir edelim.'],
 ek4:['Kör Sera','Sera ne zaman sulayacağını, ne zaman ışık yakacağını bilmiyor. Sensörlerle ona göz ve kulak verelim.'],
 ek5:['Bilim Şenliği','Şenlikte Kısa Devre\'yi alt edecek bir proje tasarlayacağız. Tasarla, kur, test et!'],
 ek6:['Çark\'ın Beyni','Büyük sır: Çark\'ın beyni bir Arduino! Onu kodlamayı öğrenip Kısa Devre\'ye son darbeyi vuralım.']
};
function storyEx(ui){const u=U[ui];const s=u&&STORY[u.id];if(!s)return null;
  return {t:'story',ui,no:unitNo(ui),h:s[0],p:s[1]}}
PLAY_T.story=function(ex,o,el){
  const b=bossOf(ex.ui),f=fieldOf(U[ex.ui].field);
  el.innerHTML=`<div class="story" style="--bc:${b.renk}">
   <small>${esc(f.title)} · BÖLÜM ${ex.no}</small><h2>${esc(ex.h)}</h2>
   <div class="st-art"><div class="st-a">${anka('wow',92,undefined,'act-enter')}</div><div class="st-c">${robotSvg(ROBOT_PARTS.length)}<span>Çark</span></div><div class="st-b">${bossSvg(b)}<span>${esc(b.ad)}</span></div></div>
   <p>${esc(ex.p)}</p></div>`;
  o.speech=ex.h+'. '+ex.p;o.ready=()=>true;o.check=()=>({ok:true,silent:true});return o};
