/* #BilimKıvılcımı · Anka'nın yuvası: besle, giydir, sev. Mağazadan alınan yiyecekler ve giysiler burada kullanılır. */
'use strict';

const FOODS=()=>SHOP.filter(i=>i.food),WEARS=()=>SHOP.filter(i=>i.cos);
/* Küçük yiyecek resimleri */
function foodIcon(id,s){s=s||40;const v={
  misir:`<ellipse cx="20" cy="22" rx="9" ry="15" fill="#E8B53A" transform="rotate(20 20 22)"/>${[[16,12],[21,13],[14,18],[19,19],[24,19],[16,24],[21,25],[18,30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="#F7D774"/>`).join('')}<path d="M10 30 C 4 26 4 18 8 12 C 10 20 14 26 18 30 Z" fill="#7C8F5A"/><path d="M30 32 C 36 26 36 18 32 12 C 30 20 26 26 22 30 Z" fill="#6B7F50"/>`,
  elma:`<path d="M20 11 C20 6 24 4 27 4" stroke="#3A2410" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M21 9 C25 5 31 6 32 10 C28 13 23 12 21 9 Z" fill="#5E8B3D" stroke="#2F2E24" stroke-width="1.4"/><path d="M20 13 C14 9 7 13 7 22 C7 31 13 36 18 35 C19.5 34.7 20.5 34.7 22 35 C27 36 33 31 33 22 C33 13 26 9 20 13 Z" fill="#D93829" stroke="#2F2E24" stroke-width="2"/><path d="M13 17 C11 19 10.5 22 11.5 24" stroke="#FFD2C7" stroke-width="2.6" stroke-linecap="round" fill="none" opacity=".9"/>`,
  nar:`<circle cx="20" cy="21" r="12.5" fill="none" stroke="#7E4516" stroke-width="8.6"/><circle cx="20" cy="21" r="12.5" fill="none" stroke="#D28534" stroke-width="6.2"/><circle cx="20" cy="21" r="12.5" fill="none" stroke="#E8AA56" stroke-width="2.2" stroke-dasharray="5 3.5"/><path d="M12 11.5 Q20 7.5 28 11.5" stroke="#F9DAA0" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".7"/>${[[20,8.2],[26.5,10.5],[31.5,15.5],[32.8,22],[29.8,28.5],[24,32.5],[17,33],[11,29.5],[7.8,23.5],[8.2,16.5],[12.8,10.8]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="1.4" ry=".85" fill="#FFF3D1" transform="rotate(${(i*33)%180} ${x} ${y})"/>`).join('')}`,
  kunefe:`<ellipse cx="20" cy="28" rx="17" ry="8" fill="#8A5A2B"/><ellipse cx="20" cy="26" rx="16.5" ry="7.5" fill="#C9A26B"/><ellipse cx="20" cy="22" rx="14.5" ry="8" fill="#D9822B"/><ellipse cx="20" cy="20.5" rx="13" ry="6.5" fill="#E8B53A"/><path d="M9 21 Q14 17 20 21 T31 20 M11 24 Q17 20 24 24 T30 23" stroke="#B96A1E" stroke-width="1.3" fill="none" opacity=".65"/>${[[16,18],[20,17],[24,18],[18,21],[22,21],[20,23]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.7" fill="#6E8B3D"/>`).join('')}`};
  return `<svg width="${s}" height="${s}" viewBox="0 0 40 40" aria-hidden="true">${v[id]||''}</svg>`}
const smileIcon=(s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="#F2B451" stroke="#7A4E25" stroke-width="2"/><circle cx="11.5" cy="13" r="2" fill="#2F2E24"/><circle cx="20.5" cy="13" r="2" fill="#2F2E24"/><path d="M10.5 18.5 Q16 24 21.5 18.5" stroke="#2F2E24" stroke-width="2.4" stroke-linecap="round" fill="none"/></svg>`;
const NEST_SVG=(()=>{SEED=23;
  /* üç katman kavisli dal: arkada koyu, önde açık; aralarda yaprak ve Anka'nın düşmüş tüyleri */
  const twig=(n,y0,y1,cols,w0,w1)=>{let t='';for(let i=0;i<n;i++){const x=6+srnd()*250,y=y0+srnd()*(y1-y0),l=40+srnd()*70,a=(srnd()-.5)*.45,c=(srnd()-.5)*14;
    const x2=x+l*Math.cos(a),y2=y+l*Math.sin(a);t+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)} Q${((x+x2)/2).toFixed(1)} ${((y+y2)/2+c).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${cols[i%cols.length]}" stroke-width="${(w0+srnd()*w1).toFixed(1)}" stroke-linecap="round" fill="none"/>`}return t};
  const leaf=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0 C 6 -7 16 -7 22 0 C 16 7 6 7 0 0 Z" fill="#6E8B3D"/><path d="M1 0 H20" stroke="#4B5A3A" stroke-width="1.2"/></g>`;
  const feather=(x,y,r,c)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0 C 4 -10 12 -16 22 -18 C 18 -10 12 -3 0 0 Z" fill="${c}"/><path d="M0 0 C 7 -6 13 -11 21 -17" stroke="#7A2E16" stroke-width="1" fill="none" opacity=".6"/></g>`;
  return `<svg class="nnest" viewBox="0 0 300 100" aria-hidden="true"><defs><linearGradient id="nnG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A6633"/><stop offset="1" stop-color="#5C3A1E"/></linearGradient></defs>
    <path d="M6 36 Q150 10 294 36 Q292 94 150 97 Q8 94 6 36 Z" fill="url(#nnG)"/>
    ${twig(16,40,86,['#5C3A1E','#6E4824'],2.5,2.5)}${twig(22,36,82,['#8A5A2B','#A8743F','#7A4E25'],3,3)}
    ${leaf(30,52,-20)}${leaf(232,60,25)}${feather(64,44,-35,'#E58A2C')}${feather(214,46,-150,'#F2B451')}
    ${twig(14,32,74,['#C9A26B','#D9B47E','#B98A55'],2.6,2.4)}
    <path d="M10 37 Q150 62 290 37" stroke="#4A2E16" stroke-width="5" fill="none" opacity=".45"/>
    <path d="M12 34 Q150 10 288 34" stroke="#D9B47E" stroke-width="2.5" fill="none" opacity=".55"/></svg>`})();

