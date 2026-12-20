const lin=(B,m)=>{let r=[];function f(a){if(a.length===B.length){if(B.every((s,i)=>s.every(j=>a[j]<=a[i])))r.push(a);return}for(let x=0;x<=m;x++)f(a.concat(x))}f([]);return r};
const bands=(B,m,pyr)=>{let S=lin(B,m),le=(a,b)=>a.every((x,j)=>x<=b[j]),out=[];if(pyr){for(let l of S)for(let u of S)if(le(l,u))out.push(S.filter(x=>le(l,x)&&le(x,u)));}else for(let u of S)for(let l=0;l<=Math.min(...u);l++)out.push(S.filter(x=>x.every(y=>y>=l)&&le(x,u)));return out;};
const mul=(A,B)=>A.map(a=>B[0].map((_,j)=>a.reduce((s,x,i)=>s+x*B[i][j],0n)));
const eye=N=>Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>BigInt(i===j)));
const W=S=>S.map(a=>S.map(b=>BigInt(S.filter(c=>c.every((x,i)=>x>=a[i]&&x>=b[i])).length)));
const pow=(A,n)=>{let R=eye(A.length);while(n){if(n%2)R=mul(R,A);if((n>>=1))A=mul(A,A);}return R};
const tr=M=>M.reduce((s,a,i)=>s+a[i],0n);
const cnt=(n,m,B,pyr)=>bands(B,m,pyr).reduce((a,S)=>a+tr(pow(W(S),n)),0n);
const specs={plain:[[]],pyramid:[[],[0]],prism:[[],[],[0,1]]};
function graph(n,name){let V=Array.from({length:2*n+2},()=>[]);for(let i=0;i<n;i++){V[1+i]=[0];V[1+n+i]=[1+i,1+(i+1)%n];}V[2*n+1]=Array.from({length:n},(_,i)=>n+1+i);
if(name==='plain')return V;
if(name==='pyramid'){let C=[];for(let i=0;i<V.length;i++)for(let j=0;j<2;j++)C.push(V[i].map(k=>2*k+j).concat(j?[2*i]:[]));return C;}
let C=[[]];for(let i=1;i<V.length;i++)for(let j=0;j<3;j++){let id=3*(i-1)+1;C.push(V[i].map(k=>k===0?0:3*(k-1)+1+j).concat(j===2?[id,id+1]:[]));}return C;}
function ideals(G){let masks=[];let pre=G.map(s=>s.reduce((x,k)=>x|1n<<BigInt(k),0n));function visit(i,M){if(i===G.length){masks.push(M);return;}visit(i+1,M);if((M&pre[i])===pre[i])visit(i+1,M|(1n<<BigInt(i)));}visit(0,0n);return masks;}
function brute(n,m,k){let I=ideals(graph(n,k));if(m===0)return 1n;if(m===1)return BigInt(I.length);let ans=0n;for(let a of I)for(let b of I)if((a&b)===a)ans++;return ans;}
function char(A){let N=A.length,c=[1n],p=[0n];for(let k=1;k<=N;k++){p[k]=tr(pow(A,k));c[k]=-c.reduce((tot,ci,i)=>tot+ci*p[k-i],0n)/BigInt(k);}return c;}
function traceDP(A,N){let t=[BigInt(A.length)],M=eye(A.length);for(let n=1;n<=N;n++){M=mul(M,A);t[n]=tr(M)}return t;}

function polyMul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;}
function detPoly(A){let N=A.length,R=Array(N+1).fill(0n);
function visit(P,u,sign){if(P.length===N){for(let j=0;j<u.length;j++)R[j]+=sign*u[j];return;}
let i=P.length;for(let j=0;j<N;j++)if(!P.includes(j))visit(P.concat(j),polyMul(u,j===i?[-A[i][j],1n]:[-A[i][j]]),P.filter(k=>k>j).length%2?-sign:sign);}
visit([],[1n],1n);return R.reverse();}
function signPositive(factors){let P=101,f=x=>((x%P)+P)%P,pow=(a,k)=>{let r=1;while(k){if(k%2)r=f(r*a);a=f(a*a);k>>=1;}return r;};
function trim(a){while(a.length&&a.at(-1)===0)a.pop();return a;}
function gcd(A,B){let a=trim(A.map(f)),b=trim(B.map(f));while(b.length){let c=a.slice();while(c.length>=b.length){let d=c.length-b.length,co=f(c.at(-1)*pow(b.at(-1),99));for(let j=0;j<b.length;j++)c[d+j]=f(c[d+j]-co*b[j]);trim(c);}[a,b]=[b,c];}return a.length===1;}
let C=factors.reduce(polyMul,[1n]).map(Number);return gcd(C,C.slice(1).map((v,j)=>v*(j+1)));}
function go(){let scales=0;for(let k of Object.keys(specs))for(let n=3;n<=5;n++)for(let m=0;m<=(n===3?2:1);m++){if(cnt(n,m,specs[k],k==='pyramid')!==brute(n,m,k))throw Error('ideals');scales++;}
const min=k=>Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>BigInt(1+Math.min(i,j))));
let T2=min(2),T3=min(3),W5=W(lin(specs.prism,1));let checks=0,windows=0;
for(let A of [T2,T3,W5])if(String(detPoly(A))!==String(char(A)))throw Error('char');
for(let k of Object.keys(specs))for(let m=0;m<=2;m++)for(let S of bands(specs[k],m,k==='pyramid')){let L=S.map(a=>S.map(b=>BigInt(a.every((x,j)=>x<=b[j]))));if(String(W(S))!==String(mul(L,L[0].map((_,i)=>L.map(a=>a[i])))))throw Error('Gram');windows++;}
for(let n=3;n<=16;n++){let p=3n+2n*tr(pow(T2,n))+tr(pow(T3,n));let r=2n+tr(pow(T2,n))+2n*tr(pow(T3,n))+tr(pow(W5,n));if(p!==cnt(n,1,specs.pyramid,true)||r!==cnt(n,1,specs.prism,false))throw Error('thin');checks+=2;}
let factors=[[-1n,1n],[1n,-3n,1n],[-1n,5n,-6n,1n],[1n,-10n,23n,-13n,1n]];
if(!signPositive(factors))throw Error('not squarefree');
if(String(polyMul(factors[0],factors[3]).reverse())!==String(char(W5)))throw Error('factor');
let logs=0;for(let k of Object.keys(specs))for(let m=1;m<=2;m++){let a=Array.from({length:9},(_,i)=>cnt(i+2,m,specs[k],k==='pyramid'));for(let i=1;i<a.length-1;i++){if(a[i]*a[i]>=a[i-1]*a[i+1])throw Error('logconvex');logs++;}}
return {ideal_oracles:scales,gram_windows:windows,closed_slice_controls:checks,strict_logconvex_controls:logs,determinants:3,squarefree_mod_101:true,triangular_prism:[0,1,2].map(m=>String(cnt(3,m,specs.prism,false)))};}
console.log(JSON.stringify(go(),null,2));
