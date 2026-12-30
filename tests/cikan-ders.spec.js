/* Yoldan çıkarılan dersler (yi2 "Önce, sonra", mi1 "İt ve çek"): onları bitirmiş ya da yarıda bırakmış çocuğun kaydı bozulmaz, yolu açık kalır. */
const { test, expect } = require('@playwright/test');
const { hazirla, ac, hataYok } = require('./yardimci');

const GUN = () => Math.floor(Date.now() / 864e5);
const CIKAN = [['yi0', 'yi2', 'yazilim'], ['mi0', 'mi1', 'mekanik']];

test('çıkan dersler yolda, sınavda ve sözlükte yok', async ({ page }) => {
  const hatalar = await hazirla(page); await ac(page);
  const r = await page.evaluate(() => ({ ders: ALL_LESSONS.some(l => ['yi2', 'mi1'].includes(l.id)), yol: allNodes().filter(n => ['yi0', 'mi0'].includes(U[n.ui].id)).map(n => n.id),
    metin: JSON.stringify(U.filter(u => ['yi0', 'mi0'].includes(u.id)).map(u => [u.kupa, u.gloss, u.guide, u.lessons.map(l => [l.ogren, l.ex])])) }));
  expect(r.ders).toBe(false);
  expect(r.yol).toEqual(expect.arrayContaining(['yi1', 'yi3', 'yi0c', 'yig', 'yi0t', 'mi2', 'mi3', 'mi0c', 'mi4', 'mig', 'mi0t'])); expect(r.yol).toHaveLength(11);
  expect(r.metin).not.toMatch(/corap|ayakkabi","Ayakkabı"\]\],"a":0|İtmek|Çekmek|itmek|cekmek|kurdele/);
  hataYok(hatalar);
});

test('bitirmiş çocuğun puanı, serisi, kupası ve sandığı durur; hatası, tekrarı ve sayfaları takılmaz', async ({ page }) => {
  const g = GUN(), durum = { onb: true, oyunlu1: 1, xp: 540, streak: 9, lessons: 21, done: { yi1: 2, yi2: 3, yi3: 1, yig: 1, u1l1: 1, mi1: 1, mi2: 1 }, chests: { yi0c: 1 },
    wrong: { 'yi2-1': 1, 'mi1-3': 1, 'yi2-0': 1 }, tekrar: { yi2: { g: g - 2, a: 1 }, mi1: { g: g - 1, a: 0 }, u1l1: { g: g - 1, a: 0 } } };
  const hatalar = await hazirla(page, durum); await ac(page);
  const al = () => page.evaluate(() => { const ui = U.findIndex(u => u.id === 'yi0'); return { xp: S.xp, seri: S.streak, sayi: S.lessons, yi2: S.done.yi2, mi1: S.done.mi1, unite: unitDone(ui), sandik: nodeState(allNodes().find(n => n.id === 'yi0c')), kupa: nodeState(allNodes().find(n => n.id === 'yi0t')),
    sira: curLesson('yazilim').id, mek: curLesson('mekanik').id, hata: wrongLeft(), vade: tkVadesi().map(l => l.id) }; });
  const bek = { xp: 540, seri: 9, sayi: 21, yi2: 3, mi1: 1, unite: true, sandik: 'open', kupa: 'ready', sira: 'u1l2', mek: 'mi3', hata: 0, vade: ['u1l1'] };
  expect(await al()).toEqual(bek); await page.reload(); await page.waitForFunction(() => typeof S !== 'undefined' && typeof startMode === 'function'); expect(await al()).toEqual(bek);
  /* bütün sayfalar ve hız turu, tekrar, günlük hatasız açılır */
  for (const h of ['ders', 'yuva', 'atolye', 'magaza', 'ben']) { await page.evaluate(h => { location.hash = h; }, h); await page.waitForTimeout(150); }
  for (const m of ['speed', 'practice', 'daily']) { await page.evaluate(m => startMode(m, {}), m); await page.waitForTimeout(200); expect(await page.evaluate(() => !!(L && L.queue.length)), m).toBe(true); await page.evaluate(() => closeLesson()); }
  hataYok(hatalar);
});

for (const [unite, cikan, alan] of CIKAN) test(`${cikan} dersinde kalan çocuk sıradaki dersten sürer (${unite})`, async ({ page }) => {
  /* Eskiden sırası çıkan derste olan çocuk */
  const hatalar = await hazirla(page, { oyunlu1: 1, field: alan, xp: 20, streak: 2, done: unite === 'yi0' ? { yi1: 1 } : {}, wrong: { [cikan + '-0']: 1 } }); await ac(page);
  const sira = unite === 'yi0' ? 'yi3' : 'mi2';
  expect(await page.evaluate(f => { const l = curLesson(f), n = allNodes().find(n => n.id === l.id); return [l.id, nodeState(n)]; }, alan)).toEqual([sira, 'cur']);
  await page.evaluate(f => startMode('lesson', { lesson: curLesson(f) }), alan); await expect(page.locator(unite === 'yi0' ? '#lbody .ia-stage' : '.cz-acilis .cz-kare').first()).toBeVisible();
  await page.evaluate(() => closeLesson());
  /* Çıkan dersle hak edilmiş ama açılmamış sandık kapanmaz */
  expect(await page.evaluate(([u, c]) => { S.done[c] = 1; return nodeState(allNodes().find(n => n.id === u + 'c')); }, [unite, cikan])).toBe('ready');
  hataYok(hatalar);
});
