# Complete source/sink spectra, and the cubic triangle spectrum

For an orientation of a finite simple undirected graph H, call a vertex **pure** if it is a source or a sink. An isolated vertex is counted once. Let b(H) be the maximum number of vertices in an induced bipartite subgraph.

## A. The spectrum for every graph

The spectrum of achievable pure counts in a connected graph H is as follows.

| Connected graph | Achievable pure counts |
|:---|:---|
| One vertex | {1} |
| Path with n≥2 vertices | All integers from 2 to n |
| Cycle with n vertices | All even integers from 0 to n |
| Has a vertex of degree at least 3 | All integers from its number of leaves to b(H), except omit n−1 precisely if H is bipartite and has no cut vertex |

For disconnected graphs take the Minkowski sum, i.e. all possible sums of one count from each component. The exceptional cycle row allows only even integers, including for an odd cycle.

### Endpoint and boundary cases

The pure vertices of any orientation form a bipartite induced subgraph, with sources and sinks as its two sides. Conversely any induced bipartite subgraph U can be made pure: choose the two parts P,Q, direct every edge incident to P out of it and every edge incident to Q into it; the prescriptions agree where they meet because no edge lies in the same part. Fill remaining orientations arbitrarily. This proves that the upper endpoint is b(H), consistent with the previously known maximum source/sink formulation (see the [Kelk–Pardi et al. appendix](https://doi.org/10.1007/s00285-018-1282-2) and Bozóki's §5).

All leaves are necessarily pure. Every tree with at least two vertices attains the number of leaves by orienting away from a root chosen at a leaf. In a graph with cycles, take its 2-core. In the 2-core orient with no pure vertices by pairing odd-degree vertices, adding an edge per pair (temporary parallel edges are fine), orienting Euler tours, and then deleting those added edges. Original even degrees are at least two, and original odd degrees at least three, so each core vertex is left with both an incoming and an outgoing edge. Each tree attached to the core has a single attachment: a second would yield a path retainable in the 2-core. Orient these trees away from the core. Exactly the leaves are then pure.

On a path, internal pure vertices correspond to changes in the sequence of edge orientations read in path order, and any number of changes is feasible. On a cycle, read the signs cyclically: internal sign changes must occur an even number of times, and any such subset of change locations can be prescribed by setting an initial sign. This gives both special rows.

### No gaps below n−1 in the branch case

Suppose an integer j strictly between the minimum and maximum is missing, and j+1<n. Single-edge flips connect all orientations and change the pure count by at most two. A sequence from an orientation of maximal count to one of minimal count must therefore have a downward jump from j+1 to j−1. Fix the orientation immediately before this jump and the flipped edge. The edge has two pure endpoints, both of degree at least two.

The rest of the proof only uses orientations with j+1 pure vertices; each attempted move producing j would finish the contradiction. A pure nonleaf cannot touch a leaf: flipping that edge makes the nonleaf mixed while the leaf stays pure. Any pure vertex that has a mixed neighbor and another pure neighbor has the following local moves. Flip the edge to its mixed neighbor. If that neighbor stays mixed, this directly reaches j. Otherwise the mixed neighbor is ready to turn pure via that flip. Instead first flip the pure–pure edge, and then flip the edge to the originally mixed neighbor. In these two flips the other originally pure vertex becomes mixed (it cannot be a leaf, by above), and the originally mixed vertex becomes pure. The central pure vertex stays mixed if its degree is at least three, giving j. If its degree is two, it reverses its pure type, and the pure count returns to j+1; the pure–pure edge has slid one step toward the originally mixed vertex. All assertions follow by counting incoming and outgoing arcs at the three vertices, and apply symmetrically to sources and sinks.

Now no connected component of the subgraph induced by pure vertices that contains an edge can also contain a vertex of degree at least three. If it did, this pure component has a boundary touching a mixed vertex because H is connected and not all vertices are pure. Choose a shortest internal path from any such boundary to a degree-at-least-three vertex in the component, minimizing over both endpoints. A branch vertex on the boundary would already yield j by the preceding local move. Otherwise the boundary endpoint and all intermediate vertices have degree two. Move one mixed defect from outside along this path: at each step flip the edge from the current mixed vertex to the next pure vertex. Unless it yields j, the former becomes pure and the latter mixed. When the defect is immediately before the branch vertex, the latter remains pure with a mixed neighbor and still has other pure neighbors (originally all its neighbors were pure; the defect is the sole mixed one introduced into its neighborhood). Apply the local degree-at-least-three argument to obtain j.

Finally choose a shortest path from either endpoint of the original downward-jump edge to any degree-at-least-three vertex. The first step, if it exists, is not back across that edge, since otherwise the other endpoint is closer. Until the branch is reached, the current vertex has degree two and has the previous pure vertex as one neighbor. If the next vertex is pure, use that existing pure edge and continue. If it is mixed, use the two-flip slide above (or obtain j directly). On arrival the branch lies in a pure component containing an edge, contradicting the preceding paragraph. Thus no such j was missing.

### The penultimate count

A missing n−1 strictly between endpoints can only occur when b(H)=n, i.e. H is bipartite. If H has no cut vertex and all but v are pure, H−v is connected. All neighbors of v have the same color in every bipartition of H−v (they have the same side in H), hence all have the same pure type. The incidence edges then make v pure too. Conversely, for a cut vertex v, assign pure types on two components of H−v in opposite ways on their neighbors of v, and orient the corresponding edges accordingly. All vertices except v are then pure. This proves the claimed exception.

The proof is constructive given an orientation above the desired j: follow any flip path to a minimum orientation, repair a skipped j by the displayed moves, and use the explicit cut-vertex orientation for n−1 when appropriate. It does not give a polynomial method for finding the maximum.

## B. Specialization to cubic missing comparisons

Suppose the unobserved graph H of an incomplete tournament is cubic on n vertices and all observed outdegrees coincide. Then n is even, each observed outdegree is a=(n−4)/2, and an orientation of H adds outdegrees x_v∈{0,1,2,3}. The completed tournament has
`c3(T) = binom(n,3) − Σ_v binom(a+x_v,2)`
by counting each transitive triple at its unique source (the identity in Bozóki). Since Σx_v=3n/2 and
`binom(x,2) = x − 1 + [x=0 or x=3]`
for x∈{0,1,2,3}, it follows that
`c3(T) = M_n − p`, where p is the pure count and `M_n = n(n²−4)/24`.
Equivalently, making all H vertices mixed gives balanced tournament degrees n/2−1 and n/2, achieving the ordinary unconstrained even-order maximum; every pure vertex subtracts one from that maximum.

A cubic bipartite graph has no bridges: by Hall's theorem its edge set decomposes into three perfect matchings, and each edge lies on an alternating cycle with any other matching. A cut vertex in a connected cubic graph would force a bridge, by splitting three incident edges among at least two components. Thus in a bipartite cubic component the sole absent pure count is the penultimate one. Minkowski addition gives the exact answer:

- If H is nonbipartite, c3 takes every value in [M_n−b(H), M_n]. Indeed at least one nonbipartite component gives a full interval of width at least one, filling the single gaps in other components.
- If H is bipartite, c3 takes all integers in [M_n−n, M_n] **except M_n−n+1**. To see the addition case, the sum of [0,a−2]∪{a} and [0,b−2]∪{b}, for a,b≥3, is [0,a+b−2]∪{a+b}. No count one short of the sum can occur.

Both endpoints and the exact missing value are attained or excluded as stated, not asymptotic claims. Outside cubic equal-observed-degree inputs, the affine relationship between pure count and triangle count is not asserted.
