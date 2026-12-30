/* Çizgi roman görünüşü: yalnız ders ekranını giydirir; ilerleme, ses ayarı ve öteki üniteler etkilenmez. */
const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok,eskiTurler}=require('./yardimci');
const baslat=(page,id)=>page.evaluate(id=>startMode('lesson',{lesson:ALL_LESSONS.find(l=>l.id===id)}),id);

test('açılış iki karelik hikâyedir, çocuk Başla deyince ders başlar',async({page})=>{
 const h=await hazirla(page,{sound:true});await ac(page);
 for(const id of ['mi2','mi3','mi4','mig']){await baslat(page,id);
  await expect(page.locator('.cz-acilis .cz-kare')).toHaveCount(2);await expect(page.locator('#lbtn')).toHaveText('Başla');
  /* Hikâye bitmeden Başla kapalı; düğme, kare ve Enter dersi başlatmaz */
  await expect(page.locator('#lbtn')).toBeDisabled();await page.locator('.cz-kare').first().click();await page.keyboard.press('Enter');expect(await page.evaluate(()=>L.state)).toBe('moment');await expect(page.locator('#lbtn')).toBeEnabled({timeout:4000});
  expect(await page.evaluate(()=>[...document.querySelectorAll('.cz-balon')].every(b=>b.textContent.trim().split(/\s+/).length<=4))).toBe(true);
  await page.locator('#lbtn').click();expect(await page.evaluate(()=>L.state)).toBe('q');await expect(page.locator('.cr .ia-stage,.cr .ia-kartlar').first()).toBeVisible();await page.evaluate(()=>closeLesson())}
 expect(await page.evaluate(()=>document.querySelector('#lesson').classList.contains('cr'))).toBe(false);hataYok(h)});

test('sahnenin sesi kareye yazı düşürür; ses efektleri kapalıysa ses motoru hiç kurulmaz',async({page})=>{
 const h=await hazirla(page,{sound:false});await ac(page);await baslat(page,'mi2');await page.locator('#lbtn').click();
 for(const k of ['a','b']){await page.waitForFunction(k=>{const x=IA_ST.get(L.cur.ex._k||L.cur.ex);return !(x&&x.st.mesgul)},k);await page.locator('#lesson [data-k="'+k+'"]').first().press('Enter')}await expect(page.locator('.cz-soz').first()).toBeAttached();
 await page.waitForFunction(()=>L.state==='fb');expect(await page.evaluate(()=>AC)).toBe(null);
 await page.evaluate(()=>{closeLesson();S.sound=true;CIZGI.SES.gum()});expect(await page.evaluate(()=>!!AC)).toBe(true);hataYok(h)});

test('her efekt duyulur bir ses üretir',async({page})=>{
 const h=await hazirla(page,{sound:true});await ac(page);
 const tepe=await page.evaluate(async()=>{const o={};for(const k of Object.keys(CIZGI.SES)){SE.last={};AC=new OfflineAudioContext(2,96000,48000);SE.out=null;SE.noise=null;CIZGI.SES[k]();const d=(await AC.startRendering()).getChannelData(0);o[k]=d.reduce((m,v)=>Math.max(m,Math.abs(v)),0)}AC=null;SE.out=null;SE.noise=null;return o});
 for(const [k,v] of Object.entries(tepe)){expect(v,k).toBeGreaterThan(.02);expect(v,k).toBeLessThan(.9)}hataYok(h)});

test('ders bitince ilerleme eskisi gibi yazılır; elle eklenen eski düzendeki ders eski görünüşünde kalır',async({page})=>{
 const h=await hazirla(page,{sound:false,done:{mi2:2}});await ac(page);await baslat(page,'mi2');await page.evaluate(()=>{L.queue=L.queue.slice(-1);showEx();advance(true)});
 await page.waitForFunction(()=>L.state==='end');expect(await page.evaluate(()=>S.done.mi2)).toBe(3);
 await page.evaluate(()=>closeLesson());await page.evaluate(e=>startMode('preview',{lesson:{id:'x',title:'x',ex:[e]}}),eskiTurler('tamir')[0].e);expect(await page.evaluate(()=>CIZGI.acik||document.querySelector('#lesson').classList.contains('cr'))).toBe(false);hataYok(h)});

test('doğru paneli sonuç görüldükten hemen sonra, sahne canlandırması bitmeden gelir',async({page})=>{
 const h=await hazirla(page,{sound:false});await ac(page);
 const sure=await page.evaluate(async()=>{const o={};const bek=f=>new Promise(r=>{const t0=performance.now(),k=()=>f()||performance.now()-t0>6000?r(performance.now()-t0):setTimeout(k,5);k()});
  for(const [id,i,k] of [['mig',5,'top'],['mi3',0,'t1'],['mi3',1,null],['mk02',3,null]]){if(L)closeLesson();const l=ALL_LESSONS.find(l=>l.id===id);startMode('preview',{lesson:{...l,is:null,ex:[{...l.ex[i],boss:false}]}});await new Promise(r=>setTimeout(r,250));
   if(k)document.querySelector(`#lesson .ia-c [data-k="${k}"]`).dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));else{document.querySelector(`#lbody [data-i="${l.ex[i].a}"]`).click();document.querySelector('#lbtn').click()}
   o[id+i]=await bek(()=>L.state==='fb'&&document.querySelector('#lfoot').classList.contains('ok')&&!document.querySelector('#lbtn').disabled)}return o});
 for(const [k,v] of Object.entries(sure)){expect(v,k).toBeGreaterThan(550);expect(v,k).toBeLessThan(1100)}hataYok(h)});
