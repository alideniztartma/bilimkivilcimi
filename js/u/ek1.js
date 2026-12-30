/* #BilimKıvılcımı · Elektronik 1. ünite (ek1): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Devre soruları js/u/ei0.js içindeki akim sahnesiyle oynanır. Buradaki sahneler (sonraki üniteler de kullanabilir):
   rontgen   Röntgen merceğini eşyaların üstünde gezdir, içini gör. {liste:[['telefon',1],['kitap',0],...1-6]}  1: içinde çip var. tuş o0.. o eşyaya git
             İçi çizilmiş eşyalar: telefon kumanda hesap dsaat robot kamera tv · kitap kutu canta top mum saksi elma ayakkabi
   akilli    Algıla, karar ver, yap. {giris:'ses'|'isik'|'yakin'|'dokun', cikis:'lamba'|'fan'|'zil', olay?:'isik' (başka bir olay olur), o0?:1 (olay baştan var),
             cipyok?:1, takili?:'ses' (yanlış takılmış sensör), bos?:['giris','cip','cikis','pil'], sec?:[parçalar]}  tuşlar: olay, el (sensörü elle kapat), p0.. tepsideki parça
             Kural kartı: giris ve cikis istenen parçalardır. bos varsa çocuk parçaları seçer, dolunca alet kendisi denenir.
   kabloyap  Kablonun içini ve dışını seç. {ic:['plastik','bakir'], dis:['demir','plastik']}  tuşlar i0.. d0.. git
             İçi yalıtkansa akım geçmez, dışı iletkense değen teller kısa devre olur. */
