# A one-edge transfer for mixed polygon cells

**Theorem.** Take pairwise vertex-disjoint cyclic cells of lengths 5 and 7 in a finite simple graph, and a simple length-r cycle in their intercell support, where r is a power of two and r>=4. Choose one connecting edge at every link other than a marked link. At the marked link there are three connecting edges with distinct ports on each of its two cells. Assume the three ports are distinct from the fixed outside terminal on each marked cell, and that at every other cell the two chosen ports are distinct. Then the graph contains a simple power-of-two cycle, without needing any other edges. No decomposition of the whole graph is assumed.

## Single-connector arithmetic

At a cell take the shorter arc first and charge one outgoing intercell edge. The possible pairs (base length, increment to the other arc) are (2,3),(3,1) in a pentagon and (2,5),(3,3),(4,1) in a heptagon. Let their counts in that order be a,b,c,d,e. Write u=b+e, v=a+d, w=c. The shortage to the target length 4r is T=2a+b+2c+d, and switch sum S=u+3v+5w. Both T and S−T are at least r−u. Each chosen arc independently gives a simple cycle because cells and ports are distinct.

For r>=16, if 4r is absent then **either at least r−1 increments are 3, or at least r−3 increments are 5**. Proof:
1. Four unit switches make all sums from 0 to S reachable, since every further switch is at most 5 and so cannot open a gap. Hence u<=3.
2. If v>=4 and w>=2, the 3/5 switches alone give every integer between 8 and 3v+5w−8. To see it, for each residue mod 3 take the least j in {0,1,2} with 5j in that residue. At this least j and then each j+3 the sums 5j+3i for 0<=i<=v form consecutive overlapping or adjacent ranges within the residue (their starts differ by five steps). The first admissible integer at least 8 is not below the first such range, and by complement the last integer at most 3v+5w−8 is not above the last. Since T>=r−u and 3v+5w−T>=r−2u, the target lies inside. 
3. Otherwise if v>=4, then w<=1. All rare-switch sums (units and fives) are at most 8, and subtracting any of them from T stays in [0,3v] since both margins are at least r−2u−5. Thus coverage depends only on residues modulo 3. Two units, or one unit plus one five, cover all three residues. Failure leaves at most one non-3 switch.
4. Otherwise v<=3 and the rare-switch sums (units and threes) are at most 12. The margins ensure that subtracting any rare sum from T stays in [0,5w]. If u+v>=4, the possibilities (u,v)=(1,3),(2,2),(3,1) or their enlargements cover every residue modulo 5. Failure leaves at most three non-5 switches.

## Traverse the marked link as a two-cell gadget

Use only the two polygon rings and their three marked connecting edges. There are two distinguished external terminals. Let L be the set of lengths of simple paths between them inside this gadget. In the absence of an internal dyadic cycle, the exact local lemma is:
- L covers all three residues modulo 3.
- L covers all five residues modulo 5, **or** it covers four residues and contains length 3.

Finite certificate: by rotation put both outside terminals at position zero, and enumerate labeled distinct connector triples from the other positions. In size pairs 5/5, 5/7, 7/5, 7/7 respectively there are 576, 2,880, 2,880, 14,400 labeled assignments. Test all pairs of connectors and both arcs on each cell for an internal dyadic cycle. A simple internal cycle using connectors uses exactly two of the three (it crosses the cell cut a positive even number of times); local ring cycles are odd. Remaining counts are respectively 0,384,384,384 and their path spectra counts are 0,9,9,6. The supplied checker obtains the same path lengths with forward DFS and reversed breadth-first enumeration of endpoint/visited-set states. It checks both residue assertions for every assignment. This is a fixed finite lemma, not an order-dependent search.

Fix any one connector. If that cycle of cells already lifts to a power of two, stop. For r>=16, otherwise apply the rigidity above. On the outside r−2 cells there are either at least r−3 switches of 3 or at least r−5 switches of 5.

Let F be the sum of the outside cells' short lengths (including their charged outgoing edges), plus 1 for the remaining ordinary connecting edge. Thus F plus an internal gadget path length plus any subset of outside switches is an achievable simple cycle length. In the 3 case the outside minimum sum is between 2(r−2) and 3(r−2)+1. Therefore for every p in L (1<=p<=13), 4r−F−p lies between 0 and 3(r−3); choose p of the proper residue and use only switches of 3.

In the 5 case let E be the excess of the outside minimum sum over 2(r−2). There are at most three rare switches, so 0<=E<=6 and their total size is at most 9; F=2(r−2)+E+1. For every p in L and every rare-switch sum z, 4r−F−p−z is between 0 and 5(r−5). If L covers all residues, choose z=0. If one residue is missing and a rare switch exists, its size 1 or 3 shifts the four covered residues by a nonzero amount modulo 5, so z=0 or that single switch suffices. If there are no rare switches, E=0 and the fallback gadget path of length 3 gives cycle length exactly 2r.

For r=4 or 8, the fixed local path spectra and all outside turn multisets of cardinality 2 or 6 give 360 and 5,040 finite comparisons respectively, all positive in the replay. r=16 is also checked as a control (73,440 signatures). A 5/7 fixture with three connectors shows that trying the three single-connector lifts separately really can fail: the gadget traversal is necessary for this argument.

## Corollary and limits

In a power-of-two-free original graph admitting these cells, no dyadic simple support cycle may meet a tripled link with the stated port distinctness. For instance, if the simple support is edge-transitive, minimum degree at least three, and includes a triple, any dyadic support cycle can be carried to that edge by a support automorphism; no automorphism of the original graph is needed. The public support verification thus applies up to 40 support vertices, 48 for cubic supports, and 66 for bipartite supports, regardless of pentagon/heptagon mixture. The cell hypothesis and presence of a useful triple are not forced in a general smallest counterexample. No new unrestricted order bound follows.

Closest checked antecedents: the repository's [pure heptagonal triple-link result](../triple-link-heptagon-transfer/) and [mixed small motifs](../pentagon-heptagon-port-motifs/); Davis's [pentagon/hexagon triangle-blow-up turn-core theorem](https://itsdavis.com/solved-conjectures/results/erdos-gyarfas-mixed-cycle-double-covers/pentagon-turn-cores/) has a different construction and size set. Do not claim novelty for contraction or cycle-length subset sums alone.