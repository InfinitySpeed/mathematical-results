// Node.js or standard JS, exact Gaussian-integer polynomial arithmetic.
function mono(x=0,y=0,z=0,t=0,a=1,b=0){return new Map(a||b?[[[x,y,z,t].join(","),[a,b]]]:[])}
const zero=()=>mono(0,0,0,0,0);
const X=mono(1),Y=(h=1)=>mono(0,h),Z=mono(0,0,1),T=(h=1)=>mono(0,0,0,h);
function sc(p,a,b=0){let q=zero();for(let [m,[c,d]] of p){let u=a*c-b*d,v=a*d+b*c;if(u||v)q.set(m,[u,v])}return q}
function add(p,q){let r=new Map(p);for(let [m,[a,b]] of q){let [c,d]=r.get(m)||[0,0];if(a+c||b+d)r.set(m,[a+c,b+d]);else r.delete(m)}return r}
function mul(p,q){let r=zero();for(let [m,[a,b]] of p)for(let [n,[c,d]] of q){let key=m.split(",").map((e,i)=>+e+(+n.split(",")[i])).join(",");let u=a*c-b*d,v=a*d+b*c;r=add(r,new Map([[key,[u,v]]]))}return r}
const neg=p=>sc(p,-1);
const sum=(...p)=>p.reduce(add,zero());
function matmul(A,B){return A.map((r,i)=>B[0].map((_,j)=>sum(...r.map((x,k)=>mul(x,B[k][j])))))}
function check(A,B,f){let C=matmul(A,B);for(let i=0;i<A.length;i++)for(let j=0;j<A.length;j++)if(add(C[i][j],i===j?neg(f):zero()).size)throw Error("bad product")}
function block(A,B,C,D){return A.map((r,i)=>r.concat(B[i])).concat(C.map((r,i)=>r.concat(D[i])))}
const M0=n=>Array.from({length:n},()=>Array.from({length:n},zero));
function off(U,V){return block(M0(U.length),U,V,M0(U.length))}
function I(n,p){return M0(n).map((r,i)=>r.map((q,j)=>i===j?p:q))}
function phi(n){let k=n>>1,xy=mul(X,Y()),a=[[[zero(),neg(add(mul(X,X),Y(n-2)))],[Y(),zero()]]];
for(let j=2;j<=n-2;j++){let h=j>>1; let U=[ [neg(xy),neg(Y(n-1-h))], [neg(Y(h+(j%2))),j%2?xy:X] ],V=[[X,Y(n-1-h-(j%2))],[Y(h),neg(j%2?X:xy)]];a.push(off(U,V))}
if(n%2){a.push([[sc(Y(k),0,1),neg(X)],[xy,sc(Y(k),0,-1)]],[[sc(Y(k),0,1),neg(xy)],[X,sc(Y(k),0,-1)]])}
else for(let s of [-1,1])a.push([[zero(),sum(neg(X),sc(Y(k-1),0,s))],[sum(xy,sc(Y(k),0,s)),zero()]]);
return a}
function factors(n,p){let zi=I(p.length,Z);return [zi.map((r,i)=>r.map((x,j)=>add(x,neg(p[i][j])))),zi.map((r,i)=>r.map((x,j)=>add(x,p[i][j])))]}
function ranks(n,k,p,iunit){let d=2*k;const mod=x=>(x%p+p)%p;const inv=x=>{for(let i=1;i<p;i++)if(mod(x*i)===1)return i;throw Error("inverse")};
function rref(rows){let A=rows.map(r=>r.map(mod)),piv=[];for(let c=0;c<d;c++){let a=piv.length,b=A.findIndex((r,i)=>i>=a&&r[c]);if(b<0)continue;[A[a],A[b]]=[A[b],A[a]];const s=inv(A[a][c]);A[a]=A[a].map(x=>mod(x*s));for(let i=0;i<A.length;i++)if(i!==a&&A[i][c]){const t=A[i][c];A[i]=A[i].map((x,j)=>mod(x-t*A[a][j]))}piv.push(c)}return [A.slice(0,piv.length),piv]}
function vector(q){let v=Array(d).fill(0);for(let [key,[a,b]] of q){let [x,y,z,t]=key.split(",").map(Number);if(!z&&!t&&x<2&&y<k)v[x*k+y]=mod(v[x*k+y]+a+iunit*b)}return v}
let constraints=[],max=0;
for(let F of phi(n)){let rows=[];for(let q of F.flat())for(let x=0;x<2;x++)for(let y=0;y<k;y++)rows.push(vector(mul(q,mono(x,y))));
let [B,P]=rref(rows),r=P.length;max=Math.max(max,d-r);
// A basis for the annihilator of the rowspace, used to compute intersection.
for(let c=0;c<d;c++)if(!P.includes(c)){let w=Array(d).fill(0);w[c]=1;for(let j=0;j<r;j++)w[P[j]]=mod(-B[j][c]);constraints.push(w)}
}
let inter=d-rref(constraints)[1].length;if(max!==k||inter!==k-1)throw Error("bad dimensions "+n+" "+max+" "+inter);
}
let matrixCount=0,blockCount=0,rankCount=0;
for(let n=4;n<=53;n++){let g=add(mul(mul(X,X),Y()),Y(n-1)),f=add(mul(Z,Z),g);for(let P of phi(n)){check(P,P,neg(g));let [A,B]=factors(n,P);check(A,B,f);check(B,A,f);matrixCount++}
for(let [p,i] of [[101,10],[109,33]]){ranks(n,n>>1,p,i);rankCount++}}
const f=add(mul(X,X),sc(mul(Y(),Y()),-2));
const A=[[X,sc(Y(),2)],[Y(),X]],B=[[X,sc(Y(),-2)],[neg(Y()),X]];
function blocks(A,B,f,a){let n=A.length,P=block(A,I(n,a),M0(n),B),Q=block(B,I(n,neg(a)),M0(n),A);check(P,Q,f);check(Q,P,f);blockCount++}
for(let N=1;N<=50;N++)blocks(A,B,f,T(N));
for(let n=2;n<=12;n++)for(let k=1;k<n;k++)blocks([[mono(k)]],[[mono(n-k)]],mono(n),T(k));
for(let n=4;n<=13;n++)for(let P of phi(n)){let [A,B]=factors(n,P);blocks(A,B,add(mul(Z,Z),sum(mul(mul(X,X),Y()),Y(n-1))),T(n))}
if(typeof console!=="undefined")console.log({D_cases:50,matrixCount,rankCount,blockCount});
else globalThis.result={D_cases:50,matrixCount,rankCount,blockCount};
