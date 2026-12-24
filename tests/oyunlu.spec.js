/* Oyunlu dersler: sahneler, kod izleme, onarma ve uyarlanan zorluk. Kurallar: docs/oyunlu-ders-rehberi.md */
const { test, expect } = require('@playwright/test');
const { hazirla, ac, hataYok } = require('./yardimci');
const DILIM = 6;
const HAREKETSIZ = p => p.emulateMedia({ reducedMotion: 'no-preference' });

/* Her sahnenin her basamağı kendi çözümüyle, gerçek dokunma işlevinden geçerek biter */
for (let d = 0; d < DILIM; d++) test(`ileri sahneler çözülüyor (${d + 1}/${DILIM})`, async ({ page }) => {
  const hatalar = await hazirla(page); await HAREKETSIZ(page); await ac(page);
  const liste = await page.evaluate(([d, n]) => { const r = [], gor = new Set();
    U.filter(u => !u.ilk).forEach(u => u.lessons.forEach(l => l.ex.forEach((e, i) => { if (!['oyna', 'yerlestir', 'bagla'].includes(e.t)) return;
      (e.sv || [null]).forEach((_, s) => { const k = e.t === 'bagla' || e.t === 'yerlestir' ? l.id + i : e.sahne + s; if (gor.has(k) || e.t !== 'oyna' && i % 3) return; gor.add(k); r.push([l.id, i, e.sv ? s : null]); }); }))); return r.filter((_, i) => i % n === d); }, [d, DILIM]);
  expect(liste.length).toBeGreaterThan(5);
  for (const [id, i, s] of liste) {
    const ks = await page.evaluate(([id, i, s]) => { if (L) closeLesson(); const e = Object.assign({}, ALL_LESSONS.find(l => l.id === id).ex[i], { boss: false }); if (s != null) { Object.assign(e, e.sv[s]); delete e.sv; }
      const sahne = e.t === 'oyna' ? e.sahne : '_' + e.t; window._e = e; startMode('preview', { lesson: { id: 'x', title: 'x', ex: [e] } }); return OYN[sahne].coz(Object.assign({}, e, { sahne })); }, [id, i, s]);
    for (const k of ks) {
      await page.waitForFunction(k => L.state === 'fb' || (n => n && n.getAttribute('aria-disabled') !== 'true' && !n.hasAttribute('data-kapali'))(document.querySelector(`#lesson .ia-c [data-k="${k}"]`)), k, { timeout: 15000 }).catch(() => { throw new Error(`${id} #${i}: ${k} sahnede yok`); });
      await page.locator(`#lesson .ia-c [data-k="${k}"]`).first().focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(60);
      await page.waitForFunction(() => L.state === 'fb' || !(IA_ST.get(window._e) || { st: {} }).st.mesgul, null, { timeout: 15000 });
    }
    await page.waitForFunction(() => L && L.state === 'fb' && L.lastOk, null, { timeout: 15000 }).catch(() => { throw new Error(`${id} #${i} basamak ${s} bitmedi`); });
  }
  hataYok(hatalar);
});

test('kod izleme ve onarma: yanlışta öğretici ipucu, sonunda doğru', async ({ page }) => {
  const hatalar = await hazirla(page); await ac(page);
  await page.evaluate(() => startMode('preview', { lesson: { id: 'x', title: 'x', ex: [{ t: 'iz', q: 'Ekranı bul', code: 'a = 2\nprint(a + 3)', tip: 'Topla.', neden: '2 + 3 = 5', adim: [{ s: 0, k: 'a', v: '2', oto: 1 }, { s: 1, k: 'ekran', v: '5', y: ['23'], ip: 'İki sayıyı topla.' }] }, { t: 'tamir', q: 'Onar', kod: 'print("A")\nprint("X")', hata: 1, sec: ['print("B")', 'print("C")'], cikti: ['A', 'B'], tip: 'B lazım.' }] } }));
  await page.locator('.izo', { hasText: '23' }).click(); await expect(page.locator('.iz-q')).toHaveText('İki sayıyı topla.');
  await page.locator('.izo', { hasText: /^5$/ }).click(); await page.waitForFunction(() => L.cur.ready());
  if (await page.evaluate(() => L.state === 'q')) await page.locator('#lbtn').click();
  await page.waitForFunction(() => L.state === 'fb' && L.lastOk); await page.locator('#lbtn').click();
  await page.locator('button.izs[data-s="0"]').click(); await expect(page.locator('.iz-q')).toHaveClass(/bad/);
  await page.locator('button.izs[data-s="1"]').click(); await page.locator('.izo[data-j="0"]').click(); await expect(page.locator('.ize')).toContainText('B');
  hataYok(hatalar);
});

