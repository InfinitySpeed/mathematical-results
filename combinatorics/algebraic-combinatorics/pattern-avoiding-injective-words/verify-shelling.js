function* lex(n){let a=[],used=0;function* rec(){if(a.length===n){yield a.slice();return}for(let x=1;x<=n;x++)if(!(used>>x&1)){// incremental final-position pattern check: 3,1,4,2
let bad=false;for(let k=2;k<a.length&&!bad;k++)if(a[k]>x)for(let i=0;i<k-1&&!bad;i++)if(x<a[i]&&a[i]<a[k])for(let j=i+1;j<k;j++)if(a[j]<x){bad=true;break}
if(bad)continue;used|=1<<x;a.push(x);yield* rec();a.pop();used^=1<<x}}
yield*rec()}
function replay(n){let seen=new Set,full=(1<<n)-1,facets=0,checks=0,h=Array(n+1).fill(0);
function key(a,mask){let z=0;for(let i=0;i<n;i++)if(mask>>i&1)z=z*(n+1)+a[i];return z}
for(let a of lex(n)){let B=0;facets++;for(let i=0;i<n;i++)if(seen.has(key(a,full^(1<<i))))B|=1<<i;let b=0;for(let i=0;i<n;i++)b+=B>>i&1;h[b]++;
for(let m=0;m<=full;m++){let k=key(a,m),old=seen.has(k),expected=(m&B)!==B;if(old!==expected)throw Error(JSON.stringify({a,m,B,old,expected}));seen.add(k);checks++}
}
return {n,facets,checks,faces:seen.size,h}}

for(let n=1;n<=9;n++)console.log(JSON.stringify(replay(n)));