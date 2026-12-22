/* Yazdırma: etkinlik kâğıtları ve sertifika tek A4 sayfasına sığmalı (boş sayfa ya da kesik çıktı olmamalı) */
const { test, expect } = require('@playwright/test');
const { hazirla, ac, hataYok } = require('./yardimci');
const sayfaSayisi = buf => (buf.toString('latin1').match(/\/Type\s*\/Page(?!s)/g) || []).length;

test.describe('yazdırma', () => {
  test.use({ viewport: { width: 1280, height: 900 }, isMobile: false, hasTouch: false });

  test('her etkinlik kâğıdı tek sayfa', async ({ page }) => {
    const hatalar = await hazirla(page); await ac(page, 'ogretmen');
    const n = await page.locator('#pgTeach button[data-plan]').count();
    expect(n).toBeGreaterThan(0);
    for (let i = 0; i < n; i++) {
      await page.click(`#pgTeach button[data-plan="${i}"]`);
      await page.evaluate(() => document.body.classList.add('print-paper'));
      await page.emulateMedia({ media: 'print' });
      expect(sayfaSayisi(await page.pdf({ format: 'A4' })), (i + 1) + '. kâğıt').toBe(1);
      await page.emulateMedia({ media: 'screen' });
      await page.evaluate(() => document.body.classList.remove('print-paper'));
    }
    hataYok(hatalar);
  });

  for (const ad of ['Ela', 'Abdurrahmanşahverdioğluu']) test('sertifika tek sayfa: ' + ad, async ({ page }) => {
    const hatalar = await hazirla(page, { name: ad, trophies: { 0: '2026-12-20' } }); await ac(page, 'profil');
    await page.evaluate(() => openCert(0));
    await expect(page.locator('#certPrint')).toBeVisible();
    await page.emulateMedia({ media: 'print' });
    expect(sayfaSayisi(await page.pdf({ format: 'A4' }))).toBe(1);
    hataYok(hatalar);
  });
});
