# Exact order spectra of stronger packing-coloring obstructions

## Results

A tuple lists required distances strictly below the minimum same-color distance; equal entries still denote distinct colors. Graphs are finite simple and connected unless otherwise stated. The class consists of subcubic graphs in which degree-three vertices form an independent set.

**Theorem 1 (complete connected order spectra).** A graph in this class with no packing coloring of the indicated type exists at exactly these orders:

- `(1,2,3,3)`: **8, 11, 12, 13, and every order at least 15**.
- `(1,2,2,4)`: **10 and every order at least 13**.
- `(2,2,2,3)`: **every order at least 5**.

At the first order the obstructions are, respectively, the unique theta with three length-three paths, the unique once-subdivided K4, and exactly C5 and K2,3. There is also exactly one connected obstruction of order 11 for the first tuple and one of order 13 for the second. The first two minimum witnesses and their noncolorability were already given in [Liu–Luo–Xu, Proposition 5.2](https://arxiv.org/html/2612.28970v1). The contribution is minimality, classification, the gaps, and the all-order realization; not the universal (1,2,2,3) theorem or priority for those graphs. Without connectedness the spectrum for each tuple is simply all orders at least its minimum, by adding isolated vertices.

**Theorem 2 (all four-lists except two narrow regimes).** Let m(a,b,c,d) be the smallest order of an obstruction in the class, where 1≤a≤b≤c≤d and m=∞ if there is none.

| Range | m |
|---|---:|
| a≥2 | 5 |
| a=1, b≥3 | 7 |
| a=1, b=2, c≥3 | 8 |
| a=1, b=c=2, d≥4 | 10 |
| a=1, b=c=2, d≤3 | ∞ (known) |
| a=b=1, c≤3 | ∞ (known by Yang–Wu) |
| a=b=1, c≥6 | 13 |
| a=b=1, c in {4,5} | not classified here |

At m=5 for a≥2 the equality cases are exactly all the five-vertex graphs in the class of diameter ≤a. A list can be tested componentwise, so the minimum is the same with or without the connected qualifier.

**Theorem 3 (pendant cycles).** Start with any bipartite graph and attach vertex-disjoint odd cycles, each identified at precisely one port with the base and with distinct ports. For each odd cycle take a farthest vertex from its port. A packing `(1,1,r1,...,rk)` exists iff the selected farthest vertices admit the k high colors at their literal pairwise graph distances. For k=2 the condition reduces to 2-SAT on the odd cycles. In particular every connected 3-irregular subcubic graph whose only simple cycles are triangles admits (1,1,5,d) for each d≥5. This universal statement on that family fails for (1,1,6,6), at order 13, and 13 is sharp even in the full 3-irregular class.

## Proof

Any colored graph restricts to a subgraph: removing vertices or edges cannot shorten distances. Thus the existence of an uncolorable graph implies the existence of an uncolorable component. A connected graph with a leaf or a degree-two vertex having no degree-three neighbor can be enlarged to **any** larger order by appending a path at that vertex. The new graph remains subcubic and 3-irregular. Conversely, if all vertices are degree three or degree two next to degree three, one cannot add even the first edge of any strict connected extension: degree capacity is zero or an adjacent degree-three pair would be created. This explains why padding the published first witnesses does not prove connected order monotonicity.

The census below uses exact enumeration of connected 3-irregular graphs, and two exact, distinct coloring algorithms. For (1,2,3,3), the 15-vertex literal graph in witnesses.json is uncolorable by both the branching and subset tests. Vertices 13 and 14 each have degree two and no degree-three neighbor. The table then proves the exact order spectrum, since appending at vertex 13 covers all orders at least 15. For (1,2,2,4), the unique order-13 graph in the JSON has extensible vertices 6 and 10; append at 6. The independent set capacity check for this graph gives, as the size i of the radius-one class ranges from 0 to 7, maximal remaining cover 8,8,8,8,8,7,6,5 by the other three colors. In particular at most 12 of its 13 vertices are covered. C5 and K2,3 have diameter two. Attaching paths to C5 suffices for the last order spectrum; below five each vertex may have its own color.

For Theorem 2, monotonicity compares each all-finite range to two endpoint tuples. A radius 20 is a true singleton on every connected order being checked (all are ≤14). For a=1,b≥3 the upper witness is a (1,3,3,3) obstruction at 7; all graphs to 6 pass (1,20,20,20). For a=1,b=2,c≥3 use the theta and the lower control (1,2,20,20) through 7. For a=1,b=c=2,d≥4 use the subdivided K4 and (1,2,2,20) through 9. On five vertices with a≥2 at least one pair must share a color; a pair at distance >a is sufficient by using the smallest radius and keeping other colors singleton. For a=b=1,c≥6, every connected graph to order 12 has an odd-cycle transversal of size ≤2, independently checked by removing all size-one or size-two choices until the remainder is bipartite. For the upper bound put one triangle at the end of each of three internally disjoint length-two paths from a common center, by identifying its port with the path endpoint. Each triangle needs a high color, and every pair in different triangles is at distance at most six. With two such colors this is impossible. The infinite entries use the already known universal tuples, not the finite census.

For Theorem 3, any coloring with two radius-one colors uses a high color on at least one vertex of each odd cycle. Retain one per cycle and its color, and move it to a farthest vertex from that cycle's port. Distances between two different cycles are the sum of the two port distances and the fixed distance between ports. Consequently all relevant distances weakly increase. The graph remaining after removing one vertex per attached cycle is bipartite: the base is bipartite and each remaining fragment meets it at most at the port. It can therefore be colored with the two radius-one colors. The converse follows by the same deletion argument. Two high colors give one Boolean choice per odd cycle: each pair at distance ≤rj forbids both cycles making choice j. These are clauses of size two.

For the triangle corollary, each triangle has exactly one port in any connected graph with more than three vertices: two attachment vertices on a triangle would be adjacent degree-three vertices. Distinct ports are at distance at least two. If a pair's port distance is two or three, every internal vertex on their connecting path is adjacent to a degree-three port, hence has degree two. Both ports have exactly two triangle edges and one path edge, and the nonports cannot have other edges. The **whole** connected graph is exactly the two triangles and the path, and one high color per triangle suffices for any d. Otherwise every port pair is at distance ≥4, so all farthest vertices are at distance ≥6 and can share the radius-five color (including the case of one triangle, where no pair needs checking). Graphs with zero triangles here are forests. The same 13-vertex three-triangle graph proves sharpness.

## Certified census

| Order | Connected types | Fail (1,2,3,3) | Fail (1,2,2,4) | Fail (2,2,2,3) |
|---:|---:|---:|---:|---:|
| 1 | 1 | 0 | 0 | 0 |
| 2 | 1 | 0 | 0 | 0 |
| 3 | 2 | 0 | 0 | 0 |
| 4 | 4 | 0 | 0 | 0 |
| 5 | 6 | 0 | 0 | 2 |
| 6 | 9 | 0 | 0 | 2 |
| 7 | 16 | 0 | 0 | 3 |
| 8 | 27 | 1 | 0 | 5 |
| 9 | 47 | 0 | 0 | 10 |
| 10 | 86 | 0 | 1 | 18 |
| 11 | 157 | 1 | 0 | 29 |
| 12 | 298 | 2 | 0 | 68 |
| 13 | 571 | 1 | 1 | 139 |
| 14 | 1113 | 0 | 1 | 261 |

Generation A grows connected graphs by adding a vertex of degree 1, 2, or 3. Every nontrivial connected graph has a noncut vertex (take a leaf of a spanning tree), and vertex deletion preserves the degree restriction. Generation B first grows trees by adding leaves, then augments them by one edge at a time; any connected graph contains a spanning tree, and edge deletion preserves the degree restriction. Both use a shared exact canonicalizer: start from degree classes, refine by neighbor counts, and individualize each possible vertex of the first nonsingleton class until all classes are singletons; choose the minimum lower-triangular adjacency encoding. Swappable twins are a provably redundant branch. Isomorphic graphs have matching refinement and branching trees. Equal leaf encodings imply actual graph isomorphism. Use BigInt when the adjacency encoding could exceed exact Number integers. For each graph, one verifier branches over legal colors and computes shortest paths by Floyd–Warshall; the independent verifier enumerates legal color subsets and computes distances by BFS.

The two methods agree on 2,338 isomorphism classes through order 14, all ten list histograms and 1,576 exact negative graph-list identities including corroborating controls. The 15-vertex example has independent literal verification; no uniqueness claim at 15. Another independent check of 2,590 triangle-port test cases agrees with direct coloring. The tables make no claim of a universal answer to simultaneously strengthened tuples or to the a=b=1,c∈{4,5} regimes in the unrestricted class. No priority claim beyond the dated baseline comparison.
