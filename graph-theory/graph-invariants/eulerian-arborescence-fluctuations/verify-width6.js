"use strict";
const pairs=[];for(let i=1;i<6;i++)for(let j=i+1;j<6;j++)pairs.push([i,j]);
const X=pairs.map(([i,j])=>Array.from({length:6},(_,k)=>k===0||k===i||k===j?1:-1));
function det(a){let n=a.length;let M=a.map(r=>r.map(BigInt)),d=1n,s=1n;for(let k=0;k<n-1;k++){let t=k;while(t<n&&!M[t][k])t++;if(t===n)return 0n;if(t!==k){[M[t],M[k]]=[M[k],M[t]];s=-s;}let p=M[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)M[i][j]=(M[i][j]*p-M[i][k]*M[k][j])/d;d=p;for(let i=k+1;i<n;i++)M[i][k]=0n;}return s*M[n-1][n-1];}
function pdet(h){const n=h.reduce((x,y)=>x+y,0);return det(Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>(i===j?6*n:0)+h.reduce((z,k,e)=>z+k*X[e][i]*X[e][j],0))));}
function feasible(h){const p=[0,0,0,0,0,0];for(let e=0;e<10;e++)if(h[e]%2){p[pairs[e][0]]^=1;p[pairs[e][1]]^=1;}return !p.some(Boolean);}
function solve(h){let odd=h.map((x,i)=>x%2?i:-1).filter(i=>i>=0);for(let mask=0;mask<2**odd.length;mask++){const t=Array(10).fill(0);for(let i=0;i<odd.length;i++)t[odd[i]]=((mask>>i)&1)?1:-1;let z=Array.from({length:6},(_,j)=>t.reduce((s,a,i)=>s+a*X[i][j],0));if(z.every(x=>x===0))return t;}return null;}
function best(n){let q=Math.floor(n/10),r=n%10,h=Array(10).fill(q),C4=[0,1,5,7];if(r===2)h[0]+=2;if(r===4)for(let e of C4)h[e]++;if(r===6)for(let e=0;e<10;e++)if(!C4.includes(e))h[e]++;if(r===8){h.fill(q+1);for(let e of C4)h[e]--;h[0]+=2;}return h;}
function direct(h,t){let rows=[];for(let i=0;i<10;i++){for(let s of [1,-1])for(let j=0;j<(h[i]+s*t[i])/2;j++)rows.push(X[i].map(x=>s*x));}const n=rows.length;
 let col=Array.from({length:6},(_,j)=>rows.reduce((s,r)=>s+r[j],0));if(col.some(Boolean))throw Error("not balanced");
 let L=Array.from({length:n+5},()=>Array(n+5).fill(0)); // delete left root 0, left 1..n−1 and right j
 for(let i=1;i<n;i++){L[i-1][i-1]=3;for(let j=0;j<6;j++)if(rows[i][j]===1)L[i-1][n-1+j]=-1;}
 for(let j=0;j<6;j++){L[n-1+j][n-1+j]=n/2;for(let i=1;i<n;i++)if(rows[i][j]===-1)L[n-1+j][i-1]=-1;}
 let arb=det(L);let normDen=3n**BigInt(n-1)*BigInt(n/2)**5n;let denom=2n*BigInt(6*n)**6n;
 if(arb*denom!==pdet(h)*normDen)throw Error("matrix tree identity");
}
let raw=0,valid=0,small=[],parity=0,parityOK=0,construction=0,directCases=0;
for(let mask=0;mask<1024;mask++){
 let h=Array.from({length:10},(_,e)=>(mask>>e)&1);if(h.reduce((a,b)=>a+b,0)%2)continue;
 parity++;if(feasible(h)!==!!solve(h))throw Error("parity equivalence");if(feasible(h))parityOK++;
}
for(let n=2;n<=12;n+=2){
 let h=Array(10).fill(0),max=0n,minS=Infinity,atMax=0,validHere=0;
 function rec(i,z){
 if(i===9){h[i]=z;raw++;if(!feasible(h))return;valid++;validHere++;let S=h.reduce((s,v)=>s+v*v,0);if(S<minS)minS=S;
 let D=pdet(h);if(D>max){max=D;atMax=1;}else if(D===max)atMax++;return;}
 for(let k=0;k<=z;k++){h[i]=k;rec(i+1,z-k);}}
 rec(0,n);
 let target=best(n);if(!feasible(target)||pdet(target)!==max)throw Error("wrong optimum at "+n);
 small.push({n,validHere,minSquared:minS,max:String(max),atMax});
}
for(let n=2;n<=200;n+=2){let h=best(n),t=solve(h);
 if(!t||!feasible(h))throw Error("construction failure");construction++;
 // Direct reduced Laplacian as different determinant; test all small and a few larger.
 if(n<=30||n===40||n===60){direct(h,t);directCases++;}
}
console.log(JSON.stringify({raw,valid,small,parity,parityOK,construction,directCases}));
