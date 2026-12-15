"use strict";
function replay(){

const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},lcm=(a,b)=>a/gcd(a,b)*b;
const mod=(a,n)=>(a%n+n)%n;
const primes=[2,3,5,7,11,13,17,19,23,29,31],pf=n=>primes.filter(p=>n%p===0);
function space(F){
 const n=F.reduce((a,b)=>a*b,1),T=F.reduce(lcm,1);
 let V=[];for(let i=0;i<n;i++){let k=i;V.push(F.map(d=>{let v=k%d;k=(k-v)/d;return v;}));}
 let hash=x=>{let n=0,a=1;for(let i=0;i<F.length;i++){n+=x[i]*a;a*=F[i];}return n};
 let e=(a,b)=>mod(a.reduce((s,x,i)=>s+x*b[i]*(T/F[i]),0),T);
 const ord=x=>F.map((m,i)=>m/gcd(m,x[i])).reduce(lcm,1);
 return {n,T,V,hash,e,ord,F};
}
function summary(F){
 let s=F.filter(n=>n===2).length,b=F.filter(n=>n%4===0).length;
 // Group factors provided in elementary-divisor form, or split them first.
 s=F.filter(n=>n%2===0&&n%4!==0).length;
 let m=s+b,o=Math.max(0,...primes.slice(1).map(p=>F.filter(n=>n%p===0).length));
 let p=Math.max(b,o);
 return {m,b,o,complex:1+Math.max(m,o),real:1+p+Math.max(m,p)};
}
function basis(F){
 const D={};for(let v=0;v<F.length;v++)for(let p of pf(F[v])){
  let n=1;while(F[v]%(n*p)===0)n*=p;
  (D[p]??=[]).push([v,F[v]/n,n]);
 }
 let a=(D[2]??[]).sort((a,b)=>b[2]-a[2]),W=Array.from({length:Math.max(...Object.values(D).map(a=>a.length))},()=>F.map(()=>0));
 for(let k=0;k<a.length;k++){let [v,s]=a[k];W[k][v]=s;}
 for(let p of Object.keys(D))if(+p!==2)for(let k=0;k<D[p].length;k++){let [v,s]=D[p][k];W[k][v]=mod(W[k][v]+s,F[v]);}
 return W;
}
let exact=0,sweeps=0,orbits=0,complexCases=0,basisTests=0,nonSplit=0,rankTwo=0,series=[];
for(let F of [[4],[6],[8],[10],[12],[14],[16],[18],[20],[24],[2,2],[4,2],[8,2],[4,4],[2,2,2],[4,2,2],[2,2,2,2],[2,3,3],[2,2,3],[2,2,3,3],[4,3,3],[2,3,5],[2,5,5],[4,4,3],[2,2,3,5],[2,3,3,3],[2,2,2,2,2,2],[4,8,2,3,3],[2,3,3,3,3,3],[4,4,4,2,2,3]]){
 let {n,T,V,hash,e,ord}=space(F),R=summary(F),B=basis(F),C=[];
 for(let i=0;i<n;i++){let j=hash(V[i].map((x,k)=>mod(-x,F[k])));if(i<=j)C.push([i,i===j?1:2]);}
 for(let t of V.filter(x=>ord(x)===2)){
  // Constructive generic signed-normal check; an exact angle representation, no trig.
  let rs=[[V[0],1],...B.map(x=>[x,ord(x)===2?1:2])];
  assert(rs.reduce((a,z)=>a+z[1],0)===R.real,'upper support rank');
  assert(B.some(x=>e(x,t)===T/2),'nontrivial t');
  for(let x of V){basisTests++;if(hash(x)===hash(t))continue;
    assert(B.some(a=>e(a,x)!==e(a,t)),'upper construction separation');
  }
  // Alternate lower bound: enumerate every inversion-stable Fourier support
  // up to the formula, with exact generic-coefficient feasibility for a single zero.
  if(n<=24){
   const tab=C.map(([i,w])=>V.map(x=>{let u=mod(e(V[i],x)-e(V[i],t),T);return Math.min(u,T-u);}));
   let best=n+1;let ch=[];
   function visit(i,weight,pm){
    if(weight>=best||weight>R.real)return;
    if(pm===3){
     orbits++;
     if(tab[0].every((_,x)=>x===hash(t)||ch.some(j=>tab[j][x]!==tab[ch[0]][x])))best=weight;
    }
    for(let j=i;j<C.length;j++){ch.push(j);visit(j+1,weight+C[j][1],pm|(e(V[C[j][0]],t)?1:2));ch.pop();}
   }visit(0,0,0);
   assert(best===R.real,'real exhaustive Fourier support '+JSON.stringify([F,t,best,R]));exact++;
  }
  // Alternate complex rank test by enumeration of supports with two signs.
  if(n<=16){
   let best=n+1,seq=[];
   function go(i,pm){
    if(seq.length>=best||seq.length>R.complex)return;
    if(pm===3&&V.every((x,j)=>j===hash(t)||seq.some(k=>mod(e(V[k],x)-e(V[k],t),T)!==mod(e(V[seq[0]],x)-e(V[seq[0]],t),T))))best=seq.length;
    for(let j=i;j<n;j++){seq.push(j);go(j+1,pm|(e(V[j],t)?1:2));seq.pop();}
   }go(0,0);
   assert(best===R.complex,'complex exhaustive');complexCases++;
  }
  sweeps++;
 }
 series.push([F,R]);
}
for(let n=4;n<=240;n++)for(let d=2;d<=n;d+=2)if(n%d===0){
 let a=n/d, m=d/2,expected=d===2||a%2===0,got=false;
 for(let j=1;j<n;j++){
  const z=Array.from({length:n},(_,i)=>i).filter(x=>mod(2*j*x,n)===n/2*(n%2===0));
  if(z.length===a&&z.every(x=>x%d===m))got=true;
 }
 if(d===2)got=true; // the two self-inverse Fourier characters.
 assert(got===expected,'cyclic rank two '+[n,d]);nonSplit++;
}
for(let n=3;n<=14;n++){
 let steps=Array.from({length:Math.floor(n/2)},(_,i)=>i+1);
 for(let b=1;b<(1<<steps.length);b++){
  let C=new Set;for(let i=0;i<steps.length;i++)if(b>>i&1){C.add(steps[i]);C.add(n-steps[i]);}
  if(C.size===n-1)continue; // edgeless.
  let visit=new Set([0]),todo=[0];for(let x of todo)for(let y of C){let z=(x+y)%n;if(!visit.has(z)){visit.add(z);todo.push(z);}}
  const geometric=visit.size===2*C.size&&todo.some(x=>!C.has(x))&&todo.every(x=>!C.has(x)||[...C].every(y=>!C.has(mod(x-y,n))));
  let g=n;for(let x of C)g=gcd(g,x);
  assert(geometric===(n/g===2*C.size&&[...C].every(x=>x/g%2===1)),'coset structure');rankTwo++;
 }
}
return {exact,complexCases,sweeps,orbits,basisTests,nonSplit,rankTwo,series};

}
console.log(JSON.stringify(replay(),null,2));
