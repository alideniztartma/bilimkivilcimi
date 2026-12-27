/* #BilimKıvılcımı · Atölye: tam ekran, dik, dokun ve sürükle deney oyunları.
   6 deney, her birinde kısa bölümler. Az yazı: kısa başlık, 1-2 adım, büyük resimler, el animasyonuyla ipucu.
   Bölüm bitince tek cümlelik "neden?" ve küçük bir animasyon. Deney defteri, formül ve kaydırma çubuğu yok. */
'use strict';

/* ================= ORTAK ÇİZİM ================= */
const K={sky:'#F6E9CC',sky2:'#E8D2A6',ink:'#2F2E24',muted:'#6B604A',cream:'#FBF6EA',sand:'#DCC190',terra:'#A3461F',terraL:'#C4602F',ember:'#D9822B',gold:'#EBC27A',
  olive:'#4B5A3A',oliveL:'#7C8F5A',oliveD:'#2F3A28',rust:'#6F3420',garnet:'#8E2B22',stone:'#A39882',stoneD:'#7A705E',steel:'#8C979C',wood:'#A8743F',woodD:'#73491F',
  water:'#5B9DB5',waterD:'#4E92B3',night:'#1B2130',night2:'#232838',board:'#2B3324',copper:'#E3B25A',bulb:'#FFE6A3',glow:'#F2C46A'};
const FNT=(w,s)=>`${w} ${s}px Manrope,"Segoe UI",system-ui,sans-serif`;
function tx(c,s,x,y,o){o=o||{};c.font=o.f||FNT(o.w||800,o.s||16);c.textAlign=o.a||'center';c.textBaseline=o.b||'middle';
  if(o.st){c.lineJoin='round';c.lineWidth=o.sw||4;c.strokeStyle=o.st;c.strokeText(s,x,y)}c.fillStyle=o.c||K.ink;c.fillText(s,x,y)}
function rr(c,x,y,w,h,r){c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r||0);else c.rect(x,y,w,h)}
function circ(c,x,y,r){c.beginPath();c.arc(x,y,Math.max(0,r),0,Math.PI*2)}
function fillR(c,x,y,w,h,col,r){rr(c,x,y,w,h,r);c.fillStyle=col;c.fill()}
function blob(c,col,lw){c.fillStyle=col;c.fill();c.lineWidth=lw||4;c.strokeStyle=K.ink;c.lineJoin='round';c.stroke()}
function star5(c,x,y,r){c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath()}
function seg(c,x1,y1,x2,y2,col,w){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke()}
function tag(c,s,x,y,bg,fg,a){c.font=FNT(800,12);const w=c.measureText(s).width+14,x0=a==='left'?x:a==='right'?x-w:x-w/2;fillR(c,x0,y-11,w,22,bg||K.ink,7);tx(c,s,x0+w/2,y+1,{s:12,c:fg||K.cream})}
const lerp=(a,b,t)=>a+(b-a)*t;
const ntr=(v,d)=>String(+(+v).toFixed(d==null?2:d)).replace('.',',');
let SEED=1;const srnd=()=>(SEED=(SEED*16807)%2147483647)/2147483647;
const SKYST=(()=>{SEED=11;return Array.from({length:60},()=>({x:srnd(),y:srnd()*.7,r:.6+srnd()*1.6,p:srnd()*6}))})();
function skyStars(c,W,H,t,a){SKYST.forEach(s=>{c.globalAlpha=(a==null?1:a)*(.45+.45*Math.sin(t*1.3+s.p));circ(c,s.x*W,s.y*H,s.r);c.fillStyle='#F4EAD6';c.fill()});c.globalAlpha=1}
/* Anka'yı tuvale resim olarak çiz (şekli uygulamadaki anka() ile aynı) */
const AIMG={};
function labAnkaImg(m){if(AIMG[m])return AIMG[m];const im=new Image();try{let s=anka(m,140,null,'').replace(/<ellipse class="lid"[^>]*?(\/>|><\/ellipse>)/g,'');if(!/xmlns=/.test(s))s=s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)}catch(e){}AIMG[m]=im;return im}
function drawAnka(c,m,x,y,w){const im=labAnkaImg(m);if(im.complete&&im.naturalWidth){const h=w*150/140;c.drawImage(im,x-w/2,y-h,w,h)}}

/* ================= İLERLEME ================= */
const lvKey=(id,i)=>id+'-'+i;
const lvDone=(id,i)=>!!S.lab.tasks[lvKey(id,i)];
const lvStars=(id,i)=>Math.max((S.lab.st||{})[lvKey(id,i)]||0,lvDone(id,i)?1:0);
const lvOpen=(id,i)=>i===0||lvDone(id,i-1)||lvDone(id,i);
function labTotal(){return EXPS.reduce((s,x)=>s+x.levels.length,0)}
function labExpDone(id){const x=EXPS.find(e=>e.id===id);return x?x.levels.filter((l,i)=>lvDone(id,i)).length:0}
function labDoneCount(){return EXPS.reduce((s,x)=>s+labExpDone(x.id),0)}
function labStarSum(id){const x=EXPS.find(e=>e.id===id);return x?x.levels.reduce((s,l,i)=>s+lvStars(id,i),0):0}
function labNoteCount(){return 0}
function labAllStars(){return EXPS.reduce((s,x)=>s+labStarSum(x.id),0)}
const expOpen=i=>i<3||EXPS.filter(x=>labExpDone(x.id)>0).length>=i-1;

/* ================= DENEY MOTORU ================= */
let GM=null;
function unmountExp(){if(!GM)return;cancelAnimationFrame(GM.raf);GM.timers.forEach(clearTimeout);try{GM.ro&&GM.ro.disconnect()}catch(e){}
  document.removeEventListener('pointermove',GM.dmove);document.removeEventListener('pointerup',GM.dup);document.removeEventListener('pointercancel',GM.dup);
  try{if(canSpeak)stopSpeak()}catch(e){}const el=$('#xp');if(el)el.remove();document.body.classList.remove('xp-on');xpBg(false);GM=null}
/* Deney açıkken arkadaki sayfa klavyeden ve ekran okuyucudan gizlenir */
function xpBg(on){if(!on&&!$('#lesson').hidden)return;['.app','#tabNav'].forEach(q=>{const e=$(q);if(e)e.inert=on})}
function gLater(fn,ms){if(!GM)return;const me=GM,id=setTimeout(()=>{if(GM===me)fn()},ms);GM.timers.push(id);return id}
const ARR='<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const STAR=n=>`<svg viewBox="0 0 24 24" width="${n}" height="${n}" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z"/></svg>`;

function renderExp(id){
  unmountExp();
  const x=EXPS.find(e=>e.id===id);if(!x){location.hash='#atolye';return}
  S.lab.st=S.lab.st||{};if(!S.lab.seen[id]){S.lab.seen[id]=1;save()}
  let lv=x.levels.findIndex((l,i)=>!lvDone(id,i));if(lv<0)lv=0;
  const el=document.createElement('div');el.className='xp';el.id='xp';el.style.setProperty('--gc',x.col);el.dataset.th=x.dark?'dark':'light';
  el.setAttribute('role','dialog');el.setAttribute('aria-label',x.title+' deneyi');
  el.innerHTML=`<div class="xp-top"><button class="xp-ic" type="button" id="xpBack" aria-label="Atölyeye dön">${ic('rotL',24)}</button>
    <div class="xp-mid"><div class="xp-dots" id="xpDots" role="group" aria-label="Bölümler"></div><span class="xp-lvn" id="xpLvn"></span></div>
    <button class="xp-ic" type="button" id="xpSay" aria-label="Sesli anlat"${canSpeak?'':' hidden'}>${ic('vol',24)}</button></div>
   <div class="xp-goal" id="xpGoal" aria-live="polite"></div>
   <div class="xp-stage" id="xpStage"><canvas id="xpCv" role="img" aria-label="${esc(x.title)} deney alanı"></canvas><div class="xp-hand" id="xpHand" hidden></div><div class="xp-msg" id="xpMsg" hidden></div></div>
   <div class="xp-tray" id="xpTray"></div>
   <div class="xp-win" id="xpWin" hidden></div>`;
  document.body.appendChild(el);document.body.classList.add('xp-on');xpBg(true);el.tabIndex=-1;try{el.focus({preventScroll:true})}catch(e){}
  const cv=$('#xpCv');
  GM={x,lv,cv,c:cv.getContext('2d'),W:400,H:600,sc:1,raf:0,t:0,fx:[],timers:[],over:false,sel:null,drag:null,hand:null,handT:0,sh:0,flash:0,tipT:'',mood:'think'};
  const G=gApi();GM.G=G;
  try{GM.g=x.mk(G)}catch(err){console.error(err);location.hash='#atolye';return}
  /* tuval dokunuşları */
  const pt=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*GM.W,y:(e.clientY-r.top)/r.height*GM.H}};
  GM.pt=pt;
  cv.addEventListener('pointerdown',e=>{if(!GM||GM.over||GM.cdrag!=null)return;hideHand();const p=pt(e);
    if(GM.sel&&GM.g.drop){const ok=GM.g.drop(GM.sel,p);if(ok!==false){selItem(null)}return}
    if(GM.g.down&&GM.g.down(p)){GM.cdrag=e.pointerId;try{cv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()}});
  cv.addEventListener('pointermove',e=>{if(GM&&GM.cdrag===e.pointerId&&GM.g.move)GM.g.move(pt(e))});
  const cend=e=>{if(GM&&GM.cdrag===e.pointerId){GM.cdrag=null;GM.g.up&&GM.g.up(e&&e.type==='pointerup'?pt(e):null)}};
  cv.addEventListener('pointerup',cend);cv.addEventListener('pointercancel',cend);
  /* tepsiden sürükle bırak: [data-drag] öğeleri */
  const tray=$('#xpTray');
  tray.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-drag]');if(!b||b.disabled||!GM||GM.over||GM.drag)return;hideHand();e.preventDefault();
    GM.drag={id:b.dataset.drag,pid:e.pointerId,b,x0:e.clientX,y0:e.clientY,moved:false,ghost:null}});
  GM.dmove=e=>{const d=GM&&GM.drag;if(!d||e.pointerId!==d.pid)return;if(!d.moved&&Math.hypot(e.clientX-d.x0,e.clientY-d.y0)>8){d.moved=true;const gh=document.createElement('div');gh.className='xp-ghost';gh.innerHTML=d.b.querySelector('.xpi-art')?d.b.querySelector('.xpi-art').innerHTML:d.b.innerHTML;el.appendChild(gh);d.ghost=gh;selItem(null)}
    if(d.ghost){d.ghost.style.left=e.clientX+'px';d.ghost.style.top=e.clientY+'px'}};
  GM.dup=e=>{const d=GM&&GM.drag;if(!d||e.pointerId!==d.pid)return;GM.drag=null;if(d.ghost)d.ghost.remove();
    if(!d.moved){sfx.tap();selItem(GM.sel===d.id?null:d.id);return}
    const r=cv.getBoundingClientRect();if(e.type==='pointerup'&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top-30&&e.clientY<=r.bottom){const ok=GM.g.drop&&GM.g.drop(d.id,pt(e));if(ok===false)sfx.bad()}};
  document.addEventListener('pointermove',GM.dmove);document.addEventListener('pointerup',GM.dup);document.addEventListener('pointercancel',GM.dup);
  tray.addEventListener('click',e=>{if(!GM||GM.over)return;const a=e.target.closest('[data-act]');if(a&&!a.disabled&&GM.g.act){hideHand();GM.g.act(a.dataset.act,a.dataset.v,a)}});
  $('#xpBack').onclick=()=>{sfx.tap();location.hash='#atolye'};
  $('#xpSay').onclick=()=>{const L=x.levels[GM.lv];sfx.tap();try{stopSpeak();speak([L.title].concat(L.steps||[]).join('. ')+'. '+(GM.tipT||''))}catch(e){}};
  $('#xpDots').addEventListener('click',e=>{const b=e.target.closest('[data-lv]');if(!b||b.disabled)return;sfx.tap();startLevel(+b.dataset.lv)});
  $('#xpMsg').addEventListener('click',e=>{if(e.target.closest('[data-again]')){sfx.tap();startLevel(GM.lv)}});
  $('#xpWin').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(!b)return;sfx.tap();const a=b.dataset.w;
    if(a==='again')startLevel(GM.lv);else if(a==='next'){if(GM.lv<x.levels.length-1)startLevel(GM.lv+1);else location.hash='#atolye'}
    else if(a==='say'){try{stopSpeak();speak(x.levels[GM.lv].why)}catch(_){}}});
  GM.ro=new ResizeObserver(()=>fitCv());GM.ro.observe($('#xpStage'));fitCv();
  startLevel(lv);
  const session=GM;let last=performance.now();
  const loop=t=>{if(GM!==session)return;const elapsed=Math.max(0,(t-last)/1000),dt=Math.min(.033,elapsed);last=t;if(!document.hidden){if(GM.over){if(GM.wc)try{winAnim(dt)}catch(err){console.error(err)}}else{GM.t+=dt;
    try{GM.g.frame&&GM.g.frame(dt,GM.t,Math.min(.25,elapsed));render(dt);handFrame(dt);if(GM.wc)winAnim(dt)}catch(err){console.error(err)}}}if(GM===session)GM.raf=requestAnimationFrame(loop)};
  GM.raf=requestAnimationFrame(loop);
}
function fitCv(){if(!GM)return;const st=$('#xpStage'),w=st.clientWidth,h=st.clientHeight;if(!w||!h)return;const d=Math.min(window.devicePixelRatio||1,2);
  GM.W=400;GM.H=Math.round(clamp(h/w*400,260,1000));const cw=Math.min(w,h*400/GM.H),ch=cw*GM.H/400;
  GM.cv.width=Math.round(cw*d);GM.cv.height=Math.round(ch*d);GM.cv.style.width=cw+'px';GM.cv.style.height=ch+'px';GM.cv.style.margin='0 auto';GM.sc=GM.cv.width/GM.W;
  if(GM.g&&GM.g.layout)GM.g.layout(GM.W,GM.H);
  // Resizing a canvas clears its pixels, including the final frame of a failed/won round.
  // Keep that frame visible when the feedback text changes the size of the stage.
  if(GM.over&&GM.g&&GM.g.draw)render(0)}
function render(dt){
  const c=GM.c;c.setTransform(GM.sc,0,0,GM.sc,0,0);c.clearRect(0,0,GM.W,GM.H);
  if(GM.sh>0){c.translate((Math.random()-.5)*GM.sh,(Math.random()-.5)*GM.sh);GM.sh=Math.max(0,GM.sh-dt*36)}
  c.save();try{GM.g.draw(c,GM.t,GM.W,GM.H)}finally{c.restore()}
  GM.fx=GM.fx.filter(f=>(f.t+=dt)<f.life);
  GM.fx.forEach(f=>{const k=f.t/f.life;
    if(f.k==='t'){c.globalAlpha=k<.7?1:1-(k-.7)/.3;tx(c,f.s,f.x,f.y-k*40,{s:f.sz||22,c:f.col,st:K.cream,sw:5});c.globalAlpha=1}
    else{f.vy+=f.g*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;c.globalAlpha=1-k;c.save();c.translate(f.x,f.y);c.rotate(f.t*6+f.r);c.fillStyle=f.col;
      if(f.round){circ(c,0,0,f.s/2);c.fill()}else c.fillRect(-f.s/2,-f.s/2,f.s,f.s);c.restore();c.globalAlpha=1}});
  if(GM.flash>0){c.fillStyle=`rgba(255,250,235,${GM.flash})`;c.fillRect(0,0,GM.W,GM.H);GM.flash=Math.max(0,GM.flash-dt*3)}
}
/* El ipucu: tepsideki öğeden tuvaldeki bir noktaya sürükleme ya da bir yere dokunma; çocuk dokununca kaybolur */
function showHand(spec){if(!GM||reduce)return;GM.hand=spec;GM.handT=0;const h=$('#xpHand');h.hidden=false;h.innerHTML='<svg viewBox="0 0 56 64" width="56" height="64" aria-hidden="true"><path d="M20 6a5 5 0 0 1 10 0v22l3-1a5 5 0 0 1 4 1l3-1a5 5 0 0 1 5 2l2 0a5 5 0 0 1 5 5v12c0 9-7 16-16 16h-6c-6 0-11-3-14-8L5 42a5 5 0 0 1 8-6l7 7z" fill="#FBF6EA" stroke="#2F2E24" stroke-width="3" stroke-linejoin="round"/></svg>'}
function hideHand(){if(!GM||!GM.hand)return;GM.hand=null;const h=$('#xpHand');if(h)h.hidden=true}
function handFrame(dt){if(!GM||!GM.hand||reduce)return;GM.handT+=dt;const h=$('#xpHand'),st=$('#xpStage'),sr=st.getBoundingClientRect(),cr=GM.cv.getBoundingClientRect(),s=cr.width/GM.W;
  const cp=p=>({x:cr.left-sr.left+p[0]*s,y:cr.top-sr.top+p[1]*s});
  const elp=sel=>{const e=$(sel);if(!e)return null;const r=e.getBoundingClientRect();return{x:r.left+r.width/2-sr.left,y:r.top+r.height/2-sr.top}};
  const H=GM.hand,per=2.4,k=(GM.handT%per)/per;let a,b;
  a=H.fromEl?elp(H.fromEl):H.from?cp(H.from):null;b=H.toEl?elp(H.toEl):H.to?cp(H.to):null;
  if(!a){if(!b){h.hidden=true;return}a=b}if(!b)b=a;
  const e=k<.15?0:k>.7?1:(k-.15)/.55,q=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,x=lerp(a.x,b.x,q),y=lerp(a.y,b.y,q);
  const press=a===b?(Math.sin(k*Math.PI*2)>0?.88:1):1;
  h.style.transform=`translate(${x-18}px,${y-6}px) scale(${press})`;h.style.opacity=k>.88?String((1-k)/.12):'1';h.hidden=false}
