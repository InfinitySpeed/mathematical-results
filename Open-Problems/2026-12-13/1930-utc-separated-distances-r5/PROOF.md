# Direction-sensitive rounding on two arcs

[Tripodo, *Separated Euclidean distances in five dimensions*](https://hexagonmath.org/pdf/2612.00034v1), Theorems 1–2 and §§2–5, uses two orthogonal planar arcs with integer labels inherited from one Singer ruler. We use its construction and written estimates as a lemma, re-state the precise input conditions, and prove a different grid passage. No Lean certificate is claimed for the new grid bounds.

## 1. Parameterized version of the published construction

Fix positive R,P,omega,C,h,gamma,beta with gamma>1 and beta>1/2. Set theta(t)=phi+omega(t−3/4), E_c=2R²+P²+C², E(t)=E_c+2RP sin(theta(t)), g(t)=gamma(E(t)+h²)/(2h), and define W0'(t)=E'(t)/(2g(t)). Require |theta|<1 on [0.495,1.005] (so E'>0 there), R omega cos(omega/4)>1, 2R sin(omega/4)<sqrt(E(1/2)), and (1−3/J) beta>kappa>1/2. Here J=10^6, kappa=0.500002, beta=0.500006 and gamma=1.000002 in every certificate. The remainder uses only these hypotheses, not the numerical values of the prior two seeds.

For each prime q tending to infinity put k=q+1, M=k²−k+1, m=floor(k^(1/100)), T=floor(k^(4/5)). There is a translated ruler yielding at least (nu−o(1))k retained sites, where
`nu = 1/2 + integral_[1/2,1] min(1,W0'(t)/beta) dt`.
This is the clipping and discrepancy argument of Tripodo §2. Marks with t<1/2 are weak, others strong; t denotes the normalized ruler position. Same-arc lengths have uniformly o(1) errors from a single smooth increasing profile Q_d of their distinct positive integer differences d. This profile's derivative is at least R omega cos(omega/4)−o(1) uniformly, and native lengths are at most (2R sin(omega/4)+o(1))k². Deletion of all small differences gives d>T and all native lengths diverge uniformly. Cross-arc lengths are within o(1) of k² times a common profile sqrt(2F) evaluated at distinct integer keys divided by k². The relevant key from a strong site t is W0(t)+o(1) uniformly; at the corresponding chart point the derivative of sqrt(2F) tends uniformly to
`v(t)=gamma(E(t)+h²)/(2h sqrt(E(t)))`.
Indeed Tripodo's W'=u'/G and F(W(t))=u(t) give F'=G=g+o(1), W=W0+o(1) and 2F=E+o(1) on an extended compact interval; the order-m rank shifts in the keys are O(m/k), and uniform o(1) physical distance errors are from §3.1. Thus mixed lengths divided by k² are sqrt(E(t))+o(1) and the uniform diameter is at most (sqrt(E(1))+o(1))k². The strict macro gap separates native from mixed distances, including after any fixed scaling and rounding. These are precisely the §§2–4 conclusions used here.

For any fixed nu' below nu, use the first prime >=n/nu'. By the prime number theorem k/n→1/nu'; for sufficiently large n there are at least n survivors. Retain any n sites; all separation properties are hereditary. As nu' can be chosen arbitrarily close to nu, any cap strictly larger than sigma sqrt(E(1))/nu² is valid for all sufficiently large n if the subsequent scaling factor is sigma. This is not a subsequence statement.

## 2. First-order perturbation of lengths

Round each coordinate to a multiple of 1/Q after scaling all positions by a fixed sigma>0. A displacement vector between two rounded points has an additive error e with every coordinate of magnitude at most 1/Q. For all edges their pre-rounding lengths go to infinity uniformly. For such a displacement x, using the derivative of the Euclidean norm and its Hessian,
`| ||x+e||_2 − ||x||_2 | <= ||x/||x||_2||_1 / Q + o(1)`
uniformly over edges. For example along the segment from x to x+e, the Hessian norm of the Euclidean norm is at most 2/||x|| once ||x||≥2||e||, so the Taylor remainder is O(||e||²/||x||). The unit direction is unchanged by scaling.

For native edges, the unit direction is asymptotically in its coordinate 2-plane. A weak edge's normal displacement is O(mr)+O(m²), with r/d≤1/T and d>T; the strong edge's is O(md/k)+O(m); their chord lengths are at least d for large k, using Tripodo §3.2 and the native slope assumption. Since m²/T→0, both proportions vanish uniformly. Thus native rounding errors are at most sqrt(2)/Q+o(1). This conclusion survives any orthogonal rotation within either 2-plane.

For mixed edges, rotate the strong plane by angle alpha. Put
`x=R cos(theta(t)), y=R sin(theta(t))+P,`
`B(t)=sqrt(2)R + |x cos(alpha)−y sin(alpha)| + |x sin(alpha)+y cos(alpha)| + C.`
The weak and strong leading vectors are on these orthogonal planes, with shared fifth discrepancy C. Their small rank perturbations vanish uniformly after dividing the lengths by k², and E(t) stays away from zero. The actual mixed unit direction has l1 norm at most B(t)/sqrt(E(t))+o(1) uniformly, since the weak plane supplies at most sqrt(2)R. B is continuous even at an axis crossing.

## 3. Why the mixed derivative is local

If two mixed distances before scaling differ by more than any sufficiently large fixed bound, rounding cannot leave a small gap (the error of each edge is always bounded by sqrt(5)/Q, non-asymptotically). For pairs within the fixed bound, write their strong parameters t1,t2. Dividing by k² and using the uniform mixed-root estimates gives sqrt(E(t1))−sqrt(E(t2))=o(1) uniformly over all such pairs. The derivative of sqrt(E) has a positive minimum on the strong interval. Therefore |t1−t2|=o(1) uniformly. Both endpoint keys divided by k² lie W0(t1)+o(1); as W0 strictly increases on its extended neighborhood, every intermediate chart parameter is t1+o(1). The mean value theorem on the two normalized, distinct integer keys and the uniform derivative estimate give unrounded difference at least v(t1)−o(1). Each rounded edge loses at most B(t1)/(Q sqrt(E(t1)))+o(1) in the worst direction. Thus a sufficient pair of strict uniform inequalities is
`sigma R omega cos(omega/4) > 1+2sqrt(2)/Q`
and
`sigma > max_t [ 2h( sqrt(E(t)) + 2 B(t)/Q ) / ( gamma (E(t)+h²) ) ]`.
The argument applies whether or not edges share a site. Every actual site distance remains >1 because every unrounded distance grows uniformly and rounding errors are bounded. The usual trivial unconditional l1 bound sqrt(5) also applies and is enough for the million-grid row below.

## 4. Exact certificates

`verify.js` uses intervals of integers scaled by 10^24. All arithmetic floors lower endpoints and ceils upper endpoints, including exact integer square roots and adjacent alternating Taylor enclosures for sine and cosine on |theta|<1.5. The strong chart's positive density derivative before clipping is proportional to cos(theta)/(E+h²), with derivative sign of −(E_c+h²) sin(theta)−2RP since omega>0. The sign expression decreases in t. It follows that its minimum in each cell is at an endpoint, sufficient for a directed integral lower bound. E increases; the cosine maximum on a cell is at an endpoint or at zero if the cell contains zero. Interval combination encloses x, y, B and the pointwise scale ratio.

A second certificate for Q=21,22,27 uses midpoint sums, not the cosine-cell method or the endpoint-minimum retention. The arithmetic explicitly checks 0.32<E<0.71, 0.68<h<0.70, 2RP<0.35, omega<2.5, R<0.50, C<0.001, Q>20, and all baseline tests above. These give E+h²>0.78, |E'|<0.875, sqrt(E)>0.56 with derivative absolute value <0.782, B<1.70 and |B'|<1.77 where defined (for rotated strong plane, its vector derivative norm is R omega<1.25, and l1 is sqrt(2)-Lipschitz). The scale ratio is then 6-Lipschitz by the quotient/product inequalities, and W0'/beta is 8-Lipschitz since its derivative absolute value is bounded by
`(0.35×2.5×0.70/0.5) *(2.5/0.78+0.875/0.78²)<8`.
Clipping at 1 cannot increase the Lipschitz constant. The midpoint maximum plus 6 times the radius encloses the scale; the midpoint minimum minus 8 times the radius lower bounds retention. All cell enclosures are exact and include boundaries. Both methods certify strict positive slack for the same rounded seeds. Decimal diagnostics printed by the verifier are for readability only, not for inequalities.

For Q=21,22,27 use sigma of 1.1711, 1.1632, 1.1325 respectively. Conservative upper bounds from the midpoint replay on sigma sqrt(E(1))/nu² are 0.997919, 0.991183, 0.964921, below the respective caps 0.9981, 0.9914, 0.9651. For Seed A the 32,768-cell directed sum bounds sqrt(E(1))/nu² by <0.851798; linear and mixed slopes exceed one, proving the marginal unrounded cap 0.85180 with no change to the construction. For Q=10^6, scale these same unrounded points by 1.000006 and round: 2sqrt(5)/10^6<0.0000045, so all pairwise gaps remain strictly above one and uniformly diverging single distances remain >1. The fixed additive diameter error is absorbed since 1.000006×0.85180<0.85181. No explicit finite onset or optimal denominator is claimed.
