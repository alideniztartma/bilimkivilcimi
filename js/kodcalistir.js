/* #BilimKıvılcımı · Mini canlı kod: çocuk koddaki boşluğu seçer, "Çalıştır"a basar, program satır satır çalışır.
   Çalışan satır yanar; Python'da ekran ve kutular (değişkenler), Arduino'da kart, LED'ler, zil, servo ve seri ekran canlı görünür.
   Veri: {t:'kod', dil:'py'|'ino', q, kod:'satır\nsatır {0} ...', sec:[['2','3','4'], ...],   // {0},{1}: çocuğun seçeceği boşluklar
          hedef:{cikti:['Hey','Hey'], yan:{13:3}, son:{13:1}, servo:90, ses:2, kutu:{toplam:10}},  // verilen her şart tutmalı
          sensor:{ad:'Işık',bas:300,min:0,max:1023},  // isteğe bağlı: analogRead/digitalRead bu kaydırıcıyı okur
          dongu:3,  // Arduino: loop() kaç kez dönsün (varsayılan 3)
          tip}
   Kod hiçbir zaman eval edilmez: küçük bir yorumlayıcı (Python ve Arduino'nun çocuk derslerine yeten alt kümesi) çalıştırır.
   etkilesim.js'ten sonra yüklenir: EXT, GK, gt hazırdır. */
