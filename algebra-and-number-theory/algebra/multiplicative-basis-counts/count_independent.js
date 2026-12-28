const engine=(()=>{
function fact(n){let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x}
function parts(n,a=1){if(!n)return [[]];let out=[];for(let k=a;k<=n;k++)for(let q of parts(n-k,k))out.push([k,...q]);return out}
function grp(n){return n===4?[{n,ty:0,aut:2},{n,ty:1,aut:6}]:[{n,ty:0,aut:Array.from({length:n},(_,i)=>i+1).filter(i=>{let a=i,b=n;while(b)[a,b]=[b,a%b];return a===1}).length}]}
function add(g,x,y){return g.ty?x^y:(x+y)%g.n}
function mul(g,x,k){let y=0;while(k--)y=add(g,y,x);return y}
function maps(a,b){let out=[];for(let t=0;t<b.n;t++){if(a.ty){for(let x=0;x<b.n;x++)for(let y=0;y<b.n;y++)if(!mul(b,x,2)&&!mul(b,y,2))out.push([t,add(b,t,x),add(b,t,y),add(b,t,add(b,x,y))]);}else for(let x=0;x<b.n;x++)if(!mul(b,x,a.n))out.push(Array.from({length:a.n},(_,i)=>add(b,t,mul(b,x,i))));}return out}
function posets(n,emit){let A=new Uint8Array(n),ls=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ls.push([i,j]);function go(p){if(p===ls.length){for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(A[i]>>j&1&&(A[j]&~A[i]))return;emit(A);return;}let [i,j]=ls[p];go(p+1);A[i]|=1<<j;go(p+1);A[i]^=1<<j;A[j]|=1<<i;go(p+1);A[j]^=1<<i;}go(0)}
function meets(A){let n=A.length;let pred=Array.from({length:n},(_,i)=>1<<i);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(A[i]>>j&1)pred[j]|=1<<i;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let s=pred[i]&pred[j];if(!s)continue;let ok=false;for(let k=0;k<n;k++)if(s>>k&1&&(pred[k]&s)===s)ok=true;if(!ok)return false;}return true}
function diagram(A,g){if(g.every(x=>x.n===1))return 1n;let n=g.length,P=[],F=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(A[i]>>j&1)P.push([i,j,maps(g[i],g[j])]);let z=0n;function go(p){if(p===P.length){for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(F[i][j])for(let k=0;k<n;k++)if(F[j][k])for(let x=0;x<g[i].n;x++)if(F[i][k][x]!==F[j][k][F[i][j][x]])return;z++;return;}let [i,j,M]=P[p];for(let f of M){F[i][j]=f;go(p+1);}}go(0);return z}
function count(n){let total=0n;for(let ss of parts(n)){let c={},d=1n,G=[[]];for(let s of ss){c[s]=(c[s]||0)+1;d*=fact(s);G=G.flatMap(q=>grp(s).map(g=>[...q,g]));}for(let a of Object.values(c))d*=fact(a);let mul=fact(n)/d,acc=0n;posets(ss.length,A=>{if(!meets(A))return;for(let g of G){let w=1n;for(let x of g)w*=fact(x.n-1)/BigInt(x.aut);acc+=w*diagram(A,g);}});total+=mul*acc;}return total}
return {count};
})();
for(let n=1;n<=6;n++) console.log(n,engine.count(n).toString());