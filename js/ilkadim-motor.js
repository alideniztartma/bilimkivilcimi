/* #BilimKıvılcımı · İlk Adım motoru: okuma bilmeyen çocuğun da oynayabildiği alıştırma türleri.
   sec   Resim seç      {t:'sec',q,kart:[[resim,ad,sonraki resim?],...],a,tip}   (sonraki resim cevaptan sonra görünür: lamba gerçekten yanar)
   evet  Doğru mu? ✓ ✗  {t:'evet',q,kart:[[resim,ad,true|false],...],tip}   (kartlar tek tek gelir)
   sira  Sıraya koy     {t:'sira',q,kart:[[resim,ad],...]}                  (DOĞRU sırayla yazılır, uygulama karıştırır)
   gor   Dokun ve dinle {t:'gor',q,kart:[[resim,ad,söz],...]}               (puan yok sayılır, hep doğru)
   oyna  Sahnede oyna   {t:'oyna',q,sahne,...}                             (sahneler: js/ilkadim-sahne.js → OYN)
   Kurallar: soru en çok 6 kelime; yönerge parmak animasyonuyla da gösterilir; sürükleme gereken her şey dokunarak da
   yapılabilir (küçük eller, klavye ve ekran okuyucu için); yanlış denemede kalp gitmez.
   etkilesim.js'ten SONRA yüklenir. Resimler RES nesnesinde: 100×100'lük kutu, merkez (0,0). */
'use strict';
const RES={},OYN={};
const iaSnd=k=>{try{if(CIZGI.acik&&CIZGI.ses(k))return;if(k==='yanlis')k='thud';const X=EXT._t&&EXT._t.SND;if(X&&X[k]){X[k]();return}if(typeof sfx==='object'&&sfx[k])sfx[k]()}catch(e){}};
const iaRM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
/* 'lamba:on' → RES.lamba('on') */
const iaRes=k=>{const [n,v]=String(k).split(':');return RES[n]?RES[n](v):''};
const iaPic=(k,cls)=>`<svg class="${cls||'ia-pic'}" viewBox="-52 -52 104 104" aria-hidden="true">${iaRes(k)}</svg>`;
/* Resmi sahnenin içine koy: (x,y) merkez, k ölçek */
const iaAt=(k,x,y,s,r)=>`<g transform="translate(${x} ${y})${r?` rotate(${r})`:''} scale(${s||1})">${iaRes(k)}</g>`;
/* İlk Adım dahil otomatik okuma yalnızca açıkça etkinleştirildiğinde. */
const iaSesli=()=>S.tts===true;
const iaOku=(ex,t)=>{if(t&&canSpeak&&iaSesli(ex)){stopSpeak();speak(t)}};
const IA_EL='<path d="M-5 6V-17a5.5 5.5 0 0 1 11 0V-3l13 3.4a7 7 0 0 1 5.2 7.4L23 20a13 13 0 0 1-13 12H4a13 13 0 0 1-9.6-4.2L-17 14.6a5.2 5.2 0 0 1 7.3-7.4z" fill="#FFF8EC" stroke="#2F2E24" stroke-width="3" stroke-linejoin="round"/>';
const iaKaris=n=>{const a=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const IA_TIK='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 25l10 10 19-22" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const IA_CAR='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M13 13l22 22M35 13L13 35" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>';

/* ---------- RESİM SEÇ ---------- */
EXT.sec={btn:'Kontrol et',hintFirst:true,
 hint(ex){return ex.tip||'Resimlere tek tek bak.'},
 build(ex,c){const {el,o}=c,K=ex.kart;let sel=-1;const ord=iaKaris(K.length);
  el.innerHTML=c.qHead(ex,c.top)+`<div class="ia-kartlar" data-n="${K.length}">${ord.map(i=>`<button class="ia-kart opt-ia" type="button" data-i="${i}" aria-pressed="false">${iaPic(K[i][0])}<span>${esc(K[i][1])}</span></button>`).join('')}</div>`;
  const pick=i=>{const b=$('.ia-kart[data-i="'+i+'"]',el);if(o.done||i==null||!b||b.disabled)return;sel=i;$$('.ia-kart',el).forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.i===i)));iaSnd('pick');iaOku(ex,K[i][1]);c.ch();c.autoCheck()};
  el.addEventListener('click',e=>{const b=e.target.closest('.ia-kart');if(b)pick(+b.dataset.i)});
  o.key=k=>pick(ord[+k-1]);
  o.ready=()=>sel>=0;
  o.check=()=>{o.done=true;$$('.ia-kart',el).forEach(b=>{const i=+b.dataset.i;const reveal=sel===ex.a||!coachFirstWrong(ex);b.classList.toggle('ok',reveal&&i===ex.a);b.classList.toggle('bad',i===sel&&i!==ex.a);b.classList.toggle('sol',reveal&&i!==ex.a&&i!==sel);if(reveal&&K[i][2])$('.ia-pic',b).outerHTML=iaPic(K[i][2])});
   return{ok:sel===ex.a,ans:K[ex.a][1],tip:ex.tip}}}};

