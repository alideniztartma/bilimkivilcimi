/* Yönetici paneli: kodda varsayılan şifre yok; çevrimdışı panel ilk açılışta kendi şifreni belirletir */
const { test, expect } = require('@playwright/test');
const { hazirla, ac, hataYok } = require('./yardimci');

const cevrimdisiAc = async page => { await page.locator('#pgAdmin details.more > summary').click(); };

test('çevrimdışı panel: eski varsayılan şifre açmaz, ilk açılışta şifre belirlenir', async ({ page }) => {
  const hatalar = await hazirla(page); await ac(page, 'yonetici');
  await expect(page.locator('#pgAdmin .admgate')).toBeVisible();
  await cevrimdisiAc(page);
  await expect(page.locator('#admPinNew')).toBeVisible();
  await expect(page.locator('#admPin2')).toBeVisible();

  // Eski 10947 tek başına paneli açmamalı
  await page.fill('#admPin', '10947'); await page.click('#admGo');
  await expect(page.locator('#admErr')).not.toHaveText('');
  await expect(page.locator('#pgAdmin .admgate')).toBeVisible();

  // Kısa şifre reddedilir
  await page.fill('#admPin', '12'); await page.fill('#admPin2', '12'); await page.click('#admGo');
  await expect(page.locator('#admErr')).toContainText('en az 4');

  // Şifre belirlenince panel açılır ve şifre cihaza kaydedilir
  await page.fill('#admPin', '4321'); await page.fill('#admPin2', '4321'); await page.click('#admGo');
  await expect(page.locator('#admLock')).toBeVisible();
  const pinH = await page.evaluate(() => JSON.parse(localStorage.getItem('bk-yonetici-v1') || '{}').pinH);
  expect(pinH, 'şifre özeti kaydedilmedi').toBeTruthy();

  // Çıkış: artık tek kutu var, yanlış şifre açmaz, doğru şifre açar
  await page.click('#admLock');
  await cevrimdisiAc(page);
  await expect(page.locator('#admPin2')).toHaveCount(0);
  await page.fill('#admPin', '10947'); await page.click('#admGo');
  await expect(page.locator('#admErr')).toContainText('yanlış');
  await page.fill('#admPin', '4321'); await page.click('#admGo');
  await expect(page.locator('#admLock')).toBeVisible();
  hataYok(hatalar);
});

test('kodda varsayılan yönetici şifresi yok', async ({ page }) => {
  await hazirla(page); await ac(page, 'yonetici');
  const src = await page.evaluate(async () => (await fetch('js/admin.js')).text());
  expect(src).not.toContain('ADM_DEFAULT_PIN');
  expect(src).not.toMatch(/['"]10947['"]/);
});
