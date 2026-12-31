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
  await page.waitForFunction(() => L.state === 'fb' || !L.checking && !document.querySelector('#lbtn').disabled);
  if (await page.evaluate(() => L.state === 'q')) await page.locator('#lbtn').click();
  await page.waitForFunction(() => L.state === 'fb' && L.lastOk); await page.locator('#lbtn').click();
  await page.locator('button.izs[data-s="0"]').click(); await expect(page.locator('.iz-q')).toHaveClass(/bad/);
  await page.locator('button.izs[data-s="1"]').click(); await page.locator('.izo[data-j="0"]').click(); await expect(page.locator('.ize')).toContainText('B');
  hataYok(hatalar);
});

test('zorluk başarıya göre seçilir: başlangıçta orta, başarıda zor, zorlanınca kolay, tekrarda bir basamak iner', async ({ page }) => {
  const hatalar = await hazirla(page); await ac(page);
  const s = await page.evaluate(() => { const l = ALL_LESSONS.find(l => l.id === 'mkg3'), i = l.ex.findIndex(e => e.sv && !e.boss), e = l.ex[i], k = adaptiveKey(l), out = {};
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

test('eski yanlışlar arşivlenir, ilerleme ve yeni yanlışlar kalır', async ({ page }) => {
  const hatalar = await hazirla(page, { wrong: { 'mk01-3': 1 }, done: { mk01: 1 } }); await ac(page);
  await page.evaluate(() => { S.wrong['mi2-1'] = 1; save(); });
  expect(await page.evaluate(() => [Object.keys(S.wrong), S.done.mk01, S.wrongArchive.oyunlu0])).toEqual([['mi2-1'], 1, { 'mk01-3': 1 }]);
  await page.evaluate(() => { S.wrong['mk01-2'] = 1; save(); }); await page.reload(); await page.waitForFunction(() => typeof S !== 'undefined' && typeof startMode === 'function');
  expect(await page.evaluate(() => [Object.keys(S.wrong).sort(), S.done.mk01, S.wrongArchive.oyunlu0, wrongLeft()])).toEqual([['mi2-1', 'mk01-2'], 1, { 'mk01-3': 1 }, 2]);
  hataYok(hatalar);
});

test('baştan yazılan dersin eski yanlışları bir kez arşive geçer, puan ve seri durur', async ({ page }) => {
  const hatalar = await hazirla(page, { oyunlu1: 1, xp: 340, streak: 6, wrong: { 'mi2-1': 1, 'mk01-3': 1 }, done: { mi2: 2, mk01: 1 } }); await ac(page);
  const al = () => page.evaluate(() => [Object.keys(S.wrong).sort(), S.wrongArchive.oyunlu0, S.done.mi2, S.done.mk01, S.xp, ALL_LESSONS.filter(l => l.v === 2).every(l => S.yeniDers.includes(l.id))]);
  const eski = { 'mi2-1': 1, 'mk01-3': 1 };
  expect(await al()).toEqual([[], eski, 2, 1, 340, true]);
  await page.evaluate(() => { S.wrong['mi2-2'] = 1; save(); }); await page.reload(); await page.waitForFunction(() => typeof S !== 'undefined' && typeof startMode === 'function');
  expect(await al()).toEqual([['mi2-2'], eski, 2, 1, 340, true]);
  hataYok(hatalar);
});

for (const [w,h] of [[360,740],[390,844]]) test(`trafik ipucu doğru düğmeyi gösterir, geri bildirim anlık (${w}×${h})`, async ({ page }) => {
  await page.setViewportSize({width:w,height:h});
  const hatalar=await hazirla(page,{sound:false,tts:false});await HAREKETSIZ(page);await ac(page);
  await page.evaluate(()=>startMode('preview',{lesson:{id:'x',title:'Trafik',ex:[{t:'oyna',sahne:'trafik',q:'Işıkları ayarla',yaya:true,tip:'Işıkları sıraya koy.'}]}}));
  const testHint=async k=>{
    const a=await page.evaluate(k=>{
      EXT.oyna.hint(L.cur.ex);const finger=document.querySelector('.ia-f .ia-el'),n=document.querySelector(`.ia-c [data-k="${k}"]`),svg=document.querySelector('.ia-stage svg');
      const x=parseFloat(finger.style.getPropertyValue('--x')),y=parseFloat(finger.style.getPropertyValue('--y')),box=n.getBBox(),p=svg.createSVGPoint();
      p.x=x;p.y=y;const screen=p.matrixTransform(svg.getScreenCTM());return{inside:x>=box.x&&x<=box.x+box.width&&y>=box.y&&y<=box.y+box.height,hit:document.elementFromPoint(screen.x,screen.y)?.closest('[data-k]')?.getAttribute('data-k'),x:screen.x,y:screen.y};
    },k);expect(a.inside).toBe(true);expect(a.hit).toBe(k);await page.touchscreen.tap(a.x,a.y);
  };
  const tap=async k=>{const b=await page.locator(`.ia-c [data-k="${k}"]`).boundingBox();await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2)};
  await testHint('i1');expect(await page.evaluate(()=>IA_ST.get(L.cur.ex).st.i[0])).toBe('y');await tap('s2');await tap('yr');await tap('git');
  await expect(page.locator('.ia-not')).toContainText('çok uzun',{timeout:300});
  expect(await page.evaluate(()=>L.cur.miss)).toBe(1);
  await page.waitForFunction(()=>!IA_ST.get(L.cur.ex).st.mesgul);
  expect(await page.evaluate(()=>L.cur.miss)).toBe(1);
  await testHint('s1');await tap('yy');await testHint('yr');await testHint('git');
  // Trafiğin hareketi bitmeden başarı paneli açılmamalı; gerçek bitişte ek gecikme yok.
  const result=await page.evaluate(()=>new Promise(resolve=>{const ex=L.cur.ex,st=IA_ST.get(ex._k||ex).st,D=OYN.trafik,t=performance.now();let doneAt=null;const f=()=>{const done=D.bitti(st,ex);if(done&&doneAt===null)doneAt=performance.now();if(L.state==='fb')return resolve({done,delta:doneAt===null?9999:performance.now()-doneAt,ok:L.lastOk});if(performance.now()-t>10000)return resolve({timeout:true});requestAnimationFrame(f)};requestAnimationFrame(f)}));
  expect(result).toMatchObject({done:true,ok:true});expect(result.delta).toBeLessThan(140);
  await expect(page.locator('.ia-not')).toContainText('Doğru!');
  hataYok(hatalar);
});

test('arşivlenen yanlışların konuları yeni sorularla tekrar edilir, eski kayıt kalır',async({page})=>{
 const hatalar=await hazirla(page,{wrong:{'mk01-3':1,'ek01-2':1,'mk01-4':1},done:{mk01:1},share:false,sound:false});
 await ac(page,'atolye');
 await expect(page.locator('#hOldWrong')).toContainText('2 eski hata konusu');
 await page.locator('#hOldWrong').tap();
 const state=await page.evaluate(()=>({mode:L.mode,archive:L.archive,ids:L.queue.map(ex=>ex.id.replace(/-\d+$/,'')),old:S.wrongArchive.oyunlu0}));
 expect(state.mode).toBe('practice');expect(state.archive).toBe(true);expect(state.ids.length).toBe(6);
 expect(state.ids.every(id=>['mk01','ek01'].includes(id))).toBe(true);
 expect(state.old).toEqual({'mk01-3':1,'ek01-2':1,'mk01-4':1});
 await page.evaluate(()=>closeLesson());await page.reload();await page.waitForFunction(()=>typeof L!=='undefined');
 await expect(page.locator('#hOldWrong')).toContainText('2 eski hata konusu');hataYok(hatalar);
});
