
"use strict";
const fs=require("node:fs"),a=require("node:assert/strict");

const gcd=(a,b)=>b?gcd(b,a%b):a;
const mod=(a,m)=>(a%m+m)%m;
function v(n,p){let e=0;while(n%p==0){n/=p;e++;}return[e,n];}
function triples(H){let T=[];for(let b=1;b<=H;b++)for(let a=1;a<=b;a++)for(let c=1;c<=H;c++)if(gcd(gcd(a,b),c)==1&&a!=c&&b!=c&&a+b!=c)T.push([a,b,c]);return T;}

const rational=(n,d=1)=>[BigInt(n),BigInt(d)];
const less=(a,b)=>a[0]*b[1]<a[1]*b[0];
const pow=(v,e)=>e<0?[v[1]**BigInt(-e),v[0]**BigInt(-e)]:[v[0]**BigInt(e),v[1]**BigInt(e)];
const sum=(a,b)=>[a[0]*b[1]+14n*a[1]*b[0],a[1]*b[1]];
function section(n,N,D,i,j,colors=5) {
 const L=rational(n,D),U=rational(N,D),I=colors*i,J=colors*j;
 const s= sum(pow(I<0?U:L,I),pow(J<0?U:L,J)),t=sum(pow(I<0?L:U,I),pow(J<0?L:U,J));
 return less(rational(2*D,n),s)&&less(t,rational(2*n,D));
}

function EXACTLOG(A,n,d,F,H=28){
 const b=BigInt(A[1]),a=BigInt(A[0]),c=BigInt(A[2]),R=[BigInt(n),BigInt(d)],N=F.length;
 const lo=[c*R[1],R[0]],hi=[c*R[0],R[1]];
 const gt=(x,y)=>x[0]*y[1]>y[0]*x[1];
 const ge=(x,y)=>x[0]*y[1]>=y[0]*x[1];
 const add=(x,y)=>[x[0]*y[1]+y[0]*x[1],x[1]*y[1]];
 const mul=(x,w)=>[w*x[0],x[1]];
 const left=mul(pow(R,H),a),right=mul(pow(R,H),b);
 if(!ge(left,hi)||!ge(right,hi))return false;
 const st=pow(R,-H-1),ta=mul(st,a),tb=mul(st,b);
 if(gt(add(ta,tb),lo))return false;
 const P=[],Q=[];
 for(let i=-H;i<H;i++){
  const p=pow(R,i);
  if(gt(hi,mul(p,a)))P.push([mod(i,N),mul(p,a)]);
  if(gt(hi,mul(p,b)))Q.push([mod(i,N),mul(p,b)]);
 }
 for(let z=0;z<N;z++){
  const P0=P.filter(([i])=>F[(z+i)%N]===F[z]);
  const Q0=Q.filter(([j])=>F[(z+j)%N]===F[z]);
  for(const [i,x] of P0)if(gt(add(x,tb),lo))return false;
  for(const [j,y] of Q0)if(gt(add(y,ta),lo))return false;
  for(const [i,x] of P0)for(const [j,y] of Q0){const s=add(x,y);if(gt(s,lo)&&gt(hi,s))return false;}
 }
 return true;
}
function EXACTPADIC(A,p,k,m,K){
 const q=p**k,U=Array.from({length:q},(_,a)=>a).filter(a=>a%p),s=U.length,uf=new Map(U.map((u,i)=>[u,i])),
  vv=A.map((a,i)=>v(i===2?-a:a,p));
 const F=(i,a)=>K[mod(i,m)*s+uf.get(a)];
 let checks=0;
 for(let h=0;h<3;h++){
  const [x,y]=[0,1,2].filter(j=>j!==h);
  for(let d=0;d<k+m;d++){
   const e=vv.map(([v],i)=>(i===h?d:0)-v),w=d>=k?0:p**d;
   for(let t=0;t<m;t++)for(const u of U)for(const z of U){
    if(F(t+e[x],u)!==F(t+e[h],z))continue;
    for(const yunit of U){
     checks++;
     if(F(t+e[y],yunit)===F(t+e[x],u) && mod(vv[x][1]*u+vv[y][1]*yunit+w*vv[h][1]*z,q)===0) return 0;
    }
   }
  }
 }
 return Math.max(1,checks);
}

