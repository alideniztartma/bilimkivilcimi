/* Motor Sürücüler ve Atölyede Şasi Yapımı: canlı alıştırmalar (kopru, pwm, agirlik) */
const { test, expect } = require('@playwright/test');
const { hazirla, ac, hataYok } = require('./yardimci');

const SORU = t => [...ALL_LESSONS.flatMap(l => l.ex.map(e => [e.id, e])), ...U.flatMap(u => (u.kupa || []).map((e, i) => [u.id + '-kupa' + i, e]))].filter(([, e]) => e.t === t).map(([id, e]) => ({ id, e }));
const ac1 = (page, e) => page.evaluate(e => { if (L) closeLesson(); startMode('preview', { lesson: { id: 'x', title: 'x', ex: [e] } }); }, e);
const bitir = async (page, sinif, ad) => { await page.locator('#lbtn').click(); await expect(page.locator('#lfoot'), ad).toHaveClass(new RegExp('\\b' + sinif + '\\b')); };

test('H köprüsü: doğru anahtarlar motoru döndürür, aynı taraf kısa devre olur', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test' }); await page.emulateMedia({ reducedMotion: 'reduce' }); await ac(page);
  const COZ = { ileri: [0, 3], geri: [1, 2], fren: [0, 1] }, S = await page.evaluate(SORU, 'kopru');
  expect(S.length).toBeGreaterThanOrEqual(4);
  for (const { id, e } of S) {
    await ac1(page, e); await expect(page.locator('#lbtn')).toBeDisabled();
    for (const i of COZ[e.hedef]) await page.locator(`.ra-k[data-i="${i}"]`).click();
    await bitir(page, 'ok', id);
    await ac1(page, e); await page.locator('.ra-k[data-i="0"]').click(); await page.locator('.ra-k[data-i="2"]').click();
    await expect(page.locator('.ra-st')).toContainText('Kısa devre'); await bitir(page, 'bad', id);
  }
  hataYok(hatalar);
});

test('PWM: hedefteki güç doğru, başlangıç yanlış sayılır', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test' }); await page.emulateMedia({ reducedMotion: 'reduce' }); await ac(page);
  for (const { id, e } of await page.evaluate(SORU, 'pwm')) {
    expect(e.bas < e.hedef[0] || e.bas > e.hedef[1], id + ' baştan çözülmüş').toBe(true);
    await ac1(page, e); await page.locator('.ra-r input').fill(String(Math.round((e.hedef[0] + e.hedef[1]) / 10) * 5)); await bitir(page, 'ok', id);
    await ac1(page, e); await page.locator('.ra-r input').fill('0'); await bitir(page, 'bad', id);
  }
  hataYok(hatalar);
});

test('ağırlık merkezi: çözüm var, baştan çözülmüş değil, dokunarak çözülüyor', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test' }); await page.emulateMedia({ reducedMotion: 'reduce' }); await ac(page);
  const m = P => P.reduce((t, p) => t + p[1] * p[2], 0) / P.reduce((t, p) => t + p[1], 0);
  for (const { id, e } of await page.evaluate(SORU, 'agirlik')) {
    const tut = yer => { const x = m([...e.parca.map((p, i) => [p[0], p[1], yer[i]]), ...(e.sabit || [])]); return x >= e.hedef[0] && x <= e.hedef[1]; };
    expect(tut(e.parca.map(p => p[2])), id + ' baştan çözülmüş').toBe(false);
    let coz; for (let k = 0; k < 9 ** e.parca.length && !coz; k++) { const y = e.parca.map((_, i) => Math.floor(k / 9 ** i) % 9); if (tut(y)) coz = y; }
    expect(coz, id + ' çözülemiyor').toBeTruthy();
    await ac1(page, e);
    for (let i = 0; i < coz.length; i++) { const f = coz[i] - e.parca[i][2]; for (let k = 0; k < Math.abs(f); k++) await page.locator(`.ra-p button[data-i="${i}"][data-d="${Math.sign(f)}"]`).click(); }
    await bitir(page, 'ok', id);
  }
  hataYok(hatalar);
});

test('yeni alıştırmalar 320 px ve yatay telefonda yana taşmaz', async ({ page }) => {
  await hazirla(page, { name: 'Test' }); await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [w, h] of [[320, 568], [844, 390]]) {
    await page.setViewportSize({ width: w, height: h }); await ac(page);
    for (const t of ['kopru', 'pwm', 'agirlik']) for (const { id, e } of await page.evaluate(SORU, t)) {
      await ac1(page, e); expect(await page.evaluate(() => { const b = $('#lbody'); return b.scrollWidth - b.clientWidth; }), id).toBeLessThanOrEqual(1);
    }
  }
});
