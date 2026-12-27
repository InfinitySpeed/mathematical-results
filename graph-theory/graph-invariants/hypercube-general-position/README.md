# The eight-cube general position number is 10

For the binary cube Q8, exactly ten vertices can be selected with no three on a common shortest path. Korže–Vesel [Table 1, p. 10](https://d-nb.info/1304409287/34#page=10) published the lower bound 10 but did not claim equality. Their exact entries end at Q7. The contribution here is the upper bound. See the [literature review](STATE-OF-THE-ART.md); this is a finite endpoint, not a result on large dimensions or the asymptotic binary separating rate.

## Lower bound

In unsigned binary integer representation, one ten-point witness is `0,3,234,230,210,141,97,177,62,93`. Other explicit witnesses at minimum distances 3 and 4 are included in [the complete replay](verification/verify.cjs). All 360 unordered witness triples (120 per witness, all three choices of possible middle checked) pass the strict triangle test.

## Upper bound

If a set of size 11 exists, choose a pair at minimum mutual distance d. XOR all members with the first point and permute the coordinates to place the d nonzero bits of the second point first. Thus a normalized set contains anchors 0 and 2^d−1. Every candidate has distance at least d from each anchor and forms a valid triple with both. On these candidates put an edge if their mutual distance is at least d and both anchor triples are valid. A solution must be a nine-clique whose internal triples are also valid. Recursion tests both requirements as vertices are added, and a proper coloring of the static pair graph bounds how many future vertices can be taken from any remaining prefix of its color order. The order can omit no solution: at the current node every clique has a last vertex in that order, and all earlier members survive the compatibility filter in the branch for that vertex. Dynamic filtering additionally checks each new pair against all previously selected vertices. The strict triangle condition (all three inequalities strict) is equivalent to the coordinate triple predicate: each of the three vertices must differ from the other two in at least one coordinate on which those two agree.

Distance 1 cannot appear in a valid triple: for an adjacent pair any third vertex agrees on their differing coordinate with one of them, making that endpoint lie on a shortest path between the other two. If d≥5 then for M points the distance sum is at least 5M(M−1)/2 but at most 8M²/4, so M≤5. For the other three distances:

| d | Primary nodes, no solution | Separate replay nodes, no solution |
|---|---:|---:|
| 2 | 586341 | 649137 |
| 3 | 2073446 | 2155602 |
| 4 | 8119 | 8350 |

The second implementation uses integer Hamming distances, strict triangle tests, BigInt adjacency masks and a different coloring traversal; the first uses coordinate isolation masks and candidate lists. Both are exhaustive with no timeout or unenumerated normalized root. Reproduce with `node verification/verify.cjs`. Its independent recurrence also recovers published exact Q3–Q7 values 4,5,6,8,9.

## Adaptive test ledger

1. Entry controls: recovered all five known exact smaller dimensions using strict-distance replay. These are controls, not five new results. Established the 10-point level in Q8 at each of its three feasible minimum distances. Distance one and distances at least five rejected analytically.
2. Upper search: used the witness profiles to isolate minimum distances 2, 3 and 4. Interim primary probes at 13 and 12 found no set, then all three structurally distinct minimum-distance profiles at 11 were excluded. Interim larger targets are redundant and not counted as new hypotheses.
3. Independent replay: repeated the three endpoint exclusions with a different traversal and predicate, then checked every triple of the three witnesses. The five trivial distance-root controls also returned negative at size 11.

No claim of 50 completed hypotheses: only the 3 decisive upper profiles, 3 constructive profiles, and 2 analytical exclusion regimes were investigated as distinct new scopes. An extremizer classification and dimension-nine upper closure were not tested.
