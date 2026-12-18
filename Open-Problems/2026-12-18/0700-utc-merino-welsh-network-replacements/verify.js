const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
function pop(a){let n=0;for(;a;a&=a-1)n++;return n}
function count(n, E, additions=[]){
 let a=0,u=0,c0=0,c1=0,cf=0;
 const closure=(D)=>{const r=Array.from({length:n},(_,i)=>1<<i);
  for(const [x,y] of D)r[x]|=1<<y;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(r[j]>>i&1)r[j]|=r[i];
  return r;
 };
 for(let s=0;s<2**E.length;s++){
  const D=E.map(([x,y],i)=>(s>>i&1)?[y,x]:[x,y]);
  const r=closure(D);
  if(D.every(([x,y])=>!(r[y]>>x&1))){a++; if(!(r[1]&1))u++}
  if(r.every(z=>z===(1<<n)-1))c0++;
  if(additions.length){
   if(closure([...D,additions[0]]).every(z=>z===(1<<n)-1))c1++;
   if(closure([...D,...additions]).every(z=>z===(1<<n)-1))cf++;
  }
 }
 let t=0,f=0;
 for(let s=0;s<2**E.length;s++){
  let p=Array.from({length:n},(_,i)=>i); const root=i=>p[i]===i?i:root(p[i]);
  let rank=0, ok=true;
  E.forEach(([x,y],i)=>{if(s>>i&1){x=root(x);y=root(y);
     if(x===y)ok=false;else{p[x]=y;rank++}}});
  if(ok&&rank===n-1)t++;
  if(ok&&rank===n-2&&root(0)!==root(1))f++;
 }
 return {a,u,c0,c1,cf,t,f};
}
function expand(n,E,params){
 const D=[];
 E.forEach(([x,y],i)=>{let [k,l]=params[i];
 for(let j=0;j<k;j++){
  let u=x;
  for(let s=1;s<l;s++){D.push([u,n]);u=n++}
  D.push([u,y]);
 }});
 return [n,D];
}
function signature(k,l){let u=(2**l-1)**k,h=2**k;
 return {u,a:2*u-(2**l-2)**k,c0:h-2,c1:h-1,cf:h,t:k*l**(k-1),f:l**k};
}
function control(n,E,P){
 const [N,D]=expand(n,E,P), got=count(N,D);
 const Q=P.map(([k,l])=>signature(k,l));
 let t=0,L=0,ordinarySimple=0;
 for(let S=0;S<2**E.length;S++)if(pop(S)===n-1){
  let reach=1;
  for(let i=0;i<n;i++)E.forEach(([x,y],j)=>{if((S>>j&1)&&((reach>>x&1)||(reach>>y&1)))reach|=(1<<x)|(1<<y)});
  if(reach!==(1<<n)-1)continue;
  const prod=(f,g)=>Q.reduce((z,q,i)=>z*q[S>>i&1?f:g],1);
  t+=prod('t','f');
  L=Math.max(L,prod('a','u')*prod('c0','cf'));
  ordinarySimple=Math.max(ordinarySimple,prod('a','u'));
 }
 assert(t===got.t,'spanning tree transfer');
 assert(got.a*got.c0>=L,'orientation lower product');
 if(E.length===n-1){
  assert(got.c0===Q.reduce((z,q)=>z*q.c0,1),'bridge cyclic');
  assert(got.a===Q.reduce((z,q)=>z*q.a,1),'tree acyclic');
 }
 return [got,L];
}
let gadgets=0,orientationMasks=0,bases=0,baseMasks=0;
for(let k=2;k<=6;k++)for(let l=1;l<=6;l++)if(k*l<=15){
 const [N,E]=expand(2,[[0,1]],[[k,l]]);
 const a=count(N,E,[[1,0],[0,1]]), b=signature(k,l);
 for(let z in b)assert(a[z]===b[z],JSON.stringify({k,l,z,a,b}));
 orientationMasks+=2**E.length;gadgets++;
}
const fixtures=[
 [2,[[0,1],[0,1]]],
 [3,[[0,1],[1,2]]],
 [3,[[0,1],[1,2],[0,2]]],
 [4,[[0,1],[1,2],[2,3],[3,0]]],
 [4,[[0,1],[1,2],[0,2],[2,3]]],
 [4,[[0,1],[1,2],[0,2],[2,3],[0,3]]],
 [4,[[0,1],[1,2],[0,2],[2,3],[0,3],[1,3]]]];
for(const [n,E] of fixtures)
 for(let j=0;j<Math.min(16,2**E.length);j++){
 const P=E.map((_,i)=>(j>>i&1)?[2,2]:[2,1]);
 const workload=P.reduce((x,[k,l])=>x+k*l,0);
 if(workload>16)continue;
 control(n,E,P);bases++;baseMasks+=2**workload;
}
const certified=(k,l,improved)=>{
 const q=signature(k,l);
 // Criterion sqrt(A)+sqrt(B)<=1 after normalizing:
 // F/sqrt(u*cf) + T/sqrt(a*c0) <= 1  (improved)
 // or (F+T)/sqrt(u*c0) <= 1 (fixed order and all closed).
 if(!improved)return (q.f+q.t)**2<=q.u*q.c0;
 const [x,y,d,e]=[q.f,q.t,q.u*q.cf,q.a*q.c0].map(BigInt);
 const z=d*e-x*x*e-y*y*d;
 return z>=0n && z*z>=4n*x*x*y*y*d*e;
};
const thresholds=[];
for(let l=1;l<=6;l++){
 const R=Array.from({length:10},(_,i)=>i+2);
 thresholds.push([l,R.find(k=>certified(k,l,false)),R.find(k=>certified(k,l,true))]);
}
assert(JSON.stringify(thresholds)===JSON.stringify([[1,6,5],[2,8,6],[3,5,4],[4,3,2],[5,2,2],[6,2,2]]),'thresholds '+JSON.stringify(thresholds));
const K3=signature(3,2);
assert(BigInt(K3.u*K3.cf)**3n*BigInt(K3.a*K3.c0)>8n**2n*BigInt(K3.f)**6n*BigInt(K3.t)**2n,'density 4');
for(let n=2;n<=8;n++){
 const m=n*(n-1)/2,r=n-1,t=BigInt(n)**BigInt(n-2);
 assert(BigInt(K3.u*K3.cf)**BigInt(m-r)*BigInt(K3.a*K3.c0)**BigInt(r)>t*t*BigInt(K3.f)**BigInt(2*(m-r))*BigInt(K3.t)**BigInt(2*r),'K_n');
}
console.log({gadgets,orientationMasks,bases,baseMasks,thresholds});
