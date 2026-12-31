/* #BilimKıvılcımı · Yazılım 8. ünite (u8, listeler): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   tren   gerçek Python çalışır (KODS), liste vagonlara dizilir: append yeni vagon takar, yuk[1] o vagonu parlatır, for vagonları gezer.
          ad: listenin adı · prg, sec, dogru, dolu, gir: u4.js'teki gibi */
'use strict';
(function(){
const dersYaz=(id,d)=>{izlet(d.ex);window.dersYaz(id,d)},kupaYaz=(u,L)=>window.kupaYaz(u,izlet(L));
const {I,S2,S3,cl,f1,ton,yazi,dunya,etiket,cark,blok}=OC,{yap,mono}=KODS,{kay,yum}=YUR;
const oku=t=>{const m=String(t||'').match(/^\[(.*)\]$/);return m?(m[1].match(/'[^']*'|"[^"]*"|-?[\d.]+/g)||[]).map(x=>x.replace(/^['"]|['"]$/g,'')):null};
RES.tren=()=>`<path d="M-46 24V-6H-26V-26H-4V24Z" fill="${GK.terra}" ${S3}/><rect x="-21" y="-19" width="12" height="12" rx="3" fill="#CFE6EE" ${S2}/><path d="M-42 -6V-22H-33V-6" fill="${GK.steelD}" ${S2}/><rect x="2" y="-8" width="42" height="32" rx="4" fill="${GK.gold}" ${S3}/>${[-37,-14,12,34].map(x=>`<circle cx="${x}" cy="27" r="8" fill="#3A392F" ${S2}/>`).join('')}${yazi(23,14,'0',{s:20})}`;
RES.vagon=v=>{const [n,r]=String(v||'0').split(',');return `<rect x="-38" y="-16" width="76" height="40" rx="5" fill="${GK.gold}" ${S3}/><circle cx="-20" cy="29" r="9" fill="#3A392F" ${S2}/><circle cx="20" cy="29" r="9" fill="#3A392F" ${S2}/>${r?`<g transform="translate(0 -14) scale(.5)">${iaRes(r)}</g>`:''}<rect x="-15" y="2" width="30" height="22" rx="7" fill="#23221B"/>${yazi(0,19,n,{s:17,c:'#CDE8A8'})}`};
/* o anda bakılan vagon */
const bak=(ex,f,F,j,L)=>{if(!f||!L)return-1;const a=ex.ad,m=f.metin||'',r=m.match(new RegExp('\\b'+a+'\\[(\\w+)\\]'));if(r){const i=/^\d+$/.test(r[1])?+r[1]:+f.v0[r[1]];return i}
 const g=F.findIndex(x=>new RegExp('^\\s*for \\w+ in '+a+'\\b').test(x.metin||''));if(g>=0&&j>=g){const ln=F[g].ln,ic=/^\s/.test(m)||f.ln===ln;if(ic)return F.slice(0,j+1).filter(x=>x.ln===ln).length-1}
 return-1};
