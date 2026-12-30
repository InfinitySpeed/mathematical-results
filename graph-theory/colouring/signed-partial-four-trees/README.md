# A lower bound of 22 for signed homomorphisms of partial four-trees

We prove that no signed graph on at most 21 vertices is universal for all signed graphs of treewidth at most four. The proof is purely combinatorial: the optimal 20-vertex sign-preserving extension structure forces a contradictory assignment of three triangle signs. Together with the known signed Paley target of order 29, this gives

$$
22\leq \chi_s(\mathcal T_4)\leq 29.
$$

Here the chromatic number is defined by switching homomorphisms to simple loopless graphs, not by signed list-coloring or coloring in an integer group. The result is not about arbitrary planar graphs.

## Background and scope

A signed graph has a sign in {+1,−1} on each edge. A sign-preserving homomorphism sends an edge to an edge of the same sign. A switching homomorphism additionally permits switching the source: choose a sign ε_v for each vertex and multiply the sign of uv by ε_u ε_v.

A k-tree is obtained from K_k by adjoining vertices to existing k-cliques, and a partial k-tree is a subgraph of a k-tree. Write T_k for this class with arbitrary edge signatures. For either homomorphism notion, its class chromatic number equals the minimum order of a universal target: there are finitely many signed simple graphs at any prescribed order, and disjoint union of one counterexample to each nonuniversal target is again a partial k-tree.

Montejano–Ochem–Pinlou–Raspaud–Sopena established the sign-preserving chromatic numbers 9 and 20 of T_2 and T_3, respectively [1, Theorems 22 and 25], and exhibited the 20-vertex Tromp graph. Their target is the double switching of the signed Paley-plus graph SP9+. The standard double-switching equivalence therefore gives signed chromatic number 10 for T_3: the upper bound follows by projection of the 20-target, and a smaller signed target would double to a sign-preserving one of order less than 20. These facts are not new here.

The conditional uniqueness of optimum universal targets for all planar graphs was studied by Ochem–Pinlou–Sen [2] and Bensmail et al. [3]. The latter's neighborhood argument is related to our local classification. Our contribution is formulated for closed extension families (not merely universal targets), and its application below rules out order 21 at treewidth four without enumerating any graphs. The order-29 upper bound follows from the Paley extension property already discussed in [4]. We give an independent exact check as supplementary evidence.

## 1. Closed extension families

For a target H, a nonempty collection A of its k-cliques is *closed* if the following holds for every K in A: for every prescribed list of signs from a new vertex to K, there is some vertex x outside K whose edges to K realize that list and such that replacing any one vertex of K by x gives another clique in A. In the signed setting, the list may be matched up to a common sign on all k edges (switching the new vertex). Call a pair or vertex *active* if it belongs to a clique in A; a pair is counted as positive or negative only if it is active.

Every universal target has a closed family. Indeed, start with a signed k-clique, and at each current k-clique attach a new vertex for each possible extension list, then repeat independently on the resulting k-cliques to a finite depth. These finite graphs are k-trees. Starting with all target k-cliques, iteratively remove those without the required witness and child cliques. Any homomorphism of the finite branching graph of depth d yields a surviving target clique after d iterations. In the switching case the switches at the existing k vertices change the extension lists by a fixed offset, so all relative patterns are still tested. Since a universal target admits a homomorphism at every depth, the decreasing sequence of surviving families must stabilize at a nonempty closed family. The construction imposes no claim that every target clique initially survives.

Conversely, we only need the usual greedy extension bound: if every k-clique in a complete target supports every relative pattern, one may start by building an image of any signed k-clique inside a sequence of replacements of the vertices of some target k-clique (prescribing the internal signs of the new vertices as they are introduced), and then extend along a k-tree insertion order. Missing edges in the source partial k-tree are given arbitrary signs.

## 2. A local rigidity lemma for sign-preserving pairs

**Lemma 1.** If a sign-preserving closed family of pairs has support on at most nine vertices, it uses exactly nine vertices, all pairs are active, and the positive-edge graph is the 3×3 rook graph.

**Proof.** Fix an active vertex x. Let A and B be its active positive and negative neighbors. Both are nonempty because closure requires both signs at x. For every y in A, closure of xy supplies in A a positive and a negative active neighbor of y. The same holds for B. Any finite two-edge-colored graph in which every vertex has an incident edge of each sign needs at least four vertices: order three would require an alternating triangle. Thus |A|,|B|≥4, proving support at least nine and equality forces all pairs active, four edges of each sign at every vertex.

