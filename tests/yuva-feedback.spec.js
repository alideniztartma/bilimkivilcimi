const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');
test('Mancınık: art arda üç gerçek kayıp ve yeniden deneme tuvali silmez',async({page})=>{
  const errs=await hazirla(page,{sound:false});
  await ac(page,'lab-atis');
  const cv=page.locator('#xpCv'),retry=page.locator('[data-again]');
  const painted=()=>page.evaluate(()=>{const c=GM.c, w=GM.cv.width,h=GM.cv.height;return c.getImageData(w/2,h*.9,1,1).data[3]>0});
  await expect(cv).toBeVisible();
  for(let attempt=0;attempt<3;attempt++){
    for(let shot=0;shot<3;shot++){
      // Pull a short, almost horizontal shot away from the distant tower.
      await expect(page.locator('#xpGoal .xg-steps li:first-child')).toHaveClass('on',{timeout:15000});
      await page.waitForTimeout(shot===0?1300:150);
      const pos=await page.evaluate(()=>{const r=GM.cv.getBoundingClientRect();return{x:r.left+80/520*r.width,y:r.top+(GM.H*.8-118*GM.W/520)/GM.H*r.height,dx:30/520*r.width}});
      await page.mouse.move(pos.x,pos.y);await page.mouse.down();await page.mouse.move(pos.x-pos.dx,pos.y,{steps:3});await page.mouse.up();
      await expect(page.locator('#xpTray .xpt-stones span')).toHaveText((2-shot)+' taş');
      if(shot<2)await expect(page.locator('#xpGoal .xg-tip')).toContainText(/Kısa kaldı|Fazla uzağa/,{timeout:15000});
    }
    await expect(retry).toBeVisible({timeout:15000});
    expect(await painted()).toBeTruthy();
    // Trigger a resize while the round is stopped, as happens with wrapping feedback text.
    await page.setViewportSize({width:390+attempt*2,height:810+attempt*3});
    await page.waitForTimeout(100);
    expect(await painted()).toBeTruthy();
    await retry.click();
    await expect(page.locator('#xpTray .xpt-stones span')).toHaveText('3 taş');
    expect(await painted()).toBeTruthy();
  }
  hataYok(errs);
});
test('320 px: dolap & yiyecek önizlemesi iptal edilebilir, harcamadan önce Anka görünür',async({page})=>{
  await page.setViewportSize({width:320,height:640});
  const errs=await hazirla(page,{gems:5000,xp:900,lessons:3,sound:false});
  await ac(page,'yuva');
  await page.locator('.nbar [data-nobj="wear"]').click();
  const item=page.locator('#nTray [data-npre]').first();await expect(item).toBeVisible();
  const before=await page.evaluate(()=>S.gems);
  const id=await item.getAttribute('data-npre');
  await item.click();
  await expect(page.locator('[data-nconfirm]')).toBeVisible();
  await page.waitForTimeout(500);
  expect(await page.evaluate(()=>S.gems)).toBe(before);
  const bounds=await page.evaluate(()=>{const a=$('#nBird').getBoundingClientRect(),t=$('#nTray').getBoundingClientRect();return{fit:a.bottom<=t.top+2,low:t.bottom<=innerHeight,width:t.left>=0&&t.right<=innerWidth+1,h:a.height}});
  expect(bounds.fit).toBeTruthy();expect(bounds.low).toBeTruthy();expect(bounds.width).toBeTruthy();expect(bounds.h).toBeGreaterThan(55);
  await page.locator('[data-nclose]').click();
  expect(await page.evaluate(i=>!!S.owned[i],id)).toBeFalsy();
  await page.locator('.nbar [data-nobj="food"]').click();
  const food=page.locator('#nTray [data-nfoodpre]').first();await expect(food).toBeVisible();
  await food.click();const confirm=page.locator('[data-nconfirm]');
  await expect(confirm).toBeVisible();expect(await page.evaluate(()=>S.gems)).toBe(before);
  await confirm.click();expect(await page.evaluate(()=>S.gems)).toBeLessThan(before);
  hataYok(errs);
});
test('Oyun başlangıcı anlaşılır, tur yeniden başlıyor; müzik ve efekt ayrı',async({page})=>{
 const errs=await hazirla(page,{sound:false,music:true,lessons:3,xp:900});await ac(page,'yuva');
 await page.locator('.nbar [data-nobj="music"]').click();
 expect(await page.evaluate(()=>!!MZ.out&&YV.music)).toBeTruthy();
 await page.locator('.nbar [data-nobj="music"]').click();
 expect(await page.evaluate(()=>YV.music)).toBeFalsy();
 await page.locator('.nbar [data-nobj="games"]').click();await page.locator('[data-ngame="ball"]').click();
 await expect(page.locator('#ngStart')).toBeVisible();await expect(page.locator('#ngT')).toHaveText('30');
 await page.locator('#ngStart').click();await expect(page.locator('#ngPlay canvas')).toBeVisible();
 await expect(page.locator('#ngHint')).toBeVisible();
 for(let i=0;i<3;i++){await page.evaluate(()=>gameEnd('top yakaladın'));await expect(page.locator('#ngAgain')).toBeVisible();await page.locator('#ngAgain').click();await expect(page.locator('#ngT')).toHaveText('30');await expect(page.locator('#ngPlay canvas')).toBeVisible();}
 await page.locator('#ngX').click();await expect(page.locator('#nGame')).toHaveCount(0);
 hataYok(errs);
});
