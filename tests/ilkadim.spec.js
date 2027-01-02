/* İlk Adım üniteleri: okuma gerektirmeyen dersler gerçek dokunuşla baştan sona oynanır */
const { test, expect } = require('@playwright/test');
const { hazirla, ac, hataYok, eskiTurler } = require('./yardimci');

const dokun = async (page, k) => {
  const bb = await page.locator(`#lesson .ia-c [data-k="${k}"]`).boundingBox();
  expect(bb, k + ' sahnede yok').toBeTruthy();
  await page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2);
};
const ONIZLE = ([id, i]) => { if (L) closeLesson(); const e = Object.assign({}, ALL_LESSONS.find(l => l.id === id).ex[i], { boss: false }); startMode('preview', { lesson: { id: 'x', title: 'x', ilk: true, ex: [e] } }); };

const PARCA = 4;
for (let p = 0; p < PARCA; p++) test(`bütün sahneler dokunarak çözülüyor (${p + 1}/${PARCA})`, async ({ page }) => {
  const hatalar = await hazirla(page); await ac(page);
  const liste = await page.evaluate(() => ALL_LESSONS.filter(l => l.ilk).flatMap(l => l.ex.map((e, i) => [l.id, i, e.t])).filter(x => x[2] === 'oyna'));
  expect(liste.length).toBeGreaterThan(20);
  for (const [id, i] of liste.filter((x, n) => n % PARCA === p)) {
    await page.evaluate(ONIZLE, [id, i]); await page.waitForTimeout(320); /* adım yandan kayarak girer, yer ölçüsü otursun */
    const { s, ks } = await page.evaluate(() => ({ s: L.cur.ex.sahne, ks: OYN[L.cur.ex.sahne].coz(L.cur.ex) }));
    for (const k of ks) { await dokun(page, k); await page.waitForTimeout({ teker: 1750, dislitak: 1500, tahter: 900 }[s] || 120); await page.waitForFunction(() => { const x = L && L.cur && IA_ST.get(L.cur.ex); return !x || L.state === 'fb' || !x.st.mesgul; }, null, { timeout: 12000 }); }
    await page.waitForFunction(() => L && L.state === 'fb' && L.lastOk, null, { timeout: 15000 }).catch(() => { throw new Error(`${id} #${i} (${s}) bitmedi`); });
  }
  hataYok(hatalar);
});

test('sürükleyerek ve klavyeyle de oynanıyor', async ({ page }) => {
  const hatalar = await hazirla(page); await ac(page);
  await page.evaluate(ONIZLE, ['ei1', 0]);
  const bb = await page.locator('#lesson [data-k="pil"]').boundingBox();
  await page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await page.mouse.down();
  await page.mouse.move(bb.x + bb.width / 2 - 20, bb.y - 90, { steps: 6 }); await page.mouse.up();
  await page.waitForFunction(() => L && L.state === 'fb');
  await page.evaluate(ONIZLE, ['ei3', 6]);
  await page.locator('#lesson [data-k="d"]').focus(); await page.keyboard.press('Enter');
  await page.waitForFunction(() => L && L.state === 'fb');
  hataYok(hatalar);
});

test('✓/✗ ve sıralama kartları: doğru cevaplar geçer, çok yanlış geçmez', async ({ page }) => {
  const hatalar = await hazirla(page); await ac(page);
  const oyna = async (ex, dogru) => {
    await page.evaluate(e => { if (L) closeLesson(); startMode('preview', { lesson: { id: 'x', title: 'x', ilk: true, ex: [e] } }); }, ex);
    for (let n = 0; n < 12; n++) {
      if (await page.evaluate(() => L.state === 'fb')) break;
      await page.evaluate(d => { const ex = L.cur.ex, el = L.cur.el;
        if (ex.t === 'evet') { const k = ex.kart.find(k => k[1] === el.querySelector('.ia-evc b').textContent); el.querySelector(`.ia-evb [data-v="${+(d ? k[2] : !k[2])}"]`).click(); }
        else { const kalan = [...el.querySelectorAll('.ia-kart:not(.ok)')].sort((a, b) => a.dataset.i - b.dataset.i); if (!d && kalan.length > 1) kalan[kalan.length - 1].click(); kalan[0].click(); } }, dogru);
      await page.waitForTimeout(1300);
    }
    return page.evaluate(() => L.lastOk);
  };
  const evet = eskiTurler('evet')[0].e, sira = eskiTurler('sira')[0].e;
  expect(await oyna(evet, true)).toBe(true);
  expect(await oyna(evet, false)).toBe(false);
  expect(await oyna(sira, true)).toBe(true);
  hataYok(hatalar);
});

test('yeni başlayan İlk Adım\'dan başlar, kalp kaybetmez; ilerlemiş çocuk geri çekilmez', async ({ page }) => {
  const hatalar = await hazirla(page, { field: 'mekanik', done: { mk01: 1 } }); await ac(page);
  const s = await page.evaluate(async () => {
    const out = { ileri: curLesson('mekanik').id, dugum: nodeState({ k: 'lesson', id: 'mi2', ui: U.findIndex(u => u.id === 'mi0'), l: ALL_LESSONS.find(l => l.id === 'mi2') }) };
    S.done = {}; out.yeni = ['yazilim', 'mekanik', 'elektronik'].map(f => curLesson(f).id).join();
    S.hearts = 0; startMode('lesson', { lesson: ALL_LESSONS.find(l => l.id === 'mi2') }); out.acildi = !!L; S.hearts = 5;
    const e = ALL_LESSONS.filter(l => l.ilk).flatMap(l => l.ex).find(e => e.t === 'sec'); L.queue = [e]; showEx();
    L.cur.el.querySelector(`.ia-kart[data-i="${+!e.a}"]`).click(); await new Promise(r => { const k = () => L.state === 'fb' ? r() : setTimeout(k, 20); k(); }); out.kalp = S.hearts; out.yanlis = L.lastOk; closeLesson(); return out;
  });
  expect(s).toEqual({ ileri: 'mk02', dugum: 'acik', yeni: 'yi1,mi2,ei1', acildi: true, kalp: 5, yanlis: false });
  hataYok(hatalar);
});

test('sesli okuma kapalıyken "gör" kartına dokununca açıklaması yazıyla çıkar', async ({ page }) => {
  const hatalar = await hazirla(page, { tts: false }); await ac(page);
  const yer = await page.evaluate(() => { for (const l of ALL_LESSONS) if (l.ilk) { const i = l.ex.findIndex(e => e.t === 'gor' && e.kart.some(k => k[2])); if (i >= 0) return [l.id, i]; } return null; });
  expect(yer).toBeTruthy();
  await page.evaluate(ONIZLE, yer);
  const kart = page.locator('#lesson .ia-gor .ia-kart').first();
  await expect(kart.locator('.ia-gs')).toBeHidden();
  await kart.click();
  await expect(kart.locator('.ia-gs')).toBeVisible();
  hataYok(hatalar);
});
