/* #BilimKıvılcımı · Kodlama yolu: ders yolu, alıştırmalar, atölye, çizim, mağaza, profil, tanışma */
'use strict';

const UDECO=['split','loop','traffic','box','snake','robot','tools','bulb'];
let BUDDY_LINE=pickL(ANKA.path);
function ankaMsg(){
  const t=dkey();if(S.msgHide===t||!S.onb)return '';
  let mood='happy',txt,cta=null;
  const cur=curLesson();
  if(!S.lessons){mood='wave';txt=`Merhaba${S.name?' <b>'+esc(S.name)+'</b>':''}! İlk dersin hazır. Bitirince Anka yumurtadan çıkacak!`;cta=cur?['Başla','lesson']:null}
  else if(S.hearts<=0){mood='sad';txt='Kalplerin bitti. Atölyede <b>alıştırma</b> yaparak kalp kazanabilirsin.';cta=['Atölye','#atolye']}
  else if(typeof streakLostToday==='function'&&streakLostToday()){mood='sad';txt=`<b>${S.lost.n} günlük</b> serin söndü, Anka çok üzgün. Bir ders yap, yeni seri başlasın!`;cta=cur?['Derse başla','lesson']:['Atölye','#atolye']}
  else if(S.lastDay!==t&&S.streak>0){mood='sad';txt=`Serin <b>${S.streak} gün</b>! Bugün bir ders yapmazsan söner.`;cta=cur?['Derse başla','lesson']:['Atölye','#atolye']}
  else if(S.day.xp<S.goal){mood='happy';/* Günün ilk ziyaretinde saate göre selam */const hr=new Date().getHours(),hi=S.day.xp?'':hr>=5&&hr<12?'Günaydın! ':hr>=18&&hr<22?'İyi akşamlar! ':'';txt=`${hi}Bugünkü hedefine <b>${S.goal-S.day.xp} DP</b> kaldı. Hadi devam!`;cta=cur?['Devam et','lesson']:['Atölye','#atolye']}
  else if(!S.dailyDone[t]){mood='think';txt='Günün bulmacasını çözdün mü? <b>15 mozaik taşı</b> seni bekliyor.';cta=['Bulmaca','daily']}
  else{mood='cheer';txt='Bugünkü hedefini tamamladın! Laboratuvarda deney yapmaya ne dersin?';cta=['Laboratuvar','#lab']}
  return `<div class="card amsg">${anka(mood,84,undefined,'act-enter')}<div class="bub">${txt}</div>${cta?(cta[1][0]==='#'?`<a class="b3 sm" href="${cta[1]}">${cta[0]}</a>`:`<button class="b3 sm" type="button" data-amsg="${cta[1]}">${cta[0]}</button>`):''}<button class="x" type="button" data-amsg="hide" aria-label="Mesajı kapat">${ic('x',18)}</button></div>`;
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-amsg]');if(!b)return;const a=b.dataset.amsg;
  if(a==='hide'){S.msgHide=dkey();save();renderPath();return}
  if(a==='lesson'){const c=curLesson();if(c)startMode('lesson',{lesson:c})}
  if(a==='daily')startMode('daily')});

/* ================= DERS YOLU ================= */
/* Sandık kimliği ünite kimliği + 'c'. Bir dersin kimliğiyle çakışırsa (ör. ünite tm1, ders tm1c) farklı bir kimlik kullan. */
const chestId=u=>u.lessons.some(l=>l.id===u.id+'c'||l.id===u.id+'t')?u.id+'-sandik':u.id+'c';
function allNodes(){const out=[];U.forEach((u,ui)=>{u.lessons.forEach((l,li)=>{out.push({k:'lesson',ui,li,id:l.id,l});if(li===1)out.push({k:'chest',ui,id:chestId(u),after:l.id,cikan:u.cikan})});out.push({k:'trophy',ui,id:u.id+'t'})});return out}
const curField=()=>FIELDS.some(f=>f.id===S.field)?S.field:'yazilim';
/* Sıradaki ders. İlk Adım dersleri (ilk) yeni başlayanlar içindir: alanda daha ileri bir ders bitirmiş çocuk geri çekilmez, isterse açıp oynar */
const curLesson=(fid=curField())=>{const a=ALL_LESSONS.filter(l=>l.field===fid),ileri=a.some(l=>!l.ilk&&S.done[l.id]);
  return a.find(l=>!S.done[l.id]&&!(ileri&&l.ilk))||a.find(l=>!S.done[l.id])};
const unitDone=ui=>U[ui].lessons.every(l=>S.done[l.id]);
/* Atlayarak henüz öğrenilmemiş güvenlik dersini tamamlanmış sayma. */
const safetyPending=ui=>U[ui].lessons.some(l=>!S.done[l.id]&&l.ex.some(e=>e.guvenlik));
const skipSafetyPending=ui=>U.some((u,i)=>u.field===U[ui].field&&unitOrd(i)<=unitOrd(ui)&&safetyPending(i));
function nodeState(n,cur=undefined){
  if(n.k==='lesson'){if(S.done[n.id])return'done';const c=cur===undefined?curLesson(U[n.ui].field):cur;return c&&c.id===n.id?'cur':n.l.ilk&&c&&!c.ilk?'acik':'lock'}
  if(n.k==='chest')return S.chests[n.id]?'open':S.done[n.after]||(n.cikan||[]).some(id=>S.done[id])?'ready':'lock';
  return S.trophies[n.ui]?'done':unitDone(n.ui)?'ready':'lock';
}
const OFF=[0,54,80,54,0,-54,-80,-54];
/* Alan seçici: üst çubukta küçük düğme (Duolingo'daki dil bayrağı gibi) */
function fieldBtn(){const f=fieldOf(curField());
  return `<button class="fbtn" type="button" data-fmenu aria-haspopup="true" aria-label="Alan: ${f.title}. Değiştirmek için dokun" title="Alan değiştir"><span class="fbi">${ic(f.icon,18)}</span><span class="fbt">${f.title}</span><svg class="fcar" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="square"/></svg></button>`}
function fieldCards(cls){const cf=curField();return FIELDS.map(f=>{const ls=ALL_LESSONS.filter(l=>l.field===f.id),d=ls.filter(l=>S.done[l.id]).length;
  return `<button type="button" class="${cls}" data-field="${f.id}" aria-pressed="${f.id===cf}"><span class="fci">${ic(f.icon,24)}</span><span class="fct"><b>${f.title}</b><small>${esc(f.desc)}</small><span class="bar"><i style="width:${ls.length?d/ls.length*100:0}%"></i><span>${d} / ${ls.length} ders</span></span></span>${f.id===cf?`<span class="fck">${ic('check',18)}</span>`:''}</button>`}).join('')}
function closeFmenu(){const m=$('.fmenu');if(m)m.remove();$$('[data-fmenu]').forEach(b=>b.setAttribute('aria-expanded','false'))}
function openFmenu(btn){closeFmenu();const r=btn.getBoundingClientRect(),m=document.createElement('div');m.className='fmenu';m.setAttribute('role','dialog');m.setAttribute('aria-label','Alan seç');
  m.innerHTML=`<p class="fmh">Hangi alanı öğrenmek istersin?</p>${fieldCards('fopt')}<p class="fmf">İlerlemen her alanda ayrı saklanır. İstediğin zaman geçebilirsin.</p>`;
  document.body.appendChild(m);const w=m.offsetWidth;m.style.top=(r.bottom+8)+'px';m.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';
  btn.setAttribute('aria-expanded','true');const f=m.querySelector('[aria-pressed="true"]')||m.querySelector('button');if(f)f.focus()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-fmenu]');if(b){e.stopPropagation();if($('.fmenu'))closeFmenu();else{sfx.tap();openFmenu(b)}return}
  if($('.fmenu')&&!e.target.closest('.fmenu'))closeFmenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.fmenu'))closeFmenu()});
addEventListener('resize',closeFmenu);
let PATH_ANIM=true;
function renderPath(){if(typeof petTick==='function')petTick();
  const ns=allNodes(),cf=curField(),F=fieldOf(cf),pathCur=curLesson(cf)||null;let h=ankaMsg()+mobileQuests()+(typeof tekrarKarti==='function'?tekrarKarti():'')+dailyFactCard(true),gi=0;
  fieldUnits(cf).forEach(({u,ui},fi_)=>{
    const un=ns.filter(n=>n.ui===ui),k=fi_+1;
    /* Duolingo gibi: tek yapışkan başlık kartı (#stickyUnit) en üstte; ünitelerin başında yalnızca ince ayırıcı */
    if(fi_===0)h+=`<div id="stickyUnit" class="uhead uhead-pin frame" style="--c:var(--u${ui+1});--cd:var(--u${ui+1}d)" data-u-cur="0">${uHeadIn(F,u,ui,k)}</div>`;
    h+=`<section class="unit" data-u-idx="${ui}" data-u-no="${k}" style="--c:var(--u${ui+1});--cd:var(--u${ui+1}d)">
      ${fi_?`<div class="udiv"><span>${k}. ÜNİTE · ${esc(u.title)}</span></div>`:''}<div class="nodes">`;
    un.forEach((n,i)=>{
      const st=nodeState(n,pathCur),dx=OFF[i%8]*(k%2?1:-1);
      let inner,lbl;
      const gv=n.k==='lesson'&&/^Görev/.test(n.l.title);
      if(n.k==='lesson'){inner=st==='done'?ic('check',30):st==='cur'?(gv?ic('flag',30):n.l.ex.some(e=>e.t==='robot'||e.sahne==='yol')?ic('robot',30):fi('star',30)):st==='acik'?fi('star',26):ic(gv?'flag':'lock',24);lbl=n.l.title}
      else if(n.k==='chest'){inner=ic('chest',54);lbl='Hazine sandığı'}
      else{inner=ic('trophy',54);lbl=k+'. ünite kupası'}
      h+=`<div class="nw" style="--dx:${dx}px;--i:${gi++}" data-node="${n.id}">
        ${st==='cur'?'<span class="tipstart">BAŞLA</span>':''}${n.k==='trophy'&&st==='ready'?'<span class="tipstart">KUPA SINAVI</span>':''}${gv&&st!=='cur'?`<span class="gvtag${dx>0?' l':''}">GÖREV</span>`:''}
        <button class="node k-${n.k} ${st}${gv?' gv':''}" type="button" aria-label="${esc(lbl)}"><span>${inner}</span></button>
        ${st==='cur'&&n.k==='lesson'?`<div class="buddy" style="--side:${dx>=0?-1:1}">${anka(S.pet&&S.pet.food<25?'sad':S.lessons?'happy':'wave',100)}<span class="bb">${esc(S.pet&&S.pet.food<25?'Acıktım! Bana dokun, yuvama gidelim.':BUDDY_LINE)}</span></div>`:i===2&&!un.some(m=>nodeState(m,pathCur)==='cur'&&m.k==='lesson')?`<div class="udeco" style="--side:${dx>=0?-1:1}">${ic(U[ui].icon||UDECO[ui]||'star',96)}</div>`:''}
      </div>`;
    });
    h+='</div>'+band(30,ui+2)+'</section>';
  });
  const nU=fieldUnits(cf).length;
  h+=F.soon.map((t,i)=>`<section class="unit soonunit" data-u-idx="s${i}" data-u-no="${nU+i+1}" data-u-soon="${esc(t)}"><div class="udiv"><span>${nU+i+1}. ÜNİTE · YAKINDA · ${esc(t)}</span></div></section>`).join('');
  h+=`<div class="pathend">${anka('wow',90)}<h3>Yeni üniteler yolda!</h3><p>Diğer alanlara da göz at, atölyede çizim yap, laboratuvarda deney dene.</p><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">${FIELDS.filter(f=>f.id!==cf).map(f=>`<button class="b3 ghost" type="button" data-field="${f.id}">${ic(f.icon,18)} ${f.title}</button>`).join('')}<a class="b3 ghost" href="#lab">Laboratuvar</a></div></div>`;
  $('#path').innerHTML=h;if(PATH_ANIM&&!reduce){const P=$('#path');P.classList.add('path-in');
    /* Giriş animasyonu yalnız görünecek düğümlerde (sıradaki dersin çevresi). Bütün düğümler birden canlanınca
       ucuz telefonda açılış takılıyor, ilerlemiş çocukta görünen düğümler 1 saniye geç beliriyordu. */
    const N=$$('.nw',P),c=Math.max(0,N.findIndex(w=>$('.node.cur',w)));N.slice(Math.max(0,c-6),c+9).forEach((w,i)=>{w.classList.add('gir');w.style.setProperty('--g',i)});
clearTimeout(P._pa);P._pa=setTimeout(()=>P.classList.remove('path-in'),1800)}PATH_ANIM=false;
  requestAnimationFrame(drawTrail);unitSpy(true);
}
/* Yapışkan ünite başlığının içi: etiket, başlık, açıklama, Atla ve Rehber düğmeleri (olaylar data-skip / data-guide ile belgede yakalanır) */
function uHeadIn(F,u,ui,k,soonT){const L0=F.title.toLocaleUpperCase('tr');
  if(soonT!=null)return `<div class="uin"><div><span class="lbl">${L0} · ${k}. ÜNİTE · YAKINDA</span><h2>${esc(soonT)}</h2><p>Bu ünite hazırlanıyor.</p></div><span class="guide" aria-hidden="true">${ic('lock',22)}</span></div>`;
  return `<div class="uin"><div><span class="lbl">${L0} · ${k}. ÜNİTE</span><h2>${u.title}</h2><p>${u.desc}</p></div>
      <div class="ubtns">${!unitDone(ui)&&!S.trophies[ui]?`<button class="guide" type="button" data-skip="${ui}" aria-label="${u.title} ünitesini atla">${ic('bolt',22)}<span>Atla</span></button>`:''}<button class="guide" type="button" data-guide="${ui}" aria-label="${u.title} ünite rehberi">${ic('book',22)}<span>Rehber</span></button></div></div>`}
/* Kaydırma casusu: yapışkan kartın altından geçen üniteyi bulur, kartın rengini ve içeriğini ona çevirir.
   Aktif ders ekrandan çıkınca sağ altta küçük bir dönüş düğmesi gösterir. */
let unitSpyR=0;
function unitSpy(force){if(force){cancelAnimationFrame(unitSpyR);unitSpyR=0;unitSpyRun(true);return}if(unitSpyR)return;unitSpyR=requestAnimationFrame(()=>{unitSpyR=0;unitSpyRun(false)})}
function unitSpyRun(force){const pin=$('#stickyUnit'),back=curBackBtn();
  if(!pin||page!=='ogren'){if(back)back.hidden=true;return}
  const mt=$('.mtop'),mh=mt&&getComputedStyle(mt).display!=='none'?mt.offsetHeight:0;
  const top=mh?mh+6:12;if(pin._top!==top){pin._top=top;pin.style.top=top+'px'}
  const pr=pin.getBoundingClientRect();if(!pr.bottom&&!pr.top&&!pin.offsetHeight){if(back)back.hidden=true;return}
  const line=pr.bottom+4,secs=$$('#path section.unit[data-u-idx]:not(.soonunit)');
  let cur=secs[0];for(const sec of secs){if(sec.getBoundingClientRect().top<=line)cur=sec;else break}
  if(cur){const id=cur.dataset.uIdx;if(force||pin.dataset.uCur!==id){pin.dataset.uCur=id;const F=fieldOf(curField()),k=+cur.dataset.uNo;
    if(id[0]==='s'){pin.classList.add('pin-soon');pin.style.removeProperty('--c');pin.style.removeProperty('--cd');pin.innerHTML=uHeadIn(F,null,-1,k,cur.dataset.uSoon||'')}
    else{const ui=+id;pin.classList.remove('pin-soon');pin.style.setProperty('--c',`var(--u${ui+1})`);pin.style.setProperty('--cd',`var(--u${ui+1}d)`);pin.innerHTML=uHeadIn(F,U[ui],ui,k)}}}
  const c=$('#path .node.cur');if(back){if(!c){back.hidden=true}else{const r=c.getBoundingClientRect(),off=r.bottom<line||r.top>innerHeight-60;back.hidden=!off;back.classList.toggle('dn',r.top>innerHeight-60)}}}
