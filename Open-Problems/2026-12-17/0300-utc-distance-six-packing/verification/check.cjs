const assert=p=>{if(!p)throw Error('assertion failed')};
const low=[[1,7,[1,3,6]],[2,14,[5,9]],[4,84,[0,16,32,53,68]],[5,21,[18]],[6,28,[14]],[7,252,[7,40,74,114,147,193,226]],[8,84,[4,49]]], patterns=[[2,12,21,35,44,54,63,77],[2,12,21,35,44,58,67,77]];
const distance=d=>{d=Math.abs(d);let q=Math.floor(d/6),r=d%6;return q+Math.min(r,7-r);};
const allowed=(d,c)=>distance(d)>c;
function scaffold(bits){
 let P=bits.length*84,A=Array(P).fill(0);
 function fill(i,c){if(A[i])throw Error('overlap');A[i]=c;}
 for(let i=0;i<P;i++)for(let [c,m,S] of low)if(S.includes(i%m))fill(i,c);
 for(let b=0;b<bits.length;b++)for(let p of patterns[+bits[b]])fill(84*b+p,3);
 return A;
}
const isvalid=A=>A.every((c,i)=>!c||Array.from({length:6*c},(_,j)=>j+1).every(d=>A[(i+d)%A.length]!==c||allowed(d,c)));
function cap(H,P,c){
 let K=0,N=H.length,g=6*c-9;
 for(let i=0;i<N;i++){
  let R=Array.from({length:N},(_,j)=>H[(i+j)%N]+((i+j)>=N?P:0)-H[i]);
  let D=new Int16Array(N);D.fill(-1);D[0]=1;
  let p=0,m=-1;
  for(let j=1;j<N;j++){
    while(p<j&&R[j]-R[p]>6*c){m=Math.max(m,D[p]);p++;}
    let v=m;for(let k=p;k<j&&R[j]-R[k]>=g;k++)if(allowed(R[j]-R[k],c))v=Math.max(v,D[k]);
    if(v>=0)D[j]=v+1;
    if(D[j]>K&&allowed(P-R[j],c))K=D[j];
  }
  if(allowed(P,c))K=Math.max(K,1);
 }
 return K;
}
function metrics(A){let H=A.flatMap((c,i)=>c?[]:[i]);let K=Array.from({length:11},(_,i)=>cap(H,A.length,9+i));return [H.length,K,K.reduce((s,x)=>s+x,0)];}
function gap(x,c,P){for(let d=(x+P)%P||P;;d+=P)if(allowed(d,c))return d;}
function mean(H,P,c){
 let A=H.map(i=>H.map(j=>gap(j-i,c,P))),n=H.length,F=[Array(n).fill(0)];
 for(let k=1;k<=n;k++){let D=Array(n).fill(Infinity);for(let i=0;i<n;i++)for(let j=0;j<n;j++)D[j]=Math.min(D[j],F[k-1][i]+A[i][j]);F.push(D);}
 let [p,q]=F[n].map((x,i)=>F.slice(0,n).map((_,k)=>[x-F[k][i],n-k]).reduce((a,b)=>a[0]*b[1]>b[0]*a[1]?a:b)).reduce((a,b)=>a[0]*b[1]<b[0]*a[1]?a:b);
 const g=(a,b)=>b?g(b,a%b):a,G=g(p,q);p/=G;q/=G;
 let D=Array(n).fill(0);for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)D[j]=Math.min(D[j],D[i]+q*A[i][j]-p);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(D[j]>D[i]+q*A[i][j]-p)throw Error('potential');
 let S=H.map((_,i)=>H.flatMap((_,j)=>D[j]===D[i]+q*A[i][j]-p?[j]:[])),col=H.map(()=>0);
 function dfs(i){if(col[i]===1)return true;if(col[i]===2)return false;col[i]=1;for(let j of S[i])if(dfs(j))return true;col[i]=2;return false;}
 if(!H.some((_,i)=>dfs(i)))throw Error('no tight cycle');
 return [p,q];
}
function masksets(H,P,c,m){
 const N=H.length,O=[];
 let dp=new Int16Array(N),bits=H.map((_,i)=>1n<<BigInt(i));
 for(let k=0;k<N;k++){
  dp.fill(-30000);
  for(let i=N-1;i>=k;i--){
   let v=allowed(P+H[k]-H[i],c)?0:-30000;
   for(let j=i+1;j<N;j++)if(allowed(H[j]-H[i],c))v=Math.max(v,1+dp[j]);
   dp[i]=v;
  }
  function dfs(i,b,z){if(!z){if(allowed(P+H[k]-H[i],c))O.push(b);return;}for(let j=i+1;j<N;j++)if(dp[j]>=z-1&&allowed(H[j]-H[i],c))dfs(j,b|bits[j],z-1);}
  if(dp[k]>=m-1)dfs(k,bits[k],m-1);
 }
 return O;
}
function cover(H,S,budget){
 const n=H.length,K=S.length,A=S.flatMap((m,i)=>m.map(x=>[i,x])),R=Array.from({length:n+K},()=>[]);
 for(let z=0;z<A.length;z++){let [i,x]=A[z];R[n+i].push(z);for(let j=0;j<n;j++)if(x>>BigInt(j)&1n)R[j].push(z);}
 const V=(1n<<BigInt(n))-1n;
 let nodes=0;
 function f(B,U,cur){
  if(++nodes>budget)return -1;
  if(U===(1<<K)-1)return B===V?cur:0;
  let best=null,small=1e9;
  for(let i=0;i<n+K;i++)if(i<n?!(B>>BigInt(i)&1n):!(U>>(i-n)&1)){
   let Q=[];
   for(let z of R[i]){let [j,x]=A[z];if(!(U>>j&1)&&!(B&x))Q.push(z);if(Q.length>=small)break;}
   if(!Q.length)return 0;
   if(Q.length<small){best=Q;small=Q.length;if(small===1)break;}
  }
  for(let z of best){let [j,x]=A[z];let r=f(B|x,U|1<<j,[...cur,z]);if(r)return r;}
  return 0;
 }
 let X=f(0n,0,[]);return [X===-1?-1:X?1:0,nodes,X&&X!==-1?X.map(z=>A[z]):[]];
}
function bound(P,k){
 const h=Array.from({length:Math.max(k,9)+1},(_,i)=>!allowed(P,i)?0:i>=5?Math.floor(P/(6*i-9)):P);
 let rem=h.slice(10,k+1).reduce((a,b)=>a+b,0),best=0;
 for(let x=0;x<=Math.floor(65*P/84);x++){
 let v6=Math.min(h[6],Math.floor((47*P-54*x)/146),Math.floor(17*P/21)-x),
 v7=Math.min(h[7],Math.floor((276*P-343*x)/381),Math.floor(101*P/126)-x),
 v8=Math.min(h[8],Math.floor((19*P-24*x)/18),Math.floor(79*P/99)-x),
 v9=Math.min(h[9],Math.floor((355*P-441*x)/660));
 if(Math.min(v6,v7,v8,v9)<0)continue;
 best=Math.max(best,x+Math.min(v6+v7,Math.floor((469*P-548*x)/708))+v8+v9+rem);
 }return best;
}
function can(P,k){
 const h=Array.from({length:k+1},(_,i)=>!allowed(P,i)?0:i>=5?Math.floor(P/(6*i-9)):P);
 let rem=h.slice(10).reduce((a,b)=>a+b,0),R=rem+h[8],R2=R+h[9],
 lo=Math.max(0,Math.ceil((708*(P-R2)-469*P)/160)),
 hi=Math.min(Math.floor(65*P/84),Math.floor((469*660*P+355*708*P-708*660*(P-R))/(441*708-160*660)));
 for(let x=lo;x<=hi;x++){
  const y6=Math.min(h[6],Math.floor((47*P-54*x)/146),Math.floor(17*P/21)-x),
  y7=Math.min(h[7],Math.floor((276*P-343*x)/381),Math.floor(101*P/126)-x),
  y8=Math.min(h[8],Math.floor((19*P-24*x)/18),Math.floor(79*P/99)-x),
  y9=Math.min(h[9],Math.floor((355*P-441*x)/660));
  if(Math.min(y6,y7,y8,y9)<0)continue;
  if(x+Math.min(y6+y7,Math.floor((469*P-548*x)/708))+y8+y9+rem>=P)return true;
 }
 return false;
}

