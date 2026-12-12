# Lehmer H21–H40: reciprocal resultant filters

This is exactly ten general hypotheses and ten indexed exact modular filters, not twenty claims of mathematical novelty or new Mahler records. Classical background: Mossinghoff, Rhin and Wu, [Minimal Mahler Measures](https://doi.org/10.1080/10586458.2008.10128872), determine the minimum for each fixed even degree through 54. Our tests are on deliberately restricted banks and do not improve that result, settle Lehmer, or assert conditional norm budgets are consequences of small Mahler measure.

Let P(x)=x^d Q(x+x^{-1})∈Z[x] be monic reciprocal of degree 2d, with Q monic integer of degree d. Write Φ_m for the cyclotomic polynomial, Ψ_m for the monic minimal polynomial of ζ+ζ^{-1} for primitive m-th ζ, m>2; equivalently Φ_m=x^{φ(m)/2} Ψ_m(x+x^{-1}). Put R_m=Res(Φ_m,P) and T_m=Res(Ψ_m,Q). If p is prime, ν_p(0)=∞. The resultants used are integer exact determinants, not approximate root evaluations.

## Ten general tested hypotheses

1. **H21: reciprocal norm square.** R_m=T_m² for m>2. Pair ζ and ζ^{-1}; their powers ζ^d and ζ^{-d} cancel. This also proves R_m≥0. 3,640 integer checks.
2. **H22: cyclic resultant square class.** Res(x^m−1,P)=P(1) P(−1)^[2 divides m]·(∏_{r|m,r>2}T_r)², by cyclotomic factorization. It constrains the sign and square class of any nonzero cyclic resultant. 4,368 exact checks.
3. **H23: prime residue degree divisibility.** For p∤m, m>2 and T_m≠0, put f=min{k≥1:p^k≡±1 mod m}. Each irreducible factor of Ψ_m mod p has degree f, since Frobenius acts on primitive m-th roots modulo inversion. Factor Ψ_m over Z_p by Hensel into distinct unramified factors. Each norm contribution to ν_p(T_m) is a multiple of f; hence ν_p(R_m) is a multiple of 2f. 3,624 nonzero exact checks.
4. **H24: sharp high-ramification valuation formula.** For any monic integer P and p∤m, let e=φ(p^k). If e>deg P then ν_p(R_{mp^k})=Σ_ξ s_ξ, where ξ ranges over distinct primitive m-th roots modulo p and s_ξ is its multiplicity in P mod p. This is deg gcd(P mod p,(Φ_m mod p)^(deg P)), *not* the ordinary squarefree gcd degree. Over an unramified extension containing ξ choose η primitive of order p^k; v_p(η−1)=1/e. Expand P(ξ(1+u)) around u=0. The coefficient at s_ξ is a unit, earlier coefficients have valuation≥1, and every later term has strictly greater valuation than s_ξ/e. Since s_ξ/e<1 the minimum is unique. Summing s_ξ/e over the e choices of η for each ξ proves the identity. 117 tower checks.
5. **H25: truncated lower bound at any ramification.** Without e>deg P, the same expansion proves ν_p(R_{mp^k})≥Σ_ξ min(s_ξ,e)=deg gcd(P mod p,(Φ_m mod p)^e): all terms have valuation at least min(s_ξ/e,1). At low e equality is false in general; e.g., p=2 and m=k=1 for irreducible P=x²+6x+1, the bound is 1 and ν_2(P(−1))=2. 117 low-tower checks, including 5 strict finite cases and 11 zero resultants in the bank.
6. **H26: exact support criterion.** Mod p, R_{mp^k}≡R_m^e since Φ_{mp^k}≡Φ_m^e mod p. This follows by reducing the identity Φ_{mp^k}(x)=Φ_m(x^{p^k})/Φ_m(x^{p^{k−1}}) and using Frobenius. Thus p divides the tower resultant iff it divides R_m, even substantially below the stable regime. 117 low-tower exact comparisons.
7. **H27: reciprocal trace halves the sufficient ramification threshold.** For m>2 and p∤m, e>d suffices for ν_p(R_{mp^k})=2 deg gcd(Q mod p,(Ψ_m mod p)^d). In the trace coordinate the displacement from ξ+ξ^{-1} to ξη+(ξη)^{-1} equals (η−1)(ξ−ξ^{-1}/η), and the parenthesized factor is a unit since primitive ξ mod p cannot equal ±1. The H24 argument then applies at degree d to Q, and each trace occurs for two opposite primitive ξ. For m=1,2 the derivative degenerates and this same shortcut is not valid. 650 exact checks with e=8 and 2d≥8 (the strict full-degree threshold did not apply).
8. **H28: discriminant square class.** Disc(P)=Q(2)Q(−2)Disc(Q)^2=(-1)^d P(1)P(−1)Disc(Q)^2. Factor P over roots y_i of Q as ∏(x²−y_ix+1). The internal discriminants are y_i²−4; mutual resultants are (y_i−y_j)^2, later squared when taking the product discriminant. 364 exact checks.
9. **H29: fast sufficient rational irreducibility test.** If Q is irreducible over Q and Q(2)Q(−2) is not a square in Q, P is irreducible: a quadratic root over K=Q(y) splits precisely if y²−4 is a square in K, which would give square norm Q(2)Q(−2). This is only sufficient. For example Q=y²+4y+6 is irreducible and has square norm 36, but P=x⁴+4x³+8x²+4x+1 is irreducible. It has no linear factor as P(±1)≠0; two monic integral quadratic factors need equal constants ±1. Constants +1 force a trace factorization; constants −1 would give opposite x³/x coefficients, contradiction here. On the bank, 151 certified by combining irreducibility of Q mod a prime in {2,3,5} and nonsquare norm; 113 of these also certified by direct irreducibility of P mod one of those same primes (38 extra relative only to that direct finite-prime test).
10. **H30: exact cheap stop by real exterior root.** For rational B>1 and T=B+B^{−1}, if Q(T)<0 or (−1)^dQ(−T)<0, the monic polynomial has a real root y>T or y<−T, by its limiting sign at the appropriate infinity. The corresponding quadratic contributes a root with absolute value >B to M(P); no floating-point needed. Negative tests are inconclusive. For B=1177/1000 on all 9,840 monic reciprocal polynomials of half-degree d=1..8 with nonleading palindromic coefficients in {−1,0,1}, exactly 4,472 safely rejected. The Lehmer polynomial itself was retained by this filter; this is not a near-minimal Mahler claim.

## Ten concrete tested algebraic filters (H31–H40)

The following ten conditions concern distinct cyclotomic residue algebras. For the first nine, the listed irreducible polynomial divides Q modulo p iff p divides T_m. For H40 either of the two factors suffices. If T_m≠0 and a match occurs, the numerical resultants satisfy |R_m|≥p^(2f) with every positive p-adic exponent a multiple of 2f. Consequently, a particular search imposing an independent norm budget |R_m|<p^(2f) can reject these modular matches (zero resultants are cyclotomic-factor cases). This does **not** show such budgets follow from M(P)<M(Lehmer). The irreducibility/factor shape follows from the uniform Frobenius degree in H23 or direct small-field factoring. Each was checked on all 364 trace inputs.

| ID | (m,p) | Ψ_m mod p (or factors) | f | bound if nonzero divisible | observed nonzero divisible |
|---|---|---|---:|---:|---:|
|H31|(5,2)|y²+y+1|2|16|86|
|H32|(7,2)|y³+y²+1|3|64|40|
|H33|(8,3)|y²+1|2|81|40|
|H34|(9,2)|y³+y+1|3|64|40|
|H35|(10,3)|y²−y−1|2|81|32|
|H36|(12,5)|y²−3|2|625|12|
|H37|(15,2)|y⁴+y³+1|4|256|16|
|H38|(16,3)|y⁴+2y²+2|4|6561|4|
|H39|(20,3)|y⁴+y²+2|4|6561|4|
|H40|(24,5)|(y²+y+1)(y²−y+1)|2|625|40|

## Exact replay and counts

Main bank: all 363 monic trace-coordinate polynomials of degree 1–5 with the lower coefficients in {−1,0,1}, plus the original Lehmer trace. In this bank H30 rejects none; the separate reciprocal-coordinate bank above is what tests H30's actual use. Outputs (trace valuations as opposed to squared resultants in the cut histograms): {"bank":364,"result":{"H21":3640,"H22":4368,"H23":3624,"H24":117,"H25":117,"H25strict":5,"H25zero":11,"H25example":{"m":1,"P":["1","0","2","0","1"],"lo":2,"trunc":1},"H26":117,"H27":650,"H28":364,"H29":151,"H29direct":113,"H30":0,"cuts":[{"m":5,"p":2,"tested":364,"zero":8,"positive":86,"exponents":{"2":72,"4":14}},{"m":7,"p":2,"tested":364,"zero":0,"positive":40,"exponents":{"3":36,"6":4}},{"m":8,"p":3,"tested":364,"zero":0,"positive":40,"exponents":{"2":40}},{"m":9,"p":2,"tested":364,"zero":0,"positive":40,"exponents":{"3":34,"6":6}},{"m":10,"p":3,"tested":364,"zero":8,"positive":32,"exponents":{"2":32}},{"m":12,"p":5,"tested":364,"zero":0,"positive":12,"exponents":{"2":12}},{"m":15,"p":2,"tested":364,"zero":0,"positive":16,"exponents":{"4":13,"8":3}},{"m":16,"p":3,"tested":364,"zero":0,"positive":4,"exponents":{"4":4}},{"m":20,"p":3,"tested":364,"zero":0,"positive":4,"exponents":{"4":4}},{"m":24,"p":5,"tested":364,"zero":0,"positive":40,"exponents":{"2":34,"4":6}}]}}. Separate H30 replay counts: {"out":[{"d":1,"n":3,"cuts":0,"p":0,"neg":0,"both":0},{"d":2,"n":9,"cuts":2,"p":1,"neg":1,"both":0},{"d":3,"n":27,"cuts":10,"p":5,"neg":5,"both":0},{"d":4,"n":81,"cuts":33,"p":18,"neg":18,"both":3},{"d":5,"n":243,"cuts":107,"p":60,"neg":60,"both":13},{"d":6,"n":729,"cuts":333,"p":182,"neg":182,"both":31},{"d":7,"n":2187,"cuts":992,"p":549,"neg":549,"both":106},{"d":8,"n":6561,"cuts":2995,"p":1636,"neg":1636,"both":277}],"LehmerRejected":false}.

```js
function algebra(){
const clean=a=>{while(a.length>1&&a.at(-1)===0n)a.pop();return a;};const add=(a,b)=>clean(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n)));
const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return clean(c);};
const neg=a=>a.map(x=>-x), mon=n=>Array(n).fill(0n).concat(1n);
function div(a,b){const r=a.slice(),q=Array(Math.max(1,a.length-b.length+1)).fill(0n);for(let i=r.length-1;i>=b.length-1;i--){const k=i-b.length+1,z=r[i]/b.at(-1);q[k]=z;for(let j=0;j<b.length;j++)r[j+k]-=z*b[j];}return [clean(q),clean(r)];}
const C=new Map;function phi(n){if(C.has(n))return C.get(n);let p=mon(n);p[0]=-1n;for(let d=1;d<n;d++)if(n%d===0){const [x,r]=div(p,phi(d));if(r.some(Boolean))throw Error('phi');p=x;}C.set(n,p);return p;}
function trace(f){const d=(f.length-1)/2;let s0=[2n],s1=[0n,1n],Q=[f[d]];for(let j=1;j<=d;j++){Q=add(Q,s1.map(x=>x*f[d+j]));const s2=add([0n,...s1],neg(s0));s0=s1;s1=s2;}return Q;}
function lift(q){const d=q.length-1;let p=[0n],r=[1n];for(let i=0;i<=d;i++){p=add(p,[...Array(d-i).fill(0n),...r.map(z=>z*q[i])]);r=mul(r,[1n,0n,1n]);}return p;}
function det(M){const A=M.map(r=>r.slice());let a=1n,s=1n;for(let i=0;i<A.length-1;i++){let j=i;while(j<A.length&&!A[j][i])j++;if(j===A.length)return 0n;if(j!==i){[A[j],A[i]]=[A[i],A[j]];s=-s;}const v=A[i][i];for(let j=i+1;j<A.length;j++)for(let k=i+1;k<A.length;k++)A[j][k]=(A[j][k]*v-A[j][i]*A[i][k])/a;a=v;}return s*A.at(-1).at(-1);}
function res(f,g){const n=g.length-1;if(n===0)return g[0]**BigInt(f.length-1);let x=div(f,g)[1],M=[];for(let j=0;j<n;j++){M.push(Array.from({length:n},(_,i)=>x[i]??0n));x=div([0n,...x],g)[1];}return det(M);}
function val(x,p){if(!x)return Infinity;let n=0;while(x%p===0n){x/=p;n++;}return n;}
function modDegree(f,g,p){let M=a=>clean(a.map(x=>(x%p+p)%p));let A=M(f),B=M(g);while(B.some(Boolean)){const r=A.slice();let inv=1n;while(B.at(-1)*inv%p!==1n)inv++;for(let k=r.length-1;k>=B.length-1;k--){const d=k-B.length+1,t=r[k]*inv%p;for(let j=0;j<B.length;j++)r[d+j]=(r[d+j]-t*B[j])%p;}A=B;B=M(r);}return A.length-1;}
return {phi,trace,lift,res,val,modDegree,mul,add,mon,div,clean};}
function run(algebra){
const {phi,trace,lift,res,val,modDegree,mul}=algebra(), pairs=[[5,2],[7,2],[8,3],[9,2],[10,3],[12,5],[15,2],[16,3],[20,3],[24,5]];
const bank=[];for(let d=1;d<=5;d++)for(let n=0;n<3**d;n++){let z=n,Q=[];for(let i=0;i<d;i++){Q.push(BigInt(z%3-1));z=(z/3)|0;}Q.push(1n);bank.push(Q);}
bank.push(trace([1n,1n,0n,-1n,-1n,-1n,-1n,-1n,0n,1n,1n]));
const result={H21:0,H22:0,H23:0,H24:0,H25:0,H25strict:0,H25zero:0,H25example:null,H26:0,H27:0,H28:0,H29:0,H29direct:0,H30:0,
cuts:pairs.map(([m,p])=>({m,p,tested:0,zero:0,positive:0,exponents:{}}))};
const f=(x,n,p)=>{let r=1n;for(let i=0;i<n;i++)r=r*x%p;return r;};
const ev=(P,x)=>P.reduceRight((s,c)=>s*x+c,0n);
const pow=(P,exp)=>{let r=[1n];while(exp--)r=mul(r,P);return r;};
const sq=(x)=>{if(x<0n)return false;let r=0n;while(r*r<x)r++;return r*r===x;};
const modIr=(P,p)=>{const d=P.length-1,z=BigInt(p);for(let a=1;2*a<=d;a++)for(let i=0;i<p**a;i++){let b=i,Q=[];for(let j=0;j<a;j++){Q.push(BigInt(b%p));b=(b/p)|0;}Q.push(1n);if(modDegree(P,Q,z)===a)return false;}return true;};
const der=P=>P.slice(1).map((x,i)=>x*BigInt(i+1));
const disc=P=>res(der(P),P)*(((P.length-1)*(P.length-2)/2)%2?-1n:1n);
const U=1177n**2n+1000n**2n,V=1177n*1000n;
const hom=(Q,u,v)=>Q.reduce((s,x,i)=>s+x*u**BigInt(i)*v**BigInt(Q.length-1-i),0n);
for(const Q of bank){const d=Q.length-1,P=lift(Q), A=ev(P,1n),B=ev(P,-1n);const Disc=disc(P), D=disc(Q),Z=ev(Q,2n)*ev(Q,-2n);if(Disc!==Z*D**2n)throw Error('disc');result.H28++;
for(const m of [1,2,3,4,5,6,7,8,9,10,11,12]){const L=Array(m+1).fill(0n);L[0]=-1n;L[m]=1n;let C=1n;for(let v=3;v<=m;v++)if(m%v===0)C*=res(Q,trace(phi(v)));if(res(P,L)!==A*(m%2?1n:B)*C**2n)throw Error('cyclic');result.H22++;}
for(let k=0;k<pairs.length;k++){const [m,p]=pairs[k],R=trace(phi(m)),r=res(Q,R),Rfull=res(P,phi(m)),q=BigInt(p);if(Rfull!==r*r)throw Error('square');result.H21++;
const K=result.cuts[k];K.tested++;if(!r)K.zero++;else{let x=p%m,t=1;while(x!==1&&x!==m-1){t++;x=x*p%m;}const v=val(r,q);if(v%t)throw Error('residue degree');result.H23++;if(v>0){K.positive++;K.exponents[v]=(K.exponents[v]??0)+1;}}}
if(d<=3)for(const m of [1,3,5]){
 const G=phi(m),p=2n,constraints=modDegree(P,pow(G,P.length-1),p),high=val(res(P,phi(m*16)),p),lo=val(res(P,phi(m*2)),p);
 if(high!==constraints)throw Error('high');
 // Sum nontruncated multiplicity using G^e capped at e=φ(2)=1.
 const trunc=modDegree(P,G,p);if(lo<trunc)throw Error('lower');if(lo>trunc&&Number.isFinite(lo)){result.H25strict++;result.H25example??={m,P:P.map(String),lo,trunc};}if(!Number.isFinite(lo))result.H25zero++;
 if((res(P,phi(m*2))-res(P,G))%p!==0n)throw Error('support reduction');
 result.H24++;result.H25++;result.H26++;}
if(d>=4)for(const m of [3,5]){const G=trace(phi(m)),p=2n,expected=2*modDegree(Q,pow(G,d),p);
 const high=val(res(P,phi(m*16)),p);if(high!==expected)throw Error('trace threshold');result.H27++;}
if(!sq(Z)&&[2,3,5].some(p=>modIr(Q,p))){result.H29++;if([2,3,5].some(p=>modIr(P,p)))result.H29direct++;}
if(hom(Q,U,V)<0n||((d%2?-1n:1n)*hom(Q,-U,V)<0n))result.H30++;
}
return {bank:bank.length,result};}
function screen(trace,lift){
const U=1177n**2n+1000n**2n,V=1177n*1000n;
const hom=(Q,u,v)=>Q.reduce((s,x,i)=>s+x*u**BigInt(i)*v**BigInt(Q.length-1-i),0n);
const out=[];
for(let d=1;d<=8;d++){let cuts=0,p=0,n=0,both=0;for(let mask=0;mask<3**d;mask++){let j=mask,C=[];for(let i=0;i<d;i++){C.push(BigInt(j%3-1));j=(j/3)|0;}
const f=[1n,...C,...C.slice(0,-1).reverse(),1n],Q=trace(f);
const a=hom(Q,U,V)<0n,b=(d%2?-1n:1n)*hom(Q,-U,V)<0n;
if(a||b)cuts++;if(a)p++;if(b)n++;if(a&&b)both++;
}out.push({d,n:3**d,cuts,p,neg:n,both});}
const L=trace([1n,1n,0n,-1n,-1n,-1n,-1n,-1n,0n,1n,1n]);return {out,LehmerRejected:hom(L,U,V)<0n||-hom(L,-U,V)<0n};}
console.log(JSON.stringify(run(algebra)));
const a=algebra();
console.log(JSON.stringify(screen(a.trace,a.lift)));
```
