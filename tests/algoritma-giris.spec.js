const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');

const IDLER={u1l1:[0,1,2,8,9,10],u2l1:[0,3,2,4,5,7]};

test('giriş derslerinde tek gündelik örnek, altı adım ve güncel içerik',async({page})=>{
 const errors=await hazirla(page,{sound:false});
 await page.addInitScript(()=>localStorage.setItem('bk-icerik',JSON.stringify({v:1,data:{lessons:{u1l1:{title:'Eski algoritma',rev:11,ex:[{t:'mc',q:'Eski soru',opts:['A','B'],a:0}]},u2l1:{title:'Eski döngü',rev:11,ex:[{t:'mc',q:'Eski soru',opts:['A','B'],a:0}]}}}})));
 await ac(page);
 const actual=await page.evaluate(()=>['u1l1','u2l1'].map(id=>{const l=ALL_LESSONS.find(l=>l.id===id);return {id,title:l.title,rev:l.rev,n:l.ex.length,k:l.ex.filter(e=>e.t==='kelime').length,direct:l.ex.slice(3).every(e=>['yuru','dongu'].includes(e.sahne)),boss:l.ex.at(-1).boss,comic:acilisVar(id),ids:l.ex.map(e=>e.id)}}));
 expect(actual).toEqual([['u1l1','Algoritma nedir?'],['u2l1','Tekrar eden adımlar']].map(([id,title])=>({id,title,rev:12,n:6,k:1,direct:true,boss:true,comic:true,ids:IDLER[id].map(i=>id+'-'+i)})));
 hataYok(errors);
});

for(const id of ['u1l1','u2l1']) test(id+' normal ders yolunda gerçek dokunuşlarla baştan sona tamamlanır',async({page})=>{
 const done={yi1:1,yi3:1,yig:1,...(id==='u2l1'?{u1l1:1,u1l2:1,u1l3:1,u1l4:1}:{})};
 const errors=await hazirla(page,{sound:false,tts:false,field:'yazilim',done});
 await ac(page);
 // Start the actual normal lesson, preserving mandatory comic and progress.
 await page.evaluate(id=>startMode('lesson',{lesson:ALL_LESSONS.find(l=>l.id===id)}),id);
 await expect(page.locator('.cz-acilis')).toBeVisible();
 await expect(page.locator('#lbtn')).toHaveText('Başla');
 await expect(page.locator('#lbtn')).toBeDisabled();
 await expect(page.locator('#lbtn')).toBeEnabled({timeout:10000});
 await page.locator('#lbtn').tap();
 const seen=[];
 for(let i=0;i<6;i++){
   await page.waitForFunction(()=>L&&L.state==='q'&&L.cur);
   const d=await page.evaluate(()=>{const e=L.cur.ex;return {id:e.id,t:e.t,a:e.a,keys:e.t==='oyna'?OYN[e.sahne].coz(e):[]};});
   seen.push(d.id);
   if(d.t==='kelime'){
     await expect(page.locator('.kv-ad h2')).toBeVisible();
     await page.locator('#lbtn').tap();
     continue;
   }
   if(d.t==='sor'){
     // Real touch at the displayed option, including a target on the SVG overlay.
     const target=page.locator('#lbody [data-i="'+d.a+'"]').first();
     const b=await target.boundingBox();expect(b).toBeTruthy();
     if(await target.evaluate(e=>e.classList.contains('kv-yer'))){
       // Comic mode also has its own entrance animation; that parent must not
       // move the target while the learner is already able to tap it.
       expect(await target.evaluate(e=>getComputedStyle(e.closest('.ex')).animationName)).toBe('none');
       await page.waitForTimeout(120);const after=await target.boundingBox();
       expect(Math.max(Math.abs(b.x-after.x),Math.abs(b.y-after.y))).toBeLessThan(1);
     }
     await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);
   }else{
     for(const k of d.keys){
       const el=page.locator('#lbody .ia-c [data-k="'+k+'"]').first();
       await expect(el).toBeVisible();
       const b=await el.boundingBox();expect(b).toBeTruthy();
       await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);
       await page.waitForFunction(()=>{const x=L&&L.cur&&IA_ST.get(L.cur.ex._k||L.cur.ex);return !x||L.state==='fb'||!x.st.mesgul},null,{timeout:12000});
     }
   }
   await page.waitForFunction(()=>L&&L.state==='fb'&&L.lastOk,null,{timeout:15000});
   await page.locator('#lbtn').tap();
 }
 expect(seen).toEqual(IDLER[id].map(i=>id+'-'+i));
 await page.waitForFunction(()=>L&&L.state==='end'&&S.done[L.lesson.id]===1);
 expect(await page.evaluate(()=>L.misses)).toBe(0);
 hataYok(errors);
});

test('silinen soru kimliği başka soruya verilmez ve eski ilerleme korunur',async({page})=>{
 const old={oyunlu1:1,yeniDers:['u1l1','u2l1'],xp:280,hearts:4,done:{u1l1:2,u2l1:1},wrong:{'u1l1-1':1,'u1l1-4':1,'u1l1-7':1,'u2l1-3':1,'u2l1-6':1},tekrar:{u1l1:{g:18000,a:1},u2l1:{g:18000,a:1}}};
 const errors=await hazirla(page,old);await ac(page);
 const read=()=>page.evaluate(()=>({xp:S.xp,hearts:S.hearts,done:S.done,wrong:S.wrong,tekrar:S.tekrar,active:Object.keys(S.wrong).filter(k=>EXBYID[k]).sort(),u1:EXBYID['u1l1-1'].is,u2:EXBYID['u2l1-3'].sahne}));
 const expected={xp:old.xp,hearts:old.hearts,done:old.done,wrong:old.wrong,tekrar:old.tekrar,active:['u1l1-1','u2l1-3'],u1:'kutu',u2:'balonpompa'};
 expect(await read()).toEqual(expected);
 await page.reload();await page.waitForFunction(()=>typeof S!=='undefined');expect(await read()).toEqual(expected);hataYok(errors);
});
