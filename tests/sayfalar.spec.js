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

test('klavye: pencere ve ders odağı kendi içinde tutar', async ({ page }, info) => {
  test.skip(info.project.name !== 'masaustu', 'Klavye masaüstünde denenir');
  const hatalar = await hazirla(page, { done: { u1l1: 2 } });
  await ac(page);
  const odak = () => page.evaluate(() => { const a = document.activeElement; return a.closest('#mbox') ? 'pencere' : a.closest('#lesson') ? 'ders' : a.closest('.guide') ? 'rehber' : 'baska'; });
  /* Pencere: Tab içeride döner, Escape ile kapanınca odak açan düğmeye döner */
  await page.focus('[data-guide]');
  await page.keyboard.press('Enter');
  await expect(page.locator('#modal')).toBeVisible();
  for (let i = 0; i < 6; i++) { await page.keyboard.press('Tab'); expect(await odak()).toBe('pencere'); }
  await page.keyboard.press('Escape');
  await expect(page.locator('#modal')).toBeHidden();
  expect(await odak()).toBe('rehber');
  /* Ders: arka sayfa devre dışı, Tab dersin içinde kalır; kapanınca arka sayfa geri gelir */
  await page.evaluate(() => startMode('lesson', { lesson: ALL_LESSONS[1] }));
  expect(await page.evaluate(() => document.querySelector('.app').inert)).toBe(true);
  for (let i = 0; i < 4; i++) { await page.keyboard.press('Tab'); expect(await odak()).toBe('ders'); }
  await page.evaluate(() => closeLesson());
  expect(await page.evaluate(() => document.querySelector('.app').inert)).toBe(false);
  hataYok(hatalar);
});

test('uygulamada açılış ekranı, main.js hata verse de kalkar', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefon', 'Bir kez denemek yeter');
  await page.addInitScript(() => { window.__gizle = 0; window.Capacitor = { isNativePlatform: () => true, Plugins: { SplashScreen: { hide: () => { window.__gizle++; return Promise.resolve(); } } } }; });
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.route(/main\.js/, async r => { const res = await r.fetch(); r.fulfill({ response: res, body: 'throw new Error("bozuk");' + await res.text() }); });
  page.on('pageerror', () => {});
  await page.goto('index.html');
  await page.waitForTimeout(1000);
  await expect(page.locator('#boot')).toHaveCount(1);
  await expect(page.locator('#boot')).toHaveCount(0, { timeout: 8000 });
  expect(await page.evaluate(() => window.__gizle)).toBeGreaterThan(0);
});

test('320 px telefonda hiçbir sayfa yana kaymıyor', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefon', 'Bir kez denemek yeter');
  await page.setViewportSize({ width: 320, height: 640 });
  const hatalar = await hazirla(page, { name: 'Abdurrahmanşahverdioğluu', done: { u1l1: 2 }, xp: 12345, gems: 9999, streak: 123 }); await ac(page);
  const sayfalar = await page.evaluate(() => [...new Set(PAGES.map(x => x[0]).concat(['lab', 'defter', 'cizim', 'sozluk', 'ogretmen', 'hakkinda', 'gorevler']))]);
  const tasan = [];
  for (const h of sayfalar) {
    await page.evaluate(h => { location.hash = h; }, h); await page.waitForTimeout(350);
    /* scrollWidth tam sayıya yuvarlanır: yarım piksellik taşma yerelde görünmeyip CI'da 321 çıkıyordu, gerçek kenarlara bakılır */
    const t = await page.evaluate(() => [...document.querySelectorAll('section:not([hidden]) *, #main *')].filter(e => e.getClientRects().length && getComputedStyle(e).position !== 'fixed' && e.getBoundingClientRect().right > 320.05 && !(() => { for (let a = e.parentElement; a && a.id !== 'main' && a !== document.body; a = a.parentElement) if (/auto|scroll|hidden|clip/.test(getComputedStyle(a).overflowX)) return true; return false; })()).slice(-3).map(e => e.tagName + '.' + (e.className.baseVal ?? e.className) + '@' + e.getBoundingClientRect().right.toFixed(2)).join(' '));
    const sw = await page.evaluate(() => Math.max(document.documentElement.scrollWidth, ($('#main') || document.body).scrollWidth));
    if (sw > 320 || t) tasan.push(h + ': ' + sw + ' ' + t);
  }
  expect(tasan).toEqual([]);
  hataYok(hatalar);
});

test('çok eski WebView: boş ekran yerine güncelleme mesajı', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefon', 'Bir kez denemek yeter');
  await hazirla(page, { name: 'Test' }); await ac(page);
  await expect(page.locator('#eski')).toHaveCount(0);
  await page.addInitScript(() => { const o = CSS.supports; CSS.supports = (a, b) => a === 'aspect-ratio' ? false : o.call(CSS, a, b); });
  await page.reload();
  await expect(page.locator('#eski')).toBeVisible();
  await expect(page.locator('#eski')).toContainText('güncelle');
});

