/* Aynı adlı iki sahne ya da resim birbirini sessizce ezer: sonraki dosya öncekinin dersini bozar. */
const fs = require('fs'), path = require('path');
const { test, expect } = require('@playwright/test');

test('sahne ve resim adları tek dosyada tanımlı', async ({ page }) => {
  const kok = path.join(__dirname, '..');
  await page.route(/localhost:\d+\/js\/.*\.js/, r => {
    const yol = new URL(r.request().url()).pathname, kod = fs.readFileSync(path.join(kok, yol), 'utf8');
    return r.fulfill({ contentType: 'text/javascript', body: kod + `
;try{window.__ad=window.__ad||{};for(const [K,O] of [['sahne',typeof OYN==='undefined'?0:OYN],['resim',typeof RES==='undefined'?0:RES]])for(const k in O||{}){const n=K+' '+k,e=__ad[n];if(e&&e[0]!==O[k])(window.__cakisma=window.__cakisma||[]).push(n+': '+e[1]+' ve ${yol}');__ad[n]=[O[k],'${yol}']}}catch(e){}` });
  });
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.goto('index.html'); await page.waitForFunction(() => typeof ALL_LESSONS !== 'undefined' && typeof startMode === 'function');
  const [n, c] = await page.evaluate(() => [Object.keys(window.__ad || {}).length, window.__cakisma || []]);
  expect(n).toBeGreaterThan(100); expect(c, c.join('\n')).toEqual([]);
});
