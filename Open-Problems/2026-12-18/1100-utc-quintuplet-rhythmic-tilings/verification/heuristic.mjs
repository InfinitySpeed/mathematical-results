function fact(n){let f=1n;for(let i=2;i<=n;i++)f*=BigInt(i);return f;}
function elementary(A){const E=[1n];for(const a of A){E.push(0n);for(let j=E.length-1;j>=1;j--)E[j]+=a*E[j-1];}return E;}
function add(a,b){return [a[0]*b[1]+b[0]*a[1],a[1]*b[1]];}
function estimates(n){
 const N=5*n,K=Math.floor((N-1)/4),E=[],M=[];
 for(let d=1;d<=K;d++)(d%5?E:M).push(BigInt(N-4*d));
 const cn5=fact(N)/(fact(5)*fact(N-5));
 const prior=[elementary(E.concat(M))[n]*fact(N), (fact(5)*cn5)**BigInt(n)];
 let a=elementary(E),b=elementary(M),z=[0n,1n];
 for(let g=0;5*g<b.length;g++){
  const t=n-5*g;if(t<0||t>=a.length)continue;
  const f=BigInt(n)**BigInt(t)*(fact(n)/fact(n-5))**BigInt(g);
  const W=[a[t]*b[5*g]*fact(5*g)*fact(n)**5n,fact(g)**5n*5n**BigInt(5*g)*f**5n];
  z=add(z,W);
 }
 return {n,prior:prior[0]>prior[1],new:z[0]>z[1],priorApprox:Math.exp(log(prior[0])-log(prior[1])),newApprox:Math.exp(log(z[0])-log(z[1]))};
}
function log(n){if(!n)return -Infinity;let s=n.toString();return Math.log(Number(s.slice(0,12)))+Math.log(10)*Math.max(0,s.length-12);}

const out=Array.from({length:49},(_,j)=>estimates(j+2));
if(out.find(x=>x.prior).n!==37||out.find(x=>x.new).n!==31)throw Error('threshold');
console.log(out);
