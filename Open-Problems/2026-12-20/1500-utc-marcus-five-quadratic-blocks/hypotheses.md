# Adaptive ledger: 13 assessed, 37 not tested

Round 1 — Decompose the two comparison objects:
1. Multiplication norm groups by total exponents: proved by Fischer orthogonality.
2. Permanents group by packet multiset, not just total: proved by direct expansion.
3. Inserting a pure monomial changes only its own packet factorial and multiplicity: proved.
4. Independent integer oracles agree on signed cases: 1,200 checks.

Round 2 — After seeing different groupings, seek positivity without excluding all collisions:
5. Nonnegative coefficients suffice for D1 at every count: proved, 600 checks for the more general form.
6. Complex coherent sums per fibre suffice: proved, no claim of complex numeric sampling.
7. One arbitrary signed or complex form with remaining monomials suffices: proved, 600 signed controls.
8. Disjoint coordinate supports give collision-free choices and equality if the chosen direction is outside those supports: proved, 120 controls.

Round 3 — After isolating the inserted pure-packet weight, vary degree and insertion:
9. Labelled packet partition gives W_N <= a!: proved.
10. A common normalized inequality works for all k>=2 and r>=1: proved, 120 scalar controls.
11. The coefficient cannot decrease even with many forms: proved via disjoint supports; checked in 30 parameter pairs.

Round 4 — Try to remove coherence:
12. Every exponent fibre contributes nonnegative D1 for rank-two products: refuted, exact contribution −24.
13. That counterexample also falsifies full D1(5): refuted by exact evaluation, full gap +8.

The remaining 37 design slots were not tested. No untested scenario was included in these counts; control instances were not counted as distinct hypotheses.
