/* #BilimKıvılcımı · İlk Adım sahneleri (OYN): parmakla oynanan minik deneyler. Motor: js/ilkadim-motor.js
   Her sahnede bir şey gerçekten olur: top yuvarlanır, terazi iner, lamba yanar. Yanlış deneme de bir deneydir. */
'use strict';
(function(){
const I=GK.ink,S3='stroke="#2F2E24" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"',{teker,araba}=RES._;
const q=(s,a)=>s.querySelector(`[data-a="${a}"]`),T=(n,t)=>{if(n)n.setAttribute('transform',t)};
const lerp=(a,b,t)=>a+(b-a)*Math.min(1,t),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const Anka=(x,y,sz,m)=>typeof anka!=='function'?'':anka(m||'happy',sz).replace('<svg ',`<svg x="${x-sz/2}" y="${y-sz*.956}" `);
const bahce=(H,g)=>`<rect width="360" height="${H}" fill="#D6E9EA"/><circle cx="318" cy="40" r="22" fill="#FBE3A0"/><path d="M-10 ${g-18}Q70 ${g-66} 160 ${g-22}T370 ${g-34}V${H}H-10Z" fill="#B7CB95"/><rect y="${g}" width="360" height="${H-g}" fill="#93AC6C"/><path d="M0 ${g}H360" stroke="${I}" stroke-width="3"/>`;
const oda=(H,g,gece)=>`<rect width="360" height="${H}" fill="${gece?'#2C3452':'#F1E2BF'}"/><rect y="${g}" width="360" height="${H-g}" fill="${gece?'#3B3A4E':'#C99E6C'}"/><path d="M0 ${g}H360" stroke="${I}" stroke-width="3"/>`;
/* Seçenek tepsisi */
const tepsi=(y,h)=>`<rect x="10" y="${y}" width="340" height="${h}" rx="18" fill="#FBF6EA" ${S3}/>`;
const kart=(k,x,y,w,h,ic,o)=>{o=o||{};return `<g data-k="${k}" aria-label="${o.ad||k}" ${o.d?'data-d':''}><g class="${o.nab?'ia-nab':''}"><rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="14" fill="${o.f||'#F3E6C6'}" ${S3}/>${ic}</g></g>`};
const damga=(x,y,ok)=>`<circle cx="${x}" cy="${y}" r="13" fill="${ok?'#4F8A3A':'#B23A2A'}" stroke="#fff" stroke-width="3"/><path d="${ok?`M${x-6} ${y}l4.5 5 8 -9`:`M${x-5} ${y-5}l10 10M${x+5} ${y-5}l-10 10`}" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;

/* ================= MEKANİK ================= */
/* Topu it: labutlar devrilir */
OYN.it={H:250,ip:'Topa dokun ya da onu sağa it.',coz:()=>['top'],
 bas:ex=>({x:112,v:0,t:0,n:ex.sayi||3}),parmak:s=>s.v?null:{x:106,y:178,x2:190,y2:178},bitti:s=>s.t>1,
 dokun(s,k,A){if(s.v||s.t)return;s.v=300;A.ses('whoosh')},
 ciz(s){const L=Array.from({length:s.n},(_,i)=>{const x=268+(i%3)*24+(i>2?12:0),y=198;return `<g data-a="p${i}"><g transform="translate(${x} ${y})"><path d="M-8 0Q-13 -18 -5 -30Q-9 -46 0 -47Q9 -46 5 -30Q13 -18 8 0Z" fill="#FFF8EC" ${S3}/><path d="M-5.500 -31H5.500" stroke="${GK.red}" stroke-width="5"/></g></g>`}).reverse().join('');
  return bahce(250,198)+Anka(40,200,72,s.t?'cheer':'happy')+L+`<g data-k="top" data-d aria-label="Top"><circle cx="112" cy="170" r="42" fill="transparent"/><g data-a="top">${RES.top()}</g></g>`},
 hareket(svg,s,dt,A){if(s.v>0){s.x+=s.v*dt;s.v=Math.max(s.t?170:0,s.v-60*dt);if(s.x>232&&!s.t){s.t=.001;A.ses('thud')}if(s.x>430)s.v=0}
  if(s.t)s.t+=dt;T(q(svg,'top'),`translate(${s.x.toFixed(1)} 171) scale(.75) rotate(${((s.x-112)*2.1).toFixed(0)})`);
  if(s.t)for(let i=0;i<s.n;i++){const a=cl((s.t-i*.06)/.4,0,1),yn=i%2?-1:1,px=268+(i%3)*24+(i>2?12:0);T(q(svg,'p'+i),`translate(${(yn*a*8).toFixed(1)} ${(-Math.sin(a*Math.PI)*30).toFixed(1)}) rotate(${(yn*a*88).toFixed(1)} ${px} 192)`)}}};
/* Arabayı ipinden çek */
OYN.cek={H:250,ip:'İpin ucundaki halkayı kendine doğru çek.',coz:()=>['ip','ip','ip'],
 bas:()=>({x:270,h:270}),parmak:s=>s.h<140?null:{x:s.x-88,y:178,x2:s.x-150,y2:178},bitti:s=>s.x<142,
 dokun(s,k,A){s.h=Math.max(130,s.h-60);A.ses('whoosh')},
 ciz(s){return bahce(250,198)+Anka(44,200,84,s.h<140?'cheer':'wow')+`<g data-a="ar"><path d="M-84 -14Q-60 4 -42 -14" fill="none" stroke="${GK.rust}" stroke-width="5"/><path d="M-42 -42H44L36 -12H-34Z" fill="${GK.red}" ${S3}/>${teker(-22,-10,11)}${teker(24,-10,11)}<path d="M-26 -42Q-28 -70 -10 -72Q8 -70 6 -42Z" fill="#F3D06B" ${S3}/><path d="M-20 -58H0M-22 -50H2M-10 -70V-42" stroke="#B98A2C" stroke-width="2.500"/><path d="M8 -42Q8 -62 24 -62Q38 -60 36 -42Z" fill="#E2553A" ${S3}/></g><g data-k="ip" data-d aria-label="İp"><g data-a="hl"><circle r="30" fill="transparent"/><circle r="13" fill="none" stroke="${I}" stroke-width="11"/><circle r="13" fill="none" stroke="${GK.gold}" stroke-width="6"/></g></g>`},
 hareket(svg,s,dt){s.x=s.x+(s.h-s.x)*Math.min(1,dt*6);if(s.x-s.h<1)s.x=s.h;T(q(svg,'ar'),`translate(${s.x.toFixed(1)} 208)`);T(q(svg,'hl'),`translate(${(s.x-96).toFixed(1)} 190)`)}};
/* Yokuş: top yuvarlanır, küp kalır */
OYN.yokus={H:260,ip:'Önce topa, sonra kutuya dokun. Ne oluyor, bak.',coz:()=>['top','kup'],
 bas:()=>({t:0,k:0,to:0,ko:0}),parmak:s=>!s.to?{x:58,y:78}:!s.ko?{x:236,y:78}:null,bitti:s=>s.t>=1&&s.k>=1,
 dokun(s,k,A){if(k==='top'&&!s.to){s.to=1;A.ses('whoosh')}if(k==='kup'&&!s.ko){s.ko=1;A.ses('thud')}},
 ciz(s){const r=x=>`<path d="M${x} 104L${x+118} 212H${x}Z" fill="#D9B27C" ${S3}/>`;
  return bahce(260,212)+r(28)+r(206)+`<g data-k="top" aria-label="Top"><circle cx="58" cy="90" r="38" fill="transparent"/><g data-a="to">${RES.top()}</g></g><g data-k="kup" aria-label="Kutu"><circle cx="236" cy="90" r="38" fill="transparent"/><g data-a="ku">${RES.kutu()}</g></g>`},
 hareket(svg,s,dt){if(s.to&&s.t<1)s.t=Math.min(1,s.t+dt*(.35+s.t*1.6));if(s.ko&&s.k<1)s.k=Math.min(1,s.k+dt*(.3+s.k*1.1));
  const p=s.t,x=p<.72?56+p/.72*106:162+(p-.72)/.28*20,y=p<.72?100+p/.72*88:189;T(q(svg,'to'),`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(.58) rotate(${(p*560).toFixed(0)})`);
  /* Kutu yuvarlanmaz ama dik yokuşta kayar: top gibi dönmeden, sürtünme yüzünden daha yavaş iner; dipte devrilip yere oturur. */
  const k=s.k,a=Math.min(1,k/.75),b=k>.75?(k-.75)/.25:0,kx=244+a*70+b*20,ky=100+a*64+b*29,kr=42.5*(1-b);T(q(svg,'ku'),`translate(${kx.toFixed(1)} ${ky.toFixed(1)}) rotate(${kr.toFixed(1)}) scale(.52)`)}};
/* Arabaya teker tak */
OYN.teker={H:290,ip:'Hangi teker yuvarlanır? Onu arabaya tak.',coz:()=>['u','k','y'],
 bas:()=>({sec:null,t:0,x:0}),parmak:s=>s.sec?null:{x:68,y:238,x2:150,y2:150},bitti:s=>s.sec==='y'&&s.x>250,
 dokun(s,k,A){if(s.sec==='y')return;s.sec=k;s.t=0;s.x=0;A.ses(k==='y'?'on':'thud')},
 ciz(s,ex){return bahce(290,166)+`<g data-a="ar"><g transform="scale(1.55)">${araba(s.sec||'',ex.renk||GK.terra)}</g></g>`+(s.sec?'':`<g fill="none" stroke="${GK.ember}" stroke-width="3" stroke-dasharray="6 5"><circle cx="109" cy="149" r="19"/><circle cx="173" cy="149" r="19"/></g>`)+
  tepsi(186,96)+[['y',68,`<circle cx="0" cy="0" r="24" fill="#3A392F" ${S3}/><circle r="10" fill="${GK.sand}" ${S3}/>`,'Yuvarlak'],['k',180,`<rect x="-22" y="-22" width="44" height="44" rx="3" fill="#3A392F" ${S3}/><circle r="8" fill="${GK.sand}"/>`,'Kare'],['u',292,`<path d="M0 -26L27 21H-27Z" fill="#3A392F" ${S3}/><circle cy="4" r="8" fill="${GK.sand}"/>`,'Üçgen']].map(([k,x,g,ad])=>`<g data-k="${k}" data-d aria-label="${ad} teker"><circle cx="${x}" cy="234" r="40" fill="transparent"/><g transform="translate(${x} 234)">${g}</g></g>`).join('')},
 hareket(svg,s,dt,A){const a=q(svg,'ar');let y=118,r=0;if(s.sec){s.t+=dt;if(s.sec==='y')s.x+=dt*(40+s.t*210);else{const p=Math.max(0,1-s.t/1.300);y-=Math.abs(Math.sin(s.t*9))*13*p;r=Math.sin(s.t*9)*8*p;s.x=0;if(s.t>1.500){s.sec=null;s.t=0;A.yenile();return}}}
  T(a,`translate(${(140+s.x).toFixed(1)} ${(y).toFixed(1)}) rotate(${r.toFixed(1)})`)}};
/* Tahterevalli: kediyi yukarı kaldır */
OYN.tahter={H:300,ip:'Ağır olan aşağı iner. Kedi yukarı çıksın.',coz:()=>['fare','fil'],
 bas:()=>({s:null,a:-13,v:0,t:0}),parmak:s=>s.s?null:{x:110,y:248,x2:262,y2:130},bitti:s=>s.s==='fil'&&s.a>12&&s.t>.7,
 dokun(s,k,A){if(s.s==='fil')return;s.s=k;s.t=0;A.ses('thud')},
 ciz(s){return bahce(300,180)+`<path d="M180 128L154 180H206Z" fill="${GK.rust}" ${S3}/><g data-a="tah"><rect x="40" y="121" width="280" height="13" rx="6" fill="${GK.gold}" ${S3}/><g transform="translate(76 86) scale(.8)">${RES.kedi()}</g>${s.s==='fare'?`<g transform="translate(284 100) scale(.62)">${RES.fare()}</g>`:s.s==='fil'?`<g transform="translate(276 72) scale(1.150)">${RES.fil()}</g>`:''}</g><circle cx="180" cy="128" r="6" fill="${GK.cream}" ${S3}/>`+
  tepsi(202,90)+(s.s==='fare'?'':`<g data-k="fare" data-d aria-label="Fare"><circle cx="110" cy="247" r="42" fill="transparent"/><g transform="translate(110 246) scale(.62)">${RES.fare()}</g></g>`)+(s.s==='fil'?'':`<g data-k="fil" data-d aria-label="Fil"><circle cx="250" cy="247" r="44" fill="transparent"/><g transform="translate(250 247) scale(.88)">${RES.fil()}</g></g>`)},
 hareket(svg,s,dt){s.t+=dt;const h=s.s==='fil'?13.500:s.s==='fare'?-9.500:-13;s.v=(s.v+(h-s.a)*70*dt)*Math.pow(.02,dt);s.a=cl(s.a+s.v*dt,-14,14);T(q(svg,'tah'),`rotate(${s.a.toFixed(2)} 180 128)`)}};
/* Dengele: iki yana eşit elma */
OYN.denge={H:300,ip:'İki tarafta aynı sayıda elma olsun.',coz:ex=>Array(ex.sol||2).fill('ekle'),
 bas:()=>({n:0,a:-13,v:0,t:0}),parmak:(s,ex)=>s.n<(ex.sol||2)?{x:180,y:250,x2:282,y2:110}:s.n>(ex.sol||2)?{x:282,y:100}:null,bitti:(s,ex)=>s.n===(ex.sol||2)&&s.t>.9,
 dokun(s,k,A){if(k==='ekle'&&s.n<5)s.n++;if(k==='al'&&s.n)s.n--;s.t=0;A.ses('pick')},
 ciz(s,ex){const el=(x,y)=>`<circle cx="${x}" cy="${y}" r="13" fill="#D8412F" ${S3}/><path d="M${x} ${y-12}q1 -7 7 -8" fill="none" stroke="${GK.green}" stroke-width="4" stroke-linecap="round"/>`;
  const yig=(cx,n)=>Array.from({length:n},(_,i)=>{const s0=i<3?i:i-3,r=i<3?0:1;return el(cx+(s0-(Math.min(3,n)-1)/2+(r?.5:0))*26,107-r*22)}).join('');
  return bahce(300,180)+`<path d="M180 128L154 180H206Z" fill="${GK.rust}" ${S3}/><g data-a="tah"><rect x="40" y="121" width="280" height="13" rx="6" fill="${GK.gold}" ${S3}/>${yig(82,ex.sol||2)}<g data-k="al" aria-label="Bir elma geri al"><rect x="226" y="60" width="104" height="62" fill="transparent"/>${yig(278,s.n)}</g></g><circle cx="180" cy="128" r="6" fill="${GK.cream}" ${S3}/>`+
  tepsi(202,90)+`<g data-k="ekle" data-d aria-label="Bir elma koy"><rect x="120" y="206" width="120" height="82" fill="transparent"/>${el(154,238)}${el(180,232)}${el(206,238)}<path d="M130 242H230L220 278H140Z" fill="#C79A63" ${S3}/><path d="M136 254H224M139 266H221" stroke="#8E6233" stroke-width="3"/></g>`},
 hareket(svg,s,dt,A,ex){s.t+=dt;const h=cl((s.n-(ex.sol||2))*7,-13,13);s.v=(s.v+(h-s.a)*70*dt)*Math.pow(.02,dt);s.a=cl(s.a+s.v*dt,-14,14);T(q(svg,'tah'),`rotate(${s.a.toFixed(2)} 180 128)`)}};
/* Dişliyi çevir: öteki ters döner, bayrak yükselir */
OYN.cevir={H:270,ip:'Turuncu dişliyi parmağınla çevir.',coz:()=>Array(8).fill('g1'),
 bas:()=>({a:0,h:0,p:0}),parmak:s=>s.p>1?null:{x:104,y:112,x2:154,y2:150},bitti:s=>s.p>=1&&s.h-s.a<.05,
 cevir(s,k,d,A){s.h+=d;s.a+=d;s.p=Math.min(1,s.p+Math.abs(d)/11);if((s.tk=(s.tk||0)+Math.abs(d))>.62){s.tk=0;A.ses('tick')}},
 dokun(s,k,A){s.h+=1.500;s.p=Math.min(1,s.p+.140);A.ses('tick')},
 ciz(){return bahce(270,224)+`<path d="M318 60V224" stroke="${I}" stroke-width="8" stroke-linecap="round"/><path d="M318 62V222" stroke="${GK.steel}" stroke-width="3"/><circle cx="318" cy="56" r="7" fill="${GK.gold}" ${S3}/><g data-a="by"><path d="M314 0H252L264 17L252 34H314Z" fill="${GK.red}" ${S3}/>${yzStar(288,17,10)}</g><path d="M236 160L314 210" stroke="${GK.rust}" stroke-width="3" stroke-dasharray="6 4"/>
  <rect x="96" y="150" width="16" height="74" fill="${GK.rust}" ${S3}/><rect x="207" y="150" width="16" height="74" fill="${GK.rust}" ${S3}/><g data-a="g2">${gGear(0,0,54,14,GK.oliveL)}</g><g data-k="g1" data-r data-cx="104" data-cy="150" aria-label="Dişli"><circle cx="104" cy="150" r="66" fill="transparent"/><g data-a="g1">${gGear(0,0,62,16,GK.ember)}<circle cx="40" cy="0" r="10" fill="${GK.cream}" ${S3}/></g></g>`},
 hareket(svg,s,dt){s.a+=(s.h-s.a)*Math.min(1,dt*7);const d=s.a*180/Math.PI;T(q(svg,'g1'),`translate(104 150) rotate(${d.toFixed(1)})`);T(q(svg,'g2'),`translate(215 150) rotate(${(-d*16/14+12.800).toFixed(1)})`);T(q(svg,'by'),`translate(0 ${(182-114*s.p).toFixed(1)})`)}};
/* Eksik dişliyi tak: üçü değince atlıkarınca döner */
OYN.dislitak={H:300,ip:'Boşluğa tam sığan dişliyi bul.',coz:ex=>ex.r===36?['48','36']:['24','48'],
 bas:()=>({s:null,t:0,a:0}),parmak:s=>s.s?null:{x:180,y:246,x2:180,y2:112},bitti:(s,ex)=>s.s===String(ex.r||48)&&s.t>1.300,
 dokun(s,k,A,ex){if(s.s===String(ex.r||48))return;s.s=k;s.t=0;A.ses(k===String(ex.r||48)?'motor':'thud')},
 geo:ex=>{const R=ex.r||48;return{R,r:34,x1:180-34-R+5,x3:180+34+R-5,y:112}},
 ciz(s,ex){const g=this.geo(ex),dn=r=>Math.max(7,Math.round(r/3.800)),op=[24,36,48];
  return oda(300,180)+`<g data-a="g1">${gGear(0,0,g.r,dn(g.r),GK.ember)}</g><g data-a="g3">${gGear(0,0,g.r,dn(g.r),GK.blue)}</g><g transform="translate(${g.x3} ${g.y-g.r-6})"><path d="M0 6V-14" stroke="${I}" stroke-width="5"/><g data-a="at">${[0,1,2,3].map(i=>`<g transform="rotate(${i*90})"><path d="M0 0H26" stroke="${I}" stroke-width="4"/><circle cx="27" r="7" fill="${[GK.red,GK.yellow,GK.oliveL,GK.ember][i]}" ${S3}/></g>`).join('')}</g></g>
   ${s.s?`<g data-a="g2">${gGear(0,0,+s.s,dn(+s.s),GK.oliveL)}</g>`:`<circle cx="180" cy="${g.y}" r="${g.R-3}" fill="none" stroke="${GK.ember}" stroke-width="4" stroke-dasharray="8 6"/>`}<circle cx="180" cy="${g.y}" r="4" fill="${I}"/>`+
  tepsi(190,106)+op.map((r,i)=>s.s===String(r)?'':`<g data-k="${r}" data-d aria-label="${['Küçük','Orta','Büyük'][i]} dişli"><circle cx="${[58,162,286][i]}" cy="243" r="${Math.max(34,r)}" fill="transparent"/><g transform="translate(${[58,162,286][i]} 243)">${gGear(0,0,r,dn(r),GK.oliveL)}</g></g>`).join('')},
 hareket(svg,s,dt,A,ex){const g=this.geo(ex),ok=s.s===String(g.R);s.t+=dt;s.a+=dt*90;if(ok)s.b=(s.b||0)+dt*90;
  const y=!s.s||ok||+s.s>g.R?g.y:g.y;T(q(svg,'g1'),`translate(${g.x1} ${g.y}) rotate(${s.a.toFixed(1)})`);T(q(svg,'g3'),`translate(${g.x3} ${g.y}) rotate(${(s.b||0).toFixed(1)})`);T(q(svg,'at'),`rotate(${((s.b||0)*1.500).toFixed(1)})`);
  let r2=ok?-s.a*g.r/g.R+9:0,dx=0,dy=0;if(s.s&&!ok){const p=cl((s.t-.700)/.45,0,1);if(+s.s>g.R)dx=Math.sin(s.t*40)*3*(1-p);dy=p*p*130;if(s.t>1.200){s.s=null;A.yenile();return}}
  T(q(svg,'g2'),`translate(${(180+dx).toFixed(1)} ${(y+dy).toFixed(1)}) rotate(${r2.toFixed(1)})`)}};

/* ================= ELEKTRONİK ================= */
/* Pili yerine tak */
OYN.pil={H:280,ip:'Pili boş yere koy.',coz:()=>['pil'],
 bas:()=>({v:0,t:0}),parmak:s=>s.v?null:{x:180,y:238,x2:150,y2:122},bitti:s=>s.v&&s.t>1.100,
 dokun(s,k,A){if(s.v)return;s.v=1;s.t=0;A.ses('on')},
 ciz(s,ex){const rob=ex.ne==='robot',slot=(x,y)=>`<rect x="${x-40}" y="${y-22}" width="80" height="44" rx="8" fill="#3A392F" ${S3}/>${s.v?`<g transform="translate(${x} ${y}) scale(.98)">${RES.pil()}</g>`:`<rect x="${x-33}" y="${y-15}" width="66" height="30" rx="5" fill="none" stroke="${GK.ember}" stroke-width="3" stroke-dasharray="6 5"/>`}`;
  return oda(280,176,!rob)+(rob?`<g data-a="rb"><path d="M118 176V160M242 176V160" stroke="${I}" stroke-width="16" stroke-linecap="round"/><rect x="100" y="84" width="160" height="80" rx="16" fill="${GK.steel}" ${S3}/><rect x="124" y="20" width="112" height="60" rx="18" fill="${GK.olive}" ${S3}/><path d="M180 20V8" stroke="${I}" stroke-width="5"/><circle cx="180" cy="7" r="7" fill="${s.v?'#7CCB6A':'#8C8577'}" ${S3}/>${[155,205].map(x=>s.v?`<circle cx="${x}" cy="46" r="11" fill="${GK.gold}" ${S3}/><circle cx="${x+2}" cy="44" r="3" fill="#fff"/>`:`<path d="M${x-10} 46H${x+10}" stroke="${GK.cream}" stroke-width="5" stroke-linecap="round"/>`).join('')}<path d="${s.v?'M164 62Q180 74 196 62':'M168 66H192'}" fill="none" stroke="${GK.cream}" stroke-width="4" stroke-linecap="round"/>${slot(180,124)}</g>`
   :`${s.v?`<path d="M236 62L360 4V230L236 158Z" fill="#FFE58A" opacity=".6"/>${Anka(318,176,66,'cheer')}`:`<g opacity=".32">${Anka(318,176,66,'sad')}</g>`}<path d="M206 74L240 58V162L206 146Z" fill="${GK.steel}" ${S3}/><rect x="52" y="76" width="156" height="68" rx="16" fill="${GK.red}" ${S3}/><path d="M240 58Q254 110 240 162" fill="${s.v?'#FFF3C4':'#8FA7B4'}" ${S3}/>${slot(140,110)}`)+
   tepsi(192,80)+(s.v?'':`<g data-k="pil" data-d aria-label="Pil"><rect x="130" y="198" width="100" height="70" fill="transparent"/><g transform="translate(180 233) scale(1.100)">${RES.pil()}</g></g>`)},
 hareket(svg,s,dt){if(s.v){s.t+=dt;T(q(svg,'rb'),`translate(0 ${(-Math.abs(Math.sin(s.t*7))*10).toFixed(1)}) rotate(${(Math.sin(s.t*7)*3).toFixed(1)} 180 130)`)}}};
/* Yolu tamamla: tel parçalarını koy, akım dolaşsın */
const TELP=[['M70 62H126',98,62],['M234 62H290',262,62],['M290 112V160',290,136],['M70 112V160',70,136]];
OYN.kablo={H:260,ip:'Boş yerlere dokun, yolu tamamla.',coz:ex=>(ex.bos||[1,3]).map(i=>'b'+i),
 bas:()=>({d:{},t:0}),parmak:(s,ex)=>{const b=(ex.bos||[1,3]).find(i=>!s.d[i]);return b==null?null:{x:TELP[b][1],y:TELP[b][2]}},bitti:s=>s.tam&&s.t>1.300,
 dokun(s,k,A,ex){const i=+k.slice(1);if(s.d[i])return;s.d[i]=1;s.tam=(ex.bos||[1,3]).every(b=>s.d[b]);s.t=0;A.ses(s.tam?(ex.ne==='fan'?'motor':'on'):'pick')},
 ciz(s,ex){const B=ex.bos||[1,3],on=s.tam,w=d=>`<path d="${d}" fill="none" stroke="${I}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#D65A3A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<rect width="360" height="260" fill="${on?'#FBEFC9':'#E7DDC4'}"/>`+w('M126 62H234')+w('M290 62V112')+w('M70 62V112')+w('M70 160V206H290V160')+TELP.map((p,i)=>B.includes(i)?(s.d[i]?w(p[0]):`<g data-k="b${i}" aria-label="Boş yer"><circle cx="${p[1]}" cy="${p[2]}" r="34" fill="transparent"/><g class="ia-nab"><circle cx="${p[1]}" cy="${p[2]}" r="25" fill="#FBF6EA" stroke="${GK.ember}" stroke-width="4" stroke-dasharray="7 5"/><path d="M${p[1]-9} ${p[2]}h18M${p[1]} ${p[2]-9}v18" stroke="${GK.ember}" stroke-width="5" stroke-linecap="round"/></g></g>`):w(p[0])).join('')+
   (on?`<path class="gflow" d="M224 206H290V62H70V206H136" fill="none" stroke="#FFE58A" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/>`:'')+
   `<g transform="translate(180 206) scale(1.100)">${RES.pil()}</g><g transform="translate(180 ${ex.ne==='fan'?70:60}) scale(1.150)">${ex.ne==='fan'?RES.vantilator(on?'on':''):RES.lamba(on?'on':'')}</g>`},
 hareket(svg,s,dt){if(s.tam)s.t+=dt}};
