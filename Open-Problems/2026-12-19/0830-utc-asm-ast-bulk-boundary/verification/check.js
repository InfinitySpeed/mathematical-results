
const assert=(x,s)=>{if(!x)throw Error(s)};
function rows(W,lo,hi){
 const a=Array(W).fill(0),out=[];
 function go(j,v,k){
  if(j===hi+1){if(v===1)out.push([a.slice(),k]);return;}
  go(j+1,v,k);
  a[j-1]=1-2*v;go(j+1,1-v,k+v);a[j-1]=0;
 }go(lo,0,0);return out;
}
function literal(n,l,r,T,maxMinus=1000){
 const W=T?2*n-1:n,S=Array(W).fill(0),P=new Map;let nodes=0;
 const Q=Array.from({length:n},(_,i)=>T?rows(W,Math.max(i+1,l+1),Math.min(2*n-i-1,2*n-r-1)):
 rows(W,Math.max(1,l+1-i),Math.min(n,n-r+i)));
 function go(i,u,v){
 if(i===n){if(T||S.every(x=>x===1)){const k=u+','+v;P.set(k,(P.get(k)??0n)+1n);}return;}
 nodes++;
 for(const [a,d] of Q[i]){
 if(d+u>maxMinus)continue;
 let inv=0,c=0,ok=true;
 for(let j=0;j<W;j++){c+=a[j];inv+=c*S[j];if(S[j]+a[j]<0||S[j]+a[j]>1){ok=false;break;}}
 if(!ok)continue;for(let j=0;j<W;j++)S[j]+=a[j];
 go(i+1,u+d,v+inv);for(let j=0;j<W;j++)S[j]-=a[j];
 }
 }
 go(0,0,0);return {P,nodes};
}
const key=(x,v)=>x+','+v;
const add=(m,u,v,z)=>{let k=key(u,v);m.set(k,(m.get(k)??0n)+z);};
const same=(P,Q)=>P.size===Q.size&&[...P].every(([k,v])=>v===Q.get(k));
function hole(n,r){
 const IN=new Map([[0,new Map([['0,0',1n]])]]);
 let B=IN,S=new Map;
 for(let j=1;j<=n;j++){
  const C=new Map;
  function put(d,u,v,z){if(!C.has(d))C.set(d,new Map);add(C.get(d),u,v,z);}
  for(const [d,P] of B)for(const [k,z] of P){
   const [u,v]=k.split(',').map(Number);
   if(j<n)put(d+1,u,v+j-1,z);
   if(!r||j!==1){
    if(j===n)add(S,u,v+j-1-d,z);else put(0,u,v+j-1-d,z);
   }
   if(j<n)for(let f=1;f<=d;f++)put(f,u+1,v+j-2-d+f,z);
  }
  B=C;
 }
 return S;
}
function ASTformula(n,r){
 let B=new Map([[1,new Map([['0,0',1n]])]]),S=new Map;
 const N=n*(n-1)/2;
 if(!r)add(S,0,N,1n);
 for(let j=2;j<=n;j++){
  const C=new Map;
  function put(d,u,v,z){if(!C.has(d))C.set(d,new Map);add(C.get(d),u,v,z);}
  for(const [d,P] of B)for(const [k,z] of P){
   const [u,v]=k.split(',').map(Number);
   put(d+1,u,v,z);
   if(!r||j===n)add(S,u,v-d+N,z);
   put(0,u,v-d,z);
   for(let f=1;f<=d;f++)put(f,u+1,v+f-d-1,z);
  }
  B=C;
 }
 return S;
}