'use strict';
(function(){
const {I,S2,S3,cl,f1,ton,q,T,yazi,Anka,golge,tepsi,tus,etiket}=OC,{MAD,no,ampul,alici,carpi,zemin,pilCiz}=DVR,W2='stroke="#2F2E24" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"';

/* ================= RÖNTGEN ================= */
const cipm=(x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z||1})"><circle r="19" fill="#9BE56A" opacity=".3"/><path d="M-13 -5H13M-13 5H13M-5 -13V13M5 -13V13" stroke="#9BE56A" stroke-width="3"/><rect x="-9" y="-9" width="18" height="18" rx="3" fill="#3F7F2C" stroke="#CFF7AE" stroke-width="2.500"/></g>`,
 pilm=(x,y,w,h)=>`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="3" fill="#D9822B" stroke="#FFD9A0" stroke-width="2.500"/>`,cz=(d,w,c)=>`<path d="${d}" fill="none" stroke="${c||'#BFE4F2'}" stroke-width="${w||3}" stroke-linecap="round" stroke-linejoin="round"/>`;
const IC={telefon:()=>cz('M0 -4V12M-10 -22H10',3,'#7FD0E8')+cipm(0,-12,.9)+pilm(0,20,24,22),
 kumanda:()=>`<g transform="rotate(14)">${cz('M0 -30V22',3,'#7FD0E8')}${cipm(0,-12,.8)}${pilm(0,22,14,28)}</g>`,
 hesap:()=>cz('M0 -26V10M-14 10H14',3,'#7FD0E8')+cipm(0,-4,.95)+pilm(0,24,26,12),
 dsaat:()=>cz('M-34 0H34',3,'#7FD0E8')+cipm(-10,1,.95)+pilm(24,1,14,24),
 robot:()=>cz('M0 -14V26',3,'#7FD0E8')+cipm(0,2,.95)+pilm(0,32,28,10),
 kamera:()=>cz('M-24 4H18',3,'#7FD0E8')+cipm(18,2,.85)+pilm(-28,10,12,18)+'<circle cx="-6" cy="2" r="10" fill="none" stroke="#BFE4F2" stroke-width="3"/>',
 tv:()=>cz('M-36 -12H36M-36 4H36',3,'#7FD0E8')+cipm(0,-4,.95),
 kitap:()=>[-20,-10,0,10,20].map(y=>cz(`M-22 ${y}H${y%20?12:24}`,3)).join(''),
 kutu:()=>`<g transform="translate(0 2) scale(.78)">${RES.kedi()}</g>`,
 canta:()=>`<g transform="translate(-9 10) scale(.44)">${RES.elma()}</g><g transform="translate(15 6) rotate(12) scale(.44)">${RES.kitap()}</g>`,
 top:()=>cz('M-18 -8Q-10 -18 0 -18M8 16Q16 12 19 4',3),
 mum:()=>cz('M0 -30V32',3.500),
 saksi:()=>cz('M0 8V24M0 14L-12 26M0 14L12 26M-6 20L-8 32M6 20L8 32',3.500,'#F2D9A0'),
 elma:()=>`<path d="M-7 4Q-13 10 -8 18Q-2 12 -7 4ZM7 4Q13 10 8 18Q2 12 7 4Z" fill="#F2D9A0"/>`,
 ayakkabi:()=>cz('M-34 -12H-18Q-8 2 10 6L28 10V20H-34Z',3)};
const ICAD={telefon:'Telefonda çip ve pil var.',kumanda:'Kumandada çip ve pil var.',hesap:'Hesap makinesinde çip var.',dsaat:'Dijital saatte çip var.',robot:'Robotun içinde çip var.',kamera:'Kamerada çip var.',tv:'Televizyonda çip var.',
 kitap:'Kitapta yalnız sayfalar var.',kutu:'Kutudan kedi çıktı! Çip yok.',canta:'Çantada elma ve kitap var. Çip yok.',top:'Topun içi hava dolu.',mum:'Mumun içinde yalnız fitil var.',saksi:'Saksıda kökler var. Çip yok.',elma:'Elmada çekirdek var. Çip yok.',ayakkabi:'Ayakkabının içi boş.'};
const RY=ex=>{const n=ex.liste.length;return n===1?{H:216,p:[[166,96]],k:1.45,r:74}:n<4?{H:216,p:ex.liste.map((_,i)=>[180+(i-(n-1)/2)*(n>2?108:140),92]),k:.98,r:50}:{H:276,p:ex.liste.map((_,i)=>{const u=Math.ceil(n/2),r=i<u?0:1,m=r?n-u:u,j=r?i-u:i;return[180+(j-(m-1)/2)*(m>2?110:140),r?186:64]}),k:.86,r:46}};
const tamam=(s,ex)=>ex.liste.every((x,i)=>!x[1]||s.b[i]);
OYN.rontgen={yuk:ex=>RY(ex).H,ip:'Merceği tut, eşyaların üstüne götür.',coz:ex=>ex.liste.map((x,i)=>x[1]||ex.liste.length===1?'o'+i:null).filter(Boolean),
 bas(ex){const g=RY(ex);return{x:326,y:g.H-26,hx:null,b:{},t:0,dur:0,son:0}},
 parmak(s,ex){if(s.den)return null;const g=RY(ex);return{x:s.x-4,y:s.y,x2:g.p[0][0],y2:g.p[0][1]}},
 bitti:(s,ex)=>tamam(s,ex)&&s.son>.9,cekBas:s=>{s.x0=s.x;s.y0=s.y;s.hx=null;s.den=1},
 cek(s,k,dx,dy,A,ex){if(k!=='mercek')return;s.x=cl(s.x0+dx,20,340);s.y=cl(s.y0+dy,16,RY(ex).H-10)},birak(){},iptal(){},
 dokun(s,k,A,ex){s.den=1;const g=RY(ex);let i=+k.slice(1);if(k==='mercek')i=Math.max(0,ex.liste.findIndex((x,i)=>!s.b[i]));s.hx=g.p[i][0];s.hy=g.p[i][1];s.mesgul=1;s.bek=0;A.ses('whoosh')},
 ciz(s,ex){const g=RY(ex),L=ex.liste,tek=L.length===1,es=(ic)=>L.map(([r],i)=>`<g transform="translate(${g.p[i][0]} ${g.p[i][1]}) scale(${g.k})">${ic?`<g opacity=".34">${iaRes(r)}</g>${IC[r]()}`:iaRes(r)}</g>`).join('');
  return `<rect width="360" height="${g.H}" fill="#E6EFE9"/>`+(tek?`<rect y="168" width="360" height="48" fill="#C99E6C"/><path d="M0 168H360" stroke="${I}" stroke-width="3"/>${golge(166,174,66)}`:[...new Set(g.p.map(p=>p[1]))].map(y=>`<rect x="12" y="${y+46}" width="336" height="12" rx="5" fill="#B98A4E" ${S2}/>`).join(''))+
   L.map((x,i)=>`<g data-k="o${i}" aria-label="${i+1}. eşya"><circle cx="${g.p[i][0]}" cy="${g.p[i][1]}" r="46" fill="transparent"/></g>`).join('')+`<g pointer-events="none">${es(0)}</g>`+
   L.map((x,i)=>s.b[i]?(x[1]?`<circle cx="${g.p[i][0]+36*g.k}" cy="${g.p[i][1]-34*g.k}" r="15" fill="${GK.green}" stroke="#fff" stroke-width="3"/><g transform="translate(${g.p[i][0]+36*g.k} ${g.p[i][1]-34*g.k}) scale(.24)">${RES.cip()}</g>`:carpi(g.p[i][0]+36*g.k,g.p[i][1]-34*g.k,11)):'').join('')+
   `<clipPath id="rontk"><circle data-a="kl" cx="${f1(s.x)}" cy="${f1(s.y)}" r="${g.r-3}"/></clipPath><g clip-path="url(#rontk)" pointer-events="none"><rect width="360" height="${g.H+40}" y="-20" fill="#15324A"/><path d="${Array.from({length:12},(_,i)=>`M0 ${i*26}H360M${i*32} 0V300`).join('')}" stroke="#1F4460" stroke-width="1.500"/>${es(1)}</g>
   <g data-k="mercek" data-c aria-label="Röntgen merceği"><g data-a="mr"><circle r="${g.r}" fill="transparent"/><path d="M${f1(g.r*.7)} ${f1(g.r*.7)}L${f1(g.r*.7+28)} ${f1(g.r*.7+28)}" stroke="${I}" stroke-width="17" stroke-linecap="round"/><path d="M${f1(g.r*.7+3)} ${f1(g.r*.7+3)}L${f1(g.r*.7+28)} ${f1(g.r*.7+28)}" stroke="${GK.ember}" stroke-width="10" stroke-linecap="round"/><circle r="${g.r}" fill="none" stroke="${I}" stroke-width="10"/><circle r="${g.r}" fill="none" stroke="${GK.gold}" stroke-width="5"/><path d="M${f1(-g.r*.62)} ${f1(-g.r*.45)}A${f1(g.r*.78)} ${f1(g.r*.78)} 0 0 1 ${f1(-g.r*.1)} ${f1(-g.r*.76)}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></g></g>`},
 hareket(svg,s,dt,A,ex){const g=RY(ex);s.t+=dt;if(tamam(s,ex))s.son+=dt;
  if(s.hx!=null){s.x+=(s.hx-s.x)*Math.min(1,dt*7);s.y+=(s.hy-s.y)*Math.min(1,dt*7);if(Math.hypot(s.hx-s.x,s.hy-s.y)<1.5){s.x=s.hx;s.y=s.hy;s.hx=null}}
  const i=g.p.findIndex(p=>Math.hypot(p[0]-s.x,p[1]-s.y)<g.r*.5);if(i!==s.ust){s.ust=i;s.dur=0}s.dur+=dt;
  if(i>=0&&!s.b[i]&&s.dur>.4){s.b[i]=1;const [r,c]=ex.liste[i];A.ses(c?'coin':'tick');A.de(ICAD[r],c?'ok':'');s.mesgul=0;A.yenile();return}if(s.mesgul&&s.hx==null&&i>=0&&s.b[i])s.mesgul=0;
  T(q(svg,'mr'),`translate(${f1(s.x)} ${f1(s.y)})`);const k=q(svg,'kl');if(k){k.setAttribute('cx',f1(s.x));k.setAttribute('cy',f1(s.y))}}};
RES.rontgen=v=>`<circle cx="-6" cy="-6" r="33" fill="#15324A" stroke="${I}" stroke-width="9"/><circle cx="-6" cy="-6" r="33" fill="none" stroke="${GK.gold}" stroke-width="5"/><g transform="translate(-6 -6)">${cipm(0,0,1.2)}</g><path d="M20 20L40 40" stroke="${I}" stroke-width="15" stroke-linecap="round"/><path d="M22 22L40 40" stroke="${GK.ember}" stroke-width="9" stroke-linecap="round"/>`;

/* ================= AKILLI ALET ================= */
const GR={ses:['mikrofon','Ses sensörü','Ses duyarsan'],isik:['isiksensor','Işık sensörü','Karanlıksa'],yakin:['mesafesensor','Mesafe sensörü','Biri yaklaşırsa'],dokun:['dokunmasensor','Dokunma sensörü','Sana dokunurlarsa']},
 CK={lamba:['lamba','Lamba','lambayı yak'],fan:['vantilator','Pervane','pervaneyi döndür'],zil:['zil','Zil','zili çal']},PRC=Object.assign({cip:['cip','Çip'],pil:['pil','Pil']},GR,CK),tur=k=>GR[k]?'giris':CK[k]?'cikis':k;
const SX={giris:122,cip:212,cikis:308},SY=128,GORUR={ses:'sesi',isik:'karanlığı',yakin:'yaklaşanı',dokun:'dokunmayı'};
OYN.akilli={yuk:ex=>ex.bos?300:216,kes:()=>216,ip:'Soldaki olaya dokun, alete bak.',
 coz(ex){return ex.bos?ex.bos.map(b=>'p'+ex.sec.indexOf(b==='giris'?ex.giris:b==='cikis'?ex.cikis:b)):['olay']},
 bas(ex){const B=ex.bos||[];return{p:{giris:B.includes('giris')?null:ex.takili||ex.giris,cip:B.includes('cip')||ex.cipyok?null:'cip',cikis:B.includes('cikis')?null:ex.cikis,pil:B.includes('pil')?null:'pil'},o:ex.o0?1:0,ou:ex.o0?1:0,el:0,eu:0,t:0,a:ex.o0?3:0,b:ex.o0?1:0,bc:-1,f:0,say:0,son:0}},
 bitti:(s,ex)=>ex.bos?s.tm&&s.son>.9:s.den&&s.b>.9&&s.son>.8,
 parmak(s,ex,m){if(s.mesgul)return null;if(!ex.bos)return s.den?null:{x:44,y:120};if(s.den&&m<2)return null;const L=this.coz(ex).filter((k,i)=>s.p[ex.bos[i]]==null);return L.length&&(m>=2)?{x:this.tx(ex,+L[0].slice(1)),y:258}:null},
 tx:(ex,i)=>180+(i-(ex.sec.length-1)/2)*Math.min(98,332/ex.sec.length),
 dokun(s,k,A,ex){if(s.mesgul)return;s.den=1;if(k==='olay'){s.o=s.o?0:1;s.t=0;s.a=s.o?0:3;A.ses((ex.olay||ex.giris)==='ses'?'thud':'whoosh');return}
  if(k==='el'){s.el=s.el?0:1;s.t=0;s.a=0;A.ses('whoosh');return}
  const m=ex.sec[+k.slice(1)],y=tur(m);if(!ex.bos.includes(y))return;s.p[y]=m;A.ses('pick');if(ex.bos.every(b=>s.p[b])){s.mesgul=1;s.kur=.55;s.t=0}},
 algi(s,ex){const ol=ex.olay||ex.giris;return !!s.p.pil&&(s.p.giris===ol&&s.o&&s.ou>.85||s.p.giris==='isik'&&s.el&&s.eu>.85)},
 ciz(s,ex){const H=this.yuk(ex),ol=ex.olay||ex.giris,B=ex.bos||[],ge=ol==='isik',c=ge&&s.o?['#343C5C','#414A70']:['#CFE0D6','#E9F1EC'],yv=(y,x,w)=>`<g class="${ex.bos&&!s.mesgul?'ia-nab':''}"><rect x="${x-w/2}" y="${SY-w/2}" width="${w}" height="${w}" rx="12" fill="#FBF6EA" stroke="${GK.ember}" stroke-width="3.500" stroke-dasharray="7 5"/>${yazi(x,SY+9,'?',{s:26,c:GK.ember})}</g>`;
  const tel=`M${SX.giris+24} ${SY}H${SX.cip-26}M${SX.cip+26} ${SY}H${SX.cikis-16}`,kural=`${GR[ex.giris][2]}, ${CK[ex.cikis][2]}!`,kw=kural.length*7.700+26;
  let o=`<rect data-a="duv" width="360" height="${H}" fill="${c[0]}"/><rect data-a="pan" x="84" y="58" width="268" height="150" rx="18" fill="${c[1]}" ${S3}/>`;
  o+=`<path d="M${SX.cip-8} 40L${SX.cip} 62L${SX.cip+10} 40Z" fill="#FFF8EC" ${S3}/><rect x="${f1(cl(SX.cip-kw/2,8,352-kw))}" y="10" width="${f1(kw)}" height="32" rx="14" fill="#FFF8EC" ${S3}/><path d="M${SX.cip-6} 40H${SX.cip+8}" stroke="#FFF8EC" stroke-width="5"/>${yazi(cl(SX.cip-kw/2,8,352-kw)+kw/2,31,kural,{s:14})}`;
  o+=`<path d="${tel}" stroke="${I}" stroke-width="10" stroke-linecap="round"/><path d="${tel}" stroke="#D65A3A" stroke-width="5" stroke-linecap="round"/><g data-a="nk"></g>`;
  o+=`<g data-a="pl" transform="translate(${SX.cip} 188) scale(.44)">${s.p.pil?RES.pil():`<rect x="-46" y="-26" width="92" height="52" rx="12" fill="#FBF6EA" stroke="${GK.ember}" stroke-width="7" stroke-dasharray="14 10"/>`}</g>`;
  o+=s.p.giris?`<g transform="translate(${SX.giris} ${SY}) scale(.56)">${iaRes(GR[s.p.giris][0])}</g><circle data-a="ga" cx="${SX.giris}" cy="${SY-34}" r="6" fill="#8C8577" ${S2}/>`:yv('giris',SX.giris,52);
  o+=s.p.cip?`<circle data-a="ch" cx="${SX.cip}" cy="${SY}" r="36" fill="#9BE56A" opacity="0"/><g transform="translate(${SX.cip} ${SY}) scale(.62)">${RES.cip()}</g>`:ex.cipyok?`<rect x="${SX.cip-26}" y="${SY-26}" width="52" height="52" rx="8" fill="none" stroke="${GK.red}" stroke-width="3.500" stroke-dasharray="7 5"/><g data-a="cx" opacity="0">${carpi(SX.cip,SY,14)}</g>`:yv('cip',SX.cip,52);
  o+=s.p.cikis?`<g transform="translate(${SX.cikis} ${SY+6}) scale(.68)"><g data-a="ck"></g></g>`:yv('cikis',SX.cikis,54);
  o+=[['giris','Algılar'],['cikis','Yapar']].map(([k,t])=>etiket(SX[k]+(k==='giris'?6:-4),188,t,{s:13})).join('')+etiket(SX.cip,164+0,'Karar verir',{s:12.5});
  /* olay */
  o+=`<g ${ex.bos||s.mesgul||ex.t==='sor'||ex.t==='kelime'?'':'data-k="olay"'} aria-label="Olay"><rect x="0" y="60" width="82" height="146" fill="transparent"/><g data-a="ol"></g></g><g data-a="el"></g>`;
  if(ex.bos)o+=tepsi(220,74)+ex.sec.map((m,i)=>{const x=this.tx(ex,i),kul=s.p[tur(m)]===m;return `<g data-k="p${i}" aria-label="${PRC[m][1]}" opacity="${kul?.28:1}"><rect x="${f1(x-44)}" y="224" width="88" height="66" fill="transparent"/><g transform="translate(${f1(x)} 249) scale(.44)">${iaRes(PRC[m][0])}</g>${yazi(x,286,PRC[m][1].replace(' sensörü',''),{s:13})}</g>`}).join('');
  return o},
 hareket(svg,s,dt,A,ex){const ol=ex.olay||ex.giris;s.t+=dt;s.f+=dt;
  if(s.kur>0){s.kur-=dt;if(s.kur<=0){s.o=1;s.t=0;s.a=0;A.ses(ol==='ses'?'thud':'whoosh')}}
  s.ou+=((s.o?1:0)-s.ou)*Math.min(1,dt*(ol==='yakin'?3.2:5));if(Math.abs(s.o-s.ou)<.02)s.ou=s.o;s.eu+=((s.el?1:0)-s.eu)*Math.min(1,dt*5);
  const al=this.algi(s,ex);if(al){const e=s.a;s.a=Math.min(3,s.a+dt*(s.p.cip?1.700:s.a<1?1.700:0));if(!s.p.cip)s.a=Math.min(s.a,1);if(e<1&&s.a>=1)A.ses('tick');if(e<2&&s.a>=2&&s.p.cip)A.ses('pick')}else s.a=Math.max(0,s.a-dt*4);
  const cik=s.a>=3?1:0;s.b+=(cik-s.b)*Math.min(1,dt*8);if(Math.abs(cik-s.b)<.02)s.b=cik;if(cik&&!s.say){s.say=1;A.ses(s.p.cikis==='fan'?'motor':s.p.cikis==='zil'?'bell':'on')}if(!cik)s.say=0;
  /* gece */
  const gc=ol==='isik'&&s.ou>.5?1:0,ay=gc?(s.b>.5&&s.p.cikis==='lamba'?2:1):0;if(ay!==s.ay){s.ay=ay;const c=[['#CFE0D6','#E9F1EC'],['#343C5C','#414A70'],['#4A4F6E','#F3E3AE']][ay],D=q(svg,'duv');if(D){D.setAttribute('fill',c[0]);q(svg,'pan').setAttribute('fill',c[1]);zemin(svg,c[0])}}
  const O=q(svg,'ol');if(O){let h='';const u=s.ou;
   if(ol==='isik')h=`<rect x="8" y="84" width="68" height="84" rx="10" fill="${gc?'#1F2747':'#9FD3E6'}" stroke="${GK.rust}" stroke-width="7"/><rect x="4.500" y="80.500" width="75" height="91" rx="12" fill="none" stroke="${I}" stroke-width="2.500"/>${u<.5?`<circle cx="42" cy="${f1(118+u*90)}" r="17" fill="#FFD34D" ${S2}/>`:`<path d="M50 ${f1(108+(1-u)*40)}A17 17 0 1 0 54 ${f1(134+(1-u)*40)}A14 14 0 0 1 50 ${f1(108+(1-u)*40)}Z" fill="#FFF3C4" ${S2}/>`}`;
   if(ol==='yakin')h=`<g transform="translate(${f1(-34+u*82)} ${f1(150-Math.abs(Math.sin(u*14))*5*(u<1?1:0))}) scale(.82)">${RES.kedi()}</g>`;
   if(ol==='dokun')h=`<g transform="translate(${f1(30+u*62)} ${SY+20}) rotate(${f1(20+u*20)}) scale(.7)">${RES.parmak()}</g>`;
   if(ol==='ses'){const v=s.o&&s.t<.5?Math.abs(Math.sin(s.t*13)):0;h=Anka(40,176,72,s.o&&s.t<.8?'cheer':'happy')+(s.o&&s.t<1?[0,1,2].map(i=>`<path d="M${64+i*10+s.t*14} ${106-i*4}q8 ${12+i*4} 0 ${24+i*8}" fill="none" stroke="${GK.ember}" stroke-width="5" stroke-linecap="round" opacity="${f1(1-s.t)}"/>`).join(''):'')}
   if(h!==s._ol){s._ol=h;O.innerHTML=h}}
  const E=q(svg,'el');if(E)E.innerHTML=s.eu>.02?`<g transform="translate(${SX.giris-6} ${f1(SY-90+s.eu*86)}) rotate(180) scale(1.300)">${IA_EL}</g>`:'';
  const ga=q(svg,'ga');if(ga)ga.setAttribute('fill',al?'#7CCB6A':'#8C8577');const ch=q(svg,'ch');if(ch)ch.setAttribute('opacity',s.a>=1.300?(.35+.25*Math.sin(s.f*14)).toFixed(2):0);const cx=q(svg,'cx');if(cx)cx.setAttribute('opacity',al&&s.a>=1?1:0);
  const N=q(svg,'nk');if(N){const Y=[[SX.giris+24,SX.cip-26,s.a>.15],[SX.cip+26,SX.cikis-16,s.a>1.900]];N.innerHTML=Y.map(([a,b,on])=>{let h='';for(let x=a+((s.f*(on?62:0))%16);x<b;x+=16)h+=`<circle cx="${f1(x)}" cy="${SY}" r="3.600" fill="${on?'#FFF0A8':'#E8B9A4'}" ${on?`stroke="${I}" stroke-width="1.200"`:''}/>`;return h}).join('')}
  const C=q(svg,'ck');if(C&&s.p.cikis){if(s.bc!==s.p.cikis+f1(s.b*2)){s.bc=s.p.cikis+f1(s.b*2);C.innerHTML=alici({k:s.p.cikis,i:0},s.b)}if(s.p.cikis==='fan'){s.fa=(s.fa||0)+s.b*dt*620;T(q(svg,'f0'),`rotate(${f1(s.fa%360)})`)}if(s.p.cikis==='zil')T(q(svg,'f0'),s.b>.3?`rotate(${f1(Math.sin(s.f*46)*9)} 0 -70)`:'')}
  if(s.b>.9)s.son+=dt;else s.son=0;
  if(ex.bos&&s.mesgul&&!(s.kur>0)){const g=s.p.giris===ex.giris,c=s.p.cikis===ex.cikis;if(g&&c){s.tm=1;if(s.son>.9)s.mesgul=0}else if(s.t>(g?3:2)&&!s.hk){s.hk=1;A.yanlis(!g?`${GR[s.p.giris][1]} ${GORUR[ol]} fark etmez.`:`Kural başka bir şey istiyor. ${CK[s.p.cikis][1]} olmaz.`)}
   if(s.hk&&s.t>(g?3.700:2.700)){s.hk=0;s.mesgul=0;s.o=0;s.a=0;if(!g)s.p.giris=null;if(!c)s.p.cikis=null;A.yenile()}}}};

/* ================= KABLO YAP ================= */
const KM={bakir:['Bakır','#C9772B',1],demir:['Demir','#9AA3A8',1],plastik:['Plastik','#3E8E6E',0],kaucuk:['Kauçuk','#4A493D',0],ip:['İp','#D9C08A',0]};
const KY=[[[84,64],[146,64],[180,90],[214,64],[288,64]],[[288,132],[214,132],[180,106],[146,132],[84,132]]],yd=p=>'M'+p.map(a=>a.join(' ')).join('L');
const boyu=p=>{let L=0;const s=p.slice(1).map((b,i)=>{const a=p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),o={a,b,l,s:L};L+=l;return o});return{L,s}},ustte=(B,w)=>{let S=B.s[0];for(const k of B.s)if(w>=k.s)S=k;const u=(w-S.s)/S.l;return[S.a[0]+(S.b[0]-S.a[0])*u,S.a[1]+(S.b[1]-S.a[1])*u]};
const YOLT=boyu([[52,82],[52,64],...KY[0],[310,64],[310,132],...KY[1],[52,132],[52,114]]),YOLK=boyu([[52,82],[52,64],...KY[0].slice(0,3),...KY[1].slice(2),[52,132],[52,114]]);
OYN.kabloyap={H:300,kes:()=>200,ip:'Önce içini, sonra dışını seç.',coz:ex=>['i'+ex.ic.findIndex(k=>KM[k][2]),'d'+ex.dis.findIndex(k=>!KM[k][2])],
 bas:()=>({i:null,d:null,t:0,o:0,b:0,bc:-1,c:0}),bitti:s=>s.c===1&&s.t>1.5,
 parmak(s,ex,m){if(s.mesgul||s.den&&m<2)return null;const k=s.i==null?0:1,L=k?ex.dis:ex.ic,j=m>=2?+this.coz(ex)[k].slice(1):0;return{x:128+j*(212/L.length)+106/L.length,y:k?276:234}},
 dokun(s,k,A,ex){if(s.mesgul)return;s.den=1;if(k==='git'){s.c=0;this.bak(s,ex);s.t=0;A.ses('click');return}const j=+k.slice(1);if(k[0]==='i')s.i=ex.ic[j];else s.d=ex.dis[j];A.ses('pick');s.t=0;if(s.i&&s.d&&ex.t==='oyna'){this.bak(s,ex);s.mesgul=1}},
 bak(s){s.c=!KM[s.i][2]?2:KM[s.d][2]?3:1},
 ciz(s,ex){const ic=s.i?KM[s.i][1]:null,ds=s.d?KM[s.d][1]:null,kab=p=>`<path d="${yd(p)}" fill="none" stroke="${I}" stroke-width="${ds?20:11}" stroke-linejoin="round" ${ds?'':'stroke-dasharray="2 9" stroke-linecap="round" opacity=".45"'}/>`+(ds?`<path d="${yd(p)}" fill="none" stroke="${ds}" stroke-width="14" stroke-linejoin="round"/>`:'')+(ic?`<path d="${yd(p)}" fill="none" stroke="${I}" stroke-width="${ds?0:9}"/><path d="${yd(p)}" fill="none" stroke="${ic}" stroke-width="5" stroke-linejoin="round" ${ds?'opacity=".95"':''}/>`:'');
  const uc=(x,y)=>`<path d="M${x-13} ${y}H${x+13}" stroke="${I}" stroke-width="10"/><path d="M${x-12} ${y}H${x+12}" stroke="${ic||'#BDB6A2'}" stroke-width="5"/>`;
  let o=`<rect data-a="duv" width="360" height="300" fill="#CFE0D6"/><rect x="9" y="8" width="342" height="184" rx="20" fill="#E9F1EC" ${S3}/><path d="M52 98V64H78M52 98V132H78M294 64H310V132H294" fill="none" stroke="${I}" stroke-width="10" stroke-linejoin="round"/><path d="M52 98V64H78M52 98V132H78M294 64H310V132H294" fill="none" stroke="#C9772B" stroke-width="5" stroke-linejoin="round"/>`;
  o+=KY.map(kab).join('')+[[82,64],[82,132],[290,64],[290,132]].map(p=>uc(...p)).join('')+(s.i&&s.d?'':etiket(180,170,!s.i?'Kablonun içi boş':'Kablo çıplak kaldı',{s:13}))+`<g data-a="nk"></g><g transform="translate(52 98) rotate(-90) scale(.6)"><circle data-a="sic" r="52" fill="#E2553A" opacity="0"/>${RES.pil()}</g><g transform="translate(310 112) scale(.72)"><g data-a="lm"></g></g><g data-a="dg"></g>`;
  if(ex.t==='oyna')o+=tepsi(202,94)+[['ic','İçi',234,'i'],['dis','Dışı',274,'d']].map(([a,t,y,h])=>yazi(66,y+5,t,{s:16})+ex[a].map((k,j)=>{const w=212/ex[a].length;return tus(h+j,128+j*w+w/2,y,w-10,34,KM[k][0],{s:13.5,on:s[h]===k,kapali:!!s.mesgul&&s[h]!==k})}).join('')).join('');
  return o},
 hareket(svg,s,dt,A,ex){s.t+=dt;const B=s.c===3?YOLK:YOLT,ak=s.c===1||s.c===3;s.o=(s.o+dt*(s.c===1?62:s.c===3?170:0))%20;
  const N=q(svg,'nk');if(N){let h='';if(s.i&&KM[s.i][2]||s.c)for(let w=s.o;w<B.L;w+=20){const p=ustte(B,w);if(s.c===2&&p[0]>82&&p[0]<290)continue;h+=`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="3.600" fill="${ak?s.c===3?'#FF7A4D':'#FFF0A8':'#E8B9A4'}" ${ak?`stroke="${I}" stroke-width="1.200"`:''}/>`}N.innerHTML=h}
  const h=s.c===1?1:0,e=s.b;s.b+=(h-s.b)*Math.min(1,dt*7);if(Math.abs(h-s.b)<.02)s.b=h;if(h&&!s.ses){s.ses=1;A.ses('on')}if(s.c===3&&!s.ks){s.ks=1;A.ses('thud')}if(s.bc!==s.b){s.bc=s.b;const l=q(svg,'lm');if(l)l.innerHTML=ampul(s.b)}
  const si=q(svg,'sic');if(si)si.setAttribute('opacity',s.c===3?cl(s.t*.5,0,.6).toFixed(2):0);const dg=q(svg,'dg');if(dg)dg.innerHTML=s.c===3?`<circle cx="180" cy="98" r="${f1(17+3*Math.sin(s.t*16))}" fill="none" stroke="${GK.red}" stroke-width="5"/>`:s.c===2&&s.t>.4?carpi(146,64,12):'';
  if(ex.t!=='oyna'||s.c<2||s.t<2)return;if(!s.hk){s.hk=1;A.yanlis(s.c===2?`${KM[s.i][0]} akımı geçirmedi. İçi metal olmalı.`:`Dışı ${KM[s.d][0].toLocaleLowerCase('tr')} olunca akım kestirmeden döndü.`)}
  if(s.t>2.8){if(s.c===2)s.i=null;else s.d=null;s.c=0;s.hk=s.ks=0;s.mesgul=0;s.t=0;A.yenile()}}};
