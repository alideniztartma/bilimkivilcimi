const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');
const point=async(page,sel)=>{const b=await page.locator(sel).boundingBox();return{x:b.x+b.width/2,y:b.y+b.height/2}};
const touch=p=>[{x:p.x,y:p.y,id:1,radiusX:2,radiusY:2}];
const active=(page,name)=>expect(page.locator('#tabNav .nav[aria-current="page"]')).toHaveAttribute('href','#'+name);
const swipe=async(page,start,dx,dy=0)=>{
 const c=await page.context().newCDPSession(page);
 try{
  await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:touch(start)});
  for(let i=1;i<=6;i++)await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:touch({x:start.x+dx*i/6,y:start.y+dy*i/6})});
  await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 }finally{await c.detach()}
};
test('alt menüde parmak altındaki sekme, parmak kalkmadan doğrudan açılır',async({page})=>{
 const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page,'ogren');await active(page,'ogren');
 await expect(page.locator('#boot')).toHaveCount(0);
 const names=['ogren','yuva','atolye','magaza','profil'],P={};
 for(const n of names)P[n]=await point(page,'#tabNav .nav-'+n);
 const len=await page.evaluate(()=>{window._navEvents=[];addEventListener('hashchange',()=>_navEvents.push(location.hash));return history.length});
 const c=await page.context().newCDPSession(page);
 try{
  await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:touch(P.ogren)});
  // Tek hareketle karşıdaki sekmeye git; komşuda kalmamalı.
  await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:touch(P.profil)});await active(page,'profil');
  // Aynı parmağı kaldırmadan diğer sekmelerin üzerinde gezdir.
  for(const n of ['magaza','atolye','yuva','ogren','yuva','magaza']){
   await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:touch(P[n])});await active(page,n);
  }
  // Aynı ikon içinde hareket yeni rota veya geçmiş adımı üretmez.
  await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:touch({x:P.magaza.x+4,y:P.magaza.y})});
  expect(await page.evaluate(()=>_navEvents)).toEqual(['#profil','#magaza','#atolye','#yuva','#ogren','#yuva','#magaza']);
  expect(await page.evaluate(()=>history.length)).toBe(len+1);
  // Menü dışına kayınca en son sayfa korunur; bırakınca ilk ikona dönülmez.
  await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:touch({x:P.profil.x,y:P.profil.y-100})});await active(page,'magaza');
  await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await active(page,'magaza');
  expect(await page.evaluate(()=>_navEvents.length)).toBe(7);
 }finally{await c.detach()}
 await page.goBack();await active(page,'ogren');
 // Gerçek dokunma ve klavye normal çalışmaya devam eder.
 await page.touchscreen.tap(P.profil.x,P.profil.y);await active(page,'profil');
 await page.locator('#tabNav .nav-ogren').focus();await page.keyboard.press('Enter');await active(page,'ogren');
 hataYok(errors)
});
test('dikey, kenar, menü dışı ve ders hareketleri sayfa değiştirmez; iptalden sonra yeni dokunma çalışır',async({page})=>{
 const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page,'atolye');await active(page,'atolye');
 await expect(page.locator('#boot')).toHaveCount(0);
 const nav=await point(page,'#tabNav .nav-atolye'),profil=await point(page,'#tabNav .nav-profil');
 await swipe(page,{x:200,y:400},-100);await active(page,'atolye');
 await swipe(page,nav,-4);await active(page,'atolye');
 await swipe(page,nav,2,-62);await active(page,'atolye');
 await swipe(page,{x:20,y:nav.y},100);await active(page,'atolye');
 const c=await page.context().newCDPSession(page);
 try{
  await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:touch(nav)});
  await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:touch(profil)});await active(page,'profil');
  await c.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});await active(page,'profil');
 }finally{await c.detach()}
 await page.touchscreen.tap(nav.x,nav.y);await active(page,'atolye');
 await page.evaluate(()=>startMode('preview',{lesson:{id:'x',title:'Hareket',ex:[{t:'mc',q:'2 + 2?',opts:['4','5'],a:0}]}}));
 await swipe(page,nav,-90);expect(await page.evaluate(()=>location.hash)).toBe('#atolye');
 expect(await page.evaluate(()=>!!L&&L.state==='q')).toBe(true);hataYok(errors);
});
