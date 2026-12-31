/* #BilimKıvılcımı · Durum, ses, bildirim, ödüller */
'use strict';
/* Anka'nın telefon tarafı (yalnızca APK'da): widget, bildirim, simge. Bkz. main.js */
var ANKA_N=window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins&&Capacitor.Plugins.Anka||null;

const KEY='bk-duo-v1',OLDLAB='bilimkivilcimi-v1';
const dkey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dayNum=k=>{const [y,m,d]=k.split('-').map(Number);return Math.round(new Date(y,m-1,d).getTime()/864e5)};
const newDay=()=>({k:dkey(),xp:0,lessons:0,combo:0,perfect:0,robot:0,lab:0,claimed:{}});
const newUid=()=>{try{const a=new Uint8Array(6);crypto.getRandomValues(a);return [...a].map(x=>x.toString(36).padStart(2,'0')).join('').slice(0,10)}catch(e){return Math.random().toString(36).slice(2,12)}};
const DEF=()=>({v:1,name:'',goal:20,xp:0,gems:50,hearts:5,heartAt:null,streak:0,best:0,lastDay:null,days:[],freeze:0,done:{},chests:{},trophies:{},badges:{},owned:{},equip:null,
  sound:true,vib:true,tts:false,anlik:false,theme:'auto',onb:false,joined:dkey(),lessons:0,wrong:{},speedBest:0,draw:{},dailyDone:{},msgHide:null,
  lab:{tasks:{},notes:{},found:{},seen:{},st:{},ask:{}},cat:{},field:'yazilim',wear:{head:null,face:null,neck:null},pet:{food:70,joy:70,t:Date.now(),inv:{misir:3},fed:0,pets:0},uid:newUid(),tok:newUid()+newUid()+newUid(),share:true,syncH:'',day:newDay()});
let S=DEF(),_saveWarn=false;
const isObj=v=>v&&typeof v==='object'&&!Array.isArray(v);
try{const r=JSON.parse(localStorage.getItem(KEY));if(r&&r.v===1){const d=DEF();S=Object.assign(DEF(),r);/* d el değmeden kalmalı: bozuk alanlar ondan onarılır */
  ['day','done','chests','trophies','badges','owned','wrong','draw','dailyDone','wear','pet'].forEach(k=>{S[k]=isObj(r[k])?Object.assign(d[k],r[k]):d[k]});
  S.lab=Object.assign(d.lab,isObj(r.lab)?r.lab:{});['tasks','notes','found','seen','st','ask'].forEach(k=>{if(!isObj(S.lab[k]))S.lab[k]={}});
  if(!Array.isArray(S.days))S.days=[];
  ['xp','gems','hearts','streak','best','freeze','lessons','speedBest'].forEach(k=>{if(typeof S[k]!=='number'||!isFinite(S[k]))S[k]=d[k]});
  if(!r.uid||!r.tok){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(_){}}}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){if(!_saveWarn&&typeof toast==='function'){_saveWarn=true;/* açılışta toast henüz hazır olmayabilir: uyarıyı sonraya bırak, kayıt hatası uygulamayı durdurmasın */setTimeout(()=>{try{toast('Kayıt alanı dolu; ilerlemen kaydedilemedi.')}catch(_){}},0)}}if(typeof scheduleSync==='function')scheduleSync();if(typeof ankaSoon==='function')ankaSoon()}