function curBackBtn(){let b=$('#curBack');if(b||!document.body)return b;
  b=document.createElement('button');b.id='curBack';b.type='button';b.className='curback';b.hidden=true;b.setAttribute('aria-label','Sıradaki derse dön');b.innerHTML=ic('arrowU',24);
  b.addEventListener('click',()=>{sfx.tap();const c=$('#path .node.cur');if(c)c.scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'});else scrollCur()});
  document.body.appendChild(b);return b}
addEventListener('scroll',()=>unitSpy(),{passive:true});{const _m=$('#main');if(_m)_m.addEventListener('scroll',()=>unitSpy(),{passive:true})}addEventListener('resize',()=>unitSpy(),{passive:true});addEventListener('hashchange',()=>setTimeout(()=>unitSpy(true),60));
/* Patika: her ünitede düğümleri bağlayan kıvrımlı yol. Geçilen kısım dolu renkli, sıradaki derse giden parça akar, kalanı noktalı.
   Konumlar offsetTop/offsetLeft ile ölçülür (giriş animasyonundaki transform ölçümü bozmaz); --dx yatay kaymayı ekler. */
function drawTrail(){const P=$('#path');if(!P)return;
  /* Önce hepsini sil, sonra hepsini ölç, en sonda hepsini ekle: kutu başına ayrı ayrı sil-ölç-ekle
     tarayıcıyı her kutuda bütün sayfayı yeniden yerleştirmeye zorluyordu (yavaş tabletlerde açılışın ~1/3'ü) */
  const boxes=$$('.nodes',P);boxes.forEach(box=>{const old=$('.trail',box);if(old)old.remove()});
  const svgs=boxes.map(box=>{if(!box.offsetHeight)return null;
    const pts=$$('.nw',box).map(w=>{const b=$('.node',w);if(!b)return null;const dx=parseFloat(w.style.getPropertyValue('--dx'))||0;
      return{x:w.offsetLeft+b.offsetLeft+b.offsetWidth/2+dx,y:w.offsetTop+b.offsetTop+b.offsetHeight/2,st:b.classList.contains('done')?2:b.classList.contains('cur')||b.classList.contains('ready')?1:0}}).filter(Boolean);
    if(pts.length<2)return null;
    const seg=(a,b)=>{const m=(a.y+b.y)/2;return `C${a.x.toFixed(1)} ${m.toFixed(1)} ${b.x.toFixed(1)} ${m.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`};
    const d=(i,j)=>{let s=`M${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}`;for(let k=i;k<j;k++)s+=seg(pts[k],pts[k+1]);return s};
    let last=-1;pts.forEach((p,i)=>{if(p.st===2)last=i});const nxt=pts.findIndex((p,i)=>i>last&&p.st===1);
    const W=box.offsetWidth,H=box.offsetHeight;
    /* Yol düğümlerin, sandığın ve kupanın altından temiz geçsin: sıkı maske delikleri */
    let holes='';$$('.nw',box).forEach(w=>{const dx=parseFloat(w.style.getPropertyValue('--dx'))||0,ox=w.offsetLeft+dx,oy=w.offsetTop;
      const n=$('.node',w);if(n){const icon=n.classList.contains('k-chest')||n.classList.contains('k-trophy'),r=Math.max(n.offsetWidth,n.offsetHeight)*(icon?.56:.58)+(n.classList.contains('cur')?6:icon?4:2);
        const cx=ox+n.offsetLeft+n.offsetWidth/2,cy=oy+n.offsetTop+n.offsetHeight/2;
        holes+=`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}"/>`}
      $$('.tipstart,.gvtag',w).forEach(t=>{const q={x:ox+t.offsetLeft-6,y:oy+t.offsetTop-6,w:t.offsetWidth+12,h:t.offsetHeight+12};holes+=`<rect x="${q.x.toFixed(1)}" y="${q.y.toFixed(1)}" width="${q.w}" height="${q.h}" rx="8"/>`})});
    const mid='trm'+Math.random().toString(36).slice(2,8);
    let svg=`<svg class="trail" aria-hidden="true" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs><mask id="${mid}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/><g fill="#000">${holes}</g></mask></defs><g mask="url(#${mid})"><path class="tr-all" d="${d(0,pts.length-1)}"/>`;
    if(last>0)svg+=`<path class="tr-done" d="${d(0,last)}"/>`;
    if(last>=0&&nxt===last+1)svg+=`<path class="tr-next" d="${d(last,nxt)}"/>`;
    return svg+'</g></svg>'});
  boxes.forEach((box,i)=>{if(svgs[i])box.insertAdjacentHTML('afterbegin',svgs[i])})}
{let tT=0,lw=0;const ro=typeof ResizeObserver==='function'?new ResizeObserver(()=>{const P=$('#path');const w=P?P.offsetWidth:0;if(w===lw&&$('.trail',P))return;lw=w;clearTimeout(tT);tT=setTimeout(drawTrail,60)}):null;
 const p=$('#path');if(ro&&p)ro.observe(p);addEventListener('hashchange',()=>setTimeout(drawTrail,80))}
function mobileQuests(){const n=Object.keys(S.day.claimed).length;
  return `<a class="card mquest" href="#gorevler"><span class="mq-i">${ic('target',22)}</span><span><b>Günlük görevler</b><small>${n} / 3 tamamlandı</small></span><span class="mq-go">${ic('arrowU',18)}</span></a>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-field]');if(!b||b.closest('#mbox'))return;const changed=S.field!==b.dataset.field;S.field=b.dataset.field;save();closeFmenu();sfx.tap();BUDDY_LINE=pickL(ANKA.path);PATH_ANIM=changed;renderStats();renderPath();
  if(page!=='ogren')location.hash='#ogren';else{window.scrollTo(0,0);const _m=$('#main');if(_m)_m.scrollTop=0;scrollCur()}
  if(changed)toast(ic(fieldOf(S.field).icon,20)+' '+fieldOf(S.field).title+' yoluna geçtin')});
function closePops(){$$('.pop').forEach(p=>p.remove());$$('.nw.open').forEach(n=>n.classList.remove('open'))}
function popIn(w,html,cls,color){const p=document.createElement('div');p.className='pop'+(cls?' '+cls:'');if(color)p.style.setProperty('--c',color);p.innerHTML=html;w.appendChild(p);w.classList.add('open');
  /* Alt menüye veya ekranın altına taşıyorsa baloncuğu düğümün üstünde aç */
  const m=10,mt=document.querySelector('.mtab'),bot=(mt&&mt.offsetHeight?mt.getBoundingClientRect().top:window.innerHeight)-m;
  let r=p.getBoundingClientRect();
  /* Üstte yapışkan ünite başlığı ve üst çubuk varsa baloncuk onların altında kalmasın */
  let tl=m;$$('.uhead-pin,.mtop').forEach(h=>{if(!h.offsetHeight)return;const q=h.getBoundingClientRect();if(q.top<window.innerHeight/2&&getComputedStyle(h).position==='sticky')tl=Math.max(tl,q.bottom+m)});
  if(r.bottom>bot){p.classList.add('up');const u=p.getBoundingClientRect();
    /* Yukarıda da yer yoksa aşağıda bırakıp sayfayı kaydır */
    if(u.top<tl)p.classList.toggle('up',false);else r=u}
  const dy=r.bottom>bot?Math.min(r.bottom-bot,r.top-tl):r.top<tl?r.top-tl:0;
  const sc=document.getElementById('main'),sx=sc&&sc.scrollHeight>sc.clientHeight&&/auto|scroll/.test(getComputedStyle(sc).overflowY)?sc:window;
  if(dy)sx.scrollBy({top:dy,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  /* Kutucuk yanlardan taşmasın: kenara yaslanınca içini kaydır, oku düğümde bırak */
  const vw=document.documentElement.clientWidth;let s=0;
  if(r.right>vw-m)s=vw-m-r.right;if(r.left+s<m)s=m-r.left;
  if(s){p.style.transform=`translateX(calc(-50% + ${s}px))`;p.style.setProperty('--px',s+'px')}
  return p}
$('#path').addEventListener('click',e=>{
  const g=e.target.closest('[data-guide]');if(g){openGuide(+g.dataset.guide);return}
  const sk=e.target.closest('[data-skip]');if(sk){sfx.tap();askSkip(+sk.dataset.skip);return}
  const btn=e.target.closest('.node');if(!btn)return;
  const w=btn.closest('.nw'),id=w.dataset.node,n=allNodes().find(x=>x.id===id),st=nodeState(n);
  const had=$('.pop',w);closePops();if(had)return;sfx.tap();
  if(n.k==='chest'){if(st==='ready')return openChest(n);
    popIn(w,st==='open'?'<h3>Sandık açıldı</h3><p>Bu sandığın ödülünü aldın.</p>':'<h3>Hazine sandığı</h3><p>Önceki dersi bitirince açılır.</p>','lock');return}
  if(n.k==='trophy'){
    if(st==='done'){const p=popIn(w,`<h3>${UNIT_BADGE[n.ui]}!</h3><p>Kupa sınavını geçtin. Sertifikan hazır.</p><button class="b3" type="button">Sertifikayı aç</button>`,'','var(--olive)');p.querySelector('button').onclick=ev=>{ev.stopPropagation();closePops();openCert(n.ui)};return}
    if(st==='ready'){const p=popIn(w,`<h3>Kupa sınavı</h3><p>${typeof bossOf==='function'?`<b>${esc(bossOf(n.ui).ad)}</b> karşında: ${esc(bossOf(n.ui).not)} Her doğru cevap ona vurur. 6 vuruşta yenilir; 3 yanlışta Anka yorulur.`:`${U[n.ui].title} ünitesinden 8 soru. En fazla 2 hata yaparsan kupayı ve sertifikayı kazanırsın.`}</p><button class="b3" type="button">Sınava başla +20 DP</button>`,'','var(--ember)');p.querySelector('button').onclick=ev=>{ev.stopPropagation();closePops();startMode('exam',{ui:n.ui})};return}
    {const p=popIn(w,`<h3>${unitNo(n.ui)}. ünite kupası</h3><p>Bütün dersleri bitirince sınav açılır. Konuyu zaten biliyorsan sınava şimdi girip üniteyi atlayabilirsin.</p><button class="b3" type="button">${ic('bolt',20)} Sınava gir, üniteyi atla</button>`,'','var(--ember)');p.querySelector('button').onclick=ev=>{ev.stopPropagation();closePops();askSkip(n.ui)}}return}
  const u=U[n.ui];const xp=st==='done'?5:10;
  const p=popIn(w,`<h3>${esc(n.l.title)}</h3><p>${st==='lock'?'Önce önceki dersleri bitir.':`${n.li+1}. ders / ${u.lessons.length}`+(st==='done'?' · Bitirdin':'')}</p>
    <button class="b3" type="button" data-start="${n.id}">${st==='done'?'Tekrar et':'Başla'} +${xp} DP</button>`,st==='lock'?'lock':'');
  const b=p.querySelector('[data-start]');if(b)b.addEventListener('click',ev=>{ev.stopPropagation();closePops();startMode('lesson',{lesson:n.l})});
});
document.addEventListener('click',e=>{if(!e.target.closest('.nw'))closePops()});
/* Ünite atlama: bilen biri kupa sınavını geçerek o üniteyi (ve aynı alandaki önceki üniteleri) tamamlanmış saydırır */
function askSkip(ui){if(skipSafetyPending(ui)){toast('Önce güvenlik dersini bitir. Sonra ünite atlayabilirsin.');return}const u=U[ui],f=u.field,before=U.filter((x,i)=>x.field===f&&unitOrd(i)<unitOrd(ui)&&!x.lessons.every(l=>S.done[l.id])).length;
  openModal(`${anka('think',90)}<h2>${esc(u.title)} ünitesini atla</h2><p>Konuyu biliyorsan kupa sınavına gir: <b>8 soru</b>, en fazla <b>2 hata</b>. Sorular derslerdekinden farklı.</p>
    <p>Geçersen bu ünitenin dersleri${before?` ve önceki ${before} ünite`:''} tamamlanmış sayılır, kupayı da kazanırsın. Geçemezsen hiçbir şey kaybetmezsin.</p>
    <div class="ngbtns"><button class="b3 ghost" type="button" id="skNo">Vazgeç</button><button class="b3" type="button" id="skGo">${ic('bolt',20)} Sınava gir</button></div>`);
  $('#skNo').onclick=closeModal;$('#skGo').onclick=()=>{closeModal();startMode('exam',{ui,skip:true})}}
function openGuide(ui){const u=U[ui];
  openModal(`${anka('happy',80)}<h2>${fieldOf(u.field).title} · ${unitNo(ui)}. Ünite: ${u.title}</h2><p>Derse başlamadan önce bunları oku.</p>
  ${u.guide.map(g=>`<div class="gitem"><h3>${g.h}</h3><p>${g.p}</p>${g.code?`<pre class="code">${hl(g.code)}</pre>`:''}</div>`).join('')}
  <button class="b3" type="button" id="mok">Anladım</button>`);$('#mok').onclick=closeModal}
async function openChest(n){
  const g=15+(n.ui*5);
  openModal(`<div id="chestA" style="color:var(--ember)">${ic('chest',110)}</div><h2>Hazine sandığı!</h2><p>Açmak için dokun.</p><button class="b3 ember" type="button" id="mok">Aç</button>`);
  $('#mok').onclick=async e=>{/* Hızlı çift dokunuş ödülü iki kez vermesin */if(S.chests[n.id]||e.currentTarget.disabled)return;e.currentTarget.disabled=true;const a=$('#chestA');if(a.animate&&!reduce)a.animate([{transform:'rotate(0)'},{transform:'rotate(-10deg)'},{transform:'rotate(10deg)'},{transform:'scale(1.2)'}],{duration:500});
    await sleep(450);if(S.chests[n.id])return;S.chests[n.id]=1;S.gems+=g;save();sfx.coin();confetti();
    $('#mbox').innerHTML=`<div style="color:var(--olive)">${fi('gem',90)}</div><h2>+${g} mozaik taşı</h2><p>Taşlarla mağazadan kalp, seri koruyucu ve Anka'ya aksesuar alabilirsin.</p><button class="b3" type="button" id="mok2">Harika!</button>`;
    $('#mok2').onclick=()=>{closeModal();renderAll()};$('#mok2').focus()};
}

/* ================= ALIŞTIRMALAR ================= */
/* Cevap karşılaştırma: büyük/küçük harf, tırnak, boşluk ve Türkçe karakter farkı önemsiz (ş=s, ı=i, ğ=g, ü=u, ö=o, ç=c, â=a) */
const TRF={'ç':'c','ğ':'g','ı':'i','ö':'o','ş':'s','ü':'u','â':'a','î':'i','û':'u'};
const norm=s=>String(s).toLocaleLowerCase('tr').normalize('NFC').replace(/\u0307/g,'').replace(/[çğıöşüâîû]/g,c=>TRF[c]).replace(/["'“”‘’`]/g,'').replace(/\s+/g,' ').trim();
const mini=(m='happy')=>`<span class="mini">${anka(m,76,undefined,'act-enter')}</span>`;
/* Boss sorusunda üstteki bant zaten "BÜYÜK MEYDAN OKUMA" diyor: soru başlığında tekrarlanmasın */
const qTxt=ex=>String(ex.q==null?'':ex.q).replace(/^\s*BÜYÜK MEYDAN OKUMA\s*[:!.]\s*/,'');
const qHead=(ex,extra='')=>`${extra}<div class="qh">${mini()}<div class="qbub"><h2>${esc(qTxt(ex))}</h2>${spkBtn(qTxt(ex))}</div></div>${ex.code?`<pre class="code">${hl(ex.code)}</pre>`:''}`;
const DIRS=[[0,-1],[1,0],[0,1],[-1,0]];
const CMD={f:['İleri git','arrowU'],l:['Sola dön','rotL'],r:['Sağa dön','rotR']};
/* Alıştırma, sınav değildir: ilk yanlışı gör, Anka'nın ipucuyla yeniden düşün.
   Güvenlik içeriğinde ve sınavda yanlış bilgi hemen düzeltilir. */
const COACH_TYPES=new Set(['mc','fill','spot','line','type','order','sec','robot','circuit']);
function coachFirstWrong(ex){const base=L&&L.queue[0];return !!(L&&base&&['lesson','practice','mistakes','preview'].includes(L.mode)&&!L.first.has(base)&&!base.guvenlik&&!base.oyna&&!base._adaptiveExtra&&COACH_TYPES.has(ex.t))}
function learningHint(ex,r){if(ex.t==='robot'&&r&&r.tip)return r.tip;
  if(ex.code&&['mc','type','fill','line'].includes(ex.t))return 'Kodu ilk satırdan başlayarak adım adım takip et. Sonucu tekrar düşün.';
  const hints={mc:'Sorudaki önemli kelimelere bak. Seçtiğin şık neden uymuyor?',fill:'Boşluktan önceki ve sonraki kodu birlikte oku.',spot:'Resmi bölümlere ayır. Sorulan parçanın ne işe yaradığını düşün.',line:'Her satırın yaptığı işi sırayla kontrol et.',type:'Soruda verilen bilgileri yaz, işlemi adım adım yap.',sec:'Resimlerin farklarına bak. Sorunun istediği özelliği ara.',order:'İlk adımı düşün. Sonra bir sonraki adımı bul.',robot:'Robotun yönünü ve yıldızın yerini kontrol et.',circuit:'Kırmızı çerçeveli parçanın görevini düşün. Devrede gerekli parçaları ve kapalı yolu kontrol et.',evet:'Resmi incele. Söylenen özellik gerçekten var mı?',sira:'Önce ne olduğunu, sonra ne olduğunu düşün.',match:'Önce bildiğin eşleri bul.'};
  return hints[ex.t]||'Sorudaki bilgileri tek tek kontrol et.'}

/* İpucu: soru başına 1 kez, ücretsiz; kupa sınavında yok */
function addHint(ex,keyEx){
  const hk=keyEx||ex,hb=$('#lhint');
  if(hb){hb.hidden=true;hb.onclick=null}
  if(!L||!L.cur||ex.t==='info'||ex.t==='story'||ex.t==='kelime'||L.mode==='exam'||L.mode==='speed'||L.mode==='place')return;
  const el=L.cur.el;L.hinted=L.hinted||new Set();
  el.insertAdjacentHTML('beforeend',`<p class="hintt" role="status"></p>`);
  const p=$('.hintt',el);
  if(!hb)return;
  hb.innerHTML=ic('bulb',24);hb.disabled=L.hinted.has(hk);hb.hidden=false;
  hb.onclick=()=>{if(!L||L.state!=='q'||L.hinted.has(hk))return;L.hinted.add(hk);L.cur.assisted=true;hb.disabled=true;sfx.tap();
    let msg='';
    if(ex.t==='mc'||ex.t==='fill'){
      const sel=ex.t==='mc'?'.opt':'.chip',c=$$(sel,el).filter(x=>+x.dataset.i!==ex.a&&x.getAttribute('aria-pressed')!=='true'&&!x.classList.contains('ghost-spot')&&!x.disabled);
      /* En az iki şık kalmalı: 2 şıklı soruda yanlışı silmek cevabı söylemek olur, o zaman yazılı ipucu verilir */
      const live=$$(sel,el).filter(x=>!x.disabled&&!x.classList.contains('ghost-spot')).length;
      const x=c.length&&live>2?c[Math.floor(Math.random()*c.length)]:null;
      if(x){x.disabled=true;x.classList.add('hinted');x.setAttribute('aria-disabled','true');msg='Bir yanlış seçeneği çıkardım.'}
    }
    if(!msg&&COACH_TYPES.has(ex.t)){msg=learningHint(ex)}
    if(!msg){
      const ans=ex.t==='mc'||ex.t==='fill'?ex.opts[ex.a]:ex.t==='type'?ex.a[0]:'';
      /* Canlı durumu okuyan ipuçları (EXT[tür].hintFirst) açıklamanın önüne geçer */
      const eh=typeof EXT==='object'&&EXT[ex.t]&&EXT[ex.t].hintFirst&&EXT[ex.t].hint;
      let t=eh?EXT[ex.t].hint(typeof uyarla==='function'?uyarla(ex):ex):String(ex.tip||'').split(/(?<=[.!?])\s+/)[0]||'';
      if(!t||(ans&&norm(t).includes(norm(ans))))t=typeof EXT==='object'&&EXT[ex.t]&&EXT[ex.t].hint?EXT[ex.t].hint(ex):ex.t==='robot'?'Robotun hangi yöne baktığına dikkat et. Komutları tek tek aklından çalıştır.':ex.t==='match'?'Önce bildiğin eşleri seç, kalanlar kolaylaşır.':ex.t==='order'?'İlk adımı bul, sonra sırayla devam et.':'Soruyu bir kez daha yavaşça oku. Cevap sorunun içinde saklı olabilir.';
      msg=t}
    p.textContent=msg};
}
function buildEx(ex,ch){if(typeof uyarla==='function')ex=uyarla(ex);if(typeof pickify==='function')ex=pickify(ex);const o=buildEx0(ex,ch);o.ex=ex;if(ex.fig&&typeof figHtml==='function'){const at=o.el.querySelector('.say,.qh');if(at)at.insertAdjacentHTML('afterend',figHtml(ex.fig))}
  if(ex._sv!=null){const b=o.el.querySelector('.qbub');if(b)b.insertAdjacentHTML('beforeend',`<span class="svr" role="img" aria-label="Zorluk ${ex._sv+1} / 3">${[0,1,2].map(i=>`<i${i<=ex._sv?' class="on"':''}></i>`).join('')}</span>`)}return o}
function buildEx0(ex,ch){
  const el=document.createElement('div');el.className='ex';
  const o={el,ready:()=>false,check:()=>({ok:false})};
  const top=L.mode==='place'&&typeof placeLabel==='function'?`<span class="lbl eyebrow">${placeLabel()}</span>`:L.mode==='exam'?(typeof bossArena==='function'?bossArena():`<span class="lbl eyebrow">KUPA SINAVI · ${L.done+1} / ${L.total}</span>`):L.mode==='speed'?`<span class="lbl eyebrow">HIZLI TUR · ${L.score} PUAN</span>`:L.combo>=3?`<span class="combo lbl${L.combo>=5?' hot':''}" style="--cb:${Math.min(L.combo,8)}">${fi('flame',18)} ${L.combo} doğru üst üste!</span>`:'';
  if(ex.t==='info'){const ad=Array.isArray(ex.adim)?ex.adim.filter(Boolean):[];
    if(!ad.length){el.innerHTML=`<div class="say">${anka('wave',130,undefined,'act-enter')}<div class="bubble"><h3>${ex.h}${spkBtn(ex.h+'. '+ex.p)}</h3><p>${ex.p}</p></div></div>${ex.code?`<pre class="code">${hl(ex.code)}</pre>`:''}`;
      o.speech=ex.h+'. '+ex.p;o.ready=()=>true;o.check=()=>({ok:true,silent:true});return o}
    /* Adım adım bilgi kartı: her "Devam" bir parça açar, son parçada "Anladım" */
    el.innerHTML=`<div class="say">${anka('wave',130,undefined,'act-enter')}<div class="bubble"><h3>${ex.h||''}${spkBtn((ex.h||'')+'. '+(ex.p||''))}</h3>${ex.p?`<p>${ex.p}</p>`:''}<ol class="adim">${ad.map((t,i)=>`<li ${i?'hidden':''}><span>${t}</span></li>`).join('')}</ol></div></div>${ex.code?`<pre class="code">${hl(ex.code)}</pre>`:''}`;
    o.speech=(ex.h||'')+'. '+(ex.p||'')+' '+ad[0];o.ready=()=>true;
    let n=1;o.btnText=ad.length>1?'Devam':null;
    o.check=()=>{if(n>=ad.length)return{ok:true,silent:true};
      const li=$$('.adim li',el)[n++];li.hidden=false;li.classList.add('on');sfx.tap();haptic('light');
      li.scrollIntoView({block:'nearest',behavior:reduce?'auto':'smooth'});
      const sp=$('.bubble h3 .spk',el);if(sp)sp.dataset.say=strip([ex.h,ex.p].concat(ad.slice(0,n)).filter(Boolean).join('. '));
      if(S.tts&&canSpeak){stopSpeak();speak(ad[n-1])}
      return{more:true,btn:n>=ad.length?'Anladım':'Devam'}};return o}
  o.speech=qTxt(ex);
  if(ex.t==='mc'){
    const order=shuffle(ex.opts.map((t,i)=>i));let sel=-1;
    el.innerHTML=qHead(ex,top)+`<div class="opts">${order.map((i,k)=>`<button class="opt" type="button" data-i="${i}" aria-pressed="false"><kbd>${k+1}</kbd>${ex.mono?`<pre>${hl(ex.opts[i])}</pre>`:`<span>${esc(ex.opts[i])}</span>`}</button>`).join('')}</div>`;
    const pickI=i=>{const b=$('.opt[data-i="'+i+'"]',el);if(o.done||!b||b.disabled)return;sel=i;$$('.opt',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i));ch();autoCheck(o)};
    el.addEventListener('click',e=>{const b=e.target.closest('.opt');if(b)pickI(+b.dataset.i)});
    o.key=k=>{const n=+k;if(n>=1&&n<=order.length)pickI(order[n-1])};
    o.ready=()=>sel>=0;o.check=()=>{o.done=true;$$('.opt',el).forEach(b=>{const i=+b.dataset.i;b.classList.toggle('ok',i===ex.a&&(sel===ex.a||!coachFirstWrong(ex)));b.classList.toggle('bad',i===sel&&i!==ex.a)});
      return{ok:sel===ex.a,ans:ex.opts[ex.a],mono:ex.mono,tip:ex.tip}};return o}
  if(ex.t==='order'){
    let pool=shuffle(ex.items.concat(ex.extra||[]).map((t,i)=>({t,i})));for(let k=0;k<12&&ex.items.length>1&&pool.filter(p=>p.i<ex.items.length).every((p,j,arr)=>!j||arr[j-1].i<p.i);k++)pool=shuffle(pool);const ans=[];
    const lines=!!ex.lines,mono=ex.mono||(lines&&!ex.plain);
    el.innerHTML=qHead(ex,top)+`<div class="ans ${lines?'lines':''}"></div><div class="${lines?'bank lines':'chips bank'}"></div>`;
    const A=$('.ans',el),B=$('.bank',el);
    const chip=(p,where,gone)=>lines?`<button class="cl ${ex.plain?'plain':''} ${gone?'gone':''}" type="button" data-i="${p.i}" data-w="${where}">${ex.plain?esc(p.t):hl(p.t)}</button>`
      :`<button class="chip ${mono?'mono':''}" type="button" data-i="${p.i}" data-w="${where}">${esc(p.t)}</button>`;
    const draw=()=>{A.innerHTML=ans.map(p=>chip(p,'a')).join('');
      B.innerHTML=pool.map(p=>ans.includes(p)?(lines?chip(p,'b',true):`<span class="chip ghost-spot ${mono?'mono':''}">${esc(p.t)}</span>`):chip(p,'b')).join('');ch()};
    el.addEventListener('click',e=>{if(o.done)return;const b=e.target.closest('[data-w]');if(!b||b.classList.contains('gone'))return;const p=pool.find(x=>x.i===+b.dataset.i);
      if(b.dataset.w==='b')ans.push(p);else ans.splice(ans.indexOf(p),1);sfx.tap();draw()});
    draw();o.ready=()=>ans.length>0;
    o.check=()=>({ok:ans.map(p=>p.t).join('\n')===ex.items.join('\n'),ans:ex.items.join(lines?'\n':' '),mono:mono||lines,tip:ex.tip});return o}
  if(ex.t==='fill'){
    let sel=-1;const order=shuffle(ex.opts.map((t,i)=>i));
    const codeH=()=>hl(ex.code).replace('___',`<span class="slot ${sel>=0?'filled':''}">${sel>=0?esc(ex.opts[sel]):'&nbsp;'}</span>`);
    el.innerHTML=`${top}<div class="qh">${mini()}<div class="qbub"><h2>${esc(qTxt(ex))}</h2>${spkBtn(qTxt(ex))}</div></div><pre class="code">${codeH()}</pre><div class="chips">${order.map(i=>`<button class="chip mono" type="button" data-i="${i}">${esc(ex.opts[i])}</button>`).join('')}</div>`;
    el.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b||o.done)return;sel=+b.dataset.i;$('.code',el).innerHTML=codeH();$$('.chip',el).forEach(c=>c.classList.toggle('ghost-spot',+c.dataset.i===sel));ch();autoCheck(o)});
    o.key=k=>{const n=+k;if(n>=1&&n<=order.length)$$('.chip',el)[n-1].click()};
    o.ready=()=>sel>=0;o.check=()=>{o.done=true;const sl=$('.slot',el);if(sl)sl.classList.add(sel===ex.a?'ok':'bad');return{ok:sel===ex.a,ans:ex.code.replace('___',ex.opts[ex.a]),mono:true,tip:ex.tip}};return o}
  if(ex.t==='match'){
    const Lc=shuffle(ex.pairs.map((p,i)=>i)),Rc=shuffle(ex.pairs.map((p,i)=>i));let sl=null,sr=null,left=ex.pairs.length,busy=false;o.miss=0;
    el.innerHTML=`${top}<div class="qh">${mini('wow')}<div class="qbub"><h2>${esc(qTxt(ex))}</h2>${spkBtn(qTxt(ex))}</div></div><div class="match"><div class="col">${Lc.map(i=>`<button class="mb ${ex.mono||ex.monoL?'mono':''}" type="button" data-s="l" data-i="${i}">${esc(ex.pairs[i][0])}</button>`).join('')}</div><div class="col">${Rc.map(i=>`<button class="mb ${ex.monoR?'mono':''}" type="button" data-s="r" data-i="${i}">${esc(ex.pairs[i][1])}</button>`).join('')}</div></div>`;
    el.addEventListener('click',async e=>{const b=e.target.closest('.mb');if(!b||busy||b.classList.contains('gone')||b.classList.contains('ok')||b.classList.contains('no'))return;
      const s=b.dataset.s;$$(`.mb[data-s="${s}"]`,el).forEach(x=>x.setAttribute('aria-pressed','false'));
      if(s==='l')sl=b;else sr=b;b.setAttribute('aria-pressed','true');sfx.tap();
      if(sl&&sr){busy=true;const a=sl,c=sr;sl=sr=null;a.setAttribute('aria-pressed','false');c.setAttribute('aria-pressed','false');
        if(a.dataset.i===c.dataset.i){a.classList.add('ok');c.classList.add('ok');a.disabled=true;c.disabled=true;sfx.ok();if(--left===0){o.done=true;busy=false;ch(true)}else{await sleep(320);a.classList.replace('ok','gone');c.classList.replace('ok','gone');busy=false}}
        else{o.miss++;a.classList.add('no');c.classList.add('no');sfx.bad();await sleep(400);a.classList.remove('no');c.classList.remove('no');busy=false}}});
    o.ready=()=>!!o.done;o.check=()=>({ok:true,match:true});return o}
  if(typeof PLAY_T==='object'&&PLAY_T[ex.t])return PLAY_T[ex.t](ex,o,el,top,ch);
  if(ex.t==='spot'){
    /* Resme dokun: görselin üzerindeki numaralı noktalardan doğru olanı seç */
    const svg=FIG[ex.img]||'',vb=((svg.match(/viewBox="([^"]+)"/)||[])[1]||'0 0 360 200').split(/[\s,]+/).map(Number),W=vb[2]||360,H=vb[3]||200;let sel=-1;
    el.innerHTML=qHead(ex,top)+`<figure class="lfig spotf"><div class="spotbox">${svg}${ex.spots.map((p,i)=>`<button class="spot" type="button" data-i="${i}" aria-pressed="false" style="left:${(p[0]-vb[0])/W*100}%;top:${(p[1]-vb[1])/H*100}%" aria-label="${esc(p[2]||'Nokta '+(i+1))}"><span>${i+1}</span></button>`).join('')}</div></figure>`;
    const pick=i=>{if(o.done)return;sel=i;$$('.spot',el).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i));sfx.tap();ch();autoCheck(o)};
    el.addEventListener('click',e=>{const b=e.target.closest('.spot');if(b)pick(+b.dataset.i)});
    o.key=k=>{const n=+k;if(n>=1&&n<=ex.spots.length)pick(n-1)};
    o.ready=()=>sel>=0;o.check=()=>{o.done=true;$$('.spot',el).forEach(b=>{const i=+b.dataset.i;b.classList.toggle('ok',i===ex.a&&(sel===ex.a||!coachFirstWrong(ex)));b.classList.toggle('bad',i===sel&&i!==ex.a)});
      return{ok:sel===ex.a,ans:ex.spots[ex.a][2]||(ex.a+1)+'. nokta',tip:ex.tip}};return o}
  if(ex.t==='line'){
    let sel=-1;
    el.innerHTML=`${top}<div class="qh">${mini('think')}<div class="qbub"><h2>${esc(qTxt(ex))}</h2>${spkBtn(qTxt(ex))}</div></div><div class="lines-pick">${ex.lines.map((t,i)=>`<button class="lr ${ex.plain?'plain':''}" type="button" data-i="${i}" aria-pressed="false"><span>${i+1}</span><span class="lt">${ex.plain?esc(t):hl(t)}</span></button>`).join('')}</div>`;
    el.addEventListener('click',e=>{const b=e.target.closest('.lr');if(!b||o.done)return;sel=+b.dataset.i;$$('.lr',el).forEach(x=>x.setAttribute('aria-pressed',x===b));ch();autoCheck(o)});
    o.key=k=>{const n=+k;if(n>=1&&n<=ex.lines.length)$$('.lr',el)[n-1].click()};
    o.ready=()=>sel>=0;o.check=()=>{o.done=true;$$('.lr',el).forEach(x=>{const i=+x.dataset.i;x.classList.toggle('ok',ex.a.includes(i)&&(ex.a.includes(sel)||!coachFirstWrong(ex)));x.classList.toggle('bad',i===sel&&!ex.a.includes(i))});
      return{ok:ex.a.includes(sel),ans:'"'+ex.lines[ex.a[0]].trim()+'" ('+(ex.a[0]+1)+'. satır)',mono:!ex.plain,tip:ex.tip}};return o}
  if(ex.t==='type'){
    el.innerHTML=qHead(ex,top)+`<input class="tin" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" autocorrect="off" enterkeyhint="done" placeholder="Cevabını buraya yaz" aria-label="Cevabın">`;
    const inp=$('input',el);inp.addEventListener('input',()=>ch());setTimeout(()=>inp.focus(),60);
    o.ready=()=>inp.value.trim().length>0;
    o.check=()=>{inp.disabled=true;return{ok:ex.a.map(norm).includes(norm(inp.value)),ans:ex.a[0][0].toLocaleUpperCase('tr')+ex.a[0].slice(1),tip:ex.tip}};return o}
  if(ex.t==='robot'){
    const key=L.queue[0],drafts=L.robotDrafts||(L.robotDrafts=new Map()),sig=JSON.stringify([ex.map,ex.dir,!!ex.loop,ex.max]),saved=drafts.get(key);
    let prog=saved&&saved.sig===sig?saved.prog.slice():[],n=saved&&saved.sig===sig?saved.n:3;const loop=!!ex.loop;let walls=new Set(),stars=[],R0;
    ex.map.forEach((row,y)=>[...row].forEach((c,x)=>{if(c==='#')walls.add(x+','+y);if(c==='*')stars.push({x,y});if(c==='R')R0={x,y}}));
    el.innerHTML=`${top}<div class="qh">${mini('think')}<div class="qbub"><h2>${esc(qTxt(ex))}</h2>${spkBtn(qTxt(ex))}</div></div><div class="robo"><div class="rgrid">${ex.map.map((row,y)=>[...row].map((c,x)=>`<div class="rc5 ${c==='#'?'w':''}">${c==='*'?`<span class="rstar" data-s="${x},${y}">${fi('star',40)}</span>`:''}</div>`).join('')).join('')}
      <div class="rbot" style="--x:${R0.x};--y:${R0.y};--r:${ex.dir*90}"><div>${botSVG()}</div></div></div>
      <div class="pbuild"><div class="pal">${Object.keys(CMD).map(k=>`<button class="pz ${k}" type="button" data-add="${k}">${ic(CMD[k][1],20)}${CMD[k][0]}</button>`).join('')}</div>
      <div class="prog"></div><div class="cnt"></div></div></div>`;
    const P=$('.prog',el),bot=$('.rbot',el);
    const blk=(k,i)=>`<button class="pz ${k}" type="button" data-del="${i}" aria-label="${CMD[k][0]} bloğunu sil">${ic(CMD[k][1],20)}${CMD[k][0]}<span class="x">${ic('x',16)}</span></button>`;
    const draw=()=>{const body=prog.map(blk).join('')||'<p class="ph">Yukarıdaki bloklara dokun.</p>';
      P.innerHTML=loop?`<div class="loopf"><div class="lh">${ic('loop',20)} <button type="button" data-n="-1" aria-label="Azalt">−</button><b>${n}</b><button type="button" data-n="1" aria-label="Artır">+</button> kez tekrarla</div><div class="body">${body}</div></div>`:body;
      $('.cnt',el).textContent=prog.length+' / '+ex.max+' blok'+(loop?' (döngünün içinde)':'');
      $$('[data-add]',el).forEach(b=>b.disabled=prog.length>=ex.max);ch()};
    el.addEventListener('click',e=>{if(o.busy)return;const a=e.target.closest('[data-add]'),d=e.target.closest('[data-del]'),m=e.target.closest('[data-n]');
      if(a&&prog.length<ex.max){prog.push(a.dataset.add);sfx.tap();draw()}
      if(d){prog.splice(+d.dataset.del,1);draw()}
      if(m){n=Math.max(2,Math.min(9,n+ +m.dataset.n));draw()}});
    draw();o.ready=()=>prog.length>0;
    o.check=async()=>{o.busy=true;el.classList.add('lock-ui');
      const current=()=>el.isConnected&&L&&L.cur===o;
      // Stil/yerleşimi hesaplayınca CSS geçişi gerçek Animation nesnesine dönüşür.
      const animEnd=async node=>{if(!current()||matchMedia('(prefers-reduced-motion: reduce)').matches)return;node.getBoundingClientRect();if(typeof node.getAnimations==='function')await Promise.all(node.getAnimations().map(a=>a.finished.catch(()=>{})))};
      /* Çalışan blok vurgulanır: hangi komutun o an çalıştığını çocuk görür; döngüde tur sayısı da yanar */
      const ops=loop?Array.from({length:n},(_,t)=>prog.map((op,i)=>({op,i,t}))).flat():prog.map((op,i)=>({op,i,t:0}));
      const bl=$$('[data-del]',el),lh=$('.lh b',el);P.classList.add('running');
      const mark=(i,t)=>{bl.forEach((b,k)=>{b.classList.toggle('run',k===i)});if(lh)lh.textContent=(t+1)+' / '+n};
      let x=R0.x,y=R0.y,d=ex.dir,r=ex.dir*90,got=new Set(),crash=false;
      for(const {op,i,t} of ops){if(!current())return{ok:false,robot:true,bekle:0};mark(i,t);
        if(op==='l'){d=(d+3)%4;r-=90;bot.style.setProperty('--r',r);await animEnd(bot.firstElementChild)}
        else if(op==='r'){d=(d+1)%4;r+=90;bot.style.setProperty('--r',r);await animEnd(bot.firstElementChild)}
        else{const nx=x+DIRS[d][0],ny=y+DIRS[d][1];
          if(nx<0||ny<0||nx>4||ny>4||walls.has(nx+','+ny)){crash=true;if(bl[i])bl[i].classList.add('runbad');bot.classList.add('bump');sfx.bad();await animEnd(bot.firstElementChild);break}
          x=nx;y=ny;bot.style.setProperty('--x',x);bot.style.setProperty('--y',y);await animEnd(bot);
          if(!current())return{ok:false,robot:true,bekle:0};
          if(stars.some(q=>q.x===x&&q.y===y)&&!got.has(x+','+y)){got.add(x+','+y);$(`[data-s="${x},${y}"]`,el).classList.add('got');sfx.coin()}
          if(got.size===stars.length)break}}
      if(!current())return{ok:false,robot:true,bekle:0};if(!crash)bl.forEach(b=>b.classList.remove('run'));P.classList.remove('running');if(lh)lh.textContent=n;
      const ok=got.size===stars.length;
      // A failed run's program is available to edit, but only for the identical map/variant.
      if(el.isConnected&&L&&L.cur===o){if(ok)drafts.delete(key);else drafts.set(key,{sig,prog:prog.slice(),n})}
      if(ok)bot.classList.add('yay');
      return{ok,robot:true,bekle:0,ans:crash?'Robot duvara ya da kenara çarptı.':ok?'':'Robot bütün yıldızlara ulaşamadı.',tip:crash?'Robotun hangi yöne baktığını unutma.':'Komutları tek tek takip ederek dene.'}};
    return o}
  /* Etkileşimli alıştırmalar (js/etkilesim.js): devre, kaydir, ayir, tahmin ... */
  if(typeof EXT==='object'&&EXT[ex.t]){EXT[ex.t].build(ex,{el,o,ch,top,qHead,mini,autoCheck:()=>autoCheck(o)});return o}
  return o;
}

