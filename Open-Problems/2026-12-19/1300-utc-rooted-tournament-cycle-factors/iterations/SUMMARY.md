# Four adaptive passes

1. Changed separator accounting after finding that the final path is searched in the full residual graph. This gives one unit even without further structure. Verified 16,328 pattern-and-budget entries.
2. Tried to reuse the savings at every seed, leading to one-sided proximity and mixed-endpoint survival. The harmonic inequality is analytical; logged a check for 999 values of k. We leave the general two-sided case alone. A finite single-unit triangle-extraction diagnostic found 120 failed rooted instances across 136,736 checks (all the failures at order five).
3. Reframed the extremal construction as a locally transitive blowup. Compared literal directed strong subsets on 192 blowups (38,695 requested partitions) and an independent count-vector Hall calculation (11,079 menus).
4. With two large middle bags, reduced all capacity constraints to one inequality, confirming it against 1,791,474 direct template checks, including 849,845 at or above the proved threshold. Independently swept 3,501,372 one-large-bag profiles (k≤7; no failure at the tested gate) and checked 2,530 distinct-double-type requests (90 fail). These bounded sweeps are not universal theorems and may overlap test families.

Run `node verification/check.js` and `node verification/profile-survey.js`. The latter is a longer survey; neither replay is needed to justify the analytical proofs. The ledger contains 25 evaluated entries (including source controls and analytical instances) and 25 deferred. Counts are not claims of independent hypotheses when the rows are computational instances.
