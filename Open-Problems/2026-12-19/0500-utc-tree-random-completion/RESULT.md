# The three-edge path case of the random-completion tree conjecture

**Theorem.** For every p∈(0,1) and every graphon W,
`t(P4,p+(1−p)W)−t(P4,W) ≤ (p+(1−p)r)^3−r^3`,
where P4 has three edges and r=√(1−p)(1+√(1−p))/(1+√(1−p)+(1−p)). Equality holds if and only if the degree function of W is r almost everywhere. This proves both asserted clauses of Zhao–Wang–Zhou Conjecture 6.1 for P4, its first explicitly open odd-path case. It does not settle all odd paths or all trees. The scalar certificate below uses only exact integer coefficients.

## 1. Three statistics suffice

Let d be the degree function, e=∫d, V=∫(d−e)^2, and b=∫W(x,y)d(x)d(y)=t(P4,W). Put q=1−p, h(z)=(p+qz)^3−z^3 and K=2q^2/(1+q+q²). Expanding the three factors gives the gain
`h(e)+(1−q³)(K V−(b−e³))`.
Indeed the two adjacent edge pairs give 2∫d² and the disjoint pair gives e².

We need three elementary estimates:
1. `V ≤ e(1−e)/2.` Put z=d−e. The residual W−e−z(x)−z(y) has both marginals zero. Orthogonality in L² therefore gives 2V≤∫(W−e)^2≤e(1−e).
2. `b ≥ e³+(2e−1/2)V.` Expansion gives b=e³+2eV+∫Wzz. If μ=∫z₊=∫z₋, then ∫Wzz≥−2μ², since W is between 0 and 1. Cauchy–Schwarz gives (2μ)²≤V.
3. `b ≥ e³+e²V.` For e>0 sample (x,y) with density W(x,y)/e. Both marginals then have density d/e. Jensen on the exponential gives b≥e exp((2/e)∫d log d). Since x log x−x²/2 is convex on [0,1] (including its continuous endpoint), ∫d log d≥e log e+V/2. Hence b≥e³ exp(V/e)≥e³+e²V. At e=0 the result is immediate. The tilted measure gives no weight to endpoints of degree zero, and x log x is integrable.

In particular the gain is at most h(e)+(1−q³)(K−L)V whenever L is either e² or 2e−1/2. The elementary estimates do not assume rank, a number of parts, or positive semidefiniteness.

## 2. A scalar inequality, certified on 17 rectangles

Put u=√q, N=1+u+u², R=u+u², D=1+u²+u⁴. Then r=R/N and K=2u⁴/D. The normalized gap of the constant-graphon objective factors as
`[h(r)−h(e)]/(1−q³) = (r−e)^2(e+2r−3K/2).`
The unique maximum at r follows by differentiating: h'(e)=3(q(p+qe)^2−e²), with the unique nonnegative root r. We prove that, whenever K≥L and 0<u<1, the normalized gap is **strictly** greater than `(K−L)e(1−e)/2` by using the following choices and certificates.

Define the rational-coefficient polynomial
`Q_L=2(R−eN)^2((eN+2R)D−3u⁴N)−(2u⁴−L D)e(1−e)N³`.
Its sign is the sign of the desired difference. The verifier clears denominators and proves:
- `L=e², 0<u≤1/4, 0≤e≤1/3, K≥e².` Here e≤√K≤√2 u² < (3/2)u². Substitute e=(3/2)u²v and use positivity of Q_L/u³ on (u,v)∈[0,1/4]×[0,1]. All 80 Bernstein coefficients of the polynomial after dividing and clearing denominators are positive.
- `L=e², 1/4≤u≤1, 0≤e≤1/3.` On each u interval [i/4,(i+1)/4] with i=1,2,3 and each e interval [j/12,(j+1)/12] with j=0,1,2,3, all 55 coefficients are positive: 660 checks.
- `L=2e−1/2, 1/3≤e≤7/12.` Split u at 1/2 and e at 11/24; for each of the four rectangles all 44 coefficients are positive: 176 checks.
- If e>7/12, choose L=2e−1/2>K since K<2/3 for 0<u<1.

For clarity, a polynomial on a rectangle is positive if every coefficient of its expansion in the tensor Bernstein basis is positive: the basis polynomials are nonnegative and sum to one. The integer checker obtains the 916 coefficients both by affine change of variables followed by the power-to-Bernstein transform and by a direct denominator-clearing projective substitution. The two coefficient lists agree after their explicit positive rescalings. Run `node verification/certify.js`; no rounding or numerical density grid enters the proof.

## 3. Equality and the separate family extension

If K≥L in the chosen region, the strict difference and V≤e(1−e)/2 show the gain is strictly smaller than h(r). Otherwise the gain is at most h(e)+(1−q³)(K−L)V≤h(r), with equality forcing both e=r and V=0. Conversely, if d=r almost everywhere, tree densities equal r to the power of the number of edges by leaf integration; the completed graphon again has constant degree p+qr, proving equality.

A distinct scoped result for longer paths: among graphons whose symmetric integral operator is positive semidefinite, the conjectured formula and equality characterization hold for **every** path. Indeed the spectral measure of the all-ones vector is a probability measure supported on [0,1]. Write w_j=∫λ^j dμ. Lyapunov's inequality gives w_j≤w_m^{j/m} for j≤m. Every edge subset of a path is a disjoint union of paths, so the positive terms in the completion expansion are bounded by those of the scalar density w_m^{1/m}, while the subtracted term is exact. Equality for p∈(0,1) forces equality in the one-edge bound when m≥2; strict convexity in the moment inequality makes μ a point mass, equivalently T_W 1=r1. This restricted extension uses the usual spectral moment argument and is not a claim about unrestricted longer odd paths.

## Checks and literature boundary

In addition to the symbolic certificate, literal degree and walk counts over every labeled graph on 1–6 vertices and seven rational square-root parameters give 237,069 exact comparisons. A 3,972,969-point floating-point two-block screen guided the search prior to finding the proof; it is not the certificate. The tempting b≥e∫d² is false in general, as documented in the literature in the baseline. The three inequalities above work without it. [Zhao–Wang–Zhou, arXiv:2612.25514v1](https://arxiv.org/html/2612.25514v1#S6) explicitly leaves P4 in their open odd-path direction. No separate proof of this case was located in the searches available at the time; this is not a priority guarantee.
