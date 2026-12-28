const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');

test('telefonda iptal edilen dokunma, yay, balon, eşik ve kablo bırakma sayılmaz',async({page})=>{
  const errors=await hazirla(page,{sound:false,share:false,tts:false});await ac(page);
  const cdp=await page.context().newCDPSession(page);
  const open=async(q)=>{await page.evaluate(ex=>{if(L)closeLesson();startMode('preview',{lesson:{title:'Dokunma',ex:[{t:'oyna',q:'Dene',...ex}]}})},q);await expect(page.locator('.ia-stage > svg')).toBeVisible();await page.waitForTimeout(450)};
  const xy=async(x,y)=>page.evaluate(([x,y])=>{const svg=document.querySelector('.ia-stage > svg'),p=svg.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(svg.getScreenCTM());return{x:q.x,y:q.y,id:1,radiusX:1,radiusY:1,force:1}},[x,y]);
  const state=()=>page.evaluate(()=>({...IA_ST.get(L.cur.ex._k||L.cur.ex).st,done:L.cur.done||false,miss:L.cur.miss||0}));
  const touch=async(type,p)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:p?[p]:[]});

  // A canceled short touch must not roll the ball away.
  await open({sahne:'it',ilk:true});let p=await xy(112,170);await touch('touchStart',p);await touch('touchCancel');
  expect(await state()).toMatchObject({v:0,done:false,miss:0});
  // Real tap still works after cancel, including click suppression reset.
  await page.locator('[data-k="top"]').tap();expect((await state()).v).toBeGreaterThan(0);

  // A pulled spring must return to the last selected launch power, without firing.
  await open({sahne:'kuvvet',guc:4,zemin:'yol'});
  await page.locator('[data-k="art"]').tap();expect((await state()).g).toBe(1);
  p=await xy(85,171);await touch('touchStart',p);await touch('touchMove',await xy(35,171));
  expect((await state()).g).toBeGreaterThan(1);await touch('touchCancel');
  expect(await state()).toMatchObject({g:1,son:0,done:false,miss:0});
  await page.locator('[data-k="art"]').tap();expect((await state()).g).toBe(2);

  // Threshold preview is discarded, committed value stays unchanged.
  await open({sahne:'gun',tur:'isik',alt:25,ust:60});
  p=await xy(170,166);await touch('touchStart',p);await touch('touchMove',await xy(170,114));
  expect((await state()).e).toBeGreaterThan(10);await touch('touchCancel');
  expect(await state()).toMatchObject({e:10,b:10,miss:0,done:false});

  // Rubbing can accumulate genuine charge, but cancel clears temporary offset.
  await open({sahne:'balon'});p=await xy(262,104);
  await touch('touchStart',p);await touch('touchMove',await xy(180,104));expect((await state()).dx).toBeLessThan(-30);
  await touch('touchCancel');expect(await state()).toMatchObject({dx:0,dy:0,miss:0,done:false});

  // Even over the matching terminal, a cancelled wire is neither added nor marked wrong.
  await open({sahne:'_bagla',cift:[['pil','Pil','lamba','Enerji'],['tel','Tel','dugme','İletken']]});
  const row=await page.evaluate(()=>IA_ST.get(L.cur.ex).st.o.indexOf(0));
  p=await xy(148,42);await touch('touchStart',p);await touch('touchMove',await xy(212,42+74*row));
  expect((await state()).dr).not.toBeNull();await touch('touchCancel');
  expect(await state()).toMatchObject({dr:null,b:{},done:false,miss:0});
  await touch('touchStart',p);await touch('touchMove',await xy(212,42+74*row));await touch('touchEnd');
  expect((await state()).b).toEqual({0:1});
  hataYok(errors);
});
