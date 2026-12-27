# The three-colour Ramsey number of the eleven-vertex path is 21

Let P_r be a path on r vertices. Then
$$
 R(P_{11},P_{11},P_{11})=21.
$$
This settles the eleven-vertex instance of the path conjecture, not the general all-order conjecture. The proof is analytic; the standalone verifier checks arithmetic, the lower example and an exhaustive two-template intersection control, not the complete colourings of K21.

## Prior results used
- Dybizbański, Dzido and Radziszowski, [On Some Three-Color Ramsey Numbers for Paths](https://arxiv.org/abs/1207.5851), 2015, for the conjecture, classic lower construction, Theorem 4 (Faudree–Schelp exact extremal number) and Appendix A Table IV (Gyárfás–Rousseau–Schelp bipartite path extremal numbers). Graham's [November 2026 result](https://hexagonmath.org/2611.00877v1) closes the previous order P10. The alternate-name, repository tree and history checks are in BASELINE.md; this is not a categorical claim of first priority.
- Schaudt and Stein, [Partitioning two-coloured complete multipartite graphs into monochromatic paths and cycles](https://arxiv.org/abs/1407.5083), two paths in a fair complete multipartite graph with at least three parts. Fair means no part has more than half the vertices.
- Füredi, Kostochka, Luo and Verstraëte, [Stability in the Erdős–Gallai Theorems on cycles and paths, II](https://users.renyi.hu/~furedi/PUBS3/furedi_238_kostochka_ruthluo_verstraete_Erdos-Gallai-stability_II.pdf), Discrete Mathematics 341 (2018), 1253–1263, Theorems 1.3 (Kopylov) and 2.3. We use both their threshold and all nonempty exceptional template families at circumference parameter 12.

## 1. Each colour has a giant
Assume a 3-edge-colouring of K21 has no monochromatic P11. For any one colour, suppose its largest component has at most ten vertices. The complete multipartite graph between its components is coloured with the other two colours. It is fair, and there are at least three nonempty parts. Schaudt–Stein partition its vertices into two monochromatic paths, one of which has at least eleven vertices, a contradiction.

Thus every colour has a component C on s≥11 vertices. Write t=21−s for the number outside. In fact t≤8: if t=9 or 10, the other two colours cover a K9,11 between C and its complement. The bipartite path extremal value for P11 on K9,11 is 49 (Gyárfás–Rousseau–Schelp, DDR Table IV, row 3, with c=4 and a=9,b=11: f1=a+(b−1)c). Two P11-free colours cover at most 98 of 99 edges, contradiction. Equivalently one can use the odd-path bipartite Ramsey theorem of Faudree–Schelp at (11,9).

## 2. The connected bounds and stability templates
For a connected P11-free graph D of order s≥11, add a universal vertex u. The resulting graph D+u is 2-connected: deleting u leaves D connected, and deleting any other vertex leaves the universal vertex. A cycle of length at least 12 through u would leave a path of at least eleven vertices in D. A cycle of length at least 12 avoiding u also yields that path in D. Thus Kopylov's theorem applies at k=12.

Write h(n,k,d)=binom(k−d,2)+d(n−k+d). Kopylov gives e(D)≤max(h(s+1,12,2),h(s+1,12,5))−s=max(s+27,4s−9). For s≥13 the latter wins. For all s≥13, the stability threshold max(h(s+1,12,4),h(s+1,12,3))−s is 3s (the two expressions are 3s and 2s+12). Above 3s, D+u is a spanning subgraph of a template H(s+1,12,2), H(s+1,12,5), G2 or G3 of Theorem 2.3. G4 is empty for k=12.
- H2 permits e(D)≤s+27.
- In H5 the five hubs are universal, and every other vertex lies in a fixed rest with at most one edge. The universal u of D+u must be one of the hubs: the rest has s−4≥9 vertices, so none of them is universal in the containing template. In D the four remaining hubs have at most one edge outside them.
- G2 has a clique A of size five, an independent set B complete to A, and C2 whose vertices have precisely the two neighbours a1∈A,b1∈B. If C2 is empty then the template embeds in H5. Otherwise, writing c=|C2|≥1, the edge cap in D is 4s−10−3c. When s=21 and c=1, B has size 16, so u=a1 is the only universal vertex. Removing the four remaining A-vertices from D then leaves at most the single edge from C2 to b1.
- G3 has a set J inducing at least two star components each with at least two vertices; its only possible neighbours outside J are the two vertices of A′⊆A. Thus j=|J|≥4. The universal u is in A′: no vertex in J is adjacent to the three vertices of A outside A′, and outside J only A′ can be adjacent to J. In D, J has at most j cross-edges, all incident to the one remaining member a of A′, and at most j−2 internal edges. Removing J leaves D−J connected because any excursion through J in a path between outside vertices would have to enter and leave at a; take a simple path. Thus for q=s−j≥11 the bound on e(D) in G3 is max(q+27,4q−9)+2j−2; for q≤10 it is binom(q,2)+2j−2. This argument needs no assumption about edges internal to B.

For s∈{19,20,21}, the G3 formula is at most 2s+23: for q≥11 it is at most max(2s+14,4s−19)≤2s+23, and for q≤10 the maximum of binom(q,2)−2q is 25 at q=10. For s=13, q≤9 and j≥4, the G3 maximum is 42 (q=9,j=4), with all other pairs giving <42. In the 42-edge equality case D−J is K9 and J has two edges, one in each two-vertex star, and all four J-vertices attach to a. A path through an edge of J, then a, then the remaining eight vertices of K9 has eleven vertices, impossible. Therefore G3 at s=13 has at most 41 edges in a P11-free giant.

## 3. Two colours must have the same rigid giant size
The edge count of a colour is at most 4s−9+binom(t,2), i.e. for t=0,…,8:
$$
 75,71,68,66,65,65,66,68,71.
$$
For t=0 or 1, any colour of total size at least 70 has e(C)≥70 and passes the stability threshold 3s. H2 is too sparse. G3 is too sparse by the preceding cap. In G2 either its auxiliary set is empty (H5 case), or the edge cap only allows s=21 and c=1, in which case four vertices leave at most one edge in the giant. In H5 that same four-deletion conclusion holds. After the four vertices are deleted we have a K17 containing at most one edge of this colour (t≤1). Since the exact P11-free edge cap on 17 vertices is binom(10,2)+binom(7,2)=66, the other two colours cannot cover even 135 of 136 edges. This rules out total≥70 for t=0,1. The profiles are not ruled out at smaller edge counts.

All colours now have at most 71 edges, and only t=8 may have 70 or 71. Since binom(21,2)=210, at least two colours have at least 70: 71+69+69=209. For each of these take its 13-vertex giant C and 8-vertex remainder R. Then e(C)≥70−28=42>39. H2 has cap 40, nonempty G2 cap 39, and G3 cap 41. Thus the giant of each of these colours embeds in H5 after adjoining u. Its full original template consists of K8 on R and, on C, four hubs joined to everything, plus one edge among the nine nonhubs. Each full template has 71 edges and at most one absent edge in its actual colour.

## 4. The two large templates cannot coexist
Label the two templates red and blue. Their complete 8-vertex exteriors R_red,R_blue overlap in w vertices. Because edges in both templates can appear in at most one actual colour, the two full templates could overlap in at most two edges (each has at most one absent edge). In particular binom(w,2)≤2, hence w≤2. Even under the weaker allowance of three overlaps, w≤3 and what follows still works.

If a red hub belongs to the blue exterior, it has at least 8−w−1≥4 other blue-exterior vertices in the red giant. The four edges to them are asserted by both templates, impossible. The same holds with the colours reversed. Thus all eight hubs (before allowing overlap) are in both giants. If there is a shared hub, it yields overlaps with all other vertices of the intersection of the giants, whose size is 21−(16−w)=5+w. There are again at least four overlapping edges. If the two hub sets are disjoint, all 16 edges between them are asserted in both templates. Either way is impossible.

For the lower bound partition K20 into four parts of five. Colour edges between parts according to the three perfect matchings of K4 and colour intra-part edges arbitrarily. Every monochromatic component lies in the union of two parts; no component can supply eleven vertices. This is the standard lower witness. The upper and lower bounds coincide.

## Independent exact controls
`node verify.js`: nine giant orders, 18 surviving edge-count triples after sorting by exterior sizes; 360 integral 3×3 type tables for two templates of marginal sizes (8 exterior,4 hubs,9 other), with 75,600 literal edge checks matching the independent binomial overlap count. In fact even after dropping the one special edge per giant the minimum template overlap is 10. The verifier also checks every vertex's monochromatic component in the standard four-by-five witness. The analytic proof does not depend on these computations.
