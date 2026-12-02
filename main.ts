import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const RX=/(\d+\.?\d*)|"((?:[^"]|"")*)"|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),])/y;
const NC=/^-?\d+(?:\.\d+)?$/;
const aj=s=>{s=s.replace(/\$/g,'');return[s.charCodeAt(0)-64,+s.slice(1)]};
const P={'=':2,'<>':2,'<':2,'>':2,'<=':2,'>=':2,'&':3,'+':4,'-':4,'*':5,'/':5,'^':6};
const[D,V,R,M,A,U,C]='#DIV/0!,#VALUE!,#REF!,#NAME?,#N/A,#NUM!,#CIRC!'.split(',').map(e=>({e}));
const ao=v=>v&&v.e,an=r=>isFinite(r)?r:U,am=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const LO=61,HI=2958465,EP=Date.UTC(1899,11,30);
let Q=[],S;
const H=(v,k)=>{
if(typeof v==='number')return k===1?String(+v.toPrecision(15)):k===2?v!==0:v;
if(ao(v))return v;
if(v===null)return k===1?'':k===2?false:0;
if(typeof v==='boolean')return k===1?(v?'TRUE':'FALSE'):k===2?v:v?1:0;
if(k===1)return v;
if(k===2){const u=v.toUpperCase();return u==='TRUE'||u==='FALSE'?u==='TRUE':V}
const m=NT.exec(v);
return m===null?V:m[2]==='%'?+m[1]/100:+m[1]}
const num=x=>H(x,0),txt=x=>H(x,1),bool=x=>H(x,2);
const ak=x=>ao(x)?x:Math.trunc(x);
function J(a,b){
if(a===null||b===null){
if(a===null&&b===null)return 0;
const f=v=>typeof v==='number'?0:typeof v==='string'?'':false;
if(a===null)a=f(b);else b=f(a)}
const x=am(a),y=am(b);
if(x!==y)return x<y?-1:1;
if(x===1){a=a.toLowerCase();b=b.toLowerCase()}
return a<b?-1:a>b?1:0}
function B(s){const T=[];let i=0,m;
for(;i<s.length;){
if(s[i]===' '){i++;continue}
RX.lastIndex=i;m=RX.exec(s);
if(!m)throw 0;
i=RX.lastIndex;
if(m[1]!=null)T.push([0,+m[1]]);
else if(m[2]!=null)T.push([0,m[2].replaceAll('""','"')]);
else if(m[3]!=null){
const p=m[3].split(':'),a=aj(p[0]),b=p[1]?aj(p[1]):a;
T.push([p[1]?3:2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])])}
else T.push(m[4]?[4,m[4].toUpperCase()]:m[5])}
return T}
function j(s){const T=B(s);let p=0;Q=[];
const at=v=>T[p]===v,G=v=>{if(!at(v))throw 0;p++};
function F(m){
let a=at('-')||at('+')?[7,T[p++],F(9)]:E();
while(at('%')){p++;a=[8,a]}
while(P[T[p]]>=m){const o=T[p++];a=[10,o,a,F(P[o]+1)]}
return a}
function E(){
const t=T[p++];
if(t===undefined)throw 0;
if(typeof t==='string'){
if(t!=='(')throw 0;
const e=F(1);G(')');return e}
if(t[0]===4){
if(!at('('))return t[1]==='TRUE'?[0,true]:t[1]==='FALSE'?[0,false]:[6];
p++;const A=[];
while(!at(')')){A.push(F(1));at(',')&&p++}
G(')');return[9,t[1],A]}
t[0]!==0&&Q.push(t);
return t}
const t=F(1);
if(p<T.length)throw 0;
return t}
const K=e=>{
for(const f of e){const v=new Set,s=[f];let h=0;
while(s.length&&!h){const q=s.pop();
for(const x of q.q)for(const g of e)if(g.c>=x[1]&&g.c<=x[3]&&g.r>=x[2]&&g.r<=x[4]){
if(g===f)h=1;
else if(!v.has(g)){v.add(g);s.push(g)}}}
h&&(f.v=C)}};
const bx=x=>x[0]>1&&x[0]<4?x.slice(1,5):0;
const W=x=>{
const q=bx(x);
if(!q)return 0;
const L=[];
for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)L.push(S(c,r));
return L};
const Y=L=>{
const Z=[];
for(const a of L){
const c=W(a);
if(c){const e=c.find(ao);if(e)return e;Z.push(...c.filter(x=>typeof x==='number'))}
else{const y=num(g(a));if(ao(y))return y;Z.push(y)}}
return Z};
function aa(x,L,t){
let h=-1;
for(let k=0;k<L.length;k++){
const y=L[k];
if(y===null||ao(y)||am(y)!==am(x))continue;
const o=J(y,x);
if(t===0){if(o===0)return k}
else if(t===1?o<=0:o>=0)h=k;
else break}
return h}
const ac=(L,m)=>{
const Z=Y(L);
if(ao(Z))return Z;
if(!Z.length)return m===1?D:0;
return m===3?Math.max(...Z):m===2?Math.min(...Z):an(Z.reduce((x,y)=>x+y,0)/(m?Z.length:1))};
function ae(L,l){
const t=txt(g(L[0]));
if(ao(t))return t;
const k=L.length===2?ak(num(g(L[1]))):1;
if(ao(k))return k;
if(k<0)return V;
return l?t.slice(0,k):k===0?'':t.slice(-k)}
function af(L,k){
let x=num(g(L[0]));
if(ao(x))return x;
x=Math.floor(x);
if(x<LO||x>HI)return U;
const d=new Date(EP+x*864e5);
return k===0?d.getUTCFullYear():k===1?d.getUTCMonth()+1:d.getUTCDate()}
const fn={
SUM(L){return ac(L,0)},
AVERAGE(L){return ac(L,1)},
MIN(L){return ac(L,2)},
MAX(L){return ac(L,3)},
COUNT(L){
let n=0;
for(const a of L){
const z=W(a);
if(z){for(const y of z)typeof y==='number'&&n++;continue}
const y=g(a);
typeof y==='number'||typeof y==='boolean'||typeof y==='string'&&!ao(num(y))?n++:0}
return n},
IF(L){const c=bool(g(L[0]));return ao(c)?c:c?g(L[1]):L.length===3?g(L[2]):false},
VLOOKUP(L){
const v=g(L[0]),q=v===null?0:bx(L[1]);
if(!q)return ao(v)?v:v===null?A:V;
const k=ak(num(g(L[2]))),a=L.length===4?bool(g(L[3])):true;
if(ao(k))return k;
if(ao(a))return a;
if(k<1||k>q[2]-q[0]+1)return k<1?V:R;
const i=aa(v,W([3,q[0],q[1],q[0],q[3]]),a?1:0);
return i<0?A:S(q[0]+k-1,q[1]+i)},
INDEX(L){
const q=bx(L[0]);
if(!q)return V;
let r=ak(num(g(L[1])));
if(ao(r))return r;
let c=1;
if(L.length===3){c=ak(num(g(L[2])));if(ao(c))return c}
else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}
return r<1||c<1?V:r>q[3]-q[1]+1||c>q[2]-q[0]+1?R:S(q[0]+c-1,q[1]+r-1)},
MATCH(L){
const v=g(L[0]),q=v===null?0:bx(L[1]);
if(!q)return ao(v)?v:v===null?A:V;
let t=1;
if(L.length===3){const z=ak(num(g(L[2])));if(ao(z))return z;t=Math.sign(z)}
if(q[1]!==q[3]&&q[0]!==q[2])return A;
const i=aa(v,W(L[1]),t);
return i<0?A:i+1},
CONCAT(L){
let s='';
for(const a of L){const w=(W(a)||[g(a)]).map(txt),e=w.find(ao);
if(e)return e;
s+=w.join('')}
return s},
LEFT(L){return ae(L,1)},
RIGHT(L){return ae(L,0)},
LEN(L){const t=txt(g(L[0]));return ao(t)?t:t.length},
DATE(L){
const p=L.map(a=>ak(num(g(a)))),e=p.find(ao);
if(e)return e;
if(p[0]<1900||p[0]>9999)return U;
const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;
return s<LO||s>HI?U:s},
YEAR(L){return af(L,0)},
MONTH(L){return af(L,1)},
DAY(L){return af(L,2)}};
function g(x){
switch(x[0]){
case 0:return x[1];
case 2:return S(x[1],x[2]);
case 6:return M;
case 7:{const y=g(x[2]);if(x[1]==='+')return y;const z=num(y);return ao(z)?z:z||0?-z:0}
case 8:{const z=num(g(x[1]));return ao(z)?z:z/100}
case 9:{const f=fn[x[1]]||0;if(!f)return M;return f(x[2])}
case 10:{
const o=x[1],a=g(x[2]),b=g(x[3]);
if(o==='&'){const y=txt(a);if(ao(y))return y;const z=txt(b);return ao(z)?z:y+z}
if(ao(a))return a;
if(ao(b))return b;
if(!'+-*/^'.includes(o)){const c=J(a,b);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
const y=num(a),z=num(b);
if(ao(y))return y;
if(ao(z))return z;
if(o==='/')return z?an(y/z):D;
if(o!=='^')return an(o==='+'?y+z:o==='-'?y-z:y*z);
if(y===0)return z===0?U:z<0?D:0;
const w=Math.pow(y,z);
return Number.isNaN(w)?U:an(w)}}
return V}
function ag(t){
const cs=new Map,F=[];
for(const l of t.split('\n')){
if(!l)continue;
const[ref,c]=l.split('\t');
const x={ref,c:ref.charCodeAt(0)-64,r:+ref.slice(1),f:c[0]==='=',v:undefined};
if(x.f){try{x.t=j(c.slice(1));x.q=Q}catch(e){x.v=V;x.q=[]}}
else x.v=c[0]==="'"?c.slice(1):c==='TRUE'?!0:c==='FALSE'?!1:NC.test(c)?+c:c;
cs.set(x.r*32+x.c,x);
if(x.f)F.push(x)}
K(F);
S=(c,r)=>{
const x=cs.get(r*32+c);
if(!x)return null;
if(x.v!==undefined)return x.v;
try{const y=g(x.t);x.v=(y===null?0:y)??V}catch(e){x.v=V}
return x.v};
return F}
const fm=v=>ao(v)?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?v?'TRUE':'FALSE':''+(v??0);
for(const id of rd(I).sort()){
let t='';
try{t=rf(I+'/'+id+'/workbook.txt','utf8')}catch(e){continue}
const Z=ag(t).map(x=>x.ref+'\t'+fm(S(x.c,x.r)));
mk(O+'/'+id,{recursive:true});
wf(O+'/'+id+'/values.txt',Z.join('\n')+(Z.length?'\n':''))}
