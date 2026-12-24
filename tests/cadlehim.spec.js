/* CAD ile Robot Tasarımı ve Lehim ve Konnektörler: canlı alıştırmalar (cad, lehim) */
const { test, expect } = require('@playwright/test');
const { hazirla, ac, hataYok } = require('./yardimci');

const SORU = t => [...ALL_LESSONS.flatMap(l => l.ex.map(e => [e.id, e])), ...U.flatMap(u => (u.kupa || []).map((e, i) => [u.id + '-kupa' + i, e]))].filter(([, e]) => e.t === t).map(([id, e]) => ({ id, e }));
const ac1 = (page, e, kat = 1) => page.evaluate(([e, kat]) => { EXT.lehim._t.T.kat = kat; if (L) closeLesson(); startMode('preview', { lesson: { id: 'x', title: 'x', ex: [e] } }); }, [e, kat]);

test('CAD: her soru baştan çözülmemiş, kaydırıcılarla hedefe ulaşılıyor, yanlış ölçü kabul edilmiyor', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test' }); await page.emulateMedia({ reducedMotion: 'reduce' }); await ac(page);
  const S = await page.evaluate(SORU, 'cad'), O = await page.evaluate(() => EXT.lehim._t.OLCU); expect(S.length).toBeGreaterThanOrEqual(6);
  for (const { id, e } of S) {
    for (const a of e.ac) { const o = O[a]; expect(e.hedef[a] >= o.min && e.hedef[a] <= o.max && (e.hedef[a] - o.min) % o.adim === 0, `${id} ${a} kaydırıcıda yok`).toBe(true); expect(e.bas[a], `${id} ${a} baştan doğru`).not.toBe(e.hedef[a]); }
    await ac1(page, e); await expect(page.locator('#lbtn')).toBeDisabled();
    for (const a of e.ac) await page.locator(`.cl-r input[data-a="${a}"]`).fill(String(e.hedef[a]));
    await page.locator('#lbtn').click(); await expect(page.locator('#lfoot'), id).toHaveClass(/\bok\b/);
    await ac1(page, e); await page.locator('.cl-r input').first().fill(String(O[e.ac[0]].max)); await page.locator('#lbtn').click(); await expect(page.locator('#lfoot'), id).toHaveClass(/\bbad\b/);
  }
  hataYok(hatalar);
});

test('lehim: erken bırakınca soğuk, geç bırakınca yanık, yeşilde bırakınca sağlam', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test' }); await ac(page);
  const { e } = (await page.evaluate(SORU, 'lehim'))[0]; await ac1(page, e);
  const d = page.locator('.cl-b'), y = page.locator('.cl-h');
  const tut = ms => page.evaluate(async ms => { const b = $('.cl-b'), o = k => b.dispatchEvent(new PointerEvent(k, { bubbles: true, cancelable: true, pointerId: 1 })); o('pointerdown'); await new Promise(r => setTimeout(r, ms)); o('pointerup'); }, ms);
  await expect(page.locator('#lbtn')).toBeDisabled();
  await tut(500); await expect(y).toContainText('Soğuk'); await expect(page.locator('#lbtn')).toBeDisabled();
  await tut(3900); await expect(y).toContainText('yandı'); await expect(page.locator('#lbtn')).toBeDisabled();
  for (let i = 0; i < e.adet; i++) { await tut(2350); await expect(y).toContainText('Parlak'); }
  await expect(d).toBeDisabled(); await page.locator('#lbtn').click(); await expect(page.locator('#lfoot')).toHaveClass(/\bok\b/);
  hataYok(hatalar);
});

test('lehim klavyeyle de yapılıyor; ikisi de dar ekranda taşmıyor', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test' });
  for (const [w, h] of [[320, 568], [844, 390]]) {
    await page.setViewportSize({ width: w, height: h }); await page.emulateMedia({ reducedMotion: 'reduce' }); await ac(page);
    for (const t of ['cad', 'lehim']) for (const { id, e } of await page.evaluate(SORU, t)) { await ac1(page, e); expect(await page.evaluate(() => { const b = $('#lbody'); return b.scrollWidth - b.clientWidth; }), id).toBeLessThanOrEqual(1); }
  }
  const s = (await page.evaluate(SORU, 'lehim')).find(x => x.e.adet === 1); await ac1(page, s.e); await page.locator('.cl-b').focus();
  await page.keyboard.down('Space'); await page.waitForTimeout(2300); await page.keyboard.up('Space');
  await expect(page.locator('.cl-h')).toContainText('Parlak');
  hataYok(hatalar);
});
