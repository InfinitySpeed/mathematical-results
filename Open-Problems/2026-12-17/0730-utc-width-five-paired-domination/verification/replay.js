
function make(w,reverse=false){
const R=(1<<w)-1,N=1<<w,pc=x=>{let k=0;for(;x;x&=x-1)k++;return k}, rot=x=>((x<<1)|(x>>(w-1)))&R;
const cov=Array.from({length:N},(_,x)=>x|rot(x)|((x>>1)|((x&1)<<(w-1))));
let T=Array.from({length:N},()=>[]),sig=[];
for(let z=0;z<N;z++){let d=0,k=0;for(let i=0;i<w;i++)if(z>>i&1){let e=(1<<i)|(1<<((i+1)%w));if(e&d){d=-1;break}d|=e;k++;}if(d<0)continue;
for(let a=0;a<N;a++)if(!(a&d))for(let b=0;b<N;b++)if(!(b&(d|a)))T[a].push({D:d|a|b,a,b,z,c:pc(b)+k});
}
let S=[],I=new Map,G=[];function id(D,b,e){let k=(D*N+b)*N+e;if(!I.has(k)){I.set(k,S.length);S.push({D,b,e});G.push([]);}return I.get(k);}
for(let A of T)for(let {D,b} of A)for(let p=0;p<N;p++)id(D,b,R&~(cov[D]|p));
for(let u=0;u<S.length;u++){let {D,b,e}=S[u];for(let t of T[b])if(!(e&~t.D)){let v=id(t.D,t.b,R&~(cov[t.D]|D));G[u].push({...t,u,v});}}
return {S,I,G,R,N,pc,rot,cov,T};
}
function roots(M,w){let {S,I,N,rot}=M,rev=x=>{let s=0;for(let i=0;i<w;i++)s|=((x>>i)&1)<<((w-i)%w);return s;};
return S.flatMap(({D,b,e},i)=>{let a=[D,b,e],m=i;for(let q=0;q<2;q++){for(let j=0;j<w;j++){m=Math.min(m,I.get((a[0]*N+a[1])*N+a[2]));a=a.map(rot);}a=a.map(rev);}return m===i?[i]:[];});
}
function raw(M,w,nm){let {S,G}=M,L=S.length,A=roots(M,w),ans=new Int16Array(nm+1).fill(997),best=new Int16Array(nm+1).fill(-1);
for(let s of A){let d=new Int16Array(L).fill(997),f=d.slice();d[s]=0;
for(let n=1;n<=nm;n++){f.fill(997);for(let u=0;u<L;u++)if(d[u]<997)for(let {v,c} of G[u])if(d[u]+c<f[v])f[v]=d[u]+c;
if(f[s]<ans[n]){ans[n]=f[s];best[n]=s;}[d,f]=[f,d];}}
return {ans:[...ans],best:[...best],root:A.length};
}

function pot(M,p,q){let d=M.S.map(()=>0);
for(let k=0;k<=d.length;k++){let f=d.slice();for(let {u,v,c} of M.G.flat())f[v]=Math.min(f[v],d[u]+p*c-q);
if(f.every((x,i)=>x===d[i]))return {d,k};d=f;}return null;}
function path(M,s,n,dst,zero=false,d=[]){let L=M.S.length,f=new Int16Array(L).fill(997),B=[];f[s]=0;
for(let i=0;i<n;i++){let g=new Int16Array(L).fill(997),b=Array(L);
for(let u=0;u<L;u++)if(f[u]<997)for(let t of M.G[u]){let {v,c}=t;if(zero&&3*c-2+d[u]-d[v])continue;if(f[u]+c<g[v]){g[v]=f[u]+c;b[v]=t;}}
f=g;B.push(b);}
if(f[dst]===997)return null;let W=[];for(let i=n-1;i>=0;i--){let t=B[i][dst];W.unshift(t);dst=t.u;}return W;}

function critical(M,d){let G0=M.G.map(row=>row.filter(({u,v,c})=>3*c-2+d[u]-d[v]===0));let reach=G0.map((_,s)=>{let r=new Set([s]),Q=[s];for(let i=0;i<Q.length;i++)for(let {v} of G0[Q[i]])if(!r.has(v)){r.add(v);Q.push(v);}return r});
let C=[];for(let s=0;s<G0.length;s++){let V=[...reach[s]].filter(v=>reach[v].has(s)).sort((a,b)=>a-b);if(s!==V[0])continue;
let E=V.flatMap(u=>G0[u].filter(({v})=>V.includes(v)));if(E.length)C.push({V,E});}
return C;}

