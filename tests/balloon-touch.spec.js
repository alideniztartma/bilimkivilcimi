const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');
test('balon gövdesi ve ipi tek dokunma hedefidir, dokunarak da elektriklenir',async({page})=>{
 const errors=await hazirla(page,{sound:false,share:false});
 await page.emulateMedia({reducedMotion:'reduce'});await page.setViewportSize({width:390,height:844});await ac(page);
 await page.evaluate(()=>startMode('preview',{lesson:{id:'balon-test',title:'Balon',ex:[{t:'oyna',sahne:'balon',q:'Balonu saça sür.'}]}}));
 for(let i=0;i<6;i++){
   const before=await page.evaluate(()=>IA_ST.get(L.cur.ex).st.y);
   await page.locator('.ia-c [data-k="balon"]').tap({timeout:6000});
   await expect.poll(()=>page.evaluate(()=>IA_ST.get(L.cur.ex).st.y)).toBeGreaterThan(before);
 }
 await page.waitForFunction(()=>L.state==='fb'&&L.lastOk,null,{timeout:7000});hataYok(errors);
});
