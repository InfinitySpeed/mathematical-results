// Binary symplectic graph: literal clique search on residual subspaces; independent rank checks.
function parity(x){let p=0;while(x){p^=1;x&=x-1}return p}
function pair(x,y,m){let mask=(1<<m)-1;return parity(((x&mask)&(y>>>m))^((y&mask)&(x>>>m)))}
function rank(V){let piv=[];for(let w of V){let x=w;for(let p of piv)x=Math.min(x,x^p);if(x){piv.push(x);piv.sort((a,b)=>b-a)}}return piv.length}
function dot(x,y){return parity(x&y)}
function nullspace(rows,L){let R=rows.slice(),cols=[],i=0;for(let j=0;j<L;j++){let h=R.findIndex((x,q)=>q>=i&&(x&(1<<j)));if(h<0)continue;[R[h],R[i]]=[R[i],R[h]];for(let t=0;t<R.length;t++)if(t!==i&&(R[t]&(1<<j)))R[t]^=R[i];cols.push(j);i++}let V=[];for(let j=0;j<L;j++)if(!cols.includes(j)){let x=1<<j;for(let h=0;h<i;h++)if(R[h]&(1<<j))x|=1<<cols[h];V.push(x)}return V}
const bit=x=>1n<<BigInt(x-1);
let literalCases=0,subsets=0,residuals=0,rankCases=0,connectCases=0;
for(let m=1;m<=3;m++){let n=(1<<(2*m))-1,all=(1n<<BigInt(n))-1n,adj=Array(n+1).fill(0n);
for(let x=1;x<=n;x++)for(let y=1;y<=n;y++)if(pair(x,y,m))adj[x]|=bit(y);
let index=new Map(Array.from({length:n},(_,i)=>[bit(i+1),i+1])),cache=new Map();
function maxClique(R){if(cache.has(R))return cache.get(R);let best=0,P=R;function go(Q,t){if(!Q){if(t>best)best=t;return}let q=Q,cnt=0;while(q){q&=q-1n;cnt++}if(cnt+t<=best)return;while(Q){let b=Q&(-Q);Q^=b;go(Q&adj[index.get(b)],t+1);if(t+(--cnt)<=best)return}}go(R,0);cache.set(R,best);residuals++;return best}
let min=Array(2*m+3).fill(Infinity),A=[];
function test(){let R=all,D=0n;for(let v of A)D|=bit(v);for(let v of A){if(!(adj[v]&D))return;R&=~adj[v];R&=~bit(v)}subsets++;let k0=maxClique(R)+1;for(let k=Math.max(2,k0);k<=2*m+1;k++)min[k]=Math.min(min[k],A.length)}
function dfs(i,l){if(!l){test();return}for(let x=i;x<=n-l+1;x++){A.push(x);dfs(x+1,l-1);A.pop()}}
for(let d=2;d<=m+1;d++)dfs(1,d);
for(let k=2;k<=2*m+1;k++){let expect=m+2-Math.floor(k/2);if(min[k]!==expect)throw Error("literal mismatch "+m+" "+k+" "+min[k]);literalCases++}
if(maxClique(all)!==2*m+1)throw Error("global clique rank");
if(m===2){for(let S=0;S<(1<<n);S++){let count=0,t=S;while(t){t&=t-1;count++}if(count!==7)continue;let R=all&~BigInt(S),reach=R&(-R),last;do{last=reach;let Q=reach;while(Q){let b=Q&(-Q);Q^=b;reach|=adj[index.get(b)]&R}}while(reach!==last);if(reach!==R)throw Error("small cut");connectCases++}}
}
for(let m=1;m<=12;m++)for(let k=2;k<=2*m+1;k++){
let d=m+2-Math.floor(k/2),A=[1,1<<m];for(let j=1;j<=d-2;j++)A.push(1|(1<<j));if(rank(A)!==d||A.some(x=>!A.some(y=>pair(x,y,m))))throw Error("construct");
let mask=(1<<m)-1,V=nullspace(A.map(x=>((x&mask)<<m)|(x>>>m)),2*m),rows=V.map(x=>V.reduce((s,y,j)=>s|(pair(x,y,m)<<j),0)),r=rank(rows);
if(r!==2*m-2*d+2||(r&&r+1>=k))throw Error("rank formula");rankCases++;
}
const out={literalCases,subsets,residuals,rankCases,connectCases};if(typeof console!=="undefined")console.log(out);else globalThis.result=out;
