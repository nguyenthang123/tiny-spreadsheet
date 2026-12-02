import*as f from'fs'
let E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',O=E.MAKEFUN_OUTPUT_DIR||'/output',
[DI,VA,RE,NA,NN,NU,CI]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e})),
M=Math,F=M.floor,m,u,x,G,Z,d,tk,i,
X=v=>v?.e,
Y=v=>(typeof v)[0],
Q=x=>isFinite(x)?x:NU,
K=v=>()=>v,
N=v=>v===null?0:Y(v)=='s'?(m=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?)\s*(%?)\s*$/i.exec(v))?m[5]?m[1]/100:+m[1]:VA:Y(v)=='b'?+v:v,
T=v=>v===null?'':(u=Y(v))=='b'?(v+'').toUpperCase():u=='n'?''+ +v.toPrecision(15):v,
B=v=>(u=Y(v))=='s'?(u=v.toUpperCase())=='TRUE'||(u=='FALSE'?!1:VA):u=='n'?v!=0:v===null?!1:v,
R=v=>'nsb'.indexOf(Y(v)),
H=(a,b)=>(a===null&&(a=b===null?0:[0,'',!1][R(b)]),b===null&&(b=[0,'',!1][R(a)]),R(a)-R(b)||(a.toLowerCase&&(a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:a>b?1:0)),
W=v=>X(v)?v:M.trunc(v),
D=(y,m,d,e)=>(y-=m<3,e=F(y/400),y-=e*400,e*146097+y*365+F(y/4)-F(y/100)+F((153*(m+(m>2?-3:9))+2)/5)+d-719469),
V=(c,r,x=G[r*32+c])=>x?x.z?CI:x.v??=x.f()??0:null,
C=(q,o=[])=>{for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o},
S=g=>(a,o=[])=>{for(let f of a)for(let v of f.q?C(f.q):[N(f())]){if(X(v))return v;Y(v)=='n'&&o.push(v)}return g(o)},
L=(v,l,t,k=-1)=>(l.some((x,j,o)=>x!==null&&!X(x)&&R(x)==R(v)&&(o=H(x,v),t?t*o>0||(k=j,0):!o&&(k=j,1))),k),
J=(l,a,t,n)=>X(t=T(a[0]()))?t:X(n=a[1]?W(N(a[1]())):1)?n:n<0?VA:l?t.slice(0,n):n?t.slice(-n):'',
P=k=>(a,n)=>X(n=N(a[0]()))?n:(n=F(n))<61||n>2958465?NU:(n=new Date((n-25569)*864e5),[n.getUTCFullYear(),n.getUTCMonth()+1,n.getUTCDate()][k]),
Fs={
SUM:S(o=>Q(o.reduce((s,x)=>s+x,0))),
AVERAGE:S(o=>o.length?Q(o.reduce((s,x)=>s+x,0)/o.length):DI),
MIN:S(o=>o.length?o.reduce((m,x)=>x<m?x:m):0),
MAX:S(o=>o.length?o.reduce((m,x)=>x>m?x:m):0),
COUNT:(a,n=0)=>{for(let f of a)if(f.q)for(let v of C(f.q))n+=Y(v)=='n';else n+=(x=f())!==null&&!X(N(x));return n},
IF:(a,c)=>X(c=B(a[0]()))?c:c?a[1]():a[2]?a[2]():!1,
VLOOKUP:(a,v,q,c,p,k)=>X(v=a[0]())?v:v===null?NN:!(q=a[1].q)?VA:X(c=W(N(a[2]())))?c:X(p=a[3]?B(a[3]()):!0)?p:c<1?VA:c>q[2]-q[0]+1?RE:(k=L(v,C([q[0],q[1],q[0],q[3]]),+p))<0?NN:V(q[0]+c-1,q[1]+k),
INDEX:(a,q,r,c)=>!(q=a[0].q)?VA:X(r=W(N(a[1]())))?r:X(c=a[2]?W(N(a[2]())):q[1]==q[3]&&q[2]>q[0]?(c=r,r=1,c):1)?c:r<1||c<1?VA:r>q[3]-q[1]+1||c>q[2]-q[0]+1?RE:V(q[0]+c-1,q[1]+r-1),
MATCH:(a,v,q,t)=>X(v=a[0]())?v:v===null?NN:!(q=a[1].q)?VA:X(t=a[2]?W(N(a[2]())):1)?t:q[1]!=q[3]&&q[0]!=q[2]||(t=L(v,C(q),M.sign(t)))<0?NN:t+1,
CONCAT:(a,s='')=>{for(let f of a)for(let v of f.q?C(f.q):[f()])if(X(v=T(v)))return v;else s+=v;return s},
LEFT:a=>J(1,a),
RIGHT:a=>J(0,a),
LEN:(a,t)=>X(t=T(a[0]()))?t:t.length,
DATE:(a,y,m,d)=>X(y=W(N(a[0]())))?y:X(m=W(N(a[1]())))?m:X(d=W(N(a[2]())))?d:y<1900||y>9999?NU:(m+=y*12-1,y=F(m/12),d+=D(y,m-y*12+1,1)+25568)<61||d>2958465?NU:d,
YEAR:P(0),MONTH:P(1),DAY:P(2)},
A='IF23VLOOKUP34INDEX23MATCH23LEFT12RIGHT12LEN11DATE33YEAR11MONTH11DAY11',
Bn=(o,a,b,x,y,p)=>o=='&'?X(x=T(a))?x:X(y=T(b))?y:x+y
:'<=>'.includes(o[0])?X(a)?a:X(b)?b:(x=H(a,b),[...o].some(c=>c=='<'?x<0:c=='>'?x>0:!x))
:X(x=N(a))?x:X(y=N(b))?y:o=='/'?y?Q(x/y):DI:o=='^'?x||y?!x&&y<0?DI:(p=x**y)!=p?NU:Q(p):NU:Q(o=='+'?x+y:o=='-'?x-y:x*y),
LV='= <> < > <= >=,&,+ -,* /,^'.split(',').map(s=>s.split(' ')),
mk=(o,l,r)=>()=>Bn(o,l(),r()),
op=()=>tk[i]?.[9],
Ex=k=>{let a=k>4?Pc():Ex(k+1);while(k<5&&LV[k].includes(op()))a=mk(tk[i++][9],a,Ex(k+1));return a},
Pc=(a=Un())=>{while(op()=='%'){i++;let b=a;a=()=>X(x=N(b()))?x:x/100}return a},
Un=(o=op(),b)=>o=='-'||o=='+'?(i++,b=Un(),o=='-'?()=>X(x=N(b()))?x:x?-x:0:()=>b()):Pr(),
Pr=(w=tk[i++],a,b,c,e,q,g,n)=>{
if(w[1])return K(+w[1])
if(w[2])return K(w[2].slice(1,-1).replaceAll('""','"'))
if(w[3]){a=w[4].charCodeAt()-64,b=+w[5],c=w[6]?w[6].charCodeAt()-64:a,e=w[6]?+w[7]:b
d.push(q=[M.min(a,c),M.min(b,e),M.max(a,c),M.max(b,e)])
return Object.assign(w[6]?K(VA):()=>V(a,b),{q})}
if(w[8]){a=w[8].toUpperCase()
if(op()!='(')return K(a=='TRUE'||(a=='FALSE'?!1:NA))
i++;b=[]
if(op()!=')')do b.push(Ex(0));while(tk[i++][9]==',');else i++
g=Object.hasOwn(Fs,a)&&Fs[a];c=A.match(a+'(\\d)(\\d)')
return g?()=>(n=b.length,c&&(n<c[1]||n>c[2]))?VA:g(b):K(NA)}
a=Ex(0);i++;return a}
for(let id of f.readdirSync(I)){G={};Z=[]
for(let l of f.readFileSync(I+`/${id}/workbook.txt`,'utf8').split('\n'))if(l){
let [r,s]=l.split('\t'),x={r,c:r.charCodeAt()-64,w:+r.slice(1)}
if(s[0]=='='){d=x.d=[];tk=[...s.slice(1).matchAll(/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?([A-Z])\$?([1-9]\d{0,2})(?::\$?([A-Z])\$?([1-9]\d{0,2}))?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy)];i=0;x.f=Ex(0);Z.push(x)}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'||(s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s)
G[x.w*32+x.c]=x}
for(let x of Z)x.o=Z.filter(g=>x.d.some(q=>g.c>=q[0]&&g.c<=q[2]&&g.w>=q[1]&&g.w<=q[3]))
for(let x of Z){let s=new Set(x.o);for(let g of s)g==x?x.z=1:g.o.map(h=>s.add(h))}
f.mkdirSync(O+'/'+id,{recursive:!0})
f.writeFileSync(O+`/${id}/values.txt`,Z.map(x=>(x.v=V(x.c,x.w),x.r+'\t'+(X(x.v)?x.v.e:Y(x.v)=='b'?(x.v+'').toUpperCase():Y(x.v)=='s'?JSON.stringify(x.v):x.v)+'\n')).join(''))}