RES.kablokes=()=>`<path d="M-46 0H20" stroke="${I}" stroke-width="36"/><path d="M-44 0H18" stroke="#3E8E6E" stroke-width="29"/><path d="M-40 -8H12" stroke="#fff" stroke-width="4" opacity=".4" stroke-linecap="round"/><path d="M18 -7H44M18 0H46M18 7H44" stroke="${I}" stroke-width="9" stroke-linecap="round"/><path d="M18 -7H44M18 0H46M18 7H44" stroke="#C9772B" stroke-width="5" stroke-linecap="round"/>`;

/* ================= DERSLER ================= */
const YN=[['lamba:on','Yanar'],['lamba','Yanmaz']],EH=[['evet','Evet'],['hayir','Hayır']],GU={guvenlik:true};
const ak=(q,o)=>Object.assign({t:'oyna',q,sahne:'akim'},o);
const as=(q,o,opts,a,oynat,neden,tip,x)=>Object.assign({t:'sor',q,sahne:'akim',opts,sabit:1,a,oynat,neden,tip,sure:2100},o,x);
const al=(q,o,opts,a,oynat,neden,tip)=>Object.assign({t:'sor',q,sahne:'akilli',opts,sabit:1,a,oynat,neden,tip,sure:3000},o);
const kop=(m,q,a,neden,tip)=>as(q,{dal:[['lamba']],sag:'bos:'+m,pilyok:1},YN,a,['pil'],neden,tip);

