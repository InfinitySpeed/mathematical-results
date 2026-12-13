"use strict";

function near(n,d){
 let F=(1<<n)-1,N=F+1,target=n-d,m=n+1,L=new Uint8Array(m*m),C=new Uint32Array(m*m),bits=Array.from({length:N},(_,x)=>Uint8Array.from({length:n},(_,i)=>(x>>i)&1)),pop=new Uint8Array(N);
 for(let i=1;i<N;i++)pop[i]=pop[i>>>1]+(i&1);
 function rev(x){let z=0;for(let i=0;i<n;i++)z=z*2+((x>>i)&1);return z;}
 function len(X,y){let s=0;for(let a of X){let u=s|(a?y:F^y),v=(s<<1)|1;s=u&~(u-v);}return pop[s];}
 function count(X,Y){
  for(let i=0;i<=n;i++){C[n*m+i]=1;C[i*m+n]=1;}
  for(let i=n-1;i>=0;i--)for(let j=n-1;j>=0;j--){
   let p=i*m+j,q=p+m+1;
   if(X[i]===Y[j]){L[p]=L[q]+1;C[p]=C[q];}else {
    let a=L[p+m],b=L[p+1];L[p]=Math.max(a,b);C[p]=a>b?C[p+m]:b>a?C[p+1]:C[p+m]+C[p+1]-(L[q]===a?C[q]:0);
   }
  }
  return C[0];
 }
 let best=0,considered=0,eligible=0,winners=0,examples=[];
 for(let x=0;x<N;x++){
  let r=rev(x);if(x>(x^F)||x>r||x>(r^F))continue;
  for(let y=0;y<N;y++){
   considered++;if(len(bits[x],y)!==target)continue;eligible++;
   let z=count(bits[x],bits[y]);if(L[0]!==target)throw Error('bitset discrepancy');
   if(z>best){best=z;examples=[];winners=0;}
   if(z===best){winners++;if(examples.length<8)examples.push([Array.from(bits[x]).join(""),Array.from(bits[y]).join("")]);}
  }
 }
 return {n,d,best,considered,eligible,winners,examples};
}

function independentNear(n,d){
 let N=2**n,F=N-1,m=n+1,J=m*m,target=n-d,P=[],A=[],canonical=new Uint16Array(N),L=new Uint8Array(J),C=new Uint32Array(J);
 function rev(x){let z=0;for(let i=0;i<n;i++)z=z*2+((x>>i)&1);return z;}
 for(let x=0;x<N;x++){let r=rev(x);canonical[x]=Math.min(x,x^F,r,r^F);let a=new Int8Array(m).fill(-1),b=new Int8Array(m).fill(-1);for(let i=n-1;i>=0;i--){a[i]=a[i+1];b[i]=b[i+1];if(x>>i&1)b[i]=i;else a[i]=i;}A.push(a);P.push(b);}
 for(let i=0;i<m;i++){C[n*m+i]=1;C[i*m+n]=1;}let best=0,cases=0,eligible=0,witness=null;
 for(let x=0;x<N;x++)if(canonical[x]===x)for(let y=x+1;y<N;y++){
  if(canonical[y]<x)continue;
  const a=A[x],b=P[x],c=A[y],d=P[y];
  for(let i=n-1;i>=0;i--){let aa=(a[i]+1)*m,bb=(b[i]+1)*m;
   for(let j=n-1;j>=0;j--){
    let l=0,z=1,p=i*m+j;
    if(aa&&c[j]>=0){let s=aa+c[j]+1;l=L[s]+1;z=C[s];}
    if(bb&&d[j]>=0){let s=bb+d[j]+1,h=L[s]+1;if(h>l){l=h;z=C[s];}else if(h===l)z+=C[s];}
    L[p]=l;C[p]=z;
   }
  }
  cases++;if(L[0]!==target)continue;eligible++;let z=C[0];if(z>best){best=z;witness=[x,y];}
 }
 return {n,d,best,cases,eligible,witness};
}
"use strict";

