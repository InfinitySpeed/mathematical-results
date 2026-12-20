# Near equality in Winter's inequality need not imply dimension-uniform proximity

**Theorem.** For every d ≡ 2 (mod 4), d ≥ 2, define P = {x in [-1,1]^d : |sum x_i| ≤ d/2}. Then the distance in the centered Banach–Mazur metric from P to every centrally symmetric two-level polytope, hence every Hanner polytope, is at least 4/3. Meanwhile, with W(P) the symmetric Winter ratio,
```
0 ≤ 1 − W(P) ≤ 2(d+1) (2/3^(3/4))^d.
```
Thus no dimension-independent modulus tending to zero can bound this distance solely by the normalized Winter deficit. This does not classify equality or rule out stability at a fixed dimension or fixed flag count.

## Proof of separation

Write B for the unit l1 ball and v=(2/d)1. The polar P°=conv(B,±v). Suppose P⊂tH and H⊂P after linear alignment, with H centrally symmetric and two-level. Equivalently P/t⊂H⊂P, so P°⊂H°⊂tP°. For centrally symmetric bodies the linear form of the distance suffices; in the translated definition one can recenter both inclusions by averaging opposite points.

If t<4/3, a vertex h of H° maximizing the sum of its coordinates satisfies sum h_i≥2 since v∈H°. Express h/t=λv+μ(−v)+(1−λ−μ)u with u∈B. Taking coordinate sums yields 2/t≤1+λ−3μ, so λ+μ≥2/t−1. Fix any balanced sign vector s (sum s_i=0); s∈P. A vertex x of H maximizing s·x satisfies s·x≥d/t, because s/t∈H. Since |x_i|≤1, sum |x_i−s_i|=d−s·x≤d(1−1/t); hence |v·x|≤2(1−1/t)=A<1. Also |u·x|≤1. Therefore
```
|h·x| ≤ t[(λ+μ) A + 1−λ−μ]
       ≤ t[1−(2/t−1)(1−A)] = 4−4/t < 1.
```
But h is a facet normal of H normalized to support value 1, and symmetry and two-levelness require h·x∈{−1,1} at every vertex. Contradiction. Hanner polytopes are two-level in this form: it holds for a segment, is preserved by products (facet normals come from one factor) and polarity (transpose of vertex/facet pairings), hence also by polar products/free sums.

## Exact ratio and tail bound

Put m=(d−2)/4 and a_j=binom(d,j). The closed-form ratio follows from three counts:
```
u = sum_{j=0}^m a_j                             // removed vertices per cap
p = a_m(d−m)                                    // edges cut per cap
V = 2^d−2u+2p                                   // surviving+new vertices
f = (1/d!) sum_{j=0}^m (−1)^j a_j (d/4−j)^d      // volume fraction removed per cap
b = (2/2^d) sum_{j=0}^m a_j(1−4j/d)              // relative polar volume increment
W = (2^d/V)(1−2f)(1+b).
```
No old cube vertex is on either cut. Each new vertex is a transverse slice of an edge, so P is simple, giving precisely d! flags per vertex. V follows by counting sign patterns and edges. For f, rescale to independent uniforms on [0,1] and perform inclusion-exclusion on the simplex sum x_i < d/4. The polar cross-polytope has 2^d simplex facets at support 1 for sign normals. Adding v adds a pyramid over each facet with v·s>1, with volume v·s−1 times the original corresponding 0-based pyramid. The outside pieces for v and −v have disjoint interiors: a strict separating functional at a common exterior point would be exceeded by both v and −v. Their union with B is the full polar because the segment [−v,v] contains zero. This yields b.

For independent fair signs S_i put p_tail=Pr(sum S_i>d/2)=u/2^d. A uniform on [−1,1] has mgf at most that of a fair sign by convex interpolation at the endpoints. Chernoff with λ=(log 3)/2 yields both f,p_tail≤q^d with q=2/3^(3/4). Also p≤d u, so V/2^d≤1+2d q^d. The polar factor is ≥1. Thus W ≥ (1−2q^d)/(1+2d q^d) when the numerator is nonnegative; if it is negative the desired bound is trivial. Winter supplies W≤1. For example d=102 gives deficit approximately 0.00001271214818 while the distance is at least 4/3.

Independent checks: direct vertex/edge and visible-sector enumeration through d=18 (279,620 patterns, 80,048 inspected edge endpoints); exact ratio and upper and lower inequality checks at 26 dimensions through 102 with separate binomial recurrence, layer-edge counting, integer fourth-power comparisons and a rational two-level certificate grid. The analytic proofs, not the finite checks, establish both claims.
