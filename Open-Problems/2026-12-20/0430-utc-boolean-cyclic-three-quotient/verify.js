"use strict";
// Node.js, no dependencies. Rebuilds the literal comparison tables.
function moebius(P){
function direct(k,f){
 const n=3*k+f, N=1<<n, canon=new Int32Array(N);
 for(let m=0;m<N;m++){
  let a=m,b=m;
  for(let i=0;i<k;i++){let p=3*i,x=m>>p&7;let y=((x<<1)|(x>>2))&7;let z=((x<<2)|(x>>1))&7;a=(a&~(7<<p))|(y<<p);b=(b&~(7<<p))|(z<<p);}
  canon[m]=Math.min(m,a,b);
 }
 const M=[];let checks=0;M[0]=1n; let orbits=1;
 for(let a=1;a<N;a++)if(canon[a]===a){orbits++; let R=new Set();for(let x=(a-1)&a;;x=(x-1)&a){R.add(canon[x]);checks++;if(!x)break;}
   let t=0n;for(let x of R)t+=M[x];M[a]=-t;
 }
 return [k,f,orbits,String(M[N-1]),checks];
}
return P.map(([k,f])=>direct(k,f));}
function lifts(K){
function census(k){
 let R=1<<k,A=3**k;const pack=(r,a)=>A*r+a;
 const code=(s)=>s.reduceRight((n,x)=>3*n+x,0), vec=a=>Array.from({length:k},(_,i)=>Math.floor(a/(3**i))%3);
 const shift=(a,z)=>code(vec(a).map(x=>(x+z)%3));
 const norm=a=>shift(a,(3-a%3)%3);
 let lifts=new Map(),cnt=0;let U=new Map();
 function successors(r,a,cb){const un=(R-1)^r,v=vec(a);for(let t=un;t;t=(t-1)&un){for(let z=t;;z=(z-1)&t){const b=code(v.map((x,i)=>(x+(z>>i&1))%3));cb(r|t,b);if(!z)break;}}}
 function walk(r,a,list){cnt++;const p=list.map(([r,a])=>pack(r,norm(a))).join(","); lifts.set(p,(lifts.get(p)??0)+1);successors(r,a,(q,b)=>walk(q,b,list.concat([[q,b]])));}
 for(let r=0;r<R;r++)for(let a=0;a<A;a+=3){walk(r,a,[[r,a]]);let S=new Set();successors(r,a,(q,b)=>S.add(pack(q,norm(b))));U.set(pack(r,a),S);}
 let projected=0,duplicates=0,chi=0;
 function check(c,L){projected++;let k=L.join(","),m=lifts.get(k);if(m===2&&L.length===2&&L[0]<A&&L[1]>=(R-1)*A)duplicates++;else if(m!==1)throw Error("bad fiber");
 chi+=L.length%2?1:-1;for(let v of U.get(c))check(v,L.concat(v));}
 for(let r of U.keys())check(r,[r]);
 if(duplicates!==A/3||projected+duplicates!==cnt)throw Error("count");
 return {k,projected,lifts:cnt,duplicates,chi};}
return K.map(census);}
function hom(K){
function faces(k){
 let n=3*k,N=1<<n, C=new Int32Array(N), V=[];
 for(let m=0;m<N;m++){let a=m,b=m,ok=m!==N-1;for(let i=0;i<k;i++){let p=3*i,x=m>>p&7;ok&&=!!x;a=(a&~(7<<p))|(((x<<1)|(x>>2))&7)<<p;b=(b&~(7<<p))|(((x<<2)|(x>>1))&7)<<p;}C[m]=Math.min(m,a,b);if(ok&&C[m]===m)V.push(m);}
 let lower=new Map();let is=new Set(V);
 for(let v of V){let S=new Set();for(let x=(v-1)&v;x;x=(x-1)&v)if(is.has(C[x]))S.add(C[x]);lower.set(v,[...S]);}
 let F=[],I=[];function go(c){let d=c.length-1,key=c.join(",");(F[d]??=[]).push(c);(I[d]??=new Map()).set(key,I[d].size);for(let v of lower.get(c.at(-1)))go(c.concat(v));}
 for(let v of V)go([v]);
 let mats=F.slice(1).map((Q,i)=>Q.map(row=>new Map(row.map((_,j)=>[I[i].get(row.filter((_,k)=>j!==k).join(",")),j%2?-1:1]))));
 return {n:F.map(x=>x.length),mats};
}
function inv(x,m){for(let i=1;i<m;i++)if(i*x%m===1)return i;throw Error("inverse");}
function rank3(Cs,p,e){
 let ans=[];
 for(let j=0;j<e;j++){
  const m=p**(e-j), base=new Map(),rest=[];
  function reduce(c){
   while(true){let k0=Infinity,B;
   for(let [r,x] of c){let a=base.get(r);if(a&&a.k<k0){k0=a.k;B=a;}}
   if(!B)return;
   let factor=c.get(B.p);for(let [r,x] of B.a){let k=((c.get(r)??0)-factor*x)%m;if(k<0)k+=m;if(k)c.set(r,k);else c.delete(r);}
   }
  }
  for(let C of Cs){let c=new Map([...C].map(([r,v])=>[r,(v+m)%m]).filter(x=>x[1]));reduce(c);
   if(!c.size)continue;
   let r=c.keys().next().value,u=Infinity;for(let [q,x] of c)if(x%p&&q<u)u=q;
   if(u===Infinity){rest.push(c);continue;}r=u;
   let t=inv(c.get(r),m);for(let [x,v] of c)c.set(x,v*t%m);base.set(r,{k:base.size,p:r,a:c});
  }
  ans.push(base.size);
  Cs=rest.map(c=>{reduce(c);for(let [r,x] of c){if(x%p)throw Error("valuation");c.set(r,x/p);}return c;}).filter(c=>c.size);
 }
 return ans;
}
return K.map(k=>{let {n,mats}=faces(k),r3=mats.map(M=>rank3(M,3,3)),r2=mats.map(M=>rank3(M,2,1)[0]),r5=mats.map(M=>rank3(M,5,1)[0]);return {k,n,r3,r2,r5,betti2:n.map((x,i)=>x-(r2[i-1]??0)-(r2[i]??0)),betti3:n.map((x,i)=>x-(r3[i-1]?.[0]??0)-(r3[i]?.[0]??0)),torsion9:r3.map(R=>R[2])};});}
function join(K){function inv(x,m){for(let i=1;i<m;i++)if(i*x%m===1)return i;throw Error("inverse");}
function rank3(Cs,p,e){
 let ans=[];
 for(let j=0;j<e;j++){
  const m=p**(e-j), base=new Map(),rest=[];
  function reduce(c){
   while(true){let k0=Infinity,B;
   for(let [r,x] of c){let a=base.get(r);if(a&&a.k<k0){k0=a.k;B=a;}}
   if(!B)return;
   let factor=c.get(B.p);for(let [r,x] of B.a){let k=((c.get(r)??0)-factor*x)%m;if(k<0)k+=m;if(k)c.set(r,k);else c.delete(r);}
   }
  }
  for(let C of Cs){let c=new Map([...C].map(([r,v])=>[r,(v+m)%m]).filter(x=>x[1]));reduce(c);
   if(!c.size)continue;
   let r=c.keys().next().value,u=Infinity;for(let [q,x] of c)if(x%p&&q<u)u=q;
   if(u===Infinity){rest.push(c);continue;}r=u;
   let t=inv(c.get(r),m);for(let [x,v] of c)c.set(x,v*t%m);base.set(r,{k:base.size,p:r,a:c});
  }
  ans.push(base.size);
  Cs=rest.map(c=>{reduce(c);for(let [r,x] of c){if(x%p)throw Error("valuation");c.set(r,x/p);}return c;}).filter(c=>c.size);
 }
 return ans;
}

function J(k){
 const V=[],I=[];
 for(let m=1;m<1<<k;m++){
  let C=Array.from({length:k},(_,i)=>i).filter(i=>m>>i&1);
  let Q=(V[C.length-1]??=[]),D=(I[C.length-1]??=new Map());
  for(let a=0;a<3**(C.length-1);a++){
    let L=C.map((c,i)=>[c,i===0?0:Math.floor(a/3**(i-1))%3]);D.set(String(L),Q.length);Q.push(L);
  }
 }
 let mats=V.slice(1).map((Q,i)=>Q.map(L=>new Map(L.map((_,j)=>{let K=L.filter((_,e)=>j!==e),u=K[0][1];return [I[i].get(String(K.map(([c,a])=>[c,(a-u+3)%3]))),j%2?-1:1];}))));
 return {n:V.map(Q=>Q.length),mats};
}
return K.map(k=>{let {n,mats}=J(k),v=mats.map(M=>rank3(M,3,2)),F5=mats.map(M=>rank3(M,5,1)[0]),b=(2**k+2*(-1)**k)/3;let T=n.map((x,i)=>x-(F5[i-1]??0)-(F5[i]??0));if(T[k-1]!==b)throw Error('wrong top rank');return {k,n,cells:n.reduce((a,b)=>a+b),torsion:v.map(x=>x[1]),b};});}
const pairs=[];for(let k=1;k<=5;k++)for(let f=0;f<=3&&3*k+f<=15;f++)pairs.push([k,f]);
const literalMoebius=moebius(pairs);for(let [k,f,,m] of literalMoebius)if(Number(m)!==(-1)**f*(2**k+2*(-1)**k)/3)throw Error("Euler mismatch");
const out={literalMoebius,liftCounts:lifts([1,2,3,4]),fullSupportBoundary:hom([1,2,3]),phaseJoinBoundary:join([2,3,4,5,6])};
const expected=JSON.parse(require("node:fs").readFileSync(__dirname+"/results.json","utf8"));if(JSON.stringify(out)!==JSON.stringify(expected))throw Error("direct output differs");console.log(JSON.stringify(out,null,2));
