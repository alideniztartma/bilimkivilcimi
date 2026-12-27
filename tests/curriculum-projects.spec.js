/* Yeni mini projeler ve sınır durumları için veri/oyun regresyonu. */
const { test, expect } = require('@playwright/test');
const { hazirla, ac, hataYok } = require('./yardimci');

test('Harçlık projesinin üç seviyesinde tek doğru kod bulunur', async ({ page }) => {
  const hatalar = await hazirla(page); await ac(page);
  const accepted = await page.evaluate(() => {
    const ex = ALL_LESSONS.find(l => l.id === 'u5l5').ex.find(e => e.boss);
    return ex.sv.map(v => {
      const e = Object.assign({}, ex, v);
      const combinations = e.sec.reduce((a, sec) => a.flatMap(x => sec.map(y => x.concat(y))), [[]]);
      return combinations.filter(options => {
        const code = e.kod.replace(/\{(\d)\}/g, (_, i) => options[+i]);
        return EXT.kod._t.judge(EXT.kod._t.run(code, e.dil, {}), e.hedef).ok;
      });
    });
  });
  expect(accepted).toEqual([[['-']], [['>=']], [['+', '-']]]);
  hataYok(hatalar);
});

test('Saat kulesi ve yıldız panosu projeleri her seviyede oynanıp bitirilebilir', async ({ page }) => {
  const hatalar = await hazirla(page); await page.emulateMedia({ reducedMotion: 'no-preference' }); await ac(page);
  for (const id of ['mkg3', 'ekg5']) for (let s = 0; s < 3; s++) {
    const steps = await page.evaluate(([id, s]) => {
      if (L) closeLesson();
      const base = ALL_LESSONS.find(l => l.id === id).ex.find(e => e.boss);
      const e = Object.assign({}, base, base.sv[s], { boss: false });
      delete e.sv; window._project = e;
      startMode('preview', { lesson: { id: 'x', title: 'Mini proje', ex: [e] } });
      return OYN[e.sahne].coz(e);
    }, [id, s]);
    for (const k of steps) {
      const loc = page.locator(`#lesson .ia-c [data-k="${k}"]`).first();
      await loc.focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(60);
      await page.waitForFunction(() => L.state === 'fb' || !(IA_ST.get(window._project) || { st: {} }).st.mesgul, null, { timeout: 15000 });
    }
    await page.waitForFunction(() => L && L.state === 'fb' && L.lastOk, null, { timeout: 15000 });
  }
  hataYok(hatalar);
});
