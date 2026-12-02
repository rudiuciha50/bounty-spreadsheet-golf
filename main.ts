import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const LO=61,HI=2958465,EP=Date.UTC(1899,11,30);
const P={'=':2,'<>':2,'<':2,'>':2,'<=':2,'>=':2,'&':3,'+':4,'-':4,'*':5,'/':5,'^':6};
const X=/(\d+\.?\d*)|"((?:[^"]|"")*)"|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),])/y;
const N=/^-?\d+(?:\.\d+)?$/;
const[D,V,R,M,A,U,C]='#DIV/0!,#VALUE!,#REF!,#NAME?,#N/A,#NUM!,#CIRC!'.split(',').map(e=>({e}));
const v=u=>u&&u.e,f=u=>isFinite(u)?u:U;
const t2=u=>typeof u==='number'?0:typeof u==='string'?1:2;
const h=(u,n)=>{
if(typeof u==='number')return n===1?String(+u.toPrecision(15)):n===2?u!==0:u;
if(v(u))return u;
if(u===null)return n===1?'':n===2?false:0;
if(typeof u==='boolean')return n===1?(u?'TRUE':'FALSE'):n===2?u:u?1:0;
if(n===1)return u;
if(n===2){const a=u.toUpperCase();return a==='TRUE'||a==='FALSE'?a==='TRUE':V}
const a=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(u);
return a===null?V:a[2]==='%'?+a[1]/100:+a[1]};
const j=(a,b)=>{
if(a===null||b===null){
if(a===null&&b===null)return 0;
const q=u=>typeof u==='number'?0:typeof u==='string'?'':false;
if(a===null)a=q(b);else b=q(a)}
const c=t2(a),d=t2(b);
if(c!==d)return c<d?-1:1;
if(c===1){a=a.toLowerCase();b=b.toLowerCase()}
return a<b?-1:a>b?1:0};
const o=(q,a,b)=>{
if(q==='&'){const x=h(a,1);if(v(x))return x;const y=h(b,1);return v(y)?y:x+y}
if(P[q]===2){
if(v(a))return a;
if(v(b))return b;
const c=j(a,b);
return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[q]}
const x=h(a,0);
if(v(x))return x;
const y=h(b,0);
if(v(y))return y;
if(q==='/')return y?f(x/y):D;
if(q!=='^')return f(q==='+'?x+y:q==='-'?x-y:x*y);
if(x===0)return y===0?U:y<0?D:0;
const w=Math.pow(x,y);
return w!==w?U:f(w)};
let T,S,p;
const at=u=>T[p]===u;
const ad=u=>{u=u.replace(/\$+/g,'');return[u.charCodeAt(0)-64,+u.slice(1)]};
const bx=u=>u.slice(1,5);
const WB=c=>{const L=[];
for(let b=c[1];b<=c[3];b++)for(let d=c[0];d<=c[2];d++)L.push(S(d,b));
return L};
const W=u=>WB(bx(u));
const Y=L=>{const Z=[];
for(const a of L){const c=a.q;
if(c){const d=WB(bx(c)),e=d.find(v);if(e)return e;Z.push(...d.filter(u=>typeof u==='number'))}
else{const y=h(a(),0);if(v(y))return y;Z.push(y)}}
return Z};
const z=(L,md)=>{const d=Y(L);
if(v(d))return d;
if(!d.length)return md===1?D:0;
return md===3?Math.max(...d):md===2?Math.min(...d):f(d.reduce((a,b)=>a+b,0)/(md?d.length:1))};
const aa=(x,L,ty)=>{let g=-1;
for(let i=0;i<L.length;i++){const y=L[i];
if(y===null||v(y)||t2(y)!==t2(x))continue;
const q=j(y,x);
if(ty===0){if(q===0)return i}
else if(ty===1?q<=0:q>=0)g=i;
else break}
return g};
const ae=(L,l)=>{const n=L.length;
if(n<1||n>2)return V;
const a=h(L[0](),1);if(v(a))return a;
let b=1;
if(n===2){b=h(L[1](),0);if(v(b))return b;b=Math.trunc(b);if(b<0)return V}
return l?a.slice(0,b):b===0?'':a.slice(-b)};
const af=(L,k2)=>{if(L.length!==1)return V;
let a=h(L[0](),0);
if(v(a))return a;
a=Math.floor(a);
if(a<LO||a>HI)return U;
const d=new Date(EP+a*864e5);
return k2===0?d.getUTCFullYear():k2===1?d.getUTCMonth()+1:d.getUTCDate()};
const k={
SUM(a){return z(a,0)},AVERAGE(a){return z(a,1)},MIN(a){return z(a,2)},MAX(a){return z(a,3)},
COUNT(L){let n=0;
for(const a of L){const c=a.q;
if(c){for(const y of WB(bx(c)))if(typeof y==='number')n++}
else{const d=a();
if(typeof d==='number'||typeof d==='boolean'||typeof d==='string'&&!v(h(d,0)))n++}}
return n},
IF(L){const n=L.length;if(n<2||n>3)return V;
const a=h(L[0](),2);
if(v(a))return a;
return a?L[1]():n===3?L[2]():false},
VLOOKUP(L){const n=L.length;if(n<3||n>4)return V;
const a=L[0](),q=L[1].q;
if(!q)return v(a)?a:a===null?A:V;
const c=bx(q),b=Math.trunc(h(L[2](),0)),ap=n===4?h(L[3](),2):true;
if(v(b))return b;
if(v(ap))return ap;
if(b<1||b>c[2]-c[0]+1)return b<1?V:R;
const i=aa(a,WB([c[0],c[1],c[0],c[3]]),ap?1:0);
return i<0?A:S(c[0]+b-1,c[1]+i)},
INDEX(L){const n=L.length;if(n<2||n>3)return V;
const q=L[0].q;
if(!q)return V;
const c=bx(q);
let a=Math.trunc(h(L[1](),0));
if(v(a))return a;
let b=1;
if(n===3){b=Math.trunc(h(L[2](),0));if(v(b))return b}
else if(c[1]===c[3]&&c[2]>c[0]){b=a;a=1}
return a<1||b<1?V:a>c[3]-c[1]+1||b>c[2]-c[0]+1?R:S(c[0]+b-1,c[1]+a-1)},
MATCH(L){const n=L.length;if(n<2||n>3)return V;
const a=L[0](),q=L[1].q;
if(!q)return v(a)?a:a===null?A:V;
const c=bx(q);
let ty=1;
if(n===3){const d=Math.trunc(h(L[2](),0));if(v(d))return d;ty=Math.sign(d)}
if(c[1]!==c[3]&&c[0]!==c[2])return A;
const i=aa(a,WB(c),ty);
return i<0?A:i+1},
CONCAT(L){let s='';
for(const a of L){const d=(a.q?WB(bx(a.q)):[a()]).map(u=>h(u,1)),e=d.find(v);
if(e)return e;
s+=d.join('')}
return s},
LEFT(a){return ae(a,1)},RIGHT(a){return ae(a,0)},
LEN(L){if(L.length!==1)return V;
const a=h(L[0](),1);
return v(a)?a:a.length},
DATE(L){if(L.length!==3)return V;
const d=[0,1,2].map(i=>Math.trunc(h(L[i](),0))),e=d.find(v);
if(e)return e;
if(d[0]<1900||d[0]>9999)return U;
const a=(Date.UTC(d[0],d[1]-1,d[2])-EP)/864e5;
return a<LO||a>HI?U:a},
YEAR(a){return af(a,0)},MONTH(a){return af(a,1)},DAY(a){return af(a,2)}};
function Q(){const a=T[p++];
if(a===undefined)throw 0;
if(typeof a==='string'){
if(a!=='(')throw 0;
const b=G0();
if(!at(')'))throw 0;
p++;
return b}
if(a[0]===4){
if(!at('('))return()=>a[1]==='TRUE'?true:a[1]==='FALSE'?false:M;
p++;const b=[];
if(!at(')')){b.push(G0());while(at(',')){p++;b.push(G0())}}
if(!at(')'))throw 0;
p++;
const c=k[a[1]];
if(!c)return()=>M;
return()=>c(b)}
if(a[0]>1){const b=a[0]===3?()=>V:()=>S(a[1],a[2]);b.q=a;return b}
return()=>a[1]}
function G1(){const a=T[p];
if(a==='-'||a==='+'){p++;const b=G1();return a==='+'?b:()=>{const c=h(b(),0);return v(c)?c:c?-c:0}}
return Q()}
function G2(){let a=G1();
while(at('%')){p++;const b=a;a=()=>{const c=h(b(),0);return v(c)?c:c/100}}
return a}
const G3=(nx,lv)=>()=>{let a=nx();
while(P[T[p]]===lv){const q=T[p++],b=nx(),c=a;a=()=>o(q,c(),b())}
return a};
const G4=G3(G2,6),G5=G3(G4,5),G6=G3(G5,4),G7=G3(G6,3),G0=G3(G7,2);
function L1(s,qs){
T=[];p=0;let i=0,m;
for(;i<s.length;){
if(s[i]===' '){i++;continue}
X.lastIndex=i;m=X.exec(s);
if(!m)throw 0;
i=X.lastIndex;
if(m[1]!=null)T.push([0,+m[1]]);
else if(m[2]!=null)T.push([0,m[2].replaceAll('""','"')]);
else if(m[3]!=null){const b=m[3].split(':'),c=ad(b[0]),d=b[1]?ad(b[1]):c;
const e=[b[1]?3:2,Math.min(c[0],d[0]),Math.min(c[1],d[1]),Math.max(c[0],d[0]),Math.max(c[1],d[1])];
T.push(e);qs.push(e)}
else T.push(m[4]?[4,m[4].toUpperCase()]:m[5])}
const a=G0();
if(p<T.length)throw 0;
return a}
const K=e=>{
for(const a of e){const b=new Set,c=[a];let d=0;
while(c.length&&!d){const f2=c.pop();
for(const g of f2.q)for(const h2 of e)if(h2.c>=g[1]&&h2.c<=g[3]&&h2.r>=g[2]&&h2.r<=g[4]){
if(h2===a)d=1;
else if(!b.has(h2)){b.add(h2);c.push(h2)}}}
d&&(a.v=C)}};
const fm=u=>v(u)?u.e:typeof u==='string'?JSON.stringify(u):typeof u==='boolean'?u?'TRUE':'FALSE':''+(u??0);
for(const id of rd(I).sort()){
let txt='';
try{txt=rf(I+'/'+id+'/workbook.txt','utf8')}catch(e){continue}
const cs=new Map,F=[];
for(const l of txt.split('\n')){
if(!l)continue;
const[a,b]=l.split('\t');
const u={ref:a,c:a.charCodeAt(0)-64,r:+a.slice(1),f:b[0]==='=',v:undefined,q:[]};
if(u.f){try{u.t=L1(b.slice(1),u.q)}catch(e){u.v=V}}
else u.v=b[0]==="'"?b.slice(1):b==='TRUE'?!0:b==='FALSE'?!1:N.test(b)?+b:b;
cs.set(u.r*32+u.c,u);
if(u.f)F.push(u)}
K(F);
S=(c,rr)=>{const u=cs.get(rr*32+c);
if(!u)return null;
if(u.v!==undefined)return u.v;
try{const y=u.t();u.v=(y===null?0:y)??V}catch(e){u.v=V}
return u.v};
const Z=F.map(u=>u.ref+'\t'+fm(S(u.c,u.r)));
mk(O+'/'+id,{recursive:true});
wf(O+'/'+id+'/values.txt',Z.join('\n')+(Z.length?'\n':''))}
