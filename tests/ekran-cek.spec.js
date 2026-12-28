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
  /* İlk Adım yokuş: top yuvarlanır, kutu kayar */
  try { await page.evaluate(() => { if (L) closeLesson(); const l = ALL_LESSONS.find(x => x.id === 'mi2'); const e = Object.assign({}, l.ex[0]); startMode('preview', { lesson: { id: 'x', title: 'x', ilk: true, ex: [e] } }); });
    for (const k of ['top', 'kup']) { const bb = await page.locator(`#lesson .ia-c [data-k="${k}"]`).boundingBox(); await page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2); await page.waitForTimeout(250); }
    await ekran(page, p + '-12-yokus-kayiyor'); await page.waitForTimeout(1800); await ekran(page, p + '-12-yokus-son'); } catch (e) {}
  /* istem: parça seç, gönder */
  try { await ders(page, 'yzk1', 0, 1); const k = page.locator('.ist-k'); const n = await k.count(); for (let j = 0; j < n; j++) { const t = await k.nth(j).textContent(); if (!/Elif|Okulum|Bir şeyler/.test(t)) await k.nth(j).click(); } await page.locator('#lbtn').click(); await page.waitForTimeout(1500); await ekran(page, p + '-11-istem-cevap'); } catch (e) {}
  await page.evaluate(() => { if (L) closeLesson(); });
  /* aralıklı tekrar kartı ve oturum sonu */
  try { await page.evaluate(() => { const b = tkGun(); S.field = 'yazilim'; S.tekrar = Object.assign(S.tekrar || {}, { u1l1: { g: b, a: 0 }, u1l2: { g: b - 1, a: 1 } }); save(); }); await page.reload(); await page.waitForFunction(() => typeof startMode === 'function'); await ekran(page, p + '-04-tekrar-karti'); } catch (e) {}
  /* ders sonu ekranı (tekrar oturumu sonu) */
  try { await page.locator('#path [data-tekrar]').first().click({ timeout: 4000 }); await page.evaluate(async () => { const bekle = ms => new Promise(r => setTimeout(r, ms)); let adim = 0;
      while (L && L.state !== 'end' && adim++ < 200) { if (L.state === 'q' && L.cur) { const c = L.cur.check; L.cur.ready = () => true; L.cur.check = async () => { try { await c(); } catch (e) {} return { ok: true }; }; } document.querySelector('#lbtn').disabled = false; await mainBtn(); await bekle(5); } });
    await page.waitForTimeout(1200); await ekran(page, p + '-05-ders-sonu'); await page.evaluate(() => { if (L) closeLesson(); }); } catch (e) {}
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

/* Açılış süresi: yavaş telefon gibi işlemci 4 kat yavaşlatılır; hangi betik ne kadar sürüyor ölçülür (ekranlar/acilis.json) */
test('açılış ölçümü', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefon', 'Yalnız telefonda');
  test.setTimeout(180000);
  await hazirla(page, durum);
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const olc = [];
  for (let k = 0; k < 3; k++) {
    await page.goto('index.html');
    await page.waitForFunction(() => typeof startMode === 'function' && document.querySelector('#path .node'));
    olc.push(await page.evaluate(() => { const n = performance.getEntriesByType('navigation')[0];
      const r = performance.getEntriesByType('resource').filter(e => /\.(js|css)$/.test(e.name)).map(e => ({ ad: e.name.split('/').pop(), kb: Math.round((e.encodedBodySize || 0) / 1024) }));
      const uzun = performance.getEntriesByType('longtask') || [];
      return { dcl: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd), yol: Math.round(performance.now()), dosya: r.length, kb: r.reduce((a, b) => a + b.kb, 0) }; }));
  }
  /* betik başına çalışma süresi: her betiği ayrı ölç */
  const prof = await page.evaluate(async () => { const out = []; for (const s of [...document.scripts].filter(s => s.src)) { const t = performance.now(); const r = await fetch(s.src); const x = await r.text(); try { new Function(x); } catch (e) {} out.push([s.src.split('/').pop(), Math.round(performance.now() - t), Math.round(x.length / 1024)]); } return out.sort((a, b) => b[1] - a[1]).slice(0, 15); });
  fs.mkdirSync(DIR, { recursive: true }); fs.writeFileSync(path.join(DIR, 'acilis.json'), JSON.stringify({ olc, prof }, null, 1));
});
