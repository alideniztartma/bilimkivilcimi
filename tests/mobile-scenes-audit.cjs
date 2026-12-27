/* İsteğe bağlı bütün sahne dokunma taraması; normal CI'dan ayrı çalışır.
   tests/ içinde: npm ci && npx playwright install chromium
   depo kökünde: python3 -m http.server 8768
   tests/ içinde: node mobile-scenes-audit.cjs 390x844 http://localhost:8768/ */
const {chromium,devices}=require('playwright');
const fs=require('fs');const path=require('path');const os=require('os');
(async()=>{
 const out={results:[],errors:[]};
 const options={args:['--no-sandbox','--disable-dev-shm-usage']};if(process.env.CHROMIUM_PATH)options.executablePath=process.env.CHROMIUM_PATH;
 const browser=await chromium.launch(options);
 const size=process.argv[2]||'390x844', [width,height]=size.split('x').map(Number);
 if(!Number.isInteger(width)||!Number.isInteger(height)||width<250||height<250)throw Error('Boyut örneği: 390x844');
 const base=new URL(process.argv[3]||'http://localhost:8768/');if(!['localhost','127.0.0.1','::1'].includes(base.hostname))throw Error('Yalnız yerel test sunucusu kullanılır.');
 const ctx=await browser.newContext({...devices['Pixel 7'],viewport:{width,height},reducedMotion:'reduce',serviceWorkers:'block'});
 const page=await ctx.newPage();
 page.on('pageerror',e=>out.errors.push(e.message));
 await page.route(/^https?:\/\//,r=>new URL(r.request().url()).origin===base.origin?r.continue():r.abort());
 await page.addInitScript(()=>{if(!localStorage.getItem('bk-duo-v1'))localStorage.setItem('bk-duo-v1',JSON.stringify({v:1,onb:true,sound:false,tts:false,share:false,theme:'dark'}));});
 await page.goto(new URL('index.html',base).href);await page.waitForFunction(()=>typeof ALL_LESSONS!=='undefined'&&typeof startMode==='function');
 let cases=await page.evaluate(()=>U.flatMap(u=>u.lessons.flatMap(l=>l.ex.flatMap((e,i)=>['oyna','yerlestir','bagla'].includes(e.t)?(e.sv||[null]).map((v,n)=>[l.id,i,v?n:null,e.t,e.sahne||'_'+e.t]):[]))));
 if(process.env.AUDIT_FILTER)cases=cases.filter(x=>new RegExp(process.env.AUDIT_FILTER,'u').test(x.join(' ')));
 if(!cases.length)throw Error('Denenecek sahne yok.');
 const file=process.env.AUDIT_OUTPUT||path.join(os.tmpdir(),'bilimkivilcimi-touch-audit-'+size+'.json');
 for(let i=0;i<cases.length;i++){
  const [id,index,variant,t,scene]=cases[i],result={id,index,variant,t,scene,ok:false,taps:0};out.results.push(result);
  try{
   const ks=await page.evaluate(([id,index,variant])=>{
    if(L)closeLesson();const source=ALL_LESSONS.find(l=>l.id===id).ex[index];
    const e=Object.assign({},source,variant==null?{}:source.sv[variant],{boss:false});delete e.sv;
    window._auditEx=e;
    startMode('preview',{lesson:{id:'audit',title:'Mobil deneme',ex:[e]}});
    return OYN[e.t==='oyna'?e.sahne:'_'+e.t].coz(Object.assign({},e,{sahne:e.t==='oyna'?e.sahne:'_'+e.t}));
   },[id,index,variant]);
   for(const k of ks){
    if(await page.evaluate(()=>L.state==='fb'&&L.lastOk))break;
    await page.waitForFunction(()=>L.state==='fb'||!(IA_ST.get(window._auditEx)||{st:{}}).st.mesgul,null,{timeout:12000});
    const loc=page.locator('#lesson .ia-c [data-k="'+k+'"]').first();
    await loc.tap({timeout:4000});result.taps++;
   }
   await page.waitForFunction(()=>L.state==='fb'&&L.lastOk,null,{timeout:12000});
   result.ok=true;
  }catch(e){result.error=String(e).split('\n').slice(0,5).join(' ');}
  if(i%10===0||!result.ok){console.log(i+1,cases.length,result.id,result.scene,result.ok?'OK':result.error);fs.writeFileSync(file,JSON.stringify(out,null,2));}
 }
 await browser.close();fs.writeFileSync(file,JSON.stringify(out,null,2));console.log('FINAL',JSON.stringify({total:out.results.length,ok:out.results.filter(r=>r.ok).length,failed:out.results.filter(r=>!r.ok).length,taps:out.results.reduce((n,r)=>n+r.taps,0),pageErrors:out.errors.length,report:file}));
 if(out.results.some(r=>!r.ok)||out.errors.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exit(1)});
