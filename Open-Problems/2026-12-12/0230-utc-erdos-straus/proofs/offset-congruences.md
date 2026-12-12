# Four iterations

If n>r is prime and coprime to r, r≡3 mod 4, n≡1 mod 24, and x=(n+r)/4 is divisible by s, put b=nx. Then 4/n−1/x=r/b and gcd(r,b)=1. For i=0,1,2 and j=1,2 let d=n^i x^j/s. It is a positive integer dividing b². If d≡−b mod r, then b²/d≡−b mod r as well. Thus y=(d+b)/r and z=(b²/d+b)/r are positive integers and yield the identity (ry−b)(rz−b)=b². Testing d≡−b is exactly a unit residue predicate modulo lcm(24,4sr); predicates are reduced to least period and deduplicated.

1. Choose 16 distinct unsplit monomial predicates (s=1).
2. Add 16 further distinct predicates that split off s=2 or 3 from x. This changes the admissible unit congruences, not the sample seed.
3. Add 16 further residue identities splitting s=4 or 5. For each of the 48, verify exact positive integer denominators and cleared identity on every hit in one bank of primes; report distinct union, not the sum of hits.
4. Two analytic checks. **A finite menu of the selected templates covers all primes p≡1 mod 24: false.** If n≡1 mod L where L is a common multiple of every predicate modulus, then in (Z/r)* we have x≡4⁻¹, and d/b≡4^(1−j)/s. For d/b to equal −1 requires r|1+s4^(j−1); impossible for r≥23 and s≤5, as this integer is at most 21. Dirichlet gives infinitely many such primes exceeding the cutoff. **All denominators are distinct for an admitted prime above cutoff: proved.** y,z>b/r>x since n>r and d,b²/d>0. If y=z then d=b, contradicting d≡−b mod r, gcd(r,b)=1 and r>2.

These are finite-template proofs plus a method obstruction. No claim is made that the uncovered primes are insoluble, unusual relative to prior sieves, or unresolved by the above computational verification.

```js
function estr50(){
const gcd=(a,b)=>{while(b){let c=a%b;a=b;b=c}return a},lcm=(a,b)=>a/gcd(a,b)*b;
const prime=Array(150001).fill(true);prime[0]=prime[1]=false;for(let i=2;i*i<prime.length;i++)if(prime[i])for(let j=i*i;j<prime.length;j+=i)prime[j]=false;
const P=Array.from({length:prime.length},(_,i)=>i).filter(i=>i>200&&prime[i]&&i%24===1);
let records=[],seen=new Set(),covered=new Set();
for(let stage=1;stage<=3;stage++){
 let count=0;
 const ss=[[1],[2,3],[4,5]][stage-1];
 for(let r=23;r<=163&&count<16;r+=4)for(let s of ss)for(let [i,j] of [[1,2],[0,2],[2,2],[0,1],[2,1],[1,1]]){
  if(gcd(r,s)!==1||count>=16)continue;
  const L=lcm(24,4*s*r),R=[];
  const ok=n=>{if(n%24!==1||gcd(n,L)>1||(n+r)%(4*s)!==0)return false;const x=(n+r)/(4*s);
    const xm=(s*x)%r,d=(n%r)**i*x%r*(j===1?1:xm)%r;
    return (d+(n%r)*xm)%r===0;};
  for(let n=1;n<L;n+=24)if(ok(n))R.push(n);
  if(!R.length)continue;
  let m=L;for(let d=24;d<L;d+=24)if(L%d===0){const t=new Set(R.map(a=>a%d));if(t.size*L/d===R.length){m=d;break;}}
  const red=[...new Set(R.map(a=>a%m))].sort((a,b)=>a-b),key=m+"|"+red.join(",");if(seen.has(key))continue;seen.add(key);
  let num=0,newN=0;
  for(let n of P)if(red.includes(n%m)){
    let x=BigInt((n+r)/4),b=BigInt(n)*x,d=BigInt(n)**BigInt(i)*x**BigInt(j)/BigInt(s),R=BigInt(r);
    if(b*b%d||(d+b)%R!==0n)throw Error("bad congruence");
    let y=(d+b)/R,z=(b*b/d+b)/R;
    if(!(x<y&&x<z&&y!==z&&4n*x*y*z===BigInt(n)*(x*y+x*z+y*z)))throw Error("bad sum");
    num++;if(!covered.has(n)){newN++;covered.add(n);}
  }
  records.push({stage,r,s,i,j,m,red,num,newN});count++;
 }
 if(count!==16)throw Error("need 16 templates "+stage+" got "+count);
}
return {records,primes:P.length,union:covered.size};
}
const r=estr50();if(r.records.length!==48||r.primes!==1688||r.union!==1370)throw Error("unexpected replay");
console.log(r);
```
