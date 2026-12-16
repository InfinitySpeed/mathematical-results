const A=(x,s)=>{if(!x)throw Error(s||'check')};
function poset(n,E){let M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j));for(const [i,j] of E)M[i][j]=true;for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(M[i][k])for(let j=0;j<n;j++)if(M[k][j])M[i][j]=true;return M;}
const point=[[true]], segJoin=poset(4,[[0,1],[0,2],[1,3],[2,3]]), segProd=poset(3,[[0,2],[1,2]]), pointJoin=poset(2,[[0,1]]), bool3=poset(8,Array.from({length:8},(_,x)=>[1,2,4].filter(b=>!(x&b)).map(b=>[x,x|b])).flat());
function maps(R,t){
 let n=R.length,out=[];
 function rec(V,i){if(i===n){out.push(V.slice());return;} let lo=0,hi=t;for(let j=0;j<i;j++){if(R[j][i])lo=Math.max(lo,V[j]);if(R[i][j])hi=Math.min(hi,V[j]);}
 for(let k=lo;k<=hi;k++){V.push(k);rec(V,i+1);V.pop();}}
 rec([],0);return out;
}
const le=(a,b)=>a.every((x,j)=>x<=b[j]);
function matrices(R,t,kind){
 const L=maps(R,t),n=R.length,V=[];
 for(let i=0;i<L.length;i++)for(let j=0;j<L.length;j++){
  const l=L[i],u=L[j];if((kind==='product'&&!l.every(x=>x===l[0]))||!le(l,u))continue;
  const S=L.filter(x=>le(l,x)&&le(x,u));
  const M=S.map(a=>S.map(b=>BigInt(S.filter(z=>le(a,z)&&le(b,z)).length)));V.push(M);
 }
 return V;
}
function mul(A,B){const n=A.length,C=Array.from({length:n},()=>Array(n).fill(0n));for(let i=0;i<n;i++)for(let k=0;k<n;k++)if(A[i][k])for(let j=0;j<n;j++)C[i][j]+=A[i][k]*B[k][j];return C;}
function tr(A){return A.reduce((s,v,i)=>s+v[i],0n)}
function counts(R,t,kind,N){const V=matrices(R,t,kind),z=Array(N+1).fill(0n);
 for(let K of V){let M=K;for(let n=1;n<=N;n++){z[n]+=tr(M);if(n<N)M=mul(M,K);}}return z;}
function Full(n,R,kind){
 const h=R.length,F=(2*n+(kind==='join'?2:1))*h+(kind==='join'?0:1),E=[];
 const arc=(a,b)=>{for(let i=0;i<h;i++)E.push([a*h+i,b*h+i]);};
 for(let a=0;a<2*n;a+=2){arc(a,a+1);arc((a+2)%(2*n),a+1);}
 for(let a=0;a<2*n+(kind==='join'?2:1);a++)for(let i=0;i<h;i++)for(let j=0;j<h;j++)if(i!==j&&R[i][j])E.push([a*h+i,a*h+j]);
 for(let a=1;a<2*n;a+=2)arc(a,2*n);
 if(kind==='join'){for(let a=0;a<2*n;a+=2)arc(2*n+1,a);}
 else for(let a=0;a<2*n;a+=2)for(let i=0;i<h;i++)E.push([F-1,a*h+i]);
 return poset(F,E);
}
function literal(M,t,cap){
 const N=M.length;let S=0n,J=0,pre=[];
 const rank=M.map((_,i)=>M.reduce((c,row,j)=>c+(i!==j&&row[i]),0));
 const O=Array.from({length:N},(_,i)=>i).sort((a,b)=>rank[a]-rank[b]||a-b);
 for(let d=0;d<N;d++){pre[d]=[];for(let j=0;j<d;j++)if(M[O[j]][O[d]])pre[d].push(j);}
 const x=Array(N).fill(0);
 function rec(i){if(++J>cap)return;if(i===N){S++;return;}
 let l=0;for(let j of pre[i])l=Math.max(l,x[j]);for(let a=l;a<=t;a++){x[i]=a;rec(i+1);if(J>cap)return;}}
 rec(0);return [S,J<=cap,J];
}
let checked=0, capped=0, look={},logconv=0;
for(const [name,R,kind] of [['crown',point,'join'],['polygonPyramid',pointJoin,'join'],['polygonPrism',segProd,'product'],['doublePyramid',segJoin,'join'],['cubeCross',bool3,'join']]){
 look[name]=[];
 for(let t=0;t<=(name==='cubeCross'?1:3);t++){
  let z=counts(R,t,kind,8);
  for(let n=2;n<8;n++){A(z[n]**2n<=z[n-1]*z[n+1]);logconv++;}
  look[name].push(z[3].toString());
  if(t<=2)for(let n=3;n<=(name==='cubeCross'?3:5);n++){
   let [d,ok]=literal(Full(n,R,kind),t,4500000);
   if(ok){A(z[n]===d,name+' '+n+' '+t);checked++;}else capped++;
  }
 }
}
function char(d,max){
 let A=[1n],B=[1n];if(d===0)return A;
 for(let j=1;j<=d;j++){
   let z=Array(Math.min(j,max)+1).fill(0n);for(let i=0;i<z.length;i++){
    z[i]=(j===d?1n:2n)*(A[i]??0n)-(A[i-1]??0n)-(j===1?0n:B[i]??0n);}
   [A,B]=[z,A];
 }return A;
}
function traceP(d,max){let c=char(d,max),f=[0n];for(let n=1;n<=max;n++){
 let s=-BigInt(n)*(c[n]??0n);for(let i=1;i<n&&i<c.length;i++)s-=c[i]*f[n-i];f.push(s);}return f;}
function scaledPoly(val){
 let d=val.length-1,delta=val.slice(),p=[1n],P=Array(d+1).fill(0n),fac=1n,F=1n;
 for(let i=2;i<=d;i++)F*=BigInt(i);
 for(let k=0;k<=d;k++){
  for(let j=0;j<p.length;j++)P[j]+=p[j]*(F/fac)*delta[0];
  delta=delta.slice(1).map((u,i)=>u-delta[i]);
  let q=Array(p.length+1).fill(0n);p.forEach((v,i)=>{q[i]-=BigInt(k)*v;q[i+1]+=v});p=q;fac*=BigInt(k+1);
 }return {P,F};
}
const max=44,D=2*max+2,K=Array.from({length:D+1},(_,i)=>traceP(i+1,max));let signs={},first=[];
for(let n=3;n<=max;n++){
 let E=Array.from({length:2*n+3},(_,m)=>{let z=0n;for(let j=0;j<=m;j++)z+=BigInt(m+1-j)*K[j][n];return z;});
 if(n<=8)for(let t=0;t<=3;t++)A(counts(point,t,'join',n)[n]===E[t]);
 const {P,F}=scaledPoly(E);A(P[0]===F&&P.at(-1)>0n);
 const neg=P.flatMap((x,k)=>x<0n?[k]:[]);if(neg.length)first.push([n,neg]);signs[n]=P[1]<0n?-1:P[1]>0n?1:0;
}
console.log(JSON.stringify({checked,capped,logconv,look,first,signs}));