/* ---------- ✓ mi ✗ mi? Kartlar tek tek gelir, sonuç hemen görülür ---------- */
EXT.evet={btn:'Kontrol et',hintFirst:true,
 hint(ex){return ex.tip||'Evet ise yeşile, hayır ise kırmızıya dokun.'},
 build(ex,c){const {el,o}=c,K=ex.kart,ord=iaKaris(K.length);let n=0,miss=0,busy=false;
  el.innerHTML=c.qHead(ex,c.top)+`<div class="ia-ev"><div class="ia-nokta" aria-hidden="true">${K.map(()=>'<i></i>').join('')}</div><div class="ia-evk" role="status" aria-live="polite"></div>
   <div class="ia-evb"><button type="button" class="ia-hy" data-v="0" aria-label="Hayır">${IA_CAR}</button><button type="button" class="ia-ev1" data-v="1" aria-label="Evet">${IA_TIK}</button></div></div>`;
  const box=$('.ia-evk',el),dots=$$('.ia-nokta i',el);
  const show=()=>{const k=K[ord[n]];box.innerHTML=`<div class="ia-evc">${iaPic(k[0])}<b>${esc(k[1])}</b></div>`;dots.forEach((d,i)=>d.classList.toggle('now',i===n));if(n)iaOku(ex,k[1])};
  const ans=async v=>{if(busy||o.done)return;busy=true;const k=K[ord[n]],ok=!!v===!!k[2],cd=$('.ia-evc',box);
   if(!ok)miss++;dots[n].className=ok?'ok':'bad';cd.classList.add(ok?'ok':'bad');cd.insertAdjacentHTML('beforeend',`<span class="ia-dmg ${k[2]?'e':'h'}">${k[2]?IA_TIK:IA_CAR}</span>`);
   iaSnd(ok?'pick':'thud');/* Son kartın geri bildirimi beklemeden görünür; yanlışta açıklamayı okumak için kısa süre bırak. */
   if(n<K.length-1)await sleep(iaRM()?180:(ok?280:650)/DERS_HIZ);if(!el.isConnected)return;n++;
   if(n<K.length){show();busy=false}else{o.done=true;o.miss=miss;$$('.ia-evb button',el).forEach(b=>b.disabled=true);c.ch(true)}};
  el.addEventListener('click',e=>{const b=e.target.closest('.ia-evb button');if(b)ans(+b.dataset.v)});
  o.key=k=>{if(k==='1')ans(0);if(k==='2')ans(1)};
  show();o.speech=qTxt(ex)+' '+K[ord[0]][1]+'?';
  o.ready=()=>!!o.done;o.check=()=>({ok:ex.guvenlik?miss===0:miss<=1,ans:K.filter(k=>k[2]).map(k=>k[1]).join(', '),tip:ex.tip})}};

