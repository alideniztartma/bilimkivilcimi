/* Yapay zekâya giriş ünitesi: "ogret" alıştırması gerçekten öğreniyor mu? */
const { test, expect } = require('@playwright/test');
const { hazirla, ac, hataYok } = require('./yardimci');

const OGRET = () => ALL_LESSONS.flatMap(l => l.ex).filter(e => e.t === 'ogret').map(e => {
  const T = EXT.ogret._t, n = T.SAHNE[e.sahne].ornek.length, k = T.kacSec(e);
  return { id: e.id, n, k, bozuk: !!e.bozuk, sinif: T.SAHNE[e.sahne].ornek.map(o => o.s), coz: T.cozumler(e) };
});

test('her öğretme sorusu çözülebilir ama her seçim doğru değildir', async ({ page }) => {
  const hatalar = await hazirla(page); await ac(page);
  const sorular = await page.evaluate(OGRET);
  expect(sorular.length).toBeGreaterThanOrEqual(4);
  const C = (n, k) => { let c = 1; for (let i = 0; i < k; i++) c = c * (n - i) / (i + 1); return Math.round(c); };
  for (const s of sorular) { expect(s.coz.length, s.id + ' çözülemiyor').toBeGreaterThan(0); expect(s.coz.length, s.id + ' her seçimle geçiliyor').toBeLessThan(C(s.n, s.k)); }
  hataYok(hatalar);
});

test('iyi örnekler makineyi sınavdan geçirir, kötü örnekler yanıltır ve nedeni söylenir', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test' });
  await page.emulateMedia({ reducedMotion: 'reduce' }); await ac(page);
  for (const s of await page.evaluate(OGRET)) {
    const tum = [...Array(s.n).keys()], esit = (a, b) => a.length === b.length && a.every(x => b.includes(x));
    const iyi = s.coz[0]; let kotu;
    for (let m = 0; m < 1 << s.n && !kotu; m++) { const x = tum.filter(i => m >> i & 1); if (x.length === s.k && !s.coz.some(c => esit(c, x))) kotu = x; }
    for (const [sec, bekle] of [[iyi, 'ok'], [kotu, 'bad']]) {
      await page.evaluate(id => { if (L) closeLesson(); startMode('preview', { lesson: { id: 'x', title: 'x', ex: [EXBYID[id]] } }); }, s.id);
      await expect(page.locator('#lbtn')).toBeDisabled();
      for (const i of s.bozuk ? tum.filter(i => !sec.includes(i)) : sec) await page.locator(`.og-k[data-i="${i}"]`).click();
      await page.locator('#lbtn').click();
      await expect(page.locator('#lfoot'), s.id + ' ' + sec).toHaveClass(new RegExp('\\b' + bekle + '\\b'));
      if (bekle === 'bad') await expect(page.locator('.og-m')).toContainText('Makine');
    }
  }
  await page.evaluate(() => { if (L) closeLesson(); });
  hataYok(hatalar);
});

test('dar ve kısa ekranda öğretme sorusu yana taşmaz', async ({ page }) => {
  await hazirla(page, { name: 'Test' }); await page.emulateMedia({ reducedMotion: 'reduce' }); /* giriş kayması ölçümü bozmasın */
  for (const [w, h] of [[320, 568], [844, 390]]) {
    await page.setViewportSize({ width: w, height: h }); await ac(page);
    const tasan = await page.evaluate(ids => ids.filter(id => { if (L) closeLesson(); startMode('preview', { lesson: { id: 'x', title: 'x', ex: [EXBYID[id]] } }); const b = $('#lbody'); return b.scrollWidth > b.clientWidth + 1; }), (await page.evaluate(OGRET)).map(s => s.id));
    expect(tasan).toEqual([]);
  }
});
