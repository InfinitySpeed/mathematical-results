const check=(x,m)=>{if(!x)throw Error(m);};
const rr=k=>k+(k>>1)-1, s=k=>(k>>1)-1;
const split=(t,u)=>(i,j)=>i<t||j<t;
function rowMasks(n,E){
 const M=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(E(i,j)){M[i]|=1<<j;M[j]|=1<<i;}return M;
}
function complement(A){const F=(1<<A.length)-1;return A.map((m,i)=>F^m^(1<<i));}
function component(A,i){let V=1<<i,F=V;while(F){const e=F&-F;F^=e;const z=A[31-Math.clz32(e)]&~V;V|=z;F|=z;}return V;}
function diameter2(A){let n=A.length,full=(1<<n)-1;return A.every((m,i)=>{let v=m|1<<i;for(;m;m&=m-1)v|=A[31-Math.clz32(m&-m)];return v===full;});}
function rainbow(A,colors,k){
 const n=A.length,r=Math.max(...colors)+1;if(r<k)return false;
 const C=colors.map(x=>1<<x),memo=new Int8Array(n*(1<<r));
 function go(x,U,k){
   if(k===1)return true;
   const key=n*U+x;if(memo[key])return false;
   for(let q=A[x];q;q&=q-1){const y=31-Math.clz32(q&-q);if(!(U&C[y])&&go(y,U|C[y],k-1))return true;}
   memo[key]=1;return false;
 }
 for(let i=0;i<n;i++)if(go(i,C[i],k))return true;
 return false;
}
function literalDistance(A){
 const n=A.length,ans=Array.from({length:2},()=>Array(n).fill(0));
 for(let i=0;i<n;i++){
   let f=1<<i,seen=f;
   for(let d=0;d<2;d++){
     let u=0;for(let q=f;q;q&=q-1)u|=A[31-Math.clz32(q&-q)];
     ans[d][i]=u&~seen;seen|=u;f=ans[d][i];
   }
   check(seen===(1<<n)-1,'distance not at most two');
 }
 return ans;
}
function* partitions(n,C=[0],r=1){
 if(C.length===n){yield [C.slice(),r];return;}
 for(let i=0;i<=r;i++){C.push(i);yield* partitions(n,C,Math.max(r,i+1));C.pop();}
}
let splitColorings=0,splitInstances=0,universalBounds=0;
for(let n=2;n<=8;n++){
 const colors=[...partitions(n)];
 for(let t=1;t<=n;t++){
   const A=rowMasks(n,split(t,n-t)),[G,H]=literalDistance(A),bad=Array(n+3).fill(0);
   for(const [C,r] of colors){
     let g=1;
     for(let k=r;k>=2;k--)if(rainbow(G,C,k)||rainbow(H,C,k)){g=k;break;}
     for(let k=g+1;k<=n+2;k++)bad[k]=Math.max(bad[k],r);splitColorings++;
   }
   for(let k=2;k<=n+2;k++){
     const expected=Math.min(n+1,Math.max(k,Math.min(t,s(k))+Math.min(n-t,k-1)+1));
     check(bad[k]+1===expected,'complete split formula');
   }
   splitInstances++;
 }
 for(let k=4;k<=n+2;k++)for(let t=1;t<=n;t++){
   let max=0;for(let u=t;u<=n;u++){
     const v=Math.min(n+1,Math.max(k,Math.min(u,s(k))+Math.min(n-u,k-1)+1));
     max=Math.max(max,v);
   }
   check(max===Math.min(n+1,rr(k),Math.max(k,n-t+s(k)+1)),'extremal t formula');
   universalBounds++;
 }
}
let minimalTotal=0,minimalSuccess=0,minimumEdges=[];
for(let M=0;M<1<<15;M++){
 const G=Array(7).fill(1);G[0]=126;let pos=0;
 for(let i=1;i<7;i++)for(let j=i+1;j<7;j++,pos++)if(M&(1<<pos)){G[i]|=1<<j;G[j]|=1<<i;}
 const [A,B]=literalDistance(G),C=[0,1,2,3,4,5,6];
 if(!rainbow(A,C,6)&&!rainbow(B,C,6)){
   minimalSuccess++;
   const ds=G.map(m=>{let r=0;for(;m;m&=m-1)r++;return r;}).sort((a,b)=>a-b);
   check(ds.join(',')==='2,2,2,2,2,6,6','minimal graph degree profile');
   minimumEdges.push(M);
 }
 minimalTotal++;
}
check(minimalSuccess===6,'minimal pinned witness labels');
function criterion(A,C,k){
 const n=A.length,full=(1<<n)-1,B=complement(A),r=rr(k)-1;
 const P=Array.from({length:r},()=>[]);C.forEach((g,i)=>P[g].push(i));
 let rest=full;
 while(rest){
   const H=component(B,31-Math.clz32(rest&-rest));rest&=~H;
   const chosen=P.filter(L=>L.every(x=>H&(1<<x))),mixed=P.some(L=>L.some(x=>H&(1<<x))&&!L.every(x=>H&(1<<x)));
   if(mixed||chosen.length!==k-1)continue;
   const defects=[];
   for(let i=0;i<chosen.length;i++)for(let j=i+1;j<chosen.length;j++)
     for(const a of chosen[i])for(const b of chosen[j])if(A[a]&(1<<b))defects.push([a,b]);
   if(k%2===0){if(!defects.length)return true;continue;}
   let conflict=false;
   for(let i=0;i<defects.length;i++)for(let j=i+1;j<defects.length;j++){
     const U=new Map();let bad=false;
     for(const v of defects[i].concat(defects[j])){
       if(U.has(C[v])&&U.get(C[v])!==v)bad=true;
       U.set(C[v],v);
     }
     if(!bad)conflict=true;
   }
   if(!conflict)return true;
 }
 return false;
}
let state=975318642; function rand(){state^=state<<13;state^=state>>>17;state^=state<<5;return state>>>0;}
let coloredTests=0,avoidingCases=0;
for(const k of [6,7,8,9]){
 const r=rr(k)-1;
 for(let trial=0;trial<1300;trial++){
  const n=r+(trial%3),C=Array.from({length:n},(_,i)=>i<r?i:rand()%r);
  const c0=k-1;
  let m=trial%8;
  const star=Array.from({length:n},()=>1+rand()%(c0-1));
  const A=rowMasks(n,(i,j)=>{
    let a=C[i],b=C[j];if(a>b){[a,b]=[b,a];[i,j]=[j,i];}
    if(m===0)return rand()%3!==0;
    if(a<c0&&b>=c0)return m!==4||rand()%31!==0;
    if(a>=c0)return rand()%2===0;
    if(a===b)return rand()%2===0;
    if(k%2&&[2,3,5,7].includes(m)&&a===0)return b===star[i]&&(rand()%2===0);
    if(k%2&&m===6&&b<3)return (a===0&&b===1)||(a===1&&b===2);
    return m===3&&rand()%50===0;
   });
   if(!diameter2(A))continue;
   const [D1,D2]=literalDistance(A),actual=!rainbow(D1,C,k)&&!rainbow(D2,C,k);
   check(actual===criterion(A,C,k),'critical transversal characterization');
   coloredTests++;avoidingCases+=+actual;
 }
}
let coconn=0,distanceRows=0;
for(let k=6;k<=17;k++)for(let n=rr(k)-1;n<=Math.min(rr(k)+2,24);n++){
 const t=s(k),A=rowMasks(n,(i,j)=>{
   if(i<t&&j<t)return true;
   if(i>=t)return i===t&&j===t+1;
   return j!==(i===0?t:t+1);
 });
 const full=(1<<n)-1;check(component(A,0)===full&&component(complement(A),0)===full,'coconnected');
 const C=Array.from({length:n},(_,i)=>i<t+2?Math.min(i,t):Math.min(i-1,rr(k)-3));
 check(new Set(C).size===rr(k)-2,'palette count');
 const [D1,D2]=literalDistance(A);
 // For larger k a literal breadth check suffices: after removing the unique red
 // same-colour edge, remaining red is split, and blue X are leaves at tied colours.
 check(D1.every((m,i)=>i<t|| (m&~((1<<t)-1))===(i===t?1<<(t+1):i===t+1?1<<t:0)),'red decomposition');
 check(D2.slice(0,t).every(m=>m===1<<t||m===1<<(t+1)),'blue degree');
 if(k<=10)check(!rainbow(D1,C,k)&&!rainbow(D2,C,k),'explicit coconnected witness');
 coconn++;distanceRows+=n;
}
function stir(n,k){const v=Array(k+1).fill(0);v[0]=1;for(let i=1;i<=n;i++){for(let j=Math.min(i,k);j>=1;j--)v[j]=j*v[j]+v[j-1];v[0]=0;}return v[k];}
function pop(b){let r=0;for(;b;b&=b-1)r++;return r;}
function countPartitions(G,k){
 const n=G.length,B=complement(G),full=(1<<n)-1;let C=full,ct=0;
 while(C){
   const H=component(B,31-Math.clz32(C&-C));C&=~H;
   const A=G.map((m,i)=>m&H);let L=H,p=0;
   while(L){L&=~component(A,31-Math.clz32(L&-L));p++;}
   ct+=stir(p,k-1)*stir(n-pop(H),s(k));
 }
 return ct;
}
let countCases=0,positiveCountCases=0;
for(let n=7;n<=9;n++){
 const k=6,r=rr(k)-1;
 const P=[...partitions(n)].filter(([,n])=>n===r);
 for(let f=0;f<80;f++){
   const G=rowMasks(n,(i,j)=>f<12?split(2+f%3,n-2-f%3)(i,j):i>=n-2||j>=n-2?true:rand()%4===0);
   if(!diameter2(G))continue;
   const [D1,D2]=literalDistance(G);
   let ct=0;
   for(const [C] of P)if(!rainbow(D1,C,k)&&!rainbow(D2,C,k))ct++;
   check(ct===countPartitions(G,k),'exact unlabeled extreme count');
   countCases++;positiveCountCases+=+(ct>0);
 }
}
console.log(JSON.stringify({countCases,positiveCountCases,splitColorings,splitInstances,universalBounds,minimalTotal,minimalSuccess,coloredTests,avoidingCases,coconn,distanceRows}));