/* ---------- SIRAYA KOY: resimlere sırayla dokun ---------- */
EXT.sira={btn:'Kontrol et',hintFirst:true,
 hint(ex){return ex.tip||'Önce ne olur? Ona dokun.'},
 build(ex,c){const {el,o}=c,K=ex.kart;let ord=iaKaris(K.length),n=0,miss=0;while(K.length>1&&ord.every((v,i)=>v===i))ord=iaKaris(K.length);
  el.innerHTML=c.qHead(ex,c.top)+`<div class="ia-kartlar ia-sira" data-n="${K.length}">${ord.map(i=>`<button class="ia-kart" type="button" data-i="${i}">${iaPic(K[i][0])}<span>${esc(K[i][1])}</span></button>`).join('')}</div>`;
  const pick=i=>{if(o.done||i==null)return;const b=$(`.ia-kart[data-i="${i}"]`,el);if(!b||b.classList.contains('ok'))return;
   if(i===n){n++;b.classList.add('ok');b.insertAdjacentHTML('beforeend',`<em>${n}</em>`);iaSnd('pick');iaOku(ex,K[i][1]);
    if(n===K.length){o.done=true;o.miss=miss;c.ch(true)}}
   else{miss++;iaSnd('thud');b.classList.remove('no');void b.offsetWidth;b.classList.add('no')}};
  el.addEventListener('click',e=>{const b=e.target.closest('.ia-kart');if(b)pick(+b.dataset.i)});
  o.key=k=>pick(ord[+k-1]);
  o.ready=()=>!!o.done;o.check=()=>({ok:miss<=2,ans:K.map(k=>k[1]).join(' → '),tip:ex.tip})}};

/* ---------- DOKUN VE DİNLE: yeni kelimeyi tanı ---------- */
EXT.gor={btn:'Dokun',hintFirst:true,
 hint(){return 'Her resme bir kez dokun.'},
 build(ex,c){const {el,o}=c,K=ex.kart,seen=new Set();
  el.innerHTML=c.qHead(ex,c.top)+`<div class="ia-kartlar ia-gor" data-n="${K.length}">${K.map((k,i)=>`<button class="ia-kart" type="button" data-i="${i}">${iaPic(k[0])}<span>${esc(k[1])}</span>${k[2]?`<small class="ia-gs" hidden>${esc(k[2])}</small>`:''}</button>`).join('')}</div>`;
  el.addEventListener('click',e=>{const b=e.target.closest('.ia-kart');if(!b)return;const i=+b.dataset.i;seen.add(i);b.classList.remove('hop');void b.offsetWidth;b.classList.add('ok','hop');iaSnd('pick');
   if(canSpeak&&iaSesli(ex)){stopSpeak();speak(K[i][2]||K[i][1])}else{const g=b.querySelector('.ia-gs');if(g)g.hidden=false}if(seen.size===K.length&&!o.done){o.done=true;$('#lbtn').textContent='Devam'}c.ch()});
  o.key=k=>{const b=$$('.ia-kart',el)[+k-1];if(b)b.click()};
  o.ready=()=>seen.size===K.length;o.check=()=>({ok:true,silent:true})}};

/* ---------- SAHNEDE OYNA ----------
   Sahne: {H, bas(ex)→st, ciz(st,ex)→svg, dokun(st,k,A,ex), bitti(st,ex)→bool,
           hareket(svg,st,dt,A,ex)?, cevir(st,k,açı,A)?, cek(st,k,dx,dy,A,ex)?, birak(st,k,A,ex)?, cekBas(st,k,ex)?, iptal(st,k,A,ex,bas)?, parmak(st,ex)→{x,y,x2,y2}|null, ip:'...', coz(ex)→[k,...] (testler için çözüm)}
   Çizimde: data-k="ad" dokunulabilir · data-d sürüklenebilir (bırakınca dokunuş sayılır) · data-r döndürülebilir (merkez data-cx,data-cy)
           data-c yay gibi çekilir (cek/birak). Sürükleyip bırakınca dokun'un son parametresi bırakılan yerdir ({x,y}).
   İleri ünitelerde: A.yanlis(söz) denemeyi sayar ve nedenini söyler, A.de(söz) bilgi verir. Kalp gitmez. */
const IA_ST=new WeakMap();
/* Parmağın ucu hedefi gösterir; dar kenarda el içeriye döner. İki uç için
   de aynı güvenli açı/ölçek seçilirse sürükleme boyunca tüm el sahnede kalır. */
