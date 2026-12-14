# Research ledger

Four checks in three iterations, not a 50-hypothesis sweep.

| ID | Iteration | Actual test or proof | Result |
|---|---:|---|---|
| H01 | 1 | Cap reciprocal demand at s and count all short blocks ending at each point. Compare against the top k elements. | Proves the asymptotic upper coefficient 1−1/e (≈0.63212). |
| H02 | 2 | Charge the necessary omissions on disjoint even-start singleton-vs-pair collision patterns. | Gives a coefficient below 0.624 by the same integral comparison. |
| H03 | 3 | Add disjoint triple-vs-pair collisions and prove that the shared odd points have more than one unit of cost left after the first charge. | Proves 0.613; see the theorem and exact rational replay. |
| H04 | 3 | Compare the inequalities with exhaustive small valid sets and check the collision charges in finite controls. | No conflicts: 2,314 small valid sets and 5,614 pattern weights checked. This is diagnostic, not the proof. |

Further possible longer-block charges, multiscale harmonic weighting and an o(n) conclusion were not tested. No asymptotic lower-bound improvement or solution of Erdős #357 is claimed.