/* ================= DERS AKIŞI (bütün modlar) ================= */
let L=null,timerI=null;
const MODES={
 lesson:{hearts:true,requeue:true},preview:{requeue:true},practice:{requeue:true},mistakes:{requeue:true},daily:{requeue:true},speed:{},exam:{},place:{}
};
function gradables(ex){return ex.filter(e=>e.t!=='info'&&e.t!=='story'&&e.t!=='kelime')}
/* Yeni derse yalnızca daha önce yanlış yapılan bir soru döner; bilinen konular dersi uzatmaz. */
function hatirlaKat(ders,ex){
  if(ders.v!==2||ex.length<9)return ex;
  const T=new Set(['sor','sec','evet','mc']),i0=ALL_LESSONS.indexOf(ders);if(i0<=0)return ex;
  const pool=ALL_LESSONS.slice(0,i0).filter(l=>l.field===ders.field&&l.v===2&&!!l.ilk===!!ders.ilk&&S.done[l.id]).slice(-6).flatMap(l=>l.ex.filter(e=>T.has(e.t)&&!e.boss&&!e.guvenlik&&!e.oyna&&e.id&&S.wrong&&S.wrong[e.id]));
  if(!pool.length)return ex;const e=Object.assign({},pool[Math.random()*pool.length|0],{hatirla:true}),k=Math.round(ex.length*.6);
  return ex.slice(0,k).concat(e,ex.slice(k))}
function startMode(mode,o={}){
  if(mode==='exam'&&o.skip&&skipSafetyPending(o.ui)){toast('Önce güvenlik dersini bitir.');return}
  dayCheck();
  if(mode==='lesson'&&S.hearts<=0&&!(o.lesson&&o.lesson.ilk))return heartsOut(false);
  let ex;
  if(mode==='lesson'||mode==='preview')ex=o.lesson.ex.slice();
  /* Önce oyna, sonra öğren: ders bilgi kartıyla başlıyorsa ve hemen ardından bir tahmin ya da deney varsa onu öne al.
     Öndeki alıştırmada yanlış cevap kalp götürmez (ex.oyna); açıklama hemen arkasından gelir. */
  if(mode==='lesson'&&ex[0]&&ex[0].t==='info'){const j=ex.findIndex((e,i)=>i>0&&i<=3&&!e.guvenlik&&!e.boss&&(e.t==='tahmin'||e.t==='kaydir'));
    if(j>0){const p=Object.assign({},ex[j],{oyna:true});ex.splice(j,1);ex.unshift(p)}}
  if(mode==='lesson')ex=hatirlaKat(o.lesson,ex);
  if(mode==='lesson'&&!CIZGI.var(o.lesson.id)/* çizgi roman açılışı hikâyeyi anlatır */&&typeof storyEx==='function'&&!S.done[o.lesson.id]){const ui=U.findIndex(u=>u.lessons[0]&&u.lessons[0].id===o.lesson.id);const st=ui>=0&&storyEx(ui);if(st)ex.unshift(st)}
  else if(mode==='practice'&&o.tekrar){const t=typeof tkSorular==='function'&&tkSorular();ex=t&&t.ex;if(t)o.tekrarIds=t.ids}
  else if(mode==='practice')ex=variedPractice(shuffle(gradables((o.archive?archivedWrongLessons():ALL_LESSONS.filter(l=>S.done[l.id])).flatMap(l=>l.ex))),6);
  else if(mode==='mistakes')ex=variedPractice(shuffle(Object.keys(S.wrong).map(id=>EXBYID[id]).filter(Boolean)),8);
  else if(mode==='daily')ex=[Object.assign({t:'robot',id:'daily'},dailyPuzzle())];
  else if(mode==='speed')ex=shuffle(ALL_LESSONS.filter(l=>S.done[l.id]).flatMap(l=>l.ex).filter(e=>['mc','fill','line','sor'].includes(e.t)));
  else if(mode==='exam')ex=kupaQuestions(o.ui);
  else if(mode==='place')ex=typeof placeStart==='function'?placeStart(o):null;
  if(!ex||!ex.length){toast(o.safetyBlocked?'Önce güvenlik dersini bitir.':o.tekrar?'Bugün tekrar edecek ders kalmadı.':'Önce birkaç ders bitirmelisin.');if(o.tekrar&&typeof tkSpy==='function'){renderPath()}return}
  L=Object.assign({mode,queue:ex,total:mode==='speed'?0:mode==='place'?o.total:ex.length,done:0,misses:0,first:new Set(),combo:0,maxCombo:0,t0:Date.now(),robotOK:0,cur:null,state:'q',score:0,gradable:gradables(ex).length},o);
  $('#lesson').hidden=false;document.body.style.overflow='hidden';lessonBg(true);CIZGI.basla(L);
  $('#lclose').innerHTML=ic('x',28);
  if(mode==='speed'){L.end=Date.now()+60000;clearInterval(timerI);timerI=setInterval(tickTimer,250)}
  renderHead();if(mode==='lesson'&&L.lesson&&CIZGI.acik&&CIZGI.var(L.lesson.id))showMoment('acilis');else if(mode==='lesson'&&L.lesson&&L.lesson.v===2&&CIZGI.acik)showEx();/* açılışsız ders doğrudan soruyla başlar */else if(L.lesson&&L.lesson.gorev&&(mode==='lesson'||mode==='preview'))showGorev();else if(L.lesson&&L.lesson.is&&mode==='lesson'&&ex[0].t!=='story')showMoment('acilis');else showEx();
}
/* Görev kartı: dersin başında kısa hikâye (ilerleme çubuğunu etkilemez) */
function showGorev(){const g=L.lesson.gorev,say=(g.h||'')+'. '+(g.p||'');L.state='gorev';renderHead();$('#lfoot').className='lfoot';$('#fb').classList.remove('adapt-fb');$('#fb').innerHTML='';
  $('#lbody').innerHTML=`<div class="gorev"><div class="gv-ank">${anka('wave',150,undefined,'act-enter')}</div><div class="gv-card"><span class="lbl gv-tag">${ic('target',16)} GÖREV</span><h2>${icSafe(g.h||L.lesson.title)}</h2>${g.p?`<p>${icSafe(g.p)}</p>`:''}${spkBtn(say)}</div></div>`;
  const btn=$('#lbtn');btn.className='b3 ember';btn.textContent='Göreve başla';btn.disabled=false;sfx.chirp();
  if(canSpeak)stopSpeak();if(S.tts){const lesson=L;setTimeout(()=>{if(S.tts&&L===lesson&&L.state==='gorev')speak(say)},250)}}
/* Kalp yalnızca normal derslerde gider: İlk Adım'da çocuk korkmadan denesin */
const kalpli=()=>!!(L&&MODES[L.mode].hearts&&!(L.lesson&&L.lesson.ilk));
function renderHead(){
  const h=$('#lhearts');
  if(L.mode==='speed'){const s=Math.max(0,Math.ceil((L.end-Date.now())/1000));h.className='ltimer'+(s<=10?' low':'');h.innerHTML=`0:${String(s).padStart(2,'0')}`}
  else if(kalpli()){h.className='lhearts';h.innerHTML=`${fi('heart',26)}<span>${S.hearts}</span>`}
  else{h.className='lhearts inf';h.innerHTML=fi('inf',28)}
  const bar=$('#lbar');
  /* Ekran okuyucu: ilerleme ve kalan kalp/süre */
  if(L.mode==='speed'){const s=Math.max(0,Math.ceil((L.end-Date.now())/1000));bar.setAttribute('aria-valuemin',0);bar.setAttribute('aria-valuemax',60);bar.setAttribute('aria-valuenow',Math.min(60,s));bar.setAttribute('aria-valuetext',s+' saniye kaldı');h.setAttribute('role','timer');h.setAttribute('aria-label',s+' saniye kaldı')}
  else{bar.setAttribute('aria-valuemin',0);bar.setAttribute('aria-valuemax',L.total);bar.setAttribute('aria-valuenow',Math.min(L.done,L.total));bar.setAttribute('aria-valuetext',Math.min(L.done,L.total)+' / '+L.total);h.setAttribute('role','img');h.setAttribute('aria-label',kalpli()?S.hearts+' kalp':'Sınırsız kalp')}
  if(L.mode==='speed'){bar.innerHTML=`<i class="on" style="background:var(--terra);width:${Math.max(0,(L.end-Date.now())/600)}%"></i>`;bar.style.display='block';$('i',bar).style.height='16px'}
  else{
    bar.style.display='';const prev=L._pd,inc=prev!=null&&L.done>prev;L._pd=L.done;
    /* Aynı parçalar yerinde kalır; yeni soru/yanlış cevap ilerleme efektini yeniden başlatmaz. */
    if(prev==null||bar.children.length!==L.total){bar.innerHTML='<i></i>'.repeat(L.total)}
    [...bar.children].forEach((seg,i)=>{
      seg.classList.toggle('on',i<L.done);seg.classList.toggle('now',i===L.done&&L.state!=='end');
      if(inc||prev==null||i!==L.done-1)seg.classList.toggle('fresh',inc&&i===L.done-1);
    });
  }
}
function tickTimer(){if(!L||L.mode!=='speed'){clearInterval(timerI);return}
  if(L.pauseAt)return;
  const s=Math.ceil((L.end-Date.now())/1000);renderHead();if(s<=5&&s>0&&L.lastTick!==s){L.lastTick=s;sfx.tick()}
  if(Date.now()>=L.end&&L.state!=='end'){clearInterval(timerI);finish()}}
/* Hızlı tur: uygulama arka plandayken (bildirim, telefon çağrısı) süre durur, dönünce kaldığı yerden sürer */
document.addEventListener('visibilitychange',()=>{if(!L||L.mode!=='speed'||L.state==='end')return;
  if(document.hidden){if(!L.pauseAt)L.pauseAt=Date.now()}else if(L.pauseAt){L.end+=Date.now()-L.pauseAt;L.pauseAt=0;renderHead()}});
