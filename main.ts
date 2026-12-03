import fs from'node:fs';
let H,tk,i,oc,or,fl,m,
X=i=>{throw{e:i}},
K=v=>'nsb'.indexOf((typeof v)[0]),
N=v=>K(v)!=1?+v:(m=v.trim()).endsWith('%')?+m.slice(0,-1)/100:m&&!isNaN(m)?+m:X(1),
T=v=>K(v)==1?v:v==null?'':K(v)==2?v?'TRUE':'FALSE':''+Number(v.toPrecision(15)),
D=(a,b)=>(a??=0,b??=0,K(a)==1&&K(b)==1&&(a=a.toLowerCase(),b=b.toLowerCase()),K(a)-K(b)||(a<b?-1:a>b?1:0)),
h=(o,a,b)=>{a=N(a);b=N(b);if(o=='/'&&!b)X(0);if(o=='^'&&!a)return b?b<0?X(0):a**b:X(5);let r=o=='/'?a/b:a**b;return r==r?r:X(5)},
V=(c,r)=>{let x=H.get(r*32+c);if(!x)return null;if(x.v?.e!==undefined)throw x.v;if(x.f&&x.v===undefined){x.v={e:6};try{x.v=x.f()??0}catch(e){x.v=e;throw e}}return x.v},
W=(a,f,q)=>{for(let x of a){if(Array.isArray(x)){for(let r=x[1];r<=x[3];r++)for(let c=x[0];c<=x[2];c++)try{f(V(c,r),1)}catch(e){if(!q)throw e}}else try{f(x(),0)}catch(e){if(!q)throw e}}},
Y=-2209161600000,
F=(i,a)=>{let[p,q,r,s]=a;
if(i<5||i==9){let s=[],n=0,t='';W(a,(v,r)=>{if(i<4)r?!K(v)&&s.push(v):s.push(N(v));else if(i==4){if(r?!K(v):K(v)!=1||N(v)!=null)n++}else t+=T(v)},i==4);
if(i==9)return t;if(i==4)return n;let u=s.reduce((x,y)=>x+y,0);return i==0?u:i==1?s.length?u/s.length:X(0):s.length?Math[i<3?'min':'max'](...s):0}
if(i==5){let c=p();return(K(c)==1?c.toUpperCase()=='TRUE':c)?q():r?r():false}
if(i>9&&i<13){let t=T(p());if(i==12)return t.length;let n=q?N(q()):1;return n?t.slice(i<11?0:-n,i<11?n:1e9):''}
if(i==13){let y=N(p()),n=N(q()),d=N(r());if(y<1900||y>9999)X(5);return(Date.UTC(y,n-1,d)-Y)/864e5}
if(i>13){let d=new Date(Y+N(p())*864e5);return d['getUTC'+['FullYear','Month','Date'][i-14]]()+(i==15?1:0)}
if(i==7){let n=N(q()),c=r?N(r()):1;if(n<1)X(1);if(p[1]+n-1>p[3]||p[0]+c-1>p[2])X(2);return V(p[0]+c-1,p[1]+n-1)}
let v=p();if(v==null)X(4);let l=[];W([i==6?[q[0],q[1],q[0],q[3]]:q],x=>l.push(x));
if(i==6){let c=N(r()),w=s?s():true;if(q[0]+c-1>q[2])X(2);let k=w?l.findLastIndex(x=>x<=v):l.indexOf(v);return k<0?X(4):V(q[0]+c-1,q[1]+k)}
let k=(r?N(r()):1)?l.findLastIndex(x=>x<=v):l.indexOf(v);return k<0?X(4):k+1},
FN="SUM AVERAGE MIN MAX COUNT IF VLOOKUP INDEX MATCH CONCAT LEFT RIGHT LEN DATE YEAR MONTH DAY".split(' ');
function P(p=0){let[a,d]=U(),o,q;while((o=tk[i])&&(q=" =<> & +- */ ^".indexOf(o[0]))>p){i++;let b=P(q+1)[0];a=o=='&'?`T(${a})+T(${b})`:'+-*'.includes(o)?`N(${a})${o}N(${b})`:o=='/'||o=='^'?`h("${o}",${a},${b})`:`D(${a},${b})${o=='='?'==':o=='<>'?'!=':o}0`;d=0}return[a,d]}
function U(){let t=tk[i];if(t=='-'||t=='+'){i++;let[a]=U();return[t=='-'?`-N(${a})`:a]}let[a,d]=Q();while(tk[i]=='%'){i++;a=`N(${a})/100`;d=0}return[a,d]}
function Q(){let t=tk[i++];
if(t=='('){let a=P();i++;return a}
if(t[0]=='"'||/\d/.test(t[0]))return[t];
if(/\d/.test(t)){let s=t.split(':'),c=s[0].charCodeAt(0)-64,r=+s[0].slice(1),c2=s[1]?s[1].charCodeAt(0)-64:c,r2=s[1]?+s[1].slice(1):r;if(oc>=c&&oc<=c2&&or>=r&&or<=r2)fl=1;return[s[1]?'X(1)':`V(${c},${r})`,`[${[c,r,c2,r2]}]`]}
if(tk[i]=='('){i++;let a=[];if(tk[i]!=')'){a.push(P());while(tk[i]==','){i++;a.push(P())}}i++;let j=FN.indexOf(t);return j<0?['X(3)']:[`F(${j},[${a.map((x,k)=>(j<5||j==9||j==6&&k==1||j==7&&k==0||j==8&&k==1)&&x[1]?x[1]:`()=>${x[0]}`).join(',')}])`]}
return[t=='TRUE']}
function Z(s){H=new Map;
for(let[,L,r,u]of s.matchAll(/^([A-Z])(\d+)\t(.*)$/gm)){let ref=L+r,c=L.charCodeAt(0)-64,v,f;r=+r;
if(u[0]=='='){oc=c;or=r;fl=0;tk=u.slice(1).replaceAll('$','').match(/"[^"]*"|[A-Z]\d+(?::[A-Z]\d+)?|[A-Z]+|[\d.]+|<>|<=|>=|\S/g)||[];i=0;f=eval('()=>'+P()[0]);if(fl)v={e:6}}
else v=u[0]=="'"?u.slice(1):u=='TRUE'?true:u=='FALSE'?false:isNaN(u)?u:+u;
H.set(r*32+c,{t:ref,c,r,v,f})}
let out='';for(let x of H.values())if(x.f){let v;try{v=V(x.c,x.r)}catch(e){v=e}out+=x.t+'\t'+(v.e!==undefined?"#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!".split(' ')[v.e]:K(v)==2?v?'TRUE':'FALSE':K(v)==1?'"'+v+'"':v)+'\n'}return out}
let{MAKEFUN_INPUT_DIR:a='/input',MAKEFUN_OUTPUT_DIR:b='/output'}=process.env;
for(let id of fs.readdirSync(a).sort()){fs.mkdirSync(b+'/'+id,{recursive:true});fs.writeFileSync(b+'/'+id+'/values.txt',Z(fs.readFileSync(a+'/'+id+'/workbook.txt','utf8')))}
