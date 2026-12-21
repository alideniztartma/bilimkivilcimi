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
  return Object.assign({},ex,{t:'mc',q,opts:ex.code?order:order.map(pkCap),a:order.indexOf(ans),fromType:true})}
/* Akış yardımı: art arda 2 yanlıştan sonra sıradaki soruda Anka bir yanlış şıkkı kendiliğinden çıkarır.
   İyi gidene zorluk aynı kalır, zorlanan çocuk pes etmeden devam eder. Sınavda ve hızlı turda yok. */
function flowAssist(o,L){try{
  if(!o||!L||L.mode==='exam'||L.mode==='speed'||L.mode==='place')return;const retry=L.first&&L.first.has(L.queue[0]);if(!retry&&(L.wrongRun||0)<2)return;const ex=o.ex;if(!ex)return;
  const hint=o.el.querySelector('.hintt');
  if(!['mc','fill','line'].includes(ex.t)){if(retry&&hint&&ex.tip)hint.textContent='Bir kez daha düşün: '+ex.tip;return}
  const sel=ex.t==='mc'?'.opt':ex.t==='fill'?'.chip':'.lr';
  const isRight=b=>ex.t==='line'?Array.isArray(ex.a)&&ex.a.includes(+b.dataset.i):+b.dataset.i===ex.a;
  const opts=[...o.el.querySelectorAll(sel)].filter(b=>!b.disabled);if(opts.length<3){if(retry&&hint&&ex.tip)hint.textContent='Bir kez daha düşün: '+ex.tip;return}
  const bad=opts.filter(b=>!isRight(b));const x=bad[Math.floor(Math.random()*bad.length)];if(!x)return;
  x.disabled=true;x.classList.add('hinted');x.setAttribute('aria-disabled','true');
  const at=o.el.querySelector(ex.t==='mc'?'.opts':ex.t==='fill'?'.chips':'.lines-pick');if(at)at.insertAdjacentHTML('beforebegin','<p class="flowh" role="status">'+(retry?'Birlikte yeniden deneyelim: ':'Anka yardım etti: ')+'bir yanlış seçeneği çıkardım.</p>')}catch(e){}}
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
