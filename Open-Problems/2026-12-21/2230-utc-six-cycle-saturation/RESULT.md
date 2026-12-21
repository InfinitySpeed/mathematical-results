# Exact six-cycle saturation at orders 6–13
For n=6,...,13 the minimum edge counts are **9, 10, 11, 12, 13, 14, 16, 17**. At n=11 the public general interval was 13–15 (Lan–Shi–Wang–Zhang, Theorem 1.5); the new checked graph has just 14 edges. This is a finite-order result, not an improvement to the asymptotic coefficient. No historical priority claim is made.

| n | minimum | witness (graph6) |
|---:|---:|---|
|6|9|`EQjw`|
|7|10|`FCZbg`|
|8|11|`G?`\`vBS`|
|9|12|`H?AFBo]`|
|10|13|`I?ABCrOIW`|
|11|14|`J?AAD?W]?{?`|
|12|16|`K???C@_u@MBs`|
|13|17|`L???C@_ECKI`\`i`\``|

In particular an explicit edge list on vertices 0 through 10 is (0,5),(0,7),(1,6),(1,9),(2,7),(2,9),(3,8),(3,9),(3,10),(4,8),(4,9),(4,10),(5,10),(6,10).

**Exactness argument.** A disconnected graph on ≥2 vertices cannot be saturated: adding a cross-component edge does not create any cycle. Enumerate all connected unlabelled simple graphs with edge counts from n−1 to the included upper endpoint, using nauty 2.9.0 geng's canonical generation. A graph is saturated iff its endpoints of 5-edge simple paths are exactly its nonedges (unordered distinct endpoints); occurrence for an edge is equivalent to an existing C6. The independent path scans expand from endpoints and join arms along the middle edge, respectively. They agree on complete ranges n=6–12. For n=13 they independently exclude all 2,778,205 graphs with at most 16 edges (760,263 C6-free) and the graph6 witness was independently checked with direct recursion. The full endpoint scan at 13 handled 11,388,994 graphs up to 17 edges; censuses beyond thirteen were not completed and no conclusions rely on them. First witnesses, classifications and exact histogram logs are provided. Both path implementations use the same generator, not independent graph generators.

## An all-order obstruction for block graphs
If a C6-saturated block graph has n≥3 vertices and e edges then **3e ≥ 5(n−1)−1**. The formula is sharp for n=9k+3, k≥1. Here a block graph is a graph whose blocks are complete, allowing bridges as K2 blocks.

Every block is K2 through K5 by C6-freeness. For any nonadjacent pair, its unique block chain has k blocks and the attainable simple-path lengths are exactly the integer interval from k to the sum of (block size−1) along that chain. A path cannot leave that chain, as it would have to return to the same cut vertex. Within a clique every length between 1 and size−1 is possible independently. Its interval must include five. In particular any two incident blocks must have sizes adding to at least seven: choose endpoints in the two blocks distinct from the shared vertex. In a graph with multiple blocks this forces a heavy block (K4 or K5). Root the block–vertex incidence tree at any heavy block, assign each nonroot block to its parent vertex, and charge each light block (K2/K3) to the heavy parent block of that vertex. Two light blocks cannot meet; if a parent is K4 only K3 can be charged. The root has all its vertices as potential sites and each other block all but its parent vertex. Writing n−1 as the sum of (block size−1), the signed contributions 3*edges−5*(size−1) are −2, −1, 3, 10 for K2,K3,K4,K5. A nonroot K4 covers at most three unit charges, a root K4 at most four, and any K5 covers at most five charges of size at most two. The only possible aggregate deficit is one. Single-block cases n≥3 satisfy the inequality directly.

For equality, identify a vertex of k distinct K4 blocks and one triangle. At each of the 3k remaining K4 vertices attach one triangle. The block chain of a nonedge has at most four blocks and some adjacent pair with weights summing to at least five, so this graph is saturated. It has n=9k+3 and e=15k+3. This sharply excludes the block-graph approach at the 4/3 global slope, but says nothing about noncomplete blocks.

## Iterations
1. Exact endpoint path enumeration and candidate catalogue.
2. Independent middle-edge path join; checked n=6–12 in full and the complete suboptimal range at 13, plus an independent witness replay.
3. Probed repeatable four-edge ears on the first witnesses, including the 11-vertex minimizer. No single such ear works there. Positive sites on the 10- and 13-vertex public-bound witnesses do not yield a better general bound; audit up to seven repetitions is finite. Geometric cases beyond the recorded witness and operation are not excluded.
4. Exact block-tree criterion and sharp obstruction, and 3,600 independent block-tree controls.