function validSigned(A){
 if(A.some(c=>!Number.isInteger(c)||c<1||c>20))return false;
 for(let i=0;i<A.length;i++){let c=A[i];for(let a=-c;a<=c;a++)for(let b=-c+Math.abs(a);b<=c-Math.abs(a);b++){
  let d=a+6*b;if(d!==0&&A[(i+d+A.length)%A.length]===c)return false;
 }}
 return true;
}
let words={};
for(let b of ["010","110"]){
 const B=scaffold(b),H=B.flatMap((x,i)=>x?[]:[i]),K=Array.from({length:12},(_,i)=>cap(H,B.length,i+9));
 assert(K.reduce((a,b)=>a+b)===35);
 const [r,n,w]=cover(H,K.map((m,i)=>masksets(H,252,i+9,m)),350000);
 assert(r===1);
 for(let [c,x] of w)H.forEach((v,i)=>{if(x>>BigInt(i)&1n)B[v]=c+9});
 assert(isvalid(B)&&validSigned(B)&&B.includes(20));
 words[b]={word:B,nodes:n};
}
const Z=scaffold("010"),Y=scaffold("110"),H=Z.flatMap((x,i)=>!x||!Y[i]?[i]:[]);
assert(H.length===37);
for(let a of ["010","110"])for(let b of ["010","110"])assert(isvalid(scaffold(a+b)));
const capMean=Array.from({length:10},(_,i)=>mean(H,252,9+i));
assert(JSON.stringify(capMean)===JSON.stringify([[252,5],[56,1],[63,1],[756,11],[378,5],[84,1],[84,1],[189,2],[504,5],[1764,17]]));
let exclusions=[];
for(let b of ["010010","010110","110010","110110"]){
 const B=scaffold(b),H=B.flatMap((x,i)=>x?[]:[i]),[h,K,total]=metrics(B);
 if(total<h){exclusions.push([b,total,0]);continue;}
 assert(total===70);
 const [r,n]=cover(H,K.map((m,i)=>masksets(H,504,i+9,m)),350000);
 assert(r===0);exclusions.push([b,total,n]);
}
let minRelax={};
for(let k of [17,18,19,20]){
 for(let p=1;p<=1000;p++)assert((bound(p,k)>=p)===can(p,k));
 let p=1;while(!can(p,k)&&p<20000)p++;
 minRelax[k]=p;
}
assert(JSON.stringify(Object.values(minRelax))===JSON.stringify([16380,408,279,210]));
console.log(JSON.stringify({words,capMean,exclusions,minRelax}));