function choose(n,k){let u=1n;for(let i=1;i<=k;i++)u=u*BigInt(n+1-i)/BigInt(i);return u;}
function dp(x,y,useBig=false){
 const n=x.length,m=y.length,N=(n+1)*(m+1),s=m+1,L=new Uint16Array(N),D=useBig?Array(N).fill(1n):new Uint32Array(N);
 if(!useBig)D.fill(1);
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--){
  let p=i*s+j,q=p+s+1;
  if(x[i]===y[j]){L[p]=L[q]+1;D[p]=D[q];}
  else {let a=L[p+s],b=L[p+1];L[p]=Math.max(a,b);D[p]=a>b?D[p+s]:b>a?D[p+1]:D[p+s]+D[p+1]-(L[q]===a?D[q]:(useBig?0n:0));}
 }
 return [L[0],D[0]];
}
function earliest(x,y){
 let q=Math.max(2,...x,...y)+1,m=y.length,n=x.length,s=m+1,N=(n+1)*(m+1),L=new Uint16Array(N),D=new Array(N).fill(1n);
 function next(w){let A=new Int16Array((w.length+1)*q).fill(-1);for(let i=w.length-1;i>=0;i--){for(let j=0;j<q;j++)A[i*q+j]=A[(i+1)*q+j];A[i*q+w[i]]=i;}return A;}
 let X=next(x),Y=next(y);
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--){
  let p=i*s+j,r=0,d=1n;
  for(let c=0;c<q;c++){let a=X[i*q+c],b=Y[j*q+c];if(a<0||b<0)continue;let v=(a+1)*s+b+1,w=L[v]+1;if(w>r){r=w;d=D[v];}else if(w===r)d+=D[v];}
  L[p]=r;D[p]=d;
 }
 return [L[0],D[0]];
}
function witness(q,a,b){
 if(a>b){let [y,x]=witness(q,b,a);return [x,y];}
 if(a<1)throw Error('positive deficits only');
 let u=a+b-1+(q===2?a-1:0);
 if(q===2){
  let x=Array.from({length:u+a},(_,i)=>i&1),y=[1];
  for(let j=1;j<a+b-1;j++)y.push((j+1)&1,(j+1)&1);
  y.push((a+b)&1);return [x,y];
 }
 return [Array.from({length:u+a},(_,i)=>i%3),Array.from({length:u+b},(_,i)=>[1,0,2][i%3])];
}
function classification(q,x,y,a,b){
 if(a>b)return classification(q,y,x,b,a);
 if(a===1){return [...x].slice(0,-1).every((z,i)=>z!==x[i+1]&&y[2*i]===x[i+1]&&y[2*i+1]===z);}
 if(q===2){
  function orient(x,y){let A=x[0];if(!x.every((z,i)=>z===(A^(i&1))))return false;let box=[A^1];for(let j=1;j<a+b-1;j++)box.push(A^((j+1)&1),A^((j+1)&1));box.push(A^((a+b)&1));return box.length===y.length&&box.every((z,i)=>z===y[i]);}
  return orient(x,y)||(a===b&&orient(y,x));
 }
 let ref=[x[0],x[1],x[2]];
 return new Set(ref).size===3&&x.every((z,i)=>z===ref[i%3])&&y.every((z,i)=>z===ref[[1,0,2][i%3]]);
}
function generate(q,N){
 let A=[[]];for(let n=1;n<=N;n++){
 const step=[];for(let x of A.filter(x=>x.length===n-1))for(let j=0;j<q;j++)step.push([...x,j]);A.push(...step);
 }return A;
}
function brute(x,y){
 let M=new Set(),m=0,c=0;for(let mask=0;mask<2**x.length;mask++){let t="";for(let i=0;i<x.length;i++)if(mask>>i&1)t+=String(x[i]);M.add(t);}
 let Z=new Set();for(let mask=0;mask<2**y.length;mask++){let t="";for(let i=0;i<y.length;i++)if(mask>>i&1)t+=String(y[i]);Z.add(t);}
 for(let t of Z)if(M.has(t)){if(t.length>m){m=t.length;c=1;}else if(t.length===m)c++;}
 return [m,c];
}
function exhaustive(q,N,oracleCut){
 let A=generate(q,N),C=Array.from({length:2*N+1},(_,n)=>Array.from({length:n+1},(_,k)=>Number(choose(n,k))));
 let data={q,N,words:A.length,orderedPairs:0,saturated:0,shortest:0,literalPairs:0,greedyPairs:0,profiles:0,maxCut:{}},found=new Map();
 for(let x of A){
 let m=0,canonical=true;for(let z of x){if(z>m){canonical=false;break;}if(z===m)m++;}
 if(!canonical)continue;
 let multiplicity=1;for(let i=0;i<m;i++)multiplicity*=q-i;
 for(let y of A){
  let [u,c]=dp(x,y);data.orderedPairs+=multiplicity;
  if(x.length<=oracleCut&&y.length<=oracleCut){let [t,k]=brute(x,y);if(t!==u||k!==c)throw Error('literal oracle discrepancy');data.literalPairs++;}
  // independent first-symbol-partition count, on a fixed scattered deterministic subsample
  if((data.orderedPairs%127)===0){let [t,k]=earliest(x,y);if(t!==u||k!==BigInt(c))throw Error('earliest oracle discrepancy');data.greedyPairs++;}
  let a=x.length-u,b=y.length-u,max=C[a+b][a];
  if(c>max)throw Error('binomial bound exceeded');
  if(!a||!b||c!==max)continue;
  data.saturated+=multiplicity;
  let p=0;while(p<Math.min(x.length,y.length)&&x[p]===y[p])p++;
  if(x[p+1]!==y[p]||x[p]!==y[p+1])throw Error('saturated mismatch failed crossing');
  let fx=0,fy=0;while(p+1+fx<x.length&&p+fx<y.length&&x[p+1+fx]===y[p+fx])fx++;
  while(p+fy<x.length&&p+1+fy<y.length&&x[p+fy]===y[p+1+fy])fy++;
  if(q===2&&a>=2&&b>=2&&Math.max(fx,fy)<2)throw Error('binary heavy-branch control');
  let g=a+b-1+(q===2?Math.min(a,b)-1:0);
  if(u<g)throw Error('unexpected short saturation '+[q,a,b,u,x,y]);
  if(u===g){if(!classification(q,x,y,a,b))throw Error('unexpected shortest witness '+[q,a,b,u,x,y]);data.shortest+=multiplicity;let k=a+','+b;found.set(k,(found.get(k)||0)+multiplicity);}
 }}
 for(let a=1;a<=N;a++)for(let b=1;b<=N;b++){
  let h=a+b-1+(q===2?Math.min(a,b)-1:0);
  if(h+a>N||h+b>N)continue;
  let expect=Math.min(a,b)===1?q*(q-1)**Math.max(a,b):q===2?(a===b?4:2):q*(q-1)*(q-2);
  if(found.get(a+','+b)!==expect)throw Error('shortest multiplicity profile discrepancy '+[q,a,b,expect,found.get(a+','+b)]);
  data.profiles++;data.maxCut[a+','+b]=expect;
 }
 return data;
}
function constructed(N){
 let cases=0,large=0;for(let q of [2,3])for(let a=1;a<=N;a++)for(let b=1;b<=N;b++){
  let [x,y]=witness(q,a,b),[u,c]=dp(x,y,true),[t,k]=earliest(x,y),g=a+b-1+(q===2?Math.min(a,b)-1:0);
  if(u!==g||u!==t||c!==k||c!==choose(a+b,a)||!classification(q,x,y,a,b))throw Error('constructed discrepancy '+[q,a,b]);cases++;
 }
 for(let q of [2,3])for(let [a,b] of [[1,256],[2,128],[16,128],[64,128],[128,128],[97,193]]){
  let [x,y]=witness(q,a,b),[u,c]=dp(x,y,true),[t,k]=earliest(x,y),g=a+b-1+(q===2?Math.min(a,b)-1:0);
  if(u!==g||u!==t||c!==k||c!==choose(a+b,a)||!classification(q,x,y,a,b))throw Error('large constructed discrepancy '+[q,a,b]);large++;
 }
 return {cases,large};
}


function oneShort(d){
 let n=4*d-3,x=Array.from({length:n},(_,i)=>i&1),y=[1];for(let j=1;j<=2*d-2;j++)y.push((j+1)&1,(j+1)&1);
 let a=dp(x,y,true),b=earliest(x,y),expected=choose(2*d,d)-choose(2*d-2,d-1);
 if(a[0]!==3*d-3||a[1]!==expected||b[0]!==a[0]||b[1]!==a[1])throw Error('one-short family mismatch '+d);
 return String(expected);
}
const sample=[[5,2,4],[9,3,15],[11,4,26],[12,4,36],[13,4,50]];
if(process.argv[2]!=="family")for(const [n,d,goal] of sample){
 let a=near(n,d),b=independentNear(n,d);
 if(a.best!==goal||b.best!==goal)throw Error('independent exact near-bound disagreement '+n);
 console.log(JSON.stringify({n,d,exact:goal,engine1:a,engine2:b}));
}
let sketches=[];for(let d=2;d<=64;d++)sketches.push(oneShort(d));
console.log(JSON.stringify({familyChecks:sketches.length,first:sketches.slice(0,5),last:sketches.at(-1)}));
