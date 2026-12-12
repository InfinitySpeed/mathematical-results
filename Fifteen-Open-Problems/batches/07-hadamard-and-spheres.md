# Structural tests: Hadamard 2676 and kissing number in dimension 17

These are research notes, not an announcement of a new construction, bound, or priority claim. No conjecture is closed.

## Hadamard matrices

The December 5 ledger identifies 2676 as the smallest order without a known construction: https://u00dxk2.github.io/bounds-ledger/c/23a.html. See Egan–Kotsireas–London–Ó Catháin https://arxiv.org/abs/2610.27175, Han's order 2396 https://zenodo.org/records/24761030, and Kumar's order 2572 https://github.com/vatskishan03/Hadamard/tree/main/hadamard/2572. The arguments below concern the Williamson ansatz, not all Hadamard matrices.

**Proposition.** Let n=3m with 3 coprime to m and m not a square. No Williamson quadruple of length n can have three identical periodic autocorrelation vectors. For four sequences with entries ±1, normalized symmetric in cyclic order, let A(x), B(x), C(x), D(x) denote their group-ring polynomials. Write P_A(x)=A(x)A(x^{-1}) for periodic autocorrelation. If P_A=P_B=P_C, then 3P_A+P_D=4n. Modulo 3 the symmetric D satisfies D(x)^2≡0 in F3[x]/((x^m−1)^3), because x^(3m)−1=(x^m−1)^3 in characteristic 3. Since x^m−1 is squarefree, D is divisible by x^m−1 (in fact its square). Reducing D mod x^m−1 sums its three signs in each fiber; three ±1 entries sum to 0 modulo 3 iff all three are equal. Hence D is m-periodic. At a primitive complex cube root w, D(w) vanishes (sum the three cyclic shifts, using 3∤m). A(w)=u+v(w+w²)=u−v is an integer: symmetry gives equal integer residue sums v on residues 1 and 2 modulo 3. This yields 3(u−v)^2=4n=12m, so (u−v)²=4m, impossible for nonsquare m. At order 2676 take m=223.

**Variant:** if three autocorrelation vectors merely agree modulo 3, the same mod-3 argument still forces the fourth sequence to be m-periodic. For n=669 one can drop symmetry from this *periodicity conclusion*, since 3 has exact order 222 modulo 223 (111th power is −1; check powers 222/q for q=2,3,37 are different from 1). Thus x^223−1 factors into x−1 and the irreducible cyclotomic factor Φ223, both reciprocal. The condition D(x)D(x^−1)=0 in the quotient forces each factor to divide D; the above triple-sign proof then applies. No nonsymmetric nonexistence conclusion.

**Two repeated pairs.** The cube-root identity is ∑ b_i² = n = 669, where b_i=(u_i−v_i)/2. Two equal pairs of full autocorrelations would make both pairs of squared b_i equal, so the sum would be even. Also at most one b_i can be zero: otherwise 669 would be a sum of at most two squares. Reducing such a sum modulo 3 forces both terms to be divisible by 3, contradicting 9 ∤ 669.

**Exact replay.** The [three-compression replay](../verification/hadamard-order-2676-compression.js) reconstructs the 8414 profiles. On that exact list use this addition (P = prior function result):
```js
let c = {};
for (const p of P.profiles) {
  let h = {};
  for (const row of JSON.parse(p)) h[row] = (h[row] ?? 0) + 1;
  let shape = Object.values(h).sort().join("");
  c[shape] = (c[shape] ?? 0) + 1;
}
console.log(c);
```
Observed 8314 distinct (1111), 96 with just a pair (112), 4 with a triple (13), zero two-pair and fourfold. The stronger theorem excludes exact full autocorrelation equality, not the four repeated *compressed* profiles. Thus no global profile-count pruning claimed.

## Spherical codes: dimension 17 kissing number

Open target τ17; Cohn–Li lower 5730 https://arxiv.org/abs/2411.04916v3, upper 10978 in the author-maintained records https://cohn.mit.edu/kissing-numbers/ and cited by https://leapsinbounds.org/constants/kissing-number-17/. In §3 of Cohn–Li, the 5346-point base has 4320 equatorial points, 1024 cross-layer points, and two poles. The authors state that for the intact base the deep holes are precisely their displayed family—do not claim a new classification. Our lemma uses only the cross layer, so independent of deleting the equator and poles.

