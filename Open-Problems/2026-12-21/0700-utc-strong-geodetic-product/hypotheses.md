# Adaptive ledger: 28 assessed, 22 not tested

An assessed hypothesis was proved or falsified as written, sometimes both by a proof and a separate computational replay. The hundreds of graph cases and table entries are controls, not hypotheses. Rounds follow the mathematical dependencies.

| ID | Hypothesis | Actual check and outcome |
|---|---|---|
| A01 | Geodesic projection in a Cartesian product is geodesic after removing repeats. | Proved by additive distances. |
| A02 | A private vertex without any selected copy can only be covered from its two hubs. | Proved by projecting and excluding adjacent pairs involving the universal vertex. |
| A03 | Each cell can visit at most one copy of a private vertex. | Refuted: put the change of layer at the private vertex, giving two distinct copies. Literal vertex-path replay. |
| A04 | Same-layer cells can visit another layer along a geodesic. | Refuted by the second coordinate distance being zero. |
| A05 | All modular-sum cells are needed to span the layers for n private vertices. | Refuted by using only one orientation of each off-diagonal pair; literal replay. |
| A06 | Modular-sum color classes cover every layer even with one orientation removed. | Proved via the mod-n involution l↔c−l; 192 literal product controls. |
| A07 | The nominal exact value is the published upper bound kn+1. | Refuted: unused reversed cells on a single hub pair cover the universal layers. |
| B01 | The tight local bound at a missing hub-layer comes from the opposite hub's terminal count. | Refuted; the correct bound is the deficient hub's terminal count, because the other endpoint is pinned at the missing layer; e.g. counts 1 and n give at most 1, not the tight bound n. The weaker n count remains valid. |
| B02 | Every missing hub terminal costs at least half the sum of corresponding endpoint deficits over all pairs. | Proved in the precise form Σ_ij max(h_i,h_j) ≥ (k−1)Σ_i h_i/2 for r_ij=n; exact integer controls. |
| B03 | An optimum on the original k≥4 family can omit a hub copy. | Refuted by strict inequality in B02; hence unique minimum set. |
| B04 | Each component of heavy pairs must have minimum degree two for this lower-bound mechanism. | Refuted as necessity: attach a tree to a heavy cycle; assign distinct incoming edges, including at the leaves. |
| B05 | A spanning cycle in each heavy component is needed. | Refuted by the same assignment on a unicyclic spanning subgraph; branches are allowed. |
| B06 | The missing-terminal cost and the excess-private cost necessarily double count. | Refuted: for a deficient heavy pair r−min(b_i,b_j) ≥ (r−a)_+ + max(h_i,h_j). |
| B07 | The same kn lower bound holds with no heavy pairs at all. | Refuted by a star base: when k≥2n the cited Corollary 6.7 gives sg=k. Not a new example. |
| C01 | The even layer capacity is just the cell count divided by n/2. | Refuted: loops cover only one layer, so 2n−1 instead of 2n. |
| C02 | The even incidence bound is attained. | Proved by two orientations of a 1-factorization plus the diagonal loops. Independent small DP. |
| C03 | Odd layer capacity can be read from incidences alone. | Refuted as exact: one cover consumes at least (n+1)/2 cells, improving that bound by one. |
| C04 | All near-perfect matchings of the first odd copy can be completed using loops alone. | Proved by their distinct missing layers. |
| C05 | Completing the second odd copy requires a second set of loops. | Refuted: omit two rounds, orient cycles and the path in their union, and assign incident edges. |
| C06 | The second-copy augmentation necessarily leaves a loop as spare. | Refuted: exactly one omitted off-diagonal cell remains in the explicit construction. |
| C07 | Odd spare-cell labels are fixed by the round-robin. | Refuted by independent relabeling to any two distinct layers; 986 tests. |
| D01 | An arbitrary extra private fiber requires more than one selected copy to be covered. | Refuted by paths from its layer-0 terminal to one incident hub in each layer. |
| D02 | Excess private terminals cannot route through the universal vertex. | Refuted by pairing with a third hub and taking the layer change at u. |
| D03 | An unused full layer edge cover can be repurposed for u. | Proved and checked by literal paths. |
| D04 | All saturated even products attain kn. | Refuted by layer-incidence exhaustion and the strict deficient-hub bound. |
| D05 | An odd saturated pair allows two spare cells. | Refuted by the cell-number bound; independent exact DP for n=3. |
| D06 | At odd saturation it suffices to have at least ceil(n/2) hub pairs. | Proved by assigning independently relabeled spares to cover the layers. |
| D07 | When there are too few spare cells, a single additional universal terminal suffices. | Proved by vertical-first paths to another hub, and checked by literal product replay. |

E01–E22 were not tested: arbitrary second factors other than K_n (paths, cycles, trees, products, irregular block graphs, complete bipartite factors, diameter-two regular, strongly regular); necessity of the heavy-component condition; exact values with acyclic heavy components, tree components of size two, tree components with several branch vertices, mixed isolated hubs, no heavy edges beyond known cases; base graphs with no universal vertex, several universal vertices, or adjacent hubs; independent strong-edge variant, endpoint-weighted variant, bounded path multiplicity variant, approximate coverings, and optimal-set classification outside k≥4 and r_ij=n. These are deferred, not established failures.

## Reproducibility

`node replay.js`: initial 192 literal product graphs, 37,547 shortest paths and 517,397 deficit profiles; independent factor replay 75 layer sizes with 149,188 used cells and 986 spare relocations; expanded mixed product replay 99 graphs, 36,647 literal shortest paths and 69,687 vertices; independent exact small-cover DP 148,632 states and 14,000 weighted deficit bounds. Critical scope: no empirical checks replace the proofs for unbounded parameters.
