/* #BilimKıvılcımı · Seviye sınavı ("Zaten biraz biliyor musun?")
   Seçilen alanın ünitelerini sırayla yoklar: her üniteden 2 soru. İkisi de doğruysa ünite geçilir ve sıradakine geçilir.
   Biri doğruysa 1 soru daha sorulur (3'te 2 gerekir). Geçilemeyen ilk ünitede sınav biter.
   Geçilen ünitelerin dersleri tamamlanmış sayılır; kupalar verilmez, kupa sınavları yolda bekler.
   Kalp gitmez, hata defterine yazılmaz. */
'use strict';
const PLACE_T=['mc','fill','line','type','order','sec','evet','iz','tamir','bagla','ayir','sor'];
function placePool(ui){
  const ok=e=>e&&PLACE_T.includes(e.t)&&!e.oyna;
  const k=shuffle((typeof KUPA==='object'&&KUPA[ui]||[]).filter(ok));
  const l=shuffle(gradables(U[ui].lessons.flatMap(x=>x.ex)).filter(ok));
  return k.concat(l)}
function placeUnits(field){return fieldUnits(field||S.field||'yazilim').map(x=>x.ui)}
/* startMode('place') çağırır: ilk ünitenin 2 sorusunu verir, durumu L.pl'ye koyar */
function placeStart(o){
  const units=placeUnits(o.field);if(!units.length)return null;
  if(safetyPending(units[0])){o.safetyBlocked=true;return null}
  o.pl={units,k:0,asked:0,right:0,passed:[],pool:placePool(units[0])};
  if(o.pl.pool.length<2)return null;
  o.total=Math.min(24,units.length*2);
  return o.pl.pool.splice(0,2)}
/* advance() her cevaptan sonra çağırır. Sınav bittiyse true döner. */
function placeNext(ok){
  const P=L.pl;P.asked++;if(ok)P.right++;
  let pass=null;
  if(P.asked===2&&P.right===2)pass=true;else if(P.asked===2&&P.right===0)pass=false;else if(P.asked>=3)pass=P.right>=2;
  if(pass===null){const q=P.pool.shift();if(!q)return true;L.total++;L.queue.push(q);return false}
  if(!pass)return true;
  P.passed.push(P.units[P.k]);P.k++;
  if(P.k>=P.units.length||safetyPending(P.units[P.k]))return true;
  P.asked=0;P.right=0;P.pool=placePool(P.units[P.k]);
  if(P.pool.length<2)return true;
  L.queue.push(...P.pool.splice(0,2));
  if(L.done+2>L.total)L.total=L.done+2;
  sfx.coin();toast(`${ic('check',20)} ${esc(U[P.passed[P.passed.length-1]].title)} geçildi!`);
  return false}
function placeLabel(){const P=L&&L.pl;if(!P)return '';const ui=P.units[Math.min(P.k,P.units.length-1)];return `SEVİYE SINAVI · ${unitNo(ui)}. ÜNİTE: ${esc(U[ui].title).toLocaleUpperCase('tr')}`}
/* finish() çağırır: geçilen ünitelerin derslerini tamamlanmış sayar, sonuç yazısını döner */
function placeFinish(){
  const P=L.pl,n=P.passed.length;
  P.passed.forEach(ui=>U[ui].lessons.forEach(x=>{if(!S.done[x.id])S.done[x.id]=1}));
  const nextUi=P.units[Math.min(P.k,P.units.length-1)],all=n>=P.units.length;
  if(!n)return{title:'Baştan başlayalım!',sub:`İlk üniteden başlıyorsun: ${esc(U[nextUi].title)}. Bildiğin yerleri hızlıca geçersin.`,xp:10,gems:0,mood:'happy'};
  if(all)return{title:'Hepsini biliyorsun!',sub:`${n} ünitenin hepsini geçtin. Kupa sınavları yolda seni bekliyor.`,xp:20,gems:20,mood:'cheer'};
  return{title:`${n} ünite atladın!`,sub:`Buradan başlıyorsun: ${unitNo(nextUi)}. Ünite, ${esc(U[nextUi].title)}. Atladığın ünitelerin kupa sınavları yolda seni bekliyor.`,xp:15,gems:10,mood:'cheer'}}
