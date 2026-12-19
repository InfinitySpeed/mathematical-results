# Four adaptive passes — 14 assessed, 36 deferred

| ID | Idea, dependency and completed test | Status |
|---|---|---|
| 01 | Represent exact diameter five as two rooted heights two; direct shortest paths on generated trees. | Confirmed, known setup |
| 02 | Replace all distances by the edge-cut score; literal BFS against exact optimization. | Confirmed, standard identity |
| 03 | For fixed sizes/counts, nonbalanced stars tie; strict transfer refutes. | Refuted |
| 04 | Central split is always balanced; full triple enumeration finds n=12. | Refuted |
| 05 | Maximum differs from continuous envelope by at most O(n^(1/2)); construct comparison by rounding. | Proved |
| 06 | Both optimal branch counts lie a fixed distance from N/(2s); cost inequality. | Proved |
| 07 | Fixed counts permit exact balancing by clipping a rational center; discrete differences. | Proved |
| 08 | Uniform formula preserves not just values but all maximizing triples; exhaustive enumeration n=6..120. | Confirmed analytically and by replay |
| 09 | Uniform formula agrees with sidewise quadratic optimization independent of candidate pruning; n=121..720. | Confirmed |
| 10 | Linear term −5n has asymptotic remainder O(√n); expand envelope and comparison cost. | Proved |
| 11 | At n−1 an even square, residual is 5/4; integrality and explicit witness. | Proved |
| 12 | At n−1 an odd square, same O(1) residual; exact value k−1 from distance-to-multiple bound. | Refuted / exact replacement |
| 13 | All-diameter height recurrence only needs two saturated-child flags; direct Prüfer/BFS controls and center proof. | Proved |
| 14 | Generic recurrence agrees with scoped formula on n≤210; exact replay. | Confirmed |

Passes: 01–04 (literal scope); 05–09 (formula); 10–12 (asymptotics); 13–14 (general check). Hypotheses 15–50 not assessed: closed classifications at diameter six and higher, leading residual for other sequences, stability, near-extremizers and other distance weights. Not counted as tests.

Checks: 115 full triple comparisons, 600 independent side optimizations, 298 square orders, 16,631 BFS checks on two-sided partition trees, 280,392 directly enumerated labelled trees via Prüfer sequences, 28 diameter maxima compared on those trees, and 205 comparisons to the generic height recurrence. The included replay uses machine arithmetic only over these exactly represented small integer ranges.