/* Eski laboratuvar kayıtlarını yeni sisteme taşı */
/* Alan dersleri artık yol haritasında: eski ayrı kayıtları ders kayıtlarına taşı */
if(S.cat&&Object.keys(S.cat).length){Object.keys(S.cat).forEach(k=>{S.done[k]=Math.max(S.done[k]||0,S.cat[k])});S.cat={};save()}
/* Tek aksesuardan yuva sistemine geçiş: eski takılı aksesuar ilgili yuvaya geçer */
if(S.equip){const it=SHOP.find(i=>i.id===S.equip);if(it&&it.slot&&!S.wear[it.slot])S.wear[it.slot]=S.equip;S.equip=null}
S.wear=Object.assign({head:null,face:null,neck:null},S.wear);S.pet=Object.assign({food:70,joy:70,t:Date.now(),inv:{},fed:0,pets:0},S.pet);
/* v3: FRC müfredatı. Eski elektronik kupası 7. sıradan 9. sıraya taşınır. */
if(!S.frc){if(S.trophies&&S.trophies[7]&&!S.trophies[9]){S.trophies[9]=S.trophies[7];delete S.trophies[7]}S.frc=1}
if(!S.mek15){U.forEach((u,ui)=>{if(u.field==='mekanik'&&S.trophies)delete S.trophies[ui]});S.mek15=1;save()}
if(!S.elk15){U.forEach((u,ui)=>{if(u.field==='elektronik'&&S.trophies)delete S.trophies[ui]});S.elk15=1;save()}
/* Soruların konumsal kimliği değişti: eski ileri ders yanlışlarını sakla, yeni sorulara yanlış bağlama. */
if(!S.oyunlu1){
  const ilk=new Set(ALL_LESSONS.filter(l=>l.ilk).map(l=>l.id)),eski=Object.entries(S.wrong||{}),koru=([id])=>ilk.has(id.replace(/-\d+$/,''));
  const gecmis=Object.fromEntries(eski.filter(e=>!koru(e)));
  if(Object.keys(gecmis).length){
    const arsiv=isObj(S.wrongArchive)?S.wrongArchive:{};
    S.wrongArchive=Object.assign({},arsiv,{oyunlu0:Object.assign({},isObj(arsiv.oyunlu0)?arsiv.oyunlu0:{},gecmis)});
  }
  S.wrong=Object.fromEntries(eski.filter(koru));S.oyunlu1=1;save()
}
/* Dersi baştan yazılınca (v:2) o derse ait eski yanlışlar da aynı arşive geçer. Her ders bir kez taşınır; sonra yapılan yanlışlar yerinde kalır. */
(function(){
  const once=new Set(Array.isArray(S.yeniDers)?S.yeniDers:[]),yeni=ALL_LESSONS.filter(l=>l.v===2&&!once.has(l.id)).map(l=>l.id);
  if(!yeni.length)return;
  const k=new Set(yeni),eski=Object.entries(S.wrong||{}),mi=([id])=>k.has(id.replace(/-\d+$/,'')),git=eski.filter(mi);
  if(git.length){
    const a=isObj(S.wrongArchive)?S.wrongArchive:{};
    S.wrongArchive=Object.assign({},a,{oyunlu0:Object.assign({},isObj(a.oyunlu0)?a.oyunlu0:{},Object.fromEntries(git))});
    S.wrong=Object.fromEntries(eski.filter(e=>!mi(e)));
  }
  S.yeniDers=[...once,...yeni];save()
})();
(function migrate(){if(S.lab.migrated)return;try{const o=JSON.parse(localStorage.getItem(OLDLAB));if(o&&o.done){
  const map={sarkac:'sarkac-1',kaldirac:'kaldirac-0',devre:'devre-0',kesir:'kesir-0'};Object.keys(map).forEach(k=>{if(o.done[k])S.lab.tasks[map[k]]=dkey()})}}catch(e){}
  S.lab.migrated=1;save()})();

function applyTheme(originEl){
  const set=()=>{if(S.theme==='auto')document.documentElement.removeAttribute('data-theme');else document.documentElement.setAttribute('data-theme',S.theme);if(typeof appBars==='function')appBars()};
  if(!originEl||(typeof reduce!=='undefined'&&reduce)){set();return}
  if(typeof document.startViewTransition==='function'){
    try{document.startViewTransition(set);return}catch(e){}
  }
  document.documentElement.classList.add('theme-anim');set();clearTimeout(applyTheme._t);
  applyTheme._t=setTimeout(()=>document.documentElement.classList.remove('theme-anim'),260);
}
applyTheme();

