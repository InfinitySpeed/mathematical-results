function assert(x,m){if(!x)throw Error(m)}
function perms(n){let out=[],p=[],used=new Uint8Array(n);function f(){if(p.length===n){out.push(p.slice());return}for(let i=0;i<n;i++)if(!used[i]){used[i]=1;p.push(i);f();p.pop();used[i]=0}}f();return out}
function fact(n){let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x}
function choose(n,k){return fact(n)/(fact(k)*fact(n-k))}
function seqs(m,n){let O=[];function f(a){if(a.length===n){O.push(a.slice());return}for(let i=0;i<m;i++){a.push(i);f(a);a.pop()}}f([]);return O}
function key(a){return a.join(",")}
function ranks(a){let r=new Int32Array(a.length);a.forEach((x,i)=>r[x]=i);return r}
let points=0,orderPairs=0,gridCombos=0,checks=0,weakStates=0;
function evalA(W,n){const m=W.length,F=fact(n),P=perms(n),pidx=new Map(P.map((x,i)=>[key(x),i])),Yrank=P.map(ranks),S=seqs(m,n).map(c=>({c,ord:P.map((v,i)=>[v,i]).filter(([v])=>v.every((x,i)=>i===0||c[v[i-1]]<=c[x])).map(z=>z[1])})),out=P.map(()=>0n),mult=F*F;
for(let {c:x,ord:ox} of S)for(let {c:y,ord:oy} of S){points++;let w=1n;for(let j=0;j<n;j++)w*=BigInt(W[x[j]][y[j]]);if(!w)continue;gridCombos++;
w*=mult/BigInt(ox.length*oy.length);
for(let i of ox)for(let j of oy){orderPairs++;const pi=P[i].map(k=>Yrank[j][k]);out[pidx.get(key(pi))]+=w}}
return{out,den:BigInt(W.flat().reduce((a,b)=>a+b,0))**BigInt(n)*mult}}
function evalB(W,n){const m=W.length,F=fact(n),P=perms(n),S=seqs(m,n).filter(c=>c.every((x,i)=>!i||c[i-1]<=x)).map(c=>({c,f:Array.from({length:m},(_,i)=>fact(c.filter(x=>x===i).length)).reduce((a,b)=>a*b,1n)})),out=P.map(()=>0n),mult=F*F;
for(let t=0;t<P.length;t++)for(let {c:x,f:fx} of S)for(let {c:y,f:fy} of S){weakStates++;let w=1n;for(let j=0;j<n;j++)w*=BigInt(W[x[j]][y[P[t][j]]]);if(w)out[t]+=w*F*(mult/(fx*fy))}
return{out,den:BigInt(W.flat().reduce((a,b)=>a+b,0))**BigInt(n)*mult}}
function normalize(W){let g=0;function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}for(let x of W.flat())g=gcd(g,x);return W.map(r=>r.map(x=>x/g))}
let all=new Map();function add(W){W=normalize(W);all.set(JSON.stringify(W),W)}
for(let r=1;r<=10;r++)for(let t=0;t<=r;t++)add([[t,r-t],[r-t,t]]);
let seed=145;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
const P3=perms(3);for(let it=0;it<120;it++){let W=Array.from({length:3},()=>[0,0,0]),r=2+rand(11);for(let j=0;j<r;j++){let p=P3[rand(6)];p.forEach((x,i)=>W[i][x]++)}add(W);if(all.size>=61)break}
const results=[];for(let W of all.values()){let m=W.length,R=W[0].reduce((a,b)=>a+b,0);assert(W.every(r=>r.reduce((a,b)=>a+b,0)===R)&&Array.from({length:m},(_,i)=>W.reduce((a,r)=>a+r[i],0)).every(x=>x===R),"doubly stochastic");
for(let n=2;n<=4;n++){let A=evalA(W,n),B=evalB(W,n),{out,den}=A;assert(den===B.den&&out.every((x,i)=>x===B.out[i]),"independent distributions disagree "+JSON.stringify(W));assert(out.reduce((a,b)=>a+b,0n)===den,"normalization");let S=out.filter(x=>x>0n).length,Max=out.reduce((a,b)=>a>b?a:b),Comb=choose(n+m-1,m-1),N=BigInt(n),rows=[W,W.map((_,i)=>W.map(r=>r[i]))];
for(let V of rows){for(let k of [2,3,4]){let K=BigInt(k),a=out.reduce((s,x)=>s+x**K,0n),v=V.flat().reduce((s,x)=>s+BigInt(x)**K,0n),d=BigInt(m)*BigInt(R)**K;assert(a*d**N<=Comb**(K-1n)*v**N*den**K,"Renyi exponent "+[n,k]);checks++}
let v=BigInt(V.reduce((s,r)=>s+Math.max(...r),0));assert(Max*BigInt(m*R)**N<=Comb*v**N*den,"infinity");checks++;
let c=BigInt(V.reduce((s,r)=>s+r.filter(x=>x>0).length,0));assert(BigInt(S)*Comb*BigInt(m)**N>=c**N,"Hartley");checks++}
results.push({W,n,support:S,maxNum:Max.toString(),den:den.toString()})}}
console.log(JSON.stringify({matrices:all.size,cases:results.length,points,gridCombos,orderPairs,weakStates,checks,results}));