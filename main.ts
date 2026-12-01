import fs from"node:fs";
const E=process.env,I=E.MAKEFUN_INPUT_DIR??"/input",O=E.MAKEFUN_OUTPUT_DIR??"/output";
const isE=v=>v&&v.e;
const V={e:"#VALUE!"},D={e:"#DIV/0!"},G={e:"#REF!"},Y={e:"#NAME?"},A={e:"#N/A"},U={e:"#NUM!"},H={e:"#CIRC!"};
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TR=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([\w.]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const CV=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const PR={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
function PS(s){let m,i=0,c;
const nx=()=>{TR.lastIndex=i;if(!(m=TR.exec(s)))return 0;i=TR.lastIndex;return m[1]?[0,+m[1]]:m[2]?[0,m[2].slice(1,-1)]:m[3]?[1,m[3].replaceAll("$","")]:m[4]?[2,m[4].toUpperCase()]:m[5]};
const io=v=>c===v,pr=()=>{let x=c;c=nx();if(!x)throw 0;if(x[0]==0)return[0,x[1]];if(x[0]==1){let p=x[1].split(":"),u=CV(p[0]),a=Math.min,b=Math.max;if(p.length<2)return[1,u[0],u[1]];let v=CV(p[1]);return[2,a(u[0],v[0]),a(u[1],v[1]),b(u[0],v[0]),b(u[1],v[1])]}if(x[0]==2){if(io("(")){c=nx();let A=[];for(;!io(")");A.push(ex(0)))if(io(","))c=nx();c=nx();return[4,x[1],A]}return x[1]=="TRUE"?[0,true]:x[1]=="FALSE"?[0,false]:[3,x[1]]}if(x=="("){let e=ex(0);return c=nx(),e}throw 0},un=()=>io("-")||io("+")?[6,c,(c=nx(),un())]:pr(),ex=q=>{let a=un();while(io("%")){c=nx();a=[7,a]}while(c&&PR[c]>=q){let o=c;c=nx();a=[5,o,a,ex(PR[o]+1)]}return a};
c=nx();let e=ex(0);if(c)throw 0;return e}
function BK(x){
let at={};
for(let l of x.split("\n")){if(!l)continue;let[r,t]=l.split("\t"),cl={r,c:r.charCodeAt(0)-64,w:+r.slice(1)};cl.f=t[0]=="=";cl.a=cl.f&&PS(t.slice(1));cl.v=cl.f?void 0:t[0]=="'"?t.slice(1):t=="TRUE"?true:t=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(t)?+t:t;at[cl.w*32+cl.c]=cl}
let Fs=Object.values(at).filter(z=>z.f);
const NM=(n,o)=>{let k=n[0];if(k==1){let g=at[n[2]*32+n[1]];g&&g.f&&o.add(g)}else if(k==2){for(let g of Fs)g.c>=n[1]&&g.c<=n[3]&&g.w>=n[2]&&g.w<=n[4]&&o.add(g)}else for(let c of n)if(Array.isArray(c))NM(c,o)};
for(let f of Fs)NM(f.a,f.dp=new Set())
for(let f of Fs){let s=new Set(),q=[...f.dp];while(q.length){let v=q.pop();if(v===f){f.v=H;break}if(!s.has(v))s.add(v),q.push(...v.dp)}}
const fin=x=>isFinite(x)?x:U;
const CX=(v,k)=>{if(isE(v))throw v;if(v===+v)return k==1?""+ +v.toPrecision(15):k==2?v!==0:v;if(v===null)return k==0?0:k==1?"":false;if(v===true||v===false)return k==0?+v:k==1?v?"TRUE":"FALSE":v;if(k==1)return v;let m=NR.exec(v);if(k==0){if(!m)throw V;return m[2]?+m[1]/100:+m[1]}v=v.toUpperCase();if(v=="TRUE")return true;if(v=="FALSE")return false;throw V};
const CT=(a,l,h)=>a.length<l||a.length>h;
const rk=v=>v===+v?0:v+""===v?1:2;
const Z=v=>v===+v?0:v+""===v?"":false;
const od=(a,b)=>{if(a===null)a=Z(b);if(b===null)b=Z(a);let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0};
const VL=(c,r)=>{let x=at[r*32+c];if(!x||x.v!==undefined)return x?x.v:null;try{x.v=EV(x.a)??0}catch(e){x.v=e}return x.v};
const RC=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const CO=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(VL(c,r));return o};
const NU=a=>{let o=[];for(let n of a){let q=RC(n);if(q)for(let v of CO(q)){if(isE(v))throw v;if(v===+v)o.push(v)}else o.push(CX(EV(n),0))}return o};
const LK=(v,L,t)=>{let f=-1;for(let k=0;k<L.length;k++){let x=L[k];if(x===null||isE(x)||rk(x)!=rk(v))continue;let o=od(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const WN=n=>Math.trunc(CX(EV(n),0));
const DF=(y,m,d)=>{y-=m<=2;let e=y/400|0,u=y-e*400;return e*146097+u*365+(u>>2)-(u/100|0)+((153*(m+(m>2?-3:9))+2)/5|0)+d-1-719468};
const BS=(l,h,f)=>{while(l<h){let m=l+h+1>>1;if(f(m))l=m;else h=m-1}return l};
const CD=T=>{let y=BS(1900,9999,m=>DF(m,1,1)<=T),a=BS(1,12,m=>DF(y,m,1)<=T);return[y,a,T-DF(y,a,1)+1]};
const SD=(a,L)=>{if(CT(a,1,2))return V;let t=CX(EV(a[0]),1);let n=a.length==2?WN(a[1]):1;if(n<0)return V;return L?t.slice(0,n):t.slice(t.length-n)};
const PT=(a,k)=>{if(CT(a,1,1))return V;let n=Math.floor(CX(EV(a[0]),0));return n<61||n>2958465?U:CD(n-25569)[k]};
const LU=(a,lo,hi)=>{if(CT(a,lo,hi))return V;let v=EV(a[0]);if(isE(v))return v;if(v===null)return A;let q=RC(a[1]);if(!q)return V;return[q,v]};
const F={
SUM:a=>fin(NU(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{let x=NU(a);return x.length?fin(F.SUM(a)/x.length):D},
MIN:a=>{let x=NU(a);return x.length?Math.min(...x):0},
MAX:a=>{let x=NU(a);return x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(let q of a){let r=RC(q);for(let v of r?CO(r):[EV(q)])if(v===+v||!r&&(v===true||v===false||NR.test(v)))n++}return n},
IF:a=>{if(CT(a,2,3))return V;let c=CX(EV(a[0]),2);return c?EV(a[1]):a.length==3?EV(a[2]):false},
VLOOKUP:a=>{let r=LU(a,3,4);if(isE(r))return r;let q=r[0];let c=WN(a[2]);let p=a.length==4?CX(EV(a[3]),2):true;if(c<1)return V;if(c>q[3]-q[1]+1)return G;let k=LK(r[1],CO([2,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?A:VL(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(CT(a,2,3))return V;let q=RC(a[0]);if(!q)return V;let r=WN(a[1]),c=1;if(a.length==3)c=WN(a[2]);else if(q[2]==q[4]&&q[3]>q[1])c=r,r=1;if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return G;return VL(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{let r=LU(a,2,3);if(isE(r))return r;let q=r[0],t=1;if(a.length==3)t=Math.sign(WN(a[2]));if(q[2]!=q[4]&&q[1]!=q[3])return A;let k=LK(r[1],CO(q),t);return k<0?A:k+1},
CONCAT:a=>{let s="";for(let n of a){let q=RC(n);for(let v of q?CO(q):[EV(n)])s+=CX(v,1)}return s},
LEFT:a=>SD(a,1),
RIGHT:a=>SD(a,0),
LEN:a=>{if(CT(a,1,1))return V;return CX(EV(a[0]),1).length},
DATE:a=>{if(CT(a,3,3))return V;let p=a.map(WN);if(p[0]<1900||p[0]>9999)return U;let m=p[0]*12+(p[1]-1),y=m/12|0,s=DF(y,m%12+1,1)+(p[2]-1)+25569;return s<61||s>2958465?U:s},
YEAR:a=>PT(a,0),
MONTH:a=>PT(a,1),
DAY:a=>PT(a,2)};
const EV=n=>{let k=n[0];if(k<2)return k?VL(n[1],n[2]):n[1];if(k>1&&k<4)return k==2?V:Y;if(k==6){let v=EV(n[2]);return n[1]=="+"?v:(v=CX(v,0))==0?0:-v}if(k==7)return CX(EV(n[1]),0)/100;if(k==4){let f=F[n[1]];return f?f(n[2]):Y}let o=n[1],a=EV(n[2]),b=EV(n[3]);if(o=="&")return CX(a,1)+CX(b,1);if("+-*/^".includes(o)){let x=CX(a,0),y=CX(b,0);if(o=="^"){if(x==0)return y==0?U:y<0?D:0;let p=x**y;return p!=p?U:fin(p)}if(o=="/")return y==0?D:fin(x/y);return fin(o=="+"?x+y:o=="-"?x-y:x*y)}if(isE(a))return a;if(isE(b))return b;let r=od(a,b);return{"=":r==0,"<>":r!=0,"<":r<0,">":r>0,"<=":r<=0,">=":r>=0}[o]};
let s="";
for(let cl of Fs){let v=VL(cl.c,cl.w);s+=cl.r+"\t"+(isE(v)?v.e:v+""===v?JSON.stringify(v):v===+v?v:v?"TRUE":"FALSE")+"\n"}
return s}
for(let k=1;k<11;k++){let d="i0"+("0"+k).slice(-2);fs.mkdirSync(O+"/"+d,{recursive:true});fs.writeFileSync(O+"/"+d+"/values.txt",BK(fs.readFileSync(I+"/"+d+"/workbook.txt","utf8")))}
