# Join superadditivity for competitive zero forcing: a sufficient criterion

[Public baseline](STATE-OF-THE-ART.md) · [Exact replay](verification/replay.js). The unrestricted question remains open in this work.

## Proposition

Let G_i (1 <= i <= r, r >= 2) be connected graphs, each of order n_i >= 3, and write d_i=n_i-Z(G_i) and e_i=Z_g(G_i)-Z(G_i). If the sum of the e_i is at most the sum of the d_i minus their largest value, then

    Z_g(G_1 join ... join G_r) >= sum_i Z_g(G_i).

In particular, the join inequality holds for any number of connected complete multipartite summands of order at least three. For two summands it also holds if one has competitive gap zero and the other has gap at most one.

**Proof.** The classical join identity cited as Lemma 27 in [Connected forcing density and related problems](https://arxiv.org/pdf/2507.11194) gives Z(join) = sum(n_i) - max(d_i), by induction. Annor–Howerton's general inequality Z_g >= Z gives the stated criterion by subtraction. For the last special case, each d_i >= 1: leave the endpoint of any edge white and color all other vertices initially.

For the multipartite assertion, each d_i <= 2. Indeed, each force when at least two vertices are white targets the only remaining white vertex outside the source's part; afterwards all whites lie in that part, so no further force is possible until only one remains. We now show independently that any connected graph on n >= 3 vertices admits a retained outcome with a force. Choose a vertex v to be colored last and arrange that one neighbor is seeded on an earlier turn by the final player. Follow the intended order while moves are legal and no force has occurred; if an intended move is blocked by preservation and the current player has no available force, a legal nonblocking seed leaves an opponent force available immediately. Otherwise the ordered play ends with a legal force or already contains one. In any subtree that admits a play with a positive force count in at least one coordinate, a positive force count in some retained pair survives induction: if the mover's maximum is positive the claim follows, and otherwise no pair is removed on that coordinate. The base case uses the fixed value of a move when forming the child outcome. Consequently Z_g <= n-1 and d_i-e_i >= 1. Thus the sum of d_i-e_i is at least r >= 2 >= max(d_i), as required.

This is a deduction from the classical join identity plus a preservation observation. It is not a priority claim on either ingredient, an unconditional answer to Question 1, or an exact multipartite formula.

## Four adaptive rounds
We count five substantive hypotheses as assessed; 45 of the quota of 50 were not executed as distinct hypotheses. Graph instances, partition shapes, passes and seed variations are not separate hypotheses.
1. **Structured joins and large gaps.** All 78 fixed (order 5, order 6) paired family recipes satisfy the join inequality in exact backward induction; two give equality. The auxiliary screen over 72 family/order instances found no competitive gap of two. This was a numerical screen, not a proof over these whole families.
2. **Small classical capacity.** Complete multipartite controls: all 182 partitions of orders 3 through 11 with at least two parts satisfy the two-force cap. The proposition proves a uniform criterion and the claimed multipartite join inequality. The stronger proposal that all noncomplete multipartite graphs attain n−2 is false (even-order stars, already known in Proposition 10); it is not presented as a discovery.
3. **Gap screen and eligibility.** An exact 600-instance density screen produced competitive gaps 0,1,2 with counts 521,78,1. Thus replacing the gap criterion by a universal bound of one is false. The graph with ordered adjacency masks [6,17,233,4,2,68,164,68] has Z=2, Z_g=4 with seed outcome (2,2). An additional 450 sparse/tree recipes produced no gap of two; this screen proves no structural tree theorem.
4. **Try the obstruction against a small join.** The gap-two witness joined to K3 has Z=5 and Z_g=6, retained outcome (3,3). The simple classical criterion cannot certify this pair, but direct competitive evaluation gives equality, not a counterexample. Other order 3–5 path, star, clique and clique-with-leaf recipes on this witness did not violate the proposed inequality either. Two distinct evaluations (binary bit masks and literal per-vertex coloring) agree on the gap witness, the K3 join, two degree-heterogeneous joins, the paper's P4-join-P4 anchor, and the example multipartite instance.

### Status
No general superadditivity proof or counterexample. A counterexample must fail the displayed gap criterion. In particular with two connected summands, at least one gap is positive, and if one gap vanishes the other must be at least two. The gap-two witness is a useful exact control, not a source of a counterexample by itself.