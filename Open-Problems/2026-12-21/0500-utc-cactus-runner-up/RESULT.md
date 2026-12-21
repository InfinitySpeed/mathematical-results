# The second distinct connected-set maximum

Let N count nonempty connected induced vertex sets. This answers the **upper half** of [Section 5.3(2), arXiv:2612.02504v1](https://arxiv.org/html/2612.02504v1) for every feasible order n and number d of cycles. Write e=n−1−2d for the number of bridges in the all-triangle bundle, and M=2^(n−1)+n−1+d.

| Parameters | Second distinct value | Unique graph up to isomorphism |
|---|---:|---|
| d=0, n≥4 | M−2^(n−3)+1 | An edge with n−3 leaves at one endpoint and one leaf at the other |
| (n,d)=(4,1) | 12 | Triangle with a leaf |
| (n,d)=(5,1) | 19 | Triangle with one leaf at each of two distinct vertices |
| d≥1, e≥1, n≥6 | M−2^(n−4)+2 | Bundle of one square, d−1 triangles, and e−1 leaves at a common vertex |
| d≥3, e=0 | M−6(2^(n−5)−1) | Central triangle, one triangle at one vertex and d−2 triangles at a second vertex |

There is no second distinct value in the remaining feasible cases: d=0 and n≤3; (3,1); (5,2). The second *smallest* is not addressed.

## General theorem: prescribed blocks with constant rooted counts

Fix a multiset of s≥3 blocks, each an edge or a finite simple 2-connected graph, and suppose every vertex of block B_i belongs to the same number h_i of connected sets in B_i. Vertex transitivity is sufficient, not required. Let H=product_i h_i and x_i=min_{u≠v} N(B_i−v)_u. Let m_i=min_{j≠i} h_j. In the class of connected graphs with exactly this multiset of blocks the maximum M_B is H+sum_i [N(B_i)−h_i], attained exactly by bundles (all blocks through one vertex). The second distinct value is
```
M_B − min_i x_i (m_i−1)(H/(h_i m_i)−1).
```
The achievers are precisely two groups of blocks rooted at distinct vertices of central block i, with one group consisting of a single block of rooted count m_i, the other consisting of all remaining blocks, and with an attachment pair attaining x_i and an index attaining the minimum. Root choices inside blocks need not be isomorphic. For s≤2 all placements give the same value.

### Proof

Use the strict reattachment of Lemma 6 from the cited paper (it holds for all connected graphs). Choose two cut vertices and one exterior component at each, away from the other. The difference for at least one of the two relocations is positive, while the block multiset is unchanged. Therefore any nonbundle has an improving move, and a second-largest graph must be one step from a bundle. Inverting the last move leaves the blocks at two attachment vertices u,v of one central block: in the terminal bundle the receiving vertex is the common vertex, and the block containing it and the abandoned attachment vertex is unique. The moved rooted piece has all its blocks through its root after the move, hence had this structure before the move too; all unmoved blocks outside the central block are at the common vertex. Both attachment groups are nonempty in a nonbundle.

Write A and B for the products of h_j in the two groups. Because N(B_i)_u=N(B_i)_v, the counts of connected sets in the central block containing just one of these two specified vertices, and not the other, coincide; denote this count by x. The reattachment identity gives the deficit x(A−1)(B−1). With Z=AB fixed, (A−1)(B−1)=Z+1−A−B. Among A≤B this is minimized at the smallest possible A, which equals the single smallest h_j off the central block. The smallest factor is attained only by a singleton group since every factor exceeds one. Both minima can be independently attained. Bundle count follows by multiplying rooted counts for sets through the common vertex and summing the avoidant counts. This proves the formula and equality characterization.

### Application to cacti

For edges h=2 and x=1; for triangles h=4 and x=2. For a cycle of length k, h=1+binom(k,2), and deleting an attachment vertex leaves a path, so the one-sided rooted count is i(k−i) when the other attachment is i steps along the cycle. Its minimum is k−1, at an adjacent vertex.

For n≥6, d≥1, e≥1, every bundle containing a cycle of length ≥4 has a strictly improving shortening by Section 3, Part 3 of the cited paper. If a nonmaximal bundle has second value, one shortening must give the all-triangle bundle, so it has just one square and all other cycles triangles. Its deficit is 2^(n−4)−2. If a nonbundle with any longer cycle has second value, a strict reattachment yields a graph with that same longer cycle, which cannot be the unique (all-triangle) maximum; impossible. In the all-triangle block multiset, the best nonbundle with a central triangle loses at least 2(2^(n−4)−1), because each side has at least one exterior vertex and the two side sizes sum to n−3. With a central bridge it loses at least 2^(n−3)−1 by the same calculation with sum n−2. Both deficits strictly exceed the square deficit. This proves the fourth line including uniqueness.

If e=0, each cycle must be a triangle and there are no bridges. For d≥3 the same fixed-block theorem gives central triangle, smallest group factor 4, and deficit 2·3·(4^(d−2)−1)=6(2^(n−5)−1). For trees the theorem gives the central edge construction. For (4,1) the two shapes give counts 13 and 12; for (5,1) the bundles C5, C4 plus leaf, and triangle plus two leaves together all have 21. The only other shapes are the triangle with two leaves at distinct vertices (19) and the triangle with a pendant two-edge path (18); they exhaust the possible attached rooted forests. The no-runner-up cases have a single graph class. Thus the formula is unconditional at every order.

## Verification and novelty scope

The proof is independent of the finite checks. Rooted block decomposition through order 10 produced 20,555 rooted representatives; literal vertex-subset flooding and a weighted rooted block dynamic program agreed on all counts. A separately generated labelled census through order 6 checked all 6,075 connected labelled cacti there, using equality of the simple-cycle count and cycle rank (cactus characterization) rather than the rooted generator. Exact isomorphism checks verified the unique predicted runner-up shape in each census. The prescribed-block product optimization was also checked in 2,112 finite profiles. See `verification.js` and the ledger.

The cited paper's maximum and strict reattachment are prior art and are not claimed here. The exact runner-up formula for all cacti and the prescribed-block runner-up theorem are the contributions of this note; no exhaustive priority claim is made. The fixed-multiset theorem does not determine the runner-up among all graphs with a specified cyclomatic number, and the lower half of Section 5.3(2) remains separate.
