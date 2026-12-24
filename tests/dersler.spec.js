/* Ders verisi ve ders akışı testleri */
const { test, expect } = require('@playwright/test');
const { hazirla, ac, dogrulayiciEkle, hataYok } = require('./yardimci');

test('ders verisi tutarlı: cevap anahtarları, şıklar, eşleştirmeler, robot bulmacaları', async ({ page }) => {
  const hatalar = await hazirla(page); await ac(page); await dogrulayiciEkle(page);
  const sorunlar = await page.evaluate(() => bkDogrula());
  expect(sorunlar, sorunlar.join('\n')).toEqual([]);
  hataYok(hatalar);
});

test('her alıştırma hatasız açılıyor', async ({ page }) => {
  const hatalar = await hazirla(page); await ac(page);
  const sonuc = await page.evaluate(async () => {
    const bozuk = []; let n = 0;
    for (const l of ALL_LESSONS) {
      startMode('preview', { lesson: l });
      for (const ex of l.ex) { n++;
        try { (L.bossSeen = L.bossSeen || new Set()).add(ex); L.queue = [ex]; L.state = 'q'; showEx(); if (L.cur.ex !== ex && L.cur.ex.id !== ex.id) throw new Error('alıştırma açılmadı'); L.cur.ready(); } catch (e) { bozuk.push(l.id + ' ' + ex.t + ': ' + e.message); } }
      closeLesson();
    }
    return { n, bozuk };
  });
  expect(sonuc.n).toBeGreaterThan(400);
  expect(sonuc.bozuk, sonuc.bozuk.join('\n')).toEqual([]);
  hataYok(hatalar);
});

test('doğru cevap ekranda seçilince doğru sayılıyor', async ({ page }) => {
  const hatalar = await hazirla(page); await ac(page);
  const sonuc = await page.evaluate(async () => {
    const yanlis = []; let n = 0;
    for (const l of ALL_LESSONS) {
      startMode('preview', { lesson: l });
      for (const ex0 of l.ex) {
        (L.bossSeen = L.bossSeen || new Set()).add(ex0); /* "Büyük meydan okuma" ara ekranını atla */
        L.queue = [ex0]; L.state = 'q'; showEx();
        const o = L.cur, ex = o.ex, el = o.el;
        try {
          if (ex.t === 'mc') el.querySelector(`.opt[data-i="${ex.a}"]`).click();
          else if (ex.t === 'fill') el.querySelector(`.chip[data-i="${ex.a}"]`).click();
          else if (ex.t === 'line') el.querySelector(`.lr[data-i="${ex.a[0]}"]`).click();
          else if (ex.t === 'spot') el.querySelector(`.spot[data-i="${ex.a}"]`).click();
          else if (ex.t === 'sec') el.querySelector(`.ia-kart[data-i="${ex.a}"]`).click();
          else if (ex.t === 'type') { const inp = el.querySelector('input'); inp.value = ex.a[0]; inp.dispatchEvent(new Event('input')); }
          else if (ex.t === 'order') for (let i = 0; i < ex.items.length; i++) { const b = [...el.querySelectorAll('.bank [data-w="b"]')].find(b => +b.dataset.i === i && !b.classList.contains('gone')); if (!b) throw new Error((i + 1) + '. parça bulunamadı'); b.click(); }
          else continue;
          n++;
          if (!o.ready()) { yanlis.push(l.id + ' ' + ex.t + ': cevap seçildi ama "Kontrol et" açılmadı'); continue; }
          const r = await o.check();
          if (!r.ok) yanlis.push(l.id + ' ' + ex.t + ': doğru cevap yanlış sayıldı → ' + (ex.q || '').slice(0, 80));
        } catch (e) { yanlis.push(l.id + ' ' + ex.t + ': ' + e.message); }
      }
      closeLesson();
    }
    return { n, yanlis };
  });
  expect(sonuc.n).toBeGreaterThan(200);
  expect(sonuc.yanlis, sonuc.yanlis.join('\n')).toEqual([]);
  hataYok(hatalar);
});

test('bütün dersler, kupa sınavları ve tekrar modları baştan sona bitirilebiliyor', async ({ page }) => {
  test.setTimeout(420000); /* 26 ünite, 110 ders: yavaş bilgisayarda birkaç dakika */
  const hatalar = await hazirla(page, { name: 'Test' }); await ac(page);
  const sonuc = await page.evaluate(async () => {
    const sorun = []; const bekle = ms => new Promise(r => setTimeout(r, ms));
    async function oyna(mod, o) {
      startMode(mod, o); let adim = 0;
      while (L && adim++ < 250) {
        if (L.state === 'q' && L.cur) { const c = L.cur.check; L.cur.ready = () => true; L.cur.check = async () => { try { await c(); } catch (e) {} return { ok: true }; }; }
        if (L.state === 'end') { if (L.endStep) L.endStep(); await bekle(20); if (L) closeLesson(); break; }
        $('#lbtn').disabled = false; await mainBtn(); await bekle(2);
      }
      if (L) { sorun.push(mod + ' bitmedi (durum: ' + L.state + ')'); closeLesson(); }
      if (!$('#modal').hidden) closeModal();
    }
    for (const f of FIELDS) { S.field = f.id;
      for (const l of ALL_LESSONS.filter(l => l.field === f.id)) { S.hearts = 5; await oyna('lesson', { lesson: l }); if (!S.done[l.id]) sorun.push('ders bitmedi: ' + l.id); } }
    for (let ui = 0; ui < U.length; ui++) await oyna('exam', { ui });
    await oyna('practice', {}); await oyna('mistakes', {}); await oyna('daily', {});
    return { sorun, ders: Object.keys(S.done).length, toplam: ALL_LESSONS.length };
  });
  expect(sonuc.sorun, sonuc.sorun.join('\n')).toEqual([]);
  expect(sonuc.ders).toBe(sonuc.toplam);
  hataYok(hatalar);
});