/* Düğmeye bas: ışığı yak / kapat */
OYN.dugme={H:260,ip:'Duvardaki düğmeye dokun.',coz:()=>['d'],
 bas:ex=>({on:ex.hedef==='kapat',n:0,t:0}),parmak:(s,ex)=>s.on===(ex.hedef!=='kapat')?null:{x:292,y:120},bitti:(s,ex)=>s.on===(ex.hedef!=='kapat')&&s.t>1,
 dokun(s,k,A){if(s.n&&s.t<1.100&&s.ok)return;s.on=!s.on;s.n++;s.t=0;A.ses('click')},
 ciz(s){return oda(260,206,!s.on)+`<path d="M130 0V34" stroke="${I}" stroke-width="5"/>${s.on?`<path d="M130 62L20 206H240Z" fill="#FFE58A" opacity=".5"/>`:''}<path d="M94 62Q98 32 130 32Q162 32 166 62Z" fill="${GK.terra}" ${S3}/><circle cx="130" cy="66" r="13" fill="${s.on?'#FFF3C4':'#8A8779'}" ${S3}/>${Anka(130,208,92,s.on?'cheer':'sleep')}<g data-k="d" aria-label="Düğme"><rect x="244" y="60" width="96" height="120" fill="transparent"/><g transform="translate(292 118) scale(1.200)">${RES.dugme(s.on?'on':'')}</g></g>`},
 hareket(svg,s,dt){s.t+=dt}};
