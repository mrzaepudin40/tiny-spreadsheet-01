import fs from'node:fs';
const p=process.env,I=p.MAKEFUN_INPUT_DIR??'/input',O=p.MAKEFUN_OUTPUT_DIR??'/output';
const E=v=>v&&v.e,J=i=>({e:['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'][i]}),G=x=>isFinite(x)?x:J(5),E9=Date.UTC(1899,11,30);
const X=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const j=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let $,h;
const nn=v=>typeof v=='number',ns=v=>typeof v=='string',nb=v=>typeof v=='boolean';
const k=s=>{let o=[],m;X.lastIndex=0;
while(m=X.exec(s)){
if(m[1])o.push([0,+m[1]]);
else if(m[2])o.push([0,m[2].slice(1,-1).replaceAll('""','"')]);
else if(m[3])o.push([2,m[3].replaceAll('$','')]);
else if(m[4])o.push([3,m[4].toUpperCase()]);
else o.push([4,m[5]]);}
return o;};
const Q=(s,c,r)=>{
let ts=k(s),i=0;h=0;
const op=v=>ts[i]&&ts[i][0]==4&&ts[i][1]==v;
const bi=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ts[i][0]==4&&ops.includes(ts[i][1]))a=[7,ts[i++][1],a,nx()];return a;};
const pr=()=>{
let t=ts[i++];
if(t[0]==0)return[0,t[1]];
if(t[0]==2){let p=t[1].split(':'),a=j(p[0]);
if(p.length<2){if(a[0]==c&&a[1]==r)h=1;return[1,a[0],a[1]];}
let b=j(p[1]),u=Math.min(a[0],b[0]),v=Math.min(a[1],b[1]),w=Math.max(a[0],b[0]),z=Math.max(a[1],b[1]);
if(c>=u&&c<=w&&r>=v&&r<=z)h=1;
return[2,u,v,w,z];}
if(t[0]==3){
if(op('(')){i++;let g=[];
if(!op(')')){g.push(cm());while(op(',')){i++;g.push(cm());}}
i++;return[6,t[1],g];}
return t[1]=='TRUE'?[0,true]:t[1]=='FALSE'?[0,false]:[3];}
let e=cm();i++;return e;};
const un=()=>op('-')||op('+')?[4,ts[i++][1],un()]:pr();
const pc=()=>{let a=un();while(op('%')){i++;a=[5,a];}return a;};
const cm=bi(bi(bi(bi(bi(pc,'^'),'*/'),'+-'),'&'),'<><=>=');
return cm();};
const N=v=>{
if(nn(v)||E(v))return v;
if(v==null||nb(v))return v?1:0;
let m=/^ *([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?) *(%?) *$/i.exec(v);
return m?m[2]?+m[1]/100:+m[1]:J(1);};
const T=v=>{
if(ns(v))return v;
if(v==null||E(v))return v||'';
if(nb(v))return v?'TRUE':'FALSE';
return''+Number(v.toPrecision(15));};
const B=v=>{
if(nb(v)||E(v))return v;
if(v==null)return false;
if(nn(v))return v!==0;
return{TRUE:true,FALSE:false}[v.toUpperCase()]??J(1);};
const r=v=>nn(v)?0:ns(v)?1:2;
const d=(a,b)=>{a=a??(nn(b)?0:ns(b)?'':false);b=b??(nn(a)?0:ns(a)?'':false);let x=r(a)-r(b);if(x)return x;if(r(a)==1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const Y=(o,a,b)=>{
if(o=='&'){let s=T(a);if(E(s))return s;let t=T(b);return E(t)?t:s+t;}
if('=<>'.includes(o[0])){
if(E(a))return a;if(E(b))return b;
let w=d(a,b);
return o=='='?w==0:o=='<>'?w!=0:o=='<'?w<0:o=='>'?w>0:o=='<='?w<=0:w>=0;}
let x=N(a);if(E(x))return x;
let y=N(b);if(E(y))return y;
if(o=='/')return y==0?J(0):G(x/y);
if(o=='^'){if(x==0&&y==0)return J(5);if(x==0&&y<0)return J(0);let p=x**y;return p!=p?J(5):G(p);}
return G(o=='+'?x+y:o=='-'?x-y:x*y);};
const R=n=>n[0]==2?n.slice(1):n[0]==1?[n[1],n[2],n[1],n[2]]:null;
const V=(c,r)=>{
let x=$.get(r*32+c);
if(!x)return null;
if(!x.f)return x.v;
if(x.v!==undefined)return x.v;
x.v=J(6);x.v=e(x.a)??0;
return x.v;};
const C=q=>{let o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(V(c,r));return o;};
const U=a=>{let o=[];
for(let n of a){let q=R(n);
if(q)for(let v of C(q)){if(E(v))return v;if(nn(v))o.push(v);}
else{let v=N(e(n));if(E(v))return v;o.push(v);}}
return o;};
const L=(v,l,t)=>{let f=-1;
for(let k=0;k<l.length;k++){let x=l[k];
if(x==null||E(x)||r(x)!=r(v))continue;
let o=d(x,v);
if(t==0){if(o==0)return k;}
else if(t==1?o<=0:o>=0)f=k;
else break;}
return f;};
const W=v=>E(v)?v:Math.trunc(v);
const wn=n=>W(N(e(n)));
const K=(a,l,h)=>a.length>=l&&a.length<=h;
const q=(a,f)=>{let x=U(a);return E(x)?x:f(x);};
const S=(a,l)=>{
if(!K(a,1,2))return J(1);
let t=T(e(a[0]));if(E(t))return t;
let n=a.length==2?wn(a[1]):1;if(E(n))return n;
if(n<0)return J(1);
return l?t.slice(0,n):n==0?'':t.slice(-n);};
const P=(a,k)=>{
if(!K(a,1,1))return J(1);
let n=N(e(a[0]));if(E(n))return n;
n=Math.floor(n);
if(n<61||n>2958465)return J(5);
let t=new Date(E9+n*864e5);
return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];};
const F={
SUM:a=>q(a,x=>G(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>q(a,x=>x.length?G(x.reduce((s,v)=>s+v,0)/x.length):J(0)),
MIN:a=>q(a,x=>x.reduce((m,v)=>v<m?v:m,x[0]??0)),
MAX:a=>q(a,x=>x.reduce((m,v)=>v>m?v:m,x[0]??0)),
COUNT:a=>{let n=0;for(let x of a){let q=R(x);if(q){for(let v of C(q))if(nn(v))n++;}else{let v=e(x);if(nn(v))n++;else if(nb(v)||ns(v)&&!E(N(v)))n++;}}return n;},
IF:a=>{if(!K(a,2,3))return J(1);let c=B(e(a[0]));if(E(c))return c;return c?e(a[1]):a.length==3?e(a[2]):false;},
VLOOKUP:a=>{if(!K(a,3,4))return J(1);let v=e(a[0]);if(E(v))return v;if(v==null)return J(4);let q=R(a[1]);if(!q)return J(1);let c=wn(a[2]);if(E(c))return c;let p=a.length==4?B(e(a[3])):true;if(E(p))return p;if(c<1)return J(1);if(c>q[2]-q[0]+1)return J(2);let k=L(v,(q[2]=q[0],C(q)),p?1:0);if(k<0)return J(4);return V(q[0]+c-1,q[1]+k);},
INDEX:a=>{if(!K(a,2,3))return J(1);let q=R(a[0]);if(!q)return J(1);let r=wn(a[1]);if(E(r))return r;let c=1;if(a.length==3){c=wn(a[2]);if(E(c))return c;}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return J(1);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return J(2);return V(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(!K(a,2,3))return J(1);let v=e(a[0]);if(E(v))return v;if(v==null)return J(4);let q=R(a[1]);if(!q)return J(1);let t=1;if(a.length==3){t=wn(a[2]);if(E(t))return t;t=Math.sign(t);}if(q[1]!=q[3]&&q[0]!=q[2])return J(4);let k=L(v,C(q),t);return k<0?J(4):k+1;},
CONCAT:a=>{let s='';for(let x of a){let q=R(x);for(let v of q?C(q):[e(x)]){let t=T(v);if(E(t))return t;s+=t;}}return s;},
LEFT:a=>S(a,1),
RIGHT:a=>S(a,0),
LEN:a=>{if(!K(a,1,1))return J(1);let t=T(e(a[0]));return E(t)?t:t.length;},
DATE:a=>{if(!K(a,3,3))return J(1);let p=a.map(wn);for(let v of p)if(E(v))return v;if(p[0]<1900||p[0]>9999)return J(5);let s=(Date.UTC(p[0],p[1]-1,p[2])-E9)/864e5;return s>=61&&s<=2958465?s:J(5);},
YEAR:a=>P(a,0),
MONTH:a=>P(a,1),
DAY:a=>P(a,2),
};
const e=n=>{
let k=n[0];
if(k<2)return k?V(n[1],n[2]):n[1];
if(k>1&&k<4)return J(k==2?1:3);
if(k==4){let v=e(n[2]);if(n[1]=='+')return v;let x=N(v);return E(x)?x:x==0?0:-x;}
if(k==5){let x=N(e(n[1]));return E(x)?x:x/100;}
if(k==6)return F[n[1]]?F[n[1]](n[2]):J(3);
return Y(n[1],e(n[2]),e(n[3]));};
const M=v=>E(v)?v.e:nb(v)?(v?'TRUE':'FALSE'):ns(v)?'"'+v+'"':''+(v??0);
function Z(t){
$=new Map();
for(let l of t.split('\n')){
if(!l)continue;
let b=l.indexOf('\t'),c=l.charCodeAt(0)-64,r=+l.slice(1,b),s=l.slice(b+1),f=s[0]=='=';
let x={k:r*32+c,c,r,f,t:l.slice(0,b)};
if(f){x.a=Q(s.slice(1),c,r);if(h)x.v=J(6);}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
$.set(x.k,x);}
let w='';
for(let x of $.values())if(x.f)w+=x.t+'\t'+M(V(x.c,x.r))+'\n';
return w;}
for(const id of fs.readdirSync(I).sort()){
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',Z(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