const YV={sel:null,moodT:0,prevT:0,dizzyT:0,feedTs:[],justWoke:0,tray:null,slot:'head',sleep:false,busy:false,pet:0,music:false,drag:null};
function clearNestTimers(){clearTimeout(YV.moodT);YV.moodT=0;clearTimeout(YV.prevT);YV.prevT=0;clearTimeout(YV.dizzyT);YV.dizzyT=0;YV.feedTs.forEach(clearTimeout);YV.feedTs=[];YV.busy=false}
function petTick(){const p=S.pet,now=Date.now();if(p.t>now)p.t=now;/* saat geri alındıysa */const h=(now-(p.t||now))/3.6e6;if(h>.02){p.food=Math.max(0,p.food-h*4);p.joy=Math.max(0,p.joy-h*3);p.t=now}else if(!p.t)p.t=now}
function petMood(){const p=S.pet;if(YV.sleep)return'sleep';if(p.food<25||p.joy<20)return'sad';return'happy'}
function petLine(){const p=S.pet;if(YV.sleep)return'Zzz… Uyandırmak için pencereye dokun.';
  if(p.food<25)return'Karnım guruldadı… Sepetten bir şey getirir misin?';if(p.joy<20)return'Biraz oynayalım mı? Beni okşar mısın?';
  if(p.food>=75&&p.joy>=75)return pickL(['Yuvam sıcacık, karnım tok. Çok mutluyum!','Kanatlarım mutluluktan titriyor!','Bugün harika bir gün!']);
  return pickL(['Yuvama hoş geldin!','Sepete dokun, birlikte yiyelim.','Dolaba bak, bana bir şey giydir!','Radyoyu açarsan dans ederim!'])}
const friendLv=()=>1+Math.floor(((S.pet.fed||0)+(S.pet.pets||0)/12)/6);
/* Anka'nın yüzü bir anda değişmesin: yeni hâl eskisinin üstünde yavaşça belirir, eskisi solar (canlı gibi geçiş) */
/* Tek Anka: göz kapanır ve hafif çöker, yüz o anda değişir (kabuk/büyüme süsleri önceden eklenir, hiç kaybolmaz), zıplayarak açılır */
function ankaSwap(b,html){
  const t=document.createElement('div');t.innerHTML=html;const nw=t.firstElementChild;
  if(nw&&typeof growDecorate==='function')growDecorate(nw);
  const put=()=>{b.innerHTML='';if(nw)b.appendChild(nw);else b.innerHTML=html};
  const old=$('svg.anka',b);clearTimeout(b._akT);
  if(!nw||!old||reduce||!old.animate||b._akSh){b._akSh=0;put();if(nw&&!reduce&&nw.animate)wake();return}
  b._akSh=1;old.classList.add('ak-shut');old.style.transformOrigin='50% 100%';
  try{old.animate([{transform:'scale(1,1)'},{transform:'scale(1.03,.95)'}],{duration:110,easing:'ease-in',fill:'forwards'})}catch(e){}
  b._akT=setTimeout(()=>{b._akSh=0;if(!b.isConnected)return;put();wake()},110);
  function wake(){nw.classList.add('ak-wake');nw.style.transformOrigin='50% 100%';
    try{nw.animate([{transform:'scale(1.03,.95)'},{transform:'scale(.985,1.025)',offset:.55},{transform:'scale(1,1)'}],{duration:260,easing:'ease-out'})}catch(e){}
    b._akT=setTimeout(()=>{nw.classList.remove('ak-wake');nw.style.transformOrigin=''},280)}}
function nestBird(mood,act,fade){const b=$('#nBird');if(!b)return;clearTimeout(YV.moodT);YV.moodT=0;clearTimeout(YV.prevT);YV.prevT=0;ankaSwap(b,anka(mood||petMood(),260,undefined,act||''),fade);
  /* Geçici duygular (özellikle kalp göz) kısa sürede normal yüze döner; meşgulse yeniden dener */
  if(mood&&mood!==petMood()){const dur=mood==='love'?1800:2200;const wait=()=>{YV.moodT=0;if(YV.sleep||!$('#nBird'))return;if(YV.busy||YV.drag){YV.moodT=setTimeout(wait,400);return}nestBird(undefined,'',650)};YV.moodT=setTimeout(wait,dur)}}
function nestSay(t){const e=$('#nSay');if(!e)return;e.textContent=t;e.classList.remove('spop');void e.offsetWidth;e.classList.add('spop')}
function nestBars(){const p=S.pet,f=$('#nFood'),j=$('#nJoy');if(f)f.style.width=p.food+'%';if(j)j.style.width=p.joy+'%';
  const l=$('#nLv');if(l)l.textContent=friendLv();const g=$('#nGem');if(g)g.textContent=S.gems;
  const c=$('#nBasketN');if(c){const n=Object.values(p.inv).reduce((a,b)=>a+(b||0),0);c.textContent=n;c.hidden=!n}}
