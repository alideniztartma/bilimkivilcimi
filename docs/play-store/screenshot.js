// Play Store telefon ekran görüntüleri (1080x1920) alır.
// Kullanım (depo kökünden):
//   python3 -m http.server 8103 &
//   NODE_PATH=$(npm root -g) node docs/play-store/screenshot.js        # ya da: npm i playwright && node docs/play-store/screenshot.js
//   kill %1
// Ortam değişkenleri: BASE (varsayılan http://localhost:8103), LAB (laboratuvar oyunu kimliği, varsayılan sarkac)
// Çıktı: docs/play-store/screenshots/*.png. Veri kimseye gönderilmez (anonim istatistik kapalı tohumlanır).
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const BASE = process.env.BASE || 'http://localhost:8103';
const LAB = process.env.LAB || 'sarkac';
const OUT = path.join(__dirname, 'screenshots');
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: { width: 360, height: 640 },   // 360 x 640 @3 = tam 1080x1920
    deviceScaleFactor: 3,
    isMobile: true, hasTouch: true, locale: 'tr-TR', reducedMotion: 'reduce', colorScheme: 'light',
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.error('SAYFA HATASI:', e.message));
  // Tanışma ekranını geçmiş, adsız istatistiği kapalı örnek bir öğrenci
  await page.addInitScript(() => {
    localStorage.setItem('bk-duo-v1', JSON.stringify({ v: 1, onb: true, share: false, name: 'Elif', goal: 20, field: 'yazilim',
      streak: 6, best: 6, xp: 180, gems: 85, lessons: 3, notifAsked: true, widgetAsked: true }));
  });
  await page.goto(BASE + '/index.html');
  await page.waitForFunction(() => typeof S !== 'undefined' && document.querySelector('.node'), null, { timeout: 15000 });
  // Tanışma yine de açıldıysa geç
  for (let i = 0; i < 30 && (await page.$('#onb')); i++) {
    const b = await page.$('#onb [data-onext]:not([disabled])'); if (b) await b.click(); else await page.waitForTimeout(400);
  }
  await page.evaluate(() => {
    ['u1l1', 'u1l2', 'u1l3'].forEach((k) => { S.done[k] = 3; });
    S.lastDay = dkey(); S.days = [dkey()]; S.lessons = 3; save(); renderAll();
  });

  const shot = async (name) => {
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT, name + '.png'), clip: { x: 0, y: 0, width: 360, height: 640 } });
    console.log('tamam', name);
  };
  const go = async (hash) => { await page.evaluate((h) => { location.hash = h; }, hash); await page.waitForTimeout(600); };

  // 1. Ders yolu
  await go('#ogren'); await page.evaluate(() => scrollTo(0, 0)); await shot('01-ders-yolu');
  // 2. Ders içi soru (düğmeye dokun, açılan "Başla" kartına bas, bilgi ekranlarını geç, ilk seçenekli soruda dur)
  await page.evaluate(() => document.querySelector('.node.cur').click());
  await page.waitForSelector('[data-start]', { timeout: 8000 });
  await page.evaluate(() => document.querySelector('[data-start]').click());
  await page.waitForFunction(() => !document.querySelector('#lesson').hidden, null, { timeout: 8000 });
  for (let i = 0; i < 8 && !(await page.$('#lbody .opt')); i++) {
    await page.evaluate(() => document.querySelector('#lbtn').click()); await page.waitForTimeout(500);
  }
  await shot('02-ders-sorusu');
  await page.evaluate(() => closeLesson());
  await page.waitForTimeout(400);
  // 3. Laboratuvar listesi
  await go('#lab'); await shot('03-laboratuvar');
  // 4. Laboratuvar oyunu
  await go('#lab-' + LAB); await page.waitForTimeout(800); await shot('04-laboratuvar-oyunu');
  // 5. Anka'nın yuvası
  await go('#yuva'); await page.waitForTimeout(600); await shot('05-ankanin-yuvasi');
  // 6. Profil
  await go('#profil'); await shot('06-profil');
  // Ekler
  await go('#gorevler'); await shot('07-gorevler');

  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
