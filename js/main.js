/* #BilimKıvılcımı · Sayfa yönetimi ve başlatma */
'use strict';

/* [id, menü adı, simge, mobil sekme adı, mobilde gizli?] Mobilde Görevler üst çubuktaki görev düğmesinden açılır. */
const PAGES=[['ogren','Öğren','home','Öğren'],['yuva','Anka\'nın yuvası','egg','Yuva'],['atolye','Atölye ve deneyler','flask','Atölye'],['gorevler','Görevler','target','Görev',1],['magaza','Mağaza','bag','Mağaza'],['profil','Profil','user','Ben']];
const SUB={cizim:'atolye',sozluk:'atolye',lab:'atolye',defter:'atolye',ogretmen:'',hakkinda:'',yonetici:''};
const FULL=new Set(['lab','defter','ogretmen','hakkinda','yonetici']);
/* Eski #egitim bağlantıları: ilgili alanın yol haritasını aç */
const isTrack=h=>h==='egitim'||(/^egitim-[a-z]+$/.test(h)&&FIELDS.some(f=>'egitim-'+f.id===h));
let page='ogren';
function renderNav(){
  const cur=page.startsWith('lab-')?'atolye':(SUB[page]!=null?SUB[page]:page);
  const h=PAGES.map(p=>`<a class="nav ${p[4]?'dsk':''} nav-${p[0]}" href="#${p[0]}" ${p[0]===cur?'aria-current="page"':''}><span class="ni">${ic(p[2],24)}</span><span class="lg">${p[1]}</span><span class="sh">${p[3]}</span></a>`).join('');
  /* Sayaç/ders güncellemeleri sırasında aynı menüyü yeniden yaratma: odağı ve ikon hareketini koru. */
  for(const nav of [$('#sideNav'),$('#tabNav')]){
    if(nav.children.length!==PAGES.length)nav.innerHTML=h;
    for(const a of nav.children){const active=a.getAttribute('href')==='#'+cur;if(active){if(a.getAttribute('aria-current')!=='page')a.setAttribute('aria-current','page')}else a.removeAttribute('aria-current')}
  }
  $$('.side .small a').forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+page));
  $$('.side .small a[aria-current]').forEach(a=>a.setAttribute('aria-current','page'));
}
const validPage=h=>PAGES.some(p=>p[0]===h)||SUB[h]!=null||isTrack(h)||(/^lab-[a-z]+$/.test(h)&&EXPS.some(x=>'lab-'+x.id===h));
/* Sayfa geçişi: yalnızca içerik yumuşakça belirir */
let firstRoute=true;
function route(){
  let h=location.hash.slice(1);if(!validPage(h))h='ogren';
  const animate=!firstRoute&&h!==page&&!matchMedia('(prefers-reduced-motion: reduce)').matches;firstRoute=false;
  clearTimeout(route.t);$$('section.pg-in').forEach(x=>x.classList.remove('pg-in'));
  doRoute();const sec=$$('[data-page]').find(s=>!s.hidden);
  if(animate&&sec){sec.classList.add('pg-in');route.t=setTimeout(()=>sec.classList.remove('pg-in'),220)}
}
function doRoute(){
  if(canSpeak)stopSpeak();
  let h=location.hash.slice(1);if(!validPage(h))h='ogren';
  if(isTrack(h)){if(h.length>7){S.field=h.slice(7);save()}history.replaceState(null,'','#ogren');h='ogren';renderPath()}
  if(page.startsWith('lab-')&&h!==page)unmountExp();
  if(!$('#modal').hidden&&!$('#mbox').dataset.lockbg)closeModal();
  page=h;const sec=h.startsWith('lab-')?'exp':h;
  $$('[data-page]').forEach(s=>s.hidden=s.dataset.page!==sec);
  /* Yuva tam ekran düzeni yalnızca yuvadayken: başka sayfalarda .center kaymaya devam etsin */
  document.body.classList.toggle('in-nest',sec==='yuva');
  $('.app').classList.toggle('full',FULL.has(h)||h.startsWith('lab-'));
  renderNav();
  if(h==='atolye')renderHub();if(h==='cizim'){DR.prog=[];DR.sel=null;renderDraw()}if(h==='sozluk')renderGloss();if(h==='gorevler')renderQuests();if(h==='magaza')renderShop();if(h==='profil')renderProfile();
  if(h==='lab')renderLab();if(h==='defter')renderNotebook();if(h==='ogretmen')renderTeacher();if(h==='hakkinda')renderAbout();
  if(h.startsWith('lab-'))renderExp(h.slice(4));if(h==='yonetici')renderAdmin();if(h==='yuva')openNestFast();
  document.title=(h==='ogren'?'':(h.startsWith('lab-')?EXPS.find(x=>'lab-'+x.id===h).title:(PAGES.find(p=>p[0]===h)||[0,{cizim:'Çizim atölyesi',sozluk:'Sözlük',lab:'Laboratuvar',defter:'Deney defterim',ogretmen:'Öğretmenler için',hakkinda:'Proje hakkında',yonetici:'Yönetici paneli',}[h]])[1])+' · ')+'#BilimKıvılcımı';
  window.scrollTo(0,0);{const _m=$('#main');if(_m)_m.scrollTop=0}if(h==='ogren')scrollCur();
  if(!S.onb&&h==='ogren'&&$('#modal').hidden)onboard();
  /* "Sıradaki derse dön" oku yalnızca Öğren sayfasında (uygulama başka sayfada açılınca da) */
  if(typeof unitSpy==='function')unitSpy(true);
}
addEventListener('hashchange',route);
/* Mobil alt menüde parmağı gezdir: altındaki sekme, parmak kalkmadan açılır.
   Yalnız menüde başlayan tek parmak hareketi; ders, sayfa ve sistem hareketleri serbest. */
