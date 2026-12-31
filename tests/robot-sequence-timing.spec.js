/* Sonucu çizildikten sonra açıklanan robot sıralama tahmini. */
const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');
test('kapalı kutu: üç kartın sonucu görünmeden panel açılmaz',async({page})=>{
 const errors=await hazirla(page,{sound:false,tts:false,share:false});
 await page.emulateMedia({reducedMotion:'no-preference'});await ac(page);
 await page.evaluate(()=>startMode('preview',{lesson:{id:'x',title:'Robot',ex:[{t:'sor',sahne:'sirayap',is:'kutu',prg:['kapak','koy','bant'],robot:1,q:'Robot kapalı kutuya kitap koymaya çalıştı. Kitap nerede kaldı?',opts:['Kutunun içinde','Kutunun dışında'],a:1,oynat:['git'],sure:4550}]}}));
 await page.locator('#lesson [data-i="1"]').click();
 const result=await page.evaluate(()=>new Promise(resolve=>{
  const t=performance.now(),g=()=>document.querySelector('#lesson .ia-c [data-a="is"]');let prev=null,changed=0;
  const f=()=>{const now=g()?.innerHTML;if(now&&prev&&now!==prev)changed++;prev=now;
   if(L.state==='fb'){const final=now;requestAnimationFrame(()=>requestAnimationFrame(()=>resolve({changed,stable:g()?.innerHTML===final,ok:L.lastOk,elapsed:performance.now()-t})));return}
   if(performance.now()-t>8000)return resolve({timeout:true});requestAnimationFrame(f)};
  requestAnimationFrame(f)}));
 expect(result.ok).toBe(true);expect(result.changed).toBeGreaterThan(18);expect(result.stable).toBe(true);hataYok(errors);
});