test('kalpler bitince ders durur ve uyarı açılır', async ({ page }) => {
  const hatalar = await hazirla(page); await ac(page);
  const acik = await page.evaluate(async () => {
    S.hearts = 1; startMode('lesson', { lesson: ALL_LESSONS.filter(l => !l.ilk)[3] });
    for (let g = 0; L && g < 40 && $('#modal').hidden; g++) {
      if (L.state === 'q') { L.cur.ready = () => true; L.cur.check = async () => ({ ok: false, ans: 'x' }); }
      $('#lbtn').disabled = false; await mainBtn(); await new Promise(r => setTimeout(r, 2));
    }
    return !$('#modal').hidden && S.hearts === 0;
  });
  expect(acik).toBe(true);
  hataYok(hatalar);
});

test('seviye sınavı: güvenlik dersini bitirmiş öğrenci hep doğruysa bütün üniteleri geçer, hep yanlışsa baştan başlar', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test' }); await ac(page);
  const sonuc = await page.evaluate(async () => {
    const bekle = ms => new Promise(r => setTimeout(r, ms)); const out = [];
    async function oyna(ok, field) {
      const safety=ALL_LESSONS.filter(l=>l.field===field&&l.ex.some(e=>e.guvenlik));S.done=Object.fromEntries(safety.map(l=>[l.id,1])); S.field = field; startMode('place', { field }); if (!L) return field + ': başlamadı';
      let adim = 0, baslik = '';
      while (L && adim++ < 300) {
        if (L.state === 'q' && L.cur) { const c = L.cur.check; L.cur.ready = () => true; L.cur.check = async () => { try { await c(); } catch (e) {} return { ok }; }; }
        if (L.state === 'end') { baslik = ($('.dsx-h') || {}).textContent; if (L.endStep) L.endStep(); await bekle(20); if (L) closeLesson(); break; }
        $('#lbtn').disabled = false; await mainBtn(); await bekle(2);
      }
      if (L) { closeLesson(); return field + ': bitmedi'; }
      if (!$('#modal').hidden) closeModal();
      const tum = ALL_LESSONS.filter(l => l.field === field).every(l => S.done[l.id]);
      return field + ' ' + ok + ': ' + baslik + ' ' + (ok ? tum : Object.keys(S.done).length-safety.length);
    }
    for (const f of FIELDS) { out.push(await oyna(true, f.id)); out.push(await oyna(false, f.id)); }
    return out;
  });
  for (const f of ['yazilim', 'mekanik', 'elektronik']) {
    expect(sonuc).toContain(f + ' true: Hepsini biliyorsun! true');
    expect(sonuc).toContain(f + ' false: Baştan başlayalım! 0');
  }
  hataYok(hatalar);
});

test('"hangi satır" alıştırmalarında kod satırları tek parça görünüyor', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test' }); await ac(page);
  const bolunen = await page.evaluate(() => {
    const out = [];
    for (const l of ALL_LESSONS) for (const e of l.ex) if (e.t === 'line' && !e.plain) {
      if (L) closeLesson(); startMode('preview', { lesson: { id: 'x', title: 'x', ex: [e] } });
      document.querySelectorAll('.lr').forEach((r, i) => {
        const tek = parseFloat(getComputedStyle(r).lineHeight) || 22;
        if (r.getBoundingClientRect().height > tek * 2 + 24) out.push(e.id + ' #' + (i + 1) + ': ' + e.lines[i]);
      });
    }
    if (L) closeLesson();
    return out;
  });
  expect(bolunen).toEqual([]);
  hataYok(hatalar);
});

test('kaldıraç ve devre alıştırmaları klavyeyle (Enter) hatasız oynanıyor', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test' }); await ac(page);
  for (const [t, sec] of [['lever', '.lvpeg'], ['circuit', '.cslot']]) {
    await page.evaluate(t => { if (L) closeLesson(); const e = ALL_LESSONS.flatMap(l => l.ex).find(e => e.t === t); startMode('preview', { lesson: { id: 'x', title: 'x', ex: [e] } }); }, t);
    await page.waitForTimeout(300);
    await page.locator('#lesson ' + sec).first().focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(200);
  }
  await page.evaluate(() => { if (L) closeLesson(); });
  hataYok(hatalar);
});