function iaElYer(p,H){
 const sur=Number.isFinite(p.x2)&&Number.isFinite(p.y2),limit=(n,max)=>Math.max(10,Math.min(max-10,n));
 const x=limit(p.x,360),y=limit(p.y,H),x2=sur?limit(p.x2,360):x,y2=sur?limit(p.y2,H):y;
 const P=[[x,y],[x2,y2]],angles=[0,180,90,-90,45,-45,135,-135];
 let a=0,k=.1;
 sec:for(const sc of [1.05,.92,.78,.64,.48,.32,.2,.1])for(const deg of angles){
   const t=deg*Math.PI/180,C=Math.cos(t),S=Math.sin(t);
   /* Elin stroke'u ve dokunma sırasında yaptığı 7 birimlik hareket de hesaba katılır. */
   const B=[[-20,-2],[28,-2],[-20,sur?58:65],[28,sur?58:65]].map(([u,v])=>[(u*C-v*S)*sc,(u*S+v*C)*sc]);
   if(P.every(([px,py])=>B.every(([u,v])=>px+u>=4&&px+u<=356&&py+v>=4&&py+v<=H-4))){a=deg;k=sc;break sec}
 }
 /* Dalga, köşede sahne dışına taşmaz; asıl dokunulabilir alan değişmez. */
 const edge=Math.min(...P.map(([px,py])=>Math.min(px,360-px,py,H-py)));
 return{x,y,x2,y2,sur,a,k,r:Math.min(15,Math.max(1,(edge-4)/1.7))};
}
EXT.oyna={btn:'Oyna',hintFirst:true,
 hint(ex){const s=IA_ST.get(ex._k||ex),D=OYN[ex.sahne];if(s)s.goster(true);if(!ex.ilk&&ex.tip)return ex.tip;return D&&(ex.ipu||D.ip)||'Parmağı izle, sen de yap.'},
 build(ex,c){const {el,o}=c,D=OYN[ex.sahne],H=(typeof D.yuk==='function'?D.yuk(ex):D.H)||270,st=D.bas(ex);
  el.innerHTML=c.qHead(ex,c.top)+`<div class="ia-w"><div class="ia-stage" style="--o:${(360/H).toFixed(4)}"><svg viewBox="0 0 360 ${H}" role="group" aria-label="${esc(qTxt(ex))}"><g class="ia-c"></g><g class="ia-yld"></g><g class="ia-f" aria-hidden="true"></g></svg></div>${ex.ilk?'':`<p class="ia-not" role="status" aria-live="polite">${esc((ex.ipu||D.ip)||'')}</p>`}</div>`;
  const svg=$('.ia-stage>svg',el),G=$('.ia-c',svg),F=$('.ia-f',svg);let last=performance.now(),dg=null,quiet=false,fin=false;
  const not=$('.ia-not',el),A={ses:iaSnd,yenile:()=>draw(),cocuk:el,miss:0,
   de(t,cls){if(!not||!t)return;not.textContent=t;not.className='ia-not'+(cls?' '+cls:'');void not.offsetWidth;not.classList.add('yeni')},
   yanlis(t){if(fin)return;A.miss++;o.miss=A.miss;iaSnd('yanlis');A.de(t,'bad');last=performance.now()}};o.deney=true;
  const draw=()=>{const ae=document.activeElement,fk=ae&&svg.contains(ae)?ae.getAttribute('data-k'):null;
   G.innerHTML=D.ciz(st,ex);svg.parentElement.classList.toggle('ia-dragstage',!!G.querySelector('[data-d],[data-r],[data-c]'));
   $$('[data-k]',G).forEach(n=>{n.setAttribute('role','button');n.setAttribute('tabindex','0');n.classList.add('ia-t')});
   if(D.hareket)D.hareket(svg,st,0,A,ex);
   if(fk){const n=$(`[data-k="${fk}"]`,G);if(n)try{n.focus({preventScroll:true})}catch(e){}}};
  /* Parmak: ne yapılacağını yazısız gösterir. Başta ve 5 sn hareketsizlikte görünür. */
  let yardim=0,sonYokla=-Infinity;/* ipucu istenince parmak çözümü gösterir */
  const elGoster=()=>{sonYokla=performance.now();const p=!o.done&&!fin&&D.parmak&&D.parmak(st,ex,Math.max(A.miss,yardim));if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.y)){if(F.firstChild)F.innerHTML='';return}
   const v=iaElYer(p,H);F.innerHTML=`<g class="ia-el ${v.sur?'sur':'tik'}" style="--x:${v.x}px;--y:${v.y}px;--x2:${v.x2}px;--y2:${v.y2}px"><circle r="${v.r}" class="ia-dal"/><g class="ia-el-acisi" transform="rotate(${v.a}) scale(${v.k})"><g class="ia-parmak"><g transform="translate(-.5 22.5)">${IA_EL}</g></g></g></g>`};
  const elGizle=()=>{if(F.firstChild)F.innerHTML='';last=performance.now()};
  IA_ST.set(ex._k||ex,{st,goster:acik=>{if(acik)yardim=3;elGoster()}});
  /* Sonuç kesinleşince çocuk bekletilmez: sahnenin bir kopyası (çizilmeden, sessizce) ileri sarılır, başka dokunuş olmadan
     bitiyorsa 'doğru' paneli hemen çıkar. Asıl sahne canlandırmasını arkada sürdürür. */
  // Robotun gerçek son karesi görülmeden sonucu açma; diğer oyunların hızlı geri bildirimi aynı kalır.
  const robotHareket=['yuru','yol','iso','dongu','hizyol','sirayap'].includes(ex.sahne);
  const kesin=()=>{if(robotHareket||!D.hareket||D.elle)return false;/* elle: sonucu çocuğun eli belirler (js/u/u10.js kosu) */let s,kotu=false;try{s=structuredClone(st)}catch(e){return false}
   const V=svg.cloneNode(false),B={ses(){},de(){},cocuk:el,miss:A.miss,yanlis(){kotu=true},yenile(){V.innerHTML='<g class="ia-c">'+D.ciz(s,ex)+'</g>'}};
   try{B.yenile();for(let i=0;i<400&&!kotu;i++){if(D.bitti(s,ex))return true;D.hareket(V,s,.05,B,ex)}}catch(e){}return false};
  let sonDok=0,bekle=.4;/* son dokunuştan panele PANEL_SURE geçsin; sahne zaten sürdüyse az beklenir */const son=()=>{if(fin)return;fin=true;bekle=robotHareket?0:Math.max(.4,1-(performance.now()-sonDok)/PANEL_SURE);F.innerHTML='';if(!CIZGI.acik)iaSnd('yay');
   $('.ia-yld',svg).innerHTML=Array.from({length:9},(_,i)=>{const a=i*40*Math.PI/180,r=70+(i%3)*26;return `<path class="ia-y" style="--dx:${(Math.cos(a)*r*1.5).toFixed(0)}px;--dy:${(Math.sin(a)*r).toFixed(0)}px;--d:${(i%3)*.05}s" transform="translate(180 ${H/2-20})" d="M0 -11L3.3 -3.3L11 0L3.3 3.3L0 11L-3.3 3.3L-11 0L-3.3 -3.3Z" fill="${['#EBC27A','#D9822B','#FFF3C4'][i%3]}" stroke="#2F2E24" stroke-width="1.5"/>`}).join('');
   if(!ex.ilk){if(robotHareket)A.de(ex.neden||'Doğru!','ok');else panelBekle(bekle).then(()=>{if(el.isConnected)A.de(ex.neden||'Doğru!','ok')})}o.done=true;c.ch(true)};
  const bak=()=>{if(!fin&&D.bitti(st,ex))son()},bak2=()=>{sonDok=performance.now();bak();if(!fin&&kesin())son()};
  const dokun=(k,B)=>{if(fin||o.done)return;elGizle();D.dokun(st,k,A,ex,B);draw();bak2()};
  const pt=e=>{const m=svg.getScreenCTM();if(!m)return{x:0,y:0};const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(m.inverse());return{x:q.x,y:q.y}};
  /* Üstünden geçen süs (yürüyen nokta, kıvılcım) dokunuşu yutmasın: alttaki tuşa bakılır */
  const alttaki=(e,s)=>{let n=e.target.closest('[data-k]');if(!n&&(e.clientX||e.clientY))n=document.elementsFromPoint(e.clientX,e.clientY).map(x=>x.closest('[data-k]')).find(x=>x&&G.contains(x));return n&&n.matches(s)?n:null};
  svg.addEventListener('pointerdown',e=>{if(dg||fin||e.button>0)return;quiet=false;const t=alttaki(e,'[data-d],[data-r],[data-c],[data-an]');if(!t||!G.contains(t))return;if(t.hasAttribute('data-an')){e.preventDefault();dokun(t.getAttribute('data-k'));return}/* an: basar basmaz */const p=pt(e);
   dg={t,k:t.getAttribute('data-k'),x:p.x,y:p.y,m:0,r:t.hasAttribute('data-r'),c:t.hasAttribute('data-c'),id:e.pointerId};if(dg.c&&D.cekBas)dg.bas=D.cekBas(st,dg.k,ex);if(dg.r){dg.cx=+t.getAttribute('data-cx');dg.cy=+t.getAttribute('data-cy');dg.a=Math.atan2(p.y-dg.cy,p.x-dg.cx)}
   try{svg.setPointerCapture(e.pointerId)}catch(_){}elGizle()});
  svg.addEventListener('pointermove',e=>{if(!dg||e.pointerId!==dg.id)return;const p=pt(e);
   if(dg.r){const a=Math.atan2(p.y-dg.cy,p.x-dg.cx);let d=a-dg.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;dg.a=a;dg.m+=Math.abs(d)*20;D.cevir(st,dg.k,d,A,ex);last=performance.now();bak();return}
   const dx=p.x-dg.x,dy=p.y-dg.y;dg.m=Math.max(dg.m,Math.hypot(dx,dy));dg.px=p.x;dg.py=p.y;if(dg.c){if(dg.m>6){dg.cekildi=true;D.cek(st,dg.k,dx,dy,A,ex);last=performance.now()}return}if(dg.m>6)dg.t.setAttribute('transform',`translate(${dx.toFixed(1)} ${dy.toFixed(1)})`)});
  const birak=e=>{if(!dg||e.pointerId!==dg.id)return;const d=dg;dg=null;quiet=true;
   if(d.c&&d.cekildi){if(D.birak){D.birak(st,d.k,A,ex);draw();bak2()}return}
   if(d.m<=8){/* yakalama yüzünden click svg'ye gider: dokunuşu burada yap, ardından gelen click'i yut */dokun(d.k);return}
   if(d.r)return;d.t.removeAttribute('transform');if(d.m>(ex.ilk?34:20))dokun(d.k,{x:d.px,y:d.py});else draw()};
  /* İptal, parmağı bırakmak değildir: tıklama/bağlama/fırlatma tetiklemez.
     Sürüklenirken yapılan sürekli hareket korunabilir; geçici konum sahnece temizlenir. */
  const iptal=e=>{if(!dg||e.pointerId!==dg.id)return;const d=dg;dg=null;quiet=true;
   if(d.c&&D.iptal)D.iptal(st,d.k,A,ex,d.bas);else if(!d.r)d.t.removeAttribute('transform');
   draw();last=performance.now()};
  svg.addEventListener('pointerup',birak);svg.addEventListener('pointercancel',iptal);svg.addEventListener('lostpointercapture',iptal);
  svg.addEventListener('click',e=>{if(quiet){quiet=false;return}const t=alttaki(e,'[data-k]');if(t)dokun(t.getAttribute('data-k'))});
  svg.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const t=e.target.closest('[data-k]');if(!t)return;e.preventDefault();e.stopPropagation();dokun(t.getAttribute('data-k'))});
  draw();iaZemin(svg.parentElement,svg,H);if(CIZGI.acik)CIZGI.sahne(svg,ex,()=>st);
  /* Çizim döngüsü: sahne ekrandan kalkınca kendiliğinden durur */
  {let t1=performance.now(),seen=false;const t0=t1;let ilkEl=false;const loop=now=>{if(!el.isConnected){if(seen||now-t0>8000)return}else seen=true;
    const dt=Math.min(.05,Math.max(0,(now-t1)/1000));t1=now;
    if(el.isConnected&&!document.hidden){if(D.hareket&&!(dg&&!dg.r&&!dg.c))D.hareket(svg,st,D.elle?dt:dt*(iaRM()?5:DERS_HIZ),A,ex);bak();
     const bos=now-last;if(!F.firstChild&&!dg&&!fin&&now-sonYokla>=300&&(ilkEl?bos>5000:bos>900)){ilkEl=true;elGoster()}}
    requestAnimationFrame(loop)};requestAnimationFrame(loop)}
  o.ready=()=>!!o.done;o.check=()=>({ok:true,tip:ex.neden||ex.tip,goster:!ex.ilk,bekle})}};

