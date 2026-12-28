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

test('eski sürümden güncelleme: yayındaki sürümün kaydıyla açılış bozulmaz, ilerleme korunur', async ({ page }) => {
  /* Yayındaki (main) sürümün kaydına benzer: tekrar alanı yok, çok sayıda ders ve kupa bitmiş, eski alanlar dolu */
  const eski = { v: 1, onb: true, name: 'Eski', xp: 900, gems: 340, hearts: 4, streak: 12, best: 20, lastDay: null, freeze: 1,
    trophies: { 0: 1, 1: 1 }, badges: { ilk: 1 }, owned: { sapka: 1 }, wear: { head: 'sapka', face: null, neck: null }, field: 'mekanik',
    lab: { tasks: { devre: { 1: 3 } }, notes: {}, found: {}, seen: {}, st: {}, ask: {} }, pet: { food: 40, joy: 60, t: Date.now() - 864e5, inv: { misir: 2 }, fed: 3, pets: 5 },
    wrong: {}, draw: {}, dailyDone: {}, chests: {}, lessons: 40, tts: false, share: false };
  await page.addInitScript(s => { if (!localStorage.getItem('bk-duo-v1')) { const ids = ['u1l1', 'u1l2', 'u1l3', 'u1l4', 'u2l1', 'u2l2', 'mk01', 'mk02', 'mk03', 'ek01', 'ek02', 'u9l1']; s.done = Object.fromEntries(ids.map(i => [i, 2])); localStorage.setItem('bk-duo-v1', JSON.stringify(s)); } }, eski);
  const hatalar = await hazirla(page, null); await ac(page);
  const r = await page.evaluate(() => { const b = tkGun(); const g = Object.values(S.tekrar).map(e => e.g - b);
    return { done: Object.keys(S.done).length, xp: S.xp, gems: S.gems, field: S.field, tk: Object.keys(S.tekrar).length, min: Math.min(...g), max: Math.max(...g), bugun: tkVadesi().length, cur: !!document.querySelector('#path .node.cur'), kart: !!document.querySelector('#path [data-tekrar]') }; });
  expect(r.done).toBe(12); expect(r.xp).toBe(900); expect(r.gems).toBe(340); expect(r.field).toBe('mekanik');
  expect(r.tk).toBe(12); expect(r.min).toBe(1); expect(r.max).toBeLessThanOrEqual(6); expect(r.bugun).toBe(0);
  expect(r.cur).toBe(true); expect(r.kart).toBe(false);
  await ac(page, 'profil'); await expect(page.locator('.tile-hafiza')).toContainText('0/12');
  /* yeniden açılış: plan aynı kalır, tekrar dağıtılmaz */
  const once = await page.evaluate(() => JSON.stringify(S.tekrar)); await ac(page); expect(await page.evaluate(() => JSON.stringify(S.tekrar))).toBe(once);
  hataYok(hatalar);
});