const OBJ_SVG={
  basket:`<svg viewBox="0 0 120 90"><ellipse cx="60" cy="82" rx="52" ry="7" fill="rgba(0,0,0,.18)"/><circle cx="40" cy="34" r="14" fill="#B7372A"/><circle cx="62" cy="28" r="15" fill="#B7372A"/><path d="M56 14 L58 8 L62 12 L66 8 L68 14 Z" fill="#8E2B22"/><circle cx="82" cy="36" r="12" fill="#E8B53A"/><path d="M42 21 q4 -8 10 -6" stroke="#4B5A3A" stroke-width="3" fill="none"/><path d="M10 40 H110 L98 80 H22 Z" fill="#A8743F"/><path d="M14 52 H106 M18 64 H102" stroke="#6E4824" stroke-width="3"/><path d="M30 40 L36 80 M50 40 L52 80 M70 40 L68 80 M90 40 L84 80" stroke="#6E4824" stroke-width="2.5"/><path d="M10 40 H110" stroke="#6E4824" stroke-width="5" stroke-linecap="round"/></svg>`,
  wardrobe:`<svg viewBox="0 0 110 170"><ellipse cx="55" cy="164" rx="48" ry="6" fill="rgba(0,0,0,.18)"/><rect x="8" y="10" width="94" height="148" rx="6" fill="#8A5A2B"/><rect x="4" y="4" width="102" height="12" rx="4" fill="#6E4824"/><rect x="15" y="22" width="38" height="128" rx="3" fill="#A8743F"/><rect x="57" y="22" width="38" height="128" rx="3" fill="#A8743F"/><circle cx="49" cy="88" r="3.5" fill="#EBC27A"/><circle cx="61" cy="88" r="3.5" fill="#EBC27A"/><path d="M22 34 h24 M22 40 h24 M64 34 h24 M64 40 h24" stroke="#C9A26B" stroke-width="2"/><path d="M60 -2 L88 -14 L100 -2 Z" fill="#D9822B" stroke="#2F2E24" stroke-width="2"/></svg>`,
  radio:`<svg viewBox="0 0 110 100"><ellipse cx="55" cy="94" rx="46" ry="6" fill="rgba(0,0,0,.18)"/><path d="M30 26 L70 4" stroke="#2F2E24" stroke-width="3" stroke-linecap="round"/><circle cx="70" cy="4" r="3.5" fill="#2F2E24"/><rect x="8" y="24" width="94" height="64" rx="12" fill="#A3461F"/><rect x="16" y="32" width="46" height="48" rx="8" fill="#6F3420"/>${[0,1,2,3].map(r=>[0,1,2,3].map(c=>`<circle cx="${23+c*11}" cy="${39+r*11}" r="3" fill="#C4602F"/>`).join('')).join('')}<rect x="68" y="34" width="26" height="14" rx="3" fill="#F1E8D0"/><path d="M74 36 V46" stroke="#D9822B" stroke-width="2"/><circle cx="74" cy="64" r="7" fill="#EBC27A" stroke="#2F2E24" stroke-width="2"/><circle cx="90" cy="64" r="5" fill="#EBC27A" stroke="#2F2E24" stroke-width="2"/></svg>`};
/* Duvar süsleri: mozaik Anka tablosu ve kupa rafı (kazanılan kupalar rafta durur) */
function nestDeco(){
  const T=['#D9822B','#E58A2C','#F2B451','#A3461F','#C2412D','#F7DDA6'];let tiles='';SEED=7;
  for(let y=0;y<6;y++)for(let x=0;x<8;x++){const inBird=((x-3.5)**2/10+(y-2.8)**2/6)<1;tiles+=`<rect x="${4+x*7}" y="${4+y*7}" width="6.2" height="6.2" rx=".8" fill="${inBird?T[(srnd()*5)|0]:['#2F5B6E','#3C6E82','#4B7F91'][(srnd()*3)|0]}"/>`}
  const pic=`<svg viewBox="0 0 64 54" class="ndpic"><rect width="64" height="54" rx="3" fill="#7A4E25"/><rect x="2.5" y="2.5" width="59" height="49" fill="#F4EAD6"/>${tiles}<circle cx="27" cy="20" r="2" fill="#2F2E24"/><circle cx="37" cy="20" r="2" fill="#2F2E24"/><path d="M30 25 L34 25 L32 28 Z" fill="#8E2B22"/></svg>`;
  const n=Math.min(3,Object.keys(S.trophies||{}).length);
  const cup=(x,on)=>on?`<g transform="translate(${x} 6)"><path d="M2 0 H18 V6 C18 13 14 16 10 16 C6 16 2 13 2 6 Z" fill="#E8C35A"/><path d="M2 3 C-3 3 -3 10 3 10 M18 3 C23 3 23 10 17 10" stroke="#E8C35A" stroke-width="2" fill="none"/><rect x="7" y="16" width="6" height="4" fill="#C9A23E"/><rect x="4" y="20" width="12" height="3" rx="1" fill="#A3461F"/><path d="M6 3 V8" stroke="#FFF3C4" stroke-width="2" stroke-linecap="round"/></g>`:`<g transform="translate(${x} 4)" opacity=".9"><rect x="2" y="2" width="5" height="21" rx="1" fill="#4B5A3A"/><rect x="8" y="5" width="5" height="18" rx="1" fill="#A3461F"/><rect x="14" y="0" width="5" height="23" rx="1" transform="rotate(8 16 12)" fill="#D9822B"/></g>`;
  const shelf=`<svg viewBox="0 0 96 34" class="ndshelf"><path d="M2 27 H94" stroke="#7A4E25" stroke-width="5" stroke-linecap="round"/><path d="M14 29 L18 34 M82 29 L78 34" stroke="#5C3A1E" stroke-width="3"/>${cup(8,n>0)}${cup(38,n>1)}${cup(68,n>2)}</svg>`;
  return `<div class="ndeco" aria-hidden="true">${pic}${shelf}</div>`}