const HEART_MS=5*60*1000;/* her 5 dakikada 1 kalp */
function dayCheck(){
  const t=dkey();
  if(S.day.k!==t)S.day=newDay();
  if(S.lastDay&&S.streak>0){const gap=dayNum(t)-dayNum(S.lastDay);
    if(gap>1){const miss=gap-1;
      if(S.freeze>=miss){S.freeze-=miss;const y=new Date();y.setDate(y.getDate()-1);S.lastDay=dkey(y);setTimeout(()=>toast(ic('snow',20)+'Seri koruyucu serini kurtardı!'),600)}
      else{if(S.streak>=2){S.lost={n:S.streak,k:t};S.pet.joy=Math.max(0,(S.pet.joy||0)-30)}S.streak=0}}}
  const HR=HEART_MS;
  /* Cihaz saati ileri alınıp geri getirildiyse kalp sayacı gelecekte kalmasın (kalpler hiç yenilenmezdi) */
  if(S.heartAt&&(typeof S.heartAt!=='number'||!isFinite(S.heartAt)||S.heartAt>Date.now()))S.heartAt=Date.now();
  if(S.hearts<5&&S.heartAt){const n=Math.floor((Date.now()-S.heartAt)/HR);if(n>0){S.hearts=Math.min(5,S.hearts+n);S.heartAt=S.hearts>=5?null:S.heartAt+n*HR}}
  if(S.hearts>=5)S.heartAt=null;
  save();
}
function addXP(x){S.xp+=x;S.day.xp+=x}
function touchStreak(){const today=dkey();if(S.lastDay===today)return false;
  S.streak=(S.lastDay&&dayNum(today)-dayNum(S.lastDay)===1&&S.streak>0)?S.streak+1:1;S.lastDay=today;S.best=Math.max(S.best,S.streak);
  if(!S.days.includes(today))S.days=S.days.concat(today).slice(-21);return true}

/* Ses efektleri: js/ses.js (tone, sfx, AC) */
/* Titreşim: uygulamada Capacitor Haptics, tarayıcıda navigator.vibrate */
function haptic(k){if(!S||S.vib===false)return;try{const d=k==='bad'?[18,40,18]:k==='ok'||k==='win'?[10,30,12]:k==='heavy'?14:k==='type'?4:5;
  const H=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.Haptics;
  if(H){if(Array.isArray(d)){Promise.resolve(H.vibrate({duration:d[0]})).catch(()=>{});setTimeout(()=>{try{Promise.resolve(H.vibrate({duration:d[2]})).catch(()=>{})}catch(_){}},d[0]+d[1])}else Promise.resolve(H.vibrate({duration:d})).catch(()=>{});return}
  /* Tarayıcı, kullanıcı sayfaya dokunmadan titreşime izin vermez ve konsola hata yazar: ilk dokunuşa kadar bekle */
  if(navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;
  if(navigator.vibrate)navigator.vibrate(d)}catch(e){}}
['ok','bad','win'].forEach(k=>{const f=sfx[k];sfx[k]=(...a)=>{haptic(k);return f(...a)}});
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('button,a[href],[role="button"],[data-node],.node,label,summary');if(t&&!t.disabled)haptic('tap')},true);
/* Dokunmatik Chrome/WebView :active durumunu bazen parmak bırakılana kadar
   göstermiyor. Görsel basmayı pointerdown'da uygula; gerçek seçim yine click.
   Kaydırma, iptal, çoklu dokunma ve kapanan ekranlar eski basılı hali taşımamalı. */
(function(){
 const targets='button, a.b3, a.stn, [role="button"][data-k]';
 let active=null,id=null,x=0,y=0;
 const release=()=>{if(active)active.classList.remove('bk-pressed');active=null;id=null};
 document.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary)return;release();
  const t=e.target.closest&&e.target.closest(targets);
  if(!t||t.disabled||t.getAttribute('aria-disabled')==='true'||t.closest('[inert],[hidden]')||t.matches('[data-d],[data-r],[data-c],[data-an]'))return;
  if(t.closest('.lock-ui')||t.closest('.xk-busy'))return;
  active=t;id=e.pointerId;x=e.clientX;y=e.clientY;t.classList.add('bk-pressed');
 },{capture:true,passive:true});
 document.addEventListener('pointermove',e=>{if(e.pointerId===id&&Math.hypot(e.clientX-x,e.clientY-y)>10)release()},{capture:true,passive:true});
 for(const name of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(name,e=>{if(e.pointerId===id)release()},{capture:true,passive:true});
 addEventListener('blur',release);document.addEventListener('visibilitychange',()=>{if(document.hidden)release()});
})();

/* Yazdır: tarayıcıda window.print(). Android uygulamasında WebView window.print() desteklemez;
   Anka eklentisinin yazdir() metodu Android'in yazdırma ekranını açar (yazıcı ya da PDF).
   Eski APK'larda (yalnızca web dosyaları güncellenmişse) metod yoktur: ne yapılacağını söyle. */
