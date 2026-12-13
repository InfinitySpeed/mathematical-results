# Exactly-six regular induced subgraphs near the order-27 witnesses

A graph is called clean here if no six vertices induce a regular graph. Degrees zero through five are all forbidden. This is not the stronger requirement of avoiding regular induced subgraphs of size at least six.

**Main exact result.** Up to graph isomorphism, the 16 documented clean order-27 graphs form a single closed connected component under simultaneous toggles of one or two old edges, provided each resulting graph is clean. Therefore no arbitrary number of these edit steps can reach a new isomorphism class from a documented seed. No graph in this component has a clean one-vertex extension, so this rules out a concrete class of searches for N_6≥29, not all such witnesses.

The [dated baseline](STATE-OF-THE-ART.md) records Dyson's current 28≤N_6≤52 and the 16 published clean order-27 witnesses. They are not known to be a complete catalogue. Our tests start from that pinned author dataset; no generic bound or conjecture status follows from a restricted edit search.

## Exact extension reduction

Given any clean core, let x_v denote whether the new vertex attaches to old vertex v. For a five-set S of the core let e be its edge count and d_v the degrees within S. If S and the new vertex induce a k-regular graph, then x_v=k−d_v and the new vertex degree is k. Summing gives 5k−2e=k, hence k=e/2. Conversely, when e is even and all five degrees lie in {k−1,k}, the word x_v=k−d_v is sufficient to create exactly that forbidden subgraph. There is therefore at most one forbidden neighborhood pattern on each five-set. If such a pattern is possible, add a clause negating it. This reduction precisely characterizes one-vertex extension, not just a necessary-condition filter.

Each retained core is checked by two different exact methods: a variable branch with unit propagation, and a disjoint branch on the first disagreement with a shortest still-active clause. The second independently rebuilds the original core formula by directly comparing all 32 neighborhood choices on each five-set. Allowed assignments, were any found, would also be checked as literal clean graphs with the old and new vertex on equal footing.

## Simultaneous core edits

An old six-set becomes regular after a single toggle only if four degrees already equal a common k and the two toggled endpoints both have degree k−1 (insertion) or k+1 (deletion). The exact edge count gives k=(2e±2)/6. Scan all six-sets to obtain a list of obstructions for each possible toggle. A one-toggle core is clean exactly when its obstruction list is empty.

If toggles e and f are both made, any old six-set blocked by e alone must contain both endpoints of f, or it would still be blocked. Thus both endpoints of f must lie in the intersection of the six-sets blocking e; the same criterion applies with e,f exchanged. Only pairs passing these two intersection tests need further work. For such a pair a new bad set must contain both toggles, so one can test all six-sets containing their three or four combined endpoints. A literal check over all six-sets verifies each surviving edited core. This treats two **simultaneous** edits, including cases where neither edit alone is permissible. A third edit is not covered by the pair criterion.

We use one representative from each complement pair among the 16 documented witnesses. The included permutation checks compare every adjacency bit, so conclusions transfer exactly under complement (a six-vertex k-regular graph becomes (5−k)-regular).

## Reproduction

Read the 16 graph6 seeds from the [author's pinned source dataset](https://github.com/pwdyson/regular_upper_bound/blob/af12b477cb68a3931d25719599b0a7560849a22f/data/eq6_6_6/eq6_6_6_n27_witness_only.g6). They are not republished here. Save them unmodified as `seeds.g6`, and run `node replay.js seeds.g6`. No SAT solver or external dependency is needed; results are exact integer/bit operations.

## Exact corpus results

Eight representatives account for all 16 documented graphs by explicit complementary relabellings. Over those representatives, the single-toggle scan checks all 2,808 possible edges. The 106,869 single-toggle obstruction incidences leave exactly eight clean single toggles, always between the two unique extremal-degree vertices. The double-toggle scan checks all 491,400 pairs of old edges, of which 252 pass the intersection screen and 136 leave a clean graph. Each surviving pair is incident with either the unique minimum-degree vertex or the unique maximum-degree vertex. Every one of the 144 single/double edited cores is explicitly relabelled to a member of the original catalogue. The resulting reversible adjacency graph on the 16 distinct classes is connected; closure at every vertex proves it is an entire component.

The core plus suffix solvers reject all 152 representative cases (eight unedited, eight singly edited, 136 doubly edited, accounting for their complements) using 33,150 and 129,011 nodes respectively. They agree with literal tests on 54 deterministic small graphs and 18,144 candidate neighborhoods; the direct check compares all neighborhoods, not just chosen examples. The report stores every core edit and each explicit isomorphism permutation. `replay.js` also supports an optional `--rewire` test: for representatives 0 and 2 separately, remove either unique extremal vertex, then allow its replacement to attach arbitrarily before attempting the 28th vertex. All four branches have 52 admissible labeled intermediate cores each and no final extension. This last control is not needed for the complete edit-component statement.

The scope is deliberately limited. A clean order-27 graph outside this component, or a larger clean graph whose deletions all lie elsewhere, remains possible. The numerical interval 28≤N_6≤52 is unchanged.
