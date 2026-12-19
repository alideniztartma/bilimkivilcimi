/* #BilimKıvılcımı · Elektronik temel görselleri (teCircuit, teSpoon ve te* figürleri).
   Üniteler js/elektronik.js içindeki ELK dizisindedir. Bu dosya elektronik.js'ten ÖNCE yüklenir. */
'use strict';

/* ---------- Görseller ---------- */
/* Pil + lamba devresi. o.on: elektrik akıyor mu; o.sw: 'none' | 'open' | 'closed' | 'cut' (kopuk tel) */
function teCircuit(o){
  const L=76,R=272,T=34,B=150,M=92,up=M-26,dn=M+26,mL=144,mR=204,sw=o.sw||'none',on=!!o.on;
  const full=`M${L} ${up}V${T}H${R}V${up}M${R} ${dn}V${B}H${L}V${dn}`;
  const gap=`M${L} ${up}V${T}H${mL}M${mR} ${T}H${R}V${up}M${R} ${dn}V${B}H${L}V${dn}`;
  let s=`<path d="${(sw==='open'||sw==='cut')?gap:full}" fill="none" stroke="${GK.ink}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(sw==='closed')s+=`<path d="M${mL} ${T}H${mR}" stroke="${GK.ember}" stroke-width="8" stroke-linecap="round"/><circle cx="${mL}" cy="${T}" r="6" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="3"/><circle cx="${mR}" cy="${T}" r="6" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="3"/>`;
  if(sw==='open')s+=`<path d="M${mL} ${T}L${mR-8} ${T-26}" stroke="${GK.ember}" stroke-width="8" stroke-linecap="round"/><circle cx="${mL}" cy="${T}" r="6" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="3"/><circle cx="${mR}" cy="${T}" r="6" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="3"/>`;
  if(sw==='cut')s+=gt(174,T-10,'kopuk!',{s:13,c:GK.red});
  if(sw==='closed'||sw==='open')s+=gt(174,sw==='open'?T+26:T-14,'Anahtar',{s:12});
  if(on)s+=`<path class="gflow" d="${full}" fill="none" stroke="${GK.yellow}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 13"/>`;
  s+=`<rect x="${L-22}" y="${M-26}" width="44" height="52" rx="7" fill="${GK.ink}"/><rect x="${L-9}" y="${M-32}" width="18" height="7" rx="2" fill="${GK.red}"/>${gt(L,M-5,'+',{s:20,c:GK.gold})}${gt(L,M+18,'−',{s:20,c:GK.cream})}`;
  if(on)s+=`<circle cx="${R}" cy="${M-2}" r="38" fill="${GK.ember}" opacity=".28"/>`+[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `<path d="M${(R+Math.cos(a)*31).toFixed(1)} ${(M-2+Math.sin(a)*31).toFixed(1)}L${(R+Math.cos(a)*38).toFixed(1)} ${(M-2+Math.sin(a)*38).toFixed(1)}" stroke="${GK.ember}" stroke-width="3" stroke-linecap="round"/>`}).join('');
  s+=`<rect x="${R-11}" y="${M+20}" width="22" height="12" rx="3" fill="${GK.steel}" stroke="${GK.ink}" stroke-width="2"/><circle cx="${R}" cy="${M-2}" r="24" fill="${on?GK.gold:GK.sand}" stroke="${GK.ink}" stroke-width="3"/><path d="M${R-8} ${M+14}L${R-4} ${M+2}L${R} ${M+10}L${R+4} ${M+2}L${R+8} ${M+14}" fill="none" stroke="${on?GK.terra:GK.steelD}" stroke-width="2.5" stroke-linejoin="round"/>`;
  s+=gt(L-30,M+4,'Pil',{s:13,a:'end'})+gt(R+44,M+4,'Lamba',{s:13,a:'start'});
  if(o.cap)s+=gt(180,184,o.cap,{s:13,c:o.capc||GK.terra});
  return s;
}
/* İletken / yalıtkan deney paneli: küçük devre, altta kaşık */
function teSpoon(x,metal){
  const L=28,R=142,T=40,B=112,on=metal,col=metal?GK.steel:'#8FB8D0';
  const full=`M${L} 60V${T}H${R}V64M${R} 90V${B}H${L}V94`;
  const wire=`M${L} 60V${T}H${R}V64M${R} 90V${B}H116M54 ${B}H${L}V94`;
  return `<g transform="translate(${x} 0)"><path d="${wire}" fill="none" stroke="${GK.ink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
   <rect x="${L-13}" y="58" width="26" height="36" rx="5" fill="${GK.ink}"/><rect x="${L-5}" y="53" width="10" height="6" rx="1" fill="${GK.red}"/>${gt(L,72,'+',{s:13,c:GK.gold})}${gt(L,88,'−',{s:13,c:GK.cream})}
   ${on?`<circle cx="${R}" cy="77" r="26" fill="${GK.ember}" opacity=".28"/>`:''}<circle cx="${R}" cy="77" r="14" fill="${on?GK.gold:GK.sand}" stroke="${GK.ink}" stroke-width="2.5"/><rect x="${R-6}" y="89" width="12" height="7" rx="2" fill="${GK.steel}" stroke="${GK.ink}" stroke-width="1.5"/>
   <rect x="58" y="${B-5}" width="40" height="10" rx="4" fill="${col}" stroke="${GK.ink}" stroke-width="2"/><ellipse cx="106" cy="${B}" rx="12" ry="9" fill="${col}" stroke="${GK.ink}" stroke-width="2"/>
   ${on?`<path class="gflow" d="${full}M116 ${B}H54" fill="none" stroke="${GK.yellow}" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="1 13"/>`:''}
   ${gt(85,18,metal?'Metal kaşık':'Plastik kaşık',{s:14})}${gt(85,142,metal?'İletken':'Yalıtkan',{s:14,c:metal?GK.olive:GK.red})}${gt(85,158,metal?'Elektrik geçer, lamba yanar':'Elektrik geçmez, lamba yanmaz',{s:10,w:600,c:'#6B604A'})}</g>`;
}
const teBlades=(cx,cy,len,col,dur)=>`<g class="gspin" style="transform-origin:${cx}px ${cy}px;animation-duration:${dur}s">${[0,120,240].map(a=>`<ellipse cx="${cx}" cy="${cy-len/2}" rx="${len*.22}" ry="${len/2}" fill="${col}" stroke="${GK.ink}" stroke-width="2" transform="rotate(${a} ${cx} ${cy})"/>`).join('')}<circle cx="${cx}" cy="${cy}" r="${len*.16}" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="2"/></g>`;

Object.assign(FIG,{
 teElek:`<svg viewBox="0 0 360 170">${gt(180,16,'Hepsi elektrikle çalışır',{s:13,c:GK.terra})}
  <circle cx="65" cy="68" r="38" fill="${GK.ember}" opacity=".25"/><circle cx="65" cy="62" r="24" fill="${GK.gold}" stroke="${GK.ink}" stroke-width="3"/><rect x="54" y="84" width="22" height="14" rx="3" fill="${GK.steel}" stroke="${GK.ink}" stroke-width="2"/>${gt(65,128,'Lamba',{s:13})}${gt(65,144,'ışık verir',{s:10,w:600,c:'#6B604A'})}
  <rect x="155" y="30" width="50" height="84" rx="9" fill="${GK.ink}"/><rect x="160" y="38" width="40" height="66" rx="3" fill="#8FB8D0"/><path d="M182 46L173 70H181L178 94L191 64H183Z" fill="${GK.yellow}" stroke="${GK.ink}" stroke-width="1.5" stroke-linejoin="round"/>${gt(180,128,'Telefon',{s:13})}${gt(180,144,'şarjla dolar',{s:10,w:600,c:'#6B604A'})}
  <rect x="291" y="84" width="8" height="18" fill="${GK.steelD}"/><rect x="277" y="102" width="36" height="8" rx="3" fill="${GK.steelD}"/>${teBlades(295,62,44,GK.olive,1.1)}${gt(295,128,'Vantilatör',{s:13})}${gt(295,144,'rüzgâr çıkarır',{s:10,w:600,c:'#6B604A'})}</svg>`,
 tePil:`<svg viewBox="0 0 360 190"><rect x="70" y="52" width="80" height="112" rx="12" fill="${GK.ink}"/><rect x="95" y="38" width="30" height="16" rx="4" fill="${GK.red}"/>${gt(110,51,'+',{s:15,c:GK.cream})}
  ${[62,84,106,128].map(y=>`<rect x="80" y="${y}" width="60" height="16" rx="4" fill="${GK.gold}"/>`).join('')}${gt(110,159,'−',{s:16,c:GK.cream})}
  <path d="M128 46H176" stroke="${GK.ink}" stroke-width="2"/><path d="M150 158H176" stroke="${GK.ink}" stroke-width="2"/>
  ${gt(184,51,'Artı (+) uç',{s:14,a:'start'})}${gt(184,163,'Eksi (−) uç',{s:14,a:'start'})}${gt(184,100,'Enerji deposu',{s:15,a:'start',c:GK.terra})}${gt(184,118,'Dolu pilde çok enerji var',{s:11,a:'start',w:600,c:'#6B604A'})}${gt(184,134,'Bitince enerji biter',{s:11,a:'start',w:600,c:'#6B604A'})}</svg>`,
 teDevre:`<svg viewBox="0 0 360 192">${teCircuit({on:true,cap:'Halka tam: elektrik dönüyor, lamba yanıyor'})}</svg>`,
 teDevreAcik:`<svg viewBox="0 0 360 192">${teCircuit({on:false,sw:'cut',cap:'Halka açık: elektrik duruyor, lamba yanmıyor',capc:GK.red})}</svg>`,
 teAnahtarAcik:`<svg viewBox="0 0 360 192">${teCircuit({on:false,sw:'open',cap:'Anahtar açık: yolda boşluk var, lamba sönük',capc:GK.red})}</svg>`,
 teAnahtarKapali:`<svg viewBox="0 0 360 192">${teCircuit({on:true,sw:'closed',cap:'Anahtar kapalı: yol tam, lamba yanıyor'})}</svg>`,
 teIletken:`<svg viewBox="0 0 360 170">${teSpoon(10,true)}${teSpoon(180,false)}</svg>`,
 teKablo:`<svg viewBox="0 0 360 190"><circle cx="95" cy="98" r="62" fill="${GK.red}" stroke="${GK.ink}" stroke-width="3"/><circle cx="95" cy="98" r="44" fill="#C98B4A" stroke="${GK.ink}" stroke-width="2"/>
  ${[[0,0],...[0,1,2,3,4,5].map(i=>[Math.cos(i*Math.PI/3)*24,Math.sin(i*Math.PI/3)*24])].map(([dx,dy])=>`<circle cx="${(95+dx).toFixed(1)}" cy="${(98+dy).toFixed(1)}" r="9" fill="#E3B25A" stroke="#8A5A25" stroke-width="1.5"/>`).join('')}
  ${gt(95,20,'Plastik kılıf (yalıtkan)',{s:12,c:GK.red})}${gt(95,182,'Bakır teller (iletken)',{s:12,c:'#8A5A25'})}
  <rect x="190" y="76" width="110" height="44" rx="9" fill="${GK.red}" stroke="${GK.ink}" stroke-width="3"/><rect x="298" y="86" width="52" height="24" rx="3" fill="#C98B4A" stroke="${GK.ink}" stroke-width="2"/>${[92,98,104].map(y=>`<path d="M300 ${y}H348" stroke="#E3B25A" stroke-width="2.5"/>`).join('')}
  ${gt(245,142,'Dışı plastik',{s:12})}${gt(324,134,'İçi bakır',{s:12})}${gt(270,62,'Kablonun yan görünüşü',{s:11,w:600,c:'#6B604A'})}</svg>`,
 teMotor:`<svg viewBox="0 0 360 192"><path d="M72 64V34H262V66M262 126V158H72V122" fill="none" stroke="${GK.ink}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path class="gflow" d="M72 64V34H262V66M262 126V158H72V122" fill="none" stroke="${GK.yellow}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 13"/>
  <rect x="50" y="70" width="44" height="52" rx="7" fill="${GK.ink}"/><rect x="63" y="64" width="18" height="7" rx="2" fill="${GK.red}"/>${gt(72,90,'+',{s:18,c:GK.gold})}${gt(72,114,'−',{s:18,c:GK.cream})}${gt(40,100,'Pil',{s:13,a:'end'})}
  <rect x="228" y="66" width="74" height="60" rx="12" fill="${GK.steel}" stroke="${GK.ink}" stroke-width="3"/>${gt(265,101,'MOTOR',{s:13})}<rect x="302" y="90" width="20" height="12" fill="${GK.ink}"/>${teBlades(332,96,44,GK.olive,.6)}${gt(332,150,'Pervane',{s:12})}
  ${gt(180,184,'Elektrik gelir, motor döner',{s:13,c:GK.terra})}</svg>`,
 teSensor:`<svg viewBox="0 0 360 192"><path class="gcone" d="M258 40L150 78V170Z" fill="${GK.ember}" opacity=".3"/>
  <rect x="232" y="56" width="104" height="112" rx="4" fill="${GK.sand}" stroke="${GK.ink}" stroke-width="3"/><rect x="238" y="62" width="46" height="106" fill="${GK.steel}"/><rect x="286" y="62" width="44" height="106" fill="${GK.steel}"/>
  <rect x="258" y="20" width="52" height="26" rx="6" fill="${GK.olive}"/><circle cx="284" cy="33" r="8" fill="${GK.cream}" stroke="${GK.ink}" stroke-width="2"/><circle cx="284" cy="33" r="3.5" fill="${GK.ink}"/>${gt(284,14,'Sensör',{s:12})}
  <g class="gbob"><circle cx="105" cy="96" r="15" fill="${GK.terra}" stroke="${GK.ink}" stroke-width="2"/><rect x="90" y="112" width="30" height="42" rx="12" fill="${GK.blue}" stroke="${GK.ink}" stroke-width="2"/><path d="M98 154V168M112 154V168" stroke="${GK.ink}" stroke-width="5" stroke-linecap="round"/></g>
  ${gt(105,74,'Biri geliyor!',{s:12})}${gt(180,186,'Sensör görür, kapı açılır',{s:13,c:GK.terra})}</svg>`,
 teRobot:`<svg viewBox="0 0 360 200"><g transform="translate(-8 0)"><rect x="50" y="60" width="262" height="92" rx="12" fill="${GK.olive}" stroke="${GK.ink}" stroke-width="3"/>
  <circle cx="92" cy="160" r="20" fill="${GK.ink}"/><circle cx="92" cy="160" r="7" fill="${GK.cream}"/><circle cx="272" cy="160" r="20" fill="${GK.ink}"/><g class="gspin" style="transform-origin:272px 160px;animation-duration:1s"><circle cx="272" cy="160" r="9" fill="${GK.cream}"/><path d="M272 152V168M264 160H280" stroke="${GK.ink}" stroke-width="2.5"/></g>
  <rect x="66" y="82" width="58" height="40" rx="6" fill="${GK.ink}"/><rect x="74" y="76" width="16" height="7" rx="2" fill="${GK.red}"/>${gt(95,108,'PİL',{s:13,c:GK.gold})}
  <path d="M124 102H222" stroke="${GK.ink}" stroke-width="7" stroke-linecap="round"/><path class="gflow" d="M124 102H222" stroke="${GK.yellow}" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 13"/>
  <rect x="222" y="82" width="46" height="40" rx="8" fill="${GK.steel}" stroke="${GK.ink}" stroke-width="3"/><path d="M262 122L272 150" stroke="${GK.ink}" stroke-width="5" stroke-linecap="round"/>
  <path class="gcone" d="M334 100L366 80V122Z" fill="${GK.ember}" opacity=".35"/><rect x="310" y="88" width="26" height="24" rx="5" fill="${GK.gold}" stroke="${GK.ink}" stroke-width="2.5"/><circle cx="326" cy="100" r="5" fill="${GK.ink}"/></g>
  ${gt(86,48,'Pil',{s:13})}${gt(160,48,'Kablo',{s:13})}${gt(237,48,'Motor',{s:13})}${gt(318,48,'Sensör',{s:13})}${gt(180,194,'Robotun da pili ve kabloları var!',{s:14,c:GK.terra})}</svg>`
});

