const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok,eskiTurler}=require('./yardimci');

test('borular: üç zorlukta arkadaki boru telefonda gerçekten dokunulabilir',async({page})=>{
 const errors=await hazirla(page,{sound:false,share:false});await ac(page);
 await page.setViewportSize({width:390,height:844});
 for(let sv=0;sv<3;sv++){
   await page.evaluate(([n,base])=>{if(L)closeLesson();const e=Object.assign({},base,base.sv[n]);delete e.sv;startMode('preview',{lesson:{title:'Borular',ex:[e]}})},[sv,eskiTurler('oyna').map(x=>x.e).find(e=>e.sahne==='boru'||e.sv?.some(v=>v.sahne==='boru'))]);
   const btn=page.locator('.ia-stage [data-k="it"]').last();
   await btn.tap();const pipe=page.locator('.ia-stage [data-k="boru"]');await expect(pipe).toBeVisible();
   await pipe.tap({timeout:1600});
   await expect(pipe).toHaveCount(0);
   expect(await page.evaluate(()=>{const s=IA_ST.get(L.cur.ex._k||L.cur.ex).st;return{s:s.n,ark:s.ark,miss:L.cur.miss||0}})).toEqual({s:1,ark:0,miss:0});
 }
 hataYok(errors);
});