if(typeof process!=='undefined'&&process.argv.includes('--exhaustive')){

for(const k of [6,7]){
 let n=rr(k)-2,p=n*(n-1)/2,full=(1<<n)-1,C=Array.from({length:n},(_,i)=>i),both=0,hits=0,w=null;
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let A=Array(n).fill(0),last=0;
 for(let b=0;b<1<<p;b++){
  const g=b^(b>>1);
  if(b){const [i,j]=E[31-Math.clz32(g^last)];A[i]^=1<<j;A[j]^=1<<i;}
  last=g;if(!diameter2(A))continue;
  const B=complement(A);if(component(B,0)!==full)continue;both++;
  if(!rainbow(A,C,k)&&!rainbow(B,C,k)){hits++;w??={g,A:[...A]};}
 }
 console.log(JSON.stringify({k,n,both,hits,w}));
}

function hamilton(A){
 const n=A.length,full=(1<<n)-1,D=new Uint16Array(1<<n);
 for(let i=0;i<n;i++)D[1<<i]=1<<i;
 for(let S=1;S<=full;S++)for(let v=D[S];v;v&=v-1){const bit=v&-v,x=31-Math.clz32(bit);for(let z=A[x]&~S;z;z&=z-1){const j=z&-z;D[S|j]|=j;}}
 return D[full]!==0;
}
for(const k of [6,7]){
 let n=rr(k)-2,p=n*(n-1)/2,full=(1<<n)-1,C=Array.from({length:n},(_,i)=>i),both=0,hits=0,w=null;
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let A=Array(n).fill(0),last=0;
 for(let b=0;b<1<<p;b++){
  const g=b^(b>>1);
  if(b){const [i,j]=E[31-Math.clz32(g^last)];A[i]^=1<<j;A[j]^=1<<i;}
  last=g;if(!diameter2(A))continue;
  const B=complement(A);if(component(B,0)!==full)continue;both++;
  if(!hamilton(A)&&!hamilton(B)){hits++;w??={g,A:[...A]};}
 }
 console.log(JSON.stringify({k,n,both,hits,w}));
}
}