'use strict';
(function(){
if(typeof EXT!=='object')return;
const C=typeof GK==='object'?GK:{};
const MAXSTEP=900;
class KErr extends Error{constructor(m,ln){super(m);this.ln=ln}}
const kerr=(m,ln)=>new KErr(m,ln);

/* ===================== 1) Sözcüklere ayırma ===================== */
const OP2=['==','!=','<=','>=','&&','||','+=','-=','*=','/=','//','++','--','%='];
function lex(src,lang){
  const t=[];let i=0,ln=0;const n=src.length;
  while(i<n){const c=src[i];
    if(c==='\n'){ln++;i++;if(lang==='py')t.push({k:'nl',v:'\n',ln});continue}
    if(c===' '||c==='\t'||c==='\r'){i++;continue}
    if(lang==='py'&&c==='#'){while(i<n&&src[i]!=='\n')i++;continue}
    if(lang==='ino'&&c==='#'&&(i===0||src[i-1]==='\n')){while(i<n&&src[i]!=='\n')i++;continue}
    if(lang==='ino'&&c==='/'&&src[i+1]==='/'){while(i<n&&src[i]!=='\n')i++;continue}
    if(lang==='ino'&&c==='/'&&src[i+1]==='*'){i+=2;while(i<n&&!(src[i]==='*'&&src[i+1]==='/')){if(src[i]==='\n')ln++;i++}i+=2;continue}
    if(/[0-9]/.test(c)){let j=i;while(j<n&&/[0-9.]/.test(src[j]))j++;t.push({k:'num',v:parseFloat(src.slice(i,j)),ln});i=j;continue}
    if(c==='"'||c==="'"){let j=i+1,s='';while(j<n&&src[j]!==c&&src[j]!=='\n'){if(src[j]==='\\'&&j+1<n){j++;s+=src[j]==='n'?'\n':src[j]}else s+=src[j];j++}
      if(src[j]!==c)throw kerr('Tırnak kapanmamış. Yazının sonuna da '+c+' koymalısın.',ln);t.push({k:'str',v:s,ln});i=j+1;continue}
    if(/[A-Za-z_\u00C0-\u024F]/.test(c)){let j=i;while(j<n&&/[\w\u00C0-\u024F]/.test(src[j]))j++;t.push({k:'id',v:src.slice(i,j),ln});i=j;continue}
    const o2=src.substr(i,2);
    if(OP2.includes(o2)){t.push({k:'op',v:o2,ln});i+=2;continue}
    if('+-*/%<>=!()[]{},.:;'.includes(c)){t.push({k:'op',v:c,ln});i++;continue}
    throw kerr('Bu işareti tanımıyorum: '+c,ln)}
  return t}

/* ===================== 2) İfade çözümleyici (öncelikli) ===================== */
const BP={'or':1,'||':1,'and':2,'&&':2,'==':4,'!=':4,'<':4,'>':4,'<=':4,'>=':4,'in':4,'+':5,'-':5,'*':6,'/':6,'//':6,'%':6,'(':8,'[':8,'.':8};
function Parser(toks,lang){this.t=toks;this.p=0;this.lang=lang}
Parser.prototype={
  peek(){return this.t[this.p]},next(){return this.t[this.p++]},
  is(v){const x=this.t[this.p];return !!x&&x.k!=='str'&&x.k!=='num'&&x.v===v},
  ln(){const x=this.t[this.p]||this.t[this.p-1];return x?x.ln:0},
  eat(v){if(!this.is(v)){const x=this.peek(),pv=this.t[this.p-1];if(v===';'&&pv)throw kerr('Satırın sonunda noktalı virgül (;) eksik.',pv.ln);throw kerr(`Burada "${v}" bekleniyordu${x?`, "${x.v}" geldi`:''}.`,this.ln())}return this.next()},
  name(){const x=this.next();if(!x||x.k!=='id')throw kerr('Burada bir ad bekleniyordu.',this.ln());return x.v},
  lbp(x){if(!x||x.k==='str'||x.k==='num'||x.k==='nl')return 0;if(x.k==='id')return x.v==='and'||x.v==='or'||x.v==='in'?BP[x.v]:0;return BP[x.v]||0},
  expr(rbp){rbp=rbp||0;const x=this.next();if(!x)throw kerr('Satır yarım kalmış.',this.ln());let L=this.nud(x);
    while(this.lbp(this.peek())>rbp){const o=this.next();L=this.led(o,L)}return L},
  nud(x){const ln=x.ln;
    if(x.k==='num')return {k:'n',v:x.v};if(x.k==='str')return {k:'s',v:x.v};
    if(x.k==='id'){if(x.v==='True'||x.v==='true')return {k:'n',v:true};if(x.v==='False'||x.v==='false')return {k:'n',v:false};if(x.v==='None')return {k:'n',v:null};
      if(x.v==='not')return {k:'u',op:'!',a:this.expr(3),ln};return {k:'v',name:x.v,ln}}
    if(x.v==='!')return {k:'u',op:'!',a:this.expr(3),ln};
    if(x.v==='-')return {k:'u',op:'-',a:this.expr(7),ln};
    if(x.v==='+')return this.expr(7);
    if(x.v==='('){const e=this.expr();this.eat(')');return e}
    if(x.v==='['){const it=[];while(!this.is(']')){it.push(this.expr());if(!this.is(']'))this.eat(',')}this.eat(']');return {k:'l',it}}
    throw kerr(`"${x.v}" burada olamaz.`,ln)},
  led(o,L){const ln=o.ln,v=o.v;
    if(v==='('){const a=[];while(!this.is(')')){a.push(this.expr());if(!this.is(')'))this.eat(',')}this.eat(')');return {k:'c',f:L,a,ln}}
    if(v==='['){const i=this.expr();this.eat(']');return {k:'i',o:L,i,ln}}
    if(v==='.'){const nm=this.name();return {k:'a',o:L,name:nm,ln}}
    return {k:'b',op:v,l:L,r:this.expr(BP[v]),ln}},
  end(){if(this.p<this.t.length&&this.peek().k!=='nl')throw kerr(`Fazladan "${this.peek().v}" var.`,this.ln())}
};

/* ===================== 3) Python: satır ve girinti ===================== */
const ASG=['=','+=','-=','*=','/=','%='];
function simpleStmt(P,ln){
  /* atama mı? en üst düzeydeki = işaretini ara */
  let depth=0,at=-1;for(let k=P.p;k<P.t.length;k++){const x=P.t[k];if(x.k==='op'){if('([{'.includes(x.v))depth++;else if(')]}'.includes(x.v))depth--;else if(!depth&&ASG.includes(x.v)){at=k;break}}if(x.k==='op'&&x.v===';'&&!depth)break}
  if(at>=0){const tg=P.expr();const op=P.next().v;if(tg.k!=='v'&&tg.k!=='i')throw kerr('Eşittirin solunda bir kutu adı olmalı.',ln);return {k:'set',tg,op,e:P.expr(),ln}}
  const e=P.expr();
  if(P.is('++')||P.is('--')){const op=P.next().v;return {k:'set',tg:e,op:op==='++'?'+=':'-=',e:{k:'n',v:1},ln}}
  return {k:'ex',e,ln}}
function parsePy(src){
  const lines=src.split('\n'),root=[];const stack=[{ind:0,body:root}];let pend=null;
  lines.forEach((raw,ln)=>{
    let toks;try{toks=lex(raw,'py')}catch(x){if(x instanceof KErr)x.ln=ln;throw x}if(!toks.length)return;toks.forEach(t=>t.ln=ln);
    const ind=raw.match(/^[ \t]*/)[0].replace(/\t/g,'    ').length;
    if(pend){if(ind<=stack[stack.length-1].ind)throw kerr('Bu satır içeride (girintili) olmalı.',ln);stack.push({ind,body:pend});pend=null}
    else{while(stack.length>1&&ind<stack[stack.length-1].ind)stack.pop();if(ind!==stack[stack.length-1].ind)throw kerr('Girinti (satır başı boşluğu) yanlış.',ln)}
    const top=stack[stack.length-1],body=top.body;
    const P=new Parser(toks,'py'),h=P.peek();let st=null,keepIf=false;
    const colon=()=>{P.eat(':');P.end()};
    if(h.k==='id'){
      if(h.v==='def'){P.next();const name=P.name();P.eat('(');const ps=[];while(!P.is(')')){ps.push(P.name());if(!P.is(')'))P.eat(',')}P.eat(')');colon();st={k:'def',name,ps,body:[],ln};pend=st.body}
      else if(h.v==='for'){P.next();const v=P.name();if(!(P.peek()&&P.peek().v==='in'))throw kerr('for satırında "in" olmalı: for i in range(3):',ln);P.next();const it=P.expr();colon();st={k:'for',v,it,body:[],ln};pend=st.body}
      else if(h.v==='while'){P.next();const c=P.expr();colon();st={k:'while',c,body:[],ln};pend=st.body}
      else if(h.v==='if'){P.next();const c=P.expr();colon();st={k:'if',c,body:[],els:null,ln};pend=st.body;top.lastIf=st;keepIf=true}
      else if(h.v==='elif'||h.v==='else'){const pr=top.lastIf;if(!pr)throw kerr(h.v+' tek başına olmaz, önce if gelmeli.',ln);P.next();
        if(h.v==='elif'){const c=P.expr();colon();const n={k:'if',c,body:[],els:null,ln};pr.els=[n];top.lastIf=n;pend=n.body;keepIf=true}
        else{colon();pr.els=[];pr.elsLn=ln;pend=pr.els;top.lastIf=null}
        return}
      else if(h.v==='return'){P.next();st={k:'ret',e:P.p<P.t.length?P.expr():null,ln};P.end()}
      else if(h.v==='pass'){P.next();P.end();st={k:'pass',ln}}
      else if(h.v==='break'){P.next();P.end();st={k:'brk',ln}}
    }
    if(!st){st=simpleStmt(P,ln);P.end()}
    if(!keepIf)top.lastIf=null;
    body.push(st)});
  if(pend)throw kerr('":" ile biten satırın altına içeride en az bir satır yazmalısın.',lines.length-1);
  return root}

/* ===================== 4) Arduino (C) çözümleyici ===================== */
const CTYPE=new Set(['void','int','float','long','bool','boolean','byte','char','double','String','unsigned','const','short']);
function parseIno(src){
  const P=new Parser(lex(src,'ino'),'ino'),glob=[],fns={},servos=new Set();
  const typ=()=>{let s='';while(P.peek()&&P.peek().k==='id'&&CTYPE.has(P.peek().v))s+=P.next().v+' ';return s.trim()};
  const block=()=>{if(P.is('{')){P.next();const b=[];while(!P.is('}')){if(!P.peek())throw kerr('Süslü parantez "}" kapanmamış.',P.ln());b.push(stmt())}P.next();return b}return [stmt()]};
  const decl=(ln)=>{const out=[];do{const name=P.name();let e={k:'n',v:0};if(P.is('[')){P.next();if(!P.is(']'))P.expr();P.eat(']');P.eat('=');P.eat('{');const it=[];while(!P.is('}')){it.push(P.expr());if(!P.is('}'))P.eat(',')}P.eat('}');e={k:'l',it}}
      else if(P.is('=')){P.next();e=P.expr()}out.push({k:'set',tg:{k:'v',name},op:'=',e,decl:true,ln})}while(P.is(',')&&P.next());return out};
  const simple=()=>{const ln=P.ln();const h=P.peek();
    if(h&&h.k==='id'&&CTYPE.has(h.v)){typ();return {k:'blk',b:decl(ln),ln}}
    if(P.is('++')||P.is('--')){const op=P.next().v;const tg=P.expr();return {k:'set',tg,op:op==='++'?'+=':'-=',e:{k:'n',v:1},ln}}
    return simpleStmt(P,ln)};
  const stmt=()=>{const h=P.peek(),ln=P.ln();if(!h)throw kerr('Program yarım kalmış.',ln);
    if(h.v==='{'&&h.k==='op')return {k:'blk',b:block(),ln};
    if(h.k==='id'){
      if(h.v==='if'){P.next();P.eat('(');const c=P.expr();P.eat(')');const body=block();let els=null,elsLn;if(P.peek()&&P.peek().v==='else'&&P.peek().k==='id'){elsLn=P.ln();P.next();els=block()}return {k:'if',c,body,els,elsLn,ln}}
      if(h.v==='while'){P.next();P.eat('(');const c=P.expr();P.eat(')');return {k:'while',c,body:block(),ln}}
      if(h.v==='for'){P.next();P.eat('(');const a=P.is(';')?null:simple();P.eat(';');const c=P.is(';')?{k:'n',v:true}:P.expr();P.eat(';');const s=P.is(')')?null:simple();P.eat(')');return {k:'cfor',a,c,s,body:block(),ln}}
      if(h.v==='return'){P.next();const e=P.is(';')?null:P.expr();P.eat(';');return {k:'ret',e,ln}}
      if(h.v==='break'){P.next();P.eat(';');return {k:'brk',ln}}}
    const s=simple();P.eat(';');return s};
  while(P.p<P.t.length){const ln=P.ln(),h=P.peek();
    if(h.k==='id'&&h.v==='Servo'){P.next();do{servos.add(P.name())}while(P.is(',')&&P.next());P.eat(';');continue}
    if(h.k==='id'&&CTYPE.has(h.v)){typ();const save=P.p;const name=P.name();
      if(P.is('(')){P.next();const ps=[];while(!P.is(')')){typ();ps.push(P.name());if(!P.is(')'))P.eat(',')}P.eat(')');P.eat('{');P.p--;fns[name]={k:'def',name,ps,body:block(),ln};continue}
      P.p=save;glob.push(...decl(ln));P.eat(';');continue}
    throw kerr(`"${h.v}" burada olamaz. Komutlar setup() ya da loop() içinde olmalı.`,ln)}
  return {glob,fns,servos}}

/* ===================== 5) Çalıştırıcı: bütün programı sessizce çalıştırır, adım adım iz (trace) çıkarır ===================== */
class Ret{constructor(v){this.v=v}}class Brk{}
const isInt=v=>typeof v==='number'&&Number.isInteger(v);
function pyStr(v,inList){if(v===true)return 'True';if(v===false)return 'False';if(v===null)return 'None';
  if(Array.isArray(v))return '['+v.map(x=>pyStr(x,true)).join(', ')+']';if(typeof v==='string')return inList?`'${v}'`:v;
  if(typeof v==='number')return isInt(v)?String(v):String(+v.toFixed(4));return String(v)}
function inoStr(v){if(v===true)return '1';if(v===false)return '0';if(typeof v==='number')return isInt(v)?String(v):v.toFixed(2);return String(v)}
function run(src,lang,opt){
  opt=opt||{};const tr=[],out=[''],pins={},modes={};let steps=0,depth=0,sensor=opt.sensor==null?0:+opt.sensor;
  const fmt=lang==='py'?pyStr:inoStr;
  const G=new Map();let fns={},servos=new Set();
  const step=ln=>{if(++steps>MAXSTEP)throw kerr('Program hiç bitmiyor! Sonsuz döngü olabilir.',ln);tr.push({ln})};
  const emit=o=>{tr.push(o)};
  /* opt.yerel: fonksiyonun içindeyken parametre kutuları da gösterilir */
  let ic=null;const snap=()=>{if(lang!=='py')return;const o={},ek=(v,k)=>{if(typeof v!=='function'&&!(v&&v.k==='def'))o[k]=pyStr(v,true)};G.forEach(ek);if(opt.yerel&&ic)ic.forEach(ek);emit({vars:o})};
  const print=s=>{out[out.length-1]+=s;out.push('');emit({out:out.slice(0,-1).slice()})};
  const look=(name,S,ln)=>{if(S&&S.has(name))return S.get(name);if(G.has(name))return G.get(name);
    if(lang==='ino'){const K={HIGH:1,LOW:0,OUTPUT:'OUTPUT',INPUT:'INPUT',INPUT_PULLUP:'INPUT',LED_BUILTIN:13,A0:14,A1:15,A2:16,A3:17,A4:18,A5:19};if(name in K)return K[name]}
    throw kerr(lang==='py'?`«${name}» diye bir kutu yok. Önce ${name} = ... yazmalısın.`:`«${name}» tanımlı değil. Önce int ${name} = ... yazmalısın.`,ln)};
  const num=(v,ln,what)=>{if(typeof v==='boolean')return v?1:0;if(typeof v!=='number')throw kerr((what||'Bu işlem')+' için sayı gerekiyor.',ln);return v};
  const truthy=v=>Array.isArray(v)?v.length>0:!!v;
  const bin=(op,a,b,ln)=>{
    switch(op){
      case '+':if(lang==='py'&&(typeof a==='string')!==(typeof b==='string'))throw kerr('Yazı ile sayı toplanamaz. Sayıyı str(...) ile yazıya çevir.',ln);
        if(Array.isArray(a)&&Array.isArray(b))return a.concat(b);if(typeof a==='string'||typeof b==='string')return fmt(a)+fmt(b);return num(a,ln)+num(b,ln);
      case '-':return num(a,ln)-num(b,ln);
      case '*':if(lang==='py'&&typeof a==='string'&&isInt(b))return a.repeat(Math.max(0,Math.min(b,50)));return num(a,ln)*num(b,ln);
      case '/':{const y=num(b,ln);if(y===0)throw kerr('Sıfıra bölünemez!',ln);const x=num(a,ln);return lang==='ino'&&isInt(x)&&isInt(y)?Math.trunc(x/y):x/y}
      case '//':{const y=num(b,ln);if(y===0)throw kerr('Sıfıra bölünemez!',ln);return Math.floor(num(a,ln)/y)}
      case '%':{const y=num(b,ln);if(y===0)throw kerr('Sıfıra bölünemez!',ln);const x=num(a,ln);return lang==='py'?((x%y)+y)%y:x%y}
      case '==':return a===b||(Array.isArray(a)&&Array.isArray(b)&&pyStr(a)===pyStr(b));case '!=':return !bin('==',a,b,ln);
      case '<':return a<b;case '>':return a>b;case '<=':return a<=b;case '>=':return a>=b;
      case 'in':if(Array.isArray(b))return b.some(x=>x===a);if(typeof b==='string')return b.includes(String(a));throw kerr('"in" bir listeye ya da yazıya sorulur.',ln);
    }throw kerr('Bilinmeyen işlem: '+op,ln)};
  const idx=(o,i,ln)=>{if(!Array.isArray(o)&&typeof o!=='string')throw kerr('Köşeli parantez yalnızca liste ve yazıda kullanılır.',ln);i=num(i,ln,'Sıra numarası');
    const j=i<0&&lang==='py'?o.length+i:i;if(!isInt(j)||j<0||j>=o.length)throw kerr(`[${i}] yok! Bu listede ${o.length} eleman var, sıra numarası en fazla ${o.length-1} olabilir.`,ln);return j};
  const call=(fn,args,ln)=>{if(++depth>40)throw kerr('Fonksiyon kendini çok fazla çağırdı.',ln);
    if(args.length!==fn.ps.length)throw kerr(`${fn.name} ${fn.ps.length} bilgi bekliyor, ${args.length} verildi.`,ln);
    const S=new Map();fn.ps.forEach((p,i)=>S.set(p,args[i]));let r=null;const once=ic;ic=S;if(opt.yerel&&fn.ps.length)snap();
    try{block(fn.body,S)}catch(e){if(e instanceof Ret)r=e.v;else{depth--;throw e}}depth--;ic=once;return r};
  const builtin=(name,a,ln)=>{
    if(lang==='py'){switch(name){
      case 'print':print(a.map(x=>pyStr(x)).join(' '));return null;
      case 'len':if(!Array.isArray(a[0])&&typeof a[0]!=='string')throw kerr('len bir liste ya da yazı ister.',ln);return a[0].length;
      case 'range':{const [x,y,z]=a.length===1?[0,a[0],1]:[a[0],a[1],a.length<3?1:a[2]];num(x,ln);num(y,ln);if(!z)throw kerr('range adımı 0 olamaz.',ln);const r=[];for(let k=x;z>0?k<y:k>y;k+=z){r.push(k);if(r.length>200)break}return r}
      case 'str':return pyStr(a[0]);case 'int':{const v=parseInt(a[0],10);if(isNaN(v))throw kerr(`"${a[0]}" sayıya çevrilemez.`,ln);return v}
      case 'abs':return Math.abs(num(a[0],ln));case 'min':return Math.min(...(Array.isArray(a[0])?a[0]:a));case 'max':return Math.max(...(Array.isArray(a[0])?a[0]:a));
      case 'sum':return (a[0]||[]).reduce((s,x)=>s+num(x,ln),0);case 'round':return Math.round(num(a[0],ln));
    }}else{switch(name){
      case 'pinMode':modes[a[0]]=a[1];emit({mode:a[0]});return null;
      case 'digitalWrite':{const p=a[0];if(typeof a[1]==='string')throw kerr('digitalWrite yalnızca HIGH ya da LOW alır.',ln);const v=truthy(a[1])?1:0;pins[p]=v;emit({pin:p,v});return null}
      case 'digitalRead':return sensor>0?1:0;
      case 'analogRead':return Math.round(sensor);
      case 'analogWrite':{const p=a[0],v=Math.max(0,Math.min(255,num(a[1],ln)));pins[p]=v/255;emit({pin:p,v:v/255});return null}
      case 'delay':emit({delay:Math.max(0,num(a[0],ln,'delay'))});return null;
      case 'tone':emit({tone:num(a[1],ln)});return null;case 'noTone':emit({tone:0});return null;
      case 'map':{const [x,a1,b1,c1,d1]=a.map(v=>num(v,ln));return Math.trunc((x-a1)*(d1-c1)/(b1-a1)+c1)}
      case 'constrain':return Math.max(a[1],Math.min(a[2],a[0]));case 'abs':return Math.abs(a[0]);case 'min':return Math.min(a[0],a[1]);case 'max':return Math.max(a[0],a[1]);
    }}
    return undefined};
  const ev=(e,S)=>{switch(e.k){
    case 'n':case 's':return e.v;
    case 'l':return e.it.map(x=>ev(x,S));
    case 'v':return look(e.name,S,e.ln);
    case 'u':{const v=ev(e.a,S);return e.op==='!'?!truthy(v):-num(v,e.ln)}
    case 'b':{if(e.op==='and'||e.op==='&&'){const l=ev(e.l,S);return truthy(l)?(lang==='py'?ev(e.r,S):truthy(ev(e.r,S))):(lang==='py'?l:false)}
      if(e.op==='or'||e.op==='||'){const l=ev(e.l,S);return truthy(l)?(lang==='py'?l:true):(lang==='py'?ev(e.r,S):truthy(ev(e.r,S)))}
      return bin(e.op,ev(e.l,S),ev(e.r,S),e.ln)}
    case 'i':{const o=ev(e.o,S);return o[idx(o,ev(e.i,S),e.ln)]}
    case 'a':throw kerr(`«${e.name}» tek başına kullanılamaz, parantez gerekir.`,e.ln);
    case 'c':{const a=e.a.map(x=>ev(x,S));
      if(e.f.k==='a'){const nm=e.f.name,on=e.f.o;
        if(on.k==='v'&&on.name==='Serial'&&lang==='ino'){if(nm==='println'){print(a.length?inoStr(a[0]):'');return null}if(nm==='print'){out[out.length-1]+=inoStr(a[0]);emit({out:out.filter((x,i)=>i<out.length-1||x).slice()});return null}return null}
        if(on.k==='v'&&servos.has(on.name)){if(nm==='write'){const v=Math.max(0,Math.min(180,num(a[0],e.ln)));emit({servo:v});return null}return null}
        const o=ev(on,S);
        if(Array.isArray(o)){if(nm==='append'){o.push(a[0]);return null}if(nm==='pop'){if(!o.length)throw kerr('Boş listeden eleman alınamaz.',e.ln);return o.pop()}if(nm==='count')return o.filter(x=>x===a[0]).length;if(nm==='index'){const k=o.indexOf(a[0]);if(k<0)throw kerr(`${pyStr(a[0],true)} listede yok.`,e.ln);return k}}
        if(typeof o==='string'){if(nm==='upper')return o.toLocaleUpperCase('tr');if(nm==='lower')return o.toLocaleLowerCase('tr')}
        throw kerr(`«.${nm}()» burada kullanılamaz.`,e.ln)}
      if(e.f.k!=='v')throw kerr('Bu bir fonksiyon değil.',e.ln);
      const nm=e.f.name,user=(S&&S.has(nm)?S.get(nm):null)||G.get(nm)||fns[nm];
      if(user&&user.k==='def')return call(user,a,e.ln);
      const r=builtin(nm,a,e.ln);if(r!==undefined)return r;
      throw kerr(`«${nm}» diye bir komut yok.`,e.ln)}
  }throw kerr('Anlaşılmayan ifade.',e.ln)};
  const assign=(st,S)=>{const v=ev(st.e,S),tg=st.tg;
    const cur=()=>ev(tg,S);
    const val=st.op==='='?v:bin(st.op[0],cur(),v,st.ln);
    if(tg.k==='v'){const nm=tg.name;
      if(lang==='ino'&&S&&!st.decl&&!S.has(nm)&&G.has(nm))G.set(nm,val);
      else if(S)S.set(nm,val);else G.set(nm,val)}
    else{const o=ev(tg.o,S);o[idx(o,ev(tg.i,S),st.ln)]=val}
    snap()};
  const block=(b,S)=>{for(const st of b)exec(st,S)};
  const exec=(st,S)=>{
    switch(st.k){
      case 'set':step(st.ln);assign(st,S);return;
      case 'ex':step(st.ln);ev(st.e,S);return;
      case 'pass':step(st.ln);return;
      case 'blk':block(st.b,S);return;
      case 'def':step(st.ln);G.set(st.name,st);return;
      case 'ret':step(st.ln);throw new Ret(st.e?ev(st.e,S):null);
      case 'brk':step(st.ln);throw new Brk();
      case 'if':step(st.ln);if(truthy(ev(st.c,S)))block(st.body,S);else if(st.els){if(st.elsLn!=null)step(st.elsLn);block(st.els,S)}return;
      case 'while':for(;;){step(st.ln);if(!truthy(ev(st.c,S)))return;try{block(st.body,S)}catch(e){if(e instanceof Brk)return;throw e}}
      case 'for':{step(st.ln);const it=ev(st.it,S);const arr=Array.isArray(it)?it.slice():typeof it==='string'?[...it]:null;if(!arr)throw kerr('for ile bir liste ya da range(...) dolaşılır.',st.ln);
        for(let k=0;k<arr.length;k++){if(k)step(st.ln);if(S)S.set(st.v,arr[k]);else G.set(st.v,arr[k]);snap();try{block(st.body,S)}catch(e){if(e instanceof Brk)return;throw e}}return}
      case 'cfor':{if(st.a)exec(st.a,S);for(;;){step(st.ln);if(!truthy(ev(st.c,S)))return;try{block(st.body,S)}catch(e){if(e instanceof Brk)return;throw e}if(st.s)exec(st.s,S)}}
    }throw kerr('Anlaşılmayan satır.',st.ln)};
  let err=null;
  try{
    if(lang==='py'){block(parsePy(src),null)}
    else{const A=parseIno(src);fns=A.fns;servos=A.servos;block(A.glob,null);
      if(!fns.loop&&!fns.setup)throw kerr('Arduino programında void setup() ve void loop() olmalı.',0);
      if(fns.setup){emit({phase:'setup'});call(fns.setup,[],fns.setup.ln)}
      if(fns.loop)for(let k=0;k<(opt.dongu||3);k++){emit({phase:'loop',n:k+1});call(fns.loop,[],fns.loop.ln)}}
  }catch(e){if(e instanceof KErr)err={m:e.message,ln:e.ln};else if(e instanceof Ret||e instanceof Brk)err=null;else err={m:'Program beklenmedik bir yerde durdu.',ln:0}}
  return {tr,out:out[out.length-1]===''?out.slice(0,-1):out,pins,modes,err,vars:G}}

/* Sonucu hedefle karşılaştır */
function judge(R,h){if(R.err)return {ok:false,why:`${R.err.ln+1}. satırda hata: ${R.err.m}`};
  h=h||{};const tr=R.tr;
  if(h.cikti){const want=h.cikti.map(String),got=R.out.map(s=>s.trim());
    if(want.length!==got.length||want.some((w,i)=>w.trim()!==got[i])){
      const k=want.findIndex((w,i)=>w.trim()!==got[i]);
      return {ok:false,why:got.length!==want.length&&(k<0||k>=got.length)?`Ekranda ${want.length} satır olmalıydı, ${got.length} satır çıktı.`:`Ekranda «${want[k]==null?'hiçbir şey':want[k]}» görünmeliydi, «${got[k]==null?'hiçbir şey':got[k]}» göründü.`}}}
  if(h.yan)for(const p in h.yan){let n=0,last=0;tr.forEach(e=>{if(e.pin==p){if(e.v>0&&!last)n++;last=e.v>0?1:0}});if(n!==h.yan[p])return {ok:false,why:`${p}. pindeki LED ${h.yan[p]} kez yanmalıydı, ${n} kez yandı.`}}
  if(h.son)for(const p in h.son){const v=R.pins[p]>0?1:0;if(v!==(h.son[p]?1:0))return {ok:false,why:`Sonunda ${p}. pindeki LED ${h.son[p]?'yanık':'sönük'} olmalıydı.`}}
  if(h.servo!=null){let s=null;tr.forEach(e=>{if(e.servo!=null)s=e.servo});if(s!==h.servo)return {ok:false,why:`Servo kol ${h.servo}° olmalıydı, ${s==null?'hiç dönmedi':s+'° oldu'}.`}}
  if(h.ses!=null){const n=tr.filter(e=>e.tone>0).length;if(n!==h.ses)return {ok:false,why:`Zil ${h.ses} kez ötmeliydi, ${n} kez öttü.`}}
  if(h.kutu)for(const k in h.kutu){if(!R.vars.has(k))return {ok:false,why:`«${k}» kutusu hiç oluşmadı.`};const v=R.vars.get(k);if(pyStr(v,true)!==pyStr(h.kutu[k],true))return {ok:false,why:`Sonunda ${k} kutusunda ${pyStr(h.kutu[k],true)} olmalıydı, ${pyStr(v,true)} oldu.`}}
  return {ok:true}}

/* ===================== 6) Görünüm ===================== */
const PYK=/\b(def|for|in|range|if|elif|else|while|return|print|len|and|or|not|True|False|None|append|str|int|pass|break)\b/g;
const INK=/\b(void|int|float|long|bool|boolean|byte|String|const|unsigned|if|else|for|while|return|setup|loop|pinMode|digitalWrite|digitalRead|analogRead|analogWrite|delay|tone|noTone|map|Serial|println|print|begin|write|attach|Servo|HIGH|LOW|OUTPUT|INPUT|LED_BUILTIN|A0|A1|true|false)\b/g;
const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
function hlLine(s,lang){
  /* yorum, yazı, sayı, anahtar kelime: tek geçişte */
  const re=lang==='py'?/(#.*$)|("[^"]*"|'[^']*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g:/(\/\/.*$)|("[^"]*"|'[^']*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g;
  const K=lang==='py'?PYK:INK;let o='',last=0,m;
  while((m=re.exec(s))){o+=e(s.slice(last,m.index));last=re.lastIndex;
    if(m[1])o+=`<span class="kc">${e(m[1])}</span>`;else if(m[2])o+=`<span class="ks">${e(m[2])}</span>`;else if(m[3])o+=`<span class="kn">${e(m[3])}</span>`;
    else{K.lastIndex=0;o+=K.test(m[4])?`<span class="kk">${e(m[4])}</span>`:e(m[4])}}
  return o+e(s.slice(last))}

/* Arduino kartı ve bağlı parçalar */
const PINX=p=>{const order=[13,12,11,10,9,8,7,6,5,4,3,2];const i=order.indexOf(+p);return 96+(i<0?6:i)*17};
function boardSvg(st){const used=st.used,leds=used.filter(p=>!st.servoPin||p!==st.servoPin);
  let s=`<svg viewBox="0 0 360 190" class="kd-board" aria-hidden="true">`;
  s+=`<rect x="70" y="22" width="230" height="118" rx="12" fill="#1F6E8C" stroke="${C.ink||'#2F2E24'}" stroke-width="3"/><rect x="58" y="44" width="26" height="30" rx="3" fill="#B8BDC2" stroke="#2F2E24" stroke-width="2"/><rect x="62" y="96" width="22" height="26" rx="3" fill="#2F2E24"/>`;
  s+=`<rect x="160" y="70" width="70" height="34" rx="3" fill="#2F2E24"/><text x="195" y="92" text-anchor="middle" font-size="10" font-weight="800" fill="#9FD3E6">ARDUINO</text>`;
  for(let i=0;i<12;i++)s+=`<rect x="${92+i*17}" y="26" width="9" height="9" fill="#2F2E24"/>`;
  s+=`<circle cx="112" cy="58" r="5" class="kd-l13 ${st.pins[13]>0?'on':''}" fill="${st.pins[13]>0?'#FFD23F':'#7A6A3A'}"/><text x="112" y="76" text-anchor="middle" font-size="8" fill="#DDEFF5">L</text>`;
  s+=`<circle cx="276" cy="40" r="4" fill="${st.run?'#7CE07C':'#3E5F3E'}"/><text x="276" y="56" text-anchor="middle" font-size="8" fill="#DDEFF5">ON</text>`;
  const RK={kirmizi:'#E53935',yesil:'#43A047',sari:'#FDD835',mavi:'#1E88E5'};
  leds.forEach((p,k)=>{const x=PINX(p),b=st.pins[p]||0,col=RK[(st.renk||{})[p]]||['#E53935','#43A047','#FDD835','#1E88E5'][k%4];
    s+=`<path d="M${x+4} 26V${4}H${x+4}" stroke="#2F2E24" stroke-width="2"/>`;
    s+=`<g transform="translate(${x+4} ${150})"><path d="M0 -118V-24" stroke="#C0392B" stroke-width="2.5" fill="none"/>${b>0?`<circle r="${16+b*8}" fill="${col}" opacity="${.25+b*.25}" class="kd-glow"/>`:''}<path d="M-9 -2V-14A9 9 0 0 1 9 -14V-2Z" fill="${b>0?col:'#D9D2C4'}" stroke="#2F2E24" stroke-width="2"/><rect x="-11" y="-3" width="22" height="5" rx="2" fill="${b>0?col:'#C9C1B0'}" stroke="#2F2E24" stroke-width="1.5"/><text y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#6B604A">${p}</text></g>`});
  if(st.hasTone){const on=st.tone>0;s+=`<g transform="translate(332 120)"><circle r="16" fill="#2F2E24"/><circle r="6" fill="#555"/>${on?'<path class="kd-wave" d="M20 -10q8 10 0 20M26 -16q12 16 0 32" stroke="#D9822B" stroke-width="3" fill="none" stroke-linecap="round"/>':''}<text y="32" text-anchor="middle" font-size="10" font-weight="800" fill="#6B604A">zil</text></g>`}
  if(st.hasServo){const a=st.servo==null?90:st.servo;s+=`<g transform="translate(34 150)"><rect x="-22" y="-14" width="44" height="28" rx="5" fill="#2F6FB0" stroke="#2F2E24" stroke-width="2"/><g style="transform:rotate(${-a}deg);transition:transform .45s cubic-bezier(.3,1.4,.5,1)"><rect x="0" y="-4" width="34" height="8" rx="4" fill="#FBF6EA" stroke="#2F2E24" stroke-width="2"/></g><circle r="5" fill="#FBF6EA" stroke="#2F2E24" stroke-width="2"/><text y="30" text-anchor="middle" font-size="10" font-weight="800" fill="#6B604A">servo ${a}°</text></g>`}
  if(st.phase)s+=`<text x="185" y="132" text-anchor="middle" font-size="11" font-weight="800" fill="#DDEFF5">${st.phase==='setup'?'setup()':'loop() · '+st.n+'. tur'}</text>`;
  return s+'</svg>'}

/* Stil: yalnız bir kez */
(function(){if(document.getElementById('kd-css'))return;const st=document.createElement('style');st.id='kd-css';st.textContent=`
.kd{display:grid;gap:12px;min-width:0}
.kd-ed{border-radius:12px;overflow:hidden;border:2px solid #2F2E24;background:#23211B;box-shadow:0 4px 0 #2F2E24}
.kd-bar{display:flex;align-items:center;gap:6px;padding:7px 12px;background:#2F2E24;color:#CFC6B0;font:800 .78rem/1 var(--body);letter-spacing:.04em}
.kd-bar i{width:10px;height:10px;border-radius:50%;background:#E5735A}.kd-bar i+i{background:#E5B85A}.kd-bar i+i+i{background:#7CB65A;margin-right:6px}
.kd-code{margin:0;padding:8px 0;font:600 .95rem/1.55 var(--mono,ui-monospace,monospace);color:#F2E9D6;overflow-x:auto;counter-reset:kl}
.kd-l{display:block;position:relative;padding:1px 12px 1px 40px;white-space:pre;min-height:1.55em;transition:background-color .12s}
.kd-l>b{position:absolute;left:0;width:30px;text-align:right;color:#6E6754;font-weight:700}
.kd-l.on{background:rgba(217,130,43,.28)}.kd-l.on>b{color:#FFB35C}
.kd-l.on::before{content:"";position:absolute;left:31px;top:50%;margin-top:-6px;border:6px solid transparent;border-left:8px solid #FFB35C}
.kd-l.bad{background:rgba(229,57,53,.35)}
.kd-code .kk{color:#F2A65A;font-weight:800}.kd-code .ks{color:#A8D58A}.kd-code .kn{color:#8FC8F0}.kd-code .kc{color:#8C8470;font-style:italic}
.kd-slot{display:inline-grid;place-items:center;min-width:2.4em;margin:0 2px;padding:0 8px;border:2px dashed #FFB35C;border-radius:8px;background:rgba(255,179,92,.12);color:#FFD9A8;font:800 .95rem/1.35 var(--mono,ui-monospace,monospace);cursor:pointer;vertical-align:baseline;touch-action:manipulation}
.kd-slot.set{border-style:solid;background:#FFB35C;color:#2F2E24}.kd-slot.act{box-shadow:0 0 0 3px #FFE2BA;animation:kdAsk 1s ease-in-out infinite}
.kd-tray{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.kd-ch{min-width:64px;min-height:52px;padding:6px 16px;border:1px solid var(--line);border-bottom:4px solid var(--line);border-radius:12px;background:var(--raised);color:var(--ink);font:800 1.05rem/1.1 var(--mono,ui-monospace,monospace);cursor:pointer;touch-action:manipulation}
.kd-ch[aria-pressed="true"]{border-color:var(--terra);background:var(--terra-soft);color:var(--terra-ts);transform:translateY(-3px)}
.kd-ch:active{transform:translateY(2px)}
.kd-out{display:grid;gap:8px}
.kd-con{min-height:64px;max-height:180px;overflow:auto;padding:10px 12px;border-radius:10px;background:#111;color:#B8F5A8;font:700 .95rem/1.45 var(--mono,ui-monospace,monospace);white-space:pre-wrap;border:2px solid #2F2E24}
.kd-con:empty::before{content:"▶";color:#4F6B47}
.kd-con .new{animation:kdIn .3s ease both}
.kd-vars{display:flex;flex-wrap:wrap;gap:6px}
.kd-v{display:inline-flex;align-items:stretch;border:2px solid var(--line);border-radius:9px;overflow:hidden;font:800 .85rem/1 var(--mono,ui-monospace,monospace)}
.kd-v span{padding:6px 8px;background:var(--sand);color:var(--ink)}.kd-v b{padding:6px 9px;background:var(--raised);color:var(--terra)}
.kd-v.ch{border-color:var(--ember);animation:kdPop .35s ease}
.kd-bwrap{background:#FBF6EA;border:2px solid var(--line);border-radius:12px;padding:4px}
.kd-board{display:block;width:100%;height:auto}
.kd-board .kd-glow{animation:kdGlow .5s ease both}
.kd-board .kd-wave{animation:kdWave .3s ease-in-out infinite alternate}
.kd-sens{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;padding:8px 12px;border:1px solid var(--line);border-radius:12px;background:var(--raised);font-weight:800}
.kd-sens input{width:100%;accent-color:var(--terra);height:36px}
.kd-sens b{font:800 1.2rem/1 var(--display);color:var(--terra);min-width:3ch;text-align:right}
.kd-msg:empty{display:none}
.lock-ui .kd-slot,.lock-ui .kd-ch,.lock-ui .kd-sens input{pointer-events:none}
@keyframes kdAsk{50%{transform:translateY(-2px)}}
@keyframes kdIn{from{opacity:0;transform:translateY(4px)}}
@keyframes kdPop{40%{transform:scale(1.12)}}
@keyframes kdGlow{from{opacity:0}}
@keyframes kdWave{to{opacity:.3}}
@media (prefers-reduced-motion:reduce){.kd-slot.act,.kd-board .kd-wave{animation:none}}
`;document.head.appendChild(st)})();

const slp=ms=>new Promise(r=>setTimeout(r,ms));
const RM=()=>typeof reduce!=='undefined'&&reduce;
const snd=k=>{try{if(typeof sfx==='object'&&sfx[k])sfx[k]()}catch(_){}};
const beep=f=>{try{if(typeof seReady==='function'&&seReady()&&typeof seNote==='function')seNote({f:Math.max(120,Math.min(2000,f)),t:AC.currentTime,v:.06,d:.14,type:'square',lp:2600})}catch(_){}};

EXT.kod={btn:'Çalıştır',
 hint(ex){const t=String(ex.tip||'').split(/(?<=[.!?])\s+/)[0];return t||'Programı satır satır, kafandan çalıştır. Her satırda kutularda ne var, bir düşün.'},
 build(ex,c){const {el,o}=c,lang=ex.dil==='ino'?'ino':'py',src=String(ex.kod||''),sec=Array.isArray(ex.sec)?ex.sec.map(a=>(Array.isArray(a)?a:[]).map(String)):[];
  const nS=(src.match(/\{(\d)\}/g)||[]).length,pick=sec.map(()=>-1);let act=0;
  const sens=ex.sensor&&typeof ex.sensor==='object'?{ad:String(ex.sensor.ad||'Sensör'),min:+ex.sensor.min||0,max:ex.sensor.max==null?1023:+ex.sensor.max,v:ex.sensor.bas==null?0:+ex.sensor.bas}:null;
  /* boşlukları karıştır (doğru seçenek veride hep ilk olabilir) */
  const ord=sec.map(a=>{const r=a.map((_,i)=>i);for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r});
  const filled=()=>src.replace(/\{(\d)\}/g,(m,k)=>pick[+k]>=0?sec[+k][pick[+k]]:'0');
  const codeH=()=>src.split('\n').map((line,i)=>{let h='',last=0;line.replace(/\{(\d)\}/g,(m,k,at)=>{h+=hlLine(line.slice(last,at),lang);last=at+m.length;k=+k;
      h+=`<button type="button" class="kd-slot ${pick[k]>=0?'set':''} ${k===act&&nS>1?'act':''}" data-s="${k}" aria-label="${k+1}. boşluk">${pick[k]>=0?e(sec[k][pick[k]]):'?'}</button>`;return m});
    h+=hlLine(line.slice(last),lang);return `<span class="kd-l" data-l="${i}"><b>${i+1}</b>${h||' '}</span>`}).join('');
  const usesSerial=/Serial\s*\.\s*print/.test(src),usesTone=/\btone\s*\(/.test(src),servoM=/\bServo\b/.test(src);
  el.innerHTML=c.qHead(Object.assign({},ex,{code:null}),c.top)+`<div class="kd">
    <div class="kd-ed"><div class="kd-bar"><i></i><i></i><i></i>${lang==='py'?'program.py':'robot.ino'}</div><pre class="kd-code"></pre></div>
    ${nS?`<div class="kd-tray" role="group" aria-label="Seçenekler"></div>`:''}
    ${sens?`<label class="kd-sens"><span>${e(sens.ad)}</span><input type="range" min="${sens.min}" max="${sens.max}" value="${sens.v}"><b>${sens.v}</b></label>`:''}
    <div class="kd-out">${lang==='py'?`<div class="kd-con" aria-live="polite"></div><div class="kd-vars"></div>`:`<div class="kd-bwrap"></div>${usesSerial?'<div class="kd-con" aria-live="polite"></div>':''}`}</div>
    <div class="kd-msg" aria-live="polite"></div></div>`;
  const code=$('.kd-code',el),tray=$('.kd-tray',el),con=$('.kd-con',el),vars=$('.kd-vars',el),bw=$('.kd-bwrap',el);
  const usedPins=()=>{const s=new Set();filled().replace(/(?:digitalWrite|pinMode|analogWrite)\s*\(\s*(\d+)/g,(m,p)=>{s.add(+p);return m});
    const consts={};filled().replace(/int\s+(\w+)\s*=\s*(\d+)\s*;/g,(m,n,v)=>{consts[n]=+v;return m});
    filled().replace(/(?:digitalWrite|pinMode|analogWrite)\s*\(\s*([A-Za-z_]\w*)/g,(m,n)=>{if(n==='LED_BUILTIN')s.add(13);else if(consts[n]!=null)s.add(consts[n]);return m});
    return [...s].filter(p=>p>=2&&p<=13).sort((x,y)=>y-x).slice(0,4)};
  const BS={pins:{},used:[],hasTone:usesTone,hasServo:servoM,servo:null,tone:0,run:false,renk:ex.renk&&typeof ex.renk==='object'?ex.renk:{}};
  const drawBoard=()=>{if(bw){BS.used=usedPins();bw.innerHTML=boardSvg(BS)}};
  const drawTray=()=>{if(!tray)return;const k=act;tray.innerHTML=(ord[k]||[]).map((i,n)=>`<button type="button" class="kd-ch" data-c="${i}" aria-pressed="${pick[k]===i}">${e(sec[k][i])}</button>`).join('')};
  const draw=()=>{code.innerHTML=codeH();drawTray();drawBoard();c.ch()};
  el.addEventListener('click',ev=>{if(o.done||o.busy)return;const s=ev.target.closest('.kd-slot'),ch=ev.target.closest('.kd-ch');
    if(s){act=+s.dataset.s;snd('tap');draw();return}
    if(ch){pick[act]=+ch.dataset.c;snd('tap');const nx=pick.findIndex(v=>v<0);if(nx>=0)act=nx;draw();c.autoCheck&&pick.every(v=>v>=0)&&nS===1&&c.autoCheck()}});
  if(sens){const r=$('.kd-sens input',el);r.addEventListener('input',()=>{sens.v=+r.value;$('.kd-sens b',el).textContent=r.value})}
  o.key=k=>{const n=+k;const a=ord[act]||[];if(n>=1&&n<=a.length){pick[act]=a[n-1];const nx=pick.findIndex(v=>v<0);if(nx>=0)act=nx;draw()}};
  o.speech=(typeof qTxt==='function'?qTxt(ex):ex.q);
  o.ready=()=>pick.every(v=>v>=0);
  draw();
  o.check=async()=>{o.busy=true;o.done=true;
    const src=filled(),dongu=Math.max(1,Math.min(6,+ex.dongu||3)),R=run(src,lang,{sensor:sens?sens.v:0,dongu});
    /* Sensörlü koşulun bir tek anlık ölçüme uyması yetmez; farklı ölçümlerde de sonucu doğrula.
       Görsel oynatma hâlâ öğrencinin seçtiği sensör değerini kullanır. */
    const senaryolar=Array.isArray(ex.hedef&&ex.hedef.senaryolar)?ex.hedef.senaryolar:[];
    let J=senaryolar.length?(R.err?judge(R,{}):{ok:true}):judge(R,ex.hedef);
    if(J.ok&&senaryolar.length){for(const h of senaryolar){const check=judge(run(src,lang,{sensor:+h.sensor,dongu}),h);if(!check.ok){J={ok:false,why:'Sensör '+h.sensor+' iken: '+check.why};break}}}

    /* izi oynat */
    const L=$$('.kd-l',el),lines=R.tr.filter(t=>t.ln!=null).length||1;
    const stepMs=RM()?40:Math.max(70,Math.min(360,5600/lines)),dScale=RM()?0:Math.max(.12,Math.min(.6,2600/Math.max(1,R.tr.reduce((s,t)=>s+(t.delay||0),0))));
    let prevVars={};BS.run=true;BS.pins={};drawBoard();
    const mark=ln=>L.forEach((x,i)=>x.classList.toggle('on',i===ln));
    for(const t of R.tr){if(!el.isConnected)return;
      if(t.ln!=null){mark(t.ln);await slp(stepMs)}
      else if(t.out){if(con){con.innerHTML=t.out.map((s,i)=>`<div${i===t.out.length-1?' class="new"':''}>${e(s)||'&nbsp;'}</div>`).join('');con.scrollTop=con.scrollHeight}snd('tick')}
      else if(t.vars&&vars){vars.innerHTML=Object.keys(t.vars).map(k=>`<span class="kd-v${prevVars[k]!==t.vars[k]?' ch':''}"><span>${e(k)}</span><b>${e(t.vars[k].length>24?t.vars[k].slice(0,22)+'…':t.vars[k])}</b></span>`).join('');prevVars=t.vars}
      else if(t.pin!=null){BS.pins[t.pin]=t.v;drawBoard();if(t.v>0)snd('tick')}
      else if(t.delay!=null){await slp(Math.min(900,t.delay*dScale))}
      else if(t.servo!=null){BS.servo=t.servo;drawBoard();await slp(RM()?0:260)}
      else if(t.tone!=null){BS.tone=t.tone;drawBoard();if(t.tone>0)beep(t.tone)}
      else if(t.phase){BS.phase=t.phase;BS.n=t.n;drawBoard()}}
    mark(-1);BS.run=false;BS.phase=null;drawBoard();
    if(R.err&&L[R.err.ln])L[R.err.ln].classList.add('bad');
    const msg=$('.kd-msg',el);
    if(J.ok){snd('ok')}
    msg.innerHTML=`<div class="xk-say">${typeof anka==='function'?anka(J.ok?'cheer':'think',70,undefined,'act-enter'):''}<div class="bubble"><b>${J.ok?'Program çalıştı!':R.err?'Program durdu':'Sonuç farklı çıktı'}</b>${e(J.ok?(ex.son||'Tam istediğimiz gibi.'):J.why)}</div></div>`;
    o.busy=false;
    return {ok:J.ok,ans:J.ok?'':J.why,tip:ex.tip}};
 }};
/* Testler ve icerik denetimi için */
Object.defineProperty(EXT.kod,'_t',{value:{run,judge,lex,parsePy,parseIno},enumerable:false});
})();