function renderNest(){
  stopMusic();if(typeof gameClose==='function')gameClose();clearNestTimers();
  petTick();const p=S.pet,night=(()=>{const h=new Date().getHours();return h>=21||h<6})();YV.tray=null;YV.music=false;
  $('#pgNest').innerHTML=`<div class="nest ${night?'night':''} ${YV.sleep?'sleeping':''}"><div class="nscene" id="nScene">
    <div class="nwall" aria-hidden="true"></div><div class="nwains" aria-hidden="true"></div><div class="nfloor" aria-hidden="true"></div>
    <div class="nbeam" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <div class="nrug" aria-hidden="true"></div>
    ${nestDeco()}
    <button type="button" class="nobj nwin" data-nobj="window" aria-label="${YV.sleep?'Uyandır':'Uyut'}: perdeyi aç ya da kapat"><svg viewBox="0 0 120 120"><defs><clipPath id="nwc"><circle cx="60" cy="60" r="54"/></clipPath></defs><g clip-path="url(#nwc)"><rect width="120" height="120" fill="${night?'#1E2436':'#F2D9A6'}"/>${night?'<circle cx="84" cy="34" r="12" fill="#F1E8D0"/><circle cx="30" cy="26" r="1.5" fill="#F1E8D0"/><circle cx="52" cy="18" r="1.2" fill="#F1E8D0"/>':'<circle cx="84" cy="36" r="14" fill="#F2B451"/>'}<path d="M0 86 L20 66 L38 78 L60 54 L82 74 L100 62 L120 76 V120 H0 Z" fill="${night?'#2F3A28':'#7C8F5A'}"/><path d="M0 96 Q30 84 60 94 T120 92 V120 H0 Z" fill="${night?'#232B1D':'#4B5A3A'}"/><rect class="ncurt" x="0" y="0" width="120" height="120" fill="#6F3420"/></g><circle cx="60" cy="60" r="54" fill="none" stroke="#6E4824" stroke-width="8"/><path d="M60 6 V114 M6 60 H114" stroke="#6E4824" stroke-width="5"/></svg><span class="nlab">${YV.sleep?'Uyandır':'Uyut'}</span></button>
    <div class="nhud">
      <button type="button" class="nround" id="nBack" aria-label="Geri">${ic('rotL',22)}</button>
      <div class="nmeters"><button type="button" class="nmeter" data-nmeter="food" aria-label="Tokluk çubuğu. Dokun, ne olduğunu söyleyeyim."><span class="nmi">${foodIcon('elma',22)}</span><div class="nmb"><i id="nFood" style="width:${p.food}%"></i></div></button>
        <button type="button" class="nmeter joy" data-nmeter="joy" aria-label="Mutluluk çubuğu. Dokun, ne olduğunu söyleyeyim."><span class="nmi">${smileIcon(22)}</span><div class="nmb"><i id="nJoy" style="width:${p.joy}%"></i></div></button></div>
      <div class="nchips"><span class="nchip" title="Dostluk seviyesi">${ic('star',16)}<b id="nLv">${friendLv()}</b></span><span class="nchip gem" title="Mozaik taşı">${fi('gem',16)}<b id="nGem">${S.gems}</b></span></div>
    </div>
    <p class="nsay" id="nSay" aria-live="polite">${esc(petLine())}</p>
    <button type="button" class="nobj nwd" data-nobj="wear" aria-label="Dolap: Anka'yı giydir">${OBJ_SVG.wardrobe}<span class="nlab">Dolap</span></button>
    <button type="button" class="nobj nrad" data-nobj="music" aria-pressed="false" aria-label="Radyo: müzik aç, Anka dans etsin">${OBJ_SVG.radio}<span class="nlab">Müzik</span><span class="nplay" aria-hidden="true"><i class="nled"></i>Çalıyor</span><span class="nnotes" aria-hidden="true"><b>♪</b><b>♫</b><b>♪</b></span></button>
    <div class="nbird" id="nBird" role="button" tabindex="0" aria-label="Anka. Okşamak için dokun ya da parmağını üzerinde gezdir.">${anka(petMood(),260,undefined,'act-enter')}</div>
    ${NEST_SVG}
    <button type="button" class="nobj nbas" data-nobj="food" aria-label="Sepet: Anka'yı besle">${OBJ_SVG.basket}<span class="ncnt" id="nBasketN"></span><span class="nlab">Sepet</span></button>
    <div class="ntray" id="nTray" hidden></div>
    <div class="nfx" id="nFx" aria-hidden="true"></div>
  </div></div>`;
  nestBars();
  $('#nBack').onclick=()=>{if(history.length>1)history.back();else location.hash='#ogren'};
  const bird=$('#nBird');let last=null,acc=0;
  bird.addEventListener('pointermove',e=>{if(YV.busy||YV.sleep||YV.drag)return;if(e.pointerType==='mouse'&&!e.buttons)return;const q=[e.clientX,e.clientY];if(last)acc+=Math.hypot(q[0]-last[0],q[1]-last[1]);last=q;if(acc>34){acc=0;stroke(e.clientX,e.clientY)}});
  bird.addEventListener('pointerleave',()=>{last=null});
  bird.addEventListener('click',e=>{if(YV.busy)return;if(YV.sleep){YV.justWoke=Date.now();wake();return}closeTray();heartsAt(e.clientX,e.clientY,4);addJoy(3,false);if(Math.random()<.45)nestSay(pickL(['Hihi!','Teşekkürler!','Bir daha!','Mutluluktan uçacağım!']))});
  bird.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();const r=bird.getBoundingClientRect();heartsAt(r.left+r.width/2,r.top+r.height/2,4);addJoy(3,false)}});
}
function heartsAt(x,y,n,cls){const fx=$('#nFx');if(!fx||reduce)return;const r=fx.getBoundingClientRect();for(let i=0;i<(n||1);i++){const h=document.createElement('span');h.className=cls||'nh';h.innerHTML=cls==='nnote'?pick(['♪','♫','♬']):fi('heart',18+Math.random()*12|0);
  h.style.left=(x-r.left+(Math.random()-.5)*40)+'px';h.style.top=(y-r.top+(Math.random()-.5)*20)+'px';h.style.setProperty('--dx',((Math.random()-.5)*70)+'px');h.style.animationDelay=(i*.08)+'s';fx.appendChild(h);setTimeout(()=>h.remove(),1150)}}