function bkPrint(ad){
  const native=window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform();
  if(!native){try{window.print()}catch(e){}return}
  const A=Capacitor.Plugins&&Capacitor.Plugins.Anka;
  const no=()=>toast('Bu sürümde yazdırma yok. Uygulamayı güncelle ya da web sürümünü bilgisayarda aç.');
  if(!A||typeof A.yazdir!=='function'){no();return}
  try{Promise.resolve(A.yazdir({ad:ad||'BilimKivilcimi'})).catch(no)}catch(e){no()}
}

/* Sesli okuma */
const nativeTTS=()=>{try{return window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.TextToSpeech||null}catch(e){return null}};
const canSpeak=!!nativeTTS()||('speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined');
/* Hızlı dokunuşta önceki asenkron Android isteği yeni sorunun üstüne konuşmasın. */
let speechEpoch=0,nativeVoiceCache=null;
function stopSpeak(){speechEpoch++;try{const T=nativeTTS();if(T){const r=T.stop();if(r&&r.catch)r.catch(()=>{})}}catch(e){}try{if('speechSynthesis' in window)speechSynthesis.cancel()}catch(e){}}
/* Yalnız Türkçe, cihazdaki (çevrimdışı) sesleri öner. Yeni bir çevrimiçi TTS servisi eklemiyoruz. */
const voiceKey=v=>String(v.voiceURI||v.name||'');
const trLocalVoices=vs=>(Array.isArray(vs)?vs:[]).map((v,i)=>({v,i})).filter(x=>x.v&&/^tr(?:[-_]|$)/i.test(x.v.lang||'')&&x.v.localService===true&&voiceKey(x.v));
async function speechVoices(){
  const T=nativeTTS();
  if(T){if(nativeVoiceCache)return nativeVoiceCache;try{const r=await T.getSupportedVoices();const vs=trLocalVoices(r&&r.voices);if(vs.length)nativeVoiceCache=vs;return vs}catch(e){return []}}
  try{return trLocalVoices(speechSynthesis.getVoices())}catch(e){return []}
}
/* Cihazın sunduğu onlarca varyantı çocuklara listelemiyoruz.
   Kalite etiketi varsa daha doğal sesleri, yoksa cihazın varsayılan Türkçe sesini tercih et.
   Bir cihazda yalnızca tek Türkçe ses varsa iki yumuşak anlatım tonu aynı sesi kullanır. */
const ANKA_TTS=[{id:'warm',label:'Anka · Neşeli',rate:.98,pitch:1.06},{id:'calm',label:'Anka · Sakin',rate:.93,pitch:1.00}];
function speechRank(x){
  const v=x.v,n=voiceKey(v)+' '+String(v.name||'');
  return (Number.isFinite(v.quality)?Math.max(0,Math.min(v.quality,500))/10:0)
    +(v.default?12:0)+(/natural|neural|premium|enhanced|high.quality/i.test(n)?30:0)
    -(/espeak|robot|compact|basic/i.test(n)?30:0);
}
function ankaSpeechChoices(vs){
  const seen=new Set(),ranked=(vs||[]).slice().sort((a,b)=>speechRank(b)-speechRank(a)||a.i-b.i).filter(x=>{const k=voiceKey(x.v);if(seen.has(k))return false;seen.add(k);return true}).slice(0,2);
  return ANKA_TTS.map((p,i)=>Object.assign({},p,{voice:ranked[i]||ranked[0]}));
}
function chooseSpeechProfile(vs){
  const choices=ankaSpeechChoices(vs);
  return choices.find(p=>p.id===S.ttsProfile)||choices.find(p=>p.voice&&voiceKey(p.voice.v)===S.ttsVoice)||choices[0];
}
/* Telefonda Türkçe ses paketi ya da metin okuma motoru yoksa eklenti reddeder: düğme sessiz kalmasın, bir kez söyle. */
let ttsWarned=false;
function ttsFail(e){const m=String(e&&(e.message||e.errorMessage)||e||'');if(ttsWarned||!/not supported|not available|not yet initialized/i.test(m))return;ttsWarned=true;
  try{toast(/supported/i.test(m)?'Telefonunda Türkçe ses yok. Telefon ayarlarında "Metin okuma" bölümünden Türkçe sesi indirebilirsin.':'Telefonunda metin okuma özelliği bulunamadı.',4500)}catch(_){}}