(function tabSwipe(){
  const nav=$('#tabNav');if(!nav)return;
  let start=null,engelle=0;
  const clear=()=>{start=null};
  const hit=(x,y)=>{const a=document.elementFromPoint(x,y)?.closest('.nav:not(.dsk)');return a&&nav.contains(a)?a:null};
  const blocked=()=>!$('#lesson').hidden||!$('#modal').hidden;
  nav.addEventListener('pointerdown',e=>{
    engelle=0;
    if(e.pointerType!=='touch'||!e.isPrimary||start){clear();return}
    const a=e.target.closest('.nav:not(.dsk)');
    /* Kenardaki Android geri hareketini ve menünün dışındaki güvenli alanı yakalama. */
    if(!a||e.clientX<24||e.clientX>innerWidth-24||blocked())return;
    start={id:e.pointerId,x:e.clientX,y:e.clientY,hash:location.hash,from:a,vertical:false,moved:false,scrub:false,changed:false,time:performance.now()};
  });
  nav.addEventListener('pointermove',e=>{
    if(!start||e.pointerId!==start.id)return;
    const s=start,x=Math.abs(e.clientX-s.x),y=Math.abs(e.clientY-s.y);
    if(Math.hypot(x,y)>12)s.moved=true;
    if(s.hash!==location.hash||blocked()){clear();return}
    // Dikey hareketi kaydırmadan ayır. Yatay gezdirme başladıktan sonra yalnız menünün içindeki hedefler seçilir.
    if(!s.scrub){
      if(y>18&&y>x*1.2)s.vertical=true;
      if(s.vertical||x<8||x<y*1.3)return;
      s.scrub=true;
    }
    const a=hit(e.clientX,e.clientY);
    if(!a||a.hash===s.hash||a.hash==='#'+page)return;
    /* İlk değişimde bir geçmiş adımı, aynı parmakla sonraki değişimlerde yalnız güncelleme.
       Normal hashchange dinleyicilerini bu pointermove sırasında çalıştırırız. */
    const oldURL=location.href;
    if(s.changed)history.replaceState(null,'',a.hash);
    else{history.pushState(null,'',a.hash);s.changed=true}
    s.hash=location.hash;
    // pushState/replaceState doğal hashchange üretmez. Yuva/oyun/ses temizliği dâhil normal yönlendirme dinleyicilerini çalıştır.
    dispatchEvent(new HashChangeEvent('hashchange',{oldURL,newURL:location.href}));
  });
  const cancel=()=>{if(start&&start.moved)engelle=performance.now()+500;clear()};
  nav.addEventListener('pointercancel',cancel);
  nav.addEventListener('lostpointercapture',cancel);
  nav.addEventListener('pointerup',e=>{
    if(!start||e.pointerId!==start.id)return;
    const s=start;clear();
    const dx=e.clientX-s.x,dy=e.clientY-s.y;
    if(s.hash!==location.hash||blocked()){engelle=performance.now()+500;return}
    if(s.scrub||s.moved||s.vertical){engelle=performance.now()+500;return}
    /* Gerçek kısa dokunuş da çalışır; bazı WebView'lar gezdirmenin ardından click'i yutar. */
    if(Math.hypot(dx,dy)<=10&&performance.now()-s.time<600){
      engelle=performance.now()+500;s.from.click()
    }
  });
  nav.addEventListener('click',e=>{
    if(engelle>performance.now()&&e.detail>0){e.preventDefault();e.stopImmediatePropagation();engelle=0}
  },true);
})();
function scrollCur(){if(page!=='ogren')return;requestAnimationFrame(()=>{const c=$('.node.cur');if(c&&c.getBoundingClientRect().top>innerHeight*.7)c.scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'})})}
function renderAll(){dayCheck();renderStats();renderPath();renderNav();
  if(page==='atolye')renderHub();if(page==='sozluk')renderGloss();if(page==='gorevler')renderQuests();if(page==='magaza')renderShop();if(page==='profil')renderProfile();if(page==='cizim')paintT();
  if(page==='lab')renderLab()}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(page==='cizim')paintT();if(page.startsWith('lab-'))renderNotes();if(page==='defter')renderNotebook()});

/* Başlat */
if(location.hash&&!validPage(location.hash.slice(1)))history.replaceState(null,'',location.pathname+location.search);
dayCheck();BADGES.forEach(b=>{if(!S.badges[b.id]&&b.t())S.badges[b.id]=dkey()});save();
function nestSig(){const hr=new Date().getHours();return JSON.stringify([S.wear,typeof growStage==='function'?growStage():0,hr>=21||hr<6])}
function openNestFast(){
  const sig=nestSig();
  if($('#pgNest .nest')&&window.__nestSig===sig&&!window.ankaHatched){
    if(typeof stopMusic==='function')stopMusic();
    if(typeof gameClose==='function')gameClose();
    if(typeof closeTray==='function')closeTray();
    if(typeof petTick==='function')petTick();
    if(typeof nestBars==='function')nestBars();
    if(typeof nestSay==='function'&&typeof petLine==='function')nestSay(petLine());
    return;
  }
  renderNest();window.__nestSig=sig;
}
renderStats();renderPath();route();
/* Yuvayı uygulama açılırken arka planda hazırla: ilk giriş anında açılsın */
{const hazirla=()=>{if(page!=='yuva'&&!$('#pgNest .nest')&&typeof renderNest==='function'){try{renderNest();window.__nestSig=nestSig()}catch(_){}}};
 /* Açılış animasyonunun ortasına denk gelmesin: tarayıcı boşalınca, en geç 2,5 saniyede */
 setTimeout(()=>typeof requestIdleCallback==='function'?requestIdleCallback(hazirla,{timeout:1300}):hazirla(),1200)}
setInterval(()=>{const h=S.hearts;dayCheck();if(S.hearts!==h)renderStats()},30000);

/* Uygulamada açılış ekranı: yerel açılış ekranı sayfa çizilince kapanır,
   yerine yeni logolu açılış ekranı yumuşakça kaybolur. */
(function(){const hide=()=>{try{const SP=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.SplashScreen;if(SP)SP.hide({fadeOutDuration:150})}catch(e){}};
  requestAnimationFrame(()=>requestAnimationFrame(hide));setTimeout(hide,3000);
  const b=document.getElementById('boot');if(!b)return;
  const go=()=>{b.classList.add('out');document.documentElement.style.background='';document.documentElement.classList.remove('booting');setTimeout(()=>{b.remove();if(typeof appBars==='function')appBars()},340)};
  setTimeout(go,Math.max(0,680-(Date.now()-(window.__bootT||Date.now()))))})();

/* Otomatik güncelleme (yalnızca Android uygulamasında):
   Açılışta ve uygulama her öne geldiğinde (en fazla dakikada bir) GitHub'daki son sürüme bakar.
   Yeni sürüm varsa web dosyalarını indirir; "Şimdi yenile" ile hemen, yoksa bir sonraki açılışta yeni sürüm başlar.
   Profil'deki "Güncellemeleri denetle" düğmesi aynı denetimi elle yapar ve sonucu yazar. */
(function(){
  const U=window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins&&Capacitor.Plugins.CapacitorUpdater;
  if(!U||window.BK_STORE||window.BK_TEST)return;/* Play sürümü Play Store'dan güncellenir; test APK'sı main'e geri dönmesin */
  window.BK_UPD=true;
  try{U.notifyAppReady()}catch(e){}
  let busy=false,last=0;
  const ready=(id)=>{toast(`${fi('bolt',18)} Yeni sürüm hazır. <button type="button" class="tbtn" id="updNow">Şimdi yenile</button>`,12000);
    const n=document.getElementById('updNow');if(n)n.onclick=()=>U.set({id}).catch(()=>{})};
  async function check(manual){
    if(busy)return;busy=true;last=Date.now();
    const say=t=>{if(manual)toast(t,5000)};
    try{
      say('Güncellemeler denetleniyor…');
      const r=await fetch('https://api.github.com/repos/alideniztartma/bilimkivilcimi/releases/tags/apk-latest',{cache:'no-store'});
      if(!r.ok)throw new Error('GitHub yanıtı '+r.status);
      const j=await r.json(),m=/build:([\w.-]+)/.exec(j.body||'');if(!m)throw new Error('Sürüm bilgisi bulunamadı');const id=m[1];
      if(id===window.BK_BUILD){say(`${fi('star',16)} Uygulama güncel (${id}).`);return}
      const prev=localStorage.getItem('bk-upd-id');
      if(localStorage.getItem('bk-upd')===id&&prev){ready(prev);return}
      const a=(j.assets||[]).find(x=>x.name==='www.zip');if(!a)throw new Error('Güncelleme paketi yok');
      const sum=(/sum:([a-f0-9]{64})/.exec(j.body||'')||[])[1];if(!sum)throw new Error('Paket doğrulama bilgisi yok');
      toast(`${fi('bolt',18)} Yeni sürüm indiriliyor…`,8000);
      const b=await U.download({url:a.browser_download_url,version:id,checksum:sum});
      await U.next({id:b.id});localStorage.setItem('bk-upd',id);localStorage.setItem('bk-upd-id',b.id);
      ready(b.id);
    }catch(e){if(manual)toast('Güncellenemedi: '+esc(String(e&&e.message||e)).slice(0,240),10000)}
    finally{busy=false}
  }
  window.bkCheckUpdate=check;
  setTimeout(()=>check(false),3000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-last>6e4)check(false)});
  document.addEventListener('click',e=>{if(e.target.closest('#sUpd'))check(true)});
})();

