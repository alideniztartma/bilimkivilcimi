/* Uç durumlar: dersten yarıda çıkma, depolama dolu, gün değişimi, eski ilerleme, internet yok */
const { test, expect } = require('@playwright/test');
const { hazirla, ac, hataYok } = require('./yardimci');

test('dersten yarıda çıkınca ders bitmiş sayılmaz, yeniden açılır', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test' }); await ac(page);
  const r = await page.evaluate(async () => {
    const l = ALL_LESSONS.find(x => x.id === 'u1l1'); startMode('lesson', { lesson: l });
    const acik = !document.querySelector('#lesson').hidden; closeLesson();
    const done = !!S.done.u1l1, tk = !!(S.tekrar && S.tekrar.u1l1);
    startMode('lesson', { lesson: l }); const yine = !!L && !document.querySelector('#lesson').hidden; closeLesson();
    return { acik, done, tk, yine };
  });
  expect(r).toEqual({ acik: true, done: false, tk: false, yine: true });
  hataYok(hatalar);
});

test('depolama doluyken uygulama çalışmaya devam eder ve bir kez uyarır', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test', done: { u1l1: 1 } }); await ac(page);
  const r = await page.evaluate(async () => {
    const asil = Storage.prototype.setItem; let n = 0;
    Storage.prototype.setItem = function (k) { if (k === 'bk-duo-v1') { n++; const e = new Error('dolu'); e.name = 'QuotaExceededError'; throw e; } return asil.apply(this, arguments); };
    const b = tkGun(); S.tekrar = { u1l1: { g: b, a: 0 } }; save(); save();
    renderPath(); const kart = !!document.querySelector('#path [data-tekrar]');
    await new Promise(r => setTimeout(r, 50));
    const t = document.querySelector('#toast'); const uyari = t ? t.textContent : '';
    Storage.prototype.setItem = asil;
    return { n, kart, uyari };
  });
  expect(r.n).toBeGreaterThan(0); expect(r.kart).toBe(true); expect(r.uyari).toContain('Kayıt alanı dolu');
  hataYok(hatalar);
});

test('uygulama açıkken gün değişince Tekrar zamanı kartı kendiliğinden çıkar', async ({ page }) => {
  const t0 = new Date('2027-01-10T23:50:00');
  await page.clock.install({ time: t0 });
  const hatalar = await hazirla(page, { name: 'Test', done: { u1l1: 1 } }); await ac(page);
  await page.evaluate(() => { const b = tkGun(); S.tekrar = { u1l1: { g: b + 1, a: 0 } }; save(); renderPath(); });
  await expect(page.locator('#path [data-tekrar]')).toHaveCount(0);
  await page.clock.setSystemTime(new Date('2027-01-11T08:00:00'));
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await page.clock.runFor(500);
  await expect(page.locator('#path [data-tekrar]')).toHaveCount(1);
  hataYok(hatalar);
});

test('bozuk ya da eski tekrar kaydı uygulamayı bozmaz', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test', done: { u1l1: 1, yokDers: 1 }, tekrar: ['bozuk'] }); await ac(page);
  const r = await page.evaluate(() => { const ok = typeof S.tekrar === 'object' && !Array.isArray(S.tekrar); S.tekrar.yokDers = { g: 0, a: 0 }; renderPath(); return { ok, vade: tkVadesi().map(l => l.id), hafiza: tkHafiza() }; });
  expect(r.ok).toBe(true); expect(r.vade).not.toContain('yokDers'); expect(r.hafiza).toBe(0);
  hataYok(hatalar);
});

test('internet yokken açılış ve ders hatasız çalışır', async ({ page, context }) => {
  const hatalar = await hazirla(page, { name: 'Test' });
  await ac(page);
  await context.setOffline(true);
  await page.evaluate(async () => { if (typeof doSync === 'function') await doSync(); location.hash = '#profil'; await new Promise(r => setTimeout(r, 100)); location.hash = '#ogren'; await new Promise(r => setTimeout(r, 100)); const l = ALL_LESSONS.find(x => x.id === 'u1l1'); startMode('lesson', { lesson: l }); });
  await expect(page.locator('#lesson')).toBeVisible();
  await page.evaluate(() => closeLesson());
  await context.setOffline(false);
  hataYok(hatalar);
});
