const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');

test('ilk yanlış cevabı söylemeden ipucu verir; ikinci yanlışta açıklar, ilerlemeyi yalnız doğru yanıt ilerletir',async({page})=>{
  const errors=await hazirla(page,{anlik:true,sound:false,share:false});await ac(page);
  await page.evaluate(()=>startMode('lesson',{lesson:{id:'coach-test',title:'İpucu',field:'yazilim',ex:[{id:'coach-1',t:'mc',q:'Sayılardan en büyüğünü seç.',opts:['Gizli doğru','Yanlış A','Yanlış B'],a:0,tip:'Gizli doğru en büyüktür.'}]}}));
  const hearts=await page.evaluate(()=>S.hearts);
  await page.locator('.opt[data-i="1"]').tap();
  await expect(page.locator('#lfoot')).toHaveClass('lfoot bad');
  await expect(page.locator('#fb')).toContainText('Bir ipucu!');
  await expect(page.locator('#fb')).not.toContainText('Gizli doğru');
  await expect(page.locator('.opt.ok')).toHaveCount(0);
  await expect(page.locator('.opt.bad')).toHaveCount(1);
  expect(await page.evaluate(()=>({done:L.done,hearts:S.hearts}))).toEqual({done:0,hearts:hearts-1});
  await page.locator('#lbtn').tap();
  await expect(page.locator('.flowh')).toBeVisible();
  await expect(page.locator('.flowh')).not.toContainText('Gizli doğru');
  await page.locator('.opt:not(:disabled)[data-i="1"],.opt:not(:disabled)[data-i="2"]').first().tap();
  await expect(page.locator('#fb')).toContainText('Gizli doğru');
  expect(await page.evaluate(()=>({done:L.done,hearts:S.hearts}))).toEqual({done:0,hearts:hearts-1});
  await page.locator('#lbtn').tap();
  await page.locator('.opt[data-i="0"]').tap();
  await expect(page.locator('#lfoot')).toHaveClass('lfoot ok');
  await page.locator('#lbtn').tap();
  await page.waitForFunction(()=>L.state==='end');
  expect(await page.evaluate(()=>L.done)).toBe(1);hataYok(errors);
});

test('İlk Adım resim seçimi doğru kartı ilk yanlışta işaretlemez',async({page})=>{
  const errors=await hazirla(page,{anlik:true,sound:false,share:false});await ac(page);
  await page.evaluate(()=>{const e=ALL_LESSONS.find(l=>l.id==='yi1').ex.find(e=>e.t==='sec');startMode('preview',{lesson:{title:'Resim',ilk:true,ex:[e]}})});
  const a=await page.evaluate(()=>L.cur.ex.a);await page.locator('.ia-kart:not([data-i="'+a+'"])').first().tap();
  await expect(page.locator('#fb')).toContainText('Bir ipucu!');
  await expect(page.locator('.ia-kart.ok')).toHaveCount(0);await expect(page.locator('.ia-kart.bad')).toHaveCount(1);
  hataYok(errors);
});

test('robotun blokları yeniden denemede korunur; doğru harita değişmeden düzenlenir ve bitirilir',async({page})=>{
  const errors=await hazirla(page,{sound:false,share:false});await ac(page);
  await page.evaluate(()=>startMode('preview',{lesson:{title:'Robot',ex:[{id:'robot-draft',t:'robot',q:'Yıldızı topla',map:['.....','.....','..R*.','.....','.....'],dir:0,max:4}]}}));
  await page.locator('[data-add="f"]').tap();await page.locator('#lbtn').tap();
  await expect(page.locator('#fb')).toContainText('Bir ipucu!');
  await expect(page.locator('#lbtn')).toHaveText('Düzenle ve dene');
  await expect(page.locator('#robotLater')).toBeVisible();
  await page.locator('#lbtn').tap();
  await expect(page.locator('[data-del="0"]')).toHaveCount(1);
  expect(await page.evaluate(()=>L.done)).toBe(0);
  await page.locator('[data-del="0"]').tap();await page.locator('[data-add="r"]').tap();await page.locator('[data-add="f"]').tap();await page.locator('#lbtn').tap();
  await expect(page.locator('#lfoot')).toHaveClass('lfoot ok');
  hataYok(errors);
});

test('serbest pratik soru türlerini karıştırır, kimlikleri çoğaltmaz',async({page})=>{
  const errors=await hazirla(page,{sound:false,share:false});await ac(page);
  const order=await page.evaluate(()=>variedPractice([{id:1,t:'mc'},{id:2,t:'mc'},{id:3,t:'mc'},{id:4,t:'robot'},{id:5,t:'order'}],5).map(e=>e.id));
  expect(order).toEqual([1,4,2,5,3]);hataYok(errors);
});

test('devre hatasında cevabı açıklamaz, kalan doğru parçayı yeni denemede tutar',async({page})=>{
 const errors=await hazirla(page,{anlik:true,sound:false,share:false});await ac(page);
 await page.evaluate(()=>startMode('lesson',{lesson:{id:'coach-circuit',title:'Devre',field:'elektronik',ex:[{t:'circuit',q:'Motoru döndür.',slots:['pil','motor'],parts:['pil','motor','plastik']}]}}));
 const hearts=await page.evaluate(()=>S.hearts);
 await page.locator('.ctray [data-p="1"]').tap();await page.locator('.ctray [data-p="2"]').tap();
 await expect(page.locator('#fb')).toContainText('Bir ipucu!');
 await expect(page.locator('#fb')).not.toContainText('Pil, Motor');
 await expect(page.locator('.cslot.ok')).toHaveCount(1);
 await expect(page.locator('.cslot.bad')).toHaveCount(1);
 await page.locator('#lbtn').tap();
 await expect(page.locator('.cslot.full')).toHaveCount(1);
 await expect(page.locator('.cslot.full')).toHaveAttribute('aria-label',/Motor/);
 await page.locator('.ctray [data-p="0"]').tap();
 await expect(page.locator('.cfig')).toHaveClass(/\blit\b/);
 await expect(page.locator('#lfoot')).toHaveClass('lfoot ok');
 expect(await page.evaluate(()=>S.hearts)).toBe(hearts-1);hataYok(errors);
});
