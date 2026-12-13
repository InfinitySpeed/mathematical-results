# Fifty quick global tests for Conway's 99-graph

13 December 2026 · Research log · Unrefereed · The existence problem remains open

Fifty hypotheses about a hypothetical srg(99,14,1,2) G as a whole were each given
at most a minute or two. None constructs or excludes G. This note records the
outcomes, most important first.

## A new exclusion

**G is not an induced subgraph of the Berlekamp–van Lint–Seidel graph
srg(243,22,1,2).** Both graphs have λ = 1 and μ = 2, so a 99-set inducing G
must contain every common neighbour of each of its pairs. The [SAT replay](bvls_embedding.py)
is UNSAT in a few seconds; the same model with 243 vertices and degree 22
returns the whole graph (positive control).

## Exact reformulations

* The 99 projected vertices on the −4 eigenspace form a two-distance set in
  S⁴³ with inner products −2/7 and 1/28. The Delsarte–Goethals–Seidel bound for
  that pair is exactly 99, so G exists if and only if this tight two-distance set
  exists. The vertices form a spherical 2-design, but not a 3-design, in both eigenspaces.
* Two-cell equitable partitions can only have a cell of size 9, 18, 27, 36 or
  45 (eigenvalue 3) or 22, 33 or 44 (eigenvalue −4); see
  [equitable_sizes.py](equitable_sizes.py). Three cells of 33 with internal
  degree 2 are also allowed.

## Open after 60 seconds of SAT

On the plain 99-vertex encoding (degree 14, codegrees ≤ 2 − adjacency), each of
the following was UNKNOWN after 60 s: a partition into 11 grids, a partition
into 33 triangles, a coclique of size 22, each equitable partition above, three
cells of 33, a 5-colouring, and even the existence of one grid. The last
shows that this generic encoding is too weak for structural questions.

## Consistency checks (all passed)

Krein parameters 181 and 118 are both nonzero, so triple-intersection
equations are unavailable. The absolute bound, Hoffman bound α ≤ 22 and the
Lovász theta all pass.

The cycle counts derived from traces are integral: 2079 four-cycles, all of
them induced, and 41580 five-cycles. The second subconstituent has spectrum
12, 3⁴⁰, (−4)³⁰, (−2)⁶, 0⁷, with 140 triangles, 1071 four-cycles and 18144 five-cycles.

The line graph of the triangle geometry has a consistent spectrum, and the
reductions of A² + A = 12I + 2J modulo 2, 3 and 7 show no contradiction.

Positive semidefiniteness of both projectors on Petersen, Heawood, GP(8,3) and
two matched grids passes. This filter even misses the known exclusion of a grid minus an edge.

The following structures do not exist, but none of them is required of G: a regular two-graph
containing G, a perfect code, a semipartial geometry, and regular triangle cliques.
