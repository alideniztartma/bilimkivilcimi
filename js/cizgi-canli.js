/* #BilimKıvılcımı · Çizgi roman hareketleri (CANLI). cizgi.js'ten önce yüklenir, onu cizgi.js çağırır.
   Kurallar: hiçbir hareket dokunmayı, yeşil paneli ya da düğmeyi bekletmez. Yalnız transform, translate, scale, rotate ve opacity oynar.
   Ağır nesne düşer ve yere basılır, hafif nesne süzülür, yuvarlak nesne yuvarlanarak gelir.
   "Hareketi azalt" açıksa hiçbiri çalışmaz. Telefon kareleri yetiştiremiyorsa (cz-hafif) süsler kapanır, dersin kendisi aynı kalır. */
'use strict';
const CANLI=(function(){
const RM=()=>typeof reduce!=='undefined'&&reduce,kok=document.documentElement,hafif=()=>kok.classList.contains('cz-hafif');
const AGIR=new Set('tas dolap kutu canta fil araba ambulans saat kitap kilit_ kasa soba karpuz robot cark dkutu canavar evcik agac kapi motor elarabasi tahterevalli kaldir durus makara priz dur rontgen hesap tv vantilator kapidolap'.split(' ')),YUVAR=new Set('top teker disli portakal elma para rulman nar somun dtop cift'.split(' '));
const tur=(ad,havada)=>{const a=(ad||'').split(':')[0];return havada?'hafif':YUVAR.has(a)?'yuvar':AGIR.has(a)?'agir':'hop'};
/* Açılış karesindeki parçalar sırayla gelir: her parçanın çevresine bir kat sarılır, çizimin kendi dönüşümü bozulmaz */
function sirala(svg,gec){const U='http://www.w3.org/2000/svg',L=[...svg.children].filter(n=>n.dataset.r!=null||n.querySelector('svg.anka')||n.tagName==='ellipse'&&n.getAttribute('fill')==='#1d1a10');let n=0;
 L.forEach(e=>{if(e.tagName==='ellipse'){e.classList.add('cg-golge');e.style.setProperty('--d',(gec+.16+n*.1).toFixed(2)+'s');return}
  const g=document.createElementNS(U,'g'),ank=!e.dataset.r&&e.querySelector('svg.anka');g.setAttribute('class','cg '+(ank?'cg-ank':'cg-'+tur(e.dataset.r,e.dataset.h!=null)));g.style.setProperty('--d',(ank?gec:gec+(.1+n++*.1)/DERS_HIZ).toFixed(2)+'s');e.replaceWith(g);g.appendChild(e)})}
/* Konuşurken gövde esner; ruh hâline göre bir hareket yapar */
const HAR={cheer:'jump',wow:'jump',love:'dance',sad:'shake',think:'nod',happy:'wiggle',wave:'enter'};
function tepki(a,h){if(a&&!RM()&&typeof ankaAct==='function')ankaAct(a,h||HAR[Object.keys(HAR).find(k=>a.classList.contains(k))]||'nod')}
function konus(kare){const g=kare.querySelector('.cg-ank');if(!g||RM())return;const a=g.querySelector('svg.anka');if(a&&!a.classList.contains('cheer'))tepki(a);const k=g.firstElementChild;if(k&&k.animate)k.animate([{scale:'1 1'},{scale:'1.05 .94',offset:.2},{scale:'.97 1.04',offset:.4},{scale:'1.04 .96',offset:.6},{scale:'.99 1.02',offset:.8},{scale:'1 1'}],{duration:620,easing:'ease-in-out'})}
/* ---------- Parçacıklar ---------- */
const kat=k=>{let d=k.querySelector(':scope>.cz-toz');if(!d){d=document.createElement('div');d.className='cz-toz';d.setAttribute('aria-hidden','true');k.appendChild(d)}return d};
function sac(kutu,n,f){if(!kutu||RM()||hafif())return;const d=kat(kutu);if(d.childElementCount>44)return;for(let i=0;i<n;i++){const e=document.createElement('i');f(e,i);d.appendChild(e);e.addEventListener('animationend',()=>e.remove(),{once:true})}}
const koy=(e,c,v)=>{e.className=c;for(const k in v)e.style.setProperty(k,v[k])},R=(a,b)=>a+Math.random()*(b-a),px=v=>v.toFixed(0)+'px';
/* Yere vuran şey iki yana toz kaldırır */
const toz=(k,x,y,g)=>sac(k,g>1.2?8:6,(e,i)=>{const s=i%2?1:-1;koy(e,'tz',{left:px(x+s*R(6,18)),top:px(y),'--x':px(s*R(26,62)*(g||1)),'--y':px(-R(6,26)),'--s':R(.7,1.25).toFixed(2),'--t':R(.42,.62).toFixed(2)+'s'})});
/* Takılan, yanan, toplanan şey kıvılcım saçar */
const kivilcim=(k,x,y)=>sac(k,8,(e,i)=>{const a=i/8*Math.PI*2+R(-.2,.2),m=R(30,54);koy(e,'kv',{left:px(x),top:px(y),'--x':px(Math.cos(a)*m),'--y':px(Math.sin(a)*m),'--a':(a*180/Math.PI).toFixed(0)+'deg','--t':R(.36,.5).toFixed(2)+'s'})});
/* Doğru cevap: uygulamanın renklerinde kâğıt parçaları */
const RENK=['#D65A3A','#E8C35A','#3E6E8E','#4F8A3A','#FFF8EC'];
const kagit=(k,n)=>{const w=k?k.clientWidth:0,h=k?k.clientHeight:0;sac(k,n||12,(e,i)=>koy(e,'kg',{left:px(w*(.5+(i%2?1:-1)*R(.02,.12))),top:px(h*.42),background:RENK[i%5],'--x':px((i%2?1:-1)*R(20,w*.44)),'--y':px(-R(h*.2,h*.44)),'--z':px(h*.62),'--r':R(200,620).toFixed(0)+'deg','--t':R(.8,1.15).toFixed(2)+'s'}))};
/* ---------- Telefon yetişiyor mu? Açılış oynarken ölçülür ---------- */
let olculdu=0;function olc(){if(olculdu>2||hafif())return;olculdu++;let n=0;const t0=performance.now();const f=t=>{n++;if(t-t0<1100)requestAnimationFrame(f);else if(document.visibilityState==='visible'&&n/((t-t0)/1000)<34)kok.classList.add('cz-hafif')};requestAnimationFrame(f)}

const st=document.createElement('style');st.id='canli-css';st.textContent=`
.cg,.cg>*{transform-box:fill-box;transform-origin:50% 100%}
.cz-kare>svg{transform-origin:50% 70%;animation:cgYak 3.4s cubic-bezier(.2,.6,.3,1) both;animation-delay:calc((.2s + var(--i)*.85s)*var(--hz,1))}
.cg-golge{animation:cgGolge calc(.3s*var(--hz,1)) var(--d) ease-out both}
.cg-agir{animation:cgAgir calc(.5s*var(--hz,1)) var(--d) both}
.cg-hop{animation:cgHop calc(.42s*var(--hz,1)) var(--d) both}
.cg-hafif{transform-origin:50% 50%;animation:cgHafif calc(.8s*var(--hz,1)) var(--d) cubic-bezier(.3,.6,.4,1) both}
.cg-yuvar{animation:cgYuvarX calc(.6s*var(--hz,1)) var(--d) cubic-bezier(.2,.7,.35,1) both}
.cg-yuvar>*>*{transform-box:fill-box}
.cg-ank{animation:cgAnk calc(.46s*var(--hz,1)) var(--d) both}
@keyframes cgYak{from{transform:scale(1.09)}to{transform:none}}
@keyframes cgGolge{from{opacity:0}to{opacity:.2}}
@keyframes cgAgir{0%{translate:0 -120px;scale:.96 1.05;opacity:0;animation-timing-function:cubic-bezier(.6,0,.9,.5)}12%{opacity:1}52%{translate:0 0;scale:1 1;animation-timing-function:ease-out}66%{scale:1.13 .84;animation-timing-function:ease-in-out}84%{scale:.97 1.04}100%{translate:0 0;scale:1 1;opacity:1}}
@keyframes cgHop{0%{translate:0 10px;scale:.4;opacity:0;animation-timing-function:cubic-bezier(.2,.7,.4,1)}45%{translate:0 -14px;scale:.98 1.08;opacity:1;animation-timing-function:cubic-bezier(.6,0,.8,.5)}76%{translate:0 0;scale:1.08 .92}100%{translate:0 0;scale:1 1;opacity:1}}
@keyframes cgHafif{0%{translate:-16px -46px;rotate:-14deg;opacity:0}35%{translate:11px -26px;rotate:9deg;opacity:1}70%{translate:-5px -8px;rotate:-5deg}100%{translate:0 0;rotate:0deg;opacity:1}}
@keyframes cgYuvarX{0%{translate:170px 0;opacity:0}20%{opacity:1}80%{translate:-6px 0}100%{translate:0 0;opacity:1}}
@keyframes cgAnk{0%{translate:-90px 0;opacity:0}30%{translate:-46px -16px;scale:.96 1.05;opacity:1}58%{translate:-12px 0;scale:1.07 .92}80%{translate:0 -5px;scale:.99 1.02}100%{translate:0 0;scale:1 1;opacity:1}}
.cz-toz{position:absolute;inset:0;z-index:5;pointer-events:none;overflow:hidden}
.cz-toz i{position:absolute;display:block;will-change:transform,opacity}
.cz-toz .tz{width:16px;height:16px;margin:-8px;border:2px solid #2F2E24;border-radius:50%;background:#FFF8EC;animation:cgToz var(--t) cubic-bezier(.15,.7,.4,1) both}
.cz-toz .kv{width:15px;height:4px;margin:-2px -7px;border-radius:3px;background:#E8A93A;box-shadow:0 0 0 1.5px #2F2E24;animation:cgKiv var(--t) cubic-bezier(.15,.7,.4,1) both}
.cz-toz .kg{width:11px;height:8px;border:1.5px solid #2F2E24;border-radius:2px;animation:cgKag var(--t) both}
@keyframes cgToz{0%{transform:scale(.3);opacity:1}60%{opacity:.95}100%{transform:translate(var(--x),var(--y)) scale(var(--s));opacity:0}}
@keyframes cgKiv{0%{transform:rotate(var(--a)) scaleX(.3);opacity:1}100%{transform:translate(var(--x),var(--y)) rotate(var(--a)) scaleX(.7);opacity:0}}
@keyframes cgKag{0%{transform:scale(.3);opacity:1;animation-timing-function:cubic-bezier(.15,.6,.4,1)}38%{transform:translate(var(--x),var(--y)) rotate(calc(var(--r)*.4));opacity:1;animation-timing-function:cubic-bezier(.5,0,.8,.6)}85%{opacity:1}100%{transform:translate(calc(var(--x)*1.15),var(--z)) rotate(var(--r));opacity:0}}
/* Yeni kare: önce soru balonu, sonra sahne, sonra kartlar; hepsi 0,4 saniyede biter ve dokunmayı engellemez */
@media (prefers-reduced-motion:no-preference){
.cr .ex.cz-gir>.qh .qbub{transform-origin:0 70%;animation:cgBal calc(.3s*var(--hz,1)) cubic-bezier(.3,1.5,.5,1) both}
.cr .ex.cz-gir .ia-kartlar .ia-kart,.cr .ex.cz-gir .kv-op .opt{animation:cgKart calc(.32s*var(--hz,1)) cubic-bezier(.3,1.4,.5,1) both}
.cr .ex.cz-gir :is(.ia-kart,.opt):nth-child(2){animation-delay:.05s}.cr .ex.cz-gir :is(.ia-kart,.opt):nth-child(3){animation-delay:.1s}.cr .ex.cz-gir :is(.ia-kart,.opt):nth-child(n+4){animation-delay:.14s}
.cr .ex.cz-gir>.kv-kel .kv-ad,.cr .ex.cz-gir .kv-ad{animation:cgKart calc(.36s*var(--hz,1)) .1s cubic-bezier(.3,1.4,.5,1) both}
.cr .ia-kart.ok,.cr .ex.cz-gir .ia-kart.ok{animation:cgTamam .42s both}
.cr .ia-kart.bad,.cr .ex.cz-gir .ia-kart.bad{animation:cgOlmaz .4s both}
.cr .ia-kart:active,.cr .kv-op .opt:active{translate:2px 2px;box-shadow:1px 1px 0 var(--kg)}
#lbtn.cz-hazir{animation:cgHazir .5s both}
}
@keyframes cgBal{from{transform:scale(.6);opacity:0}to{transform:none;opacity:1}}
@keyframes cgKart{from{transform:translateY(18px) scale(.86);opacity:0}to{transform:none;opacity:1}}
@keyframes cgTamam{0%{scale:1}30%{scale:.94 1.05}55%{scale:1.08 .97}100%{scale:1}}
@keyframes cgOlmaz{0%,100%{translate:0 0}20%{translate:-7px 0}45%{translate:6px 0}70%{translate:-4px 0}88%{translate:2px 0}}
@keyframes cgHazir{0%{scale:.96}45%{scale:1.05 1.08}100%{scale:1}}
.cz-hafif .cz-kare>svg,.cz-hafif .cz-gok svg,.cz-hafif .cz-cim svg,.cz-hafif .cz-kare svg g[class^="cz-"]{animation:none!important}
@media (prefers-reduced-motion:reduce){.cg,.cg-golge,.cz-kare>svg{animation:none!important}}
`;document.head.appendChild(st);
return{sirala,tepki,konus,toz,kivilcim,kagit,olc,hafif}})();
