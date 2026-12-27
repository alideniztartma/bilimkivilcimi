/* Yönetici içerik yayınlarken aynı sorunun verileri ve güvenlik kısıtları korunmalı. */
const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');

test('bütün yerleşik ders sorularının yayın kopyası anlamca aynı kalır',async({page})=>{
 const errors=await hazirla(page,{share:false,sound:false});await ac(page);
 const r=await page.evaluate(()=>{
   const diff=[],missing=[];let n=0;
   function compare(a,b,p){
     if(a===b)return;
     if(Array.isArray(a)&&Array.isArray(b)&&a.length===b.length){a.forEach((x,i)=>compare(x,b[i],p+'['+i+']'));return}
     if(a&&b&&!Array.isArray(a)&&!Array.isArray(b)&&typeof a==='object'&&typeof b==='object'){
       Object.keys(a).filter(k=>!['id','ui','field','ilk'].includes(k)).forEach(k=>compare(a[k],b[k],p+'.'+k));return;
     }
     if(typeof a==='string'&&typeof b==='string'&&a.replace(/</g,'&lt;')===b)return;
     diff.push(p);
   }
   for(const u of U_ORIG)for(const l of u.lessons)for(let i=0;i<l.ex.length;i++){
     const a=l.ex[i],b=icEx(a),key=l.id+'-'+i;n++;
     if(!b){missing.push(key);continue}compare(a,b,key);
   }
   return {n,diff,missing};
 });
 expect(r.n).toBeGreaterThan(500);expect(r.missing).toEqual([]);expect(r.diff).toEqual([]);hataYok(errors);
});

test('yayınlanmış karşılaştırma kodu, kablo eşleri ve Arduino hedefleri bozulmaz',async({page})=>{
 const errors=await hazirla(page,{share:false,sound:false});await ac(page);
 const out=await page.evaluate(()=>{
   const e={t:'kod',q:'Pini kontrol et.',dil:'ino',kod:'if (i<5) {}',sec:[['<','>']],hedef:{yan:{'12':3},senaryolar:[{sensor:10,son:{'8':0}}]},renk:{'12':'sari'}};
   const b=icEx(e),pair=icEx({t:'bagla',q:'Eşle',cift:[[null,'Pil','pil','Enerji'],[null,'Lamba',null,'Işık']]});
   const bad=icEx({t:'bagla',q:'Bozuk',cift:[[null,'A',null],[null,'B',null,'b']]});
   return {kod:b.kod,sec:b.sec,hedef:b.hedef,renk:b.renk,pair:pair.cift,bad,
      safety:icEx({t:'mc',q:'Güvenlik',opts:['A','B'],a:0,guvenlik:true,neden:'A güvenli',sv:[{opts:['C','D'],a:1}]}),
      invalid:icEx({t:'mc',q:'Geçersiz varyant',opts:['A','B'],a:0,sv:[{opts:['X'],a:9}]}).sv||null};
 });
 expect(out.kod).toBe('if (i<5) {}');expect(out.sec).toEqual([['<','>']]);
 expect(out.hedef).toEqual({yan:{'12':3},senaryolar:[{sensor:10,son:{'8':0}}]});
 expect(out.renk).toEqual({'12':'sari'});expect(out.pair).toEqual([[null,'Pil','pil','Enerji'],[null,'Lamba',null,'Işık']]);
 expect(out.bad).toBeNull();expect(out.safety.guvenlik).toBe(true);expect(out.safety.neden).toBe('A güvenli');
 expect(out.safety.sv[0]).toEqual({opts:['C','D'],a:1});expect(out.invalid).toBeNull();hataYok(errors);
});

test('kod içinde etiket gibi görünen yazı sayfaya HTML olarak eklenmez',async({page})=>{
 const errors=await hazirla(page,{share:false,sound:false});await ac(page);
 await page.evaluate(()=>{
  const malicious='<img src=x onerror="window.__injected=1">';
  const ex=icEx({t:'tamir',q:'Kodu onar.',kod:'print("'+malicious+'")',hata:0,sec:['print("'+malicious+'")','print("A")']});
  startMode('preview',{lesson:{id:'roundtrip',title:'Kod',ex:[ex]}});
 });
 await page.locator('.izs[data-s="0"]').tap();
 await expect(page.locator('.izo').first()).toBeVisible();
 expect(await page.locator('#lesson .iz img').count()).toBe(0);
 expect(await page.evaluate(()=>window.__injected||0)).toBe(0);hataYok(errors);
});

test('bozuk yayınlanmış soru kalan soruları ve eski konumsal kimlikleri kaydırmaz',async({page})=>{
 const errors=await hazirla(page,{share:false,sound:false});
 await page.addInitScript(()=>localStorage.setItem('bk-icerik',JSON.stringify({v:1,data:{lessons:{ek02:{rev:10,ex:[{t:'mc',q:'Geçerli soru',opts:['A','B'],a:0},{t:'circuit',q:'Bozuk devre',slots:['pil','motor'],parts:['plastik']}]}}}})));
 await ac(page);
 const r=await page.evaluate(()=>({actual:ALL_LESSONS.find(l=>l.id==='ek02').ex.map(e=>e.q||e.h),original:U_ORIG.flatMap(u=>u.lessons).find(l=>l.id==='ek02').ex.map(e=>e.q||e.h)}));
 expect(r.actual).toEqual(r.original);expect(r.actual.length).toBeGreaterThan(2);hataYok(errors);
});
