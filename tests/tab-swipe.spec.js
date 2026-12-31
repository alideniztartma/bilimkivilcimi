const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');
const point=async(page,sel)=>{const b=await page.locator(sel).boundingBox();return{x:b.x+b.width/2,y:b.y+b.height/2}};
async function swipe(page,start,dx,dy=0){
 const c=await page.context().newCDPSession(page);
 try{
  const touch=(x,y)=>[{x,y,id:1,radiusX:2,radiusY:2}];
  await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:touch(start.x,start.y)});
  for(let i=1;i<=6;i++)await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:touch(start.x+dx*i/6,start.y+dy*i/6)});
  await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 }finally{await c.detach()}
}
const active=async(page,name)=>expect(page.locator('#tabNav .nav[aria-current="page"]')).toHaveAttribute('href','#'+name);
test('mobil alt menü: kaydırma komşu sekmeyi seçer, gizli Görevler atlanır',async({page})=>{
 const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page,'ogren');await active(page,'ogren');
 await expect(page.locator('#boot')).toHaveCount(0);
 const start=await point(page,'#tabNav .nav-atolye');
 for(const target of ['yuva','atolye','magaza','profil']){await swipe(page,start,-92);await active(page,target)}
 // Uçta taşma veya alttaki karta sahte tık yok.
 await swipe(page,start,-92);await active(page,'profil');
 for(const target of ['magaza','atolye','yuva','ogren']){await swipe(page,start,92);await active(page,target)}
 await swipe(page,start,92);await active(page,'ogren');
 // Kaydırmanın hemen ardından gerçek dokunma yine çalışır.
 const p=await point(page,'#tabNav .nav-profil');await page.touchscreen.tap(p.x,p.y);await active(page,'profil');
 await page.locator('#tabNav .nav-ogren').focus();await page.keyboard.press('Enter');await active(page,'ogren');
 hataYok(errors);
});
test('menü dışı sürükleme, kısa hareket, dikey ve kenar hareketi sekme kaydırmaz',async({page})=>{
 const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page,'atolye');await active(page,'atolye');
 await expect(page.locator('#boot')).toHaveCount(0);
 const nav=await point(page,'#tabNav .nav-atolye');
 await swipe(page,{x:200,y:400},-100);await active(page,'atolye');
 await swipe(page,nav,-13);await active(page,'atolye');
 await swipe(page,nav,2,-62);await active(page,'atolye');
 await swipe(page,{x:20,y:nav.y},100);await active(page,'atolye');
 // Ders başlamışken menü kaydırması sayfayı değiştiremez.
 await page.evaluate(()=>startMode('preview',{lesson:{id:'x',title:'Hareket',ex:[{t:'mc',q:'2 + 2?',opts:['4','5'],a:0}]}}));
 await swipe(page,nav,-90);expect(await page.evaluate(()=>location.hash)).toBe('#atolye');
 expect(await page.evaluate(()=>!!L&&L.state==='q')).toBe(true);hataYok(errors);
});