/* Hangi düğme? Teli takip et */
OYN.teli={H:290,ip:'Zilin telini parmağınla takip et.',coz:()=>['0','2'],
 bas:()=>({on:[0,0,0],t:0}),parmak:s=>s.on.some(x=>x)?null:{x:304,y:82,x2:68,y2:214},bitti:s=>s.on[1]&&s.t>1.100,
 /* düğme i → cihaz: 0→zil(2. cihaz) ... */
 dokun(s,k,A){const M=[1,2,0],i=+k,c=M[i];s.on[c]=s.on[c]?0:1;s.t=0;A.ses(c===1&&s.on[c]?'bell':c===2&&s.on[c]?'motor':'click')},
 ciz(s){const X=[62,300,180],Y=74,B=[68,180,292],M=[1,2,0],K=[GK.red,GK.blue,'#4F8A3A'],P=['M68 214C68 150 300 190 300 118','M180 214C180 180 180 160 180 118','M292 214C292 160 62 170 62 118'];
  const dev=[RES.lamba(s.on[0]?'on':''),RES.zil(s.on[1]?'on':''),RES.vantilator(s.on[2]?'on':'')];
  return `<rect width="360" height="290" fill="#F1E2BF"/>`+P.map((d,i)=>`<path d="${d}" fill="none" stroke="${I}" stroke-width="12" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${K[i]}" stroke-width="7" stroke-linecap="round"/>${s.on[M[i]]?`<path class="gflow" d="${d}" fill="none" stroke="#FFE58A" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/>`:''}`).join('')+
   dev.map((g,i)=>`<rect x="${X[i]-48}" y="${Y-52}" width="96" height="98" rx="18" fill="${i===1?'#FFF3C4':'#FBF6EA'}" stroke="${i===1?GK.ember:I}" stroke-width="${i===1?5:3}"/><g transform="translate(${X[i]} ${Y-3}) scale(.86)">${g}</g>`).join('')+
   B.map((x,i)=>`<g data-k="${i}" aria-label="${['Kırmızı','Mavi','Yeşil'][i]} düğme"><rect x="${x-44}" y="200" width="88" height="88" fill="transparent"/><circle cx="${x}" cy="244" r="34" fill="${I}"/><circle cx="${x}" cy="${s.on[M[i]]?244:239}" r="30" fill="${K[i]}" ${S3}/></g>`).join('')},
 hareket(svg,s,dt){s.t+=dt}};
