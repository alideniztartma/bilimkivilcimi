
/* Robot geri bildirimi: tahminle değil, çizilen son adımla eşleşir. */
const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');
const puzzle={t:'oyna',sahne:'yuru',mod:'yaz',q:'Robotu yıldıza götür.',harita:['R.*'],en:4};
const tap=async(page,k)=>{const n=page.locator('#lesson .ia-c [data-k="'+k+'"]').first();await n.focus();await page.keyboard.press('Enter')};
test('hareketin sonu: gerçek robot karesi ve panel aynı anda (normal/hareket azaltılmış)',async({page})=>{
 const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page);
 for(const rm of ['no-preference','reduce']){
  await page.emulateMedia({reducedMotion:rm});
  await page.evaluate(e=>{if(L)closeLesson();startMode('preview',{lesson:{id:'x',title:'Robot',ex:[e]}})},puzzle);
  for(let i=0;i<3;i++)await tap(page,'sag');
  const observation=await page.evaluate(()=>{
   const ex=L.cur.ex,st=IA_ST.get(ex._k||ex).st,D=OYN.yuru,old=L,start=performance.now();
   return new Promise(resolve=>{let settledAt=null,early=false,steps=0,frame=()=>{if(L!==old)return resolve({cancel:true});const done=D.bitti(st,ex);
    if(done&&settledAt===null)settledAt=performance.now();if(L.state==='fb'){early=early||!done;resolve({early,delta:settledAt===null?-1:performance.now()-settledAt,x:st.px,y:st.py,steps,ok:L.lastOk,elapsed:performance.now()-start});return}
    if(st.mesgul)steps++;if(performance.now()-start>8000)return resolve({timeout:true});requestAnimationFrame(frame)};
   document.querySelector('#lesson .ia-c [data-k="git"]').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));requestAnimationFrame(frame)});
  });
  expect(observation.early).toBe(false);expect(observation.ok).toBe(true);expect(observation.x).toBe(2);expect(observation.y).toBe(0);
  expect(observation.steps).toBeGreaterThan(0);expect(observation.delta).toBeGreaterThanOrEqual(0);expect(observation.delta).toBeLessThan(120);
 }
 hataYok(errors);
});
test('hedefte dur, bütün yıldızları topla; fazla kart dersi ve tahminde tam programı çalıştır',async({page})=>{
 const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page);
 const cases=await page.evaluate(()=>{
  const y=(e,p)=>YUR.calis(e,p),a=y({mod:'yaz',harita:['R.*']},['sag','sag','sag']),b=y({mod:'yaz',harita:['R**.#']},['sag','sag','sag','sag']),c=y({mod:'yaz',harita:['R#*']},['sag','sag']),d=y({harita:['R.*.']},['sag','sag','sag']),e=y({mod:'yaz',tamBitir:1,harita:['R.*.']},['sag','sag','sag']),i=OYN.iso.calis({harita:['R.*'],yon:1},['f','f','f'],1);
  return[a,b,c,d,e,i].map(r=>[r.son,r.iz.length]);
 });
 expect(cases).toEqual([['oldu',2],['oldu',2],['carpti',1],['gecti',3],['gecti',3],['yildiz',2]]);
 hataYok(errors);
});
test('robot tahmini paneli de gerçekten durduğunda açılır; ders kapanırsa eski sonuç gelmez',async({page})=>{
 const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page);await page.emulateMedia({reducedMotion:'no-preference'});
 await page.evaluate(()=>startMode('preview',{lesson:{id:'x',title:'Robot',ex:[{t:'sor',sahne:'yuru',q:'Yıldıza varır mı?',harita:['R..*'],prg:['sag','sag','sag'],opts:['Evet','Hayır'],a:0,oynat:['git'],sure:5000}]}}));
 await page.locator('#lesson [data-i="0"]').click();
 const obs=await page.evaluate(()=>new Promise(resolve=>{const t=performance.now(),bot=()=>document.querySelector('#lesson [data-a="bot"]');let last=null,changed=0;const f=()=>{const now=bot()?.getAttribute('transform');if(now&&last&&now!==last)changed++;last=now; if(L.state==='fb')return resolve({changed,last});if(performance.now()-t>8000)return resolve({timeout:true});requestAnimationFrame(f)};requestAnimationFrame(f)}));
 expect(obs.changed).toBeGreaterThan(8);
 // Same run can be closed safely; no delayed result lands in the next lesson.
 await page.evaluate(e=>{closeLesson();startMode('preview',{lesson:{id:'x',title:'Robot',ex:[e]}})},puzzle);
 await tap(page,'sag');await tap(page,'sag');await tap(page,'git');await page.evaluate(()=>{closeLesson();startMode('preview',{lesson:{id:'x',title:'Yeni',ex:[{t:'mc',q:'2 + 2?',opts:['4','5'],a:0}]}})});
 await page.waitForTimeout(900);expect(await page.evaluate(()=>({state:L.state,feedback:document.querySelector('#fb').textContent}))).toEqual({state:'q',feedback:''});hataYok(errors);
});
