# Exact cubic-completion obstruction for 2-connected subcubic plane graphs

## Result and scope

Let G be a finite simple 2-connected subcubic plane graph (fixed embedding), and form a loopless multigraph H on its faces: each degree-two vertex contributes one edge between its two incident faces. Isolated faces do not matter. The following are equivalent:

1. G is a subgraph, with its given drawing and original edges intact, of a bridgeless cubic plane multigraph.
2. H admits an orientation in which no vertex has indegree one.
3. No connected odd-edge component of H has the following form: **its cyclic blocks are vertex-disjoint odd cycles, and the forest induced by all vertices off those cycles has a perfect matching**. The empty forest has a perfect matching.

Thus every girth-six candidate with no such component is 3-edge-colorable by the Four Color Theorem (Tait's equivalence, valid for bridgeless cubic plane multigraphs). This does **not** solve Bonduelle–Kardoš Conjecture 1; graphs with the obstruction may still be colorable, even at girth exactly six.

## Completion, orientations and an exact local statistic

In any completion the new edge at a degree-two vertex enters one of its two faces; a face with exactly one such port makes that edge a bridge, so (1) implies (2). Conversely group any even number of assigned ports into pairs; for an odd number at least three, use one triple and pairs. In boundary order add one edge for a pair or one interior cubic node for a triple, in disjoint disks. Each added edge lies on a cycle using a path in G between attachment points; original edges already lie on cycles. Parallel edges cause no issue; there are no loops.

In a connected even-edge multigraph, orient the edges not in a spanning tree arbitrarily, then orient tree edges from leaves toward the root or vice versa so each leaf at its removal has even indegree. Root parity is automatically even. In an odd-edge connected H, (2) holds if and only if there are three distinct edges incident to one v whose deletion leaves only even-edge components. Sufficiency follows from the same orientation construction, pointing the three edges at v. For necessity, group incoming edges at vertices into pairs and triples as above. Make a connected bundle graph, with adjacency whenever constituent edges share an endpoint in H. In a spanning tree of the bundle graph choose a triple-bundle leaf of the minimal subtree connecting all triple bundles (if unique, use that triple). After deleting its three edges, all remaining triple bundles lie in one component: their spanning-tree connecting paths avoid the deleted bundle. Other components contain pairs only, and the number of remaining triple bundles is even. Each remaining bundle is itself edge-connected.

For each component C of H-v let d_C be the number of edges from v to C and e_C the number inside C. One may delete at most d_C if e_C is even, or d_C-1 otherwise, since a component separates exactly when all d_C edges are removed. Consequently the equivalent exact test for an odd-edge component is
`max_v (d(v) - number_of_odd_edge_components(H-v)) >= 3`.
The expression at each vertex is a positive odd integer: each d_C>=1 and parity follows from the total odd edge count. An unsuccessful component has value one at every vertex.

## Structural classification of the unsuccessful components

For a fixed v, a block containing v and a cycle contributes at least two edges at v into one component of H-v; distinct blocks containing v give distinct components. If a cyclic block is not a cycle, some v has at least three incident edges inside that block. That contribution alone is at least two to the statistic. Similarly two cyclic blocks at one vertex contribute at least two together. Both contradict value one. Thus all cyclic blocks are disjoint cycles, including possibly parallel pairs at this intermediate stage.

For a bridge, the two sides have internal edge counts of equal parity, since the total is odd. Call it a matching edge if the sides have even counts. Its contribution to the statistic at each endpoint is one. Every off-cycle vertex is incident to exactly one matching edge; every cycle vertex has none because its cycle already contributes at least one. Hence these bridges form a perfect matching on the off-cycle vertices.

There can be no even cycle. Contract all cycles and the matching bridges; the quotient is a tree. For each of its edges, each side in the original H has an odd number of edges by definition of the matching. It is a connected cactus with all of its off-cycle vertices paired internally, so its edge parity is the parity of the number of its even cycles minus one (use e=v-1+number of cycles). Hence every tree-edge cut leaves an even number of even cycles on both sides. The whole component has an even number of even cycles by the same count. Summing the adjacent cut sides at any quotient vertex shows its own mark (a single even cycle or none) is even; thus it is zero.

Conversely, for a connected component of the stated form, a bridge has even edge counts on its two sides exactly when the unique perfect matching of the off-cycle forest crosses it: side parity is the parity of the number of off-cycle vertices minus one. For a cycle vertex, matching edges do not occur, so bridge contributions vanish and the one cycle contribution is in {1,2}, hence 1 by odd parity. For an off-cycle vertex value one follows from its unique matching edge. The component fails the exact test.

An implementation can recognize this in linear time: decompose into blocks via a DFS, check vertex-disjoint odd cyclic blocks, and test the remaining forest by forced leaf pairing (a living isolated vertex fails). The degree statistic also supplies an explicit completion when possible.

## Checks and infinite application

`verification.js` enumerates 28,056 connected labeled loopless multigraphs (multiplicities 0–2 on four vertices and simple graphs on five and six vertices). Literal orientations, deletion of a star of three edges, the component statistic, and the block-and-matching test agree. 27,162 completions and 894 obstructions; 1,312 odd-edge trees, 6,246 odd-edge bridgeless noncycles, and 12 odd cycles in the relevant control partitions.

For any odd n>=7, take the n-prism, subdivide all vertical edges once, and subdivide two distinct edges of the top cap once. The result is a nonbipartite girth-six graph: the bottom cap is odd, at least one side hexagon persists, and any mixed cycle of the unsubdivided prism uses at least two vertical edges. Its H consists of a side-face cycle and two edges to the top face, ignoring isolated faces. This H is bridgeless and not a cycle, so (3) gives a completion. More generally, arbitrary cap subdivisions with at least two at every active cap and at least one active cap give the same condition, for any n>=6. This is a demonstration of the criterion, not a priority claim for edge-coloring prisms. The verification evaluates 340 actual prism embeddings through n=22 with an independent edge-color search, including eight odd-cycle obstructions to completion with an explicit positive coloring search. Thus the scope distinction is observed, not just formal.
