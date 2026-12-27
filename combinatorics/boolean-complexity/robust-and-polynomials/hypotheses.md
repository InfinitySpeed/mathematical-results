# Adaptive test ledger
Four iterations; 16 scoped obligations checked, not 50 hypotheses. Finite controls are observations, not separate hypotheses.

| ID | Idea tested | Result |
|---|---|---|
| 1.1 | Apply the standard robust Boolean model directly | Fails the continuous promise: a low coordinate can coexist with arbitrary middle coordinates. |
| 1.2 | Treat the original reported upper bound as the current limit | Rejected after checking Bae v2; a quantum route is available indirectly. |
| 1.3 | Use the last stage of cubic amplification and filtering alone | Refuted for this recurrence, already at one coordinate; exact opposite signs and continuity at q_1=3/4. |
| 1.4 | Keep the exact cubic stage in the allowed probability range | Proved by the factorization 1−q(3−4q)^2=(1−q)(1−4q)^2. |
| 2.1 | Aggregate all stage failures by a product | Proved range [0,1] and that p>1/3 enforces q_k<2/3. |
| 2.2 | Bound loss on a low coordinate using that product | Proved by 1−4q/3≥(1−q)^2 on the enforced interval. |
| 2.3 | Allow arbitrary behavior of gray filters | Proved: only the distinguished low coordinate needs a lower bound. |
| 2.4 | Contradict bounded weight at the chosen stage | Proved with 9^K≥300m and the exact constant 2400/2187. |
| 3.1 | Choose summable errors from linearly growing binomial degrees | Proved by explicit lower-tail bound and checked integer powers. |
| 3.2 | Control all-high false positives with shrinking mass | Proved q_k≤q_(k−1)/2 and product ≥2/3. |
| 3.3 | Retain square-root degree despite retaining all stages | Proved via the exact weighted degree series and K minimality. |
| 3.4 | Ensure global boundedness, symmetry and rational coefficients | Proved from weight positivity, inclusive cube invariance and identical filters. |
| 4.1 | Check filters with binomial expansion and a Pascal convolution | Exact match on 273 rational controls in 21 stages. |
| 4.2 | Factor common amplification out from each point weight | Independent integer evaluator matches the direct evaluator on all 341 controls. |
| 4.3 | Check the original promise, including mixed gray/low vectors | 264 exact low, 38 exact high, and 39 unpromised range-only tests. |
| 4.4 | Check scalar and degree bound constants without floating point | All rational and integer inequalities passed. |

Uncompleted (not tested): finite optimum from multivariate extremal-polynomial duality; sharpening the universal constant via minimax filters. The positive construction is analytical, not inferred from grid checks.
