{
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
function sq(m,q){let t=Math.floor(m/q),r=m-q*t;return (q-r)*t*t+r*(t+1)*(t+1)}
function val(n,m,q,r){let N=n-2;return (2*n-1)*N+(m+1)*(N-m+1)-(n-1)*(q+r)-sq(m,q)-sq(N-m,r)}
function fast(n){let N=n-2,s=Math.sqrt(n-1),lo=n<17?1:max(1,Math.floor(N/(2*s))-4),hi=n<17?N:Math.ceil(N/(2*s))+4,best=-1,all=[];for(let q=lo;q<=hi;q++)for(let r=lo;r<=hi;r++){let a=q+1,b=N-r-1;if(a>b)continue;let x=(N-1)*(1+2/r)/(2*(1+1/q+1/r));x=min(b,max(a,Math.floor(x)));for(let m=max(a,x-2);m<=min(b,x+3);m++){let z=val(n,m,q,r);if(z>best){best=z;all=[]}if(z===best)all.push([m,q,r]);}}return [best,all]}
function slow(n){let N=n-2,best=-1,all=[];for(let m=2;m<=N-2;m++)for(let q=1;q<m;q++)for(let r=1;r<N-m;r++){let z=val(n,m,q,r);if(z>best){best=z;all=[]}if(z===best)all.push([m,q,r]);}return [best,all]}
function linear(n){let N=n-2,F=[];for(let m=2;m<=N-2;m++){let z=Infinity;for(let q=1;q<m;q++){let v=(n-1)*q+sq(m,q);if(v<z)z=v}F[m]=z}let z=0,m0=[];for(let m=2;m<=N-2;m++){let w=(2*n-1)*N+(m+1)*(N-m+1)-F[m]-F[N-m];if(w>z){z=w;m0=[]}if(w===z)m0.push(m)}return [z,m0]}
const serial=x=>x.map(z=>z.join()).sort().join(';');
let unbalanced=null,err=0,ord=[];
for(let n=6;n<=120;n++){let a=fast(n),b=slow(n);if(a[0]!==b[0]||serial(a[1])!==serial(b[1]))throw Error('triples '+n);if(!unbalanced&&a[1].every(z=>Math.abs(2*z[0]-(n-2))>1))unbalanced=[n,a];}
for(let n=121;n<=720;n++){let a=fast(n),b=linear(n);if(a[0]!==b[0]||[...new Set(a[1].map(z=>z[0]))].sort().join()!==b[1].sort().join())throw Error('linear '+n);}
for(let k=3;k<=300;k++){let n=k*k+1,N=n-2,[w]=fast(n),base=(2*n-1)*N+n*n/4-2*k*N,slack=base-w;if(slack!==(k%2?k-1:1.25))throw Error('square '+k);}
console.log({unbalanced,small:fast(6),sample:fast(97),nSquare:298});

}
{
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
function sq(m,q){let t=Math.floor(m/q),r=m-q*t;return (q-r)*t*t+r*(t+1)*(t+1)}
function val(n,m,q,r){let N=n-2;return (2*n-1)*N+(m+1)*(N-m+1)-(n-1)*(q+r)-sq(m,q)-sq(N-m,r)}
function fast(n){let N=n-2,s=Math.sqrt(n-1),lo=n<17?1:max(1,Math.floor(N/(2*s))-4),hi=n<17?N:Math.ceil(N/(2*s))+4,best=-1,all=[];for(let q=lo;q<=hi;q++)for(let r=lo;r<=hi;r++){let a=q+1,b=N-r-1;if(a>b)continue;let x=(N-1)*(1+2/r)/(2*(1+1/q+1/r));x=min(b,max(a,Math.floor(x)));for(let m=max(a,x-2);m<=min(b,x+3);m++){let z=val(n,m,q,r);if(z>best){best=z;all=[]}if(z===best)all.push([m,q,r]);}}return [best,all]}
function slow(n){let N=n-2,best=-1,all=[];for(let m=2;m<=N-2;m++)for(let q=1;q<m;q++)for(let r=1;r<N-m;r++){let z=val(n,m,q,r);if(z>best){best=z;all=[]}if(z===best)all.push([m,q,r]);}return [best,all]}
function linear(n){let N=n-2,F=[];for(let m=2;m<=N-2;m++){let z=Infinity;for(let q=1;q<m;q++){let v=(n-1)*q+sq(m,q);if(v<z)z=v}F[m]=z}let z=0,m0=[];for(let m=2;m<=N-2;m++){let w=(2*n-1)*N+(m+1)*(N-m+1)-F[m]-F[N-m];if(w>z){z=w;m0=[]}if(w===z)m0.push(m)}return [z,m0]}
function partitions(n,m=n){if(!n)return [[]];let r=[];for(let x=1;x<=Math.min(m,n);x++)for(let y of partitions(n-x,x))r.push([x,...y]);return r}
function score(n,edges){const A=Array.from({length:n},()=>[]);for(const [x,y] of edges){A[x].push(y);A[y].push(x)}let w=0,d=0;
for(let x=0;x<n;x++){const D=Array(n).fill(-1),q=[x];D[x]=0;for(let i=0;i<q.length;i++)for(let y of A[q[i]])if(D[y]<0){D[y]=D[q[i]]+1;q.push(y)}for(let y=x+1;y<n;y++){w+=D[y];d=Math.max(d,D[y])}}return [w,d]}
function build(X,Y){let E=[[0,1]],v=2;for(const [r,P] of [[0,X],[1,Y]])for(const s of P){let a=v++;E.push([r,a]);for(let i=1;i<s;i++)E.push([a,v++])}return E}
let literal=0;
for(let n=6;n<=25;n++){let w=0;for(let m=2;m<=n-4;m++)for(let X of partitions(m).filter(x=>x.at(-1)>1))for(let Y of partitions(n-m-2).filter(x=>x.at(-1)>1)){let [z,d]=score(n,build(X,Y));if(d!==5)throw Error('diam');literal++;w=Math.max(w,z)}if(w!==fast(n)[0])throw Error('literal '+n)}
console.log({literal});
}
{
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
function sq(m,q){let t=Math.floor(m/q),r=m-q*t;return (q-r)*t*t+r*(t+1)*(t+1)}
function val(n,m,q,r){let N=n-2;return (2*n-1)*N+(m+1)*(N-m+1)-(n-1)*(q+r)-sq(m,q)-sq(N-m,r)}
function fast(n){let N=n-2,s=Math.sqrt(n-1),lo=n<17?1:max(1,Math.floor(N/(2*s))-4),hi=n<17?N:Math.ceil(N/(2*s))+4,best=-1,all=[];for(let q=lo;q<=hi;q++)for(let r=lo;r<=hi;r++){let a=q+1,b=N-r-1;if(a>b)continue;let x=(N-1)*(1+2/r)/(2*(1+1/q+1/r));x=min(b,max(a,Math.floor(x)));for(let m=max(a,x-2);m<=min(b,x+3);m++){let z=val(n,m,q,r);if(z>best){best=z;all=[]}if(z===best)all.push([m,q,r]);}}return [best,all]}
function slow(n){let N=n-2,best=-1,all=[];for(let m=2;m<=N-2;m++)for(let q=1;q<m;q++)for(let r=1;r<N-m;r++){let z=val(n,m,q,r);if(z>best){best=z;all=[]}if(z===best)all.push([m,q,r]);}return [best,all]}
function linear(n){let N=n-2,F=[];for(let m=2;m<=N-2;m++){let z=Infinity;for(let q=1;q<m;q++){let v=(n-1)*q+sq(m,q);if(v<z)z=v}F[m]=z}let z=0,m0=[];for(let m=2;m<=N-2;m++){let w=(2*n-1)*N+(m+1)*(N-m+1)-F[m]-F[N-m];if(w>z){z=w;m0=[]}if(w===z)m0.push(m)}return [z,m0]}
function partitions(n,m=n){if(!n)return [[]];let r=[];for(let x=1;x<=Math.min(m,n);x++)for(let y of partitions(n-x,x))r.push([x,...y]);return r}
function score(n,edges){const A=Array.from({length:n},()=>[]);for(const [x,y] of edges){A[x].push(y);A[y].push(x)}let w=0,d=0;
for(let x=0;x<n;x++){const D=Array(n).fill(-1),q=[x];D[x]=0;for(let i=0;i<q.length;i++)for(let y of A[q[i]])if(D[y]<0){D[y]=D[q[i]]+1;q.push(y)}for(let y=x+1;y<n;y++){w+=D[y];d=Math.max(d,D[y])}}return [w,d]}
function build(X,Y){let E=[[0,1]],v=2;for(const [r,P] of [[0,X],[1,Y]])for(const s of P){let a=v++;E.push([r,a]);for(let i=1;i<s;i++)E.push([a,v++])}return E}
function exact(n,diam){let H=diam>>1,w0=Array(n+1).fill(-Infinity),p=w0.slice();w0[1]=0;
for(let h=1;h<=H;h++){let Q=Array.from({length:3},()=>Array(n).fill(-Infinity));Q[0][0]=0;
for(let m=1;m<n;m++)for(let t=1;t<=m;t++)for(let c=0;c<3;c++){let a=Q[c][m-t];if(!Number.isFinite(a))continue;
if(Number.isFinite(p[t]))Q[c][m]=Math.max(Q[c][m],a+t*(n-t)+p[t]);
if(Number.isFinite(w0[t])){let j=Math.min(2,c+1);Q[j][m]=Math.max(Q[j][m],a+t*(n-t)+w0[t]);}}
if(h===H&&diam%2===0)return Q[2][n-1];
p=Array.from({length:n+1},(_,m)=>m?Q[0][m-1]:-Infinity);w0=Array.from({length:n+1},(_,m)=>m?Math.max(Q[1][m-1],Q[2][m-1]):-Infinity);}
let z=-Infinity;for(let m=1;m<n;m++)z=Math.max(z,m*(n-m)+w0[m]+w0[n-m]);return z}
function decode(n,k){let a=Array(n-2),d=Array(n).fill(1),E=[];for(let i=0;i<n-2;i++){let x=k%n;k=Math.floor(k/n);a[i]=x;d[x]++}for(let x of a){let y=d.indexOf(1);E.push([x,y]);d[y]--;d[x]--}let v=d.flatMap((x,i)=>x===1?[i]:[]);E.push(v);return E}
let pr=0,comparisons=0;for(let n=2;n<=8;n++){let arr=Array(n).fill(-Infinity);for(let i=0;i<n**(n-2);i++){let [w,d]=score(n,decode(n,i));arr[d]=Math.max(arr[d],w);pr++;}for(let d=1;d<n;d++){if(exact(n,d)!==arr[d])throw Error('dp');comparisons++}}
for(let n=6;n<=210;n++)if(exact(n,5)!==fast(n)[0])throw Error('dp five');
console.log({pr,comparisons,five:205});
}