"use strict";
const text=console.log;
const result=(()=>{
let C=[[1n,0n,0n],[-1n,0n,0n],[0n,0n,1n],[0n,0n,-1n],[0n,1n,0n],[0n,-1n,0n]],U=[[0n,1n,2n],[0n,1n,-2n],[1n,2n,0n],[1n,-2n,0n],[2n,0n,1n],[-2n,0n,1n]];
function det(M){M=M.map(a=>a.slice());let n=M.length,sg=1n,p=1n;for(let i=0;i<n-1;i++){let r=i;while(r<n&&M[r][i]===0n)r++;if(r===n)return 0n;if(r!==i){[M[i],M[r]]=[M[r],M[i]];sg=-sg}let a=M[i][i];for(let j=i+1;j<n;j++){for(let t=i+1;t<n;t++){let num=M[j][t]*a-M[j][i]*M[i][t];if(num%p)throw Error("nonintegral");M[j][t]=num/p}M[j][i]=0n}p=a}return sg*M[n-1][n-1]}
function* comb(A,r,start=0,L=[]){if(!r){yield L;return}for(let j=start;j<=A.length-r;j++)yield* comb(A,r-1,j+1,L.concat(A[j]))}
function run(d,small){let m=d-3,h=Math.floor(m/2),L=10000000n,Q=100000000000000000000n,P=[],groups=[];for(let i=0;i<6;i++){let b=C[i].map((x,j)=>x-L*U[i][j]),a=C[i].map((x,j)=>x+L*U[i][j]),W=[];for(let j=0;j<h;j++){let u=Array(m).fill(0n);u[j]=1n;u[h+j]=BigInt(i+1);W.push(u)}if(m%2&&(!small||i!==0)){let u=Array(m).fill(0n);u[m-1]=1n;W.push(u)}let start=P.length;P.push(b.concat(Array(m).fill(0n)));let z=Array(m).fill(0n);for(let u of W)for(let j=0;j<m;j++)z[j]-=u[j];for(let u of [z,...W])P.push(a.concat(u));groups.push(Array.from({length:P.length-start},(_,j)=>start+j))}
P=P.map((x,i)=>x.map((v,j)=>Q*v+BigInt(i+1)**BigInt(j+1)));let ids=P.map((x,i)=>i),gp=0,badGP=0,G=i=>[1n,...P[i]];for(let A of comb(ids,d+1)){gp++;if(!det(A.map(G)))badGP++}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}let initial=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){let V=cross(U[i],U[j]),dot=x=>V.reduce((a,b,l)=>a+b*x[l],0n),a=groups[i].map(j=>dot(P[j])),b=groups[j].map(j=>dot(P[j]));if(a.every(x=>b.every(y=>x<y))||b.every(y=>a.every(x=>y<x)))initial++}
let moves=0,blocked=0,checks=0,wrong=[];for(let i=0;i<6;i++)for(let p of groups[i])for(let j=0;j<6;j++)if(i!==j){moves++;let A=groups[j].concat(p),hit=false;for(let l=0;l<6&&!hit;l++)if(l!==i&&l!==j){let B=groups[l];for(let T of comb(A.concat(B),d+2)){checks++;let c=T.map((v,t)=>det(T.filter((_,j)=>j!==t).map(G))*(t%2?-1n:1n));if(c.some(x=>x===0n))continue;let sgn=c[0]>0n?1n:-1n;if(T.every((v,t)=>(A.includes(v)?1n:-1n)*sgn*c[t]>0n)){hit=true;break}}}if(hit)blocked++;else wrong.push([i,p,j]);}
return {d,small,n:P.length,gp,badGP,initial,moves,blocked,checks,wrong,P:P.map(a=>a.map(String)),groups}}
return [run(4,false),run(4,true),run(5,false)]
})();
if(result!==undefined) console.log(JSON.stringify(result,(_,v)=>typeof v==="bigint"?String(v):v));