yap('tren',{py:1,azA:94,bek:1.7,kutla:1.4,ses:f=>f.o1!==f.o0?'pick':/append/.test(f.metin)?'thud':'tick',hiz:(f,j,ex)=>(f.hata?.8:/append|\] =/.test(f.metin||'')?1.2:f.o1!==f.o0?1:f.dongu?.7:.6)*(j>9?.65:1),
 neden(ex,R,H){if(R.hata)return R.hata;const a=R.out,b=H.out;for(let i=0;i<Math.max(a.length,b.length);i++){if(a[i]===b[i])continue;if(a[i]==null)return`“${b[i]}” yazısı eksik kaldı.`;if(b[i]==null)return`Ekranda ${b.length} satır olmalıydı, ${a.length} satır çıktı.`;return`“${b[i]}” yazmalıydı, “${a[i]}” yazdı.`}
  const x=R.v[ex.ad],y=H.v[ex.ad];return x===y?null:`Trende ${(oku(y)||[]).join(', ')} olmalıydı.`},
 arka:(ex,g)=>dunya(g.H,g.y1-8,'bahce'),
 ciz(ex,g,s){const f=s.fr,u=s.u,A=g.A,V=f?f.v0:s.v,ILK=/\{/.test(ex.prg[0])?null:oku(ex.prg[0].replace(/^[^=]*=\s*/,'').replace(/(\d+)|"([^"]*)"/g,(m,a,b)=>a||`'${b}'`)),L0=oku(V[ex.ad])||ILK,L1=f?oku(f.v1[ex.ad]):L0,hd=!f&&s.hd&&!s.kaldi&&!s.ok&&!s.bitik?s.hd:null;let L=L0||[],gel=-1,deg=-1;
  if(f&&L1){if(L1.length>L0.length){L=L1;gel=L0.length}else{const i=L1.findIndex((x,i)=>x!==L0[i]);if(i>=0){deg=i;L=u>.5?L1:L0}}}
  const say=Math.max(L.length,hd?(oku(hd.v[ex.ad])||[]).length:0,3),sh=Math.min(42,A*.3),y=g.y1-12,ty=y-sh-8,z=cl((ty-g.Y0-8)/84,.5,1),w=Math.min(74,(352-64*z)/say),X=i=>8+58*z+w*(i+.5),k=bak(ex,f,s.F,s.j,L),yer=f&&f.hata?-1:k;
  let o=`<path d="M0 ${f1(ty+3)}H360" stroke="${I}" stroke-width="7"/><path d="M0 ${f1(ty+3)}H360" stroke="${GK.steel}" stroke-width="3"/><g transform="translate(${f1(8+27*z)} ${f1(ty-8)}) scale(${f1(z*10)/10})"><path d="M-26 0V-34H-6V-56H24V0Z" fill="${GK.terra}" ${S3}/><rect x="1" y="-48" width="15" height="15" rx="3" fill="#CFE6EE" ${S2}/><path d="M-22 -34V-50H-11V-34" fill="${GK.steelD}" ${S2}/><circle cx="-12" cy="0" r="9" fill="#3A392F" ${S2}/><circle cx="12" cy="0" r="9" fill="#3A392F" ${S2}/>${f?[0,1].map(i=>{const q=(s.t*.8+i/2)%1;return `<circle cx="${f1(-17-q*8)}" cy="${f1(-54-q*22)}" r="${f1(4+q*6)}" fill="#fff" opacity="${f1(.8*(1-q))}"/>`}).join(''):''}</g>`;
  L.forEach((a,i)=>{const yeni=i===gel,p=yeni?yum(kay(u,.1,.75)):1,x=X(i)+(1-p)*(360-X(i)+40),on=i===yer&&u>.1,zp=on?Math.abs(Math.sin(u*9))*5:deg===i?Math.sin(kay(u,.3,.7)*Math.PI)*16:0,vh=34*z,sayi=/^-?[\d.]+$/.test(a),res=!sayi&&!!RES[a];
   o+=`<g transform="translate(${f1(x)} ${f1(ty-8)})"><path d="M${f1(-w/2-3)} -6H${f1(-w/2+5)}" stroke="${I}" stroke-width="5"/><g transform="translate(0 ${f1(-zp)})">${res?`<g transform="translate(0 ${f1(-vh-17*z)}) scale(${(z*Math.min(.5,w/130)).toFixed(3)})">${iaRes(a)}</g>`:''}</g><rect x="${f1(-w/2+4)}" y="${f1(-vh)}" width="${f1(w-8)}" height="${f1(vh)}" rx="5" fill="${on?'#FFE58A':['#E9B44C','#8FBB6A','#7FAFD0','#E58A78','#B08CC4'][i%5]}" stroke="${on?GK.ember:I}" stroke-width="${on?4:3}"/>${res?'':yazi(0,f1(-vh/2+(sayi?7.5*z+.7:5)),a,{s:sayi?21*z+2:13})}<circle cx="${f1(-w*.24)}" cy="0" r="${f1(8*z)}" fill="#3A392F" ${S2}/><circle cx="${f1(w*.24)}" cy="0" r="${f1(8*z)}" fill="#3A392F" ${S2}/>${res||sayi?`<rect x="${sayi?f1(-11):-12}" y="${f1(sayi?-vh-22*z:-vh+5*z)}" width="${sayi?22:24}" height="${f1(20*z+2)}" rx="6" fill="#23221B"/>${yazi(0,f1(sayi?-vh-6*z:-vh+20*z),i,{s:14*z+2,c:'#CDE8A8'})}`:''}</g>`});
  const O=f?u>.35?f.o1:f.o0:s.out,hata=f&&f.hata&&u>.3?f.hata:!f&&s.hata?s.hata.m:null,T=(hd?hd.out:O),t=hata||T.slice(-4).join('  ·  ');
  o+=`<rect x="8" y="${f1(y-sh+4)}" width="344" height="${f1(sh)}" rx="9" fill="${hata?GK.red:'#1F2B1C'}" ${S3}/>`+(hata?yazi(180,f1(y-sh/2+9),esc(t),{s:[...t].length>42?12:13.5,c:'#fff'}):t?`<g opacity="${hd?.42:1}">${mono(20,y-sh/2+10,t,Math.min(sh*.46,300/([...t].length*.6)),hd?'#CDE8A8':'#D9F2B4')}</g>`+(hd?yazi(340,f1(y-sh/2+9),'istenen',{s:12,a:'end',c:'#93AD7E'}):''):mono(20,y-sh/2+9,'›',18,'#93AD7E'));
  return o}});

