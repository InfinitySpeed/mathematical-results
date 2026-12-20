# Hypothesis ledger

Four adaptive rounds. The counts below are structural hypotheses, not counts of test instances.

| ID | Round | Assessment and outcome |
|---|---:|---|
| 01 | 1 | Plain polygon state reduces to a scalar per face: proved; direct ideal replay. |
| 02 | 1 | Pyramid face lattice has two independently bounded layers: prior product structure, fixed by using ordered endpoint vectors. |
| 03 | 1 | Prism requires shared bottom, not two independent endpoints: proved, agrees with direct ideal oracle. |
| 04 | 2 | Shared edge choices depend only on two incident vertex states: proved. |
| 05 | 2 | Cyclic product equals trace in every n: proved; direct small oracle. |
| 06 | 2 | General polytope product replaces the segment by its nonempty face poset: proved, no chain assumption. |
| 07 | 2 | Same positive weights extend from cycles to arbitrary graph incidence posets: proved. |
| 08 | 2 | All product-family h* coefficients recover by the standard finite binomial transform: proved. |
| 09 | 3 | All matrices are positive definite and unimodular: proved; 64 Gram comparisons. |
| 10 | 3 | Fixed-dilation side counts are strictly log-concave: refuted, strictly log-convex instead; 42 controls. |
| 11 | 3 | Hankel positive semidefiniteness follows uniformly: proved. |
| 12 | 3 | A proper interval can share largest growth rate: refuted by strict principal-submatrix bound. |
| 13 | 3 | Dominant exponential prefactor is one: proved. |
| 14 | 4 | At first dilation proper prism windows are all chains: proved. |
| 15 | 4 | First-dilation recurrence orders equal six and ten: proved; determinant, characteristic, and squarefree replay. |
| 16 | 4 | Small first-dilation states extrapolate to all n: proved and checked on 28 cases. |

IDs 17–50 were not tested. No claim is made for face vectors or h* real-rootedness. Exact replay: 21 direct ideal counts, 64 Gram windows, 28 first-dilation controls, 42 strict log-convexity controls, three independent characteristic polynomials and squarefree replay modulo 101.