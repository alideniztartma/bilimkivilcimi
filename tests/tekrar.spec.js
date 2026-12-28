/* Aralıklı tekrar: biten ders sonra geri gelir, bilinen dersin arası açılır, yanlışlı ders yarın gelir. */
const { test, expect } = require('@playwright/test');
const { hazirla, ac, hataYok } = require('./yardimci');

test('biten ders tekrar planına girer, günü gelince kart çıkar ve oturum arayı açar', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test' }); await ac(page);
  const r = await page.evaluate(async () => {
    const out = {}; const b = tkGun();
    S.done = { u1l1: 1 }; S.tekrar = {}; tkPlanla('u1l1'); out.plan = { ...S.tekrar.u1l1 };
    out.bugunYok = tkVadesi().length;
    S.tekrar.u1l1.g = b - 1; S.done.u1l2 = 1; S.tekrar.u1l2 = { g: b, a: 2 }; S.done.u2l1 = 1; S.tekrar.u2l1 = { g: b + 5, a: 0 };
    out.vadeli = tkVadesi().map(l => l.id);
    renderPath(); out.kart = !!document.querySelector('#path [data-tekrar]');
    const t = tkSorular(); out.soru = t.ex.length; out.ids = t.ids;
    out.hepsi = t.ex.every(e => ['u1l1', 'u1l2'].includes(tkDersOf(e)));
    /* u1l2'den bir soru ilk denemede yanlış */
    const yanlis = new Set([t.ex.find(e => tkDersOf(e) === 'u1l2')].filter(Boolean));
    tkBitir(t.ids, yanlis);
    out.sonra = { u1l1: S.tekrar.u1l1, u1l2: S.tekrar.u1l2, b };
    renderPath(); out.kartKalmadi = !document.querySelector('#path [data-tekrar]');
    return out;
  });
  expect(r.plan.a).toBe(0); expect(r.bugunYok).toBe(0);
  expect(r.vadeli).toEqual(['u1l1', 'u1l2']);
  expect(r.kart).toBe(true); expect(r.soru).toBeGreaterThan(2); expect(r.hepsi).toBe(true);
  expect(r.sonra.u1l1).toEqual({ g: r.sonra.b + 3, a: 1 });
  expect(r.sonra.u1l2.g).toBe(r.sonra.b + 1); expect(r.sonra.u1l2.a).toBe(1);
  expect(r.kartKalmadi).toBe(true);
  hataYok(hatalar);
});

test('kartla başlayan tekrar oturumu baştan sona biter ve özet verir', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test', done: { u1l1: 1, u1l2: 1 } }); await ac(page);
  await page.evaluate(() => { const b = tkGun(); S.tekrar = { u1l1: { g: b, a: 0 }, u1l2: { g: b - 2, a: 1 } }; renderPath(); });
  await page.locator('#path [data-tekrar]').click();
  const r = await page.evaluate(async () => {
    const bekle = ms => new Promise(r => setTimeout(r, ms)); let adim = 0;
    while (L && adim++ < 200) {
      if (L.state === 'q' && L.cur) { const c = L.cur.check; L.cur.ready = () => true; L.cur.check = async () => { try { await c(); } catch (e) {} return { ok: true }; }; }
      if (L.state === 'end') { const t = document.querySelector('#lbody').textContent; if (L.endStep) L.endStep(); await bekle(20); if (L) closeLesson(); return { t, tk: S.tekrar }; }
      document.querySelector('#lbtn').disabled = false; await mainBtn(); await bekle(2);
    }
    return { t: 'bitmedi' };
  });
  expect(r.t).toContain('Tekrar tamamlandı');
  expect(r.tk.u1l1.a).toBe(1); expect(r.tk.u1l2.a).toBe(2);
  hataYok(hatalar);
});

test('eski ilerleme yığılmaz: biten dersler önümüzdeki günlere dağıtılır', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test', done: { u1l1: 1, u1l2: 1, u1l3: 1, u1l4: 1, mk01: 1, ek01: 1, u2l1: 1 } }); await ac(page);
  const r = await page.evaluate(() => { const b = tkGun(); return { bugun: tkVadesi().length, gunler: Object.values(S.tekrar).map(e => e.g - b) }; });
  expect(r.bugun).toBe(0);
  /* plan cihazda kalır: yeniden açılışta aynı günler */
  await page.reload(); await page.waitForFunction(() => typeof tkGun === 'function');
  const r2 = await page.evaluate(() => { const b = tkGun(); return Object.values(S.tekrar).map(e => e.g - b); });
  expect(r2).toEqual(r.gunler);
  expect(Math.min(...r.gunler)).toBe(1); expect(Math.max(...r.gunler)).toBeLessThanOrEqual(6);
  hataYok(hatalar);
});

test('kart ekranda değilken sol altta Tekrar düğmesi çıkar ve tekrarı başlatır', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test', done: { u1l1: 1, u1l2: 1, u1l3: 1, u1l4: 1, u1l5: 1, u2l1: 1, u2l2: 1 } }); await ac(page);
  await page.evaluate(() => { const b = tkGun(); S.tekrar = { u1l1: { g: b, a: 0 } }; save(); renderPath(); });
  await page.evaluate(() => document.querySelector('#path .node.cur').scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(300);
  const ust = await page.evaluate(() => { const r = document.querySelector('#path .tkart').getBoundingClientRect(); return r.bottom; });
  const d = page.locator('#tkPill');
  if (ust < 90) { await expect(d).toBeVisible(); await expect(d).toContainText('1'); await d.click(); await expect(page.locator('#lesson')).toBeVisible(); expect(await page.evaluate(() => !!(L && L.tekrar))).toBe(true); }
  else { await expect(d).toBeHidden(); }
  await page.evaluate(() => { if (L) closeLesson(); location.hash = '#profil'; }); await page.waitForTimeout(200);
  await expect(d).toBeHidden();
  hataYok(hatalar);
});

test('profilde Hafızadaki ders sayısı ve bugün bekleyen tekrar görünür', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test', done: { u1l1: 1, u1l2: 1, u1l3: 1 } }); await ac(page);
  await page.evaluate(() => { const b = tkGun(); S.tekrar = { u1l1: { g: b + 7, a: 2 }, u1l2: { g: b, a: 1 }, u1l3: { g: b + 3, a: 1 } }; save(); });
  await ac(page, 'profil');
  const k = page.locator('.tile-hafiza');
  await expect(k).toBeVisible();
  await expect(k).toContainText('1/3');
  await expect(k).toContainText('1 ders bugün tekrar bekliyor');
  hataYok(hatalar);
});
