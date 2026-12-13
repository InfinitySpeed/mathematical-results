# Integer certificates for strict first-coefficient descent

Let A_n be the minimum b_1 of a real cosine polynomial 1+sum_(j=1)^n b_j cos(jx), nonnegative everywhere, with b_j>=0 for j>=2. The size index is a degree bound, so padding means A_(n+1)<=A_n. To prove a strict link it is enough to find a certified lower bound L_n for A_n and a certified upper bound U_(n+1) for A_(n+1) with L_n>U_(n+1). The numerical LP searches here only propose rational data; none of their objective values, sample tests, stopping tolerances or optimality flags are used by the exact certificate checker. This is a continuation of [Mingon Kim's exact finite approach](https://hexagonmath.org/2612.01435v1), not a claim of solving the all-degree open question or finding closed-form endpoints.

## Exact trigonometric evaluations

The integer scales are B=2^100 and Q=10^16. Angles in dyadic primal cells are integers divided by B, while candidate dual atom angles are integers divided by Q. For a fixed dyadic angle T/B in [0,13/4], sum the first 32 terms of the sine and cosine series in fixed-point with directed floor for each term in the recurrence. The initial terms 1 and T/B are exact. After the first update the multiplier on the previous term's error is at most (13/4)^2/12 <1 for cosine and at most (13/4)^2/20 <1 for sine, so the j-th recurrent term has error at most j/B. The first 32 terms therefore have accumulated error at most 496/B. The alternating-series remainders are less than 1/B; the inequalities at powers 64 and 65 are checked as integers at startup. In particular each component is within 497/B. An atom rounded down from its Q-grid to its B-grid costs at most 1/B more per component by the modulus-one derivative bound.

For all higher angles at a given center, the checker starts from one and multiplies by this certified approximation of exp(ix), flooring each real and imaginary component after each complex multiplication. The initial complex approximation error is less than 1000/B in Euclidean norm; each multiplication costs at most 2/B additional rounding. Thus if e_j is the complex error at step j, then e_(j+1) <= (1+1000/B)e_j +1002/B, with e_0=0. For j<=2000 the factor (1+1000/B)^j is less than 2 (bound by the geometric series in 1000j/B), so component error 4096j/B is valid. Every derivative evaluation then has a direct sum-of-absolute-coefficients error bound, with an additional factor j for each derivative order. These constants also cover the small variations in input angle rounding used by the separate cyclic-grid check below.

## Global primal nonnegativity: Taylor, not sampled positivity

Each row specifies integer coefficients p_j=Q b_j and integer lift ell>=0. First certify
F(x)=1+ell/Q + sum p_j cos(jx)/Q >=0
on [0,13/4], which contains [0,pi]; periodicity and evenness then cover the entire real line. Normalize by 1+ell/Q to make the mean exactly one. This yields U_n=p_1/(Q+ell).

For a dyadic cell of midpoint x and radius h, let A be a certified lower bound for F(x), D an upper bound for |F'(x)|, and c a certified lower bound for F'' throughout that cell. A convenient finite bound is
c = F''_lower(x) − |F'''(x)|_upper h + min(0,F''''_lower(x)) h²/2 − h³ sum_j j^5|b_j|/6.
The checker rounds this lower bound down in integer units. Taylor with integral remainder then gives F(x+s)>=A−D|s|+c s²/2 for |s|<=h. Minimize the scalar quadratic over r=|s| in [0,h]: use r=D/c if c>0 and it is inside the interval; otherwise use r=h. All resulting comparisons are exact integer cross-multiplications in the scales above. A cell not certified is split and retried. Thus passing the full cover is a global positivity proof; it does not rely on the candidate-search root list being exhaustive. A simpler global third-derivative-bound checker was also used on the first two degree certificates as a separate computational control.

## Dual moment feasibility with a continuous exact repair

At degree n any finite positive measure mu satisfying m_1=1 and m_j<=0 (2<=j<=n), where m_j is its j-th cosine moment, gives A_n>=−m_0 by integrating an admissible polynomial. A row represents a positive atomic measure mu_0, with rational weights and angles. Use the fixed-point recurrence above to bound its moments. Let E_1>=|1−m_1(mu_0)| and E_j>=max(0,m_j(mu_0)) (2<=j<=n) be the exact rational bounds used by the verifier. On the full circle add the measure with Haar density
2(E_1+sum_(j>=2) E_j) + 2(1−m_1(mu_0)) cos x − 2 sum_(j>=2) E_j cos(jx).
It is nonnegative by the triangle inequality. Its first moment is exactly 1−m_1(mu_0) and its j-th moment is −E_j by orthogonality. Therefore the exact corrected mass is m_0(mu_0)+2(E_1+sum_{j>=2} E_j) and its negative is a certified L_n. Positivity or equality of the floating dual proposal is unnecessary. The cancellation deliberately repairs the estimated moments by a genuine positive continuous measure instead of assuming they are zero.

The published row files contain only exact decimal integers. Aggregating the fractions and comparing them gives each strict link in the ledger. A failed or untested comparison is not treated as an equality or counterexample.


## Nine simultaneous tail coefficient penalties

This uses the signed-trial mechanism of Kim's Theorem 3 and the independently published [global lower endpoint](https://aixiv.online/pdf/2612.01059), L_* = −1.4832005976 <= A_* := inf A_n. For each tested frequency j that passed, the certificate gives a globally nonnegative normalized g_j with first coefficient a_j<L_*, negative coefficient −c_j at frequency j, and nonnegative coefficients at every other higher frequency. These are signed trial polynomials, not ordinary feasible polynomials. The same exact global curvature checker verifies positivity and all sign requirements.

For any admissible f of degree bound n at least the maximum degree of the selected trials, put t_j=b_j(f)/c_j>=0. The polynomial
(f+sum_j t_j g_j)/(1+sum_j t_j)
is admissible in degree n, since each trial's unique negative higher coefficient is canceled by the corresponding coefficient of f, and every other contribution is nonnegative. Taking first coefficients and rearranging gives
b_1(f) >= A_n + sum_j ((A_n−a_j)/c_j) b_j(f)
         >= A_n + sum_j ((L_*−a_j)/c_j) b_j(f).
This proves all nine penalties simultaneously, not merely nine alternative inequalities. For continuous f the same mixture is nonnegative and normalized; the infimum in the continuous class is A_* by Fejér approximation, giving the analogous simultaneous inequality with A_* in place of A_n. Thus every finite primal optimizer of sufficiently large degree has zero coefficient at each listed frequency. In addition every optimal dual measure in that degree satisfies the uniform strict inequality m_j<=−kappa_j for each selected j, where kappa_j=(L_*−a_j)/c_j. To see it, integrate g_j against the optimal dual measure: 0<=m_0+a_j−c_j m_j+sum_(k!=j, k>=2)g_{j,k}m_k<=−A_n+a_j−c_j m_j. The same implication holds for an infinite optimal dual measure, if considered, by applying the same finite trial. No claim is made for an unlisted frequency or an earlier degree. Choosing the degree-100 witnesses alone already excludes 8, 9 and 13 simultaneously for all n>=100.

For n>=280 the following rational decimal coefficients are valid lower choices for (L_*−a_j)/c_j; the checker prints the exact larger fractions from the chosen witnesses. Frequency 9 uses its better degree-100 witness.

| j | Certified penalty at least |
|---:|---:|
| 8 | 0.00647 |
| 9 | 0.01588 |
| 12 | 0.00096 |
| 13 | 0.00543 |
| 16 | 0.00230 |
| 17 | 0.00189 |
| 20 | 0.000189 |
| 21 | 0.00053 |
| 24 | 0.000078 |


## A sixfold narrower certified infinite-degree interval

This is a numerical extension of [Kim's theorem and grid transfer](https://aixiv.online/pdf/2612.01059), with a new proposed and checked rational grid certificate, not a closed form for A_* or a new transfer theorem. At grid size m=2n+1, the symmetric grid optimization has objective B_m = minimum 2 sum p_j cos(x_j) over nonnegative masses of sum one, with nonnegative moments through n beginning at frequency two and x_j=2 pi j/m, j=0..n. Each nonzero grid index represents the total mass of a symmetric pair.

With rho=cos(pi/(n+2)), the degree-n Fejér extremizer constructed from the positive sine vector has nonnegative Fourier coefficients, mean one and first complex Fourier coefficient rho. Convolving an admissible polynomial (or even continuous function) with this kernel preserves the higher coefficient signs and multiplies the first cosine coefficient by rho. Sampling the resulting degree-n polynomial on the grid preserves all moments through n by discrete orthogonality (no frequency wrap as m=2n+1), proving B_m<=rho A_*. Conversely, convolving a feasible symmetric grid measure with the same kernel yields a feasible cosine polynomial of degree at most n, proving A_*<=rho B_m. Density of the finite polynomials for this extremum follows directly from Fejér means.

The upper grid proposal is a nonnegative rational weight vector. Add H integer units to its zero-angle weight, where H is the least nonnegative integer dominating all certified negative lower moment margins. This makes the normalized grid measure feasible and gives an exact upper B_m. For the lower, each nonnegative multiplier vector Y produces the inequality
B_m >= min_j (2 cos(x_j) − sum_(k=2)^n Y_k cos(k x_j)),
because for any feasible weights the average of what is subtracted is nonnegative. Substituting certified lower/upper cosine values as appropriate gives a rational lower. Cosines are evaluated on a single reflected grid and table lookup is exact by kr modulo m. The checker uses Machin's alternating arctangent formula for pi, fixed-point Taylor evaluation with conservative per-entry enclosure, and a certified lower for rho. Both derived bounds on B_m are negative, so using a lower bound for rho is valid in both lambda/rho (lower for A_*) and rho U (upper for A_*). The rational lower and upper fractions are emitted by the verifier. Their outward-rounded interval is narrower than the 2,047-grid-point benchmark.
