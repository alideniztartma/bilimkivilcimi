/* Oyun Programlama: "oyun" alıştırması gerçekten oynanıyor mu, ayarlar oyunu değiştiriyor mu? */
const { test, expect } = require('@playwright/test');
const { hazirla, ac, hataYok, eskiTurler } = require('./yardimci');

const ESKI = eskiTurler('oyun').map(x => x.e);
const OYUN = L => L.map(e => {
  const secim = e.sec.reduce((a, s) => a.flatMap(x => s.map((_, i) => [...x, i])), [[]]);
  return { id: e.id, secim: secim.map(p => { const a = Object.assign({ hiz: 5, yercekimi: 8, ziplama: 8 }, e.sabit); e.ad.forEach((n, i) => { a[n] = e.sec[i][p[i]]; }); return { p, g: EXT.oyun._t.gecilir(a) }; }) };
});
const baslat = (page, id, oto) => page.evaluate(([ex, oto]) => { Object.assign(EXT.oyun._t.T, { oto, kat: 6 }); if (L) closeLesson(); startMode('preview', { lesson: { id: 'x', title: 'x', ex: [ex] } }); }, [ESKI.find(e => e.id === id), oto]);
/* seçim yapılınca sıradaki boşluk kendiliğinden etkinleşir */
const sec = async (page, p) => { for (const x of p) await page.locator(`.kd-ch[data-c="${x}"]`).click(); };

test('her oyunun hem geçilen hem geçilmeyen ayarı var; hesap gerçek oyunla uyuşuyor', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test' }); await ac(page);
  const oyunlar = await page.evaluate(OYUN, ESKI); expect(oyunlar.length).toBeGreaterThanOrEqual(4);
  for (const o of oyunlar) {
    expect(o.secim.some(s => s.g.ok), o.id + ' geçilemiyor').toBe(true); expect(o.secim.some(s => !s.g.ok), o.id + ' her ayarla geçiliyor').toBe(true);
    /* kusursuz oynayan Çark: geçilir denen ayarda geçmeli, geçilmez denende çarpmalı */
    for (const s of [o.secim.find(s => s.g.ok), o.secim.find(s => !s.g.ok)]) {
      await baslat(page, o.id, true); await sec(page, s.p); await page.locator('#lbtn').click();
      if (s.g.ok) await expect(page.locator('#lfoot'), o.id + ' ' + s.p).toHaveClass(/\bok\b/, { timeout: 25000 });
      else { await expect(page.locator('#lbtn'), o.id + ' ' + s.p).toHaveText('Tekrar dene', { timeout: 25000 }); await expect(page.locator('.oy-i')).not.toHaveText(/Zıplamak|izle/); }
    }
  }
  hataYok(hatalar);
});

test('dokunmadan oynanırsa çarpar, üç çarpmadan sonra Çark yardım eder; kalp gitmez', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test' }); await ac(page);
  const o = (await page.evaluate(OYUN, ESKI))[0]; await baslat(page, o.id, false); await sec(page, o.secim.find(s => s.g.ok).p);
  await page.locator('#lbtn').click();
  for (let i = 0; i < 3; i++) { await expect(page.locator('#lbtn')).toHaveText('Yeniden oyna', { timeout: 15000 }); await expect(page.locator('#lbtn')).toBeEnabled(); await page.locator('#lbtn').click(); }
  await expect(page.locator('.oy-i')).toContainText('kendisi oynuyor'); await expect(page.locator('#lfoot')).toHaveClass(/\bok\b/, { timeout: 25000 });
  hataYok(hatalar);
});

test('oyun 320 px ve yatay telefonda yana taşmaz, ders kapanınca döngü durur', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test' }); await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [w, h] of [[320, 568], [844, 390]]) {
    await page.setViewportSize({ width: w, height: h }); await ac(page); const o = (await page.evaluate(OYUN, ESKI))[3]; await baslat(page, o.id, false);
    expect(await page.evaluate(() => { const b = $('#lbody'); return b.scrollWidth - b.clientWidth; })).toBeLessThanOrEqual(1);
    await sec(page, o.secim.find(s => s.g.ok).p); await page.locator('#lbtn').click(); await page.waitForTimeout(300); await page.evaluate(() => closeLesson()); await page.waitForTimeout(300);
  }
  hataYok(hatalar);
});