/* Google Play (Aileler politikası): dışarıya giden bağlantılar için basit ebeveyn kapısı.
   Yönetici paneli çocuk sürümünde kapalıdır. Yalnızca Play sürümünde (BK_STORE) çalışır. */
(function(){if(!window.BK_STORE)return;
  const st=document.createElement('style');st.textContent='a[href="#yonetici"]{display:none!important}';document.head.appendChild(st);
  const hideAdm=()=>{if(location.hash==='#yonetici')location.replace('#ogren')};hideAdm();addEventListener('hashchange',hideAdm);
  function gate(ok){
    const a=12+Math.floor(Math.random()*8),b=6+Math.floor(Math.random()*4),ans=a*b;
    openModal(`<h2>Yetişkin kapısı</h2><p>Devam etmek için bir yetişkinin yardımı gerekir.</p><p><b>${a} × ${b} = ?</b></p><label class="sr" for="pgIn">Cevap</label><input id="pgIn" type="text" inputmode="numeric" autocomplete="off" style="width:100%;font-size:1.3rem;padding:10px;border-radius:12px;border:2px solid var(--line);margin:6px 0 12px"><p id="pgErr" class="muted" style="min-height:1.3em;color:var(--garnet)"></p><button class="b3" type="button" id="pgOk">Devam et</button><button class="b3 ghost" type="button" id="pgNo">Vazgeç</button>`);
    const go=()=>{if(String($('#pgIn').value).trim()===String(ans)){closeModal();ok()}else{$('#pgErr').textContent='Olmadı. Bir yetişkinle tekrar dene.';$('#pgIn').value='';$('#pgIn').focus()}};
    $('#pgOk').onclick=go;$('#pgNo').onclick=closeModal;$('#pgIn').addEventListener('keydown',e=>{if(e.key==='Enter')go()})}
  window.bkParentGate=gate;
  /* Dışarıya giden bağlantı (web sitesi ya da e-posta): önce kapı */
  document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
    const h=a.getAttribute('href')||'';if(!/^(https?:|mailto:|tel:|market:|intent:)/i.test(h))return;
    e.preventDefault();e.stopPropagation();gate(()=>{window.open(h,'_blank','noopener')})},true);
})();