At equality let λ_y be the positive degree of y within A, y∈A, and μ_z the positive degree of z into A, z∈B. We have λ_y≥1. Each z has a negative neighbor within B, so its positive degree within B is at most two and hence μ_z≥2. Counting positive edges between A and B gives
$$
12-\sum_{y\in A}\lambda_y=\sum_{z\in B}\mu_z.
$$
Both bounds force equality throughout. This gives a 4-regular positive graph in which adjacent pairs have exactly one common neighbor and nonadjacent pairs exactly two; it is strongly regular with parameters (9,4,1,2).

For completeness such a graph is the rook graph. The neighborhood of any vertex o consists of two disjoint edges. Each nonneighbor of o chooses exactly one endpoint of each edge as its two neighbors there: choosing both endpoints of either edge would give an adjacent pair too many common neighbors. Each of the four possible choices occurs once, by the nonadjacent-pair common-neighbor count. The four nonneighbors induce a cycle of length four since each has two remaining neighbors there. Two choices sharing an endpoint must be adjacent; otherwise they share that endpoint and both cycle neighbors, contradicting the common-neighbor count. This is precisely the rook graph on nine cells. ∎

## 3. Rigidity of closed sign-preserving triples

**Lemma 2.** A sign-preserving closed family of triples uses at least 20 vertices. If it uses exactly 20, its active pairs form a complete graph minus a perfect matching; the endpoints of each missing pair have opposite signs to every other vertex. In fact its active signed graph is the double switching graph of SP9+.

**Proof.** For active x, let P_x and N_x be its active positive and negative neighbors. The triples containing x with their other two vertices in P_x give a sign-preserving closed family of pairs inside P_x: prescribe positive sign to x and any two signs to the other vertices of a triple. Every vertex of P_x belongs to such a pair, by applying closure with a positive sign at x and keeping x and that vertex. The analogous statement holds in N_x.

Consequently both P_x and N_x have at least nine vertices, and every vertex in either pair family has at least four active edges of each sign within that family. The support has at least 19 vertices.

If it has exactly 19, all pairs are active, and each sign degree is nine. Lemma 1 applies to the positive and negative neighborhoods P,N of any x. Counting positive edges across P,N from the two sides gives respectively 9(9−1−4)=36 and 9(9−4)=45, a contradiction.

Now assume 20 active vertices. Each has at most one inactive partner. Let A and B denote the vertices with no inactive partner and active positive degree nine and ten, respectively. All remaining vertices have an inactive partner and both active sign degrees nine.

For x∈A write P=P_x, N=N_x, so |P|=9 and |N|=10. In P, the pair family is the rook graph by Lemma 1. Each z∈N has at least four active negative edges inside N, hence at most five active positive edges there. For y∈P the active positive degree into N is 4+1_{y∈B}; for z∈N the active positive degree into P is at least 4+1_{z∈B}. Thus
$$
36+|B\cap P|\geq40+|B\cap N|.
$$
Every x∈A therefore has at least (|B|+4)/2 positive neighbors in B. Interchanging signs gives at least (|A|+4)/2 negative neighbors in A for each vertex of B. If just one set is nonempty the corresponding inequality is impossible. If both are nonempty, counting positive edges across the two sets would require
$$
\frac{|A|(|B|+4)}2\leq\frac{|B|(|A|-4)}2,
$$
also impossible. So A and B are empty, and the inactive pairs form a perfect matching.

Each active sign degree is now nine. By Lemma 1 every pair inside either sign neighborhood of any vertex is active. If x and x' form an inactive pair, they cannot have the same sign to any third vertex; otherwise both would belong to one of that vertex's sign neighborhoods and the pair would be active. Thus they have opposite signs to every third vertex, as asserted. The active graph is an anti-twinned double switching graph. Taking one mate as infinity and representatives of the other pairs from its positive neighborhood gives the rook graph, so the double switching quotient is exactly SP9+. ∎

This local conclusion is what is needed below. It applies to any closed triple family, even if it is a link of a larger closed family, and regardless of optional signs on target edges not used by that family.

## 4. The order-21 obstruction

**Theorem.** No signed simple target on at most 21 vertices has a nonempty closed family of signed four-cliques. In particular there exists a signed partial four-tree with signed chromatic number at least 22.

