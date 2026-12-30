// Exact integer cyclotomic arithmetic, no floating-point trigonometry.
const cache=new Map();
function phi(n){if(cache.has(n))return cache.get(n);let p=Array(n+1).fill(0);p[0]=-1;p[n]=1;for(let d=1;d<n;d++)if(n%d===0){const q=phi(d),s=Array(p.length-q.length+1).fill(0);for(let k=p.length-1;k>=q.length-1;k--){const a=p[k],l=k-q.length+1;s[l]=a;if(a)for(let i=0;i<q.length;i++){p[l+i]-=a*q[i];if(!Number.isSafeInteger(p[l+i]))throw Error("overflow")}}if(p.some(Boolean))throw Error("division");p=s}cache.set(n,p);return p}
const mod=(x,n)=>(x%n+n)%n;
function actual(n){const p=phi(n),m=p.length-1;let a=Array(m).fill(0);a[0]=1;let R=[];for(let k=0;k<n;k++){R.push(a);const c=a[m-1];a=[0,...a.slice(0,-1)];if(c)for(let i=0;i<m;i++){a[i]-=c*p[i];if(!Number.isSafeInteger(a[i]))throw Error("overflow")}}if(a.join()!=R[0].join())throw Error("period");let C=R.map((v,k)=>v.map((x,i)=>x+R[mod(-k,n)][i]));let map=new Map;for(let j=0;j<n;j++){let k=C[j].join();if(!map.has(k))map.set(k,[]);map.get(k).push(j)}let out=new Set;for(let r=0;r<n;r++){let q=C[(r+1)%n].map((x,i)=>x+C[mod(r-1,n)][i]);q[0]-=2;for(let a of map.get(q.join())||[])out.add(r+","+a)}return out}
function expected(n){let out=new Set;const add=(r,a)=>out.add(mod(r,n)+","+mod(a,n));for(let r of [1,-1])for(let a of [2,-2])add(r,a);if(n%4===0)for(let r of n===4?[0,1,2,3]:[n/4,3*n/4])add(r,n/2);if(n===24)for(let r of [5,19])for(let a of [8,16])add(r,a);if(n===30)for(let r of [4,26])for(let a of [6,24])add(r,a);return out}
let total=0,pos=0;
for(let n=1;n<=800;n++){let a=actual(n),b=expected(n);if(a.size!==b.size||[...a].some(x=>!b.has(x)))throw Error(JSON.stringify({n,a:[...a],b:[...b]}));total+=n*n;pos+=a.size;if(n%100===0)console.log({n,total,pos})}
console.log("PASS");
