/* #BilimKıvılcımı · 2.5D çizim yardımcıları (OC). İleri ünitelerin sahneleri (oyun-*.js) kullanır.
   Işık hep sol üstten gelir: üst yüz açık, sağ yan yüz koyu. Birim: 360 genişlikte sahne. */
'use strict';
const OC=(function(){
const I=GK.ink,S3='stroke="#2F2E24" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"',S2='stroke="#2F2E24" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),f1=v=>(+v).toFixed(1);
/* Rengi aç (k>0) ya da koyulaştır (k<0) */
const ton=(h,k)=>'#'+[1,3,5].map(i=>{const v=parseInt(h.slice(i,i+2),16);return Math.round(k>0?v+(255-v)*k:v*(1+k)).toString(16).padStart(2,'0')}).join('');
const q=(s,a)=>s.querySelector(`[data-a="${a}"]`),T=(n,t)=>{if(n)n.setAttribute('transform',t)};
const tr=n=>Number(n).toLocaleString('tr-TR',{maximumFractionDigits:2});
const yazi=(x,y,s,o)=>gt(x,y,s,Object.assign({s:14},o));
const Anka=(x,y,sz,m)=>typeof anka!=='function'?'':anka(m||'happy',sz).replace('<svg ',`<svg x="${x-sz/2}" y="${y-sz*.956}" `);
/* Blok: (x,y) ön yüzün sol altı */
const blok=(x,y,w,h,d,c,ek)=>`<path d="M${x} ${y-h}l${d} ${-d*.6}h${w}l${-d} ${d*.6}Z" fill="${ton(c,.32)}" ${S2}/><path d="M${x+w} ${y-h}l${d} ${-d*.6}v${h}l${-d} ${d*.6}Z" fill="${ton(c,-.28)}" ${S2}/><rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="${c}" ${S2}/>${ek||''}`;
const golge=(x,y,rx,o)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${f1(rx*.2)}" fill="#1d1a10" opacity="${o||.2}"/>`;
/* Silindir (yatay eksen bize bakar): teker, kasnak, makara */
const cark=(x,y,r,c,o)=>{o=o||{};const d=o.d||7;return `<circle cx="${x+d}" cy="${y-d*.5}" r="${r}" fill="${ton(c,-.35)}" ${S2}/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${S2}/>${o.ic||''}<circle cx="${x}" cy="${y}" r="${o.g||Math.max(3,r*.2)}" fill="${GK.cream}" ${S2}/>`};
/* Dişli: merkezde (0,0), arkasında kalınlık var */
const disli=(r,n,c,isa)=>`${gGear(0,0,r,n,c)}${isa?`<circle cx="0" cy="${-r*.58}" r="${Math.max(3.5,r*.13)}" fill="${GK.cream}" ${S2}/>`:''}`;
/* Dünya: gökyüzü, uzak tepeler, ön kenarı görünen zemin levhası. g: zeminin üst çizgisi */
const dunya=(H,g,t)=>{const D={bahce:['#D6E9EA','#B7CB95','#9DB875','#7C9A55'],atolye:['#F1E2BF','#E4CFA0','#C99E6C','#A87C4C'],saha:['#DCE6EC','#C3D2DB','#8FA3B0','#6E8290'],gece:['#2C3452','#39436A','#4A4A66','#33334B'],lab:['#E6EFE9','#CFE0D6','#B8C9A9','#93A783']}[t||'bahce'];
 const arka=t==='atolye'?`<g opacity=".7"><rect x="24" y="${g-118}" width="92" height="8" rx="3" fill="#B98A4E"/><path d="M36 ${g-110}v24M58 ${g-110}v16M80 ${g-110}v28M100 ${g-110}v18" stroke="#8E6B3F" stroke-width="6" stroke-linecap="round"/><rect x="268" y="${g-126}" width="66" height="52" rx="6" fill="#D6E9EA" stroke="#B98A4E" stroke-width="5"/><path d="M301 ${g-126}v52M268 ${g-100}h66" stroke="#B98A4E" stroke-width="3"/></g>`
  :t==='saha'?`<path d="M0 ${g-34}H360V${g}H0Z" fill="${D[1]}"/><path d="M0 ${g-34}H360" stroke="#A9BAC5" stroke-width="4"/><path d="M40 ${g-34}V${g}M140 ${g-34}V${g}M240 ${g-34}V${g}M340 ${g-34}V${g}" stroke="#A9BAC5" stroke-width="3"/>`
  :t==='lab'?`<path d="M0 ${g-20}H360" stroke="${D[1]}" stroke-width="6"/><circle cx="48" cy="34" r="54" fill="#fff" opacity=".3"/>`
  :t==='gece'?[[40,30],[96,18],[250,24],[318,44],[180,40]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.500" fill="#fff"/>`).join('')
  :`<circle cx="318" cy="40" r="22" fill="#FBE3A0"/><path d="M-10 ${g-18}Q70 ${g-66} 160 ${g-22}T370 ${g-34}V${g}H-10Z" fill="${D[1]}"/>`;
 return `<rect width="360" height="${H}" fill="${D[0]}"/>${arka}<rect y="${g}" width="360" height="${H-g}" fill="${D[2]}"/><path d="M0 ${g}H360" stroke="${I}" stroke-width="3"/><path d="M0 ${g+4}H360" stroke="#fff" stroke-width="3" opacity=".28"/>`};
const tepsi=(y,h,ek)=>`<rect x="10" y="${y+5}" width="340" height="${h}" rx="18" fill="${I}" opacity=".5"/><rect x="10" y="${y}" width="340" height="${h}" rx="18" fill="#FBF6EA" ${S3}/>${ek||''}`;
/* Kabartma düğme. o: {c renk, on seçili, ad ekran okuyucu, d sürüklenir, kapali, nab dikkat çek, ic çizim, s yazı boyu} */
const tus=(k,x,y,w,h,t,o)=>{o=o||{};const c=o.kapali?'#CFC7B4':o.on?GK.ember:o.c||'#F3E6C6',tc=o.tc||(o.kapali?'#7A715C':o.on||o.c?'#fff':I),b=o.on?2:5,yy=y+(o.on?3:0);
 return `<g data-k="${k}" aria-label="${esc(o.ad||t||k)}" ${o.on!=null?`aria-pressed="${!!o.on}"`:''} ${o.d?'data-d':''}><g class="${o.nab?'ia-nab':''}"><rect x="${x-w/2}" y="${yy-h/2+b}" width="${w}" height="${h}" rx="${Math.min(14,h*.3)}" fill="${ton(c,-.42)}" ${S2}/><rect x="${x-w/2}" y="${yy-h/2}" width="${w}" height="${h}" rx="${Math.min(14,h*.3)}" fill="${c}" ${S2}/>${o.ic?`<g transform="translate(${x} ${yy+(t?-8:0)})">${o.ic}</g>`:''}${t?yazi(x,yy+(o.ic?h/2-7:(o.s||15)*.35),esc(t),{s:o.s||15,c:tc}):''}</g></g>`};
const git=(x,y,t,o)=>tus('git',x,y,(o&&o.w)||104,(o&&o.h)||44,t||'Çalıştır',Object.assign({c:GK.green,s:16},o));
const ekran=(x,y,w,h,t,o)=>`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="8" fill="#23301F" ${S2}/>${yazi(x,y+((o&&o.s)||15)*.36,esc(t),Object.assign({s:15,c:'#CDE8A8'},o))}`;
const etiket=(x,y,t,o)=>{o=o||{};const s=o.s||13,w=Math.max(28,[...String(t)].length*s*.62+14);return `<rect x="${f1(x-w/2)}" y="${f1(y-s*.5-6)}" width="${f1(w)}" height="${s+12}" rx="${s*.5+6}" fill="${o.f||'#FFF8EC'}" ${S2}/>${yazi(x,y+s*.36,esc(t),{s,c:o.c||I})}`};
const yonOk=(x,y,yon,r,c)=>`<g transform="translate(${x} ${y}) scale(${yon>0?1:-1} 1)"><path d="M${f1(-r*.94)} ${f1(r*.34)}A${r} ${r} 0 1 1 ${f1(r*.98)} ${f1(r*.1)}" fill="none" stroke="${I}" stroke-width="8" stroke-linecap="round"/><path d="M${f1(r-10)} ${f1(r*.1)}h20l-10 14Z" fill="${c||GK.terra}" ${S2}/><path d="M${f1(-r*.94)} ${f1(r*.34)}A${r} ${r} 0 1 1 ${f1(r*.98)} ${f1(r*.1)}" fill="none" stroke="${c||GK.terra}" stroke-width="4.500" stroke-linecap="round"/></g>`;
const tel=(d,on)=>`<path d="${d}" fill="none" stroke="${I}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#D65A3A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${on?`<path class="gflow" d="${d}" fill="none" stroke="#FFE58A" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round"/>`:''}`;
/* Tohumlu rastgele: aynı alıştırma her açılışta aynı çözüme sahip olsun */
const zar=s=>()=>{s=(Math.imul(s||1,1103515245)+12345)>>>0;return ((s>>>8)&0xffff)/0x10000};
return{I,S2,S3,cl,f1,ton,q,T,tr,yazi,Anka,blok,golge,cark,disli,dunya,tepsi,tus,git,ekran,etiket,yonOk,tel,zar}})();
