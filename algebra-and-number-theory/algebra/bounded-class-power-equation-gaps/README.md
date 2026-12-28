# Prime-sensitive bounded-class power equation gaps

Write D_p(c)=(p-b)/p^{a+1}, where c=a(p−1)+b and 0≤b<p−1. For every finite p-group G of nilpotency class at most c with exp(G) not dividing n, the proportion of non-solutions of x^n=1 is at least D_p(c). For p=2 this is Jaber–Wagner's known bound; the prime-sensitive estimate for odd p is refined by the projective result below. For c=p^s, s≥0, and v_p(n)≥s, the bound is attained, hence exact. If c<p and v_p(n)>0, classical regular p-groups already yield the exact gap (p−1)/p; if p does not divide n, the same exact gap holds all classes.

Proof of lower bound (adaptation of known filtered polynomial / Reed–Muller methods): N=G^n is a nontrivial normal subgroup. Factor by a maximal proper G-normal subgroup of N, so its image is minimal normal, central of order p by the finite p-group class equation. It is enough to bound the failure fraction in this quotient (the original can only have more). Write f(g)=g^n in F_p. Its all (c+1)-fold ordinary right differences vanish. Indeed each homomorphism g↦g has lc-degree ≤(1,2,...,c) and, by Leibman, Polynomial mappings of groups, Proposition 3.4 (https://people.math.osu.edu/leibman.1/papers/pon.pdf), products of such maps have same lc-degree because this vector is superadditive. The final lc-coordinate is ordinary degree ≤c. As f is central elementary abelian, the multiplicative differences are additive differences.

Choose a composition series of G with cyclic factors p, passing through Φ(G)=G^p[G,G], and ordered lifts g_i. Uniform g has unique coordinates g=g_1^{z_1}...g_m^{z_m}, z_i∈{0,...,p−1}. Let T_h f(x)=f(xh) and Δ_h=T_h−1. Expanding (∏(1+Δ_{g_i})^{z_i}f)(1) shows f is a reduced F_p polynomial of total degree ≤c: a term with Σ b_i>c annihilates f. Individual binomial(z_i,b_i) has degree b_i since b_i<p. More strongly variables corresponding to g_i∈Φ(G) have weight ≥2: g_i−1 belongs to I^2 in F_p[G] (commutator and p-power differences), and I^{c+1}f=0. Thus sum of weighted degrees ≤c.

For a nonzero reduced polynomial with leading lex monomial z_1^{b_1}⋯z_m^{b_m}, univariate root counting and induction give support size ≥∏(p−b_i). With Σb_i≤c, the minimum possible normalized product is D_p(c) (if c>m(p−1), the trivial p^{−m} is even larger). Transfer of one unit of exponent from the smaller positive exponent to the larger, until p−1, never increases the product. This proves the desired bound.

If f depends on any variable in Φ(G), place that variable first lexicographically; then a leading monomial contains it and has ordinary degree ≤c−1, giving stronger D_p(c−1). Otherwise f is a polynomial on V=G/Φ(G), and f(t v)=t f(v), by (g^t)^n=(g^n)^t. Uniqueness of reduced polynomial means every active monomial degree is congruent to 1 modulo p−1 (and constant zero). Thus if c is not 1 modulo p−1, support ≥D_p(c−1) in all cases. For p≥3, c multiple p−1, this improvement is strict relative to D_p(c). For p=2 there is no extra congruence restriction.

## Sharp constructions
Let d=p^s, k=v_p(n)≥s, a=k−s+1, R=Z/p^a. Then v_p(binomial(n,j))=k−v_p(j) for 1≤j≤p^s, because binom(n−1,j−1) is a p-adic unit by Lucas (n−1 has first k base-p digits p−1). Thus for any strictly upper triangular (d+1)×(d+1) matrix X over R,
    (I+X)^n=I+u p^{a−1} X^d,
where u is a unit. Only the top-right entry X^d can be nonzero, and it is the product of the d entries of the first superdiagonal.

Write t=(d−1)/(p−1). In F_p choose v_0,...,v_t independent. Constrain the first superdiagonal (mod p is sufficient) to the d-coordinate linear code with entries
    v_0 and all v_0−λ v_i  (1≤i≤t, λ∈F_p^*).
These forms span the t+1-dimensional coordinate space, so a uniform element of the subgroup induces uniform v. This is indeed a subgroup: first superdiagonal is additive and the code is linear. The product is nonzero exactly when v_0≠0 and v_i=0 for every i≥1; because if v_i≠0 and v_0≠0, some λ=v_0/v_i occurs. Therefore failure fraction equals (p−1)/p^{t+1}=D_p(d). All elements have exponent dividing p^{k+1} (same binomial argument); at least one has exact order p^{k+1}. The subgroup has class at most d (unitriangular), and strictly decreasing lower gap bound forces its class to be exactly d. One can restrict first superdiagonal to the literal R-linear lift (not just mod p) to obtain order p^{a[d(d−1)/2+t+1]}; the linear coefficient matrix has a unit minor, so injection over R and uniformity hold. This is an efficient explicit witness.

General homogeneous realizability: for d=p^s, k≥s, any homogeneous scalar polynomial F of degree d in m variables over F_p is the dth power coefficient in the top-degree-one quotient of free truncated nonunital associative algebra on m generators over R. Choose a linear functional from degree-d words assigning the coefficient of each commutative monomial to one ordered word; kill its kernel in top degree and truncate >d. Any X has X^d=F(v)z (lift coefficients, then reduce mod p); order-n power equals u p^{a−1}F(v)z. Any scalar-homogeneous function on F_p^m of reduced degree≤d has a homogeneous representative degree d, by increasing an exponent of each nonconstant monomial by multiples of p−1. Vector outputs can use one degree-d quotient or fibre product. This produces all degree-bounded homogeneous power maps in nilpotency class ≤d, with exponent p^{k+1}, not merely unrestricted derived length. Distinguish related Marouane Lamharzi Alaoui's Dec27 construction which addresses derived length, not the bounded class general arithmetic statement.

## Transfer to finite nilpotent groups
Finite nilpotent groups are direct products of Sylow groups, so nontrivial failure fraction is at least minimum of feasible prime-specific gaps. D_p(c) is monotone nondecreasing in p: extend p>1 to real x; in interval floor(c/(x−1))=a fixed, D=[(a+1)x−c−a]/x^{a+1}, derivative proportional to c+a−ax≥0, continuous across changes. If p∤n, exact Sylow gap is (p−1)/p≥1/2. Thus for the least prime divisor p of n and c=p^s with 1≤s≤v_p(n), the full nilpotent gap equals D_p(c). It is less than 1/2; all q≥p gaps ≥D_p(c), including larger divisors, and smaller q do not divide n. The constructed p-group attains. For class 1 the full nilpotent gap is always 1/2 by cyclic 2-group, and for c≥1 with no prime divisor p≤c of n, gap always 1/2 by regular Sylow case.

## Stronger projective-coordinate bound and additional exact regimes

Let d(c,p)=1+(p−1) floor((c−1)/(p−1)), c≥1. In fact failure proportion is at least D_p(d(c,p)), not merely D_p(c) or D_p(c−1). This is a consequence of scalar power equivariance and a triangular coordinate argument, requiring no assumption that the power map descends to the Frattini quotient.

Choose the composition series used earlier to be normal in G, with every cyclic factor central in the corresponding quotient. Such a refinement exists through Φ(G), by taking minimal nonzero normal factors in the finite p-group. Coordinates ordered g1,...,gm correspond to descending subgroups G=G0>G1>...>Gm=1; Gi−1/Gi=<gi>. For t∈F_p^*, use integer representative 1≤t<p. The map g↦g^t is triangular on these coordinates:
  z_i(g^t)=t z_i(g)+h_i(t,z_1,...,z_{i−1}) mod p.
To see this, quotient by Gi, fixing the first i−1 coordinates; the coset of gi in Gi−1/Gi is central, so changing z_i by w multiplies the original element in this quotient by central gi^w and its tth power by gi^{tw}. Later coordinates do not affect the quotient.

The reduced polynomial f(g) has total degree≤c and is scalar equivariant f(g^t)=t f(g). Order monomials lexicographically with z_m most significant, then z_{m−1}, ..., z_1. Every triangular substitution just displayed preserves the leading monomial and multiplies its coefficient by t to its ordinary total degree. Proof by descending coordinate: the highest exponent in z_m is unchanged under substitution, leading coefficient multiplied by t^{a_m}, lower powers cannot create higher powers; eventually apply to z_1. Reduction modulo z_i^p−z_i in lower variables does not change this conclusion; all leading exponents already <p. Hence the leading degree e is congruent to 1 modulo p−1, since the leading coefficient on the right of f(g^t)=t f(g) is multiplied by t. In particular e≤d(c,p). Leading-monomial support lower bound from the earlier proof yields D_p(d(c,p)). In the case p=2 ordinary degree bound is recovered.

Consequently exact p-group gap D_p(p^s) holds throughout p^s≤c≤p^s+p−2 whenever v_p(n)≥s, by the same explicit unitriangular construction. This sharpens the earlier isolated-class exactness. It also proves the regular-class lower gap when c<p without using regularity: d(c,p)=1 there, and a cyclic group attains. For p∤n the exact gap (p−1)/p holds trivially for all c.

For full nilpotent gap in the exact interval c∈[p^s,p^s+p−2], with p least prime divisor of n and s≤v_p(n), one must compare all other Sylow gaps. A sufficient condition is D_q(c)≥D_p(p^s) for all q>p dividing n (untight but explicit), and actually this follows from D_q(c) monotone in q and direct checking q≥p+2 for odd p, as long as c=p^s+O(p). We do NOT assert interval equality globally without verifying that inequality. The isolated c=p^s case already rigorous by monotonicity. For any finite nilpotent group exact prime-specific gap bounds combine by taking min over relevant primes.

## Complete classes ≤4 and full nilpotent transfer

## Class three at p=2
For n=2^k (k≥1), every finite 2-group of class at most three with nontrivial n-power map has failure fraction at least 1/4. The central reduction and weighted coordinate argument from PROOF-CANDIDATE applies. If f depends on a coordinate in Φ(G), lex leading degree≤2, proving the bound. Otherwise f descends to V=G/Φ(G); hence [x,y]^n=1 for all x,y, and all x^n central.

Let m=binom(n,2)=n(n−1)/2. Class-three commutator collection gives [x^n,y]=[x,y]^n [x,y,x]^m. It follows [x,y,x]^m=1, and similarly [x,y,y]^m=1. The map T(x,y,z)=[x,y,z]^m is a central trilinear map on the abelianization (class-three identities). It is anti-symmetric in the first two slots, and the repeated last-two identity implies anti-symmetry there by polarization. Therefore it is alternating and cyclic permutations preserve its value. Hall–Witt modulo γ4 gives T(x,y,z)T(y,z,x)T(z,x,y)=1, hence T^3=1. Since G is a 2-group T=1, so γ3(G)^m=1. The class-three Hall–Petrescu collection of (xy)^n now yields
    (xy)^n=x^n y^n [y,x]^m
(up to the equivalent commutator convention), since all weight-three terms have exponents divisible by m or by n/2, and γ3 is killed by n/2 because m/(n/2)=n−1 is odd. The bracket-to-mth-power is bilinear: commutator product linearization errors are triple commutators killed by m. Thus f on V is quadratic, proving support≥1/4. For k=1 the universal involution bound already gives this; no novelty claim there. The class-two unitriangular construction attains for all k. Therefore for 2-groups the exact gap at classes 2 and 3 is 1/4 for all even n.

For clarity a standard class-three collection formula with [y,x]=y^{-1}x^{-1}yx is (xy)^n=x^n y^n [y,x]^binom(n,2) [y,x,x]^binom(n,3) [y,x,y]^(binom(n,2)+2binom(n,3)); all triple exponents are divisible by n/2 for n=2^k. The two cases of the proof did not assume the weighted coordinate leading monomial is the same as the projective one.

## Full nilpotent class ≤4
Let Δ(n,c)=inf nonroot fraction over finite nilpotent groups class≤c, exponent∤n. Using the Sylow product property gives, for every n:
- c=1: 1/2.
- c=2: 1/4 if 2|n, else 1/2.
- c=3: 2/9 if 3|n; else 1/4 if 2|n; else 1/2.
- c=4: 1/16 if 4|n; else 2/9 if 3|n; else 1/4 if 2|n; else 1/2.
Here the n=2 primary 2-factor in c4 uses Miller's classical bound P2≤3/4 in all finite groups. Odd prime p=3 gives exact 2/9 at c=3,4 by the projective interval theorem; p≥5 gives gap≥1/2. All minima attained by one Sylow example.

## Mixed n: further exact class intervals
If p is the least prime divisor of n, 1≤s≤v_p(n), c∈[p^s,p^s+p−2], and s≥2, then Δ(n,c)=D_p(p^s). For p=2 this is isolated c=p^s already established. For odd p, any prime q>p satisfies q≥p+2. Let D=p^s and c≤D+p−2. The ordinary lower D_q(c) is nondecreasing in q. Moreover D_q(c)≥q^{-c/(q−1)} by concavity of log(1−b/q) on b∈[0,q−1] (above chord). Thus suffice
 (D+p−2) log(p+2)/(p+1) ≤ ((D−1)/(p−1)+1) log p −log(p−1).
Since log x/(x−1) decreases for x>1, the right-minus-left expression increases in D, so suffice D=p². Then left=(p−2/(p+1))log(p+2), right=(p+1)log p +log(p/(p−1)). For p≥11 use log(1+2/p)≤2/p, giving difference >log p−2>0. For p=3,5,7 raise both sides exp to p+1, check integer (p+2)^{p²+p−2}(p−1)^{p+1} ≤ p^{(p+2)(p+1)}; exact checker available. Smaller primes do not divide n and yield at least 1/2. Attainment class D as above.

For s=1 and p≤c≤2p−2 (p odd), instead let q be the LARGEST prime dividing n with q≤c. Each divisor ℓ≤c has ℓ≤c≤2p−2≤2ℓ−2, hence exact prime gap (ℓ−1)/ℓ² by the projective interval theorem. This quantity decreases in ℓ≥2. Other primes give≥1/2. Therefore full nilpotent gap is (q−1)/q². The earlier tentative assertion that p always wins this interval was explicitly tested and refuted, e.g. p=5 and c=7 with 7|n. Correct formula above.

## Source attribution and scope

- [Yankovskiy, arXiv:2612.39889](https://arxiv.org/html/2612.39889v1), §12.5, poses the bounded-class question. Jaber–Wagner (2020), Theorem 6.5, had already given a uniform gap by their covering bound; qualitative positivity is not a novel claim here.
- [Leibman, Polynomial mappings of groups, Proposition 3.4](https://people.math.osu.edu/leibman.1/papers/pon.pdf), supplies the filtered-degree bound.
- [Marouane Lamharzi Alaoui's work](https://github.com/marouane53/power-equations-average-orders/blob/98cde9e50da59e4a5a6df8f0d3de68d08a9c7281/paper/word-gaps.tex) already proves the metabelian exact gap, homogeneous realization, and Reed–Muller degree method. We credit these ingredients. Our scope is bounded nilpotency class, rather than bounded derived length, with a triangular coordinate scalar constraint and explicit class-bounded witnesses.
- [Delsarte–Goethals–MacWilliams](https://doi.org/10.1016/S0019-9958(70)90214-7), generalized Reed–Muller distance; classical Hughes/Laffey prime power bounds and the involution bound are prior work.
- [Infinilux's derived-length study](https://github.com/Infinilux/xiaoti-kuangzuo/blob/02773ce7242769cc5c0d674f04489a2fe4a4f5a5/adjacent-math/power-equation-gaps/paper/DerivedLengthThree.md) covers a different restriction.

Exact title/ID, bounded-class variant and public GitHub searches found the above overlapping results but no exact bounded-class projective formula in the inspected sources. Priority is provisional. No solution for every pair of exponent and class is asserted.
