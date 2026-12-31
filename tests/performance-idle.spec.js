const {test,expect}=require('@playwright/test');
const {hazirla,ac,hataYok}=require('./yardimci');
test('donmuş gösterim kare istemez; tekrar tek animasyon döngüsünü başlatır',async({page})=>{
  const hatalar=await hazirla(page,{});await ac(page);
  const r=await page.evaluate(async()=>{
    const box=document.createElement('div');document.body.appendChild(box);
    const scene='__test_idle_perde';
    let moves=0,scheduled=0,frames=0,tracked;
    OYN[scene]={H:260,bas:()=>({}),ciz:()=>'<rect width="360" height="200"/>',dokun(){},hareket(){moves++}};
    const raf=window.requestAnimationFrame;
    window.requestAnimationFrame=function(fn){
      if(!tracked&&fn.name==='don')tracked=fn;
      if(fn===tracked){scheduled++;return raf.call(window,now=>{frames++;fn(now)})}
      return raf.call(window,fn);
    };
    try{
      const P=KV.perde({sahne:scene,oynat:[],sure:100},box);
      await sleep(120);const activeBefore=frames;
      await P.oyna(false);await sleep(80);
      const frozen=frames,callsAtFreeze=scheduled,movesAtFreeze=moves;
      await sleep(250);
      const idle=frames-frozen,idleSchedule=scheduled-callsAtFreeze,idleMoves=moves-movesAtFreeze;
      const prev=scheduled;P.bas();P.bas();const repeatQueue=scheduled-prev;
      const previousFrames=frames;await sleep(120);const resumed=frames-previousFrames;
      box.remove();await sleep(80);const disconnected=frames;await sleep(150);
      return{activeBefore,idle,idleSchedule,idleMoves,repeatQueue,resumed,afterClose:frames-disconnected};
    }finally{box.remove();delete OYN[scene];window.requestAnimationFrame=raf}
  });
  expect(r.activeBefore).toBeGreaterThan(0);expect(r.idle).toBe(0);expect(r.idleSchedule).toBe(0);expect(r.idleMoves).toBe(0);
  expect(r.repeatQueue).toBe(1);expect(r.resumed).toBeGreaterThan(0);expect(r.afterClose).toBe(0);hataYok(hatalar);
});
test('ders yolu güncel dersi yalnız render süresince önbelleğe alır',async({page})=>{
  const hatalar=await hazirla(page,{});await ac(page);
  const result=await page.evaluate(()=>{
    const filter=ALL_LESSONS.filter;
    let counts=0;
    // Count actual scans during render, without replacing lesson data/state.
    ALL_LESSONS.filter=function(...args){counts++;return filter.apply(this,args)};
    try{
      const fields=FIELDS.map(f=>f.id),results=[];
      const oldField=S.field,oldDone={...S.done};
      for(const field of fields){
        S.field=field;
        const before=counts;renderPath();const scans=counts-before;
        const expected=allNodes().filter(n=>U[n.ui].field===field);
        const matches=expected.every(n=>document.querySelector(`#path [data-node="${n.id}"] .node`).classList.contains(nodeState(n)));
        const current=curLesson(field);
        // Progress changes between renders must immediately move the active lesson.
        if(current)S.done[current.id]=1;
        renderPath();const next=curLesson(field);
        results.push({scans,matches,advances:!next||document.querySelector(`#path [data-node="${next.id}"] .node`).classList.contains('cur')});
        S.done={...oldDone};
      }
      S.field=oldField;renderPath();
      return results;
    }finally{ALL_LESSONS.filter=filter}
  });
  expect(result.every(x=>x.matches&&x.advances&&x.scans<=12)).toBe(true);hataYok(hatalar);
});
