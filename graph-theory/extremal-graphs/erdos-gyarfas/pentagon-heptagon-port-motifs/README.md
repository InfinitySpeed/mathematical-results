# Local motifs forcing power-of-two cycles in pentagon/heptagon quotients

## Scope and baseline

The Erdős–Gyárfás conjecture remains open. [Ducoffe–Dumitru, Theorem 5.1](https://arxiv.org/html/2609.28594#S5) gives general order 40, cubic 48, bipartite 66. This is a new bounded-motif reduction, not a change to any of those unrestricted bounds. The cells below may occur locally in a graph of arbitrary size. We use only specified edges and impose no symmetry, coherence, embedding, or girth assumption in the original graph.

Compare [Fang, §§4 and 9](https://hexagonmath.org/pdf/2612.01080v1), [Davis and credited authors on mixed triangle blow-ups](https://itsdavis.com/solved-conjectures/results/erdos-gyarfas-mixed-cycle-double-covers/bounded-blocks/), and the previous [single-cycle analysis](../heptagonal-unrestricted-ports/) and [long-cycle transfer](../mersenne-frequent-switches/). The local experiment here imposes several interacting quotient cycles at once, including cycles that are not powers of two in the quotient. This is not a priority claim for the arc-lifting identity.

## Motif theorem

Take disjoint cells that are cycles of length 5 or 7, and specify links between them, with distinct ports for the specified links incident to any one cell. A simple quotient cycle lifts by choosing one of the two arcs at each visited cell. For the two motifs below, some quotient cycle gives a dyadic lift for **every** port placement, except in the exactly listed size assignments.

1. **K(2,4):** the two exceptions are both hubs pentagons and all four other cells heptagons, or both hubs heptagons and all four other cells pentagons.
2. **K(3,3) minus one edge:** label sides (0,1,2) and (3,4,5), with edge 0–3 missing. Encode a size assignment by summing 2^i over the heptagons. Exactly 7, 22, 38, 50, 52, 56 are exceptions.

Exceptions mean a port assignment defeats the **simple quotient cycle** lifts on that motif, not that it avoids every dyadic cycle in the original graph. In particular either motif, with all cells heptagons or all pentagons, forces a dyadic cycle. The result also applies when the motif is present as a non-induced subgraph, or in a quotient with other links or parallel links outside the specified motif.

### Exact finite certificate

Choose a fixed order of the links at each cell. Rotate its first port to zero, then reflect if needed so that its second is at most floor(m/2); every injective port assignment is represented. Enumerate the quotient simple cycles by canonical minimum vertex and first/last order (six in K(2,4), seven in K(3,3) minus one edge). Assign the port tuples one cell at a time; whenever a quotient cycle has all its cells assigned, exclude a branch if it has a dyadic lift. The exact possible lengths are the link count plus the sum of the chosen arc lengths: every lift is simple because cells are disjoint and the quotient cycle visits each once. The exhaustive certificate scans all 128 size layouts, each twice; (i) forward traversal with an explicit array of every arc sum, (ii) backward traversal with clockwise arc lengths and an independent BigInt reachability bitset. Every stated exception has a complete surviving assignment. The initial false-start computation using the wrong long arc for pentagons was discarded, not used as evidence.

## Consequence for cubic graphs with an induced heptagon factor

Suppose a cubic graph is partitioned into induced 7-cycles and the full quotient Q after contraction is simple, so Q is 7-regular. A counterexample quotient avoids both motifs, and consequently has:

- **at least 16 cells** unconditionally;
- **at least 28 cells** if Q is triangle-free;
- **at least 42 cells** if Q is bipartite.

These are minima for a possible counterexample, not claims of its existence. In the original graph a possible counterexample therefore needs at least 112, 196, or 294 vertices under the respective hypotheses.

Proof of the first claim: each vertex has 42 two-step walks other than the return walks, and any endpoint other than the start has multiplicity at most three by the K(2,4) obstruction. The quotient has at least 15 vertices, hence 16 since its degree is odd.

For the other claims fix x in a triangle-free quotient. Let the seven neighbors of x be the ports, and each distance-two vertex y give the nonempty set T_y=N(x)∩N(y), of size at most three. The seven ports occur six times each among the sets. A pair occurring in a triple cannot occur in any other set: if y has three ports and z shares a pair then x,y,z and the three ports form K(3,3) minus an edge, with the six vertices distinct by triangle-freeness. Other pairs occur at most twice, as x already is a common neighbor of any pair of ports and four common neighbors are forbidden.

Let k be the number of these sets, t the number of triples, and j the number of singletons. Counting their sizes gives j=2k+t−42. If k≤19 then t≥4 and j≤t−4. At a port there can be at most three triples, since the used pairs are disjoint. A port in three triples has exhausted its six partners and must occur in three singleton sets. There are at least 3t−14 ports in three triples; for t≥5 this forces j≥3(3t−14)>t−4. Thus t=4 and j=0. The triple degrees at the seven ports can only be (2,2,2,2,2,2,0) or (2,2,2,2,2,1,1). A degree-two port must use each of its two uncovered partners exactly twice to reach its six incidences. In the first degree profile all six degree-two ports would then use the degree-zero port twice, impossible. In the second, each degree-one port has four uncovered partners, at least three of degree two, and would get at least six pair incidences although it needs five. This establishes k≥20. Without triangles the order is at least 1+7+20=28. If Q is bipartite, the part containing x has at least 21 vertices, and the two parts have the same size by regularity.

For a separate check, `radius-two.js` enumerates relaxed triple/pair multisets (singleton fillers implicit): it examines 29,740,230 allocations even without the cyclic port restriction. The minimum size is 20 in this relaxed model, not an actual counterexample.

## Reproduce

Run `node verify.js` and `node radius-two.js`. The certificates do not require a solver.
