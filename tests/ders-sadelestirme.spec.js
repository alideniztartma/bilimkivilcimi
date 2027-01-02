const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');
const RETIRED=['ei4','ek14'];

test('iki tekrar dersi kaldırılır; konu, dört alan, güvenlik ve son görev korunur',async({page})=>{
 const errors=await hazirla(page);await ac(page);
 const r=await page.evaluate(()=>({
  count:ALL_LESSONS.length,stages:ALL_LESSONS.reduce((n,l)=>n+l.ex.length,0),units:U.length,fields:FIELDS.map(f=>f.id),
  removed:['ei4','ek14'].some(id=>ALL_LESSONS.some(l=>l.id===id)||allNodes().some(n=>n.id===id)||Object.keys(EXBYID).some(k=>k.startsWith(id+'-'))),
  basic:ALL_LESSONS.find(l=>l.id==='ei3').ex.map(e=>[e.id,e.sahne,!!e.boss]),
  advanced:ALL_LESSONS.find(l=>l.id==='ek15').ex.map(e=>[e.id,e.sahne||e.t,!!e.boss]),
  safety:ALL_LESSONS.find(l=>l.id==='ei2').ex.filter(e=>e.guvenlik).length,
  missions:['eig','ekg5'].every(id=>ALL_LESSONS.find(l=>l.id===id).ex.at(-1).boss)
 }));
 expect(r.count).toBe(128);expect(r.stages).toBe(855);expect(r.units).toBe(31);expect(r.fields).toEqual(['yazilim','mekanik','elektronik','yapayzeka']);expect(r.removed).toBe(false);
 expect(r.basic.map(e=>e[0])).toEqual(Array.from({length:8},(_,i)=>`ei3-${i}`));
 expect(r.basic.slice(6)).toEqual([['ei3-6','dugme',false],['ei3-7','akim',true]]);
 expect(r.advanced.map(e=>e[0])).toEqual(Array.from({length:8},(_,i)=>`ek15-${i}`));expect(r.advanced.slice(6)).toEqual([['ek15-6','sistem',false],['ek15-7','sistem',true]]);
 expect(r.safety).toBe(7);expect(r.missions).toBe(true);hataYok(errors);
});

test('eski XP, kalp, ders tamamlama, hata ve sandık kayıtları kaybolmaz',async({page})=>{
 const old={onb:true,oyunlu1:1,field:'elektronik',xp:451,hearts:4,lessons:37,done:{ei1:1,ei2:1,ei3:1,ei4:3,ei5:1,eig:1,ek13:1,ek14:2},wrong:{'ei4-1':1,'ek14-2':1}};
 const errors=await hazirla(page,old);await ac(page);
 const read=()=>page.evaluate(()=>({xp:S.xp,hearts:S.hearts,lessons:S.lessons,done:[S.done.ei4,S.done.ek14],wrong:[S.wrong['ei4-1'],S.wrong['ek14-2']],vade:wrongLeft(),chest:nodeState(allNodes().find(n=>n.id==='ek5c')),ei0:unitDone(U.findIndex(u=>u.id==='ei0'))}));
 const expected={xp:451,hearts:4,lessons:37,done:[3,2],wrong:[1,1],vade:0,chest:'ready',ei0:true};
 expect(await read()).toEqual(expected);await page.reload();await page.waitForFunction(()=>typeof S!=='undefined');expect(await read()).toEqual(expected);hataYok(errors);
});

test('eski yayın yeni ders başlığını ve alıştırmalarını geri getiremez',async({page})=>{
 const errors=await hazirla(page);
 await page.addInitScript(()=>localStorage.setItem('bk-icerik',JSON.stringify({v:1,data:{lessons:{ei3:{title:'Eski başlık',rev:11,ex:[{t:'mc',q:'Eski soru',opts:['A','B'],a:0}]},ek15:{title:'Eski ölçüm',rev:11,ex:[{t:'mc',q:'Eski ölçüm',opts:['A','B'],a:0}]},ei4:{title:'Kaldırılan',rev:11,ex:[{t:'mc',q:'Eski',opts:['A','B'],a:0}]}}}})));
 await ac(page);
 expect(await page.evaluate(()=>['ei3','ek15'].map(id=>{const l=ALL_LESSONS.find(l=>l.id===id);return[l.title,l.rev,l.ex.length]}))).toEqual([['Devreyi tamamla',12,8],['Ölç, arızayı bul',12,8]]);
 expect(await page.evaluate(()=>ALL_LESSONS.some(l=>l.id==='ei4'))).toBe(false);hataYok(errors);
});