/* Elektrik geçer mi? Dört şeyi de dene */
const TEST=[['kasik','Kaşık',1],['silgi','Silgi',0],['para','Para',1],['tahta','Tahta',0]];
OYN.gecer={H:300,ip:'Her birini boşluğa koy, lambaya bak.',coz:()=>['kasik','silgi','para','tahta'],
 bas:()=>({s:null,d:{},t:0}),parmak:s=>{const i=TEST.findIndex(x=>!s.d[x[0]]);return i<0||s.s&&s.t<1?null:{x:54+i*84,y:246,x2:180,y2:62}},bitti:s=>TEST.every(x=>s.d[x[0]])&&s.t>1.200,
 dokun(s,k,A){s.s=k;s.d[k]=1;s.t=0;A.ses(TEST.find(x=>x[0]===k)[2]?'on':'thud')},
 ciz(s){const on=s.s&&TEST.find(x=>x[0]===s.s)[2],w=d=>`<path d="${d}" fill="none" stroke="${I}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#D65A3A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<rect width="360" height="300" fill="${on?'#FBEFC9':'#E7DDC4'}"/>`+w('M130 62H54V158H140')+w('M230 62H306V158H220')+(on?'<path class="gflow" d="M220 158H306V62H54V158H140" fill="none" stroke="#FFE58A" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/>':'')+
   `<rect x="128" y="28" width="104" height="68" rx="14" fill="#FBF6EA" stroke="${GK.ember}" stroke-width="4" ${s.s?'':'stroke-dasharray="8 6"'}/>${s.s?`<g transform="translate(180 62) scale(.66)${s.s==='kasik'?' rotate(50)':''}">${RES[s.s]()}</g>`:''}<circle cx="130" cy="62" r="7" fill="${GK.gold}" ${S3}/><circle cx="230" cy="62" r="7" fill="${GK.gold}" ${S3}/>
   <g transform="translate(180 158) scale(.9)">${RES.pil()}</g><g transform="translate(306 116) scale(.95)">${RES.lamba(on?'on':'')}</g>`+
   tepsi(196,98)+TEST.map(([k,ad,v],i)=>{const x=54+i*84;return `<g data-k="${k}" data-d aria-label="${ad}"><rect x="${x-40}" y="202" width="80" height="86" fill="transparent"/><g transform="translate(${x} 246) scale(.7)" opacity="${s.s===k?.3:1}">${RES[k]()}</g></g>${s.d[k]?damga(x+26,214,v):''}`}).join('')},
 hareket(svg,s,dt){s.t+=dt}};
