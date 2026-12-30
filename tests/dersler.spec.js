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
          if (ex.t === 'mc' || ex.t === 'tahmin') el.querySelector(`.opt[data-i="${ex.a}"]`).click();
          else if (ex.t === 'fill') el.querySelector(`.chip[data-i="${ex.a}"]`).click();
          else if (ex.t === 'spot') el.querySelector(`.spot[data-i="${ex.a}"]`).click();
          else if (ex.t === 'sec') el.querySelector(`.ia-kart[data-i="${ex.a}"]`).click();
          else if (ex.t === 'tamir') { el.querySelector(`.izs[data-s="${ex.hata}"]`).click(); el.querySelector('.izo[data-j="0"]').click(); }
          else if (ex.t === 'type') { const inp = el.querySelector('input'); inp.value = ex.a[0]; inp.dispatchEvent(new Event('input')); }
          else if (ex.t === 'order') for (let i = 0; i < ex.items.length; i++) { const b = [...el.querySelectorAll('.bank [data-w="b"]')].find(b => +b.dataset.i === i && !b.classList.contains('gone')); if (!b) throw new Error((i + 1) + '. parça bulunamadı'); b.click(); }
          else if (ex.t === 'sor') { el.querySelector(`[data-i="${ex.a}"]`).click(); n++; if (!o.ready()) yanlis.push(l.id + ' sor: cevap seçildi ama düğme açılmadı'); continue; } /* sonucu sahne oynatır; oynayışı aşağıdaki test dener */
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
  expect(sonuc.n).toBeGreaterThan(120);
  expect(sonuc.yanlis, sonuc.yanlis.join('\n')).toEqual([]);
  hataYok(hatalar);
});

/* Alanlar ayrı ayrı ve yan yana oynanır: dersler uzadı, tek testte dakikalar sürüyordu */
for (const parca of ['yazilim', 'mekanik', 'elektronik', 'yapayzeka', 'sınavlar ve tekrar']) test(`bütün dersler baştan sona bitirilebiliyor: ${parca}`, async ({ page }) => {
  test.setTimeout(420000);
  const hatalar = await hazirla(page, { name: 'Test' }); await ac(page);
  const sonuc = await page.evaluate(async parca => {
    const sorun = []; const bekle = ms => new Promise(r => setTimeout(r, ms));
    async function oyna(mod, o) {
      startMode(mod, o); let adim = 0;
      while (L && adim++ < 250) {
        if (L.state === 'q' && L.cur) { const c = L.cur.check, sor = L.cur.ex.t === 'sor'; L.cur.ready = () => true; L.cur.check = async () => { try { const p = c(); if (sor) p.catch(() => {}); else await p; } catch (e) {} return { ok: true }; }; /* sor: sahnenin sonunu bekleme, saniyeler tutuyor */ }
        if (L.state === 'end') { if (L.endStep) L.endStep(); await bekle(20); if (L) closeLesson(); break; }
        L.kilit = false; $('#lbtn').disabled = false; await mainBtn(); await bekle(2);
      }
      if (L) { sorun.push(mod + ' bitmedi (durum: ' + L.state + ')'); closeLesson(); }
      if (!$('#modal').hidden) closeModal();
    }
    const alan = FIELDS.some(f => f.id === parca), dersler = alan ? ALL_LESSONS.filter(l => l.field === parca) : [];
    if (alan) { S.field = parca; if (!dersler.length) sorun.push('ders yok');
      for (const l of dersler) { S.hearts = 5; await oyna('lesson', { lesson: l }); if (!S.done[l.id]) sorun.push('ders bitmedi: ' + l.id); } }
    else { ALL_LESSONS.forEach(l => { S.done[l.id] = 1; }); for (let ui = 0; ui < U.length; ui++) await oyna('exam', { ui });
      await oyna('practice', {}); await oyna('mistakes', {}); await oyna('daily', {}); return { sorun, ders: 0, toplam: 0 }; }
    return { sorun, ders: Object.keys(S.done).length, toplam: dersler.length };
  }, parca);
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
      L.kilit = false; $('#lbtn').disabled = false; await mainBtn(); await new Promise(r => setTimeout(r, 2));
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
        L.kilit = false; $('#lbtn').disabled = false; await mainBtn(); await bekle(2);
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

test('"satırı onar" alıştırmalarında kod satırları ekrana sığıyor', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  const hatalar = await hazirla(page, { name: 'Test' }); await ac(page);
  const { n, bolunen } = await page.evaluate(() => {
    const bolunen = []; let n = 0;
    for (const l of ALL_LESSONS) for (const e of l.ex) if (e.t === 'tamir' || e.t === 'iz') {
      if (L) closeLesson(); startMode('preview', { lesson: { id: 'x', title: 'x', ex: [e] } }); n++;
      document.querySelectorAll('#lesson .izs').forEach((r, i) => {
        const c = r.querySelector('code'), tek = parseFloat(getComputedStyle(c).lineHeight) || 22;
        if (getComputedStyle(c).backgroundColor !== 'rgba(0, 0, 0, 0)') bolunen.push(e.id + ' satır ' + (i + 1) + ': kodun arka planı yazıyı örtüyor');
        if (c.getBoundingClientRect().height > tek * 2 + 4 || c.scrollWidth > r.clientWidth) bolunen.push(e.id + ' satır ' + (i + 1));
      });
    }
    if (L) closeLesson();
    return { n, bolunen };
  });
  expect(n).toBeGreaterThan(40);
  expect(bolunen).toEqual([]);
  hataYok(hatalar);
});

test('ileri sahneler klavyeyle (Enter) çözülüyor', async ({ page }) => {
  const hatalar = await hazirla(page, { name: 'Test' }); await ac(page);
  for (const sahne of ['vagon', 'fonk', 'kaldirac', 'yolcu', 'balonpompa']) {
    const ks = await page.evaluate(s => {
      if (L) closeLesson(); const e = Object.assign({}, ALL_LESSONS.filter(l => !l.ilk).flatMap(l => l.ex).find(e => e.t === 'oyna' && e.sahne === s), { boss: false }); if (e.sv) { Object.assign(e, e.sv[1]); delete e.sv; } window._e = e;
      startMode('preview', { lesson: { id: 'x', title: 'x', ex: [e] } }); return OYN[s].coz(e);
    }, sahne);
    for (const k of ks) {
      await page.waitForFunction(() => { const s = IA_ST.get(window._e); return s && !s.st.mesgul; });
      if (await page.evaluate(() => !!L.cur.done)) break;
      await page.locator(`#lesson .ia-stage [data-k="${k}"]`).last().focus(); await page.keyboard.press('Enter');
    }
    await page.waitForFunction(() => L.cur.done || L.state === 'fb', null, { timeout: 9000 }).catch(() => { throw new Error(sahne + ' klavyeyle bitmedi'); });
  }
  await page.evaluate(() => { if (L) closeLesson(); });
  hataYok(hatalar);
});
