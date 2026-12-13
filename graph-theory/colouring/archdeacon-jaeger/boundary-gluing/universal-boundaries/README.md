# Universal boundaries for orientable five-colour double covers

## Statement

For every integer d >= 2 there is a fixed connected cubic graph fragment U_d with d labelled dangling edges, such that **every** ordered boundary assignment of A4 roots of sum zero extends to U_d. An A4 root is e_a - e_b for distinct a,b in {0,1,2,3,4}. In particular U_5 can be a simple, internally bridgeless, 15-vertex fragment of girth five. It has no cyclic subset with boundary of at most four edges, counting the original dangling edges.

A graph admits an orientable five-colour double cover exactly when its arbitrarily oriented edges can be labelled by A4 roots, with signed sum zero at each vertex. The positive and negative coordinates designate the two opposite traversals; each coordinate is balanced and decomposes into directed cycles. No colour uses both directions of one edge.

## 1. The five-port certificate

In certificates.json, each edge [u,v] is oriented from u to v; a[p] stores its root index. The final five root indices in a are outward from the vertices of ports, in order. The independent Python verifier checks the degree and signed balance, enumerates all 20^5 ordered choices, and explicitly expands every witness under the 120 global colour permutations and simultaneous negation. There are exactly 23,280 balanced ordered assignments in 112 distinct orbits. The 112 witnesses cover them all. The checker uses no solver or third-party dependency. It also checks the stated structural properties by exhaustive subsets and edge deletion.

## 2. A four-port switch

Take U_5 and join two of its dangling edges to a new vertex carrying one new dangling edge, to make U_4. Given four boundary roots summing to zero, let x=e_a-e_b be the root at the new vertex's outward port. Use e_b-e_c and e_c-e_a on its other two outward darts, where c differs from a and b. The old U_5 side sees the negatives of these two roots, whose sum is x. Its five prescribed roots therefore sum to zero. This proves universality of U_4.

With two input and two output ports, U_4 implements any straight or crossed passage of two roots, including identical roots: inputs take the negatives of the incoming labels, and outputs take those labels in the chosen order. The total is zero.

## 3. All arities, without a size-dependent search

Fix d wires. Use a fixed adjacent-comparator sorting network (d passes through positions 1–2, 2–3, ..., d−1–d suffice), replacing each comparator by U_4. It implements any permutation of d labelled input tokens: assign the distinct tokens keys equal to their desired positions and set each switch according to the bubble-sort comparisons. Token labels can coincide; the keys are only used to choose the settings.

Now attach the outputs of the network in order to d copies of U_5 arranged in a ring. Copy i has one boundary port from the network and two ports on each neighbouring seam; each seam is two joined pairs of dangling edges. For d=2 there are two seams between the two distinct copies, using distinct ports.

View the boundary list as a balanced directed multigraph on the five colour names, with one arc a→b per root e_a−e_b. Its arcs decompose into directed simple cycles, allowing length-two cycles. Order the arcs by concatenating their cyclic orders. Route the input roots into that order (root notation at the input is outward from the gadget, so at the ring end of each routing wire the port on the ring has the original root; the router output has its negative).

Every prefix sum of the ordered roots is zero or one A4 root: complete cycles contribute zero and a partial cycle telescopes. Write S_i for the negative of the prefix sum through i, and S_0=S_d=0. Represent each S_i as a sum of two A4 roots. For zero take an opposite pair; for e_a−e_b take e_a−e_c and e_c−e_b with a third colour c. On seam i these two roots point outward from copy i and inward to copy i+1. The five labels outward from copy i sum to x_i−S_(i−1)+S_i=0. Invoke universality of U_5 separately on each copy. All internal roots cancel at the joins. This proves the theorem, with O(d^2) vertices using the simple sorting network just described. The construction is fixed before the input roots are known.

## 4. Exact contraction rule

Let H be a connected induced shore with a universal d-port boundary in a graph G, and let G/H be obtained by contracting it and deleting its internal edges. Restriction of an A4 flow from G satisfies the balance rule at the contracted vertex by summing the balances in H. Conversely, every A4 flow of G/H lifts, with the same roots on all retained edges, since the incident roots at the contracted vertex sum to zero. Thus this contraction loses no projected solutions in either direction.

If G is bridgeless, so is G/H: a retained edge that were a bridge after contraction would correspond to a cut of size one in G. The computational consequence is an exact simplification, not a sufficient test for universal shores in general.

In the cubic setting, if the exterior is connected and d>=3, a shore of n>d−2 vertices can instead be replaced by a cubic tree of d−2 vertices and d ports. Edges of the tree are not bridges, since each component on deletion contains a port and the exterior connects the two sides. Exterior and port edges are not bridges: walks avoiding those edges in the original graph can be rerouted through the connected replacement. A cover of this smaller graph lifts to G across its boundary. Hence a smallest bridgeless cubic counterexample cannot contain such a reducing shore. In particular the specified U_5 yields a 15→3 replacement. This last assertion is one-way: the tree generally does not realize all profiles of the shore.

## Scope

Universality is proved for the explicit fragments, not for arbitrary d-edge cuts. In particular the result does not prove that every minimal counterexample has such a shore. The exact U_5 did not occur as an induced subgraph in a scan of 19,935 order-34 cyclically 5-edge-connected snark catalogue entries, so no prevalence is inferred from this construction. The catalogue scan is supplementary, not needed for the theorem. No priority claim or external review is implied.

Background: Sang-il Oum's exposition (Conjecture 21), https://arxiv.org/abs/2607.16356.
Catalogue: https://houseofgraphs.org/data/snarks/cyc5/Generated_graphs.34.05.sn.cyc5.g6.



## Replay

Run `python3 verify.py` from this directory. The optional catalogue scan is separate.


Source: [pinned research dossier](https://github.com/InfinitySpeed/mathematical-results/blob/18caf94a5fa79a888d8b4ea117ebb29c4ed42a05/research-notes/archdeacon-jaeger/10-continued-research/archives/Jaeger-universal-boundary.tar.gz).
