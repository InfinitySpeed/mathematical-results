# Adaptive hypothesis ledger (15:00 UTC, 13 December 2026)

Four stages. **18 investigated and 32 not tested**, rather than counting a profile or specimen as a separate structural hypothesis. Numerical optimization is marked as such and is not used as a proof of nonexistence.

| ID | Stage and hypothesis | Test and outcome |
|---|---|---|
| H01 | 1: a rank-two flat of four columns might be ruled out by a linear map on the holes | Confirmed as a known-case replay: 61 normalized four-column patterns; in every case some linear map takes all holes to ±1. The quotient bound 7/t gives a contradiction for the target. |
| H02 | 1: non-full rank-two triples with 25 ternary sums might already be excluded by ordinary theta | Numerical upper bound about 4.99654 for all six normalized triples with this hole count; the same class/rigorous exclusion is in the December 12 note. |
| H03 | 1: rank-three six-column cases might be excluded by copied rank-two linear projection alone | Failed: only 97,572 of 219,900 normalized valid sextuples pass the single-character ±1 test. |
| H04 | 1: after previous flat exclusions, two compatible cosets of a hyperplane suffice | Proved as a known-case replay: after removing four-column lines and the already excluded triple class, 92,536 cases remain; 92,176 admit this certificate. A clique of 98 in the 343-point quotient gives theta ≤3.5 via vertex transitivity. |
| H05 | 1: all 360 remaining sextuples belong to very few orbits | Finite calculation: two basis/sign/permutation orbits (216 and 144); ordinary theta approximately 3.38776 and 3.01451. The December 12 note already rigorously excludes them. |
| H06 | 2: the same elementary hyperplane trick excludes all relevant five-column flats | Refuted: only 444 of 6,462 patterns surviving the subsidiary flat checks have a hyperplane without a hole. Follow-up ordinary-theta screening found persistent classes; public note has the stronger nonnegative-theta baseline. |
| H07 | 2: binary prefix multiplicities constrain short support patterns of one dual direction | Proven general fiber test. Literal cyclic convolution for 4–8 nonzero coefficients; critical maxima 3, 7, 13, 28, 58 respectively. Weight-four exclusion was already known. See iterations. |
| H08 | 2: product Fourier weights detect cases not seen by the maximum binary clique | Confirmed; leads to the joint budget rather than keeping only the best binary prefix. |
| H09 | 2: the degree-13 one-variable character sum is a constant for an independent code | Proved by finite character orthogonality. |
| H10 | 3: the character identity survives an independent literal ternary replay on small controls | Confirmed on four exact matrices (independent witness, duplicate-column and zero-column corruptions, and a rank-three control). |
| H11 | 3: positivity at the standard spectral parameter rejects single spectrum profiles | Certified by rational endpoints: 32 of 177. |
| H12 | 3: all weight-five dual words must use all three magnitudes | Proved; only two cyclic classes remain. |
| H13 | 3: two individually passing profiles can exceed the budget jointly | Certified pair census: 86 incompatible class pairs. |
| H14 | 3: the seven classes individually exceeding half of the budget can occur more than once in total | Refuted rigorously; at most one direction across all seven. |
| H15 | 3: grid search over other common nonnegative spectral parameters rules out another individual class | Negative numerical control: no additional exclusion on 501 equispaced parameters between −1/2 and 1/(2cos(π/7)); no continuous optimality claim. |
| H16 | 4: all 13 polynomial coefficients, normalization and first two incidence moments alone are incompatible | Refuted by an exact integer histogram, independently from floating solver tolerances. |
| H17 | 4: the rank-two triple and rank-three quadruple incidence congruences and feasible plane counts make the aggregate model empty | Refuted by the stronger supplied integer histogram. No actual code is produced. |
| H18 | 4: an independently implemented polynomial evaluation catches incompatible coefficient arithmetic | Confirmed: group-algebra trace at 14 distinct integer arguments gives the required constant exactly. |
| H19–H50 | Not tested | No claims about joint flat realizability, independent checks with each labelled subspace, rank-four eight-column optimization, exact linear Shannon capacity, or unrestricted equality/separation. |
