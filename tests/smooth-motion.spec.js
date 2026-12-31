/* UI hareketi: dokunulabilir hedef sabit kalır, sonuç ilk karede okunur. */
const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');
test('sonuç paneli anında görünür; ilerleme tekrar çizilmez; azaltılmış hareket uygulanır',async({page})=>{
 const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page);
 for(const mode of ['no-preference','reduce']){
  await page.emulateMedia({reducedMotion:mode});
  await page.evaluate(()=>{if(L)closeLesson();startMode('preview',{lesson:{id:'x',title:'Hareket',ex:[{t:'mc',q:'2 + 2?',opts:['4','5'],a:0},{t:'mc',q:'3 + 3?',opts:['6','7'],a:0}]}});window._seg=$('#lbar i')});
  await page.locator('#lbody .opt').filter({hasText:'4'}).click();
  // Klasik mc seçimden sonra kontrol butonuna basmayı gerektirebilir.
  if(await page.evaluate(()=>L.state==='q'&&!L.checking&&!$('#lbtn').disabled))await page.locator('#lbtn').click();
  await page.waitForFunction(()=>L.state==='fb');
  const first=await page.evaluate(()=>{
   const s=getComputedStyle($('#lfoot')),button=$('#lbtn'),txt=$('#fb h3');
   return{opacity:s.opacity,move:s.translate,animation:s.animationName,enabled:!button.disabled,text:!!txt&&!!txt.textContent,stable:window._seg===$('#lbar i'),reduce:getComputedStyle($('#fb>div:not(.fa)')).animationName};
  });
  expect(first).toMatchObject({opacity:'1',move:'none',animation:'none',enabled:true,text:true,stable:true});
  expect(first.reduce).toBe(mode==='reduce'?'none':'fbSettle');
  await page.locator('#lbtn').click();
  await page.waitForFunction(()=>L.done===1&&L.state==='q');
  const progress=await page.evaluate(()=>{const i=$('#lbar i');const a=i.getAnimations()[0];renderHead();return{same:i===window._seg,fresh:i.classList.contains('fresh'),sameAnim:a===i.getAnimations()[0]}});
  expect(progress).toEqual({same:true,fresh:true,sameAnim:true});
 }
 hataYok(errors);
});
test('menüde hızlı gezinme, aynı menüde odak/ikon korunur; eski animasyonlar kalmaz', async({page})=>{
 const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page,'ogren');
 await page.locator('#tabNav .nav-atolye').click();await page.waitForFunction(()=>page==='atolye');
 const preserved=await page.evaluate(()=>{const n=$('#tabNav .nav-atolye');n.focus();renderNav();return{same:n===$('#tabNav .nav-atolye'),focused:n===document.activeElement,active:n.getAttribute('aria-current'),old:!!$('#tabNav .nav-ogren[aria-current]')}});
 expect(preserved).toEqual({same:true,focused:true,active:'page',old:false});
 await page.locator('#tabNav .nav-profil').click();await page.waitForFunction(()=>page==='profil');
 await page.locator('#tabNav .nav-ogren').click();await page.waitForFunction(()=>page==='ogren');
 await page.waitForFunction(()=>!document.querySelector('section.pg-in'));
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.locator('#tabNav .nav-atolye').click();await page.waitForFunction(()=>page==='atolye');
 expect(await page.evaluate(()=>document.querySelectorAll('section.pg-in').length)).toBe(0);
 hataYok(errors);
});