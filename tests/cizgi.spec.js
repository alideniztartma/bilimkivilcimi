/* Çizgi roman görünüşü: yalnız ders ekranını giydirir; ilerleme, ses ayarı ve öteki üniteler etkilenmez. */
const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');
const baslat=(page,id)=>page.evaluate(id=>startMode('lesson',{lesson:ALL_LESSONS.find(l=>l.id===id)}),id);

test('açılış iki karelik hikâyedir, çocuk Başla deyince ders başlar',async({page})=>{
 const h=await hazirla(page,{sound:true});await ac(page);
 for(const id of ['mi1','mi2','mi3','mi4','mig']){await baslat(page,id);
  await expect(page.locator('.cz-acilis .cz-kare')).toHaveCount(2);await expect(page.locator('#lbtn')).toHaveText('Başla');
  expect(await page.evaluate(()=>[...document.querySelectorAll('.cz-balon')].every(b=>b.textContent.trim().split(/\s+/).length<=4))).toBe(true);
  await page.locator('#lbtn').click();expect(await page.evaluate(()=>L.state)).toBe('q');await expect(page.locator('.cr .ia-stage,.cr .ia-kartlar').first()).toBeVisible();await page.evaluate(()=>closeLesson())}
 expect(await page.evaluate(()=>document.querySelector('#lesson').classList.contains('cr'))).toBe(false);hataYok(h)});

test('sahnenin sesi kareye yazı düşürür; ses efektleri kapalıysa ses motoru hiç kurulmaz',async({page})=>{
 const h=await hazirla(page,{sound:false});await ac(page);await baslat(page,'mi1');await page.locator('#lbtn').click();
 await page.locator('#lesson [data-k="top"]').press('Enter');await expect(page.locator('.cz-soz').first()).toBeAttached();
 await page.waitForFunction(()=>L.state==='fb');expect(await page.evaluate(()=>AC)).toBe(null);
 await page.evaluate(()=>{closeLesson();S.sound=true;CIZGI.SES.gum()});expect(await page.evaluate(()=>!!AC)).toBe(true);hataYok(h)});

test('her efekt duyulur bir ses üretir',async({page})=>{
 const h=await hazirla(page,{sound:true});await ac(page);
 const tepe=await page.evaluate(async()=>{const o={};for(const k of Object.keys(CIZGI.SES)){SE.last={};AC=new OfflineAudioContext(2,96000,48000);SE.out=null;SE.noise=null;CIZGI.SES[k]();const d=(await AC.startRendering()).getChannelData(0);o[k]=d.reduce((m,v)=>Math.max(m,Math.abs(v)),0)}AC=null;SE.out=null;SE.noise=null;return o});
 for(const [k,v] of Object.entries(tepe)){expect(v,k).toBeGreaterThan(.02);expect(v,k).toBeLessThan(.9)}hataYok(h)});

test('ders bitince ilerleme eskisi gibi yazılır; öteki üniteler eski görünüşünde kalır',async({page})=>{
 const h=await hazirla(page,{sound:false,done:{mi1:2}});await ac(page);await baslat(page,'mi1');await page.evaluate(()=>{L.queue=L.queue.slice(-1);showEx();advance(true)});
 await page.waitForFunction(()=>L.state==='end');expect(await page.evaluate(()=>S.done.mi1)).toBe(3);
 await page.evaluate(()=>closeLesson());await baslat(page,'mk01');expect(await page.evaluate(()=>CIZGI.acik||document.querySelector('#lesson').classList.contains('cr'))).toBe(false);hataYok(h)});