async function speak(text){if(!canSpeak)return;const t=strip(text).replace(/_{3}/g,'boşluk').trim();if(!t)return;
  const token=++speechEpoch,T=nativeTTS(),volume=.76;
  if(T){try{try{await T.stop()}catch(_){}if(token!==speechEpoch)return;
    const p=chooseSpeechProfile(await speechVoices());if(token!==speechEpoch)return;
    const opts={text:t,lang:'tr-TR',rate:p.rate,pitch:p.pitch,volume};if(p.voice)opts.voice=p.voice.i;
    await T.speak(opts);
  }catch(e){if(token===speechEpoch)ttsFail(e)}return}
  try{speechSynthesis.cancel();const p=chooseSpeechProfile(trLocalVoices(speechSynthesis.getVoices()));
    const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';u.rate=p.rate;u.pitch=p.pitch;u.volume=volume;
    if(p.voice)u.voice=p.voice.v;else{const fallback=speechSynthesis.getVoices().find(v=>/^tr/i.test(v.lang));if(fallback)u.voice=fallback}
    speechSynthesis.speak(u)}catch(e){}}
/* Profilde yalnız iki anlaşılır Anka anlatım tonu ve tek bir örnek. */
async function renderSpeechPrefs(){
  const box=document.getElementById('speechPrefs');if(!box)return;
  const voices=await speechVoices();if(!box.isConnected)return;
  const choices=ankaSpeechChoices(voices),chosen=chooseSpeechProfile(voices);
  const unique=new Set(choices.filter(p=>p.voice).map(p=>voiceKey(p.voice.v))).size;
  const hint=unique>1?'İki Türkçe anlatım sesi. Hangisini daha çok seviyorsun?':unique===1?'Telefonunda tek Türkçe ses var; iki farklı anlatım tonu.':'Türkçe ses paketi telefonunda varsa Anka kullanabilir.';
  box.innerHTML='<div class="srow col"><div class="shead"><span class="sico" style="--ic:#3E6E8E">'+ic('vol',18)+'</span><div><b>Anka’nın anlatım sesi</b><small>'+hint+'</small></div></div><div class="speech-pref-controls"></div></div>';
  const c=box.querySelector('.speech-pref-controls'),sel=document.createElement('select');sel.setAttribute('aria-label','Anka anlatım sesi');sel.className='speech-voice-select';
  choices.forEach(p=>{const option=document.createElement('option');option.value=p.id;option.textContent=p.label;sel.appendChild(option)});
  sel.value=chosen.id;sel.onchange=()=>{const p=choices.find(x=>x.id===sel.value)||choices[0];S.ttsProfile=p.id;if(p.voice)S.ttsVoice=voiceKey(p.voice.v);save();speak('Merhaba! Ben Anka. Haydi birlikte keşfedelim.')};c.appendChild(sel);
  const play=document.createElement('button');play.type='button';play.className='b3 sm ghost';play.textContent='Sesi dinle';play.onclick=()=>speak('Merhaba! Ben Anka. Haydi birlikte keşfedelim.');c.appendChild(play);
}
const spkBtn=t=>canSpeak?`<button class="spk" type="button" data-say="${esc(strip(t))}" aria-label="Sesli oku">${ic('vol',20)}</button>`:'';
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b){e.stopPropagation();speak(b.dataset.say)}});

