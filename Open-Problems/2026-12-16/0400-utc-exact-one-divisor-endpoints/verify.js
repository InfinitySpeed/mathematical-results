'use strict';
const text=x=>console.log(JSON.stringify(x));
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},lc=(a,b)=>a/gcd(a,b)*b;
function add(M,d){let B=new Map(M);for(let [k,[a,b]] of M){let j=lc(k,BigInt(d)),[u,v]=B.get(j)||[0n,0n];B.set(j,[u-a,v+a-b])}for(let [k,[a,b]] of B)if(!a&&!b)B.delete(k);return B}
function counts(M){let L=1n;for(let k of M.keys())L=lc(L,k);let a=0n,b=0n;for(let [k,[u,v]] of M){a+=u*(L/k);b+=v*(L/k)}return [a,b,L]}
function crt(D){let A=[...D],G=[];while(A.length){let C=[A.pop()];for(let j=0;j<C.length;j++)for(let i=A.length-1;i>=0;i--)if(gcd(BigInt(A[i]),BigInt(C[j]))!==1n)C.push(...A.splice(i,1));G.push(C)}let a=1n,b=0n,L=1n;for(let C of G){let M=new Map([[1n,[1n,0n]]]);for(let d of C)M=add(M,d);let [u,v,w]=counts(M);[a,b,L]=[a*u,b*u+a*v,L*w]}return [a,b,L]}
function norm(a,b){let g=gcd(a<0n?-a:a,b);return [a/g,b/g]}
const gg=(a,b)=>{while(b)[a,b]=[b,a%b];return a}; const memo=new Map;
function comps(A){let t=[...A],G=[];while(t.length){let g=[t.pop()];for(let j=0;j<g.length;j++)for(let i=t.length-1;i>=0;i--)if(gg(g[j],t[i])>1)g.push(...t.splice(i,1));G.push(g)}return G}
function val(A){let h=A.filter(x=>x===1).length;if(h>=2)return [0n,0n,1n];A=A.filter(x=>x>1).sort((a,b)=>a-b);let key=A.join(),res=memo.get(key);if(!res){if(!A.length)res=[1n,0n,1n];else {let G=comps(A);if(G.length>1){res=[1n,0n,1n];for(let g of G){let [a,b,L]=res,[u,v,K]=val(g);res=[a*u,b*u+a*v,L*K];}}else{let scores=new Map;for(let x of A){for(let p=2;p<=x;p++)if(x%p===0){scores.set(p,(scores.get(p)||0)+1);while(x%p===0)x/=p;}}let p=[...scores].sort((a,b)=>b[1]-a[1]||a[0]-b[0])[0][0];let ae=A.map(x=>{let e=0;while(x%p===0){e++;x/=p}return [x,e]});let E=Math.max(...ae.map(t=>t[1]));let branches=Array.from({length:E+1},(_,e)=>val(ae.filter(t=>t[1]<=e).map(t=>t[0])));let K=branches.reduce((K,t)=>lc(K,t[2]),1n),a=0n,b=0n,P=BigInt(p);for(let e=0;e<=E;e++){let [u,v,w]=branches[e],num=e===E?1n:(P-1n)*P**BigInt(E-e-1);a+=u*num*(K/w);b+=v*num*(K/w)}res=[a,b,K*P**BigInt(E)];}}const q=gcd(gcd(res[0],res[1]),res[2]);res=res.map(x=>x/q);memo.set(key,res);}return h?[0n,res[0],res[2]]:res;}
const memo2=new Map;
function geo(D){D=D.slice().sort((x,y)=>x-y);let key=D.join(),z=memo2.get(key);if(z)return z;
if(!D.length)return [1n,0n,1n];if(D[1]===1)return [0n,0n,1n];
if(D[0]===1){const [a,b,L]=geo(D.slice(1));return [0n,a,L];}
let p=2;while(!D.some(d=>d%p===0))p++;
const yes=D.map(d=>d%p===0?d/p:d),no=D.filter(d=>d%p);
let [a,b,L]=geo(no),[u,v,K]=geo(yes),P=BigInt(p);
let den=lc(L,K);let out=[(P-1n)*a*(den/L)+u*(den/K),(P-1n)*b*(den/L)+v*(den/K),P*den];let k=gcd(gcd(out[0],out[1]),out[2]);out=out.map(x=>x/k);memo2.set(key,out);return out;}
const Q=10n**15n,ceil=(x,y)=>(x+y-1n)/y;
function sieve(N){let b=new Uint8Array(N+1);for(let p=2;p*p<=N;p++)if(!b[p])for(let q=p*p;q<=N;q+=p)b[q]=1;let r=[];for(let p=2;p<=N;p++)if(!b[p])r.push(p);return r}
function fast(n,m,ker,ps){
 const M=m-1,small=ps.filter(p=>p<=n);let tmp=Array.from({length:M-n},(_,i)=>n+i+1).filter(d=>{let k=d;for(let p of small)while(k%p===0)k/=p;return k===1});
 let [s,t,D]=ker(tmp),S=[norm(s,D),norm(t,D)],W=S[0],mass=[],kn=1n,kd=1n;
 for(let p0 of small){let p=BigInt(p0);kn*=p-1n;kd*=p;tmp=tmp.filter(d=>d%p0);let [u,v,K]=ker(tmp),Z=norm(kn*u,kd*K);mass.push([p0,norm(W[0]*Z[1]-Z[0]*W[1],W[1]*Z[1])]);W=Z;}
 mass.push([Infinity,W]);let pn=1n,pd=1n;let sums=mass.map(x=>[0n,1n]);
 for(let p of ps){if(p<=n)continue;if(p>M)break;let P=BigInt(p);pn*=P-1n;pd*=P;
 for(let j=0;j<mass.length;j++)if(p*mass[j][0]>M){let [a,b]=sums[j],den=p*p<=M?P:P-1n;sums[j]=norm(a*den+b,b*den);}}
 let Y=S[1];for(let j=0;j<mass.length;j++){let [a,b]=sums[j],[x,y]=mass[j][1];Y=norm(Y[0]*b*y+a*x*Y[1],Y[1]*b*y);}
 const A=norm(S[0][0]*pn,S[0][1]*pd),B=norm(Y[0]*pn,Y[1]*pd),L=lc(A[1],B[1]);return [A[0]*(L/A[1]),B[0]*(L/B[1]),L,S,mass];
}
const allp=sieve(8500000), pref=[0n];for(let p of allp)pref.push(pref.at(-1)+ceil(Q,BigInt(p-1)));
function at(x){let l=0,r=allp.length;while(l<r){let k=(l+r)>>1;if(allp[k]<=x)l=k+1;else r=k;}return l}
function sup(n,A,B,sm,tail){const [S,mass]=sm;let P=Q;for(let i=at(n),end=at(A);i<end;i++){let p=BigInt(allp[i]);P=ceil(P*(p-1n),p);}
 let v=ceil(Q*S[1][0],S[1][1]);if(tail)v+=ceil(Q*S[0][0],S[0][1]);
 for(let [d,[u,b]] of mass){let amt=pref[at(B)]-pref[at(Math.max(n,Math.floor(A/d)))];v+=ceil(u*amt,b);}
 return ceil(P*v,Q);
}function plateau(n,sm){let p=allp.slice(0,at(n)), mn=1n,md=1n;for(let t of p){mn*=BigInt(t-1);md*=BigInt(t);}let u=0n,v=1n;for(let q of p)for(let t=1;t<=n;t++)if(q*t>n&&!p.some(r=>r<q&&t%r===0)){let d=BigInt(q*t);[u,v]=norm(u*d+v,v*d);}return [[sm[0][0],norm(u*mn,v*md)],sm[1]]}const Q2=1n<<60n;
function linear(N){const sp=new Int32Array(N+1),p=[];for(let i=2;i<=N;i++){if(!sp[i]){sp[i]=i;p.push(i);}for(let a of p){if(a>sp[i]||a*i>N)break;sp[a*i]=a;}}return p}
const lp=linear(8500000);if(lp.length!==allp.length||lp.some((x,i)=>x!==allp[i]))throw Error('sieve disagreement');
const upp=[Q2], sr=[0n];for(let p of lp){const P=BigInt(p);upp.push(upp.at(-1)-upp.at(-1)/P);sr.push(sr.at(-1)+(Q2+P-2n)/(P-1n));}
function sup2(n,A,B,sm,tail){const [S,mass]=sm;let x=1n,y=1n;for(let i=0;i<at(n);i++){x*=BigInt(lp[i]);y*=BigInt(lp[i]-1);}let p=ceil(upp[at(A)]*x,y),z=ceil(S[1][0]*Q2,S[1][1]);if(tail)z+=ceil(S[0][0]*Q2,S[0][1]);for(let [d,[u,b]] of mass){let l=Math.max(n,Math.floor(A/d));z+=ceil(u*(sr[at(B)]-sr[at(l)]),b);}return ceil(p*z,Q2);}

