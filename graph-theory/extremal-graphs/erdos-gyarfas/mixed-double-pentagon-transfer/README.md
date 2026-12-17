# A doubled pentagon in a mixed 5/7 ring

Status 2026-12-17. Public unrestricted bound 40, cubic 48, bipartite 66: [Ducoffe–Dumitru](https://arxiv.org/abs/2609.28594). Fang's [pentagon union analysis](https://hexagonmath.org/pdf/2612.01080v1) and the existing [heptagon double transfer](../double-link-heptagon-transfer/) and [mixed triple transfer](../mixed-triple-link-transfer/) are distinct starting points. No new unrestricted order claim.

A cell is a disjoint 5- or 7-cycle; all connector ends at a cell are distinct. A support ring uses r distinct cells and one link between successive cells (a link can have several actual connectors). Assume r≥4 is a power of two. Suppose one pentagon on the ring has both incident links doubled. A dyadic cycle exists in the original graph if **any** of the following holds:
1. r is not 2 modulo 5.
2. There is a second pentagon on the ring.
3. Two consecutive links not touching any of the three cells in the first pentagon's doubled strip are both doubled.

In particular **every all-doubled dyadic ring of mixed 5/7 cells transfers**, and in cubic mixed support **every dyadic ring having a pentagon incident to two doubled ring links transfers**. For the cubic consequence, all singles join two pentagons (heptagon profiles 3,2,2); if a triple is present use the existing triple theorem, if any single is present use case 2, and otherwise every link is doubled. This does not claim that every cubic mixed support has a usable dyadic ring.

## Three-cell computation
A double link between two pentagons forces an 8-cycle: short separations in {1,2} always allow arc sum 6. Thus around the selected pentagon the two immediate neighbors must both be heptagons. Keep the two double links in this 7–5–7 strip, fixing one connector on each other ring link temporarily. In the 19-vertex strip, the boundary ports are the fixed connector ends. Normalize those at the outside cells to vertex 0 by rotation; normalize the first incoming connector at the pentagon to vertex 0. Enumerate ordered distinct placements at all ports: 30×24×30=21600 profiles. An internal 4-, 8- or 16-cycle settles the claim. In the remaining 3200 profiles, the boundary path length plus one (the ring edge bookkeeping) has one of the following exact spectra:
```
9..16                      192 patterns
8..17                      864
7,9..16,18                 192
7..9,11..14,16..18          96   (S*)
7..18                     1152
6,9..16,19                  96
6,8..17,19                 224
6,7,9..16,18,19             64
6..19                      320
```
Path lengths can be obtained from choosing one of the two links on each side and one of the two arcs at each of the three cells. Indeed each cut has size two and a path with opposite endpoints crosses it an odd number of times, so crosses it once. The cycles to be excluded in the computation either use both connectors in one link, or use all four connectors of both links, then use two vertex-disjoint central arcs. This reduces the first replay to local arc arithmetic; an independent replay does literal path walks and simple cycle DFS on the constructed graphs. Both produce the identical spectrum count.

## Proof at every order (not a finite test of ring sizes)
The contribution of one of the remaining n=r−3 cells (with +1 edge bookkeeping) is one of (base, increment) = (2,3),(3,1),(2,5),(3,3),(4,1). Base is at most four and base+increment at least five. All nine strip spectra contain every integer from 11 to 14. If any outside increment is 1 or 3, use it first to enlarge this to an uninterrupted interval of at least five integers, then add all remaining increments optionally. Each is at most five, so there is no hole in the interval thus generated. Its endpoints after adding the bases are at most 4(r−3)+11<4r and at least 5(r−3)+14>4r. Joining all choices gives a simple 4r-cycle.

The only other possibility is that every outside cell is a heptagon with adjacent chosen ports, giving base 2 and increment 5. For r=4 the residual 4r−2n=14 belongs to all spectra. For r≥8 and each s in a strip spectrum, 0≤2r+6−s≤5(r−3), so 4r is attained exactly when the spectrum contains residue 2r+6 modulo five. Every spectrum covers all five residues except S*, lacking residue 0. The remaining arithmetic exception requires r≡2 mod5 and S*. A second pentagon cannot be inside the strip (by the double-5–5 exclusion); its increment is never 5, so it avoids the exception. Finally, two doubled links outside and not touching the strip allow both port choices to vary independently at their common cell without changing the boundary ports. The four choices cannot all give adjacent turn ports: that would embed K2,2 into C5 or C7. This removes the exception under condition 3. In an all-double ring where r≡2 mod5, necessarily r≥32, so such links are available. Pure heptagonal all-double rings are covered by the separate heptagon theorem.

Without those conditions the displayed one-strip arithmetic exception is real: with S* and all outside increments 5 when r≡2 mod5, no once-around lift in the strip-plus-single-ring template is dyadic. This says nothing against the original conjecture or about other lifts in a graph.
