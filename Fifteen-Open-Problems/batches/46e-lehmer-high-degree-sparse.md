# H81–H100: exact enumeration of twenty sparse reciprocal slices

For m=28,…,36 and 1≤a<m, consider
    P(x)=x^(2m)+1+ε(x^a+x^(2m−a))+c x^m
with the patterns below and with exponent gcd one. Thus degrees range from 56 through 72, and only the stated five-or-fewer-term families are tested. Nonprimitive exponent patterns are deliberately omitted (root lifting preserves measure). The sign representatives use P(x)↦P(−x), preserving the measure: type 0 has m even, a odd, ε=+1; type 1 has m odd, a even, c>0, ε=±1; type 2 has m and a odd, ε=+1, c may have either sign. Every row is a separate finite polynomial family, not a separate algorithm or a count of individual polynomials as hypotheses.

**Result:** 1,111 exact candidates; 115 products of cyclotomic factors and 996 polynomials proved to have M>5/4. No unknowns. These are restricted coefficient/exponent slices **above** the known exhaustive even-degree comparison of [Mossinghoff–Rhin–Wu](https://doi.org/10.1080/10586458.2008.10128872), not a claim of exhaustive coverage in those higher degrees or that these sparse classes were not studied before. Lehmer's known example is about 1.176280818; 5/4 for this selected family is not a new lower bound on the general conjecture.

| Hypothesis | Type | ε | c | Candidates | Exact outcome |
|---|---:|---:|---:|---:|---|
| H81 | 0 | 1 | -3 | 64 | 64 strictly above 5/4 |
| H82 | 0 | 1 | -2 | 64 | 64 strictly above 5/4 |
| H83 | 0 | 1 | -1 | 64 | 64 strictly above 5/4 |
| H84 | 0 | 1 | 0 | 64 | 64 cyclotomic products |
| H85 | 0 | 1 | 1 | 64 | 64 strictly above 5/4 |
| H86 | 0 | 1 | 2 | 64 | 64 strictly above 5/4 |
| H87 | 0 | 1 | 3 | 64 | 64 strictly above 5/4 |
| H88 | 1 | -1 | 1 | 51 | 51 strictly above 5/4 |
| H89 | 1 | 1 | 1 | 51 | 51 strictly above 5/4 |
| H90 | 1 | -1 | 2 | 51 | 51 strictly above 5/4 |
| H91 | 1 | 1 | 2 | 51 | 51 strictly above 5/4 |
| H92 | 1 | -1 | 3 | 51 | 51 strictly above 5/4 |
| H93 | 1 | 1 | 3 | 51 | 51 strictly above 5/4 |
| H94 | 2 | 1 | -3 | 51 | 51 strictly above 5/4 |
| H95 | 2 | 1 | -2 | 51 | 51 strictly above 5/4 |
| H96 | 2 | 1 | -1 | 51 | 51 strictly above 5/4 |
| H97 | 2 | 1 | 0 | 51 | 51 cyclotomic products |
| H98 | 2 | 1 | 1 | 51 | 51 strictly above 5/4 |
| H99 | 2 | 1 | 2 | 51 | 51 strictly above 5/4 |
| H100 | 2 | 1 | 3 | 51 | 51 strictly above 5/4 |

## Certificate and adaptive thresholds

For a monic polynomial P of degree n with roots α_i and Mahler measure M, every coefficient satisfies |[x^j]P|≤binomial(n,j) M, by applying the triangle inequality to the elementary symmetric polynomial, each product bounded by M. The Graeffe transform of P(x)=E(x²)+xO(x²) is (−1)^n(E(y)²−yO(y)²), with roots α_i² and measure M². Consequently after k squarings any coefficient strictly larger in magnitude than floor(binomial(n,j)(5/4)^(2^k)) proves M>5/4. All comparisons use BigInt integer arithmetic. Cyclotomic factor removal preserves measure, and a constant residue certifies M=1. The factor bank is complete for degree at most 72 by φ(q)²≥q/2: in the prime-power product all factors φ(p^e)²/p^e≥1 except p=2,e=1, whose factor is 1/2.

Initial threshold 1.176281 classified every row. At 1.24, ten allowed squarings suffice for all rows, while a trial at 1.25 initially left 40 noncyclotomic cases unclassified at that depth. Increasing the exact Graeffe depth to thirteen suffices for all 996 at 1.25. The two c=0 subfamilies can alternatively be certified identically by (x^a+1)(x^(2m−a)+1). A failure to reject at shallow depth was not treated as a counterexample.

```js
function sparse320(Rnum,Rden) {
 const N=72, maxOrder=2*N*N,maxRounds=13;
 const leh=[1n,1n,0n,-1n,-1n,-1n,-1n,-1n,0n,1n,1n], abs=x=>x<0n?-x:x;
 const gcd=(a,b)=>{while(b){let c=a%b;a=b;b=c}return a};
 const ph=Array.from({length:maxOrder+1},(_,i)=>i),mu=Array(maxOrder+1).fill(1);
 for(let p=2;p<=maxOrder;p++)if(ph[p]===p){
   for(let j=p;j<=maxOrder;j+=p){ph[j]-=ph[j]/p;mu[j]=-mu[j];}
   for(let j=p*p;j<=maxOrder;j+=p*p)mu[j]=0;
 }
 const cyclo=[];
 for(let q=1;q<=maxOrder;q++)if(ph[q]<=N){
   let d0=ph[q],a=Array(d0+1).fill(0n);a[0]=1n;
   for(let d=1;d<=d0;d++)if(!(q%d)){
    if(mu[q/d]===1)for(let j=d0;j>=d;j--)a[j]-=a[j-d];
    if(mu[q/d]===-1)for(let j=d;j<=d0;j++)a[j]+=a[j-d];
   }
   if(a[d0]===-1n)a=a.map(x=>-x);
   if(a[d0]!==1n)throw Error(`cyclotomic ${q} coefficient error`);
   cyclo.push([q,a]);
 }
 cyclo.sort((a,b)=>a[1].length-b[1].length||a[0]-b[0]);
 function div(P,Q){const a=P.slice(),n=Q.length-1,d=a.length-Q.length, out=Array(d+1).fill(0n);
 for(let j=d;j>=0;j--){let c=a[j+n];if(!c)continue;out[j]=c;for(let i=0;i<n;i++)if(Q[i])a[i+j]-=c*Q[i];}
 return a.slice(0,n).some(Boolean)?null:out;
 }
 function strip(P){let pro=[];for(let [q,F] of cyclo){if(F.length>P.length)break;let D;while(F.length<=P.length&&(D=div(P,F))){P=D;pro.push(q);}}return {P,pro};}
 function graeffe(P){const n=P.length-1,out=Array(n+1).fill(0n),ss=[[],[]];
 for(let i=0;i<=n;i++)if(P[i])ss[i&1].push([i>>1,P[i]]);
 for(let parity=0;parity<2;parity++){let k=(n+parity)&1?-1n:1n,L=ss[parity];
 for(let i=0;i<L.length;i++)for(let j=i;j<L.length;j++)out[L[i][0]+L[j][0]+parity]+=L[i][1]*L[j][1]*k*(i===j?1n:2n);}
 if(out[n]!==1n)throw Error("Nonmonic Graeffe");return out;
 }
 const thresholds=Array(N+1).fill(null), rr=[Rnum],dd=[Rden];for(let j=1;j<=maxRounds;j++){rr[j]=rr[j-1]**2n;dd[j]=dd[j-1]**2n;}
 function getThresh(n){
  if(thresholds[n])return thresholds[n];const c=[1n];for(let j=1;j<=n;j++)c[j]=c[j-1]*BigInt(n-j+1)/BigInt(j);
  return thresholds[n]=rr.map((r,i)=>c.map(x=>x*r/dd[i]));
 }
 function passes(P,kmax){let th=getThresh(P.length-1);
  for(let k=0;k<=kmax;k++){
   let l=th[k];if(P.some((v,i)=>abs(v)>l[i]))return k;
   if(k<kmax)P=graeffe(P);
  }return -1;
 }
 const tests=[];
 for(let c=-3;c<=3;c++)tests.push({type:0,sgn:1,c});
 for(let c=1;c<=3;c++)for(let sgn of [-1,1])tests.push({type:1,sgn,c});
 for(let c=-3;c<=3;c++)tests.push({type:2,sgn:1,c});
 const output=[];
 for(let t of tests){
   let cand=0,rej=0,kron=0,le=0,U=[],depth={};
   for(let m=28;m<=36;m++)for(let a=1;a<m;a++){
    if((t.type===0&&(m%2||a%2===0))||(t.type===1&&(m%2===0||a%2))||(t.type===2&&(m%2===0||a%2===0)))continue;
    if(gcd(gcd(2*m,a),t.c?m:2*m)!==1)continue;
    cand++;let P=Array(2*m+1).fill(0n);P[0]=P[2*m]=1n;P[a]=P[2*m-a]=BigInt(t.sgn);P[m]=BigInt(t.c);
    let st=passes(P,4);if(st>=0){rej++;depth[st]=(depth[st]||0)+1;continue;}
    const D=strip(P);if(D.P.length===1){kron++;continue;}
    if(D.P.length===leh.length){
      if(D.P.every((x,j)=>x===leh[j])||D.P.every((x,j)=>x===leh[j]*(j%2?-1n:1n))){le++;continue;}
    }
    st=passes(D.P,maxRounds);if(st>=0){rej++;depth[st]=(depth[st]||0)+1;continue;}
    U.push({m,a,factors:D.pro,core:D.P.map(String)});
   }
   output.push({...t,cand,rej,kron,le,U,depth});
 }
 return {minDegree:56,maxDegree:72,cyclo:cyclo.length,output};
}
const r=sparse320(5n,4n), totals=r.output.reduce((z,x)=>[z[0]+x.cand,z[1]+x.rej,z[2]+x.kron,z[3]+x.le,z[4]+x.U.length],[0,0,0,0,0]);
if(r.output.length!==20||JSON.stringify(totals)!==JSON.stringify([1111,996,115,0,0]))throw Error("replay discrepancy");
console.log({totals,tests:r.output});
```
