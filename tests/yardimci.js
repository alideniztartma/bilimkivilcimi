/* Ortak test yardımcıları */
const path = require('path');
const { expect } = require('@playwright/test');

/* Sayfa hatalarını ve konsol hatalarını topla. İnternet istekleri (Supabase) testte kesilir. */
async function hazirla(page, durum) {
  const hatalar = [];
  page.on('pageerror', e => hatalar.push('Sayfa hatası: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|net::/.test(m.text())) hatalar.push('Konsol: ' + m.text()); });
  page.on('dialog', d => d.dismiss());
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  if (durum !== null) await page.addInitScript(s => { if (!localStorage.getItem('bk-duo-v1')) localStorage.setItem('bk-duo-v1', JSON.stringify(Object.assign({ v: 1, onb: true }, s))); }, durum || {});
  return hatalar;
}
async function ac(page, hash = '') {
  await page.goto('index.html' + (hash ? '#' + hash : ''));
  await page.waitForFunction(() => typeof ALL_LESSONS !== 'undefined' && typeof startMode === 'function');
}
async function dogrulayiciEkle(page) { await page.addScriptTag({ path: path.join(__dirname, 'veri-dogrula.js') }); }
/* Derslerden çıkan ama uygulamada (içerik düzenleyicide) duran soru türleri: gerçek örnekleri eski-turler.json'da */
const eskiTurler = t => require('./eski-turler.json').filter(e => [].concat(t).includes(e.t)).map(e => ({ id: e.id, e }));
const hataYok = hatalar => expect(hatalar, hatalar.join('\n')).toEqual([]);
module.exports = { hazirla, ac, dogrulayiciEkle, hataYok, eskiTurler };