/* Sahnenin en üst ve en alt rengi: sahne ekrandaki boşluğa yayılınca kenarlar bu renklerle dolar */
function iaZemin(stage,svg,H){try{let u=null,a=null;svg.querySelectorAll('.ia-c>rect').forEach(r=>{const g=k=>+(r.getAttribute(k)||0),f=r.getAttribute('fill');if(!/^#/.test(f||'')||g('width')<360||g('x')>0||g('y')>=H)return;if(g('y')<=0&&!u)u=f;if(g('y')+g('height')>=H-1)a=f});
 if(u)stage.style.setProperty('--ust',u);if(a||u)stage.style.setProperty('--alt',a||u)}catch(e){}}

/* ---------- Stil ---------- */
(function(){const st=document.createElement('style');st.id='ia-css';st.textContent=`
.ia-kartlar{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ia-kartlar[data-n="3"]>:last-child{grid-column:1/-1;justify-self:center;width:calc(50% - 6px)}
.ia-kartlar,.ia-w{margin-top:clamp(4px,4vh,40px)}
.ia-kartlar[data-n="3"] .ia-pic{max-width:min(170px,19vh)}
.ia-kart{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0;padding:10px 8px 12px;border:3px solid var(--line);border-bottom-width:7px;border-radius:20px;background:var(--raised);color:var(--ink);font:800 clamp(.95rem,3.6vw,1.15rem)/1.15 Manrope,system-ui,sans-serif;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:transform .14s,border-color .14s}
.ia-kart span{min-height:1.15em;overflow-wrap:anywhere}
.ia-kart .ia-gs{display:block;font-size:.82em;font-weight:600;line-height:1.25;color:var(--muted);text-align:center}.ia-kart .ia-gs[hidden]{display:none}
.ia-pic{display:block;width:100%;max-width:170px;aspect-ratio:1;background:#F6EDD6;border-radius:14px}
.ia-kart:active{transform:translateY(3px)}
.ia-kart[aria-pressed="true"]{border-color:var(--ember);background:color-mix(in srgb,var(--ember) 16%,var(--raised))}
.ia-kart.ok{border-color:#4F8A3A;background:color-mix(in srgb,#4F8A3A 16%,var(--raised))}
.ia-kart.bad{border-color:var(--garnet)}
.ia-kart.sol{opacity:.45}.ia-kart.hinted{opacity:.35;filter:saturate(.45);pointer-events:none}
.ia-kart.no{animation:iaNo .4s}
.ia-kart.hop{animation:iaHop .45s cubic-bezier(.3,1.5,.5,1)}
.ia-kart em{position:absolute;top:-8px;left:-6px;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:#4F8A3A;color:#fff;font-style:normal;font-size:1.25rem;border:3px solid var(--raised)}
.ia-ev{display:grid;gap:12px;justify-items:center}
.ia-nokta{display:flex;gap:8px}.ia-nokta i{width:14px;height:14px;border-radius:50%;background:var(--line)}.ia-nokta i.now{background:var(--ember)}.ia-nokta i.ok{background:#4F8A3A}.ia-nokta i.bad{background:var(--garnet)}
.ia-evc{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;width:min(68vw,260px,33vh);padding:12px;border:3px solid var(--line);border-radius:24px;background:var(--raised);font-size:1.3rem;animation:iaGel .32s cubic-bezier(.3,1.4,.5,1)}
.ia-evc .ia-pic{max-width:none}
.ia-evc.ok{border-color:#4F8A3A}.ia-evc.bad{border-color:var(--garnet);animation:iaNo .4s}
.ia-dmg{position:absolute;right:-14px;top:-14px;width:62px;height:62px;border-radius:50%;padding:9px;color:#fff;border:4px solid var(--raised);animation:iaHop .4s cubic-bezier(.3,1.5,.5,1)}
.ia-dmg.e{background:#4F8A3A}.ia-dmg.h{background:#B23A2A}
.ia-evb{display:grid;grid-template-columns:1fr 1fr;gap:14px;width:min(100%,340px)}
.ia-evb button{height:clamp(68px,11vh,88px);border:0;border-radius:24px;color:#fff;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ia-evb button svg{height:100%;max-height:58px}
.ia-hy{background:#B23A2A;box-shadow:0 6px 0 #74231A}.ia-ev1{background:#4F8A3A;box-shadow:0 6px 0 #305823}
.ia-evb button:active{transform:translateY(4px);box-shadow:0 2px 0 rgba(0,0,0,.35)}
.ia-stage{--mh:calc(100vh - 300px);position:relative;width:min(100%,calc(var(--mh)*var(--o)));margin-inline:auto;border:3px solid var(--ink);border-radius:22px;overflow:hidden;background:#DDEBE6}
:root[data-theme="dark"] .ia-stage{border-color:#574E3B}
.ia-stage>svg{display:block;width:100%;height:auto;user-select:none;-webkit-user-select:none}
.ia-t{cursor:pointer;-webkit-tap-highlight-color:transparent;outline:none}
.ia-t:focus-visible{filter:drop-shadow(0 0 3px #D9822B) drop-shadow(0 0 3px #D9822B)}
/* SVG g öğesi bazı mobil tarayıcılarda touch-action alanı oluşturmaz. */
.ia-stage.ia-dragstage,.ia-stage.ia-dragstage>svg,.ia-t[data-d],.ia-t[data-r],.ia-t[data-c]{touch-action:none}
.ia-not{margin:10px auto 0;max-width:46ch;min-height:2.7em;display:grid;place-items:center;text-align:center;font:700 .98rem/1.35 Manrope,system-ui,sans-serif;color:var(--muted);text-wrap:balance}
.ia-not.bad{color:var(--garnet)}.ia-not.ok{color:var(--olive)}.ia-not.yeni{animation:iaHop .3s ease-out}
.svr{display:flex;gap:3px;align-items:flex-end;position:absolute;right:12px;top:-7px;background:var(--raised);padding:0 5px}.svr i{width:6px;height:8px;border-radius:2px;background:var(--line)}.svr i:nth-child(2){height:11px}.svr i:nth-child(3){height:14px}.svr i.on{background:var(--ember)}
.ia-nab{animation:iaNab 1.3s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.ia-f{pointer-events:none}
.ia-el{transform:translate(var(--x),var(--y))}
.ia-el.tik .ia-parmak{animation:iaTik 1.15s ease-in-out infinite}
.ia-el.sur{animation:iaSur 1.9s ease-in-out infinite}
.ia-dal{fill:#D9822B;opacity:.4}
.ia-el.tik .ia-dal{animation:iaDal 1.15s ease-out infinite}
.ia-y{animation:iaYld 1s cubic-bezier(.2,.8,.3,1) var(--d) both}
@keyframes iaNab{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@keyframes iaTik{0%,100%{transform:translateY(7px)}45%,60%{transform:translateY(0)}}
@keyframes iaDal{0%,40%{transform:scale(.3);opacity:0}55%{opacity:.6}100%{transform:scale(1.7);opacity:0}}
@keyframes iaSur{0%{transform:translate(var(--x),var(--y));opacity:0}15%{opacity:1}75%{transform:translate(var(--x2),var(--y2));opacity:1}100%{transform:translate(var(--x2),var(--y2));opacity:0}}
@keyframes iaYld{0%{translate:0 0;scale:.2;opacity:0}25%{opacity:1}100%{translate:var(--dx) var(--dy);scale:1.25;opacity:0}}
@keyframes iaNo{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-7px)}40%,80%{transform:translateX(7px)}}
@keyframes iaHop{0%{transform:scale(.86)}100%{transform:scale(1)}}
@keyframes iaGel{0%{transform:translateX(40px) scale(.9);opacity:0}100%{transform:none;opacity:1}}
@media (orientation:portrait) and (max-height:640px){.ia-kartlar[data-n="3"]{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.ia-kartlar[data-n="3"]>:last-child{grid-column:auto;width:auto;justify-self:stretch}.ia-kartlar[data-n="3"] .ia-kart{font-size:.85rem;padding:8px 5px 10px}.ia-evc{width:28vh}.ia-ev{gap:8px}}
@media (orientation:landscape) and (max-height:620px){.ia-stage{--mh:calc(100vh - 196px)}.ia-kartlar,.ia-w{margin-top:0}.ia-kartlar{grid-template-columns:repeat(4,minmax(0,1fr))}.ia-kartlar[data-n="3"]>:last-child{grid-column:auto;width:auto;justify-self:stretch}.ia-ev{grid-template-columns:auto 1fr;align-items:center}.ia-nokta{grid-column:1/-1}.ia-evc{width:31vh}}
@media (prefers-reduced-motion:reduce){.ia-nab,.ia-el,.ia-el *,.ia-kart,.ia-evc,.ia-dmg,.ia-y,.ia-not{animation:none!important}}
`;document.head.appendChild(st)})();