function literal(M){
let cols=[],L=M.S.length,keys=new Set,rs=(D,b,e)=>(D*32+b)*32+e;
function add(i,A,B,V,D){
 while(i<5&&D.includes(i))i++;
 if(i===5){cols.push({A,B,V,D});return;}
 add(i+1,A,B,V,D);
 add(i+1,[...A,i],B,V,[...D,i]);add(i+1,A,[...B,i],V,[...D,i]);
 for(let j of [(i+1)%5,(i+4)%5])if(j>i&&!D.includes(j))add(i+1,A,B,[...V,(i+1)%5===j?i:j],[...D,i,j]);
}
add(0,[],[],[],[]);
let mask=A=>A.reduce((s,j)=>s|1<<j,0);
for(let {u,v,b,z,c} of M.G.flat())keys.add([u,v,b,z,c].join());
if(keys.size!==M.G.flat().length)throw Error('duplicated arcs');
let checked=0;
for(let [u,{D,b,e}] of M.S.entries()) for(let t of cols){
 if(mask(t.A)!==b||[0,1,2,3,4].some(i=>(e>>i&1)&&!t.D.includes(i)))continue;
 let F=[];
 for(let i=0;i<5;i++)if(!(D>>i&1)&&![i,(i+1)%5,(i+4)%5].some(j=>t.D.includes(j)))F.push(i);
 let v=M.I.get(rs(mask(t.D),mask(t.B),mask(F)));
 if(!keys.delete([u,v,mask(t.B),mask(t.V),t.B.length+t.V.length].join()))throw Error('independent transition');
 checked++;
}
if(keys.size||checked!==8426)throw Error('transition count '+[keys.size,checked,cols.length]);
return checked;
}
function witnesses(M,words){
let n=words.length,U=new Set,edges=[];
function add(a,b){if(U.has(a)||U.has(b)||a===b)throw Error('matching overlap');U.add(a);U.add(b);edges.push([a,b]);}
for(let [i,[b,z]] of words.entries())for(let j=0;j<5;j++){
 if(b>>j&1)add(i*5+j,((i+1)%n)*5+j);
 if(z>>j&1)add(i*5+j,i*5+(j+1)%5);
}
for(let i=0;i<n;i++)for(let j=0;j<5;j++)if(![i*5+j,i*5+(j+1)%5,i*5+(j+4)%5,((i+1)%n)*5+j,((i+n-1)%n)*5+j].some(v=>U.has(v)))throw Error('undominated '+n);
return {size:U.size,key:[...U].sort((a,b)=>a-b).join(',')};
}
let P=[[0,0],[0,4],[1,0]],B=[P,[[0,0],[12,0],[0,0],[1,0]],[[0,0],[0,4],[0,1],[0,4],[1,0]]];
function state(M,W,i){let n=W.length,{cov,I}=M;const get=j=>{let [b,z]=W[j],a=W[(j+n-1)%n][0],D=a|b|z|((z<<1|z>>4)&31);return [D,b]};
let [D,b]=get(i),before=get((i+n-1)%n)[0];return I.get((D*32+b)*32+(31&~(cov[D]|before)));}
let M=make(5),{d,k}=pot(M,3,2),C=critical(M,d),ts=literal(M);
if(k!==8||d.some(x=>x<-6)||M.G.flat().some(({u,v,c})=>3*c-2+d[u]-d[v]<0))throw Error('potential');
if(B.some(W=>state(M,W,W.length-1)!==35)||state(M,P,P.length-1)!==35)throw Error('anchor');
let pum=0;
for(let t=0;t<=100;t++)for(let b of B){let W=Array.from({length:t},()=>P).flat().concat(b);if(witnesses(M,W).size!==2*Math.ceil(2*W.length/3))throw Error('pumped cost');pum++;}
let counts=[];
for(let n of [3,6,9,12,15,18,30,45]){
let V=new Set,num=0;
for(let {V:comp,E} of C){
 if(E.length!==comp.length||comp.some(u=>E.filter(t=>t.u===u).length!==1))throw Error('not a cycle');
 if(n%comp.length)continue;
 for(let s of comp){let W=[],u=s;for(let i=0;i<n;i++){let {v,b,z}=E.find(t=>t.u===u);W.push([b,z]);u=v;}
 if(u!==s)throw Error('closed');
 let {size,key}=witnesses(M,W);if(size*3!==4*n)throw Error('count classification');V.add(key);num++;}
}
if(num!==(n%15===0?45:15)||V.size!==num)throw Error('count');
counts.push([n,num,V.size]);
}
const data=raw(M,5,45).ans;
if(data.slice(3).some((z,i)=>z!==Math.ceil(2*(i+3)/3)))throw Error('finite check');
for(let w of [3,4]){
 let A=raw(make(w),w,30).ans;
 for(let n=3;n<=30;n++){
 let want=w===3?Math.ceil(2*n/5):n%4===0?n/2:n%2?(n+1)/2:(n+2)/2;
 if(A[n]!==want)throw Error('published width control');
 }}
