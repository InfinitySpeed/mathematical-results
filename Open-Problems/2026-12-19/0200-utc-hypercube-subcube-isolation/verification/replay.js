{
const pop=x=>{let k=0;while(x){x&=x-1;k++}return k};
function choose(n,k,f,s=0,a=[]){if(!k){f(a);return}for(let i=s;i<=n-k;i++){a.push(i);choose(n,k-1,f,i+1,a);a.pop()}}
function prep(n,m){const J=[];choose(n,m,a=>J.push(a.reduce((s,j)=>s|1<<j,0)));return J.map(j=>{const t=[];for(let x=j;;x=(x-1)&j){t.push(x);if(!x)break}return [j,t]})}
function proj(D,P){for(const [j,T] of P)for(const y of T){if(!D.some(x=>pop((x^y)&j)<=1))return false}return true}
function literal(D,n,m){const N=1<<n,dom=new Uint8Array(N);for(const d of D){dom[d]=1;for(let b=0;b<n;b++)dom[d^1<<b]=1}for(const [j,T] of prep(n,m)){const seen=new Set;for(let x=0;x<N;x++)if(dom[x])seen.add(x&j);if(seen.size!==T.length)return false}return true}
function count(n,m,s){let tested=0,p=0,w=null,l=0;let P=prep(n,m);choose((1<<n)-1,s-1,a=>{let D=[0,...a.map(x=>x+1)],v=proj(D,P);tested++;p+=v;if(v&&!w)w=D;if(tested<=200||tested%101===0){if(v!==literal(D,n,m))throw Error("literal");l++}});return {n,m,s,tested,p,w,l}}
const result=[count(4,4,4),count(5,4,4),count(6,4,4),count(5,4,5),count(6,4,5)]; console.log(JSON.stringify(result));
}
{
function cap(s){let T=1<<(s-1),tested=0,live=0,nodes=0,w=[];let A=[];
function good(a,b,c,d){let seen=0;for(let i=0;i<s;i++){let x=(a>>i&1)|((b>>i&1)<<1)|((c>>i&1)<<2)|((d>>i&1)<<3);seen|=(1<<x)|(1<<(x^1))|(1<<(x^2))|(1<<(x^4))|(1<<(x^8));}return seen===65535}
function dfs(j){nodes++;if(A.length>w.length)w=A.slice();for(let x=j;x<T;x++){let ok=true;n:for(let i=0;i<A.length;i++)for(let k=i+1;k<A.length;k++)for(let l=k+1;l<A.length;l++){tested++;if(!good(A[i],A[k],A[l],x)){ok=false;break n}}if(ok){A.push(x);dfs(x);A.pop()}}}dfs(0);return {s,w,tested,nodes}}
console.log(cap(4));console.log(cap(5));console.log(cap(6));
}
{
function perfect(t){let m=(1<<t)-1,n=m+1,D=[];for(let x=0;x<(1<<m);x++){let sig=0,p=0;for(let j=0;j<m;j++)if(x>>j&1){sig^=j+1;p^=1}if(!sig)D.push(x+(p<<m))}
let p=0;for(let j=0;j<n;j++){let hit=new Uint8Array(1<<m);for(const d of D){let low=(1<<j)-1,x=(d&low)|((d>>(j+1))<<j);hit[x]++;for(let b=0;b<m;b++)hit[x^1<<b]++}if(!hit.every(v=>v===1))throw Error("imperfect");p+=hit.length}
let extra=2**m/(m+1)*(1+(m+2)+(m+2)*(m+1)/2)-2**(m+2);
return {t,m,rows:D.length,p,extra}}
console.log([2,3,4].map(perfect));
}
{
function cap(s){let T=1<<(s-1),tested=0,live=0,nodes=0,w=[];let A=[];
function good(a,b,c,d){for(let y=0;y<16;y++){let ok=false;for(let i=0;i<s;i++){let miss=((a>>i^y)&1)+((b>>i^(y>>1))&1)+((c>>i^(y>>2))&1)+((d>>i^(y>>3))&1);if(miss<2){ok=true;break}}if(!ok)return false}return true}
function dfs(j){nodes++;if(A.length>w.length)w=A.slice();for(let x=j;x>=0;x--){let ok=true;n:for(let i=0;i<A.length;i++)for(let k=i+1;k<A.length;k++)for(let l=k+1;l<A.length;l++){tested++;if(!good(A[i],A[k],A[l],x)){ok=false;break n}}if(ok){A.push(x);dfs(x);A.pop()}}}dfs(T-1);return {s,w,tested,nodes}}
console.log(cap(4));console.log(cap(5));console.log(cap(6));
}
{ const must=(v)=>{if(!v)throw Error("check failed")}; for(const [n,bits,rows] of [[6,4,[0,3,5,57,62]],[8,4,Array.from({length:6},(_,i)=>[7,7,7,11,13,14,19,28].reduce((a,c,j)=>a|((c>>i&1)<<j),0))]]){must(new Set(rows).size===rows.length);for(let J=0;J<1<<n;J++){if(J.toString(2).replace(/0/g,"").length!==bits)continue;for(let y=J;;y=(y-1)&J){must(rows.some(x=>{let z=(x^y)&J;return !(z&(z-1))}));if(!y)break}}}console.log("Explicit witnesses passed");}