function stroke(x,y){heartsAt(x,y,1);YV.pet++;if(YV.pet%4===0){addJoy(2,false);if(YV.pet%12===0){nestBird('love','act-wiggle');sfx.chirp();nestSay(pickL(['Hihi, gıdıklanıyorum!','Çok güzel okşuyorsun!','Tüylerim parlıyor!']))}}}
function addJoy(n){const p=S.pet;p.joy=Math.min(100,p.joy+n);p.pets=(p.pets||0)+1;p.t=p.t||Date.now();save();nestBars()}
function setSleep(on){clearNestTimers();YV.sleep=on;const n=$('#pgNest .nest');if(n)n.classList.toggle('sleeping',on);const w=$('#pgNest .nwin .nlab');if(w)w.textContent=on?'Uyandır':'Uyut';
  if(on){stopMusic();closeTray();nestBird('sleep');nestSay('İyi geceler… Zzz…')}else{nestBird(petMood(),'act-jump');nestSay('Günaydın! Ne güzel uyudum.');sfx.chirp()}}
function wake(){setSleep(false)}
/* Radyo: Web Audio ile çalan küçük, özgün şarkılar. Her basışta sıradaki şarkı çalar. */
const SONGS=[
  {name:'Antioch Rising Marşı',bpm:112,lead:'sawtooth',
   mel:'G4 . C5 . E5 . G5 . A5 - G5 E5 F5 - D5 . E5 . G5 . C6 - B5 A5 G5 - - - . . . . C6 - C6 . B5 - A5 . G5 - E5 . G5 - - . A5 - A5 . G5 - F5 . E5 - D5 . C5 - - .',
   bass:'C3 G2 C3 G2 F2 C3 G2 D3 C3 G2 A2 E3 G2 D3 G2 B2 C3 G2 C3 E3 C3 G2 C3 G2 F2 C3 F2 C3 G2 D3 C3 C3',
   drum:'K.H.S.H.K.H.S.H.K.H.S.H.K.S.SSSS',vox:{24:'ar',30:'hey',56:'ar',62:'hey'},harm:true},
  {name:'Kıvılcım Dansı',bpm:122,lead:'triangle',
   mel:'C5 E5 G5 E5 A5 - G5 . F5 A5 G5 E5 D5 - C5 . E5 G5 C6 B5 A5 - G5 . F5 E5 D5 E5 C5 - - .',
   bass:'C3 G3 C3 G3 F3 C4 G3 D3 A2 E3 A2 E3 G2 D3 C3 G2',drum:'K.H.S.H.K.H.S.HK'},
  {name:'Antakya Ezgisi',bpm:100,lead:'sawtooth',
   mel:'D5 Eb5 F#5 G5 A5 - G5 F#5 G5 A5 Bb5 A5 G5 F#5 Eb5 D5 F#5 G5 A5 - D6 C6 Bb5 A5 G5 F#5 Eb5 F#5 D5 - - .',
   bass:'D3 A2 D3 A2 G2 D3 G2 D3 D3 A2 C3 Bb2 G2 A2 D3 D3',drum:'D.TT.TD.D.T.T...'},
  {name:'Robot Bip Bop',bpm:128,lead:'square',
   mel:'A4 . C5 E5 A5 . G5 E5 F5 . E5 D5 E5 - . . A4 . C5 E5 A5 . B5 C6 B5 A5 G5 E5 A5 - - .',
   bass:'A2 A2 E3 A2 F2 F2 C3 F2 A2 A2 E3 A2 G2 G2 E2 A2',drum:'K.HSK.HSKKHSK.HS'}];