/* ================= DERSLER ================= */
const o1=(q,o)=>Object.assign({t:'oyna',q,sahne:'tren',ad:'yuk',mod:'yaz'},o);
const so=(q,o,opts,a,neden,ek)=>Object.assign({t:'sor',q,sahne:'tren',ad:'yuk'},o,{opts,a,neden,oynat:['git'],sure:OYN.tren.sure(o)},ek);
const ke=(ad,p,o)=>Object.assign({t:'kelime',ad,p,sahne:'tren'},{ad_:0},o,{oynat:['git'],sure:OYN.tren.sure(o)});
const Y3='yuk = ["elma", "nar", "muz"]',Y2='yuk = ["elma", "nar"]';
dersYaz('u8l1',{v:2,title:'Liste nedir?',is:'Bir adda bir tren dolusu bilgi!',ogren:[['tren','Liste: sıralı vagonlar'],['vagon:0,elma','İlk vagon 0 numara'],['py:yuk[1]','Numarasıyla çağır']],ex:[
 o1('Ekranda “nar” yazsın. Hangi vagon?',{prg:[Y3,'print(yuk[{0}])'],dogru:['1'],sec:['0','1','2'],tip:'Vagonların üstündeki numaraya bak.',neden:'Numaralar 0\'dan başlar: elma 0, nar 1.'}),
 {t:'kelime',ad:'Liste',p:'Birden fazla değeri sırayla tutar. Köşeli parantezle yazılır.',res:'tren'},
 so('yuk[0] hangi meyveyi gösterir?',{prg:[Y3,'print(yuk[0])']},[['elma','elma'],['nar','nar'],['muz','muz']],0,'Lokomotiften sonraki ilk vagon 0 numara.',{sabit:1,tip:'Python saymaya kaçtan başlar?'}),
 so('Üç vagonlu listede yuk[3] ne gösterir?',{prg:[Y3,'print(yuk[3])']},['muz yazar','Hata verir'],1,'Numaralar 0, 1, 2. 3 numara yok.',{tip:'Son vagonun numarası kaç?'}),
 o1('Önce “muz”, sonra “elma” yazsın.',{sus:1,prg:[Y3,'print(yuk[{0}])','print(yuk[{1}])'],dogru:['2','0'],sec:['0','1','2','3'],tip:'0\'dan say: elma, nar, muz.',neden:'2 numara muz, 0 numara elma.'}),
 o1('İlk ve son sayıyı topla, 13 yazdır.',{boss:true,sus:1,ad:'a',prg:['a = [4, 7, 9]','print(a[{0}] + a[{1}])'],dogru:['0','2'],sec:['1','0','2','3'],tip:'4 hangi numarada, 9 hangi numarada?',neden:'4 + 9 = 13. Listeyi okudun!'})]});

