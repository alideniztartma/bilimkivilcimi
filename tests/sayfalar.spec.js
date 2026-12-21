/* Sayfalar, laboratuvar oyunları ve rastgele dokunma testleri */
const { test, expect } = require('@playwright/test');
const { hazirla, ac, hataYok } = require('./yardimci');

test('ilk açılış: tanışma ekranı gelir, konsolda hata yok', async ({ page }) => {
  const hatalar = await hazirla(page, null); await ac(page);
  await expect(page.locator('#onb')).toBeVisible();
  hataYok(hatalar);
});

test('bütün sayfalar hatasız açılıyor', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test', xp: 300, gems: 200 }); await ac(page);
  const sayfalar = await page.evaluate(() => ['ogren', 'yuva', 'atolye', 'gorevler', 'magaza', 'profil', 'cizim', 'sozluk', 'lab', 'ogretmen', 'hakkinda'].concat(EXPS.map(x => 'lab-' + x.id)));
  for (const s of sayfalar) {
    await page.evaluate(h => { location.hash = h; }, s);
    await page.waitForTimeout(250);
    const gorunen = await page.evaluate(() => [...document.querySelectorAll('[data-page]')].filter(x => !x.hidden).map(x => x.dataset.page));
    expect(gorunen.length, s + ' sayfasında hiçbir bölüm görünmüyor').toBe(1);
    if (s.startsWith('lab-')) await expect(page.locator('#xp canvas').first(), s + ' oyunu açılmadı').toBeVisible();
    else expect((await page.locator(`[data-page="${gorunen[0]}"]`).innerHTML()).length, s + ' sayfası boş').toBeGreaterThan(50);
  }
  hataYok(hatalar);
});

test('laboratuvar: her bölüm açılıyor ve dokunmaya dayanıyor', async ({ page }) => {
  const hatalar = await hazirla(page); await ac(page);
  const ids = await page.evaluate(() => EXPS.map(x => [x.id, x.levels.length]));
  for (const [id, n] of ids) {
    await page.evaluate(h => { location.hash = h; }, 'lab-' + id);
    await page.waitForTimeout(300);
    for (let i = 0; i < n; i++) {
      await page.evaluate(i => startLevel(i), i); await page.waitForTimeout(150);
      const box = await page.locator('#xpStage canvas').first().boundingBox();
      if (box) for (let k = 0; k < 4; k++) { const x = box.x + box.width * (k + 1) / 5, y = box.y + box.height * (k % 2 ? .3 : .7);
        await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + 60, y - 40, { steps: 3 }); await page.mouse.up(); }
    }
  }
  hataYok(hatalar);
});

test('rastgele dokunmalar uygulamayı bozmuyor', async ({ page }) => {
  const hatalar = await hazirla(page, { gems: 5000, xp: 900 }); await ac(page, 'yuva');
  let t = 7; const R = () => (t = (t * 9301 + 49297) % 233280) / 233280;
  const SEC = 'button:not([disabled]),a[href^="#"],[role=button],.node,.opt,.chip,canvas';
  for (let i = 0; i < 250; i++) {
    const hedef = await page.evaluate(([sec, r]) => {
      const els = [...document.querySelectorAll(sec)].filter(e => { const b = e.getBoundingClientRect(); return b.width && b.height && b.bottom > 0 && b.top < innerHeight && !e.closest('[hidden]') && !/Yönetici|Yazdır|Sıfırla|Sil/i.test(e.textContent || ''); });
      const e = els[Math.floor(r * els.length)]; if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
    }, [SEC, R()]);
    if (hedef) await page.mouse.click(hedef.x, hedef.y); else await page.keyboard.press('Escape');
    await page.waitForTimeout(40);
  }
  hataYok(hatalar);
});

test('uzaktan duyuru (live.json) Öğren sayfasında görünür ve kapatılabilir', async ({ page }) => {
  const hatalar = await hazirla(page); await ac(page);
  await page.evaluate(() => bkLiveTest({ tema: 'kar', duyuru: { id: 'test-1', baslik: 'Duyuru:', metin: 'Yarın bilim şenliği var!' } }));
  await expect(page.locator('#liveBanner')).toContainText('bilim şenliği');
  await page.locator('#liveBanner .live-ban-x').click();
  await expect(page.locator('#liveBanner')).toHaveCount(0);
  /* Efekt kapandıktan sonra ekran boyutu değişse de hata olmamalı */
  await page.evaluate(() => bkLiveTest({ tema: '' }));
  await page.setViewportSize({ width: 700, height: 500 });
  await page.waitForTimeout(200);
  hataYok(hatalar);
});

test('bozuk kayıtla açılış çökmez, alanlar onarılır', async ({ page }) => {
  const hatalar = await hazirla(page, { done: null, wrong: null, pet: 5, xp: '12', gems: null, day: [] });
  await ac(page, 'ogren');
  for (const h of ['yuva', 'gorevler', 'magaza', 'profil', 'defter', 'ogren']) { await page.evaluate(x => { location.hash = x; }, h); await page.waitForTimeout(200); }
  const s = await page.evaluate(() => ({ done: S.done, wrong: S.wrong, food: S.pet.food, xp: S.xp, gems: S.gems, day: Array.isArray(S.day) }));
  expect(s).toEqual({ done: {}, wrong: {}, food: 70, xp: 0, gems: 50, day: false });
  await expect(page.locator('#path .node').first()).toBeVisible();
  hataYok(hatalar);
});
