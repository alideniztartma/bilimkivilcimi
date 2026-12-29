/* Bilimsel doğruluk + bekletmeyen AI geri bildirimleri: gerçek mobil tarayıcı. */
const { test, expect } = require('@playwright/test');
const { hazirla, ac, hataYok } = require('./yardimci');

test('pilli deney güvenliği, ideal mekanik ve AI kanıt ayrımı öğrenme kartlarında açık', async ({page}) => {
  const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page);
  const data=await page.evaluate(()=>{
    const l=id=>ALL_LESSONS.find(x=>x.id===id), ex=(id,t)=>l(id).ex.find(e=>e.t===t);
    const mak=ex('mk05','ayir'), ratio=ex('mk08','mc'), ai=ex('yzu1','ayir'), pwm=ex('ekm3','bagla');
    return {
      safe:ex('ek03','info').p, rubber:ex('ek03','sec').neden,
      force:mak.sv.map(v=>({q:v.q,ogeler:v.ogeler})),
      torque:ex('mk08','info').p, ratio:{q:ratio.q,a:ratio.opts[ratio.a],neden:ratio.neden},
      cues:ai.sv.map(v=>({...ai,...v}).ogeler.map(o=>o[0])), evidence:ai.neden,
      robot:ex('ekm1','mc').opts[ex('ekm1','mc').a], pwm:pwm.sv.map(v=>({...pwm,...v}).cift)
    };
  });
  expect(data.safe).toContain('pilli');expect(data.safe).toContain('prize bağlı elektrikle asla');
  expect(data.rubber).toContain('şebeke elektriğine karşı güvenli sayılmaz');
  expect(data.torque).toContain('döndürme etkisi');expect(data.ratio.a).toBe('Dörtte birine iner');expect(data.ratio.neden).toContain('güç artmaz');
  for(const v of data.force){expect(v.q).toContain('İdeal');const [w,n]=v.q.match(/\d+/g).map(Number);for(const [value,a] of v.ogeler)expect(a===0).toBe(parseFloat(value.replace(',','.'))>=w/n)}
  expect(data.evidence).toContain('kanıt değildir');expect(data.cues.flat().join(' ')).not.toMatch(/altı parmak|Kulaklar|Gölgeler farklı/);
  expect(data.robot).toContain('dokunmadan');
  for(const pairs of data.pwm)for(const [,raw,,label] of pairs)expect(Math.abs(Number(label.match(/\d+/)[0])-Number(raw)/255*100)).toBeLessThan(1);
  hataYok(errors);
});

for(const type of ['ogret','istem']) test(type+' doğru/yanlış sonucu beklemeden gösterilir',async({page},info)=>{
  await page.setViewportSize({width:320,height:640});
  const errors=await hazirla(page,{sound:false,tts:false,share:false});await page.emulateMedia({reducedMotion:'no-preference'});await ac(page);
  expect(await page.evaluate(()=>!!reduce)).toBe(false);
  for(const wanted of [true,false]){
    const {chosen}=await page.evaluate(([type,wanted])=>{
      if(L)closeLesson();
      const ex=ALL_LESSONS.flatMap(l=>l.ex).find(e=>e.t===type&&!e.bozuk);
      startMode('preview',{lesson:{id:'science',title:'AI deneyi',ex:[ex]}});
      const e=L.cur.ex;let chosen;
      if(type==='istem'){chosen=EXT.istem._t.cozum(e);if(!wanted)chosen=chosen.slice(1)}
      else {const t=EXT.ogret._t,sol=t.cozumler(e),n=t.SAHNE[e.sahne].ornek.length,k=t.kacSec(e);
        chosen=sol[0];if(!wanted){for(let m=0;m<1<<n;m++){const a=Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);if(a.length===k&&!sol.some(s=>s.every(i=>a.includes(i)))){chosen=a;break}}}}
      return {chosen};
    },[type,wanted]);
    for(const i of chosen)await page.locator((type==='ogret'?'.og-k':'.ist-k')+'[data-i="'+i+'"]').tap();
    await page.evaluate(()=>{
      window._feedbackMs=null;window._frame=null;let clickAt;
      const btn=document.querySelector('#lbtn'),foot=document.querySelector('#lfoot');
      btn.addEventListener('click',()=>{clickAt=performance.now()},{capture:true,once:true});
      const obs=new MutationObserver(()=>{if(clickAt!==undefined&&foot.matches('.ok,.bad')){window._feedbackMs=performance.now()-clickAt;obs.disconnect();requestAnimationFrame(()=>{const h=document.querySelector('#fb h3'),r=h.getBoundingClientRect();window._frame={ms:performance.now()-clickAt,opacity:getComputedStyle(h.parentElement).opacity,visible:r.top>=0&&r.bottom<=innerHeight+1}})}});obs.observe(foot,{attributes:true,attributeFilter:['class']});
    });
    await page.locator('#lbtn').tap();
    await expect.poll(()=>page.evaluate(()=>window._feedbackMs),{timeout:6000}).not.toBeNull();
    const ms=await page.evaluate(()=>window._feedbackMs);await expect.poll(()=>page.evaluate(()=>window._frame)).not.toBeNull();const frame=await page.evaluate(()=>window._frame);console.log(type,wanted,ms.toFixed(1)+'ms',JSON.stringify(frame));expect(ms).toBeLessThan(230);expect(frame).toMatchObject({opacity:'1',visible:true});expect(frame.ms).toBeLessThan(230);
    await expect(page.locator('#lfoot')).toHaveClass(new RegExp('\\b'+(wanted?'ok':'bad')+'\\b'));
    if(type==='ogret'){expect(await page.locator('.og-s span').allTextContents()).not.toContain('?');await expect(page.locator('.og-m')).toContainText('Makine');await expect(page.locator('.og-g').first()).toBeHidden();await page.locator('.og-review').tap();await expect(page.locator('.og-g').first()).toBeVisible();await expect(page.locator('.og-k').first()).toBeDisabled();await page.locator('.og-review').tap()}
    else {await expect(page.locator('.ist-bot p')).not.toHaveText('…');await expect(page.locator('.ist-p')).toBeHidden()}
    await page.screenshot({path:info.outputPath(type+'-'+wanted+'.png')});
  }
  hataYok(errors);
});
