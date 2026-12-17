# A sharp universal additive bound for orientation covers

Let e(G) be the equivalence-cover number of the line graph L(G), and let s(G) be the orientation-cover number of the finite simple graph G. A wedge consists of two distinct incident edges with a specified common endpoint. Graphs with no wedges cause no problem under either standard convention for empty covers.

## Theorem 1 (sharp universal constant)

For every G,

    e(G) ≤ s(G) ≤ e(G)+2

for the matched nonempty-cover convention (or for graphs with wedges). The upper bound applies to each fixed k-layer equivalence cover and is constructive. The additive constant two is best possible.

**Proof.** The lower bound is the known conversion assigning every edge of an orientation to the star of its tail. In an equivalence-cover layer, the nontrivial blocks are edge-disjoint as sets of edges in G. Any block consisting of pairwise incident edges has either a common endpoint, or consists of the three edges of a triangle: if xy and xz are present and an edge avoids x, it must be yz, after which no fourth edge is possible. In one orientation for that layer, direct each star block out from its center. In a triangle block, fix the wedge at the middle vertex in a single fixed total vertex order, directing both its edges outward. The choices in a layer do not conflict because its blocks share no edge. Complete arbitrary unused directions.

Add the same two global orientations for all layers at once: every edge forward in the total order, and every edge backward. The smallest vertex of *every* triangle has its wedge covered by the first of these; the largest vertex has it covered by the second. The local layer covers the middle vertex. Thus every wedge certified by any block is covered, proving the upper bound. On K3, the line graph is one clique, and an orientation covers at most one of the three wedges. Three orientations suffice, so the gap is two. ∎

This resolves the universal additive-constant question in Section 5 of Esperet–Gimbel–King and improves the published general factor-three comparison. It is not a proof of their sharper conjecture for connected G other than K3.

## Theorem 2 (one extra orientation: two layers and low chromatic number)

If G is connected, G≠K3, and e(G)≤2, then s(G)≤e(G)+1.

The one-layer case is a star if G is connected and different from K3. Take a two-layer equivalence cover. Two distinct triangle blocks cannot share an edge in one layer. They cannot share an edge across layers either: if abc is a block in layer one and abd in layer two, the wedge ca,da at a is covered in neither. A triangle cannot occur as a block in both layers, since connectivity and G≠K3 supply an external incident edge at some vertex of that triangle; its wedge with an adjacent triangle edge would then be uncovered. Also, at such a vertex v the two wedges pairing the external edge with the triangle edges must be covered by the other layer. In that layer the two triangle edges therefore belong to one star block centered at v. Thus at least one of the triangle's own wedges is already star-covered. The block's ordinary orientation can cover one additional wedge and a single extra orientation can cover any last wedge. All triangle blocks are pairwise edge-disjoint, so the extra orientations combine without conflict. This proves the claim. ∎

In particular the +1 bound holds for every connected G≠K3 with chi(G)≤12. For e(G)≤2 use the theorem; for e(G)≥3 use s(G)≤4, by the orientation-covering chromatic threshold in [Esperet–Gimbel–King, Theorem 14](https://arxiv.org/abs/1006.3692) (also [Janzer](https://arxiv.org/abs/2010.04450)). Thus any connected counterexample needs at least 13 colors and e(G)≥3.

## Theorem 3 (one extra orientation: three layers and disjoint triangles)

Suppose G is connected, is not K3, its actual triangles are pairwise vertex-disjoint, and G has a three-layer equivalence cover. Then s(G)≤4. In combination with Theorem 2 this proves +1 for e(G)≤3 in this family.

Let a triangle appear as a block in m layers, and let q be the number of its wedges never covered by a star block. If q≤m, use distinct ordinary-layer centers to cover those wedges; if q=m+1, designate an uncovered center in the extra layer. These local extra directions never conflict when the triangle edge sets are disjoint. The remaining problem is a *bad triangle* with q=3,m=1.

In a bad triangle, at any vertex v with external incident edges, all external edges participate in the star at v in **both** other layers. In fact, for each external edge its wedges with the two triangle edges must be covered in those two layers, because the block layer reserves the triangle edges. The two wedges cannot be in the same other layer, since then the triangle wedge at v would be star-covered. The two triangle edges are therefore split between the v-stars in those other layers. This argument shows that **no edge joins two different bad triangles**, since the two layer pairs would share a layer in which that edge is required to point outward from both endpoints.

Choose a vertex y of the bad triangle with an external incident edge, which exists by connectivity and G≠K3. In one of the other layers, the v-star analysis gives one triangle edge directed out of y; call the missing edge yz, and let x be the third triangle vertex. Make y a source within the triangle in this layer by setting y→z, and make x a source in the triangle-block layer. The only possible disturbed star wedges in the changed layer are at z and involve yz. Orient all edges incident at z outward in the extra layer. That restores every disturbed wedge and covers z's triangle wedge. If yz was previously not assigned by any star block, no restoration was even required. The edge yz is in no other actual triangle. Simultaneous repairs at different bad triangles do not conflict, since their selected z vertices are not adjacent. A designated extra wedge in a nonbad triangle uses only its own triangle edges, none incident to any bad triangle vertex. Thus the extra orientation can be completed and covers every remaining wedge. ∎

## Further fixed-cover local criterion

Keep all star blocks in their own designated orientations and allow each occurrence of a triangle block to supply one chosen center. Let q and m be as above for each triangle. If all q≤m, no extra orientation is needed in this allocation. If all q≤m+1, one extra orientation suffices precisely when a single orientation covers a wedge at some originally uncovered center of every triangle with q=m+1, in this prescribed allocation model. Necessity and sufficiency follow by counting and filling the remaining centers in the original layers; this is not a necessary condition on unrestricted covers. Constraints with q=2 are two alternative conjunctions of two edge directions and distribute into 2-CNF, so if all deficient triangles have q=2, feasibility here reduces to 2-SAT. A q=3 constraint is exactly exclusion of the two cyclic triangle orientations. A bad triangle shows why merely reassigning centers with stars frozen cannot always yield +1; Theorem 3 deliberately makes a controlled change to a star orientation.

The general connected +1 question, especially e(G)≥3 with overlapping triangles and high chromatic number, is left open.
