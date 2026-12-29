/* #BilimKıvılcımı · Yazılım 1. ünite (u1, Algoritma): yeni ders akışı. Kurallar: docs/ders-tasarimi.md
   Sahneler js/u/yi0.js içindedir: yuru (don:1 ile ileri, sola dön, sağa dön) ve sirayap. Yeni iş: kunefe (tarif sırası). */
'use strict';
(function(){
const {I,S2,S3,cl,f1,ton,golge}=OC,{IS,calis,nerede,hangiKart,bak,kay,yum}=YUR;

/* ---------- Resimler ---------- */
RES.kadayif=()=>`<path d="M-40 14Q-42 -14 0 -16Q42 -14 40 14Q40 26 0 26Q-40 26 -40 14Z" fill="#F0D9A2" ${S3}/><path d="M-30 4Q-14 -10 2 4T32 2M-30 16Q-10 2 6 16T32 14M-20 -6Q0 -14 18 -6" fill="none" stroke="#C79A4B" stroke-width="4" stroke-linecap="round"/>`;
RES.peynir=()=>`<path d="M-38 14L30 -24Q40 -10 38 14Z" fill="#FFFDF3" ${S3}/><rect x="-38" y="12" width="76" height="20" rx="3" fill="#F3EBD2" ${S3}/><circle cx="8" cy="2" r="5" fill="#E4D9B8"/><circle cx="24" cy="-6" r="4" fill="#E4D9B8"/><circle cx="-10" cy="22" r="4" fill="#E0D3AC"/>`;
RES.ates=()=>`<path d="M0 -40Q28 -12 24 12Q20 36 0 36Q-20 36 -24 12Q-24 -4 -12 -14Q-10 -2 -2 -4Q-8 -22 0 -40Z" fill="${GK.ember}" ${S3}/><path d="M0 2Q13 14 10 24Q8 33 0 33Q-8 33 -10 24Q-10 14 0 2Z" fill="#FFE58A"/>`;
RES.serbet=()=>`<path d="M-24 -30H16V-24Q30 -24 32 -8Q32 10 18 12L16 34H-24Z" fill="#DCEBF2" ${S3}/><path d="M-20 -8H12L12 30H-20Z" fill="#D9822B"/><path d="M18 -14Q24 -12 23 -4Q22 2 17 3" fill="none" stroke="${I}" stroke-width="3"/><path d="M-14 -22V22" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
RES.fistik=()=>[[-20,8,-20],[4,-14,30],[20,14,-40],[-4,20,10]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="17" ry="11" transform="rotate(${r} ${x} ${y})" fill="#8DB255" ${S3}/>`).join('');
RES.kunefe=()=>IS.kunefe?`<g transform="scale(.5) translate(-212 -96)">${IS.kunefe.ciz(['kadayif','peynir','kadayif2','pisir','serbet','fistik'],1,{})}</g>`:'';
/* Tarif kâğıdı ve onarılmış program */
RES.tarif=()=>`<rect x="-32" y="-42" width="64" height="84" rx="6" fill="#FFF8EC" ${S3}/>`+['kadayif','ates','serbet'].map((r,i)=>`<circle cx="-18" cy="${-25+i*25}" r="7" fill="${GK.terra}"/>${gt(-18,-21+i*25,String(i+1),{s:11,c:'#fff'})}<g transform="translate(12 ${-25+i*25}) scale(.27)">${RES[r]()}</g>`).join('');
RES.tamirli=()=>`<g transform="translate(-4 -4)">${RES.dizi('f,l,f')}</g><circle cx="30" cy="24" r="15" fill="${GK.green}" ${S3}/><path d="M23 24l5 6 9 -11" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
/* Anka'nın arkadaşı Çark (Robotum sayfasındaki çizim) ve üç parçası */
RES.cark=()=>typeof robotSvg==='function'?robotSvg(ROBOT_PARTS.length).replace(/^<svg class="rbt"/,'<svg x="-50" y="-48" width="100" height="92"'):RES.robot();
RES.carkkol=()=>`<path d="M-24 28L-2 -2L-22 -24" fill="none" stroke="${I}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><path d="M-24 28L-2 -2L-22 -24" fill="none" stroke="${GK.steel}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-2" cy="-2" r="8" fill="${GK.ember}" ${S2}/><path d="M-26 -26Q-8 -46 12 -34M-26 -26Q-34 -44 -20 -48" fill="none" stroke="${I}" stroke-width="9" stroke-linecap="round"/>`;

/* ---------- Künefe tarifi: adımlar hangi sırayla gelirse sonuç o olur ----------
   Pişirme, o ana kadar tepsiye konanları pişirir. Şerbet pişmeden önce dökülürse ateşte yanar, peynir en alttaysa tepsiye yapışır. */
const KAT={kadayif:18,kadayif2:18,peynir:15};
const karis=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const duman=(x,c)=>`<path d="M${x} 44q-9 -10 0 -20t0 -20" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" opacity=".75"/>`;
IS.kunefe={ad:{kadayif:['Kadayıf','kadayif'],kadayif2:['Kadayıf','kadayif'],peynir:['Peynir','peynir'],pisir:['Pişir','ates'],serbet:['Şerbet','serbet'],fistik:['Fıstık','fistik']},dogru:['kadayif','peynir','kadayif2','pisir','serbet'],kirp:[212,92,.52],
 soz(L){const o=k=>L.indexOf(k),K=L.map(k=>k.replace(/2$/,''));return K[0]==='peynir'?'Peynir tepsiye değdi, yapışıp yandı.':o('serbet')<o('pisir')?'Şerbet ateşte yandı. Tatlı önce pişmeli.':K.lastIndexOf('kadayif')>o('pisir')||o('peynir')>o('pisir')?'Pişirdikten sonra konan çiğ kaldı.':K[1]!=='peynir'?'Peynir açıkta kaldı. İki kadayıfın arasında durmalı.':'Fıstık en sona, süs olarak konur.'},
 ciz(L,u,ex){const n=L.length,pis=L.indexOf('pisir'),P=i=>i===n-1?u:1,pu=pis<0?0:P(pis),sr=L.indexOf('serbet'),erken=sr>=0&&(pis<0||sr<pis),hop=n?Math.sin(kay(u,0,.35)*Math.PI)*9:0;
  let o=ex&&ex.robot?golge(54,154,32)+`<g transform="translate(54 ${f1(126-hop)}) scale(1.100)">${yzBot(0,0,1)}</g>`:'';
  /* ocak */
  o+=golge(212,154,100)+`<rect x="122" y="128" width="180" height="26" rx="6" fill="${GK.steelD}" ${S3}/><circle cx="146" cy="141" r="6" fill="${GK.cream}" ${S2}/><circle cx="278" cy="141" r="6" fill="${pis>=0&&pu<1?GK.ember:GK.cream}" ${S2}/><path d="M134 128V120M290 128V120" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`;
  if(pis===n-1&&pu>.04&&pu<1)o+=[160,186,212,238,264].map((x,i)=>`<g transform="translate(${x} 122) scale(.26 ${f1((.26+.06*Math.sin(u*40+i*2))*100)/100})">${RES.ates()}</g>`).join('');
  /* tepsi */
  o+=`<path d="M118 74V108Q118 117 128 117H296Q306 117 306 108V74" fill="none" stroke="${I}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M118 74V108Q118 117 128 117H296Q306 117 306 108V74" fill="none" stroke="#C7733A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  let y=110,ust=[];L.forEach((k,i)=>{const h=KAT[k],p=P(i);if(!h)return;const pisti=pis>i?yum(pu):0,dy=-(1-yum(kay(p,0,.7)))*130,Y=y+dy,alt=i===0||!L.slice(0,i).some(x=>KAT[x]);
   if(k==='peynir'){const yan=alt?pisti:0,r=karis('#FFFDF3',yan?'#5A3B22':'#FFE9A8',yan?pisti:pisti);o+=`<path d="M130 ${f1(Y)}V${f1(Y-h)}H294V${f1(Y)}${pisti>.5&&!alt?`q-10 9 -20 0t-22 0q-10 7 -20 0t-22 0q-10 9 -20 0t-22 0q-10 7 -20 0Z`:'Z'}" fill="${r}" ${S2}/>`+(yan>.5?`<path d="M140 ${f1(Y-4)}h26M184 ${f1(Y-6)}h30M236 ${f1(Y-4)}h34" stroke="#2F2E24" stroke-width="5" stroke-linecap="round" opacity=".7"/>`:`<circle cx="160" cy="${f1(Y-8)}" r="2.500" fill="#E4D9B8"/><circle cx="222" cy="${f1(Y-6)}" r="2.500" fill="#E4D9B8"/><circle cx="268" cy="${f1(Y-9)}" r="2.500" fill="#E4D9B8"/>`)}
   else{const kara=erken&&sr>i?pisti:0,r=kara?karis('#E6B563','#4A2E1C',pisti):karis('#F3DFAE','#DB8E30',pisti),c=ton(r,-.28);o+=`<rect x="128" y="${f1(Y-h)}" width="168" height="${h}" rx="5" fill="${r}" ${S2}/>`+[0,1,2,3,4,5].map(j=>`<path d="M${134+j*27} ${f1(Y-5)}q7 -10 14 -3t12 -4" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`).join('')}
   y-=h+1;ust.push(k)});
  if(sr>=0){const p=P(sr),ak=kay(p,.25,.85),Y=y+1,kara=erken&&pis>sr?yum(pu):0,r=karis('#E08A1E','#2A1A12',kara);if(ak>0)o+=`<path d="M${f1(212-80*ak)} ${f1(Y)}Q212 ${f1(Y-9)} ${f1(212+80*ak)} ${f1(Y)}${ust.length?`V${f1(Y+14*ak)}q-6 8 -12 0V${f1(Y+5)}H${f1(212-80*ak+12)}V${f1(Y+18*ak)}q-6 8 -12 0Z`:'Z'}" fill="${r}" fill-opacity=".85" ${S2}/>`;
   if(p<1){const a=yum(kay(p,0,.25))*(1-yum(kay(p,.85,1)));if(ak>0&&ak<1)o+=`<path d="M212 30V${f1(Y-4)}" stroke="${I}" stroke-width="11" stroke-linecap="round"/><path d="M212 30V${f1(Y-4)}" stroke="#E08A1E" stroke-width="7" stroke-linecap="round"/>`;o+=`<g transform="translate(${f1(286-44*a)} ${f1(-20+36*a)}) rotate(${f1(-70*a)}) scale(.8)">${RES.serbet()}</g>`}}
  const fs=L.indexOf('fistik');if(fs>=0){const p=P(fs),Y=y-3;o+=[[150,0],[170,3],[188,0],[206,3],[224,0],[244,3],[262,0],[278,3]].map(([x,d],i)=>{const q=yum(kay(p,i*.05,.55+i*.05));return `<ellipse cx="${x}" cy="${f1(Y+d-(1-q)*110)}" rx="8" ry="4.500" transform="rotate(${i*37%50-25} ${x} ${f1(Y+d)})" fill="${pis>fs?karis('#8DB255','#3A2A18',pu):'#8DB255'}" stroke="${I}" stroke-width="1.500"/>`}).join('')}
  const bozuk=pis>=0&&(L.indexOf('peynir')===0||erken&&sr<pis);if(pis>=0&&pu>.6&&bozuk)o+=duman(160,'#55534A')+duman(212,'#55534A')+duman(262,'#55534A');
  else if(pis>=0&&n-1>pis&&u>=1&&ayniTam(L))o+=duman(176,'#fff')+duman(248,'#fff');
  return o}};
const ayniTam=L=>['kadayif','peynir','kadayif','pisir','serbet'].every((k,i)=>String(L[i]).replace(/2$/,'')===k);
IS.kutu.soz=L=>L[0]==='kapak'?'Önce kapandı, içine bir şey girmedi.':L.indexOf('bant')<L.indexOf('kapak')&&L.includes('bant')?'Bant açık kutuya yapıştı. Önce kapat.':L.indexOf('kurdele')<L.indexOf('kapak')&&L.includes('kurdele')?'Kurdele kapağın altında kaldı.':'';

/* ---------- Kısaltmalar ---------- */
const D=o=>Object.assign({don:1},o);
const y=(q,o)=>Object.assign({t:'oyna',q,sahne:'yuru',mod:'yaz'},D(o)),isl=(q,o)=>Object.assign({t:'oyna',q,sahne:'sirayap',robot:1},o);
const son=(q,is,prg,opts,a,neden,o)=>Object.assign({t:'sor',q,sahne:'sirayap',is,prg,robot:1,opts,a,oynat:['git'],sure:prg.length*1350+500,neden},o);
const kel=(ad,p,o)=>Object.assign({t:'kelime',ad,p,sahne:'yuru',oynat:['git'],sure:o.prg.length*800+900},D(o));
const yer3=(q,o,K,n,e)=>nerede(q,D(o),K,n,Object.assign({tip:'Komutları tek tek parmağınla izle.'},e)),kart=(q,o,a,n,e)=>hangiKart(q,D(o),a,n,Object.assign({tip:'Baştan başla. Robot hangi kartta yoldan ayrılıyor?'},e)),gor=(q,o,op,a,n,e)=>bak(q,D(o),op,a,n,Object.assign({sabit:1,tip:'Robotu aklında adım adım yürüt.'},e));
const BIR=['Birinci kare','İkinci kare','Üçüncü kare'],TAM=['kadayif','peynir','kadayif2','pisir','serbet'];

/* ---------- Dersler ---------- */
dersYaz('u1l1',{v:2,title:'Algoritma nedir?',is:'Sıra bozulursa ne olur?',ogren:[['sonuc:kutu/koy,kapak,bant/kitap','Algoritma: sıralı adımlar'],['kunefe','Tarif de algoritmadır'],['kutu','Adım açık olmalı']],ex:[
 isl('Kitabı kargola. Adımlara sırayla dokun.',{mod:'canli',is:'kutu',dogru:['koy','kapak','bant'],esya:'kitap',tip:'Kapak kapanınca kitap içeri girebilir mi?',neden:'Üç adım, doğru sırada. Kargo hazır!'}),
 son('Önce kapattı, sonra koydu. Kitap nerede?','kutu',['kapak','koy','bant'],['Kutunun içinde','Kutunun dışında'],1,'Adımlar aynı, sıra yanlış. Kitap dışarıda kaldı.',{esya:'kitap',tip:'Kapalı kutuya kitap girer mi?'}),
 {t:'kelime',ad:'Algoritma',p:'Bir işi bitiren sıralı adımlar.',sahne:'sirayap',is:'kutu',esya:'kitap',robot:1,prg:['koy','kapak','bant'],oynat:['git'],sure:4500},
 son('“Kapat” adımını unuttuk. Robot ne yapar?','kutu',['koy','bant'],['Kapağı kendi kapatır','Açık kutuyu bantlar'],1,'Robot eksik adımı tahmin etmez, yazılanı yapar.',{esya:'kitap',tip:'Robot yalnızca şeritteki kartları yapar.'}),
 {t:'kelime',ad:'Açık adım',p:'“Koy” deyip yerini söylemezsen, robot bak nereye koyar!',sahne:'sirayap',is:'kutu',esya:'kitap',robot:1,prg:['bir','kapak'],oynat:['git'],sure:3300},
 {t:'evet',q:'Robot bu adımı şaşırmadan yapar mı?',kart:[['kutu','Kitabı kutuya koy',true],['kunefe','Güzel bir tatlı yap',false],['kapak','Kapağı kapat',true],['serbet','Biraz bir şey dök',false]],tip:'Ne yapacağı tam belli mi?'},
 isl('Künefenin eksik adımını bul.',{mod:'bos',is:'kunefe',prg:['kadayif','peynir',null,'pisir','serbet'],sec:['serbet','kadayif2','pisir'],tip:'Peynir iki şeyin arasında erir.',neden:'Peynir iki kadayıfın arasında erir.'}),
 son('Peynir en alta kondu. Pişince ne olur?','kunefe',['peynir','kadayif','kadayif2','pisir'],['Ortada güzelce erir','Tepsiye yapışır'],1,'Peynir sıcak tepsiye değdi, yapışıp yandı.',{tip:'Sıcak tepsiye hangisi değiyor?'}),
 son('Şerbeti pişirmeden önce dökersek ne olur?','kunefe',['kadayif','peynir','kadayif2','serbet','pisir'],['Şerbet yanar','Künefe güzel olur'],0,'Şekerli şerbet ateşte yandı. Önce pişmeli.',{tip:'Şerbet şekerlidir. Şeker ateşte ne olur?'}),
 {t:'sec',q:'Hangisi künefenin algoritması?',kart:[['kunefe','Künefe resmi'],['tarif','Tarif'],['peynir','Peynir']],a:1,tip:'Hangisi adımları sırayla söylüyor?',neden:'Tarif, adımları sırayla söyler.'},
 isl('Karışan tarifi baştan sıraya diz.',{boss:true,mod:'yaz',is:'kunefe',dogru:TAM.concat('fistik'),tip:'Önce katlar, sonra ateş, en son süs.',neden:'Bu bir algoritma: her adım tam yerinde!'})]});

dersYaz('u1l2',{v:2,title:'Robota komut ver',is:'Üç komutla robotu her yere götür!',ogren:[['dizi:f','İleri: bir kare'],['dizi:l,r','Dön: yerinde döner'],['dizi:f,r,f','Sıra yolu değiştirir']],ex:[
 y('Robot baktığı yöne gider. Yıldıza yürüt.',{mod:'canli',harita:['R..*'],yon:1,tus:['f'],neden:'Her “ileri” bir kare.'}),
 yer3('İki “ileri” var. Robot hangi karede durur?',{harita:['R...'],yon:1,prg:['f','f']},[[1,0,BIR[0]],[2,0,BIR[1]],[3,0,BIR[2]]],'Bir “ileri”, bir kare. İki “ileri”, iki kare.'),
 y('Yıldız köşede. Dön ve ilerle.',{mod:'canli',harita:['R.','#*'],yon:1,neden:'Önce yıldıza doğru döndün, sonra ilerledin.',tip:'Robotun kırmızı ucu nereye bakıyor?'}),
 kel('Dönmek','Robot yerinde döner. Başka kareye geçmez.',{harita:['...','.R.','...'],yon:0,prg:['r','r']}),
 yer3('Bir “ileri”, bir “sağa dön”. Robot nerede durur?',{harita:['R..','...'],yon:1,prg:['f','r']},[[1,0,'Bir kare ileride'],[2,0,'İki kare ileride'],[1,1,'Aşağıdaki kare']],'Dönünce yalnız yüzü değişti, karesi değişmedi.'),
 {t:'sor',q:'Robot aşağı bakıyor. Sola dönünce yüzü nereye bakar?',sahne:'yuru',don:1,harita:['.R.'],yon:2,prg:['l'],opts:[['ok:sol','Sola'],['ok:yukari','Yukarı'],['ok:sag','Sağa']],sabit:1,a:2,oynat:['git'],sure:1700,neden:'Sol, robotun kendi solu. Senin sağın olabilir!',tip:'Kendini robotun yerine koy.'},
 y('Dönüş komutu eksik. Doğrusunu seç.',{mod:'bos',harita:['..*','R##'],yon:0,prg:['f',null,'f','f'],sec:['l','r','f'],tip:'Köşede robotun hangi yanı yıldıza bakıyor?',neden:'Yukarı bakarken sağa dönen, sağa gider.'}),
 yer3('Program uzadı. Robot hangi karede durur?',{harita:['...','R..','...'],yon:1,prg:['f','l','f']},[[1,2,'Alttaki kare'],[2,1,'Düz ilerideki kare'],[1,0,'Üstteki kare']],'İlerledi, soluna döndü, yukarı çıktı.'),
 {t:'sor',q:'Aynı komutlar, farklı sıra. Hangisi yıldıza varır?',sahne:'yuru',don:1,harita:['.*','R.'],yon:0,prg:['f','r','f'],gizli:1,opts:[['dizi:f,r,f','Önce ileri'],['dizi:r,f,f','Önce dön']],a:0,oynat:['git'],sure:3300,neden:'Önce dönen robot yıldızın altında kalırdı.',tip:'İkisini de parmağınla dene.'},
 y('Kayanın çevresinden dolaş.',{sus:1,harita:['...','R#*'],yon:0,en:7,tip:'Önce kayanın olmadığı sıraya çık.',neden:'Üst sıradan dolaştı, yıldıza indi.',sv:[{harita:['.*','R#'],en:4},{harita:['...','R#*'],en:7},{harita:['#...','R.#*'],yon:1,en:8}]}),
 y('İki kaya, uzun yol. Programı sen yaz.',{boss:true,sus:1,harita:['R.#*','#...'],yon:1,en:8,tip:'Her köşede dur ve robotun yüzünü düşün.',neden:'Üç komutla bütün yolu yazdın.',sv:[{harita:['R.#','#.*'],en:5},{harita:['R.#*','#...'],en:8},{harita:['R.#*','#.#.','#...'],en:10}]})]});

dersYaz('u1l3',{v:2,title:'Hata avcısı',is:'Böcek-9 programları bozdu. Hataları yakala!',ogren:[['bocek','Hata (bug)'],['tamirli','Hata ayıklama'],['dizi:f,f,f','Program sonuna kadar çalışır']],ex:[
 y('Önce çalıştır. Sonra yanlış kartı değiştir.',{harita:['..*','R..','...'],yon:1,en:4,prg:['f','f','r','f'],tip:'Yıldız yukarıda. Robot nereye döndü?',neden:'“Sağa dön” yerine “sola dön” gerekiyordu.'}),
 kart('Robot yıldıza gidemiyor. İlk yanlış kart hangisi?',{harita:['*.','..','..','R.'],yon:0,prg:['f','r','f']},1,'Düz gitmesi gerekirken ikinci kartta döndü.'),
 kel('Hata','Programı şaşırtan adım. İngilizcesi “bug”, yani böcek.',{harita:['..*','R#.'],yon:0,prg:['r','f']}),
 y('Program yolda bitiyor. Eksik komutu ekle.',{sus:1,harita:['.*','.#','R#'],yon:0,en:4,prg:['f','f','r'],tip:'Robot en son nereye bakıyor?',neden:'Robot dönmüştü ama ilerlememişti.'}),
 gor('Böcek-9 fazladan bir “ileri” ekledi. Robot ne yapar?',{harita:['R.*.'],yon:1,prg:['f','f','f']},['Yıldızda durur','Yıldızı geçer'],1,'Robot yıldızı görünce durmaz, programı bitirir.'),
 y('Fazla kartı bul ve sil.',{sus:1,harita:['..*.','R#..'],yon:0,en:5,prg:['f','r','f','f','f'],tip:'Yıldıza kaç “ileri” var, say.',neden:'Bir “ileri” fazlaydı.'}),
 gor('Bu programda hata var mı?',{harita:['...','R#*'],yon:0,prg:['f','r','f','f','r','f']},['Hata var','Hata yok'],1,'Uzun ama doğru. Kayayı dolaşıp yıldıza vardı.'),
 kel('Hata ayıklama','İzle, ilk yanlışı bul, düzelt, yeniden dene.',{harita:['..*','R..'],yon:1,prg:['f','f','l','f']}),
 kart('Son kartta kayaya çarptı. Asıl hata hangi kartta?',{harita:['..*','.R.','#..'],yon:1,prg:['r','f','r','f']},0,'Daha ilk kartta ters yöne döndü, sonra çarptı.',{tip:'Çarptığı kart ile şaştığı kart aynı olmayabilir.'}),
 y('Şimdi o kartı düzelt.',{harita:['..*','.R.','#..'],yon:1,en:4,prg:['r','f','r','f'],sus:1,tip:'Yıldız yukarıda. İlk dönüş hangi yöne olmalı?',neden:'Tek kart değişti, bütün yol düzeldi.'}),
 y('İki hata birden var. İkisini de düzelt.',{boss:true,sus:1,harita:['#..*','R.#.','....'],yon:1,en:6,prg:['f','r','f','r','f'],tip:'Önce ilk hatayı düzelt, yeniden çalıştır.',neden:'Bir yanlış dönüş, bir eksik “ileri”. İkisini de yakaladın!'})]});

dersYaz('u1l4',{v:2,title:'Görev: Kayıp künefe',gorev:{h:'Künefeyi kurtar',p:'Böcek-9 künefe tarifini karıştırdı, Çark\'ın parçalarını çarşıya dağıttı. Parçaları bul, tarifi düzelt.',son:'Künefe pişti, Çark toplandı. Böcek-9 artık tarifi sırayla okuyor!'},ogren:[['kunefe','Algoritma'],['dizi:f,r,f','Komutlar'],['bocek','Hata avı']],ex:[
 y('Çark\'ın tekeri karşıda. Programı yaz.',{sus:1,hedef:'teker',harita:['R..','##*'],yon:1,en:5,tip:'Köşede hangi yana döneceksin?',neden:'Teker bulundu!',sv:[{harita:['R.','#*'],en:4},{harita:['R..','##*'],en:5},{harita:['R.#','#.*'],en:6}]}),
 yer3('Bu program robotu hangi parçaya götürür?',{harita:['a..','.R.','b.c'],esya:{a:'disli',b:'carkkol',c:'pil'},yon:0,prg:['l','f','l','f']},[[0,0,'Dişli'],[0,2,'Kol'],[2,2,'Pil']],'İki kez soluna döndü, aşağıdaki kola vardı.'),
 y('Dişliye giden iki eksik kartı bul.',{mod:'bos',hedef:'disli',harita:['*..','##R'],yon:0,prg:['f',null,'f',null],sec:['r','f','l'],tip:'Önce hangi yöne dönmeli?',neden:'Sola döndü, iki kare ilerledi.'}),
 son('Böcek-9 önce pişirdi, sonra peynir koydu. Ne olur?','kunefe',['kadayif','pisir','peynir'],['Peynir erimez','Peynir güzelce erir'],0,'Ateş söndükten sonra konan peynir erimedi.',{tip:'Peynir ateşi gördü mü?'}),
 kart('Pile giden programda ilk yanlış kart hangisi?',{hedef:'pil',harita:['..*','..#','R..'],yon:0,prg:['f','f','l','f']},2,'Yukarı bakarken sağa dönmeliydi, sola döndü.'),
 y('Bu programı düzelt, pili al.',{sus:1,hedef:'pil',harita:['..*','..#','R..'],yon:0,en:5,prg:['f','f','l','f'],tip:'Önce dönüşü düzelt. Sonra yolun yetiyor mu, bak.',neden:'Dönüş düzeldi, eksik “ileri” eklendi.'}),
 y('İki cıvatayı da topla. Altı kart yeter.',{sus:1,hedef:'civata',harita:['.*.','R#*'],yon:0,en:6,tip:'Yol üst sıradan geçiyor.',neden:'İki cıvata da tamam, hem de en kısa yoldan!'}),
 isl('Parçalar tamam. Şimdi tarifi sıraya diz.',{mod:'yaz',is:'kunefe',tip:'Peynir arada, şerbet ateşten sonra.',neden:'Künefe pişti, mis gibi koktu.'}),
 y('Künefe soğumadan Çark\'a ulaştır.',{boss:true,sus:1,hedef:'cark',harita:['R.#*','#...'],yon:1,en:8,tip:'Takılırsan çalıştır, ilk yanlış kartı bul.',neden:'Afiyet olsun Çark!',sv:[{harita:['R#*','...'],yon:2,en:7},{harita:['R.#*','#...'],en:8},{harita:['R.#*','#.#.','#...'],en:10}]})]});

kupaYaz('u1',[
 son('Önce bantladı, sonra kapattı. Bant nerede kalır?','kutu',['koy','bant','kapak'],['Kapağın üstünde','Kapağın altında'],1,'Bant erken geldi, kapak üstünde bantsız kaldı.',{esya:'kitap',tip:'Bant yapışırken kapak yerinde miydi?'}),
 yer3('Robot hangi karede durur?',{harita:['...','R..','...'],yon:1,prg:['f','r','f']},[[1,0,'Üstteki kare'],[2,1,'Düz ilerideki kare'],[1,2,'Alttaki kare']],'İlerledi, sağına döndü, aşağı indi.'),
 {t:'evet',q:'Bu adım robotu başka kareye götürür mü?',kart:[['dizi:f','İleri',true],['dizi:l','Sola dön',false],['dizi:f,f','İki kez ileri',true],['dizi:r,r','İki kez sağa dön',false]],tip:'Dönen robot yerinden ayrılır mı?'},
 {t:'sor',q:'Robot sola bakıyor. Sağa dönünce yüzü nereye bakar?',sahne:'yuru',don:1,harita:['.R.'],yon:3,prg:['r'],opts:[['ok:asagi','Aşağı'],['ok:yukari','Yukarı'],['ok:sag','Sağa']],sabit:1,a:1,oynat:['git'],sure:1700,neden:'Robotun kendi sağı yukarı tarafta.',tip:'Kendini robotun yerine koy.'},
 kart('İlk yanlış kart hangisi?',{harita:['..*','R..','...'],yon:1,prg:['f','f','r','f']},2,'Yıldız yukarıda ama robot aşağı döndü.'),
 gor('Robot yıldıza varır mı, yolda mı kalır?',{harita:['*','.','.','R'],yon:0,prg:['f','f']},['Yıldıza varır','Yolda kalır'],1,'Bir “ileri” eksik, bir kare önce durdu.')]);
})();