/* Büyük meydan okuma (boss): sınavda ve hızlı turda yok */
const bossOn=ex=>!!(ex&&ex.boss&&L&&L.mode!=='exam'&&L.mode!=='speed'&&L.mode!=='place');
const bossGem=()=>L.mode==='lesson'||L.mode==='preview';
function showEx(){
  const ex=L.queue[0];
  if(bossOn(ex)&&!(L.bossSeen=L.bossSeen||new Set).has(ex)){L.bossSeen.add(ex);showMoment('boss');return}
  L.state='q';renderHead();
  $('#lfoot').className='lfoot';$('#fb').classList.remove('adapt-fb');$('#fb').innerHTML='';
  const btn=$('#lbtn');btn.className='b3';
  const lesson=L;let cur=null;L.cur=null;cur=buildEx(ex,(auto)=>{if(L!==lesson||!cur||L.cur!==cur||L.state!=='q'||L.checking)return;btn.disabled=!cur.ready();if(auto===true)mainBtn()});L.cur=cur;
  if(bossOn(ex)){L.cur.el.classList.add('boss');L.cur.el.insertAdjacentHTML('afterbegin',`<div class="bossband" role="note">${fi('flame',20)}<b>BÜYÜK MEYDAN OKUMA</b>${bossGem()&&!L.first.has(ex)?`<span>${fi('gem',16)}+3</span>`:''}</div>`)}
  if(ex._adaptiveExtra)L.cur.el.insertAdjacentHTML('afterbegin','<div class="oynaband" role="note"><b>EK ALIŞTIRMA · KALP GİTMEZ</b></div>');
  if(ex.oyna)L.cur.el.insertAdjacentHTML('afterbegin',`<div class="oynaband" role="note">${fi('flame',18)}<b>ÖNCE DENE!</b></div>`);
  const body=$('#lbody');/* Aynı sahnede kalınca yalnızca soru değişir, sahne yerinden oynamaz */
  if(ex.sahne&&L.sonSahne===ex.sahne)L.cur.el.classList.add('ayni');L.sonSahne=ex.sahne||null;
  if(L.yeniden&&L.yeniden.has(ex))L.cur.el.insertAdjacentHTML('afterbegin',`<div class="kv-band" role="note">${ic('loop',18)} Bir daha bakalım</div>`);
  else if(ex.hatirla)L.cur.el.insertAdjacentHTML('afterbegin',`<div class="kv-band" role="note">${ic('bulb',18)} Hatırlıyor musun?</div>`);
  CIZGI.kare(L.cur.el,ex,!!(L.yeniden&&L.yeniden.has(ex)),L.cur.el.classList.contains('ayni'));
  body.innerHTML='';body.appendChild(L.cur.el);body.scrollTop=0;
  btn.textContent=L.cur.btnText?L.cur.btnText:ex.t==='story'?'Maceraya başla':ex.t==='info'?'Anladım':ex.t==='robot'?'Çalıştır':ex.t==='match'?'Eşleri bul':(typeof EXT==='object'&&EXT[ex.t]&&EXT[ex.t].btn)||'Kontrol et';
  btn.disabled=!L.cur.ready();
  /* Kendiliğinden biten oyunlarda alttaki düğme basılmaz: düğme gibi görünmesin */
  if(btn.disabled&&(TEK_SECIM.has(ex.t)||['oyna','yerlestir','bagla','evet','sira','gor','iz','tamir'].includes(ex.t))){btn.classList.add('pasif');btn.textContent={evet:'Çarpıya ya da tike dokun',sira:'Sırayla dokun',gor:'Resimlere dokun',iz:'Doğru olana dokun',tamir:'Hatayı bul'}[ex.t]||(TEK_SECIM.has(ex.t)?'Birine dokun':'Sıra sende')}
  if(canSpeak)stopSpeak();
  if(S.tts&&L.cur.speech)setTimeout(()=>{if(S.tts&&L===lesson&&L.cur===cur&&L.state==='q'&&!L.checking)speak(cur.speech)},250);
  addHint(L.cur.ex,ex);
  if(typeof flowAssist==='function')flowAssist(L.cur,L);
}
/* Statik cevap: aynı olayda sonuç. Canlandırmalı kontrol kendi gerçek bitişini bekler. */
async function mainBtn(){
  const btn=$('#lbtn');if(btn.disabled||!L||L.checking)return;
  if(L.state==='q'){
    btn.disabled=true;const ex=L.queue[0],lesson=L,cur=L.cur;lesson.checking=true;
    let r;try{r=cur.check();if(r&&typeof r.then==='function')r=await r}catch(err){console.error('Alıştırma kontrolü',err);if(L===lesson&&L.cur===cur){lesson.checking=false;showEx();toast('Bir kez daha dene.')}return}
    if(L!==lesson||L.cur!==cur||L.state!=='q')return;lesson.checking=false;
    if(r.more){btn.textContent=r.btn||'Devam';btn.disabled=false;return}
    L.cur.el.classList.add('lock-ui');
    if(r.silent){advance(true);return}
    const ok=r.ok,coaching=!ok&&coachFirstWrong(cur.ex),extra=!!ex._adaptiveExtra,free=!ok&&((!!ex.oyna&&!ex.guvenlik)||extra);L.lastOk=ok||free;
    if(!extra)(L.ans=L.ans||new Set()).add(ex);
    if(typeof adaptiveRecord==='function')adaptiveRecord(L,ex,L.cur,ok);
    if(!ok&&ex.guvenlik&&L.mode==='exam')L.safetyMiss=true;
    if(!extra&&(ex.t==='match'||ex.t==='evet'||ex.t==='sira')&&L.cur.miss)L.first.add(ex);
    /* Boss ilk denemede doğruysa +3 mozaik taşı: derste bitişte eklenir, önizlemede yalnızca gösterilir */
    const bonus=ok&&bossOn(ex)&&bossGem()&&!L.first.has(ex)?3:0;if(bonus){L.bonus=(L.bonus||0)+bonus;setTimeout(()=>{if(L)sfx.coin()},300)}
    const comeback=ok&&(L.wrongRun||0)>0&&L.mode!=='speed';if(ok){if(!extra){L.wrongRun=0;L.combo++;}L.maxCombo=Math.max(L.maxCombo,L.combo);if(r.robot&&!extra)L.robotOK++;sfx.ok();
      if(L.mode==='speed')L.score++;
      if(L.mode==='mistakes'&&ex.id)delete S.wrong[ex.id];
      if(ex.hatirla&&ex.id&&!L.first.has(ex)&&!L.cur.assisted&&!L.cur.miss&&S.wrong&&S.wrong[ex.id]){delete S.wrong[ex.id];save()}}
    else if(free){if(!extra)L.combo=0;sfx.tap()}
    else{const firstMiss=!L.first.has(ex);L.combo=0;L.wrongRun=(L.wrongRun||0)+1;L.misses++;L.first.add(ex);if(!CIZGI.acik)sfx.bad();
      if(ex.id&&EXBYID[ex.id]&&L.mode!=='place'&&L.mode!=='preview')S.wrong[ex.id]=1;
      if(kalpli()&&firstMiss&&!ex.guvenlik){S.hearts=Math.max(0,S.hearts-1);if(!S.heartAt)S.heartAt=Date.now();renderStats()}
      save();renderHead()}
    if(L.mode==='speed'){advance(ok);return}
    if(L.mode==='exam'&&typeof bossHit==='function')bossHit(ok);
    const hb=$('#lhint');if(hb)hb.hidden=true;const foot=$('#lfoot');foot.className='lfoot '+(ok?'ok':free?'warn':'bad');if(ok||!free)CIZGI.sonuc(ok,ex);
    /* Art arda ikinci yanlışta Anka 'Doğru cevap:' yerine cesaret verir, doğrusu altında yazar */
    const enc=!ok&&(L.wrongRun||0)>=2,pk=v=>Array.isArray(v)?pickL(v):v,okLine=L.combo===8?pk(ANKA.combo8):L.combo===5?pk(ANKA.combo5):L.combo===3?pk(ANKA.combo3):comeback&&ANKA.comeback?pickL(ANKA.comeback):pickL(ANKA.ok);
    if(free){$('#fb').innerHTML=`<div class="fa">${anka('think',80,undefined,'act-nod')}</div><div><h3>${extra?'Güzel deneme! Birlikte öğreniyoruz.':'Güzel tahmin! Şimdi nedenini öğrenelim.'}</h3>${r.ans?`<p>Doğrusu: ${esc(r.ans)}</p>`:''}${r.tip?`<p class="tp">${esc(r.tip)}</p>`:''}</div>`;btn.textContent='Devam';btn.className='b3 warn';btn.disabled=false;L.state='fb';btn.focus({preventScroll:true});return}
    if(coaching){
      $('#fb').innerHTML=`<div class="fa">${anka('think',80,undefined,'act-nod')}</div><div><h3>Bir ipucu!</h3>${r.robot&&r.ans?`<p>${esc(r.ans)}</p>`:''}<p class="tp">${esc(learningHint(cur.ex,r))}</p></div>`;
      btn.textContent='Devam';btn.className='b3 garnet';btn.disabled=false;L.state='fb';btn.focus({preventScroll:true});
      // First error remains counted exactly once, including a heart if appropriate.
      if(kalpli()&&S.hearts<=0){L.state='dead';return}
      if(cur.ex.t==='robot')offerRobotReplay(lesson,cur,btn);
      return;
    }
    $('#fb').innerHTML=`<div class="fa">${anka(ok?'cheer':'sad',80,undefined,ok?(L.combo>=5?'act-spin':L.combo>=3?'act-flip':'act-jump'):'act-shake')}</div><div><h3>${ok?okLine:r.robot||enc?pickL(ANKA.bad):'Doğru cevap:'}</h3>${ok&&typeof funLine==='function'&&!(L.lesson&&L.lesson.v===2)?funLine():''}${!ok&&r.ans?(r.mono?`${enc&&!r.robot?'<p>Doğrusu:</p>':''}<pre>${esc(r.ans)}</pre>`:`<p>${enc&&!r.robot?'Doğrusu: ':''}${esc(r.ans)}</p>`):''}${r.tip&&(!ok||ex.t==='mc'||r.goster)?`<p class="tp">${esc(r.tip)}</p>`:''}${bonus?`<p class="bossbonus">${fi('gem',18)} +3 bonus taş!</p>`:''}</div>${ok&&!reduce?`<span class="dpfly${L.combo>=3?' hot':''}" aria-hidden="true">${fi('bolt',18)}+DP${L.combo>=3?`<i>${fi('flame',16)}${L.combo}</i>`:''}</span>`:''}`;
    btn.textContent=ok?'Devam':ex.guvenlik&&MODES[L.mode].requeue?'Tekrar dene':'Anladım';btn.className='b3 '+(ok?'olive':'garnet');btn.disabled=false;L.state='fb';btn.focus({preventScroll:true});
    if(ok&&!extra&&typeof adaptiveChallenge==='function'){const next=adaptiveChallenge(L);if(next){L.adaptiveOffered=true;$('#fb').classList.add('adapt-fb');$('#fb').insertAdjacentHTML('beforeend','<button type="button" id="adaptTry" class="b3 ghost sm">Ek alıştırma dene</button>');$('#adaptTry').onclick=()=>{if(L!==lesson||L.state!=='fb')return;L.queue.splice(1,0,next);L.total++;advance(true)}}}
    if(!ok&&kalpli()&&S.hearts<=0&&!ex.guvenlik)L.state='dead';
    if(!ok&&cur.ex.t==='robot'&&['lesson','practice','mistakes','preview'].includes(L.mode)&&!extra&&L.state==='fb')offerRobotReplay(lesson,cur,btn);
  }else if(L.state==='fb'){
    if(L.robotReplay){L.robotReplay=false;showEx();return}
    advance(L.lastOk)
  }
  else if(L.state==='moment'){if(L.kilit)return;clearTimeout(L.momT);$('#lbtn').style.visibility='';showEx()}
  else if(L.state==='gorev'){sfx.tap();showEx()}
  else if(L.state==='dead'){if(S.hearts>0){L.state='fb';advance(L.lastOk);return}heartsOut(true)}
  else if(L.state==='end')L.endStep&&L.endStep();
}
function offerRobotReplay(lesson,cur,btn){
  btn.textContent='Düzenle ve dene';
  $('#fb').classList.add('adapt-fb');
  $('#fb').insertAdjacentHTML('beforeend','<button type="button" id="robotLater" class="b3 ghost sm">Sonra dene</button>');
  $('#robotLater').onclick=()=>{if(L===lesson&&L.cur===cur&&L.state==='fb'){L.robotReplay=false;advance(false)}};
  L.robotReplay=true;
}
function advance(ok){
  const ex=L.queue.shift();
  if(ok||!MODES[L.mode].requeue){if(L.mode!=='speed'&&(ok||L.mode==='exam'||L.mode==='place'))L.done++;}
  if(!ok&&MODES[L.mode].requeue){(L.yeniden=L.yeniden||new Set()).add(ex);if(ex.guvenlik)L.queue.unshift(ex);else L.queue.push(ex)}
  if(L.mode==='exam'&&L.safetyMiss)return finish();
  if(L.mode==='exam'&&typeof ANKA_HP==='number'&&L.misses>=ANKA_HP)return finish();
  if(L.mode==='exam'&&typeof BOSS_HP==='number'&&L.done-L.misses>=BOSS_HP)return finish(); /* Robot yenildi */ /* Anka'nın canı bitti: sınav erken biter */
  if(L.mode==='place'&&!ok&&ex.guvenlik)return finish();
  if(L.mode==='place'&&typeof placeNext==='function'&&placeNext(ok))return finish();
  if(!L.queue.length)return finish();
  const mk=ok&&typeof momentFor==='function'?momentFor(L):null;
  if(mk){showMoment(mk);return}
  showEx();
}
/* Duolingo'daki gibi ara an: büyük Anka animasyonu, kendiliğinden ya da Devam ile geçer */
/* Sonuç ekranındaki sayılar sıfırdan yukarı sayar */
function countUp(root){if(reduce)return;root.querySelectorAll('.trio b,.stat.gm').forEach(b=>{const n=[...b.childNodes].reverse().find(x=>x.nodeType===3&&/\d/.test(x.textContent));if(!n)return;
  const m=n.textContent.match(/^(\D*)(\d+)(.*)$/s);if(!m)return;const to=+m[2],t0=performance.now()+350,D=700;n.textContent=m[1]+'0'+m[3];
  const f=t=>{const p=Math.min(1,Math.max(0,(t-t0)/D)),e=1-Math.pow(1-p,3);n.textContent=m[1]+Math.round(to*e)+m[3];if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}
/* Tek doğru cevaplı seçme sorularında dokunmak cevaptır: ayrıca düğmeye basılmaz. Dizme, yazma, birden çok seçimde düğme kalır */
const TEK_SECIM=new Set(['sor','sec','mc','fill','spot','line']);
function autoCheck(o){if(L&&(S.anlik===true||L.cur&&TEK_SECIM.has(L.cur.ex.t))&&L.state==='q'&&L.cur===o&&!$('#lbtn').disabled)mainBtn()}
function bossHtml(){const sp=Array.from({length:10},(_,i)=>`<i style="--a:${i*36}deg;--d:${(i%3)*.08}s"></i>`).join('');
  return `<div class="moment mo-boss" role="status"><div class="mo-stage"><div class="mo-sun"></div><div class="mo-spark">${sp}</div><div class="mo-ank">${anka('wow',190,undefined,'act-jump')}</div><div class="mo-fl">${fi('flame',62)}</div></div>
    <span class="lbl bosstag">${L.queue.length===1?'SON SORU':'ZORLU SORU'}</span><h2 class="mo-h">BÜYÜK MEYDAN OKUMA</h2><p class="mo-p">${bossGem()?'İlk denemede bilirsen <b>+3 mozaik taşı</b> senin!':'Bütün öğrendiklerini topla. Hazır mısın?'}</p></div>`}
function showMoment(k){
  L.state='moment';const hb=$('#lhint');if(hb)hb.hidden=true;$('#lbody').innerHTML=k==='boss'?bossHtml():k==='acilis'?CIZGI.acilis(L.lesson)||acilisHtml(L.lesson):momentHtml(k,L);$('#lfoot').className='lfoot';$('#fb').classList.remove('adapt-fb');$('#fb').innerHTML='';
  /* Duolingo'daki gibi: buton yok, kısa kutlama kendiliğinden geçer; ekrana dokununca hemen geçer */
  const b=$('#lbtn');b.disabled=true;b.style.visibility='hidden';
  const go=()=>{if(!L||L.kilit)return;clearTimeout(L.momT);if(L.state==='moment'){b.style.visibility='';showEx()}};
  const lb=$('#lbody'),tik=()=>{if(!L||L.state!=='moment'){lb.removeEventListener('click',tik);return}go()};lb.addEventListener('click',tik);
  /* Çizgi roman açılışı kendiliğinden geçmez: çocuk kareleri kendi hızında okur */
  if(k==='acilis'&&CIZGI.acik){b.className='b3';b.textContent='Başla';b.style.visibility='';/* hikâye bitmeden başlanmaz */const ders=L;ders.kilit=true;b.disabled=true;CIZGI.acilisSes(L.lesson,()=>{if(L!==ders)return;ders.kilit=false;if(L.state==='moment'){b.disabled=false;b.classList.add('cz-hazir')}});return}
  if(k==='boss'&&CIZGI.acik)CIZGI.SES.davul();else if(k==='boss'){sfx.thud();setTimeout(()=>{if(L&&L.state==='moment')sfx.whoosh()},180)}else if(k==='acilis')sfx.chirp();else sfx.win();if(k!=='acilis')haptic('heavy');clearTimeout(L.momT);
  if(k==='acilis'&&S.tts&&canSpeak)speak(L.lesson.title+'. '+L.lesson.is);
  L.momT=setTimeout(go,k==='acilis'?(S.tts?3200:1900):k==='boss'?MEYDAN_SURE:reduce?600:850/DERS_HIZ)}
/* Dersin açılışı: adı ve bugünkü tek iş. Dokununca hemen geçer. */
function acilisHtml(l){return `<div class="moment kv-acilis" role="status"><div class="mo-stage"><div class="mo-sun"></div><div class="mo-ank">${anka('wave',180,undefined,'act-enter')}</div></div><h2>${esc(l.title.replace(/^Görev:\s*/,''))}</h2><p>${esc(l.is)}</p></div>`}
$('#lbtn').addEventListener('click',mainBtn);
document.addEventListener('keydown',e=>{
  if(!$('#modal').hidden){if(e.key==='Escape'&&!$('#mbox').dataset.lockbg)closeModal();return}
  if($('#lesson').hidden||!L)return;
  /* Klavyeyle bir şıkka/düğmeye gelinmişse Enter onu seçsin; başka yerde Kontrol et/Devam */
  if(e.key==='Enter'){const t=e.target;if(t&&t.closest&&t.closest('#lesson button:not(#lbtn)')&&!t.disabled&&t.matches(':focus-visible'))return;e.preventDefault();mainBtn();return}
  if(e.key==='Escape'){askQuit();return}
  if(L.state==='q'&&L.cur&&L.cur.key&&/^[1-9]$/.test(e.key)&&e.target.tagName!=='INPUT')L.cur.key(e.key);
});
$('#lclose').addEventListener('click',askQuit);
function askQuit(){
  if(!L||L.state==='end'||L.mode==='preview'){closeLesson();return}
  openModal(`${anka('sad',100,undefined,'act-shake')}<h2>${ANKA.quit}</h2><p>Şimdi çıkarsan bu turdaki ilerlemen kaybolur.</p><button class="b3" type="button" id="mstay">Devam et</button><button class="b3 ghost" type="button" id="mquit" style="--oc:var(--garnet)">Çık</button>`);
  $('#mstay').onclick=closeModal;$('#mquit').onclick=()=>{closeModal();closeLesson()}}
/* Ders açıkken arkadaki sayfa klavyeden ve ekran okuyucudan gizlenir, odak derse geçer */
function lessonBg(on){document.body.classList.toggle('ders-acik',!!on);if(!on&&$('#xp'))return;/* laboratuvar hâlâ açıksa arka sayfa kapalı kalsın */['.app','#tabNav'].forEach(q=>{const e=$(q);if(e)e.inert=on});
  if(on){const ls=$('#lesson');if(!ls.contains(document.activeElement))try{ls.focus({preventScroll:true})}catch(e){}}}
function closeLesson(){CIZGI.bitir();clearInterval(timerI);clearTimeout(L&&L.momT);clearTimeout(L&&L.endUnlockT);if(typeof dsxStop==='function')dsxStop();$('#lbtn').style.visibility='';if(canSpeak)stopSpeak();$('#lesson').hidden=true;$('#lbody').replaceChildren();$('#fb').classList.remove('adapt-fb');$('#fb').replaceChildren();document.body.style.overflow='';lessonBg(false);L=null;renderAll();scrollCur()}
function heartsOut(inLesson){
  const can=ALL_LESSONS.some(l=>S.done[l.id]),mins=S.heartAt?Math.max(1,Math.ceil((S.heartAt+HEART_MS-Date.now())/60000)):5;
  openModal(`${anka('sad',100)}<h2>Kalbin kalmadı</h2><p>Üzülme! Kalp kazanmanın ücretsiz yolu var. Ya da ${mins} dakika sonra yeni bir kalp gelir.</p>
    <button class="b3 olive" type="button" id="hp">${can?(inLesson?'Bu dersten çık, alıştırmayla kalp kazan':'Alıştırma yap, kalp kazan'):'1 ücretsiz kalp al'}</button>
    <button class="b3 ember" type="button" id="hg" ${S.gems<50?'disabled':''}>Kalpleri doldur · 50 mozaik taşı</button>
    <button class="b3 ghost" type="button" id="hw">${inLesson?'Dersten çık':'Tamam'}</button>`);
  $('#mbox').dataset.lockbg=inLesson?'1':'';
  $('#hp').onclick=()=>{closeModal();
    if(can){if(inLesson)closeLesson();startMode('practice')}
    else{S.hearts=Math.min(5,S.hearts+1);if(S.hearts>=5)S.heartAt=null;save();sfx.coin();renderStats();
      if(inLesson&&L){L.state='fb';renderHead();toast(fi('heart',20)+' 1 kalp kazandın!')}else toast(fi('heart',20)+' 1 kalp kazandın! Derse başlayabilirsin.')}};
  $('#hg').onclick=()=>{if(S.gems<50)return;S.gems-=50;S.hearts=5;S.heartAt=null;save();sfx.coin();closeModal();renderStats();
    if(inLesson&&L){L.state='fb';renderHead();toast(fi('heart',20)+' Kalplerin doldu!')}};
  $('#hw').onclick=()=>{closeModal();if(inLesson)closeLesson()};
}

/* ---------- Tur sonu ---------- */
/* Bugün ne öğrendin: dersin iki üç kelimesi resmiyle */
function ogrenHtml(m){const g=m==='lesson'&&L&&L.lesson&&L.lesson.ogren;return g&&g.length?`<div class="kv-ogr" aria-label="Bugün öğrendiklerin">${g.map(x=>`<span>${iaPic(x[0])}${esc(x[1])}</span>`).join('')}</div>`:''}
/* Ders sonunda ilgili laboratuvar oyunu (lesson.lab = EXPS kimliği); geçersizse düğme yok */
function labBtn(){const id=L&&L.lesson&&L.lesson.lab,x=typeof id==='string'&&typeof EXPS!=='undefined'&&EXPS.find(e=>e.id===id);
  return x?`<button class="b3 ghost labgo" type="button" id="goLab" data-lab="${esc(x.id)}">${ic(x.icon||'flask',20)} Laboratuvarda oyna: ${esc(x.title)}</button>`:''}
/* Hata defterinde kalan soru sayısı: içerik güncellenip artık var olmayan sorular sayılmaz (yoksa defter hiç 'tertemiz' olmazdı) */
const wrongLeft=()=>Object.keys(S.wrong).filter(id=>EXBYID[id]).length;
/* Eski soru kayıtları yeni konumsal kimliklere bağlanmaz. Bunun yerine aynı
   dersin güncel etkinlikleriyle konu tekrarı öner; arşiv olduğu gibi kalır. */
function archivedWrongLessons(){
  const old=isObj(S.wrongArchive)&&isObj(S.wrongArchive.oyunlu0)?S.wrongArchive.oyunlu0:{};
  const topics=new Set(Object.keys(old).map(id=>id.replace(/-\d+$/,'')));
  return ALL_LESSONS.filter(l=>topics.has(l.id)&&gradables(l.ex).length);
}
function finish(){
  if(!L||L.state==='end')return;L.checking=false;clearInterval(timerI);dayCheck();/* gece yarısını geçen ders bugünün hedefine yazılsın */
  const m=L.mode,secs=Math.round((Date.now()-L.t0)/1000),acc=(()=>{/* Doğruluk: cevaplanan sorular üzerinden (seviye sınavı ve erken biten kupa sınavında soru sayısı baştan belli değil) */
    const a=L.ans&&L.ans.size?L.ans:null;if(!a)return 100;let bad=0;a.forEach(e=>{if(L.first.has(e))bad++});return Math.round((a.size-bad)/a.size*100)})();
  const perfect=L.gradable>0&&L.first.size===0;
  /* Bu ders üniteyi bitiriyor mu? (bitirirse kupa sınavının açıldığı söylenir) */
  const uiL=m==='lesson'&&L.lesson?U.findIndex(u=>u.lessons.some(x=>x.id===L.lesson.id)):-1,unitWas=uiL>=0&&unitDone(uiL);
  const before=new Set(Object.keys(S.badges)),today=dkey();
  let xp=0,gems=0,title='Ders tamamlandı!',sub='',mood='cheer',extra='';
  /* Düzenleyicideki önizleme: ödül, seri ve ilerleme yok */
  if(m==='preview'){L.state='end';renderHead();$('#lfoot').className='lfoot';$('#fb').classList.remove('adapt-fb');$('#fb').innerHTML='';const btn=$('#lbtn');btn.className='b3';btn.textContent='Düzenleyiciye dön';btn.disabled=false;
    const g=L.lesson.gorev;
    $('#lbody').innerHTML=`<div class="done-screen">${anka('cheer',130)}<h1>${g?'Görev tamamlandı!':'Önizleme bitti'}</h1>${g&&g.son?`<p>${icSafe(g.son)}</p>`:''}<p>Önizleme: ders öğrencilere böyle görünecek. ${L.gradable} sorudan ${L.gradable-L.first.size} tanesini ilk denemede bildin.${L.bonus?` Büyük meydan okuma bonusu: +${L.bonus} taş (önizlemede verilmez).`:''}</p>${labBtn()}</div>`;
    const lb=$('#goLab');if(lb)lb.onclick=()=>toast('Öğrenciler bu düğmeyle laboratuvara geçer.');
    L.endStep=()=>closeLesson();return}
  if(m==='lesson'){const lid=L.lesson.id,store=S.done,first=!store[lid],gv=/^Görev/.test(L.lesson.title);xp=(first?10:5)+(perfect?5:0)+(gv&&first?10:0);store[lid]=(store[lid]||0)+1;if(typeof tkPlanla==='function')tkPlanla(lid);S.lessons++;S.day.lessons++;
    title=gv?(perfect?'Kusursuz görev!':'Görev tamamlandı!'):perfect?'Kusursuz ders!':'Ders tamamlandı!';sub=first?(gv?esc(L.lesson.title.replace(/^Görev:\s*/,''))+' görevini başardın. Görev bonusu: +10 DP!':esc(L.lesson.title)+' dersini bitirdin.'):'Tekrar yapmak bilgiyi güçlendirir.';const g=L.lesson.gorev;if(g&&g.son&&!gv)sub=icSafe(g.son);
    /* Yeni akışta ders sonu sade: kelimeleri resimler anlatıyor */if(L.lesson.v===2)sub=g&&g.son?icSafe(g.son):'';else sub+=' +1 kalp kazandın.';
    S.hearts=Math.min(5,S.hearts+1);if(S.hearts>=5)S.heartAt=null;
    gems=(first?5:2)+(perfect?2:0)+(gv&&first?10:0)+(L.bonus||0);
    if(gv&&first&&typeof robotNewPart==='function')extra=robotNewPart()+extra;extra+=labBtn()}
  else if(m==='practice'){xp=5;S.hearts=Math.min(5,S.hearts+1);if(S.hearts>=5)S.heartAt=null;S.day.lessons++;title=L.archive?'Konu tekrarı tamamlandı!':L.tekrar?'Tekrar tamamlandı!':'Alıştırma bitti!';sub='+1 kalp kazandın.';
    if(L.tekrarIds&&typeof tkBitir==='function'){const ac=tkBitir(L.tekrarIds,L.first),n=L.tekrarIds.length;sub=(ac===n?'Hepsini hatırladın, bu dersler daha sonra gelecek. ':ac?ac+' ders daha sonra, '+(n-ac)+' ders yarın gelecek. ':'Bu dersler yarın yeniden gelecek. ')+sub}}
  else if(m==='mistakes'){xp=5;S.day.lessons++;const left=wrongLeft();title='Hatalarını düzelttin!';sub=left?`Defterinde ${left} soru kaldı.`:'Hata defterin tertemiz!'}
  else if(m==='daily'){const fresh=!S.dailyDone[today];if(fresh){xp=10;gems=15;S.dailyDone[today]=1}title='Günün bulmacası çözüldü!';sub=fresh?'Yarın yeni bir bulmaca gelecek.':'Bugünün ödülünü daha önce almıştın.'}
  else if(m==='speed'){xp=Math.min(20,L.score);const rec=L.score>S.speedBest;if(rec)S.speedBest=L.score;title=rec&&L.score>0?'Yeni rekor!':'Süre doldu!';sub=`60 saniyede ${L.score} doğru cevap. En iyi skorun: ${S.speedBest}.`;mood=L.score?'cheer':'wow'}
  else if(m==='place'&&typeof placeFinish==='function'){const r=placeFinish();xp=r.xp;gems=r.gems;title=r.title;sub=r.sub;mood=r.mood}
  else if(m==='exam'){const pass=L.misses<=2&&!L.safetyMiss;
    if(pass){const fresh=!S.trophies[L.ui];S.trophies[L.ui]=dkey();xp=fresh?20:5;gems=fresh?30:0;title=typeof bossOf==='function'?bossOf(L.ui).ad+' yenildi!':'Kupa senin!';sub=`Kupa senin! ${U[L.ui].title} ünitesinin kupasını kazandın. Sertifikan profilinde.`;
      if(L.skip){const f=U[L.ui].field;U.forEach((u,ui)=>{if(u.field===f&&unitOrd(ui)<=unitOrd(L.ui))u.lessons.forEach(x=>{if(!S.done[x.id])S.done[x.id]=1})});title='Sınavı geçtin! Ünite tamam.';sub=`${U[L.ui].title} ünitesini zaten biliyormuşsun. Dersleri tamamlanmış sayıldı, kupa da senin.`}}
    else{xp=5;mood='sad';if(L.safetyMiss){title='Güvenlik önce!';sub='Güvenlik sorusunda hata yaptın. Dersi tekrar et, sonra sınavı yeniden dene.'}else if(L.misses<=3){title='Az kaldı!';sub=(typeof bossOf==='function'?bossOf(L.ui).ad+' bu sefer kaçtı. ':'')+'Kupa için en fazla 2 hata olabilir. Bir kez daha dene, başaracaksın!'}else{title='Biraz daha çalışalım';sub=`${L.misses} hata yaptın. Bu ünite biraz daha çalışma istiyor. Dersleri tekrar et, sonra sınavı yeniden dene.`}}
    extra=pass?`<button class="b3 ghost" type="button" id="openCertNow">${ic('cert',20)} Sertifikayı aç</button>`:''}
  addXP(xp);S.gems+=gems;
  S.day.combo=Math.max(S.day.combo,L.maxCombo);S.day.robot+=L.robotOK;if(perfect&&m==='lesson')S.day.perfect++;
  const bestBefore=S.best|0,firstToday=xp>0&&touchStreak();
  const goalHit=S.day.xp>=S.goal&&S.day.xp-xp<S.goal;
  const qDone=questCheck();
  const newB=[...badgeSet()].filter(b=>!before.has(b));newB.forEach(b=>S.badges[b]=dkey());
  save();
  L.state='end';renderHead();
  const hb=$('#lhint');if(hb)hb.hidden=true;$('#lfoot').className='lfoot';$('#fb').classList.remove('adapt-fb');$('#fb').innerHTML='';
  const btn=$('#lbtn');btn.className='b3';btn.textContent='Devam';btn.disabled=!reduce;if(!reduce){clearTimeout(L.endUnlockT);L.endUnlockT=setTimeout(()=>{if(L&&L.state==='end')btn.disabled=false},1350)}
  const mm=Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0');
  /* Ders sonu: tek ekran. Anka, başlık, 3 kart tek tek gelir; seri, hedef, görev ve rozetler aynı ekranda küçük şeritler olarak sırayla belirir. */
  const accL=acc>=100?'KUSURSUZ':acc>=90?'HARİKA':acc>=70?'GÜZEL':acc>=40?'İYİ':'DOĞRULUK',spdL=m==='speed'?'SKOR':secs<60?'ŞİMŞEK':secs<150?'HIZLI':'SÜRE';
  const card=(cls,lab,icon,val,i)=>`<div class="dsc dsc-${cls}" style="--i:${i}"><small>${lab}</small><b>${icon}<span class="dsn">${val}</span></b></div>`;
  const chips=[];
  if(gems)chips.push(`<span class="dsxk gem">${fi('gem',20)} +${gems} taş</span>`);
  /* Seri kilometre taşları ve yeni seri rekoru kısa bir sözle kutlanır */
  if(firstToday){const ms={3:'Ateş yaktın!',7:'Tam bir hafta!',14:'İki hafta!',30:'Koca bir ay!',50:'Muhteşem!',100:'Efsane!'}[S.streak]||(bestBefore>=3&&S.streak>bestBefore?'Yeni rekor!':'');
    chips.push(`<span class="dsxk fire">${fi('flame',20)} ${S.streak} gün seri${ms?' · '+ms:''}</span>`)}
  if(uiL>=0&&!unitWas&&unitDone(uiL)&&!S.trophies[uiL])chips.push(`<span class="dsxk cup">${ic('trophy',20)} Ünite bitti! Kupa sınavı açıldı</span>`);
  /* Uzun doğru serisi ders sonunda da kutlanır */
  if(L.maxCombo>=5&&m!=='speed')chips.push(`<span class="dsxk combo">${fi('bolt',20)} En uzun seri: ${L.maxCombo} doğru</span>`);
  if(goalHit)chips.push(`<span class="dsxk goal">${ic('target',20)} Hedef tamam</span>`);
  qDone.forEach(q=>chips.push(`<span class="dsxk quest">${ic('chest',20)} Görev: ${esc(q.name)} +${q.gems}</span>`));
  newB.forEach(id=>{const bd=BADGES.find(x=>x.id===id);if(bd)chips.push(`<span class="dsxk badge">${ic(bd.icon,20)} Rozet: ${esc(bd.name)}</span>`)});
  /* Anka büyüdüyse ayrı ekran yok: aynı ekranda kısa bir şerit */
  if(m==='lesson'&&typeof growUp==='function'){const g=growUp();if(g)chips.push(`<span class="dsxk grow">${ic('egg',20)} ${g}</span>`)}
  const dah=chips.length>4?'20vh':chips.length>2?'23vh':'27vh';
  const steps=[()=>`<div class="done-screen dsx" style="--dah:${dah}"><div class="ds-ank ${mood==='sad'?'':'sun'}">${mood==='sad'?'':'<div class="mo-sun"></div>'}${anka(mood,190,undefined,mood==='sad'?'act-shake':'act-dance')}</div>
    <h1 class="ds-h dsx-h">${title}</h1>${sub?`<p class="dsx-sub">${sub}</p>`:''}${CIZGI.son(m)}${ogrenHtml(m)}
    <div class="dsc3">${card('xp','TOPLAM DP',fi('bolt',26),xp,0)}${m==='place'&&L.pl?card('acc','ATLANAN',ic('target',26),L.pl.passed.length+' ünite',1):card('acc',accL,ic('target',26),'%'+acc,1)}${m==='speed'?card('tm',spdL,ic('timer',26),L.score,2):card('tm',spdL,ic('clock',26),mm,2)}</div>
    ${chips.length?`<div class="dsks">${chips.map((c,i)=>c.replace('class="dsxk','style="--i:'+i+'" class="dsxk')).join('')}</div>`:''}${extra?`<div class="dsx-extra">${extra}</div>`:''}</div>`];

  let k=0;
  const show=()=>{$('#lbody').innerHTML=steps[k]();if(k===0&&typeof dsxSounds==='function')dsxSounds($('#lbody'));else sfx.win();countUp($('#lbody'));if(k===0&&mood!=='sad')confetti();const c=$('#openCertNow');if(c)c.onclick=()=>openCert(L.ui);
    /* Laboratuvara geç: ödüller yukarıda kaydedildi; dersi kapat, ders sonu akışını (ankaAfterLesson) çalıştır, deneye git */
    const lb=$('#goLab');if(lb)lb.onclick=()=>{const id=lb.dataset.lab;sfx.tap();closeLesson();location.hash='#lab-'+id;if(typeof ankaAfterLesson==='function')ankaAfterLesson()}};
  L.endStep=()=>{if(typeof dsxStop==='function')dsxStop();k++;if(k<steps.length)show();else{closeLesson();if(location.hash==='#yuva'&&typeof renderNest==='function')renderNest();if(typeof ankaAfterLesson==='function')ankaAfterLesson()}};
  show();
}

/* ================= GÖREVLER ================= */
function questRows(compact,noGoal){return quests().filter(q=>!(noGoal&&q.id==='xp')).map(q=>{const v=Math.min(q.n,S.day[q.f]||0),done=!!S.day.claimed[q.id];
  if(compact)return `<div><span>${esc(q.name)}</span><div class="bar"><i style="width:${v/q.n*100}%"></i><span>${v} / ${q.n}</span></div></div>`;
  return `<div class="q ${done?'done':''}"><div class="qi">${ic(q.icon,24)}</div><div ${q.f==='xp'?'data-dp role="button" tabindex="0"':''}><b>${esc(q.name)}</b><div class="bar"><i style="width:${v/q.n*100}%;${done?'background:var(--olive)':''}"></i><span>${v} / ${q.n}</span></div></div><span class="rw">${done?ic('check',22):fi('gem',18)+q.gems}</span></div>`}).join('')}
function hoursLeft(){const n=new Date(),m=new Date(n);m.setHours(24,0,0,0);const h=Math.floor((m-n)/36e5),mi=Math.floor((m-n)%36e5/6e4);return h>0?h+' saat':mi+' dakika'}
/* Görevler sayfası: Atölye gibi renkli kartlar. İçerik aynı: günlük hedef + iki dönen görev. */
const GQ_ART={
 lessons:['#5B9DB5','<rect x="8" y="26" width="28" height="9" rx="2" fill="#A3461F"/><rect x="11" y="17" width="26" height="9" rx="2" fill="#EBC27A"/><rect x="7" y="8" width="27" height="9" rx="2" fill="#FBF6EA"/>'],
 lab:['#4B5A3A','<path d="M15 6h14M17 6v10L9 32a3 3 0 0 0 2.7 4.4h20.6A3 3 0 0 0 35 32L27 16V6" fill="#BFE0EA"/><path d="M12.5 26h19l3 6a3 3 0 0 1-2.7 4.4H11.7A3 3 0 0 1 9 32z" fill="#D9822B"/>'],
 combo:['#D9822B','<path d="M25 4 11 25h10l-3 15 15-22H23z" fill="#EBC27A"/>'],
 perfect:['#A3461F','<circle cx="22" cy="22" r="15" fill="#FBF6EA"/><circle cx="22" cy="22" r="9" fill="#EBC27A"/><circle cx="22" cy="22" r="3.5" fill="#A3461F"/>'],
 robot:['#6F3420','<path d="M22 7v6" fill="none"/><circle cx="22" cy="6" r="3" fill="#EBC27A"/><rect x="9" y="13" width="26" height="22" rx="5" fill="#8C979C"/><circle cx="17" cy="23" r="3" fill="#2F2E24"/><circle cx="27" cy="23" r="3" fill="#2F2E24"/><path d="M16 30h12" fill="none"/>']
};
const gqArt=f=>{const a=GQ_ART[f]||GQ_ART.lessons;return [a[0],`<svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true" stroke="#2F2E24" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${a[1]}</svg>`]};
const gqGem=s=>`<span class="gq-gemi">${fi('gem',s)}</span>`;
function gqTip(q){const r=Math.max(1,q.n-Math.min(q.n,S.day[q.f]||0));
  return {xp:r+' DP daha, hedef tamam!',lessons:(r===1?'Bir':r)+' ders daha, görev tamam!',lab:'Laboratuvarda '+r+' görev daha!',robot:'Robotu '+r+' kez daha yıldıza ulaştır!',combo:'Arka arkaya doğru bil, seriyi yakala!',perfect:'Hatasız bir ders, görev tamam!'}[q.f]||'Hadi, az kaldı!'}
function renderQuests(){
  const qs=quests(),isD=q=>!!S.day.claimed[q.id],done=qs.filter(isD).length,all=done===qs.length;
  const gems=qs.reduce((n,q)=>n+q.gems,0),rem=qs.filter(q=>!isD(q)).reduce((n,q)=>n+q.gems,0),left=hoursLeft();
  let h=`<div class="gq"><div class="atl-head"><div><h1>Görevler</h1><p class="sub">Görevleri bitir, mozaik taşı kazan.</p></div><span class="gq-time">${ic('timer',18)} ${all?'Yenisi '+left+' sonra':left+' kaldı'}</span></div>`;
  if(all){
    h+=`<div class="gq-win">${'<i></i>'.repeat(6)}${anka('cheer',130,undefined,'act-jump')}<h2>Bugün hepsi tamam!</h2><p>Anka seninle gurur duyuyor.</p><span class="gq-chip big">${gqGem(22)} +${gems} taş</span></div>
    <div class="gq-mini">${qs.map(q=>{const [c,svg]=q.id==='xp'?['#D9822B',gqArt('combo')[1]]:gqArt(q.f);return `<div class="gq-mrow"><span class="gq-art sm" style="background:${c}">${svg}</span><b>${esc(q.name)}</b><span class="gq-ok sm" aria-label="Tamamlandı">${ic('check',18)}</span></div>`}).join('')}</div>
    <a class="b3 gq-go" href="#ogren">Öğrenmeye devam</a>`;
  }else{
    const g=qs[0],gv=Math.min(g.n,S.day.xp||0),gd=isD(g),C=238.8,dash=(gv/g.n*C).toFixed(1);
    h+=`<div class="gq-sum"><div class="gq-st"><span class="gq-lbl">BUGÜN</span><div class="gq-cnt">${done} <small>/ ${qs.length} görev</small></div>
      <div class="gq-seg">${qs.map(q=>`<i class="${isD(q)?'on':''}"></i>`).join('')}</div>
      <p class="gq-wait">${gqGem(16)} ${rem===gems?'Bugün '+gems+' taş seni bekliyor':rem+' taş daha seni bekliyor'}</p></div>${anka('cheer',96,undefined,'act-jump')}</div>
    <h2 class="gq-h">Günlük hedef</h2>
    <div class="gq-goal${gd?' done':''}"><div class="gq-ring"><svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="38" class="gq-rt"/><circle cx="48" cy="48" r="38" class="gq-rp" stroke-dasharray="${dash} ${C}" transform="rotate(-90 48 48)"/><path d="M50 22 40 50h8l-4 22 14-30h-9z" class="gq-rb"/></svg></div>
      <div class="gq-gt"><b>${esc(g.name)}</b><div class="gq-num" data-dp role="button" tabindex="0" aria-label="DP: açıklama">${gv}<small> / ${g.n}</small></div>
      <div class="gq-row">${gd?`<span class="gq-chip">${ic('check',14)} Tamam</span>`:`<span class="gq-chip">${gqGem(14)} +${g.gems}</span>`}<button type="button" class="gq-chg" id="gqChg" aria-expanded="false" aria-controls="gqPick">Hedefi değiştir</button></div>
      <div class="gq-pick" id="gqPick" hidden>${[10,20,30,50].map(v=>`<button type="button" data-v="${v}" aria-pressed="${S.goal===v}">${v} DP</button>`).join('')}</div></div></div>
    <h2 class="gq-h">Bugünün görevleri</h2><div class="gq-list">`;
    qs.slice(1).forEach(q=>{const v=Math.min(q.n,S.day[q.f]||0),d=isD(q),[c,svg]=gqArt(q.f);
      h+=`<div class="gq-card${d?' done':''}"><span class="gq-art" style="background:${d?'var(--gq-dk)':c}">${svg}</span><div class="gq-ct"><b>${esc(q.name)}</b>${d?`<small>Tamamlandı · ${q.gems} taş alındı</small>`:`<div class="gq-bar" role="img" aria-label="${v} / ${q.n}"><i style="width:${v/q.n*100}%"></i><span>${v} / ${q.n}</span></div>`}</div>${d?`<span class="gq-ok" aria-label="Tamamlandı">${ic('check',22)}</span>`:`<span class="gq-rw">${gqGem(26)}<b>+${q.gems}</b></span>`}</div>`});
    const nx=qs.slice(1).find(q=>!isD(q))||g;
    h+=`</div><div class="atl-anka">${anka('wave',96)}<p class="atl-bub">${esc(gqTip(nx))}</p></div>`;
  }
  h+=`<p class="gq-foot">Görevler her gece yenilenir.</p></div>`;
  $('#pgQuests').innerHTML=h;
  const cb=$('#gqChg'),pk=$('#gqPick');
  if(cb&&pk){cb.onclick=()=>{pk.hidden=!pk.hidden;cb.setAttribute('aria-expanded',String(!pk.hidden));sfx.tap()};
    pk.onclick=e=>{const b=e.target.closest('button');if(!b)return;S.goal=+b.dataset.v;save();renderStats();renderQuests();toast('Günlük hedefin artık '+S.goal+' DP.')}}
}

/* ================= ATÖLYE ================= */
function dailyPuzzle(){return DAILY[dayNum(dkey())%DAILY.length]}
function renderHub(){
  const anyDone=ALL_LESSONS.some(l=>S.done[l.id]),nWrong=wrongLeft(),oldTopics=archivedWrongLessons().length,dDone=!!S.dailyDone[dkey()];
  const drawn=Object.keys(S.draw).length,gl=GLOSS.filter(g=>glossOpen(g)).length;
  const gm=(id,href,col,icon,t,sub,dis)=>(href?'<a href="'+href+'"':'<button type="button" id="'+id+'"'+(dis?' disabled':''))+' class="gmc"><span class="gmc-i" style="background:'+col+'">'+ic(icon,26)+'</span><span><b>'+t+'</b><small>'+sub+'</small></span></'+(href?'a':'button')+'>';
  $('#pgHub').innerHTML='<div class="atl-head"><div><h1>Atölye ve Laboratuvar</h1><p class="sub">Bir deneye dokun, dene ve yıldız topla.</p></div><span class="atl-stars">'+STAR(20)+' '+labAllStars()+' yıldız</span></div>'
  +dailyFactCard()
  +labStations()
  +'<div class="atl-anka">'+anka('happy',96,undefined,'act-jump')+'<p class="atl-bub">'+esc(labNextTip())+'</p></div>'
  +'<h2 class="atl-h2">Oyunlar ve tekrar</h2><p class="sub atl-sub">Kısa oyunlarla öğrendiklerini pekiştir.</p>'
  +'<div class="gmg">'
  +gm('','#yuva','var(--terra)','egg','Anka ile oyna','Top Yakala, Mısır Topla ve Hafıza')
  +gm('hDaily','','var(--ember)','puzzle','Günün bulmacası',dDone?'Bugün çözüldü':'Robot bulmacasını çöz · +15 taş')
  +gm('','#cizim','var(--terra)','pen','Robotla çiz','Komutlarla şekil çiz · '+drawn+' / '+CHAL.length)
  +gm('hSpeed','','var(--olive)','timer','Hızlı tur',anyDone?'60 saniyede hızlı sorular · Rekor: '+S.speedBest:'Önce bir ders bitir',!anyDone)
  +gm('hWrong','','var(--garnet)','bug','Hata avı',nWrong?'Yanlışlarını çöz · '+nWrong+' soru':'Kaçan hata yok',!nWrong)
  +gm('hPract','','var(--rust)','loop','Karışık tekrar',anyDone?'Karışık sorularla +1 kalp kazan':'Önce bir ders bitir',!anyDone)
  +(oldTopics?gm('hOldWrong','','var(--olive)','loop','Eski konuları pekiştir',oldTopics+' eski hata konusu · güncel oyunlar'):'')
  +gm('','#sozluk','var(--olive-deep)','book','Sözlük','Kelimelere göz at · '+gl+' / '+GLOSS.length)
  +'</div>';
  $('#hDaily').onclick=()=>startMode('daily');
  $('#hSpeed').onclick=()=>startMode('speed');
  $('#hWrong').onclick=()=>startMode('mistakes');
  $('#hPract').onclick=()=>startMode('practice');
  const oldReview=$('#hOldWrong');if(oldReview)oldReview.onclick=()=>startMode('practice',{archive:true});
  $$('#pgHub .stn.locked').forEach(a=>a.onclick=e=>{e.preventDefault();sfx.bad();toast('Bu deney kilitli. Önce diğer deneylerden birini dene.')});
}
const glossOpen=g=>{const u=U[g.u],fu=fieldUnits(u.field),k=fu.findIndex(x=>x.ui===g.u);return k<=0||u.lessons.some(l=>S.done[l.id])||fu[k-1].u.lessons.every(l=>S.done[l.id])};
function renderGloss(){
  const term=(g,ui)=>{const op=glossOpen(g);
    return `<div class="card term ${op?'':'locked'}"><h3>${op?esc(g.t):'???'}${op?spkBtn(g.t+'. '+g.d):`<span style="color:var(--muted)">${ic('lock',20)}</span>`}</h3><p>${op?esc(g.d):'Bu kelime '+esc(U[ui].title)+' ünitesinde açılacak.'}</p>${op&&g.c?`<pre class="code">${hl(g.c)}</pre>`:''}</div>`};
  const fs=[curField()].concat(FIELDS.map(f=>f.id).filter(f=>f!==curField()));
  $('#pgGloss').innerHTML=`<p><a href="#atolye" style="text-decoration:none;font-weight:800">← Atölye</a></p><h1 style="font-size:2.2rem;margin:8px 0 6px">Sözlük</h1><p class="sub">Kilitli kelimeler, o üniteye gelince açılır.</p>
  ${fs.map(fid=>{const f=fieldOf(fid);return `<h2 class="gl-f">${ic(f.icon,24)} ${esc(f.title)}</h2>`+fieldUnits(fid).map(({u,ui})=>{const gs=GLOSS.filter(g=>g.u===ui);if(!gs.length)return'';
    return `<div class="sec-h">${unitNo(ui)}. ${esc(u.title)}</div><div class="gloss">${gs.map(g=>term(g,ui)).join('')}</div>`}).join('')}).join('')}`;
}

/* ---------- Çizim atölyesi (kalemli robot) ---------- */
let DR={ch:0,prog:[],target:null,running:false,segs:[],tx:0,ty:0,th:0,pen:true,col:0,advanced:false,sel:null};
function drawDefaults(c=CHAL[DR.ch]){
  const blocks=c.prog?.[0]?.kids||[],f=blocks.find(b=>b.t==='f'),r=blocks.find(b=>b.t==='r'||b.t==='l');
  return {step:f?.n||50,turn:r?.n||90,rep:c.prog?.[0]?.n||4}
}
function newBlk(t){const d=drawDefaults();return t==='rep'?{t,n:d.rep,kids:[]}:t==='f'?{t,n:d.step}:t==='r'||t==='l'?{t,n:d.turn}:t==='c'?{t,n:0}:{t}}
function flatT(p,out=[]){for(const b of p){if(b.t==='rep'){for(let i=0;i<b.n;i++)flatT(b.kids,out)}else out.push(b);if(out.length>2000)break}return out}
function simT(prog,sx,sy){let x=sx,y=sy,h=0,pen=true,c=0;const segs=[];for(const b of flatT(prog)){
  if(b.t==='f'){const nx=x+Math.sin(h*Math.PI/180)*b.n,ny=y-Math.cos(h*Math.PI/180)*b.n;if(pen)segs.push([x,y,nx,ny,c]);x=nx;y=ny}
  else if(b.t==='r')h+=b.n;else if(b.t==='l')h-=b.n;else if(b.t==='c')c=b.n;else if(b.t==='u')pen=false;else if(b.t==='d')pen=true}return segs}
/* Bir kenarı 2 kısa komutla çizmek de tek uzun komutla aynı sonucu verir.
   Çizgilerin geometrik kapsamını iki yönde karşılaştır; fazladan çizilmiş yanlış kenar geçmez. */
function drawCovers(target,actual){
  const T=target.filter(s=>Math.hypot(s[2]-s[0],s[3]-s[1])>1),A=actual.filter(s=>Math.hypot(s[2]-s[0],s[3]-s[1])>1),eps=.8;
  if(!T.length||!A.length)return false;
  return T.every(s=>{const dx=s[2]-s[0],dy=s[3]-s[1],len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len;
    const parts=[];A.forEach(a=>{const x1=a[0]-s[0],y1=a[1]-s[1],x2=a[2]-s[0],y2=a[3]-s[1];
      if(Math.abs(x1*uy-y1*ux)>eps||Math.abs(x2*uy-y2*ux)>eps)return;
      const p=x1*ux+y1*uy,q=x2*ux+y2*uy,lo=Math.max(0,Math.min(p,q)),hi=Math.min(len,Math.max(p,q));
      if(hi>lo)parts.push([lo,hi])});
    parts.sort((a,b)=>a[0]-b[0]);let end=0;
    for(const [lo,hi] of parts){if(lo>end+eps)return false;end=Math.max(end,hi);if(end>=len-eps)return true}return false});
}
const sameDrawing=(a,b)=>drawCovers(a,b)&&drawCovers(b,a);
function drawOptionMarkup(){
  return CHAL.map((c,i)=>`<option value="${i}" ${i===DR.ch?'selected':''}>${S.draw[c.id]?'✓ ':''}${c.name}</option>`).join('')
}
function drawView(){
  // Tüm hedefi görünür tut. Serbest çizimde orijinal 300×300 alanı koru.
  const c=CHAL[DR.ch],points=(DR.previewTarget||DR.target)?.flatMap(s=>[[s[0],s[1]],[s[2],s[3]]])||[[0,0],[300,300]];
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]),m=25;
  const width=Math.max(150,Math.max(...xs)-Math.min(...xs)+2*m),height=Math.max(150,Math.max(...ys)-Math.min(...ys)+2*m);
  return {cx:(Math.max(...xs)+Math.min(...xs))/2,cy:(Math.max(...ys)+Math.min(...ys))/2,width,height}
}
function renderDraw(){
  document.body.classList.add('in-draw');
  const c=CHAL[DR.ch],d=drawDefaults(c);
  DR.runId=(DR.runId||0)+1;DR.running=false;DR.advanced=!!c.free;DR.sel=null;DR.progress=-1;DR.result='';
  DR.target=c.free?null:simT(c.prog,c.sx,c.sy);DR.previewTarget=null;DR.view=drawView();
  $('#pgDraw').innerHTML=`
  <div class="rd-head"><a href="#atolye" class="rd-back" aria-label="Atölyeye dön"><span style="transform:rotate(-90deg)">${ic('arrowU',22)}</span></a><h1>Robotla çiz</h1><span class="rd-done">${ic('check',15)} ${CHAL.filter(x=>S.draw[x.id]).length}/${CHAL.length}</span></div>
  <div class="rd-select"><label for="drawChallenge">Görev</label><select id="drawChallenge">${drawOptionMarkup()}</select></div>
  <div class="draw rd-layout">
    <div class="rd-paper-col">
      <div class="draw-guide"><strong>${c.free?'Kendi desenini oluştur.':'Soluk şekli tamamla.'}</strong><button type="button" id="drawHint" aria-expanded="false">${ic('bulb',18)} İpucu</button><p id="rdHint" hidden>${esc(c.hint)}${c.free?'':` Her kenar ${d.step} birim.`}</p></div>
      <div class="cv"><canvas id="tcv" width="600" height="440" aria-label="Çizim alanı"></canvas></div>
      <p class="draw-scale">Her kare 10 birim. <span>${c.free?'':`Kenar: ${d.step} birim`}</span></p>
    </div>
    <div class="rd-controls">
      <p class="rd-command-label">Komut ekle</p>
      <div class="rd-palette" id="tpal">
        <button class="rd-key rd-turn" type="button" data-tadd="l">${ic('rotL',24)}<b>Sola dön</b><small>${d.turn}°</small></button>
        <button class="rd-key rd-forward" type="button" data-tadd="f">${ic('arrowU',24)}<b>İleri</b><small>${d.step} birim</small></button>
        <button class="rd-key rd-turn" type="button" data-tadd="r">${ic('rotR',24)}<b>Sağa dön</b><small>${d.turn}°</small></button>
      </div>
      <div class="rd-sequence-head"><b>Komutların</b><button type="button" id="tundo" aria-label="Son komutu geri al">${ic('rotL',17)}<span>Geri al</span></button><button type="button" class="rd-reset" id="tclear" aria-label="Komutları temizle">${ic('trash',17)}<span>Sil</span></button></div>
      <div class="rd-prog" id="tprog" aria-label="Komut sırası"></div>
      <div class="rd-feedback" hidden><p id="tres" class="rd-result" role="status" aria-live="polite"></p><div id="rdReward" hidden></div></div>
      <div class="rd-run-row"><button class="b3 rd-run" type="button" id="trun">${ic('play',19)} Çiz</button><button class="b3 ghost" type="button" id="tstop" hidden>Durdur</button><button class="b3 ghost" type="button" id="tnext" hidden>Sonraki şekil <span style="transform:rotate(90deg)">${ic('arrowU',18)}</span></button></div>
      <details class="rd-more" id="tmore" ${DR.advanced?'open':''}><summary>Daha fazla komut</summary>
        <div class="rd-extra"><button type="button" data-tadd="rep">${ic('loop',18)} Tekrarla</button><button type="button" data-tadd="c">${ic('pen',18)} Renk</button><button type="button" data-tadd="u">${ic('penOff',18)} Kalemi kaldır</button><button type="button" data-tadd="d">${ic('pen',18)} Kalemi indir</button></div>
        <p id="ttip"></p><div id="tedit" class="rd-edit"></div>
      </details>
      <div id="rdSaveActions"></div>
    </div>
  </div>`;
  $('#drawChallenge').onchange=e=>changeDrawChallenge(+e.target.value);
  $('#tmore').addEventListener('toggle',()=>{if(page!=='cizim'||DR.running)return;DR.advanced=$('#tmore').open;if(!DR.advanced)DR.sel=null;drawTProg()});
  resetCanvas();drawTProg();
}
function changeDrawChallenge(i){if(!CHAL[i])return;DR.ch=i;DR.prog=[];DR.sel=null;renderDraw()}
function tTarget(){return DR.sel!=null&&DR.prog[DR.sel]&&DR.prog[DR.sel].t==='rep'?DR.prog[DR.sel].kids:DR.prog}
function tbHTML(b,path){
  const label={f:'İleri',r:'Sağa dön',l:'Sola dön',c:'Renk',u:'Kalemi kaldır',d:'Kalemi indir',rep:'Tekrarla'}[b.t];
  const val=b.t==='f'?b.n+' birim':b.t==='r'||b.t==='l'?b.n+'°':b.t==='rep'?b.n+' kez':b.t==='c'?`<span class="swatch" style="background:${PENC[b.n]}"></span>`:'';
  const ctl=(b.t==='u'||b.t==='d')?'':`<button type="button" data-tv="-1" data-p="${path}" aria-label="Azalt">−</button><span class="v">${val}</span><button type="button" data-tv="1" data-p="${path}" aria-label="Artır">+</button>`;
  const row=b.t==='rep'?`<div class="tb">${ctl.replace(val,b.n)}<span>kez tekrarla</span><span class="sp"></span><button type="button" data-tdel="${path}" aria-label="Sil">${ic('x',14)}</button></div>`
    :`<div class="tb ${b.t}">${label}<span class="sp"></span>${ctl}<button type="button" data-tdel="${path}" aria-label="Sil">${ic('x',14)}</button></div>`;
  if(b.t!=='rep')return row;
  const i=+path;return `<div class="tloop ${DR.sel===i?'target':''}" data-tsel="${i}">${row}<div class="tbody">${b.kids.map((k,j)=>tbHTML(k,i+'.'+j)).join('')||'<p class="ph">Döngünün içi boş.</p>'}</div></div>`;
}
function drawChip(b,i){
  const label={f:'İleri',r:'Sağa dön',l:'Sola dön',c:'Renk',u:'Kalemi kaldır',d:'Kalemi indir',rep:'Tekrarla'}[b.t];
  const icon={f:'arrowU',r:'rotR',l:'rotL',c:'pen',u:'penOff',d:'pen',rep:'loop'}[b.t];
  const val=b.t==='f'?b.n+' birim':b.t==='r'||b.t==='l'?b.n+'°':b.t==='rep'?b.n+' kez':b.t==='c'?'<span class="swatch" style="background:'+PENC[b.n]+'"></span>':'';
  const title=b.t==='rep'?label+' '+b.n+' kez: '+b.kids.map(k=>k.t==='f'?'İleri '+k.n+' birim':k.t==='r'?'Sağa '+k.n+'°':k.t==='l'?'Sola '+k.n+'°':k.t).join(', '):label;
  return `<div class="rd-chip ${b.t}" data-rd-index="${i}" title="${esc(title)}" aria-label="${esc(title)}${b.t==='rep'?'': ' '+(typeof b.n==='number'?b.n:'') }">${ic(icon,18)}<small>${val||label}</small>${b.t==='rep'?'<span class="rd-chip-kids">'+b.kids.length+' komut</span>':''}</div>`
}
function drawTProg(){
  const q=$('#tprog');if(!q)return;
  q.innerHTML=DR.prog.map(drawChip).join('')||'<p class="rd-empty">Oklarla komut ekle.</p>';
  q.scrollLeft=q.scrollWidth;
  const tgt=DR.sel!=null&&DR.prog[DR.sel],edit=$('#tedit');
  if(edit){edit.innerHTML=DR.prog.map((b,i)=>tbHTML(b,String(i))).join('')||'<p class="cnt">Önce komut ekle.</p>'}
  $('#ttip').textContent=tgt?'Seçili tekrarın içine komut ekliyorsun. Çıkmak için başlığına dokun.':'Uzaklık, açı ve tekrar sayısını buradan ayarlayabilirsin.';
  drawControls();
}
function drawControls(){
  if(!$('#trun'))return;
  const has=flatT(DR.prog).length>0;
  $('#trun').disabled=DR.running||!has;$('#trun').hidden=DR.running;
  $('#tstop').hidden=!DR.running;
  $('#tundo').disabled=DR.running||!DR.prog.length;
  $('#tclear').disabled=DR.running||(!DR.prog.length&&!DR.segs.length);
  $$('#pgDraw [data-tadd],#pgDraw [data-tv],#pgDraw [data-tdel]').forEach(b=>b.disabled=DR.running);
  const saveButton=$('#galAdd');if(saveButton){saveButton.disabled=DR.running||!DR.segs.length;saveButton.hidden=!DR.segs.length||DR.running;}
}
function drawHighlight(index){
  if(DR.progress===index)return;DR.progress=index;
  $$('#tprog .rd-chip').forEach(el=>el.classList.toggle('rd-current',+el.dataset.rdIndex===index));
  const node=$('#tprog .rd-current'),q=$('#tprog');if(node&&q){if(node.offsetLeft<q.scrollLeft)q.scrollLeft=node.offsetLeft;else if(node.offsetLeft+node.offsetWidth>q.scrollLeft+q.clientWidth)q.scrollLeft=node.offsetLeft+node.offsetWidth-q.clientWidth}
}
function drawResult(text='',tone=''){
  DR.result=tone;
  const p=$('#tres');if(p){p.textContent=text;p.dataset.tone=tone;p.style.color='';p.parentElement.hidden=!text}
  const next=$('#tnext');if(next)next.hidden=tone!=='good'||DR.ch>=CHAL.length-1;
  const reward=$('#rdReward');if(reward){reward.hidden=true;reward.textContent=''}
  if(tone==='good'||tone==='bad')drawEnsureVisible()
}
function drawEnsureVisible(){
  // Alt menü ekran üzerinde durur; sonuç ve sonraki adımı onun arkasında bırakma.
  const main=$('#main'),nav=$('#tabNav'),row=$('#pgDraw .rd-run-row');
  if(main&&nav&&row&&nav.getClientRects().length){
    const off=row.getBoundingClientRect().bottom-nav.getBoundingClientRect().top+8;
    if(off>0)main.scrollTop+=off;
  }
}
function drawReward(html){
  const reward=$('#rdReward');if(!reward)return;
  reward.innerHTML=html;reward.hidden=false;drawEnsureVisible()
}
function drawEdited(){drawResult();resetCanvas();drawTProg()}
function getBlk(path){const p=path.split('.').map(Number);return p.length===1?[DR.prog,p[0]]:[DR.prog[p[0]].kids,p[1]]}
function resetCanvas(){const c=CHAL[DR.ch];DR.segs=[];DR.tx=c.sx;DR.ty=c.sy;DR.th=0;DR.pen=true;DR.col=0;DR.previewTarget=null;DR.view=drawView();paintT()}
function paintT(partial){
  const cv=$('#tcv');if(!cv)return;const x=cv.getContext('2d'),W=cv.width,H=cv.height,v=DR.view||drawView();
  // Kamerayı hedefe kilitle; robot yanlış yönde giderse çizim alanı onu takip eder.
  const ext=DR.segs.concat(partial?[partial]:[]).flatMap(s=>[[s[0],s[1]],[s[2],s[3]]]);ext.push([DR.tx,DR.ty]);
  const x0=Math.min(v.cx-v.width/2,...ext.map(p=>p[0]-13)),x1=Math.max(v.cx+v.width/2,...ext.map(p=>p[0]+13));
  const y0=Math.min(v.cy-v.height/2,...ext.map(p=>p[1]-13)),y1=Math.max(v.cy+v.height/2,...ext.map(p=>p[1]+13));
  const cx=(x0+x1)/2,cy=(y0+y1)/2;
  const k=Math.min(W/(x1-x0),H/(y1-y0),(W/2-44)/Math.max(1,Math.abs(DR.tx-cx)),(H/2-44)/Math.max(1,Math.abs(DR.ty-cy)));
  x.setTransform(1,0,0,1,0,0);x.fillStyle='#F5E9CD';x.fillRect(0,0,W,H);
  x.setTransform(k,0,0,k,W/2-cx*k,H/2-cy*k);
  const left=cx-W/2/k,right=cx+W/2/k,top=cy-H/2/k,bottom=cy+H/2/k;
  // Çok uzak serbest çizimlerde binlerce ızgara çizgisi çizme.
  const stride=Math.max(10,Math.ceil(Math.max(right-left,bottom-top)/1000)*10);
  const scaleText=$('#pgDraw .draw-scale');if(scaleText&&scaleText.firstChild&&scaleText.firstChild.nodeType===3){const label='Her kare '+stride+' birim. ';if(scaleText.firstChild.nodeValue!==label)scaleText.firstChild.nodeValue=label}
  x.strokeStyle='#CDBB95';x.lineWidth=.7/k;
  x.beginPath();for(let i=Math.floor(left/stride)*stride;i<right;i+=stride){x.moveTo(i,top);x.lineTo(i,bottom)}for(let i=Math.floor(top/stride)*stride;i<bottom;i+=stride){x.moveTo(left,i);x.lineTo(right,i)}x.stroke();
  const guide=DR.previewTarget||DR.target;
  if(guide){
    x.strokeStyle='#8F927A';x.globalAlpha=.55;x.lineWidth=8/k;x.lineCap='round';x.lineJoin='round';x.setLineDash([11/k,9/k]);
    x.beginPath();guide.forEach(s=>{x.moveTo(s[0],s[1]);x.lineTo(s[2],s[3])});x.stroke();x.setLineDash([]);x.globalAlpha=1;
  }
  const c=CHAL[DR.ch];x.lineWidth=2/k;x.strokeStyle='#A3461F';x.beginPath();x.arc(c.sx,c.sy,6/k,0,7);x.stroke();
  x.lineWidth=8/k;x.lineCap='round';
  DR.segs.concat(partial?[partial]:[]).forEach(s=>{x.strokeStyle=PENC[s[4]];x.beginPath();x.moveTo(s[0],s[1]);x.lineTo(s[2],s[3]);x.stroke()});
  // Tepeden görülen, kalemi ortada olan Anka'nın yeşil çizim robotu. Anten/ok yönünü gösterir.
  x.save();x.translate(DR.tx,DR.ty);x.scale(2.3/k,2.3/k);x.rotate(DR.th*Math.PI/180);
  x.strokeStyle='#2F2E24';x.lineWidth=1.7;
  x.fillStyle='#A39679';x.beginPath();x.ellipse(1,8,12,10,0,0,Math.PI*2);x.fill();
  x.fillStyle='#756C55';for(const q of [-11,7]){x.fillRect(q,-4,4,13);x.strokeRect(q,-4,4,13)}
  x.fillStyle='#687E50';x.beginPath();x.moveTo(-4,-10);x.lineTo(4,-10);x.quadraticCurveTo(9,-10,9,-5);x.lineTo(9,8);x.quadraticCurveTo(9,13,4,13);x.lineTo(-4,13);x.quadraticCurveTo(-9,13,-9,8);x.lineTo(-9,-5);x.quadraticCurveTo(-9,-10,-4,-10);x.closePath();x.fill();x.stroke();
  x.fillStyle='#EBC075';x.beginPath();x.arc(-3.5,-4,2.7,0,7);x.arc(3.5,-4,2.7,0,7);x.fill();
  x.fillStyle='#FBF6EA';x.beginPath();x.moveTo(0,-18);x.lineTo(-5,-11);x.lineTo(5,-11);x.closePath();x.fill();x.stroke();
  x.fillStyle=DR.pen?PENC[DR.col]:'#F5E9CD';x.strokeStyle='#2F2E24';x.beginPath();x.arc(0,4,3.5,0,7);x.fill();x.stroke();x.restore();
}
async function runT(){
  if(DR.running)return;
  const c=CHAL[DR.ch],ops=flatT(DR.prog);
  if(!ops.length)return;
  if(ops.length>200){drawResult('Komutlar çok uzun. Tekrar sayısını azalt.','bad');return}
  const myRun=DR.runId=(DR.runId||0)+1,active=()=>$('#tcv')&&DR.runId===myRun&&page==='cizim';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animate=async(dur,frame)=>{
    if(reduced){frame(1);return}
    const start=performance.now();
    await new Promise(resolve=>{const tick=t=>{if(!active()){resolve();return}const p=Math.min(1,(t-start)/dur);frame(p);if(p<1)requestAnimationFrame(tick);else resolve()};requestAnimationFrame(tick)})
  };
  DR.running=true;DR.progress=-1;resetCanvas();
  // Ayna görüntüsü eskiden de doğru sayılıyordu. O geçerli yolu seçen çocuğa
  // hedefi de aynı yöne yansıt; çizim ve soluk kılavuz çelişmesin.
  if(DR.target){const T=DR.target,M=T.map(s=>[2*c.sx-s[0],s[1],2*c.sx-s[2],s[3]]),preview=simT(DR.prog,c.sx,c.sy);
    if(!sameDrawing(preview,T)&&sameDrawing(preview,M)){DR.previewTarget=M;DR.view=drawView();paintT()}}
  drawResult('Çiziliyor…','info');drawControls();
  let index=0;
  for(const topBlock of DR.prog){
    if(!active())return;drawHighlight(index++);
    for(const b of flatT([topBlock])){
      if(!active())return;
      if(b.t==='f'){
        const sx=DR.tx,sy=DR.ty,nx=sx+Math.sin(DR.th*Math.PI/180)*b.n,ny=sy-Math.cos(DR.th*Math.PI/180)*b.n;
        await animate(Math.min(240,70+b.n),p=>{DR.tx=sx+(nx-sx)*p;DR.ty=sy+(ny-sy)*p;paintT(DR.pen?[sx,sy,DR.tx,DR.ty,DR.col]:null)});
        if(!active())return;
        if(DR.pen)DR.segs.push([sx,sy,nx,ny,DR.col]);DR.tx=nx;DR.ty=ny;
      }else if(b.t==='r'||b.t==='l'){
        const s=DR.th,e=s+(b.t==='r'?b.n:-b.n);
        await animate(105,p=>{DR.th=s+(e-s)*p;paintT()});if(!active())return;
      }else if(b.t==='c')DR.col=b.n;else if(b.t==='u')DR.pen=false;else if(b.t==='d')DR.pen=true;
      paintT();
    }
  }
  if(!active())return;
  // Son çizgi çizilmiş durumda: sonucu aynı animasyon karesinde göster.
  DR.running=false;drawHighlight(-1);drawControls();
  if(c.free){
    if(!DR.segs.length){drawResult('Çizgi çizmek için kalemi indirip ilerle.','bad');return}
    drawResult('Çizimin hazır!','good');
    if(!S.draw.serbest){S.draw.serbest=1;smallReward(5,0,'',drawReward)}
  }else{
    const T=DR.target,M=T.map(s=>[2*c.sx-s[0],s[1],2*c.sx-s[2],s[3]]);
    if(sameDrawing(DR.segs,T)||sameDrawing(DR.segs,M)){
      drawResult(c.name+' tamam!','good');sfx.win();
      if(!S.draw[c.id]){S.draw[c.id]=1;smallReward(10,10,'',drawReward)}
    }else{drawResult('Çizgiyi kontrol et ve tekrar dene.','bad');sfx.bad()}
  }
  const select=$('#drawChallenge');if(select){select.innerHTML=drawOptionMarkup();$('.rd-done').innerHTML=ic('check',15)+' '+CHAL.filter(c=>S.draw[c.id]).length+'/'+CHAL.length}
}
function cancelDraw(){
  if(!DR.running)return;
  DR.runId=(DR.runId||0)+1;DR.running=false;drawHighlight(-1);resetCanvas();drawResult();drawControls()
}
document.addEventListener('click',e=>{
  if(page!=='cizim')return;
  if(e.target.closest('#tstop')){cancelDraw();return}
  if(e.target.closest('#drawHint')){const hint=$('#rdHint');hint.hidden=!hint.hidden;$('#drawHint').setAttribute('aria-expanded',String(!hint.hidden));return}
  if(DR.running)return;
  if(e.target.closest('#tnext')){changeDrawChallenge(DR.ch+1);return}
  if(e.target.closest('#tundo')){const tgt=tTarget();if(tgt.length)tgt.pop();else if(DR.sel!=null){DR.prog.splice(DR.sel,1);DR.sel=null}drawEdited();return}
  const a=e.target.closest('[data-tadd]');if(a){
    const tgt=tTarget();if(flatT(DR.prog).length>=200||DR.prog.length>=40||tgt.length>=40){toast('Komut sayısı sınırına ulaştın.');return}
    if(a.dataset.tadd==='rep'&&tgt!==DR.prog){DR.prog.push(newBlk('rep'))}else tgt.push(newBlk(a.dataset.tadd));
    if(a.dataset.tadd==='rep')DR.sel=DR.prog.length-1;sfx.tap();drawEdited();return
  }
  const d=e.target.closest('[data-tdel]');if(d){const [arr,i]=getBlk(d.dataset.tdel);arr.splice(i,1);if(!d.dataset.tdel.includes('.')&&DR.sel!=null){if(+d.dataset.tdel===DR.sel)DR.sel=null;else if(+d.dataset.tdel<DR.sel)DR.sel--}drawEdited();return}
  const v=e.target.closest('[data-tv]');if(v){const [arr,i]=getBlk(v.dataset.p),b=arr[i],s=+v.dataset.tv;
    if(b.t==='f')b.n=Math.max(10,Math.min(200,b.n+s*10));
    else if(b.t==='r'||b.t==='l'){const k=ANG.indexOf(b.n);b.n=ANG[(k+s+ANG.length)%ANG.length]}
    else if(b.t==='rep')b.n=Math.max(2,Math.min(12,b.n+s));
    else if(b.t==='c')b.n=(b.n+s+PENC.length)%PENC.length;
    drawEdited();return}
  const sel=e.target.closest('[data-tsel]');if(sel&&!e.target.closest('button')){const i=+sel.dataset.tsel;DR.sel=DR.sel===i?null:i;drawTProg();return}
  if(e.target.closest('#trun'))runT();
  if(e.target.closest('#tclear')){DR.prog=[];DR.sel=null;drawEdited()}
});
addEventListener('hashchange',()=>{if(location.hash!=='#cizim'){document.body.classList.remove('in-draw');if(DR.running){DR.runId=(DR.runId||0)+1;DR.running=false}}});

/* ================= MAĞAZA ================= */
let SHOP_TAB='all';
function renderShop(){
  const TINTS={
    kalp:'rgba(201,74,60,.16)',koruyucu:'rgba(75,112,78,.18)',
    misir:'rgba(222,168,54,.18)',elma:'rgba(209,88,58,.16)',nar:'rgba(194,126,52,.18)',kunefe:'rgba(218,132,42,.18)',
    head:'rgba(163,92,54,.16)',face:'rgba(62,118,148,.16)',neck:'rgba(122,90,152,.16)'
  };
  const tabs=[['all','Tümü'],['food','Mutfak'],['cos','Dolap'],['boost','Güçler']];
  const secs=[
    {k:'boost',t:'Güçlendirmeler',items:SHOP.filter(i=>!i.cos&&!i.food)},
    {k:'food',t:"Anka'nın mutfağı",items:SHOP.filter(i=>i.food)},
    {k:'cos',t:"Anka'nın dolabı",items:SHOP.filter(i=>i.cos)}
  ].filter(sec=>SHOP_TAB==='all'||SHOP_TAB===sec.k);
  $('#pgShop').innerHTML=`<div class="sh-head"><h1>Mağaza</h1><span class="sh-bal">${fi('gem',18)}<b>${S.gems}</b></span></div>
  <div class="sh-tabs" role="tablist">${tabs.map(([k,l])=>`<button type="button" class="sh-tab" data-stab="${k}" role="tab" aria-selected="${SHOP_TAB===k}">${l}</button>`).join('')}</div>
  <a class="sh-nest" href="#yuva">${anka(petMood(),48)}<span><b>Anka'nın yuvası</b><small>Aldığın yiyecek ve aksesuarlar orada</small></span><em>Git →</em></a>
  ${secs.map(sec=>`${SHOP_TAB==='all'?`<div class="sec-h">${sec.t}</div>`:''}<div class="shop2">${sec.items.map(item).join('')}</div>`).join('')}`;
  function item(i){
    const on=i.cos&&S.owned[i.id]&&S.wear[i.slot]===i.id;
    const full=(i.id==='kalp'&&S.hearts>=5)||(i.id==='koruyucu'&&S.freeze>=2);
    let btn;
    if(i.cos&&S.owned[i.id]){btn=`<button class="b3 sm wide ${on?'ghost':'olive'}" type="button" data-eq="${i.id}" aria-pressed="${on}">${on?'Çıkar':'Giydir'}</button>`}
    else if(i.cos){btn=`<button class="b3 sm wide ghost" type="button" data-pre="${i.id}">Ön izleme <span class="price">${fi('gem',15)}${i.price}</span></button>`}
    else{const dis=S.gems<i.price||full;
      btn=`<button class="b3 sm wide ember" type="button" data-buy="${i.id}" ${dis?'disabled':''}>${full?'Dolu':`<span class="price">${fi('gem',15)}${i.price}</span>`}</button>`}
    const tag=i.id==='koruyucu'?`${S.freeze}/2`:i.id==='kalp'?`${S.hearts}/5`:i.food?`${S.pet.inv[i.id]||0} adet`:i.cos?(on?'Takılı':S.owned[i.id]?'Dolapta':SLOTS[i.slot]):'';
    const pic=i.id==='kalp'?`<span style="color:#E05A47">${fi('heart',48)}</span>`:i.id==='koruyucu'?`<span style="color:#5B8E62">${ic('snow',44)}</span>`:i.food?foodIcon(i.id,58):anka('happy',70,i.id);
    const tint=TINTS[i.id]||TINTS[i.slot]||'rgba(163,70,31,.12)';
    return `<div class="scard2 ${on?'equipped':''}"><div class="sc-stage" style="--st:${tint}">${tag?`<span class="sc-tag">${tag}</span>`:''}${pic}</div><div class="sc-body"><b>${i.name}</b><p>${i.desc}</p>${btn}</div></div>`}
}
$('#pgShop').addEventListener('click',e=>{
  const tb=e.target.closest('[data-stab]');
  if(tb){SHOP_TAB=tb.dataset.stab;sfx.tap();renderShop();return}
  const pr=e.target.closest('[data-pre]');
  if(pr){const i=SHOP.find(x=>x.id===pr.dataset.pre&&x.cos);if(!i)return;
    const acc=['neck','face','head'].map(k=>k===i.slot?i.id:S.wear[k]).filter(Boolean);
    openModal(`<div class="shop-preview">${anka('happy',150,acc)}</div><h2>${esc(i.name)}</h2><p>${esc(i.desc)}</p><p>Ön izleme ücretsiz. Satın alırsan <b>${i.price} mozaik taşı</b> harcanır.</p><button class="b3 ember" type="button" id="shopConfirm" ${S.gems<i.price||S.owned[i.id]?'disabled':''}>Satın al · ${i.price} taş</button><button class="b3 ghost" type="button" id="shopCancel">Vazgeç</button>`);
    $('#shopCancel').onclick=closeModal;$('#shopConfirm').onclick=()=>{const b=$('#shopConfirm');if(b.disabled||S.owned[i.id]||S.gems<i.price)return;b.disabled=true;if(buyItem(i.id)){closeModal();renderAll()}else b.disabled=false};return}
  const b=e.target.closest('[data-buy]'),q=e.target.closest('[data-eq]');
  if(b){const i=SHOP.find(x=>x.id===b.dataset.buy);if(S.gems<i.price)return;
    if(i.id==='kalp'||i.id==='koruyucu'){S.gems-=i.price;if(i.id==='kalp'){S.hearts=5;S.heartAt=null}else S.freeze++;save();sfx.coin();toast(fi('gem',20)+' '+i.name+' alındı!')}
    else buyItem(i.id);
    renderAll()}
  if(q){const i=SHOP.find(x=>x.id===q.dataset.eq);S.wear[i.slot]=S.wear[i.slot]===i.id?null:i.id;save();sfx.tap();renderAll()}
});

/* ================= ROZETLER, SERTİFİKA, PROFİL ================= */
const BADGES=[
 {id:'ilk',name:'İlk Adım',desc:'İlk dersini bitir.',icon:'star',t:()=>S.lessons>=1},
 {id:'seri3',name:'Ateş Yaktın',desc:'3 günlük seri yap.',icon:'bolt',t:()=>S.best>=3},
 {id:'seri7',name:'Sönmeyen Kıvılcım',desc:'7 günlük seri yap.',icon:'bolt',t:()=>S.best>=7},
 {id:'xp100',name:'100 DP',desc:'Toplam 100 DP topla.',icon:'target',t:()=>S.xp>=100},
 {id:'xp500',name:'500 DP',desc:'Toplam 500 DP topla.',icon:'target',t:()=>S.xp>=500},
 {id:'kusur',name:'Kusursuz',desc:'Bir dersi hiç hata yapmadan bitir.',icon:'target2',t:()=>S.day.perfect>0},
 {id:'u1',name:UNIT_BADGE[0],desc:'Algoritma ünitesini bitir.',icon:'split',t:()=>unitDone(0)},
 {id:'u2',name:UNIT_BADGE[1],desc:'Döngüler ünitesini bitir.',icon:'loop',t:()=>unitDone(1)},
 {id:'u3',name:UNIT_BADGE[2],desc:'Koşullar ünitesini bitir.',icon:'split',t:()=>unitDone(2)},
 {id:'u4',name:UNIT_BADGE[3],desc:'Değişkenler ünitesini bitir.',icon:'box',t:()=>unitDone(3)},
 {id:'u5',name:UNIT_BADGE[4],desc:'Python ünitesini bitir.',icon:'code',t:()=>unitDone(4)},
 {id:'kupa',name:'Kupa Avcısı',desc:'Bir kupa sınavını geç.',icon:'trophy',t:()=>Object.keys(S.trophies).length>0},
 {id:'ressam',name:'Kod Ressamı',desc:'Çizim atölyesinde 3 şekil çiz.',icon:'pen',t:()=>CHAL.filter(c=>!c.free&&S.draw[c.id]).length>=3},
 {id:'hizli',name:'Şimşek',desc:'Hızlı turda 10 doğru yap.',icon:'timer',t:()=>S.speedBest>=10},
 {id:'bulmaca',name:'Bulmaca Kurdu',desc:'Günün bulmacasını çöz.',icon:'puzzle',t:()=>Object.keys(S.dailyDone).length>0},
 {id:'brans',name:'Çok Yönlü Mühendis',desc:'Yazılım, Mekanik ve Elektronik alanlarının her birinden bir ders bitir.',icon:'tools',t:()=>['yazilim','mekanik','elektronik'].every(f=>ALL_LESSONS.some(l=>l.field===f&&S.done[l.id]))},
 {id:'lab',name:'Laboratuvar Kâşifi',desc:'Laboratuvarda bir deney oyununun ilk bölümünü bitir.',icon:'flask',t:()=>labDoneCount()>=1},
 {id:'bilimci',name:'Genç Bilim İnsanı',desc:'Bütün deney oyunlarında en az bir bölüm bitir.',icon:'eye',t:()=>EXPS.every(x=>labExpDone(x.id)>0)},
 {id:'labusta',name:'Laboratuvar Ustası',desc:'Laboratuvardaki bütün bölümleri bitir.',icon:'trophy',t:()=>labDoneCount()>=labTotal()},
 {id:'defter',name:'Üç Yıldız',desc:'Bir deney bölümünü üç yıldızla bitir.',icon:'star',t:()=>Object.values(S.lab.st||{}).some(v=>v>=3)}
];
const badgeSet=()=>new Set(BADGES.filter(b=>S.badges[b.id]||b.t()).map(b=>b.id));
function openCert(ui){
  const d=(S.trophies[ui]||dkey()).split('-').reverse().join('.');
  openModal(`<div class="certbox" id="certPrint"><img src="img/logo.png" alt="Antioch Rising logosu"><span class="lbl" style="color:#4B5A3A">#BİLİMKIVILCIMI · BAŞARI BELGESİ</span><h2>${UNIT_BADGE[ui]}</h2>
    <p>Bu belge</p><div class="nm">${esc(S.name||'Genç Mühendis')}</div><p>adlı öğrencinin <b style="color:#2F2E24">${fieldOf(U[ui].field).title} · ${unitNo(ui)}. Ünite: ${U[ui].title}</b> kupa sınavını başarıyla geçtiğini gösterir.</p>
    <p style="font-family:'JetBrains Mono',monospace;font-size:.85rem">${d} · Antioch Rising #10947 · Hatay</p></div>
    ${S.name?'':'<p>Belgede adının yazması için profilinde adını yaz.</p>'}
    ${framed?'':`<button class="b3" type="button" id="cprint">${ic('printer',18)} Yazdır</button>`}<button class="b3 ghost" type="button" id="cclose">Kapat</button>`,true);
  const p=$('#cprint');if(p)p.onclick=()=>bkPrint('Sertifika');$('#cclose').onclick=closeModal;
}
/* BK2: anonim kimlik + ders, deney ve etkinlik özetleri. Öğretmen tablosu, yönetici paneli ve otomatik istatistik aynı biçimi kullanır. */
function progressObj(){
  const t=dkey(),tn=dayNum(t),ex={};Object.keys(S.lab.tasks).forEach(k=>{const id=k.split('-')[0];ex[id]=(ex[id]||0)+1});
  return{v:2,i:S.uid,n:S.name||'',x:S.xp,l:Object.keys(S.done),c:[],e:ex,w:Object.keys(S.draw).length,k:Object.keys(S.trophies).map(Number),
    b:S.best,s:S.streak,g:Object.keys(S.badges).length,h:S.days.map(d=>tn-dayNum(d)).filter(n=>n>=0&&n<60),a:S.lastDay||'',j:S.joined,t};
}
function progressCode(){
  try{return 'BK2.'+btoa(unescape(encodeURIComponent(JSON.stringify(progressObj())))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}catch(e){return ''}
}
function renderProfile(){
  BADGES.forEach(b=>{if(!S.badges[b.id]&&b.t())S.badges[b.id]=dkey()});save();
  const have=BADGES.filter(b=>S.badges[b.id]).length,code=progressCode();
  const certs=U.map((u,ui)=>S.trophies[ui]?`<div class="card cert-row"><span style="color:var(--olive)">${ic('cert',30)}</span><div><b style="font-family:var(--display);font-size:1.1rem">${UNIT_BADGE[ui]}</b><div style="color:var(--muted);font-size:.88rem">${fieldOf(u.field).title} · ${unitNo(ui)}. Ünite · ${u.title}</div></div><button class="b3 sm ghost" type="button" data-cert="${ui}">Aç</button></div>`:'').join('');
  $('#pgProfile').innerHTML=`<div class="prof">${anka('happy',96)}<div><label for="pname">Adın</label><input id="pname" maxlength="24" placeholder="Adını yaz" value="${esc(S.name)}"><p style="color:var(--muted);margin-top:6px;font-size:.9rem">${dkey()===S.joined?'Bugün katıldın':'Katılma: '+S.joined.split('-').reverse().join('.')}</p></div></div>
  <div class="sec-h">İstatistikler</div>
  <div class="tiles">
    <div class="card tile"><span style="color:var(--ember)">${fi('flame',30)}</span><div><b>${S.streak}</b><span>Günlük seri</span></div></div>
    <div class="card tile"><span style="color:var(--ember)">${fi('bolt',30)}</span><div data-dp role="button" tabindex="0"><b>${S.xp}</b><span>Deneyim puanı</span></div></div>
    <div class="card tile"><span style="color:var(--olive)">${ic('book',30)}</span><div><b>${ALL_LESSONS.filter(l=>S.done[l.id]).length}/${ALL_LESSONS.length}</b><span>Bitirilen ders</span></div></div>
    <div class="card tile"><span style="color:var(--terra)">${ic('trophy',30)}</span><div><b>${Object.keys(S.trophies).length}/${U.length}</b><span>Kupa</span></div></div>
    <div class="card tile"><span style="color:var(--olive)">${ic('flask',30)}</span><div><b>${labDoneCount()}/${labTotal()}</b><span>Deney bölümü</span></div></div>
    <div class="card tile"><span style="color:var(--ember)">${ic('pen',30)}</span><div><b>${CHAL.filter(c=>S.draw[c.id]).length}/${CHAL.length}</b><span>Çizim</span></div></div>
    ${typeof hafizaKarti==='function'?hafizaKarti():''}
  </div>
  ${typeof robotCard==='function'?`<div class="sec-h">Robotum <small>${Math.min(gorevDone(),ROBOT_PARTS.length)} / ${ROBOT_PARTS.length}</small></div>${robotCard()}`:''}
  <div class="sec-h">Sertifikalarım</div>
  <div class="certs">${certs||`<div class="card"><p style="color:var(--muted)">Bir ünitenin bütün derslerini bitir, yolun sonundaki kupa sınavını geç. Sertifikan burada çıkar.</p></div>`}</div>
  <div class="sec-h bdg-head"><span>Rozetler <small>${have} / ${BADGES.length}</small></span><button type="button" class="bdg-tog" id="bdgTog">${window.__allBadges?'Sadece kazandıklarım':'Tümünü göster'}</button></div>
  ${(()=>{const list=window.__allBadges?BADGES:BADGES.filter(b=>!!S.badges[b.id]);
    if(!list.length)return `<div class="card bdg-empty"><p>Henüz rozet kazanmadın. İlk dersini bitirdiğinde rozetlerin burada görünecek!</p></div>`;
    return `<div class="badges">${list.map(b=>{const ok=!!S.badges[b.id];return `<div class="card bdg ${ok?'':'locked'}"><div class="medal">${ok?ic(b.icon,34):`<span class="back">${ic(b.icon,46)}</span><span class="lk">${ic('lock',15)}</span>`}</div><b>${b.name}</b><span>${b.desc}</span></div>`}).join('')}</div>`})()}
  ${typeof ANKA_N!=='undefined'&&ANKA_N?`<div class="sec-h">Ana ekran widget'ı</div>
  <div class="card wpick"><p class="muted" style="margin:0 0 12px;font-size:.92rem">Anka ve serin ana ekranında dursun. Anka’nın hali ve renkleri gününe göre değişir. Birine dokun, telefon nereye koyacağını sorar.</p>
  <div class="wrow">${['w','l','m','s'].map((k,j)=>{const i=[3,0,1,2][j];return `<button type="button" class="wadd" data-w="${i}" aria-label="${['Büyük','Yatay','Küçük','Seri haftası'][i]} widget ekle">${wMock(k)}<span>${['Büyük · 2×2','Yatay · 2×1','Küçük · 1×1','Seri haftası · 4×2'][i]}</span></button>`}).join('')}</div></div>`:''}
  <div class="sec-h">Ayarlar</div>
  <div class="card set set-ui">
    <div class="srow"><div class="shead"><span class="sico" style="--ic:#D9822B">${fi('bolt',18)}</span><div><b>Titreşim</b></div></div><button type="button" class="sw" id="sVib" role="switch" aria-checked="${S.vib!==false}" aria-label="Titreşim"><i></i></button></div>
    <div class="srow"><div class="shead"><span class="sico" style="--ic:#4B5A3A">${ic('vol',18)}</span><div><b>Ses efektleri</b></div></div><button type="button" class="sw" id="sSound" role="switch" aria-checked="${S.sound}" aria-label="Ses efektleri"><i></i></button></div>
    <div class="srow"><div class="shead"><span class="sico" style="--ic:#4B5A3A">${ic('vol',18)}</span><div><b>Arka plan müziği</b><small>Anka’nın radyosu; efektlerden bağımsız.</small></div></div><button type="button" class="sw" id="sMusic" role="switch" aria-checked="${S.music!==false}" aria-label="Arka plan müziği"><i></i></button></div>
    ${canSpeak?`<div class="srow"><div class="shead"><span class="sico" style="--ic:#3E6E8E">${ic('book',18)}</span><div><b>Soruları sesli oku</b></div></div><button type="button" class="sw" id="sTts" role="switch" aria-checked="${S.tts}" aria-label="Soruları sesli oku"><i></i></button></div><div id="speechPrefs"></div>`:''}
    <div class="srow col"><div class="shead"><span class="sico" style="--ic:#6F4E8A">${ic('eye',18)}</span><div><b>Görünüm</b></div></div><div class="seg sseg" id="sTheme">${[['auto','Otomatik'],['light','Gündüz'],['dark','Gece']].map(([v,t])=>`<button type="button" data-v="${v}" aria-pressed="${S.theme===v}">${t}</button>`).join('')}</div></div>
    ${typeof ANKA_N!=='undefined'&&ANKA_N?`<div class="srow col"><div class="shead"><span class="sico" style="--ic:#C4602F">${ic('clock',18)}</span><div><b>Günlük hatırlatma</b></div></div><div class="seg sseg" id="sRem">${[[-1,'Kapalı'],[17,'17:00'],[19,'19:00'],[21,'21:00']].map(([v,t])=>`<button type="button" data-v="${v}" aria-pressed="${remHour()===v}">${t}</button>`).join('')}</div></div>`:''}
    ${(()=>{const GVALS=[10,20,30,50],GLABS=['Rahat · ~3 dk','Düzenli · ~6 dk','Ciddi · ~10 dk','Süper · ~15 dk'],gi=Math.max(0,GVALS.indexOf(S.goal));
      return `<div class="srow col goal-set"><div class="shead"><span class="sico" style="--ic:#D9822B">${ic('target',18)}</span><div><b>Günlük hedef</b><small id="gDesc">${GVALS[gi]} DP · ${GLABS[gi]}</small></div></div>
      <div class="gline" id="sGoal" style="--gp:${gi/3*100}%"><div class="gtrack"><i></i></div><input type="range" id="gRange" min="0" max="3" step="1" value="${gi}" aria-label="Günlük DP hedefi"><div class="gmarks">${GVALS.map((g,i)=>`<button type="button" class="gm ${i<=gi?'on':''} ${i===gi?'cur':''}" data-v="${g}" aria-pressed="${i===gi}"><i></i><span>${g} DP</span></button>`).join('')}</div></div></div>`})()}
    <div class="srow"><div class="shead"><span class="sico" style="--ic:#5B7A4A">${ic('star',18)}</span><div><b>Anonim istatistik</b></div></div><button type="button" class="sw" id="sShare" role="switch" aria-checked="${S.share}" aria-label="Anonim istatistik"><i></i></button></div>
    ${window.BK_TEST&&typeof ANKA_N!=='undefined'&&ANKA_N&&ANKA_N.testIcon?`<div class="srow col"><div class="shead"><span class="sico" style="--ic:#A3461F">${fi('flame',18)}</span><div><b>Simge denemesi (TEST)</b><small>Seçip ana ekrana dönünce uygulama simgesi değişir</small></div></div><div class="seg sseg" id="sIcon">${['Mutlu','Meraklı','Uykulu','Üzgün','Ağlıyor','Bayıldı'].map((t,i)=>`<button type="button" data-v="${i}">${t}</button>`).join('')}</div></div>`:''}
    ${window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.CapacitorUpdater&&!window.BK_STORE?`<div class="srow"><div class="shead"><span class="sico" style="--ic:#6B604A">${ic('code',18)}</span><div><b>Uygulama sürümü</b><small><code>${esc(window.BK_BUILD)}</code></small></div></div><button class="b3 sm ghost" type="button" id="sUpd">Denetle</button></div>`:''}
    <div class="srow"><div class="shead"><span class="sico" style="--ic:#8E2B22">${ic('trash',18)}</span><div><b>İlerlemeyi sıfırla</b></div></div><button class="b3 sm ghost" type="button" id="sReset" style="--oc:var(--garnet)">Sıfırla</button></div>
  </div>
  <p style="color:var(--muted);font-size:.88rem;margin-top:10px">İlerlemen yalnızca bu cihazda saklanır.</p>
  <div class="links"><a href="#magaza">Mağaza</a><a href="#" id="pTeachBtn">Öğretmen kodu</a><a href="#ogretmen">Öğretmenler için</a><a href="#hakkinda">Proje hakkında</a><a href="gizlilik.html">Gizlilik politikası</a><a href="#yonetici">Yönetici paneli</a></div>`;
  $('#pname').addEventListener('change',e=>{S.name=e.target.value.trim();save();renderProfile()});
  {const bt=$('#bdgTog');if(bt)bt.onclick=()=>{sfx.tap();window.__allBadges=!window.__allBadges;renderProfile()}}
  {const tb=$('#pTeachBtn');if(tb)tb.onclick=e=>{e.preventDefault();sfx.tap();const nm=$('#pname');if(nm&&nm.value.trim()!==S.name){S.name=nm.value.trim();save()}const fresh=progressCode();
    openModal(`<h2>Öğretmenine göster</h2><p>Bu kod ilerlemeni özetler. Öğretmenin sınıf tablosuna yapıştırınca kaç ders ve deney bitirdiğini görür.</p><div class="codebox"><code id="pcode">${fresh}</code><button class="b3 sm" type="button" id="pcopy">${ic('copy',16)}Kopyala</button></div><button class="b3 ghost" type="button" style="margin-top:12px" onclick="closeModal()">Kapat</button>`);
    const cp=$('#pcopy');if(cp)cp.onclick=async()=>{try{await navigator.clipboard.writeText(fresh);toast(ic('check',20)+' Kod kopyalandı')}catch(_){const r=document.createRange();r.selectNodeContents($('#pcode'));const sel=getSelection();sel.removeAllRanges();sel.addRange(r);toast('Kodu seçtim, kopyalayabilirsin')}}}};
  $$('[data-cert]').forEach(b=>b.onclick=()=>openCert(+b.dataset.cert));
  const segH=(id,fn)=>{const el=$(id);if(el)el.onclick=e=>{const b=e.target.closest('button');if(!b)return;sfx.tap();fn(b.dataset.v);save();renderAll()}};
  const swH=(id,get,set)=>{const el=$(id);if(el)el.onclick=()=>{const nv=!get();set(nv);sfx.tap();save();renderAll()}};
  swH('#sSound',()=>!!S.sound,v=>S.sound=v);
  swH('#sMusic',()=>S.music!==false,v=>{S.music=v;if(!v&&typeof stopMusic==='function')stopMusic()});
  swH('#sVib',()=>S.vib!==false,v=>{S.vib=v;if(v)haptic('heavy')});
  swH('#sTts',()=>!!S.tts,v=>{S.tts=v;S.ttsYok=!v;if(v)speak('Sesli okuma açık.');else if(canSpeak)stopSpeak()});
  if(typeof renderSpeechPrefs==='function')renderSpeechPrefs();
  swH('#sShare',()=>!!S.share,v=>S.share=v);
  {const st=$('#sTheme');if(st)st.onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset.v;if(S.theme===v)return;sfx.tap();S.theme=v;save();$$('button',st).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));applyTheme(b)}};
  segH('#sGoal',v=>S.goal=+v);
  {const gr=$('#gRange'),GVALS=[10,20,30,50];if(gr)gr.oninput=()=>{const g=GVALS[+gr.value]||20;if(S.goal!==g){S.goal=g;sfx.tap();save();renderAll()}}}
  {const si=$('#sIcon');if(si)si.onclick=e=>{const b=e.target.closest('button');if(!b)return;ANKA_N.testIcon({stage:+b.dataset.v}).then(()=>toast('Şimdi ana ekrana dön, simge değişecek.',3000)).catch(()=>{})}}
  $$('.wadd').forEach(b=>b.onclick=()=>ankaPin(+b.dataset.w));
  segH('#sRem',v=>{S.remH=+v;if(S.remH>=0&&ANKA_N)ANKA_N.askNotif().then(r=>{if(r&&!r.granted)toast('Bildirim izni kapalı. Telefon ayarlarından açabilirsin.')}).catch(()=>{})});
  let armed=false;$('#sReset').onclick=async e=>{if(!armed){armed=true;e.target.textContent='Emin misin? Tekrar bas';setTimeout(()=>{armed=false;if(e.target.isConnected)e.target.textContent='Sıfırla'},4000);return}
    e.target.disabled=true;if(typeof forgetServer==='function')await forgetServer();
    try{localStorage.removeItem(KEY)}catch(_){ }S=DEF();S.lab.migrated=1;save();applyTheme();location.hash='#ogren';renderAll();onboard()};
}