dersYaz('ek01',{v:2,title:'Elektronik Nedir?',is:'Aletler nasıl karar verir?',ogren:[['rontgen','Çip: karar verir'],['isiksensor','Sensör: algılar'],['lamba:on','Çıkış: iş yapar']],ex:[
 {t:'oyna',q:'Röntgeni gezdir. Hangi eşyaların içinde çip var?',sahne:'rontgen',liste:[['telefon',1],['kitap',0],['kutu',0],['kumanda',1]],tip:'Çip yeşil parlar.',neden:'Telefonda ve kumandada çip var.'},
 {t:'sor',q:'Hesap makinesinin içinde çip var mı?',sahne:'rontgen',liste:[['hesap',1]],opts:EH,sabit:1,a:0,oynat:['o0'],sure:1700,neden:'Toplama işlemini o çip yapar.',tip:'Tuşa basınca hesabı kim yapıyor?'},
 {t:'kelime',ad:'Çip',p:'Küçük bir beyin gibidir. Elektrikle çalışır, karar verir.',sahne:'rontgen',liste:[['telefon',1]],oynat:['o0'],sure:2300},
 {t:'oyna',q:'Anka\'ya dokun, kanat çırpsın. Alet ne yapacak?',sahne:'akilli',giris:'ses',cikis:'lamba',tip:'Soldaki Anka\'ya dokun.',neden:'Mikrofon duydu, çip karar verdi, lamba yandı.'},
 al('Kurala bak. Hava kararınca lamba ne yapar?',{giris:'isik',cikis:'lamba'},YN,0,['olay'],'Sensör karanlığı fark etti, çip lambayı yaktı.','Çipin üstündeki kuralı oku.'),
 al('Sabah oldu. Şimdi lamba ne yapar?',{giris:'isik',cikis:'lamba',o0:1},[['lamba:on','Yanık kalır'],['lamba','Söner']],1,['olay'],'Artık karanlık yok. Çip lambayı söndürdü.','Kural hangi durumda yak diyor?'),
 {t:'kelime',ad:'Elektronik',p:'Elektrikle algılayan, karar veren, iş yapan aletlere elektronik denir.',sahne:'akilli',giris:'yakin',cikis:'zil',oynat:['olay'],sure:3300},
 al('Gündüz sensörü elinle kapattın. Lamba ne yapar?',{giris:'isik',cikis:'lamba'},YN,0,['el'],'Sensör elinin altında karanlık gördü. Çip gece sandı.','Sensör elinin altında ne görür?'),
 {t:'evet',q:'Bu alet elektronik mi?',kart:[['telefon','Telefon',true],['mum','Mum',false],['hesap','Hesap makinesi',true],['kitap','Kitap',false],['dsaat','Dijital saat',true]],tip:'İçinde karar veren bir çip var mı?',neden:'Mumda ve kitapta çip yok.'},
 {t:'oyna',q:'Kedi yaklaşınca zil çalsın. Sensörü seç.',sahne:'akilli',giris:'yakin',cikis:'zil',bos:['giris'],sec:['ses','yakin','isik'],tip:'Kedi sessizce geliyor.',neden:'Mesafe sensörü yaklaşanı fark eder.'},
 al('Çipi çıkardık. Kedi yaklaşınca zil çalar mı?',{giris:'yakin',cikis:'zil',cipyok:1},EH,1,['olay'],'Sensör kediyi gördü ama karar verecek çip yok.','Sensörün haberini kim alacak?'),
 {t:'oyna',boss:true,q:'Kuralı oku, aleti kendin kur.',sahne:'akilli',giris:'isik',cikis:'lamba',bos:['giris','cip','cikis'],sec:['ses','isik','cip','lamba','fan'],tip:'Önce olayı fark edecek sensörü seç.',neden:'Algıladı, karar verdi, yaptı!',
  sv:[{giris:'ses',cikis:'fan',bos:['giris','cikis'],sec:['ses','isik','lamba','fan']},{giris:'isik',cikis:'lamba',bos:['giris','cip','cikis'],sec:['ses','isik','cip','lamba','fan']},{giris:'dokun',cikis:'zil',bos:['giris','cip','cikis','pil'],sec:['yakin','dokun','cip','pil','zil','lamba']}]}]});

