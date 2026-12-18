function binom(n){
 const a=Array.from({length:n+1},(_,j)=>Array(j+1).fill(1n));for(let i=2;i<=n;i++)for(let j=1;j<i;j++)a[i][j]=a[i-1][j-1]+a[i-1][j];return a;
}
function occupancy(R){
 const B=binom(R),C=[new Map([["0,0",1n]])];
 for(let r=1;r<=R;r++){
 const M=new Map;for(let d=1;d<=r;d++)for(const [e,v] of C[r-d]){const [k,t]=e.split(",").map(Number),z=[k+1,t+d*(d-1)/2].join(",");M.set(z,(M.get(z)||0n)+B[r-1][d-1]*v);}
 C.push(M);
 }return C.map(a=>[...a].map(([k,z])=>[...k.split(",").map(Number),z]));
}
function literal(r){
 const F=[1n];for(let i=1;i<=r;i++)F.push(F.at(-1)*BigInt(i));const A=new Map;
 function p(n,m,S){if(n===0){const k=S.length,t=S.reduce((z,x)=>z+x*(x-1)/2,0),B=S.reduce((z,x)=>z*F[x],1n),C=[...new Set(S)].reduce((z,x)=>z*F[S.filter(y=>y===x).length],1n),q=[k,t].join(',');A.set(q,(A.get(q)||0n)+F[r]/(B*C));return;}for(let j=Math.min(n,m);j>0;j--)p(n-j,j,S.concat(j));}
 p(r,r,[]);return A;
}
function poly(r,s,T){
 const D=Array(r*(r-1)/2).fill(0n),F=[1n];for(let k=0;k<r;k++)F.push(F.at(-1)*BigInt(s-k));
 for(const [k,M,z] of T)if(M)D[M-1]+=F[k]*z;
 return D;
}
function signs(a){let last=0,c=0;for(const x of a)if(x){let f=x>0n?1:-1;if(last&&f!==last)c++;last=f;}return c;}
function transform(A,B){const d=A.length-1,R=A.map(()=>0n);for(let i=0;i<=d;i++)if(A[i])for(let j=i;j<=d;j++)R[j]+=A[i]*B[d-i][j-i];return R;}
function exact(R){
 const C=occupancy(R),L=binom(R*(R-1)/2),res=[];
 const grid=1n<<40n;
 function sign(a,num,den){let A=a.at(-1),t=den;for(let j=a.length-2;j>=0;j--){A=A*num+a[j]*t;t*=den;}return A>0n?1:A<0n?-1:0;}
 for(let r=3;r<=R;r++){
 const W=literal(r);if(C[r].some(([k,t,z])=>W.get([k,t].join(','))!==z)||W.size!==C[r].length)throw Error('census');
 const b=Math.ceil((r-2)*(3*r+1)/6),out={r,b,crossings:0,ordered:0,rawSimple:0,rootSimple:0,failed:[],roots:[]};
 let prev=0n,okay=true, polyPrev=poly(r,r-1,C[r]);
 for(let s=r;s<=b;s++){
 const Q=poly(r,s,C[r]), x=BigInt(s-1)**BigInt(r),y=BigInt(s)**BigInt(r),A=Q.map((q,i)=>q*x-polyPrev[i]*y);polyPrev=Q;
 if(A[0]<=0n||A.reduce((a,b)=>a+b,0n)>=0n)throw Error('endpoint');
 const sc=signs(A),tc=sc===1?1:signs(transform(A,L));
 out.rawSimple+=sc===1;out.rootSimple+=tc===1;
 if(tc!==1){out.failed.push([s,sc,tc]);okay=false;continue;}
 out.crossings++;let l=0n,h=grid;
 while(h-l>1n){const m=(l+h)>>1n,z=sign(A,m,grid);if(z>0)l=m;else h=m;}
 if(!sign(A,h,grid)){if(h===grid)throw Error('endpoint');h++;}
 if(h<prev||prev===0n)out.ordered++;else okay=false;
 prev=l;
 out.roots.push([s,l.toString(),h.toString()]);
 }
 res.push({...out,okay});}
 return res;
}
const results=exact(24);
if(results.some(x=>!x.okay)||results.filter(x=>x.r>=5).reduce((n,x)=>n+x.crossings,0)!==1923)throw Error("missing transitions");
console.log(JSON.stringify(results));