function selItem(id){if(!GM)return;GM.sel=id;$$('#xpTray [data-drag]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.drag===id)))}
function gApi(){return{
  get W(){return GM.W},get H(){return GM.H},get lv(){return GM.lv},get L(){return GM.x.levels[GM.lv]},get busy(){return GM.over},get t(){return GM.t},get sel(){return GM.sel},
  tray(h){$('#xpTray').innerHTML=h;selItem(GM.sel)},
  goal(o){GM.goalO=Object.assign({},GM.goalO||{},o||{});drawGoal()},
  tip(t,mood){if(!GM)return;if(mood)GM.mood=mood;GM.tipT=t||'';drawGoal()},
  hand:showHand,hideHand,
  pop(x,y,s,col,sz){GM.fx.push({k:'t',x,y,s,col:col||K.ink,sz,t:0,life:1.3})},
  burst(x,y,col,n,sp,g,round){if(reduce)return;n=n||14;sp=sp||200;for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=sp*(.35+Math.random()*.65);GM.fx.push({k:'p',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.3,g:g==null?600:g,col:Array.isArray(col)?pick(col):col,s:3+Math.random()*5,r:Math.random()*3,round,t:0,life:.5+Math.random()*.5})}},
  shake(a){if(!reduce)GM.sh=Math.max(GM.sh,a||8)},flash(){if(!reduce)GM.flash=.7},
  later:gLater,win:gWin,fail:gFail
}}
function drawGoal(){if(!GM)return;const x=GM.x,L=x.levels[GM.lv],o=GM.goalO||{},steps=o.steps||L.steps||[],act=o.active==null?-1:o.active;
  $('#xpGoal').innerHTML=`<div class="xg-txt"><b class="xg-t">${esc(o.title||L.title)}</b>${steps.length?`<ol class="xg-steps">${steps.map((s,i)=>`<li class="${i===act?'on':i<act?'done':''}"><span>${i<act?'✓':i+1}</span>${esc(s)}</li>`).join('')}</ol>`:''}${GM.tipT?`<p class="xg-tip">${esc(GM.tipT)}</p>`:''}</div><div class="xg-anka">${anka(GM.mood||'think',64,undefined,GM.mood==='cheer'?'act-jump':GM.mood==='sad'?'act-shake':'')}</div>`}
function drawDots(){const x=GM.x;$('#xpDots').innerHTML=x.levels.map((l,i)=>{const op=lvOpen(x.id,i),s=lvStars(x.id,i);
  return `<button type="button" class="xd ${i===GM.lv?'on':''} ${s?'won':''}" data-lv="${i}" ${op?'':'disabled'} aria-pressed="${i===GM.lv}" aria-label="${i+1}. bölüm${op?(s?', '+s+' yıldız':''):', kilitli'}"></button>`}).join('');
  $('#xpLvn').textContent=`Bölüm ${GM.lv+1}: ${x.levels[GM.lv].short||x.levels[GM.lv].title}`}
function startLevel(i){
  if(!GM)return;const x=GM.x;i=clamp(i,0,x.levels.length-1);GM.lv=i;GM.over=false;GM.fx=[];GM.t=0;GM.sh=0;GM.flash=0;
  if(GM.cdrag!=null){try{GM.cv.releasePointerCapture(GM.cdrag)}catch(_){}GM.cdrag=null}
  if(GM.drag&&GM.drag.ghost)GM.drag.ghost.remove();GM.drag=null;GM.timers.forEach(clearTimeout);GM.timers=[];GM.wc=null;
  $('#xpWin').hidden=true;$('#xpWin').innerHTML='';$('#xpMsg').hidden=true;$('#xpMsg').innerHTML='';hideHand();selItem(null);
  GM.goalO={};GM.tipT='';GM.mood='think';drawDots();drawGoal();
  GM.g.start(i,x.levels[i]);if(GM.g.layout)GM.g.layout(GM.W,GM.H);render(0);if(!reduce){GM.flash=.28;const st=$('#xpStage');if(st){st.classList.remove('xp-swap');void st.offsetWidth;st.classList.add('xp-swap')}}
  if(S.tts&&canSpeak){try{stopSpeak();speak(x.levels[i].title)}catch(e){}}
}
function gWin(stars){
  if(!GM||GM.over)return;GM.over=true;hideHand();
  const x=GM.x,i=GM.lv,k=lvKey(x.id,i),first=!S.lab.tasks[k],prev=lvStars(x.id,i),L=x.levels[i];stars=clamp(Math.round(stars),1,3);
  if(stars>(S.lab.st[k]||0))S.lab.st[k]=stars;
  if(first){S.lab.tasks[k]=dkey();S.day.lab=(S.day.lab||0)+1;smallReward(10,5,x.title+' · '+(i+1)+'. bölüm')}
  else if(stars===3&&prev<3){S.gems+=3;save();renderStats();toast(fi('gem',20)+' Üç yıldız! +3 mozaik taşı')}else save();
  GM.mood='cheer';GM.tipT='';drawGoal();
  const last=i>=x.levels.length-1;
  gLater(()=>{sfx.win();haptic('win');if(first||stars===3)confetti();
    const w=$('#xpWin');w.innerHTML=`<div class="xw-c"><div class="xw-stars" aria-label="${stars} yıldız">${[0,1,2].map(j=>`<i class="${j<stars?'on':''}" style="--d:${.1+j*.22}s">${STAR(j===1?92:72)}</i>`).join('')}</div>
      <h2 class="xw-h">${esc(L.winT||'Başardın!')}</h2>
      <div class="xw-why"><canvas id="xwCv" width="600" height="300" aria-hidden="true"></canvas><div class="xw-row">${canSpeak?`<button class="xp-ic sm" type="button" data-w="say" aria-label="Sesli oku">${ic('vol',22)}</button>`:''}<p>${esc(L.why)}</p></div></div>
      ${stars<3?`<p class="xw-more">${esc(L.three||x.three||'Daha az denemede bitirirsen üç yıldız alırsın.')}</p>`:''}
      <div class="xw-bt"><button class="xw-again" type="button" data-w="again" aria-label="Tekrar oyna">${ic('reset',28)}</button><button class="xw-next" type="button" data-w="next">${last?'Atölyeye dön':'Devam'} ${ARR}</button></div></div>`;
    w.hidden=false;GM.wc={c:$('#xwCv').getContext('2d'),t:0};drawDots();
    if(S.tts&&canSpeak){try{stopSpeak();speak((L.winT||'Başardın')+'. '+L.why)}catch(e){}}
    setTimeout(()=>{const b=w.querySelector('.xw-next');if(b)try{b.focus({preventScroll:true})}catch(_){}},120)},700);
}
function winAnim(dt){const W=GM.wc;W.t+=dt;const c=W.c;c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,300,150);try{GM.x.why&&GM.x.why(c,W.t,GM.lv)}catch(e){console.error(e)}}
function gFail(msg){if(!GM||GM.over)return;GM.over=true;hideHand();sfx.bad();haptic('bad');GM.mood='sad';GM.tipT='';drawGoal();
  gLater(()=>{const m=$('#xpMsg');m.innerHTML=`<div class="xp-retry"><h3>Bir daha dene!</h3><p>${esc(msg||'Yeni bir denemede başarabilirsin.')}</p><button class="xw-next" type="button" data-again>${ic('reset',24)} Tekrar dene</button></div>`;m.hidden=false;const b=m.querySelector('[data-again]');if(b)b.focus({preventScroll:true})},350)}

/* ================= DENEY 1: LAMBAYI YAK (DEVRE) ================= */
function gauss(A,b,n){for(let i=0;i<n;i++){let p=i;for(let r=i+1;r<n;r++)if(Math.abs(A[r][i])>Math.abs(A[p][i]))p=r;[A[i],A[p]]=[A[p],A[i]];[b[i],b[p]]=[b[p],b[i]];
    const d=A[i][i]||1e-12;for(let r=i+1;r<n;r++){const f=A[r][i]/d;if(!f)continue;for(let c=i;c<n;c++)A[r][c]-=f*A[i][c];b[r]-=f*b[i]}}
  const x=new Float64Array(n);for(let i=n-1;i>=0;i--){let s=b[i];for(let c=i+1;c<n;c++)s-=A[i][c]*x[c];x[i]=s/(A[i][i]||1e-12)}return x}
const RBAT=.05,LREF=1/(1.05*1.05);
/* Simülasyon: bir pilli devrede motor ve zil, ampul gibi basitleştirilmiş elektrik yükleridir. */
const LAB_LOAD=k=>['L','M','Z'].includes(k);
/* e.k: B pil, L lamba, w kablo; diğerleri (boşluk ?, anahtar S) e.on açıksa kablo gibi */
function solveCircuit(E){
  const id={};let n=0;const nid=p=>{const k=p[0]+','+p[1];if(id[k]==null)id[k]=n++;return id[k]};E.forEach(e=>{e.ia=nid(e.a);e.ib=nid(e.b)});
  const A=Array.from({length:n},()=>new Float64Array(n)),I=new Float64Array(n),add=(a,b,g)=>{A[a][a]+=g;A[b][b]+=g;A[a][b]-=g;A[b][a]-=g};
  E.forEach(e=>{if(e.k==='B'){add(e.ia,e.ib,1/RBAT);I[e.ib]+=1/RBAT;I[e.ia]-=1/RBAT}else if(LAB_LOAD(e.k))add(e.ia,e.ib,1);else if(e.k==='w'||e.on)add(e.ia,e.ib,1000)});
  for(let i=0;i<n;i++)A[i][i]+=1e-9;
  const g0=E.find(e=>e.k==='B').ia;for(let j=0;j<n;j++)A[g0][j]=0;A[g0][g0]=1;I[g0]=0;
  const v=gauss(A,I,n);
  E.forEach(e=>{const dv=v[e.ia]-v[e.ib];e.I=e.k==='B'?(1-(v[e.ib]-v[e.ia]))/RBAT:LAB_LOAD(e.k)?dv:(e.k==='w'||e.on)?dv*1000:0;
    if(LAB_LOAD(e.k)){const b=e.I*e.I/LREF;e.br=b;e.st=b<.1?'off':b<.6?'dim':b<=2.2?'full':'over'}});
  const bat=E.find(e=>e.k==='B'),L={};E.filter(e=>LAB_LOAD(e.k)).forEach(e=>L[e.name]=e.st);
  return{short:Math.abs(bat.I)>4,L,bat:bat.I}}