Scale the paper's coordinates by 3 (squared norm 72). Write points as (y,z√2), y in R^16, so Q=∑y_i²=72−2z². The cross layer has entries ±3 on the six positions in a row or column (but never their intersection), with odd sign parity for each of the 16 crosses, and the 17th coordinate ±3√2 independently. Thus any additional vector compatible with all 1024 requires each cross's odd-parity support function at most T=12−2|z|. Write a_i=|y_i|, L=∑a_i, M=max a_i. These support functions are at least S_p−2m_p (S_p is the support sum, m_p its minimum; equality when oddness requires a flip); also they are at least the sum of any designated two magnitudes in that cross, by choosing signs on the other four to satisfy parity with nonnegative contribution (negating four preserves parity). Every coordinate lies in six crosses and every distinct pair in two crosses (verify by position or incidence). Therefore the top two magnitudes sum to ≤T, so M≤T.

Sum S_p−2m_p≤T over the six crosses through one coordinate of magnitude M. Since each other coordinate occurs exactly twice in these six, ∑S_p=6M+2(L−M) while ∑m_p≤2(L−M)/5 by averaging the other five entries of each cross. Consequently L≤5T−4M. If M≤T/2, then Q≤ML≤M(5T−4M)≤3T²/2. If M≥T/2, each other magnitude is at most T−M, so Q≤M²+(T−M)(L−M)≤M²+5(T−M)^2≤3T²/2 by convexity over [T/2,T]. This forces (|z|−3)(|z|−6)≥0 because Q=72−2z². In fact equality at |z|=3 cannot hold: the inequalities force M=T/2=3, Q=54, L=18, six positive coordinates of magnitude 3. Equality in the minimum-versus-average comparison forces the other five entries of every cross through the maximal coordinate to be equal. Take one such cross containing a second positive coordinate; then all six would be positive with magnitude 3 and S_p−2m_p=12>T=6. Contradiction. Thus **3≤|z|<6 contains no additional real point compatible with the 1024 cross points alone**; |z|=6 gives the two omitted poles, which are compatible.

A separate integer-magnitude enumeration gave zero candidates at |z|=4,5. It used the weaker all-cross bound L≤4T (sum all 16 cross inequalities using ∑min≤L) and the equatorial root bound max2≤6, then checked 2,627,940 magnitude placements across six profiles below. This is redundant after the real lemma, but provides an independent computation for those integer slices. z=4 profiles counts by multiplicities for magnitudes 0,1,2,3,4,5,6: [8,4,0,4,0,0,0] 900900; [9,0,6,0,1,0,0] 80080; [9,1,3,3,0,0,0] 1601600; [11,0,1,4,0,0,0] 21840. z=5: [12,2,1,0,1,0,0] 21840; [13,0,1,2,0,0,0] 1680. The sign-agnostic minimum bound rejected all items before solving any parity system.

```js
function verify() {
 const crosses=[]; for(let r=0;r<4;r++)for(let c=0;c<4;c++){let a=[];for(let i=0;i<16;i++)if((i>>2===r)!==(i%4===c))a.push(i);crosses.push(a);}
 const aff=[];for(let r=0;r<16;r++) for(let c=0;c<16;c++){let a=[];for(let i=0;i<16;i++)if(((r>>(i>>2))^(c>>(i%4)))&1)a.push(i);if(a.length===8&&(r&1)===0&&[0,2,4].includes(r.toString(2).replaceAll("0","").length)&&[0,2,4].includes(c.toString(2).replaceAll("0","").length))aff.push(a);}
 if(aff.length!==30||new Set(aff.map(a=>a.join())).size!==30)throw "bad supports";
 let cases=[], a=new Int8Array(16), f=new Int8Array(7);
 for(let z=4;z<=5;z++){
  const Q=72-2*z*z, T=12-2*z;
  const recp=(i,left,q,sum)=>{if(i===7){if(q||left||sum>4*T)return;let max=[];for(let k=6;k>0;k--)for(let j=0;j<f[k];j++)max.push(k);if((max[0]??0)+(max[1]??0)>6)return;
    const test={z,profile:[...f],perm:0,capPassed:0,signed:0};cases.push(test);
    const f0=f[0];
    const cap=(at)=>{if(at===16){test.perm++;let eq=[];
     for(const [supports,bound] of [[crosses,T],[aff,12]])for(const p of supports){let s=0,m=7,mask=0;for(const k of p){const b=a[k];s+=b;if(b<m)m=b;mask|=1<<k;}if(s>bound){if(s-2*m>bound)return;eq.push(mask);}}
     test.capPassed++;
     const bits=new Int32Array(16);let rank=0;for(let x of eq){for(let j=15;j>=0;j--)if(x>>j&1){if(bits[j])x^=bits[j];else{bits[j]=x;rank++;break;}}}
     test.signed+=2**(16-f0-rank);return;}
     for(let i=0;i<7;i++)if(f[i]){a[at]=i;f[i]--;cap(at+1);f[i]++;} };
    cap(0);return;}
   for(let j=0;j<=left&&j*i*i<=q;j++){f[i]=j;recp(i+1,left-j,q-j*i*i,sum+j*i);}f[i]=0;};
  recp(0,16,Q,0);
 }
return cases;
}
console.log(verify());
```