test('hazine sandığı hızlı çift dokunuşta ödülü bir kez verir', async ({ page }) => {
  const hatalar = await hazirla(page, { gems: 100, done: { u1l1: 1, u1l2: 1, u1l3: 1, u1l4: 1, u1l5: 1, u1l6: 1 } });
  await ac(page);
  const sandik = page.locator('#path .node.k-chest.ready').first();
  await sandik.scrollIntoViewIfNeeded();
  await sandik.click();
  await expect(page.locator('#mok')).toBeVisible();
  await page.evaluate(() => { const b = document.querySelector('#mok'); b.click(); b.click(); b.click(); });
  await expect(page.locator('#mok2')).toBeVisible();
  expect(await page.evaluate(() => S.gems)).toBe(115);
  hataYok(hatalar);
});

test.describe('yatay telefon (844×390)', () => {
  test.use({ viewport: { width: 844, height: 390 } });
  test('ders, laboratuvar ve yuva oyunu ekrana sığıyor', async ({ page }, info) => {
    test.skip(info.project.name !== 'telefon', 'tek ekran boyutu yeterli');
    const hatalar = await hazirla(page);
    await ac(page, 'ogren');
    /* Robot alıştırması: sahne ve Çalıştır düğmesi görünür alanda */
    await page.evaluate(() => { const l = ALL_LESSONS.find(l => l.id === 'u1l1'); const i = l.ex.findIndex(x => x.sahne === 'iso'); startMode('preview', { lesson: { ...l, ex: [{ ...l.ex[i], boss: false }] } }); });
    await page.waitForTimeout(600);
    const d = await page.evaluate(() => { const g = document.querySelector('#lesson .ia-stage>svg').getBoundingClientRect(), f = document.querySelector('#lfoot').getBoundingClientRect(), b = document.querySelector('#lbtn').getBoundingClientRect(); return { gridBottom: g.bottom, footTop: f.top, btn: b.bottom <= innerHeight }; });
    expect(d.btn).toBe(true);
    expect(d.gridBottom).toBeLessThanOrEqual(d.footTop + 1);
    await page.evaluate(() => closeLesson());
    /* Laboratuvar: deney alanı ekran yüksekliğinin çoğunu alıyor */
    await page.evaluate(() => { location.hash = 'lab-devre'; });
    await page.waitForTimeout(900);
    expect(await page.evaluate(() => document.querySelector('#xpStage').getBoundingClientRect().height)).toBeGreaterThan(300);
    /* Yuva oyunu tam ekran */
    await page.evaluate(() => { location.hash = 'yuva'; });
    await page.waitForTimeout(700);
    await page.evaluate(() => gameOpen('corn'));
    await page.waitForTimeout(700);
    const g = await page.evaluate(() => { const r = document.querySelector('#nGame').getBoundingClientRect(); return [r.top, r.bottom, innerHeight]; });
    expect(g[0]).toBeGreaterThanOrEqual(0); expect(g[1]).toBeLessThanOrEqual(g[2] + 1);
    hataYok(hatalar);
  });
});

test('ders balonu yapışkan ünite başlığının altında kalmıyor', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefon', 'Telefon düzeni');
  const hatalar = await hazirla(page, { name: 'Test', done: { u1l1: 2, u1l2: 2, u1l3: 2, u1l4: 2 } }); await ac(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const n = await page.evaluate(() => document.querySelectorAll('#path .nw').length);
  const kotu = [];
  for (let i = 0; i < Math.min(n, 14); i++) for (const yer of [40, 90, 140, 'ust']) {
    await page.evaluate(([i, yer]) => { closePops(); const w = document.querySelectorAll('#path .nw')[i], r = w.getBoundingClientRect(), sc = document.getElementById('main'); const S = sc.scrollHeight > sc.clientHeight + 5 && getComputedStyle(sc).overflowY !== 'visible' ? sc : window; const mt = document.querySelector('.mtab'), alt = mt && mt.offsetHeight ? mt.getBoundingClientRect().top : innerHeight; S.scrollBy(0, yer === 'ust' ? r.top - 200 : r.bottom - alt + yer); }, [i, yer]);
    await page.waitForTimeout(120);
    await page.evaluate(i => { const w = document.querySelectorAll('#path .nw')[i]; (w.querySelector('button') || w).click(); }, i);
    await page.waitForTimeout(200);
    const v = await page.evaluate(() => { const p = document.querySelector('.pop'); if (!p) return null; const r = p.getBoundingClientRect(); let ust = 0; document.querySelectorAll('.uhead-pin,.mtop').forEach(h => { if (h.offsetHeight && getComputedStyle(h).position === 'sticky') { const q = h.getBoundingClientRect(); if (q.top < innerHeight / 2) ust = Math.max(ust, q.bottom); } }); return r.top < ust - 1 ? Math.round(r.top) + '<' + Math.round(ust) : null; });
    if (v) kotu.push(i + yer + ' ' + v);
  }
  expect(kotu).toEqual([]);
  hataYok(hatalar);
});
