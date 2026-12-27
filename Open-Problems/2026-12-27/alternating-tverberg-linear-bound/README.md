# A joint linear bound for alternating Tverberg partitions

## Scope and prior work

Edgardo Roldán-Pensado, *Alternating Tverberg partitions with tolerance*, [arXiv:2612.40327v1](https://arxiv.org/html/2612.40327v1), Question 3. Theorem 2 and Corollary 1 give the previous joint dependence $O(dr\min(d,r))$. The bound below answers Question 3; Questions 1 and 2 and exact general thresholds remain open. The tolerance block argument follows the author's Equation (1). See also García-Colín, Raggi and Roldán-Pensado, [arXiv:1606.01559](https://arxiv.org/abs/1606.01559).

## Theorem
For all integers d≥1, r≥2, t≥0, the cyclic alternating partition of every order-type homogeneous ordered sequence of n≥rt+12d(r−1)+1 points in R^d has tolerance at least t. Consequently c_t(d,r)≤rt+12d(r−1)+1. This gives a complete affirmative answer to Question 3 of Edgardo Roldán-Pensado, "Alternating Tverberg partitions with tolerance", arXiv:2612.40327v1 https://arxiv.org/html/2612.40327v1 §5 lines 312–316. The joint asymptotic dependence O(dr), compared with best located O(dr min(d,r)) (Theorem 2 and Corollary 1, plus prior 2017 bound). Combine pointwise with all public and exact cases, do not claim new numeric improvement where old is stronger. For d=r=1000, public Theorem2 gives 499,501,000 (Cor1 not better at r≤d+1), new bound 11,988,001, factor about 41.67; asymptotic ratio grows with min(d,r). Exact c0 still unknown for d≥5,r≥4, particularly (5,6), and Questions 1 and 2 (exact t dependence and equality with moment curve) not resolved. No claim of optimal constant 12. Generic Tverberg dimensional lower bound Ω(dr) is already known; new result gives correct joint order of magnitude.

## General probabilistic variation lemma (stronger than geometric specialization)
Let v_1,…,v_n be nonzero vectors in R^r with coordinate sum zero. For any collection of consecutive index intervals with pairwise disjoint sets of consecutive edges, each interval containing, for every j∈[r], some v_i whose coordinate j is strictly positive, draw ONE common vector Z of independent standard Cauchy coordinates (density π^−1(1+z²)^−1). The expected number of sign changes of Z·v_i along each such interval is strictly greater than 1/12. Thus if every real linear combination of coordinates has at most D sign changes after discarding zeros, the number of these complete intervals is strictly less than 12D. Works with arbitrary nonperiodic colors, any crossing budget D, no geometric dimension assumption. Strict positivity of some coordinate at every row ensures each row nonzero and projected values almost surely nonzero.

### Complete proof of lemma
Fix one interval; shift its start to index 0. Normalize its first row x=v_0/||v_0||_1. Sum zero gives negative set N={j:x_j<0} and ∑_{j∈N}|x_j|=1/2. For each such j fix a row y=v_{i(j)} in interval with y_j>0. Necessarily i(j)>0. Write a=−x_j∈(0,1/2], A=∑_{i≠j}x_i Z_i, B=∑_{i≠j}y_i Z_i. Given positive Z_j and u=aZ_j, set G={|A|<u and max_{i∈N\{j}}|x_i Z_i|<u}, with empty max zero. Cauchy stability implies A has scale 1−a (characteristic function product e^{−|s|∑|x_i|}), and tail P(|Cauchy(scale b)|≥u)=2 arctan(b/u)/π≤2b/(πu). Union bound over A and the negative terms:
P(G)≥1−[2(1−a)+2(1/2−a)]/(πu)=1−L/u, L=(3−4a)/π>0.
Distribution of remaining Z_i is symmetric under global negation. G invariant, B odd, hence P(G∩{B≥0})≥P(G)/2. On this event initial projection x·Z=−u+A<0 and y·Z=y_jZ_j+B>0, forcing a sign change (even if some intermediate projection zero; almost surely none). Mirror for negative Z_j, A absolute unchanged, B≤0: projected signs opposite. For either sign, |x_j Z_j| strictly exceeds all other candidate absolute terms, so events across j∈N are disjoint, and the two signs are disjoint. Note only negative-start coordinates need the maximum restriction.
Density of u=aZ_j on positive half-line is a/[π(a²+u²)]. Integrate each sign and add; half factor cancels. Denote E_j union of the two dominant-sign events with u≥L.
P(E_j)≥∫_L^∞ a/[π(a²+u²)](1−L/u)du.
For u>0, 1/(a²+u²)≥u^−2−a²u^−4. Since factor 1−L/u≥0, integrate:
∫_L∞ u^−2(1−L/u)du=1/(2L); ∫_L∞ u^−4(1−L/u)du=1/(12L³).
Therefore P(E_j)≥a/(2πL)(1−a²/(6L²)) = a/[2(3−4a)] (1−π²a²/[6(3−4a)²]).
This is strictly >a/6 because equivalent to π²a<8(3−4a)², true for 0<a≤1/2: π²a<8 and RHS≥8. Sum disjoint events over negative indices yields >1/12. Any event forces at least one sign change. Same Z is used for every interval; linearity of expectation, not independence, gives global claim. QED.

## Geometric application
Suppose convex hulls of r color classes have empty common intersection. They are nonempty for the claimed n. In (R^d)^r their product compact convex set is strictly separable from the diagonal linear subspace. The separating functional annihilates diagonal, so its blocks g_i sum zero. Minima of g_i over their color hulls have positive total; add constants summing zero to equalize minima to this positive total/r. Thus obtain affine f_i with ∑f_i≡0, each f_j(x)>0 for respective color j (public §4 equation (4), credited). Set v_i=(f_1(x_i),…,f_r(x_i)); satisfies lemma.
Order-type homogeneous means all (d+1)-point ordered orientation determinants have one common nonzero sign. Every affine h has ≤d sign changes along ordered sequence after omitting zeros: otherwise choose d+2 points on which signs alternate; the signed simplex minor affine dependence has alternating nonzero coefficients; applying h gives zero sum of all terms of the same strict sign, contradiction. This is equivalent to public crossing observation §2 (credit earlier paper Lemma 2.2); we supplied determinant proof. In particular every affine linear combination ∑Z_i f_i has variation≤d. With cyclic colors, take intervals of exactly r points starting at indices 1, 1+(r−1),…,1+(12d−1)(r−1). Each complete, disjoint edge sets (share only endpoints); last ends at 12d(r−1)+1. The lemma gives expected sign changes >12d/12=d, contradiction. Thus c0≤12d(r−1)+1 exactly, no off-by-one.
For tolerance, apply author's public equation (1), c_t≤c0+rt: split into consecutive r-point blocks with possibly shortened last one; remove every block containing a deleted point, losing at most rt points, and the remaining sequence remains cyclic alternating (full block deletion preserves residue alignment, last partial block only at terminal). It contains at least c0 points and order-type homogeneity hereditary. This proves general theorem, with tolerance reduction credited.
Equivalent quantitative formulation for general color sequence: if number of edge-disjoint complete-color intervals is ≥12d, all hulls intersect. This stronger sufficient criterion is not restricted to cyclic coloring; orientation homogeneous can be replaced by any family with uniform affine sign budget D.



These are mathematical proofs, not formal Lean certification. Priority is not guaranteed; no claim is made about results outside the stated hypotheses.


## Reproducibility

Run `node verify.js` with Node.js. The accompanying `verification.log` records a successful independent replay. The finite exact checks supplement the general proofs; they are not a substitute for them.