/* Bildirim, pencere, konfeti */
let toastT;
function toast(h,ms){const t=$('#toast');t.innerHTML=h;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),ms||1800)}
/* Bildirime dokununca hemen kapanır */
document.addEventListener('click',e=>{if(e.target.closest('#toast')){clearTimeout(toastT);$('#toast').classList.remove('show')}});
/* Klavye: pencere kapanınca odak, pencereyi açan öğeye döner; açıkken Tab pencerenin içinde döner */
let modalRet=null;
function modalRestore(){let r=modalRet;modalRet=null;/* yapışkan ünite başlığı pencere açıkken yeniden çizildiyse aynı düğmenin yenisine dön */if(r&&!r.isConnected&&r.matches('[data-guide],[data-skip]'))r=$('#stickyUnit '+(r.matches('[data-guide]')?'[data-guide]':'[data-skip]'))||r;const ls=$('#lesson');if(ls&&!ls.hidden&&!(r&&ls.contains(r))){/* ders açıksa arkadaki sayfaya dönme, dersin düğmesine dön */const l=$('#lbtn'),b=l&&!l.disabled?l:$('#lbody button:not([disabled])');if($('#modal').hidden&&b&&!ls.contains(document.activeElement))try{b.focus({preventScroll:true})}catch(e){}return}if(r&&r.isConnected&&$('#modal').hidden&&r.getClientRects().length&&!/^(INPUT|TEXTAREA|SELECT)$/.test(r.tagName))try{r.focus({preventScroll:true})}catch(e){}}
document.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const kap=!$('#modal').hidden?'#mbox':$('#lesson')&&!$('#lesson').hidden?'#lesson':'';if(!kap)return;/* pencere ya da ders açıkken Tab dışarı çıkmaz */
  const f=[...document.querySelectorAll(['button','[href]','input','select','textarea','[tabindex]:not([tabindex="-1"])'].map(x=>kap+' '+x).join())].filter(x=>!x.disabled&&x.getClientRects().length);if(!f.length)return;
  const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&(i<0&&kap==='#mbox'||i===f.length-1)){e.preventDefault();f[0].focus()}});
function openModal(html,wide){if($('#modal').hidden){const a=document.activeElement;modalRet=a&&a!==document.body&&!a.closest('#modal')?a:null}$('#mbox').className='mbox'+(wide?' wide':'');$('#mbox').innerHTML=html;{const m=$('#modal');clearTimeout(m._ct);m.classList.remove('closing')}$('#modal').hidden=false;const f=$('#mbox button,#mbox input');if(f)setTimeout(()=>f.focus(),30)}
function closeModal(){const m=$('#modal');delete $('#mbox').dataset.lockbg;
  if(m.hidden||reduce){m.hidden=true;modalRestore();return}
  /* Kapanış animasyonu: kısa süre sonra gerçekten gizlenir; bu arada yeniden açılırsa openModal iptal eder */
  m.classList.add('closing');clearTimeout(m._ct);m._ct=setTimeout(()=>{if(m.classList.contains('closing')){m.hidden=true;m.classList.remove('closing');modalRestore()}},170)}
document.addEventListener('DOMContentLoaded',()=>{$('#modal').addEventListener('click',e=>{if(e.target.id==='modal'&&!$('#mbox').dataset.lockbg)closeModal()})});
function confetti(){
  if(reduce)return;const c=$('#fx'),x=c.getContext('2d');const ls=$('#lesson'),host=ls&&!ls.hidden?ls:document.body;if(c.parentNode!==host)host.appendChild(c);c.classList.toggle('fx-in',host===ls);c.width=innerWidth;c.height=innerHeight;
  const cols=['#E58A2C','#F2B451','#A3461F','#4B5A3A','#C2412D','#F7DDA6'],W=innerWidth,H=innerHeight;
  /* Üç patlama: sol ve sağ köşeden yukarı çapraz, ortadan yelpaze. Şekiller: kare, şerit, daire, üçgen */
  const mk=(x0,y0,ang,spread,pw,n)=>Array.from({length:n},()=>{const a=ang+(Math.random()-.5)*spread,v=(.55+Math.random()*.6)*pw;
    return{x:x0,y:y0,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:6+Math.random()*7,sh:(Math.random()*4)|0,r:Math.random()*6.3,vr:(Math.random()-.5)*.35,ph:Math.random()*6.3,fl:.1+Math.random()*.2,c:pick(cols),d:Math.random()*8|0}});
  const pw=Math.min(20,Math.max(13,H/42));
  const P=[].concat(mk(W*.08,H*.78,-1.15,.9,pw,45),mk(W*.92,H*.78,-Math.PI+1.15,.9,pw,45),mk(W/2,H*.45,-Math.PI/2,1.6,pw*.8,40));
  let n=0;const T=190;(function f(){x.clearRect(0,0,c.width,c.height);
    P.forEach(p=>{if(p.d>0){p.d--;return}p.vy+=.34;p.vx*=.985;p.vy*=.99;p.x+=p.vx+Math.sin(p.ph+n*.08)*.5;p.y+=p.vy;p.r+=p.vr;p.ph+=p.fl;
      const a=n>T-40?Math.max(0,(T-n)/40):1;x.globalAlpha=a;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;
      const k=Math.cos(p.ph*2.2),s=p.s;/* k: şeklin havada dönerken yassılması (3B his) */
      if(p.sh===0){x.scale(1,k);x.fillRect(-s/2,-s/2,s,s)}
      else if(p.sh===1){x.scale(1,k);x.fillRect(-s*.9,-s*.22,s*1.8,s*.44)}
      else if(p.sh===2){x.beginPath();x.arc(0,0,s*.45,0,6.3);x.fill()}
      else{x.scale(1,k);x.beginPath();x.moveTo(0,-s*.6);x.lineTo(s*.55,s*.45);x.lineTo(-s*.55,s*.45);x.closePath();x.fill()}
      x.restore()});
    x.globalAlpha=1;if(++n<T)requestAnimationFrame(f);else x.clearRect(0,0,c.width,c.height)})();
}
let framed=true;try{framed=window.self!==window.top}catch(e){}

