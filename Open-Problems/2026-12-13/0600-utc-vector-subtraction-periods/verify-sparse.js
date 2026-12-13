// Independent original-coordinate compressed step-function recurrence.
"use strict";

function pars(a,b){
 const m=Math.floor((b+a)/(2*a)),c=b-a,s=a+b;
 const linear=b<=2*m*a,U=linear?2*m:2*(b-m*a),V=linear?1:a;
 const p=U*a+V*b,r=U*b+V*a,q=p+r,W=r-p,D=linear?0:a*((2*m+1)*a-b),X0=linear?p:p+q;
 return {a,b,m,c,s,linear,p,r,q,W,D,X0};
}
function mex3(mask){return (~mask&1)?0:(~mask&2)?1:(~mask&4)?2:3;}
function breakpoints(a,b,L){
 const S=new Set();
 for(let j=0;j*b<L;j++)for(let x=j*b;x<L;x+=a)S.add(x);
 return [...S].sort((u,v)=>u-v);
}
function upper(a,x){
 let l=0,r=a.length;
 while(l<r){let m=(l+r)>>>1;if(a[m]<=x)l=m+1;else r=m;}
 return l-1;
}
const zrow=[0,0];
function rows(a,b,X,Y,cap=7000000){
 if ((Math.floor(X/a)+1)*(Math.floor(X/b)+1)>4000000) return {cap:true,why:"projected breakpoint-work limit",X,Y};
 const A=breakpoints(a,b,X),ix=new Map(A.map((x,i)=>[x,i])),R=[],moves=[[a,b],[b,a],[a+b,a+b]];let total=0;
 for(let k=0;k<A.length;k++){
  let x=A[k],L=[];for(const [u,v] of moves)if(x>=u&&v<Y){const j=ix.get(x-u);const id=j===undefined?upper(A,x-u):j;L.push([R[id],v,0,-1]);}
  const row=[0,0];
  while(L.length){
   let min=Y;
   for(const a of L)if(a[2]<a[0].length)min=Math.min(min,a[0][a[2]]+a[1]);
   if(min>=Y)break;
   let mask=0;
   for(const a of L){
    if(a[2]<a[0].length&&a[0][a[2]]+a[1]===min){a[3]=a[0][a[2]+1];a[2]+=2;}
    if(a[3]>=0)mask|=1<<a[3];
   }
   const v=mex3(mask);if(v!==row.at(-1))row.push(min,v);
  }
  let r=row;
  if(k>0){const old=R[k-1];if(old.length===row.length&&old.every((x,i)=>x===row[i]))r=old;}
  R.push(r);total+=r.length/2;
  if(total>cap)return {cap:true,total,X,Y,nRows:k+1};
 }
 return {A,R,X,Y,total};
}
function getRow(T,x){const i=upper(T.A,x);if(i<0||x>=T.X)throw Error("x outside "+x+" / "+T.X);return T.R[i];}
function smallRowUpper(R,y){
 let l=0,r=R.length>>>1;
 while(l<r){let m=(l+r)>>>1;if(R[2*m]<=y)l=m+1;else r=m;}
 return 2*(l-1);
}
function eqRows(A,B,T,lo,hi){
 let u=smallRowUpper(A,lo),v=smallRowUpper(B,lo+T),y=lo,cnt=0;
 while(y<hi){
  if(A[u+1]!==B[v+1])return {bad:y,cnt};
  const a=A[u+2]??Infinity,b=(B[v+2]??Infinity)-T;
  y=Math.min(a,b);
  if(y>=hi)break;
  if(a===y)u+=2;
  if(b===y)v+=2;
  cnt++;
 }
 return {cnt};
}
function certify(a,b,real=true,cap=7000000){
 const K=pars(a,b),{p,r,q,s,c,W,D,X0}=K;
 const specs=[[0,s,D,null,p,r],[s,X0+q+s,D,D+c,p,r],[X0,X0+p+b,0,W+D,q,q]];
 const U=s-1,V=Math.max(b*Math.floor(U/a),b*Math.floor((U+p)/a)-r)+1;
 const X=Math.max(...specs.map(([l,h,d,j,u,v])=>h+u));
 const Y=Math.max(V+r,...specs.filter(t=>t[3]!==null).map(([l,h,d,j,u,v])=>h+j+v))+2;
 const T=rows(a,b,X,Y,cap);
 if(T.cap)return {a,b,K,...T};
 let checked=0,jumps=0,counts=[];
 for(let jj=0;jj<specs.length;jj++){
  const [l,h,d,e,u,v]=specs[jj];
  const B=[...new Set([l,h,...T.A.filter(x=>l<x&&x<h),...T.A.map(x=>x-u).filter(x=>l<x&&x<h)])].sort((a,b)=>a-b);
  let seg=0;
  for(let i=0;i<B.length-1;i++){
   const x=B[i],z=B[i+1],lo=x+d,hi=e===null?Math.max(V,z+d+1):z+e-(real?0:1);
   if(hi<=lo)continue;
   const Q=eqRows(getRow(T,x),getRow(T,x+u),v,lo,hi);checked++;jumps+=Q.cnt;seg++;
   if(Q.bad!==undefined)return {a,b,K,total:T.total,nRows:T.A.length,checked,jumps,bad:[jj,x,z,Q.bad,real]};
  }
  counts.push(seg);
 }
 return {a,b,K,total:T.total,nRows:T.A.length,X,Y,checked,jumps,counts};
}
const [a,b]=process.argv.slice(2).map(Number);
if(![a,b].every(Number.isSafeInteger)||!(1<=a&&a<=101&&a<b&&b<=6000))throw Error("argument limit");
const r=certify(a,b,true,2500000);console.log(JSON.stringify(r));if(r.bad)process.exitCode=1;
