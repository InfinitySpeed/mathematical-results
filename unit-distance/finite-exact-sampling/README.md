# Finite planar unit-distance bounds by exact vertex sampling

For n distinct planar points, let u(n) denote the maximum number of pairs at unit distance. The calculation gives u(40) ≤ 168, u(50) ≤ 230, u(100) ≤ 603, u(200) ≤ 1607, and u(500) ≤ 5841. These are upper bounds, not exact values. The finite comparison uses the published inequalities named below and does not claim optimal constants or an exponent improvement.

| n | Ágoston–Pálvölgyi Proposition 12 | Direct newer crossing inputs | Also sample a fixed number of vertices | Combined with deletion |
|---:|---:|---:|---:|---:|
| 30 | 113 | 113 | 113 | 101 |
| 35 | 142 | 140 | 140 | 133 |
| 40 | 172 | 168 | 168 | 168 |
| 50 | 239 | 230 | 230 | 230 |
| 60 | 314 | 297 | 297 | 297 |
| 100 | 672 | 603 | 603 | 603 |
| 200 | 1908 | 1613 | 1607 | 1607 |
| 300 | 3521 | 2859 | 2849 | 2849 |
| 500 | 7624 | 5859 | 5841 | 5841 |

Most of the gain against Proposition 12 comes from applying newer published inequalities. The exact fixed-size sampling adds a separate improvement against applying those same newer inputs directly. For example, the 200-point upper bound moves from 1,613 to 1,607 at that second step. We did not find a standalone public table at these sizes containing these deductions. The older [31–51 table](../../results/geometry/discrete-geometry/unit-distance/finite-31-to-51/README.md) compared only with deletion and the global common-neighbor count; it did not use Proposition 12. The combined column replaces it where stronger.

## Derivation

For a unit-distance graph of minimum degree at least three, apply the circular-arc multigraph construction and Lemma 5 of [Ágoston–Pálvölgyi](https://arxiv.org/html/2006.06285). Write m for its number of unit distances and let C(n,m) denote the minimum crossing number over all simple n-vertex, m-edge graphs. The arc multigraph has 2m edges and multiplicity at most two, and thus has crossing number at least 4C(n,m). Combining the arc drawing's crossings with the intersections at its vertices, and bounding that total by n(n−1), yields

    4C(n,m) + W(n,m) ≤ n(n−1),

where W(n,m) = n binom(d,2)+rd for 2m=nd+r and 0≤r<n, by convexity of integer degree pairs. This also follows from the proof of their Proposition 12 before substituting the crossing lower bound.

Suppose a published linear simple-graph crossing lower bound is cr ≥ a m−b(n−2). Take a good crossing-minimal drawing and choose exactly k vertices uniformly without replacement, 4≤k≤n. Each edge survives with probability p2=k(k−1)/(n(n−1)). Each crossing involves four distinct endpoints and survives with probability p4=p2(k−2)(k−3)/((n−2)(n−3)). The inherited drawing need not be optimal, but its crossing count is at least the published lower bound in each induced subgraph. Taking expectations gives

    C(n,m) ≥ ceil((a m p2 − b(k−2)) / p4).

Every integer k is tested in the sampling column. Direct application uses k=n. This inference uses exact finite sampling probabilities, not limiting powers of k/n. The ceiling follows from the integer crossing count.

The five lines (a,b) are (1,3), (7/3,25/3), (37/9,155/9), (5,203/9), (6,266/9). Sources: older lines cited in the proof of Theorem 7 of [Büngener–Kaufmann](https://arxiv.org/html/2409.01733v2); their Theorem 6 for the middle two newer lines; and the proof of the improved crossing lemma in [Büngener–Franz–Kaufmann–Pfister](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.GD.2026.33) for the slope-six line. The slope-six line remains valid below 7(n−2) because the slope-five line then dominates it. We also apply the published cubic lower bounds with exact constants 1/29, 1500/41209 and 648/17689 at their indicated density thresholds (see the two papers and Ágoston–Pálvölgyi's Lemma 2).

If the minimum degree is at most two, deleting that vertex leaves at least m−2 unit distances, so the complete procedure allows m≤U(n−1)+2 without requiring the arc argument. It also enforces ordinary deletion and uses the prior [low-degree-block recurrence](../../results/geometry/discrete-geometry/unit-distance/finite-31-to-51/README.md); the result through 30 uses the [cited 24-point premise](https://artwaste.land/strata/the-sixty-ninth-distance/). For the large-n examples, the degree-at-most-two alternative is verified to give a value no larger than the sampling column.

Run python3 check.py to reproduce the table. Compile independent.cpp with g++ -O2 to verify all displayed direct and sampled crossing thresholds with integer cross multiplication rather than explicit rational ceilings. The cited topological inequalities are inputs, not proven anew here.
