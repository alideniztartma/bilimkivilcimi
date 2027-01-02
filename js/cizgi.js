/* #BilimKıvılcımı · Çizgi roman görünüşü (CIZGI). Anlatım: docs/ders-tasarimi.md, "Çizgi roman" bölümü.
   Dersin içeriğine, sırasına ve kayıtlarına dokunmaz; yalnız ders ekranını giydirir. Açık olduğu dersler CIZGI.yaz('mi2',{kare:[...]}) ile belirlenir.
   Uygulamanın renkleri (GK ve css değişkenleri), yazı tipleri, düğmeleri, ilerleme çubuğu ve Anka aynı kalır.
   Açılış: iki karelik küçük hikâye. Ders: sahne bir kare olur, sesler kareye yazı olarak düşer. Bitiş: çocuğun kendi oynadığı karelerden bir sayfa.
   Sesler ses.js ile o an üretilir: "Ses efektleri" kapalıysa hiçbiri çalmaz. "Hareketi azalt" açıksa sarsıntı ve hız çizgisi yoktur, yazılar durarak görünür.
   kivilcim.js'ten sonra yüklenir. */
'use strict';
const CIZGI=(function(){
const D={},RM=()=>typeof reduce!=='undefined'&&reduce,I=GK.ink;
let acik=false,sah=null,albüm=[],sonT={},sonOk=null,sus=0;

/* ---------- Ses efektleri ---------- */
const cal=f=>{try{if(seReady())f(AC.currentTime+.005)}catch(e){}};
const tahta=(t,f,v)=>{seNoise({f,q:5,t,v:v||.16,d:.045,a:.001});seNote({f:f*.42,to:f*.3,t,v:(v||.16)*.6,d:.06,a:.001,type:'triangle'})};
const SES={
 kare(){cal(t=>{seNoise({f:1500,to:420,ft:'lowpass',t,v:.26,d:.09,a:.002});seNote({f:300,to:170,glide:.06,t,v:.18,d:.09,type:'triangle'})})},
 sayfa(){cal(t=>{seNoise({f:900,to:4200,q:1.1,t,v:.24,d:.2,a:.05,swell:.5});seNoise({f:3600,to:800,q:1.1,t:t+.15,v:.11,d:.14,a:.01});seNote({f:210,to:120,t:t+.22,v:.08,d:.08})})},
 gum(){sfx.thud();cal(t=>{seNote({f:95,to:52,glide:.2,t:t+.02,v:.24,d:.34,type:'triangle',lp:420});seNoise({f:500,to:120,ft:'lowpass',t:t+.09,v:.1,d:.16})})},
 vij(){sfx.whoosh();cal(t=>seNote({f:420,to:1350,glide:.2,t,v:.055,d:.22,a:.02,vib:[9,14]}))},
 cek(){cal(t=>{seNote({f:980,to:360,glide:.26,t,v:.15,d:.28,a:.02,vib:[10,12]});[0,.07,.14,.21].forEach(d=>seNoise({f:700+d*900,q:7,t:t+d,v:.22,d:.05}))})},
 hop(){cal(t=>{const b=seBus(.15);seNote({f:200,to:560,glide:.11,t,v:.16,d:.13,type:'triangle',bus:b});seNote({f:560,to:330,glide:.16,t:t+.12,v:.11,d:.2,type:'triangle',vib:[13,20],bus:b})})},
 patir(){cal(t=>{[0,.06,.1,.17,.22,.31].forEach((d,i)=>tahta(t+d,[950,1300,780,1500,900,650][i],.2-i*.02));seNote({f:120,to:50,t,v:.2,d:.18})})},
 tik(){if(!seGate('cz-tik',110))return;cal(t=>tahta(t,seVary(1700,.08),.24))},
 yuvar(){cal(t=>{for(let i=0;i<9;i++)seNote({f:seVary(110,.12),to:72,t:t+i*.13*(1-i*.045),v:.1+i*.008,d:.09,type:'triangle',lp:380});seNoise({f:260,to:520,ft:'lowpass',t,v:.09,d:1,a:.1,swell:.6})})},
 virr(){cal(t=>{seNote({f:80,to:230,glide:.5,type:'sawtooth',lp:900,t,v:.12,d:.75});for(let i=0;i<8;i++)tahta(t+i*.085*(1-i*.05),1200+i*70,.12)})},
 oldu(){cal(t=>{const b=seBus(.2);[60,64,67].forEach(m=>seNote({f:seMidi(m),t:t+.02,v:.05,d:.09,type:'sawtooth',lp:1700,bus:b}));[67,72,76].forEach(m=>seNote({f:seMidi(m),t:t+.16,a:.012,v:.055,d:.42,type:'sawtooth',lp:2100,bus:b}))})},
 tuh(){cal(t=>{[[58,57,.15],[56,55,.15],[53,50,.42]].forEach(([a,b,d],i)=>seNote({f:seMidi(a),to:seMidi(b),glide:d*.9,t:t+i*.18,v:.13,d,a:.015,type:'sawtooth',lp:850,vib:i===2?[6,7]:null}))})},
 geri(){cal(t=>{for(let i=0;i<11;i++){seNote({f:seVary(420+i*120,.08),to:900+i*120,glide:.03,t:t+i*.042,v:.09,d:.03,type:'triangle'});if(i%2)seNoise({f:3000,q:3,t:t+i*.042,v:.03,d:.02})}})},
 davul(){cal(t=>{let o=0;for(let i=0;i<9;i++){seNote({f:95,to:62,t:t+o,v:.07+i*.016,d:.1});seNoise({f:260,ft:'lowpass',t:t+o,v:.05+i*.012,d:.06});o+=.085-i*.004}seNote({f:80,to:40,t:t+o,v:.3,d:.45});seNoise({f:5200,q:.6,t:t+o,v:.1,d:.7,a:.003,rev:.2})})}
};

/* ---------- Kareye düşen ses yazıları ----------
   Sahne başına: olay → [yazı, ses, x, y, biçim]; x ve y sahnenin biriminde ya da (s,ex)=>sayı. biçim: 'y' yıldız patlaması, 'c' yalnız yazı */
const xx=s=>s.x,SOZ={
 it:{whoosh:['VIJJ!','vij',150,112,'c'],thud:['PATIR!','patir',272,104,'y']},
 itcek:{thud:['GÜM!','gum',s=>s.x-20,112,'y'],coin:['HOP!','hop',s=>s.x,92,'y'],whoosh:['ÇEK!','cek',s=>(s.ax+s.x)/2,128,'c']},
 cek:{whoosh:['ÇEK!','cek',s=>s.x-110,120,'c']},
 yuvar:{whoosh:['PIRRR!','yuvar',170,s=>s.o.b?176:46,'c'],thud:['TIK','tik',122,s=>s.o.b?160:30,'c'],bell:['DIN!','',300,s=>s.p.b>=1?170:40,'y']},
 topla:{coin:['HOP!','hop',180,226,'y'],yanlis:['OLMAZ!','tuh',180,116,'c']},
 teker:{on:['ÇIT!','tik',140,84,'y'],thud:['GÜP GÜP!','gum',150,72,'y']},
 tahta:{whoosh:['HOOP!','hop',180,70,'c'],thud:['GÜM!','gum',282,70,'y']},
 denge:{pick:['','hop']},
 cevir:{tick:['TIK','tik',()=>90+Math.random()*150,()=>74+Math.random()*20,'c']},
 disliler:{tick:['TIK','tik',(s,ex)=>90+Math.random()*180,()=>40+Math.random()*24,'c'],on:['ÇIT!','tik',180,50,'y'],motor:['VIRRR!','virr',180,44,'c']},
 dislitak:{motor:['VIRRR!','virr',180,44,'y'],thud:['KÜT!','gum',180,60,'y']}
};
const EVRENSEL={thud:['GÜM!','gum',296,72,'y'],yanlis:['TÜH!','tuh',180,84,'y'],coin:['HOP!','hop',296,72,'y'],on:['ÇIT!','tik',296,72,'y'],whoosh:['VIJJ!','vij',290,70,'c'],motor:['VIRR!','virr',290,70,'c'],bell:['DIN!','',296,72,'y'],tick:['TIK','tik',()=>60+Math.random()*30,()=>62+Math.random()*20,'c']};
/* Patlama yıldızı ve yazı: uygulamanın başlık yazı tipi, GK renkleri */
function yildiz(rx,ry){let d='';for(let i=0;i<22;i++){const a=i/22*Math.PI*2-.2,k=i%2?.76:1+((i*7)%5)*.035;d+=(i?'L':'M')+(Math.cos(a)*rx*k).toFixed(1)+' '+(Math.sin(a)*ry*k).toFixed(1)}return d+'Z'}
function sozSvg(t,b,renk){const w=[...t].length*21+(b==='y'?64:18),h=b==='y'?96:52;
 return `<svg viewBox="${-w/2} ${-h/2} ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${b==='y'?`<path d="${yildiz(w/2-5,h/2-6)}" transform="translate(3 4)" fill="${I}" opacity=".35"/><path d="${yildiz(w/2-5,h/2-6)}" fill="${GK.gold}" stroke="${I}" stroke-width="3" stroke-linejoin="round"/>`:''}<text y="11" text-anchor="middle" fill="${renk||(b==='y'?'#FFF8EC':GK.ember)}" stroke="${I}" stroke-width="6" stroke-linejoin="round" paint-order="stroke">${esc(t)}</text></svg>`}
function yaz(kutu,t,x,y,b,renk,ol){if(!kutu||!t)return;const R=kutu.getBoundingClientRect();if(R.width<40)return;
 const n=document.createElement('div');n.className='cz-soz '+(b||'y');n.setAttribute('aria-hidden','true');n.innerHTML=sozSvg(t,b,renk);if(ol)['width','height'].forEach(k=>n.firstChild.setAttribute(k,n.firstChild.getAttribute(k)*ol));if((b||'y')==='y')kutu.querySelectorAll('.cz-soz.y').forEach(e=>e.remove());const eski=kutu.querySelectorAll('.cz-soz');if(eski.length>2)eski[0].remove();
 const w=+n.firstChild.getAttribute('width'),h=+n.firstChild.getAttribute('height');n.style.left=Math.max(w/2+2,Math.min(R.width-w/2-8,x))+'px';n.style.top=Math.max(h/2+2,Math.min(R.height-h/2-4,y))+'px';n.style.setProperty('--r',(-10+Math.random()*16).toFixed(1)+'deg');
 kutu.appendChild(n);setTimeout(()=>n.remove(),RM()?900:1050)}
const yenile=(n,c,ms)=>{if(RM()||!n)return;n.classList.remove(c);void n.getBoundingClientRect();n.classList.add(c);setTimeout(()=>n.classList.remove(c),ms)};

/* Sahne sesleri buradan geçer (iaSnd). true: ses çalındı, eskisi çalmasın */
function ses(k){
 const canli=sah&&sah.svg.isConnected,E=canli&&SOZ[sah.ex.sahne]&&SOZ[sah.ex.sahne][k]||(canli?EVRENSEL[k]:null);
 if(!E){if(k==='yanlis'||k==='thud'){SES.tuh();return true}return false}
 let [t,s,x,y,b]=E;const gen=E===EVRENSEL[k]&&k!=='yanlis';if(s&&SES[s])SES[s]();if(gen&&sah.kutu.querySelector('.cz-soz'))t='';/* genel söz köşede, küçük ve tek durur; sahneyi kapatmaz */
 const st=sah.st(),v=z=>typeof z==='function'?z(st,sah.ex):z,g=performance.now();
 if(t&&g>sus&&g-(sonT[t]||0)>(k==='tick'?620:180)){sonT[t]=g;const r=sah.svg.getBoundingClientRect(),q=sah.kutu.getBoundingClientRect(),o=r.width/360;yaz(sah.kutu,t,(r.left-q.left)+v(x)*o,(r.top-q.top)+v(y)*o,b,null,gen?.62:0)}
 const r0=sah.svg.getBoundingClientRect(),q0=sah.kutu.getBoundingClientRect(),o0=r0.width/360,X=(r0.left-q0.left)+v(x)*o0,Y=(r0.top-q0.top)+v(y)*o0;if(g>sus&&g-(sonT['*'+k]||0)>160){sonT['*'+k]=g;if(k==='thud')CANLI.toz(sah.kutu,X,gen?q0.height*.72:Y+26*o0,E[1]==='gum'?1.3:1);else if((k==='coin'||k==='on')&&!gen)CANLI.kivilcim(sah.kutu,X,Y)}
 if(b==='c'&&k==='whoosh')yenile(sah.kutu,'cz-hizli',420);if(k==='thud'){yenile(sah.kutu,'cz-sars',320);if(typeof haptic==='function')haptic('heavy')}
 return !!s}
/* Motorlar kurdukları sahneyi bildirir */
function sahne(svg,ex,st){sah={svg,ex,st,kutu:svg.closest('.ia-stage')};
 requestAnimationFrame(()=>{if(!acik||!svg.isConnected||!sah||sah.svg!==svg)return;const K=sah.kutu,r=svg.getBoundingClientRect(),q=K.getBoundingClientRect(),u=r.top-q.top,a=q.bottom-r.bottom,cs=K.style;
  /* Büyük ekranda sahnenin üstünde kalan gökyüzü ve altında kalan çimen boş durmasın */
  if(cs.getPropertyValue('--ust')==='#D6E9EA'&&u>40)K.insertAdjacentHTML('afterbegin',`<div class="cz-gok" style="height:${u.toFixed(0)}px">${[[14,.2,1,38],[62,.52,.72,52]].map(([x,y,z,sn],i)=>`<svg viewBox="0 0 90 44" style="left:${x}%;top:${(y*u-14).toFixed(0)}px;width:${90*z}px;--sn:${sn}s;--g:${i?-1:1}"><path d="M14 38Q2 38 3 28Q4 19 15 20Q17 6 32 7Q42 7 46 15Q54 9 62 15Q68 20 66 24Q80 21 84 30Q86 38 76 38Z" fill="#fff" stroke="${I}" stroke-width="2.500" stroke-linejoin="round"/></svg>`).join('')}</div>`);
  if(/^#(9DB875|93AC6C)$/i.test(cs.getPropertyValue('--alt'))&&a>34)K.insertAdjacentHTML('afterbegin',`<div class="cz-cim" style="height:${a.toFixed(0)}px">${[[8,.3,0],[30,.62,1],[56,.25,1],[74,.66,0],[90,.36,1]].map(([x,y,c])=>`<svg viewBox="-20 -30 40 34" style="left:${x}%;top:${(y*a-10).toFixed(0)}px"><path d="M-10 2Q-9 -8 -15 -14M0 2Q0 -10 1 -18M9 2Q9 -8 15 -13" fill="none" stroke="#5F7A3E" stroke-width="3.500" stroke-linecap="round"/>${c?`<circle cx="1" cy="-20" r="6" fill="${GK.gold}" stroke="${I}" stroke-width="2"/><circle cx="1" cy="-20" r="2" fill="${GK.terra}"/>`:''}</svg>`).join('')}</div>`)})}

/* ---------- Ders akışı ---------- */
function basla(L){acik=!!(L&&((L.lesson&&D[L.lesson.id]&&(L.mode==='lesson'||L.mode==='preview'))||(L.mode==='exam'&&U[L.ui]&&U[L.ui].lessons.some(l=>D[l.id]))));sah=null;sonOk=null;albüm=[];sonT={};$('#lesson').classList.toggle('cr',acik)}
function bitir(){acik=false;sah=null;albüm=[];$('#lesson').classList.remove('cr')}
function kare(el,ex,geri,ayni){if(!acik)return;cek();el.classList.add(geri?'cz-geri':ayni?'cz-ayni':'cz-gir');if(geri){SES.geri();if(!RM())el.insertAdjacentHTML('beforeend','<i class="cz-serit" aria-hidden="true"></i>')}else if(ayni)SES.kare();else SES.sayfa()}
/* Cevaptan sonra: karenin üstüne tek söz, kendi sesi ve ışın ya da sarsıntı */
const IYI=['OLDU!','YAŞA!','SÜPER!','TAMAM!'];
function sonuc(ok,ex){if(!acik)return;const canli=sah&&sah.svg.isConnected,K=canli?sah.kutu:$(ok?'#lbody .ia-kart.ok,#lbody .ia-evc':'#lbody .ia-kart.bad,#lbody .ia-evc')||$('#lbody .kv-tek,#lbody .kv-op'),host=canli?K:$('#lbody .ex');
 if(host){const r=(K||host).getBoundingClientRect(),q=host.getBoundingClientRect();if(!canli)host.style.position='relative';
  /* Sahne kendi sesini söylüyorsa üstüne ikinci yazı binmez; yanlışta tek söz TÜH! olur */
  if(!ok)sus=performance.now()+1000;
  setTimeout(()=>{if(host.isConnected&&!(ok&&canli&&host.querySelector('.cz-soz')))yaz(host,ok?IYI[Math.random()*IYI.length|0]:'TÜH!',r.left-q.left+r.width*(canli?.5:.62),r.top-q.top+(canli?Math.min(66,r.height*.18):6),'y',ok?null:'#F6C9B4',canli&&r.height<250?.66:canli?.9:.8)},ok?canli?240:60:0)}
 CANLI.tepki($('#lbody .qh .anka'),ok?'jump':'shake');if(canli){sah.kutu.querySelectorAll('svg.anka').forEach(a=>CANLI.tepki(a,ok?'jump':'shake'));if(ok)CANLI.kagit(sah.kutu,ex.boss?24:12)}
 if(canli){if(ok)yenile(sah.kutu,'cz-isin',900);else yenile(sah.kutu,'cz-sars',320);
  if(ok)sonOk={ex,svg:sah.svg,se:sah.ex}}
 ok?SES.oldu():SES.tuh()}
/* Doğru yapılan sahnenin son hali, çocuk bir sonraki adıma geçerken albüme girer */
function cek(){const o=sonOk;sonOk=null;if(!o||!o.svg.isConnected)return;const {ex,svg,se}=o,g=svg.querySelector('.ia-c'),H=(window.KV&&KV.cizilen(se))||250,vb=+svg.getAttribute('viewBox').split(' ')[3];/* teker: araba sahneden çıkıp gidiyor, geriye boş kare kalır */if(g&&se.sahne!=='teker'&&!albüm.some(a=>a.ex===ex))albüm.push({ex,ad:se.sahne,H:Math.min(H,vb,250),ic:g.innerHTML.replace(/ (data-k|data-d|data-r|data-c|role|tabindex|aria-label)="[^"]*"/g,'').replace(/ia-nab|ia-t/g,'')})}

/* ---------- Açılış: iki kare ---------- */
let zaman=[];
const kareSvg=(ic)=>`<svg viewBox="0 -36 360 226" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${ic}</svg>`;
const kareHtml=(k,i,vb)=>`<div class="cz-kare" style="--i:${i}">${vb?kareSvg(k.ic()).replace('0 -36 360 226',vb):kareSvg(k.ic())}<b class="cz-balon ${k.kuy||'sol'}" style="${k.yer}">${esc(k.soz)}</b></div>`;
/* Biçimler (js/ders-ayar.js ACILIS): iki kare · merak: ikinci kare dokununca açılır · tek kare · serit: iki kısa kare ve öğrenilecekler */
function acilis(l){const d=D[l.id];if(!acik||!d)return'';const b=acilisBicim(l.id),K=d.kare,og=(l.ogren||[]).slice(0,3);
 const ic=b==='tek'?kareHtml(K[0],0):b==='merak'?kareHtml(K[0],0)+`<button type="button" class="cz-kare cz-sor" style="--i:1" aria-label="Dokun, sonra ne olduğunu gör"><b>?</b><span>Dokun, gör!</span></button>`:
  b==='serit'?K.map((k,i)=>kareHtml(k,i,'0 22 360 164')).join('')+`<div class="cz-kare cz-ogr" style="--i:2">${og.map(x=>`<span>${iaPic(x[0])}</span>`).join('')}</div>`:K.map((k,i)=>kareHtml(k,i)).join('');
 return `<div class="moment cz-acilis cz-b-${b}" role="status"><h2>${esc(l.title.replace(/^Görev:\s*/,''))}</h2>${ic}<p class="cz-serh" style="--n:${b==='tek'?1:b==='merak'?9:b==='serit'?3:2}">${esc(d.is||l.is)}</p></div>`}
/* Kareler sırayla düşerken sesleri de düşer; hikâye (açıksa sesli okuma da) bitince bitti() çağrılır, Başla o zaman açılır */
function acilisSes(l,bitti){const d=D[l.id],kok=$('#lbody .cz-acilis');zaman.forEach(clearTimeout);zaman=[];if(!d||!kok){bitti&&bitti();return}
 const b=acilisBicim(l.id),K=d.kare,ilk=b==='tek'||b==='merak'?K.slice(0,1):K,A=850/DERS_HIZ,ek=(ms,f)=>zaman.push(setTimeout(()=>{if(kok.isConnected)f()},ms));let okundu=true;
 const oku=m=>{if(!(S.tts&&canSpeak))return;okundu=false;speak(m.join('. ')).then(()=>{const son=()=>{if(!nativeTTS()&&window.speechSynthesis&&speechSynthesis.speaking)setTimeout(son,150);else okundu=true};setTimeout(son,300)},()=>{okundu=true})};
 /* en az ms geçsin, okuma bitsin (en çok 12 sn), sonra f */
 const bekle=(ms,f)=>{const t0=performance.now(),bak=()=>{const g=performance.now()-t0;if(g>=ms&&(okundu||g>12000)){if(kok.isConnected)f()}else zaman.push(setTimeout(bak,okundu?Math.max(20,ms-g):200))};bak()};
 const ses1=(k,i)=>{ek(260/DERS_HIZ+i*A,SES.kare);if(k.ses)ek(520/DERS_HIZ+i*A,SES[k.ses]||sfx[k.ses]);ek(620/DERS_HIZ+i*A,()=>CANLI.konus(kok.querySelectorAll('.cz-kare')[i]))};
 if(!RM()){kok.querySelectorAll('.cz-kare>svg').forEach((v,i)=>CANLI.sirala(v,(.34+i*.85)/DERS_HIZ));CANLI.olc()}
 SES.sayfa();ilk.forEach(ses1);const N=b==='serit'?3:ilk.length;
 if(b!=='merak'){oku([l.title].concat(ilk.map(k=>k.soz),d.is||l.is));if(b==='serit')ek(260/DERS_HIZ+2*A,SES.kare);ek(260/DERS_HIZ+N*A,()=>sfx.chirp());bekle(950/DERS_HIZ+N*A,()=>bitti&&bitti());return}
 /* Merak: çocuk dokununca ikinci kare açılır; dokunmazsa bir süre sonra kendi açılır, kimse takılmaz */
 oku([l.title,K[0].soz]);const dg=kok.querySelector('.cz-sor');let ac=false;
 const goster=()=>{if(ac||!kok.isConnected)return;ac=true;const g=document.createElement('div');g.innerHTML=kareHtml(K[1],0);const y=g.firstElementChild;y.classList.add('acildi');dg.replaceWith(y);kok.classList.add('acildi');
  if(!RM())CANLI.sirala(y.querySelector('svg'),.12);SES.kare();if(K[1].ses)ek(230,SES[K[1].ses]||sfx[K[1].ses]);ek(320,()=>CANLI.konus(y));ek(620,()=>sfx.chirp());oku([K[1].soz,d.is||l.is]);bekle(900,()=>bitti&&bitti())};
 dg.addEventListener('click',e=>{e.stopPropagation();goster()});bekle(5200,goster)}
/* ---------- Bitiş: çocuğun oynadığı karelerden bir sayfa ---------- */
function son(m){if(!acik)return'';cek();if(m!=='lesson'||albüm.length<3)return'';const s=[],gor=new Set();
 const A=albüm,b=A[A.length-1];for(const a of A.slice(0,-1)){if(!gor.has(a.ad)&&s.length<2){gor.add(a.ad);s.push(a)}}for(const a of A.slice(0,-1)){if(s.length<2&&!s.includes(a))s.push(a)}s.unshift(b);
 [0,1,2].forEach(i=>setTimeout(()=>{if($('.cz-sayfa'))SES.kare()},300+i*260));
 return `<div class="cz-sayfa" aria-label="Bu dersin çizgi romanı">${s.map((a,i)=>`<div class="cz-kare" style="--i:${(i+2)%3}"><svg viewBox="0 0 360 ${a.H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${a.ic}</svg>${!i?`<span class="cz-son">${sozSvg('SON!','y')}</span>`:''}</div>`).join('')}</div>`}

const st=document.createElement('style');st.id='cizgi-css';st.textContent=`
.cr{--kc:var(--ink);--kg:color-mix(in srgb,var(--ink) 26%,transparent)}
/* Kâğıt: köşelerde baskı noktası */
.cr .lbody{background:radial-gradient(var(--line) 1.3px,transparent 1.5px) 0 0/11px 11px}
/* Konuşma balonu, resim kartı ve kelime kutusu: aynı biçimler, mürekkep çizgili */
.cr .qbub{border:3px solid var(--kc);box-shadow:3px 3px 0 var(--kg)}
.cr .qbub::before{left:-9px;width:14px;height:14px;border-left:3px solid var(--kc);border-bottom:3px solid var(--kc)}
.cr .ia-kart{border:3px solid var(--kc);border-bottom-width:3px;border-radius:12px;box-shadow:4px 4px 0 var(--kg)}
.cr .ia-kart .ia-pic,.cr .ia-evc .ia-pic{border-radius:6px}
.cr .ia-kartlar:not(.ia-sira) .ia-kart:nth-child(odd){rotate:-.8deg}.cr .ia-kartlar:not(.ia-sira) .ia-kart:nth-child(even){rotate:.8deg}
.cr .ia-kart[aria-pressed="true"]{border-color:var(--ember);box-shadow:4px 4px 0 color-mix(in srgb,var(--ember) 45%,transparent)}
.cr .ia-kart.ok{border-color:#4F8A3A}.cr .ia-kart.bad{border-color:var(--garnet)}
.cr .ia-evc{border:4px solid var(--kc);border-radius:12px;box-shadow:5px 5px 0 var(--kg);rotate:-1deg}
.cr .ia-evc.ok{border-color:#4F8A3A}.cr .ia-evc.bad{border-color:var(--garnet)}
.cr .kv-ad{border:3px solid var(--kc);border-radius:12px;box-shadow:4px 4px 0 var(--kg);background:color-mix(in srgb,#EBC27A 34%,var(--raised))}
.cr .kv-op .opt{border-width:3px;border-color:var(--kc)}
/* Kupa sınavında robotla karşılaşma şeridi yer kaplar: kartlar küçülür, ekran kaymaz */
.cr .ex:has(.arena) .ia-kartlar[data-n="3"]{grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.cr .ex:has(.arena) .ia-kartlar[data-n="3"]>:last-child{grid-column:auto;width:auto;justify-self:stretch}.cr .ex:has(.arena) .ia-kartlar[data-n="3"] .ia-kart{font-size:.88rem;padding:8px 5px 10px}.cr .ex:has(.arena) .ia-evc{width:min(52vw,23vh)}.cr .ex:has(.arena) .ia-evb button{height:62px}
/* Sahne: kare */
.cr .ia-stage{border:4px solid var(--kc)!important;border-radius:10px!important;box-shadow:5px 5px 0 var(--kg);overflow:hidden}
.cr .ia-stage>svg,.cr .ia-stage>.kv-ic{position:relative}
.cr .ia-stage::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(#2F2E24 1.2px,transparent 1.4px) 0 0/8px 8px;opacity:.16;-webkit-mask:linear-gradient(215deg,#000,transparent 46%);mask:linear-gradient(215deg,#000,transparent 46%)}
.cz-gok,.cz-cim{position:absolute;left:0;right:0;overflow:hidden;pointer-events:none}.cz-gok{top:0}.cz-cim{bottom:0}
.cz-gok svg{position:absolute;animation:czBulut var(--sn) ease-in-out infinite alternate}.cz-cim svg{position:absolute;width:34px;translate:-50% 0;transform-origin:50% 100%;animation:czOt 2.6s ease-in-out infinite alternate}
/* Ses yazıları */
.cz-soz{position:absolute;z-index:6;pointer-events:none;translate:-50% -50%;animation:czSoz 1s cubic-bezier(.2,1.5,.4,1) both}
.cz-soz.c{animation-duration:.8s}
.cz-soz svg,.cz-son svg{display:block;overflow:visible}
.cz-soz text,.cz-son text{font:700 32px/1 "Zilla Slab",var(--display),serif;letter-spacing:.5px}
.cz-hizli::before,.cz-isin::before{content:"";position:absolute;inset:0;z-index:4;pointer-events:none}
.cz-hizli::before{background:repeating-linear-gradient(180deg,transparent 0 15px,rgba(255,255,255,.85) 15px 18px,transparent 18px 41px);-webkit-mask:linear-gradient(90deg,transparent,#000 30%,transparent 72%) 0 0/220% 100%;mask:linear-gradient(90deg,transparent,#000 30%,transparent 72%) 0 0/220% 100%;animation:czHiz .4s linear both}
.cz-isin::before{background:repeating-conic-gradient(from 6deg at 50% 60%,rgba(255,243,196,.75) 0 7deg,transparent 7deg 18deg);-webkit-mask:radial-gradient(circle at 50% 60%,transparent 26%,#000 62%);mask:radial-gradient(circle at 50% 60%,transparent 26%,#000 62%);animation:czIsin .9s ease-out both}
.cz-sars{animation:czSars .3s linear}
.cz-serit{position:absolute;inset:0;z-index:7;pointer-events:none;background:repeating-linear-gradient(180deg,color-mix(in srgb,var(--ink) 34%,transparent) 0 3px,transparent 3px 9px);animation:czSerit .55s linear both}
.cr .ex{position:relative}
.cr:has(#lfoot.ok,#lfoot.bad) :is(.hintt,.flowh){display:none}
.cr .kv-band{border:2px solid var(--kc)}
.cr .bossband{border:3px solid var(--kc);border-radius:8px;box-shadow:4px 4px 0 var(--kg)}
/* Kareler: açılış ve bitiş sayfası */
.cz-kare{position:relative;min-height:0;border:4px solid var(--ink);border-radius:10px;overflow:hidden;box-shadow:5px 5px 0 color-mix(in srgb,var(--ink) 26%,transparent);background:#D6E9EA;animation:czKare calc(.42s*var(--hz,1)) cubic-bezier(.25,1.45,.45,1) both;animation-delay:calc((.22s + var(--i)*.85s)*var(--hz,1))}
.cz-kare:nth-of-type(odd){--e:-1.6deg}.cz-kare:nth-of-type(even){--e:1.6deg}
.cz-kare>svg{display:block;width:100%;height:100%}
.cz-kare::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(#2F2E24 1.2px,transparent 1.4px) 0 0/8px 8px;opacity:.15;-webkit-mask:linear-gradient(215deg,#000,transparent 50%);mask:linear-gradient(215deg,#000,transparent 50%)}
.moment.cz-acilis{display:flex;flex-direction:column;gap:12px;align-items:stretch;justify-content:center;width:min(100%,520px);margin:0 auto;height:100%;min-height:0;padding:2px 5px 8px 0;text-align:left;box-sizing:border-box}
.cz-acilis h2{margin:0;font-size:clamp(1.5rem,7vw,2.1rem);line-height:1.1;color:var(--terra);text-align:center}
.cz-acilis .cz-kare{flex:1 1 0;max-height:min(58vw,290px)}
/* Açılış biçimleri */
.cz-b-tek .cz-kare{max-height:min(66vw,330px)}.cz-b-tek .cz-balon{font-size:clamp(1.15rem,5vw,1.45rem)}.cz-b-tek .cz-serh{font-size:clamp(1.2rem,5vw,1.42rem)!important;padding:14px}
.cz-acilis.cz-b-serit{display:grid;gap:10px;grid-template-columns:.9fr 1fr;grid-template-rows:auto minmax(0,min(46vw,230px)) minmax(0,min(46vw,230px)) minmax(74px,min(24vw,120px));align-content:center}.cz-b-serit>:not(.cz-ogr,.cz-serh){grid-column:1/-1}.cz-b-serit .cz-kare{max-height:none}.cz-b-serit .cz-balon{white-space:normal;max-width:72%;box-sizing:border-box;overflow-wrap:anywhere;font-size:clamp(.88rem,3.75vw,1.12rem);padding:6px 10px}.cz-b-serit .cz-serh{display:grid;place-content:center;padding:6px 10px;font-size:clamp(.98rem,3.9vw,1.15rem)!important}.cz-b-serit .cz-ogr{display:flex;align-items:center;justify-content:space-evenly;padding:0 4px;background:color-mix(in srgb,#EBC27A 22%,var(--raised))}.cz-ogr span{flex:0 1 31%;aspect-ratio:1}.cz-ogr svg{width:100%;height:100%;display:block}
.cz-sor{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;width:100%;padding:0;cursor:pointer;color:#2F2E24;background:repeating-conic-gradient(from 4deg at 50% 50%,#F1DCCB 0 9deg,#EBC27A 9deg 18deg)!important;font:800 clamp(1.05rem,4.6vw,1.3rem)/1.1 var(--body)}
.cz-sor b{display:block;font:800 clamp(3rem,17vw,4.6rem)/1 var(--display,var(--body));color:var(--terra);-webkit-text-stroke:2px #2F2E24}.cz-sor span{padding:5px 13px;border:3px solid #2F2E24;border-radius:14px;background:#FFFDF7}.cz-sor:focus-visible{outline:4px solid var(--focus);outline-offset:3px}
@media (prefers-reduced-motion:no-preference){.cz-sor b{animation:czSor 1.1s 1.2s ease-in-out infinite}}@keyframes czSor{0%,100%{scale:1;rotate:-4deg}50%{scale:1.14;rotate:5deg}}
.cz-b-merak:not(.acildi) .cz-serh{visibility:hidden;animation:none}.cz-b-merak .cz-serh{animation-delay:.55s}.cz-kare.acildi{animation-delay:0s}.cz-kare.acildi .cz-balon{animation-delay:.24s}.cz-kare.acildi>svg{animation-delay:0s}
.cz-serh{margin:0;max-width:none!important;padding:10px 14px;border:3px solid var(--ink);border-radius:8px;background:color-mix(in srgb,#EBC27A 34%,var(--raised));color:var(--ink)!important;font-size:clamp(1.08rem,4.4vw,1.25rem)!important;font-weight:700;line-height:1.25;text-align:center;box-shadow:4px 4px 0 color-mix(in srgb,var(--ink) 26%,transparent);animation:czKare calc(.4s*var(--hz,1)) calc((.25s + var(--n,2)*.85s)*var(--hz,1)) cubic-bezier(.25,1.45,.45,1) both}
.cz-balon{position:absolute;max-width:70%;box-sizing:border-box;overflow-wrap:break-word;padding:8px 13px;border:3px solid #2F2E24;border-radius:16px;background:#FFFDF7;color:#2F2E24;font:800 clamp(1rem,4.4vw,1.25rem)/1.15 var(--body);text-align:center;animation:czBalon calc(.34s*var(--hz,1)) cubic-bezier(.3,1.6,.5,1) both;animation-delay:calc((.55s + var(--i,0)*.85s)*var(--hz,1))}
.cz-kare .cz-balon{animation-delay:calc((.55s + var(--i)*.85s)*var(--hz,1))}
.cz-balon::after{content:"";position:absolute;bottom:-12px;width:17px;height:14px;background:#FFFDF7;border:solid #2F2E24;border-width:0 3px 3px 0;clip-path:polygon(0 0,100% 0,100% 100%)}
.cz-balon.sol::after{left:22px;border-width:0 0 3px 3px;clip-path:polygon(0 0,100% 0,0 100%);transform:none}
.cz-balon.sag::after{right:22px}
.cz-sayfa{display:grid;grid-template-columns:1.5fr 1fr;grid-template-rows:1fr 1fr;gap:9px;width:min(100%,440px);height:clamp(148px,23vh,210px);padding:0 5px 5px 0}
.cz-sayfa .cz-kare{animation-delay:calc(.3s + var(--i)*.26s)}
.cz-sayfa .cz-kare:nth-child(1){grid-row:1/-1}
.cz-son{position:absolute;left:4px;top:0;animation:czBalon .4s 1.15s cubic-bezier(.3,1.6,.5,1) both}.cz-son svg{width:92px;height:auto}
.cr .dsx:has(.cz-sayfa)>.ds-ank{display:none}
.cr .dsx:has(.cz-sayfa){gap:clamp(9px,1.7vh,18px);padding-top:4px}
.cr .cz-sayfa~.kv-ogr .ia-pic{width:54px}
.cr .mo-boss .mo-stage{border:4px solid var(--ink);border-radius:12px;overflow:hidden;box-shadow:5px 5px 0 color-mix(in srgb,var(--ink) 26%,transparent);background:repeating-conic-gradient(from 4deg at 50% 60%,#F1DCCB 0 9deg,#EBC27A 9deg 18deg)}
.cr .mo-boss .mo-sun{display:none}
/* Kısa ekran (MEYDAN_SURE): her şey ilk üçte birde yerine oturur */
.mo-boss .mo-ank{animation-duration:.34s}.mo-boss .mo-fl{animation-duration:.3s;animation-delay:.1s}.mo-boss .mo-h{animation-duration:.24s;animation-delay:.03s}.mo-boss .mo-p{animation-duration:.22s;animation-delay:.08s}.mo-boss .bosstag{animation-duration:.2s;animation-delay:0s}.mo-boss .mo-stage{animation-duration:.3s;animation-delay:.24s}.mo-boss .mo-spark i{animation-duration:.55s}
/* Çizimin içindeki hareketler */
.cz-kare svg g[class^="cz-"]{transform-box:fill-box;transform-origin:50% 50%}
.cz-kare svg .cz-zip{transform-origin:50% 100%;animation:czZip .9s ease-in-out infinite alternate}
.cz-kare svg .cz-tit{animation:czTit .5s linear infinite}
.cz-kare svg .cz-kac{animation:czKac 2.2s .7s cubic-bezier(.5,0,.8,.6) infinite}
.cz-kare svg .cz-don{animation:czDon 2.2s linear infinite}
.cz-kare svg .cz-nod{animation:czDon 2.2s linear infinite reverse}
.cz-kare svg .cz-sal{animation:czSal 1.6s ease-in-out infinite alternate}
@keyframes czSoz{0%{transform:scale(.2) rotate(var(--r));opacity:0}22%{transform:scale(1.12) rotate(var(--r));opacity:1}34%,74%{transform:scale(1) rotate(var(--r));opacity:1}100%{transform:scale(1.06) translateY(-14px) rotate(var(--r));opacity:0}}
@keyframes czHiz{from{-webkit-mask-position:100% 0;mask-position:100% 0;opacity:1}to{-webkit-mask-position:0 0;mask-position:0 0;opacity:.2}}
@keyframes czIsin{0%{opacity:0;transform:scale(.7) rotate(-6deg)}30%{opacity:1}100%{opacity:0;transform:scale(1.35) rotate(5deg)}}
@keyframes czSars{0%,100%{transform:none}15%{transform:translate(-5px,3px)}35%{transform:translate(5px,-3px)}55%{transform:translate(-3px,-2px)}78%{transform:translate(2px,2px)}}
@keyframes czSerit{0%{opacity:1;background-position:0 0}80%{opacity:1}100%{opacity:0;background-position:0 -120px}}
@keyframes czKare{0%{transform:translateY(-26px) scale(1.12) rotate(var(--e,0deg));opacity:0}100%{transform:none;opacity:1}}
@keyframes czBalon{0%{transform:scale(.2);opacity:0}100%{transform:none;opacity:1}}
@keyframes czBulut{to{transform:translateX(calc(var(--g)*26px))}}
@keyframes czOt{from{transform:rotate(-5deg)}to{transform:rotate(6deg)}}
@keyframes czZip{from{transform:translateY(0) scale(1.05,.95)}to{transform:translateY(-10px) scale(.98,1.03)}}
@keyframes czTit{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes czKac{0%{translate:0 0;rotate:0deg}70%,100%{translate:150px 66px;rotate:540deg}}
@keyframes czDon{to{transform:rotate(360deg)}}
@keyframes czSal{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
@keyframes czGeri{0%{transform:translateX(-46px);opacity:.2}100%{transform:none;opacity:1}}
@keyframes czGir{0%{transform:translateX(60px) rotate(2.4deg);opacity:0}70%{transform:translateX(-4px) rotate(-.4deg);opacity:1}100%{transform:none;opacity:1}}
@media (prefers-reduced-motion:no-preference){.cr .lbody .ex.cz-gir:not(:has(.kv-yer)){animation:czGir calc(.34s*var(--hz,1)) cubic-bezier(.2,.8,.3,1) both}.cr .lbody .ex.cz-geri:not(:has(.kv-yer)){animation:czGeri calc(.4s*var(--hz,1)) cubic-bezier(.2,.8,.3,1) both}}
@media (orientation:portrait) and (max-width:640px){.cr .lbody .ex>.ia-w,.cr .lbody .ex>.kv-w,.cr .kv-kel>.kv-w{margin-inline:0;padding:0 5px 6px 0}.cr .ia-stage{max-height:calc(100vw/var(--o)*1.55)}
 /* Cevap paneli açılınca ders kaymasın: kare göğünden ve çimeninden biraz verir, işi biten şeritler çekilir */
 .cr .lbody .ex:has(>.kv-w .kv-perde){height:100%;min-height:0}.cr .kv-w .kv-perde{min-height:128px}}
@media (orientation:portrait) and (max-height:720px){.cr .kv-res .ia-pic{max-width:78px!important}.cr .lbody .ex{gap:7px}.cr .bossband{padding-block:7px}.cr:has(#lfoot.ok,#lfoot.bad) .kv-band{display:none}.cr:has(#lfoot.ok,#lfoot.bad) .kv-res .ia-pic{max-width:60px!important}}
@media (orientation:landscape) and (max-height:620px){.cr .mo-boss .mo-stage{width:230px;height:128px}.cr .mo-boss .mo-ank .anka{width:118px;height:auto}.cr .mo-boss{gap:4px;padding:0}.cz-acilis{gap:8px!important}.cz-acilis h2{font-size:1.3rem}.cz-serh{padding:5px 14px;font-size:1rem!important}.cz-balon{font-size:.95rem;padding:5px 11px;white-space:normal}.moment.cz-acilis{width:min(100%,760px);display:grid;justify-items:stretch;align-items:stretch;grid-template-columns:1fr 1fr;grid-template-rows:auto minmax(0,1fr) auto}.cz-acilis h2,.cz-serh{grid-column:1/-1}.cz-acilis .cz-kare{max-height:none}.moment.cz-acilis.cz-b-serit{grid-template-columns:1fr 1fr;grid-template-rows:auto minmax(0,1fr) 64px}.cz-b-serit>h2{grid-column:1/-1}.cz-b-serit>.cz-kare,.cz-b-serit .cz-serh{grid-column:auto!important}.cz-b-serit .cz-balon{font-size:.8rem;padding:4px 9px}.cz-b-serit .cz-ogr span{flex:none;height:92%}.moment.cz-acilis.cz-b-tek{grid-template-columns:1.25fr 1fr;grid-template-rows:auto minmax(0,1fr)}.cz-b-tek .cz-kare{max-height:none}.cz-b-tek .cz-serh{grid-column:auto;display:grid;place-content:center}.cz-b-tek .cz-balon{font-size:1rem}}
/* Kısa telefon ekranında kareler küçülüp okunmaz olmasın; içerik gerektiğinde kayabilsin. */
@media (orientation:portrait) and (max-height:720px){
 .moment.cz-acilis{height:auto;min-height:100%;justify-content:flex-start;gap:8px;padding-bottom:10px}
 .cz-acilis .cz-kare{flex:0 0 auto;height:clamp(123px,38vw,172px);max-height:none}
 .cz-b-tek .cz-kare{height:clamp(160px,54vw,238px)}
 .moment.cz-acilis.cz-b-serit{grid-template-rows:auto repeat(2, minmax(120px,36vw)) minmax(74px,auto)}
 .cz-b-serit .cz-kare,.cz-b-serit .cz-ogr{height:auto}
}
@media (prefers-reduced-motion:reduce){.cz-soz,.cz-kare,.cz-balon,.cz-serh,.cz-son,.cz-gok svg,.cz-cim svg,.cz-kare svg *{animation:none!important}}
`;document.head.appendChild(st);
const EK={};
return{EK,ekle:o=>Object.assign(EK,o),yaz:(id,d)=>{D[id]=d},var:id=>!!D[id]&&acilisVar(id),get acik(){return acik},basla,bitir,kare,sonuc,sahne,ses,acilis,acilisSes,son,SES,SOZ}})();
window.CIZGI=CIZGI;
