"use strict";
const run=()=>{
const mod=(x,n)=>(x%n+n)%n;
const mul=([a,b,e],[c,d,f],m,l)=>[mod(a+(e?-c:c),m),mod(b+(e?-d:d),l),e^f];
function check(A,m,l,strong=true){let z=[0,0,0],seen=new Set(strong?[z.join()]:[]);for(const x of A){z=mul(z,x,m,l);const k=z.join();if(seen.has(k))return false;seen.add(k);}return true;}
function unwrap(A,m,k){return A.slice(k).concat(A.slice(0,k).map(x=>x+m));}
function span(A){let z=0;for(let j=1;j<A.length;j+=2)z+=A[j-1]-A[j];return z;}
let pure=0,mix=0,quot=0,lex=0,eligible=0, cuts=0,worst=0;let examples=null;
for(let m=2;m<=12;m++){const N=1<<m;
for(let s=1;s<N;s++){const A=Array.from({length:m},(_,i)=>i).filter(i=>s>>i&1);
 const C=A.map((_,k)=>unwrap(A,m,k).reverse());const S=C.map(span);cuts+=S.length;
 const z=A.length; if(z>=2&&S.reduce((a,b)=>a+b,0)!==Math.floor(z/2)*m)throw Error('average');
 const best=Math.min(...S),Q=C[S.indexOf(best)].map(x=>[mod(x,m),0,1]);if(!check(Q,m,1)||best>Math.floor(m/2))throw Error('pure');pure++;
 if(m<=9)for(let j=0;j<1<<(m-1);j++){const B=Array.from({length:m-1},(_,i)=>i+1).filter((_,i)=>j>>i&1),W=B.reduce((a,b)=>a+b,0);if(W+best>=m)continue;const R=B.map(x=>[x,0,0]).concat(Q);if(!check(R,m,1))throw Error('mixed');mix++;}
}}
let seed=5563109;const R=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n;
for(let j=0;j<28000;j++){const m=2+(j%31),l=2+(Math.floor(j/31)%37),q=1+(j%(m-1));
 let S=[];for(let b=0;b<q;b++)S.push([b,R(l),1]);let B=[],s=0;for(let h=1;h<Math.min(l,10);h++)if(R(3)===0&&s+h<l){s+=h;B.push([0,h,0]);}
 if(!check(B.concat(S),m,l))throw Error('quotient');quot++;
 const buckets=Array.from({length:m},(_,i)=>[i,[...Array(l).keys()].filter(()=>R(7)<2)]);
 const F=buckets.filter(([,a])=>a.length);
 if(!F.length)continue; lex++;
 const arc=F.map(([a,arr])=>[a,arr.map((_,k)=>unwrap(arr,l,k)).reduce((x,y)=>x[x.length-1]-x[0]<=y[y.length-1]-y[0]?x:y)]);
 function test(p){let s=0,k=0;for(const [i,a] of arc){s+=a[a.length-1]-a[0];if(s>=l)return false;k+=a.length;if(k%2===p)s=0;}return true;}
 if(test(0)&&test(1)){eligible++;if(!check(arc.flatMap(([a,arr])=>arr.map(b=>[a,mod(b,l),1])),m,l))throw Error("lex");}
}
const eq=[[0,0,1],[1,0,1],[1,2,1],[2,0,1],[2,2,1]];
if(check(eq,3,4,false))throw Error('sharp example lost');
return {pure,mix,quot,lex,eligible,cuts,eq};
};
console.log(JSON.stringify(run()));
