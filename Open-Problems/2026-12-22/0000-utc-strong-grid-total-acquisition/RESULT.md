# The minimum acquisition number of a strong product is 1 for every pair of factor acquisition numbers

**Theorem.** For every positive integer pair (r,s), there are connected trees (G,H) with $a_t(G)=r$ and $a_t(H)=s$, with (a_t(G\boxtimes H)=1). If both (r,s\ge2), the factors can have exactly (3r-1,3s-1) vertices, respectively; these attain the smallest possible individual orders among connected graphs with the prescribed acquisition numbers. In addition, for any fixed (r,s\ge2) and any (p,q\ge1), there exist connected trees with maximum degrees at most (r+1,s+1), acquisition numbers (pr,qs), and strong-product acquisition number at most (pq). Thus the ratio to the product upper bound can be made arbitrarily small even on sequences where both factor acquisition numbers diverge and the degree bounds are independent of (p,q).

This settles the **minimum over connected factors with their acquisition numbers prescribed**, for the strong product. It does not say every strong product has acquisition number one, settle the analogous Cartesian question, or classify all extremizers.

## Factor construction and lower bound

A petal is a length-three path (c-u-v-z) out of a common center (c); its last vertex (z) is marked. Let (S_r) consist of (r-1) petals and two pendant leaves directly at (c), of which exactly one is marked. Its vertices split into (r) paths on three vertices: the core (two leaves and center), and the outside three vertices of every petal. These groups can each consolidate to their midpoints. Therefore (a_t(S_r)\le r).

The unique path between every two marked vertices contains a degree-two vertex adjacent to neither marker (use the first vertex (u) of a petal whose marker occurs). Such two marked tokens cannot meet. Indeed by Observation 1.1 and Lemma 2.1 of LeSaulnier et al., the moves form a rooted forest. If the two tokens have the same terminal root, the barrier (w) on their path has one child toward a marker, or two if both sides flow into (w). Every such child is different from the corresponding marker, and therefore must send at least two tokens. When there is one child, the other incident edge is the parent edge; when there are two, neither can seed (w) before receiving its marker, since only the final transfer out of a child can use that edge. In all cases a first incoming move to (w) is impossible. This proves (a_t(S_r)=r).