/* Görev ve rozet kontrolü: ödülü ver, yeni kazanılanları döndür */
function questCheck(){const out=[];quests().forEach(q=>{if(!S.day.claimed[q.id]&&(S.day[q.f]||0)>=q.n){S.day.claimed[q.id]=1;S.gems+=q.gems;out.push(q)}});return out}
function quests(){const d=dayNum(S.day.k),a=QPOOL[d%QPOOL.length];let b=QPOOL[(d+2)%QPOOL.length];if(b.id===a.id)b=QPOOL[(d+1)%QPOOL.length];
  return[{id:'xp',name:S.goal+' DP kazan',n:S.goal,f:'xp',gems:10,icon:'bolt'},a,b]}
/* Ders dışı küçük ödül (atölye, laboratuvar): DP + mozaik taşı + seri + görevler + rozetler, hepsini bildirir */
function smallReward(xp,gems,why,notice=toast){
  const before=new Set(Object.keys(S.badges));addXP(xp);S.gems+=gems;touchStreak();
  const q=questCheck();const nb=[...badgeSet()].filter(b=>!before.has(b));nb.forEach(b=>S.badges[b]=dkey());save();renderStats();
  const totG=gems+q.reduce((a,x)=>a+(x.gems||0),0);
  const parts=[`${why?esc(why)+' · ':''}+${xp} DP${totG?` · +${totG} taş`:''}`];
  if(q.length)parts.push(q.length>1?`${q.length} görev tamam`:`Görev: ${esc(q[0].name)}`);
  if(nb.length){const b=BADGES.find(x=>x.id===nb[0]);if(b)parts.push(`Rozet: ${esc(b.name)}`)}
  notice(`${fi('bolt',20)} ${parts.join(' · ')}`,(q.length||nb.length)?2600:1800);
}

/* Uygulamada (APK) durum çubuğunu temaya uydur */
function appBars(){try{const SB=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.StatusBar;if(!SB)return;document.documentElement.classList.add('is-app');
  if(document.getElementById('boot')){SB.setOverlaysWebView({overlay:false});SB.setStyle({style:'DARK'});SB.setBackgroundColor({color:'#E26715'});return}
  const dark=document.documentElement.dataset.theme==='dark'||(document.documentElement.dataset.theme!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);
  SB.setOverlaysWebView({overlay:false});SB.setStyle({style:dark?'DARK':'LIGHT'});SB.setBackgroundColor({color:getComputedStyle(document.documentElement).getPropertyValue('--tessera').trim()||(dark?'#1C1A14':'#F4EAD6')})}catch(e){}}
addEventListener('load',appBars);try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',appBars)}catch(e){}

/* Üst çubuktaki sayılara dokununca kısa açıklama */
const EXPLAIN={gm:'Mozaik taşı: ders, görev ve sandıklardan kazanılır; yuvada harcanır.',dp:'DP = Deneyim Puanı: her ders ve alıştırmada kazanılır.',ht:'Kalp: yanlış cevapta gider. 5 dakikada 1 kalp yenilenir; ders bitirince +1 kalp.',fl:'Seri: üst üste kaç gün ders yaptığını gösterir.'};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.stat.gm,.stat.ht,.stat.fl,[data-dp]');if(!t)return;
  const k=t.matches('[data-dp]')?'dp':t.classList.contains('gm')?'gm':t.classList.contains('ht')?'ht':'fl';toast(EXPLAIN[k],3600)});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.stat[role="button"],[data-dp][role="button"]')){e.preventDefault();e.target.click()}});
