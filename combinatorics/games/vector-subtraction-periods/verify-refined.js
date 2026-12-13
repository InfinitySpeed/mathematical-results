// Refined 13-chamber all-parameter linear-band certificate.
"use strict";

function gcd(a,b){return b?gcd(b,a%b):Math.abs(a);}
function fr(n,d){const g=gcd(n,d);return [n/g,d/g];}
function sub(A,B){return [A[0]-B[0],A[1]-B[1]];}
function add(A,B){return [A[0]+B[0],A[1]+B[1]];}
function twice(A){return [2*A[0],2*A[1]];}
function val(A,x){return A[0]*x[1]+A[1]*x[0];}
function yes(C,list){
 if(C.point)return list.every(t=>val(t,C.point)>0);
 let ln=C.l[0],ld=C.l[1],rn=C.r[0],rd=C.r[1];
 for(let j=0;j<list.length;j++){
  const [a,b]=list[j];
  if(b===0){if(a<=0)return false;}
  else if(b>0){if(-a*ld>ln*b){ln=-a;ld=b;}}
  else {if(a*rd<rn*(-b)){rn=a;rd=-b;}}
  if(ln*rd>=rn*ld)return false;
 }
 return true;
}
function chamberList(m,J=5){
 let T=new Map();
 for(let q=1;q<=J;q++)for(let p=0;p<=q;p++){
  const x=fr((2*m-1)*q+p,q);T.set(x.join(","),x);
 }
 const A=[...T.values()].sort((a,b)=>a[0]*b[1]-a[1]*b[0]),out=[];
 for(let i=0;i<A.length;i++){out.push({point:A[i],sample:A[i]});if(i+1<A.length)out.push({l:A[i],r:A[i+1],sample:fr(A[i][0]+A[i+1][0],A[i][1]+A[i+1][1])});}
 return out;
}
function testLinear(m,phaseLimit=500000,progress=false){
 const K=m>=15?6*m+10:8*m+3,depth=m>=15?4:8,N=K+2*depth+3,s=[1,1],zero=[0,0],c=[-1,1],p=[2*m,1],r=[1,2*m],q=add(p,r),W=sub(r,p);
 const specs=[{x0:zero,x1:s,d0:zero,d1:null,y1:m>=15?[0,4*m]:[1,6*m],di:2*m,dj:1},
              {x0:s,x1:add(add(twice(p),r),s),d0:zero,d1:c,y1:null,di:2*m,dj:1},
              {x0:p,x1:add(twice(p),[0,1]),d0:zero,d1:W,y1:null,di:2*m+1,dj:2*m+1}];
 const C=chamberList(m,depth),R=[];
 const M=Array.from({length:32},(_,f)=>[0,1,2,3].find(x=>!(f&(1<<x)))??4);
 for(const C0 of C){
  const f=C0.sample,[b,a]=f;
  const queries=[];
  // Query feasibility after projecting the x-band and the y minus x band through a phase box.
  function possible(h,U0,U1,V0,V1,ycap){
   const P=[sub(U1,h.u0),sub(h.u1,U0),
       sub(sub(V1,U0),h.d0),sub(sub(V1,h.u0),h.d0)];
   if(h.d1)P.push(sub(add(U1,h.d1),V0),sub(add(h.u1,h.d1),V0));
   if(ycap)P.push(sub(ycap,V0),sub(sub(ycap,U0),h.d0),sub(sub(ycap,h.u0),h.d0));
   return yes(C0,P);
  }
  for(let i=-depth;i<=K+depth;i++)for(let j=-depth;j<=K-i;j++){
   for(let z=0;z<3;z++){
    const g=specs[z],x=[i,j],y=[j,i],d=[j-i,i-j],u0=sub(g.x0,x),u1=sub(g.x1,x),ycap=g.y1?sub(g.y1,y):null;
    if(i+j+g.di+g.dj>K)continue;
    const T={i,j,z,u0,u1,d0:sub(g.d0,d),d1:g.d1?sub(g.d1,d):null,ycap,
             i0:(i+depth+1)*N+j+depth+1,step:g.di*N+g.dj};
    if(possible(T,zero,s,zero,s,ycap))queries.push(T);
   }
  }
  const I=Math.max(...queries.map(h=>h.i+specs[h.z].di)),J=Math.max(...queries.map(h=>h.j+specs[h.z].dj));
  function data(last){
   const m=new Map([[0,zero],[val(s,f),s]]);
   function cut(T){let z=val(T,f);if(z>0&&z<val(s,f))m.set(z,T);}
   for(let h=1;h<=depth;h++){cut([h,0]);for(let j=0;j<=last;j++)cut([-j,h]);}
   const B=[...m.keys()].sort((a,b)=>a-b);
   return {B:B.map(k=>m.get(k)),V:B};
  }
  const U0=data(I),V0=data(J),B=U0.B,Bv=V0.B,V=U0.V,Vv=V0.V;
  let calls=0,mis=0,phases=0,cells=0;const A=new Uint8Array(N*N);
  for(let u=0;u+1<B.length;u++)for(let v=0;v+1<Bv.length;v++){
   if(++phases>phaseLimit)return {m,unknown:true,C0,phases,R};
   A.fill(4);const U=V[u],Y=Vv[v];
   for(let i=-depth;i<=I;i++){
    const low=Math.max(-depth,Math.ceil((-U-i*a)/b),Math.ceil((-Y-i*b)/a));
    let k=(i+depth+1)*N+depth+1;
    for(let j=low;j<=Math.min(J,K-i);j++){
     const l=k+j;A[l]=M[(1<<A[l-N])|(1<<A[l-1])|(1<<A[l-N-1])];cells++;
    }
   }
   for(const h of queries){
    if(A[h.i0]===A[h.i0+h.step]||A[h.i0]===4)continue;
    mis++;
    if(possible(h,B[u],B[u+1],Bv[v],Bv[v+1],h.ycap)){
     return {m,bad:{C0,u,v, U:[B[u],B[u+1]],V:[B[v],B[v+1]],h,got:[A[h.i0],A[h.i0+h.step]]},R};
    }
   }
   calls++;
  }
  const o={C:C0,breakpoints:[B.length,Bv.length],ranges:[I,J],queries:queries.length,phases,cells,mis};R.push(o);if(progress)notify([m,C0.sample,phases,queries.length,cells,mis]);
 }
 return {m,K,depth,R};
}

for(const m of process.argv.slice(2).map(Number)){
 if(!Number.isSafeInteger(m)||m<15||m>64)throw Error("require safe integer 15 <= m <= 64");
 const x=testLinear(m);if(x.bad||x.unknown)throw Error(JSON.stringify(x));
 console.log(JSON.stringify({m,x:x.R.map(({C,phases,cells,queries,mis})=>({C,phases,cells,queries,mis}))}));
}
