const assert=(x,m)=>{if(!x)throw Error(m)};
function proj(n,q){const A=[];for(let i=1;i<q**n;i++){let x=i,a=Array(n);for(let j=n-1;j>=0;j--){a[j]=x%q;x=Math.floor(x/q);}if(a.find(z=>z)>0&&a.find(z=>z)===1)A.push(a)}return A;}
const dot=(x,y,q)=>x.reduce((s,z,i)=>s+z*y[i],0)%q;
function ord(q,r2){
const P=proj(3,q),v=[];for(let k=1;k<=(r2?2:1);k++)for(let a of P.keys())for(let b of P.keys())v.push([k,a,b]);
const A=v.map(([r,a,b],i)=>Uint8Array.from(v,([s,c,d],j)=>+(i!==j&&(r===s?(r===1&&(!dot(P[a],P[d],q)||!dot(P[c],P[b],q))):(a===d||c===b)))));
let b=0,t=0;
function f(S,n){t++;assert(t<5e6,'limit');if(n>b)b=n;const Q=[],B=[];for(let i=1;S.length;i++){const C=[],D=[];for(let v of S)if(C.every(w=>!A[v][w])){C.push(v);Q.push(v);B.push(i)}else D.push(v);S=D;}for(let i=Q.length-1;i>=0;i--){if(n+B[i]<=b)break;f(Q.slice(0,i).filter(w=>A[Q[i]][w]),n+1)}}
f([...v.keys()],0);assert(b===2*q+4,'size');return [q,r2,b,t];}
function center(n,q,incident){const P=proj(n,q),p=P[0],H=P.find(h=>(dot(p,h,q)===0)===incident),a=(q**(n-1)-1)/(q-1);
const L=P.filter(h=>!dot(p,h,q)).map(h=>[p,h]);L.push([p,P.find(h=>dot(p,h,q))]);if(incident){for(let x of P)if(x!==p&&!dot(x,H,q))L.push([x,H]);L.push([P.find(x=>dot(x,H,q)),H]);}
assert(L.length===(incident?2*a+1:a+1),'length');let c=0;
for(let i=0;i<L.length;i++)for(let j=0;j<i;j++){assert(!dot(L[i][0],L[j][1],q)||!dot(L[j][0],L[i][1],q),'pair');c++}return [n,q,incident,L.length,c]}
function independentMatrices(){
  const P=proj(3,2),A=[];
  const apply=(m,x)=>m.map(y=>dot(y,x,2));
  for(let i=0;i<512;i++){const m=Array.from({length:3},(_,j)=>Array.from({length:3},(_,k)=>i>>(3*j+k)&1)), U=[...new Set(P.map(x=>apply(m,x).join('')))].filter(x=>x!=='000'),W=P.filter(x=>apply(m,x).every(z=>z===0)).map(x=>x.join(''));
    if(U.length===1||U.length===3)A.push({m,U,W,r:U.length===1?1:2});}
  let pairs=0;for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){
    const x=A[i],y=A[j],meet=x.U.every(z=>y.W.includes(z))||y.U.every(z=>x.W.includes(z));
    const lit=P.every(v=>apply(x.m,apply(y.m,v)).every(z=>z===0))||P.every(v=>apply(y.m,apply(x.m,v)).every(z=>z===0));
    assert(meet===lit,'literal product');pairs++;}
  return [A.length,pairs,new Set(A.map(({U,W})=>U.slice().sort().join('|')+'/'+W.slice().sort().join('|'))).size];
}
const exact=[];for(let q of [2,3])for(let x of [false,true])exact.push(ord(q,x));
const witnesses=[];for(let n=3;n<=6;n++)for(let q of [2,3,5,7])if(q**n<5000)for(let x of [false,true])witnesses.push(center(n,q,x));
console.log(JSON.stringify({exact,witnesses,matrices:independentMatrices()}));
function square(q){
 const P=proj(4,q),L=P.filter(x=>x[2]===0&&x[3]===0),B=P.filter(x=>x[0]===0&&x[1]===0),p=L[0],H=B[0];
 const V=[];
 for(let x of L)for(let y of B)V.push([[x],P.filter(z=>!dot(z,y,q))]);
 for(let y of P.filter(y=>!B.includes(y)&&!dot(p,y,q)))V.push([[p],P.filter(z=>!dot(z,y,q))]);
 V.push([[p],P.filter(z=>!dot(z,P.find(y=>dot(p,y,q)),q))]);
 for(let x of P.filter(x=>!L.includes(x)&&!dot(x,H,q)))V.push([[x],P.filter(z=>!dot(z,H,q))]);
 V.push([[P.find(x=>dot(x,H,q))],P.filter(z=>!dot(z,H,q))]);
 const U=L, D=P.filter(z=>z[1]===0&&z[2]===0), E=P.filter(z=>z[0]===0&&z[1]===0);
 // Choose another 2-space through p and another 2-space in H by enumerating the line spans.
 function line(x,y){const S=[];for(let a=0;a<q;a++)for(let b=0;b<q;b++){let z=x.map((v,j)=>(a*v+b*y[j])%q);if(z.find(v=>v)===1)S.push(P.find(v=>v.every((w,j)=>w===z[j])))}return S;}
 const T1=line(p,P.find(x=>!U.includes(x))),T2=line(U.find(x=>x!==p),P.find(x=>!U.includes(x)&&!dot(x,H,q)));
 V.push([U,U],[U,T1],[T2,U]);
 const n=3*q*q+2*q+6;assert(V.length===n,'n4 witness size '+V.length);
 for(let i=0;i<n;i++)for(let j=0;j<i;j++)assert(V[i][0].every(x=>V[j][1].includes(x))||V[j][0].every(x=>V[i][1].includes(x)),'n4 pair');
 return [q,n,n*(n-1)/2];
}
console.log(JSON.stringify({square:[2,3,5,7].map(square)}));