dersYaz('u8l2',{v:2,title:'Listeyi değiştir',is:'Trene vagon tak, yük değiştir!',ogren:[['py:append','append: sona ekle'],['py:len','len: kaç vagon?'],['vagon:1,karpuz','yuk[1] = yenisi']],ex:[
 o1('Trenin sonuna muz ekle.',{prg:[Y2,'yuk.append({0})'],dogru:['"muz"'],sec:['"nar"','"muz"','"elma"'],tip:'Tırnağın içinde yazan yük gelir.',neden:'Yeni vagon trenin sonuna takıldı.'}),
 {t:'kelime',ad:'append',p:'Listenin sonuna ekler. Okunuşu: epend.',sahne:'tren',prg:[Y2,'yuk.append("portakal")'],oynat:['git'],sure:3200},
 so('len(yuk) ekrana ne yazar?',{prg:[Y3,'print(len(yuk))']},['2','3','muz'],1,'len vagonları sayar. 0’dan başlayan üç vagon vardır.',{sabit:1,tip:'Vagonları 1\'den başlayarak say.'}),
 so('Bu satırdan sonra trende ne olur?',{prg:[Y2,'yuk[0] = "karpuz"']},['elma gider, karpuz gelir','Sona karpuz eklenir'],0,'yuk[0] ilk vagonu gösterir, yükü değişir.',{tip:'0 numaralı vagon hangisi?'}),
 o1('Hem muz gelsin hem de ekranda 3 yazsın.',{sus:1,prg:[Y2,'yuk.{0}("muz")','print({1}(yuk))'],dogru:['append','len'],sec:['print','len','append'],tip:'Biri ekler, biri sayar.',neden:'Eklendi, sayıldı: 3 vagon.'}),
 o1('Muz ekle, sonra nar yerine karpuz koy.',{boss:true,sus:1,prg:[Y2,'yuk.append({0})','yuk[{1}] = "karpuz"'],dogru:['"muz"','1'],sec:['0','"muz"','1','"nar"'],tip:'nar kaç numaralı vagonda?',neden:'elma, karpuz, muz. Tren tam istenen gibi!'})]});

dersYaz('u8l3',{v:2,title:'Listeyle döngü',is:'Bütün vagonları tek satırla gez!',ogren:[['py:for','for: sırayla gez'],['py:in','in: listede var mı?'],['kasa','Gezerken topla']],ex:[
 o1('Her yük ayrı satıra yazılsın.',{prg:[Y3,'for y in yuk:','    print({0})'],dogru:['y'],sec:['yuk','y','"y"'],tip:'y her turda sıradaki yük olur.',neden:'y sırayla elma, nar, muz oldu.'}),
 {t:'kelime',ad:'for ve liste',p:'for her turda listeden bir sonraki değeri alır.',sahne:'tren',ad_:0,prg:[Y2,'for y in yuk:','    print(y)'],oynat:['git'],sure:4600},
 so('Döngü dışındaki “Bitti” kaç kez yazılır?',{prg:[Y3,'for y in yuk:','    print(y)','print("Bitti")']},['1 kez “Bitti”','3 kez “Bitti”'],0,'“Bitti” döngünün dışında, bir kez çalıştı.',{tip:'Hangi satır içeriden başlıyor?'}),
 so('Trende muz yok. Ekranda ne yazar?',{prg:[Y2,'print("muz" in yuk)']},['True','False'],1,'in sorar: listede var mı? False, yok demek.',{sabit:1,tip:'True doğru, False yanlış demek.'}),
 o1('Puanları topla, 10 çıksın.',{sus:1,ad:'a',prg:['a = [3, 5, 2]','t = 0','for p in a:','    t = t + {0}','print({1})'],dogru:['p','t'],sec:['a','p','1','t'],tip:'Her turda sıradaki puanı ekle, sonunda toplamı yaz.',neden:'0, 3, 8, 10. Hepsini gezip topladı.'}),
 o1('Listedeki en büyük sayıyı bul: 9.',{boss:true,sus:1,ad:'a',prg:['a = [4, 9, 6]','en = 0','for s in a:','    if s {0} en:','        en = {1}','print(en)'],dogru:['>','s'],sec:['s','>','<','a'],tip:'Daha büyüğünü görünce onu sakla.',neden:'4\'ü sakladı, 9\'u görünce değiştirdi, 6\'da değiştirmedi.'})]});