function windowEdges(A,p,k,L){
 const q=p**k,E=new Map(),vv=A.map(x=>v(x,p)),U=Array.from({length:q},(_,i)=>i).filter(i=>i%p),s=U.length;
 const inv=vv.map(([e,u])=>U.find(x=>mod(x*u,q)==1));
 for(let high=0;high<3;high++){
  const [i,j]=[0,1,2].filter(x=>x!=high);
  for(let d=0;d<L+Math.max(...vv.map(x=>x[0]));d++){
   const dif=vv.map(([e],t)=>(t==high?d:0)-e);
   for(const ui of U)for(const uh of U){
    const uj=mod(-(vv[i][1]*ui+vv[high][1]*(d>=k?0:p**d)*uh)*inv[j],q);
    if(uj%p==0)continue;
    let u=[];u[i]=U.indexOf(ui);u[j]=U.indexOf(uj);u[high]=U.indexOf(uh);
    for(let n=-Math.min(...dif);n<L-Math.max(...dif);n++){
     const e=[...new Set(u.map((x,t)=>(n+dif[t])*s+x))].sort((a,b)=>a-b);
     E.set(e.join(","),e);
    }
   }
  }
 }
 return [L*s,[...E.values()].filter(e=>e.length<3||(!E.has([e[0],e[1]].join(","))&&!E.has([e[0],e[2]].join(","))&&!E.has([e[1],e[2]].join(","))))];
}
function recurring(A,p,k,L){
 const q=p**k,vv=A.map(x=>v(x,p)),U=Array.from({length:q},(_,i)=>i).filter(i=>i%p),s=U.length;
 const [N,E0]=windowEdges(A,p,k,L),E=new Map(E0.map(e=>[e.join(","),e]));
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)
 for(let vi=0;vi<L;vi++){
  const vj=vi+vv[i][0]-vv[j][0];if(vj<0||vj>=L)continue;
  for(let u=0;u<s;u++)for(let w=0;w<s;w++)if(mod(U[u]*vv[i][1]+U[w]*vv[j][1],q)==0){
   const e=[...new Set([vi*s+u,vj*s+w])].sort((a,b)=>a-b);E.set(e.join(","),e);
  }
 }
 return [N,[...E.values()].filter(e=>e.length<3||(!E.has([e[0],e[1]].join(","))&&!E.has([e[0],e[2]].join(","))&&!E.has([e[1],e[2]].join(","))))];
}function propagate(N,E,C,limit=20e6){
 let visits=0,deletions=0;
 const K=Array(N).fill((1<<C)-1),adj=Array.from({length:N},()=>[]);
 for(const e of E)for(const i of e)adj[i].push(e.filter(j=>j!=i));
 const pop=m=>{let c=0;while(m){m&=m-1;c++}return c};
 const undo=[],queue=[];
 function del(i,m){if(!(K[i]&m))return true;if(K[i]==m)return false;undo.push([i,K[i]]);K[i]&=~m;deletions++;
  if((K[i]&(K[i]-1))==0)queue.push(i);return true;}
 function prop(){
  while(queue.length){const i=queue.pop(),m=K[i];for(const [j,k] of adj[i]){
   if(j===undefined)return false;
   if(k===undefined){if(!del(j,m))return false;}
   else if(K[j]==m){if(!del(k,m))return false;}
   else if(K[k]==m){if(!del(j,m))return false;}
  }}return true;
 }
 function rec(global){
  if(++visits>limit)return null;
  let v=-1,score=-1;
  for(let i=0;i<N;i++)if(K[i]&(K[i]-1)){
   let s=-10000*pop(K[i]);
   for(const [j,k] of adj[i]){
    const att=K[j]&K[i]&(k===undefined?-1:K[k]);
    if(att)s+=k===undefined?40:(Math.min(pop(K[j]),pop(K[k]))==1?20:5);
   }
   if(s>score||v<0){v=i;score=s;}
  }
  if(v<0)return true;
  const x=K[v],base=undo.length;
  let maskPossible=x;
  for(let r=1;r<(1<<C);r<<=1)if(maskPossible&r){
   if(!(global&r))maskPossible&=global;
   undo.push([v,x]);K[v]=r;queue.push(v);
   const p=prop()?rec(global|r):false;
   if(p!==false)return p;
   queue.length=0;while(undo.length>base){const [i,m]=undo.pop();K[i]=m;}
  }
  return false;
 }
 let ok=rec(0);
 return {ok,visits,deletions,K:ok?K.map(x=>Math.log2(x)):null};
}
function check(T){
 const C=triples(14);a.equal(C.length,1069);a.deepEqual(T.coefficients.map(x=>x[0]),C);
 let exactResidueChecks=0,padic=0,arch=0,five=0;const unresolvedFour=[],unresolvedFive=[];
 for(const [A,k,w] of T.coefficients){
  if(k===0){unresolvedFive.push(A);unresolvedFour.push(A);}
  if(k===1||k===3){for(let d=2;d<w[0];d++)a.notEqual(w[0]%d,0);a.ok(w[1]>=1&&w[2]>=1);
    a.equal(w[3].length,(w[0]-1)*w[0]**(w[1]-1)*w[2]);
    a.ok(new Set(w[3]).size<=(k===1?4:5));const n=EXACTPADIC(A,...w);a.ok(n,A);exactResidueChecks+=n;
    if(k===1)padic++;else{five++;unresolvedFour.push(A);}
  }
  if(k===2){a.ok(new Set(w[2]).size<=4);a.ok(EXACTLOG(A,...w,130),A);arch++;}
 }
 a.deepEqual(T.logarithm.map(x=>x[0]),[2,3,4,5]);
 let intervals=0;
 for(const [m,V] of T.logarithm){
  a.equal(V.length,950);V.forEach(([i,j],z)=>{a.ok(section(1050+z,1051+z,1000,i,j,m));intervals++;});
 }
 const [n,d]=[659n,500n];
 a.ok(n**5n>=2n*d**5n&&n**7n<=7n*d**7n&&n**12n+14n*d**12n<=2n*d*n**11n);
 let vertices=0,edgesN=0,nodes=0;
 for (const [mode,Rows] of [["recurring",T.recurringValuation],["ordinary",T.ordinaryValuation]]){
  for(const [p,k,L,N,M] of Rows){
   const [q,E]=(mode==="ordinary"?windowEdges:recurring)([1,14,-2],p,k,L);
   a.equal(q,N);a.equal(E.length,M);
   const r=(!E.some(e=>e.length===1))?propagate(q,E,5,170000):{ok:false,visits:0};a.equal(r.ok,false,[mode,p,k,L]);
   vertices+=q;edgesN+=E.length;nodes+=r.visits;
  }
 }
 console.log(JSON.stringify({padic,arch,five,unresolvedFour,unresolvedFive,exactResidueChecks,intervals,vertices,edgesN,nodes,localRows:[T.recurringValuation.length,T.ordinaryValuation.length]}));
}
const fn=process.argv[2];check(JSON.parse(fs.readFileSync(fn||__dirname+"/templates.json","utf8")));
