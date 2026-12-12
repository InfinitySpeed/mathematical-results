# Unrestricted triangle search

Run `python triangle_sat.py --seconds 10` with NumPy and python-sat.
The time limit applies separately to each solver call, excluding generation.
No graph symmetry is assumed. UNKNOWN leaves the corresponding case open.
A graph is written only after checking symmetry, diagonal, degree and the
full matrix equation. This driver does not certify UNSAT traces.

For an edge ab write c for its triangle tip. Between the twelve remaining
neighbors of a and those of b the edges are a perfect matching. Indeed
each point on the first side already has a as one common neighbor with b,
and the other cannot be c. The two sides each have a mate matching.
Identify their indices along the cross matching. Their mate matchings
form alternating cycles of lengths twice the parts of a partition of six,
where a doubled edge counts as a cycle of length two. Relabel along the
cycles. The number k of ones is the number of agreements.

Choose ab minimizing k. This eliminates the need for the all-ones case.
If k were six everywhere, take two axes through a. For either signed
neighbor x on one axis, the two vertices of the far cell adjacent to x
are the images, under the matching for ax, of the mate pair on the
other axis. They must be adjacent. Using all four signed neighbors
gives the four edges of the far square. The two diagonals are impossible
by the unique triangle on each edge. Hence all 21 axis pairs at a give
grids, contradicting the [local bound of 15](https://github.com/1337isnot1337/conway-99/blob/main/research/grids-and-triangles/grid_intersections.md).
This removes a choice of normalization, not every occurrence of k = 6.
Use `--all-edges` to omit the minimum assumption.

Use the [triangle notation](TRIANGLE-COMPLETION.md). Label Z along the
matching from X. Index R by nonmate pairs in X. For the other two edges
of the triangle compare the matchings in X and Z directly, and in Y and
Z via the unknown permutation between them. For ax with x in X the six
comparisons are the two neighbors of x in Y and Z taken as a pair,
and the two R labels involving x and each other X mate pair. All these
comparisons must yield at least k agreements.

The encoded degrees are exactly 14. For each unordered pair of vertices
the adjacency bit plus the number of common neighbors is at most two.
Summing at any fixed vertex gives 14 + 14 × 13 = 196 = 98 × 2, forcing
equality everywhere. Thus only forward implications into the counters
are necessary. The ten remaining partitions collectively decide existence
if all are resolved. No partition has been proved infeasible by these runs.