/* Android geri tuşu: önce açık olan pencereyi kapat, sonra bir önceki sayfaya dön; ana sayfadaysa uygulamayı arka plana al */
(function(){const A=window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins&&Capacitor.Plugins.App;if(!A)return;
  const vis=el=>!!el&&!el.hidden&&el.isConnected&&!el.closest('[hidden]')&&el.getClientRects().length>0;
  A.addListener('backButton',()=>{
    if($('.fmenu')){closeFmenu();return}
    if(!$('#modal').hidden){if(!$('#mbox').dataset.lockbg)closeModal();return}
    if(vis($('#lesson'))){askQuit();return}
    const ed=$('#icEd');if(vis(ed)){closeContentEditor();return}
    const onb=$('#onb');if(onb){const b=onb.querySelector('[data-oback]');if(vis(b))b.click();else A.minimizeApp();return}
    for(const id of ['#npX','#ngX','#galX']){const b=$(id);if(vis(b)){b.click();return}}
    const nt=$('#nTray');if(vis(nt)&&typeof closeTray==='function'){closeTray();return}
    if(page.startsWith('lab-')||page==='lab'||page==='defter'||SUB[page]==='atolye'){location.hash='#atolye';return}
    if(page!=='ogren'){location.hash='#ogren';return}
    A.minimizeApp()})})();