test('zorluk başarıya göre seçilir: başlangıçta orta, başarıda zor, zorlanınca kolay, tekrarda bir basamak iner', async ({ page }) => {
  const hatalar = await hazirla(page); await ac(page);
  const s = await page.evaluate(() => { const l = ALL_LESSONS.find(l => l.id === 'mk08'), i = l.ex.findIndex(e => e.sv), e = l.ex[i], k = adaptiveKey(l), out = {};
    for (const [ad, h] of [['yeni', []], ['iyi', [1, 1, 1, 1]], ['zor', [0, 0, .5, 0]]]) { S.adaptive = { [k]: h }; startMode('lesson', { lesson: l }); L.queue = [e]; L.state = 'q'; showEx(); out[ad] = L.cur.ex._sv;
      if (ad === 'iyi') { L.first.add(e); showEx(); out.tekrar = L.cur.ex._sv; } closeLesson(); }
    return out; });
  expect(s).toEqual({ yeni: 1, iyi: 2, zor: 0, tekrar: 1 });
  hataYok(hatalar);
});

test('sahnede yanlış deneme nedenini söyler, öğrenci aynı soruda yeniden dener', async ({ page }) => {
  const hatalar = await hazirla(page); await HAREKETSIZ(page); await ac(page);
  await page.evaluate(() => startMode('preview', { lesson: { id: 'x', title: 'x', ex: [{ t: 'oyna', sahne: 'turla', q: 'Işıkları doldur', motor: 10, cikis: 20, hedef: 2, tip: 'Bir tur dene.', neden: 'Dişler eşit sayıda geçer.' }] } }));
  const bas = k => page.evaluate(k => { const n = document.querySelector(`#lesson [data-k="${k}"]`); n.focus(); n.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); }, k);
  await bas('bir'); await expect(page.locator('#lesson')).toContainText('yarım tur', { timeout: 6000 }); expect(await page.evaluate(() => L.cur.miss || 0)).toBe(0);
  await bas('art'); await bas('git'); await expect(page.locator('#lesson')).toContainText('Biraz daha döndürmelisin', { timeout: 6000 });
  for (const k of ['art', 'art', 'art', 'git']) await bas(k);
  await page.waitForFunction(() => L.state === 'fb' && L.lastOk, null, { timeout: 8000 }); await expect(page.locator('#fb')).toContainText('Dişler eşit sayıda geçer.');
  hataYok(hatalar);
});

test('eski yanlış kayıtları bir kez temizlenir, İlk Adım kayıtları kalır', async ({ page }) => {
  const hatalar = await hazirla(page, { wrong: { 'mk01-3': 1, 'mi1-1': 1 }, done: { mk01: 1 } }); await ac(page);
  expect(await page.evaluate(() => [Object.keys(S.wrong), S.done.mk01])).toEqual([['mi1-1'], 1]);
  await page.evaluate(() => { S.wrong['mk01-2'] = 1; save(); }); await page.reload(); await page.waitForFunction(() => typeof S !== 'undefined' && typeof startMode === 'function');
  expect(await page.evaluate(() => Object.keys(S.wrong).sort())).toEqual(['mi1-1', 'mk01-2']);
  hataYok(hatalar);
});
