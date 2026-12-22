/* #BilimKıvılcımı · Ders verisi doğrulayıcı
   Tarayıcıda, uygulama yüklendikten sonra çalışır: window.bkDogrula() bir sorun listesi döndürür.
   Testler (tests/uygulama.spec.js) bu dosyayı sayfaya enjekte eder. */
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

  function exDogrula(ex, yer) {
    if (!ex || typeof ex !== 'object') return ekle(yer, 'alıştırma nesne değil');
    if (ex.t !== 'info' && ex.t !== 'story' && ex.t !== 'robot' && bos(ex.q) && bos(ex.h)) ekle(yer, ex.t + ' sorusunun metni (q) yok');
    switch (ex.t) {
      case 'info': if (bos(ex.h) && bos(ex.p)) ekle(yer, 'bilgi kartı boş'); break;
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
    if (/\d|÷|×/.test([e.q, e.tip].join(' '))) ekle(u.id, 'İlk Adım sorusunda sayı/hesap var: ' + e.q);
    if (!['sec', 'evet', 'sira', 'gor', 'oyna'].includes(e.t)) ekle(u.id, 'İlk Adım resimsiz tür: ' + e.t); }));
  const lids = ALL_LESSONS.map(l => l.id);
  if (tekrar(lids)) ekle('dersler', 'ders kimliği tekrar ediyor');
  if (typeof kupaQuestions === 'function') U.forEach((u, ui) => { let q; try { q = kupaQuestions(ui); } catch (e) { return ekle('kupa ' + u.id, 'soru üretilemedi: ' + e.message); }
    if (!q || !q.length) ekle('kupa ' + u.id, 'kupa sorusu yok'); else q.forEach((ex, i) => exDogrula(ex, 'kupa ' + u.id + '#' + i)); });
  if (typeof DAILY !== 'undefined') DAILY.forEach((d, i) => exDogrula(Object.assign({ t: 'robot' }, d), 'günün bulmacası #' + i));
  return sorun;
};
