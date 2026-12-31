/* Çizgi roman görünüşü: yalnız ders ekranını giydirir; ilerleme, ses ayarı ve öteki üniteler etkilenmez. */
const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok,eskiTurler}=require('./yardimci');
const baslat=(page,id)=>page.evaluate(id=>startMode('lesson',{lesson:ALL_LESSONS.find(l=>l.id===id)}),id);

test('açılış kısa bir hikâyedir, çocuk Başla deyince ders başlar',async({page})=>{
 const h=await hazirla(page,{sound:true});await ac(page);
 for(const [b,n] of [['iki',2],['tek',1],['serit',3]]){await baslat(page,await page.evaluate(b=>ALL_LESSONS.find(l=>l.ex[0].t==='oyna'&&acilisVar(l.id)&&acilisBicim(l.id)===b).id,b));
  await expect(page.locator('.cz-acilis .cz-kare')).toHaveCount(n);await expect(page.locator('#lbtn')).toHaveText('Başla');
  /* Hikâye bitmeden Başla kapalı; düğme, kare ve Enter dersi başlatmaz */
  await expect(page.locator('#lbtn')).toBeDisabled();await page.locator('.cz-kare').first().click();await page.keyboard.press('Enter');expect(await page.evaluate(()=>L.state)).toBe('moment');await expect(page.locator('#lbtn')).toBeEnabled({timeout:4000});
  expect(await page.evaluate(()=>[...document.querySelectorAll('.cz-balon')].every(b=>b.textContent.trim().split(/\s+/).length<=4))).toBe(true);
  await page.locator('#lbtn').click();expect(await page.evaluate(()=>L.state)).toBe('q');await expect(page.locator('.cr .ia-stage,.cr .ia-kartlar').first()).toBeVisible();await page.evaluate(()=>closeLesson())}
 expect(await page.evaluate(()=>document.querySelector('#lesson').classList.contains('cr'))).toBe(false);hataYok(h)});

test('açılış çoğu derste var, dört biçimde gelir ve ünitede art arda aynı biçim gelmez; ötekiler doğrudan soruyla başlar',async({page})=>{
 const h=await hazirla(page,{sound:false});await ac(page);
 const r=await page.evaluate(()=>({oran:ALL_LESSONS.filter(l=>acilisVar(l.id)).length/ALL_LESSONS.length,yok:ACILIS.kapali.filter(id=>!ALL_LESSONS.some(l=>l.id===id)),bas:U.every(u=>acilisVar(u.lessons[0].id)),kapali:U.filter(u=>{const n=u.lessons.filter(l=>!acilisVar(l.id)).length;return n<1||n>2}).map(u=>u.id),
  ayni:U.filter(u=>{const b=u.lessons.filter(l=>acilisVar(l.id)).map(l=>acilisBicim(l.id));return b.some((x,i)=>i&&x===b[i-1])}).map(u=>u.id)}));
 expect(r.oran).toBeGreaterThan(.6);expect(r).toMatchObject({yok:[],bas:true,kapali:[],ayni:[]});
 for(const id of ['mi4','yi3','u8l2']){await baslat(page,id);expect(await page.evaluate(()=>[L.state,document.querySelector('#lesson').classList.contains('cr'),!!document.querySelector('.moment,.gorev')]),id).toEqual(['q',true,false]);await page.evaluate(()=>closeLesson())}hataYok(h)});

test('merak açılışı: ikinci kare dokununca açılır, Başla ondan sonra; dokunulmazsa kendi açılır',async({page})=>{
 const h=await hazirla(page,{sound:false});await ac(page);const id=await page.evaluate(()=>ALL_LESSONS.find(l=>acilisVar(l.id)&&acilisBicim(l.id)==='merak').id);
 await baslat(page,id);await page.waitForTimeout(2600);await expect(page.locator('#lbtn')).toBeDisabled();await page.locator('.cz-sor').press('Enter');await expect(page.locator('.cz-acilis .cz-balon')).toHaveCount(2);await expect(page.locator('#lbtn')).toBeEnabled({timeout:3000});expect(await page.evaluate(()=>L.state)).toBe('moment');
 await page.evaluate(()=>closeLesson());await baslat(page,id);await expect(page.locator('#lbtn')).toBeEnabled({timeout:9000});await expect(page.locator('.cz-sor')).toHaveCount(0);hataYok(h)});

test('seçme sorusunda dokunmak cevaptır: düğmeye basılmaz, çift dokunma bir kez sayılır, klavyeyle de olur',async({page})=>{
 const h=await hazirla(page,{sound:false,tts:false});await ac(page);
 const ac1=()=>page.evaluate(()=>{if(L)closeLesson();const ex=ALL_LESSONS.find(l=>l.id==='u8l1').ex.filter(e=>e.t==='sor');startMode('preview',{lesson:{id:'x',title:'x',v:2,ex:[ex[0],ex[1]]}});return ex[0].a});
 let a=await ac1();await expect(page.locator('#lbtn')).toHaveText('Birine dokun');await expect(page.locator('#lbtn')).toBeDisabled();
 await page.locator('#lbody [data-i="'+a+'"]').dblclick();await page.waitForFunction(()=>L.state==='fb');expect(await page.evaluate(()=>[L.lastOk,L.combo,L.queue.length])).toEqual([true,1,2]);await expect(page.locator('#lbtn')).toHaveText('Devam');
 a=await ac1();await page.locator('#lbody [data-i="'+((a+1)%3)+'"]').press('Enter');await page.waitForFunction(()=>L.state==='fb');expect(await page.evaluate(()=>[L.lastOk,L.misses])).toEqual([false,1]);
 a=await ac1();await page.keyboard.press('1');await page.waitForFunction(()=>L.state==='fb');hataYok(h)});

