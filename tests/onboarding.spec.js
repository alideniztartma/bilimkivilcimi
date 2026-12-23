/* Üç kısa durağın gerçek dokunma akışı, küçük ekranlar ve yerel durum. */
const { test, expect } = require('@playwright/test');
const { hazirla, ac, hataYok } = require('./yardimci');
const next = page => page.locator('#onb [data-onext]');
const title = page => page.locator('#onb #oqTitle');
async function greet(page) {
  await expect(title(page)).toHaveText('Merhaba!');
  await expect(next(page)).toBeEnabled();
  await expect(page.locator('#onb input,#onb [data-of]')).toHaveCount(0);
  await next(page).click();
}
async function at(page,n) {
  await expect(page.locator('#onb [role=progressbar]')).toHaveAttribute('aria-valuenow',String(n));
  await expect(title(page)).toBeVisible();
  await expect(page.locator('#onb .tch')).toHaveCount(0); // metin anında görünür
  const ok = await page.evaluate(() => {
    const el=document.querySelector('#onb'), body=el.querySelector('.obody'), foot=el.querySelector('.ofoot');
    return el.scrollWidth<=innerWidth+1&&body.scrollWidth<=body.clientWidth+1&&foot.getBoundingClientRect().bottom<=innerHeight+1;
  });
  expect(ok).toBe(true);
}
test('3 adım: küçük telefon, geri, takma ad ve ilk ders',async ({page})=>{
  const hatalar=await hazirla(page,null);await page.setViewportSize({width:320,height:640});await ac(page);
  await greet(page);await at(page,1);await expect(title(page)).toHaveText('Neyi keşfedelim?');
  await expect(page.locator('#onb [data-of]')).toHaveCount(3);await expect(next(page)).toBeDisabled();
  await page.locator('#onb [data-of=mekanik]').click();await expect(next(page)).toBeEnabled();await next(page).click();
  await at(page,2);await expect(title(page)).toHaveText('Sana ne diyeyim?');
  expect(await page.evaluate(()=>document.activeElement.id)).not.toBe('oname');
  await page.locator('#oname').fill('Bilim Kaşifi');
  const voice=page.locator('#onb [data-ot]');if(await voice.count()) { await expect(voice).toHaveAttribute('aria-checked','false'); }
  await page.locator('#onb [data-oback]').click();await at(page,1);await expect(page.locator('#onb [data-of=mekanik]')).toHaveAttribute('aria-pressed','true');
  await page.locator('#onb [data-oback]').click();await expect(title(page)).toHaveText('Merhaba!');await page.waitForTimeout(190);await greet(page);await at(page,1);await expect(page.locator('#onb [data-of=mekanik]')).toHaveAttribute('aria-pressed','true');
  await page.waitForTimeout(190);await next(page).click();await at(page,2);await expect(page.locator('#oname')).toHaveValue('Bilim Kaşifi');
  await page.waitForTimeout(190);await next(page).click();await at(page,3);await expect(title(page)).toHaveText('İlk görev hazır!');
  await expect(page.locator('#onb .oq-ready')).toContainText('Mekanik');
  expect(await page.evaluate(()=>S.onb)).toBe(false);
  await page.waitForTimeout(190);await next(page).click();
  await expect(page.locator('#onb')).toHaveCount(0);await expect(page.locator('#lesson')).toBeVisible();
  expect(await page.evaluate(()=>({field:S.field,name:S.name,onb:S.onb,goal:S.goal,remH:S.remH,mode:L.mode,lesson:L.lesson.field}))).toEqual({field:'mekanik',name:'Bilim Kaşifi',onb:true,goal:20,remH:-1,mode:'lesson',lesson:'mekanik'});
  hataYok(hatalar);
});
test('isim yazmadan başlayabilir, alan ve seçim diğer ekranlarda da sığar',async ({page})=>{
  const hatalar=await hazirla(page,null);await ac(page);
  for(const size of [{width:320,height:640},{width:390,height:844},{width:844,height:390}]){await page.setViewportSize(size);await expect(title(page)).toHaveText('Merhaba!');await expect(next(page)).toBeInViewport();}
  await greet(page);
  for(const size of [{width:390,height:844},{width:430,height:932},{width:844,height:390},{width:1280,height:800}]) { await page.setViewportSize(size);await at(page,1); }
  await page.locator('#onb [data-of=elektronik]').click();await next(page).click();
  for(const size of [{width:320,height:640},{width:390,height:844},{width:844,height:390}]){await page.setViewportSize(size);await at(page,2);}
  await page.waitForTimeout(190);await next(page).click();await at(page,3);
  await expect(page.locator('#onb [data-os=place]')).toHaveCount(0);await expect(page.locator('#onb .oq-footnote')).toContainText('güvenlik');
  await page.waitForTimeout(190);await next(page).click();
  await expect(page.locator('#onb')).toHaveCount(0);await expect(page.locator('#lesson')).toBeVisible();
  expect(await page.evaluate(()=>({field:S.field,name:S.name,onb:S.onb,mode:L.mode}))).toEqual({field:'elektronik',name:'',onb:true,mode:'lesson'});
  hataYok(hatalar);
});
test('APK ilk açılışta bildirim izni istemez, ilk ders sonrasına bırakır',async ({page})=>{
  await page.addInitScript(()=>{window.__asks=0;window.__sync=[];
    window.Capacitor={isNativePlatform:()=>true,Plugins:{SplashScreen:{hide:()=>Promise.resolve()},Anka:{
      sync:o=>{window.__sync.push(o);return Promise.resolve({})},
      askNotif:()=>{window.__asks++;return Promise.resolve({granted:true})},
      pinWidget:()=>Promise.resolve({ok:true})
    }}};
  });
  const hatalar=await hazirla(page,null);await ac(page);await expect(page.locator('#boot')).toHaveCount(0,{timeout:10000});
  await greet(page);await at(page,1);await page.locator('#onb [data-of=yazilim]').click();await next(page).click();await at(page,2);
  await page.waitForTimeout(190);await next(page).click();await at(page,3);await page.waitForTimeout(190);await next(page).click();
  await expect(page.locator('#lesson')).toBeVisible();await page.waitForTimeout(900);
  expect(await page.evaluate(()=>({asks:__asks,remH:S.remH,syncOn:__sync.some(x=>x.on)}))).toEqual({asks:0,remH:-1,syncOn:false});
  await page.evaluate(()=>{closeLesson();S.lastDay=dkey();ankaAfterLesson()});
  await expect(page.locator('#modal')).toBeVisible();await expect(page.locator('#mbox')).toContainText('19:00');
  await page.locator('#nNo').click();expect(await page.evaluate(()=>({asks:__asks,remH:S.remH,asked:S.notifAsked}))).toEqual({asks:0,remH:-1,asked:true});
  hataYok(hatalar);
});

test('seviyesini bilen çocuk için Yazılım seviye sınavı korunur',async ({page})=>{
  const hatalar=await hazirla(page,null);await ac(page);await greet(page);await at(page,1);
  await page.locator('#onb [data-of=yazilim]').click();await next(page).click();await at(page,2);
  await page.waitForTimeout(190);await next(page).click();await at(page,3);
  await page.waitForTimeout(190);await page.locator('#onb [data-os=place]').click();
  await expect(page.locator('#lesson')).toBeVisible();expect(await page.evaluate(()=>L.mode)).toBe('place');
  hataYok(hatalar);
});
