const {test,expect}=require('@playwright/test');
test('devre desenli açılış: açık/koyu aynı, telefon ve yatay ekran, yerel geçiş',async ({page},info)=>{
  const now=new Date('2026-12-31T07:00:00Z');await page.clock.install({time:now});await page.clock.pauseAt(new Date(now.getTime()+100));
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
  await page.addInitScript(()=>{
    window.__splashHidden=0;window.__splashColors=[];
    window.Capacitor={isNativePlatform:()=>true,Plugins:{
      SplashScreen:{hide:()=>{window.__splashHidden++;return Promise.resolve()}},
      StatusBar:{setOverlaysWebView:()=>Promise.resolve(),setStyle:()=>Promise.resolve(),setBackgroundColor:o=>{window.__splashColors.push(o.color);return Promise.resolve()}}
    }};
  });
  await page.goto('index.html');
  await expect(page.locator('#boot')).toBeVisible();
  await expect(page.locator('#boot .bt-lockup')).toHaveAttribute('alt','#BilimKıvılcımı. Dokun. Dene. Keşfet.');
  await expect(page.locator('#boot .bt-anka,#boot .bt-disk')).toHaveCount(0);
  // Pause only the test clock to inspect the first frame at multiple sizes.
  try{
    for (const [width,height,scheme] of [[320,640,'light'],[390,844,'light'],[390,844,'dark'],[844,390,'dark'],[768,1024,'light']]){
      await page.setViewportSize({width,height});
      await page.emulateMedia({colorScheme:scheme,reducedMotion:'reduce'});
      await page.evaluate(s=>document.documentElement.setAttribute('data-theme',s),scheme);
      const state=await page.locator('#boot').evaluate(b=>{
        const l=b.querySelector('.bt-lockup'),t=b.querySelector('.bt-team'),r=l.getBoundingClientRect(),f=t.getBoundingClientRect();
        return {background:getComputedStyle(b).backgroundColor,
          path:getComputedStyle(b).backgroundImage.includes('splash-circuits.svg'),
          loaded:[l,t].every(i=>i.complete&&i.naturalWidth>0),inside:r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1&&f.bottom<=innerHeight+1&&f.top>=r.bottom,
          centered:Math.abs(r.x+r.width/2-innerWidth/2)<2&&Math.abs(r.y+r.height/2-innerHeight/2)<2,
          reduced:getComputedStyle(l).animationName==='none'};
      });
      expect(state).toEqual({background:'rgb(226, 103, 21)',path:true,loaded:true,inside:true,centered:true,reduced:true});
      await page.locator('#boot').screenshot({path:info.outputPath(`splash-${width}x${height}-${scheme}.png`)});
    }
  }finally{await page.clock.resume()}
  await expect(page.locator('#boot')).toHaveCount(0,{timeout:8000});
  expect(await page.evaluate(()=>__splashHidden)).toBeGreaterThan(0);
  // No persistent orange bar; boot color set only while visible.
  expect(await page.evaluate(()=>document.documentElement.style.background)).toBe('');
  expect(errors).toEqual([]);
});
test('normal tarayıcıda yerel açılış ekranı gösterilmez',async({page})=>{
  await page.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
  await page.goto('index.html');
  await expect(page.locator('#boot')).toHaveCount(0);
});
