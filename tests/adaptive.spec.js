const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');
const lesson=(questions,field='yazilim',ilk=false)=>({id:'adapt-test',title:'Deneme',field,ilk,ex:questions});
const mc=i=>({id:'adapt-t'+i,t:'mc',q:'Bir sayı seç '+i,opts:['Bir','İki','Üç'],a:0,tip:'İlk sayı bir.'});
const check=async(page,index)=>{
 await page.locator('#lesson .opt[data-i="'+index+'"]').click();
 await page.locator('#lbtn').click();
 await page.waitForFunction(()=>L.state==='fb');
};
const next=async page=>{await page.locator('#lbtn').click();await page.waitForFunction(()=>L.state==='q'||L.state==='end')};

test('ilk denemeler yerel saklanır; yardım sonraki soruda ve tekrar denemede gelir',async({page})=>{
 const errs=await hazirla(page,{sound:false,share:false});await ac(page);
 await page.evaluate(x=>startMode('lesson',{lesson:x}),lesson([mc(0),mc(1),mc(2)]));
 await check(page,1);await next(page);await check(page,1);await next(page);
 await expect(page.locator('.flowh')).toBeVisible();let off=await page.locator('.opt:disabled kbd').innerText();
 await page.keyboard.press(off);await expect(page.locator('#lbtn')).toBeDisabled();
 await check(page,0);await next(page);
 await expect(page.locator('.flowh')).toBeVisible();
 expect(await page.evaluate(()=>S.adaptive['yazilim:normal'])).toEqual([0,0,.5]);
 await page.evaluate(()=>closeLesson());await page.reload();
 expect(await page.evaluate(()=>S.adaptive['yazilim:normal'])).toEqual([0,0,.5]);
 await page.evaluate(x=>{startMode('preview',{lesson:x})},lesson([mc(3)]));await check(page,0);
 expect(await page.evaluate(()=>S.adaptive['yazilim:normal'])).toEqual([0,0,.5]);
 hataYok(errs)
});

test('bağımsız başarıdan sonra ek alıştırma gönüllü, bilinen konudan ve kalpsiz',async({page})=>{
 const errs=await hazirla(page,{sound:false,share:false,adaptive:{'yazilim:normal':[1,1]},done:{u1l3:1}});await ac(page);
 await page.evaluate(x=>startMode('lesson',{lesson:x}),lesson([mc(0),mc(1),mc(2),mc(3)]));
 for(let n=0;n<2;n++){await check(page,0);await next(page)}
 await check(page,0);await expect(page.locator('#adaptTry')).toBeVisible();
 const hearts=await page.evaluate(()=>S.hearts);await page.locator('#adaptTry').click();
 await page.waitForFunction(()=>L.state==='q'&&L.queue[0]._adaptiveExtra);
 expect(await page.evaluate(()=>({known:L.queue[0].id.startsWith('u1l3-'),core:L.queue.some(e=>e.id==='adapt-t3'),total:L.total}))).toEqual({known:true,core:true,total:5});
 // Grading behavior: an optional difficult question never steals a heart or counts as a mistake.
 await page.evaluate(async()=>{L.cur.check=()=>({ok:false,ans:'Örnek'});document.querySelector('#lbtn').disabled=false;await mainBtn()});
 expect(await page.evaluate(()=>({ok:L.lastOk,hearts:S.hearts,misses:L.misses}))).toEqual({ok:true,hearts,misses:0});
 await next(page);expect(await page.evaluate(()=>L.queue[0].id)).toBe('adapt-t3');
 hataYok(errs)
});

test('güvenlik kartı bir yanlıştan sonra bile geçmez ve kalp harcamadan yeniden sorulur',async({page})=>{
 const errs=await hazirla(page,{sound:false,share:false,field:'elektronik'});await ac(page);
 await page.evaluate(()=>{const e=Object.assign({t:'evet',q:'Güvenli mi?',guvenlik:true,kart:[['kopuk','Kopuk kablo',false],['top','Top',true],['islak','Islak el',false]]});startMode('lesson',{lesson:{id:'adapt-safety-test',title:'Güvenlik',field:'elektronik',ilk:true,ex:[e]}})});
 async function answerAll(oneWrong){const n=await page.evaluate(()=>L.cur.ex.kart.length);for(let i=0;i<n;i++){
  const label=await page.locator('.ia-evc b').innerText(),v=await page.evaluate(({label,wrong})=>{const k=L.cur.ex.kart.find(x=>x[1]===label);return +(wrong?!k[2]:k[2])},{label,wrong:oneWrong&&i===0});
  await page.locator('.ia-evb [data-v="'+v+'"]').click();
  if(i===n-1)await page.waitForFunction(()=>L.state==='fb');
  else await page.waitForFunction(label=>document.querySelector('.ia-evc b').textContent!==label,label)
 }}
 await answerAll(true);expect(await page.evaluate(()=>({ok:L.lastOk,hearts:S.hearts,done:L.done}))).toEqual({ok:false,hearts:5,done:0});
 await next(page);expect(await page.evaluate(()=>L.queue[0].guvenlik)).toBe(true);await answerAll(false);expect(await page.evaluate(()=>L.lastOk)).toBe(true);
 await page.evaluate(()=>closeLesson());const out=await page.evaluate(()=>{const ui=U.findIndex(u=>u.id==='ei0');startMode('exam',{ui,skip:true});const skip=!!L;startMode('place',{field:'elektronik'});return{skip,place:!!L}});
 expect(out).toEqual({skip:false,place:false});hataYok(errs)
});