const NOTE={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
/* Do majörde bir üçlü aşağısı (marşın ikinci sesi) */
function third(n){const L='CDEFGAB',i=L.indexOf(n[0]),o=+n.slice(-1);return L[(i+5)%7]+(i<2?o-1:o)}
function nfreq(n){const m=/^([A-G])([#b]?)(\d)$/.exec(n);if(!m)return 0;const k=NOTE[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(+m[3]+1);return 440*Math.pow(2,(k-69)/12)}
const MZ={songI:-1,t:null,out:null,next:0,step:0,song:null,noise:null,vox:{}};
/* Marştaki 'Antioch Rising!' ve 'Hey!' sesleri (robot korosu) */
function mzLoadVox(){if(!AC||MZ.voxL)return;MZ.voxL=1;[['ar','audio/antioch-rising.mp3'],['hey','audio/hey.mp3']].forEach(([k,u])=>fetch(u).then(r=>r.arrayBuffer()).then(a=>AC.decodeAudioData(a)).then(b=>{MZ.vox[k]=b}).catch(()=>{MZ.voxL=0}))}
function mzVoice(f,t,d,type,vol){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.setValueAtTime(vol*.8,t+Math.max(.03,d-.06));g.gain.linearRampToValueAtTime(0,t+d);
  o.connect(g);g.connect(MZ.out);o.start(t);o.stop(t+d+.02)}
function mzNoise(){if(MZ.noise)return MZ.noise;const b=AC.createBuffer(1,AC.sampleRate*.3,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return MZ.noise=b}
function mzDrum(k,t){
  if(k==='K'||k==='D'){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(k==='D'?150:120,t);o.frequency.exponentialRampToValueAtTime(45,t+.14);g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g);g.connect(MZ.out);o.start(t);o.stop(t+.22);return}
  const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=mzNoise();
  f.type=k==='H'?'highpass':'bandpass';f.frequency.value=k==='H'?7000:k==='T'?2600:1800;
  const v=k==='H'?.12:k==='T'?.22:.28,d=k==='H'?.05:k==='T'?.08:.13;
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(MZ.out);s.start(t);s.stop(t+d+.02)}
function mzTick(){const s=MZ.song,mel=s.mel.split(' '),bass=s.bass.split(' '),e=60/s.bpm/2;
  while(MZ.next<AC.currentTime+.2){const i=MZ.step%mel.length,t=MZ.next;
    const n=mel[i];if(n!=='.'&&n!=='-'){let len=1;while(mel[(i+len)%mel.length]==='-'&&len<8)len++;mzVoice(nfreq(n),t,e*len*.95,s.lead,s.lead==='triangle'?.22:.09);if(s.harm)mzVoice(nfreq(third(n)),t,e*len*.95,'triangle',.11)}
    if(i%2===0){const b=bass[(i/2)%bass.length];mzVoice(nfreq(b),t,e*1.8,'triangle',.26)}
    const dk=s.drum[i%s.drum.length];if(dk&&dk!=='.')mzDrum(dk,t);
    if(s.vox&&s.vox[i]){const b=MZ.vox[s.vox[i]];if(b){const src=AC.createBufferSource(),g=AC.createGain();src.buffer=b;g.gain.value=1.5;src.connect(g);g.connect(MZ.out);src.start(t)}}
    MZ.step++;MZ.next+=e}}
function startTune(){if(S.music===false)return false;
  try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume().catch(()=>{});
    mzLoadVox();stopTune(true);MZ.songI=(MZ.songI+1)%SONGS.length;MZ.song=SONGS[MZ.songI];
    MZ.out=AC.createGain();MZ.out.gain.value=0;MZ.out.gain.linearRampToValueAtTime(.55,AC.currentTime+.3);MZ.out.connect(AC.destination);
    MZ.step=0;MZ.next=AC.currentTime+.08;mzTick();MZ.t=setInterval(mzTick,40);return MZ.song.name}catch(e){return false}}
function stopTune(now){clearInterval(MZ.t);MZ.t=null;const o=MZ.out;MZ.out=null;if(o&&AC){try{o.gain.cancelScheduledValues(AC.currentTime);o.gain.setValueAtTime(o.gain.value,AC.currentTime);o.gain.linearRampToValueAtTime(0,AC.currentTime+(now?.05:.4));setTimeout(()=>o.disconnect(),now?120:500)}catch(e){}}}
let musicT=null;
function stopMusic(){YV.music=false;clearInterval(musicT);stopTune();const r=$('#pgNest .nrad');if(r){r.classList.remove('playing');r.setAttribute('aria-pressed','false');r.setAttribute('aria-label','Radyo: müzik aç, Anka dans etsin')}}
function toggleMusic(){if(YV.sleep){nestSay('Şşş… Anka uyuyor.');return}if(YV.music){stopMusic();nestBird(petMood(),'act-nod');nestSay('Ne güzel danstı!');return}
  if(S.music===false){nestSay('Müzik kapalı. Profil’den açabilirsin.');return}
  YV.music=true;{const r=$('#pgNest .nrad');r.classList.add('playing');r.setAttribute('aria-pressed','true');r.setAttribute('aria-label','Radyo çalıyor. Durdurmak için dokun.')}closeTray();nestBird('cheer','act-dance');addJoy(5);
  const name=startTune();nestSay(name?'♪ '+name+' çalıyor. Hadi dans edelim!':'Müzik çalamadı. Ben yine de dans ediyorum!');
  const notes=()=>{const r=$('#pgNest .nrad');if(!r||!YV.music){stopMusic();return}const b=r.getBoundingClientRect();heartsAt(b.left+b.width/2,b.top+10,2,'nnote');const s=$('#nBird svg.anka');if(s&&!YV.busy)ankaAct(s,pick(['dance','wiggle','jump','spin']))}
  notes();musicT=setInterval(notes,1300)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&YV.music)stopMusic()});
function feed(id,from){const it=SHOP.find(i=>i.id===id),p=S.pet;if(YV.busy||!it)return;if(YV.sleep){nestSay('Anka uyuyor. Önce onu uyandır.');return}
  if(!(p.inv[id]>0)){nestSay('Bundan hiç kalmadı.');return}
  if(p.food>=96){nestSay('Doydum, teşekkürler! Biraz sonra yerim.');nestBird('happy','act-nod');return}
  YV.busy=true;p.inv[id]--;p.food=Math.min(100,p.food+it.food.t);p.joy=Math.min(100,p.joy+it.food.j);p.fed=(p.fed||0)+1;p.t=p.t||Date.now();save();trayRender();
  const fx=$('#nFx'),bird=$('#nBird');if(fx&&bird&&!reduce){const r=fx.getBoundingClientRect(),b=bird.getBoundingClientRect(),f=document.createElement('span');f.className='nfood';f.innerHTML=foodIcon(id,56);
    const tx=b.left-r.left+b.width/2-28,ty=b.top-r.top+b.height*.42;f.style.left=tx+'px';f.style.top=ty+'px';
    if(from){f.style.setProperty('--fx',(from[0]-r.left-28-tx)+'px');f.style.setProperty('--fy',(from[1]-r.top-28-ty)+'px');f.classList.add('from')}
    fx.appendChild(f);YV.feedTs.push(setTimeout(()=>f.remove(),900))}
  YV.feedTs.push(setTimeout(()=>{nestBird('eat');sfx.tick();YV.feedTs.push(setTimeout(()=>sfx.tick(),220),setTimeout(()=>sfx.tick(),440));
    nestSay({misir:'Tık tık tık, ne lezzetli!',elma:'Çıtır çıtır! Bayıldım.',nar:'Antakya simidi! Mmm, çıtır çıtır!',kunefe:'Künefe! Bayram gibi oldu!'}[id]||'Mmm!')},reduce?0:600));
  YV.feedTs.push(setTimeout(()=>{YV.busy=false;YV.feedTs=[];nestBars();
    nestBird(p.food>=75&&p.joy>=75?'love':'cheer','act-jump');sfx.ok();
    const b=$('#nBird');if(b){const r=b.getBoundingClientRect();heartsAt(r.left+r.width/2,r.top+r.height*.3,3)}},reduce?300:1500))}
function buyItem(id,inNest){const it=SHOP.find(i=>i.id===id);if(!it||S.gems<it.price){if(inNest){nestSay('Bunun için '+(it?it.price:'')+' mozaik taşı lazım. Ders yaparak mozaik taşı kazanabilirsin!');nestBird('sad');sfx.bad();return false}toast(fi('gem',20)+' Yeterli mozaik taşın yok. Ders yaparak mozaik taşı kazanabilirsin.');sfx.bad();return false}
  S.gems-=it.price;if(it.food)S.pet.inv[id]=(S.pet.inv[id]||0)+1;else if(it.cos){S.owned[id]=1;S.wear[it.slot]=id}save();sfx.coin();renderStats();nestBars();return true}
function openTray(k){if(YV.sleep){nestSay('Anka uyuyor. Önce pencereye dokunup uyandır.');return}if(YV.tray===k){closeTray();return}closeTray();YV.tray=k;sfx.tap();trayRender();
  nestSay(k==='food'?'Bir yiyeceği bana sürükle ya da dokun!':'Hangisini giyeyim?')}
function closeTray(){const restore=YV.tray==='wear'&&YV.sel;YV.tray=null;YV.sel=null;clearTimeout(YV.prevT);YV.prevT=0;const t=$('#nTray');if(t){t.hidden=true;t.innerHTML=''}$$('#pgNest .nobj').forEach(o=>o.classList.remove('on'));nestTrayLayout();if(restore&&!YV.sleep&&!YV.busy)nestBird(petMood())}
function nestTrayLayout(){const sc=$('#nScene'),t=$('#nTray');if(!sc||!t)return;const open=!t.hidden;sc.classList.toggle('tray-open',open);sc.style.setProperty('--tray-height',(open?t.offsetHeight:0)+'px')}
addEventListener('resize',nestTrayLayout);
const needTxt=pr=>S.gems>=pr?'':`<em class="nneed">${pr} mozaik taşı gerekli</em>`;
const priceTag=pr=>`<span class="nprice ${S.gems>=pr?'':'no'}">${fi('gem',12)} ${pr}</span>`;
const trayRow=h=>`<div class="ntwrap"><div class="ntrow">${h}</div><span class="nthint" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></span></div>`;
function trayRender(){const t=$('#nTray');if(!t||!YV.tray)return;const p=S.pet;t.hidden=false;
  $$('#pgNest .nobj').forEach(o=>o.classList.toggle('on',o.dataset.nobj===YV.tray));
  const keep=t.querySelector('.ntrow'),sl=keep?keep.scrollLeft:0;
  if(YV.tray==='food'){t.innerHTML=`<div class="nth"><b>Sepet</b><span>Sürükle ya da dokun</span><button type="button" class="nx" data-nclose aria-label="Kapat">${ic('x',18)}</button></div>`+trayRow(FOODS().map(f=>{const n=p.inv[f.id]||0;
      return `<button type="button" class="nti ${n?'':'empty'}" ${n?`data-food="${f.id}"`:`data-nfoodpre="${f.id}"`} aria-label="${f.name}${n?', '+n+' tane var':', önizle, '+f.price+' mozaik taşı'}">${foodIcon(f.id,54)}${n?`<span class="ncnt">×${n}</span>`:priceTag(f.price)}<small>${f.name}</small>${n?'':'<em class="nneed ok">Önizle</em>'}</button>`}).join(''))}
  else{t.innerHTML=`<div class="nth"><b>Dolap</b><span class="nslots">${Object.entries(SLOTS).map(([k,n])=>`<button type="button" data-nslot="${k}" aria-pressed="${YV.slot===k}">${n}</button>`).join('')}</span><button type="button" class="nx" data-nclose aria-label="Kapat">${ic('x',18)}</button></div>`+trayRow(WEARS().filter(w=>w.slot===YV.slot).map(w=>{const own=S.owned[w.id],on=S.wear[w.slot]===w.id,sel=!own&&YV.sel===w.id,can=S.gems>=w.price;
      return `<button type="button" class="nti wr ${own?'':'empty'} ${on?'on':''} ${sel?'sel':''}" ${own?`data-wear="${w.id}"`:`data-npre="${w.id}"`} aria-pressed="${on}" aria-label="${w.name}${own?(on?', takılı':', giy'):(sel?(can?', satın al '+w.price+' mozaik taşı':', '+w.price+' mozaik taşı gerekli'):', önizle')}">${anka('happy',58,w.id)}${own?(on?`<span class="ncnt">${ic('check',12)}</span>`:''):priceTag(w.price)}<small>${w.name}</small>${own?'':sel?'<em class="nbuy">Seçildi</em>':'<em class="nneed ok">Önizle</em>'}</button>`}).join(''))}
  const chosen=YV.sel&&SHOP.find(i=>i.id===YV.sel);
  if(chosen&&(YV.tray==='food'?chosen.food:chosen.cos))t.insertAdjacentHTML('beforeend',`<div class="nconfirm"><span><b>${esc(chosen.name)}</b>${chosen.food?` · +${chosen.food.t} tokluk`:''}</span><button type="button" class="b3" data-nconfirm="${chosen.id}" ${S.gems<chosen.price?'disabled':''}>${fi('gem',13)} ${chosen.price} · Satın al</button></div>`);
  const r=t.querySelector('.ntrow');if(r){r.scrollLeft=sl;nthintUpd(r)}nestTrayLayout()}
function nthintUpd(r){const w=r&&r.parentElement;if(!w)return;w.classList.toggle('more',r.scrollWidth-r.clientWidth-r.scrollLeft>6)}
document.addEventListener('scroll',e=>{if(e.target&&e.target.classList&&e.target.classList.contains('ntrow'))nthintUpd(e.target)},true);
/* Dolap önizleme: açık seçim boyunca kıyafeti göster; satın alma ayrı onay düğmesidir. */
function previewWear(id){const it=SHOP.find(i=>i.id===id);if(!it)return;const b=$('#nBird');if(!b)return;
  clearTimeout(YV.moodT);YV.moodT=0;
  const acc=['neck','face','head'].map(k=>k===it.slot?id:S.wear[k]).filter(Boolean);
  ankaSwap(b,anka('wow',260,acc,'act-nod'));clearTimeout(YV.prevT);YV.prevT=0}
/* yiyecek sürükleme */
document.addEventListener('pointerdown',e=>{const f=e.target.closest('#pgNest [data-food]');if(!f||YV.busy)return;YV.drag={id:f.dataset.food,x0:e.clientX,y0:e.clientY,moved:false,el:null}});
document.addEventListener('pointermove',e=>{const d=YV.drag;if(!d)return;const dx=e.clientX-d.x0,dy=e.clientY-d.y0;if(!d.moved&&Math.hypot(dx,dy)>8){if(Math.abs(dx)>Math.abs(dy)){YV.drag=null;return}d.moved=true;d.el=document.createElement('div');d.el.className='ndrag';d.el.innerHTML=foodIcon(d.id,64);document.body.appendChild(d.el);const b=$('#nBird');if(b)b.classList.add('want')}
  if(d.el){d.el.style.left=e.clientX+'px';d.el.style.top=e.clientY+'px';const b=$('#nBird');if(b){const r=b.getBoundingClientRect();b.classList.toggle('over',e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom)}}});
document.addEventListener('pointerup',e=>{const d=YV.drag;if(!d)return;YV.drag=null;const b=$('#nBird');if(b)b.classList.remove('want','over');if(d.el)d.el.remove();
  if(!d.moved){feed(d.id);return}const r=b&&b.getBoundingClientRect();if(r&&e.clientX>r.left-20&&e.clientX<r.right+20&&e.clientY>r.top-20&&e.clientY<r.bottom+20)feed(d.id,[e.clientX,e.clientY]);else nestSay('Ağzıma kadar getir!')});
document.addEventListener('pointercancel',()=>{const d=YV.drag;if(d&&d.el)d.el.remove();YV.drag=null;const b=$('#nBird');if(b)b.classList.remove('want','over')});
document.addEventListener('click',e=>{
  if(!e.target.closest('#pgNest'))return;
  const o=e.target.closest('[data-nobj]');if(o){const k=o.dataset.nobj;if(k==='window'){sfx.tap();setSleep(!YV.sleep);return}if(k==='music'){toggleMusic();return}openTray(k);return}
  if(e.target.closest('[data-nclose]')){closeTray();return}
  const sl=e.target.closest('[data-nslot]');if(sl){if(YV.sel)nestBird(petMood());YV.slot=sl.dataset.nslot;YV.sel=null;sfx.tap();trayRender();return}
  const m=e.target.closest('[data-nmeter]');if(m){sfx.tap();nestSay(m.dataset.nmeter==='food'?'Tok: karnımın ne kadar dolu olduğunu gösterir. Sepetten yiyecek verirsen dolar.':'Mutlu: ne kadar neşeli olduğumu gösterir. Beni okşa, oyun oyna ya da müzik aç, dolsun!');return}
  const pv=e.target.closest('[data-npre]');
  if(pv){const it=SHOP.find(i=>i.id===pv.dataset.npre);if(!it)return;YV.sel=it.id;sfx.tap();previewWear(it.id);nestSay(it.name+' böyle görünüyor!');trayRender();return}
  const fp=e.target.closest('[data-nfoodpre]');
  if(fp){const it=SHOP.find(i=>i.id===fp.dataset.nfoodpre);if(!it)return;YV.sel=it.id;sfx.tap();nestSay(it.name+' sepete eklenebilir.');trayRender();return}
  const b=e.target.closest('[data-nconfirm]');
  if(b){const it=SHOP.find(i=>i.id===b.dataset.nconfirm);if(!it||YV.sel!==it.id||b.disabled)return;if(buyItem(it.id,true)){YV.sel=null;if(it.cos){nestBird('wow','act-nod');nestSay('Yeni bir şey mi? Hemen giyiyorum!')}else nestSay(it.name+' sepete eklendi!');trayRender()}return}
  const w=e.target.closest('[data-wear]');if(w){const it=SHOP.find(i=>i.id===w.dataset.wear);YV.sel=null;S.wear[it.slot]=S.wear[it.slot]===it.id?null:it.id;save();sfx.tap();
    nestBird(S.wear[it.slot]?'wow':'happy','act-spin');nestSay(S.wear[it.slot]?pickL(['Nasıl görünüyorum?','Bu bana çok yakıştı!','Şimdi çok havalıyım!']):'Tamam, onu çıkardım.');trayRender();return}
  const fd=e.target.closest('[data-food]');if(fd&&e.detail===0){feed(fd.dataset.food);return}
  if(YV.tray&&!e.target.closest('#nTray'))closeTray();
});
addEventListener('hashchange',()=>{if(location.hash!=='#yuva'){stopMusic();clearNestTimers();YV.drag=null;const b=$('#nBird');if(b)b.classList.remove('want','over')}});
/* Yuvanın dışında Anka'ya dokununca yuva açılır (ders, pencere, oyun ve mağaza hariç) */
function openNestFrom(el){if(!el||el.closest('#lesson,#modal,[data-page="yuva"],#pgShop,.gtip,.gov,.fpick,.item'))return;setTimeout(()=>{if(location.hash!=='#yuva')location.hash='#yuva'},420)}
