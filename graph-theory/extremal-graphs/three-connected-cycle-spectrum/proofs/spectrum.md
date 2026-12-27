# Simple 3-connected cycle counts through 30,000

**Theorem.** For 1≤m≤30,000 there is a finite simple 3-vertex-connected graph with exactly m unoriented simple cycles if and only if m is not in
```
1–6, 8–12, 16–20, 27, 30, 32–34.
```
Those 21 exclusions are absolute. Existence for all other counts above 30,000 is not proved here. The graphs used for the extension need not be cubic or planar.

## Lower end: all conjectured exclusions are genuine

Clark–Entringer's Theorem 3 gives c(G)≥r²−r+1 for r=m_edges−n+1; 3-connectivity forces r≥3. A proposed exclusion is ≤34, so the only relevant ranks are 3, 4, 5, 6 (rank 7 already gives 43). Min degree three bounds n≤2(r−1).

The [exact replay](../verification/verify.js) generates the rank-limited isomorphism classes in two ways. The first is the basic Barnette–Grünbaum process from K4: add a nonedge, subdivide one edge and link its new vertex to a third vertex, or subdivide two distinct edges and join the two new vertices. All operations increase rank by one. The second uses Tutte's wheel, edge-addition and degree-preserving-rank vertex split characterization, as stated and discussed in [Schmidt's thesis](https://algo.uni-rostock.de/storages/uni-rostock/Alle_IEF/Inf_ALGO/Publications/Schmidt2011.pdf). A vertex split partitions its former neighbors into two parts each of size at least two and links the new vertices. At each rank include the wheel, add a nonedge from the preceding rank, and close under splits; size increases under each split and is bounded as above. The generators agree up to explicit isomorphism testing (the degree/neighbor-degree key only filters candidates). Every catalogue graph is tested by deleting every vertex pair. Two cycle counters agree: minimum-vertex oriented DFS divided by two, and paths between pairs of neighbors of the minimum vertex with that vertex deleted.

| Rank | Classes | Exact attained counts |
|---:|---:|---|
| 3 | 1 | 7 |
| 4 | 3 | 13–15 |
| 5 | 11 | 21–26, 28, 29 |
| 6 | 76 | 31, 35–57 |

Existence for nonexcluded counts through 3000 comes from the original McCulloch–McKay–Salahshoori–Zaslavsky paper. For counts 3001 through 20000, use [Orden's cubic witnesses](https://cyborgmathematics.com/results/cubic-graph-cycle-counts); all of his 138 cubic exclusions are ≤459. Neither set is claimed as new.

## Upper interval: 10,000 explicit certificates

Label a rim cycle of length r with consecutive colors A and B in any chosen cyclic binary order, with a≥2 and b≥2 occurrences respectively. Add two adjacent hubs, giving each rim vertex exactly one spoke to the corresponding hub. The graph is simple and 3-connected: removing both hubs leaves the rim; removing one hub and one rim vertex leaves the rim path and at least one spoke to the remaining hub; removing two rim vertices leaves both adjacent hubs, with every surviving rim vertex attached.

Define Alt as the number of cyclically alternating rim quartets with two vertices of each color. Then its simple cycle count is exactly
```
r² − r + 1 + binom(a,2) binom(b,2) + Alt.
```
Cycles on the rim alone contribute one. Cycles with just hub A or B contribute twice the number of same-color endpoint pairs (two possible rim arcs). Those using the hub edge contribute 2ab. The remaining cycles use both hubs but not their connecting edge and use four distinct spokes. Their two rim paths must be vertex-disjoint. For each quartet of two vertices of each color, the two nonoverlapping pairings use arcs between consecutive quartet endpoints, and each pairs opposite colors precisely when both its arcs are mixed-color. In a cyclic ABAB quartet both choices work; otherwise exactly one works. This proves the formula.

Describe any rim by its B-gap vector g=(g_0,...,g_{a−1}) after the successive A occurrences. For the pair A_i,A_j with i<j, let s=sum(g_i,...,g_{j−1}). It contributes s(b−s) to Alt. For independent verification one instead chooses each pair of B's, counts A's between them, and applies the same product with a in place of b. All 10,000 listed witnesses were verified with this independent sum (40,848,257 B pairs), and four were checked by literal graph DFS with exhaustive two-vertex removal. The witness files form an exact uninterrupted list from 20,001 through 30,000, using at most seven occurrences of A. These are counts of cycles, not graph orders.

The smallest count in this split-wheel family at fixed rank r≥4 is r²−r+1+binom(r−2,2): minimize the product over 2≤a≤r−2 at the endpoints and take two consecutive A's so Alt=0. This same lower bound holds for every graph obtained from the rank-r wheel by one or more vertex splits without edge additions, because any old cycle lifts injectively in a split by using the new edge exactly when its two incidences are separated. It is not asserted for general nonwheel graphs.
