const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');

test('kutudaki kitap sorusu açık, cevap ve görsel sırası korunuyor',async({page})=>{
  const errors=await hazirla(page,{sound:false,tts:false});await ac(page);
  const r=await page.evaluate(()=>{
    const e=ALL_LESSONS.find(l=>l.id==='u1l1').ex.find(e=>e.q==='Robot kapalı kutuya kitap koymaya çalıştı. Kitap nerede kaldı?');
    if(!e)return null;
    return {q:e.q,answer:e.opts[e.a],scene:e.sahne,object:e.is,steps:e.prg};
  });
  expect(r).not.toBeNull();
  expect(r.answer).toBe('Kutunun dışında');
  expect(r.scene).toBe('sirayap');expect(r.object).toBe('kutu');
  expect(r.steps).toEqual(['kapak','koy','bant']);
  hataYok(errors);
});

test('bildiği konu yeni dersi uzatmaz, önceki yanlış soru dönebilir',async({page})=>{
  const errors=await hazirla(page,{sound:false,tts:false});await ac(page);
  const r=await page.evaluate(()=>{
    const T=new Set(['sor','sec','evet','mc']);
    const prev=ALL_LESSONS.find((l,i)=>l.v===2&&l.ex.some(e=>T.has(e.t)&&!e.boss&&!e.guvenlik&&!e.oyna&&e.id)&&ALL_LESSONS.slice(i+1).some(x=>x.field===l.field&&x.v===2&&!!x.ilk===!!l.ilk));
    const later=ALL_LESSONS.slice(ALL_LESSONS.indexOf(prev)+1).find(x=>x.field===prev.field&&x.v===2&&!!x.ilk===!!prev.ilk);
    const q=prev.ex.find(e=>T.has(e.t)&&!e.boss&&!e.guvenlik&&!e.oyna&&e.id);
    S.done={[prev.id]:1}; S.wrong={};
    const queue=Array.from({length:9},(_,i)=>({id:'fake-'+i,t:'mc'}));
    const known=hatirlaKat(later,queue);
    S.wrong[q.id]=1;const weak=hatirlaKat(later,queue);
    const short=hatirlaKat(later,queue.slice(0,4));
    return {known:known.length,weak:weak.length,repeat:weak.find(e=>e.hatirla)?.id,expected:q.id,short:short.length,original:queue.length};
  });
  expect(r).toMatchObject({known:9,weak:10,short:4,original:9});
  expect(r.repeat).toBe(r.expected);hataYok(errors);
});

test('aralıklı tekrar her seçilen dersi gerçekten sorar',async({page})=>{
  const errors=await hazirla(page,{sound:false,tts:false});await ac(page);
  const r=await page.evaluate(()=>{
    const ds=ALL_LESSONS.filter(tkUygun).slice(0,3);const b=tkGun();
    S.done=Object.fromEntries(ds.map(l=>[l.id,1]));S.tekrar=Object.fromEntries(ds.map(l=>[l.id,{g:b,a:0}]));
    const expected=ds.map(l=>l.id).sort();
    for(let i=0;i<40;i++){
      const t=tkSorular();
      if(t.ex.length>6||JSON.stringify(t.ids.slice().sort())!==JSON.stringify(expected)||expected.some(id=>!t.ex.some(e=>tkDersOf(e)===id)))return false;
    }
    return true;
  });
  expect(r).toBe(true);hataYok(errors);
});