dersYaz('ek02',{v:2,title:'Elektrik Akar',is:'Pildeki elektrik nereye gider?',ogren:[['devre:lamba','Akım dolaşır'],['pil','Artıdan eksiye'],['devreKopuk:lamba','Yol koparsa durur']],ex:[
 {t:'oyna',q:'Balonu saça sürt. Saça ne oluyor?',sahne:'balon',tip:'Balonu saçın üstünde ileri geri gezdir.',neden:'Saçtan balona minik elektronlar geçti. Balon saçı çekiyor.'},
 {t:'kelime',ad:'Elektron',p:'Elektriği taşıyan minicik parçacık. Telin içinde de çok var.',sahne:'balon',oynat:['balon','balon','balon','balon','balon','balon'],ara:330,sure:2200},
 ak('Şimdi telde akıtalım. Pili tak, boşluğu kapat.',{dal:[['lamba']],sag:'bos',pilyok:1,tip:'Pil ve tam bir yol lazım.',neden:'Yol tamamlandı, hepsi birden yürüdü.'}),
 {t:'kelime',ad:'Akım',p:'Elektriğin telde akmasıdır. Işıklı noktalar yönünü gösterir.',sahne:'akim',dal:[['lamba']],pilyok:1,oynat:['pil'],sure:3600},
 as('Akım pilin hangi ucundan çıkar?',{dal:[['lamba']],pilyok:1},['Artı (+)','Eksi (−)'],0,['pil'],'Akımı artıdan çıkıp eksiye dönüyor diye gösteririz.','Noktaların çıktığı uca bak.',{sure:2800}),
 as('Pili ters çevirdik. Akımın yönü ne olur?',{dal:[['lamba']]},['Değişir','Aynı kalır'],0,['cevir'],'Artı uç öbür yana geçti. Ampul yine yandı.','Artı uç şimdi hangi yanda?',{sure:3000}),
 {t:'oyna',q:'Telleri çevir. Akım pile geri dönsün.',sahne:'telbul',boy:3,tohum:4,tip:'Pilin iki ucundan da yolu izle.',neden:'Yol halka oldu, akım dolaştı.',sv:[{boy:3,tohum:1},{boy:3,tohum:4},{boy:4,tohum:6}]},
 as('Tel, lambadan sonra kopuk. Lamba yanar mı?',{dal:[['lamba']],sol:'kopuk',pilyok:1},YN,1,['pil'],'Akım pile dönemezse hiç akmaz.','Akım pile geri dönebilir mi?'),
 as('Lambadan geçen akım azalır mı? Ölçerlere bak.',{dal:[['olcer','lamba','olcer']],sag:'dugme'},['Azalır','Aynı kalır'],1,['e3'],'İki ölçer aynı. Akım bitmez, pilin enerjisi azalır.','Giren kadar akım çıkmak zorunda mı?',{sure:2800}),
 as('Bir pil daha ekledik. Lamba ne yapar?',{dal:[['lamba']]},['Daha parlak','Daha sönük'],0,['ekle'],'İki pil daha güçlü iter, akım artar.','Noktalar hızlanır mı, yavaşlar mı?'),
 {t:'kelime',ad:'Volt (V)',p:'Pilin itme gücünü ölçer. Bir kalem pil 1,5 volttur.',sahne:'akim',dal:[['lamba']],oynat:['ekle','cikar'],ara:1800,sure:1600},
 {t:'sec',...GU,q:'Kırık bir priz gördün. Ne yaparsın?',kart:[['bant','Bantlarım'],['yetiskin','Uzaklaşır, büyüğe söylerim'],['parmak','Yoklarım']],a:1,tip:'Priz kalem pilden çok daha güçlüdür.',neden:'Prizde 230 volt var. Ona hiç dokunulmaz.'},
 ak('Lamba tam parlasın. Kaç pil lazım?',{boss:true,dal:[['lamba']],sag:'dugme',pilmod:1,dayan:4.5,tip:'Her pil 1,5 volt ekler.',neden:'Pillerin voltu lambaya tam uydu.',sv:[{dayan:3},{dayan:4.5},{dayan:6}]})]});

