# Lehmer's conjecture: 100 tested propositions and finite hypotheses

The general question is whether Mahler measures greater than one are bounded away from one. The benchmark example is Lehmer's degree-ten polynomial with measure approximately 1.176280818; it has not been proved to be the global minimum. [Mossinghoff–Rhin–Wu](https://doi.org/10.1080/10586458.2008.10128872) determined the minima in every even degree through 54. The present work does not improve the general state of the art or settle the conjecture.

| IDs | Group | Findings |
|---|---|---|
| H01–H20 | [Salem trace and exact filtering](46a-lehmer-salem-trace.md) | 531,441 monic sextic trace candidates of height ≤4; 974 pass endpoint signs. The exact Sturm audit leaves no Salem-shaped instance with its exterior trace root below 2.03. Two combinations presumed sufficient have explicit counterexamples. |
| H21–H40 | [Resultants and cyclotomic residue](46b-lehmer-resultants.md) | Stable ramified valuations can be read from multiplicities modulo p; ten distinct support/budget screens, none assuming small M implies the budget. A separate exact sign filter rejected 4,472 of 9,840 deliberately restricted test-bank candidates above 1.177. |
| H41–H60 | [Phase, geometry and identifiability](46c-lehmer-phase-and-geometry.md) | Finite Toeplitz tests using a fixed number of Newton sums can be blind even for irreducible reciprocal polynomials. Also an exact independent low-degree control. |
| H61–H80 | [Coefficients, transport, and special families](46d-lehmer-coefficients-and-transport.md) | Exact algebraic controls, including irreducibility/power counterexample and Graeffe brackets for the known example. |
| H81–H100 | [Twenty sparse high-degree slices](46e-lehmer-high-degree-sparse.md) | Among 1,111 exact candidates in degrees 56–72, 115 cyclotomic products and all 996 others above 5/4; no unknowns in these slices. |

**Practical improvement outside the 100 count:** integrating strict Schur endpoint checks at partial coefficient depth reduces complete disk-test calls on the previous exact degree-12 trace search from 15,105 to **14,857** (−248, −1.64%), keeping exactly the same 1,319 disk survivors and 1,001 cyclotomic products. This count was independently replayed. Full scans still have to process partial checks, so no wall-time saving is asserted. See H01–H20 appendix for the proof and replay.

These are 100 explicitly scoped assertions tested by proof, counterexample, or computation, including known controls and parameterized finite families whose membership rules differ. Numbers of enumerated polynomials and experiment configurations do not contribute additional hypotheses.
