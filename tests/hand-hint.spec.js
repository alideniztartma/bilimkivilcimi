/* Parmağın ucu, kod kartı ve sürükleme sahnelerinde görünür. */
const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');
const open=async(page,id='u7l1')=>page.evaluate(id=>{if(L)closeLesson();startMode('preview',{lesson:{id:'x',title:'Parmak',ex:[{...ALL_LESSONS.find(l=>l.id===id).ex[0],boss:false}]}})},id);
async function bounds(page){
 return page.evaluate(()=>{
  const svg=document.querySelector('#lesson .ia-stage svg'),hand=svg.querySelector('.ia-parmak path');
  const all=[...svg.querySelectorAll('.ia-el,.ia-parmak,.ia-dal')].flatMap(e=>e.getAnimations());
  const box=svg.getBoundingClientRect(),out=[];
  all.forEach(a=>a.pause());
  for(let j=0;j<9;j++){
   for(const a of all){a.currentTime=a.effect.getTiming().duration*j/8}
   const h=hand.getBoundingClientRect();
   out.push({left:h.left-box.left,right:box.right-h.right,top:h.top-box.top,bottom:box.bottom-h.bottom});
  }
  return out;
 });
}
test('u7l1: alt kartın işaretçisi bütün karelerde görünür, kart dokunulabilir',async({page})=>{
 const errors=await hazirla(page,{sound:false,tts:false,share:false});await page.emulateMedia({reducedMotion:'no-preference'});await ac(page);await open(page);
 await expect(page.locator('#lesson .ia-parmak path')).toBeVisible();
 for(const b of await bounds(page))expect(Math.min(...Object.values(b))).toBeGreaterThan(0);
 await page.locator('#lesson .ia-c [aria-label="zipla()"]').click();
 const filled=await page.evaluate(()=>IA_ST.get(L.cur.ex._k||L.cur.ex).st.sl[0]);
 expect(filled).toBe('zipla()');
 await page.locator('#lesson .ia-c [data-k="git"]').click();await page.waitForFunction(()=>L.state==='fb');
 expect(await page.evaluate(()=>L.lastOk)).toBe(true);hataYok(errors);
});
test('kenarlardan sürükleme, köşe ve azaltılmış hareket',async({page})=>{
 const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page);await open(page);
 for(const rm of ['no-preference','reduce']){
  await page.emulateMedia({reducedMotion:rm});
  for(const p of [{x:340,y:290},{x:15,y:12},{x:15,y:290,x2:345,y2:20},{x:340,y:20,x2:20,y2:290}]){
   await page.evaluate(p=>{const d=OYN.ekran,H=document.querySelector('#lesson .ia-stage svg').viewBox.baseVal.height;
    const old=d.parmak;d.parmak=()=>({...p,y:Math.min(H-10,p.y),...(p.y2!=null?{y2:Math.min(H-10,p.y2)}:{})});
    IA_ST.get(L.cur.ex._k||L.cur.ex).goster(true);d.parmak=old;
   },p);
   for(const b of await bounds(page))expect(Math.min(...Object.values(b))).toBeGreaterThan(0);
  }
 }
 hataYok(errors);
});
test('ipucu yokken her karede hesaplama yapılmaz; tekrar çıkması ve açık ipucu korunur',async({page})=>{
 const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page);
 await page.evaluate(()=>{const d=OYN.ekran;window.hintCalls=0;window.hintReady=false;d.parmak=()=>{window.hintCalls++;return window.hintReady?{x:80,y:80}:null}});
 await open(page);await page.waitForTimeout(6500);
 const count=await page.evaluate(()=>window.hintCalls);expect(count).toBeGreaterThan(0);expect(count).toBeLessThan(10);
 await page.waitForTimeout(1000);expect(await page.evaluate(n=>window.hintCalls-n,count)).toBeLessThanOrEqual(5);
 await page.evaluate(()=>window.hintReady=true);await expect(page.locator('#lesson .ia-parmak path')).toBeVisible({timeout:1000});
 await page.evaluate(()=>{window.hintReady=false;IA_ST.get(L.cur.ex._k||L.cur.ex).goster(true)});
 await expect(page.locator('#lesson .ia-parmak path')).toHaveCount(0);
 await page.evaluate(()=>{window.hintReady=true;IA_ST.get(L.cur.ex._k||L.cur.ex).goster(true)});
 await expect(page.locator('#lesson .ia-parmak path')).toBeVisible();hataYok(errors);
});
test('program geometrisi aynı durumda önbellekten; kart ve girinti değişince güncel',async({page})=>{
 const errors=await hazirla(page,{sound:false,tts:false,share:false});await ac(page);await open(page);
 const v=await page.evaluate(()=>{
  const e=L.cur.ex,st=IA_ST.get(e._k||e).st,d=OYN.ekran,a=d.olc(e,st),b=d.olc(e,st);st.sl[0]='zipla()';const c=d.olc(e,st),d2=d.olc(e,st);
  st.gi=[false,true,false,false];const g=d.olc(e,st);return{same:a===b,edit:a!==c,cached:c===d2,indent:g!==c}
 });
 expect(v).toEqual({same:true,edit:true,cached:true,indent:true});hataYok(errors);
});
