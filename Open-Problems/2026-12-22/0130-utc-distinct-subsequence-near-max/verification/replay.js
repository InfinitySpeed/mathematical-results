console.log(JSON.stringify((()=>{
const F=[0n,1n]; for(let j=2;j<252;j++) F.push(F[j-1]+F[j-2]); const f=i=>i<0?(i===-1?1n:-1n):F[i];
let checked=0,eq=0,band=0,literal=0,words=0;
for(let n=7;n<=150;n++){
 const d0=F[n-1]+F[n-6];
 for(let i=1;i<n;i++)for(let j=1;i+j<n;j++){
  const h=n-i-j,d=F[i+j]*F[h]+F[i]*(F[j]*F[h+1]+f(j-2)*F[h]);
  if(d<d0||(d===d0)!==(j===2&&(i===2||h===2)))throw Error('pair extremum '+[n,i,j,h,d,d0]);
  checked++;eq+=+(d===d0);
 }
 const t=Array.from({length:Math.floor(n/2)},(_,i)=>F[i+1]*F[n-1-i]);
 if(new Set(t.map(String)).size!==t.length)throw Error('multiplicity');
}
for(let n=7;n<=19;n++){
 const S=new Map(),d0=F[n-1]+F[n-6];
 function loop(w,z,o,nr,prior){
  if(w.length===n){
   const f0=F[n+3]-z-o;words++;
   if(f0<=d0){let a=S.get(f0)||[0, new Set()];a[0]++;a[1].add(nr);S.set(f0,a);}
   if(n<=10){
    let A=new Set(['']);
    for(let i=0;i<n;i++){let b=w[i];for(let q of Array.from(A))A.add(q+b);}
    if(BigInt(A.size)!==z+o-1n)throw Error('literal');
    literal++;
   }
   return;
  }
  loop(w+'0',z+o,o,nr+(prior==='0'), '0');
  loop(w+'1',z,z+o,nr+(prior==='1'), '1');
 }
 loop('0',2n,1n,0,'0'); // other first letter is exactly the complement
 if(S.size!==Math.floor(n/2)+2||S.get(d0)[0]!==2)throw Error('window shape');
 for(let i=1;i<n;i++)if(!S.has(F[i]*F[n-i]))throw Error('single missing');
 for(let [d,[c,r]]of S)if(d<d0&&r.has(2)||d===d0&&(!r.has(2)||r.size>1))throw Error('window rigidity');
 band+=S.size;
}
let spectral=0;const g=(a,b)=>{if(a===0n)return Math.sign(Number(b)); if(b===0n||a>0n&&b>0n||a<0n&&b<0n)return Math.sign(Number(a));const s=2n*b+a, d=5n*a*a-s*s; if(a>0n)return s>=0n?1:d>0n?1:-1;return s<=0n?-1:d>0n?-1:1;};
const mul=([a,b],[c,d])=>[a*d+b*c+a*c,b*d+a*c];
const sub=([a,b],[c,d])=>[a-c,b-d];const pow=[[0n,1n]];for(let i=1;i<45;i++)pow[i]=mul(pow[i-1],[1n,0n]);
for(let k=0;k<=36;k++)for(let i=1;i<=29;i++)for(let j=1;j<=i;j++){
 let a=BigInt(i),b=BigInt(j),u=a+b,v=b;
 for(let h=0;h<k;h++)[u,v]=[u+v,u];u+=v;
 const lhs=mul(pow[5],[u,v]),rhs=mul(mul(pow[k+2],[a,b]),[5n,2n]);let diff=sub(rhs,lhs);if(g(...diff)<0)throw Error('golden ratio '+[k,i,j,diff]);
 spectral++;
}
return {checked,eq,band,literal,words,spectral};
})()));
