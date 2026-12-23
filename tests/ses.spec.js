/* Ses ayarı: Türkçe çevrimdışı seçenekler, örnek dinleme, asenkron iptal. */
const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');

test('Türkçe cihaz sesleri seçilir ve son söylenen cümle kazanır',async({page})=>{
 const errors=await hazirla(page,{sound:false});
 await page.addInitScript(()=>{
   window.speechCalls=[];
   window.Capacitor={isNativePlatform:()=>false,Plugins:{TextToSpeech:{
     stop:()=>new Promise(r=>setTimeout(r,20)),
     getSupportedVoices:async()=>({voices:[
       {name:'English',lang:'en-US',localService:true,voiceURI:'en'},
       {name:'Türkçe A',lang:'tr-TR',localService:true,default:true,voiceURI:'tr-a'},
       {name:'Türkçe B',lang:'tr-TR',localService:true,voiceURI:'tr-b'},
       {name:'Remote',lang:'tr-TR',localService:false,voiceURI:'net'}]}),
     speak:async opts=>window.speechCalls.push(opts)
   }}};
 });
 await ac(page,'profil');
 await page.locator('#speechPrefs select').waitFor();
 expect(await page.locator('#speechPrefs option').count()).toBe(2);
 await page.locator('#speechPrefs select').selectOption('tr-b');
 await expect.poll(()=>page.evaluate(()=>window.speechCalls.at(-1)?.voice)).toBe(2);
 await page.evaluate(()=>{window.speechCalls=[];speak('Eski soru');speak('Yeni soru')});
 await expect.poll(()=>page.evaluate(()=>window.speechCalls.map(x=>x.text))).toEqual(['Yeni soru']);
 const opts=await page.evaluate(()=>window.speechCalls[0]);
 expect(opts.volume).toBeLessThan(1);
 expect(opts.rate).toBeLessThan(1);
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('bk-duo-v1')).ttsVoice)).toBe('tr-b');
 expect(await page.evaluate(()=>S.sound)).toBe(false);
 hataYok(errors);
});

test('sık dokunuş efektleri gürültüsüz ve üst üste binmez',async({page})=>{
 const errors=await hazirla(page,{sound:true,share:false});await ac(page);
 const out=await page.evaluate(()=>{
   const oldReady=seReady,oldNote=seNote,oldNoise=seNoise,oldBus=seBus;
   const notes=[];let noise=0;seReady=()=>true;seNote=o=>notes.push(o);seNoise=()=>noise++;seBus=()=>null;
   const oldAC=AC;AC={currentTime:0};SE.last={};
   try{sfx.tap();sfx.tap();sfx.pick();sfx.tick();sfx.tick();return{count:notes.length,noise,maxFreq:Math.max(...notes.map(n=>n.f))}}
   finally{seReady=oldReady;seNote=oldNote;seNoise=oldNoise;seBus=oldBus;AC=oldAC;SE.last={}}
 });
 expect(out).toEqual({count:3,noise:0,maxFreq:830});hataYok(errors)
});
