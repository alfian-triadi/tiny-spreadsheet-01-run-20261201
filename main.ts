import{mkdirSync as k,readdirSync as d,readFileSync as f,writeFileSync as w}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',D='#DIV/0!',V='#VALUE!',R='#REF!',N='#NAME?',A='#N/A',U='#NUM!',C='#CIRC!',EP=-25569,fl=Math.floor,Y='TRUE',Z='FALSE';
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let RF;
function parse(s){RF=[];const t=[];let m;for(T.lastIndex=0;(m=T.exec(s));)t.push(m);let i=0;const o=v=>t[i]?.[5]===v;
const B=(n,p)=>()=>{let a=n();while(p.includes(t[i]?.[5]))a=[5,t[i++][5],a,n()];return a};
const P=()=>{const u=t[i++];
if(u[1])return[0,+u[1]];
if(u[2])return[0,u[2].slice(1,-1).replaceAll('""','"')];
if(u[3]){const[a,b=a]=u[3].replace(/\$/g,'').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]),g=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])],e=a===b;RF.push([g,e]);return[1,g,e]}
if(u[4]){const x=u[4].toUpperCase(),a=[];if(!o('('))return x==Y?[0,true]:x==Z?[0,false]:[6];for(i++;!o(')');o(',')&&i++)a.push(M());i++;return[2,x,a]}
const e=M();i++;return e};
const Q=()=>{let a=o('-')||o('+')?[3,t[i++][5],Q()]:P();for(;o('%');i++)a=[4,a];return a};
const M=B(B(B(B(B(Q,'^'),'*/'),'+-'),'&'),'<>=<=');
return M()}
function wb(t){const c=new Map(),o=[],Fm=[];
for(const l of t.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),x={c:r.charCodeAt(0)-64,r:+r.slice(1)};
if(s[0]=='='){x.f=1;x.a=parse(s.slice(1));x.q=RF;o.push([r,x.c,x.r]);Fm.push(x)}else x.v=s[0]=="'"?s.slice(1):s==Y?true:s==Z?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
c.set(x.r*32+x.c,x)}
for(const f of Fm){const s=[];for(const[g,n]of f.q){if(n){const y=c.get(g[1]*32+g[0]);if(y&&y.f)s.push(y)}else s.push(...Fm.filter(y=>y.c>=g[0]&&y.c<=g[2]&&y.r>=g[1]&&y.r<=g[3]))}f.d=s}
for(const f of Fm){const s=new Set();(function d(x){for(const y of x.d){if(y===f)f.i=1;else if(!s.has(y))s.add(y),d(y)}})(f)}
const get=(a,b)=>{const x=c.get(b*32+a);if(!x||!x.f)return x?.v??null;if(x.i)return{e:C};return('v'in x)?x.v:x.v=ev(x.a)??0};
const fin=x=>Number.isFinite(x)?x:{e:U};
const NR=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)$/;
const toN=v=>typeof v=='number'?v:v===null?0:v?.e?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:{e:V})(NR.exec(v.trim()));
const toT=v=>typeof v=='string'?v:v===null?'':v?.e?v:typeof v=='boolean'?v?Y:Z:String(Number(v.toPrecision(15))||0);
const toB=v=>typeof v=='boolean'?v:v?.e?v:v===null?false:typeof v=='number'?v!==0:(u=>u==Y?true:u==Z?false:{e:V})(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(a,b)=>a===null?typeof b=='number'?0:typeof b=='string'?'':false:a;
const ord=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return+a<+b?-1:+a>+b?1:0};
const rc=n=>n[0]==1?n[1]:null;
const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let a=q[0];a<=q[2];a++)o.push(get(a,r));return o};
const wh=v=>v?.e?v:Math.trunc(v);
const ck=(a,l,h)=>a.length<l||a.length>h;
const W=(f,l,h)=>a=>ck(a,l,h)?{e:V}:f(a);
const nm=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of al(q)){if(v?.e)return v;if(typeof v=='number')o.push(v)}}else{const v=toN(ev(n));if(v?.e)return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||x?.e||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const ag=(a,k)=>{const x=nm(a);if(x?.e)return x;if(k==1&&!x.length)return{e:D};let s=0,m=x.length?x[0]:0;for(const v of x){s+=v;if(k>1&&(k==2?v<m:v>m))m=v}return k==0?fin(s):k==1?fin(s/x.length):m};
function sd(a,l){if(ck(a,1,2))return{e:V};const t=toT(ev(a[0]));if(t?.e)return t;const n=a.length==2?wh(toN(ev(a[1]))):1;if(n?.e)return n;if(n<0)return{e:V};return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){if(ck(a,1,1))return{e:V};let n=toN(ev(a[0]));if(n?.e)return n;n=fl(n);if(n<61||n>2958465)return{e:U};const d=new Date((n+EP)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const G={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of al(q))if(typeof v=='number')n++}else{const v=ev(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&!toN(v).e)n++}}return n},
IF:W(a=>{const x=toB(ev(a[0]));if(x?.e)return x;return x?ev(a[1]):a.length==3?ev(a[2]):false},2,3),
VLOOKUP:W(a=>{const v=ev(a[0]);if(v?.e)return v;if(v===null)return{e:A};const q=rc(a[1]);if(!q)return{e:V};const x=wh(toN(ev(a[2])));if(x?.e)return x;const p=a.length==4?toB(ev(a[3])):true;if(p?.e)return p;if(x<1)return{e:V};if(x>q[2]-q[0]+1)return{e:R};const k=lk(v,al([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?{e:A}:get(q[0]+x-1,q[1]+k)},3,4),
INDEX:W(a=>{const q=rc(a[0]);if(!q)return{e:V};let r=wh(toN(ev(a[1])));if(r?.e)return r;let y=a.length==3?wh(toN(ev(a[2]))):1;if(y?.e)return y;if(a.length<3&&q[1]==q[3]&&q[2]>q[0]){y=r;r=1}if(r<1||y<1)return{e:V};if(r>q[3]-q[1]+1||y>q[2]-q[0]+1)return{e:R};return get(q[0]+y-1,q[1]+r-1)},2,3),
MATCH:W(a=>{const v=ev(a[0]);if(v?.e)return v;if(v===null)return{e:A};const q=rc(a[1]);if(!q)return{e:V};let t=a.length==3?wh(toN(ev(a[2]))):1;if(t?.e)return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return{e:A};const k=lk(v,al(q),t);return k<0?{e:A}:k+1},2,3),
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?al(q):[ev(n)]){const t=toT(v);if(t?.e)return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:W(a=>{const t=toT(ev(a[0]));return t?.e?t:t.length},1,1),
DATE:W(a=>{const p=a.map(n=>wh(toN(ev(n))));for(const x of p)if(x?.e)return x;if(p[0]<1900||p[0]>9999)return{e:U};const M=p[0]*12+p[1]-1,yy=fl(M/12),q=new Date(0);q.setUTCFullYear(yy,M-yy*12,p[2]);const s=q.getTime()/864e5-EP;return s>=61&&s<=2958465?s:{e:U}},3,3),
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];
if(k==0)return n[1];
if(k==1)return n[2]?get(n[1][0],n[1][1]):{e:V};
if(k==6)return{e:N};
if(k==3){const v=ev(n[2]),x=n[1]=='+'?v:toN(v);return x?.e?x:n[1]=='+'?v:x==0?0:-x}
if(k==4){const x=toN(ev(n[1]));return x?.e?x:x/100}
if(k==2)return Object.hasOwn(G,n[1])?G[n[1]](n[2]):{e:N};
const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op=='&'){const s=toT(a);if(s?.e)return s;const t=toT(b);return t?.e?t:s+t}
if('<=>'.includes(op[0])){if(a?.e)return a;if(b?.e)return b;const o=ord(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=toN(a);if(x?.e)return x;const y=toN(b);if(y?.e)return y;
if(op=='+')return fin(x+y);if(op=='-')return fin(x-y);if(op=='*')return fin(x*y);
if(op=='/')return y==0?{e:D}:fin(x/y);
if(x==0&&y==0)return{e:U};if(x==0&&y<0)return{e:D};
const p=Math.pow(x,y);return Number.isNaN(p)?{e:U}:fin(p)}
const fm=v=>v?.e?v.e:typeof v=='boolean'?v?Y:Z:typeof v=='string'?JSON.stringify(v):String(v||0);
return o.map(([s,a,b])=>s+'\t'+fm(get(a,b))+'\n').join('')}
for(const id of d(I).sort()){k(O+'/'+id,{recursive:true});w(O+'/'+id+'/values.txt',wb(f(I+'/'+id+'/workbook.txt','utf8')))}
