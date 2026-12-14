# Contracting the entire triangle forest in a power-of-two-cycle-free graph

A graph is **power-free** if it has no simple cycle of length $2^k$ for any $k\ge 2$. All graphs below are finite and simple. This is a structural reduction, not a proof of the Erdős–Gyárfás conjecture or its order-41 case.

## Theorem

Let $G$ be power-free with minimum degree at least three. Let $T$ be the spanning subgraph formed by all edges of $G$ contained in triangles, and let $t$ be the number of triangles of $G$. Then:

1. The bipartite incidence graph of vertices and triangles is a forest.
2. Contracting every component of $T$, retaining every edge not in $T$, gives a **simple** graph $Q$ with minimum degree at least three and (|V$Q$|=|V$G$|-2t). No edge not in $T$ is discarded or identified with another edge.
3. For any simple cycle of $Q$ of length $r$, fix the two incident edge ports at each component it visits. Let $d$ be the sum of the numbers of triangles on the incidence paths between the port pairs (zero for coinciding ports). Its simple lifts that use only $T$-edges inside the components have precisely the integer lengths in $[r+d,r+2d]$.

### Proof

Two triangles cannot share an edge: their union would contain a 4-cycle. If the incidence graph has a cycle, take a shortest one with $r\ge3$ triangle nodes and $r$ vertex nodes. Each cycle triangle has one vertex outside the cycle, since another incidence on the cycle would be a chord. These extra vertices are distinct: a shared extra of consecutive triangles would give a shared edge, while a shared extra of nonconsecutive triangles would give a two-edge shortcut joining two triangle nodes, producing a strictly shorter incidence cycle. The $r$ cyclic vertex nodes give a cycle of length $r$ in $G$; each edge may independently be replaced with a two-edge path through its distinct extra vertex. Thus $G$ has every cycle length from $r$ to $2r$, including a power of two, a contradiction.

Each component with $t_i$ triangles has $2t_i+1$ vertices and $3t_i$ edges: this follows from the count of incidence edges in its incidence tree. Between two distinct vertices of the component, every simple path in $T$ follows the unique incidence route, with a choice of one or two edges in each triangle on that route. No additional branch can be visited without repeating its attachment vertex. This gives exactly the lengths from $d_i$ to $2d_i$.

A non-$T$ edge inside a component would have endpoints at incidence distance at least two triangles (at distance one it is already a $T$-edge). It would close cycles of all lengths in $[1+d_i,1+2d_i]$. Two edges between the same two components would similarly give all lengths in $[2+d,2+2d]$, with $d\ge1$ because the graph is simple. Both intervals contain a power of two: for every integer $a\ge3$, the least power of two at least $a$ is at most $2a-2$. These contradictions establish simplicity. The degree of each contracted vertex is the original block's edge boundary, at least (3$2t_i+1$-6t_i=3). Counts add over components. Finally, a simple cycle of $Q$ visits each block at most once, so the internal path choices are independent, and the sum of the length intervals proves statement 3.

## Consequences for minimal counterexamples

If $G$ has the smallest possible order among counterexamples and $t>0$, $Q$ has a power-of-two cycle, say of length $r$. For any such cycle the two endpoints of the lifting interval must fall strictly between consecutive powers of two. Equivalently, for some integer $j\ge0$,
$
(2^j-1)r<d<\frac{(2^{j+1}-1)r}{2}.
$
In particular, at order 41 with at least five triangles, $Q$ has at most 31 vertices and has a cycle of length 4, 8, or 16. The displayed condition then restricts its port weights; it does not assert that a power-of-two cycle in $Q$ always lifts to one in $G$.

If $G$ is also chosen to have minimum size at its order, the vertices of degree at least four form an independent set (otherwise an edge between them can be removed). A cubic vertex cannot lie in two triangles, since triangles share no edge. Each nonsingleton component of $T$ is therefore either a triangle on three cubic vertices or a windmill whose triangles share one high-degree vertex. In the windmill, each peripheral cubic vertex contributes one external edge, so the contracted vertex has exactly the center's degree. Cubic triangles contract to cubic vertices. Thus $Q$ preserves the full multiset of degrees at least four and $2|E|-3|V|$. Also $d\le2r$ for any cycle in $Q$. For $r=4$, the only allowed weights are $d=1$ and $d=5$. For a triangle of $Q$, the only allowed weights are $d=2$ and $d=6$: $d=0$ would make it an original triangle and thus part of $T$.

## Relation to earlier work

[Ducoffe and Dumitru, arXiv:2609.28594](https://arxiv.org/abs/2609.28594) give minimal-counterexample contraction reductions and the verified order-40 baseline. [HexagonMath 2612.01080v1, Theorem 4.4](https://hexagonmath.org/pdf/2612.01080v1#page=8) derives an analogous interval for selected pairwise disjoint triangles. The reduction above keeps the overlapping components and contracts all triangles at once. No priority claim is made.
