# Parallel-link transfer for heptagon quotients

The unrestricted Erdős–Gyárfás conjecture remains open. [Ducoffe–Dumitru, Theorem 5.1](https://arxiv.org/abs/2609.28594) still gives orders 40 general, 48 cubic, 66 bipartite. This note gives a reduction for specified local cycles and motifs at any order, with no numerical change to the unrestricted records. It uses our previous [unrestricted heptagon port classification](../heptagonal-unrestricted-ports/) and [mixed 5/7 motifs](../pentagon-heptagon-port-motifs/); compare [Fang, §§4 and 9](https://hexagonmath.org/pdf/2612.01080v1) for background on bounded cell transfers.

## A triple link makes every dyadic quotient cycle through it lift

Take pairwise vertex-disjoint heptagons, with specified links incident at distinct ports in each. Let a simple quotient cycle of length r=2^t≥4 use an adjacency with three parallel links. Fix any representatives of all its other adjacencies. Either a dyadic cycle already uses just two cells of the triple link, or at least one of the three link choices gives a dyadic lift of the entire quotient cycle. This holds for arbitrary turn geometry. Extra graph edges are irrelevant.

To see this, first assume none of the three pairs of parallel links gives a dyadic lift. If a pair has distances a,b on its endpoint heptagons (short distances in {1,2,3}), then it lifts by two links plus one of two arcs at each end. The only possible distance pairs failing to produce a power of two have a+b=4, checked directly from {2+a+b,2+7−a+b,2+a+7−b,2+14−a−b}. This restriction applies to every pair of the links. Rotate the other fixed port to zero on each cell. Choose three of six ports on each and a bijection. Exactly 64 placements survive the pair constraints. The multiset of three possible increments (b,c), where b counts distance-two turns on the endpoints and c distance-three turns, has only these ten signatures:
```
00,00,20   00,01,11   00,11,11   01,01,02   01,02,10
01,10,10   01,10,20   01,11,11   02,10,20   11,11,20
```
Here 11 denotes (1,1), and commas separate link choices.

The prior single-cycle result says that the only failing global turn profiles are all turns of distance two, or (b,c)=(1,0),(0,2) when r≡1,4 modulo 5 and (2,0),(0,1) otherwise. For r≥8, with b,c denoting the counts on the r−2 other cells, the all-distance-two obstruction and the small-count exceptions cannot occur for different choices in the same placement: the former requires b=r−2≥6; the latter requires b+c≤2. Moreover the all-distance-two obstruction cannot hold for all three choices because only two ports on a heptagon have distance two from its fixed port. For the other exceptions it suffices to add the signatures to each of the six nonnegative pairs b+c≤2 and test the two residue regimes. In all 120 combinations at least one choice avoids both small exceptions. At r=4 direct arc-bitset evaluation for every distribution and all 64 placements gives a lift. The independent literal checks also cover r=8,16,32,64 (170,624 placement/profile pairs in total).

### Application without requiring a simple quotient before contraction

Suppose a cubic graph has an induced heptagon factor. Form its full quotient multigraph Q and its simple support Qs. If a pair of cells is joined by at least four links, a dyadic two-cell lift already exists by the [prior four-link exclusion](../heptagonal-unrestricted-ports/); otherwise each cell still has seven exterior edges and Qs has minimum degree at least three. In a counterexample every simple dyadic cycle in Qs would have to avoid all adjacencies of multiplicity three. Therefore the original graph satisfies the conjecture if Qs has a dyadic cycle and deleting triple adjacencies leaves an acyclic graph (or any graph with no dyadic cycle). More generally if Qs is edge-transitive, one triple adjacency suffices whenever Qs has any dyadic cycle: move one edge of that cycle to the triple adjacency by an automorphism of Qs; no automorphism or port symmetry is needed in the original graph. Thus the corresponding edge-transitive-support family with a triple adjacency is settled through 280 vertices, or 336 with cubic support and 462 with bipartite support, by applying the three published order bounds to Qs. These are restricted corollaries only.

## Further mixed-cell exclusions

Under the same distinct-port hypothesis, with cells independently of sizes 5 or 7, each of the following forces a dyadic lift:
- K(3,3);
- K(2,4) plus any link within either side or a duplicate of any existing link;
- K(2,5) with both degree-five hubs heptagons.

For the first claim, the previous K(3,3) minus one edge classification excludes every assignment other than uniform opposite sides after choosing which edge to discard. Indeed its four nonuniform exceptions have both endpoints of the missing edge pentagons and at least one heptagon elsewhere; when the assignment is neither homogeneous nor uniform opposite sides, discard an edge touching a heptagon. Homogeneous assignments already lift. For the next two claims apply the previous K(2,4) lemma first: the only leftovers have all hubs one type and all leaves the other. Deleting any one leaf gives this gate also for K(2,5). On these opposite-type layouts the exhaustive port enumeration is exact in both directions. Each cell's first port is fixed at zero and the second can be restricted by reflection. Enumerate simple quotient cycles including two-edge cycles from duplicate links. Whenever all ports on one such cycle are fixed, compare possible sums with powers of two. One implementation carries literal sums; the other propagates a clockwise bitset, in reverse vertex assignment order. All stated forced cases pass, and the K(2,5) with pentagon hubs and heptagon leaves has an actual placement resisting every simple quotient lift. This is not a counterexample to the conjecture. Thus any surviving quotient K(2,4) must be induced on its six specified cells, with no duplicate supported edge and opposite uniform cell sizes on its sides.

## Reproduce

Run `node triple-links.js` and `node mixed-motifs.js`.