console.log(JSON.stringify({literal:(()=>{
let tries=0,nodes=0,tab=[],larges=0;
for(let n=2;n<=8;n++){
 for(let r=0;r<=1;r++){
  const A=literal(n,n-2,r,0),B=literal(n,n-2,r,1),C=hole(n,r),D=ASTformula(n,r);
  assert(same(A.P,B.P)&&same(B.P,C)&&same(C,D),'near '+[n,r]);
  tries++;nodes+=A.nodes+B.nodes;tab.push([n,r,A.P.size,[...A.P.values()].reduce((a,b)=>a+b,0n).toString()]);
 }
}
for(let n=9;n<=27;n++)for(let r=0;r<=1;r++){assert(same(hole(n,r),ASTformula(n,r)),'DP');larges++;}
return {tries,nodes,tab,larges};
})()}));
console.log(JSON.stringify({permutation:(()=>{
function zadd(a,b,k=0){for(let i=0;i<b.length;i++)a[i+k]=(a[i+k]??0n)+(b[i]??0n);}
function qnum(a,k){const v=[];for(let i=0;i<k;i++)zadd(v,a,i);return v;}
function optional(P,qexp){const Z=Array.from({length:P.length+1},()=>[]);P.forEach((v,i)=>{zadd(Z[i],v);zadd(Z[i+1],v,qexp)});return Z;}
function diff(P){return P.slice(1).map((v,i)=>qnum(v,i+1));}
function apoly(n,k,r){
 let P=[[1n]];
 for(let i=1;i<=n;i++){
  if(i===1||i<=k+1)P=optional(P,0);
  if(i>1&&i<=n-r)P=optional(P,i-1);
  P=diff(P);
 }
 return P[0].map(x=>x??0n);
}
function prod(n,k,r){
 const qexp=(n-k)*(n-k-1)/2;let d=[1n];
 for(let i=1;i<=n;i++){
 const c=Math.min(n,i+k)-Math.max(1,r+2-i)+2-i;
 d=qnum(d,c);
 }
 const z=Array(qexp).fill(0n).concat(d);
 return z;
}
function litperm(n,k,r,T){
 const A=Array.from({length:n},(_,i)=>T?[Math.max(i+1,n-k),Math.min(2*n-i-1,2*n-r-1)]:
 [Math.max(1,n-k-i),Math.min(n,n-r+i)]), out=[], X=[];
 let leaves=0;
 function go(i,S,v){
 if(i===n){leaves++;out[v]=(out[v]??0n)+1n;return;}
 const [lo,hi]=A[i];
 for(let j=lo;j<=hi;j++)if(!(S>>j&1)){let q=0;for(let a of X)q+=+(a>j);X.push(j);go(i+1,S|1<<j,v+q);X.pop();}
 }
 go(0,0,0);
 return {P:Array.from(out,x=>x??0n),leaves};
}
const arrsame=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
let pCases=0,pLeaves=0,lCases=0,modCases=0;
for(let n=1;n<=10;n++)for(let k=0;k<n;k++)for(let r=0;r<=k;r++){
 const A=apoly(n,k,r),B=prod(n,k,r);assert(arrsame(A,B),'q-D '+[n,k,r]);pCases++;
 if(n<=8){const C=litperm(n,k,r,0),D=litperm(n,k,r,1);assert(arrsame(C.P,D.P)&&arrsame(D.P,A),'litP '+[n,k,r]);lCases++;pLeaves+=C.leaves+D.leaves;}
}
const mod=1000000007n;
const qeval=(s,q)=>{let x=1n,v=0n;for(let j=0;j<s;j++){v=(v+x)%mod;x=x*q%mod;}return v;};
function modD(n,k,r,q){
 let P=[1n],pow=1n;
 for(let i=1;i<=n;i++){
  const opt=x=>{const C=Array(P.length+1).fill(0n);for(let t=0;t<P.length;t++){C[t]=(C[t]+P[t])%mod;C[t+1]=(C[t+1]+P[t]*x)%mod;}P=C;};
  if(i===1||i<=k+1)opt(1n);if(i>1&&i<=n-r)opt(pow);
  P=P.slice(1).map((v,j)=>v*qeval(j+1,q)%mod);pow=pow*q%mod;
 }
 return P[0];
}
function modProd(n,k,r,q){
 let x=1n;for(let v=0;v<(n-k)*(n-k-1)/2;v++)x=x*q%mod;
 for(let i=1;i<=n;i++){const c=Math.min(n,i+k)-Math.max(1,r+2-i)+2-i;x=x*qeval(c,q)%mod;}
 return x;
}
for(let n=15;n<=81;n+=3)for(let k of [0,1,2,Math.floor(n/3),n-2,n-1])for(let r of [0,k>>1,k])for(let q of [0n,1n,2n,101n]){
 assert(modD(n,k,r,q)===modProd(n,k,r,q),'modular');modCases++;
}
return {pCases,pLeaves,lCases,modCases};
})()}));
console.log(JSON.stringify({coefficients:(()=>{
function comb(n,k){if(k<0||k>n||n<0)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n+1-i)/BigInt(i);return a;}
function closed(n,r){
 const O=new Map;const N=n*(n-1)/2;
 if(!r)add(O,0,N,1n);
 for(let j=1;j<n;j++)for(let m=0;m<j;m++){
  const a=r?comb(n-2,j-1-m)+BigInt(n-j)*comb(n-2,j-2-m):BigInt(n-j)*comb(n-1,j-1-m);
  const x=a*comb(j,m);
  assert(x%BigInt(j)===0n,'integrality');
  add(O,m,N-j,x/BigInt(j));
 }
 return O;
}
let cases=0,coeff=0,cat=0;
for(let n=2;n<=44;n++){
 for(let r=0;r<=1;r++){const P=closed(n,r),Q=hole(n,r);assert(same(P,Q),'binom '+[n,r]);cases++;coeff+=P.size;}
 const c=comb(2*n,n)/BigInt(n+1),d=comb(2*n-2,n-1)/BigInt(n);
 assert(c===[...closed(n,0).values()].reduce((a,b)=>a+b,0n)&&c-d===[...closed(n,1).values()].reduce((a,b)=>a+b,0n),'Catalan');
 cat++;
}
return {cases,coeff,cat};
})()}));
console.log(JSON.stringify({debt:(()=>{
function cleanZero(n,l,r){
 const W=2*n-1,S=Array(W).fill(0),T=Array(W).fill(0),G=new Map;let lost=0,first=null;
 const Q=Array.from({length:n},(_,i)=>rows(W,Math.max(i+1,l+1),Math.min(2*n-i-1,2*n-r-1))).map(x=>x.filter(v=>v[1]<=1));
 let stack=[];
 function go(i,u,w){
 if(i===n){if(S.some((x,j)=>x===0&&T[j])){lost++;first??=stack.map(a=>a.slice());return;}add(G,u,w,1n);return;}
 for(const [a,d] of Q[i]){
 if(u+d>1)continue;
 let inv=0,c=0,ok=true;
 for(let j=0;j<W;j++){c+=a[j];inv+=c*S[j];if(S[j]+a[j]<0||S[j]+a[j]>1){ok=false;break;}}
 if(!ok)continue;for(let j=0;j<W;j++){S[j]+=a[j];T[j]+=Math.abs(a[j]);}
 stack.push(a);go(i+1,u+d,w+inv);stack.pop();for(let j=0;j<W;j++){S[j]-=a[j];T[j]-=Math.abs(a[j]);}
 }
 }go(0,0,0);return {G,lost,first};
}
let checked=0,lost=0,witness=null;
for(let n=2;n<=6;n++)for(let k=0;k<n;k++)for(let r=0;r<=k;r++){
 const l=n-k-1,A=literal(n,l,r,0,1),B=literal(n,l,r,1,1),C=cleanZero(n,l,r);
 assert(same(A.P,B.P),'check one minus, not proof');
 assert((!C.lost)===same(B.P,C.G),'deficit');
 checked++;lost+=C.lost;if(C.lost&&!witness)witness={n,l,r,tri:C.first};
}
return {checked,lost,witness};
})()}));
