# Hypothesis ledger

Four adaptive rounds, 22 assessments, 28 not tested. Graphs, core seeds, and coefficients are controls, not different hypotheses.

| ID | Round | Idea and result |
|---|---|---|
| H01 | 1 | Whole-path blue: direct collapse yields exactly the marked endpoint condition. Proved. |
| H02 | 1 | A proper partial blue run of size ≥2 could survive. Refuted by its boundary. |
| H03 | 1 | Isolated path seeds with both neighbors white are the only other internal pattern. Proved. |
| H04 | 1 | Core tests for all sparse patterns are independent of length. Proved via virtual leaves. |
| H05 | 1 | One-internal-vertex support may allow blue when just one endpoint is white. Refuted by the unique white neighbor. |
| H06 | 2 | Distinct endpoint choices could be incompatible at the core. None in 419,488 non-whole-path seeds; disproved structurally by intersection closure. |
| H07 | 2 | Two closures suffice instead of enumerating all possible core supersets. Proved, from least closed superset. |
| H08 | 2 | Both ends free produce unrestricted path independent sets. Proved. |
| H09 | 2 | Both ends blocked shorten the available path by two. Proved. |
| H10 | 2 | Sparse and dense seed sets need inclusion-exclusion. Not needed: the full extension subsumes every seed choice. |
| H11 | 2 | A simple shortcut preserves the zero-internal availability flag exactly. Proved when the original route is absent. |
| H12 | 3 | Even in the parallel-route case the flag is unchanged. Refuted: 1,818 flagged length-two/degree-one gaps. |
| H13 | 3 | The flag change has the favorable sign even with a retained edge. Proved. |
| H14 | 3 | The first recurrence boundary l=2 holds with no other correction. Proved, with H12 exception. |
| H15 | 3 | The l=3 boundary has an extra sparse term. Refuted by the middle and endpoints count. |
| H16 | 3 | Beyond the boundaries the sparse sequences have the standard path recurrence. Proved. |
| H17 | 3 | The dense term has correction t²(1+t)^(l−2) after the two predecessors. Proved. |
| H18 | 4 | All adjacent degree-two pairs in any minimal counterexample are reducible. Proved, including the triangle twin case. |
| H19 | 4 | Any cactus yields an allowed reduction. Proved by the end-block argument; 75 two-cycle controls. |
| H20 | 4 | For any fixed simple base the finite 0/1 subdivision cube determines validity at every subdivision length. Proved. |
| H21 | 4 | A length-only homogeneous order-three recurrence follows. Proved by eliminating the fixed marked-core term. |
| H22 | 4 | Exact internal counts reduce to one binomial coefficient per degree and core seed. Proved; no general bound in core order. |
| H23–H50 | — | Not tested in this occurrence. |

Rounds were adaptive: local states prompted the virtual-leaf union test, which simplified boundary counts and exposed the parallel route; the signed shortcut then supplied the global minimal-counterexample consequence.
