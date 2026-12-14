# Pre-test gate: integer closed-neighborhood domination on grids

2026-12-14 00:00 UTC rotation. For (G=P_m\square P_n), minimize sum of labels from `{0,...,k}` with every closed neighborhood of weight at least k. The full all-m,n,k computation problem is open in the [indexed problem](https://aixiv.online/problems/integer-k-domination-number-of-grid-graphs).

Primary baseline: [Chengyi Fang, Exact integer domination on three- and five-row strips, Theorem 1 (Dec. 9)](https://hexagonmath.org/pdf/2612.00870v1): three-row demand 3 has floor((11n+8)/5); five-row demand 2 has floor((23n+26)/10) minus the indicator of nine listed widths. Prior three-row demand 2: [Lee–Liu formal proof and sources](https://www.trureturing.org/research/lee-liu-2025-integer-two-domination-three-row/), specific to three rows; high demand does not follow. [Fang's five-row cylinder](https://hexagonmath.org/2611.01344v1) concerns a different graph. This is not tuple domination, rainbow domination, ordinary grid domination, or bootstrap percolation.

Test scope: demand >=4 on three rows and, if useful, other strip widths; try exact transfer-state closure and analytically certified constructions/limits. Searches found no exact three-row open-strip formulas for demands 4 and 5. No mathematical tests run before this archive; no claim of exhaustive priority.