for(const id of ['ei3','ek15'])test(`${id}: son iki yeni adım gerçek ekranda çözülür`,async({page})=>{
 const errors=await hazirla(page,{sound:false});await ac(page);
 for(const i of [6,7]){
  await page.evaluate(([id,i])=>{if(L)closeLesson();const l=ALL_LESSONS.find(l=>l.id===id),e={...l.ex[i],boss:false};startMode('preview',{lesson:{...l,ex:[e]}})},[id,i]);
  await page.waitForTimeout(400);
  const data=await page.evaluate(()=>({t:L.cur.ex.t,a:L.cur.ex.a,ks:L.cur.ex.t==='oyna'?OYN[L.cur.ex.sahne].coz(L.cur.ex):[]}));
  if(data.t==='sor')await page.locator(`#lesson [data-i="${data.a}"]`).first().tap();
  else for(const k of data.ks){const target=page.locator(`#lesson .ia-c [data-k="${k}"]`).first();await expect(target).toBeVisible();await target.tap();await page.waitForFunction(()=>{const x=L&&L.cur&&IA_ST.get(L.cur.ex);return !x||L.state==='fb'||!x.st.mesgul},null,{timeout:12000});}
  await page.waitForFunction(()=>L&&L.state==='fb'&&L.lastOk,null,{timeout:15000});
 }
 hataYok(errors);
});

test('fonksiyon makinesi aynı girdiyi yeni deney saymaz; yeni sayıyı işaret eder',async({page})=>{
 const errors=await hazirla(page,{sound:false});await ac(page);
 await page.evaluate(()=>{const e={...ALL_LESSONS.find(l=>l.id==='yz1').ex[0],boss:false};window._fonk=e;startMode('preview',{lesson:{id:'f',title:'Fonksiyon',ex:[e]}})});
 const tap=async key=>{await page.locator(`#lesson .ia-c [data-k="${key}"]`).first().tap();await page.waitForFunction(()=>{const a=IA_ST.get(window._fonk);return a&&!a.st.mesgul},null,{timeout:10000})};
 await tap('n3');await tap('n3');
 const r=await page.evaluate(()=>{const s=IA_ST.get(window._fonk).st;return{L:s.L,hint:OYN.fonk.parmak(s,window._fonk,2),tried:document.querySelector('#lesson [data-k="n3"]').getAttribute('aria-label')}});
 expect(r).toEqual({L:[[3,5]],hint:{x:112,y:248},tried:'3, denendi'});
 await tap('n5');expect(await page.evaluate(()=>IA_ST.get(window._fonk).st.L)).toEqual([[3,5],[5,7]]);
 await page.locator('#lesson .ia-c [data-k="k0"]').first().tap();await page.waitForFunction(()=>L&&L.state==='fb'&&L.lastOk);hataYok(errors);
});

test('robot alternatif geçerli komutu silmeyi değil çalıştırmayı önerir',async({page})=>{
 const errors=await hazirla(page);await ac(page);
 const r=await page.evaluate(()=>{const ex={harita:['R.*'],yon:1,en:5},s=OYN.iso.bas(ex);s.p=['f','f','r'];return{out:OYN.iso.calis(ex,s.p,2).son,hint:OYN.iso.parmak(s,ex,2),y:OYN.iso.olc(ex).y1+88}});
 expect(r.out).toBe('yildiz');expect(r.hint).toEqual({x:290,y:r.y});hataYok(errors);
});
