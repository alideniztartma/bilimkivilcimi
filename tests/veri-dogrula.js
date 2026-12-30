/* #BilimKıvılcımı · Ders verisi doğrulayıcı
   Tarayıcıda, uygulama yüklendikten sonra çalışır: window.bkDogrula() bir sorun listesi döndürür.
   Testler (tests/dersler.spec.js) bu dosyayı sayfaya enjekte eder. */
window.bkDogrula = function () {
  const sorun = [];
  const ekle = (yer, msg) => sorun.push(yer + ': ' + msg);
  const bos = v => typeof v !== 'string' || !v.trim();
  const idx = (a, n) => Number.isInteger(a) && a >= 0 && a < n;
  const tekrar = arr => arr.length !== new Set(arr.map(x => String(x).trim())).size;

  /* Robot bulmacası çözülebilir mi? (en fazla max blok, döngülüyse 2-9 tekrar) */
  function robotCozulur(ex) {
    const D = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    const walls = new Set(), stars = []; let R = null;
    ex.map.forEach((row, y) => [...row].forEach((c, x) => { if (c === '#') walls.add(x + ',' + y); if (c === '*') stars.push(x + ',' + y); if (c === 'R') R = { x, y }; }));
    if (!R || !stars.length) return false;
    const run = (ops) => { let x = R.x, y = R.y, d = ex.dir; const got = new Set();
      for (const op of ops) { if (op === 'l') d = (d + 3) % 4; else if (op === 'r') d = (d + 1) % 4; else { const nx = x + D[d][0], ny = y + D[d][1]; if (nx < 0 || ny < 0 || nx > 4 || ny > 4 || walls.has(nx + ',' + ny)) return false; x = nx; y = ny; if (stars.includes(x + ',' + y)) got.add(x + ',' + y); if (got.size === stars.length) return true; } }
      return false; };
    if (!ex.loop) { /* BFS: (x, y, yön, toplanan yıldızlar) en kısa komut sayısı */
      const key = (x, y, d, m) => x + ',' + y + ',' + d + ',' + m, full = (1 << stars.length) - 1;
      let q = [[R.x, R.y, ex.dir, 0]]; const seen = new Set([key(R.x, R.y, ex.dir, 0)]);
      for (let n = 1; n <= (ex.max || 20); n++) { const nq = [];
        for (const [x, y, d, m] of q) for (const op of 'flr') { let X = x, Y = y, Dd = d, M = m;
          if (op === 'l') Dd = (d + 3) % 4; else if (op === 'r') Dd = (d + 1) % 4; else { X = x + D[d][0]; Y = y + D[d][1]; if (X < 0 || Y < 0 || X > 4 || Y > 4 || walls.has(X + ',' + Y)) continue; const si = stars.indexOf(X + ',' + Y); if (si >= 0) M |= 1 << si; }
          if (M === full) return true; const k = key(X, Y, Dd, M); if (!seen.has(k)) { seen.add(k); nq.push([X, Y, Dd, M]); } }
        q = nq; }
      return false;
    }
    const gen = function* (n) { if (!n) { yield []; return; } for (const p of gen(n - 1)) for (const c of 'flr') yield p.concat(c); };
    const max = Math.min(ex.max || 8, 8);
    for (let n = 1; n <= max; n++) for (const p of gen(n)) for (let k = 2; k <= 9; k++) if (run(Array.from({ length: k }, () => p).flat())) return true;
    return false;
  }

  const resimVar = (r, yer) => { if (r && !RES[String(r).split(':')[0]]) ekle(yer, 'resim yok (' + r + ')'); };
  const cozumVar = (ex, sahne, yer) => { let c; try { c = OYN[sahne].coz(Object.assign({}, ex, { sahne })); } catch (e) { return ekle(yer, 'çözüm üretilemedi: ' + e.message); }
    if (!Array.isArray(c) || !c.length || c.some(k => /undefined|NaN|-1/.test(k))) ekle(yer, 'sahnenin çözümü yok (' + ex.t + ' ' + sahne + ')'); };

  function exDogrula(ex, yer) {
    if (!ex || typeof ex !== 'object') return ekle(yer, 'alıştırma nesne değil');
    if (Array.isArray(ex.sv)) { if (ex.sv.length !== 3) ekle(yer, 'sv üç basamaklı olmalı');
      return ex.sv.forEach((y, n) => { const e = Object.assign({}, ex, y); delete e.sv; exDogrula(e, yer + ' (basamak ' + (n + 1) + ')'); }); }
    if (ex.t !== 'info' && ex.t !== 'kelime' && ex.t !== 'story' && ex.t !== 'robot' && bos(ex.q) && bos(ex.h)) ekle(yer, ex.t + ' sorusunun metni (q) yok');
    switch (ex.t) {
      case 'info': if (bos(ex.h) && bos(ex.p)) ekle(yer, 'bilgi kartı boş'); break;
      case 'kelime': if (bos(ex.ad)) ekle(yer, 'kelime: ad yok'); if (ex.sahne && !OYN[ex.sahne]) ekle(yer, 'kelime: sahne yok (' + ex.sahne + ')'); [].concat(ex.res || []).forEach(r => resimVar(r, yer)); break;
      case 'sor': {
        const K = ex.yer || ex.opts;
        if (!Array.isArray(K) || K.length < 2 || K.length > 4) { ekle(yer, 'sor: 2-4 seçenek gerekli'); break; }
        if (!idx(ex.a, K.length)) ekle(yer, 'sor: cevap (a) aralıkta değil');
        const ad = K.map(k => ex.yer ? k[2] : Array.isArray(k) ? k[1] : k); if (ad.some(bos) || tekrar(ad)) ekle(yer, 'sor: seçenek adı boş ya da aynı');
        if (!ex.yer) K.forEach(k => { if (Array.isArray(k)) { resimVar(k[0], yer); resimVar(k[2], yer); } });
        if (ex.res) resimVar(ex.res, yer);
        if (ex.sahne) { const D = OYN[ex.sahne]; if (!D) { ekle(yer, 'sor: sahne yok (' + ex.sahne + ')'); break; }
          if (!(ex.oynat || []).length) ekle(yer, 'sor: cevaptan sonra oynayan bir şey yok (oynat)');
          try { const st = D.bas(ex), A = { ses() {}, yenile() {}, de() {}, yanlis() {}, miss: 0 }; D.ciz(st, ex); (ex.kur || []).concat(ex.oynat || []).forEach(k => D.dokun(st, k, A, ex)); const c = D.ciz(st, ex); if (/undefined|NaN/.test(c)) ekle(yer, 'sor: çizimde tanımsız değer'); } catch (e) { ekle(yer, 'sor: sahne kurulamadı: ' + e.message); } }
        break; }
      case 'mc':
        if (!Array.isArray(ex.opts) || ex.opts.length < 2) { ekle(yer, 'mc: en az 2 şık gerekli'); break; }
        if (!idx(ex.a, ex.opts.length)) ekle(yer, 'mc: cevap (a) şık aralığında değil');
        if (ex.opts.some(bos)) ekle(yer, 'mc: boş şık');
        if (tekrar(ex.opts)) ekle(yer, 'mc: aynı metinli iki şık var');
        break;
      case 'fill':
        if (typeof ex.code !== 'string' || ex.code.split('___').length !== 2) ekle(yer, 'fill: kodda tam bir tane ___ olmalı');
        if (!Array.isArray(ex.opts) || !idx(ex.a, ex.opts.length)) ekle(yer, 'fill: cevap (a) şık aralığında değil');
        else if (tekrar(ex.opts)) ekle(yer, 'fill: aynı metinli iki şık var');
        break;
      case 'line':
        if (!Array.isArray(ex.lines) || !Array.isArray(ex.a) || !ex.a.length || ex.a.some(i => !idx(i, ex.lines.length))) ekle(yer, 'line: cevap satırları geçersiz');
        break;
      case 'type':
        if (!Array.isArray(ex.a) || !ex.a.length || ex.a.some(bos)) ekle(yer, 'type: kabul edilen cevap listesi boş');
        break;
      case 'order':
        if (!Array.isArray(ex.items) || ex.items.length < 2) ekle(yer, 'order: en az 2 parça gerekli');
        else if ((ex.extra || []).some(e => ex.items.includes(e))) ekle(yer, 'order: fazladan parça doğru parçalarla aynı');
        else if (tekrar(ex.items) && !ex.lines) ekle(yer, 'order: aynı metinli parçalar var (sıra belirsiz olabilir)');
        break;
      case 'match':
        if (!Array.isArray(ex.pairs) || ex.pairs.length < 2) { ekle(yer, 'match: en az 2 çift gerekli'); break; }
        if (tekrar(ex.pairs.map(p => p[0]))) ekle(yer, 'match: sol sütunda aynı metin iki kez var (eşleştirme belirsiz)');
        if (tekrar(ex.pairs.map(p => p[1]))) ekle(yer, 'match: sağ sütunda aynı metin iki kez var (eşleştirme belirsiz)');
        break;
      case 'spot':
        if (typeof FIG === 'object' && !FIG[ex.img]) ekle(yer, 'spot: görsel bulunamadı (' + ex.img + ')');
        if (!Array.isArray(ex.spots) || !idx(ex.a, ex.spots.length)) ekle(yer, 'spot: cevap (a) nokta aralığında değil');
        break;
      case 'sec': case 'evet': case 'sira': case 'gor': {
        const K = ex.kart; if (!Array.isArray(K) || K.length < 2 || K.length > 6) { ekle(yer, ex.t + ': 2-6 kart gerekli'); break; }
        K.forEach(k => { if (bos(k[1])) ekle(yer, ex.t + ': kartın adı yok'); [k[0], ex.t === 'sec' ? k[2] : null].filter(Boolean).forEach(r => { if (!RES[String(r).split(':')[0]]) ekle(yer, ex.t + ': resim yok (' + r + ')'); }); });
        if (tekrar(K.map(k => k[1]))) ekle(yer, ex.t + ': aynı adlı iki kart var');
        if (ex.t === 'sec' && !idx(ex.a, K.length)) ekle(yer, 'sec: cevap (a) kart aralığında değil');
        if (ex.t === 'evet' && (K.some(k => typeof k[2] !== 'boolean') || K.every(k => k[2]) || !K.some(k => k[2]))) ekle(yer, 'evet: hem doğru hem yanlış kart olmalı');
        break; }
      case 'oyna':
        if (!OYN[ex.sahne]) { ekle(yer, 'oyna: sahne yok (' + ex.sahne + ')'); break; }
        cozumVar(ex, ex.sahne, yer);
        break;
      case 'iz': {
        const satir = String(ex.code || '').split('\n').length;
        if (!Array.isArray(ex.adim) || !ex.adim.some(a => !a.oto)) { ekle(yer, 'iz: öğrencinin seçeceği adım yok'); break; }
        ex.adim.forEach((a, i) => { if (!idx(a.s, satir)) ekle(yer, `iz: ${i + 1}. adımın satırı kodda yok`); if (a.oto) return;
          if (bos(a.v) || !Array.isArray(a.y) || !a.y.length || a.y.includes(a.v) || tekrar(a.y)) ekle(yer, `iz: ${i + 1}. adımın seçenekleri hatalı`);
          if (bos(a.ip)) ekle(yer, `iz: ${i + 1}. adımda ipucu yok`); });
        break; }
      case 'tamir': {
        const S = String(ex.kod || '').split('\n');
        if (!idx(ex.hata, S.length) || !S[ex.hata].trim()) ekle(yer, 'tamir: hatalı satır kodda yok');
        else if (!Array.isArray(ex.sec) || ex.sec.length < 2 || new Set(ex.sec).size !== ex.sec.length || ex.sec.includes(S[ex.hata])) ekle(yer, 'tamir: onarım seçenekleri hatalı');
        break; }
      case 'yerlestir': {
        const Y = Object.keys(ex.yuva || {}), P = ex.parca || [], F = ex.fazla || [], Z = OYN._yerlestir.ZEMIN[ex.zemin];
        if (!Z || Y.some(k => !Z.y[k])) { ekle(yer, 'yerlestir: zemin ya da yuva yok'); break; }
        if (P.length < 2 || P.map(p => p[2]).sort().join() !== Y.sort().join()) ekle(yer, 'yerlestir: her yuvaya tam bir parça gerekli');
        P.concat(F).forEach(p => resimVar(p[0], yer)); if (tekrar(P.concat(F).map(p => p[1]))) ekle(yer, 'yerlestir: aynı adlı iki parça var');
        cozumVar(ex, '_yerlestir', yer); break; }
      case 'bagla': {
        const C = ex.cift || []; if (C.length < 2 || C.length > 4) { ekle(yer, 'bagla: 2-4 çift gerekli'); break; }
        if (tekrar(C.map(c => c[1])) || tekrar(C.map(c => c[3]))) ekle(yer, 'bagla: aynı metin iki kez var (eşleştirme belirsiz)');
        C.forEach(c => { if (bos(c[1]) || bos(c[3])) ekle(yer, 'bagla: boş kart'); resimVar(c[0], yer); resimVar(c[2], yer); });
        cozumVar(ex, '_bagla', yer); break; }
      case 'ayir': case 'hizli': {
        const O = ex.ogeler || ex.kartlar || []; if (O.length < 2 || O.some(o => bos(o[0]) || o[1] !== 0 && o[1] !== 1 && o[1] !== 2)) { ekle(yer, ex.t + ': öğeler hatalı'); break; }
        if (tekrar(O.map(o => o[0]))) ekle(yer, ex.t + ': aynı öğe iki kez var');
        if (new Set(O.map(o => o[1])).size < 2) ekle(yer, ex.t + ': bütün öğeler aynı kutuda');
        break; }
      case 'istem': {
        const P = ex.parca || [];
        if (P.length < 3 || P.some(p => bos(p.m))) { ekle(yer, 'istem: en az 3 parça gerekli'); break; }
        if (!P.some(p => p.g)) ekle(yer, 'istem: gerekli parça yok');
        if (tekrar(P.map(p => p.m))) ekle(yer, 'istem: aynı parça iki kez var');
        P.forEach(p => { if (p.g && bos(p.yok)) ekle(yer, 'istem: gerekli parçanın eksik cevabı yok (' + p.m + ')'); if (!p.g && bos(p.y)) ekle(yer, 'istem: fazla parçanın açıklaması yok (' + p.m + ')'); });
        if (bos(ex.cevap)) ekle(yer, 'istem: doğru cevap yok');
        break; }
      case 'tahmin':
        if (!Array.isArray(ex.opts) || !idx(ex.a, ex.opts.length) || tekrar(ex.opts)) ekle(yer, 'tahmin: şıklar ya da cevap hatalı');
        if (typeof FIG === 'object') [ex.once, ex.sonra].forEach(f => { if (f && !FIG[f]) ekle(yer, 'tahmin: görsel yok (' + f + ')'); });
        break;
      case 'robot':
        if (!Array.isArray(ex.map) || ex.map.length !== 5 || ex.map.some(r => r.length !== 5)) { ekle(yer, 'robot: harita 5x5 değil'); break; }
        if (!robotCozulur(ex)) ekle(yer, 'robot: bulmaca ' + ex.max + ' blokla çözülemiyor');
        break;
    }
  }

  const ids = {};
  ALL_LESSONS.forEach(l => {
    if (bos(l.title)) ekle(l.id, 'ders başlığı yok');
    if (!Array.isArray(l.ex) || !l.ex.length) return ekle(l.id, 'dersin alıştırması yok');
    if (!l.ex.some(e => e.t !== 'info' && e.t !== 'story')) ekle(l.id, 'derste puanlanan alıştırma yok');
    l.ex.forEach((ex, i) => { exDogrula(ex, l.id + '#' + i); if (ex.id) { if (ids[ex.id]) ekle(l.id + '#' + i, 'alıştırma kimliği tekrar ediyor: ' + ex.id); ids[ex.id] = 1; } });
  });
  /* İlk Adım: okuma bilmeyen çocuk için. Soru en çok 6 kelime; formül, birim, hesap yok */
  U.filter(u => u.ilk).forEach(u => u.lessons.flatMap(l => l.ex).concat(u.kupa).forEach(e => {
    if (String(e.q || '').split(/\s+/).length > 6) ekle(u.id, 'İlk Adım sorusu uzun: ' + e.q);
    if (/\d|÷|×/.test([e.q, e.tip, e.p, e.neden].join(' '))) ekle(u.id, 'İlk Adım sorusunda sayı/hesap var: ' + e.q);
    if (!['sec', 'evet', 'sira', 'gor', 'oyna', 'sor', 'kelime'].includes(e.t)) ekle(u.id, 'İlk Adım resimsiz tür: ' + e.t); }));
  /* Oyunlu dersler (docs/oyunlu-ders-rehberi.md): tablo eşleştirme ve sayı yazma yok, aynı tür art arda gelmez, uyarlanan sorular var */
  const kural = (E, yer) => E.forEach((e, i) => { const o = E[i - 1];
    if (['match', 'type', 'line'].includes(e.t)) ekle(yer + '#' + i, 'sıkıcı tür kullanılmış: ' + e.t);
    if (o && o.t === e.t && !(e.t === 'oyna' && o.sahne !== e.sahne)) ekle(yer + '#' + i, 'aynı tür art arda: ' + e.t);
    if (!['info', 'gor', 'sira', 'iz'].includes(e.t) && bos(e.tip)) ekle(yer + '#' + i, 'ipucu yok');
    [e].concat(e.sv || []).forEach(x => { if (x.q && x.q.length > 95) ekle(yer + '#' + i, 'soru uzun: ' + x.q); }); });
  U.filter(u => !u.ilk).forEach(u => { u.lessons.filter(l => l.v !== 2).forEach(l => { kural(l.ex, l.id);
      if (l.ex.filter(e => e.sv).length < 2) ekle(l.id, 'zorluğu uyarlanan en az 2 alıştırma gerekli');
      if (l.ex.filter(e => e.t === 'mc').length > 1) ekle(l.id, 'birden çok mc'); if (!l.ex.some(e => ['oyna', 'yerlestir', 'bagla', 'devre', 'kod', 'kaydir', 'canli', 'robot', 'ogret', 'istem', 'kopru', 'pwm', 'agirlik', 'cad', 'lehim', 'oyun'].includes(e.t))) ekle(l.id, 'elle oynanan alıştırma yok'); });
    if (!u.lessons.every(l => l.v === 2)) kural(u.kupa, 'kupa ' + u.id); });
  /* Yeni ders akışı (docs/ders-tasarimi.md): tek fikir, konunun zorluğuna göre 5-14 kısa adım, önce yap, az yazı */
  const kel = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
  ALL_LESSONS.filter(l => l.v === 2).forEach(l => { const E = l.ex, n = E.length, yer = l.id;
    if (n < 5 || n > 14) ekle(yer, 'yeni akış: 5-14 adım olmalı, var: ' + n);
    if (l.ilk && n > 8) ekle(yer, 'yeni akış: İlk Adım dersi en çok 8 adım, var: ' + n);
    if (['kelime', 'info', 'mc'].includes(E[0].t)) ekle(yer, 'yeni akış: ders yazıyla değil, bir şey yaparak başlamalı');
    if (E.some(e => e.t === 'info')) ekle(yer, 'yeni akış: bilgi kartı yerine kelime kullan');
    if (E.filter(e => e.t === 'kelime').length > 3) ekle(yer, 'yeni akış: en çok 3 kelime');
    if (!l.gorev && !l.ilk && E.filter(e => e.t === 'sor').length < 2) ekle(yer, 'yeni akış: en az 2 tahmin (sor)');
    if (!E[n - 1].boss) ekle(yer, 'yeni akış: son adım boss olmalı');
    if (E.filter(e => e.t === 'mc').length > 2) ekle(yer, 'yeni akış: en çok 2 mc');
    if (!l.is && !l.gorev) ekle(yer, 'yeni akış: is (bugünkü iş) yok');
    if (!Array.isArray(l.ogren) || l.ogren.length < 2 || l.ogren.length > 3) ekle(yer, 'yeni akış: ogren 2-3 resimli kelime olmalı'); else l.ogren.forEach(o => { resimVar(o[0], yer); if (bos(o[1])) ekle(yer, 'ogren: yazı yok'); });
    const oyn = new Set(E.filter(e => !['kelime', 'sec', 'evet', 'mc', 'sira'].includes(e.t)).map(e => e.sahne || e.t)); if (!l.gorev && !l.ilk && oyn.size > 5) ekle(yer, 'yeni akış: çok fazla ayrı oyun (' + [...oyn].join(', ') + ')');
    E.forEach((e, i) => { const y = yer + '#' + i; [e].concat(e.sv || []).forEach(x => { if (kel(x.q) > 12) ekle(y, 'yeni akış: soru 12 kelimeyi geçiyor: ' + x.q); if (kel(x.neden) > 16) ekle(y, 'yeni akış: neden uzun: ' + x.neden); if (kel(x.tip) > 16) ekle(y, 'yeni akış: ipucu uzun: ' + x.tip); });
      if (e.t === 'kelime' && kel(e.p) > 14) ekle(y, 'yeni akış: kelime açıklaması uzun: ' + e.p);
      if (e.t !== 'kelime' && !l.ilk && bos(e.tip) && bos(e.neden)) ekle(y, 'yeni akış: ipucu ya da neden yok');
      if (e.t === 'sor' && bos(e.neden)) ekle(y, 'yeni akış: tahminin nedeni yok'); }); });
  const lids = ALL_LESSONS.map(l => l.id);
  if (tekrar(lids)) ekle('dersler', 'ders kimliği tekrar ediyor');
  if (typeof kupaQuestions === 'function') U.forEach((u, ui) => { let q; try { q = kupaQuestions(ui); } catch (e) { return ekle('kupa ' + u.id, 'soru üretilemedi: ' + e.message); }
    if (!q || !q.length) ekle('kupa ' + u.id, 'kupa sorusu yok'); else q.forEach((ex, i) => exDogrula(ex, 'kupa ' + u.id + '#' + i)); });
  if (typeof DAILY !== 'undefined') DAILY.forEach((d, i) => exDogrula(Object.assign({ t: 'robot' }, d), 'günün bulmacası #' + i));
  return sorun;
};
