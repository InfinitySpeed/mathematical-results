# A bridge transfer to two distance-four colors

Let a *block* in this note mean a component after deleting every bridge. These are not the standard vertex-biconnected blocks. A port is a vertex incident with a deleted bridge. Graphs are finite, simple, subcubic. A 3-packing is a set whose vertices are pairwise at distance at least four. A transversal meets every odd cycle, equivalently its deletion leaves a bipartite graph.

**Theorem.** If each bridge-deletion block has a 3-packing odd-cycle transversal, then the whole graph has a packing **(1,1,3,3)** coloring. This implies the Gastineau–Togni tuple (1,1,2,3) on this family. The theorem includes all subcubic cactus graphs and, more generally, arbitrary bridge trees whose nonbipartite blocks become bipartite after deleting one vertex. It allows blocks with arbitrarily large transversals, arbitrary mixtures of the blocks, and arbitrarily many bridges. It does not assert such a transversal in every bridgeless block.

## A local gluing criterion

Root the tree of bridge-deletion blocks; do this separately in each component. For a nonroot block B, call its endpoint of the bridge to the parent p. For the criterion suppose each block provides a transversal S_B with pairwise distance >=3. Define an auxiliary graph J_B on S_B joining pairs at distance exactly three. Require:
1. J_B is bipartite.
2. At a nonroot block, p is not in S_B and S_B∩N_{<=2}(p) can be monochromatic in a proper two-coloring of J_B. This means no pair of these vertices is separated by odd path parity in the same component of J_B.

A nonsingleton block is bridgeless and has minimum internal degree at least two. Its bridge ports are distinct, since a vertex cannot accommodate two bridges under the total degree bound. Singleton blocks have no chosen vertices (use the empty transversal).

Color the two packing classes by processing blocks from the root. Each nonroot selected vertex is at distance at least one from its incoming port. Selected vertices in incomparable blocks have distance at least four: there are at least two bridges and a positive initial and final segment. Two selected vertices in ancestor/descendant blocks can be at distance <=3 only if their blocks are adjacent, or separated by exactly one singleton block and exactly two bridges. Indeed, three bridges and the descendant's initial segment already contribute four, and two bridges with a nonsingleton intervening block contribute additionally a positive segment between distinct ports. These two types of potential predecessor cannot both occur for one block.

Across one bridge, with upper port q, an upper selected vertex participating in any such short path must be within distance one from q. There is at most one by the separation >=3. Across two bridges through a singleton it must be exactly q. All participating lower vertices are within two of p. Thus in either case they can all be made opposite to the one already colored upper vertex by flipping the coloring of J_B that makes the near-port vertices monochromatic. There is no cross-block conflict at distance one or two beyond what this same condition already prohibits for equal packing colors. Paths between two vertices in a single block never get shorter by taking a bridge; alternatively a simple path that leaves and returns would require a cycle in the block tree.

The union S of the chosen transversals hits all odd cycles since none uses a bridge. Bipartitely color G-S, giving the other two independent classes. This proves the criterion. It uses no numerical thresholds for block count and is constructive given the local transversals; verify the monochromatic constraint using connected parity checks.

## Obtaining the port criterion from a 3-packing transversal

In the root, use the given 3-packing unchanged. In a nonroot block use it unchanged if p is not selected. Its auxiliary graph is edgeless, so all near-port choices can have the same packing label.

Otherwise p is selected and its internal degree is exactly two: one incident edge is the incoming bridge. Replace p by either internal neighbor t. Any odd cycle avoiding the other selected vertices must have contained p, hence must have used both internal neighbors of p and therefore t. Thus the modified set is still a transversal. Every other selected vertex is at distance at least four from p and at least three from t. Consequently the distance-three graph of the modified set is a star centered at t, plus isolated vertices. The only modified selected vertex within two from p is t. Both local requirements now hold. This is the only repair needed.

For a concrete family needing more than a one-vertex local transversal, join two disjoint triangles by two equal-length paths of length L>=2 between distinct pairs of vertices, with disjoint interiors. Select the unused vertex of each triangle. Their distance is L+2, and deletion leaves an even cycle. Any transversal has at least two vertices because the triangles are disjoint. These blocks can be mixed and attached at available ports, including exactly the selected ports.

## Sharpness within this family and separation from older hypotheses

- There is no universal (1,1,2) coloring even for subcubic cactus graphs: attach each of the three vertices of a central triangle by a bridge to a separate leaf triangle. Every triangle needs a vertex outside the two independent classes. Whatever the central choice, the entire attached leaf triangle at its bridge is within distance two.
- There is no universal (1,1,4,4) coloring even for subcubic cactus graphs: attach a central singleton by three bridges to three disjoint triangles. For any one selected vertex per triangle, all three pairwise distances are at most four, so they cannot fit into two distance-five classes. Thus one cannot demand both packing classes have distance five instead of four.
- The first cactus can be made neither claw-free nor (3,0)-saturated nor 1-saturated: connect an unused vertex of any leaf triangle to a new degree-three vertex bearing two leaves. The three original central cubic vertices each have all neighbors cubic and remain pairwise adjacent, and the added vertex is the center of an induced claw.

For an unbounded-size single-block example, start with an even cycle of length 10r, r>=1. For each i=0,...,r-1 add a new vertex t_i adjacent to consecutive vertices 10i and 10i+1, sharing that cycle edge with the new triangle. The new vertices are pairwise at distance >=4 (for r>1), deleting them gives the original even cycle, and at least r vertices must be deleted because the triangles are pairwise vertex-disjoint. The graph is subcubic and bridgeless; unused degree-two cycle vertices and t_i supply ports. This is not a family whose local odd cycles can be treated by choosing only one representative per entire block.

The general conjecture is not reduced to bridges alone: blocks lacking a suitable separated transversal or admissible port sets still need a separate argument. The short-path reasoning applies more generally with distinct bridge ports in nonsingleton blocks when port-coherent local sets are already supplied; subcubic degree is used to guarantee the distinctness and the degree-two switch.