dersYaz('ek03',{v:2,title:'İletkenler ve Yalıtkanlar',is:'Elektrik nelerden geçer?',ogren:[['kasik','İletken: geçirir'],['kasikp','Yalıtkan: geçirmez'],['kablokes','Kablo: ikisi birden']],ex:[
 ak('İki kaşık var. Hangisi lambayı yakar? Dene.',{dal:[['lamba','bos']],tepsi:['kasikp','kasik'],tip:'Biri plastik, biri metal.',neden:'Biçimleri aynı. Metal olan akımı geçirdi.'}),
 kop('para','Boşluğa metal para koyduk. Lamba yanar mı?',0,'Para da metal, akımı geçirdi.','Para neyden yapılmış?'),
 {t:'kelime',ad:'İletken',p:'Elektriği kolay geçiren madde. Bütün metaller iletkendir.',sahne:'akim',dal:[['lamba']],sag:'bos:civi',pilyok:1,oynat:['pil'],sure:3000},
 kop('cam','Boşluğa cam koyduk. Lamba yanar mı?',1,'Cam akımı geçirmedi. Lamba sönük kaldı.','Cam bir metal mi?'),
 {t:'kelime',ad:'Yalıtkan',p:'Elektriği geçirmeyen madde. Plastik, cam, kauçuk ve kuru tahta gibi.',sahne:'akim',dal:[['lamba']],sag:'bos:kasikp',pilyok:1,oynat:['pil'],sure:3000},
 {t:'oyna',q:'Önce tahmin et, devre göstersin.',sahne:'gecirgen',seyler:['civi','silgi','kablo','tahta'],tip:'Biçimine değil, maddesine bak.',neden:'Metaller geçirdi, silgi ve tahta geçirmedi.',sv:[{seyler:['civi','silgi','para']},{seyler:['civi','silgi','kablo','tahta']},{seyler:['tahta','kasik','cam','kablo']}]},
 kop('grafit','Kalemin ucu grafit. Metal değil. Lamba yanar mı?',0,'Grafit metal değil ama iletir. Lamba biraz sönük yandı.','Metal olmayan bir iletken de olabilir.'),
 {t:'oyna',q:'Kablo yap. İçini ve dışını seç, lamba yansın.',sahne:'kabloyap',ic:['plastik','bakir'],dis:['demir','plastik'],tip:'Akım içeriden geçsin, dışarı kaçmasın.',neden:'İçi iletken, dışı yalıtkan. Akım yolunda kaldı.'},
 {t:'sor',q:'Kablonun dışını da metal yaptık. Lamba yanar mı?',sahne:'kabloyap',ic:['bakir'],dis:['demir'],kur:['i0','d0'],oynat:['git'],sure:2300,opts:YN,sabit:1,a:1,neden:'Akım kestirmeden döndü. Buna kısa devre denir, pil ısınır.',tip:'Teller ortada birbirine değiyor.'},
 {t:'evet',q:'Bu madde iletken mi?',kart:[['kablo','Bakır tel',true],['kasikp','Plastik kaşık',false],['folyo','Folyo',true],['silgi','Silgi',false],['civi','Demir çivi',true]],tip:'Metal mi, değil mi?',neden:'Metaller iletkendir.'},
 {t:'sor',...GU,q:'Islak elle prize ve fişe neden dokunulmaz?',res:'yasak:islak',opts:['Su prizi kirletir','Islak el elektriği geçirir'],sabit:1,a:1,neden:'Musluk suyu ve vücudun elektriği geçirir. Bu çok tehlikeli.',tip:'Su ve vücudun iletken mi, yalıtkan mı?'},
 ak('İki lamba da yansın. Boşluklara doğru maddeyi koy.',{boss:true,dal:[['lamba','bos'],['lamba','bos']],tepsi:['tahta','kablo','cam','folyo'],tip:'Tepsideki iki iletkeni bul.',neden:'İki yola da iletken koydun.',sv:[{dal:[['lamba','bos']],tepsi:['tahta','kablo','cam']},{dal:[['lamba','bos'],['lamba','bos']],tepsi:['tahta','kablo','cam','folyo']},{dal:[['lamba','bos'],['lamba','bos']],sag:'bos',tepsi:['civi','silgi','folyo','kasikp','para']}]})]});

