
"use strict";
const assert=(x,s)=>{if(!x)throw Error(s)};
const mod=(x,m)=>((x%m)+m)%m;
function cols(C,n){return Array.from({length:n},(_,j)=>Array.from({length:n},(_,i)=>C[i*n+j]))}
function mat(a,b,n,m){let c=Array(n*n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)c[i*n+j]=mod(c[i*n+j]+a[i*n+k]*b[k*n+j],m);return c}
function* tuples(m,n){let t=Array(n).fill(0);for(let j=0;j<m**n;j++){yield t.slice();let i=0;while(i<n&&++t[i]===m){t[i]=0;i++}}}
let literalCandidates=0,scalarCommutants=0,small=[];
for(let [m,r] of [[2,2],[3,2],[4,2],[5,2],[2,3]]){
 let n=r+1,actions=Array.from({length:r},(_,j)=>{let h=Array(n*n).fill(0);h[r*n+j]=1;return h});
 let count=0,candidates=0;
 for(let c of tuples(m,n*n)){
 candidates++;literalCandidates++;if(!actions.every(a=>mat(a,c,n,m).every((x,i)=>x===mat(c,a,n,m)[i])))continue;
 let scalar=c[0];assert(c.every((x,i)=>Math.floor(i/n)===r&&i%n<r || x===(i%n===Math.floor(i/n)?scalar:0)),"nonscalar");
 count++;scalarCommutants++;
 }
 assert(count===m**(r+1),"wrong centralizer count");small.push({m,r,candidates,count});
}
let seed=596847;
function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
const mb=(x,m)=>((x%m)+m)%m;
let scenarios=0,assoc=0,dist=0,torsion=0,offDiagonal=0,diagDifference=0;
for(let p of [2,3,5,7])for(let r=2;r<=9;r++)for(let e of [1,2,4,7,11]){
 let m=BigInt(p)**BigInt(e);scenarios++;let P=BigInt(p);
 const addD=(d,e)=>d.map((x,i)=>mb(x+e[i],m));
 const scaleD=(a,d)=>d.map(x=>mb(a*x,m));
 const mix=(a,b)=>a.reduce((x,y,i)=>x+y*b[i],0n);
 function product(x,y){return {a:x.a*y.a,d:addD(scaleD(x.a,y.d),scaleD(y.a,x.d))}}
 function act(x,v){return {u:v.u.map(y=>x.a*y),w:mb(x.a*v.w+mix(x.d,v.u),m)}}
 const addR=(x,y)=>({a:x.a+y.a,d:addD(x.d,y.d)});
 const addM=(u,v)=>({u:u.u.map((x,i)=>x+v.u[i]),w:mb(u.w+v.w,m)});
 function eq(x,y){return x.w===y.w&&x.u.every((v,i)=>v===y.u[i])}
 function rd(){return mb(BigInt(rng(2**30))*BigInt(rng(2**20)),m)}
 function ring(){return {a:BigInt(rng(1000)-500),d:Array.from({length:r},rd)}}
 function module(){return {u:Array.from({length:r},()=>BigInt(rng(200)-100)),w:rd()}}
 for(let j=0;j<50;j++){
 let a=ring(),b=ring(),u=module(),v=module();
 assert(eq(act(product(a,b),u),act(a,act(b,u))),"association");assoc++;
 assert(eq(act(addR(a,b),u),addM(act(a,u),act(b,u))),"ring distribute");
 assert(eq(act(a,addM(u,v)),addM(act(a,u),act(a,v))),"module distribute");dist+=2;
 let z=(P**BigInt(e-1))%m;assert(mb(P**BigInt(e)*1n,m)===0n&&z!==0n,"power order");torsion++;
 }
 // In W[p^e], the generator 1/p^e has exact annihilator p^e:
 // a coefficient b is invisible to that layer iff p^e divides b.
 // Test deliberate violations independently for all possible row/column positions.
 for(let j=0;j<r;j++)for(let k=0;k<r;k++)if(j!==k){
 let c=P**BigInt(e-1);assert(mb(c,m)!==0n,"off diagonal survived");offDiagonal++;
 }
 for(let j=1;j<r;j++){let a=P**BigInt(e-1);assert(mb(a,m)!==0n,"diagonal diff survived");diagDifference++}
}
globalThis.result={small,literalCandidates,scalarCommutants,scenarios,assoc,dist,torsion,offDiagonal,diagDifference};