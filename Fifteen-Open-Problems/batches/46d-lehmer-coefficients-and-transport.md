# Lehmer H61–H80: coefficient bounds, polynomial transport, exact special-family tests

Current benchmark: [Mossinghoff–Rhin–Wu, Minimal Mahler Measures](https://doi.org/10.1080/10586458.2008.10128872) determined the minima for each even degree through 54. [Smyth](https://doi.org/10.1112/blms/3.2.169) bounds nonreciprocal irreducibles by the plastic constant. The following 20 distinct propositions include analytic sanity tests, elementary deductions and known identities. They are neither twenty original results nor an improvement to this benchmark. There was no new exhaustive search above degree 54 in this lane.

| ID | Distinct proposition | Exact resolution |
|---|---|---|
| H61 | A nonmonic integral polynomial might beat Lehmer after taking primitive part. | Impossible for the primitive part if its leading coefficient still has modulus ≥2: M≥abs(leading coefficient) directly. Normalizing sign is allowed; dividing by the leading coefficient can change integrality. |
| H62 | A primitive monic irreducible nonunit can beat Lehmer. | Impossible: with nonzero constant term of modulus ≥2, M≥product of root moduli=abs(constant)≥2. The only irreducible with zero constant is X. |
| H63 | Mixing factors can create a smaller nontrivial M than all nontrivial factors. | Impossible by multiplicativity and M(F)≥1 for every nonzero integral factor. Multiplying by any cyclotomic factor or a monomial preserves M; genuine multiple noncyclotomic factors do not improve the smaller one. |
| H64 | Reciprocalization can decrease M without leaving the same integer coefficients. | False for F F*: reversal F*(x)=x^nF(1/x), on the unit circle, gives M(F*)=M(F) by changing t→−t, so M(FF*)=M(F)^2, and the product is reducible in nontrivial degree. |
| H65 | A genuinely irreducible reciprocal odd-degree example is possible above degree 1. | No: F(−1)=(−1)^n F(−1), hence x+1 divides; tested 315 integer coefficient arrays. |
| H66 | A monic antireciprocal candidate can avoid x−1, or x+1 in even degree. | No: F(1)=−F(1) always, and F(−1)=−F(−1) in even degree. Checked 315 arrays. |
| H67 | Testing the signs F(X) and F(−X) separately may reveal lower measure. | No: substitution preserves unit-circle Haar measure; also exact Graeffe(F)=Graeffe(F(−X)) up to sign normalization. In even degree the normalized substitution preserves reciprocity. Checked 315 even-degree arrays. |
| H68 | Degree inflation F(X^m) can reveal a smaller measure. | No: the map z→z^m preserves Haar measure, or each original root's m new roots contribute exactly the same total positive log. Checked 1,260 substitution identities; not a new exclusion of general polynomials in the inflated degree. |
| H69 | Root squaring preserves irreducibility for noncyclotomic reciprocal monic units. | False. x^4−4x²+1 is irreducible: no rational zero, and paired monic integer quadratic factors have constants both +1 or both −1, vanishing cubic terms force opposite linear terms ±a; the x² coefficient would require a²=6 or a²=2. This polynomial has an outer root. Squaring roots yields (x²−4x+1)² by exact expansion. |
| H70 | Squared-root norm transports M exactly. | Yes: define G by G(X²)=(-1)^n F(X)F(−X), then G is integral with squared roots and squared leading coefficient, so M(G)=M(F)^2. In particular iterated powers of two give exact certificates even if irreducibility is lost. |
| H71 | A single amplified coefficient can prove M above a rational threshold without numerical roots. | Yes: Vieta gives abs(g_j)≤binomial(n,j) M(G), term by term. For G the 15th Graeffe iterate of Lehmer's polynomial, exact integer exponent comparison proves M>1176/1000; this is a replay of a known root, not a frontier comparison. |
| H72 | An amplified squared coefficient norm can rigorously bound M from above. | Yes: Jensen's inequality for log applied to abs(G)^2, plus Parseval, gives Landau's inequality M(G)^2≤sum g_j². The same 15 iterations prove M(Lehmer)<1177/1000; largest coefficient 7,679 bits. The two certificate directions are independent inequalities. |
| H73 | A single root-of-unity resultant supplies an unconditional fixed gap from 1. | False for the elementary bound considered. For a monic degree-n polynomial, abs(Res(F,X^m−1)) = product abs(1−α_i^m) ≤ 2^n M(F)^m. A nonzero integer resultant therefore gives only M≥2^(−n/m)<1. Checked the exact m=2 formula G(1)=F(1)F(−1) in 315 even-degree arrays. The limitation concerns this bound, not all information in resultants. |
| H74 | Reciprocal monic integral trinomials X^(2m)+a X^m+1 can beat Lehmer. | No. By H68 reduce to X²+aX+1. For abs(a)≤2, roots are on the unit circle; otherwise M=(abs(a)+sqrt(a²−4))/2≥(3+sqrt(5))/2. Checked 1,610 coefficient parametrizations; this is one family. |
| H75 | The opposite-end-constant family X^(2m)+a X^m−1 can beat Lehmer. | No. It is cyclotomic at a=0, otherwise quadratic formula and substitution give minimum (1+sqrt(5))/2. This tests a different signed family that cannot be normalized into H74 by reversal or scalar. Checked exact quadratic discriminants a=−80…80. |
| H76 | Totally positive monic reciprocal degree 2m (no root 1) can have bounded M independent of degree. | No. Factor into reciprocal pairs r_i,1/r_i with r_i>1. P(1) integer nonzero gives product (2cosh(log r_i)−2)≥1. The function log(2cosh s−2)=2log(2sinh(s/2)) has second derivative −1/(2sinh²(s/2))<0. Jensen gives 2cosh((log M)/m)−2≥1, so M≥((3+sqrt(5))/2)^m. This rederives a known Schinzel-scale bound in the specified class, and (X²−3X+1)^m attains equality without irreducibility. |
| H77 | A mix of positive and negative real roots removes all exponential gap. | False within monic reciprocal polynomials excluding ±1. Square roots via H70 to invoke H76, so M≥((1+sqrt(5))/2)^m for original degree 2m. H76–H77 replay 361 exact degree-four product examples for evaluation and norm identities; examples need not be irreducible. |
| H78 | A reciprocal monic polynomial without root 1 and with all roots in cos(arg α)≥3/4 might have M<2. | Impossible. Pair α=r e^(iθ) with α^(−1) and take r≥1. The modulus of (1−α)(1−α^(−1)) is r+r^(−1)−2cosθ. If M<2, then each r<2 and contributes a factor <1. Multiplying contradicts the nonzero integer abs(F(1))≥1. Checked boundary algebra on 66 rational points r=1,1.1,…,2 and sample cone cosines. The sector is restrictive and excludes the classic candidate; not a general phase inequality. |
| H79 | The k-fold multiplicative compound exactly amplifies M by the binomial exponent. | False except no cancellation cases. The monic compound has roots all k-subset products; log M(C_k)≤binomial(n−1,k−1) log M(F) by positive-part subadditivity. If both root moduli above and below 1 occur and 2≤k≤n, one mixed subset forces strict inequality (positive and negative exponents cancel). Checked exact log-exponent profiles via integers. |
| H80 | The next-to-full multiplicative compound can lower M of a monic integral unit. | No: its roots are all total root product divided by α_i; the total product has modulus 1. Since log moduli sum to zero, sum of positive log moduli equals absolute sum of negative log moduli, hence M(C_(n−1))=M(F). This is an exact complementary-index identity stronger than the bound in H79. Checked compound formulas on 27 integer exponent profiles. |

Classical references beyond baseline: [Landau/Parseval and factor coefficients, verified factorization exposition](https://link.springer.com/article/10.1007/s10817-019-09526-y); [Rhin, totally positive integers and Schinzel's earlier bounds](https://www.impan.pl/shop/en/publication/transaction/download/product/87614). This is an exact proof-and-replay ledger, with many known baseline checks. Finite tests are not claimed as proofs of universal statements, and several analytic rows rely solely on their proof rather than exhaustive testing.

Node-compatible single replay (prepend const text = console.log;). Its integer-polynomial syntax is ascending coefficients, and BigInt powers avoid floating-point comparisons.

```js
const t=P=>{while(P.length>1&&P.at(-1)===0n)P.pop();return P;};
const mul=(A,B)=>{const C=Array(A.length+B.length-1).fill(0n);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]+=A[i]*B[j];return t(C);};
const sign=P=>P.map((x,i)=>i%2?-x:x), g=P=>{const C=mul(P,sign(P));if(C.some((x,i)=>i%2&&x))throw Error("odd");return C.filter((x,i)=>i%2===0).map(x=>P.length%2===0?-x:x);};
const evalP=(P,x)=>P.reduceRight((s,c)=>s*x+c,0n);
const sub=(P,m)=>{const Q=Array((P.length-1)*m+1).fill(0n);P.forEach((v,i)=>Q[i*m]=v);return Q;};
const eq=(a,b)=>a.join()===b.join(); const A=P=>P.map(BigInt);const abs=x=>x<0n?-x:x; const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const Leh=A([1,1,0,-1,-1,-1,-1,-1,0,1,1]);
let Q=Leh;for(let i=0;i<15;i++)Q=g(Q);const m=32768n,N=Q.reduce((a,b)=>a+b*b,0n);
const lower=Q.some((z,i)=>{let c=1n,n=BigInt(Q.length-1);for(let k=1n;k<=BigInt(i);k++)c=c*(n-k+1n)/k;return abs(z)*1000n**m>c*1176n**m;});
const upper=N*1000n**(2n*m)<1177n**(2n*m);if(!lower||!upper)throw "Lehmer threshold";
const z=A([1,0,-4,0,1]);if(!eq(g(z),mul(A([1,-4,1]),A([1,-4,1]))))throw "factor";
for(let a=-4;a<=4;a++)for(let b=-3;b<=3;b++)for(let c=-2;c<=2;c++){
 const P=A([1,a,b,c,b,a,1]),R=[...P].reverse(),S=sign(P); if(!eq(R,P)||!eq([...S].reverse(),S)||!eq(g(S),g(P))||evalP(g(P),1n)!==evalP(P,1n)*evalP(P,-1n))throw "sym";
 for(let j=1;j<=4;j++){const C=sub(P,j);if(!eq([...C].reverse(),C)||evalP(C,1n)!==evalP(P,1n))throw "composition";}
 const O=A([1,a,b,b,a,1]);const K=A([-1,a,0,-a,1]);if(evalP(O,-1n)||evalP(K,-1n)||evalP(K,1n))throw "divisibility";
}
let signedCycles=0,clusterC=0,coneGrid=0,totallyReal=0;
for(let a=-80;a<=80;a++){const b=Math.abs(a),U=A([1,a,1]),V=A([-1,a,1]);const s=BigInt(b);if(b>=3&&!(s*s-4n>=0n&&s>=3n))throw "recip";if(b>=1&&!(s*s+4n>=5n))throw "nonrecip";for(let j=1;j<=10;j++){const T=sub(U,j);if(T.length!==2*j+1||T[j]!==BigInt(a))throw "trinomial";}signedCycles++;}
for(let k=2n;k<=20n;k++)for(let j=2n;j<=20n;j++){const u=k+1n,v=j+1n;const P=mul([1n,-u,1n],[1n,-v,1n]);if(abs(evalP(P,1n))!==(u-2n)*(v-2n))throw "positive real";const R=mul([1n,-u,1n],[1n,v,1n]);if(abs(evalP(g(R),1n))!==abs(evalP(R,1n)*evalP(R,-1n)))throw "all real";totallyReal++;}
for(let a=10n;a<=20n;a++)for(let k=15n;k<=20n;k++){if(a<20n && !(2n*a*a-50n*a+200n<0n))throw "cone";coneGrid++;}
let count=0;for(let n=3;n<=8;n++)for(let k=1;k<n;k++){const es=Array.from({length:n},(_,i)=>i===0?-(n-1):1);let sum=0,p=0,all=[];for(let s=0;s<1<<n;s++){let bits=0,e=0;for(let i=0;i<n;i++)if(s>>i&1){bits++;e+=es[i];}if(bits===k){sum+=Math.max(0,e);p+=es.reduce((z,x,i)=>z+((s>>i&1)&&x>0?x:0),0);all.push(e);}}if(sum>p||k>1&&k<n&&sum===p)throw "compound";if(k===n-1&&sum!==n-1)throw "dual compound";count++;}
const drop=[2n,0n,0n,0n,1n];if(evalP(drop,0n)!==2n||g(drop).at(-1)!==1n)throw "nonunit";
text({lower,upper,graeffeHeightBits:Q.map(abs).reduce((a,b)=>a>b?a:b).toString(2).length,recipArrays:315,substitutions:1260,trinomials:1610,signedCycles,totallyReal,coneGrid,compoundProfiles:count});
```
