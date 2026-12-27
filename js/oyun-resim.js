/* #BilimKıvılcımı · İleri ünitelerin resimleri. İlk Adım'daki RES nesnesine eklenir: 100×100'lük kutu, merkez (0,0). */
'use strict';
(function(){
const I=GK.ink,{S2,teker,SKIN}=RES._,ton=OC.ton,P=(d,f,s)=>`<path d="${d}" fill="${f}" ${s||S2}/>`,C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${S2}/>`,R=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${S2}/>`;
/* Kalın çizgi: önce mürekkep, üstüne renk */
const L=(d,c,w)=>`<path d="${d}" fill="none" stroke="${I}" stroke-width="${w+5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const D=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c||I}" stroke-width="${w||3}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ST=GK.steel,SD=GK.steelD,PCB='#3E7C59',KOY='#3A392F',CAM='#CFE6EE',BAKIR='#D98B4A';
/* Sensör kartı: yeşil kart, üç bacak, ortada algılayan parça */
const kart=ic=>`${[-14,0,14].map(x=>L(`M${x} 26V44`,GK.yellow,3)).join('')}${R(-36,-30,72,58,7,PCB)}<circle cx="-28" cy="-22" r="3" fill="${GK.cream}"/><circle cx="28" cy="-22" r="3" fill="${GK.cream}"/>${ic}`;
const cok=(n,r,f)=>{let d='';for(let i=0;i<n;i++){const a=i*2*Math.PI/n-Math.PI/2+(n===6?Math.PI/6:0);d+=(i?'L':'M')+(Math.cos(a)*r).toFixed(1)+' '+(Math.sin(a)*r).toFixed(1)}return P(d+'Z',f)};
Object.assign(RES,{
 yazi(v){const n=[...(v||'')].length,s=Math.min(34,Math.floor(150/Math.max(n,3)));return `${R(-46,-28,92,60,12,'#D9C79C')}${R(-46,-32,92,60,12,'#FFF8EC')}${OC.yazi(0,-2+s*.36,esc(v||''),{s})}`},
 /* --- mekanik --- */
 makas:()=>D('M-6 6L22 -40M6 6L-22 -40',I,12)+D('M-6 6L22 -40M6 6L-22 -40',ST,7)+`<circle cx="-15" cy="25" r="13" fill="none" stroke="${I}" stroke-width="12"/><circle cx="-15" cy="25" r="13" fill="none" stroke="${GK.red}" stroke-width="7"/><circle cx="15" cy="25" r="13" fill="none" stroke="${I}" stroke-width="12"/><circle cx="15" cy="25" r="13" fill="none" stroke="${GK.red}" stroke-width="7"/>`+C(0,-4,4,GK.gold),
 bisiklet:()=>[-25,25].map(x=>`<circle cx="${x}" cy="16" r="19" fill="none" stroke="${I}" stroke-width="6"/><path d="M${x-18} 16H${x+18}M${x} -2V34" stroke="${SD}" stroke-width="2"/>`).join('')+L('M-25 16L-12 -12H15L-2 16Z M-12 -12L-2 16M15 -12L25 16M15 -12L12 -26H22',GK.terra,4)+D('M-20 -16H-6',I,7)+C(-2,16,5,GK.gold),
 tahterevalli:()=>P('M0 6L-15 38H15Z',GK.rust)+`<g transform="rotate(-12 0 4)">${R(-46,-2,92,9,4,GK.gold)}${C(-36,-14,11,GK.blue)}${R(24,-20,18,18,3,GK.terra)}</g>`,
 makara:()=>L('M-20 -4V40M20 -4V24',GK.sand,4)+R(-4,-46,8,40,3,SD)+C(0,-6,22,GK.blue)+`<circle cy="-6" r="13" fill="none" stroke="${ton(GK.blue,-.3)}" stroke-width="3"/>`+C(0,-6,5,GK.cream)+R(9,20,22,20,3,GK.gold),
 makarah:()=>D('M-34 -44H34',I,8)+L('M-18 -42V4M18 -42V4',GK.sand,4)+C(0,6,20,GK.ember)+C(0,6,5,GK.cream)+D('M0 26V30',I,5)+R(-14,30,28,16,3,GK.gold),
 rampa:()=>P('M-44 34H40V-14Z',GK.gold)+D('M-30 26L30 -8','#B98A45',3)+P('M40 -14L46 -18V30L40 34Z','#A8773A')+`<g transform="translate(-6 5) rotate(-30)">${R(-12,-24,24,22,3,GK.terra)}</g>`,
 cikrik:()=>R(-38,-24,9,66,3,'#A8773A')+R(20,-24,9,66,3,'#A8773A')+R(-32,-20,56,20,8,GK.gold)+D('M-14 -20V0M-4 -20V0M6 -20V0','#B98A45',4)+L('M-4 0V18',GK.sand,3)+P('M-15 18H7L4 38H-12Z',GK.blue)+L('M29 -10H36V-32H46',SD,4),
 mil:()=>`<g transform="rotate(-25)">${R(-44,-9,88,18,8,ST)}<path d="M-36 -4H34" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/><ellipse cx="38" cy="0" rx="6" ry="9" fill="${SD}" ${S2}/></g>`,
 rulman:()=>C(0,0,40,ST)+C(0,0,29,'#EFE6D2')+Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return C((Math.cos(a)*22).toFixed(1),(Math.sin(a)*22).toFixed(1),6.5,'#fff')}).join('')+C(0,0,14,ST)+C(0,0,7,GK.cream),
 civata:()=>`<g transform="rotate(30)">${R(-19,-42,38,17,4,ST)}<path d="M-6 -42V-25M8 -42V-25" ${S2}/>${R(-9,-25,18,64,4,ST)}<path d="M-9 -6L9 -11M-9 4L9 -1M-9 14L9 9M-9 24L9 19M-9 34L9 29" stroke="${SD}" stroke-width="3.500"/></g>`,
 somun:()=>`<g transform="translate(4 -4)">${cok(6,38,SD)}</g>`+cok(6,38,ST)+C(0,0,17,'#F6EDD6')+`<circle r="21" fill="none" stroke="${SD}" stroke-width="2.500"/>`,
 rondela:()=>C(3,-3,37,SD)+C(0,0,37,ST)+C(0,0,16,'#F6EDD6'),
 percin:()=>P('M-26 -8Q-26 -36 0 -36Q26 -36 26 -8Z',ST)+R(-10,-8,20,46,3,ST)+D('M-14 -24Q-8 -29 0 -29','#fff',4),
 kaynak:()=>R(-44,8,42,20,2,ST)+R(2,8,42,20,2,ST)+P('M-10 8Q-7 0 0 1Q8 0 10 8Q7 14 0 14Q-7 14 -10 8Z',GK.ember)+L('M8 -8L28 -40',SD,6)+D('M-8 -8L-18 -20M-14 0L-28 -6M0 -10V-24M16 -2L28 -8',GK.yellow,5),
 yag:()=>P('M0 -42Q30 0 30 14A30 28 0 0 1 -30 14Q-30 0 0 -42Z',GK.yellow)+D('M-16 14Q-15 28 -2 31','#fff',5),
 zincir:()=>`<g transform="rotate(-20)">${[-34,-11,12,35].map((x,i)=>i%2?R(x-13,-5,26,10,5,SD):`<rect x="${x-13}" y="-11" width="26" height="22" rx="11" fill="${ST}" ${S2}/><rect x="${x-6}" y="-4" width="12" height="8" rx="4" fill="#F6EDD6" ${S2}/>`).join('')}</g>`,
 kayis:()=>`<path d="M-24 -21L28 -13M-24 21L28 13" stroke="${I}" stroke-width="10"/><path d="M-24 -21L28 -13M-24 21L28 13" stroke="#6B5A48" stroke-width="5"/>`+C(-24,0,22,'#6B5A48')+C(-24,0,17,GK.blue)+C(-24,0,4,GK.cream)+C(28,0,14,'#6B5A48')+C(28,0,9,GK.ember)+C(28,0,3,GK.cream),
 motor:()=>R(-32,-22,56,44,9,GK.terra)+D('M-20 -12V12M-10 -12V12M0 -12V12',ton(GK.terra,-.35),4)+R(24,-5,20,10,3,ST)+R(-42,-12,10,24,3,SD)+R(-24,22,40,9,2,KOY),
 sasi:()=>[-26,26].map(x=>[-30,14].map(y=>R(x-8,y,16,20,5,KOY)).join('')).join('')+`<rect x="-24" y="-34" width="48" height="70" rx="6" fill="none" stroke="${I}" stroke-width="15"/><rect x="-24" y="-34" width="48" height="70" rx="6" fill="none" stroke="${ST}" stroke-width="9"/>`+L('M-20 0H20',ST,8),
 kol:()=>R(-34,28,44,14,4,KOY)+L('M-12 26L-18 -10L18 -26',GK.ember,11)+C(-18,-10,7,GK.cream)+C(-12,24,7,GK.cream)+D('M20 -26L36 -34M20 -26L36 -14',I,6),
 asansor:()=>R(-24,-44,9,88,3,ST)+R(15,-44,9,88,3,ST)+R(-30,2,60,18,4,GK.terra)+R(-13,-20,26,22,3,GK.gold)+D('M34 14V-26M26 -18L34 -28L42 -18',GK.green,6),
 silindir:()=>[-20,20].map((y,i)=>R(-34,y-14,68,28,13,i?GK.blue:GK.ember)+D(`M-22 ${y-5}H22`,'#fff',4)+C(-34,y,5,GK.cream)+C(34,y,5,GK.cream)).join(''),
 kamera:()=>R(-38,-24,64,50,9,KOY)+C(-6,1,18,ST)+C(-6,1,11,'#4B7FA3')+`<circle cx="-10" cy="-4" r="3.500" fill="#fff"/>`+P('M26 -10L42 -20V22L26 12Z',SD)+`<circle cx="17" cy="-15" r="4" fill="${GK.red}"/>`,
 vinc:()=>R(-28,-36,10,76,2,GK.yellow)+R(-40,-40,84,10,2,GK.yellow)+R(-38,34,30,9,2,KOY)+D('M30 -30V2',I,3)+D('M30 2Q38 4 36 11Q30 18 25 11',I,5),
 celik:()=>P('M-40 -26H36V-14H8V16H36V28H-40V16H-12V-14H-40Z',ST)+D('M-34 -20H28','#fff',3),
 ucgen:()=>`<path d="M0 -34L36 28H-36Z" fill="none" stroke="${I}" stroke-width="14" stroke-linejoin="round"/><path d="M0 -34L36 28H-36Z" fill="none" stroke="${GK.ember}" stroke-width="8" stroke-linejoin="round"/>`+C(0,-34,6,GK.cream)+C(36,28,6,GK.cream)+C(-36,28,6,GK.cream),
 kare:()=>`<path d="M-31 -31H31V31H-31Z" fill="none" stroke="${I}" stroke-width="14" stroke-linejoin="round"/><path d="M-31 -31H31V31H-31Z" fill="none" stroke="${GK.blue}" stroke-width="8" stroke-linejoin="round"/>`+[[-31,-31],[31,-31],[31,31],[-31,31]].map(([x,y])=>C(x,y,6,GK.cream)).join(''),
 karton:()=>P('M-40 -14L14 -30L40 -6L-14 14Z','#D0A066')+P('M-40 -14L-14 14V24L-40 -4Z','#A87A42')+P('M-14 14L40 -6V4L-14 24Z','#B98A4E')+D('M-8 19L-3 13L2 16L7 10L12 13L17 7L22 10L27 4L32 6','#7E5A2E',2),
 /* --- günlük eşyalar --- */
 trafik(v){const t=v||'k';return R(-19,-46,38,82,10,KOY)+[['k',GK.red,-28],['s',GK.yellow,-5],['y','#6CBF4B',18]].map(([k,c,y])=>`${t===k?`<circle cy="${y}" r="17" fill="${c}" opacity=".35"/>`:''}<circle cy="${y}" r="10" fill="${t===k?c:'#5A584C'}" stroke="${I}" stroke-width="2"/>`).join('')+R(-4,36,8,10,1,SD)},
 telefon:()=>R(-23,-43,46,86,9,KOY)+R(-18,-33,36,62,3,'#7FB6D0')+P('M-8 -14H8V8H-8Z',GK.yellow)+`<circle cy="36" r="3.500" fill="${GK.sand}"/>`,
 mum:()=>R(-14,-8,28,48,4,GK.cream)+D('M0 -8V-15')+P('M0 -45Q13 -26 0 -15Q-13 -26 0 -45Z',GK.ember)+`<path d="M0 -32Q5 -24 0 -19Q-5 -24 0 -32Z" fill="${GK.yellow}"/>`+R(-28,38,56,8,4,GK.terra),
 saat:()=>C(0,0,38,GK.terra)+C(0,0,30,'#FFF8EC')+D('M0 -24V-20M24 0H20M0 24V20M-24 0H-20')+D('M0 0V-16M0 0L12 8',I,5)+C(0,0,3,I),
 hesap:()=>R(-28,-42,56,84,8,GK.olive)+R(-20,-34,40,18,3,'#CDE8A8')+[-6,9,24].map(y=>[-13,0,13].map(x=>`<rect x="${x-5}" y="${y-4}" width="10" height="10" rx="3" fill="${GK.cream}"/>`).join('')).join(''),
 tv:()=>D('M-16 36H16M0 26V36',I,7)+R(-42,-32,84,58,7,KOY)+R(-36,-26,72,46,3,'#7FB6D0')+P('M-8 -14L14 -3L-8 8Z',GK.cream),
 ekran:()=>D('M-18 36H18M0 20V36',I,7)+R(-42,-34,84,54,7,KOY)+R(-36,-28,72,42,3,'#23301F')+D('M-28 -16H-6M-28 -6H14M-28 4H2','#CDE8A8',4),
 klavye:()=>R(-44,-20,88,44,7,ST)+[-12,-1].map(y=>[-34,-22,-10,2,14,26].map(x=>`<rect x="${x}" y="${y}" width="8" height="7" rx="2" fill="${KOY}"/>`).join('')).join('')+`<rect x="-20" y="11" width="40" height="7" rx="3" fill="${KOY}"/>`,
 semsiye:()=>L('M0 -30V30Q0 40 9 39Q16 37 15 30',SD,4)+P('M-42 2Q-38 -38 0 -40Q38 -38 42 2Q28 -8 14 2Q0 -8 -14 2Q-28 -8 -42 2Z',GK.blue),
 sapka:()=>`<ellipse cy="18" rx="44" ry="11" fill="${GK.gold}" ${S2}/>`+P('M-25 16Q-26 -24 0 -24Q26 -24 25 16Q0 24 -25 16Z',GK.gold)+P('M-25 8Q0 18 25 8V16Q0 24 -25 16Z',GK.terra),
 bardak:()=>P('M-24 -34H24L18 38H-18Z',CAM)+P('M-21 -8H21L18 38H-18Z','#7FB6D0'),
 cam:()=>P('M-24 -34H24L18 38H-18Z',CAM)+D('M-13 -22L-10 20','#fff',5),
 saksi:()=>D('M0 4V-20',GK.green,6)+P('M0 -10Q-26 -10 -26 -32Q0 -32 0 -10Z','#6FA24F')+P('M0 -14Q22 -16 22 -40Q-2 -38 0 -14Z','#6FA24F')+P('M-24 6H24L18 42H-18Z',GK.rust)+R(-28,2,56,11,3,GK.terra),
 elma:()=>P('M0 -16Q-34 -30 -34 6Q-30 40 -8 38Q0 34 8 38Q30 40 34 6Q34 -30 0 -16Z',GK.red)+D('M0 -16Q0 -30 8 -38','#6B4A2E',5)+P('M4 -28Q16 -44 30 -34Q20 -22 4 -28Z','#6FA24F')+D('M-22 0Q-21 -10 -13 -12','#fff',5),
 nar:()=>P('M-9 -30L-15 -44L-4 -38L0 -46L4 -38L15 -44L9 -30Z','#C4473A')+C(0,5,34,'#C4473A')+P('M-2 -12Q22 -10 20 12Q16 28 -2 24Q-14 6 -2 -12Z','#F3DDB8')+[[3,-3],[12,4],[2,8],[12,15],[3,18]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.200" fill="#8E1F2A"/>`).join(''),
 muz:()=>P('M-34 -26Q-28 20 22 26Q36 26 38 16Q-2 12 -20 -32Q-28 -38 -34 -26Z',GK.yellow)+D('M-24 -20Q-12 14 26 20','#A97B16',3)+P('M-34 -26L-32 -38L-22 -38L-20 -32Z','#6B4A2E'),
 canta:()=>D('M-14 -24Q-14 -42 0 -42Q14 -42 14 -24',I,7)+R(-32,-26,64,66,13,GK.terra)+R(-22,4,44,26,6,GK.ember)+D('M-6 14H6',I,4),
 agac:()=>R(-7,8,14,36,3,'#8E5A34')+C(-17,-4,19,'#6FA24F')+C(17,-4,19,'#6FA24F')+C(0,-20,22,'#7FB25C'),
 bocek:()=>D('M-20 -8L-38 -18M-22 8H-42M-20 20L-36 32M20 -8L38 -18M22 8H42M20 20L36 32',I,5)+C(0,-22,13,KOY)+`<ellipse cy="10" rx="24" ry="28" fill="${GK.red}" ${S2}/>`+D('M0 -18V38')+[[-11,2],[11,2],[-10,20],[10,20]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.500" fill="${I}"/>`).join(''),
 termometre:()=>R(-11,-44,22,66,11,'#FFF8EC')+C(0,28,17,GK.red)+D('M0 26V-16',GK.red,8)+D('M15 -28H22M15 -14H22M15 0H22'),
 /* --- duyular --- */
 goz:()=>P('M-42 0Q0 -44 42 0Q0 44 -42 0Z','#fff')+C(0,0,17,'#6B9A4B')+`<circle r="8.500" fill="${I}"/><circle cx="-5" cy="-6" r="3.500" fill="#fff"/>`,
 kulak:()=>P('M-18 -8Q-20 -42 8 -42Q34 -40 30 -10Q28 4 16 12Q14 38 -4 38Q-20 36 -18 18Z',SKIN)+D('M-6 -10Q-4 -30 9 -29Q22 -26 17 -10Q14 -2 4 2Q8 12 -2 20','#B9835A',4),
 parmak:()=>P('M-10 42V20Q-26 12 -26 0Q-26 -8 -16 -4L-10 2V-36Q-10 -44 -2 -44Q7 -44 7 -36V-8Q28 -8 28 8V22Q28 34 20 42Z',SKIN)+D('M7 -8V8M18 -5V10','#B9835A',3),
 /* --- elektronik --- */
 kablo:()=>L('M-34 20Q-22 -34 0 0T34 -20',GK.red,8)+D('M-34 20L-42 34M34 -20L42 -34',BAKIR,7),
 direnc:()=>D('M-48 0H48',SD,6)+R(-28,-14,56,28,10,'#E4CFA0')+[[-18,'#8E5A34'],[-7,I],[4,GK.red],[17,GK.gold]].map(([x,c])=>`<rect x="${x-3}" y="-12.500" width="6" height="25" fill="${c}"/>`).join(''),
 led(v){const on=v==='on';return `${on?`<circle cy="-14" r="38" fill="#F58C7A" opacity=".45"/>`:''}${L('M-9 14V42M9 14V32',ST,3)}`+P('M-20 12V-16A20 20 0 0 1 20 -16V12Z',on?'#FF6A52':'#D98B80')+R(-25,8,50,10,3,on?'#FF6A52':'#C97468')+D('M-9 -16Q-7 -25 1 -27','#fff',4)},
 diyot:()=>D('M-48 0H48',SD,6)+R(-26,-13,52,26,4,KOY)+`<rect x="11" y="-11.500" width="8" height="23" fill="#fff"/>`,
 kondansator:()=>L('M-9 24V44M9 24V38',ST,3)+R(-22,-40,44,66,8,GK.blue)+`<path d="M8 -38.500H14Q20.500 -38.500 20.500 -32V18Q20.500 24.500 14 24.500H8Z" fill="${GK.cream}"/>`+D('M10 -8H18M10 6H18')+D('M-14 -30V8','#fff',3),
 transistor:()=>[-14,0,14].map(x=>L(`M${x} 12V42`,ST,3)).join('')+P('M-26 14V-14Q-26 -38 0 -38Q26 -38 26 -14V14Z',KOY)+D('M-14 -8H14M-14 2H8','#8E8B78',3),
 cip:()=>[-20,-7,7,20].map(a=>D(`M${a} -34V34M-34 ${a}H34`,SD,5)).join('')+D('M-20 -40V40M-7 -40V40M7 -40V40M20 -40V40M-40 -20H40M-40 -7H40M-40 7H40M-40 20H40',SD,4)+R(-28,-28,56,56,6,KOY)+R(-13,-13,26,26,4,'#5A584C')+`<circle cx="-20" cy="-20" r="3" fill="${GK.cream}"/>`,
 arduino:()=>R(-42,-30,84,60,6,'#2E7C8E')+R(-48,-20,18,17,2,ST)+R(-46,8,16,13,2,KOY)+R(-14,-27,50,8,1,KOY)+R(-8,19,44,8,1,KOY)+R(2,-6,30,13,2,KOY)+`<circle cx="-16" cy="-4" r="4" fill="${GK.yellow}"/>`,
 usb:()=>L('M-44 24Q-26 26 -20 8',KOY,8)+`<g transform="translate(6 -8) rotate(-35)">${R(-26,-13,34,26,5,KOY)}${R(8,-10,28,20,2,ST)}<rect x="20" y="-6" width="7" height="5" fill="${I}"/><rect x="20" y="2" width="7" height="5" fill="${I}"/></g>`,
 olcualeti:()=>L('M-10 34Q-24 46 -38 26',GK.red,3)+L('M10 34Q26 46 38 24',KOY,3)+R(-26,-44,52,80,8,GK.yellow)+R(-19,-37,38,22,3,'#CDE8A8')+D('M-11 -26H-5M1 -26H11',I,4)+C(0,9,15,KOY)+D('M0 9L8 0',GK.cream,4),
 isiksensor:()=>kart(C(0,0,17,'#E9C46A')+D('M-10 -6H10L-10 0H10L-10 6H10','#A9512E',3)),
 isisensor:()=>kart(R(-6,-20,12,28,6,'#fff')+C(0,12,9,GK.red)+D('M0 10V-6',GK.red,5)),
 mesafesensor:()=>`${[-14,0,14].map(x=>L(`M${x} 18V38`,GK.yellow,3)).join('')}${R(-44,-24,88,46,6,'#2F6FA3')}${[-21,21].map(x=>C(x,-1,16,ST)+C(x,-1,9,KOY)).join('')}`,
 dokunmasensor:()=>kart(`<circle r="18" fill="${GK.cream}" ${S2}/><circle r="11" fill="none" stroke="${GK.terra}" stroke-width="3"/><circle r="4" fill="${GK.terra}"/>`),
 nemsensor:()=>P('M-24 0H-8V42L-16 48L-24 42Z',BAKIR)+P('M8 0H24V42L16 48L8 42Z',BAKIR)+R(-32,-38,64,42,6,PCB)+P('M0 -33Q12 -18 12 -11A12 11 0 0 1 -12 -11Q-12 -18 0 -33Z','#6FB3D9'),
 mikrofon:()=>R(-14,-44,28,50,14,SD)+D('M-13 -26H13M-13 -14H13',I,2)+D('M-24 -12Q-24 18 0 18Q24 18 24 -12M0 18V36M-16 38H16',I,6),
 pompa:()=>L('M-20 -8H-40V34M18 -14V-40H40',GK.blue,8)+C(0,4,26,GK.terra)+[0,120,240].map(a=>`<path d="M0 4Q12 -4 8 -15" transform="rotate(${a} 0 4)" fill="none" stroke="${GK.cream}" stroke-width="6" stroke-linecap="round"/>`).join('')+C(0,4,5,GK.cream)+R(-28,28,56,10,3,KOY),
 grafit:()=>`<g transform="rotate(40)">${R(-9,-44,18,60,2,GK.yellow)}<path d="M-9 16H9L0 42Z" fill="#E9CDA0" ${S2}/><path d="M-3.500 32H3.500L0 42Z" fill="${I}" stroke="${I}" stroke-width="3"/>${R(-9,-48,18,10,3,'#F2A7B5')}</g>`
});
})();
