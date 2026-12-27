// Seri devre halkasında parçaların fiziksel sırası serbesttir.
const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');
const motor={t:'circuit',q:'Pervaneyi döndür. Motoru çalıştıran devreyi kur.',slots:['pil','motor'],parts:['pil','motor','plastik']};
async function play(page,ex,order){
  await page.evaluate(ex=>{if(L)closeLesson();startMode('preview',{lesson:{id:'circuit-check',title:'Devre',ex:[ex]}})},ex);
  await expect(page.locator('.ctray')).toBeVisible();
  for(const i of order)await page.locator('.ctray [data-p="'+i+'"]').tap();
  if(await page.evaluate(()=>L.state==='q'))await page.locator('#lbtn').tap();
  await expect(page.locator('.cslot.ok, .cslot.bad')).toHaveCount(ex.slots.length);
}
test('motor ve pil iki sırada da çalışır, plastik geçmez',async({page})=>{
 const errors=await hazirla(page,{share:false,sound:false});await ac(page);
 for(const order of [[0,1],[1,0]]){
   await play(page,motor,order);
   await expect(page.locator('.cfig')).toHaveClass(/\blit\b/);
   await expect(page.locator('.cslot.ok')).toHaveCount(2);
   await expect(page.locator('.cslot.bad')).toHaveCount(0);
 }
 await play(page,motor,[1,2]);
 await expect(page.locator('.cfig')).not.toHaveClass(/\blit\b/);
 await expect(page.locator('.cslot.ok')).toHaveCount(1);
 await expect(page.locator('.cslot.bad')).toHaveCount(1);
 hataYok(errors);
});
test('seri LED ve direnç, birden çok lamba ve alternatif parçalar',async({page})=>{
 const errors=await hazirla(page,{share:false,sound:false});await ac(page);
 await play(page,{t:'circuit',q:'LED devresini kur.',slots:['pil','direnc','led'],parts:['pil','led','direnc','silgi']},[1,0,2]);
 await expect(page.locator('.cslot.ok')).toHaveCount(3);
 await play(page,{t:'circuit',q:'İki lamba yak.',slots:['pil','lamba','lamba'],parts:['lamba','silgi','pil','lamba']},[0,3,2]);
 await expect(page.locator('.cslot.ok')).toHaveCount(3);
 const checks=await page.evaluate(()=>({
   overlapping:circuitMatched([['bakir','civi'],'bakir'],['bakir','civi']),
   duplicates:circuitMatched(['lamba','lamba'],['lamba','pil']),
   explicit:circuitMatched(['pil','motor'],['motor','pil'],true),
   sanitized:icEx({t:'circuit',q:'Devre',slots:[['bakir','civi'],'bakir'],parts:['bakir','civi']})!==null,
   impossible:icEx({t:'circuit',q:'Devre',slots:['lamba','lamba'],parts:['pil','lamba']})===null,
   ordered:icEx({t:'circuit',q:'Devre',slots:['pil','motor'],parts:['pil','motor'],ordered:true}).ordered
 }));
 expect(checks).toEqual({overlapping:[true,true],duplicates:[true,false],explicit:[false,false],sanitized:true,impossible:true,ordered:true});
 hataYok(errors);
});