For the smaller tree (T_r) with (r\ge2), delete the unmarked core leaf. Take one petal and the remaining core leaf together with the center as a base (P_5), with the center at position 1 in zero-based order. Its acquisition number is two (Example 1.2); the remaining petals each contribute one path on three vertices. The same (r) marked tokens give the lower bound. Thus (a_t(T_r)=r) and (|T_r|=3r-1). This order is minimal by the Lampert–Slater bound (a_t(G)\le\lfloor(|V(G)|+1)/3\rfloor) for connected graphs on at least two vertices, documented at the start of [LeSaulnier–West, *Acquisition-extremal Graphs*](https://dwest.web.illinois.edu/pubs/acqext.pdf).

## Small rooted certificates

Coordinates below are zero-based, and the witness program lists each move by row-major vertex number, source first. A (3\times3) king grid can consolidate at its center (even with only horizontal and vertical adjacency), or at the midpoint ((0,1)) of the upper side. For the latter, replay the moves
`0→1, 2→1, 3→1, 4→1, 6→7, 8→5, 7→5, 5→1`.
The corresponding side root in an ordinary Cartesian grid is impossible, as is a corner root for either adjacency convention: exhaustive finite results and code are supplied. A (3\times5) king grid can consolidate at ((0,1)), and a (5\times5) king grid can consolidate at ((1,1)). Their explicit complete move lists are constants B35 and B55 in [the replay](verification/replay.js). The transpose of each certificate has the transposed root.

## Product schedule for (S_r,S_s)

Split the product into (3\times3) tiles from the above partitions. In the core×core tile pick the center. In a core×petal tile pick (center, first vertex of the petal), a side midpoint. In every petal×anything tile pick (first vertex of the first factor's petal, midpoint of the second factor's three-vertex path). Independently give each tile's root its nine tokens using the certificates.

For each second-factor block, the first-factor core tile is now a receiver of weight nine. Every other tile in that stripe sends its root to that receiver: the first coordinates are adjacent, and the second coordinates are equal (core stripe) or adjacent (petal stripe). Each stripe now has one pile of weight (9r). The petal stripe receiver is adjacent to the core stripe receiver, since the second coordinates are the first vertex of a petal and its center. Transfer each to the core receiver. No comparison ever requires the receiver to start lighter than its donor. There is exactly one surviving pile.

## Vertex-optimal product for (T_r,T_s)

Use the base (P_5) and leftover (P_3) parts in both factors. In base×base use the (5\times5) certificate, root (center, center). In base×petal use the transpose of the (3\times5) certificate, root (center, first vertex). In petal×base use the (3\times5) certificate, root (first vertex, center). In petal×petal use the (3\times3) side-midpoint certificate as before.

Within the base stripe the receiver starts at weight 25 and each donor has weight 15. Within any petal stripe the receiver starts at weight 15 and each donor has weight 9. The same coordinate checks show all required edges exist. After the first transfers the base stripe has (5|T_r|) tokens and each petal stripe has (3|T_r|). All petal stripes therefore transfer legally into the base stripe, for one survivor. This proof includes (r=2) or (s=2) (empty list of leftover petals), with no separate computational hypothesis. The generally applicable (S_r) proof already handles either parameter one; we do not claim smallest possible orders in mixed cases involving one.

## Bounded-degree chains

For (r\ge2) use (p) disjoint copies of (S_r), and join the unmarked center leaf (connector) of each copy to the second vertex (v) of a petal of the next copy by a single edge. Each such connector now has degree two and is not adjacent to any marker. For two markers in different copies, a connector between them is a degree-two barrier. Within each copy the original first petal vertices still have degree two. Thus the chain has acquisition number (pr) exactly; the upper bound simply ignores new edges. No center degree grows, the second petal vertex's degree grows to at most three, and the maximum is (r+1). Do the same for (s,q) and run the original product schedule separately on the (pq) copy-pair tiles, giving at most (pq) piles. In particular with max degrees three for both factors, an infinite family has ratio at most (1/4). Taking larger fixed degree bounds yields arbitrarily smaller ratios, without needing degree to grow along each individual infinite family.

## Path-only consequences and validation

The replay also supplies successful (5\times5), (5\times6) and (6\times6) strong-path product schedules. Tiling (P_{6p}\boxtimes P_{6q}) gives ratio at most (4/9), with both factors tending to infinity. Keeping width five and tiling along lengths (6q) gives ratio at most (1/3). These are upper constructions, not assertions about exact or best possible asymptotic constants.

A direct weighted replay checks 900 arbitrary (S_r,S_s) products, 625 chain products, 192 tiled path products and 841 vertex-optimal (T_r,T_s) products. An independent set-union replay checks 255 selected products, using literal adjacency on the original trees. Independent unique-path checks verify 64,610 chain marker pairs and 166,650 vertex-optimal-factor marker pairs. Full counts are in [replay results](verification/replay.json). Negative heuristic searches and caps are not impossibility certificates. The main proof is constructive and independent of the experiments; only the small finite rooted move lists are used by it.

## Prior-work distinction

The [2013 paper, Section 7](https://people.cs.uchicago.edu/~pworah/acqtot.pdf#page=24) already shows (a_t(C_5\boxtimes C_5)=1), (a_t(C_5)=2), and supplies distinct infinite examples at ratio (1/2). The exact function here has two arbitrary inputs; a single ((2,2)) example does not give that result. The dated [literature gate](README.md) was published before tests. The sources checked did not disclose this construction or function; that is not a proof of historical priority.