/* ================= DURUM ÇUBUĞU, YAN KARTLAR ================= */
function renderStats(){
  const today=S.lastDay===dkey();
  const h=fieldBtn()+`<span class="stat fl ${today?'':'off'}" title="Günlük seri" role="button" tabindex="0" aria-label="Günlük seri: açıklama">${fi('flame',24)}${S.streak}</span><span class="stat gm" title="Mozaik taşı" role="button" tabindex="0" aria-label="Mozaik taşı: açıklama">${fi('gem',22)}${S.gems}</span><span class="stat ht" title="Kalp" role="button" tabindex="0" aria-label="Kalp: açıklama">${fi('heart',24)}${S.hearts}</span>`;
  $$('.stats-slot').forEach(s=>{if(s.classList.contains('stats'))s.innerHTML=h;else{s.style.display='flex';s.innerHTML=h}});
  const prev=renderStats.prev,cur={fl:S.streak,gm:S.gems,ht:S.hearts};if(prev&&!reduce)Object.keys(cur).forEach(k=>{if(cur[k]>prev[k])$$('.stat.'+k).forEach(e=>e.classList.add('up'));else if(cur[k]<prev[k])$$('.stat.'+k).forEach(e=>e.classList.add('down'))});renderStats.prev=cur;
  const t=dkey(),days=['Pt','Sa','Ça','Pe','Cu','Ct','Pz'],now=new Date(),wd=(now.getDay()+6)%7;
  $('#rcStreak').innerHTML=`<div class="streakbig"><span style="color:${today?'var(--ember)':'var(--off)'}">${fi('flame',40)}</span><div><b>${S.streak}</b><div style="color:var(--muted);font-size:.88rem">günlük seri</div></div></div>
    <p style="color:var(--muted);font-size:.9rem;margin-top:8px">${today?'Bugünkü dersini yaptın. Harika!':'Serini sürdürmek için bugün bir ders yap.'}</p>
    <div class="week">${days.map((d,i)=>{const dt=new Date(now);dt.setDate(now.getDate()-wd+i);const k=dkey(dt),on=S.days.includes(k);return `<div><i class="${on?'on':''} ${k===t?'today':''}">${on?`<span>${fi('flame',14)}</span>`:''}</i>${d}</div>`}).join('')}</div>`;
  const p=Math.min(1,S.day.xp/S.goal);
  $('#rcGoalQuests').innerHTML=`<div class="daily-goal">
      <h3>Günlük hedef</h3>
      <div style="display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center"><span style="color:var(--ember)">${fi('bolt',32)}</span><div class="bar" data-dp role="button" tabindex="0" aria-label="DP: açıklama"><i style="width:${p*100}%"></i><span>${Math.min(S.day.xp,S.goal)} / ${S.goal} DP</span></div></div>
    </div>
    <div class="daily-quests">
      <h3 style="display:flex;justify-content:space-between">Günlük görevler <a href="#gorevler" class="lbl" style="text-decoration:none;align-self:center">TÜMÜ</a></h3>
      <div class="minique">${questRows(true,true)}</div>
    </div>`;

}