text({states:M.S.length,arcs:ts,potentialSweeps:k,pump:pum,critical:C.map(c=>c.V.length),counts,controls:56,finite:43});

function countOpt(M,d,nm){
let ans=Array(nm+1).fill(0n),L=M.S.length,orbit=new Map;
for(let [s,{D,b,e}] of M.S.entries()){
 let a=[D,b,e],m=s,rev=x=>{let s=0;for(let i=0;i<5;i++)s|=((x>>i)&1)<<((5-i)%5);return s;};
 for(let q=0;q<2;q++){for(let j=0;j<5;j++){m=Math.min(m,M.I.get((a[0]*32+a[1])*32+a[2]));a=a.map(M.rot);}a=a.map(rev);}
 orbit.set(m,(orbit.get(m)||0)+1);
}
let Q=M.G.flat().flatMap(({u,v,c})=>{let q=3*c-2+d[u]-d[v];return q<=2?[[u,v,q]]:[];});
for(let [i,m] of orbit){let a=Array(3*L).fill(0n),b=a.slice();a[i*3]=1n;let mul=BigInt(m);
 for(let n=1;n<=nm;n++){b.fill(0n);for(let [u,v,q] of Q)for(let k=0;k+q<=2;k++)if(a[3*u+k])b[3*v+k+q]+=a[3*u+k];
 ans[n]+=mul*b[3*i+n%3];[a,b]=[b,a];}}
return ans;
}

const TABLE=[[17,89335,922985,2737200,3118500,1215000],[20,158100,1274975,3263700,3361500,1215000],[23,257715,1692065,3826650,3604500,1215000],[26,393640,2177675,4426050,3847500,1215000],[14,42420,629075,2247150,2875500,1215000]];
function formula(n){
 if(n<3)return [324n,0n,50n][n];
 if(n%3===0)return n%15===0?45n:15n;
 if(n%3===1)return BigInt(n)*BigInt(6*n+({1:4,4:-14,7:58,10:40,13:22})[n%15]);
 if(n===5||n===8||n===11)return BigInt({5:400,8:2880,11:9570}[n]);
 let [base,...cc]=TABLE.find(([b])=>b%15===n%15),j=BigInt((n-base)/15),bin=1n,s=0n;
 for(let i=0;i<5;i++){s+=BigInt(cc[i])*bin;bin=bin*(j-BigInt(i))/BigInt(i+1);}return s;
}
let W=countOpt(M,d,1046);W[0]=324n;
for(let n=0;n<=1046;n++)if(W[n]!==formula(n))throw Error('matching counts '+[n,W[n],formula(n)]);
text({matchingCountsChecked:W.length});

function brute(n,k){
 let E=[],N=5*n,R=(1<<N)-1,dom=(i,j)=>(1<<(5*i+j))|(1<<(5*i+(j+1)%5))|(1<<(5*i+(j+4)%5))|(1<<(5*((i+1)%n)+j))|(1<<(5*((i+n-1)%n)+j));
 for(let i=0;i<n;i++)for(let j=0;j<5;j++)for(let [u,v] of [[i,(j+1)%5],[(i+1)%n,j]])E.push([(1<<(5*i+j))|(1<<(5*u+v)),dom(i,j)|dom(u,v)]);
 let count=0,T=new Set;function go(i,k,D,U){if(!k){if(D===R){count++;T.add(U);}return;}for(let j=i;j<=E.length-k;j++){let [p,q]=E[j];if(!(p&U))go(j+1,k-1,D|q,U|p);}}
 go(0,k,0,0);return [count,T.size];
}
let eq=[[15,15],[40,20],[400,400]];
let vals=[3,4,5].map((n,i)=>brute(n,Math.ceil(2*n/3)));
if(vals.some((a,i)=>a[0]!==eq[i][0]))throw Error('brute');
text({brute:vals});
