
function verifyLayer(side,L){
 const n=side,previous=new Uint16Array(n*n);previous.fill(n+1);
 let h=0,count=0;
 for(const s of L){if(s>=n||n%s)throw Error("bad side");
  const now=new Uint16Array(n*n);
  for(let x=0;x<n;x+=s)for(let z=0;z<n;z+=s){count++;for(let i=x;i<x+s;i++)for(let j=z;j<z+s;j++){
   const k=i*n+j;if(now[k]||previous[k]<=s)throw Error("overlap or inadmissible support");
   now[k]=s;
  }}
  if(now.some(x=>!x))throw Error("hole");previous.set(now);h+=s;
 }
 if(h!==n)throw Error("wrong height");
 return count;
}
function gcd(a,b){return b?gcd(b,a%b):a;}
function independentSlabs(N){
 let count=0,near=[];
 for(let d=1;d<=N;d++){
  const sums=new Uint8Array(N+1),width=new Uint8Array(N+1);sums[0]=width[0]=1;
  let candidates=[];
  for(let x=1;x<=d&&x<N;x++)if(d%x===0){
   if(sums[N-x])candidates.push(x);
   for(let z=N;z>=x;z--)sums[z]|=sums[z-x];
  }
  if(candidates.length)near.push([d,candidates.length,candidates.reduce(gcd)]);
  for(let x of candidates)for(let z=x;z<=N;z++)width[z]|=width[z-x];
  if(width[N])count++;
 }
 return {count,candidateDepths:near.length,largestList:Math.max(...near.map(x=>x[1])),gcdMin:Math.min(...near.map(x=>x[2]))};
}
function divisors(n){const d=[];for(let i=1;i*i<=n;i++)if(n%i===0){d.push(i);if(i*i<n)d.push(n/i);}return d.sort((a,b)=>a-b);}
function bitSlabs(n){
 let count=0,candidateDepths=0,largestList=0,gcdMin=n;
 for(let d=1;d<=n;d++){
  let bits=1n,B=[];
  for(const s of divisors(d).filter(s=>s<n)){if(((bits>>BigInt(n-s))&1n)!==0n)B.push(s);bits|=bits<<BigInt(s);}
  if(!B.length)continue;
  candidateDepths++;largestList=Math.max(largestList,B.length);gcdMin=Math.min(gcdMin,B.reduce(gcd));
  let dp=new Uint8Array(n+1);dp[0]=1;
  for(let w=1;w<=n;w++)for(const b of B)if(b<=w&&dp[w-b]){dp[w]=1;break;}
  if(dp[n])count++;
 }
 return {count,candidateDepths,largestList,gcdMin};
}
function oddDivisorCertificate(){
 let tight=null,nTest=0;
 for(let n=1;n<945;n+=2){let sum=0;for(let d=1;d<n;d++)if(n%d===0)sum+=d;
  if(sum>=n)throw Error("unexpected odd abundant");
  if(!tight||sum*tight[0]>n*tight[1])tight=[n,sum];nTest++;
 }
 return {tight,nTest};
}
function columns(n){
 let allowed=[];
 for(let s=1;s<n;s++){let bits=1n;for(const d of divisors(s))if(d<s)bits|=bits<<BigInt(d);if((bits>>BigInt(n-s))&1n)allowed.push(s);}
 const reach=[1];for(let w=1;w<=n;w++)reach[w]=+allowed.some(s=>s<=w&&reach[w-s]);
 return {allowed:allowed.length,min:allowed[0],pairs:allowed.filter(s=>allowed.includes(n-s)).length,
  tripleSet:allowed.filter(s=>s<=n-2*allowed[0]),reachesN:!!reach[n]};
}
function verifyArithmetic(){
 const sizes=[315,189,135,105,63,45,35,27,15,9,7],cubes=verifyLayer(945,sizes),slabs=independentSlabs(2003),alt=bitSlabs(2003);
 if(cubes!==36003||JSON.stringify(slabs)!==JSON.stringify(alt)||slabs.count)throw Error("arithmetic assertion");
 const col=columns(2003);if(col.reachesN||slabs.gcdMin!==28)throw Error('bad structural controls');
 return {sizes,cubes,slabs,columns:col,oddDivisors:oddDivisorCertificate()};
}

module.exports={verifyArithmetic};
