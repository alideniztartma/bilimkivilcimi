/* #BilimKıvılcımı · Zorluk dengesi: "yazarak cevapla" soruları dokunarak seçilen 3 şıkka dönüşür.
   Hesap aynı kalır (zorluk düşmez), ama klavyeyle uğraşmak, yazım hatası ve okuma-yazma engeli ortadan kalkar.
   Yanlış şıklar sorunun kendi sayılarından ve sık yapılan hatalardan seçilir, yani tahmin etmek kolay değildir. */
'use strict';
const PICK_WORDS={
  algoritma:['algoritma','döngü','değişken'],bug:['bug','ant','bee'],gevşek:['gevşek','sıkı','hızlı'],
  artı:['artı (+)','eksi (−)'],elektrik:['elektrik sinyali','ses','ışık'],ohm:['ohm','volt','amper']};
const DIRW=['yukarı','aşağı','sağa','sola'];
function pkHash(s){let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function pkShuffle(a,seed){a=a.slice();let s=seed||1;for(let i=a.length-1;i>0;i--){s=(Math.imul(s,1103515245)+12345)>>>0;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const pkCap=s=>String(s).charAt(0).toLocaleUpperCase('tr')+String(s).slice(1);
const pkNum=s=>{const t=String(s).replace(',','.').trim();return /^-?\d+(\.\d+)?$/.test(t)?+t:null};
const pkFmt=n=>String(+n.toFixed(2)).replace('.',',');
function pickOpts(ex){
  const a0=String(ex.a[0]),n=pkNum(a0),txt=(ex.q||'')+' '+(ex.code||''),seed=pkHash(ex.q+'|'+(ex.code||''));
  if(n!=null){
    const inText=[...txt.matchAll(/\d+(?:[.,]\d+)?/g)].map(m=>pkNum(m[0])).filter(v=>v!=null&&v!==n&&v>=0&&v<100000);
    const step=Number.isInteger(n)?Math.max(1,Math.round(Math.abs(n)*.1)):.5;
    const near=[n+step,n-step,n*2,Number.isInteger(n/2)?n/2:null,n+2*step,n-2*step].filter(v=>v!=null&&v>=0&&v!==n);
    const pool=[...new Set(pkShuffle(inText,seed).slice(0,1).concat(pkShuffle(near.slice(0,4),seed+1),near))];
    const wrong=pool.filter(v=>v!==n).slice(0,2);if(wrong.length<2)return null;
    return [a0.includes(',')||!Number.isInteger(n)?pkFmt(n):String(n)].concat(wrong.map(pkFmt))}
  const w=norm(a0);
  if(w==='evet'||w==='hayir')return ['Evet','Hayır'].sort((x,y)=>norm(x)===w?-1:norm(y)===w?1:0);
  if(DIRW.map(norm).includes(w)){const others=pkShuffle(DIRW.filter(d=>norm(d)!==w),seed).slice(0,2);return [DIRW.find(d=>norm(d)===w)].concat(others)}
  const q=[...(ex.code||'').matchAll(/"([^"]{1,24})"/g)].map(m=>m[1]);
  if(q.some(s=>norm(s)===w)){const uniq=[...new Set(q)],ans=uniq.find(s=>norm(s)===w),rest=pkShuffle(uniq.filter(s=>s!==ans),seed).slice(0,2);if(rest.length)return [ans].concat(rest)}
  const k=Object.keys(PICK_WORDS).find(k=>norm(k)===w);if(k)return PICK_WORDS[k].slice();
  return null}
/* buildEx bu işlevi çağırır: 'type' sorusunu 'mc' sorusuna çevirir; çevrilemezse soruyu olduğu gibi bırakır */
function pickify(ex){
  if(!ex||ex.t!=='type'||ex.keepType||!Array.isArray(ex.a))return ex;
  let opts;try{opts=pickOpts(ex)}catch(e){opts=null}
  if(!opts||opts.length<2)return ex;
  const ans=opts[0],order=pkShuffle(opts,pkHash(ex.q)+7);
  const q=String(ex.q||'').replace(/\s*\((?:[^()]*\byaz\b[^()]*|tek kelime|evet ya da hayır|artı ya da eksi|\.\.\. sinyali)\)\s*/gi,' ').replace(/\s+/g,' ').trim();
  return Object.assign({},ex,{t:'mc',q,opts:order.map(pkCap),a:order.indexOf(ans),fromType:true})}
/* Uyarlanabilir zorluk: son sekiz ilk deneme, alan ve İlk Adım ayrı.
   Kimlik/telemetri yok; cihazdaki ilerlemeyle saklanır. Yardımla doğru bağımsız ustalık sayılmaz. */
/* Serbest pratikte aynı türü arka arkaya dizme. Öğretim sırası ve sınavlar değişmez.
   Bir türün seçenekleri tükenirse kalanları sıraya al; soru kimlikleri ve sayı korunur. */
function variedPractice(pool,limit){const remaining=pool.slice(),out=[];while(remaining.length&&out.length<limit){const last=out[out.length-1];let i=last?remaining.findIndex(e=>e.t!==last.t):0;if(i<0)i=0;out.push(remaining.splice(i,1)[0])}return out}
const ADAPT_MODES=new Set(['lesson','practice']);
const ADAPT_NEUTRAL=new Set(['info','story','gor','oyna','kelime']);
function adaptiveKey(lesson,ex){const u=ex&&U[ex.ui],f=lesson&&lesson.field||u&&u.field;return FIELDS.some(x=>x.id===f)?f+':'+((lesson&&lesson.ilk||ex&&ex.ilk||u&&u.ilk)?'ilk':'normal'):null}
function adaptiveHistory(key){const a=key&&S.adaptive&&S.adaptive[key];return Array.isArray(a)?a.filter(v=>v===0||v===.5||v===1).slice(-8):[]}
function adaptiveEligible(L,ex){return L&&ADAPT_MODES.has(L.mode)&&ex&&(!ADAPT_NEUTRAL.has(ex.t)||ex.t==='oyna'&&!ex.ilk)&&!ex.oyna&&!ex._adaptiveExtra&&!!adaptiveKey(L.lesson,ex)}
/* Üç basamaklı alıştırma: ex.sv=[kolay,orta,zor]. Basamak son denemelere göre seçilir; soru yeniden gelirse bir basamak iner.
   Sınavlarda herkese orta basamak gelir. Aynı soru ekrandayken basamak değişmez. */
function seviyeSec(ex){
  if(!L||!ADAPT_MODES.has(L.mode))return L&&L.svZorla!=null?L.svZorla:1;
  const m=L.svm||(L.svm=new Map()),tekrar=!!(L.first&&L.first.has(ex)),eski=m.get(ex);
  if(eski&&eski.tekrar===tekrar)return eski.n;
  const h=adaptiveHistory(adaptiveKey(L.lesson,ex)).slice(-6),ort=h.reduce((a,b)=>a+b,0)/(h.length||1);
  let n=h.length<3?1:ort>=.8?2:ort<=.45?0:1;if(tekrar)n=Math.max(0,(eski?eski.n:n)-1);
  m.set(ex,{n,tekrar});return n}
function uyarla(ex){if(!ex||!Array.isArray(ex.sv)||!ex.sv.length)return ex;
  const n=Math.min(ex.sv.length-1,seviyeSec(ex)),y=Object.assign({},ex,ex.sv[n],{_sv:n,_k:ex});delete y.sv;return y}
function adaptiveRecord(L,ex,o,ok){
  if(!adaptiveEligible(L,ex))return;
  const key=adaptiveKey(L.lesson,ex),seen=L.adaptiveSeen||(L.adaptiveSeen=new Set());
  if(seen.has(ex.id||ex))return;seen.add(ex.id||ex);
  const history=adaptiveHistory(key),value=!ok?0:o.deney?(o.miss>2?0:o.miss||o.assisted?.5:1):o.miss?0:o.assisted ? .5 : 1;
  history.push(value);if(!S.adaptive||typeof S.adaptive!=='object'||Array.isArray(S.adaptive))S.adaptive={};
  S.adaptive[key]=history.slice(-8);L.adaptiveAttempts=(L.adaptiveAttempts||0)+1;save()
}
function adaptiveChallenge(L){
  if(!L||L.mode!=='lesson'||L.adaptiveOffered||!L.lesson||L.lesson.v===2||L.combo<3)return null;/* yeni akışta ders zaten ölçülü, fazladan soru önerilmez */
  const key=adaptiveKey(L.lesson,L.queue[0]),h=adaptiveHistory(key);
  if(h.length<5||!h.slice(-5).every(v=>v===1))return null;
  const queued=new Set(L.queue.map(e=>e.id)),answered=new Set([...(L.ans||[])].map(e=>e.id));
  const pool=ALL_LESSONS.filter(l=>S.done[l.id]&&adaptiveKey(l)===key).flatMap(l=>l.ex).filter(e=>e.id&&!queued.has(e.id)&&!answered.has(e.id)&&!e.guvenlik&&!e.boss&&['oyna','sor','order','match','robot','tahmin','kaydir','line','fill','sira','evet','devre','kod','iz','tamir','bagla'].includes(e.t));
  if(!pool.length)return null;
  /* Bildiği bir alandan tek, gönüllü bir uygulama; mevcut dersi/ödülü değiştirmez. */
  const active=pool.filter(e=>['oyna','order','robot','kod','devre','sira','kaydir','line','iz','tamir'].includes(e.t));const choices=active.length?active:pool;
  return Object.assign({},choices[Math.random()*choices.length|0],{_adaptiveExtra:true,boss:false})
}
function flowAssist(o,L){try{
  if(!o||!L||L.mode==='exam'||L.mode==='speed'||L.mode==='place')return;const ex=o.ex,base=L.queue[0];if(!ex||ex._adaptiveExtra)return;
  const adapt=adaptiveEligible(L,base)||!!(ADAPT_MODES.has(L.mode)&&base&&base.t==='oyna'&&adaptiveKey(L.lesson,base)),retry=adapt&&L.first&&L.first.has(base),h=adapt?adaptiveHistory(adaptiveKey(L.lesson,base)):[];
  const struggle=h.slice(-4).filter(v=>v===0).length>=2;
  const attempts=L.adaptiveAttempts||0,canAuto=L.adaptiveAutoAt==null||attempts-L.adaptiveAutoAt>=2;
  if(!retry&&(!canAuto||(!(L.wrongRun>=2)&&!struggle)))return;
  /* Önizleme/günün bulmacası vb. için eski iki yanlış kuralı değişmez. */
  if(!adapt&&!['mc','fill','line'].includes(ex.t))return;
  const sel={mc:'.opt',fill:'.chip',line:'.lr',sec:'.ia-kart',sor:'[data-i]'}[ex.t];
  let msg='';
  if(sel){const opts=[...o.el.querySelectorAll(sel)].filter(b=>!b.disabled);
    const bad=opts.filter(b=>ex.t==='line'?!ex.a.includes(+b.dataset.i):+b.dataset.i!==ex.a);
    if(opts.length>2&&bad.length){const x=bad[Math.random()*bad.length|0];x.disabled=true;x.classList.add('hinted');x.setAttribute('aria-disabled','true');msg='Bir yanlış seçeneği çıkardım.'}}
  if(!msg&&adapt){
    const hint=typeof EXT==='object'&&EXT[ex.t]&&EXT[ex.t].hint;
    msg=COACH_TYPES.has(ex.t)?learningHint(ex):hint?EXT[ex.t].hint(uyarla(ex)):ex.tip||({robot:'Robotun yönünü ve ilk adımı kontrol et.',match:'Önce bildiğin eşleri bul.',order:'Önce ilk adımı seç.'}[ex.t]||'Sorudaki bilgileri tek tek kontrol et.');
  }
  if(!msg)return;if(adapt){L.adaptiveAutoAt=attempts;o.assisted=true}
  const at=o.el.querySelector('.opts,.chips,.lines-pick,.ia-kartlar,.ia-ev,.robo,.ans,.match'),p=document.createElement('p');p.className='flowh';p.setAttribute('role','status');p.textContent='Anka: '+msg;
  if(at)at.before(p);else o.el.appendChild(p);
}catch(e){}}
/* Ders sonu ekranı: kartlar sırayla "tık" sesiyle gelir, sayılar yukarı sayar, şeritler tek tek çıkar */
let dsxT=[];function dsxStop(){dsxT.forEach(clearTimeout);dsxT=[]}
function dsxSounds(root){dsxStop();const later=(f,t)=>dsxT.push(setTimeout(f,t));try{
  const cards=[...root.querySelectorAll('.dsc')],ks=[...root.querySelectorAll('.dsxk')],T0=560,DT=240;
  cards.forEach((c,i)=>{const n=c.querySelector('.dsn'),full=n.textContent,mm=full.includes(':')?null:full.match(/^(\D*)(\d+)(.*)$/s);
    if(!reduce&&mm){n.textContent=mm[1]+'0'+mm[3]}
    later(()=>{try{sfx.pick?sfx.pick():sfx.tap();if(typeof haptic==='function')haptic('light')}catch(e){}if(reduce||!mm){n.textContent=full;return}const to=+mm[2],t0=performance.now()+120,D=520;
      const f=t=>{const p=Math.min(1,Math.max(0,(t-t0)/D)),e=1-Math.pow(1-p,3);n.textContent=mm[1]+Math.round(to*e)+mm[3];if(p<1)requestAnimationFrame(f);else{c.classList.add('dsc-on');try{if(typeof haptic==='function')haptic('type')}catch(e){}}};requestAnimationFrame(f)},T0+i*DT)});
  const tk=T0+cards.length*DT+380;ks.forEach((k,i)=>later(()=>{try{sfx.coin();if(typeof haptic==='function')haptic('light')}catch(e){}},tk+i*260));
  root.querySelectorAll('.dsxk').forEach((k,i)=>k.style.setProperty('--t',(tk+i*260)/1000+'s'));
  later(()=>{try{sfx.win()}catch(e){}},200)}catch(e){}}