test('İlk Adım resimli seçimi ve sıralama sonucu bir saniyeden kısa sürede görüntülenir',async({page})=>{
 const errs=await hazirla(page,{sound:false,share:false,anlik:true});await ac(page);
 await page.evaluate(()=>{const e=ALL_LESSONS.flatMap(l=>l.ex).find(e=>e.t==='sec');startMode('preview',{lesson:{title:'Hız',ilk:true,ex:[e]}})});
 const arm=()=>page.evaluate(()=>{window.__clickedAt=null;window.__feedbackAt=null;document.querySelector('#lbody').addEventListener('click',()=>{window.__clickedAt=performance.now()},{capture:true,once:true});const observer=new MutationObserver(()=>{if(window.__clickedAt!==null&&document.querySelector('#lfoot').classList.contains('ok')){window.__feedbackAt=performance.now();observer.disconnect()}});observer.observe(document.querySelector('#lfoot'),{attributes:true,attributeFilter:['class']})});
 await arm();const a=await page.evaluate(()=>L.cur.ex.a);await page.locator('.ia-kart[data-i="'+a+'"]').click();await page.waitForFunction(()=>L.state==='fb',null,{timeout:2000});expect(await page.evaluate(()=>window.__feedbackAt===null?9999:window.__feedbackAt-window.__clickedAt)).toBeLessThan(900);
 await page.evaluate(()=>{closeLesson();const e={t:'sira',q:'Çiçek nasıl büyür?',kart:[['tohum','Tohum'],['filiz','Filiz'],['cicek','Çiçek']]};startMode('preview',{lesson:{title:'Hız',ilk:true,ex:[e]}})});
 const n=await page.evaluate(()=>L.cur.ex.kart.length);for(let i=0;i<n-1;i++)await page.locator('.ia-kart[data-i="'+i+'"]').click();
 await arm();await page.locator('.ia-kart[data-i="'+(n-1)+'"]').click();await page.waitForFunction(()=>L.state==='fb',null,{timeout:2000});expect(await page.evaluate(()=>window.__feedbackAt===null?9999:window.__feedbackAt-window.__clickedAt)).toBeLessThan(900);
 hataYok(errs)
});

test('doğru ve yanlış paneli PANEL_SURE ölçüsünde gelir, yumuşakça açılır', async({page})=>{
 const errors=await hazirla(page,{sound:false,share:false,anlik:true});await page.emulateMedia({reducedMotion:'no-preference'});await ac(page);
 for(const correct of [true,false]){
  await page.evaluate(()=>{if(L)closeLesson();startMode('preview',{lesson:{title:'Hız',ex:[{t:'mc',q:'Hangisi doğru?',opts:['A','B','C'],a:0}]}})});
  await page.evaluate(()=>{
   window.__resultFrame=null;let started;
   document.querySelector('#lbody').addEventListener('click',()=>{started=performance.now()},{capture:true,once:true});
   const foot=document.querySelector('#lfoot'),obs=new MutationObserver(()=>{
    if(started===undefined||!foot.matches('.ok,.bad'))return;
    const geldi=performance.now()-started;obs.disconnect();setTimeout(()=>{
     const h=foot.querySelector('h3'),c=h.parentElement,r=h.getBoundingClientRect(),s=getComputedStyle(c),f=getComputedStyle(foot);
     window.__resultFrame={elapsed:geldi,opacity:s.opacity,translate:f.translate,visible:r.top>=0&&r.bottom<=innerHeight+1,animation:f.animationName};
    },450);
   });obs.observe(foot,{attributes:true,attributeFilter:['class']});
  });
  await page.locator('.opt[data-i="'+(correct?0:1)+'"]').tap();
  await expect(page.locator('#lfoot')).toHaveClass(correct?'lfoot ok':'lfoot bad');
  await expect.poll(()=>page.evaluate(()=>window.__resultFrame)).not.toBeNull();
  const result=await page.evaluate(()=>window.__resultFrame);
  expect(result).toMatchObject({opacity:'1',translate:'0px',visible:true,animation:'panelGel'});
  expect(result.elapsed).toBeGreaterThan(200);expect(result.elapsed).toBeLessThan(900);
 }
 hataYok(errors);
});
