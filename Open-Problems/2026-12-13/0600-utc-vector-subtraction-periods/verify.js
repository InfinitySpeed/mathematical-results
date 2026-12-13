// Exact certificate verifier, Node.js; no dependencies.
"use strict";
const testLinear=(()=>{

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
 const K=8*m+3,depth=m>=10?5:8,N=K+2*depth+3,s=[1,1],zero=[0,0],c=[-1,1],p=[2*m,1],r=[1,2*m],q=add(p,r),W=sub(r,p);
 const specs=[{x0:zero,x1:s,d0:zero,d1:null,y1:[1,6*m],di:2*m,dj:1},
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

return testLinear;
})();
const testQuadratic=(()=>{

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

function testQuadratic(a,b,phaseLimit=200000){
 const m=Math.floor((b+a)/(2*a));
 if(!(2*m*a<b&&b<(2*m+1)*a))throw Error("not quadratic");
 const S=[b,a], Uc=2*(b-m*a), Vc=a, Qc=Uc+Vc, zero=[0,0], s=[1,1], c=[-1,1], p=[Uc,Vc],r=[Vc,Uc],q=add(p,r),W=sub(r,p),D=[(2*m+1)*a-b,0],X0=add(p,q);
 const Bcap=Math.ceil(val(add(s,p),S)/a),Ycap=[1,Bcap];
 const specs=[{x0:zero,x1:s,d0:D,d1:null,y1:Ycap,di:Uc,dj:Vc},
              {x0:s,x1:add(add(X0,q),s),d0:D,d1:add(D,c),y1:null,di:Uc,dj:Vc},
              {x0:X0,x1:add(add(X0,p),[0,1]),d0:zero,d1:add(W,D),y1:null,di:Qc,dj:Qc}];
 const top=Math.max(val(add(add(s,Ycap),q),S),val(add(add(twice(specs[1].x1),specs[1].d1),q),S),val(add(add(twice(specs[2].x1),specs[2].d1),twice(q)),S));
 const K=Math.floor(top/val(s,S))+1,depth=Math.floor((K+2)*a/(b-a))+2,N=K+2*depth+3;
 if(N>2400)return {a,b,m,unknown:true,why:"board limit",K,depth,N};
 const C=[{point:S,sample:S}],R=[];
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
  const o={C:C0,breakpoints:[B.length,Bv.length],ranges:[I,J],queries:queries.length,phases,cells,mis};R.push(o);
 }
 return {a,b,m,K,depth,R};
}

return testQuadratic;
})();
function dense(a,b) {
 const m=Math.floor((b+a)/(2*a)), s=a+b,c=b-a,linear=b<=2*m*a;
 const i=linear?2*m:2*(b-m*a),j=linear?1:a;
 const p=i*a+j*b,r=i*b+j*a,q=p+r,W=r-p,D=linear?0:a*((2*m+1)*a-b),X0=linear?p:p+q;
 const h1=b*Math.floor((s-1+p)/a)+1;
 const l=[1*c,1*(X0+q+s),1*(X0+p+b)];
 const X=Math.max(s+p,l[1]+p,l[2]+q),Y=Math.max(h1+r,l[1]+D+c+r,l[2]+W+D+q);
 const f=new Uint8Array(X*Y), M=[0,1,0,2,0,1,0,3,0,1,0,2,0,1,0,4];
 for(let x=0;x<X;x++)for(let y=0;y<Y;y++){
   let g=0;if(x>=a&&y>=b)g|=1<<f[(x-a)*Y+y-b];
   if(x>=b&&y>=a)g|=1<<f[(x-b)*Y+y-a];
   if(x>=s&&y>=s)g|=1<<f[(x-s)*Y+y-s]; f[x*Y+y]=M[g];
 }
 let n=[0,0,0];
 function ck(k,x,y,u,v){n[k]++;if(f[x*Y+y]!==f[(x+u)*Y+y+v])throw Error(JSON.stringify({a,b,k,x,y,u,v}));}
 for(let x=0;x<s;x++)for(let y=x+D;y<h1;y++)ck(0,x,y,p,r);
 for(let x=s;x<l[1];x++)for(let d=D;d<D+c;d++)ck(1,x,x+d,p,r);
 for(let x=X0;x<l[2];x++)for(let d=0;d<W+D;d++)ck(2,x,x+d,q,q);
 return {a,b,m,linear,n,entries:X*Y};
}

const mode=process.argv[2], args=process.argv.slice(3).map(Number);
if(!args.every(Number.isSafeInteger))throw Error("integer arguments required");
function reduce(x){if(x.bad||x.unknown)throw Error(JSON.stringify(x));return {m:x.m,...(x.a?{a:x.a,b:x.b}:{}),chambers:x.R.length,phases:x.R.reduce((n,y)=>n+y.phases,0),cells:x.R.reduce((n,y)=>n+y.cells,0),infeasibleMismatches:x.R.reduce((n,y)=>n+y.mis,0)};}
if(mode==="linear" && args.length && args.every(m=>m>=15&&m<=64))for(const m of args)console.log(JSON.stringify(reduce(testLinear(m))));
else if(mode==="quadratic" && args.length===2 && args[0]>=2 && args[0]<=25 && args[1]>=3 && args[1]<=1000)console.log(JSON.stringify(reduce(testQuadratic(...args))));
else if(mode==="dense" && args.length===2 && args[0]>=1 && args[0]<=3 && args[1]>=2 && args[1]<=61 || mode==="dense" && args[0]===3 && [88,89].includes(args[1]))console.log(JSON.stringify(dense(...args)));
else throw Error("usage: node verify.js linear <m>... | quadratic <a> <b> | dense <a> <b>");