/* ================= TANIŞMA ================= */
/* Merhaba ekranından sonra üç küçük durak: alan seç, istersen kişiselleştir, ilk derse gir.
   Metinler her zaman tam görünür; sahte yükleme, harf bekleme ve zorunlu tercihler yok. */
function onboard(){
  if($('#onb'))return;
  const st={i:-1,field:null,name:S.name||'',voice:S.tts===true,voiceChanged:false,dir:1};
  const cards={
    yazilim:{line:'Robotlara komut ver, oyunlarla kodla.',color:'#526DB6',bg:'#E7EDFF',badge:'KOD'},
    mekanik:{line:'Dişlilerle ve makinelerle keşfet.',color:'#A35D23',bg:'#FFEDD7',badge:'HAREKET'},
    elektronik:{line:'Işıkları yak, kendi devreni kur.',color:'#287D6D',bg:'#DCF3E9',badge:'DEVRE'},
    yapayzeka:{line:'Makineye öğret, yapay zekâyı akıllıca kullan.',color:'#7B4FB0',bg:'#F0E8FB',badge:'YZ'}
  };
  let finishing=false,lastAdvance=0;
  const bg=$('.app'),wasInert=!!(bg&&bg.inert);
  if(bg)bg.inert=true;
  const el=document.createElement('div');el.id='onb';el.className='onb onb-quick';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','oqTitle');document.body.appendChild(el);
  const art=(f,sz=40)=>{const c=cards[f.id];return `<span class="oq-art" style="--oq-accent:${c.color};--oq-soft:${c.bg}">${ic(f.icon,sz)}<span class="oq-spark" aria-hidden="true">✦</span></span>`};
  const hero=(mood,act,eyebrow,title,detail)=>`<div class="oq-hero"><div class="oq-face" aria-hidden="true"><i class="oq-orbit"></i>${anka(mood,116,undefined,act)}</div><div class="oq-intro"><span class="oq-kicker">${eyebrow}</span><h1 id="oqTitle" tabindex="-1">${title}</h1><p>${detail}</p></div></div>`;
  function rememberName(){const n=el.querySelector('#oname');if(n)st.name=n.value.trim().slice(0,24)}
  function view(){
    const n=st.i+1;
    const top=st.i<0?'<div class="otop oq-welcome-brand">#BilimKıvılcımı</div>':`<div class="otop oq-top"><button type="button" class="oback" data-oback aria-label="Geri"><span style="display:inline-flex;transform:rotate(-90deg)">${ic('arrowU',26)}</span></button><div class="oq-progress" role="progressbar" aria-label="Tanışma ilerlemesi" aria-valuemin="0" aria-valuemax="3" aria-valuenow="${n}">${[1,2,3].map(k=>`<i class="${k<n?'done':k===n?'now':''}"></i>`).join('')}</div><span class="oq-count">${n}/3</span></div>`;
    let body='',foot='';
    if(st.i<0){
      body=`<div class="oq-welcome"><div class="oq-welcome-art" aria-hidden="true"><i class="oq-orbit"></i><span class="oq-star oq-star-a">✦</span><span class="oq-star oq-star-b">✧</span>${anka('wave',208,undefined,'act-enter')}</div><div class="oq-welcome-copy"><span class="oq-kicker">BEN ANKA!</span><h1 id="oqTitle" tabindex="-1">Merhaba!</h1><p>Bilim sandığından daha eğlenceli.<br>Gel, birlikte keşfedelim!</p></div></div>`;
      foot='<button type="button" class="obtn" data-onext>HADİ BAŞLAYALIM!</button>';
    }else if(st.i===0){
      body=hero('happy','act-enter','İLK MACERAN','Neyi keşfedelim?','Birini seç, maceramız başlasın!')+
        `<div class="oopts oq-fields" aria-label="Öğrenmek istediğin alan">${FIELDS.map(f=>`<button type="button" class="oopt oq-field" data-of="${f.id}" aria-pressed="${st.field===f.id}">${art(f,34)}<span class="otx"><b>${esc(f.title)}</b><small>${cards[f.id].line}</small></span><span class="oq-pick" aria-hidden="true">${ic('check',18)}</span></button>`).join('')}</div>`+
        `<p class="oq-note">Fikrini değiştirirsen daha sonra başka alana geçebilirsin.</p>`;
      foot=`<button type="button" class="obtn" data-onext ${st.field?'':'disabled'}>DEVAM ET</button>`;
    }else if(st.i===1){
      body=hero('happy','act-enter','TANIŞALIM!','Sana ne diyeyim?','İstersen bir takma ad seç.')+
        `<div class="oq-profile"><label class="oname"><span>Takma ad <small>İsteğe bağlı</small></span><input id="oname" maxlength="24" placeholder="Örn. Bilim Kaşifi" value="${esc(st.name)}" autocomplete="off" autocapitalize="words"></label><p class="onote">Sertifikanda bu ad görünür. Boş bırakabilir ve Profil’den sonra değiştirebilirsin.</p></div>`+
        (canSpeak?`<div class="oq-pref"><div class="oq-prefic">${ic('book',24)}</div><div><b>Soruları sesli oku</b><small>Anka soruları okusun.</small></div><button type="button" class="oq-switch" data-ot role="switch" aria-label="Soruları sesli oku" aria-checked="${!!st.voice}"><i></i></button></div>`:'');
      foot=`<button type="button" class="obtn" data-onext>DEVAM ET</button><small class="oq-footnote">İsim yazmak zorunda değilsin.</small>`;
    }else{
      const f=fieldOf(st.field||'yazilim'),greet=st.name?'Harika, '+esc(st.name)+'!':'Harika!';
      const firstUnit=fieldUnits(f.id)[0],needsSafety=firstUnit&&safetyPending(firstUnit.ui);
      body=hero('cheer','act-dance',greet,'İlk görev hazır!','İlk dersi tamamla, Anka’yı keşfet.')+
        `<div class="oq-ready">${art(f,42)}<div><span class="oq-kicker">SEÇTİĞİN MACERA</span><b>${esc(f.title)}</b><small>Adım adım öğren ve mozaik taşları kazan.</small></div></div><div class="oq-rewards"><span>${fi('bolt',22)} <b>Deneyerek öğren</b></span><span>${fi('heart',22)} <b>Kendi hızında ilerle</b></span></div>`;
      foot=`<button type="button" class="obtn" data-onext>İLK DERSİME BAŞLA</button>${needsSafety?'<small class="oq-footnote">Önce güvenlik dersini tamamla; sonra seviyeni bulabilirsin.</small>':`<button type="button" class="oq-alt" data-os="place">Biraz biliyorum · Seviyemi bul ${ic('arrowU',16)}</button>`}`;
    }
    el.innerHTML=top+`<div class="obody oq-body ${st.dir<0?'back':''}">${body}</div><div class="ofoot oq-foot">${foot}</div>`;
    // Dokunmadan klavye açılmaz; yeni ekran başlığına erişilebilir odak.
    const h=el.querySelector('#oqTitle');if(h)h.focus({preventScroll:true});
  }
  function finish(mode){
    if(finishing||!st.field)return;finishing=true;rememberName();
    S.field=st.field;S.name=st.name;
    // Günlük hedef mevcut değerini korur; varsayılan zaten 20 DP.
    if(st.voiceChanged){S.tts=st.voice;S.ttsYok=!st.voice}
    // Bildirim kararı ilk ders bitince mevcut izin akışına bırakılır.
    if(!S.notifAsked&&S.remH==null)S.remH=-1;
    S.onb=true;save();sfx.chirp();if(bg)bg.inert=wasInert;el.remove();renderAll();
    if(mode==='place'){startMode('place',{field:S.field});if(L&&L.mode==='place')return}
    const l=curLesson();if(l)startMode('lesson',{lesson:l});
  }
  function next(){
    if(finishing||Date.now()-lastAdvance<170)return;
    if(st.i===0&&!st.field)return;
    lastAdvance=st.i<0?0:Date.now();if(st.i===2){finish('zero');return}rememberName();st.i++;st.dir=1;sfx.tap();view();
  }
  function back(){if(finishing||st.i<0)return;rememberName();st.i--;st.dir=-1;sfx.tap();view()}
  el.addEventListener('click',e=>{
    if(e.target.closest('[data-oback]')){back();return}
    if(e.target.closest('[data-onext]')){next();return}
    if(e.target.closest('[data-os="place"]')){finish('place');return}
    const f=e.target.closest('[data-of]');
    if(f&&FIELDS.some(x=>x.id===f.dataset.of)){
      st.field=f.dataset.of;el.querySelectorAll('[data-of]').forEach(x=>x.setAttribute('aria-pressed',String(x===f)));
      const b=el.querySelector('[data-onext]');if(b)b.disabled=false;sfx.pick();
      const a=el.querySelector('.oq-face .anka');if(a&&typeof ankaAct==='function')ankaAct(a,'jump');return;
    }
    const t=e.target.closest('[data-ot]');if(t){st.voice=!st.voice;st.voiceChanged=true;t.setAttribute('aria-checked',String(!!st.voice));sfx.pick()}
  });
  el.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&e.target.id==='oname'){e.preventDefault();next();return}
    if(e.key==='Tab'){
      const controls=[...el.querySelectorAll('button:not([disabled]):not([hidden]),input')].filter(x=>x.getClientRects().length);
      if(!controls.length)return;const first=controls[0],last=controls[controls.length-1],active=document.activeElement;
      if(e.shiftKey&&(!controls.includes(active)||active===first)){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&active===last){e.preventDefault();first.focus()}
    }
  });
  view();
}
