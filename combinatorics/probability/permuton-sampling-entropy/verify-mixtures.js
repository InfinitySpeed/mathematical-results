function assert(x,m){if(!x)throw Error(m)}
function perms(n){let out=[],p=[],used=new Uint8Array(n);function f(){if(p.length===n){out.push(p.slice());return}for(let i=0;i<n;i++)if(!used[i]){used[i]=1;p.push(i);f();p.pop();used[i]=0}}f();return out}
function fact(n){let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x}
function choose(n,k){return fact(n)/(fact(k)*fact(n-k))}
function key(a){return a.join(",")}
let scalarOrders=0,rankPairs=0,compatible=0,checks=0;
function evalScalar(n,k,P,idx){const z=n+k,out=P.map(()=>0n),p=[],used=new Uint8Array(z);
function rec(){if(p.length===z){scalarOrders++;let X=[],Y=[];for(let v of p){if(v<n){X.push(v);if(v>=k)Y.push(v)}else Y.push(v-n)}let yr=[];Y.forEach((x,i)=>yr[x]=i);out[idx.get(key(X.map(x=>yr[x]))) ]++;return}for(let i=0;i<z;i++)if(!used[i]){used[i]=1;p.push(i);rec();p.pop();used[i]=0}}rec();return out}
function evalGap(n,k,P,idx){let out=P.map(()=>0n);const data=P.map(p=>{let g=[0],a=[];for(let x of p){if(x>=k){a.push(x);g.push(0)}else g[g.length-1]++}const yr=[];p.forEach((x,i)=>yr[x]=i);return{p,g,a:key(a),yr}});
for(let X of data)for(let Y of data){rankPairs++;if(X.a!==Y.a)continue;compatible++;let w=1n;for(let i=0;i<X.g.length;i++)w*=choose(X.g[i]+Y.g[i],X.g[i]);out[idx.get(key(X.p.map(x=>Y.yr[x])))]+=w}
return out}
let rows=[],mixtures=0;for(let n=2;n<=5;n++){const P=perms(n),idx=new Map(P.map((x,i)=>[key(x),i])),data=[];for(let k=0;k<=n;k++){let A=evalGap(n,k,P,idx);assert(A.reduce((a,b)=>a+b,0n)===fact(n+k),"scalar normalization");if(n+k<=9){let B=evalScalar(n,k,P,idx);assert(A.every((x,i)=>x===B[i]),"scalar discrepancy "+[n,k])}data.push(A)}
for(let v=2;v<=9;v++)for(let t=1;t<v;t++){mixtures++;let V=BigInt(v),T=BigInt(t),N=BigInt(n),den=fact(2*n)*V**N,out=P.map(()=>0n);for(let k=0;k<=n;k++){let w=choose(n,k)*T**BigInt(k)*(V-T)**BigInt(n-k)*fact(2*n)/fact(n+k);for(let i=0;i<P.length;i++)out[i]+=w*data[k][i]}
assert(out.reduce((a,b)=>a+b,0n)===den,"mixture normalization");let max=out.reduce((a,b)=>a>b?a:b);assert(max*V**N>=den*(V-T)**N,"diagonal lower");assert(out.every(x=>x>0n),"full support");checks+=2;
for(let m=2;m<=6;m++){const M=BigInt(m),B=choose(n+m-1,m-1),D=V*M,large=(V-T)*M+T;
assert(max*D**N<=den*B*large**N,"mixture min bound");checks++;
for(let a=2;a<=4;a++){let A=BigInt(a),val=out.reduce((s,x)=>s+x**A,0n),marg=large**A+(M-1n)*T**A;assert(val*D**(A*N)<=B**(A-1n)*marg**N*den**A,"mixture power bound");checks++}}
rows.push({n,t,v,max:max.toString(),den:den.toString()})}}
console.log(JSON.stringify({scalarOrders,rankPairs,compatible,mixtures,checks,rows}));