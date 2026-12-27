const { test, expect } = require('@playwright/test');
const { hazirla, ac, hataYok } = require('./yardimci');

/* Tap the rendered canvas using the game's logical coordinate system, not internal callbacks. */
async function tapXY(page, p) {
  const pt = await page.evaluate(([x,y]) => {
    const r=GM.cv.getBoundingClientRect();
    return {x:r.left+x*r.width/GM.W,y:r.top+y*r.height/GM.H};
  }, p);
  await page.touchscreen.tap(pt.x,pt.y);
}
async function laserTap(page,x,y) {
  const p=await page.evaluate(([x,y])=>{
    const L=GM.x.levels[GM.lv], cols=L.grid[0].length, rows=L.grid.length;
    const s=Math.min((GM.W-30)/cols,(GM.H-40)/rows,72);
    return [(GM.W-s*cols)/2+(x+.5)*s,(GM.H-s*rows)/2+(y+.5)*s];
  },[x,y]);
  await tapXY(page,p);
}
async function circuitTap(page,edge) {
  const p=await page.evaluate((i)=>{
    const edges=GM.x.levels[GM.lv].edges, e=edges[i];
    const xs=edges.flatMap(e=>[e[0],e[2]]), ys=edges.flatMap(e=>[e[1],e[3]]);
    const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
    const s=Math.min((GM.W-110)/Math.max(1,x1-x0),(GM.H-150)/Math.max(1,y1-y0),110);
    return [GM.W/2+((e[0]+e[2]-x0-x1)/2)*s,GM.H/2+20+((e[1]+e[3]-y0-y1)/2)*s];
  },edge);
  await tapXY(page,p);
}
test('Yeni lazer bölümleri gerçek dokunuşlarla çözülebilir',async({page})=>{
  const errors=await hazirla(page); await ac(page);
  await page.evaluate(()=>renderExp('isik'));
  const paths=[
    [[1,2],[4,5]],
    [[4,1],[4,3],[1,3]],
    [[2,0],[2,0],[2,4],[2,4]],
    [[1,1],[1,1],[1,5],[1,5],[4,5]],
    [[5,0],[1,4]],
  ];
  for(let i=0;i<paths.length;i++){
    await page.evaluate(i=>startLevel(i+5),i);
    await expect(page.locator('#xpWin')).toBeHidden();
    for(const [x,y] of paths[i])await laserTap(page,x,y);
    await expect(page.locator('#xpWin')).toBeVisible({timeout:6000});
    await expect(page.locator('#xpWin .xw-stars')).toHaveAttribute('aria-label','3 yıldız');
  }
  hataYok(errors);
});
test('Motor ve zil görevleri güvenli pilli simülasyonda tamamlanabilir',async({page})=>{
  const errors=await hazirla(page); await ac(page);
  await page.evaluate(()=>renderExp('devre'));
  await page.evaluate(()=>startLevel(5));
  await circuitTap(page,4);
  await expect(page.locator('#xpWin')).toBeVisible({timeout:6000});
  await page.evaluate(()=>startLevel(6));
  await page.locator('[data-drag="kablo"]').tap(); await circuitTap(page,2);
  await circuitTap(page,4); await circuitTap(page,6);
  await expect(page.locator('#xpWin')).toBeVisible({timeout:6000});
  await page.evaluate(()=>startLevel(7));
  await page.locator('[data-drag="kablo"]').tap(); await circuitTap(page,3);
  await circuitTap(page,5); await circuitTap(page,7);
  await expect(page.locator('#xpWin')).toBeVisible({timeout:6000});
  hataYok(errors);
});
test('Salıncak hedef ve son ölçümü anlatır; ip ayarı ile ritim tutar',async({page})=>{
  const errors=await hazirla(page);await ac(page);
  await page.evaluate(()=>renderExp('sarkac'));
  await expect(page.locator('#xpGoal')).toContainText('oturağını');
  await expect(page.locator('#xpTray')).toContainText('Hedef: 2 sn / tur');
  // Pull the seat to the calculated target length (~0.98m) in the first task.
  // Use pointer events through the canvas for continuous motion, as browser mouse drag.
  const points=await page.evaluate(()=>{
    const r=GM.cv.getBoundingClientRect(), amp=16*Math.PI/180, px=(GM.H-70-120)/2.6;
    const C=(x,y)=>({x:r.left+x*r.width/GM.W,y:r.top+y*r.height/GM.H});
    return [C(GM.W/2+Math.sin(amp)*.5*px,70+Math.cos(amp)*.5*px),C(GM.W/2+Math.sin(amp)*.98*px,70+Math.cos(amp)*.98*px)];
  });
  await page.mouse.move(points[0].x,points[0].y);await page.mouse.down();
  await page.mouse.move(points[1].x,points[1].y,{steps:8});await page.mouse.up();
  await page.locator('[data-act="go"]').tap();
  await expect(page.locator('#xpWin')).toBeVisible({timeout:12000});
  hataYok(errors);
});
test('Salıncak 10 FPS’de de yaklaşık iki saniyeyi doğru ölçer',async({page})=>{
  const errors=await hazirla(page);await ac(page);
  // Simulate a slow phone: the physics loop receives a frame every 100 ms.
  await page.evaluate(()=>{
    const raf=window.requestAnimationFrame.bind(window),caf=window.cancelAnimationFrame.bind(window),timers=new Map();let n=-1;
    window.requestAnimationFrame=cb=>{const id=n--;timers.set(id,setTimeout(()=>{timers.delete(id);cb(performance.now())},100));return id};
    window.cancelAnimationFrame=id=>{if(timers.has(id)){clearTimeout(timers.get(id));timers.delete(id)}else caf(id)};
    renderExp('sarkac');
  });
  const up=page.locator('[data-act="lengthen"]'),down=page.locator('[data-act="shorten"]');
  await expect(page.locator('#xpRope')).toContainText('0,5 m');
  // 0.5 m + ten 5 cm steps = 1 m, yielding about 2.02 s on Earth.
  for(let i=0;i<10;i++)await up.tap();
  await expect(page.locator('#xpRope')).toContainText('1 m');
  await expect(page.locator('#xpRope')).toContainText('2,02 sn');
  await page.locator('[data-act="go"]').tap();
  await expect(up).toBeDisabled();await expect(down).toBeDisabled();
  await expect(page.locator('#xpWin')).toBeVisible({timeout:12000});
  await expect(page.locator('#xpWin .xw-stars')).toHaveAttribute('aria-label','3 yıldız');
  await expect(page.locator('#xpTray')).toContainText(/Son ölçüm: 2,0[12] sn/);
  hataYok(errors);
});
test('Gemide yük eklenip çıkarılabilir ve hedefin üstünde yüzebilir',async({page})=>{
  const errors=await hazirla(page);await ac(page);
  await page.evaluate(()=>{renderExp('yogunluk');startLevel(4)});
  const crate=page.locator('[data-act="crate"][data-v="2"]');
  for(let i=0;i<4;i++)await crate.tap();
  await expect(page.locator('[data-act="sail"]')).toContainText('800 / 600 kg');
  // Tap the boat to unload one 200kg crate.
  const p=await page.evaluate(()=>[GM.W/2,64+Math.min(110,(GM.H-84)*.28)-40]);
  await tapXY(page,p);
  await expect(page.locator('[data-act="sail"]')).toContainText('600 / 600 kg');
  await crate.tap();await page.locator('[data-act="sail"]').tap();
  await expect(page.locator('#xpWin')).toBeVisible({timeout:7000});
  await expect(page.locator('#xpWin .xw-stars')).toHaveAttribute('aria-label','3 yıldız');
  hataYok(errors);
});
