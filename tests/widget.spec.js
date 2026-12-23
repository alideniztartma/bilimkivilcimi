const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..','android');

test('dört Android widget düzenindeki metin ve görsel kimlikleri RemoteViews ile uyumlu',()=>{
 for(const scene of ['flight','dance','space','lab','treasure','scope','book','clock','moon','cozy','trophy']){expect(fs.statSync(path.join(root,'res','drawable-nodpi','anka_scene_'+scene+'.png')).size).toBeGreaterThan(1000);expect(fs.statSync(path.join(root,'..','img','widgets',scene+'.png')).size).toBeGreaterThan(1000);expect(fs.readFileSync(path.join(root,'..','img','widgets',scene+'.png')).equals(fs.readFileSync(path.join(root,'res','drawable-nodpi','anka_scene_'+scene+'.png')))).toBe(true);}
 const names=['anka_widget','anka_widget_small','anka_widget_wide','anka_widget_week'];
 for(const name of names){
  const xml=fs.readFileSync(path.join(root,'res','layout',name+'.xml'),'utf8');
  for(const [id,type] of [['w_root','Layout'],['w_img','ImageView'],['w_flame','ImageView'],['w_num','ImageView'],...(name.endsWith('_small')?[]:[['w_sub','ImageView']])]){
   const element=xml.match(new RegExp('<([^ >]+)[^>]*android:id="@\\+id/'+id+'"[^>]*>'));
   expect(element, name+' #'+id).not.toBeNull();expect(element[1]).toContain(type);
  }
  if(name.endsWith('_week'))for(let i=0;i<7;i++){
   expect(xml).toMatch(new RegExp('<ImageView[^>]*android:id="@\\+id/w_l'+i+'"'));
   expect(xml).toMatch(new RegExp('<ImageView[^>]*android:id="@\\+id/w_d'+i+'"'));
  }
  const provider=fs.readFileSync(path.join(root,'res','xml',name+'_info.xml'),'utf8');
  expect(provider).toContain('@layout/'+name);
  const preview=provider.match(/android:previewImage="@drawable\/([^"]+)"/)[1];
  expect(fs.statSync(path.join(root,'res','drawable-nodpi',preview+'.png')).size).toBeGreaterThan(1000);
 }
});

test('widget önizlemeleri küçük telefonda sığar, günler ve renkler değişir, dokununca doğru boyut eklenir',async({page})=>{
 const errors=await hazirla(page,{sound:false,share:false});
 await page.addInitScript(()=>{window.pinned=[];window.Capacitor={isNativePlatform:()=>true,Plugins:{SplashScreen:{hide:async()=>{}},Anka:{sync:async()=>{},pinWidget:async o=>{pinned.push(o.size);return{ok:true}}}}}});
 await page.setViewportSize({width:320,height:640});await ac(page,'profil');
 await expect(page.locator('.wadd')).toHaveCount(4);
 await page.evaluate(()=>{S.streak=12;S.lastDay=dkey();renderProfile()});
 await expect(page.locator('.wm.st0')).toHaveCount(4);
 await expect(page.locator('.wl .wak img')).toHaveAttribute('src',/img\/widgets\/(flight|dance|space|lab|treasure|scope)\.png/);
 expect(await page.locator('.wl .wak img').evaluate(i=>i.complete&&i.naturalWidth>0)).toBe(true);
 await expect(page.locator('.wwk .wday')).toHaveCount(7);
 expect(await page.locator('.wwk .wday .on').count()).toBeGreaterThan(0);
 await expect(page.locator('.wl .wnum')).toHaveText('12');
 const geometry=await page.evaluate(()=>{const row=document.querySelector('.wrow');return [...row.querySelectorAll('.wm')].map(w=>({cl:w.className,width:w.getBoundingClientRect().width,row:row.clientWidth,scroll:w.scrollWidth,client:w.clientWidth}))});expect(geometry,JSON.stringify(geometry)).toEqual(geometry.filter(w=>w.width<=w.row&&w.scroll<=w.client+1));
 await page.locator('[data-w="3"]').click();expect(await page.evaluate(()=>pinned)).toEqual([3]);
 await page.evaluate(()=>{S.streak=12;S.lastDay=dkey(new Date(Date.now()-86400000));renderProfile()});
 await expect(page.locator('.wm.st1')).toHaveCount(4);
 await expect(page.locator('.wwk .wday .tod')).toHaveCount(1);
 await page.evaluate(()=>{S.streak=0;S.lastDay=null;renderProfile()});
 await expect(page.locator('.wm.st2')).toHaveCount(4);
 hataYok(errors);
});

test('Android 2×1 düzen seçimi manifestte ilan edilen genişlikle aynı',()=>{
 const xml=fs.readFileSync(path.join(root,'res/xml/anka_widget_wide_info.xml'),'utf8');
 const minimum=+xml.match(/android:minWidth="(\d+)dp"/)[1];
 const java=fs.readFileSync(path.join(root,'java/AnkaCore.java'),'utf8');
 expect(+java.match(/WIDE_MIN_DP = (\d+)/)[1]).toBe(minimum);
 expect(java).toContain('new android.util.SizeF(WIDE_MIN_DP, 40f)');
 expect(java).toContain('w >= WIDE_MIN_DP ? 1 : 2');
});
