# A lower bound for the minimum order of an even-cycle induced-saturated graph

For m≥6, write n=m+r for the order of a finite, nonvacuous C_m-induced-saturated graph. **The following inequalities hold for every such graph:**

| Surplus r | Necessary upper bound on m |
|---|---:|
| r≤2 | 4 |
| r=3 | 6 |
| even r≥4 | r(r+2)/2−2 |
| odd r≥5 | r(r+1)/2 |

In particular the currently located public intervals are narrowed to **17–25 for C12, 19–48 for C14, and 22–56 for C16**, with upper sources credited in the [baseline](STATE-OF-THE-ART.md). The new lower bound is m+sqrt(2m)−O(1) on the host order; the minima are not determined. It uses both edits and improves on the one-cut m+2≤r(r+1) argument.

## Proof: turn one witness into a small incidence problem

A nonvacuous host has at least m vertices because an edit must create the target. An isolated vertex cannot participate in a new cycle after an insertion, and a vertex with a neighbor must have degree at least 3 by deleting an incident edge. Thus every degree is at least 3. No vertex is universal: deletion of an incident edge would leave it adjacent to m−2 vertices in any m-vertex witness, contradicting induced degree 2. A nonedge addition at a vertex of degree d forces d−1 of its neighbors outside the witness, so d≤r+1.

Fix any nonedge, and let S be the vertices of a witness after inserting it. Before insertion, G[S] is an induced path. Set T=V(G)−S and H=G[T]. Each internal vertex of the path has at least one link to T and each endpoint at least two. Keep exactly one such link for each internal vertex and exactly two for each endpoint. Denote the number of retained links at v∈T by q_v; then sum q_v=m+2. The retained S-neighborhoods of two vertices v,w of T overlap only when they were chosen together by a path endpoint. Let b_vw be that overlap, so sum over unordered pairs b_vw=2.

Put z_vw=|(N_H(v)∪N_H(w))−{v,w}| and let e_vw be the adjacency indicator in H. In a cycle witness for toggling vw, there are at most two neighbors from their union within the witness after an insertion, or at most four after a deletion, when the endpoints are ignored. Only r vertices lie outside. Therefore

    q_v + q_w − b_vw + z_vw ≤ r+2+2 e_vw.    (1)

Here the left-hand side is a lower bound for their union of G-neighbors excluding the endpoints. This step is valid even if the second witness is unrelated to S. In addition q_v+d_H(v)≤r+1, from the degree bound.

When r≤2, the r vertices of T supply at most r(r+1)≥m+2, forcing m≤4. For r=3 and a putative m≥7, sum q_v≤12−2e(H) implies H has at most one edge. For both the empty graph and one edge on three vertices, the sum of the three upper capacities r+2+2 e_vw−z_vw is 15. Summing (1) would require 2(m+2)≤17, impossible.

## Even surplus and the asymptotic gain

Write e=e(H) and d_v=d_H(v). Summing z_vw gives 2(r−2)e−sum binom(d_v,2): for each x∈T, count pairs of other vertices with at least one neighbor of x. Also sum binom(d_v,2)≤(r−2)e. For r≥4, (1) implies

    (r−1)(m+2)−2 ≤ binom(r,2)(r+2)−(r−4)e.    (2)

The even-r entry follows by dropping the nonnegative penalty and rounding down.

## Odd surplus: integrality forces another improvement

Let r≥5 be odd and write **a=(r+1)/2**, so r+2=2a+1 and the claimed bound is m≤ra.

Sum (1) only over pairs containing a fixed vertex v. There are at least (r−2)d_v contributions to z from the neighbors of v alone. Using sum_w b_vw≤2 gives

    m ≤ (r−1)(r+2)−(r−2)q_v−(r−4)d_v.

If any q_v≥a+2, the right side is at most ra−r+3, better than needed. So assume m>ra and every q_v≤a+1, and call v high if q_v=a+1. Four high vertices are impossible: on their six pairs, (1) requires a total overlap at least 6+2e_4−sum binom(d_4,2)≥6, where e_4,d_4 refer to the induced four-vertex graph. This follows by the same z count restricted to those four vertices; binom(d_4,2)≤d_4. The overlap budget is just two. Thus m+2≥ra+3 forces exactly three high vertices, all others having q_v=a.

Among the three high vertices at least two edges are present: with zero edges the three pairs each require overlap at least one, and with one edge the two nonedges each require at least two. Hence every high vertex has a high neighbor. Every missing edge between a high and a low vertex now costs at least one overlap by (1), since z_vw≥1. There are at most two such missing edges. Thus e≥3(r−3)−2+2=3r−9. On the other hand (2) with m≥ra+1 gives (r−4)e≤(r−5)(r−2)/2. These bounds are incompatible for every r≥5 (their difference after multiplying by 2 is 5(r−5)^2+15(r−5)+12>0). This finishes the proof.

## Verification and exploration

The independent bounded incidence replay classifies all H on 3, 4, 5 and 6 vertices with exact pair capacities and two endpoint overlaps. It returns maxima 6, 10, 15, 22 in the relaxed model in both processing orders. These maxima corroborate the proof and do not produce actual induced-saturated hosts. A separate bounded circulant and local-repair search (see ledger) recovered the credited 25-vertex C12 host but did not improve any upper bound. Searches are explicitly not a certificate of any unrestricted optimal value.