let checks=0;
for(let n of [2,3]){const M=n===2?44:282, winner=n===2?6:8, a=n===2?13n:38n, b=n===2?30n:105n;
 for(let m=n+2;m<=M;m++){const D=Array.from({length:m-n-1},(_,i)=>i+n+1);
 const [x,y,L]=val(D),[u,v,K]=geo(D);
 if(x*K!==u*L||y*K!==v*L)throw Error('small replay');checks++;
 if((m===winner&&y*b!==a*L)||(m!==winner&&y*b>=a*L))throw Error('small peak mismatch');
 if(m<=11){let t=1n;for(let q of D)t=lc(t,BigInt(q));let s0=0n,s1=0n;for(let k=1;k<=Number(t);k++){let count=D.filter(d=>k%d===0).length;if(count===0)s0++;if(count===1)s1++;}if(s0*L!==x*t||s1*L!==y*t)throw Error('literal discrepancy');}
 if(m===M&&(x+y)*b>=a*L)throw Error('small tail');}}
text({smallChecks:checks,winners:[6,8]});
if(process.argv[2]!=='--small'){
{
const answers=[54,54,54,62,62,64,68,68,74,74], T=2000000;
const E=(n,m,ind=false)=>fast(n,m,ind?geo:val,allp);let rows=[],checks=0,mids=0,large=0;
for(let n=26;n<=35;n++){
 let pk=[],tops=[],count=0,[u,v,L]=E(n,answers[n-26]),[u2,v2,L2]=E(n,answers[n-26],true);if(v*L2!==v2*L)throw Error('peak replay');
 for(let m=n+2;m<=100;m++){let [p,q,R]=E(n,m),[p2,q2,R2]=E(n,m,true);
 if(p*R2!==p2*R||q*R2!==q2*R)throw Error('finite replay');if(q*L>v*R)throw Error('candidate');if(q*L===v*R)tops.push(m);checks++;}
 if(tops.join()!==String(answers[n-26]))throw Error('tie');let a=100,end=n*n+1,blocks=[];
 while(a<end){let [x,y,A]=E(n,a),[xx,yy,AA]=E(n,a,true);if(x*AA!==xx*A||y*AA!==yy*A)throw Error('mid start');let b=Math.min(end,Math.floor(a*1.25));for(;;){let [z,j,B]=E(n,b);if(((x+y)*B-z*A)*L<v*A*B){let [zz,jj,BB]=E(n,b,true);if(z*BB!==zz*B||j*BB!==jj*B)throw Error('mid end');blocks.push([a,b]);mids++;break}if(b===a+1)throw Error('mid-gap '+[n,a]);b=a+Math.floor((b-a)/2);}a=b;}
 let sm=E(n,end).slice(3),sm2=E(n,end,true).slice(3);if(JSON.stringify(sm,(_,s)=>typeof s==='bigint'?String(s):s)!==JSON.stringify(sm2,(_,s)=>typeof s==='bigint'?String(s):s))throw Error('smooth replay');let M=end-1,N=0,bmax=0n;while(M<T){let B=Math.min(T,Math.floor(M*1.25));let bound=sup(n,M,B,sm,false);if(sup2(n,M,B,sm,false)*L>=v*Q2)throw Error('independent block');if(bound*L>=v*Q)throw Error('long block '+[n,M,B,String(bound)]);bmax=bound>bmax?bound:bmax;M=B;N++;large++;}
 let tail=sup(n,T,T,sm,true);if(sup2(n,T,T,T>=n**3?plateau(n,sm):sm,true)*L>=v*Q2)throw Error('independent tail');if(tail*L>=v*Q)throw Error('tail '+[n,String(tail)]);
 rows.push({n,peak:v&&norm(v,L).map(String).join('/'),at:tops[0],mid:blocks.length,last:blocks.at(-1),N,bmax:String(bmax),tail:String(tail)});
}
text({checks,mids,large,rows});
}
{
const answers=[74,75,80,80,80,84,84,90,90,92,93,98,98,104,104], T=8500000;
const E=(n,m,ind=false)=>fast(n,m,ind?geo:val,allp);let rows=[],checks=0,mids=0,large=0;
for(let n=36;n<=50;n++){
 let pk=[],tops=[],count=0,[u,v,L]=E(n,answers[n-36]),[u2,v2,L2]=E(n,answers[n-36],true);if(v*L2!==v2*L)throw Error('peak replay');
 for(let m=n+2;m<=150;m++){let [p,q,R]=E(n,m),[p2,q2,R2]=E(n,m,true);
 if(p*R2!==p2*R||q*R2!==q2*R)throw Error('finite replay');if(q*L>v*R)throw Error('candidate');if(q*L===v*R)tops.push(m);checks++;}
 if(tops.join()!==String(answers[n-36]))throw Error('tie');let a=150,end=n*n+1,blocks=[];
 while(a<end){let [x,y,A]=E(n,a),[xx,yy,AA]=E(n,a,true);if(x*AA!==xx*A||y*AA!==yy*A)throw Error('mid start');let b=Math.min(end,Math.floor(a*1.25));for(;;){let [z,j,B]=E(n,b);if(((x+y)*B-z*A)*L<v*A*B){let [zz,jj,BB]=E(n,b,true);if(z*BB!==zz*B||j*BB!==jj*B)throw Error('mid end');blocks.push([a,b]);mids++;break}if(b===a+1)throw Error('mid-gap '+[n,a]);b=a+Math.floor((b-a)/2);}a=b;}
 let sm=E(n,end).slice(3),sm2=E(n,end,true).slice(3);if(JSON.stringify(sm,(_,s)=>typeof s==='bigint'?String(s):s)!==JSON.stringify(sm2,(_,s)=>typeof s==='bigint'?String(s):s))throw Error('smooth replay');let M=end-1,N=0,bmax=0n;while(M<T){let B=Math.min(T,Math.floor(M*1.25));let bound=sup(n,M,B,sm,false);if(sup2(n,M,B,sm,false)*L>=v*Q2)throw Error('independent block');if(bound*L>=v*Q)throw Error('long block '+[n,M,B,String(bound)]);bmax=bound>bmax?bound:bmax;M=B;N++;large++;}
 let tail=sup(n,T,T,plateau(n,sm),true);if(sup2(n,T,T,T>=n**3?plateau(n,sm):sm,true)*L>=v*Q2)throw Error('independent tail');if(tail*L>=v*Q)throw Error('tail '+[n,String(tail)]);
 rows.push({n,peak:v&&norm(v,L).map(String).join('/'),at:tops[0],mid:blocks.length,last:blocks.at(-1),N,bmax:String(bmax),tail:String(tail)});
}
text({checks,mids,large,rows});
}
}