dersYaz('u8l4',{v:2,title:'Görev: Robot envanteri',gorev:{h:'Robot envanteri',p:'Atölyenin parça treni karıştı, yarın yarış var. Listeyi düzelt, eksikleri bul.',son:'Bütün parçalar yerinde, takım yarışa hazır!'},ogren:[['vagon:0,motor','Okudun'],['py:append','Ekledin'],['kasa','Saydın']],ex:[
 o1('Çark pil istiyor. Pilin vagonunu yazdır.',{ad:'p',prg:['p = ["motor", "civata", "pil"]','print(p[{0}])'],dogru:['2'],sec:['1','2','3'],tip:'0\'dan say.',neden:'motor 0, civata 1, pil 2.'}),
 o1('Listeye çip ekle.',{ad:'p',prg:['p = ["motor", "pil"]','p{0}("cip")'],dogru:['.append'],sec:['.append','.len','[1]'],tip:'Sona ekleyen kelime neydi?',neden:'Çip trenin sonuna takıldı.'}),
 so('Vida kutuları 12, 8 ve 20. Toplam kaç vida?',{ad:'v',prg:['v = [12, 8, 20]','t = 0','for k in v:','    t = t + k','print(t)']},['3','28','40'],2,'12 + 8 + 20 = 40.',{sabit:1,tip:'Üç sayıyı topla.'}),
 so('Beşten az parça kalan kutu kaç tane?',{ad:'k',prg:['k = [2, 9, 1]','az = 0','for n in k:','    if n < 5:','        az = az + 1','print(az)']},['1','2','3'],1,'2 ve 1, beşten az. İki kutu eksik.',{sabit:1,tip:'Hangileri 5\'ten küçük?'}),
 o1('Bant yerine motor koy, listeye çip ekle.',{boss:true,sus:1,ad:'p',prg:['p = ["bant", "pil"]','p[{0}] = "motor"','p.append({1})','print({2}(p))'],dogru:['0','"cip"','len'],sec:['len','1','0','"cip"'],tip:'Bantlı vagon kaç numara? Sonra ekle, say.',neden:'motor, pil, çip: 3 parça hazır!'})]});

kupaYaz('u8',[
 so('yuk[1] hangi meyvedir?',{prg:[Y3,'print(yuk[1])']},[['elma','elma'],['nar','nar'],['muz','muz']],1,'0 elma, 1 nar.',{sabit:1,tip:'0\'dan say.'}),
 o1('Trenin sonuna portakal ekle.',{prg:[Y2,'yuk.{0}("portakal")'],dogru:['append'],sec:['len','append','print'],tip:'Sona ekleyen kelime.',neden:'Yeni vagon takıldı.'}),
 so('Kod ekrana hangi sayıyı yazar?',{prg:[Y3,'yuk.append("nar")','print(len(yuk))']},['3','4','nar'],1,'3 vagon vardı, biri daha geldi.',{sabit:1,tip:'Ekledikten sonra say.'}),
 so('Trende elma var mı? Ekranda ne yazar?',{prg:[Y2,'print("elma" in yuk)']},['True','False'],0,'Var, yani True.',{sabit:1,tip:'True doğru demek.'}),
 o1('Her yükü yazdır.',{sus:1,prg:[Y3,'for y in {0}:','    print({1})'],dogru:['yuk','y'],sec:['y','yuk','3'],tip:'Neyi geziyorsun, neyi yazdırıyorsun?',neden:'Üç yük, üç satır.'}),
 o1('Listedeki sayıları topla, 12 yazdır.',{boss:true,sus:1,ad:'a',prg:['a = [5, 4, 3]','t = 0','for s in a:','    t = {0}','print(t)'],dogru:['t + s'],sec:['t + 1','s','t + s'],tip:'Toplamın üstüne sıradakini ekle.',neden:'5, 9, 12.'})]);

CIZGI.ekle({
u8l1:['lab',['Üç yük, üç ayrı kutu mu?','hop','think','s',['elma 176 .7 zip','nar 250 .7 zip','muz 324 .7 zip']],['Hepsi tek trende!','vij','cheer','s',['tren 250 1.25 zip']]],
u8l2:['lab',['Bir vagon daha lazım!','yuvar','think','s',['tren 210 1','muz 324 .8 tit']],['Sona takalım!','oldu','cheer','s',['tren 196 .95','vagon:2,muz 314 .95 zip']]],
u8l3:['lab',['Yüz vagonu tek tek mi yazacağım?','patir','sad','s',['tren 250 1.2 tit']],['Döngü hepsini gezer!','vij','wow','s',['py:for 190 .9 zip','tren 306 1 zip']]],
u8l4:['atolye',['Parça treni karıştı!','patir','wow','s',['vagon:?,pil 176 .75 tit','vagon:?,motor 250 .75 tit','vagon:?,cip 324 .75 tit']],['Sıraya dizelim!','oldu','cheer','s',['vagon:0,motor 176 .75 zip','vagon:1,pil 250 .75 zip','vagon:2,cip 324 .75 zip']],'Yarıştan önce parçaları düzelt!']});
})();