**Sharp-constant exploratory test.** On the unsigned relaxation {a≥0 : ∑_{p}a_j−2a_k≤1 for every cross p and k∈p}, 500 distinct objective instances in five distribution batches yielded 204 distinct feasible rational vectors, max squared norm 1, 17 coordinate-sorted magnitude profiles. Highest distinct norms found were 1 (74 points), 3/4 (79), 2/3 (15), 16/25 (7), 5/8 (10), 11/18 (3), 4/7 (2). The evidence suggests testing sharp inequality Q≤T², but the currently proved coefficient is 3/2. These are 500 parameter probes of a single structural hypothesis, not 500 independent mathematical hypotheses.

```python
from scipy.optimize import linprog
from fractions import Fraction
import numpy as np
rng=np.random.default_rng(20261212)
sets=[[i for i in range(16) if (i//4==r) != (i%4==c)] for r in range(4) for c in range(4)]
assert all(sum(i in p for p in sets)==6 for i in range(16))
assert all(sum(i in p and j in p for p in sets)==2 for i in range(16) for j in range(i))
A=np.zeros((96,16))
for k,s in enumerate(sets):
    for j,l in enumerate(s):
        A[6*k+j,s]=1
        A[6*k+j,l]=-1
v={}
for i in range(500):
    if i<100: w=rng.normal(size=16)
    elif i<200: w=rng.exponential(size=16)
    elif i<300: w=rng.random(16)
    elif i<400: w=rng.integers(-4,5,size=16)
    else: w=rng.random(16)*rng.integers(0,2,size=16)
    res=linprog(-w,A_ub=A,b_ub=np.ones(96),bounds=(0,None),method='highs')
    assert res.success
    x=tuple(Fraction(float(z)).limit_denominator(10000) for z in res.x)
    assert all(sum(x[l] for l in s)-2*min(x[l] for l in s)<=1 for s in sets)
    v[x]=sum(a*a for a in x)
print(len(v),max(v.values()),len({tuple(sorted(x)) for x in v}))
```

**Sharp bound proved after probing.** Normalize T=1 (T=0 is trivial). Only 1/4<M<1/2 remains by the preceding argument. For a cross through a maximal coordinate, its other five values are b_i≤M, with minimum m and ∑(b_i−m)≤U−3m where U=1−M. For fixed m, the maximum ∑ b_i² in the relaxation [m,M]^5 and sum cap is obtained by filling M−m increments greedily (moving mass from the smaller of two interior increments to the larger increases their sum of squares). Because U≤3M, at most three increments reach M−m; the rest are 0 except possibly one partial increment, and the sum cap can be met. For m in [0,U/3], the greedy squared sum is piecewise a sum of squares of affine functions of m (convex), so only endpoints m=0 and m=(U−kM)/(3−k) for k=0,1,2 when feasible need checking. For each of six crosses, the same computed maximum applies; each nonmaximal coordinate appears twice, so to upper-bound Q add M² to three times that maximum. At m=0 this gives M²+3[2M²+(1−3M)^2] on [1/4,1/3], and M²+3[M²+(1−2M)^2] on [1/3,1/2]. At k=0,1,2 the expressions are M²+(5/3)(1−M)^2, M²+3[M²+(1−2M)^2], and M²+3[2M²+3(1−3M)^2], respectively; k=2 applies only on [1/4,1/3]. All are convex quadratic on the indicated intervals and give endpoint values ≤1 (evaluate at 1/4,1/3,1/2). Strict convexity makes Q<1 for 1/4<M<1/2. Hence **Q≤T²** always, and equality is feasible (e.g. all coordinates T/4; or a singleton T).

For the 17D problem, substitution gives (|z|−2)(|z|−6)≥0, so no additional *real* point in 2<|z|<6 can be compatible even with just the 1024 cross points (equator and poles can all be deleted). At |z|=2, sharp equality requires M/T in {1/4, 1/2, 1}: the small-M argument is strict below 1/4, the middle argument is strict, and the large-M argument is strict on (1/2,1). At M/T=1/4 the inequality Q≤ML≤4MT forces all 16 magnitudes T/4; at M/T=1 the top-two bound forces a single nonzero; at M/T=1/2 the five-variable convex estimate forces exactly one positive other value per cross through the maximal coordinate (only m=0 attains U²); summing forces exactly four nonzero magnitudes T/2. The two exceptional magnitude shapes (one 8 or four 4s when T=8) violate at least one equatorial root ±6e_i±6e_j. Thus with cross and root layers retained, at |z|=2 the only possible additions have |y_i|=2 for every i, with even sign parity against each cross, precisely the C10 sign condition of Cohn–Li. This recovers the latitude-2 shape under fewer retained points; says nothing about |z|<2.
