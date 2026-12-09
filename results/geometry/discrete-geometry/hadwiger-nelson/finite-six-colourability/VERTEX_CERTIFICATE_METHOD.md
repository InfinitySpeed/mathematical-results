# A finite Hadwiger–Nelson vertex certificate using better local repair and crossing bounds

This note concerns a guarantee of six-colourability for finite unit-distance graphs. It does not settle the chromatic number of the plane. Its precise computational outcomes are in the accompanying logs, which report both box checkers separately.

## Analytic changes

Use the random partial-wave placement, anchored in O'Neill–Kirkby–Astra–Fable, [Six colours suffice ...](https://charlesponeill.com/maths-releases/hadwiger-nelson/), November 2026. Every fixed placement has \(Y+(X+L)/3\ge1\) if the graph is not six-colourable, by the two-conflict repair proved in TWO_CONFLICT_REPAIR.md. Therefore the coefficient of \(m\) before the forest terms is improved from \(p_V-\beta_V/2\) to \(p_V-2\beta_V/3\), with the original partial-wave colouring and star excess \(\beta_V=901/10^{12}\).

Use the same unit-circle arc multigraph and independent-edge halving as O'Neill et al., Lemmas 28–29. In their notation the resulting random simple graph \(F\) has \(\mathbb E e(F)=m\) and its crossings in the sampled drawing have expectation at most \(\operatorname{cr}(D)/4\). The degrees of the original unit-distance graph therefore satisfy
\[
\frac12\sum_v \left(d_v-\frac{2m}{n}\right)^2
 \le n(n-1)+m-\frac{2m^2}{n}-4B(m)
\]
for any lower bound \(B(m)\) on the expected abstract crossing number of \(F\). We use the maximum of the following rigorously applicable lower bounds, or equivalently the minimum of the resulting variance ceilings.

1. For a finite set of permissible integer sample sizes \(k\), apply the original Lemma 27 with the universal bound \(\operatorname{cr}(G)\ge6M-C(N-2)\) for simple graphs on \(N\ge3\) points. This gives
\[
B_k(m)=6m\frac{(n-2)(n-3)}{(k-2)(k-3)}
-C\frac{n(n-1)(n-2)(n-3)}{k(k-1)(k-3)}.
\]
The conservative configuration uses the original published \(C=266/9\). The full-stack configuration additionally uses Ali Uyar's [December 2026 preprint](https://doi.org/10.5281/zenodo.24852157), Theorem 1.2(2) and (3), reporting the slope-5 intercept \(45/2\) and simple 5-plane cap \(160/23\). In the latter configuration \(C=45/2+160/23=1355/46\): delete edges with at least six crossings until the 5-plane cap applies, and apply the slope-5 inequality to the remaining simple graph. If the original edge count is already under the cap, apply the slope-5 inequality directly.

2. Apply the crossing cubic bound from Uyar's Theorem 1.1 at density threshold \(\delta n\), with coefficient \(1/D_0\). For any fixed \(m\ge3\delta n/2\), the affine function
\[
\ell_m(x)=\frac{3m^2x-2m^3}{D_0n^2}
\]
is a global lower bound on \(\operatorname{cr}(G)\) for all simple graphs on \(n\) vertices with \(x\) edges. For \(x\ge\delta n\), this follows by convexity of \(x^3\) and the cubic bound. For \(x<\delta n\le2m/3\), it follows because \(\ell_m(x)\le0\) while the crossing number is nonnegative. Taking expectations gives \(B_{\mathrm{cubic}}(m)=\ell_m(\mathbb E e(F))=m^3/(D_0n^2)\). The conservative configuration uses \((\delta,D_0)=(18,26.908)\), which Uyar derives from the previously published slope-5 line plus his edge-ordering argument, and not his new structural drawing inequalities. The full-stack version uses \((20,26.584)\) and inherits its stronger structural assumptions. The Uyar preprint reports Lean algebraic verification under explicit drawing interfaces; it is not independently refereed. This certificate takes the stated crossing theorems as cited premises and does not formalize their topological interpretation or our new repair lemma in Lean.

Each affine-sampling variance upper bound is decreasing in \(m\) for the chosen samples. The cubic variance \(n(n-1)+m-2m^2/n-4m^3/(D_0n^2)\) decreases throughout its active range (differentiate at and above \(3\delta n/2\)). Taking the minimum of all affine candidates and the applicable cubic candidate preserves monotonicity, including the transition at the cubic threshold, so each variance value at a box's smaller endpoint is safe.

The rest is identical to the cited partial-wave proof: the same geometric forest bounds, cap/collision formulae, analytic constants and logic of the box search. The updated lemma and variance improve only its inputs, not its acceptance test. We optionally use the exact rational lower bound \(314159265358979323846/10^{20}<\pi\), proved by the strictly alternating Machin series, in place of \(314159/10^5\) in the published angular formula. It slightly tightens the same upper bound on the same monochromatic probability. The box checkers share the geometric routines/data as in the original implementation, but subdivide boxes and evaluate the final inequalities differently.

## Replaying both computations

The copied authors' code and data are pinned by SOURCE_COMMIT. The candidate programs cubic_published_check.py and cubic_full_check.py call their corresponding independently written cross-check. The arithmetic uses exact Python integers and fractions. For example:

    python cubic_published_check.py 10695
    python cubic_full_check.py 10700

The lower order then follows automatically by padding with far-away isolated points. Report only orders that both tests pass. A failing certificate only indicates the proof method did not close the next order; it is not a graph requiring seven colours.

## Density-tailored affine crossing certificates

The ordering programs add a stronger certified family of lines using Uyar's Lemmas 4.1 and 4.2, applied with the published slope-5 line and no marked-crossing step in the conservative version, and with his full-stack slope-5 and simple 5-plane bounds in the stronger version. For each of 79 lines in each arm, opt_order.py searches a rational parameter \(p\), integer \(k\), and rational outer sampling probability \(q\). An independent verifier, verify_order_lines.py, recomputes all 158 inequalities by direct finite binomial summation in Python rational arithmetic; inspect verify_order_lines.log. The ordering lemma gives \(\operatorname{cr}(G)\ge A M-BN\) with the coefficients in its equation (7). Standard independent vertex sampling converts the inequality into \(\operatorname{cr}(G)\ge (A/q^2)M-(B/q^3)N\), valid for \(q\in(0,1]\). We round the slope down and the intercept up at denominator \(10^{14}\), preserving the lower bound. Since each is affine in the simple sample edge count, it can replace \(B(m)\) after taking expectations. The maximum over all crossing lower bounds is valid. These are pointwise affine bounds, not a single global conjectural cubic constant.

The file cap22_params_B268435456.json records the tighter angular upper bound, using exactly the original partial colouring and same author-proved interval formula but 2^28 bins instead of 2^26, with an explicit rational lower bound on \(\pi\). Its computation used cap14_global_angle.cpp, compiled with signed-integer-overflow sanitization (no signed overflow occurred), and angle_boost.py. Both point checkers then confirm whichever improved orders pass. To reproduce, from this directory:

    python verify_order_lines.py
    HN_PARAMS=cap22_params_B268435456.json python ordering_published_check.py 10700
    HN_PARAMS=cap22_params_B268435456.json python ordering_full_check.py 10706