dersYaz('ekg1',{v:2,title:'Görev: Elektronik avı',gorev:{h:'Elektronik avı',p:'Oda karanlık, gece lambası bozuk. Gizli çipleri bul, aletleri onar.',son:'Oda aydınlandı. Aletlerin sırrını artık biliyorsun.'},ogren:[['rontgen','Çip'],['devre:lamba','Akım'],['kasik','İletken']],ex:[
 {t:'oyna',q:'Röntgeni gezdir, gizli çiplerin hepsini bul.',sahne:'rontgen',liste:[['dsaat',1],['canta',0],['kamera',1],['saksi',0],['robot',1],['mum',0]],tip:'Tuşu ya da ekranı olan eşyalara bak.',neden:'Saat, kamera ve robotun içinde çip var.'},
 al('Lambaya yanlış sensör takılmış. Karanlıkta yanar mı?',{giris:'isik',cikis:'lamba',takili:'ses'},YN,1,['olay'],'Mikrofon karanlığı fark etmez.','Takılı olan bir mikrofon.'),
 {t:'oyna',q:'Doğru sensörü tak, karanlıkta lamba yansın.',sahne:'akilli',giris:'isik',cikis:'lamba',bos:['giris'],sec:['yakin','isik','dokun'],tip:'Karanlığı hangisi fark eder?',neden:'Işık sensörü karanlığı fark etti.'},
 {t:'sec',...GU,q:'Kumandanın pili bitti. Ne yaparsın?',kart:[['ates','Pili ısıtırım'],['makas','Pili keserim'],['yetiskin','Büyükle yenisini takarım']],a:2,tip:'Pil ısıtılmaz, kesilmez.',neden:'Isınan ya da kesilen pil yanabilir.'},
 {t:'oyna',q:'Lambanın telleri karışmış. Çevir, akım dolaşsın.',sahne:'telbul',boy:3,tohum:5,tip:'Yol pilden çıkıp pile dönmeli.',neden:'Yol halka oldu, lamba yandı.',sv:[{boy:3,tohum:2},{boy:3,tohum:5},{boy:4,tohum:3}]},
 {t:'sor',q:'Kapı zilini hangi düğme çalar?',sahne:'akim',dal:[['fan','dugme'],['zil','dugme']],yer:[[226,74,'Üstteki düğme',32],[226,140,'Alttaki düğme',32]],a:1,oynat:['e3'],sure:1900,neden:'Alttaki düğme zilin yolunda.',tip:'Zilin yolunu parmağınla izle.'},
 as('Pervanenin pilini ters çevirdik. Pervane ne yapar?',{dal:[['fan']]},['Durur','Ters döner'],1,['cevir'],'Akımın yönü değişti, motor ters döndü.','Akım yine akar mı? Hangi yöne?',{sure:3000}),
 ak('Tel iki yerden kopmuş. İletkenlerle onar.',{dal:[['bos','lamba','bos']],tepsi:['silgi','civi','kasikp','para'],tip:'Metal olanları seç.',neden:'Çivi ve para yolu tamamladı.'}),
 {t:'oyna',boss:true,q:'Gece lambasını baştan kur. Pili de unutma.',sahne:'akilli',giris:'isik',cikis:'lamba',bos:['giris','cip','cikis','pil'],sec:['pil','ses','isik','cip','lamba'],tip:'Sensör algılar, çip karar verir, lamba yanar.',neden:'Pil güç verdi, sensör algıladı, çip lambayı yaktı.'}]});