const WIRE_ART='<svg viewBox="0 0 24 70" width="22" height="62" aria-hidden="true"><path d="M12 8v54" stroke="#D9822B" stroke-width="13" stroke-linecap="round"/><circle cx="12" cy="8" r="5" fill="#8C979C"/><circle cx="12" cy="62" r="5" fill="#8C979C"/></svg>';
function mkDevre(G){
  const D={E:[],pieces:0,res:null,lit:0,okT:0,shorts:0,moves:0,smoke:0,box:null,s:60};
  const P=q=>({x:D.box.x+(q[0]-D.box.mx)*D.s,y:D.box.y+(q[1]-D.box.my)*D.s});
  const mid=e=>{const a=P(e.a),b=P(e.b);return{x:(a.x+b.x)/2,y:(a.y+b.y)/2,a,b,vert:Math.abs(a.x-b.x)<1}};
  function tray(){const L=G.L;G.tray(`<div class="xpt-row">${L.n?`<button type="button" class="xpi" data-drag="kablo" ${D.pieces?'':'disabled'}><span class="xpi-art">${WIRE_ART}</span><span class="xpi-n">Kablo</span><b class="xpi-c">${D.pieces}</b></button>`:''}
    <div class="xpt-info"><b>${esc(L.infoT||'Elektrik bir yol arar')}</b><p>${esc(L.info||'Yol pilden çıkıp yine pile dönmeli. Boşluk varsa lamba yanmaz.')}</p></div></div>`)}
  function solve(){D.res=solveCircuit(D.E);
    if(D.res.short){D.shorts++;D.smoke=2.2;sfx.bad();haptic('bad');G.shake(9);const b=D.E.find(e=>e.k==='B'),m=mid(b);G.burst(m.x,m.y,['#7A705E','#A39882','#D8C7A4'],18,120,-60,true);
      G.tip('Kısa devre! Kablo lambayı atlayıp pilin iki ucunu bağladı. O kabloyu çıkar.','wow')}
    else if(G.L.ok(D.res)){D.okT=0;sfx.ok();G.tip('',' cheer'.trim())}
    else{const anyLit=Object.values(D.res.L).some(s=>s==='full'||s==='dim');
      if(D.pieces===0&&!anyLit&&!D.E.some(e=>e.k==='S'&&!e.on))G.tip('Bir yerde hâlâ boşluk var. Yolu takip et!','think');
      else if(Object.values(D.res.L).includes('dim'))G.tip('Lamba sönük yanıyor. Her lambaya kendi yolunu ver.','think');
      else G.tip('','think')}
    const L=G.L,st=L.steps||[];let act=0;if(L.steps&&st.length>1){act=D.pieces===0?1:0;if(L.n===0)act=D.res.L.Motor==='full'?1:0;if(L.short==='Zil ve ışık')act=D.res.L.Zil==='full'&&D.res.L.Lamba==='full'?1:0}if(!D.res.short&&L.ok(D.res))act=st.length;G.goal({active:act})}
  return{
    start(i,L){D.E=L.edges.map(e=>({a:[e[0],e[1]],b:[e[2],e[3]],k:e[4],on:e[4]==='S'?!!e[5]:false,name:LAB_LOAD(e[4])?e[5]:(e[6]||''),user:false}));
      D.pieces=L.n;D.shorts=0;D.moves=0;D.okT=-1;D.lit=0;D.smoke=0;tray();D.box=null;this.layout(G.W,G.H);solve();
      if(L.hand){const slot=D.E.find(e=>e.k==='?');const m=mid(slot);G.hand({fromEl:'#xpTray [data-drag]',to:[m.x,m.y]})}},
    layout(W,H){const xs=D.E.flatMap(e=>[e.a[0],e.b[0]]),ys=D.E.flatMap(e=>[e.a[1],e.b[1]]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
      D.s=Math.min((W-110)/Math.max(1,x1-x0),(H-150)/Math.max(1,y1-y0),110);D.box={mx:(x0+x1)/2,my:(y0+y1)/2,x:W/2,y:H/2+20}},
    drop(id,p){if(D.okT>=0||id!=='kablo'||!D.pieces)return false;let best=null,bd=60;D.E.forEach(e=>{if(e.k!=='?'||e.on)return;const m=mid(e),d=Math.hypot(p.x-m.x,p.y-m.y);if(d<bd){bd=d;best=e}});
      if(!best){G.tip('Kabloyu sarı kesikli boşluğa bırak.','think');return false}
      best.on=true;best.user=true;D.pieces--;D.moves++;sfx.thud();haptic('tap');const m=mid(best);G.burst(m.x,m.y,[K.gold,K.ember],10,140);tray();solve();return true},
    down(p){if(G.busy||D.okT>=0)return false;for(const e of D.E){const m=mid(e);if(Math.hypot(p.x-m.x,p.y-m.y)>34)continue;
        if(e.k==='S'){e.on=!e.on;D.moves++;sfx.tick();haptic('tap');solve();return false}
        if(e.k==='?'&&e.on){e.on=false;D.pieces++;D.moves++;sfx.tap();tray();solve();return false}}return false},
    hover(){return false},
    frame(dt){if(D.smoke>0)D.smoke-=dt;
      const lit=D.res&&!D.res.short&&D.E.some(e=>e.k==='L'&&['full','over'].includes(D.res.L[e.name]));D.lit=lerp(D.lit,lit?1:0,Math.min(1,dt*4));
      if(D.res&&!D.res.short&&G.L.ok(D.res)&&D.okT>=0&&!G.busy){D.okT+=dt;if(D.okT>1.1){const st=D.shorts===0&&D.moves<=G.L.n+(G.L.sw||0)+1?3:D.shorts<=1?2:1;G.win(st)}}},
    draw(c,t,W,H){
      /* Anka'nın odası: karanlık, lamba yanınca ısınıyor */
      c.fillStyle=K.night;c.fillRect(0,0,W,H);
      c.fillStyle=`rgba(246,233,204,${D.lit*.9})`;c.fillRect(0,0,W,H);
      const wx=W-108,wy=14;fillR(c,wx,wy,92,82,lerp(0,1,D.lit)>.5?'#8FB7D4':'#141A28',8);c.lineWidth=6;c.strokeStyle='#3A3F52';rr(c,wx,wy,92,82,8);c.stroke();seg(c,wx+46,wy,wx+46,wy+82,'#3A3F52',4);seg(c,wx,wy+41,wx+92,wy+41,'#3A3F52',4);
      if(D.lit<.5){circ(c,wx+70,wy+22,10);c.fillStyle='#F1E8D0';c.fill();circ(c,wx+75,wy+19,8);c.fillStyle='#141A28';c.fill()}
      /* tahta */
      const xs=D.E.flatMap(e=>[P(e.a).x,P(e.b).x]),ys=D.E.flatMap(e=>[P(e.a).y,P(e.b).y]),bx0=Math.min(...xs)-44,bx1=Math.max(...xs)+44,by0=Math.min(...ys)-48,by1=Math.max(...ys)+54;
      fillR(c,bx0+4,by0+8,bx1-bx0,by1-by0,'rgba(0,0,0,.3)',22);rr(c,bx0,by0,bx1-bx0,by1-by0,22);blob(c,K.woodD,5);
      c.globalAlpha=.25;for(let y=by0+18;y<by1-10;y+=22)seg(c,bx0+16,y,bx1-16,y,'#5A3816',3);c.globalAlpha=1;
      const R=D.res||{L:{}};
      D.E.forEach(e=>{const m=mid(e),a=m.a,b=m.b;
        if(e.k==='?'&&!e.on){const pu=.45+.45*Math.sin(t*5);c.save();c.globalAlpha=.4+pu*.6;c.setLineDash([9,7]);c.lineWidth=4;c.strokeStyle=K.gold;
          if(m.vert)rr(c,m.x-22,Math.min(a.y,b.y)+10,44,Math.abs(b.y-a.y)-20,14);else rr(c,Math.min(a.x,b.x)+10,m.y-22,Math.abs(b.x-a.x)-20,44,14);c.stroke();c.restore();
          seg(c,a.x,a.y,lerp(a.x,b.x,.16),lerp(a.y,b.y,.16),K.ember,12);seg(c,b.x,b.y,lerp(b.x,a.x,.16),lerp(b.y,a.y,.16),K.ember,12);return}
        if(e.k==='S'){const ax=lerp(a.x,b.x,.3),ay=lerp(a.y,b.y,.3),bx2=lerp(a.x,b.x,.7),by2=lerp(a.y,b.y,.7);seg(c,a.x,a.y,ax,ay,K.ember,12);seg(c,b.x,b.y,bx2,by2,K.ember,12);
          const ang=Math.atan2(by2-ay,bx2-ax)-(e.on?0:.55);const len=Math.hypot(bx2-ax,by2-ay);seg(c,ax,ay,ax+Math.cos(ang)*len,ay+Math.sin(ang)*len,K.ink,8);
          circ(c,ax,ay,8);blob(c,K.cream,3);circ(c,bx2,by2,8);blob(c,K.cream,3);circ(c,ax+Math.cos(ang)*len,ay+Math.sin(ang)*len,7);blob(c,K.terra,3);
          tag(c,e.on?'Kapalı (Geçer)':'Açık (Kesik)',m.x,m.y+30,e.on?K.olive:K.garnet);return}
        seg(c,a.x,a.y,b.x,b.y,e.user?'#E8A24A':K.ember,12);
        if(e.user){[a,b].forEach(q=>{circ(c,lerp(q.x,m.x,.18),lerp(q.y,m.y,.18),4);c.fillStyle=K.steel;c.fill()})}
        if(e.k==='B'){c.save();c.translate(m.x,m.y);if(!m.vert)c.rotate(Math.PI/2);const sk=D.smoke>0?Math.sin(t*50)*2:0;c.translate(sk,0);
          rr(c,-26,-36,52,72,10);blob(c,K.olive,4);rr(c,-26,-36,52,24,10);c.fillStyle=K.ember;c.fill();fillR(c,-9,-46,18,12,K.steel,3);c.strokeStyle=K.ink;c.lineWidth=3;rr(c,-9,-46,18,12,3);c.stroke();
          seg(c,-7,18,7,18,K.cream,4);seg(c,0,11,0,25,K.cream,4);c.restore();tag(c,'Pil',m.x-(m.vert?0:0),m.y+(m.vert?52:40));
          if(D.smoke>0){c.globalAlpha=Math.min(1,D.smoke)*.6;for(let k=0;k<3;k++){circ(c,m.x+Math.sin(t*3+k)*8,m.y-50-((t*40+k*20)%60),10+k*3);c.fillStyle='#8C8577';c.fill()}c.globalAlpha=1}}
        if(e.k==='M'||e.k==='Z'){const st=R.L[e.name]||'off',on=!R.short&&st!=='off';c.save();c.translate(m.x,m.y);circ(c,0,0,23);blob(c,on?K.gold:K.steel,3);if(e.k==='M'){c.rotate(on?t*(st==='dim'?4:12):0);[-1,1].forEach(i=>{rr(c,i*8-4,-14,8,28,4);blob(c,K.olive,2)});circ(c,0,0,5);blob(c,K.ink,2)}else{tx(c,'♪',0,0,{s:27,c:K.ink});if(on){for(let j=0;j<2;j++){c.beginPath();c.arc(0,0,30+9*j,-.6,.6);c.strokeStyle=K.gold;c.lineWidth=3;c.stroke()}}}c.restore();tag(c,e.name,m.x,m.y+32);}
        if(e.k==='L'){const st=R.L[e.name]||'off',br=st==='full'||st==='over'?1:st==='dim'?.4:0,fl=br?(.9+.1*Math.sin(t*20)):0;
          if(br){c.globalAlpha=.35*br*fl;circ(c,m.x,m.y-6,60*br+10);c.fillStyle=K.glow;c.fill();c.globalAlpha=1}
          c.beginPath();c.moveTo(m.x,m.y-34);c.bezierCurveTo(m.x-28,m.y-34,m.x-28,m.y+2,m.x-12,m.y+10);c.lineTo(m.x+12,m.y+10);c.bezierCurveTo(m.x+28,m.y+2,m.x+28,m.y-34,m.x,m.y-34);
          blob(c,br?(br>.5?K.bulb:'#F3D9A0'):'#C9C2B0',4);fillR(c,m.x-12,m.y+10,24,12,K.steel,3);c.strokeStyle=K.ink;c.lineWidth=3;rr(c,m.x-12,m.y+10,24,12,3);c.stroke();
          c.beginPath();c.moveTo(m.x-7,m.y);c.lineTo(m.x-3,m.y-12);c.lineTo(m.x+3,m.y-4);c.lineTo(m.x+7,m.y-14);c.strokeStyle=br?K.ember:'#7A705E';c.lineWidth=2.5;c.stroke();
          tag(c,e.name==='Lamba'?'Lamba':'Lamba '+e.name,m.x,m.y+36,K.ink,K.cream,undefined);}
      });
      /* akan elektrik: kapalı yollarda kayan ışık noktaları */
      if(D.res&&!D.res.short){D.E.forEach(e=>{if(!(Math.abs(e.I||0)>.05))return;if(e.k==='?'&&!e.on)return;if(e.k==='S'&&!e.on)return;
        let a=P(e.a),b=P(e.b);if(e.I<0){const q=a;a=b;b=q}if(e.k==='B'){const q=a;a=b;b=q}
        const len=Math.hypot(b.x-a.x,b.y-a.y),sp=Math.min(3,Math.abs(e.I))*60,off=(t*sp)%22;c.fillStyle='#FFF3C4';
        for(let d=off;d<len;d+=22){circ(c,lerp(a.x,b.x,d/len),lerp(a.y,b.y,d/len),3.2);c.fill()}})}
      /* düğüm noktaları */
      const seen={};D.E.forEach(e=>[e.a,e.b].forEach(q=>{const k=q+'';seen[k]=(seen[k]||0)+1}));
      Object.keys(seen).forEach(k=>{if(seen[k]<3)return;const q=k.split(',').map(Number),p=P(q);circ(c,p.x,p.y,7);c.fillStyle=K.ink;c.fill()});
    }
  };
}

/* ================= DENEY 2: SU TANKI (YÜZER Mİ, BATAR MI?) ================= */
const LIQ={tatli:{n:'Tatlı su',d:1,col:'#6AAAC6',top:'#8CC0D6'},tuzlu:{n:'Tuzlu su',d:1.2,col:'#7DB9C2',top:'#A2D0D6'},yag:{n:'Zeytinyağı',d:.91,col:'#C9B04A',top:'#DCC76A'}};
const OBJ={
  tahta:{n:'Tahta',d:.6,r:20,dr:(c,r)=>{rr(c,-r*1.4,-r*.5,r*2.8,r,5);blob(c,K.wood,3);seg(c,-r,-2,r*.6,-2,K.woodD,2)}},
  tas:{n:'Taş',d:2.6,r:18,dr:(c,r)=>{c.beginPath();c.moveTo(-r,r*.7);c.lineTo(-r*.8,-r*.4);c.lineTo(-r*.1,-r*.8);c.lineTo(r*.8,-r*.5);c.lineTo(r,r*.7);c.closePath();blob(c,K.stoneD,3)}},
  elma:{n:'Elma',d:.8,r:18,dr:(c,r)=>{circ(c,0,2,r);blob(c,'#C4302B',3);c.beginPath();c.moveTo(0,-r+2);c.quadraticCurveTo(4,-r-8,11,-r-6);c.strokeStyle=K.olive;c.lineWidth=3;c.stroke()}},
  anahtar:{n:'Anahtar',d:7.8,r:16,dr:(c,r)=>{circ(c,-r*.6,0,r*.55);blob(c,K.gold,3);fillR(c,-r*.1,-3,r*1.4,6,K.gold);c.strokeStyle=K.ink;c.lineWidth=3;rr(c,-r*.1,-3,r*1.4,6,2);c.stroke();fillR(c,r*.9,0,4,8,K.ink);circ(c,-r*.6,0,r*.2);c.fillStyle=K.ink;c.fill()}},
  mantar:{n:'Mantar tıpa',d:.24,r:15,dr:(c,r)=>{rr(c,-r*.7,-r,r*1.4,r*2,4);blob(c,'#C9A06A',3);[[-.2,-.4],[.2,.2],[-.1,.5]].forEach(([a,b])=>{circ(c,a*r,b*r,2);c.fillStyle='#8A6A3E';c.fill()})}},
  para:{n:'Bozuk para',d:8.9,r:14,dr:(c,r)=>{c.beginPath();c.ellipse(0,0,r,r*.95,0,0,7);blob(c,K.copper,3);tx(c,'1',0,1,{s:13,c:K.rust})}},
  buz:{n:'Buz küpü',d:.92,r:16,dr:(c,r)=>{rr(c,-r,-r,r*2,r*2,5);blob(c,'#DDF1F7',3);seg(c,-r*.5,-r*.5,r*.1,-r*.5,'#FFFFFF',4)}},
  uzum:{n:'Üzüm',d:1.08,r:12,dr:(c,r)=>{c.beginPath();c.ellipse(0,0,r*.85,r,0,0,7);blob(c,'#6E3A7A',3);circ(c,-3,-4,2.5);c.fillStyle='rgba(255,255,255,.6)';c.fill()}},
  yumurta:{n:'Yumurta',d:1.03,r:17,dr:(c,r)=>{c.beginPath();c.ellipse(0,0,r*.8,r,0,0,7);blob(c,'#FBF3E2',3);c.beginPath();c.ellipse(-4,-5,3,5,0,0,7);c.fillStyle='#FFFFFF';c.fill()}},
  patates:{n:'Patates',d:1.08,r:17,dr:(c,r)=>{c.beginPath();c.ellipse(0,0,r*1.2,r*.8,.2,0,7);blob(c,'#C79A5B',3);[[-.4,-.2],[.4,.1],[0,.3]].forEach(([a,b])=>{circ(c,a*r,b*r,1.8);c.fillStyle='#8A6A3E';c.fill()})}},
  top:{n:'Plastik top',d:.1,r:17,dr:(c,r)=>{circ(c,0,0,r);blob(c,K.ember,3);c.beginPath();c.arc(0,0,r,-.6,.6);c.strokeStyle=K.cream;c.lineWidth=4;c.stroke()}}
};
function mkSu(G){
  const S2={q:[],cur:null,objs:[],phase:'ask',mist:0,liq:'tatli',tk:{},boat:null,intro:0,pour:0};
  const TK=()=>{const W=G.W,H=G.H,x0=34,x1=W-34,top=64,bot=H-20,surf=top+Math.min(110,(bot-top)*.28);return{x0,x1,top,bot,surf}};
  function ask(){const L=G.L;S2.cur=null;S2.phase='ask';
    if(!S2.q.length){G.goal({active:3});const st=S2.mist===0?3:S2.mist===1?2:1;G.later(()=>G.win(st),700);return}
    const id=S2.q.shift(),o=OBJ[id],tk=TK();S2.cur={id,o,x:(tk.x0+tk.x1)/2,y:tk.top-10,vy:0,vx:0,r:o.r*1.25,ang:0,set:false,slot:null};
    G.goal({title:o.n+' yüzer mi, batar mı?',steps:['Tahmin et','Bırak','Gör'],active:0});
    G.tray(`<div class="xpt-2"><button type="button" class="xpb up" data-act="g" data-v="up"><span class="xpb-art"><svg viewBox="0 0 88 70" width="80" height="64" aria-hidden="true"><rect x="2" y="2" width="84" height="66" rx="12" fill="#DDEFF4"/><path d="M2 34q10-7 21 0t21 0 21 0 21 0v22a12 12 0 0 1-12 12H14A12 12 0 0 1 2 56z" fill="#6AAAC6"/><ellipse cx="44" cy="27" rx="12" ry="14" fill="#FBF3E2" stroke="#2F2E24" stroke-width="4"/></svg></span><b>Yüzer</b><small>üstte kalır</small></button>
      <button type="button" class="xpb down" data-act="g" data-v="down"><span class="xpb-art"><svg viewBox="0 0 88 70" width="80" height="64" aria-hidden="true"><rect x="2" y="2" width="84" height="66" rx="12" fill="#DDEFF4"/><path d="M2 18q10-7 21 0t21 0 21 0 21 0v38a12 12 0 0 1-12 12H14A12 12 0 0 1 2 56z" fill="#4E92B3"/><ellipse cx="44" cy="50" rx="12" ry="14" fill="#FBF3E2" stroke="#2F2E24" stroke-width="4"/></svg></span><b>Batar</b><small>dibe iner</small></button></div>`)}
  function slotFor(float){const tk=TK(),list=S2.objs.filter(o=>o.float===float),n=list.length,cols=5,w=(tk.x1-tk.x0)/cols;return tk.x0+w*(n%cols+.5)}
  function boatTray(){const B=S2.boat,L=G.L;G.tray(`<div class="xpt-row">${L.crates.map((m,i)=>`<button type="button" class="xpi" data-act="crate" data-v="${i}"><span class="xpi-art">${crateSvg(m)}</span><span class="xpi-n">${m} kg</span></button>`).join('')}
    <button type="button" class="xpb go" data-act="sail" ${B.load>=L.need?'':'disabled'}><b>Yola çık</b><small>${B.load} / ${L.need} kg</small></button></div>`)}
  function crateSvg(m){const s=Math.round(26+m/12);return `<svg viewBox="0 0 60 60" width="${s}" height="${s}" aria-hidden="true"><rect x="4" y="4" width="52" height="52" rx="6" fill="#A8743F" stroke="#2F2E24" stroke-width="5"/><path d="M4 4l52 52M56 4L4 56" stroke="#73491F" stroke-width="4"/></svg>`}
  return{
    start(i,L){S2.liq=L.liq||'tatli';S2.objs=[];S2.mist=0;S2.q=(L.objs||[]).slice();S2.boat=null;S2.pour=0;
      if(L.mode==='boat'){S2.boat={load:0,crates:[],y:0,vy:0,sink:false,sail:0,draft:0};G.goal({title:L.title,steps:L.steps,active:0});boatTray();return}
      if(L.salt){S2.pour=1.6;S2.liq='tatli';G.tip('Suya bol tuz katıyoruz…','wow');G.tray('');G.later(()=>{S2.liq='tuzlu';G.tip('Artık su çok tuzlu!','think');ask()},1700);return}
      if(L.intro)G.tip(L.intro,'wow');ask()},
    act(a,v){
      if(a==='g'&&S2.phase==='ask'&&S2.cur){const up=v==='up',o=S2.cur.o,fl=o.d<LIQ[S2.liq].d;S2.cur.guess=up;S2.cur.float=fl;S2.cur.ok=up===fl;S2.phase='drop';sfx.whoosh();G.goal({active:1});G.tray('<div class="xpt-wait">Bakalım…</div>');
        $$('#xpTray .xpb').forEach(b=>b.disabled=true)}
      else if(a==='crate'&&S2.boat&&!S2.boat.sink&&!S2.boat.sail){const m=G.L.crates[+v];S2.boat.crates.push({m,y:-80,vy:0});S2.boat.load+=m;sfx.thud();boatTray();G.goal({active:S2.boat.load>=G.L.need?1:0})}
      else if(a==='sail'&&S2.boat&&!S2.boat.sink){const L=G.L,B=S2.boat;if(B.load<L.need){G.tip('Kaptan daha çok yük istiyor.','think');return}B.sail=.01;sfx.chirp();G.tray('')}},
    down(p){const B=S2.boat;if(!B||B.sink||B.sail||!B.crates.length)return false;const tk=TK(),bx=(tk.x0+tk.x1)/2;if(Math.abs(p.x-bx)<100&&p.y<tk.surf+40){const c=B.crates.pop();B.load-=c.m;sfx.tap();boatTray();G.goal({active:B.load>=G.L.need?1:0})}return false},
    frame(dt,t){const tk=TK(),ld=LIQ[S2.liq].d;if(S2.pour>0)S2.pour-=dt;
      const sim=o=>{const r=o.r,sub=4,h=dt/sub;for(let k=0;k<sub;k++){const f=clamp((o.y+r-tk.surf)/(2*r),0,1);const acc=clamp(900*(1-f*ld/o.o.d),-1800,1800);o.vy=clamp(o.vy+acc*h,-650,650);if(f>0)o.vy*=1-Math.min(1,h*4.2);o.y+=o.vy*h;
        if(o.y>tk.bot-r){o.y=tk.bot-r;o.vy*=-.2}
        if(f>0&&!o.splashed){o.splashed=1;sfx.splash();G.burst(o.x,tk.surf,['#FFFFFF','#BFE0EA'],14,170,500,true)}}
        if(o.slotX!=null)o.x=lerp(o.x,o.slotX,Math.min(1,dt*2.2))};
      S2.objs.forEach(sim);
      const cu=S2.cur;if(cu){if(S2.phase==='ask'){cu.y=tk.top-14+Math.sin(t*3)*5;cu.ang=Math.sin(t*2)*.08}
        else if(S2.phase==='drop'){if(cu.slotX==null)cu.slotX=slotFor(cu.float);sim(cu);cu.tt=(cu.tt||0)+dt;
          if(cu.tt>2.3){S2.phase='see';S2.objs.push(cu);S2.cur=null;G.goal({active:2});
            if(cu.ok){sfx.ok();G.pop(cu.x,tk.surf-40,cu.float?'Yüzdü!':'Battı!',K.olive,26);G.tip((cu.float?'Doğru! ':'Doğru! ')+cu.o.n+(cu.float?' bu sıvıdan hafif, üstte kaldı.':' bu sıvıdan ağır, dibe indi.'),'cheer')}
            else{S2.mist++;sfx.bad();G.pop(cu.x,tk.surf-40,cu.float?'Yüzdü!':'Battı!',K.garnet,26);G.tip('Hmm, tahmin tutmadı. '+cu.o.n+(cu.float?' bu sıvıdan hafifmiş, yüzdü.':' bu sıvıdan ağırmış, battı.'),'wow')}
            G.later(ask,1700)}}}
      const B=S2.boat;if(B){const L=G.L,tot=L.base+B.load,cap=L.cap,hull=60;B.draft=lerp(B.draft,clamp(tot/cap,0,1.3)*70,Math.min(1,dt*3));
        B.crates.forEach(c=>{c.vy+=900*dt;c.y+=c.vy*dt;if(c.y>-30){c.y=-30;c.vy=0}});
        if(!B.sink&&tot>cap){B.sink=true;B.sinkT=0;sfx.splash();G.shake(8);G.fail('Gemi battı! Biraz daha az yük koy.')}
        if(B.sink){B.sinkT+=dt}
        if(B.sail){B.sail+=dt;if(B.sail>1.6&&!G.busy){const st=B.load>=L.best?3:B.load>=L.good?2:1;G.win(st)}}}},
    draw(c,t,W,H){const tk=TK(),lq=LIQ[S2.liq];
      c.fillStyle=K.sky;c.fillRect(0,0,W,H);fillR(c,0,H*.55,W,H*.45,'#E8D2A6');
      /* tank */
      c.fillStyle='#E4F2F6';rr(c,tk.x0,tk.top,tk.x1-tk.x0,tk.bot-tk.top,[0,0,28,28]);c.fill();
      c.save();rr(c,tk.x0,tk.top,tk.x1-tk.x0,tk.bot-tk.top,[0,0,28,28]);c.clip();
      const wy=tk.surf;c.fillStyle=lq.col;c.beginPath();c.moveTo(tk.x0,wy);for(let x=tk.x0;x<=tk.x1;x+=6)c.lineTo(x,wy+Math.sin(x*.05+t*2.4)*4);c.lineTo(tk.x1,tk.bot);c.lineTo(tk.x0,tk.bot);c.closePath();c.fill();
      c.fillStyle='rgba(255,255,255,.18)';c.fillRect(tk.x0+16,wy+20,10,tk.bot-wy-50);
      const dz=tk.bot-64;c.setLineDash([6,8]);seg(c,tk.x0+10,dz,tk.x1-10,dz,'rgba(251,246,234,.55)',3);c.setLineDash([]);
      if(S2.pour>0){c.fillStyle='rgba(255,255,255,.85)';for(let k=0;k<26;k++){const px=W/2-20+((k*37)%40),py=tk.top-30+((t*260+k*31)%(wy-tk.top+40));circ(c,px,py,2);c.fill()}}
      c.restore();
      c.lineWidth=6;c.strokeStyle=K.ink;c.beginPath();c.moveTo(tk.x0,tk.top-6);c.lineTo(tk.x0,tk.bot-28);c.quadraticCurveTo(tk.x0,tk.bot,tk.x0+28,tk.bot);c.lineTo(tk.x1-28,tk.bot);c.quadraticCurveTo(tk.x1,tk.bot,tk.x1,tk.bot-28);c.lineTo(tk.x1,tk.top-6);c.stroke();
      if(!S2.boat){tag(c,'Yüzenler',tk.x1-10,wy-18,K.cream,K.ink,'right');tag(c,'Batanlar',tk.x1-10,dz-14,K.cream,K.ink,'right')}
      tag(c,lq.n,tk.x0+10,tk.top+16,K.ink,K.cream,'left');
      if(S2.pour>0){c.save();c.translate(W/2,tk.top-46+Math.sin(t*20)*3);c.rotate(Math.PI);rr(c,-14,-22,28,44,8);blob(c,'#FBF6EA',3);fillR(c,-14,-22,28,12,K.steel,6);c.restore();tag(c,'Tuz',W/2+30,tk.top-46,K.ink)}
      const dob=o=>{c.save();c.translate(o.x,o.y);c.rotate(o.ang||0);c.scale(1.25,1.25);o.o.dr(c,o.o.r);c.restore()};
      S2.objs.forEach(dob);
      if(S2.cur){const cu=S2.cur;if(S2.phase==='ask'){c.globalAlpha=.25;c.setLineDash([4,6]);seg(c,cu.x,cu.y+cu.r+6,cu.x,tk.surf-6,K.ink,2);c.setLineDash([]);c.globalAlpha=1}dob(cu);if(S2.phase==='ask')tag(c,cu.o.n,cu.x,cu.y-cu.r-16,K.ember,K.ink)}
      const B=S2.boat;if(B){const L=G.L,bx=(tk.x0+tk.x1)/2+(B.sail?Math.pow(B.sail,2)*160:0),sinkY=B.sink?Math.min(160,B.sinkT*90):0,by=wy-70+B.draft+sinkY;
        c.save();c.translate(bx,by);if(B.sink)c.rotate(Math.min(.4,B.sinkT*.3));
        seg(c,0,-30,0,-120,K.woodD,5);c.beginPath();c.moveTo(4,-116);c.lineTo(58,-60);c.lineTo(4,-56);c.closePath();blob(c,K.cream,3);
        tx(c,B.load+' kg',30,-74,{s:12});
        B.crates.forEach((cr,i)=>{const s=22+cr.m/12,cx=-76+((i*38)%152),cy=cr.y-Math.floor(i/4)*34;c.save();c.translate(cx+s/2,cy-s/2+6);rr(c,-s/2,-s/2,s,s,4);blob(c,K.wood,3);seg(c,-s/2,-s/2,s/2,s/2,K.woodD,2);c.restore()});
        c.beginPath();c.moveTo(-96,-30);c.lineTo(96,-30);c.lineTo(70,30);c.lineTo(-70,30);c.closePath();blob(c,K.terra,4);
        seg(c,-81,0,81,0,K.cream,4);tx(c,'Yük sınırı',0,16,{s:10,c:K.cream,w:700});
        c.restore();
        tag(c,'Hedef '+L.need+' / en çok '+(L.cap-L.base)+' kg',W/2,tk.top+16,K.ember,K.ink)}
    }
  };
}

/* ================= DENEY 3: MANCINIK ================= */
function mkAtis(G){
  const GR=600,REST={x:80,y:118},MAXP=110,PK=6.1,SR=13;
  const A={st:'aim',stone:null,pull:null,left:3,used:0,blocks:[],walls:[],hill:null,cam:0,camT:0,intro:0,worldW:600,towers:[],wait:0,trail:[]};
  const view=()=>({z:G.W/520,gy:G.H*.8});
  const S2W=(sx,sy)=>{const v=view();return{x:sx/v.z+A.cam,y:(v.gy-sy)/v.z}};
  const W2S=(x,y)=>{const v=view();return{x:(x-A.cam)*v.z,y:v.gy-y*v.z}};
  function stoneHome(){A.stone={x:REST.x,y:REST.y,vx:0,vy:0,fly:false,rest:true};A.trail=[]}
  function trayUp(){G.tray(`<div class="xpt-row"><div class="xpt-stones" aria-label="${A.left} taş kaldı">${Array.from({length:G.L.stones||3},(_,i)=>`<i class="${i<A.left?'on':''}"></i>`).join('')}<span>${A.left} taş</span></div>
    <div class="xpt-info"><b>Geri çek, bırak!</b><p>Çok çekersen taş hızlı ve uzağa gider. Yönü de sen seçersin.</p></div></div>`)}
  function groundAt(x){const h=A.hill;return h&&x>=h.x1&&x<=h.x2?h.h:0}
  function hitRect(s,r){return s.x+SR>r.x&&s.x-SR<r.x+r.w&&s.y+SR>r.y&&s.y-SR<r.y+r.h}
  function sim(vx,vy,n){const pts=[];let x=REST.x,y=REST.y;for(let i=0;i<n;i++){for(let k=0;k<3;k++){vy-=GR/90;x+=vx/90;y+=vy/90}pts.push({x,y});if(y<groundAt(x))break}return pts}
  function launchV(){const p=A.pull;return{vx:(REST.x-p.x)*PK,vy:(REST.y-p.y)*PK}}
  function done(){const left=A.towers.filter(t=>!t.down).length;
    if(!left){const n=A.used,s=G.L.stones||3,st=n<=1||(s>=4&&n<=2)?3:n<=2||(s>=4&&n<=3)?2:1;G.win(st);return}
    if(A.left<=0){G.fail('Taşlar bitti. Bir daha dene: biraz daha çek ya da yönü değiştir.');return}
    A.st='back';G.tip(A.lastX<A.towers.find(t=>!t.down).x?'Kısa kaldı! Daha çok geri çek.':'Fazla uzağa gitti. Biraz az çek.','think')}
  return{
    start(i,L){A.worldW=L.worldW||600;A.left=L.stones||3;A.used=0;A.wait=0;A.lastX=0;A.walls=(L.walls||[]).map(w=>({x:w.x,y:0,w:w.w,h:w.h}));A.hill=L.hill||null;A.blocks=[];A.towers=[];
      (L.towers||[]).forEach((t,ti)=>{const base=t.base||0,T={x:t.x,down:false,blocks:[]};[0,1,2].forEach(k=>{const b={x:t.x-18,y:base+k*36,w:36,h:36,vx:0,vy:0,rot:0,vr:0,dyn:false,base,top:k===2,ti};T.blocks.push(b);A.blocks.push(b)});A.towers.push(T)});
      stoneHome();trayUp();A.st='intro';A.intro=0;A.cam=Math.max(0,A.worldW-520);A.pull=null;
      G.goal({title:L.title,steps:['Taşı geri çek','Bırak, kuleyi yık'],active:0});
      A.handNeed=!!L.hand;},
    down(p){if(A.st!=='aim'&&A.st!=='intro')return false;if(A.st==='intro'){A.cam=0;A.st='aim'}const w=S2W(p.x,p.y);if(Math.hypot(w.x-REST.x,w.y-REST.y)<70){A.pull={x:REST.x,y:REST.y};this.move(p);sfx.tap();return true}return false},
    move(p){if(!A.pull)return;const w=S2W(p.x,p.y);let dx=w.x-REST.x,dy=w.y-REST.y;const d=Math.hypot(dx,dy);if(d>MAXP){dx*=MAXP/d;dy*=MAXP/d}if(dx>10)dx=10;A.pull={x:REST.x+dx,y:REST.y+dy};A.stone.x=A.pull.x;A.stone.y=A.pull.y},
    up(p){if(!A.pull)return;if(!p){A.pull=null;stoneHome();return}const v=launchV(),pw=Math.hypot(v.vx,v.vy);if(pw<120){A.pull=null;stoneHome();return}
      A.stone.vx=v.vx;A.stone.vy=v.vy;A.stone.fly=true;A.stone.rest=false;A.pull=null;A.left--;A.used++;A.st='fly';sfx.whoosh();haptic('tap');trayUp();G.goal({active:1})},
    frame(dt){const v=view(),vw=520;
      if(A.st==='intro'){A.intro+=dt;if(A.intro>.45)A.cam=lerp(A.cam,0,Math.min(1,dt*5.5));if(A.intro>1.15||A.cam<2){A.cam=0;A.st='aim';if(A.handNeed){A.handNeed=false;const s=W2S(REST.x,REST.y),e=W2S(REST.x-70,REST.y-50);G.hand({from:[s.x,s.y],to:[e.x,e.y]})}}}
      const s=A.stone;
      if(A.st==='fly'){const n=4;for(let k=0;k<n;k++){const h=dt/n;s.vy-=GR*h;s.x+=s.vx*h;s.y+=s.vy*h;
          for(const b of A.blocks){if(!b.dyn&&hitRect(s,b)){const T=A.towers[b.ti];if(!T.down){T.down=true;sfx.thud();G.shake(8);const sp=W2S(b.x+18,b.y+18);G.burst(sp.x,sp.y,[K.sand,K.gold,K.stone],18,220);G.pop(sp.x,sp.y-30,'Yıkıldı!',K.olive,24)}
              T.blocks.forEach((bb,j)=>{bb.dyn=true;bb.vx=s.vx*.35+40*j;bb.vy=120+60*j;bb.vr=(Math.random()+.5)*3})
              s.vx*=.3;s.vy=Math.abs(s.vy)*.2}}
          for(const w of A.walls){if(hitRect(s,w)){const oL=s.x+SR-w.x,oR=w.x+w.w-(s.x-SR),oT=w.y+w.h-(s.y-SR);if(oT<Math.min(oL,oR)){s.y=w.y+w.h+SR;s.vy=Math.abs(s.vy)*.25;s.vx*=.6}else if(oL<oR){s.x=w.x-SR-1;s.vx=-Math.abs(s.vx)*.2}else{s.x=w.x+w.w+SR+1;s.vx=Math.abs(s.vx)*.2}sfx.thud()}}
          if(A.hill){const hr={x:A.hill.x1,y:0,w:A.hill.x2-A.hill.x1,h:A.hill.h};if(hitRect(s,hr)){const oL=s.x+SR-hr.x,oT=hr.y+hr.h-(s.y-SR);if(oL<oT){s.x=hr.x-SR-1;s.vx=-Math.abs(s.vx)*.25;sfx.thud()}}}
          const g=groundAt(s.x);if(s.y-SR<g){s.y=g+SR;s.vy=-s.vy*.25;s.vx*=.6;if(Math.abs(s.vy)<40){s.vy=0}}}
        A.trail.push({x:s.x,y:s.y});if(A.trail.length>40)A.trail.shift();
        A.cam=lerp(A.cam,clamp(s.x-vw*.35,0,Math.max(0,A.worldW-vw)),Math.min(1,dt*5));
        if((Math.abs(s.vx)<8&&s.vy===0)||s.x>A.worldW+80||s.x<-60){A.lastX=s.x;A.st='wait';A.wait=0}}
      if(A.st==='wait'){A.wait+=dt;if(A.wait>.45&&!G.busy){A.st='judge';done()}}
      if(A.st==='back'){A.cam=lerp(A.cam,0,Math.min(1,dt*5.5));if(A.cam<3){A.cam=0;stoneHome();A.st='aim';G.goal({active:0})}}
      A.blocks.forEach(b=>{if(!b.dyn)return;b.vy-=GR*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.rot+=b.vr*dt;const g=groundAt(b.x+18);if(b.y<g){b.y=g;b.vy=-b.vy*.25;b.vx*=.7;b.vr*=.6;if(Math.abs(b.vy)<30)b.vy=0}})},
    draw(c,t,W,H){const v=view(),z=v.z;
      c.fillStyle='#F7E8C6';c.fillRect(0,0,W,H);
      c.fillStyle='rgba(251,246,234,.9)';[[90,.18],[600,.1],[1000,.2]].forEach(([x,y])=>{const sx=((x-A.cam*.3+t*8)%1200)-100;circ(c,sx,H*y,18);c.fill();circ(c,sx+22,H*y-6,22);c.fill();circ(c,sx+46,H*y,16);c.fill()});
      c.fillStyle='#B9C496';c.beginPath();c.moveTo(0,v.gy);for(let x=0;x<=W;x+=20)c.lineTo(x,v.gy-30-Math.sin((x/z+A.cam)*.01)*24);c.lineTo(W,v.gy);c.fill();
      fillR(c,0,v.gy,W,H-v.gy,K.oliveL);fillR(c,0,v.gy,W,6,K.olive);
      if(A.hill){const a=W2S(A.hill.x1,A.hill.h),b=W2S(A.hill.x2,0);c.beginPath();c.moveTo(a.x-30*z,v.gy);c.lineTo(a.x,a.y);c.lineTo(b.x,a.y);c.lineTo(b.x+30*z,v.gy);c.closePath();blob(c,'#8E9C62',4)}
      A.walls.forEach(w=>{const a=W2S(w.x,w.h);rr(c,a.x,a.y,w.w*z,w.h*z,3);blob(c,K.stone,4);for(let yy=0;yy<w.h;yy+=24)seg(c,a.x+2,a.y+yy*z,a.x+w.w*z-2,a.y+yy*z,K.stoneD,2)});
      /* hedef işaretleri */
      A.towers.forEach(T=>{if(T.down)return;const s=W2S(T.x,(T.blocks[2].y+36)+40);c.globalAlpha=.6+.4*Math.sin(t*4);tx(c,'▼',s.x,s.y,{s:18,c:K.garnet});c.globalAlpha=1});
      A.blocks.forEach(b=>{const s=W2S(b.x+18,b.y+18);c.save();c.translate(s.x,s.y);c.rotate(-b.rot);const w=36*z;rr(c,-w/2,-w/2,w,w,3);blob(c,b.top?K.gold:K.sand,3);
        if(b.top){[-.3,0,.3].forEach(k=>fillR(c,k*w-4,-w/2-8,8,8,K.gold));seg(c,0,-w/2-8,0,-w/2-30,K.ink,2);c.beginPath();c.moveTo(0,-w/2-30);c.lineTo(14,-w/2-25);c.lineTo(0,-w/2-20);c.fillStyle=K.garnet;c.fill()}
        else{fillR(c,-4,-6,8,12,K.rust,4)}c.restore()});
      /* mancınık */
      const base=W2S(REST.x,0),top=W2S(REST.x,REST.y);
      c.beginPath();c.moveTo(base.x-30*z,base.y);c.lineTo(top.x-6*z,top.y+10);c.lineTo(top.x+6*z,top.y+10);c.lineTo(base.x+30*z,base.y);c.closePath();blob(c,K.woodD,4);
      seg(c,top.x-14*z,top.y+12,top.x-18*z,top.y-14,K.woodD,8);seg(c,top.x+14*z,top.y+12,top.x+18*z,top.y-14,K.woodD,8);
      const s=A.stone,ss=W2S(s.x,s.y);
      if(A.pull||s.rest){seg(c,top.x-18*z,top.y-14,ss.x,ss.y,K.terra,4);seg(c,top.x+18*z,top.y-14,ss.x,ss.y,K.terra,4)}
      /* nişan noktaları */
      if(A.pull){const vv=launchV(),pts=sim(vv.vx,vv.vy,G.L.prev||10);pts.forEach((p,i)=>{const q=W2S(p.x,p.y);circ(c,q.x,q.y,Math.max(1.5,4-i*.06));c.fillStyle=`rgba(111,52,32,${.8-i/(pts.length+4)*.6})`;c.fill()});
        const pw=Math.hypot(A.pull.x-REST.x,A.pull.y-REST.y)/MAXP;fillR(c,12,12,110,16,'rgba(47,46,36,.15)',8);fillR(c,12,12,110*pw,16,pw>.8?K.garnet:K.ember,8);tx(c,'Güç',62,40,{s:12,c:K.muted})}
      A.trail.forEach((p,i)=>{const q=W2S(p.x,p.y);c.globalAlpha=i/A.trail.length*.4;circ(c,q.x,q.y,SR*z*.6);c.fillStyle=K.stoneD;c.fill()});c.globalAlpha=1;
      if(s&&(s.fly||A.pull||s.rest||A.st==='wait')){circ(c,ss.x,ss.y,SR*z*1.2);blob(c,K.stoneD,3)}
      drawAnka(c,A.st==='wait'||A.st==='judge'?(A.towers.some(t=>t.down)?'cheer':'wow'):'think',W2S(REST.x+70,0).x,v.gy+4,64*z*1.3);
    }
  };
}

/* ================= DENEY 4: SALINCAK (SARKAÇ) ================= */
const PLAN={dunya:{n:'Dünya',g:9.81,s:'#F6E9CC',gr:'#8E9C62'},ay:{n:'Ay',g:1.62,s:'#1E2436',gr:'#B5AFA2',night:1},mars:{n:'Mars',g:3.71,s:'#F0C29A',gr:'#B25A30'},jup:{n:'Jüpiter',g:24.79,s:'#F3DDB4',gr:'#C38A50'}};
function mkSarkac(G){
  const AMP=16*Math.PI/180;
  const P={L:.5,pl:'dunya',T:2,th:AMP,w:0,mode:'idle',t:0,cr:[],beatT:-9,bellT:-9,beats:0,drag:false,last:null,tries:0,res:null};
  const gv=()=>PLAN[P.pl].g;
  const geo=()=>{const W=G.W,H=G.H,ox=W/2,oy=70,px=(H-oy-120)/2.6;return{ox,oy,px,gy:H-36}};
  const seat=()=>{const g=geo();return{x:g.ox+Math.sin(P.th)*P.L*g.px,y:g.oy+Math.cos(P.th)*P.L*g.px}};
  /* Küçük salınım yaklaşımı: ölçümden önce yaklaşık bir tam gidiş-dönüş süresi. */
  const approx=()=>2*Math.PI*Math.sqrt(P.L/gv())*(1+AMP*AMP/16);
  const ropeText=()=>`İp: ${ntr(P.L,2)} m · ≈ ${ntr(approx(),2)} sn / tur`;
  function updateRope(){const out=$('#xpRope');if(out)out.textContent=ropeText();
    const k=$('#xpTray [data-act="shorten"]'),u=$('#xpTray [data-act="lengthen"]');
    if(k)k.disabled=P.mode==='run'||P.L<=.2;if(u)u.disabled=P.mode==='run'||P.L>=2.5}
  function tray(){const run=P.mode==='run',focusGo=document.activeElement?.dataset.act==='go';G.tray(`<div class="xpt-row xpt-swing"><button type="button" class="xpb go" data-act="go"><b>${run?'Durdur':'Salla!'}</b><small>${run?'ölçülüyor':'bırak ve izle'}</small></button>
    <div class="xpt-info"><b>Hedef: ${ntr(P.T,1)} sn / tur</b><output id="xpRope" aria-live="polite">${ropeText()}</output><p>${P.last?`Son ölçüm: ${ntr(P.last,2)} sn. `:''}Kısa ip hızlı, uzun ip yavaş.</p>
      <div class="xpt-rope"><button type="button" data-act="shorten" aria-label="İpi 5 santimetre kısalt">− Kısalt</button><button type="button" data-act="lengthen" aria-label="İpi 5 santimetre uzat">+ Uzat</button></div></div></div>`);updateRope();
    if(focusGo)$('#xpTray [data-act="go"]')?.focus({preventScroll:true})}
  function hold(){P.mode='idle';P.th=AMP;P.w=0;P.t=0;P.cr=[];P.beats=0;P.beatT=P.bellT=-9}
  function finish(){const Tm=(P.cr[2]-P.cr[0])/2,err=Math.abs(Tm-P.T)/P.T;P.mode='after';P.last=Tm;P.tries++;tray();
    const st=err<=.03?3:err<=.06?2:err<=.1?1:0;
    if(st){sfx.ok();const s=seat();G.pop(s.x,s.y-60,st===3?'Tam ritim!':'Çok iyi!',K.olive,26);G.win(st)}
    else{sfx.bad();P.res=Tm<P.T?'fast':'slow';G.tip(Tm<P.T?'Çok hızlı! İpi uzat: salıncağı aşağı çek.':'Çok yavaş! İpi kısalt: salıncağı yukarı it.','think');G.goal({active:0})}}
  return{
    start(i,L){P.pl=L.pl;P.T=L.T;P.L=L.L0;P.last=null;P.tries=0;P.res=null;P.drag=false;hold();tray();G.goal({title:L.title,steps:['Salıncağın oturağını sürükle veya ipi ayarla','Salla! Bir tam gidiş-dönüşü ölç'],active:0});
      if(L.intro)G.tip(L.intro,'wow');
      if(L.hand){const s=seat();G.hand({from:[s.x,s.y],to:[s.x,s.y+90]})}},
    act(a){if(a==='shorten'||a==='lengthen'){if(P.mode==='run'||G.busy)return;hold();P.L=clamp(Math.round((P.L+(a==='shorten'?-.05:.05))*100)/100,.2,2.5);P.res=null;sfx.tap();updateRope();G.goal({active:0});G.tip('','think');return}
      if(a!=='go')return;if(P.mode==='run'){hold();tray();G.tip('Durdurdun. İpi ayarlayıp yeniden salla.','think');return}
      hold();P.mode='run';P.res=null;tray();sfx.whoosh();G.goal({active:1});G.tip('Bir tur, salıncağın gidip başladığı yere dönmesidir. Ölçüm bitene kadar izle.','think')},
    frame(dt,_t,elapsed=dt){
      /* Sarkaç ölçümü duvar saatine yakın ilerlesin; yavaş bir karede en çok 250 ms yakala.
         Küçük fizik adımları korunur, diğer deneylerin dt sınırı değiştirilmez. */
      if(P.mode==='run'||P.mode==='after'){const advance=P.mode==='run'?clamp(elapsed,0,.25):dt,n=Math.max(1,Math.ceil(advance*360)),h=advance/n;for(let k=0;k<n;k++){const th0=P.th,w0=P.w;P.w+=-(gv()/P.L)*Math.sin(P.th)*h;P.th+=P.w*h;P.t+=h;
          if(P.mode!=='run')continue;if(th0>0&&P.th<=0&&P.cr.length<3)P.cr.push(P.t-h+h*th0/(th0-P.th));if(w0>0&&P.w<=0&&P.th>0){P.bellT=P.t;sfx.tick()}}
        if(P.mode==='run'){const nb=Math.floor(P.t/P.T+1e-6);if(nb>P.beats){P.beats=nb;P.beatT=P.t;sfx.tap()}if(P.cr.length>=3)finish()}else P.w*=1-dt*.06}},
    down(p){if(P.mode==='run'||G.busy)return false;const s=seat();if(Math.hypot(p.x-s.x,p.y-s.y)<56){P.drag=true;hold();P.mode='idle';return true}return false},
    move(p){if(!P.drag)return;const g=geo();P.L=clamp(Math.round(Math.hypot(p.x-g.ox,p.y-g.oy)/g.px*100)/100,.2,2.5);P.th=AMP;P.res=null;updateRope()},
    up(){if(P.drag){P.drag=false;tray()}},
    draw(c,t,W,H){const pl=PLAN[P.pl],g=geo();
      c.fillStyle=pl.s;c.fillRect(0,0,W,H);if(pl.night){skyStars(c,W,H,t);circ(c,W-50,90,22);c.fillStyle='#5B9DB5';c.fill()}
      else if(P.pl==='jup'){c.globalAlpha=.25;['#C98E52','#E8C38E','#B5713C'].forEach((col,i)=>{c.fillStyle=col;c.fillRect(0,120+i*110,W,40)});c.globalAlpha=1}
      else{circ(c,W-50,110,26);c.fillStyle=P.pl==='mars'?'#FBEFD8':'#F2C46A';c.fill()}
      fillR(c,0,g.gy,W,H-g.gy,pl.gr);tag(c,pl.n+(pl.g<5?' · yer çekimi az':pl.g>15?' · yer çekimi çok':''),12,g.gy+18,K.ink,K.cream,'left');
      /* salıncak çerçevesi */
      seg(c,g.ox-120,g.oy-10,g.ox+120,g.oy-10,K.woodD,12);seg(c,g.ox-120,g.oy-10,g.ox-150,g.gy,K.woodD,10);seg(c,g.ox+120,g.oy-10,g.ox+150,g.gy,K.woodD,10);
      /* ip cetveli */
      const rx=g.ox-170+30;
      const s=seat();
      if(P.mode==='idle'){c.setLineDash([4,7]);c.strokeStyle='rgba(47,46,36,.35)';c.lineWidth=2;c.beginPath();c.arc(g.ox,g.oy,P.L*g.px,Math.PI/2-AMP,Math.PI/2+AMP);c.stroke();c.setLineDash([])}
      const sx=Math.cos(P.th)*14,sy=-Math.sin(P.th)*14;
      seg(c,g.ox-14,g.oy,s.x-sx,s.y-sy,K.ink,3);seg(c,g.ox+14,g.oy,s.x+sx,s.y+sy,K.ink,3);
      c.save();c.translate(s.x,s.y);c.rotate(-P.th);fillR(c,-30,-4,60,12,K.ember,4);c.strokeStyle=K.ink;c.lineWidth=3;rr(c,-30,-4,60,12,4);c.stroke();c.restore();
      drawAnka(c,P.mode==='run'?'happy':P.res?'wow':'think',s.x,s.y+2,58);
      if(P.mode!=='run'&&!P.drag&&!G.busy){c.globalAlpha=.55+.35*Math.sin(t*4);tag(c,'↕ çek',s.x,s.y+24,K.ink);c.globalAlpha=1}
      tag(c,'İp: '+ntr(P.L,2)+' m',g.ox,g.oy+18,K.cream,K.ink);
      const est=approx();tag(c,'Yaklaşık '+ntr(est,2)+' sn / tur',g.ox,24,Math.abs(est-P.T)/P.T<=.06?K.olive:K.ink);
      /* davul ve zil ışıkları */
      const lamp=(x,y,on,col,lab,icon)=>{const k=clamp(1-on/.3,0,1);if(k>0){c.globalAlpha=.3*k;circ(c,x,y,40);c.fillStyle=col;c.fill();c.globalAlpha=1}circ(c,x,y,26);blob(c,k>0?col:'#D8C7A4',4);tx(c,icon,x,y+1,{s:20,c:K.ink});tag(c,lab,x,y+42,K.ink)};
      lamp(46,g.gy-90,P.mode==='run'?P.t-P.beatT:9,K.ember,'Davul','♪');lamp(W-46,g.gy-90,P.mode==='run'?P.t-P.bellT:9,K.oliveL,'Salıncak','✦');
      if(P.res){const up=P.res==='slow';c.globalAlpha=.6+.4*Math.sin(t*5);tx(c,up?'▲':'▼',s.x+44,s.y-10,{s:26,c:K.garnet});c.globalAlpha=1}
    }
  };
}

/* ================= DENEY 5: TAHTEREVALLİ (KALDIRAÇ) ================= */
const ANI={fare:{n:'Fare',m:1,col:'#B5AFA2',ear:'round'},kedi:{n:'Kedi',m:2,col:'#E58A2C',ear:'tri'},kopek:{n:'Köpek',m:3,col:'#A8743F',ear:'drop'},ayi:{n:'Ayı',m:4,col:'#73491F',ear:'round'},
  aslan:{n:'Aslan',m:5,col:'#EBC27A',ear:'mane'},inek:{n:'İnek',m:6,col:'#FBF6EA',ear:'horn'},fil:{n:'Fil',m:10,col:'#8C979C',ear:'big'},gerg:{n:'Gergedan',m:12,col:'#7A705E',ear:'horn'}};
function aniSize(m){return 20+Math.sqrt(m)*9}
function drawAni(c,id,x,y,s){const a=ANI[id],r=s/2;c.save();c.translate(x,y-r);
  if(a.ear==='mane'){circ(c,0,0,r*1.25);blob(c,'#C4602F',3)}
  if(a.ear==='big'){[-1,1].forEach(k=>{c.beginPath();c.ellipse(k*r*.95,-r*.1,r*.55,r*.7,0,0,7);blob(c,'#A7B0B4',3)})}
  if(a.ear==='round'){[-1,1].forEach(k=>{circ(c,k*r*.65,-r*.75,r*.32);blob(c,a.col,3)})}
  if(a.ear==='tri'){[-1,1].forEach(k=>{c.beginPath();c.moveTo(k*r*.2,-r*.8);c.lineTo(k*r*.85,-r*1.2);c.lineTo(k*r*.85,-r*.35);c.closePath();blob(c,a.col,3)})}
  if(a.ear==='drop'){[-1,1].forEach(k=>{c.beginPath();c.ellipse(k*r*.85,-r*.2,r*.25,r*.5,k*.3,0,7);blob(c,'#73491F',3)})}
  if(a.ear==='horn'){[-1,1].forEach(k=>{c.beginPath();c.moveTo(k*r*.4,-r*.75);c.lineTo(k*r*.7,-r*1.25);c.lineTo(k*r*.75,-r*.6);c.closePath();blob(c,'#FBF3E2',2)})}
  circ(c,0,0,r);blob(c,a.col,3);
  circ(c,-r*.32,-r*.12,r*.13);c.fillStyle=K.ink;c.fill();circ(c,r*.32,-r*.12,r*.13);c.fill();
  if(a.ear==='big'){c.beginPath();c.moveTo(0,r*.1);c.quadraticCurveTo(r*.2,r*.9,-r*.1,r*1.1);c.strokeStyle=K.ink;c.lineWidth=r*.22;c.lineCap='round';c.stroke()}
  else{c.beginPath();c.ellipse(0,r*.3,r*.22,r*.15,0,0,7);c.fillStyle='#5A3A2A';c.fill()}
  c.restore();tag(c,String(a.m),x,y+8,K.ink,K.cream)}
function mkKaldirac(G){
  const B={pegs:{},left:[],ang:0,av:0,st:'build',t:0,fails:0,help:true,wedge:0,hitG:false};
  const geo=()=>{const W=G.W,H=G.H,cx=W/2,py=H*.66,sp=Math.min(34,(W-36)/11);return{cx,py,sp,HL:sp*5.5,gy:H-28}};
  function torque(){let l=0,r=0,Ls=[],Rs=[];Object.keys(B.pegs).forEach(k=>{const d=+k;B.pegs[k].forEach(b=>{const v=ANI[b.id].m*Math.abs(d);if(d<0){l+=v;Ls.push(ANI[b.id].m+'×'+(-d))}else{r+=v;Rs.push(ANI[b.id].m+'×'+d)}})});return{l,r,Ls,Rs}}
  function tray(){G.tray(`<div class="xpt-row">${B.left.map((it,i)=>`<button type="button" class="xpi" data-drag="${i}" ${it.used?'disabled':''}><span class="xpi-art">${aniBtn(it.id)}</span><span class="xpi-n">${ANI[it.id].n}</span><b class="xpi-c">${ANI[it.id].m}</b></button>`).join('')}
    <button type="button" class="xpb go" data-act="go"><b>Bırak!</b><small>takozları çek</small></button></div>`)}
  function aniBtn(id){const cv=document.createElement('canvas');cv.width=96;cv.height=96;const c=cv.getContext('2d');if(c){c.scale(2,2);drawAni(c,id,24,40,Math.min(38,aniSize(ANI[id].m)*.8))}return `<img src="${cv.toDataURL()}" width="48" height="48" alt="">`}
  function pegAt(p){const g=geo();const d=Math.round((p.x-g.cx)/g.sp);if(!d||Math.abs(d)>5)return null;if(p.y<g.py-260||p.y>g.py+50)return null;return d}
  return{
    start(i,L){B.pegs={};L.fixed.forEach(([d,id])=>{(B.pegs[d]=B.pegs[d]||[]).push({id,fx:true})});B.left=L.tray.map(id=>({id,used:false}));B.ang=0;B.av=0;B.st='build';B.fails=0;B.help=!!L.help;B.wedge=0;tray();
      G.goal({title:L.title,steps:['Hayvanı tahtaya sürükle','Bırak!\'a bas'],active:0});
      if(L.hand){const g=geo();G.hand({fromEl:'#xpTray [data-drag]',to:[g.cx+L.hand*g.sp,g.py-30]})}},
    drop(id,p){if(B.st!=='build')return false;const it=B.left[+id];if(!it||it.used)return false;const d=pegAt(p);if(d==null){G.tip('Hayvanı tahtanın üstüne bırak.','think');return false}
      const pg=B.pegs[d]=B.pegs[d]||[];if(pg.length>=3){G.tip('Orası dolu. Başka bir yere koy.','think');return false}
      pg.push({id:it.id,fx:false,ti:+id});it.used=true;sfx.thud();haptic('tap');tray();G.goal({active:B.left.some(x=>x.used)?1:0});return true},
    down(p){if(B.st!=='build')return false;const d=pegAt(p);if(d==null)return false;const pg=B.pegs[d]||[],top=pg[pg.length-1];if(top&&!top.fx){pg.pop();B.left[top.ti].used=false;sfx.tap();tray()}return false},
    act(a){if(a!=='go'||B.st!=='build')return;if(!B.left.some(x=>x.used)){G.tip('Önce bir hayvanı tahtaya koy.','think');return}B.st='fall';B.t=0;B.av=0;B.hitG=false;sfx.whoosh()},
    frame(dt){const g=geo(),MAXA=Math.asin(Math.min(.9,(g.gy-g.py-8)/g.HL));B.wedge=lerp(B.wedge,B.st==='build'?0:1,Math.min(1,dt*10));
      if(B.st==='fall'){B.t+=dt;const T=torque(),tq=T.r-T.l;
        if(tq===0){B.ang*=1-dt*5;if(B.t>1.3){B.st='done';G.pop(g.cx,g.py-200,'Dengede!',K.olive,30);G.win(B.fails===0?3:B.fails===1?2:1)}}
        else{const acc=Math.sign(tq)*Math.min(7,1.2+Math.abs(tq)*.22);B.av+=acc*dt;B.ang+=B.av*dt;
          if(Math.abs(B.ang)>=MAXA){B.ang=Math.sign(B.ang)*MAXA;if(!B.hitG){B.hitG=true;sfx.thud();G.shake(7)}B.av=-B.av*.3;if(Math.abs(B.av)<.08)B.av=0}
          if(B.t>1.6){B.st='back';B.t=0;B.fails++;const r=torque();sfx.bad();G.tip(`${tq>0?'Sağ':'Sol'} taraf ağır geldi. Sol: ${r.l}, sağ: ${r.r}. İki sayı eşit olmalı.`,'wow')}}}
      else if(B.st==='back'){B.ang*=1-Math.min(1,dt*5);if(Math.abs(B.ang)<.004){B.ang=0;B.st='build';B.av=0}}},
    draw(c,t,W,H){const g=geo();
      c.fillStyle='#F7E8C6';c.fillRect(0,0,W,H);c.fillStyle='#B9C496';c.beginPath();c.moveTo(0,g.gy);c.quadraticCurveTo(W*.3,g.gy-60,W*.55,g.gy);c.quadraticCurveTo(W*.8,g.gy-40,W,g.gy);c.fill();fillR(c,0,g.gy,W,H-g.gy,K.oliveL);
      if(B.help){const T=torque(),sc=Math.min(4,110/Math.max(T.l,T.r,1)),bx=g.cx,by=150;
        fillR(c,bx-120,by-130,240,160,'rgba(251,246,234,.92)',14);tx(c,'AĞIRLIK × UZAKLIK',bx,by-114,{s:11,c:K.muted});
        fillR(c,bx-80,by-T.l*sc,50,T.l*sc,K.terra,4);fillR(c,bx+30,by-T.r*sc,50,T.r*sc,K.olive,4);seg(c,bx-100,by,bx+100,by,K.ink,2);
        tx(c,'Sol '+T.l,bx-55,by+16,{s:13});tx(c,'Sağ '+T.r,bx+55,by+16,{s:13});tx(c,T.l===T.r?'=':T.l>T.r?'>':'<',bx,by-30,{s:28,c:T.l===T.r?K.olive:K.garnet})}
      c.beginPath();c.moveTo(g.cx-38,g.gy);c.lineTo(g.cx,g.py+8);c.lineTo(g.cx+38,g.gy);c.closePath();blob(c,K.stoneD,4);
      [-1,1].forEach(s=>{const wx=g.cx+s*(g.HL-24)+s*B.wedge*60;c.globalAlpha=1-B.wedge*.7;c.beginPath();c.moveTo(wx-20,g.gy);c.lineTo(wx+20,g.gy);c.lineTo(wx,g.py+14);c.closePath();blob(c,K.wood,3);c.globalAlpha=1});
      c.save();c.translate(g.cx,g.py);c.rotate(B.ang);
      rr(c,-g.HL,-8,g.HL*2,16,6);blob(c,K.wood,4);
      for(let d=-5;d<=5;d++){if(!d)continue;const x=d*g.sp;circ(c,x,0,3.5);c.fillStyle=K.woodD;c.fill();tx(c,String(Math.abs(d)),x,22,{s:12,c:K.ink})}
      Object.keys(B.pegs).forEach(k=>{let y=-8;B.pegs[k].forEach(b=>{const sz=Math.min(g.sp*1.6,aniSize(ANI[b.id].m));c.save();c.rotate(-B.ang);const x=+k*g.sp;c.restore();drawAni(c,b.id,+k*g.sp,y,sz);y-=sz+6})});
      c.restore();
      if(B.st==='build'&&!B.left.some(x=>x.used)){c.globalAlpha=.6+.3*Math.sin(t*4);tx(c,'Sayılar ortaya uzaklığı gösterir',g.cx,g.py+48,{s:13,c:K.ink,st:'rgba(251,246,234,.9)'});c.globalAlpha=1}
    }
  };
}

/* ================= DENEY 6: LAZER (AYNA) ================= */
/* Izgara: > < v ^ lazer, r / döner ayna, l \ döner ayna, F / sabit, G \ sabit, # duvar, C kristal, . boş */
function mkIsik(G){
  const I={g:[],inv:0,moves:0,beam:[],hit:new Set(),okT:-1,cols:5,rows:7};
  const geo=()=>{const W=G.W,H=G.H,s=Math.min((W-30)/I.cols,(H-40)/I.rows,72);return{s,x0:(W-s*I.cols)/2,y0:(H-s*I.rows)/2}};
  const cell=(x,y)=>(I.g[y]||[])[x];
  function trace(){const pts=[],hit=new Set();let sx,sy,dx,dy;I.g.forEach((r,y)=>r.forEach((ch,x)=>{const d={'>':[1,0],'<':[-1,0],v:[0,1],'^':[0,-1]}[ch];if(d){sx=x;sy=y;dx=d[0];dy=d[1]}}));
    let x=sx,y=sy;pts.push([x,y]);for(let n=0;n<60;n++){x+=dx;y+=dy;if(x<0||y<0||x>=I.cols||y>=I.rows){pts.push([x-dx*.5,y-dy*.5]);break}
      const ch=cell(x,y);if(ch==='#'){pts.push([x-dx*.5,y-dy*.5]);break}
      if(ch==='C')hit.add(x+','+y);
      if(ch==='r'||ch==='F'||ch==='/'){pts.push([x,y]);[dx,dy]=[-dy,-dx]}else if(ch==='l'||ch==='G'||ch==='\\'){pts.push([x,y]);[dx,dy]=[dy,dx]}}
    if(pts.length<2||pts[pts.length-1][0]!==x||pts[pts.length-1][1]!==y){}I.beam=pts;I.hit=hit}
  const nCry=()=>I.g.flat().filter(c=>c==='C').length;
  function tray(){const L=G.L;G.tray(`<div class="xpt-row">${L.inv?`<div class="xpt-stones"><b class="xpi-c" style="position:static">${I.inv}</b><span>ayna kaldı</span></div>`:''}<div class="xpt-info"><b>${L.inv?'Boş kareye dokun: ayna koy':'Aynaya dokun: döner'}</b><p>Işık aynada yön değiştirir. Tüm kristalleri yak!
${L.inv?' Koyduğun aynaya tekrar dokun: çevir, bir daha dokun: kaldır.':''}</p></div></div>`)}
  return{
    start(i,L){I.g=L.grid.map(r=>r.split(''));I.rows=I.g.length;I.cols=I.g[0].length;I.inv=L.inv||0;I.moves=0;I.okT=-1;trace();tray();G.goal({title:L.title,steps:L.steps||['Aynalara dokunup çevir','Işığı kristale ulaştır'],active:0});
      if(L.hand){const g=geo();let mx=0,my=0;I.g.forEach((r,y)=>r.forEach((ch,x)=>{if(ch==='r'||ch==='l'){mx=x;my=y}}));G.hand({to:[g.x0+(mx+.5)*g.s,g.y0+(my+.5)*g.s]})}},
    down(p){if(G.busy||I.okT>=0)return false;const g=geo(),x=Math.floor((p.x-g.x0)/g.s),y=Math.floor((p.y-g.y0)/g.s),ch=cell(x,y);if(ch==null)return false;
      if(ch==='r'||ch==='l'){I.g[y][x]=ch==='r'?'l':'r';I.moves++;sfx.tick();haptic('tap')}
      else if(G.L.inv&&(ch==='.'||ch==='/'||ch==='\\')){if(ch==='.'){if(!I.inv){G.tip('Aynan kalmadı. Eklediğin aynaya dokun: önce döner, sonra kalkar.','think');return false}I.g[y][x]='/';I.inv--}else if(ch==='/')I.g[y][x]='\\';else{I.g[y][x]='.';I.inv++}I.moves++;sfx.tap();tray()}
      else return false;
      trace();if(I.hit.size>=nCry()){I.okT=0;sfx.ok();G.goal({active:1})}else{I.okT=-1;if(I.hit.size)G.tip(I.hit.size+' / '+nCry()+' kristal yandı. Kalanlara ışığı ulaştır.','happy')}return false},
    frame(dt){if(I.okT>=0&&!G.busy){I.okT+=dt;if(I.okT>.8){const o=G.L.opt||1,st=I.moves<=o?3:I.moves<=o+2?2:1;G.win(st)}}},
    draw(c,t,W,H){const g=geo(),s=g.s;
      c.fillStyle='#1E2230';c.fillRect(0,0,W,H);
      for(let y=0;y<I.rows;y++)for(let x=0;x<I.cols;x++){const px=g.x0+x*s,py=g.y0+y*s,ch=cell(x,y);fillR(c,px+2,py+2,s-4,s-4,(x+y)%2?'#272C3C':'#2B3142',8);
        const cx=px+s/2,cy=py+s/2;
        if(ch==='#'){rr(c,px+4,py+4,s-8,s-8,6);blob(c,K.stoneD,3);seg(c,px+6,cy,px+s-6,cy,K.stone,2)}
        if(ch==='C'){const lit=I.hit.has(x+','+y);if(lit){c.globalAlpha=.4;circ(c,cx,cy,s*.55);c.fillStyle='#9FE3F0';c.fill();c.globalAlpha=1}
          c.beginPath();c.moveTo(cx,cy-s*.3);c.lineTo(cx+s*.24,cy);c.lineTo(cx,cy+s*.3);c.lineTo(cx-s*.24,cy);c.closePath();blob(c,lit?'#BFF1FA':'#5B9DB5',3)}
        if('>v<^'.includes(ch)&&ch!=='.'){const a={'>':0,v:Math.PI/2,'<':Math.PI,'^':-Math.PI/2}[ch];c.save();c.translate(cx,cy);c.rotate(a);rr(c,-s*.35,-s*.22,s*.55,s*.44,6);blob(c,K.garnet,3);circ(c,s*.24,0,s*.12);blob(c,'#FF8A7A',2);c.restore()}
        if('rlFG/\\'.includes(ch)){const sl=ch==='r'||ch==='F'||ch==='/';const rot=ch==='r'||ch==='l';
          if(rot){circ(c,cx,cy,s*.4);c.strokeStyle='rgba(235,194,122,.5)';c.lineWidth=2;c.setLineDash([4,5]);c.stroke();c.setLineDash([])}
          c.save();c.translate(cx,cy);c.rotate(sl?-Math.PI/4:Math.PI/4);rr(c,-s*.38,-5,s*.76,10,4);blob(c,rot?'#DDEFF4':'#A7B0B4',3);c.restore()}}
      /* ışın */
      const P=q=>[g.x0+(q[0]+.5)*s,g.y0+(q[1]+.5)*s];
      if(I.beam.length>1){c.lineCap='round';c.lineJoin='round';[[10,'rgba(255,90,70,.25)'],[4,'#FF5A46'],[1.5,'#FFE0D8']].forEach(([w,col])=>{c.beginPath();I.beam.forEach((q,i)=>{const [x,y]=P(q);i?c.lineTo(x,y):c.moveTo(x,y)});c.strokeStyle=col;c.lineWidth=w;c.stroke()});
        let tot=0;const seg2=[];for(let i=1;i<I.beam.length;i++){const a=P(I.beam[i-1]),b=P(I.beam[i]),l=Math.hypot(b[0]-a[0],b[1]-a[1]);seg2.push([a,b,l]);tot+=l}
        let d=(t*220)%Math.max(1,tot);for(const [a,b,l] of seg2){if(d<=l){circ(c,lerp(a[0],b[0],d/l),lerp(a[1],b[1],d/l),4);c.fillStyle='#FFFFFF';c.fill();break}d-=l}}
    }
  };
}

/* ================= DENEY KATALOĞU ================= */
const EXPS=[
 {id:'devre',title:'Lambayı yak',short:'Devre kur',icon:'bulb',col:'#2B3324',dark:1,mk:mkDevre,three:'Kısa devre yapmadan ve fazla hamle yapmadan bitirirsen üç yıldız alırsın.',
  levels:[
   {title:'Anka\'nın odası karanlık!',short:'İlk devre',steps:['Kabloyu boşluğa sürükle'],n:1,hand:1,edges:[[0,3,0,1,'B'],[0,1,2,1,'w'],[2,1,4,1,'L','Lamba'],[4,1,4,2,'w'],[4,2,4,3,'?',0],[4,3,0,3,'w']],ok:s=>s.L.Lamba==='full',winT:'Lamba yandı!',why:'Yol kapanınca elektrik pilden çıkar, lambadan geçer ve pile döner. Lamba da yanar.'},
   {title:'İki boşluk var',short:'İki kablo',steps:['İki kabloyu da yerleştir'],n:2,edges:[[0,3,0,1,'B'],[0,1,2,1,'?',0],[2,1,4,1,'L','Lamba'],[4,1,4,3,'w'],[4,3,2,3,'?',0],[2,3,0,3,'w']],ok:s=>s.L.Lamba==='full',winT:'Yol tamam!',why:'Yolda tek bir boşluk bile kalsa elektrik dolaşamaz.'},
   {title:'Işığı aç',short:'Anahtar',steps:['Kabloyu koy','Anahtara dokun'],n:1,sw:1,info:'Anahtar yolu açıp kapatan bir kapıdır. Kolu kapatınca elektrik geçer, açınca yol kesilir.',infoT:'Anahtar ne işe yarar?',
    edges:[[0,3,0,1,'B'],[0,1,2,1,'w'],[2,1,4,1,'L','Lamba'],[4,1,4,2,'?',0],[4,2,4,3,'w'],[4,3,2,3,'S',0,'Anahtar'],[2,3,0,3,'w']],ok:s=>s.L.Lamba==='full',winT:'Işık açıldı!',why:'Anahtar kapanınca yol tamamlanır, açılınca yol kesilir. Evdeki düğmeler de böyle çalışır.'},
   {title:'Tuzağa düşme!',short:'Kısa devre',steps:['Doğru boşluğa kablo koy','Kısa devreye dikkat'],n:1,info:'Kablo lambayı atlayıp pile dönerse kısa devre olur. Pil ısınır.',infoT:'Dikkat: kısa devre',
    edges:[[0,3,0,1,'B'],[0,1,2,1,'w'],[2,1,4,1,'L','Lamba'],[4,1,4,3,'w'],[4,3,2,3,'?',0],[2,3,0,3,'w'],[2,1,2,3,'?',0]],ok:s=>s.L.Lamba==='full'&&!s.short,winT:'Tuzağı geçtin!',why:'Elektrik lambanın içinden geçmeli. Lambayı atlayan kablo kısa devre yapar, pil ısınır ve tehlikelidir.'},
   {title:'İki lamba da parlasın',short:'Paralel',steps:['İki lambayı da tam parlak yak'],n:2,info:'Her lambaya pile giden kendi yolunu ver.',infoT:'İpucu',
    edges:[[0,3,0,1,'B'],[0,1,2,1,'w'],[2,1,2,3,'L','A'],[2,1,4,1,'?',0],[4,1,4,3,'L','B'],[4,3,2,3,'?',0],[2,3,0,3,'w']],ok:s=>s.L.A==='full'&&s.L.B==='full',winT:'İki lamba da parlıyor!',why:'Her lambanın kendi yolu olunca ikisi de tam parlak yanar. Evlerdeki lambalar da böyle bağlıdır.'},
   {title:'Anka\'nın vantilatörü',short:'Motoru aç',steps:['Motorun anahtarını kapat','Lamba sönük kalsın'],n:0,sw:1,info:'Bu ekrandaki pilli bir simülasyondur. Motor çalışsın, ışık yanmasın.',infoT:'İki ayrı anahtar',
    edges:[[0,5,0,1,'B'],[0,1,2,1,'w'],[2,1,4,1,'w'],[2,1,2,3,'M','Motor'],[2,3,2,5,'S',0],[4,1,4,3,'L','Lamba'],[4,3,4,5,'S',0],[4,5,2,5,'w'],[2,5,0,5,'w']],ok:s=>s.L.Motor==='full'&&s.L.Lamba==='off',winT:'Serin bir oda!',why:'Paralel kollardaki ayrı anahtarlar farklı parçaları bağımsız çalıştırabilir.'},
   {title:'Gece atölyesi',short:'Işık ve motor',steps:['Eksik kabloyu tamamla','İki anahtarı da kapat'],n:1,sw:2,info:'Motorun ve lambanın ayrı yolları var. İkisini de çalıştır.',infoT:'İki görev',
    edges:[[0,5,0,1,'B'],[0,1,2,1,'w'],[2,1,4,1,'?',0],[2,1,2,3,'M','Motor'],[2,3,2,5,'S',0],[4,1,4,3,'L','Lamba'],[4,3,4,5,'S',0],[4,5,2,5,'w'],[2,5,0,5,'w']],ok:s=>s.L.Motor==='full'&&s.L.Lamba==='full',winT:'Atölye çalışıyor!',why:'Kablo eksikse o koldaki yük çalışmaz. Yol tamamlanıp anahtar kapanınca elektrik geçer.'},
   {title:'Atölyenin çağrı zili',short:'Zil ve ışık',steps:['Zil ve ışığı çalıştır','Motoru durdur'],n:1,sw:2,info:'Bu sanal pilli devrede hangi yolların açık veya kapalı olduğuna bak.',infoT:'Üç ayrı kol',
    edges:[[0,5,0,1,'B'],[0,1,2,1,'w'],[2,1,4,1,'w'],[4,1,6,1,'?',0],[2,1,2,3,'M','Motor'],[2,3,2,5,'S',1],[4,1,4,3,'Z','Zil'],[4,3,4,5,'S',0],[6,1,6,3,'L','Lamba'],[6,3,6,5,'w'],[6,5,4,5,'w'],[4,5,2,5,'w'],[2,5,0,5,'w']],ok:s=>s.L.Zil==='full'&&s.L.Lamba==='full'&&s.L.Motor==='off',winT:'Zil hazır!',why:'Her yük kendi yolundan beslenir. Motorun yolu kesilirken diğer iki yol tamamlanabilir.'}
  ]},
 {id:'yogunluk',title:'Su tankı',short:'Yüzer mi, batar mı?',icon:'drop',col:'#5B9DB5',mk:mkSu,three:'Bütün tahminlerin doğru olursa üç yıldız alırsın.',
  levels:[
   {title:'Yüzer mi, batar mı?',short:'Tatlı su',objs:['tahta','tas','elma','anahtar'],winT:'Hepsini denedin!',why:'Aynı büyüklükteki sudan daha hafif cisimler yüzer, daha ağır cisimler batar. Buna yoğunluk farkı denir.'},
   {title:'Yeni cisimler',short:'Sürprizler',objs:['mantar','para','buz','uzum'],winT:'Harika gözlem!',why:'Buz sudan biraz hafiftir, bu yüzden hep üstte yüzer. Küçük bir para bile batar.'},
   {title:'Tuzlu su',short:'Tuzlu su',salt:1,objs:['yumurta','uzum','patates','tas'],winT:'Tuz her şeyi değiştirdi!',why:'Tuz suyu daha yoğun yapar. Tatlı suda batan yumurta tuzlu suda yüzer.'},
   {title:'Zeytinyağı',short:'Yağ',liq:'yag',intro:'Bu kez tankta su yok, zeytinyağı var!',objs:['buz','mantar','uzum','tahta'],winT:'Yağı da çözdün!',why:'Bu deneyde yağ buzdan daha az yoğun; suda yüzen buz yağda batıyor.'},
   {title:'Gemiyi yükle',short:'Gemi',mode:'boat',steps:['Kasaya dokun: yükle. Gemiye dokun: çıkar.','Hedefe ulaşınca yola çık'],base:180,cap:1000,crates:[60,120,200],need:600,good:700,best:760,winT:'Gemi yola çıktı!',why:'Gemi suyu iter; su da gemiyi yukarı iter. Yük arttıkça gemi daha derine iner. Su gemiyi taşıyabildiği sürece gemi yüzer.',three:'Gemiyi batırmadan en çok yükü taşırsan üç yıldız alırsın.'}
  ]},
 {id:'atis',title:'Mancınık',short:'Kuleyi yık',icon:'catapult',col:'#A3461F',mk:mkAtis,three:'Kuleyi ilk taşla yıkarsan üç yıldız alırsın.',
  levels:[
   {title:'Kuleyi yık!',short:'Yakın kule',hand:1,towers:[{x:400}],prev:40,worldW:560},
   {title:'Uzaktaki kule',short:'Uzak kule',towers:[{x:680}],prev:16,worldW:800},
   {title:'Duvarın arkası',short:'Duvar',towers:[{x:560}],walls:[{x:420,w:30,h:170}],prev:10,worldW:700},
   {title:'Tepedeki kule',short:'Tepe',towers:[{x:650,base:120}],hill:{x1:560,x2:740,h:120},prev:8,worldW:820},
   {title:'İki kule',short:'İki kule',towers:[{x:430},{x:780}],walls:[{x:340,w:24,h:90}],stones:4,prev:8,worldW:900}
  ].map((l,i)=>Object.assign(l,{winT:['Kule yıkıldı!','Tam isabet!','Duvarı aştın!','Tepeyi vurdun!','İki kule birden!'][i],why:['Ne kadar çok geri çekersen taş o kadar hızlı ve uzağa gider.','Uzak hedef için daha çok çekip taşı çapraz yukarı atmak gerekir.','Yukarı doğru atılan taş havada yükselir ve engelin üstünden aşar.','Yüksekteki hedef için taşın havada daha uzun kalması gerekir.','Yakın ve uzak hedef için farklı güç ve yön gerekir.'][i]}))},
 {id:'sarkac',title:'Salıncak',short:'Ritmi yakala',icon:'pendulum',col:'#4B5A3A',mk:mkSarkac,three:'Ritmi tam yakalarsan üç yıldız alırsın.',
  levels:[
   {title:'Davulla aynı ritim',short:'Dünya',pl:'dunya',T:2,L0:.5,hand:1,winT:'Ritmi yakaladın!',why:'Uzun ip yavaş, kısa ip hızlı sallanır.'},
   {title:'Daha hızlı ritim',short:'Hızlı',pl:'dunya',T:1.5,L0:1.6,winT:'Süper!',why:'Bu basit modelde ağırlık tur süresini değiştirmez. Kısa ip daha hızlı sallanır.'},
   {title:'Ay\'da salıncak',short:'Ay',pl:'ay',T:3,L0:1,intro:'Ay\'a geldik! Burada yer çekimi çok az.',winT:'Ay\'da da başardın!',why:'Ay\'da yer çekimi az. Salıncak yavaş sallanır, bu yüzden kısa ip yetti.'},
   {title:'Mars\'ta salıncak',short:'Mars',pl:'mars',T:2.5,L0:1.6,winT:'Mars ritmi tamam!',why:'Mars\'ın yer çekimi Dünya\'nınkinden az. Aynı ritim için daha kısa ip yeter.'},
   {title:'Jüpiter\'in çekimi',short:'Jüpiter',pl:'jup',T:1,L0:.3,winT:'Jüpiter ustası!',why:'Jüpiter gibi daha güçlü çekim altında salıncak daha hızlı sallanır. Bu hayali bir simülasyondur, gezegenin katı bir yüzeyi yoktur.'}
  ]},
 {id:'kaldirac',title:'Tahterevalli',short:'Dengeyi kur',icon:'lever',col:'#D9822B',mk:mkKaldirac,three:'İlk denemede dengeyi kurarsan üç yıldız alırsın.',
  levels:[
   {title:'Ayıyı dengele',short:'İlk denge',fixed:[[-2,'ayi']],tray:['kedi'],help:1,hand:4,winT:'Dengede!',why:'Hafif olan uzağa oturunca ağır olanı dengeler: 2 × 4 = 4 × 2.'},
   {title:'Kedi fili kaldırsın',short:'Fil',fixed:[[-1,'fil']],tray:['kedi'],help:1,winT:'Kedi fili dengeledi!',why:'Uzun kol küçük bir kuvvetle büyük bir yükü kaldırır: 2 × 5 = 10 × 1.'},
   {title:'İneği dengele',short:'İnek',fixed:[[-2,'inek']],tray:['kopek','fare','kedi'],help:1,winT:'Birden çok yol var!',why:'Ağırlık × uzaklık iki tarafta eşit olunca denge kurulur. Hayvanların hepsini kullanmak zorunda değilsin.'},
   {title:'İki hayvanı dengele',short:'İki yük',fixed:[[-3,'aslan'],[-1,'kedi']],tray:['ayi','kopek','fare'],winT:'Kafadan hesap ustası!',why:'Sol: 5 × 3 + 2 × 1 = 17. Sağda da toplam 17 yaptın.'},
   {title:'Dev gergedan',short:'Gergedan',fixed:[[-3,'gerg']],tray:['aslan','kedi','fare'],winT:'Gergedanı dengeledin!',why:'Uzaktaki küçük hayvanlar bile çok güçlü olabilir. Bir yere birden çok hayvan koyabilirsin.'}
  ]},
 {id:'isik',title:'Lazer',short:'Aynaları çevir',icon:'mirror',col:'#8E2B22',dark:1,mk:mkIsik,three:'Az hamlede bitirirsen üç yıldız alırsın.',
  levels:[
   {title:'Kristali yak',short:'Bir ayna',hand:1,opt:1,grid:['.....','.....','>..r.','.....','...C.','.....','.....'],winT:'Kristal parladı!',why:'Ayna ışığı yansıtır ve ışığın yönünü değiştirir.'},
   {title:'İki ayna',short:'İki ayna',opt:2,grid:['.....','.C.r.','.....','.....','.....','>..l.','.....'],winT:'Işık iki kez döndü!',why:'Işık aynaya hangi açıyla gelirse aynı açıyla yansır.'},
   {title:'Duvarlar arasında',short:'Üç ayna',opt:3,grid:['.v...','..#..','.....','.r.r.','....#','.....','C..l.'],winT:'Labirenti çözdün!',why:'Birkaç aynayla ışığı istediğin yere götürebilirsin. Denizaltı periskopları böyle çalışır.'},
   {title:'Aynaları sen koy',short:'Ayna koy',inv:2,opt:4,steps:['Boş kareye dokun: ayna koy','Tekrar dokun: ayna döner'],grid:['.....','>..#.','.....','.....','.....','....C','.....'],winT:'Duvarın etrafından dolaştın!',why:'Aynaları doğru yere ve doğru yöne koyarak ışığı yönlendirdin.'},
   {title:'İki kristal',short:'İki kristal',inv:2,opt:4,steps:['Boş kareye dokun: ayna koy','İki kristali de yak'],grid:['v....','.....','.....','C....','....C','.....','.....'],winT:'Tek ışınla iki kristal!',why:'Işık kristalin içinden geçip yoluna devam etti.'},
   {title:'Sabit aynadan geç',short:'Sabit ayna',opt:2,grid:['.v...','..#..','.r..G','..#..','...#.','C...l','.....'],winT:'Aynalar birlikte çalıştı!',why:'Sabit ayna dönmez, ancak diğer aynaları ayarlayarak ışığı ona ulaştırabilirsin.'},
   {title:'Üç kristal sırası',short:'Üç kristal',opt:3,grid:['.....','>.C.r','..#..','.l.Cl','..#..','.C...','.....'],winT:'Üçü de parladı!',why:'Işık yeniden yön değiştirse de bir kristalden geçtikten sonra yoluna devam eder.'},
   {title:'Sabit aynaya yol aç',short:'İki ayna koy',inv:2,opt:4,steps:['Aynaları kristallerin yoluna koy','Sabit aynayı da kullan'],grid:['>....','.#.#.','..C.C','.#.#.','....F','.....','.....'],winT:'Işık köprüsü tamam!',why:'Yansımaları sırayla planlamak, ışığı engellerden geçirmeni sağlar.'},
   {title:'Kıvrımlı kristal yolu',short:'Üç ayna koy',inv:3,opt:5,steps:['Boş karelere ayna koy','Üç kristali ışıkla yak'],grid:['.....','>.#..','....C','.C#..','..#..','...C.','.....'],winT:'Işık yolunu kurdun!',why:'Her ayna ışığı yeni bir yöne çevirir; doğru sıradaki dönüşler bütün yolu oluşturur.'},
   {title:'Son ışık görevi',short:'Işık ustası',inv:1,opt:3,steps:['Döner aynayı çevir','Eksik aynayı ekle ve tüm kristalleri yak'],grid:['>.C..r','..#...','.....C','..##..','...C.F','..#...','.C....'],winT:'Işık ustası oldun!',why:'Sabit, döner ve eklediğin aynaları birlikte kullanarak ışığı istediğin noktalara götürdün.'}
  ]}
];

/* ================= "NEDEN?" ANİMASYONLARI (300×150) ================= */
const WHY={
  devre(c,t){c.fillStyle=K.night;rr(c,0,0,300,150,16);c.fill();const g=.6+.4*Math.sin(t*6);c.globalAlpha=.35*g;circ(c,150,34,34);c.fillStyle=K.glow;c.fill();c.globalAlpha=1;
    rr(c,40,34,220,90,16);c.strokeStyle=K.ember;c.lineWidth=9;c.stroke();const per=2*(220+90)-30,o=(t*70)%22;c.fillStyle='#FFF3C4';
    for(let d=o;d<per;d+=22){let x,y,q=d;if(q<220){x=40+q;y=34}else if((q-=220)<90){x=260;y=34+q}else if((q-=90)<220){x=260-q;y=124}else{q-=220;x=40;y=124-q}circ(c,x,y,3);c.fill()}
    c.beginPath();c.moveTo(150,10);c.bezierCurveTo(130,10,130,36,140,42);c.lineTo(160,42);c.bezierCurveTo(170,36,170,10,150,10);blob(c,K.bulb,3);
    rr(c,126,108,48,32,6);blob(c,K.olive,3);rr(c,126,108,18,32,6);c.fillStyle=K.ember;c.fill();tag(c,'Pil',150,96);},
  yogunluk(c,t){fillR(c,0,0,300,150,'#E4F2F6',16);c.fillStyle=K.water;c.beginPath();c.moveTo(0,60);for(let x=0;x<=300;x+=6)c.lineTo(x,60+Math.sin(x*.05+t*2.4)*3);c.lineTo(300,150);c.lineTo(0,150);c.fill();
    c.save();c.translate(90,56+Math.sin(t*2)*3);c.rotate(Math.sin(t*1.6)*.1);OBJ.elma.dr(c,16);c.restore();
    const sy=Math.min(128,40+((t*60)%140));c.save();c.translate(210,sy);OBJ.tas.dr(c,15);c.restore();tag(c,'hafif: yüzer',90,22,K.olive);tag(c,'ağır: batar',210,22,K.garnet)},
  atis(c,t){fillR(c,0,0,300,150,'#F7E8C6',16);fillR(c,0,124,300,26,K.oliveL);const k=(t%2.2)/1.6;c.setLineDash([3,7]);c.beginPath();c.moveTo(30,120);c.quadraticCurveTo(150,-20,260,110);c.strokeStyle=K.rust;c.lineWidth=3;c.stroke();c.setLineDash([]);
    if(k<=1){const x=(1-k)*(1-k)*30+2*(1-k)*k*150+k*k*260,y=(1-k)*(1-k)*120+2*(1-k)*k*-20+k*k*110;circ(c,x,y,8);blob(c,K.stoneD,3)}
    rr(c,250,84,24,40,2);blob(c,K.sand,3);c.beginPath();c.moveTo(18,124);c.lineTo(30,100);c.lineTo(42,124);c.closePath();blob(c,K.woodD,3)},
  sarkac(c,t){fillR(c,0,0,300,150,K.sky,16);seg(c,90,14,210,14,K.woodD,8);[[110,40,2.4],[190,90,1.2]].forEach(([x,L,sp])=>{const a=Math.sin(t*sp)*.5,ex=x+Math.sin(a)*L,ey=14+Math.cos(a)*L;seg(c,x,14,ex,ey,K.ink,2);circ(c,ex,ey,9);blob(c,K.ember,3)});
    tag(c,'kısa: hızlı',110,138,K.ink);tag(c,'uzun: yavaş',190,138,K.ink)},
  kaldirac(c,t){fillR(c,0,0,300,150,'#F7E8C6',16);const a=Math.sin(t*1.5)*.04;c.beginPath();c.moveTo(130,140);c.lineTo(150,100);c.lineTo(170,140);c.closePath();blob(c,K.stoneD,3);
    c.save();c.translate(150,100);c.rotate(a);rr(c,-130,-5,260,10,4);blob(c,K.wood,3);drawAni(c,'ayi',-60,-6,40);drawAni(c,'kedi',-120+240,-6,30);c.restore()},
  isik(c,t){fillR(c,0,0,300,150,'#1E2230',16);c.lineCap='round';c.beginPath();c.moveTo(20,40);c.lineTo(150,40);c.lineTo(150,110);c.lineTo(280,110);c.strokeStyle='#FF5A46';c.lineWidth=4;c.stroke();
    c.save();c.translate(150,40);c.rotate(Math.PI/4);rr(c,-20,-4,40,8,3);blob(c,'#DDEFF4',2);c.restore();c.save();c.translate(150,110);c.rotate(Math.PI/4);rr(c,-20,-4,40,8,3);blob(c,'#DDEFF4',2);c.restore();
    const g=.5+.5*Math.sin(t*5);c.globalAlpha=.4*g;circ(c,280,110,22);c.fillStyle='#9FE3F0';c.fill();c.globalAlpha=1;c.beginPath();c.moveTo(280,94);c.lineTo(292,110);c.lineTo(280,126);c.lineTo(268,110);c.closePath();blob(c,'#BFF1FA',2)}
};
EXPS.forEach(x=>{x.why=WHY[x.id]});

/* ================= ATÖLYE SAYFASI: DENEY İSTASYONLARI ================= */
const STATION_ART={
  devre:`<svg viewBox="0 0 120 100" aria-hidden="true"><circle class="st-glow" cx="60" cy="38" r="32" fill="#F2C46A"/><path d="M60 12a24 24 0 0 0-14 43v9h28v-9a24 24 0 0 0-14-43z" fill="#FFE6A3" stroke="#2F2E24" stroke-width="4"/><rect x="46" y="66" width="28" height="11" rx="3" fill="#8C979C" stroke="#2F2E24" stroke-width="4"/><path class="st-dash" d="M8 92h104" stroke="#D9822B" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 14"/></svg>`,
  yogunluk:`<svg viewBox="0 0 120 100" aria-hidden="true"><rect x="12" y="16" width="96" height="78" rx="10" fill="#BFE0EA" stroke="#2F2E24" stroke-width="4"/><path d="M14 46q12-8 23 0t23 0 23 0 23 0v44a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6z" fill="#3C7FA0"/><g class="st-bob"><circle cx="40" cy="40" r="11" fill="#C4302B" stroke="#2F2E24" stroke-width="3"/></g><rect x="70" y="76" width="18" height="12" rx="3" fill="#7A705E" stroke="#2F2E24" stroke-width="3"/></svg>`,
  atis:`<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M6 92h108" stroke="#2F2E24" stroke-width="4"/><path d="M30 88l14-26 14 26z" fill="#73491F" stroke="#2F2E24" stroke-width="4" stroke-linejoin="round"/><g class="st-arm"><rect x="10" y="58" width="62" height="8" rx="4" fill="#A8743F" stroke="#2F2E24" stroke-width="3"/><circle cx="14" cy="54" r="7" fill="#A39882" stroke="#2F2E24" stroke-width="3"/></g><g fill="#DCC190" stroke="#2F2E24" stroke-width="3"><rect x="86" y="48" width="20" height="40"/><rect x="82" y="40" width="28" height="10"/></g></svg>`,
  sarkac:`<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M20 8h80" stroke="#2F2E24" stroke-width="6" stroke-linecap="round"/><g class="st-swing"><path d="M44 8v58M76 8v58" stroke="#2F2E24" stroke-width="3"/><rect x="38" y="64" width="44" height="8" rx="3" fill="#D9822B" stroke="#2F2E24" stroke-width="3"/></g><path d="M8 94h104" stroke="#7C8F5A" stroke-width="6" stroke-linecap="round"/></svg>`,
  kaldirac:`<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M50 92l10-24 10 24z" fill="#7A705E" stroke="#2F2E24" stroke-width="4" stroke-linejoin="round"/><g class="st-tilt"><rect x="10" y="62" width="100" height="8" rx="4" fill="#A8743F" stroke="#2F2E24" stroke-width="3"/><circle cx="24" cy="50" r="12" fill="#73491F" stroke="#2F2E24" stroke-width="3"/><circle cx="98" cy="54" r="7" fill="#E58A2C" stroke="#2F2E24" stroke-width="3"/></g></svg>`,
  isik:`<svg viewBox="0 0 120 100" aria-hidden="true"><rect x="6" y="20" width="22" height="16" rx="4" fill="#8E2B22" stroke="#2F2E24" stroke-width="3"/><path class="st-dash" d="M28 28h52v46h26" stroke="#FF5A46" stroke-width="4" fill="none" stroke-dasharray="8 6"/><rect x="66" y="22" width="28" height="7" rx="3" transform="rotate(45 80 26)" fill="#DDEFF4" stroke="#2F2E24" stroke-width="3"/><rect x="66" y="70" width="28" height="7" rx="3" transform="rotate(45 80 74)" fill="#DDEFF4" stroke="#2F2E24" stroke-width="3"/><path class="st-glow" d="M108 62l8 12-8 12-8-12z" fill="#BFF1FA" stroke="#2F2E24" stroke-width="3"/></svg>`
};
const STATION_BG={devre:['#2B3324','#141A11','#FBF6EA','#E2E6D2'],yogunluk:['#3C7389','#2E5C6E','#FBF6EA','#EEF7FA'],atis:['#A3461F','#6F3420','#FBF6EA','#F8EBDF'],sarkac:['#4B5A3A','#2F3A28','#FBF6EA','#E2E6D2'],kaldirac:['#D9822B','#A35F1A','#2F2E24','#2F2E24'],isik:['#8E2B22','#5C1B16','#FBF6EA','#F1DCCB']};
function labStations(){const next=EXPS.findIndex((x,i)=>expOpen(i)&&labExpDone(x.id)<x.levels.length);
  return `<div class="stg">${EXPS.map((x,i)=>{const op=expOpen(i),[bg,sh,fg,sub]=STATION_BG[x.id]||['#4B5A3A','#2F3A28','#FBF6EA','#E2E6D2'],s=labStarSum(x.id),mx=x.levels.length*3,n=labExpDone(x.id);
    return `<a class="stn ${op?'':'locked'} ${i===next?'next':''}" href="${op?'#lab-'+x.id:'#atolye'}" data-st="${x.id}" style="--sb:${bg};--ss:${sh};--sf:${fg};--su:${sub}" aria-label="${esc(x.title)} deneyi${op?`, ${n} / ${x.levels.length} bölüm`:', kilitli'}">
      <span class="stn-art">${op?STATION_ART[x.id]:`<svg viewBox="0 0 120 100" aria-hidden="true"><rect x="38" y="36" width="44" height="38" rx="8" fill="#7A705E" stroke="#2F2E24" stroke-width="4"/><path d="M48 36v-8a12 12 0 0 1 24 0v8" fill="none" stroke="#2F2E24" stroke-width="5"/><circle cx="60" cy="54" r="5" fill="#2F2E24"/></svg>`}</span>
      <b class="stn-t">${esc(x.title)}</b><span class="stn-s">${op?esc(x.short):'Önce başka bir deney dene'}</span>
      ${op?`<span class="stn-p" aria-hidden="true">${x.levels.map((l,j)=>`<i class="${lvDone(x.id,j)?'on':''}"></i>`).join('')}</span><span class="stn-st">${STAR(15)} ${s} / ${mx}</span>`:''}
      ${op&&!S.lab.seen[x.id]?'<span class="stn-new">YENİ</span>':''}</a>`}).join('')}</div>`}
function labNextTip(){const i=EXPS.findIndex((x,j)=>expOpen(j)&&labExpDone(x.id)<x.levels.length);if(i<0)return 'Bütün deneyleri bitirdin! Üç yıldız için tekrar dene.';const x=EXPS[i];return labExpDone(x.id)?`Sırada ${x.title}: ${labExpDone(x.id)+1}. bölüm!`:`Hadi ${x.title.toLocaleLowerCase('tr')} deneyini dene!`}
/* Eski sayfalar: laboratuvar ve deney defteri artık Atölye'nin içinde */
function labGrid(){return labStations()}
function renderLab(){location.replace('#atolye')}
function renderNotebook(){location.replace('#atolye')}
function renderNotes(){}
