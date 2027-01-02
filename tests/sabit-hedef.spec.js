/* Tahmin halkaları gerçek sahne koordinatlarına bağlıdır; dokunma hedefi hiçbir karede kaymaz. */
const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');
const mount=()=>{if(L)closeLesson();const ex=YUR.nerede('Robot hangisine gider?',{harita:['.a.','.Rb','...'],esya:{a:'elma',b:'top'},prg:['sag']},[[1,0,'Elma'],[2,1,'Top']],'Robot sağa gitti.');startMode('preview',{lesson:{id:'sabit-hedef-test',title:'Robot',ex:[ex]}})};
const maxDiff=(a,b)=>Math.max(...['x','y','width','height'].map(k=>Math.abs(a[k]-b[k])));
for(const size of [{width:390,height:844},{width:320,height:640}])test(`robot tahmini ${size.width}px: sabit halka, kenara gerçek dokunma ve iptal`,async({page})=>{
 await page.setViewportSize(size);const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page);
 for(const rm of ['no-preference','reduce']){
  await page.emulateMedia({reducedMotion:rm});await page.evaluate(mount);await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(350);
  const b=page.locator('.kv-yer[aria-label="Top"]');await expect(b).toBeVisible();const ref=await b.boundingBox();expect(ref.width).toBeGreaterThanOrEqual(44);
  const center=await b.evaluate(btn=>{const r=btn.getBoundingClientRect(),m=btn.parentElement.querySelector('svg').getScreenCTM(),ex=L.cur.ex,y=ex.yer[+btn.dataset.i];return {dx:r.x+r.width/2-(m.a*y[0]+m.c*y[1]+m.e),dy:r.y+r.height/2-(m.b*y[0]+m.d*y[1]+m.f)}});expect(Math.abs(center.dx)).toBeLessThan(1);expect(Math.abs(center.dy)).toBeLessThan(1);
  for(let i=0;i<6;i++){await page.waitForTimeout(215);expect(maxDiff(ref,await b.boundingBox())).toBeLessThan(1)}
  const s=await page.context().newCDPSession(page),p={x:Math.round(ref.x+ref.width*.22),y:Math.round(ref.y+ref.height*.5)};
  await s.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[p]});await expect(b).toHaveClass(/bk-pressed/);expect(maxDiff(ref,await b.boundingBox())).toBeLessThan(1);await page.waitForTimeout(200);expect(maxDiff(ref,await b.boundingBox())).toBeLessThan(1);expect(await page.evaluate(()=>L.state)).toBe('q');
  await s.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});expect(await page.evaluate(()=>L.state)).toBe('q');await expect(b).not.toHaveClass(/bk-pressed/);
  await s.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[p]});await s.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await expect(page.locator('#lfoot')).toHaveClass('lfoot ok',{timeout:12000});expect(await page.evaluate(()=>L.lastOk)).toBe(true);hataYok(errors);await s.detach();
 }
});

test('uygulamadaki tüm sahne seçimlerinde halkalar nesneye hizalı, birbirinden ayrı ve yeterince geniş',async({page})=>{
 await page.setViewportSize({width:320,height:640});const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page);await page.evaluate(()=>document.fonts.ready);
 const cases=await page.evaluate(()=>ALL_LESSONS.flatMap(l=>l.ex.filter(e=>e.t==='sor'&&Array.isArray(e.yer)).map(e=>({id:l.id,e}))));
 expect(cases.length).toBeGreaterThan(15);
 for(const {id,e} of cases){
  await page.evaluate(e=>{if(L)closeLesson();startMode('preview',{lesson:{id:'alan-test',title:'Hedef',ex:[e]}})},e);
  const targets=await page.evaluate(()=>{const ex=L.cur.ex;return Array.from(document.querySelectorAll('.kv-yer')).map(b=>{const r=b.getBoundingClientRect(),y=ex.yer[+b.dataset.i],m=b.parentElement.querySelector('svg')?.getScreenCTM();return{x:r.x+r.width/2,y:r.y+r.height/2,w:r.width,h:r.height,dx:m?r.x+r.width/2-(m.a*y[0]+m.c*y[1]+m.e):0,dy:m?r.y+r.height/2-(m.b*y[0]+m.d*y[1]+m.f):0,anim:getComputedStyle(b).animationName}})});
  expect(targets.length,id).toBe(e.yer.length);
  for(let i=0;i<targets.length;i++){const a=targets[i];expect(a.w,id).toBeGreaterThanOrEqual(40);expect(Math.abs(a.w-a.h),id).toBeLessThan(1);expect(Math.abs(a.dx),id).toBeLessThan(1);expect(Math.abs(a.dy),id).toBeLessThan(1);expect(a.anim,id).toBe('none');
   for(let j=i+1;j<targets.length;j++){const b=targets[j];expect(Math.hypot(a.x-b.x,a.y-b.y)+.5,id).toBeGreaterThanOrEqual((a.w+b.w)/2)}}
 }
 hataYok(errors);
});
test('sahne hedefleri yanlış seçimde ve klavye ile doğru çalışır',async({page})=>{
 const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page);await page.evaluate(mount);
 await page.locator('.kv-yer[aria-label="Elma"]').focus();await page.keyboard.press('Enter');
 await expect(page.locator('#lfoot')).toHaveClass(/bad|warn/,{timeout:12000});expect(await page.evaluate(()=>L.lastOk)).toBe(false);hataYok(errors);
});
