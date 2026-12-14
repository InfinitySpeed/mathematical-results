function go(k,start,period,delta){
const q=k+1,N=q**3,S=Array.from({length:N},(_,i)=>[i%q,Math.floor(i/q)%q,Math.floor(i/q**2)]),W=S.map(v=>v.reduce((a,b)=>a+b)), INF=1000000;
const A=S.map(u=>Uint16Array.from(S,v=>Math.max(0,k-u[0]-v[0]-v[1])+q*Math.max(0,k-u[1]-v[0]-v[1]-v[2])+q*q*Math.max(0,k-u[2]-v[1]-v[2])));
let dp=new Int32Array(N*N).fill(INF);for(let i=0;i<N;i++)dp[i]=W[i];
let bp=new Int32Array(N*N).fill(INF);for(let j=0;j<N;j++)bp[j*N+A[0][j]]=W[j];
let old,bo,vals=[],frozen;
for(let n=1;n<=start+period;n++){
let val=INF, bval=INF;
for(let i=0;i<N;i++){bval=Math.min(bval,bp[N*i]);for(let j=0;j<N;j++)if(A[i][j]===0)val=Math.min(val,dp[i*N+j]);}
if(bval!==val)throw Error('kernels disagree '+k+' '+n);
vals.push(val);
if(n===start){old=dp;bo=bp;}
if(n===start+period){
const eq=(a,b)=>a.every((x,i)=>x===INF?b[i]===INF:x===b[i]+delta);
if(!eq(dp,old)||!eq(bp,bo))throw Error('period fails '+k);
return {k,start,period,delta,states:N*N,reachable:dp.filter(x=>x<INF).length,needReachable:bp.filter(x=>x<INF).length,comparedWidths:n,vals};
}
let nx=new Int32Array(N*N).fill(INF), nb=new Int32Array(N*N).fill(INF);
for(let j=0;j<N;j++){
 let M=new Int32Array(N).fill(INF);
 for(let i=0;i<N;i++){const c=dp[i*N+j];if(c===INF)continue;const ix=A[i][j];if(c<M[ix])M[ix]=c;}
 for(let i=0;i<N;i++){let c=M[i];if(c===INF)continue;for(let step of [1,q,q*q])if(Math.floor(i/step)%q<k&&c<M[i+step])M[i+step]=c;}
 for(let t=0;t<N;t++)if(M[t]<INF)nx[j*N+t]=M[t]+W[t];
}
for(let j=0;j<N;j++){
  const R=bp.slice(j*N,(j+1)*N);
  // Distinct recurrence: accumulate reachable old prefixes at componentwise smaller requirements.
  for(let d=0,stride=1;d<3;d++,stride*=q)
     for(let i=0;i<N;i++)if(S[i][d]>0&&R[i-stride]<R[i])R[i]=R[i-stride];
  for(let i=0;i<N;i++){
     if(R[i]===INF)continue;
     // Pure local feasibility of the new column yields its new, exact residual.
     const [x,y,z]=S[i], prior=S[j];
     const r0=Math.max(0,k-x-y-prior[0]),r1=Math.max(0,k-x-y-z-prior[1]),r2=Math.max(0,k-y-z-prior[2]);
     const idx=N*i+r0+q*r1+q*q*r2,cost=R[i]+W[i];
     if(cost<nb[idx])nb[idx]=cost;
  }
}
dp=nx;bp=nb;
}
}
const specs=[[1,7,4,3],[2,15,4,6],[3,19,5,11],[4,18,9,26],[5,28,15,54],[6,35,6,26],[7,36,3,15],[8,33,12,69],[9,39,9,58]];
for(const spec of specs){const r=go(...spec);if(typeof text==='function')text(r);else console.log(JSON.stringify(r));}

// Independent exact controls for the closed-cylinder construction.
for(let height=1;height<=100;height++){
 const a=[0n,0n],b=[0n,1n];
 for(let i=1;i<=height;i++){a.push(1n-3n*a[i]-a[i-1]);b.push(-3n*b[i]-b[i-1]);}
 let den=b[height+1], num=-a[height+1];if(den<0n){den=-den;num=-num;}
 const y=a.map((v,i)=>v*den+b[i]*num);
 if(den<=0n||y[0]!==0n||y[height+1]!==0n)throw Error('boundary');
 for(let i=1;i<=height;i++){
  if(9n*y[i]<den||3n*y[i]>den||y[i-1]+3n*y[i]+y[i+1]!==den)
   throw Error('row-profile check '+height+' '+i);
 }
}
for(let n=3;n<=8;n++){
 let count=0,x=Array(n).fill(0);
 function visit(i){
  if(i===n){
    const labels=x.map(z=>[2+z,1,2-z]);
    for(let c=0;c<n;c++)for(let r=0;r<3;r++){
      const v=labels[c][r]+labels[(c+n-1)%n][r]+labels[(c+1)%n][r]+(labels[c][r-1]??0)+(labels[c][r+1]??0);
      if(v!==7)return;
    }
    count++;return;
  }
  for(let z=-2;z<=2;z++){x[i]=z;visit(i+1);}
 }
 visit(0);
 if(count!==(n%3===0?19:1))throw Error('equality count');
}
const log=x=>typeof text==='function'?text(x):console.log(JSON.stringify(x));
log({exactRationalHeights:100,checkedCylinderCircumferences:6,antisymmetricSequences:488250});