/* Anka'nın telefon tarafı (widget, hatırlatma bildirimleri, seri bitince bayılan simge). Yalnızca yeni APK'da vardır. */
function remHour(){return S.remH==null?(S.onb&&S.notifAsked?19:-1):S.remH}
function ankaSync(){if(!ANKA_N)return;try{const h=remHour();
  ANKA_N.sync({streak:S.streak|0,last:S.lastDay||'',freeze:S.freeze|0,name:S.name||'',on:h>=0,hour:h>=0?h:19,min:0}).catch(()=>{})}catch(e){}}
var ankaT;function ankaSoon(){clearTimeout(ankaT);ankaT=setTimeout(ankaSync,800)}
if(ANKA_N){setTimeout(ankaSync,600);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')ankaSync();else{dayCheck();ankaSync()}})}
/* Widget'ı ana ekrana ekle; telefon desteklemiyorsa nasıl ekleneceğini anlat */
function ankaPin(size){if(!ANKA_N)return;ANKA_N.pinWidget({size}).then(r=>{if(!r||!r.ok)openModal(`${anka('think',100)}<h2>Kendin ekleyebilirsin</h2><p>Ana ekranda boş bir yere parmağını basılı tut, <b>Widget'lar</b>'a dokun ve listeden <b>Anka #BilimKıvılcımı</b>'nı bul.</p><button class="b3" type="button" onclick="closeModal()">Tamam</button>`)}).catch(()=>{})}
/* İkinci dersten sonra bir kez: Anka'yı ana ekrana koymayı hatırlat (bildirim sorusuyla aynı gün çıkmaz) */
function ankaWidgetAsk(){if(!ANKA_N||S.widgetAsked||!S.notifAsked||(S.lessons|0)<2||S.notifDay===dkey())return;
  setTimeout(()=>{if(!$('#modal').hidden||$('#lesson').hidden===false)return;S.widgetAsked=true;save();
    openModal(`<div class="wask">${wMock('l')}</div><h2>Beni ana ekranına koy!</h2><p>Serini ve beni her an görürsün. Ders zamanı gelince sana yüzümle haber veririm.</p><button class="b3" type="button" id="wYes">Ana ekrana ekle</button><button class="b3 ghost" type="button" id="wNo">Şimdi değil</button>`);
    $('#wYes').onclick=()=>{closeModal();ankaPin(0)};
    $('#wNo').onclick=()=>{closeModal();toast('Tamam. İstersen Profil > Ayarlar\'dan ekleyebilirsin.')}},700)}
/* İlk ders bitince bir kez sor: Anka hatırlatsın mı? */
function ankaAfterLesson(){if(!ANKA_N)return;if(S.notifAsked){ankaWidgetAsk();return}if(!S.lastDay)return;
  {setTimeout(()=>{if(!$('#modal').hidden||$('#lesson').hidden===false)return;S.notifAsked=true;S.notifDay=dkey();save();
      openModal(`${anka('happy',110,undefined,'act-jump')}<h2>Seni her gün hatırlatayım mı?</h2><p>Serin bozulmasın diye her akşam ${remHour()<0?19:remHour()}:00'da kısa bir hatırlatma gönderirim. Saatini Profil'den değiştirebilirsin.</p><button class="b3" type="button" id="nYes">Evet, hatırlat</button><button class="b3 ghost" type="button" id="nNo">Şimdi değil</button>`);
      $('#nYes').onclick=()=>{closeModal();ANKA_N.askNotif().then(r=>{if(r&&r.granted){if(S.remH==null||S.remH<0)S.remH=19;save();ankaSync();toast('Tamam! Her gün hatırlatacağım.')}else toast('Bildirim izni verilmedi. İstersen telefon ayarlarından açabilirsin.')}).catch(()=>{})};
      $('#nNo').onclick=()=>{closeModal();S.remH=-1;save();toast('Tamam. İstersen Profil > Ayarlar\'dan açabilirsin.')}},700)}}

/* Widget önizlemesi (Ayarlar'da). Telefondaki widget'ın aynısı: durum, Anka ve seri. */
function wState(){const t=dkey();const done=S.lastDay===t;return done?0:S.streak>0?1:2}
/* Telefondaki widget gibi: seri günlerinde her gün başka bir Anka */
function wLook(){const st=wState(),dn=dayNum(dkey()),hour=new Date().getHours(),edition=dn+(hour>=17?2:hour>=12?1:0);
  if(st===0){
    if([3,7,14,30,50,75,100,150,200,365,500,1000].includes(S.streak|0))return{st,scene:'trophy',sub:(S.streak|0)+' gün! Efsane!',bg:'gold'};
    const i=edition%6;return{st,scene:['flight','dance','space','lab','treasure','scope'][i],sub:['Göğe yükseldin!','Dans zamanı!','Yıldızlar senin!','Deney tamam!','Kıvılcım hazinen!','Yeni keşifler!'][i],bg:i}
  }
  if(st===1){const i=edition%3,late=hour>=20;return{st,scene:late?'moon':['book','clock','scope'][i],sub:late?'Seriyi koruyalım!':['Ders zamanı!','Anka bekliyor!','Hadi 5 dakika!'][i],late}}
  return{st,scene:dn%2===0?'book':'flight',sub:'Hadi başlayalım!'}}
function wMock(k){const L=wLook(),st=L.st,sub=L.sub;
  const fl=`<span class="wfl ${st===0?'on':''}">${fi('flame',k==='s'?12:20)}</span>`,num=`<b class="wnum">${k==='s'&&(S.streak|0)>99?'99+':S.streak|0}</b>`;
  const ak=`<span class="wak"><img src="img/widgets/${L.scene}.png" alt="" draggable="false"></span>`,cl=`st${st}${st===0?' wb'+L.bg:''}${L.late?' wlate':''}`;
  if(k==='s')return `<span class="wm ws ${cl}">${ak}<span class="wbadge">${fl}${num}</span></span>`;
  if(k==='m')return `<span class="wm wmid ${cl}">${ak}<span class="wtx"><span class="wst">${fl}${num}</span><small>${sub}</small></span></span>`;
  if(k==='w'){const t=new Date(),mon=new Date(t.getFullYear(),t.getMonth(),t.getDate()-((t.getDay()+6)%7)),last=S.lastDay?new Date(S.lastDay+'T00:00'):null,s=S.streak|0;
    const days=[...'PSÇPCCP'].map((l,i)=>{const d=new Date(mon.getFullYear(),mon.getMonth(),mon.getDate()+i),dd=last?Math.round((last-d)/864e5):-1,on=s>0&&dd>=0&&dd<s,tod=d.toDateString()===t.toDateString();
      return `<span class="wday"><i>${l}</i><b class="${on?'on':tod?'tod':d>t?'nx':''}">${on?ic('check',12):tod?'•':d>t?'':'−'}</b></span>`}).join('');
    return `<span class="wm wwk ${cl}">${ak}<span class="wtx"><span class="wst">${fl}${num}<em>günlük seri</em></span><small>${sub}</small><span class="wdays">${days}</span></span></span>`}
  return `<span class="wm wl ${cl}"><span class="wst">${fl}${num}</span><small class="wpill">${sub}</small>${ak}</span>`}