test('Büyük meydan okuma ekranı kısa kalır, dokununca hemen geçer',async({page})=>{
 const h=await hazirla(page,{sound:false});await ac(page);
 const git=()=>page.evaluate(()=>{if(L)closeLesson();startMode('lesson',{lesson:ALL_LESSONS.find(l=>l.id==='mi3')});L.kilit=false;L.queue=L.queue.slice(-1);showEx();window.__b=performance.now()});
 await git();const s=await page.evaluate(()=>new Promise(r=>{const k=()=>L.state==='q'?r(performance.now()-__b):setTimeout(k,8);k()}));expect(s).toBeLessThan(1000);expect(s).toBeGreaterThan(450);
 await git();await page.waitForTimeout(120);await page.locator('#lbody').click({position:{x:8,y:8}});expect(await page.evaluate(()=>L.state)).toBe('q');expect(await page.evaluate(()=>L.cur.done||false)).toBe(false);hataYok(h)});

test('sahnenin sesi kareye yazı düşürür; ses efektleri kapalıysa ses motoru hiç kurulmaz',async({page})=>{
 const h=await hazirla(page,{sound:false});await ac(page);await baslat(page,'mi2');await page.locator('#lbtn').click();
 for(const k of ['a','b']){await page.waitForFunction(k=>{const x=IA_ST.get(L.cur.ex._k||L.cur.ex);return !(x&&x.st.mesgul)},k);await page.locator('#lesson [data-k="'+k+'"]').first().press('Enter')}await expect(page.locator('.cz-soz').first()).toBeAttached();
 await page.waitForFunction(()=>L.state==='fb');expect(await page.evaluate(()=>AC)).toBe(null);
 await page.evaluate(()=>{closeLesson();S.sound=true;CIZGI.SES.gum()});expect(await page.evaluate(()=>!!AC)).toBe(true);hataYok(h)});

test('her efekt duyulur bir ses üretir',async({page})=>{
 const h=await hazirla(page,{sound:true});await ac(page);
 const tepe=await page.evaluate(async()=>{const o={};for(const k of Object.keys(CIZGI.SES)){SE.last={};AC=new OfflineAudioContext(2,96000,48000);SE.out=null;SE.noise=null;CIZGI.SES[k]();const d=(await AC.startRendering()).getChannelData(0);o[k]=d.reduce((m,v)=>Math.max(m,Math.abs(v)),0)}AC=null;SE.out=null;SE.noise=null;return o});
 for(const [k,v] of Object.entries(tepe)){expect(v,k).toBeGreaterThan(.02);expect(v,k).toBeLessThan(.9)}hataYok(h)});

test('ders bitince ilerleme eskisi gibi yazılır; elle eklenen eski düzendeki ders eski görünüşünde kalır',async({page})=>{
 const h=await hazirla(page,{sound:false,done:{mi2:2}});await ac(page);await baslat(page,'mi2');await page.evaluate(()=>{L.queue=L.queue.slice(-1);showEx();advance(true)});
 await page.waitForFunction(()=>L.state==='end');expect(await page.evaluate(()=>S.done.mi2)).toBe(3);
 await page.evaluate(()=>closeLesson());await page.evaluate(e=>startMode('preview',{lesson:{id:'x',title:'x',ex:[e]}}),eskiTurler('tamir')[0].e);expect(await page.evaluate(()=>CIZGI.acik||document.querySelector('#lesson').classList.contains('cr'))).toBe(false);hataYok(h)});

test('canlı sahnenin sonucu, gerçek bitiş karesinden önce veya ek beklemeyle gelmez',async({page})=>{
 const h=await hazirla(page,{sound:false,tts:false});await ac(page);
 const observations=await page.evaluate(async()=>{const out={};
  for(const [id,i,k] of [['mig',5,'top'],['mi3',0,'t1'],['mi3',1,null],['mk02',3,null]]){if(L)closeLesson();const l=ALL_LESSONS.find(l=>l.id===id);startMode('preview',{lesson:{...l,is:null,ex:[{...l.ex[i],boss:false}]}});await new Promise(r=>setTimeout(r,250));
   const e=L.cur.ex,st=IA_ST.get(e._k||e)?.st,D=OYN[e.sahne],g=()=>document.querySelector('#lbody .ia-c'),t=performance.now();let first=null,moved=0,last=g()?.innerHTML;
   const result=new Promise(resolve=>{const f=()=>{const next=g()?.innerHTML;if(last!==next){moved++;last=next}const done=st&&D.bitti(st,e);
      if(done&&first===null)first=performance.now();
      if(L.state==='fb'){const panel=performance.now(),same=next;requestAnimationFrame(()=>requestAnimationFrame(()=>resolve({ok:L.lastOk,moved,done:st?!!done:null,delta:first===null?null:panel-first,stable:!st?g()?.innerHTML===same:null,elapsed:panel-t})));return}
      if(performance.now()-t>12000)return resolve({timeout:true});requestAnimationFrame(f)};requestAnimationFrame(f)});
   if(k)document.querySelector(`#lesson .ia-c [data-k="${k}"]`).dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));else document.querySelector(`#lbody [data-i="${l.ex[i].a}"]`).click();
   out[id+i]=await result;
  }return out});
 for(const [k,v] of Object.entries(observations)){expect(v.timeout,k).toBeUndefined();expect(v.ok,k).toBe(true);if(v.done!==null){expect(v.done,k).toBe(true);expect(v.delta,k).toBeLessThan(120)}else{expect(v.stable,k).toBe(true)}}
 hataYok(h)
});
