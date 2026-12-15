'use strict';
const check=()=>{

let seed=97513311;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296}
const dy=x=>x>=4&&(x&(x-1))===0;
function adj(n,ed){const a=Array.from({length:n},()=>[]);for(const [x,y] of ed){a[x].push(y);a[y].push(x)}return a}
function paths(A,s,t){const a=[];function go(v,m,d){if(v===t){a.push([m,d]);return}for(const w of A[v])if(!(m>>w&1))go(w,m|1<<w,d+1)}go(s,1<<s,0);return a}
function cyc(A, forbidden=[]){const s=new Set();for(let i=0;i<A.length;i++){function go(v,m,d){for(const w of A[v]){if(w===i&&d>=3&&forbidden.every(f=>(m&f)!==f))s.add(d);if(w>i&&!(m>>w&1))go(w,m|1<<w,d+1)}}go(i,1<<i,1)}return s}
function cap(A,C,p,q,bits){
 const n=A.length, W=Array.from({length:n},(_,i)=>i), out=[];
 for(const [k,[u,v]] of [p,q].entries()){
  if(bits>>k&1){if(A[u].includes(v))return null;}
  else{if(A[u].includes(v)||A[u].some(w=>A[v].includes(w)))return null;W[v]=u;}
 }
 const e=new Set();
 function put(x,y){x=W[x];y=W[y];if(x>y)[x,y]=[y,x];let c=x*n+y;if(x===y||e.has(c))throw Error("non-simple");e.add(c);out.push([x,y])}
 for(let i=0;i<n;i++)for(const j of A[i])if(i<j)put(i,j);
 if(bits&1)put(...p);if(bits&2)put(...q);
 return adj(n,out);
}
let nGraphs=0,caps=0,isolated=0,minDegree=0,mixed=0,examples=0;
function test(A,C,ports){
 const base=cyc(A),deg=A.every((a,i)=>a.length>=(ports.includes(i)?2:3));
 for(let k=1;k<4;k++){
  const p=[ports[0],ports[k]],q=ports.filter(i=>!p.includes(i));
  for(let sw=0;sw<2;sw++){
   const u=sw?q:p,v=sw?p:q,par=(C[u[0]]^C[u[1]]),oth=(C[v[0]]^C[v[1]]);
   const iso=par|(2*(oth^1));
   for(let b=0;b<4;b++){
    const B=cap(A,C,u,v,b);if(!B)continue;caps++;
const W=[u,v].map(([i,j])=>(1<<i)|(1<<j));
const clean=cyc(A,W.filter((f,i)=>!(b>>i&1)));
    const pred=new Set(clean);
    for(const [i,[s,t]] of [u,v].entries()){
     for(const [m,d] of paths(A,s,t))if(((b>>(i^1)&1)||(m&W[i^1])!==W[i^1])&&d+(b>>i&1)>=3)pred.add(d+(b>>i&1));
    }
    const a=paths(A,u[0],v[0]),b1=paths(A,u[1],v[1]),a2=paths(A,u[0],v[1]),b2=paths(A,u[1],v[0]);
    for(const [L,R] of [[a,b1],[a2,b2]])for(const [m,d] of L)for(const [w,e] of R)if(!(m&w))pred.add(d+e+(b&1)+(b>>1));
    const exact=cyc(B);if([...pred].some(i=>!exact.has(i))||[...exact].some(i=>!pred.has(i)))throw Error("spectrum");
    if(b!==iso)continue;isolated++;
    if(par!==oth)mixed++;
    if(deg){minDegree++;if(B.some(a=>a.length&&a.length<3))throw Error("degree");}
    const ex=[...clean].some(dy)||paths(A,...u).some(([m,d])=>((iso&2)||(m&W[1])!==W[1])&&dy(d+par));
    if(ex!==[...exact].some(dy))throw Error("isolation");
   }
  }
 }
 nGraphs++;
}
for(let t=0;t<1500;t++){
 const n=7+t%5, C=Array.from({length:n},(_,i)=>i&1);
 const ed=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(C[i]!==C[j]&&rand()<0.22+0.36*rand())ed.push([i,j]);
 const p=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){const j=Math.floor(rand()*(i+1));[p[i],p[j]]=[p[j],p[i]]}
 const A=adj(n,ed), pp=p.slice(0,4);if(ed.some(e=>e.every(k=>pp.includes(k))))continue;test(A,C,pp);
}

let cubic=0;
for(let t=0;t<1500;t++){
 const w=4+t%4,n=2*w, ed=[];
 const pr=[];let valid=true;
 for(let k=0;k<3;k++){
  const v=Array.from({length:w},(_,i)=>i);
  for(let i=w-1;i>0;i--){const j=Math.floor(rand()*(i+1));[v[i],v[j]]=[v[j],v[i]]}
  for(let i=0;i<w;i++){if(pr.some(q=>q[i]===v[i]))valid=false;ed.push([i,w+v[i]]);}
  pr.push(v);
 }
 if(!valid)continue;
 const p0=Math.floor(rand()*ed.length),p1=Math.floor(rand()*ed.length);
 const p=ed[p0].concat(ed[p1]);if(new Set(p).size!==4)continue;
 const keep=ed.filter((e,i)=>![p0,p1].includes(i));if(keep.some(e=>e.every(k=>p.includes(k))))continue;
 test(adj(n,keep),Array.from({length:n},(_,i)=>+(i>=w)),p);cubic++;
}
const E=[];for(let i=0;i<4;i++){E.push([i,i+1]);E.push([i+5,i+6])}E.push([2,7]);
const A=adj(10,E), C=Array.from({length:10},(_,i)=>i&1);
for(const [p,q] of [[[0,5],[4,9]],[[0,9],[4,5]]]){
 if(!cyc(cap(A,C,p,q,0)).has(8)||[...cyc(cap(A,C,p,q,1))].some(dy))throw Error("strict example");
 examples++;
}
return {nGraphs,caps,isolated,minDegree,mixed,examples,cubic};

};
const r=check();if(r.caps!==6416||r.isolated!==1569||r.minDegree!==74||r.examples!==2)throw Error('check totals');console.log(JSON.stringify(r));
