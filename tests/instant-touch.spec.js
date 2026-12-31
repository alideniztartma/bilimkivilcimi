/* Gerçek mobil dokunuş: yanıt rengi/panel ilk karede, fiziksel baskı parmak basılıyken. */
const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');
const lesson=e=>{if(L)closeLesson();startMode('preview',{lesson:{id:'test-instant',title:'Anlık',ex:[e]}})};
const frame=page=>page.evaluate(()=>{
 window._panelFrame=null;let clicked;
 const foot=document.querySelector('#lfoot');
 document.addEventListener('click',()=>{clicked=performance.now()},{once:true,capture:true});
 const observe=new MutationObserver(()=>{
  if(clicked==null||!foot.matches('.ok,.bad,.warn'))return;
  observe.disconnect();const mutation=performance.now();
  requestAnimationFrame(()=>{
   const h=foot.querySelector('h3'),r=h.getBoundingClientRect(),f=getComputedStyle(foot);
   window._panelFrame={mutation:mutation-clicked,elapsed:performance.now()-clicked,opacity:f.opacity,visible:r.top>=0&&r.bottom<=innerHeight+1,state:L.state,enabled:!document.querySelector('#lbtn').disabled};
  });
 });observe.observe(foot,{attributes:true,attributeFilter:['class']});
});
test('metin, resimli tahmin ve İlk Adım seçimi: doğru/yanlış ilk görünür karede',async({page})=>{
 const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page);
 const cases=[{e:{t:'mc',q:'2 + 2?',opts:['4','5'],a:0},selector:'.opt'},
 {e:{t:'sor',q:'Hangisi doğru?',opts:['Evet','Hayır'],a:0},selector:'.opt'},
 {e:{t:'sec',q:'Hangisi pil?',kart:[['pil','Pil'],['lamba','Lamba']],a:0},selector:'.ia-kart'}];
 for(const {e,selector} of cases)for(const i of [0,1]){
  await page.evaluate(lesson,e);await frame(page);await page.locator(selector+'[data-i="'+i+'"]').tap();
  await expect.poll(()=>page.evaluate(()=>window._panelFrame)).not.toBeNull();
  const result=await page.evaluate(()=>window._panelFrame);console.log(e.t,i,result);
  expect(result).toMatchObject({opacity:'1',state:'fb',enabled:true,visible:true});
  expect(result.mutation).toBeLessThan(90);expect(result.elapsed).toBeLessThan(140);
  expect(await page.evaluate(()=>L.lastOk)).toBe(i===0);
 }
 hataYok(errors);
});
test('parmak basılıyken düğme çöker, kaydırma/iptal seçim yapmaz',async({page})=>{
 const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page);
 await page.evaluate(lesson,{t:'mc',q:'2 + 2?',opts:['4','5'],a:0});
 await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(160);
 const session=await page.context().newCDPSession(page),b=page.locator('.opt[data-i="0"]');const bb=await b.boundingBox(),p={x:bb.x+bb.width/2,y:bb.y+bb.height/2};
 const press=async()=>session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[p]});
 await press();await page.waitForTimeout(60);
 expect(await b.evaluate(x=>x.classList.contains('bk-pressed'))).toBe(true);
 expect((await b.evaluate(x=>getComputedStyle(x).translate))).not.toBe('none');expect(await page.evaluate(()=>L.state)).toBe('q');
 await session.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
 expect(await b.evaluate(x=>x.classList.contains('bk-pressed'))).toBe(false);expect(await page.evaluate(()=>L.state)).toBe('q');
 await press();await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:p.x,y:p.y+80}]});
 expect(await b.evaluate(x=>x.classList.contains('bk-pressed'))).toBe(false);await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});expect(await page.evaluate(()=>L.state)).toBe('q');
 await b.tap();await expect(page.locator('#lfoot')).toHaveClass('lfoot ok');expect(await page.locator('.bk-pressed').count()).toBe(0);hataYok(errors);
});
test('ışık açılınca statik sonuç anında, aynı soruda ikinci cevap işlenmez',async({page})=>{
 const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page);
 await page.evaluate(lesson,{t:'oyna',sahne:'dugme',q:'Işığı yak.',hedef:'yak'});
 await frame(page);
 const target=page.locator('.ia-c [data-k="d"]');const b=await target.boundingBox();await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);
 await expect.poll(()=>page.evaluate(()=>window._panelFrame)).not.toBeNull();const f=await page.evaluate(()=>window._panelFrame);
 expect(f.elapsed).toBeLessThan(140);expect(await page.evaluate(()=>L.lastOk)).toBe(true);
 await page.evaluate(lesson,{t:'mc',q:'2+2?',opts:['4','5'],a:0});const x=await page.evaluate(()=>{
   const e=document.querySelector('.opt[data-i="0"]');e.click();e.click();document.querySelector('.opt[data-i="1"]').click();
   return {state:L.state,combo:L.combo,misses:L.misses,ok:L.lastOk,answered:L.ans.size};
 });expect(x).toEqual({state:'fb',combo:1,misses:0,ok:true,answered:1});
 await page.evaluate(lesson,{t:'mc',q:'2+2?',opts:['4','5'],a:0});await page.locator('.opt[data-i="0"]').focus();await page.keyboard.press('Enter');await expect(page.locator('#lfoot')).toHaveClass('lfoot ok');
 hataYok(errors);
});
test('Python çıktısı bitince sonuç aynı karede görünür; sonrasında fazladan bekleme yok',async({page})=>{
 const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page);
 await page.evaluate(lesson,{t:'oyna',sahne:'ekran',q:'Eksik parçayı seç.',mod:'yaz',prg:['print({0})'],dogru:['"Hop!"'],sec:['"Hop!"','"Selam"'],tip:'Hop yaz.'});
 const tap=async k=>{await page.locator('.ia-c [data-k="'+k+'"]').tap()};
 await tap('e0');
 const result=await page.evaluate(()=>new Promise(resolve=>{
   const ex=L.cur.ex,st=IA_ST.get(ex._k||ex).st,start=performance.now();let ran=false,doneAt=null;
   const f=()=>{if(st.mesgul)ran=true;if(st.ok&&!st.mesgul&&doneAt===null)doneAt=performance.now();
    if(L.state==='fb')return resolve({ran,ok:L.lastOk,output:st.out,delta:doneAt===null?9999:performance.now()-doneAt});
    if(performance.now()-start>10000)return resolve({timeout:true});requestAnimationFrame(f)};
   document.querySelector('.ia-c [data-k="git"]').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));requestAnimationFrame(f)
 }));
 expect(result).toMatchObject({ran:true,ok:true,output:['Hop!']});expect(result.delta).toBeLessThan(100);hataYok(errors);
});
