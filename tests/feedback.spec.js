const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');
test('çizim ölçeği görünür; aynı kenarı iki komutla çizmek geçer',async({page})=>{
 const errors=await hazirla(page,{share:false,sound:false});await page.emulateMedia({reducedMotion:'reduce'});await ac(page,'cizim');
 await expect(page.locator('.draw-scale')).toContainText('10 birim');await expect(page.locator('.draw-guide')).toContainText('100 birim');
 await page.locator('[data-tadd="f"]').click();await expect(page.locator('#tprog')).toContainText('100 birim');
 // Kareyi 100 yerine 50+50 komutlarıyla tamamla.
 await page.evaluate(()=>{DR.prog=[{t:'rep',n:4,kids:[{t:'f',n:50},{t:'f',n:50},{t:'r',n:90}]}];drawTProg()});
 await page.locator('#trun').click();await expect(page.locator('#tres')).toContainText('Kare tamam!',{timeout:15000});
 expect(await page.evaluate(()=>S.draw.kare)).toBe(1);
 expect(await page.evaluate(()=>sameDrawing([[0,0,100,0],[0,0,0,10]],[[0,0,100,0]]))).toBe(false);hataYok(errors)
});
test('mağaza ön izlemesi ücretsiz; onay olmadan aksesuar alınmaz',async({page})=>{
 const errors=await hazirla(page,{share:false,sound:false,gems:100});await ac(page,'magaza');
 await page.locator('[data-stab="cos"]').click();await page.locator('[data-pre="zeytin"]').click();
 await expect(page.locator('.shop-preview')).toBeVisible();expect(await page.evaluate(()=>S.gems)).toBe(100);
 await page.locator('#shopCancel').click();expect(await page.evaluate(()=>!!S.owned.zeytin)).toBe(false);
 await page.locator('[data-pre="zeytin"]').click();await page.locator('#shopConfirm').click();
 expect(await page.evaluate(()=>({gems:S.gems,owned:!!S.owned.zeytin}))).toEqual({gems:60,owned:true});hataYok(errors)
});
test('müzik ve efekt ayarları bağımsız saklanır',async({page})=>{
 const errors=await hazirla(page,{share:false,sound:true});await ac(page,'profil');
 await page.locator('#sMusic').click();expect(await page.evaluate(()=>({music:S.music,sound:S.sound}))).toEqual({music:false,sound:true});
 await page.locator('#sSound').click();await page.locator('#sMusic').click();
 expect(await page.evaluate(()=>({music:S.music,sound:S.sound}))).toEqual({music:true,sound:false});hataYok(errors)
});
test('günlük bilim kartı aynı gün sabit ve yarın değişir',async({page})=>{
 const errors=await hazirla(page,{share:false,sound:false});await ac(page,'ogren');
 await page.locator('.mini-fact summary').click();
 const fact=await page.locator('.mini-fact p').innerText();
 await page.evaluate(()=>location.hash='#atolye');
 await expect(page.locator('#pgHub .daily-fact p')).toHaveText(fact);
 expect(await page.evaluate(()=>dailyFact('2026-12-23')[1]!==dailyFact('2026-12-24')[1])).toBe(true);hataYok(errors)
});
