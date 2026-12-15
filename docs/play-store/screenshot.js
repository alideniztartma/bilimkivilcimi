// Play Store telefon ekran görüntüleri (1080x2136, oran 2:1'in altında) alır.
// Kullanım (depo kökünden):
//   python3 -m http.server 8103 &
//   NODE_PATH=$(npm root -g) node docs/play-store/screenshot.js        # ya da: npm i playwright && node docs/play-store/screenshot.js
//   kill %1
// Ortam değişkenleri: BASE (varsayılan http://localhost:8103), LAB (laboratuvar oyunu kimliği, varsayılan sarkac)
// 8 görüntü (Play'de ilk 3'ü en çok görülür): ders yolu, canlı devre (boss), tahmin et-gör, kaydırıcılı deney, kutulara ayır, görev kartı, laboratuvar, Anka'nın yuvası. Eskiler silinir.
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
    viewport: { width: 360, height: 712 },   // 360 x 712 @3 = 1080x2136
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
    await page.screenshot({ path: path.join(OUT, name + '.png'), clip: { x: 0, y: 0, width: 360, height: 712 } });
    console.log('tamam', name);
  };
  const go = async (hash) => { await page.evaluate((h) => { location.hash = h; }, hash); await page.waitForTimeout(600); };

  // Eski görüntüleri sil: Play en çok 8 telefon görüntüsü kabul eder, liste her seferinde baştan üretilir
  fs.readdirSync(OUT).filter((f) => f.endsWith('.png')).forEach((f) => fs.unlinkSync(path.join(OUT, f)));
  const ex = (id, i) => `ALL_LESSONS.find(l=>l.id==='${id}').ex[${i}]`;
  const lessonUntil = async (id, until) => { // dersi gerçek akışla aç; görev kartını geç, ilgili alıştırmada dur
    await page.evaluate((id) => { S.hearts = 5; startMode('lesson', { lesson: ALL_LESSONS.find((l) => l.id === id) }); }, id);
    await page.waitForTimeout(400);
    for (let i = 0; i < 30 && !(await page.evaluate(until)); i++) {
      await page.evaluate(() => { if (L.state === 'moment') document.querySelector('#lbody .moment').click(); else if (L.state === 'q' && L.queue[0].t !== 'info') advance(true); else document.querySelector('#lbtn').click(); });
      await page.waitForTimeout(250);
    }
  };
  const close = async () => { await page.evaluate(() => { if (L) closeLesson(); }); await page.waitForTimeout(300); };

  // 1. Ders yolu
  await go('#ogren'); await page.evaluate(() => scrollTo(0, 0)); await shot('01-ders-yolu');
  // 6. Görev kartı: her ders kısa bir hikâyeyle başlar (Elektronik · Seri Devreler)
  await page.evaluate(() => { S.hearts = 5; startMode('lesson', { lesson: ALL_LESSONS.find((l) => l.id === 'ek05') }); });
  await shot('06-gorev-karti'); await close();
  // 2. Canlı devre: büyük meydan okuma (paralel 3 kol). Anahtarlar kapatılır, motor döner, zil çalar
  await lessonUntil('ek09', () => L.state === 'q' && L.queue[0].boss);
  for (const h of [0, 1, 2, 3]) await page.evaluate((h) => document.querySelector(`#lbody .xk-hit[data-h="${h}"]`).click(), h);
  await page.evaluate(() => document.querySelector('#lbody').scrollTo(0, 0));
  await shot('02-devre-kur'); await close();
  // 4. Kaydırıcılı deney: dişli oranı (Mekanik · Dişli Oranı)
  await lessonUntil('mk08', () => L.state === 'q' && L.queue[0].t === 'kaydir');
  await page.evaluate(() => { const r = document.querySelector('#lbody .xk-rg'); r.value = 40; r.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.evaluate(() => document.querySelector('#lbody').scrollTo(0, 0));
  await shot('04-kaydirici-deney'); await close();
  // 5. Kutulara ayır: girdi, işlem, çıktı (Yazılım · Program nasıl çalışır?)
  await lessonUntil('yz1', () => L.state === 'q' && L.queue[0].t === 'ayir');
  await page.evaluate(() => { const G = L.queue[0].ogeler; [0, 2, 4].forEach((i) => { document.querySelector(`#lbody .xk-chip[data-i="${i}"]`).click(); document.querySelector(`#lbody .xk-bin[data-b="${G[i][1]}"]`).click(); }); });
  await page.evaluate(() => document.querySelector('#lbody').scrollTo(0, 0));
  await shot('05-kutulara-ayir'); await close();
  // 3. Önce tahmin et, sonra gör (Elektronik · Paralel Devreler)
  await lessonUntil('ek06', () => L.state === 'q' && L.queue[0].t === 'tahmin');
  await page.evaluate(() => { document.querySelector(`#lbody .opt[data-i="${L.queue[0].a}"]`).click(); document.querySelector('#lbtn').click(); });
  await page.waitForTimeout(1800);
  await page.evaluate(() => { const b = document.querySelector('#lbody'); b.scrollTo(0, b.scrollHeight); });
  await shot('03-tahmin-et-gor'); await close();
  // 7. Laboratuvar oyunu
  await go('#lab-' + LAB); await page.waitForTimeout(800); await shot('07-laboratuvar-oyunu');
  // 8. Anka'nın yuvası
  await go('#yuva'); await page.waitForTimeout(600); await shot('08-ankanin-yuvasi');

  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
