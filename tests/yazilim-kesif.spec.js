/* İleri yazılım oyunlarında gerçek mobil dokunuşla öğrenme regresyonu. */
const { test, expect } = require('@playwright/test');
const { hazirla, ac, hataYok } = require('./yardimci');
async function start(page, ex) {
  await page.evaluate(ex => {
    if (L) closeLesson();
    startMode('preview', { lesson: { id:'night-test', title:'Yazılım atölyesi', ex:[ex] } });
  }, ex);
}
async function tap(page, k) {
  const loc = page.locator('#lesson .ia-c [data-k="' + k + '"]').first();
  await expect(loc).toBeVisible();
  await loc.tap();
}
const scene = {t:'oyna', sahne:'iso', q:'Robotu yıldıza ulaştır.', harita:['R.*.'], yon:1, en:4, tip:'İleri komutlarını düşün.'};

for (const [w,h] of [[320,640],[390,844]]) test(`Robot hedefe varınca artan komutlar hata sayılmaz (${w}x${h})`, async ({page},info) => {
  await page.setViewportSize({width:w,height:h});
  const errors=await hazirla(page,{sound:false,tts:false,share:false});
  await page.emulateMedia({reducedMotion:'no-preference'});await ac(page);
  await start(page,scene);
  await tap(page,'f');await tap(page,'f');await tap(page,'f');await tap(page,'f');
  const hint=await page.evaluate(()=>{
    EXT.oyna.hint(L.cur.ex);
    const f=document.querySelector('.ia-f .ia-el'),svg=document.querySelector('.ia-stage svg'),p=svg.createSVGPoint();
    p.x=parseFloat(f.style.getPropertyValue('--x'));p.y=parseFloat(f.style.getPropertyValue('--y'));
    const s=p.matrixTransform(svg.getScreenCTM());
    return document.elementFromPoint(s.x,s.y)?.closest('[data-k]')?.getAttribute('data-k');
  });
  expect(hint).toBe('git');
  await page.screenshot({path:info.outputPath('robot-program.png')});
  await tap(page,'git');
  await page.waitForFunction(()=>L.state==='fb'&&L.lastOk,null,{timeout:6000});
  expect(await page.evaluate(()=>{const s=IA_ST.get(L.cur.ex).st;return {steps:s.r.iz.length, x:s.px, misses:L.cur.miss||0}})).toEqual({steps:2,x:2,misses:0});
  await expect(page.locator('.ia-c [data-k="c0"]')).toHaveAttribute('opacity','1');
  await expect(page.locator('.ia-c [data-k="c2"]')).toHaveAttribute('opacity','0.45');
  await page.screenshot({path:info.outputPath('robot-yildiz.png')});
  // Gerçek yanlış, hedefe ulaşmadan önce duvara çarpma.
  await start(page,{...scene,harita:['R#*','...'],en:7});
  await tap(page,'f');await tap(page,'git');
  await expect(page.locator('.ia-not')).toContainText('yol kapalı');
  expect(await page.evaluate(()=>L.cur.miss)).toBe(1);
  hataYok(errors);
});
test('Döngü ve normal robot aynı varış kuralını kullanır; engel önceyse yanlış',async({page})=>{
  const errors=await hazirla(page,{sound:false,tts:false});await ac(page);
  expect(await page.evaluate(()=>{
    const test=(ex,p,k)=>{const r=OYN.iso.calis(ex,p,k);return [r.son,r.iz.length]};
    return [test({harita:['R.*'],yon:1,dongu:true},['f'],4),
      test({harita:['R.*.'],yon:1},['f','f','r','f'],1),
      test({harita:['R#*'],yon:1},['f','f'],1),
      test({harita:['R.*'],yon:1},['f'],1)];
  })).toEqual([['yildiz',2],['yildiz',2],['duvar',1],['bitti',1]]);
  hataYok(errors);
});
test('Fonksiyon makinesinde aynı girdi tekrar deney sayılmaz; ipucu yeni sayıya götürür',async({page},info)=>{
  const errors=await hazirla(page,{sound:false,tts:false,share:false});await page.emulateMedia({reducedMotion:'no-preference'});await ac(page);
  const ex={t:'oyna',sahne:'fonk',q:'Makinenin gizli kuralını bul.',kural:'x * 2',secim:['x * 2','x + 2','x + 4']};
  await start(page,ex);
  await tap(page,'n2');await page.waitForFunction(()=>!IA_ST.get(L.cur.ex).st.mesgul);
  await tap(page,'n2');await expect(page.locator('.ia-not')).toContainText('Farklı bir sayı');
  expect(await page.evaluate(()=>IA_ST.get(L.cur.ex).st.L)).toEqual([[2,4]]);
  await tap(page,'k0');await expect(page.locator('.ia-not')).toContainText('iki farklı');
  expect(await page.evaluate(()=>L.cur.miss||0)).toBe(0);
  const next=await page.evaluate(()=>{
    EXT.oyna.hint(L.cur.ex);const f=document.querySelector('.ia-f .ia-el'),svg=document.querySelector('.ia-stage svg'),p=svg.createSVGPoint();
    p.x=parseFloat(f.style.getPropertyValue('--x'));p.y=parseFloat(f.style.getPropertyValue('--y'));
    const s=p.matrixTransform(svg.getScreenCTM());
    return document.elementFromPoint(s.x,s.y)?.closest('[data-k]')?.getAttribute('data-k');
  });
  expect(next).toMatch(/^n[135]$/);await tap(page,next);
  await page.waitForFunction(()=>!IA_ST.get(L.cur.ex).st.mesgul);
  await page.screenshot({path:info.outputPath('fonksiyon-kesif.png')});
  await tap(page,'k0');await page.waitForFunction(()=>L.state==='fb'&&L.lastOk);
  hataYok(errors);
});

test('Döngü derslerinin her seviyesinde birden fazla tur gerçekten gerekir',async({page})=>{
  const errors=await hazirla(page,{sound:false,tts:false});await ac(page);
  const bad=await page.evaluate(()=>ALL_LESSONS.flatMap(l=>l.ex.filter(e=>e.sahne==='iso'&&e.dongu).flatMap(e=>(e.sv||[{}]).map((v,i)=>{
    const ex={...e,...v}, sol=OYN.iso.cozum(ex), solo=OYN.iso.cozum({...ex,dongu:false});
    return {id:l.id,i,one:!!solo,turns:sol?OYN.iso.calis(ex,sol.p,sol.k).iz.at(-1).t+1:0};
  }))).filter(x=>x.one||x.turns<2));
  expect(bad).toEqual([]);
  hataYok(errors);
});
