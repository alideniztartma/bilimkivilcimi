/* Ekran görüntüsü turu: yalnız EKRAN=1 ile çalışır (gece işindeki görsel kontrol için). Normal testlerde atlanır. */
const { test } = require('@playwright/test');
const { hazirla, ac } = require('./yardimci');
const fs = require('fs'); const path = require('path');
const DIR = path.join(__dirname, 'ekranlar');
test.skip(!process.env.EKRAN, 'Yalnız ekran turu için');
const durum = { name: 'Elif', done: { u1l1: 1, u1l2: 1, mk01: 1, yzk1: 1 }, field: 'yazilim', gems: 120, streak: 3 };
const ekran = async (page, ad) => { fs.mkdirSync(DIR, { recursive: true }); await page.waitForTimeout(450); await page.screenshot({ path: path.join(DIR, ad + '.png') }); };
const ders = async (page, id, i, sv) => page.evaluate(([id, i, sv]) => { if (L) closeLesson(); const l = ALL_LESSONS.find(x => x.id === id); const e = Object.assign({}, l.ex[i]); if (sv != null && e.sv) { Object.assign(e, e.sv[sv]); } delete e.sv; startMode('preview', { lesson: { id: 'x', title: l.title, ex: [e] } }); }, [id, i, sv]);
test('ekran turu', async ({ page }, info) => {
  test.setTimeout(300000); page.setDefaultTimeout(8000);
  const p = info.project.name;
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await hazirla(page, durum); await ac(page);
  await ekran(page, p + '-01-yol');
  await page.evaluate(() => { S.field = 'yapayzeka'; save(); render && render(); }).catch(() => {});
  await ac(page, 'ogren'); await page.evaluate(() => { S.field = 'yapayzeka'; }); await page.reload(); await page.waitForFunction(() => typeof startMode === 'function');
  await ekran(page, p + '-02-yol-yz');
  const fb = page.locator('[data-fmenu]').first(); if (await fb.count() && await fb.isVisible()) { await fb.click(); await ekran(page, p + '-03-alan-menu'); await page.keyboard.press('Escape'); }
  const liste = [['yzk1', 0], ['yzk2', 3], ['u9l1', 2], ['yzu4', 2], ['u1l1', 5], ['mk04', 0], ['ek04', 0], ['ekm2', 0], ['mkc1', 0], ['ual1', 0], ['u5l5', 0]];
  for (const [id, i] of liste) { try { await ders(page, id, i, 1); await ekran(page, `${p}-10-${id}-${i}`); } catch (e) {} }
  /* istem: parça seç, gönder */
  try { await ders(page, 'yzk1', 0, 1); const k = page.locator('.ist-k'); const n = await k.count(); for (let j = 0; j < n; j++) { const t = await k.nth(j).textContent(); if (!/Elif|Okulum|Bir şeyler/.test(t)) await k.nth(j).click(); } await page.locator('#lbtn').click(); await page.waitForTimeout(1500); await ekran(page, p + '-11-istem-cevap'); } catch (e) {}
  await page.evaluate(() => { if (L) closeLesson(); });
  /* aralıklı tekrar kartı ve oturum sonu */
  try { await page.evaluate(() => { const b = tkGun(); S.field = 'yazilim'; S.tekrar = Object.assign(S.tekrar || {}, { u1l1: { g: b, a: 0 }, u1l2: { g: b - 1, a: 1 } }); save(); }); await page.reload(); await page.waitForFunction(() => typeof startMode === 'function'); await ekran(page, p + '-04-tekrar-karti'); } catch (e) {}
  for (const h of ['profil', 'atolye', 'lab', 'magaza', 'gorevler', 'yuva']) { try { await ac(page, h); await ekran(page, `${p}-20-${h}`); } catch (e) {} }
});

test('küçük telefon turu', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefon', 'Küçük telefon turu yalnız telefon projesinde');
  test.setTimeout(180000);
  const p = info.project.name + '-kucuk';
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await hazirla(page, durum); await ac(page);
  await ekran(page, p + '-01-yol');
  for (const [id, i] of [['yzk1', 0], ['u9l1', 2], ['yzu4', 2], ['mk04', 0], ['ek04', 0], ['ual1', 0], ['u5l5', 0]]) { try { await ders(page, id, i, 1); await ekran(page, `${p}-10-${id}-${i}`); } catch (e) {} }
  await page.evaluate(() => { if (L) closeLesson(); });
  for (const h of ['profil', 'atolye', 'gorevler']) { try { await ac(page, h); await ekran(page, `${p}-20-${h}`); } catch (e) {} }
  /* yatay telefon */
  await page.setViewportSize({ width: 740, height: 360 });
  try { await ac(page, 'ogren'); await ekran(page, info.project.name + '-yatay-01-yol'); await ders(page, 'yzk1', 0, 1); await ekran(page, info.project.name + '-yatay-10-yzk1'); } catch (e) {}
});
