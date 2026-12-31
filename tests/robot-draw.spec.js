const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');

const tap=(p,t)=>p.locator('#tpal [data-tadd="'+t+'"]').tap();
async function fill(p,ops){for(const t of ops)await tap(p,t)}
const shapes=[
 ['kare','Kare',100,90,['f','r','f','r','f','r','f']],
 ['ucgen','Üçgen',120,120,['f','r','f','r','f']],
 ['altigen','Altıgen',60,60,['f','r','f','r','f','r','f','r','f','r','f']],
 ['merdiven','Merdiven',30,90,Array.from({length:4},()=>['f','r','f','l']).flat()],
 ['yildiz','Yıldız',150,144,['f','r','f','r','f','r','f','r','f']]
];

test('Robotla çiz: beş şekil yeni kısa komutlarla tamamlanır, ödül tekrar verilmez',async({page})=>{
 const errors=await hazirla(page,{name:'Test',sound:false,share:false});await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:'reduce'});await ac(page,'cizim');
 await expect(page.locator('#tmore')).not.toHaveAttribute('open','');
 await expect(page.locator('#trun')).toBeDisabled();
 for(let i=0;i<shapes.length;i++){
   const [id,label,step,angle,ops]=shapes[i];
   await expect(page.locator('#drawChallenge')).toHaveValue(String(i));
   await expect(page.locator('#tpal [data-tadd=f]')).toContainText(step+' birim');
   await expect(page.locator('#tpal [data-tadd=r]')).toContainText(angle+'°');
   await fill(page,ops);
   await expect(page.locator('#tprog .rd-chip')).toHaveCount(ops.length);
   await page.locator('#trun').tap();
   await expect(page.locator('#tres')).toHaveText(label+' tamam!');
   expect(await page.evaluate(id=>S.draw[id],id)).toBe(1);
   await expect(page.locator('#tnext')).toBeVisible();
   const before=await page.evaluate(()=>S.xp);
   await page.locator('#trun').tap();
   await expect(page.locator('#tres')).toHaveText(label+' tamam!');
   expect(await page.evaluate(()=>S.xp)).toBe(before);
   await page.locator('#tnext').tap();
 }
 await expect(page.locator('#drawChallenge')).toHaveValue('5');
 await expect(page.locator('#tmore')).toHaveAttribute('open','');
 await tap(page,'f');await page.locator('#trun').tap();
 await expect(page.locator('#tres')).toHaveText('Çizimin hazır!');
 await page.locator('#galAdd').tap();
 await expect(page.locator('#tres')).toHaveText('Galeriye kaydedildi!');await expect(page.locator('#rdReward')).toBeHidden();
 await page.locator('.gal summary').tap();await expect(page.locator('#galGrid .gal-i')).toHaveCount(1);
 await page.reload();await expect(page.locator('.rd-done')).toHaveText('6/6');await page.locator('.gal summary').tap();await expect(page.locator('#galGrid .gal-i')).toHaveCount(1);
 hataYok(errors)
});

test('320 px: ipucu, yanlış çizim, geri al, tekrar ve ayarlama gerçek dokunmaya dayanır',async({page},info)=>{
 const errors=await hazirla(page,{sound:false,share:false});
 await page.setViewportSize({width:320,height:640});await page.emulateMedia({reducedMotion:'reduce'});await ac(page,'cizim');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
 expect(await page.evaluate(()=>$('#main').scrollWidth)).toBeLessThanOrEqual(320);
 const initial=await page.evaluate(()=>({run:$('#trun').getBoundingClientRect().bottom,nav:$('#tabNav').getBoundingClientRect().top}));
 expect(initial.run).toBeLessThanOrEqual(initial.nav);
 await page.screenshot({path:info.outputPath('robotla-ciz-320.png')});
 await page.locator('#drawHint').tap();await expect(page.locator('#rdHint')).toContainText('90°');
 await page.locator('#drawHint').tap();await expect(page.locator('#rdHint')).toBeHidden();
 await tap(page,'f');await page.locator('#trun').tap();await expect(page.locator('#tres')).toHaveAttribute('data-tone','bad');
 expect(await page.evaluate(()=>!!S.draw.kare)).toBe(false);
 await page.locator('#tundo').tap();await expect(page.locator('#tprog .rd-chip')).toHaveCount(0);
 await expect(page.locator('#tres')).toBeEmpty();await expect(page.locator('#trun')).toBeDisabled();
 await page.locator('#tmore summary').tap();await page.locator('[data-tadd=rep]').tap();
 await tap(page,'f');await tap(page,'r');
 await expect(page.locator('#tedit .tloop .tbody .tb')).toHaveCount(2);
 await page.locator('[data-tv="-1"][data-p="0.0"]').tap();
 expect(await page.evaluate(()=>DR.prog[0].kids[0].n)).toBe(90);
 await page.locator('[data-tv="1"][data-p="0.0"]').tap();
 await page.locator('#trun').tap();await expect(page.locator('#tres')).toHaveText('Kare tamam!');
 await expect(page.locator('#tnext')).toBeVisible();
 expect(await page.evaluate(()=>$('#tnext').getBoundingClientRect().bottom<=$('#tabNav').getBoundingClientRect().top)).toBe(true);
 await expect(page.locator('#rdReward')).toContainText('+10 DP');await expect(page.locator('#rdReward')).toContainText('+10 taş');
 expect(await page.evaluate(()=>$('#toast').classList.contains('show'))).toBe(false);
 await page.locator('#tclear').tap();
 await expect(page.locator('#tprog .rd-chip')).toHaveCount(0);
 await expect(page.locator('#tnext')).toBeHidden();
 hataYok(errors)
});