**Proof.** Complete the target by arbitrarily signing any absent edges; this preserves an existing closed family. For any active vertex x switch so that every edge incident to x is positive. Delete x from the active four-cliques containing it. The resulting triple family is sign-preserving and closed: a relative extension pattern for four vertices is specified by the three signs to the other vertices after setting the sign of the edge to x to positive.

Lemma 2 shows that this link uses at least 20 vertices. Hence the full target has order at least 21. At equality every active vertex has all other vertices in its link and, by Lemma 2, the link has a perfect matching of inactive pairs whose endpoints are anti-twins.

Fix x, and choose one such inactive pair y,z in its link. The statement that the pair is inactive means no clique in the original closed family contains x,y,z together. Consequently x,z are an inactive pair in the link at y, and x,y are an inactive pair in the link at z.

For distinct a,b,w let τ_abw be the product of the three edge signs on the triangle a,b,w, which is invariant under switching. Take any w outside {x,y,z}. The anti-twin rule in the three links requires, respectively,
$$
\tau_{xyw}=-\tau_{xzw},\qquad
\tau_{xyw}=-\tau_{yzw},\qquad
\tau_{xzw}=-\tau_{yzw}.
$$
But three signs cannot be pairwise opposite. This contradiction proves the local claim. The necessity of closed families from Section 1 and the disjoint-union argument then yield the chromatic lower bound. ∎

No numerical or computer-assisted assumption is used in this lower bound.

## 5. Upper bound and verification

For the order-29 upper bound, take the complete signed Paley graph on F29, with positive edges for nonzero square differences. This extension property is already present in [4]. For an independent check, add an all-positive infinity vertex and consider the resulting order-30 target. For every four-element subset and each of the eight relative sign patterns, the number of extension vertices has the following exact histogram:

| Number of extension vertices | Number of subset-pattern pairs |
|---:|---:|
| 2 | 42,630 |
| 3 | 85,260 |
| 4 | 85,260 |
| 5 | 6,090 |

Each pattern has at least two witnesses, so deleting infinity leaves at least one, proving the upper bound by greedy extension. Run `node verify_partial4_upper.js` to reproduce this integer check without dependencies.

The remaining question is the exact value between 22 and 29. The stronger conjecture that SP9+ bounds all planar signed graphs is unrelated to this new lower bound: treewidth-four graphs here may be nonplanar.

## References

1. A. Montejano, P. Ochem, A. Pinlou, A. Raspaud, É. Sopena, [Homomorphisms of 2-edge-colored graphs](https://www.lirmm.fr/~ochem/moprs10.pdf), Discrete Applied Mathematics, DOI [10.1016/j.dam.2009.09.017](https://doi.org/10.1016/j.dam.2009.09.017), especially Propositions 17 and Theorems 22, 25.
2. P. Ochem, A. Pinlou, S. Sen, [Homomorphisms of signed planar graphs](https://arxiv.org/abs/1401.3308).
3. J. Bensmail, S. Das, S. Nandi, T. Pierron, S. Sen, É. Sopena, [On the signed chromatic number of some classes of graphs](https://arxiv.org/abs/2009.12059), Discrete Mathematics 345 (2022), DOI [10.1016/j.disc.2021.112664](https://doi.org/10.1016/j.disc.2021.112664), Theorem 1.8 and Section 3 (conditional planar uniqueness), Theorem 1.10 (minor-free bounds).
4. R. Naserasr, E. Rollová, É. Sopena, [Homomorphisms of signed graphs](https://www.labri.fr/perso/sopena/pmwiki/uploads/Publications/NRS14.pdf), Journal of Graph Theory, DOI [10.1002/jgt.21817](https://doi.org/10.1002/jgt.21817).
5. Q. Chen and R. Naserasr, [Bounding signed bipartite partial t-trees and application to edge-coloring](https://arxiv.org/abs/2511.14304), related closed-extension methods for bipartite negative-girth-preserving targets.
6. C. Duffy, F. Jacques, M. Montassier, A. Pinlou, [The chromatic number of 2-edge-colored and signed graphs of bounded maximum degree](https://doi.org/10.1016/j.disc.2023.113579), Discrete Mathematics 346 (2023), Lemma 6 (standard double-switching equivalence).
7. Recent broader planar context: [arXiv:2612.41257v1](https://arxiv.org/abs/2612.41257).

No first-priority or peer-review claim is made. AI assistance was used in proof development and independent checking.