kupaYaz('ek1',[
 {t:'sec',q:'Hangisinin içinde çip var?',kart:[['mum','Mum'],['hesap','Hesap makinesi'],['kitap','Kitap']],a:1,tip:'Hangisi hesap yapıp karar verir?',neden:'Hesap makinesindeki çip işlemi yapar.'},
 al('Kurala bak. Kedi yaklaşınca pervane ne yapar?',{giris:'yakin',cikis:'fan'},['Döner','Durur'],0,['olay'],'Sensör kediyi gördü, çip pervaneyi döndürdü.','Çipin üstündeki kuralı oku.'),
 as('Tel pilin yanında kopuk. Lamba yanar mı?',{dal:[['lamba']],sag:'kopuk',pilyok:1},YN,1,['pil'],'Akım dolaşamazsa lamba yanmaz.','Yol tam bir halka mı?'),
 {t:'sec',...GU,q:'Duvarda hasarlı bir kablo gördün. Ne yaparsın?',kart:[['bant','Kendim bantlarım'],['yetiskin','Uzaklaşır, büyüğe söylerim'],['parmak','Yoklarım']],a:1,tip:'Kabloya dokunmadan yardım iste.',neden:'Büyüğün elektriği kestirir, uzman çağırır.'},
 kop('folyo','Boşluğa folyo koyduk. Lamba yanar mı?',0,'Folyo bir metal, akımı geçirir.','Folyo neyden yapılır?'),
 {t:'mc',q:'Kablonun dışı neden plastik?',opts:['Akım dışarı kaçmasın diye','Akım hızlansın diye','Kablo parlasın diye'],a:0,tip:'Plastik iletken mi, yalıtkan mı?',neden:'Plastik yalıtkandır, akımı içeride tutar.'}]);

{const u=U.find(u=>u.id==='ek1');u.guide=[{h:'Elektronik nedir?',p:'Elektronik aletler algılar, karar verir ve iş yapar. Kararı içlerindeki çip verir.'},{h:'Elektrik ve akım',p:'Pil elektriği iter. Yol tam bir halka olunca akım pilden çıkar, lambadan geçer, pile döner.'},{h:'İletken ve yalıtkan',p:'Metaller akımı geçirir. Plastik, cam ve kauçuk geçirmez. <b>Deney için yalnız kalem pil kullan, prize asla dokunma.</b>'}];
 u.gloss=[['Elektronik','Elektrikle algılayan, karar veren ve iş yapan aletlerin bilimi.','Telefon, bilgisayar, robot'],['Çip','Aletin küçük beyni. Bilgiyi işler, karar verir.'],['Sensör','Işığı, sesi ya da dokunmayı fark eden parça.'],['Elektron','Atomun içindeki eksi (−) yüklü minik parçacık.'],['Akım','Elektriğin telde akması. Yönü artıdan eksiye çizilir. Birimi amper (A).'],['Gerilim','Akımı iten elektriksel fark. Birimi volt (V).','Kalem pil 1,5 V'],['İletken','Elektriği kolay geçiren madde.','Bakır, demir, alüminyum, grafit'],['Yalıtkan','Elektriği geçirmeyen madde.','Plastik, kauçuk, cam, kuru tahta']]}
})();