test('robot çizimi bitene kadar sonuç yok; durdurma, sayfa geçişi ve başka görev eski sonucu vermez',async({page},info)=>{
 const errors=await hazirla(page,{sound:false,share:false});await page.setViewportSize({width:390,height:844});await ac(page,'cizim');
 expect(await page.evaluate(()=>$('#trun').getBoundingClientRect().bottom<=$('#tabNav').getBoundingClientRect().top)).toBe(true);
 await page.screenshot({path:info.outputPath('robotla-ciz-390.png')});
 await fill(page,shapes[0][4]);await page.locator('#trun').tap();
 await expect(page.locator('#tres')).toHaveAttribute('data-tone','info');await expect(page.locator('#tstop')).toBeVisible();
 await page.waitForTimeout(120);await expect(page.locator('#tres')).toHaveAttribute('data-tone','info');
 await page.locator('#tstop').tap();await expect(page.locator('#tres')).toBeEmpty();expect(await page.evaluate(()=>DR.running)).toBe(false);
 await page.waitForTimeout(400);expect(await page.evaluate(()=>!!S.draw.kare)).toBe(false);
 await page.locator('#trun').tap();
 await page.evaluate(()=>location.hash='#atolye');
 await expect(page.locator('#pgHub')).toBeVisible();
 await page.waitForTimeout(300);expect(await page.evaluate(()=>DR.running)).toBe(false);
 await page.locator('a[href="#cizim"]').tap();await expect(page.locator('#tprog .rd-chip')).toHaveCount(0);
 await fill(page,shapes[0][4]);await page.locator('#trun').tap();await page.locator('#drawChallenge').selectOption('1');
 await expect(page.locator('#tres')).toBeEmpty();expect(await page.evaluate(()=>!!S.draw.kare)).toBe(false);
 await fill(page,shapes[1][4]);await page.locator('#trun').tap();
 await expect(page.locator('#tres')).toHaveAttribute('data-tone','info');
 await expect(page.locator('#tres')).toHaveText('Üçgen tamam!',{timeout:10000});
 expect(await page.evaluate(()=>DR.segs.length)).toBe(3);expect(await page.evaluate(()=>DR.running)).toBe(false);
 await page.screenshot({path:info.outputPath('robotla-ciz-390-bitti.png')});hataYok(errors)
});

test('koyu temada beş hedef ve serbest çizim taşmaz; yatay ekran da çalışır',async({page},info)=>{
 const errors=await hazirla(page,{sound:false,share:false,theme:'dark'});await page.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});await ac(page,'cizim');
 for(const [width,height] of [[320,640],[390,844],[844,390]]){
  await page.setViewportSize({width,height});
  for(let i=0;i<6;i++){
   await page.locator('#drawChallenge').selectOption(String(i));
   const dims=await page.evaluate(()=>({doc:document.documentElement.scrollWidth,main:$('#main').scrollWidth,canvas:$('#tcv').getBoundingClientRect().width}));
   expect(dims.doc).toBeLessThanOrEqual(width);expect(dims.main).toBeLessThanOrEqual(width);expect(dims.canvas).toBeGreaterThan(100);
   if(i===4&&width===390)await page.screenshot({path:info.outputPath('robotla-ciz-gece.png')})
  }
 }
 hataYok(errors)
});

test('sola doğru çizilen ayna şekli görünür hedefle aynı olur ve kayıt korunur',async({page},info)=>{
 const errors=await hazirla(page,{sound:false,share:false});await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:'reduce'});await ac(page,'cizim');
 await fill(page,['f','l','f','l','f','l','f']);await page.locator('#trun').tap();
 await expect(page.locator('#tres')).toHaveText('Kare tamam!');
 expect(await page.evaluate(()=>sameDrawing(DR.previewTarget,DR.segs))).toBe(true);
 expect(await page.evaluate(()=>DR.view.cx<CHAL[0].sx)).toBe(true);
 await page.screenshot({path:info.outputPath('robotla-ciz-ayna.png')});
 await page.locator('#galAdd').tap();await expect(page.locator('#tres')).toHaveText('Galeriye kaydedildi!');await expect(page.locator('#rdReward')).toBeHidden();
 expect(await page.evaluate(()=>galLoad().length)).toBe(1);
 await page.locator('#tclear').tap();expect(await page.evaluate(()=>DR.previewTarget)).toBe(null);
 hataYok(errors)
});
