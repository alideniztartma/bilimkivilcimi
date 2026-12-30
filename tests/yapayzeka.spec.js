/* Yapay zekâya giriş ünitesi: "ogret" alıştırması gerçekten öğreniyor mu? */
const { test, expect } = require('@playwright/test');
const { hazirla, ac, hataYok } = require('./yardimci');

const OGRET = () => [EXBYID.ornek = { id: 'ornek', t: 'ogret', q: 'Örnekleri seç.', sahne: 'gece', kac: 4, neden: 'Gördü, bildi.' }].filter(e => e.t === 'ogret').map(e => {
  const T = EXT.ogret._t, n = T.SAHNE[e.sahne].ornek.length, k = T.kacSec(e);
  return { id: e.id, n, k, bozuk: !!e.bozuk, sinif: T.SAHNE[e.sahne].ornek.map(o => o.s), coz: T.cozumler(e) };
});

test('her öğretme sorusu çözülebilir ama her seçim doğru değildir', async ({ page }) => {
  const hatalar = await hazirla(page); await ac(page);
  const sorular = await page.evaluate(OGRET);
  expect(sorular.length).toBeGreaterThanOrEqual(1);
  const C = (n, k) => { let c = 1; for (let i = 0; i < k; i++) c = c * (n - i) / (i + 1); return Math.round(c); };
  for (const s of sorular) { expect(s.coz.length, s.id + ' çözülemiyor').toBeGreaterThan(0); expect(s.coz.length, s.id + ' her seçimle geçiliyor').toBeLessThan(C(s.n, s.k)); }
  hataYok(hatalar);
});

test('ayıran robot örneklere göre karar verir: başta geçemez, doğru örneklerle geçer', async ({ page }) => {
  const hatalar = await hazirla(page); await ac(page);
  const sonuc = await page.evaluate(() => { const out = []; let n = 0;
    U.find(u => u.id === 'u9').lessons.forEach(l => l.ex.forEach((e, i) => { if (e.t !== 'oyna' || e.sahne !== 'ayiran') return;
      (e.sv || [{}]).forEach((s, j) => { const x = Object.assign({}, e, s), m = YZK9.ilkMem(x); n++;
        if (m.length && YZK9.gecer(x, m, x.sinir)) out.push(`${l.id} #${i}.${j} hiçbir şey yapmadan geçiyor`);
        if (!OYN.ayiran.coz(x).length) out.push(`${l.id} #${i}.${j} çözülemiyor`); }); }));
    return { n, out }; });
  expect(sonuc.n).toBeGreaterThan(5); expect(sonuc.out).toEqual([]);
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

/* Yapay Zeka 2. ünite: "istem" (sohbet robotuna istek yazma). Bilge'nin cevapları hazırdır, hiçbir şey dışarı gitmez. */
const ISTEM = () => [...ALL_LESSONS.flatMap(l => l.ex), ...U.flatMap(u => u.kupa || [])].filter(e => e.t === 'istem').flatMap(e => (e.sv || [{}]).map((s, k) => {
  const x = Object.assign({}, e, s); delete x.sv; return { id: (e.id || 'kupa') + '.' + k, x, coz: EXT.istem._t.cozum(x) };
}));

test('Yapay Zeka ayrı bir bölüm ve her istek sorusu çözülebilir', async ({ page }) => {
  const hatalar = await hazirla(page); await ac(page);
  const r = await page.evaluate(() => ({ alan: FIELDS.map(f => f.id), uniteler: fieldUnits('yapayzeka').map(x => x.u.id) }));
  expect(r.alan).toContain('yapayzeka');
  expect(r.uniteler).toEqual(['u9', 'yzk', 'yzu']);
  const sorular = await page.evaluate(ISTEM);
  expect(sorular.length).toBeGreaterThanOrEqual(3);
  for (const s of sorular) {
    const sonuc = await page.evaluate(([x, c]) => EXT.istem._t.sonuc(x, c), [s.x, s.coz]);
    expect(sonuc.ok, s.id + ' gerekli parçalarla geçilmiyor').toBe(true);
    const eksik = await page.evaluate(([x, c]) => EXT.istem._t.sonuc(x, c.slice(1)), [s.x, s.coz]);
    expect(eksik.ok, s.id + ' eksik istekle geçiliyor').toBe(false);
    const fazla = s.x.parca.findIndex(p => p.y);
    if (fazla >= 0) expect((await page.evaluate(([x, c]) => EXT.istem._t.sonuc(x, c), [s.x, s.coz.concat(fazla)])).ok, s.id + ' kişisel bilgiyle geçiliyor').toBe(false);
  }
  hataYok(hatalar);
});

test('istek sorusu: parçalara dokunup gönderince Bilge cevap verir, eksik istekte nedenini söyler', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test' }); await page.emulateMedia({ reducedMotion: 'reduce' }); await ac(page);
  const s = (await page.evaluate(ISTEM)).find(s => s.id.endsWith('.1'));
  for (const [sec, bekle] of [[s.coz, 'ok'], [s.coz.slice(1), 'bad']]) {
    await page.evaluate(id => { if (L) closeLesson(); startMode('preview', { lesson: { id: 'x', title: 'x', ex: [EXBYID[id]] } }); }, s.id.replace(/\.\d+$/, ''));
    await expect(page.locator('#lbtn')).toBeDisabled();
    for (const i of sec) await page.locator(`.ist-k[data-i="${i}"]`).click();
    await page.locator('#lbtn').click();
    await expect(page.locator('#lfoot')).toHaveClass(new RegExp('\\b' + bekle + '\\b'));
    await expect(page.locator('.ist-bot')).toBeVisible();
  }
  await page.evaluate(() => { if (L) closeLesson(); });
  hataYok(hatalar);
});
