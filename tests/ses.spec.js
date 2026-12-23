/* Ses ayarı: Türkçe çevrimdışı seçenekler, örnek dinleme, asenkron iptal. */
const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');

test('14 Türkçe cihaz sesinden yalnız iki doğal Anka tonu ve son cümle seçilir',async({page})=>{
 const errors=await hazirla(page,{sound:false});
 await page.addInitScript(()=>{
   window.speechCalls=[];
   window.Capacitor={isNativePlatform:()=>false,Plugins:{TextToSpeech:{
     stop:()=>new Promise(r=>setTimeout(r,20)),
     getSupportedVoices:async()=>({voices:[
       {name:'English',lang:'en-US',localService:true,voiceURI:'en'},
       {name:'Türkçe A natural',lang:'tr-TR',localService:true,default:true,voiceURI:'tr-a',quality:500},
       {name:'Türkçe B enhanced',lang:'tr-TR',localService:true,voiceURI:'tr-b',quality:400},
       ...Array.from({length:12},(_,i)=>({name:'Türkçe Basic '+i,lang:'tr-TR',localService:true,voiceURI:'tr-basic-'+i,quality:200})),
       {name:'Remote natural',lang:'tr-TR',localService:false,voiceURI:'net',quality:500}]}),
     speak:async opts=>window.speechCalls.push(opts)
   }}};
 });
 await ac(page,'profil');
 await page.locator('#speechPrefs select').waitFor();
 expect(await page.locator('#speechPrefs option').count()).toBe(2);
 expect(await page.locator('#speechPrefs option').allTextContents()).toEqual(['Anka · Neşeli','Anka · Sakin']);
 await page.locator('#speechPrefs select').selectOption('calm');
 await expect.poll(()=>page.evaluate(()=>window.speechCalls.at(-1)?.voice)).toBe(2);
 await page.evaluate(()=>{window.speechCalls=[];speak('Eski soru');speak('Yeni soru')});
 await expect.poll(()=>page.evaluate(()=>window.speechCalls.map(x=>x.text))).toEqual(['Yeni soru']);
 const opts=await page.evaluate(()=>window.speechCalls[0]);
 expect(opts.volume).toBeLessThan(1);
 expect(opts.rate).toBeLessThan(1);
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('bk-duo-v1')).ttsVoice)).toBe('tr-b');
 expect(await page.evaluate(()=>S.ttsProfile)).toBe('calm');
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

test('tek Türkçe ses varsa iki ifade tonu ve aynı yerel ses korunur',async({page})=>{
 const errors=await hazirla(page,{ttsVoice:'solo'});
 await page.addInitScript(()=>{window.speechCalls=[];window.Capacitor={isNativePlatform:()=>false,Plugins:{TextToSpeech:{
   stop:async()=>{},getSupportedVoices:async()=>({voices:[{name:'Yabancı',lang:'en-US',localService:true,voiceURI:'en'},{name:'Türkçe',lang:'tr-TR',localService:true,voiceURI:'solo'}]}),
   speak:async o=>window.speechCalls.push(o)
 }}}});
 await ac(page,'profil');await page.locator('#speechPrefs select').waitFor();
 await expect(page.locator('#speechPrefs')).toContainText('tek Türkçe ses');
 await page.locator('#speechPrefs button').click();await expect.poll(()=>page.evaluate(()=>speechCalls.length)).toBe(1);
 await page.locator('#speechPrefs select').selectOption('calm');await expect.poll(()=>page.evaluate(()=>speechCalls.length)).toBe(2);
 const c=await page.evaluate(()=>speechCalls.map(o=>({voice:o.voice,pitch:o.pitch,rate:o.rate})));
 expect(c[0].voice).toBe(1);expect(c[1].voice).toBe(1);expect(c[0].pitch).toBeGreaterThan(c[1].pitch);expect(c[0].rate).toBeGreaterThan(c[1].rate);
 hataYok(errors);
});

for(const enabled of [false,true])test('İlk açılışta sesli okuma '+(enabled?'yalnız onayla açılır':'kapalı, elle dinlemek mümkün'),async({page})=>{
 const errors=await hazirla(page,null);
 await page.addInitScript(()=>{window.speechCalls=[];window.Capacitor={isNativePlatform:()=>false,Plugins:{TextToSpeech:{
   stop:async()=>{},getSupportedVoices:async()=>({voices:[{name:'Türkçe',lang:'tr-TR',localService:true}]}),
   speak:async o=>speechCalls.push(o.text)
 }}}});
 await ac(page);
 await expect(page.locator('#oqTitle')).toHaveText('Merhaba!');await page.locator('#onb [data-onext]').tap();
 await page.locator('#onb [data-of=yazilim]').tap();
 await page.locator('#onb [data-onext]').tap();
 const voice=page.locator('#onb [data-ot]');
 await expect(voice).toHaveAttribute('aria-checked','false');
 if(enabled)await voice.tap();
 await page.waitForTimeout(200);await page.locator('#onb [data-onext]').tap();
 await page.waitForTimeout(200);await page.locator('#onb [data-onext]').tap();
 await expect(page.locator('#lesson')).toBeVisible();
 expect(await page.evaluate(()=>({tts:S.tts,first:iaSesli({ilk:true}),saved:JSON.parse(localStorage.getItem('bk-duo-v1')).tts}))).toEqual({tts:enabled,first:enabled,saved:enabled});
 await page.waitForTimeout(600);
 if(!enabled)expect(await page.evaluate(()=>speechCalls)).toEqual([]);
 await page.evaluate(()=>{closeLesson();const e=ALL_LESSONS.find(l=>l.id==='yi1').ex.find(e=>e.t==='sec');startMode('preview',{lesson:{title:'Ses',ilk:true,ex:[e]}})});
 await page.waitForTimeout(450);
 if(enabled)await expect.poll(()=>page.evaluate(()=>speechCalls.length)).toBeGreaterThan(0);
 else{
   expect(await page.evaluate(()=>speechCalls)).toEqual([]);
   await page.locator('.ex .spk').tap();
   await expect.poll(()=>page.evaluate(()=>speechCalls.length)).toBe(1);
 }
 hataYok(errors);
});
