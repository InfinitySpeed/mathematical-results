# Smaller explicit counterexamples to the modulus-six AFK bound

The Alon–Friedland–Kalai conjecture at modulus six was already disproved by [Bo Ning, arXiv:2612.06621v1](https://arxiv.org/html/2612.06621v1), using zero-sum-free sequences of [Gao–Geroldinger–Wang–Zeng](https://arxiv.org/abs/2611.24775). Here we lower the orders in Ning's Theorem 3. No minimum-order or worldwide-priority claim is made. See the [dated literature gate](STATE-OF-THE-ART.md).

| Graph class | Ning's vertices / edges | This construction |
|---|---:|---:|
| Loopless multigraph | 265 / 1326 | **178 / 891** |
| Simple | 2827 / 14136 | **790 / 3951** |
| Simple bipartite | 3283 / 16416 | **1447 / 7236** |

Each graph has 5n+1 edges and contains no nonempty edge set all of whose degrees are multiples of 6.

## Exact modular construction and proof

Use Ning's explicit 76-occurrence sequence S in (Z/6)^15 (§4), including its four copies of the unit F1. The checker independently reconstructs S. Its 19-term local block has 1,289 possible residues (524,288 literal subsets) and no nonempty zero. The 11 terms in the high block have u-coordinate one, and their nonempty zero-u subsets must have size six. Exactly 462 choices enter the check; cancelling the F1 and F2 coordinates and then the three local blocks leaves 362, 282, 112, 37, and 0 choices. A change of basis is validated by an independent integer determinant and coprimality with six.

Represent each occurrence by a connected tree of fresh vertices of total graph degree six, plus edges to coordinate terminals and one auxiliary terminal w. Sometimes a direct edge replaces the tree. Inside the fresh tree, selection of any incident edge forces all six edges at its vertex and recursively all edges in the gadget. A gadget's residue vector at coordinate terminals equals its specified position in the sequence. A tree with s fresh vertices contributes exactly 5s+1 edges, since it has s−1 internal edges and 6s−2(s−1) external edges.

**Rooted copies.** Remove the four unit F1 positions and identify coordinate F1 in four seed copies, keeping all other coordinates separate. Include one direct starter edge with F1 residue one and use transforms fixing the unit F1. If a nonempty selection in one residual copy cancels its fourteen fresh coordinate rows, its F1 residue is one: residue 0 would already contradict zero-sum-freeness of S, while any residue from 2 through 5 can be cancelled by at most four deleted F1 terms. Thus there are at most five unit contributions at the shared F1, and its residue cannot vanish unless no copy or starter was selected. This uses the exposed 76-term seed, not the stronger published rank-dependent bound with omitted construction.

**Two auxiliary reserve gadgets.** For loopless multigraphs, a two-vertex fresh path has five parallel edges from each endpoint to w. It contributes root residue ten, i.e. four. For simple graphs, use an eight-vertex fresh path, 30 external edges divided as six to each of five ordinary coordinate terminals, and four external edges to w. Use distinct neighbors for each terminal. Its ordinary residue vector is zero even when those coordinates belong to active seed copies. Each auxiliary gadget adds exactly +1 to e−5n, and neither one nor two selected gadgets can have zero residue at w: their nonempty residues are four and two. Thus after the ordinary choices vanish, the auxiliary choices vanish as well.

**Sparse simple and bipartite packing.** Map each e_ij basis vector to a binary weight-five column with its own f_i coordinate zero, keep each f_i unit, and give the used F columns weight five. Then e_ij and e_ij+f_i are binary weight-five and weight-six terms, respectively; each uses one fresh vertex with six distinct terminal neighbors. A weight-five term uses w as its sixth neighbor. For the rooted simple winner F1 is fixed; its four single occurrences were removed. The other terms use degree-completed fresh paths. A single-term external degree list is assembled by balanced column placement: each terminal connects to distinct currently least-loaded admissible fresh vertices and the rows can be permuted to match the required degrees, which differ by at most one. A coordinate can absorb six extra edges without affecting any residue.

For the bipartite version all terminals lie on one side. Take a path on a fresh same-side vertices, subdivide all its edges, then add new opposite-side leaves until each original path vertex has degree six. There are 5a+1 opposite-side vertices, so the total gadget has 6a+1 vertices. Its opposite-side external degree demands are four on subdivision vertices and five on leaves (six on the unique opposite-side vertex when a=0). Apply the same balanced terminal placement on that side. The selected basis gives 53 gadgets with one new vertex, 21 with seven and two with thirteen, per seed copy. Use six disjoint coordinate copies with shared w and no auxiliary reserve gadgets. Any nonempty selected terms would contradict the original zero-sum-freeness in the corresponding copy.

The explicit order counts are 2+4(14+29)+2·2=178, 2+4(14+179)+2·8=790, and 1+6(15+226)=1447. All modular, edge and graph-class assertions above were checked on the actual generated occurrence records and adjacency lists. The determinant values of the three winning matrices are respectively 1, 5 and 17.

## Reproduction

Run `node generate.mjs > graphs.json` then `node check.mjs graphs.json`. The optional bounded search can be replayed as `node generate.mjs --search > reproduced-profiles.json`.

[Certificate](certificate.json) supplies explicit matrices. The generator emits complete edge lists including every parallel edge, partition labels and occurrence edge intervals. The checker separately computes determinant, modular sums, tree connectivity, degree constraints, simple/bipartite conditions, and whole seed zero-sum-freeness. It does not import the generator. See the [hypothesis ledger](https://github.com/InfinitySpeed/mathematical-results/blob/bf9ed4581ae0d03f1f8f139bbf24034681a38cb5/Open-Problems/2026-12-12/2300-utc-afk-six-counterexample-size/hypotheses.md) and [full profile log](profiles.json).