/* Gece lambası: pil + tel + düğme */
OYN.gece={H:300,ip:'Pili tak, teli bağla, düğmeye bas.',coz:()=>['pil','tel','d'],
 bas:()=>({p:0,w:0,on:0,t:0}),parmak:s=>!s.p?{x:80,y:250,x2:80,y2:178}:!s.w?{x:180,y:178}:!s.on?{x:282,y:172}:null,bitti:s=>s.on&&s.t>1.400,
 dokun(s,k,A){s.t=0;if(k==='pil'){s.p=1;A.ses('pick')}if(k==='tel'){s.w=1;A.ses('pick')}if(k==='d'){if(s.p&&s.w){s.on=1;A.ses('on')}else{s.kl=1;A.ses('click')}}},
 ciz(s){const w=d=>`<path d="${d}" fill="none" stroke="${I}" stroke-width="10" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#D65A3A" stroke-width="4.500" stroke-linecap="round"/>`;
  return oda(300,140,!s.on)+(s.on?`<circle cx="180" cy="66" r="120" fill="#FFE58A" opacity=".45"/>`:[[40,30],[96,18],[250,24],[318,44],[290,14]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.500" fill="#fff"/>`).join(''))+
   `<g transform="translate(180 76) scale(1.100)">${RES.lamba(s.on?'on':'')}</g>${Anka(66,142,84,s.on?'cheer':'sad')}<rect x="8" y="140" width="344" height="76" rx="14" fill="#C79A63" ${S3}/>`+w('M126 178H142')+w('M218 178H240')+w('M180 140V128')+(s.w?w('M142 178H218'):`<g data-k="tel" aria-label="Eksik tel"><rect x="140" y="146" width="80" height="64" fill="transparent"/><g class="ia-nab"><circle cx="180" cy="178" r="24" fill="#FBF6EA" stroke="${GK.ember}" stroke-width="4" stroke-dasharray="7 5"/><path d="M171 178h18M180 169v18" stroke="${GK.ember}" stroke-width="5" stroke-linecap="round"/></g></g>`)+
   `<rect x="34" y="154" width="92" height="48" rx="8" fill="#3A392F" ${S3}/>${s.p?`<g transform="translate(80 178)">${RES.pil()}</g>`:`<rect x="42" y="162" width="76" height="32" rx="5" fill="none" stroke="${GK.ember}" stroke-width="3" stroke-dasharray="6 5"/>`}<g data-k="d" aria-label="Düğme"><rect x="236" y="142" width="96" height="74" fill="transparent"/><circle cx="282" cy="178" r="29" fill="${I}"/><circle cx="282" cy="${s.on?178:173}" r="25" fill="${s.on?'#7CCB6A':GK.red}" ${S3}/></g>`+
   tepsi(224,70)+(s.p?'':`<g data-k="pil" data-d aria-label="Pil"><rect x="30" y="226" width="100" height="66" fill="transparent"/><g transform="translate(80 259)">${RES.pil()}</g></g>`)+(s.p&&s.w&&!s.on?`<g class="ia-nab"><path d="M282 268V240M270 252L282 238L294 252" fill="none" stroke="${GK.ember}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>`:'')},
 hareket(svg,s,dt){s.t+=dt}};

/* ================= YAZILIM ================= */
/* Oklarla yürü. mod 'canli': her dokunuşta yürür · 'prog': önce oklar dizilir, sonra ▶ çalıştırır */
const YON={yukari:[0,-1],asagi:[0,1],sol:[-1,0],sag:[1,0]};
const yolGeo=ex=>{const M=ex.harita,R=M.length,K=M[0].length,b=Math.min(64,300/K,(ex.prog?150:186)/R),x0=180-K*b/2;let r=null,y=null;M.forEach((s,j)=>[...s].forEach((c,i)=>{if(c==='R')r=[i,j];if(c==='*')y=[i,j]}));return{M,R,K,b,x0,y0:12,r,y,alt:12+R*b}};
OYN.yol={H:300,ip:'Yıldıza giden okları seç.',coz:ex=>ex.cozum.concat(ex.prog?['git']:[]),
 bas(ex){const g=yolGeo(ex);return{g,x:g.r[0],y:g.r[1],px:g.r[0],py:g.r[1],P:[],i:-1,t:0,bump:0}},
 parmak(s,ex){if(s.i>=0)return null;if(ex.prog){const n=s.P.length;if(n===ex.cozum.length&&s.P.every((p,i)=>p===ex.cozum[i]))return{x:326,y:266};if(s.P.length)return null}else if(s.x!==s.g.r[0]||s.y!==s.g.r[1])return null;const k=['sol','yukari','asagi','sag'].indexOf(ex.cozum[0]);return{x:(ex.prog?34:54)+k*(ex.prog?62:84),y:266}},
 bitti:s=>s.x===s.g.y[0]&&s.y===s.g.y[1]&&Math.hypot(s.px-s.x,s.py-s.y)<.04&&s.i<0,
 adim(s,k,A){const d=YON[k],x=s.x+d[0],y=s.y+d[1],g=s.g;s.yon=k;if(x<0||y<0||x>=g.K||y>=g.R||g.M[y][x]==='#'){s.bump=.350;s.bd=d;A.ses('thud');return false}s.x=x;s.y=y;A.ses('tap');return true},
 dokun(s,k,A,ex){if(s.i>=0)return;if(k==='git'){if(!s.P.length)return;s.x=s.px=s.g.r[0];s.y=s.py=s.g.r[1];s.i=0;s.t=.250;A.ses('click');return}
  if(k==='sil'){s.P.pop();s.x=s.g.r[0];s.y=s.g.r[1];A.ses('pick');return}
  if(!ex.prog){this.adim(s,k,A);return}if(s.P.length<(ex.en||6)){if(!s.P.length){s.x=s.g.r[0];s.y=s.g.r[1]}s.P.push(k);A.ses('pick')}},
 ciz(s,ex){const g=s.g,b=g.b,ok=(k,x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})">${RES.ok(k)}</g>`;let h=`<rect width="360" height="300" fill="#B7CB95"/><rect x="${g.x0-6}" y="${g.y0-6}" width="${g.K*b+12}" height="${g.R*b+12}" rx="14" fill="${GK.olive}" ${S3}/>`;
  g.M.forEach((r,j)=>[...r].forEach((c,i)=>{const X=g.x0+i*b,Y=g.y0+j*b;h+=c==='#'?`<rect x="${X+2}" y="${Y+2}" width="${b-4}" height="${b-4}" rx="8" fill="#7E8F5B"/><g transform="translate(${X+b/2} ${Y+b/2}) scale(${b/115})">${RES.tas()}</g>`:`<rect x="${X+2}" y="${Y+2}" width="${b-4}" height="${b-4}" rx="8" fill="${(i+j)%2?GK.sand:GK.cream}"/>`}));
  h+=`<g class="ia-nab">${yzStar(g.x0+g.y[0]*b+b/2,g.y0+g.y[1]*b+b/2,b*.36)}</g><g data-a="bot"><g transform="translate(0 ${b*.1}) scale(${b/76})">${yzBot(0,0,1)}</g></g>`;
  const ks=['sol','yukari','asagi','sag'],by=ex.prog?222:226;
  if(ex.prog)h+=Array.from({length:ex.en||6},(_,i)=>{const n=ex.en||6,x=180+(i-(n-1)/2)*40-12;return `<rect x="${x-17}" y="${g.alt+9}" width="34" height="34" rx="8" fill="${s.i===i?'#FFE58A':'#FBF6EA'}" stroke="${s.i===i?GK.ember:I}" stroke-width="${s.i===i?4:2.500}" ${s.P[i]?'':'stroke-dasharray="5 4"'}/>${s.P[i]?ok(s.P[i],x,g.alt+26,.3):''}`}).join('')+(s.P.length?`<g data-k="sil" aria-label="Son oku sil"><rect x="316" y="${g.alt+4}" width="42" height="44" fill="transparent"/><circle cx="336" cy="${g.alt+26}" r="16" fill="${GK.red}" ${S3}/><path d="M330 ${g.alt+20}l12 12M342 ${g.alt+20}l-12 12" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`:'');
  h+=ks.map((k,i)=>{const w=ex.prog?54:72,x=(ex.prog?34:54)+i*(ex.prog?62:84);return kart(k,x,by+34,w,58,ok(k,x,by+34,.52),{ad:{sol:'Sola',yukari:'Yukarı',asagi:'Aşağı',sag:'Sağa'}[k]})}).join('');
  if(ex.prog)h+=`<g data-k="git" aria-label="Çalıştır"><rect x="284" y="222" width="76" height="72" fill="transparent"/><circle cx="320" cy="256" r="30" fill="${s.P.length?'#4F8A3A':'#A9B49A'}" ${S3}/><path d="M311 242L334 256L311 270Z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></g>`;
  return h},
 hareket(svg,s,dt,A,ex){const g=s.g,v=Math.min(1,dt*11);s.px+=(s.x-s.px)*v;s.py+=(s.y-s.py)*v;if(Math.hypot(s.px-s.x,s.py-s.y)<.03){s.px=s.x;s.py=s.y}s.bump=Math.max(0,s.bump-dt);
  if(s.i>=0){s.t-=dt;if(s.t<=0){if(s.dur){s.dur=0;s.i=-1;s.x=g.r[0];s.y=g.r[1];A.yenile();return}
   if(s.i<s.P.length&&!(s.x===g.y[0]&&s.y===g.y[1])){const ok=this.adim(s,s.P[s.i],A);s.t=.480;A.yenile();if(!ok){s.dur=1;s.t=.900}else s.i++;return}
   if(s.x===g.y[0]&&s.y===g.y[1]){s.i=-1;A.yenile()}else{s.dur=1;s.t=.600;A.ses('thud')}}}
  const bx=s.bump&&s.bd?s.bd[0]*Math.sin(s.bump*18)*.16:0,byy=s.bump&&s.bd?s.bd[1]*Math.sin(s.bump*18)*.16:0;
  T(q(svg,'bot'),`translate(${(g.x0+(s.px+bx)*g.b+g.b/2).toFixed(1)} ${(g.y0+(s.py+byy)*g.b+g.b/2).toFixed(1)})`)}};
})();
